/* ==========================================================================
   Math Renderer (KaTeX primary + rich offline LaTeX-to-HTML fallback)
   ========================================================================== */
(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** Find balanced {...} starting at idx (where str[idx] === '{') */
  function readBraceGroup(str, idx) {
    if (str[idx] !== '{') return null;
    let depth = 0;
    for (let i = idx; i < str.length; i++) {
      if (str[i] === '\\') {
        i++;
        continue;
      }
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(idx + 1, i), end: i + 1 };
        }
      }
    }
    return { content: str.slice(idx + 1), end: str.length };
  }

  /** Read optional [...] argument */
  function readBracketGroup(str, idx) {
    if (str[idx] !== '[') return null;
    let depth = 0;
    for (let i = idx; i < str.length; i++) {
      if (str[i] === '[') depth++;
      else if (str[i] === ']') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(idx + 1, i), end: i + 1 };
        }
      }
    }
    return null;
  }

  const SYMBOL_MAP = {
    '\\alpha': 'α',
    '\\beta': 'β',
    '\\gamma': 'γ',
    '\\delta': 'δ',
    '\\Delta': 'Δ',
    '\\epsilon': 'ε',
    '\\varepsilon': 'ε',
    '\\theta': 'θ',
    '\\vartheta': 'ϑ',
    '\\lambda': 'λ',
    '\\mu': 'μ',
    '\\pi': 'π',
    '\\rho': 'ρ',
    '\\sigma': 'σ',
    '\\tau': 'τ',
    '\\phi': 'φ',
    '\\varphi': 'φ',
    '\\omega': 'ω',
    '\\Omega': 'Ω',
    '\\circ': '°',
    '\\degree': '°',
    '\\pm': '±',
    '\\mp': '∓',
    '\\times': '×',
    '\\cdot': '·',
    '\\div': '÷',
    '\\le': '≤',
    '\\leq': '≤',
    '\\ge': '≥',
    '\\geq': '≥',
    '\\neq': '≠',
    '\\ne': '≠',
    '\\mid': ' | ',
    '\\sum': '∑',
    '\\prod': '∏',
    '\\approx': '≈',
    '\\equiv': '≡',
    '\\sim': '∼',
    '\\in': '∈',
    '\\notin': '∉',
    '\\subset': '⊂',
    '\\subseteq': '⊆',
    '\\cup': '∪',
    '\\cap': '∩',
    '\\emptyset': '∅',
    '\\infty': '∞',
    '\\angle': '∠',
    '\\measuredangle': '∡',
    '\\triangle': '△',
    '\\perp': '⊥',
    '\\parallel': '∥',
    '\\to': '→',
    '\\rightarrow': '→',
    '\\leftarrow': '←',
    '\\Rightarrow': '⇒',
    '\\Leftarrow': '⇐',
    '\\Leftrightarrow': '⇔',
    '\\iff': '⇔',
    '\\implies': '⇒',
    '\\therefore': '∴',
    '\\because': '∵',
    '\\cdots': '⋯',
    '\\ldots': '…',
    '\\dots': '…',
    '\\quad': '&emsp;',
    '\\qquad': '&emsp;&emsp;',
    '\\,': '&thinsp;',
    '\\;': '&ensp;',
    '\\:': '&ensp;',
    '\\!': '',
    '\\{': '{',
    '\\}': '}',
    '\\%': '%',
    '\\$': '$',
    '\\|': '‖'
  };

  const FUNC_NAMES = new Set([
    'sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'cosec',
    'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh',
    'log', 'ln', 'lim', 'max', 'min', 'det', 'deg', 'rad', 'mod'
  ]);

  function latexToHtmlFallback(tex) {
    let s = tex.trim();
    // Handle \begin{cases}...\end{cases}
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, inner) {
      const rows = inner.split('\\\\').map(function (r) {
        return '<span class="m-case-row">' + latexToHtmlFallback(r.replace(/&/g, ' &nbsp; ')) + '</span>';
      });
      return '<span class="m-cases"><span class="m-brace">{</span><span class="m-cases-body">' + rows.join('') + '</span></span>';
    });

    let out = '';
    let i = 0;

    while (i < s.length) {
      const ch = s[i];

      if (ch === '\\') {
        // Check escaped punctuation like \, \; \{ \} \% \\
        const two = s.slice(i, i + 2);
        if (two === '\\\\') {
          out += '<br>';
          i += 2;
          continue;
        }
        if (SYMBOL_MAP[two] !== undefined) {
          out += SYMBOL_MAP[two];
          i += 2;
          continue;
        }

        // Read command name
        let j = i + 1;
        while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        const cmd = s.slice(i, j);
        const name = cmd.slice(1);

        // Skip trailing whitespace after command before brace
        let k = j;
        while (k < s.length && s[k] === ' ') k++;

        if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
          const g1 = readBraceGroup(s, k);
          if (g1) {
            let k2 = g1.end;
            while (k2 < s.length && s[k2] === ' ') k2++;
            const g2 = readBraceGroup(s, k2);
            if (g2) {
              out +=
                '<span class="m-frac"><span class="m-num">' +
                latexToHtmlFallback(g1.content) +
                '</span><span class="m-den">' +
                latexToHtmlFallback(g2.content) +
                '</span></span>';
              i = g2.end;
              continue;
            }
          }
        } else if (name === 'sqrt') {
          let idxHtml = '';
          let k2 = k;
          const opt = readBracketGroup(s, k2);
          if (opt) {
            idxHtml = '<sup class="m-root-idx">' + latexToHtmlFallback(opt.content) + '</sup>';
            k2 = opt.end;
            while (k2 < s.length && s[k2] === ' ') k2++;
          }
          const g = readBraceGroup(s, k2);
          if (g) {
            out +=
              '<span class="m-sqrt">' +
              idxHtml +
              '<span class="m-rad">√</span><span class="m-radicand">' +
              latexToHtmlFallback(g.content) +
              '</span></span>';
            i = g.end;
            continue;
          }
        } else if (name === 'text' || name === 'mathrm' || name === 'operatorname') {
          const g = readBraceGroup(s, k);
          if (g) {
            out += '<span class="m-text">' + escapeHtml(g.content) + '</span>';
            i = g.end;
            continue;
          }
        } else if (name === 'mathbf' || name === 'textbf') {
          const g = readBraceGroup(s, k);
          if (g) {
            out += '<strong class="m-bold">' + latexToHtmlFallback(g.content) + '</strong>';
            i = g.end;
            continue;
          }
        } else if (name === 'overline' || name === 'bar') {
          const g = readBraceGroup(s, k);
          if (g) {
            out += '<span class="m-overline">' + latexToHtmlFallback(g.content) + '</span>';
            i = g.end;
            continue;
          }
        } else if (name === 'vec') {
          const g = readBraceGroup(s, k);
          if (g) {
            out += '<span class="m-vec">' + latexToHtmlFallback(g.content) + '</span>';
            i = g.end;
            continue;
          }
        } else if (name === 'widehat' || name === 'hat') {
          const g = readBraceGroup(s, k);
          if (g) {
            out += '<span class="m-widehat">' + latexToHtmlFallback(g.content) + '</span>';
            i = g.end;
            continue;
          }
        } else if (name === 'mathbb') {
          const g = readBraceGroup(s, k);
          if (g) {
            const bbMap = { R: 'ℝ', Z: 'ℤ', N: 'ℕ', Q: 'ℚ', C: 'ℂ' };
            const inner = g.content.trim();
            out += '<span class="m-bb">' + (bbMap[inner] || escapeHtml(inner)) + '</span>';
            i = g.end;
            continue;
          }
        } else if (name === 'left' || name === 'right') {
          // Consume following delimiter
          if (k < s.length) {
            if (s[k] === '.') {
              i = k + 1;
              continue;
            }
            if (s[k] === '\\' && (s[k + 1] === '{' || s[k + 1] === '}' || s[k + 1] === '|')) {
              out += s[k + 1];
              i = k + 2;
              continue;
            }
            out += escapeHtml(s[k]);
            i = k + 1;
            continue;
          }
          i = k;
          continue;
        } else if (name === 'displaystyle' || name === 'limits') {
          i = k;
          continue;
        } else if (FUNC_NAMES.has(name)) {
          out += '<span class="m-op">' + name + '</span>';
          i = j;
          continue;
        } else if (SYMBOL_MAP[cmd] !== undefined) {
          out += SYMBOL_MAP[cmd];
          i = j;
          continue;
        } else {
          out += escapeHtml(name);
          i = j;
          continue;
        }
      }

      if (ch === '^' || ch === '_') {
        const tag = ch === '^' ? 'sup' : 'sub';
        let k = i + 1;
        while (k < s.length && s[k] === ' ') k++;
        let argHtml = '';
        if (s[k] === '{') {
          const g = readBraceGroup(s, k);
          if (g) {
            // Special case: ^{\circ} -> ° directly
            if (ch === '^' && g.content.trim() === '\\circ') {
              out += '°';
              i = g.end;
              continue;
            }
            argHtml = latexToHtmlFallback(g.content);
            i = g.end;
          } else {
            i = k + 1;
          }
        } else if (s[k] === '\\') {
          let m = k + 1;
          while (m < s.length && /[a-zA-Z]/.test(s[m])) m++;
          const subCmd = s.slice(k, m);
          if (ch === '^' && subCmd === '\\circ') {
            out += '°';
            i = m;
            continue;
          }
          argHtml = SYMBOL_MAP[subCmd] || escapeHtml(subCmd.slice(1));
          i = m;
        } else if (k < s.length) {
          argHtml = escapeHtml(s[k]);
          i = k + 1;
        } else {
          i = k;
        }
        out += '<' + tag + ' class="m-' + tag + '">' + argHtml + '</' + tag + '>';
        continue;
      }

      if (ch === '{') {
        const g = readBraceGroup(s, i);
        if (g) {
          out += latexToHtmlFallback(g.content);
          i = g.end;
          continue;
        }
      }

      if (ch === '-' && (i === 0 || /[=+\-*/(,\[{<>]/.test(s[i - 1]))) {
        out += '−';
        i++;
        continue;
      }
      if (ch === '-') {
        out += ' − ';
        i++;
        continue;
      }
      if (ch === '+') {
        out += ' + ';
        i++;
        continue;
      }
      if (ch === '=') {
        out += ' = ';
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return out;
  }

  function renderMathExpr(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: false
        });
      } catch (e) {
        // Fall through to built-in renderer
      }
    }
    const html = latexToHtmlFallback(tex);
    if (displayMode) {
      return '<div class="m-display"><span class="m-math">' + html + '</span></div>';
    }
    return '<span class="m-math">' + html + '</span>';
  }

  /**
   * Renders prose containing inline $...$ and display $$...$$ LaTeX into HTML.
   * Supports multi-line strings (\n -> line breaks/paragraphs).
   */
  function renderTextWithMath(text, options) {
    if (text == null) return '';
    const opts = options || {};
    const raw = String(text);

    // Split on display $$...$$ and inline $...$
    const tokens = [];
    let i = 0;
    let buf = '';

    while (i < raw.length) {
      if (raw[i] === '\\' && raw[i + 1] === '$') {
        buf += '$';
        i += 2;
        continue;
      }
      if (raw[i] === '$' && raw[i + 1] === '$') {
        if (buf) {
          tokens.push({ type: 'text', value: buf });
          buf = '';
        }
        const closeIdx = raw.indexOf('$$', i + 2);
        if (closeIdx !== -1) {
          tokens.push({ type: 'display', value: raw.slice(i + 2, closeIdx) });
          i = closeIdx + 2;
          continue;
        }
      }
      if (raw[i] === '$') {
        const closeIdx = raw.indexOf('$', i + 1);
        if (closeIdx !== -1) {
          if (buf) {
            tokens.push({ type: 'text', value: buf });
            buf = '';
          }
          tokens.push({ type: 'inline', value: raw.slice(i + 1, closeIdx) });
          i = closeIdx + 1;
          continue;
        }
      }
      buf += raw[i];
      i++;
    }
    if (buf) tokens.push({ type: 'text', value: buf });

    let html = tokens
      .map(function (tok) {
        if (tok.type === 'display') return renderMathExpr(tok.value, true);
        if (tok.type === 'inline') return renderMathExpr(tok.value, false);
        let t = escapeHtml(tok.value);
        // Basic bold **text** support in explanations
        t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        if (opts.preserveLines !== false) {
          t = t.replace(/\n/g, '<br>');
        }
        return t;
      })
      .join('');

    return html;
  }

  window.TrigMath = {
    render: renderTextWithMath,
    renderExpr: renderMathExpr,
    isKatexReady: function () {
      return !!(window.katex && typeof window.katex.renderToString === 'function');
    }
  };
})();
