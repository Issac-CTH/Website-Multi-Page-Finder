# 📖 网站子目录全文深度搜索工具 | Subdirectory Deep Text Search Tool

[中文说明](#中文说明) | [English Documentation](#english-documentation)

---

## 中文说明

> **一句话介绍**：这是一个网页全站/目录级深度搜索工具。它可以自动爬取某个网站子目录下的所有页面，帮您查找包含特定词语的**具体段落**，点击即可直接跳转并高亮显示！

### ✨ 核心功能
* 🔍 **精准目录限定**：只搜索您指定的路径，绝不跑偏去爬外链。
* 🎯 **段落上下文预览**：直接在结果列表中展示匹配到的完整句子或段落。
* 🚀 **点击直达高亮**：点击链接后，浏览器会自动滚动到该段落并高亮选中文本。
* 🔤 **忽略英文大小写**：搜 `hi`、`HI`、`hI`、`Hi` 或结果一致。
* 🔠 **支持多词组合搜索**：支持用空格分隔多个关键词。
* 📥 **一键导出 CSV/Excel**：搜到的结果可直接导出为表格，且乱码已完美优化。

---

### 🛠️ 安装步骤（只需配置一次）

#### 第一步：安装 Tampermonkey (油猴) 扩展
1. 打开 Chrome、Edge 或 Safari 浏览器。
2. 访问 [Tampermonkey 官网](https://www.tampermonkey.net/) 或在浏览器的扩展商店搜索安装 **Tampermonkey**（篡改猴）。
3. 安装完成后，浏览器右上角扩展栏会出现一个黑色方块图标 🔲。

#### 第二步：添加油猴脚本
1. 点击右上角 **Tampermonkey 图标**，选择 **“添加新脚本”**。
2. 将编辑器中默认生成的代码**全选删除**。
3. 复制对应的 JS 脚本代码（index.js里面的代码），**粘贴**进编辑器中。
4. 按快捷键 `Ctrl + S`（Mac 用户按 `Cmd + S`）或点击菜单栏的“文件 -> 保存”。

---

### 💡 使用指南

1. **打开目标网站**：在浏览器中打开您需要检索的文档网站。
2. **展开搜索面板**：点击页面右下角出现的蓝色 **`🔍 目录深度搜索`** 悬浮按钮。
3. **输入参数**：
   * **搜索范围**：默认填充当前网页地址，也可修改为具体子目录。
   * **搜索关键词**：输入关键词。
4. **开始搜索**：点击 **“开始全站搜索”** 按钮。
5. **查看与导出**：
   * 结果面板会实时显示匹配的段落，点击右侧 **`直达该段落 ↗`** 可跳转网页并自动高亮该位置。
   * 点击底部 **`📥 导出结果为 Excel/CSV`** 可保存为表格文件。

---
---

## English Documentation

> **Summary**: A lightweight browser extension script for deep full-text searching within any web directory. It recursively crawls subpages under a specific URL path, extracts **exact paragraph contexts** containing your target keywords (e.g., `API` or `v2.0`), and lets you open the page with the target text automatically scrolled into view and highlighted!

---

## ✨ Features

* 🔍 **Scoped Subdirectory Crawling**: Restricts searching strictly to your specified directory path—never escapes to unrelated external links.
* 🎯 **Paragraph Context Preview**: Displays the exact sentence or paragraph where keywords are found directly within the search panel.
* 🚀 **One-Click Highlight & Jump**: Leverages Native Web Text Fragments to automatically scroll to and highlight matched paragraphs upon clicking the link.
* 🔤 **Case-Insensitive Search**: Matches `api`, `API`, `v2.0`, or `V2.0` seamlessly.
* 🔠 **Multi-Keyword Support**: Separate multiple keywords with spaces to find paragraphs containing all terms (e.g., `API reference`).
* 📥 **Export to CSV/Excel**: Export your search findings into a spreadsheet with UTF-8 BOM encoding for perfect Excel compatibility.

---

## 🛠️ Installation (One-Time Setup)

### Step 1: Install Tampermonkey Extension
1. Open your browser (Chrome, Edge, Firefox, or Safari).
2. Visit the [Tampermonkey Official Site](https://www.tampermonkey.net/) or search for **Tampermonkey** in your browser's extension store.
3. Install the extension. A black square icon 🔲 will appear in your extension toolbar.

### Step 2: Add the Userscript
1. Click the **Tampermonkey icon** in your browser toolbar and select **"Create a new script"**.
2. **Select all and delete** any default template code in the editor.
3. **Copy and paste** the JavaScript userscript provided above into the editor.
4. Press `Ctrl + S` (or `Cmd + S` on Mac) to save the script.

---

## 💡 How to Use

1. **Navigate to Target Website**: Open the documentation or website path you wish to search (e.g., `https://docs.example.com/guide/`).
2. **Open Search Panel**: Click the floating blue button **`🔍 Deep Search`** at the bottom-right corner of the web page.
3. **Configure Options**:
   * **Target Scope**: Auto-filled with your current web address. Click *"Use Current URL"* anytime to reset it.
   * **Keywords**: Enter your search query (e.g., `API` or `v2.0 update`).
   * **Max Pages / Crawl Depth**: Adjust parameters if searching large sites.
4. **Start Search**: Click **"Start Deep Search"**.
5. **Review & Export Results**:
   * Preview matched paragraphs in real-time. Click **`Jump to Paragraph ↗`** to view the page with direct context highlighting.
   * Click **`📥 Export Results to CSV/Excel`** at the bottom to download a report.

---

## ❓ Troubleshooting

* **No results found?**
  1. Try increasing the **"Max Pages to Crawl"** option (e.g., from `60` to `150`).
  2. Shorten or broaden your search keywords.
  3. Click the **"🌐 Crawl Log"** tab to check which pages were visited and whether the crawler encountered access restrictions.
