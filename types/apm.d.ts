/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** APM 浮点数类型键值对 */
declare interface APMKV {
  /** Key 值定义 */
  Key?: string;
  /** Value 值定义 */
  Value?: number;
}

/** APM 通用 KV 结构 */
declare interface APMKVItem {
  /** Key 值定义 */
  Key: string;
  /** Value 值定义 */
  Value: string;
}

/** 探针有关接口的相关配置 */
declare interface AgentOperationConfigView {
  /** 当前接口配置是否开启了接口白名单配置 */
  RetentionValid?: boolean | null;
  /** RetentionValid为false时生效，接口配置中的黑名单配置，配置中的接口不采集 */
  IgnoreOperation?: string | null;
  /** RetentionValid为true时生效，接口配置中的白名单配置，仅采集配置中的接口 */
  RetentionOperation?: string | null;
}

/** APM Agent 信息 */
declare interface ApmAgentInfo {
  /** Agent 下载地址 */
  AgentDownloadURL?: string;
  /** Collector 上报地址 */
  CollectorURL?: string;
  /** Token 信息 */
  Token?: string;
  /** 外网上报地址 */
  PublicCollectorURL?: string;
  /** 自研 VPC 上报地址 */
  InnerCollectorURL?: string;
  /** 内网上报地址( Private Link 上报地址) */
  PrivateLinkCollectorURL?: string;
}

/** 查询应用配置返回参数 */
declare interface ApmAppConfig {
  /** 实例ID */
  InstanceKey?: string;
  /** 服务名 */
  ServiceName?: string;
  /** URL收敛开关 */
  UrlConvergenceSwitch?: number;
  /** URL收敛阈值 */
  UrlConvergenceThreshold?: number;
  /** URL收敛正则 */
  UrlConvergence?: string;
  /** 异常过滤正则 */
  ExceptionFilter?: string;
  /** 错误码过滤 */
  ErrorCodeFilter?: string;
  /** 服务组件类型 */
  Components?: string;
  /** URL排除正则 */
  UrlExclude?: string;
  /** 日志来源 */
  LogSource?: string;
  /** 日志所在地域 */
  LogRegion?: string;
  /** 是否开启日志 0 关 1 开 */
  IsRelatedLog?: number;
  /** 日志主题ID */
  LogTopicID?: string;
  /** 需过滤的接口名 */
  IgnoreOperationName?: string;
  /** CLS日志集 | ES集群ID */
  LogSet?: string;
  /** 探针每秒上报trace数 */
  TraceRateLimit?: number;
  /** 是否开启线程剖析 */
  EnableSnapshot?: boolean;
  /** 线程剖析超时阈值 */
  SnapshotTimeout?: number;
  /** 是否开启agent */
  AgentEnable?: boolean;
  /** 组件列表 */
  InstrumentList?: Instrument[] | null;
  /** 是否开启链路压缩 */
  TraceSquash?: boolean;
  /** 是否开启应用诊断开关 */
  EventEnable?: boolean;
  /** 探针接口相关配置 */
  AgentOperationConfigView?: AgentOperationConfigView | null;
  /** 是否开启应用日志配置 */
  EnableLogConfig?: boolean;
  /** 应用ID */
  ServiceID?: string | null;
  /** 应用是否开启dashboard配置： false 关（与业务系统保持一致）/true 开（应用级配置） */
  EnableDashboardConfig?: boolean | null;
  /** 是否关联dashboard： 0 关 1 开 */
  IsRelatedDashboard?: number | null;
  /** dashboard ID */
  DashboardTopicID?: string | null;
  /** 是否开启应用级别配置 */
  EnableSecurityConfig?: boolean | null;
  /** 是否开启组件漏洞检测 */
  IsInstrumentationVulnerabilityScan?: number | null;
  /** 是否开启SQL注入分析 */
  IsSqlInjectionAnalysis?: number | null;
  /** 是否开启远程命令执行分析 */
  IsRemoteCommandExecutionAnalysis?: number | null;
  /** 是否开启内存马检测分析 */
  IsMemoryHijackingAnalysis?: number | null;
  /** CLS索引类型(0=全文索引，1=键值索引) */
  LogIndexType?: number;
  /** traceId的索引key: 当CLS索引类型为键值索引时生效 */
  LogTraceIdKey?: string;
  /** 是否开启删除任意文件检测（0-关闭，1-开启） */
  IsDeleteAnyFileAnalysis?: number | null;
  /** 是否开启读取任意文件检测（0-关闭，1-开启） */
  IsReadAnyFileAnalysis?: number | null;
  /** 是否开启上传任意文件检测（0-关闭，1-开启） */
  IsUploadAnyFileAnalysis?: number | null;
  /** 是否开启包含任意文件检测（0-关闭，1-开启） */
  IsIncludeAnyFileAnalysis?: number | null;
  /** 是否开启目录遍历检测（0-关闭，1-开启） */
  IsDirectoryTraversalAnalysis?: number | null;
  /** 是否开启模板引擎注入检测（0-关闭，1-开启） */
  IsTemplateEngineInjectionAnalysis?: number | null;
  /** 是否开启脚本引擎注入检测（0-关闭，1-开启） */
  IsScriptEngineInjectionAnalysis?: number | null;
  /** 是否开启表达式注入检测（0-关闭，1-开启） */
  IsExpressionInjectionAnalysis?: number | null;
  /** 是否开启JNDI注入检测（0-关闭，1-开启） */
  IsJNDIInjectionAnalysis?: number | null;
  /** 是否开启JNI注入检测（0-关闭，1-开启） */
  IsJNIInjectionAnalysis?: number | null;
  /** 是否开启Webshell后门检测（0-关闭，1-开启） */
  IsWebshellBackdoorAnalysis?: number | null;
  /** 是否开启反序列化检测（0-关闭，1-开启） */
  IsDeserializationAnalysis?: number | null;
  /** 接口名称自动收敛开关（0-关闭，1-开启） */
  UrlAutoConvergenceEnable?: boolean;
  /** URL长分段收敛阈值 */
  UrlLongSegmentThreshold?: number;
  /** URL数字分段收敛阈值 */
  UrlNumberSegmentThreshold?: number;
  /** 探针熔断内存阈值 */
  DisableMemoryUsed?: number;
  /** 探针熔断CPU阈值 */
  DisableCpuUsed?: number;
  /** 是否开启SQL参数获取 */
  DbStatementParametersEnabled?: boolean;
  /** 慢SQL阈值 */
  SlowSQLThresholds?: ApmTag[];
  /** 是否开启脱敏规则 */
  EnableDesensitizationRule?: number;
  /** 脱敏规则 */
  DesensitizationRule?: string;
  /** spanId的索引key: 当CLS索引类型为键值索引时生效 */
  LogSpanIdKey?: string;
  /** 自动性能剖析配置 */
  AutoProfilingConfig?: AutoProfilingConfig;
  /** 阈值配置开关。true 表示使用应用级阈值；false 表示使用业务系统级阈值 */
  EnableThresholdConfig?: boolean;
  /** 错误率阈值（%），用于判断应用健康状态为"红色" */
  ErrRateThreshold?: number;
  /** 响应时间预警阈值（ms），用于判断应用健康状态为"黄色" */
  ResponseDurationWarningThreshold?: number;
  /** 是否默认使用探针自带熔断阈值 */
  UseDefaultFuseConfig?: boolean;
  /** 是否开启自动分析 */
  AnalysisAutoEnable?: boolean;
  /** 头采样开关 */
  EnableHeadSampler?: boolean;
  /** 头采样类型枚举值：parentbased_traceidratio： 跟随父类型 */
  HeadSamplerType?: string;
  /** 采样阈值，100等于关闭采样，0表示全采样 */
  HeadSamplerArg?: number;
  /** 是否为跨账号枚举值：0： 否1： 是 */
  CrossAccountStatus?: number;
  /** 跨账号关联ID */
  CrossAccountPeerId?: string;
  /** 自定义 Span 状态配置 */
  SpanStatusConfig?: SpanStatusConfig;
  /** 应用级自定义 Span 状态开关 */
  EnableSpanStatusConfig?: boolean;
}

/** 应用相关的配置列表项 */
declare interface ApmApplicationConfigView {
  /** 业务系统 ID */
  InstanceKey?: string;
  /** 应用名 */
  ServiceName?: string;
  /** 接口过滤 */
  OperationNameFilter?: string;
  /** 错误类型过滤 */
  ExceptionFilter?: string;
  /** HTTP 状态码过滤 */
  ErrorCodeFilter?: string;
  /** 应用诊断开关 */
  EventEnable?: boolean;
  /** URL 收敛开关 0 关 1 开 */
  UrlConvergenceSwitch?: number;
  /** URL 收敛阈值 */
  UrlConvergenceThreshold?: number;
  /** URL 收敛规则正则 */
  UrlConvergence?: string;
  /** URL 排除规则正则 */
  UrlExclude?: string;
  /** 是否开启日志 0 关 1 开 */
  IsRelatedLog?: number;
  /** 日志源 */
  LogSource?: string;
  /** 日志集 */
  LogSet?: string;
  /** 日志主题 */
  LogTopicID?: string;
  /** 方法栈快照开关 true 开启 false 关闭 */
  SnapshotEnable?: boolean;
  /** 慢调用监听触发阈值 */
  SnapshotTimeout?: number;
  /** 探针总开关 */
  AgentEnable?: boolean;
  /** 组件列表开关 */
  InstrumentList?: Instrument[];
  /** 链路压缩开关 */
  TraceSquash?: boolean;
  /** 链路过滤配置 */
  AgentIgnoreOperation?: string;
  /** 开启应用安全开关 */
  EnableSecurityConfig?: boolean;
  /** 是否开启SQL注入检测 */
  IsSqlInjectionAnalysis?: number;
  /** 是否开启组件漏洞检测 */
  IsInstrumentationVulnerabilityScan?: number;
  /** 是否开启远程命令执行检测 */
  IsRemoteCommandExecutionAnalysis?: number;
  /** 是否开启内存泄漏检测 */
  IsMemoryHijackingAnalysis?: number;
  /** 是否开启删除任意文件检测 */
  IsDeleteAnyFileAnalysis?: number;
  /** 是否开启读取任意文件检测 */
  IsReadAnyFileAnalysis?: number;
  /** 是否开启上传任意文件检测 */
  IsUploadAnyFileAnalysis?: number;
  /** 是否开启包含任意文件检测 */
  IsIncludeAnyFileAnalysis?: number;
  /** 是否开启目录遍历检测 */
  IsDirectoryTraversalAnalysis?: number;
  /** 是否开启模板引擎注入检测 */
  IsTemplateEngineInjectionAnalysis?: number;
  /** 是否开启脚本引擎注入检测 */
  IsScriptEngineInjectionAnalysis?: number;
  /** 是否开启表达式注入检测 */
  IsExpressionInjectionAnalysis?: number;
  /** 是否开启JNDI注入检测 */
  IsJndiInjectionAnalysis?: number;
  /** 是否开启JNI注入检测 */
  IsJniInjectionAnalysis?: number;
  /** 是否开启Webshell后门检测 */
  IsWebshellBackdoorAnalysis?: number;
  /** 是否开启反序列化检测 */
  IsDeserializationAnalysis?: number;
  /** 是否开启控制台开关 */
  EnableDashboardConfig?: boolean;
  /** 是否关联Dashboard */
  IsRelatedDashboard?: number;
  /** Dashboard topic */
  DashboardTopicID?: string;
  /** 探针熔断内存阈值 */
  DisableMemoryUsed?: number;
  /** 探针熔断CPU阈值 */
  DisableCpuUsed?: number;
  /** 是否开启SQL参数获取 */
  DbStatementParametersEnabled?: boolean;
  /** 慢SQL阈值 */
  SlowSQLThresholds?: ApmTag[];
  /** 是否开启脱敏规则 */
  EnableDesensitizationRule?: number;
  /** 脱敏规则 */
  DesensitizationRule?: string;
  /** 自动性能剖析任务配置 */
  AutoProfilingConfig?: AutoProfilingConfig;
  /** 阈值配置开关 */
  EnableThresholdConfig?: boolean;
  /** 错误率阈值单位：% */
  ErrRateThreshold?: number;
  /** 响应时间预警阈值单位：ms */
  ResponseDurationWarningThreshold?: number;
  /** 是否使用探针默认熔断阈值 */
  UseDefaultFuseConfig?: boolean;
  /** 是否开启JNDI注入检测 */
  IsJNDIInjectionAnalysis?: string;
  /** 是否开启JNI注入检测 */
  IsJNIInjectionAnalysis?: string;
}

/** 展示apm业务系统与其他云产品关联关系返回体 */
declare interface ApmAssociation {
  /** 关联产品的实例ID */
  PeerId?: string | null;
  /** 关联关系状态：1（启用）、2（不启用）、3（已失效） */
  Status?: number | null;
  /** CKafka消息主题 */
  Topic?: string;
  /** Ckafka消费主题用于Kafka指标投递 */
  MetricTopic?: string;
}

/** 指标维度信息 */
declare interface ApmField {
  /** 指标名 */
  Key?: string;
  /** 指标数值 */
  Value?: number;
  /** 指标所对应的单位 */
  Unit?: string;
  /** 同比结果数组，推荐使用 */
  CompareVals?: APMKVItem[] | null;
  /** 同比上一个周期的具体指标数值 */
  LastPeriodValue?: APMKV[] | null;
  /** 同比指标值，已弃用，不建议使用 */
  CompareVal?: string;
  /** 指标中文名 */
  NameCN?: string;
  /** 指标英文名 */
  NameEN?: string;
}

/** APM 业务系统信息 */
declare interface ApmInstanceDetail {
  /** 业务系统 ID */
  InstanceId?: string;
  /** 业务系统名 */
  Name?: string;
  /** 业务系统描述信息 */
  Description?: string;
  /** 业务系统状态。{1: 初始化中; 2: 运行中; 4: 限流} */
  Status?: number;
  /** 业务系统所属地域 */
  Region?: string;
  /** 业务系统 Tag 列表 */
  Tags?: ApmTag[];
  /** AppID 信息 */
  AppId?: number;
  /** 创建人 Uin */
  CreateUin?: string;
  /** 存储使用量(单位：MB) */
  AmountOfUsedStorage?: number;
  /** 该业务系统服务端应用数量 */
  ServiceCount?: number;
  /** 日均上报 Span 数 */
  CountOfReportSpanPerDay?: number;
  /** Trace 数据保存时长（单位：天） */
  TraceDuration?: number;
  /** 业务系统上报额度 */
  SpanDailyCounters?: number;
  /** 业务系统是否已开通计费（0=未开通，1=已开通） */
  BillingInstance?: number;
  /** 错误警示线（单位：%） */
  ErrRateThreshold?: number;
  /** 采样率（单位：%） */
  SampleRate?: number;
  /** 是否开启错误采样（0=关, 1=开） */
  ErrorSample?: number;
  /** 采样慢调用保存阈值（单位：ms） */
  SlowRequestSavedThreshold?: number;
  /** CLS 日志所在地域 */
  LogRegion?: string;
  /** 日志源 */
  LogSource?: string;
  /** 日志功能开关（0=关， 1=开） */
  IsRelatedLog?: number;
  /** 日志主题 ID */
  LogTopicID?: string;
  /** 该业务系统客户端应用数量 */
  ClientCount?: number;
  /** 该业务系统最近2天活跃应用数量 */
  TotalCount?: number;
  /** CLS 日志集 */
  LogSet?: string;
  /** Metric 数据保存时长（单位：天） */
  MetricDuration?: number;
  /** 用户自定义展示标签列表 */
  CustomShowTags?: string[];
  /** 业务系统计费模式（1为预付费，0为按量付费） */
  PayMode?: number;
  /** 业务系统计费模式是否生效 */
  PayModeEffective?: boolean;
  /** 响应时间警示线（单位：ms） */
  ResponseDurationWarningThreshold?: number;
  /** 是否免费（0=否，1=限额免费，2=完全免费），默认0 */
  Free?: number;
  /** 是否 TSF 默认业务系统（0=否，1=是） */
  DefaultTSF?: number;
  /** 是否关联 Dashboard（0=关, 1=开） */
  IsRelatedDashboard?: number;
  /** 关联的 Dashboard ID */
  DashboardTopicID?: string;
  /** 是否开启组件漏洞检测（0=关， 1=开） */
  IsInstrumentationVulnerabilityScan?: number;
  /** 是否开启 SQL 注入分析（0=关， 1=开） */
  IsSqlInjectionAnalysis?: number;
  /** 限流原因。{1: 正式版限额;2: 试用版限额;4: 试用版到期;8: 账号欠费} */
  StopReason?: number;
  /** 是否开远程命令执行检测（0=关， 1=开） */
  IsRemoteCommandExecutionAnalysis?: number;
  /** 是否开内存马执行检测（0=关， 1=开） */
  IsMemoryHijackingAnalysis?: number;
  /** CLS索引类型(0=全文索引，1=键值索引) */
  LogIndexType?: number;
  /** traceId的索引key: 当CLS索引类型为键值索引时生效 */
  LogTraceIdKey?: string;
  /** 是否开启删除任意文件检测（0-关闭，1-开启） */
  IsDeleteAnyFileAnalysis?: number;
  /** 是否开启读取任意文件检测（0-关闭，1-开启） */
  IsReadAnyFileAnalysis?: number;
  /** 是否开启上传任意文件检测（0-关闭，1-开启） */
  IsUploadAnyFileAnalysis?: number;
  /** 是否开启包含任意文件检测（0-关闭，1-开启） */
  IsIncludeAnyFileAnalysis?: number;
  /** 是否开启目录遍历检测（0-关闭，1-开启） */
  IsDirectoryTraversalAnalysis?: number;
  /** 是否开启模板引擎注入检测（0-关闭，1-开启） */
  IsTemplateEngineInjectionAnalysis?: number;
  /** 是否开启脚本引擎注入检测（0-关闭，1-开启） */
  IsScriptEngineInjectionAnalysis?: number;
  /** 是否开启表达式注入检测（0-关闭，1-开启） */
  IsExpressionInjectionAnalysis?: number;
  /** 是否开启JNDI注入检测（0-关闭，1-开启） */
  IsJNDIInjectionAnalysis?: number;
  /** 是否开启JNI注入检测（0-关闭，1-开启） */
  IsJNIInjectionAnalysis?: number;
  /** 是否开启Webshell后门检测（0-关闭，1-开启） */
  IsWebshellBackdoorAnalysis?: number;
  /** 是否开启反序列化检测（0-关闭，1-开启） */
  IsDeserializationAnalysis?: number;
  /** 业务系统鉴权 token */
  Token?: string;
  /** URL长分段收敛阈值 */
  UrlLongSegmentThreshold?: number;
  /** URL数字分段收敛阈值 */
  UrlNumberSegmentThreshold?: number;
  /** spanId的索引key: 当CLS索引类型为键值索引时生效 */
  LogSpanIdKey?: string;
  /** 是否禁用 AI 能力单位：无 */
  DisableAiAbility?: number;
  /** 是否为跨账号枚举值：0： 否1： 是 */
  CrossAccountStatus?: number;
  /** 跨账号关联ID */
  CrossAccountPeerId?: string;
  /** 开启Token展示安全保护单位：是、否 */
  TokenDisplayProtection?: number;
  /** 自定义 Span 状态配置 */
  SpanStatusConfig?: SpanStatusConfig;
}

/** 指标列表单元 */
declare interface ApmMetricRecord {
  /** field数组，用于指标的查询结果 */
  Fields?: ApmField[];
  /** tag数组，用于区分 Groupby 的对象 */
  Tags?: ApmTag[];
}

/** 展示apm业务系统关联prometheus关系返回体 */
declare interface ApmPrometheusRules {
  /** 指标匹配规则ID */
  Id?: number;
  /** 指标匹配规则名 */
  Name?: string | null;
  /** 规则生效的应用。生效于全部应用就传空字符串 */
  ServiceName?: string | null;
  /** 指标匹配规则状态：1(启用)、2（不启用） */
  Status?: number | null;
  /** 指标匹配规则 */
  MetricNameRule?: string | null;
  /** 匹配类型：0精准匹配，1前缀匹配，2后缀匹配 */
  MetricMatchType?: number | null;
  /** 是否追加资源属性 */
  AppendResourceAttributes?: boolean;
  /** 实际生效的关联记录 ID（存量 0 解析为默认关联） */
  AssociationId?: number | null;
}

/** 采样配置信息 */
declare interface ApmSampleConfig {
  /** 实例ID */
  InstanceKey?: string;
  /** 服务名 */
  ServiceName?: string;
  /** 采样名字 */
  SampleName?: string;
  /** 接口名 */
  OperationName?: string;
  /** 采样的span数 */
  SpanNum?: number;
  /** 采样配置开关 0 关 1 开 */
  Status?: number;
  /** tags数组 */
  Tags?: APMKVItem[] | null;
  /** 采样率 */
  SampleRate?: number;
  /** 0=精确匹配（默认）；1=前缀匹配；2=后缀匹配 */
  OperationType?: number | null;
  /** 配置Id */
  Id?: number | null;
}

/** apm应用指标信息 */
declare interface ApmServiceMetric {
  /** filed数组 */
  Fields?: ApmField[] | null;
  /** tag数组 */
  Tags?: ApmTag[] | null;
  /** 应用信息 */
  ServiceDetail?: ServiceDetail | null;
}

/** 维度（标签）对象 */
declare interface ApmTag {
  /** 维度Key(列名，标签Key) */
  Key: string;
  /** 维度值（标签值） */
  Value: string;
}

/** APM应用实例漏洞相关信息 */
declare interface ApmVulnerabilityServiceDetail {
  /** 应用实例 */
  ServiceInstance?: string | null;
  /** 漏洞所在jar包路径 */
  Path?: string | null;
  /** 最近发生时间 */
  LastOccurTime?: number | null;
}

/** 自动性能剖析配置 */
declare interface AutoProfilingConfig {
  /** 自动CPU剖析任务开关 */
  CpuProfilingEnable?: boolean;
  /** 自动内存剖析任务开关 */
  MemoryProfilingEnable?: boolean;
  /** 自动CPU剖析任务阈值 */
  CpuProfilingThreshold?: number;
  /** 自动内存剖析任务阈值 */
  MemoryProfilingThreshold?: number;
  /** CPU自动剖析任务时长 */
  CpuProfilingDuration?: number;
  /** 内存自动剖析任务时长 */
  MemoryProfilingDuration?: number;
}

/** CVM元数据 */
declare interface CVMMeta {
  /** 地域 */
  Region?: string | null;
  /** 业务系统ID */
  InstanceID?: string | null;
  /** 业务系统ID */
  InstanceId?: string | null;
}

/** 接口参数列表 */
declare interface ChartData {
  /** 接口参数id列表 */
  Series?: Series[];
  /** 接口参数列表 */
  YAxis?: YAxis[];
}

/** 包含了视图中节点组件类型的数量 */
declare interface ComponentTopologyView {
  /** 服务纬度的节点数量 */
  Service?: number | null;
  /** 数据库节点数量 */
  Database?: number | null;
  /** 消息队列节点数量 */
  MQ?: number | null;
}

/** 错误Span的数据项 */
declare interface ErrorSpan {
  /** 异常SpanId */
  SpanID?: string;
  /** 异常信息 */
  ErrorMessage?: string;
}

/** 具体单个配置 */
declare interface ErrorSpanConf {
  /** 错误类型匹配规则列表 */
  ErrorObjectPatterns?: string[] | null;
  /** 错误码匹配规则列表 */
  ErrorCodes?: string[] | null;
}

/** 查询过滤参数 */
declare interface Filter {
  /** 过滤方式（=, !=, in） */
  Type: string;
  /** 过滤维度名详情参考实际接口字段描述 */
  Key: string;
  /** 过滤值，in过滤方式用逗号分割多个值 */
  Value: string;
}

/** 查询过滤参数 */
declare interface GeneralFilter {
  /** 过滤维度名 */
  Key: string;
  /** 过滤值 */
  Value: string;
}

/** 组件 */
declare interface Instrument {
  /** 组件名称 */
  Name?: string;
  /** 组件开关 */
  Enable?: boolean;
}

/** 指标曲线数据 */
declare interface Line {
  /** 指标名 */
  MetricName?: string;
  /** 指标中文名 */
  MetricNameCN?: string;
  /** 时间序列 */
  TimeSerial?: number[];
  /** 数据序列 */
  DataSerial?: number[];
  /** 维度列表 */
  Tags?: ApmTag[];
  /** 指标数据单位 */
  MetricUnit?: string;
}

/** 排序字段 */
declare interface OrderBy {
  /** 需要排序的字段，现支持 startTIme, endTime, duration */
  Key: string;
  /** asc 顺序排序 / desc 倒序排序 */
  Value: string;
}

/** 拓扑图节点状态 */
declare interface OverviewStats {
  /** 应用节点状态 */
  ServiceStats?: TopologyNodeStats;
  /** 数据库节点状态 */
  DatabaseStats?: TopologyNodeStats;
  /** 消息队列节点状态 */
  MQStats?: TopologyNodeStats;
  /** 节点总数 */
  TotalNodes?: number;
  /** 健康节点总数 */
  HealthyNodes?: number;
  /** 警告节点总数 */
  WarningNodes?: number;
  /** 错误节点总数 */
  ErrorNodes?: number;
}

/** 节点位置信息 */
declare interface Position {
  /** 节点位置横坐标 */
  X?: number | null;
  /** 节点位置纵坐标 */
  Y?: number | null;
}

/** 查询 */
declare interface QueryMetricItem {
  /** 指标名 */
  MetricName: string;
  /** 同比，现支持 CompareByYesterday (与昨天相比)和CompareByLastWeek (与上周相比) */
  Compares?: string[];
  /** 同比，已弃用，不建议使用 */
  Compare?: string;
}

/** 资源层信息 */
declare interface Resource {
  /** 资源类型 */
  Type?: string[] | null;
  /** tke资源层信息 */
  TKEMeta?: TkeMeta[];
  /** cvm资源信息 */
  CVMMeta?: CVMMeta[] | null;
}

/** 包含了节点的组件数量和健康度数量 */
declare interface SelectorView {
  /** 组件数量 */
  Component?: ComponentTopologyView | null;
}

/** 视图方案勾选情况 */
declare interface Selectors {
  /** 组件勾选情况 */
  Component?: string[] | null;
}

/** 耗时消耗时间 */
declare interface Series {
  /** 耗时列表信息 */
  Data: number[];
  /** 描述 */
  Stack: string;
  /** 字段名 */
  Name?: string | null;
}

/** 应用详细信息 */
declare interface ServiceDetail {
  /** 应用ID */
  ServiceID?: string | null;
  /** 业务系统ID */
  InstanceKey?: string | null;
  /** 用户appid */
  AppID?: number | null;
  /** 主账号uin */
  CreateUIN?: string | null;
  /** 应用名 */
  ServiceName?: string | null;
  /** 应用描述 */
  ServiceDescription?: string | null;
  /** 地域 */
  Region?: string | null;
  /** 标签 */
  Tags?: ApmTag[] | null;
  /** 业务系统名称 */
  InstanceName?: string;
  /** 阈值配置开关。true 表示使用应用级阈值；false 表示使用业务系统级阈值 */
  EnableThresholdConfig?: boolean | null;
  /** 错误率阈值（%），用于判断应用健康状态为"红色"单位：% */
  ErrRateThreshold?: number | null;
  /** 响应时间预警阈值（ms），用于判断应用健康状态为"黄色"单位：ms */
  ResponseDurationWarningThreshold?: number | null;
  /** 用户appid */
  AppId?: string;
  /** 主账号uin */
  CreateUin?: string;
}

/** 应用对应的链路上下游应用集合 */
declare interface ServiceRelation {
  /** 应用名 */
  ServiceName?: string;
  /** 上游应用集合 */
  UpstreamServices?: string[];
  /** 下游应用集合 */
  DownstreamServices?: string[];
}

/** Span 对象 */
declare interface Span {
  /** Trace ID */
  TraceID?: string;
  /** 日志 */
  Logs?: SpanLog[];
  /** 标签 */
  Tags?: SpanTag[];
  /** 上报应用服务信息 */
  Process?: SpanProcess;
  /** 产生时间戳(毫秒) */
  Timestamp?: number;
  /** Span 名称 */
  OperationName?: string;
  /** 关联关系 */
  References?: SpanReference[];
  /** 产生时间戳(微秒) */
  StartTime?: number;
  /** 持续耗时(微妙) */
  Duration?: number;
  /** Span ID */
  SpanID?: string;
  /** 产生时间戳(毫秒) */
  StartTimeMillis?: number;
  /** Parent Span ID */
  ParentSpanID?: string;
}

/** Span日志部分 */
declare interface SpanLog {
  /** 日志时间戳 */
  Timestamp: number;
  /** 标签 */
  Fields: SpanTag[];
}

/** 服务相关信息 */
declare interface SpanProcess {
  /** 应用服务名称 */
  ServiceName: string;
  /** Tags 标签数组 */
  Tags: SpanTag[];
}

/** Span上下游关联关系 */
declare interface SpanReference {
  /** 关联关系类型 */
  RefType: string;
  /** Span ID */
  SpanID: string;
  /** Trace ID */
  TraceID: string;
}

/** https://iwiki.woa.com/p/4035597532自定义 Span 状态 */
declare interface SpanStatusConfig {
  /** 标记为错误规则组 */
  MarkAsError?: ErrorSpanConf | null;
  /** 标记为正常规则组 */
  MarkAsOk?: ErrorSpanConf | null;
}

/** 标签 */
declare interface SpanTag {
  /** 标签类型 */
  Type: string;
  /** 标签Key */
  Key: string;
  /** 标签值 */
  Value: string;
}

/** 树形结构 */
declare interface SpanTreeView {
  /** 树结构json串 */
  TreeData?: string;
  /** 列表 */
  ChartData?: ChartData;
  /** Trace概览信息 */
  TraceOverview?: TraceOverview;
  /** 压缩编码后的树结构json串 */
  CompressedTreeData?: string;
  /** 整条链路的 span 数量是否超过限制 */
  CntExceeded?: boolean;
  /** 是否有内部查询超时 */
  QueryTimeout?: boolean;
  /** 链路中 span 总数量 */
  SpanTotalCnt?: number;
  /** 过滤视图的标签值列表 */
  FilterViewTagValues?: TagValues[];
}

/** 维度值（值为List） */
declare interface TagValues {
  /** 维度键 */
  Key?: string;
  /** 维度值 */
  Values?: string[];
}

/** tke资源元数据 */
declare interface TkeMeta {
  /** 地域 */
  Region?: string;
  /** 集群ID */
  ClusterID?: string;
  /** pod name */
  PodName?: string;
  /** 命名空间 */
  Namespace?: string;
  /** 工作负载 */
  Deployment?: string;
  /** pod ip */
  PodIP?: string;
  /** node ip */
  NodeIP?: string;
}

/** 拓扑图边定义 */
declare interface TopologyEdgeNew {
  /** 源节点 */
  Source?: string;
  /** 边ID */
  Id?: string;
  /** 边权重 */
  Weight?: number | null;
  /** 目标节点 */
  Target?: string;
  /** 响应时间 */
  Duration?: number | null;
  /** 错误率 */
  ErrRate?: number | null;
  /** 吞吐量 */
  Qps?: number | null;
  /** 边类型 */
  Type?: string | null;
  /** 边颜色 */
  Color?: string | null;
  /** Sql调用数 */
  SqlRequestCount?: number | null;
  /** Sql调用错误数 */
  SqlErrorRequestCount?: number | null;
  /** 边上源节点类型 应用/MQ/DB */
  SourceComp?: string;
  /** 边上目标节点类型 应用/MQ/DB */
  TargetComp?: string;
  /** 组件间调用次数 */
  ReqCnt?: number;
}

/** 拓扑图边节点 */
declare interface TopologyNode {
  /** 错误率 */
  ErrRate?: number | null;
  /** 节点类型 */
  Kind?: string | null;
  /** 节点名 */
  Name?: string;
  /** 节点权重 */
  Weight?: number | null;
  /** 节点颜色 */
  Color?: string | null;
  /** 响应时间 */
  Duration?: number | null;
  /** 吞吐量 */
  Qps?: number | null;
  /** 节点类型 */
  Type?: string | null;
  /** 节点ID */
  Id?: string;
  /** 节点大小 */
  Size?: string | null;
  /** 节点是否为组件类型 */
  IsModule?: boolean | null;
  /** 节点位置信息 */
  Position?: Position | null;
  /** 节点标签 */
  Tags?: ApmTag[] | null;
  /** 节点是否可以下钻 */
  CanDrillDown?: boolean | null;
  /** 资源层信息 */
  Resource?: Resource | null;
  /** 拓扑节点视图名字 */
  NodeView?: string;
  /** MQ 消费者视角的响应时间 ms */
  ConsumerDuration?: number;
  /** MQ 消费者视角的错误率 % */
  ConsumerErrRate?: number;
  /** MQ 消费者视角的吞吐量 */
  ConsumerQps?: number;
  /** 应用 ID */
  ServiceId?: string;
  /** 调用次数 */
  ReqCnt?: number;
  /** 消息队列消费者视角的调用次数 */
  ConsumerReqCnt?: number;
  /** 应用 ID */
  ServiceID?: string;
}

/** 拓扑图应用节点状态 */
declare interface TopologyNodeStats {
  /** 节点总数 */
  Total?: number;
  /** 健康节点数量 */
  Healthy?: number;
  /** 警告节点数量 */
  Warning?: number;
  /** 异常节点数量 */
  Error?: number;
}

/** Trace概览查询 */
declare interface TraceOverview {
  /** traceID调用状态 */
  Status?: number | null;
  /** TraceId查询 */
  TraceID?: string;
  /** 错误信息 */
  ErrorMsg?: string | null;
  /** 服务名 */
  ServiceName?: string | null;
  /** 耗时 */
  Duration?: number;
  /** 接口名 */
  Operation?: string;
  /** 开始时间（微秒） */
  StartTime?: number;
  /** 应用数 */
  ApplicationCount?: number;
  /** 异常Span列表 */
  ErrorSpans?: ErrorSpan[] | null;
}

/** 接口列表 */
declare interface YAxis {
  /** 接口列表 */
  Keys?: string[];
  /** 接口列表 */
  Data?: string[];
}

declare interface CreateApmInstanceRequest {
  /** 业务系统名 */
  Name: string;
  /** 业务系统描述信息 */
  Description?: string;
  /** Trace 数据保存时长（单位：天，默认存储时长为3天） */
  TraceDuration?: number;
  /** 业务系统 Tag 列表 */
  Tags?: ApmTag[];
  /** 业务系统上报额度值，默认赋值为0表示不限制上报额度，已废弃 */
  SpanDailyCounters?: number;
  /** 业务系统的计费模式（0=按量付费，1=预付费） */
  PayMode?: number;
  /** 是否为免费版业务系统（0=付费版；1=TSF 受限免费版；2=免费版） */
  Free?: number;
}

declare interface CreateApmInstanceResponse {
  /** 业务系统 ID */
  InstanceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateApmPrometheusRuleRequest {
  /** 指标匹配规则名 */
  Name: string;
  /** 规则生效的应用。作用全部应用就传空字符串 */
  ServiceName: string;
  /** 指标匹配类型：0精准匹配，1前缀匹配，2后缀匹配 */
  MetricMatchType: number;
  /** 客户定义的命中指标名规则。 */
  MetricNameRule: string;
  /** 业务系统ID */
  InstanceId: string;
  /** 是否追加资源属性 */
  AppendResourceAttributes?: boolean;
  /** 归属的关联记录 ID，0 或不传表示跟随默认关联 */
  AssociationId?: number;
}

declare interface CreateApmPrometheusRuleResponse {
  /** 指标匹配规则的ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateApmSampleConfigRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 采样率 */
  SampleRate: number;
  /** 应用名 */
  ServiceName: string;
  /** 采样规则名 */
  SampleName: string;
  /** 采样Tags */
  Tags?: APMKVItem[];
  /** 接口名 */
  OperationName?: string;
  /** 0=精确匹配（默认）；1=前缀匹配；2=后缀匹配 */
  OperationType?: number;
}

declare interface CreateApmSampleConfigResponse {
  /** 采样配置参数 */
  ApmSampleConfig?: ApmSampleConfig;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProfileTaskRequest {
  /** 应用名称 */
  ServiceName: string;
  /** APM业务系统ID */
  InstanceId: string;
  /** 应用实例（在线） */
  ServiceInstance: string;
  /** 事件类型（cpu、alloc） */
  Event: string;
  /** 任务持续时长(单位：毫秒)，范围限制在5~180秒 */
  Duration: number;
  /** 执行次数，范围限制在1~100次 */
  AllTimes: number;
  /** 开始时间戳，0代表从当前开始(单位：秒) */
  StartTime?: number;
  /** 任务执行间隔(单位：毫秒)，范围限制在10~600秒，不可小于1.5倍的Duration */
  TaskInterval?: number;
}

declare interface CreateProfileTaskResponse {
  /** 任务ID */
  TaskId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteApmSampleConfigRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 采样规则名 */
  SampleName: string;
}

declare interface DeleteApmSampleConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmAgentRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 接入方式，现支持 skywalking, ot, ebpf 方式接入上报，不填默认为 ot */
  AgentType?: string;
  /** 上报环境，现支持 pl (内网上报), public (外网), inner (自研 VPC )环境上报，不传默认为 public */
  NetworkMode?: string;
  /** 语言，现支持 java, golang, php, python, dotNet, nodejs 语言上报，不传默认为 golang */
  LanguageEnvironment?: string;
  /** 上报方式，已弃用 */
  ReportMethod?: string;
}

declare interface DescribeApmAgentResponse {
  /** Agent 信息 */
  ApmAgent?: ApmAgentInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmAllVulCountRequest {
  /** 秒级时间戳 */
  StartTime: number;
  /** 秒级时间戳 */
  EndTime: number;
}

declare interface DescribeApmAllVulCountResponse {
  /** 包含漏洞指标以及业务系统个数 */
  VulnerabilityList?: ApmMetricRecord[];
  /** 总漏洞个数 */
  VulnerabilityCount?: number;
  /** 严重漏洞个数 */
  ImportantVulnerabilityCount?: number;
  /** 高危漏洞个数 */
  CriticalVulnerabilityCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmApplicationConfigRequest {
  /** 实例ID */
  InstanceId: string;
  /** 服务名称 */
  ServiceName: string;
}

declare interface DescribeApmApplicationConfigResponse {
  /** Apm应用配置 */
  ApmAppConfig?: ApmAppConfig | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmAssociationRequest {
  /** 关联的产品名，当前只支持Prometheus */
  ProductName: string;
  /** 业务系统名 */
  InstanceId: string;
}

declare interface DescribeApmAssociationResponse {
  /** 关联的产品实例ID */
  ApmAssociation?: ApmAssociation;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmInstancesRequest {
  /** Tag 列表 */
  Tags?: ApmTag[];
  /** 按业务系统名过滤，支持模糊检索 */
  InstanceName?: string;
  /** 按业务系统 ID 过滤，支持模糊检索 */
  InstanceId?: string;
  /** 按业务系统 ID 过滤 */
  InstanceIds?: string[];
  /** 是否查询官方 Demo 业务系统（0=非 Demo 业务系统，1=Demo 业务系统，默认为0） */
  DemoInstanceFlag?: number;
  /** 是否查询全地域业务系统（0=不查询全地域，1=查询全地域，默认为0） */
  AllRegionsFlag?: number;
  /** 页码，从1开始单位：页 */
  PageIndex?: number;
  /** 每页数量，默认20，最大100单位：个 */
  PageSize?: number;
  /** 搜索参数（OR 匹配 Name / InstanceKey） */
  Keyword?: string;
  /** 排序类型：ASC | DESC */
  OrderDirection?: string;
  /** 排序字段：ServiceCount / TotalCount */
  OrderBy?: string;
}

declare interface DescribeApmInstancesResponse {
  /** APM 业务系统列表 */
  Instances?: ApmInstanceDetail[];
  /** 总数单位：个 */
  TotalCount?: number;
  /** 页码，从1开始 单位：页 */
  PageIndex?: number;
  /** 每页数量，默认20，最大100单位：个 */
  PageSize?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmPrometheusRuleRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 按有效关联过滤，0 或不传表示不过滤 */
  AssociationId?: number;
}

declare interface DescribeApmPrometheusRuleResponse {
  /** 指标匹配规则 */
  ApmPrometheusRules?: ApmPrometheusRules[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmSQLInjectionDetailRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 限制 */
  Limit?: number;
  /** 偏移量 */
  Offset?: number;
  /** 秒级时间戳 */
  StartTime?: number;
  /** 秒级时间戳 */
  EndTime?: number;
  /** 排序 */
  OrderBy?: OrderBy;
  /** 查询过滤条件 */
  Filters?: Filter[];
  /** 聚合维度 */
  GroupBy?: string[];
  /** 指标列表 */
  Metrics?: QueryMetricItem[];
}

declare interface DescribeApmSQLInjectionDetailResponse {
  /** SQL相关维度信息 */
  Tags?: ApmTag[];
  /** 链路相关信息 */
  Records?: ApmMetricRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmSampleConfigRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 采样规则名 */
  SampleName?: string;
}

declare interface DescribeApmSampleConfigResponse {
  /** 采样配置列表 */
  ApmSampleConfigs?: ApmSampleConfig[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmServiceMetricRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 应用名 */
  ServiceName?: string;
  /** 应用ID */
  ServiceID?: string;
  /** 开始时间 */
  StartTime?: number;
  /** 结束时间 */
  EndTime?: number;
  /** 排序 */
  OrderBy?: OrderBy;
  /** 是否demo模式 */
  Demo?: boolean;
  /** 应用状态筛选，可枚举的值为：health、warning、error。如果选中多个状态用逗号隔开，例如："warning,error" */
  ServiceStatus?: string;
  /** 标签列表 */
  Tags?: ApmTag[];
  /** 页码 */
  Page?: number;
  /** 页大小 */
  PageSize?: number;
  /** 过滤条件 */
  Filters?: Filter[];
}

declare interface DescribeApmServiceMetricResponse {
  /** 应用指标列表 */
  ServiceMetricList?: ApmServiceMetric[];
  /** 符合筛选条件的应用数 */
  TotalCount?: number;
  /** 警示异常应用数 */
  WarningErrorCount?: number;
  /** 应用总数 */
  ApplicationCount?: number;
  /** 页码 */
  Page?: number;
  /** 页大小 */
  PageSize?: number;
  /** 异常应用数 */
  ErrorCount?: number;
  /** 警示应用数 */
  WarningCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmVulnerabilityCountRequest {
  /** APM业务系统ID */
  InstanceId: string;
  /** APM应用名称 */
  ServiceName: string;
  /** 秒级时间戳 */
  StartTime: number;
  /** 秒级时间戳 */
  EndTime?: number;
  /** 查询的数据类型，攻击检测为“attack_detect” */
  Type?: string;
}

declare interface DescribeApmVulnerabilityCountResponse {
  /** 包含漏洞指标以及业务系统个数 */
  VulnerabilityList?: ApmMetricRecord[];
  /** 总漏洞个数 */
  VulnerabilityCount?: number;
  /** 严重漏洞个数 */
  ImportantVulnerabilityCount?: number;
  /** 高危漏洞个数 */
  CriticalVulnerabilityCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApmVulnerabilityDetailRequest {
  /** 秒级时间戳 */
  StartTime: number;
  /** 秒级时间戳 */
  EndTime: number;
  /** APM业务系统ID */
  InstanceId: string;
  /** 条件过滤，必填service.name, instrumentation.name, version, vul.id */
  Filters?: Filter[];
}

declare interface DescribeApmVulnerabilityDetailResponse {
  /** 漏洞详情 */
  Tags?: ApmTag[];
  /** 漏洞相关业务系统列表 */
  ServiceInstanceList?: ApmVulnerabilityServiceDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGeneralApmApplicationConfigRequest {
  /** 应用名 */
  ServiceName: string;
  /** 业务系统ID */
  InstanceId: string;
}

declare interface DescribeGeneralApmApplicationConfigResponse {
  /** 应用配置项 */
  ApmApplicationConfigView?: ApmApplicationConfigView;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGeneralMetricDataRequest {
  /** 需要查询的指标名称，不可自定义输入，[详情请见。](https://cloud.tencent.com/document/product/248/101681) */
  Metrics: string[];
  /** 业务系统 ID */
  InstanceId: string;
  /** 视图名称，不可自定义输入。[详情请见。](https://cloud.tencent.com/document/product/248/101681) */
  ViewName: string;
  /** 要过滤的维度信息，不同视图有对应的指标维度，[详情请见。](https://cloud.tencent.com/document/product/248/101681) */
  Filters: GeneralFilter[];
  /** 聚合维度，不同视图有对应的指标维度，[详情请见。](https://cloud.tencent.com/document/product/248/101681) */
  GroupBy?: string[];
  /** 起始时间的时间戳，支持查询30天内的指标数据。（单位：秒） */
  StartTime?: number;
  /** 结束时间的时间戳，支持查询30天内的指标数据。（单位：秒） */
  EndTime?: number;
  /** 是否按固定时间跨度聚合，填入1及大于1的值按1处理，不填按0处理。- 填入0，则计算开始时间到截止时间的指标数据。- 填入1，则会按照开始时间到截止时间的时间跨度选择聚合粒度： - 时间跨度 (0,12) 小时，则按一分钟粒度聚合。 - 时间跨度 [12,48] 小时，则按五分钟粒度聚合。 - 时间跨度 (48, +∞) 小时，则按一小时粒度聚合。 */
  Period?: number;
  /** 对查询指标进行排序：Key 填写云 API 指标名称，[详情请见。](https://cloud.tencent.com/document/product/248/101681)Value 填写排序方式： - asc：对查询指标进行升序排序- desc：对查询指标进行降序排序 */
  OrderBy?: OrderBy;
  /** 查询指标的限制条数，目前最多展示50条数据，PageSize取值为1-50，上送PageSize则根据PageSize的值展示限制条数。 */
  PageSize?: number;
}

declare interface DescribeGeneralMetricDataResponse {
  /** 指标结果集 */
  Records?: Line[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGeneralOTSpanListRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** Span 查询开始时间戳（单位：秒） */
  StartTime: number;
  /** Span 查询结束时间戳（单位：秒） */
  EndTime: number;
  /** 通用过滤参数 支持的过滤key如service.name */
  Filters?: Filter[];
  /** 排序现支持的 Key 有：startTime(开始时间)endTime(结束时间)duration(响应时间)现支持的 Value 有：desc(降序排序)asc(升序排序) */
  OrderBy?: OrderBy;
  /** 业务自身服务名，控制台用户请填写taw */
  BusinessName?: string;
  /** 单页项目个数，默认为10000，合法取值范围为0～10000 */
  Limit?: number;
  /** 分页 */
  Offset?: number;
}

declare interface DescribeGeneralOTSpanListResponse {
  /** 总数量 */
  TotalCount?: number;
  /** Spans字段中包含了链路数据的全部内容，由于数据经过了压缩，需要对结果进行如下三步转换，以还原始的文本。将Spans字段中的文本进行 Base64 解码，得到经过压缩后字节数组。使用 gzip 对压缩后的字节数组进行解压，得到压缩前的字节数组。使用 UTF-8 字符集，将压缩前的字节数组转换为文本。 */
  Spans?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGeneralSpanListRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** Span 查询开始时间戳（单位：秒） */
  StartTime: number;
  /** Span 查询结束时间戳（单位：秒） */
  EndTime: number;
  /** 通用过滤参数 支持的过滤key如service.name */
  Filters?: Filter[];
  /** 排序现支持的 Key 有：startTime(开始时间)endTime(结束时间)duration(响应时间)现支持的 Value 有：desc(降序排序)asc(升序排序) */
  OrderBy?: OrderBy;
  /** 业务自身服务名，控制台用户请填写taw */
  BusinessName?: string;
  /** 单页项目个数，默认为1000，合法取值范围为1～1000 */
  Limit?: number;
  /** 分页 */
  Offset?: number;
}

declare interface DescribeGeneralSpanListResponse {
  /** 总数量 */
  TotalCount?: number;
  /** Span 分页列表 */
  Spans?: Span[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMetricRecordsRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 指标列表 */
  Metrics: QueryMetricItem[];
  /** 开始时间（单位为秒） */
  StartTime: number;
  /** 结束时间（单位为秒） */
  EndTime: number;
  /** 聚合维度 */
  GroupBy: string[];
  /** 过滤条件 */
  Filters?: Filter[];
  /** Or 过滤条件 */
  OrFilters?: Filter[];
  /** 排序现支持的 Key 有：startTime(开始时间)endTime(结束时间)duration(响应时间)现支持的 Value 有：desc(降序排序)asc(升序排序) */
  OrderBy?: OrderBy;
  /** 业务名称，控制台用户请填写taw。 */
  BusinessName?: string;
  /** 特殊处理查询结果 */
  Type?: string;
  /** 每页大小，默认为1000，合法取值范围为0~1000 */
  Limit?: number;
  /** 分页起始点 */
  Offset?: number;
  /** 页码 */
  PageIndex?: number;
  /** 页长 */
  PageSize?: number;
  /** 应用Id */
  ServiceID?: string;
}

declare interface DescribeMetricRecordsResponse {
  /** 指标结果集 */
  Records?: ApmMetricRecord[];
  /** 查询指标结果集条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOPRAllVulCountRequest {
  /** 秒级时间戳 */
  StartTime: number;
  /** 秒级时间戳 */
  EndTime: number;
}

declare interface DescribeOPRAllVulCountResponse {
  /** 包含漏洞指标以及业务系统个数 */
  VulnerabilityList?: ApmMetricRecord[];
  /** 总漏洞个数 */
  VulnerabilityCount?: number;
  /** 严重漏洞个数 */
  ImportantVulnerabilityCount?: number;
  /** 高危漏洞个数 */
  CriticalVulnerabilityCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRelatedServicesOnTraceRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 查询开始时间 */
  StartTime: number;
  /** 查询结束时间 */
  EndTime: number;
  /** 应用名 */
  ServiceName?: string;
  /** 是否为应用拓扑查询 */
  IsServiceTopology?: boolean;
}

declare interface DescribeRelatedServicesOnTraceResponse {
  /** 查询的总链路数 */
  TotalTraces?: number;
  /** 查询到的应用的数量 */
  TotalServices?: number;
  /** 挑选的链路数量 */
  SelectedTraces?: number;
  /** 相关的服务/应用名列表 */
  ServiceRelations?: ServiceRelation[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeServiceOverviewRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 指标列表 */
  Metrics: QueryMetricItem[];
  /** 开始时间（单位：秒） */
  StartTime: number;
  /** 结束时间（单位：秒） */
  EndTime: number;
  /** 聚合维度 */
  GroupBy: string[];
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序方式Value 填写：- asc：对查询指标进行升序排序- desc：对查询指标进行降序排序 */
  OrderBy?: OrderBy;
  /** 每页大小 */
  Limit?: number;
  /** 分页起始点 */
  Offset?: number;
}

declare interface DescribeServiceOverviewResponse {
  /** 指标结果集 */
  Records?: ApmMetricRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSpanTreeByIDRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** TraceID */
  Filters: Filter[];
  /** Span查询开始时间戳（单位:秒） */
  StartTime: number;
  /** Span查询结束时间戳（单位:秒） */
  EndTime: number;
  /** 代表请求的是否为完整瀑布图 */
  IsFold?: boolean;
  /** 开启关键调用视图 */
  EntrySpanSelected?: boolean;
  /** 关注的SpanId */
  FocusSpanId?: string;
  /** 过滤视图的Tag列表 */
  FilterViewTagKeyList?: string[];
  /** 是否开启云资源关联 */
  EnableResourceLink?: boolean;
  /** 字符串数组，tagstag里面的key */
  FilterTagKeys?: string[];
}

declare interface DescribeSpanTreeByIDResponse {
  /** 树形图 */
  SpanTreeView?: SpanTreeView;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTagValuesRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 维度名 */
  TagKey: string;
  /** 开始时间（单位为秒） */
  StartTime: number;
  /** 结束时间（单位为秒） */
  EndTime: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** Or 过滤条件 */
  OrFilters?: Filter[];
  /** 使用类型 */
  Type?: string;
}

declare interface DescribeTagValuesResponse {
  /** 维度值列表 */
  Values?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopologyNewRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 查询开始时间 */
  StartTime: number;
  /** 查询结束时间 */
  EndTime: number;
  /** 应用名 */
  ServiceName?: string;
  /** 上游层级 */
  UpLevel?: number;
  /** 应用实例信息 */
  ServiceInstance?: string;
  /** 下游层级 */
  DownLevel?: number;
  /** 视角 */
  View?: string;
  /** 过滤器 */
  Filters?: Filter[];
  /** 表示Topic（MQ拓扑图用） */
  Topic?: string;
  /** 视图筛选列表 */
  Selectors?: Selectors;
  /** 视图ID */
  Id?: string;
  /** TraceID */
  TraceID?: string;
  /** 查询top5慢响应节点 */
  IsSlowTopFive?: boolean;
  /** 是否获取资源层信息 */
  GetResource?: boolean;
  /** 根据应用标签过滤 */
  Tags?: ApmTag[];
  /** 不显示的节点类型 */
  Hidden?: Selectors;
  /** 是否开启云资源关联 */
  EnableResourceLink?: boolean;
}

declare interface DescribeTopologyNewResponse {
  /** 节点集合 */
  Nodes?: TopologyNode[] | null;
  /** 边集合 */
  Edges?: TopologyEdgeNew[];
  /** 拓扑图是否有修改枚举值：0： 拓扑图未修改1： 拓扑图已修改 */
  TopologyModifyFlag?: number | null;
  /** 节点数量 */
  Selectors?: SelectorView | null;
  /** 节点状态 */
  OverviewStats?: OverviewStats | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmApplicationConfigRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 应用名 */
  ServiceName: string;
  /** URL收敛开关,0 关 | 1 开 */
  UrlConvergenceSwitch: number;
  /** URL收敛阈值 */
  UrlConvergenceThreshold?: number;
  /** 异常过滤正则规则，逗号分隔 */
  ExceptionFilter?: string;
  /** URL收敛正则规则，逗号分隔 */
  UrlConvergence?: string;
  /** 错误码过滤，逗号分隔 */
  ErrorCodeFilter?: string;
  /** URL排除正则规则，逗号分隔 */
  UrlExclude?: string;
  /** 日志开关 0 关 1 开 */
  IsRelatedLog?: number;
  /** 日志地域 */
  LogRegion?: string;
  /** 日志主题ID */
  LogTopicID?: string;
  /** CLS 日志集 | ES 集群ID */
  LogSet?: string;
  /** 日志来源 CLS | ES */
  LogSource?: string;
  /** 需过滤的接口 */
  IgnoreOperationName?: string;
  /** 是否开启线程剖析 */
  EnableSnapshot?: boolean;
  /** 线程剖析超时阈值 */
  SnapshotTimeout?: number;
  /** 是否开启agent */
  AgentEnable?: boolean;
  /** 是否开启链路压缩 */
  TraceSquash?: boolean;
  /** 是否开启应用诊断的开关 */
  EventEnable?: boolean;
  /** 组件列表 */
  InstrumentList?: Instrument[];
  /** 探针接口相关配置 */
  AgentOperationConfigView?: AgentOperationConfigView;
  /** 是否开启应用日志配置 */
  EnableLogConfig?: boolean;
  /** 应用是否开启dashboard配置： false 关（与业务系统保持一致）/true 开（应用级配置） */
  EnableDashboardConfig?: boolean;
  /** 是否关联dashboard： 0 关 1 开 */
  IsRelatedDashboard?: number;
  /** dashboard ID */
  DashboardTopicID?: string;
  /** CLS索引类型(0=全文索引，1=键值索引) */
  LogIndexType?: number;
  /** traceId的索引key: 当CLS索引类型为键值索引时生效 */
  LogTraceIdKey?: string;
  /** 是否开启应用安全配置 */
  EnableSecurityConfig?: boolean;
  /** 是否开启SQL注入分析 */
  IsSqlInjectionAnalysis?: number;
  /** 是否开启组件漏洞检测 */
  IsInstrumentationVulnerabilityScan?: number;
  /** 是否开启远程命令检测 */
  IsRemoteCommandExecutionAnalysis?: number;
  /** 是否开启内存马检测 */
  IsMemoryHijackingAnalysis?: number;
  /** 是否开启删除任意文件检测（0-关闭，1-开启） */
  IsDeleteAnyFileAnalysis?: number;
  /** 是否开启读取任意文件检测（0-关闭，1-开启） */
  IsReadAnyFileAnalysis?: number;
  /** 是否开启上传任意文件检测（0-关闭，1-开启） */
  IsUploadAnyFileAnalysis?: number;
  /** 是否开启包含任意文件检测（0-关闭，1-开启） */
  IsIncludeAnyFileAnalysis?: number;
  /** 是否开启目录遍历检测（0-关闭，1-开启） */
  IsDirectoryTraversalAnalysis?: number;
  /** 是否开启模板引擎注入检测（0-关闭，1-开启） */
  IsTemplateEngineInjectionAnalysis?: number;
  /** 是否开启脚本引擎注入检测（0-关闭，1-开启） */
  IsScriptEngineInjectionAnalysis?: number;
  /** 是否开启表达式注入检测（0-关闭，1-开启） */
  IsExpressionInjectionAnalysis?: number;
  /** 是否开启JNDI注入检测（0-关闭，1-开启） */
  IsJNDIInjectionAnalysis?: number;
  /** 是否开启JNI注入检测（0-关闭，1-开启） */
  IsJNIInjectionAnalysis?: number;
  /** 是否开启Webshell后门检测（0-关闭，1-开启） */
  IsWebshellBackdoorAnalysis?: number;
  /** 是否开启反序列化检测（0-关闭，1-开启） */
  IsDeserializationAnalysis?: number;
  /** 接口自动收敛开关,0 关 | 1 开 */
  UrlAutoConvergenceEnable?: boolean;
  /** URL长分段收敛阈值 */
  UrlLongSegmentThreshold?: number;
  /** URL数字分段收敛阈值 */
  UrlNumberSegmentThreshold?: number;
  /** 探针熔断内存阈值 */
  DisableMemoryUsed?: number;
  /** 探针熔断CPU阈值 */
  DisableCpuUsed?: number;
  /** 是否开启SQL参数获取 */
  DbStatementParametersEnabled?: boolean;
  /** 慢SQL阈值 */
  SlowSQLThresholds?: ApmTag[];
  /** 是否开启脱敏规则 */
  EnableDesensitizationRule?: number;
  /** 脱敏规则 */
  DesensitizationRule?: string;
  /** spanId的索引key: 当CLS索引类型为键值索引时生效 */
  LogSpanIdKey?: string;
  /** 自动性能剖析任务配置 */
  AutoProfilingConfig?: AutoProfilingConfig;
  /** 阈值配置开关。true 表示使用应用级阈值；false 表示使用业务系统级阈值 */
  EnableThresholdConfig?: boolean;
  /** 错误率阈值（%），用于判断应用健康状态为"红色" */
  ErrRateThreshold?: number;
  /** 响应时间预警阈值（ms），用于判断应用健康状态为"黄色" */
  ResponseDurationWarningThreshold?: number;
  /** 是否使用探针默认熔断阈值 */
  UseDefaultFuseConfig?: boolean;
  /** 是否开启探针头采样（受限） */
  EnableHeadSampler?: boolean;
  /** 头采样类型枚举值：parentbased_traceidratio： 跟随parent（受限） */
  HeadSamplerType?: string;
  /** 采样率取值范围：[0, 100]默认值：100（受限） */
  HeadSamplerArg?: number;
  /** 是否为跨账号枚举值：0： 否1： 是 */
  CrossAccountStatus?: number;
  /** 跨账号关联ID */
  CrossAccountPeerId?: string;
  /** 应用级自定义 Span 状态开关 */
  EnableSpanStatusConfig?: boolean;
  /** 自定义 Span 状态配置 */
  SpanStatusConfig?: SpanStatusConfig;
}

declare interface ModifyApmApplicationConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmAssociationRequest {
  /** 关联的产品名，当前只支持Prometheus、CKafka */
  ProductName: string;
  /** 关联关系的状态：// 关联关系状态：1（启用）、2（不启用） */
  Status: number;
  /** 业务系统ID */
  InstanceId: string;
  /** 关联的产品实例ID */
  PeerId?: string;
  /** 关联产品所在地域，如 TDEM 业务系统所在地域（例如 ap-shanghai）。该值写入关联记录，并决定 APM 回查该关联产品时请求的地域；为空时取公共参数 Region。ProductName 为 TDEM 时必填 */
  PeerRegion?: string;
  /** CKafka消息主题 */
  Topic?: string;
  /** Ckafka消息主题 */
  MetricTopic?: string;
}

declare interface ModifyApmAssociationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmInstanceRequest {
  /** 业务系统 ID */
  InstanceId: string;
  /** 业务系统名 */
  Name: string;
  /** Tag 列表 */
  Tags?: ApmTag[];
  /** 业务系统描述 */
  Description?: string;
  /** Trace 数据保存时长（单位：天） */
  TraceDuration?: number;
  /** 是否开启计费 */
  OpenBilling?: boolean;
  /** 业务系统上报额度 */
  SpanDailyCounters?: number;
  /** 错误率警示线，当应用的平均错误率超出该阈值时，系统会给出异常提示。 */
  ErrRateThreshold?: number;
  /** 采样率（单位：%） */
  SampleRate?: number;
  /** 是否开启错误采样（0=关, 1=开） */
  ErrorSample?: number;
  /** 采样慢调用保存阈值（单位：ms） */
  SlowRequestSavedThreshold?: number;
  /** 是否开启日志功能（0=关, 1=开） */
  IsRelatedLog?: number;
  /** 日志地域，开启日志功能后才会生效 */
  LogRegion?: string;
  /** CLS 日志主题 ID，开启日志功能后才会生效 */
  LogTopicID?: string;
  /** 日志集，开启日志功能后才会生效 */
  LogSet?: string;
  /** 日志源，开启日志功能后才会生效 */
  LogSource?: string;
  /** 用户自定义展示标签列表 */
  CustomShowTags?: string[];
  /** 修改计费模式（1为预付费，0为按量付费） */
  PayMode?: number;
  /** 响应时间警示线 */
  ResponseDurationWarningThreshold?: number;
  /** 是否免费（0=付费版；1=TSF 受限免费版；2=免费版），默认0 */
  Free?: number;
  /** 是否关联 Dashboard（0=关,1=开） */
  IsRelatedDashboard?: number;
  /** 关联的 Dashboard ID，开启关联 Dashboard 后才会生效 */
  DashboardTopicID?: string;
  /** 是否开启 SQL 注入检测（0=关,1=开） */
  IsSqlInjectionAnalysis?: number;
  /** 是否开启组件漏洞检测（0=关,1=开） */
  IsInstrumentationVulnerabilityScan?: number;
  /** 是否开启远程命令攻击检测 */
  IsRemoteCommandExecutionAnalysis?: number;
  /** 是否开启内存马检测 */
  IsMemoryHijackingAnalysis?: number;
  /** CLS索引类型(0=全文索引，1=键值索引) */
  LogIndexType?: number;
  /** traceId的索引key: 当CLS索引类型为键值索引时生效 */
  LogTraceIdKey?: string;
  /** 是否开启删除任意文件检测（0-关闭，1-开启） */
  IsDeleteAnyFileAnalysis?: number;
  /** 是否开启读取任意文件检测（0-关闭，1-开启） */
  IsReadAnyFileAnalysis?: number;
  /** 是否开启上传任意文件检测（0-关闭，1-开启） */
  IsUploadAnyFileAnalysis?: number;
  /** 是否开启包含任意文件检测（0-关闭，1-开启） */
  IsIncludeAnyFileAnalysis?: number;
  /** 是否开启目录遍历检测（0-关闭，1-开启） */
  IsDirectoryTraversalAnalysis?: number;
  /** 是否开启模板引擎注入检测（0-关闭，1-开启） */
  IsTemplateEngineInjectionAnalysis?: number;
  /** 是否开启脚本引擎注入检测（0-关闭，1-开启） */
  IsScriptEngineInjectionAnalysis?: number;
  /** 是否开启表达式注入检测（0-关闭，1-开启） */
  IsExpressionInjectionAnalysis?: number;
  /** 是否开启JNDI注入检测（0-关闭，1-开启） */
  IsJNDIInjectionAnalysis?: number;
  /** 是否开启JNI注入检测（0-关闭，1-开启） */
  IsJNIInjectionAnalysis?: number;
  /** 是否开启Webshell后门检测（0-关闭，1-开启） */
  IsWebshellBackdoorAnalysis?: number;
  /** 是否开启反序列化检测（0-关闭，1-开启） */
  IsDeserializationAnalysis?: number;
  /** URL长分段收敛阈值 */
  UrlLongSegmentThreshold?: number;
  /** URL数字分段收敛阈值 */
  UrlNumberSegmentThreshold?: number;
  /** spanId的索引key: 当CLS索引类型为键值索引时生效 */
  LogSpanIdKey?: string;
  /** 是否开启探针头采样（受限） */
  EnableHeadSampler?: boolean;
  /** 头采类型枚举值：parentbased_traceidratio： 默认（受限） */
  HeadSamplerType?: string;
  /** 头采采样率取值范围：[0, 100]（受限） */
  HeadSamplerArg?: number;
  /** 是否禁用 AI 能力单位：无 */
  DisableAiAbility?: number;
  /** 是否为跨账号枚举值：0： 否1： 是 */
  CrossAccountStatus?: number;
  /** 跨账号关联ID */
  CrossAccountPeerId?: string;
  /** 是否开启Token 展示安全保护单位：0：不开启，1：开启默认值：0 */
  TokenDisplayProtection?: number;
  /** 自定义 Span 状态配置 */
  SpanStatusConfig?: SpanStatusConfig;
}

declare interface ModifyApmInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmPrometheusRuleRequest {
  /** 规则ID */
  Id: number;
  /** 业务系统ID */
  InstanceId: string;
  /** 所要修改的规则名 */
  Name?: string;
  /** 规则状态：1(启用)、2（不启用）、3（删除） */
  Status?: number;
  /** 规则生效的应用。生效于全部应用就传空（这个如果不修改也要传旧的规则） */
  ServiceName?: string;
  /** 匹配类型：0精准匹配，1前缀匹配，2后缀匹配（这个如果不修改也要传旧的规则） */
  MetricMatchType?: number;
  /** 客户定义的命中指标名规则。 */
  MetricNameRule?: string;
  /** 是否追加资源属性 */
  AppendResourceAttributes?: boolean;
  /** 修改归属目标 ID，0 或不传表示不改变原归属 */
  AssociationId?: number;
}

declare interface ModifyApmPrometheusRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmSampleConfigRequest {
  /** 业务系统ID */
  InstanceId: string;
  /** 采样规则名 */
  SampleName: string;
  /** 采样率 */
  SampleRate: number;
  /** 应用名，生效于所有应用则填空 */
  ServiceName?: string;
  /** 接口名 */
  OperationName?: string;
  /** 采样tag */
  Tags?: APMKVItem[];
  /** 采样开关 0关 1开 2删除 */
  Status?: number;
  /** 配置Id */
  Id?: number;
  /** 0=精确匹配（默认）；1=前缀匹配；2=后缀匹配 */
  OperationType?: number;
}

declare interface ModifyApmSampleConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApmServiceRequest {
  /** 应用ID */
  ServiceID: string;
  /** 应用描述 */
  ServiceDescription?: string;
  /** 标签列表 */
  Tags?: ApmTag[];
}

declare interface ModifyApmServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGeneralApmApplicationConfigRequest {
  /** 业务系统Id */
  InstanceId: string;
  /** 需要修改的字段key value分别指定字段名、字段值[具体字段请见](https://cloud.tencent.com/document/product/248/111241) */
  Tags: ApmTag[];
  /** 需要修改配置的应用列表名称 */
  ServiceNames: string[];
}

declare interface ModifyGeneralApmApplicationConfigResponse {
  /** 返回值描述 */
  Message?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OpenApmPaidVersionRequest {
}

declare interface OpenApmPaidVersionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TerminateApmInstanceRequest {
  /** 业务系统ID */
  InstanceId: string;
}

declare interface TerminateApmInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Apm 应用性能监控} */
declare interface Apm {
  (): Versions;
  /** 创建 APM 业务系统 {@link CreateApmInstanceRequest} {@link CreateApmInstanceResponse} */
  CreateApmInstance(data: CreateApmInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApmInstanceResponse>;
  /** 创建 APM 业务系统与 Prometheus 实例的指标匹配规则 {@link CreateApmPrometheusRuleRequest} {@link CreateApmPrometheusRuleResponse} */
  CreateApmPrometheusRule(data: CreateApmPrometheusRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApmPrometheusRuleResponse>;
  /** 创建采样配置 {@link CreateApmSampleConfigRequest} {@link CreateApmSampleConfigResponse} */
  CreateApmSampleConfig(data: CreateApmSampleConfigRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApmSampleConfigResponse>;
  /** 创建性能剖析事件任务 {@link CreateProfileTaskRequest} {@link CreateProfileTaskResponse} */
  CreateProfileTask(data: CreateProfileTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProfileTaskResponse>;
  /** 删除采样配置 {@link DeleteApmSampleConfigRequest} {@link DeleteApmSampleConfigResponse} */
  DeleteApmSampleConfig(data: DeleteApmSampleConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteApmSampleConfigResponse>;
  /** 获取 APM 接入点 {@link DescribeApmAgentRequest} {@link DescribeApmAgentResponse} */
  DescribeApmAgent(data: DescribeApmAgentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmAgentResponse>;
  /** 查询用户名下应用安全漏洞数据 {@link DescribeApmAllVulCountRequest} {@link DescribeApmAllVulCountResponse} */
  DescribeApmAllVulCount(data: DescribeApmAllVulCountRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmAllVulCountResponse>;
  /** 查询应用配置（推荐） {@link DescribeApmApplicationConfigRequest} {@link DescribeApmApplicationConfigResponse} */
  DescribeApmApplicationConfig(data: DescribeApmApplicationConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmApplicationConfigResponse>;
  /** 查询 APM 业务系统与其他产品的关联关系 {@link DescribeApmAssociationRequest} {@link DescribeApmAssociationResponse} */
  DescribeApmAssociation(data: DescribeApmAssociationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmAssociationResponse>;
  /** 获取 APM 业务系统列表 {@link DescribeApmInstancesRequest} {@link DescribeApmInstancesResponse} */
  DescribeApmInstances(data?: DescribeApmInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmInstancesResponse>;
  /** 查询 APM 业务系统与 Prometheus 实例的指标匹配规则 {@link DescribeApmPrometheusRuleRequest} {@link DescribeApmPrometheusRuleResponse} */
  DescribeApmPrometheusRule(data: DescribeApmPrometheusRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmPrometheusRuleResponse>;
  /** 查询SQL注入详情 {@link DescribeApmSQLInjectionDetailRequest} {@link DescribeApmSQLInjectionDetailResponse} */
  DescribeApmSQLInjectionDetail(data: DescribeApmSQLInjectionDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmSQLInjectionDetailResponse>;
  /** 查询采样配置 {@link DescribeApmSampleConfigRequest} {@link DescribeApmSampleConfigResponse} */
  DescribeApmSampleConfig(data: DescribeApmSampleConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmSampleConfigResponse>;
  /** 获取 APM 应用指标 {@link DescribeApmServiceMetricRequest} {@link DescribeApmServiceMetricResponse} */
  DescribeApmServiceMetric(data: DescribeApmServiceMetricRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmServiceMetricResponse>;
  /** 查询漏洞指标 {@link DescribeApmVulnerabilityCountRequest} {@link DescribeApmVulnerabilityCountResponse} */
  DescribeApmVulnerabilityCount(data: DescribeApmVulnerabilityCountRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmVulnerabilityCountResponse>;
  /** 查询漏洞详情 {@link DescribeApmVulnerabilityDetailRequest} {@link DescribeApmVulnerabilityDetailResponse} */
  DescribeApmVulnerabilityDetail(data: DescribeApmVulnerabilityDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApmVulnerabilityDetailResponse>;
  /** 查询应用配置信息（不推荐） {@link DescribeGeneralApmApplicationConfigRequest} {@link DescribeGeneralApmApplicationConfigResponse} */
  DescribeGeneralApmApplicationConfig(data: DescribeGeneralApmApplicationConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGeneralApmApplicationConfigResponse>;
  /** 获取指标数据通用接口（推荐） {@link DescribeGeneralMetricDataRequest} {@link DescribeGeneralMetricDataResponse} */
  DescribeGeneralMetricData(data: DescribeGeneralMetricDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGeneralMetricDataResponse>;
  /** 通用查询 OpenTelemetry 调用链列表 {@link DescribeGeneralOTSpanListRequest} {@link DescribeGeneralOTSpanListResponse} */
  DescribeGeneralOTSpanList(data: DescribeGeneralOTSpanListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGeneralOTSpanListResponse>;
  /** 通用查询调用链列表 {@link DescribeGeneralSpanListRequest} {@link DescribeGeneralSpanListResponse} */
  DescribeGeneralSpanList(data: DescribeGeneralSpanListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGeneralSpanListResponse>;
  /** 通用指标列表接口 {@link DescribeMetricRecordsRequest} {@link DescribeMetricRecordsResponse} */
  DescribeMetricRecords(data: DescribeMetricRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMetricRecordsResponse>;
  /** 查询用户名下漏洞数 {@link DescribeOPRAllVulCountRequest} {@link DescribeOPRAllVulCountResponse} */
  DescribeOPRAllVulCount(data: DescribeOPRAllVulCountRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOPRAllVulCountResponse>;
  /** 根据链路查询目标服务的上下游服务 {@link DescribeRelatedServicesOnTraceRequest} {@link DescribeRelatedServicesOnTraceResponse} */
  DescribeRelatedServicesOnTrace(data: DescribeRelatedServicesOnTraceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRelatedServicesOnTraceResponse>;
  /** 获取应用概览数据 {@link DescribeServiceOverviewRequest} {@link DescribeServiceOverviewResponse} */
  DescribeServiceOverview(data: DescribeServiceOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeServiceOverviewResponse>;
  /** 查询 Trace 详情信息页 {@link DescribeSpanTreeByIDRequest} {@link DescribeSpanTreeByIDResponse} */
  DescribeSpanTreeByID(data: DescribeSpanTreeByIDRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSpanTreeByIDResponse>;
  /** 查询 Tag 数据 {@link DescribeTagValuesRequest} {@link DescribeTagValuesResponse} */
  DescribeTagValues(data: DescribeTagValuesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTagValuesResponse>;
  /** 获取拓扑图 {@link DescribeTopologyNewRequest} {@link DescribeTopologyNewResponse} */
  DescribeTopologyNew(data: DescribeTopologyNewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopologyNewResponse>;
  /** 修改应用配置（推荐） {@link ModifyApmApplicationConfigRequest} {@link ModifyApmApplicationConfigResponse} */
  ModifyApmApplicationConfig(data: ModifyApmApplicationConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmApplicationConfigResponse>;
  /** 修改 APM 业务系统与其他产品的关联关系 {@link ModifyApmAssociationRequest} {@link ModifyApmAssociationResponse} */
  ModifyApmAssociation(data: ModifyApmAssociationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmAssociationResponse>;
  /** 修改 APM 业务系统 {@link ModifyApmInstanceRequest} {@link ModifyApmInstanceResponse} */
  ModifyApmInstance(data: ModifyApmInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmInstanceResponse>;
  /** 修改 APM 业务系统与 Prometheus 实例的指标匹配规则 {@link ModifyApmPrometheusRuleRequest} {@link ModifyApmPrometheusRuleResponse} */
  ModifyApmPrometheusRule(data: ModifyApmPrometheusRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmPrometheusRuleResponse>;
  /** 修改采样配置 {@link ModifyApmSampleConfigRequest} {@link ModifyApmSampleConfigResponse} */
  ModifyApmSampleConfig(data: ModifyApmSampleConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmSampleConfigResponse>;
  /** 修改应用信息 {@link ModifyApmServiceRequest} {@link ModifyApmServiceResponse} */
  ModifyApmService(data: ModifyApmServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApmServiceResponse>;
  /** 修改应用配置信息（不推荐） {@link ModifyGeneralApmApplicationConfigRequest} {@link ModifyGeneralApmApplicationConfigResponse} */
  ModifyGeneralApmApplicationConfig(data: ModifyGeneralApmApplicationConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGeneralApmApplicationConfigResponse>;
  /** apm开通付费版本 {@link OpenApmPaidVersionRequest} {@link OpenApmPaidVersionResponse} */
  OpenApmPaidVersion(data?: OpenApmPaidVersionRequest, config?: AxiosRequestConfig): AxiosPromise<OpenApmPaidVersionResponse>;
  /** 销毁 APM 业务系统 {@link TerminateApmInstanceRequest} {@link TerminateApmInstanceResponse} */
  TerminateApmInstance(data: TerminateApmInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<TerminateApmInstanceResponse>;
}

export declare type Versions = ["2021-06-22"];

export default Apm;
