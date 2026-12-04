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
  <a href="https://nickhuuu.github.io/OfferBuddy/"><strong>🌐 在线前端体验 Demo</strong></a>
  <br>
  <br>
  <a href="#产品业务与核心功能">产品功能</a> ·
  <a href="#最新产品界面全景">产品预览</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#核心技术亮点">技术含金量</a> ·
  <a href="#multi-agent面试如何运转">Multi-Agent</a> ·
  <a href="#graphrag三张图各司其职">GraphRAG</a>
</p>

<p align="center">
  <a href="https://nickhuuu.github.io/OfferBuddy/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563EB?logo=githubpages&logoColor=white" alt="Live Frontend Demo"></a>
  <a href="https://github.com/nickhuuu/OfferBuddy/actions/workflows/ci.yml"><img src="https://github.com/nickhuuu/OfferBuddy/actions/workflows/ci.yml/badge.svg" alt="构建与启动检查"></a>
  <a href="#开源许可"><img src="https://img.shields.io/badge/License-MIT-0EA5E9" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Multi--Agent%20%2B%20GraphRAG%20%2B%20MCP-4F46E5" alt="Multi-Agent + GraphRAG + MCP">
</p>

> **🌐 在线功能预览**：点击访问 **[https://nickhuuu.github.io/OfferBuddy/](https://nickhuuu.github.io/OfferBuddy/)**（当前仅展示前端交互，后端算力服务未开启；完整版部署请见下方「快速开始」；⚠️预览效果不代表最终品质⚠️）。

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

- 尚未上传个人简历时，开练页支持预览并一键启用内置示例简历快速体验完整流程。
- 首次运行会自动构建镜像、生成 `.env.local` 并拉起前端、后端、PostgreSQL 与 Redis。
- 如需自定义端口：

```bash
OFFERBUDDY_LOCAL_PORT=8081 ./deploy/start-local.sh
```

---

## 核心技术亮点

在完整业务闭环的背后，OfferBuddy 在 **Multi-Agent 编排、GraphRAG 三图检索、追问经验演化、隔离沙箱判题与 MCP 生态扩展** 上做了系统化工程落地：

| 技术维度 | 核心工程实现 |
| --- | --- |
| **Multi-Agent 分工与状态机** | 将备题路由（Router）、题单规划（Planner）、出题提问（Interviewer）、动态追问（Follow-up）、独立评分（Evaluator）与终评报告（Reporter）拆分为职责清晰的多智能体，由确定性状态机统一管控阶段推进、轮次配额与追问上限；文字作答时**评分与追问判断并行执行**，显著压缩等待耗时。 |
| **GraphRAG 三图协同引擎** | 自研 **Metadata Graph（MG）+ Scene Graph（SG）+ Trace Graph（TG）** 三图架构，内置 **23,013 道活跃真题、263 个知识点与 56 个业务场景**；通过 SG / MG 双路有界 BFS 召回 + 语义重排，离线评审中直接相关 `P@10` 从传统标签的 `36.0%` 提升至 **`90.2%`**。 |
| **Trace Graph 追问经验演化** | 本场生成的项目拷打链作为并列候选池，当追问官在真实问答中自然采用时记录命中并构建 `OBSERVED_NEXT` 有向边，持续沉淀高价值追问路径供后续场次复用。 |
| **隔离沙箱判题与随机对拍** | 支持 Python / Java / C++ / Go 多语言编译运行，除示例用例自测外内置随机用例生成器进行对拍验证；生产环境通过独立 rootless Docker 隔离镜像安全执行候选人代码。 |
| **MCP 协议集成实战复盘** | 内置标准 **MCP（Model Context Protocol）客户端**（支持 OAuth / Bearer 鉴权、工具发现与调用），无缝接入钉钉闪记 / QwenNote 等外部录音转写生态，打通真面试录音到 AI 复盘与专项加练的完整链路。 |
| **实时流式通信与可观测性** | 结合 **SSE 流式输出**、**WebSocket 会话状态同步**、**Redis 检查点恢复**、操作幂等锁（`submission_id` / `expected_version`）以及节点级 Trace 追踪，保障长会话高可靠运行。 |

---

## Multi-Agent：面试如何运转

### 1. 系统整体架构

前端提供工作台、定制开练、沉浸式面试、在线编程与实战复盘界面；FastAPI 负责鉴权、会话状态管理、MCP 集成与异步任务调度；面试引擎协调多智能体角色，结合三图检索、题库与检查点持久化完成全链路流转。

![系统架构：前端、FastAPI、面试引擎、三图、模型和持久化](assets/readme/diagrams/04-system-architecture.png)

<br />

### 2. 整场面试多角色协同链路

整场面试分为 **备题规划 → 实时作答与追问 → 终评复盘** 三个阶段。确定性状态机控制题号、轮次、追问上限与结束条件，并根据简历项目数量与技术复杂度自适应调节题量与追问深度：

| Agent 角色 | 核心职责 |
| --- | --- |
| **开场、路由与规划（Router / Planner）** | 结合简历画像、目标岗位、企业与 JD 加权，动态分配项目、八股、算法与 HR 配额，生成去重后的专属题单。 |
| **面试官 / 出题官（Interviewer）** | 沿题单推进主问，将结构化备题素材转化为自然贴合上下文的面试提问。 |
| **追问官（Follow-up）** | 综合原始召回真题、本场项目拷打链与历史 TG 追问经验，依据候选人当前回答决定继续深挖或切入下一主问。 |
| **评分官（Evaluator）** | 独立评估每轮作答质量并输出点评与参考答案；文字作答时与追问决策并行执行。 |
| **终评官（Reporter）** | 汇总整场问答与逐轮评分，生成五维能力雷达与逐题复盘报告，并同步写入成长档案。 |

![面试流程：备题、动态配题、多角色执行与复盘](assets/readme/diagrams/05-interview-workflow.png)

<br />

### 3. 从简历画像到专属题单

系统先从简历中解析业务场景与技术知识点：命中业务场景时保留场景路并补充知识点路，双路召回原题后统一执行去重、目标企业加权与动态配额分配，同时生成本场项目拷打链候选。

![简历画像到面试题单：双路召回、追问候选与动态配额](assets/readme/diagrams/02-resume-to-question-plan.png)

---

## GraphRAG：三张图各司其职

三张图通过「知识点」与「业务场景」锚点相互关联：**MG** 与 **SG** 负责高相关度考题召回，**TG** 负责沉淀真实面试中自然触发的追问经验。

![三图总览：Metadata Graph、Scene Graph 与 Trace Graph](assets/readme/diagrams/01-three-graphs-network.png)

| 图谱 | 组织内容 | 在线使用方式 |
| --- | --- | --- |
| **MG · Metadata Graph** | 知识层级、原题及其考点、前置知识依赖，保留参考答案、企业与来源。 | 项目题从知识种子有界 BFS 扩展；八股从领域叶子题池按企业优先抽样。 |
| **SG · Scene Graph** | 典型业务场景、场景语义边界、关联知识点与直接挂载原题。 | 从项目业务场景切入精准召回场景题，再与 MG 知识点路合并重排。 |
| **TG · Trace Graph** | `intent / problem / when` 追问模式、知识点与场景挂载、真实顺序边。 | 从锚点召回历史高命中追问节点，沿 `OBSERVED_NEXT` 有界探索供追问官选用。 |

<br />

### 1. MG / SG 的构建与双路召回

离线阶段由大模型对题库进行语义标注，脚本按显式关系物化图快照，区分「考察什么」与「前置依赖」。在线检索执行种子解析、SG / MG 双路有界 BFS、去重、目标企业优先与语义重排。

当前运行快照内置 **23,013 道活跃真题、263 个知识点节点与 56 个业务场景节点**（覆盖 45,033 条源记录）。

![三图生命周期：构建、存储、共享锚点与召回](assets/readme/diagrams/03-three-graph-design.png)

<br />

### 2. TG：让真实追问沉淀为可复用经验

本场拷打链是一组并列候选节点，每个节点明确描述「考什么、怎么问、何时触发」。当追问官在真实对话中采用某个候选后，后端记录命中次数，并在同场同项目中真实连续发生的追问之间建立 `OBSERVED_NEXT` 有向边，逐步形成越用越精准的追问经验网络。

![TG 设计：候选生成、自然触发、来源反馈、节点复用与正向召回](assets/readme/diagrams/06-tg-storage-detail.png)

<br />

### 3. 离线检索效果评测

基于 9,000 条记录构建的图快照，覆盖 24 组真实备考需求与 2 组随机种子，采用盲测 LLM 评审对比不同检索方案的 `P@10` 表现：

| 检索方案 | 直接相关 P@10 | 至少辅助相关 P@10 |
| --- | ---: | ---: |
| 原始标签评分组件 | 36.0% | 74.2% |
| AI 细标签平铺 | 65.2% | 88.8% |
| MG / SG 图召回 + 规则排序 | 64.2% | 90.8% |
| **MG / SG 图召回 + 语义重排** | **90.2%** | **96.2%** |

> 直接相关表示题目精准命中当前备考需求，辅助相关表示有助于延伸强化；在图召回短名单上叠加语义重排后，直接相关 `P@10` 达到 **90.2%**。

---

## 技术栈与项目结构

| 层次 | 技术选型与实现 |
| --- | --- |
| **前端与工作台** | Next.js 16、React 19、TypeScript、Tailwind CSS v4、Monaco Editor |
| **后端与面试引擎** | FastAPI、Python 3.11+、Multi-Agent 状态机、异步规划、WebSocket / SSE |
| **图谱与经验沉淀** | MG / SG 运行快照、TG 在线演化存储、企业优先、JD 加权与历史去重 |
| **实战复盘与生态** | MCP 客户端（钉钉闪记 / QwenNote）、浏览器录音、音频转写与 AI 复盘 |
| **数据与容灾恢复** | PostgreSQL / SQLite、SQLAlchemy、Redis 检查点与本地文件兜底 |
| **模型与语音能力** | OpenAI 兼容接口、个人 Key 配置、faster-whisper、edge-tts |
| **工程化与部署** | Docker Compose、Nginx、GitHub Actions CI/CD、GitHub Pages、Rootless 隔离判题镜像 |

```text
OfferBuddy/
├── backend/
│   ├── app/            FastAPI 路由、Multi-Agent 引擎、图检索、MCP 实战复盘与判题服务
│   ├── graph/          MG / SG 运行快照与发布清单
│   ├── bundled/        内置算法题库、参考解、随机用例生成器与示例简历
│   ├── data/           基础角色/企业配置与本地运行数据目录
│   └── sandbox/        生产环境隔离判题 Docker 镜像
├── frontend/           Next.js 用户端、工作台、实战复盘、在线编程编辑器与运营平台
├── deploy/             本地一键启动、生产 Compose、Nginx 与维护脚本
├── assets/readme/      六张架构设计图与七张最新产品高清截图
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

本项目基于 [MIT License](LICENSE) 开源，Copyright © 2026 [NickHuuu](https://github.com/nickhuuu)。
