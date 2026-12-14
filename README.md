# Cheapest Imagen MCP Server

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)
[![Node.js >= 18.17](https://img.shields.io/badge/node-%3E%3D18.17-339933.svg)](https://nodejs.org/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)
[![MCP Compatible](https://img.shields.io/badge/MCP-stdio%20%7C%20JSON--RPC-blue.svg)](https://modelcontextprotocol.io/)
[![Live Service Status](https://img.shields.io/badge/status-live%20probes-success.svg)](https://cheapestimagen.com/status)
[![Glama Score](https://glama.ai/mcp/servers/henrybergmann/cheapest-imagen-mcp/badges/score.svg)](https://glama.ai/mcp/servers/henrybergmann/cheapest-imagen-mcp)

**Generate and edit AI images directly inside Claude Desktop, Claude Code, Cursor, Windsurf, Cline, and Cherry Studio** using **OpenAI GPT Image 2 / 2.5 / 2.6** and **Google Nano Banana 3 (native up to 8K) / Pro / 2.1 / 2** — starting at **$0.004 per image**, with **20 free trial credits** included on every new account.

> Zero third-party npm dependencies · Single auditable file (`index.mjs`) · Fixed per-image pricing (1K–4K on every model, native 8K on Nano Banana 3) · Automatic refunds on failed, timed-out, or content-refused requests.

**[Website](https://cheapestimagen.com)** · **[Web Studio](https://cheapestimagen.com/app)** · **[API Docs](https://cheapestimagen.com/docs)** · **[All 11 Models](https://cheapestimagen.com/models)** · **[Cost Calculator](https://cheapestimagen.com/image-api-cost-calculator)** · **[Live Status](https://cheapestimagen.com/status)**

---

## Why Cheapest Imagen MCP?

Most AI image APIs charge per input token, per reference image, and 3x–10x more for 4K or 8K outputs. **[Cheapest Imagen](https://cheapestimagen.com)** charges a **flat credit price per image** with zero input-token fees and automatic refunds when a request fails or is refused.

### Cost Comparison (per 1,000 images)

| Model & Tier | Cheapest Imagen ($100 pack) | Official API / Major Host | Saving |
| --- | --- | --- | --- |
| **GPT Image 2 / 2.5 / 2.6** (1K) | **$4.00** ($0.004/img) | $211.00 (OpenAI GPT Image 2 high) | **-98%** |
| **GPT Image 2 / 2.5 / 2.6** (2K / 4K) | **$22.00** ($0.022/img) | $107.00 – $712.00 (OpenAI high) | **-79% to -97%** |
| **GPT Image 2.6** (1K, PNG/GIF/SVG) | **$4.00** ($0.004/img) | $53.00 (OpenAI high) | **-92%** |
| **Nano Banana 3** (1K / 2K / 4K) | **$12.00** ($0.012/img) | $33.60 – $113.00 (Google Gemini) | **-64% to -89%** |
| **Nano Banana 3** (**Native 8K**, 8192x8192) | **$24.00** ($0.024/img) | $340.20 (Google Gemini 8K) | **-92%** |
| **Nano Banana 2 / 2.1** (1K / 2K / 4K) | **$10.00** ($0.010/img) | $33.60 – $151.00 (Google Gemini) | **-70% to -93%** |
| **Nano Banana Pro** (1K / 2K / 4K) | **$15.00** ($0.015/img) | $134.00 – $240.00 (Google) / $150.00 (fal.ai & Replicate) | **-88% to -93%** |

<sub>Transparent pricing note: figures above are at the $100 credit pack ($0.001/credit); in the $10 starter pack (7,500 credits) a credit is ~$0.00133 (so a 4-credit 1K GPT Image is ~$0.0053). Packs: $10 → 7,500, $25 → 20,000, $50 → 45,000, $100 → 100,000 credits. Paid credits never expire and there is no subscription. Our 1K GPT Image price is below even OpenAI's lowest `low` draft tier ($0.006 on GPT Image 2 / 2.5, $0.025 on 2.6). See our [Nano Banana 3 vs GPT Image 2.6 benchmark](https://cheapestimagen.com/compare/nano-banana-3-vs-gpt-image-2.6) and [interactive cost calculator](https://cheapestimagen.com/image-api-cost-calculator).</sub>

---

## Supported Models (11 Core Models)

Every new account gets **20 free trial credits** (no credit card required, valid for 7 days) that work at **1K resolution (`n = 1`)** — enough for 5 images on GPT Image 2 / 2.5 / 2.6, or 1–2 images on Nano Banana 2 / 2.1 / 3 / Pro, directly through MCP or the API. Flare and Sunburst need paid credits.

| Model ID | Official Upstream Model | Resolutions | Output Formats | Credits | Price ($100 pack) | 1K Free Trial |
| --- | --- | --- | --- | --- | --- | --- |
| `nano-banana-3` | Google `gemini-nano-banana-3` | 1K, 2K, 4K, **8K** | PNG, JPEG, WebP, **GIF**, **SVG** | 12 (8K: 24) | $0.012 (8K: $0.024) | Yes (1K) |
| `nano-banana-pro` | Google `gemini-3-pro-image-preview` | 1K, 2K, 4K | PNG, JPEG, WebP | 15 | $0.015 | Yes (1K) |
| `nano-banana-2.1` | Google `gemini-nano-banana-2.1` | 1K, 2K, 4K | PNG, JPEG, WebP | 10 | $0.010 | Yes (1K) |
| `nano-banana-2` | Google `gemini-3.1-flash-image-preview` | 1K, 2K, 4K | PNG, JPEG, WebP | 10 | $0.010 | Yes (1K) |
| `gpt-image-2.6` | OpenAI `GPT Image 2.6` | 1K, 2K, 4K | PNG, JPEG, WebP, **GIF**, **SVG** | 4 (2K/4K: 22) | $0.004 (2K/4K: $0.022) | Yes (1K) |
| `gpt-image-2.6-flare` | OpenAI `gpt-image-2.6-flare` | 1K, 2K, 4K | PNG, JPEG, WebP, **GIF** | 22 | $0.022 | Paid only |
| `gpt-image-2.6-sunburst` | OpenAI `gpt-image-2.6-sunburst` | 1K, 2K, 4K | PNG, JPEG, WebP, **GIF** | 24 | $0.024 | Paid only |
| `gpt-image-2.5` | OpenAI `GPT Image 2.5` | 1K, 2K, 4K | PNG, JPEG, WebP | 4 (2K/4K: 22) | $0.004 (2K/4K: $0.022) | Yes (1K) |
| `gpt-image-2.5-flare` | OpenAI `gpt-image-2.5-flare` | 1K, 2K, 4K + custom | PNG, JPEG, WebP | 22 | $0.022 | Paid only |
| `gpt-image-2.5-sunburst` | OpenAI `gpt-image-2.5-sunburst` | 1K, 2K, 4K | PNG, JPEG, WebP | 24 | $0.024 | Paid only |
| `gpt-image-2` | OpenAI `gpt-image-2` | 1K, 2K, 4K | PNG, JPEG, WebP | 4 (2K/4K: 22) | $0.004 (2K/4K: $0.022) | Yes (1K) |

---

## Quick Start

### 1. Get an API Key (20 Free Trial Credits Included)

Create a key (starts with `sk-cheap-`) at **[cheapestimagen.com/app/api-keys](https://cheapestimagen.com/app/api-keys)**.

### 2. Add to Your MCP Client

#### Claude Code (CLI)

```bash
claude mcp add cheapest-imagen \
  -e CHEAPEST_IMAGEN_API_KEY=sk-cheap-YOUR_KEY \
  -- npx -y github:Evan-shi-nz/cheapest-imagen-mcp
```

#### Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "cheapest-imagen": {
      "command": "npx",
      "args": ["-y", "github:Evan-shi-nz/cheapest-imagen-mcp"],
      "env": {
        "CHEAPEST_IMAGEN_API_KEY": "sk-cheap-YOUR_KEY"
      }
    }
  }
}
```

#### Cursor / Windsurf / Cline / Roo Code

Add the same `mcpServers` block to `.cursor/mcp.json`, `~/.codeium/windsurf/mcp_config.json`, or your Cline MCP settings:

```json
{
  "mcpServers": {
    "cheapest-imagen": {
      "command": "npx",
      "args": ["-y", "github:Evan-shi-nz/cheapest-imagen-mcp"],
      "env": {
        "CHEAPEST_IMAGEN_API_KEY": "sk-cheap-YOUR_KEY"
      }
    }
  }
}
```

#### Docker

```bash
docker build -t cheapest-imagen-mcp .
docker run -i --rm \
  -e CHEAPEST_IMAGEN_API_KEY=sk-cheap-YOUR_KEY \
  cheapest-imagen-mcp
```

#### Run from Source

```bash
git clone https://github.com/Evan-shi-nz/cheapest-imagen-mcp.git
cd cheapest-imagen-mcp
npm test
CHEAPEST_IMAGEN_API_KEY=sk-cheap-YOUR_KEY node ./index.mjs
```

---

## Available MCP Tools

### `generate_image`

Calls `POST /v1/images/generations` and returns direct image URL(s) (valid for 72 hours), optionally saving the first output directly to disk.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `prompt` | `string` (required) | — | Text description of the image (up to 32,000 chars). |
| `model` | `string` | `gpt-image-2.6` | Any of the 11 core model IDs (e.g. `nano-banana-3`, `gpt-image-2.6`, `nano-banana-pro`). |
| `size` | `string` | `1024x1024` | 1K (`1024x1024`, `1536x1024`, `1280x720`), 2K (`2048x2048`), 4K (`2880x2880`, `3840x2160`), **8K** on `nano-banana-3` (`8192x8192`, `7680x4320`), or `auto`. |
| `quality` | `string` | `auto` | `auto`, `low`, `medium`, `high`, `xhigh`, `max` (honoured on Flare & Sunburst models at no extra cost). |
| `output_format` | `string` | `png` | `png`, `jpeg`, `webp` (all models); `gif` (`gpt-image-2.6*`, `nano-banana-3`); `svg` (`gpt-image-2.6`, `nano-banana-3`). |
| `n` | `integer` | `1` | Number of images (`1`–`4`; free trial and 8K require `n = 1`). |
| `save_path` | `string` | — | Optional local file path to save the first generated image (e.g. `./public/hero.png`). |

### `edit_image`

Calls `POST /v1/images/edits` with up to **16 reference images** (no extra input-image fee).

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `prompt` | `string` (required) | — | Instructions for editing or combining the reference image(s). |
| `images` | `string[]` (required) | — | One or more `https://` URLs, `data:` URLs, or local file paths. |
| `model` | `string` | `nano-banana-3` | Model ID for editing (`nano-banana-3`, `nano-banana-pro`, `gpt-image-2.6`, etc.). |
| `size` | `string` | `auto` | Output dimensions (`1024x1024`, `2048x2048`, `8192x8192`, or `auto`). |
| `output_format` | `string` | `png` | `png`, `jpeg`, `webp`, `gif`, or `svg`. |
| `input_fidelity` | `string` | — | `low` or `high` (supported on GPT Image 2.5 and 2.6 variants). |
| `save_path` | `string` | — | Optional local path to save the edited image. |

### `list_models`

Calls `GET /v1/models` and returns all 11 live models with their official upstream model IDs, supported resolution tiers, and credit costs.

---

## Example Prompts in Claude / Cursor

- **Fast 1K hero image**: *"Use `generate_image` with `gpt-image-2.6` at `1536x1024` to create a minimalist ceramic espresso cup on warm travertine stone and save it to `./public/hero.png`."*
- **Native 8K print-ready visual**: *"Generate an 8K (`8192x8192`) architectural cutaway render of a timber alpine cabin with `nano-banana-3` and save to `./renders/cabin-8k.png`."*
- **Vector SVG icon**: *"Create a clean geometric compass app icon using `gpt-image-2.6` with `output_format: "svg"` and save to `./assets/logo.svg`."*
- **Local image editing**: *"Edit `./photos/product.png` with `edit_image` using `nano-banana-3` to place the bottle on a sunlit coastal marble ledge and save to `./photos/product-final.png`."*

---

## Security, Privacy & Reliability

- **Zero dependencies**: Uses only Node.js built-in modules (`node:fs/promises`, `node:path`, `node:readline`, and native `fetch`). The entire server lives in one readable file ([`index.mjs`](./index.mjs)).
- **Automatic refunds**: Failed, timed-out, and content-refused requests return their credits automatically across all 11 core models.
- **72-hour retention**: Generated images are automatically deleted after 72 hours and are never used to train models.
- **Live monitoring**: Automated 5-minute gateway and upstream health probes are published at **[cheapestimagen.com/status](https://cheapestimagen.com/status)**.
- **Independent service**: Cheapest Imagen is an independent third-party service and is not affiliated with or endorsed by OpenAI or Google.

---

## Frequently Asked Questions

**Does the free trial work through MCP?**
Yes. Every new account receives **20 free trial credits** valid for 7 days. They work identically via the web studio, REST API, and this MCP server at **1K resolution (`n = 1`)** on GPT Image 2 / 2.5 / 2.6 (4 credits each) and Nano Banana 2 / 2.1 / 3 / Pro (10–15 credits).

**How do I generate 8K images?**
Pass `model: "nano-banana-3"` and an 8K size such as `"8192x8192"` (1:1) or `"7680x4320"` (16:9). Native 8K uses paid credits (24 credits = $0.024 at the $100 pack).

**Can I also use the API without MCP (Python, Node.js, n8n, Dify)?**
Yes — point any OpenAI SDK or workflow tool at `https://api.cheapestimagen.com/v1` with your `sk-cheap-` key. See the [OpenAI SDK guide](https://cheapestimagen.com/docs/guides/openai-sdk), [n8n guide](https://cheapestimagen.com/docs/guides/n8n), and [Dify guide](https://cheapestimagen.com/docs/guides/dify).

---

## Maintainer & Links

Built and maintained by **[Evan Shi](https://evanshi.nz/)** ([@EvanShi_nz](https://x.com/EvanShi_nz)) in New Zealand for **[Cheapest Imagen](https://cheapestimagen.com)**.

- **Documentation**: [cheapestimagen.com/docs](https://cheapestimagen.com/docs)
- **Models & Prices**: [cheapestimagen.com/models](https://cheapestimagen.com/models) · [cheapestimagen.com/pricing](https://cheapestimagen.com/pricing)
- **Benchmarks**: [Nano Banana 3 vs GPT Image 2.6](https://cheapestimagen.com/compare/nano-banana-3-vs-gpt-image-2.6) · [Nano Banana 3 vs Pro](https://cheapestimagen.com/compare/nano-banana-3-vs-nano-banana-pro)
- **Support**: [support@cheapestimagen.com](mailto:support@cheapestimagen.com) · [GitHub Issues](https://github.com/Evan-shi-nz/cheapest-imagen-mcp/issues)

## License

[MIT](./LICENSE)
