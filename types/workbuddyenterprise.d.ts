/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** Agent 的 A2A 对外互通配置与注册态 */
declare interface A2AConfig {
  /** Agent 级唯一 A2A 开关 */
  A2AEnabled?: boolean | null;
  /** 对外 A2A handle（已注册时；仅 DescribeAgent / ModifyAgentA2AConfig 填充） */
  A2APublicRef?: string | null;
  /** 对外 A2A card 发现地址（已注册时） */
  A2AEndpoint?: string | null;
  /** 注册状态：DRAFT / REGISTERED / DISABLED / NONE / UNKNOWN */
  A2AStatus?: string | null;
}

/** A2A skill 录入项（注册外部 Agent 时传入） */
declare interface A2ASkillInput {
  /** A2A skill ID */
  A2ASkillId?: string | null;
  /** skill 名称 */
  Name?: string | null;
  /** skill 描述 */
  Description?: string | null;
  /** 标签 */
  Tags?: string[] | null;
  /** 示例 */
  Examples?: string[] | null;
}

/** A2A skill 列表项（出参用，来自 A2A card 解析结果） */
declare interface A2ASkillItem {
  /** A2A skill ID（加 A2A 前缀与内部 SkillId 概念区分） */
  A2ASkillId?: string | null;
  /** skill 名称 */
  Name?: string | null;
  /** skill 描述 */
  Description?: string | null;
}

/** 任务关联的 Agent 配置 */
declare interface AgentConfig {
  /** 执行 Prompt（必填） */
  Prompt?: string | null;
  /** Agent 唯一标识（引用 CreateAgent 创建的 Managed Agent，必填） */
  AgentId?: string | null;
}

/** Agent 列表项（原 AgentSummary；Agent 级纯字段，不再内嵌版本信息） */
declare interface AgentItem {
  /** Agent 业务 ID（全局唯一，数字字符串形态） */
  AgentId?: string | null;
  /** Agent 名称 */
  AgentName?: string | null;
  /** Agent 描述；未填写时缺省 */
  Description?: string | null;
  /** 头像 URL；未设置时缺省 */
  AvatarUrl?: string | null;
  /** 创建时间，RFC3339 UTC 格式（如 2026-06-01T09:00:00Z） */
  CreatedTime?: string | null;
  /** 更新时间，RFC3339 UTC 格式（如 2026-09-10T15:20:00Z） */
  ModifiedTime?: string | null;
  /** Agent 级 A2A 开关。false 恒输出（未开启不等于字段缺失）；A2AEndpoint / A2AStatus 由本接口在 A2A 开启时直接下发 */
  A2AEnabled?: boolean | null;
  /** 历史会话总数（t_managed_agent_sessions 未软删计数，含全部状态）。注意与 DescribeAgent.ActiveSessionCount（活跃会话数）口径不同 */
  SessionCount?: number | null;
  /** 最新版本的模型标识，取 latest_version_id 指向版本的 model；Agent 尚无版本时缺省 */
  Model?: string | null;
  /** 最新版本 ID（latest_version_id 转字符串，19 位雪花数字形态）；Agent 尚无版本时缺省 */
  LatestVersionId?: string | null;
  /** 最新版本名（可能为 default / test-N / prod-N 任意类型）；Agent 尚无版本时缺省 */
  LatestVersionName?: string | null;
  /** 对外 A2A card 发现地址（Agent Card JSON 地址），仅 A2AEnabled=true 的行下发；未注册 / registry 读失败时缺省 */
  A2AEndpoint?: string | null;
  /** A2A 注册态：DRAFT / REGISTERED / DISABLED / NONE / UNKNOWN，仅 A2AEnabled=true 的行下发，与 DescribeAgent.A2AConfig.A2AStatus 同枚举；用于「开关已开但地址尚未生成」的空态文案 */
  A2AStatus?: string | null;
  /** 公网链接访问开关。false 恒输出（未开启不等于字段缺失） */
  PublicApiEnabled?: boolean | null;
  /** 公网访问地址，仅 PublicApiEnabled=true 的行下发。固定拼法 https://{AgentId}-{region}.{endpoint_suffix}，与 DescribeAgentPublicAccess.Url 同规则；endpoint_suffix 未配置时为空 */
  PublicApiUrl?: string | null;
  /** 创建人 UIN（建号时落库的 sub_account_uin；主账号自建时为主账号 uin）。注意语义为「实际操作建号的账号」 */
  CreatorUin?: string | null;
  /** 绑定的 OneID 企业账号 ID（数字字符串形态，如 1438693592234206274）；空=未绑定（缺省）。与 DescribeAgent.AgentInfo.AccountId 同源同语义；创建时可选传入，之后不可变 */
  AccountId?: string | null;
  /** 记忆开关。仅本企业自建的 Agent 下发，推送给本企业的 Agent 不下发；字段缺失 = 状态未知，不得当作关闭 */
  MemoryEnabled?: boolean | null;
}

/** Agent 版本列表项（原 AgentVersionSummary / AgentVersionBrief 合并，字段取并集） */
declare interface AgentVersionItem {
  /** 版本 ID（雪花算法生成的数字字符串，唯一标识） */
  VersionId?: string | null;
  /** 版本名称，形如 default / test-N / prod-N（N 为同类型版本的自增序号） */
  VersionName?: string | null;
  /** 版本类型（服务端按 VersionName 派生）：DEFAULT（默认版本，可编辑）/ TEST（测试版本，可编辑）/ PROD（生产版本，内容冻结） */
  VersionType?: string | null;
  /** 版本绑定的模型标识；未设置时缺省 */
  Model?: string | null;
  /** 版本运行时使用的沙箱模板业务 ID；空字符串表示使用默认沙箱 */
  SandboxTemplateId?: string | null;
  /** 版本状态：DRAFT（草稿）/ ENABLED（已启用）/ DISABLED（已停用） */
  Status?: string | null;
  /** 该版本累计承接的会话总数（历史累计值，只增不减） */
  SessionCount?: number | null;
  /** 创建时间，RFC3339 UTC 格式（如 2026-08-01T10:00:00Z） */
  CreatedTime?: string | null;
  /** 更新时间，RFC3339 UTC 格式（如 2026-08-10T15:30:00Z） */
  ModifiedTime?: string | null;
  /** 版本发布说明；未填写时不下发该字段 */
  Description?: string | null;
  /** 版本发布人标识 */
  Operator?: string | null;
}

/** 内置模型信息 */
declare interface BuiltinModel {
  /** 模型唯一标识 */
  ModelId?: string;
  /** 模型名称 */
  Name?: string | null;
  /** 供应商，如 TENCENT、OPENAI、ANTHROPIC、DEEPSEEK 等 */
  Vendor?: string | null;
  /** 最大输出 Token 数 */
  MaxOutputTokens?: number | null;
  /** 最大输入 Token 数 */
  MaxInputTokens?: number | null;
  /** 是否支持函数调用（Tool Call） */
  SupportsToolCall?: boolean | null;
  /** 是否支持视觉（图片输入） */
  SupportsImages?: boolean | null;
  /** 模型是否支持思考。仅用于展示；能否配置思考强度以 ThinkingLevels 和 CanDisableThinking 为准 */
  SupportsThinking?: boolean | null;
  /** 可选的思考强度，取值：MINIMAL、LOW、MEDIUM、HIGH、XHIGH、MAX，数组顺序即展示顺序。不包含「关闭」，空数组表示不支持调整强度。在 Agent 版本 Manifest 中配置 thinking.level 时使用对应的小写值 */
  ThinkingLevels?: string[] | null;
  /** 模型默认的思考强度，取值同 ThinkingLevels；空字符串表示未声明。Agent 版本 Manifest 未配置 thinking 时按模型默认档位运行 */
  DefaultThinkingLevel?: string | null;
  /** 是否支持关闭思考。为 true 时，可在 Agent 版本 Manifest 中配置 thinking.level 为 disabled */
  CanDisableThinking?: boolean | null;
  /** 模型中文描述 */
  DescriptionZh?: string | null;
  /** 模型英文描述 */
  DescriptionEn?: string | null;
  /** 模型标签列表 */
  Tags?: string[] | null;
  /** 支持的客户端列表 */
  Clients?: string[] | null;
  /** 服务接入地址 */
  ServiceEndpoint?: string | null;
  /** 状态：ENABLED（已启用）/ DISABLED（已停用） */
  Status?: string | null;
  /** 本企业内绑定该模型的 Agent 数（过滤软删除 Agent/版本与调试 Agent） */
  AgentCount?: number | null;
}

/** 能力介绍的内容块，按 Type 取用对应字段：text 用 Text；image 用 URL/Alt；video 用 URL/Poster/Alt/DurationSeconds */
declare interface CapabilityBlock {
  /** 块类型：text / image / video，其他取值拒绝 */
  Type: string;
  /** 文字块正文；Type=text 时必填，最多 2000 字符，不得携带 URL/Poster */
  Text?: string;
  /** Url */
  Url?: string;
  /** 图片替代文本 / 视频标题，最多 120 字符 */
  Alt?: string;
  /** 视频封面；Type=video 时 URL 与 Poster 至少一个，只有 Poster 表示仅封面预览 */
  Poster?: string;
  /** 视频时长（秒），仅展示用，0 表示未知，不能为负 */
  DurationSeconds?: number;
}

/** Agent 的能力介绍，有序块数组；未配置时不返回该字段，客户端回退 Agent 的 Description */
declare interface CapabilityIntro {
  /** 有序内容块，顺序即展示顺序；最多 8 块，图片块 ≤6，视频块 ≤1，序列化后不超过 32 KB */
  Blocks?: CapabilityBlock[];
}

/** 聊天接入点。EndpointType 现在就引入枚举：当前仅返回一个 PUBLIC 元素，将来新增私网端点与 VPC 属性为纯增量。 */
declare interface ChatEndpoint {
  /** 接入点类型：PUBLIC（公网）/ PRIVATE（私网，预留） */
  EndpointType?: string | null;
  /** 接入点地址 */
  Url?: string | null;
}

/** 连接器详情（主表 + 最新版本展开）。 */
declare interface ConnectorInfo {
  /** 连接器 ID */
  ConnectorId?: string;
  /** 连接器短标识（终身不变，跨版本稳定） */
  ConnectorSlug?: string;
  /** 版本级连接器密钥 */
  ConnectorKey?: string;
  /** 连接器名称 */
  Name?: string;
  /** 连接器描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 连接器来源：ENTERPRISE_AGENT / ASSISTANT */
  Source?: string;
  /** 归属企业 ID */
  EnterpriseId?: string;
  /** 连接器类型：MCP_SERVER / A2A / API_SERVICE / CUSTOM */
  Type?: string;
  /** 上游服务地址 */
  ServiceUrl?: string;
  /** 授权方式列表：NONE / ONEID / OAUTH2_IDP / API_KEY / DYNAMIC_API_KEY。DYNAMIC_API_KEY 表示按每轮请求提供的动态字段，通过 HeaderMappings 注入出站 HTTP Header。 */
  AuthModes?: string[];
  /** 最新版本号 */
  LatestVersionNo?: number;
  /** 连接器状态：ACTIVE / DISABLED */
  Status?: string;
  /** 创建人 ID */
  CreatorId?: string;
  /** 创建时间（ISO8601，UTC） */
  CreatedTime?: string;
  /** 最后修改时间（ISO8601，UTC） */
  ModifiedTime?: string;
  /** VPC 网络配置 ID。为空表示该连接器通过公网访问 ServiceUrl。仅绑定 VPC 网络配置时本字段有值。 */
  VpcConfigId?: string;
  /** 展示名：console 老连接器目录（DescribeConsoleConnectorList）下发，取 registry data.display_name，老数据缺失时回落 Name；云上目录无独立展示名，省略不返回。Name 是存储名/选型回写键（含 scope 前缀），不承担展示职责。 */
  DisplayName?: string | null;
}

/** 连接器引用入参 */
declare interface ConnectorRefInput {
  /** connector 主表 ID（雪花 ID 数字串） */
  ConnectorId?: string;
}

/** 投递目标 */
declare interface DeliveryTarget {
  /** 投递类型：BOT_CHANNEL（IM 渠道投递）或 WEBHOOK（自定义回调） */
  Type?: string | null;
  /** 是否启用此投递目标 */
  Enabled?: boolean | null;
  /** 投递配置，按 Type 不同 */
  Options?: TargetOptions | null;
}

/** 全局专家计数 */
declare interface ExpertCounts {
  /** 内置专家数 */
  Builtin?: number | null;
  /** 自建专家数 */
  Custom?: number | null;
  /** 总数 */
  Total?: number | null;
}

/** 专家列表/详情项 */
declare interface ExpertItem {
  /** 专家来源：builtin、custom */
  Source?: string;
  /** 展示名 */
  DisplayName?: string;
  /** 描述 */
  Description?: string;
  /** 图标 URL */
  Icon?: string;
  /** 是否启用 */
  Enabled?: boolean;
  /** 下载 URL */
  DownloadUrl?: string;
  /** 更新时间 */
  ModifiedTime?: string;
  /** 启停状态：enabled、disabled */
  Status?: string;
  /** 专家标识 */
  ExpertId?: string | null;
  /** 当前生效版本号 */
  ExpertVersion?: string | null;
}

/** 外部 Agent 列表/详情项 */
declare interface ExternalAgentInfo {
  /** 外部 A2A agent ID */
  A2AAgentId?: string | null;
  /** 外部 Agent 名称 */
  Name?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 外部 A2A Server URL */
  Endpoint?: string | null;
  /** 绑定记录 ID（已绑定时返回） */
  BindingId?: string | null;
  /** 是否已绑定到当前 Agent */
  Bound?: boolean | null;
  /** 头像地址（取自 provider card 的 iconUrl） */
  IconUrl?: string | null;
  /** 外部 agent card 声明的版本号 */
  A2AVersion?: string | null;
  /** 子 Agent 的最新版本名，返回版本存储名（default / test-N / prod-N），非 V1/V2 展示名。取值规则：有正式版本（prod）时取最新 prod，否则取最新 test，再否则取 default。仅企业 Agent 来源返回（其 A2AVersion 恒为 default）；其他来源或查询失败时不返回。注意：不代表 A2A 调用时实际执行的版本 */
  LatestVersionName?: string | null;
  /** A2A card skills 集合 */
  A2ASkillSet?: A2ASkillItem[] | null;
}

/** 云 API 通用过滤结构。多个 Filter 之间为 AND 关系；同一 Filter 内多个 Values 为 OR 关系。 */
declare interface Filter {
  /** 过滤属性名 */
  Name?: string | null;
  /** 过滤值列表（同一 Filter 内多个值为 OR 关系） */
  Values?: string[] | null;
  /** 是否精确匹配，默认 false（模糊匹配） */
  ExactMatch?: boolean | null;
}

/** 自定义请求头键值对 */
declare interface Header {
  /** 请求头名称 */
  Key?: string | null;
  /** 请求头值 */
  Value?: string | null;
}

/** 记忆接口里的用户标识 */
declare interface MemberRef {
  /** 用户 ID：云上为子账号 Uin，云下为 WB 用户 ID */
  UserId?: string | null;
  /** 用户 ID 类型：TENCENTCLOUD（云上子账号 Uin）/ UID（云下 WB 用户 ID） */
  UserIdType?: string | null;
  /** 展示名。仅云下 REST 返回（创建操作时快照）；云上不返回，由前端按用户 ID 反查 */
  DisplayName?: string | null;
}

/** 对一个冲突组的选择 */
declare interface MemoryConflictDecision {
  /** 冲突组 ID */
  ConflictGroupId?: string | null;
  /** 选择：SIDE_N（N 为正整数），或 REJECT（整组驳回，不发布任何一方） */
  Candidate?: string | null;
}

/** 一次对话修改的状态 */
declare interface MemoryEditStatus {
  /** 对话修改状态：QUEUED（排队）/ RUNNING（处理中）/ SUCCEEDED（完成）/ NO_CHANGE（无需修改，合法结果而非失败）/ FAILED（失败）/ NEEDS_REVIEW（待核对） */
  Status?: string | null;
  /** 失败原因，仅 FAILED / NEEDS_REVIEW 返回：DREAM_UNAVAILABLE / RATE_LIMITED / TASK_FAILED / RECEIPT_EXPIRED / SUBMIT_INTERRUPTED */
  FailureReason?: string | null;
  /** 写入的条目数，仅 SUCCEEDED / NO_CHANGE 返回；0 是合法值（字段缺失与 0 含义不同） */
  EntriesWritten?: number | null;
  /** 指令的前 100 个字符 */
  InstructionDigest?: string | null;
  /** 操作人 */
  Operator?: MemberRef | null;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string | null;
  /** 结束时间（RFC3339，UTC），未结束不返回 */
  FinishedTime?: string | null;
}

/** 一轮进化的概要 */
declare interface MemoryEvolution {
  /** 进化记录 ID */
  EvolutionId?: string | null;
  /** 整体状态：GENERATING（生成中）/ PENDING_REVIEW（待审）/ SUBMITTING（提交中）/ SUCCEEDED（成功）/ REJECTED（已驳回）/ FAILED（失败）/ EXPIRED（已过期） */
  Status?: string | null;
  /** 审核状态：PENDING（待审核）/ APPROVED（已通过）/ PARTIALLY_APPROVED（部分通过）/ REJECTED（已驳回）/ INVALID（已失效）。由 Status 与审批记录派生，不适用时不返回 */
  ReviewStatus?: string | null;
  /** 生效状态：APPLYING（生效中）/ EFFECTIVE（已生效）/ PARTIALLY_EFFECTIVE（部分生效，暂无数据来源，现阶段不会出现）/ FAILED（生效失败）。不适用时不返回；调用方对未知取值需兜底 */
  EffectStatus?: string | null;
  /** 这一轮的变更总数 */
  ChangeCount?: number | null;
  /** 被单条驳回（本轮不发布）的变更数 */
  RejectedChangeCount?: number | null;
  /** 还没选边的冲突组数（被单条驳回的变更不计）。大于 0 时不能批准 */
  UnconfirmedConflictGroupCount?: number | null;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string | null;
  /** 到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时 */
  ExpiredTime?: string | null;
}

/** 一条待审变更 */
declare interface MemoryEvolutionChange {
  /** 变更 ID，使用 kinfra 返回的 ID，只在所属进化记录下有效 */
  ChangeId?: string | null;
  /** 变更操作：ADD / UPDATE / DELETE。UPDATE / DELETE 暂无目标条目 ID 与修改前正文 */
  Operation?: string | null;
  /** 领域标识（平台 kebab-case 标识，中文展示名的映射待定） */
  Domain?: string | null;
  /** 主题标识（平台 kebab-case 标识） */
  Topic?: string | null;
  /** 标题 */
  Title?: string | null;
  /** 正文 */
  Body?: string | null;
  /** 变更理由 */
  Rationale?: string | null;
  /** 支持这条变更的人数 */
  SupportCount?: number | null;
  /** true 表示本条在本轮不发布 */
  Rejected?: boolean | null;
  /** 驳回原因，Rejected 为 true 时有值 */
  RejectReason?: string | null;
  /** 脱敏来源 */
  SourceSet?: MemoryEvolutionSource[] | null;
  /** 冲突组；一条变更可以有多个 */
  ConflictGroupSet?: MemoryEvolutionConflict[] | null;
}

/** 一个冲突组 */
declare interface MemoryEvolutionConflict {
  /** 冲突组 ID，只在所属进化记录下有效 */
  ConflictGroupId?: string | null;
  /** 冲突点 */
  Point?: string | null;
  /** 冲突的各方 */
  SideSet?: MemoryEvolutionSide[] | null;
  /** 默认候选：SIDE_N 或 REJECT */
  DefaultCandidate?: string | null;
  /** 已选候选：SIDE_N，或 REJECT（整组驳回，不发布任何一方）；空串表示还没选 */
  ChosenCandidate?: string | null;
  /** 是否已确认。批准前所有未被驳回的变更下的冲突组都必须已确认 */
  Confirmed?: boolean | null;
}

/** 一次审批的历史记录 */
declare interface MemoryEvolutionReview {
  /** 审批 ID */
  ReviewId?: string | null;
  /** 审批决定：APPROVE / REJECT */
  Decision?: string | null;
  /** 审批理由 */
  Reason?: string | null;
  /** 审批人 */
  Reviewer?: MemberRef | null;
  /** 这次审批的最终结果：SUCCEEDED / REJECTED / FAILED / NEEDS_REVIEW；跟踪中为空串 */
  Result?: string | null;
  /** 审批时间（RFC3339，UTC） */
  CreatedTime?: string | null;
}

/** 冲突的一方 */
declare interface MemoryEvolutionSide {
  /** 候选值：SIDE_1 / SIDE_2 / … */
  Candidate?: string | null;
  /** 这一方的陈述 */
  Statement?: string | null;
  /** 支持这一方的人数 */
  SupportCount?: number | null;
}

/** 变更的脱敏来源。不返回来源 Space（能反查到具体用户） */
declare interface MemoryEvolutionSource {
  /** 来源的领域标识（脱敏） */
  Domain?: string | null;
  /** 来源的主题标识（脱敏） */
  Topic?: string | null;
}

/** 跨 Agent 待办里的一轮进化：MemoryEvolution 的字段加上所属 Agent 与版本 */
declare interface MemoryEvolutionTodo {
  /** 进化记录 ID */
  EvolutionId?: string | null;
  /** 整体状态：GENERATING（生成中）/ PENDING_REVIEW（待审）/ SUBMITTING（提交中）/ SUCCEEDED（成功）/ REJECTED（已驳回）/ FAILED（失败）/ EXPIRED（已过期） */
  Status?: string | null;
  /** 审核状态：PENDING（待审核）/ APPROVED（已通过）/ PARTIALLY_APPROVED（部分通过）/ REJECTED（已驳回）/ INVALID（已失效）。由 Status 与审批记录派生，不适用时不返回 */
  ReviewStatus?: string | null;
  /** 生效状态：APPLYING（生效中）/ EFFECTIVE（已生效）/ PARTIALLY_EFFECTIVE（部分生效，暂无数据来源，现阶段不会出现）/ FAILED（生效失败）。不适用时不返回；调用方对未知取值需兜底 */
  EffectStatus?: string | null;
  /** 这一轮的变更总数 */
  ChangeCount?: number | null;
  /** 被单条驳回（本轮不发布）的变更数 */
  RejectedChangeCount?: number | null;
  /** 还没选边的冲突组数（被单条驳回的变更不计）。大于 0 时不能批准 */
  UnconfirmedConflictGroupCount?: number | null;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string | null;
  /** 到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时 */
  ExpiredTime?: string | null;
  /** Agent 业务 ID */
  AgentId?: string | null;
  /** Agent 名称 */
  AgentName?: string | null;
  /** Agent 版本 ID（十进制字符串） */
  VersionId?: string | null;
  /** 版本名称，如 prod-3 */
  VersionName?: string | null;
}

/** 一次导入的状态 */
declare interface MemoryImportStatus {
  /** 导入 ID */
  ImportId?: string | null;
  /** 导入状态：RUNNING（处理中）/ SUCCEEDED（全部成功）/ PARTIAL_FAILED（部分段失败或未提交）/ FAILED（全部失败）/ NEEDS_REVIEW（待核对）。进入终态时概览已刷新（刷新重试用尽的情况除外） */
  Status?: string | null;
  /** 切分后的总段数 */
  SegmentCount?: number | null;
  /** 已提交给平台的段数；小于 SegmentCount 说明提交中途失败 */
  SubmittedCount?: number | null;
  /** 平台处理成功的段数。不等于写入的条目数 */
  SucceededCount?: number | null;
  /** 平台处理失败的段数 */
  FailedCount?: number | null;
  /** 操作人 */
  Operator?: MemberRef | null;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string | null;
  /** 结束时间（RFC3339，UTC），未结束不返回 */
  FinishedTime?: string | null;
}

/** 一级记忆（Agent 级或个人级）的概览与最近一次修改 / 导入 */
declare interface MemoryScopeSummary {
  /** 调用者是否可见该级记忆。Agent 级仅创建人与管理员可见，其他人为 false 且不含任何内容 */
  Visible?: boolean | null;
  /** 平台已保存的概览，空串表示尚未生成或还没有记忆。只读已保存的，不触发重新生成，可能落后于最新写入 */
  Summary?: string | null;
  /** 概览的生成时间（RFC3339，UTC）；没有概览时不返回 */
  GeneratedTime?: string | null;
  /** 为 true 表示读取概览失败（平台暂时不可用），应提示稍后重试，不能当作“尚无概览”；最近一次修改 / 导入来自本地记录，不受影响 */
  SummaryUnavailable?: boolean | null;
  /** 最近一次对话修改；没修改过不返回 */
  LatestEdit?: MemoryEditStatus | null;
  /** 最近一次导入；没导入过不返回 */
  LatestImport?: MemoryImportStatus | null;
}

/** 消息事件 */
declare interface MessageEvent {
  /** 序号 */
  Sequence?: number | null;
  /** 类型 USER/TOOL/ASSISTANT */
  EventType?: string | null;
  /** 发生时间 ISO8601 */
  OccurredAt?: string | null;
  /** 消息内容 */
  Message?: MessageEventMessage | null;
  /** 工具调用 */
  ToolCall?: MessageEventToolCall | null;
}

/** 消息中的文本片段或附件引用，按顺序组成用户可见内容。 */
declare interface MessageEventContentBlock {
  /** 内容块类型，用于区分文本和附件。枚举值：TEXT： 文本内容块，使用 Text 字段。ATTACHMENT： 附件内容块，使用 ArtifactId 和 FileName 字段。 */
  Type?: string;
  /** 文本内容块的文本；Type 为 TEXT 时用于按顺序展示用户输入。 */
  Text?: string;
  /** 附件对应的会话物料 ID，Type 为 ATTACHMENT 时用于识别附件并获取下载链接。 */
  ArtifactId?: string;
  /** 附件展示文件名，Type 为 ATTACHMENT 时可用于展示文件控件。 */
  FileName?: string;
}

/** 消息内容 */
declare interface MessageEventMessage {
  /** 文本内容 */
  Content?: string | null;
  /** Token用量 */
  TokenUsage?: TokenUsage | null;
  /** 用户消息的有序内容块列表，包含文本和附件。按顺序渲染各内容块；Type 为 TEXT 时显示 Text，为 ATTACHMENT 时可根据 FileName 和 ArtifactId 显示附件控件。有内容块时避免重复渲染 Content；内容块缺省时回退显示 Content。旧消息只有文件名时不能从文本推断附件 ID。 */
  ContentBlockSet?: MessageEventContentBlock[];
}

/** 工具调用 */
declare interface MessageEventToolCall {
  /** 调用ID */
  ToolCallId?: string | null;
  /** 工具名 */
  ToolName?: string | null;
  /** 状态 PENDING/IN_PROGRESS/SUCCEEDED/FAILED */
  Status?: string | null;
  /** 工具调用Input（已递归脱敏，JSON 字符串） */
  Input?: string | null;
  /** 工具调用Output（已递归脱敏，JSON 字符串） */
  Output?: string | null;
  /** 结束时间 */
  EndedAt?: string | null;
  /** 耗时毫秒 */
  DurationMs?: number | null;
  /** 调用开始时间（RFC3339 格式） */
  StartedAt?: string | null;
  /** 本次调用对应的业务专家 ID。 */
  ExpertId?: string;
  /** 本次调用对应的专家名称。 */
  ExpertName?: string;
  /** 执行时解析到的专家资源版本。 */
  ExpertVersion?: string;
  /** CBC 子代理执行实例 ID，可用于查询该次专家调用的消息事件。 */
  SubAgentId?: string;
  /** CBC 子代理定义名称。 */
  SubAgentName?: string;
  /** 父会话中触发本次子代理执行的工具调用 ID。 */
  ParentToolCallId?: string;
}

/** 路由项 */
declare interface RoutingItem {
  /** 版本 ID */
  VersionId?: string | null;
  /** 权重，(0, 1] 之间的浮点百分比 */
  Weight?: number | null;
}

/** 定时任务执行聚合统计 */
declare interface ScheduledTaskLogStats {
  /** 总执行次数 */
  TotalCount?: number | null;
  /** 成功次数 */
  SuccessCount?: number | null;
  /** 失败次数 */
  FailedCount?: number | null;
  /** 平均执行时长（毫秒） */
  AvgDurationMs?: number | null;
}

/** 定时任务执行日志列表项 */
declare interface ScheduledTaskLogSummary {
  /** 执行日志 ID */
  LogId?: string | null;
  /** 任务唯一标识 */
  TaskKey?: string | null;
  /** 触发类型：MANUAL（手动）/ CRON（定时） */
  TriggerType?: string | null;
  /** 执行状态 */
  Status?: string | null;
  /** 开始时间 */
  StartTime?: string | null;
  /** 结束时间 */
  EndTime?: string | null;
  /** 执行时长（毫秒） */
  DurationMs?: number | null;
  /** 投递状态 */
  DeliveryStatus?: string | null;
  /** 关联会话 ID */
  SessionId?: string | null;
  /** 失败原因 */
  ErrorMessage?: string | null;
  /** 会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀 */
  SessionName?: string | null;
  /** 执行结果预览（前 50 字符），仅用于列表页展示；完整结果请调用 DescribeScheduledTaskLog */
  Result?: string | null;
  /** 日志所属任务的创建者（内部用户 UUID，与过滤条件 UserId 同源） */
  Creator?: string | null;
}

/** 定时任务列表项 */
declare interface ScheduledTaskSummary {
  /** 任务 ID */
  TaskId?: string | null;
  /** 任务唯一标识 */
  TaskKey?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 关联 Agent ID */
  AgentId?: string | null;
  /** Cron 表达式 */
  CronExpr?: string | null;
  /** 任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用） */
  Status?: string | null;
  /** 最近执行时间 */
  LastRunTime?: string | null;
  /** 下次执行时间 */
  NextRunTime?: string | null;
  /** 创建时间 */
  CreatedTime?: string | null;
  /** 任务 Agent 配置（Prompt/Model/AgentId） */
  AgentConfig?: AgentConfig | null;
  /** 任务描述，与 DescribeScheduledTask 详情同源；有描述返回原文，无描述返回空字符串并保留该键，最长 2000 字符 */
  Description?: string | null;
  /** 调度类型：CRON（周期）/ ONCE（单次） */
  FrequencyType?: string | null;
  /** 人类可读的调度描述，按请求语言本地化（如 每天 09:00 / Daily at 09:00） */
  ScheduleDesc?: string | null;
  /** 任务创建者（内部用户 UUID，与过滤条件 UserId 同源） */
  Creator?: string | null;
}

/** 会话物料结构 */
declare interface SessionArtifactDetail {
  /** 物料ID */
  ArtifactId?: string;
  /** 会话ID */
  SessionId?: string;
  /** AgentID */
  AgentId?: string;
  /** 文件名 */
  FileName?: string;
  /** 文件沙箱内路径 */
  FilePath?: string;
  /** 文件字节数 */
  FileSizeBytes?: number;
  /** 文件摘要值(Sha256) */
  FileSha256?: string;
  /** 物料状态枚举值：PENDING： 处理中READY： 准备完毕FAILED： 失败 */
  Status?: string;
  /** 创建时间参数格式：RFC3339 UTC */
  CreatedTime?: string;
  /** 更新时间参数格式：RFC3339 UTC */
  UploadedTime?: string;
  /** 过期时间参数格式：RFC3339 UTC */
  ExpiredTime?: string;
}

/** 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs；只叠加到当前会话，不改 Agent 发布版本、不影响其他会话。 */
declare interface SessionConfig {
  /** 会话级 Skill 声明集合；不传=不动 */
  Skills?: SessionConfigSkillSet | null;
  /** 会话级专家声明集合；不传=不动 */
  Experts?: SessionConfigExpertSet | null;
  /** 会话级 MCP 声明集合（connectorId 简写或自定义 mcpJson）；不传=不动 */
  Mcp?: SessionConfigMCPSet | null;
  /** 会话级系统提示词调整；不传=不动 */
  SystemPrompt?: SessionConfigSystemPrompt | null;
  /** 会话级临时模型覆盖（单值，只有覆盖语义）；空串=不动 */
  Model?: string | null;
  /** 会话级环境变量集合；不传=不动 */
  Envs?: SessionConfigEnvSet | null;
}

/** 一条会话级环境变量 */
declare interface SessionConfigEnv {
  /** 环境变量名 */
  Key?: string | null;
  /** 环境变量值 */
  Value?: string | null;
}

/** 会话级环境变量集合 */
declare interface SessionConfigEnvSet {
  /** append（默认）| override；env 仅同 key 覆盖 */
  Mode?: string | null;
  /** 环境变量条目列表；缺省=不动，[]=按 mode 执行 */
  Items?: SessionConfigEnv[] | null;
}

/** 一条会话级专家声明 */
declare interface SessionConfigExpert {
  /** 专家标识（必填） */
  Id?: string | null;
  /** 专家来源：market（市场/内置）| custom（本企业自建），空=market */
  Source?: string | null;
}

/** 会话级专家声明集合 */
declare interface SessionConfigExpertSet {
  /** append（默认）追加 | override 覆盖 */
  Mode?: string | null;
  /** 专家条目列表；缺省=不动，[]=按 mode 执行 */
  Items?: SessionConfigExpert[] | null;
}

/** 一条会话级 MCP 声明，connectorId 与 name+mcpJson 二选一 */
declare interface SessionConfigMCP {
  /** 连接器 id（简写形态必填，与 mcpJson 互斥） */
  ConnectorId?: string | null;
  /** 条目名（自定义形态必填） */
  Name?: string | null;
  /** 自定义 MCP 配置原文（对象形态，≤64KB，{"mcpServers":{...}}） */
  McpJson?: SessionConfigMCPJson | null;
}

/** 自定义 MCP 配置原文（JSON 对象，仅允许 mcpServers，形如 {"mcpServers":{...}}） */
declare interface SessionConfigMCPJson {
  /** mcpServers 映射（JSON Map：key 为 server 名，value 为 {type,url,headers} 对象） */
  McpServers?: string | null;
}

/** 会话级 MCP 声明集合 */
declare interface SessionConfigMCPSet {
  /** append（默认）追加 | override 覆盖 */
  Mode?: string | null;
  /** MCP 条目列表；缺省=不动，[]=按 mode 执行 */
  Items?: SessionConfigMCP[] | null;
}

/** 一条会话级 Skill 声明 */
declare interface SessionConfigSkill {
  /** 资源来源：builtin（平台内置/市场）| custom（本企业自建） */
  Type?: string | null;
  /** 资源标识（必填） */
  Id?: string | null;
  /** 期望版本（可选，空=最新可用） */
  Version?: string | null;
  /** 授权方企业 ID（仅 authorized 使用，本期保留字段） */
  AuthEnterpriseId?: string | null;
}

/** 会话级 Skill 声明集合 */
declare interface SessionConfigSkillSet {
  /** append（默认）追加 | override 覆盖 */
  Mode?: string | null;
  /** Skill 条目列表；缺省=不动，[]=按 mode 执行 */
  Items?: SessionConfigSkill[] | null;
}

/** 会话级系统提示词调整 */
declare interface SessionConfigSystemPrompt {
  /** append（默认，拼在基础 SP 之后）| replace（整体替换基础 SP） */
  Mode?: string | null;
  /** 追加或替换的内容 */
  Content?: string | null;
}

/** 会话列表项 */
declare interface SessionItem {
  /** 会话 ID */
  SessionId?: string | null;
  /** 会话名称（AI 生成标题或用户改名；缺失时为空） */
  SessionName?: string | null;
  /** Agent 业务 ID */
  AgentId?: string | null;
  /** Agent 名称 */
  AgentName?: string | null;
  /** 会话使用的版本名称（与 VersionId 区分：此为版本名，非 ID；原 AgentVersion） */
  VersionName?: string | null;
  /** 会话使用的 Agent 版本 ID */
  VersionId?: string | null;
  /** 会话状态 */
  Status?: string | null;
  /** 创建者 Uin */
  Creator?: string | null;
  /** 会话来源 */
  Source?: string | null;
  /** 创建时间（RFC3339） */
  CreatedTime?: string | null;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string | null;
}

/** 全局技能计数 */
declare interface SkillCounts {
  /** 内置技能数 */
  Builtin?: number | null;
  /** 自建技能数 */
  Custom?: number | null;
  /** 总数 */
  Total?: number | null;
}

/** Skill 列表项（按列表页展示裁剪：名称/版本/描述/状态/操作五列 + 编排所需的 Source 与 DownloadUrl） */
declare interface SkillItem {
  /** 技能来源：builtin、custom */
  Source?: string;
  /** slug（仅 custom 返回） */
  Name?: string;
  /** 展示名 */
  DisplayName?: string;
  /** 描述 */
  Description?: string;
  /** 图标 URL */
  Icon?: string;
  /** 是否启用 */
  Enabled?: boolean;
  /** 下载 URL */
  DownloadUrl?: string;
  /** 技能标识 */
  SkillId?: string;
  /** 当前生效版本号 */
  SkillVersion?: string | null;
  /** 创建时间参数格式：YYYY-mm-dd HH:mm:ss */
  CreateTime?: string;
  /** 更新时间参数格式：YYYY-mm-dd HH:mm:ss */
  UpdateTime?: string;
  /** 启停状态：enabled、disabled */
  Status?: string;
  /** 扫描状态枚举值：CHECKING： 检查中INVALID： 失效READY： 已准备 */
  ScanStatus?: string;
}

/** 投递目标配置，按 Type 选用不同字段组 */
declare interface TargetOptions {
  /** 渠道类型（BOT_CHANNEL 必填）：FEISHU / DINGTALK / QQ / WECOM_NEW / WECOM_AIBOT / WECHAT_KF */
  ChannelType?: string | null;
  /** 渠道标识（BOT_CHANNEL 必填）：飞书 appId / 钉钉 appKey / QQ appId / 企微 corpId:agentId */
  ChannelId?: string | null;
  /** 回调 URL（WEBHOOK 必填）：仅允许 http/https，禁止内网地址（SSRF 防护） */
  Url?: string | null;
  /** 自定义请求头列表，与默认 Content-Type: application/json 合并 */
  Headers?: Header[] | null;
  /** HMAC-SHA256 签名密钥（WEBHOOK 可选） */
  Secret?: string | null;
  /** 接收目标 ID 集合（群 ID / 用户 ID / 频道 ID），BOT_CHANNEL 模式必填，至少一个 */
  RecipientIdSet?: string[] | null;
}

/** Token用量 */
declare interface TokenUsage {
  /** 输入Token */
  InputTokens?: number | null;
  /** 输出Token */
  OutputTokens?: number | null;
  /** 总Token */
  TotalTokens?: number | null;
  /** 统计口径 */
  Scope?: string | null;
}

/** 直传 PUT 需要原样携带的请求头 */
declare interface UploadHeader {
  /** 请求头名称 */
  Name?: string | null;
  /** 请求头取值 */
  Value?: string | null;
}

declare interface BindExternalAgentRequest {
  /** TMA managed agent 业务 ID（CloudAgentID） */
  AgentId: string;
  /** 已注册的外部 A2A agent ID */
  A2AAgentId: string;
  /** 版本 ID */
  VersionId?: string;
}

declare interface BindExternalAgentResponse {
  /** 操作结果状态（大写枚举）：BOUND=已绑定 / UNBOUND=已解绑 */
  Status?: string | null;
  /** 绑定记录 ID（自增 ID 字符串） */
  BindingId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentMemoryEditRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 记忆作用域：AGENT（该版本的共享记忆，仅创建人与管理员）/ USER（调用者本人的个人记忆） */
  Scope: string;
  /** 自然语言指令。去除首尾空白后不能为空，且不超过 2000 个 Unicode 字符（按码点计） */
  Instruction: string;
  /** 防重复点击令牌，最长 64 个字符。同一 Space 同一令牌只生成一条修改，之后返回首次的结果。可空 */
  ClientToken?: string;
}

declare interface CreateAgentMemoryEditResponse {
  /** 回显 */
  Scope?: string;
  /** 受理状态：通常 QUEUED；Scope=USER 且本人尚无记忆时为 NO_CHANGE；提交平台失败为 FAILED */
  Status?: string;
  /** Status=FAILED 时的失败原因 */
  FailureReason?: string;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentMemoryEvolutionReviewRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回） */
  EvolutionId: string;
  /** 审批决定：APPROVE（发布所有未驳回的变更）/ REJECT（整轮驳回） */
  Decision: string;
  /** 审批理由，最长 512 个字符，可空 */
  Reason?: string;
  /** 防重复点击令牌，最长 64 个字符。同一轮同一令牌只产生一次审批，之后返回首次的结果（可能已是终态）。可空 */
  ClientToken?: string;
}

declare interface CreateAgentMemoryEvolutionReviewResponse {
  /** 进化记录 ID */
  EvolutionId?: string;
  /** 审批 ID */
  ReviewId?: string;
  /** 审批状态：受理时恒为 SUBMITTING（整轮驳回也一样，后台首次跟踪后变为 REJECTED）；命中 ClientToken 时是首次审批当前的状态，可能已是终态 */
  Status?: string;
  /** 发布的变更数，取自 kinfra 审批响应；响应没拿到时用最近一次拉全后的计数 */
  AcceptedChangeCount?: number;
  /** 未发布（被单条驳回）的变更数 */
  RejectedChangeCount?: number;
  /** 审批人 */
  Reviewer?: MemberRef;
  /** 审批时间（RFC3339，UTC） */
  CreatedTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentMemoryImportRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 记忆作用域：AGENT / USER */
  Scope: string;
  /** 纯文本或 Markdown，最多 100000 个 Unicode 字符（按码点计），切分后最多 50 段。文件导入由前端读取 txt / md 内容后放入此字段 */
  Content: string;
  /** 防重复点击令牌，最长 64 个字符。相同令牌返回首次导入的结果。可空 */
  ClientToken?: string;
}

declare interface CreateAgentMemoryImportResponse {
  /** 导入 ID */
  ImportId?: string;
  /** 回显 */
  Scope?: string;
  /** 受理状态：全部段已提交为 RUNNING；只提交了一部分为 PARTIAL_FAILED；一段都没提交上为 FAILED */
  Status?: string;
  /** 切分后的总段数 */
  SegmentCount?: number;
  /** 已提交给平台的段数 */
  SubmittedCount?: number;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentRequest {
  /** Agent 名称 */
  AgentName: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 模型标识 */
  Model?: string;
  /** Manifest v2.0 原文（JSON 字符串），作为 default 版本初始内容。ConnectorSet 非空时 Manifest 不可为空，否则返回 InvalidParameter */
  Manifest?: string;
  /** 该 Agent 最终绑定的连接器集合（全量覆盖语义）：缺省 = 不绑定连接器；非空 = 物化为 manifest v2 mcp_servers 网关条目。ConnectorSet 非空时 Manifest 不可为空，否则返回 InvalidParameter */
  ConnectorSet?: ConnectorRefInput[];
  /** 绑定的 OneID 企业账号 ID。非空时必须是当前主账号已在企业授权表（t_managed_agent_enterprise_authorization）中授权的租户，否则返回 UnauthorizedOperation.AccountNotAuthorized。绑定后不可修改。TrimSpace 后长度 1~64 字符 */
  AccountId?: string;
  /** 记忆开关 */
  MemoryEnabled?: boolean;
  /** 能力介绍（Agent 级属性，不跟版本）。结构为有序块数组 {Blocks:[...]}；缺省 / null / Blocks 为空数组 = 未配置，读侧回退 Description。最多 8 块、图片块 ≤6、视频块 ≤1、序列化后 ≤32 KB；图片/视频地址必须是 DescribeUploadCredential（Kind=PUBLIC）返回的 PublicUrl 前缀下的 http(s) 地址，否则返回 InvalidParameter.CapabilityIntro */
  CapabilityIntro?: CapabilityIntro;
}

declare interface CreateAgentResponse {
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 是否调试 Agent */
  IsDebug?: boolean;
  /** 创建时间（RFC3339） */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失） */
  RoutingSet?: RoutingItem[];
  /** A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构） */
  A2AConfig?: A2AConfig;
  /** 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值 */
  AccountId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentSessionRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 指定版本 ID（可选）。非空且合法时固定使用该版本，跳过 routing_config 权重挑选；指定版本需归属同一 Agent 且未被废弃 */
  VersionId?: string;
  /** 会话创建来源，仅用于监控统计，不参与鉴权。page 表示页面端，adk 表示 ADK/API；不传或无法识别时统计为 unknown。 */
  MetricEntry?: string;
  /** 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs；只叠加到当前会话，不改 Agent 发布版本、不影响其他会话。 */
  SessionConfig?: SessionConfig;
}

declare interface CreateAgentSessionResponse {
  /** 会话 ID */
  SessionId?: string;
  /** 可用的聊天接入点列表（当前仅含一个 PUBLIC 公网接入点；空数组 = 无可用接入点） */
  EndpointSet?: ChatEndpoint[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentVersionFromSourceRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 源版本 ID，同 Agent 下未 DISABLED 的任意版本 */
  SourceVersionId: string;
  /** 可选，覆盖源版本的 Model */
  Model?: string;
  /** 可选，覆盖源版本的 Description */
  Description?: string;
  /** 可选，完整 v2.0 manifest JSON 字符串；传入则整体覆盖源版本 manifest */
  Manifest?: string;
  /** 沙箱模板 ID。可选，patch 语义：null 沿用源版本绑定的模板；空串解绑（恢复系统默认模板）；非空时模板须属于当前企业且可用（未删除、状态正常）。 */
  SandboxTemplateId?: string;
}

declare interface CreateAgentVersionFromSourceResponse {
  /** 版本 ID */
  VersionId?: string;
  /** Agent 业务 ID */
  AgentId?: string;
  /** 版本名称 */
  VersionName?: string;
  /** 版本类型：DEFAULT / TEST / PROD */
  VersionType?: string;
  /** 版本变更说明 */
  Description?: string;
  /** 模型标识 */
  Model?: string;
  /** Manifest v2.0 精简 manifest 原文（JSON 字符串） */
  Manifest?: string;
  /** 版本状态：DRAFT / ENABLED / DISABLED */
  Status?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 更新时间 */
  ModifiedTime?: string;
  /** 绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。 */
  SandboxTemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentVersionRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Manifest v2.0 精简 manifest 原文（JSON 对象序列化后的字符串） */
  Manifest: string;
  /** 模型标识 */
  Model?: string;
  /** 版本变更说明 */
  Description?: string;
  /** 沙箱模板 ID。可选；传入时模板须属于当前企业且可用（未删除、状态正常），绑定到新建的 test/prod 版本。 */
  SandboxTemplateId?: string;
}

declare interface CreateAgentVersionResponse {
  /** 版本 ID */
  VersionId?: string;
  /** Agent 业务 ID */
  AgentId?: string;
  /** 版本名称 */
  VersionName?: string;
  /** 版本类型：DEFAULT / TEST / PROD */
  VersionType?: string;
  /** 版本变更说明 */
  Description?: string;
  /** 模型标识 */
  Model?: string;
  /** Manifest v2.0 精简 manifest 原文（JSON 字符串） */
  Manifest?: string;
  /** 版本状态：DRAFT / ENABLED / DISABLED */
  Status?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 更新时间 */
  ModifiedTime?: string;
  /** 绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。 */
  SandboxTemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateScheduledTaskRequest {
  /** 任务名称 */
  TaskName: string;
  /** 任务关联的 Agent 配置 */
  AgentConfig: AgentConfig;
  /** Cron 表达式 */
  CronExpr: string;
  /** 任务描述 */
  Description?: string;
  /** 调度类型：CRON（按 Cron 周期执行，默认）或 ONCE（单次执行） */
  FrequencyType?: string;
  /** 生效日期开始时间（YYYY-MM-DD 格式），可选，不传时不限制开始时间 */
  EffectiveStart?: string;
  /** 生效日期结束时间（YYYY-MM-DD 格式），可选，不传时不限制结束时间 */
  EffectiveEnd?: string;
  /** 投递目标集合（BOT_CHANNEL / WEBHOOK 可并存） */
  DeliveryTargetSet?: DeliveryTarget[];
}

declare interface CreateScheduledTaskResponse {
  /** 任务 ID */
  TaskId?: string;
  /** 任务唯一标识 */
  TaskKey?: string;
  /** 任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用） */
  Status?: string;
  /** 下次执行时间 */
  NextRunTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAgentRequest {
  /** Agent 业务 ID */
  AgentId: string;
}

declare interface DeleteAgentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteScheduledTaskRequest {
  /** 任务 ID */
  TaskId: string;
}

declare interface DeleteScheduledTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSessionArtifactListRequest {
  /** 会话ID */
  SessionId?: string;
  /** 需要删除的物料ID集合 */
  ArtifactIds?: string[];
}

declare interface DeleteSessionArtifactListResponse {
  /** 删除的物料数量 */
  DeletedCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentListRequest {
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系。新增可取的 Name=MemoryEnabled：取值 true / false（不区分大小写，也接受 1 / 0），缺省不过滤；无法识别的值返回 InvalidParameterValue.InvalidMemoryEnabled，不会静默当作不过滤；false 包含功能上线前创建的存量 Agent */
  Filters?: Filter[];
  /** 排序字段 */
  SortBy?: string;
  /** 排序方向：ASC / DESC */
  SortDirection?: string;
}

declare interface DescribeAgentListResponse {
  /** 符合条件的 Agent 总数 */
  TotalCount?: number;
  /** Agent 列表（分页后）；元素含 A2A / 公网 API 访问开关与地址、创建人 UIN、绑定的企业账号 ID */
  AgentSet?: AgentItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentMemoryEvolutionListRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 按整体状态过滤：GENERATING / PENDING_REVIEW / SUBMITTING / SUCCEEDED / REJECTED / FAILED / EXPIRED；不传不过滤 */
  Status?: string;
  /** 偏移量，从 0 开始，缺省 0 */
  Offset?: number;
  /** 返回数量，缺省 20，最大 100 */
  Limit?: number;
}

declare interface DescribeAgentMemoryEvolutionListResponse {
  /** 满足过滤条件的进化记录总数 */
  TotalCount?: number;
  /** 进化记录列表（分页后），最近创建的在前；空为 [] */
  EvolutionSet?: MemoryEvolution[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentMemoryEvolutionRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回） */
  EvolutionId: string;
  /** 偏移量，从 0 开始，缺省 0 */
  Offset?: number;
  /** 返回数量，缺省 20，最大 100 */
  Limit?: number;
}

declare interface DescribeAgentMemoryEvolutionResponse {
  /** 进化记录 ID */
  EvolutionId?: string;
  /** 版本名称 */
  VersionName?: string;
  /** 整体状态，取值同 MemoryEvolution.Status */
  Status?: string;
  /** 审核状态，取值同 MemoryEvolution.ReviewStatus；不适用时不返回 */
  ReviewStatus?: string;
  /** 生效状态，取值同 MemoryEvolution.EffectStatus；不适用时不返回 */
  EffectStatus?: string;
  /** 创建时间（RFC3339，UTC） */
  CreatedTime?: string;
  /** 到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时 */
  ExpiredTime?: string;
  /** 还没选边的冲突组数（被单条驳回的变更不计） */
  UnconfirmedConflictGroupCount?: number;
  /** 被单条驳回的变更数 */
  RejectedChangeCount?: number;
  /** 变更总数 */
  TotalCount?: number;
  /** 变更列表（分页后）；有冲突组的变更排在最前 */
  ChangeSet?: MemoryEvolutionChange[];
  /** 为 true 表示变更暂时读取失败（只会出现在已结束的记录上），不能当作“这一轮没有变更” */
  ChangesUnavailable?: boolean;
  /** 审批历史，最近的在前；空为 [] */
  ReviewHistorySet?: MemoryEvolutionReview[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentMemorySummaryRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
}

declare interface DescribeAgentMemorySummaryResponse {
  /** 回显 */
  AgentId?: string;
  /** 回显 */
  VersionId?: string;
  /** Agent 当前的记忆开关。关闭时已有概览照常返回 */
  MemoryEnabled?: boolean;
  /** 该版本的共享记忆（Agent 级）。仅创建人与管理员可见 */
  AgentMemory?: MemoryScopeSummary;
  /** 调用者本人的个人记忆，Visible 恒为 true */
  UserMemory?: MemoryScopeSummary;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentRequest {
  /** Agent 业务 ID */
  AgentId: string;
}

declare interface DescribeAgentResponse {
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 是否调试 Agent */
  IsDebug?: boolean;
  /** 创建时间（RFC3339） */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 当前活跃 session 数（ACTIVE/CREATING/MIGRATING，未软删）；仅 DescribeAgent 读路径填充，写路径回显不下发 */
  ActiveSessionCount?: number;
  /** 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失） */
  RoutingSet?: RoutingItem[];
  /** A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构） */
  A2AConfig?: A2AConfig;
  /** 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值 */
  AccountId?: string;
  /** 创建人 UIN（建号时落库的 SubAccountUin；主账号自建时为主账号 Uin）。未记录时缺省 */
  CreatorUin?: string;
  /** 记忆开关。读路径恒下发（含 false）；字段缺失 = 状态未知，不得当作关闭。仅 DescribeAgent 读路径填充，CreateAgent / ModifyAgent 回显不下发 */
  MemoryEnabled?: boolean;
  /** Agent 进化开关，口径同 MemoryEnabled。当前只存标志，不产生外部副作用 */
  MemoryEvolutionEnabled?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentSessionListRequest {
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 排序字段 */
  SortBy?: string;
  /** 排序方向：ASC / DESC */
  SortDirection?: string;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系 */
  Filters?: Filter[];
}

declare interface DescribeAgentSessionListResponse {
  /** 总数 */
  TotalCount?: number;
  /** 会话列表 */
  SessionSet?: SessionItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentSessionRequest {
  /** 会话 ID */
  SessionId: string;
}

declare interface DescribeAgentSessionResponse {
  /** 会话 ID */
  SessionId?: string;
  /** 会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀 */
  SessionName?: string;
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** 版本 ID */
  VersionId?: string;
  /** 会话使用的版本名称（与 VersionId 区分：此为版本名，非 ID） */
  VersionName?: string;
  /** 版本状态：DRAFT / ENABLED / DISABLED */
  Status?: string;
  /** 创建者 Uin */
  Creator?: string;
  /** 连接器来源：ENTERPRISE_AGENT / ASSISTANT */
  Source?: string;
  /** 可用的聊天接入点列表（详情独有） */
  EndpointSet?: ChatEndpoint[];
  /** 创建时间 */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentVersionListRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系 */
  Filters?: Filter[];
}

declare interface DescribeAgentVersionListResponse {
  /** 总数 */
  TotalCount?: number;
  /** 版本列表（原 VersionSet；集合名带实体前缀以区分 Skill 版本接口的同名字段） */
  AgentVersionSet?: AgentVersionItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentVersionRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 版本 ID */
  VersionId: string;
}

declare interface DescribeAgentVersionResponse {
  /** 版本 ID */
  VersionId?: string;
  /** Agent 业务 ID */
  AgentId?: string;
  /** 版本名称 */
  VersionName?: string;
  /** 版本类型：DEFAULT / TEST / PROD */
  VersionType?: string;
  /** 版本变更说明 */
  Description?: string;
  /** 模型标识 */
  Model?: string;
  /** Manifest v2.0 精简 manifest 原文（JSON 字符串） */
  Manifest?: string;
  /** 版本状态：DRAFT / ENABLED / DISABLED */
  Status?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 更新时间 */
  ModifiedTime?: string;
  /** 绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。 */
  SandboxTemplateId?: string;
  /** 该版本累计承接的会话总数（历史累计值，只增不减） */
  SessionCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBuiltinModelListRequest {
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系 */
  Filters?: Filter[];
  /** OneID 企业账号 ID，可选。传入时拉取该账号对应企业的模型（要求当前主账号 UIN 已授权该账号），不传时使用服务配置的企业 ID */
  AccountId?: string;
}

declare interface DescribeBuiltinModelListResponse {
  /** 总数 */
  TotalCount?: number;
  /** 内置模型列表（分页后） */
  BuiltinModelSet?: BuiltinModel[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConnectorListRequest {
  /** 过滤条件数组，多个 Filter 之间为 AND 关系。支持 Name：Name（名称模糊匹配）/ Status（ACTIVE / DISABLED）/ Source（ENTERPRISE_AGENT / ASSISTANT） */
  Filters?: Filter[];
  /** 已废弃：服务端不再读取，请使用 Offset/Limit。字段保留仅为过渡兼容，后续下线 */
  PageNumber?: number;
  /** 已废弃：服务端不再读取，请使用 Offset/Limit。字段保留仅为过渡兼容，后续下线 */
  PageSize?: number;
  /** 偏移量，0 基准，缺省 0（标准 CAPI 分页参数） */
  Offset?: number;
  /** 每页数量，取值 1-100，缺省 20（标准 CAPI 分页参数） */
  Limit?: number;
}

declare interface DescribeConnectorListResponse {
  /** 符合条件的连接器总数 */
  TotalCount?: number;
  /** 连接器列表（分页后）；连接器挂调用方主账号 UIN 下，不挂 OneID 企业 */
  ConnectorSet?: ConnectorInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExpertListRequest {
  /** 专家来源，必填：BUILTIN（内置）/ CUSTOM（自建） */
  Source: string;
  /** 标准过滤条件：ExpertId（精确，多值 OR，携带即按 ID 批量查询，忽略分页）/ Keyword（模糊）/ PublishStatus（DRAFT、PUBLISHED、ALL，仅 CUSTOM）/ ExpertType（AGENT 普通专家、TEAM 专家团）。ExpertType 只允许一个过滤条件且 Values 必须仅含一个值，不传则不增加形态过滤；可与 ExpertId 组合取交集，分页总数 TotalCount 为过滤后的匹配数。专家选择列表建议传 {"Name":"ExpertType","Values":["AGENT"]}。CAPI 的 CUSTOM 目录仅有普通专家，按 TEAM 过滤返回空集。 */
  Filters?: Filter[];
  /** 偏移量，从 0 开始，默认 0（按 ID 批量查询时忽略） */
  Offset?: number;
  /** 每页数量，默认 20，最大 200（按 ID 批量查询时忽略） */
  Limit?: number;
}

declare interface DescribeExpertListResponse {
  /** 符合条件的专家总数（按 ID 批量时为实际命中数） */
  TotalCount?: number;
  /** 专家列表 */
  ExpertSet?: ExpertItem[];
  /** 全局计数 */
  Counts?: ExpertCounts | null;
  /** Agent 可绑定的专家数量上限，当前默认值为 5。 */
  MaxBindings?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExternalAgentListRequest {
  /** Agent 业务 ID（必填：绑定状态的归属主体） */
  AgentId: string;
  /** 标准过滤条件，支持的 Name：Bound（BOUND=仅已绑定 / UNBOUND=仅未绑定 / ALL=全部，缺省 ALL） */
  Filters?: Filter[];
  /** 偏移量，从 0 开始，默认 0 */
  Offset?: number;
  /** 每页数量，默认 20，最大 200 */
  Limit?: number;
  /** 外部 Agent 列表查询关键字 */
  DescribeExternalAgentList?: string;
  /** 版本 ID */
  VersionId?: string;
}

declare interface DescribeExternalAgentListResponse {
  /** 符合条件的外部 Agent 总数 */
  TotalCount?: number;
  /** 外部 Agent 集合（可见卡片全集 ∪ URL 直连型存量 binding 的合并视图） */
  ExternalAgentSet?: ExternalAgentInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExternalAgentRequest {
  /** TMA managed agent 业务 ID（CloudAgentID） */
  AgentId: string;
  /** 已绑定的外部 A2A agent ID */
  A2AAgentId: string;
}

declare interface DescribeExternalAgentResponse {
  /** 外部 A2A agent ID */
  A2AAgentId?: string | null;
  /** 外部 Agent 名称 */
  Name?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 外部 A2A Server URL */
  Endpoint?: string | null;
  /** 绑定记录 ID（已绑定时返回） */
  BindingId?: string | null;
  /** 是否已绑定到当前 Agent */
  Bound?: boolean | null;
  /** 头像地址（取自 provider card 的 iconUrl；为空时前端回落首字母头像） */
  IconUrl?: string;
  /** 外部 agent card 声明的版本号 */
  A2AVersion?: string;
  /** A2A card skills 集合 */
  A2ASkillSet?: A2ASkillItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMemoryEvolutionReviewListRequest {
  /** 过滤条件数组，多个 Filter 之间为 AND，同一 Filter 内多个 Values 为 OR。支持的 Name：Status（可多值，取值同整体状态，不传返回所有状态）、AgentId、EvolutionId */
  Filters?: Filter[];
  /** 偏移量，从 0 开始，缺省 0 */
  Offset?: number;
  /** 返回数量，缺省 20，最大 100 */
  Limit?: number;
}

declare interface DescribeMemoryEvolutionReviewListResponse {
  /** 满足过滤条件的总数 */
  TotalCount?: number;
  /** 待审中 48 小时内到期的数量 */
  ExpiringSoonCount?: number;
  /** 待办列表（分页后），最近创建的在前；空为 [] */
  ReviewSet?: MemoryEvolutionTodo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMessageEventListRequest {
  /** Session ID */
  SessionId: string;
  /** Agent ID */
  AgentId: string;
  /** 偏移量 */
  Offset?: number;
  /** 返回数量，默认 100，最大 100 */
  Limit?: number;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系 */
  Filters?: Filter[];
  /**  */
  SubAgentId?: string;
}

declare interface DescribeMessageEventListResponse {
  /** 消息事件列表 */
  MessageEventSet?: MessageEvent[];
  /** 符合过滤条件的事件总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScheduledTaskListRequest {
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系。支持的 Filter.Name：TaskName（模糊）、Status（精确 0/1）、AgentId（精确） */
  Filters?: Filter[];
}

declare interface DescribeScheduledTaskListResponse {
  /** 总数 */
  TotalCount?: number;
  /** 任务列表（分页后） */
  ScheduledTaskSet?: ScheduledTaskSummary[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScheduledTaskLogListRequest {
  /** 任务 ID */
  TaskId: string;
  /** 偏移量，从 0 开始 */
  Offset?: number;
  /** 返回数量，缺省为 20，最大 100 */
  Limit?: number;
  /** 是否返回聚合统计（Stats） */
  WithStats?: boolean;
  /** 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系 */
  Filters?: Filter[];
}

declare interface DescribeScheduledTaskLogListResponse {
  /** 总数 */
  TotalCount?: number;
  /** 执行日志列表（分页后） */
  ScheduledTaskLogSet?: ScheduledTaskLogSummary[];
  /** 聚合统计（WithStats=true 时返回） */
  Stats?: ScheduledTaskLogStats;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScheduledTaskLogRequest {
  /** 任务 ID */
  TaskId: string;
  /** 执行日志 ID */
  LogId: string;
}

declare interface DescribeScheduledTaskLogResponse {
  /** 执行日志 ID */
  LogId?: string;
  /** 任务 ID */
  TaskId?: string;
  /** 任务唯一标识 */
  TaskKey?: string;
  /** 关联会话 ID */
  SessionId?: string;
  /** 触发类型：MANUAL（手动）/ CRON（定时） */
  TriggerType?: string;
  /** 执行状态 */
  Status?: string;
  /** 本次执行 Prompt */
  Prompt?: string;
  /** 执行输出内容（完整结果；列表接口 DescribeScheduledTaskLogList 仅返回前 50 字符预览） */
  Result?: string;
  /** 开始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 执行时长（毫秒） */
  DurationMs?: number;
  /** 投递状态 */
  DeliveryStatus?: string;
  /** 投递错误信息 */
  DeliveryError?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 失败原因 */
  ErrorMessage?: string;
  /** 会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀 */
  SessionName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScheduledTaskRequest {
  /** 任务 ID */
  TaskId: string;
}

declare interface DescribeScheduledTaskResponse {
  /** 任务 ID */
  TaskId?: string | null;
  /** 任务唯一标识 */
  TaskKey?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务描述 */
  Description?: string | null;
  /** 关联 Agent ID */
  AgentId?: string | null;
  /** Cron 表达式 */
  CronExpr?: string | null;
  /** 任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用） */
  Status?: string | null;
  /** 最近执行时间 */
  LastRunTime?: string | null;
  /** 下次执行时间 */
  NextRunTime?: string | null;
  /** 创建时间 */
  CreatedTime?: string | null;
  /** 更新时间 */
  ModifiedTime?: string | null;
  /** 任务 Agent 配置（Prompt/Model/AgentId） */
  AgentConfig?: AgentConfig | null;
  /** 生效日期开始时间（YYYY-MM-DD 格式），不传时不限制开始时间 */
  EffectiveStart?: string;
  /** 生效日期结束时间（YYYY-MM-DD 格式），不传时不限制结束时间 */
  EffectiveEnd?: string;
  /** 投递目标集合（BOT_CHANNEL / WEBHOOK 可并存） */
  DeliveryTargetSet?: DeliveryTarget[];
  /** 调度类型：CRON（周期）/ ONCE（单次） */
  FrequencyType?: string | null;
  /** 人类可读的调度描述，按请求语言本地化（如 每天 09:00 / Daily at 09:00） */
  ScheduleDesc?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionArtifactDownloadUrlRequest {
  /** 物料ID */
  ArtifactId: string;
  /** 产物过期时间单位：s */
  ExpiredSeconds?: number;
}

declare interface DescribeSessionArtifactDownloadUrlResponse {
  /** 产物下载地址 */
  DownloadUrl?: string;
  /** 产物过期时间 */
  ExpiredTime?: string;
  /** 产物对应文件名 */
  FileName?: string;
  /** 产物文件大小 */
  FileSizeBytes?: number;
  /** 文件摘要 */
  FileSha256?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionArtifactListRequest {
  /** 会话ID */
  SessionId?: string;
  /** 偏移量，从 0 开始，默认 0（按 ID 批量查询时忽略） */
  Offset?: number;
  /** 每页数量，默认 20，最大 200（按 ID 批量查询时忽略） */
  Limit?: number;
  /** 标准过滤条件：ArtifactId（精确，多值 OR，携带即按 ID 批量查询，忽略分页）/ Keyword（模糊） */
  Filters?: Filter[];
}

declare interface DescribeSessionArtifactListResponse {
  /** 符合条件的物料总数（按 ID 批量时为实际命中数） */
  TotalCount?: number;
  /** 返回的物料集合 */
  ArtifactSet?: SessionArtifactDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSkillListRequest {
  /** 技能来源，必填：BUILTIN（内置）/ CUSTOM（自建）/ AUTHORIZED（企业授权）。数据通路判别，非筛选条件 */
  Source: string;
  /** 标准过滤条件：SkillId（精确，多值 OR ≤100，携带即按 ID 批量查询）/ Keyword（模糊）/ PublishStatus（DRAFT/PUBLISHED/ALL）/ Status（ENABLED/DISABLED/ALL） */
  Filters?: Filter[];
  /** 偏移量，默认 0（按 ID 批量查询时忽略） */
  Offset?: number;
  /** 每页数量，默认 20，最大 200（按 ID 批量查询时忽略） */
  Limit?: number;
  /** 授权方企业账号标识；仅 Source=AUTHORIZED 时生效。不传则由后端用 Uin 推导全部已授权范围；未携带 SkillId 的分页查询必传 */
  AccountId?: string;
  /** 仅 Source=AUTHORIZED 时生效。Agent 绑定了 OneID 租户时，授权集合强制收窄到绑定租户；显式传入的 AccountId 必须等于绑定值，否则请求被拒绝。绑定 Agent 的分页查询可不传 AccountId（服务端按绑定值收窄到单一授权方） */
  AgentId?: string;
}

declare interface DescribeSkillListResponse {
  /** 符合条件的技能总数（按 ID 批量时为实际命中数） */
  TotalCount?: number;
  /** 技能列表（仅列表展示所需字段，完整信息走 DescribeSkill） */
  SkillSet?: SkillItem[];
  /** 全局计数（不受 keyword 影响） */
  Counts?: SkillCounts | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserAccessTokenRequest {
}

declare interface DescribeUserAccessTokenResponse {
  /** OneID 颁发的用户级访问凭证 */
  AccessToken?: string;
  /** 凭证类型，目前固定 Bearer */
  TokenType?: string;
  /** 凭证有效期，单位：秒 */
  ExpiresIn?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MigrateAgentSessionRequest {
  /** 待迁移的会话 ID（必填） */
  SessionId: string;
  /** 目标 Agent 业务 ID（必填），必须与 Session 原 Agent 相同 */
  AgentId: string;
  /** 目标版本 ID（必填，字符串形式）。需归属同一 Agent 且未被废弃 */
  TargetVersionId: string;
}

declare interface MigrateAgentSessionResponse {
  /** 会话 ID（回显原值，保持不变） */
  SessionId?: string;
  /** 迁移后的会话状态 */
  Status?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentA2AConfigRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 级唯一 A2A 开关 */
  A2AEnabled?: boolean;
  /** A2A 技能集合（原 A2ASkills） */
  A2ASkillSet?: A2ASkillInput[];
}

declare interface ModifyAgentA2AConfigResponse {
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 是否调试 Agent */
  IsDebug?: boolean;
  /** 创建时间（RFC3339） */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失） */
  RoutingSet?: RoutingItem[];
  /** A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构） */
  A2AConfig?: A2AConfig;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentMemoryEvolutionChangeRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离 */
  VersionId: string;
  /** 进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回） */
  EvolutionId: string;
  /** 变更 ID（DescribeAgentMemoryEvolution 返回的 ChangeSet[].ChangeId） */
  ChangeId: string;
  /** 新标题；未传不改；去除首尾空白后不能为空，最长 200 个字符 */
  Title?: string;
  /** 新正文；未传不改；不能为空，最长 10000 个字符 */
  Body?: string;
  /** true 驳回本条（本轮不发布）；false 取消驳回；未传不改 */
  Rejected?: boolean;
  /** 驳回原因，只在 Rejected=true 时使用，最长 512 个字符（超出截断） */
  RejectReason?: string;
  /** 给本条变更下的冲突组选边；同一冲突组不能重复 */
  ConflictDecisionSet?: MemoryConflictDecision[];
}

declare interface ModifyAgentMemoryEvolutionChangeResponse {
  /** 修正后的该条变更 */
  Change?: MemoryEvolutionChange;
  /** 修正后这一轮仍未确认的冲突组数 */
  UnconfirmedConflictGroupCount?: number;
  /** 修正后这一轮被单条驳回的变更数 */
  RejectedChangeCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** Agent 名称（可选，仅传递需要更新的字段） */
  AgentName?: string;
  /** Agent 描述（可选） */
  Description?: string;
  /** 头像 URL（可选） */
  AvatarUrl?: string;
  /** agent记忆功能开关 */
  MemoryEnabled?: boolean;
  /** agent记忆进化开关 */
  MemoryEvolutionEnabled?: boolean;
}

declare interface ModifyAgentResponse {
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 是否调试 Agent */
  IsDebug?: boolean;
  /** 创建时间（RFC3339） */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失） */
  RoutingSet?: RoutingItem[];
  /** A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构） */
  A2AConfig?: A2AConfig;
  /** 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值 */
  AccountId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentRoutingRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 路由配置，覆盖式写入（与出参 AgentInfo.RoutingSet 命名对齐） */
  RoutingSet: RoutingItem[];
}

declare interface ModifyAgentRoutingResponse {
  /** Agent 业务 ID */
  AgentId?: string;
  /** Agent 名称 */
  AgentName?: string;
  /** Agent 描述 */
  Description?: string;
  /** 头像 URL */
  AvatarUrl?: string;
  /** 是否调试 Agent */
  IsDebug?: boolean;
  /** 创建时间（RFC3339） */
  CreatedTime?: string;
  /** 更新时间（RFC3339） */
  ModifiedTime?: string;
  /** 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失） */
  RoutingSet?: RoutingItem[];
  /** A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构） */
  A2AConfig?: A2AConfig;
  /** 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值 */
  AccountId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentSessionRequest {
  /** 会话 ID（必填） */
  SessionId: string;
  /** Agent 业务 ID（必填），用于归属校验，必须与会话原绑定的 Agent 一致 */
  AgentId: string;
  /** 新的会话名称（可选）。去除首尾空白后需同时满足不超过 60 个字符且不超过 128 字节（约 42 个汉字），不允许纯空白；只在 SessionConfig 不传时必填 */
  SessionName?: string;
  /** 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs。 */
  SessionConfig?: SessionConfig;
}

declare interface ModifyAgentSessionResponse {
  /** 会话 ID */
  SessionId?: string;
  /** 修改后的会话名称（已去除首尾空白）；只改配置时回显会话当前名称 */
  SessionName?: string;
  /** 本次请求的 SessionConfig 是否已被服务端处理；请求带了配置且处理成功时为 true，未携带配置时缺省 */
  SessionConfigProcessed?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAgentVersionRequest {
  /** Agent 业务 ID */
  AgentId: string;
  /** 版本 ID（仅 default 或 test 版本可原地更新，prod 拒绝） */
  VersionId: string;
  /** Manifest v2.0 原文（可选；Manifest / Model / Description / SandboxTemplateId / ConnectorSet 五个可选字段至少提供一个） */
  Manifest?: string;
  /** 模型标识（可选） */
  Model?: string;
  /** 版本变更说明（可选） */
  Description?: string;
  /** 沙箱模板 ID。可选，patch 语义：null 不修改；空串解绑（恢复系统默认模板）；非空时模板须属于当前企业且可用（未删除、状态正常）。 */
  SandboxTemplateId?: string;
  /** 该版本最终绑定的连接器集合（全量覆盖语义）：缺省 = 本次不改动连接器绑定；空数组 = 解绑全部连接器；非空 = 物化为 manifest v2 mcp_servers 网关条目，manifest 中不在本集合内的连接器条目会被移除（解绑在服务端闭环，无需调用方改写 Manifest） */
  ConnectorSet?: ConnectorRefInput[];
}

declare interface ModifyAgentVersionResponse {
  /** 版本 ID */
  VersionId?: string;
  /** Agent 业务 ID */
  AgentId?: string;
  /** 版本名称 */
  VersionName?: string;
  /** 版本类型：DEFAULT / TEST / PROD */
  VersionType?: string;
  /** 版本变更说明 */
  Description?: string;
  /** 模型标识 */
  Model?: string;
  /** Manifest v2.0 精简 manifest 原文（JSON 字符串） */
  Manifest?: string;
  /** 版本状态：DRAFT / ENABLED / DISABLED */
  Status?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 更新时间 */
  ModifiedTime?: string;
  /** 绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。 */
  SandboxTemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyScheduledTaskRequest {
  /** 任务 ID */
  TaskId: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务描述 */
  Description?: string;
  /** 任务关联的 Agent 配置 */
  AgentConfig?: AgentConfig;
  /** Cron 表达式 */
  CronExpr?: string;
  /** 任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用） */
  Status?: string;
  /** 生效日期开始时间（YYYY-MM-DD 格式），传空串清除，不传保持原值 */
  EffectiveStart?: string;
  /** 生效日期结束时间（YYYY-MM-DD 格式），传空串清除，不传保持原值 */
  EffectiveEnd?: string;
  /** 投递目标集合（部分更新时整体替换） */
  DeliveryTargetSet?: DeliveryTarget[];
}

declare interface ModifyScheduledTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TriggerScheduledTaskRequest {
  /** 任务 ID */
  TaskId: string;
  /** 覆盖 Prompt，为空则使用任务原 Prompt */
  OverridePrompt?: string;
}

declare interface TriggerScheduledTaskResponse {
  /** 本次触发产生的执行日志 ID */
  LogId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindExternalAgentRequest {
  /** TMA managed agent 业务 ID */
  AgentId: string;
  /** 已绑定的外部 A2A agent ID */
  A2AAgentId?: string;
  /** 绑定记录 ID（自增 ID 字符串） */
  BindingId?: string;
  /** 版本 ID */
  VersionId?: string;
}

declare interface UnbindExternalAgentResponse {
  /** 操作结果状态（大写枚举）：BOUND=已绑定 / UNBOUND=已解绑 */
  Status?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UploadSessionAttachmentRequest {
  /** 目标会话 ID。内容、登记、确认三种模式都必须传。 */
  SessionId: string;
  /** 文件名，含扩展名；服务端只取 basename，会剥掉路径。内容模式与登记模式必填，确认模式可省略。 */
  FileName?: string;
  /** 文件原始字节的标准 Base64（去掉 data:...;base64, 前缀），空字符串表示空文件。仅内容模式使用：与 FileSize、ArtifactId 三者互斥。受云 API 请求包 10 MB 限制，原文件约 7.5 MB 以内；更大的文件改用 FileSize 登记直传。 */
  FileContent?: string;
  /** 登记模式必填：声明的文件字节数，必须与实际上传的字节数一致，也是直传 PUT 的长度约束。与 FileContent、ArtifactId 互斥。超过服务端上限返回 InvalidParameterValue.AttachmentTooLarge。 */
  FileSize?: number;
  /** 确认模式必填：登记步骤返回的产物 ID。确认成功后该 ID 才能随 ACP session/prompt 引用。与 FileContent、FileSize 互斥；同一 ID 可重复确认（幂等）。 */
  ArtifactId?: string;
  /** 文件 MIME 类型，未知时可省略，省略时按扩展名推断。登记模式下该值写入直传签名，PUT 时必须原样带上同一个值，否则存储拒绝。 */
  ContentType?: string;
}

declare interface UploadSessionAttachmentResponse {
  /** 会话产物 ID，随 ACP session/prompt 的 _meta["codebuddy.ai"].artifactIds 下发；三种模式都会返回。 */
  ArtifactId?: string;
  /** 仅登记模式返回：COS 预签名上传地址。含签名凭据，禁止写日志或持久化。前端对该地址发 PUT，body 为文件本身。 */
  UploadUrl?: string | null;
  /** 仅登记模式返回：PUT 必须原样携带的请求头。当前只含 Content-Type；Content-Length 由浏览器自动生成，其值必须等于登记时的 FileSize。 */
  UploadHeaders?: UploadHeader[] | null;
  /** 仅登记模式返回：UploadUrl 的失效时间，RFC3339 UTC，默认登记后 30 分钟。 */
  UploadExpiredTime?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Workbuddyenterprise WorkBuddy Enterprise} */
declare interface Workbuddyenterprise {
  (): Versions;
  /** 把外部 agent 绑定到某 managed agent {@link BindExternalAgentRequest} {@link BindExternalAgentResponse} */
  BindExternalAgent(data: BindExternalAgentRequest, config?: AxiosRequestConfig): AxiosPromise<BindExternalAgentResponse>;
  /** 创建 Agent {@link CreateAgentRequest} {@link CreateAgentResponse} */
  CreateAgent(data: CreateAgentRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentResponse>;
  /** 提交记忆对话修改 {@link CreateAgentMemoryEditRequest} {@link CreateAgentMemoryEditResponse} */
  CreateAgentMemoryEdit(data: CreateAgentMemoryEditRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentMemoryEditResponse>;
  /** 审批 Agent 记忆进化 {@link CreateAgentMemoryEvolutionReviewRequest} {@link CreateAgentMemoryEvolutionReviewResponse} */
  CreateAgentMemoryEvolutionReview(data: CreateAgentMemoryEvolutionReviewRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentMemoryEvolutionReviewResponse>;
  /** 导入记忆 {@link CreateAgentMemoryImportRequest} {@link CreateAgentMemoryImportResponse} */
  CreateAgentMemoryImport(data: CreateAgentMemoryImportRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentMemoryImportResponse>;
  /** 创建 Agent 会话 {@link CreateAgentSessionRequest} {@link CreateAgentSessionResponse} */
  CreateAgentSession(data: CreateAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentSessionResponse>;
  /** 创建 Agent 版本 {@link CreateAgentVersionRequest} {@link CreateAgentVersionResponse} */
  CreateAgentVersion(data: CreateAgentVersionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentVersionResponse>;
  /** 基于源版本创建 Agent 版本 {@link CreateAgentVersionFromSourceRequest} {@link CreateAgentVersionFromSourceResponse} */
  CreateAgentVersionFromSource(data: CreateAgentVersionFromSourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentVersionFromSourceResponse>;
  /** 创建自动化任务 {@link CreateScheduledTaskRequest} {@link CreateScheduledTaskResponse} */
  CreateScheduledTask(data: CreateScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateScheduledTaskResponse>;
  /** 删除 Agent {@link DeleteAgentRequest} {@link DeleteAgentResponse} */
  DeleteAgent(data: DeleteAgentRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAgentResponse>;
  /** 删除自动化任务 {@link DeleteScheduledTaskRequest} {@link DeleteScheduledTaskResponse} */
  DeleteScheduledTask(data: DeleteScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteScheduledTaskResponse>;
  /** 删除会话物料 {@link DeleteSessionArtifactListRequest} {@link DeleteSessionArtifactListResponse} */
  DeleteSessionArtifactList(data?: DeleteSessionArtifactListRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSessionArtifactListResponse>;
  /** 查询 Agent 详情 {@link DescribeAgentRequest} {@link DescribeAgentResponse} */
  DescribeAgent(data: DescribeAgentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentResponse>;
  /** 查询 Agent 列表 {@link DescribeAgentListRequest} {@link DescribeAgentListResponse} */
  DescribeAgentList(data?: DescribeAgentListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentListResponse>;
  /** 查询 Agent 记忆进化详情 {@link DescribeAgentMemoryEvolutionRequest} {@link DescribeAgentMemoryEvolutionResponse} */
  DescribeAgentMemoryEvolution(data: DescribeAgentMemoryEvolutionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentMemoryEvolutionResponse>;
  /** 查询 Agent 记忆进化记录列表 {@link DescribeAgentMemoryEvolutionListRequest} {@link DescribeAgentMemoryEvolutionListResponse} */
  DescribeAgentMemoryEvolutionList(data: DescribeAgentMemoryEvolutionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentMemoryEvolutionListResponse>;
  /** 查询 Agent 记忆概览 {@link DescribeAgentMemorySummaryRequest} {@link DescribeAgentMemorySummaryResponse} */
  DescribeAgentMemorySummary(data: DescribeAgentMemorySummaryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentMemorySummaryResponse>;
  /** 查询 Agent 会话详情 {@link DescribeAgentSessionRequest} {@link DescribeAgentSessionResponse} */
  DescribeAgentSession(data: DescribeAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentSessionResponse>;
  /** 查询 Agent 会话列表 {@link DescribeAgentSessionListRequest} {@link DescribeAgentSessionListResponse} */
  DescribeAgentSessionList(data?: DescribeAgentSessionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentSessionListResponse>;
  /** 查询 Agent 版本详情 {@link DescribeAgentVersionRequest} {@link DescribeAgentVersionResponse} */
  DescribeAgentVersion(data: DescribeAgentVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentVersionResponse>;
  /** 查询 Agent 版本列表 {@link DescribeAgentVersionListRequest} {@link DescribeAgentVersionListResponse} */
  DescribeAgentVersionList(data: DescribeAgentVersionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentVersionListResponse>;
  /** 查询内置模型列表 {@link DescribeBuiltinModelListRequest} {@link DescribeBuiltinModelListResponse} */
  DescribeBuiltinModelList(data?: DescribeBuiltinModelListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBuiltinModelListResponse>;
  /** 查询连接器列表 {@link DescribeConnectorListRequest} {@link DescribeConnectorListResponse} */
  DescribeConnectorList(data?: DescribeConnectorListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConnectorListResponse>;
  /** 查询专家列表 {@link DescribeExpertListRequest} {@link DescribeExpertListResponse} */
  DescribeExpertList(data: DescribeExpertListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExpertListResponse>;
  /** 查询某 managed agent 绑定的单个外部 agent 详情 {@link DescribeExternalAgentRequest} {@link DescribeExternalAgentResponse} */
  DescribeExternalAgent(data: DescribeExternalAgentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExternalAgentResponse>;
  /** 列某 managed agent 绑定的外部 agent 列表 {@link DescribeExternalAgentListRequest} {@link DescribeExternalAgentListResponse} */
  DescribeExternalAgentList(data: DescribeExternalAgentListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExternalAgentListResponse>;
  /** 查询记忆进化待审列表 {@link DescribeMemoryEvolutionReviewListRequest} {@link DescribeMemoryEvolutionReviewListResponse} */
  DescribeMemoryEvolutionReviewList(data?: DescribeMemoryEvolutionReviewListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMemoryEvolutionReviewListResponse>;
  /** 查询消息事件列表 {@link DescribeMessageEventListRequest} {@link DescribeMessageEventListResponse} */
  DescribeMessageEventList(data: DescribeMessageEventListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMessageEventListResponse>;
  /** 查询自动化任务详情 {@link DescribeScheduledTaskRequest} {@link DescribeScheduledTaskResponse} */
  DescribeScheduledTask(data: DescribeScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScheduledTaskResponse>;
  /** 查询自动化任务列表 {@link DescribeScheduledTaskListRequest} {@link DescribeScheduledTaskListResponse} */
  DescribeScheduledTaskList(data?: DescribeScheduledTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScheduledTaskListResponse>;
  /** 查询自动化任务执行日志详情 {@link DescribeScheduledTaskLogRequest} {@link DescribeScheduledTaskLogResponse} */
  DescribeScheduledTaskLog(data: DescribeScheduledTaskLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScheduledTaskLogResponse>;
  /** 查询自动化任务执行日志列表 {@link DescribeScheduledTaskLogListRequest} {@link DescribeScheduledTaskLogListResponse} */
  DescribeScheduledTaskLogList(data: DescribeScheduledTaskLogListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScheduledTaskLogListResponse>;
  /** 获取下载链接 {@link DescribeSessionArtifactDownloadUrlRequest} {@link DescribeSessionArtifactDownloadUrlResponse} */
  DescribeSessionArtifactDownloadUrl(data: DescribeSessionArtifactDownloadUrlRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionArtifactDownloadUrlResponse>;
  /** 查询会话物料 {@link DescribeSessionArtifactListRequest} {@link DescribeSessionArtifactListResponse} */
  DescribeSessionArtifactList(data?: DescribeSessionArtifactListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionArtifactListResponse>;
  /** 查询技能列表 {@link DescribeSkillListRequest} {@link DescribeSkillListResponse} */
  DescribeSkillList(data: DescribeSkillListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSkillListResponse>;
  /** 查询用户级访问凭证 {@link DescribeUserAccessTokenRequest} {@link DescribeUserAccessTokenResponse} */
  DescribeUserAccessToken(data?: DescribeUserAccessTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserAccessTokenResponse>;
  /** 迁移 Agent 会话 {@link MigrateAgentSessionRequest} {@link MigrateAgentSessionResponse} */
  MigrateAgentSession(data: MigrateAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<MigrateAgentSessionResponse>;
  /** 修改 Agent {@link ModifyAgentRequest} {@link ModifyAgentResponse} */
  ModifyAgent(data: ModifyAgentRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentResponse>;
  /** 修改 Agent A2A 配置 {@link ModifyAgentA2AConfigRequest} {@link ModifyAgentA2AConfigResponse} */
  ModifyAgentA2AConfig(data: ModifyAgentA2AConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentA2AConfigResponse>;
  /** 修正 Agent 记忆进化变更 {@link ModifyAgentMemoryEvolutionChangeRequest} {@link ModifyAgentMemoryEvolutionChangeResponse} */
  ModifyAgentMemoryEvolutionChange(data: ModifyAgentMemoryEvolutionChangeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentMemoryEvolutionChangeResponse>;
  /** 修改 Agent 路由 {@link ModifyAgentRoutingRequest} {@link ModifyAgentRoutingResponse} */
  ModifyAgentRouting(data: ModifyAgentRoutingRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentRoutingResponse>;
  /** 修改 Agent 会话 {@link ModifyAgentSessionRequest} {@link ModifyAgentSessionResponse} */
  ModifyAgentSession(data: ModifyAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentSessionResponse>;
  /** 修改 Agent 版本 {@link ModifyAgentVersionRequest} {@link ModifyAgentVersionResponse} */
  ModifyAgentVersion(data: ModifyAgentVersionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAgentVersionResponse>;
  /** 修改自动化任务 {@link ModifyScheduledTaskRequest} {@link ModifyScheduledTaskResponse} */
  ModifyScheduledTask(data: ModifyScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyScheduledTaskResponse>;
  /** 手动触发自动化任务 {@link TriggerScheduledTaskRequest} {@link TriggerScheduledTaskResponse} */
  TriggerScheduledTask(data: TriggerScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<TriggerScheduledTaskResponse>;
  /** 解除外部 agent 与 managed agent 的绑定 {@link UnbindExternalAgentRequest} {@link UnbindExternalAgentResponse} */
  UnbindExternalAgent(data: UnbindExternalAgentRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindExternalAgentResponse>;
  /** 上传会话附件 {@link UploadSessionAttachmentRequest} {@link UploadSessionAttachmentResponse} */
  UploadSessionAttachment(data: UploadSessionAttachmentRequest, config?: AxiosRequestConfig): AxiosPromise<UploadSessionAttachmentResponse>;
}

export declare type Versions = ["2026-07-09"];

export default Workbuddyenterprise;
