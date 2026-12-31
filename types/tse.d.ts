/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 数据库探测信息 */
declare interface AIGWAISourceProbeInfo {
  /** 探测到的数据库服务端版本 */
  Version?: string;
  /** 本次探测的连接耗时（毫秒） */
  LatencyMs?: number;
}

/** aksk类型密钥 */
declare interface AIGWAKSKCredentialConfig {
  /** AccessKeyId */
  AccessKeyId?: string;
  /** SecretAccessKey */
  SecretAccessKey?: string;
}

/** 模型和供应商明细 */
declare interface AIGWAllowedModel {
  /** 模型名称。 */
  Model?: string;
  /** 模型供应商标识；请求按所属接口要求填写，历史响应可能省略。 */
  Provider?: string;
}

/** AI网关授权模型访问范围 */
declare interface AIGWAuthModelScopeItem {
  /** 授权主体 ID，如消费者组、消费者 */
  PrincipalId?: string;
  /** 授权主体名称，如消费者组、消费者 */
  PrincipalName?: string;
  /** 模型范围原始配置 */
  ModelScope?: AIGWModelScope;
  /** MAG 已展开、保序去重后的可用模型名称列表 */
  EffectiveModelNames?: string[];
  /** 最终生效的模型与供应商明细。 */
  EffectiveAllowedModels?: AIGWAllowedModel[] | null;
}

/** AI 网关 AUTO 智能路由配置 */
declare interface AIGWAutoRouteConfig {
  /** 默认模型服务 ID，属于该实例。意图未命中、低于置信度阈值或识别失败时转发到这里。 */
  DefaultModelServiceId: string;
  /** 运行时意图识别使用的模型服务 ID，须属于当前网关。 */
  IntentModelServiceId: string;
  /** 至少 2 条，意图不能重复，目标至少覆盖 2 个不同的模型服务。规则条数上限按网关实例的 AutoRouteRuleCount 配额校验。 */
  Rules: AIGWAutoRouteRule[];
  /** 创建和修改必填，0～1。 */
  ConfidenceThreshold: number;
  /** 默认模型服务名称。仅查询返回，保存时忽略。 */
  DefaultModelServiceName?: string | null;
  /** 意图识别模型服务名称。仅查询返回，保存时忽略。 */
  IntentModelServiceName?: string | null;
  /** 是否开启智能压缩，缺省 false。开启后平台按内置配置压缩工具结果内容，按内容形态自动选择压缩器，CCR 可找回原文；要求实例具备上下文压缩资格，不满足时返回 OperationDenied.OperationDenied。修改模型 API 时按完整替换，不传等同关闭；路由策略改为非 AUTO 时自动关闭。查询返回当前开关，生效进度见 CompressionStatus。 */
  CompressionEnabled?: boolean;
  /** 智能压缩状态，只读，仅查询返回，提交时忽略。取值：Disabled 未开启；Enabling 开启中（资源准备与配置下发进行中）；Enabled 已生效；Disabling 关闭中；Failed 失败（原因见 CompressionError）。 */
  CompressionStatus?: string;
  /** 智能压缩失败原因，只读，仅查询返回，提交时忽略。CompressionStatus 为 Failed 时为脱敏后的失败原因，最长 256 字符；其他状态为空字符串。 */
  CompressionError?: string;
}

/** AI 网关 AUTO 智能路由规则 */
declare interface AIGWAutoRouteRule {
  /** 目标模型服务 ID，必须属于该模型 API 的 ListModelServiceId。 */
  ModelServiceId: string;
  /** 内置意图代码，与 IntentId 二选一。枚举值：Coder： 代码编写Math： 数学计算Translation： 翻译Flash： 快速问答Complex： 复杂推理 */
  IntentCode?: string;
  /** 自定义意图 ID，与 IntentCode 二选一。 */
  IntentId?: string;
  /** 意图展示名。仅查询返回，保存时忽略。 */
  IntentName?: string | null;
  /** 目标模型服务名称。仅查询返回，保存时忽略。 */
  ModelServiceName?: string | null;
  /** 目标服务当前的指定模型名。仅查询返回，保存时忽略。 */
  ModelName?: string | null;
  /** 规则来源。不传时保存 Manual。枚举值：Recommend 智能推荐，Manual 手动添加。 */
  Source?: string;
}

/** AI网关 Basic Auth 凭证物料配置 */
declare interface AIGWBasicCredentialConfig {
  /** 密码 */
  Password?: string;
  /** 用户名 */
  Username?: string;
}

/** AI网关 Bearer Token 凭证配置 */
declare interface AIGWBearerTokenCredentialConfig {
  /** Token凭证 */
  Token?: string;
}

/** CAM类型密钥 */
declare interface AIGWCAMCredentialConfig {
  /** SecretId */
  SecretId?: string;
  /** SecretKey */
  SecretKey?: string;
}

/** 缓存感知路由候选模型服务 */
declare interface AIGWCacheAwareRouteCandidate {
  /** 模型服务ID */
  ModelServiceId?: string;
  /** 模型服务名称 */
  ModelServiceName?: string;
}

/** 缓存感知路由 */
declare interface AIGWCacheAwareRouteConfig {
  /** 前缀缓存感知路由模型服务列表 */
  Candidates?: AIGWCacheAwareRouteCandidate[];
}

/** AI网关消费者模型范围 */
declare interface AIGWConsumerModelScope {
  /** 消费者模型生效范围类型枚举值：INHERIT： 继承所在消费者组的生效模型范围ALLOWLIST： 自定义白名单，必须 ⊆ 所在组针对该资源的生效模型集合 */
  ScopeType?: string;
  /** 模型授权白名单列表 */
  AllowList?: string[];
  /** 模型和供应商明细 */
  AllowedModels?: AIGWAllowedModel[];
}

/** 跨服务降级配置 */
declare interface AIGWCrossServiceFallbackConfig {
  /** 触发条件枚举值：ServiceUnavailable： 服务不可用ConnectionTimeout： 连接超时RateLimited： 限流 */
  TriggerConditions: string[];
  /** fallback 服务链 */
  FallbackServiceChain: AIGWFallbackServiceItem[];
  /** 额度降级触发配置 */
  QuotaFallbackTrigger?: AIGWLLMQuotaFallbackTrigger;
}

/** AI 网关自定义脱敏规则 */
declare interface AIGWCustomDesensitizeRule {
  /** 规则名称，同一配置内唯一，最长 64 */
  Name: string;
  /** RE2 兼容的正则表达式 */
  Pattern: string;
  /** 日志场景为掩码格式，转发场景为占位符；最长 64 */
  MaskFormat: string;
  /** 单条自定义规则是否启用 */
  Enabled: boolean;
}

/** AI网关自定义 Header 凭证配置 */
declare interface AIGWCustomHeaderCredentialConfig {
  /** Header名 */
  HeaderName?: string;
  /** Header值 */
  HeaderValue?: string;
}

/** 降级服务元素 */
declare interface AIGWFallbackServiceItem {
  /** 模型服务 Id */
  ModelServiceId: string;
  /** 模型服务名 */
  ModelServiceName?: string;
}

/** AI 网关转发脱敏配置 */
declare interface AIGWForwardDesensitizeConfig {
  /** 转发脱敏配置总开关 */
  Enabled: boolean;
  /** 内置规则类型：Phone、IdCard、BankCard、Email、IP、Name */
  PredefinedRuleTypes?: string[];
  /** 自定义规则，最多 20 条 */
  CustomRules?: AIGWCustomDesensitizeRule[];
  /** 内置规则占位符格式，最长 32；为空时默认 [{type}] */
  PlaceholderFormat?: string;
  /** 脱敏失败处理：Reject（拒绝请求）或 Skip（跳过脱敏并转发） */
  OnFailure?: string;
}

/** AI 网关意图路由配置 */
declare interface AIGWIntentRoute {
  /** 意图识别模型id */
  IntentModelServiceId: string;
  /** 置信度 */
  ConfidenceThreshold: number;
  /** 默认服务id */
  DefaultModelServiceId: string;
  /** 规则 */
  Rules?: AIGWIntentRouteRule[];
  /** 默认路由目标 DefaultModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  DefaultStandardModelName?: string;
  /** 执行意图识别的 IntentModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  IntentStandardModelName?: string;
}

/** AI 网关意图路由规则 */
declare interface AIGWIntentRouteRule {
  /** 意图编码枚举值：Coder： 代码编写Math： 数学计算Translation： 翻译Flash： 快速问答Complex： 复杂推理 */
  IntentCode?: string;
  /** 模型服务id */
  ModelServiceId?: string;
  /** 意图ID */
  IntentId?: string;
  /** 意图名称 */
  IntentName?: string;
  /** 当前意图路由规则中目标 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
  /** 意图路由的二级路由配置 */
  Target?: AIGWIntentRouteTarget;
}

/** AI网关意图二级路由配置 */
declare interface AIGWIntentRouteTarget {
  /** 二级路由的策略 */
  SelectedTypes: string[];
  /** 权重路由配置 */
  WeightedConfig?: CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy[];
  /** 延迟路由配置 */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig;
}

/** AI网关 JWT 凭证物料配置 */
declare interface AIGWJWTCredentialConfig {
  /** 签名算法，取值：HS256 HS384 HS512 RS256 RS384 RS512 ES256 ES384 ES512 */
  Algorithm: string;
  /** JWT 消费者标识，iss claim */
  Key: string;
  /** RS/ES PEM 格式公钥，仅 Algorithm 为 RS256/RS384/RS512/ES256/ES384/ES512 时必填；HS* 时留空 */
  RSAPublicKey?: string;
  /** HS 对称密钥，仅 Algorithm 为 HS256/HS384/HS512 时必填；RS/ES* 时留空 */
  Secret?: string;
}

/** 路由匹配规则 */
declare interface AIGWKVMatch {
  /** 键 */
  Key: string;
  /** 值 */
  Value: string;
  /** 操作类型 */
  Operator: string;
}

/** AI网关LLM健康检查配置 */
declare interface AIGWLLMHealthCheckSetting {
  /** 检查失败阈值 */
  HealthCheckFailThreshold: number;
  /** 检查间隔 */
  HealthCheckIntervalSecond: number;
  /** 检查恢复阈值 */
  HealthCheckRecoverThreshold: number;
  /** 检查超时时间 */
  HealthCheckTimeout: number;
  /** 检查路径 */
  HealthCheckPath?: string;
}

/** 模型服务二级路由配置 */
declare interface AIGWLLMModelServiceSubRoute {
  /** 生效的路由算法类型：权重路由，模型名称路由、参数路由等Weighted/ModelName/Query (预留多个，暂时只能填写一个) */
  SelectedTypes: string[];
  /** 权重路由配置，最多10个 */
  WeightedConfig?: CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy[];
  /** 延迟路由 */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig;
  /** 指定模型路由（暂时只用在Token长度路由时的子路由选择） */
  ModelServiceConfig?: AIGWRouteModelServiceConfig;
}

/** 云原生网关模型API 配额降级触发条件信息 */
declare interface AIGWLLMQuotaFallbackTrigger {
  /** 配额感知阈值百分比（RPM 与 TPM 共用）取值范围：[0, 99] */
  ThresholdPercent?: number;
  /** 检查维度策略枚举值：AnyInsufficient： RPM 或 TPM 任一不足即触发AllInsufficient： RPM 和 TPM 同时不足才触发 */
  CheckDimension?: string;
}

/** 云原生网关模型LLM配额限制信息 */
declare interface AIGWLLMQuotaLimit {
  /** 该模型服务每分钟请求数上限，0 表示该维度不限 */
  RPMLimit?: number;
  /** 该模型服务每分钟 Token 数上限，0 表示该维度不限 */
  TPMLimit?: number;
  /** 并发数限流 */
  ConcurrentCountLimit?: number;
}

/** 延迟优先路由配置 */
declare interface AIGWLatencyPriorityConfig {
  /** 路由规则列表 */
  Rules: AIGWLatencyPriorityRouteRule[];
  /** 延迟指标枚举值：LLMLatency： LLM 延迟NetworkLatency： 网络延迟 */
  LatencyMetric: string;
  /** 路由策略枚举值：FastMode： 快速模式BalanceMode： 均衡模式 */
  RouteMode?: string;
  /** 网络延迟探测间隔单位：毫秒 */
  ProbeIntervalMs?: number;
  /** 网络延迟探测超时时间单位：毫秒 */
  ProbeTimeoutMs?: number;
}

/** AI 网关延迟优先路由模型服务 */
declare interface AIGWLatencyPriorityRouteRule {
  /** 模型服务id */
  ModelServiceId: string;
}

/** AI 网关模型服务单次请求输入字符长度限制。只拒绝超限输入，不做截断。计量为整个请求 JSON 的 Unicode 字符数。 */
declare interface AIGWLengthLimitConfig {
  /** 是否开启输入长度限制 */
  EnableInputLimit?: boolean;
  /** 最大输入长度字符数 */
  MaxInputChars?: number;
}

/** 负载均衡配置，仅服务来源（ServiceSource，SourceId 非空）场景生效。 */
declare interface AIGWLoadBalanceConfig {
  /** 负载均衡类型枚举值：RoundRobin： 轮询WeightedRoundRobin： 加权轮询LeastConnections： 最少连接Random： 随机默认值：RoundRobin */
  Algorithm?: string;
}

/** AI 网关日志输出配置 */
declare interface AIGWLogConfig {
  /** 是否开启请求 payload 记录日志 */
  EnableRequestLogPayloads?: boolean;
  /** 是否开启响应 payload 记录日志 */
  EnableResponseLogPayloads?: boolean;
  /** 日志记录的请求body的最大字节数取值范围：[512, 1048576]EnableRequestLogPayloads 为true时必填 */
  RequestLogPayloadMaxSize?: number;
  /** 日志记录的响应body的最大字节数取值范围：[512, 1048576]EnableResponseLogPayloads 为true时必填 */
  ResponseLogPayloadMaxSize?: number;
  /** 请求 payload access log 输出模式。MCP情况下不需要传入枚举值：raw： access log 中 body 记录客户端原始请求processed： access log 中 body 记录 AI 网关协议适配、改写、归一化后的 OpenAI-compatible 内容 */
  RequestLogPayloadMode?: string;
  /** 上游原始 payload access log 输出模式。MCP情况下不需要传入枚举值：raw： access log 中 body 记录客户端原始上游响应processed： access log 中 body 记录 AI 网关协议适配、改写、归一化后的 OpenAI-compatible 内容 */
  ResponseLogPayloadMode?: string;
  /** 请求 Body 大小裁剪策略枚举值：Bounded： 裁剪大小UnBounded： 不裁剪大小 */
  RequestLogPayloadTruncationPolicy?: string;
  /** 响应 Body 大小裁剪策略枚举值：Bounded： 裁剪大小UnBounded： 不裁剪大小 */
  ResponseLogPayloadTruncationPolicy?: string;
}

/** AI 网关日志脱敏配置 */
declare interface AIGWLogDesensitizeConfig {
  /** 日志脱敏配置总开关 */
  Enabled: boolean;
  /** 内置规则类型：Phone、IdCard、BankCard、Email、IP、Name */
  PredefinedRuleTypes?: string[];
  /** 自定义规则，最多 20 条 */
  CustomRules?: AIGWCustomDesensitizeRule[];
  /** 脱敏方向：Request、Response；为空时默认两者 */
  Scope?: string[];
}

/** AI网关入口按模型名称路由 */
declare interface AIGWModelNameRoute {
  /** 模型名称和别名列表；对象存在即启用 */
  ModelNames?: string[];
}

/** 模型名字重写规则 */
declare interface AIGWModelRewriteRule {
  /** 原始模型 */
  SourceModel?: string;
  /** 目标模型 */
  TargetModel?: string;
}

/** AI网关模型可用范围 */
declare interface AIGWModelScope {
  /** 范围类型枚举值：ALL： 允许全部访问ALLOWLIST： 允许访问的模型列表MAG： 模型访问组 */
  ScopeType?: string;
  /** 允许访问的模型列表，ScopeType=ALLOWLIST时设置 */
  AllowList?: string[];
  /** 模型访问组，ScopeType=MAG时设置 */
  MagRefs?: string[];
  /** 允许访问的模型与供应商列表；设置后以该列表作为模型范围。 */
  AllowedModels?: AIGWAllowedModel[];
  /** ALL 或 MAG 范围的统一时间窗，与 ModelTimeWindows 互斥。 */
  TimeWindow?: AIGWTimeWindowConfig;
  /** ALLOWLIST 范围内各模型与供应商组合的时间窗。 */
  ModelTimeWindows?: AIGWModelTimeWindow[];
}

/** 单个模型所配置的时间窗 */
declare interface AIGWModelTimeWindow {
  /** 模型名称。 */
  Model?: string;
  /** 模型供应商标识；请求按所属接口要求填写，历史响应可能省略。 */
  Provider?: string;
  /** 是否启用时间窗；false 表示不限制时间。 */
  Enabled?: boolean;
  /** 同一挂载点内的时间窗规则，满足任一规则即有效，最多 3 条。 */
  Rules?: AIGWTimeWindowRule[];
}

/** OAuth2 凭证物料配置 */
declare interface AIGWOAuthCredentialConfig {
  /** OAuth2 client_id */
  ClientId: string;
  /** OAuth2 client_secret */
  ClientSecret: string;
  /** OAuth2 授权回调地址 */
  RedirectURIs?: string;
}

/** OIDC 凭证物料配置 */
declare interface AIGWOIDCCredentialConfig {
  /** IdP 注册的 client_id */
  ClientId: string;
  /** IdP 注册的 client_secret */
  ClientSecret: string;
  /** IdP Issuer URL */
  IssuerURL: string;
  /** IdP 中该用户的 claim 值 */
  ConsumerClaimValue?: string;
}

/** 模型API请求优先级调度 */
declare interface AIGWPriorityScheduleConfig {
  /** 是否开启优先级调度枚举值：true： 是false： 否 */
  Enabled?: boolean;
}

/** AI网关 Query Param 凭证物料配置 */
declare interface AIGWQueryParamCredentialConfig {
  /** 参数名 */
  ParamName?: string;
  /** 参数值 */
  ParamValue?: string;
}

/** AI 网关Rerank场景最大文档数限制配置 */
declare interface AIGWRerankMaxDocumentsConfig {
  /** 启用最大文档数限制 */
  EnableMaxDocuments: boolean;
  /** Rerank场景最大文档数限制 */
  MaxDocumentValue?: number;
}

/** AI 网关指定模型路由（暂时只用在Token长度路由时的子路由选择） */
declare interface AIGWRouteModelServiceConfig {
  /** 模型服务名字 */
  ModelServiceName?: string;
}

/** 模型路由会话亲和配置 */
declare interface AIGWRouteSessionAffinityConfig {
  /** 是否开启会话亲和 */
  Enabled?: boolean;
  /** 亲和参数类型枚举值：header： 请求头consumer： 消费者 */
  SessionKeySource?: string;
  /** 亲和有效时间单位：秒（s） */
  TTLSeconds?: number;
  /** 请求头参数名 */
  HeaderName?: string;
}

/** AI GW Sensitive Word Route */
declare interface AIGWSensitiveWordRoute {
  /** 是否开启 */
  Enabled?: boolean;
  /** 模型API ID列表 */
  ModelServiceRefs?: string[];
  /** 查询接口会返回模型API的Name列表 */
  ModelServiceNames?: string[];
  /** 路由方式枚举值：Weighted： 权重路由ModelName： 按模型名称路由 */
  SelectedTypes?: string[];
  /** 权重路由配置 */
  WeightedConfig?: CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy[];
  /** 路由名称路由配置 */
  ModelNameConfig?: CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy[];
  /** 敏感词路由单模型直选时的标准模型名称。仅在 Enabled=true、SelectedTypes 为空且 ModelServiceRefs 只有一个模型服务时可设置；使用 Weighted 或 ModelName 策略时应在相应配置条目中填写。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
}

/** 简单密钥信息 */
declare interface AIGWSimpleSecretKey {
  /** 密钥ID */
  SecretKeyId?: string;
  /** 密钥名称 */
  Name?: string;
  /** 启用状态枚举值：Enable： 启动Disable： 禁用 */
  Status?: string;
  /** 密钥类型枚举值：ApiKey： ApiKey类型 */
  SecretType?: string;
  /** 创建时间参数格式：2026-09-03 14:11:05 */
  CreateTime?: string;
}

/** 智能负载均衡配置，仅服务来源（ServiceSource，SourceId 非空）场景生效。 */
declare interface AIGWSmartBalanceConfig {
  /** 负载均衡类型枚举值：LeastRequests： 最少运行请求LeastQueued： 最少排队请求LeastTTFT： 最少TTFTLeastTPOT： 最少TPOT */
  Algorithm?: string;
}

/** AI网关标签过滤 */
declare interface AIGWTagFilter {
  /** 匹配策略枚举值：AND： 并OR： 或 */
  MatchStrategy?: string;
  /** 标签 */
  Tags?: string[];
}

/** 对于ScopeType为ALL/MAG时的时间窗 */
declare interface AIGWTimeWindowConfig {
  /** 是否启用时间窗；false 表示不限制时间。 */
  Enabled?: boolean;
  /** 同一挂载点内的时间窗规则，满足任一规则即有效，最多 3 条。 */
  Rules?: AIGWTimeWindowRule[];
}

/** 单个时间窗规则 */
declare interface AIGWTimeWindowRule {
  /** 时间窗规则名称。 */
  Name?: string;
  /** 时间窗规则优先级，未指定时按 100 处理。 */
  Priority?: number;
  /** 生效星期列表，1 表示周一，7 表示周日。 */
  Weekdays?: number[];
  /** 规则开始时间，格式 HH:mm。 */
  StartTime?: string;
  /** 规则结束时间，格式 HH:mm。 */
  EndTime?: string;
  /** 只读；按网关时区计算当前是否命中规则，请求传入时忽略。 */
  CurrentHit?: boolean;
}

/** AI 网关token长度路由配置 */
declare interface AIGWTokenLengthRoute {
  /** 默认tokenizer编码器枚举值：o200k_base： OpenApi o200k_basecl100k_base： OpenApi cl100k_basep50k_base： OpenApi p50k_baser50k_base： OpenApi r50k_base */
  DefaultEncodingName?: string;
  /** token 计数失败、规则为空或未命中任何规则时执行的默认二级路由（暂时只能选择一个指定模型路由） */
  DefaultTarget?: AIGWLLMModelServiceSubRoute;
  /** 规则 */
  Rules?: AIGWTokenLengthRouteRule[];
}

/** AI 网关Token长度路由规则 */
declare interface AIGWTokenLengthRouteRule {
  /** token 长度下界，闭区间；0 合法 */
  MinTokenLength: number;
  /** token 长度上界，闭区间 */
  MaxTokenLength: number;
  /** 命中该分段后执行的二级路由 */
  Target: AIGWLLMModelServiceSubRoute;
}

/** 消费者私有 API Key 有效期配置。 */
declare interface APIKeyValidity {
  /** 有效期模式：Permanent（永久）、Date（指定日期）、Duration（相对期限）。必填，区分大小写。 */
  Mode: string;
  /** Mode=Date 时必填，格式 YYYY-MM-DD；按 TimeZone 当日最后一个有效整数秒计算。不允许其他模式携带，最终到期不得超过五个自然年。 */
  Date?: string;
  /** Mode=Duration 时必填，正整数；Unit=Day 时最大 1827、Month 时最大 60、Year 时最大 5，且最终到期不得超过五个自然年。其他模式禁止携带。 */
  Amount?: number;
  /** Mode=Duration 时必填，枚举 Day、Month、Year。其他模式禁止携带。 */
  Unit?: string;
  /** Mode=Date 或 Duration 时必填，IANA 时区，例如 Asia/Shanghai；不接受空值或 Local。Permanent 模式禁止携带。 */
  TimeZone?: string;
  /** 到期前提醒天数。有限期省略时默认 [30,7,1]；最多 10 个不重复的整数，范围 1–1827，按降序保存。关闭提醒请显式设置 DisableReminder=true。后端兼容空数组关闭提醒，但云 API 转发可能省略空数组，不能仅依赖 [] 表达关闭意图。Permanent 仅允许空提醒配置。 */
  ReminderDays?: number[] | null;
  /** 是否关闭临期提醒。true 时将提醒天数清空；须省略 ReminderDays 或传空数组，不允许与非空 ReminderDays 同时设置。false 或省略时沿用 ReminderDays 规则，有限期未传 ReminderDays 默认 [30,7,1]。本字段不修改密钥的有效期、启停状态或明文展示次数。 */
  DisableReminder?: boolean;
}

/** 云原生网关限流插件参数限流的精确Qps阈值 */
declare interface AccurateQpsThreshold {
  /** 全局配置ID */
  GlobalConfigId: string;
  /** qps阈值控制维度,包含:second、minute、hour、day、month、year */
  Unit: string;
}

/** AgentSkill AI Agent 技能定义 */
declare interface AgentSkill {
  /** agentID */
  Id?: string;
  /** skill名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 标签 */
  Tags?: string[];
  /** 样例 */
  Examples?: string[];
  /** 输入模式 */
  InputModes?: string[];
  /** 输出模式 */
  OutputModes?: string[];
  /** 版本 */
  Version?: string;
}

/** Apollo 环境配置参数 */
declare interface ApolloEnvParam {
  /** 环境名称 */
  Name: string;
  /** 环境内引擎的节点规格 ID-1C2G-2C4G兼容原spec-xxxxxx形式的规格ID */
  EngineResourceSpec: string;
  /** 环境内引擎的节点数量 */
  EngineNodeNum: number;
  /** 配置存储空间大小，以GB为单位 */
  StorageCapacity: number;
  /** VPC ID。在 VPC 的子网内分配一个 IP 作为 ConfigServer 的访问地址 */
  VpcId: string;
  /** 子网 ID。在 VPC 的子网内分配一个 IP 作为 ConfigServer 的访问地址 */
  SubnetId: string;
  /** 环境描述 */
  EnvDesc?: string;
}

/** 路由规则来源服务的请求规则配置详情 */
declare interface Argument {
  /** 类型 */
  Type?: string | null;
  /** key值 */
  Key?: string | null;
  /** 匹配条件参数 */
  Value?: ArgumentValue | null;
}

/** 被调服务配置表达式 */
declare interface ArgumentValue {
  /** 表达式类型 */
  Type: string | null;
  /** 匹配值 */
  Value: string | null;
  /** 值类型 */
  ValueType: string | null;
}

/** 指标伸缩行为 */
declare interface AutoScalerBehavior {
  /** 扩容行为配置 */
  ScaleUp?: AutoScalerRules;
  /** 缩容行为配置 */
  ScaleDown?: AutoScalerRules;
}

/** 扩容策略 */
declare interface AutoScalerPolicy {
  /** 类型，Pods */
  Type?: string;
  /** 数量 */
  Value?: number;
  /** 扩容周期 */
  PeriodSeconds?: number;
}

/** 指标伸缩的规则 */
declare interface AutoScalerRules {
  /** 稳定窗口时间，扩容时默认0，缩容时默认300 */
  StabilizationWindowSeconds?: number;
  /** 选择策略依据 */
  SelectPolicy?: string;
  /** 扩缩容策略 */
  Policies?: AutoScalerPolicy[];
}

/** 新建消费者时为消费者自动绑定API密钥时自动生成密钥的参数体。仅当 SecretBindType="AutoGenerate" 时必填，其他分支禁止携带，否则返回 InvalidParameterValue.CreateError。 */
declare interface AutoSecretKey {
  /** 密钥名称，2-60 字符。字符集与「密钥管理-新建密钥」一致（中英文、数字、下划线、短横线），禁止 -share 后缀，同网关内不可重名。 */
  Name: string | null;
  /** 密钥描述。长度 ≤ 200，可为空。 */
  Description?: string | null;
  /** 消费者私有 API Key 有效期配置，仅网关版本 >= 3.9.9 支持。省略时默认 90 天、Asia/Shanghai（可受服务端策略限制）；旧版本省略仍为永久，显式传入则拒绝。不可为 null；不接受客户端过期时间戳。 */
  Validity?: APIKeyValidity;
}

/** 灰度命中规则 */
declare interface BetaLabel {
  /** 键 */
  Key?: string;
  /** 值 */
  Value?: BetaLabelMatchString;
}

/** 命中匹配方式与值 */
declare interface BetaLabelMatchString {
  /** 类型枚举值：EXAT： 精确匹配 */
  Type?: string;
  /** 值 */
  Value?: string;
  /** 值类型枚举值：TEXT： 文本 */
  ValueType?: string;
}

/** 服务治理引擎绑定的kubernetes信息 */
declare interface BoundK8SInfo {
  /** 绑定的kubernetes集群ID */
  BoundClusterId: string;
  /** 绑定的kubernetes的集群类型，分tke和eks两种 */
  BoundClusterType: string;
  /** 服务同步模式，all为全量同步，demand为按需同步 */
  SyncMode?: string;
  /** 绑定的kubernetes集群所在地域 */
  BindRegion?: string;
}

/** CLB多可用区信息 */
declare interface CLBMultiRegion {
  /** 是否启用多可用区 */
  CLBMultiZoneFlag?: boolean;
  /** 主可用区信息 */
  CLBMasterZone?: string;
  /** 备可用区信息 */
  CLBSlaveZone?: string;
}

/** 消费者结构 */
declare interface CNAPIGwConsumer {
  /** 消费者 ID。 */
  ConsumerId: string;
  /** 名字 */
  Name: string;
  /** 创建时间 */
  CreateTime: string;
  /** 更新时间 yyyy-MM-dd hh:mm:ss */
  ModifyTime: string;
  /** 消费者优先级枚举值：High： 高优Medium： 中优Low： 低优 */
  Priority?: string;
  /** 描述 */
  Description?: string | null;
  /** 消费者分组 */
  ConsumerGroups?: CNAPIGwConsumerGroup[] | null;
  /** 同步状态枚举值：Fail： 失败 */
  SyncStatus?: string;
  /** 资源类型枚举值：ModelService： 模型服务Consumer： 消费者SecretKey： 密钥 */
  SourceType?: string;
  /** 同步版本 */
  SyncedVersion?: string;
  /** 消费者展示名称；目录同步对象可与登录名不同。 */
  DisplayName?: string;
  /** 消费者登录名称。 */
  UserName?: string;
  /** 目录消费者状态：active / disabled / soft_deleted。保留存量接口原始值，不转换为 AIGW 枚举。 */
  Status?: string;
  /** 消费者来源：manual / sync；保留目录隔离和同步对象只读规则。 */
  Origin?: string;
  /** 产生该消费者的同步源 ID；手工消费者可为空。 */
  SyncSourceId?: string;
  /** 对象在外部目录中的稳定标识；手工消费者可为空。 */
  ExternalId?: string;
  /** 模型可用范围 */
  ModelScope?: AIGWModelScope;
  /** 生效的模型 + 供应商明细 */
  EffectiveAllowedModels?: AIGWAllowedModel[];
  /** 从消费者组继承的模型范围 */
  ConsumerInheritModelScope?: AIGWConsumerModelScope;
}

/** 消费者组结构 */
declare interface CNAPIGwConsumerGroup {
  /** 分组id */
  ConsumerGroupId: string;
  /** 名字 */
  Name: string;
  /** 状态Disable/Enable */
  Status: string;
  /** 描述 */
  Description: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 yyyy-MM-dd hh:mm:ss */
  ModifyTime?: string;
  /** 绑定的消费者数量 */
  BindCount?: number | null;
  /** 同步状态枚举值：Fail： 失败Succes： 成功 */
  SyncStatus?: string;
  /** 资源类型枚举值：Public： 公共Private： 私有SourceDeleted： 资源已删除 */
  SourceType?: string;
  /** 同步版本 */
  SyncedVersion?: string;
  /** 只读保留的组织部门外部标识，仅 SoftDeleted 对象返回；用于后续删除检查，不在基础信息页面展示。 */
  ExternalId?: string;
  /** 组的模型可用范围 */
  ModelScope?: AIGWModelScope;
  /** 生效的模型 + 供应商明细 */
  EffectiveAllowedModels?: AIGWAllowedModel[];
}

/** 分组列表 */
declare interface CNAPIGwConsumerGroupList {
  /** 总数 */
  TotalCount?: number;
  /** 消费者分组信息 */
  ConsumerGroups?: CNAPIGwConsumerGroup[];
}

/** 消费者列表 */
declare interface CNAPIGwConsumerList {
  /** 总数 */
  TotalCount?: number;
  /** 消费者列表 */
  Consumers?: CNAPIGwConsumer[] | null;
}

/** 创建资源通用结果 */
declare interface CNAPIGwCreateCommonResult {
  /** 对应的id 值 */
  ID?: string;
  /** 是否成功 */
  Success?: boolean;
  /** 数据库来源创建/修改时的连通性复测结果 */
  Probe?: AIGWAISourceProbeInfo;
}

/** 密钥信息 */
declare interface CNAPIGwSecretKey {
  /** 绑定数 */
  BindCount?: number;
  /** 是否可以绑定 */
  CanBind?: boolean | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 描述 */
  Description?: string | null;
  /** 密钥生成方式。枚举值：System： 系统自动生成Custom： 用户自定义KMS： 使用 KMS 密钥 */
  GenerateType?: string;
  /** JWT凭证配置 */
  JWTCredentialConfig?: AIGWJWTCredentialConfig;
  /** KMS凭证名字 */
  KmsKeyName?: string | null;
  /** KMS凭证版本 */
  KmsKeyVersion?: string | null;
  /** 修改时间 */
  ModifyTime?: string;
  /** 密钥名字 */
  Name?: string;
  /** OAuth凭证配置 */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig;
  /** OIDC凭证配置 */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig;
  /** secret key provider方枚举值：Dify： Dify */
  Provider?: string;
  /** 密钥归属资源类型。枚举值：Consumer： 消费者ModelService： 模型服务 */
  ResourceType?: string;
  /** 密钥id */
  SecretKeyId?: string;
  /** 密钥协议类型。 */
  SecretType?: string;
  /** 密钥明文 */
  SecretValue?: string;
  /** 状态。枚举值：Enable： 启用Disable： 禁用 */
  Status?: string;
  /** 同步状态 */
  SyncStatus?: string;
  /** 来源类型 */
  SourceType?: string;
  /** 已同步版本 */
  SyncedVersion?: string;
  /** AK/SK凭证配置 */
  AKSKCredentialConfig?: AIGWAKSKCredentialConfig;
  /** CAM凭证配置 */
  CAMCredentialConfig?: AIGWCAMCredentialConfig;
  /** Bearer Token凭证配置 */
  BearerTokenCredentialConfig?: AIGWBearerTokenCredentialConfig;
  /** Basic Auth凭证配置 */
  BasicCredentialConfig?: AIGWBasicCredentialConfig;
  /** 自定义Header凭证配置 */
  CustomHeaderCredentialConfig?: AIGWCustomHeaderCredentialConfig;
  /** 自定义Query参数凭证配置 */
  QueryParamCredentialConfig?: AIGWQueryParamCredentialConfig;
  /** 该消费者密钥绑定的模型密钥列表 */
  BoundModelSecretKeys?: AIGWSimpleSecretKey[];
  /** 绑定了该模型密钥的消费者密钥列表 */
  BoundConsumerSecretKeys?: AIGWSimpleSecretKey[];
  /** 可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。凭证内容生成方式：System 自动生成、Custom 自定义、KMS。旧 GenerateType=AutoWithConsumer 映射为 System；其他值保持原 GenerateType，未知值由前端显示“未知”。不改写原 GenerateType。 */
  CredentialGenerateType?: string;
  /** 可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。创建来源：Manual 手动新建、AutoWithConsumer 随消费者自动新建、Batch 批量新建。按持久化 BatchId 和原 GenerateType 判定，不按名称前缀猜测。 */
  CreationSource?: string;
  /** 可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。批量创建填原批次 ID，非批量为空字符串。来源关联随密钥保留，不因批次结果过期而消失；此字段不表示批次结果或明文仍可读取。 */
  BatchId?: string;
  /** 最后一个有效整数秒，UTC RFC3339；其后一秒起到期。永久或不适用时为空字符串。 */
  ExpireTime?: string;
  /** 到期日，按 ExpireTimeZone 返回 YYYY-MM-DD；永久或不适用时为空字符串。 */
  ExpireDate?: string;
  /** 到期时间的 IANA 时区，如 Asia/Shanghai；永久或不适用时为空字符串。 */
  ExpireTimeZone?: string;
  /** 到期前提醒天数，降序排列；无提醒、永久或不适用时为空数组。 */
  ReminderDays?: number[];
  /** 有效期乐观锁版本，修改时作为 ExpectedExpireVersion 传回；不适用时为 0。 */
  ExpireVersion?: number;
  /** 有效期状态：NotApplicable、Permanent、Valid、ExpiringSoon、Expired；ExpiringSoon 表示剩余有效期不超过 7 天。 */
  ExpirationStatus?: string;
  /** 有效期配置同步状态：NotApplicable、Pending、CPApplied、Failed。CPApplied 表示控制面应用完成，不代表全部数据面已确认。 */
  ExpirationSyncStatus?: string;
  /** 禁用原因：空字符串、Manual、Expired、Unknown。 */
  DisableReason?: string;
  /** 恢复启用时间，UTC RFC3339；无记录或不适用时为空字符串。 */
  RecoveryTime?: string;
  /** 是否允许通过专用查看接口读取 API Key 明文；综合密钥状态、到期状态与当前调用方权限判断。 */
  CanRevealSecretValue?: boolean;
}

/** 密钥列表 */
declare interface CNAPIGwSecretKeyList {
  /** 密钥列表 */
  SecretKeys?: CNAPIGwSecretKey[];
  /** 总数 */
  TotalCount?: number;
  /** 当前可见且启用的、7 天内到期的消费者私有 API Key 数量；按基础筛选统计，不受分页及 ExpirationStatus 筛选影响。不适用时为 0。 */
  ExpiringSoonCount?: number;
}

/** 灰度规则 Priority - Rule */
declare interface CanaryPriorityRule {
  /** 优先级 */
  Priority?: number;
  /** 灰度规则配置 */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule;
}

/** 证书信息 */
declare interface CertificateInfo {
  /** 唯一id */
  Id?: string;
}

/** 灰度规则列表 */
declare interface CloudAPIGatewayCanaryRuleList {
  /** 灰度规则 */
  CanaryRuleList?: CloudNativeAPIGatewayCanaryRule[];
  /** 总数 */
  TotalCount?: number;
}

/** 含百分比流量配置的服务 */
declare interface CloudNativeAPIGatewayBalancedService {
  /** 服务 ID，作为入参时，必填 */
  ServiceID?: string;
  /** 服务名称，作为入参时，无意义 */
  ServiceName?: string;
  /** Upstream 名称，作为入参时，无意义 */
  UpstreamName?: string;
  /** 百分比，10 即 10%，范围0-100 */
  Percent?: number;
}

/** 灰度规则 */
declare interface CloudNativeAPIGatewayCanaryRule {
  /** 优先级，值范围为 0 到 100；值越大，优先级越高；不同规则间优先级不可重复 */
  Priority: number;
  /** 是否启用规则 */
  Enabled: boolean;
  /** 参数匹配条件 */
  ConditionList?: CloudNativeAPIGatewayCanaryRuleCondition[];
  /** 服务的流量百分比配置 */
  BalancedServiceList?: CloudNativeAPIGatewayBalancedService[] | null;
  /** 归属服务 ID */
  ServiceId?: string;
  /** 归属服务名称 */
  ServiceName?: string;
  /** 灰度规则类别Standard｜Lane */
  RuleType?: string;
  /** 全链路灰度策略多个条件之间的匹配方式，与AND，或OR */
  MatchType?: string;
  /** 泳道组ID */
  GroupId?: string;
  /** 泳道组名称 */
  GroupName?: string;
  /** 泳道ID */
  LaneId?: string;
  /** 泳道名称 */
  LaneName?: string;
  /** 泳道匹配规则：严格STRICT｜宽松PERMISSIVE */
  MatchMode?: string;
  /** 泳道标签 */
  LaneTag?: string;
}

/** 灰度规则中的条件配置 */
declare interface CloudNativeAPIGatewayCanaryRuleCondition {
  /** 条件类型，支持 path, method, query, header, cookie, body 和 system。 */
  Type: string;
  /** 参数名 */
  Key?: string;
  /** 操作符，支持 "le", "eq", "lt", "ne", "ge", "gt", "regex", "exists", "in", "not in", "prefix" ,"exact", "regex" 等 */
  Operator?: string;
  /** 目标参数值 */
  Value?: string;
  /** 分隔符，当 Operator 为 in 或者 not in 时生效。支持值为英文逗号，英文分号，空格，换行符。 */
  Delimiter?: string;
  /** 网关全局配置 Id */
  GlobalConfigId?: string;
  /** 网关全局配置名称 */
  GlobalConfigName?: string;
}

/** 云原生API网关配置信息。 */
declare interface CloudNativeAPIGatewayConfig {
  /** 控制台类型。 */
  ConsoleType?: string;
  /** HTTP链接地址。 */
  HttpUrl?: string;
  /** HTTPS链接地址。 */
  HttpsUrl?: string;
  /** 网络类型, Open|Internal。 */
  NetType?: string;
  /** 管理员用户名。 */
  AdminUser?: string;
  /** 管理员密码。 */
  AdminPassword?: string;
  /** 网络状态, Open|Closed|Updating */
  Status?: string;
  /** 网络访问策略 */
  AccessControl?: NetworkAccessControl | null;
  /** 内网子网 ID */
  SubnetId?: string;
  /** 内网VPC ID */
  VpcId?: string;
  /** 负载均衡的描述 */
  Description?: string;
  /** 负载均衡的规格类型 */
  SlaType?: string;
  /** clb规格名称 */
  SlaName?: string;
  /** clb vip */
  Vip?: string;
  /** 带宽 */
  InternetMaxBandwidthOut?: number;
  /** 是否多可用区 */
  MultiZoneFlag?: boolean;
  /** 主可用区 */
  MasterZoneId?: string;
  /** 备可用区 */
  SlaveZoneId?: string;
  /** 主可用区名称 */
  MasterZoneName?: string;
  /** 备可用区名称 */
  SlaveZoneName?: string;
  /** 网络 id */
  NetworkId?: string;
  /** 是否为新 ipv6 CLB */
  IPV6FullChain?: boolean;
  /** 负载均衡个性化配置内容 */
  CustomizedConfigContent?: string;
  /** 是否开启了HTTPS强制跳转 */
  ForceHTTPSRedirect?: boolean;
  /** HTTPS强制跳转任务的状态枚举值：Finished： 任务完成Updating： 任务更新中Failed： 任务失败 */
  ForceHTTPSRedirectTaskStatus?: string;
  /** 能否配置HTTPS强制跳转 */
  ForceHTTPSRedirectConfigurable?: boolean;
  /** 云防火墙终端节点 ID，空表示未绑定。只在公网 IPv4 上回显 ACL，不查询 CLB。 */
  CloudFirewallEndPointId?: string | null;
  /** 云防火墙终端节点服务 ID，空表示未绑定。只在公网 IPv4 上回显 ACL，不查询 CLB。 */
  CloudFirewallEndPointServiceId?: string | null;
  /** 内网 CLB 类型：L4 / L7（ResolveAclLoadBalancerType 权威口径） */
  LoadBalancerType?: string | null;
  /** 是否可切换类型（云梯=false、状态非 Open=false） */
  LoadBalancerTypeEditable?: boolean | null;
}

/** LLM 模型 API */
declare interface CloudNativeAPIGatewayLLMModelAPI {
  /** 模型 API ID。 */
  Id?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** AI 网关 LLM 模型 API 的唯一标识名称，格式规则：2-50 字符，支持英文、数字、下划线。 */
  Name?: string;
  /** 选择业务场景,xa0 选项：Chat（聊天）。 */
  SceneType?: string;
  /** 业务场景对应的请求协议，选项：OpenAI（目前只支持 OpenAI）。 */
  RequestProtocol?: string;
  /** 路由列表 */
  RouteList?: DefaultKongRoute[];
  /** 为API设置统一的前缀，格式：以/开头，支持字母、数字、短横线。 */
  BasePath?: string;
  /** 路径简化，启用时：客户端请求路径 → 移除Base Path → 后端接收简洁路径禁用时：客户端请求路径 → 完整传递给后端。 */
  StripPath?: boolean;
  /** 模型 API 的相关描述。 */
  Description?: string;
  /** 模型服务Id */
  ModelServiceId?: string;
  /** 模型服务名称 */
  ModelServiceName?: string;
  /** 模型服务路由策略（是指如何路由到模型服务） */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute;
  /** HTTP 请求头匹配规则，用于按请求头路由到不同模型服务。 */
  MatchHeaders?: AIGWKVMatch[];
  /** 是否开启跨服务fallback */
  EnableCrossServiceFallback?: boolean;
  /** 跨服务fallback配置详情 */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig;
  /** 是否展示模型API */
  DescribeCloudNativeAPIGatewayLLMModelAPI?: boolean;
  /** 标签 */
  TagFilter?: AIGWTagFilter;
  /** 日志显示相关开关 */
  LogConfig?: AIGWLogConfig;
  /** 日志脱敏规则 */
  LogDesensitizeConfig?: AIGWLogDesensitizeConfig;
  /** 转发脱敏规则 */
  ForwardDesensitizeConfig?: AIGWForwardDesensitizeConfig;
  /** rerank documents 上限 */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig;
  /** 敏感词路由配置 */
  SensitiveWordRoute?: AIGWSensitiveWordRoute;
  /** 消费者组模型范围 */
  ConsumerGroupModelScopes?: AIGWAuthModelScopeItem[];
  /** 消费者继承的模型范围 */
  ConsumerInheritModelScope?: AIGWConsumerModelScope;
  /** 消费者密钥模型范围 */
  SecretKeyModelScopes?: AIGWAuthModelScopeItem[];
  /** 模型API是否支持Playground调试 */
  PlaygroundAvailable?: boolean;
  /** 请求优先级配置 */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig;
  /** 消费者模型范围 */
  ConsumerDirectModelScopes?: AIGWAuthModelScopeItem[];
  /** 模型 API 当前配置的入口模型名路由规则，根据请求体顶层 model 字段匹配 ModelNames 中的名称或别名；未配置时不启用该入口路由规则。 */
  ModelNameRoute?: AIGWModelNameRoute;
  /** 单模型 API 当前配置的顶层标准模型名称，仅适用于其关联的 TIONE 模型服务；为空表示未配置。多模型场景的标准模型名称在各路由或降级条目中返回。 */
  StandardModelName?: string;
}

/** LLM-单模型内降级规则 */
declare interface CloudNativeAPIGatewayLLMModelFallbackRule {
  /** 备选模型，主模型不可用时将依次按顺序尝试。 */
  FallbackModels?: string[];
}

/** LLM-模型参数检查信息 */
declare interface CloudNativeAPIGatewayLLMModelParamCheckInfo {
  /** 允许的模型列表。 */
  AllowModelList?: string[];
  /** 模型参数校验失败时的处理策略，选项：Return404（返回404）、FallBackToDefaultModel（使用默认模型降级）。 */
  ModelValidationFailureStrategy?: string;
}

/** LLM 模型服务 */
declare interface CloudNativeAPIGatewayLLMModelService {
  /** 模型服务 ID。 */
  Id?: string;
  /** 模型服务名称。 */
  Name?: string;
  /** 创建时间。 */
  CreateTime?: string;
  /** 修改时间。 */
  ModifyTime?: string;
  /** 服务类型，目前只支持xa0LLMService。 */
  ServiceType?: string;
  /** 选择模型提供商, 选项：OpenAI、Anthropic、Azure OpenAI、自定义HTTP。 */
  ModelProvider?: string;
  /** API协议标准，根据供应商动态变化：OpenAI→OpenAI/v1，Anthropic→Anthropic/v1等 */
  ModelProtocol?: string;
  /** 自定义的模型请求 URL。 */
  UpstreamURL?: string;
  /** 模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。 */
  ModelSelector?: string;
  /** 默认模型，模型选择方式为 Specify 时必填。 */
  DefaultModel?: string;
  /** 开启模型降级，模型选择方式为 Specify 时必填。 */
  EnableModelFallback?: boolean;
  /** 可以配置备用模型规则，EnableSpecifyModelFallbackxa0为 true 时必填。 */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule;
  /** 开启模型参数校验，是否校验客户端传递的 model 参数,xa0模型选择方式为 PassThrough 时必填。 */
  EnableModelParamCheck?: boolean;
  /** 模型检验信息，EnableModelParamCheckxa0为 true 时必填。 */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo;
  /** 描述。 */
  Description?: string;
  /** 连接超时时间取值范围：[1, 3600000]单位：毫秒默认值：10000 */
  ConnectTimeout?: number;
  /** 写入超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000 */
  WriteTimeout?: number;
  /** 读取超时时间取值范围：[1, 3600000]单位：毫秒 */
  ReadTimeout?: number;
  /** 重试次数取值范围：[0, 5]单位：次默认值：0 */
  Retries?: number;
  /** 路径拼接模式枚举值：FixedPath： 固定路径AutoConcat： 自动拼接 */
  UpstreamUrlMode?: string;
  /** sni */
  SNI?: string;
  /** 配额限制 */
  QuotaLimit?: AIGWLLMQuotaLimit;
  /** 标签 */
  Tags?: string;
  /** 绑定的模型服务秘钥 */
  SecretKeyIds?: string[];
  /** 模型改写规则 */
  ModelRewriteRules?: AIGWModelRewriteRule[];
  /** 服务来源 */
  SourceId?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 服务名称 */
  ServiceName?: string;
  /** 命名空间 */
  Protocol?: string;
  /** 扩展参数 */
  ExtParams?: KeyValue[];
  /** 模型自定义供应商名称 */
  CustomProviderName?: string;
  /** 是否开启密钥轮转 */
  KeyRotationEnabled?: boolean;
  /** 密钥轮转周期单位：天 */
  KeyRotationPeriodDays?: number;
  /** 外部服务来源ID */
  ExternalInstanceId?: string;
  /** 负载均衡配置。 */
  LoadBalanceConfig?: AIGWLoadBalanceConfig;
  /** 是否可以发布到广场 */
  CanPublish?: boolean;
  /** 发布状态枚举值：Unpublished： 未发布Published： 已发布 */
  PublishStatus?: string;
  /** 同步状态枚举值：Success： 成功Fail： 失败 */
  SyncStatus?: string;
  /** 资源类型枚举值：Public： 公共Private： 私有SourceDeleted： 资源删除 */
  SourceType?: string;
  /** 同步版本 */
  SyncedVersion?: string;
  /** 模型服务状态枚举值：Online： 已上线Offline： 已下线Error： 健康检查异常 */
  Status?: string;
  /** 是否启用健康检查 */
  EnableHealthCheck?: boolean;
  /** 健康检查配置 */
  HealthCheck?: AIGWLLMHealthCheckSetting;
  /** 内容长度限制配置 */
  LengthLimitConfig?: AIGWLengthLimitConfig;
  /** 智能负载均衡配置。 */
  SmartBalance?: AIGWSmartBalanceConfig;
  /** 模型自定义供应商 ID */
  CustomProviderId?: string;
}

/** 模型服务路由配置 */
declare interface CloudNativeAPIGatewayLLMModelServiceRoute {
  /** 生效的路由策略，数组中必须恰好填写一项。顶层支持 Weighted（权重）、ModelName（模型名称）、IntentRoute（意图识别）、LatencyPriority（延迟优先）、TokenLengthRoute（Token 长度）、CacheAwareRoute（缓存感知）和 Auto（智能路由）。TokenLengthRoute 的二级目标支持 ModelService（固定模型服务）、Weighted 和 LatencyPriority。选择 Auto 时须填写 AutoRouteConfig，网关版本须为 3.9.9 或更高并支持智能路由。开启 AUTO 智能压缩时，场景须为文本生成（Chat）。 */
  SelectedTypes: string[];
  /** 权重路由配置，最多10个 */
  WeightedConfig?: CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy[];
  /** 模型名称路由配置，最多10个 */
  ModelNameConfig?: CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy[];
  /** 意图识别 */
  IntentRouteConfig?: AIGWIntentRoute;
  /** 延迟路由 */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig;
  /** 前缀缓存感知路由 */
  CacheAwareRouteConfig?: AIGWCacheAwareRouteConfig;
  /** token 长度路 */
  TokenLengthRouteConfig?: AIGWTokenLengthRoute;
  /** 路由会话亲和配置 */
  RouteSessionAffinityConfig?: AIGWRouteSessionAffinityConfig;
  /** AUTO 智能路由配置。SelectedTypes 为 Auto 时必填。 */
  AutoRouteConfig?: AIGWAutoRouteConfig;
  /** 模型名称匹配是否忽略大小写。开启后按 ModelName 路由时，请求模型名与 MatchModelName 规则比较不区分大小写。仅网关版本 >= 3.9.9 支持，低版本返回该字段为 null。 */
  CaseInsensitive?: boolean | null;
}

/** 模型服务模型名称路由策略 */
declare interface CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy {
  /** 模型服务id */
  ModelServiceId: string;
  /** 匹配模型服务 */
  MatchModelName: string;
  /** 重写模型 */
  RewriteModelName?: string;
  /** 当前模型名称匹配路由条目中 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
}

/** 权重路由配置 */
declare interface CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy {
  /** 模型服务id */
  ModelServiceId: string;
  /** 权重值 */
  Weight: number;
  /** 当前权重路由条目中 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
}

/** 云原生API网关节点信息。 */
declare interface CloudNativeAPIGatewayNode {
  /** 云原生网关节点 id */
  NodeId?: string;
  /** 节点 ip */
  NodeIp?: string;
  /** Zone id */
  ZoneId?: string;
  /** Zone */
  Zone?: string;
  /** 分组ID */
  GroupId?: string;
  /** 分组名 */
  GroupName?: string;
  /** 状态 */
  Status?: string;
  /** 节点权重 */
  Weight?: number;
  /** 是否默认权重 */
  IsDefaultWeight?: boolean;
  /** 节点类型 */
  NodeType?: string;
}

/** 云原生API网关节点配置。 */
declare interface CloudNativeAPIGatewayNodeConfig {
  /** 节点配置, 1c2g|2c4g|4c8g|8c16g。 */
  Specification: string;
  /** 节点数量，2-9。 */
  Number: number;
}

/** 云原生网关Tse 限流插件配置 */
declare interface CloudNativeAPIGatewayRateLimitDetail {
  /** 插件启用状态 */
  Enabled?: boolean;
  /** qps阈值 */
  QpsThresholds?: QpsThreshold[];
  /** 需要进行流量控制的请求路径 */
  Path?: string;
  /** 需要进行流量控制的请求头Key */
  Header?: string;
  /** 限流依据ip service consumer credential path header */
  LimitBy?: string;
  /** 外部redis配置 */
  ExternalRedis?: ExternalRedis;
  /** 全局配置中的redis配置 */
  GlobalConfigId?: string;
  /** 计数器策略 local 单机redis 默认redisexternal_redis 外部redis */
  Policy?: string;
  /** 响应配置，响应策略为text */
  RateLimitResponse?: RateLimitResponse;
  /** 请求转发地址 */
  RateLimitResponseUrl?: string;
  /** 响应策略url请求转发text 响应配置default 直接返回 */
  ResponseType?: string;
  /** 是否隐藏限流客户端响应头 */
  HideClientHeaders?: boolean;
  /** 排队时间 */
  LineUpTime?: number;
  /** 是否开启请求排队 */
  IsDelay?: boolean;
  /** 基础限流 */
  BasicLimitQpsThresholds?: QpsThreshold[] | null;
  /** 参数限流的规则 */
  LimitRules?: LimitRule[] | null;
}

/** 网关实例策略 */
declare interface CloudNativeAPIGatewayStrategy {
  /** 策略ID */
  StrategyId?: string;
  /** 策略名称 */
  StrategyName?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  ModifyTime?: string;
  /** 策略描述 */
  Description?: string;
  /** 弹性伸缩配置 */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig;
  /** 网关实例ID */
  GatewayId?: string;
  /** 定时伸缩配置 */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig;
  /** 最大节点数 */
  MaxReplicas?: number | null;
}

/** 弹性伸缩策略 */
declare interface CloudNativeAPIGatewayStrategyAutoScalerConfig {
  /** 最大副本数 */
  MaxReplicas?: number;
  /** 指标列表 */
  Metrics?: CloudNativeAPIGatewayStrategyAutoScalerConfigMetric[] | null;
  /** 是否开启指标伸缩 */
  Enabled?: boolean | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 修改时间 */
  ModifyTime?: string | null;
  /** 弹性策略ID */
  StrategyId?: string | null;
  /** 指标配置ID */
  AutoScalerId?: string | null;
  /** 指标伸缩行为配置 */
  Behavior?: AutoScalerBehavior | null;
}

/** 弹性伸缩配置指标 */
declare interface CloudNativeAPIGatewayStrategyAutoScalerConfigMetric {
  /** 指标类型- Resource */
  Type?: string;
  /** 指标资源名称- cpu- memory */
  ResourceName?: string;
  /** 指标目标类型，目前只支持百分比Utilization */
  TargetType?: string;
  /** 指标目标值 */
  TargetValue?: number;
}

/** 策略绑定的网关分组信息 */
declare interface CloudNativeAPIGatewayStrategyBindingGroupInfo {
  /** 网关分组ID */
  GroupId?: string;
  /** 节点配置 */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig;
  /** 绑定时间 */
  BindTime?: string;
  /** 网关分组名称 */
  GroupName?: string;
  /** 绑定状态 */
  Status?: string;
}

/** 定时伸缩策略配置 */
declare interface CloudNativeAPIGatewayStrategyCronScalerConfig {
  /** 是否开启定时伸缩 */
  Enabled?: boolean | null;
  /** 定时伸缩配置参数列表 */
  Params?: CloudNativeAPIGatewayStrategyCronScalerConfigParam[] | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 修改时间 */
  ModifyTime?: string | null;
  /** 弹性策略ID */
  StrategyId?: string | null;
}

/** 定时伸缩配置参数 */
declare interface CloudNativeAPIGatewayStrategyCronScalerConfigParam {
  /** 定时伸缩周期 */
  Period?: string;
  /** 定时伸缩开始时间 */
  StartAt?: string;
  /** 定时伸缩目标节点数，不超过指标伸缩中定义的最大节点数 */
  TargetReplicas?: number;
  /** 定时伸缩cron表达式，无需输入 */
  Crontab?: string;
}

/** 云原生API网关vpc配置。 */
declare interface CloudNativeAPIGatewayVpcConfig {
  /** 私有网络ID。 */
  VpcId?: string;
  /** 子网ID。 */
  SubnetId?: string;
}

/** 配置文件 */
declare interface ConfigFile {
  /** 配置文件id */
  Id?: number;
  /** 配置文件名称 */
  Name?: string;
  /** 配置文件命名空间 */
  Namespace?: string;
  /** 配置文件组 */
  Group?: string;
  /** 配置文件内容 */
  Content?: string;
  /** 配置文件格式 */
  Format?: string;
  /** 配置文件注释 */
  Comment?: string;
  /** 配置文件状态 */
  Status?: string;
  /** 配置文件标签数组 */
  Tags?: ConfigFileTag[];
  /** 配置文件创建时间 */
  CreateTime?: string;
  /** 配置文件创建者 */
  CreateBy?: string;
  /** 配置文件修改时间 */
  ModifyTime?: string;
  /** 配置文件修改者 */
  ModifyBy?: string;
  /** 配置文件发布时间 */
  ReleaseTime?: string;
  /** 配置文件发布者 */
  ReleaseBy?: string;
  /** 配置文件类型 */
  ConfigFileSupportedClient?: number;
  /** 配置文件持久化 */
  ConfigFilePersistent?: ConfigFilePersistent;
  /** 是否开启加密算法 */
  Encrypted?: boolean;
  /** 加密算法 */
  EncryptAlgo?: string;
}

/** 配置文件组 */
declare interface ConfigFileGroup {
  /** 配置文件组id */
  Id?: number;
  /** 配置文件组名称 */
  Name?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 备注 */
  Comment?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 创建者 */
  CreateBy?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 修改者 */
  ModifyBy?: string;
  /** 文件数 */
  FileCount?: number;
  /** 关联用户，link_users */
  UserIds?: string[];
  /** 组id，link_groups */
  GroupIds?: string[];
  /** remove_link_users */
  RemoveUserIds?: string[];
  /** remove_link_groups */
  RemoveGroupIds?: string[];
  /** 是否可编辑 */
  Editable?: boolean;
  /** 归属者 */
  Owner?: string;
  /** 部门 */
  Department?: string;
  /** 业务 */
  Business?: string;
  /** 配置文件组标签 */
  ConfigFileGroupTags?: ConfigFileGroupTag[];
}

/** 配置文件标签 */
declare interface ConfigFileGroupTag {
  /** key-value 键 */
  Key?: string;
  /** key-value 值 */
  Value?: string;
}

/** 配置文件持久化 */
declare interface ConfigFilePersistent {
  /** 文件编码 */
  Encoding?: string;
  /** 文件下发路径 */
  Path?: string;
  /** 文件后置命令 */
  PostCmd?: string;
}

/** 发布详情 */
declare interface ConfigFilePublishInfo {
  /** 发布名称 */
  ReleaseName?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 发布组 */
  Group?: string;
  /** 文件名 */
  FileName?: string;
  /** 内容 */
  Content?: string;
  /** 描述 */
  Comment?: string;
  /** 格式 */
  Format?: string;
  /** 创建者 */
  CreateBy?: string;
  /** 修改者 */
  ModifyBy?: string;
  /** 标签 */
  Tags?: ConfigFileTag[];
}

/** 配置文件发布 */
declare interface ConfigFileRelease {
  /** 配置文件发布id */
  Id?: number;
  /** 配置文件发布名称 */
  Name?: string;
  /** 配置文件发布命名空间 */
  Namespace?: string;
  /** 配置文件发布组 */
  Group?: string;
  /** 配置文件发布文件名称 */
  FileName?: string;
  /** 配置文件发布内容 */
  Content?: string;
  /** 配置文件发布注释 */
  Comment?: string;
  /** 配置文件发布Md5 */
  Md5?: string;
  /** 配置文件发布版本 */
  Version?: number;
  /** 配置文件发布创建时间 */
  CreateTime?: string;
  /** 配置文件发布创建者 */
  CreateBy?: string;
  /** 配置文件发布修改时间 */
  ModifyTime?: string;
  /** 配置文件发布修改者 */
  ModifyBy?: string;
  /** 发布描述 */
  ReleaseDescription?: string;
  /** 是否生效 */
  Active?: boolean;
  /** 格式 */
  Format?: string;
  /** 配置文件ID */
  ConfigFileId?: string;
  /** 配置文件类型 */
  ConfigFileSupportedClient?: number;
  /** 配置文件持久化 */
  ConfigFilePersistent?: ConfigFilePersistent;
  /** 灰度标签 */
  BetaLabels?: BetaLabel[];
  /** 发布类型枚举值：gary： 灰度发布 */
  ReleaseType?: string;
}

/** 配置发布删除 */
declare interface ConfigFileReleaseDeletion {
  /** 命名空间 */
  Namespace?: string;
  /** 配置分组 */
  Group?: string;
  /** 文件名称 */
  FileName?: string;
  /** 发布版本 */
  ReleaseVersion?: string;
  /** 配置发布ID */
  Id?: number;
}

/** 配置文件发布历史 */
declare interface ConfigFileReleaseHistory {
  /** 配置文件发布历史记录id */
  Id?: number;
  /** 配置文件发布历史名称 */
  Name?: string;
  /** 配置文件发布历史命名空间 */
  Namespace?: string;
  /** 配置文件发布历史组 */
  Group?: string;
  /** 配置文件发布历史名称 */
  FileName?: string;
  /** 配置文件发布历史内容 */
  Content?: string;
  /** 配置文件发布历史格式 */
  Format?: string;
  /** 配置文件发布历史注释 */
  Comment?: string;
  /** 配置文件发布历史Md5 */
  Md5?: string;
  /** 配置文件发布历史类型 */
  Type?: string;
  /** 配置文件发布历史状态 */
  Status?: string;
  /** 配置文件发布历史标签组 */
  Tags?: ConfigFileTag[];
  /** 配置文件发布创建时间 */
  CreateTime?: string;
  /** 配置文件发布创建者 */
  CreateBy?: string;
  /** 配置文件发布修改时间 */
  ModifyTime?: string;
  /** 配置文件发布修改者 */
  ModifyBy?: string;
  /** 发布描述 */
  ReleaseDescription?: string;
  /** 原因，用于失败时原因展示 */
  ReleaseReason?: string;
  /** 配置文件类型 */
  ConfigFileSupportedClient?: number;
  /** 配置文件持久化 */
  ConfigFilePersistent?: ConfigFilePersistent;
}

/** 配置文件标签 */
declare interface ConfigFileTag {
  /** key-value 键 */
  Key?: string;
  /** key-value 值 */
  Value?: string;
}

/** 配置文件模板 */
declare interface ConfigFileTemplate {
  /** 配置文件模板id */
  Id?: number;
  /** 配置文件模板名称 */
  Name?: string;
  /** 配置文件模板内容 */
  Content?: string;
  /** 配置文件模板格式 */
  Format?: string;
  /** 配置文件模板注释 */
  Comment?: string;
  /** 配置文件模板创建时间 */
  CreateTime?: string;
  /** 配置文件模板创建者 */
  CreateBy?: string;
  /** 配置文件模板修改时间 */
  ModifyTime?: string;
  /** 配置文件模板修改者 */
  ModifyBy?: string;
}

/** 创建自定义安全护栏策略结果 */
declare interface CreateAIGWCustomGuardrailPolicyResult {
  /** 本次配置同步是否全部成功。即使云 API 未返回 Response.Error，仍须检查此值、SyncStatus 和 FailedResources。 */
  Success?: boolean;
  /** 新建策略 ID */
  PolicyId?: string;
  /** 本次同步成功的业务资源引用；Modify 返回的不是严格的新增差集。 */
  AddedResources?: CustomGuardrailResourceRef[];
  /** 失败资源及原因；非空表示配置同步仍需处理，不要因 HTTP 200 判定全部成功。 */
  FailedResources?: CustomGuardrailSyncFailure[];
  /** 同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。 */
  SyncStatus?: string;
}

/** 创建云原生API网关响应结果。 */
declare interface CreateCloudNativeAPIGatewayResult {
  /** 云原生API网关ID。 */
  GatewayId?: string;
  /** 云原生网关状态。 */
  Status?: string;
  /** 任务ID */
  TaskId?: string;
}

/** 创建网关分组信息 */
declare interface CreateCloudNativeAPIGatewayServerGroupResult {
  /** 网关实例id */
  GatewayId?: string;
  /** 分组id */
  GroupId?: string;
  /** 状态 */
  Status?: string;
  /** 任务ID */
  TaskId?: string;
}

/** 创建云原生网关服务结果 */
declare interface CreateGatewayServiceResult {
  /** 网关服务ID */
  ServiceId?: string;
}

/** 创建kong客户端公网结果 */
declare interface CreatePublicNetworkResult {
  /** 网关实例ID */
  GatewayId?: string;
  /** 分组ID */
  GroupId?: string;
  /** 客户端公网网络ID */
  NetworkId?: string;
}

/** 自定义安全护栏鉴权配置；不返回 API Key 明文 */
declare interface CustomGuardrailAuthConfig {
  /** 鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。 */
  AuthType?: string;
  /** api_key 模式的鉴权 Header 名，例如 X-Audit-Key 或 Authorization。需为有效 Header 名；不能使用 Content-Type、Accept 或 x-cngw-audit- 前缀的保留名称。不建议使用 Host、Content-Length 等会影响 HTTP 协议语义的头。 */
  HeaderName?: string;
  /** 只读：是否已保存审核引擎鉴权密钥。不会返回密钥本身；修改时无需回传此字段。 */
  HasApiKey?: boolean;
}

/** 自定义安全护栏审核服务鉴权配置 */
declare interface CustomGuardrailAuthConfigInput {
  /** 鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。 */
  AuthType: string;
  /** AuthType=api_key 时必填的有效 HTTP Header 名，例如 X-Audit-Key 或 Authorization；禁止协议保留头。AuthType=none 时不得填写。 */
  HeaderName?: string;
  /** AuthType=api_key 时必填，作为 Header 完整值原样发送；如需 Bearer，调用方自行填写前缀。修改时省略可沿用已保存密钥；不能用 HasApiKey 代替真实密钥。 */
  ApiKey?: string;
}

/** 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。 */
declare interface CustomGuardrailAuthConfigPatch {
  /** 鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。 */
  AuthType?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。AuthType=api_key 时必填的有效 HTTP Header 名，例如 X-Audit-Key 或 Authorization；禁止协议保留头。AuthType=none 时不得填写。 */
  HeaderName?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。AuthType=api_key 时必填，作为 Header 完整值原样发送；如需 Bearer，调用方自行填写前缀。修改时省略可沿用已保存密钥；不能用 HasApiKey 代替真实密钥。 */
  ApiKey?: string;
  /** true 表示清除已保存密钥，不能与 ApiKey 同时传入。仅传 ClearApiKey=true 时同时切换为 none 并清空鉴权 Header；也可通过 AuthType=none 清除既有密钥。修改时省略本字段保留原值。 */
  ClearApiKey?: boolean;
}

/** 自定义安全护栏处理行为配置 */
declare interface CustomGuardrailBehaviorConfig {
  /** 检测方向支持 input、output 和 both。 */
  Direction?: string;
  /** 命中后的处理：block 执行阻断或符合条件的输出替换；observe 仅观察记录命中，不执行命中阻断或替换。创建默认 block。审核调用异常另由 FailureMode 处理，不应把 observe 当作所有故障无条件放行。 */
  HandleAction?: string;
  /** 审核调用超时，单位毫秒，范围 50～5000，创建默认 500。不是整个模型生成/SSE 连接的总时长限制；流式多批次分别发生审核 HTTP 调用。应按引擎网络及处理耗时设置，示例中的 5000 是显式测试值，不是默认值。 */
  TimeoutMs?: number;
  /** 审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。 */
  FailureMode?: string;
}

/** 自定义安全护栏处理行为配置 */
declare interface CustomGuardrailBehaviorConfigInput {
  /** 检测方向支持 input、output 和 both。 */
  Direction: string;
  /** 必填，observe 只观察记录，block 执行命中阻断或符合条件的输出替换。不再自动补默认值。审核异常另由 FailureMode 处理。 */
  HandleAction: string;
  /** 必填整数，50～5000 毫秒，0 无效且不再代表默认值。控制台初始显示 500，但 API 调用方仍须传入。这是每次审核 HTTP 调用的超时，不是整个模型生成或 SSE 连接时长。 */
  TimeoutMs: number;
  /** 审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。 */
  FailureMode: string;
}

/** 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。 */
declare interface CustomGuardrailBehaviorConfigPatch {
  /** 检测方向支持 input、output 和 both。 */
  Direction?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填，observe 只观察记录，block 执行命中阻断或符合条件的输出替换。不再自动补默认值。审核异常另由 FailureMode 处理。 */
  HandleAction?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填整数，50～5000 毫秒，0 无效且不再代表默认值。控制台初始显示 500，但 API 调用方仍须传入。这是每次审核 HTTP 调用的超时，不是整个模型生成或 SSE 连接时长。 */
  TimeoutMs?: number;
  /** 审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。 */
  FailureMode?: string;
}

/** 可绑定自定义安全护栏的业务资源 */
declare interface CustomGuardrailBindableResource {
  /** 业务资源类型 */
  ResourceType?: string;
  /** 业务资源 ID */
  ResourceId?: string;
  /** 业务资源名称 */
  ResourceName?: string;
  /** 业务资源访问路径 */
  Path?: string;
  /** 数据面解析协议 */
  Protocol?: string;
  /** 该业务资源对应的全部 Kong Route ID，仅用于关联/排查；创建 Scope.Resources 时仍填业务 ResourceId。 */
  RouteIds?: string[];
  /** 对应任一 Route 是否被其他自定义护栏策略占用；查询时传 PolicyId 可排除自身占用。 */
  Occupied?: boolean;
  /** 占用策略的可读名称及 ID，格式为 策略名称 (策略ID)，多个以逗号分隔；名称不可用时回退 ID，不应按此展示字段解析策略主键。 */
  OccupiedBy?: string;
  /** 资源当前是否可解析为受支持的绑定目标；与 Occupied 独立，选择时同时检查 Supported=true 且 Occupied=false。 */
  Supported?: boolean;
  /** 不支持绑定的原因 */
  UnsupportedReason?: string;
}

/** 自定义安全护栏能力限制 */
declare interface CustomGuardrailCapabilityLimits {
  /** Header 白名单最大条数。 */
  MaxHeaderAllowList?: number;
  /** 单方向关键词最大条数。 */
  MaxKeywordsPerDirection?: number;
  /** 直接内联送审的 Body 上限，单位字节。 */
  InlineBodyBytes?: number;
  /** 可接受的请求 Body 上限，单位字节。 */
  MaxAcceptedBodyBytes?: number;
  /** 超大请求 Body 默认分片大小，单位字节。 */
  TransferChunkBytes?: number;
  /** 超大请求 Body 最大分片大小，单位字节。 */
  MaxTransferChunkBytes?: number;
  /** 分片传输目标最大分片数。 */
  TransferTargetMaxChunks?: number;
  /** 普通响应审核最大 Body 大小，单位字节。 */
  MaxResponseBodyBytes?: number;
  /** 单个流式事件最大字节数，单位字节。 */
  MaxStreamEventBytes?: number;
  /** 单数据面实例 Stream Relay 默认并发槽位。 */
  StreamRelayMaxConcurrentRequests?: number;
  /** 审核超时最小值，单位毫秒。 */
  MinTimeoutMs?: number;
  /** 审核超时最大值，单位毫秒。 */
  MaxTimeoutMs?: number;
  /** 审核超时默认值，单位毫秒。 */
  DefaultTimeoutMs?: number;
}

/** 自定义安全护栏审核响应判定配置 */
declare interface CustomGuardrailDecisionConfig {
  /** 已保存的判定模式。新配置仅支持 field_mapping；存量策略可能返回 standard_v2，查询、删除或停用不要求迁移，修改判定配置或重新启用前必须迁移。 */
  ContractMode?: string;
  /** 必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。 */
  BlockMessageMode?: string;
  /** 本策略默认/兜底拦截提示，最长 512 个字符。未配置或为空时使用系统按请求语言选择的默认提示；不是替换后的业务响应 Body。 */
  BlockMessage?: string;
  /** 是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。 */
  RewriteEnabled?: boolean;
  /** 自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。 */
  FieldMapping?: CustomGuardrailFieldMapping;
}

/** 自定义安全护栏审核响应判定配置 */
declare interface CustomGuardrailDecisionConfigInput {
  /** 仅支持 field_mapping（自定义字段映射），必须显式填写；不允许 standard_v2、空字符串或 null。只决定如何解析审核响应，网关送审请求仍使用统一 Schema 2.0 封装。 */
  ContractMode: string;
  /** 必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。 */
  BlockMessageMode: string;
  /** 自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。 */
  FieldMapping: CustomGuardrailFieldMappingInput;
  /** 默认/兜底拦截提示，长度 1～512 字符，不是替换 Body。BlockMessageMode=default 时必填且不能为空白；创建/草稿测试使用 response 模式时可省略，后端补充系统兜底提示。修改时省略保留原值，显式空值不用于清空文案。 */
  BlockMessage?: string;
  /** 是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。 */
  RewriteEnabled?: boolean | null;
}

/** 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。 */
declare interface CustomGuardrailDecisionConfigPatch {
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。仅支持 field_mapping（自定义字段映射），必须显式填写；不允许 standard_v2、空字符串或 null。只决定如何解析审核响应，网关送审请求仍使用统一 Schema 2.0 封装。 */
  ContractMode?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。 */
  BlockMessageMode?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。默认/兜底拦截提示，长度 1～512 字符，不是替换 Body。BlockMessageMode=default 时必填且不能为空白；创建/草稿测试使用 response 模式时可省略，后端补充系统兜底提示。修改时省略保留原值，显式空值不用于清空文案。 */
  BlockMessage?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。 */
  RewriteEnabled?: boolean | null;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。 */
  FieldMapping?: CustomGuardrailFieldMappingPatch;
}

/** 自定义审核响应字段映射 */
declare interface CustomGuardrailFieldMapping {
  /** 必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。 */
  HitFieldPath?: string;
  /** 必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。 */
  HitValue?: string;
  /** BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。 */
  MessageFieldPath?: string;
  /** RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。 */
  RewriteFieldPath?: string;
}

/** 自定义审核响应字段映射 */
declare interface CustomGuardrailFieldMappingInput {
  /** 必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。 */
  HitFieldPath: string;
  /** 必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。 */
  HitValue: string;
  /** BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。 */
  MessageFieldPath?: string;
  /** RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。 */
  RewriteFieldPath?: string;
}

/** 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。 */
declare interface CustomGuardrailFieldMappingPatch {
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。 */
  HitFieldPath?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。 */
  HitValue?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。 */
  MessageFieldPath?: string;
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。 */
  RewriteFieldPath?: string;
}

/** 自定义安全护栏过滤与采样配置 */
declare interface CustomGuardrailFilterConfig {
  /** 请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。 */
  RequestStreamMode?: string;
  /** 响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。 */
  ResponseStreamMode?: string;
  /** 请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。 */
  RequestKeywords?: string[];
  /** 响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。 */
  ResponseKeywords?: string[];
  /** 关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。 */
  KeywordMatchMode?: string;
  /** 关键词匹配是否区分大小写，创建默认 false。 */
  KeywordCaseSensitive?: boolean;
  /** 是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。 */
  SamplingEnabled?: boolean;
  /** 请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。 */
  RequestSamplingRate?: number;
  /** 响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。 */
  ResponseSamplingRate?: number;
}

/** 自定义安全护栏过滤与采样配置 */
declare interface CustomGuardrailFilterConfigInput {
  /** 请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。 */
  RequestStreamMode?: string | null;
  /** 响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。 */
  ResponseStreamMode?: string | null;
  /** 请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。 */
  RequestKeywords?: string[] | null;
  /** 响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。 */
  ResponseKeywords?: string[] | null;
  /** 关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。 */
  KeywordMatchMode?: string | null;
  /** 关键词匹配是否区分大小写，创建默认 false。 */
  KeywordCaseSensitive?: boolean | null;
  /** 是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。 */
  SamplingEnabled?: boolean | null;
  /** 请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。 */
  RequestSamplingRate?: number | null;
  /** 响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。 */
  ResponseSamplingRate?: number | null;
}

/** 自定义安全护栏过滤与采样局部更新配置。仅更新显式传入的字段；省略字段保留原值，文中默认值指创建时默认值，不表示修改时重置。 */
declare interface CustomGuardrailFilterConfigPatch {
  /** 请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。修改时省略本字段保留原值。 */
  RequestStreamMode?: string | null;
  /** 响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。修改时省略本字段保留原值。 */
  ResponseStreamMode?: string | null;
  /** 请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。修改时省略本字段保留原值。 */
  RequestKeywords?: string[] | null;
  /** 响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。修改时省略本字段保留原值。 */
  ResponseKeywords?: string[] | null;
  /** 关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。修改时省略本字段保留原值。 */
  KeywordMatchMode?: string | null;
  /** 关键词匹配是否区分大小写，创建默认 false。修改时省略本字段保留原值。 */
  KeywordCaseSensitive?: boolean | null;
  /** 是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。修改时省略本字段保留原值。 */
  SamplingEnabled?: boolean | null;
  /** 请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。修改时省略本字段保留原值。 */
  RequestSamplingRate?: number | null;
  /** 响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。修改时省略本字段保留原值。 */
  ResponseSamplingRate?: number | null;
}

/** 自定义安全护栏审核记录 */
declare interface CustomGuardrailHit {
  /** 业务网关请求 ID；不是本次云 API 响应的 RequestId。流式同一业务请求可产生多条审核记录。 */
  RequestId?: string;
  /** 审核记录 Unix 毫秒级时间戳；注意查询入参 StartTime/EndTime 为秒级。 */
  Timestamp?: number;
  /** 网关实例 ID */
  GatewayId?: string;
  /** 策略 ID */
  PolicyId?: string;
  /** 策略名称 */
  PolicyName?: string;
  /** 业务资源类型 */
  ResourceType?: string;
  /** 业务资源 ID */
  ResourceId?: string;
  /** Kong Route ID */
  RouteId?: string;
  /** 业务协议 */
  Protocol?: string;
  /** 审核方向：request 或 response */
  Direction?: string;
  /** 是否为流式审核 */
  Streaming?: boolean;
  /** 该审核单元是否标记为最终单元；不是是否命中/是否连接正常结束的判断依据。 */
  Final?: boolean;
  /** 归一化后的审核判定，可能为 allow、block、replace、error；不是原始自定义字段的任意值。观察模式仍可记录命中判定。 */
  Decision?: string;
  /** 策略配置动作 */
  ConfiguredAction?: string;
  /** 该审核记录的策略处理结果，如 allow、block、replace、error。需与 Decision、ConfiguredAction、ErrorCode 联合分析；记录不等于客户端已成功收到全部响应。 */
  EffectiveAction?: string;
  /** 内容是否被改写 */
  Rewritten?: boolean;
  /** 请求或响应是否被拦截 */
  Blocked?: boolean;
  /** 本审核记录是否因失败放行发生降级；为 true 时不能认为内容已经审核通过。 */
  Downgraded?: boolean;
  /** 审核服务 HTTP 状态码 */
  ProviderStatusCode?: number;
  /** 该审核调用耗时，单位毫秒，可含小数；不是完整模型请求时长或客户端首字延迟。 */
  LatencyMs?: number;
  /** 稳定错误码 */
  ErrorCode?: string;
  /** 审核原因或错误摘要 */
  Reason?: string;
}

/** 自定义安全护栏审核记录过滤条件 */
declare interface CustomGuardrailHitFilter {
  /** 支持 PolicyId、Direction、Decision、EffectiveAction、ResourceType、ResourceId、Protocol、RouteId、RequestId、ErrorCode。Direction 使用 request/response；Protocol 应使用实际审核日志中的协议名，如 mcp-streamable-http。 */
  Name: string | null;
  /** 每个过滤项仅支持一个非空字符串值，不支持同一项多值 OR；不同过滤项之间为 AND。 */
  Values: string[] | null;
}

/** 自定义安全护栏策略 */
declare interface CustomGuardrailPolicy {
  /** 策略 ID */
  PolicyId?: string;
  /** 策略名称 */
  Name?: string;
  /** 策略描述 */
  Description?: string;
  /** 策略期望启用状态；实际生效还需检查 EffectiveEnabled 和 SyncStatus。 */
  Enabled?: boolean;
  /** 当前控制面计算值：Enabled=true 且 SyncStatus=synced 时为 true。不代表一次真实业务请求已通过审核，也不替代 DP 同步/链路验证。 */
  EffectiveEnabled?: boolean;
  /** 审核服务配置 */
  ServiceConfig?: CustomGuardrailServiceConfig;
  /** 审核引擎鉴权的脱敏视图，仅返回鉴权类型、Header 名和密钥存在状态，不返回 ApiKey。 */
  AuthConfig?: CustomGuardrailAuthConfig;
  /** 审核响应判定配置 */
  DecisionConfig?: CustomGuardrailDecisionConfig;
  /** 处理行为配置 */
  BehaviorConfig?: CustomGuardrailBehaviorConfig;
  /** 过滤与采样配置 */
  FilterConfig?: CustomGuardrailFilterConfig;
  /** 生效范围 */
  Scope?: CustomGuardrailScope;
  /** 业务资源到 Kong Route 的绑定及插件投影信息，一个业务资源可能对应多个 Route。 */
  Bindings?: CustomGuardrailPolicyBinding[];
  /** 同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。 */
  SyncStatus?: string;
  /** 配置同步错误摘要，无错误时可能省略。 */
  SyncError?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 最后修改时间 */
  ModificationTime?: string;
}

/** 自定义安全护栏到 Kong Route 的运行态投影 */
declare interface CustomGuardrailPolicyBinding {
  /** 业务资源类型 */
  ResourceType?: string;
  /** 业务资源 ID */
  ResourceId?: string;
  /** 业务资源名称 */
  ResourceName?: string;
  /** 资源访问路径 */
  Path?: string;
  /** 数据面解析协议 */
  Protocol?: string;
  /** 底层 Kong Route ID */
  RouteId?: string;
  /** 绑定 Route 上的 cngw-ai-custom-guardrail 插件实例 ID；未投影、禁用或同步失败时可能不存在。 */
  PluginId?: string;
  /** 同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。 */
  SyncStatus?: string;
  /** 最近一次同步错误摘要 */
  SyncError?: string;
}

/** 自定义安全护栏策略列表过滤条件 */
declare interface CustomGuardrailPolicyFilter {
  /** 过滤字段：Enabled、Direction、HandleAction、BindType、SyncStatus；名称区分大小写。Direction 使用 input/output/both。 */
  Name: string | null;
  /** 至少一个字符串值；同一过滤项内多个值为 OR，不同过滤项之间为 AND。例如 Enabled 的值为字符串 "true"，不是布尔值。 */
  Values: string[] | null;
}

/** 自定义安全护栏业务资源引用 */
declare interface CustomGuardrailResourceRef {
  /** 被审核的业务资源类型：model_api 模型 API；mcp_server MCP Server（当前支持 Streamable HTTP）；agent_api Agent API（当前支持 A2A）。 */
  ResourceType?: string;
  /** 上述类型的管控业务资源 ID，可从 DescribeAIGWCustomGuardrailBindableResources 获取；不是审核引擎 ServiceId，也不是 Kong RouteId。请原样使用接口返回 ID。 */
  ResourceId?: string;
}

/** 自定义安全护栏业务资源引用 */
declare interface CustomGuardrailResourceRefInput {
  /** 被审核的业务资源类型：model_api 模型 API；mcp_server MCP Server（当前支持 Streamable HTTP）；agent_api Agent API（当前支持 A2A）。 */
  ResourceType: string;
  /** 上述类型的管控业务资源 ID，可从 DescribeAIGWCustomGuardrailBindableResources 获取；不是审核引擎 ServiceId，也不是 Kong RouteId。请原样使用接口返回 ID。 */
  ResourceId: string;
}

/** 自定义安全护栏生效范围 */
declare interface CustomGuardrailScope {
  /** 绑定方式：resource 显式指定业务资源；global 覆盖网关中当前支持的业务资源，由平台关联到其 Kong Route，并随受支持的资源变更协调绑定。不是创建一个独立的 Kong global 插件。相同 Route 不能同时被多个自定义护栏策略占用。 */
  BindType?: string;
  /** BindType=resource 时必填，1～200 个资源，ResourceType/ResourceId 组合不得重复；global 时不应填写资源或传 []。Modify 传入 Scope 时替换整个范围，不是增量追加。暂不纳入 Dify/Custom Agent 和 Legacy SSE MCP。 */
  Resources?: CustomGuardrailResourceRef[];
}

/** 自定义安全护栏生效范围 */
declare interface CustomGuardrailScopeInput {
  /** 绑定方式：resource 显式指定业务资源；global 覆盖网关中当前支持的业务资源，由平台关联到其 Kong Route，并随受支持的资源变更协调绑定。不是创建一个独立的 Kong global 插件。相同 Route 不能同时被多个自定义护栏策略占用。 */
  BindType: string;
  /** BindType=resource 时必填，1～200 个资源，ResourceType/ResourceId 组合不得重复；global 时不应填写资源或传 []。Modify 传入 Scope 时替换整个范围，不是增量追加。暂不纳入 Dify/Custom Agent 和 Legacy SSE MCP。 */
  Resources?: CustomGuardrailResourceRefInput[] | null;
}

/** 自定义安全护栏审核服务配置 */
declare interface CustomGuardrailServiceConfig {
  /** 审核服务地址来源：manual 手动填写完整 URL，service 引用本网关服务管理中的 Kong Service。二者互斥；创建时按接口要求显式传入。 */
  AddressMode?: string;
  /** AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。 */
  ServiceId?: string;
  /** AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。 */
  Endpoint?: string;
  /** 是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。 */
  SSLVerify?: boolean;
  /** 是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。 */
  QueryPassthroughEnabled?: boolean;
  /** 允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。 */
  HeaderAllowList?: string[];
}

/** 自定义安全护栏审核服务配置 */
declare interface CustomGuardrailServiceConfigInput {
  /** 审核服务地址来源，必须显式选择 service（已有服务）或 manual（手动 URL）；不得省略、为空或 null。service 时 ServiceId 必填，manual 时 Endpoint 必填，两种地址互斥。 */
  AddressMode: string;
  /** AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。 */
  ServiceId?: string;
  /** AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。 */
  Endpoint?: string;
  /** 是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。 */
  SSLVerify?: boolean | null;
  /** 是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。 */
  QueryPassthroughEnabled?: boolean | null;
  /** 允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。 */
  HeaderAllowList?: string[] | null;
}

/** 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。 */
declare interface CustomGuardrailServiceConfigPatch {
  /** 局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。审核服务地址来源，必须显式选择 service（已有服务）或 manual（手动 URL）；不得省略、为空或 null。service 时 ServiceId 必填，manual 时 Endpoint 必填，两种地址互斥。 */
  AddressMode?: string;
  /** AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。修改时省略本字段保留原值。 */
  ServiceId?: string;
  /** AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。修改时省略本字段保留原值。 */
  Endpoint?: string;
  /** 是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。修改时省略本字段保留原值。 */
  SSLVerify?: boolean | null;
  /** 是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。修改时省略本字段保留原值。 */
  QueryPassthroughEnabled?: boolean | null;
  /** 允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。修改时省略本字段保留原值。 */
  HeaderAllowList?: string[] | null;
}

/** 自定义安全护栏资源同步失败信息 */
declare interface CustomGuardrailSyncFailure {
  /** 资源类型；策略级错误时为 policy */
  ResourceType?: string;
  /** 资源 ID */
  ResourceId?: string;
  /** 底层 Kong Route ID */
  RouteId?: string;
  /** 错误摘要 */
  Error?: string;
}

/** 默认kong路由，目前只在 LLM 模型 API相 关接口使用 */
declare interface DefaultKongRoute {
  /** 服务名字 */
  Name: string;
  /** 服务ID */
  ID?: string;
  /** HTTP Method */
  Methods?: string[];
  /** Http Path */
  Paths?: string[];
}

/** 删除自定义安全护栏策略结果 */
declare interface DeleteAIGWCustomGuardrailPolicyResult {
  /** 是否完成插件投影清理并删除策略。false 时策略保留供重试，应检查 FailedResources。 */
  Success?: boolean;
  /** 投影清理失败的业务资源 */
  FailedResources?: CustomGuardrailSyncFailure[];
}

/** 删除云原生API网关响应结果。 */
declare interface DeleteCloudNativeAPIGatewayResult {
  /** 云原生网关ID。 */
  GatewayId?: string;
  /** 云原生网关状态。 */
  Status?: string;
  /** 任务ID */
  TaskId?: string;
}

/** 泳道组 */
declare interface DeleteGovernanceLaneGroup {
  /** 泳道名称 */
  Name: string | null;
  /** 泳道组ID */
  ID?: string | null;
  /** 泳道入口服务列表 */
  TrafficEntries?: LaneTrafficEntry[] | null;
  /** 泳道服务列表 */
  Destinations?: GovernanceServiceDestination[] | null;
  /** 泳道组描述 */
  Description?: string | null;
  /** 规则内容摘要 */
  Revision?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 修改时间 */
  ModifyTime?: string | null;
  /** 规则一致性状态 */
  Consistency?: string | null;
  /** 泳道规则列表 */
  Rules?: GovernanceLaneRule[] | null;
}

/** 删除网关实例结果 */
declare interface DeleteNativeGatewayServerGroupResult {
  /** 网关实例id */
  GatewayId?: string;
  /** 网关分组id */
  GroupId?: string;
  /** 删除状态 */
  Status?: string;
  /** 任务ID */
  TaskId?: string;
}

/** 查询自定义安全护栏可绑定资源结果 */
declare interface DescribeAIGWCustomGuardrailBindableResourcesResult {
  /** 符合条件的资源总数 */
  TotalCount?: number;
  /** 可绑定资源列表 */
  DataList?: CustomGuardrailBindableResource[];
}

/** 查询自定义安全护栏能力结果 */
declare interface DescribeAIGWCustomGuardrailCapabilitiesResult {
  /** 支持该能力的最低网关版本，当前为 3.9.6 */
  MinGatewayVersion?: string;
  /** 支持绑定的业务资源类型 */
  SupportedResourceTypes?: string[];
  /** 当前控制面允许绑定的协议分类，以返回值为准；不表示每种协议变体均可用。目前不开放 Dify、Custom Agent、Legacy SSE MCP。 */
  SupportedProtocols?: string[];
  /** 当前允许配置的审核方向，仅 input（仅输入）和 both（输入加输出）。 */
  SupportedDirections?: string[];
  /** 是否支持流式请求与响应审核 */
  SupportsStreaming?: boolean;
  /** 是否支持自定义审核响应字段映射 */
  SupportsFieldMapping?: boolean;
  /** 系统默认拦截提示 */
  DefaultBlockMessage?: string;
  /** 拦截提示最大字符数 */
  MaxBlockMessageLength?: number;
  /** 控制面公布的能力限制/默认值，不是当前请求可修改的配置对象，也不是逐个 DP 实时读取值。窗口大小、并发审核数等未作为策略 API 入参开放。 */
  Limits?: CustomGuardrailCapabilityLimits;
}

/** 查询自定义安全护栏命中记录结果 */
declare interface DescribeAIGWCustomGuardrailHitsResult {
  /** 时间范围和过滤条件内匹配的审核日志总数，分页前统计；不再限定为最多 1000 条。日志异常条目可能无法解析为 Hits。 */
  TotalCount?: number;
  /** 当前页审核记录，按时间倒序；同一业务请求的多次送审会产生多条记录，不能直接把条数当业务请求数。 */
  Hits?: CustomGuardrailHit[];
  /** 兼容字段，当前分页查询返回 false；用 Offset、Limit、TotalCount 翻页。1000 条限制只适用于导出接口。 */
  Truncated?: boolean;
}

/** 查询自定义安全护栏策略列表结果 */
declare interface DescribeAIGWCustomGuardrailPolicyListResult {
  /** 符合条件的策略总数 */
  TotalCount?: number;
  /** 策略列表 */
  DataList?: CustomGuardrailPolicy[];
}

/** 查询自定义安全护栏策略详情结果 */
declare interface DescribeAIGWCustomGuardrailPolicyResult {
  /** 策略 ID */
  PolicyId?: string;
  /** 策略名称 */
  Name?: string;
  /** 策略描述 */
  Description?: string;
  /** 策略期望启用状态；实际生效还需检查 EffectiveEnabled 和 SyncStatus。 */
  Enabled?: boolean;
  /** 当前控制面计算值：Enabled=true 且 SyncStatus=synced 时为 true。不代表一次真实业务请求已通过审核，也不替代 DP 同步/链路验证。 */
  EffectiveEnabled?: boolean;
  /** 审核服务配置 */
  ServiceConfig?: CustomGuardrailServiceConfig;
  /** 审核引擎鉴权的脱敏视图，仅返回鉴权类型、Header 名和密钥存在状态，不返回 ApiKey。 */
  AuthConfig?: CustomGuardrailAuthConfig;
  /** 审核响应判定配置 */
  DecisionConfig?: CustomGuardrailDecisionConfig;
  /** 处理行为配置 */
  BehaviorConfig?: CustomGuardrailBehaviorConfig;
  /** 过滤与采样配置 */
  FilterConfig?: CustomGuardrailFilterConfig;
  /** 生效范围 */
  Scope?: CustomGuardrailScope;
  /** 业务资源到 Kong Route 的绑定及插件投影信息，一个业务资源可能对应多个 Route。 */
  Bindings?: CustomGuardrailPolicyBinding[];
  /** 同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。 */
  SyncStatus?: string;
  /** 配置同步错误摘要，无错误时可能省略。 */
  SyncError?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 最后修改时间 */
  ModificationTime?: string;
}

/** 获取云原生API网关实例网络配置结果。 */
declare interface DescribeCloudNativeAPIGatewayConfigResult {
  /** 网关实例ID。 */
  GatewayId?: string;
  /** 分组网络配置列表。 */
  ConfigList?: CloudNativeAPIGatewayConfig[];
  /** 分组子网信息 */
  GroupSubnetId?: string;
  /** 分组VPC信息 */
  GroupVpcId?: string;
  /** 分组ID */
  GroupId?: string;
}

/** 获取网关节点信息 */
declare interface DescribeCloudNativeAPIGatewayNodesResult {
  /** 获取云原生API网关节点列表响应结果。 */
  TotalCount: number;
  /** 云原生API网关节点列表。 */
  NodeList: CloudNativeAPIGatewayNode[];
}

/** 获取云原生API网关基础信息响应结果。 */
declare interface DescribeCloudNativeAPIGatewayResult {
  /** 云原生API网关ID。 */
  GatewayId?: string;
  /** 云原生API网关状态。 */
  Status?: string;
  /** 云原生API网关名。 */
  Name?: string;
  /** 云原生API网关类型。 */
  Type?: string;
  /** 实例版本：2.4.12.5.1 */
  GatewayVersion?: string;
  /** 云原生API网关节点信息。 */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig;
  /** 云原生API网关vpc配置。 */
  VpcConfig?: CloudNativeAPIGatewayVpcConfig;
  /** 云原生API网关描述。 */
  Description?: string;
  /** 云原生API网关创建时间。 */
  CreateTime?: string;
  /** 实例的标签信息 */
  Tags?: InstanceTagInfo[];
  /** 是否开启 cls 日志 */
  EnableCls?: boolean;
  /** 付费模式，0表示后付费，1预付费 */
  TradeType?: number;
  /** 实例版本，当前支持开发版、标准版、专业版【TRIAL、STANDARD、PROFESSIONAL】 */
  FeatureVersion?: string;
  /** 公网出流量带宽，[1,2048]Mbps */
  InternetMaxBandwidthOut?: number;
  /** 自动续费标记，0表示默认状态(用户未设置，即初始状态)；1表示自动续费，2表示明确不自动续费(用户设置)，若业务无续费概念或无需自动续费，需要设置为0 */
  AutoRenewFlag?: number;
  /** 到期时间，预付费时使用 */
  CurDeadline?: string;
  /** 隔离时间，实例隔离时使用 */
  IsolateTime?: string;
  /** 是否开启客户端公网。 */
  EnableInternet?: boolean;
  /** 实例实际的地域信息 */
  EngineRegion?: string;
  /** Ingress class名称 */
  IngressClassName?: string;
  /** 公网计费方式。可选取值 BANDWIDTH | TRAFFIC ，表示按带宽和按流量计费。 */
  InternetPayMode?: string;
  /** 云原生API网关小版本号 */
  GatewayMinorVersion?: string;
  /** 实例监听的端口信息 */
  InstancePort?: InstancePort;
  /** 公网CLB默认类型 */
  LoadBalancerType?: string;
  /** 公网IP地址列表 */
  PublicIpAddresses?: string[];
  /** 是否开启删除保护 */
  DeleteProtect?: boolean;
  /** 表示可以升级的版本号 */
  AvailableVersions?: string[] | null;
  /** 网关可以升级的版本号列表 */
  AvailableUpgradeVersions?: string[];
  /** 是否提示可升级 */
  AvailableUpgrade?: boolean;
  /** 可回退的版本 */
  AvailableRollbackVersion?: string;
  /** 强制跳转HTTPS开关 */
  ForceHTTPSRedirect?: boolean;
  /** 内网IP地址列表 */
  PrivateIpAddresses?: string[];
}

/** 获取云原生API网关实例协议端口列表响应结果 */
declare interface DescribeGatewayInstancePortResult {
  /** 云原生API网关ID */
  GatewayId?: string;
  /** 网关实例协议端口列表 */
  GatewayInstancePortList?: GatewayInstanceSchemeAndPorts[];
}

/** 根据公网IP查询云原生网关实例信息出参 */
declare interface DescribeInstanceInfoByIpResult {
  /** 实例id */
  GatewayId?: string;
  /** 分组id */
  GroupId?: string;
}

/** 实例地域信息描述 */
declare interface DescribeInstanceRegionInfo {
  /** 引擎部署地域信息 */
  EngineRegion?: string;
  /** 引擎在该地域的副本数 */
  Replica?: number;
  /** 引擎在该地域的规格id */
  SpecId?: string;
  /** 客户端内网的网络信息 */
  IntranetVpcInfos?: VpcInfo[];
  /** 控制台内网的网络信息 */
  ConsoleIntranetVpcInfos?: VpcInfo[];
  /** 是否开公网 */
  EnableClientInternet?: boolean;
  /** 限流客户端内网的网络信息 */
  LimiterIntranetVpcInfos?: VpcInfo[];
  /** 是否为主地域，仅在服务治理中心多地域有效 */
  MainRegion?: boolean;
  /** 该地域所在的EKS集群 */
  EKSClusterID?: string;
}

/** 查询跨域配置出参 */
declare interface DescribeKongCORSResult {
  /** 资源类型 */
  SourceType?: string;
  /** 资源id */
  SourceId?: string;
  /** 是否启用 */
  Enabled?: boolean;
  /** 跨域 Origins */
  Origins?: string[];
  /** 跨域 Headers */
  Headers?: string[];
  /** 跨域 Methods */
  Methods?: string[];
  /** 跨域 ExposedHeaders */
  ExposedHeaders?: string[];
  /** 跨域OPTIONS请求缓存时间 */
  MaxAge?: number;
  /** 跨域请求是否允许携带身份信息 */
  Credentials?: boolean;
  /** 跨域请求是否透传后端 */
  PreFlightContinue?: boolean;
}

/** 查询云原生网关访问控制配置出参 */
declare interface DescribeKongIpRestrictionResult {
  /** 访问控制插件绑定的资源类型：route | service */
  SourceType?: string | null;
  /** 路由或服务的id */
  SourceId?: string | null;
  /** 是否启用插件 */
  Enabled?: boolean | null;
  /** 访问控制类型：whiteList｜blackList */
  RestrictionType?: string | null;
  /** cidr｜ip */
  AddressList?: string[] | null;
}

/** 获取云原生api网关公网地址信息响应结果 */
declare interface DescribePublicAddressConfigResult {
  /** 网关实例id */
  GatewayId?: string;
  /** 公网地址信息 */
  ConfigList?: PublicAddressConfig[];
  /** 总个数 */
  TotalCount?: number;
}

/** 查询客户端公网信息 */
declare interface DescribePublicNetworkResult {
  /** 网关实例ID */
  GatewayId?: string;
  /** 网关分组ID */
  GroupId?: string;
  /** 客户端公网信息 */
  PublicNetwork?: CloudNativeAPIGatewayConfig;
}

/** 获取WAF保护域名列表 */
declare interface DescribeWafDomainsResult {
  /** WAF防护域名列表 */
  Domains?: string[] | null;
}

/** 获取WAF保护资源状态 */
declare interface DescribeWafProtectionResult {
  /** 全局防护状态 */
  GlobalStatus?: string;
  /** 服务防护状态 */
  ServicesStatus?: ServiceWafStatus[];
  /** 路由防护状态 */
  RouteStatus?: RouteWafStatus[];
  /** 对象防护状态 */
  ObjectStatus?: string;
}

/** 引擎的初始管理账号，当前仅支持Apollo引擎 */
declare interface EngineAdmin {
  /** 控制台初始用户名 */
  Name?: string;
  /** 控制台初始密码 */
  Password?: string;
  /** 引擎接口的管理员 Token */
  Token?: string;
}

/** 引擎地域配置详情 */
declare interface EngineRegionInfo {
  /** 引擎节点所在地域 */
  EngineRegion: string;
  /** 此地域节点分配数量 */
  Replica: number;
  /** 集群网络信息 */
  VpcInfos: VpcInfo[];
  /** Polaris: 是否为主地域Zookeeper: 是否为Leader固定地域 */
  MainRegion?: boolean;
  /** 引擎规格ID */
  SpecId?: string;
}

/** 多环境网络信息 */
declare interface EnvAddressInfo {
  /** 环境名 */
  EnvName?: string;
  /** 是否开启config公网 */
  EnableConfigInternet?: boolean;
  /** config公网ip */
  ConfigInternetServiceIp?: string;
  /** config内网访问地址 */
  ConfigIntranetAddress?: string;
  /** 是否开启config内网clb */
  EnableConfigIntranet?: boolean;
  /** 客户端公网带宽 */
  InternetBandWidth?: number;
  /** 客户端公网CLB多可用区信息 */
  CLBMultiRegion?: CLBMultiRegion;
}

/** 环境具体信息 */
declare interface EnvInfo {
  /** 环境名称 */
  EnvName: string;
  /** 环境对应的网络信息 */
  VpcInfos: VpcInfo[];
  /** 云硬盘容量 */
  StorageCapacity: number;
  /** 运行状态 */
  Status?: string;
  /** Admin service 访问地址 */
  AdminServiceIp?: string;
  /** Config service访问地址 */
  ConfigServiceIp?: string;
  /** 是否开启config-server公网 */
  EnableConfigInternet?: boolean;
  /** config-server公网访问地址 */
  ConfigInternetServiceIp?: string;
  /** 规格ID */
  SpecId?: string;
  /** 环境的节点数 */
  EnvReplica?: number;
  /** 环境运行的节点数 */
  RunningCount?: number;
  /** 环境别名 */
  AliasEnvName?: string;
  /** 环境描述 */
  EnvDesc?: string;
  /** 客户端带宽 */
  ClientBandWidth?: number;
  /** 客户端内网开关 */
  EnableConfigIntranet?: boolean;
}

/** 导出自定义安全护栏命中记录结果 */
declare interface ExportAIGWCustomGuardrailHitsResult {
  /** 实际导出格式 */
  Format?: string;
  /** 实际编码进导出内容的审核记录数，最多 1000。 */
  RowCount?: number;
  /** 是否达到单次最多 1000 条的导出截断条件；true 时可能还有更多记录，可缩小时间范围后分别导出。 */
  Truncated?: boolean;
  /** CSV/JSON 文件内容的 Base64 编码字符串，需 Base64 解码后保存，不是下载 URL。 */
  Content?: string;
}

/** 服务扩展元数据 */
declare interface ExtendedMetadata {
  /** 枚举类型 */
  Type?: string;
  /** agent参数 */
  AgentSkill?: AgentSkill;
}

/** 云原生网关限流插件外部redis配置 */
declare interface ExternalRedis {
  /** redis ip */
  RedisHost: string;
  /** redis密码 */
  RedisPassword: string;
  /** redis端口 */
  RedisPort: number;
  /** 超时时间 ms */
  RedisTimeout: number;
}

/** 查询过滤通用对象 */
declare interface Filter {
  /** 过滤参数名 */
  Name: string;
  /** 过滤参数值 */
  Values: string[];
}

/** 网关实例协议端口列表 */
declare interface GatewayInstanceSchemeAndPorts {
  /** 端口协议，可选HTTP、HTTPS、TCP和UDP */
  Scheme?: string;
  /** 端口列表 */
  PortList?: number[];
}

/** 轻量查询网关服务列表出参 */
declare interface GatewayServices {
  /** 服务列表 */
  ServiceList?: KongServiceLightPreview[];
  /** 结果总数 */
  TotalCount?: number;
}

/** 服务别名结构信息 */
declare interface GovernanceAlias {
  /** 服务别名 */
  Alias?: string;
  /** 服务别名命名空间 */
  AliasNamespace?: string;
  /** 服务别名指向的服务名 */
  Service?: string;
  /** 服务别名指向的服务命名空间 */
  Namespace?: string;
  /** 服务别名的描述信息 */
  Comment?: string;
  /** 服务别名创建时间 */
  CreateTime?: string;
  /** 服务别名修改时间 */
  ModifyTime?: string;
  /** 服务别名ID */
  Id?: string;
  /** 该服务别名是否可以编辑 */
  Editable?: boolean;
  /** 元数据信息 */
  Metadatas?: Metadata[];
}

/** 治理中心实例信息。 */
declare interface GovernanceInstance {
  /** 实例id。 */
  Id?: string;
  /** 实例所在服务名。 */
  Service?: string;
  /** 实例所在命名空间名。 */
  Namespace?: string;
  /** 实例ip地址。 */
  Host?: string;
  /** 实例端口信息。 */
  Port?: number;
  /** 通信协议。 */
  Protocol?: string;
  /** 版本信息。 */
  Version?: string;
  /** 负载均衡权重。 */
  Weight?: number;
  /** 是否开启健康检查。 */
  EnableHealthCheck?: boolean;
  /** 实例是否健康。 */
  Healthy?: boolean;
  /** 实例是否隔离。 */
  Isolate?: boolean;
  /** 实例创建时间。 */
  CreateTime?: string;
  /** 实例修改时间。 */
  ModifyTime?: string;
  /** 元数据数组。 */
  Metadatas?: Metadata[];
  /** 上报心跳间隔。 */
  Ttl?: number;
  /** 版本信息。 */
  InstanceVersion?: string;
  /** 状态信息 */
  HealthStatus?: string;
  /** 描述 */
  Comment?: string;
}

/** 实例信息 */
declare interface GovernanceInstanceInput {
  /** 实例所在服务名。 */
  Service: string;
  /** 实例服务所在命名空间。 */
  Namespace: string;
  /** 实例负载均衡权重信息。不填默认为100。 */
  Weight?: number;
  /** 实例默认健康信息。不填默认为健康。 */
  Healthy?: boolean;
  /** 实例隔离信息。不填默认为非隔离。 */
  Isolate?: boolean;
  /** 实例ip。 */
  Host?: string;
  /** 实例监听端口。 */
  Port?: number;
  /** 实例使用协议。不填默认为空。 */
  Protocol?: string;
  /** 实例版本。不填默认为空。 */
  InstanceVersion?: string;
  /** 是否启用健康检查。不填默认不启用。 */
  EnableHealthCheck?: boolean;
  /** 上报心跳时间间隔。若 EnableHealthCheck 为不启用，则此参数不生效；若 EnableHealthCheck 启用，此参数不填，则默认 ttl 为 5s。 */
  Ttl?: number;
}

/** 实例信息 */
declare interface GovernanceInstanceUpdate {
  /** 实例所在服务名。 */
  Service: string;
  /** 实例服务所在命名空间。 */
  Namespace: string;
  /** 实例负载均衡权重信息。不填默认为100。 */
  Weight?: number;
  /** 实例默认健康信息。不填默认为健康。 */
  Healthy?: boolean;
  /** 实例隔离信息。不填默认为非隔离。 */
  Isolate?: boolean;
  /** 实例ip。 */
  Host?: string;
  /** 实例监听端口。 */
  Port?: number;
  /** 实例使用协议。不填默认为空。 */
  Protocol?: string;
  /** 实例版本。不填默认为空。 */
  InstanceVersion?: string;
  /** 是否启用健康检查。不填默认不启用。 */
  EnableHealthCheck?: boolean;
  /** 上报心跳时间间隔。若 EnableHealthCheck 为不启用，则此参数不生效；若 EnableHealthCheck 启用，此参数不填，则默认 ttl 为 5s。 */
  Ttl?: number;
  /** 治理中心服务实例id。 */
  Id?: string;
  /** 元数据信息。 */
  Metadatas?: Metadata[];
}

/** 服务契约接口定义 */
declare interface GovernanceInterfaceDescription {
  /** 契约接口ID */
  ID?: string;
  /** 方法名称 */
  Method?: string;
  /** 路径/接口名称 */
  Path?: string;
  /** 内容 */
  Content?: string;
  /** 创建来源 */
  Source?: string;
  /** 信息摘要 */
  Revision?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 接口名称 */
  Name?: string;
}

/** 泳道组 */
declare interface GovernanceLaneGroup {
  /** 泳道名称 */
  Name: string | null;
  /** 泳道组ID */
  ID?: string | null;
  /** 泳道入口服务列表 */
  TrafficEntries?: LaneTrafficEntry[] | null;
  /** 泳道服务列表 */
  Destinations?: GovernanceServiceDestination[] | null;
  /** 泳道组描述 */
  Description?: string | null;
  /** 该泳道组下的所有泳道规则列表 */
  Rules?: GovernanceLaneRule[] | null;
  /** 规则内容摘要 */
  Revision?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 修改时间 */
  ModifyTime?: string | null;
  /** 规则一致性状态 */
  Consistency?: string | null;
}

/** 泳道规则 */
declare interface GovernanceLaneRule {
  /** 泳道规则ID */
  ID?: string | null;
  /** 泳道名称 */
  Name?: string | null;
  /** 泳道所属泳道组 */
  LaneGroup?: string | null;
  /** 泳道规则启用状态 */
  Enable?: boolean | null;
  /** 流量标签 */
  TrafficLabels?: Argument[] | null;
  /** 多个流量标签匹配方式AND：与OR：或 */
  TrafficMatchMode?: string | null;
  /** 泳道匹配方式STRICT：严格匹配PERMISSIVE：宽松匹配 */
  LaneMatchMode?: string | null;
  /** 泳道灰度规则 */
  TrafficGray?: TrafficGray;
  /** 泳道规则描述 */
  Description?: string | null;
  /** 泳道标签内容 */
  LaneLabelValue?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 启用时间 */
  EnableTime?: string | null;
  /** 修改时间 */
  ModifyTime?: string | null;
  /** 泳道规则优先级 */
  Priority?: number | null;
  /** 规则摘要 */
  Revision?: string | null;
}

/** 治理中心命名空间 */
declare interface GovernanceNamespace {
  /** 命名空间名称。 */
  Name?: string;
  /** 命名空间描述信息。 */
  Comment?: string;
  /** 创建时间。 */
  CreateTime?: string;
  /** 修改时间。 */
  ModifyTime?: string;
  /** 命名空间下总服务数据量 */
  TotalServiceCount?: number;
  /** 命名空间下总健康实例数量 */
  TotalHealthInstanceCount?: number;
  /** 命名空间下总实例数量 */
  TotalInstanceCount?: number;
  /** 命名空间ID */
  Id?: string;
  /** 是否可以编辑 */
  Editable?: boolean;
  /** 可以操作此命名空间的用户ID列表 */
  UserIds?: string[];
  /** 可以操作此命名空间的用户组ID列表 */
  GroupIds?: string[];
  /** 移除可以操作此命名空间的用户ID列表 */
  RemoveUserIds?: string[];
  /** 移除可以操作此命名空间的用户组ID列表 */
  RemoveGroupIds?: string[];
  /** 该命名空间下的服务对哪些命名空间可见 */
  ServiceExportTo?: string[];
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: boolean;
  /** 元数据 */
  Metadatas?: Metadata[];
}

/** 治理中心命名空间输入参数 */
declare interface GovernanceNamespaceInput {
  /** 命名空间名。 */
  Name: string;
  /** 描述信息。 */
  Comment?: string;
  /** 新增的可以操作此命名空间的用户ID列表 */
  UserIds?: string[];
  /** 新增的可以操作此命名空间的用户组ID列表 */
  GroupIds?: string[];
  /** 移除可以操作此命名空间的用户ID列表 */
  RemoveUserIds?: string[];
  /** 移除可以操作此命名空间的用户组ID列表 */
  RemoveGroupIds?: string[];
  /** 该命名空间下的服务对哪些命名空间下可见，1、为空或者不填写，表示仅当前命名空间可见2、列表内容仅一个元素，且为字符 *，表示所有命名空间可见（包括新增）3、列表内容为部份命名空间名称，则只对这些命名空间下可见 */
  ServiceExportTo?: string[];
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: boolean;
}

/** 治理中心服务信息。 */
declare interface GovernanceService {
  /** 服务名称。 */
  Name?: string;
  /** 命名空间名称。 */
  Namespace?: string;
  /** 元数据信息数组。 */
  Metadatas?: Metadata[];
  /** 描述信息。 */
  Comment?: string;
  /** 创建时间。 */
  CreateTime?: string;
  /** 修改时间。 */
  ModifyTime?: string;
  /** 服务所属部门。 */
  Department?: string;
  /** 服务所属业务。 */
  Business?: string;
  /** 健康服务实例数 */
  HealthyInstanceCount?: number;
  /** 服务实例总数 */
  TotalInstanceCount?: number;
  /** 服务ID */
  Id?: string;
  /** 是否可以编辑 */
  Editable?: boolean;
  /** 可以编辑该资源的用户ID */
  UserIds?: string[];
  /** 可以编辑该资源的用户组ID */
  GroupIds?: string[];
  /** 移除可以编辑该资源的用户ID */
  RemoveUserIds?: string[];
  /** 移除可以编辑该资源的用户组ID */
  RemoveGroupIds?: string[];
  /** 该服务对哪些命名空间可见 */
  ExportTo?: string[];
  /** 该服务信息摘要签名 */
  Revision?: string;
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: boolean;
  /** 隔离实例数 */
  IsolateInstanceCount?: number;
  /** 服务健康状态 */
  ServiceStatus?: number;
  /** 服务类型枚举值：0： 微服务（默认）1： MCP Server2： AI Agent */
  Type?: number;
  /** 服务元数据 */
  ExtendedMetadata?: ExtendedMetadata[];
}

/** 服务契约定义 */
declare interface GovernanceServiceContract {
  /** 契约名称 */
  Name: string;
  /** 所属服务命名空间 */
  Namespace: string;
  /** 协议 */
  Protocol: string;
  /** 契约ID */
  ID?: string;
  /** 所属服务名称 */
  Service?: string;
  /** 版本 */
  Version?: string;
  /** 信息摘要 */
  Revision?: string;
  /** 额外内容描述 */
  Content?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 契约接口列表 */
  Interfaces?: GovernanceInterfaceDescription[];
  /** 元数据 */
  Metadatas?: Metadata[];
}

/** 服务契约版本信息 */
declare interface GovernanceServiceContractVersion {
  /** 契约版本 */
  Version?: string;
  /** 契约名称 */
  Name?: string;
  /** 唯一名称 */
  Key?: string;
}

/** 服务实例组 */
declare interface GovernanceServiceDestination {
  /** 命名空间 */
  Namespace: string | null;
  /** 服务 */
  Service: string | null;
  /** 实例标签 */
  Labels?: RoutingDestinationRuleLabel[] | null;
}

/** 治理中心服务入参 */
declare interface GovernanceServiceInput {
  /** 服务名。 */
  Name: string;
  /** 服务所属命名空间。 */
  Namespace: string;
  /** 服务描述信息。 */
  Comment?: string;
  /** 服务元数据。 */
  Metadatas?: Metadata[];
  /** 服务所属部门。 */
  Department?: string;
  /** 服务所属业务。 */
  Business?: string;
  /** 被添加进来可以操作此命名空间的用户ID列表 */
  UserIds?: string[];
  /** 被添加进来可以操作此命名空间的用户组ID列表 */
  GroupIds?: string[];
  /** 从操作此命名空间的用户组ID列表被移除的ID列表 */
  RemoveUserIds?: string[];
  /** 从可以操作此命名空间的用户组ID列表中被移除的ID列表 */
  RemoveGroupIds?: string[];
  /** 该服务对哪些命名空间可见 */
  ExportTo?: string[];
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: boolean;
  /** 服务类型枚举值：0： 微服务（默认）1： MCP Server2： AI Agent默认值：0 */
  Type?: number;
  /** 拓展服务元数据 */
  ExtendedMetadata?: ExtendedMetadata[];
}

/** 路由 Host 维度证书状态 */
declare interface HostCertStatus {
  /** 域名 */
  Host?: string;
  /** 证书状态 */
  Status?: string;
  /** 证书 ID */
  CertId?: string | null;
  /** 证书来源：ssl=可跳 / native=不可跳 */
  CertSource?: string;
}

/** 实例监听端口信息 */
declare interface InstancePort {
  /** 监听的 http 端口范围。 */
  HttpPort?: string;
  /** 监听的 https 端口范围。 */
  HttpsPort?: string;
  /** 监听的 tcp 端口范围。 */
  TcpPort?: string;
  /** 监听的 udp 端口范围。 */
  UdpPort?: string;
}

/** 引擎实例的标签信息 */
declare interface InstanceTagInfo {
  /** 标签键 */
  TagKey?: string;
  /** 标签值 */
  TagValue?: string;
}

/** 公网负载均衡配置 */
declare interface InternetConfig {
  /** 公网地址版本，可选："IPV4" | "IPV6" 。不填默认 IPV4 。 */
  InternetAddressVersion?: string;
  /** 公网付费类型，当前仅可选："BANDWIDTH"。不填默认为 "BANDWIDTH" */
  InternetPayMode?: string;
  /** 公网带宽。 */
  InternetMaxBandwidthOut?: number;
  /** 负载均衡描述 */
  Description?: string;
  /** 负载均衡的规格类型，支持clb.c2.medium、clb.c3.small、clb.c3.medium、clb.c4.small、clb.c4.medium、clb.c4.large、clb.c4.xlarge，不传为共享型。 */
  SlaType?: string;
  /** 负载均衡是否多可用区 */
  MultiZoneFlag?: boolean;
  /** 主可用区 */
  MasterZoneId?: string;
  /** 备可用区 */
  SlaveZoneId?: string;
}

/** 键值对 */
declare interface KVMapping {
  /** 键值映射的键 */
  Key?: string;
  /** 键值映射的值 */
  Value?: string;
}

/** 键值对 */
declare interface KVPair {
  /** 键 */
  Key?: string;
  /** 值 */
  Value?: string;
}

/** Key/Value结构 */
declare interface KeyValue {
  /** 条件的Key */
  Key?: string;
  /** 条件的Value */
  Value?: string;
}

/** Kong网关主动健康检查配置 */
declare interface KongActiveHealthCheck {
  /** 主动健康检查健康探测间隔，单位：秒，0表示不开启 */
  HealthyInterval?: number;
  /** 主动健康检查异常探测间隔，单位：秒，0表示不开启 */
  UnHealthyInterval?: number;
  /** 在 GET HTTP 请求中使用的路径，以作为主动运行状况检查的探测器运行。默认： ”/”。 */
  HttpPath?: string;
  /** GET HTTP 请求的超时时间，单位：秒。默认 60。 */
  Timeout?: number;
  /** Host头 */
  HostHeader?: string;
}

/** 云原生网关证书 */
declare interface KongCertificate {
  /** 无 */
  Cert?: KongCertificatesPreview;
}

/** kong证书列表 */
declare interface KongCertificatesList {
  /** 证书列表总数 */
  Total?: number;
  /** 无 */
  CertificatesList?: KongCertificatesPreview[] | null;
  /** 证书列表总页数 */
  Pages?: number | null;
}

/** 云原生网关证书预览信息 */
declare interface KongCertificatesPreview {
  /** 证书名称 */
  Name?: string;
  /** Id */
  Id?: string;
  /** 绑定的域名 */
  BindDomains?: string[];
  /** 证书状态：expired(已过期) active(生效中) */
  Status?: string;
  /** 证书pem格式 */
  Crt?: string;
  /** 证书私钥 */
  Key?: string;
  /** 证书过期时间 */
  ExpireTime?: string;
  /** 证书上传时间 */
  CreateTime?: string;
  /** 证书签发时间 */
  IssueTime?: string;
  /** 证书来源：native(kong自定义证书) ssl(ssl平台证书) */
  CertSource?: string;
  /** ssl平台证书Id */
  CertId?: string;
  /** 证书类型枚举值：SVR： 服务证书CA： CA证书 */
  CertType?: string;
  /** 证书用途枚举值：SERVER： 用作服务端证书CLIENT： 用作客户端证书 */
  CertUsage?: string;
  /** 证书被引用的次数 */
  ReferCount?: number;
}

/** Kong网关被动健康检查配置 */
declare interface KongPassiveHealthCheck {
  /** 后端target协议类型，被动健康检查支持http和tcp，主动健康检查支持http */
  Type?: string;
}

/** 云原生网关路由信息 */
declare interface KongRoutePreview {
  /** 服务ID */
  ID: string;
  /** 服务名字 */
  Name?: string;
  /** HTTP 方法列表。 */
  Methods?: string[] | null;
  /** 路径列表。 */
  Paths?: string[] | null;
  /** 域名列表。 */
  Hosts?: string[] | null;
  /** 协议列表。 */
  Protocols?: string[];
  /** 是否保留 Host 头。 */
  PreserveHost?: boolean;
  /** HTTPS 重定向状态码。 */
  HttpsRedirectStatusCode?: number;
  /** 是否去除匹配的路径前缀。 */
  StripPath?: boolean;
  /** 创建时间。 */
  CreatedTime?: string;
  /** 是否开启了强制HTTPS */
  ForceHttps?: boolean | null;
  /** 服务名 */
  ServiceName?: string;
  /** 服务ID */
  ServiceID?: string;
  /** 目的端口 */
  DestinationPorts?: number[];
  /** 路由匹配的 Headers 键值列表 */
  Headers?: KVMapping[];
  /** 是否缓存请求body，默认true */
  RequestBuffering?: boolean;
  /** 是否缓存响应body，默认true */
  ResponseBuffering?: boolean;
  /** 正则优先级 */
  RegexPriority?: number;
  /** querystring参数 */
  QueryStringParameters?: KVMapping[];
  /** 路由来源 */
  RouteSource?: string;
  /** 用户绑定的业务标签（路由/服务标签分组能力，不含 Kong 内部 tag）。未绑定时字段为空数组或不返回。关联需求：路由/服务标签分组管理 */
  Tags?: KongUserTagKV[];
  /** 超时时间 */
  Timeout?: number | null;
  /** 路由超时配置的来源。 */
  TimeoutSource?: string;
  /** 路由各 Host 的证书状态列表 */
  HostCerts?: HostCertStatus[];
  /** 熔断标识：路由 route/inherited，服务 service；空串/缺失=无标识 */
  BreakerBadge?: string | null;
}

/** 云原生网关服务详细信息 */
declare interface KongServiceDetail {
  /** 服务ID */
  ID: string;
  /** 服务名字 */
  Name?: string;
  /** 后端协议 */
  Protocol?: string;
  /** 后端路径 */
  Path?: string | null;
  /** 后端延时，单位ms */
  Timeout?: number;
  /** 重试次数 */
  Retries?: number;
  /** 标签 */
  Tags?: string[] | null;
  /** 后端配置 */
  UpstreamInfo?: KongUpstreamInfo;
  /** 后端类型 */
  UpstreamType?: string;
  /** 是否可编辑 */
  Editable?: boolean;
  /** 创建时间 */
  CreatedTime?: string;
}

/** 云原生网关服务简洁预览信息 */
declare interface KongServiceLightPreview {
  /** 服务ID */
  ID?: string;
  /** 服务名字 */
  Name?: string;
  /** 后端配置 */
  UpstreamInfo?: KongUpstreamInfo;
  /** 后端类型 */
  UpstreamType?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 请求路径 */
  Path?: string | null;
  /** 后端协议 */
  Protocol?: string;
  /** 重试次数 */
  Retries?: number;
  /** 后端延时，单位ms */
  Timeout?: number;
}

/** 云原生网关服务预览信息 */
declare interface KongServicePreview {
  /** 服务ID */
  ID: string;
  /** 服务名字 */
  Name?: string;
  /** 标签 */
  Tags?: string[];
  /** 后端配置 */
  UpstreamInfo?: KongUpstreamInfo;
  /** 后端类型 */
  UpstreamType?: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 是否可编辑 */
  Editable?: boolean;
  /** 请求路径 */
  Path?: string | null;
  /** 该服务是否有服务级熔断策略。service=有，前端显示 [熔断]；空字符串=无，不显示 */
  BreakerBadge?: string | null;
  /** 该服务是否被别的熔断策略当作降级目标。referenced=被至少一个策略引用，前端显示 [降级目标]；空字符串=没有被引用，不显示 */
  FallbackTargetBadge?: string | null;
}

/** kong实例的服务和路由列表 */
declare interface KongServiceRoute {
  /** 服务信息 */
  Service?: KongServicePreview;
  /** 路由总条数 */
  RouteTotalCount?: number;
  /** 是否有未返回的路由 */
  RouteHasMore?: boolean;
  /** 路由信息 */
  Routes?: KongRoutePreview[];
}

/** kong服务路由列表 */
declare interface KongServiceRouteList {
  /** 路由列表。 */
  RouteList?: KongRoutePreview[];
  /** 总数 */
  TotalCount?: number;
}

/** 返回kong的服务和路由列表 */
declare interface KongServiceWithRoutes {
  /** 服务及路由列表 */
  ServiceList?: KongServiceRoute[];
  /** 总数 */
  TotalCount?: number;
}

/** kong实例的服务列表 */
declare interface KongServices {
  /** kong实例的服务列表 */
  ServiceList?: KongServicePreview[];
  /** 列表总数 */
  TotalCount?: number;
}

/** Kong Upstream中的Target */
declare interface KongTarget {
  /** Host */
  Host: string;
  /** 端口 */
  Port: number;
  /** 权重 */
  Weight: number;
  /** 创建时间 */
  CreatedTime?: string;
  /** Target 对应的 CVM 实例 ID。查询时由网关按 Target IP 在当前 VPC 反查得到；非 CVM 后端为空。 */
  CvmInstanceId?: string;
  /** CVM实例名称 */
  CvmInstanceName?: string;
  /** 健康状态 */
  Health?: string;
  /** Target ID */
  Id?: string;
  /** Target的来源 */
  Source?: string;
  /** target标签 */
  Tags?: string[];
}

/** 服务的后端配置 */
declare interface KongUpstreamInfo {
  /** IP或域名 */
  Host?: string;
  /** 端口 */
  Port?: number;
  /** 服务来源 ID。可通过 DescribeNativeGatewayServiceSources（查询网关服务来源实例列表）获取，或在控制台查看。 */
  SourceID?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 服务（注册中心或Kubernetes中的服务）名字 */
  ServiceName?: string;
  /** 服务后端类型是IPList时提供 */
  Targets?: KongTarget[] | null;
  /** 服务来源类型 */
  SourceType?: string;
  /** SCF函数类型 */
  ScfType?: string;
  /** SCF函数命名空间 */
  ScfNamespace?: string;
  /** SCF函数名 */
  ScfLambdaName?: string;
  /** SCF函数版本 */
  ScfLambdaQualifier?: string;
  /** 冷启动时间，单位秒 */
  SlowStart?: number;
  /** 负载均衡算法，默认为 round-robin，还支持 least-connections、consistent-hashing */
  Algorithm?: string;
  /** 一致性哈希依据。取值 ip、header、cookie。仅 Algorithm 为 consistent-hashing 时有效 */
  HashOn?: string;
  /** HashOn 为 header 时的请求 Header 名称，字符为数字、大小写字母、下划线和连字符 */
  HashOnHeader?: string;
  /** HashOn 为 cookie 时的 Cookie 名称，字符为数字、大小写字母、下划线和连字符 */
  HashOnCookie?: string;
  /** HashOn 为 cookie 时的 Cookie 路径。不传时为 /，必须以 / 开头 */
  HashOnCookiePath?: string;
  /** 一致性哈希的槽位数，范围 10 到 2147483647。仅 Algorithm 为 consistent-hashing 时有效 */
  Slots?: number;
  /** CVM 弹性伸缩组 ID，仅 UpstreamType 为 IPList 时有效。可通过弹性伸缩控制台或 DescribeAutoScalingGroups 获取，且伸缩组 VPC 须与网关 VPC 一致。 */
  AutoScalingGroupID?: string;
  /** CVM弹性伸缩组端口 */
  AutoScalingCvmPort?: number;
  /** CVM弹性伸缩组使用的CVM TAT命令状态 */
  AutoScalingTatCmdStatus?: string;
  /** CVM弹性伸缩组生命周期挂钩状态 */
  AutoScalingHookStatus?: string;
  /** 服务来源的名字 */
  SourceName?: string;
  /** 精确的服务来源类型，新建服务来源时候传入的类型 */
  RealSourceType?: string;
  /** upstream健康状态HEALTHY（健康）, UNHEALTHY（异常）, HEALTHCHECKS_OFF（未开启）和NONE（不支持健康检查） */
  HealthStatus?: string;
  /** 云函数是否开启CAM鉴权，不填时默认为开启(true) */
  ScfCamAuthEnable?: boolean;
  /** 云函数是否开启Base64编码，默认为false */
  ScfIsBase64Encoded?: boolean;
  /** 云函数是否开启响应集成，默认为false */
  ScfIsIntegratedResponse?: boolean;
}

/** kong后端upstream列表 */
declare interface KongUpstreamList {
  /** 无 */
  UpstreamList?: KongUpstreamPreview[];
}

/** 云原生网关Upstream信息 */
declare interface KongUpstreamPreview {
  /** 服务ID */
  ID: string;
  /** 服务名字 */
  Name?: string;
  /** 后端配置 */
  Target?: KongTarget[];
}

/** 用户业务标签的 KV 表示（路由/服务标签分组） */
declare interface KongUserTagKV {
  /** 标签 ID */
  TagId?: number;
  /** 标签 Key */
  TagKey?: string;
  /** 标签 Value */
  TagValue?: string;
}

/** 标签 */
declare interface Label {
  /** 标签键名称 */
  Key?: string;
  /** 标签值 */
  Value?: string;
}

/** 泳道入口信息 */
declare interface LaneTrafficEntry {
  /** // type == "polarismesh.cn/gateway/tse-gateway, 则 selector 为 TSEGatewaySelector // type == "polarismesh.cn/gateway/spring-cloud-gateway", 则 selector 为 ServiceGatewaySelector // type == "polarismesh.cn/service, 则 selector 为 ServiceSelector */
  EntryType?: string | null;
  /** TSE云原生网关选择器 */
  TSEGatewaySelector?: TSEGatewaySelector | null;
  /** 微服务网关选择器 */
  ServiceGatewaySelector?: ServiceGatewaySelector | null;
  /** 普通微服务选择器 */
  ServiceSelector?: ServiceSelector | null;
}

/** 参数限流的规则 */
declare interface LimitRule {
  /** 精确限流阈值 */
  AccurateQpsThresholds?: AccurateQpsThreshold[];
  /** 请求匹配条件 */
  Filters?: RuleFilter[];
  /** 参数限流依据组合 */
  LimitBy?: KeyValue[];
  /** 限流阈值 */
  QpsThresholds?: QpsThreshold[];
  /** 是否启用该条参数限流规则。不传或 true 表示启用；false 表示禁用，配置保留但不对流量生效。与 LimitDetail.Enabled（整个限流插件开关）相互独立。 */
  Enabled?: boolean;
}

/** LLM 模型 API 列表 */
declare interface ListCloudNativeAPIGatewayLLMModelAPI {
  /** 总数 */
  TotalCount?: number;
  /** AI 网关模型 API 列表。 */
  DataList?: CloudNativeAPIGatewayLLMModelAPI[];
}

/** LLM 模型服务列表 */
declare interface ListCloudNativeAPIGatewayLLMModelService {
  /** 模型服务数量。 */
  TotalCount?: number;
  /** 模型服务列表。 */
  DataList?: CloudNativeAPIGatewayLLMModelService[];
}

/** 获取云原生API网关实例列表响应结果。 */
declare interface ListCloudNativeAPIGatewayResult {
  /** 总数。 */
  TotalCount: number;
  /** 云原生API网关实例列表。 */
  GatewayList: DescribeCloudNativeAPIGatewayResult[];
}

/** 获取云原生API网关实例策略绑定网关分组列表响应结果。 */
declare interface ListCloudNativeAPIGatewayStrategyBindingGroupInfoResult {
  /** 数量 */
  TotalCount: number;
  /** 云原生API网关实例策略绑定网关分组列表 */
  GroupInfos: CloudNativeAPIGatewayStrategyBindingGroupInfo[];
}

/** 获取云原生API网关实例策略响应结果。 */
declare interface ListCloudNativeAPIGatewayStrategyResult {
  /** 总数。 */
  TotalCount: number;
  /** 云原生API网关实例策略列表。 */
  StrategyList: CloudNativeAPIGatewayStrategy[];
}

/** 列表过滤条件，模糊匹配 */
declare interface ListFilter {
  /** 过滤字段 */
  Key?: string;
  /** 过滤值 */
  Value?: string;
}

/** 新增Location字段，展示zone/region/campus */
declare interface Location {
  /** 大区 */
  Region?: string;
  /** 可用区 */
  Zone?: string;
  /** 机房 */
  Campus?: string;
}

/** 引擎实例维护窗口 */
declare interface MaintenanceWindow {
  /** 时区 */
  TimeZone?: string;
  /** 星期 */
  DayOfWeek?: number;
  /** 开始时间参数格式：hh:mm */
  StartTime?: string;
  /** 结束时间参数格式：hh:mm */
  EndTime?: string;
}

/** 元数据信息 */
declare interface Metadata {
  /** 元数据键名。 */
  Key: string;
  /** 元数据键值。不填则默认为空字符串。 */
  Value?: string;
}

/** 修改自定义安全护栏策略结果 */
declare interface ModifyAIGWCustomGuardrailPolicyResult {
  /** 本次配置同步是否全部成功。即使云 API 未返回 Response.Error，仍须检查此值、SyncStatus 和 FailedResources。 */
  Success?: boolean;
  /** 变更后的策略 */
  Policy?: CustomGuardrailPolicy;
  /** 本次同步成功的业务资源引用；Modify 返回的不是严格的新增差集。 */
  AddedResources?: CustomGuardrailResourceRef[];
  /** 与修改前相比移除的 Route 绑定数量；一个业务资源可有多条 Route，因此不等于业务资源数量。 */
  RemovedCount?: number;
  /** 失败资源及原因；非空表示配置同步仍需处理，不要因 HTTP 200 判定全部成功。 */
  FailedResources?: CustomGuardrailSyncFailure[];
  /** 同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。 */
  SyncStatus?: string;
}

/** Nacos副本信息 */
declare interface NacosReplica {
  /** 名称 */
  Name?: string;
  /** 角色 */
  Role?: string;
  /** 状态 */
  Status?: string;
  /** 子网ID */
  SubnetId?: string;
  /** 可用区ID */
  Zone?: string;
  /** 可用区ID */
  ZoneId?: string;
  /** VPC ID */
  VpcId?: string;
}

/** nacos服务端接口列表，用于云监控 */
declare interface NacosServerInterface {
  /** 接口名 */
  Interface?: string;
}

/** 云原生网关分组信息 */
declare interface NativeGatewayServerGroup {
  /** 云原生网关分组唯一id */
  GroupId?: string;
  /** 分组名 */
  Name?: string;
  /** 描述信息 */
  Description?: string;
  /** 节点规格、节点数信息 */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig;
  /** 网关分组状态。 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 是否是默认分组。0：否。1：是。 */
  IsFirstGroup?: number;
  /** 关联策略信息 */
  BindingStrategy?: CloudNativeAPIGatewayStrategy;
  /** 网关实例 id */
  GatewayId?: string;
  /** 带宽 */
  InternetMaxBandwidthOut?: number;
  /** 修改时间 */
  ModifyTime?: string;
  /** 子网id */
  SubnetIds?: string;
  /** 分组默认权重 */
  DefaultWeight?: number;
  /** 弹性节点 */
  ElasticNumber?: number;
  /** 是否支持TOA */
  SupportTOA?: boolean;
  /** 是否支持IPV6 */
  SupportIPV6?: boolean;
}

/** 网关分组列表 */
declare interface NativeGatewayServerGroups {
  /** 总数 */
  TotalCount: number;
  /** 分组信息数组。 */
  GatewayGroupList: NativeGatewayServerGroup[];
}

/** 网关数据来源单个描述 */
declare interface NativeGatewayServiceSourceItem {
  /** 网关实例ID */
  GatewayID: string;
  /** 服务来源ID */
  SourceID: string;
  /** 服务来源名称 */
  SourceName: string;
  /** 服务来源类型 */
  SourceType: string;
  /** 服务来源额外信息 */
  SourceInfo: SourceInfo;
  /** 创建时间 */
  CreateTime: string;
  /** 修改时间 */
  ModifyTime: string;
}

/** 网络访问策略 */
declare interface NetworkAccessControl {
  /** 访问模式：Whitelist|Blacklist */
  Mode: string;
  /** 白名单列表 */
  CidrWhiteList?: string[];
  /** 黑名单列表 */
  CidrBlackList?: string[];
  /** 访问策略来源：GlobalConfig / Custom。Describe 回填；Modify 入参不传默认 Custom。 */
  AccessControlSource?: string | null;
  /** 全局配置ID */
  GlobalConfigId?: string | null;
  /** 引用配置名（Describe 回填） */
  ConfigName?: string | null;
  /** 引用配置的 Type（Describe 回填） */
  ConfigType?: string | null;
  /** 同步状态：pushing / synced / failed（Describe 回填） */
  SyncStatus?: string | null;
  /** 同步失败原因（Describe 回填） */
  SyncMessage?: string | null;
}

/** 北极星日志主题信息 */
declare interface PolarisCLSTopicInfo {
  /** 日志集ID */
  LogSetId?: string;
  /** 日志集名称 */
  LogSetName?: string;
  /** 日志主题ID */
  TopicId?: string;
  /** 日志主题名称 */
  TopicName?: string;
}

/** 查询Limiter的接入地址 */
declare interface PolarisLimiterAddress {
  /** VPC接入IP列表 */
  IntranetAddress?: string;
}

/** 公网地址信息 */
declare interface PublicAddressConfig {
  /** 公网 ip */
  Vip?: string;
  /** 公网最大带宽 */
  InternetMaxBandwidthOut?: number;
  /** 公网所属分组 id */
  GroupId?: string;
  /** 公网所属分组名 */
  GroupName?: string;
  /** 公网负载均衡 id */
  NetworkId?: string;
  /** 公网负载均衡描述 */
  Description?: string;
}

/** 云原生网关限流插件Qps阈值 */
declare interface QpsThreshold {
  /** 阈值 */
  Max: number;
  /** qps阈值控制维度,包含:second、minute、hour、day、month、year */
  Unit: string;
}

/** 配置发布版本信息 */
declare interface ReleaseVersion {
  /** 配置发布的版本 */
  Name?: string;
  /** 是否生效 */
  Active?: boolean;
  /** 配置发布的ID */
  Id?: string;
  /** 配置发布的命名空间 */
  Namespace?: string;
  /** 配置发布的分组 */
  Group?: string;
  /** 配置发布的文件名 */
  FileName?: string;
}

/** 路由 WAF 状态 */
declare interface RouteWafStatus {
  /** 路由的名字 */
  Name?: string;
  /** 路由的 ID */
  Id?: string;
  /** 路由是否开启 WAF 防护 */
  Status?: string;
  /** 方法 */
  Methods?: string[];
  /** 路径 */
  Paths?: string[];
  /** 域名 */
  Hosts?: string[];
  /** 路由对应服务的名字 */
  ServiceName?: string;
  /** 路由对应服务的ID */
  ServiceId?: string;
}

/** 目标服务实例实例标签信息 */
declare interface RoutingDestinationRuleLabel {
  /** 标签键 */
  LabelKey?: string | null;
  /** 标签值 */
  LabelValue?: string | null;
  /** 表达式类型 */
  LabelType?: string | null;
  /** 值类型 */
  LabelValueType?: string | null;
}

/** 限流规则的Filter */
declare interface RuleFilter {
  /** 限流条件的Key */
  Key?: string;
  /** header或query对应的name */
  Name?: string;
  /** 操作符 */
  Operator?: string;
  /** 限流条件的Values */
  Values?: string[];
}

/** 微服务注册引擎实例 */
declare interface SREInstance {
  /** 实例ID */
  InstanceId?: string;
  /** 名称 */
  Name?: string;
  /** 版本号 */
  Edition?: string;
  /** 状态, 枚举值:creating/create_fail/running/updating/update_fail/restarting/restart_fail/destroying/destroy_fail */
  Status?: string;
  /** 规格ID */
  SpecId?: string;
  /** 副本数 */
  Replica?: number;
  /** 类型 */
  Type?: string;
  /** Vpc iD */
  VpcId?: string;
  /** 子网ID */
  SubnetIds?: string[];
  /** 是否开启持久化存储 */
  EnableStorage?: boolean;
  /** 数据存储方式 */
  StorageType?: string;
  /** 云硬盘容量 */
  StorageCapacity?: number;
  /** 计费方式 */
  Paymode?: string;
  /** EKS集群的ID */
  EKSClusterID?: string;
  /** 集群创建时间 */
  CreateTime?: string;
  /** 环境配置信息列表 */
  EnvInfos?: EnvInfo[];
  /** 引擎所在的区域 */
  EngineRegion?: string;
  /** 注册引擎是否开启公网 */
  EnableInternet?: boolean;
  /** 私有网络列表信息 */
  VpcInfos?: VpcInfo[];
  /** 服务治理相关信息列表 */
  ServiceGovernanceInfos?: ServiceGovernanceInfo[];
  /** 实例的标签信息 */
  Tags?: KVPair[];
  /** 引擎实例是否开启控制台公网访问地址 */
  EnableConsoleInternet?: boolean;
  /** 引擎实例是否开启控制台内网访问地址 */
  EnableConsoleIntranet?: boolean;
  /** 引擎实例是否展示参数配置页面 */
  ConfigInfoVisible?: boolean;
  /** 引擎实例控制台默认密码 */
  ConsoleDefaultPwd?: string;
  /** 交易付费类型，0后付费/1预付费 */
  TradeType?: number;
  /** 自动续费标记：0表示默认状态(用户未设置，即初始状态)， 1表示自动续费，2表示明确不自动续费 */
  AutoRenewFlag?: number;
  /** 预付费到期时间 */
  CurDeadline?: string;
  /** 隔离开始时间 */
  IsolateTime?: string;
  /** 实例地域相关的描述信息 */
  RegionInfos?: DescribeInstanceRegionInfo[];
  /** 所在EKS环境，分为common和yunti */
  EKSType?: string;
  /** 引擎的产品版本 */
  FeatureVersion?: string;
  /** 引擎实例是否开启客户端内网访问地址 */
  EnableClientIntranet?: boolean;
  /** 存储额外配置选项 */
  StorageOption?: StorageOption[];
  /** Zookeeper的额外环境数据信息 */
  ZookeeperRegionInfo?: ZookeeperRegionInfo;
  /** 部署架构 */
  DeployMode?: string;
  /** 全局属性 */
  GlobalType?: string;
  /** 所属组类型 */
  GroupType?: string;
  /** 组id */
  GroupId?: string[];
  /** 是否为主地域 */
  IsMainRegion?: boolean;
  /** 是否禁止变更 */
  MutationEnabled?: boolean;
  /** 禁止限流 */
  MaxCapacityLimitEnabled?: boolean;
  /** 维护窗口 */
  MaintenanceWindow?: MaintenanceWindow[];
  /** 标签信息 */
  TagInfos?: InstanceTagInfo[];
}

/** 微服务网关选择器 */
declare interface ServiceGatewaySelector {
  /** 命名空间 */
  Namespace: string | null;
  /** 服务 */
  Service: string | null;
  /** 实例标签 */
  Labels?: Label[] | null;
}

/** 服务治理相关的信息 */
declare interface ServiceGovernanceInfo {
  /** 引擎所在的地域 */
  EngineRegion: string;
  /** 服务治理引擎绑定的kubernetes集群信息 */
  BoundK8SInfos?: BoundK8SInfo[];
  /** 服务治理引擎绑定的网络信息 */
  VpcInfos?: VpcInfo[];
  /** 当前实例鉴权是否开启 */
  AuthOpen?: boolean;
  /** 该实例支持的功能，鉴权就是 Auth */
  Features?: string[];
  /** 主账户名默认为 polaris，该值为主账户的默认密码 */
  MainPassword?: string;
  /** 服务治理pushgateway引擎绑定的网络信息 */
  PgwVpcInfos?: VpcInfo[];
  /** 服务治理限流server引擎绑定的网络信息 */
  LimiterVpcInfos?: VpcInfo[];
  /** 引擎关联CLS日志主题信息 */
  CLSTopics?: PolarisCLSTopicInfo[];
  /** 子用户密码 */
  SubPassword?: string;
  /** 是否允许变更 */
  DisableMutation?: boolean;
  /** 是否开启限流 */
  MaxCapacityLimitEnabled?: boolean;
}

/** 普通服务选择器 */
declare interface ServiceSelector {
  /** 命名空间 */
  Namespace: string | null;
  /** 服务 */
  Service: string | null;
  /** 实例标签 */
  Labels?: Label[] | null;
}

/** 服务的 WAF 状态 */
declare interface ServiceWafStatus {
  /** 服务的名字 */
  Name?: string;
  /** 服务的 ID */
  Id?: string;
  /** 服务的类型 */
  Type?: string;
  /** 服务是否开启 WAF 防护 */
  Status?: string;
}

/** 服务来源 */
declare interface SourceInfo {
  /** 微服务引擎接入IP地址信息 */
  Addresses?: string[];
  /** 微服务引擎VPC信息 */
  VpcInfo?: SourceInstanceVpcInfo;
  /** 微服务引擎鉴权信息 */
  Auth?: SourceInstanceAuth;
}

/** 实例鉴权信息 */
declare interface SourceInstanceAuth {
  /** 用户名 */
  Username?: string;
  /** 账户密码 */
  Password?: string;
  /** 访问凭据 token */
  AccessToken?: string;
}

/** 微服务引擎实例的VPC信息 */
declare interface SourceInstanceVpcInfo {
  /** 微服务引擎VPC信息 */
  VpcID?: string;
  /** 微服务引擎子网信息 */
  SubnetID?: string;
}

/** 存储的额外选项 */
declare interface StorageOption {
  /** 存储对象，分为snap和txn两种 */
  Name?: string;
  /** 存储类型，分为三类CLOUD_PREMIUM/CLOUD_SSD/CLOUD_SSD_PLUS，分别对应高性能云硬盘、SSD云硬盘、增强型SSD云硬盘 */
  Type?: string;
  /** 存储容量，[50, 3200]的范围 */
  Capacity?: number;
}

/** 网关服务信息匹配条件 */
declare interface TSEGatewaySelector {
  /** 网关引擎实例ID */
  GatewayId: string | null;
  /** 网关服务 */
  Services?: string[] | null;
}

/** 按标签 K:V 过滤条件（关联需求：路由/服务标签分组管理） */
declare interface TagKVFilter {
  /** 标签 Key，长度 1~64 */
  TagKey: string;
  /** 标签 Value，长度 1~128 */
  TagValue: string;
}

/** 泳道流量灰度规则 */
declare interface TrafficGray {
  /** 流量灰度规则，按比例灰度或预热方式 */
  Mode?: string;
  /** 按比例灰度的百分比值1-100 */
  Percent?: number;
  /** 预热的间隔 */
  IntervalSecond?: number;
  /** 预热的曲度 */
  Curvature?: number;
}

/** 更新云原生API网关响应结果。 */
declare interface UpdateCloudNativeAPIGatewayResult {
  /** 云原生API网关ID。 */
  GatewayId?: string;
  /** 云原生网关状态。 */
  Status?: string;
  /** 任务ID */
  TaskId?: string;
}

/** 云原生网关健康检查配置 */
declare interface UpstreamHealthCheckConfig {
  /** 开启主动健康检查 */
  EnableActiveHealthCheck?: boolean;
  /** 主动健康检查配置 */
  ActiveHealthCheck?: KongActiveHealthCheck;
  /** 开启被动健康检查 */
  EnablePassiveHealthCheck?: boolean;
  /** 被动健康检查配置 */
  PassiveHealthCheck?: KongPassiveHealthCheck;
  /** 连续健康阈值，单位：次 */
  Successes?: number;
  /** 连续异常阈值，单位：次 */
  Failures?: number;
  /** 超时阈值，单位：次 */
  Timeouts?: number;
  /** 健康HTTP状态码 */
  HealthyHttpStatuses?: number[];
  /** 异常HTTP状态码 */
  UnhealthyHttpStatuses?: number[];
  /** 健康检查监控上报的数据屏蔽权重为0的节点 */
  IgnoreZeroWeightNodes?: boolean | null;
  /** 健康检查支持权重为0节点 */
  ZeroWeightHeathCheck?: boolean;
}

/** 私有网络信息 */
declare interface VpcInfo {
  /** Vpc Id */
  VpcId: string;
  /** 子网ID */
  SubnetId: string;
  /** 内网访问地址 */
  IntranetAddress?: string;
  /** 负载均衡均衡接入点子网ID */
  LbSubnetId?: string;
}

/** zk的系统参数描述 */
declare interface ZooKeeperConfigInfo {
  /** 参数名称 */
  ConfigName?: string;
  /** 当前运行参数值 */
  CurrentValue?: string;
  /** 配置的类型说明 */
  ConfigType?: string | null;
  /** 配置类型的限制描述 */
  ConfigTypeLimit?: string | null;
  /** 默认运行参数值 */
  DefaultValue?: string | null;
  /** 参数描述说明 */
  Desc?: string | null;
  /** true表示只读，不支持修改 */
  ReadOnly?: boolean | null;
  /** 对应的分组:zoo、sasl、env */
  GroupName?: string | null;
  /** 依赖的配置项，需要同时满足 */
  DependencyConfigs?: string | null;
  /** 分组中文显示名称 */
  GroupNameDesc?: string | null;
}

/** Zookeeper的地域额外信息记录 */
declare interface ZookeeperRegionInfo {
  /** 部署架构信息- SingleRegion: 普通单地域- MultiRegion: 普通多地域场景- MasterSlave: 两地域，主备地域场景 */
  DeployMode?: string;
  /** 主地域的额外信息 */
  MainRegion?: ZookeeperRegionMyIdInfo;
  /** 其他地域的额外信息 */
  OtherRegions?: ZookeeperRegionMyIdInfo[];
}

/** Zookeeper的地域信息的 myid 信息记录 */
declare interface ZookeeperRegionMyIdInfo {
  /** 地域信息 */
  Region?: string;
  /** myid 的起始号段 */
  MyIdStart?: number;
  /** myid 的结束号段 */
  MyIdEnd?: number;
}

/** Zookeeper副本信息 */
declare interface ZookeeperReplica {
  /** 名称 */
  Name?: string;
  /** 角色 */
  Role?: string;
  /** 状态 */
  Status?: string;
  /** 子网ID */
  SubnetId?: string;
  /** 可用区ID */
  Zone?: string;
  /** 可用区ID */
  ZoneId?: string;
  /** 别名 */
  AliasName?: string;
  /** VPC ID */
  VpcId?: string;
}

/** Zookeeper服务端接口列表，用于云监控 */
declare interface ZookeeperServerInterface {
  /** 接口名 */
  Interface?: string;
}

declare interface AddCloudNativeAPIGatewayConsumerGroupAuthRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 授权资源类型。枚举值：ModelAPI：模型 APIMCPServer：MCP Server */
  ResourceType: string;
  /** 对应资源的 ID。ResourceType=ModelAPI 时是模型 API IDResourceType=MCPServer 时是 MCP Server ID */
  ResourceId: string;
  /** 消费者组 ID 列表（每个 ID 以 cg- 开头），长度 1-10。 */
  ConsumerGroupIds: string[];
  /** AI网关模型可用范围 */
  ModelScopes?: AIGWModelScope[];
}

declare interface AddCloudNativeAPIGatewayConsumerGroupAuthResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddCloudNativeAPIGatewayConsumerInGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组 ID（以 cg- 开头）。 */
  ConsumerGroupId: string;
  /** 消费者 ID 列表，长度 1-10。 */
  ConsumerIds: string[];
}

declare interface AddCloudNativeAPIGatewayConsumerInGroupResponse {
  /** 是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindAutoScalerResourceStrategyToGroupsRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId: string;
  /** 网关分组ID列表 */
  GroupIds: string[];
}

declare interface BindAutoScalerResourceStrategyToGroupsResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CloseWafProtectionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 防护资源的类型。- Global 实例- Service 服务- Route 路由- Object 对象 */
  Type: string;
  /** 当资源类型 Type 是 Service 或 Route 的时候，传入的服务或路由的列表 */
  List?: string[];
}

declare interface CloseWafProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAIGWCustomGuardrailPolicyRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 策略名称，同一网关内唯一，长度 1～64 */
  Name: string;
  /** 审核服务配置 */
  ServiceConfig: CustomGuardrailServiceConfigInput;
  /** 审核响应判定配置 */
  DecisionConfig: CustomGuardrailDecisionConfigInput;
  /** 资源绑定范围，global 或 resource。修改时传入的是新的完整范围，不是增量追加。 */
  Scope: CustomGuardrailScopeInput;
  /** 必填，必须显式选择鉴权类型；无鉴权填写 {"AuthType":"none"}。 */
  AuthConfig: CustomGuardrailAuthConfigInput;
  /** 必填，Direction、HandleAction、TimeoutMs、FailureMode 四项均须显式填写。 */
  BehaviorConfig: CustomGuardrailBehaviorConfigInput;
  /** 策略描述，最长 200 */
  Description?: string;
  /** 是否启用策略，默认 true */
  Enabled?: boolean;
  /** 过滤与采样配置 */
  FilterConfig?: CustomGuardrailFilterConfigInput;
}

declare interface CreateAIGWCustomGuardrailPolicyResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: CreateAIGWCustomGuardrailPolicyResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAutoScalerResourceStrategyRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略名称 */
  StrategyName: string;
  /** 策略描述 */
  Description?: string;
  /** 指标伸缩配置 */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig;
  /** 定时伸缩配置列表 */
  CronScalerConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig;
  /** 最大节点数 */
  MaxReplicas?: number;
  /** 定时伸缩配置 */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig;
}

declare interface CreateAutoScalerResourceStrategyResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 策略Id */
  StrategyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayCanaryRuleRequest {
  /** 网关 ID */
  GatewayId: string;
  /** 服务 ID */
  ServiceId: string;
  /** 灰度规则配置 */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule;
  /** 灰度规则配置列表，如果配置了此参数，将以此参数为准，忽略CanaryRule参数 */
  CanaryRuleList?: CloudNativeAPIGatewayCanaryRule[];
}

declare interface CreateCloudNativeAPIGatewayCanaryRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayCertificateRequest {
  /** 网关ID */
  GatewayId: string;
  /** ssl平台证书 Id */
  CertId: string;
  /** 绑定的域名 */
  BindDomains?: string[];
  /** 证书名称 */
  Name?: string;
  /** 证书类型枚举值：SVR： 服务证书CA： CA证书 */
  CertType?: string;
  /** 证书用途枚举值：SERVER： 用作服务端证书CLIENT： 用作客户端证书 */
  CertUsage?: string;
  /** 证书私钥 */
  Key?: string;
  /** 证书pem格式 */
  Crt?: string;
}

declare interface CreateCloudNativeAPIGatewayCertificateResponse {
  /** 创建证书结果 */
  Result?: CertificateInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayConsumerGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组名称，最长 60 字符。同一网关下唯一。 */
  Name: string;
  /** 启用状态。枚举值：Enable：启用Disable：禁用 */
  Status: string;
  /** 消费者组描述。最长 200 字符。 */
  Description?: string;
  /** 调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。 */
  OperationSource?: string;
  /** 仅 CustomOrganization 使用。1–32 个当前网关自定义父部门 UUID，完整保留多父关系；省略时挂自定义根，空数组非法。不得使用同步部门或未归属组。Legacy 不使用此字段。 */
  ParentConsumerGroupIds?: string[];
}

declare interface CreateCloudNativeAPIGatewayConsumerGroupResponse {
  /** 创建结果。包含成功标识与新建资源 ID。 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayConsumerRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者名称，最长 60 字符。同一网关下唯一。 */
  Name: string;
  /** 优先级枚举值：High： 高优Medium： 中优Low： 低优 */
  Priority?: string;
  /** 消费者描述。最长 200 字符。 */
  Description?: string;
  /** 调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。 */
  OperationSource?: string;
  /** 仅 CustomOrganization 使用 Active 或 Disabled，默认 Active。Legacy 不新增状态行为。 */
  Status?: string;
  /** 密钥关联方式，三选一枚举。不传时兼容老逻辑（等价于 None 或 Existing，取决于是否传 SecretKeyId）枚举值：Existing： 选择已有密钥AutoGenerate： 自动生成并关联密钥None： 暂不关联密钥默认值：None */
  SecretBindType?: string;
  /** 自动生成密钥的参数体。仅当 SecretBindType="AutoGenerate" 时必填，其他分支禁止携带，否则返回 InvalidParameterValue.CreateError。 */
  AutoSecretKey?: AutoSecretKey;
}

declare interface CreateCloudNativeAPIGatewayConsumerResponse {
  /** 创建结果。包含成功标识与新建资源 ID。 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayLLMModelAPIRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API 名称，最长 60 字符。同一网关下唯一。 */
  Name: string;
  /** 业务场景。枚举值：Chat：聊天Image：图像（需要网关版本 ≥ 3.9.3） */
  SceneType: string;
  /** 请求协议（小写）。当前仅支持：openai */
  RequestProtocol: string;
  /** 关联的模型服务 ID 列表，长度 1-10。注：字段名建议改为 ModelServiceIds，当前保留用于兼容。 */
  ListModelServiceId: string[];
  /** 路由列表，至少 1 条。每条包含 Methods/Paths/Hosts 等 Kong 路由属性。 */
  RouteList: DefaultKongRoute[];
  /** 统一前缀路径（可选）。例如 /v1/openai。 */
  BasePath?: string;
  /** 模型 API 描述。最长 200 字符。 */
  Description?: string;
  /** 多模型服务路由策略。AUTO 智能压缩通过 AutoRouteConfig.CompressionEnabled 控制；修改路由为整体替换，不传此开关视为关闭智能压缩。 */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute;
  /** Header 路由匹配规则。当前仅支持 Operator=exact。 */
  MatchHeaders?: AIGWKVMatch[];
  /** 是否启用跨服务 Fallback。开启后需提供 CrossServiceFallbackConfig。 */
  EnableCrossServiceFallback?: boolean;
  /** 跨服务 Fallback 配置。EnableCrossServiceFallback=true 时必填。 */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig;
  /** 标签过滤策略。需要网关版本 ≥ 3.9.4。 */
  TagFilter?: AIGWTagFilter;
  /** 日志输出配置（请求/响应 payload 落 LLM Log）。需要网关版本 ≥ 3.9.4。 */
  LogConfig?: AIGWLogConfig;
  /** Rerank场景最大文档数高级配置 */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig;
  /** 敏感信息路由配置。PolicyIds 可选择已启用且生效范围覆盖本模型 API 的内容安全策略，最多 10 个，不得重复。 */
  SensitiveWordRoute?: AIGWSensitiveWordRoute;
  /** 请求优先级调度配置 */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig;
  /** 按请求体顶层 model 字段选择模型 API 的入口路由配置。传入对象即启用，ModelNames 须为非空列表；不传表示不启用。仅用于 Chat 场景下受支持的 POST 路由：openai 协议的 /v1/chat/completions、/v1/responses，或 anthropic 协议的 /v1/messages。公有云要求网关版本不低于 3.9.8，TCS 要求不低于 3.9.6。 */
  ModelNameRoute?: AIGWModelNameRoute;
  /** 单模型 API 的顶层标准模型名称。仅当 ListModelServiceId 包含一个模型服务且未配置 ModelServiceRoute 时可设置；多模型场景应在对应路由或降级条目中配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
}

declare interface CreateCloudNativeAPIGatewayLLMModelAPIResponse {
  /** 是否成功。 */
  Result?: boolean;
  /** 模型 API ID，全局唯一标识。 */
  ModelAPIId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayLLMModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 服务名称，最长60个字符，支持中英文大小写、数字及分隔符（“-”、“_”)，不能以数字和分隔符开头，不能以分隔符结尾。 */
  Name: string;
  /** 服务类型。目前仅支持 LLMService。枚举值：LLMService： 大语言模型服务 */
  ServiceType: string;
  /** 选择模型提供商, 选项：OpenAI、Anthropic、Azure OpenAI等。 */
  ModelProvider: string;
  /** API协议标准，根据供应商动态变化：OpenAI→OpenAI/v1，Anthropic→Anthropic/v1等 */
  ModelProtocol: string;
  /** 模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。 */
  ModelSelector: string;
  /** LLM 厂商颁发的认证信息 token 。 */
  SecretKeyIds?: string[];
  /** 默认模型，模型选择方式为 Specify 时必填。 */
  DefaultModel?: string;
  /** 开启模型降级，模型选择方式为 Specify 时必填。 */
  EnableModelFallback?: boolean;
  /** 可以配置备用模型规则，EnableSpecifyModelFallbackxa0为 true 时必填。 */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule;
  /** 开启模型参数校验，是否校验客户端传递的 model 参数,xa0模型选择方式为 PassThrough 时必填 */
  EnableModelParamCheck?: boolean;
  /** 模型检验信息，EnableModelParamCheckxa0为 true 时必填。 */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo;
  /** 描述。 */
  Description?: string;
  /** 服务提供商自定义 url */
  UpstreamURL?: string;
  /** 连接超时时间取值范围：[1, 3600000]单位：毫秒默认值：10000 */
  ConnectTimeout?: number;
  /** 写入超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000 */
  WriteTimeout?: number;
  /** 读取超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000 */
  ReadTimeout?: number;
  /** 重试次数取值范围：[0, 5]单位：次默认值：0 */
  Retries?: number;
  /** 路径拼接模式枚举值：FixedPath： 固定地址AutoConcat： 自动拼接 */
  UpstreamUrlMode?: string;
  /** sni */
  SNI?: string;
  /** 模型服务级别的配额上限（RPM/TPM）。需要网关版本 ≥ 3.9.4。 */
  QuotaLimit?: AIGWLLMQuotaLimit;
  /** 标签 */
  Tags?: string[];
  /** 参数改写规则 */
  ModelRewriteRules?: AIGWModelRewriteRule[];
  /** 模型自定义供应商名称 */
  CustomProviderName?: string;
  /** 模型自定义供应商 ID */
  CustomProviderId?: string;
  /** 外部服务来源ID */
  ExternalInstanceId?: string;
  /** 其他参数 */
  ExtParams?: KeyValue[];
  /** 密钥轮转开关 */
  KeyRotationEnabled?: boolean;
  /** 密钥轮转周期单位：天数 */
  KeyRotationPeriodDays?: number;
  /** 来源服务 ID。 */
  SourceId?: string;
  /** 命名空间。 */
  Namespace?: string;
  /** 服务名称。 */
  ServiceName?: string;
  /** 协议类型，如 OpenAI、Custom。 */
  Protocol?: string;
  /** 负载均衡配置 */
  LoadBalanceConfig?: AIGWLoadBalanceConfig;
  /** 智能负载均衡配置 */
  SmartBalance?: AIGWSmartBalanceConfig;
  /** 内容长度限制配置 */
  LengthLimitConfig?: AIGWLengthLimitConfig;
}

declare interface CreateCloudNativeAPIGatewayLLMModelServiceResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 模型服务 ID，全局唯一标识。 */
  ModelServiceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayPublicNetworkRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 分组id。 */
  GroupId?: string;
  /** 公网负载均衡配置。 */
  InternetConfig?: InternetConfig;
}

declare interface CreateCloudNativeAPIGatewayPublicNetworkResponse {
  /** 返回结果 */
  Result?: CreatePublicNetworkResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayRequest {
  /** 云原生API网关名字, 最多支持60个字符。 */
  Name: string;
  /** 云原生API网关类型, 目前只支持kong。 */
  Type: string;
  /** 云原生API网关版本。参考值：2.4.12.5.1 */
  GatewayVersion: string;
  /** 云原生API网关节点配置。 */
  NodeConfig: CloudNativeAPIGatewayNodeConfig;
  /** 云原生API网关vpc配置。 */
  VpcConfig: CloudNativeAPIGatewayVpcConfig;
  /** 云原生API网关描述信息, 最多支持120个字符。 */
  Description?: string;
  /** 标签列表 */
  Tags?: InstanceTagInfo[];
  /** 是否开启 CLS 日志。默认值：fasle */
  EnableCls?: boolean;
  /** 产品版本枚举值：STANDARD： 标准版PROFESSIONAL： 专业版 */
  FeatureVersion?: string;
  /** 公网出流量带宽，[1,2048]Mbps */
  InternetMaxBandwidthOut?: number;
  /** 实例实际的地域信息，默认值：ap-guangzhou */
  EngineRegion?: string;
  /** ingress Class名称 */
  IngressClassName?: string;
  /** 付费类型。参考值：0：后付费（默认值）1：预付费（接口暂不支持创建预付费实例） */
  TradeType?: number;
  /** 公网相关配置 */
  InternetConfig?: InternetConfig;
  /** 关联的prometheus ID */
  PromId?: string;
  /** 是否开启HTTP 80 端口的访问 */
  EnableHttpPort?: boolean;
}

declare interface CreateCloudNativeAPIGatewayResponse {
  /** 创建云原生API网关实例响应结果。 */
  Result?: CreateCloudNativeAPIGatewayResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayRouteRateLimitRequest {
  /** 网关ID */
  GatewayId: string;
  /** 路由id，或路由名称。不支持“未命名” */
  Id: string;
  /** 限流配置 */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail;
}

declare interface CreateCloudNativeAPIGatewayRouteRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** 所属服务的ID */
  ServiceID: string;
  /** 路由的名字，实例级别唯一，可以不提供 */
  RouteName?: string;
  /** 路由的方法，其中方法可选值：GETPOSTDELETEPUTOPTIONSPATCHHEADANYTRACECOPYMOVEPROPFINDPROPPATCHMKCOLLOCKUNLOCK */
  Methods?: string[];
  /** 路由的域名 */
  Hosts?: string[];
  /** 路由的路径 */
  Paths?: string[];
  /** 路由的协议，可选httpshttp */
  Protocols?: string[];
  /** 转发到后端时是否保留Host */
  PreserveHost?: boolean;
  /** https重定向状态码 */
  HttpsRedirectStatusCode?: number;
  /** 转发到后端时是否StripPath */
  StripPath?: boolean;
  /** 是否开启强制HTTPS */
  ForceHttps?: boolean;
  /** 四层匹配的目的端口 */
  DestinationPorts?: number[];
  /** 路由的Headers */
  Headers?: KVMapping[];
  /** 是否缓存请求body，默认true */
  RequestBuffering?: boolean;
  /** 是否缓存响应body，默认true */
  ResponseBuffering?: boolean;
  /** 正则优先级 */
  RegexPriority?: number;
  /** queryString参数 */
  QueryStringParameters?: KVMapping[];
  /** 路由级超时时间，单位ms */
  Timeout?: number;
}

declare interface CreateCloudNativeAPIGatewayRouteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewaySecretKeyRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 密钥生成方式。枚举值：System：系统自动生成Custom：用户自定义（需传 SecretValue）KMS：使用 KMS 密钥（需传 KmsKeyName 与 KmsKeyVersion） */
  GenerateType: string;
  /** 密钥名称，2-60 字符。 */
  Name: string;
  /** 密钥归属资源类型。枚举值：Consumer：消费者ModelService：模型服务 */
  ResourceType: string;
  /** 密钥协议类型。枚举值：ApiKeyBasicHmacOAuth2JWT */
  SecretType: string;
  /** 密钥描述。最长 200 字符。 */
  Description?: string;
  /** JWT凭证配置 */
  JWTCredentialConfig?: AIGWJWTCredentialConfig;
  /** KMS 密钥名称。GenerateType=KMS 时必填。 */
  KmsKeyName?: string;
  /** KMS 密钥版本。GenerateType=KMS 时必填。 */
  KmsKeyVersion?: string;
  /** OAuth2.0凭证配置 */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig;
  /** OIDC凭证配置 */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig;
  /** 第三方平台类型枚举值：Dify： Dify平台 */
  Provider?: string;
  /** 密钥值，长度 8-256。GenerateType=Custom 时必填。 */
  SecretValue?: string;
  /** AK/SK凭证配置 */
  AKSKCredentialConfig?: AIGWAKSKCredentialConfig;
  /** CAM凭证配置 */
  CAMCredentialConfig?: AIGWCAMCredentialConfig;
  /** Bearer Token凭证配置 */
  BearerTokenCredentialConfig?: AIGWBearerTokenCredentialConfig;
  /** 自定义Header凭证配置 */
  CustomHeaderCredentialConfig?: AIGWCustomHeaderCredentialConfig;
  /** 自定义Query参数凭证配置 */
  QueryParamCredentialConfig?: AIGWQueryParamCredentialConfig;
  /** Basic Auth凭证配置 */
  BasicCredentialConfig?: AIGWBasicCredentialConfig;
  /** 消费者私有 API Key 有效期配置，仅网关版本 >= 3.9.9 支持。省略时默认 90 天、Asia/Shanghai（可受服务端策略限制）；旧版本省略仍为永久，显式传入则拒绝。不可为 null；不接受客户端过期时间戳。 仅 ResourceType=Consumer 且 SecretType=ApiKey 可配置；KMS 有限期受服务端同步能力限制。 */
  Validity?: APIKeyValidity;
}

declare interface CreateCloudNativeAPIGatewaySecretKeyResponse {
  /** 创建结果。包含成功标识与新建资源 ID。 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayServiceRateLimitRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名称，或服务ID */
  Name: string;
  /** 限流配置 */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail;
}

declare interface CreateCloudNativeAPIGatewayServiceRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayServiceRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名称 */
  Name: string;
  /** 请求协议：- https- http- tcp- udp */
  Protocol: string;
  /** 超时时间，单位ms */
  Timeout: number;
  /** 重试次数 */
  Retries: number;
  /** 服务类型: - Kubernetes - Registry- IPList- HostIP- Scf */
  UpstreamType: string;
  /** 服务配置信息 */
  UpstreamInfo: KongUpstreamInfo;
  /** 请求路径 */
  Path?: string;
}

declare interface CreateCloudNativeAPIGatewayServiceResponse {
  /** 网关服务创建结果 */
  Result?: CreateGatewayServiceResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConfigFileGroupRequest {
  /** tse 实例 id */
  InstanceId: string;
  /** 配置文件组实体 */
  ConfigFileGroup: ConfigFileGroup;
}

declare interface CreateConfigFileGroupResponse {
  /** 是否创建成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConfigFileRequest {
  /** TSE 实例id */
  InstanceId: string;
  /** 配置文件列表详情 */
  ConfigFile: ConfigFile;
}

declare interface CreateConfigFileResponse {
  /** 是否创建成功 */
  Result?: boolean;
  /** 创建的配置文件Id */
  ConfigFileId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEngineRequest {
  /** 引擎类型。参考值：zookeepernacosconsulapolloeurekapolaris */
  EngineType: string;
  /** 引擎的开源版本。每种引擎支持的开源版本不同，请参考产品文档或者控制台购买页 */
  EngineVersion: string;
  /** 引擎的产品版本。参考值：STANDARD： 标准版PROFESSIONAL: 专业版（Zookeeper）/企业版（PolarisMesh）引擎各版本及可选择的规格、节点数说明：apollo - STANDARD版本规格列表：1C2G、2C4G、4C8G、8C16G、16C32G节点数：1，2，3，4，5eureka - STANDARD版本规格列表：1C2G、2C4G、4C8G、8C16G、16C32G节点数：3，4，5polarismesh - STANDARD版本规格列表：NUM50、NUM100、NUM200、NUM500、NUM1000、NUM5000、NUM10000、NUM50000兼容原spec-xxxxxx形式的规格ID */
  EngineProductVersion: string;
  /** 引擎所在地域。参考值说明：中国区 参考值：ap-guangzhou：广州ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-nanjing：南京ap-shanghai：上海ap-hongkong：香港ap-taipei：台北亚太区 参考值：ap-jakarta：雅加达ap-singapore：新加坡北美区 参考值na-siliconvalley：硅谷na-ashburn: 弗吉尼亚金融专区 参考值ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-shenzhen-fsi：深圳金融 */
  EngineRegion: string;
  /** 引擎名称。参考值：eurek-test */
  EngineName: string;
  /** 付费类型。参考值：0：后付费1：预付费（接口暂不支持创建预付费实例） */
  TradeType: number;
  /** 引擎的节点规格 ID。参见EngineProductVersion字段说明北极星支持的引擎规格ID与节点数对应关系：基础版：spec-c160bas1 500spec-c160bas2 1000spec-c160bas3 2000spec-c160bas4 5000spec-c160bas5 10000spec-c160bas6 20000spec-c160bas7 50000企业版：spec-c160pro50 50spec-c160pro100 100spec-c160pro200 200spec-c160pro500 500spec-c160pro1k 1000spec-c160pro5k 5000spec-c160pro10k 10000spec-c160pro20k 20000spec-c160pro50k 50000开发版：spec-c160dev1 50 */
  EngineResourceSpec?: string;
  /** 引擎的节点数量。参见EngineProductVersion字段说明 */
  EngineNodeNum?: number;
  /** VPC ID。在 VPC 的子网内分配一个 IP 作为引擎的访问地址。参考值：vpc-conz6aix */
  VpcId?: string;
  /** 子网 ID。在 VPC 的子网内分配一个 IP 作为引擎的访问地址。参考值：subnet-ahde9me9 */
  SubnetId?: string;
  /** Apollo 环境配置参数列表。参数说明：如果创建Apollo类型，此参数为必填的环境信息列表，最多可选4个环境。环境信息参数说明：Name：环境名。参考值：prod, dev, fat, uatEngineResourceSpec：环境内引擎的节点规格ID。参见EngineProductVersion参数说明EngineNodeNum：环境内引擎的节点数量。参见EngineProductVersion参数说明，其中prod环境支持的节点数为2，3，4，5StorageCapacity：配置存储空间大小，以GB为单位，步长为5.参考值：35VpcId：VPC ID。参考值：vpc-conz6aixSubnetId：子网 ID。参考值：subnet-ahde9me9 */
  ApolloEnvParams?: ApolloEnvParam[];
  /** 引擎的标签列表。用户自定义的key/value形式，无参考值 */
  EngineTags?: InstanceTagInfo[];
  /** 引擎的初始账号信息。可设置参数：Name：控制台初始用户名Password：控制台初始密码Token：引擎接口的管理员 Token */
  EngineAdmin?: EngineAdmin;
  /** 预付费时长，以月为单位 */
  PrepaidPeriod?: number;
  /** 自动续费标记，仅预付费使用。参考值：0：不自动续费1：自动续费 */
  PrepaidRenewFlag?: number;
  /** 跨地域部署的引擎地域配置详情zk标准版没有跨地域部署，请不要填写zk专业版跨地域部署开启了固定Leader所在地域，需要满足以下条件固定Leader所在地域当前仅支持跨两个地域leader地域的副本数必须是3/2 + 1，5/2+1，7/2+1，也就是 2，3，4 */
  EngineRegionInfos?: EngineRegionInfo[];
  /** zk标准版请填CLOUD_PREMIUM，zk标准版无法选择磁盘类型和磁盘容量，默认为CLOUD_PREMIUMzk专业版可以为：CLOUD_SSD,CLOUD_SSD_PLUS,CLOUD_PREMIUM */
  StorageType?: string;
  /** zk标准版请填50，zk标准版无法选择磁盘类型和磁盘容量，磁盘容量默认为50 */
  StorageCapacity?: number;
  /** zk专业版至多有两个盘，且磁盘的容量在50-3200之间如果只有一个磁盘，storageCapacity与storageOption里面的capacity应该一致 */
  StorageOption?: StorageOption[];
  /** ZK引擎实例，可用区分布约束，STRICT:强约束，PERMISSIVE: 弱约束 */
  AffinityConstraint?: string;
  /** 指定zone id列表 */
  ZoneIds?: number[];
  /** 地域特殊标签，用于区分相同地域，不通的业务属性 */
  EngineRegionTag?: string;
  /** Zookeeper 环境配置参数列表 */
  ZooKeeperConfigInfoList?: ZooKeeperConfigInfo[];
}

declare interface CreateEngineResponse {
  /** 引擎实例 ID */
  InstanceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGovernanceAliasRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务别名 */
  Alias: string;
  /** 服务别名命名空间 */
  AliasNamespace: string;
  /** 服务别名所指向的服务名 */
  Service: string;
  /** 服务别名所指向的命名空间 */
  Namespace: string;
  /** 服务别名描述 */
  Comment?: string;
}

declare interface CreateGovernanceAliasResponse {
  /** 创建是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGovernanceInstancesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务实例信息。 */
  GovernanceInstances: GovernanceInstanceInput[];
}

declare interface CreateGovernanceInstancesResponse {
  /** 创建是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGovernanceLaneGroupsRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 泳道组规则列表 */
  LaneGroups: GovernanceLaneGroup[];
}

declare interface CreateGovernanceLaneGroupsResponse {
  /** 是否创建成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGovernanceNamespacesRequest {
  /** tse 实例id。 */
  InstanceId: string;
  /** 命名空间信息。 */
  GovernanceNamespaces: GovernanceNamespaceInput[];
}

declare interface CreateGovernanceNamespacesResponse {
  /** 操作是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGovernanceServicesRequest {
  /** tse 实例 id。 */
  InstanceId: string;
  /** 服务信息。 */
  GovernanceServices: GovernanceServiceInput[];
}

declare interface CreateGovernanceServicesResponse {
  /** 创建是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNativeGatewayServerGroupRequest {
  /** 网关实例id。只支持后付费实例 */
  GatewayId: string;
  /** 网关分组名 */
  Name: string;
  /** 节点配置 */
  NodeConfig: CloudNativeAPIGatewayNodeConfig;
  /** 子网id */
  SubnetId: string;
  /** 描述信息 */
  Description?: string;
  /** 公网带宽信息 */
  InternetMaxBandwidthOut?: number;
  /** 公网配置。 */
  InternetConfig?: InternetConfig;
}

declare interface CreateNativeGatewayServerGroupResponse {
  /** 网关分组创建信息 */
  Result?: CreateCloudNativeAPIGatewayServerGroupResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNativeGatewayServiceSourceRequest {
  /** 网关实例ID */
  GatewayID: string;
  /** 服务来源类型，参考值：- TSE-Nacos - TSE-Consul - TSE-PolarisMesh- Customer-Nacos- Customer-Consul- Customer-PolarisMesh- TSF- TKE- EKS- PrivateDNS- Customer-DNS */
  SourceType: string;
  /** 服务来源实例ID，当SourceType的值不为PrivateDNS或Customer-DNS时，必填 */
  SourceID?: string;
  /** 服务来源实例名称，当SourceType的值不为PrivateDNS时，必填 */
  SourceName?: string;
  /** 服务来源实例额外信息 */
  SourceInfo?: SourceInfo;
}

declare interface CreateNativeGatewayServiceSourceResponse {
  /** 创建是否成功 */
  Result?: boolean;
  /** 服务来源ID */
  SourceID?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateOrModifyCloudNativeAPIGatewayCORSRequest {
  /** 网关ID */
  GatewayId: string;
  /** 跨域插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
  /** 是否启用插件 */
  Enabled: boolean;
  /** 跨域 Access-Control-Allow-Origin */
  Origins?: string[];
  /** 跨域 Access-Control-Allow-Headers header */
  Headers?: string[];
  /** 跨域 Access-Control-Allow-Methods */
  Methods?: string[];
  /** 跨域 Access-Control-Expose-Headers */
  ExposedHeaders?: string[];
  /** preflight 请求缓存时间 */
  MaxAge?: number;
  /** 跨域 Access-Control-Allow-Credentials */
  Credentials?: boolean;
  /** 是否把OPTIONS请求透传后端 */
  PreFlightContinue?: boolean;
}

declare interface CreateOrModifyCloudNativeAPIGatewayCORSResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
  /** 是否启用插件 */
  Enabled: boolean;
  /** 访问控制类型：whiteList｜blackList */
  RestrictionType: string;
  /** cidr｜ip */
  AddressList: string[];
}

declare interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateOrUpdateConfigFileAndReleaseRequest {
  /** 实例id */
  InstanceId: string;
  /** 配置文件列表详情 */
  ConfigFilePublishInfo: ConfigFilePublishInfo;
  /** 控制开启校验配置版本是否已经存在 */
  StrictEnable?: boolean;
}

declare interface CreateOrUpdateConfigFileAndReleaseResponse {
  /** 操作是否成功 */
  Result?: boolean;
  /** 配置发布Id */
  ConfigFileReleaseId?: string;
  /** 配置文件Id */
  ConfigFileId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWafDomainsRequest {
  /** 网关ID */
  GatewayId: string;
  /** WAF 防护域名列表 */
  Domains: string[];
}

declare interface CreateWafDomainsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAIGWCustomGuardrailPolicyRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 策略 ID */
  PolicyId: string;
}

declare interface DeleteAIGWCustomGuardrailPolicyResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DeleteAIGWCustomGuardrailPolicyResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAutoScalerResourceStrategyRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId: string;
}

declare interface DeleteAutoScalerResourceStrategyResponse {
  /** 是否成功 */
  Result: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayCORSRequest {
  /** 网关ID */
  GatewayId: string;
  /** 跨域插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
}

declare interface DeleteCloudNativeAPIGatewayCORSResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayCanaryRuleRequest {
  /** 网关 ID */
  GatewayId: string;
  /** 服务 ID */
  ServiceId: string;
  /** 优先级 */
  Priority?: number;
  /** 优先级列表，如果配置了此参数，将以此参数为准，忽略Priority参数 */
  PriorityList?: number[];
}

declare interface DeleteCloudNativeAPIGatewayCanaryRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayCertificateRequest {
  /** 网关ID */
  GatewayId: string;
  /** 证书Id */
  Id: string;
}

declare interface DeleteCloudNativeAPIGatewayCertificateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayConsumerGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组ID */
  ConsumerGroupId: string;
  /** 调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。 */
  OperationSource?: string;
}

declare interface DeleteCloudNativeAPIGatewayConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayConsumerRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者ID */
  ConsumerId: string;
  /** 调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。 */
  OperationSource?: string;
}

declare interface DeleteCloudNativeAPIGatewayConsumerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayIPRestrictionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
}

declare interface DeleteCloudNativeAPIGatewayIPRestrictionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelAPIRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API ID，全局唯一标识。 */
  ModelAPIId: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelAPIResponse {
  /** 是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型服务 ID，全局唯一标识。 */
  ModelServiceId: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelServiceResponse {
  /** 是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayPublicNetworkRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 分组id，kong类型时必填 */
  GroupId?: string;
  /** 公网类型- IPV4 （默认值）- IPV6 */
  InternetAddressVersion?: string;
  /** 公网ip，存在多个公网时必填 */
  Vip?: string;
}

declare interface DeleteCloudNativeAPIGatewayPublicNetworkResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 是否删除实例关联的 CLS 日志主题。 */
  DeleteClsTopic?: boolean;
}

declare interface DeleteCloudNativeAPIGatewayResponse {
  /** 删除云原生API网关实例响应结果。 */
  Result: DeleteCloudNativeAPIGatewayResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayRouteRateLimitRequest {
  /** 网关Id */
  GatewayId: string;
  /** 路由Id，或路由名称。不支持“未命名” */
  Id: string;
}

declare interface DeleteCloudNativeAPIGatewayRouteRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** 路由的ID或名字，不支持名称“未命名” */
  Name: string;
}

declare interface DeleteCloudNativeAPIGatewayRouteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewaySecretKeyRequest {
  /** 网关ID */
  GatewayId: string;
  /** 密钥id */
  SecretKeyId: string;
}

declare interface DeleteCloudNativeAPIGatewaySecretKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayServiceRateLimitRequest {
  /** 网关Id */
  GatewayId: string;
  /** 服务名称，或服务ID */
  Name: string;
}

declare interface DeleteCloudNativeAPIGatewayServiceRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayServiceRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名字，服务ID */
  Name: string;
  /** 是否同步删除服务上绑定的路由 */
  DeleteRoutes?: boolean;
}

declare interface DeleteCloudNativeAPIGatewayServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConfigFileGroupRequest {
  /** tse 实例 id。 */
  InstanceId: string;
  /** 命名空间 */
  Namespace: string;
  /** 组 */
  Group: string;
}

declare interface DeleteConfigFileGroupResponse {
  /** 是否删除成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConfigFileReleasesRequest {
  /** 实例id */
  InstanceId: string;
  /** 待删除配置发布详情 */
  ConfigFileReleases: ConfigFileReleaseDeletion[];
}

declare interface DeleteConfigFileReleasesResponse {
  /** 删除配置发布结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConfigFilesRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 命名空间 */
  Namespace?: string;
  /** 配置分组名称 */
  Group?: string;
  /** 配置文件名称 */
  Name?: string;
  /** 配置文件Id */
  Id?: string;
}

declare interface DeleteConfigFilesResponse {
  /** 修改是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEngineRequest {
  /** 引擎实例 ID */
  InstanceId: string;
}

declare interface DeleteEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceAliasesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务别名列表 */
  GovernanceAliases: GovernanceAlias[];
}

declare interface DeleteGovernanceAliasesResponse {
  /** 创建是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceInstancesByHostRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 要删除的服务实例信息。 */
  GovernanceInstances: GovernanceInstanceUpdate[];
}

declare interface DeleteGovernanceInstancesByHostResponse {
  /** 操作是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceInstancesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 要删除的服务实例信息。 */
  GovernanceInstances: GovernanceInstanceUpdate[];
}

declare interface DeleteGovernanceInstancesResponse {
  /** 操作是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceLaneGroupsRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 泳道组规则列表 */
  LaneGroups: DeleteGovernanceLaneGroup[];
}

declare interface DeleteGovernanceLaneGroupsResponse {
  /** 是否创建成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceNamespacesRequest {
  /** tse 实例 id。 */
  InstanceId: string;
  /** 命名空间信息。 */
  GovernanceNamespaces: GovernanceNamespaceInput[];
}

declare interface DeleteGovernanceNamespacesResponse {
  /** 删除是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGovernanceServicesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务信息。 */
  GovernanceServices: GovernanceServiceInput[];
}

declare interface DeleteGovernanceServicesResponse {
  /** 删除服务结果。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNativeGatewayServerGroupRequest {
  /** 网关实例id。只支持后付费实例 */
  GatewayId: string;
  /** 网关分组id */
  GroupId: string;
}

declare interface DeleteNativeGatewayServerGroupResponse {
  /** 删除信息 */
  Result?: DeleteNativeGatewayServerGroupResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNativeGatewayServiceSourceRequest {
  /** 网关实例 ID */
  GatewayID: string;
  /** 服务来源实例 ID */
  SourceID: string;
}

declare interface DeleteNativeGatewayServiceSourceResponse {
  /** 结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWafDomainsRequest {
  /** 网关ID */
  GatewayId: string;
  /** WAF 防护域名列表 */
  Domains: string[];
}

declare interface DeleteWafDomainsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWCustomGuardrailBindableResourcesRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 资源类型：model_api、mcp_server 或 agent_api */
  ResourceType: string;
  /** 当前策略 ID；用于排除自身占用 */
  PolicyId?: string;
  /** 按资源名称或路径模糊搜索 */
  Keyword?: string;
  /** 分页偏移量，最小 0 */
  Offset?: number;
  /** 单页数量，范围 1～100，默认 20 */
  Limit?: number;
}

declare interface DescribeAIGWCustomGuardrailBindableResourcesResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DescribeAIGWCustomGuardrailBindableResourcesResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWCustomGuardrailCapabilitiesRequest {
  /** 网关实例 ID */
  GatewayId: string;
}

declare interface DescribeAIGWCustomGuardrailCapabilitiesResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DescribeAIGWCustomGuardrailCapabilitiesResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWCustomGuardrailHitsRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 查询起始时间，Unix 秒级时间戳 */
  StartTime: number;
  /** 查询结束时间，Unix 秒级时间戳 */
  EndTime: number;
  /** 分页偏移量，最小 0 */
  Offset?: number;
  /** 单页数量，范围 1～100，默认 20 */
  Limit?: number;
  /** 审核记录过滤条件 */
  Filters?: CustomGuardrailHitFilter[];
}

declare interface DescribeAIGWCustomGuardrailHitsResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DescribeAIGWCustomGuardrailHitsResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWCustomGuardrailPolicyListRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 单页数量，范围 1～100 */
  Limit: number;
  /** 按策略名称或描述模糊搜索 */
  Keyword?: string;
  /** 策略过滤条件 */
  Filters?: CustomGuardrailPolicyFilter[];
  /** 分页偏移量，最小 0 */
  Offset?: number;
}

declare interface DescribeAIGWCustomGuardrailPolicyListResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DescribeAIGWCustomGuardrailPolicyListResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWCustomGuardrailPolicyRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 策略 ID */
  PolicyId: string;
}

declare interface DescribeAIGWCustomGuardrailPolicyResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: DescribeAIGWCustomGuardrailPolicyResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAllConfigFileTemplatesRequest {
  /** TSE实例id */
  InstanceId: string;
}

declare interface DescribeAllConfigFileTemplatesResponse {
  /** 数据总数量 */
  TotalCount?: number;
  /** 配置文件模板列表 */
  ConfigFileTemplates?: ConfigFileTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoScalerResourceStrategiesRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId?: string;
}

declare interface DescribeAutoScalerResourceStrategiesResponse {
  /** 获取云原生API网关实例弹性伸缩策略列表响应结果。 */
  Result?: ListCloudNativeAPIGatewayStrategyResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoScalerResourceStrategyBindingGroupsRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId: string;
  /** 查询偏移量 */
  Offset?: number;
  /** 查询数量限制 */
  Limit?: number;
}

declare interface DescribeAutoScalerResourceStrategyBindingGroupsResponse {
  /** 云原生API网关实例策略绑定网关分组列表响应结果 */
  Result?: ListCloudNativeAPIGatewayStrategyBindingGroupInfoResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCNGWServicesWithRoutesRequest {
  /** 网关ID */
  GatewayId: string;
  /** 列表数量 */
  Limit?: number;
  /** 列表 offset */
  Offset?: number;
  /** 过滤条件，多个过滤条件之间是与的关系，支持 name,upstreamType */
  Filters?: ListFilter[];
}

declare interface DescribeCNGWServicesWithRoutesResponse {
  /** 无 */
  Result?: KongServiceWithRoutes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayCORSRequest {
  /** 网关ID */
  GatewayId: string;
  /** 跨域插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
}

declare interface DescribeCloudNativeAPIGatewayCORSResponse {
  /** 出参 */
  Result?: DescribeKongCORSResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayCanaryRulesRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务 ID */
  ServiceId: string;
  /** 灰度规则类别 Standard｜Lane */
  RuleType?: string;
  /** 列表数量 */
  Limit?: number;
  /** 列表offset */
  Offset?: number;
  /** 排序参数枚举值：Priority： 优先级 */
  OrderField?: string;
  /** 排序方式枚举值：DESC： 降序ASC： 升序 */
  OrderType?: string;
  /** 过滤条件，多个过滤条件之间是与的关系，支持 Header,Query,Body,Cookie,System,Method,Path,ServiceID,ServiceName */
  Filters?: ListFilter[];
}

declare interface DescribeCloudNativeAPIGatewayCanaryRulesResponse {
  /** 灰度规则列表 */
  Result?: CloudAPIGatewayCanaryRuleList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayCertificateDetailsRequest {
  /** 网关ID */
  GatewayId: string;
  /** 证书Id */
  Id: string;
}

declare interface DescribeCloudNativeAPIGatewayCertificateDetailsResponse {
  /** 无 */
  Result?: KongCertificate;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayCertificatesRequest {
  /** 网关ID */
  GatewayId: string;
  /** 列表数量 */
  Limit?: number;
  /** 列表offset */
  Offset?: number;
  /** 过滤条件，多个过滤条件之间是与的关系，支持BindDomain ，Name */
  Filters?: ListFilter[];
  /** 证书类型枚举值：SVR： 服务证书CA： CA证书 */
  CertType?: string;
  /** 证书用途枚举值：SERVER： 用作服务端证书CLIENT： 用作客户端证书 */
  CertUsage?: string;
}

declare interface DescribeCloudNativeAPIGatewayCertificatesResponse {
  /** 无 */
  Result?: KongCertificatesList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConfigRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 分组id，不填时为默认分组 */
  GroupId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConfigResponse {
  /** 获取云原生API网关响应结果。 */
  Result?: DescribeCloudNativeAPIGatewayConfigResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerGroupListRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 必填，每页条数范围 [1, 100]，作用于整个合并列表。 */
  Limit: number;
  /** 整个合并列表的起始位置，从 0 开始。 */
  Offset: number;
}

declare interface DescribeCloudNativeAPIGatewayConsumerGroupListResponse {
  /** 普通查询返回合并列表及总数，保持原字段结构。存量组保留 cg-*，部门用 UUID；部门 Status 映射为 Enable/Disable（soft_deleted 原样），BindCount 为直属成员数，缺失时间返回空字符串。SourceType 保持公共资源来源语义，实例内部门为 Private，SyncedVersion 为空。授权资源查询仍为原组列表。 */
  Result?: CNAPIGwConsumerGroupList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组ID */
  ConsumerGroupId: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerGroupResponse {
  /** 消费者组详情。 */
  Result?: CNAPIGwConsumerGroup;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerListRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 页显示条数，最大20 */
  Limit: number;
  /** 起始位置 */
  Offset: number;
  /** 资源类型枚举值：ModelAPI： 模型APIMCPServer： MCP服务 */
  ResourceType?: string;
  /** 资源ID */
  ResourceId?: string;
  /** 消费者来源筛选：manual / sync（小写），与现有控制面校验一致。 */
  Origin?: string;
  /** 目录消费者状态筛选：active / disabled / soft_deleted（小写）。 */
  Status?: string;
  /** 仅查询指定同步源产生的消费者。 */
  SyncSourceId?: string;
  /** 仅查询不属于外部同步源的消费者；不能与 SyncSourceId 同时设置。 */
  WithoutSyncSource?: boolean;
}

declare interface DescribeCloudNativeAPIGatewayConsumerListResponse {
  /** 消费者列表 */
  Result?: CNAPIGwConsumerList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者ID */
  ConsumerId: string;
}

declare interface DescribeCloudNativeAPIGatewayConsumerResponse {
  /** 消费者详情 */
  Result?: CNAPIGwConsumer;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayIPRestrictionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
  /** 路由或服务的id */
  SourceId: string;
}

declare interface DescribeCloudNativeAPIGatewayIPRestrictionResponse {
  /** 出参 */
  Result?: DescribeKongIpRestrictionResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayInfoByIpRequest {
  /** 云原生网关的公网ip */
  PublicNetworkIP: string;
}

declare interface DescribeCloudNativeAPIGatewayInfoByIpResponse {
  /** 出参 */
  Result?: DescribeInstanceInfoByIpResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelAPIRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API ID，全局唯一标识。 */
  ModelAPIId: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelAPIResponse {
  /** 模型 API 信息。 */
  Result?: CloudNativeAPIGatewayLLMModelAPI;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelAPIsRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 每页条数，范围 [1, 1000]，默认 10。 */
  Limit?: number;
  /** 起始位置，从 0 开始。 */
  Offset?: number;
  /** 过滤条件。当前未启用具体字段。 */
  Filters?: Filter[];
  /** 模糊匹配模型 API 名称。 */
  Keyword?: string;
  /** 消费者组 ID（以 cg- 开头），与 UseToBind 搭配使用。 */
  ConsumerGroupId?: string;
  /** 是否用于绑定场景。true 时仅返回可被绑定到指定消费者组的模型 API。 */
  UseToBind?: boolean;
  /** 消费者 ID（以 consumer- 开头）。 */
  ConsumerId?: string;
  /** 密钥ID */
  SecretKeyId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelAPIsResponse {
  /** 模型 API 列表。 */
  Result?: ListCloudNativeAPIGatewayLLMModelAPI;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型服务 ID，全局唯一标识。 */
  ModelServiceId: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelServiceResponse {
  /** 模型服务。 */
  Result?: CloudNativeAPIGatewayLLMModelService;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelServicesRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 返回数量，默认为 10，最大值为 1000。 */
  Limit?: number;
  /** 偏移量，默认为 0。 */
  Offset?: number;
  /** 过滤条件，多个过滤条件之间是“与”的关系，支持 Name */
  Filters?: Filter[];
  /** 通过模型 API 筛选模型服务 */
  ModelAPIId?: string;
  /** 通过密匙查询绑定的模型服务 */
  SecretKeyId?: string;
  /** 搜索关键词，模糊匹配 name 和 description */
  Keyword?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelServicesResponse {
  /** 模型服务列表。 */
  Result?: ListCloudNativeAPIGatewayLLMModelService;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayNodesRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 实例分组id */
  GroupId?: string;
  /** 翻页获取多少个 */
  Limit?: number;
  /** 翻页从第几个开始获取 */
  Offset?: number;
}

declare interface DescribeCloudNativeAPIGatewayNodesResponse {
  /** 获取云原生网关节点列表结果。 */
  Result: DescribeCloudNativeAPIGatewayNodesResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayPortsRequest {
  /** 云原生API网关实例ID */
  GatewayId: string;
}

declare interface DescribeCloudNativeAPIGatewayPortsResponse {
  /** 云原生API网关实例协议端口列表响应结果 */
  Result?: DescribeGatewayInstancePortResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayRequest {
  /** 云原生API网关实例ID */
  GatewayId: string;
}

declare interface DescribeCloudNativeAPIGatewayResponse {
  /** 获取云原生API网关基础信息响应结果。 */
  Result?: DescribeCloudNativeAPIGatewayResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayRouteRateLimitRequest {
  /** 网关Id */
  GatewayId: string;
  /** 路由Id，或路由名称。不支持“未命名” */
  Id: string;
}

declare interface DescribeCloudNativeAPIGatewayRouteRateLimitResponse {
  /** 获取云原生网关限流插件(路由) */
  Result?: CloudNativeAPIGatewayRateLimitDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayRoutesRequest {
  /** 网关ID */
  GatewayId: string;
  /** 翻页单页查询限制数量[0,1000], 默认值0 */
  Limit?: number;
  /** 翻页单页偏移量，默认值0 */
  Offset?: number;
  /** 按服务 ID 查询路由。 */
  ServiceId?: string;
  /** 服务的名字，精确匹配 */
  ServiceName?: string;
  /** 路由的名字，精确匹配 */
  RouteName?: string;
  /** 过滤条件，多个过滤条件之间是与的关系，支持 name, path, host, method, service, protocol */
  Filters?: ListFilter[];
  /** 路由类型 */
  RouteTypes?: string[];
  /** 是否将灰度规则可能带来的路由排在原始路由前 */
  GrayRoutesFirst?: boolean;
  /** 排序字段 */
  OrderField?: string;
  /** 排序方式枚举值：DESC： 降序ASC： 升序 */
  OrderType?: string;
  /** 按标签 ID 过滤路由（AND 语义，需同时命中所有传入的 tag），最多 10 个。关联需求：路由/服务标签分组管理 */
  TagIds?: number[];
  /** 按标签 K:V 过滤路由（AND 语义，前端下拉直传场景），最多 10 个。与 TagIds 同时传时取交集 */
  TagFilters?: TagKVFilter[];
  /** 按路由名称或路由 ID 模糊查询。 */
  RouteNameOrID?: string;
}

declare interface DescribeCloudNativeAPIGatewayRoutesResponse {
  /** 云原生网关路由列表。 */
  Result?: KongServiceRouteList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyListRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 每页条数，范围 [1, 100]，默认 10。 */
  Limit: number;
  /** 起始位置，从 0 开始。 */
  Offset: number;
  /** 过滤条件。支持 Status、GenerateType、SecretType、CredentialGenerateType、CreationSource，以及 ExpirationStatus。ExpirationStatus 取 Permanent、Valid、ExpiringSoon、Expired；Values 不能为空，不接受 NotApplicable，仅支持 ResourceType=Consumer 或省略。不同字段 AND，同字段多值 OR。 */
  Filters?: Filter[];
  /** 模糊匹配密钥名称。 */
  Keyword?: string;
  /** 对应资源的 ID（消费者 ID 或模型服务 ID）。 */
  ResourceId?: string;
  /** 密钥归属资源类型。UseToBind=true 时必填。枚举值：Consumer：消费者ModelService：模型服务 */
  ResourceType?: string;
  /** 是否用于绑定场景。true 时返回可被绑定到指定资源的密钥。 */
  UseToBind?: boolean;
  /** 可选 Boolean，默认 false。仅传 true 且返回记录 ResourceType=Consumer 时，额外返回 CredentialGenerateType、CreationSource、BatchId；省略或 false 时不返回这三个字段，原字段和返回结构保持不变。此参数只控制展示字段，不控制 Filters 是否生效。 */
  IncludeCreationInfo?: boolean;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyListResponse {
  /** 密钥列表 */
  Result?: CNAPIGwSecretKeyList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 密钥id */
  SecretKeyId: string;
  /** 可选 Boolean，默认 false。仅传 true 且返回记录 ResourceType=Consumer 时，额外返回 CredentialGenerateType、CreationSource、BatchId；省略或 false 时不返回这三个字段，原字段和返回结构保持不变。此参数只控制展示字段，不控制 Filters 是否生效。 */
  IncludeCreationInfo?: boolean;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyResponse {
  /** 密钥详情。 */
  Result?: CNAPIGwSecretKey;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyValueRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 密钥id */
  SecretKeyId: string;
  /** 指定从 AKSK 或 CAM 成对凭证中返回哪一半。取值：AccessKey（AKSK 返回 AccessKeyId，CAM 返回 SecretId）、SecretKey（AKSK 返回 SecretAccessKey，CAM 返回 SecretKey）。不传则保持原行为，仅返回 AccessKeyId 或 SecretId。 */
  SecretValueType?: string;
}

declare interface DescribeCloudNativeAPIGatewaySecretKeyValueResponse {
  /** 密钥值 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayServiceRateLimitRequest {
  /** 网关Id */
  GatewayId: string;
  /** 服务名称，或服务ID。 */
  Name: string;
}

declare interface DescribeCloudNativeAPIGatewayServiceRateLimitResponse {
  /** 获取云原生网关限流插件(服务) */
  Result?: CloudNativeAPIGatewayRateLimitDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayServicesLightRequest {
  /** 网关ID */
  GatewayId: string;
  /** 列表数量 */
  Limit?: number;
  /** 列表 offset */
  Offset?: number;
  /** 过滤条件，多个过滤条件之间是与的关系，支持 id、name、upstreamType */
  Filters?: ListFilter[];
}

declare interface DescribeCloudNativeAPIGatewayServicesLightResponse {
  /** 无 */
  Result?: GatewayServices;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayServicesRequest {
  /** 网关ID */
  GatewayId: string;
  /** 列表数量 */
  Limit?: number;
  /** 列表 offset */
  Offset?: number;
  /** 过滤条件，多个过滤条件之间是与的关系，支持 name,upstreamType */
  Filters?: ListFilter[];
  /** 排序字段 */
  OrderField?: string;
  /** 排序方式枚举值：DESC： 降序ASC： 升序 */
  OrderType?: string;
}

declare interface DescribeCloudNativeAPIGatewayServicesResponse {
  /** 无 */
  Result?: KongServices;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayUpstreamRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名字 */
  ServiceName: string;
}

declare interface DescribeCloudNativeAPIGatewayUpstreamResponse {
  /** 无 */
  Result?: KongUpstreamList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewaysRequest {
  /** 返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 偏移量，默认为 0。 */
  Offset?: number;
  /** 请求过滤参数，支持按照实例名称、ID和标签键值（Name、GatewayId、Tag）筛选 */
  Filters?: Filter[];
  /** 是否按照地域进行过滤 */
  EnableRegionFilter?: boolean;
}

declare interface DescribeCloudNativeAPIGatewaysResponse {
  /** 获取云原生API网关实例列表响应结果。 */
  Result?: ListCloudNativeAPIGatewayResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileGroupsRequest {
  /** tse实例id */
  InstanceId: string;
  /** 根据命名空间过滤 */
  Namespace?: string;
  /** 根据配置文件组名过滤 */
  Group?: string;
  /** 根据配置文件组名过滤 */
  FileName?: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeConfigFileGroupsResponse {
  /** 列表总数量 */
  TotalCount?: number;
  /** 配置文件组列表 */
  ConfigFileGroups?: ConfigFileGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileReleaseHistoriesRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 命名空间 */
  Namespace?: string;
  /** 组 */
  Group?: string;
  /** 名称 */
  Name?: string;
  /** 发布历史记录id，用于分页优化，一般指定 EndId，就不用指定 Offset，否则分页可能不连续 */
  EndId?: number;
  /** 配置文件ID */
  ConfigFileId?: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeConfigFileReleaseHistoriesResponse {
  /** 数据总数量 */
  TotalCount?: number;
  /** 配置文件发布历史列表 */
  ConfigFileReleaseHistories?: ConfigFileReleaseHistory[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileReleaseRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 命名空间名称 */
  Namespace?: string;
  /** 配置分组名称 */
  Group?: string;
  /** 配置文件名称 */
  Name?: string;
  /** 配置文件发布名称 */
  ReleaseName?: string;
  /** 配置文件发布Id */
  Id?: string;
}

declare interface DescribeConfigFileReleaseResponse {
  /** 配置文件发布详情 */
  ConfigFileRelease?: ConfigFileRelease;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileReleaseVersionsRequest {
  /** 实例id */
  InstanceId: string;
  /** 命名空间 */
  Namespace?: string;
  /** 配置分组 */
  Group?: string;
  /** 文件名称 */
  FileName?: string;
  /** 配置文件ID */
  ConfigFileId?: string;
}

declare interface DescribeConfigFileReleaseVersionsResponse {
  /** 版本信息 */
  ReleaseVersions?: ReleaseVersion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileReleasesRequest {
  /** 实例id */
  InstanceId: string;
  /** 条数 */
  Limit: number;
  /** 偏移量 */
  Offset: number;
  /** 命名空间 */
  Namespace?: string;
  /** 配置分组 */
  Group?: string;
  /** 文件名称 */
  FileName?: string;
  /** 只保护处于使用状态 */
  OnlyUse?: boolean;
  /** 发布名称 */
  ReleaseName?: string;
  /** 排序字段，mtime/version/name，默认version */
  OrderField?: string;
  /** 排序，asc/desc，默认 desc */
  OrderDesc?: string;
  /** 配置发布ID */
  Id?: string;
}

declare interface DescribeConfigFileReleasesResponse {
  /** 总条数 */
  TotalCount?: number;
  /** 发布列表 */
  Releases?: ConfigFileRelease[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFileRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 命名空间 */
  Namespace?: string;
  /** 组 */
  Group?: string;
  /** 配置文件名称 */
  Name?: string;
  /** 配置文件Id */
  Id?: string;
}

declare interface DescribeConfigFileResponse {
  /** 配置文件 */
  ConfigFile?: ConfigFile;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFilesByGroupRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 命名空间名 */
  Namespace: string;
  /** 组名 */
  Group: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeConfigFilesByGroupResponse {
  /** 记录总数量 */
  TotalCount?: number;
  /** 配置文件列表 */
  ConfigFiles?: ConfigFile[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigFilesRequest {
  /** 命名空间名称 */
  Namespace: string;
  /** TSE实例id */
  InstanceId?: string;
  /** 组名 */
  Group?: string;
  /** 配置文件名称 */
  Name?: string;
  /** 标签列表 */
  Tags?: ConfigFileTag[];
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 配置文件ID */
  Id?: string;
}

declare interface DescribeConfigFilesResponse {
  /** 分页总数量 */
  TotalCount?: number;
  /** 配置文件列表 */
  ConfigFiles?: ConfigFile[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceAliasesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务别名所指向的服务名。 */
  Service?: string;
  /** 服务别名所指向的命名空间名。 */
  Namespace?: string;
  /** 服务别名。 */
  Alias?: string;
  /** 服务别名命名空间。 */
  AliasNamespace?: string;
  /** 服务别名描述。 */
  Comment?: string;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
}

declare interface DescribeGovernanceAliasesResponse {
  /** 服务别名总数量。 */
  TotalCount?: number;
  /** 服务别名列表。 */
  Content?: GovernanceAlias[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceInstancesRequest {
  /** 实例所在的服务名。 */
  Service: string;
  /** 实例所在命名空间名。 */
  Namespace: string;
  /** tse实例id。 */
  InstanceId: string;
  /** 根据实例ip过滤，多个ip使用英文逗号分隔。 */
  Host?: string;
  /** 根据实例版本过滤。 */
  InstanceVersion?: string;
  /** 根据实例协议过滤。 */
  Protocol?: string;
  /** 根据实例健康状态过滤。false：表示不健康，true：表示健康。 */
  HealthStatus?: boolean;
  /** 根据实例隔离状态过滤。false：表示非隔离，true：表示隔离中。 */
  Isolate?: boolean;
  /** 根据元数据信息过滤。目前只支持一组元数据键值，若传了多个键值对，只会以第一个过滤。 */
  Metadatas?: Metadata[];
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 地域 */
  Location?: Location;
}

declare interface DescribeGovernanceInstancesResponse {
  /** 服务实例总数量。 */
  TotalCount?: number;
  /** 服务里实例列表。 */
  Content?: GovernanceInstance[];
  /** 地域 */
  Location?: Location;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceLaneGroupsRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 分页查询偏移量 */
  Offset: number;
  /** 分页条数 */
  Limit: number;
  /** 泳道名称 */
  Name?: string;
  /** 泳道ID */
  GroupID?: string;
  /** 是否展示泳道规则列表 */
  Brief?: boolean;
}

declare interface DescribeGovernanceLaneGroupsResponse {
  /** 总数 */
  Total?: number;
  /** 泳道规则列表 */
  LaneGroups?: GovernanceLaneGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceNamespacesRequest {
  /** tse实例id */
  InstanceId: string;
  /** 根据命名空间名称过滤。 */
  Name?: string;
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: string;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
}

declare interface DescribeGovernanceNamespacesResponse {
  /** 列表总数量。 */
  TotalCount?: number;
  /** 治理中心命名空间实例列表。 */
  Content?: GovernanceNamespace[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceServiceContractVersionsRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 命名空间 */
  Namespace: string;
  /** 服务名 */
  Service?: string;
}

declare interface DescribeGovernanceServiceContractVersionsResponse {
  /** 服务契约版本列表 */
  GovernanceServiceContractVersions?: GovernanceServiceContractVersion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceServiceContractsRequest {
  /** 北极星引擎实例ID */
  InstanceId: string;
  /** 分页偏移量 */
  Offset?: number;
  /** 分页条数 */
  Limit?: number;
  /** 命名空间 */
  Namespace?: string;
  /** 服务名 */
  Service?: string;
  /** 契约名称 */
  Name?: string;
  /** 契约版本 */
  ContractVersion?: string;
  /** 契约协议 */
  Protocol?: string;
  /** 是否只展示基本信息 */
  Brief?: boolean;
}

declare interface DescribeGovernanceServiceContractsResponse {
  /** 总数 */
  TotalCount?: number;
  /** 返回条数 */
  Size?: number;
  /** 契约定义列表 */
  ServiceContracts?: GovernanceServiceContract[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGovernanceServicesRequest {
  /** 按照服务名过滤，精确匹配。 */
  Name?: string;
  /** 按照命名空间过滤，精确匹配。 */
  Namespace?: string;
  /** 使用元数据过滤，目前只支持一组元组数，若传了多条，只会使用第一条元数据过滤。 */
  Metadatas?: Metadata[];
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** tse 实例 id。 */
  InstanceId?: string;
  /** 服务所属部门。 */
  Department?: string;
  /** 服务所属业务。 */
  Business?: string;
  /** 服务中实例的ip，用来过滤服务。 */
  Host?: string;
  /** 是否只查询存在健康实例的服务 */
  OnlyExistHealthyInstance?: boolean;
  /** 是否开启同步到全局注册中心 */
  SyncToGlobalRegistry?: string;
  /** 过滤筛选条件 */
  StatusFilter?: Filter[];
  /** 服务类型枚举值：0： 微服务（默认）1： MCP Server2： AI Agent */
  Type?: number;
}

declare interface DescribeGovernanceServicesResponse {
  /** 服务数总量。 */
  TotalCount?: number;
  /** 服务信息详情。 */
  Content?: GovernanceService[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceTagInfosRequest {
  /** 实例ID */
  InstanceId: string;
}

declare interface DescribeInstanceTagInfosResponse {
  /** 实例ID */
  InstanceId?: string;
  /** 实例标签集合 */
  TagInfos?: InstanceTagInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNacosReplicasRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 副本列表Limit */
  Limit?: number;
  /** 副本列表Offset */
  Offset?: number;
}

declare interface DescribeNacosReplicasResponse {
  /** 引擎实例副本信息 */
  Replicas?: NacosReplica[];
  /** 副本个数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNacosServerInterfacesRequest {
  /** 实例id */
  InstanceId?: string;
  /** 返回的列表个数 */
  Limit?: number;
  /** 返回的列表起始偏移量 */
  Offset?: number;
}

declare interface DescribeNacosServerInterfacesResponse {
  /** 接口总个数 */
  TotalCount?: number;
  /** 接口列表 */
  Content?: NacosServerInterface[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNativeGatewayServerGroupsRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 偏移量，默认为 0。 */
  Offset?: number;
  /** 返回数量，默认为 20。 */
  Limit?: number;
  /** 过滤参数，支持按照分组名称、分组ID（Name、GroupId）筛选 */
  Filters?: Filter[];
}

declare interface DescribeNativeGatewayServerGroupsResponse {
  /** 分组列表信息 */
  Result?: NativeGatewayServerGroups;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNativeGatewayServiceSourcesRequest {
  /** 网关实例ID */
  GatewayID: string;
  /** 单页条数，最大100 */
  Limit: number;
  /** 分页偏移量 */
  Offset: number;
  /** 服务来源ID */
  SourceID?: string;
  /** 服务来源实例名称，模糊搜索 */
  SourceName?: string;
  /** 微服务引擎类型：TSE-Nacos｜TSE-Consul｜TSE-PolarisMesh｜Customer-Nacos｜Customer-Consul｜Customer-PolarisMesh */
  SourceTypes?: string[];
  /** 排序字段类型，当前仅支持SourceName */
  OrderField?: string;
  /** 排序类型，AES/DESC */
  OrderType?: string;
}

declare interface DescribeNativeGatewayServiceSourcesResponse {
  /** 总实例数 */
  Total?: number;
  /** 服务来源实例列表 */
  List?: NativeGatewayServiceSourceItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOneCloudNativeAPIGatewayServiceRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名字，或服务ID */
  Name: string;
}

declare interface DescribeOneCloudNativeAPIGatewayServiceResponse {
  /** 无 */
  Result?: KongServiceDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePublicAddressConfigRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 查询该分组的公网信息，不传则查询实例所有的公网负载均衡信息 */
  GroupId?: string;
}

declare interface DescribePublicAddressConfigResponse {
  /** 公网地址信息 */
  Result?: DescribePublicAddressConfigResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePublicNetworkRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 网关分组ID */
  GroupId: string;
  /** 网络ID */
  NetworkId: string;
}

declare interface DescribePublicNetworkResponse {
  /** 获取云原生API网关公网详情响应结果。 */
  Result?: DescribePublicNetworkResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSREInstanceAccessAddressRequest {
  /** 注册引擎实例Id */
  InstanceId?: string;
  /** VPC ID */
  VpcId?: string;
  /** 子网ID */
  SubnetId?: string;
  /** 引擎其他组件名称（pushgateway、polaris-limiter） */
  Workload?: string;
  /** 部署地域 */
  EngineRegion?: string;
}

declare interface DescribeSREInstanceAccessAddressResponse {
  /** 内网访问地址 */
  IntranetAddress?: string;
  /** 公网访问地址 */
  InternetAddress?: string;
  /** apollo多环境公网ip */
  EnvAddressInfos?: EnvAddressInfo[];
  /** 控制台公网访问地址 */
  ConsoleInternetAddress?: string;
  /** 控制台内网访问地址 */
  ConsoleIntranetAddress?: string;
  /** 客户端公网带宽 */
  InternetBandWidth?: number;
  /** 控制台公网带宽 */
  ConsoleInternetBandWidth?: number;
  /** 北极星限流server节点接入IP */
  LimiterAddressInfos?: PolarisLimiterAddress[] | null;
  /** InternetAddress 的公网 CLB 多可用区信息 */
  CLBMultiRegion?: CLBMultiRegion;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSREInstancesRequest {
  /** 请求过滤参数 */
  Filters?: Filter[];
  /** 翻页单页查询限制数量[0,1000], 默认值0 */
  Limit?: number;
  /** 翻页单页偏移量，默认值0 */
  Offset?: number;
  /** 查询类型 */
  QueryType?: string;
  /** 调用方来源 */
  QuerySource?: string;
}

declare interface DescribeSREInstancesResponse {
  /** 总数量 */
  TotalCount?: number;
  /** 实例记录 */
  Content?: SREInstance[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUpstreamHealthCheckConfigRequest {
  /** 网关ID */
  GatewayId: string;
  /** 网关服务名称 */
  Name: string;
}

declare interface DescribeUpstreamHealthCheckConfigResponse {
  /** 健康检查配置 */
  Result?: UpstreamHealthCheckConfig;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWafDomainsRequest {
  /** 网关ID */
  GatewayId: string;
}

declare interface DescribeWafDomainsResponse {
  /** 已被 WAF 防护域名 */
  Result?: DescribeWafDomainsResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWafProtectionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 防护资源的类型。- Global 实例- Service 服务- Route 路由- Object 对象 */
  Type?: string;
  /** 防护资源类型列表，支持查询多个类型（Global、Service、Route、Object）。为空时，默认查询Global类型。 */
  TypeList?: string[];
}

declare interface DescribeWafProtectionResponse {
  /** 保护状态 */
  Result?: DescribeWafProtectionResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZookeeperReplicasRequest {
  /** 注册引擎实例ID */
  InstanceId: string;
  /** 副本列表Limit */
  Limit?: number;
  /** 副本列表Offset */
  Offset?: number;
}

declare interface DescribeZookeeperReplicasResponse {
  /** 注册引擎实例副本信息 */
  Replicas?: ZookeeperReplica[];
  /** 副本个数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZookeeperServerInterfacesRequest {
  /** 实例id */
  InstanceId?: string;
  /** 返回的列表个数 */
  Limit?: number;
  /** 返回的列表起始偏移量 */
  Offset?: number;
}

declare interface DescribeZookeeperServerInterfacesResponse {
  /** 接口总个数 */
  TotalCount?: number;
  /** 接口列表 */
  Content?: ZookeeperServerInterface[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExportAIGWCustomGuardrailHitsRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 导出起始时间，Unix 秒级时间戳 */
  StartTime: number;
  /** 导出结束时间，Unix 秒级时间戳 */
  EndTime: number;
  /** 审核记录过滤条件 */
  Filters?: CustomGuardrailHitFilter[];
  /** 导出格式：csv 或 json；默认 csv */
  Format?: string;
}

declare interface ExportAIGWCustomGuardrailHitsResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: ExportAIGWCustomGuardrailHitsResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAIGWCustomGuardrailPolicyRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 策略 ID */
  PolicyId: string;
  /** 策略名称，长度 1～64 */
  Name?: string;
  /** 策略描述，最长 200；传空字符串可清空 */
  Description?: string;
  /** 是否启用策略 */
  Enabled?: boolean;
  /** 审核服务局部更新配置 */
  ServiceConfig?: CustomGuardrailServiceConfigPatch;
  /** 审核服务鉴权局部更新配置 */
  AuthConfig?: CustomGuardrailAuthConfigPatch;
  /** 审核响应判定局部更新配置 */
  DecisionConfig?: CustomGuardrailDecisionConfigPatch;
  /** 处理行为局部更新配置 */
  BehaviorConfig?: CustomGuardrailBehaviorConfigPatch;
  /** 过滤与采样局部更新配置 */
  FilterConfig?: CustomGuardrailFilterConfigPatch;
  /** 资源绑定范围，global 或 resource。修改时传入的是新的完整范围，不是增量追加。 */
  Scope?: CustomGuardrailScopeInput;
}

declare interface ModifyAIGWCustomGuardrailPolicyResponse {
  /** 接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。 */
  Result?: ModifyAIGWCustomGuardrailPolicyResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAutoScalerResourceStrategyRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId: string;
  /** 策略名称 */
  StrategyName?: string;
  /** 策略描述 */
  Description?: string;
  /** 指标伸缩配置 */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig;
  /** 定时伸缩配置 */
  CronScalerConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig;
  /** 最大节点数 */
  MaxReplicas?: number;
  /** 指标伸缩配置 */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig;
}

declare interface ModifyAutoScalerResourceStrategyResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayCanaryRuleRequest {
  /** 网关 ID */
  GatewayId: string;
  /** 服务 ID */
  ServiceId: string;
  /** 优先级，同一个服务的灰度规则优先级是唯一的 */
  Priority?: number;
  /** 灰度规则配置 */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule;
  /** 灰度规则配置列表，如果配置了此参数，将以此参数为准，忽略Priority和CanaryRule参数 */
  CanaryRuleList?: CanaryPriorityRule[];
}

declare interface ModifyCloudNativeAPIGatewayCanaryRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayCertificateRequest {
  /** 网关ID */
  GatewayId: string;
  /** 证书id */
  Id: string;
  /** 证书名称，即将废弃 */
  Name?: string;
  /** 证书私钥，CertSource为native时必填。 */
  Key?: string;
  /** 证书pem格式，CertSource为native时必填。 */
  Crt?: string;
  /** 绑定的域名，即将废弃 */
  BindDomains?: string[];
  /** ssl平台证书 Id，CertSource为ssl时必填。 */
  CertId?: string;
  /** 证书来源- ssl (ssl平台证书)，默认值- native (kong自定义证书) */
  CertSource?: string;
}

declare interface ModifyCloudNativeAPIGatewayCertificateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayConsumerGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组 ID（以 cg- 开头）。 */
  ConsumerGroupId: string;
  /** 消费者组名称，最长 60 字符。 */
  Name: string;
  /** 启用状态。枚举值：Enable：启用Disable：禁用 */
  Status: string;
  /** 消费者组描述。最长 200 字符。 */
  Description?: string;
}

declare interface ModifyCloudNativeAPIGatewayConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayConsumerRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者 ID。 */
  ConsumerId: string;
  /** 消费者名称，最长 60 字符。 */
  Name: string;
  /** 优先级，默认Medium枚举值：Low： 低优先级Medium： 中优先级High： 高优先级 */
  Priority?: string;
  /** 消费者描述。最长 200 字符。 */
  Description?: string;
}

declare interface ModifyCloudNativeAPIGatewayConsumerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayLLMModelAPIRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API ID，全局唯一标识。 */
  ModelAPIId: string;
  /** 模型 API 名称，最长 60 字符。 */
  Name?: string;
  /** 统一前缀路径（可选）。例如 /v1/openai。 */
  BasePath?: string;
  /** 模型 API 描述。最长 200 字符。 */
  Description?: string;
  /** 关联的模型服务 ID 列表，长度 1-10。修改模型服务路由时，须同时传入非空的 ListModelServiceId 和 ModelServiceRoute，两个字段也可同时省略。 */
  ListModelServiceId?: string[];
  /** 多模型服务路由策略。AUTO 智能压缩通过 AutoRouteConfig.CompressionEnabled 控制；修改路由为整体替换，不传此开关视为关闭智能压缩。修改模型服务路由时，须同时传入 ModelServiceRoute 和非空的 ListModelServiceId，两个字段也可同时省略。 */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute;
  /** Header 路由匹配规则。当前仅支持 Operator=exact。 */
  MatchHeaders?: AIGWKVMatch[];
  /** 按请求体顶层 model 字段匹配模型 API 的全量最终态配置。要保留现值必须提交完整对象；省略或 null 表示清空。 */
  ModelNameRoute?: AIGWModelNameRoute;
  /** 是否启用跨服务 Fallback。 */
  EnableCrossServiceFallback?: boolean;
  /** 跨服务 Fallback 配置。EnableCrossServiceFallback=true 时必填。 */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig;
  /** 标签过滤策略。需要网关版本 ≥ 3.9.4。 */
  TagFilter?: AIGWTagFilter;
  /** 日志输出配置。需要网关版本 ≥ 3.9.4。 */
  LogConfig?: AIGWLogConfig;
  /** AI 网关Rerank场景最大文档数限制配置 */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig;
  /** 敏感信息路由配置。PolicyIds 可选择已启用且生效范围覆盖本模型 API 的内容安全策略，最多 10 个，不得重复。 */
  SensitiveWordRoute?: AIGWSensitiveWordRoute;
  /** 请求优先级配置 */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig;
  /** 单模型 API 的顶层标准模型名称。不传保留原值，传空字符串清空，传非空字符串设置新值；仅单模型场景可设置。已配置顶层标准模型名时，需先清空该字段再切换多模型路由。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。 */
  StandardModelName?: string;
}

declare interface ModifyCloudNativeAPIGatewayLLMModelAPIResponse {
  /** 是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayLLMModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型服务 ID，全局唯一标识。 */
  ModelServiceId: string;
  /** 修改服务名称，长度2-50字符，支持中英文、数字、下划线。 */
  Name?: string;
  /** 修改默认模型，模型选择方式为 Specify 时必填。 */
  DefaultModel?: string;
  /** 修改模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。 */
  ModelSelector?: string;
  /** 修改开启模型降级，模型选择方式为 Specify 时必填。 */
  EnableModelFallback?: boolean;
  /** 修改可以配置备用模型规则，EnableSpecifyModelFallback 为 true 时必填。 */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule;
  /** 修改开启模型参数校验，是否校验客户端传递的 model 参数, 模型选择方式为 PassThrough 时必填 */
  EnableModelParamCheck?: boolean;
  /** 修改模型检验信息，EnableModelParamCheck 为 true 时必填。 */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo;
  /** 修改描述。 */
  Description?: string;
  /** 修改模型服务地址 */
  UpstreamURL?: string;
  /** 连接超时时间取值范围：[1, 3600000]单位：毫秒默认值：10000 */
  ConnectTimeout?: number;
  /** 写入超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000 */
  WriteTimeout?: number;
  /** 读取超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000 */
  ReadTimeout?: number;
  /** 重试次数取值范围：[0, 5]单位：次默认值：0 */
  Retries?: number;
  /** 路径拼接模式枚举值：FixedPath： 固定路径AutoConcat： 自动拼接 */
  UpstreamUrlMode?: string;
  /** SNI */
  SNI?: string;
  /** 模型服务级别的配额上限（RPM/TPM）。需要网关版本 ≥ 3.9.4。 */
  QuotaLimit?: AIGWLLMQuotaLimit;
  /** 标签 */
  Tags?: string[];
  /** 模型改写规则 */
  ModelRewriteRules?: AIGWModelRewriteRule[];
  /** 来源 id */
  SourceId?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 服务名字 */
  ServiceName?: string;
  /** 协议 */
  Protocol?: string;
  /** 扩展参数 */
  ExtParams?: KeyValue[];
  /** 密钥轮转开关 */
  KeyRotationEnabled?: boolean;
  /** 密钥轮转天数 */
  KeyRotationPeriodDays?: number;
  /** 外部服务来源ID */
  ExternalInstanceId?: string;
  /** 自定义供应商名称仅当Provider值为"custom"时允许填写 */
  CustomProviderName?: string;
  /** 负载均衡配置 */
  LoadBalanceConfig?: AIGWLoadBalanceConfig;
  /** 内容长度限制配置 */
  LengthLimitConfig?: AIGWLengthLimitConfig;
  /** 智能负载均衡配置 */
  SmartBalance?: AIGWSmartBalanceConfig;
  /** 模型自定义供应商 ID */
  CustomProviderId?: string;
}

declare interface ModifyCloudNativeAPIGatewayLLMModelServiceResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 云原生API网关名字, 最多支持60个字符。 */
  Name?: string;
  /** 云原生API网关描述信息, 最多支持120个字符。 */
  Description?: string;
  /** 是否开启 CLS 日志。暂时取值只能是 true，即只能从关闭状态变成开启状态。 */
  EnableCls?: boolean;
  /** 公网计费模式。可选取值 BANDWIDTH | TRAFFIC ，表示按带宽和按流量计费。 */
  InternetPayMode?: string;
  /** 是否开启实例删除保护,默认false */
  DeleteProtect?: boolean;
}

declare interface ModifyCloudNativeAPIGatewayResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayRouteRateLimitRequest {
  /** 网关ID */
  GatewayId: string;
  /** 路由id，或路由名称。不支持“未命名” */
  Id: string;
  /** 限流配置 */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail;
}

declare interface ModifyCloudNativeAPIGatewayRouteRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** 所属服务的ID */
  ServiceID: string;
  /** 路由的ID，实例级别唯一 */
  RouteID: string;
  /** 路由的名字，实例级别唯一，可以不提供 */
  RouteName?: string;
  /** 路由的方法，其中方法可选值：GETPOSTDELETEPUTOPTIONSPATCHHEADANYTRACECOPYMOVEPROPFINDPROPPATCHMKCOLLOCKUNLOCK */
  Methods?: string[];
  /** 路由的域名 */
  Hosts?: string[];
  /** 路由的路径 */
  Paths?: string[];
  /** 路由的协议，可选httpshttp */
  Protocols?: string[];
  /** 转发到后端时是否保留Host */
  PreserveHost?: boolean;
  /** https重定向状态码 */
  HttpsRedirectStatusCode?: number;
  /** 转发到后端时是否StripPath */
  StripPath?: boolean;
  /** 是否开启强制HTTPS */
  ForceHttps?: boolean;
  /** 四层匹配的目的端口 */
  DestinationPorts?: number[];
  /** 路由的Headers */
  Headers?: KVMapping[];
  /** 是否缓存请求body，默认true */
  RequestBuffering?: boolean;
  /** 是否缓存响应body，默认true */
  ResponseBuffering?: boolean;
  /** 增加优先级 */
  RegexPriority?: number;
  /** querysring参数 */
  QueryStringParameters?: KVMapping[];
  /** 路由级超时时间，单位ms */
  Timeout?: number;
}

declare interface ModifyCloudNativeAPIGatewayRouteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewaySecretKeyStatusRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 密钥 ID（以 secret- 开头）。 */
  SecretKeyId: string;
  /** 密钥状态。枚举值：Enable：启用Disable：禁用 */
  Status: string;
}

declare interface ModifyCloudNativeAPIGatewaySecretKeyStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayServiceRateLimitRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名称，或服务ID */
  Name: string;
  /** 限流配置 */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail;
}

declare interface ModifyCloudNativeAPIGatewayServiceRateLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayServiceRequest {
  /** 网关ID */
  GatewayId: string;
  /** 服务名称 */
  Name: string;
  /** 请求协议： - https - http - tcp - udp */
  Protocol: string;
  /** 超时时间，单位ms */
  Timeout: number;
  /** 重试次数 */
  Retries: number;
  /** 服务类型: - Kubernetes - Registry- IPList- HostIP- Scf */
  UpstreamType: string;
  /** 服务配置 */
  UpstreamInfo: KongUpstreamInfo;
  /** 服务ID */
  ID: string;
  /** 请求路径 */
  Path?: string;
}

declare interface ModifyCloudNativeAPIGatewayServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyConfigFileGroupRequest {
  /** tse实例id */
  InstanceId: string;
  /** 配置文件组 */
  ConfigFileGroup: ConfigFileGroup;
}

declare interface ModifyConfigFileGroupResponse {
  /** 修改是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyConfigFilesRequest {
  /** ins-df344df5 */
  InstanceId: string;
  /** 配置文件列表 */
  ConfigFile: ConfigFile;
}

declare interface ModifyConfigFilesResponse {
  /** 修改是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyConsoleNetworkRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 网络类型：- Open 公网- Internal 内网（暂不支持） */
  NetworkType: string;
  /** 开启Konga网络，不填时默认为Open- Open，开启- Close，关闭 */
  Operate?: string;
  /** 访问控制策略 */
  AccessControl?: NetworkAccessControl;
}

declare interface ModifyConsoleNetworkResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernanceAliasRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务别名 */
  Alias: string;
  /** 服务别名命名空间 */
  AliasNamespace: string;
  /** 服务别名所指向的服务名 */
  Service: string;
  /** 服务别名所指向的命名空间 */
  Namespace: string;
  /** 服务别名描述 */
  Comment?: string;
}

declare interface ModifyGovernanceAliasResponse {
  /** 创建是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernanceInstancesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 服务实例信息。 */
  GovernanceInstances: GovernanceInstanceUpdate[];
}

declare interface ModifyGovernanceInstancesResponse {
  /** 修改是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernanceLaneGroupsRequest {
  /** 引擎实例ID */
  InstanceId: string;
  /** 泳道组规则列表 */
  LaneGroups: GovernanceLaneGroup[];
}

declare interface ModifyGovernanceLaneGroupsResponse {
  /** 是否创建成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernanceNamespacesRequest {
  /** tse实例id。 */
  InstanceId: string;
  /** 命名空间信息。 */
  GovernanceNamespaces: GovernanceNamespaceInput[];
}

declare interface ModifyGovernanceNamespacesResponse {
  /** 操作是否成功。 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernanceServicesRequest {
  /** tse 实例 id。 */
  InstanceId: string;
  /** 服务信息。 */
  GovernanceServices: GovernanceServiceInput[];
}

declare interface ModifyGovernanceServicesResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNativeGatewayServerGroupRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 网关分组 id */
  GroupId: string;
  /** 云原生API网关名字, 最多支持60个字符。 */
  Name?: string;
  /** 云原生API网关描述信息, 最多支持120个字符。 */
  Description?: string;
}

declare interface ModifyNativeGatewayServerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNativeGatewayServiceSourceRequest {
  /** 网关实例ID */
  GatewayID: string;
  /** 服务来源实例ID */
  SourceID: string;
  /** 服务来源名称 */
  SourceName: string;
  /** 服务来源实例额外信息 */
  SourceInfo?: SourceInfo;
}

declare interface ModifyNativeGatewayServiceSourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNetworkAccessStrategyRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 分组id */
  GroupId: string;
  /** 网络类型： Open 公网Internal 内网 （暂不支持） */
  NetworkType: string;
  /** ip地址 */
  Vip: string;
  /** 访问控制策略 */
  AccessControl: NetworkAccessControl;
  /** GlobalConfig / Custom；不传默认 Custom */
  AccessControlSource?: string;
  /** 全局配置ID */
  GlobalConfigId?: string;
}

declare interface ModifyNetworkAccessStrategyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNetworkBasicInfoRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 分组id */
  GroupId: string;
  /** 网络类型：- Open 公网ipv4- Open-IPv6 公网ipv6- Internal 内网 */
  NetworkType: string;
  /** ip地址 */
  Vip: string;
  /** 公网出流量带宽[1,2048]Mbps */
  InternetMaxBandwidthOut?: number;
  /** 负载均衡描述 */
  Description?: string;
  /** 负载均衡的规格类型，支持：- 不传为共享型。- clb.c2.medium：标准型规格- clb.c3.small：高阶型1规格- clb.c3.medium：高阶型2规格- clb.c4.small：超强型1规格- clb.c4.medium：超强型2规格- clb.c4.large：超强型3规格- clb.c4.xlarge：超强型4规格 */
  SlaType?: string;
}

declare interface ModifyNetworkBasicInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUpstreamNodeStatusRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 服务名称 */
  ServiceName: string;
  /** 访问IP地址或域名 */
  Host: string;
  /** 访问端口 */
  Port: number;
  /** HEALTHY或UNHEALTHY */
  Status: string;
}

declare interface ModifyUpstreamNodeStatusResponse {
  /** 是否成功 */
  Result?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OpenWafProtectionRequest {
  /** 网关ID */
  GatewayId: string;
  /** 防护资源的类型。- Global 实例- Service 服务- Route 路由- Object 对象（接口暂不支持） */
  Type: string;
  /** 当资源类型 Type 是 Service 或 Route 的时候，传入的服务或路由的列表 */
  List?: string[];
}

declare interface OpenWafProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PublishConfigFilesRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 配置文件发布 */
  ConfigFileReleases: ConfigFileRelease;
  /** 控制开启校验配置版本是否已经存在 */
  StrictEnable?: boolean;
}

declare interface PublishConfigFilesResponse {
  /** 配置文件发布是否成功 */
  Result?: boolean;
  /** 配置文件发布Id */
  ConfigFileReleaseId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RateLimitResponse {
  /** 自定义响应体 */
  Body?: string;
  /** Headers */
  Headers?: KVMapping[];
  /** http状态码 */
  HttpStatus?: number;
}

declare interface RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 授权资源类型。枚举值：ModelAPI：模型 APIMCPServer：MCP Server */
  ResourceType: string;
  /** 对应资源的 ID。ResourceType=ModelAPI 时是模型 API IDResourceType=MCPServer 时是 MCP Server ID */
  ResourceId: string;
  /** 消费者组 ID 列表（每个 ID 以 cg- 开头），长度 1-10。 */
  ConsumerGroupIds: string[];
}

declare interface RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveCloudNativeAPIGatewayConsumerInGroupRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 消费者组 ID（以 cg- 开头）。 */
  ConsumerGroupId: string;
  /** 消费者 ID 列表，长度 1-10。 */
  ConsumerIds: string[];
}

declare interface RemoveCloudNativeAPIGatewayConsumerInGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartSREInstanceRequest {
  /** 微服务引擎实例Id */
  InstanceId: string;
  /** 重启的环境类型（PROD，DEV，UAT等） */
  EnvTypes?: string[];
  /** 指定需要重启的实例节点（当前仅支持zk单节点重启） */
  NodeName?: string;
}

declare interface RestartSREInstanceResponse {
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RollbackConfigFileReleasesRequest {
  /** TSE实例id */
  InstanceId: string;
  /** 回滚发布 */
  RollbackConfigFileReleases: ConfigFileRelease[];
}

declare interface RollbackConfigFileReleasesResponse {
  /** 回滚结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindAutoScalerResourceStrategyFromGroupsRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 策略ID */
  StrategyId: string;
  /** 网关分组ID列表 */
  GroupIds: string[];
}

declare interface UnbindAutoScalerResourceStrategyFromGroupsResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCloudNativeAPIGatewayCertificateInfoRequest {
  /** 网关ID */
  GatewayId: string;
  /** 证书id */
  Id: string;
  /** 绑定的域名列表 */
  BindDomains?: string[];
  /** 证书名称 */
  Name?: string;
}

declare interface UpdateCloudNativeAPIGatewayCertificateInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCloudNativeAPIGatewaySpecRequest {
  /** 云原生API网关实例ID。只支持后付费实例 */
  GatewayId: string;
  /** 网关分组id */
  GroupId: string;
  /** 网关分组节点规格配置。 */
  NodeConfig: CloudNativeAPIGatewayNodeConfig;
}

declare interface UpdateCloudNativeAPIGatewaySpecResponse {
  /** 更新云原生API网关实例规格的响应结果。 */
  Result?: UpdateCloudNativeAPIGatewayResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateEngineInternetAccessRequest {
  /** 引擎ID */
  InstanceId: string;
  /** 引擎类型 */
  EngineType: string;
  /** 是否开启客户端公网访问，true开 false关 */
  EnableClientInternetAccess?: boolean;
}

declare interface UpdateEngineInternetAccessResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateUpstreamHealthCheckConfigRequest {
  /** 网关ID */
  GatewayId: string;
  /** 网关服务名称 */
  Name: string;
  /** 健康检查配置 */
  HealthCheckConfig: UpstreamHealthCheckConfig;
}

declare interface UpdateUpstreamHealthCheckConfigResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateUpstreamTargetsRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 服务名称或ID */
  Name: string;
  /** 实例列表 */
  Targets?: KongTarget[];
}

declare interface UpdateUpstreamTargetsResponse {
  /** 是否更新成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Tse TSF-Polaris&ZK&网关} */
declare interface Tse {
  (): Versions;
  /** 添加AI网关消费者组授权 {@link AddCloudNativeAPIGatewayConsumerGroupAuthRequest} {@link AddCloudNativeAPIGatewayConsumerGroupAuthResponse} */
  AddCloudNativeAPIGatewayConsumerGroupAuth(data: AddCloudNativeAPIGatewayConsumerGroupAuthRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayConsumerGroupAuthResponse>;
  /** 云原生网关添加消费者到消费者组 {@link AddCloudNativeAPIGatewayConsumerInGroupRequest} {@link AddCloudNativeAPIGatewayConsumerInGroupResponse} */
  AddCloudNativeAPIGatewayConsumerInGroup(data: AddCloudNativeAPIGatewayConsumerInGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayConsumerInGroupResponse>;
  /** 弹性伸缩策略批量绑定网关分组 {@link BindAutoScalerResourceStrategyToGroupsRequest} {@link BindAutoScalerResourceStrategyToGroupsResponse} */
  BindAutoScalerResourceStrategyToGroups(data: BindAutoScalerResourceStrategyToGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<BindAutoScalerResourceStrategyToGroupsResponse>;
  /** 关闭 WAF 防护 {@link CloseWafProtectionRequest} {@link CloseWafProtectionResponse} */
  CloseWafProtection(data: CloseWafProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<CloseWafProtectionResponse>;
  /** 创建自定义安全护栏策略 {@link CreateAIGWCustomGuardrailPolicyRequest} {@link CreateAIGWCustomGuardrailPolicyResponse} */
  CreateAIGWCustomGuardrailPolicy(data: CreateAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIGWCustomGuardrailPolicyResponse>;
  /** 创建弹性伸缩策略 {@link CreateAutoScalerResourceStrategyRequest} {@link CreateAutoScalerResourceStrategyResponse} */
  CreateAutoScalerResourceStrategy(data: CreateAutoScalerResourceStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAutoScalerResourceStrategyResponse>;
  /** 创建云原生API网关实例 {@link CreateCloudNativeAPIGatewayRequest} {@link CreateCloudNativeAPIGatewayResponse} */
  CreateCloudNativeAPIGateway(data: CreateCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayResponse>;
  /** 创建云原生网关的灰度规则 {@link CreateCloudNativeAPIGatewayCanaryRuleRequest} {@link CreateCloudNativeAPIGatewayCanaryRuleResponse} */
  CreateCloudNativeAPIGatewayCanaryRule(data: CreateCloudNativeAPIGatewayCanaryRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayCanaryRuleResponse>;
  /** 创建云原生网关证书 {@link CreateCloudNativeAPIGatewayCertificateRequest} {@link CreateCloudNativeAPIGatewayCertificateResponse} */
  CreateCloudNativeAPIGatewayCertificate(data: CreateCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayCertificateResponse>;
  /** 创建AI网关消费者 {@link CreateCloudNativeAPIGatewayConsumerRequest} {@link CreateCloudNativeAPIGatewayConsumerResponse} */
  CreateCloudNativeAPIGatewayConsumer(data: CreateCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayConsumerResponse>;
  /** 创建云原生网关消费者分组 {@link CreateCloudNativeAPIGatewayConsumerGroupRequest} {@link CreateCloudNativeAPIGatewayConsumerGroupResponse} */
  CreateCloudNativeAPIGatewayConsumerGroup(data: CreateCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 创建 AI 网关模型 API {@link CreateCloudNativeAPIGatewayLLMModelAPIRequest} {@link CreateCloudNativeAPIGatewayLLMModelAPIResponse} */
  CreateCloudNativeAPIGatewayLLMModelAPI(data: CreateCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 创建 LLM 模型服务 {@link CreateCloudNativeAPIGatewayLLMModelServiceRequest} {@link CreateCloudNativeAPIGatewayLLMModelServiceResponse} */
  CreateCloudNativeAPIGatewayLLMModelService(data: CreateCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 创建公网网络配置 {@link CreateCloudNativeAPIGatewayPublicNetworkRequest} {@link CreateCloudNativeAPIGatewayPublicNetworkResponse} */
  CreateCloudNativeAPIGatewayPublicNetwork(data: CreateCloudNativeAPIGatewayPublicNetworkRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayPublicNetworkResponse>;
  /** 创建云原生网关路由 {@link CreateCloudNativeAPIGatewayRouteRequest} {@link CreateCloudNativeAPIGatewayRouteResponse} */
  CreateCloudNativeAPIGatewayRoute(data: CreateCloudNativeAPIGatewayRouteRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayRouteResponse>;
  /** 创建云原生网关限流插件(路由) {@link CreateCloudNativeAPIGatewayRouteRateLimitRequest} {@link CreateCloudNativeAPIGatewayRouteRateLimitResponse} */
  CreateCloudNativeAPIGatewayRouteRateLimit(data: CreateCloudNativeAPIGatewayRouteRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayRouteRateLimitResponse>;
  /** 创建AI网关密钥 {@link CreateCloudNativeAPIGatewaySecretKeyRequest} {@link CreateCloudNativeAPIGatewaySecretKeyResponse} */
  CreateCloudNativeAPIGatewaySecretKey(data: CreateCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewaySecretKeyResponse>;
  /** 创建云原生网关服务 {@link CreateCloudNativeAPIGatewayServiceRequest} {@link CreateCloudNativeAPIGatewayServiceResponse} */
  CreateCloudNativeAPIGatewayService(data: CreateCloudNativeAPIGatewayServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayServiceResponse>;
  /** 创建云原生网关限流插件(服务) {@link CreateCloudNativeAPIGatewayServiceRateLimitRequest} {@link CreateCloudNativeAPIGatewayServiceRateLimitResponse} */
  CreateCloudNativeAPIGatewayServiceRateLimit(data: CreateCloudNativeAPIGatewayServiceRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayServiceRateLimitResponse>;
  /** 创建配置文件 {@link CreateConfigFileRequest} {@link CreateConfigFileResponse} */
  CreateConfigFile(data: CreateConfigFileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConfigFileResponse>;
  /** 创建配置文件组 {@link CreateConfigFileGroupRequest} {@link CreateConfigFileGroupResponse} */
  CreateConfigFileGroup(data: CreateConfigFileGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConfigFileGroupResponse>;
  /** 创建引擎实例 {@link CreateEngineRequest} {@link CreateEngineResponse} */
  CreateEngine(data: CreateEngineRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEngineResponse>;
  /** 创建服务别名 {@link CreateGovernanceAliasRequest} {@link CreateGovernanceAliasResponse} */
  CreateGovernanceAlias(data: CreateGovernanceAliasRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGovernanceAliasResponse>;
  /** 创建服务实例 {@link CreateGovernanceInstancesRequest} {@link CreateGovernanceInstancesResponse} */
  CreateGovernanceInstances(data: CreateGovernanceInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGovernanceInstancesResponse>;
  /** 创建泳道组 {@link CreateGovernanceLaneGroupsRequest} {@link CreateGovernanceLaneGroupsResponse} */
  CreateGovernanceLaneGroups(data: CreateGovernanceLaneGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGovernanceLaneGroupsResponse>;
  /** 创建命名空间 {@link CreateGovernanceNamespacesRequest} {@link CreateGovernanceNamespacesResponse} */
  CreateGovernanceNamespaces(data: CreateGovernanceNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGovernanceNamespacesResponse>;
  /** 创建服务 {@link CreateGovernanceServicesRequest} {@link CreateGovernanceServicesResponse} */
  CreateGovernanceServices(data: CreateGovernanceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGovernanceServicesResponse>;
  /** 创建云原生网关引擎分组 {@link CreateNativeGatewayServerGroupRequest} {@link CreateNativeGatewayServerGroupResponse} */
  CreateNativeGatewayServerGroup(data: CreateNativeGatewayServerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNativeGatewayServerGroupResponse>;
  /** 创建网关服务来源 {@link CreateNativeGatewayServiceSourceRequest} {@link CreateNativeGatewayServiceSourceResponse} */
  CreateNativeGatewayServiceSource(data: CreateNativeGatewayServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNativeGatewayServiceSourceResponse>;
  /** 创建或编辑云原生网关跨域配置 {@link CreateOrModifyCloudNativeAPIGatewayCORSRequest} {@link CreateOrModifyCloudNativeAPIGatewayCORSResponse} */
  CreateOrModifyCloudNativeAPIGatewayCORS(data: CreateOrModifyCloudNativeAPIGatewayCORSRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOrModifyCloudNativeAPIGatewayCORSResponse>;
  /** 创建或编辑云原生网关访问控制 {@link CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest} {@link CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse} */
  CreateOrModifyCloudNativeAPIGatewayIPRestriction(data: CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 创建或更新配置文件并发布配置 {@link CreateOrUpdateConfigFileAndReleaseRequest} {@link CreateOrUpdateConfigFileAndReleaseResponse} */
  CreateOrUpdateConfigFileAndRelease(data: CreateOrUpdateConfigFileAndReleaseRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOrUpdateConfigFileAndReleaseResponse>;
  /** 新建 WAF 防护域名 {@link CreateWafDomainsRequest} {@link CreateWafDomainsResponse} */
  CreateWafDomains(data: CreateWafDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWafDomainsResponse>;
  /** 删除自定义安全护栏策略 {@link DeleteAIGWCustomGuardrailPolicyRequest} {@link DeleteAIGWCustomGuardrailPolicyResponse} */
  DeleteAIGWCustomGuardrailPolicy(data: DeleteAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIGWCustomGuardrailPolicyResponse>;
  /** 删除弹性伸缩策略 {@link DeleteAutoScalerResourceStrategyRequest} {@link DeleteAutoScalerResourceStrategyResponse} */
  DeleteAutoScalerResourceStrategy(data: DeleteAutoScalerResourceStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAutoScalerResourceStrategyResponse>;
  /** 删除云原生API网关实例 {@link DeleteCloudNativeAPIGatewayRequest} {@link DeleteCloudNativeAPIGatewayResponse} */
  DeleteCloudNativeAPIGateway(data: DeleteCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayResponse>;
  /** 删除云原生网关跨域配置 {@link DeleteCloudNativeAPIGatewayCORSRequest} {@link DeleteCloudNativeAPIGatewayCORSResponse} */
  DeleteCloudNativeAPIGatewayCORS(data: DeleteCloudNativeAPIGatewayCORSRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayCORSResponse>;
  /** 删除云原生网关的灰度规则 {@link DeleteCloudNativeAPIGatewayCanaryRuleRequest} {@link DeleteCloudNativeAPIGatewayCanaryRuleResponse} */
  DeleteCloudNativeAPIGatewayCanaryRule(data: DeleteCloudNativeAPIGatewayCanaryRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayCanaryRuleResponse>;
  /** 删除云原生网关证书 {@link DeleteCloudNativeAPIGatewayCertificateRequest} {@link DeleteCloudNativeAPIGatewayCertificateResponse} */
  DeleteCloudNativeAPIGatewayCertificate(data: DeleteCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayCertificateResponse>;
  /** 删除云原生网关消费者 {@link DeleteCloudNativeAPIGatewayConsumerRequest} {@link DeleteCloudNativeAPIGatewayConsumerResponse} */
  DeleteCloudNativeAPIGatewayConsumer(data: DeleteCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayConsumerResponse>;
  /** 删除云原生网关消费者组 {@link DeleteCloudNativeAPIGatewayConsumerGroupRequest} {@link DeleteCloudNativeAPIGatewayConsumerGroupResponse} */
  DeleteCloudNativeAPIGatewayConsumerGroup(data: DeleteCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 删除云原生网关访问控制 {@link DeleteCloudNativeAPIGatewayIPRestrictionRequest} {@link DeleteCloudNativeAPIGatewayIPRestrictionResponse} */
  DeleteCloudNativeAPIGatewayIPRestriction(data: DeleteCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 删除 LLM 模型 API {@link DeleteCloudNativeAPIGatewayLLMModelAPIRequest} {@link DeleteCloudNativeAPIGatewayLLMModelAPIResponse} */
  DeleteCloudNativeAPIGatewayLLMModelAPI(data: DeleteCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 删除 LLM 模型服务 {@link DeleteCloudNativeAPIGatewayLLMModelServiceRequest} {@link DeleteCloudNativeAPIGatewayLLMModelServiceResponse} */
  DeleteCloudNativeAPIGatewayLLMModelService(data: DeleteCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 删除公网网络配置 {@link DeleteCloudNativeAPIGatewayPublicNetworkRequest} {@link DeleteCloudNativeAPIGatewayPublicNetworkResponse} */
  DeleteCloudNativeAPIGatewayPublicNetwork(data: DeleteCloudNativeAPIGatewayPublicNetworkRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayPublicNetworkResponse>;
  /** 删除云原生网关路由 {@link DeleteCloudNativeAPIGatewayRouteRequest} {@link DeleteCloudNativeAPIGatewayRouteResponse} */
  DeleteCloudNativeAPIGatewayRoute(data: DeleteCloudNativeAPIGatewayRouteRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayRouteResponse>;
  /** 删除云原生网关的限流插件(路由) {@link DeleteCloudNativeAPIGatewayRouteRateLimitRequest} {@link DeleteCloudNativeAPIGatewayRouteRateLimitResponse} */
  DeleteCloudNativeAPIGatewayRouteRateLimit(data: DeleteCloudNativeAPIGatewayRouteRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayRouteRateLimitResponse>;
  /** 删除AI网关密钥 {@link DeleteCloudNativeAPIGatewaySecretKeyRequest} {@link DeleteCloudNativeAPIGatewaySecretKeyResponse} */
  DeleteCloudNativeAPIGatewaySecretKey(data: DeleteCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewaySecretKeyResponse>;
  /** 删除云原生网关服务 {@link DeleteCloudNativeAPIGatewayServiceRequest} {@link DeleteCloudNativeAPIGatewayServiceResponse} */
  DeleteCloudNativeAPIGatewayService(data: DeleteCloudNativeAPIGatewayServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayServiceResponse>;
  /** 删除云原生网关的限流插件(服务) {@link DeleteCloudNativeAPIGatewayServiceRateLimitRequest} {@link DeleteCloudNativeAPIGatewayServiceRateLimitResponse} */
  DeleteCloudNativeAPIGatewayServiceRateLimit(data: DeleteCloudNativeAPIGatewayServiceRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayServiceRateLimitResponse>;
  /** 批量删除配置文件组列表 {@link DeleteConfigFileGroupRequest} {@link DeleteConfigFileGroupResponse} */
  DeleteConfigFileGroup(data: DeleteConfigFileGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConfigFileGroupResponse>;
  /** 删除配置发布 {@link DeleteConfigFileReleasesRequest} {@link DeleteConfigFileReleasesResponse} */
  DeleteConfigFileReleases(data: DeleteConfigFileReleasesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConfigFileReleasesResponse>;
  /** 删除配置文件 {@link DeleteConfigFilesRequest} {@link DeleteConfigFilesResponse} */
  DeleteConfigFiles(data: DeleteConfigFilesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConfigFilesResponse>;
  /** 删除引擎实例 {@link DeleteEngineRequest} {@link DeleteEngineResponse} */
  DeleteEngine(data: DeleteEngineRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEngineResponse>;
  /** 删除服务别名 {@link DeleteGovernanceAliasesRequest} {@link DeleteGovernanceAliasesResponse} */
  DeleteGovernanceAliases(data: DeleteGovernanceAliasesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceAliasesResponse>;
  /** 删除服务实例 {@link DeleteGovernanceInstancesRequest} {@link DeleteGovernanceInstancesResponse} */
  DeleteGovernanceInstances(data: DeleteGovernanceInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceInstancesResponse>;
  /** 根据HOST删除服务实例 {@link DeleteGovernanceInstancesByHostRequest} {@link DeleteGovernanceInstancesByHostResponse} */
  DeleteGovernanceInstancesByHost(data: DeleteGovernanceInstancesByHostRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceInstancesByHostResponse>;
  /** 删除泳道组 {@link DeleteGovernanceLaneGroupsRequest} {@link DeleteGovernanceLaneGroupsResponse} */
  DeleteGovernanceLaneGroups(data: DeleteGovernanceLaneGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceLaneGroupsResponse>;
  /** 删除命名空间 {@link DeleteGovernanceNamespacesRequest} {@link DeleteGovernanceNamespacesResponse} */
  DeleteGovernanceNamespaces(data: DeleteGovernanceNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceNamespacesResponse>;
  /** 删除服务 {@link DeleteGovernanceServicesRequest} {@link DeleteGovernanceServicesResponse} */
  DeleteGovernanceServices(data: DeleteGovernanceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGovernanceServicesResponse>;
  /** 删除网关实例分组 {@link DeleteNativeGatewayServerGroupRequest} {@link DeleteNativeGatewayServerGroupResponse} */
  DeleteNativeGatewayServerGroup(data: DeleteNativeGatewayServerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNativeGatewayServerGroupResponse>;
  /** 删除网关服务来源实例 {@link DeleteNativeGatewayServiceSourceRequest} {@link DeleteNativeGatewayServiceSourceResponse} */
  DeleteNativeGatewayServiceSource(data: DeleteNativeGatewayServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNativeGatewayServiceSourceResponse>;
  /** 删除 WAF 防护域名 {@link DeleteWafDomainsRequest} {@link DeleteWafDomainsResponse} */
  DeleteWafDomains(data: DeleteWafDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWafDomainsResponse>;
  /** 查询自定义安全护栏可绑定资源 {@link DescribeAIGWCustomGuardrailBindableResourcesRequest} {@link DescribeAIGWCustomGuardrailBindableResourcesResponse} */
  DescribeAIGWCustomGuardrailBindableResources(data: DescribeAIGWCustomGuardrailBindableResourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWCustomGuardrailBindableResourcesResponse>;
  /** 查询自定义安全护栏能力 {@link DescribeAIGWCustomGuardrailCapabilitiesRequest} {@link DescribeAIGWCustomGuardrailCapabilitiesResponse} */
  DescribeAIGWCustomGuardrailCapabilities(data: DescribeAIGWCustomGuardrailCapabilitiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWCustomGuardrailCapabilitiesResponse>;
  /** 查询自定义安全护栏审核记录 {@link DescribeAIGWCustomGuardrailHitsRequest} {@link DescribeAIGWCustomGuardrailHitsResponse} */
  DescribeAIGWCustomGuardrailHits(data: DescribeAIGWCustomGuardrailHitsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWCustomGuardrailHitsResponse>;
  /** 查询自定义安全护栏策略详情 {@link DescribeAIGWCustomGuardrailPolicyRequest} {@link DescribeAIGWCustomGuardrailPolicyResponse} */
  DescribeAIGWCustomGuardrailPolicy(data: DescribeAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWCustomGuardrailPolicyResponse>;
  /** 查询自定义安全护栏策略列表 {@link DescribeAIGWCustomGuardrailPolicyListRequest} {@link DescribeAIGWCustomGuardrailPolicyListResponse} */
  DescribeAIGWCustomGuardrailPolicyList(data: DescribeAIGWCustomGuardrailPolicyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWCustomGuardrailPolicyListResponse>;
  /** 获取全量配置文件模板列表 {@link DescribeAllConfigFileTemplatesRequest} {@link DescribeAllConfigFileTemplatesResponse} */
  DescribeAllConfigFileTemplates(data: DescribeAllConfigFileTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAllConfigFileTemplatesResponse>;
  /** 查看弹性伸缩策略列表 {@link DescribeAutoScalerResourceStrategiesRequest} {@link DescribeAutoScalerResourceStrategiesResponse} */
  DescribeAutoScalerResourceStrategies(data: DescribeAutoScalerResourceStrategiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoScalerResourceStrategiesResponse>;
  /** 查看弹性伸缩策略绑定的网关分组 {@link DescribeAutoScalerResourceStrategyBindingGroupsRequest} {@link DescribeAutoScalerResourceStrategyBindingGroupsResponse} */
  DescribeAutoScalerResourceStrategyBindingGroups(data: DescribeAutoScalerResourceStrategyBindingGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoScalerResourceStrategyBindingGroupsResponse>;
  /** 查询云原生网关服务和路由列表 {@link DescribeCNGWServicesWithRoutesRequest} {@link DescribeCNGWServicesWithRoutesResponse} */
  DescribeCNGWServicesWithRoutes(data: DescribeCNGWServicesWithRoutesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCNGWServicesWithRoutesResponse>;
  /** 获取云原生API网关实例信息 {@link DescribeCloudNativeAPIGatewayRequest} {@link DescribeCloudNativeAPIGatewayResponse} */
  DescribeCloudNativeAPIGateway(data: DescribeCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayResponse>;
  /** 查询云原生网关跨域配置 {@link DescribeCloudNativeAPIGatewayCORSRequest} {@link DescribeCloudNativeAPIGatewayCORSResponse} */
  DescribeCloudNativeAPIGatewayCORS(data: DescribeCloudNativeAPIGatewayCORSRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCORSResponse>;
  /** 查询云原生网关灰度规则列表 {@link DescribeCloudNativeAPIGatewayCanaryRulesRequest} {@link DescribeCloudNativeAPIGatewayCanaryRulesResponse} */
  DescribeCloudNativeAPIGatewayCanaryRules(data: DescribeCloudNativeAPIGatewayCanaryRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCanaryRulesResponse>;
  /** 查询云原生网关单个证书详情 {@link DescribeCloudNativeAPIGatewayCertificateDetailsRequest} {@link DescribeCloudNativeAPIGatewayCertificateDetailsResponse} */
  DescribeCloudNativeAPIGatewayCertificateDetails(data: DescribeCloudNativeAPIGatewayCertificateDetailsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCertificateDetailsResponse>;
  /** 查询云原生网关证书列表 {@link DescribeCloudNativeAPIGatewayCertificatesRequest} {@link DescribeCloudNativeAPIGatewayCertificatesResponse} */
  DescribeCloudNativeAPIGatewayCertificates(data: DescribeCloudNativeAPIGatewayCertificatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCertificatesResponse>;
  /** 获取云原生API网关实例网络配置信息 {@link DescribeCloudNativeAPIGatewayConfigRequest} {@link DescribeCloudNativeAPIGatewayConfigResponse} */
  DescribeCloudNativeAPIGatewayConfig(data: DescribeCloudNativeAPIGatewayConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConfigResponse>;
  /** 查询云原生网关消费者详情 {@link DescribeCloudNativeAPIGatewayConsumerRequest} {@link DescribeCloudNativeAPIGatewayConsumerResponse} */
  DescribeCloudNativeAPIGatewayConsumer(data: DescribeCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerResponse>;
  /** 查询云原生网关消费者分组 {@link DescribeCloudNativeAPIGatewayConsumerGroupRequest} {@link DescribeCloudNativeAPIGatewayConsumerGroupResponse} */
  DescribeCloudNativeAPIGatewayConsumerGroup(data: DescribeCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 查询云原生网关消费者分组列表 {@link DescribeCloudNativeAPIGatewayConsumerGroupListRequest} {@link DescribeCloudNativeAPIGatewayConsumerGroupListResponse} */
  DescribeCloudNativeAPIGatewayConsumerGroupList(data: DescribeCloudNativeAPIGatewayConsumerGroupListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerGroupListResponse>;
  /** 查询云原生网关消费者列表 {@link DescribeCloudNativeAPIGatewayConsumerListRequest} {@link DescribeCloudNativeAPIGatewayConsumerListResponse} */
  DescribeCloudNativeAPIGatewayConsumerList(data: DescribeCloudNativeAPIGatewayConsumerListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerListResponse>;
  /** 查询云原生网关访问控制 {@link DescribeCloudNativeAPIGatewayIPRestrictionRequest} {@link DescribeCloudNativeAPIGatewayIPRestrictionResponse} */
  DescribeCloudNativeAPIGatewayIPRestriction(data: DescribeCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 根据公网IP查询云原生网关实例信息 {@link DescribeCloudNativeAPIGatewayInfoByIpRequest} {@link DescribeCloudNativeAPIGatewayInfoByIpResponse} */
  DescribeCloudNativeAPIGatewayInfoByIp(data: DescribeCloudNativeAPIGatewayInfoByIpRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayInfoByIpResponse>;
  /** 查询单个LLM 模型 API {@link DescribeCloudNativeAPIGatewayLLMModelAPIRequest} {@link DescribeCloudNativeAPIGatewayLLMModelAPIResponse} */
  DescribeCloudNativeAPIGatewayLLMModelAPI(data: DescribeCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 查询 LLM 模型 API 列表 {@link DescribeCloudNativeAPIGatewayLLMModelAPIsRequest} {@link DescribeCloudNativeAPIGatewayLLMModelAPIsResponse} */
  DescribeCloudNativeAPIGatewayLLMModelAPIs(data: DescribeCloudNativeAPIGatewayLLMModelAPIsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelAPIsResponse>;
  /** 查询单个LLM 模型服务列表 {@link DescribeCloudNativeAPIGatewayLLMModelServiceRequest} {@link DescribeCloudNativeAPIGatewayLLMModelServiceResponse} */
  DescribeCloudNativeAPIGatewayLLMModelService(data: DescribeCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 查询 LLM 模型服务列表 {@link DescribeCloudNativeAPIGatewayLLMModelServicesRequest} {@link DescribeCloudNativeAPIGatewayLLMModelServicesResponse} */
  DescribeCloudNativeAPIGatewayLLMModelServices(data: DescribeCloudNativeAPIGatewayLLMModelServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelServicesResponse>;
  /** 获取云原生网关节点列表 {@link DescribeCloudNativeAPIGatewayNodesRequest} {@link DescribeCloudNativeAPIGatewayNodesResponse} */
  DescribeCloudNativeAPIGatewayNodes(data: DescribeCloudNativeAPIGatewayNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayNodesResponse>;
  /** 获取云原生API网关实例端口信息 {@link DescribeCloudNativeAPIGatewayPortsRequest} {@link DescribeCloudNativeAPIGatewayPortsResponse} */
  DescribeCloudNativeAPIGatewayPorts(data: DescribeCloudNativeAPIGatewayPortsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayPortsResponse>;
  /** 查询云原生网关的限流插件(路由) {@link DescribeCloudNativeAPIGatewayRouteRateLimitRequest} {@link DescribeCloudNativeAPIGatewayRouteRateLimitResponse} */
  DescribeCloudNativeAPIGatewayRouteRateLimit(data: DescribeCloudNativeAPIGatewayRouteRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayRouteRateLimitResponse>;
  /** 查询云原生网关路由列表 {@link DescribeCloudNativeAPIGatewayRoutesRequest} {@link DescribeCloudNativeAPIGatewayRoutesResponse} */
  DescribeCloudNativeAPIGatewayRoutes(data: DescribeCloudNativeAPIGatewayRoutesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayRoutesResponse>;
  /** 查询AI网关密钥详情 {@link DescribeCloudNativeAPIGatewaySecretKeyRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyResponse} */
  DescribeCloudNativeAPIGatewaySecretKey(data: DescribeCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyResponse>;
  /** 查询AI网关密钥列表 {@link DescribeCloudNativeAPIGatewaySecretKeyListRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyListResponse} */
  DescribeCloudNativeAPIGatewaySecretKeyList(data: DescribeCloudNativeAPIGatewaySecretKeyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyListResponse>;
  /** 查询AI网关密钥值 {@link DescribeCloudNativeAPIGatewaySecretKeyValueRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyValueResponse} */
  DescribeCloudNativeAPIGatewaySecretKeyValue(data: DescribeCloudNativeAPIGatewaySecretKeyValueRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyValueResponse>;
  /** 查询云原生网关的限流插件(服务) {@link DescribeCloudNativeAPIGatewayServiceRateLimitRequest} {@link DescribeCloudNativeAPIGatewayServiceRateLimitResponse} */
  DescribeCloudNativeAPIGatewayServiceRateLimit(data: DescribeCloudNativeAPIGatewayServiceRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayServiceRateLimitResponse>;
  /** 查询云原生网关服务列表 {@link DescribeCloudNativeAPIGatewayServicesRequest} {@link DescribeCloudNativeAPIGatewayServicesResponse} */
  DescribeCloudNativeAPIGatewayServices(data: DescribeCloudNativeAPIGatewayServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayServicesResponse>;
  /** 轻量查询云原生网关服务列表 {@link DescribeCloudNativeAPIGatewayServicesLightRequest} {@link DescribeCloudNativeAPIGatewayServicesLightResponse} */
  DescribeCloudNativeAPIGatewayServicesLight(data: DescribeCloudNativeAPIGatewayServicesLightRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayServicesLightResponse>;
  /** 获取云原生网关服务详情下的Upstream列表 {@link DescribeCloudNativeAPIGatewayUpstreamRequest} {@link DescribeCloudNativeAPIGatewayUpstreamResponse} */
  DescribeCloudNativeAPIGatewayUpstream(data: DescribeCloudNativeAPIGatewayUpstreamRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayUpstreamResponse>;
  /** 获取云原生网关实例列表 {@link DescribeCloudNativeAPIGatewaysRequest} {@link DescribeCloudNativeAPIGatewaysResponse} */
  DescribeCloudNativeAPIGateways(data?: DescribeCloudNativeAPIGatewaysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaysResponse>;
  /** 查询配置文件 {@link DescribeConfigFileRequest} {@link DescribeConfigFileResponse} */
  DescribeConfigFile(data: DescribeConfigFileRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileResponse>;
  /** 查询配置文件组 {@link DescribeConfigFileGroupsRequest} {@link DescribeConfigFileGroupsResponse} */
  DescribeConfigFileGroups(data: DescribeConfigFileGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileGroupsResponse>;
  /** 获取配置文件发布 {@link DescribeConfigFileReleaseRequest} {@link DescribeConfigFileReleaseResponse} */
  DescribeConfigFileRelease(data: DescribeConfigFileReleaseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileReleaseResponse>;
  /** 获取配置文件发布历史列表 {@link DescribeConfigFileReleaseHistoriesRequest} {@link DescribeConfigFileReleaseHistoriesResponse} */
  DescribeConfigFileReleaseHistories(data: DescribeConfigFileReleaseHistoriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileReleaseHistoriesResponse>;
  /** 查询某个配置所有版本信息 {@link DescribeConfigFileReleaseVersionsRequest} {@link DescribeConfigFileReleaseVersionsResponse} */
  DescribeConfigFileReleaseVersions(data: DescribeConfigFileReleaseVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileReleaseVersionsResponse>;
  /** 查询配置版本列表 {@link DescribeConfigFileReleasesRequest} {@link DescribeConfigFileReleasesResponse} */
  DescribeConfigFileReleases(data: DescribeConfigFileReleasesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFileReleasesResponse>;
  /** 查询配置文件列表 {@link DescribeConfigFilesRequest} {@link DescribeConfigFilesResponse} */
  DescribeConfigFiles(data: DescribeConfigFilesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFilesResponse>;
  /** 根据group查询配置文件列表 {@link DescribeConfigFilesByGroupRequest} {@link DescribeConfigFilesByGroupResponse} */
  DescribeConfigFilesByGroup(data: DescribeConfigFilesByGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigFilesByGroupResponse>;
  /** 查询服务别名列表 {@link DescribeGovernanceAliasesRequest} {@link DescribeGovernanceAliasesResponse} */
  DescribeGovernanceAliases(data: DescribeGovernanceAliasesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceAliasesResponse>;
  /** 查询服务实例 {@link DescribeGovernanceInstancesRequest} {@link DescribeGovernanceInstancesResponse} */
  DescribeGovernanceInstances(data: DescribeGovernanceInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceInstancesResponse>;
  /** 查询泳道组列表 {@link DescribeGovernanceLaneGroupsRequest} {@link DescribeGovernanceLaneGroupsResponse} */
  DescribeGovernanceLaneGroups(data: DescribeGovernanceLaneGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceLaneGroupsResponse>;
  /** 查询命名空间列表 {@link DescribeGovernanceNamespacesRequest} {@link DescribeGovernanceNamespacesResponse} */
  DescribeGovernanceNamespaces(data: DescribeGovernanceNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceNamespacesResponse>;
  /** 查询服务下契约版本列表 {@link DescribeGovernanceServiceContractVersionsRequest} {@link DescribeGovernanceServiceContractVersionsResponse} */
  DescribeGovernanceServiceContractVersions(data: DescribeGovernanceServiceContractVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceServiceContractVersionsResponse>;
  /** 查询服务契约定义列表 {@link DescribeGovernanceServiceContractsRequest} {@link DescribeGovernanceServiceContractsResponse} */
  DescribeGovernanceServiceContracts(data: DescribeGovernanceServiceContractsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceServiceContractsResponse>;
  /** 查询服务列表 {@link DescribeGovernanceServicesRequest} {@link DescribeGovernanceServicesResponse} */
  DescribeGovernanceServices(data?: DescribeGovernanceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGovernanceServicesResponse>;
  /** 查看实例的标签信息 {@link DescribeInstanceTagInfosRequest} {@link DescribeInstanceTagInfosResponse} */
  DescribeInstanceTagInfos(data: DescribeInstanceTagInfosRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceTagInfosResponse>;
  /** 查询Nacos类型引擎实例副本信息 {@link DescribeNacosReplicasRequest} {@link DescribeNacosReplicasResponse} */
  DescribeNacosReplicas(data: DescribeNacosReplicasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNacosReplicasResponse>;
  /** 查询nacos服务接口列表 {@link DescribeNacosServerInterfacesRequest} {@link DescribeNacosServerInterfacesResponse} */
  DescribeNacosServerInterfaces(data?: DescribeNacosServerInterfacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNacosServerInterfacesResponse>;
  /** 查询云原生网关分组信息 {@link DescribeNativeGatewayServerGroupsRequest} {@link DescribeNativeGatewayServerGroupsResponse} */
  DescribeNativeGatewayServerGroups(data: DescribeNativeGatewayServerGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNativeGatewayServerGroupsResponse>;
  /** 查询网关服务来源实例列表 {@link DescribeNativeGatewayServiceSourcesRequest} {@link DescribeNativeGatewayServiceSourcesResponse} */
  DescribeNativeGatewayServiceSources(data: DescribeNativeGatewayServiceSourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNativeGatewayServiceSourcesResponse>;
  /** 获取云原生网关服务详情 {@link DescribeOneCloudNativeAPIGatewayServiceRequest} {@link DescribeOneCloudNativeAPIGatewayServiceResponse} */
  DescribeOneCloudNativeAPIGatewayService(data: DescribeOneCloudNativeAPIGatewayServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOneCloudNativeAPIGatewayServiceResponse>;
  /** 查询公网地址信息 {@link DescribePublicAddressConfigRequest} {@link DescribePublicAddressConfigResponse} */
  DescribePublicAddressConfig(data: DescribePublicAddressConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePublicAddressConfigResponse>;
  /** 查询云原生API网关实例公网详情 {@link DescribePublicNetworkRequest} {@link DescribePublicNetworkResponse} */
  DescribePublicNetwork(data: DescribePublicNetworkRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePublicNetworkResponse>;
  /** 查询引擎实例访问地址 {@link DescribeSREInstanceAccessAddressRequest} {@link DescribeSREInstanceAccessAddressResponse} */
  DescribeSREInstanceAccessAddress(data?: DescribeSREInstanceAccessAddressRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSREInstanceAccessAddressResponse>;
  /** 查询引擎实例列表 {@link DescribeSREInstancesRequest} {@link DescribeSREInstancesResponse} */
  DescribeSREInstances(data?: DescribeSREInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSREInstancesResponse>;
  /** 获取网关服务健康检查配置 {@link DescribeUpstreamHealthCheckConfigRequest} {@link DescribeUpstreamHealthCheckConfigResponse} */
  DescribeUpstreamHealthCheckConfig(data: DescribeUpstreamHealthCheckConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUpstreamHealthCheckConfigResponse>;
  /** 获取 WAF 防护域名 {@link DescribeWafDomainsRequest} {@link DescribeWafDomainsResponse} */
  DescribeWafDomains(data: DescribeWafDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWafDomainsResponse>;
  /** 获取 WAF 防护状态 {@link DescribeWafProtectionRequest} {@link DescribeWafProtectionResponse} */
  DescribeWafProtection(data: DescribeWafProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWafProtectionResponse>;
  /** 查询Zookeeper类型注册引擎实例副本信息 {@link DescribeZookeeperReplicasRequest} {@link DescribeZookeeperReplicasResponse} */
  DescribeZookeeperReplicas(data: DescribeZookeeperReplicasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZookeeperReplicasResponse>;
  /** 查询zookeeper服务接口列表 {@link DescribeZookeeperServerInterfacesRequest} {@link DescribeZookeeperServerInterfacesResponse} */
  DescribeZookeeperServerInterfaces(data?: DescribeZookeeperServerInterfacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZookeeperServerInterfacesResponse>;
  /** 导出自定义安全护栏审核记录 {@link ExportAIGWCustomGuardrailHitsRequest} {@link ExportAIGWCustomGuardrailHitsResponse} */
  ExportAIGWCustomGuardrailHits(data: ExportAIGWCustomGuardrailHitsRequest, config?: AxiosRequestConfig): AxiosPromise<ExportAIGWCustomGuardrailHitsResponse>;
  /** 修改自定义安全护栏策略 {@link ModifyAIGWCustomGuardrailPolicyRequest} {@link ModifyAIGWCustomGuardrailPolicyResponse} */
  ModifyAIGWCustomGuardrailPolicy(data: ModifyAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIGWCustomGuardrailPolicyResponse>;
  /** 更新弹性伸缩策略 {@link ModifyAutoScalerResourceStrategyRequest} {@link ModifyAutoScalerResourceStrategyResponse} */
  ModifyAutoScalerResourceStrategy(data: ModifyAutoScalerResourceStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAutoScalerResourceStrategyResponse>;
  /** 修改云原生API网关实例基础信息 {@link ModifyCloudNativeAPIGatewayRequest} {@link ModifyCloudNativeAPIGatewayResponse} */
  ModifyCloudNativeAPIGateway(data: ModifyCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayResponse>;
  /** 修改云原生网关的灰度规则 {@link ModifyCloudNativeAPIGatewayCanaryRuleRequest} {@link ModifyCloudNativeAPIGatewayCanaryRuleResponse} */
  ModifyCloudNativeAPIGatewayCanaryRule(data: ModifyCloudNativeAPIGatewayCanaryRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayCanaryRuleResponse>;
  /** 更新云原生网关证书 {@link ModifyCloudNativeAPIGatewayCertificateRequest} {@link ModifyCloudNativeAPIGatewayCertificateResponse} */
  ModifyCloudNativeAPIGatewayCertificate(data: ModifyCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayCertificateResponse>;
  /** 修改云原生网关消费者 {@link ModifyCloudNativeAPIGatewayConsumerRequest} {@link ModifyCloudNativeAPIGatewayConsumerResponse} */
  ModifyCloudNativeAPIGatewayConsumer(data: ModifyCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayConsumerResponse>;
  /** 修改云原生网关消费者组 {@link ModifyCloudNativeAPIGatewayConsumerGroupRequest} {@link ModifyCloudNativeAPIGatewayConsumerGroupResponse} */
  ModifyCloudNativeAPIGatewayConsumerGroup(data: ModifyCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 修改 LLM 模型 API {@link ModifyCloudNativeAPIGatewayLLMModelAPIRequest} {@link ModifyCloudNativeAPIGatewayLLMModelAPIResponse} */
  ModifyCloudNativeAPIGatewayLLMModelAPI(data: ModifyCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 修改 LLM 模型服务 {@link ModifyCloudNativeAPIGatewayLLMModelServiceRequest} {@link ModifyCloudNativeAPIGatewayLLMModelServiceResponse} */
  ModifyCloudNativeAPIGatewayLLMModelService(data: ModifyCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 修改云原生网关路由 {@link ModifyCloudNativeAPIGatewayRouteRequest} {@link ModifyCloudNativeAPIGatewayRouteResponse} */
  ModifyCloudNativeAPIGatewayRoute(data: ModifyCloudNativeAPIGatewayRouteRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayRouteResponse>;
  /** 修改云原生网关限流插件(路由) {@link ModifyCloudNativeAPIGatewayRouteRateLimitRequest} {@link ModifyCloudNativeAPIGatewayRouteRateLimitResponse} */
  ModifyCloudNativeAPIGatewayRouteRateLimit(data: ModifyCloudNativeAPIGatewayRouteRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayRouteRateLimitResponse>;
  /** 修改云原生网关密钥状态 {@link ModifyCloudNativeAPIGatewaySecretKeyStatusRequest} {@link ModifyCloudNativeAPIGatewaySecretKeyStatusResponse} */
  ModifyCloudNativeAPIGatewaySecretKeyStatus(data: ModifyCloudNativeAPIGatewaySecretKeyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewaySecretKeyStatusResponse>;
  /** 修改云原生网关服务 {@link ModifyCloudNativeAPIGatewayServiceRequest} {@link ModifyCloudNativeAPIGatewayServiceResponse} */
  ModifyCloudNativeAPIGatewayService(data: ModifyCloudNativeAPIGatewayServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayServiceResponse>;
  /** 修改云原生网关限流插件(服务) {@link ModifyCloudNativeAPIGatewayServiceRateLimitRequest} {@link ModifyCloudNativeAPIGatewayServiceRateLimitResponse} */
  ModifyCloudNativeAPIGatewayServiceRateLimit(data: ModifyCloudNativeAPIGatewayServiceRateLimitRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayServiceRateLimitResponse>;
  /** 批量修改配置文件组 {@link ModifyConfigFileGroupRequest} {@link ModifyConfigFileGroupResponse} */
  ModifyConfigFileGroup(data: ModifyConfigFileGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyConfigFileGroupResponse>;
  /** 修改配置文件 {@link ModifyConfigFilesRequest} {@link ModifyConfigFilesResponse} */
  ModifyConfigFiles(data: ModifyConfigFilesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyConfigFilesResponse>;
  /** 修改云原生API网关实例Konga网络配置 {@link ModifyConsoleNetworkRequest} {@link ModifyConsoleNetworkResponse} */
  ModifyConsoleNetwork(data: ModifyConsoleNetworkRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyConsoleNetworkResponse>;
  /** 修改服务别名 {@link ModifyGovernanceAliasRequest} {@link ModifyGovernanceAliasResponse} */
  ModifyGovernanceAlias(data: ModifyGovernanceAliasRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernanceAliasResponse>;
  /** 修改服务实例 {@link ModifyGovernanceInstancesRequest} {@link ModifyGovernanceInstancesResponse} */
  ModifyGovernanceInstances(data: ModifyGovernanceInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernanceInstancesResponse>;
  /** 修改泳道组 {@link ModifyGovernanceLaneGroupsRequest} {@link ModifyGovernanceLaneGroupsResponse} */
  ModifyGovernanceLaneGroups(data: ModifyGovernanceLaneGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernanceLaneGroupsResponse>;
  /** 修改命名空间 {@link ModifyGovernanceNamespacesRequest} {@link ModifyGovernanceNamespacesResponse} */
  ModifyGovernanceNamespaces(data: ModifyGovernanceNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernanceNamespacesResponse>;
  /** 修改服务 {@link ModifyGovernanceServicesRequest} {@link ModifyGovernanceServicesResponse} */
  ModifyGovernanceServices(data: ModifyGovernanceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernanceServicesResponse>;
  /** 修改云原生API网关实例分组基础信息 {@link ModifyNativeGatewayServerGroupRequest} {@link ModifyNativeGatewayServerGroupResponse} */
  ModifyNativeGatewayServerGroup(data: ModifyNativeGatewayServerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNativeGatewayServerGroupResponse>;
  /** 修改网关服务来源 {@link ModifyNativeGatewayServiceSourceRequest} {@link ModifyNativeGatewayServiceSourceResponse} */
  ModifyNativeGatewayServiceSource(data: ModifyNativeGatewayServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNativeGatewayServiceSourceResponse>;
  /** 修改云原生API网关实例Kong访问策略 {@link ModifyNetworkAccessStrategyRequest} {@link ModifyNetworkAccessStrategyResponse} */
  ModifyNetworkAccessStrategy(data: ModifyNetworkAccessStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNetworkAccessStrategyResponse>;
  /** 修改云原生API网关实例网络基本信息 {@link ModifyNetworkBasicInfoRequest} {@link ModifyNetworkBasicInfoResponse} */
  ModifyNetworkBasicInfo(data: ModifyNetworkBasicInfoRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNetworkBasicInfoResponse>;
  /** 修改云原生网关上游实例节点健康状态 {@link ModifyUpstreamNodeStatusRequest} {@link ModifyUpstreamNodeStatusResponse} */
  ModifyUpstreamNodeStatus(data: ModifyUpstreamNodeStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUpstreamNodeStatusResponse>;
  /** 开启 WAF 防护 {@link OpenWafProtectionRequest} {@link OpenWafProtectionResponse} */
  OpenWafProtection(data: OpenWafProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<OpenWafProtectionResponse>;
  /** 发布配置文件 {@link PublishConfigFilesRequest} {@link PublishConfigFilesResponse} */
  PublishConfigFiles(data: PublishConfigFilesRequest, config?: AxiosRequestConfig): AxiosPromise<PublishConfigFilesResponse>;
  /** 云原生网关移除消费者组授权 {@link RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest} {@link RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse} */
  RemoveCloudNativeAPIGatewayConsumerGroupAuth(data: RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse>;
  /** 云原生网关消费者组中移除消费者 {@link RemoveCloudNativeAPIGatewayConsumerInGroupRequest} {@link RemoveCloudNativeAPIGatewayConsumerInGroupResponse} */
  RemoveCloudNativeAPIGatewayConsumerInGroup(data: RemoveCloudNativeAPIGatewayConsumerInGroupRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayConsumerInGroupResponse>;
  /** 重启微服务引擎实例 {@link RestartSREInstanceRequest} {@link RestartSREInstanceResponse} */
  RestartSREInstance(data: RestartSREInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<RestartSREInstanceResponse>;
  /** 回滚配置发布 {@link RollbackConfigFileReleasesRequest} {@link RollbackConfigFileReleasesResponse} */
  RollbackConfigFileReleases(data: RollbackConfigFileReleasesRequest, config?: AxiosRequestConfig): AxiosPromise<RollbackConfigFileReleasesResponse>;
  /** 弹性伸缩策略批量解绑网关分组 {@link UnbindAutoScalerResourceStrategyFromGroupsRequest} {@link UnbindAutoScalerResourceStrategyFromGroupsResponse} */
  UnbindAutoScalerResourceStrategyFromGroups(data: UnbindAutoScalerResourceStrategyFromGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindAutoScalerResourceStrategyFromGroupsResponse>;
  /** 修改云原生网关证书信息 {@link UpdateCloudNativeAPIGatewayCertificateInfoRequest} {@link UpdateCloudNativeAPIGatewayCertificateInfoResponse} */
  UpdateCloudNativeAPIGatewayCertificateInfo(data: UpdateCloudNativeAPIGatewayCertificateInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCloudNativeAPIGatewayCertificateInfoResponse>;
  /** 修改云原生API网关实例的节点规格 {@link UpdateCloudNativeAPIGatewaySpecRequest} {@link UpdateCloudNativeAPIGatewaySpecResponse} */
  UpdateCloudNativeAPIGatewaySpec(data: UpdateCloudNativeAPIGatewaySpecRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCloudNativeAPIGatewaySpecResponse>;
  /** 修改引擎公网访问配置 {@link UpdateEngineInternetAccessRequest} {@link UpdateEngineInternetAccessResponse} */
  UpdateEngineInternetAccess(data: UpdateEngineInternetAccessRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateEngineInternetAccessResponse>;
  /** 更新网关服务健康检查配置 {@link UpdateUpstreamHealthCheckConfigRequest} {@link UpdateUpstreamHealthCheckConfigResponse} */
  UpdateUpstreamHealthCheckConfig(data: UpdateUpstreamHealthCheckConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateUpstreamHealthCheckConfigResponse>;
  /** 更新网关上游实例列表 {@link UpdateUpstreamTargetsRequest} {@link UpdateUpstreamTargetsResponse} */
  UpdateUpstreamTargets(data: UpdateUpstreamTargetsRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateUpstreamTargetsResponse>;
}

export declare type Versions = ["2020-12-07"];

export default Tse;
