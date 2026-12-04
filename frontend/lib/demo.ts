export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
export const DEMO_TOKEN = "demo.eyJzdWIiOiIxIn0.demo";

export const DEMO_RESUME_TEXT = `林远航 · Java 后端开发工程师（示例简历）

【求职意向】Java 后端开发 / 分布式系统研发
【专业技能】Java / Spring Boot / MyBatis / MySQL / Redis / Kafka / 分布式锁 / Docker / Linux

【核心项目经历】
1. 高并发秒杀与优惠券核心链路（黑马点评高并发改造）
   - 使用 Redis Lua 脚本实现原子库存预扣与一人一单防超卖，将核心接口峰值 QPS 提升至 1.2w+。
   - 引入 Kafka 异步削峰落单，配合本地消息表与定时对账补偿任务解决缓存与数据库最终一致性问题。
   - 针对热点商户与秒杀商品设计多级缓存 + 逻辑过期策略，避免缓存击穿与雪崩。

2. 企业级智能客服 RAG 知识平台
   - 基于文档切分、向量检索与关键词重排构建企业知识库问答流水线，提升长尾问题命中率。
   - 接入流式 SSE 输出与多轮会话上下文压缩，降低平均首字响应延迟至 800ms 以内。`;

/** 为根路径静态资源或原生跳转补齐 GitHub Pages basePath（本地开发时 BASE_PATH 为空，原样返回） */
export function withBase(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

const nowIso = "2026-12-04T12:20:00.000Z";

const DEMO_USER = {
  id: 1,
  username: "林远航（演示模式）",
  is_admin: false,
  platform_quota: 5,
  feishu_bound: false,
  feishu_name: "",
};

const DEMO_RESUMES = [
  {
    id: 1,
    filename: "林远航_Java后端开发简历.pdf",
    created_at: nowIso,
    has_file: true,
    is_sample: false,
    profile: {
      name: "林远航",
      intended_role: "Java 后端开发",
      skills: ["Java", "Spring Boot", "Redis", "MySQL", "Kafka", "分布式锁", "Docker"],
      projects: ["高并发秒杀与优惠券核心链路", "企业级智能客服 RAG 知识平台"],
    },
  },
];

const DEMO_CATALOG = {
  categories: [
    {
      name: "后端开发",
      roles: [
        { id: "java_backend", name: "Java 后端" },
        { id: "go_backend", name: "Go 后端" },
        { id: "cpp_backend", name: "C++ 后端" },
        { id: "python_backend", name: "Python 后端" },
      ],
    },
    {
      name: "前端开发",
      roles: [
        { id: "frontend", name: "Web 前端" },
        { id: "fullstack", name: "全栈开发" },
      ],
    },
    {
      name: "算法与 AI",
      roles: [
        { id: "llm_app", name: "大模型应用开发" },
        { id: "rec_algo", name: "推荐算法" },
      ],
    },
    {
      name: "测试与运维",
      roles: [
        { id: "qa_dev", name: "测试开发" },
        { id: "sre", name: "SRE 运维开发" },
      ],
    },
  ],
  companies: [
    { id: "bytedance", name: "字节跳动" },
    { id: "tencent", name: "腾讯" },
    { id: "alibaba", name: "阿里巴巴" },
    { id: "meituan", name: "美团" },
    { id: "pdd", name: "拼多多" },
    { id: "baidu", name: "百度" },
    { id: "jd", name: "京东" },
    { id: "kuaishou", name: "快手" },
    { id: "huawei", name: "华为" },
    { id: "xiaohongshu", name: "小红书" },
    { id: "mihoyo", name: "米哈游" },
    { id: "ant", name: "蚂蚁集团" },
  ],
};

const DEMO_QUESTION =
  "你简历里提到用 Redis + 消息队列处理秒杀库存。如果 Redis 已经预扣成功，但订单消息在投递前服务宕机导致丢失，你会如何检测这种状态不一致，并设计可靠的补偿链路？";

const DEMO_CODE =
  "def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        other = target - num\n        if other in seen:\n            return [seen[other], i]\n        seen[num] = i";

const DEMO_SESSION_1 = {
  session_id: 1,
  status: "active",
  stage: "ASKING",
  mode: "full",
  type: "full",
  target_role: "Java 后端",
  target_company: "字节跳动",
  version: 5,
  processing: false,
  rounds_used: 3,
  total_rounds: 9,
  adaptive_rounds: true,
  adaptive_reason: "检测到简历含 2 个高并发项目及「Redis / Kafka / MySQL」复杂技术栈，已自适应规划 9 轮并强化项目深挖",
  intro_done: true,
  answered_total: 4,
  total_questions: 6,
  current_question_index: 2,
  current_question_type: "project",
  current_question_topic: "秒杀库存扣减与消息一致性",
  current_followup_round: 1,
  current_stage_key: "project",
  current_stage_label: "项目深挖",
  current_stage_index: 2,
  current_stage_total: 3,
  completed_steps: 2,
  total_steps: 7,
  stages: [
    { key: "intro", label: "开场自我介绍", total: 1, completed: 1, status: "done" },
    { key: "project", label: "项目深挖", total: 3, completed: 1, status: "active" },
    { key: "ba_gu", label: "技术问答", total: 2, completed: 0, status: "pending" },
    { key: "coding", label: "手撕算法", total: 1, completed: 0, status: "pending" },
    { key: "hr", label: "综合 / HR", total: 1, completed: 0, status: "pending" },
  ],
  topics: [
    "高并发秒杀架构",
    "秒杀库存扣减与消息一致性",
    "RAG 检索召回优化",
    "MySQL MVCC 与锁机制",
    "两数之和",
    "HR 综合",
  ],
  history: [
    {
      role: "interviewer",
      text: "你好远航，欢迎参加字节跳动 Java 后端模拟面试。先花 1 分钟介绍一下自己和最有代表性的项目吧。",
      stage: "INTRO",
    },
    {
      role: "candidate",
      text: "面试官你好，我是林远航，主攻 Java 后端与高并发系统。最近主导设计了秒杀与优惠券核心链路，用 Redis Lua 预扣配合 Kafka 异步落单将峰值 QPS 提升到 1.2w。",
      stage: "INTRO",
    },
    {
      role: "interviewer",
      text: DEMO_QUESTION,
      stage: "ASKING",
    },
  ],
  current_coding: null,
};

const DEMO_SESSION_3 = {
  ...DEMO_SESSION_1,
  session_id: 3,
  rounds_used: 6,
  current_question_index: 5,
  current_question_type: "coding",
  current_question_topic: "两数之和",
  current_stage_key: "coding",
  current_stage_label: "手撕算法",
  current_stage_index: 1,
  current_stage_total: 1,
  completed_steps: 5,
  stages: [
    { key: "intro", label: "开场自我介绍", total: 1, completed: 1, status: "done" },
    { key: "project", label: "项目深挖", total: 3, completed: 3, status: "done" },
    { key: "ba_gu", label: "技术问答", total: 2, completed: 2, status: "done" },
    { key: "coding", label: "手撕算法", total: 1, completed: 0, status: "active" },
    { key: "hr", label: "综合 / HR", total: 1, completed: 0, status: "pending" },
  ],
  history: [
    {
      role: "interviewer",
      text: "接下来进入手撕算法环节，请在右侧编辑器完成「两数之和」，点击运行可校验示例用例。",
      stage: "ASKING",
    },
  ],
  current_coding: {
    slug: "two-sum",
    title: "两数之和",
    difficulty: "Easy",
    tags: ["数组", "哈希表"],
    description_html:
      "<p>给定一个整数数组 <code>nums</code> 和一个整数目标值 <code>target</code>，请你在该数组中找出 <strong>和为目标值</strong> <code>target</code> 的那两个整数，并返回它们的数组下标。</p><p><strong>示例 1：</strong></p><pre>输入：nums = [2, 7, 11, 15], target = 9\n输出：[0, 1]</pre><p><strong>进阶：</strong>你可以想出一个时间复杂度小于 O(n²) 的算法吗？</p>",
    method: "twoSum",
    params: ["nums", "target"],
    template: DEMO_CODE,
    templates_by_mode: {
      function: {
        python: DEMO_CODE,
        java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{0, 1};\n    }\n}",
        cpp: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {0, 1};\n    }\n};",
        go: "func twoSum(nums []int, target int) []int {\n    return []int{0, 1}\n}",
      },
      scratch: {
        python: "import sys\n# ACM 手撕模式示例\n",
      },
    },
    examples: [{ args: [[2, 7, 11, 15], 9], expected: [0, 1] }],
  },
};

const DEMO_REPORT = {
  session_id: 2,
  mode: "full",
  type: "full",
  report: {
    dimension_scores: {
      表达清晰度: 8.6,
      技术深度: 8.5,
      项目理解: 8.9,
      边界思考: 7.8,
      解决问题: 8.4,
    },
    summary:
      "整体表现扎实：能够清晰拆解秒杀高并发核心链路，主动指出缓存与数据库之间的一致性风险，并给出本地消息表与幂等对账方案。建议进一步量化补偿并发防重与监控告警阈值。",
    per_question: [
      {
        topic: "秒杀库存扣减与消息一致性",
        question: DEMO_QUESTION,
        score: 8.6,
        my_answers: [
          "我会引入本地消息表或事务消息，先把待投递事件持久化，消费端按业务订单号做幂等去重；同时起定时对账任务扫描超时未落库记录，核对订单真实状态后再决定重投还是回补 Redis 库存。",
        ],
        feedback:
          "方案完整且具备工程落地性，准确覆盖了本地消息表、幂等消费与定时补偿。建议进一步说明高并发下的对账窗口与锁粒度。",
        reference_answer:
          "采用本地消息表 / RocketMQ 事务消息保证原子性，消费端通过唯一订单号实现幂等；兜底定时对账扫描超时事件，通过状态机 CAS 更新避免并发冲突，按订单与库存流水决定重投或回补，并接入死信告警。",
        strengths: ["覆盖幂等与定时补偿闭环", "能结合真实业务异常窗口分析"],
        weaknesses: ["可补充对账延迟监控与并发回补防重细节"],
        original_company: "字节跳动",
      },
      {
        topic: "对账补偿并发防重",
        question: "如果定时补偿任务和正常消费者同时处理同一笔订单，如何避免重复扣减或错误回补？",
        score: 8.1,
        is_followup: true,
        my_answers: ["通过数据库订单状态机 CAS 条件更新保证只有一个执行者推进终态，同时 Redis 回补脚本校验操作流水号。"],
        feedback: "准确提出了状态机与流水防重思路，逻辑闭环清晰。",
        reference_answer: "利用数据库状态机条件更新（WHERE status = PENDING）作为唯一仲裁点，配合幂等流水表确保回补与扣减只生效一次。",
        strengths: ["明确了数据库终态仲裁原则"],
        weaknesses: ["可补充事务超时后的锁释放策略"],
        original_company: "字节跳动",
      },
      {
        topic: "MySQL MVCC 与幻读防范",
        question: "InnoDB 在 RR 隔离级别下是如何通过 MVCC 和临键锁解决幻读问题的？",
        score: 8.7,
        my_answers: ["快照读通过 ReadView + Undo Log 版本链读取历史快照；当前读通过 Next-Key Lock 锁住记录与间隙防止新记录插入。"],
        feedback: "清晰区分了快照读与当前读的处理机制，回答准确有条理。",
        reference_answer: "RR 隔离级别下，普通 SELECT 走 MVCC 复用首次 ReadView 避免不可重复读与快照幻读；锁定读（FOR UPDATE / UPDATE）通过记录锁 + 间隙锁（Next-Key Lock）阻塞范围插入。",
        strengths: ["概念区分准确，表达精炼"],
        weaknesses: ["可补充唯一索引等值查询锁退化的特例"],
        original_company: "美团",
      },
    ],
    strengths: ["项目架构脉络清晰，能结合真实业务量级做取舍", "技术原理掌握扎实，面对追问逻辑连贯"],
    weaknesses: ["极端故障下的监控告警与限流降级细节可更量化"],
    suggestions: ["用专项专场针对「分布式一致性与故障恢复」再做一轮深度追问演练"],
  },
};

const DEMO_MINUTES_RECORDINGS = [
  {
    id: 101,
    title: "字节跳动 · 后端研发一面实战录音",
    company: "字节跳动",
    target_role: "Java 后端开发",
    interview_round: "技术一面",
    source: "mcp_import",
    has_audio: false,
    audio_mime: "audio/mp3",
    audio_size_bytes: 18432000,
    duration_seconds: 2680,
    mcp_note_id: "ding_flash_88921",
    status: "analyzed",
    error_message: "",
    overall_score: 8.4,
    grade: "A-",
    transcript_preview:
      "面试官：我看你简历里做了秒杀系统的缓存一致性，能详细讲讲大促峰值下怎么防止超卖和热点 Key 打垮 Redis 吗？",
    transcript:
      "面试官：我看你简历里做了秒杀系统的缓存一致性，能详细讲讲大促峰值下怎么防止超卖和热点 Key 打垮 Redis 吗？\n候选人：我们通过 Redis Lua 脚本原子预扣库存，热点商品配合本地 Caffeine 缓存与请求合并，订单落库走 Kafka 异步削峰并结合本地消息表兜底。",
    analysis: {
      overall_score: 8.4,
      grade: "A-",
      summary:
        "整体技术视野扎实，高并发项目表达清晰有条理，能主动从架构取舍切入。在极端故障恢复和压测指标量化上还有提分空间。",
      interviewer_style: "深挖型 · 偏好线上故障与边界场景追问",
      dimensions: [
        { name: "项目架构深度", score: 8.8, comment: "对秒杀链路与削峰方案阐述透彻，具备真实落地细节" },
        { name: "技术原理功底", score: 8.3, comment: "Redis / MySQL 底层机制回答准确，锁粒度和日志细节清晰" },
        { name: "边界与容错思维", score: 7.7, comment: "提到了补偿对账，可进一步补充极端雪崩降级预案" },
        { name: "表达结构化", score: 8.6, comment: "善用总-分结构，结论前置，沟通流畅自然" },
      ],
      qa_items: [
        {
          index: 1,
          question: "秒杀场景下 Redis 预扣成功但 MQ 投递失败如何保障最终一致？",
          topic: "分布式事务与补偿机制",
          candidate_answer_summary: "采用本地消息表 + 定时对账任务扫描超时记录，消费端基于订单号做幂等校验。",
          score: 8.6,
          strengths: ["覆盖幂等与定时补偿闭环", "准确区分了可重试与需回补状态"],
          issues: ["未提及对账任务与正常消费并发执行时的防重锁策略"],
          better_answer:
            "补充说明通过状态机 CAS 更新（PENDING → COMMITTED / ROLLBACK）避免对账与消费并发冲突，并给出超时阈值与死信告警指标。",
        },
        {
          index: 2,
          question: "MySQL 聚簇索引与二级索引回表代价如何优化？",
          topic: "MySQL 索引与执行计划",
          candidate_answer_summary: "通过覆盖索引、最左前缀匹配和索引下推（ICP）减少回表 IO。",
          score: 8.2,
          strengths: ["准确解释了覆盖索引与 ICP 生效条件"],
          issues: ["可结合实际慢查询 EXPLAIN 案例说明优化前后耗时对比"],
          better_answer:
            "结合业务订单查询案例，说明联合索引字段顺序设计及优化后扫描行数从 12w 降至 300 行的真实收益。",
        },
      ],
      highlights: ["高并发链路表述有真实压测数据支撑", "面对追问反应沉稳，能快速拆解异常分支"],
      gaps: ["极端故障下的降级与监控告警阈值表述偏少", "部分八股题缺少与业务场景的结合"],
      followup_risks: ["二面大概率继续深挖热点 Key 拆分方案与分库分表路由策略"],
      next_actions: [
        {
          title: "针对性补强故障降级与对账并发",
          detail: "用「专项专场 · 项目拷打」模拟 1 轮极端故障追问",
          focus_topic: "秒杀对账并发控制与缓存雪崩降级",
        },
      ],
    },
    created_at: nowIso,
  },
  {
    id: 102,
    title: "美团 · 到店后端二面录音复盘",
    company: "美团",
    target_role: "Java 后端开发",
    interview_round: "技术二面",
    source: "browser_record",
    has_audio: false,
    audio_mime: "audio/webm",
    audio_size_bytes: 12450000,
    duration_seconds: 3120,
    mcp_note_id: "",
    status: "analyzed",
    error_message: "",
    overall_score: 8.1,
    grade: "A-",
    transcript_preview: "面试官：如果本地缓存与分布式缓存出现短暂不一致，业务侧可以接受怎样的容忍窗口？",
    transcript: "面试官：如果本地缓存与分布式缓存出现短暂不一致，业务侧可以接受怎样的容忍窗口？",
    analysis: null,
    created_at: nowIso,
  },
];

// 演示会话内存态，支持前端模拟多轮对话
let demoSession1State = structuredClone(DEMO_SESSION_1);
let demoFollowupTurn = 0;

const DEMO_FOLLOWUPS = [
  "思路很清晰，本地消息表加幂等对账能兜住大多数异常。继续深挖一步：如果大促高峰期定时对账任务扫描到一批超时订单，同时正常 Kafka 消费者恰好恢复并消费了同一笔消息，你的状态机和 Redis 回补逻辑怎么防止并发写乱库存？",
  "答得不错，通过数据库状态机 CAS 终态仲裁很扎实。那我们切到下一个维度：如果秒杀瞬间某个爆款商品成为极端热点 Key，单分片 Redis 网卡打满，你在接入层和应用层会怎么拆分和限流降级？",
  "非常好，这轮项目深挖的表现已经达到大厂一面高潜水平！你可以继续切换左侧「手撕算法」体验在线编程判题，或点击「面试报告」查看五维能力评估。",
];

export async function demoApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const cleanPath = path.split("?")[0];

  if (cleanPath === "/api/auth/me") return DEMO_USER as T;
  if (cleanPath === "/api/auth/feishu/config") return { enabled: false } as T;
  if (cleanPath === "/api/auth/login" || cleanPath === "/api/auth/register") {
    return { access_token: DEMO_TOKEN, user: DEMO_USER } as T;
  }
  if (cleanPath === "/api/voice/status") return { enabled: false } as T;
  if (cleanPath === "/api/feedback/finished-count") return { finished_count: 1 } as T;

  if (cleanPath === "/api/resume") return DEMO_RESUMES as T;
  if (cleanPath === "/api/resume/sample") {
    return {
      filename: "林远航_Java后端开发简历.pdf",
      name: "林远航",
      intended_role: "Java 后端开发",
      skills: ["Java", "Spring Boot", "Redis", "MySQL", "Kafka"],
      projects: ["高并发秒杀与优惠券核心链路", "企业级智能客服 RAG 知识平台"],
      preview_url: withBase("/promo/sample-resume.png"),
    } as T;
  }
  if (cleanPath === "/api/resume/sample/use") return DEMO_RESUMES[0] as T;

  if (cleanPath === "/api/meta/job-catalog") return DEMO_CATALOG as T;
  if (cleanPath === "/api/meta/infer-role") {
    return {
      suggestions: [
        { id: "java_backend", name: "Java 后端" },
        { id: "go_backend", name: "Go 后端" },
        { id: "llm_app", name: "大模型应用开发" },
      ],
    } as T;
  }
  if (cleanPath === "/api/daily/question") {
    return {
      available: true,
      day: nowIso,
      question: {
        text: "大促秒杀场景下，如何设计高并发库存扣减与防超卖方案，并在极端宕机时保证最终一致性？",
        company: { id: "bytedance", name: "字节跳动" },
        roles: ["Java 后端"],
        difficulty: 4,
      },
    } as T;
  }
  if (cleanPath === "/api/interview/history") {
    return {
      items: [
        {
          session_id: 1,
          mode: "full",
          type: "full",
          status: "active",
          started_at: nowIso,
          finished_at: null,
          rounds_used: demoSession1State.rounds_used,
          question_count: 9,
          has_report: false,
        },
        {
          session_id: 3,
          mode: "full",
          type: "full",
          status: "active",
          started_at: nowIso,
          finished_at: null,
          rounds_used: 6,
          question_count: 9,
          has_report: false,
        },
        {
          session_id: 2,
          mode: "full",
          type: "full",
          status: "finished",
          started_at: nowIso,
          finished_at: nowIso,
          rounds_used: 8,
          question_count: 8,
          has_report: true,
        },
      ],
    } as T;
  }
  if (cleanPath === "/api/interview/growth") {
    return {
      session_count: 4,
      weak_topics: [
        { topic: "分布式事务对账并发控制", avg_score: 7.4, count: 2 },
        { topic: "高并发热点 Key 拆分与限流降级", avg_score: 7.6, count: 2 },
      ],
      points: [
        { session_id: 10, started_at: "2026-11-18T10:00:00Z", overall: 6.9, dimension_scores: { 技术深度: 6.8, 项目理解: 7.2, 表达清晰度: 7.0, 边界思考: 6.4, 解决问题: 7.1 } },
        { session_id: 11, started_at: "2026-11-24T10:00:00Z", overall: 7.5, dimension_scores: { 技术深度: 7.6, 项目理解: 7.8, 表达清晰度: 7.5, 边界思考: 7.0, 解决问题: 7.6 } },
        { session_id: 12, started_at: "2026-11-30T10:00:00Z", overall: 8.1, dimension_scores: { 技术深度: 8.2, 项目理解: 8.4, 表达清晰度: 8.2, 边界思考: 7.5, 解决问题: 8.2 } },
        { session_id: 2, started_at: nowIso, overall: 8.4, dimension_scores: DEMO_REPORT.report.dimension_scores },
      ],
    } as T;
  }
  if (cleanPath === "/api/interview/session" && method === "POST") {
    demoSession1State = structuredClone(DEMO_SESSION_1);
    demoFollowupTurn = 0;
    return {
      session_id: 1,
      status: "ready",
      settings_applied: { adaptive_rounds: true, dedup_scope: "all", avoid_topic_count: 18 },
    } as T;
  }
  if (cleanPath.endsWith("/create-progress")) {
    return { status: "ready", progress: 100, label: "演示题单已就绪", step: "ready" } as T;
  }
  if (cleanPath === "/api/interview/session/1") return structuredClone(demoSession1State) as T;
  if (cleanPath === "/api/interview/session/3") return structuredClone(DEMO_SESSION_3) as T;
  if (cleanPath === "/api/interview/session/2") return structuredClone(DEMO_SESSION_1) as T;
  if (cleanPath.endsWith("/code/run")) {
    return {
      final: "accepted",
      verdict: "passed",
      passed: 1,
      total: 1,
      results: [{ case: 1, ok: true, actual: [0, 1] }],
    } as T;
  }
  if (cleanPath.endsWith("/code/submit")) {
    return {
      judge: { final: "accepted", passed: 10, total: 10 },
      review: { score: 9.0, summary: "哈希表一次遍历，时间复杂度 O(n)，边界处理干净。" },
      message: "代码已通过全部 10 组随机对拍用例！时间复杂度 O(n)、空间复杂度 O(n)，实现简洁规范。",
      stage: "FINISHED",
      status: "finished",
      finished: true,
    } as T;
  }
  if (cleanPath.endsWith("/report")) return DEMO_REPORT as T;
  if (cleanPath.endsWith("/trace")) {
    return { session_id: 2, events: [] } as T;
  }

  if (cleanPath === "/api/minutes/config") {
    return {
      mcp_url: "https://mcp.dingtalk.com/flash-minutes",
      auth_mode: "oauth",
      has_token: true,
      connected: true,
      last_status: "ok",
      last_error: "",
      last_tested_at: nowIso,
      token_expires_at: null,
      tools: [{ name: "list_minutes", description: "拉取钉钉闪记列表" }],
    } as T;
  }
  if (cleanPath === "/api/minutes/recordings") return DEMO_MINUTES_RECORDINGS as T;
  if (cleanPath.startsWith("/api/minutes/recordings/")) {
    const id = Number(cleanPath.split("/").pop());
    const found = DEMO_MINUTES_RECORDINGS.find((r) => r.id === id) ?? DEMO_MINUTES_RECORDINGS[0];
    return found as T;
  }

  if (cleanPath === "/api/settings/llm") {
    return {
      provider: "deepseek",
      model: "deepseek-chat",
      is_default: true,
      has_key: false,
      platform_quota: 5,
      providers: [
        { id: "deepseek", name: "DeepSeek", models: ["deepseek-chat", "deepseek-reasoner"] },
        { id: "openai", name: "OpenAI 兼容接口", models: ["gpt-4o-mini", "gpt-4o"] },
      ],
    } as T;
  }
  if (cleanPath.startsWith("/api/usage")) {
    return {
      total_tokens: 48260,
      input_tokens: 34120,
      output_tokens: 14140,
      total_cost_cny: 0.42,
      sessions: [],
      daily: [],
    } as T;
  }
  if (cleanPath.startsWith("/api/feishu")) {
    return { enabled: false, bound: false } as T;
  }

  return {} as T;
}

export async function demoStreamPost(
  _path: string,
  body: unknown,
  handlers: {
    onToken?: (text: string) => void;
    onDone?: (data: unknown) => void;
    onError?: (message: string) => void;
  }
): Promise<void> {
  const answerText =
    body && typeof body === "object" && "text" in body ? String((body as { text?: unknown }).text || "") : "";
  const reply = DEMO_FOLLOWUPS[Math.min(demoFollowupTurn, DEMO_FOLLOWUPS.length - 1)];
  demoFollowupTurn += 1;

  if (answerText) {
    demoSession1State.history.push({ role: "candidate", text: answerText, stage: "ASKING" });
  }

  // 逐片段流式输出模拟打字机体验
  for (let i = 0; i < reply.length; i += 6) {
    const chunk = reply.slice(i, i + 6);
    handlers.onToken?.(chunk);
    await new Promise((r) => setTimeout(r, 24));
  }

  demoSession1State.history.push({ role: "interviewer", text: reply, stage: "ASKING" });
  demoSession1State.rounds_used += 1;
  demoSession1State.answered_total += 1;
  demoSession1State.current_followup_round += 1;
  demoSession1State.version += 1;

  handlers.onDone?.({
    message: reply,
    stage: "ASKING",
    status: "active",
    finished: false,
  });
}
