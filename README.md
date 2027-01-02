<p align="center">
  <img src="assets/readme/banner.jpg" width="100%" alt="OfferBuddy · 你的 AI 面试教练：面试准备 → 模拟面试 → 复盘提升">
</p>

<h1 align="center">
  <img src="frontend/public/offerbuddy.svg" width="38" height="38" align="absmiddle" alt="OfferBuddy Logo" />&nbsp;&nbsp;OfferBuddy
</h1>

<p align="center">
  <strong>用自己的简历练技术面，打通「定制开练 → 仿真追问 → 手撕判题 → 实战录音复盘」全闭环。</strong>
</p>
<p align="center">
  AI Technical Interview Coach powered by Multi-Agent, GraphRAG &amp; MCP — Resume-driven project deep-dives, live coding with judge, real-interview recording review, and structured growth tracking.
</p>

<p align="center">
  <a href="https://nickhuuu.github.io/OfferBuddy/"><img src="assets/readme/btn-demo.svg" width="224" height="54" alt="在线体验 Demo" /></a>
  <a href="https://nickhuuu.github.io/OfferBuddy/guide"><img src="assets/readme/btn-guide.svg" width="224" height="54" alt="如何写到简历" /></a>
  <br>
  <br>
  <a href="#产品业务与核心功能">产品功能</a> ·
  <a href="#最新产品界面全景">产品预览</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#agent-skill免部署体验">Agent Skill</a> ·
  <a href="#核心技术亮点">技术含金量</a> ·
  <a href="#multi-agent面试如何运转">Multi-Agent</a> ·
  <a href="#graphrag三张图各司其职">GraphRAG</a> ·
  <a href="#技术栈与项目结构">技术栈</a>
</p>

<p align="center">
  <a href="https://nickhuuu.github.io/OfferBuddy/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563EB?logo=githubpages&logoColor=white" alt="Live Frontend Demo"></a>
  <a href="https://github.com/nickhuuu/OfferBuddy/actions/workflows/ci.yml"><img src="https://github.com/nickhuuu/OfferBuddy/actions/workflows/ci.yml/badge.svg" alt="构建与启动检查"></a>
  <a href="#开源许可"><img src="https://img.shields.io/badge/License-MIT-0EA5E9" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Multi--Agent%20%2B%20GraphRAG%20%2B%20MCP-4F46E5" alt="Multi-Agent + GraphRAG + MCP">
  <a href="#agent-skill免部署体验"><img src="https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-0F766E" alt="Agent Skill"></a>
</p>

> **🌐 在线功能预览**包含工作台、开练、模拟面试与复盘等页面交互。按「快速开始」部署后即可接入模型并运行完整流程。 [打开前端 Demo](https://nickhuuu.github.io/OfferBuddy/)
>
> **Agent Skill 免部署体验**：在 Claude Code / Cursor / Codex / Antigravity 中执行 `npx skills add nickhuuu/OfferBuddy`，直接开启简历深挖模拟面试、算法评审与真面试逐字稿复盘。 [查看安装与用法](#agent-skill免部署体验)

<br />

**OfferBuddy** 是一款面向校招与社招技术求职者的 **AI 模拟面试与实战复盘平台**。

它从候选人自己的简历出发，结合目标岗位、大厂企业与真实 JD 定制考题，在面试中动态深挖项目架构与边界问题并支持现场手撕代码；同时支持把真实面试录音或钉钉闪记导入系统逐题拆解，最终沉淀为可追踪的五维能力报告与成长档案。

---

## 产品业务与核心功能

技术求职备考长期存在三大痛点：**刷题脱离个人简历项目、缺少真实面试官的层层追问、真面试结束后录音散落难以复盘**。

OfferBuddy 围绕 **「练前定向 → 练中仿真 → 练后复盘 → 实战录音剖析」** 打造了完整的备考业务闭环：

| 业务环节 | 核心功能与用户价值 |
| --- | --- |
| **1. 工作台与每日一题** | 汇总简历状态、进行中面试断点续练、近期综合分成长趋势，每天推送贴合目标岗位的大厂高频真题。 |
| **2. 四步定制开练** | 支持上传个人 PDF 简历或启用内置示例简历；自主定向**岗位方向、目标企业、岗位 JD**；支持在**全流程混合面**与**专项专场（项目拷打 / 八股专场 / HR 行为面）**间自由切换，提供 **AI 智能自适应题量**、历史去重、跳过算法与错题复习模式。 |
| **3. 多阶段仿真面试与项目深挖** | 还原「开场自我介绍 → 项目深挖 → 技术问答 → 手撕算法 → 综合 / HR」完整节奏；围绕简历项目和候选人上一轮作答实时追问架构取舍、高并发边界与故障补偿，支持语音口述作答与 AI 语音播报。 |
| **4. 面试现场在线手撕算法** | 集成 Monaco 在线编辑器，支持 **Python / Java / C++ / Go** 四语言与**函数 / ACM 手撕**双模式，支持示例运行、随机对拍判题与 AI 代码点评。 |
| **5. 真实面试实战复盘（闪记 MCP）** | 支持**网页实时录音**、**上传实战音频**、**粘贴逐字稿**以及通过 **MCP 协议一键同步钉钉闪记 / QwenNote**，自动转写并逐题拆解失分点、生成高分重构话术，一键发起薄弱项专项加练。 |
| **6. 五维能力报告与成长档案** | 每场输出五维能力雷达图、总评、逐题反馈与参考答案，支持一键导出 **Word / PDF**；成长档案长期追踪分数曲线与短板主题，支持飞书联动、个人模型 Key 配置与 Token 用量透明统计。 |

---

## 最新产品界面全景

### 1. 官网首页：核心功能自动轮播与产品入口

![OfferBuddy 官网首页：核心功能轮播与产品入口](assets/readme/screenshots/homepage.jpg)

<br />

### 2. 智能工作台 & 定制化开练

| 练习工作台：每日一题、断点续练与成长曲线 | 定制开练：简历解析、岗位 / 企业 / JD 定向与形态选择 |
| --- | --- |
| ![工作台：练习概览、每日一题与成长趋势](assets/readme/screenshots/dashboard.jpg) | ![定制开练：岗位方向、目标企业与面试形式配置](assets/readme/screenshots/interview-new.jpg) |

<br />

### 3. 多阶段项目深挖追问

顶部实时呈现面试阶段与主问/追问进度，AI 面试官结合简历中的高并发或工程项目，沿着候选人上一轮回答持续深挖异常分支、幂等设计与故障补偿链路，支持文字与语音双模作答。

![模拟面试：多阶段进度条、AI 自适应规划与项目深挖追问](assets/readme/screenshots/interview-followup.jpg)

<br />

### 4. 面试现场在线手撕算法

左侧呈现清晰题面与示例，右侧提供多语言代码编辑器与函数 / 手撕双模式切换，点击运行即可即时验证示例用例，提交后进入随机对拍判题与 AI 代码质量点评。

![手撕算法：Monaco 在线编辑器、函数/手撕切换与示例自测通过](assets/readme/screenshots/coding.jpg)

<br />

### 5. 真实面试实战复盘 & 五维能力报告

| 实战复盘中心：网页录音、音频上传与钉钉闪记 MCP 分析 | 面试报告：五维能力雷达、逐题点评与 Word / PDF 导出 |
| --- | --- |
| ![实战复盘：网页实时录音、钉钉闪记 MCP 连接与 AI 逐题拆解](assets/readme/screenshots/minutes.jpg) | ![面试报告：五维能力雷达图、综合评分与大厂原题逐题复盘](assets/readme/screenshots/report.jpg) |

---

## 快速开始

仓库同时包含前端、后端、已发布的图快照与默认算法题库。安装 Docker Desktop 或 Docker Engine + Compose v2 后，在 macOS / Linux / WSL 中执行：

```bash
git clone https://github.com/nickhuuu/OfferBuddy.git
cd OfferBuddy
./deploy/start-local.sh
```

打开 **[http://127.0.0.1:8080](http://127.0.0.1:8080)**，注册账号并在「模型设置」填写个人 API Key，即可上传简历并开始面试（支持主流预置模型及任意 OpenAI Chat Completions 兼容接口）。

- 开练页支持上传个人简历，也可预览并启用内置示例简历体验完整流程。
- 首次运行会自动构建镜像、生成 `.env.local` 并拉起前端、后端、PostgreSQL 与 Redis。
- 如需自定义端口：

```bash
OFFERBUDDY_LOCAL_PORT=8081 ./deploy/start-local.sh
```

---

## Agent Skill：免部署体验

暂不部署 Docker 也可以先体验 OfferBuddy 的面试方法论。仓库内置符合 [Agent Skills](https://agentskills.io) 开放标准的 [`offerbuddy-interview-coach`](skills/offerbuddy-interview-coach/SKILL.md)，支持 **Claude Code、Cursor、Codex、Antigravity、GitHub Copilot** 等主流 AI 编程助手一键安装：

```bash
npx skills add nickhuuu/OfferBuddy

# 或使用 GitHub CLI（v2.90+）
gh skill install nickhuuu/OfferBuddy offerbuddy-interview-coach
```

安装后可直接用自然语言（中英文均可）触发 3 种实战模式：

| 模式 | 适用场景 | 示例指令 |
| --- | --- | --- |
| **模拟面试（Mock Interview）** | 结合简历项目、目标岗位与 JD，一轮一问动态深挖（单题最多 2 轮追问） | `用 offerbuddy-interview-coach 按这份简历和后端开发 JD 给我来一场 6 题模拟面` |
| **算法与代码评审（Coding Review）** | 先判正确性与边界漏洞，再给时间/空间复杂度与最优重构思路 | `用 offerbuddy-interview-coach 评审这段解法并指出边界问题与优化方案` |
| **真面试逐字稿复盘（Transcript Debrief）** | 粘贴真实面试记录或逐字稿，逐题诊断失分点并改写为可直接开口的高分回答 | `用 offerbuddy-interview-coach 复盘我昨天的面试逐字稿并给出评分报告` |

- **严格循证终评**：所有分数与亮点仅依据当场实际作答，不把简历自述当作已证明能力；结束后输出五维评分、逐轮可开口参考话术与优先级行动清单。
- **完整 Web 平台升级**：如需 **23,013 道 GraphRAG 真题库、四语言 Monaco 在线手撕与随机对拍判题、语音面试及钉钉闪记 MCP 复盘**，按上方「快速开始」一键本地部署或先看 [在线 Demo](https://nickhuuu.github.io/OfferBuddy/)。

---

## 核心技术亮点

- **Multi-Agent 编排与状态机。** 针对长轮次面试中的节奏控制，将开场、备题、出题、追问、评分和终评拆为独立角色，由状态机管理当前题号、追问上限及轮次预算。文字作答触发评分和追问判断的并行调用，评分结果累计到逐轮记录，追问决策进入状态校验。 [答题执行逻辑](backend/app/services/interviewer_engine/runtime.py)
- **GraphRAG 双路召回与语义重排。** 针对同一技术栈出现在不同业务场景时的选题偏差，用 SG 匹配项目的业务语境，用 MG 补足核心考点。双路有界 BFS 保留候选的召回路径，短名单按企业优先级、语义顺序与配额选题。随仓库发布的快照覆盖 **23,013 道可用题目、263 个知识点、56 个业务场景**。 [检索运行层](backend/app/services/graph_retrieval_runtime.py)
- **Trace Graph 追问复用。** 针对项目深挖中重复遇到的工程问题，将追问存成「考察意图、具体问题、触发条件」三元组。通过场景和知识点挂载候选，以实际采用事件累计命中并写入 `OBSERVED_NEXT` 边，为后续场次提供可按锚点召回的追问经验。 [追问图存储](backend/app/services/tg_graph.py)
- **在线编程与随机对拍。** 面试中通过 Monaco Editor 完成 Python、Java、C++、Go 作答，支持函数与 ACM 手撕两种输入输出模式。示例运行验证公开用例，提交判题将候选代码与参考解在内置生成器产出的随机用例上对拍。仓库附带 **6 道可判题题目**及生产判题镜像。 [判题逻辑](backend/app/services/code_judger.py)
- **MCP 接入实战复盘。** 针对真实面试材料分散在录音、逐字稿和第三方服务中的问题，通过浏览器录音、音频上传、逐字稿粘贴和 MCP 导入汇集材料。MCP 客户端使用 Streamable HTTP、OAuth 或 Bearer 鉴权调用外部工具，复盘服务将材料拆成逐题反馈与训练建议。 [实战复盘 API](backend/app/api/minutes.py)
- **流式通信与会话恢复。** 通过 SSE 逐段输出面试官回复，通过 WebSocket 同步会话状态。用 `submission_id` 识别重试提交，用 `expected_version` 校验客户端会话版本，用 Redis 与文件检查点保存进度，配合节点级 Trace 定位模型调用和状态流转。 [检查点](backend/app/services/session_checkpoint.py) · [面试 API](backend/app/api/interview.py)

---

## Multi-Agent：面试如何运转

### 1. 系统整体架构

Next.js 将工作台、定制开练、面试、在线编程和实战复盘组织为独立入口。FastAPI 统一处理身份验证、会话归属、提交与异步备题，面试引擎通过模型适配层调用各角色。题单、逐轮作答和报告由数据库持久化，Redis 与文件检查点保存可恢复的会话状态。算法判题交给执行服务，实战复盘通过转写及 MCP 接口汇集材料。

![系统架构：前端、FastAPI、面试引擎、三图、模型和持久化](assets/readme/diagrams/04.png)

<br />

### 2. 整场面试多角色协同链路

面试按 **备题规划 → 实时作答与追问 → 终评复盘** 推进。备题阶段根据项目可深挖程度和练习模式分配题量。答题阶段由状态机结合剩余预算、重复问题检测和追问次数，决定继续深挖、切换主问或进入终评。终评按实际发生的问答整理逐题报告，保留每一轮的评分和参考答案。

| Agent 角色 | 核心职责 |
| --- | --- |
| **开场、路由与规划（Router / Planner）** | 结合简历画像、目标岗位、企业与 JD 定位练习方向，根据项目深度和练习模式安排项目题、八股、算法及 HR，并对照历史记录去重。 |
| **面试官 / 出题官（Interviewer）** | 沿题单推进主问，将结构化备题素材转化为自然贴合上下文的面试提问。 |
| **追问官（Follow-up）** | 综合原始召回真题、本场项目拷打链与历史 TG 追问经验，依据候选人当前回答决定继续深挖或切入下一主问。 |
| **评分官（Evaluator）** | 基于当前问题和回答生成分数、亮点与不足。文字作答时与追问决策并行执行，逐轮评分用于后续报告汇总。 |
| **终评官（Reporter）** | 汇总整场问答和逐轮评分，生成总评、五维能力雷达及逐题复盘，供报告导出和成长档案回看。 |

![面试流程：备题、动态配题、多角色执行与复盘](assets/readme/diagrams/05.png)

<br />

### 3. 从简历画像到专属题单

简历解析提取项目描述与技术栈，备题层将每个项目分别映射到业务场景和技术知识点。SG 从场景出发召回直接关联题并扩展相邻考点，MG 从知识点独立扩展。两路结果合并题目身份与内容重复项，保留命中路径和来源企业，再根据目标岗位、JD 和练习重点重排短名单。

规划器将召回的题目组织成题单，并用项目画像和原题材料生成本场项目追问候选。进入作答阶段后，追问官结合当前回答、召回原题、本场候选和历史 TG 节点选择下一问。

![简历画像到面试题单：双路召回、追问候选与动态配额](assets/readme/diagrams/02.png)

---

## GraphRAG：三张图各司其职

MG 与 SG 为备题提供原题，TG 为面试对话提供可复用的追问模式。三张图通过知识点和业务场景共享锚点，让系统沿同一项目语境完成备题、追问和历史经验召回。

![三图总览：Metadata Graph、Scene Graph 与 Trace Graph](assets/readme/diagrams/01.png)

| 图谱 | 组织内容 | 在线使用方式 |
| --- | --- | --- |
| **MG · Metadata Graph** | 知识层级、原题及其考点、前置知识依赖，保留参考答案、企业与来源。 | 项目题从知识种子有界 BFS 扩展；八股从领域叶子题池按企业优先抽样。 |
| **SG · Scene Graph** | 典型业务场景、场景语义边界、关联知识点与直接挂载原题。 | 从项目业务场景切入精准召回场景题，再与 MG 知识点路合并重排。 |
| **TG · Trace Graph** | `intent / problem / when` 追问模式、知识点与场景挂载、真实顺序边。 | 从锚点召回历史高命中追问节点，沿 `OBSERVED_NEXT` 有界探索供追问官选用。 |

<br />

### 1. MG / SG 的构建与双路召回

离线阶段按题目内容标注考点与业务场景，将 `TESTS`（直接考察）、`REQUIRES`（前置知识）、`HAS_QUESTION`（场景关联原题）等关系写入不可变快照。加载时读取发布清单，校验 `nodes.jsonl` 与 `edges.jsonl` 的 SHA-256、数量和 active 状态，并在内存中构建检索索引。

项目题沿 SG / MG 双路有界 BFS 扩展，对题目身份与内容去重，再按企业优先级和通道配额选择。部署配置启用模型重排后，模型只对短名单排序，运行层校验候选 ID 完整性并保留企业优先级。八股题从知识域下的叶子题池抽样，按目标企业优先并对照历史作答去重。

当前发布基于 **45,033 条源记录**，运行快照包含 **23,013 道可用题目、263 个知识点、56 个业务场景、29,208 条关系**。 [快照读取与校验](backend/app/services/graph_snapshot.py)

![三图生命周期：构建、存储、共享锚点与召回](assets/readme/diagrams/03.png)

<br />

### 2. TG：让真实追问沉淀为可复用经验

每个候选节点用 `intent`、`problem`、`when` 保存考察意图、提问内容和触发条件。生成阶段校验三字段、复用已有同键节点，并将候选挂载到场景和知识点。在面试对话中实际采用候选后，运行层按会话累计命中，将同场、同项目的相邻已采用节点连成 `OBSERVED_NEXT` 有向边。

下一场面试从项目相关锚点召回候选，并沿 `OBSERVED_NEXT` 正向探索。追问官结合候选人的最新回答选择触发节点，回答质量由评分官单独记录。 [候选生成与材料装配](backend/app/services/interviewer_engine/retrieval.py) · [追问命中与顺序](backend/app/services/tg_graph.py)

![TG 设计：候选生成、自然触发、来源反馈、节点复用与正向召回](assets/readme/diagrams/06.png)

<br />

### 3. OfferBuddy 本地快照实测

在 Windows、AMD Ryzen 7 7840HS、Python 3.12 环境下，使用 5 个独立 Python 进程校验仓库默认图快照。`load_ms` 计量快照读取、发布校验、图索引与种子目录初始化。五次校验全部通过，耗时 **990–1,068 ms**，中位数 **1,038 ms**。

```bash
cd backend
python scripts/check_graph_release.py
```

---

## 技术栈与项目结构

| 层次 | 技术选型与实现 |
| --- | --- |
| **前端与工作台** | Next.js 16、React 19、TypeScript、Tailwind CSS v4、Monaco Editor |
| **后端与面试引擎** | Python 3.11+、FastAPI、Pydantic、Uvicorn。通过 REST 处理会话与作答，使用 WebSocket 同步状态、SSE 流式返回面试官回复。 |
| **发布图与追问存储** | MG / SG ZIP 快照以 JSONL 保存实体和关系，加载到内存图索引执行双路 BFS。TG 使用独立 JSON 文件保存候选、锚点与采用顺序。 |
| **文档、语音与模型** | PyMuPDF 解析简历 PDF，faster-whisper 与 edge-tts 提供转写和播报，python-docx 与 fpdf2 导出报告。OpenAI 兼容接口支持配置个人模型和 Key。 |
| **实战复盘与外部接入** | MCP Streamable HTTP 客户端支持工具发现和调用，通过 OAuth / Bearer 接入外部记录。飞书联动使用 lark-oapi。 |
| **数据与会话恢复** | SQLAlchemy 对接 PostgreSQL / SQLite，Redis 保存会话检查点，文件检查点用于恢复。 |
| **判题、部署与交付** | Monaco 编辑器连接判题服务，生产部署提供 rootless Docker 判题镜像。Docker Compose 编排，Nginx 代理，GitHub Actions 执行构建及集成检查，GitHub Pages 发布前端演示。 |

```text
OfferBuddy/
├── backend/
│   ├── app/            FastAPI 路由、Multi-Agent 引擎、图检索、MCP 实战复盘与判题服务
│   ├── graph/          带发布清单的 MG / SG 运行快照
│   ├── bundled/        内置算法题库、参考解、随机用例生成器与示例简历
│   ├── data/           基础角色/企业配置与本地运行数据目录
│   └── sandbox/        生产环境隔离判题 Docker 镜像
├── frontend/           Next.js 用户端、工作台、实战复盘、在线编程编辑器与运营平台
├── skills/             Agent Skill（offerbuddy-interview-coach/SKILL.md），支持 npx skills add 安装
├── deploy/             本地一键启动、生产 Compose、Nginx 与维护脚本
├── assets/readme/      架构图、流程图与产品截图
└── .github/workflows/  CI 全链路校验与 GitHub Pages 前端演示自动部署
```

---

## 本地开发

不使用 Docker 时，需准备 **Python 3.11+** 与 **Node.js 20.9+**（Python 算法可直接运行，Java / C++ / Go 判题需本机安装对应编译器）。

### 1. 启动后端

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

### 2. 启动前端（另开终端）

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

浏览器访问 **[http://localhost:3000](http://localhost:3000)** 即可开始使用（默认代理到 `http://127.0.0.1:8001`）。

---

## 生产部署

```bash
cp deploy/env.example .env
# 配置模型 Key、JWT_SECRET、数据库密码与 PUBLIC_ORIGIN
docker compose --profile bundled-db up -d --build
```

- **统一入口与健康检查**：Nginx 统一代理前端、API 与 WebSocket，提供 `/api/health` 与 `/api/ready` 探针。
- **HTTPS 支持**：参见 [deploy/docker-compose.https.yml](deploy/docker-compose.https.yml) 与 [deploy/nginx.https.conf](deploy/nginx.https.conf)。
- **隔离判题沙箱**：提供独立 [判题镜像](backend/sandbox/Dockerfile) 与 [rootless Docker 初始化脚本](deploy/ops/setup-rootless-judge.sh)，按需配置 `CODE_RUNNER_BACKEND` 与 `CODE_RUNNER_IMAGE` 启用。
- **平滑更新**：在部署目录执行 `./deploy/update.sh`，自动拉取并校验图快照后重启。

---

## 质量校验与开源许可

GitHub Actions 自动执行前后端构建、后端冒烟启动、图快照校验、内置算法题库判题及 Compose 联调检查，并在推送到 `main` 时自动部署最新纯前端交互演示至 GitHub Pages。

```bash
# 前端类型检查与构建（frontend/ 下）
npm run typecheck && npm run build

# 图快照完整性检查（backend/ 下）
python scripts/check_graph_release.py
```

欢迎通过 [Issues](https://github.com/nickhuuu/OfferBuddy/issues) 提出建议或交流面试引擎设计。

### 开源许可

OfferBuddy 采用 [MIT 许可证](LICENSE)。
