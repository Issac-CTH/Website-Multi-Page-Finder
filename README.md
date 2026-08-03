# 🌐 Subdirectory Deep Text Searcher | 网站子目录全文深度搜索工具

[English Documentation](#english) | [中文使用教程](#中文教程)

---

<a name="english"></a>
## 🇬🇧 English Documentation

> **Too Long; Didn't Read (TL;DR)**: Can't find specific text in a huge documentation site? This tool automatically scans all pages in a subfolder, lists matching **paragraphs with previews**, and lets you **click to jump directly** to the highlighted text on the target page.

---

### 🚀 One-Click Installation

> ⚠️ **Prerequisites**: Make sure you have the **Tampermonkey** browser extension installed first.

1. **Step 1**: Install Tampermonkey for your browser:
   * [Chrome Extension Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   * [Edge Add-ons Store](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikflimdf formal/iikflimdf formal)
2. **Step 2**: Click one of the links below to install the script directly:
   * 📦 **[Install English Version](../../raw/main/subdirectory-searcher.en.user.js)**
   * 📦 **[Install Chinese Version](../../raw/main/subdirectory-searcher.zh-CN.user.js)**
3. **Step 3**: A Tampermonkey tab will automatically open. Click the green **"Install"** button.

---

### 📖 Step-by-Step User Guide

#### 1. Open Your Target Website
Go to any online documentation, wiki, or product manual in your browser (e.g., `https://docs.example.com/guide/`).

#### 2. Open the Search Panel
Look at the **bottom-right corner** of your browser page. You will see a blue floating button named **`🔍 Deep Search`**. Click it to expand the search panel.

> 💡 *Can't see the button? Refresh the web page (`F5` or `Ctrl + R`), and ensure Tampermonkey is enabled in your browser toolbar.*

#### 3. Fill in the Search Settings
* **Target Scope**: Auto-filled with your current URL. The tool will *only* search pages under this directory path (protecting you from wandering off to external links).
* **Keywords**: Type what you are looking for.
  * Single term: `API`
  * Multiple terms: `v2.0 update` (separate keywords with a space to match paragraphs containing **all** specified words).
* **Max Pages / Depth**: Default values (`60` pages, depth `2`) work great for most sites. Increase them if searching very large documentation sites.

#### 4. Run Search & Inspect Results
1. Click the green **"Start Deep Search"** button.
2. Watch the progress bar as it crawls the pages in real-time.
3. Once completed, review the **Matched Paragraphs** tab:
   * Each card shows the **Page Title** and a **Yellow Highlighted Preview** of the paragraph context.
4. Click **`Jump to Paragraph ↗`** at the top right of any card:
   * The target webpage will open in a new tab.
   * The browser will **automatically scroll down** and **highlight the exact paragraph** in yellow!

#### 5. Export Data (Optional)
Click the grey **`📥 Export Results to CSV/Excel`** button at the bottom to download a `.csv` file. Double-click to open it directly in Microsoft Excel or Google Sheets.

---

### ❓ Troubleshooting & Tips

* **Q: The search finished, but found 0 results?**
  * Try broadening or shortening your keywords.
  * Increase the "Max Pages to Crawl" parameter (e.g., change `60` to `150`).
  * Check the **"🌐 Crawl Log"** tab inside the panel to verify if the tool successfully fetched the subpages.
* **Q: Does this work on internal/private documentation sites?**
  * **Yes!** As long as you are already logged in via your browser, the tool automatically inherits your login cookies/session to fetch protected pages.

---
---

<a name="中文教程"></a>
## 🇨🇳 中文使用教程

> **一句话总结**：面对几百个子页面的文档网站查不到想看的段落？这个工具能自动帮你把整个子目录下的页面全刷一遍，把包含关键词的**完整段落**提取出来，点击就能**自动滚动并高亮直达**！

---

### 🚀 一键安装指南

> ⚠️ **安装前准备**：你的浏览器需要先安装 **Tampermonkey（油猴/篡改猴）** 扩展插件。

1. **第一步**：安装浏览器扩展（已安装请直接看第二步）：
   * [Chrome 商店安装链接](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   * [Edge 商店安装链接](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikflimdf formal/iikflimdf formal)
2. **第二步**：点击下方链接，一键安装搜索脚本：
   * 📦 **[点击安装 - 英文界面版](../../raw/main/subdirectory-searcher.en.user.js)**
   * 📦 **[点击安装 - 中文界面版](../../raw/main/subdirectory-searcher.zh-CN.user.js)**
3. **第三步**：浏览器会自动弹出一个油猴安装页面，点击左上角绿色的 **“安装”** 或 **“更新”** 按钮即可。

---

### 💡 零基础新手使用步骤

#### 1. 打开需要搜索的网站
在浏览器中打开你想查找的文档或产品手册网站（例如：`https://docs.example.com/guide/`）。

#### 2. 展开搜索面板
注意看网页**右下角**，会多出一个蓝色的 **`🔍 目录深度搜索`** 悬浮按钮，点击它即可展开工具面板。

> 💡 *没看到按钮？按键盘 `F5` 刷新一下页面；或者检查浏览器右上角油猴插件图标是否已被启用。*

#### 3. 填写搜索参数
* **搜索范围**：默认已填好当前网页网址。脚本**只会搜这个目录及下面的子页面**，不用担心搜到无关外链。
* **搜索关键词**：输入你要搜的内容。
  * 搜单个词：`API`
  * 搜组合词：`v2.0 更新`（用空格隔开多个词，表示筛选**同时包含**这两个词的句子）。
* **最多查找页数 / 深度**：默认设好的 `60` 页和 `2` 层深度足够绝大多数场景使用。如果文档内容特别多，可以调大页数（如改为 `150`）。

#### 4. 开始搜索与定位结果
1. 点击绿色 **“开始全站搜索”** 按钮。
2. 进度条会实时显示正在抓取的页面。
3. 搜索完成后，看 **“🎯 匹配到的段落”** 列表：
   * 每条结果都有页面标题，以及带有**黄色背景标注**的上下文段落。
4. 点击卡片右上角的蓝字 **`直达该段落 ↗`**：
   * 浏览器会自动打开该网页。
   * **自动滑动页面**，并使用黄色高亮背景**瞬间锁定**那句话！

#### 5. 导出数据（可选）
如果需要向领导提交汇报或留存数据，点击最下方的 **`📥 导出结果为 Excel/CSV`** 按钮，就能直接下载表格文件，用 Excel 双击即可正常查看（不乱码）。

---

### ❓ 常见问题排查与技巧

* **问：搜完后提示“未找到匹配内容”怎么办？**
  * 答：1. 检查关键词是否有错别字，或缩短关键词；2. 将“最多查找页数”调大（如调至 `150`）；3. 点击选项卡中的 **“🌐 扫描网址日志”**，查看脚本是否真正爬到了目标网页。
* **问：内部/需要登录的文档网站能搜吗？**
  * 答：**完全可以！** 只要你当前浏览器已经在该网站登录过账户，脚本就会自动带上你的登录身份去查看权限页面。
* **问：搜索时可以切换到别的标签页干别的活吗？**
  * 答：可以，脚本会在后台静默抓取，搜完了直接切回来查看即可。

---

## 📄 开源协议 (License)

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.
