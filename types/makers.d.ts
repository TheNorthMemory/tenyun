/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** Agent 时序图表 */
declare interface AgentMetricChart {
  /** 图表标识 */
  Key?: string | null;
  /** 图表标题 */
  Title?: string | null;
  /** 单位 */
  Unit?: string | null;
  /** 是否多条曲线 */
  IsMultiLine?: boolean | null;
  /** 时序数据点列表 */
  Series?: AgentMetricPoint[] | null;
}

/** Agent 图表数据点 */
declare interface AgentMetricPoint {
  /** Unix 秒时间戳 */
  Name?: number | null;
  /** 指标值 */
  Data?: number | null;
  /** 多曲线场景下的序列名 */
  Type?: string | null;
}

/** Agent 概览指标卡 */
declare interface AgentOverviewItem {
  /** 指标标识，如 agent_call、model_call、model_error_rate、model_avg_latency、token_total、avg_token_per_model */
  Key?: string | null;
  /** 指标展示名 */
  Label?: string | null;
  /** 指标数值 */
  Value?: number | null;
  /** 单位，如 %、s */
  Unit?: string | null;
  /** 环比/同比变化百分比 */
  Yoy?: number | null;
  /** 变化语义：higherIsBetter 或 lowerIsBetter */
  DeltaSemantic?: string | null;
}

/** 站点下单个 Agent 项目的调用明细 */
declare interface AgentZoneProjectMetric {
  /** 项目 ID */
  ProjectId?: string | null;
  /** 项目名称 */
  ProjectName?: string | null;
  /** Agent 调用次数 */
  AgentCall?: number | null;
  /** 模型调用次数 */
  ModelCall?: number | null;
}

/** 分析查询过滤条件 */
declare interface AnalysisFilter {
  /** 过滤字段名，如 domain、host、functionName */
  Key: string;
  /** 运算符：equals、notEquals、include、notInclude、startWith、notStartWith、endWith、notEndWith */
  Operator: string;
  /** 过滤值列表 */
  Value: string[];
}

/** Blob 存储容量快照点 */
declare interface BlobStoragePoint {
  /** 快照时间 */
  SnapshotTime?: string | null;
  /** 存储总大小（字节） */
  TotalSizeBytes?: number | null;
  /** 对象总数 */
  ObjectCount?: number | null;
}

/** Blob 请求与流量时序点 */
declare interface BlobTimeSeriesItem {
  /** 时间桶标识 */
  TimeBucket?: string | null;
  /** 简单操作（读）次数 */
  SimpleOps?: number | null;
  /** 复杂操作（写）次数 */
  ComplexOps?: number | null;
  /** 外网出流量（字节） */
  EgressBytes?: number | null;
  /** 入流量（字节） */
  IngressBytes?: number | null;
}

/** 云函数与 Agent 错误率时序点 */
declare interface CloudFunctionErrorRatePoint {
  /** 桶起点 UTC 毫秒时间戳 */
  Ts?: number | null;
  /** 错误请求数 */
  ErrorCount?: number | null;
  /** 总请求数 */
  TotalCount?: number | null;
  /** 错误率（0~1） */
  ErrorRate?: number | null;
}

/** 云函数与 Agent 最大值与均值时序点 */
declare interface CloudFunctionMaxAvgPoint {
  /** 桶起点 UTC 毫秒时间戳 */
  Ts?: number | null;
  /** 区间峰值 */
  Max?: number | null;
  /** 区间均值，无调用时为 null */
  Avg?: number | null;
}

/** 云函数与 Agent 资源使用量时序点 */
declare interface CloudFunctionMemDurationPoint {
  /** 桶起点 UTC 毫秒时间戳 */
  Ts?: number | null;
  /** 资源使用量（MB·ms） */
  Sum?: number | null;
  /** 计费口径 GB·s */
  GbSeconds?: number | null;
}

/** 云函数与 Agent 时序指标响应体 */
declare interface CloudFunctionMetricsData {
  /** 聚合粒度：5min、hour、day */
  Interval?: string | null;
  /** 站点大区：mainland、intl */
  Site?: string | null;
  /** 项目类型回显：cloud_function 或 agent，未传为 null */
  ProjectType?: string | null;
  /** 查询作用域 */
  Scope?: CloudFunctionMetricsScope | null;
  /** 对齐后的查询起始 UTC 毫秒时间戳 */
  StartTime?: number | null;
  /** 对齐后的查询结束 UTC 毫秒时间戳 */
  EndTime?: number | null;
  /** 各指标时序数据 */
  Series?: CloudFunctionMetricsSeries | null;
}

/** 云函数与 Agent 时序指标查询作用域 */
declare interface CloudFunctionMetricsScope {
  /** 账号 AppId */
  AppId?: string | null;
  /** 站点 ID */
  ZoneId?: string | null;
  /** 项目 ID */
  ProjectId?: string | null;
}

/** 云函数与 Agent 各指标时序集合（按 Metrics 参数按需返回） */
declare interface CloudFunctionMetricsSeries {
  /** 调用次数时序 */
  RequestCount?: CloudFunctionRequestCountPoint[] | null;
  /** 执行时长（ms）时序 */
  Duration?: CloudFunctionMaxAvgPoint[] | null;
  /** 内存占用时序 */
  MemUsage?: CloudFunctionMaxAvgPoint[] | null;
  /** 资源使用量时序 */
  MemDuration?: CloudFunctionMemDurationPoint[] | null;
  /** 状态码分布时序 */
  StatusCode?: CloudFunctionStatusCodePoint[] | null;
  /** 请求路径 Top 列表 */
  PathTop?: CloudFunctionPathTopItem[] | null;
  /** 错误率时序 */
  ErrorRate?: CloudFunctionErrorRatePoint[] | null;
}

/** 云函数与 Agent 请求路径 Top 项 */
declare interface CloudFunctionPathTopItem {
  /** 请求路径 */
  Path?: string | null;
  /** 调用次数 */
  Calls?: number | null;
}

/** 按项目聚合云函数与 Agent 请求数响应体 */
declare interface CloudFunctionProjectRequestCountData {
  /** 站点大区：mainland、intl */
  Site?: string | null;
  /** 查询作用域 */
  Scope?: CloudFunctionProjectRequestCountScope | null;
  /** 对齐后的查询起始 UTC 毫秒时间戳 */
  StartTime?: number | null;
  /** 对齐后的查询结束 UTC 毫秒时间戳 */
  EndTime?: number | null;
  /** 按请求数倒序的项目列表，最多 1000 条 */
  Items?: CloudFunctionProjectRequestCountItem[] | null;
}

/** 单个项目的云函数与 Agent 请求数汇总 */
declare interface CloudFunctionProjectRequestCountItem {
  /** 项目 ID */
  ProjectId?: string | null;
  /** 时间范围内总请求数 */
  RequestCount?: number | null;
}

/** 按项目聚合云函数与 Agent 请求数查询作用域 */
declare interface CloudFunctionProjectRequestCountScope {
  /** 账号 AppId */
  AppId?: string | null;
  /** 站点 ID */
  ZoneId?: string | null;
  /** 项目类型：cloud_function 或 agent */
  ProjectType?: string | null;
}

/** 云函数与 Agent 请求数时序点 */
declare interface CloudFunctionRequestCountPoint {
  /** 桶起点 UTC 毫秒时间戳 */
  Ts?: number | null;
  /** 调用次数 */
  Value?: number | null;
}

/** 云函数与 Agent 应用层状态码分布时序点 */
declare interface CloudFunctionStatusCodePoint {
  /** 桶起点 UTC 毫秒时间戳 */
  Ts?: number | null;
  /** 2xx 次数 */
  Code2xx?: number | null;
  /** 3xx 次数 */
  Code3xx?: number | null;
  /** 4xx 次数 */
  Code4xx?: number | null;
  /** 5xx 次数 */
  Code5xx?: number | null;
}

/** COS 临时密钥 */
declare interface CosCredentials {
  /** 临时 SecretId */
  TmpSecretId?: string | null;
  /** 临时 SecretKey */
  TmpSecretKey?: string | null;
  /** 临时 Token */
  Token?: string | null;
}

/** 绑定自定义域名时的域名项 */
declare interface CustomDomainInput {
  /** 域名 */
  Domain: string;
  /** 证书 ID */
  CertificateId?: string;
  /** 校验状态。Verify、Pass、Fail */
  Status?: string;
  /** 是否不申请证书 */
  NoCertificate?: boolean;
}

/** 自定义域名 */
declare interface CustomDomainItem {
  /** 域名 */
  Domain?: string | null;
}

/** 平台托管 PostgreSQL 数据库 */
declare interface Database {
  /** 平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字 */
  DatabaseId?: string | null;
  /** 数据库名称 */
  Name?: string | null;
  /** 展示名 */
  DisplayName?: string | null;
  /** 按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算 */
  Plan?: string | null;
  /** 库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region */
  Region?: string | null;
  /** 库归属站点 */
  ZoneId?: string | null;
  /** 库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED */
  Status?: string | null;
  /** 失败码。成功时为空 */
  FailureCode?: string | null;
  /** 存储达到配额、库已被设为只读时为 true。查询失败按 false */
  StorageOverLimit?: boolean | null;
  /** Data API 主机名。未知地域时不返回 */
  DataApiHost?: string | null;
  /** Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回 */
  DataApiUrl?: string | null;
  /** Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发 */
  PublishableKey?: string | null;
  /** 创建时间，ISO 8601 */
  CreatedOn?: string | null;
  /** 最后修改时间，ISO 8601 */
  ModifiedOn?: string | null;
}

/** 数据库已绑定的项目 */
declare interface DatabaseBinding {
  /** 绑定记录 ID */
  BindingId?: string | null;
  /** 项目 ID */
  ProjectId?: string | null;
  /** 环境变量前缀 */
  Alias?: string | null;
  /** 绑定时间，ISO 8601 */
  CreatedOn?: string | null;
}

/** 数据库列表过滤条件 */
declare interface DatabaseFilter {
  /** 库名前缀匹配，LIKE 通配符已转义。最长 64 */
  Name?: string;
  /** 精确匹配。CREATING、READY、MIGRATING、DELETING、FAILED。不接受 DELETED */
  Status?: string;
  /** 库地域精确匹配。ap-guangzhou、ap-singapore */
  Region?: string;
  /** 站点精确匹配。最长 64 */
  ZoneId?: string;
}

/** public 下的表或视图 */
declare interface DatabaseTable {
  /** 表名 */
  Name?: string | null;
  /** BASE TABLE、VIEW 等 */
  Type?: string | null;
}

/** 部署记录 */
declare interface Deployment {
  /** 部署 ID */
  DeploymentId?: string | null;
  /** 项目 ID */
  ProjectId?: string | null;
  /** Success、Failed、Process、Invalid、Pending、Timeout、Cancelled */
  Status?: string | null;
  /** 部署被移除前的原始状态 */
  OriginalStatus?: string | null;
  /** 构建退出码，0 表示成功 */
  Code?: number | null;
  /** 构建耗时，单位毫秒 */
  BuildCost?: string | null;
  /** 触发来源。Github、ReDeploy、Api、Coding、Gitee、Upload、Gitlab */
  ViaMeta?: string | null;
  /** 环境 slug */
  Env?: string | null;
  /** 分支 */
  RepoBranch?: string | null;
  /** 提交哈希 */
  RepoCommitHash?: string | null;
  /** 提交说明 */
  RepoCommitMsg?: string | null;
  /** 本次部署的访问地址 */
  PreviewUrl?: string | null;
  /** 项目默认域名地址 */
  ProjectUrl?: string | null;
  /** 是否为当前生产版本 */
  UsedInProd?: boolean | null;
  /** 封面地址 */
  CoverUrl?: string | null;
  /** 路由配置，JSON 字符串 */
  MetaData?: string | null;
  /** 本次部署使用的仓库地址 */
  DplRepoUrl?: string | null;
  /** 创建时间 */
  CreatedOn?: string | null;
  /** 更新时间 */
  ModifiedOn?: string | null;
}

/** 部署列表过滤条件 */
declare interface DeploymentFilter {
  /** 过滤字段。ProjectId、DeploymentId、Name、Status、StartTime、EndTime、RepoBranch */
  Name: string;
  /** 过滤值 */
  Values: string[];
}

/** DNS 归属校验记录 */
declare interface DnsVerification {
  /** 记录类型，TXT */
  RecordType?: string | null;
  /** 主机记录 */
  Subdomain?: string | null;
  /** 记录值 */
  RecordValue?: string | null;
}

/** 环境变量。Env 缺省或空数组表示全局，写入时展开为项目当前全部环境 */
declare interface EnvVar {
  /** 变量名，最长 255 */
  Key: string | null;
  /** 变量值，最长 1000 */
  Value: string | null;
  /** 变量 ID。创建时不传 */
  Id?: number | null;
  /** 备注，最长 255 */
  Comment?: string | null;
  /** 生效环境 slug，例如 Production、Preview。同 Key 的多行环境不能重叠 */
  Env?: string[] | null;
}

/** 环境 */
declare interface Environment {
  /** 环境标识，创建后不可改 */
  Slug?: string | null;
  /** 环境名称 */
  Name?: string | null;
  /** Production、Preview、Custom */
  Type?: string | null;
  /** 关联分支，支持通配 */
  Branches?: string[] | null;
  /** 是否自动部署。Production 恒为 true */
  AutoDeploy?: boolean | null;
  /** 绑定的自定义域名 */
  CustomDomains?: string[] | null;
  /** 环境变量 */
  EnvVars?: EnvironmentEnvVar[] | null;
  /** 创建时间 */
  CreatedOn?: string | null;
  /** 更新时间 */
  ModifiedOn?: string | null;
}

/** 环境上的变量 */
declare interface EnvironmentEnvVar {
  /** 变量 ID */
  Id?: number | null;
  /** 变量名 */
  Key?: string | null;
  /** 变量值 */
  Value?: string | null;
  /** 备注 */
  Comment?: string | null;
  /** 生效环境 slug */
  Env?: string[] | null;
}

/** 环境专属环境变量 */
declare interface EnvironmentVariableInput {
  /** 环境变量 ID。仅 ModifyEnvironment 使用：传入已有变量的 ID 表示按 ID 修改该变量（可改 Key）；CreateEnvironment 忽略此字段 */
  Id?: number;
  /** 变量名，最长 255 个字符，同一请求内不可重复 */
  Key?: string;
  /** 变量值，最长 1000 个字符 */
  Value?: string;
  /** 备注，最长 255 个字符 */
  Comment?: string;
}

/** 事件订阅详情 */
declare interface EventSubscription {
  /** 订阅 ID */
  SubscriptionId?: string | null;
  /** 站点 ID */
  ZoneId?: string | null;
  /** 订阅的项目 ID 列表；为 null 表示订阅站点下全部项目 */
  ProjectIds?: string[] | null;
  /** 订阅的事件类型列表 */
  EventTypes?: string[] | null;
  /** 通知方式：webhook（Webhook 推送）、internal（站内信） */
  NotificationType?: string | null;
  /** Webhook 推送地址；非 webhook 方式为 null */
  TargetUrl?: string | null;
  /** 是否启用 */
  IsActive?: boolean | null;
  /** 创建时间，ISO 8601 格式（UTC） */
  CreatedAt?: string | null;
  /** 更新时间，ISO 8601 格式（UTC） */
  UpdatedAt?: string | null;
}

/** 文件归属校验信息 */
declare interface FileVerification {
  /** 校验文件路径 */
  Path?: string | null;
  /** 校验文件内容 */
  Content?: string | null;
}

/** 强制 HTTPS 跳转 */
declare interface ForceRedirectConfig {
  /** on 或 off */
  Switch?: string | null;
  /** 301、302、307、308 */
  RedirectStatusCode?: number | null;
}

/** 分组时序曲线（如状态码分类或执行状态） */
declare interface GroupedTypeValueItem {
  /** 分组标识，如 1XX~5XX 或 total/ok/exception */
  Type?: string | null;
  /** 曲线图例名 */
  Legend?: string | null;
  /** 该分组下的指标时序列表 */
  TypeValue?: MetricTypeValue[] | null;
}

/** HSTS 配置 */
declare interface HstsConfig {
  /** on 或 off */
  Switch?: string | null;
  /** 有效期，秒 */
  MaxAge?: number | null;
  /** on 或 off */
  IncludeSubDomains?: string | null;
  /** on 或 off */
  Preload?: string | null;
}

/** KV 命名空间与项目的绑定关系 */
declare interface KVBindingItem {
  /** 命名空间 ID */
  NamespaceId?: string | null;
  /** 项目 ID */
  ProjectId?: string | null;
  /** 项目中绑定此命名空间的变量名 */
  VarName?: string | null;
}

/** KV 命名空间元数据 */
declare interface KVNamespaceItem {
  /** 命名空间 ID */
  NamespaceId?: string | null;
  /** 命名空间名称 */
  Name?: string | null;
}

/** L7 或边缘函数时序数据块 */
declare interface L7AnalysisDataItem {
  /** 各指标时序数据列表 */
  TypeValue?: MetricTypeValue[] | null;
}

/** 单指标时序与汇总统计 */
declare interface MetricTypeValue {
  /** 指标名 */
  MetricName?: string | null;
  /** 区间累计值 */
  Sum?: number | null;
  /** 区间最大值 */
  Max?: number | null;
  /** 区间均值 */
  Avg?: number | null;
  /** 时序明细点 */
  Detail?: TimingDetail[] | null;
}

/** 平台中间件 */
declare interface MiddlewareScript {
  /** 工作空间ID。 */
  ZoneId?: string;
  /** 中间件文件名。 */
  FileName?: string;
  /** 中间件文件大小。 */
  FileSize?: number;
  /** 最后一次上传时间。 */
  ModifiedOn?: string;
  /** 中间件生效状态。 */
  Published?: boolean;
}

/** NS 归属校验信息。Makers 目前恒为 null */
declare interface NsVerification {
  /** NS 服务器 */
  NameServers?: string[] | null;
}

/** 域名归属校验信息 */
declare interface OwnershipVerification {
  /** DNS 校验 */
  DnsVerification?: DnsVerification | null;
  /** 文件校验 */
  FileVerification?: FileVerification | null;
  /** NS 校验 */
  NsVerification?: NsVerification | null;
}

/** 平台请求中间件环境变量的保存项 */
declare interface PlatformMiddlewareEnvItem {
  /** 变量名，1–63 位字母、数字、下划线，且不能以数字开头。 */
  Key?: string;
  /** 变量值。明文必填且非空；加密变量新建时必填，更新时可省略或留空以沿用原密文。单个值最多 5 KB（UTF-8 字节）。 */
  Value?: string;
  /** 是否加密存储。创建后不可修改，需删除后按新类型重建。 */
  IsSecret?: boolean;
  /** 加密变量改名时填原来的变量名，用于沿用原密文。 */
  SourceKey?: string;
}

/** 平台请求中间件的 KV 命名空间绑定 */
declare interface PlatformMiddlewareKvBind {
  /** 绑定记录 ID。 */
  Id?: string;
  /** 所属站点 ID。 */
  ZoneId?: string;
  /** 命名空间 ID，与其它 KV 接口里的 OeKvNsId 相同。 */
  NamespaceId?: string;
  /** 脚本里使用的全局变量名。 */
  VarName?: string;
  /** 命名空间名称。 */
  Namespace?: string;
  /** 创建时间。 */
  CreatedOn?: string;
  /** 最近修改时间。 */
  ModifiedOn?: string;
}

/** 平台请求中间件 KV 绑定的保存项 */
declare interface PlatformMiddlewareKvBindItem {
  /** 本站点 KV 命名空间 ID，用于指定请求中间件 KV 绑定关联的命名空间。 */
  NamespaceId?: string;
  /** 脚本里使用的全局变量名，不能为 MAKERS_KV_CACHE。 */
  VarName?: string;
}

/** 项目。字段与 DescribeProjects 的实际返回一致 */
declare interface Project {
  /** 项目 ID */
  ProjectId?: string | null;
  /** 项目名称 */
  Name?: string | null;
  /** 项目状态。Normal、Ban、Unlink、Process、Pending、Offline */
  Status?: string | null;
  /** 站点 ID */
  ZoneId?: string | null;
  /** 加速区域。mainland、overseas、global */
  Area?: string | null;
  /** 代码来源。Github、Gitee、Coding、Upload、Gitlab、Bitbucket、Cnb */
  Provider?: string | null;
  /** 创建来源。Template、Custom、CLI、Guest */
  Channel?: string | null;
  /** 预设域名 */
  PresetDomain?: string | null;
  /** 预设域名状态 */
  PresetDomainStatus?: string | null;
  /** 项目根目录 */
  RootDir?: string | null;
  /** 构建产物目录 */
  OutputDir?: string | null;
  /** 构建命令 */
  BuildCmd?: string | null;
  /** 安装命令 */
  InstallCmd?: string | null;
  /** 框架 */
  Framework?: string | null;
  /** Node.js 版本 */
  NodejsVersion?: string | null;
  /** 仓库地址 */
  RepoUrl?: string | null;
  /** 仓库所有者 */
  RepoOwner?: string | null;
  /** 仓库名称 */
  RepoName?: string | null;
  /** 生产分支 */
  RepoBranch?: string | null;
  /** 预览分支 */
  RepoPreBranches?: string[] | null;
  /** 部署地域 */
  Regions?: Regions | null;
  /** 环境变量 */
  EnvVars?: ProjectEnvVar[] | null;
  /** 自定义域名 */
  CustomDomains?: CustomDomainItem[] | null;
  /** 最近一次部署 */
  Deployment?: ProjectDeployment | null;
  /** 是否 Agent 项目。1 是，0 否 */
  IsAgent?: number | null;
  /** Agent 框架。非 Agent 项目为空 */
  AgentFramework?: string | null;
  /** 是否命中用户级泛域名。1 是，0 否 */
  IsTld?: number | null;
  /** 创建时间 */
  CreatedOn?: string | null;
  /** 更新时间 */
  ModifiedOn?: string | null;
  /** 构建规格客户契约枚举值：standard： 4C6G，默认档，所有套餐可用enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级默认值：standard */
  BuildMachine?: string;
}

/** 项目已绑定的数据库 */
declare interface ProjectDatabase {
  /** 绑定记录 ID，pgbind- 开头 */
  BindingId?: string | null;
  /** 库 ID */
  DatabaseId?: string | null;
  /** 数据库名称 */
  Name?: string | null;
  /** 展示名 */
  DisplayName?: string | null;
  /** 库状态 */
  Status?: string | null;
  /** 存储是否已超限被设为只读 */
  StorageOverLimit?: boolean | null;
  /** 环境变量前缀 */
  Alias?: string | null;
  /** Data API 地址。没有时不返回 */
  DataApiUrl?: string | null;
}

/** 项目最近一次部署 */
declare interface ProjectDeployment {
  /** 部署 ID */
  DeploymentId?: string | null;
  /** 项目 ID */
  ProjectId?: string | null;
  /** 部署状态 */
  Status?: string | null;
  /** 构建耗时，单位毫秒 */
  BuildCost?: string | null;
  /** 触发来源 */
  ViaMeta?: string | null;
  /** 环境 slug */
  Env?: string | null;
  /** 分支 */
  RepoBranch?: string | null;
  /** 提交哈希 */
  RepoCommitHash?: string | null;
  /** 提交说明 */
  RepoCommitMsg?: string | null;
  /** 预览地址 */
  PreviewUrl?: string | null;
  /** 封面地址 */
  CoverUrl?: string | null;
  /** 创建时间 */
  CreatedOn?: string | null;
  /** 更新时间 */
  ModifiedOn?: string | null;
  /** 本次部署使用的仓库地址 */
  DplRepoUrl?: string | null;
}

/** 项目列表里返回的环境变量，只有键和值 */
declare interface ProjectEnvVar {
  /** 变量名 */
  Key?: string | null;
  /** 变量值 */
  Value?: string | null;
}

/** 项目列表过滤条件。同一条件的 Values 之间为或 */
declare interface ProjectFilter {
  /** 过滤字段。ProjectId、Name、Status、Provider */
  Name: string;
  /** 过滤值 */
  Values: string[];
}

/** 项目部署地域 */
declare interface Regions {
  /** 中国大陆地域 */
  Mainland?: string[] | null;
  /** 海外地域 */
  Overseas?: string[] | null;
}

/** 开关配置 */
declare interface SwitchConfig {
  /** on 或 off */
  Switch?: string | null;
}

/** 子 API Token */
declare interface TenantTokenData {
  /** Token ID */
  TokenId?: string | null;
  /** Token 明文。沙箱里的 CLI 用它调 Token 网关 */
  Token?: string | null;
  /** Token 名称 */
  Name?: string | null;
  /** Token 类型，恒为 tenant */
  Type?: string | null;
  /** 最近活跃时间，Unix 秒。从未使用时为空 */
  Active?: number | null;
  /** 过期时间，Unix 秒 */
  Expired?: number | null;
  /** 创建时间 */
  CreatedOn?: string | null;
}

/** 时序数据点 */
declare interface TimingDetail {
  /** Unix 秒时间戳 */
  Timestamp?: number | null;
  /** 该时间点指标值 */
  Value?: number | null;
}

/** 站点下的自定义域名 */
declare interface ZoneDomain {
  /** Custom 或 Preset */
  Type?: string | null;
  /** 域名 */
  Domain?: string | null;
  /** 域名状态 */
  Status?: string | null;
  /** 绑定的环境 slug，默认 Production */
  Env?: string | null;
  /** 站点 ID */
  ZoneId?: string | null;
  /** 加速区域 */
  Area?: string | null;
  /** CNAME */
  Cname?: string | null;
  /** 主域名 */
  MainDomain?: string | null;
  /** IPv6 */
  Ipv6?: SwitchConfig | null;
  /** HTTP/2 */
  Http2?: SwitchConfig | null;
  /** OCSP */
  OcspStapling?: SwitchConfig | null;
  /** 强制 HTTPS */
  ForceRedirect?: ForceRedirectConfig | null;
  /** HSTS */
  Hsts?: HstsConfig | null;
  /** 归属校验 */
  OwnershipVerification?: OwnershipVerification | null;
}

declare interface BindDatabaseRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。库 ID。只有 READY 可以绑 */
  DatabaseId: string;
  /** 项目 ID。项目 ID。与库须在同一站点 */
  ProjectId: string;
  /** 环境变量前缀，以字母开头，仅含字母、数字和下划线，最长 63 个字符；同一项目内唯一。 默认为 MY_PG。环境变量前缀，默认 MY_PG。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一 */
  Alias?: string;
}

declare interface BindDatabaseResponse {
  /** 绑定记录 ID，以 pgbind- 开头。绑定记录 ID，pgbind- 开头 */
  BindingId?: string | null;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId?: string | null;
  /** 项目 ID。项目 ID */
  ProjectId?: string | null;
  /** 绑定的环境变量前缀。别名 */
  Alias?: string | null;
  /** 创建时间。创建时间，ISO 8601 */
  CreatedOn?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindKVNamespaceToProjectRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** 同一站点下的项目 ID，至少包含一个非空白字符 */
  ProjectId: string;
  /** 绑定变量名，1–63 位字母、数字或下划线，不能以数字开头；精确名称 MAKERS_KV_CACHE 为缓存保留名（区分大小写） */
  VarName: string;
}

declare interface BindKVNamespaceToProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BlockProjectRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 操作类型，目前支持 Ban表示封禁项目， Normal表示解封项目。枚举值：Ban： 表示封禁项目Normal： 表示解封项目 */
  Status: string;
}

declare interface BlockProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelDeploymentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 部署 ID。只能取消 Pending 或 Process 状态的部署 */
  DeploymentId: string;
}

declare interface CancelDeploymentResponse {
  /** 已取消的部署 ID */
  DeploymentId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatabaseRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 库名 1–31 字符，小写字母开头，仅含小写字母、数字或下划线，不允许保留字。数据库名称。最长 31，^[a-z][a-z0-9_]{0,30}$，且不能是保留字 */
  Name: string;
  /** 数据库地域：ap-guangzhou 或 ap-singapore。不能用公共参数 Region 替代。库所在地域。ap-guangzhou、ap-singapore */
  DatabaseRegion: string;
  /** 要绑定的项目 ID。省略则不绑定。项目 ID。缺省不绑定；传入则库 READY 后绑定，别名缺省为 Name */
  ProjectId?: string;
  /** 绑定别名，只在指定 ProjectId 时生效；默认为 Name，同一项目内唯一。只在同时传入 ProjectId 时生效。缺省为 Name。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一 */
  Alias?: string;
  /** 展示名，最长 128，默认等于 Name。展示名。最长 128，默认等于 Name */
  DisplayName?: string;
}

declare interface CreateDatabaseResponse {
  /** 平台托管 PostgreSQL 的库 ID。平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字 */
  DatabaseId?: string | null;
  /** 数据库名称。数据库名称 */
  Name?: string | null;
  /** 数据库展示名称。展示名 */
  DisplayName?: string | null;
  /** 生效套餐，配额按此套餐计算。按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算 */
  Plan?: string | null;
  /** 数据库所在地域，不是公共请求接入地域。库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region */
  Region?: string | null;
  /** 数据库归属工作空间。库归属站点 */
  ZoneId?: string | null;
  /** 库状态：CREATING、READY、MIGRATING、DELETING、DELETED 或 FAILED。库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED */
  Status?: string | null;
  /** 建库失败码，例如 ProvisionFailed；成功时为 null。失败码。成功时为空 */
  FailureCode?: string | null;
  /** 是否因存储超限被设为只读；读取失败时为 false。存储达到配额、库已被设为只读时为 true。查询失败按 false */
  StorageOverLimit?: boolean | null;
  /** Data API 主机名；不可用时不返回。Data API 主机名。未知地域时不返回 */
  DataApiHost?: string | null;
  /** Data API 地址；不可用时不返回。Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回 */
  DataApiUrl?: string | null;
  /** Data API 可公开密钥，以 pk_ 开头；没有时不返回。Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发 */
  PublishableKey?: string | null;
  /** 创建时间。创建时间，ISO 8601 */
  CreatedOn?: string | null;
  /** 最后修改时间。最后修改时间，ISO 8601 */
  ModifiedOn?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDeploymentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 触发来源。Github、ReDeploy、Api、Webhook、Upload、Coding、Gitee、Gitlab */
  ViaMeta: string;
  /** 环境 slug。Production、Preview 或自定义环境 */
  Env: string;
  /** 代码来源。上传制品传 Upload */
  Provider: string;
  /** 制品类型。Zip 或 Folder */
  DistType?: string;
  /** 已上传制品在临时桶中的对象路径 */
  TempBucketPath?: string;
  /** 构建分支 */
  RepoBranch?: string;
  /** 提交哈希 */
  RepoCommitHash?: string;
  /** 提交说明 */
  RepoCommitMsg?: string;
  /** 构建来源 */
  BuildFrom?: string;
  /** 模板 ID */
  TemplateId?: string;
  /** 构建规格。当前服务端仍从 edgeone.json 读取，此字段先保留 */
  CiSpec?: string;
}

declare interface CreateDeploymentResponse {
  /** 部署 ID */
  DeploymentId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEnvironmentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 环境名称，2~32 个字符 */
  Name: string;
  /** 环境标识，2~32 个字符，仅支持字母、数字和中划线，且必须以字母或数字开头和结尾；项目内唯一（不区分大小写）。不传时由 Name 自动生成 */
  Slug?: string;
  /** 关联的 Git 分支规则列表，支持 glob 通配符，单条最长 255 个字符；不能与项目内其他环境的分支规则重叠。不传默认为空 */
  Branches?: string[];
  /** 推送关联分支时是否自动部署，默认 false */
  AutoDeploy?: boolean;
  /** 环境专属环境变量，创建后作用域固定为当前环境 */
  EnvVars?: EnvironmentVariableInput[];
}

declare interface CreateEnvironmentResponse {
  /** 创建成功的环境标识 */
  Slug?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEventSubscriptionsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 订阅的事件类型列表，至少 1 个。取值：deployment.created（部署创建）、deployment.building（部署构建中）、deployment.succeeded（部署成功）、deployment.failed（部署失败）、deployment.promoted（部署发布）、project.created（项目创建）、project.deleted（项目删除）、project.updated（项目更新）、domain.added（域名添加）、domain.verified（域名验证通过）、domain.ssl.issued（域名证书签发） */
  EventTypes: string[];
  /** 通知方式。取值：webhook（Webhook 推送）、internal（站内信） */
  NotificationType: string;
  /** 订阅的项目 ID 列表，单个 ID 长度 6~64。不传表示订阅站点下全部项目（含后续新建项目） */
  ProjectIds?: string[];
  /** Webhook 推送地址，必须以 http:// 或 https:// 开头，最长 500 个字符。NotificationType 为 webhook 时必填 */
  TargetUrl?: string;
  /** Webhook 鉴权 Token，长度 8~128，推送时携带供接收方校验来源。不传时自动生成并在出参中返回 */
  WebhookToken?: string;
  /** 是否启用订阅，默认 true */
  IsActive?: boolean;
}

declare interface CreateEventSubscriptionsResponse {
  /** 订阅 ID */
  SubscriptionId?: string | null;
  /** Webhook 鉴权 Token。请妥善保存，查询接口不会再返回 */
  WebhookToken?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateKVNamespaceRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 命名空间名称，1–50 位 ASCII 字母、数字、下划线或短横线；短横线不能位于首尾，也不能连续 */
  Name: string;
}

declare interface CreateKVNamespaceResponse {
  /** 新创建命名空间的 ID */
  NamespaceId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProjectRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目名称 */
  Name: string;
  /** 创建来源。Template、Custom、CLI、Guest */
  Channel: string;
  /** 代码来源。Upload、Github、Gitee、Gitlab、Coding */
  Provider?: string;
  /** 接入方标识 */
  Source?: string;
  /** 加速区域。mainland、overseas、global */
  Area?: string;
  /** Node.js 版本。14.21.3、16.20.2、18.20.4、20.18.0、22.11.0、22.17.1、22.21.1、24.5.0、24.11.0、24.18.0 */
  NodeJsVersion?: string;
  /** 项目根目录 */
  RootDir?: string;
  /** 构建产物目录 */
  OutputDir?: string;
  /** 构建命令 */
  BuildCmd?: string;
  /** 安装命令 */
  InstallCmd?: string;
  /** 框架 */
  Framework?: string;
  /** 模板 ID */
  TemplateId?: string;
  /** 仓库地址 */
  RepoUrl?: string;
  /** 仓库所有者 */
  RepoOwner?: string;
  /** 仓库名称 */
  RepoName?: string;
  /** 生产分支 */
  RepoBranch?: string;
  /** 初始环境变量 */
  EnvVars?: EnvVar[];
  /** Coding 命名空间。Provider 为 Coding 时使用 */
  Namespace?: string;
  /** Coding 项目 ID。Provider 为 Coding 时使用 */
  CodingProjectId?: number;
  /** 构建规格枚举值：standard： 4C6G，默认档，所有套餐可用enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级 */
  BuildMachine?: string;
}

declare interface CreateProjectResponse {
  /** 项目 ID */
  ProjectId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTenantTokenRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** Token 名称，1 到 128 个字符 */
  Name: string;
  /** 租户 ID，最长 64 个字符。子 Token 只能访问用同一 TenantId 创建的项目 */
  TenantId: string;
  /** 有效期，从签发时起算取值范围：[10, 315360000]单位：秒 */
  Expired: number;
}

declare interface CreateTenantTokenResponse {
  /** 签发的子 Token */
  TokenData?: TenantTokenData | null;
  /** 账号 AppId */
  AppId?: number | null;
  /** 主账号 Uin */
  Uin?: string | null;
  /** 调用方子账号 Uin */
  SubAccountUin?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateZoneCustomDomainRequest {
  /** 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 自定义域名 */
  Domain: string;
  /** 环境 slug。不传时由后端决定 */
  Env?: string;
}

declare interface CreateZoneCustomDomainResponse {
  /** 域名 */
  Domain?: string | null;
  /** 域名配置 ID */
  Id?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDatabaseRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId: string;
}

declare interface DeleteDatabaseResponse {
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId?: string | null;
  /** 成功时为 DELETED。成功为 DELETED */
  Status?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEnvironmentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 要删除的环境标识（不区分大小写） */
  Slug: string;
}

declare interface DeleteEnvironmentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEventSubscriptionsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 要删除的订阅 ID 列表，每项为数字字符串，最多 100 个 */
  SubscriptionIds: string[];
}

declare interface DeleteEventSubscriptionsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteKVNamespaceRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
}

declare interface DeleteKVNamespaceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteKVRecordRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项 */
  Key: string;
}

declare interface DeleteKVRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePlatformMiddlewareRequest {
  /** 工作空间ID。 */
  ZoneId: string;
}

declare interface DeletePlatformMiddlewareResponse {
  /** 工作空间ID。 */
  ZoneId?: string;
  /** 中间件生效状态。false为中间件已下线。 */
  Published?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProjectCustomDomainsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 要解绑的域名 */
  CustomDomains: string[];
}

declare interface DeleteProjectCustomDomainsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProjectEnvsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 要删除的环境变量。传 Key（或 Id），Value 必填但不参与匹配 */
  EnvVars: EnvVar[];
}

declare interface DeleteProjectEnvsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProjectRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
}

declare interface DeleteProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTokensRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 要删除的 Token ID 列表 */
  TokenIds?: string[];
  /** 租户 ID。传了就作废该租户下的全部子 Token */
  TenantId?: string;
}

declare interface DeleteTokensResponse {
  /** 删除的 Token 数 */
  DeleteCount?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentMetricsByZoneRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，Unix 秒（与 EndTime 配合；不传时按 TimeRange 生效） */
  StartTime?: number;
  /** 结束时间，Unix 秒 */
  EndTime?: number;
  /** 快捷时间范围：15min、30min、1hour、6hour、24hour、3day、7day、14day、30day，默认 24hour */
  TimeRange?: string;
  /** 环境过滤：all、production、preview，默认 all */
  Environment?: string;
  /** 页号（从 0 起，跳过条数 = Offset × Limit），仅作用于 Projects 明细 */
  Offset?: number;
  /** 每页项目数上限（1~100，默认 10），仅作用于 Projects 明细 */
  Limit?: number;
}

declare interface DescribeAgentMetricsByZoneResponse {
  /** 概览 KPI 指标列表 */
  Overview?: AgentOverviewItem[] | null;
  /** 时序图表列表 */
  Charts?: AgentMetricChart[] | null;
  /** 站点下全量 Agent 项目数 */
  Total?: number | null;
  /** 当前页按项目拆分的明细列表 */
  Projects?: AgentZoneProjectMetric[] | null;
  /** 是否触达 APM 单次返回上限 */
  HitLimit?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBlobStatsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 聚合粒度：5min、1hour、1day */
  Granularity: string;
  /** UTC 开始时间，格式 YYYY-MM-DD HH:mm:ss */
  StartTime: string;
  /** UTC 结束时间，格式 YYYY-MM-DD HH:mm:ss */
  EndTime: string;
  /** 项目 ID，不传则按站点汇总 */
  ProjectId?: string;
  /** 时区偏移（分钟，UTC 以东为正，如 UTC+8 为 480） */
  TimezoneOffset?: number;
}

declare interface DescribeBlobStatsResponse {
  /** 请求与流量时序列表 */
  TimeSeries?: BlobTimeSeriesItem[] | null;
  /** 存储容量快照曲线 */
  Storage?: BlobStoragePoint[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudFunctionMetricsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，带显式时区的严格 ISO 8601（Z 或 ±HH:mm） */
  StartTime: string;
  /** 结束时间，格式同 StartTime */
  EndTime: string;
  /** 聚合粒度：5min（跨度 ≤ 3 天）、hour（≤ 8 天）、day（≤ 32 天） */
  Interval: string;
  /** 非空指标列表：request_count、duration、mem_usage、mem_duration、status_code、path_top、error_rate */
  Metrics: string[];
  /** 项目 ID，按单项目过滤 */
  ProjectId?: string;
  /** 项目类型：cloud_function、agent */
  ProjectType?: string;
  /** 部署环境 slug（大小写敏感）：Production、Preview */
  Env?: string;
}

declare interface DescribeCloudFunctionMetricsResponse {
  /** 时序指标数据 */
  Data?: CloudFunctionMetricsData | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloudFunctionProjectRequestCountRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，带显式时区的严格 ISO 8601；跨度上限 32 天 */
  StartTime: string;
  /** 结束时间，格式同 StartTime */
  EndTime: string;
  /** 项目类型：cloud_function、agent */
  ProjectType?: string;
}

declare interface DescribeCloudFunctionProjectRequestCountResponse {
  /** 项目请求数聚合结果 */
  Data?: CloudFunctionProjectRequestCountData | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCosTempTokenRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目名称。临时路径按它拼接 */
  ProjectName: string;
  /** 项目 ID。不传 ProjectName 时用来反查项目名 */
  ProjectId?: string;
}

declare interface DescribeCosTempTokenResponse {
  /** COS 桶 */
  Bucket?: string | null;
  /** COS 地域 */
  Region?: string | null;
  /** 上传路径，格式 appId/projectName/时间戳 */
  TargetPath?: string | null;
  /** 临时密钥过期时间，Unix 秒 */
  ExpiredTime?: number | null;
  /** 临时密钥过期时间，ISO 8601 */
  Expiration?: string | null;
  /** 临时密钥 */
  Credentials?: CosCredentials | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseBindingsRequest {
  /** Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 库 ID */
  DatabaseId: string;
}

declare interface DescribeDatabaseBindingsResponse {
  /** 绑定列表 */
  Bindings?: DatabaseBinding[] | null;
  /** 总条数 */
  TotalCount?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseDetailRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID。库 ID，makers- 加 8 位小写字母或数字 */
  DatabaseId: string;
}

declare interface DescribeDatabaseDetailResponse {
  /** 平台托管 PostgreSQL 的库 ID。平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字 */
  DatabaseId?: string | null;
  /** 数据库名称。数据库名称 */
  Name?: string | null;
  /** 数据库展示名称。展示名 */
  DisplayName?: string | null;
  /** 生效套餐，配额按此套餐计算。按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算 */
  Plan?: string | null;
  /** 数据库所在地域，不是公共请求接入地域。库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region */
  Region?: string | null;
  /** 数据库归属工作空间。库归属站点 */
  ZoneId?: string | null;
  /** 库状态：CREATING、READY、MIGRATING、DELETING、DELETED 或 FAILED。库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED */
  Status?: string | null;
  /** 建库失败码，例如 ProvisionFailed；成功时为 null。失败码。成功时为空 */
  FailureCode?: string | null;
  /** 是否因存储超限被设为只读；读取失败时为 false。存储达到配额、库已被设为只读时为 true。查询失败按 false */
  StorageOverLimit?: boolean | null;
  /** Data API 主机名；不可用时不返回。Data API 主机名。未知地域时不返回 */
  DataApiHost?: string | null;
  /** Data API 地址；不可用时不返回。Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回 */
  DataApiUrl?: string | null;
  /** Data API 可公开密钥，以 pk_ 开头；没有时不返回。Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发 */
  PublishableKey?: string | null;
  /** 创建时间。创建时间，ISO 8601 */
  CreatedOn?: string | null;
  /** 最后修改时间。最后修改时间，ISO 8601 */
  ModifiedOn?: string | null;
  /** 数据库实际磁盘用量（字节）；仅 READY 且读到用量时返回，缺省不等于 0。 */
  StorageUsedBytes?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseObjectsRequest {
  /** Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 库 ID。库必须 READY */
  DatabaseId: string;
}

declare interface DescribeDatabaseObjectsResponse {
  /** 库 ID */
  DatabaseId?: string | null;
  /** public 下的表和视图 */
  Tables?: DatabaseTable[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseQuotaRequest {
  /** Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
}

declare interface DescribeDatabaseQuotaResponse {
  /** 回显入参套餐。缺省 plan-free */
  Plan?: string | null;
  /** 该套餐的库数上限。白名单 AppId 为 9007199254740991，表示不封顶 */
  Limit?: number | null;
  /** 该 AppId 下未删除的库数 */
  Used?: number | null;
  /** 套餐单库存储上限（MB）默认值：100Free 100、Pro 8192、Business 153600。 */
  StorageQuotaMb?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabasesRequest {
  /** Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 页码，从 1 起。不传 PageSize 时被忽略 */
  PageNumber?: number;
  /** 每页条数，1~100。不传则返回全部 */
  PageSize?: number;
  /** 过滤条件。一个对象 */
  Filters?: DatabaseFilter;
}

declare interface DescribeDatabasesResponse {
  /** 数据库列表 */
  Databases?: Database[] | null;
  /** 过滤后的总条数，忽略分页 */
  TotalCount?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeploymentLogRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 部署 ID */
  DeploymentId: string;
}

declare interface DescribeDeploymentLogResponse {
  /** 构建日志地址 */
  LogUrl?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeploymentsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 按部署 ID 查询 */
  DeploymentIds?: string[];
  /** 过滤条件 */
  Filters?: DeploymentFilter[];
  /** 偏移 */
  Offset?: number;
  /** 每页数量，最大 100 */
  Limit?: number;
  /** CreatedOn 或 ModifiedOn */
  OrderBy?: string;
  /** Asc 或 Desc */
  OrderType?: string;
  /** 开始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
}

declare interface DescribeDeploymentsResponse {
  /** 总数 */
  TotalCount?: number | null;
  /** 部署列表 */
  Deployments?: Deployment[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEnvironmentsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
}

declare interface DescribeEnvironmentsResponse {
  /** 总数 */
  TotalCount?: number | null;
  /** 环境列表 */
  Environments?: Environment[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEventSubscriptionsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 页码，从 1 开始 */
  PageNumber: number;
  /** 每页条数，取值 1~100 */
  PageSize: number;
  /** 按项目 ID 筛选，返回订阅了该项目或订阅了全部项目的记录 */
  ProjectId?: string;
  /** 按事件类型筛选，返回包含该事件类型的订阅。取值同 CreateEventSubscriptions 的 EventTypes */
  EventType?: string;
  /** 按通知方式筛选。取值：webhook（Webhook 推送）、internal（站内信） */
  NotificationType?: string;
  /** 按启用状态筛选 */
  IsActive?: boolean;
}

declare interface DescribeEventSubscriptionsResponse {
  /** 符合条件的订阅总数 */
  TotalCount?: number | null;
  /** 订阅列表 */
  SubscriptionList?: EventSubscription[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeKVBindingsRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 精确筛选命名空间 ID，至少包含一个非空白字符 */
  NamespaceId?: string;
  /** 精确筛选本站项目 ID，至少包含一个非空白字符 */
  ProjectId?: string;
  /** 从第几行开始返回（从 0 计，不是页码）。仅接受非负安全整数，默认 0 */
  Offset?: number;
  /** 每页最多返回的行数，取值为 1–100 的整数，默认 20 */
  Limit?: number;
}

declare interface DescribeKVBindingsResponse {
  /** 同时满足所有过滤条件的总行数，不受 Offset 和 Limit 影响 */
  TotalCount?: number | null;
  /** 本页的绑定列表；本页无结果时为空数组 */
  Bindings?: KVBindingItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeKVKeysRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** 按键前缀过滤，不过滤时省略。提供时为 1–512 字节 UTF-8 文本，保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项 */
  Prefix?: string;
  /** 不透明分页游标，1–4096 字节 UTF-8 文本，不允许未配对的 UTF-16 代理项。首页省略；后续页原样传入上页非空的 NextCursor，不要传空字符串 */
  Cursor?: string;
  /** 每页最多返回的键数；省略时为 20；范围 1–1000 */
  Limit?: number;
}

declare interface DescribeKVKeysResponse {
  /** 匹配的键名列表，不含值；没有匹配项时为空数组 */
  Keys?: string[] | null;
  /** 还有下一页时，作为下次请求的 Cursor 原样传入；末页为空字符串 */
  NextCursor?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeKVNamespacesRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 精确筛选命名空间 ID，至少包含一个非空白字符 */
  NamespaceId?: string;
  /** 按名称精确相等过滤，不支持 LIKE 模糊匹配。限 1–63 个 ASCII 字母、数字、下划线或短横线 */
  Name?: string;
  /** 从第几行开始返回（从 0 计，不是页码）。仅接受非负安全整数，默认 0 */
  Offset?: number;
  /** 每页最多返回的行数，取值为 1–100 的整数，默认 20 */
  Limit?: number;
}

declare interface DescribeKVNamespacesResponse {
  /** 同时满足所有过滤条件的总行数，不受 Offset 和 Limit 影响 */
  TotalCount?: number | null;
  /** 本页的命名空间列表；本页无结果时为空数组 */
  Namespaces?: KVNamespaceItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeKVRecordRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项 */
  Key: string;
}

declare interface DescribeKVRecordResponse {
  /** 键存在时为 true；仅在已确认该键不存在时为 false */
  Found?: boolean | null;
  /** 键存在时为文本，空文本也算命中；仅在已确认缺键时为 null */
  Value?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlatformMiddlewareEnvsRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符。 */
  ZoneId: string;
}

declare interface DescribePlatformMiddlewareEnvsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlatformMiddlewareKvBindsRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符。 */
  ZoneId: string;
}

declare interface DescribePlatformMiddlewareKvBindsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlatformMiddlewareRequest {
  /** 工作空间ID。 */
  ZoneId: string;
}

declare interface DescribePlatformMiddlewareResponse {
  /** 中间件列表。 */
  Scripts?: MiddlewareScript[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlatformMiddlewareTokenRequest {
  /** 工作空间ID。 */
  ZoneId: string;
  /** 中间件文件名。 */
  FileName: string;
}

declare interface DescribePlatformMiddlewareTokenResponse {
  /** 腾讯云 COS 桶。 */
  Bucket?: string;
  /** 腾讯云 COS 地域。 */
  Region?: string;
  /** 实际上传路径，调用ModifyPlatformMiddleware时传入。 */
  SourceKey?: string;
  /** 腾讯云 COS 桶临时密钥ID。 */
  TmpSecretId?: string;
  /** 腾讯云 COS 桶临时密钥Key。 */
  TmpSecretKey?: string;
  /** 腾讯云 COS Token。 */
  SessionToken?: string;
  /** 临时秘钥过期时间戳。单位：秒 */
  ExpiredTime?: number;
  /** 可上传最大文件大小。单位：字节 */
  MaxFileSizeBytes?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProjectDatabasesRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 项目 ID。项目 ID */
  ProjectId: string;
}

declare interface DescribeProjectDatabasesResponse {
  /** 项目绑定的未删除数据库。已绑定的库 */
  Databases?: ProjectDatabase[] | null;
  /** 匹配的总条数。总条数 */
  TotalCount?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProjectEnvsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 只返回该环境 slug 的变量 */
  Env?: string;
}

declare interface DescribeProjectEnvsResponse {
  /** 环境变量 */
  EnvVars?: EnvVar[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProjectsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 页码偏移，从 0 开始。后端跳过 Offset * Limit 条 */
  Offset?: number;
  /** 每页数量，最大 100 */
  Limit?: number;
  /** 过滤条件。Name 取值 ProjectId、Name、Status、Provider */
  Filters?: ProjectFilter[];
  /** 按项目 ID 查询 */
  ProjectIds?: string[];
  /** 排序字段。CreatedOn、ModifiedOn。默认 CreatedOn */
  OrderBy?: string;
  /** 排序方向。Asc、Desc、ASC、DESC。默认 DESC */
  OrderType?: string;
  /** 来源。drop 时只返回 Upload 项目 */
  Source?: string;
  /** 按项目名称模糊搜索 */
  Query?: string;
}

declare interface DescribeProjectsResponse {
  /** 总数 */
  TotalCount?: number | null;
  /** 项目列表 */
  Projects?: Project[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingFunctionAnalysisDataRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，ISO 8601 带时区 */
  StartTime: string;
  /** 结束时间，ISO 8601 带时区 */
  EndTime: string;
  /** 时间粒度：min、5min、hour、day */
  Interval: string;
  /** 指标名列表：function_requestCount、function_cpuCostTime、function_wallClockTime 及 p50/p90/p99 分位指标 */
  MetricNames: string[];
  /** 过滤条件列表 */
  Filters?: AnalysisFilter[];
  /** 统计地域：global、mainland、overseas */
  Area?: string;
  /** 项目 ID */
  ProjectId?: string;
  /** 部署环境 slug */
  Env?: string;
  /** 指定域名列表 */
  Hosts?: string[];
}

declare interface DescribeTimingFunctionAnalysisDataResponse {
  /** 边缘函数时序数据列表 */
  Data?: L7AnalysisDataItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingFunctionRequestCountDataRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，ISO 8601 带时区 */
  StartTime: string;
  /** 结束时间，ISO 8601 带时区 */
  EndTime: string;
  /** 时间粒度：min、5min、hour、day */
  Interval: string;
  /** 统计地域：global、mainland、overseas */
  Area?: string;
  /** 项目 ID */
  ProjectId?: string;
  /** 部署环境 slug */
  Env?: string;
  /** 指定域名列表 */
  Hosts?: string[];
}

declare interface DescribeTimingFunctionRequestCountDataResponse {
  /** 总请求数/执行成功/执行异常三条曲线 */
  Data?: GroupedTypeValueItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingL7StatusCategoryDataRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，ISO 8601 带时区 */
  StartTime: string;
  /** 结束时间，ISO 8601 带时区 */
  EndTime: string;
  /** 时间粒度：min、5min、hour、day */
  Interval: string;
  /** 过滤条件列表 */
  Filters?: AnalysisFilter[];
  /** 统计地域：global、mainland、overseas */
  Area?: string;
  /** 项目 ID，按单项目过滤 */
  ProjectId?: string;
  /** 部署环境 slug */
  Env?: string;
  /** 指定域名列表（优先于 ProjectId 自动查域名） */
  Hosts?: string[];
}

declare interface DescribeTimingL7StatusCategoryDataResponse {
  /** 按状态码分类的 5 条时序曲线 */
  Data?: GroupedTypeValueItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZoneCustomDomainsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 只查询这些域名。不传则返回项目下的域名 */
  CustomDomains?: CustomDomainInput[];
}

declare interface DescribeZoneCustomDomainsResponse {
  /** 总数 */
  TotalCount?: number | null;
  /** 域名列表 */
  PagesDomains?: ZoneDomain[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZoneL7AnalysisDataRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 开始时间，ISO 8601 带时区，如 2026-12-08T15:00:00+08:00；跨度上限 32 天 */
  StartTime: string;
  /** 结束时间，ISO 8601 带时区 */
  EndTime: string;
  /** 时间粒度：min、5min、hour、day */
  Interval: string;
  /** 指标名列表，如 l7Flow_flux、l7Flow_request、l7Flow_bandwidth */
  MetricNames: string[];
}

declare interface DescribeZoneL7AnalysisDataResponse {
  /** L7 访问时序数据列表 */
  Data?: L7AnalysisDataItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExecuteDatabaseStatementRequest {
  /** 平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。 */
  DatabaseId: string;
  /** 仅支持 ADMIN，兼容历史小写 admin。 */
  Scope: string;
  /** 待执行 SQL，最长 10000 字符；控制台代执行，每条 15 秒、最多返回 200 行。 */
  SQL: string;
  /** 绑定参数，JSON 数组字符串。使用时仅允许一条 SQL。 */
  Parameters: string;
  /** 工作空间 ID，必须属于当前账号。 */
  ZoneId: string;
}

declare interface ExecuteDatabaseStatementResponse {
  /** 平台托管 PostgreSQL 的库 ID。 */
  DatabaseId?: string;
  /** 实际执行范围，回显 ADMIN。 */
  Scope?: string;
  /** 最后一条语句的 PostgreSQL 命令标签。 */
  Command?: string;
  /** 最后一条语句影响或返回的行数。 */
  RowCount?: number;
  /** 最后一条语句的行结果，JSON 数组字符串。 */
  Rows?: string;
  /** 最后一条语句的结果是否截断。 */
  Truncated?: boolean;
  /** 逐条结果的 JSON 数组字符串；解码后的 Rows 是数组。 */
  Results?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDatabaseBindingRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId: string;
  /** 项目 ID。项目 ID */
  ProjectId: string;
  /** 环境变量前缀，以字母开头，仅含字母、数字和下划线，最长 63 个字符；同一项目内唯一。新的环境变量前缀。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一 */
  Alias: string;
}

declare interface ModifyDatabaseBindingResponse {
  /** 绑定记录 ID，以 pgbind- 开头。绑定记录 ID */
  BindingId?: string | null;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId?: string | null;
  /** 项目 ID。项目 ID */
  ProjectId?: string | null;
  /** 绑定的环境变量前缀。别名 */
  Alias?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDomainHttpConfigRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 要修改 HTTP 配置的域名 */
  Domain: string;
  /** IPv6 开关 */
  Ipv6?: SwitchConfig;
  /** HTTP/2 开关 */
  Http2?: SwitchConfig;
  /** OCSP 装订开关 */
  OcspStapling?: SwitchConfig;
  /** 强制 HTTPS 跳转 */
  ForceRedirect?: ForceRedirectConfig;
  /** HSTS 配置 */
  Hsts?: HstsConfig;
}

declare interface ModifyDomainHttpConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEnvironmentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 要修改的环境标识（不区分大小写），内置环境为 Production、Preview */
  Slug: string;
  /** 环境名称，2~32 个字符；内置环境不允许修改 */
  Name?: string;
  /** 关联的 Git 分支规则列表，支持 glob 通配符，单条最长 255 个字符；传入即整体替换，不能与项目内其他环境重叠 */
  Branches?: string[];
  /** 推送关联分支时是否自动部署；对 Production 环境不生效 */
  AutoDeploy?: boolean;
  /** 环境专属环境变量。不传则保持不变；传入（包括空数组）则全量替换：未出现在列表中的变量会被删除，新 Key 会新增 */
  EnvVars?: EnvironmentVariableInput[];
}

declare interface ModifyEnvironmentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEventSubscriptionsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 要修改的订阅 ID，即 CreateEventSubscriptions / DescribeEventSubscriptions 返回的 SubscriptionId */
  SubscriptionId: string;
  /** 订阅的项目 ID 列表，单个 ID 长度 6~64。传入即整体替换，不传则保持不变 */
  ProjectIds?: string[];
  /** 订阅的事件类型列表，传入时至少 1 个，整体替换；不传则保持不变。取值：deployment.created（部署创建）、deployment.building（部署构建中）、deployment.succeeded（部署成功）、deployment.failed（部署失败）、deployment.promoted（部署发布）、project.created（项目创建）、project.deleted（项目删除）、project.updated（项目更新）、domain.added（域名添加）、domain.verified（域名验证通过）、domain.ssl.issued（域名证书签发） */
  EventTypes?: string[];
  /** Webhook 推送地址，最长 500 个字符；不传则保持不变 */
  TargetUrl?: string;
  /** Webhook 鉴权 Token，长度 8~128；不传则保持不变 */
  WebhookToken?: string;
  /** 是否启用订阅；不传则保持不变 */
  IsActive?: boolean;
}

declare interface ModifyEventSubscriptionsResponse {
  /** 被修改的订阅 ID */
  SubscriptionId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPlatformMiddlewareEnvsRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符。 */
  ZoneId: string;
  /** 完整目标环境变量列表，最多 64 项；传空数组清空全部变量。 */
  Envs: PlatformMiddlewareEnvItem[];
}

declare interface ModifyPlatformMiddlewareEnvsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPlatformMiddlewareKvBindsRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符。 */
  ZoneId: string;
  /** 完整目标绑定列表；传空数组清空全部绑定。 */
  Binds: PlatformMiddlewareKvBindItem[];
}

declare interface ModifyPlatformMiddlewareKvBindsResponse {
  /** 完整绑定列表。 */
  Binds?: PlatformMiddlewareKvBind[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPlatformMiddlewareRequest {
  /** 工作空间ID。 */
  ZoneId: string;
  /** 上传的中间件文件名。 */
  FileName: string;
  /** DescribePlatformMiddlewareToken 返回的 SourceKey。调用此接口前请务必先使用上述接口查询COS临时秘钥后再将中间件内容传至平台COS桶。 */
  SourceKey: string;
}

declare interface ModifyPlatformMiddlewareResponse {
  /** 工作空间ID。 */
  ZoneId?: string;
  /** 上传的中间件文件名。 */
  FileName?: string;
  /** 文件大小。 */
  FileSize?: number;
  /** 最后一次上传时间。 */
  ModifiedOn?: string;
  /** 平台中间件生效状态。枚举值：true： 已生效false： 未生效 */
  Published?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProjectEnvsRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 要写入的环境变量 */
  EnvVars: EnvVar[];
}

declare interface ModifyProjectEnvsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProjectRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 项目名称 */
  Name?: string;
  /** 项目根目录 */
  RootDir?: string;
  /** 构建产物目录 */
  OutputDir?: string;
  /** 构建命令 */
  BuildCmd?: string;
  /** 安装命令 */
  InstallCmd?: string;
  /** 框架 */
  Framework?: string;
  /** 封面地址 */
  CoverUrl?: string;
  /** Node.js 版本 */
  NodeJsVersion?: string;
  /** 构建规格枚举值：standard： 4C6G，默认档，所有套餐可用enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级 */
  BuildMachine?: string;
}

declare interface ModifyProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneCustomDomainEnvRequest {
  /** 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 域名 */
  Domain: string;
  /** 目标环境 slug */
  Env: string;
}

declare interface ModifyZoneCustomDomainEnvResponse {
  /** 域名 */
  Domain?: string | null;
  /** 切换后的环境 slug */
  Env?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PutKVRecordRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项 */
  Key: string;
  /** 非空 UTF-8 文本，1–1048576 字节（1 MiB）；不允许未配对的 UTF-16 代理项。直接提交文本，不做 Base64 编码 */
  Value: string;
}

declare interface PutKVRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RevealDatabaseCredentialRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。库 ID。库必须 READY */
  DatabaseId: string;
  /** 凭据范围，仅接受 authenticator；缺省也是 authenticator。只接受 authenticator。不传等同 authenticator */
  Scope?: string;
}

declare interface RevealDatabaseCredentialResponse {
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId?: string | null;
  /** 固定为 authenticator。固定 authenticator */
  Scope?: string | null;
  /** Data API 可公开密钥，以 pk_ 开头；没有时不返回。pk_ 开头。台账里没有时不返回 */
  PublishableKey?: string | null;
  /** 只在服务端使用，以 sk_ 开头；没有时不返回。sk_ 开头。只能放服务端。台账里没有时不返回 */
  SecretKey?: string | null;
  /** Data API 主机名；不可用时不返回。Data API 主机名 */
  DataApiHost?: string | null;
  /** Data API 地址；不可用时不返回。https://{DataApiHost}/rest/v1 */
  DataApiUrl?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RevertDeploymentRequest {
  /** Makers 站点 ID */
  ZoneId: string;
  /** 项目 ID */
  ProjectId: string;
  /** 目标部署 ID。必须是 Env 为 Production、Status 为 Success 的部署 */
  DeploymentId: string;
}

declare interface RevertDeploymentResponse {
  /** 切换后的生产部署 ID */
  DeploymentId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RotateDatabaseCredentialRequest {
  /** 工作空间 ID，必须属于当前账号。 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID。库必须处于 READY 状态。 */
  DatabaseId: string;
  /** PUBLISHABLE_KEY：只轮换 PublishableKey；SECRET_KEY：只轮换 SecretKey；ALL：同时轮换两把。无默认值。 */
  CredentialType: string;
}

declare interface RotateDatabaseCredentialResponse {
  /** 已轮换密钥的数据库 ID。 */
  DatabaseId?: string;
  /** 本次轮换的范围，与请求值一致。 */
  CredentialType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindDatabaseRequest {
  /** 工作空间 ID，必须属于当前账号。Makers 站点 ID。站点守卫用来确认站点属于当前账号 */
  ZoneId: string;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId: string;
  /** 项目 ID。项目 ID */
  ProjectId: string;
}

declare interface UnbindDatabaseResponse {
  /** 绑定记录 ID，以 pgbind- 开头。绑定记录 ID */
  BindingId?: string | null;
  /** 平台托管 PostgreSQL 的库 ID。库 ID */
  DatabaseId?: string | null;
  /** 项目 ID。项目 ID */
  ProjectId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindKVNamespaceFromProjectRequest {
  /** 站点 ID，须显式指定，至少包含一个非空白字符 */
  ZoneId: string;
  /** 该站点下的 KV 命名空间 ID，至少包含一个非空白字符 */
  NamespaceId: string;
  /** 同一站点下的项目 ID，至少包含一个非空白字符 */
  ProjectId: string;
}

declare interface UnbindKVNamespaceFromProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Makers Web 与 Agent 开发部署平台 Makers} */
declare interface Makers {
  (): Versions;
  /** 绑定数据库到项目 {@link BindDatabaseRequest} {@link BindDatabaseResponse} */
  BindDatabase(data: BindDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<BindDatabaseResponse>;
  /** 将 KV 命名空间绑定到项目 {@link BindKVNamespaceToProjectRequest} {@link BindKVNamespaceToProjectResponse} */
  BindKVNamespaceToProject(data: BindKVNamespaceToProjectRequest, config?: AxiosRequestConfig): AxiosPromise<BindKVNamespaceToProjectResponse>;
  /** 封禁或解封项目 {@link BlockProjectRequest} {@link BlockProjectResponse} */
  BlockProject(data: BlockProjectRequest, config?: AxiosRequestConfig): AxiosPromise<BlockProjectResponse>;
  /** 取消部署 {@link CancelDeploymentRequest} {@link CancelDeploymentResponse} */
  CancelDeployment(data: CancelDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<CancelDeploymentResponse>;
  /** 创建数据库 {@link CreateDatabaseRequest} {@link CreateDatabaseResponse} */
  CreateDatabase(data: CreateDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatabaseResponse>;
  /** 创建部署 {@link CreateDeploymentRequest} {@link CreateDeploymentResponse} */
  CreateDeployment(data: CreateDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDeploymentResponse>;
  /** 创建项目环境 {@link CreateEnvironmentRequest} {@link CreateEnvironmentResponse} */
  CreateEnvironment(data: CreateEnvironmentRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEnvironmentResponse>;
  /** 创建事件订阅 {@link CreateEventSubscriptionsRequest} {@link CreateEventSubscriptionsResponse} */
  CreateEventSubscriptions(data: CreateEventSubscriptionsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEventSubscriptionsResponse>;
  /** 创建 KV 命名空间 {@link CreateKVNamespaceRequest} {@link CreateKVNamespaceResponse} */
  CreateKVNamespace(data: CreateKVNamespaceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateKVNamespaceResponse>;
  /** 创建项目 {@link CreateProjectRequest} {@link CreateProjectResponse} */
  CreateProject(data: CreateProjectRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProjectResponse>;
  /** 签发子 API Token {@link CreateTenantTokenRequest} {@link CreateTenantTokenResponse} */
  CreateTenantToken(data: CreateTenantTokenRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTenantTokenResponse>;
  /** 绑定自定义域名 {@link CreateZoneCustomDomainRequest} {@link CreateZoneCustomDomainResponse} */
  CreateZoneCustomDomain(data: CreateZoneCustomDomainRequest, config?: AxiosRequestConfig): AxiosPromise<CreateZoneCustomDomainResponse>;
  /** 删除数据库 {@link DeleteDatabaseRequest} {@link DeleteDatabaseResponse} */
  DeleteDatabase(data: DeleteDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDatabaseResponse>;
  /** 删除项目环境 {@link DeleteEnvironmentRequest} {@link DeleteEnvironmentResponse} */
  DeleteEnvironment(data: DeleteEnvironmentRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEnvironmentResponse>;
  /** 删除事件订阅 {@link DeleteEventSubscriptionsRequest} {@link DeleteEventSubscriptionsResponse} */
  DeleteEventSubscriptions(data: DeleteEventSubscriptionsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEventSubscriptionsResponse>;
  /** 删除 KV 命名空间 {@link DeleteKVNamespaceRequest} {@link DeleteKVNamespaceResponse} */
  DeleteKVNamespace(data: DeleteKVNamespaceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteKVNamespaceResponse>;
  /** 删除 KV 记录 {@link DeleteKVRecordRequest} {@link DeleteKVRecordResponse} */
  DeleteKVRecord(data: DeleteKVRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteKVRecordResponse>;
  /** 删除平台请求中间件 {@link DeletePlatformMiddlewareRequest} {@link DeletePlatformMiddlewareResponse} */
  DeletePlatformMiddleware(data: DeletePlatformMiddlewareRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePlatformMiddlewareResponse>;
  /** 删除项目 {@link DeleteProjectRequest} {@link DeleteProjectResponse} */
  DeleteProject(data: DeleteProjectRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProjectResponse>;
  /** 删除项目自定义域名 {@link DeleteProjectCustomDomainsRequest} {@link DeleteProjectCustomDomainsResponse} */
  DeleteProjectCustomDomains(data: DeleteProjectCustomDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProjectCustomDomainsResponse>;
  /** 删除项目环境变量 {@link DeleteProjectEnvsRequest} {@link DeleteProjectEnvsResponse} */
  DeleteProjectEnvs(data: DeleteProjectEnvsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProjectEnvsResponse>;
  /** 删除 API Token {@link DeleteTokensRequest} {@link DeleteTokensResponse} */
  DeleteTokens(data: DeleteTokensRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTokensResponse>;
  /** 查询站点级 Agent 可观测指标概览 {@link DescribeAgentMetricsByZoneRequest} {@link DescribeAgentMetricsByZoneResponse} */
  DescribeAgentMetricsByZone(data: DescribeAgentMetricsByZoneRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentMetricsByZoneResponse>;
  /** 查询 Blob 请求流量与存储容量时序统计 {@link DescribeBlobStatsRequest} {@link DescribeBlobStatsResponse} */
  DescribeBlobStats(data: DescribeBlobStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBlobStatsResponse>;
  /** 查询云函数与 Agent 时序指标 {@link DescribeCloudFunctionMetricsRequest} {@link DescribeCloudFunctionMetricsResponse} */
  DescribeCloudFunctionMetrics(data: DescribeCloudFunctionMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudFunctionMetricsResponse>;
  /** 查询各项目云函数与 Agent 请求数 {@link DescribeCloudFunctionProjectRequestCountRequest} {@link DescribeCloudFunctionProjectRequestCountResponse} */
  DescribeCloudFunctionProjectRequestCount(data: DescribeCloudFunctionProjectRequestCountRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudFunctionProjectRequestCountResponse>;
  /** 获取上传临时密钥 {@link DescribeCosTempTokenRequest} {@link DescribeCosTempTokenResponse} */
  DescribeCosTempToken(data: DescribeCosTempTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCosTempTokenResponse>;
  /** 查询数据库的项目绑定 {@link DescribeDatabaseBindingsRequest} {@link DescribeDatabaseBindingsResponse} */
  DescribeDatabaseBindings(data: DescribeDatabaseBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseBindingsResponse>;
  /** 查询数据库详情 {@link DescribeDatabaseDetailRequest} {@link DescribeDatabaseDetailResponse} */
  DescribeDatabaseDetail(data: DescribeDatabaseDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseDetailResponse>;
  /** 查询数据库对象 {@link DescribeDatabaseObjectsRequest} {@link DescribeDatabaseObjectsResponse} */
  DescribeDatabaseObjects(data: DescribeDatabaseObjectsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseObjectsResponse>;
  /** 查询数据库配额 {@link DescribeDatabaseQuotaRequest} {@link DescribeDatabaseQuotaResponse} */
  DescribeDatabaseQuota(data: DescribeDatabaseQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseQuotaResponse>;
  /** 查询数据库列表 {@link DescribeDatabasesRequest} {@link DescribeDatabasesResponse} */
  DescribeDatabases(data: DescribeDatabasesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabasesResponse>;
  /** 获取部署日志 {@link DescribeDeploymentLogRequest} {@link DescribeDeploymentLogResponse} */
  DescribeDeploymentLog(data: DescribeDeploymentLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeploymentLogResponse>;
  /** 获取部署记录列表 {@link DescribeDeploymentsRequest} {@link DescribeDeploymentsResponse} */
  DescribeDeployments(data: DescribeDeploymentsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeploymentsResponse>;
  /** 查询环境列表 {@link DescribeEnvironmentsRequest} {@link DescribeEnvironmentsResponse} */
  DescribeEnvironments(data: DescribeEnvironmentsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEnvironmentsResponse>;
  /** 查询事件订阅列表 {@link DescribeEventSubscriptionsRequest} {@link DescribeEventSubscriptionsResponse} */
  DescribeEventSubscriptions(data: DescribeEventSubscriptionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEventSubscriptionsResponse>;
  /** 查询 KV 绑定列表 {@link DescribeKVBindingsRequest} {@link DescribeKVBindingsResponse} */
  DescribeKVBindings(data: DescribeKVBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeKVBindingsResponse>;
  /** 分页查询 KV 键名 {@link DescribeKVKeysRequest} {@link DescribeKVKeysResponse} */
  DescribeKVKeys(data: DescribeKVKeysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeKVKeysResponse>;
  /** 查询 KV 命名空间列表 {@link DescribeKVNamespacesRequest} {@link DescribeKVNamespacesResponse} */
  DescribeKVNamespaces(data: DescribeKVNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeKVNamespacesResponse>;
  /** 查询 KV 记录 {@link DescribeKVRecordRequest} {@link DescribeKVRecordResponse} */
  DescribeKVRecord(data: DescribeKVRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeKVRecordResponse>;
  /** 查询平台请求中间件 {@link DescribePlatformMiddlewareRequest} {@link DescribePlatformMiddlewareResponse} */
  DescribePlatformMiddleware(data: DescribePlatformMiddlewareRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlatformMiddlewareResponse>;
  /** 查询平台中间件环境变量 {@link DescribePlatformMiddlewareEnvsRequest} {@link DescribePlatformMiddlewareEnvsResponse} */
  DescribePlatformMiddlewareEnvs(data: DescribePlatformMiddlewareEnvsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlatformMiddlewareEnvsResponse>;
  /** 查询平台中间件 KV 绑定 {@link DescribePlatformMiddlewareKvBindsRequest} {@link DescribePlatformMiddlewareKvBindsResponse} */
  DescribePlatformMiddlewareKvBinds(data: DescribePlatformMiddlewareKvBindsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlatformMiddlewareKvBindsResponse>;
  /** 获取平台请求中间件上传Token {@link DescribePlatformMiddlewareTokenRequest} {@link DescribePlatformMiddlewareTokenResponse} */
  DescribePlatformMiddlewareToken(data: DescribePlatformMiddlewareTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlatformMiddlewareTokenResponse>;
  /** 查询项目绑定的数据库 {@link DescribeProjectDatabasesRequest} {@link DescribeProjectDatabasesResponse} */
  DescribeProjectDatabases(data: DescribeProjectDatabasesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProjectDatabasesResponse>;
  /** 获取项目环境变量 {@link DescribeProjectEnvsRequest} {@link DescribeProjectEnvsResponse} */
  DescribeProjectEnvs(data: DescribeProjectEnvsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProjectEnvsResponse>;
  /** 获取用户项目列表 {@link DescribeProjectsRequest} {@link DescribeProjectsResponse} */
  DescribeProjects(data: DescribeProjectsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProjectsResponse>;
  /** 查询边缘函数时序分析数据 {@link DescribeTimingFunctionAnalysisDataRequest} {@link DescribeTimingFunctionAnalysisDataResponse} */
  DescribeTimingFunctionAnalysisData(data: DescribeTimingFunctionAnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingFunctionAnalysisDataResponse>;
  /** 查询边缘函数执行次数分类时序数据 {@link DescribeTimingFunctionRequestCountDataRequest} {@link DescribeTimingFunctionRequestCountDataResponse} */
  DescribeTimingFunctionRequestCountData(data: DescribeTimingFunctionRequestCountDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingFunctionRequestCountDataResponse>;
  /** 查询 L7 状态码分类时序数据 {@link DescribeTimingL7StatusCategoryDataRequest} {@link DescribeTimingL7StatusCategoryDataResponse} */
  DescribeTimingL7StatusCategoryData(data: DescribeTimingL7StatusCategoryDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingL7StatusCategoryDataResponse>;
  /** 查询自定义域名 {@link DescribeZoneCustomDomainsRequest} {@link DescribeZoneCustomDomainsResponse} */
  DescribeZoneCustomDomains(data: DescribeZoneCustomDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZoneCustomDomainsResponse>;
  /** 查询站点 L7 访问时序数据 {@link DescribeZoneL7AnalysisDataRequest} {@link DescribeZoneL7AnalysisDataResponse} */
  DescribeZoneL7AnalysisData(data: DescribeZoneL7AnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZoneL7AnalysisDataResponse>;
  /** 执行SQL语句 {@link ExecuteDatabaseStatementRequest} {@link ExecuteDatabaseStatementResponse} */
  ExecuteDatabaseStatement(data: ExecuteDatabaseStatementRequest, config?: AxiosRequestConfig): AxiosPromise<ExecuteDatabaseStatementResponse>;
  /** 修改数据库绑定 {@link ModifyDatabaseBindingRequest} {@link ModifyDatabaseBindingResponse} */
  ModifyDatabaseBinding(data: ModifyDatabaseBindingRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDatabaseBindingResponse>;
  /** 修改域名 HTTP 配置 {@link ModifyDomainHttpConfigRequest} {@link ModifyDomainHttpConfigResponse} */
  ModifyDomainHttpConfig(data: ModifyDomainHttpConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDomainHttpConfigResponse>;
  /** 修改项目环境 {@link ModifyEnvironmentRequest} {@link ModifyEnvironmentResponse} */
  ModifyEnvironment(data: ModifyEnvironmentRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEnvironmentResponse>;
  /** 修改事件订阅 {@link ModifyEventSubscriptionsRequest} {@link ModifyEventSubscriptionsResponse} */
  ModifyEventSubscriptions(data: ModifyEventSubscriptionsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEventSubscriptionsResponse>;
  /** 修改平台请求中间件 {@link ModifyPlatformMiddlewareRequest} {@link ModifyPlatformMiddlewareResponse} */
  ModifyPlatformMiddleware(data: ModifyPlatformMiddlewareRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPlatformMiddlewareResponse>;
  /** 保存平台中间件环境变量 {@link ModifyPlatformMiddlewareEnvsRequest} {@link ModifyPlatformMiddlewareEnvsResponse} */
  ModifyPlatformMiddlewareEnvs(data: ModifyPlatformMiddlewareEnvsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPlatformMiddlewareEnvsResponse>;
  /** 保存平台中间件 KV 绑定 {@link ModifyPlatformMiddlewareKvBindsRequest} {@link ModifyPlatformMiddlewareKvBindsResponse} */
  ModifyPlatformMiddlewareKvBinds(data: ModifyPlatformMiddlewareKvBindsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPlatformMiddlewareKvBindsResponse>;
  /** 编辑项目基本信息 {@link ModifyProjectRequest} {@link ModifyProjectResponse} */
  ModifyProject(data: ModifyProjectRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProjectResponse>;
  /** 编辑项目环境变量 {@link ModifyProjectEnvsRequest} {@link ModifyProjectEnvsResponse} */
  ModifyProjectEnvs(data: ModifyProjectEnvsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProjectEnvsResponse>;
  /** 修改自定义域名环境 {@link ModifyZoneCustomDomainEnvRequest} {@link ModifyZoneCustomDomainEnvResponse} */
  ModifyZoneCustomDomainEnv(data: ModifyZoneCustomDomainEnvRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneCustomDomainEnvResponse>;
  /** 写入 KV 记录 {@link PutKVRecordRequest} {@link PutKVRecordResponse} */
  PutKVRecord(data: PutKVRecordRequest, config?: AxiosRequestConfig): AxiosPromise<PutKVRecordResponse>;
  /** 获取 Data API 密钥 {@link RevealDatabaseCredentialRequest} {@link RevealDatabaseCredentialResponse} */
  RevealDatabaseCredential(data: RevealDatabaseCredentialRequest, config?: AxiosRequestConfig): AxiosPromise<RevealDatabaseCredentialResponse>;
  /** 回滚生产部署 {@link RevertDeploymentRequest} {@link RevertDeploymentResponse} */
  RevertDeployment(data: RevertDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<RevertDeploymentResponse>;
  /** 轮转密钥 {@link RotateDatabaseCredentialRequest} {@link RotateDatabaseCredentialResponse} */
  RotateDatabaseCredential(data: RotateDatabaseCredentialRequest, config?: AxiosRequestConfig): AxiosPromise<RotateDatabaseCredentialResponse>;
  /** 解除数据库绑定 {@link UnbindDatabaseRequest} {@link UnbindDatabaseResponse} */
  UnbindDatabase(data: UnbindDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindDatabaseResponse>;
  /** 解除 KV 命名空间与项目的绑定 {@link UnbindKVNamespaceFromProjectRequest} {@link UnbindKVNamespaceFromProjectResponse} */
  UnbindKVNamespaceFromProject(data: UnbindKVNamespaceFromProjectRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindKVNamespaceFromProjectResponse>;
}

export declare type Versions = ["2026-11-13"];

export default Makers;
