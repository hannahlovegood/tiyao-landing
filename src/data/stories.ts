// 提要 rebrand — real content from 提要 · 第 1 期 · 2026-07-06 (tiyao/digests/2026-07-06.md)
import type { FeaturedStory, Category } from "@/types/stories";

export const heroContent = {
  h1: "每天 5 分钟，跟上 AI 的今天",
  h2: "免费的中文 AI 日报：每天从 6 个信源抓取、去重、打分，只留最值得读的 10 条，每条配一句人话理由 📰",
  socialProof: {
    prefix: "由 GitHub Actions ",
    count: "每日自动出刊",
    middle: "，也可以直接用 ",
    linkText: "RSS 订阅",
    linkHref: "https://hannahlovegood.github.io/tiyao/feed.xml",
  },
};

export const featuredMain: FeaturedStory[] = [
  {
    date: "07-06 | 第 1 期",
    title: "提要 · 第 1 期 · 2026-07-06",
    desc: "6 个信源抓取 42 条 → 去重 41 条 → 打分 → Top 10。标题与一句话理由由 LLM 生成，读完这十条，今天 AI 圈发生了什么就有数了。头条：Meetily——隐私优先的 AI 会议助手，实时说话人分离 + 本地 Ollama，转录快 4 倍，适合隐私敏感团队。",
    href: "https://hannahlovegood.github.io/tiyao/",
    image: "images/tiyao-featured.png",
    alt: "提要 · 第 1 期",
  },
];

export const featuredSide: (FeaturedStory & { sponsored: boolean })[] = [
  {
    date: "07-06 | 关于",
    title: "提要：写给中文读者的 AI 资讯日报",
    desc: "抓取、去重、打分、成刊全流程自动化，零费用跑在 GitHub Actions 上。网页、Markdown 与 RSS 三种形态同步更新。",
    href: "https://github.com/hannahlovegood/tiyao",
    image: "images/tiyao-logo.svg",
    alt: "提要",
    sponsored: true,
  },
  {
    date: "07-06 | 博客",
    title: "LeRobot v0.6.0：想象、评估、改进",
    desc: "机器人学习框架迭代，强化仿真到真实迁移的实用工具链。",
    href: "https://huggingface.co/blog/lerobot-release-v060",
    image: "images/tiyao-boke.svg",
    alt: "LeRobot v0.6.0",
    sponsored: false,
  },
  {
    date: "07-06 | 社区",
    title: "GPT-5.5 Codex 聚类导致性能退化",
    desc: "揭示推理 token 聚类副作用，对模型架构设计有警示价值。",
    href: "https://github.com/openai/codex/issues/30364",
    image: "images/tiyao-shequ.svg",
    alt: "GPT-5.5 Codex issue",
    sponsored: false,
  },
  {
    date: "07-06 | 官方",
    title: "DeepMind 与 A24 达成研究合作",
    desc: "顶级 AI 实验室跨界影视，探索生成式 AI 在叙事领域的应用。",
    href: "https://deepmind.google/blog/google-deepmind-and-a24-announce-first-of-its-kind-research-partnership/",
    image: "images/tiyao-guanfang.svg",
    alt: "DeepMind × A24",
    sponsored: false,
  },
];

export const categories: Category[] = [
  {
    name: "开源",
    slug: "kaiyuan",
    cards: [
      { dateLine: "07-06 | 开源", title: "Meetily：隐私优先的 AI 会议助手，转录快 4 倍", href: "https://github.com/Zackriya-Solutions/meetily", image: "images/tiyao-kaiyuan.svg", alt: "Meetily" },
      { dateLine: "07-06 | 开源", title: "Taste-Skill：让 AI 生成有品位的输出", href: "https://github.com/Leonxlnx/taste-skill", image: "images/tiyao-kaiyuan.svg", alt: "Taste-Skill" },
      { dateLine: "07-06 | 开源", title: "系统提示词泄露：Claude/OpenAI 内部版本", href: "https://github.com/asgeirtj/system_prompts_leaks", image: "images/tiyao-kaiyuan.svg", alt: "system prompts leaks" }
    ],
  },
  {
    name: "博客",
    slug: "boke",
    cards: [
      { dateLine: "07-06 | 博客", title: "Hugging Face Kernels 重大更新", href: "https://huggingface.co/blog/revamped-kernels", image: "images/tiyao-boke.svg", alt: "HF Kernels" },
      { dateLine: "07-06 | 博客", title: "sqlite-utils 4.0rc2：Claude Fable 代写（约 $149）", href: "https://simonwillison.net/2026/Jul/5/sqlite-utils-fable/", image: "images/tiyao-boke.svg", alt: "sqlite-utils" },
      { dateLine: "07-06 | 博客", title: "开源 AI 差距地图：定位技术短板", href: "https://simonwillison.net/2026/Jul/3/open-source-ai-gap-map/", image: "images/tiyao-boke.svg", alt: "Gap Map" },
      { dateLine: "07-06 | 博客", title: "LeRobot v0.6.0：想象、评估、改进", href: "https://huggingface.co/blog/lerobot-release-v060", image: "images/tiyao-boke.svg", alt: "LeRobot" }
    ],
  },
  {
    name: "官方与论文",
    slug: "guanfang",
    cards: [
      { dateLine: "07-06 | 官方", title: "DeepMind 与 A24 达成研究合作", href: "https://deepmind.google/blog/google-deepmind-and-a24-announce-first-of-its-kind-research-partnership/", image: "images/tiyao-guanfang.svg", alt: "DeepMind × A24" },
      { dateLine: "07-06 | 论文", title: "AgenticSTS：长程 LLM 智能体测试床", href: "https://huggingface.co/papers/2607.02255", image: "images/tiyao-guanfang.svg", alt: "AgenticSTS" }
    ],
  },
  {
    name: "社区",
    slug: "shequ",
    cards: [
      { dateLine: "07-06 | 社区", title: "GPT-5.5 Codex 聚类导致性能退化", href: "https://github.com/openai/codex/issues/30364", image: "images/tiyao-shequ.svg", alt: "Codex issue" }
    ],
  },
];
