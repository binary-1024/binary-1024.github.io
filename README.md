# 金文会 · Wenhui Jin

[个人首页](https://binary-1024.github.io/) · [工作经历](https://binary-1024.github.io/#work) · [安全研究与工程实践](https://binary-1024.github.io/#practice) · [供应链安全治理](https://binary-1024.github.io/#governance) · [安全 Agent 与工具](https://binary-1024.github.io/#research) · [论文、开源与写作](https://binary-1024.github.io/#papers) · [教育经历](https://binary-1024.github.io/#education)

软件安全工程师，Hanyang University（[QS 155，2027 年](https://www.newshyu.com/news/articleView.html?idxno=1024963)）计算机科学与工程博士。曾主持 XNU 内核与智能合约漏洞检测研究，独立开发跨架构离线补丁检测引擎，带领团队研发多款安全 Agent。

## 漏洞研究与软件供应链安全

- [研究与工程经历](https://binary-1024.github.io/#practice)涵盖编程 Agent 评测、软件供应链治理、智能合约安全、内核漏洞挖掘、ARM64 二进制重写与 Android 应用安全。
- [供应链安全治理](https://binary-1024.github.io/#governance)按开源软件、大模型与 Agent 生态列出合规、漏洞、投毒和攻防四类问题。
- [安全 Agent 与工具](https://binary-1024.github.io/#research)介绍漏洞情报核验、补丁识别、可达性分析、修复与升级、AI 供应链审计和盲测平台。
- [论文与开源成果](https://binary-1024.github.io/#papers)收录论文、会议海报及编程 Agent 研究的[数据与复现代码](https://github.com/binary-1024/agentic-coding-field-study)。

## 知识库 · 人工智能书房

[打开书房](https://binary-1024.github.io/library/) · [问题选读](https://binary-1024.github.io/library/#questions)

从个人首页点击「知识库」进入书房。四册交互图谱和工程笔记各自保留原有地址。

| 书目 | 阅读内容 |
| --- | --- |
| [AI Agent 演进图谱](https://binary-1024.github.io/agent-evolution/) | 从反馈控制到多智能体协作 |
| [人工智能演进图谱](https://binary-1024.github.io/agent-evolution/ai/) | 各领域的历史与交汇案例 |
| [Agent 评测演进图谱](https://binary-1024.github.io/agent-evolution/evals/) | 任务记录、验收规则与可靠性 |
| [软件供应链安全演进史](https://binary-1024.github.io/supply-chain-evolution/) | 从开源协作、构建交付到开放模型与 Agent，沿[风险演进](https://binary-1024.github.io/supply-chain-evolution/#risk)对读漏洞、攻击与投毒研究 |
| [慢慢思考](https://binary-1024.github.io/slow-thinking-agent/) | Agent 开发与设计中的工程取舍 |

## 维护

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后打开 [本地首页](http://127.0.0.1:8000/)。书目和选读指向已发布的项目页面。更新这些链接时，请同时核对栏目首页和文章定位。

GitHub Pages 从 `main` 分支根目录直接发布。个人首页使用 [index.html](index.html) 和 [profile.css](assets/profile.css)，书房使用 [library/index.html](library/index.html) 和 [library.css](assets/library.css)。首页脚本会把旧的书签 `#books`、`#catalogue`、`#questions` 和 `#selection` 转到书房的对应位置。

主图、分享封面、插图和字体均由本站托管。字体子集使用 [Newsreader](assets/fonts/newsreader-OFL.txt) 和 [Noto Serif SC](assets/fonts/notoserifsc-OFL.txt)，均遵循 SIL Open Font License 1.1。
