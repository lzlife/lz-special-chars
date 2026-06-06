# 更新日志

## 1.0.0 (2026-06-06)

### 核心功能

- **符号数据**：内置 20+ 分类常用特殊符号（数学、箭头、货币、拼音、日文、韩文、制表符号等）
- **一键复制**：点击符号自动复制到剪贴板，优先调用 `window.ztools.copyText`，浏览器降级到 Clipboard API
- **分类导航**：右侧分类导航支持点击跳转 + IntersectionObserver 滚动联动高亮
- **复制提示**：使用 sonner 进行复制成功/失败提示
- **主题适配**：Tailwind CSS 4 + next-themes，自动跟随系统明暗主题

### 技术架构

- **框架**：React 19 + TypeScript 5
- **构建**：Vite 6
- **样式**：Tailwind CSS v4 + next-themes
- **UI**：shadcn/ui 样式体系 + Base UI
- **提示**：sonner
- **运行环境**：ZTools 插件宿主
