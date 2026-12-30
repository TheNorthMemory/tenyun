/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** AI 网关 ACL 授权主体（Consumer / ConsumerGroup 共用结构），用于响应中回显 Id + Name，减少前端多次查询调用 */
declare interface AIGWACLSubject {
  /** 鉴权主体ID */
  Id?: string;
  /** 鉴权主体名称 */
  Name?: string;
}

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

/** 版本变更的兼容变更，破坏变更数 */
declare interface AIGWChangeSummary {
  /** 破坏性变更数 */
  Breaking?: number;
  /** 兼容性变更数 */
  Compatible?: number;
}

/** 通用返回结果 */
declare interface AIGWCommonResult {
  /** 是否成功 */
  Success?: boolean;
}

/** AI 网关消费者组配额配置参考，仅为建议，不阻止保存。 */
declare interface AIGWConsumerGroupAIQuotaAllocationResult {
  /** 下级分支有效组织配额及本组全部直属成员的已启用配额配置合计。自定义和同步组织均不按 IsPrimary 筛选；按各分支第一层有效预算边界累计，中间节点无有效配额时继续向下展开，同一资源规则只计一次。不包含本组自身规则，不是实际用量。 */
  AllocatedQuota?: number;
  /** 建议可配置总限额。自定义和同步组织均按全部父路径寻找同类型、同周期的最近有效配额祖先，扣除各祖先其他分支和直属成员的有效分配后，取各路径建议值的最小值。排除当前子树原占用，仍能从其他分支到达的共享资源继续计入并去重。所有父路径均无有效祖先配额时省略，表示无上级限额约束；0 表示建议空间耗尽。不是可追加量，不作为保存校验。 */
  SuggestedQuotaLimit?: number;
}

/** AI 网关消费者组关联配额列表及完整关系范围的告警统计。 */
declare interface AIGWConsumerGroupAIQuotaListResult {
  /** 筛选后、分页前的规则总数。 */
  TotalCount?: number;
  /** 分页配额明细，空结果为 []。 */
  DataList?: AIGWQuotaRelationListItem[];
  /** 关系范围及 QuotaType / PeriodUnit 筛选后的告警统计，不受 AlarmLevels 或分页影响。 */
  AlarmStatistics?: AIGWQuotaAlarmStatistics;
  /** 当前组织目录版本的不透明摘要，仅用于诊断，不是保存参数或并发锁。 */
  OrganizationRevision?: string;
}

/** AI 网关中消费者组简要信息 */
declare interface AIGWConsumerGroupBrief {
  /** 消费者组名称 */
  Name?: string;
  /** 消费者组Id */
  ConsumerGroupId?: string;
  /** 消费者组（组织节点）的当前展示路径，可选。TokenUsageList 在网关版本不低于 3.9.8 时，从 Kong CP 当前目录补齐，用于展示当前直接所属组的位置；多父节点使用确定性路径。更早版本、无可用路径或未补齐此元数据的接口可省略；前端缺省时回退 Name。 */
  ConsumerGroupPath?: string | null;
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

/** 新建MCP路由结果 */
declare interface AIGWCreateMCPRouteResult {
  /** 路由ID */
  RouteId?: string;
  /** 结果 */
  Success?: boolean;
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

/** 数据库映射配置 */
declare interface AIGWDBMappingConfig {
  /** 映射模式枚举值：table： 表级database： 库级 */
  Mode?: string;
  /** 数据库服务来源 ID */
  SourceId?: string;
  /** 绑定的库名 */
  Database?: string;
  /** 来源显示名 */
  SourceName?: string;
}

/** ES的配置 */
declare interface AIGWESConfig {
  /** ip地址 */
  Host: string;
  /** 端口 */
  Port: number;
  /** ES用户名 */
  Username: string;
  /** ES密码 */
  Password: string;
  /** ES推理模型Id */
  ModelId: string;
  /** ES 配置ID */
  ESConfigId?: string;
  /** ES 配置名称 */
  ESConfigName?: string;
}

/** 精确缓存配置 */
declare interface AIGWExactCacheConfig {
  /** 开启精确缓存 */
  Enable?: boolean;
  /** 缓存超时时间 */
  TTL?: number;
  /** 缓存策略 */
  CacheKeyStrategy?: string;
  /** 缓存维度枚举值：OnlyMessage： 仅消息MessageWithTool： 消息和工具 */
  CacheKeyDimension?: string;
  /** 最大对话深度 */
  MaxChainDepth?: number;
  /** redis配置 */
  RedisConfig?: AIGWRedisConfig;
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

/** AI 网关 MCP Server 网关验签配置 */
declare interface AIGWGatewayVerifyConfig {
  /** 是否开启网关验签 */
  Enable?: boolean;
  /** 网关验签类型枚举值：OAuth： OAuth2 */
  VerifyType?: string;
  /** OAuth2验签配置 */
  OAuthConfig?: AIGWGatewayVerifyOAuthConfig;
}

/** AI 网关 MCP Server OAuth2 验签配置 */
declare interface AIGWGatewayVerifyOAuthConfig {
  /** 令牌校验方式枚举值：JWTJWKS： JWTJWKSIntrospection： Introspection切换方式后另一方式专属字段不生效 */
  VerifyMethod: string;
  /** 令牌签发者，校验 iss；VerifyMethod=JWTJWKS 时必填 */
  Issuer?: string;
  /** JWKS 地址入参限制：VerifyMethod=JWTJWKS 时必填 */
  JwksUri?: string;
  /** 校验 aud */
  Audience?: string;
  /** JWKS 缓存秒数，默认 3600，必须大于 0默认值：3600 */
  JwksCacheTtl?: number;
  /** 令牌内省端点入参限制：VerifyMethod=Introspection 时必填 */
  IntrospectionEndpoint?: string;
  /** 调用内省端点的 Client ID入参限制：VerifyMethod=Introspection 时必填 */
  IntrospectionClientId?: string;
  /** 调用内省端点的 Client Secret入参限制：VerifyMethod=Introspection 时必填加密落库，查询时无论 Enable 状态均脱敏 */
  IntrospectionClientSecret?: string;
  /** 内省结果缓存秒数默认值：600 表示不缓存 */
  IntrospectionCacheTtl?: number;
  /** 逗号分隔的 scope 白名单；令牌需命中其一，否则 401 */
  ScopeWhitelist?: string;
  /** 读取调用方令牌的 Header 名默认值：Authorization */
  TokenHeader?: string;
}

/** MCP Tool分组的Tool信息 */
declare interface AIGWGroupToolItem {
  /** MCP Tool所属的MCP Server的ID */
  ServerId: string;
  /** MCP Tool的ID */
  ToolId: string;
  /** MCP Tool在分组内的名称 */
  AliasName?: string;
  /** MCP Tool在分组里的添加时间参数格式：YYYY-MM-DD HH:mm:ss */
  CreateTime?: string;
  /** MCP Tool的描述 */
  Description?: string;
  /** MCP Tool所属的MCP Server的名称 */
  ServerName?: string;
  /** MCP Tool的状态枚举值：Enable： 启用Disable： 禁用 */
  Status?: string;
  /** MCP Tool的名称 */
  ToolName?: string;
}

/** MCP路由 Header规则对象 */
declare interface AIGWHeaderRule {
  /** Header的Key */
  Key: string;
  /** Header匹配规则枚举值：Exact： 精确Prefix： 前缀Regex： 正则 */
  MatchType: string;
  /** Header匹配的值 */
  Value: string;
}

/** 用于定义kong插件自定义健康检查的配置 */
declare interface AIGWHealthCheckSetting {
  /** 健康检查类型枚举值：MCP： 标准mcpHTTP： http */
  HealthCheckType: string;
  /** 检查间隔 */
  HealthCheckIntervalSecond: number;
  /** 检查超时时间 */
  HealthCheckTimeout: number;
  /** 检查失败阈值 */
  HealthCheckFailThreshold: number;
  /** 检查恢复阈值 */
  HealthCheckRecoverThreshold: number;
  /** 检查路径 */
  HealthCheckPath?: string;
  /** 检查方法 */
  HealthCheckMethod?: string;
  /** 健康检查自定义范围状态码，每项格式 ^\d{3}-\d{3}$；200 ≤ start ≤ end ≤ 599；最多 10 个 */
  HealthyHttpStatusRanges?: string[];
  /** 健康检查自定义状态码数组，200 ≤ code ≤ 599；最多 20 个； */
  HealthyHttpStatuses?: number[];
  /** 状态码模式枚举值：default： 内置默认判定（2xx），不接受非空集合custom： 自定义集合，集合为空表示全部不命中。不传=沿用存量 */
  HealthyStatusMode?: string;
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

/** JWT 认证插件配置 */
declare interface AIGWJWTAuthPluginConfig {
  /** 签名的header名称列表 */
  HeaderNames?: string[];
  /** 签名的cookie名称列表 */
  CookieNames?: string[];
  /** 签名的URL参数名称列表 */
  URIParamNames?: string[];
  /** 消费者标识 */
  KeyClaimName?: string;
  /** 标准消费者校验枚举值：exp： expnbf： nbf */
  ClaimsToVerify?: string[];
  /** 最大有效期 */
  MaximumExpiration?: number;
  /** 是否Base64编码 */
  SecretIsBase64?: boolean;
  /** CORS预检验证 */
  RunOnPreFlight?: boolean;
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

/** 模型API 缓存配置 */
declare interface AIGWLLMCacheConfig {
  /** 网关实例ID */
  GatewayId?: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
  ResourceType?: string;
  /** 资源ID */
  ResourceId?: string;
  /** 资源名称 */
  ResourceName?: string;
  /** 是否启用 */
  Enable?: boolean;
  /** 精确缓存配置 */
  ExactCache?: AIGWExactCacheConfig;
  /** 语义缓存配置 */
  SemanticCache?: AIGWSemanticCacheConfig;
  /** 开启缓存隔离 */
  EnableCacheIsolation?: boolean;
  /** 缓存隔离维度 */
  CacheIsolationDimension?: string;
  /** 仅缓存成功请求 */
  CacheOnlySuccess?: boolean;
  /** 缓存header标识 */
  CacheHeaderIndicator?: boolean;
  /** 缓存类型列表 */
  CacheTypes?: string[];
  /** 创建时间参数格式：yyyy-MM-dd HH-mm-ss */
  CreateTime?: string;
  /** 修改时间参数格式：yyyy-MM-dd HH-mm-ss */
  ModifyTime?: string;
}

/** 分页返回缓存测试配置 */
declare interface AIGWLLMCacheConfigList {
  /** 数据列表 */
  DataList?: AIGWLLMCacheConfig[];
  /** 总数 */
  TotalCount?: number;
}

/** 缓存配置信息汇总 */
declare interface AIGWLLMCacheConfigStatistics {
  /** 启用的总数 */
  EnabledCount?: number;
  /** 精确缓存数量 */
  ExactCacheCount?: number;
  /** 语义缓存数量 */
  SemanticCacheCount?: number;
  /** 缓存配置总数 */
  TotalCount?: number;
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

/** IP 黑白名单配置。 */
declare interface AIGWLLMIPRestrictionResult {
  /** 是否开启 */
  Enable?: boolean;
  /** 限制类型枚举值：whiteList： 白名单blackList： 黑名单 */
  RestrictionType?: string;
  /** IP 或 CIDR 列表，每项须为合法 IP/CIDR（支持 IPv4/IPv6） */
  AddressList?: string[];
}

/** 已启用且当前网关版本支持的多模态模型计费目录。 */
declare interface AIGWLLMModelBillingCatalog {
  /** 目录稳定ID，新ID为32位无连字符UUID，客户端使用返回值。 */
  CatalogId?: string;
  /** 目录版本，保存单价时原样提交。 */
  CatalogVersion?: number;
  /** 供应商type标识。 */
  Provider?: string;
  /** 模型ID。 */
  ModelName?: string;
  /** 目录模型展示名。 */
  DisplayName?: string;
  /** 非Chat场景：Embedding / Rerank / Video / ASR / TTS / Image。 */
  SceneType?: string;
  /** 可选计价单位数组，非空且不重复，仅包含同量纲已适配单位；创建单价选择一个PriceUnit提交。 */
  PriceUnits?: string[];
  /** 操作展示信息，不参与计费选择。 */
  SupportedOperations?: string[];
  /** 固定计费项定义，不返回Unit、Metric或Conditions。 */
  PriceItemDefinitions?: AIGWLLMModelBillingItemDefinition[];
  /** 最低网关版本，本期多模态计价至少为3.9.9。 */
  MinGatewayVersion?: string;
  /** 目录是否可用，当前只返回可用项。 */
  Available?: boolean;
  /** 不可用原因；当前会过滤不可用目录，此字段通常省略。 */
  UnavailableReason?: string;
}

/** 多模态模型计费目录查询结果。 */
declare interface AIGWLLMModelBillingCatalogsResult {
  /** 分页后的可用目录列表。 */
  Items?: AIGWLLMModelBillingCatalog[];
  /** 分页前目录总数。 */
  TotalCount?: number;
}

/** 模型支持的固定计费项定义。 */
declare interface AIGWLLMModelBillingItemDefinition {
  /** 固定计费项编码。 */
  ItemCode?: string;
  /** 计费项或固定档位的展示说明。 */
  DisplayName?: string;
}

/** AI网关模型单价 */
declare interface AIGWLLMModelPrice {
  /** 模型单价UUID */
  ModelPriceId?: string;
  /** 模型供应商名称 */
  ProviderName?: string;
  /** 自定义模型供应商名称 */
  CustomProviderName?: string;
  /** 绑定的自定义供应商 ID。未绑定时不返回。 */
  CustomProviderId?: string;
  /** 模型名称 */
  ModelName?: string;
  /** 模型单价货币单位枚举值：CNY： 人民币当前仅支持CNY */
  Currency?: string;
  /** 模型输入单价 */
  InputPrice?: string;
  /** 模型输出单价 */
  OutputPrice?: string;
  /** 计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。 */
  PriceUnit?: string;
  /** 单价类型支持 Fixed、Tiered、TimeBased，多模态计价为 Fixed。 */
  PriceType?: string;
  /** 模型命中缓存输入单价 */
  CachedInputPrice?: string;
  /** 模型单价配置创建时间 */
  CreateTime?: string;
  /** 模型单价配置更新时间 */
  UpdateTime?: string;
  /** 模型阶梯价配置 */
  Tiers?: AIGWLLMModelPriceTier[];
  /** 官方当前价格状态 */
  OfficialPriceStatus?: AIGWOfficialModelPriceItem;
  /** 额外参数 */
  ExtParams?: KeyValue[];
  /** 模型供应商 */
  Provider?: string;
  /** 分时段计费单价配置 */
  TimePeriods?: AIGWModelPriceTimePeriodItem[];
  /** 分时段计价未命中任何时段时使用的默认价格 */
  DefaultPrice?: AIGWModelPriceDefaultPrice;
  /** 模型计价场景为 Chat、Embedding、Rerank、Video、ASR、TTS 或 Image。 */
  SceneType?: string;
  /** 模型单价绑定的计费目录 ID。 */
  CatalogId?: string;
  /** 模型单价绑定的计费目录版本。 */
  CatalogVersion?: number;
  /** 已配置的计费项及单价，所有计费项共用 PriceUnit。 */
  PriceItems?: AIGWLLMModelPriceBillingItem[];
  /** 供应商 ID，优先返回绑定的自定义供应商 ID，否则返回目录 ID（查不到时省略）。 */
  ProviderId?: string;
}

/** 模型单价固定计费项，共用顶层PriceUnit。 */
declare interface AIGWLLMModelPriceBillingItem {
  /** 目录返回的固定计费项编码，不支持自定义条件表达式。 */
  ItemCode: string;
  /** 非负十进制人民币单价字符串，最多8位整数和8位小数，允许零价，不支持科学计数法。 */
  Price: string;
}

/** AI网关创建模型服务单价响应结果 */
declare interface AIGWLLMModelPriceCreationResult {
  /** 创建模型单价配置是否成功枚举值：true： 创建成功false： 创建失败 */
  Success?: boolean;
  /** 模型单价Id */
  ModelPriceId?: string;
}

/** AI网关查询模型单价列表响应结果 */
declare interface AIGWLLMModelPriceListResult {
  /** 模型单价配置列表 */
  DataList?: AIGWLLMModelPrice[];
  /** 当前筛选条件下分页前的供应商列表，按供应商类型升序。 */
  ProviderList?: AIGWLLMModelPriceProvider[];
  /** 记录总数 */
  TotalCount?: number;
}

/** 模型单价供应商出参 */
declare interface AIGWLLMModelPriceProvider {
  /** 供应商类型标识，如 openai。 */
  Provider?: string;
  /** 供应商名称 */
  ProviderName?: string;
}

/** AI网关模型阶梯价 */
declare interface AIGWLLMModelPriceTier {
  /** 阶梯价阶梯索引取值范围：[1, 5] */
  TierIndex: number;
  /** 最小输入Token数 */
  MinPromptTokens: number;
  /** 模型输入单价 */
  InputPrice: string;
  /** 模型输出单价 */
  OutputPrice: string;
  /** 最大输入Token数 */
  MaxPromptTokens?: number;
  /** 缓存命中模型输入单价 */
  CachedInputPrice?: string;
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

/** 有序参数改写动作 */
declare interface AIGWLLMParamRewriteAction {
  /** 动作。取值：add：仅当目标不存在时写入set：覆盖已有值，不存在则创建remove：删除rename：重命名与旧接口相同。旧结构的 rename 仅响应 Body 支持，新路径写在 Value。有序规则的 rename 新路径写在 NewKey，不要传 Type 和 Value。 */
  Operate?: string;
  /** 参数路径。最大 128 字符。未转义的点号表示分层，反斜杠加点表示键名里的点。不支持数组下标。旧结构中，请求 Body 最多 1 个未转义点号，响应 Body 最多 2 个。有序规则的路径最多 5 段。查询参数不能分层，只允许字母、数字、下划线和中划线。 */
  Key?: string;
  /** 参数类型。取值：string：字符串number：数字boolean：布尔json：对象或数组unset：仅 Legacy 为 true 的兼容动作使用add 和 set 必填。remove 和 rename 不要传。查询参数只允许 string。 */
  Type?: string;
  /** 参数值。按 JSON 书写，长度不超过 4096 字节。字符串、数字、布尔、对象或数组直接写 JSON 值。等于和不等于时必填；存在、不存在和删除时不要传。旧结构重命名时，该字段是新的参数路径字符串。有序规则重命名使用 NewKey，不要传本字段。 */
  Value?: string;
  /** 重命名后的参数路径。最大 128 字符。仅动作为 rename 时必填，不能与原路径相同，也不能互为父子路径。其他动作不要传。 */
  NewKey?: string;
  /** 是否来自旧结构。true 表示该配置或动作由旧结构转换而来，类型为 unset，可以按旧结构写回。不改变 add 和 set 的执行方式。false 表示调用方直接提交的有序规则。 */
  Legacy?: boolean;
}

/** 参数改写匹配条件 */
declare interface AIGWLLMParamRewriteCondition {
  /** 位置。规则取值：- req-body：请求 Body- req-query：请求 Query- resp-body：响应 Body条件还可以取 req-header、resp-header。请求阶段只能使用请求侧位置，响应阶段只能使用响应侧位置。Header 键名不区分大小写。 */
  Location?: string;
  /** 参数路径。最大 128 字符。未转义的点号表示分层，反斜杠加点表示键名里的点。不支持数组下标。旧结构中，请求 Body 最多 1 个未转义点号，响应 Body 最多 2 个。有序规则的路径最多 5 段。查询参数不能分层，只允许字母、数字、下划线和中划线。 */
  Key?: string;
  /** 比较方式。取值：- eq：等于- ne：不等于- exists：字段存在- absent：字段不存在等于和不等于需要 Value。存在和不存在不要传 Value。 */
  Operator?: string;
  /** 条件值类型。取值：string、number、boolean、json。等于和不等于未传时按 string 处理。 */
  ValueType?: string;
  /** 参数值。按 JSON 书写，长度不超过 4096 字节。字符串、数字、布尔、对象或数组直接写 JSON 值。等于和不等于时必填；存在、不存在和删除时不要传。旧结构重命名时，该字段是新的参数路径字符串。有序规则重命名使用 NewKey，不要传本字段。 */
  Value?: string;
}

/** 有序参数改写配置 */
declare interface AIGWLLMParamRewriteConfigV2 {
  /** 规则格式。取值：v2。 */
  Schema?: string;
  /** 是否启用参数改写。true 表示启用，false 表示停用。停用后已保存的规则不生效。 */
  Enabled?: boolean;
  /** 是否来自旧结构。true 表示该配置或动作由旧结构转换而来，类型为 unset，可以按旧结构写回。不改变 add 和 set 的执行方式。false 表示调用方直接提交的有序规则。 */
  Legacy?: boolean;
  /** 请求阶段规则列表。最多 32 条。规则位置只允许 req-body 或 req-query。 */
  RequestRules?: AIGWLLMParamRewriteRuleV2[];
  /** 响应阶段规则列表。最多 32 条。规则位置只允许 resp-body。非空数组按元素改写，空数组保持为空数组，空对象可以写入子字段。 */
  ResponseRules?: AIGWLLMParamRewriteRuleV2[];
}

/** 有序参数改写规则 */
declare interface AIGWLLMParamRewriteRuleV2 {
  /** 规则 ID。 */
  Id?: string;
  /** 位置。规则取值：- req-body：请求 Body- req-query：请求 Query- resp-body：响应 Body条件还可以取 req-header、resp-header。请求阶段只能使用请求侧位置，响应阶段只能使用响应侧位置。Header 键名不区分大小写。 */
  Location?: string;
  /** 匹配条件列表。最多 5 条，全部满足才执行。条件按改写前的原始内容判断。 */
  Conditions?: AIGWLLMParamRewriteCondition[];
  /** 动作列表。按数组顺序执行，后一条可以看到前一条的写入结果。 */
  Actions?: AIGWLLMParamRewriteAction[];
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

/** AI网关成本报表列表维度信息 */
declare interface AIGWLLMResourceDimension {
  /** 维度Key */
  Key?: string;
  /** 维度值 */
  Values?: string[];
}

/** 单个消费者 Token 用量查询结果 */
declare interface AIGWLLMTokenUsageItem {
  /** 消费者Id */
  ConsumerId?: string;
  /** 消费者名称 */
  ConsumerName?: string;
  /** 消费者当前直接所属组列表。网关版本不低于 3.9.8 时，从 Kong CP 当前目录补齐全部直接所属组的 ID、名称和 ConsumerGroupPath，不按 IsPrimary 筛选；无所属组为 []。更早版本保留原消费者组信息且省略路径。 */
  ConsumerGroups?: AIGWConsumerGroupBrief[];
  /** 模型服务Id */
  ModelServiceId?: string;
  /** 模型服务名称 */
  ModelServiceName?: string;
  /** 输入Token数（包含缓存命中Token数） */
  InputTokens?: number;
  /** 命中缓存输入Token数 */
  CacheReadInputTokens?: number;
  /** 输出Token数 */
  OutputTokens?: number;
  /** 消耗总Token数 */
  TotalTokens?: number;
  /** 请求总数 */
  RequestCount?: number;
  /** 花费成本 */
  Cost?: string;
  /** 成本货币单位枚举值：CNY： 人民币当前仅支持CNY */
  Currency?: string;
  /** 按 Dimension 聚合的维度键值；未指定 Dimension 时不返回此字段。Key 顺序：SecretKey：SecretKeyId、SecretKeyNameModel：ModelNameModelAPI：ModelAPIId、ModelAPINameModelService：ModelServiceId、ModelServiceNameConsumer：ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName、ConsumerGroupPathConsumerGroup 组行：ConsumerGroupId、ConsumerGroupName、MemberCount、ConsumerGroupPath3.9.8 起，消费者行的 ConsumerGroupId、ConsumerGroupName、ConsumerGroupPath 数组按同一下标对应，表示当前全部直接所属组，不按 IsPrimary 筛选；无所属组为 []。组行的 MemberCount 是当前节点及下属存在且未软删消费者的去重人数，不是历史活跃人数；人数已知为零时为 ["0"]，未知为 []。路径来自 Kong CP 当前目录，多父节点使用确定性展示路径；元数据缺失时名称回退 ID，路径为 []。更早版本保留原字段，省略 ConsumerGroupPath。User 维度通过 UserId 返回终端用户 ID。 */
  DimensionList?: AIGWLLMResourceDimension[] | null;
  /** 终端用户 ID，未识别时返回 Unknown。 */
  UserId?: string;
}

/** Token用量统计结果 */
declare interface AIGWLLMTokenUsageListResult {
  /** 网关版本不低于 3.9.8 且 Dimension=ConsumerGroup 时，未指定节点筛选则列出 Kong CP 当前目录的全部真实节点，包含同步、自定义、禁用及保留中的软删节点，排除合成展示节点。按当前名称、节点 UUID 升序，先分页节点再查询历史指标；无调用节点仍返回，Token 与请求数补零。节点指标包含历史下属，同一请求可计入多个组行，不能逐行相加作为网关总量。 */
  DataList?: AIGWLLMTokenUsageItem[];
  /** 筛选后的结果总数。新版 ConsumerGroup 查询为候选节点总数，包含无调用节点，不受 Limit / Offset 影响。 */
  TotalCount?: number;
  /** 组织归属是否不完整。网关版本不低于 3.9.8，使用 ConsumerGroup 维度或 ConsumerGroupId / ConsumerGroupName 筛选时返回，其余请求省略。true 表示时间及业务筛选范围内存在组归属未知的日志；检查不受组筛选条件遮蔽，空结果也执行检查。组范围统计仅计入可归因日志。 */
  OrgAttributionIncomplete?: boolean | null;
}

/** AI 网关token消耗统计汇总响应结果 */
declare interface AIGWLLMTokenUsageStatisticsResult {
  /** 查询时间范围内请求总数 */
  TotalRequestCount?: number;
  /** 查询时间范围内总输入Token数（包含命中缓存的Token数） */
  TotalInputTokens?: number;
  /** 查询时间范围内总输出Token数 */
  TotalOutputTokens?: number;
  /** 查询时间范围内总命中缓存输入Token数 */
  TotalCachedReadInputTokens?: number;
  /** 查询时间范围内总成本 */
  TotalCost?: string;
  /** 成本货币单位 */
  Currency?: string;
  /** 未传 Dimension 时返回原消费者排行；传入 Dimension 时为 []。ConsumerGroup 汇总不逐组拆分。 */
  TopConsumers?: AIGWTopConsumersItem[];
  /** 查询时间范围内原始 total_tokens 累计 */
  TotalTokens?: number;
  /** 组织归属是否不完整。网关版本不低于 3.9.8，使用 ConsumerGroup 维度或 ConsumerGroupId / ConsumerGroupName 筛选时返回，其余请求省略。true 表示时间及业务筛选范围内存在组归属未知的日志；检查不受组筛选条件遮蔽，空结果也执行检查。组范围统计仅计入可归因日志。 */
  OrgAttributionIncomplete?: boolean | null;
}

/** 延迟优先路由配置 */
declare interface AIGWLatencyPriorityConfig {
  /** 路由规则列表 */
  Rules: AIGWLatencyPriorityRouteRule[];
  /** 延迟指标枚举值：LLMLatency： LLM 延迟NetworkLatency： 网络延迟 */
  LatencyMetric: string;
  /** 路由策略枚举值：FastMode： 快速模式BalanceMode： 均衡模式 */
  RouteMode?: string;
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

/** 模型访问组详情 */
declare interface AIGWMAGDetail {
  /** MAG 基础信息 */
  MagInfo?: AIGWMAGInfo;
  /** 引用该 MAG 的消费者组 ID 列表 */
  ReferencedByConsumerGroups?: string[];
}

/** 模型访问组信息 */
declare interface AIGWMAGInfo {
  /** MAG ID */
  MagId?: string;
  /** MAG名字 */
  Name?: string;
  /** MAG描述 */
  Description?: string;
  /** 模型列表 */
  ModelNames?: string[];
  /** 包含的模型数量 */
  ModelCount?: number;
  /** 被引用的授权记录数 */
  ReferencedByCount?: number;
  /** 创建时间 */
  CreatedAt?: string;
  /** 修改时间 */
  UpdatedAt?: string;
  /** 模型 + 供应商明细 */
  AllowedModels?: AIGWAllowedModel[];
}

/** 模型访问组列表 */
declare interface AIGWMAGList {
  /** 总数 */
  TotalCount?: number;
  /** MAG列表 */
  MagList?: AIGWMAGInfo[];
}

/** MCP路由对象 */
declare interface AIGWMCPRoute {
  /** 创建时间 */
  CreateTime?: string;
  /** 路由表达式 */
  Expression?: string;
  /** Header匹配规则 */
  HeaderMatch?: AIGWHeaderRule[];
  /** 是否为默认路由枚举值：true： 是false： 否 */
  IsDefault?: boolean;
  /** http path */
  Methods?: string[];
  /** 路由名称 */
  Name?: string;
  /** 路由路径 */
  Path?: string;
  /** 路径匹配方式枚举值：Exact： 精确Prefix： 前缀Regex： 正则 */
  PathMatchType?: string;
  /** 优先级 */
  Priority?: number;
  /** 路由ID */
  RouteId?: string;
  /** 启用/禁用状态枚举值：Enabled： 启用Disabled： 禁用 */
  Status?: string;
  /** 是否开启保留原Host功能 */
  PreserveHost?: boolean;
  /** 路由描述 */
  Description?: string;
}

/** MCP路由规则的校验结果 */
declare interface AIGWMCPRouteCheckResult {
  /** 冲突路由ID */
  ConflictRouteId?: string;
  /** 是否冲突枚举值：true： 冲突false： 未冲突 */
  IsConflict?: boolean;
  /** 冲突原因 */
  Reason?: string;
}

/** MCP 路由列表分页查询结果 */
declare interface AIGWMCPRouteListResult {
  /** 路由列表 */
  DataList?: AIGWMCPRoute[];
  /** 总数 */
  TotalCount?: number;
}

/** MCP Server详情 */
declare interface AIGWMCPServer {
  /** MCP Server ID */
  ServerId: string;
  /** MCP Server名称 */
  Name: string;
  /** MCP Server类型，取值：MCP/Rest2MCP */
  ServerType: string;
  /** 协议类型，取值: StreamableHttp */
  Transport: string;
  /** 后端类型枚举值：MCPRegistry： mcp 注册中心Registry： 普通注册中心HostIP： 域名或ipVirtualMCPServer： 虚拟MCPServerDNS： 私有域名Kubernetes： Kubernetes服务 */
  UpstreamType: string;
  /** 展示名字 */
  DisplayName?: string;
  /** MCP提供给客户端的Endpoint */
  MCPEndpoint?: string;
  /** 注册中心来源信息 */
  UpstreamInfo?: AIGWMCPUpstreamInfoDetail | null;
  /** 会话配置 */
  SessionConfig?: AIGWMCPSessionConfig | null;
  /** 超时时间，单位ms */
  Timeout?: number;
  /** 失败重试次数 */
  RetryCount?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 描述 */
  Description?: string;
  /** 运行状态枚举值：Online： 在线Offline： 离线Error： 错误 */
  Status?: string;
  /** 是否启用健康检查 */
  EnableHealthCheck?: boolean;
  /** 健康检查配置 */
  HealthCheck?: AIGWHealthCheckSetting | null;
  /** Tool分组内工具数量限制 */
  ToolCountLimit?: number;
  /** Tool分组内工具命名冲突策略枚举值：AutoPrefix： 自动前缀Reject： 拒绝 */
  ConflictStrategy?: string;
  /** MCP 市场发布状态枚举值：None： 未发布Published： 已发布 */
  MarketStatus?: string;
  /** 是否开启保留原Host功能 */
  PreserveHost?: boolean;
  /** 日志采集配置 */
  LogConfig?: AIGWLogConfig;
  /** 服务级参数重写规则 */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig;
  /** 网关验签配置 */
  GatewayVerifyConfig?: AIGWGatewayVerifyConfig;
  /** Rest2MCP类型的服务，响应格式枚举值：application/json： json格式text/event-stream： 流式传输 */
  ResponseContentType?: string;
  /** 数据库映射配置 */
  MappingConfig?: AIGWDBMappingConfig;
}

/** AI 网关 MCP Server ACL 配置详情 */
declare interface AIGWMCPServerACLResult {
  /** 黑白名单鉴权类型枚举值：None： 不鉴权Allow： 白名单Deny： 黑名单 */
  ACLType?: string;
  /** 关联的消费者ID列表 */
  ACLConsumers?: AIGWACLSubject[];
  /** 关联的消费者组ID列表 */
  ACLConsumerGroups?: AIGWACLSubject[];
  /** 认证类型枚举值：None： 无认证ApiKey： API Key认证 */
  AuthType?: string;
}

/** AI 网关 MCP Server 认证配置详情 */
declare interface AIGWMCPServerAuthResult {
  /** MCP服务认证类型枚举值：None： 无认证ApiKey： API Key认证 */
  AuthType?: string;
  /** JWT认证配置 */
  JWTAuthConfig?: AIGWJWTAuthPluginConfig;
  /** OAuth2认证配置 */
  OAuthAuthConfig?: AIGWOAuthAuthPluginConfig;
  /** OIDC认证配置 */
  OIDCAuthConfig?: AIGWOIDCAuthPluginConfig;
}

/** MCP Server 列表 */
declare interface AIGWMCPServerList {
  /** 总数 */
  TotalCount: number;
  /** mcp server 数据列表 */
  DataList?: AIGWMCPServer[] | null;
}

/** AI 网关 HTTP 转 MCP 参数改写配置 */
declare interface AIGWMCPServerParamRewriteConfig {
  /** 是否开启服务级参数重写 */
  Enable?: boolean;
  /** 服务级请求参数重写配置 */
  Request?: AIGWMCPServerRequestRewriteConfig;
}

/** AI 网关 MCP Server 参数改写规则 */
declare interface AIGWMCPServerParamRewriteRule {
  /** 操作方式 */
  Operate: string;
  /** 键 */
  Key: string;
  /** 值 */
  Value?: string;
}

/** AI 网关 HTTP 转 MCP 请求阶段参数改写配置 */
declare interface AIGWMCPServerRequestRewriteConfig {
  /** 头部重写规则 */
  Headers?: AIGWMCPServerParamRewriteRule[];
}

/** 云原生网关MCP会话配置 */
declare interface AIGWMCPSessionConfig {
  /** 会话存储类型枚举值：memory： 内存redis： redis */
  SessionStorage?: string;
  /** Redis配置 */
  RedisConfig?: AIGWRedisConfig;
}

/** AI 网关 Tool ACL 单条记录（DescribeMCPToolACLList 数组元素） */
declare interface AIGWMCPToolACLItem {
  /** MCP工具ID */
  ToolId?: string;
  /** MCP工具名称 */
  ToolName?: string;
  /** MCP工具鉴权类型枚举值：None： 继承server鉴权类型Allow： 白名单Deny： 黑名单 */
  ACLType?: string;
  /** 关联的消费者ID列表 */
  ACLConsumers?: AIGWACLSubject[];
  /** 关联的消费者组ID列表 */
  ACLConsumerGroups?: AIGWACLSubject[];
}

/** AI 网关 mcp server 下所有 tool 的 ACL 状态 */
declare interface AIGWMCPToolACLListResult {
  /** 黑白名单鉴权类型枚举值：None： 不鉴权Allow： 白名单Deny： 黑名单 */
  ACLType?: string;
  /** 数据列表 */
  DataList?: AIGWMCPToolACLItem[];
  /** 计数 */
  TotalCount?: number;
}

/** 数据库工具配置 */
declare interface AIGWMCPToolDBConfig {
  /** 参数化 SQL 模板 */
  SqlTemplate?: string;
  /** 执行器参数定义 */
  Params?: AIGWMCPToolDBParam[];
  /** 从模板反解出的库名 */
  Database?: string;
  /** 从模板反解出的表名 */
  Table?: string;
}

/** AI网关数据库 MCP 工具执行参数 */
declare interface AIGWMCPToolDBParam {
  /** 参数名 */
  Name?: string;
  /** 参数数据类型 */
  Type?: string;
  /** 参数槽位类型 */
  Slot?: string;
  /** 占位符顺序 */
  Ordinal?: number;
  /** limit 槽位的默认值 */
  Default?: number;
}

/** mcp tool版本信息 */
declare interface AIGWMCPToolVersion {
  /** 创建时间 */
  CreateTime?: string;
  /** 创建者 */
  Creator?: string;
  /** 是否生效 */
  IsActive?: boolean;
  /** 总参数 */
  TotalParam?: number;
  /** 版本号 */
  Version?: string;
}

/** 分页查询返回的mcp tool version列表 */
declare interface AIGWMCPToolVersionList {
  /** mcp. tool 版本详情 */
  MCPToolVersions?: AIGWMCPToolVersion[];
  /** 总数 */
  TotalCount?: number;
}

/** 云原生网关MCP后端信息,用于创建、修改请求 */
declare interface AIGWMCPUpstreamInfo {
  /** 注册中心来源ID */
  SourceId?: string;
  /** 命名空间 */
  Namespace?: string;
  /** MCP服务 id */
  MCPServerId?: string;
  /** 协议，UpstreamType是Registry 时必传httphttps */
  Protocol?: string;
  /** 域名或ip */
  Host?: string;
  /** 端口 */
  Port?: number;
  /** 服务 id */
  ServiceId?: string;
  /** 服务分组 */
  ServiceGroup?: string;
  /** mcp endpoint */
  MCPEndpoint?: string;
  /** message端点路径，SSE协议时配置 */
  MessageEndpoint?: string;
  /** TLS认证配置 */
  TLSConfig?: AIGWUpstreamTLSConfig;
}

/** 云原生网关MCP后端信息，用于展示 */
declare interface AIGWMCPUpstreamInfoDetail {
  /** 注册中心来源ID */
  SourceId?: string;
  /** 注册中心来源名称, 入参不传，用于返回 */
  SourceName?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 服务 id */
  MCPServerId?: string;
  /** 协议，UpstreamType是Registry 时必传httphttps */
  Protocol?: string;
  /** 域名或ip */
  Host?: string;
  /** 端口 */
  Port?: number;
  /** 服务 id */
  ServiceId?: string;
  /** 服务名字 */
  ServiceName?: string;
  /** 服务分组 */
  ServiceGroup?: string;
  /** mcp endpoint */
  MCPEndpoint?: string;
  /** SSE message路径 */
  MessageEndpoint?: string;
  /** TLS配置 */
  TLSConfig?: AIGWUpstreamTLSConfig;
}

/** AI网关入口按模型名称路由 */
declare interface AIGWModelNameRoute {
  /** 模型名称和别名列表；对象存在即启用 */
  ModelNames?: string[];
}

/** 分时段计价未命中任何时段时使用的默认价格。 */
declare interface AIGWModelPriceDefaultPrice {
  /** 模型输入单价 */
  InputPrice?: string;
  /** 模型缓存命中输入单价 */
  CachedInputPrice?: string;
  /** 模型输出单价 */
  OutputPrice?: string;
}

/** AI 网关模型分时计价时段 */
declare interface AIGWModelPriceTimePeriodItem {
  /** 时段序号，取值范围 1～10；在同一 TimePeriods 数组内必须从 1 连续编号。取值范围：[1, 10] */
  PeriodIndex: number;
  /** 计费时段展示名称，允许不同时段使用相同名称。 */
  PeriodName: string;
  /** 适用日：Everyday（每天）、Weekday（周一至周五）或 Weekend（周六、周日）。按请求时间戳和实例时区判定。枚举值：Everyday： 每天Weekday： 工作日Weekend： 周末 */
  ApplicableDay: string;
  /** 网关实例所在时区的开始时间，严格使用 HH:MM 格式，取值范围 00:00～23:59，包含该边界。参数格式：HH:MM */
  StartTime: string;
  /** 网关实例所在时区的结束时间，严格使用 HH:MM 格式，取值范围 00:00～23:59，不包含该边界；00:00～00:00 表示全天，其他相同起止时间非法，早于开始时间表示跨零点。参数格式：HH:MM */
  EndTime: string;
  /** 模型输入单价 */
  InputPrice: string;
  /** 模型输出单价 */
  OutputPrice: string;
  /** 缓存命中模型输入单价 */
  CachedInputPrice?: string;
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

/** 修改配额接口响应结构 */
declare interface AIGWModifyAIQuotaResult {
  /** 修改是否成功枚举值：true： 修改成功false： 修改失败 */
  Success?: boolean;
  /** Source字段是否发生修改枚举值：true： Source字段发生修改false： Source字段未发生修改ConsumerGroup 规则始终返回 false。 */
  SourceChanged?: boolean;
}

/** 修改服务来源返回结果 */
declare interface AIGWModifyAIServiceSourceResult {
  /** 数据库探测信息 */
  Probe?: AIGWAISourceProbeInfo;
}

/** 资源端 OAuth2 认证插件配置 */
declare interface AIGWOAuthAuthPluginConfig {
  /** 取token的头部名称 */
  HeaderNames?: string[];
  /** 过期时间 */
  TokenExpiration?: number;
  /** 授权范围 */
  Scopes?: string[];
  /** 是否强制判断授权范围 */
  MandatoryScope?: boolean;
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

/** 资源端 OIDC 认证插件配置 */
declare interface AIGWOIDCAuthPluginConfig {
  /** 目标受众 */
  Audience?: string;
  /** 是否BearerOnly目前只能为true */
  BearerOnly?: boolean;
  /** 授权范围 */
  Scopes?: string[];
  /** 消费者标识 */
  ConsumerClaim?: string;
  /** 认证域 */
  Realm?: string;
  /** 超时时间 */
  Timeout?: number;
  /** 令牌端点认证方法枚举值：client_secret_post： client_secret_postclient_secret_basic： client_secret_basicprivate_key_jwt： private_key_jwt */
  TokenEndpointAuthMethod?: string;
  /** 令牌内省端点 */
  IntrospectionEndpoint?: string;
  /** 令牌内省端点认证方法枚举值：client_secret_basic： client_secret_basicclient_secret_post： client_secret_post */
  IntrospectionEndpointAuthMethod?: string;
  /** 签发者地址 */
  IssuerURL?: string;
  /** 客户端 ID */
  ClientId?: string;
  /** 客户端密钥 */
  ClientSecret?: string;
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

/** AI网关模型官方价格结构 */
declare interface AIGWOfficialModelPriceItem {
  /** 单价类型枚举值：Fixed： 固定价Tiered： 阶梯价 */
  PriceType?: string;
  /** 单价计量单位枚举值：Per1KTokens： 每1千TokensPer1MTokens： 每1百万Tokens */
  PriceUnit?: string;
  /** 货币单位枚举值：CNY： 人民币元当前仅支持CNY */
  Currency?: string;
  /** 模型输入单价 */
  InputPrice?: string;
  /** 缓存命中模型输入单价 */
  CachedInputPrice?: string;
  /** 模型输出单价 */
  OutputPrice?: string;
  /** 阶梯价配置 */
  Tiers?: AIGWLLMModelPriceTier[];
  /** 分时段计费单价配置 */
  TimePeriods?: AIGWModelPriceTimePeriodItem[];
  /** 分时段计价未命中任何时段时使用的默认价格 */
  DefaultPrice?: AIGWModelPriceDefaultPrice;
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

/** AI网关配额 */
declare interface AIGWQuota {
  /** Id */
  Id?: string;
  /** 资源类型枚举值：Consumer： 消费者 */
  ResourceType?: string;
  /** 资源 id */
  ResourceId?: string;
  /** 资源名字如消费者名字 */
  ResourceName?: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： 总 tokenCost： 成本 */
  QuotaType?: string;
  /** 配额周期单位枚举值：Day： 天Week： 周Month： 月 */
  PeriodUnit?: string;
  /** 配额 */
  QuotaLimit?: number;
  /** 启用 */
  Enabled?: boolean;
  /** 创建时间参数格式：YYYY-MM-DD hh:mm:ss */
  CreateTime?: string;
  /** 更新时间参数格式：YYYY-MM-DD hh:mm:ss */
  ModifyTime?: string;
  /** 配额类型，手动配额还是默认配额 */
  Source?: string;
  /** 配额超限行为枚举值：Reject： 拒绝请求AllowOverage： 允许超支 */
  ExceedAction?: string;
  /** 缓存是否计入限额枚举值：Full： 全量计入Exclude： 不计入网关缓存命中部分 */
  CacheHitStat?: string;
  /** 超限比例Consumer 的超量百分比，指定模型服务配额默认为0；ConsumerGroup 固定为 0。 */
  ExceedPercentage?: number;
  /** 设置超限是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用，指定模型服务的配额必须为false；ConsumerGroup 必须为 false。 */
  SetExceedPercentage?: boolean;
  /** Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）枚举值：All： 全部Specified： 指定默认值：All */
  Scope?: string;
  /** Consumer粒度配额的资源类型，如“模型服务”枚举值：ModelService： 模型服务默认值：ModelService */
  SubResourceType?: string;
  /** Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数 */
  SubResourceCount?: number;
  /** 消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。 */
  ConsumerGroupPath?: string;
  /** 消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。 */
  ConsumerGroupActive?: boolean;
  /** 兼容用量字段。Cost 为向下取整的整数元；TotalToken 单位为 token；RequestCount 单位为次。精确显示优先使用 UsedExact。 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  Used?: number;
  /** 精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  UsedExact?: number | null;
  /** 使用率 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  UsageRate?: number;
  /** 预警级别枚举值：Normal： 正常Warning： 预警NearLimit： 临近超限Exceeded： 超限 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  AlarmLevel?: string;
  /** 关联消费者密钥数量。ConsumerGroup 规则固定为 0。 */
  SecretKeyCount?: number;
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverEnabled?: boolean;
  /** 月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 >0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段 */
  QuotaCarryOverLimit?: number;
  /** 本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0 */
  QuotaCarryInAmount?: number;
  /** 本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响 */
  EffectiveLimit?: number;
  /** 用户配额的用量状态。Available 表示指定用户的用量可读，Unavailable 表示暂时无法读取，NotApplicable 表示每个用户模板没有单一用量。仅用户配额返回。 */
  UsageStatus?: string;
  /** 用户范围。Each 表示每个用户独立计量，Specified 表示指定用户。仅用户配额返回。 */
  UserScope?: string;
  /** 规范化后的用户 ID，区分大小写。仅指定用户配额返回。 */
  UserId?: string;
}

/** AI 网关配额告警统计。统计维度支持消费者和消费者组，计数单位为已启用的配额规则条数。 当配额规则的作用域（Scope）为指定子资源（Specified）时，该规则的告警级别取其所有子资源中的最高告警级别，并以此级别计入对应的告警统计。 */
declare interface AIGWQuotaAlarmStatistics {
  /** 超限个数 */
  ExceededCount?: number;
  /** 临近限制个数 */
  NearLimitCount?: number;
  /** 预警个数 */
  WarningCount?: number;
  /** 预警总数 */
  TotalAlarmCount?: number;
}

/** AI 网关配额详情 */
declare interface AIGWQuotaDetail {
  /** id */
  Id?: string;
  /** 资源类型枚举值：Consumer： 消费者 */
  ResourceType?: string;
  /** 资源id */
  ResourceId?: string;
  /** 资源名字 */
  ResourceName?: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： token总数Cost： 成本 */
  QuotaType?: string;
  /** 配额单位枚举值：Day： 天Week： 周Month： 月 */
  PeriodUnit?: string;
  /** 配额如果是成本则数值单位是分，如 1000 表示 10.00 元 */
  QuotaLimit?: number;
  /** 启用 */
  Enabled?: boolean;
  /** 用量 */
  Used?: number;
  /** 使用率 */
  UsageRate?: number;
  /** 预警级别枚举值：Normal： 正常Warning： 预警NearLimit： 临近超限Exceeded： 超限 */
  AlarmLevel?: string;
  /** 配额规则来源枚举值：Manual： 手动配置Default： 默认配额 */
  Source?: string;
  /** 配额超限行为枚举值：Reject： 拒绝请求AllowOverage： 允许超支 */
  ExceedAction?: string;
  /** 创建时间参数格式：YYYY-MM-DD hh:mm:ss */
  CreateTime?: string | null;
  /** 更新时间参数格式：YYYY-MM-DD hh:mm:ss */
  ModifyTime?: string | null;
  /** 缓存是否计入限额枚举值：Full： 全量计入Exclude： 不计入网关缓存命中部分 */
  CacheHitStat?: string;
  /** 是否超限 */
  SetExceedPercentage?: boolean;
  /** 超限比例 */
  ExceedPercentage?: number;
  /** 精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。 */
  UsedExact?: number | null;
  /** 消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。 */
  ConsumerGroupPath?: string;
  /** 消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。 */
  ConsumerGroupActive?: boolean;
  /** 配额规则中，某资源对象的指定子资源配额信息。如资源对象“模型服务”的“指定模型服务”的配额信息。 */
  SubResources?: AIGWQuotaSubItem[];
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverEnabled?: boolean;
  /** 月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 >0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段 */
  QuotaCarryOverLimit?: number;
  /** 本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0 */
  QuotaCarryInAmount?: number;
  /** 本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响 */
  EffectiveLimit?: number;
  /** Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）枚举值：All： 全部Specified： 指定默认值：All用户配额中，Scope 表示模型范围，UserScope 表示用户范围。 */
  Scope?: string;
  /** Consumer粒度配额的资源类型，如“模型服务”枚举值：ModelService： 模型服务默认值：ModelService */
  SubResourceType?: string;
  /** Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数 */
  SubResourceCount?: number;
  /** 用户配额的用量状态。Available 表示指定用户的用量可读，Unavailable 表示暂时无法读取，NotApplicable 表示每个用户模板没有单一用量。仅用户配额返回。 */
  UsageStatus?: string;
  /** 用户范围。Each 表示每个用户独立计量，Specified 表示指定用户。仅用户配额返回。 */
  UserScope?: string;
  /** 规范化后的用户 ID，区分大小写。仅指定用户配额返回。 */
  UserId?: string;
}

/** AI网关配额列表 */
declare interface AIGWQuotaList {
  /** 总数 */
  TotalCount?: number;
  /** 配额列表 */
  DataList?: AIGWQuota[];
}

/** AI 网关关联配额规则明细，含资源信息、实际用量及与当前组的关系。 */
declare interface AIGWQuotaRelationListItem {
  /** Id */
  Id?: string;
  /** 资源类型：Consumer（消费者）或 ConsumerGroup（消费者组 / 组织节点）。 */
  ResourceType?: string;
  /** 资源 ID。Consumer 传消费者 ID；ConsumerGroup 传组织视图中的消费者组 UUID，与 ConsumerGroupId 相同，不使用旧 cg-* ID、组织外部 ID或 Kong 内部消费者组 UUID。 */
  ResourceId?: string;
  /** 资源名字如消费者名字 */
  ResourceName?: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： 总 tokenCost： 成本 */
  QuotaType?: string;
  /** 配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。 */
  PeriodUnit?: string;
  /** 配额 */
  QuotaLimit?: number;
  /** 启用 */
  Enabled?: boolean;
  /** Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）枚举值：All： 全部Specified： 指定模型服务默认值：All */
  Scope?: string;
  /** Consumer粒度配额的资源类型，如“模型服务” 枚举值：ModelService： 模型服务默认值：ModelService */
  SubResourceType?: string;
  /** Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数 */
  SubResourceCount?: number;
  /** 创建时间参数格式：YYYY-MM-DD hh:mm:ss */
  CreateTime?: string;
  /** 更新时间参数格式：YYYY-MM-DD hh:mm:ss */
  ModifyTime?: string;
  /** 规则来源：Manual（手动）、Default（消费者默认规则）、DefaultPolicy（默认策略模板）。ConsumerGroup 本期仅支持 Manual。 */
  Source?: string;
  /** 超限行为：Consumer 支持 Reject（拒绝请求）或 AllowOverage（允许超支）；ConsumerGroup 仅支持 Reject。 */
  ExceedAction?: string;
  /** 缓存是否计入限额枚举值：Full： 全量计入Exclude： 不计入网关缓存命中部分 */
  CacheHitStat?: string;
  /** Consumer 的超量百分比；ConsumerGroup 固定为 0。 */
  ExceedPercentage?: number;
  /** 是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。 */
  SetExceedPercentage?: boolean;
  /** 消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。 */
  ConsumerGroupPath?: string;
  /** 消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。 */
  ConsumerGroupActive?: boolean;
  /** 兼容用量字段。Cost 为向下取整的整数元；TotalToken 单位为 token；RequestCount 单位为次。精确显示优先使用 UsedExact。 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  Used?: number;
  /** 精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  UsedExact?: number | null;
  /** 使用率 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  UsageRate?: number;
  /** 预警级别枚举值：Normal： 正常Warning： 预警NearLimit： 临近超限Exceeded： 超限 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。 */
  AlarmLevel?: string;
  /** 关联消费者密钥数量。ConsumerGroup 规则固定为 0。 */
  SecretKeyCount?: number;
  /** 规则所属资源与当前组的关系：Self、Ancestor、Descendant、DirectConsumer。 */
  RelationType?: string;
  /** 确定性组织路径中的目录层级，不是相对当前组的距离。直属消费者取当前组层级。 */
  Depth?: number;
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverEnabled?: boolean;
  /** 月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 >0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段 */
  QuotaCarryOverLimit?: number;
  /** 本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0 */
  QuotaCarryInAmount?: number;
  /** 本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响 */
  EffectiveLimit?: number;
}

/** 配额规则中，某资源对象的指定子资源信息。如资源对象“模型服务”的“指定模型服务”的信息。当Scope=Specified 必填（1~50 项，msvc_id 不重复，QuotaLimit>0）；Scope=All 必须为空。 */
declare interface AIGWQuotaSubItem {
  /** 子资源 ID（如：模型服务 ID） */
  SubResourceId: string;
  /** 该子资源独立配额上限，必须 > 0；单位与 QuotaType 对齐（Cost=元 TotalToken=tokens RequestCount=次） */
  QuotaLimit?: number;
}

/** 精确缓存 redis 配置 */
declare interface AIGWRedisConfig {
  /** Host */
  Host?: string;
  /** 端口 */
  Port?: number;
  /** 用户名 */
  Username?: string;
  /** 密码 */
  Password?: string;
  /** Redis配置ID */
  RedisConfigId?: string;
  /** Redis部署类型，如standalone（单机）、cluster（集群） */
  Type?: string;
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

/** 语义缓存配置 */
declare interface AIGWSemanticCacheConfig {
  /** 开启语义缓存 */
  Enable?: boolean;
  /** 语义相似度 */
  SimilarityThreshold?: number;
  /** 最大token距离 */
  MaxTokenDistance?: number;
  /** 缓存超时时间单位：秒 */
  TTL?: number;
  /** vdb 配置 */
  VDBConfig?: AIGWVDBConfig;
  /** 语义缓存配置类型枚举值：ES： ESVDB： VDB */
  VectorStoreType?: string;
  /** ES 配置信息 */
  ESConfig?: AIGWESConfig;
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

/** MCP Tool分组信息 */
declare interface AIGWToolGroup {
  /** MCP Tool分组的冲突处理策略 */
  ConflictStrategy?: string;
  /** MCP Tool分组的创建时间 */
  CreateTime?: string;
  /** MCP Tool分组的描述 */
  Description?: string;
  /** MCP Tool分组的展示名称 */
  DisplayName?: string;
  /** MCP Tool分组ID */
  GroupId?: string;
  /** MCP Tool的访问端点 */
  MCPEndpoint?: string;
  /** MCP Tool分组名称 */
  Name?: string;
  /** MCP Tool分组的状态枚举值：Online： 在线Offline： 下线Error： 健康检查失败 */
  Status?: string;
  /** MCP Tool分组的工具数量上限 */
  ToolCountLimit?: number;
  /** MCP Tool分组的修改时间 */
  UpdateTime?: string;
}

/** MCP Tool分组的Tool列表结果 */
declare interface AIGWToolGroupToolListResult {
  /** MCP Tool分组内的Tool列表 */
  DataList?: AIGWGroupToolItem[];
  /** MCP Tool分组内的Tool数量 */
  TotalCount?: number;
}

/** 最高Token用量消费者 */
declare interface AIGWTopConsumersItem {
  /** 消费者Id */
  ConsumerId?: string;
  /** 消费者名称 */
  ConsumerName?: string;
  /** 该消费者花费的Token数 */
  TotalTokens?: number;
}

/** AI网关Upstream TLS配置 */
declare interface AIGWUpstreamTLSConfig {
  /** 是否校验上游服务端证书默认值：false */
  TLSVerify?: boolean;
  /** 客户端证书 ID（mTLS 用） */
  ClientCertId?: string;
  /** 信任的 CA 证书 ID 列表 */
  UpstreamCACertIds?: string[];
}

/** vdb 配置信息 */
declare interface AIGWVDBConfig {
  /** 请求地址 */
  Host?: string;
  /** API key */
  ApiKey?: string;
  /** vdb 数据库 */
  Database?: string;
  /** vdb 账号 */
  Account?: string;
  /** 向量数据库类型枚举值：ExternalVDB： 固定为外部VDB集群 */
  Type?: string;
  /** VDB 引用ID */
  VDBConfigId?: string;
  /** VDB 引用配置名称 */
  VDBConfigName?: string;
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

/** 新建消费者时为消费者自动绑定API密钥时自动生成密钥的参数体。仅当 SecretBindType="AutoGenerate" 时必填，其他分支禁止携带，否则返回 InvalidParameterValue.CreateError。 */
declare interface AutoSecretKey {
  /** 密钥名称，2-60 字符。字符集与「密钥管理-新建密钥」一致（中英文、数字、下划线、短横线），禁止 -share 后缀，同网关内不可重名。 */
  Name: string | null;
  /** 密钥描述。长度 ≤ 200，可为空。 */
  Description?: string | null;
  /** 消费者私有 API Key 有效期配置，仅网关版本 >= 3.9.9 支持。省略时默认 90 天、Asia/Shanghai（可受服务端策略限制）；旧版本省略仍为永久，显式传入则拒绝。不可为 null；不接受客户端过期时间戳。 */
  Validity?: APIKeyValidity;
}

/** AI服务来源 */
declare interface CNAPIGwAIServiceSource {
  /** 服务来源 */
  SourceName: string;
  /** 服务ID */
  SourceId: string;
  /** 来源类型 */
  SourceType: string;
  /** 来源产品 */
  SourceProduct: string;
  /** 来源配置信息 */
  SourceInfo: CNAPIGwAIServiceSourceInfo;
  /** 描述 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 连接探测版本号 */
  ProbeVersion?: string;
}

/** AI的服务来源授权信息 */
declare interface CNAPIGwAIServiceSourceAuth {
  /** 账号 */
  Username?: string;
  /** 密码 */
  Password?: string;
  /** 接入Token */
  AccessToken?: string;
}

/** AI 的服务来源配置信息 */
declare interface CNAPIGwAIServiceSourceInfo {
  /** 服务来源实例id */
  InstanceId?: string;
  /** 授权信息 */
  Auth?: CNAPIGwAIServiceSourceAuth;
  /** 地址列表 */
  Addresses?: string[];
  /** 地域 */
  Region?: string;
}

/** AI数据源列表 */
declare interface CNAPIGwAIServiceSourceList {
  /** MCP服务列表 */
  DataList?: CNAPIGwAIServiceSource[];
  /** 总数 */
  TotalCount?: number;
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

/** MCP Tool 信息 */
declare interface CNAPIGwMCPTool {
  /** 名字 */
  Name: string;
  /** 展示名字 */
  DisplayName: string;
  /** 方法枚举值：GET： GETPOST： POSTPUT： PUTDELETE： DELETEPATCH： PATCH */
  Method: string;
  /** 描述 */
  Description: string;
  /** 工具 id */
  ToolId?: string;
  /** 报文格式 */
  ContentType?: string;
  /** 服务 id */
  ServiceId?: string | null;
  /** 路径 */
  Path?: string;
  /** 参数 */
  InputParams?: CNAPIGwMCPToolParam[];
  /** 创建时间参数格式：yyyy-MM-dd hh:mm:ss */
  CreateTime?: string;
  /** 更新时间参数格式：yyyy-MM-dd hh:mm:ss */
  UpdateTime?: string;
  /** tool状态枚举值：Enable： 启用Disable： 禁用Frozen： 冻结，配额不足冻结 */
  Status?: string;
  /** 当前版本号 */
  CurrentVersion?: string;
  /** 工具类型 */
  Type?: string;
  /** 数据库配置 */
  DatabaseConfig?: AIGWMCPToolDBConfig;
}

/** MCP Tools的导入结果 */
declare interface CNAPIGwMCPToolImportResult {
  /** 导入失败的原因信息 */
  FailedMessage?: string | null;
  /** 请求方法 */
  Method?: string;
  /** MCP Tool 名字 */
  Name?: string;
  /** MCP Tool的请求路径 */
  Path?: string;
  /** 导入结果枚举值：Waiting： 等待导入Success： 导入成功Failed： 导入失败 */
  Status?: string;
  /** 虚拟MCP Server的Tool的完整后端地址 */
  UpstreamUrl?: string | null;
}

/** MCP Tools导入任务的进度 */
declare interface CNAPIGwMCPToolImportTaskResult {
  /** 导入失败的数量 */
  FailedCount?: number;
  /** 已处理导入Tool的总数 */
  ProcessedCount?: number;
  /** 成功导入的Tool数量 */
  SuccessCount?: number;
  /** 任务结束时间 */
  TaskEndTime?: string | null;
  /** 任务ID */
  TaskId?: string;
  /** 任务开始时间 */
  TaskStartTime?: string | null;
  /** 任务状态枚举值：Running： 运行中End： 结束 */
  TaskStatus?: string;
  /** 导入结果详情 */
  ToolsImportResult?: CNAPIGwMCPToolImportResult[];
  /** 待导入Tools的总数 */
  TotalCount?: number;
}

/** MCP Tool 列表 */
declare interface CNAPIGwMCPToolList {
  /** MCPTool 列表 */
  DataList?: CNAPIGwMCPTool[];
  /** 总数 */
  TotalCount?: number;
}

/** MCP tool 参数 */
declare interface CNAPIGwMCPToolParam {
  /** 名字 */
  Name: string;
  /** 参数类型枚举值：string： 字符串number： 数字boolean： 布尔array： 数组object： 对象 */
  Type: string;
  /** 必填 */
  Required: boolean;
  /** 位置枚举值：query： querypath： queryheader： headerbody： body */
  Position: string;
  /** 描述 */
  Description?: string;
  /** 默认值 */
  Default?: string;
  /** 数组子项 */
  Items?: CNAPIGwMCPToolParam;
  /** 对象属性 */
  Properties?: CNAPIGwMCPToolParam[];
  /** 转发到后端的名称不填则使用原始名称 */
  BackendName?: string;
}

/** 通过OpenAPI文件导入MCP tools的预览内容 */
declare interface CNAPIGwMCPToolPreview {
  /** MCP Tool入参的ContentType枚举值：application/json： json格式application/x-www-form-urlencoded： 表单格式 */
  ContentType?: string;
  /** MCP Tool的描述 */
  Description?: string | null;
  /** MCP Tool的参数 */
  InputParams?: CNAPIGwMCPToolParam[];
  /** MCP Tool的请求方法 */
  Method?: string;
  /** MCP Tool名字 */
  Name?: string;
  /** MCP Tool的请求路径 */
  Path?: string;
  /** MCP Tool的状态枚举值：Valid： 可导入Invalid： 不可导入 */
  Status?: string;
  /** 不可导入的原因 */
  StatusMessage?: string | null;
  /** 虚拟MCP Server的tools的完整url路径 */
  UpstreamUrl?: string | null;
}

/** DescribeCloudNativeAPIGatewayMCPToolsFromFile接口的出参 */
declare interface CNAPIGwParseMCPToolsResult {
  /** MCP Tools列表 */
  DataList?: CNAPIGwMCPToolPreview[];
  /** MCP tools的数量 */
  TotalCount?: number;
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
  /** OAuth2凭证配置 */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig;
  /** OIDC凭证配置 */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig;
  /** Agent 密钥类型 */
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
  /** 同步状态枚举值：Fail： 失败Success： 成功 */
  SyncStatus?: string;
  /** 资源类型枚举值：Public： 公共Private： 私有SourceDeleted： 资源删除 */
  SourceType?: string;
  /** 同步版本 */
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

/** 证书信息 */
declare interface CertificateInfo {
  /** 唯一id */
  Id?: string;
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
  /** 消费者模型范围 */
  ConsumerDirectModelScopes?: AIGWAuthModelScopeItem[];
  /** 消费者密钥模型范围 */
  SecretKeyModelScopes?: AIGWAuthModelScopeItem[];
  /** 请求优先级配置 */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig;
  /** 模型API是否支持Playground调试 */
  PlaygroundAvailable?: boolean;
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

/** 云原生API网关节点配置。 */
declare interface CloudNativeAPIGatewayNodeConfig {
  /** 节点配置, 1c2g|2c4g|4c8g|8c16g。 */
  Specification: string;
  /** 节点数量，2-9。 */
  Number: number;
}

/** 云原生API网关vpc配置。 */
declare interface CloudNativeAPIGatewayVpcConfig {
  /** 私有网络ID。 */
  VpcId?: string;
  /** 子网ID。 */
  SubnetId?: string;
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

/** 查询云原生网关访问控制配置出参 */
declare interface DescribeKongIpRestrictionResult {
  /** cidr｜ip */
  AddressList?: string[] | null;
  /** 是否启用插件 */
  Enabled?: boolean | null;
  /** 访问控制类型：whiteList｜blackList */
  RestrictionType?: string | null;
  /** 路由或服务的id */
  SourceId?: string | null;
  /** 访问控制插件绑定的资源类型：route | service */
  SourceType?: string | null;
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

/** 查询过滤通用对象 */
declare interface Filter {
  /** 过滤参数名 */
  Name: string;
  /** 过滤参数值 */
  Values: string[];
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

/** Key/Value结构 */
declare interface KeyValue {
  /** 条件的Key */
  Key?: string;
  /** 条件的Value */
  Value?: string;
}

/** 云原生网关证书 */
declare interface KongCertificate {
  /** 证书预览信息 */
  Cert?: KongCertificatesPreview;
}

/** kong证书列表 */
declare interface KongCertificatesList {
  /** 证书列表 */
  CertificatesList?: KongCertificatesPreview[] | null;
  /** 证书列表总数 */
  Total?: number;
  /** 分页 */
  Pages?: number | null;
}

/** 云原生网关证书预览信息 */
declare interface KongCertificatesPreview {
  /** 绑定的域名 */
  BindDomains?: string[];
  /** ssl平台证书Id */
  CertId?: string;
  /** 证书来源：native(kong自定义证书) ssl(ssl平台证书) */
  CertSource?: string;
  /** 证书上传时间 */
  CreateTime?: string;
  /** 证书pem格式 */
  Crt?: string;
  /** 证书过期时间 */
  ExpireTime?: string;
  /** 证书预览ID */
  Id?: string;
  /** 证书签发时间 */
  IssueTime?: string;
  /** 证书私钥 */
  Key?: string;
  /** 证书名称 */
  Name?: string;
  /** 证书状态：expired(已过期) active(生效中) */
  Status?: string;
  /** 证书类型枚举值：SVR： 服务证书CA： CA证书 */
  CertType?: string;
  /** 证书用途枚举值：SERVER： 用作服务端证书CLIENT： 用作客户端证书默认值：SERVER */
  CertUsage?: string;
  /** 证书被引用的次数 */
  ReferCount?: number;
}

/** 云原生网关路由信息 */
declare interface KongRoutePreview {
  /** 服务ID */
  ID: string;
  /** 服务名字 */
  Name?: string;
  /** 请求方法列表 */
  Methods?: string[] | null;
  /** 路由Paths列表 */
  Paths?: string[] | null;
  /** 路由Hosts列表 */
  Hosts?: string[] | null;
  /** 协议列表 */
  Protocols?: string[];
  /** 是否保留Host头 */
  PreserveHost?: boolean;
  /** HTTPS重定向状态码 */
  HttpsRedirectStatusCode?: number;
  /** 是否去除路径前缀 */
  StripPath?: boolean;
  /** 创建时间 */
  CreatedTime?: string;
  /** 强制转换 https */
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
  /** 超时时间，单位ms */
  Timeout?: number | null;
  /** 路由超时配置的来源。 */
  TimeoutSource?: string;
  /** 路由各 Host 的证书状态列表 */
  HostCerts?: HostCertStatus[];
  /** 熔断标识：路由 route/inherited，服务 service；空串/缺失=无标识 */
  BreakerBadge?: string | null;
}

/** 云原生网关服务预览信息 */
declare interface KongServicePreview {
  /** 服务ID */
  ID: string;
  /** 创建时间 */
  CreatedTime?: string;
  /** 是否可编辑 */
  Editable?: boolean;
  /** 服务名字 */
  Name?: string;
  /** 请求路径 */
  Path?: string | null;
  /** 标签 */
  Tags?: string[];
  /** 后端配置 */
  UpstreamInfo?: KongUpstreamInfo;
  /** 后端类型 */
  UpstreamType?: string;
  /** 该服务是否有服务级熔断策略。service=有，前端显示 [熔断]；空字符串=无，不显示 */
  BreakerBadge?: string | null;
  /** 该服务是否被别的熔断策略当作降级目标。referenced=被至少一个策略引用，前端显示 [降级目标]；空字符串=没有被引用，不显示 */
  FallbackTargetBadge?: string | null;
}

/** kong实例的服务和路由列表 */
declare interface KongServiceRoute {
  /** 服务信息 */
  Service?: KongServicePreview;
  /** 路由总数 */
  RouteTotalCount?: number;
  /** 是否还有更多路由 */
  RouteHasMore?: boolean;
  /** 路由列表 */
  Routes?: KongRoutePreview[];
}

/** 返回kong的服务和路由列表 */
declare interface KongServiceWithRoutes {
  /** 服务及路由列表 */
  ServiceList?: KongServiceRoute[];
  /** 总数 */
  TotalCount?: number;
}

/** Kong Upstream中的Target */
declare interface KongTarget {
  /** 目标主机地址 */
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
  /** CVM弹性伸缩组端口 */
  AutoScalingCvmPort?: number;
  /** CVM 弹性伸缩组 ID，仅 UpstreamType 为 IPList 时有效。可通过弹性伸缩控制台或 DescribeAutoScalingGroups 获取，且伸缩组 VPC 须与网关 VPC 一致。 */
  AutoScalingGroupID?: string;
  /** CVM弹性伸缩组生命周期挂钩状态 */
  AutoScalingHookStatus?: string;
  /** CVM弹性伸缩组使用的CVM TAT命令状态 */
  AutoScalingTatCmdStatus?: string;
  /** upstream健康状态HEALTHY（健康）, UNHEALTHY（异常）, HEALTHCHECKS_OFF（未开启）和NONE（不支持健康检查） */
  HealthStatus?: string;
  /** IP或域名 */
  Host?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 端口 */
  Port?: number;
  /** 精确的服务来源类型，新建服务来源时候传入的类型 */
  RealSourceType?: string;
  /** 云函数是否开启CAM鉴权，不填时默认为开启(true) */
  ScfCamAuthEnable?: boolean;
  /** 云函数是否开启Base64编码，默认为false */
  ScfIsBase64Encoded?: boolean;
  /** 云函数是否开启响应集成，默认为false */
  ScfIsIntegratedResponse?: boolean;
  /** SCF函数名 */
  ScfLambdaName?: string;
  /** SCF函数版本 */
  ScfLambdaQualifier?: string;
  /** SCF函数命名空间 */
  ScfNamespace?: string;
  /** SCF函数类型 */
  ScfType?: string;
  /** 服务（注册中心或Kubernetes中的服务）名字 */
  ServiceName?: string;
  /** 冷启动时间，单位秒 */
  SlowStart?: number;
  /** 服务来源 ID。可通过 DescribeNativeGatewayServiceSources（查询网关服务来源实例列表）获取，或在控制台查看。 */
  SourceID?: string;
  /** 服务来源的名字 */
  SourceName?: string;
  /** 服务来源类型 */
  SourceType?: string;
  /** 服务后端类型是IPList时提供 */
  Targets?: KongTarget[] | null;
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

/** 列表过滤条件，模糊匹配 */
declare interface ListFilter {
  /** 过滤字段 */
  Key?: string;
  /** 过滤值 */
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

declare interface AddAIGWAuthResourceToConsumerRequest {
  /** 消费者ID */
  ConsumerId: string;
  /** 网关实例ID */
  GatewayId: string;
  /** 资源ID列表 */
  ResourceIds: string[];
  /** 资源类型枚举值：ModelAPI： 模型APIMCPSever： MCP服务 */
  ResourceType: string;
  /** 模型可用范围，与 ResourceIds 一一对应，长度必须一致 */
  ModelScopes?: AIGWModelScope[];
}

declare interface AddAIGWAuthResourceToConsumerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddAIGWConsumerAuthToResourceRequest {
  /** 消费者ID列表 */
  ConsumerIds: string[];
  /** 网关实例ID */
  GatewayId: string;
  /** 资源ID */
  ResourceId: string;
  /** 资源类型枚举值：ModelAPI： 模型APIMCPServer： MCP服务 */
  ResourceType: string;
  /** AI网关模型可用范围 */
  ModelScopes?: AIGWModelScope[];
}

declare interface AddAIGWConsumerAuthToResourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest {
  /** 资源类型 */
  ConsumerGroupId: string;
  /** 网关实例id */
  GatewayId: string;
  /** 资源id, 最多10个 */
  ResourceIds: string[];
  /** 资源类型：ModelAPI: 模型API */
  ResourceType: string;
  /** 模型可用范围，与 ResourceIds 一一对应，长度必须一致 */
  ModelScopes?: AIGWModelScope[];
}

declare interface AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddCloudNativeAPIGatewayConsumerGroupAuthRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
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

declare interface AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组ID */
  GroupId: string;
  /** 待导入的MCP Tool的ID */
  ToolIdList: string[];
}

declare interface AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse {
  /** 添加结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ApplyCloudNativeAPIGatewayLLMCacheRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
  ResourceType: string;
  /** 资源ID */
  ResourceId: string;
  /** 是否开启 */
  Enable: boolean;
  /** 精确缓存配置 */
  ExactCache?: AIGWExactCacheConfig;
  /** 语义缓存配置 */
  SemanticCache?: AIGWSemanticCacheConfig;
  /** 是否开启缓存隔离 */
  EnableCacheIsolation?: boolean;
  /** 缓存隔离维度枚举值：Consumer：按消费者隔离ConsumerGroup：按消费者组隔离 */
  CacheIsolationDimension?: string;
  /** 只缓存成功的请求 */
  CacheOnlySuccess?: boolean;
  /** 缓存请求头 */
  CacheHeaderIndicator?: boolean;
}

declare interface ApplyCloudNativeAPIGatewayLLMCacheResponse {
  /** 是否创建成功 */
  Result?: AIGWCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindCloudNativeAPIGatewaySecretKeyRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 资源类型 */
  ResourceType: string;
  /** 资源ID，当前最多支持一个 */
  ResourceIds: string[];
  /** 密钥id */
  SecretKeyId: string;
}

declare interface BindCloudNativeAPIGatewaySecretKeyResponse {
  /** 结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckCloudNativeAPIGatewayAIQuotaConflictRequest {
  /** 实例id */
  GatewayId: string;
  /** 资源类型枚举值：Consumer： 消费者ConsumerGroup： 消费者组 / 组织节点ModelService： 模型服务 */
  ResourceType: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： 总tokenCost： 成本 */
  QuotaType: string;
  /** 配额周期枚举值：Day： 天Week： 周Month： 月Year： 年 */
  PeriodUnit: string;
  /** 资源 ID。Consumer 传消费者 ID；ResourceType=ConsumerGroup 时填写组织节点 UUID。 */
  ResourceId?: string;
  /** 配额子资源类型枚举值：ModelService： 模型服务MCPServer： MCP服务MCPTool： MCP工具默认值：ModelService */
  SubResourceType?: string;
  /** 仅 ResourceType=User 时必填。Each 为每个用户配置独立额度，Specified 为一个指定用户配置独立额度。相同子资源类型、配额类型和周期下，启用的指定用户规则优先。 */
  UserScope?: string;
  /** UserScope=Specified 时必填一个用户 ID。UserScope=Each 时省略或传空串。去除首尾 ASCII 空白后长度为 1～128 字节，区分大小写，仅支持英文字母、数字和字符 _、-、.、@。 */
  UserId?: string;
}

declare interface CheckCloudNativeAPIGatewayAIQuotaConflictResponse {
  /** 是否冲突 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckCloudNativeAPIGatewayMCPRouteMatchRequest {
  /** 网关 ID */
  GatewayId: string;
  /** MCP Server ID */
  ServerId: string;
  /** Modify时用于排除自身的Route ID */
  ExcludeRouteId?: string;
  /** Head匹配规则 */
  HeaderMatch?: AIGWHeaderRule[];
  /** http method */
  Methods?: string[];
  /** 路径 */
  Path?: string;
  /** path的匹配方式枚举值：Exact： 精确Prefix： 前缀Regex： 正则 */
  PathMatchType?: string;
}

declare interface CheckCloudNativeAPIGatewayMCPRouteMatchResponse {
  /** 是否冲突 */
  Result?: AIGWMCPRouteCheckResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckCloudNativeAPIGatewayMCPToolVersionExistRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** mcp tool版本id */
  ToolVersion: string;
}

declare interface CheckCloudNativeAPIGatewayMCPToolVersionExistResponse {
  /** 版本是否存在 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CompareCloudNativeAPIGatewayMCPToolVersionRequest {
  /** 对比源版本号 */
  BaseVersion: string;
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 对比目标版本号 */
  TargetVersion: string;
  /** 工具 id */
  ToolId: string;
}

declare interface CompareCloudNativeAPIGatewayMCPToolVersionResponse {
  /** 对比总结 */
  Result?: AIGWChangeSummary;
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

declare interface CreateAIGWLLMAutoRouteRecommendationRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 候选模型服务 ID 列表，2 到 200 项，不能重复。每个服务属于本实例，指定模型，且至少有一个能力特性 */
  ModelServiceIds: string[];
}

declare interface CreateAIGWLLMAutoRouteRecommendationResponse {
  /** 创建结果。ID 为推荐任务 ID */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAIGWMAGRequest {
  /** 网关实例id */
  GatewayId: string;
  /** MAG 名称 */
  Name: string;
  /** 模型名称列表 */
  ModelNames: string[];
  /** 描述 */
  Description?: string;
  /** 模型和供应商明细 */
  AllowedModels?: AIGWAllowedModel[];
}

declare interface CreateAIGWMAGResponse {
  /** 创建结果。包含成功标识与新建资源 ID。 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayAIQuotaRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** 资源类型枚举值：Consumer： 消费者ConsumerGroup： 消费者组 / 组织节点ModelService： 模型服务 */
  ResourceType: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： token总数Cost： 成本 */
  QuotaType: string;
  /** 配额周期枚举值：Day： 天Week： 周Month： 月Year： 年 */
  PeriodUnit: string;
  /** 消费者 ID。ResourceType=ConsumerGroup 时填写组织节点 UUID。 */
  ResourceId?: string;
  /** 启动 */
  Enabled?: boolean;
  /** 配额 */
  QuotaLimit?: number;
  /** 配额超限行为枚举值：Reject： 拒绝请求AllowOverage： 允许超支Scope=Specified场景，强制为Reject */
  ExceedAction?: string;
  /** 缓存是否计入 */
  CacheHitStat?: string;
  /** Consumer粒度下某配额资源的子资源范围枚举值：All： 某配额资源的全部子资源Specified： 某配额资源的指定子资源Scope 切换时必传（All / Specified）；不传表示不切换 */
  Scope?: string;
  /** Consumer粒度下的配额资源类型枚举值：ModelService： 模型服务默认值：ModelService */
  SubResourceType?: string;
  /** Consumer粒度下的配额资源的子资源信息列表 */
  SubResources?: AIGWQuotaSubItem[];
  /** 是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。 */
  SetExceedPercentage?: boolean;
  /** 超量百分比，仅 Consumer 开启 SetExceedPercentage 时设置，范围 1～100；ConsumerGroup 不支持超量百分比。 */
  ExceedPercentage?: number;
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverEnabled?: boolean;
  /** 月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 >0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段 */
  QuotaCarryOverLimit?: number;
  /** 仅 ResourceType=User 时必填。Each 为每个用户配置独立额度，Specified 为一个指定用户配置独立额度。相同子资源类型、配额类型和周期下，启用的指定用户规则优先。 */
  UserScope?: string;
  /** UserScope=Specified 时必填一个用户 ID。UserScope=Each 时省略或传空串。去除首尾 ASCII 空白后长度为 1～128 字节，区分大小写，仅支持英文字母、数字和字符 _、-、.、@。 */
  UserId?: string;
}

declare interface CreateCloudNativeAPIGatewayAIQuotaResponse {
  /** 创建结果 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayAIServiceSourceRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 来源类型枚举值：MCPRegistry： mcp 注册中心Database： 数据库 */
  SourceType: string;
  /** 服务来源名字 */
  SourceName?: string;
  /** 来源产品：- TSFNacos：TSF Nacos */
  SourceProduct?: string;
  /** 来源详情 */
  SourceInfo?: CNAPIGwAIServiceSourceInfo;
  /** 描述 */
  Description?: string;
}

declare interface CreateCloudNativeAPIGatewayAIServiceSourceResponse {
  /** 创建结果 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayCertificateRequest {
  /** ssl平台证书 Id */
  CertId: string;
  /** 网关ID */
  GatewayId: string;
  /** 绑定的域名 */
  BindDomains?: string[];
  /** 证书名称 */
  Name?: string;
  /** 证书类型枚举值：SVR： 服务证书CA： CA证书 */
  CertType?: string;
  /** 证书用途枚举值：SERVER： 作为服务端证书CLIENT： 作为客户端证书默认值：SERVER */
  CertUsage?: string;
  /** 证书私钥（已废弃，请使用 CertId 通过SSL平台管理证书） */
  Key?: string;
  /** 证书PEM格式内容（已废弃，请使用 CertId 通过SSL平台管理证书） */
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

declare interface CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API ID，全局唯一标识 */
  ModelAPIId: string;
  /** 关联的模型服务 ID，目前限制了一个模型 API 只能关联一个模型服务。 */
  ModelServiceId: string;
  /** 标准模型名称 */
  StandardModelName?: string;
}

declare interface CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse {
  /** 是否成功 */
  Result?: boolean;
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

declare interface CreateCloudNativeAPIGatewayLLMModelPriceRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 模型提供商的Type类型 */
  Provider: string;
  /** 模型名称 */
  ModelName: string;
  /** 单价类型支持 Fixed、Tiered、TimeBased，多模态计价仅支持 Fixed。 */
  PriceType: string;
  /** 计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。 */
  PriceUnit: string;
  /** 模型单价货币类型枚举值：CNY： 人民币当前仅支持CNY */
  Currency: string;
  /** 自定义供应商名称 */
  CustomProviderName?: string;
  /** 自定义供应商 ID。只有 provider- 前缀才绑定；不传或空串表示不绑定。其他取值忽略，不落库、不下发。 */
  CustomProviderId?: string;
  /** 模型输入单价 */
  InputPrice?: string;
  /** 模型输出单价 */
  OutputPrice?: string;
  /** 缓存命中模型输入单价 */
  CachedInputPrice?: string;
  /** 模型阶梯价 */
  Tiers?: AIGWLLMModelPriceTier[];
  /** 分时段计价配置 */
  TimePeriods?: AIGWModelPriceTimePeriodItem[];
  /** 分时段计价未命中任意时间段时的默认单价 */
  DefaultPrice?: AIGWModelPriceDefaultPrice;
  /** 额外参数 */
  ExtParams?: KeyValue[];
  /** 模型场景支持 Chat、Embedding、Rerank、Video、ASR、TTS、Image，多模态创建时使用目录返回的场景。 */
  SceneType?: string;
  /** 目录接口返回的稳定ID；新ID为32位无连字符UUID，兼容历史ID，上限64字符。多模态创建必填。 */
  CatalogId?: string;
  /** 启用中的目录版本，多模态创建时必填。 */
  CatalogVersion?: number;
  /** 多模态创建时填写 1 至 256 个目录计费项及单价，序列化后最多 65535 字节。 */
  PriceItems?: AIGWLLMModelPriceBillingItem[];
}

declare interface CreateCloudNativeAPIGatewayLLMModelPriceResponse {
  /** 创建模型单价配置结果 */
  Result?: AIGWLLMModelPriceCreationResult;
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

declare interface CreateCloudNativeAPIGatewayMCPRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** MCP Server ID */
  ServerId: string;
  /** 描述 */
  Description?: string;
  /** Header匹配规则 */
  HeaderMatch?: AIGWHeaderRule[];
  /** http method */
  Methods?: string[];
  /** 路由名称 */
  Name?: string;
  /** 路径 */
  Path?: string;
  /** 路径匹配规则枚举值：Exact： 精确Prefix： 前缀Regex： 正则 */
  PathMatchType?: string;
  /** route优先级 */
  Priority?: number;
}

declare interface CreateCloudNativeAPIGatewayMCPRouteResponse {
  /** 操作结果 */
  Result?: AIGWCreateMCPRouteResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayMCPServerRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 名字 */
  Name: string;
  /** 展示名字 */
  DisplayName: string;
  /** MCP服务类型枚举值：MCP： MCPRest2MCP： Rest2MCPDatabase： Database */
  ServerType: string;
  /** 传输协议：StreamableHttp或SSE枚举值：StreamableHttp： Streamable HTTPSSE： Server-Sent Events */
  Transport: string;
  /** 后端类型枚举值：MCPRegistry： mcp 注册中心Registry： 普通注册中心HostIP： 域名或ipVirtualMCPServer： 虚拟MCPServerDNS： 私有域名Kubernetes： Kubernetes服务Database： 数据库 */
  UpstreamType: string;
  /** 注册中心来源信息 */
  UpstreamInfo?: AIGWMCPUpstreamInfo;
  /** 会话配置 */
  SessionConfig?: AIGWMCPSessionConfig;
  /** 超时时间，单位ms，最大60000 */
  Timeout?: number;
  /** 重试次数，最大3次 */
  RetryCount?: number;
  /** 描述 */
  Description?: string;
  /** 是否启用健康检查 */
  EnableHealthCheck?: boolean;
  /** 健康检查配置 */
  HealthCheck?: AIGWHealthCheckSetting;
  /** 是否开启保留原Host功能 */
  PreserveHost?: boolean;
  /** 日志采集配置 */
  LogConfig?: AIGWLogConfig;
  /** 服务级参数改写规则 */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig;
  /** Rest2MCP类型服务的响应格式枚举值：text/event-stream： 流式传输application/json： json格式 */
  ResponseContentType?: string;
  /** 数据库映射配置 */
  MappingConfig?: AIGWDBMappingConfig;
}

declare interface CreateCloudNativeAPIGatewayMCPServerResponse {
  /** 创建结果 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayMCPToolGroupRequest {
  /** MCP分组的展示名称 */
  DisplayName: string;
  /** 网关实例ID */
  GatewayId: string;
  /** MCP 分组名称 */
  Name: string;
  /** Tool名称冲突处理策略枚举值：AutoPrefix： 分组内已有的同名tool时自动增加MCP 名称作为前缀Reject： 不允许存在同名的Tool */
  ConflictStrategy?: string;
  /** MCP分组描述 */
  Description?: string;
  /** MCP 分组内的允许的最大工具数量取值范围：[1, 100] */
  ToolCountLimit?: number;
}

declare interface CreateCloudNativeAPIGatewayMCPToolGroupResponse {
  /** MCP Tool分组的创建结果 */
  Result?: CNAPIGwCreateCommonResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCloudNativeAPIGatewayMCPToolRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCP Server Id */
  ServerId: string;
  /** 内容类型 */
  ContentType: string;
  /** 名字 */
  Name: string;
  /** 方法枚举值：GET： GETPOST： POSTPUT： PUTDELETE： DELETEPATCH： PATCH */
  Method: string;
  /** 路径 */
  Path: string;
  /** 展示名字 */
  DisplayName?: string;
  /** 服务 id */
  ServiceId?: string;
  /** 输入 */
  InputParams?: CNAPIGwMCPToolParam[];
  /** 描述 */
  Description?: string;
}

declare interface CreateCloudNativeAPIGatewayMCPToolResponse {
  /** 创建结果 */
  Result?: CNAPIGwCreateCommonResult;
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
  /** 是否开启HTTP 80 端口访问 */
  EnableHttpPort?: boolean;
}

declare interface CreateCloudNativeAPIGatewayResponse {
  /** 创建云原生API网关实例响应结果。 */
  Result?: CreateCloudNativeAPIGatewayResult;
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

declare interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest {
  /** cidr｜ip */
  AddressList: string[];
  /** 是否启用插件 */
  Enabled: boolean;
  /** 网关ID */
  GatewayId: string;
  /** 访问控制类型：whiteList｜blackList */
  RestrictionType: string;
  /** 路由或服务的id */
  SourceId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
}

declare interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse {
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

declare interface DeleteAIGWLLMCustomModelRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** 自定义模型 ID。以 cm- 开头，其余仅允许字母、数字、-、_、.，且属于本实例。创建接口返回的 ID 为 cm- 加 8 位十六进制。 */
  CustomModelId: string;
}

declare interface DeleteAIGWLLMCustomModelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAIGWMAGRequest {
  /** 网关实例id */
  GatewayId: string;
  /** MAG ID */
  MagId: string;
}

declare interface DeleteAIGWMAGResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayAIQuotaRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 配额id */
  Id: string;
}

declare interface DeleteCloudNativeAPIGatewayAIQuotaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayAIServiceSourceRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 服务来源id */
  SourceId?: string;
  /** 服务来源类型枚举值：Registry： 普通注册中心MCPRegistry： MCP注册中心DNS： 域名服务 */
  SourceType?: string;
}

declare interface DeleteCloudNativeAPIGatewayAIServiceSourceResponse {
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
  /** 消费者组IDCustomOrganization 时必须为当前网关自定义部门 UUID，保留系统节点、子部门、成员与授权/MCP 依赖检查。Legacy 原 cg-* 及已有 UUID 兼容行为不变。成功响应不新增 Result。 */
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
  /** 消费者IDCustomOrganization 仅允许手工/存量消费者，拒绝目录来源、非空 SyncSourceId、Public 和只读保留对象，即使原源已删除也不借此入口清理。删除复用原依赖检查及全归属/凭证/授权清理，Legacy 原行为不变。成功响应不新增 Result。 */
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
  /** 路由或服务的id */
  SourceId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
}

declare interface DeleteCloudNativeAPIGatewayIPRestrictionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMCacheRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
  ResourceType: string;
  /** 资源ID */
  ResourceId: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMCacheResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest {
  /** 网关 id。 */
  GatewayId: string;
  /** 模型 API ID，全局唯一标识 */
  ModelAPIId: string;
  /** 关联的模型服务 ID，目前限制了一个模型 API 只能关联一个模型服务。 */
  ModelServiceId: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse {
  /** 是否成功 */
  Result?: boolean;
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

declare interface DeleteCloudNativeAPIGatewayLLMModelPriceRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 模型价格ID */
  Id?: number;
  /** 模型单价配置UUID */
  ModelPriceId?: string;
}

declare interface DeleteCloudNativeAPIGatewayLLMModelPriceResponse {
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

declare interface DeleteCloudNativeAPIGatewayMCPRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** 路由ID */
  RouteId: string;
  /** MCP Server ID */
  ServerId: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPRouteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPServerRequest {
  /** 云原生API网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPServerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolGroupRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组ID */
  GroupId: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolGroupResponse {
  /** 删除结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 工具id */
  ToolId: string;
  /** MCP 服务 id */
  ServerId: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolVersionRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** mcp tool版本 */
  ToolVersion: string;
}

declare interface DeleteCloudNativeAPIGatewayMCPToolVersionResponse {
  /** 删除mcp tool版本结果 */
  Result?: boolean;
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
  Result?: DeleteCloudNativeAPIGatewayResult;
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

declare interface DescribeAIGWConsumerGroupAIQuotaAllocationRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 当前消费者组的组织 UUID，与 ResourceType=ConsumerGroup 配额的 ResourceId 相同。 */
  ConsumerGroupId: string;
  /** 配额类型：RequestCount、TotalToken、Cost。 */
  QuotaType: string;
  /** 配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。 */
  PeriodUnit: string;
}

declare interface DescribeAIGWConsumerGroupAIQuotaAllocationResponse {
  /** 查询消费者组配额分配建议结果 */
  Result?: AIGWConsumerGroupAIQuotaAllocationResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWConsumerGroupAIQuotaListRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 当前消费者组的组织 UUID，与 ResourceType=ConsumerGroup 配额的 ResourceId 相同。 */
  ConsumerGroupId: string;
  /** 关系范围。CurrentAndAncestors：当前组及沿全部父边可达的祖先；DescendantsAndDirectConsumers：沿全部子边可达的所有后代组，以及本组存在且未软删除的全部直属消费者，不含后代组成员。自定义和同步组织均不按 IsPrimary 筛选，重复资源按类型和 UUID 去重。 */
  RelationType: string;
  /** 每页规则数，必填，范围 1～100。 */
  Limit?: number;
  /** 可选，RequestCount、TotalToken、Cost；省略查询全部类型。 */
  QuotaType?: string;
  /** 配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。 可选，省略查询全部周期。 */
  PeriodUnit?: string;
  /** 告警等级过滤，可选 Normal、Warning、NearLimit、Exceeded，最多 4 项。仅过滤列表，不影响全范围 AlarmStatistics。 */
  AlarmLevels?: string[];
  /** 分页偏移量，可选，默认 0，不能小于 0。 */
  Offset?: number;
}

declare interface DescribeAIGWConsumerGroupAIQuotaListResponse {
  /** 查询消费者组关联配额列表结果 */
  Result?: AIGWConsumerGroupAIQuotaListResult;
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

declare interface DescribeAIGWLLMModelAPIIPRestrictionRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 模型API ID */
  ModelAPIId: string;
}

declare interface DescribeAIGWLLMModelAPIIPRestrictionResponse {
  /** IP 黑白名单配置 */
  Result?: AIGWLLMIPRestrictionResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWLLMModelBillingCatalogsRequest {
  /** 网关实例ID。 */
  GatewayId: string;
  /** 供应商type，最多64字符。 */
  Provider?: string;
  /** 最多6项：Embedding / Rerank / Video / ASR / TTS / Image。 */
  SceneTypes?: string[];
  /** 按目录ID精确筛选，上限64字符，新ID为32位无连字符UUID。 */
  CatalogId?: string;
  /** 匹配模型ID及目录模型展示名，最多128字符。 */
  Keyword?: string;
  /** 每页条数，默认20，最大200。 */
  Limit?: number;
  /** 分页偏移量，默认0。 */
  Offset?: number;
}

declare interface DescribeAIGWLLMModelBillingCatalogsResponse {
  /** 模型计费目录查询结果。 */
  Result?: AIGWLLMModelBillingCatalogsResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWMAGListRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 每页条数 */
  Limit: number;
  /** 起始位置 */
  Offset: number;
  /** 过滤条件：支持 Name（MAG 名称）/ ModelName（模型名称，如 gpt-4o）/ Provider（供应商） */
  Filters?: Filter[];
}

declare interface DescribeAIGWMAGListResponse {
  /** 分组列表 */
  Result?: AIGWMAGList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIGWMAGRequest {
  /** 网关实例id */
  GatewayId: string;
  /** MAG ID */
  MagId: string;
}

declare interface DescribeAIGWMAGResponse {
  /** MAG详情 */
  Result?: AIGWMAGDetail;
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
  /** 服务及路由查询结果 */
  Result?: KongServiceWithRoutes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayAIQuotaListRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 每页数量 */
  Limit: number;
  /** 开始位置 */
  Offset?: number;
  /** ResourceType=User 时按用户 ID 区分大小写地进行字面子串匹配，最多 128 字节，仅命中指定用户规则；空串不筛选。其他主体沿用原关键字搜索，最长 60 个字符。 */
  Keyword?: string;
  /** 可选过滤条件，不同 Name 为 AND，同一 Values 为 OR。支持 ResourceType（单值 Consumer、ConsumerGroup、ModelService 或 User，省略默认 Consumer）、ResourceId（资源 ID，1～100 项）、ConsumerId（仅 Consumer 可用）、Source（Manual / Default / DefaultPolicy）、QuotaId、QuotaType（RequestCount / TotalToken / Cost）、PeriodUnit（Day / Week / Month / Year / Unlimit）。Values 不得为空，QuotaId、QuotaType、PeriodUnit 各为 1～100 项。ConsumerGroup 使用 ResourceId，不使用 ConsumerId；不自动展开上下级。Source 省略时排除 DefaultPolicy。User 页签显式传 ResourceType=[User]。User 支持 UserId、UserScope（Each 或 Specified）、QuotaId、QuotaType、PeriodUnit、ResourceId 和 Source。每个筛选项除 ResourceType 单值外可带 1～100 个值。各条件间为 AND，同一 Values 内为 OR。 */
  Filters?: Filter[];
  /** 配额预警级别枚举值：Normal： 正常Warning： 预警NearLimit： 临近超限Exceeded： 超限 */
  AlarmLevels?: string[];
}

declare interface DescribeCloudNativeAPIGatewayAIQuotaListResponse {
  /** 配额列表 */
  Result?: AIGWQuotaList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayAIQuotaRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 配额 id */
  Id: string;
}

declare interface DescribeCloudNativeAPIGatewayAIQuotaResponse {
  /** 配额详情 */
  Result?: AIGWQuotaDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayAIServiceSourceListRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 分页大小 */
  Limit: number;
  /** 分页偏移 */
  Offset: number;
  /** 搜索关键词 */
  Keyword?: string;
  /** 过滤条件 */
  Filters?: Filter[];
}

declare interface DescribeCloudNativeAPIGatewayAIServiceSourceListResponse {
  /** MCP Server 列表结果 */
  Result?: CNAPIGwAIServiceSourceList;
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
  /** 证书详情 */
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
  /** 资源ID */
  ResourceId?: string;
  /** 资源类型枚举值：ModelAPI： 模型APIMCPServer： MCP服务 */
  ResourceType?: string;
  /** 仅查询指定同步源产生的消费者。 */
  SyncSourceId?: string;
  /** 仅查询不属于外部同步源的消费者；不能与 SyncSourceId 同时设置。 */
  WithoutSyncSource?: boolean;
  /** 消费者来源筛选：manual / sync（小写），与现有控制面校验一致。 */
  Origin?: string;
  /** 目录消费者状态筛选：active / disabled / soft_deleted（小写）。 */
  Status?: string;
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
  /** 路由或服务的id */
  SourceId: string;
  /** 访问控制插件绑定的资源类型：route|service */
  SourceType: string;
}

declare interface DescribeCloudNativeAPIGatewayIPRestrictionResponse {
  /** 出参 */
  Result?: DescribeKongIpRestrictionResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheListRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 分页偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheListResponse {
  /** 请求结果 */
  Result?: AIGWLLMCacheConfigList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest {
  /** 网关实例 */
  GatewayId: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse {
  /** AI缓存配置汇总信息 */
  Result?: AIGWLLMCacheConfigStatistics;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
  ResourceType: string;
  /** 资源ID */
  ResourceId: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMCacheResponse {
  /** AI缓存配置 */
  Result?: AIGWLLMCacheConfig;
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

declare interface DescribeCloudNativeAPIGatewayLLMModelPriceListRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 过滤条件，Name支持Provider、PriceType、PriceUnit、CustomProviderName、CustomProviderId、SceneType；SceneType仅作分类，不改变价格唯一身份。 */
  Filters?: Filter[];
  /** 模型服务/模型供应商 关键字模糊查询 */
  Keyword?: string;
  /** 分页查询限制 */
  Limit?: number;
  /** 分页查询偏移量 */
  Offset?: number;
  /** 是否仅返回可应用官方价的单价。可选且不设置默认值；显式传入优先于旧拼写OnlyAppliableOfficialPrice，包括false。 */
  OnlyApplicableOfficialPrice?: boolean;
}

declare interface DescribeCloudNativeAPIGatewayLLMModelPriceListResponse {
  /** 模型单价配置列表查询结果 */
  Result?: AIGWLLMModelPriceListResult;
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

declare interface DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request {
  /** 网关实例 ID。可通过 DescribeCloudNativeAPIGateways 接口获取。 */
  GatewayId: string;
  /** 资源类型。取值：ModelAPI：模型 APIModelService：模型服务 */
  ResourceType: string;
  /** 资源 ID。模型 API 可通过 DescribeCloudNativeAPIGatewayLLMModelAPIs 接口获取，模型服务可通过 DescribeCloudNativeAPIGatewayLLMModelServices 接口获取。 */
  ResourceId: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response {
  /** 查询结果。未配置或配置不可读时不返回该字段。资源上仍是旧结构时，本次响应会转换成有序规则，不会改写已保存的配置。 */
  Result?: AIGWLLMParamRewriteConfigV2;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 查询起始时间戳单位：秒 */
  StartTime: number;
  /** 查询结束时间戳单位：秒 */
  EndTime: number;
  /** 聚合维度。枚举值：SecretKey：密钥Model：模型ModelAPI：模型 APIModelService：模型服务Consumer：消费者ConsumerGroup：消费者组（组织节点）网关版本不低于 3.9.8 时，ConsumerGroup 表示消费者组（组织节点），按请求发生时的组织归属查询，包含节点自身及全部下属，仅支持 CLS。更早版本的 ConsumerGroup 保留原消费者组查询。OrganizationNode 已移除，传入返回 InvalidParameterValue。可选，未传时按消费者与模型服务二维聚合。 */
  Dimension?: string;
  /** 传入 Dimension 时支持：SecretKeyId、SecretKeyName、ModelName、ModelAPIId、ModelAPIName、ModelServiceId、ModelServiceName、ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName。网关版本不低于 3.9.8 时，所有支持的 Dimension（包括可选 Dimension 未传）均支持 ConsumerGroupId、ConsumerGroupName，按请求发生时的消费者组及全部下属归属筛选历史日志，仅支持 CLS；不按当前组成员重算历史。ConsumerGroupId 必须为 UUID，允许显式查询已删除节点历史；ConsumerGroupName 从 Kong CP 当前目录按名称子串解析，包含同步、自定义、禁用及保留中的软删节点。同名节点保留各自身份。OrganizationNodeId / OrganizationNodeName 已移除，旧名称返回 InvalidParameterValue。最多 10 项，Name 不重复；新版组筛选的每项 Values 为 1～50 个非空字符串，同项多个值为 OR。名称无匹配返回空结果。未传 Dimension 时支持 ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName、ModelServiceId、ModelServiceName；新版组筛选同样走历史归属。更早版本保留原筛选及当前成员算法。Dimension=ConsumerGroup 时，组 ID 与名称对候选节点求交，名称展开数量不限 50 个；请求 Values 仍最多 50 个。其他维度按历史日志条件 AND，同一请求只计一次，名称展开每项最多 50 个节点，超过返回 InvalidParameterValue。未传 Dimension 时也按日志条件 AND，名称展开每项最多 50 个节点。 */
  Filters?: Filter[];
  /** 分页条件，每页条数 */
  Limit?: number;
  /** 分页条件，分页偏移量 */
  Offset?: number;
}

declare interface DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse {
  /** 查询Token用量明细结果 */
  Result?: AIGWLLMTokenUsageListResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 查询开始时间戳单位：秒 */
  StartTime: number;
  /** 查询结束时间戳单位：秒 */
  EndTime: number;
  /** 聚合维度。枚举值：SecretKey：密钥Model：模型ModelAPI：模型 APIModelService：模型服务Consumer：消费者ConsumerGroup：消费者组（组织节点）网关版本不低于 3.9.8 时，ConsumerGroup 表示消费者组（组织节点），按请求发生时的组织归属查询，包含节点自身及全部下属，仅支持 CLS。更早版本的 ConsumerGroup 保留原消费者组查询。OrganizationNode 已移除，传入返回 InvalidParameterValue。可选，未传时保留原汇总及 TopConsumers；传入时 TopConsumers 为 []。 */
  Dimension?: string;
  /** 传入 Dimension 时支持：SecretKeyId、SecretKeyName、ModelName、ModelAPIId、ModelAPIName、ModelServiceId、ModelServiceName、ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName。网关版本不低于 3.9.8 时，所有支持的 Dimension（包括可选 Dimension 未传）均支持 ConsumerGroupId、ConsumerGroupName，按请求发生时的消费者组及全部下属归属筛选历史日志，仅支持 CLS；不按当前组成员重算历史。ConsumerGroupId 必须为 UUID，允许显式查询已删除节点历史；ConsumerGroupName 从 Kong CP 当前目录按名称子串解析，包含同步、自定义、禁用及保留中的软删节点。同名节点保留各自身份。OrganizationNodeId / OrganizationNodeName 已移除，旧名称返回 InvalidParameterValue。最多 10 项，Name 不重复；新版组筛选的每项 Values 为 1～50 个非空字符串，同项多个值为 OR。名称无匹配返回空结果。未传 Dimension 时支持 ConsumerId、ConsumerGroupId、ConsumerGroupName；更早版本该模式仍仅支持 ConsumerId、ConsumerGroupId。更早版本组筛选保留当前成员算法。组 ID 与组名称分别生成历史日志条件并做 AND；日志同时属于不同组时仍可匹配，不能预先对节点 ID 求交。同一请求只计一次。每个名称筛选最多展开 50 个节点，超过返回 InvalidParameterValue。 */
  Filters?: Filter[];
}

declare interface DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse {
  /** 请求结果 */
  Result?: AIGWLLMTokenUsageStatisticsResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPRouteListRequest {
  /** 网关ID */
  GatewayId: string;
  /** MCP Server ID */
  ServerId: string;
  /** 分页限制 */
  Limit?: number;
  /** 分页偏移 */
  Offset?: number;
}

declare interface DescribeCloudNativeAPIGatewayMCPRouteListResponse {
  /** 路由列表信息 */
  Result?: AIGWMCPRouteListResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerACLRequest {
  /** 网关实例 ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerACLResponse {
  /** MCP 服务 ACL 列表结果 */
  Result?: AIGWMCPServerACLResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerAuthRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerAuthResponse {
  /** MCP服务认证查询结果 */
  Result?: AIGWMCPServerAuthResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerListRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 分页大小 */
  Limit: number;
  /** 分页偏移 */
  Offset: number;
  /** 密钥凭证ID */
  SecretKeyId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerListResponse {
  /** MCP Server 列表结果 */
  Result?: AIGWMCPServerList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerRequest {
  /** 云原生API网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPServerResponse {
  /** mcp server详情 */
  Result?: AIGWMCPServer;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolACLListRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP 服务ID */
  ServerId: string;
  /** 分页大小 */
  Limit: number;
  /** 分页偏移 */
  Offset: number;
  /** 搜索关键词 */
  Keyword?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolACLListResponse {
  /** MCP 服务 Tool ACL 列表结果 */
  Result?: AIGWMCPToolACLListResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolGroupRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组ID */
  GroupId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolGroupResponse {
  /** MCP Tool Group的详情 */
  Result?: AIGWToolGroup;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组ID */
  GroupId: string;
  /** 搜索的关键字 */
  Keyword?: string;
  /** 分页参数 */
  Limit?: number;
  /** 分页参数 */
  Offset?: number;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse {
  /** 查询结果 */
  Result?: AIGWToolGroupToolListResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Server ID */
  MCPServerId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse {
  /** 导入任务的进度 */
  Result?: CNAPIGwMCPToolImportTaskResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolListRequest {
  /** 实例 id */
  GatewayId: string;
  /** MCP服务 id */
  ServerId: string;
  /** 条数取值范围：[1, 100] */
  Limit: number;
  /** 开始位置取值范围：[1, 100000] */
  Offset: number;
  /** 过滤Tool类型（不传为不过滤）枚举值：DB： 数据库表映射HTTP： 其余 */
  Type?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolListResponse {
  /** tool 列表 */
  Result?: CNAPIGwMCPToolList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCP Server id */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolVersionListRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** 分页查询limit */
  Limit?: number;
  /** 分页查询偏移 */
  Offset?: number;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolVersionListResponse {
  /** tool版本列表 */
  Result?: AIGWMCPToolVersionList;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolVersionRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** tool版本id */
  ToolVersion: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolVersionResponse {
  /** tool版本的json snapshot */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest {
  /** OpenAPI文件内容 */
  Content: string;
  /** 文件内容格式 */
  Format: string;
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Server ID */
  MCPServerId: string;
}

declare interface DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse {
  /** 解析结果 */
  Result?: CNAPIGwParseMCPToolsResult;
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

declare interface ModifyAIGWLLMModelAPIIPRestrictionRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 模型 API ID */
  ModelAPIId: string;
  /** 是否启用 IP 黑白名单。省略时默认启用；传 false 表示关闭。启用时须同时传入 RestrictionType 和 AddressList。 */
  Enable?: boolean;
  /** 限制类型枚举值：whiteList： 白名单blackList： 黑名单 */
  RestrictionType?: string;
  /** IP 或 CIDR 列表，每项须为合法 IP/CIDR（支持 IPv4/IPv6），长度 [1,400] */
  AddressList?: string[];
}

declare interface ModifyAIGWLLMModelAPIIPRestrictionResponse {
  /** 结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAIGWMAGRequest {
  /** 网关实例id */
  GatewayId: string;
  /** MAG ID */
  MagId: string;
  /** MAG名称 */
  Name: string;
  /** 模型名称列表 */
  ModelNames: string[];
  /** MAG描述 */
  Description?: string;
  /** 模型和供应商明细 */
  AllowedModels?: AIGWAllowedModel[];
}

declare interface ModifyAIGWMAGResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayAIQuotaRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 配额id */
  Id: string;
  /** 配额类型枚举值：RequestCount： 请求数TotalToken： token 数Cost： 成本 */
  QuotaType?: string;
  /** 配额周期单位枚举值：Day： 天Week： 周Month： 月 */
  PeriodUnit?: string;
  /** 配额 */
  QuotaLimit?: number;
  /** 启用 */
  Enabled?: boolean;
  /** 配额超限行为枚举值：Reject： 拒绝请求AllowOverage： 允许超支 */
  ExceedAction?: string;
  /** 缓存是否计入 */
  CacheHitStat?: string;
  /** 某资源的子资源范围枚举值：All： 某资源的全部子资源Specified： 某资源的指定子资源默认值：AllScope 切换时必传（All / Specified）；不传表示不切换 */
  Scope?: string;
  /** 资源名称枚举值：ModelService： 模型服务 */
  SubResourceType?: string;
  /** 子资源信息 */
  SubResources?: AIGWQuotaSubItem[];
  /** 是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。 */
  SetExceedPercentage?: boolean;
  /** 超量百分比，仅 Consumer 开启 SetExceedPercentage 时设置，范围 1～100；ConsumerGroup 不支持超量百分比。 */
  ExceedPercentage?: number;
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverEnabled?: boolean;
  /** 月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。 */
  QuotaCarryOverLimit?: number;
}

declare interface ModifyCloudNativeAPIGatewayAIQuotaResponse {
  /** 修改配额响应结果 */
  Result?: AIGWModifyAIQuotaResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayAIServiceSourceRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 服务来源名字 */
  SourceName: string;
  /** 服务来源类型枚举值：Registry： 普通注册中心MCPRegistry： MCP注册中心DNS： 域名服务 */
  SourceType?: string;
  /** 服务来源id */
  SourceId?: string;
  /** 描述 */
  Description?: string;
  /** 来源信息 */
  SourceInfo?: CNAPIGwAIServiceSourceInfo;
}

declare interface ModifyCloudNativeAPIGatewayAIServiceSourceResponse {
  /** 修改服务来源返回结果 */
  Result?: AIGWModifyAIServiceSourceResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayCertificateRequest {
  /** 网关实例ID，格式如 gateway-xxxxxxxx。可通过DescribeCloudNativeAPIGateways接口获取。 */
  GatewayId: string;
  /** 证书ID，用于唯一标识一个证书。可通过DescribeCloudNativeAPIGatewayCertificates接口获取。 */
  Id: string;
  /** SSL平台证书ID，当CertSource为ssl时必填。可在SSL证书管理控制台获取证书ID。 */
  CertId?: string;
  /** 证书来源类型：- ssl：SSL平台证书（默认值），需同时提供CertId- native：自定义证书，需同时提供Key和Crt */
  CertSource?: string;
  /** 证书PEM格式的公钥内容，当CertSource为native时必填。需包含完整的证书链（含BEGIN CERTIFICATE和END CERTIFICATE标记）。 */
  Crt?: string;
  /** 证书私钥内容，当CertSource为native时必填。需包含完整的私钥内容（含BEGIN PRIVATE KEY/END PRIVATE KEY或BEGIN RSA PRIVATE KEY/END RSA PRIVATE KEY标记）。 */
  Key?: string;
  /** 绑定的域名列表（已废弃）。如需修改证书的绑定域名，请使用UpdateCloudNativeAPIGatewayCertificateInfo接口。 */
  BindDomains?: string[];
  /** 证书名称（已废弃）。如需修改证书名称，请使用UpdateCloudNativeAPIGatewayCertificateInfo接口。 */
  Name?: string;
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
  /** 消费者优先级枚举值：High： 高优Medium： 中优Low： 低优 */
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

declare interface ModifyCloudNativeAPIGatewayLLMModelPriceRequest {
  /** 网关实例Id */
  GatewayId: string;
  /** 模型单价配置Id */
  Id?: number;
  /** 模型单价配置UUID */
  ModelPriceId?: string;
  /** 模型输入单价 */
  InputPrice?: string;
  /** 模型输出单价 */
  OutputPrice?: string;
  /** 单价类型支持 Fixed、Tiered、TimeBased，多模态计价仅支持 Fixed。 */
  PriceType?: string;
  /** 计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。 */
  PriceUnit?: string;
  /** 货币单位，当前只支持CNY枚举值：CNY： 人民币 */
  Currency?: string;
  /** 模型命中缓存输入单价 */
  CachedInputPrice?: string;
  /** 模型阶梯价配置 */
  Tiers?: AIGWLLMModelPriceTier[];
  /** 模型供应商type */
  Provider?: string;
  /** 模型名称 */
  ModelName?: string;
  /** 自定义模型供应商名称 */
  CustomProviderName?: string;
  /** 自定义供应商 ID。只有 provider- 前缀才绑定；不传或空串表示不绑定。其他取值忽略，不落库、不下发。 */
  CustomProviderId?: string;
  /** 额外信息列表 */
  ExtParams?: KeyValue[];
  /** 分时段计费单价配置 */
  TimePeriods?: AIGWModelPriceTimePeriodItem[];
  /** 分时段计费为命中任一时段时的默认单价 */
  DefaultPrice?: AIGWModelPriceDefaultPrice;
  /** 已有多模态单价的模型场景，传入时须与原值一致。 */
  SceneType?: string;
  /** 已有多模态单价绑定的目录 ID，传入时须与原值一致。 */
  CatalogId?: string;
  /** 已有多模态单价绑定的目录版本，传入时须与原值一致。 */
  CatalogVersion?: number;
  /** 传入时用 1 至 256 个目录计费项完整替换原列表，序列化后最多 65535 字节。 */
  PriceItems?: AIGWLLMModelPriceBillingItem[];
}

declare interface ModifyCloudNativeAPIGatewayLLMModelPriceResponse {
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
  /** 参数改写规则 */
  ModelRewriteRules?: AIGWModelRewriteRule[];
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
  /** 自定义供应商名称 */
  CustomProviderName?: string;
  /** 模型自定义供应商 ID */
  CustomProviderId?: string;
  /** 负载均衡配置 */
  LoadBalanceConfig?: AIGWLoadBalanceConfig;
  /** 智能负载均衡配置 */
  SmartBalance?: AIGWSmartBalanceConfig;
  /** 内容长度限制配置 */
  LengthLimitConfig?: AIGWLengthLimitConfig;
}

declare interface ModifyCloudNativeAPIGatewayLLMModelServiceResponse {
  /** 是否成功 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request {
  /** 网关Id */
  GatewayId: string;
  /** 资源类型枚举值：ModelAPI： 模型API */
  ResourceType: string;
  /** 资源Id */
  ResourceId: string;
  /** 参数改写配置 */
  Config: AIGWLLMParamRewriteConfigV2;
}

declare interface ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPRouteRequest {
  /** 网关ID */
  GatewayId: string;
  /** Route ID */
  RouteId: string;
  /** MCP Server ID */
  ServerId: string;
  /** 描述 */
  Description?: string;
  /** Header 匹配规则 */
  HeaderMatch?: AIGWHeaderRule[];
  /** http method */
  Methods?: string[];
  /** 路径 */
  Path?: string;
  /** 匹配规则枚举值：Exact： 精确Prefix： 前缀Regex： 正则 */
  PathMatchType?: string;
  /** 路由优先级 */
  Priority?: number;
}

declare interface ModifyCloudNativeAPIGatewayMCPRouteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPRouteStatusRequest {
  /** 网关ID */
  GatewayId: string;
  /** 路由ID */
  RouteId: string;
  /** MCP Server ID */
  ServerId: string;
  /** 启用/禁用状态枚举值：Enabled： 启用Disabled： 禁用 */
  Status: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPRouteStatusResponse {
  /** 操作结果 */
  Result?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerACLRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
  /** ACL类型枚举值：None： 不开启Allow： 白名单Deny： 黑名单默认值：None */
  ACLType: string;
  /** 需要关联的消费者ID列表 */
  ACLConsumerIds?: string[];
  /** 需要关联的消费者组ID列表 */
  ACLConsumerGroupIds?: string[];
}

declare interface ModifyCloudNativeAPIGatewayMCPServerACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerAuthRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
  /** 认证类型枚举值：None： 无认证ApiKey： API Key认证 */
  AuthType: string;
  /** JWT认证配置 */
  JWTAuthConfig?: AIGWJWTAuthPluginConfig;
  /** OAuth认证配置 */
  OAuthAuthConfig?: AIGWOAuthAuthPluginConfig;
  /** OIDC认证配置 */
  OIDCAuthConfig?: AIGWOIDCAuthPluginConfig;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerAuthResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 展示名字 */
  DisplayName: string;
  /** 服务 id */
  ServerId: string;
  /** 后端类型枚举值：MCPRegistry： mcp 注册中心Registry： 普通注册中心HostIP： 域名或ipVirtualMCPServer： 虚拟MCPServerDNS： 私有域名Kubernetes： Kubernetes服务Database： 数据库 */
  UpstreamType: string;
  /** 超时时间，单位ms，最大60000 */
  Timeout?: number;
  /** 重试次数，最大3次 */
  RetryCount?: number;
  /** 注册中心来源信息 */
  UpstreamInfo?: AIGWMCPUpstreamInfo;
  /** 会话配置 */
  SessionConfig?: AIGWMCPSessionConfig;
  /** 描述 */
  Description?: string;
  /** 是否启用健康检查 */
  EnableHealthCheck?: boolean;
  /** 健康检查配置 */
  HealthCheck?: AIGWHealthCheckSetting;
  /** 是否开启保留原Host功能 */
  PreserveHost?: boolean;
  /** 日志配置 */
  LogConfig?: AIGWLogConfig;
  /** 服务级参数改写配置 */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig;
  /** Rest2MCP类型服务，响应格式枚举值：application/json： json格式text/event-stream： 流式传输 */
  ResponseContentType?: string;
  /** 数据库映射配置 */
  MappingConfig?: AIGWDBMappingConfig;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerStatusRequest {
  /** 实例 ID */
  GatewayId: string;
  /** mcp server id */
  ServerId: string;
  /** mcp server状态枚举值：Online： 上线Offline： 下线 */
  Status: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPServerStatusResponse {
  /** 创建结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolACLRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP服务ID */
  ServerId: string;
  /** MCP工具ID */
  ToolId: string;
  /** 鉴权类型枚举值：None： 继承server鉴权类型Allow： 白名单Deny： 黑名单 */
  ACLType: string;
  /** 需要关联的消费者ID列表 */
  ACLConsumerIds?: string[];
  /** 需要关联的消费者组ID列表 */
  ACLConsumerGroupIds?: string[];
}

declare interface ModifyCloudNativeAPIGatewayMCPToolACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolGroupRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组ID */
  GroupId: string;
  /** MCP Tool分组的命名冲突处理策略 */
  ConflictStrategy?: string;
  /** MCP Tool分组的描述 */
  Description?: string;
  /** MCP Tool分组的展示名称 */
  DisplayName?: string;
  /** MCP Tool分组内的工具数量上限 */
  ToolCountLimit?: number;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolGroupResponse {
  /** 修改结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** 工具名字 */
  Name: string;
  /** 路径 */
  Path: string;
  /** 报文格式 */
  ContentType: string;
  /** 请求方法枚举值：GET： GETPUT： PUTPOST： POSTDELETE： DELETEPATCH： PATCH */
  Method: string;
  /** 展示 */
  DisplayName?: string;
  /** 输入参数 */
  InputParams?: CNAPIGwMCPToolParam[];
  /** 描述 */
  Description?: string;
  /** tool版本 */
  ToolVersion?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolStatusRequest {
  /** 实例 ID */
  GatewayId: string;
  /** mcp server id */
  ServerId: string;
  /** mcp tool 状态枚举值：Enable： 启用Disable： 禁用 */
  Status: string;
  /** mcp tool id */
  ToolId: string;
}

declare interface ModifyCloudNativeAPIGatewayMCPToolStatusResponse {
  /** 创建结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewayRequest {
  /** 云原生API网关实例ID。 */
  GatewayId: string;
  /** 是否开启实例删除保护,默认false */
  DeleteProtect?: boolean;
  /** 云原生API网关描述信息, 最多支持120个字符。 */
  Description?: string;
  /** 是否开启 CLS 日志。暂时取值只能是 true，即只能从关闭状态变成开启状态。 */
  EnableCls?: boolean;
  /** 公网计费模式。可选取值 BANDWIDTH | TRAFFIC ，表示按带宽和按流量计费。 */
  InternetPayMode?: string;
  /** 云原生API网关名字, 最多支持60个字符。 */
  Name?: string;
}

declare interface ModifyCloudNativeAPIGatewayResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCloudNativeAPIGatewaySecretKeyRequest {
  /** 实例 ID */
  GatewayId: string;
  /** 密钥名字 */
  Name: string;
  /** 密钥id */
  SecretKeyId: string;
  /** 描述,200字以内 */
  Description?: string;
}

declare interface ModifyCloudNativeAPIGatewaySecretKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveAIGWAuthResourceFromConsumerRequest {
  /** 消费者ID */
  ConsumerId: string;
  /** 网关实例ID */
  GatewayId: string;
  /** 资源ID列表 */
  ResourceIds: string[];
  /** 资源类型枚举值：ModelAPI： 模型APIMCPServer： MCP服务 */
  ResourceType: string;
}

declare interface RemoveAIGWAuthResourceFromConsumerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveAIGWConsumerAuthFromResourceRequest {
  /** 消费者ID列表 */
  ConsumerIds: string[];
  /** 网关实例ID */
  GatewayId: string;
  /** 资源ID */
  ResourceId: string;
  /** 资源类型枚举值：ModelAPI： 模型APIMCPServer： MCP服务 */
  ResourceType: string;
}

declare interface RemoveAIGWConsumerAuthFromResourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest {
  /** 分组id */
  ConsumerGroupId: string;
  /** 网关实例id */
  GatewayId: string;
  /** 资源ID列表 */
  ResourceIds: string[];
  /** 资源类型- ModelAPI: 模型API */
  ResourceType: string;
}

declare interface RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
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

declare interface RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Tool分组的ID */
  GroupId: string;
  /** 待移除的Tools的ID */
  ToolIdList: string[];
}

declare interface RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse {
  /** Tool移除结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RollbackCloudNativeAPIGatewayMCPToolVersionRequest {
  /** 网关实例 id */
  GatewayId: string;
  /** MCPserverId */
  ServerId: string;
  /** 工具 id */
  ToolId: string;
  /** mcp tool版本 */
  ToolVersion: string;
}

declare interface RollbackCloudNativeAPIGatewayMCPToolVersionResponse {
  /** 操作结果 */
  Result?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindCloudNativeAPIGatewaySecretKeyRequest {
  /** 网关实例id */
  GatewayId: string;
  /** 资源类型 */
  ResourceType: string;
  /** 资源ID，当前最多支持一个 */
  ResourceIds: string[];
  /** 密钥id */
  SecretKeyId: string;
}

declare interface UnbindCloudNativeAPIGatewaySecretKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCloudNativeAPIGatewayMCPToolsRequest {
  /** 网关实例ID */
  GatewayId: string;
  /** MCP Server ID */
  MCPServerId: string;
  /** 待导入的MCP Tools列表 */
  Tools: CNAPIGwMCPTool[];
}

declare interface UpdateCloudNativeAPIGatewayMCPToolsResponse {
  /** 导入任务的ID */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Cngw 云原生智能网关} */
declare interface Cngw {
  (): Versions;
  /** 为消费者批量添加AI网关资源授权 {@link AddAIGWAuthResourceToConsumerRequest} {@link AddAIGWAuthResourceToConsumerResponse} */
  AddAIGWAuthResourceToConsumer(data: AddAIGWAuthResourceToConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<AddAIGWAuthResourceToConsumerResponse>;
  /** 为AI网关资源添加消费者认证授权 {@link AddAIGWConsumerAuthToResourceRequest} {@link AddAIGWConsumerAuthToResourceResponse} */
  AddAIGWConsumerAuthToResource(data: AddAIGWConsumerAuthToResourceRequest, config?: AxiosRequestConfig): AxiosPromise<AddAIGWConsumerAuthToResourceResponse>;
  /** 消费者组添加授权资源 {@link AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest} {@link AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse} */
  AddCloudNativeAPIGatewayAuthResourceToConsumerGroup(data: AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse>;
  /** 添加AI网关消费者组授权 {@link AddCloudNativeAPIGatewayConsumerGroupAuthRequest} {@link AddCloudNativeAPIGatewayConsumerGroupAuthResponse} */
  AddCloudNativeAPIGatewayConsumerGroupAuth(data: AddCloudNativeAPIGatewayConsumerGroupAuthRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayConsumerGroupAuthResponse>;
  /** AI网关添加消费者到消费者组 {@link AddCloudNativeAPIGatewayConsumerInGroupRequest} {@link AddCloudNativeAPIGatewayConsumerInGroupResponse} */
  AddCloudNativeAPIGatewayConsumerInGroup(data: AddCloudNativeAPIGatewayConsumerInGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayConsumerInGroupResponse>;
  /** MCP Tool分组增加Tools {@link AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest} {@link AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse} */
  AddCloudNativeAPIGatewayToolsToMCPToolGroup(data: AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse>;
  /** 创建或修改模型API缓存策略 {@link ApplyCloudNativeAPIGatewayLLMCacheRequest} {@link ApplyCloudNativeAPIGatewayLLMCacheResponse} */
  ApplyCloudNativeAPIGatewayLLMCache(data: ApplyCloudNativeAPIGatewayLLMCacheRequest, config?: AxiosRequestConfig): AxiosPromise<ApplyCloudNativeAPIGatewayLLMCacheResponse>;
  /** 绑定AI网关密钥 {@link BindCloudNativeAPIGatewaySecretKeyRequest} {@link BindCloudNativeAPIGatewaySecretKeyResponse} */
  BindCloudNativeAPIGatewaySecretKey(data: BindCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<BindCloudNativeAPIGatewaySecretKeyResponse>;
  /** 检查AI网关配额配置是否冲突 {@link CheckCloudNativeAPIGatewayAIQuotaConflictRequest} {@link CheckCloudNativeAPIGatewayAIQuotaConflictResponse} */
  CheckCloudNativeAPIGatewayAIQuotaConflict(data: CheckCloudNativeAPIGatewayAIQuotaConflictRequest, config?: AxiosRequestConfig): AxiosPromise<CheckCloudNativeAPIGatewayAIQuotaConflictResponse>;
  /** 检查MCP路由规则是否重复 {@link CheckCloudNativeAPIGatewayMCPRouteMatchRequest} {@link CheckCloudNativeAPIGatewayMCPRouteMatchResponse} */
  CheckCloudNativeAPIGatewayMCPRouteMatch(data: CheckCloudNativeAPIGatewayMCPRouteMatchRequest, config?: AxiosRequestConfig): AxiosPromise<CheckCloudNativeAPIGatewayMCPRouteMatchResponse>;
  /** 检查mcp tool版本是否存在 {@link CheckCloudNativeAPIGatewayMCPToolVersionExistRequest} {@link CheckCloudNativeAPIGatewayMCPToolVersionExistResponse} */
  CheckCloudNativeAPIGatewayMCPToolVersionExist(data: CheckCloudNativeAPIGatewayMCPToolVersionExistRequest, config?: AxiosRequestConfig): AxiosPromise<CheckCloudNativeAPIGatewayMCPToolVersionExistResponse>;
  /** 对比两个mcp tool版本 {@link CompareCloudNativeAPIGatewayMCPToolVersionRequest} {@link CompareCloudNativeAPIGatewayMCPToolVersionResponse} */
  CompareCloudNativeAPIGatewayMCPToolVersion(data: CompareCloudNativeAPIGatewayMCPToolVersionRequest, config?: AxiosRequestConfig): AxiosPromise<CompareCloudNativeAPIGatewayMCPToolVersionResponse>;
  /** 创建自定义安全护栏策略 {@link CreateAIGWCustomGuardrailPolicyRequest} {@link CreateAIGWCustomGuardrailPolicyResponse} */
  CreateAIGWCustomGuardrailPolicy(data: CreateAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIGWCustomGuardrailPolicyResponse>;
  /** 创建AI网关AUTO路由推荐 {@link CreateAIGWLLMAutoRouteRecommendationRequest} {@link CreateAIGWLLMAutoRouteRecommendationResponse} */
  CreateAIGWLLMAutoRouteRecommendation(data: CreateAIGWLLMAutoRouteRecommendationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIGWLLMAutoRouteRecommendationResponse>;
  /** 创建AI网关模型访问组 {@link CreateAIGWMAGRequest} {@link CreateAIGWMAGResponse} */
  CreateAIGWMAG(data: CreateAIGWMAGRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIGWMAGResponse>;
  /** 创建云原生API网关实例 {@link CreateCloudNativeAPIGatewayRequest} {@link CreateCloudNativeAPIGatewayResponse} */
  CreateCloudNativeAPIGateway(data: CreateCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayResponse>;
  /** 创建AI网关配额配置 {@link CreateCloudNativeAPIGatewayAIQuotaRequest} {@link CreateCloudNativeAPIGatewayAIQuotaResponse} */
  CreateCloudNativeAPIGatewayAIQuota(data: CreateCloudNativeAPIGatewayAIQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayAIQuotaResponse>;
  /** 云原生网关新建AI服务来源 {@link CreateCloudNativeAPIGatewayAIServiceSourceRequest} {@link CreateCloudNativeAPIGatewayAIServiceSourceResponse} */
  CreateCloudNativeAPIGatewayAIServiceSource(data: CreateCloudNativeAPIGatewayAIServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayAIServiceSourceResponse>;
  /** 创建云原生网关证书 {@link CreateCloudNativeAPIGatewayCertificateRequest} {@link CreateCloudNativeAPIGatewayCertificateResponse} */
  CreateCloudNativeAPIGatewayCertificate(data: CreateCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayCertificateResponse>;
  /** 创建AI网关消费者 {@link CreateCloudNativeAPIGatewayConsumerRequest} {@link CreateCloudNativeAPIGatewayConsumerResponse} */
  CreateCloudNativeAPIGatewayConsumer(data: CreateCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayConsumerResponse>;
  /** 创建AI网关消费者分组 {@link CreateCloudNativeAPIGatewayConsumerGroupRequest} {@link CreateCloudNativeAPIGatewayConsumerGroupResponse} */
  CreateCloudNativeAPIGatewayConsumerGroup(data: CreateCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 创建 AI 网关模型 API {@link CreateCloudNativeAPIGatewayLLMModelAPIRequest} {@link CreateCloudNativeAPIGatewayLLMModelAPIResponse} */
  CreateCloudNativeAPIGatewayLLMModelAPI(data: CreateCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 创建 LLM 模型 API 和模型服务关联关系 {@link CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest} {@link CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse} */
  CreateCloudNativeAPIGatewayLLMModelAPIBindModelService(data: CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse>;
  /** AI网关新建模型单价配置 {@link CreateCloudNativeAPIGatewayLLMModelPriceRequest} {@link CreateCloudNativeAPIGatewayLLMModelPriceResponse} */
  CreateCloudNativeAPIGatewayLLMModelPrice(data: CreateCloudNativeAPIGatewayLLMModelPriceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelPriceResponse>;
  /** 创建 LLM 模型服务 {@link CreateCloudNativeAPIGatewayLLMModelServiceRequest} {@link CreateCloudNativeAPIGatewayLLMModelServiceResponse} */
  CreateCloudNativeAPIGatewayLLMModelService(data: CreateCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 新建mcp路由 {@link CreateCloudNativeAPIGatewayMCPRouteRequest} {@link CreateCloudNativeAPIGatewayMCPRouteResponse} */
  CreateCloudNativeAPIGatewayMCPRoute(data: CreateCloudNativeAPIGatewayMCPRouteRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayMCPRouteResponse>;
  /** AI网关新建MCP服务 {@link CreateCloudNativeAPIGatewayMCPServerRequest} {@link CreateCloudNativeAPIGatewayMCPServerResponse} */
  CreateCloudNativeAPIGatewayMCPServer(data: CreateCloudNativeAPIGatewayMCPServerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayMCPServerResponse>;
  /** AI网关新建MCP Tool {@link CreateCloudNativeAPIGatewayMCPToolRequest} {@link CreateCloudNativeAPIGatewayMCPToolResponse} */
  CreateCloudNativeAPIGatewayMCPTool(data: CreateCloudNativeAPIGatewayMCPToolRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayMCPToolResponse>;
  /** 创建MCP tool分组 {@link CreateCloudNativeAPIGatewayMCPToolGroupRequest} {@link CreateCloudNativeAPIGatewayMCPToolGroupResponse} */
  CreateCloudNativeAPIGatewayMCPToolGroup(data: CreateCloudNativeAPIGatewayMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewayMCPToolGroupResponse>;
  /** 创建AI网关密钥 {@link CreateCloudNativeAPIGatewaySecretKeyRequest} {@link CreateCloudNativeAPIGatewaySecretKeyResponse} */
  CreateCloudNativeAPIGatewaySecretKey(data: CreateCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCloudNativeAPIGatewaySecretKeyResponse>;
  /** 创建或编辑云原生网关访问控制 {@link CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest} {@link CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse} */
  CreateOrModifyCloudNativeAPIGatewayIPRestriction(data: CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 删除自定义安全护栏策略 {@link DeleteAIGWCustomGuardrailPolicyRequest} {@link DeleteAIGWCustomGuardrailPolicyResponse} */
  DeleteAIGWCustomGuardrailPolicy(data: DeleteAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIGWCustomGuardrailPolicyResponse>;
  /** 删除 AI 网关自定义模型 {@link DeleteAIGWLLMCustomModelRequest} {@link DeleteAIGWLLMCustomModelResponse} */
  DeleteAIGWLLMCustomModel(data: DeleteAIGWLLMCustomModelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIGWLLMCustomModelResponse>;
  /** 删除AI网关模型访问组 {@link DeleteAIGWMAGRequest} {@link DeleteAIGWMAGResponse} */
  DeleteAIGWMAG(data: DeleteAIGWMAGRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIGWMAGResponse>;
  /** 删除云原生API网关实例 {@link DeleteCloudNativeAPIGatewayRequest} {@link DeleteCloudNativeAPIGatewayResponse} */
  DeleteCloudNativeAPIGateway(data: DeleteCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayResponse>;
  /** 删除AI网关配额配置 {@link DeleteCloudNativeAPIGatewayAIQuotaRequest} {@link DeleteCloudNativeAPIGatewayAIQuotaResponse} */
  DeleteCloudNativeAPIGatewayAIQuota(data: DeleteCloudNativeAPIGatewayAIQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayAIQuotaResponse>;
  /** 删除云原生网关AI服务来源 {@link DeleteCloudNativeAPIGatewayAIServiceSourceRequest} {@link DeleteCloudNativeAPIGatewayAIServiceSourceResponse} */
  DeleteCloudNativeAPIGatewayAIServiceSource(data: DeleteCloudNativeAPIGatewayAIServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayAIServiceSourceResponse>;
  /** 删除云原生网关证书 {@link DeleteCloudNativeAPIGatewayCertificateRequest} {@link DeleteCloudNativeAPIGatewayCertificateResponse} */
  DeleteCloudNativeAPIGatewayCertificate(data: DeleteCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayCertificateResponse>;
  /** 删除AI网关消费者 {@link DeleteCloudNativeAPIGatewayConsumerRequest} {@link DeleteCloudNativeAPIGatewayConsumerResponse} */
  DeleteCloudNativeAPIGatewayConsumer(data: DeleteCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayConsumerResponse>;
  /** 删除AI网关消费者组 {@link DeleteCloudNativeAPIGatewayConsumerGroupRequest} {@link DeleteCloudNativeAPIGatewayConsumerGroupResponse} */
  DeleteCloudNativeAPIGatewayConsumerGroup(data: DeleteCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 删除云原生网关访问控制 {@link DeleteCloudNativeAPIGatewayIPRestrictionRequest} {@link DeleteCloudNativeAPIGatewayIPRestrictionResponse} */
  DeleteCloudNativeAPIGatewayIPRestriction(data: DeleteCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 删除模型API缓存策略 {@link DeleteCloudNativeAPIGatewayLLMCacheRequest} {@link DeleteCloudNativeAPIGatewayLLMCacheResponse} */
  DeleteCloudNativeAPIGatewayLLMCache(data: DeleteCloudNativeAPIGatewayLLMCacheRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMCacheResponse>;
  /** 删除 LLM 模型 API {@link DeleteCloudNativeAPIGatewayLLMModelAPIRequest} {@link DeleteCloudNativeAPIGatewayLLMModelAPIResponse} */
  DeleteCloudNativeAPIGatewayLLMModelAPI(data: DeleteCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 删除 LLM 模型 API 和模型服务关联关系 {@link DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest} {@link DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse} */
  DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService(data: DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse>;
  /** AI网关删除LLM模型单价配置 {@link DeleteCloudNativeAPIGatewayLLMModelPriceRequest} {@link DeleteCloudNativeAPIGatewayLLMModelPriceResponse} */
  DeleteCloudNativeAPIGatewayLLMModelPrice(data: DeleteCloudNativeAPIGatewayLLMModelPriceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelPriceResponse>;
  /** 删除 LLM 模型服务 {@link DeleteCloudNativeAPIGatewayLLMModelServiceRequest} {@link DeleteCloudNativeAPIGatewayLLMModelServiceResponse} */
  DeleteCloudNativeAPIGatewayLLMModelService(data: DeleteCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 删除mcp路由 {@link DeleteCloudNativeAPIGatewayMCPRouteRequest} {@link DeleteCloudNativeAPIGatewayMCPRouteResponse} */
  DeleteCloudNativeAPIGatewayMCPRoute(data: DeleteCloudNativeAPIGatewayMCPRouteRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayMCPRouteResponse>;
  /** AI网关删除MCP服务 {@link DeleteCloudNativeAPIGatewayMCPServerRequest} {@link DeleteCloudNativeAPIGatewayMCPServerResponse} */
  DeleteCloudNativeAPIGatewayMCPServer(data: DeleteCloudNativeAPIGatewayMCPServerRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayMCPServerResponse>;
  /** 删除AI网关MCP Tool {@link DeleteCloudNativeAPIGatewayMCPToolRequest} {@link DeleteCloudNativeAPIGatewayMCPToolResponse} */
  DeleteCloudNativeAPIGatewayMCPTool(data: DeleteCloudNativeAPIGatewayMCPToolRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayMCPToolResponse>;
  /** 删除 MCP Tool分组 {@link DeleteCloudNativeAPIGatewayMCPToolGroupRequest} {@link DeleteCloudNativeAPIGatewayMCPToolGroupResponse} */
  DeleteCloudNativeAPIGatewayMCPToolGroup(data: DeleteCloudNativeAPIGatewayMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayMCPToolGroupResponse>;
  /** 删除mcp tool版本 {@link DeleteCloudNativeAPIGatewayMCPToolVersionRequest} {@link DeleteCloudNativeAPIGatewayMCPToolVersionResponse} */
  DeleteCloudNativeAPIGatewayMCPToolVersion(data: DeleteCloudNativeAPIGatewayMCPToolVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewayMCPToolVersionResponse>;
  /** 删除AI网关密钥 {@link DeleteCloudNativeAPIGatewaySecretKeyRequest} {@link DeleteCloudNativeAPIGatewaySecretKeyResponse} */
  DeleteCloudNativeAPIGatewaySecretKey(data: DeleteCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCloudNativeAPIGatewaySecretKeyResponse>;
  /** 查询消费者组配额分配建议 {@link DescribeAIGWConsumerGroupAIQuotaAllocationRequest} {@link DescribeAIGWConsumerGroupAIQuotaAllocationResponse} */
  DescribeAIGWConsumerGroupAIQuotaAllocation(data: DescribeAIGWConsumerGroupAIQuotaAllocationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWConsumerGroupAIQuotaAllocationResponse>;
  /** 查询消费者组关联配额列表 {@link DescribeAIGWConsumerGroupAIQuotaListRequest} {@link DescribeAIGWConsumerGroupAIQuotaListResponse} */
  DescribeAIGWConsumerGroupAIQuotaList(data: DescribeAIGWConsumerGroupAIQuotaListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWConsumerGroupAIQuotaListResponse>;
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
  /** 查询模型 API 的 IP 黑白名单 {@link DescribeAIGWLLMModelAPIIPRestrictionRequest} {@link DescribeAIGWLLMModelAPIIPRestrictionResponse} */
  DescribeAIGWLLMModelAPIIPRestriction(data: DescribeAIGWLLMModelAPIIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWLLMModelAPIIPRestrictionResponse>;
  /** 查询AI网关多模态模型计费目录 {@link DescribeAIGWLLMModelBillingCatalogsRequest} {@link DescribeAIGWLLMModelBillingCatalogsResponse} */
  DescribeAIGWLLMModelBillingCatalogs(data: DescribeAIGWLLMModelBillingCatalogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWLLMModelBillingCatalogsResponse>;
  /** 查询AI网关模型访问组详情 {@link DescribeAIGWMAGRequest} {@link DescribeAIGWMAGResponse} */
  DescribeAIGWMAG(data: DescribeAIGWMAGRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWMAGResponse>;
  /** 查询AI网关模型访问组列表 {@link DescribeAIGWMAGListRequest} {@link DescribeAIGWMAGListResponse} */
  DescribeAIGWMAGList(data: DescribeAIGWMAGListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIGWMAGListResponse>;
  /** 查询云原生网关服务和路由列表 {@link DescribeCNGWServicesWithRoutesRequest} {@link DescribeCNGWServicesWithRoutesResponse} */
  DescribeCNGWServicesWithRoutes(data: DescribeCNGWServicesWithRoutesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCNGWServicesWithRoutesResponse>;
  /** 获取云原生API网关实例信息 {@link DescribeCloudNativeAPIGatewayRequest} {@link DescribeCloudNativeAPIGatewayResponse} */
  DescribeCloudNativeAPIGateway(data: DescribeCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayResponse>;
  /** 查询AI配额配置详情 {@link DescribeCloudNativeAPIGatewayAIQuotaRequest} {@link DescribeCloudNativeAPIGatewayAIQuotaResponse} */
  DescribeCloudNativeAPIGatewayAIQuota(data: DescribeCloudNativeAPIGatewayAIQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayAIQuotaResponse>;
  /** 查询AI网关配额配置列表 {@link DescribeCloudNativeAPIGatewayAIQuotaListRequest} {@link DescribeCloudNativeAPIGatewayAIQuotaListResponse} */
  DescribeCloudNativeAPIGatewayAIQuotaList(data: DescribeCloudNativeAPIGatewayAIQuotaListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayAIQuotaListResponse>;
  /** 查询云原生网关AI服务来源 {@link DescribeCloudNativeAPIGatewayAIServiceSourceListRequest} {@link DescribeCloudNativeAPIGatewayAIServiceSourceListResponse} */
  DescribeCloudNativeAPIGatewayAIServiceSourceList(data: DescribeCloudNativeAPIGatewayAIServiceSourceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayAIServiceSourceListResponse>;
  /** 查询云原生网关单个证书详情 {@link DescribeCloudNativeAPIGatewayCertificateDetailsRequest} {@link DescribeCloudNativeAPIGatewayCertificateDetailsResponse} */
  DescribeCloudNativeAPIGatewayCertificateDetails(data: DescribeCloudNativeAPIGatewayCertificateDetailsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCertificateDetailsResponse>;
  /** 查询云原生网关证书列表 {@link DescribeCloudNativeAPIGatewayCertificatesRequest} {@link DescribeCloudNativeAPIGatewayCertificatesResponse} */
  DescribeCloudNativeAPIGatewayCertificates(data: DescribeCloudNativeAPIGatewayCertificatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayCertificatesResponse>;
  /** 查询AI网关消费者详情 {@link DescribeCloudNativeAPIGatewayConsumerRequest} {@link DescribeCloudNativeAPIGatewayConsumerResponse} */
  DescribeCloudNativeAPIGatewayConsumer(data: DescribeCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerResponse>;
  /** 查询AI网关消费者分组 {@link DescribeCloudNativeAPIGatewayConsumerGroupRequest} {@link DescribeCloudNativeAPIGatewayConsumerGroupResponse} */
  DescribeCloudNativeAPIGatewayConsumerGroup(data: DescribeCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 查询云原生网关消费者分组列表 {@link DescribeCloudNativeAPIGatewayConsumerGroupListRequest} {@link DescribeCloudNativeAPIGatewayConsumerGroupListResponse} */
  DescribeCloudNativeAPIGatewayConsumerGroupList(data: DescribeCloudNativeAPIGatewayConsumerGroupListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerGroupListResponse>;
  /** 查询云原生网关消费者列表 {@link DescribeCloudNativeAPIGatewayConsumerListRequest} {@link DescribeCloudNativeAPIGatewayConsumerListResponse} */
  DescribeCloudNativeAPIGatewayConsumerList(data: DescribeCloudNativeAPIGatewayConsumerListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayConsumerListResponse>;
  /** 查询云原生网关访问控制 {@link DescribeCloudNativeAPIGatewayIPRestrictionRequest} {@link DescribeCloudNativeAPIGatewayIPRestrictionResponse} */
  DescribeCloudNativeAPIGatewayIPRestriction(data: DescribeCloudNativeAPIGatewayIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayIPRestrictionResponse>;
  /** 查询模型API缓存策略 {@link DescribeCloudNativeAPIGatewayLLMCacheRequest} {@link DescribeCloudNativeAPIGatewayLLMCacheResponse} */
  DescribeCloudNativeAPIGatewayLLMCache(data: DescribeCloudNativeAPIGatewayLLMCacheRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMCacheResponse>;
  /** 查询AI缓存策略配置列表 {@link DescribeCloudNativeAPIGatewayLLMCacheListRequest} {@link DescribeCloudNativeAPIGatewayLLMCacheListResponse} */
  DescribeCloudNativeAPIGatewayLLMCacheList(data: DescribeCloudNativeAPIGatewayLLMCacheListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMCacheListResponse>;
  /** 查询AI缓存策略汇总配置信息 {@link DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest} {@link DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse} */
  DescribeCloudNativeAPIGatewayLLMCacheOverview(data: DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse>;
  /** 查询单个LLM 模型 API {@link DescribeCloudNativeAPIGatewayLLMModelAPIRequest} {@link DescribeCloudNativeAPIGatewayLLMModelAPIResponse} */
  DescribeCloudNativeAPIGatewayLLMModelAPI(data: DescribeCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 查询 LLM 模型 API 列表 {@link DescribeCloudNativeAPIGatewayLLMModelAPIsRequest} {@link DescribeCloudNativeAPIGatewayLLMModelAPIsResponse} */
  DescribeCloudNativeAPIGatewayLLMModelAPIs(data: DescribeCloudNativeAPIGatewayLLMModelAPIsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelAPIsResponse>;
  /** 查询AI网关LLM模型单价列表 {@link DescribeCloudNativeAPIGatewayLLMModelPriceListRequest} {@link DescribeCloudNativeAPIGatewayLLMModelPriceListResponse} */
  DescribeCloudNativeAPIGatewayLLMModelPriceList(data: DescribeCloudNativeAPIGatewayLLMModelPriceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelPriceListResponse>;
  /** 查询单个 LLM 模型服务列表 {@link DescribeCloudNativeAPIGatewayLLMModelServiceRequest} {@link DescribeCloudNativeAPIGatewayLLMModelServiceResponse} */
  DescribeCloudNativeAPIGatewayLLMModelService(data: DescribeCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 查询 LLM 模型服务列表 {@link DescribeCloudNativeAPIGatewayLLMModelServicesRequest} {@link DescribeCloudNativeAPIGatewayLLMModelServicesResponse} */
  DescribeCloudNativeAPIGatewayLLMModelServices(data: DescribeCloudNativeAPIGatewayLLMModelServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMModelServicesResponse>;
  /** 查询 LLM 参数改写 V2 配置 {@link DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request} {@link DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response} */
  DescribeCloudNativeAPIGatewayLLMParamRewritesV2(data: DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response>;
  /** 查询AI网关Token用量详情 {@link DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest} {@link DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse} */
  DescribeCloudNativeAPIGatewayLLMTokenUsageList(data: DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse>;
  /** 查询AI网关Token用量消耗统计汇总结果 {@link DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest} {@link DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse} */
  DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics(data: DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse>;
  /** 列出MCP路由列表 {@link DescribeCloudNativeAPIGatewayMCPRouteListRequest} {@link DescribeCloudNativeAPIGatewayMCPRouteListResponse} */
  DescribeCloudNativeAPIGatewayMCPRouteList(data: DescribeCloudNativeAPIGatewayMCPRouteListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPRouteListResponse>;
  /** AI网关查询MCP服务 {@link DescribeCloudNativeAPIGatewayMCPServerRequest} {@link DescribeCloudNativeAPIGatewayMCPServerResponse} */
  DescribeCloudNativeAPIGatewayMCPServer(data: DescribeCloudNativeAPIGatewayMCPServerRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPServerResponse>;
  /** 查看 MCP Server ACL {@link DescribeCloudNativeAPIGatewayMCPServerACLRequest} {@link DescribeCloudNativeAPIGatewayMCPServerACLResponse} */
  DescribeCloudNativeAPIGatewayMCPServerACL(data: DescribeCloudNativeAPIGatewayMCPServerACLRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPServerACLResponse>;
  /** 查看 MCP Server 认证 {@link DescribeCloudNativeAPIGatewayMCPServerAuthRequest} {@link DescribeCloudNativeAPIGatewayMCPServerAuthResponse} */
  DescribeCloudNativeAPIGatewayMCPServerAuth(data: DescribeCloudNativeAPIGatewayMCPServerAuthRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPServerAuthResponse>;
  /** AI网关查询MCP服务列表 {@link DescribeCloudNativeAPIGatewayMCPServerListRequest} {@link DescribeCloudNativeAPIGatewayMCPServerListResponse} */
  DescribeCloudNativeAPIGatewayMCPServerList(data: DescribeCloudNativeAPIGatewayMCPServerListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPServerListResponse>;
  /** 查看AI网关MCP Tool {@link DescribeCloudNativeAPIGatewayMCPToolRequest} {@link DescribeCloudNativeAPIGatewayMCPToolResponse} */
  DescribeCloudNativeAPIGatewayMCPTool(data: DescribeCloudNativeAPIGatewayMCPToolRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolResponse>;
  /** 查看 MCP Server Tool ACL 列表 {@link DescribeCloudNativeAPIGatewayMCPToolACLListRequest} {@link DescribeCloudNativeAPIGatewayMCPToolACLListResponse} */
  DescribeCloudNativeAPIGatewayMCPToolACLList(data: DescribeCloudNativeAPIGatewayMCPToolACLListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolACLListResponse>;
  /** 查询 MCP Tool 分组详情 {@link DescribeCloudNativeAPIGatewayMCPToolGroupRequest} {@link DescribeCloudNativeAPIGatewayMCPToolGroupResponse} */
  DescribeCloudNativeAPIGatewayMCPToolGroup(data: DescribeCloudNativeAPIGatewayMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolGroupResponse>;
  /** 查询MCP Tool分组内的Tool 列表 {@link DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest} {@link DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse} */
  DescribeCloudNativeAPIGatewayMCPToolGroupToolList(data: DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse>;
  /** 查询批量导入MCP Tools的任务进度 {@link DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest} {@link DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse} */
  DescribeCloudNativeAPIGatewayMCPToolImportTask(data: DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse>;
  /** 查询AI网关MCP Tool 列表 {@link DescribeCloudNativeAPIGatewayMCPToolListRequest} {@link DescribeCloudNativeAPIGatewayMCPToolListResponse} */
  DescribeCloudNativeAPIGatewayMCPToolList(data: DescribeCloudNativeAPIGatewayMCPToolListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolListResponse>;
  /** 查询MCP Tool 版本信息 {@link DescribeCloudNativeAPIGatewayMCPToolVersionRequest} {@link DescribeCloudNativeAPIGatewayMCPToolVersionResponse} */
  DescribeCloudNativeAPIGatewayMCPToolVersion(data: DescribeCloudNativeAPIGatewayMCPToolVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolVersionResponse>;
  /** 查询MCP Tool 版本列表 {@link DescribeCloudNativeAPIGatewayMCPToolVersionListRequest} {@link DescribeCloudNativeAPIGatewayMCPToolVersionListResponse} */
  DescribeCloudNativeAPIGatewayMCPToolVersionList(data: DescribeCloudNativeAPIGatewayMCPToolVersionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolVersionListResponse>;
  /** 查询导入的OpenAPI文件里可导入Tools {@link DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest} {@link DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse} */
  DescribeCloudNativeAPIGatewayMCPToolsFromFile(data: DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse>;
  /** 查询AI网关密钥详情 {@link DescribeCloudNativeAPIGatewaySecretKeyRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyResponse} */
  DescribeCloudNativeAPIGatewaySecretKey(data: DescribeCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyResponse>;
  /** 查询AI网关密钥列表 {@link DescribeCloudNativeAPIGatewaySecretKeyListRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyListResponse} */
  DescribeCloudNativeAPIGatewaySecretKeyList(data: DescribeCloudNativeAPIGatewaySecretKeyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyListResponse>;
  /** 查询AI网关密钥值 {@link DescribeCloudNativeAPIGatewaySecretKeyValueRequest} {@link DescribeCloudNativeAPIGatewaySecretKeyValueResponse} */
  DescribeCloudNativeAPIGatewaySecretKeyValue(data: DescribeCloudNativeAPIGatewaySecretKeyValueRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudNativeAPIGatewaySecretKeyValueResponse>;
  /** 导出自定义安全护栏审核记录 {@link ExportAIGWCustomGuardrailHitsRequest} {@link ExportAIGWCustomGuardrailHitsResponse} */
  ExportAIGWCustomGuardrailHits(data: ExportAIGWCustomGuardrailHitsRequest, config?: AxiosRequestConfig): AxiosPromise<ExportAIGWCustomGuardrailHitsResponse>;
  /** 修改自定义安全护栏策略 {@link ModifyAIGWCustomGuardrailPolicyRequest} {@link ModifyAIGWCustomGuardrailPolicyResponse} */
  ModifyAIGWCustomGuardrailPolicy(data: ModifyAIGWCustomGuardrailPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIGWCustomGuardrailPolicyResponse>;
  /** 配置（创建或修改）模型 API 的 IP 黑白名单 {@link ModifyAIGWLLMModelAPIIPRestrictionRequest} {@link ModifyAIGWLLMModelAPIIPRestrictionResponse} */
  ModifyAIGWLLMModelAPIIPRestriction(data: ModifyAIGWLLMModelAPIIPRestrictionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIGWLLMModelAPIIPRestrictionResponse>;
  /** 修改AI网关模型访问组 {@link ModifyAIGWMAGRequest} {@link ModifyAIGWMAGResponse} */
  ModifyAIGWMAG(data: ModifyAIGWMAGRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIGWMAGResponse>;
  /** 修改云原生API网关实例基础信息 {@link ModifyCloudNativeAPIGatewayRequest} {@link ModifyCloudNativeAPIGatewayResponse} */
  ModifyCloudNativeAPIGateway(data: ModifyCloudNativeAPIGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayResponse>;
  /** 修改AI配额配置 {@link ModifyCloudNativeAPIGatewayAIQuotaRequest} {@link ModifyCloudNativeAPIGatewayAIQuotaResponse} */
  ModifyCloudNativeAPIGatewayAIQuota(data: ModifyCloudNativeAPIGatewayAIQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayAIQuotaResponse>;
  /** 云原生网关修改AI服务来源 {@link ModifyCloudNativeAPIGatewayAIServiceSourceRequest} {@link ModifyCloudNativeAPIGatewayAIServiceSourceResponse} */
  ModifyCloudNativeAPIGatewayAIServiceSource(data: ModifyCloudNativeAPIGatewayAIServiceSourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayAIServiceSourceResponse>;
  /** 更新云原生网关证书 {@link ModifyCloudNativeAPIGatewayCertificateRequest} {@link ModifyCloudNativeAPIGatewayCertificateResponse} */
  ModifyCloudNativeAPIGatewayCertificate(data: ModifyCloudNativeAPIGatewayCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayCertificateResponse>;
  /** 修改AI网关消费者 {@link ModifyCloudNativeAPIGatewayConsumerRequest} {@link ModifyCloudNativeAPIGatewayConsumerResponse} */
  ModifyCloudNativeAPIGatewayConsumer(data: ModifyCloudNativeAPIGatewayConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayConsumerResponse>;
  /** 修改AI网关消费者组 {@link ModifyCloudNativeAPIGatewayConsumerGroupRequest} {@link ModifyCloudNativeAPIGatewayConsumerGroupResponse} */
  ModifyCloudNativeAPIGatewayConsumerGroup(data: ModifyCloudNativeAPIGatewayConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayConsumerGroupResponse>;
  /** 修改 LLM 模型 API {@link ModifyCloudNativeAPIGatewayLLMModelAPIRequest} {@link ModifyCloudNativeAPIGatewayLLMModelAPIResponse} */
  ModifyCloudNativeAPIGatewayLLMModelAPI(data: ModifyCloudNativeAPIGatewayLLMModelAPIRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMModelAPIResponse>;
  /** 修改 LLM 模型单价配置 {@link ModifyCloudNativeAPIGatewayLLMModelPriceRequest} {@link ModifyCloudNativeAPIGatewayLLMModelPriceResponse} */
  ModifyCloudNativeAPIGatewayLLMModelPrice(data: ModifyCloudNativeAPIGatewayLLMModelPriceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMModelPriceResponse>;
  /** 修改 LLM 模型服务 {@link ModifyCloudNativeAPIGatewayLLMModelServiceRequest} {@link ModifyCloudNativeAPIGatewayLLMModelServiceResponse} */
  ModifyCloudNativeAPIGatewayLLMModelService(data: ModifyCloudNativeAPIGatewayLLMModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMModelServiceResponse>;
  /** 修改参数改写配置V2版本 {@link ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request} {@link ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response} */
  ModifyCloudNativeAPIGatewayLLMParamRewritesV2(data: ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response>;
  /** 修改mcp路由 {@link ModifyCloudNativeAPIGatewayMCPRouteRequest} {@link ModifyCloudNativeAPIGatewayMCPRouteResponse} */
  ModifyCloudNativeAPIGatewayMCPRoute(data: ModifyCloudNativeAPIGatewayMCPRouteRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPRouteResponse>;
  /** 修改MCP路由启用禁用状态 {@link ModifyCloudNativeAPIGatewayMCPRouteStatusRequest} {@link ModifyCloudNativeAPIGatewayMCPRouteStatusResponse} */
  ModifyCloudNativeAPIGatewayMCPRouteStatus(data: ModifyCloudNativeAPIGatewayMCPRouteStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPRouteStatusResponse>;
  /** AI网关修改MCP服务 {@link ModifyCloudNativeAPIGatewayMCPServerRequest} {@link ModifyCloudNativeAPIGatewayMCPServerResponse} */
  ModifyCloudNativeAPIGatewayMCPServer(data: ModifyCloudNativeAPIGatewayMCPServerRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPServerResponse>;
  /** 修改 MCP Server ACL {@link ModifyCloudNativeAPIGatewayMCPServerACLRequest} {@link ModifyCloudNativeAPIGatewayMCPServerACLResponse} */
  ModifyCloudNativeAPIGatewayMCPServerACL(data: ModifyCloudNativeAPIGatewayMCPServerACLRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPServerACLResponse>;
  /** 修改 MCP Server 认证 {@link ModifyCloudNativeAPIGatewayMCPServerAuthRequest} {@link ModifyCloudNativeAPIGatewayMCPServerAuthResponse} */
  ModifyCloudNativeAPIGatewayMCPServerAuth(data: ModifyCloudNativeAPIGatewayMCPServerAuthRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPServerAuthResponse>;
  /** AI网关修改MCP上下线状态 {@link ModifyCloudNativeAPIGatewayMCPServerStatusRequest} {@link ModifyCloudNativeAPIGatewayMCPServerStatusResponse} */
  ModifyCloudNativeAPIGatewayMCPServerStatus(data: ModifyCloudNativeAPIGatewayMCPServerStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPServerStatusResponse>;
  /** 修改AI网关MCP Tool {@link ModifyCloudNativeAPIGatewayMCPToolRequest} {@link ModifyCloudNativeAPIGatewayMCPToolResponse} */
  ModifyCloudNativeAPIGatewayMCPTool(data: ModifyCloudNativeAPIGatewayMCPToolRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPToolResponse>;
  /** 修改 MCP Server Tool ACL {@link ModifyCloudNativeAPIGatewayMCPToolACLRequest} {@link ModifyCloudNativeAPIGatewayMCPToolACLResponse} */
  ModifyCloudNativeAPIGatewayMCPToolACL(data: ModifyCloudNativeAPIGatewayMCPToolACLRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPToolACLResponse>;
  /** 修改MCP Tool分组 {@link ModifyCloudNativeAPIGatewayMCPToolGroupRequest} {@link ModifyCloudNativeAPIGatewayMCPToolGroupResponse} */
  ModifyCloudNativeAPIGatewayMCPToolGroup(data: ModifyCloudNativeAPIGatewayMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPToolGroupResponse>;
  /** AI网关修改MCP Tool上下线状态 {@link ModifyCloudNativeAPIGatewayMCPToolStatusRequest} {@link ModifyCloudNativeAPIGatewayMCPToolStatusResponse} */
  ModifyCloudNativeAPIGatewayMCPToolStatus(data: ModifyCloudNativeAPIGatewayMCPToolStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewayMCPToolStatusResponse>;
  /** 修改AI网关密钥 {@link ModifyCloudNativeAPIGatewaySecretKeyRequest} {@link ModifyCloudNativeAPIGatewaySecretKeyResponse} */
  ModifyCloudNativeAPIGatewaySecretKey(data: ModifyCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCloudNativeAPIGatewaySecretKeyResponse>;
  /** 批量解除消费者与资源的授权关系 {@link RemoveAIGWAuthResourceFromConsumerRequest} {@link RemoveAIGWAuthResourceFromConsumerResponse} */
  RemoveAIGWAuthResourceFromConsumer(data: RemoveAIGWAuthResourceFromConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveAIGWAuthResourceFromConsumerResponse>;
  /** 移除AI网关资源的消费者认证授权 {@link RemoveAIGWConsumerAuthFromResourceRequest} {@link RemoveAIGWConsumerAuthFromResourceResponse} */
  RemoveAIGWConsumerAuthFromResource(data: RemoveAIGWConsumerAuthFromResourceRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveAIGWConsumerAuthFromResourceResponse>;
  /** 消费者组移除授权资源 {@link RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest} {@link RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse} */
  RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup(data: RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse>;
  /** 移除AI网关消费者组授权 {@link RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest} {@link RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse} */
  RemoveCloudNativeAPIGatewayConsumerGroupAuth(data: RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse>;
  /** AI网关消费者组中移除消费者 {@link RemoveCloudNativeAPIGatewayConsumerInGroupRequest} {@link RemoveCloudNativeAPIGatewayConsumerInGroupResponse} */
  RemoveCloudNativeAPIGatewayConsumerInGroup(data: RemoveCloudNativeAPIGatewayConsumerInGroupRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayConsumerInGroupResponse>;
  /** 移除MCP Tool 分组的Tools {@link RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest} {@link RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse} */
  RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup(data: RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse>;
  /** 回滚mcp tool版本 {@link RollbackCloudNativeAPIGatewayMCPToolVersionRequest} {@link RollbackCloudNativeAPIGatewayMCPToolVersionResponse} */
  RollbackCloudNativeAPIGatewayMCPToolVersion(data: RollbackCloudNativeAPIGatewayMCPToolVersionRequest, config?: AxiosRequestConfig): AxiosPromise<RollbackCloudNativeAPIGatewayMCPToolVersionResponse>;
  /** 解绑AI网关密钥 {@link UnbindCloudNativeAPIGatewaySecretKeyRequest} {@link UnbindCloudNativeAPIGatewaySecretKeyResponse} */
  UnbindCloudNativeAPIGatewaySecretKey(data: UnbindCloudNativeAPIGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindCloudNativeAPIGatewaySecretKeyResponse>;
  /** 批量导入MCP tools {@link UpdateCloudNativeAPIGatewayMCPToolsRequest} {@link UpdateCloudNativeAPIGatewayMCPToolsResponse} */
  UpdateCloudNativeAPIGatewayMCPTools(data: UpdateCloudNativeAPIGatewayMCPToolsRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCloudNativeAPIGatewayMCPToolsResponse>;
}

export declare type Versions = ["2023-04-18"];

export default Cngw;
