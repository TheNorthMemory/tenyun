/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** API 密钥详情 */
declare interface ApiKeyDetail {
  /** API 密钥 ID。 */
  ApiKeyId?: string;
  /** 名称。 */
  Name?: string;
  /** API 密钥值。接口返回脱敏值 */
  ApiKey?: string;
  /** 备注。 */
  Remark?: string;
  /** 平台类型。当前支持填值：maas */
  Platform?: string;
  /** 主账号。 */
  Uin?: string;
  /** 子账号。 */
  SubUin?: string;
  /** 状态。取值：enable（启用）、disable（禁用）。 */
  Status?: string;
  /** 绑定类型。取值：all（全部模型和服务）、model_all_endpoint_custom（全部模型+自定义服务）、model_custom_endpoint_all（自定义模型+全部服务）、model_custom_endpoint_custom（自定义模型+自定义服务）。 */
  BindType?: string;
  /** 创建时间。格式：YYYY-MM-DD HH:mm:ss。 */
  CreateTime?: string;
  /** 更新时间。格式：YYYY-MM-DD HH:mm:ss。 */
  UpdateTime?: string;
  /** 应用 ID。 */
  AppId?: string;
  /** 是否可编辑。true 表示可编辑，false 表示不可编辑。 */
  Editable?: boolean;
  /** 绑定资源列表，区分 endpoint 和 model 类型。 */
  BindingItems?: BindingItem[];
  /** IP 白名单列表。支持 IPv4 和 CIDR 格式。空数组表示不限制 IP。 */
  IpWhitelist?: string[];
  /** 当Platform为maas时该字段为空 */
  Creator?: string;
  /** Token 限额信息多维度列表。未配置限额时不返回该字段。 */
  QuotaSet?: QuotaInfo[];
  /** Token 限额状态。空字符串表示未配置任何限额包；active 表示已配置且当前可用；inactive 表示已配置但额度耗尽 */
  QuotaStatus?: string;
  /** 所属企业空间 ID。 */
  WorkspaceId?: string;
}

/** 批量创建失败项 */
declare interface BatchCreateFailedItem {
  /** 失败项的序号（从 1 开始，对应后缀编号）。 */
  Index?: number;
  /** 失败项的名称。 */
  Name?: string;
  /** 失败原因。 */
  Reason?: string;
}

/** 绑定资源项 */
declare interface BindingItem {
  /** 资源 ID（模型 ID 或服务 ID）。 */
  ResourceId: string;
  /** 资源类型。取值：endpoint（推理服务）、model（模型）。推荐绑定endpoint，绑定model即将下线。已绑定model的apikey仍可使用，但控制台回显将不会展示模型绑定列表。枚举值：endpoint： 绑定到endpoint（默认推理服务或自定义推理服务） */
  ResourceType: string;
  /** 资源状态 */
  Status?: string;
}

/** 批量创建成功项 */
declare interface CreateApiKeysResultItem {
  /** APIKey ID。 */
  ApiKeyId?: string;
}

/** 删除术语条目项 */
declare interface DeleteGlossaryEntryInput {
  /** 术语条目 ID。可通过 DescribeGlossaryEntries 接口获取。 */
  EntryId: string;
}

/** 创建推理服务返回的详情信息 */
declare interface EndpointCreateDetail {
  /** 预付费包 id */
  PreResourceId?: string;
}

/** 推理服务详情 */
declare interface EndpointDetail {
  /** 推理服务 ID。 */
  EndpointId?: string;
  /** 所属企业空间 ID。 */
  WorkspaceId?: string;
  /** 跨空间展开时的原始推理服务 ID；未展开时与 EndpointId 相同。 */
  OriginEndpointId?: string;
  /** 服务名称。 */
  EndpointName?: string;
  /** 模型名称。 */
  ModelName?: string;
  /** 模型 ID。 */
  ModelId?: string;
  /** 状态。取值：ACTIVE（使用中）、INACTIVE（停止中）。 */
  Status?: string;
  /** 服务类型。取值：TEXT_GENERATION（文本生成）、IMAGE_GENERATION（图片生成）、VIDEO_GENERATION（视频生成）。 */
  ServiceType?: string;
  /** 计费方式。取值：FREE（免费体验）、TOKEN（按 Token 计费）枚举值：FREE： 免费体验TOKEN： 按 Token 计费 */
  ChargeType?: string;
  /** 是否开启付费计费。true 表示已开启付费资源包，false 表示仅使用免费额度。 */
  PaymentEnabled?: boolean;
  /** 计费详情信息，JSON 格式字符串。不同 ChargeType 对应不同的 JSON 结构：免费额度信息（所有类型均可能包含）：{"FreeQuota": {"TotalQuota": 200, "UsedQuota": 56, "UsagePercent": 28, "ExpireTime": "2026-06-15T00:00:00Z"}}TPM 类型额外包含：{"Tpm": {"TpmInputLimit": 1000, "TpmOutputLimit": 1000}}其他类型：预留扩展。 */
  ChargeDetail?: string;
  /** 停止原因。当状态为 INACTIVE 时返回。取值：FREE_QUOTA_EXHAUSTED（免费额度已用尽）、NO_FREE_PACKAGE（无可用免费包）、INSUFFICIENT_BALANCE（余额不足，格式为 INSUFFICIENT_BALANCE:<待支付资源ID>）、BILLING_ISOLATED（账户欠费隔离）、INTERNAL_ERROR（内部错误）。当值为 INSUFFICIENT_BALANCE 时，冒号后附带待支付的 TPM 包资源 ID，前端可据此引导用户前往对应订单页完成支付。 */
  StopReason?: string;
  /** TPM（每分钟 Token 限流）。当推理服务未单独设置时，回退为关联模型的默认 TPM 值。 */
  TPM?: number;
  /** 自动调整配额 */
  AutoAdjustQuota?: number;
  /** RPM（每分钟请求数限流）。当推理服务未单独设置时，回退为关联模型的默认 RPM 值。 */
  RPM?: number;
  /** 模型状态枚举值：online： 在线pre-offline： 预下线discontinued： 停止新购maintenance： 维护offline： 下线 */
  ModelStatus?: string;
  /** 是否参与夜间折扣。true 表示该接入点参与夜间时段折扣计费，false 表示不参与。 */
  NightDiscountEnabled?: boolean;
}

/** 新建术语条目项 */
declare interface GlossaryEntryInput {
  /** 源语言术语。最大 1000 字符。 */
  SourceTerm: string;
  /** 目标语言术语。最大 1000 字符。 */
  TargetTerm: string;
}

/** 术语条目详情 */
declare interface GlossaryEntryItem {
  /** 术语条目 ID。 */
  EntryId?: string;
  /** 源语言术语。 */
  SourceTerm?: string;
  /** 目标语言术语。 */
  TargetTerm?: string;
  /** 更新时间。Unix 时间戳（毫秒）。 */
  UpdatedAt?: number;
}

/** 术语库详情 */
declare interface GlossaryItem {
  /** 术语库 ID。 */
  GlossaryId?: string;
  /** 术语库名称。 */
  Name?: string;
  /** 术语库描述。 */
  Description?: string;
  /** 源语言代码。 */
  Source?: string;
  /** 目标语言代码。 */
  Target?: string;
  /** 创建时间。 */
  CreatedTime?: string;
  /** 更新时间。 */
  UpdatedTime?: string;
}

/** 模型信息 */
declare interface Model {
  /** 模型名称 */
  ModelName?: string;
  /** 模型 ID。 */
  ModelId?: string;
  /** 模型id别名列表 */
  ExtraModelIds?: string[];
  /** 模型显示名称。 */
  DisplayName?: string;
  /** 模型描述。 */
  Description?: string;
  /** 模型概要。 */
  Summary?: string;
  /** 模型类型。取值：Text（文本）、Vision（视觉）、Multimodal（多模态）、Speech（语音）、Embedding（向量）、Tool（多媒体工具）。枚举值：Text： 语言模型Vision： 视觉模型Multimodal： 多模态模型Speech： 语音模型Embedding： 向量模型Tool： 多媒体工具 */
  ModelType?: string;
  /** 模型品牌。 */
  Brand?: string;
  /** 模型图标。 */
  ModelImage?: ModelImage;
  /** 模型供应商。 */
  Provider?: string;
  /** markdown 原生内容的模型提供方详情 */
  ProviderIntroduction?: string;
  /** 模型状态。取值：online（上线）、pre-offline（预下线）、discontinued（停止新购）、maintenance（维护中）、offline（已下线）枚举值：online ： 上线pre-offline： 预下线discontinued： 停止新购maintenance： 维护中offline： 下线 */
  Status?: string;
  /** 标签列表。 */
  Tags?: string[];
  /** 计费信息列表。 */
  ModelChargingInfo?: ModelChargingInfo[];
  /** 模型规格。 */
  ModelSpec?: ModelSpec;
  /** 发布时间。 */
  ReleaseAt?: string;
  /** 推荐顺序，值越小排序越靠前。 */
  RecommendWeight?: number;
  /** 模型访问信息。包含模型在各站点和地域的可用性配置。为空时表示未配置地域信息，模型不可用。 */
  ModelAccessInfo?: ModelAccessInfo;
  /** 体验包信息。 */
  FreeTrialInfo?: ModelFreeTrialInfo;
  /** 模型下线时间，Status=pre-offline 时，会配置模型下线时间 */
  OfflineAt?: string;
  /** 停止新购时间 */
  DiscontinuedAt?: string;
}

/** 模型访问信息 */
declare interface ModelAccessInfo {
  /** 各站点的地域可用性列表。为空时表示未配置地域信息，模型不可用。 */
  ModelSiteRegions?: ModelSiteRegion[];
}

/** 模型能力信息 */
declare interface ModelCapability {
  /** 能力标识。枚举值：DeepThink： 深度思考StructOutput： 结构化输出WebSearch： 联网搜索FunctionCall： Function CallingInputText： 文本输入InputImage： 图片输入InputVideo： 视频输入InputAudio： 音频输入Input3DModelFile： 3D模型文件输入InputFile： 文件输入OutputText： 文本输出OutputImage： 图片输出OutputVideo： 视频输出OutputAudio： 音频输出Output3DModelFile： 3D模型文件输出CompletionsAPI： Completions APIAnthropicAPI： Anthropic APIResponsesAPI： Response API */
  CapabilityName?: string;
  /** 能力值。枚举值：true： 支持 */
  CapabilityValue?: string;
  /** 能力显示名称。 */
  DisplayName?: string;
  /** 能力描述。 */
  Description?: string;
}

/** 模型计费信息 */
declare interface ModelChargingInfo {
  /** 计费类型。取值：Uniform（统一计费）、Tiered（阶梯计费）。 */
  Type?: string;
  /** 计费名称，阶梯计费时表示区间标识，统一计费为空。 */
  Name?: string;
  /** 计费场景，用于区分同一产品不同功能的计费。 */
  Scenario?: string;
  /** 计费条目列表，顺序即前端展示顺序。 */
  ChargingItems?: ModelChargingItem[];
  /** 计费单位。取值：TOKEN（词元）、COUNT（次）、CREDIT（积分）、PICTURE（张）。 */
  ChargeUnit?: string;
  /** 计费参考链接。 */
  Reference?: string;
}

/** 计费条目 */
declare interface ModelChargingItem {
  /** 价格维度标识。取值：Input（输入）、Output（输出）、Cache（缓存命中）、Thinking（思考）、BatchInput（批量输入）、BatchOutput（批量输出）、BatchCache（批量缓存命中）、ImageInput（输入图片）、ImageOutput（输出图片）、Search（搜索调用）。 */
  PriceName?: string;
  /** 价格维度展示名，后端直接提供当前语言文本（如 输入、Input），前端无需翻译。 */
  DisplayName?: string;
  /** 价格数值。 */
  Price?: string;
  /** 价格单位，后端直接提供当前语言文本（如 元/百万tokens、元/张、积分/次）。 */
  PriceUnit?: string;
  /** 高峰价格，为空表示无高峰定价 */
  PeakPrice?: string;
  /** 规格描述，例如视觉/语音类模型有值（如 有参考视频 540P、图生视频 首帧 720P、动作控制 1080P、有声-未指定音色），其他模型为空。 */
  Specification?: string;
  /** Token 用量描述，例如视觉/语音类模型有值（如 第1秒 62,500 Tokens，后续每秒 15,625 Tokens），其他模型为空。 */
  Usage?: string;
  /** 参考费用/预估费用描述，例如视觉/语音类模型有值（如 第1秒 0.625 元，后续每秒 0.15625 元），其他模型为空。 */
  ReferencePrice?: string;
}

/** 模型接入点概览信息 */
declare interface ModelEndpointView {
  /** 推理服务 ID。网关默认创建的 id 与模型 id 相同；控制台自定义推理服务以 ep- 开头。 */
  EndpointId?: string;
  /** 推理服务名称。未激活时与 ModelId 相同。 */
  EndpointName?: string;
  /** 模型 ID。 */
  ModelId?: string;
  /** 模型id别名列表 */
  ExtraModelIds?: string[];
  /** 模型名称。 */
  ModelName?: string;
  /** 状态。取值：ACTIVE（运行中）、INACTIVE（已停止）。 */
  Status?: string;
  /** 模型状态枚举值：online： 在线pre-offline： 预下线discontinued： 停止新购maintenance： 维护中offline： 下线 */
  ModelStatus?: string;
  /** 模型计费单位（模型维度属性，区别于计费方式 ChargeType）。取值：TOKEN（词元）、COUNT（次）、CREDIT（积分）、PICTURE（张）。未激活时为空。 */
  ModelChargeUnit?: string;
  /** 服务类型。固定为 TEXT_GENERATION（文本生成）。 */
  ServiceType?: string;
  /** 计费方式。取值：FREE（免费体验）、TOKEN（按 Token 计费）。未激活时为空。 */
  ChargeType?: string;
  /** 是否已开启后付费。true 表示已开启，false 表示未开启。未激活时为 false。 */
  PaymentEnabled?: boolean;
  /** 计费详情信息，JSON 格式字符串，包含免费额度用量等信息。未激活时为空。 */
  ChargeDetail?: string;
  /** 停止原因。当状态为 INACTIVE 时返回。取值：FREE_QUOTA_EXHAUSTED（免费额度已用尽）、NO_FREE_PACKAGE（无可用免费包）、INSUFFICIENT_BALANCE（余额不足）、BILLING_ISOLATED（账户欠费隔离）、INTERNAL_ERROR（内部错误）。 */
  StopReason?: string;
  /** 推理服务的 rpm 限制，没设置就按模型维度 rpm 限制展示 */
  RPM?: number;
  /** 推理服务的tpm 限制，没设置就按模型维度 tpm 限制展示 */
  TPM?: number;
  /** 模型图标。 */
  ModelImage?: ModelImage;
  /** 模型下线时间，Status=pre-offline 时，会配置模型下线时间 */
  OfflineAt?: string;
  /** 停止新购时间 */
  DiscontinuedAt?: string;
  /** 是否参与夜间折扣。true 表示该接入点参与夜间时段折扣计费，false 表示不参与。 */
  NightDiscountEnabled?: boolean;
}

/** 模型体验包信息 */
declare interface ModelFreeTrialInfo {
  /** 推荐顺序，值越小排序越靠前。为空表示使用模型默认权重。 */
  RecommendWeight?: number;
  /** 体验包容量大小。 */
  CapacitySize?: number;
  /** 容量单位。取值：token。 */
  Unit?: string;
  /** 有效期天数（如90天）。为空表示不限期。 */
  ValidityDays?: number;
}

/** 模型图标信息 */
declare interface ModelImage {
  /** 图标 URL。 */
  Url?: string;
}

/** 模型上线的站点、地域信息 */
declare interface ModelSiteRegion {
  /** 站点标识。取值：domestic（国内站）、international（国际站）。 */
  Site?: string;
  /** 该站点下可用的地域列表，遵循腾讯云标准地域编码（如 ap-guangzhou、ap-beijing、ap-singapore、na-siliconvalley 等）。为空数组时表示该站点无可用地域。 */
  Regions?: string[];
}

/** 模型规格信息 */
declare interface ModelSpec {
  /** 每分钟处理 Token 数（Tokens Per Minute）。 */
  TPM?: string;
  /** 每分钟请求数（Queries Per Minute）。 */
  QPM?: string;
  /** 最大输入 Token 长度。 */
  MaxInputToken?: string;
  /** 最大输出 Token 长度。 */
  MaxOutputToken?: string;
  /** 上下文窗口长度。 */
  ContextLength?: string;
  /** 并发数。 */
  Concurrency?: string;
  /** 输入要求描述。 */
  InputDescription?: string;
}

/** 修改术语条目项 */
declare interface ModifyGlossaryEntryInput {
  /** 术语条目 ID。可通过 DescribeGlossaryEntries 接口获取。 */
  EntryId: string;
  /** 源语言术语。最大 1000 字符。不传则保持不变。 */
  SourceTerm?: string;
  /** 目标语言术语。最大 1000 字符。不传则保持不变。 */
  TargetTerm?: string;
}

/** Token 限额配置项（创建 API 密钥时用） */
declare interface QuotaCreateItem {
  /** 限额周期。取值：d（按日）、m（按月）、lifetime（总额度，不重置）。 */
  CycleUnit: string;
  /** 维度当期限额总量（Token 数），不能大于10万亿。使用字符串避免大数精度丢失。 */
  CycleCredits: string;
  /** 月度限额起始日。CycleUnit 为 m 时可选，1~31，默认 1。小月（如 2 月）由下游自动取该月最后一天。 */
  MonthStartDay?: number;
}

/** Token 限额信息 */
declare interface QuotaInfo {
  /** 限额包 ID。 */
  PkgId?: string;
  /** 限额包状态。取值：1（正常）、3（已耗尽）、4（已销毁）。 */
  Status?: number;
  /** 限额周期。取值：d（按日）、m（按月）、lifetime（总额度，不重置）。 */
  CycleUnit?: string;
  /** 维度当期限额总量（Token 数）。使用字符串避免大数精度丢失。 */
  CycleCredits?: string;
  /** 维度当期已使用量（Token 数）。使用字符串避免大数精度丢失。 */
  CycleUsed?: string;
  /** 限额生效起始时间。 */
  StartTime?: string;
  /** 限额过期时间。 */
  ExpireTime?: string;
  /** 月度重置日，1–31；仅月度周期返回。 */
  MonthStartDay?: number;
}

/** Token 限额期望状态 */
declare interface QuotasDesired {
  /** 限额周期，必填。取值：d（按日）、m（按月）、lifetime（总额度）。 */
  CycleUnit: string;
  /** 单周期额度（Token 数），必填，不能大于10万亿。使用字符串避免大数精度丢失。同维度若与现网不同视为升配/降配。 */
  CycleCredits: string;
  /** 月度限额起始日。CycleUnit=m 时可选，1~31，默认 1。小月（如 2 月）由下游自动取该月最后一天。已有月度限额包时，更新月起始日视为周期窗口切换，会 delete 旧包后 add 新包，累计额度会重置 */
  MonthStartDay?: number;
}

/** 过滤条件 */
declare interface RequestFilter {
  /** 过滤字段名称。 */
  Name: string;
  /** 过滤操作符。取值：EXACT（精确匹配）、FUZZY（模糊匹配）、NOT（排除匹配）。 */
  Op: string;
  /** 过滤值列表。最多支持 10 个。 */
  Values: string[];
}

/** 排序条件 */
declare interface RequestSort {
  /** 排序字段名称。 */
  Name: string;
  /** 排序方向。取值：ASC（升序）、DESC（降序）。 */
  Order: string;
}

/** API Key 额度及用量信息 */
declare interface SubPackageBalance {
  /** 独占额度。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  ExclusiveQuota?: string;
  /** 独占额度已用量。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  ExclusiveUsed?: string;
  /** 独占额度剩余量。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  ExclusiveRemain?: string;
  /** 共享额度上限，-1 表示不限。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  SharedQuota?: string;
  /** 共享额度已用量。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  SharedUsed?: string;
  /** 共享额度剩余量。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  SharedRemain?: string;
  /** 当前周期已用总量 exclusive_used + shared_used + overflow_used */
  TotalUsed?: string;
  /** API Key 额度包状态。取值：0（正常）、1（耗尽）。 */
  Status?: number;
}

/** Token Plan 企业版 API Key 详情 */
declare interface TokenPlanApiKeyInfo {
  /** API Key ID。 */
  ApiKeyId?: string;
  /** API Key 密钥值（脱敏）。 */
  ApiKey?: string;
  /** API Key 名称。 */
  Name?: string;
  /** 所属套餐 ID。 */
  TeamId?: string;
  /** 账号APP ID。 */
  AppId?: string;
  /** 主账号 UIN。 */
  Uin?: string;
  /** API Key 可用模型列表（JSON 数组字符串）。 */
  AllowedModels?: string;
  /** API Key 是否可用。取值：enable（启用）、disable（停用）。 */
  Status?: string;
  /** API Key 停用原因。取值：NORMAL（正常，默认值），QUOTA_EXHAUSTED（API Key额度包耗尽），ABNORMAL（异常，需人工介入） */
  StopReason?: string;
  /** 用户侧开关。取值：enable（启用）、disable（停用）。 */
  UseStatus?: string;
  /** 密钥版本号。 */
  KeyVersion?: number;
  /** 最近一次重置时间。（ISO 8601） */
  LastRotatedAt?: string;
  /** 创建人，如果是子账号创建，则该值为子账号UIN。 */
  Creator?: string;
  /** 创建时间。 */
  CreatedAt?: string;
  /** 更新时间。 */
  UpdatedAt?: string;
  /** TPM 限制（Tokens Per Minute）。 */
  TPM?: number;
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐） */
  ProductType?: string;
  /** IP 白名单列表。支持 IPv4 单地址与 IPv4 CIDR 格式，空数组表示不限制。 */
  IpWhitelist?: string[];
  /** 是否开启超额按量计费。开启后，若 APIKey 用量达到总额度上限，并且使用的模型已开启按量计费，将自动切换至按量计费模式；未开启时用量达上限后调用报错。 */
  OverageEnabled?: boolean;
}

/** Token Plan API Key 列表项 */
declare interface TokenPlanApiKeyListItem {
  /** API Key ID。 */
  ApiKeyId?: string;
  /** API Key 密钥值（脱敏）。 */
  ApiKey?: string;
  /** API Key 名称。 */
  Name?: string;
  /** 所属套餐 ID。 */
  TeamId?: string;
  /** 账号APP ID。 */
  AppId?: string;
  /** 主账号 UIN。最大 128 字符。 */
  Uin?: string;
  /** API Key 可用模型列表（JSON 数组字符串）。 */
  AllowedModels?: string;
  /** API Key 是否可用。取值：enable（启用）、disable（停用）。 */
  Status?: string;
  /** API Key 停用原因。取值：NORMAL（正常，默认值），QUOTA_EXHAUSTED（API Key额度包耗尽），ABNORMAL（异常，需人工介入） */
  StopReason?: string;
  /** 用户侧开关。取值：enable（启用）、disable（停用）。 */
  UseStatus?: string;
  /** 密钥版本号。 */
  KeyVersion?: number;
  /** 最近一次重置时间。（ISO 8601） */
  LastRotatedAt?: string;
  /** 创建人，如果是子账号创建，则该值为子账号UIN。 */
  Creator?: string;
  /** 创建时间。 */
  CreatedAt?: string;
  /** 更新时间。 */
  UpdatedAt?: string;
  /** API Key 额度用量信息 */
  Balance?: SubPackageBalance;
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐）。 */
  ProductType?: string;
  /** IP 白名单列表。支持 IPv4 单地址与 IPv4 CIDR 格式，空数组表示不限制。 */
  IpWhitelist?: string[];
  /** 是否开启超额按量计费。开启后，若 APIKey 用量达到总额度上限，并且使用的模型已开启按量计费，将自动切换至按量计费模式；未开启时用量达上限后调用报错。 */
  OverageEnabled?: boolean;
}

/** Token Plan企业版降配预检信息 */
declare interface TokenPlanDowngradeSpec {
  /** 是否可降配 */
  Enabled?: boolean;
  /** 最低可降配（步长归整后）的套餐规格，不可降配时为 0。套餐类型为专业套餐（enterprise），单位取值为积分；轻享套餐（enterprise-auto），单位取值为 tokens。 */
  MinDowngradeSpec?: number;
  /** 降配预检结果原因说明 */
  Message?: string;
  /** 不可降配原因码列表 */
  ReasonCodes?: number[];
}

/** Token Plan 套餐列表项 */
declare interface TokenPlanListItem {
  /** 套餐 ID。 */
  TeamId?: string;
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐） */
  ProductType?: string;
  /** 套餐名称。最大 128 字符。 */
  Name?: string;
  /** 账号 APP ID。 */
  AppId?: string;
  /** 主账号 UIN。 */
  Uin?: string;
  /** 套餐状态。取值：enable（启用）、disable（停用）。 */
  Status?: string;
  /** 套餐关停原因。取值：NORMAL（正常）、ISOLATED（隔离/欠费）、FROZEN（冻结）、EXHAUSTED（额度耗尽）、DESTROYED（已销毁） */
  StopReason?: string;
  /** 可创建 API Key 上限。 */
  ApiKeyMax?: number;
  /** 当前已创建的 APIKey 数量 */
  ApiKeyCount?: number;
  /** 云计费预付费资源包 ID。 */
  PrepayResourceID?: string;
  /** 创建人。若为子账号创建的套餐，则该值为子账号UIN。 */
  Creator?: string;
  /** 创建时间。 */
  CreatedAt?: string;
  /** 更新时间。 */
  UpdatedAt?: string;
  /** 套餐包基本信息。 */
  PackageInfo?: TokenPlanPackageInfo;
  /** 是否开启自动续费。取值：0（未开启），1（开启） */
  AutoRenewFlag?: number;
}

/** 主额度包信息 */
declare interface TokenPlanPackageInfo {
  /** 总额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  TotalQuota?: string;
  /** 总已使用额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  TotalUsed?: string;
  /** 总周期数。 */
  TotalCycles?: number;
  /** 周期单位。取值：month（月） */
  CycleUnit?: string;
  /** 套餐包生效时间。 */
  StartTime?: string;
  /** 套餐包到期时间。 */
  ExpireTime?: string;
  /** 独占池已分配额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  ExclusiveAllocated?: string;
  /** 独占池已用额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  ExclusiveUsed?: string;
  /** 共享池总额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  SharedPool?: string;
  /** 共享已用额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  SharedUsed?: string;
  /** 当期额度。根据套餐类型区分单位：credits（企业版专业套餐），tokens（企业版auto套餐） */
  CycleQuota?: string;
  /** 当前周期。 */
  CurrentCycle?: number;
  /** 剩余周期。 */
  RemainCycles?: number;
}

/** 主包Token总结 */
declare interface TokenSummary {
  /** 套餐包当前计费周期序号 */
  CycleSeq?: number;
  /** 套餐包计费周期开始时间（RFC3339） */
  CycleStartTime?: string;
  /** 套餐包当前计费周期结束时间（RFC3339） */
  CycleEndTime?: string;
  /** 按计费项分组的 token 汇总列表 */
  BillingItems?: TokenSummaryBillingItem[];
}

/** Token 汇总计费项 */
declare interface TokenSummaryBillingItem {
  /** 计费项。取值：input（输入 Token）、output（输出 Token）、cache（缓存 Token）、call_count（调用次数）。 */
  BillingItem?: string;
  /** 该计费项在周期内的原始用量汇总，单位：tokens。 */
  TotalQty?: number;
}

/** Token Plan 企业版套餐调用明细项（字段与 CLS 日志对齐） */
declare interface UsageDetailItem {
  /** 主账号 UIN。 */
  Uin?: string;
  /** 模型名称。 */
  ModelName?: string;
  /** APIKey ID。 */
  ApiKeyId?: string;
  /** APIKey 名称。 */
  ApiKeyName?: string;
  /** 请求 ID。 */
  RequestId?: string;
  /** 请求时间（RFC3339 格式）。 */
  RequestTime?: string;
  /** 输入 token 数。 */
  InputToken?: number;
  /** 缓存 token 数。 */
  CacheToken?: number;
  /** 输出 token 数。 */
  OutputToken?: number;
  /** 总 token 数。 */
  TotalToken?: number;
  /** 未命中缓存输入消耗额度。单位说明如下：套餐类型为专业套餐（enterprise），单位取值为积分；套餐类型轻享套餐（enterprise-auto），单位取值为 token。 */
  InputQuota?: string;
  /** 缓存消耗额度。单位说明如下：套餐类型为专业套餐（enterprise），单位取值为积分；套餐类型轻享套餐（enterprise-auto），单位取值为 token。 */
  CacheQuota?: string;
  /** 输出消耗额度。单位说明如下：套餐类型为专业套餐（enterprise），单位取值为积分；套餐类型轻享套餐（enterprise-auto），单位取值为 token。 */
  OutputQuota?: string;
  /** 总消耗额度。单位说明如下：套餐类型为专业套餐（enterprise），单位取值为积分；套餐类型轻享套餐（enterprise-auto），单位取值为 token。 */
  TotalQuota?: string;
  /** 协议类型，如 /plan/v3/chat/completions */
  Protocol?: string;
  /** 客户端会话标识（X-Session-ID 原值，≤256 字节） */
  SessionId?: string;
  /** 写缓存（5 分钟 TTL）积分 */
  CacheWrite5mQuota?: string;
  /** 写缓存（1 小时 TTL）积分 */
  CacheWrite1hQuota?: string;
  /** 写缓存（5 分钟 TTL）token 数。 */
  CacheWrite5mToken?: number;
  /** 写缓存（1 小时 TTL）token 数。 */
  CacheWrite1hToken?: number;
}

/** 排行列表中的单个对象用量项，含对象标识、时间周期内的统计值（Stats）和时间周期内的时序点列表（Series，仅 ShowAll=false 时返回）。 */
declare interface UsageRankItem {
  /** 全局排名（从 1 起）。分页场景下仍为全量排序中的位次，非页内序号 */
  Rank?: number;
  /** 对象标识。apikey 维度为 APIKey ID；endpoint 维度为接入点；model 维度为模型名。 */
  Key?: string;
  /** 对象展示名。apikey 维度返回 APIKey 名称（已删除的 APIKey 仍保留原名）；endpoint / model 维度等于 Key。 */
  Name?: string;
  /** 时间周期内的统计值 */
  Stats?: UsageStats | null;
  /** 时间周期内的时序点列表 */
  Series?: UsageSeries | null;
}

/** 用量时间周期内的时序点列表（按 metric key 索引）。为 JSON 数组的字符串形式,数组长度与响应 Timestamps 一致，无数据点处为 null。具体包含哪些 key 由响应 MetricKeys 决定。 */
declare interface UsageSeries {
  /** [tokens / apikey_usage 族]总 token 数用量时间周期内的 JSON 字符串形式，如 "[12,null,15]"。 */
  TotalToken?: string;
  /** [tokens / apikey_usage 族]输入 token 数用量时间周期内的 JSON 字符串形式，如 "[7,null,9]"。 */
  InputTotalToken?: string;
  /** [tokens / apikey_usage 族]输出 token 数用量时间周期内的 JSON 字符串形式，如 "[5,null,6]"。 */
  OutputTotalToken?: string;
  /** [tokens / apikey_usage 族]读缓存 token 数用量时间周期内的 JSON 字符串形式，如"[5,null,6]"。 */
  CacheTotalToken?: string;
  /** [search 族] 搜索请求数用量时间周期内的 JSON 字符串形式，如"[5,null,6]"。 */
  SearchRequestCount?: string;
  /** [search 族] 搜索引擎调用次数用量时间周期内的 JSON 字符串形式，如"[5,null,6]"。 */
  SearchCount?: string;
  /** [apikey_usage 族] 请求次数在时间周期内的 JSON 字符串形式，如 "[12,null,15]"。 */
  RequestCount?: string;
  /** [apikey_usage 族] 请求失败次数在时间周期内的 JSON 字符串形式，如 "[12,null,15]"。 */
  RequestFailCount?: string;
}

/** 时间周期内的统计聚合值，按 MetricKeys 实际返回取值，参见响应顶层 `MetricKeys` 字段。 */
declare interface UsageStats {
  /** [tokens / apikey_usage 族] 时间周期内的累计总 token 数。 */
  TotalToken?: number;
  /** [tokens / apikey_usage 族] 时间周期内的累计输入 token 数。 */
  InputTotalToken?: number;
  /** [tokens / apikey_usage 族] 时间周期内的累计输出 token 数。 */
  OutputTotalToken?: number;
  /** [tokens / apikey_usage 族] 时间周期内的累计读缓存 token 数（命中缓存部分）注意：CacheTotalToken 是 InputTotalToken 的子集（已包含在内）。 */
  CacheTotalToken?: number;
  /** [search 族] 时间周期内的累计联网搜索请求数 */
  SearchRequestCount?: number;
  /** [search 族] 时间周期内的累计搜索引擎调用次数 */
  SearchCount?: number;
  /** [apikey_usage 族] 时间周期内的累计请求次数 */
  RequestCount?: number;
  /** [apikey_usage 族] 时间周期内的累计请求失败次数 */
  RequestFailCount?: number;
}

declare interface CreateApiKeyRequest {
  /** API 密钥名称，创建后不可修改。 */
  ApiKeyName: string;
  /** 平台类型。取值：maas */
  Platform: string;
  /** 绑定类型。取值：all（全部模型和接入点）、model_custom_endpoint_custom（自定义模型+自定义接入点）。枚举值：all： 全部模型和接入点model_custom_endpoint_custom： 自定义模型+自定义接入点 */
  BindType: string;
  /** 备注信息 */
  Remark?: string;
  /** 初始状态。取值：enable（启用）、disable（禁用）。不传默认 enable。 */
  Status?: string;
  /** 资源绑定列表（model 和 endpoint 混合），每项需显式指定 ResourceType。BindType 为 all 时不填；BindType 为model_custom_endpoint_custom时必填。 */
  Bindings?: BindingItem[];
  /** IP 白名单列表。支持 IPv4（如 1.2.3.4）和 CIDR（如 10.0.0.0/24）格式，IPv6暂不支持。最多 50 个条目，不支持重复。不传或传空数组表示不限制 IP。 */
  IpWhitelist?: string[];
  /** Token 限额配置多维度列表。可选，不传表示不开启限额。 */
  Quotas?: QuotaCreateItem[];
}

declare interface CreateApiKeyResponse {
  /** apikey id */
  ApiKeyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEndpointRequest {
  /** 服务名称。最大 64 字符。 */
  EndpointName: string;
  /** 模型 ID。可通过 DescribeModelList 接口获取。 */
  ModelId: string;
  /** 服务类型。取值：TEXT_GENERATION（文本生成）、IMAGE_GENERATION（图片生成）、VIDEO_GENERATION（视频生成）。 */
  ServiceType: string;
  /** 计费方式。取值：FREE（免费体验）、TOKEN（按 Token 计费）、TPM（TPM 保障）、COMPUTE_UNIT（按算力单元计费）。 */
  ChargeType: string;
  /** RPM（每分钟请求数）限流上限。可选。必须大于 0，且不能超过用户在该模型上的 RPM 上限。不传则使用默认值（60）。 */
  RPM?: number;
  /** TPM（每分钟 Token 数）限流上限，单位为 tokens/min。可选。必须大于 0，且不能超过用户在该模型上的 TPM 上限。设置后会同时作用于输入 TPM 和输出 TPM。不传则使用默认值（0 表示不限流）。 */
  TPM?: number;
  /** 自动调整配额 */
  AutoAdjustQuota?: number;
  /** 自定义推理服务 id */
  EndpointId?: string;
}

declare interface CreateEndpointResponse {
  /** 推理服务 ID。 */
  EndpointId?: string;
  /** 推理服务详情信息。 */
  Endpoint?: EndpointCreateDetail;
  /** 停止原因。当推理服务状态为已停止时返回。取值：FREE_QUOTA_EXHAUSTED（免费额度已用尽）、NO_FREE_PACKAGE（无可用免费包）、INSUFFICIENT_BALANCE（余额不足）、BILLING_ISOLATED（账户欠费隔离）、INTERNAL_ERROR（内部错误）。 */
  StopReason?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGlossaryEntriesRequest {
  /** 术语库 ID。可通过 DescribeGlossaries 接口获取。 */
  GlossaryId: string;
  /** 术语条目列表。单次最多 100 个。 */
  Entries: GlossaryEntryInput[];
}

declare interface CreateGlossaryEntriesResponse {
  /** 创建成功的术语条目列表。 */
  Entries?: GlossaryEntryItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateGlossaryRequest {
  /** 术语库名称。最大 50 字符。 */
  Name: string;
  /** 源语言代码。最大 16 字符。例如：zh（中文）、en（英文）。 */
  Source: string;
  /** 目标语言代码。最大 16 字符。例如：zh（中文）、en（英文）。 */
  Target: string;
  /** 术语库描述。最大 255 字符。 */
  Description?: string;
}

declare interface CreateGlossaryResponse {
  /** 术语库 ID。 */
  GlossaryId?: string;
  /** 术语库名称。 */
  Name?: string;
  /** 创建时间。Unix 时间戳（毫秒）。 */
  CreatedAt?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLogUsageDetailExportRequest {
  /** 起始时间，RFC3339 格式（例如：2026-10-01T00:00:00+08:00）。最大 32 字符。必填。 */
  From: string;
  /** 结束时间，RFC3339 格式（例如：2026-10-02T00:00:00+08:00）。最大 32 字符。必填，且必须晚于 From。 */
  To: string;
  /** 服务类型。必填。取值：tokenhub：TokenHub 按量付费token_plan_personal_common：TokenPlan 个人版token_plan_personal_hy：TokenPlan 个人版（混元）token_plan_enterprise：TokenPlan 企业版 */
  ServiceType: string;
  /** 排序方向。取值：asc：按时间升序desc：按时间降序（默认） */
  Sort?: string;
  /** 在线推理服务 ID（endpoint id）。选填，仅 tokenhub 场景生效。可通过 DescribeEndpointList 接口获取。 */
  ServiceId?: string;
  /** 套餐 ID。选填，仅 token_plan_enterprise 场景生效。可通过 DescribeTokenPlanList 接口获取。 */
  TeamId?: string;
  /** APIKey ID 精确过滤。选填。可通过 DescribeApiKeyList 或 DescribeTokenPlanApiKeyList 接口获取。 */
  ApiKeyId?: string;
  /** HTTP 状态码过滤（如 200、429）。选填，仅 tokenhub 场景生效。取值为三位数字字符串。 */
  Status?: string;
  /** 模糊搜索关键字（匹配 request_id / api_key_id 等）。选填。支持字母、数字、点、下划线和中划线，最大 128 字符。 */
  Keyword?: string;
  /** 模型分类过滤。选填。取值：llm / embedding / multimodal / vision / speech。 */
  ModelType?: string;
  /** 模型 ID 精确过滤（如 glm-4.5-turbo）。选填。可通过 DescribeModelList 接口获取。 */
  ModelId?: string;
}

declare interface CreateLogUsageDetailExportResponse {
  /** 导出任务 ID。 */
  ExportId?: string;
  /** 任务状态。取值：pending：排队中，等待后台推进exporting：CLS 导出中merging：CLS 已完成，正在回填结算状态并生成文件completed：已完成，DownloadUrl 可用failed：失败expired：已过期 */
  Status?: string;
  /** 实际生效的起始时间，RFC3339 格式。若请求的 From 早于日志保留期，会被裁剪到此值，此时 Truncated 为 true。 */
  EffectiveFrom?: string;
  /** 日志主题当前保留天数。由 CLS 主题配置动态读取，非固定值。 */
  RetentionDays?: number;
  /** 是否因超出日志保留期被裁剪。为 true 表示请求的起始时间早于保留期，仅导出了保留期内的数据。 */
  Truncated?: boolean;
  /** 预估导出条数。预检为强制步骤，创建前必定执行；本字段为预检得到的精确行数。 */
  EstimatedRows?: number;
  /** 实际创建的分片数。CLS 单任务有 5000 万条上限，数据量较大时会自动分片。 */
  ShardCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTokenPlanApiKeysRequest {
  /** 套餐 ID。可通过DescribeTokenPlanList接口获取。 */
  TeamId: string;
  /** API Key 名称，最大 128 字符。如果创建 API Key 的数量超过1个，实际名称格式为 {ApiKeyName}-{序号}（如 mykey-1, mykey-2）。 */
  ApiKeyName: string;
  /** 创建数量。取值范围：1 ~ 10。 */
  Count: number;
  /** 可用模型列表。如果套餐类型为企业版专业套餐，该字段必传！可以指定模型，也可以传入“all”，传入 “all“表示可以使用套餐支持的所有模型，如果要指定具体模型，传入 Model ID，“all“和具体的 Model ID 不能同时传入。如果套餐类型为企业版轻享套餐，则无论是否传入该字段，以及该字段传入什么值，都会被强制覆盖为["auto"]。 */
  AllowedModels?: string[];
  /** 独占额度。不传则为0，代表该 API Key 不被分配任何独占配额。单位说明如下：套餐类型为专业，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  ExclusiveQuota?: number;
  /** 总额度上限。-1 表示不限，必须为 -1 或 >= API Key 当前的 ExclusiveQuota（独占额度）。不传表示不设置上限。单位说明如下：套餐类型为专业，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  TotalQuota?: number;
  /** TPM（Tokens Per Minute）限制。不传使用套餐级别 TPM。必须 >= 0 且 <= 套餐 TPM。 */
  TPM?: number;
  /** IP 白名单列表。支持 IPv4 单地址（如 1.2.3.4）和 IPv4 CIDR（如 10.0.0.0/24）格式。最多 50 个条目，不允许重复；不支持 IPv6 与 IP 范围。不传或传空数组表示不限制。批量创建时所有 APIKey 共用同一份白名单。 */
  IpWhitelist?: string[];
  /** 是否开启超额按量计费。默认值为 false。开启后，若 APIKey 用量达到总额度上限，并且使用的模型已开启按量计费，将自动切换至按量计费模式，该部分将按所用模型的按量计费定价额外计费；未开启时用量达上限后调用报错。 */
  OverageEnabled?: boolean;
}

declare interface CreateTokenPlanApiKeysResponse {
  /** 成功创建的项列表。 */
  Items?: CreateApiKeysResultItem[];
  /** 创建失败的项列表。 */
  FailedItems?: BatchCreateFailedItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTokenPlanTeamOrderAndBuyRequest {
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐）。 */
  ProductType: string;
  /** 套餐名称。只能包含中文、字母、数字、下划线、连字符，以中文或者字母开头，以中文或字母或数字结尾，2~50个字符 */
  TeamName: string;
  /** 购买时长。单位：月。必须大于 0，支持1个月～12个月。 */
  TimeSpan: number;
  /** 购买的套餐规格。套餐类型为专业套餐（enterprise），单位取值为积分；轻享套餐（enterprise-auto），单位取值为 tokens。 */
  CreditOrToken: number;
  /** 是否开启自动续费。默认不开启。 */
  EnableAutoRenew?: boolean;
  /** 已有套餐 ID（非空时走过期续费，空时走新购） */
  TeamId?: string;
}

declare interface CreateTokenPlanTeamOrderAndBuyResponse {
  /** 腾讯云订单 ID。用于关联一次购买操作下的所有子订单。 */
  BigOrderId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteApiKeyRequest {
  /** API 密钥 ID。 */
  ApiKeyId: string;
  /** 平台类型。取值：maas。 */
  Platform: string;
}

declare interface DeleteApiKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEndpointRequest {
}

declare interface DeleteEndpointResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGlossaryEntriesRequest {
  /** 术语库 ID。可通过 DescribeGlossaries 接口获取。 */
  GlossaryId: string;
  /** 待删除的术语条目列表。单次最多 200 个。 */
  Entries: DeleteGlossaryEntryInput[];
}

declare interface DeleteGlossaryEntriesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGlossaryRequest {
  /** 术语库 ID。可通过 DescribeGlossaries 接口获取。 */
  GlossaryId: string;
}

declare interface DeleteGlossaryResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTokenPlanApiKeyRequest {
  /** API Key ID。可通过DescribeTokenPlanApiKeyList接口获取。 */
  ApiKeyId: string;
}

declare interface DeleteTokenPlanApiKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiKeyListRequest {
  /** 平台类型。当前支持填值：maas */
  Platform?: string;
  /** 返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 偏移量，默认为 0。 */
  Offset?: number;
  /** 过滤条件列表。支持的过滤字段：apikeyId（API 密钥 ID）、apiKeyName（名称）、platform（平台类型）、status（状态）、bindType（绑定类型）。 */
  Filters?: RequestFilter[];
  /** 排序条件列表。支持的排序字段：apiKeyName */
  Sorts?: RequestSort[];
}

declare interface DescribeApiKeyListResponse {
  /** API 密钥列表。 */
  ApiKeySet?: ApiKeyDetail[];
  /** 符合条件的 API 密钥总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApiKeyRequest {
  /** 平台类型。当前支持填值：maas */
  Platform: string;
  /** API 密钥 ID，与 ApiKey 至少需传入其一，优先使用 ApiKeyId。 */
  ApiKeyId?: string;
  /** API 密钥明文，与 ApiKeyId 至少需传入其一。 */
  ApiKey?: string;
}

declare interface DescribeApiKeyResponse {
  /** API 密钥 ID。 */
  ApiKeyId?: string;
  /** 名称。 */
  Name?: string;
  /** API 密钥值（明文）。 */
  ApiKey?: string;
  /** 备注。 */
  Remark?: string;
  /** 平台类型。枚举：maas */
  Platform?: string;
  /** 主账号。 */
  Uin?: string;
  /** 子账号。 */
  SubUin?: string;
  /** 状态。取值：enable（启用）、disable（禁用）。 */
  Status?: string;
  /** 绑定类型。取值：all（全部模型和接入点）、model_all_endpoint_custom（全部模型+自定义接入点）、model_custom_endpoint_all（自定义模型+全部接入点）、model_custom_endpoint_custom（自定义模型+自定义接入点）。 */
  BindType?: string;
  /** 创建时间。格式：YYYY-MM-DD HH:mm:ss。 */
  CreateTime?: string;
  /** 更新时间。格式：YYYY-MM-DD HH:mm:ss。 */
  UpdateTime?: string;
  /** 应用 ID。 */
  AppId?: string;
  /** 是否可编辑。true 表示可编辑，false 表示不可编辑。 */
  Editable?: boolean;
  /** 绑定资源列表，区分 endpoint 和 model 类型。 */
  BindingItems?: BindingItem[];
  /** IP 白名单列表。支持 IPv4和 CIDR 格式。空数组表示不限制 IP。 */
  IpWhitelist?: string[];
  /** 当Platform为maas时该字段为空 */
  Creator?: string;
  /** Token 限额多维度信息。未配置限额时不返回该字段。 */
  QuotaSet?: QuotaInfo[];
  /** Token 限额状态。空字符串表示未配置任何限额包；active 表示已配置且当前可用；inactive 表示已配置但额度耗尽 */
  QuotaStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEndpointRequest {
  /** 推理服务 ID。可通过 DescribeEndpointList 接口获取。 */
  EndpointId: string;
}

declare interface DescribeEndpointResponse {
  /** 推理服务详情。 */
  Endpoint?: EndpointDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGlossariesRequest {
  /** 返回数量。默认为 20，最大值为 100。 */
  Limit?: number;
  /** 偏移量。默认为 0。 */
  Offset?: number;
  /** 过滤条件列表。支持的过滤字段：GlossaryId（术语库 ID）、Name（名称）、Source（源语言代码）、Target（目标语言代码）。 */
  Filters?: RequestFilter[];
  /** 排序条件列表。支持的排序字段：CreatedTime（创建时间）、UpdatedTime（更新时间）。 */
  Sorts?: RequestSort[];
}

declare interface DescribeGlossariesResponse {
  /** 术语库列表。 */
  Items?: GlossaryItem[];
  /** 符合条件的术语库总数。 */
  TotalCount?: number;
  /** 当前页码。 */
  Current?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGlossaryEntriesRequest {
  /** 术语库 ID。可通过 DescribeGlossaries 接口获取。 */
  GlossaryId: string;
  /** 页码。默认为 1。 */
  Page?: number;
  /** 每页大小。默认为 20，最大值为 200。 */
  PageSize?: number;
}

declare interface DescribeGlossaryEntriesResponse {
  /** 术语条目列表。 */
  Entries?: GlossaryEntryItem[];
  /** 符合条件的术语条目总数。 */
  Total?: number;
  /** 当前页码。 */
  Page?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelCapabilityListRequest {
  /** API 来源。取值：Model（模型广场）、ApiKey（推理服务）。默认值为 Model。 */
  Source?: string;
  /** 模型 ID，不传则查询所有能力，传入则查询指定模型的能力。可通过 DescribeModelList 接口获取。 */
  ModelId?: string;
  /** 返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 偏移量，默认为 0。 */
  Offset?: number;
  /** 过滤条件列表。支持的过滤字段：CapabilityName。 */
  Filters?: RequestFilter[];
  /** 排序条件列表。 */
  Sorts?: RequestSort[];
}

declare interface DescribeModelCapabilityListResponse {
  /** 能力列表。 */
  CapabilitySet?: ModelCapability[];
  /** 符合条件的能力总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelEndpointListRequest {
  /** 偏移量，从 0 开始，默认为 0。 */
  Offset?: number;
  /** 每页返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 过滤条件列表。支持的过滤字段：Status（状态，取值 ACTIVE/INACTIVE）、ChargeType（计费方式，取值 FREE/TOKEN）、RequestSource（创建来源，取值 MC/GW）、ModelName（模型名称）、ModelId（模型 ID）、PaymentEnabled（是否已开启后付费，取值 true/false）。 */
  Filters?: RequestFilter[];
  /** 排序条件列表。支持的排序字段：CreatedTime、UpdatedTime。不传时使用默认排序规则。 */
  Sorts?: RequestSort[];
}

declare interface DescribeModelEndpointListResponse {
  /** 模型接入点列表。 */
  ModelEndpointSet?: ModelEndpointView[];
  /** 符合条件的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelListRequest {
  /** 模型 ID 列表。最多支持 10 个，不支持重复。 */
  ModelIds?: string[];
  /** 模型名称列表。最多支持 10 个，不支持重复。 */
  ModelNames?: string[];
  /** 模型类型列表，筛选指定类型的模型。最多支持 10 个，不支持重复。取值：Text（文本）、Vision（视觉）、Multimodal（多模态）、Speech（语音）、Embedding（向量）。 */
  ModelTypes?: string[];
  /** 模型标签 */
  Tags?: string[];
  /** 返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 偏移量，默认为 0。 */
  Offset?: number;
}

declare interface DescribeModelListResponse {
  /** 模型列表。 */
  ModelSet?: Model[];
  /** 符合条件的模型总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelQuotaRequest {
  /** 模型 ID。可通过 DescribeModelList 获取。 */
  ModelId: string;
}

declare interface DescribeModelQuotaResponse {
  /** 模型 ID。 */
  ModelId?: string;
  /** TPM 限制（Tokens Per Minute）。模型无配额配置时不返回此字段。 */
  TPMLimit?: number;
  /** RPM 限制（Request Per Minute）。模型无配额配置时不返回此字段。 */
  RPMLimit?: number;
  /** TPM 保障包 input 配额 */
  TPMInputQuotaLimit?: number;
  /** TPM 保障包 output 配额 */
  TPMOutputQuotaLimit?: number;
  /** TPM 预留 input 配额 */
  TPMInputReserveLimit?: number;
  /** TPM 预留 output 配额 */
  TPMOutputReserveLimit?: number;
  /** TPM 预留后付费 input 配额 */
  TPMInputReservePostPaidLimit?: number;
  /** TPM 预留后付费 output 配额 */
  TPMOutputReservePostPaidLimit?: number;
  /** 是否开通 Flex 低优模式 */
  FlexEnabled?: boolean;
  /** 当前用户该模型生效的 Flex TPM 额度 */
  FlexTpmLimit?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanApiKeyListRequest {
  /** 套餐 ID。可通过DescribeTokenPlanList接口获取。 */
  TeamId: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 分页查询过滤条件列表。支持的过滤字段：ApiKeyId （API Key ID）、Name （API Key 名称）、Status （API Key是否可用）、StopReason （API Key停用原因）、UseStatus （API Key用户侧开关）。 */
  Filters?: RequestFilter[];
  /** 分页查询排序条件列表。支持的排序字段：CreatedAt（创建时间）、UpdatedAt（更新时间）。默认按 CreatedAt 降序。 */
  Sorts?: RequestSort[];
}

declare interface DescribeTokenPlanApiKeyListResponse {
  /** API Key 列表。 */
  ApiKeySet?: TokenPlanApiKeyListItem[];
  /** API Key总数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanApiKeyRequest {
  /** API Key ID。可通过DescribeTokenPlanApiKeyList接口获取。 */
  ApiKeyId: string;
}

declare interface DescribeTokenPlanApiKeyResponse {
  /** API Key 详情信息。 */
  ApiKey?: TokenPlanApiKeyInfo;
  /** API Key 额度及用量信息。 */
  Balance?: SubPackageBalance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanApiKeySecretRequest {
  /** API Key ID。可通过DescribeTokenPlanApiKeyList接口获取。 */
  ApiKeyId: string;
}

declare interface DescribeTokenPlanApiKeySecretResponse {
  /** APIKey ID。 */
  ApiKeyId?: string;
  /** APIKey 密钥值（明文）。请妥善保管。 */
  ApiKey?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanApiKeyUsageDetailRequest {
  /** 套餐 ID。可通过DescribeTokenPlanList接口获取。 */
  TeamId: string;
  /** 起始时间，RFC3339 格式。不传默认为结束时间前 15 分钟。 */
  From?: string;
  /** 结束时间，RFC3339 格式。不传默认为当前时间。 */
  To?: string;
  /** 排序方式。取值：asc（升序）、desc（降序），默认为 desc。 */
  Sort?: string;
  /** 返回条数，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 翻页上下文，首次查询不传，后续传入上次返回的 Context，直到 ListOver 为 true。 */
  Context?: string;
  /** 按 API Key ID 精确过滤。最大 128 字符。与 ApiKeyName 至少需传入其一，都传时以 ApiKeyId 为准。可通过 DescribeTokenPlanApiKeyList 接口获取。 */
  ApiKeyId?: string;
  /** 按 API Key 名称模糊过滤。最大 64 字符。与 ApiKeyId 至少需传入其一，都传时以 ApiKeyId 为准。 */
  ApiKeyName?: string;
  /** 按模型 ID (Model ID) 精确过滤。需要按模型名称过滤时传入该字段。 */
  ModelName?: string;
}

declare interface DescribeTokenPlanApiKeyUsageDetailResponse {
  /** 翻页上下文，传入下一次请求的 Context 参数继续翻页。 */
  Context?: string;
  /** 是否已到末尾，为 true 时无需继续翻页。 */
  ListOver?: boolean;
  /** 调用明细列表。 */
  List?: UsageDetailItem[];
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐） */
  ProductType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanListRequest {
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 分页查询过滤条件列表。支持的过滤字段：TeamId（套餐 ID）、Name（套餐名称）、StopReason（关停原因）、ProductType（套餐类型）。 */
  Filters?: RequestFilter[];
  /** 排序条件列表。支持的排序字段：CreatedAt（创建时间）、UpdatedAt（更新时间）。默认按 CreatedAt 降序。 */
  Sorts?: RequestSort[];
}

declare interface DescribeTokenPlanListResponse {
  /** 套餐列表。 */
  TokenPlanSet?: TokenPlanListItem[];
  /** 套餐总数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanPersonalPackageRequest {
  /** 产品类型。取值：personal（个人版）、personal-hunyuan（个人版混元）。 */
  ProductType: string;
}

declare interface DescribeTokenPlanPersonalPackageResponse {
  /** 产品类型。 */
  ProductType?: string;
  /** 套餐状态。取值：active（生效中）、processing（处理中）、failed（创建失败）、isolated（隔离/欠费）、destroyed（已销毁）、used_up（额度用尽）、stopped（已停止）、unpurchased（未购买）。 */
  PackageStatus?: string;
  /** 计费资源ID */
  ResourceId?: string;
  /** 总额度，计量单位：积分（Credits）。 */
  TotalCredits?: string;
  /** 已使用额度，计量单位：积分（Credits）。 */
  TotalUsed?: string;
  /** 单周期额度，计量单位：积分（Credits）。 */
  CycleCredits?: string;
  /** 总周期数。 */
  TotalCycles?: number;
  /** 当前周期序号。 */
  CurrentCycle?: number;
  /** 剩余周期数。 */
  RemainCycles?: number;
  /** 套餐生效时间，ISO 8601 格式。 */
  StartTime?: string;
  /** 套餐过期时间，ISO 8601 格式。 */
  ExpireTime?: string;
  /** 当前周期到期日，ISO 8601 格式。 */
  PeriodEndDate?: string;
  /** 自动续费标识。取值：0（未开启）、1（已开启）。 */
  AutoRenewFlag?: number;
  /** 输出token数单位：tokens */
  OutputToken?: number;
  /** 输入token数单位：token */
  InputToken?: number;
  /** 缓存命中token数单位：token */
  CacheToken?: number;
  /** 写缓存（5 分钟 TTL）Token 用量 */
  CacheWrite5mToken?: number;
  /** 写缓存（1 小时 TTL）Token 用量 */
  CacheWrite1hToken?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTokenPlanRequest {
  /** 套餐 ID。可通过 DescribeTokenPlanList 接口获取。 */
  TeamId: string;
}

declare interface DescribeTokenPlanResponse {
  /** 套餐 ID。 */
  TeamId?: string;
  /** 套餐名称。 */
  Name?: string;
  /** 主账号 APP ID。 */
  AppId?: string;
  /** 主账号 UIN。 */
  Uin?: string;
  /** 状态。取值：enable（启用）、disable（停用）。 */
  Status?: string;
  /** 关停原因。取值：NORMAL（套餐正常）、ISOLATED（隔离/欠费）、FROZEN（冻结）、EXHAUSTED（额度耗尽）、DESTROYED（已销毁）。 */
  StopReason?: string;
  /** 可创建APIKey 上限。 */
  ApiKeyMax?: number;
  /** 云计费预付费资源包 ID。 */
  PrepayResourceID?: string;
  /** 创建人，子账号创建的套餐将展示子账号UIN。 */
  Creator?: string;
  /** 创建时间。 */
  CreatedAt?: string;
  /** 更新时间。 */
  UpdatedAt?: string;
  /** 套餐包基本信息 */
  PackageInfo?: TokenPlanPackageInfo;
  /** 自动续费标识。取值：0（手动续费）、1（自动续费）、2（明确不自动续费）。未绑定预付费资源时不返回。 */
  AutoRenewFlag?: number;
  /** 降配预检信息 */
  DowngradeSpec?: TokenPlanDowngradeSpec;
  /** 当前已创建的 API Key 数量 */
  ApiKeyCount?: number;
  /** 当前周期 Token 用量明细 */
  TokenSummary?: TokenSummary;
  /** 套餐类型。取值：enterprise（企业版专业套餐）、enterprise-auto（企业版轻享套餐） */
  ProductType?: string;
  /** 套餐规格规则状态。取值：locked（已锁定，用 SpecChargeMin／SpecChargeStep 选档）、legacy（未记录规则，沿用账号配置）、error（读取失败，不得回退账号配置）。枚举值：locked： 已锁定，用 SpecChargeMin／SpecChargeStep 选档legacy： 未记录规则，沿用账号配置error： 读取失败，不得回退账号配置 */
  SpecRuleStatus?: string;
  /** 套餐购买时可锁定的最低规格，即该套餐可购买的最低积分额度。后续运营调整客户配置不影响本套餐。仅当 SpecRuleStatus 为 locked 时返回。单位：积分 */
  SpecChargeMin?: number;
  /** 套餐购买时刻锁定的递增步长，即相邻两个合法档位之间的积分差值。后续运营调整客户配置不影响本套餐。仅当 SpecRuleStatus 为 locked 时返回。单位：积分 */
  SpecChargeStep?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUsageRankListRequest {
  /** 统计维度。取值：apikey（按 APIKey 统计）、endpoint（按接入点统计）、model（按模型统计）。 */
  Dimension: string;
  /** 起始时间（闭区间），RFC3339 格式。 */
  StartTime: string;
  /** 结束时间（开区间），RFC3339 格式。与 StartTime 的跨度最大 90 天。 */
  EndTime: string;
  /** 指标族切换字段。tokens（默认）：Token 用量消耗（statistics=sum），支持 Dimension = apikey/endpoint/modelsearch：联网搜索调用次数（statistics=sum），仅支持 Dimension = modelapikey_usage: APIKey 锚定用量统计（某 APIKey 下按模型或接入点展开）（statistics=sum），支持 Dimension = endpoint/model其他值返回 InvalidParameter。 */
  MetricType?: string;
  /** 锚定对象，用于缩小统计范围「在哪个具体对象之内」，MetricType 为 apikey_usage 时必填。各 MetricType 是否支持/如何使用 Anchor，见 MetricType 字段说明。 */
  Anchor?: string;
  /** 维度过滤值。空字符串表示查询全部对象，非空时仅查询指定单个对象（如指定 APIKey ID）。最大 256 字符。 */
  Target?: string;
  /** 统计粒度（秒）。取值：60、300、3600、86400。必须不小于跨度对应下限：跨度 ≤ 1 天 → 60；1 ~ 5 天 → 300；5 ~ 10 天 → 3600；> 10 天 → 86400。仅 ShowAll=false 时使用。 */
  Period?: number;
  /** 翻页起点，从 0 起，默认 0。ShowAll=true 时忽略。页大小固定为 10。 */
  Offset?: number;
  /** 是否返回全量结果。false（默认）：按 Offset 分页返回 TopList（每页 10 条），每个对象包含Series 时序点用于绘制曲线。true：忽略 Offset，返回全量对象列表，不返回 Series（CSV 导出场景）。 */
  ShowAll?: boolean;
  /** 排序指标键（可选），具体值见响应 MetricKeys。为空时按 MetricKeys[0] 降序排序（tokens/apikey_usage 族为 TotalToken，search 族为 SearchRequestCount）。非法值返回 InvalidParameter。 */
  SortKey?: string;
}

declare interface DescribeUsageRankListResponse {
  /** 回填请求的统计维度。 */
  Dimension?: string;
  /** 回填请求的指标族：取值同入参 MetricType（tokens / search / apikey_usage）枚举值：tokens： tokens */
  MetricType?: string;
  /** 本次响应中 Stats / Series / PageStats / TotalStats 实际包含的 metric key 列表，按MetricType 区分：tokens=[TotalToken, InputTotalToken, OutputTotalToken, CacheTotalToken]search=[SearchRequestCount,SearchCount]apikey_usage=[TotalToken, InputTotalToken, OutputTotalToken, CacheTotalToken, RequestCount, RequestFailCount] */
  MetricKeys?: string[];
  /** 视图（数据来源） */
  ViewName?: string;
  /** 回填请求的统计粒度（秒）。ShowAll=true 时为 0。 */
  Period?: number;
  /** 回填请求的起始时间。 */
  StartTime?: string;
  /** 回填请求的结束时间。 */
  EndTime?: string;
  /** 全量对象数。 */
  Total?: number;
  /** 回填请求的翻页起点。ShowAll=true 时为 0。 */
  Offset?: number;
  /** 页大小，恒为 10。ShowAll=true 时为 Total。 */
  Limit?: number;
  /** Series 数组对应的时间戳序列（Unix 秒）。ShowAll=true 时为空数组。 */
  Timestamps?: number[];
  /** 对象排行列表，按 SortKey 降序排序。ShowAll=false 时为当前页 10 个对象（含 Series）；ShowAll=true 时为全量对象（不含 Series，用于 CSV 导出）。 */
  TopList?: UsageRankItem[];
  /** 分页统计结果 */
  PageStats?: UsageStats;
  /** 总统计结果 */
  TotalStats?: UsageStats;
  /** 排序指标键 */
  SortKey?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiKeyBindingsRequest {
  /** API 密钥 ID。 */
  ApiKeyId: string;
  /** 平台类型。取值：maas。 */
  Platform: string;
  /** 绑定类型。取值：all（全部模型和接入点）、model_custom_endpoint_custom（自定义模型+自定义接入点）。枚举值：model_custom_endpoint_custom： 自定义模型+自定义接入点 */
  BindType: string;
  /** 修改后的apikey的模型或服务绑定列表 */
  Bindings?: BindingItem[];
}

declare interface ModifyApiKeyBindingsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiKeyInfoRequest {
  /** API 密钥 ID。 */
  ApiKeyId: string;
  /** 平台类型。取值：maas。 */
  Platform: string;
  /** API 密钥名称。最大 128 字符。不传表示不修改。 */
  ApiKeyName?: string;
  /** 备注。 */
  Remark?: string;
  /** IP 白名单列表。支持 IPv4（如 1.2.3.4）、CIDR（如 10.0.0.0/24）格式，IPv6暂不支持。最多 50 个，不支持重复。传入空数组表示清空白名单（不限制 IP）。不传表示不修改。 */
  IpWhitelist?: string[];
  /** 【修改限额推荐使用QuotaDesired参数】Token 限额期望状态。可选，不传表示不修改，传入空数组表示清空。和 Quotas（Token限额配置）字段互斥，不支持同时传入 */
  QuotasDesired?: QuotasDesired[];
}

declare interface ModifyApiKeyInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApiKeyStatusRequest {
  /** API 密钥 ID。 */
  ApiKeyId: string;
  /** 平台类型。取值：maas。 */
  Platform: string;
  /** 状态。取值：enable（启用）、disable（禁用）。 */
  Status: string;
}

declare interface ModifyApiKeyStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEndpointRequest {
  /** 自动调整配额 */
  AutoAdjustQuota?: number;
}

declare interface ModifyEndpointResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGlossaryEntriesRequest {
  /** 术语库 ID。可通过 DescribeGlossaries 接口获取。 */
  GlossaryId: string;
  /** 术语条目列表。单次最多 200 个。 */
  Entries: ModifyGlossaryEntryInput[];
}

declare interface ModifyGlossaryEntriesResponse {
  /** 修改后的术语条目列表。 */
  Entries?: GlossaryEntryItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTokenPlanApiKeyRequest {
  /** API Key ID。 */
  ApiKeyId: string;
  /** 可用模型列表。不传则不修改。如果套餐类型为企业版专业套餐：1）传入“all“ ：使用套餐支持的所有模型2）传入 Model ID：指定具体模型。“all“和具体的 Model ID 不能同时传入。如果套餐类型为企业版轻享套餐，不允许传该参数。 */
  AllowedModels?: string[];
  /** 独占额度，不传则不修改。单位说明：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  ExclusiveQuota?: number;
  /** 总额度上限。-1 表示不限，必须为 -1 或 >= API Key 当前的 ExclusiveQuota（独占额度），不传则不修改。单位说明如下：套餐类型为专业套餐，单位取值为积分；套餐类型为轻享套餐，单位取值为 token。 */
  TotalQuota?: number;
  /** 是否启用该 API Key。取值：enable（启用）、disable（停用），不传则不修改。 */
  UseStatus?: string;
  /** TPM（Tokens Per Minute）限制。不传则不修改。必须 >= 0 且 <= 套餐 TPM。 */
  TPM?: number;
  /** IP 白名单列表。不传则不修改；传空数组表示清空（不限制 IP）；传非空数组表示覆盖。支持 IPv4 单地址（如 1.2.3.4）和 IPv4 CIDR（如 10.0.0.0/24）格式，最多 50 个条目，不允许重复；不支持 IPv6 与 IP 范围。 */
  IpWhitelist?: string[];
}

declare interface ModifyTokenPlanApiKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTokenPlanApiKeySecretRequest {
  /** API Key ID。可通过DescribeTokenPlanApiKeyList接口获取。 */
  ApiKeyId: string;
}

declare interface ModifyTokenPlanApiKeySecretResponse {
  /** API Key ID。 */
  ApiKeyId?: string;
  /** 重置后的密钥版本号。 */
  KeyVersion?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RenewTokenPlanTeamOrderRequest {
  /** 套餐 ID。可通过 DescribeTokenPlanList 接口获取。 */
  TeamId: string;
  /** 续费时长。单位：月。必须大于 0。 */
  TimeSpan: number;
}

declare interface RenewTokenPlanTeamOrderResponse {
  /** 腾讯云订单 ID。用于关联一次续费操作下的所有子订单。 */
  BigOrderId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpgradeTokenPlanTeamOrderRequest {
  /** 套餐 ID。可通过 DescribeTokenPlanList 接口获取。 */
  TeamId: string;
  /** 升配后的新规格额度。套餐类型为 enterprise 时表示积分额度，套餐类型为 enterprise-auto 时表示 Token 数。必须大于当前额度。 */
  NewCreditOrToken: number;
}

declare interface UpgradeTokenPlanTeamOrderResponse {
  /** 腾讯云订单 ID。用于关联一次升配操作下的所有子订单。 */
  BigOrderId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Tokenhub TokenHub} */
declare interface Tokenhub {
  (): Versions;
  /** 创建 API 密钥 {@link CreateApiKeyRequest} {@link CreateApiKeyResponse} */
  CreateApiKey(data: CreateApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApiKeyResponse>;
  /** 创建推理服务 {@link CreateEndpointRequest} {@link CreateEndpointResponse} */
  CreateEndpoint(data: CreateEndpointRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEndpointResponse>;
  /** 创建术语库 {@link CreateGlossaryRequest} {@link CreateGlossaryResponse} */
  CreateGlossary(data: CreateGlossaryRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGlossaryResponse>;
  /** 批量创建术语条目 {@link CreateGlossaryEntriesRequest} {@link CreateGlossaryEntriesResponse} */
  CreateGlossaryEntries(data: CreateGlossaryEntriesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateGlossaryEntriesResponse>;
  /** 创建调用明细异步导出任务 {@link CreateLogUsageDetailExportRequest} {@link CreateLogUsageDetailExportResponse} */
  CreateLogUsageDetailExport(data: CreateLogUsageDetailExportRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLogUsageDetailExportResponse>;
  /** 批量创建 Token Plan 套餐的 API Key {@link CreateTokenPlanApiKeysRequest} {@link CreateTokenPlanApiKeysResponse} */
  CreateTokenPlanApiKeys(data: CreateTokenPlanApiKeysRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTokenPlanApiKeysResponse>;
  /** 创建或重新开通 Token Plan 套餐 {@link CreateTokenPlanTeamOrderAndBuyRequest} {@link CreateTokenPlanTeamOrderAndBuyResponse} */
  CreateTokenPlanTeamOrderAndBuy(data: CreateTokenPlanTeamOrderAndBuyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTokenPlanTeamOrderAndBuyResponse>;
  /** 删除 API 密钥 {@link DeleteApiKeyRequest} {@link DeleteApiKeyResponse} */
  DeleteApiKey(data: DeleteApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteApiKeyResponse>;
  /** 删除推理服务 {@link DeleteEndpointRequest} {@link DeleteEndpointResponse} */
  DeleteEndpoint(data?: DeleteEndpointRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEndpointResponse>;
  /** 删除术语库 {@link DeleteGlossaryRequest} {@link DeleteGlossaryResponse} */
  DeleteGlossary(data: DeleteGlossaryRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGlossaryResponse>;
  /** 批量删除术语条目 {@link DeleteGlossaryEntriesRequest} {@link DeleteGlossaryEntriesResponse} */
  DeleteGlossaryEntries(data: DeleteGlossaryEntriesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGlossaryEntriesResponse>;
  /** 删除 Token Plan 套餐的 API Key {@link DeleteTokenPlanApiKeyRequest} {@link DeleteTokenPlanApiKeyResponse} */
  DeleteTokenPlanApiKey(data: DeleteTokenPlanApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTokenPlanApiKeyResponse>;
  /** 查询 API 密钥详情 {@link DescribeApiKeyRequest} {@link DescribeApiKeyResponse} */
  DescribeApiKey(data: DescribeApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiKeyResponse>;
  /** 查询 API 密钥列表 {@link DescribeApiKeyListRequest} {@link DescribeApiKeyListResponse} */
  DescribeApiKeyList(data?: DescribeApiKeyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApiKeyListResponse>;
  /** 查询推理服务详情 {@link DescribeEndpointRequest} {@link DescribeEndpointResponse} */
  DescribeEndpoint(data: DescribeEndpointRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEndpointResponse>;
  /** 查询术语库列表 {@link DescribeGlossariesRequest} {@link DescribeGlossariesResponse} */
  DescribeGlossaries(data?: DescribeGlossariesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGlossariesResponse>;
  /** 查询术语条目列表 {@link DescribeGlossaryEntriesRequest} {@link DescribeGlossaryEntriesResponse} */
  DescribeGlossaryEntries(data: DescribeGlossaryEntriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGlossaryEntriesResponse>;
  /** 查询模型能力列表 {@link DescribeModelCapabilityListRequest} {@link DescribeModelCapabilityListResponse} */
  DescribeModelCapabilityList(data?: DescribeModelCapabilityListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelCapabilityListResponse>;
  /** 查询模型接入点列表 {@link DescribeModelEndpointListRequest} {@link DescribeModelEndpointListResponse} */
  DescribeModelEndpointList(data?: DescribeModelEndpointListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelEndpointListResponse>;
  /** 查询模型列表 {@link DescribeModelListRequest} {@link DescribeModelListResponse} */
  DescribeModelList(data?: DescribeModelListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelListResponse>;
  /** 查询模型配额 {@link DescribeModelQuotaRequest} {@link DescribeModelQuotaResponse} */
  DescribeModelQuota(data: DescribeModelQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelQuotaResponse>;
  /** 查询 Token Plan 套餐详情 {@link DescribeTokenPlanRequest} {@link DescribeTokenPlanResponse} */
  DescribeTokenPlan(data: DescribeTokenPlanRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanResponse>;
  /** 查询 Token Plan 套餐的 API Key 详情 {@link DescribeTokenPlanApiKeyRequest} {@link DescribeTokenPlanApiKeyResponse} */
  DescribeTokenPlanApiKey(data: DescribeTokenPlanApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanApiKeyResponse>;
  /** 查询 Token Plan 套餐的 API Key 列表 {@link DescribeTokenPlanApiKeyListRequest} {@link DescribeTokenPlanApiKeyListResponse} */
  DescribeTokenPlanApiKeyList(data: DescribeTokenPlanApiKeyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanApiKeyListResponse>;
  /** 查询 Token Plan 套餐的 API Key 密钥（明文） {@link DescribeTokenPlanApiKeySecretRequest} {@link DescribeTokenPlanApiKeySecretResponse} */
  DescribeTokenPlanApiKeySecret(data: DescribeTokenPlanApiKeySecretRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanApiKeySecretResponse>;
  /** 查询 TokenPlan 企业版 API Key 调用明细 {@link DescribeTokenPlanApiKeyUsageDetailRequest} {@link DescribeTokenPlanApiKeyUsageDetailResponse} */
  DescribeTokenPlanApiKeyUsageDetail(data: DescribeTokenPlanApiKeyUsageDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanApiKeyUsageDetailResponse>;
  /** 查询 Token Plan 套餐列表 {@link DescribeTokenPlanListRequest} {@link DescribeTokenPlanListResponse} */
  DescribeTokenPlanList(data?: DescribeTokenPlanListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanListResponse>;
  /** 查询 TokenPlan 个人版套餐详情 {@link DescribeTokenPlanPersonalPackageRequest} {@link DescribeTokenPlanPersonalPackageResponse} */
  DescribeTokenPlanPersonalPackage(data: DescribeTokenPlanPersonalPackageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTokenPlanPersonalPackageResponse>;
  /** 查询用量排行列表 {@link DescribeUsageRankListRequest} {@link DescribeUsageRankListResponse} */
  DescribeUsageRankList(data: DescribeUsageRankListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUsageRankListResponse>;
  /** 更新 API 密钥绑定 {@link ModifyApiKeyBindingsRequest} {@link ModifyApiKeyBindingsResponse} */
  ModifyApiKeyBindings(data: ModifyApiKeyBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiKeyBindingsResponse>;
  /** 更新 API 密钥信息 {@link ModifyApiKeyInfoRequest} {@link ModifyApiKeyInfoResponse} */
  ModifyApiKeyInfo(data: ModifyApiKeyInfoRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiKeyInfoResponse>;
  /** 更新 API 密钥状态 {@link ModifyApiKeyStatusRequest} {@link ModifyApiKeyStatusResponse} */
  ModifyApiKeyStatus(data: ModifyApiKeyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApiKeyStatusResponse>;
  /** 修改推理服务 {@link ModifyEndpointRequest} {@link ModifyEndpointResponse} */
  ModifyEndpoint(data?: ModifyEndpointRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEndpointResponse>;
  /** 批量修改术语条目 {@link ModifyGlossaryEntriesRequest} {@link ModifyGlossaryEntriesResponse} */
  ModifyGlossaryEntries(data: ModifyGlossaryEntriesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGlossaryEntriesResponse>;
  /** 修改 Token Plan 套餐的 API Key 配置 {@link ModifyTokenPlanApiKeyRequest} {@link ModifyTokenPlanApiKeyResponse} */
  ModifyTokenPlanApiKey(data: ModifyTokenPlanApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTokenPlanApiKeyResponse>;
  /** 重置 Token Plan 套餐的 API Key 密钥 {@link ModifyTokenPlanApiKeySecretRequest} {@link ModifyTokenPlanApiKeySecretResponse} */
  ModifyTokenPlanApiKeySecret(data: ModifyTokenPlanApiKeySecretRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTokenPlanApiKeySecretResponse>;
  /** 续费 Token Plan 套餐 {@link RenewTokenPlanTeamOrderRequest} {@link RenewTokenPlanTeamOrderResponse} */
  RenewTokenPlanTeamOrder(data: RenewTokenPlanTeamOrderRequest, config?: AxiosRequestConfig): AxiosPromise<RenewTokenPlanTeamOrderResponse>;
  /** 升配 Token Plan 套餐 {@link UpgradeTokenPlanTeamOrderRequest} {@link UpgradeTokenPlanTeamOrderResponse} */
  UpgradeTokenPlanTeamOrder(data: UpgradeTokenPlanTeamOrderRequest, config?: AxiosRequestConfig): AxiosPromise<UpgradeTokenPlanTeamOrderResponse>;
}

export declare type Versions = ["2026-03-22"];

export default Tokenhub;
