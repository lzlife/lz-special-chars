# LZ Special Chars

LZ Special Chars 是一个运行在 ZTools 内的特殊符号大全插件，提供常用特殊符号的分类浏览和一键复制。

## 核心能力

- 内置 20+ 分类特殊符号数据（数学、箭头、货币、拼音、日文、韩文、制表符号等）
- 点击符号一键复制，优先调用 `window.ztools.copyText`，浏览器环境降级到 Clipboard API
- 右侧分类导航支持点击跳转 + IntersectionObserver 滚动联动高亮
- 复制成功/失败使用 sonner 提示
- 自动跟随系统明暗主题

## 数据与格式

符号数据定义在 `src/data/symbols.ts`，每个分类结构为 `{ category: string; symbols: string[] }`。新增分类只需追加到 `symbolsData` 数组，页面会自动渲染。

## 使用说明

- 输入 `特殊符号` / `符号` / `symbol` / `char` 触发插件
- 左侧主区域展示所有符号，按分类分组
- 右侧分类导航栏，点击跳转到对应分类
- 点击任意符号自动复制到剪贴板

## 开发备注

- 前端：React 19 + TypeScript + Vite 6
- 样式：Tailwind CSS 4 + next-themes
- UI：shadcn/ui 样式体系 + Base UI
- 宿主能力：ZTools API + `window.services`
- 路径别名：`@/` 映射到 `src/`

## 开源许可与合规

- 本项目代码采用 MIT License，详见 `LICENSE`。
- 第三方依赖许可证与本项目许可证独立，详见 `THIRD_PARTY_NOTICES.md`。
- 本项目按"现状"提供，不提供任何明示或暗示担保，包含适销性和特定用途适用性的担保限制。
- 使用者在分发或商用前，应自行完成所在地区和企业内部的合规审查。
