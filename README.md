# 🌐 Subdirectory Deep Text Searcher | 网站子目录全文深度搜索工具

[English Documentation](#english) | [中文使用教程](#中文教程)

---

<a name="english"></a>
## 🇬🇧 English Documentation

> **Summary**: Can't find specific information in a large documentation site? This tool automatically scans all subpages in a directory, extracts matching **paragraphs with previews**, and lets you **click to jump directly** to the highlighted text on the target page.

---

### 🚀 2 Methods To Install

To use this tool, you need a free browser extension named **Tampermonkey**. Follow the simple steps below:

#### Step 1: Install Tampermonkey Extension (One-time setup)
Install Tampermonkey for your browser using the official links:
* 🌐 [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
* 🌐 [Microsoft Edge Store](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikflimdf formal/iikflimdf formal)

*(Once installed, you will see a black square icon 🔲 in the top-right corner of your browser toolbar).*

---

#### Step 2: Add the Script (Choose Method A or Method B)

##### ⚡ Method A: One-Click Auto Install (Easiest)
1. Click one of the direct installation links below:
   * 📦 **[Install English Version](../../raw/main/subdirectory-searcher.en.user.js)**
   * 📦 **[Install Chinese Version](../../raw/main/subdirectory-searcher.zh-CN.user.js)**
2. A Tampermonkey tab will automatically pop up. Click the green **"Install"** button on the left. **Done!**

---

##### 🛠️ Method B: Manual Copy-Paste (If Method A doesn't trigger)
If the auto-install page doesn't pop up, follow these 5 easy steps to paste the code manually:

1. **Copy the Code**: Open [`subdirectory-searcher.en.user.js`](subdirectory-searcher.en.user.js) in this GitHub repository, click the **"Copy raw content"** button (or select all and copy).
2. **Create New Script**: Click the **Tampermonkey icon 🔲** in your browser's top-right toolbar, then click **"Create a new script..."**.
3. **Clear Existing Code**: In the editor page that opens, press `Ctrl + A` (Mac: `Cmd + A`) to select all default template code, and press `Delete` to clear it completely.
4. **Paste Code**: Paste the copied script code into the blank editor (`Ctrl + V` or `Cmd + V`).
5. **Save & Activate**: Press `Ctrl + S` (Mac: `Cmd + S`) to save. Or click **File -> Save** in the editor's top menu.
   > 💡 *Confirmation: Look at the top-right corner of the editor. Ensure the script toggle switch is set to **ON (Enabled)**.*

---

### 💡 How to Use

1. **Open Target Website**: Go to any online documentation site in your browser (e.g., `https://docs.example.com/guide/`).
2. **Open Panel**: Look at the **bottom-right corner** of the page. Click the floating blue button **`🔍 Deep Search`**.
   *(If you don't see it, press `F5` to refresh the page).*
3. **Set Parameters**:
   * **Keywords**: Type what you are searching for (e.g., `API` or `v2.0 update`).
   * **Scope**: Auto-filled with your current web address (limits search strictly to this directory).
4. **Search & Jump**:
   * Click **"Start Deep Search"**.
   * Review results in the **Matched Paragraphs** tab.
   * Click **`Jump to Paragraph ↗`** on any card—the browser will open the page, scroll down automatically, and **highlight the exact paragraph** in yellow!
5. **Export**: Click **`📥 Export Results to CSV/Excel`** at the bottom to download a spreadsheet report.

---

### ❓ Troubleshooting

* **Q: The search panel button doesn't appear on the webpage?**
  * Click the Tampermonkey icon in your browser toolbar and ensure the script status is set to **Enabled**. Refresh the target webpage (`F5`).
* **Q: Finds 0 results?**
  * Try broadening your keywords, or increase **"Max Pages to Crawl"** from `60` to `150`.
* **Q: Does it work on internal/private websites?**
  * **Yes!** As long as you are logged in, the tool automatically inherits your login cookies to fetch protected pages.

---
---

<a name="中文教程"></a>
## 🇨🇳 中文小白极简教程

> **一句话总结**：面对几百个子页面的文档网站查不到想看的段落？这个工具能自动帮你把整个子目录下的页面全刷一遍，把包含关键词的**完整段落**提取出来，点击就能**自动滚动并高亮直达**！

---

### 🚀 提供 2 种安装方式

要使用这个神奇的工具，你的浏览器只需要先装一个叫 **Tampermonkey（油猴/篡改猴）** 的免费扩展插件。

#### 第一步：安装 Tampermonkey 插件（只需配置一次）
根据你使用的浏览器，点击官方链接一键安装：
* 🌐 [Chrome 官方商店安装](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
* 🌐 [Microsoft Edge 官方商店安装](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikflimdf formal/iikflimdf formal)

*(安装成功后，浏览器右上角扩展栏会多出一个**黑色方块图标 🔲**)*。

---

#### 第二步：将代码放进油猴并激活（方法 A 与 方法 B 任选其一）

##### ⚡ 方法 A：一键自动安装（最简单，推荐）
1. 直接点击下方对应的安装链接：
   * 📦 **[点击一键安装 - 中文界面版](../../raw/main/subdirectory-searcher.zh-CN.user.js)**
   * 📦 **[点击一键安装 - 英文界面版](../../raw/main/subdirectory-searcher.en.user.js)**
2. 浏览器会自动弹出一个油猴安装网页，直接点击左侧绿色的 **“安装”** 按钮即可完成！

---

##### 🛠️ 方法 B：手动复制粘贴代码（方法 A 没弹窗时使用）
如果点击方法 A 没有自动弹窗，请按照以下 5 个超简单步骤手动操作：

1. **复制代码**：打开本仓库中的 [`subdirectory-searcher.zh-CN.user.js`](subdirectory-searcher.zh-CN.user.js) 文件，点击代码框右上角的 **“Copy raw content”**（复制图标），把代码全选复制。
2. **新建脚本**：点击浏览器右上角的 **黑色油猴图标 🔲**，在弹出的下拉菜单中点击 **“添加新脚本...”**。
3. **清空默认代码**：此时会打开一个代码编辑器页面。按键盘 `Ctrl + A`（Mac 电脑按 `Cmd + A`）**全选**里面的默认代码，然后按 `Delete` 键全部删除（保持页面完全空白）。
4. **粘贴新代码**：把刚刚复制的代码**粘贴**进来（按 `Ctrl + V` 或 `Cmd + V`）。
5. **保存并激活**：
   * 按键盘快捷键 `Ctrl + S`（Mac 电脑按 `Cmd + S`）进行保存；或者点击编辑器左上角的菜单 **文件 -> 保存**。
   * 确保保存后代码编辑器右上角的**开关处于“开启（绿色）”状态**。

---

### 💡 零基础新手使用步骤

1. **打开目标网站**：在浏览器中打开你想查找的文档或产品手册网站（例如：`https://docs.example.com/guide/`）。
2. **展开搜索面板**：注意看网页**右下角**，会多出一个蓝色的 **`🔍 目录深度搜索`** 悬浮按钮，点击它即可展开面板。
   *(如果没看到按钮，按键盘 `F5` 刷新一下页面)*。
3. **填写搜索参数**：
   * **搜索关键词**：输入你要搜的内容（例如 `API`；或者输入多个词用空格隔开 `v2.0 更新`）。
   * **搜索范围**：默认已填好当前网页网址（脚本只会搜这个目录及下面的子页面，绝不跑偏）。
4. **开始搜索与定位**：
   * 点击绿色 **“开始全站搜索”** 按钮。
   * 搜索完成后，看 **“🎯 匹配到的段落”** 列表。
   * 点击卡片右上角的蓝字 **`直达该段落 ↗`**：浏览器会自动打开该网页、**自动滑动页面**，并用黄色背景**高亮锁定**那句话！
5. **导出数据（可选）**：点击最下方的 **`📥 导出结果为 Excel/CSV`**，可以直接下载表格文件，用 Excel 双击即可正常查看。

---

### ❓ 常见问题排查

* **问：在网页右下角找不到搜索按钮怎么办？**
  * 点击浏览器右上角油猴图标 🔲，确认脚本开关已处于 **开启状态**，然后按 `F5` 刷新网页。
* **问：搜完后提示“未找到匹配内容”？**
  * 检查关键词是否有错别字，或尝试缩短关键词；在面板中将“最多查找页数”从 `60` 改大（如调至 `150`）。
* **问：需要登录的内部文档/私有 Wiki 能搜吗？**
  * **完全可以！** 只要你当前浏览器已经在该网站登录过账户，脚本就会自动带上你的登录身份去查看权限页面。

---

## 📄 开源协议 (License)

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.
