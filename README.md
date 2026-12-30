# 金文会 · Wenhui Jin

[个人首页](https://binary-1024.github.io/) · [供应链安全治理](https://binary-1024.github.io/#governance) · [安全 Agent 与工具](https://binary-1024.github.io/#research) · [从程序分析到安全 Agent](https://binary-1024.github.io/#practice) · [论文与开源](https://binary-1024.github.io/#papers) · [教育经历](https://binary-1024.github.io/#education)

## 公司的合同，能交给这款 AI 助手吗？

以一款假想的合同助手为例，切换供应链、资产和风险，比较不同选择如何影响上线决定。

| 供应链 | 资产 | 从一个问题开始 |
| --- | --- | --- |
| 开源软件 | 独立服务的容器镜像、嵌入应用的功能库、桌面应用安装包 | [两个镜像都报高危，为什么只换一个？](https://binary-1024.github.io/?case=image.vuln#governance) |
| 开源大模型 | 模型权重、训练数据、推理框架 | [换了适配器，为什么摘要总漏掉违约条款？](https://binary-1024.github.io/?case=weights.poison#governance) |
| Agent 扩展 | MCP 服务、Skill、插件 | [一个只读工具，为什么能查到别人的合同？](https://binary-1024.github.io/?case=mcp.defense#governance) |

每项资产都可以从合规、漏洞、投毒和攻防四个角度查看。选择会保留在网址里，复制链接即可分享当前示例。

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

治理案例由 [governance.js](assets/governance.js) 管理。每条案例包括问题、背景、处置建议和相关工具或图谱入口。修改时请核对目标链接，保留已有案例的网址，并在更新标题时检查标题字体是否包含新字。

主图、分享封面、插图和字体均由本站托管。字体子集使用 [Newsreader](assets/fonts/newsreader-OFL.txt) 和 [Noto Serif SC](assets/fonts/notoserifsc-OFL.txt)，均遵循 SIL Open Font License 1.1。
