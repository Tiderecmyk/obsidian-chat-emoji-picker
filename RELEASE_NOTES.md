# 对话表情选择器 / Chat Emoji Picker 1.0.0

首个公开发布版本。为 Copilot for Obsidian 对话输入框加入分类 Emoji 面板，全部功能离线可用。

The first public release: a categorized, fully offline emoji picker for the Copilot for Obsidian chat input.

![Chat Emoji Picker 1.0.0 panel preview](https://raw.githubusercontent.com/Tiderecmyk/obsidian-chat-emoji-picker/main/images/emoji-picker.png)

## 中文

- 在 Copilot 发送键旁添加 😊 按钮，不修改 Copilot 本体。
- 内置 **541 个 Emoji、7 个分类**：笑脸、手势、爱心、动物、食物、活动、符号。
- 插入当前光标位置，面板保持打开，可连续选择。
- 本地记录最近使用的 16 个 Emoji。
- 支持 `Esc`、点击外部关闭及命令面板入口。
- 跟随 Obsidian 主题，支持减少动态效果。
- **无网络请求、无遥测、无广告**；仅最近使用记录保存在本地 `data.json`。
- 注意：本插件插入 Unicode Emoji，不发送图片表情包或贴图。

## English

- Adds a 😊 button beside the Copilot send button without modifying Copilot itself.
- Includes **541 emoji in seven categories**.
- Inserts at the caret and keeps the panel open for consecutive selections.
- Stores up to 16 recent selections locally.
- Supports Escape, outside-click dismissal, and a command-palette entry.
- Follows the Obsidian theme and respects reduced motion.
- **No network requests, telemetry, or ads.** Only recent selections are saved in the local `data.json`.
- Inserts Unicode emoji, not image stickers.

## Requirements / 环境要求

- Obsidian desktop 1.5.0 or newer / Obsidian 桌面端 1.5.0 或更高版本。
- Copilot for Obsidian; tested with 4.2.0 / 需安装并启用 Copilot，测试版本为 4.2.0。

## Files / 发布文件

- `main.js`
- `manifest.json`
- `styles.css`
