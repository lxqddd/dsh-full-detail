# Full Process for DeepSeek Harness

<img src="icon.svg" width="72" height="72" alt="Full Process icon">

An inline viewer for **DeepSeek Harness (DSH)** that shows every reasoning block and tool call of an assistant turn directly in the conversation — no separate tab, no post-hoc summary.

[中文说明](#中文说明)

## What it does

DSH normally collapses or hides the model's reasoning and tool activity. This plugin appends a **Full process** block to each turn and renders, in order:

- the model's reasoning text;
- every tool call, with its name, arguments, result, and error output;
- live running state while the turn is still streaming.

A detail selector in the session header switches between **Normal**, **Thinking**, and **Verbose** views.

## Features

- Renders reasoning and tool calls inline, per turn.
- Three detail levels, persisted locally (`localStorage` key `dsh-full-detail.level`).
- Updates while a turn is running.
- Collapsible process blocks, so long traces stay out of the way.
- No network requests and no telemetry.

## Requirements

- DeepSeek Harness `0.2.1-rc.4` or a compatible release (`engines.dsh: ^0.2.1-rc.4`).
- The DSH Web UI with the plugin manager available.

## Install

Once the package is published to npm, install the bundle from the DSH plugin manager:

```text
dsh-full-detail@1.0.0
```

From a local checkout:

```bash
git clone https://github.com/lxqddd/dsh-full-detail.git
```

Then use **Plugins → install bundle** in DSH with the checkout directory as the target, or call the plugin manager with `install_bundle` and `target=/absolute/path/to/dsh-full-detail`. Installing the bundle enables it by default.

## Usage

1. Open any conversation.
2. The **Full process** block appears under each assistant turn.
3. Use the detail selector in the session header to switch Normal / Thinking / Verbose.

## How it works

| File | Role |
| --- | --- |
| `index.js` | Host half. Registers a system-prompt section that asks the model to write its reasoning in Simplified Chinese. |
| `client.js` | Web client bundle injected into `@deepseek-ai/dsh-client-ui-conversation`. Renders the per-turn process and the detail selector. |
| `cordis.patch.yml` | Bundle patch that inserts the plugin into the global loader. |
| `locale/*.json` | Display title and description for the plugin manager. |
| `icon.svg` | Plugin icon. |

The reasoning-language prompt is opinionated. If you do not want the plugin to influence how the model thinks, delete the `systemPrompt.section(...)` call in `index.js` (or remove `index.js`'s prompt section entirely); the viewer keeps working.

## Privacy

The plugin only reads session data that is already present in the local DSH Web client and renders it in the page. It performs no network requests and collects no telemetry. The selected detail level is stored in the browser's `localStorage`.

## Development

There is no build step: the package ships plain ESM for the host half and a plain browser module for the client half.

```bash
# Inspect the published file list without publishing
npm pack --dry-run

# Check the package metadata
npm pkg get name version engines dsh
```

Version compatibility is declared through `engines.dsh`. The plugin is tested against `0.2.1-rc.4`.

## License

[MIT](LICENSE)

---

## 中文说明

**Full Process** 是 DeepSeek Harness（DSH）的会话内过程查看插件：在每一轮助手回答下方展开显示思考过程与工具调用，不需要另开标签页。

- 支持 **Normal / Thinking / Verbose** 三级详细程度，选择会保存在本地。
- 工具调用会显示名称、参数、结果与错误；运行中的步骤会实时更新。
- 插件只读取本地会话数据并在页面中渲染，不发网络请求、不做埋点。
- `index.js` 默认会提示模型用简体中文书写思考；如果不需要，可删除其中的 `systemPrompt.section(...)`。

安装：将本仓库目录作为 bundle 安装到 DSH 插件管理器即可；发布到 npm 后也可以直接安装 `dsh-full-detail@1.0.0`。

许可证：[MIT](LICENSE)
