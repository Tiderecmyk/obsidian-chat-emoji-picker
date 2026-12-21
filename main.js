const { Plugin, Notice, setIcon, setTooltip } = require('obsidian');

// 对话表情选择器（chat-emoji-picker）
// 在 Copilot 对话输入框的发送键旁注入一个 😊 按钮；点击弹出分类表情面板，
// 点选后把 Emoji 插入到输入框当前光标处，并记住最近使用。
// 纯本地、无网络请求；不修改 Copilot 本体文件（插件更新不会被覆盖）。

const CHAT_INPUT_SELECTOR = '[class*="@container/chat-input"]';
const TRIGGER_SEL = '.cep-trigger';
const RECENT_MAX = 16;

const CATEGORIES = [
  {
    id: 'smile',
    label: '笑脸',
    emojis:
      '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😙 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮‍💨 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 💩 🤡 👻 👽 🤖',
  },
  {
    id: 'gesture',
    label: '手势',
    emojis:
      '👋 🤚 🖐️ ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🫂 🙇 🤦 🤷',
  },
  {
    id: 'heart',
    label: '爱心',
    emojis:
      '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❤️‍🔥 ❤️‍🩹 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋',
  },
  {
    id: 'animal',
    label: '动物',
    emojis:
      '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🐥 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪰 🐛 🦋 🐌 🐞 🐜 🪲 🕷️ 🕸️ 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🐓 🦃 🦚 🦜 🦢 🕊️ 🐇 🐁 🐀 🐿️ 🦔 🦦 🦥',
  },
  {
    id: 'food',
    label: '食物',
    emojis:
      '🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🦴 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 ☕ 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾',
  },
  {
    id: 'life',
    label: '活动',
    emojis:
      '⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🎱 🏓 🏸 🏒 🏑 🥍 🏏 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 🏂 🪂 🏋️ 🤼 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🧗 🚵 🚴 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎉 🎊 🎈 🎁 🎀 🪅 🎃 🎄 🧨 ✨ 🎇 🎆',
  },
  {
    id: 'symbol',
    label: '符号',
    emojis:
      '✅ ❌ ❗ ❓ ❔ ❕ ‼️ ⁉️ 💯 🔥 ⚡ ⭐ 🌟 💫 ☀️ 🌤️ ⛅ 🌧️ ⛈️ ❄️ ⛄ 🌈 ☁️ 🌙 🌊 🍀 🌸 🌺 🌻 🌹 🌷 💐 🍂 🍁 🌿 🪴 🌵 📌 📍 📎 🔗 🔒 🔓 🔑 💡 📖 ✏️ 📝 📅 📆 ⏰ ⏳ 🧠 👀 💬 💭 🫧 🎵 🎶 💤 🚀 🛸 🧭 🏠 🏫 💻 📱 ⌨️ 🖥️ 🛒 🎒 🏃 🚶',
  },
].map((c) => ({ ...c, emojis: c.emojis.split(/\s+/).filter(Boolean) }));

const FOOT_HINT = '点击插入到光标处 · Win + . 可呼出系统表情';

module.exports = class ChatEmojiPickerPlugin extends Plugin {
  async onload() {
    const saved = await this.loadData();
    const recent = saved && Array.isArray(saved.recent) ? saved.recent : [];
    this.data = {
      recent: recent.filter((x) => typeof x === 'string' && x.length > 0).slice(0, RECENT_MAX),
    };

    this.activeEditor = null; // 最近获得焦点的 Copilot 输入框（contenteditable）
    this.savedRange = null; // 最近一次落在输入框内的选区
    this.panel = null;
    this.panelTabs = null;
    this.panelGrid = null;
    this.anchorBtn = null;
    this.activeTab = null;
    this.tabs = this.buildTabs();

    this._saveTimer = null;
    this._scanTimer = 0;

    this.registerDomEvent(document, 'focusin', (e) => this.onFocusIn(e));
    this.registerDomEvent(document, 'selectionchange', () => this.captureSelection());
    this.registerDomEvent(document, 'mousedown', (e) => this.onDocMouseDown(e), true);
    this.registerDomEvent(document, 'keydown', (e) => this.onDocKeyDown(e), true);
    this.registerDomEvent(window, 'resize', () => {
      if (this.panel && this.anchorEl) this.positionPanel(this.anchorEl);
    });

    this.addCommand({
      id: 'open-emoji-picker',
      name: '打开表情面板（Copilot 对话）',
      callback: () => this.openFromCommand(),
    });

    this.observer = new MutationObserver(() => this.scheduleScan());
    this.observer.observe(document.body, { childList: true, subtree: true });
    this.register(() => this.observer.disconnect());
    this.scheduleScan();
  }

  onunload() {
    if (this._saveTimer) {
      window.clearTimeout(this._saveTimer);
      this._saveTimer = null;
      try {
        this.saveData(this.data);
      } catch (e) {
        /* ignore */
      }
    }
    if (this._scanTimer) {
      window.clearTimeout(this._scanTimer);
      this._scanTimer = 0;
    }
    if (this.observer) this.observer.disconnect();
    this.closePanel();
    document.querySelectorAll('.cep-panel').forEach((el) => el.remove());
    document.querySelectorAll(TRIGGER_SEL).forEach((el) => el.remove());
  }

  // ---------- 数据 ----------

  buildTabs() {
    const tabs = [];
    if (this.data.recent.length > 0) {
      tabs.push({ id: 'recent', label: '最近', emojis: this.data.recent.slice() });
    }
    for (const c of CATEGORIES) tabs.push(c);
    return tabs;
  }

  pushRecent(emoji) {
    this.data.recent = [emoji, ...this.data.recent.filter((e) => e !== emoji)].slice(0, RECENT_MAX);
    this.queueSave();
    if (this.panel) {
      this.tabs = this.buildTabs();
      if (!this.tabs.some((t) => t.id === this.activeTab)) this.activeTab = this.tabs[0].id;
      this.renderPanel(true);
    }
  }

  queueSave() {
    if (this._saveTimer) window.clearTimeout(this._saveTimer);
    this._saveTimer = window.setTimeout(() => {
      this._saveTimer = null;
      this.saveData(this.data).catch(() => {});
    }, 200);
  }

  // ---------- 输入框识别与按钮注入 ----------

  scheduleScan() {
    if (this._scanTimer) return;
    this._scanTimer = window.setTimeout(() => {
      this._scanTimer = 0;
      this.scan();
    }, 16);
  }

  scan() {
    const containers = document.querySelectorAll(CHAT_INPUT_SELECTOR);
    containers.forEach((container) => {
      if (!container.isConnected) return;
      if (container.querySelector(TRIGGER_SEL)) return;
      this.injectTrigger(container);
    });
    if (this.panel && this.anchorEl && !this.anchorEl.isConnected) this.closePanel();
  }

  injectTrigger(container) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cep-trigger';
    btn.setAttribute('aria-label', '插入表情');
    btn.addEventListener('mousedown', (e) => e.preventDefault());
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this.panel && this.anchorBtn === btn) {
        this.closePanel();
        return;
      }
      this.openPanel(btn);
    });
    try {
      setIcon(btn, 'smile');
    } catch (e) {
      /* icon fallback below */
    }
    if (!btn.querySelector('svg')) btn.textContent = '😊';
    try {
      setTooltip(btn, '插入表情');
    } catch (e) {
      /* ignore */
    }

    const sendBtn =
      container.querySelector('button[aria-label="Send"]') ||
      container.querySelector('button[aria-label="Send message"]');
    if (sendBtn && sendBtn.parentElement) {
      sendBtn.parentElement.insertBefore(btn, sendBtn);
      return;
    }
    // 编辑模式 / 生成中 / UI 变动时的回退位置：底部工具栏右侧
    const bar = container.querySelector('.tw-flex.tw-h-7.tw-justify-between');
    if (bar && bar.lastElementChild) {
      bar.lastElementChild.prepend(btn);
      return;
    }
    container.appendChild(btn);
  }

  onFocusIn(e) {
    const t = e.target;
    if (!t || t.nodeType !== 1) return;
    if (!t.isContentEditable) return;
    if (!t.closest) return;
    const container = t.closest(CHAT_INPUT_SELECTOR);
    if (container) this.activeEditor = t;
  }

  captureSelection() {
    const ed = this.activeEditor;
    if (!ed || !ed.isConnected) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (ed.contains(range.commonAncestorContainer)) this.savedRange = range.cloneRange();
  }

  pickEditor(container) {
    const active = document.activeElement;
    if (
      active &&
      active.isContentEditable &&
      active.isConnected &&
      (!container || container.contains(active))
    ) {
      return active;
    }
    if (
      this.activeEditor &&
      this.activeEditor.isContentEditable &&
      this.activeEditor.isConnected &&
      (!container || container.contains(this.activeEditor))
    ) {
      return this.activeEditor;
    }
    if (container) {
      const list = Array.from(container.querySelectorAll('[contenteditable="true"]'));
      return list.find((el) => el.offsetParent !== null) || list[0] || null;
    }
    return null;
  }

  // ---------- 面板 ----------

  openPanel(triggerBtn) {
    const container = triggerBtn.closest ? triggerBtn.closest(CHAT_INPUT_SELECTOR) : null;
    this.openAt(triggerBtn, container, triggerBtn);
  }

  openFromCommand() {
    const containers = Array.from(document.querySelectorAll(CHAT_INPUT_SELECTOR));
    const active = document.activeElement;
    let container = active && active.closest ? active.closest(CHAT_INPUT_SELECTOR) : null;
    if (!container) {
      container = containers.find((c) => c.offsetParent !== null) || containers[0] || null;
    }
    if (!container) {
      new Notice('未找到 Copilot 对话输入框，请先打开 Copilot 对话面板');
      return;
    }
    const btn = container.querySelector(TRIGGER_SEL);
    const editor = this.pickEditor(container);
    this.openAt(btn || editor || container, container, btn);
  }

  openAt(anchorEl, container, triggerBtn) {
    this.closePanel();

    const editor = this.pickEditor(container);
    if (editor) {
      this.activeEditor = editor;
      try {
        editor.focus({ preventScroll: true });
      } catch (e) {
        editor.focus();
      }
    }

    this.anchorEl = anchorEl || triggerBtn;
    this.anchorBtn = triggerBtn || null;
    this.tabs = this.buildTabs();
    if (!this.tabs.some((t) => t.id === this.activeTab)) this.activeTab = this.tabs[0].id;

    const panel = document.createElement('div');
    panel.className = 'cep-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', '选择表情');
    // 保持输入框焦点与光标：面板内按下鼠标不抢焦点
    panel.addEventListener('mousedown', (e) => e.preventDefault());

    const tabsEl = document.createElement('div');
    tabsEl.className = 'cep-tabs';
    const gridEl = document.createElement('div');
    gridEl.className = 'cep-grid';
    const foot = document.createElement('div');
    foot.className = 'cep-foot';
    foot.textContent = FOOT_HINT;
    panel.appendChild(tabsEl);
    panel.appendChild(gridEl);
    panel.appendChild(foot);

    this.panel = panel;
    this.panelTabs = tabsEl;
    this.panelGrid = gridEl;
    panel.style.visibility = 'hidden';
    document.body.appendChild(panel);

    if (triggerBtn) triggerBtn.classList.add('is-open');
    this.renderPanel();
    this.positionPanel(this.anchorEl);
  }

  renderPanel(keepScroll) {
    const tabsEl = this.panelTabs;
    const gridEl = this.panelGrid;
    if (!tabsEl || !gridEl) return;

    const prevScroll = keepScroll ? gridEl.scrollTop : 0;

    tabsEl.textContent = '';
    for (const tab of this.tabs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cep-tab' + (tab.id === this.activeTab ? ' is-active' : '');
      b.textContent = tab.label;
      b.addEventListener('mousedown', (e) => e.preventDefault());
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (this.activeTab === tab.id) return;
        this.activeTab = tab.id;
        this.renderPanel();
      });
      tabsEl.appendChild(b);
    }

    gridEl.textContent = '';
    const tab = this.tabs.find((t) => t.id === this.activeTab) || this.tabs[0];
    if (tab) {
      const frag = document.createDocumentFragment();
      for (const emoji of tab.emojis) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cep-emoji';
        b.textContent = emoji;
        b.setAttribute('aria-label', emoji);
        b.addEventListener('mousedown', (e) => e.preventDefault());
        b.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.insertEmoji(emoji);
        });
        frag.appendChild(b);
      }
      gridEl.appendChild(frag);
    }
    if (keepScroll) gridEl.scrollTop = prevScroll;
  }

  positionPanel(anchor) {
    const panel = this.panel;
    if (!panel || !anchor || !anchor.getBoundingClientRect) return;
    const rect = anchor.getBoundingClientRect();
    const pw = panel.offsetWidth || 320;
    const ph = panel.offsetHeight || 300;
    const gap = 8;
    const margin = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = rect.right - pw;
    left = Math.max(margin, Math.min(left, vw - pw - margin));
    let top = rect.top - ph - gap;
    if (top < margin) top = rect.bottom + gap;
    if (top + ph > vh - margin) top = Math.max(margin, vh - ph - margin);

    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(top) + 'px';
    panel.style.visibility = 'visible';
  }

  closePanel() {
    if (this.panel) {
      this.panel.remove();
      this.panel = null;
      this.panelTabs = null;
      this.panelGrid = null;
    }
    if (this.anchorBtn) {
      this.anchorBtn.classList.remove('is-open');
      this.anchorBtn = null;
    }
    this.anchorEl = null;
  }

  onDocMouseDown(e) {
    if (!this.panel) return;
    const t = e.target;
    if (t && t.nodeType === 1) {
      if (this.panel.contains(t)) return;
      if (t.closest && t.closest(TRIGGER_SEL)) return;
    }
    this.closePanel();
  }

  onDocKeyDown(e) {
    if (e.key === 'Escape' && this.panel) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      this.closePanel();
    }
  }

  // ---------- 插入 ----------

  insertEmoji(emoji) {
    const anchorContainer =
      this.anchorEl && this.anchorEl.closest ? this.anchorEl.closest(CHAT_INPUT_SELECTOR) : null;
    let editor = this.pickEditor(anchorContainer);
    if (!editor) editor = this.pickEditor(null);
    if (!editor) {
      new Notice('先点一下 Copilot 对话输入框，再选择表情');
      return;
    }
    this.activeEditor = editor;
    try {
      editor.focus({ preventScroll: true });
    } catch (e) {
      editor.focus();
    }

    const sel = window.getSelection();
    let inside = false;
    if (sel && sel.rangeCount > 0) {
      const cur = sel.getRangeAt(0);
      inside = editor.contains(cur.commonAncestorContainer);
    }
    if (!inside) {
      if (sel) sel.removeAllRanges();
      if (
        this.savedRange &&
        this.savedRange.startContainer &&
        editor.contains(this.savedRange.startContainer)
      ) {
        try {
          sel.addRange(this.savedRange);
        } catch (e) {
          /* ignore */
        }
      } else if (sel) {
        const r = document.createRange();
        r.selectNodeContents(editor);
        r.collapse(false);
        sel.addRange(r);
      }
    }

    let ok = false;
    try {
      ok = document.execCommand('insertText', false, emoji);
    } catch (e) {
      ok = false;
    }

    if (!ok) {
      // 回退：直接操作选区插入文本节点，并派发 input 事件让 Lexical 同步
      const s = window.getSelection();
      if (s && s.rangeCount > 0) {
        const range = s.getRangeAt(0);
        range.deleteContents();
        const node = document.createTextNode(emoji);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        s.removeAllRanges();
        s.addRange(range);
        try {
          editor.dispatchEvent(
            new InputEvent('input', { bubbles: true, inputType: 'insertText', data: emoji })
          );
        } catch (e) {
          /* ignore */
        }
      }
    }

    this.captureSelection();
    this.pushRecent(emoji);
  }
};
