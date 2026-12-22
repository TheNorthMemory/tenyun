/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** DescribeAccessFastAnalysis接口的出参 */
declare interface AccessFieldValueRatioInfo {
  /** 日志条数 */
  Count?: number;
  /** 对应的Value值的百分比 */
  Ratio?: number;
  /** 字段对应的值 */
  Value?: string;
}

/** DescribeAccessIndex */
declare interface AccessFullTextInfo {
  /** 是否大小写敏感 */
  CaseSensitive?: boolean;
  /** 全文索引的分词符，字符串中每个字符代表一个分词符 */
  Tokenizer?: string;
  /** 是否包含中文 */
  ContainZH?: boolean;
}

/** 用于接口DescribeAccessHistogram 的出参 */
declare interface AccessHistogramItem {
  /** 时间，单位ms */
  BTime?: number;
  /** 日志条数 */
  Count?: number;
  /** 时间，单位ms */
  BeginTime?: number;
}

/** 用于 DescribeAccessIndex 的出参 */
declare interface AccessKeyValueInfo {
  /** 需要配置键值或者元字段索引的字段 */
  Key?: string;
  /** 字段的索引描述信息 */
  Value?: AccessValueInfo;
}

/** 单条日志数据描述 */
declare interface AccessLogInfo {
  /** 日志时间，单位ms */
  Time?: number;
  /** 日志主题ID */
  TopicId?: string;
  /** 日志主题名称 */
  TopicName?: string;
  /** 日志来源IP */
  Source?: string;
  /** 日志文件名称 */
  FileName?: string;
  /** 日志上报请求包的ID */
  PkgId?: string;
  /** 请求包内日志的ID */
  PkgLogId?: string;
  /** 日志内容的Json序列化字符串 */
  LogJson?: string;
}

/** 日志KeyValue对 */
declare interface AccessLogItem {
  /** 日记Key */
  Key?: string;
  /** 日志Value */
  Value?: string;
}

/** 日志KeyValue对数组，用于搜索访问日志 */
declare interface AccessLogItems {
  /** 分析结果返回的KV数据对 */
  Data?: AccessLogItem[];
}

/** DescribeAccessIndex接口的出参数 */
declare interface AccessRuleInfo {
  /** 全文索引配置 */
  FullText?: AccessFullTextInfo;
  /** 键值索引配置 */
  KeyValue?: AccessRuleKeyValueInfo;
  /** 元字段索引配置 */
  Tag?: AccessRuleTagInfo;
}

/** DescribeAccessIndex接口的出参 */
declare interface AccessRuleKeyValueInfo {
  /** 是否大小写敏感 */
  CaseSensitive?: boolean;
  /** 需要建立索引的键值对信息；最大只能配置100个键值对 */
  KeyValues?: AccessKeyValueInfo[];
}

/** DescribeAccessIndex接口的出参 */
declare interface AccessRuleTagInfo {
  /** 是否大小写敏感 */
  CaseSensitive?: boolean;
  /** 标签索引配置中的字段信息 */
  KeyValues?: AccessKeyValueInfo[];
}

/** 用于DescribeAccessIndex接口的出参 */
declare interface AccessValueInfo {
  /** 字段类型，目前支持的类型有：long、text、double */
  Type?: string;
  /** 字段的分词符，只有当字段类型为text时才有意义；输入字符串中的每个字符代表一个分词符 */
  Tokenizer?: string;
  /** 字段是否开启分析功能 */
  SqlFlag?: boolean;
  /** 是否包含中文 */
  ContainZH?: boolean;
}

/** 后付费实例详情，结构与 DescribeInstances 的 InstanceInfo 保持一致，全量返回实例字段（含各类套餐包信息），并额外填充 LLMTokenUsage；基础安全实例另返回 DomainCount、ExpertRuleCount、CustomRuleCount 实时统计 */
declare interface AfterPayInstanceInfo {
  /** 用户appid */
  AppId: number;
  /** 实例唯一ID */
  InstanceId: string;
  /** 实例名称 */
  InstanceName: string;
  /** 实例对应资源ID，计费使用 */
  ResourceIds: string;
  /** 实例版本，后付费实例固定为 llm-sdk-waf */
  Edition: string;
  /** 实例所属地域 */
  Region: string;
  /** 付费模式，后付费实例为 0 */
  PayMode: number;
  /** 实例过期时间 */
  ValidTime: string;
  /** 实例开始时间 */
  BeginTime: string;
  /** 计费项 */
  BillingItem: string;
  /** 自动续费标识。0：关闭1：开启 */
  RenewFlag?: number;
  /** 实例套餐版本 */
  Level?: number;
  /** 实例修改时间 */
  ModifyTime?: string;
  /** 域名数量上限 */
  SubDomainLimit?: number;
  /** 主域名数量上限 */
  MainDomainLimit?: number;
  /** qps弹性计费上限 */
  ElasticBilling?: number;
  /** 攻击日志投递开关 */
  AttackLogPost?: number;
  /** api安全是否购买 */
  APISecurity?: number;
  /** 是否api 安全试用 */
  IsAPISecurityTrial?: number;
  /** 实例延期释放标识 */
  FreeDelayFlag?: number;
  /** 1是基础2025版本；0不是 */
  BasicFlag?: number;
  /** 大模型安全「后付费」资源信息，结构与内容与 DescribeInstances 的 InstanceDetail.LLMPkg 保持一致 */
  LLMPkg?: LLMPkg;
  /** LLM实例当天4个计费模块token消耗量及近7天趋势（仅后付费llm-sdk-waf实例返回） */
  LLMTokenUsage?: LLMTokenUsage;
  /** 弹性计费开关。0：关闭1：开启 */
  Mode?: number;
  /** 已配置域名个数。按量后付费基础安全实例（Edition为sparta-waf或clb-waf）返回实时去重后的接入域名数，统计范围覆盖SaaS接入域名、云原生防护对象（含默认虚拟域名）与四层REIP接入域名，同一域名多条接入记录只计一次。 */
  DomainCount?: number;
  /** 已配置主域名个数。按接入域名归属的主域名去重统计；未接入任何域名时为0。 */
  MainDomainCount?: number;
  /** 实例当前实时开启的专家规则数量。统计口径：接入一个防护对象（域名）即默认计1个专家规则，即等于该实例的实时接入域名数DomainCount；未接入任何对象时为0。仅按量后付费基础安全实例（Edition为sparta-waf或clb-waf）返回，其余实例类型固定为0。该值为实时快照，与账单接口DescribeWafPostpaidBillDetail返回的小时计量值ExpertUsage可能存在差异。 */
  ExpertRuleCount?: number;
  /** 实例下所有接入域名的实时自定义规则条数之和。统计范围包含自定义策略、规则白名单、IP封禁、自定义CC、紧急CC、地域封禁、防信息泄露、防篡改、IP黑白名单等模块；同一条批量规则命中该实例下N个域名时计N条。仅按量后付费基础安全实例（Edition为sparta-waf或clb-waf）返回，其余实例类型固定为0。该值为实时快照且不做多实例平分，与账单接口DescribeWafPostpaidBillDetail返回的小时计量值CustomUsage可能存在差异。 */
  CustomRuleCount?: number;
  /** 实例30天内QPS峰值 */
  MaxQPS?: number;
  /** qps扩展包信息 */
  QPS?: QPSPackageNew;
  /** 域名扩展包信息 */
  DomainPkg?: DomainPackageNew;
  /** 业务安全包 */
  FraudPkg?: FraudPkg;
  /** Bot资源包 */
  BotPkg?: BotPkg;
  /** bot的qps详情 */
  BotQPS?: BotQPS;
  /** 带宽峰值，单位为B/s(字节每秒) */
  MaxBandwidth?: number;
  /** 购买的qps规格 */
  QpsStandard?: number;
  /** 购买的带宽规格 */
  BandwidthStandard?: number;
  /** 实例状态 */
  Status?: number;
  /** 实例沙箱qps值 */
  SandboxQps?: number;
  /** 重保包 */
  MajorEventsPkg?: MajorEventsPkg;
  /** 混合云子节点包 */
  HybridPkg?: HybridPkg;
  /** API安全资源包 */
  ApiPkg?: ApiPkg;
  /** 小程序安全加速包 */
  MiniPkg?: MiniPkg;
  /** 小程序qps规格 */
  MiniQpsStandard?: number;
  /** 小程序qps峰值 */
  MiniMaxQPS?: number;
  /** 最近一次超量时间 */
  LastQpsExceedTime?: string;
  /** 小程序安全接入ID数量扩张包 */
  MiniExtendPkg?: MiniExtendPkg;
  /** 最近3天最大qps */
  Last3MaxQPS?: number;
  /** 最近3天最大带宽 */
  Last3MaxBandwidth?: number;
  /** 过去7天小程序流量最大带宽，单位Byte/s，仅开启小程序安全时有值。转换为Mbps请使用 *8/1000/1000（十进制），不要使用MaxBandwidth所用的*8/1024/1024（二进制），否则会有约4.63%的偏差 */
  Last7MaxMiniBandwidth?: number;
  /** 小程序带宽上限，单位Mbps，仅开启小程序安全时有值 */
  MiniBandwidthStandard?: number;
  /** 重保增强包 */
  MajorEventsProPkg?: MajorEventsProPkg;
  /** 实例的网络配置 */
  NetworkConfig?: NetworkConfig;
  /** RCE设备安全信息包 */
  RCEPkg?: RCEPkg;
  /** 超量策略。0：超量沙箱1：超量限流 */
  ExceedPolicy?: number;
  /** 弹性资源Id */
  ElasticResourceId?: string;
  /** 预付费大模型安全信息包 */
  LLMMonPkg?: LLMMonPkg;
  /** 地域id */
  RegionId?: number;
  /** BOT安全护航信息 */
  BotSecurityPkg?: BotSecurityPkg;
  /** BOT安全监测资源信息 */
  BotMonitorPkg?: BotMonitorPkg;
  /** 独享ip资源信息 */
  DedicatedIPPkg?: DedicatedIPPkg;
  /** 已经配置独享ip的数量 */
  DedicatedIPCount?: number;
  /** 标签结构体 */
  TagInfos?: TagInfo[];
  /** RCE QPS扩展包 */
  RCEExtendPkg?: RCEExtendPkg;
}

/** 免鉴权信息 */
declare interface AnonymousInfo {
  /** 操作列表，支持trackLog(JS/HTTP上传日志 )和realtimeProducer(kafka协议上传日志) */
  Operations?: string[];
  /** 条件列表 */
  Conditions?: ConditionInfo[];
}

/** api列表 */
declare interface ApiAsset {
  /** 域名 */
  Domain?: string;
  /** 请求方法 */
  Method?: string;
  /** api名称 */
  ApiName?: string;
  /** 场景 */
  Scene?: string;
  /** 数据标签 */
  Label?: string[];
  /** 过去7天是否活跃 */
  Active?: boolean;
  /** 最近更新时间 */
  Timestamp?: number;
  /** api发现时间 */
  InsertTime?: number;
  /** 资产状态，1:新发现，2，确认中，3，已确认，4，已下线，5，已忽略 */
  Mode?: string;
  /** 风险等级，100,200,300对应低中高 */
  Level?: string;
  /** 近30天调用量 */
  Count?: number;
  /** 备注 */
  Remark?: string;
  /** 是否鉴权，1标识是，0表示否 */
  IsAuth?: number;
  /** 如果添加了api入参检测规则，则此id返回值不为0 */
  ApiRequestRuleId?: number;
  /** 如果添加了api限流规则，则此id返回值不为0 */
  ApiLimitRuleId?: number;
  /** 对象接入和泛域名接入时，展示host列表 */
  HostList?: string[];
}

/** api资产列表过滤器 */
declare interface ApiDataFilter {
  /** 数据标签，是否活跃，功能场景 */
  Entity: string;
  /** 等于 */
  Operator: string;
  /** 日期，手机号，邮箱等 */
  Value: string;
  /** 风险等级 */
  ValueList?: string[];
}

/** api历史样例返回结构体 */
declare interface ApiDetailSampleHistory {
  /** 样例名称 */
  SampleNme?: string;
  /** 请求样例 */
  RepLog?: string;
  /** 响应样例 */
  RspLog?: string;
  /** 完整请求样例 */
  FullReqLog?: string;
}

/** APi事件列表 */
declare interface ApiEvent {
  /** 事件id */
  EventId?: string;
  /** 事件类型 */
  EventType?: string;
  /** 事件等级，100,200,300对应低中高 */
  Level?: string;
  /** 域名 */
  Domain?: string;
  /** 处置状态，1:新发现，2，确认中，3，已确认，4，已下线，5，已忽略 */
  Mode?: string;
  /** 发现时间 */
  StartTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 关联的api */
  ApiName?: string;
  /** 请求方式 */
  Method?: string;
  /** 事件来源，custom标识自定义 */
  Source?: string;
}

/** API 安全事件样本 */
declare interface ApiEventSample {
  /** 攻击样本的请求部分 */
  Request?: string;
  /** 攻击样本的响应 */
  Response?: string;
  /** 攻击样本状态码 */
  Status?: string;
}

/** guard content */
declare interface ApiGuardContent {
  /** prompt */
  Prompt: string;
}

/** 带有请求方式的apiname结构体 */
declare interface ApiNameMethod {
  /** api名称 */
  ApiName?: string;
  /** api请求方式 */
  Method?: string;
  /** api近30天请求数量 */
  Count?: number;
  /** api标签 */
  Label?: string[];
}

/** 带有匹配方式的apiname列表 */
declare interface ApiNameOp {
  /** 匹配值列表 */
  Value?: string[];
  /** 匹配方式，如属于和正则等 */
  Op?: string;
  /** 手动筛选的时候，要传该结构体 */
  ApiNameMethod?: ApiNameMethod[];
}

/** api请求参数类型 */
declare interface ApiParameterType {
  /** 参数名称 */
  ParameterName?: string;
  /** 参数类型 */
  Type?: string;
  /** 参数位置 */
  Location?: string;
  /** 数据标签(敏感字段) */
  Label?: string[];
  /** 时间戳 */
  Timestamp?: number;
  /** 备注信息 */
  Remark?: string;
  /** 来源是请求或者响应 */
  Source?: string;
  /** 是否需要泛化 ，0表示不需要，1表示需要 */
  IsPan?: number;
  /** 是否鉴权，1表示是，0表示否 */
  IsAuth?: number;
}

/** API安全资源信息 */
declare interface ApiPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
  /** api安全7天试用标识。1试用。0没试用 */
  IsAPISecurityTrial?: number;
}

/** api安全攻击源详情 */
declare interface ApiSecAttackSource {
  /** 攻击来源ip */
  SrcIp?: string;
  /** 威胁等级 */
  EventLevel?: string;
  /** BOT标签 */
  BotLabel?: string;
  /** 变更时间 */
  Timestamp?: number;
  /** 地理位置 */
  City?: string;
  /** 开始时间 */
  StartTime?: number;
  /** 关联事件数量 */
  EventCount?: number;
  /** 攻击数量 */
  AttackCount?: number;
  /** 缺失参数名，当事件类型是缺失参数名，缺失参数名和密码时，返回此字段 */
  MissUserName?: string;
  /** 当是水平越权和垂直越权时，返回此字段 */
  AttackDetail?: string[];
  /** 缺失密码参数，当事件类型是缺失参数名，缺失参数名和密码时，返回此字段 */
  MissPassword?: string;
  /** 事件描述 */
  EventDescription?: string;
  /** 事件描述(英文) */
  EventDescriptionEng?: string;
  /** 攻击样本 */
  Sample?: ApiEventSample;
}

/** api安全自定义事件规则结构体 */
declare interface ApiSecCustomEventRule {
  /** 规则名称 */
  RuleName: string;
  /** 开关，1：开，0:关 */
  Status: number;
  /** api匹配列表 */
  ApiNameOp?: ApiNameOp[];
  /** 事件详情 */
  Description?: string;
  /** 时间戳，出参有该值，入参不需要传没有 */
  UpdateTime?: number;
  /** 匹配规则列表 */
  MatchRuleList?: ApiSecSceneRuleEntry[];
  /** 统计规则列表 */
  StatRuleList?: ApiSecSceneRuleEntry[];
  /** 访问频次，第一个字段表示次数，第二个字段表示分钟 */
  ReqFrequency?: number[];
  /** 风险等级，取值为100,200,300，分别表示低位、中危、高危 */
  RiskLevel?: string;
  /** 规则来源 */
  Source?: string;
}

/** api安全客户自定义敏感检测规则 */
declare interface ApiSecCustomSensitiveRule {
  /** 参数位置 */
  Position: string[];
  /** 匹配条件 */
  MatchKey: string;
  /** 匹配值 */
  MatchValue: string[];
  /** 风险等级 */
  Level: string;
  /** 匹配符号，当匹配条件为关键字匹配和字符匹配的时候传该值,可传多个 */
  MatchCond?: string[];
  /** 规则是否泛化，默认0表示不泛化 */
  IsPan?: number;
}

/** 事件变更内容 */
declare interface ApiSecEventChange {
  /** 变更人 */
  UserName: string;
  /** 变更的状态 */
  Mode: string;
  /** 时间戳 */
  Timestamp: number;
  /** 备注 */
  Remark?: string;
}

/** 排除无效api资产的规则 */
declare interface ApiSecExcludeRule {
  /** 规则名称 */
  RuleName?: string;
  /** 匹配类型，regex、prefix、suffix、contain匹配模式 */
  MatchType?: string;
  /** 匹配内容 */
  Content?: string;
  /** 状态开关 */
  Status?: number;
  /** 规则更新时间 */
  UpdateTime?: number;
}

/** api提取规则内容 */
declare interface ApiSecExtractRule {
  /** 规则名称 */
  RuleName?: string;
  /** api名称 */
  ApiName?: string;
  /** 请求方法列表 */
  Methods?: string[];
  /** 开关状态，0是关，1是开 */
  Status?: number;
  /** 正则匹配内容 */
  Regex?: string;
  /** 10更新时间戳 */
  UpdateTime?: number;
}

/** api列表 */
declare interface ApiSecKey {
  /** api名称 */
  ApiName: string;
  /** 域名 */
  Domain: string;
  /** 请求方法 */
  Method: string;
}

/** 自定义api鉴权规则 */
declare interface ApiSecPrivilegeRule {
  /** 规则名称，不可重复 */
  RuleName: string;
  /** 1:开，0:关 */
  Status: number;
  /** 最多输入20个api */
  ApiName?: string[];
  /** 鉴权位置 */
  Position?: string;
  /** 鉴权参数列表 */
  ParameterList?: string[];
  /** 更新时间戳 */
  UpdateTime?: number;
  /** 规则来源 */
  Source?: string;
  /** 带有匹配方式的api列表 */
  ApiNameOp?: ApiNameOp[];
  /** 应用对象取值，1表示手动填写，2表示从api资产中获取 */
  Option?: number;
}

/** api安全自定义场景规则 */
declare interface ApiSecSceneRule {
  /** 场景名称 */
  RuleName?: string;
  /** 开关状态，1表示开，0表示关 */
  Status?: number;
  /** 更新时间，10位时间戳 */
  UpdateTime?: number;
  /** 规则列表 */
  RuleList?: ApiSecSceneRuleEntry[];
  /** 规则来源，系统内置:OS客户自定义：custom */
  Source?: string;
}

/** api安全用户自定义场景规则结构体 */
declare interface ApiSecSceneRuleEntry {
  /** 匹配字段 */
  Key?: string;
  /** 匹配值 */
  Value?: string[];
  /** 操作符 */
  Operate?: string;
  /** 当匹配字段是get参数值，post参数值，cookie参数值，header参数值，rsp参数值的时候，可填充此字段 */
  Name?: string;
}

/** api安全敏感规则列表 */
declare interface ApiSecSensitiveRule {
  /** 身份证号，唯一主键 */
  RuleName?: string;
  /** 表示OS系统内置，"custom"表示客户自定义 */
  Source?: string;
  /** 开关状态，0：表示关，1表示开 */
  Status?: number;
  /** 风险等级，100，200,300表示低中高三个等级 */
  Level?: string;
  /** 修改时间，默认0，表示没有进行修改 */
  Timestamp?: number;
  /** 自定义规则部分 */
  CustomRule?: ApiSecCustomSensitiveRule;
  /** 是否泛化 0:不泛化，1:泛化 */
  IsPan?: number;
}

/** 敏感数据加白字段模型 */
declare interface ApiSecSensitiveWhiteField {
  /** 字段名称 */
  FieldName?: string;
  /** 字段位置 */
  FieldType?: string;
  /** 敏感数据类型列表 */
  SensitiveTypes?: string[];
}

/** 敏感数据加白规则模型 */
declare interface ApiSecSensitiveWhiteRule {
  /** 白名单规则名称 */
  RuleName?: string;
  /** 加白对象配置 */
  ApiNameOp?: ApiNameOp[];
  /** 加白模式枚举值：1： 对整个API加白2： 对指定字段加白 */
  WhiteMode?: number;
  /** 加白字段配置列表 */
  WhiteFields?: ApiSecSensitiveWhiteField[];
  /** 规则开关枚举值：0： 关1： 开 */
  Status?: number;
  /** 规则描述 */
  Description?: string;
  /** 修改时间单位：s */
  UpdateTime?: number;
}

/** 地域信息 */
declare interface Area {
  /** 国家，除了标准的国家外还支持国内、国外这两个特殊的标识 */
  Country: string;
  /** 省份 */
  Region?: string;
  /** 城市 */
  City?: string;
}

/** 地域封禁规则详情 */
declare interface AreaBanRule {
  /** 状态 0：未开启地域封禁、1：开启地域封禁 */
  Status?: number;
  /** 数据来源 custom：自定义(默认)、batch：批量防护 */
  Source?: string;
  /** 配置的地域列表 */
  Areas?: Area[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 如果是周期任务类型，那么表示周期的类型，支持 Week：按周、Month：按月 */
  CronType?: string;
  /** 地域信息的语言，支持cn、en，默认为中文cn */
  Lang?: string;
}

/** 攻击日志详情 */
declare interface AttackLogInfo {
  /** 攻击日志的详情内容 */
  Content?: string;
  /** 日志文件名称 */
  FileName?: string;
  /** 日志来源 */
  Source?: string;
  /** 日志时间 */
  TimeStamp?: string;
}

/** Waf 攻击自动封禁详情 */
declare interface AutoDenyDetail {
  /** 攻击封禁类型标签 */
  AttackTags: string[];
  /** 攻击次数阈值 */
  AttackThreshold: number;
  /** 自动封禁状态 */
  DefenseStatus: number;
  /** 攻击时间阈值 */
  TimeThreshold: number;
  /** 自动封禁时间 */
  DenyTimeThreshold: number;
  /** 最后更新时间 */
  LastUpdateTime?: string;
}

/** 批量自定义规则列表信息数据 */
declare interface BatchCustomRuleListData {
  /** 规则列表 */
  List?: BatchCustomRuleListItem[];
  /** 列表总数 */
  Total?: number;
}

/** 批量自定义规则列表信息Item */
declare interface BatchCustomRuleListItem {
  /** 规则Id */
  Id?: number;
  /** 动作类型，1代表阻断，2代表人机识别，3代表观察，4代表重定向，5代表JS校验 */
  ActionType?: number;
  /** 加白模块 */
  Bypass?: string;
  /** 有效期 */
  ExpireTime?: number;
  /** 规则名称 */
  Name?: string;
  /** 重定向地址 */
  Redirect?: string;
  /** 优先级 */
  SortId?: number;
  /** 开关状态 */
  Status?: number;
  /** 域名列表 */
  Domains?: string[];
  /** 备注 */
  Remark?: string;
  /** 策略列表 */
  Strategies?: Strategy[];
  /** 事件Id */
  EventId?: string;
  /** 生效状态 */
  ValidStatus?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 周期任务粒度 */
  CronType?: string;
  /** 标签 */
  Label?: string;
  /** 页面ID */
  PageId?: string;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
  /** 动作灰度的比例 */
  ActionRatio?: number;
  /** 防护对象组ID */
  GroupIds?: number[];
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览 */
  Preview?: number;
}

/** 批量精准白名单规则详情 */
declare interface BatchCustomWhiteRule {
  /** 规则ID */
  ID?: number;
  /** 规则名 */
  Name?: string;
  /** 优先级 */
  SortId?: number;
  /** 策略详情 */
  Strategies?: Strategy[];
  /** 加白的模块，owasp：Web防护-规则引擎、ai：Web防护-AI引擎、ip_auto_deny：IP封禁、geoip：访问控制-地域封禁、acl：访问控制-自定义规则、cc：CC防护、antileakage：信息防泄漏防护、bwip：IP黑白名单、botrpc：BOT防护、api：API安全、applet：小程序防护 */
  Bypass?: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 周期任务的类型 */
  CronType?: string;
  /** 域名列表，如果绑定的是批量域名 */
  Domains?: string[];
  /** 防护对象组ID列表，如果绑定的是防护对象组 */
  GroupIds?: number[];
  /** 生效状态，1：生效中、0：未生效 */
  ValidStatus?: number;
  /** 规则创建时间 */
  CreateTime?: string;
  /** 规则更新时间 */
  UpdateTime?: string;
  /** 规则开关状态，1：开启、0：关闭 */
  Status?: number;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

/** 批量防护失败的域名以及对应的原因。 */
declare interface BatchDomainResult {
  /** 批量操作中失败的域名 */
  Domain?: string;
  /** 操作失败的原因 */
  Message?: string;
}

/** 多域名黑白名单describe返回 */
declare interface BatchIpAccessControlData {
  /** 总数 */
  TotalCount?: number;
  /** 黑白名单条目 */
  Res?: BatchIpAccessControlItem[];
}

/** 批量多域名黑白名单列表Ip */
declare interface BatchIpAccessControlItem {
  /** mongo表自增Id */
  Id?: string;
  /** 黑名单42或白名单40 */
  ActionType?: number;
  /** 黑白名单的IP */
  Ip?: string;
  /** 备注 */
  Note?: string;
  /** batch为批量域名，batch-group为防护对象组 */
  Source?: string;
  /** 修改时间 */
  TsVersion?: number;
  /** 超时时间 */
  ValidTs?: number;
  /** 域名列表 */
  Hosts?: string[];
  /** 黑白名单规则 ID */
  RuleId?: number;
  /** IP列表 */
  IpList?: string[];
  /** 创建时间 */
  CreateTime?: number;
  /** 定时任务类型 */
  JobType?: string;
  /** 周期任务类型 */
  CronType?: string;
  /** 定时任务配置详情 */
  JobDateTime?: JobDateTime;
  /** 生效状态 */
  ValidStatus?: number;
  /** 防护对象组ID列表，如果绑定的是防护对象组 */
  GroupIds?: number[];
}

/** 动作策略的匹配规则实体 */
declare interface BotActionScopeRuleEntry {
  /** 参数 */
  Key?: string;
  /** 匹配符 */
  Op?: string;
  /** 参数值 */
  Value?: string;
  /** 对于头部字段匹配value的时候指定的头部名 */
  Name?: string;
  /** 470后使用此字段存储多值 */
  ValueArray?: string[];
}

/** 搜索框内容，冒号前面是key, 冒号是操作，值是最后一位，操作（冒号）默认是相等 */
declare interface BotDataFilter {
  /** 查询维度 */
  Entity?: string;
  /** 操作符 */
  Operator?: string;
  /** 操作值，多个值用 */
  Value?: string;
}

/** BOT-ID规则信息 */
declare interface BotIdConfig {
  /** 规则ID */
  RuleId: string;
  /** 规则开关 */
  Status: boolean;
  /** 动作配置 */
  Action: string;
  /** 规则名称 */
  BotId?: string;
  /** 重定向路径 */
  Redirect?: string;
}

/** BOT-ID规则配置详情 */
declare interface BotIdDetail {
  /** 规则ID */
  RuleId?: string;
  /** 规则名称 */
  BotId?: string;
  /** 规则开关 */
  Status?: boolean;
  /** 规则动作 */
  Action?: string;
  /** 风险等级 */
  Level?: number;
  /** "cbe-01": "爬虫型BOT",	"cbe-02": "刷量型BOT",	"cbe-03": "账号穷举型BOT",	"cbe-04": "恶意扫描型BOT",	"cbe-05": "DDoS型BOT",	"cbe-06": "垃圾邮件发送型BOT",	"cbe-07": "社交媒体自动化型BOT",	"cbe-08": "竞争对手数据收集型BOT",	"cbe-09": "恶意软件传播型BOT" */
  BotIdType?: string;
  /** 修改时间 */
  ModifyTime?: number;
  /** 插入时间 */
  InsertTime?: number;
  /** 规则描述 */
  Description?: string;
  /** 影响 */
  Influence?: string;
  /** 重定向路径 */
  Redirect?: string;
  /** 是否关联事件 */
  HasEvent?: boolean;
}

/** Bot-Id规则统计信息 */
declare interface BotIdStat {
  /** 模式：观察/拦截/自定义 */
  Pattern?: string;
  /** 规则总数 */
  TotalCount?: number;
  /** 配置观察的规则数 */
  MonitorCount?: number;
  /** 配置拦截的规则数 */
  InterceptCount?: number;
  /** 配置重定向的规则数 */
  RedirectCount?: number;
  /** 配置人机识别的规则数 */
  CaptchaCount?: number;
  /** 全局防护等级 */
  ProtectLevel?: string;
  /** 全局重定向路径 */
  GlobalRedirect?: string;
  /** JS挑战的数目 */
  JsChallengeCount?: number;
}

/** BOT安全监测资源信息 */
declare interface BotMonitorPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
}

/** Bot资源信息 */
declare interface BotPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 子产品code */
  Type?: string;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 购买页bot6折 */
  BotCPWaf?: number;
  /** 控制台买bot5折 */
  BotNPWaf?: number;
  /** 7天bot试用标识 1 试用 0 没有试用 */
  IsBotTrial?: number;
}

/** bot的qps详情 */
declare interface BotQPS {
  /** 资源id */
  ResourceIds: string;
  /** 有效时间 */
  ValidTime: string;
  /** 资源数量 */
  Count: number;
  /** 资源所在地区 */
  Region: string;
  /** 使用qps的最大值 */
  MaxBotQPS: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag: number;
}

/** 获取场景动作策略列表时的动作策略实体 */
declare interface BotSceneActionRule {
  /** 动作策略ID */
  RuleId?: string;
  /** 动作策略名称 */
  RuleName?: string;
  /** 策略优先级 */
  Priority?: number;
  /** 策略生效状态 */
  Status?: boolean;
  /** 分数范围 */
  Score?: BotScoreRuleEntry[];
  /** 100-宽松、200-中等、300-严格、0-自定义 */
  Level?: string;
  /** 生效范围，为空表示全部范围 */
  Scope?: BotActionScopeRuleEntry[];
  /** default：默认创建 custom：自定义创建 */
  Type?: string;
  /** 匹配范围类型：全局匹配 or 自定义匹配范围 */
  ScopeType?: string;
  /** 匹配条件间的与或关系 */
  ActionMatchType?: string;
}

/** 场景的详细配置信息 */
declare interface BotSceneInfo {
  /** 场景ID */
  SceneId?: string;
  /** 场景类型，default:默认场景,custom:非默认场景 */
  Type?: string;
  /** 场景名 */
  SceneName?: string;
  /** 更新时间 */
  UpdateTime?: number;
  /** 场景模板类型，登录: login 秒杀:seckill 爬内容：crawl 自定义: custom */
  BusinessType?: string[];
  /** 客户端类型，浏览器/H5 : browser 小程序: miniApp App: */
  ClientType?: string[];
  /** 优先级 */
  Priority?: number;
  /** 匹配范围 */
  MatchCondition?: BotSceneMatchCondition[];
  /** 场景开关 */
  SceneStatus?: boolean;
  /** 前端对抗开关 */
  JsInjectStatus?: boolean;
  /** AI开关 */
  AIStatus?: boolean;
  /** TI开关 */
  TIStatus?: boolean;
  /** 智能统计开关 */
  StatisticStatus?: boolean;
  /** 动作策略数量 */
  ActionRuleCount?: number;
  /** 自定义规则数量 */
  UCBCount?: number;
  /** 场景的匹配范围，global-全部匹配 custom-自定义匹配范围 */
  MatchType?: string;
  /** 匹配条件间的与或关系 */
  ActionMatchType?: string;
  /** UA模块开关 */
  UAStatus?: boolean;
  /** 简易模式场景：前端对抗对应mysql的记录id */
  JsInjectRuleId?: number;
  /** 简易模式场景：前端对抗配置动作 */
  JsInjectAction?: number;
  /** 简易模式场景：前端对抗重定向路径 */
  JsInjectRedirect?: string;
  /** 简易模式场景：动作策略信息 PS:简易模式只有一个动作策略 */
  ActionRuleList?: BotSceneActionRule[];
  /** 简易模式场景：monitor-观察 intercept-拦截 custom-自定义 */
  BotIdPattern?: string;
  /** 简易模式场景：bot_id规则总数 */
  BotIdCount?: number;
  /** 简易模式场景：观察动作的规则总数 */
  BotIdMonitorCount?: number;
  /** 简易模式场景：拦截动作的规则总数 */
  BotIdInterceptCount?: number;
  /** 创建场景时选择的规则集 */
  RuleSetSelection?: string[];
  /** 改场景的bot token列表 */
  TokenList?: BotToken[];
  /** 简易模式场景：重定向动作的规则总数 */
  BotIdRedirectCount?: number;
  /** 简易模式场景：人机识别动作的规则总数 */
  BotIdCaptchaCount?: number;
  /** 简易模式场景：防护等级 */
  BotIdProtectLevel?: string;
  /** 简易模式场景：全局重定向路径 */
  BotIdGlobalRedirect?: string;
  /** 简易模式场景：JS校验动作的规则总数 */
  BotIdJsChallengeCount?: number;
}

/** 场景匹配条件 */
declare interface BotSceneMatchCondition {
  /** 匹配参数 */
  Key: string;
  /** 匹配符 */
  Op: string;
  /** 匹配值 */
  Value: string;
  /** 对于头部字段匹配value的时候指定的头部名 */
  Name?: string;
  /** 470后使用此入参存在多值 */
  ValueArray?: string[];
}

/** 动作策略的一条分数段实体 */
declare interface BotScoreRuleEntry {
  /** 分数区间上限 */
  Upper: string;
  /** 分数区间下限 */
  Lower: string;
  /** 处置动作 */
  Action: string;
  /** 流量标签 */
  Label: string;
  /** 重定向 */
  Redirect?: string;
}

/** BOT安全护航资源信息 */
declare interface BotSecurityPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
}

/** bot的趋势图对象 */
declare interface BotStatPointItem {
  /** 横坐标 */
  TimeStamp: string;
  /** value的所属对象 */
  Key: string;
  /** 纵列表 */
  Value: number;
  /** Key对应的页面展示内容 */
  Label: string;
}

/** bot-token配置 */
declare interface BotToken {
  /** 会话名称 */
  Name?: string;
  /** 会话描述 */
  Description?: string;
  /** 会话id */
  Id?: string;
  /** 策略的开关状态 */
  Status?: boolean;
  /** 会话位置 */
  Location?: string;
  /** 会话key */
  Key?: string;
  /** 会话匹配方式，前缀匹配、后缀匹配等 */
  Operator?: string;
  /** 会话更新的时间戳 */
  Timestamp?: number;
  /** 场景列表，内容为空表示全部场景应用 */
  Scene?: string[];
  /** 优先级 */
  Priority?: number;
  /** token有效性配置信息 */
  TokenValidation?: TokenValidation;
  /** 1表示开启了禁用嵌套功能 */
  DisableMultiJson?: number;
}

/** bot的topN复杂类型 */
declare interface BotTopItem {
  /** 对应的key */
  Key?: string;
  /** 对应的值 */
  Value?: number;
  /** key对应的展示描述语 */
  Label?: string;
}

/** 数据封装 */
declare interface CCRuleData {
  /** cc规则 */
  Res?: CCRuleItem[];
  /** 规则数目 */
  TotalCount?: number;
}

/** cc规则 */
declare interface CCRuleItem {
  /** 动作，20表示观察，21表示人机识别，22表示拦截，23表示精准拦截，24表示JS校验 */
  ActionType?: number;
  /** 高级模式 */
  Advance?: number;
  /** 时间周期 */
  Interval?: number;
  /** 限制次数 */
  Limit?: number;
  /** 匹配方法 */
  MatchFunc?: number;
  /** 名称 */
  Name?: string;
  /** 优先级 */
  Priority?: number;
  /** 状态 */
  Status?: number;
  /** 更新时间戳 */
  TsVersion?: number;
  /** 匹配url */
  Url?: string;
  /** 策略动作有效时间 */
  ValidTime?: number;
  /** 高级参数 */
  OptionsArr?: string;
  /** url长度 */
  Length?: number;
  /** 规则ID */
  RuleId?: number;
  /** 事件id */
  EventId?: string;
  /** 关联的Session规则 */
  SessionApplied?: number[];
  /** 创建时间 */
  CreateTime?: number;
}

/** CC规则详情 */
declare interface CCRuleItems {
  /** 名字 */
  Name?: string;
  /** 状态 */
  Status?: number;
  /** 模式 */
  Advance?: number;
  /** 限制 */
  Limit?: number;
  /** 范围 */
  Interval?: number;
  /** 网址 */
  Url?: string;
  /** 匹配类型 */
  MatchFunc?: number;
  /** 动作，20表示观察，21表示人机识别，22表示拦截，23表示精准拦截，24表示JS校验 */
  ActionType?: number;
  /** 优先级 */
  Priority?: number;
  /** 有效时间 */
  ValidTime?: number;
  /** 版本 */
  TsVersion?: number;
  /** key为匹配字段；args为base64编码后的参数，等于号前为匹配参数，等于号后为匹配内容；match为逻辑符号；encodeflag为参数内容是否编码 */
  Options?: string;
  /** 规则ID */
  RuleId?: number;
  /** 事件id */
  EventId?: string;
  /** 关联的Session规则 */
  SessionApplied?: number[];
  /** 创建时间 */
  CreateTime?: number;
  /** 限频方式 */
  LimitMethod?: string;
  /** cel表达式 */
  CelRule?: string;
  /** 逻辑操作符 */
  LogicalOp?: string;
  /** 页面ID */
  PageId?: string;
  /** 动作灰度比例，默认值100 */
  ActionRatio?: number;
  /** 批量cc规则配置的批量域名 */
  Domains?: string[];
  /** 批量cc规则使用的批量防护组 */
  GroupIds?: number[];
  /** 定时任务类型 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 定时任务类型：month or week */
  CronType?: string;
  /** 过期时间 */
  ExpireTime?: number;
  /** 是否生效 */
  ValidStatus?: number;
  /** 来源：批量还是单个规则 */
  Source?: string;
}

/** CC规则总览 */
declare interface CCRuleLists {
  /** 总数 */
  TotalCount?: number;
  /** 规则 */
  Res?: CCRuleItems[];
  /** 规则限制总数 */
  Limit?: number;
  /** 规则剩余多少可用 */
  Available?: number;
}

/** 防篡改url元素 */
declare interface CacheUrlItems {
  /** 标识 */
  Id?: number;
  /** 名字 */
  Name?: string;
  /** 域名 */
  Domain?: string;
  /** 网址 */
  Uri?: string;
  /** 协议 */
  Protocol?: string;
  /** 状态 */
  Status?: number;
  /** 修改时间 */
  ModifyTime?: string;
  /** 创建时间 */
  CreateTime?: string;
}

/** 按分类分组的规则列表 */
declare interface CategoryGroup {
  /** 分类 */
  Category?: string;
  /** 总数 */
  Count?: number;
  /** 规则列表 */
  Rules?: RuleDetail[];
}

/** CDC场景下负载均衡WAF的集群信息 */
declare interface CdcCluster {
  /** cdc的集群id */
  Id: string;
  /** cdc的集群名称 */
  Name: string;
}

/** CDC场景下负载均衡WAF的地域信息 */
declare interface CdcRegion {
  /** 地域 */
  Region: string;
  /** 该地域对应的集群信息 */
  Clusters: CdcCluster[];
}

/** ClawRiskItem */
declare interface ClawRiskItem {
  /** 风险类别 */
  RiskType?: string;
  /** 规则id */
  RuleId?: string;
  /** 规则名称 */
  RuleName?: string;
  /** 分数 */
  Score?: number;
}

/** 负载均衡型WAF域名详情 */
declare interface ClbDomainsInfo {
  /** 域名 */
  Domain?: string;
  /** 域名唯一ID */
  DomainId?: string;
  /** 域名所属实例ID */
  InstanceId?: string;
  /** 域名所属实例名 */
  InstanceName?: string;
  /** 域名所属实例类型 */
  Edition?: string;
  /** waf前是否部署有七层代理服务。 0：没有部署代理服务 1：有部署代理服务，waf将使用XFF获取客户端IP 2：有部署代理服务，waf将使用remote_addr获取客户端IP 3：有部署代理服务，waf将使用ip_headers中的自定义header获取客户端IP */
  IsCdn?: number;
  /** 负载均衡类型为clb时，对应的负载均衡器信息 */
  LoadBalancerSet?: LoadBalancerPackageNew[];
  /** 负载均衡型WAF的流量模式，1：清洗模式，0：镜像模式 */
  FlowMode?: number;
  /** 域名绑定负载均衡器状态 */
  State?: number;
  /** 负载均衡类型，clb或者apisix */
  AlbType?: string;
  /** IsCdn=3时，表示自定义header */
  IpHeaders?: string[];
  /** cdc-clb-waf类型WAF的CDC集群信息 */
  CdcClusters?: string;
  /** 云类型:public:公有云；private:私有云;hybrid:混合云 */
  CloudType?: string;
  /** 域名备注信息 */
  Note?: string;
  /** 域名标签 */
  Labels?: string[];
  /** clbwaf接入状态，0代表“尚无流量接入”，1代表“流量接入”，2代表“CLB监听器已注销”，3代表“配置生效中”，4代表“配置下发失败中” */
  AccessStatus?: number;
  /** 标签信息 */
  TagInfos?: TagInfo[];
}

/** Clb类型防护对象 */
declare interface ClbObject {
  /** 对象ID */
  ObjectId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 精准域名列表 */
  PreciseDomains?: string[];
  /** WAF功能开关状态，0关闭1开启 */
  Status?: number;
  /** WAF日志开关状态，0关闭1开启 */
  ClsStatus?: number;
  /** CLB对象对应的虚拟域名 */
  VirtualDomain?: string;
  /** 对象名称 */
  ObjectName?: string;
  /** 公网地址 */
  PublicIp?: string[];
  /** 内网地址 */
  PrivateIp?: string[];
  /** VPC名称 */
  VpcName?: string;
  /** VPC ID */
  Vpc?: string;
  /** waf实例等级，如果未绑定实例为0 */
  InstanceLevel?: number;
  /** clb投递开关 */
  PostCLSStatus?: number;
  /** kafka投递开关 */
  PostCKafkaStatus?: number;
  /** 对象类型：CLB:负载均衡器，TSE:云原生网关 */
  Type?: string;
  /** 对象地域对象地域，地域缩写，例如 gz。与 ApRegion 表达同一含义、格式不同 */
  Region?: string;
  /** 对象所在地域，腾讯云标准地域格式参数格式：形如 ap-guangzhou与 Region 表达同一含义、格式不同。对象恒为单地域，数组长度恒为 0 或 1出参在可识别时填充，无法识别时为空枚举值：ap-guangzhou：广州ap-shanghai：上海ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-hongkong：中国香港ap-nanjing：南京ap-tianjin：天津ap-shenzhen：深圳ap-qingyuan：清远ap-guangzhou-open：广州Openap-shenzhen-fsi：深圳金融ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-hangzhou-ec：杭州ap-fuzhou-ec：福州ap-jinan-ec：济南ap-wuhan-ec：武汉ap-changsha-ec：长沙ap-hefei-ec：合肥ap-shenyang-ec：沈阳ap-xian-ec：西安ap-xibei-ec：西北ap-shijiazhuang-ec：石家庄ap-zhengzhou-ec：郑州ap-qingyuan-xinan：清远信安ap-shanghai-adc：上海ADCap-shanghai-wxp-ops：上海无线城市运营ap-singapore：新加坡ap-seoul：首尔ap-tokyo：东京ap-osaka：大阪ap-mumbai：孟买ap-bangkok：曼谷ap-jakarta：雅加达ap-taipei：台北ap-johorbahru：柔佛巴鲁eu-frankfurt：法兰克福eu-moscow：莫斯科na-ashburn：弗吉尼亚na-siliconvalley：硅谷na-toronto：多伦多sa-saopaulo：圣保罗me-saudi-arabia：沙特阿拉伯 */
  ApRegion?: string[];
  /** 代理状态: 0:不开启,1:以XFF的第一个IP地址作为客户端IP,2:以remote_addr作为客户端IP,3:从指定的头部字段获取客户端IP，字段通过IpHeaders字段给出 */
  Proxy?: number;
  /** 指定获取客户端IP的头部字段列表。IsCdn为3时有效 */
  IpHeaders?: string[];
  /** bot防护开关 */
  BotStatus?: number;
  /** api防护开关 */
  ApiStatus?: number;
  /** LLMWAF开关 */
  LLMStatus?: number;
  /** 对象接入模式，0表示镜像模式，1表示清洗模式，2表示体检模式，默认为清洗模式 */
  ObjectFlowMode?: number;
  /** 数值形式的私有网络 ID */
  NumericalVpcId?: number;
  /** 修改时间 */
  ModifyTime?: string;
  /** 创建时间 */
  AddTime?: string;
  /** 跨账号时，表示成员账号的appid */
  MemberAppId?: number;
  /** 跨账号时，表示成员账号的uin */
  MemberUin?: string;
  /** 跨账号时，表示成员账号的昵称 */
  MemberNickName?: string;
  /** 标签信息 */
  TagInfos?: TagInfo[];
  /** 精准域名信息 */
  PreciseDomainDetails?: DomainInfo[];
  /** waf接入状态 */
  WafAccessStatus?: number;
  /** 备注 */
  Note?: string;
}

/** Clb-waf地域信息 */
declare interface ClbWafRegionItem {
  /** 地域ID */
  Id?: string;
  /** 地域中文说明 */
  Text?: string;
  /** 地域英文全拼 */
  Value?: string;
  /** 地域编码 */
  Code?: string;
}

/** 日志分析的列属性 */
declare interface Column {
  /** 列的名字 */
  Name?: string;
  /** 列的属性 */
  Type?: string;
}

/** 通用返回 */
declare interface CommonRspData {
  /** 操作结果 */
  Code?: number;
  /** 输出信息 */
  Msg?: string;
}

/** 免鉴权条件信息 */
declare interface ConditionInfo {
  /** 条件属性，目前只支持VpcID */
  Attributes?: string;
  /** 条件规则，1:等于，2:不等于 */
  Rule?: number;
  /** 对应条件属性的值 */
  ConditionValue?: string;
}

/** 计费下单接口出入参Goods */
declare interface CreateDealsGoods {
  /** 商品数量 */
  GoodsNum: number;
  /** 商品明细 */
  GoodsDetail: CreateDealsGoodsDetail;
  /** 订单类型ID，用来唯一标识一个业务的一种场景（总共三种场景：新购、配置变更、续费）高级版: 102375(新购),102376(续费),102377(变配)企业版 : 102378(新购),102379(续费),102380(变配)旗舰版 : 102369(新购),102370(续费),102371(变配)域名包 : 102372(新购),102373(续费),102374(变配)业务扩展包 : 101040(新购),101041(续费),101042(变配)高级版-CLB: 新购 101198 续费 101199 变配 101200企业版-CLB 101204(新购),101205(续费),101206(变配)旗舰版-CLB : 101201(新购),101202(续费),101203(变配)域名包-CLB: 101207(新购),101208(续费),101209(变配)业务扩展包-CLB: 101210(新购),101211(续费),101212(变配) */
  GoodsCategoryId?: number;
  /** 购买waf实例区域ID1 表示购买大陆资源;9表示购买非中国大陆资源 */
  RegionId?: number;
}

/** 产品明细 */
declare interface CreateDealsGoodsDetail {
  /** 时间间隔 */
  TimeSpan?: number;
  /** 单位，支持购买d、m、y 即（日、月、年） */
  TimeUnit?: string;
  /** 子产品标签,。新购，续费必传，变配时放在oldConfig newConfig里面Saas 高级版 ：sp_wsm_waf_premiumSaas企业版 ：sp_wsm_waf_enterpriseSaas旗舰版 ：sp_wsm_waf_ultimateSaas 业务扩展包：sp_wsm_waf_qpsepSaas 域名扩展包：sp_wsm_waf_domain高级版-CLB:sp_wsm_waf_premium_clb企业版-CLB : sp_wsm_waf_enterprise_clb旗舰版-CLB:sp_wsm_waf_ultimate_clb 业务扩展包-CLB：sp_wsm_waf_qpsep_clb域名扩展包-CLB：sp_wsm_waf_domain_clb */
  SubProductCode?: string;
  /** 业务产品申请的pid（对应一个定价公式），通过pid计费查询到定价模型高级版 ：1000827企业版 ：1000830旗舰版 ：1000832域名包 : 1000834业务扩展包 : 1000481高级版-CLB:1001150企业版-CLB : 1001152旗舰版-CLB:1001154域名包-CLB: 1001156业务扩展包-CLB : 1001160 */
  Pid?: number;
  /** waf实例名 */
  InstanceName?: string;
  /** 1:自动续费，0:不自动续费 */
  AutoRenewFlag?: number;
  /** waf购买的实际地域信息 */
  RealRegion?: number;
  /** 计费细项标签数组Saas 高级版 sv_wsm_waf_package_premium Saas 企业版 sv_wsm_waf_package_enterpriseSaas 旗舰版 sv_wsm_waf_package_ultimate Saas 非中国大陆高级版 sv_wsm_waf_package_premium_intlSaas 非中国大陆企业版 sv_wsm_waf_package_enterprise_intlSaas 非中国大陆旗舰版 sv_wsm_waf_package_ultimate _intlSaas 业务扩展包 sv_wsm_waf_qps_epSaas 域名扩展包 sv_wsm_waf_domain高级版CLB sv_wsm_waf_package_premium_clb企业版CLB sv_wsm_waf_package_enterprise_clb旗舰版CLB sv_wsm_waf_package_ultimate_clb非中国大陆高级版 CLB sv_wsm_waf_package_premium_clb_intl非中国大陆企业版CLB sv_wsm_waf_package_premium_clb_intl非中国大陆旗舰版CLB sv_wsm_waf_package_ultimate_clb _intl业务扩展包CLB sv_wsm_waf_qps_ep_clb域名扩展包CLB sv_wsm_waf_domain_clb */
  LabelTypes?: string[];
  /** 计费细项标签数量，一般和SvLabelType一一对应 */
  LabelCounts?: number[];
  /** 变配使用，实例到期时间 */
  CurDeadline?: string;
  /** 对存在的实例购买bot 或api 安全 */
  InstanceId?: string;
  /** 资源id */
  ResourceId?: string;
}

/** 规则周期执行的数据结构 */
declare interface CronJob {
  /** 每个月的几号执行 */
  Days?: number[];
  /** 每个星期的星期几执行 */
  WDays?: number[];
  /** 开始时间戳 */
  StartTime?: string;
  /** 结束时间戳 */
  EndTime?: string;
}

/** 自定义拦截页面的自定义头部信息 */
declare interface CustomHeader {
  /** 自定义头部Key信息 */
  Key?: string;
  /** 自定义头部Value信息 */
  Value?: string;
  /** 自定义头部类型：default: 内置; custom: 自定义 */
  Type?: string;
}

/** 自定义页面信息 */
declare interface CustomPageItem {
  /** 自定义页面ID */
  ID?: string;
  /** 页面名 */
  Name?: string;
  /** 拦截或响应 */
  Type?: string;
  /** 系统默认或自定义 */
  Source?: string;
  /** 响应码 */
  Status?: number;
  /** HTTP返回的Content-Type，可选的为application/json、application/html、text/html */
  ContentType?: string;
  /** 自定义页面的HTML代码，长度不能超过10240个字符 */
  Html?: string;
  /** 自定义头部信息 */
  CustomHeaders?: CustomHeader[];
  /** 0待审核，1审核通过，2审核拒绝 */
  Mode?: number;
  /** 页面描述 */
  Description?: string;
  /** 页面的引用次数 */
  PageRuleCount?: number;
  /** 插入时间 */
  CreateTime?: string;
  /** 标签信息 */
  TagInfos?: TagInfo[];
}

/** 拦截页面或响应页面的引用规则 */
declare interface CustomPageRuleItem {
  /** 域名 */
  Domain?: string;
  /** 规则属于哪个模块，可选值为：domain、bot、api_limit、applet、acl、cc */
  Type?: string;
  /** 规则ID，为空表示应用在整个域名 */
  RuleID?: string;
  /** 场景ID，如果是bot自定义规则，则返回场景ID用于跳转查询 */
  SceneID?: string;
}

/** 计费下单响应实体 */
declare interface DealData {
  /** 订单号列表，元素个数与请求包的goods数组的元素个数一致，商品详情与订单按顺序对应 */
  DealNames?: string[];
  /** 大订单号，一个大订单号下可以有多个子订单，说明是同一次下单[{},{}] */
  BigDealId?: string;
}

/** 独享IP套餐资源信息 */
declare interface DedicatedIPPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标志 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
}

/** DescribeAntiInfoLeakRules返回的规则元素中的具体的规则元素 */
declare interface DescribeAntiInfoLeakRulesStrategyItem {
  /** 字段 */
  Field?: string;
  /** 条件 */
  CompareFunc?: string;
  /** 内容 */
  Content?: string;
}

/** 出参 */
declare interface DescribeAntiLeakageItem {
  /** 规则ID */
  RuleId?: number;
  /** 名称 */
  Name?: string;
  /** 状态值 */
  Status?: number;
  /** 动作 */
  Action?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 匹配条件 */
  Strategies?: DescribeAntiInfoLeakRulesStrategyItem[];
  /** 匹配的URL */
  Uri?: string;
  /** 修改时间 */
  ModifyTime?: string;
}

/** DescribeAreaBanAreas接口的回包 */
declare interface DescribeAreaBanAreasRsp {
  /** 状态 "0"：未开启地域封禁 "1"：开启地域封禁 */
  Status?: string;
  /** 数据来源 custom-自定义(默认)、batch-批量防护 */
  Source?: string;
  /** 字符串数据，配置的地域列表 */
  Areas?: string[];
  /** 定时任务类型 */
  JobType?: string;
  /** 定时任务详细配置 */
  JobDateTime?: JobDateTime;
  /** 周期任务配置 */
  CronType?: string;
}

/** 获取自定义规则列表时的出参 */
declare interface DescribeBotUCBRuleRsp {
  /** 规则列表 */
  Res?: InOutputBotUCBRule[];
  /** 规则总数 */
  TotalCount?: number;
}

/** DescribeCustomRules接口回包中的复杂类型 */
declare interface DescribeCustomRulesRspRuleListItem {
  /** 动作类型，1代表阻断，2代表人机识别，3代表观察，4代表重定向，5代表JS校验 */
  ActionType?: string;
  /** 跳过的策略 */
  Bypass?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 过期时间 */
  ExpireTime?: string;
  /** 策略名称 */
  Name?: string;
  /** 重定向地址 */
  Redirect?: string;
  /** 策略ID */
  RuleId?: string;
  /** 优先级 */
  SortId?: string;
  /** 状态 */
  Status?: string;
  /** 策略详情 */
  Strategies?: Strategy[];
  /** 事件id */
  EventId?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 生效状态 */
  ValidStatus?: number;
  /** 来源 */
  Source?: string;
  /** 定时任务类型 */
  JobType?: string;
  /** 定时任务配置信息 */
  JobDateTime?: JobDateTime;
  /** 周期任务粒度 */
  CronType?: string;
  /** 自定义标签，风控规则用，用来表示是内置规则还是用户自定义的 */
  Label?: string;
  /** 拦截页面id */
  PageId?: string;
  /** 域名 */
  Domain?: string;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
  /** 规则灰度的比例，默认是100，不灰度 */
  ActionRatio?: number;
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览 */
  Preview?: number;
}

/** domain列表 */
declare interface DomainInfo {
  /** 域名 */
  Domain: string;
  /** 域名ID */
  DomainId: string;
  /** 实例ID */
  InstanceId: string;
  /** cname地址 */
  Cname: string;
  /** 域名所属实例类型。sparta-waf：SaaS型WAF实例clb-waf：负载均衡型WAF实例cdc-clb-waf：CDC环境下负载均衡型WAF实例 */
  Edition: string;
  /** 地域。"多伦多": "ca""广州": "gz""成都": "cd""福州": "fzec""深圳": "szx""印度": "in""济南": "jnec""重庆": "cq""天津": "tsn""欧洲东北": "ru""南京": "nj""美国硅谷": "usw""泰国": "th""广州Open": "gzopen""深圳金融": "szjr""法兰克福": "de""日本": "jp""弗吉尼亚": "use""北京": "bj""中国香港": "hk""杭州": "hzec""北京金融": "bjjr""上海金融": "shjr""台北": "tpe""首尔": "kr""上海": "sh""新加坡": "sg""清远": "qy"与 ApRegion 表达同一含义、格式不同：本字段为地域缩写，ApRegion 为腾讯云标准 ap-xxx 格式 */
  Region: string;
  /** 实例名 */
  InstanceName: string;
  /** 访问日志开关状态。0：关闭1：开启 */
  ClsStatus: number;
  /** 负载均衡型WAF使用模式。0：镜像模式1：清洗模式 */
  FlowMode: number;
  /** waf开关状态。0：关闭1：开启 */
  Status: number;
  /** 规则引擎防护模式。0：观察模式1：拦截模式 */
  Mode: number;
  /** 规则引擎和AI引擎防护模式联合状态。1:初始状态,规则引擎拦截&amp;&amp;AI引擎未操作开关状态10：规则引擎观察&amp;&amp;AI引擎关闭模式11：规则引擎观察&amp;&amp;AI引擎观察模式12：规则引擎观察&amp;&amp;AI引擎拦截模式20：规则引擎拦截&amp;&amp;AI引擎关闭模式21：规则引擎拦截&amp;&amp;AI引擎观察模式22：规则引擎拦截&amp;&amp;AI引擎拦截模式 */
  Engine: number;
  /** 沙箱集群回源出口IP列表 */
  CCList: string[];
  /** 生产集群回源出口IP列表 */
  RsList: string[];
  /** 服务端口配置 */
  Ports: PortInfo[];
  /** 负载均衡器相关配置 */
  LoadBalancerSet: LoadBalancerPackageNew[];
  /** 用户id */
  AppId: number;
  /** SAAS型WAF域名状态：-2：配置下发失败-1：配置下发中0：DNS解析中1：无DNS解析记录，请接入WAF10：DNS解析未知，域名启用了代理11：DNS解析异常，使用A记录接入WAF IP200：检测源站不可达220：源站不支持长连接311：证书过期312：证书即将过期310：证书异常316：备案异常5：WAF回源已变更负载均衡型WAF域名LB监听器状态：0：操作成功4：正在绑定LB6：正在解绑LB7：解绑LB失败8：绑定LB失败10：内部错误 */
  State: number;
  /** 域名所在地域，腾讯云标准地域格式参数格式：形如 ap-guangzhou与 Region 表达同一含义、格式不同：Region 为地域缩写，本字段为标准地域名数组。负载均衡型多地域接入时数组可含多个元素出参在可识别时填充，无法识别的地域不返回对应元素枚举值：ap-guangzhou：广州ap-shanghai：上海ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-hongkong：中国香港ap-nanjing：南京ap-tianjin：天津ap-shenzhen：深圳ap-qingyuan：清远ap-guangzhou-open：广州Openap-shenzhen-fsi：深圳金融ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-hangzhou-ec：杭州ap-fuzhou-ec：福州ap-jinan-ec：济南ap-wuhan-ec：武汉ap-changsha-ec：长沙ap-hefei-ec：合肥ap-shenyang-ec：沈阳ap-xian-ec：西安ap-xibei-ec：西北ap-shijiazhuang-ec：石家庄ap-zhengzhou-ec：郑州ap-qingyuan-xinan：清远信安ap-shanghai-adc：上海ADCap-shanghai-wxp-ops：上海无线城市运营ap-singapore：新加坡ap-seoul：首尔ap-tokyo：东京ap-osaka：大阪ap-mumbai：孟买ap-bangkok：曼谷ap-jakarta：雅加达ap-taipei：台北ap-johorbahru：柔佛巴鲁eu-frankfurt：法兰克福eu-moscow：莫斯科na-ashburn：弗吉尼亚na-siliconvalley：硅谷na-toronto：多伦多sa-saopaulo：圣保罗me-saudi-arabia：沙特阿拉伯 */
  ApRegion?: string[];
  /** DNSSEC CNAME 地址。客户开启 DNSSEC CNAME 校验后，将业务域名 CNAME 到该地址即可接入。开关关闭、非 SaaS CNAME 接入或无法映射时为空字符串。默认值："" */
  DnssecCname?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 编辑时间 */
  ModifyTime?: string;
  /** Ipv6开关状态。0：关闭1：开启 */
  Ipv6Status?: number;
  /** BOT开关状态。0：关闭1：关闭2：开启3：开启 */
  BotStatus?: number;
  /** 实例版本信息。101：小微敏捷版102：小微超轻版2：高级版3：企业版4：旗舰版6：独享版 */
  Level?: number;
  /** 投递CLS状态。0：关闭1：开启 */
  PostCLSStatus?: number;
  /** 投递CKafka状态。0：关闭1：开启 */
  PostCKafkaStatus?: number;
  /** cdc实例域名接入的集群信息,非cdc实例忽略。 */
  CdcClusters?: string;
  /** api安全开关状态。0：关闭1：开启 */
  ApiStatus?: number;
  /** 应用型负载均衡类型，默认clb。clb：七层负载均衡器类型apisix：apisix网关型 */
  AlbType?: string;
  /** 安全组状态。0：不展示1：非腾讯云源站2：安全组绑定失败3：安全组发生变更 */
  SgState?: number;
  /** 安全组状态的详细解释 */
  SgDetail?: string;
  /** 域名云环境。hybrid：混合云域名public：公有云域名 */
  CloudType?: string;
  /** 域名备注信息 */
  Note?: string;
  /** SAASWAF源站IP列表 */
  SrcList?: string[];
  /** SAASWAF源站域名列表 */
  UpstreamDomainList?: string[];
  /** 安全组ID */
  SgID?: string;
  /** clbwaf接入状态，0代表“尚无流量接入”，1代表“流量接入”，2代表“CLB监听器已注销”，3代表“配置生效中”，4代表“配置下发失败中” */
  AccessStatus?: number;
  /** 域名标签 */
  Labels?: string[];
  /** saaswaf独享ip状态，0是关闭，1是开启，2是开启中 */
  PrivateVipStatus?: number;
  /** 代表是否是四层clbwaf域名 */
  IsREIP?: number;
  /** 四层关联的对象ID */
  REIPObjectId?: string;
  /** 标签结构体 */
  TagInfos?: TagInfo[];
  /** 大模型开关枚举值：0： 大模型开关关闭状态1： 大模型开关开启状态 */
  LLMStatus?: number;
}

/** waf 域名扩展套餐 */
declare interface DomainPackageNew {
  /** 资源ID */
  ResourceIds: string;
  /** 过期时间 */
  ValidTime: string;
  /** 是否自动续费，1：自动续费，0：不自动续费 */
  RenewFlag: number;
  /** 套餐购买个数 */
  Count: number;
  /** 套餐购买地域，clb-waf暂时没有用到 */
  Region: string;
}

/** 域名-规则id结构体 */
declare interface DomainRuleId {
  /** 域名 */
  Domain?: string;
  /** 规则id */
  RuleId?: string;
}

/** 唯一定位Domain */
declare interface DomainURI {
  /** 域名 */
  Domain: string;
  /** 版本 */
  Edition: string;
  /** 实例ID */
  InstanceID?: string;
}

/** SaaS型WAF域名详情 */
declare interface DomainsPartInfo {
  /** 域名 */
  Domain?: string;
  /** 域名唯一ID */
  DomainId?: string;
  /** 域名所属实例唯一ID */
  InstanceId?: string;
  /** 域名所属实例类型 */
  Edition?: string;
  /** 域名所属实例名 */
  InstanceName?: string;
  /** 证书 */
  Cert?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  ModifyTime?: string;
  /** 规则引擎和AI引擎防护模式联合状态。1:初始状态,规则引擎拦截&amp;&amp;AI引擎未操作开关状态10：规则引擎观察&amp;&amp;AI引擎关闭模式11：规则引擎观察&amp;&amp;AI引擎观察模式12：规则引擎观察&amp;&amp;AI引擎拦截模式20：规则引擎拦截&amp;&amp;AI引擎关闭模式21：规则引擎拦截&amp;&amp;AI引擎观察模式22：规则引擎拦截&amp;&amp;AI引擎拦截模式 */
  Engine?: number;
  /** 是否开启HTTP强制跳转到HTTPS。0：不强制跳转1：开启强制跳转 */
  HttpsRewrite?: number;
  /** HTTPS回源端口 */
  HttpsUpstreamPort?: string;
  /** waf前是否部署有七层代理服务。0：没有部署代理服务1：有部署代理服务，waf将使用XFF获取客户端IP2：有部署代理服务，waf将使用remote_addr获取客户端IP3：有部署代理服务，waf将使用ip_headers中的自定义header获取客户端IP */
  IsCdn?: number;
  /** 是否开启灰度。 */
  IsGray?: number;
  /** 是否开启HTTP2，需要开启HTTPS协议支持。0：关闭1：开启 */
  IsHttp2?: number;
  /** 是否开启WebSocket支持。0：关闭1：开启 */
  IsWebsocket?: number;
  /** 回源负载均衡策略。0：轮询1：IP hash2：加权轮询 */
  LoadBalance?: number;
  /** 防护模式。0：观察模式1：拦截模式 */
  Mode?: number;
  /** 自有证书的私钥 */
  PrivateKey?: string;
  /** CertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  SSLId?: string;
  /** 域名回源时的回源域名。UpstreamType为1时，需要填充此字段 */
  UpstreamDomain?: string;
  /** 回源类型。0：通过IP回源1：通过域名回源 */
  UpstreamType?: number;
  /** IP回源时的回源IP列表。UpstreamType为0时，需要填充此字段 */
  SrcList?: string[];
  /** 域名端口配置 */
  Ports?: PortInfo[];
  /** 证书类型。0：仅配置HTTP监听端口，没有证书1：证书来源为自有证书2：证书来源为托管证书 */
  CertType?: number;
  /** 服务配置有HTTPS端口时，HTTPS的回源协议。http：使用http协议回源，和HttpsUpstreamPort配合使用https：使用https协议回源 */
  UpstreamScheme?: string;
  /** 日志包是否开启。0：关闭1：开启 */
  Cls?: number;
  /** 接入Cname，SaaS型域名使用此Cname进行接入 */
  Cname?: string;
  /** DNSSEC CNAME 地址。客户开启 DNSSEC CNAME 校验后，将业务域名 CNAME 到该地址即可接入。开关关闭、非 SaaS CNAME 接入或无法映射时为空字符串。默认值："" */
  DnssecCname?: string;
  /** 是否开启长连接。0： 短连接1： 长连接 */
  IsKeepAlive?: number;
  /** 是否开启主动健康检测。0：不开启1：开启 */
  ActiveCheck?: number;
  /** TLS版本信息 */
  TLSVersion?: number;
  /** 自定义的加密套件列表。CipherTemplate为3时需要填此字段，表示自定义的加密套件，值通过DescribeCiphersDetail接口获取。 */
  Ciphers?: number[];
  /** 加密套件模板。0：不支持选择，使用默认模板1：通用型模板2：安全型模板3：自定义模板 */
  CipherTemplate?: number;
  /** WAF与源站的连接超时，默认10s。 */
  ProxyConnectTimeout?: number;
  /** WAF与源站的读超时时间，默认300s。 */
  ProxyReadTimeout?: number;
  /** WAF与源站的写超时时间，默认300s。 */
  ProxySendTimeout?: number;
  /** WAF回源时的SNI类型。0：关闭SNI，不配置client_hello中的server_name1：开启SNI，client_hello中的server_name为防护域名2：开启SNI，SNI为域名回源时的源站域名3：开启SNI，SNI为自定义域名 */
  SniType?: number;
  /** SniType为3时，需要填此参数，表示自定义的SNI； */
  SniHost?: string;
  /** 回源IP权重 */
  Weights?: string[];
  /** IsCdn=3时，表示自定义header */
  IpHeaders?: string[];
  /** 是否开启XFF重置。0：关闭1：开启 */
  XFFReset?: number;
  /** 域名备注信息 */
  Note?: string;
  /** 自定义回源Host。默认为空字符串，表示使用防护域名作为回源Host。 */
  UpstreamHost?: string;
  /** 防护规则 */
  Level?: string;
  /** 是否开启缓存 0-关闭 1-开启 */
  ProxyBuffer?: number;
  /** 国密选项。0：不开启国密 1：在原有TLS选项的基础上追加支持国密 2：开启国密并仅支持国密客户端访问 */
  GmType?: number;
  /** 国密证书类型。0：无国密证书 1：证书来源为自有国密证书 2：证书来源为托管国密证书 */
  GmCertType?: number;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的证书链 */
  GmCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的私钥 */
  GmPrivateKey?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书 */
  GmEncCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书的私钥 */
  GmEncPrivateKey?: string;
  /** GmCertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  GmSSLId?: string;
  /** 域名标签 */
  Labels?: string[];
  /** 拨测状态。 0: 禁用拨测, 1: 启用拨测 */
  ProbeStatus?: number;
  /** 回源策略。0：负载均衡回源1：分流回源 */
  UpstreamPolicy?: number;
  /** 分流回源策略 */
  UpstreamRules?: UpstreamRule[];
  /** 业务场景。0：默认值，表示常规业务场景 1：大模型业务场景 */
  UseCase?: number;
  /** gzip开关。0：关闭 1：默认值，打开。 */
  Gzip?: number;
  /** SAAS型WAF域名状态：-2：配置下发失败-1：配置下发中0：DNS解析中1：无DNS解析记录，请接入WAF10：DNS解析未知，域名启用了代理11：DNS解析异常，使用A记录接入WAF IP200：检测源站不可达220：源站不支持长连接311：证书过期312：证书即将过期310：证书异常316：备案异常5：WAF回源已变更负载均衡型WAF域名LB监听器状态：0：操作成功4：正在绑定LB6：正在解绑LB7：解绑LB失败8：绑定LB失败10：内部错误 */
  State?: number;
  /** saaswaf独享ip状态，0是关闭状态，1是开启状态，2是开启中 */
  PrivateVipStatus?: number;
  /** 标签结构体 */
  TagInfos?: TagInfo[];
  /** ipv6开启状态枚举值：1： ipv6开关打开0： ipv6开关关闭 */
  Ipv6Status?: number;
}

/** 下载攻击日志记录数据项 */
declare interface DownloadAttackRecordInfo {
  /** 记录ID */
  Id?: number;
  /** 下载任务名 */
  TaskName?: string;
  /** 任务ID */
  TaskId?: string;
  /** 域名 */
  Host?: string;
  /** 当前下载任务的日志条数 */
  Count?: number;
  /** 下载任务运行状态：-1-下载超时，0-下载等待，1-下载完成，2-下载失败，4-正在下载 */
  Status?: number;
  /** 下载文件URL */
  Url?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 最后更新修改时间 */
  ModifyTime?: string;
  /** 过期时间 */
  ExpireTime?: string;
  /** 下载任务需下载的日志总条数 */
  TotalCount?: number;
}

/** EnableLimitRuleItem */
declare interface EnableLimitRuleItem {
  /** 规则ID */
  LimitRuleId?: number;
  /** 规则开关，0开启，1关闭 */
  Status?: number;
}

/** DescribeAccessExports接口 */
declare interface ExportAccessInfo {
  /** 日志导出任务ID */
  ExportId?: string;
  /** 日志导出查询语句 */
  Query?: string;
  /** 日志导出文件名 */
  FileName?: string;
  /** 日志文件大小 */
  FileSize?: number;
  /** 日志导出时间排序 */
  Order?: string;
  /** 日志导出格式 */
  Format?: string;
  /** 日志导出数量 */
  Count?: number;
  /** 日志下载状态。Processing:导出正在进行中，Complete:导出完成，Failed:导出失败，Expired:日志导出已过期（三天有效期） */
  Status?: string;
  /** 日志导出起始时间 */
  From?: number;
  /** 日志导出结束时间 */
  To?: number;
  /** 日志导出路径 */
  CosPath?: string;
  /** 日志导出创建时间 */
  CreateTime?: string;
}

/** 日志导出信息 */
declare interface ExportInfo {
  /** 日志主题ID */
  TopicId?: string;
  /** 日志导出任务ID */
  ExportId?: string;
  /** 日志导出查询语句 */
  Query?: string;
  /** 日志导出文件名 */
  FileName?: string;
  /** 日志文件大小单位：字节 */
  FileSize?: number;
  /** 日志导出时间排序 */
  Order?: string;
  /** 日志导出格式 */
  Format?: string;
  /** 日志导出数量 */
  Count?: number;
  /** 日志下载状态。Processing:导出正在进行中，Completed:导出完成，Failed:导出失败，Expired:日志导出已过期(三天有效期), Queuing 排队中 */
  Status?: string;
  /** 日志导出起始时间 */
  From?: number;
  /** 日志导出结束时间 */
  To?: number;
  /** 日志导出路径,有效期一个小时，请尽快使用该路径下载。 */
  CosPath?: string;
  /** 日志导出创建时间 */
  CreateTime?: string;
  /** 语法规则。 默认值为0。0：Lucene语法，1：CQL语法。 */
  SyntaxRule?: number;
  /** 导出字段 */
  DerivedFields?: string[] | null;
}

/** 设置哪些字段是否存储或转发 */
declare interface FieldWriteConfig {
  /** 1:开启 0:不开启 */
  EnableHeaders?: number;
  /** 1:开启 0:不开启 */
  EnableBody?: number;
  /** 仅当该条访问日志命中攻击规则时，是否额外存储 attack_body 字段（取值与 body 字段相同）。1:开启 0/不填:不开启。与 EnableBody 完全独立，互不影响。仅在存储查询链路（DescribeAccessMeta/ModifyAccessPeriod）中生效，不影响 CLS/CKafka 自定义投递（CreatePostCLSFlow/CreatePostCKafkaFlow）配置。 */
  EnableAttackBody?: number;
  /** 1:开启 0:不开启 */
  EnableBot?: number;
  /** 响应方向body1:开启 0:不开启 */
  EnableResponse?: number;
  /** 是否投递 response_headers（响应头，完整键值对，原样投递不做过滤/脱敏，超过2KB截断）。1:开启 0/不填:不开启。与 EnableResponse（响应体）完全独立，互不影响。 */
  EnableResponseHeaders?: number;
  /** 是否投递 response_length（响应包长度，单位字节）。1:开启 0/不填:不开启。与 EnableResponse 完全独立，互不影响。 */
  EnableResponseLength?: number;
  /** 是否投递 response_status_line（客户端可见 HTTP 状态行，如 HTTP/1.1 200 OK，超过1KB截断）。1:开启 0/不填:不开启。与 EnableResponse 完全独立，互不影响。拦截/未回源时也会有值，记录的是 WAF 返回给客户端的状态行。 */
  EnableResponseStatusLine?: number;
  /** 大模型安全防护详情字段，用;分割，仅对 SDK 访问日志生效。不传表示全部写入；传空字符串表示只写必填字段（uuid、appid、instance、timestamp、llm_service_id）。 */
  LlmItem?: string;
  /** headers 字段中10个通用冗余子字段（accept/accept-encoding/accept-language/connection/content-type/cookie/host/referer/x-forwarded-for/user-agent）剔除开关。1:剔除 0/不填:不剔除。仅在CLS/CKafka自定义投递（CreatePostCLSFlow/CreatePostCKafkaFlow及对应Describe接口）中生效，不影响原有存储日志配置。 */
  FilterPlusEnableHeaderFilter?: number;
}

/** 过滤器 */
declare interface FilterCls {
  /** 需要过滤的字段。 */
  Key: string;
  /** 需要过滤的值。 */
  Values: string[];
}

/** 过滤数组 */
declare interface FiltersItemNew {
  /** 字段名； 过滤子订单号过滤通过name 为：DealName； value为子订单号 */
  Name: string;
  /** 过滤值 */
  Values: string[];
  /** 是否精确查找 */
  ExactMatch: boolean;
}

/** 域名列表 */
declare interface FindAllDomainDetail {
  /** 用户id */
  Appid?: number;
  /** 域名 */
  Domain?: string;
  /** 域名ip */
  Ips?: string[];
  /** 发现时间 */
  FindTime?: string;
  /** 实例id */
  InstanceId?: string;
  /** 域名id */
  DomainId?: string;
  /** waf类型 */
  Edition?: string;
  /** 是否接入waf */
  IsWafDomain?: number;
}

/** 业务安全资源信息 */
declare interface FraudPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
}

/** 当前开启的、匹配范围为全局、优先级最高的场景信息 */
declare interface GlobalSceneInfo {
  /** 场景ID */
  SceneId?: string;
  /** 场景名称 */
  SceneName?: string;
  /** 场景优先级 */
  Priority?: number;
  /** 场景更新时间 */
  UpdateTime?: number;
}

/** 计费下单接口出入参Goods */
declare interface GoodNews {
  /** 商品数量 */
  GoodsNum: number;
  /** 商品明细 */
  GoodsDetail: GoodsDetailNew;
  /** 订单类型ID，用来唯一标识一个业务的一种场景（总共三种场景：新购、配置变更、续费）高级版: 102375(新购),102376(续费),102377(变配)企业版 : 102378(新购),102379(续费),102380(变配)旗舰版 : 102369(新购),102370(续费),102371(变配)域名包 : 102372(新购),102373(续费),102374(变配)业务扩展包 : 101040(新购),101041(续费),101042(变配)高级版-CLB: 新购 101198 续费 101199 变配 101200企业版-CLB 101204(新购),101205(续费),101206(变配)旗舰版-CLB : 101201(新购),101202(续费),101203(变配)域名包-CLB: 101207(新购),101208(续费),101209(变配)业务扩展包-CLB: 101210(新购),101211(续费),101212(变配) */
  GoodsCategoryId?: number;
  /** 购买waf实例区域ID1 表示购买大陆资源;9表示购买非中国大陆资源 */
  RegionId?: number;
}

/** 计费下单接口出入参Goods */
declare interface Goods {
  /** 付费类型，1:预付费，0:后付费 */
  PayMode: number;
  /** 商品数量 */
  GoodsNum: number;
  /** 商品明细 */
  GoodsDetail: GoodsDetail;
  /** 默认为0 */
  ProjectId: number;
  /** 计费类目ID，对应cid */
  GoodsCategoryId?: number;
  /** 平台类型，默认1 */
  Platform?: number;
  /** 购买waf实例区域ID */
  RegionId?: number;
}

/** 产品明细 */
declare interface GoodsDetail {
  /** 时间间隔 */
  TimeSpan: number;
  /** 单位，支持m、y、d */
  TimeUnit: string;
  /** 产品码 */
  ProductCode: string;
  /** 二级产品码 */
  SubProductCode: string;
  /** 计费策略id */
  Pid: number;
  /** waf产品码 */
  ProductInfo?: ProductInfo[];
  /** waf实例名 */
  InstanceName?: string;
  /** QPS数量 */
  ElasticQps?: number;
  /** 弹性账单 */
  FlexBill?: number;
  /** 1:自动续费，0:不自动续费 */
  AutoRenewFlag?: number;
  /** waf购买的实际地域信息 */
  RealRegion?: number;
  /** Waf实例对应的二级产品码 */
  Type?: string;
  /** 计费细项标签数组 */
  LabelTypes?: string[];
  /** 计费细项标签数量，一般和SvLabelType一一对应 */
  LabelCounts?: number[];
  /** 变配使用，实例到期时间 */
  CurDeadline?: string;
  /** 对存在的实例购买bot 或api 安全 */
  InstanceId?: string;
}

/** 产品明细 */
declare interface GoodsDetailNew {
  /** 时间间隔 */
  TimeSpan?: number;
  /** 单位，支持购买d、m、y 即（日、月、年） */
  TimeUnit?: string;
  /** 子产品标签,。新购，续费必传，变配时放在oldConfig newConfig里面Saas 高级版 ：sp_wsm_waf_premiumSaas企业版 ：sp_wsm_waf_enterpriseSaas旗舰版 ：sp_wsm_waf_ultimateSaas 业务扩展包：sp_wsm_waf_qpsepSaas 域名扩展包：sp_wsm_waf_domain高级版-CLB:sp_wsm_waf_premium_clb企业版-CLB : sp_wsm_waf_enterprise_clb旗舰版-CLB:sp_wsm_waf_ultimate_clb 业务扩展包-CLB：sp_wsm_waf_qpsep_clb域名扩展包-CLB：sp_wsm_waf_domain_clb */
  SubProductCode?: string;
  /** 业务产品申请的pid（对应一个定价公式），通过pid计费查询到定价模型高级版 ：1000827企业版 ：1000830旗舰版 ：1000832域名包 : 1000834业务扩展包 : 1000481高级版-CLB:1001150企业版-CLB : 1001152旗舰版-CLB:1001154域名包-CLB: 1001156业务扩展包-CLB : 1001160 */
  Pid?: number;
  /** waf实例名 */
  InstanceName?: string;
  /** 1:自动续费，0:不自动续费 */
  AutoRenewFlag?: number;
  /** waf购买的实际地域信息 */
  RealRegion?: number;
  /** 计费细项标签数组Saas 高级版 sv_wsm_waf_package_premium Saas 企业版 sv_wsm_waf_package_enterpriseSaas 旗舰版 sv_wsm_waf_package_ultimate Saas 非中国大陆高级版 sv_wsm_waf_package_premium_intlSaas 非中国大陆企业版 sv_wsm_waf_package_enterprise_intlSaas 非中国大陆旗舰版 sv_wsm_waf_package_ultimate _intlSaas 业务扩展包 sv_wsm_waf_qps_epSaas 域名扩展包 sv_wsm_waf_domain高级版CLB sv_wsm_waf_package_premium_clb企业版CLB sv_wsm_waf_package_enterprise_clb旗舰版CLB sv_wsm_waf_package_ultimate_clb非中国大陆高级版 CLB sv_wsm_waf_package_premium_clb_intl非中国大陆企业版CLB sv_wsm_waf_package_premium_clb_intl非中国大陆旗舰版CLB sv_wsm_waf_package_ultimate_clb _intl业务扩展包CLB sv_wsm_waf_qps_ep_clb域名扩展包CLB sv_wsm_waf_domain_clb */
  LabelTypes?: string[];
  /** 计费细项标签数量，一般和SvLabelType一一对应 */
  LabelCounts?: number[];
  /** 变配使用，实例到期时间 */
  CurDeadline?: string;
  /** 对存在的实例购买bot 或api 安全 */
  InstanceId?: string;
  /** 资源id */
  ResourceId?: string;
  /** 模式clb-waf或者saas-waf */
  MicroVersion?: string;
}

/** 直方图详细信息 */
declare interface HistogramInfo {
  /** 统计周期内的日志条数 */
  Count?: number;
  /** 按 period 取整后的 unix timestamp： 单位毫秒 */
  BTime?: number;
}

/** CLB-WAF删除域名参数 */
declare interface HostDel {
  /** 域名 */
  Domain: string;
  /** 域名ID，使用DescribeDomains接口可以查询获取 */
  DomainId: string;
  /** 实例类型 */
  InstanceID?: string;
}

/** 负载均衡型WAF域名信息 */
declare interface HostRecord {
  /** 域名 */
  Domain: string;
  /** 域名唯一ID */
  DomainId: string;
  /** 主域名，入参时为空 */
  MainDomain: string;
  /** 规则引擎防护模式。0：观察模式1：拦截模式 */
  Mode: number;
  /** waf和负载均衡器的绑定关系。0：未绑定1：已绑定 */
  Status: number;
  /** clbwaf域名监听器状态。0：操作成功4：正在绑定LB6：正在解绑LB 7：解绑LB失败 8：绑定LB失败 10：内部错误 */
  State: number;
  /** 规则引擎和AI引擎防护模式联合状态。1:初始状态,规则引擎拦截&&AI引擎未操作开关状态10：规则引擎观察&&AI引擎关闭模式 11：规则引擎观察&&AI引擎观察模式 12：规则引擎观察&&AI引擎拦截模式 20：规则引擎拦截&&AI引擎关闭模式 21：规则引擎拦截&&AI引擎观察模式 22：规则引擎拦截&&AI引擎拦截模式 */
  Engine: number;
  /** waf前是否部署有七层代理服务。 0：没有部署代理服务 1：有部署代理服务，waf将使用XFF获取客户端IP 2：有部署代理服务，waf将使用remote_addr获取客户端IP 3：有部署代理服务，waf将使用ip_headers中的自定义header获取客户端IP */
  IsCdn: number;
  /** 绑定的负载均衡器信息列表 */
  LoadBalancerSet: LoadBalancer[];
  /** 域名绑定的LB的地域，以逗号分割多个地域与 ApRegion 表达同一含义、格式不同。本字段为地域缩写，多个地域以英文逗号拼接；入参与 ApRegion 同时传入时以 ApRegion 为准 */
  Region: string;
  /** 域名所属实例类型。负载均衡型WAF为"clb-waf" */
  Edition: string;
  /** 负载均衡型WAF域名的流量模式。1：清洗模式0：镜像模式 */
  FlowMode: number;
  /** 是否开启访问日志。1：开启0：关闭 */
  ClsStatus: number;
  /** 域名绑定的负载均衡所在地域，腾讯云标准地域格式参数格式：形如 ap-guangzhou与 Region 表达同一含义、格式不同：Region 为地域缩写且多个地域以英文逗号拼接，本字段为标准地域名数组入参可选；与 Region 同时传入时以本字段为准；取值不在枚举范围内时返回 UnsupportedRegion出参在可识别时填充，无法识别的地域不返回对应元素枚举值：ap-guangzhou：广州ap-shanghai：上海ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-hongkong：中国香港ap-nanjing：南京ap-tianjin：天津ap-shenzhen：深圳ap-qingyuan：清远ap-guangzhou-open：广州Openap-shenzhen-fsi：深圳金融ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-hangzhou-ec：杭州ap-fuzhou-ec：福州ap-jinan-ec：济南ap-wuhan-ec：武汉ap-changsha-ec：长沙ap-hefei-ec：合肥ap-shenyang-ec：沈阳ap-xian-ec：西安ap-xibei-ec：西北ap-shijiazhuang-ec：石家庄ap-zhengzhou-ec：郑州ap-qingyuan-xinan：清远信安ap-shanghai-adc：上海ADCap-shanghai-wxp-ops：上海无线城市运营ap-singapore：新加坡ap-seoul：首尔ap-tokyo：东京ap-osaka：大阪ap-mumbai：孟买ap-bangkok：曼谷ap-jakarta：雅加达ap-taipei：台北ap-johorbahru：柔佛巴鲁eu-frankfurt：法兰克福eu-moscow：莫斯科na-ashburn：弗吉尼亚na-siliconvalley：硅谷na-toronto：多伦多sa-saopaulo：圣保罗me-saudi-arabia：沙特阿拉伯 */
  ApRegion?: string[];
  /** 防护等级，可选值100,200,300 */
  Level?: number;
  /** 域名需要下发到的cdc集群列表。仅CDC场景下填充 */
  CdcClusters?: string[];
  /** 应用型负载均衡类型，默认clb。 clb：七层负载均衡器类型 apisix：apisix网关型tsegw：云原生API网关scf：云函数 */
  AlbType?: string;
  /** IsCdn=3时，需要填此参数，表示自定义header */
  IpHeaders?: string[];
  /** 规则引擎类型。1: menshen2: tiga */
  EngineType?: number;
  /** 云类型。public:公有云private:私有云hybrid:混合云 */
  CloudType?: string;
  /** 域名备注信息 */
  Note?: string;
}

/** 设置WAF状态的结构体 */
declare interface HostStatus {
  /** 域名 */
  Domain: string;
  /** 域名ID */
  DomainId: string;
  /** WAF的开关，1：开，0：关 */
  Status: number;
  /** 实例ID */
  InstanceID?: string;
}

/** 混合云节点资源信息 */
declare interface HybridPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 可接入弹性节点数。仅 Edition 为 clb-waf 的实例有混合云接入节点；弹性关闭或不满足版本、已购混合云节点条件时为 0；满足时为 1 + floor(弹性计费 QPS 上限 / 5000)，不含已购买节点数 */
  ElasticNodeNum?: number;
}

/** llm要检测的图片的检测结果 */
declare interface ImageResult {
  /** 命中类别标识 */
  Category?: string;
  /** 类别的名称 */
  CategoryName?: string;
}

/** 修改/新增自定义规则的入参，查询自定义规则列表时的出参 */
declare interface InOutputBotUCBRule {
  /** 域名 */
  Domain: string;
  /** 规则名称 */
  Name: string;
  /** UCB的具体规则项 */
  Rule: InOutputUCBRuleEntry[];
  /** 处置动作 */
  Action: string;
  /** 规则开关 */
  OnOff: string;
  /** 规则类型 */
  RuleType: number;
  /** 规则优先级 */
  Prior: number;
  /** 修改时间戳 */
  Timestamp: number;
  /** 标签 */
  Label: string;
  /** 入参ID */
  Id?: string;
  /** 场景ID */
  SceneId?: string;
  /** 生效时间 */
  ValidTime?: number;
  /** 传入的appid */
  Appid?: number;
  /** 额外参数 */
  AdditionArg?: string;
  /** 规则描述 */
  Desc?: string;
  /** 规则ID */
  RuleId?: string;
  /** true-系统预设规则 false-自定义规则 */
  PreDefine?: boolean;
  /** 定时任务类型 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 生效截止时间 */
  ExpireTime?: number;
  /** 生效-1,失效-0 */
  ValidStatus?: number;
  /** 自定义拦截页面ID */
  BlockPageId?: number;
  /** 当Action=intercept时，此字段必填 */
  ActionList?: UCBActionProportion[];
  /** 惩罚时间 */
  DelayTime?: number;
  /** 是否为批量规则：0表示场景规则，1表示批量规则 */
  Batch?: number;
  /** 24小时内命中数 */
  HitCount?: number;
}

/** 自定义规则UCB的Rule生效条件 */
declare interface InOutputUCBRuleEntry {
  /** 键 */
  Key?: string;
  /** 操作符 */
  Op?: string;
  /** 值 */
  Value?: UCBEntryValue;
  /** 可选的补充操作符 */
  OpOp?: string;
  /** 可选的补充参数 */
  OpArg?: string[];
  /** 可选的补充值 */
  OpValue?: number;
  /** Header参数值时使用 */
  Name?: string;
  /** 区域选择 */
  Areas?: Area[];
  /** 语言环境 */
  Lang?: string;
  /** 参数匹配 */
  ParamCompareList?: ParamCompareList[];
}

/** 实例对象的简略结构，只包含实例ID和实例名 */
declare interface InstanceBriefInfo {
  /** 实例ID */
  ID?: string;
  /** 实例名 */
  Name?: string;
}

/** 一个实例的详细信息 */
declare interface InstanceInfo {
  /** 实例唯一ID */
  InstanceId: string;
  /** 实例名称 */
  InstanceName: string;
  /** 实例对应资源ID，计费使用 */
  ResourceIds: string;
  /** 实例所属地域 */
  Region: string;
  /** 付费模式，0表示后付费（按量计费），1表示预付费（包年包月） */
  PayMode: number;
  /** 自动续费标识。0：关闭1：开启 */
  RenewFlag: number;
  /** 弹性计费开关。0：关闭1：开启 */
  Mode: number;
  /** 实例套餐版本。101：小微版102：超轻版2：高级版3：企业版4：旗舰版6：独享版 */
  Level: number;
  /** 实例过期时间 */
  ValidTime: string;
  /** 实例开始时间 */
  BeginTime: string;
  /** 已配置域名个数 */
  DomainCount: number;
  /** 域名数量上限 */
  SubDomainLimit: number;
  /** 已配置主域名个数 */
  MainDomainCount: number;
  /** 主域名数量上限 */
  MainDomainLimit: number;
  /** 实例30天内QPS峰值 */
  MaxQPS: number;
  /** qps扩展包信息 */
  QPS: QPSPackageNew;
  /** 域名扩展包信息 */
  DomainPkg: DomainPackageNew;
  /** 用户appid */
  AppId: number;
  /** 实例接入类型枚举值：sparta-waf：SaaS型WAF实例clb-waf：负载均衡型WAF实例cdn-waf：CDN上的Web防护实例cdc-clb-waf：CDC环境下负载均衡型WAF实例llm-sdk-waf：大模型SDK WAF实例 */
  Edition: string;
  /** 业务安全包 */
  FraudPkg?: FraudPkg;
  /** Bot资源包 */
  BotPkg?: BotPkg;
  /** bot的qps详情 */
  BotQPS?: BotQPS;
  /** qps弹性计费上限 */
  ElasticBilling?: number;
  /** 攻击日志投递开关 */
  AttackLogPost?: number;
  /** 带宽峰值，单位为B/s(字节每秒) */
  MaxBandwidth?: number;
  /** api安全是否购买 */
  APISecurity?: number;
  /** 购买的qps规格 */
  QpsStandard?: number;
  /** 购买的带宽规格上限，单位：Mbps */
  BandwidthStandard?: number;
  /** 实例状态，0表示正常，1表示正常使用，2表示隔离期，3表示已销毁 */
  Status?: number;
  /** 实例沙箱qps值 */
  SandboxQps?: number;
  /** 是否api 安全试用 */
  IsAPISecurityTrial?: number;
  /** 重保包 */
  MajorEventsPkg?: MajorEventsPkg;
  /** 混合云子节点包 */
  HybridPkg?: HybridPkg;
  /** API安全资源包 */
  ApiPkg?: ApiPkg;
  /** 小程序安全防护包 */
  MiniPkg?: MiniPkg;
  /** 小程序qps规格 */
  MiniQpsStandard?: number;
  /** 小程序qps峰值 */
  MiniMaxQPS?: number;
  /** 最近一次超量时间 */
  LastQpsExceedTime?: string;
  /** 小程序安全接入ID数量扩张包 */
  MiniExtendPkg?: MiniExtendPkg;
  /** 计费项 */
  BillingItem?: string;
  /** 实例延期释放标识，0表示不延期，1表示延期释放 */
  FreeDelayFlag?: number;
  /** 最近3天最大qps */
  Last3MaxQPS?: number;
  /** 最近3天最大带宽 */
  Last3MaxBandwidth?: number;
  /** 过去7天小程序流量最大带宽，单位Byte/s，仅开启小程序安全时有值。转换为Mbps请使用 *8/1000/1000（十进制），不要使用MaxBandwidth所用的*8/1024/1024（二进制），否则会有约4.63%的偏差 */
  Last7MaxMiniBandwidth?: number;
  /** 小程序带宽上限，单位Mbps，仅开启小程序安全时有值 */
  MiniBandwidthStandard?: number;
  /** 重保增强包 */
  MajorEventsProPkg?: MajorEventsProPkg;
  /** 1是基础2025版本；0不是 */
  BasicFlag?: number;
  /** 实例的网络配置 */
  NetworkConfig?: NetworkConfig;
  /** RCE设备安全信息包 */
  RCEPkg?: RCEPkg;
  /** RCE QPS扩展包 */
  RCEExtendPkg?: RCEExtendPkg;
  /** 超量策略。0：超量沙箱1：超量限流 */
  ExceedPolicy?: number;
  /** 大模型安全信息包 */
  LLMPkg?: LLMPkg;
  /** 弹性资源Id */
  ElasticResourceId?: string;
  /** 预付费大模型安全信息包 */
  LLMMonPkg?: LLMMonPkg;
  /** 地域id */
  RegionId?: number;
  /** BOT安全护航信息 */
  BotSecurityPkg?: BotSecurityPkg;
  /** BOT安全监测资源信息 */
  BotMonitorPkg?: BotMonitorPkg;
  /** 独享ip资源信息 */
  DedicatedIPPkg?: DedicatedIPPkg;
  /** 已经配置独享ip的数量 */
  DedicatedIPCount?: number;
  /** 标签结构体 */
  TagInfos?: TagInfo[];
}

/** 大模型意图检测的请求内容 */
declare interface IntentContent {
  /** agent的轨迹内容，参考用例 */
  AgentTrace?: string;
}

/** 大模型安全意图检测响应数据 */
declare interface IntentDetectResult {
  /** 是否恶意意图枚举值：1： 恶意0： 正常 */
  IsUnSafe?: number;
  /** 检出分类 */
  Category?: string;
}

/** 数据封装 */
declare interface IpAccessControlData {
  /** ip黑白名单 */
  Res?: IpAccessControlItem[];
  /** 计数 */
  TotalCount?: number;
}

/** ip黑白名单 */
declare interface IpAccessControlItem {
  /** mongo表自增Id */
  Id?: string;
  /** 动作 */
  ActionType?: number;
  /** ip */
  Ip?: string;
  /** 备注 */
  Note?: string;
  /** 来源 */
  Source?: string;
  /** 更新时间戳 */
  TsVersion?: number;
  /** 有效截止时间戳 */
  ValidTs?: number;
  /** 生效状态 */
  ValidStatus?: number;
  /** 黑白名单规则ID */
  RuleId?: number;
  /** IP列表 */
  IpList?: string[];
  /** 规则创建时间 */
  CreateTime?: number;
  /** 定时任务类型 */
  JobType?: string;
  /** 周期任务类型 */
  CronType?: string;
  /** 定时任务配置详情 */
  JobDateTime?: JobDateTime;
}

/** IP黑白名单参数结构体，主要用于IP黑白名单的导入。 */
declare interface IpAccessControlParam {
  /** IP列表 */
  IpList: string[];
  /** valid_ts为有效日期，值为秒级时间戳（（如1680570420代表2023-04-04 09:07:00）） */
  ValidTs: number;
  /** 42为黑名单，40为白名单 */
  ActionType: number;
  /** 备注 */
  Note?: string;
  /** 任务类型（TimedJob/CronJob） */
  JobType?: string;
  /** 任务时间配置 */
  JobDateTime?: JobDateTime;
  /** 生效状态 */
  ValidStatus?: number;
}

/** ip封堵状态数据 */
declare interface IpHitItem {
  /** 动作 */
  Action?: number;
  /** 类别 */
  Category?: string;
  /** ip */
  Ip?: string;
  /** 规则名称 */
  Name?: string;
  /** 时间戳 */
  TsVersion?: number;
  /** 有效截止时间戳 */
  ValidTs?: number;
}

/** 封装参数 */
declare interface IpHitItemsData {
  /** 数组封装 */
  Res?: IpHitItem[];
  /** 总数目 */
  TotalCount?: number;
}

/** 当用户选择JWS/JWE会话管理方式的时候，上传的配置信息以及校验规则 */
declare interface JWTConfig {
  /** 密钥信息 */
  SecretInfo?: SecretInfo;
  /** Payload校验规则集合 */
  PayloadRule?: TokenRuleEntry[];
}

/** 规则执行的时间结构体 */
declare interface JobDateTime {
  /** 定时执行的时间参数 */
  Timed?: TimedJob[];
  /** 周期执行的时间参数 */
  Cron?: CronJob[];
  /** 时区 */
  TimeTZone?: string;
}

/** Key-Value的形式，Value为Int */
declare interface KVInt {
  /** Key */
  Key?: string;
  /** Value */
  Value?: number;
}

/** 大模型安全检测敏感词库命中信息结构体 */
declare interface KeyWordInfo {
  /** 命中的词库id */
  Id?: string;
  /** 命中的词库名称 */
  Name?: string;
}

/** 大模型安全按小时账单分项费用 */
declare interface LLMBillItemFee {
  /** 提示词攻击防护费用（元） */
  PromptAttackFee?: string;
  /** 内容合规检测（文本）费用（元） */
  ContentTextFee?: string;
  /** 内容合规检测（图片）费用（元） */
  ContentImageFee?: string;
  /** 敏感数据检测费用（元） */
  SensitiveDataFee?: string;
}

/** 大模型安全检测综合结果 */
declare interface LLMDetectResult {
  /** 仅输出侧：涉敏信息 */
  SensitiveResult?: LLMSensitiveValueLevel[];
  /** 输入输出均检测：关键词库命中信息 */
  KeyWordsResult?: KeyWordInfo[];
  /** 输入输出均检测：数据分类分级结果 */
  DataCategoryResult?: string[];
  /** 仅输入侧检出：prompt检测的结果 */
  PromptInjectionResult?: PromptDetectResult;
  /** 命中的规则ID */
  RuleId?: string;
  /** 命中的规则名称 */
  RuleName?: string;
  /** 规则动作 */
  Action?: string;
  /** 攻击payload */
  Payload?: string;
  /** 脱敏后的内容。Action为mask时返回；如果未生成脱敏证据，则返回原文。 */
  Desensitization?: string;
  /** 图片检测结果 */
  ImageResult?: ImageResult[];
  /** 要代答的消息id，此消息id用于作为GenerateLLMSecAnswer接口的入参 */
  MsgID?: string;
  /** toolcall的检测结果 */
  ToolCallResult?: ToolCallResult;
  /** 意图检测结果 */
  IntentDetectResult?: IntentDetectResult;
  /** 恶意URL检测结果 */
  UrlDetectResult?: UrlDetectResult;
}

/** 大模型安全按小时账单明细行 */
declare interface LLMHourBillDetailItem {
  /** 小时区间，如00:00-01:00 */
  TimeRange?: string;
  /** 提示词攻击防护计量值（token） */
  PromptAttackUsage?: number;
  /** 内容合规检测（文本）计量值（token） */
  ContentTextUsage?: number;
  /** 内容合规检测（图片）计量值（张） */
  ContentImageUsage?: number;
  /** 敏感数据检测计量值（token） */
  SensitiveDataUsage?: number;
  /** 该小时提示词攻击防护费用（元） */
  PromptAttackFee?: string;
  /** 该小时内容合规检测（文本）费用（元） */
  ContentTextFee?: string;
  /** 该小时内容合规检测（图片）费用（元） */
  ContentImageFee?: string;
  /** 该小时敏感数据检测费用（元） */
  SensitiveDataFee?: string;
  /** 该小时账单总额（元，净费用） */
  TotalFee?: string;
}

/** 大模型安全按小时账单趋势数据点 */
declare interface LLMHourBillTrendItem {
  /** 小时，取值00到23 */
  Hour?: string;
  /** 该小时账单总额（元，净费用） */
  Fee?: string;
}

/** 近7天图片送检趋势的单日数据点 */
declare interface LLMImageTrendItem {
  /** YYYYMMDD 格式日期 */
  DayTime?: string;
  /** 当日图片送检量（单位：张） */
  ImageUsage?: number;
}

/** LLM waf 自定义词库实体 */
declare interface LLMKeywordLibrary {
  /** 词库名 */
  Name: string;
  /** 词库描述 */
  Description: string;
  /** 词库类型，custom 或 builtin */
  Type: string;
  /** 关键词列表 */
  Keywords: string[];
  /** 词库规则 id */
  RuleId?: string;
  /** 被引用的规则 id 列表 */
  ReferencedRules?: string[];
  /** 更新时间 */
  UpdateTime?: number;
  /** 词库类别：black-黑库(默认)，white-白库；空值按黑库处理 */
  Category?: string;
}

/** 有效预付费大模型安全包信息 */
declare interface LLMMonPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 计费项 */
  InquireKey?: string;
  /** 预付费大模型安全续费标识0 手动续费；1自动续费；2 到期不续 */
  RenewFlag?: number;
  /** 大模型安全Token使用量 */
  UseToken?: number;
  /** 实例id */
  InstanceId?: string;
}

/** 大模型Rule生效条件 */
declare interface LLMOptionsItem {
  /** 键 */
  Key?: string;
  /** 操作符 */
  Op?: string;
  /** 值 */
  Value?: string[];
  /** Header参数值时使用 */
  Name?: string;
  /** 区域选择 */
  Areas?: Area[];
}

/** 大模型安全「后付费」资源信息（数据源：tb_waf_llm_resource），与 DescribeInstances 的 InstanceDetail.LLMPkg 保持一致 */
declare interface LLMPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 计费项标签，如 sv_wsm_waf_llm_prompt_attack */
  InquireKey?: string;
}

/** LLMRisks */
declare interface LLMRisks {
  /** 分数 */
  Risks?: ClawRiskItem[];
}

/** sdk接入配置 */
declare interface LLMSdkAccessItem {
  /** 服务id */
  Domain?: string;
  /** 服务名称 */
  Name?: string;
  /** 备注 */
  Remark?: string;
  /** SDK接入来源，可不填 */
  SdkSource?: string;
  /** 总开关 */
  MainStatus?: boolean;
  /** 限速开关 */
  LimitRuleStatus?: boolean;
  /** 内容安全开关 */
  ContentRuleStatus?: boolean;
  /** 创建时间 */
  CreateTime?: number;
  /** 修改时间 */
  UpdateTime?: number;
  /** 限流规则数量 */
  LimitRuleCount?: number;
  /** 内容安全规则数量 */
  ContentRuleCount?: number;
  /** toolcall防护开关 */
  ToolCallStatus?: boolean;
  /** llm推理防护开关 */
  LLMProtectStatus?: boolean;
  /** 内容合规检测开关 */
  ContentComplianceStatus?: boolean;
  /** dlp防护开关 */
  DLPStatus?: boolean;
  /** skills防护开关 */
  SkillsStatus?: boolean;
  /** 意图识别检测开关 */
  IntentStatus?: boolean;
  /** 恶意URL检测开关 */
  UrlDetectStatus?: boolean;
  /** 生效规则数量 */
  EffectiveRules?: number;
}

/** 涉敏信息结果结构体 */
declare interface LLMSensitiveValueLevel {
  /** 敏感数据标签，如政治、色情 */
  Label?: string;
  /** 敏感数据等级，250,300，400分别代表超严格、严格、标准等级 */
  Level?: number;
}

/** 近7天token总量趋势的单日数据点 */
declare interface LLMTokenTrendItem {
  /** YYYYMMDD 格式日期 */
  DayTime?: string;
  /** 当日token总用量 */
  TokenUsage?: number;
}

/** LLM实例当天4个计费模块的token消耗量及近7天趋势（均为实例维度） */
declare interface LLMTokenUsage {
  /** 今日提示词攻击防护 token 消耗量 */
  PromptUsage?: number;
  /** 今日内容安全文本检测 token 消耗量 */
  ContentTextUsage?: number;
  /** 今日敏感数据检测 token 消耗量 */
  SensitiveDataUsage?: number;
  /** 今日图片送检量（单位：张） */
  ContentImageUsage?: number;
  /** 该实例近7天token总量趋势（按天，缺失日期补0） */
  TokenTrend?: LLMTokenTrendItem[];
  /** 该实例近7天图片送检趋势（按天，缺失日期补0） */
  ImageTrend?: LLMImageTrendItem[];
}

/** 限流Header数据结构 */
declare interface LimitHeader {
  /** key */
  Key?: string | null;
  /** value */
  Value?: string | null;
  /** 匹配方式，支持EXACT(等于), REGEX（正则） , IN（属于） , NOT_IN（不属于）, CONTAINS（包含）, NOT_CONTAINS（不包含） */
  Type?: string | null;
}

/** 限流Header参数名 */
declare interface LimitHeaderName {
  /** 参数名 */
  ParamsName?: string | null;
  /** 操作符号,支持REGEX(正则),IN(属于),NOT_IN(不属于), EACH(每个参数值) */
  Type?: string | null;
}

/** 限流方法数据结构 */
declare interface LimitMethod {
  /** 需要限流的请求方式 */
  Method?: string | null;
  /** 匹配方式，支持EXACT(等于), REGEX（正则） , IN（属于） , NOT_IN（不属于）, CONTAINS（包含）, NOT_CONTAINS（不包含） */
  Type?: string | null;
}

/** 限流Path */
declare interface LimitPath {
  /** 限流路径 */
  Path?: string | null;
  /** 匹配方式 */
  Type?: string | null;
}

/** 自研版限流规则数据结构 */
declare interface LimitRuleV2 {
  /** 规则ID */
  LimitRuleID?: number;
  /** 规则名 */
  Name?: string;
  /** 优先级 */
  Priority?: number;
  /** 规则开关，0表示关闭，1表示开启 */
  Status?: number;
  /** 时间戳 */
  TsVersion?: number;
  /** 限流对象，API或Domain */
  LimitObject?: string;
  /** 限流方法名 */
  LimitMethod?: LimitMethod | null;
  /** 路径 */
  LimitPaths?: LimitPath | null;
  /** Header参数 */
  LimitHeaders?: LimitHeader[] | null;
  /** 限流窗口 */
  LimitWindow?: LimitWindow;
  /** 限流策略，0:观察,1:拦截，2:人机 */
  LimitStrategy?: number;
  /** Header参数名 */
  LimitHeaderName?: LimitHeaderName | null;
  /** Get参数名 */
  GetParamsName?: MatchOption | null;
  /** Get参数值 */
  GetParamsValue?: MatchOption | null;
  /** Post参数名 */
  PostParamsName?: MatchOption | null;
  /** Post参数值 */
  PostParamsValue?: MatchOption | null;
  /** Ip属地 */
  IpLocation?: MatchOption | null;
  /** 重定向信息，当LimitStrategy为2时，此字段不为空 */
  RedirectInfo?: RedirectInfo | null;
  /** 拦截页面，0表示429，否则为BlockPageID */
  BlockPage?: number;
  /** 限流对象来源，0：手动填写，1：API资产 */
  ObjectSrc?: number;
  /** 是否共享配额，只有当对象为URL时有效，false表示URL独享配额，true表示所有URL共享配额 */
  QuotaShare?: boolean;
  /** 路径选项,可配置每个路径的请求方法 */
  PathsOption?: PathItem[] | null;
  /** 574新增需求，限流执行顺序，0：默认情况，限流优先，1：安全防护优先 */
  Order?: number;
  /** 统一匹配条件列表，复用ACL自定义策略结构，条件数量上限10条 */
  MatchConditions?: Strategy[];
  /** 条件间逻辑：and(默认)/or */
  ConditionLogic?: string;
}

/** 限流窗口大小 */
declare interface LimitWindow {
  /** 每秒允许通过的最大请求数 */
  Second?: number | null;
  /** 每分钟允许通过的最大请求数 */
  Minute?: number | null;
  /** 每小时允许通过的最大请求数 */
  Hour?: number | null;
  /** 是否共享配额，只有当对象为URL时有效，false表示URL独享配额，true表示所有URL共享配额 */
  QuotaShare?: boolean | null;
}

/** 负载均衡的监听器 */
declare interface LoadBalancer {
  /** 负载均衡LD的ID */
  LoadBalancerId: string;
  /** 负载均衡LD的名称 */
  LoadBalancerName: string;
  /** 负载均衡监听器的ID */
  ListenerId: string;
  /** 负载均衡监听器的名称 */
  ListenerName: string;
  /** 负载均衡实例的端口 */
  Vport: number;
  /** 负载均衡LD的地域与 ApRegion 表达同一含义、格式不同。本字段为地域缩写；入参与 ApRegion 同时传入时以 ApRegion 为准 */
  Region: string;
  /** 监听器协议，http、https */
  Protocol: string;
  /** 负载均衡监听器所在的zone */
  Zone: string;
  /** 负载均衡实例所在地域，腾讯云标准地域格式参数格式：形如 ap-guangzhou与 Region 表达同一含义、格式不同。监听器恒为单地域，数组长度恒为 0 或 1入参可选；与 Region 同时传入时以本字段为准；取值不在枚举范围内时返回 UnsupportedRegion出参在可识别时填充，无法识别时为空数组枚举值：ap-guangzhou：广州ap-shanghai：上海ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-hongkong：中国香港ap-nanjing：南京ap-tianjin：天津ap-shenzhen：深圳ap-qingyuan：清远ap-guangzhou-open：广州Openap-shenzhen-fsi：深圳金融ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-hangzhou-ec：杭州ap-fuzhou-ec：福州ap-jinan-ec：济南ap-wuhan-ec：武汉ap-changsha-ec：长沙ap-hefei-ec：合肥ap-shenyang-ec：沈阳ap-xian-ec：西安ap-xibei-ec：西北ap-shijiazhuang-ec：石家庄ap-zhengzhou-ec：郑州ap-qingyuan-xinan：清远信安ap-shanghai-adc：上海ADCap-shanghai-wxp-ops：上海无线城市运营ap-singapore：新加坡ap-seoul：首尔ap-tokyo：东京ap-osaka：大阪ap-mumbai：孟买ap-bangkok：曼谷ap-jakarta：雅加达ap-taipei：台北ap-johorbahru：柔佛巴鲁eu-frankfurt：法兰克福eu-moscow：莫斯科na-ashburn：弗吉尼亚na-siliconvalley：硅谷na-toronto：多伦多sa-saopaulo：圣保罗me-saudi-arabia：沙特阿拉伯 */
  ApRegion?: string[];
  /** 负载均衡实例的IP。域名化CLB VIP可填空。 */
  Vip?: string;
  /** 负载均衡的VPCID，公网为-1，内网按实际填写 */
  NumericalVpcId?: number;
  /** 负载均衡的网络类型。OPEN： 公网 INTERNAL ：内网 */
  LoadBalancerType?: string;
  /** 负载均衡的域名 */
  LoadBalancerDomain?: string;
  /** 监听器所属成员id */
  MemberAppId?: number;
  /** 监听器所属成员的uin */
  MemberUin?: string;
}

/** 负载均衡器 */
declare interface LoadBalancerPackageNew {
  /** 监听id */
  ListenerId: string;
  /** 监听名 */
  ListenerName: string;
  /** 负载均衡id */
  LoadBalancerId: string;
  /** 负载均衡名 */
  LoadBalancerName: string;
  /** 协议 */
  Protocol: string;
  /** 地区 "多伦多": "ca", "广州": "gz", "成都": "cd", "福州": "fzec", "深圳": "szx", "印度": "in", "济南": "jnec", "重庆": "cq", "天津": "tsn", "欧洲东北": "ru", "南京": "nj", "美国硅谷": "usw", "泰国": "th", "广州Open": "gzopen", "深圳金融": "szjr", "法兰克福": "de", "日本": "jp", "弗吉尼亚": "use", "北京": "bj", "中国香港": "hk", "杭州": "hzec", "北京金融": "bjjr", "上海金融": "shjr", "台北": "tpe", "首尔": "kr", "上海": "sh", "新加坡": "sg", "清远": "qy", "雅加达": "jkt"与 ApRegion 表达同一含义、格式不同：本字段为地域缩写，ApRegion 为腾讯云标准 ap-xxx 格式 */
  Region: string;
  /** 接入IP */
  Vip: string;
  /** 接入端口 */
  Vport: number;
  /** 地域 */
  Zone: string;
  /** VPCID */
  NumericalVpcId: number;
  /** CLB类型 */
  LoadBalancerType: string;
  /** 负载均衡实例所在地域，腾讯云标准地域格式参数格式：形如 ap-guangzhou与 Region 表达同一含义、格式不同。监听器恒为单地域，数组长度恒为 0 或 1出参在可识别时填充，无法识别时为空数组枚举值：ap-guangzhou：广州ap-shanghai：上海ap-beijing：北京ap-chengdu：成都ap-chongqing：重庆ap-hongkong：中国香港ap-nanjing：南京ap-tianjin：天津ap-shenzhen：深圳ap-qingyuan：清远ap-guangzhou-open：广州Openap-shenzhen-fsi：深圳金融ap-beijing-fsi：北京金融ap-shanghai-fsi：上海金融ap-hangzhou-ec：杭州ap-fuzhou-ec：福州ap-jinan-ec：济南ap-wuhan-ec：武汉ap-changsha-ec：长沙ap-hefei-ec：合肥ap-shenyang-ec：沈阳ap-xian-ec：西安ap-xibei-ec：西北ap-shijiazhuang-ec：石家庄ap-zhengzhou-ec：郑州ap-qingyuan-xinan：清远信安ap-shanghai-adc：上海ADCap-shanghai-wxp-ops：上海无线城市运营ap-singapore：新加坡ap-seoul：首尔ap-tokyo：东京ap-osaka：大阪ap-mumbai：孟买ap-bangkok：曼谷ap-jakarta：雅加达ap-taipei：台北ap-johorbahru：柔佛巴鲁eu-frankfurt：法兰克福eu-moscow：莫斯科na-ashburn：弗吉尼亚na-siliconvalley：硅谷na-toronto：多伦多sa-saopaulo：圣保罗me-saudi-arabia：沙特阿拉伯 */
  ApRegion?: string[];
  /** 负载均衡器的域名 */
  LoadBalancerDomain?: string;
  /** 监听器所属appid */
  MemberAppId?: number;
  /** 监听器自身所属uin */
  MemberUin?: string;
  /** 监听器被接入的waf账号 */
  Appid?: number;
  /** 集团账号昵称 */
  MemberNickName?: string;
}

/** 攻击日志统计详情 */
declare interface LogHistogramInfo {
  /** 日志条数 */
  Count?: number;
  /** 时间戳 */
  TimeStamp?: number;
}

/** 日志结果信息 */
declare interface LogInfo {
  /** 日志时间，单位ms */
  Time?: number;
  /** 日志主题ID */
  TopicId?: string;
  /** 日志主题名称 */
  TopicName?: string;
  /** 日志来源IP */
  Source?: string;
  /** 日志文件名称 */
  FileName?: string;
  /** 日志上报请求包的ID */
  PkgId?: string;
  /** 请求包内日志的ID */
  PkgLogId?: string;
  /** 日志内容的Json序列化字符串 */
  LogJson?: string | null;
  /** 日志来源主机名称 */
  HostName?: string | null;
  /** 原始日志(仅在日志创建索引异常时有值) */
  RawLog?: string | null;
  /** 日志创建索引异常原因(仅在日志创建索引异常时有值) */
  IndexStatus?: string | null;
}

/** 日志中的KV对 */
declare interface LogItem {
  /** 日志Key */
  Key?: string;
  /** 日志Value */
  Value?: string;
}

/** LogItem的数组 */
declare interface LogItems {
  /** 分析结果返回的KV数据对 */
  Data?: LogItem[];
}

/** 重保防护资源信息 */
declare interface MajorEventsPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
  /** 护网包状态 */
  HWState?: number;
}

/** 重保防护资源信息 */
declare interface MajorEventsProPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
}

/** 限流规则中匹配条件 */
declare interface MatchOption {
  /** 匹配参数 */
  Params?: string | null;
  /** 逻辑符号 */
  Func?: string | null;
  /** 匹配内容 */
  Content?: string | null;
}

/** 小程序安全接入ID扩展资源信息 */
declare interface MiniExtendPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 购买数量 */
  Count?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
}

/** 小程序安全资源信息 */
declare interface MiniPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 购买数量 */
  Count?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
  /** 小程序网关类型 1新网关；0老网关 */
  GatewayType?: number;
}

/** 实例的网络配置 */
declare interface NetworkConfig {
  /** 高防EIP地址 */
  AntiDDosEip?: string;
  /** 高防EIP绑定状态。0：解绑1：绑定 */
  AntiDDosEipStatus?: number;
  /** WAF原生VIP绑定状态。0：解绑1：绑定 */
  VipStatus?: number;
}

/** 对象 */
declare interface Object {
  /** 对象id */
  ObjectId?: string;
  /** 成员appid */
  MemberAppId?: number;
  /** 成员uin */
  MemberUin?: string;
  /** 成员昵称 */
  MemberNickName?: string;
}

/** Owasp规则 */
declare interface OwaspRule {
  /** 规则ID */
  RuleId?: number;
  /** 规则描述 */
  Description?: string;
  /** 规则开关，0：关闭、1：开启、2：只观察 */
  Status?: number;
  /** 规则的防护等级，100：宽松、200：正常、300：严格、400：超严格 */
  Level?: number;
  /** 威胁等级，0：未知，100：低危，200：中危，300：高危，400：危急 */
  VulLevel?: number;
  /** CVE ID */
  CveID?: string;
  /** 规则所属的类型ID */
  TypeId?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  ModifyTime?: string;
  /** 是否被锁定 */
  Locked?: number;
  /** 修改原因0：无(兼容记录为空)1：业务自身特性误报避免2：规则误报上报3：核心业务规则灰度4：其它 */
  Reason?: number;
}

/** Owasp规则类型 */
declare interface OwaspRuleType {
  /** 类型ID */
  TypeId: number;
  /** 类型名称 */
  TypeName: string;
  /** 类型描述 */
  Description?: string;
  /** 类型分类 */
  Classification?: string;
  /** 规则类型的防护模式，0：观察、1：拦截 */
  Action?: number;
  /** 规则类型的防护等级，100：宽松、200：正常、300：严格、400：超严格 */
  Level?: number;
  /** 规则类型的开关状态，0：关闭、1：开启 */
  Status?: number;
  /** 规则类型下的所有规则总是 */
  TotalRule?: number;
  /** 规则类型下的启用的规则总数 */
  ActiveRule?: number;
}

/** 规则引擎白名单 */
declare interface OwaspWhiteRule {
  /** 白名单的规则ID */
  RuleId?: number;
  /** 规则名 */
  Name?: string;
  /** 加白的规则ID列表 */
  Ids?: number[];
  /** 白名单规则的状态，0：关闭、1：开启 */
  Status?: number;
  /** 加白的类型，0:按照特定规则ID加白、1:按照规则类型加白 */
  Type?: number;
  /** 规则匹配策略列表 */
  Strategies?: Strategy[];
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  UpdateTime?: string;
  /** 定时任务类型 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 周期任务粒度 */
  CronType?: string;
  /** 当前是否有效 */
  ValidStatus?: boolean;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

/** bot-自定义规则请求参数比对结构体 */
declare interface ParamCompareList {
  /** 请求参数比对的匹配参数 */
  Key?: string;
  /** 请求参数比对的匹配值 */
  Value?: string;
}

/** 指定限流path和对应的method */
declare interface PathItem {
  /** 请求路径 */
  Path?: string;
  /** 请求方法 */
  Method?: string;
}

/** PeakPoints数组项 */
declare interface PeakPointsItem {
  /** 秒级别时间戳 */
  Time?: number;
  /** QPS */
  Access?: number;
  /** 上行带宽峰值，单位B */
  Up?: number;
  /** 下行带宽峰值，单位B */
  Down?: number;
  /** Web攻击次数 */
  Attack?: number;
  /** CC攻击次数 */
  Cc?: number;
  /** Bot qps */
  BotAccess?: number;
  /** WAF返回给客户端状态码5xx次数 */
  StatusServerError?: number;
  /** WAF返回给客户端状态码4xx次数 */
  StatusClientError?: number;
  /** WAF返回给客户端状态码302次数 */
  StatusRedirect?: number;
  /** WAF返回给客户端状态码202次数 */
  StatusOk?: number;
  /** 源站返回给WAF状态码5xx次数 */
  UpstreamServerError?: number;
  /** 源站返回给WAF状态码4xx次数 */
  UpstreamClientError?: number;
  /** 源站返回给WAF状态码302次数 */
  UpstreamRedirect?: number;
  /** 黑名单次数 */
  BlackIP?: number;
  /** 防篡改次数 */
  Tamper?: number;
  /** 信息防泄露次数 */
  Leak?: number;
  /** 访问控制 */
  ACL?: number;
  /** 小程序 qps */
  WxAccess?: number;
  /** 小程序请求数 */
  WxCount?: number;
  /** 小程序上行带宽峰值，单位B */
  WxUp?: number;
  /** 小程序下行带宽峰值，单位B */
  WxDown?: number;
}

/** 饼图数据类型 */
declare interface PiechartItem {
  /** 类型 */
  Type?: string;
  /** 数量 */
  Count?: number;
}

/** 服务端口配置 */
declare interface PortInfo {
  /** Nginx的服务器id */
  NginxServerId: number;
  /** 监听端口配置 */
  Port: string;
  /** 与端口对应的协议 */
  Protocol: string;
  /** 回源端口 */
  UpstreamPort: string;
  /** 回源协议 */
  UpstreamProtocol: string;
}

/** 防护域名端口配置信息 */
declare interface PortItem {
  /** 监听端口配置 */
  Port: string;
  /** 与Port一一对应，表示端口对应的协议 */
  Protocol: string;
  /** 与Port一一对应, 表示回源端口 */
  UpstreamPort: string;
  /** 与Port一一对应, 表示回源协议 */
  UpstreamProtocol: string;
  /** Nginx的服务器ID,新增域名时填"0" */
  NginxServerId: string;
}

/** CKafka投递流 */
declare interface PostCKafkaFlowInfo {
  /** 投递流唯一ID */
  FlowId?: number;
  /** 1-访问日志 2-攻击日志 */
  LogType?: number;
  /** 状态 0-为关闭 1-为启用 */
  Status?: number;
  /** CKafka所在区域 */
  CKafkaRegion?: string;
  /** CKafka实例ID */
  CKafkaID?: string;
  /** ckafka地址信息 */
  Brokers?: string;
  /** ckafka版本号 */
  Version?: string;
  /** 主题名称 */
  Topic?: string;
  /** 压缩算法，支持gzip 和 lz4 */
  Compression?: string;
  /** 是否支持SASL,0-关闭，1-开启 */
  SASLEnable?: number;
  /** SASL用户名 */
  SASLUser?: string;
  /** SALS密码 */
  SASLPassword?: string;
  /** 描述信息 */
  Content?: string;
  /** 1-外网TGW，2-支撑环境，默认为支撑环境 */
  VipType?: number;
  /** 配置状态 */
  WriteConfig?: FieldWriteConfig;
}

/** CKafka投递流 */
declare interface PostCLSFlowInfo {
  /** 投递流唯一ID */
  FlowId?: number;
  /** 1-访问日志 2-攻击日志 */
  LogType?: number;
  /** 状态 0-为关闭 1-为启用 */
  Status?: number;
  /** CLS所在区域 */
  CLSRegion?: string;
  /** CLS日志集合名称 */
  LogsetName?: string;
  /** CLS日志集合ID */
  LogsetID?: string;
  /** CLS日志主题名称 */
  LogTopicName?: string;
  /** CLS日志集合ID */
  LogTopicID?: string;
  /** 写配置 */
  WriteConfig?: FieldWriteConfig;
}

/** waf产品 */
declare interface ProductInfo {
  /** 产品名称 */
  Name?: string;
  /** 版本 */
  Value?: string;
}

/** prompt注入检测结果结构体 */
declare interface PromptDetectResult {
  /** 检测结果 */
  Result?: string;
  /** 置信度 */
  Confidence?: number;
  /** 检出类别 */
  Category?: string[];
}

/** 防护对象组的域名详情 */
declare interface ProtectGroupDomainInfo {
  /** 防护对象组中绑定的域名 */
  Domain?: string;
  /** 防护对象组中绑定的域名对应所属的实例信息，一个域名可能存在多个实例中 */
  Instances?: InstanceBriefInfo[];
}

/** 防护对象组对象详情 */
declare interface ProtectGroupInfo {
  /** 防护对象组ID */
  ID?: number;
  /** 防护对象组名称 */
  Name?: string;
  /** 防护对象组备注 */
  Remark?: string;
  /** 防护对象组中绑定的域名详情 */
  Domains?: ProtectGroupDomainInfo[];
  /** 关联的批量规则数 */
  RuleNum?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 标签信息 */
  TagInfos?: TagInfo[];
  /** 是否绑定了模板 */
  BoundTemplate?: boolean | null;
}

/** clb-waf QPS套餐 New */
declare interface QPSPackageNew {
  /** 资源ID */
  ResourceIds: string;
  /** 过期时间 */
  ValidTime: string;
  /** 是否自动续费，1：自动续费，0：不自动续费 */
  RenewFlag: number;
  /** 套餐购买个数 */
  Count: number;
  /** 套餐购买地域，clb-waf暂时没有用到 */
  Region: string;
  /** 计费项 */
  BillingItem?: string;
}

/** 获取弹性qps的默认相关值 */
declare interface QpsData {
  /** 弹性qps默认值 */
  ElasticBillingDefault?: number;
  /** 弹性qps最小值 */
  ElasticBillingMin?: number;
  /** 弹性qps最大值 */
  ElasticBillingMax?: number;
  /** 业务扩展包最大qps */
  QPSExtendMax?: number;
  /** 境外业务扩展包最大qps */
  QPSExtendIntlMax?: number;
  /** 预付费/后付费QPS扩容比 */
  ElasticPrepaidRatio?: number;
}

/** RCE QPS扩展包资源信息。与基础套餐同表，inquire_key为sv_wsm_waf_qps_rce_pack系列。不支持弹性 */
declare interface RCEExtendPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 扩展包个数，每个包1000 QPS */
  InquireNum?: number;
  /** 计费项 */
  BillingItem?: string;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
}

/** 有效REC设备安全包信息 */
declare interface RCEPkg {
  /** 资源id */
  ResourceIds?: string;
  /** 状态，0表示关闭，1表示开启 */
  Status?: number;
  /** 地域 */
  Region?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 申请数量 */
  InquireNum?: number;
  /** 使用数量 */
  UsedNum?: number;
  /** 续费标识，0表示手动续费，1表示自动续费，2表示到期不续 */
  RenewFlag?: number;
  /** 计费项 */
  BillingItem?: string;
  /** 弹性开关。0表示关闭，1表示开启。没有弹性资源时为0 */
  ElasticMode?: number;
  /** 弹性QPS上限，单位QPS。合法区间为10000到300000。开关关闭时仍保留上次设置的上限 */
  ElasticBilling?: number;
}

/** 限流相关通用返回 */
declare interface RateLimitCommonRsp {
  /** 响应码 */
  Code?: number;
  /** 提示信息 */
  Info?: string;
}

/** 重定向信息 */
declare interface RedirectInfo {
  /** 协议 */
  Protocol: string | null;
  /** 域名 */
  Domain: string | null;
  /** url路径 */
  Url?: string | null;
}

/** 用户规则更新输出规则子项 */
declare interface ReqUserRule {
  /** 特征序号 */
  Id: string;
  /** 规则开关0：关1：开2：只告警 */
  Status: number;
  /** 修改原因0：无(兼容记录为空)1：业务自身特性误报避免2：规则误报上报3：核心业务规则灰度4：其它 */
  Reason?: number | null;
}

/** 响应体的返回码 */
declare interface ResponseCode {
  /** 如果成功则返回Success，失败则返回云api定义的错误码 */
  Code?: string;
  /** 如果成功则返回Success，失败则返回WAF定义的二级错误码 */
  Message?: string;
}

/** 规则列表详情 */
declare interface Rule {
  /** 规则id */
  Id?: number;
  /** 规则类型 */
  Type?: string;
  /** 规则等级 */
  Level?: string;
  /** 规则描述 */
  Description?: string;
  /** 规则防护的CVE编号 */
  CVE?: string;
  /** 规则的状态 */
  Status?: number;
  /** 规则修改的时间 */
  ModifyTime?: string;
  /** 门神规则新增/更新时间 */
  AddTime?: string;
}

/** aiguard规则详情 */
declare interface RuleDetail {
  /** 规则ID */
  RuleId?: string;
  /** 规则名称 */
  RuleName?: string;
  /** 描述 */
  Description?: string;
  /** 严重度 */
  Severity?: string;
  /** 动作 */
  Action?: string;
  /** 开关 */
  Status?: number;
  /** 脱敏样例 */
  DesensitizeSample?: string;
  /** 检测方向取值范围：[0, 3] */
  Direction?: number;
  /** 规则修改时间（秒级时间戳）：租户对该规则的最近一次修改时间，从未修改则为0 */
  UpdateTime?: number;
}

/** 大模型检测内容匹配 */
declare interface RuleItem {
  /** 信息类型 */
  Key?: string;
  /** 操作符，默认是包含 */
  Op?: string;
  /** 信息类型 */
  Value?: string[];
  /** 信息类 */
  Levels?: ValueLevel[];
  /** Toolcall工具参数名，支持多层路径(如apiData.operate_op)，仅tool_args信息类型使用 */
  Name?: string;
}

/** 规则白名单 */
declare interface RuleList {
  /** 规则Id */
  Id?: number;
  /** 规则列表的id */
  Rules?: number[];
  /** 请求url */
  Url?: string;
  /** 请求的方法 */
  Function?: string;
  /** 时间戳 */
  Time?: string;
  /** 开关状态 */
  Status?: number;
  /** 创建时间 */
  CreateTime?: string;
}

/** Tiga规则 */
declare interface RuleType {
  /** 规则ID */
  TypeID?: string;
  /** 规则名称 */
  Name?: string;
  /** 规则类型描述 */
  Desc?: string;
  /** 规则类型状态，即类型生效开关，0：关闭，1：开启 */
  RuleTypeStatus?: number;
  /** 类型下生效的规则数量 */
  ActiveRuleCount?: number;
  /** 类型下的规则总数量 */
  TotalRuleCount?: number;
}

/** 对话消息结构体 */
declare interface SSEClientMessage {
  /** 对话角色，填user */
  Role: string;
  /** prompt内容 */
  Content: string;
  /** 检测类型，0是文本内容代答，目前只支持0，可以不传，默认值是0枚举值：0： 文件内容代答 */
  ContentType?: number;
}

/** 扫描ip信息 */
declare interface ScanIpInfo {
  /** 所属业务 */
  Bussiness?: string;
  /** 扫描对象 */
  Target?: string;
  /** ip列表 */
  IpList?: string[];
  /** 扫描说明 */
  Descibe?: string;
  /** 官方公告 */
  Referer?: string;
  /** 更新时间 */
  UpdateTime?: number;
}

/** 接入列表查询复杂条件 */
declare interface SearchItem {
  /** 日志开关 */
  ClsStatus?: string;
  /** waf开关 */
  Status?: string;
  /** 流量模式 */
  FlowMode?: string;
}

/** 用于JWT验签的密钥信息 */
declare interface SecretInfo {
  /** 密钥上传方式，可选值：manual、upload */
  SecretSource?: string;
  /** 密钥内容（用户手动输入/前端从密钥文件提取出的密钥内容） */
  SecretKey?: string;
  /** 上传的密钥文件文件名 */
  FileName?: string;
}

/** 参数包装 */
declare interface SessionData {
  /** session定义 */
  Res?: SessionItem[];
}

/** session定义 */
declare interface SessionItem {
  /** 匹配类型 */
  Category?: string;
  /** 起始模式 */
  KeyOrStartMat?: string;
  /** 结束模式 */
  EndMat?: string;
  /** 起始偏移 */
  StartOffset?: string;
  /** 结束偏移 */
  EndOffset?: string;
  /** 数据源 */
  Source?: string;
  /** 更新时间戳 */
  TsVersion?: string;
  /** SessionID */
  SessionId?: number;
  /** Session名 */
  SessionName?: string;
  /** Session是否正在被启用 */
  SessionInUsed?: boolean;
  /** Session关联的CC规则ID */
  RelatedRuleID?: number[];
  /** 精准匹配时，配置的key */
  Key?: string;
}

/** 应用安全检测结果 */
declare interface SkillAppSecResult {
  /** 检测状态：success（检测完成，有结果）、scanning（检测进行中）、not_found（无记录）、failed（检测失败）枚举值：success： 检测完成，有结果scanning： 检测进行中not_found： 无记录failed： 检测失败 */
  Status?: string;
  /** 应用安全检测结论。枚举值：0：未知（检测失败或超时）1：命中违规2：无违规 */
  ResultCode?: number;
  /** Skill 名称，用于页面展示、结果列表呈现和人工研判 */
  SkillName?: string;
  /** Skill 描述，通常来自 Skill 元数据或说明信息，用于帮助调用方理解 Skill 的用途 */
  SkillDescription?: string;
  /** ZIP 文件的 SHA256 哈希值，格式为 sha256:hex_digest */
  ContentHash?: string;
  /** 风险等级：malicious（恶意）、suspicious（可疑）、benign（可信） */
  RiskLevel?: string;
  /** 本次检测结果的综合风险摘要，用于概括主要风险、攻击链或关键行为；历史结果中该字段可能缺失或为空。传 lang=en 时返回英文文案 */
  RiskDescription?: string;
  /** 综合处置建议字段，位于应用安全结果顶层，用于给出本次检测结果的总体修复、缓解或人工处置建议 */
  Mitigation?: string;
  /** 安全评分（0-100，分数越高越安全）取值范围：[0, 100] */
  SecurityScore?: number;
  /** 本次扫描使用的引擎版本号 */
  EngineVersion?: number;
  /** Skill 的能力标签列表，对外固定返回格式为 [{id,name}]。该字段用于描述 Skill 具备的能力特征或适用场景，便于调用方做检索、展示或分类；不等同于风险标签，也不表示风险高低或命中规则结果。当 lang=en 时，仅 name 会切换为英文，id 保持不变 */
  CapabilityTags?: SkillScanCapabilityTag[];
  /** 融合规则目录全集，key 为融合 rule_id（9xxxx），value 为风险类别名称；包含所有融合规则类别，调用方可据此展示分类标签，无需本地维护映射表。传 lang=en 时返回英文名称。该对象是名称映射表，不表达主标签优先级 */
  RuleCatalog?: SkillRuleCatalogItem[];
  /** 扫描结果详情，按子引擎分组，每个元素包含 scan_type（引擎类型）和 rule_list（命中的规则列表）；规则中的 rule_id 使用融合编码（9xxxx），可与 rule_catalog 交叉引用。传 lang=en 时，description 返回英文文本 */
  ScanItems?: SkillScanItem[];
  /** 综合安全审计报告地址。调用方可通过 report_url_expire_hours 指定有效期，不传时默认返回 1 年有效期地址 */
  ReportUrl?: string;
  /** 扫描完成时间 */
  ScannedAt?: string;
  /** 任务创建时间 */
  CreatedAt?: string;
  /** 失败时间 */
  FailedAt?: string;
  /** 失败原因描述 */
  Message?: string;
}

/** Skill内容安全检测结果 */
declare interface SkillContentSecResult {
  /** 内容安全检测结论。枚举值：0：未知（检测失败或超时）1：命中违规2：无违规 */
  ResultCode?: number;
  /** 内容安全检测标签。枚举值：1：社会2：违法（含翻墙代理工具）3：色情4：其他违规5：欺诈6：广告p：政治 */
  ResultLabel?: string;
}

/** Skill链接推广检测结果 */
declare interface SkillLinkSecResult {
  /** 链接安全检测结论。枚举值：0：未知（检测失败或超时）1：命中违规2：无违规 */
  ResultCode?: number;
  /** 链接推广违规标签。枚举值：1：钓鱼欺诈2：信息欺诈3：虚假广告4：恶意程序5：博彩赌博6：色情内容7：垃圾信息8：非法内容 */
  ResultType?: number;
  /** 本次送检的链接 */
  Url?: string;
}

/** skills检测命中规则名录 */
declare interface SkillRuleCatalogItem {
  /** 规则分类标识（如 static_analysis、ai_analysis） */
  Key?: string;
  /** 规则分类中文名称 */
  Value?: string;
}

/** skills检测能力标签 */
declare interface SkillScanCapabilityTag {
  /** 标签唯一ID */
  Id?: string;
  /** 标签名称（如 network_access、file_system 等） */
  Name?: string;
}

/** 扫描结果详情（按子引擎分组） */
declare interface SkillScanItem {
  /** 子引擎类型：AI（AI 分析）/ STATIC（静态分析） */
  ScanType?: string;
  /** 该引擎命中的规则列表 */
  RuleList?: SkillScanRuleHit[];
}

/** skills检测结果列表（已废弃，请使用AppSecResult） */
declare interface SkillScanQueryData {
  /** 检测状态：success（检测完成，有结果）、scanning（检测进行中）、not_found（无记录）、failed（检测失败）枚举值：success： 检测完成，有结果scanning： 检测进行中not_found： 无记录failed： 检测失败 */
  Status?: string;
  /** Skill 名称，用于页面展示、结果列表呈现和人工研判 */
  SkillName?: string;
  /** Skill 描述，通常来自 Skill 元数据或说明信息，用于帮助调用方理解 Skill 的用途 */
  SkillDescription?: string;
  /** ZIP 文件的 SHA256 哈希值，格式为 sha256:hex_digest */
  ContentHash?: string;
  /** 风险等级：malicious（恶意）、suspicious（可疑）、benign（可信） */
  RiskLevel?: string;
  /** 综合处置建议字段，位于 data 顶层，用于给出本次检测结果的总体修复、缓解或人工处置建议 */
  Mitigation?: string;
  /** 安全评分（0-100，分数越高越安全）取值范围：[0, 100] */
  SecurityScore?: number;
  /** 本次扫描使用的引擎版本号 */
  EngineVersion?: number;
  /** Skill 的能力标签列表，对外固定返回格式为 [{id,name}]。该字段用于描述 Skill 具备的能力特征或适用场景，便于调用方做检索、展示或分类；不等同于风险标签，也不表示风险高低或命中规则结果。当 lang=en 时，仅 name 会切换为英文，id 保持不变 */
  CapabilityTags?: SkillScanCapabilityTag[];
  /** 融合规则目录全集，key 为融合 rule_id（9xxxx），value 为风险类别名称；包含所有融合规则类别，调用方可据此展示分类标签，无需本地维护映射表。传 lang=en 时返回英文名称。该对象是名称映射表，不表达主标签优先级 */
  RuleCatalog?: SkillRuleCatalogItem[];
  /** 扫描结果详情，按子引擎分组，每个元素包含 scan_type（引擎类型）和 rule_list（命中的规则列表）；规则中的 rule_id 使用融合编码（9xxxx），可与 rule_catalog 交叉引用。传 lang=en 时，description 返回英文文本 */
  ScanItems?: SkillScanItem[];
  /** 综合安全审计报告地址。调用方可通过 report_url_expire_hours 指定有效期，不传时默认返回 1 年有效期地址 */
  ReportUrl?: string;
  /** 扫描完成时间 */
  ScannedAt?: string;
  /** 任务创建时间 */
  CreatedAt?: string;
  /** 失败时间 */
  FailedAt?: string;
  /** 失败原因描述 */
  Message?: string;
}

/** SkillScanRuleHit 命中的规则 */
declare interface SkillScanRuleHit {
  /** 规则唯一ID */
  RuleId?: string;
  /** 规则描述（命中原因说明） */
  Description?: string;
}

/** skills 上检测接口返回信息 */
declare interface SkillScanUploadData {
  /** 检测任务唯一标识，用于轮询查询接口 DescribeSkillSecScanResult */
  ContentHash?: string;
  /** 固定为 scanning，表示任务已接收 */
  Status?: string;
  /** 可读的操作结果描述 */
  Message?: string;
}

/** Skill病毒识别检测结果 */
declare interface SkillVirusDetectionResult {
  /** 病毒识别检测结论。枚举值：0：未知（检测失败或超时）1：命中违规2：无违规 */
  ResultCode?: number;
  /** 插件包检测出的病毒名称 */
  VirusName?: string;
}

/** waf斯巴达-编辑防护域名中的端口结构 */
declare interface SpartaProtectionPort {
  /** 分配的服务器id。首次接入的域名和端口该参数填0，已接入的域名和端口分配的id可以通过DescribeDomainDetailsSaas或DescribeDomains接口获取。 */
  NginxServerId: number;
  /** 端口 */
  Port: string;
  /** 协议 */
  Protocol: string;
  /** 后端端口 */
  UpstreamPort: string;
  /** 后端协议 */
  UpstreamProtocol: string;
}

/** 规则的匹配条件结构体 */
declare interface Strategy {
  /** 匹配字段 匹配字段不同，相应的匹配参数、逻辑符号、匹配内容有所不同，具体如下所示： 匹配字段 匹配参数 逻辑符号 匹配内容 IP（来源IP） 不支持参数 ipmatch（匹配）ipnmatch（不匹配） 多个IP以英文逗号隔开,最多20个 IPV6（来源IPv6） 不支持参数 ipmatch（匹配）ipnmatch（不匹配） 支持单个IPV6地址 Referer（Referer） 不支持参数 empty（内容为空）null（不存在）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 URL（请求路径） 不支持参数 eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请以/开头,512个字符以内 UserAgent（UserAgent） 不支持参数 empty（内容为空）null（不存在）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 HTTP_METHOD（HTTP请求方法） 不支持参数 eq（等于）neq（不等于）belong_to（属于）not_belong_to（不属于）rematch（正则匹配） 请输入方法名称,建议大写 QUERY_STRING（请求字符串） 不支持参数 empty（内容为空）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 GET（GET参数值） 支持参数录入 empty（内容为空）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 GET_PARAMS_NAMES（GET参数名） 不支持参数 eq（等于）neq（不等于）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配） 请输入内容,512个字符以内 POST（POST参数值） 支持参数录入 同匹配字段GET参数值逻辑符号 请输入内容,512个字符以内 GET_POST_NAMES（POST参数名） 不支持参数 eq（等于）neq（不等于）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 POST_BODY（完整BODY） 不支持参数 empty（内容为空）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入BODY内容,512个字符以内 COOKIE（Cookie） 不支持参数 empty（内容为空）null（不存在）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）rematch（正则匹配） 请输入内容,512个字符以内 GET_COOKIES_NAMES（Cookie参数名） 不支持参数 同匹配字段GET参数名逻辑符号 请输入内容,512个字符以内 ARGS_COOKIE（Cookie参数值） 支持参数录入 同匹配字段GET参数值逻辑符号 请输入内容,512个字符以内 GET_HEADERS_NAMES（Header参数名） 不支持参数 eq（等于）neq（不等于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,建议小写,512个字符以内 ARGS_HEADER（Header参数值） 支持参数录入 empty（内容为空）nempty（内容不为空）null（不存在）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）belong_to（属于）not_belong_to（不属于）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入内容,512个字符以内 CONTENT_LENGTH（Content-length） 不支持参数 numeq（数值等于）numgt（数值大于）numlt（数值小于） 请输入0-999999999999之间的整数 IP_GEO（来源IP归属地） 不支持参数 geo_in（属于）geo_not_in（不属于） 请输入内容,10240字符以内，格式为序列化的JSON，格式为：[{"Country":"中国","Region":"广东","City":"深圳"}] HOST（请求Host） 不支持参数 empty（内容为空）null（不存在）nnull（存在）eq（等于）neq（不等于）contains（包含）ncontains（不包含）len_eq（长度等于）len_gt（长度大于）len_lt（长度小于）strprefix（前缀匹配）strsuffix（后缀匹配）rematch（正则匹配） 请输入Host值,512个字符以内 CAPTCHA_RISK（验证码风险） 不支持参数 numeq（数值等于）numneq（数值不等于）belong_to（属于）not_belong_to（不属于）null（不存在）nnull（存在） numeq/numneq：Content 为 0-255 的整数字符串，例如 "10"；belong_to/not_belong_to：Content 为 JSON 字符串数组的序列化字符串，例如 ["1","2"]，最多50个元素，每个值为0-255整数；null/nnull：Content 必须为空字符串。集合格式不能使用普通逗号分隔字符串。 CAPTCHA_DEVICE_RISK（验证码设备风险） 不支持参数 belong_to（属于）not_belong_to（不属于）null（不存在）nnull（存在） belong_to/not_belong_to：Content 为 JSON 字符串数组的序列化字符串，例如 ["101","201"]，最多7个元素；支持取值：101、201、301、401、501、601、701；null/nnull：Content 必须为空字符串。 CAPTCHAR_SCORE（验证码风险评估分） 不支持参数 numeq（数值等于）numgt（数值大于）numlt（数值小于）numle（数值小于等于）numge（数值大于等于）null（不存在）nnull（存在） 数值比较时 Content 为 0-100 的整数字符串；null/nnull 时 Content 必须为空字符串。 */
  Field: string;
  /** 逻辑符号 逻辑符号一共分为以下几种类型： empty （ 内容为空） nempty （ 内容不为空） null （不存在） nnull （存在） eq （ 等于） neq （ 不等于） contains （ 包含） ncontains （ 不包含） belong_to （属于） not_belong_to （不属于） strprefix （ 前缀匹配）strsuffix （ 后缀匹配） len_eq （ 长度等于） len_gt （ 长度大于） len_lt （ 长度小于） ipmatch （ IP匹配） ipnmatch （ IP不匹配） rematch （ 正则匹配） numgt （ 数值大于） numlt （ 数值小于） numeq （ 数值等于） numneq （ 数值不等于） numle （ 数值小于等于） numge （ 数值大于等于） geo_in （ IP地理属于） geo_not_in （ IP地理不属于） cel （ CEL表达式） 各匹配字段对应的逻辑符号不同，详见上述匹配字段表格 */
  CompareFunc: string;
  /** 匹配内容。验证码字段按 Field 表列出的控制台开放选项配置：CAPTCHA_RISK 支持 numeq、numneq、belong_to、not_belong_to、null、nnull；CAPTCHA_DEVICE_RISK 支持 belong_to、not_belong_to、null、nnull；CAPTCHAR_SCORE 支持 numeq、numgt、numlt、numge、numle、null、nnull。null/nnull 时 Content 必须为空字符串；数值比较传单个整数字符串；集合比较传 JSON 字符串数组的序列化字符串，元素范围和数量限制详见 Field。 */
  Content: string;
  /** 匹配参数 配置参数一共分2种类型 不支持参数与支持参数 当匹配字段为以下4个时，匹配参数才能录入，否则不支持该参数 GET（GET参数值） POST（POST参数值） ARGS_COOKIE（Cookie参数值） ARGS_HEADER（Header参数值） */
  Arg: string;
  /** 0：大小写敏感1：大小写不敏感 */
  CaseNotSensitive?: number;
}

/** 防信息泄露的匹配条件结构体 */
declare interface StrategyForAntiInfoLeak {
  /** 匹配条件，returncode（响应码）、keywords（关键字）、information（敏感信息） */
  Field: string;
  /** 逻辑符号，固定取值为contains */
  CompareFunc: string;
  /** 匹配内容。以下三个对应Field为information时可取的匹配内容：idcard（身份证）、phone（手机号）、bankcard（银行卡）。以下为对应Field为returncode时可取的匹配内容：400（状态码400）、403（状态码403）、404（状态码404）、4xx（其它4xx状态码）、500（状态码500）、501（状态码501）、502（状态码502）、504（状态码504）、5xx（其它5xx状态码）。当对应Field为keywords时由用户自己输入匹配内容。 */
  Content: string;
}

/** TLS 加密套件 */
declare interface TLSCiphers {
  /** TLS版本ID */
  VersionId?: number;
  /** 加密套件ID */
  CipherId?: number;
  /** 加密套件 */
  CipherName?: string;
}

/** TLS信息 */
declare interface TLSVersion {
  /** TLSVERSION的ID */
  VersionId?: number;
  /** TLSVERSION的NAME */
  VersionName?: string;
}

/** 创建资源实例时同时绑定的标签对说明 */
declare interface Tag {
}

/** 标签结构体 */
declare interface TagInfo {
  /** 标签键 */
  TagKey?: string;
  /** 标签值 */
  TagValue?: string;
}

/** 需要开启/关闭API安全的 实例+域名 组合实体 */
declare interface TargetEntity {
  /** 实例ID */
  InstanceId?: string;
  /** 域名 */
  Domain?: string;
}

/** Tiga引擎中Mainclass的TypeID和防护模式 */
declare interface TigaMainClassMode {
  /** MainclassID */
  TypeID?: string;
  /** 防护模式，0表示观察，1表示拦截 */
  Mode?: number;
}

/** 规则定时任务数据结构 */
declare interface TimedJob {
  /** 开始时间戳，单位为秒 */
  StartDateTime?: number;
  /** 结束时间戳，单位为秒 */
  EndDateTime?: number;
}

/** JWT显示设置（只有当校验方式为JWS/JWE的时候才会有该配置信息） */
declare interface TokenDisplaySetting {
  /** 是否使用payload字段作为显示token */
  DisplayWithPayloadEnable?: boolean;
  /** 用于显示的payload字段名 */
  FieldName?: string;
}

/** Token有效性校验规则 */
declare interface TokenRuleEntry {
  /** 校验方式，可选值：验签校验、字段校验 */
  Type?: string;
  /** 键 */
  Key?: string;
  /** 操作符 */
  Op?: string;
  /** 值 */
  Value?: TokenRuleEntryValue;
}

/** 通过复杂类型识别传入的不同类型参数值 */
declare interface TokenRuleEntryValue {
  /** 布尔类型值 */
  LogicValue?: boolean;
  /** 数组类型值可以存储字符串/数值如果只有一个元素，则为长度为1的数组 */
  MultiValue?: string[];
  /** 指示有效的字段 */
  ValidKey?: string;
}

/** token有效性配置信息 */
declare interface TokenValidation {
  /** 是否开启token有效性校验 */
  Enable?: boolean;
  /** token有效性的校验方式，可选值为：jws、jwe、contains、len、regex */
  VerifyType?: string;
  /** 有效性校验配置和规则 */
  VerifyRule?: TokenVerifyRule;
  /** Token显示设置（只有当校验方式为jws/jwe的时候才会有该配置信息） */
  DisplaySetting?: TokenDisplaySetting;
}

/** Token有效性校验规则 */
declare interface TokenVerifyRule {
  /** JWS、JWE专用校验规则 */
  JWTRule?: JWTConfig;
  /** 其他会话有效性校验方式(contains、length、regex)的校验规则 */
  GeneralRule?: TokenRuleEntry;
}

/** tool_call 场景检测结果 */
declare interface ToolCallResult {
  /** 命中规则名称 */
  RuleName?: string;
  /** 规则动作 */
  Action?: string;
  /** 风险等级枚举值：critical： 严重high： 高危 medium： 中危 low： 低危 */
  Severity?: string;
}

/** 日志主题扩展信息 */
declare interface TopicExtendInfo {
  /** 日志主题免鉴权配置信息 */
  AnonymousAccess?: AnonymousInfo | null;
}

/** 主题基本信息 */
declare interface TopicInfo {
  /** 日志集ID */
  LogsetId?: string;
  /** 主题ID */
  TopicId?: string;
  /** 主题名称 */
  TopicName?: string;
  /** 主题分区个数 */
  PartitionCount?: number;
  /** 主题是否开启索引（主题类型需为日志主题） */
  Index?: boolean;
  /** 云产品标识，主题由其它云产品创建时，该字段会显示云产品名称，例如CDN、TKE */
  AssumerName?: string | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 主题是否开启采集，true：开启采集；false：关闭采集。创建日志主题时默认开启，可通过SDK调用ModifyTopic修改此字段。控制台目前不支持修改此参数。 */
  Status?: boolean;
  /** 主题绑定的标签信息 */
  Tags?: Tag[] | null;
  /** 该主题是否开启自动分裂 */
  AutoSplit?: boolean | null;
  /** 若开启自动分裂的话，该主题能够允许的最大分区数 */
  MaxSplitPartitions?: number | null;
  /** 主题的存储类型 */
  StorageType?: string | null;
  /** 生命周期，单位天，可取值范围1~3600。取值为3640时代表永久保存 */
  Period?: number | null;
  /** 云产品二级标识，日志主题由其它云产品创建时，该字段会显示云产品名称及其日志类型的二级分类，例如TKE-Audit、TKE-Event。部分云产品仅有云产品标识(AssumerName)，无该字段。 */
  SubAssumerName?: string | null;
  /** 主题描述 */
  Describes?: string | null;
  /** 开启日志沉降，标准存储的生命周期， hotPeriod < Period。标准存储为 hotPeriod, 低频存储则为 Period-hotPeriod。（主题类型需为日志主题）HotPeriod=0为没有开启日志沉降。 */
  HotPeriod?: number | null;
  /** 主题类型。0: 日志主题 1: 指标主题 */
  BizType?: number | null;
  /** 免鉴权开关。 false：关闭； true：开启。开启后将支持指定操作匿名访问该日志主题。详情请参见日志主题。 */
  IsWebTracking?: boolean | null;
  /** 日志主题扩展信息 */
  Extends?: TopicExtendInfo | null;
  /** 异步迁移任务ID */
  TopicAsyncTaskID?: string | null;
  /** 异步迁移状态 */
  MigrationStatus?: number | null;
  /** 异步迁移完成后，预计生效日期 */
  EffectiveDate?: string | null;
}

/** bot自定义规则动作灰度 */
declare interface UCBActionProportion {
  /** 动作 */
  Action?: string;
  /** 比例 */
  Proportion?: number;
}

/** 云图API改版后, 不支持将复杂json类型编码成string,因此通过此复杂类型识别传入的不同类型参数值 */
declare interface UCBEntryValue {
  /** string类型值 */
  BasicValue?: string;
  /** 布尔类型值 */
  LogicValue?: boolean;
  /** string数组类型值 */
  BelongValue?: string[];
  /** 指示有效的字段 */
  ValidKey?: string;
  /** string数组类型值 */
  MultiValue?: string[];
}

/** SAASWAF规则回源时的规则数据结构 */
declare interface UpstreamRule {
  /** 匹配的关键字。目前支持host、uri两种 */
  KeyName: string;
  /** 逻辑符号。equal：等于not equal：不等于belong：属于not belong：不属于 */
  Symbol: string;
  /** 匹配的内容。equal和not equal时，数组只能有一个元素 */
  ContentList: string[];
  /** 规则匹配后生效的回源地址。 */
  AddressList: string[];
  /** 回源负载均衡类型，仅多个回源地址时生效。0：轮询1：IP_HASH */
  BalanceType: number;
}

/** 恶意URL检测结果 */
declare interface UrlDetectResult {
  /** 命中的恶意URL列表 */
  HitUrls?: UrlHitInfo[];
}

/** 恶意URL命中信息 */
declare interface UrlHitInfo {
  /** 命中的URL */
  Url?: string;
  /** 命中的规则ID */
  RuleId?: string;
  /** 命中的规则名称 */
  RuleName?: string;
}

/** saas和clb、四层域名信息 */
declare interface UserDomainInfo {
  /** 用户id */
  Appid?: number;
  /** 域名 */
  Domain?: string;
  /** 域名id */
  DomainId?: string;
  /** 实例id */
  InstanceId?: string;
  /** 实例名 */
  InstanceName?: string;
  /** waf类型 */
  Edition?: string;
  /** 版本 */
  Level?: string;
  /** 指定域名访问日志字段的开关 */
  WriteConfig?: string;
  /** 指定域名是否写cls的开关 1:写 0:不写 */
  Cls?: number;
  /** 标记是否是混合云接入。hybrid表示混合云接入域名 */
  CloudType?: string;
  /** 标记clbwaf类型 */
  AlbType?: string;
  /** BOT开关状态 */
  BotStatus?: number;
  /** API开关状态 */
  ApiStatus?: number;
  /** 是否是四层clbwaf域名 */
  IsREIP?: number;
}

/** 用户特征规则描述 */
declare interface UserSignatureRule {
  /** 特征ID */
  ID?: string;
  /** 规则开关 */
  Status?: number;
  /** 主类ID */
  MainClassID?: string;
  /** 子类ID */
  SubClassID?: string;
  /** CVE ID */
  CveID?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  ModifyTime?: string;
  /** 主类名字，根据Language字段输出中文/英文 */
  MainClassName?: string;
  /** 子类名字，根据Language字段输出中文/英文，若子类id为00000000，此字段为空 */
  SubClassName?: string;
  /** 规则描述 */
  Description?: string;
  /** 0/1 */
  Reason?: number;
  /** 1: 高危 2:中危 3:低危 */
  RiskLevel?: number;
}

/** 用户规则白名单 */
declare interface UserWhiteRule {
  /** 白名单的id */
  WhiteRuleId?: number;
  /** 规则id */
  SignatureId?: string;
  /** 状态 */
  Status?: number;
  /** 匹配域 */
  MatchField?: string;
  /** 匹配参数 */
  MatchParams?: string;
  /** 匹配方法 */
  MatchMethod?: string;
  /** 匹配内容 */
  MatchContent?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 规则ID列表 */
  SignatureIds?: string[];
  /** 大类规则ID列表 */
  TypeIds?: string[];
  /** 大类规则ID */
  TypeId?: string;
  /** 0:按照特定规则ID加白, 1:按照规则类型加白 */
  Mode?: number;
  /** 规则名 */
  Name?: string;
  /** 匹配规则列表 */
  MatchInfo?: UserWhiteRuleItem[];
  /** MatchInfo字符串 */
  MatchInfoStr?: string;
}

/** 用户规则白名单规则子项 */
declare interface UserWhiteRuleItem {
  /** 匹配域 */
  MatchField: string;
  /** 匹配方法 */
  MatchMethod: string;
  /** 匹配内容 */
  MatchContent: string;
  /** 匹配参数名 */
  MatchParams?: string;
}

/** 大模型内容安全，不当信息配置中，敏感度配置 */
declare interface ValueLevel {
  /** 标签，如政治等 */
  Label: string;
  /** 敏感度 */
  Level: number;
}

/** Vip信息 */
declare interface VipInfo {
  /** VIP地址 */
  Vip?: string;
  /** waf实例id */
  InstanceId?: string;
  /** 创建时间 */
  InstanceCreateTime?: string;
  /** 地域 */
  Region?: string;
  /** 地域ID */
  RegionId?: number;
  /** ip运营商类型 */
  ISP?: string;
  /** ip类型 */
  VipType?: string;
  /** 域名信息 */
  AddressName?: string;
}

/** waf模块的规格 */
declare interface WafRuleLimit {
  /** 自定义CC的规格 */
  CC?: number;
  /** 自定义策略的规格 */
  CustomRule?: number;
  /** 黑白名单的规格 */
  IPControl?: number;
  /** 信息防泄漏的规格 */
  AntiLeak?: number;
  /** 防篡改的规格 */
  AntiTamper?: number;
  /** 紧急CC的规格 */
  AutoCC?: number;
  /** 地域封禁的规格 */
  AreaBan?: number;
  /** 自定义CC中配置session */
  CCSession?: number;
  /** AI的规格 */
  AI?: number;
  /** 精准白名单的规格 */
  CustomWhite?: number;
  /** api安全的规格 */
  ApiSecurity?: number;
  /** 客户端流量标记的规格 */
  ClientMsg?: number;
  /** 流量标记的规格 */
  TrafficMarking?: number;
  /** 批量cc */
  BatchCC?: number;
  /** 批量session */
  BatchSession?: number;
}

/** 当前WAF威胁情报封禁模块详情 */
declare interface WafThreatenIntelligenceDetails {
  /** 封禁属性标签 */
  Tags?: string[];
  /** 封禁模组启用状态 */
  DefenseStatus?: number;
  /** 最后更新时间 */
  LastUpdateTime?: string;
}

/** 域名的webshell开启状态 */
declare interface WebshellStatus {
  /** 域名 */
  Domain: string;
  /** webshell开关，1：开。0：关。2：观察 */
  Status: number;
}

declare interface AddAntiFakeUrlRequest {
  /** 域名 */
  Domain: string;
  /** 名称 */
  Name: string;
  /** 需要防护的 URL 路径 */
  Uri: string;
}

declare interface AddAntiFakeUrlResponse {
  /** 结果 */
  Result?: string;
  /** 规则ID */
  Id?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddAntiInfoLeakRulesRequest {
  /** 域名 */
  Domain: string;
  /** 规则名称 */
  Name: string;
  /** 动作，0（告警）、1（替换）、2（仅显示前四位）、3（仅显示后四位）、4（阻断） */
  ActionType: number;
  /** 策略详情 */
  Strategies: StrategyForAntiInfoLeak[];
  /** 网址 */
  Uri?: string;
}

declare interface AddAntiInfoLeakRulesResponse {
  /** 规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddAreaBanAreasRequest {
  /** 需要修改的域名 */
  Domain: string;
  /** 需要新增的封禁地域 */
  Areas: string[];
  /** waf版本信息，sparta-waf或者clb-waf，其他无效，请一定填写 */
  Edition?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
}

declare interface AddAreaBanAreasResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddAttackWhiteRuleRequest {
  /** 域名 */
  Domain: string;
  /** 规则状态，0表示关闭，1表示开启 */
  Status: number;
  /** 匹配规则项列表 */
  Rules: UserWhiteRuleItem[];
  /** 规则序号 */
  RuleId?: number;
  /** 规则Id */
  SignatureId?: string;
  /** 加白的规则ID列表 */
  SignatureIds?: string[];
  /** 加白的大类规则ID */
  TypeIds?: string[];
  /** 0:按照特定规则ID加白, 1:按照规则类型加白 */
  Mode?: number;
  /** 规则名 */
  Name?: string;
}

declare interface AddAttackWhiteRuleResponse {
  /** 规则总数 */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddBatchCustomRuleRequest {
  /** 规则名称 */
  Name: string;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime: number;
  /** 优先级 */
  SortId: number;
  /** 动作类型，1代表阻断，2代表人机识别，3代表观察，4代表重定向 */
  ActionType: number;
  /** 重定向地址 */
  Redirect: string;
  /** 加白模块 */
  Bypass: string;
  /** 备注 */
  Remark: string;
  /** 事件Id */
  EventId: string;
  /** 域名列表 */
  Domains: string[];
  /** 策略详情列表 */
  Strategies: Strategy[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
  /** 页面ID */
  PageId?: string;
  /** 动作灰度比例 */
  ActionRatio?: number;
  /** 绑定的防护组ID */
  GroupIds?: number[];
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览默认值：0开启后仅记录规则命中并继续匹配后续规则，不执行本规则配置的防护动作。仅支持自定义规则，启用时动作灰度比例须为100；不支持精准白名单和小程序规则。仅支持CNAME接入或云原生清洗接入，启用预览前须开启规则。 */
  Preview?: number;
}

declare interface AddBatchCustomRuleResponse {
  /** 操作成功 */
  Res?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddBatchCustomWhiteRuleRequest {
  /** 规则名称 */
  Name: string;
  /** 优先级 */
  SortId: number;
  /** 策略详情 */
  Strategies: Strategy[];
  /** 加白的模块，owasp：Web防护-规则引擎、ai：Web防护-AI引擎、ip_auto_deny：IP封禁、geoip：访问控制-地域封禁、acl：访问控制-自定义规则、cc：CC防护、antileakage：信息防泄漏防护、bwip：IP黑白名单、botrpc：BOT防护、api：API安全、applet：小程序防护 */
  Bypass: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 域名列表，如果绑定的是批量域名，和GroupIds参数二选一 */
  Domains?: string[];
  /** 防护对象组ID列表，如果绑定的是防护对象组，和Domains参数二选一 */
  GroupIds?: number[];
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface AddBatchCustomWhiteRuleResponse {
  /** 添加成功的规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddBlockPageRequest {
  /** 展示的名称，长度不能超过30个字符 */
  Name: string;
  /** HTTP状态码，可选的为2XX、4XX、624（CLB-WAF类型的域名只允许应用状态码为624的自定义拦截页面） */
  Status: number;
  /** HTTP返回的Content-Type，可选的为application/json、application/html、text/html */
  ContentType: string;
  /** 自定义页面的HTML代码，长度不能超过10240个字符 */
  Html: string;
  /** 自定义头部信息 */
  CustomHeaders?: CustomHeader[];
  /** 记录ID，新增传空；编辑则传对应ID接口 */
  Id?: string;
  /** 页面描述 */
  Desc?: string;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface AddBlockPageResponse {
  /** 页面id */
  Id?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddBypassAllRuleRequest {
}

declare interface AddBypassAllRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddCustomRuleRequest {
  /** 规则名称入参限制：1-128个字符，不允许特殊字符 */
  Name: string;
  /** 优先级，0-100的整数，数字越小，代表这条规则的执行优先级越高默认值：0 */
  SortId: string;
  /** 策略详情 */
  Strategies: Strategy[];
  /** 需要添加策略的域名 */
  Domain: string;
  /** 动作类型取值说明：1-阻断，2-人机识别（滑块），3-观察，4-重定向，5-JS校验，6-人机识别（无感验证-拦截），7-人机识别（无感验证-观察），8-语音验证码入参限制：必填，取值范围为1-8约束条件：当ActionType为4（重定向）时，Redirect参数不能为空 */
  ActionType: string;
  /** 如果动作是重定向，则表示重定向的地址；其他情况可以为空 */
  Redirect?: string;
  /** 过期时间，单位为秒级时间戳，例如1677254399表示过期时间为2023-02-24 23:59:59取值说明：0表示永不过期默认值：0（解析失败时也默认为0） */
  ExpireTime?: string;
  /** WAF实例类型，sparta-waf表示SAAS型WAF，clb-waf表示负载均衡型WAF */
  Edition?: string;
  /** 放行时是否继续执行其它检查逻辑，继续执行地域封禁防护：geoip、继续执行CC策略防护：cc、继续执行WEB应用防护：owasp、继续执行AI引擎防护：ai、继续执行信息防泄漏防护：antileakage。如果多个勾选那么以,串接。默认是"geoip,cc,owasp,ai,antileakage" */
  Bypass?: string;
  /** 添加规则的来源，默认为空 */
  EventId?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 规则执行的时间 */
  JobDateTime?: JobDateTime;
  /** 规则来源，判断是不是小程序的 */
  Source?: string;
  /** 规则标签，小程序规则用，标识是内置规则还是自定义规则 */
  Label?: string;
  /** 规则开关状态，0表示关闭，1表示开启，小程序风控规则传该值 */
  Status?: number;
  /** 拦截页面id */
  PageId?: string;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系默认值：and入参限制：不区分大小写，仅支持and或or */
  LogicalOp?: string;
  /** 动作灰度比例，即规则命中后执行动作的流量百分比取值范围：1-100默认值：100（全量生效） */
  ActionRatio?: number;
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览默认值：0开启后仅记录规则命中并继续匹配后续规则，不执行本规则配置的防护动作。仅支持自定义规则，启用时动作灰度比例须为100；不支持精准白名单和小程序规则。仅支持CNAME接入或云原生清洗接入，启用预览前须开启规则。 */
  Preview?: number;
}

declare interface AddCustomRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 添加成功的规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddCustomWhiteRuleRequest {
  /** 规则名称 */
  Name: string;
  /** 优先级 */
  SortId: string;
  /** 策略详情 */
  Strategies: Strategy[];
  /** 需要添加策略的域名 */
  Domain: string;
  /** 放行的模块，多个模块之间用逗号连接。支持的模块：acl（自定义规则）、owasp（规则引擎）、webshell（恶意文件检测）、geoip（地域封禁）、bwip（IP黑白名单）、cc、botrpc（BOT防护）、antileakage（信息防泄露）、api（API安全）、ai（AI引擎）、ip_auto_deny（IP封禁）、applet（小程序流量风控） */
  Bypass: string;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface AddCustomWhiteRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 添加成功的规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddDomainWhiteRuleRequest {
  /** 需要添加的域名 */
  Domain?: string;
  /** 需要添加的规则 */
  Rules?: number[];
  /** 需要添加的规则url */
  Url?: string;
  /** 规则的方法 */
  Function?: string;
  /** 规则的开关，0表示规则关闭，1表示规则打开 */
  Status?: number;
}

declare interface AddDomainWhiteRuleResponse {
  /** 规则id */
  Id?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddLLMSdkAccessRequest {
  /** 要接入的应用名称 */
  Name: string;
  /** 实例id */
  InstanceId: string;
  /** 备注 */
  Remark?: string;
}

declare interface AddLLMSdkAccessResponse {
  /** 服务id */
  Domain?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddResponsePageRequest {
  /** 展示的名称，长度不能超过30个字符 */
  Name: string;
  /** HTTP状态码，可选的为5XX */
  Status: number;
  /** HTTP返回的Content-Type，可选的为application/json、application/html、text/html */
  ContentType: string;
  /** 自定义页面的HTML代码，长度不能超过10240个字符 */
  Html: string;
  /** 自定义头部信息 */
  CustomHeaders?: CustomHeader[];
  /** 记录ID，新增传空；编辑则传对应ID接口 */
  Id?: string;
  /** 页面描述 */
  Desc?: string;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface AddResponsePageResponse {
  /** 页面id */
  Id?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddSpartaProtectionRequest {
  /** 需要防护的域名 */
  Domain: string;
  /** 证书类型。0：仅配置HTTP监听端口，没有证书1：证书来源为自有证书2：证书来源为托管证书 */
  CertType: number;
  /** waf前是否部署有七层代理服务。0：没有部署代理服务1：有部署代理服务，waf将使用XFF获取客户端IP2：有部署代理服务，waf将使用remote_addr获取客户端IP3：有部署代理服务，waf将使用ip_headers中的自定义header获取客户端IP */
  IsCdn: number;
  /** 回源类型。0：通过IP回源1：通过域名回源 */
  UpstreamType: number;
  /** 是否开启WebSocket支持。0：关闭1：开启 */
  IsWebsocket: number;
  /** 回源负载均衡策略。0：轮询1：IP hash2：加权轮询 */
  LoadBalance: string;
  /** 服务端口列表配置。NginxServerId：新增域名时填'0'Port：监听端口号Protocol：端口协议UpstreamPort：与Port相同UpstreamProtocol：与Protocol相同 */
  Ports: PortItem[];
  /** 必填项，是否开启长连接。0： 短连接1： 长连接 */
  IsKeepAlive: string;
  /** 必填项，域名所属实例id */
  InstanceID: string;
  /** 是否开启HTTP强制跳转到HTTPS。0：不强制跳转1：开启强制跳转 */
  HttpsRewrite?: number;
  /** 是否开启HTTP2，需要开启HTTPS协议支持。0：关闭1：开启 */
  IsHttp2?: number;
  /** 是否开启主动健康检测。0：不开启1：开启 */
  ActiveCheck?: number;
  /** 加密套件模板。0：不支持选择，使用默认模板 1：通用型模板 2：安全型模板3：自定义模板 */
  CipherTemplate?: number;
  /** CertType为1时，需要填充此参数，表示自有证书的证书链 */
  Cert?: string;
  /** CertType为1时，需要填充此参数，表示自有证书的私钥 */
  PrivateKey?: string;
  /** CertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  SSLId?: string;
  /** Waf的资源ID。 */
  ResourceId?: string;
  /** IsCdn为3时，需要填此参数，表示自定义header */
  IpHeaders?: string[];
  /** 服务配置有HTTPS端口时，HTTPS的回源协议。http：使用http协议回源，和HttpsUpstreamPort配合使用https：使用https协议回源 */
  UpstreamScheme?: string;
  /** HTTPS回源端口,仅UpstreamScheme为http时需要填当前字段 */
  HttpsUpstreamPort?: string;
  /** 是否开启灰度，0表示不开启灰度。 */
  IsGray?: number;
  /** 灰度的地区 */
  GrayAreas?: string[];
  /** 域名回源时的回源域名。UpstreamType为1时，需要填充此字段 */
  UpstreamDomain?: string;
  /** IP回源时的回源IP列表。UpstreamType为0时，需要填充此字段 */
  SrcList?: string[];
  /** WAF实例类型。sparta-waf：SAAS型WAFclb-waf：负载均衡型WAFcdn-waf：CDN上的Web防护能力 */
  Edition?: string;
  /** 目前填0即可。anycast IP类型开关： 0 普通IP 1 Anycast IP */
  Anycast?: number;
  /** 回源IP列表各IP的权重，和SrcList一一对应。当且仅当UpstreamType为0，并且SrcList有多个IP，并且LoadBalance为2时需要填写，否则填 [] */
  Weights?: number[];
  /** TLS版本信息 */
  TLSVersion?: number;
  /** 自定义的加密套件列表。CipherTemplate为3时需要填此字段，表示自定义的加密套件，值通过DescribeCiphersDetail接口获取。 */
  Ciphers?: number[];
  /** WAF与源站的连接超时，默认10s。 */
  ProxyConnectTimeout?: number;
  /** WAF与源站的读超时时间，默认300s。 */
  ProxyReadTimeout?: number;
  /** WAF与源站的写超时时间，默认300s。 */
  ProxySendTimeout?: number;
  /** WAF回源时的SNI类型。0：关闭SNI，不配置client_hello中的server_name1：开启SNI，client_hello中的server_name为防护域名2：开启SNI，SNI为域名回源时的源站域名3：开启SNI，SNI为自定义域名 */
  SniType?: number;
  /** SniType为3时，需要填此参数，表示自定义的SNI； */
  SniHost?: string;
  /** 是否开启XFF重置。0：关闭 1：开启 */
  XFFReset?: number;
  /** 域名备注信息 */
  Note?: string;
  /** 自定义回源Host。默认为空字符串，表示使用防护域名作为回源Host。 */
  UpstreamHost?: string;
  /** 是否开启缓存。 0：关闭 1：开启 */
  ProxyBuffer?: number;
  /** 是否开启拨测。 0: 禁用拨测 1: 启用拨测。默认启用拨测 */
  ProbeStatus?: number;
  /** 国密选项。0：不开启国密 1：在原有TLS选项的基础上追加支持国密 2：开启国密并仅支持国密客户端访问 */
  GmType?: number;
  /** 国密证书类型。0：无国密证书 1：证书来源为自有国密证书 2：证书来源为托管国密证书 */
  GmCertType?: number;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的证书链 */
  GmCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的私钥 */
  GmPrivateKey?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书 */
  GmEncCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书的私钥 */
  GmEncPrivateKey?: string;
  /** GmCertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  GmSSLId?: string;
  /** 回源策略。枚举值：0：负载均衡回源（默认值）1：分流回源2：五元组精准回源，每个服务端口通过 UpstreamIps 单独配置回源 IP。仅高级版及以上可用，且仅支持 IP 回源 */
  UpstreamPolicy?: number;
  /** 分流回源时生效，分流回源的规则。 */
  UpstreamRules?: UpstreamRule[];
  /** 业务场景。0：默认值，表示常规业务场景 1：大模型业务场景 */
  UseCase?: number;
  /** gzip开关。0：关闭 1：默认值，打开。 */
  Gzip?: number;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface AddSpartaProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchOperateUserSignatureRulesRequest {
  /** 域名 */
  Domain: string;
  /** 0:关闭，1:开启，2:仅观察 */
  Status: string;
  /** 如果SelectedAll为true，则表示反选的规则，否则表示手动选择的规则ID */
  RuleIds?: string[];
  /** 仅观察原因 */
  Reason?: number;
  /** 是否全选 */
  SelectedAll?: boolean;
  /** 过滤 */
  Filters?: FiltersItemNew[];
}

declare interface BatchOperateUserSignatureRulesResponse {
  /** 操作结果 */
  CommonRsp?: CommonRspData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAccessExportRequest {
  /** 客户要查询的日志主题ID，每个客户都有对应的一个主题 */
  TopicId: string;
  /** 要查询的日志的起始时间，Unix时间戳，单位ms */
  From: number;
  /** 要查询的日志的结束时间，Unix时间戳，单位ms */
  To: number;
  /** 日志导出检索语句 */
  Query: string;
  /** 日志导出数量，最大值100w */
  Count: number;
  /** 日志导出数据格式。json，csv，默认为json */
  Format?: string;
  /** 日志导出时间排序。desc，asc，默认为desc */
  Order?: string;
}

declare interface CreateAccessExportResponse {
  /** 日志导出ID。 */
  ExportId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAndUpdateBatchCCRuleRequest {
  /** 名称 */
  Name: string;
  /** 规则ID，新增时填0 */
  RuleId: number;
  /** 状态 */
  Status: number;
  /** 高级模式（是否使用Session检测），0表示不启用，1表示启用 */
  Advance: string;
  /** CC检测阈值 */
  Limit: string;
  /** CC检测周期 */
  Interval: string;
  /** 动作，20表示观察，21表示人机识别，22表示拦截，23表示精准拦截，26表示精准人机识别，27表示JS校验 */
  ActionType: string;
  /** 优先级 */
  Priority: number;
  /** 动作有效时间 */
  ValidTime: number;
  /** 检测Url */
  Url?: string;
  /** url长度 */
  Length?: number;
  /** 匹配方法，0表示等于，1表示前缀匹配，2表示包含，3表示不等于，6表示后缀匹配，7表示不包含 */
  MatchFunc?: number;
  /** CC的匹配条件JSON序列化的字符串，示例：[{"key":"Method","args":["=R0VU"],"match":"0","encodeflag":true}] Key可选值为 Method、Post、Referer、Cookie、User-Agent、CustomHeader、CaptchaRisk、CaptchaDeviceRisk、CaptchaScore match可选值为，当Key为Method的时候可选值为0（等于）、3（不等于）。 Key为Post的时候可选值为0（等于）、3（不等于），Key为Cookie的时候可选值为0（等于）、2（包含），3（不等于）、7（不包含）、 当Key为Referer的时候可选值为0（等于）、3（不等于）、1（前缀匹配）、6（后缀匹配）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）， 当Key为Cookie的时候可选值为0（等于）、3（不等于）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）， 当Key为User-Agent的时候可选值为0（等于）、3（不等于）、1（前缀匹配）、6（后缀匹配）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）， 当Key为CustomHeader的时候可选值为0（等于）、3（不等于）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）。 Key为IPLocation时，可选值为13（属于）、14（不属于）。 Key为CaptchaRisk时，可选值为0（等于）、3（不等于）、13（属于）、14（不属于）、12（存在）、5（不存在）。 Key为CaptchaDeviceRisk时，可选值为0（等于）、3（不等于）、13（属于）、14（不属于）、12（存在）、5（不存在）。 Key为CaptchaScore时，可选值为15（数值等于）、16（数值不等于）、17（数值大于）、18（数值小于）、19（数值大于等于）、20（数值小于等于）、12（存在）、5（不存在）。args用来表示匹配内容，需要设置encodeflag为true，当Key为Post、Cookie、CustomHeader时，用等号=来分别串接Key和Value，并分别用Base64编码，类似YWJj=YWJj。当Key为Referer、User-Agent时，用等号=来串接Value，类似=YWJj。 */
  OptionsArr?: string;
  /** waf版本，sparta-waf或者clb-waf */
  Edition?: string;
  /** 操作类型 */
  Type?: number;
  /** 添加规则的来源事件id */
  EventId?: string;
  /** 规则需要启用的SessionID */
  SessionApplied?: number[];
  /** 限频方式 */
  LimitMethod?: string;
  /** 配置方式的逻辑操作符，and或者or */
  LogicalOp?: string;
  /** cel表达式 */
  CelRule?: string;
  /** 动作灰度比例，默认值100 */
  ActionRatio?: number;
  /** 页面ID */
  PageId?: string;
  /** 批量规则配置的域名 */
  Domains?: string[];
  /** 批量规则配置的防护组 */
  GroupIds?: number[];
  /** 定时生效类型 */
  JobType?: string;
  /** 定时生效配置 */
  JobDateTime?: JobDateTime;
  /** 定时生效类型：month or week */
  CronType?: string;
  /** 过期时间 */
  ExpireTime?: number;
}

declare interface CreateAndUpdateBatchCCRuleResponse {
  /** cc规则id */
  RuleId?: number;
  /** 响应数据 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAreaBanRuleRequest {
  /** 需要修改的域名 */
  Domain: string;
  /** 需要新增的封禁地域 */
  Areas: Area[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 地域信息的语言，支持cn、en，默认为中文cn */
  Lang: string;
}

declare interface CreateAreaBanRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBatchIpAccessControlRequest {
  /** IP参数列表 */
  IpList: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** IP黑白名单类型，40表示白名单，42表示黑名单 */
  ActionType: number;
  /** 防护对象组ID列表，如果绑定的是防护对象组，和Domains参数二选一 */
  GroupIds?: number[];
  /** 域名列表，如果绑定的是批量域名，和GroupIds参数二选一 */
  Domains?: string[];
  /** 备注 */
  Note?: string;
}

declare interface CreateBatchIpAccessControlResponse {
  /** 添加失败的域名列表，如果非空则表示有域名添加失败，整个批量规则添加失败，否则则表示批量规则添加成功。 */
  Failed?: BatchDomainResult[];
  /** 添加成功的批量规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDealsRequest {
  /** 计费下单入参 */
  Goods: CreateDealsGoods[];
}

declare interface CreateDealsResponse {
  /** 计费下单响应结构体 */
  Data?: DealData;
  /** 1:成功，0:失败 */
  Status?: number;
  /** 返回message */
  ReturnMessage?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateExportRequest {
  /** 日志主题ID，可以通过DescribeTopics接口获取,访问日志主题ID和攻击日志主题ID方式不同，注意DescribeTopics接口使用方法 */
  TopicId: string;
  /** 日志导出数量, 最大值5000万 */
  Count: number;
  /** 日志导出检索语句，需要进行base64编码,不支持[SQL语句] */
  Query: string;
  /** 日志导出起始时间，毫秒时间戳 */
  From: number;
  /** 日志导出结束时间，毫秒时间戳 */
  To: number;
  /** 日志导出时间排序。desc，asc，默认为desc */
  Order?: string;
  /** 日志导出数据格式。json，csv，默认为json */
  Format?: string;
  /** 语法规则, 默认值为0。0：Lucene语法，1：CQL语法。 */
  SyntaxRule?: number;
  /** 导出字段 */
  DerivedFields?: string[];
}

declare interface CreateExportResponse {
  /** 日志导出ID。 */
  ExportId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateHostRequest {
  /** 防护域名配置信息。内网负载均衡器必须携带对应的NumericalVpcId。 */
  Host: HostRecord;
  /** 实例id */
  InstanceID?: string;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface CreateHostResponse {
  /** 新增防护域名ID */
  DomainId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateIpAccessControlRequest {
  /** 具体域名如：test.qcloudwaf.com全局域名为：global */
  Domain: string;
  /** ip参数列表 */
  IpList: string[];
  /** IP黑白名单类型，40表示白名单，42表示黑名单 */
  ActionType: number;
  /** valid_ts为有效日期，值为秒级时间戳（（如1680570420代表2023-04-04 09:07:00）） */
  ValidTS?: number;
  /** 实例Id */
  InstanceId?: string;
  /** WAF实例类型，sparta-waf表示SAAS型WAF，clb-waf表示负载均衡型WAF */
  Edition?: string;
  /** 可选值为：batch（批量添加）、bot（BOT流量分析中的BOT详情列表中添加时）、cc（在攻击日志列表中对攻击类型为CC的IP添加时）、custom（非批量添加时的默认值） */
  SourceType?: string;
  /** 备注 */
  Note?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行，JobType为空时，永久生效 */
  JobType?: string;
  /** 定时配置详情 */
  JobDateTime?: JobDateTime;
}

declare interface CreateIpAccessControlResponse {
  /** 新增的规则对应的ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateOwaspWhiteRuleRequest {
  /** 规则名称 */
  Name: string;
  /** 域名 */
  Domain: string;
  /** 规则匹配策略列表 */
  Strategies: Strategy[];
  /** 加白的规则ID列表 */
  Ids: number[];
  /** 加白的类型，0:按照特定规则ID加白, 1:按照规则类型加白 */
  Type: number;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime: number;
  /** 规则状态，0：关闭、1：开启，默认为开启 */
  Status?: number;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface CreateOwaspWhiteRuleResponse {
  /** 规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePostCKafkaFlowRequest {
  /** 投递的CKafka所在区域 */
  CKafkaRegion: string;
  /** 客户的CKafka 实例ID */
  CKafkaID: string;
  /** 支撑环境是IP:PORT，外网环境是domain:PORT */
  Brokers: string;
  /** 默认为none，支持snappy、gzip和lz4压缩，推荐snappy */
  Compression: string;
  /** 1-外网TGW，2-支撑环境，默认为支撑环境 */
  VipType: number;
  /** 1-访问日志，2-攻击日志，默认为访问日志 */
  LogType: number;
  /** 主题名称，默认不传或者传空字符串，默认值为waf_post_access_log */
  Topic: string;
  /** kafka集群的版本号 */
  KafkaVersion: string;
  /** 是否开启SASL校验，默认不开启，0-关闭，1-开启 */
  SASLEnable?: number;
  /** SASL用户名 */
  SASLUser?: string;
  /** SASL密码 */
  SASLPassword?: string;
  /** 开启访问日志某些字段是否投递 */
  WriteConfig?: FieldWriteConfig;
}

declare interface CreatePostCKafkaFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePostCLSFlowRequest {
  /** 投递的CLS所在区域，默认为ap-shanghai */
  CLSRegion?: string;
  /** 投递的CLS所在日志集合名称，默认为 waf_post_logset */
  LogsetName?: string;
  /** 1-访问日志，2-攻击日志，默认为访问日志。 */
  LogType?: number;
  /** 投递的CLS所在日志主题的名称，默认为 waf_post_logtopic */
  LogTopicName?: string;
}

declare interface CreatePostCLSFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProtectGroupRequest {
  /** 防护对象组名称 */
  Name: string;
  /** 防护对象组的应用范围 */
  Domains: string[];
  /** 防护对象组备注 */
  Remark?: string;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface CreateProtectGroupResponse {
  /** 防护对象组的ID */
  GroupId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRateLimitV2Request {
  /** 域名 */
  Domain: string;
  /** 规则名 */
  Name: string;
  /** 规则优先级 */
  Priority: number;
  /** 规则开关，0关闭，1开启 */
  Status: number;
  /** 限流窗口 */
  LimitWindow: LimitWindow;
  /** 支持API或Domain，如果是基于API，则LimitPaths不能为空，否则LimitPaths为空 */
  LimitObject: string;
  /** 限流策略，0:观察,1:拦截，2:人机 */
  LimitStrategy: number;
  /** 限流方法 */
  LimitMethod?: LimitMethod;
  /** 限流路径列表 */
  LimitPaths?: LimitPath;
  /** 限流Headers */
  LimitHeaders?: LimitHeader[];
  /** 基于Header参数名限流 */
  LimitHeaderName?: LimitHeaderName;
  /** 基于Get参数名限流 */
  GetParamsName?: MatchOption;
  /** 基于Get参数值限流 */
  GetParamsValue?: MatchOption;
  /** 基于Post参数名限流 */
  PostParamsName?: MatchOption;
  /** 基于Post参数值限流 */
  PostParamsValue?: MatchOption;
  /** 基于IP归属地限流 */
  IpLocation?: MatchOption;
  /** 重定向信息,当LimitStrategy为重定向时，此字段必填 */
  RedirectInfo?: RedirectInfo;
  /** 拦截页面,0表示429，否则填写blockPageID */
  BlockPage?: number;
  /** 限流对象来源，0：手动填写，1：API资产 */
  ObjectSrc?: number;
  /** 是否共享配额，只有当对象为URL时有效，false表示URL独享配额，true表示所有URL共享配额 */
  QuotaShare?: boolean;
  /** 路径选项,可配置每个路径的请求方法 */
  PathsOption?: PathItem[];
  /** 限流执行顺序，0：默认情况，限流优先，1：安全防护优先 */
  Order?: number;
  /** 统一匹配条件列表，复用ACL自定义策略结构，条件数量上限10条。MatchConditions非空时引擎只走新字段 */
  MatchConditions?: Strategy[];
  /** 条件间逻辑：and(默认)/or */
  ConditionLogic?: string;
}

declare interface CreateRateLimitV2Response {
  /** 操作结果 */
  BaseInfo?: RateLimitCommonRsp;
  /** 创建规则的ruleID */
  LimitRuleID?: number;
  /** 所属域名 */
  Domain?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAccessExportRequest {
  /** 日志导出ID */
  ExportId: string;
  /** 日志主题 */
  TopicId: string;
}

declare interface DeleteAccessExportResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAntiFakeUrlRequest {
  /** 域名 */
  Domain: string;
  /** Id */
  Id: number;
}

declare interface DeleteAntiFakeUrlResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAntiInfoLeakRuleRequest {
  /** 域名 */
  Domain: string;
  /** 规则id */
  RuleId: number;
}

declare interface DeleteAntiInfoLeakRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAttackDownloadRecordRequest {
  /** 下载任务记录唯一标记 */
  Id: number;
}

declare interface DeleteAttackDownloadRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAttackWhiteRuleRequest {
  /** 规则序号组 */
  Ids: number[];
  /** 用户域名 */
  Domain: string;
}

declare interface DeleteAttackWhiteRuleResponse {
  /** 删除失败的规则序号组 */
  FailIds?: number[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBatchCustomRuleRequest {
  /** 数据类型 "custom-rule"-自定义规则、"custom-white-rule"-精准白名单 */
  DataType: string;
  /** 0-指定Id删除、1-删除全部（除部分排除的Id） */
  IsDeleteAll: number;
  /** 具体Ids 由IsDeleteAll而定 */
  Ids: number[];
  /** 筛选条件 */
  Filters: FiltersItemNew[];
}

declare interface DeleteBatchCustomRuleResponse {
  /** 操作成功 */
  Res?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBatchCustomWhiteRuleRequest {
  /** 要删除的规则ID列表 */
  Ids: number[];
}

declare interface DeleteBatchCustomWhiteRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBatchIpAccessControlRequest {
  /** 规则ID列表，支持批量删除，可通过查询批量IP黑白名单接口（DescribeBatchIpAccessControl）获取或在控制台查看 */
  Ids?: number[];
}

declare interface DeleteBatchIpAccessControlResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBlockPageRequest {
  /** 拦截页面的Id */
  Id: number;
}

declare interface DeleteBlockPageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBotSceneUCBRuleRequest {
  /** 域名 */
  Domain: string;
  /** 自定义规则ID */
  RuleId: string;
  /** 1.BOT全局白名单处调用时，传"global";2.BOT场景配置时，传具体的场景ID */
  SceneId: string;
}

declare interface DeleteBotSceneUCBRuleResponse {
  /** 正常情况下为null */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCCRuleRequest {
  /** 域名 */
  Domain: string;
  /** 规则名称 */
  Name: string;
  /** clb-waf或者sparta-waf */
  Edition?: string;
  /** 规则Id */
  RuleId?: number;
}

declare interface DeleteCCRuleResponse {
  /** 删除结果信息，正常情况下为null */
  Data?: string;
  /** 操作的规则Id */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCustomRuleRequest {
  /** 删除的域名 */
  Domain: string;
  /** 删除的规则ID，可通过查询自定义规则列表接口（DescribeCustomRuleList）获取或在控制台查看说明：支持批量删除，多个规则ID用英文逗号分隔与DomainRuleIdList二选一，优先使用DomainRuleIdList */
  RuleId: string;
  /** WAF的版本，clb-waf代表负载均衡WAF、sparta-waf代表SaaS WAF，默认是sparta-waf。 */
  Edition?: string;
  /** 批量删除的规则列表说明：支持跨域名批量删除，每个元素指定域名和规则ID。如果不为空则忽略Domain和RuleId字段 */
  DomainRuleIdList?: DomainRuleId[];
}

declare interface DeleteCustomRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCustomWhiteRuleRequest {
  /** 删除的域名 */
  Domain: string;
  /** 删除的规则ID */
  RuleId: number;
}

declare interface DeleteCustomWhiteRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDomainWhiteRulesRequest {
  /** 需要删除的规则域名 */
  Domain?: string;
  /** 需要删除的白名单规则 */
  Ids?: number[];
}

declare interface DeleteDomainWhiteRulesResponse {
  /** 删除结果信息，正常情况下为null */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteExportRequest {
  /** 日志导出ID，可以通过DescribeExports接口获取 */
  ExportId: string;
}

declare interface DeleteExportResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteHostRequest {
  /** 删除的域名列表 */
  HostsDel: HostDel[];
}

declare interface DeleteHostResponse {
  /** 域名删除结果。Code表示状态码，Message表示详细信息。 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteIpAccessControlRequest {
  /** 域名，当操作对象为全局规则时，Domain参数应填写为"global" */
  Domain: string;
  /** 删除的ip数组 */
  Items: string[];
  /** 若IsId字段为True，则Items列表元素需为Id，否则为IP */
  IsId?: boolean;
  /** 是否删除对应的域名下的所有黑/白IP名单，true表示全部删除，false表示只删除指定ip名单 */
  DeleteAll?: boolean;
  /** 数据来源，'batch'表示批量黑白名单规则，空/不传表示单域名黑白名单规则 */
  SourceType?: string;
  /** IP黑白名单类型，40为IP白名单，42为IP黑名单 */
  ActionType?: number;
}

declare interface DeleteIpAccessControlResponse {
  /** 删除失败的条目 */
  FailedItems?: string;
  /** 删除失败的条目数 */
  FailedCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteIpAccessControlV2Request {
  /** 域名，当操作对象为全局规则时，Domain参数应填写为"global" */
  Domain: string;
  /** 规则ID列表，支持批量删除，在DeleteAll参数为true的时候可以不传 */
  RuleIds?: number[];
  /** 是否删除对应的域名下的所有黑/白IP名单，true表示全部删除，false表示只删除指定IP名单，批量防护不支持 */
  DeleteAll?: boolean;
  /** 数据来源，'batch'表示批量黑白名单规则，'custom'或空/不传表示单域名黑白名单规则 */
  SourceType?: string;
  /** IP黑白名单类型，40为IP白名单，42为IP黑名单，在DeleteAll为true的时候必传此参数 */
  ActionType?: number;
}

declare interface DeleteIpAccessControlV2Response {
  /** 在批量删除的时候表示删除失败的条数 */
  FailedCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLLMContentRuleRequest {
  /** Id列表 */
  Ids: string[];
  /** 域名 */
  Domain?: string;
}

declare interface DeleteLLMContentRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLLMKeywordLibraryRequest {
  /** 要删除的词库 id 列表 */
  Ids?: string[];
}

declare interface DeleteLLMKeywordLibraryResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLLMSdkAccessRequest {
  /** 要删除的应用id */
  Domain: string;
}

declare interface DeleteLLMSdkAccessResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteOwaspRuleStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则ID列表 */
  RuleIDs: string[];
}

declare interface DeleteOwaspRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteOwaspWhiteRuleRequest {
  /** 规则白名单ID列表，可通过 [DescribeOwaspWhiteRule](https://cloud.tencent.com/document/product/627/122155) 接口获取 */
  Ids: number[];
  /** 域名 */
  Domain: string;
}

declare interface DeleteOwaspWhiteRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProtectGroupDomainRequest {
  /** 防护对象组ID */
  GroupId: number;
  /** 解除绑定的域名 */
  Domain: string;
}

declare interface DeleteProtectGroupDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProtectGroupRequest {
  /** 防护对象组ID列表，支持批量删除 */
  GroupIds?: number[];
}

declare interface DeleteProtectGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRateLimitsV2Request {
  /** 域名 */
  Domain: string;
  /** 要删除的限流ID列表 */
  LimitRuleIds: number[];
}

declare interface DeleteRateLimitsV2Response {
  /** 操作结果 */
  BaseInfo?: RateLimitCommonRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteResponsePageRequest {
  /** 响应页面的Id */
  Id: number;
}

declare interface DeleteResponsePageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSessionRequest {
  /** 域名 */
  Domain: string;
  /** clb-waf 或者 sparta-waf */
  Edition?: string;
  /** 要删除的SessionID */
  SessionID?: number;
}

declare interface DeleteSessionResponse {
  /** 结果 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSpartaProtectionRequest {
  /** 域名列表 */
  Domains: string[];
  /** 必填项。域名所属实例ID */
  InstanceID: string;
  /** 实例类型 */
  Edition?: string;
}

declare interface DeleteSpartaProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessExportsRequest {
  /** 客户要查询的日志主题ID，每个客户都有对应的一个主题 */
  TopicId: string;
  /** 分页的偏移量，默认值为0 */
  Offset?: number;
  /** 分页单页限制数目，默认值为20，最大值100 */
  Limit?: number;
}

declare interface DescribeAccessExportsResponse {
  /** 日志导出ID。 */
  TotalCount?: number;
  /** 日志导出列表 */
  Exports?: ExportAccessInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessFastAnalysisRequest {
  /** 要查询的日志的起始时间，Unix时间戳，单位ms */
  From: number;
  /** 要查询的日志的结束时间，Unix时间戳，单位ms */
  To: number;
  /** 查询语句，语句长度最大为4096，由于本接口是分析接口，如果无过滤条件，必须传 * 表示匹配所有，参考CLS的分析统计语句的文档 */
  Query: string;
  /** 需要分析统计的字段名 */
  FieldName: string;
  /** 客户要查询的日志主题ID，每个客户都有对应的一个主题 */
  TopicId?: string;
  /** 排序字段,升序asc,降序desc，默认降序desc */
  Sort?: string;
  /** 返回的top数，默认返回top5 */
  Count?: number;
}

declare interface DescribeAccessFastAnalysisResponse {
  /** 注意：此字段可能返回 null，表示取不到有效值 */
  FieldValueRatioInfos?: AccessFieldValueRatioInfo[];
  /** 日志条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessHistogramRequest {
  /** 老版本查询的日志主题ID，新版本传空字符串即可可通过查询日志主题列表接口 DescribeTopics 获取或在控制台查看 */
  TopicId: string;
  /** 要查询的日志的起始时间，Unix时间戳，单位ms */
  From: number;
  /** 要查询的日志的结束时间，Unix时间戳，单位ms */
  To: number;
  /** 查询语句，语句长度最大为4096 */
  Query: string;
  /** 柱状图间隔时间差，单位ms */
  Interval?: number;
}

declare interface DescribeAccessHistogramResponse {
  /** 柱状图间隔时间差，单位ms */
  Interval?: number;
  /** 满足条件的日志条数 */
  TotalCount?: number;
  /** 注意：此字段可能返回 null，表示取不到有效值 */
  HistogramInfos?: AccessHistogramItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessIndexRequest {
}

declare interface DescribeAccessIndexResponse {
  /** 是否生效，true表示生效，false表示未生效 */
  Status?: boolean;
  /** 索引配置信息 */
  Rule?: AccessRuleInfo;
  /** 索引修改时间，初始值为索引创建时间。 */
  ModifyTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAfterPayInstancesRequest {
  /** 偏移量 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 过滤数组 */
  Filters?: FiltersItemNew[];
  /** 释放延期标识 */
  FreeDelayFlag?: number;
}

declare interface DescribeAfterPayInstancesResponse {
  /** 总数 */
  Total?: number;
  /** 后付费实例列表（结构与 DescribeInstances 的 InstanceInfo 一致，全量返回实例字段含各类套餐包信息，额外填充 LLMTokenUsage） */
  Instances?: AfterPayInstanceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAntiFakeRulesRequest {
  /** 域名 */
  Domain: string;
  /** 偏移 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 过滤数组,name可以是如下的值： RuleID,ParamName,Url,Action,Method,Source,Status */
  Filters?: FiltersItemNew[];
  /** asc或者desc */
  Order?: string;
  /** 目前支持根据create_time、modify_time、id排序 */
  By?: string;
}

declare interface DescribeAntiFakeRulesResponse {
  /** 总数 */
  Total?: number;
  /** 返回值 */
  Data?: CacheUrlItems[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAntiInfoLeakageRulesRequest {
  /** 域名 */
  Domain: string;
  /** 翻页支持，读取偏移 */
  Offset?: number;
  /** 翻页支持，读取长度限制 */
  Limit?: number;
  /** 排序方式，asc或者desc */
  Order?: string;
  /** 过滤器,可以允许如下的值：RuleId,Match_field,Name,Action,Status */
  Filters?: FiltersItemNew[];
}

declare interface DescribeAntiInfoLeakageRulesResponse {
  /** 记录条数 */
  Total?: number;
  /** 规则列表 */
  RuleList?: DescribeAntiLeakageItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiAggregateTopNRequest {
  /** 域名 */
  Domain: string;
  /** 需要的Top数，默认5， 最大值100 */
  TopN: number;
  /** 开始时间 */
  StartTs: number;
  /** 结束时间 */
  EndTs: number;
  /** 需要查询TOP的维度名 */
  Dimension: string;
  /** 过滤条件 */
  Filters?: BotDataFilter[];
  /** 是否查询全域名的三个特殊图标 */
  GlobalFlag?: boolean;
}

declare interface DescribeApiAggregateTopNResponse {
  /** topN结果 */
  Data?: BotTopItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiDetailRequest {
  /** 域名 */
  Domain: string;
  /** Api名称 */
  ApiName: string;
  /** 请求方法 */
  Method: string;
  /** 是否仅查询敏感的，1表示查询，0表示不查询 */
  IsSensitive?: number;
  /** 是否仅查询泛化的，1表示查询，0表示不查询 */
  IsPan?: number;
}

declare interface DescribeApiDetailResponse {
  /** 请求样例，json字符串格式 */
  Log?: string;
  /** 完整请求样例 */
  FullReqLog?: string;
  /** 请求参数样例列表 */
  ParameterList?: ApiParameterType[];
  /** 当前场景标签 */
  Scene?: string;
  /** 敏感字段 */
  SensitiveFields?: string[];
  /** 7天内是否活跃 */
  IsActive?: boolean;
  /** 访问ip数 */
  IpCount?: number;
  /** 访问地域数量 */
  RegionCount?: number;
  /** 关联事件数 */
  EventCount?: number;
  /** 涉敏数据条数 */
  SensitiveCount?: number;
  /** 风险等级 */
  Level?: number;
  /** 响应体 */
  RspLog?: string;
  /** 昨日访问峰值QPS */
  MaxQPS?: number;
  /** 历史样例 */
  ApiDetailSampleHistory?: ApiDetailSampleHistory[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiListVersionTwoRequest {
  /** 域名 */
  Domain: string;
  /** 页面索引，第几页 */
  PageIndex: number;
  /** 页面大小 */
  PageSize: number;
  /** 过滤条件 */
  Filters?: ApiDataFilter[];
  /** 排序方法，1 升序，-1 降序 */
  Sort?: string[];
  /** 是否进行总数查询 */
  NeedTotalCount?: boolean;
  /** 查询开始时间 */
  StartTs?: number;
  /** 查询结束时间 */
  EndTs?: number;
}

declare interface DescribeApiListVersionTwoResponse {
  /** api资产列表 */
  Data?: ApiAsset[];
  /** 总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiSecEventDetailRequest {
  /** 域名 */
  Domain?: string;
  /** API安全事件ID */
  EventId?: string;
}

declare interface DescribeApiSecEventDetailResponse {
  /** 事件描述信息 */
  Description?: string;
  /** 事件基本信息 */
  EventInfo?: ApiEvent;
  /** 攻击源详情 */
  AttackSource?: ApiSecAttackSource[];
  /** 变更历史 */
  ChangeHistory?: ApiSecEventChange[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiSecEventListRequest {
  /** 域名 */
  Domain: string;
  /** 是否查询数量，默认不查询，为true则进行查询 */
  NeedTotalCount?: boolean;
  /** 过滤条件 */
  Filters?: ApiDataFilter[];
  /** 查询当前的页 */
  PageIndex?: number;
  /** 每一页显示多少条数据 */
  PageSize?: number;
  /** 排序，第一个元素为排序的key，第二个元素为排序规则，其中1 为升序排列，而-1 是用于降序排列 */
  Sort?: string[];
  /** 查询开始时间 */
  StartTs?: number;
  /** 查询结束时间 */
  EndTs?: number;
}

declare interface DescribeApiSecEventListResponse {
  /** 事件列表 */
  Data?: ApiEvent[] | null;
  /** 事件总数 */
  Total?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiSecSensitiveRuleListRequest {
  /** 域名 */
  Domain: string;
  /** 是否查询api提取规则策略，true表示查询 */
  IsQueryApiExtractRule?: boolean;
  /** 是否查询api鉴权规则 */
  IsQueryApiPrivilegeRule?: boolean;
  /** 是否查询api场景规则 */
  IsQueryApiSceneRule?: boolean;
  /** 查询鉴权配置的时候，该rule只返回鉴权配置的规则 */
  RuleName?: string;
  /** 是否查询api自定义事件规则 */
  IsQueryApiCustomEventRule?: boolean;
  /** 是否查询无效api排除策略 */
  IsQueryApiExcludeRule?: boolean;
  /** 是否查询敏感数据加白规则 */
  IsQueryApiSensitiveWhiteRule?: boolean;
}

declare interface DescribeApiSecSensitiveRuleListResponse {
  /** api敏感规则列表 */
  Data?: ApiSecSensitiveRule[] | null;
  /** 规则数量 */
  Total?: number | null;
  /** 自定义敏感检测规则总开关 */
  Status?: number;
  /** 非内置规则的rulename列表 */
  RuleNameList?: string[] | null;
  /** api提取规则列表 */
  ApiExtractRule?: ApiSecExtractRule[] | null;
  /** api鉴权规则列表 */
  ApiSecPrivilegeRule?: ApiSecPrivilegeRule[] | null;
  /** api场景规则列表 */
  ApiSecSceneRule?: ApiSecSceneRule[] | null;
  /** 自定义事件规则 */
  ApiSecCustomEventRule?: ApiSecCustomEventRule[] | null;
  /** 无效api排除规则列表 */
  ApiExcludeRule?: ApiSecExcludeRule[] | null;
  /** 敏感数据加白规则列表 */
  ApiSecSensitiveWhiteRule?: ApiSecSensitiveWhiteRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAreaBanAreasRequest {
  /** 需要查询的域名 */
  Domain: string;
}

declare interface DescribeAreaBanAreasResponse {
  /** 回包内容 */
  Data?: DescribeAreaBanAreasRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAreaBanRuleRequest {
  /** 需要查询的域名 */
  Domain: string;
}

declare interface DescribeAreaBanRuleResponse {
  /** 规则内容 */
  Data?: AreaBanRule;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAreaBanSupportAreasRequest {
}

declare interface DescribeAreaBanSupportAreasResponse {
  /** 地域封禁的地域列表，要解析成json后使用 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAttackOverviewRequest {
  /** 查询开始时间 */
  FromTime: string;
  /** 查询结束时间 */
  ToTime: string;
  /** 客户的Appid */
  Appid?: number;
  /** 被查询的域名 */
  Domain?: string;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
}

declare interface DescribeAttackOverviewResponse {
  /** 访问请求总数 */
  AccessCount?: number;
  /** Web攻击总数 */
  AttackCount?: number;
  /** 访问控制总数 */
  ACLCount?: number;
  /** CC攻击总数 */
  CCCount?: number;
  /** Bot攻击总数 */
  BotCount?: number;
  /** api资产总数 */
  ApiAssetsCount?: number;
  /** api风险事件数量 */
  ApiRiskEventCount?: number;
  /** 黑名单总数 */
  IPBlackCount?: number;
  /** 防篡改总数 */
  TamperCount?: number;
  /** 信息泄露总数 */
  LeakCount?: number;
  /** API风险事件周环比 */
  ApiRiskEventCircleCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAttackTypeRequest {
  /** 起始时间 */
  FromTime: string;
  /** 结束时间 */
  ToTime: string;
  /** 兼容Host，逐步淘汰Host字段 */
  Host?: string;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
  /** 域名过滤，不传则不过滤，用于替代Host字段，逐步淘汰Host */
  Domain?: string;
}

declare interface DescribeAttackTypeResponse {
  /** 数量 */
  Piechart?: PiechartItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAttackWhiteRuleRequest {
  /** 需要查询的域名 */
  Domain: string;
  /** 分页 */
  Offset: number;
  /** 每页容量 */
  Limit: number;
  /** 排序的字段，支持user_id, signature_id, modify_time */
  By?: string;
  /** 排序方式 */
  Order?: string;
  /** 筛选条件，支持SignatureId, MatchContent */
  Filters?: FiltersItemNew[];
}

declare interface DescribeAttackWhiteRuleResponse {
  /** 规则总数 */
  Total?: number;
  /** 规则白名单列表 */
  List?: UserWhiteRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoDenyIPRequest {
  /** 域名 */
  Domain: string;
  /** 查询IP自动封禁状态 */
  Ip?: string;
  /** 计数标识 */
  Count?: number;
  /** 类别 */
  Category?: string;
  /** 有效时间最小时间戳 */
  VtsMin?: number;
  /** 有效时间最大时间戳 */
  VtsMax?: number;
  /** 创建时间最小时间戳 */
  CtsMin?: number;
  /** 创建时间最大时间戳 */
  CtsMax?: number;
  /** 偏移量 */
  Skip?: number;
  /** 限制条数 */
  Limit?: number;
  /** 策略名字 */
  Name?: string;
  /** 排序参数 */
  Sort?: string;
}

declare interface DescribeAutoDenyIPResponse {
  /** 查询IP封禁状态返回结果 */
  Data?: IpHitItemsData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBatchCustomRuleListRequest {
  /** 偏移量 */
  Offset: number;
  /** 页尺寸 */
  Limit: number;
  /** 排序字段"update_time"-更新时间、"expire_time"-过期时间、"sort_id"-优先级、"id"-规则Id、"create_time"-创建时间 */
  By: string;
  /** 排序类型desc-降序、asc-升序 */
  Order: string;
  /** 数据类型 "custom-rule"-自定义规则、"custom-white-rule"-精准白名单 */
  DataType: string;
  /** 筛选列表 */
  Filters: FiltersItemNew[];
}

declare interface DescribeBatchCustomRuleListResponse {
  /** 批量自定义规则列表数据 */
  Data?: BatchCustomRuleListData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBatchCustomWhiteRulesRequest {
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 页尺寸，默认为10 */
  Limit?: number;
  /** 排序字段"modify_time"-更新时间、"sort_id"-优先级、"id"-规则Id、"create_time"-创建时间，默认为update_time */
  By?: string;
  /** 排序类型desc-降序、asc-升序，默认为desc */
  Order?: string;
  /** 筛选列表，支持按照 ID：规则RuleId、Domain：生效的域名、Name：规则名称来筛选、ValidStatus：生效状态、Status：开关状态、TimerType：生效方式 */
  Filters?: FiltersItemNew[];
}

declare interface DescribeBatchCustomWhiteRulesResponse {
  /** 批量规则列表 */
  Data?: BatchCustomWhiteRule[];
  /** 总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBatchIpAccessControlRequest {
  /** 筛选条件，支持 ActionType（可选的值为40：白名单，42：黑名单），ValidStatus（可选的值0：全部，1：生效，2：过期），Ip，Domains（域名列表），GroupId（防护对象组ID），GroupName（防护对象组名），RuleId（规则ID），TimerType（生效方式，1：永久生效，2：定时生效，3：按周周期生效，4：按月周期生效） */
  Filters: FiltersItemNew[];
  /** 偏移 */
  OffSet?: number;
  /** 限制 */
  Limit?: number;
  /** 排序参数 */
  Sort?: string;
}

declare interface DescribeBatchIpAccessControlResponse {
  /** 输出 */
  Data?: BatchIpAccessControlData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBotIdRuleRequest {
  /** 域名 */
  Domain: string;
  /** 场景ID */
  SceneId: string;
  /** 规则ID */
  RuleId?: string;
  /** 规则名称 */
  BotId?: string;
  /** 风险等级筛选 */
  Level?: number[];
  /** 规则类型筛选"cbe-01": "爬虫型BOT", "cbe-02": "刷量型BOT", "cbe-03": "账号穷举型BOT", "cbe-04": "恶意扫描型BOT", "cbe-05": "DDoS型BOT", "cbe-06": "垃圾邮件发送型BOT", "cbe-07": "社交媒体自动化型BOT", "cbe-08": "竞争对手数据收集型BOT", "cbe-09": "恶意软件传播型BOT" */
  BotIdType?: string[];
  /** 规则开关-用于筛选: 0-全部 1-关闭 2-开启 */
  Status?: number;
  /** 动作类型-用于筛选 */
  RuleAction?: string[];
}

declare interface DescribeBotIdRuleResponse {
  /** 规则列表 */
  Data?: BotIdDetail[] | null;
  /** 符合条件的规则数量 */
  TotalCount?: number;
  /** Bot规则数量统计信息 */
  StatInfo?: BotIdStat;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBotSceneListRequest {
  /** 域名 */
  Domain: string;
  /** 每页数量 */
  Limit: number;
  /** 页码 */
  Offset: number;
  /** 场景模板类型，通过此下拉字段进行场景筛选。全部: all 登录: login 秒杀:seckill 爬内容：crawl 自定义: custom */
  BusinessType?: string[];
  /** 通过场景名称模糊搜索 */
  SceneName?: string;
  /** 是否只显示默认场景 */
  IsDefault?: boolean;
  /** 是否仅显示生效场景 */
  IsValid?: boolean;
  /** 要查询的场景id */
  SceneId?: string;
}

declare interface DescribeBotSceneListResponse {
  /** 符合筛选条件的场景数目 */
  TotalCount?: number;
  /** 当TotalCount为0时，返回空 */
  BotSceneList?: BotSceneInfo[];
  /** true-简易模式 */
  SimpleFlag?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBotSceneOverviewRequest {
  /** 域名 */
  Domain: string;
}

declare interface DescribeBotSceneOverviewResponse {
  /** BOT总开关 */
  Status?: boolean;
  /** 场景总数 */
  SceneCount?: number;
  /** 生效场景数 */
  ValidSceneCount?: number;
  /** 当前开启的、匹配范围为全局、优先级最高的场景 */
  CurrentGlobalScene?: GlobalSceneInfo;
  /** 自定义规则总数，不包括BOT白名单 */
  CustomRuleNums?: number;
  /** 图灵盾开关状态 */
  TldStatus?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBotSceneUCBRuleRequest {
  /** 域名 */
  Domain: string;
  /** 翻页组件的起始页 */
  Skip: number;
  /** 翻页组件的页数据条数 */
  Limit: number;
  /** 排序参数 */
  Sort: string;
  /** 1.BOT全局白名单处调用时，传"global";2.BOT场景配置处调用时，传具体的场景ID */
  SceneId: string;
  /** 需要过滤的动作 */
  Operate?: string;
  /** 需要过滤的规则名称 */
  Name?: string;
  /** 兼容老数据和新旧版前端 */
  VersionFlag?: string;
  /** 生效方式：0-全部 1-永久生效 2-定时生效 3-周粒度生效 4-月粒度生效 */
  TimerType?: number;
  /** 0-全部 1-生效中 2-已过期 */
  ValidStatus?: number;
  /** 规则id */
  RuleId?: string;
  /** batch表示批量规则、scene表示场景规则，不传表示全部 */
  Source?: string;
}

declare interface DescribeBotSceneUCBRuleResponse {
  /** 返回数据包 */
  Data?: DescribeBotUCBRuleRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCCAutoStatusRequest {
  /** 域名 */
  Domain: string;
}

declare interface DescribeCCAutoStatusResponse {
  /** 配置状态，0表示关闭，1表示开启 */
  AutoCCSwitch?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCCRuleListRequest {
  /** 需要查询的API所属的域名 */
  Domain: string;
  /** 偏移 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 目前支持根据ts_version排序 */
  By: string;
  /** 过滤数组,name可以是如下的值： RuleID,ParamName,Url,Action,Method,Source,Status */
  Filters?: FiltersItemNew[];
  /** asc或者desc */
  Order?: string;
}

declare interface DescribeCCRuleListResponse {
  /** 查询到的CC规则的列表 */
  Data?: CCRuleLists;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCCRuleRequest {
  /** 域名 */
  Domain: string;
  /** 页码 */
  Offset: number;
  /** 页的数目 */
  Limit: number;
  /** 排序参数 */
  Sort?: string;
  /** clb-waf 或者 sparta-waf */
  Edition?: string;
  /** 过滤条件 */
  Name?: string;
}

declare interface DescribeCCRuleResponse {
  /** 结果 */
  Data?: CCRuleData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCertificateVerifyResultRequest {
  /** 域名 */
  Domain: string;
  /** 证书类型，此参数和GmCertType不可同时为0。 0：不检测国际标准证书 1：证书来源为自有证书 2：证书来源为托管证书 */
  CertType?: number;
  /** CertType为1时，需要填充此参数，表示自有证书的证书链 */
  Certificate?: string;
  /** CertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  CertID?: string;
  /** CertType为1时，需要填充此参数，表示自有证书的私钥 */
  PrivateKey?: string;
  /** 国密证书类型，此参数和CertType不可同时为0。0：不检测国密证书 1：证书来源为自有国密证书 2：证书来源为托管国密证书 */
  GmCertType?: number;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的证书链 */
  GmCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的私钥 */
  GmPrivateKey?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书 */
  GmEncCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书的私钥 */
  GmEncPrivateKey?: string;
  /** GmCertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  GmSSLId?: string;
}

declare interface DescribeCertificateVerifyResultResponse {
  /** 状态码。0：证书正常310：证书异常311：证书过期312：证书即将过期 */
  Status?: number;
  /** 错误详情 */
  Detail?: string[];
  /** 过期时间 */
  NotAfter?: string;
  /** 证书是否改变。0：未变化1：有变化 */
  Changed?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCiphersDetailRequest {
}

declare interface DescribeCiphersDetailResponse {
  /** 加密套件信息 */
  Ciphers?: TLSCiphers[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomPageRequest {
  /** 过滤条件，支持Type、Source、ContentType、Mode进行过滤 */
  Filters?: FiltersItemNew[];
  /** 偏移 */
  Offset?: number;
  /** 容量 */
  Limit?: number;
}

declare interface DescribeCustomPageResponse {
  /** 用户自定义页面 */
  Pages?: CustomPageItem[];
  /** 此appid支持的自定义拦截页面数量上限 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomPageRuleRequest {
  /** 自定义页面ID */
  PageId: string;
  /** 支持Domain、RuleID进行过滤 */
  Filters?: FiltersItemNew[];
  /** 偏移 */
  Offset?: number;
  /** 容量 */
  Limit?: number;
}

declare interface DescribeCustomPageRuleResponse {
  /** 页面引用的规则列表 */
  RuleList?: CustomPageRuleItem[];
  /** 规则条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomRuleListRequest {
  /** 域名 */
  Domain: string;
  /** 偏移 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 过滤数组,name可以是如下的值： RuleID,RuleName,Match */
  Filters?: FiltersItemNew[];
  /** asc或者desc */
  Order?: string;
  /** exp_ts或者mod_ts */
  By?: string;
  /** 查询的域名列表,访问控制页面不用传 */
  DomainList?: string[];
}

declare interface DescribeCustomRuleListResponse {
  /** 规则详情 */
  RuleList?: DescribeCustomRulesRspRuleListItem[];
  /** 规则条数 */
  TotalCount?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomWhiteRuleRequest {
  /** 域名 */
  Domain: string;
  /** 偏移量 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 过滤数组,name可以是如下的值： RuleID,RuleName,Match */
  Filters?: FiltersItemNew[];
  /** asc或者desc */
  Order?: string;
  /** exp_ts或者mod_ts */
  By?: string;
}

declare interface DescribeCustomWhiteRuleResponse {
  /** 规则详情 */
  RuleList?: DescribeCustomRulesRspRuleListItem[];
  /** 规则条数 */
  TotalCount?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainCountInfoRequest {
}

declare interface DescribeDomainCountInfoResponse {
  /** 域名总数 */
  AllDomain?: number;
  /** 最近发现时间 */
  UpdateTime?: string;
  /** 接入域名总数 */
  WafDomainCount?: number;
  /** 剩下配额 */
  LeftDomainCount?: number;
  /** 开启防护域名数 */
  OpenWafDomain?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainDetailsClbRequest {
  /** 域名 */
  Domain: string;
  /** 域名id */
  DomainId: string;
  /** 实例id */
  InstanceId: string;
}

declare interface DescribeDomainDetailsClbResponse {
  /** clb域名详情 */
  DomainsClbPartInfo?: ClbDomainsInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainDetailsSaasRequest {
  /** 域名 */
  Domain: string;
  /** 域名id */
  DomainId: string;
  /** 实例id */
  InstanceId: string;
}

declare interface DescribeDomainDetailsSaasResponse {
  /** 域名详情 */
  DomainsPartInfo?: DomainsPartInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainRulesRequest {
  /** 需要查询的域名 */
  Domain?: string;
}

declare interface DescribeDomainRulesResponse {
  /** 规则列表详情 */
  Rules?: Rule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainVerifyResultRequest {
  /** 域名 */
  Domain: string;
  /** 实例id */
  InstanceID: string;
}

declare interface DescribeDomainVerifyResultResponse {
  /** 结果描述；如果可以添加返回空字符串 */
  Msg?: string;
  /** 检验状态：0表示可以添加，大于0为不能添加 */
  VerifyCode?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainWhiteRulesRequest {
  /** 需要查询的域名 */
  Domain: string;
  /** 请求的白名单匹配路径 */
  Url?: string;
  /** 翻到多少页 */
  Page?: number;
  /** 每页展示的条数 */
  Count?: number;
  /** 排序方式,desc表示降序，asc表示升序 */
  Sort?: string;
  /** 规则ID */
  RuleId?: string;
}

declare interface DescribeDomainWhiteRulesResponse {
  /** 规则列表 */
  RuleList?: RuleList[];
  /** 规则的数量 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDomainsRequest {
  /** 分页偏移量，取Limit整数倍。最小值为0，最大值= Total/Limit向上取整 */
  Offset: number;
  /** 返回域名的数量 */
  Limit: number;
  /** 过滤数组，过滤字段包括：Edition：实例版本，sparta-waf或clb-waf AlbType：七层接入类型细分，clb或tsegw或apisix或scf Domain：域名 DomainId：域名ID InstanceName：实例名称 InstanceId：实例ID FlowMode：流量接入模式，仅支持CLBWAF FlowCheckMode：流量体检模式，仅支持CLBWAF ClsStatus：日志开关 Status：WAF开关BotStatus：BOT开关 ApiStatus：API安全开关 Engine：引擎模式 UpstreamIP：源站IP，仅支持SAAS型WAF UpstreamDomain：源站域名，仅支持SAAS型WAF DomainState：域名状态，仅支持SAAS型WAF SgState：安全组状态，仅支持SAAS型WAF Label：分组标签，同时仅支持一种标签过滤 */
  Filters?: FiltersItemNew[];
}

declare interface DescribeDomainsResponse {
  /** 总数 */
  Total?: number;
  /** domain列表 */
  Domains?: DomainInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExportsRequest {
  /** 日志主题ID，可以通过DescribeTopics接口获取,访问日志主题ID和攻击日志主题ID方式不同，注意DescribeTopics接口使用方法 */
  TopicId: string;
  /** 分页的偏移量，默认值为0 */
  Offset?: number;
  /** 分页单页限制数目，默认值为20，最大值100 */
  Limit?: number;
}

declare interface DescribeExportsResponse {
  /** 日志导出列表 */
  Exports?: ExportInfo[];
  /** 总数目 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFindDomainListRequest {
  /** 分页 */
  Offset: number;
  /** 每页容量 */
  Limit: number;
  /** 过滤条件 */
  Key: string;
  /** 是否接入waf；传"1"返回接入域名的详情，传"0"返回未接入域名的详情，传""返回接入和未接入域名的详情 */
  IsWafDomain: string;
  /** 排序参数 */
  By?: string;
  /** 排序方式 */
  Order?: string;
}

declare interface DescribeFindDomainListResponse {
  /** 域名总数 */
  Total?: number;
  /** 域名信息列表 */
  List?: FindAllDomainDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFlowTrendRequest {
  /** 需要获取流量趋势的域名, all表示所有域名 */
  Domain: string;
  /** 起始时间戳，精度秒 */
  StartTs: number;
  /** 结束时间戳，精度秒 */
  EndTs: number;
}

declare interface DescribeFlowTrendResponse {
  /** 流量趋势数据 */
  Data: BotStatPointItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHistogramRequest {
  /** 起始时间 */
  FromTime: string;
  /** 结束时间 */
  ToTime: string;
  /** 聚类字段，ip为ip聚合，art为响应耗时聚合，url为url聚合，local为ip转化的城市聚合,qps为每秒请求数峰值的聚合，up为上行带宽峰值聚合，down为下行带峰值聚合 */
  QueryField: string;
  /** 条件，access为访问日志，attack为攻击日志 */
  Source: string;
  /** 兼容Host，逐步淘汰Host字段 */
  Host?: string;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
  /** 域名过滤，不传则不过滤，用于替代Host字段，逐步淘汰Host */
  Domain?: string;
}

declare interface DescribeHistogramResponse {
  /** 统计数据 */
  Histogram?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHostLimitRequest {
  /** 添加的域名 */
  Domain: string;
  /** 实例id */
  InstanceID?: string;
  /** 流量来源类型，'clb'表示CLB负载均衡，'apisix'表示自建网关（含Kong），'tsegw'表示TSE云原生网关 */
  AlbType?: string;
}

declare interface DescribeHostLimitResponse {
  /** 成功返回的状态码 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHostRequest {
  /** 域名 */
  Domain: string;
  /** 域名ID */
  DomainId: string;
  /** 实例ID */
  InstanceID?: string;
}

declare interface DescribeHostResponse {
  /** 域名详情 */
  Host?: HostRecord;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHostsRequest {
  /** 防护域名，如果是要查询某一具体的防护域名则传入此参数，要求是准确的域名，此参数不支持模糊搜索 */
  Domain?: string;
  /** 防护域名ID，如果是要查询某一具体的防护域名则传入此参数，要求是准确的域名ID，此参数不支持模糊搜索 */
  DomainId?: string;
  /** 搜索条件，根据此参数对域名做模糊搜索 */
  Search?: string;
  /** 复杂的搜索条件 */
  Item?: SearchItem;
  /** 实例id */
  InstanceID?: string;
}

declare interface DescribeHostsResponse {
  /** 防护域名列表的长度 */
  TotalCount?: number;
  /** 防护域名的列表 */
  HostList?: HostRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstancesRequest {
  /** 偏移量 */
  Offset: number;
  /** 容量 */
  Limit: number;
  /** 过滤数组 */
  Filters?: FiltersItemNew[];
  /** 释放延期标识，0表示不延期，1表示延期释放 */
  FreeDelayFlag?: number;
}

declare interface DescribeInstancesResponse {
  /** 总数 */
  Total?: number;
  /** instance列表 */
  Instances?: InstanceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIpAccessControlRequest {
  /** 域名，当操作对象为全局规则时，Domain参数应填写为"global" */
  Domain: string;
  /** 计数标识 */
  Count: number;
  /** 动作，40表示查询白名单，42表示查询黑名单 */
  ActionType?: number;
  /** 最小有效时间的时间戳 */
  VtsMin?: number;
  /** 最大有效时间的时间戳 */
  VtsMax?: number;
  /** 最小创建时间的时间戳 */
  CtsMin?: number;
  /** 最大创建时间的时间戳 */
  CtsMax?: number;
  /** 分页偏移量，取Limit整数倍。最小值为0，最大值= Total/Limit向上取整 */
  OffSet?: number;
  /** 每页返回的数量，默认为20 */
  Limit?: number;
  /** 用于按数据来源过滤黑白名单记录，非必填（默认为空字符串，表示不过滤/查询全部）。 "" (空字符串) ，不按来源过滤，返回所有记录（默认值） custom（自定义），用户在控制台手动添加的黑白名单规则 cc（CC 防护 ），由 CC 防护模块自动添加的 IP 黑白名单 bot（Bot 防护），由 Bot 防护模块自动添加的 IP 黑白名单 batch（批量域名防护），批量域名维度添加的黑白名单规则 batch-group（防护对象组），防护对象组维度添加的黑白名单规则 */
  Source?: string;
  /** 排序参数 */
  Sort?: string;
  /** IP */
  Ip?: string;
  /** 生效状态，1表示生效中，2表示过期，0表示全部 */
  ValidStatus?: number;
  /** 最小有效时间的时间戳 */
  ValidTimeStampMin?: string;
  /** 最大有效时间的时间戳 */
  ValidTimeStampMax?: string;
  /** 规则ID */
  RuleId?: number;
  /** 0表示全部，1表示永久生效，2表示定时生效，3表示周粒度生效，4表示月粒度生效 */
  TimerType?: number;
  /** 查询的ip列表 */
  IpList?: string[];
}

declare interface DescribeIpAccessControlResponse {
  /** 输出 */
  Data?: IpAccessControlData;
  /** 已经使用的IP黑白名单的IP总数 */
  UsedTotal?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIpHitItemsRequest {
  /** 域名 */
  Domain: string;
  /** 计数标识 */
  Count: number;
  /** 类别，ip封禁传值auto_deny */
  Category: string;
  /** 有效时间最小时间戳 */
  VtsMin?: number;
  /** 有效时间最大时间戳 */
  VtsMax?: number;
  /** 创建时间最小时间戳 */
  CtsMin?: number;
  /** 创建时间最大时间戳 */
  CtsMax?: number;
  /** 偏移参数 */
  Skip?: number;
  /** 限制数目，category不等于threat_intelligence时，该值需要必传 */
  Limit?: number;
  /** 策略名称 */
  Name?: string;
  /** 排序参数 */
  Sort?: string;
  /** IP,category传threat_intelligence的时候，该值必传 */
  Ip?: string;
  /** 有效时间最小时间戳 */
  ValidTimeStampMin?: number;
  /** 有效时间最大时间戳 */
  ValidTimeStampMax?: number;
}

declare interface DescribeIpHitItemsResponse {
  /** 结果 */
  Data?: IpHitItemsData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMContentRuleListRequest {
}

declare interface DescribeLLMContentRuleListResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMContentSecCheckRequest {
  /** 服务id，使用哪一套防护策略，就需要传哪一套服务id，模型会检测该服务id下的所有规则 */
  ServiceId: string;
  /** 流量类型，是入向流量还是出向流量，入向：1，出向：2；入向和出向必填 */
  Type: number;
  /** 实例id，必传 */
  InstanceId: string;
  /** 要审核的内容 */
  Content?: string;
  /** 一问一答的对话的id */
  ChatId?: string;
  /** 标识用户的id，限速使用，不填，则限速会不生效 */
  UserId?: string;
  /** token使用量，不填，会采用默认的token计算方法，计算的是模型的消耗，因为该值时在出向方向上添加，即Type=2 */
  TokenUsage?: number;
  /** 图片base64编码后的数据,body大小最大支持10M */
  ImageEncode?: string;
  /** tool_call 场景工具名称 */
  ToolName?: string;
  /** tool_call 场景工具参数 */
  ToolArgs?: string;
  /** 多轮对话的id */
  SessionId?: string;
  /** 意图检测请求内容 */
  IntentContent?: IntentContent;
  /** 客户端来源IP地址，用于白名单匹配等场景，支持IPv4和IPv6格式 */
  ClientIP?: string;
  /** 多轮历史用户输入，按时间旧到新排列，仅用于提示词注入检测入参限制：最多10条，超出保留最新10条；History + Content 拼接后不超过6K字符，超限从最早History开始丢弃 */
  History?: string[];
  /** 待检测的URL列表，用于恶意URL检测入参限制：最多50个，单个URL长度不超过2048字符，超出截断 */
  Urls?: string[];
}

declare interface DescribeLLMContentSecCheckResponse {
  /** 检测结果 */
  Data?: LLMDetectResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMHourBillDetailRequest {
  /** 实例ID参数格式：形如 waf_xxxxxxxx */
  InstanceId: string;
  /** 查询日期，仅支持单日参数格式：YYYY-MM-DD 或 YYYYMMDD */
  Date: string;
}

declare interface DescribeLLMHourBillDetailResponse {
  /** 实例ID */
  InstanceId?: string;
  /** 查询日期，归一化为YYYY-MM-DD格式 */
  Date?: string;
  /** 当日账单预估总额（元，扣减免费额度后的净费用） */
  EstimatedTotalFee?: string;
  /** 当日按计费项拆分的费用 */
  ItemFees?: LLMBillItemFee;
  /** 24小时账单趋势，固定24条，无数据补0 */
  HourlyTrend?: LLMHourBillTrendItem[];
  /** 24小时账单明细，固定24条，无数据补0 */
  HourlyDetail?: LLMHourBillDetailItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMKeywordLibraryRequest {
  /** 词库类型筛选枚举值：custom：自定义黑库builtin：内置词库all：全部词库white：自定义白库 */
  Type: string;
  /** 分页偏移量取值范围：[0, +∞)默认值：0 */
  Offset?: number;
  /** 每页返回数量取值范围：[1, 1000]默认值：10 */
  Limit?: number;
  /** 排序字段枚举值：UpdateTime：按更新时间排序CreateTime：按创建时间排序Name：按名称排序默认值：UpdateTime */
  By?: string;
  /** 排序方向枚举值：ASC：升序DESC：降序默认值：DESC */
  Order?: string;
}

declare interface DescribeLLMKeywordLibraryResponse {
  /** 关键词库列表 */
  LibList?: LLMKeywordLibrary[];
  /** 词库总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMSdkAccessRequest {
  /** 实例id */
  InstanceId: string;
  /** 分页的起始位置 */
  Offset?: number;
  /** 每页行数 */
  Limit?: number;
  /** 过滤器 */
  Filters?: FiltersItemNew[];
  /** 支持根据ts排序 */
  By?: string;
  /** asc或者desc */
  Order?: string;
}

declare interface DescribeLLMSdkAccessResponse {
  /** 查询结果中规则数量 */
  Total?: number;
  /** 操作结果 */
  Data?: LLMSdkAccessItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMWafDLPRulesRequest {
  /** SDK 模式传 ServiceId（与 Domain 二选一） */
  ServiceId?: string;
  /** 实例id */
  InstanceId?: string;
  /** 排序字段，当前仅支持 UpdateTime；为空则按规则默认顺序返回 */
  By?: string;
  /** 排序方向：asc(升序)/desc(降序)，默认 desc */
  Order?: string;
  /** 域名模式传 Domain（与 ServiceId 二选一） */
  Domain?: string;
}

declare interface DescribeLLMWafDLPRulesResponse {
  /** 规则列表 */
  Rules?: RuleDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMWafProtectRulesRequest {
  /** SDK 模式传 ServiceId（与 Domain 二选一） */
  ServiceId?: string;
  /** 实例id */
  InstanceId?: string;
  /** 规则类型 */
  RuleType?: string;
  /** 域名模式传 Domain（与 ServiceId 二选一） */
  Domain?: string;
}

declare interface DescribeLLMWafProtectRulesResponse {
  /** 类别列表 */
  Categories?: CategoryGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMWafToolCallRulesRequest {
  /** 服务ID */
  ServiceId?: string;
  /** 实例id */
  InstanceId?: string;
}

declare interface DescribeLLMWafToolCallRulesResponse {
  /** 类别列表 */
  Categories?: CategoryGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogHistogramRequest {
  /** 要查询的日志的起始时间，Unix时间戳，单位ms */
  From: number;
  /** 要查询的日志的结束时间，Unix时间戳，单位ms */
  To: number;
  /** 查询语句，进行base64编码 */
  Query: string;
  /** 日志主题ID，可以通过DescribeTopics接口获取,访问日志主题ID和攻击日志主题ID方式不同，注意DescribeTopics接口使用方法 */
  TopicId?: string;
  /** 时间间隔: 单位ms 限制性条件：(To-From) / interval <= 200 */
  Interval?: number;
  /** 检索语法规则，默认值为0。0：Lucene语法，1：CQL语法。详细说明参见检索条件语法规则 */
  SyntaxRule?: number;
}

declare interface DescribeLogHistogramResponse {
  /** 统计周期： 单位ms */
  Interval?: number;
  /** 命中关键字的日志总条数 */
  TotalCount?: number;
  /** 周期内统计结果详情 */
  HistogramInfos?: HistogramInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModuleStatusRequest {
  /** 要查询状态的域名 */
  Domain: string;
}

declare interface DescribeModuleStatusResponse {
  /** WEB安全规则是否开启 */
  WebSecurity?: number;
  /** 访问控制规则是否开启 */
  AccessControl?: number;
  /** CC防护是否开启 */
  CcProtection?: number;
  /** 网页防篡改是否开启 */
  AntiTamper?: number;
  /** 信息防泄漏是否开启 */
  AntiLeakage?: number;
  /** API安全是否开启 */
  ApiProtection?: number;
  /** API安全检测开关是否开启 */
  ApiDetect?: number;
  /** 限流模块开关，0表示关闭，1表示开启 */
  RateLimit?: number;
  /** gzip 开关 */
  GzipAnalysis?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectsRequest {
  /** 支持的过滤器:	ObjectId: clb实例ID	VIP: clb实例的公网IP	InstanceId: waf实例ID	Domain: 精准域名	Status: waf防护开关状态: 0关闭，1开启	ClsStatus: waf日志开关: 0关闭，1开启 */
  Filters?: FiltersItemNew[];
  /** 排序方式，支持asc或者desc */
  Order?: string;
  /** 根据哪个字段排序 */
  By?: string;
  /** 集团成员列表 */
  MemberAppIdList?: number[];
  /** 1代表跨账号情况，0代表单账号情况 */
  IsCrossAccount?: number;
}

declare interface DescribeObjectsResponse {
  /** 对象列表 */
  ClbObjects?: ClbObject[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOwaspRuleTypesRequest {
  /** 查询域名 */
  Domain: string;
  /** 分页页数，默认为0 */
  Offset?: number;
  /** 每页容量，默认为10 */
  Limit?: number;
  /** 筛选条件，支持 RuleId：规则ID、CveID：CVE编号、Desc：描述 */
  Filters?: FiltersItemNew[];
}

declare interface DescribeOwaspRuleTypesResponse {
  /** 规则类型数量 */
  Total?: number;
  /** 规则类型列表及信息 */
  List?: OwaspRuleType[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOwaspRulesRequest {
  /** 需要查询的域名 */
  Domain: string;
  /** 分页页数，默认为0 */
  Offset?: number;
  /** 每页容量，默认为10 */
  Limit?: number;
  /** 排序字段，支持 RuleId, ModifyTime */
  By?: string;
  /** 排序方式，支持asc、desc */
  Order?: string;
  /** 筛选条件，支持 RuleId：规则ID、TypeId：规则类型、Desc：规则描述 、CveID：CVE编号、Status：规则状态、VulLevel：威胁等级 */
  Filters?: FiltersItemNew[];
}

declare interface DescribeOwaspRulesResponse {
  /** 规则总数 */
  Total?: number;
  /** 规则列表 */
  List?: OwaspRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOwaspWhiteRulesRequest {
  /** 需要查询的域名 */
  Domain: string;
  /** 分页分页，默认为0 */
  Offset?: number;
  /** 每页容量，默认为10 */
  Limit?: number;
  /** 排序的字段，支持CreateTime：新建时间、UpdateTime：修改时间 */
  By?: string;
  /** 排序方式，支持asc、desc */
  Order?: string;
  /** 筛选条件，支持RuleId：加白规则ID、 Name：规则名称、RuleType：加白的规则类型、Status：规则开关状态、ValidStatus：规则生效状态、TimerType：生效方式、ID：具体的加白id，根据RuleType来判断是规则id还是类型id */
  Filters?: FiltersItemNew[];
}

declare interface DescribeOwaspWhiteRulesResponse {
  /** 规则总数 */
  Total?: number;
  /** 规则白名单列表 */
  List?: OwaspWhiteRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePeakPointsRequest {
  /** 查询起始时间 */
  FromTime: string;
  /** 查询终止时间 */
  ToTime: string;
  /** 查询的域名，如果查询所有域名数据，该参数不填写 */
  Domain?: string;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
  /** 十二个值可选：access-峰值qps趋势图botAccess- bot峰值qps趋势图down-下行峰值带宽趋势图up-上行峰值带宽趋势图attack-Web攻击总数趋势图cc-CC攻击总数趋势图bw-黑IP攻击总数趋势图tamper-防篡改攻击总数趋势图leak-防泄露攻击总数趋势图acl-访问控制攻击总数趋势图http_status-状态码各次数趋势图wx_access-微信小程序峰值qps趋势图 */
  MetricName?: string;
}

declare interface DescribePeakPointsResponse {
  /** 数据点 */
  Points?: PeakPointsItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePeakValueRequest {
  /** 查询起始时间 */
  FromTime: string;
  /** 查询结束时间 */
  ToTime: string;
  /** 需要查询的域名，当前用户所有域名可以不传 */
  Domain?: string;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
  /** 五个值可选：access-峰值qpsdown-下行峰值带宽up-上行峰值带宽attack-Web攻击总数cc-CC攻击总数趋势图 */
  MetricName?: string;
}

declare interface DescribePeakValueResponse {
  /** QPS峰值 */
  Access?: number;
  /** 上行带宽峰值，单位B */
  Up?: number;
  /** 下行带宽峰值，单位B */
  Down?: number;
  /** Web攻击总数 */
  Attack?: number;
  /** CC攻击总数 */
  Cc?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePolicyStatusRequest {
  /** 域名 */
  Domain: string;
  /** clb-waf或者sparta-waf */
  Edition: string;
}

declare interface DescribePolicyStatusResponse {
  /** 实例ID */
  InstanceId?: string;
  /** 防护状态 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePortsRequest {
  /** 实例ID */
  InstanceID?: string;
  /** 实例类型 */
  Edition?: string;
}

declare interface DescribePortsResponse {
  /** http端口列表 */
  HttpPorts?: string[];
  /** https端口列表 */
  HttpsPorts?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePostCKafkaFlowsRequest {
  /** 1-访问日志，2-攻击日志，默认为访问日志。 */
  LogType?: number;
}

declare interface DescribePostCKafkaFlowsResponse {
  /** 客户的投递流列表 */
  PostCKafkaFlows?: PostCKafkaFlowInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePostCLSFlowsRequest {
  /** 1-访问日志，2-攻击日志，默认为访问日志。 */
  LogType?: number;
}

declare interface DescribePostCLSFlowsResponse {
  /** 客户的投递流列表 */
  PostCLSFlows?: PostCLSFlowInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProtectGroupRequest {
  /** 查询防护对象的查询条件，如果为空则获取所有的防护对象组，支持按照 Name：对象组名称、Domain：绑定的域名、InstanceID：实例ID、ID：对象组ID、InstanceName：实例名称 */
  Filter?: FiltersItemNew[];
  /** 偏移量，默认为0 */
  OffSet?: number;
  /** 页尺寸，默认为10 */
  Limit?: number;
  /** 排序字段，支持按照 "update_time"-更新时间、"create_time"-创建时间 */
  By?: string;
  /** 排序类型desc-降序、asc-升序 */
  Order?: string;
}

declare interface DescribeProtectGroupResponse {
  /** 防护对象组的详情 */
  Data?: ProtectGroupInfo[];
  /** 对象组的总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProtectionModesRequest {
  /** sparta-waf或clb */
  Edition: string;
  /** 域名 */
  Domain: string;
}

declare interface DescribeProtectionModesResponse {
  /** 规则大类ID及防护模式 */
  Modes?: TigaMainClassMode[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQClawContentSecCheckRequest {
  /** 服务id,使用哪一套防护策略，就需要传哪一套服务id，模型会检测该服务id下的所有规则 */
  ServiceId: string;
  /** 要审核的内容 */
  Content?: ApiGuardContent;
  /** 标识用户的id，限速使用，不填，则限速会不生效 */
  UserId?: string;
  /** 会话id */
  SessionId?: string;
  /** toolcall工具名称 */
  ToolName?: string;
  /** toolcall工具执行的参数 */
  ToolArgs?: string;
}

declare interface DescribeQClawContentSecCheckResponse {
  /** 检测结果 */
  Data?: LLMRisks;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRateLimitsV2Request {
  /** 域名 */
  Domain: string;
  /** 限流规则ID */
  Id?: number;
  /** 规则名 */
  Name?: string;
  /** 限流接口名 */
  Method?: string;
  /** 限流对象，可选API、Domain */
  LimitObject?: string;
  /** 规则开关，0表示关闭，1表示开启 */
  Status?: number;
  /** 排序方式，可选desc、asc */
  Order?: string;
  /** 排序字段，可选Priority、Timestamp、ID */
  By?: string;
  /** 分页的起始位置 */
  Offset?: number;
  /** 每页行数 */
  Limit?: number;
  /** 过滤器 */
  Filters?: FiltersItemNew[];
}

declare interface DescribeRateLimitsV2Response {
  /** 查询结果中规则数量 */
  Total?: number;
  /** 操作结果 */
  BaseInfo?: RateLimitCommonRsp;
  /** 规则列表 */
  RateLimits?: LimitRuleV2[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRuleLimitRequest {
  /** 域名 */
  Domain: string;
  /** 实例Id */
  InstanceId?: string;
}

declare interface DescribeRuleLimitResponse {
  /** waf模块的规格 */
  Res?: WafRuleLimit;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScanIpRequest {
  /** 要查询的ip地址 */
  Ip: string;
}

declare interface DescribeScanIpResponse {
  /** ip列表,当入参Ip为all时，返回所有已知ip列表 */
  IpList?: ScanIpInfo[];
  /** 所属业务 */
  Bussiness?: string;
  /** 业务特征 */
  Characteristic?: string;
  /** 扫描说明 */
  Descibe?: string;
  /** 官方公告 */
  Referer?: string;
  /** 扫描示例 */
  Demo?: string;
  /** 扫描对象 */
  Target?: string;
  /** 扫描目的 */
  Purpose?: string;
  /** 产品文案 */
  Announcement?: string;
  /** 更新时间 */
  UpdateTime?: number;
  /** ipowner */
  IpOwner?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionRequest {
  /** 域名 */
  Domain: string;
  /** clb-waf或者sparta-waf */
  Edition?: string;
}

declare interface DescribeSessionResponse {
  /** 返回结果 */
  Data?: SessionData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSkillSecScanResultRequest {
  /** 服务ID，可通过查询大模型SDK接入列表接口（DescribeLLMSdkAccess）获取或在控制台查看 */
  ServiceId: string;
  /** 上传接口 UploadSkillSecScan 返回的检测任务唯一标识 */
  ContentHash: string;
  /** 返回语言。支持 zh / en，默认 zh */
  Lang?: string;
}

declare interface DescribeSkillSecScanResultResponse {
  /** 总体检测结论。枚举值：0：未知1：命中违规2：无违规 */
  ResultCode?: number;
  /** 废弃，请使用AppSecResult字段 */
  Data?: SkillScanQueryData;
  /** 应用安全检测结果 */
  AppSecResult?: SkillAppSecResult;
  /** 内容安全检测结果 */
  ContentSecResult?: SkillContentSecResult;
  /** 链接推广检测结果 */
  LinkSecResult?: SkillLinkSecResult[];
  /** 病毒识别检测结果 */
  VirusDetectionResult?: SkillVirusDetectionResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSpartaProtectionInfoRequest {
  /** 域名 */
  Domain: string;
  /** 版本 */
  Edition?: string;
  /** 实例 */
  InstanceID?: string;
}

declare interface DescribeSpartaProtectionInfoResponse {
  /** 域名 */
  Domain?: string;
  /** 域名ID */
  DomainId?: string;
  /** cname取值 */
  Cname?: string;
  /** 状态 */
  Status?: string;
  /** 源IP地址列表 */
  SrcList?: string[];
  /** 证书类型 */
  CertType?: string;
  /** 证书 */
  Cert?: string;
  /** 私有密钥 */
  PrivateKey?: string;
  /** ssl的id */
  Sslid?: string;
  /** 是否是cdn */
  IsCdn?: string;
  /** 灰度区域列表 */
  GrayAreas?: string[];
  /** 引擎 */
  Engine?: string;
  /** HTTPS重写 */
  HttpsRewrite?: string;
  /** upstreamType取值 */
  UpstreamType?: string;
  /** upstreamDomain取值 */
  UpstreamDomain?: string;
  /** upstreamScheme取值 */
  UpstreamScheme?: string;
  /** 是否是HTTP2 */
  IsHttp2?: string;
  /** 是否含有websocket */
  IsWebsocket?: string;
  /** loadBalance信息 */
  LoadBalance?: string;
  /** httpsUpstreamPort取值 */
  HttpsUpstreamPort?: string;
  /** port信息 */
  Ports?: PortItem[];
  /** 是否灰度 */
  IsGray?: string;
  /** 模式 */
  Mode?: string;
  /** 防御等级,100,200,300 */
  Level?: string;
  /** 与源站是否保持长连接 */
  IsKeepAlive?: string;
  /** 0：BGP 1：Anycast */
  Anycast?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTlsVersionRequest {
}

declare interface DescribeTlsVersionResponse {
  /** TLS信息 */
  TLS?: TLSVersion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopAttackDomainRequest {
  /** 查询起始时间 */
  FromTime: string;
  /** 查询结束时间 */
  ToTime: string;
  /** TOP N,可从0-10选择，默认是10 */
  Count?: number;
  /** 只有两个值有效，sparta-waf，clb-waf，不传则不过滤 */
  Edition?: string;
  /** WAF实例ID，不传则不过滤 */
  InstanceID?: string;
}

declare interface DescribeTopAttackDomainResponse {
  /** CC攻击域名列表 */
  CC?: KVInt[];
  /** Web攻击域名列表 */
  Web?: KVInt[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicsRequest {
  /** topicName 按照【日志主题名称】进行过滤，默认为模糊匹配，Filter.Values 当要查询访问日志时为access，查询攻击日志时为attack注意：每次请求的 Filters 的上限为10，Filter.Values 的上限为100。 */
  Filters?: FilterCls[];
  /** 分页的偏移量，默认值为0。 */
  Offset?: number;
  /** 分页单页限制数目，默认值为20，最大值100。 */
  Limit?: number;
  /** 控制Filters相关字段是否为精确匹配。0: 默认值，topicName 和 logsetName 模糊匹配1: topicName 精确匹配2: logsetName精确匹配3: topicName 和logsetName 都精确匹配 */
  PreciseSearch?: number;
  /** 主题类型0:日志主题，默认值1:指标主题 */
  BizType?: number;
}

declare interface DescribeTopicsResponse {
  /** 日志主题列表 */
  Topics?: TopicInfo[];
  /** 总数目 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserCdcClbWafRegionsRequest {
}

declare interface DescribeUserCdcClbWafRegionsResponse {
  /** CdcRegion的类型描述 */
  Data?: CdcRegion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserClbWafRegionsRequest {
  /** 流量来源，不填默认clb。clb：负载均衡器，tsegw：云原生API网关，scf：云函数，apisix：腾讯云上其他网关 */
  AlbType?: string;
}

declare interface DescribeUserClbWafRegionsResponse {
  /** 地域（标准的ap-格式）列表 */
  Data?: string[];
  /** 包含详细属性的地域信息 */
  RichDatas?: ClbWafRegionItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserDomainInfoRequest {
}

declare interface DescribeUserDomainInfoResponse {
  /** saas和clb域名信息 */
  UsersInfo?: UserDomainInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserLevelRequest {
  /** 域名 */
  Domain: string;
}

declare interface DescribeUserLevelResponse {
  /** 300:正常 400:严格 */
  Level?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserSignatureClassRequest {
  /** 查询域名 */
  Domain: string;
}

declare interface DescribeUserSignatureClassResponse {
  /** 规则类型数量 */
  Total?: number;
  /** 规则类型列表及信息 */
  RuleTypeList?: RuleType[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserSignatureRuleRequest {
  /** 需要查询的域名 */
  Domain: string;
  /** 分页 */
  Offset: number;
  /** 每页容量 */
  Limit: number;
  /** 排序字段，支持 signature_id, modify_time */
  By?: string;
  /** 排序方式 */
  Order?: string;
  /** 筛选条件，支持 MainClassName，SubClassID ,CveID, Status, ID; ID为规则id */
  Filters?: FiltersItemNew[];
}

declare interface DescribeUserSignatureRuleResponse {
  /** 规则总数 */
  Total?: number;
  /** 规则列表 */
  Rules?: UserSignatureRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserSignatureRuleV2Request {
  /** 需要查询的域名 */
  Domain: string;
  /** 分页 */
  Offset: number;
  /** 每页容量 */
  Limit: number;
  /** 排序字段，支持 signature_id, modify_time */
  By?: string;
  /** 排序方式 */
  Order?: string;
  /** 筛选条件，支持 MainClassName，SubClassID ,CveID, Status, ID; ID为规则id */
  Filters?: FiltersItemNew[];
}

declare interface DescribeUserSignatureRuleV2Response {
  /** 规则总数 */
  Total?: number;
  /** 规则列表 */
  Rules?: UserSignatureRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVipInfoRequest {
  /** waf实例id列表 */
  InstanceIds: string[];
}

declare interface DescribeVipInfoResponse {
  /** VIP信息 */
  VipInfo?: VipInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWafAutoDenyRulesRequest {
  /** 域名 */
  Domain: string;
  /** 实例Id */
  InstanceId?: string;
}

declare interface DescribeWafAutoDenyRulesResponse {
  /** 攻击次数阈值 */
  AttackThreshold?: number;
  /** 攻击时间阈值 */
  TimeThreshold?: number;
  /** 自动封禁时间 */
  DenyTimeThreshold?: number;
  /** 自动封禁状态 */
  DefenseStatus?: number;
  /** 数据来源Source字段 custom-自定义(默认)、batch-domain-批量域名 */
  Source?: string;
  /** 重保护网域名状态 */
  HWState?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWafAutoDenyStatusRequest {
}

declare interface DescribeWafAutoDenyStatusResponse {
  /** WAF 自动封禁详情 */
  WafAutoDenyDetails?: AutoDenyDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWafThreatenIntelligenceRequest {
}

declare interface DescribeWafThreatenIntelligenceResponse {
  /** WAF 威胁情报封禁信息 */
  WafThreatenIntelligenceDetails?: WafThreatenIntelligenceDetails;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWebshellStatusRequest {
  /** 域名 */
  Domain: string;
}

declare interface DescribeWebshellStatusResponse {
  /** webshell域名 */
  Domain?: string;
  /** 开关状态 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyPostCKafkaFlowRequest {
  /** 投递流的流ID，可以通过DescribePostCKafkaFlows接口获取 */
  FlowId: number;
  /** 1-访问日志，2-攻击日志，默认为访问日志。 */
  LogType?: number;
}

declare interface DestroyPostCKafkaFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyPostCLSFlowRequest {
  /** 投递流的流ID */
  FlowId: number;
  /** 1-访问日志，2-攻击日志，默认为访问日志。 */
  LogType?: number;
}

declare interface DestroyPostCLSFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableClientMsgRequest {
  /** 0表示关闭1表示开启 */
  Status: number;
  /** 域名 */
  Domain: string;
}

declare interface EnableClientMsgResponse {
  /** 0：成功，1：失败 */
  RetCode: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableRateLimitsV2Request {
  /** 域名 */
  Domain: string;
  /** 具体规则列表 */
  EnableItems: EnableLimitRuleItem[];
}

declare interface EnableRateLimitsV2Response {
  /** 操作结果 */
  BaseInfo?: RateLimitCommonRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExportLLMKeywordLibRequest {
  /** 要导出的词库id列表 */
  RuleIds: string[];
}

declare interface ExportLLMKeywordLibResponse {
  /** 导出的文件url */
  Url?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FreshAntiFakeUrlRequest {
  /** 域名 */
  Domain: string;
  /** 防篡改配置记录 ID，可通过查询防篡改规则列表接口（DescribeAntiFakeRules）获取或在控制台查看 */
  Id: number;
}

declare interface FreshAntiFakeUrlResponse {
  /** 结果成功与否 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateDealsAndPayNewRequest {
  /** 计费下单入参 */
  Goods: GoodNews[];
}

declare interface GenerateDealsAndPayNewResponse {
  /** 计费下单响应结构体 */
  Data?: DealData;
  /** 1:成功，0:失败 */
  Status?: number;
  /** 返回message */
  ReturnMessage?: string;
  /** 购买的实例ID */
  InstanceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateLLMSecAnswerRequest {
  /** 消息结构体内容 */
  Message: SSEClientMessage;
  /** 消息id，传入 要回答的MsgID ，用于匹配自定义回答模板，最终可得到优化的代答结果 */
  MsgID: string;
}

declare interface GenerateLLMSecAnswerResponse {
  /** 唯一请求 ID，每次请求都会返回。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。 */
  RequestId?: string;
}

declare interface GetAttackDownloadRecordsRequest {
}

declare interface GetAttackDownloadRecordsResponse {
  /** 下载攻击日志记录数组 */
  Records?: DownloadAttackRecordInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetAttackHistogramRequest {
  /** 查询的域名，所有域名使用all */
  Domain: string;
  /** 查询起始时间 */
  StartTime: string;
  /** 查询结束时间 */
  EndTime: string;
  /** Lucene语法 */
  QueryString: string;
}

declare interface GetAttackHistogramResponse {
  /** 统计详情 */
  Data?: LogHistogramInfo[];
  /** 时间段大小单位：秒 */
  Period?: number;
  /** 统计的条目数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetAttackTotalCountRequest {
  /** 起始时间 */
  StartTime: string;
  /** 结束时间 */
  EndTime: string;
  /** 查询的域名，全部域名填all */
  Domain: string;
  /** 查询条件，默认为"" */
  QueryString: string;
}

declare interface GetAttackTotalCountResponse {
  /** 攻击总次数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetInstanceQpsLimitRequest {
  /** 套餐实例id */
  InstanceId: string;
  /** 套餐类型 */
  Type?: string;
}

declare interface GetInstanceQpsLimitResponse {
  /** 弹性qps相关值集合 */
  QpsData?: QpsData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetOrganizationRoleRequest {
}

declare interface GetOrganizationRoleResponse {
  /** Admin:集团账号创建，DelegatedAdmin:委派管理员，Member：成员，NoMember：非集团账号成员 */
  Role?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportIpAccessControlRequest {
  /** 导入的IP黑白名单列表 */
  Data: IpAccessControlParam[];
  /** 具体域名如：test.qcloudwaf.com全局域名为：global */
  Domain: string;
  /** 用于按数据来源导入黑白名单记录，必填。 custom（自定义），用户在控制台手动添加的黑白名单规则 cc（CC 防护	），由 CC 防护模块自动添加的 IP 黑白名单 bot（Bot 防护），由 Bot 防护模块自动添加的 IP 黑白名单 batch（批量域名防护），批量域名维度添加的黑白名单规则 */
  SourceType: string;
  /** 实例Id */
  InstanceId?: string;
}

declare interface ImportIpAccessControlResponse {
  /** 成功导入数量 */
  SuccessCount?: number;
  /** 导入数量 */
  TotalCount?: number;
  /** 执行时间 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAntiFakeUrlRequest {
  /** 域名 */
  Domain: string;
  /** 名称 */
  Name: string;
  /** uri */
  Uri: string;
  /** ID */
  Id: number;
}

declare interface ModifyAntiFakeUrlResponse {
  /** 结果 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAntiFakeUrlStatusRequest {
  /** 域名 */
  Domain: string;
  /** 防篡改规则状态，0或2表示关闭，1或3表示开启 */
  Status: number;
  /** Id列表 */
  Ids: number[];
}

declare interface ModifyAntiFakeUrlStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAntiInfoLeakRuleStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则 */
  RuleId: number;
  /** 防信息泄露规则状态，0表示关闭，1表示开启 */
  Status: number;
}

declare interface ModifyAntiInfoLeakRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAntiInfoLeakRulesRequest {
  /** 规则ID */
  RuleId: number;
  /** 规则名称 */
  Name: string;
  /** 域名 */
  Domain: string;
  /** 防信息泄露动作类型，取值0~4 */
  ActionType: number;
  /** 策略数组 */
  Strategies: StrategyForAntiInfoLeak[];
}

declare interface ModifyAntiInfoLeakRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiAnalyzeStatusRequest {
  /** 开关状态 */
  Status: number;
  /** 域名 */
  Domain?: string;
  /** 实例id */
  InstanceId?: string;
  /** 需要批量开启的实体列表 */
  TargetList?: TargetEntity[];
}

declare interface ModifyApiAnalyzeStatusResponse {
  /** 已经开启的数量,如果返回值为3（大于支持的域名开启数量），则表示开启失败 */
  Count?: number;
  /** 不支持开启的域名列表 */
  UnSupportedList?: string[];
  /** 开启/关闭失败的域名列表 */
  FailDomainList?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiSecEventChangeRequest {
  /** 变更状态，1:新发现，2，确认中，3，已确认，4，已下线，5，已忽略 */
  Mode?: string;
  /** 处理人 */
  UserName?: string;
  /** 备注，有长度显示1k */
  Remark?: string;
  /** 批量操作的事件列表 */
  EventIdList?: string[];
  /** 批量操作的api列表 */
  ApiNameList?: ApiSecKey[];
  /** 判断是否删除，包括删除事件和删除资产 */
  IsDelete?: boolean;
  /** 判断是否是更新api的备注，更新api备注的时候，为true */
  UpdateApiRemark?: boolean;
}

declare interface ModifyApiSecEventChangeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiSecSensitiveRuleRequest {
  /** 域名 */
  Domain: string;
  /** 1表示开，0表示关，3表示删除 */
  Status: number;
  /** 规则名称 */
  RuleName?: string;
  /** rulename列表，批量操作的时候填改值 */
  RuleNameList?: string[];
  /** 客户自定义配置 */
  CustomRule?: ApiSecCustomSensitiveRule;
  /** 批量操作的时候的api提取规则 */
  ApiExtractRuleName?: string[];
  /** api提取规则内容 */
  CustomApiExtractRule?: ApiSecExtractRule;
  /** 匹配操作时候的api鉴权规则 */
  ApiSecPrivilegeRuleName?: string[];
  /** 自定义api鉴权规则 */
  ApiSecPrivilegeRule?: ApiSecPrivilegeRule;
  /** 批量操作的时候的自定义场景列表 */
  ApiSecSceneRuleNameList?: string[];
  /** 单条自定义api场景规则 */
  ApiSecSceneRule?: ApiSecSceneRule;
  /** 批量操作的时候的自定义事件规则列表 */
  ApiSecCustomEventRuleNameList?: string[];
  /** 自定义事件规则 */
  ApiSecCustomEventRuleRule?: ApiSecCustomEventRule;
  /** 批量操作的时候的无效api排除规则 */
  ApiExcludeRuleName?: string[];
  /** 无效api排除规则 */
  CustomApiExcludeRule?: ApiSecExcludeRule;
  /** 批量操作时的敏感数据加白规则名称列表 */
  ApiSecSensitiveWhiteRuleNameList?: string[];
  /** 敏感数据加白规则 */
  ApiSecSensitiveWhiteRuleRule?: ApiSecSensitiveWhiteRule;
}

declare interface ModifyApiSecSensitiveRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAreaBanAreasRequest {
  /** 需要修改的域名 */
  Domain: string;
  /** 需要调整的地域信息，一个字符串数组 */
  Areas: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
}

declare interface ModifyAreaBanAreasResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAreaBanRuleRequest {
  /** 需要修改的域名 */
  Domain: string;
  /** 需要新增的封禁地域 */
  Areas: Area[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 地域信息的语言，支持cn、en，默认为中文cn */
  Lang?: string;
}

declare interface ModifyAreaBanRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAreaBanStatusRequest {
  /** 需要修改的域名 */
  Domain: string;
  /** 状态值，0表示关闭，1表示开启 */
  Status: number;
}

declare interface ModifyAreaBanStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAttackWhiteRuleRequest {
  /** 规则序号 */
  RuleId: number;
  /** 域名 */
  Domain: string;
  /** 规则状态，0表示关闭，1表示开启 */
  Status: number;
  /** 匹配规则项列表 */
  Rules: UserWhiteRuleItem[];
  /** 规则Id */
  SignatureId?: string;
  /** 编辑的加白的规则ID列表 */
  SignatureIds?: string[];
  /** 加白的大类规则ID */
  TypeIds?: string[];
  /** 0表示按照特定规则ID加白, 1表示按照规则类型加白 */
  Mode?: number;
  /** 规则名 */
  Name?: string;
}

declare interface ModifyAttackWhiteRuleResponse {
  /** 被修改的规则ID */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBatchCustomRuleRequest {
  /** 批量规则Id */
  Id: number;
  /** 规则名称 */
  Name: string;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime: number;
  /** 优先级 */
  SortId: number;
  /** 动作类型，1代表阻断，2代表人机识别，3代表观察，4代表重定向，5代表JS校验 */
  ActionType: number;
  /** 重定向地址 */
  Redirect: string;
  /** 备注 */
  Remark: string;
  /** 事件Id */
  EventId: string;
  /** 策略详情列表 */
  Strategies: Strategy[];
  /** 加白模块 */
  Bypass?: string;
  /** 域名列表 */
  Domains?: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 防护对象组ID列表 */
  GroupIds?: number[];
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
  /** 页面ID */
  PageId?: string;
  /** 动作灰度的比例，1-100，默认是100 */
  ActionRatio?: number;
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览未传入时保留规则当前的预览设置开启后仅记录规则命中并继续匹配后续规则，不执行本规则配置的防护动作。仅支持自定义规则，启用时动作灰度比例须为100；不支持精准白名单和小程序规则。仅支持CNAME接入或云原生清洗接入，启用预览前须开启规则。 */
  Preview?: number;
}

declare interface ModifyBatchCustomRuleResponse {
  /** 操作成功 */
  Res?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBatchCustomRuleStatusRequest {
  /** 批量Id */
  Id: number;
  /** 开关状态 0-关、1-开 */
  Status: number;
}

declare interface ModifyBatchCustomRuleStatusResponse {
  /** 操作成功 */
  Res?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBatchCustomWhiteRuleRequest {
  /** 规则ID */
  ID: number;
  /** 规则名称 */
  Name: string;
  /** 优先级 */
  SortId: number;
  /** 策略详情 */
  Strategies: Strategy[];
  /** 加白的模块，owasp：Web防护-规则引擎、ai：Web防护-AI引擎、ip_auto_deny：IP封禁、geoip：访问控制-地域封禁、acl：访问控制-自定义规则、cc：CC防护、antileakage：信息防泄漏防护、bwip：IP黑白名单、botrpc：BOT防护、api：API安全、applet：小程序防护 */
  Bypass: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 域名列表，如果绑定的是批量域名 */
  Domains?: string[];
  /** 防护对象组ID列表，如果绑定的是防护对象组 */
  GroupIds?: number[];
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface ModifyBatchCustomWhiteRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBatchCustomWhiteRuleStatusRequest {
  /** 要更新的规则ID列表 */
  Ids: number[];
  /** 开关，1：开启、0：关闭 */
  Status: number;
}

declare interface ModifyBatchCustomWhiteRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBatchIpAccessControlRequest {
  /** 编辑的批量规则ID */
  RuleId: number;
  /** IP参数列表 */
  IpList: string[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** IP黑白名单类型，40表示白名单，42表示黑名单 */
  ActionType: number;
  /** 防护对象组ID列表，如果绑定的是防护对象组，和Domains参数二选一 */
  GroupIds?: number[];
  /** 域名列表，如果绑定的是批量域名，和GroupIds参数二选一 */
  Domains?: string[];
  /** 备注 */
  Note?: string;
}

declare interface ModifyBatchIpAccessControlResponse {
  /** 编辑失败的域名列表，如果非空则表示有域名编辑失败，整个批量规则编辑失败，否则则表示批量规则编辑成功。 */
  Failed?: BatchDomainResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBotIdRuleRequest {
  /** 域名 */
  Domain: string;
  /** 场景ID */
  SceneId: string;
  /** 配置信息，支持批量 */
  Data?: BotIdConfig[];
  /** 0-全局设置不生效 1-全局开关配置字段生效 2-全局动作配置字段生效 3-全局开关和动作字段都生效 4-只修改全局重定向路径 5-只修改全局防护等级 */
  GlobalSwitch?: number;
  /** 全局开关 */
  Status?: boolean;
  /** 全局动作 */
  RuleAction?: string;
  /** 全局重定向路径 */
  GlobalRedirect?: string;
  /** 防护等级：normal-正常；strict-严格 */
  ProtectLevel?: string;
}

declare interface ModifyBotIdRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBotSceneStatusRequest {
  /** 域名 */
  Domain: string;
  /** 场景ID */
  SceneId: string;
  /** true-开启 false-关闭 */
  Status: boolean;
}

declare interface ModifyBotSceneStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBotSceneUCBRuleRequest {
  /** 域名 */
  Domain: string;
  /** 1.BOT全局白名单处调用时，传"global";2.BOT场景配置时，传具体的场景ID */
  SceneId: string;
  /** 规则内容, 增加编码SceneId信息,1.BOT全局白名单处调用时，SceneId为"global", RuleType传10, Action为"permit";2.BOT场景配置时，SceneId为场景ID */
  Rule?: InOutputBotUCBRule;
  /** 530改批量操作 */
  BatchRules?: InOutputBotUCBRule[];
}

declare interface ModifyBotSceneUCBRuleResponse {
  /** 正常情况下为null */
  Data?: string;
  /** ["1231"] */
  RuleIdList?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBotStatusRequest {
  /** 类别 */
  Category: string;
  /** BOT模块开关状态，传入'0'表示关闭，'1'表示开启 */
  Status: string;
  /** 域名 */
  Domain?: string;
  /** 实例id */
  InstanceID?: string;
  /** 是否是bot4.0版本 */
  IsVersionFour?: boolean;
  /** 传入Bot版本号，场景化版本为"4.1.0" */
  BotVersion?: string;
  /** 批量开启BOT开关的域名列表 */
  DomainList?: string[];
}

declare interface ModifyBotStatusResponse {
  /** 正常情况为null */
  Data?: string;
  /** 未购买BOT的域名列表 */
  UnSupportedList?: string[];
  /** 已购买但操作失败的域名列表 */
  FailDomainList?: string[];
  /** 成功数目 */
  Count?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomRuleRequest {
  /** 编辑的域名 */
  Domain: string;
  /** 编辑的规则ID */
  RuleId: number;
  /** 编辑的规则名称入参限制：1-128个字符，不允许特殊字符 */
  RuleName: string;
  /** 动作类型取值说明：1-阻断，2-人机识别（滑块），3-观察，4-重定向，5-JS校验，6-人机识别（无感验证-拦截），7-人机识别（无感验证-观察），8-语音验证码入参限制：必填，取值范围为1-8约束条件：当RuleAction为4（重定向）时，Redirect参数不能为空 */
  RuleAction: string;
  /** 匹配条件数组 */
  Strategies: Strategy[];
  /** WAF的版本，clb-waf代表负载均衡WAF、sparta-waf代表SaaS WAF，默认是sparta-waf。 */
  Edition?: string;
  /** 动作为重定向的时候重定向URL，默认为"/" */
  Redirect?: string;
  /** 放行时是否继续执行其它检查逻辑，继续执行地域封禁防护：geoip、继续执行CC策略防护：cc、继续执行WEB应用防护：owasp、继续执行AI引擎防护：ai、继续执行信息防泄漏防护：antileakage。如果多个勾选那么以,串接。默认是"geoip,cc,owasp,ai,antileakage" */
  Bypass?: string;
  /** 优先级，1~100的整数，数字越小，代表这条规则的执行优先级越高。默认是100 */
  SortId?: number;
  /** 规则生效截止时间，0：永久生效，其它值为对应时间的时间戳。默认是0 */
  ExpireTime?: number;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 规则来源，判断是不是小程序的 */
  Source?: string;
  /** 规则开关状态，0表示关闭，1表示开启，小程序风控规则传该值 */
  Status?: number;
  /** 拦截页面id */
  PageId?: string;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系默认值：and入参限制：不区分大小写，仅支持and或or */
  LogicalOp?: string;
  /** 动作灰度比例，即规则命中后执行动作的流量百分比取值范围：1-100默认值：100（全量生效） */
  ActionRatio?: number;
  /** 自定义规则预览开关枚举值：0：关闭预览1：开启预览未传入时保留规则当前的预览设置开启后仅记录规则命中并继续匹配后续规则，不执行本规则配置的防护动作。仅支持自定义规则，启用时动作灰度比例须为100；不支持精准白名单和小程序规则。仅支持CNAME接入或云原生清洗接入，启用预览前须开启规则。 */
  Preview?: number;
}

declare interface ModifyCustomRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomRuleStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则ID */
  RuleId: number;
  /** 开关的状态，1是开启、0是关闭 */
  Status: number;
  /** WAF的版本，clb-waf代表负载均衡WAF、sparta-waf代表SaaS WAF，默认是sparta-waf。 */
  Edition?: string;
  /** 规则id */
  DomainRuleIdList?: DomainRuleId[];
}

declare interface ModifyCustomRuleStatusResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomWhiteRuleRequest {
  /** 编辑的域名 */
  Domain: string;
  /** 编辑的规则ID */
  RuleId: number;
  /** 编辑的规则名称 */
  RuleName: string;
  /** 放行时是否继续执行其它检查逻辑，继续执行地域封禁防护：geoip、继续执行CC策略防护：cc、继续执行WEB应用防护：owasp、继续执行AI引擎防护：ai、继续执行信息防泄漏防护：antileakage。如果勾选多个，则以“，”串接。 */
  Bypass: string;
  /** 优先级，1~100的整数，数字越小，代表这条规则的执行优先级越高。 */
  SortId: number;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime: number;
  /** 匹配条件数组 */
  Strategies: Strategy[];
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时任务配置 */
  JobDateTime?: JobDateTime;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface ModifyCustomWhiteRuleResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomWhiteRuleStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则ID */
  RuleId: number;
  /** 开关的状态，1是开启、0是关闭 */
  Status: number;
}

declare interface ModifyCustomWhiteRuleStatusResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDomainIpv6StatusRequest {
  /** 需要修改的域名所属的实例ID */
  InstanceId: string;
  /** 需要修改的域名 */
  Domain: string;
  /** 需要修改的域名ID */
  DomainId: string;
  /** 修改域名的Ipv6开关为Status （1:开启 2:关闭） */
  Status: number;
}

declare interface ModifyDomainIpv6StatusResponse {
  /** 返回的状态 （0: 操作失败 1:操作成功 2:企业版以上不支持 3:企业版以下不支持 ） */
  Ipv6Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDomainPostActionRequest {
  /** 域名 */
  Domain: string;
  /** 0-关闭投递，1-开启投递 */
  PostCLSAction: number;
  /** 0-关闭投递，1-开启投递 */
  PostCKafkaAction: number;
}

declare interface ModifyDomainPostActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDomainWhiteRuleRequest {
  /** 需要更改的规则的域名 */
  Domain?: string;
  /** 白名单id */
  Id?: number;
  /** 规则的id列表 */
  Rules?: number[];
  /** 规则匹配路径 */
  Url?: string;
  /** 规则匹配方法 */
  Function?: string;
  /** 规则的开关状态，0表示关闭开关，1表示打开开关 */
  Status?: number;
}

declare interface ModifyDomainWhiteRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDomainsCLSStatusRequest {
  /** 需要修改的域名列表 */
  Domains: DomainURI[];
  /** CLS访问日志开关，0表示关闭，1表示开启 */
  Status: number;
}

declare interface ModifyDomainsCLSStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGenerateDealsRequest {
  /** 计费下单入参 */
  Goods: Goods[];
}

declare interface ModifyGenerateDealsResponse {
  /** 计费下单响应结构体 */
  Data?: DealData;
  /** 1:成功，0:失败 */
  Status?: number;
  /** 返回message */
  ReturnMessage?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyHostFlowModeRequest {
  /** 域名 */
  Domain: string;
  /** 域名ID */
  DomainId: string;
  /** WAF流量模式。0：镜像模式（默认）1：清洗模式 */
  FlowMode: number;
  /** 实例ID */
  InstanceID?: string;
}

declare interface ModifyHostFlowModeResponse {
  /** 成功的状态码 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyHostModeRequest {
  /** 域名 */
  Domain: string;
  /** 域名ID */
  DomainId: string;
  /** 防护状态：10：规则观察&&AI关闭模式，11：规则观察&&AI观察模式，12：规则观察&&AI拦截模式20：规则拦截&&AI关闭模式，21：规则拦截&&AI观察模式，22：规则拦截&&AI拦截模式 */
  Mode: number;
  /** 0:修改防护模式，1:修改AI */
  Type?: number;
  /** 实例ID */
  InstanceID?: string;
  /** 实例类型 */
  Edition?: string;
}

declare interface ModifyHostModeResponse {
  /** 操作的状态码，如果所有的资源操作成功则返回的是成功的状态码，如果有资源操作失败则需要解析Message的内容来查看哪个资源失败 */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyHostRequest {
  /** 编辑的域名配置信息 */
  Host: HostRecord;
  /** 实例唯一ID */
  InstanceID?: string;
}

declare interface ModifyHostResponse {
  /** 编辑的域名ID */
  DomainId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyHostStatusRequest {
  /** 域名状态列表 */
  HostsStatus: HostStatus[];
}

declare interface ModifyHostStatusResponse {
  /** 成功的状态码，需要JSON解码后再使用，返回的格式是{"域名":"状态"}，成功的状态码为Success，其它的为失败的状态码（yunapi定义的错误码） */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceAttackLogPostRequest {
  /** 实例ID */
  InstanceId: string;
  /** 攻击日志投递开关 */
  AttackLogPost: number;
}

declare interface ModifyInstanceAttackLogPostResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceElasticModeRequest {
  /** 实例ID */
  InstanceId: string;
  /** 弹性计费开关 */
  Mode: number;
}

declare interface ModifyInstanceElasticModeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceNameRequest {
  /** 新名称 */
  InstanceName: string;
  /** 实例id */
  InstanceID: string;
  /** 实例版本，支持clb-waf、sparta-waf */
  Edition: string;
}

declare interface ModifyInstanceNameResponse {
  /** 修改状态：0为成功 */
  ModifyCode?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceQpsLimitRequest {
  /** 套餐实例id */
  InstanceId: string;
  /** qps上限 */
  QpsLimit: number;
}

declare interface ModifyInstanceQpsLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceRenewFlagRequest {
  /** 实例ID */
  InstanceId: string;
  /** 续费开关 */
  RenewFlag: number;
}

declare interface ModifyInstanceRenewFlagResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyIpAccessControlRequest {
  /** 具体域名如：test.qcloudwaf.com全局域名为：global */
  Domain: string;
  /** ip参数列表 */
  IpList: string[];
  /** IP黑白名单类型，40表示白名单，42表示黑名单 */
  ActionType: number;
  /** 规则ID */
  RuleId: number;
  /** valid_ts为有效日期，值为秒级时间戳（（如1680570420代表2023-04-04 09:07:00）） */
  ValidTS?: number;
  /** 实例Id */
  InstanceId?: string;
  /** WAF实例类型，sparta-waf表示SAAS型WAF，clb-waf表示负载均衡型WAF */
  Edition?: string;
  /** 数据来源，batch表示批量防护IP黑白名单，custom或空表示单域名自定义IP黑白名单 */
  SourceType?: string;
  /** 备注 */
  Note?: string;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType?: string;
  /** 定时配置详情 */
  JobDateTime?: JobDateTime;
}

declare interface ModifyIpAccessControlResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMContentRuleRequest {
  /** 名称 */
  Name: string;
  /** 优先级 */
  Priority: number;
  /** 规则开关 */
  Status: number;
  /** 检测范围，1：入向，2：出向，3：入向和出向 */
  CheckType: number;
  /** 检测内容匹配 */
  RuleItem: RuleItem[];
  /** 匹配条件 */
  Options: LLMOptionsItem[];
  /** 域名 */
  Domain?: string;
  /** 动作，观察monitor，拦截intercept */
  ActionType?: string;
  /** 响应提示内容 */
  ResponseText?: string;
  /** 规则需要启用的SessionID */
  SessionApplied?: string[];
  /** 规则ID，新增时填0 */
  RuleId?: string;
  /** 拦截页面id */
  PageId?: number;
  /** 检测内容and or表达式,默认为and */
  ContentLogicalOp?: string;
  /** 实例id，必填项 */
  InstanceId?: string;
  /** 代答类型：1-内置可信模型安全代答，2-自定义代答(ActionType=reply)时生效枚举值：1： 内置可信模型安全代答2： 自定义代答(ActionType=reply)时生效 */
  ReplyType?: number;
  /** 自定义回答模板 */
  CustomReplyRuleId?: string;
  /** 模态类型：0-文本（默认），1-图片枚举值：0： 文本1： 图片 */
  ModalType?: number;
  /** 规则类别：black-普通规则(默认)，white-白名单规则；空值按black处理。white时ActionType仅允许pass(放行)，RuleItem支持白名单匹配字段(Key: ip/geo/type/content/chat_id/user_id/tool_name/tool_args/keyword_whitelist；Op: belong/not_belong/equal/not_equal/contain/not_contain/prefix/suffix/wildcard) */
  Category?: string;
  /** 白名单规则生效范围：多个serviceId/domain列表（Category=white时使用），表示该白名单规则同时生效于哪些域名/serviceId。黑名单规则不使用此字段。 */
  Domains?: string[];
  /** 加白生效模块type列表（Category=white时使用），表示该白名单规则命中后对哪些防护模块生效(放行)。取值：2-算力消耗规则，3-自定义防护规则，4-ToolCall防护，5-提示词攻击防护，6-内容合规检测，7-敏感数据检测。 */
  AppliedModules?: number[];
  /** 严重程度：critical-超高危，high-高危，medium-中危(默认)，low-低危。命中该规则时攻击日志按此展示风险等级；不传或空值按medium处理。枚举值：critical： 超高危high： 高危medium： 中危(默认)low： 低危 */
  RiskLevel?: string;
}

declare interface ModifyLLMContentRuleResponse {
  /** 操作的RuleId */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMContentRuleStatusRequest {
  /** 状态 */
  Status: number;
  /** Id列表 */
  Ids: string[];
  /** 域名 */
  Domain?: string;
}

declare interface ModifyLLMContentRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMKeywordLibraryRequest {
  /** 新增的关键词库列表 */
  LibList: LLMKeywordLibrary[];
}

declare interface ModifyLLMKeywordLibraryResponse {
  /** 成功创建的列表id */
  RuleIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMSdkAccessRequest {
  /** 要接入的应用名称 */
  Name: string;
  /** 实例id */
  InstanceId: string;
  /** serviceid */
  Domain: string;
  /** 备注 */
  Remark?: string;
}

declare interface ModifyLLMSdkAccessResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMStatusRequest {
  /** 开关状态。true：开启，false：关闭。 */
  Status: boolean;
  /** 需要操作的域名或者serviceid */
  Domain: string;
  /** 开关类型，用于指定要操作的防护模块开关。取值如下：1：防护总开关，控制大模型防护功能的全局开启/关闭。2：算力消耗防护规则开关，控制算力消耗限制功能的开启/关闭。3：自定义防护规则开关，控制内容安全自定义规则功能的开启/关闭。4：ToolCall 防护开关，控制工具调用安全检测功能的开启/关闭。5：提示词攻击防护开关，控制提示词注入/越狱攻击检测功能的开启/关闭。6：内容合规检测开关，控制输入输出内容合规检测功能的开启/关闭。7：敏感数据检测开关，控制敏感信息泄露检测（DLP）功能的开启/关闭。8：Skill 安全检测开关，控制 Skill/Plugin 调用安全检测功能的开启/关闭。9：意图行为检测开关，控制用户意图识别与行为检测功能的开启/关闭。10：恶意URL检测开关，控制响应中恶意链接检测功能的开启/关闭。 */
  SwitchType: number;
  /** WAF 实例 ID，表示当前操作所属的 WAF 实例。可通过 DescribeInstances 接口获取。 */
  InstanceId?: string;
}

declare interface ModifyLLMStatusResponse {
  /** 操作结果，成功时返回 "Success"。 */
  Res?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMWafDLPRuleRequest {
  /** 要修改的规则id列表 */
  RuleIds: string[];
  /** SDK 模式传 ServiceId（与 Domain 二选一） */
  ServiceId?: string;
  /** 动作 */
  RuleAction?: string;
  /** 开关 */
  Status?: number;
  /** 实例id */
  InstanceId?: string;
  /** 检测方向：1是入向，2是出向，3是入向和出向都检测 */
  Direction?: number;
  /** 域名模式传 Domain（与 ServiceId 二选一） */
  Domain?: string;
}

declare interface ModifyLLMWafDLPRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMWafProtectRuleRequest {
  /** 要修改的规则id列表 */
  RuleIds: string[];
  /** SDK 模式传 ServiceId（与 Domain 二选一） */
  ServiceId?: string;
  /** 规则动作 */
  RuleAction?: string;
  /** 开关 */
  Status?: number;
  /** 实例id */
  InstanceId?: string;
  /** 检测方向：1是入向，2是出向，3是入向和出向都检测 */
  Direction?: number;
  /** 域名模式传 Domain（与 ServiceId 二选一） */
  Domain?: string;
}

declare interface ModifyLLMWafProtectRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLLMWafToolCallRuleRequest {
  /** 服务ID */
  ServiceId: string;
  /** 要修改的规则id列表 */
  RuleIds: string[];
  /** 规则动作 */
  RuleAction?: string;
  /** 开关 */
  Status?: number;
  /** 实例id */
  InstanceId?: string;
}

declare interface ModifyLLMWafToolCallRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyModuleStatusRequest {
  /** 需要设置的domain */
  Domain: string;
  /** Web 安全模块开关，0或1 */
  WebSecurity: number;
  /** 访问控制模块开关，0或者1 */
  AccessControl: number;
  /** CC模块开关，0或者1 */
  CcProtection: number;
  /** API安全模块开关，0或者1 */
  ApiProtection: number;
  /** API安全检测开关，0关闭1开启 */
  ApiDetect?: number;
  /** 防篡改模块开关，0或者1 */
  AntiTamper?: number;
  /** 防泄漏模块开关，0或者1 */
  AntiLeakage?: number;
  /** 限流模块开关，0或1 */
  RateLimit?: number;
  /** gzip 开关 */
  GzipAnalysis?: number;
}

declare interface ModifyModuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjectRequest {
  /** 修改对象标识 */
  ObjectId: string;
  /** 改动作类型:Status修改开关，InstanceId绑定实例, Proxy设置代理状态 */
  OpType: string;
  /** 新的Waf开关状态，如果和已有状态相同认为修改成功。状态可以为0或1 */
  Status?: number;
  /** 新的实例ID，如果和已绑定的实例相同认为修改成功 */
  InstanceId?: string;
  /** 是否开启代理，0:不开启,1:以XFF的第一个IP地址作为客户端IP,2:以remote_addr作为客户端IP,3:从指定的头部字段获取客户端IP，字段通过IpHeaders字段给出(OpType为Status或Proxy时，该值有效) */
  Proxy?: number;
  /** IsCdn=3时，需要填此参数，表示自定义header(OpType为Status或Proxy时，该值有效) */
  IpHeaders?: string[];
  /** 对象所属集团成员appid */
  MemberAppId?: number;
  /** 对象所属集团成员uin */
  MemberUin?: string;
  /** 标签信息 */
  Tags?: TagInfo[];
}

declare interface ModifyObjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjectsRequest {
  /** 修改对象标识 */
  ObjectId: string[];
  /** 改动作类型:InstanceId绑定实例；UnbindInstance解绑实例。 */
  OpType: string;
  /** 新的实例ID，如果和已绑定的实例相同认为修改成功 */
  InstanceId?: string;
  /** 对象列表，仅跨账号接入使用 */
  Objects?: Object[];
}

declare interface ModifyObjectsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspDomainUpdateStatusRequest {
  /** 域名 */
  Domain: string;
  /** 新规则状态，0为关闭，1为开启，2为仅观察 */
  UpdateStatus: number;
}

declare interface ModifyOwaspDomainUpdateStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspRuleStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则开关，0：关闭、1：开启、2：只观察 */
  RuleStatus: number;
  /** 是否全选 */
  SelectAll: boolean;
  /** 规则ID列表 */
  RuleIDs?: string[];
  /** 如果反转需要传入类型 */
  TypeId?: number;
  /** 修改原因 0：无(兼容记录为空) 1：业务自身特性误报避免 2：规则误报上报 3：核心业务规则灰度 4：其它 */
  Reason?: number;
}

declare interface ModifyOwaspRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspRuleTypeActionRequest {
  /** 域名 */
  Domain: string;
  /** 规则类型ID列表 */
  TypeIDs: string[];
  /** 规则类型的防护模式，0：观察、1：拦截 */
  RuleTypeAction: number;
}

declare interface ModifyOwaspRuleTypeActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspRuleTypeLevelRequest {
  /** 域名 */
  Domain: string;
  /** 规则类型ID列表 */
  TypeIDs: string[];
  /** 规则的防护等级，100：宽松、200：正常、300：严格、400：超严格 */
  RuleTypeLevel: number;
}

declare interface ModifyOwaspRuleTypeLevelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspRuleTypeStatusRequest {
  /** 域名 */
  Domain: string;
  /** 规则类型ID列表 */
  TypeIDs: string[];
  /** 规则类型的开关状态，0：关闭、1：开启 */
  RuleTypeStatus: number;
}

declare interface ModifyOwaspRuleTypeStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOwaspWhiteRuleRequest {
  /** 规则ID */
  RuleId: number;
  /** 规则名称 */
  Name: string;
  /** 域名 */
  Domain: string;
  /** 规则匹配策略列表 */
  Strategies: Strategy[];
  /** 加白的规则ID列表 */
  Ids: number[];
  /** 加白的类型，0:按照特定规则ID加白, 1:按照规则类型加白 */
  Type: number;
  /** 规则执行的方式，TimedJob为定时执行，CronJob为周期执行 */
  JobType: string;
  /** 定时任务配置 */
  JobDateTime: JobDateTime;
  /** 如果没有设置JobDateTime字段则用此字段，0表示永久生效，其它表示定时生效的截止时间（单位为秒） */
  ExpireTime: number;
  /** 规则状态，0：关闭、1：开启，默认为开启 */
  Status?: number;
  /** 匹配条件的逻辑关系，支持and、or，分别表示多个逻辑匹配条件是与、或的关系 */
  LogicalOp?: string;
}

declare interface ModifyOwaspWhiteRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProtectGroupRequest {
  /** 防护对象组名称 */
  Name: string;
  /** 防护对象组ID */
  GroupId: number;
  /** 防护对象组备注 */
  Remark?: string;
  /** 防护对象组的应用范围 */
  Domains?: string[];
}

declare interface ModifyProtectGroupResponse {
  /** 防护对象组的ID */
  GroupId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProtectionLevelRequest {
  /** 客户域名 */
  Domain?: string;
  /** 防护等级,100,200,300 */
  Level?: number;
}

declare interface ModifyProtectionLevelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProtectionStatusRequest {
  /** 域名 */
  Domain: string;
  /** 1：开启WAF开关，0：关闭WAF开关 */
  Status: number;
  /** WAF的版本，clb-waf代表负载均衡WAF、sparta-waf代表SaaS WAF，默认是sparta-waf。 */
  Edition?: string;
}

declare interface ModifyProtectionStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySpartaProtectionModeRequest {
  /** 域名 */
  Domain: string;
  /** 防护状态：10：规则观察&&AI关闭模式，11：规则观察&&AI观察模式，12：规则观察&&AI拦截模式20：规则拦截&&AI关闭模式，21：规则拦截&&AI观察模式，22：规则拦截&&AI拦截模式 */
  Mode: number;
  /** WAF的版本，clb-waf代表负载均衡WAF、sparta-waf代表SaaS WAF，默认是sparta-waf。 */
  Edition?: string;
  /** 0是修改规则引擎状态，1是修改AI的状态 */
  Type?: number;
  /** 实例id */
  InstanceID?: string;
}

declare interface ModifySpartaProtectionModeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySpartaProtectionRequest {
  /** 域名 */
  Domain: string;
  /** 必填项。域名唯一ID */
  DomainId: string;
  /** 必填项。域名所属实例id */
  InstanceID: string;
  /** 证书类型。0：仅配置HTTP监听端口，没有证书1：证书来源为自有证书2：证书来源为托管证书 */
  CertType?: number;
  /** CertType为1时，需要填充此参数，表示自有证书的证书链 */
  Cert?: string;
  /** CertType为1时，需要填充此参数，表示自有证书的私钥 */
  PrivateKey?: string;
  /** CertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  SSLId?: string;
  /** waf前是否部署有七层代理服务。0：没有部署代理服务1：有部署代理服务，waf将使用XFF获取客户端IP2：有部署代理服务，waf将使用remote_addr获取客户端IP3：有部署代理服务，waf将使用ip_headers中的自定义header获取客户端IP */
  IsCdn?: number;
  /** 服务配置有HTTPS端口时，HTTPS的回源协议。http：使用http协议回源，和HttpsUpstreamPort配合使用https：使用https协议回源 */
  UpstreamScheme?: string;
  /** HTTPS回源端口,仅UpstreamScheme为http时需要填当前字段 */
  HttpsUpstreamPort?: string;
  /** 是否开启HTTP强制跳转到HTTPS。0：不强制跳转1：开启强制跳转 */
  HttpsRewrite?: number;
  /** 回源类型。0：通过IP回源1：通过域名回源 */
  UpstreamType?: number;
  /** 域名回源时的回源域名。UpstreamType为1时，需要填充此字段 */
  UpstreamDomain?: string;
  /** IP回源时的回源IP列表。UpstreamType为0时，需要填充此字段 */
  SrcList?: string[];
  /** 是否开启HTTP2，需要开启HTTPS协议支持。0：关闭1：开启 */
  IsHttp2?: number;
  /** 是否开启WebSocket支持。0：关闭1：开启 */
  IsWebsocket?: number;
  /** 回源负载均衡策略。0：轮询1：IP hash2：加权轮询 */
  LoadBalance?: number;
  /** 是否开启灰度，0表示不开启灰度。 */
  IsGray?: number;
  /** 域名所属实例类型 */
  Edition?: string;
  /** 端口信息，可通过DescribeDomains接口获取具体参数信息。 */
  Ports?: SpartaProtectionPort[];
  /** 是否开启长连接。0： 短连接1： 长连接 */
  IsKeepAlive?: string;
  /** 目前填0即可。anycast IP类型开关： 0 普通IP 1 Anycast IP */
  Anycast?: number;
  /** 回源IP列表各IP的权重，和SrcList一一对应。当且仅当UpstreamType为0，并且SrcList有多个IP，并且LoadBalance为2时需要填写，否则填 [] */
  Weights?: number[];
  /** 是否开启主动健康检测。0：不开启1：开启 */
  ActiveCheck?: number;
  /** TLS版本信息 */
  TLSVersion?: number;
  /** 加密套件信息 */
  Ciphers?: number[];
  /** 加密套件模板。0：不支持选择，使用默认模板 1：通用型模板 2：安全型模板3：自定义模板 */
  CipherTemplate?: number;
  /** WAF与源站的连接超时时间，默认10s。 */
  ProxyConnectTimeout?: number;
  /** WAF与源站的读超时时间，默认300s。 */
  ProxyReadTimeout?: number;
  /** WAF与源站的写超时时间，默认300s。 */
  ProxySendTimeout?: number;
  /** WAF回源时的SNI类型。0：关闭SNI，不配置client_hello中的server_name1：开启SNI，client_hello中的server_name为防护域名2：开启SNI，SNI为域名回源时的源站域名3：开启SNI，SNI为自定义域名 */
  SniType?: number;
  /** SniType为3时，需要填此参数，表示自定义的SNI； */
  SniHost?: string;
  /** IsCdn=3时，需要填此参数，表示自定义header */
  IpHeaders?: string[];
  /** 是否开启XFF重置。0：关闭1：开启 */
  XFFReset?: number;
  /** 域名备注信息 */
  Note?: string;
  /** 自定义回源Host。默认为空字符串，表示使用防护域名作为回源Host。 */
  UpstreamHost?: string;
  /** 是否开启缓存。 0：关闭 1：开启 */
  ProxyBuffer?: number;
  /** 是否开启拨测。 0: 禁用拨测 1: 启用拨测。默认启用拨测 */
  ProbeStatus?: number;
  /** 国密选项。0：不开启国密 1：在原有TLS选项的基础上追加支持国密 2：开启国密并仅支持国密客户端访问 */
  GmType?: number;
  /** 国密证书类型。0：无国密证书 1：证书来源为自有国密证书 2：证书来源为托管国密证书 */
  GmCertType?: number;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的证书链 */
  GmCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的私钥 */
  GmPrivateKey?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书 */
  GmEncCert?: string;
  /** GmCertType为1时，需要填充此参数，表示自有国密证书的加密证书的私钥 */
  GmEncPrivateKey?: string;
  /** GmCertType为2时，需要填充此参数，表示腾讯云SSL平台托管的证书id */
  GmSSLId?: string;
  /** 回源策略。枚举值：0：负载均衡回源（默认值）1：分流回源2：五元组精准回源，每个服务端口通过 UpstreamIps 单独配置回源 IP。仅高级版及以上可用，且仅支持 IP 回源 */
  UpstreamPolicy?: number;
  /** 分流回源时生效，分流回源的规则。 */
  UpstreamRules?: UpstreamRule[];
  /** 业务场景。0：默认值，表示常规业务场景 1：大模型业务场景 */
  UseCase?: number;
  /** gzip开关。0：关闭 1：默认值，打开 */
  Gzip?: number;
}

declare interface ModifySpartaProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserLevelRequest {
  /** 域名 */
  Domain: string;
  /** 防护规则等级 300=standard，400=extended */
  Level: number;
}

declare interface ModifyUserLevelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserSignatureClassRequest {
  /** 域名 */
  Domain?: string;
  /** 规则类型ID */
  TypeID?: string;
  /** 规则类型状态，0:关闭，1:开启 */
  Status?: number;
}

declare interface ModifyUserSignatureClassResponse {
  /** 规则类型ID */
  TypeID?: string;
  /** 规则类型状态，0：关闭，1：开启 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserSignatureRuleRequest {
  /** 域名 */
  Domain: string;
  /** 主类id */
  MainClassID?: string;
  /** 主类开关0=关闭，1=开启，2=只告警 */
  Status?: number;
  /** 下发修改的规则列表 */
  RuleID?: ReqUserRule[];
}

declare interface ModifyUserSignatureRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserSignatureRuleV2Request {
  /** 域名 */
  Domain: string;
  /** 主类id */
  MainClassID?: string;
  /** 主类开关0=关闭，1=开启，2=只告警 */
  Status?: number;
  /** 下发修改的规则列表 */
  RuleID?: ReqUserRule[];
}

declare interface ModifyUserSignatureRuleV2Response {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWafAutoDenyRulesRequest {
  /** 域名 */
  Domain: string;
  /** 触发IP封禁的攻击次数阈值，范围为2~100次 */
  AttackThreshold: number;
  /** IP封禁统计时间，范围为1-60分钟 */
  TimeThreshold: number;
  /** 触发IP封禁后的封禁时间，范围为5~360分钟 */
  DenyTimeThreshold: number;
  /** 自动封禁状态，0表示关闭，1表示打开 */
  DefenseStatus: number;
}

declare interface ModifyWafAutoDenyRulesResponse {
  /** 成功的状态码，需要JSON解码后再使用，返回的格式是{"域名":"状态"}，成功的状态码为Success，其它的为失败的状态码（yunapi定义的错误码） */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWafThreatenIntelligenceRequest {
  /** 配置WAF威胁情报封禁模块详情 */
  WafThreatenIntelligenceDetails?: WafThreatenIntelligenceDetails;
}

declare interface ModifyWafThreatenIntelligenceResponse {
  /** 当前WAF威胁情报封禁模块详情 */
  WafThreatenIntelligenceDetails?: WafThreatenIntelligenceDetails;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWebshellStatusRequest {
  /** 域名webshell状态 */
  Webshell: WebshellStatus;
}

declare interface ModifyWebshellStatusResponse {
  /** 成功的状态码，需要JSON解码后再使用，返回的格式是{"域名":"状态"}，成功的状态码为Success，其它的为失败的状态码（yunapi定义的错误码） */
  Success?: ResponseCode;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PostAttackDownloadTaskRequest {
  /** 查询的域名，所有域名使用all */
  Domain: string;
  /** 查询起始时间 */
  StartTime: string;
  /** 查询结束时间 */
  EndTime: string;
  /** Lucene语法 */
  QueryString: string;
  /** 任务名称 */
  TaskName: string;
  /** 默认为desc，可以取值desc和asc */
  Sort?: string;
  /** 下载的日志条数 */
  Count?: number;
}

declare interface PostAttackDownloadTaskResponse {
  /** 任务task id */
  Flow?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryBypassAllStatusRequest {
}

declare interface QueryBypassAllStatusResponse {
  /** 该用户是否被加入了全局的bypass列表 */
  Result: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryClientMsgRequest {
  /** 域名 */
  Domain: string;
}

declare interface QueryClientMsgResponse {
  /** 0表示关闭，1表示开启 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RefreshAccessCheckResultRequest {
  /** 域名 */
  Domain: string;
}

declare interface RefreshAccessCheckResultResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveBypassAllRuleRequest {
}

declare interface RemoveBypassAllRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SearchAccessLogRequest {
  /** 客户要查询的日志主题ID，每个客户都有对应的一个主题，新版本此字段填空字符串可通过查询日志主题列表接口 DescribeTopics 获取或在控制台查看 */
  TopicId: string;
  /** 要查询的日志的起始时间，Unix时间戳，单位ms */
  From: number;
  /** 要查询的日志的结束时间，Unix时间戳，单位ms */
  To: number;
  /** 查询语句，语句长度最大为4096 */
  Query: string;
  /** 单次查询返回的日志条数，最大值为100 */
  Limit?: number;
  /** 新版本此字段失效，填空字符串，翻页使用Page */
  Context?: string;
  /** 日志接口是否按时间排序返回；可选值：asc(升序)、desc(降序)，默认为 desc */
  Sort?: string;
  /** 第几页，从0开始。新版本接口字段 */
  Page?: number;
}

declare interface SearchAccessLogResponse {
  /** 新接口此字段失效，默认返回空字符串 */
  Context?: string;
  /** 日志查询结果是否全部返回，其中，“true”表示结果返回，“false”表示结果为返回 */
  ListOver?: boolean;
  /** 返回的是否为分析结果，其中，“true”表示返回分析结果，“false”表示未返回分析结果 */
  Analysis?: boolean;
  /** 如果Analysis为True，则返回分析结果的列名，否则为空 */
  ColNames?: string[];
  /** 日志查询结果；当Analysis为True时，可能返回为null注意：此字段可能返回 null，表示取不到有效值 */
  Results?: AccessLogInfo[];
  /** 日志分析结果；当Analysis为False时，可能返回为null注意：此字段可能返回 null，表示取不到有效值 */
  AnalysisResults?: AccessLogItems[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SearchAttackLogRequest {
  /** 查询的域名，所有域名使用all */
  Domain: string;
  /** 查询起始时间 */
  StartTime: string;
  /** 查询结束时间 */
  EndTime: string;
  /** 接口升级，这个字段传空字符串,翻页使用Page字段 */
  Context: string;
  /** Lucene语法 */
  QueryString: string;
  /** 查询的数量，默认10条，最多100条 */
  Count?: number;
  /** 默认为desc，可以取值desc和asc */
  Sort?: string;
  /** 第几页，从0开始 */
  Page?: number;
}

declare interface SearchAttackLogResponse {
  /** 当前返回的攻击日志条数 */
  Count?: number;
  /** 接口升级，此字段无效，默认返回空字符串 */
  Context?: string;
  /** 攻击日志数组条目内容 */
  Data?: AttackLogInfo[];
  /** CLS接口返回内容 */
  ListOver?: boolean;
  /** CLS接口返回内容，标志是否启动新版本索引 */
  SqlFlag?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SearchLogRequest {
  /** 要检索分析的日志的起始时间，Unix时间戳（毫秒） */
  From: number;
  /** 要检索分析的日志的结束时间，Unix时间戳（毫秒） */
  To: number;
  /** 检索分析语句，需要进行base64编码，最大长度为12KB语句由 [检索条件] | [SQL语句]构成，无需对日志进行统计分析时，可省略其中的管道符 | 及SQL语句使用*或空字符串可查询所有日志 */
  Query: string;
  /** 检索语法规则，默认值为0，推荐使用1 (CQL语法)。0：Lucene语法，1：CQL语法。详细说明参见检索条件语法规则 */
  SyntaxRule?: number;
  /** 日志主题ID，可以通过DescribeTopics接口获取,访问日志主题ID和攻击日志主题ID方式不同，注意DescribeTopics接口使用方法 */
  TopicId?: string;
  /** 原始日志是否按时间排序返回；可选值：asc(升序)、desc(降序)，默认为 desc注意：* 仅当检索分析语句(Query)不包含SQL时有效* SQL结果排序方式参考SQL ORDER BY语法 */
  Sort?: string;
  /** 表示单次查询返回的原始日志条数，默认为100，最大值为1000。注意：* 仅当检索分析语句(Query)不包含SQL时有效* SQL结果条数指定方式参考SQL LIMIT语法可通过两种方式获取后续更多日志：* Context:透传上次接口返回的Context值，获取后续更多日志，总计最多可获取1万条原始日志* Offset:偏移量，表示从第几行开始返回原始日志，无日志条数限制 */
  Limit?: number;
  /** 查询原始日志的偏移量，表示从第几行开始返回原始日志，默认为0。 注意：* 仅当检索分析语句(Query)不包含SQL时有效* 不能与Context参数同时使用* 仅适用于单日志主题检索 */
  Offset?: number;
  /** 透传上次接口返回的Context值，可获取后续更多日志，总计最多可获取1万条原始日志，过期时间1小时。注意：* 透传该参数时，请勿修改除该参数外的其它参数* 仅适用于单日志主题检索，检索多个日志主题时，请使用Topics中的Context* 仅当检索分析语句(Query)不包含SQL时有效，SQL获取后续结果参考SQL LIMIT语法 */
  Context?: string;
  /** 执行统计分析（Query中包含SQL）时，是否对原始日志先进行采样，再进行统计分析。0：自动采样;0～1：按指定采样率采样，例如0.02;1：不采样，即精确分析默认值为1 */
  SamplingRate?: number;
  /** 为true代表使用新的检索结果返回方式，输出参数AnalysisRecords和Columns有效为false时代表使用老的检索结果返回方式, 输出AnalysisResults和ColNames有效两种返回方式在编码格式上有少量区别，建议使用true */
  UseNewAnalysis?: boolean;
}

declare interface SearchLogResponse {
  /** 透传本次接口返回的Context值，可获取后续更多日志，过期时间1小时。注意：* 仅适用于单日志主题检索，检索多个日志主题时，请使用Topics中的Context */
  Context?: string;
  /** 符合检索条件的日志是否已全部返回，如未全部返回可使用Context参数获取后续更多日志注意：仅当检索分析语句(Query)不包含SQL时有效 */
  ListOver?: boolean;
  /** 返回的是否为统计分析（即SQL）结果 */
  Analysis?: boolean;
  /** 匹配检索条件的原始日志 */
  Results?: LogInfo[] | null;
  /** 日志统计分析结果的列名当UseNewAnalysis为false时生效 */
  ColNames?: string[] | null;
  /** 日志统计分析结果当UseNewAnalysis为false时生效 */
  AnalysisResults?: LogItems[] | null;
  /** 日志统计分析结果当UseNewAnalysis为true时生效 */
  AnalysisRecords?: string[] | null;
  /** 日志统计分析结果的列属性当UseNewAnalysis为true时生效 */
  Columns?: Column[] | null;
  /** 本次统计分析使用的采样率 */
  SamplingRate?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SwitchDomainRulesRequest {
  /** 域名 */
  Domain?: string;
  /** 规则列表 */
  Ids?: number[];
  /** 开关状态，0表示关闭，1表示开启，2表示只观察 */
  Status?: number;
  /** 设置为观察模式原因，1表示业务自身原因观察，2表示系统规则误报上报，3表示核心业务灰度观察，4表示其他 */
  Reason?: number;
}

declare interface SwitchDomainRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SwitchElasticModeRequest {
  /** 版本，只能是sparta-waf, clb-waf, cdn-waf */
  Edition: string;
  /** 0代表关闭，1代表打开 */
  Mode: number;
  /** 实例id */
  InstanceID?: string;
}

declare interface SwitchElasticModeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateProtectionModesRequest {
  /** 域名 */
  Domain: string;
  /** 资源类型 */
  Edition: string;
  /** 大类规则ID */
  TypeIDs: string[];
  /** 0表示观察，1表示拦截 */
  Mode: number;
}

declare interface UpdateProtectionModesResponse {
  /** 操作结果 */
  CommonRsp?: CommonRspData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRateLimitV2Request {
  /** 域名 */
  Domain: string;
  /** 规则ID */
  LimitRuleId: number;
  /** 规则名 */
  Name: string;
  /** 优先级 */
  Priority: number;
  /** 开关，0关闭，1开启 */
  Status: number;
  /** 支持API，Domain。如果基于API，则LimitPaths不能为空，否则LimitPaths为空 */
  LimitObject: string;
  /** 限流策略，0:观察,1:拦截，2:人机 */
  LimitStrategy: number;
  /** 基于Header参数名限流 */
  LimitHeaderName?: LimitHeaderName;
  /** 限流方法 */
  LimitMethod?: LimitMethod;
  /** 限流路径 */
  LimitPaths?: LimitPath;
  /** 限流Headers */
  LimitHeaders?: LimitHeader[];
  /** 限流窗口 */
  LimitWindow?: LimitWindow;
  /** 基于Get参数名限流 */
  GetParamsName?: MatchOption;
  /** 基于Get参数值限流 */
  GetParamsValue?: MatchOption;
  /** 基于Post参数名限流 */
  PostParamsName?: MatchOption;
  /** 基于Post参数值限流 */
  PostParamsValue?: MatchOption;
  /** 基于IP归属地限流 */
  IpLocation?: MatchOption;
  /** 重定向信息,当LimitStrategy为重定向时，此字段必填 */
  RedirectInfo?: RedirectInfo;
  /** 拦截页面,0表示429，否则填写blockPageID */
  BlockPage?: number;
  /** 限流对象来源，0：手动填写，1：API资产 */
  ObjectSrc?: number;
  /** 是否共享配额，只有当对象为URL时有效，false表示URL独享配额，true表示所有URL共享配额 */
  QuotaShare?: boolean;
  /** 路径选项,可配置每个路径的请求方法 */
  PathsOption?: PathItem[];
  /** 限流执行顺序，0：默认情况，限流优先，1：安全防护优先 */
  Order?: number;
  /** 统一匹配条件列表，复用ACL自定义策略结构，条件数量上限10条。MatchConditions非空时引擎只走新字段 */
  MatchConditions?: Strategy[];
  /** 条件间逻辑：and(默认)/or */
  ConditionLogic?: string;
}

declare interface UpdateRateLimitV2Response {
  /** 操作结果 */
  BaseInfo?: RateLimitCommonRsp;
  /** 操作的规则ID */
  LimitRuleID?: number;
  /** 所属域名 */
  Domain?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UploadSkillSecScanRequest {
  /** 服务ID */
  ServiceId: string;
  /** zip压缩包base64编码后的数据（大小不超过10MB），与FileUrl二选一互斥；超过10MB请使用FileUrl传入COS公网下载链接 */
  FileData?: string;
  /** 腾讯云COS公网HTTPS预签名下载链接，与FileData二选一互斥 */
  FileUrl?: string;
  /** skills文件压缩之后的文件名，.zip结尾 */
  FileName?: string;
}

declare interface UploadSkillSecScanResponse {
  /** 上传结果 */
  Data?: SkillScanUploadData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpsertCCAutoStatusRequest {
  /** 域名 */
  Domain: string;
  /** 状态值 */
  Value: number;
  /** 版本：clb-waf, sparta-waf */
  Edition?: string;
}

declare interface UpsertCCAutoStatusResponse {
  /** 正常情况为null */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpsertCCRuleRequest {
  /** 域名 */
  Domain: string;
  /** 名称 */
  Name: string;
  /** CC规则开关，0表示关闭，1表示开启 */
  Status: number;
  /** 高级模式（是否使用Session检测），0表示不启用，1表示启用 */
  Advance: string;
  /** CC检测阈值 */
  Limit: string;
  /** CC检测周期 */
  Interval: string;
  /** 动作，20表示观察，21表示人机识别，22表示拦截，23表示精准拦截，26表示精准人机识别，27表示JS校验 */
  ActionType: string;
  /** 优先级 */
  Priority: number;
  /** 动作有效时间，单位：秒，取值范围60~604800（即1分钟~7天） */
  ValidTime: number;
  /** 检测Url */
  Url?: string;
  /** 匹配方法，0表示等于，1表示前缀匹配，2表示包含，3表示不等于，6表示后缀匹配，7表示不包含 */
  MatchFunc?: number;
  /** CC的匹配条件JSON序列化的字符串，示例：[{"key":"Method","args":["=R0VU"],"match":"0","encodeflag":true}] Key可选值为 URL、Method、Post、Referer、Cookie、User-Agent、CustomHeader、IPLocation、CaptchaRisk、CaptchaDeviceRisk、CaptchaScore，match可选值为：当Key为URL的时候可选值为0（等于）、3（不等于）、1（前缀匹配）、6（后缀匹配）、2（包含）、7（不包含）。 当Key为Method的时候可选值为0（等于）、3（不等于）。 Key为Post的时候可选值为0（等于）、3（不等于），Key为Cookie的时候可选值为0（等于）、3（不等于）、2（包含）、7（不包含）， 当Key为Referer的时候可选值为0（等于）、3（不等于）、1（前缀匹配）、6（后缀匹配）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）， 当Key为User-Agent的时候可选值为0（等于）、3（不等于）、1（前缀匹配）、6（后缀匹配）、2（包含）、7（不包含）、12（存在）、5（不存在）、4（内容为空）， 当Key为CustomHeader的时候可选值为0（等于）、3（不等于）、2（包含）、7（不包含）、4（内容为空）、5（不存在）。 Key为IPLocation时，可选值为13（属于）、14（不属于）。 Key为CaptchaRisk时，可选值为15（数值等于）、16（数值不等于）、13（属于）、14（不属于）、12（存在）、5（不存在）。 Key为CaptchaDeviceRisk时，可选值为13（属于）、14（不属于）、12（存在）、5（不存在）。 Key为CaptchaScore时，可选值为15（数值等于）、17（数值大于）、18（数值小于）、19（数值大于等于）、20（数值小于等于）、12（存在）、5（不存在）。args用来表示匹配内容，需要设置encodeflag为true。当匹配字段（Key）为Post、Cookie、CustomHeader时，需要将具体的参数名和参数值分别进行Base64编码并去掉末尾的等号=，然后再用等号=连接起来，类似YWJj=ZGVm；当匹配字段（Key）为Referer、User-Agent时，只需将目标值进行Base64编码并去掉末尾的等号=，然后再在其前面用等号=来串接，类似=YWJj。 */
  OptionsArr?: string;
  /** waf版本，sparta-waf或者clb-waf */
  Edition?: string;
  /** CC规则类型，0表示基础规则，1表示高级规则 */
  Type?: number;
  /** 添加规则的来源事件id */
  EventId?: string;
  /** 规则需要启用的SessionID */
  SessionApplied?: number[];
  /** 规则ID，新增时填0 */
  RuleId?: number;
  /** 规则创建时间 */
  CreateTime?: number;
  /** url长度 */
  Length?: number;
  /** 限频方式 */
  LimitMethod?: string;
  /** cel表达式 */
  CelRule?: string;
  /** 配置方式的逻辑操作符，and或者or */
  LogicalOp?: string;
  /** 页面ID */
  PageId?: string;
  /** 动作灰度比例，默认值100 */
  ActionRatio?: number;
  /** 规则来源 */
  Source?: string;
  /** 定时任务类型：forever（永久生效）、TimedJob（定时执行）、CronJob（周期执行） */
  JobType?: string;
  /** 定时或周期任务时间配置 */
  JobDateTime?: JobDateTime;
  /** 规则过期时间（秒级Unix时间戳），0表示永不过期 */
  ExpireTime?: number;
  /** 有效性 */
  ValidStatus?: number;
}

declare interface UpsertCCRuleResponse {
  /** 一般为null */
  Data?: string;
  /** 操作的RuleId */
  RuleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpsertIpAccessControlRequest {
  /** 具体域名如：test.qcloudwaf.com全局域名为：global */
  Domain: string;
  /** IP 参数列表，json数组由IP，source，note，action，valid_ts组成。IP对应配置的IP地址，source固定为custom值，note为注释，action值42为黑名单，40为白名单，valid_ts为有效日期，值为秒级时间戳（（如1680570420代表2023-04-04 09:07:00）） */
  Items: string[];
  /** 实例Id */
  InstanceId?: string;
  /** WAF实例类型，sparta-waf表示SAAS型WAF，clb-waf表示负载均衡型WAF */
  Edition?: string;
  /** 可选值为：batch（批量添加）、bot、cc、custom（非批量添加时的默认值） */
  SourceType?: string;
}

declare interface UpsertIpAccessControlResponse {
  /** 添加或修改失败的条目 */
  FailedItems?: string;
  /** 添加或修改失败的数目 */
  FailedCount?: number;
  /** 添加或修改的IP数据Id列表 */
  Ids?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpsertSessionRequest {
  /** 域名入参限制：必填，必须为合法域名格式 */
  Domain: string;
  /** 会话来源位置取值说明：get-从URL查询参数中提取，post-从POST Body中提取，cookie-从Cookie中提取，header-从HTTP Header中提取入参限制：必填，取值范围为get/post/cookie/header */
  Source: string;
  /** 提取类别取值说明：location-按位置提取（使用StartOffset和EndOffset），match-按字符串匹配提取（使用KeyOrStartMat和EndMat），exact_key-按精准Key提取（使用Key字段）入参限制：必填，取值范围为location/match/exact_key */
  Category: string;
  /** 提取key或者起始匹配模式入参限制：最长32个字符，不允许包含MongoDB注入字符说明：当Category为match时，表示匹配的起始字符串；当Category为exact_key时，表示精确匹配的key名 */
  KeyOrStartMat: string;
  /** 结束匹配模式入参限制：必填，最长32个字符，不允许包含MongoDB注入字符说明：当Category为match时，表示匹配的结束字符串 */
  EndMat: string;
  /** 起始偏移位置入参限制：必填，整数字符串约束条件：EndOffset不能小于StartOffset，且EndOffset-StartOffset+1不能超过256说明：当Category为location时生效，表示从会话值中提取的起始字节位置 */
  StartOffset: string;
  /** 结束偏移位置入参限制：必填，整数字符串约束条件：不能小于StartOffset，且EndOffset-StartOffset+1不能超过256说明：当Category为location时生效，表示从会话值中提取的结束字节位置 */
  EndOffset: string;
  /** 版本 */
  Edition?: string;
  /** 会话名称说明：用于标识会话的可读名称 */
  SessionName?: string;
  /** 会话ID说明：传-1表示新增会话（系统自动生成ID），传已有ID表示更新该会话配置约束条件：新增时每个域名最多10条会话规则 */
  SessionID?: number;
  /** 会话标识参数（精准匹配key）入参限制：key中"."分隔的层级不超过2层说明：当Category为exact_key时使用，表示要精确匹配的参数名 */
  Key?: string;
}

declare interface UpsertSessionResponse {
  /** 结果 */
  Data?: string;
  /** 会话ID说明：新增时返回系统生成的SessionID，更新时返回请求中传入的SessionID */
  SessionID?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Waf Web 应用防火墙} */
declare interface Waf {
  (): Versions;
  /** 添加防篡改url {@link AddAntiFakeUrlRequest} {@link AddAntiFakeUrlResponse} */
  AddAntiFakeUrl(data: AddAntiFakeUrlRequest, config?: AxiosRequestConfig): AxiosPromise<AddAntiFakeUrlResponse>;
  /** 添加信息防泄漏规则 {@link AddAntiInfoLeakRulesRequest} {@link AddAntiInfoLeakRulesResponse} */
  AddAntiInfoLeakRules(data: AddAntiInfoLeakRulesRequest, config?: AxiosRequestConfig): AxiosPromise<AddAntiInfoLeakRulesResponse>;
  /** 添加封禁地域 {@link AddAreaBanAreasRequest} {@link AddAreaBanAreasResponse} */
  AddAreaBanAreas(data: AddAreaBanAreasRequest, config?: AxiosRequestConfig): AxiosPromise<AddAreaBanAreasResponse>;
  /** 增加规则引擎白名单 {@link AddAttackWhiteRuleRequest} {@link AddAttackWhiteRuleResponse} */
  AddAttackWhiteRule(data: AddAttackWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddAttackWhiteRuleResponse>;
  /** 批量新增自定义规则接口 {@link AddBatchCustomRuleRequest} {@link AddBatchCustomRuleResponse} */
  AddBatchCustomRule(data: AddBatchCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddBatchCustomRuleResponse>;
  /** 添加批量精准白名单规则 {@link AddBatchCustomWhiteRuleRequest} {@link AddBatchCustomWhiteRuleResponse} */
  AddBatchCustomWhiteRule(data: AddBatchCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddBatchCustomWhiteRuleResponse>;
  /** 添加自定义拦截页面 {@link AddBlockPageRequest} {@link AddBlockPageResponse} */
  AddBlockPage(data: AddBlockPageRequest, config?: AxiosRequestConfig): AxiosPromise<AddBlockPageResponse>;
  /** 添加一键bypass规则 {@link AddBypassAllRuleRequest} {@link AddBypassAllRuleResponse} */
  AddBypassAllRule(data?: AddBypassAllRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddBypassAllRuleResponse>;
  /** 新增自定义规则 {@link AddCustomRuleRequest} {@link AddCustomRuleResponse} */
  AddCustomRule(data: AddCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddCustomRuleResponse>;
  /** 添加精准白名单规则 {@link AddCustomWhiteRuleRequest} {@link AddCustomWhiteRuleResponse} */
  AddCustomWhiteRule(data: AddCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddCustomWhiteRuleResponse>;
  /** 增加域名规则白名单 {@link AddDomainWhiteRuleRequest} {@link AddDomainWhiteRuleResponse} */
  AddDomainWhiteRule(data?: AddDomainWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<AddDomainWhiteRuleResponse>;
  /** 创建服务id接口 {@link AddLLMSdkAccessRequest} {@link AddLLMSdkAccessResponse} */
  AddLLMSdkAccess(data: AddLLMSdkAccessRequest, config?: AxiosRequestConfig): AxiosPromise<AddLLMSdkAccessResponse>;
  /** 添加自定义响应页面 {@link AddResponsePageRequest} {@link AddResponsePageResponse} */
  AddResponsePage(data: AddResponsePageRequest, config?: AxiosRequestConfig): AxiosPromise<AddResponsePageResponse>;
  /** 添加SaaS型WAF防护域名 {@link AddSpartaProtectionRequest} {@link AddSpartaProtectionResponse} */
  AddSpartaProtection(data: AddSpartaProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<AddSpartaProtectionResponse>;
  /** 批量操作Tiga规则 {@link BatchOperateUserSignatureRulesRequest} {@link BatchOperateUserSignatureRulesResponse} */
  BatchOperateUserSignatureRules(data: BatchOperateUserSignatureRulesRequest, config?: AxiosRequestConfig): AxiosPromise<BatchOperateUserSignatureRulesResponse>;
  /** 创建访问日志导出 {@link CreateAccessExportRequest} {@link CreateAccessExportResponse} */
  CreateAccessExport(data: CreateAccessExportRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAccessExportResponse>;
  /** 批量cc规则添加更新接口 {@link CreateAndUpdateBatchCCRuleRequest} {@link CreateAndUpdateBatchCCRuleResponse} */
  CreateAndUpdateBatchCCRule(data: CreateAndUpdateBatchCCRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAndUpdateBatchCCRuleResponse>;
  /** 添加地域封禁规则 {@link CreateAreaBanRuleRequest} {@link CreateAreaBanRuleResponse} */
  CreateAreaBanRule(data: CreateAreaBanRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAreaBanRuleResponse>;
  /** 批量IP黑白名单新增接口 {@link CreateBatchIpAccessControlRequest} {@link CreateBatchIpAccessControlResponse} */
  CreateBatchIpAccessControl(data: CreateBatchIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBatchIpAccessControlResponse>;
  /** 计费实例创建订单 {@link CreateDealsRequest} {@link CreateDealsResponse} */
  CreateDeals(data: CreateDealsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDealsResponse>;
  /** 创建日志下载任务 {@link CreateExportRequest} {@link CreateExportResponse} */
  CreateExport(data: CreateExportRequest, config?: AxiosRequestConfig): AxiosPromise<CreateExportResponse>;
  /** 添加负载均衡型WAF防护域名 {@link CreateHostRequest} {@link CreateHostResponse} */
  CreateHost(data: CreateHostRequest, config?: AxiosRequestConfig): AxiosPromise<CreateHostResponse>;
  /** IP黑白名单新增接口 {@link CreateIpAccessControlRequest} {@link CreateIpAccessControlResponse} */
  CreateIpAccessControl(data: CreateIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<CreateIpAccessControlResponse>;
  /** 添加规则引擎白名单 {@link CreateOwaspWhiteRuleRequest} {@link CreateOwaspWhiteRuleResponse} */
  CreateOwaspWhiteRule(data: CreateOwaspWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOwaspWhiteRuleResponse>;
  /** 创建CKafka投递流任务 {@link CreatePostCKafkaFlowRequest} {@link CreatePostCKafkaFlowResponse} */
  CreatePostCKafkaFlow(data: CreatePostCKafkaFlowRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePostCKafkaFlowResponse>;
  /** 创建CLS投递流任务 {@link CreatePostCLSFlowRequest} {@link CreatePostCLSFlowResponse} */
  CreatePostCLSFlow(data?: CreatePostCLSFlowRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePostCLSFlowResponse>;
  /** 新建防护对象组 {@link CreateProtectGroupRequest} {@link CreateProtectGroupResponse} */
  CreateProtectGroup(data: CreateProtectGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProtectGroupResponse>;
  /** 创建自研版限流规则 {@link CreateRateLimitV2Request} {@link CreateRateLimitV2Response} */
  CreateRateLimitV2(data: CreateRateLimitV2Request, config?: AxiosRequestConfig): AxiosPromise<CreateRateLimitV2Response>;
  /** 删除访问日志导出 {@link DeleteAccessExportRequest} {@link DeleteAccessExportResponse} */
  DeleteAccessExport(data: DeleteAccessExportRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAccessExportResponse>;
  /** 删除防篡改url {@link DeleteAntiFakeUrlRequest} {@link DeleteAntiFakeUrlResponse} */
  DeleteAntiFakeUrl(data: DeleteAntiFakeUrlRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAntiFakeUrlResponse>;
  /** 信息防泄漏删除规则 {@link DeleteAntiInfoLeakRuleRequest} {@link DeleteAntiInfoLeakRuleResponse} */
  DeleteAntiInfoLeakRule(data: DeleteAntiInfoLeakRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAntiInfoLeakRuleResponse>;
  /** 删除攻击日志下载任务记录 {@link DeleteAttackDownloadRecordRequest} {@link DeleteAttackDownloadRecordResponse} */
  DeleteAttackDownloadRecord(data: DeleteAttackDownloadRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAttackDownloadRecordResponse>;
  /** 删除规则引擎白名单 {@link DeleteAttackWhiteRuleRequest} {@link DeleteAttackWhiteRuleResponse} */
  DeleteAttackWhiteRule(data: DeleteAttackWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAttackWhiteRuleResponse>;
  /** 删除批量自定义规则接口 {@link DeleteBatchCustomRuleRequest} {@link DeleteBatchCustomRuleResponse} */
  DeleteBatchCustomRule(data: DeleteBatchCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBatchCustomRuleResponse>;
  /** 删除批量精准白名单规则 {@link DeleteBatchCustomWhiteRuleRequest} {@link DeleteBatchCustomWhiteRuleResponse} */
  DeleteBatchCustomWhiteRule(data: DeleteBatchCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBatchCustomWhiteRuleResponse>;
  /** 批量IP黑白名单删除接口 {@link DeleteBatchIpAccessControlRequest} {@link DeleteBatchIpAccessControlResponse} */
  DeleteBatchIpAccessControl(data?: DeleteBatchIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBatchIpAccessControlResponse>;
  /** 删除自定义拦截页面 {@link DeleteBlockPageRequest} {@link DeleteBlockPageResponse} */
  DeleteBlockPage(data: DeleteBlockPageRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBlockPageResponse>;
  /** 场景化后删除Bot的UCB自定义规则 {@link DeleteBotSceneUCBRuleRequest} {@link DeleteBotSceneUCBRuleResponse} */
  DeleteBotSceneUCBRule(data: DeleteBotSceneUCBRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBotSceneUCBRuleResponse>;
  /** Waf CC V2 Delete接口 {@link DeleteCCRuleRequest} {@link DeleteCCRuleResponse} */
  DeleteCCRule(data: DeleteCCRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCCRuleResponse>;
  /** 删除自定义规则 {@link DeleteCustomRuleRequest} {@link DeleteCustomRuleResponse} */
  DeleteCustomRule(data: DeleteCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCustomRuleResponse>;
  /** 删除精准白名单规则 {@link DeleteCustomWhiteRuleRequest} {@link DeleteCustomWhiteRuleResponse} */
  DeleteCustomWhiteRule(data: DeleteCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCustomWhiteRuleResponse>;
  /** 删除域名规则白名单 {@link DeleteDomainWhiteRulesRequest} {@link DeleteDomainWhiteRulesResponse} */
  DeleteDomainWhiteRules(data?: DeleteDomainWhiteRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDomainWhiteRulesResponse>;
  /** 删除日志下载任务 {@link DeleteExportRequest} {@link DeleteExportResponse} */
  DeleteExport(data: DeleteExportRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteExportResponse>;
  /** 删除负载均衡型WAF域名 {@link DeleteHostRequest} {@link DeleteHostResponse} */
  DeleteHost(data: DeleteHostRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteHostResponse>;
  /** Waf IP黑白名单Delete接口 {@link DeleteIpAccessControlRequest} {@link DeleteIpAccessControlResponse} */
  DeleteIpAccessControl(data: DeleteIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteIpAccessControlResponse>;
  /** IP黑白名单删除接口 {@link DeleteIpAccessControlV2Request} {@link DeleteIpAccessControlV2Response} */
  DeleteIpAccessControlV2(data: DeleteIpAccessControlV2Request, config?: AxiosRequestConfig): AxiosPromise<DeleteIpAccessControlV2Response>;
  /** 删除大模型内容防护规则 {@link DeleteLLMContentRuleRequest} {@link DeleteLLMContentRuleResponse} */
  DeleteLLMContentRule(data: DeleteLLMContentRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLLMContentRuleResponse>;
  /** 删除关键词列表 {@link DeleteLLMKeywordLibraryRequest} {@link DeleteLLMKeywordLibraryResponse} */
  DeleteLLMKeywordLibrary(data?: DeleteLLMKeywordLibraryRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLLMKeywordLibraryResponse>;
  /** 删除llm-sdk接入信息 {@link DeleteLLMSdkAccessRequest} {@link DeleteLLMSdkAccessResponse} */
  DeleteLLMSdkAccess(data: DeleteLLMSdkAccessRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLLMSdkAccessResponse>;
  /** 删除用户自定义规则状态 {@link DeleteOwaspRuleStatusRequest} {@link DeleteOwaspRuleStatusResponse} */
  DeleteOwaspRuleStatus(data: DeleteOwaspRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteOwaspRuleStatusResponse>;
  /** 删除用户规则引擎白名单 {@link DeleteOwaspWhiteRuleRequest} {@link DeleteOwaspWhiteRuleResponse} */
  DeleteOwaspWhiteRule(data: DeleteOwaspWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteOwaspWhiteRuleResponse>;
  /** 删除防护对象组 {@link DeleteProtectGroupRequest} {@link DeleteProtectGroupResponse} */
  DeleteProtectGroup(data?: DeleteProtectGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProtectGroupResponse>;
  /** 解除防护对象组中的域名绑定 {@link DeleteProtectGroupDomainRequest} {@link DeleteProtectGroupDomainResponse} */
  DeleteProtectGroupDomain(data: DeleteProtectGroupDomainRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProtectGroupDomainResponse>;
  /** 删除自研版限流规则列表 {@link DeleteRateLimitsV2Request} {@link DeleteRateLimitsV2Response} */
  DeleteRateLimitsV2(data: DeleteRateLimitsV2Request, config?: AxiosRequestConfig): AxiosPromise<DeleteRateLimitsV2Response>;
  /** 删除自定义响应页面 {@link DeleteResponsePageRequest} {@link DeleteResponsePageResponse} */
  DeleteResponsePage(data: DeleteResponsePageRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteResponsePageResponse>;
  /** 删除CC攻击的session设置 {@link DeleteSessionRequest} {@link DeleteSessionResponse} */
  DeleteSession(data: DeleteSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSessionResponse>;
  /** 删除SaaS型WAF防护域名 {@link DeleteSpartaProtectionRequest} {@link DeleteSpartaProtectionResponse} */
  DeleteSpartaProtection(data: DeleteSpartaProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSpartaProtectionResponse>;
  /** 获取访问日志导出列表 {@link DescribeAccessExportsRequest} {@link DescribeAccessExportsResponse} */
  DescribeAccessExports(data: DescribeAccessExportsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessExportsResponse>;
  /** 访问日志快速分析统计 {@link DescribeAccessFastAnalysisRequest} {@link DescribeAccessFastAnalysisResponse} */
  DescribeAccessFastAnalysis(data: DescribeAccessFastAnalysisRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessFastAnalysisResponse>;
  /** 访问日志柱状趋势图 {@link DescribeAccessHistogramRequest} {@link DescribeAccessHistogramResponse} */
  DescribeAccessHistogram(data: DescribeAccessHistogramRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessHistogramResponse>;
  /** 获取访问日志索引配置信息 {@link DescribeAccessIndexRequest} {@link DescribeAccessIndexResponse} */
  DescribeAccessIndex(data?: DescribeAccessIndexRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessIndexResponse>;
  /** 查询后付费实例列表 {@link DescribeAfterPayInstancesRequest} {@link DescribeAfterPayInstancesResponse} */
  DescribeAfterPayInstances(data: DescribeAfterPayInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAfterPayInstancesResponse>;
  /** 获取防篡改信息 {@link DescribeAntiFakeRulesRequest} {@link DescribeAntiFakeRulesResponse} */
  DescribeAntiFakeRules(data: DescribeAntiFakeRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAntiFakeRulesResponse>;
  /** 获取信息防泄漏规则列表 {@link DescribeAntiInfoLeakageRulesRequest} {@link DescribeAntiInfoLeakageRulesResponse} */
  DescribeAntiInfoLeakageRules(data: DescribeAntiInfoLeakageRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAntiInfoLeakageRulesResponse>;
  /** 获取Api安全模块的访问日志聚合topN {@link DescribeApiAggregateTopNRequest} {@link DescribeApiAggregateTopNResponse} */
  DescribeApiAggregateTopN(data: DescribeApiAggregateTopNRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiAggregateTopNResponse>;
  /** 获取Api请求详情信息 {@link DescribeApiDetailRequest} {@link DescribeApiDetailResponse} */
  DescribeApiDetail(data: DescribeApiDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiDetailResponse>;
  /** api资产列表 {@link DescribeApiListVersionTwoRequest} {@link DescribeApiListVersionTwoResponse} */
  DescribeApiListVersionTwo(data: DescribeApiListVersionTwoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiListVersionTwoResponse>;
  /** 查询API安全事件详情 {@link DescribeApiSecEventDetailRequest} {@link DescribeApiSecEventDetailResponse} */
  DescribeApiSecEventDetail(data?: DescribeApiSecEventDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiSecEventDetailResponse>;
  /** api安全事件列表 {@link DescribeApiSecEventListRequest} {@link DescribeApiSecEventListResponse} */
  DescribeApiSecEventList(data: DescribeApiSecEventListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiSecEventListResponse>;
  /** 获取api安全配置规则列表 {@link DescribeApiSecSensitiveRuleListRequest} {@link DescribeApiSecSensitiveRuleListResponse} */
  DescribeApiSecSensitiveRuleList(data: DescribeApiSecSensitiveRuleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiSecSensitiveRuleListResponse>;
  /** 获取地域封禁配置 {@link DescribeAreaBanAreasRequest} {@link DescribeAreaBanAreasResponse} */
  DescribeAreaBanAreas(data: DescribeAreaBanAreasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAreaBanAreasResponse>;
  /** 获取地域封禁规则 {@link DescribeAreaBanRuleRequest} {@link DescribeAreaBanRuleResponse} */
  DescribeAreaBanRule(data: DescribeAreaBanRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAreaBanRuleResponse>;
  /** 获取WAF地域封禁支持的地域列表 {@link DescribeAreaBanSupportAreasRequest} {@link DescribeAreaBanSupportAreasResponse} */
  DescribeAreaBanSupportAreas(data?: DescribeAreaBanSupportAreasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAreaBanSupportAreasResponse>;
  /** 攻击总览 {@link DescribeAttackOverviewRequest} {@link DescribeAttackOverviewResponse} */
  DescribeAttackOverview(data: DescribeAttackOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAttackOverviewResponse>;
  /** 查询TOP N攻击类型 {@link DescribeAttackTypeRequest} {@link DescribeAttackTypeResponse} */
  DescribeAttackType(data: DescribeAttackTypeRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAttackTypeResponse>;
  /** 获取用户规则白名单列表 {@link DescribeAttackWhiteRuleRequest} {@link DescribeAttackWhiteRuleResponse} */
  DescribeAttackWhiteRule(data: DescribeAttackWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAttackWhiteRuleResponse>;
  /** 描述WAF自动封禁IP详情 {@link DescribeAutoDenyIPRequest} {@link DescribeAutoDenyIPResponse} */
  DescribeAutoDenyIP(data: DescribeAutoDenyIPRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoDenyIPResponse>;
  /** 批量自定义规则列表接口 {@link DescribeBatchCustomRuleListRequest} {@link DescribeBatchCustomRuleListResponse} */
  DescribeBatchCustomRuleList(data: DescribeBatchCustomRuleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBatchCustomRuleListResponse>;
  /** 获取批量精准白名单列表 {@link DescribeBatchCustomWhiteRulesRequest} {@link DescribeBatchCustomWhiteRulesResponse} */
  DescribeBatchCustomWhiteRules(data?: DescribeBatchCustomWhiteRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBatchCustomWhiteRulesResponse>;
  /** 批量防护IP黑白名单查询 {@link DescribeBatchIpAccessControlRequest} {@link DescribeBatchIpAccessControlResponse} */
  DescribeBatchIpAccessControl(data: DescribeBatchIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBatchIpAccessControlResponse>;
  /** 获取BotId规则列表 {@link DescribeBotIdRuleRequest} {@link DescribeBotIdRuleResponse} */
  DescribeBotIdRule(data: DescribeBotIdRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBotIdRuleResponse>;
  /** 获取BOT场景列表与概览 {@link DescribeBotSceneListRequest} {@link DescribeBotSceneListResponse} */
  DescribeBotSceneList(data: DescribeBotSceneListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBotSceneListResponse>;
  /** 获取Bot场景全局概览 {@link DescribeBotSceneOverviewRequest} {@link DescribeBotSceneOverviewResponse} */
  DescribeBotSceneOverview(data: DescribeBotSceneOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBotSceneOverviewResponse>;
  /** 场景化后Bot获取UCB自定义规则策略 {@link DescribeBotSceneUCBRuleRequest} {@link DescribeBotSceneUCBRuleResponse} */
  DescribeBotSceneUCBRule(data: DescribeBotSceneUCBRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBotSceneUCBRuleResponse>;
  /** 获取SAAS型接入的紧急CC防护状态 {@link DescribeCCAutoStatusRequest} {@link DescribeCCAutoStatusResponse} */
  DescribeCCAutoStatus(data: DescribeCCAutoStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCCAutoStatusResponse>;
  /** Waf CC V2 Query接口旧版 {@link DescribeCCRuleRequest} {@link DescribeCCRuleResponse} */
  DescribeCCRule(data: DescribeCCRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCCRuleResponse>;
  /** 查询CC规则 {@link DescribeCCRuleListRequest} {@link DescribeCCRuleListResponse} */
  DescribeCCRuleList(data: DescribeCCRuleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCCRuleListResponse>;
  /** 获取证书的检查结果 {@link DescribeCertificateVerifyResultRequest} {@link DescribeCertificateVerifyResultResponse} */
  DescribeCertificateVerifyResult(data: DescribeCertificateVerifyResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCertificateVerifyResultResponse>;
  /** 查询加密套件信息 {@link DescribeCiphersDetailRequest} {@link DescribeCiphersDetailResponse} */
  DescribeCiphersDetail(data?: DescribeCiphersDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCiphersDetailResponse>;
  /** 展示自定义页面 {@link DescribeCustomPageRequest} {@link DescribeCustomPageResponse} */
  DescribeCustomPage(data?: DescribeCustomPageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomPageResponse>;
  /** 展示自定义页面的引用规则 {@link DescribeCustomPageRuleRequest} {@link DescribeCustomPageRuleResponse} */
  DescribeCustomPageRule(data: DescribeCustomPageRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomPageRuleResponse>;
  /** 查询访问控制规则 {@link DescribeCustomRuleListRequest} {@link DescribeCustomRuleListResponse} */
  DescribeCustomRuleList(data: DescribeCustomRuleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomRuleListResponse>;
  /** 查询精准白名单规则 {@link DescribeCustomWhiteRuleRequest} {@link DescribeCustomWhiteRuleResponse} */
  DescribeCustomWhiteRule(data: DescribeCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomWhiteRuleResponse>;
  /** 获取域名概况 {@link DescribeDomainCountInfoRequest} {@link DescribeDomainCountInfoResponse} */
  DescribeDomainCountInfo(data?: DescribeDomainCountInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainCountInfoResponse>;
  /** 获取负载均衡型WAF域名详情 {@link DescribeDomainDetailsClbRequest} {@link DescribeDomainDetailsClbResponse} */
  DescribeDomainDetailsClb(data: DescribeDomainDetailsClbRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainDetailsClbResponse>;
  /** 查询单个Saas型WAF域名详情 {@link DescribeDomainDetailsSaasRequest} {@link DescribeDomainDetailsSaasResponse} */
  DescribeDomainDetailsSaas(data: DescribeDomainDetailsSaasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainDetailsSaasResponse>;
  /** 拉取域名的防护规则列表 {@link DescribeDomainRulesRequest} {@link DescribeDomainRulesResponse} */
  DescribeDomainRules(data?: DescribeDomainRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainRulesResponse>;
  /** 获取添加域名操作的结果 {@link DescribeDomainVerifyResultRequest} {@link DescribeDomainVerifyResultResponse} */
  DescribeDomainVerifyResult(data: DescribeDomainVerifyResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainVerifyResultResponse>;
  /** 获取域名的规则白名单 {@link DescribeDomainWhiteRulesRequest} {@link DescribeDomainWhiteRulesResponse} */
  DescribeDomainWhiteRules(data: DescribeDomainWhiteRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainWhiteRulesResponse>;
  /** 获取域名列表 {@link DescribeDomainsRequest} {@link DescribeDomainsResponse} */
  DescribeDomains(data: DescribeDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDomainsResponse>;
  /** 获取日志下载任务列表 {@link DescribeExportsRequest} {@link DescribeExportsResponse} */
  DescribeExports(data: DescribeExportsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExportsResponse>;
  /** 获取发现域名列表接口 {@link DescribeFindDomainListRequest} {@link DescribeFindDomainListResponse} */
  DescribeFindDomainList(data: DescribeFindDomainListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFindDomainListResponse>;
  /** 获取waf流量访问趋势 {@link DescribeFlowTrendRequest} {@link DescribeFlowTrendResponse} */
  DescribeFlowTrend(data: DescribeFlowTrendRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFlowTrendResponse>;
  /** 查询多种聚类分析 {@link DescribeHistogramRequest} {@link DescribeHistogramResponse} */
  DescribeHistogram(data: DescribeHistogramRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHistogramResponse>;
  /** 获取防护域名详情 {@link DescribeHostRequest} {@link DescribeHostResponse} */
  DescribeHost(data: DescribeHostRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHostResponse>;
  /** 验证添加的域名是否已经存在 {@link DescribeHostLimitRequest} {@link DescribeHostLimitResponse} */
  DescribeHostLimit(data: DescribeHostLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHostLimitResponse>;
  /** 获取防护域名列表 {@link DescribeHostsRequest} {@link DescribeHostsResponse} */
  DescribeHosts(data?: DescribeHostsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHostsResponse>;
  /** 查询用户所有实例的详细信息 {@link DescribeInstancesRequest} {@link DescribeInstancesResponse} */
  DescribeInstances(data: DescribeInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstancesResponse>;
  /** IP黑白名单查询 {@link DescribeIpAccessControlRequest} {@link DescribeIpAccessControlResponse} */
  DescribeIpAccessControl(data: DescribeIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIpAccessControlResponse>;
  /** Waf IP封堵状态查询 {@link DescribeIpHitItemsRequest} {@link DescribeIpHitItemsResponse} */
  DescribeIpHitItems(data: DescribeIpHitItemsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIpHitItemsResponse>;
  /** 获取LLM内容防护规则 {@link DescribeLLMContentRuleListRequest} {@link DescribeLLMContentRuleListResponse} */
  DescribeLLMContentRuleList(data?: DescribeLLMContentRuleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMContentRuleListResponse>;
  /** 大模型内容审核接口 {@link DescribeLLMContentSecCheckRequest} {@link DescribeLLMContentSecCheckResponse} */
  DescribeLLMContentSecCheck(data: DescribeLLMContentSecCheckRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMContentSecCheckResponse>;
  /** 查询大模型安全按小时账单明细 {@link DescribeLLMHourBillDetailRequest} {@link DescribeLLMHourBillDetailResponse} */
  DescribeLLMHourBillDetail(data: DescribeLLMHourBillDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMHourBillDetailResponse>;
  /** 查询自定义词库列表 {@link DescribeLLMKeywordLibraryRequest} {@link DescribeLLMKeywordLibraryResponse} */
  DescribeLLMKeywordLibrary(data: DescribeLLMKeywordLibraryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMKeywordLibraryResponse>;
  /** 查询llmsdk接入信息 {@link DescribeLLMSdkAccessRequest} {@link DescribeLLMSdkAccessResponse} */
  DescribeLLMSdkAccess(data: DescribeLLMSdkAccessRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMSdkAccessResponse>;
  /** 查询llmwaf DLP 规则 {@link DescribeLLMWafDLPRulesRequest} {@link DescribeLLMWafDLPRulesResponse} */
  DescribeLLMWafDLPRules(data?: DescribeLLMWafDLPRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMWafDLPRulesResponse>;
  /** 查询 waf-LLM 规则推理防护规则 {@link DescribeLLMWafProtectRulesRequest} {@link DescribeLLMWafProtectRulesResponse} */
  DescribeLLMWafProtectRules(data?: DescribeLLMWafProtectRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMWafProtectRulesResponse>;
  /** 查询 llmwaf Tool Call 规则 {@link DescribeLLMWafToolCallRulesRequest} {@link DescribeLLMWafToolCallRulesResponse} */
  DescribeLLMWafToolCallRules(data?: DescribeLLMWafToolCallRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMWafToolCallRulesResponse>;
  /** 获取日志数量直方图 {@link DescribeLogHistogramRequest} {@link DescribeLogHistogramResponse} */
  DescribeLogHistogram(data: DescribeLogHistogramRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogHistogramResponse>;
  /** 查询waf各个模块接口的开关状态 {@link DescribeModuleStatusRequest} {@link DescribeModuleStatusResponse} */
  DescribeModuleStatus(data: DescribeModuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModuleStatusResponse>;
  /** 查看防护对象列表 {@link DescribeObjectsRequest} {@link DescribeObjectsResponse} */
  DescribeObjects(data?: DescribeObjectsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectsResponse>;
  /** 查询规则引擎规则类型列表 {@link DescribeOwaspRuleTypesRequest} {@link DescribeOwaspRuleTypesResponse} */
  DescribeOwaspRuleTypes(data: DescribeOwaspRuleTypesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOwaspRuleTypesResponse>;
  /** 查询规则引擎的规则列表 {@link DescribeOwaspRulesRequest} {@link DescribeOwaspRulesResponse} */
  DescribeOwaspRules(data: DescribeOwaspRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOwaspRulesResponse>;
  /** 获取用户规则引擎白名单 {@link DescribeOwaspWhiteRulesRequest} {@link DescribeOwaspWhiteRulesResponse} */
  DescribeOwaspWhiteRules(data: DescribeOwaspWhiteRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOwaspWhiteRulesResponse>;
  /** 查询业务和攻击概要趋势 {@link DescribePeakPointsRequest} {@link DescribePeakPointsResponse} */
  DescribePeakPoints(data: DescribePeakPointsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePeakPointsResponse>;
  /** 获取业务和攻击概览峰值 {@link DescribePeakValueRequest} {@link DescribePeakValueResponse} */
  DescribePeakValue(data: DescribePeakValueRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePeakValueResponse>;
  /** 获取防护状态以及生效的实例id {@link DescribePolicyStatusRequest} {@link DescribePolicyStatusResponse} */
  DescribePolicyStatus(data: DescribePolicyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePolicyStatusResponse>;
  /** 获取Saas型WAF防护端口列表 {@link DescribePortsRequest} {@link DescribePortsResponse} */
  DescribePorts(data?: DescribePortsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePortsResponse>;
  /** 获取CKafka投递流任务列表 {@link DescribePostCKafkaFlowsRequest} {@link DescribePostCKafkaFlowsResponse} */
  DescribePostCKafkaFlows(data?: DescribePostCKafkaFlowsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePostCKafkaFlowsResponse>;
  /** 获取CLS投递流任务列表 {@link DescribePostCLSFlowsRequest} {@link DescribePostCLSFlowsResponse} */
  DescribePostCLSFlows(data?: DescribePostCLSFlowsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePostCLSFlowsResponse>;
  /** 获取防护对象组信息 {@link DescribeProtectGroupRequest} {@link DescribeProtectGroupResponse} */
  DescribeProtectGroup(data?: DescribeProtectGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProtectGroupResponse>;
  /** 查询tiga引擎下大类规则的防护模式 {@link DescribeProtectionModesRequest} {@link DescribeProtectionModesResponse} */
  DescribeProtectionModes(data: DescribeProtectionModesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProtectionModesResponse>;
  /** Qclaw大模型内容审核接口 {@link DescribeQClawContentSecCheckRequest} {@link DescribeQClawContentSecCheckResponse} */
  DescribeQClawContentSecCheck(data: DescribeQClawContentSecCheckRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQClawContentSecCheckResponse>;
  /** 查询限流规则列表接口 {@link DescribeRateLimitsV2Request} {@link DescribeRateLimitsV2Response} */
  DescribeRateLimitsV2(data: DescribeRateLimitsV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeRateLimitsV2Response>;
  /** 获取规格限制 {@link DescribeRuleLimitRequest} {@link DescribeRuleLimitResponse} */
  DescribeRuleLimit(data: DescribeRuleLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRuleLimitResponse>;
  /** DescribeScanIp {@link DescribeScanIpRequest} {@link DescribeScanIpResponse} */
  DescribeScanIp(data: DescribeScanIpRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScanIpResponse>;
  /** Waf 会话定义查询接口 {@link DescribeSessionRequest} {@link DescribeSessionResponse} */
  DescribeSession(data: DescribeSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionResponse>;
  /** 查询skills检测结果 {@link DescribeSkillSecScanResultRequest} {@link DescribeSkillSecScanResultResponse} */
  DescribeSkillSecScanResult(data: DescribeSkillSecScanResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSkillSecScanResultResponse>;
  /** waf斯巴达-获取防护域名信息 {@link DescribeSpartaProtectionInfoRequest} {@link DescribeSpartaProtectionInfoResponse} */
  DescribeSpartaProtectionInfo(data: DescribeSpartaProtectionInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSpartaProtectionInfoResponse>;
  /** 查询SaaS型WAF支持的TLS版本 {@link DescribeTlsVersionRequest} {@link DescribeTlsVersionResponse} */
  DescribeTlsVersion(data?: DescribeTlsVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTlsVersionResponse>;
  /** 查询Top5的攻击域名 {@link DescribeTopAttackDomainRequest} {@link DescribeTopAttackDomainResponse} */
  DescribeTopAttackDomain(data: DescribeTopAttackDomainRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopAttackDomainResponse>;
  /** 获取日志主题列表 {@link DescribeTopicsRequest} {@link DescribeTopicsResponse} */
  DescribeTopics(data?: DescribeTopicsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicsResponse>;
  /** 获取CDC场景下对客户已经开放的负载均衡型WAF(cdc-clb-waf)的地域 {@link DescribeUserCdcClbWafRegionsRequest} {@link DescribeUserCdcClbWafRegionsResponse} */
  DescribeUserCdcClbWafRegions(data?: DescribeUserCdcClbWafRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserCdcClbWafRegionsResponse>;
  /** 获取对客户已经开放的负载均衡型WAF(clb-waf)的地域 {@link DescribeUserClbWafRegionsRequest} {@link DescribeUserClbWafRegionsResponse} */
  DescribeUserClbWafRegions(data?: DescribeUserClbWafRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserClbWafRegionsResponse>;
  /** 查询saas和clb的域名信息 {@link DescribeUserDomainInfoRequest} {@link DescribeUserDomainInfoResponse} */
  DescribeUserDomainInfo(data?: DescribeUserDomainInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserDomainInfoResponse>;
  /** 获取用户防护规则等级 {@link DescribeUserLevelRequest} {@link DescribeUserLevelResponse} */
  DescribeUserLevel(data: DescribeUserLevelRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserLevelResponse>;
  /** 查询Tiga引擎规则类型及状态 {@link DescribeUserSignatureClassRequest} {@link DescribeUserSignatureClassResponse} */
  DescribeUserSignatureClass(data: DescribeUserSignatureClassRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserSignatureClassResponse>;
  /** 获取用户特征规则列表 {@link DescribeUserSignatureRuleRequest} {@link DescribeUserSignatureRuleResponse} */
  DescribeUserSignatureRule(data: DescribeUserSignatureRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserSignatureRuleResponse>;
  /** 获取用户特征规则列表V2 {@link DescribeUserSignatureRuleV2Request} {@link DescribeUserSignatureRuleV2Response} */
  DescribeUserSignatureRuleV2(data: DescribeUserSignatureRuleV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeUserSignatureRuleV2Response>;
  /** 查询VIP信息 {@link DescribeVipInfoRequest} {@link DescribeVipInfoResponse} */
  DescribeVipInfo(data: DescribeVipInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVipInfoResponse>;
  /** 查询ip惩罚规则 {@link DescribeWafAutoDenyRulesRequest} {@link DescribeWafAutoDenyRulesResponse} */
  DescribeWafAutoDenyRules(data: DescribeWafAutoDenyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWafAutoDenyRulesResponse>;
  /** @deprecated 描述WAF自动封禁模块详情 {@link DescribeWafAutoDenyStatusRequest} {@link DescribeWafAutoDenyStatusResponse} */
  DescribeWafAutoDenyStatus(data?: DescribeWafAutoDenyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWafAutoDenyStatusResponse>;
  /** 描述WAF威胁情报封禁模块配置详情 {@link DescribeWafThreatenIntelligenceRequest} {@link DescribeWafThreatenIntelligenceResponse} */
  DescribeWafThreatenIntelligence(data?: DescribeWafThreatenIntelligenceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWafThreatenIntelligenceResponse>;
  /** 获取域名webshell状态 {@link DescribeWebshellStatusRequest} {@link DescribeWebshellStatusResponse} */
  DescribeWebshellStatus(data: DescribeWebshellStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWebshellStatusResponse>;
  /** 销毁CKafka投递流任务 {@link DestroyPostCKafkaFlowRequest} {@link DestroyPostCKafkaFlowResponse} */
  DestroyPostCKafkaFlow(data: DestroyPostCKafkaFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyPostCKafkaFlowResponse>;
  /** 销毁CLS投递流任务 {@link DestroyPostCLSFlowRequest} {@link DestroyPostCLSFlowResponse} */
  DestroyPostCLSFlow(data: DestroyPostCLSFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyPostCLSFlowResponse>;
  /** 配置是否开启透传客户端信息 {@link EnableClientMsgRequest} {@link EnableClientMsgResponse} */
  EnableClientMsg(data: EnableClientMsgRequest, config?: AxiosRequestConfig): AxiosPromise<EnableClientMsgResponse>;
  /** 批量更改自研版限流规则开关 {@link EnableRateLimitsV2Request} {@link EnableRateLimitsV2Response} */
  EnableRateLimitsV2(data: EnableRateLimitsV2Request, config?: AxiosRequestConfig): AxiosPromise<EnableRateLimitsV2Response>;
  /** 导出用户自定义关键词库 {@link ExportLLMKeywordLibRequest} {@link ExportLLMKeywordLibResponse} */
  ExportLLMKeywordLib(data: ExportLLMKeywordLibRequest, config?: AxiosRequestConfig): AxiosPromise<ExportLLMKeywordLibResponse>;
  /** 刷新防篡改url {@link FreshAntiFakeUrlRequest} {@link FreshAntiFakeUrlResponse} */
  FreshAntiFakeUrl(data: FreshAntiFakeUrlRequest, config?: AxiosRequestConfig): AxiosPromise<FreshAntiFakeUrlResponse>;
  /** 计费资源购买、续费下单接口 {@link GenerateDealsAndPayNewRequest} {@link GenerateDealsAndPayNewResponse} */
  GenerateDealsAndPayNew(data: GenerateDealsAndPayNewRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateDealsAndPayNewResponse>;
  /** 大模型安全流式代答接口 {@link GenerateLLMSecAnswerRequest} {@link GenerateLLMSecAnswerResponse} */
  GenerateLLMSecAnswer(data: GenerateLLMSecAnswerRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateLLMSecAnswerResponse>;
  /** 查询下载攻击日志任务记录列表 {@link GetAttackDownloadRecordsRequest} {@link GetAttackDownloadRecordsResponse} */
  GetAttackDownloadRecords(data?: GetAttackDownloadRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<GetAttackDownloadRecordsResponse>;
  /** 攻击日志统计 {@link GetAttackHistogramRequest} {@link GetAttackHistogramResponse} */
  GetAttackHistogram(data: GetAttackHistogramRequest, config?: AxiosRequestConfig): AxiosPromise<GetAttackHistogramResponse>;
  /** 攻击总次数 {@link GetAttackTotalCountRequest} {@link GetAttackTotalCountResponse} */
  GetAttackTotalCount(data: GetAttackTotalCountRequest, config?: AxiosRequestConfig): AxiosPromise<GetAttackTotalCountResponse>;
  /** 获取套餐实例的弹性qps上限 {@link GetInstanceQpsLimitRequest} {@link GetInstanceQpsLimitResponse} */
  GetInstanceQpsLimit(data: GetInstanceQpsLimitRequest, config?: AxiosRequestConfig): AxiosPromise<GetInstanceQpsLimitResponse>;
  /** 获取用户角色 {@link GetOrganizationRoleRequest} {@link GetOrganizationRoleResponse} */
  GetOrganizationRole(data?: GetOrganizationRoleRequest, config?: AxiosRequestConfig): AxiosPromise<GetOrganizationRoleResponse>;
  /** 导入IP黑白名单 {@link ImportIpAccessControlRequest} {@link ImportIpAccessControlResponse} */
  ImportIpAccessControl(data: ImportIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<ImportIpAccessControlResponse>;
  /** 编辑防篡改url {@link ModifyAntiFakeUrlRequest} {@link ModifyAntiFakeUrlResponse} */
  ModifyAntiFakeUrl(data: ModifyAntiFakeUrlRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAntiFakeUrlResponse>;
  /** 切换防篡改开关 {@link ModifyAntiFakeUrlStatusRequest} {@link ModifyAntiFakeUrlStatusResponse} */
  ModifyAntiFakeUrlStatus(data: ModifyAntiFakeUrlStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAntiFakeUrlStatusResponse>;
  /** 信息防泄漏切换规则开关 {@link ModifyAntiInfoLeakRuleStatusRequest} {@link ModifyAntiInfoLeakRuleStatusResponse} */
  ModifyAntiInfoLeakRuleStatus(data: ModifyAntiInfoLeakRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAntiInfoLeakRuleStatusResponse>;
  /** 编辑信息防泄漏规则 {@link ModifyAntiInfoLeakRulesRequest} {@link ModifyAntiInfoLeakRulesResponse} */
  ModifyAntiInfoLeakRules(data: ModifyAntiInfoLeakRulesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAntiInfoLeakRulesResponse>;
  /** api分析页面开关 {@link ModifyApiAnalyzeStatusRequest} {@link ModifyApiAnalyzeStatusResponse} */
  ModifyApiAnalyzeStatus(data: ModifyApiAnalyzeStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiAnalyzeStatusResponse>;
  /** api安全状态变更接口 {@link ModifyApiSecEventChangeRequest} {@link ModifyApiSecEventChangeResponse} */
  ModifyApiSecEventChange(data?: ModifyApiSecEventChangeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiSecEventChangeResponse>;
  /** 修改api安全配置规则 {@link ModifyApiSecSensitiveRuleRequest} {@link ModifyApiSecSensitiveRuleResponse} */
  ModifyApiSecSensitiveRule(data: ModifyApiSecSensitiveRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiSecSensitiveRuleResponse>;
  /** 修改地域封禁中地域信息 {@link ModifyAreaBanAreasRequest} {@link ModifyAreaBanAreasResponse} */
  ModifyAreaBanAreas(data: ModifyAreaBanAreasRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAreaBanAreasResponse>;
  /** 编辑地域封禁规则 {@link ModifyAreaBanRuleRequest} {@link ModifyAreaBanRuleResponse} */
  ModifyAreaBanRule(data: ModifyAreaBanRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAreaBanRuleResponse>;
  /** 修改地域封禁状态 {@link ModifyAreaBanStatusRequest} {@link ModifyAreaBanStatusResponse} */
  ModifyAreaBanStatus(data: ModifyAreaBanStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAreaBanStatusResponse>;
  /** 修改规则引擎白名单 {@link ModifyAttackWhiteRuleRequest} {@link ModifyAttackWhiteRuleResponse} */
  ModifyAttackWhiteRule(data: ModifyAttackWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAttackWhiteRuleResponse>;
  /** 批量编辑自定义规则接口 {@link ModifyBatchCustomRuleRequest} {@link ModifyBatchCustomRuleResponse} */
  ModifyBatchCustomRule(data: ModifyBatchCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBatchCustomRuleResponse>;
  /** 批量自定义规则开关接口 {@link ModifyBatchCustomRuleStatusRequest} {@link ModifyBatchCustomRuleStatusResponse} */
  ModifyBatchCustomRuleStatus(data: ModifyBatchCustomRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBatchCustomRuleStatusResponse>;
  /** 修改批量精准白名单规则 {@link ModifyBatchCustomWhiteRuleRequest} {@link ModifyBatchCustomWhiteRuleResponse} */
  ModifyBatchCustomWhiteRule(data: ModifyBatchCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBatchCustomWhiteRuleResponse>;
  /** 更新批量精准白名单规则开关 {@link ModifyBatchCustomWhiteRuleStatusRequest} {@link ModifyBatchCustomWhiteRuleStatusResponse} */
  ModifyBatchCustomWhiteRuleStatus(data: ModifyBatchCustomWhiteRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBatchCustomWhiteRuleStatusResponse>;
  /** 批量IP黑白名单编辑接口 {@link ModifyBatchIpAccessControlRequest} {@link ModifyBatchIpAccessControlResponse} */
  ModifyBatchIpAccessControl(data: ModifyBatchIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBatchIpAccessControlResponse>;
  /** 修改Bot-ID规则配置 {@link ModifyBotIdRuleRequest} {@link ModifyBotIdRuleResponse} */
  ModifyBotIdRule(data: ModifyBotIdRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBotIdRuleResponse>;
  /** bot子场景开关 {@link ModifyBotSceneStatusRequest} {@link ModifyBotSceneStatusResponse} */
  ModifyBotSceneStatus(data: ModifyBotSceneStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBotSceneStatusResponse>;
  /** 场景化后更新Bot的UCB自定义规则 {@link ModifyBotSceneUCBRuleRequest} {@link ModifyBotSceneUCBRuleResponse} */
  ModifyBotSceneUCBRule(data: ModifyBotSceneUCBRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBotSceneUCBRuleResponse>;
  /** Bot_V2 bot总开关更新 {@link ModifyBotStatusRequest} {@link ModifyBotStatusResponse} */
  ModifyBotStatus(data: ModifyBotStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBotStatusResponse>;
  /** 编辑自定义规则 {@link ModifyCustomRuleRequest} {@link ModifyCustomRuleResponse} */
  ModifyCustomRule(data: ModifyCustomRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomRuleResponse>;
  /** 开启或禁用访问控制（自定义策略） {@link ModifyCustomRuleStatusRequest} {@link ModifyCustomRuleStatusResponse} */
  ModifyCustomRuleStatus(data: ModifyCustomRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomRuleStatusResponse>;
  /** 编辑精准白名单 {@link ModifyCustomWhiteRuleRequest} {@link ModifyCustomWhiteRuleResponse} */
  ModifyCustomWhiteRule(data: ModifyCustomWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomWhiteRuleResponse>;
  /** 开启或禁用精准白名单 {@link ModifyCustomWhiteRuleStatusRequest} {@link ModifyCustomWhiteRuleStatusResponse} */
  ModifyCustomWhiteRuleStatus(data: ModifyCustomWhiteRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomWhiteRuleStatusResponse>;
  /** 切换ipv6开关 {@link ModifyDomainIpv6StatusRequest} {@link ModifyDomainIpv6StatusResponse} */
  ModifyDomainIpv6Status(data: ModifyDomainIpv6StatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDomainIpv6StatusResponse>;
  /** 修改域名投递状态 {@link ModifyDomainPostActionRequest} {@link ModifyDomainPostActionResponse} */
  ModifyDomainPostAction(data: ModifyDomainPostActionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDomainPostActionResponse>;
  /** 修改域名规则白名单 {@link ModifyDomainWhiteRuleRequest} {@link ModifyDomainWhiteRuleResponse} */
  ModifyDomainWhiteRule(data?: ModifyDomainWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDomainWhiteRuleResponse>;
  /** 修改域名列表的访问日志开关 {@link ModifyDomainsCLSStatusRequest} {@link ModifyDomainsCLSStatusResponse} */
  ModifyDomainsCLSStatus(data: ModifyDomainsCLSStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDomainsCLSStatusResponse>;
  /** 计费下单接口 {@link ModifyGenerateDealsRequest} {@link ModifyGenerateDealsResponse} */
  ModifyGenerateDeals(data: ModifyGenerateDealsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGenerateDealsResponse>;
  /** 编辑负载均衡型WAF防护域名 {@link ModifyHostRequest} {@link ModifyHostResponse} */
  ModifyHost(data: ModifyHostRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyHostResponse>;
  /** 编辑负载均衡型WAF防护域名的流量模式 {@link ModifyHostFlowModeRequest} {@link ModifyHostFlowModeResponse} */
  ModifyHostFlowMode(data: ModifyHostFlowModeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyHostFlowModeResponse>;
  /** 设置防护域名防护状态 {@link ModifyHostModeRequest} {@link ModifyHostModeResponse} */
  ModifyHostMode(data: ModifyHostModeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyHostModeResponse>;
  /** 设置防护域名WAF开关 {@link ModifyHostStatusRequest} {@link ModifyHostStatusResponse} */
  ModifyHostStatus(data: ModifyHostStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyHostStatusResponse>;
  /** 修改实例攻击日志投递开关 {@link ModifyInstanceAttackLogPostRequest} {@link ModifyInstanceAttackLogPostResponse} */
  ModifyInstanceAttackLogPost(data: ModifyInstanceAttackLogPostRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceAttackLogPostResponse>;
  /** @deprecated 修改实例的QPS弹性计费开关 {@link ModifyInstanceElasticModeRequest} {@link ModifyInstanceElasticModeResponse} */
  ModifyInstanceElasticMode(data: ModifyInstanceElasticModeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceElasticModeResponse>;
  /** 修改实例名称 {@link ModifyInstanceNameRequest} {@link ModifyInstanceNameResponse} */
  ModifyInstanceName(data: ModifyInstanceNameRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceNameResponse>;
  /** 设置套餐实例的弹性qps上限 {@link ModifyInstanceQpsLimitRequest} {@link ModifyInstanceQpsLimitResponse} */
  ModifyInstanceQpsLimit(data: ModifyInstanceQpsLimitRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceQpsLimitResponse>;
  /** 修改实例的自动续费开关 {@link ModifyInstanceRenewFlagRequest} {@link ModifyInstanceRenewFlagResponse} */
  ModifyInstanceRenewFlag(data: ModifyInstanceRenewFlagRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceRenewFlagResponse>;
  /** IP黑白名单编辑接口 {@link ModifyIpAccessControlRequest} {@link ModifyIpAccessControlResponse} */
  ModifyIpAccessControl(data: ModifyIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyIpAccessControlResponse>;
  /** 更新大模型内容安全防护规则 {@link ModifyLLMContentRuleRequest} {@link ModifyLLMContentRuleResponse} */
  ModifyLLMContentRule(data: ModifyLLMContentRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMContentRuleResponse>;
  /** 切换大模型内容防护规则开关 {@link ModifyLLMContentRuleStatusRequest} {@link ModifyLLMContentRuleStatusResponse} */
  ModifyLLMContentRuleStatus(data: ModifyLLMContentRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMContentRuleStatusResponse>;
  /** 修改关键词库 {@link ModifyLLMKeywordLibraryRequest} {@link ModifyLLMKeywordLibraryResponse} */
  ModifyLLMKeywordLibrary(data: ModifyLLMKeywordLibraryRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMKeywordLibraryResponse>;
  /** 修改SDK接入信息 {@link ModifyLLMSdkAccessRequest} {@link ModifyLLMSdkAccessResponse} */
  ModifyLLMSdkAccess(data: ModifyLLMSdkAccessRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMSdkAccessResponse>;
  /** 修改大模型防护开关状态 {@link ModifyLLMStatusRequest} {@link ModifyLLMStatusResponse} */
  ModifyLLMStatus(data: ModifyLLMStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMStatusResponse>;
  /** 修改llmwaf DLP 规则 {@link ModifyLLMWafDLPRuleRequest} {@link ModifyLLMWafDLPRuleResponse} */
  ModifyLLMWafDLPRule(data: ModifyLLMWafDLPRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMWafDLPRuleResponse>;
  /** 修改 LLMwaf 推理防护规则 {@link ModifyLLMWafProtectRuleRequest} {@link ModifyLLMWafProtectRuleResponse} */
  ModifyLLMWafProtectRule(data: ModifyLLMWafProtectRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMWafProtectRuleResponse>;
  /** 修改 llmwafTool Call 规则 {@link ModifyLLMWafToolCallRuleRequest} {@link ModifyLLMWafToolCallRuleResponse} */
  ModifyLLMWafToolCallRule(data: ModifyLLMWafToolCallRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLLMWafToolCallRuleResponse>;
  /** 设置某个domain下基础安全模块的开关 {@link ModifyModuleStatusRequest} {@link ModifyModuleStatusResponse} */
  ModifyModuleStatus(data: ModifyModuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyModuleStatusResponse>;
  /** 修改防护对象 {@link ModifyObjectRequest} {@link ModifyObjectResponse} */
  ModifyObject(data: ModifyObjectRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjectResponse>;
  /** 批量修改防护对象 {@link ModifyObjectsRequest} {@link ModifyObjectsResponse} */
  ModifyObjects(data: ModifyObjectsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjectsResponse>;
  /** 修改更新规则的规则状态 {@link ModifyOwaspDomainUpdateStatusRequest} {@link ModifyOwaspDomainUpdateStatusResponse} */
  ModifyOwaspDomainUpdateStatus(data: ModifyOwaspDomainUpdateStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspDomainUpdateStatusResponse>;
  /** 更新规则的开关 {@link ModifyOwaspRuleStatusRequest} {@link ModifyOwaspRuleStatusResponse} */
  ModifyOwaspRuleStatus(data: ModifyOwaspRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspRuleStatusResponse>;
  /** 更新规则类型的防护模式 {@link ModifyOwaspRuleTypeActionRequest} {@link ModifyOwaspRuleTypeActionResponse} */
  ModifyOwaspRuleTypeAction(data: ModifyOwaspRuleTypeActionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspRuleTypeActionResponse>;
  /** 更新规则类型的防护等级 {@link ModifyOwaspRuleTypeLevelRequest} {@link ModifyOwaspRuleTypeLevelResponse} */
  ModifyOwaspRuleTypeLevel(data: ModifyOwaspRuleTypeLevelRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspRuleTypeLevelResponse>;
  /** 更新规则类型的开关 {@link ModifyOwaspRuleTypeStatusRequest} {@link ModifyOwaspRuleTypeStatusResponse} */
  ModifyOwaspRuleTypeStatus(data: ModifyOwaspRuleTypeStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspRuleTypeStatusResponse>;
  /** 编辑规则引擎白名单 {@link ModifyOwaspWhiteRuleRequest} {@link ModifyOwaspWhiteRuleResponse} */
  ModifyOwaspWhiteRule(data: ModifyOwaspWhiteRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOwaspWhiteRuleResponse>;
  /** 编辑防护对象组 {@link ModifyProtectGroupRequest} {@link ModifyProtectGroupResponse} */
  ModifyProtectGroup(data: ModifyProtectGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProtectGroupResponse>;
  /** 更改防护等级 {@link ModifyProtectionLevelRequest} {@link ModifyProtectionLevelResponse} */
  ModifyProtectionLevel(data?: ModifyProtectionLevelRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProtectionLevelResponse>;
  /** 开启、关闭WAF开关 {@link ModifyProtectionStatusRequest} {@link ModifyProtectionStatusResponse} */
  ModifyProtectionStatus(data: ModifyProtectionStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProtectionStatusResponse>;
  /** 编辑SaaS型WAF域名 {@link ModifySpartaProtectionRequest} {@link ModifySpartaProtectionResponse} */
  ModifySpartaProtection(data: ModifySpartaProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySpartaProtectionResponse>;
  /** 设置waf防护状态 {@link ModifySpartaProtectionModeRequest} {@link ModifySpartaProtectionModeResponse} */
  ModifySpartaProtectionMode(data: ModifySpartaProtectionModeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySpartaProtectionModeResponse>;
  /** 修改用户防护规则等级 {@link ModifyUserLevelRequest} {@link ModifyUserLevelResponse} */
  ModifyUserLevel(data: ModifyUserLevelRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserLevelResponse>;
  /** 切换规则类型生效开关 {@link ModifyUserSignatureClassRequest} {@link ModifyUserSignatureClassResponse} */
  ModifyUserSignatureClass(data?: ModifyUserSignatureClassRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserSignatureClassResponse>;
  /** 修改用户防护规则 {@link ModifyUserSignatureRuleRequest} {@link ModifyUserSignatureRuleResponse} */
  ModifyUserSignatureRule(data: ModifyUserSignatureRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserSignatureRuleResponse>;
  /** 修改用户防护规则V2 {@link ModifyUserSignatureRuleV2Request} {@link ModifyUserSignatureRuleV2Response} */
  ModifyUserSignatureRuleV2(data: ModifyUserSignatureRuleV2Request, config?: AxiosRequestConfig): AxiosPromise<ModifyUserSignatureRuleV2Response>;
  /** 修改ip惩罚规则 {@link ModifyWafAutoDenyRulesRequest} {@link ModifyWafAutoDenyRulesResponse} */
  ModifyWafAutoDenyRules(data: ModifyWafAutoDenyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWafAutoDenyRulesResponse>;
  /** 配置WAF威胁情报封禁模块详情 {@link ModifyWafThreatenIntelligenceRequest} {@link ModifyWafThreatenIntelligenceResponse} */
  ModifyWafThreatenIntelligence(data?: ModifyWafThreatenIntelligenceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWafThreatenIntelligenceResponse>;
  /** 设置webshell状态 {@link ModifyWebshellStatusRequest} {@link ModifyWebshellStatusResponse} */
  ModifyWebshellStatus(data: ModifyWebshellStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWebshellStatusResponse>;
  /** 创建搜索下载攻击日志任务 {@link PostAttackDownloadTaskRequest} {@link PostAttackDownloadTaskResponse} */
  PostAttackDownloadTask(data: PostAttackDownloadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<PostAttackDownloadTaskResponse>;
  /** 查询该用户是否被加入了全局的bypass列表 {@link QueryBypassAllStatusRequest} {@link QueryBypassAllStatusResponse} */
  QueryBypassAllStatus(data?: QueryBypassAllStatusRequest, config?: AxiosRequestConfig): AxiosPromise<QueryBypassAllStatusResponse>;
  /** 查询是否开启透传客户端信息 {@link QueryClientMsgRequest} {@link QueryClientMsgResponse} */
  QueryClientMsg(data: QueryClientMsgRequest, config?: AxiosRequestConfig): AxiosPromise<QueryClientMsgResponse>;
  /** 刷新接入检查的结果 {@link RefreshAccessCheckResultRequest} {@link RefreshAccessCheckResultResponse} */
  RefreshAccessCheckResult(data: RefreshAccessCheckResultRequest, config?: AxiosRequestConfig): AxiosPromise<RefreshAccessCheckResultResponse>;
  /** 删除一键bypass规则 {@link RemoveBypassAllRuleRequest} {@link RemoveBypassAllRuleResponse} */
  RemoveBypassAllRule(data?: RemoveBypassAllRuleRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveBypassAllRuleResponse>;
  /** 搜索访问日志 {@link SearchAccessLogRequest} {@link SearchAccessLogResponse} */
  SearchAccessLog(data: SearchAccessLogRequest, config?: AxiosRequestConfig): AxiosPromise<SearchAccessLogResponse>;
  /** 搜索CLS新版本攻击日志 {@link SearchAttackLogRequest} {@link SearchAttackLogResponse} */
  SearchAttackLog(data: SearchAttackLogRequest, config?: AxiosRequestConfig): AxiosPromise<SearchAttackLogResponse>;
  /** 检索分析日志 {@link SearchLogRequest} {@link SearchLogResponse} */
  SearchLog(data: SearchLogRequest, config?: AxiosRequestConfig): AxiosPromise<SearchLogResponse>;
  /** 切换域名的规则开关 {@link SwitchDomainRulesRequest} {@link SwitchDomainRulesResponse} */
  SwitchDomainRules(data?: SwitchDomainRulesRequest, config?: AxiosRequestConfig): AxiosPromise<SwitchDomainRulesResponse>;
  /** 切换弹性QPS的开关 {@link SwitchElasticModeRequest} {@link SwitchElasticModeResponse} */
  SwitchElasticMode(data: SwitchElasticModeRequest, config?: AxiosRequestConfig): AxiosPromise<SwitchElasticModeResponse>;
  /** 批量更新规则防护模式 {@link UpdateProtectionModesRequest} {@link UpdateProtectionModesResponse} */
  UpdateProtectionModes(data: UpdateProtectionModesRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateProtectionModesResponse>;
  /** 更新自研版限流规则 {@link UpdateRateLimitV2Request} {@link UpdateRateLimitV2Response} */
  UpdateRateLimitV2(data: UpdateRateLimitV2Request, config?: AxiosRequestConfig): AxiosPromise<UpdateRateLimitV2Response>;
  /** Skill安全检测上传接口 {@link UploadSkillSecScanRequest} {@link UploadSkillSecScanResponse} */
  UploadSkillSecScan(data: UploadSkillSecScanRequest, config?: AxiosRequestConfig): AxiosPromise<UploadSkillSecScanResponse>;
  /** 编辑SAAS型接入的紧急CC防护状态 {@link UpsertCCAutoStatusRequest} {@link UpsertCCAutoStatusResponse} */
  UpsertCCAutoStatus(data: UpsertCCAutoStatusRequest, config?: AxiosRequestConfig): AxiosPromise<UpsertCCAutoStatusResponse>;
  /** Waf CC V2 Upsert接口 {@link UpsertCCRuleRequest} {@link UpsertCCRuleResponse} */
  UpsertCCRule(data: UpsertCCRuleRequest, config?: AxiosRequestConfig): AxiosPromise<UpsertCCRuleResponse>;
  /** Waf IP黑白名单Upsert接口 {@link UpsertIpAccessControlRequest} {@link UpsertIpAccessControlResponse} */
  UpsertIpAccessControl(data: UpsertIpAccessControlRequest, config?: AxiosRequestConfig): AxiosPromise<UpsertIpAccessControlResponse>;
  /** 新增或更新会话定义 {@link UpsertSessionRequest} {@link UpsertSessionResponse} */
  UpsertSession(data: UpsertSessionRequest, config?: AxiosRequestConfig): AxiosPromise<UpsertSessionResponse>;
}

export declare type Versions = ["2018-01-25"];

export default Waf;
