window.__ModuleLoader__.load({
  id: 'dsh-full-detail',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /** Client locale namespace owned by this package. */
    const NS = 'full-detail';

    /**
     * Browser-side UI text. Keys are shared by the inline block header and every
     * process entry so a new locale only has to translate this table.
     */
    const DICT = {
      zh: {
        title: '完整过程',
        'turn.meta': '{thoughts} 段思考 · {tools} 次工具调用',
        'turn.live': '进行中',
        'role.tool': '工具',
        'label.thinking': '思考',
        'label.args': '参数',
        'label.result': '结果',
        'label.error': '失败',
        'label.running': '正在运行…',
        'label.noContent': '（这一步没有可用内容）',
        'detail.title': '思考详细程度',
        'detail.normal': 'Normal',
        'detail.thinking': 'Thinking',
        'detail.verbose': 'Verbose',
        'unavailable.title': '暂时读不到完整过程',
        'error.title': '完整过程渲染失败',
        'error.body': '这个区块遇到错误，详细堆栈见浏览器控制台。'
      },
      en: {
        title: 'Full process',
        'turn.meta': '{thoughts} thoughts · {tools} tool calls',
        'turn.live': 'live',
        'role.tool': 'Tool',
        'label.thinking': 'Thinking',
        'label.args': 'Arguments',
        'label.result': 'Result',
        'label.error': 'Failed',
        'label.running': 'Running…',
        'label.noContent': '(nothing to show in this step)',
        'detail.title': 'Thinking detail',
        'detail.normal': 'Normal',
        'detail.thinking': 'Thinking',
        'detail.verbose': 'Verbose',
        'unavailable.title': 'The full process is unavailable',
        'error.title': 'The full process failed to render',
        'error.body': 'This block hit an error; see the browser console for the stack.'
      }
    };

    const CSS = [
      '.dshfd-turn{margin-top:14px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);font-size:13px;line-height:1.65;color:var(--dsw-alias-label-primary)}',
      '.dshfd-turnHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}',
      '.dshfd-turnTitle{font-size:12px;font-weight:bold;color:var(--dsw-alias-label-secondary);letter-spacing:.02em}',
      '.dshfd-turnMeta{font-size:11px;color:var(--dsw-alias-label-secondary);opacity:.85}',
      '.dshfd-turnBody{display:flex;flex-direction:column;gap:10px}',
      '.dshfd-stepBlock+.dshfd-stepBlock{margin-top:10px}',
      '.dshfd-blockLabel,.dshfd-sectionLabel{font-size:11px;font-weight:bold;letter-spacing:.02em;color:var(--dsw-alias-label-secondary);margin-bottom:4px}',
      '.dshfd-think{white-space:pre-wrap;word-break:break-word;color:var(--dsw-alias-label-secondary);border-left:2px solid var(--dsw-alias-border-l2);padding-left:10px}',
      '.dshfd-pre{margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55;background:var(--dsw-alias-bg-layer-2);border-radius:6px;padding:8px 10px;max-height:420px;overflow:auto}',
      '.dshfd-pre--error{color:var(--dsw-alias-state-error-primary)}',
      '.dshfd-tool{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;background:var(--dsw-alias-bg-layer-1)}',
      '.dshfd-tool+.dshfd-tool{margin-top:8px}',
      '.dshfd-toolHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}',
      '.dshfd-toolName{font-size:12px;font-weight:bold}',
      '.dshfd-toolMeta{font-size:11px;color:var(--dsw-alias-label-secondary)}',
      '.dshfd-badge{font-size:11px;font-weight:bold;padding:1px 6px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}',
      '.dshfd-badge--error{color:var(--dsw-alias-state-error-primary)}',
      '.dshfd-section+.dshfd-section{margin-top:8px}',
      '.dshfd-sub{margin-top:8px;margin-left:12px;padding-left:8px;border-left:2px solid var(--dsw-alias-border-l1)}',
      '.dshfd-empty{font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.dshfd-notice{margin-top:14px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.dshfd-noticeTitle{font-size:12px;font-weight:bold;color:var(--dsw-alias-label-primary);margin-bottom:2px}',
      '.dshfd-detail{display:inline-flex;align-items:center}',
      '.dshfd-detailSelect{box-sizing:border-box;height:24px;max-width:104px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background-color:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;line-height:1;padding:0 4px;cursor:pointer}',
      '.dshfd-detailSelect:hover{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}',
      '.dshfd-detailSelect:focus-visible{outline:1px solid var(--dsw-alias-brand-primary);outline-offset:1px}'
    ].join('');

    /** Whether the package stylesheet can be inserted once instead of per block. */
    const canInsertStyles = (function () {
      try {
        return typeof styles !== 'undefined' && styles !== null && typeof styles.insert === 'function';
      } catch (error) {
        return false;
      }
    })();

    /** Stable fallback snapshot: selector hooks require a cached reference. */
    const EMPTY_SNAPSHOT = { eventNodes: [], partial: null, runningCalls: [] };
    /** Stable empty item list so an unchanged turn never re-renders. */
    const EMPTY_ITEMS = [];
    /** Stable empty node view for the Chat-node renderer. */
    const EMPTY_VIEW = { turn: undefined, items: EMPTY_ITEMS, live: false };
    /** Selector substitute used before the trajectory Hook is available. */
    const NOOP_HOOK = function (selector) {
      return selector(undefined);
    };

    /**
     * The live Chat-node block and the settled Turn-tail block must never show
     * the same records twice. The live block reports that it rendered, and the
     * fallback yields to it.
     */
    const liveRendered = { turns: new Set(), listeners: new Set() };
    function subscribeLiveRendered(listener) {
      liveRendered.listeners.add(listener);
      return function () {
        liveRendered.listeners.delete(listener);
      };
    }
    function hasLiveTurn(turnNumber) {
      return liveRendered.turns.has(turnNumber);
    }
    function markLiveTurn(turnNumber) {
      if (typeof turnNumber !== 'number' || liveRendered.turns.has(turnNumber)) return;
      liveRendered.turns.add(turnNumber);
      for (const listener of [...liveRendered.listeners]) {
        try {
          listener();
        } catch (error) {
          /* a broken subscriber must not stop the others */
        }
      }
    }

    /** Translator substitute so a missing slot `t` never throws. */
    const FALLBACK_T = (function () {
      return function (key, params) {
        if (!params) return key;
        return key.replace(/\{(\w+)\}/g, function (whole, name) {
          return params[name] === undefined ? whole : String(params[name]);
        });
      };
    })();

    /** Serialize any unknown value for a text block without throwing. */
    function safeString(value) {
      if (value === null || value === undefined) return '';
      if (typeof value === 'string') return value;
      if (typeof value === 'number' || typeof value === 'boolean') return String(value);
      try {
        return JSON.stringify(value, null, 2);
      } catch (error) {
        return String(value);
      }
    }

    /** Pretty-print recorded Tool arguments; partial JSON stays verbatim. */
    function prettyJson(raw) {
      if (typeof raw !== 'string') return raw === undefined || raw === null ? '' : safeString(raw);
      const trimmed = raw.trim();
      if (trimmed === '') return '';
      try {
        return JSON.stringify(JSON.parse(trimmed), null, 2);
      } catch (error) {
        return raw;
      }
    }

    /** Join recorded content blocks into plain text, keeping unrendered blocks readable. */
    function contentText(content) {
      if (content === null || content === undefined) return '';
      if (typeof content === 'string') return content;
      if (!Array.isArray(content)) {
        if (content && typeof content.text === 'string') return content.text;
        return safeString(content);
      }
      const parts = [];
      for (const block of content) {
        if (block === null || block === undefined) continue;
        if (typeof block === 'string') {
          parts.push(block);
          continue;
        }
        if (typeof block.text === 'string') {
          parts.push(block.text);
          continue;
        }
        if (block.type === 'image') {
          parts.push('[image]');
          continue;
        }
        if (block.type === 'file') {
          parts.push('[file] ' + (block.name || block.filename || ''));
          continue;
        }
        parts.push(safeString(block));
      }
      return parts.join('\n\n');
    }

    /** Recorded failure fields, sanitized for display. */
    function formatError(error) {
      if (error === null || error === undefined) return '';
      if (typeof error === 'string') return error;
      const lines = [];
      if (error.name) lines.push(String(error.name));
      if (error.code) lines.push('code: ' + String(error.code));
      if (error.message) lines.push(String(error.message));
      return lines.length > 0 ? lines.join('\n') : safeString(error);
    }

    /** Local wall-clock time for one record. */
    function formatTime(value) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '';
      const date = new Date(value);
      return (
        String(date.getHours()).padStart(2, '0') +
        ':' +
        String(date.getMinutes()).padStart(2, '0') +
        ':' +
        String(date.getSeconds()).padStart(2, '0')
      );
    }

    /** Unwrap the Turn from either a Turn object or a `{ kind, turn }` location. */
    function resolveTurn(value) {
      if (!value || typeof value !== 'object') return {};
      if (typeof value.turn === 'number') return value;
      if (value.turn && typeof value.turn === 'object') return value.turn;
      return value;
    }

    /** Detail levels of the inline process block, in ascending order. */
    const DETAIL_LEVELS = ['normal', 'thinking', 'verbose'];
    const DETAIL_STORAGE_KEY = 'dsh-full-detail.level';

    /** Selected detail level; persisted in page storage, shared by every block. */
    const detailState = { level: 'verbose', listeners: new Set() };
    try {
      const stored = window.localStorage.getItem(DETAIL_STORAGE_KEY);
      if (stored && DETAIL_LEVELS.indexOf(stored) >= 0) detailState.level = stored;
    } catch (error) {
      /* private mode or a blocked storage: keep the default */
    }
    function subscribeDetail(listener) {
      detailState.listeners.add(listener);
      return function () {
        detailState.listeners.delete(listener);
      };
    }
    function readDetail() {
      return detailState.level;
    }
    function writeDetail(level) {
      if (DETAIL_LEVELS.indexOf(level) < 0 || detailState.level === level) return;
      detailState.level = level;
      try {
        window.localStorage.setItem(DETAIL_STORAGE_KEY, level);
      } catch (error) {
        /* the preference simply does not survive a reload */
      }
      for (const listener of [...detailState.listeners]) {
        try {
          listener();
        } catch (error) {
          /* a broken subscriber must not stop the others */
        }
      }
    }

    /** Whether one assistant step carries process worth showing (thinking or Tool calls). */
    function hasProcessBlocks(blocks) {
      if (!Array.isArray(blocks)) return false;
      for (const block of blocks) {
        if (!block || typeof block !== 'object') continue;
        if (block.kind === 'reasoning' && typeof block.text === 'string' && block.text.trim() !== '') return true;
        if (block.kind === 'tool-call') return true;
      }
      return false;
    }

    /**
     * Collect the process of one turn in record order: reasoning segments, Tool
     * calls with their full arguments, and the matching Tool results. Assistant
     * prose is left to Chat's own renderer so the answer is not duplicated.
     */
    function selectTurnItems(snapshot, turnNumber, startSeq, endSeq, includeResults) {
      const items = [];
      const knownCalls = new Set();
      const nodes = Array.isArray(snapshot.eventNodes) ? snapshot.eventNodes : [];
      /* An unloaded Turn start falls back to the Turn's first Assistant record:
         every Tool result of the Turn follows a call recorded at or after it. */
      let lower = startSeq;
      if (!lower) {
        for (const node of nodes) {
          if (!node || node.kind !== 'assistant' || node.turn !== turnNumber) continue;
          if (typeof node.seq !== 'number') continue;
          lower = lower === 0 ? node.seq : Math.min(lower, node.seq);
        }
      }
      /* A running Turn has no end record yet: bound it by the next Turn's first
         Assistant record, which is also where its Tool results stop. */
      let upper = endSeq;
      if (!Number.isFinite(upper)) {
        for (const node of nodes) {
          if (!node || node.kind !== 'assistant' || typeof node.seq !== 'number') continue;
          if (typeof node.turn !== 'number' || node.turn <= turnNumber) continue;
          upper = Math.min(upper, node.seq);
        }
      }
      for (const node of nodes) {
        if (!node || typeof node !== 'object') continue;
        if (typeof node.seq !== 'number' || node.seq < lower || node.seq > upper) continue;
        if (node.kind === 'assistant') {
          /* A settled user message may lack the Turn start, so the record's own
             Step coordinates win over the sequence window. */
          if (typeof node.turn === 'number' && node.turn !== turnNumber) continue;
          const blocks = Array.isArray(node.blocks) ? node.blocks : [];
          for (const block of blocks) {
            if (block && block.kind === 'tool-call' && block.callId) knownCalls.add(block.callId);
          }
          if (hasProcessBlocks(blocks)) items.push({ kind: 'assistant', node: node, showArgs: false });
          continue;
        }
        if (node.kind === 'tool-result') {
          if (!includeResults) continue;
          items.push({
            kind: 'tool-result',
            node: node,
            showArgs: !(node.callId && knownCalls.has(node.callId))
          });
        }
      }
      const partial = snapshot.partial;
      if (partial && partial.turn === turnNumber && hasProcessBlocks(partial.blocks)) {
        items.push({ kind: 'assistant', node: partial, showArgs: false });
      }
      const running = Array.isArray(snapshot.runningCalls) ? snapshot.runningCalls : [];
      for (const call of running) {
        if (call && typeof call === 'object' && call.turn === turnNumber) {
          items.push({
            kind: 'running',
            node: call,
            showArgs: includeResults && !(call.callId && knownCalls.has(call.callId))
          });
        }
      }
      return items.length === 0 ? EMPTY_ITEMS : items;
    }

    /** Element-identity comparison so a settled turn never re-renders on stream frames. */
    function sameItems(left, right) {
      if (left === right) return true;
      if (!left || !right || left.length !== right.length) return false;
      for (let index = 0; index < left.length; index++) {
        if (left[index].node !== right[index].node) return false;
        if (left[index].showArgs !== right[index].showArgs) return false;
      }
      return true;
    }

    /** Resolve the Turn object a user message sits in from its Location. */
    function locateTurn(snapshot, seq) {
      const locations = snapshot && snapshot.eventLocations;
      if (!locations || typeof locations.get !== 'function') return undefined;
      const location = locations.get(seq);
      if (!location || !location.turn || typeof location.turn.turn !== 'number') return undefined;
      return location.turn;
    }

    /**
     * Resolve what the Chat-node block must show: the Turn of this user message,
     * the records of that Turn, and whether it is still running. Only the first
     * user message of a Turn renders, so steering never duplicates the block.
     */
    function buildNodeView(snapshot, seq, includeResults) {
      if (!snapshot || typeof seq !== 'number' || seq < 0) return EMPTY_VIEW;
      const turn = locateTurn(snapshot, seq);
      if (!turn) return EMPTY_VIEW;
      const locations = snapshot.eventLocations;
      const nodes = Array.isArray(snapshot.eventNodes) ? snapshot.eventNodes : [];
      let firstSeq;
      for (const node of nodes) {
        if (!node || node.kind !== 'user' || typeof node.seq !== 'number') continue;
        const location = locations.get(node.seq);
        if (!location || !location.turn || location.turn.turn !== turn.turn) continue;
        if (firstSeq === undefined || node.seq < firstSeq) firstSeq = node.seq;
      }
      if (firstSeq !== seq) return EMPTY_VIEW;
      return {
        turn: turn.turn,
        items: selectTurnItems(snapshot, turn.turn, seq, Number.POSITIVE_INFINITY, includeResults),
        live: turn.status === 'open'
      };
    }

    /** Compare two node views by Turn, liveness and record identity. */
    function sameNodeView(left, right) {
      if (left === right) return true;
      if (!left || !right) return false;
      if (left.turn !== right.turn || left.live !== right.live) return false;
      return sameItems(left.items, right.items);
    }

    /** Count reasoning segments and Tool calls for the block header. */
    function countProcess(items) {
      let thoughts = 0;
      let tools = 0;
      for (const item of items) {
        if (item.kind === 'running') {
          tools += 1;
          continue;
        }
        if (item.kind === 'tool-result') {
          /* A result whose call row is present was already counted at the call. */
          if (item.showArgs) tools += 1;
          continue;
        }
        const blocks = item.node && Array.isArray(item.node.blocks) ? item.node.blocks : [];
        for (const block of blocks) {
          if (!block || typeof block !== 'object') continue;
          if (block.kind === 'reasoning' && typeof block.text === 'string' && block.text.trim() !== '') thoughts += 1;
          if (block.kind === 'tool-call') tools += 1;
        }
      }
      return { thoughts: thoughts, tools: tools };
    }

    function TextBlock(props) {
      return h(
        'div',
        { className: 'dshfd-stepBlock' },
        h('div', { className: 'dshfd-blockLabel' }, props.label),
        h('div', { className: 'dshfd-think' }, props.text)
      );
    }

    function PreSection(props) {
      return h(
        'div',
        { className: props.inline ? undefined : 'dshfd-section' },
        props.label ? h('div', { className: 'dshfd-sectionLabel' }, props.label) : null,
        h('pre', { className: 'dshfd-pre' + (props.tone ? ' dshfd-pre--' + props.tone : '') }, props.text)
      );
    }

    /** A Tool call as recorded on the assistant message: name plus full arguments. */
    function ToolCall(props) {
      const block = props.block;
      const args = props.showArgs === false ? '' : prettyJson(block.argsRaw);
      return h(
        'div',
        { className: 'dshfd-tool' },
        h(
          'div',
          { className: 'dshfd-toolHead' },
          h('span', { className: 'dshfd-toolName' }, block.name || props.t('role.tool')),
          block.callId ? h('span', { className: 'dshfd-toolMeta' }, '#' + block.callId) : null
        ),
        args ? h(PreSection, { label: props.t('label.args'), text: args }) : null
      );
    }

    /** A Tool result, including nested PTC sub-calls. */
    const ToolResult = React.memo(function ToolResult(props) {
      const node = props.node;
      const t = props.t;
      const call = node.call && typeof node.call === 'object' ? node.call : null;
      const args = props.showArgs && call ? prettyJson(call.argsRaw) : '';
      const resultText = contentText(node.content);
      const subCalls = Array.isArray(node.subCalls) ? node.subCalls : [];
      return h(
        'div',
        { className: 'dshfd-tool' },
        h(
          'div',
          { className: 'dshfd-toolHead' },
          h('span', { className: 'dshfd-toolName' }, node.name || (call && call.name) || t('role.tool')),
          node.isError ? h('span', { className: 'dshfd-badge dshfd-badge--error' }, t('label.error')) : null,
          node.callId ? h('span', { className: 'dshfd-toolMeta' }, '#' + node.callId) : null,
          typeof node.time === 'number' ? h('span', { className: 'dshfd-toolMeta' }, formatTime(node.time)) : null
        ),
        node.error ? h(PreSection, { label: t('label.error'), text: formatError(node.error), tone: 'error' }) : null,
        args ? h(PreSection, { label: t('label.args'), text: args }) : null,
        resultText ? h(PreSection, { label: t('label.result'), text: resultText }) : null,
        subCalls.length > 0
          ? h(
              'div',
              { className: 'dshfd-sub' },
              subCalls.map(function (sub, index) {
                return h(ToolResult, {
                  key: (sub.callId || 'sub') + ':' + index,
                  node: sub,
                  showArgs: true,
                  t: t
                });
              })
            )
          : null
      );
    });

    /** A Tool call that has started but has no result yet. */
    const RunningCall = React.memo(function RunningCall(props) {
      const call = props.node;
      const args = props.showArgs ? prettyJson(call.argsRaw) : '';
      return h(
        'div',
        { className: 'dshfd-tool' },
        h(
          'div',
          { className: 'dshfd-toolHead' },
          h('span', { className: 'dshfd-toolName' }, call.name || props.t('role.tool')),
          h('span', { className: 'dshfd-badge' }, props.t('label.running')),
          call.callId ? h('span', { className: 'dshfd-toolMeta' }, '#' + call.callId) : null
        ),
        args ? h(PreSection, { label: props.t('label.args'), text: args }) : null
      );
    });

    /** Reasoning and Tool calls of one assistant step, always fully expanded. */
    const AssistantProcess = React.memo(function AssistantProcess(props) {
      const t = props.t;
      const blocks = props.node && Array.isArray(props.node.blocks) ? props.node.blocks : [];
      const parts = [];
      for (let index = 0; index < blocks.length; index++) {
        const block = blocks[index];
        if (!block || typeof block !== 'object') continue;
        if (block.kind === 'reasoning') {
          if (typeof block.text === 'string' && block.text.trim() !== '') {
            parts.push(h(TextBlock, { key: 'r' + index, label: t('label.thinking'), text: block.text }));
          }
          continue;
        }
        if (block.kind === 'tool-call') {
          parts.push(
            h(ToolCall, {
              key: 'c' + index,
              block: block,
              t: t,
              showArgs: props.detail !== 'thinking'
            })
          );
        }
      }
      if (parts.length > 0) return parts;
      return h('div', { className: 'dshfd-empty' }, t('label.noContent'));
    });

    /** One process block: reasoning, Tool calls and results, always expanded. */
    function ProcessSection(props) {
      const t = props.t;
      const items = props.items;
      const body = React.useMemo(
        function () {
          return items.map(function (item, index) {
            if (item.kind === 'tool-result') {
              return h(ToolResult, { key: 'r' + index, node: item.node, showArgs: item.showArgs, t: t });
            }
            if (item.kind === 'running') {
              return h(RunningCall, { key: 'u' + index, node: item.node, showArgs: item.showArgs, t: t });
            }
            return h(AssistantProcess, {
              key: 'a' + index,
              node: item.node,
              t: t,
              detail: props.detail
            });
          });
        },
        [items, t, props.detail]
      );
      const counts = countProcess(items);
      return h(
        'section',
        { className: 'dshfd-turn' },
        canInsertStyles ? null : h('style', null, CSS),
        h(
          'header',
          { className: 'dshfd-turnHead' },
          h('span', { className: 'dshfd-turnTitle' }, t('title')),
          h('span', { className: 'dshfd-turnMeta' }, t('turn.meta', counts)),
          props.live ? h('span', { className: 'dshfd-badge' }, t('turn.live')) : null
        ),
        h('div', { className: 'dshfd-turnBody' }, body)
      );
    }

    /**
     * Keep one bad block from breaking the conversation: a render failure shows a
     * short notice instead of a crashed Chat row.
     */
    class BlockBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }
      static getDerivedStateFromError() {
        return { failed: true };
      }
      componentDidCatch(error) {
        console.error('dsh-full-detail: turn process failed', error);
      }
      render() {
        if (this.state.failed) {
          return h(
            'div',
            { className: 'dshfd-notice' },
            canInsertStyles ? null : h('style', null, CSS),
            h('div', { className: 'dshfd-noticeTitle' }, this.props.title),
            this.props.body
          );
        }
        return this.props.children;
      }
    }

    /**
     * Settled fallback of the inline block: it renders only when the live Chat
     * node could not take over, so the same records never appear twice.
     */
    function TurnProcessBody(props) {
      const t = props.t;
      const turn = resolveTurn(props.turn);
      const turnNumber = typeof turn.turn === 'number' ? turn.turn : undefined;
      /* Arm the fallback only after the live blocks had a chance to report;
         otherwise a page load would paint every Turn's process twice. */
      const armedState = React.useState(false);
      const armed = armedState[0];
      const setArmed = armedState[1];
      React.useEffect(
        function () {
          if (armed) return undefined;
          const timer = setTimeout(function () {
            setArmed(true);
          }, 600);
          return function () {
            clearTimeout(timer);
          };
        },
        [armed]
      );
      const yielded = React.useSyncExternalStore(subscribeLiveRendered, function () {
        return hasLiveTurn(turnNumber);
      });
      const detail = React.useSyncExternalStore(subscribeDetail, readDetail);
      const startSeq = turn.start && typeof turn.start.seq === 'number' ? turn.start.seq : 0;
      const closingSeq = typeof props.seq === 'number' ? props.seq : 0;
      const turnEndSeq = turn.end && typeof turn.end.seq === 'number' ? turn.end.seq : 0;
      const endSeq = turnEndSeq > 0 ? Math.max(closingSeq, turnEndSeq) : Number.POSITIVE_INFINITY;
      const items = props.useTrajectory(
        function (snapshot) {
          if (detail === 'normal' || turnNumber === undefined) return EMPTY_ITEMS;
          return selectTurnItems(snapshot || EMPTY_SNAPSHOT, turnNumber, startSeq, endSeq, detail === 'verbose');
        },
        sameItems
      );
      const list = Array.isArray(items) ? items : EMPTY_ITEMS;
      if (!armed || yielded || turnNumber === undefined || list.length === 0) return null;
      return h(ProcessSection, { items: list, live: turn.status === 'open', t: t, detail: detail });
    }

    /** Entry component: guards the trajectory hook before any hook runs. */
    function TurnProcess(props) {
      const t = typeof props.t === 'function' ? props.t : FALLBACK_T;
      if (typeof props.useTrajectory !== 'function') {
        return h(
          'div',
          { className: 'dshfd-notice' },
          canInsertStyles ? null : h('style', null, CSS),
          h('div', { className: 'dshfd-noticeTitle' }, t('unavailable.title'))
        );
      }
      return h(
        BlockBoundary,
        { title: t('error.title'), body: t('error.body') },
        h(TurnProcessBody, {
          turn: props.turn,
          seq: props.seq,
          useTrajectory: props.useTrajectory,
          t: t
        })
      );
    }

    /** Session-header control: how much of the process the inline block shows. */
    function DetailControl(props) {
      const t = typeof props.t === 'function' ? props.t : FALLBACK_T;
      const level = React.useSyncExternalStore(subscribeDetail, readDetail);
      return h(
        'div',
        { className: 'dshfd-detail' },
        canInsertStyles ? null : h('style', null, CSS),
        h(
          'select',
          {
            className: 'dshfd-detailSelect',
            value: level,
            title: t('detail.title'),
            'aria-label': t('detail.title'),
            onChange: function (event) {
              writeDetail(event.target.value);
            }
          },
          h('option', { value: 'normal' }, t('detail.normal')),
          h('option', { value: 'thinking' }, t('detail.thinking')),
          h('option', { value: 'verbose' }, t('detail.verbose'))
        )
      );
    }

    /** Chat node kind contributed by this package: one block per Turn. */
    const CHAT_NODE_KIND = 'full-detail';

    /**
     * Live inline block: Chat renders it right after the Turn's user message, so
     * reasoning and Tool calls stream into the conversation as they are recorded
     * instead of appearing only when the Turn closes.
     */
    function LiveTurnNode(props) {
      const t = typeof props.t === 'function' ? props.t : FALLBACK_T;
      const detail = React.useSyncExternalStore(subscribeDetail, readDetail);
      const node = props.node && typeof props.node === 'object' ? props.node : null;
      const data = node && node.data && typeof node.data === 'object' ? node.data : null;
      const seq = data && typeof data.seq === 'number' ? data.seq : -1;
      const useTrajectory = typeof props.useTrajectory === 'function' ? props.useTrajectory : NOOP_HOOK;
      const view = useTrajectory(function (snapshot) {
        if (detail === 'normal') return EMPTY_VIEW;
        return buildNodeView(snapshot, seq, detail === 'verbose');
      }, sameNodeView);
      const items = view && Array.isArray(view.items) ? view.items : EMPTY_ITEMS;
      const hasContent = items.length > 0;
      React.useEffect(
        function () {
          if (hasContent) markLiveTurn(view.turn);
        },
        [hasContent, view.turn]
      );
      if (!hasContent) return null;
      return h(ProcessSection, { items: items, live: view.live === true, t: t, detail: detail });
    }

    /** Conversation Definition that places one process block after each prompt. */
    const CHAT_NODE_DEFINITION = {
      kind: CHAT_NODE_KIND,
      target: 'chat',
      match: function (event) {
        if (!event || event.type !== 'user/message') return null;
        const source = event.data && event.data.source;
        if (!source || source.kind !== 'user') return null;
        return { id: String(event.seq), role: 'start' };
      },
      start: function (_context, match) {
        return { seq: match.event.seq };
      },
      update: function (context) {
        return context.state;
      },
      buildViewNode: function (context) {
        const start = context.start;
        if (!start || !start.event) return null;
        const first = context.matches && context.matches[0];
        const location = start.location || (first && first.location) || { kind: 'unresolved' };
        return {
          key: context.key,
          kind: CHAT_NODE_KIND,
          id: context.id,
          target: 'chat',
          anchorSeq: start.event.seq + 0.5,
          location: location,
          visibility: 'visible',
          groupTree: 'turn',
          data: { seq: start.event.seq }
        };
      }
    };

    /**
     * Client plugin body: one process block per Turn, rendered inside the
     * conversation right after the prompt and streaming while the Turn runs.
     */
    function apply(ctx) {
      const locale = ctx.locale;
      ctx.effect(function () {
        return locale.register(NS, DICT);
      }, 'dsh-full-detail: dictionaries');

      const t = locale.bind(NS);

      if (canInsertStyles) {
        ctx.effect(function () {
          return styles.insert(CSS);
        }, 'dsh-full-detail: styles');
      }

      ctx.slots.inject('conversation.session.header.utilities', function () {
        return ctx.slots.register(
          {
            name: 'conversation.session.header.utilities',
            id: 'full-detail-level',
            order: 40,
            locale: NS
          },
          DetailControl
        );
      });

      ctx.slots.inject('conversation.chat.node', function () {
        const effects = [];
        try {
          const uiConversation = ctx.get('uiConversation');
          if (uiConversation && uiConversation.events && typeof uiConversation.events.register === 'function') {
            effects.push(uiConversation.events.register(CHAT_NODE_DEFINITION));
          } else {
            console.error('dsh-full-detail: uiConversation is unavailable');
          }
        } catch (error) {
          console.error('dsh-full-detail: chat node definition rejected', error);
        }
        effects.push(
          ctx.slots.register(
            {
              name: 'conversation.chat.node',
              key: CHAT_NODE_KIND,
              locale: NS
            },
            LiveTurnNode
          )
        );
        return effects;
      });

      ctx.slots.inject('conversation.chat.turnTail', function () {
        return ctx.slots.register(
          {
            name: 'conversation.chat.turnTail',
            id: 'full-detail',
            order: 10,
            locale: NS,
            label: function () {
              return t('title');
            }
          },
          TurnProcess
        );
      });
    }

    return {
      inject: ['slots', 'locale'],
      apply: apply
    };
  }
});
