/* Rira Elenon v22: direct-target word lookup for dialogue, awards, and notifications.
 * Data: client/data/oravia-game-dictionary.json (snapshot provided by creator).
 * No game state, server calls, localStorage, or gameplay logic is changed.
 */
(function (global) {
    'use strict';
    var dictionary = null;
    var blockIndex = Object.create(null);
    var loading = null;
    var popup = null;
    var activeWord = null;
    var root = null;
    var introRoot = null;
    var helpPanel = null;
    var gameplayRoots = [];
    var consumedPointer = false;
    var exactMeanings = {tais: 'leader', tai: 'leader', tum: 'weapon; weapons', fal: 'young', nolili: 'always; forever', 'wa-saba': 'cause water to flow', ah: 'Ah!', 'anivari-selota': 'restore'};
    var shortForms = { do: 'ando', fou: 'anifou', dai: 'anidai', sora: 'dasora', sari: 'yosari' };
    var grammar = {
        a: 'Marks the subject or a nominal predicate.',
        i: 'Marks an action.',
        e: 'Marks the direct object.',
        u: 'To; for; recipient.',
        o: 'Emphasis; focus.',
        ia: 'Yes; also a yes/no-question tag.',
        li: 'Time; frequency.',
        yes: 'Wear; get dressed.',
        dia: 'Role; doer.',
        rira: 'Internet.',
        eosus: 'Reported; hearsay evidence.',
        mir: 'Many, much (quantity).',
        dom: 'Place.',
        bo: 'House; home.',
        gai: 'Easy; simple; merely; just.',
        ha: 'Laughter sound.',
        nimas: 'We.',
        runas: 'You (plural).',
        hayas: 'They.',
        nc: 'Neidens coter; experience points.',
        vio: 'Change; transformation.',
        'elemi-vio': 'Revive; return to life.',
        nesunya: 'Not at all; never.',
        nedas: 'Completely; always.',
        nepar: 'Somewhat; a little.',
        cenon: 'How? (manner; in what way).',
        jenpur: 'Under; below.',
        cene: 'How much? To what degree?',
        cadom: 'Where.',
        cedom: 'Where?',
        caora: 'Because; the reason that.',
        cali: 'When.',
        ga: 'Compared with; than.',
        au: 'Gold.',
        yar: 'Light; shine.',
        lor: 'Benefit.',
        sira: 'Size; small.',
        'yopoh-sari': 'Red-yellow; orange.',
        fene: 'Rest; relax.',
        sioer: 'Game; play.' 
    };
    var suffixMeanings = {
        um: 'negation (-um): not / does not',
        ar: 'completed aspect (-ar): already finished',
        is: 'prospective aspect (-is): not yet / forthcoming',
        s: 'compound modifier (-s): part of a compound'
    };
    function normalize(token) {
        return String(token || '').replace(/^[^A-Za-z']+|[^A-Za-z-]+$/g, '').toLowerCase();
    }
    function loadDictionary() {
        if (loading) return loading;
        loading = fetch('data/oravia-game-dictionary.json', { credentials: 'same-origin' })
            .then(function (resp) {
                if (!resp.ok) throw new Error('Dictionary HTTP ' + resp.status);
                return resp.json();
            })
            .then(function (entries) {
                dictionary = Object.create(null);
                entries.forEach(function (entry) {
                    if (!entry.w) return;
                    dictionary[entry.w.toLowerCase()] = entry;
                    (entry.bd || []).forEach(function (part) {
                        var sound = String(part.sound || '').toLowerCase();
                        if (!sound || !part.meaning) return;
                        if (!blockIndex[sound]) blockIndex[sound] = [];
                        String(part.meaning).split(/[,\/]/).forEach(function(g) {
                            g = g.trim();
                            if (g && blockIndex[sound].indexOf(g) < 0) blockIndex[sound].push(g);
                        });
                    });
                });
                return dictionary;
            });
        return loading;
    }
    function lookup(token) {
        var w = normalize(token);
        if (!w) return null;
        if (exactMeanings[w]) return {word: token, meaning: exactMeanings[w], status: 'definition'};
        var entry, note = '', status = 'dictionary';
        if (dictionary && dictionary[w]) entry = dictionary[w];
        if (!entry && w.charAt(0) === "'") {
            return {word: token, meaning: w.slice(1), status: 'import'};
        }
        if (!entry && shortForms[w] && dictionary && dictionary[shortForms[w]]) {
            entry = dictionary[shortForms[w]];
            note = '';
            status = 'derived';
        }
        if (!entry && dictionary) {
            ['um', 'ar', 'is', 's'].some(function (suffix) {
                if (!w.endsWith(suffix) || w.length <= suffix.length + 1) return false;
                var bases = [w.slice(0, -suffix.length)];
                // Stem-final u + -um is contracted: fou + -um -> foum.
                if (suffix === 'um') bases.push(w.slice(0, -1));
                return bases.some(function (base) {
                    var lemma = shortForms[base] || base;
                    if (dictionary[lemma]) {
                        entry = dictionary[lemma];
                        note = (base !== lemma ? 'Short form ' + base + ' of ' + lemma + '; ' : '') + suffixMeanings[suffix];
                        status = 'derived';
                        return true;
                    }
                    // A building block can take -s as a modifier inside a compound.
                    if (suffix === 's' && blockIndex[base]) {
                        entry = {w: base, e: blockIndex[base].join(' / ')};
                        note = suffixMeanings.s;
                        status = 'derived';
                        return true;
                    }
                    return false;
                });
            });
        }
        if (entry) {
            var gloss = entry.e || entry.ea || '';
            var detail = entry.ea && entry.ea !== entry.e ? entry.ea : '';
            if (status === 'derived' && note) {
                if (note.indexOf('negation (-um)') >= 0) gloss = 'not ' + gloss;
                else if (note.indexOf('completed aspect (-ar)') >= 0) gloss = 'already ' + gloss;
                else if (note.indexOf('prospective aspect (-is)') >= 0) gloss = 'not yet ' + gloss;
                else if (note.indexOf('compound modifier (-s)') >= 0) gloss = gloss;
                detail = ''; // Don't hide the derived meaning behind the unsuffixed expanded gloss.
            }
            return {word: token, headword: entry.w, meaning: gloss,
                expanded: detail, usage: entry.usage || '', breakdown: entry.bd || [], note: note, status: status};
        }
        if (grammar[w]) return {word: token, meaning: grammar[w], status: 'grammar'};
        if (blockIndex[w]) return {
            word: token, meaning: blockIndex[w].join(' / '), status: 'block'
        };
        if (w.startsWith('ne') && dictionary && dictionary[w.slice(2)]) {
            entry = dictionary[w.slice(2)];
            return {word: token, meaning: 'intensity of ' + (entry.e || entry.ea || ''), status: 'grammar'};
        }
        if (w.includes('-')) {
            var components = w.split('-').map(lookup);
            if (components.every(function(c) { return c && c.meaning && c.status !== 'missing'; })) {
                return {word: token, meaning: components.map(function(c) {
                    return c.meaning;
                }).join(' + '), status: 'compound', note: ''};
            }
        }
        return {word: token, meaning: 'Definition unavailable.', status: 'missing'};
    }
    function text(tag, className, content) {
        var element = document.createElement(tag);
        if (className) element.className = className;
        if (content !== undefined && content !== null) element.textContent = String(content);
        return element;
    }
    function addLine(container, title, value) {
        if (!value) return;
        var block = text('div', 'oravia-lookup-line');
        block.appendChild(text('strong', '', title + ': '));
        block.appendChild(document.createTextNode(value));
        container.appendChild(block);
    }
    function renderResult(result, anchor) {
        if (!popup) {
            popup = text('div', 'oravia-lookup-panel');
            popup.setAttribute('role','dialog');
            popup.setAttribute('aria-label','Oravia word meaning');
            document.body.appendChild(popup);
        }
        while (popup.firstChild) popup.removeChild(popup.firstChild);
        var close = text('button', 'oravia-lookup-close', '×');
        close.type = 'button'; close.setAttribute('aria-label','Close dictionary popup');
        close.addEventListener('click', function (event) { event.stopPropagation(); closePopup(); });
        popup.appendChild(close);
        popup.appendChild(text('div', 'oravia-lookup-heading', result.word));
        // Show only the English meaning to players. No source, history, or editor notes.
        var meaning = result.expanded || result.meaning;
        popup.appendChild(text('div', 'oravia-lookup-definition', meaning));
        popup.style.visibility = 'hidden';
        popup.classList.add('visible');
        var rect = anchor.getBoundingClientRect();
        var pw = popup.offsetWidth, ph = popup.offsetHeight;
        var left = Math.min(Math.max(8, rect.left), Math.max(8, innerWidth - pw - 8));
        var top = rect.bottom + 8;
        if (top + ph > innerHeight - 8) top = Math.max(8, rect.top - ph - 8);
        popup.style.left = left + 'px';
        popup.style.top = top + 'px';
        popup.style.visibility = 'visible';
    }
    function closePopup() {
        if (popup) popup.classList.remove('visible');
        if (activeWord) activeWord.classList.remove('selected');
        activeWord = null;
    }
    function showWord(word, span) {
        if (activeWord && activeWord === span) { closePopup(); return; }
        if (activeWord) activeWord.classList.remove('selected');
        activeWord = span; span.classList.add('selected');
        if (dictionary) { renderResult(lookup(word), span); return; }
        renderResult({word:word,meaning:'Loading dictionary…',status:'grammar'},span);
        loadDictionary().then(function () {
            if (activeWord === span) renderResult(lookup(word),span);
        }).catch(function (err) {
            if (activeWord === span) renderResult({word:word,meaning:'Definition unavailable.',status:'missing'},span);
        });
    }
    function decorateTextNode(node) {
        var src = node.nodeValue;
        var re = /'?[A-Za-z]+(?:-[A-Za-z]+)*/g;
        if (!re.test(src)) return;
        re.lastIndex = 0;
        var frag = document.createDocumentFragment();
        var pos = 0, hit;
        while ((hit = re.exec(src)) !== null) {
            if (hit.index > pos) frag.appendChild(document.createTextNode(src.slice(pos, hit.index)));
            var word = text('span', 'oravia-lookup-word', hit[0]);
            word.setAttribute('data-oravia-word',hit[0]);
            word.setAttribute('role','button');
            word.tabIndex = 0;
            word.setAttribute('aria-label','Look up ' + hit[0]);
            frag.appendChild(word);
            pos = re.lastIndex;
        }
        if (pos < src.length) frag.appendChild(document.createTextNode(src.slice(pos)));
        node.parentNode.replaceChild(frag,node);
    }
    function decorate(element) {
        if (!element || element.nodeType !== 1) return;
        var textNodes = [];
        var walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (!parent || parent.closest('a, button, input, .play, .link, .oravia-lookup-word, .oravia-lookup-panel, script, style')) continue;
            textNodes.push(node);
        }
        textNodes.forEach(decorateTextNode);
    }
    function attachNpcBubble(bubble) {
        var element = bubble && bubble.element && (bubble.element[0] || bubble.element);
        if (!element) return;
        element.setAttribute('data-oravia-npc','1');
        decorate(element);
    }
    function isSupportedWord(span) {
        return !!span && ((root && root.contains(span)) ||
            (introRoot && introRoot.contains(span)) ||
            (helpPanel && helpPanel.contains(span)) ||
            gameplayRoots.some(function (area) { return area.contains(span); }));
    }
    // v22: the v21 rectangle fallback captured terrain clicks against words
    // belonging to invisible/stale bubbles or overlay messages. Never infer a
    // dictionary target from the screen position. The event must actually
    // target a visible, interactive word element.
    function isVisibleWord(word) {
        if (!isSupportedWord(word)) return false;
        if (word.closest('#achievements') &&
            !document.getElementById('achievements').classList.contains('active')) return false;
        if (word.closest('#achievement-notification') &&
            !document.getElementById('achievement-notification').classList.contains('active')) return false;
        var n = word;
        while (n && n.nodeType === 1) {
            var cs = getComputedStyle(n);
            if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse' ||
                parseFloat(cs.opacity) <= 0.01) return false;
            n = n.parentElement;
        }
        return word.getClientRects().length > 0;
    }
    function selectedWord(event) {
        var target = event.target;
        if (!target || !target.closest) return null;
        // Clicks outside the actual text (including the canvas, bubble
        // background, and notification background) are never word lookups.
        var word = target.closest('.oravia-lookup-word[data-oravia-word]');
        return word && isVisibleWord(word) ? word : null;
    }
    function consumeWordEvent(event) {
        var word = selectedWord(event);
        if (!word) return false;
        event.preventDefault();
        event.stopImmediatePropagation();
        event.stopPropagation();
        return word;
    }
    // Some text (e.g., notifications) is rewritten by the game every few seconds.
    // Observe those containers and wrap newly inserted words. The observer does
    // not alter message content or the game's server / saving behavior.
    function observeText(area) {
        if (!area) return;
        gameplayRoots.push(area);
        var queued = false;
        var observer = new MutationObserver(function () {
            if (queued) return;
            queued = true;
            queueMicrotask(function () { queued = false; decorate(area); });
        });
        observer.observe(area, {childList:true, characterData:true, subtree:true});
        decorate(area);
    }
    function init() {
        root = document.getElementById('bubbles');
        introRoot = document.getElementById('intro');
        helpPanel = document.getElementById('oravia-help-panel');
        // Unlike placeholders and action controls, Oravia headings can be safely
        // divided into clickable dictionary words without affecting game actions.
        [
            '#logo .oravia-title',
            '#createcharacter h1',
            '#confirmation h1',
            '#loadcharacter h1',
            '#portrait p',
            '#about h1 .title',
            '#about #game-desc',
            '#error h1',
            '#error p',
            '#oravia-help-panel .oravia-guide-phrase'
        ].forEach(function (selector) {
            document.querySelectorAll(selector).forEach(decorate);
        });
        // These regions change dynamically; decorating only at page load
        // misses the actual speech / bottom-bar messages.
        observeText(root);
        observeText(document.getElementById('notifications'));
        observeText(document.getElementById('achievement-notification'));
        observeText(document.getElementById('achievements'));
        observeText(document.getElementById('instructions'));
        observeText(document.querySelector('#death p')); // death and disconnection message
        // Capture *before* BrowserQuest's body/foreground click-to-move handler.
        // pointerdown handles overlays; click handles normal mouse input as well.
        document.addEventListener('pointerdown', function (event) {
            var word = consumeWordEvent(event);
            consumedPointer = !!word;
            if (word) showWord(word.getAttribute('data-oravia-word'),word);
        }, true);
        document.addEventListener('click', function (event) {
            var word = consumeWordEvent(event);
            if (word && !consumedPointer) showWord(word.getAttribute('data-oravia-word'),word);
            consumedPointer = false;
        }, true);
        document.addEventListener('keydown', function (event) {
            if ((event.key === 'Enter' || event.key === ' ') &&
                event.target.matches('.oravia-lookup-word') && isSupportedWord(event.target)) {
                event.preventDefault(); event.stopPropagation();
                showWord(event.target.getAttribute('data-oravia-word'), event.target);
            }
        }, true);
        document.addEventListener('pointerdown', function (event) {
            if (!popup || !popup.classList.contains('visible')) return;
            if (!popup.contains(event.target) && !selectedWord(event)) closePopup();
        }, true);
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closePopup();
        }, true);
        var helpButton = document.getElementById('oravia-help-toggle');
        if (helpButton && helpPanel) {
            helpButton.addEventListener('click', function () {
                var open = helpPanel.hidden;
                helpPanel.hidden = !open;
                helpButton.setAttribute('aria-expanded', String(open));
                closePopup();
            });
        }
        var revive = document.getElementById('respawn');
        if (revive) revive.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                revive.click();
            }
        });
        // Asynchronous fetch; game can start and NPCs can talk even if the dictionary fails.
        loadDictionary().catch(function () { /* Error shown on first lookup. */ });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
    else init();
    global.OraviaWordLookup = { attachNpcBubble: attachNpcBubble, lookup: lookup, loadDictionary: loadDictionary };
})(window);
