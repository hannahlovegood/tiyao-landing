# 提要 · 订阅落地页 | Tiyao Landing Page

「提要」中文 AI 日报的订阅落地页。**在线预览：<https://hannahlovegood.github.io/tiyao-landing/>**

每天 5 分钟，跟上 AI 的今天——[提要](https://hannahlovegood.github.io/tiyao/) 从 6 个信源抓取、去重、打分，只留最值得读的 10 条，每条配一句人话理由。本页展示第 1 期真实内容。

## 构建方式

这个页面是一次「AI 网站克隆流水线」的完整实践：

1. 用 [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)（MIT）的 `/clone-website` 流程，由 Claude Code 对 [tldr.tech](https://tldr.tech) 落地页做逆向工程——浏览器侦察、`getComputedStyle` 精确提取、组件规格、git worktree 并行构建（保真克隆整页高度与原站仅差 12px）；
2. 再把品牌、文案、配色整体换装为「提要」：金色渐变（取自提要的宣纸+金美学）、全中文文案、真实日报内容。

布局向 tldr.tech 致敬并用于学习目的；页面内容、品牌与配色均为「提要」自有。

## 本地开发

```bash
npm install
npm run dev          # http://localhost:3000
PAGES_BASE=/tiyao-landing npm run build   # 静态导出到 out/（发布用）
```

技术栈：Next.js 16 (App Router, 静态导出) · React 19 · Tailwind CSS v4 · TypeScript strict

## License

MIT（模板版权归 JCodesMore，见 LICENSE）
