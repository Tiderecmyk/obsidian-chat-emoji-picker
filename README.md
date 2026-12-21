# 对话表情选择器 / Chat Emoji Picker

给 **Copilot for Obsidian** 的对话输入框添加一个轻量表情按钮：分类挑选 Emoji、插入到当前光标处，并在本地记住最近使用。

Add a lightweight emoji button to **Copilot for Obsidian**: browse by category, insert emoji at the caret, and remember recent selections locally.

![对话表情选择器面板预览 / Chat Emoji Picker panel preview](./images/emoji-picker.png)

## 中文说明

### 功能

- **输入框按钮**：在 Copilot 发送键旁添加 😊 按钮，不修改 Copilot 本体文件。
- **541 个 Emoji**：内置 7 个分类，无需联网下载表情数据。
- **光标处插入**：保留输入框焦点与选区，把 Emoji 插入当前光标位置，而不是只能追加到末尾。
- **连续挑选**：选择后面板保持打开，可连续插入多个 Emoji。
- **最近使用**：自动记录最近 16 个 Emoji，仅保存在本机插件 `data.json` 中。
- **主题适配**：使用 Obsidian 主题变量，支持明暗主题和减少动态效果设置。
- **多种关闭方式**：按 `Esc` 或点击面板外部关闭；命令面板也可打开表情面板。

| 分类 | 数量 | 示例 |
| --- | ---: | --- |
| 笑脸 / Smileys | 103 | 😀 😊 😂 🤔 |
| 手势 / Gestures | 42 | 👋 👌 👍 🙏 |
| 爱心 / Hearts | 22 | ❤️ 💙 💔 💌 |
| 动物 / Animals | 97 | 🐶 🦊 🐼 🦁 |
| 食物 / Food | 111 | 🍎 🍓 🍕 ☕ |
| 活动 / Activities | 93 | ⚽ 🎨 🎧 🎉 |
| 符号 / Symbols | 73 | ✅ 🔥 ⭐ 🚀 |

### 环境要求

- Obsidian 桌面端 1.5.0 或更高版本；在 Windows、Obsidian 1.10.6 上测试。
- 安装并启用 [Copilot for Obsidian](https://github.com/logancyang/obsidian-copilot)；在 Copilot 4.2.0 上测试。
- 本插件面向 Copilot 对话输入框，不是普通 Markdown 编辑器的全局表情工具。

### 安装

**社区插件市场**：审核上架后，在「设置 → 第三方插件 → 浏览」搜索 **Chat Emoji Picker**，安装并启用。

**手动安装**：

1. 从 GitHub Release 下载 `main.js`、`manifest.json`、`styles.css`。
2. 放入 `<你的库>/.obsidian/plugins/chat-emoji-picker/`。
3. 重载 Obsidian，在「设置 → 第三方插件」启用 **Chat Emoji Picker**。

### 使用方法

1. 打开 Copilot 对话，点击输入框发送键旁的 😊。
2. 选择分类，再点击 Emoji；它会插入当前光标处。
3. 继续点击可插入多个 Emoji；按 `Esc` 或点击外部关闭。
4. 也可在命令面板执行「打开表情面板（Copilot 对话）」。
5. Windows 还可用 `Win + .` 呼出系统表情面板。

### 隐私与限制

- **无网络请求、无遥测、无广告、无账号要求**。
- 仅最近使用记录会写入本地 `data.json`；不会读取或上传聊天内容。
- 这是 **Unicode Emoji 选择器**，不发送微信/QQ 式图片表情包或贴图。
- 插件通过 Copilot 的界面结构挂载按钮；未来 Copilot 大幅修改界面后可能需要适配。

## English

### Features

- Adds a 😊 button beside the Copilot send button without modifying Copilot itself.
- Includes **541 Unicode emoji in seven categories**: Smileys, Gestures, Hearts, Animals, Food, Activities, and Symbols.
- Inserts at the current caret position and preserves editor focus where possible.
- Keeps the panel open for consecutive selections.
- Remembers up to **16 recent emoji** locally.
- Uses Obsidian theme variables and respects reduced-motion preferences.
- Close with **Escape** or an outside click; a command-palette entry is also included.

### Requirements

- Obsidian desktop 1.5.0 or newer; tested with Obsidian 1.10.6 on Windows.
- Copilot for Obsidian installed and enabled; tested with Copilot 4.2.0.
- Designed for the Copilot chat input, not as a global picker for the Markdown editor.

### Install and use

1. Install and enable **Chat Emoji Picker** from the Community directory after publication, or copy the three release files into `.obsidian/plugins/chat-emoji-picker/`.
2. Open a Copilot chat and click the 😊 button beside Send.
3. Pick a category and an emoji. It is inserted at the caret, and the panel remains open for more selections.
4. Press **Escape** or click outside to close. The command **Open emoji picker (Copilot chat)** is also available; the current command name is shown in Chinese.

### Privacy and limitations

- **No network requests, telemetry, ads, accounts, or external emoji downloads.**
- Only recent selections are stored in the plugin's local `data.json`; chat content is not collected.
- This picker inserts Unicode emoji, not image stickers.
- Copilot DOM changes may require a future compatibility update.

## Disclaimer / 免责声明

Independent community plugin; not affiliated with or endorsed by Obsidian or Copilot for Obsidian.  
本插件为独立社区项目，与 Obsidian 或 Copilot for Obsidian 官方无隶属关系。

## License

Source code: [MIT](./LICENSE) © 2026 tide
