#!/usr/bin/env node
/**
 * cheapest-imagen-mcp — Zero-dependency Model Context Protocol (MCP) server over stdio.
 * Calls Cheapest Imagen's OpenAI-compatible Image API (https://api.cheapestimagen.com/v1).
 * Maintained by Evan Shi (https://evanshi.nz | https://x.com/EvanShi_nz).
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { createInterface } from 'node:readline';

const DEFAULT_BASE_URL = 'https://api.cheapestimagen.com/v1';
const SERVER_INFO = { name: 'cheapest-imagen-mcp', version: '0.2.0' };
const PROTOCOL_VERSION = '2024-11-05';

export const TOOLS = [
  {
    name: 'generate_image',
    description:
      'Generate one or more AI images using OpenAI GPT Image 2 / 2.5 / 2.6 (including Flare & Sunburst) or Google Nano Banana 3 (native up to 8K) / Pro / 2.1 / 2 via Cheapest Imagen (from $0.008/image). Returns direct image URL(s) valid for 72 hours, and optionally saves the first image to a local file.',
    inputSchema: {
      type: 'object',
      properties: {
        prompt: {
          type: 'string',
          description: 'Detailed text description of the image to generate (up to 32,000 characters).',
        },
        model: {
          type: 'string',
          description:
            'Model ID (all 11 core models support 1K free trial with 40 sign-up credits). OpenAI: gpt-image-2 (8 cr, 1K-4K), gpt-image-2.5 (8 cr, 1K), gpt-image-2.5-flare (20 cr, 1K-4K), gpt-image-2.5-sunburst (25 cr, 1K-4K), gpt-image-2.6 (8 cr, 1K, PNG/GIF/SVG), gpt-image-2.6-flare (20 cr, 1K-4K), gpt-image-2.6-sunburst (25 cr, 1K-4K). Google: nano-banana-3 (12 cr 1K-4K / 24 cr native 8K, PNG/GIF/SVG), nano-banana-pro (20 cr, 1K-4K), nano-banana-2.1 (12 cr, 1K-4K), nano-banana-2 (12 cr, 1K-4K).',
          default: 'gpt-image-2.6',
        },
        size: {
          type: 'string',
          description:
            'Image dimensions: 1K (e.g. "1024x1024", "1536x1024", "1280x720"), 2K ("2048x2048", "2048x1152"), 4K ("2880x2880", "3840x2160"), native 8K on nano-banana-3 ("8192x8192", "7680x4320"), or "auto".',
          default: '1024x1024',
        },
        quality: {
          type: 'string',
          enum: ['auto', 'low', 'medium', 'high', 'xhigh', 'max'],
          description: 'Quality level (honoured on -flare and -sunburst variants; same price at every quality).',
        },
        output_format: {
          type: 'string',
          enum: ['png', 'jpeg', 'webp', 'gif', 'svg'],
          description:
            'Output file format. png/jpeg/webp work on all 11 models; gif on gpt-image-2.6* and nano-banana-3; svg on gpt-image-2.6 and nano-banana-3.',
          default: 'png',
        },
        n: {
          type: 'integer',
          minimum: 1,
          maximum: 4,
          description: 'Number of images to generate (free trial allows n=1 at 1K; 8K supports n=1).',
          default: 1,
        },
        save_path: {
          type: 'string',
          description: 'Optional local file path to download and save the first generated image (e.g. "./hero.png").',
        },
      },
      required: ['prompt'],
    },
  },
  {
    name: 'edit_image',
    description:
      'Edit or combine one or more existing images (up to 16 reference images, no extra input-token fee) with a text prompt using Cheapest Imagen (/v1/images/edits). Accepts HTTPS image URLs, data URLs, or local file paths.',
    inputSchema: {
      type: 'object',
      properties: {
        prompt: {
          type: 'string',
          description: 'Describe the changes to apply to the reference image(s).',
        },
        images: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          description: 'One or more reference images, each as an https:// URL, data: URL, or local file path.',
        },
        model: {
          type: 'string',
          description: 'Model ID to use for editing (default: nano-banana-3).',
          default: 'nano-banana-3',
        },
        size: {
          type: 'string',
          description: 'Output dimensions, e.g. "1024x1024", "2048x2048", "8192x8192" (nano-banana-3), or "auto".',
          default: 'auto',
        },
        output_format: {
          type: 'string',
          enum: ['png', 'jpeg', 'webp', 'gif', 'svg'],
          default: 'png',
        },
        input_fidelity: {
          type: 'string',
          enum: ['low', 'high'],
          description: 'Reference detail preservation (supported on GPT Image 2.5 and 2.6 variants).',
        },
        save_path: {
          type: 'string',
          description: 'Optional local file path to save the edited image.',
        },
      },
      required: ['prompt', 'images'],
    },
  },
  {
    name: 'list_models',
    description: 'List all 11 core image generation models on Cheapest Imagen (GET /v1/models) with official upstream IDs, supported resolutions, and credit costs.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

function mimeFromExt(filePath) {
  const ext = extname(filePath).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'image/png';
}

async function toImageRef(src) {
  if (/^https?:\/\//i.test(src) || /^data:/i.test(src)) {
    return { image_url: src };
  }
  const abs = resolve(src);
  const bytes = await readFile(abs);
  const mime = mimeFromExt(abs);
  return { image_url: `data:${mime};base64,${bytes.toString('base64')}` };
}

async function saveOutputImage(item, savePath, fetchImpl) {
  const abs = resolve(savePath);
  await mkdir(dirname(abs), { recursive: true });
  if (item.b64_json) {
    await writeFile(abs, Buffer.from(item.b64_json, 'base64'));
    return abs;
  }
  if (item.url) {
    const res = await fetchImpl(item.url);
    if (!res.ok) throw new Error(`Failed to download image (${res.status}): ${item.url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(abs, buf);
    return abs;
  }
  throw new Error('Response contained neither url nor b64_json.');
}

export function createHandler({
  apiKey = process.env.CHEAPEST_IMAGEN_API_KEY || '',
  baseUrl = (process.env.CHEAPEST_IMAGEN_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, ''),
  fetchImpl = globalThis.fetch,
} = {}) {
  async function apiFetch(path, init = {}) {
    if (!apiKey) {
      throw new Error(
        'Missing CHEAPEST_IMAGEN_API_KEY environment variable. Get a key (40 free trial credits included — works at 1K across all 11 models) at https://cheapestimagen.com/app/api-keys',
      );
    }
    const res = await fetchImpl(`${baseUrl}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...(init.headers || {}),
      },
    });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {}
    if (!res.ok) {
      const msg = json?.error?.message || text || `HTTP ${res.status}`;
      const reqId = res.headers?.get?.('x-request-id');
      throw new Error(`API error (${res.status}${reqId ? `, ${reqId}` : ''}): ${msg}`);
    }
    return json;
  }

  async function callTool(name, args = {}) {
    if (name === 'list_models') {
      const data = await apiFetch('/models', { method: 'GET' });
      const items = Array.isArray(data?.data) ? data.data : [];
      const lines = items.map(
        (m) =>
          `- ${m.id}${m.official_model ? ` (${m.official_model})` : ''}${
            Array.isArray(m.resolutions) ? ` [${m.resolutions.join('/')}]` : ''
          }${m.credits_per_image ? ` — ${m.credits_per_image} credits` : ''}`,
      );
      return {
        content: [
          {
            type: 'text',
            text: lines.length
              ? `Available models (${lines.length}):\n${lines.join('\n')}\n\nPricing, sizes & live status: https://cheapestimagen.com/models`
              : JSON.stringify(data, null, 2),
          },
        ],
      };
    }

    if (name === 'generate_image') {
      if (!args.prompt || typeof args.prompt !== 'string') {
        throw new Error('Missing required parameter: prompt');
      }
      const payload = {
        model: args.model || 'gpt-image-2.6',
        prompt: args.prompt,
        size: args.size || '1024x1024',
        output_format: args.output_format || 'png',
        n: args.n ?? 1,
        response_format: 'url',
        ...(args.quality ? { quality: args.quality } : {}),
      };
      const data = await apiFetch('/images/generations', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const results = Array.isArray(data?.data) ? data.data : [];
      const lines = results.map((item, i) => `Image ${i + 1}: ${item.url || '(base64)'}`);
      if (args.save_path && results[0]) {
        const saved = await saveOutputImage(results[0], args.save_path, fetchImpl);
        lines.push(`Saved to: ${saved}`);
      }
      lines.push(`Model: ${payload.model} | Size: ${payload.size} | Links expire in 72 hours.`);
      return { content: [{ type: 'text', text: lines.join('\n') }] };
    }

    if (name === 'edit_image') {
      if (!args.prompt || typeof args.prompt !== 'string') {
        throw new Error('Missing required parameter: prompt');
      }
      if (!Array.isArray(args.images) || args.images.length === 0) {
        throw new Error('Missing required parameter: images (non-empty array of URLs or local paths)');
      }
      const refs = await Promise.all(args.images.map(toImageRef));
      const payload = {
        model: args.model || 'nano-banana-3',
        prompt: args.prompt,
        images: refs,
        size: args.size || 'auto',
        output_format: args.output_format || 'png',
        response_format: 'url',
        ...(args.input_fidelity ? { input_fidelity: args.input_fidelity } : {}),
      };
      const data = await apiFetch('/images/edits', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const results = Array.isArray(data?.data) ? data.data : [];
      const lines = results.map((item, i) => `Edited image ${i + 1}: ${item.url || '(base64)'}`);
      if (args.save_path && results[0]) {
        const saved = await saveOutputImage(results[0], args.save_path, fetchImpl);
        lines.push(`Saved to: ${saved}`);
      }
      lines.push(`Model: ${payload.model} | Links expire in 72 hours.`);
      return { content: [{ type: 'text', text: lines.join('\n') }] };
    }

    throw new Error(`Unknown tool: ${name}`);
  }

  return async function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return null;
    const { id, method, params } = msg;

    // Notifications (no id) require no response.
    if (id === undefined || id === null) return null;

    try {
      if (method === 'initialize') {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: params?.protocolVersion || PROTOCOL_VERSION,
            capabilities: { tools: {} },
            serverInfo: SERVER_INFO,
          },
        };
      }
      if (method === 'ping') {
        return { jsonrpc: '2.0', id, result: {} };
      }
      if (method === 'tools/list') {
        return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
      }
      if (method === 'tools/call') {
        const result = await callTool(params?.name, params?.arguments);
        return { jsonrpc: '2.0', id, result };
      }
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
      };
    } catch (err) {
      if (method === 'tools/call') {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            isError: true,
            content: [{ type: 'text', text: err instanceof Error ? err.message : String(err) }],
          },
        };
      }
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32603, message: err instanceof Error ? err.message : String(err) },
      };
    }
  };
}

// Run stdio server only when executed directly.
if (import.meta.url === `file://${process.argv[1]}`) {
  const handle = createHandler();
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })}\n`,
      );
      return;
    }
    const response = await handle(msg);
    if (response) process.stdout.write(`${JSON.stringify(response)}\n`);
  });
}
