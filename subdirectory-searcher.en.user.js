// ==UserScript==
// @name         Subdirectory Deep Text Searcher
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  Deep full-text search within a website subdirectory with paragraph context preview and text-fragment highlight links.
// @author       You
// @match        http://*/*
// @match        https://*/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
    'use strict';

    // 1. Create Floating Button & UI Panel
    const btn = document.createElement('button');
    btn.innerHTML = '🔍 Deep Search';
    btn.style.cssText = `
        position: fixed; bottom: 30px; right: 30px; z-index: 999999;
        padding: 10px 16px; background: #2563eb; color: #fff; border: none;
        border-radius: 8px; font-size: 14px; font-weight: bold; cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15); transition: all 0.2s;
    `;
    document.body.appendChild(btn);

    const panel = document.createElement('div');
    panel.style.cssText = `
        position: fixed; bottom: 80px; right: 30px; z-index: 999999;
        width: 520px; max-height: 650px; background: #ffffff; border: 1px solid #e5e7eb;
        border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        padding: 16px; display: none; flex-direction: column; gap: 10px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #1f2937;
    `;
    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f3f4f6; padding-bottom:8px;">
            <strong style="font-size:15px;">🌐 Subdirectory Deep Text Searcher</strong>
            <span id="close-panel" style="cursor:pointer; color:#9ca3af; font-size:18px;">&times;</span>
        </div>
        <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;">
                <label style="font-size:12px; color:#6b7280;">Target Scope (Restricted to this path and subpaths):</label>
                <span id="reset-url" style="font-size:11px; color:#2563eb; cursor:pointer;">Use Current URL</span>
            </div>
            <input id="src-url" type="text" value="${location.href}" style="width:100%; padding:6px; border:1px solid #d1d5db; border-radius:6px; box-sizing:border-box; font-size:12px;" />
        </div>
        <div>
            <label style="font-size:12px; color:#6b7280; display:block; margin-bottom:2px;">Keywords (Space-separated for multiple words, case-insensitive):</label>
            <input id="src-keyword" type="text" placeholder="e.g., API reference or v2.0 update" style="width:100%; padding:6px; border:1px solid #d1d5db; border-radius:6px; box-sizing:border-box; font-size:13px;" />
        </div>
        <div style="display:flex; gap:10px;">
            <div style="flex:1;">
                <label style="font-size:12px; color:#6b7280; display:block; margin-bottom:2px;">Max Pages to Crawl:</label>
                <input id="src-maxpages" type="number" value="60" style="width:100%; padding:6px; border:1px solid #d1d5db; border-radius:6px; box-sizing:border-box; font-size:12px;" />
            </div>
            <div style="flex:1;">
                <label style="font-size:12px; color:#6b7280; display:block; margin-bottom:2px;">Crawl Depth:</label>
                <input id="src-maxdepth" type="number" value="2" style="width:100%; padding:6px; border:1px solid #d1d5db; border-radius:6px; box-sizing:border-box; font-size:12px;" />
            </div>
        </div>
        <button id="start-search" style="width:100%; padding:8px; background:#10b981; color:#fff; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">Start Deep Search</button>
        <div id="status-text" style="font-size:12px; color:#4b5563; font-weight:bold;">Ready</div>

        <!-- Tabs -->
        <div style="display:flex; border-bottom:1px solid #e5e7eb; margin-top:2px;">
            <div id="tab-matches-btn" style="flex:1; text-align:center; padding:6px; font-size:12px; font-weight:bold; cursor:pointer; border-bottom:2px solid #2563eb; color:#2563eb;">🎯 Matched Paragraphs (<span id="matches-count">0</span>)</div>
            <div id="tab-logs-btn" style="flex:1; text-align:center; padding:6px; font-size:12px; font-weight:bold; cursor:pointer; color:#6b7280;">🌐 Crawl Log (<span id="logs-count">0</span>)</div>
        </div>

        <!-- Matched Paragraphs Tab -->
        <div id="tab-matches" style="flex:1; overflow-y:auto; max-height:220px; border:1px solid #f3f4f6; border-radius:6px; padding:8px; font-size:12px; display:flex; flex-direction:column; gap:8px;"></div>

        <!-- Crawl Log Tab -->
        <div id="tab-logs" style="flex:1; overflow-y:auto; max-height:220px; border:1px solid #f3f4f6; border-radius:6px; padding:6px; font-size:11px; display:none; background:#f9fafb; font-family:monospace;"></div>

        <button id="export-csv" style="width:100%; padding:6px; background:#6b7280; color:#fff; border:none; border-radius:6px; font-size:12px; cursor:pointer; display:none;">📥 Export Results to CSV/Excel</button>
    `;
    document.body.appendChild(panel);

    // 2. UI Event Listeners
    btn.onclick = () => panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    panel.querySelector('#close-panel').onclick = () => panel.style.display = 'none';
    panel.querySelector('#reset-url').onclick = () => panel.querySelector('#src-url').value = location.href;

    const tabMatchesBtn = panel.querySelector('#tab-matches-btn');
    const tabLogsBtn = panel.querySelector('#tab-logs-btn');
    const tabMatches = panel.querySelector('#tab-matches');
    const tabLogs = panel.querySelector('#tab-logs');

    tabMatchesBtn.onclick = () => {
        tabMatches.style.display = 'flex';
        tabLogs.style.display = 'none';
        tabMatchesBtn.style.borderBottom = '2px solid #2563eb';
        tabMatchesBtn.style.color = '#2563eb';
        tabLogsBtn.style.borderBottom = 'none';
        tabLogsBtn.style.color = '#6b7280';
    };

    tabLogsBtn.onclick = () => {
        tabMatches.style.display = 'none';
        tabLogs.style.display = 'block';
        tabLogsBtn.style.borderBottom = '2px solid #2563eb';
        tabLogsBtn.style.color = '#2563eb';
        tabMatchesBtn.style.borderBottom = 'none';
        tabMatchesBtn.style.color = '#6b7280';
    };

    let searchResults = [];
    let logCount = 0;

    function addLog(url, status, msg = '') {
        logCount++;
        panel.querySelector('#logs-count').innerText = logCount;
        const div = document.createElement('div');
        div.style.cssText = 'padding: 2px 0; border-bottom: 1px dashed #e5e7eb; word-break: break-all;';
        let statusColor = status === '200 OK' ? '#10b981' : '#ef4444';
        div.innerHTML = `<span style="color:${statusColor}; font-weight:bold;">[${status}]</span> <a href="${url}" target="_blank" style="color:#4b5563; text-decoration:none;">${url}</a> ${msg ? `<span style="color:#f59e0b;">(${msg})</span>` : ''}`;
        tabLogs.appendChild(div);
        tabLogs.scrollTop = tabLogs.scrollHeight;
    }

    // 3. Core Search Logic
    panel.querySelector('#start-search').onclick = async () => {
        let baseUrl = panel.querySelector('#src-url').value.trim();
        const rawKeyword = panel.querySelector('#src-keyword').value.trim();
        const maxPages = parseInt(panel.querySelector('#src-maxpages').value) || 60;
        const maxDepth = parseInt(panel.querySelector('#src-maxdepth').value) || 2;

        const statusEl = panel.querySelector('#status-text');
        const exportBtn = panel.querySelector('#export-csv');

        if (!rawKeyword) {
            alert('Please enter at least one keyword!');
            return;
        }

        const keywords = rawKeyword.split(/\s+/).filter(k => k.length > 0);

        searchResults = [];
        logCount = 0;
        tabMatches.innerHTML = '';
        tabLogs.innerHTML = '';
        panel.querySelector('#matches-count').innerText = '0';
        panel.querySelector('#logs-count').innerText = '0';
        exportBtn.style.display = 'none';
        statusEl.innerText = 'Initializing crawl...';
        panel.querySelector('#start-search').disabled = true;

        const visited = new Set();
        const queue = [{ url: baseUrl, depth: 0 }];

        while (queue.length > 0 && visited.size < maxPages) {
            const { url, depth } = queue.shift();
            const cleanUrl = url.split('#')[0];

            if (visited.has(cleanUrl) || depth > maxDepth) continue;
            visited.add(cleanUrl);

            statusEl.innerText = `[${visited.size}/${maxPages}] Crawling: ${cleanUrl.substring(0, 32)}...`;

            try {
                const res = await fetchPage(cleanUrl);
                if (res.status !== 200) {
                    addLog(cleanUrl, `HTTP ${res.status}`);
                    continue;
                }

                const htmlText = res.responseText;
                const parser = new DOMParser();
                const doc = parser.parseFromString(htmlText, 'text/html');

                const pageTitle = doc.title.trim() || cleanUrl;
                const matchedParagraphs = extractParagraphsMultiKeywords(doc, keywords);

                if (matchedParagraphs.length > 0) {
                    matchedParagraphs.forEach(para => {
                        const targetUrl = `${cleanUrl}#:~:text=${encodeURIComponent(para)}`;
                        const item = {
                            title: pageTitle,
                            url: targetUrl,
                            rawUrl: cleanUrl,
                            paragraph: para
                        };
                        searchResults.push(item);
                        renderMatchCard(item, keywords);
                    });

                    panel.querySelector('#matches-count').innerText = searchResults.length;
                    addLog(cleanUrl, '200 OK', `Found ${matchedParagraphs.length} match(es)`);
                } else {
                    addLog(cleanUrl, '200 OK');
                }

                if (depth < maxDepth) {
                    const links = Array.from(doc.querySelectorAll('a[href]'));
                    for (const a of links) {
                        try {
                            const rawHref = a.getAttribute('href');
                            if (!rawHref || rawHref.startsWith('javascript:') || rawHref.startsWith('mailto:')) continue;
                            const nextUrl = new URL(rawHref, cleanUrl).href.split('#')[0];
                            if (nextUrl.startsWith(baseUrl) && !visited.has(nextUrl)) {
                                queue.push({ url: nextUrl, depth: depth + 1 });
                            }
                        } catch (e) {}
                    }
                }
            } catch (err) {
                addLog(cleanUrl, 'FAIL', 'Network error');
            }
        }

        panel.querySelector('#start-search').disabled = false;

        if (searchResults.length > 0) {
            statusEl.innerText = `Done! Crawled ${visited.size} page(s), found ${searchResults.length} matching paragraph(s).`;
            exportBtn.style.display = 'block';
        } else {
            statusEl.innerText = `Done! Crawled ${visited.size} page(s). No matches found.`;
            tabMatches.innerHTML = `
                <div style="color:#6b7280; font-size:12px; padding:10px; line-height:1.6; text-align:center;">
                    💡 <strong>No results found? Try this:</strong><br>
                    1. Double-check keyword spelling or broaden your search.<br>
                    2. Increase the "Max Pages to Crawl" (e.g., to 150).<br>
                    3. Check the "🌐 Crawl Log" tab to verify visited pages.
                </div>
            `;
        }
    };

    function extractParagraphsMultiKeywords(doc, keywords) {
        const paragraphs = [];
        const elements = doc.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, td, div, span, blockquote');

        elements.forEach(el => {
            if (el.children.length > 0 && el.querySelector('p, div, ul, table')) return;

            const text = el.innerText ? el.innerText.trim() : '';
            if (text) {
                const isMatchAll = keywords.every(kw => {
                    const reg = new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
                    return reg.test(text);
                });

                if (isMatchAll) {
                    const cleanText = text.replace(/\s+/g, ' ');
                    if (!paragraphs.includes(cleanText) && cleanText.length > 2) {
                        paragraphs.push(cleanText);
                    }
                }
            }
        });
        return paragraphs;
    }

    function renderMatchCard(item, keywords) {
        const card = document.createElement('div');
        card.style.cssText = `
            background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 8px 10px;
            display: flex; flex-direction: column; gap: 4px;
        `;

        let highlightedPara = item.paragraph;
        keywords.forEach(kw => {
            const escapeKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            highlightedPara = highlightedPara.replace(new RegExp(`(${escapeKw})`, 'gi'), '<mark style="background:#fef08a; padding:0 2px; border-radius:2px;">$1</mark>');
        });

        card.innerHTML = `
            <div style="font-weight:bold; color:#1f2937; font-size:12px; display:flex; justify-content:space-between;">
                <span>📄 ${item.title}</span>
                <a href="${item.url}" target="_blank" style="color:#2563eb; text-decoration:none; font-weight:normal; font-size:11px;">Jump to Paragraph ↗</a>
            </div>
            <div style="font-size:11px; color:#4b5563; line-height:1.4; background:#ffffff; padding:6px; border-radius:4px; border:1px solid #f3f4f6;">
                "${highlightedPara}"
            </div>
        `;
        tabMatches.appendChild(card);
    }

    function fetchPage(url) {
        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: "GET",
                url: url,
                timeout: 8000,
                onload: (res) => resolve(res),
                onerror: () => resolve({ status: 'ERROR', responseText: '' }),
                ontimeout: () => resolve({ status: 'TIMEOUT', responseText: '' })
            });
        });
    }

    // 4. CSV Export
    panel.querySelector('#export-csv').onclick = () => {
        if (searchResults.length === 0) return;
        let csvContent = "\uFEFFPage Title,Matched Paragraph Context,Direct URL\n";
        searchResults.forEach(row => {
            const safeTitle = `"${row.title.replace(/"/g, '""')}"`;
            const safePara = `"${row.paragraph.replace(/"/g, '""')}"`;
            const safeUrl = `"${row.url.replace(/"/g, '""')}"`;
            csvContent += `${safeTitle},${safePara},${safeUrl}\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', `search_results_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
})();
