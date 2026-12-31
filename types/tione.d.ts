/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 访问规则 */
declare interface AccessRule {
  /** 模块 */
  Module?: string;
  /** 功能权限点 */
  ActionType?: string[];
  /** 数据权限点 */
  DataActionType?: string[];
  /** 功能权限点名称 */
  ActionTypeName?: string[];
}

/** 调试推理结果 */
declare interface AdjustmentInferenceResult {
  /** 推理状态 */
  Status?: string;
  /** 推理错误信息 */
  Error?: string;
  /** 待评测模型的回答，JSON字符串列表 */
  Responses?: string[];
}

/** 调试打分结果 */
declare interface AdjustmentJudgeResult {
  /** 当前数据集某一条数据打分状态 */
  Status?: string;
  /** 打分各节点详情 */
  PipelineDetailedResults?: PipelineDetailedResults;
  /** 打分失败的具体原因 */
  Error?: string;
}

/** 聚合后的公共算法版本 */
declare interface AggregatePublicAlgoVersion {
  /** 用于聚合的系列名字 */
  GroupName?: string | null;
  /** 算法公共版本列表 */
  PublicAlgoVersions?: PublicAlgoVersion[] | null;
}

/** 聚合指标内容 */
declare interface AggregatedMetric {
  /** 聚合指标名称 */
  Name?: string;
  /** 聚合方式 */
  Method?: string;
  /** 聚合指标所包含的评测指标 */
  DetailedMetrics?: DetailedMetric[];
}

/** 聚合指标配置 */
declare interface AggregatedMetricConfig {
  /** 聚合指标配置Id */
  AggregatedMetricConfigId?: string;
  /** 聚合指标配置名称 */
  Name?: string;
  /** 聚合指标 */
  AggregatedMetrics?: AggregatedMetric[];
}

/** 描述标注任务详细信息 */
declare interface AnnotationTaskInfo {
  /** 标注任务id */
  TaskId?: string;
  /** 标注任务名称 */
  TaskName?: string;
  /** 数据集id */
  DatasetId?: string;
  /** 数据集名称 */
  DatasetName?: string;
  /** 标注场景名称 */
  SceneName?: string;
  /** 标注任务的label信息数组 */
  LabelValueList?: LabelValue[];
  /** tag详情数组 */
  CamTagList?: CamTag[];
  /** 任务状态 */
  Status?: number;
  /** 创建任务失败原因说明 */
  AbnormalMsg?: string;
  /** 标注任务是否正在提交 */
  IsSubmitting?: boolean;
  /** 任务详情描述 */
  TaskNote?: string;
  /** 数据集版本 */
  DataSetVersion?: string;
  /** 已经标注的图片数量 */
  NumAnnotated?: number;
  /** 标注的总图片数量 */
  NumTotal?: number;
  /** 创建任务的时间戳 */
  CreateTime?: number;
  /** Ocr Tool Type */
  OcrToolType?: number;
  /** Ocr Text Attribute Annotate Enable */
  OcrTextAttributeAnnotateEnable?: boolean;
  /** 导出格式 */
  ExportFormat?: string;
  /** 提交错误说明 */
  SubmittingErrorMsg?: string;
  /** ocr任务类型：1-识别。2-智能结构化 */
  OcrAnnotationContentType?: number | null;
  /** OCR任务：是否启用辅助标注 */
  EnableAuxiliaryAnnotation?: boolean | null;
  /** 数据集创建者UIN */
  DatasetCreator?: string | null;
  /** 任务创建者UIN */
  Creator?: string | null;
  /** 数据集创建者名称 */
  DatasetCreatorName?: string;
  /** 任务创建者名称 */
  CreatorName?: string;
  /** 标注任务状态枚举枚举值：CREATING： 创建中CREATE_SUCCESS： 创建成功，可标注CREATE_FAILED： 创建失败SUBMITTING： 提交中SUBMIT_SUCCESS： 提交成功，需重启才可标注SUBMIT_FAILED： 提交失败ABNORMAL： 数据版本异常，需删除重建（大模型场景） */
  TaskStatus?: string;
}

/** 镜像属性 */
declare interface Attribute {
  /** 为‘List’时属性值取Values 否则取Value */
  Type?: string | null;
  /** 属性key */
  Key?: string | null;
  /** 属性值 */
  Value?: string | null;
  /** 属性值列表 */
  Values?: string[] | null;
}

/** 在线服务的 AuthToken 数据 */
declare interface AuthToken {
  /** AuthToken 基础信息 */
  Base?: AuthTokenBase;
  /** AuthToken 限流数组 */
  Limits?: AuthTokenLimit[];
}

/** AuthToken 的基础信息 */
declare interface AuthTokenBase {
  /** token 值 */
  Value?: string;
  /** token 别名 */
  Name?: string;
  /** token 描述 */
  Description?: string;
  /** token 创建时间 */
  CreateTime?: string;
  /** token状态 */
  Status?: string;
  /** token的唯一id，与value一一对应，重置后id也会一并变化 */
  Id?: string;
}

/** AuthToken 限流信息 */
declare interface AuthTokenLimit {
  /** 限频策略：PerMinute 每分钟限频；PerDay 每日限频 */
  Strategy?: string;
  /** 上限值 */
  Max?: number;
}

/** 评测第三方服务鉴权HTTP Header信息 */
declare interface AuthorizationHTTPHeader {
  /** 鉴权HTTP Header名称 */
  Key?: string;
  /** 鉴权HTTP Header值 */
  Value?: string;
}

/** 评测基线标准 */
declare interface Baseline {
  /** 基线标准ID，编辑时需要填写 */
  BaselineId?: string;
  /** 类别/来源：SUPPLIER(供应商)、OTHERS(其他) */
  Source?: string;
  /** 基线标准名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头 */
  Name?: string;
  /** 类型：CAPABILITY(功能)、EFFICIENCY(性能)、QUALITY(效果) */
  Category?: string;
  /** 创建者信息 */
  Creator?: UserBriefInfo;
  /** 负责人列表 */
  AdministratorList?: UserBriefInfo[];
  /** 备注，最大长度512 */
  Description?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 模型名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头 */
  ModelName?: string;
  /** 供应商名称，当Source为SUPPLIER时不为空，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头 */
  SupplierName?: string;
  /** 评测任务ID */
  TaskId?: string;
  /** 评测集基线指标的列表 */
  EvaluationSetBaselineList?: EvaluationSetBaseline[];
  /** 创建时间 */
  CreateTime?: string;
  /** 模型版本；历史数据允许为空 */
  Version?: string;
  /** 模型卡型；历史数据允许为空 */
  GPUType?: string;
  /** 配置管理中的模型 ID；与 SupplierId 同时非空表示 MANAGED，手工录入或历史数据允许为空 */
  EvaluationModelInfoId?: string;
  /** 配置管理中的供应商 ID；与 EvaluationModelInfoId 同时非空表示 MANAGED MANAGED 时后端使用配置覆盖 SupplierName、ModelName、Version 和 GPUType */
  SupplierId?: string;
}

/** 基线对比概览中的基线摘要 */
declare interface BaselineComparisonBrief {
  /** 基线ID */
  BaselineId?: string;
  /** 基线名称 */
  Name?: string;
  /** 基线类别，只会是 QUALITY 或 EFFICIENCY；CAPABILITY 基线不参与对比 */
  Category?: string;
  /** 基线更新时间 */
  UpdateTime?: string;
}

/** 基线对比中的评测项选项，含是否为已选基线的共同评测项及其指标选项 */
declare interface BaselineComparisonEvaluationSetOption {
  /** 效果基线的键为 Category + EvaluationSetId，性能基线额外包含 ConfigName */
  Key?: ComparisonEvaluationSetKey;
  /** 是否为共同评测集；交集按评测类型分别计算 QUALITY 评测集在全部已选 QUALITY 基线中都存在即为共同，EFFICIENCY 同理 不做跨类型交集：已选基线可以同时含效果和性能基线，跨类型求交必然为空 */
  IsCommon?: boolean;
  /** 每个评测类型默认选中该类型下第一个共同评测集 该类型没有共同评测集时不设默认项，由前端手工选择非共同项查看已有数据 */
  DefaultSelected?: boolean;
  /** 该评测项下的可选指标，按指标名升序 */
  MetricOptions?: BaselineComparisonMetricOption[] | null;
}

/** 基线对比中某个评测项下的可选指标 */
declare interface BaselineComparisonMetricOption {
  /** 指标名称 */
  Name?: string;
  /** 指标单位，基线对比中恒为空：基线只保存指标名、值和上下偏差 性能指标的单位按既有约定包含在指标名中，例如 "TTFT(s)"，前端从指标名读取 */
  Unit?: string;
  /** 恒为 true：可用指标即默认选中的指标，与所在评测集是否被默认选中无关 这样用户手工切到非共同评测集时前端仍有默认指标可用 */
  DefaultSelected?: boolean;
}

/** 基线对比概览中按模型身份聚合的基线列表 */
declare interface BaselineComparisonModelSummary {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 该模型身份下的可对比基线，按更新时间降序、基线ID升序 */
  Baselines?: BaselineComparisonBrief[] | null;
}

/** 基线指标 */
declare interface BaselineMetric {
  /** 基线指标名，仅支持中英文、数字、下划线、短横，只能以中英文、数字开头，最大长度256 */
  Name?: string;
  /** 指标值 */
  Value?: number;
  /** 上偏差 */
  UpperDeviation?: number;
  /** 下偏差 */
  LowerDeviation?: number;
}

/** 内置的评测数据集 */
declare interface BuiltInEvaluationDataset {
  /** 内置评测集 ID */
  Id?: string;
  /** 内置评测集名称 */
  Name?: string;
  /** 内置评测集简介 */
  Description?: string;
  /** 内置评测集样例 */
  Samples?: BuiltInEvaluationDatasetItem[];
  /** 评测指标简介 */
  MetricIntros?: MetricIntro[];
}

/** 内置评测集数据 */
declare interface BuiltInEvaluationDatasetItem {
  /** 内置数据集原始题目文本 */
  Content?: string;
  /** 标准答案 */
  GT?: string;
}

/** CBS存储配置 */
declare interface CBSConfig {
  /** 存储大小 */
  VolumeSizeInGB: number | null;
}

/** CBS 盘信息 */
declare interface CBSDisk {
  /** CBS 大小 */
  VolumeSizeInGB?: number;
  /** CBS 类型 */
  DiskType?: string;
}

/** CFS存储的配置 */
declare interface CFSConfig {
  /** cfs的实例的ID */
  Id: string;
  /** 存储的路径 */
  Path: string;
  /** cfs的挂载类型，可选值为：STORAGE、SOURCE 分别表示存储拓展模式和数据源模式，默认为 STORAGE */
  MountType?: string | null;
  /** 协议 1: NFS, 2: TURBO */
  Protocol?: string | null;
  /** 是否平台预置存储 */
  IsPresetStorage?: boolean;
}

/** 配置CFSTurbo参数 */
declare interface CFSTurbo {
  /** CFSTurbo实例id */
  Id?: string | null;
  /** CFSTurbo路径 */
  Path?: string | null;
}

/** CVM实例信息与TI配置项信息 */
declare interface CVMInstanceWithSpec {
  /** CVM实例ID */
  Id?: string | null;
  /** CVM实例名称 */
  Name?: string | null;
  /** 配置项 */
  Spec?: Spec | null;
  /** 刊例价 */
  Price?: number | null;
  /** 无法纳管原因 */
  RejectedReasons?: string[] | null;
  /** 相关安全组ID */
  SecurityGroupIds?: string[] | null;
  /** VPC相关信息 */
  VirtualPrivateCloud?: VPCInfo | null;
  /** 系统盘信息 */
  SystemDisk?: SystemDisk | null;
  /** 数据盘信息 */
  DataDisks?: DataDisk[] | null;
  /** 节点的标签信息 */
  TagSet?: Tag[];
  /** 本地盘信息 */
  LocalDiskTypeList?: LocalDiskType[];
  /** 队列ID */
  Quota?: number;
}

/** cam详细信息 */
declare interface CamTag {
  /** tag键值 */
  Key: string;
  /** tag值 */
  Value: string;
}

/** 模型性能评测容量探测模式配置 */
declare interface CapacityProbingConfig {
  /** 测试方式，取值为 `BY_DURATION`（按时间）或 `BY_REQUEST_COUNT`（按请求数量） */
  TestMethod?: string;
  /** 起始并发数 */
  StartConcurrency?: number;
  /** 递增步长 */
  ConcurrencyIncrement?: number;
  /** 梯度时长（秒），每个梯度持续的时间 */
  StepDurationInSeconds?: number;
  /** 输入长度（Token 数） */
  InputTokenNumber?: number;
  /** 输出长度（Token 数） */
  OutputTokenNumber?: number;
  /** 预热配置 */
  WarmupConfig?: WarmupConfig;
  /** 终止条件 */
  StoppingCondition?: EvaluationStoppingCondition;
  /** 发送策略，`WAITING` 表示等待 worker 收到响应，`CONTINUOUS` 表示不等待持续发送 */
  SendingStrategy?: string;
  /** 目标 TPM，单位为万 TPM，例如 20 表示 200000 TPM */
  TargetTPM?: number;
  /** TPM 探测比例，例如 [0.5, 0.75, 1, 1.2] 表示探测达到 50%、75%、100%、120% 目标 TPM 时的性能表现 */
  TPMProbeRatios?: number[];
  /** 达到目标 TPM 后的持续压测时长（秒） */
  TargetTPMInSeconds?: number;
}

/** 对话结果 */
declare interface Choice {
  /** 对话结果 */
  Message?: Message;
  /** 结束理由: stop, length, content_filter, null */
  FinishReason?: string;
  /** 序号 */
  Index?: number;
}

/** 镜像 CLS AnonymousInfo（日志主题免鉴权配置） */
declare interface ClsAnonymousInfo {
  /** 操作列表，支持 trackLog 和 realtimeProducer */
  Operations?: string[] | null;
  /** 条件列表 */
  Conditions?: ClsConditionInfo[] | null;
}

/** 镜像 CLS Column（统计分析结果列属性） */
declare interface ClsColumn {
  /** 列的名字 */
  Name?: string;
  /** 列的属性 */
  Type?: string;
}

/** 镜像 CLS ConditionInfo（免鉴权条件） */
declare interface ClsConditionInfo {
  /** 条件属性，目前只支持 VpcID */
  Attributes?: string;
  /** 条件规则，1:等于，2:不等于 */
  Rule?: number;
  /** 对应条件属性的值 */
  ConditionValue?: string;
}

/** 镜像 CLS Filter */
declare interface ClsFilter {
  /** 需要过滤的字段 */
  Key?: string;
  /** 需要过滤的值 */
  Values?: string[] | null;
}

/** 镜像 CLS HighLightItem（高亮） */
declare interface ClsHighLightItem {
  /** 高亮的日志字段名称 */
  Key?: string;
  /** 高亮的关键词 */
  Values?: string[] | null;
}

/** 镜像 CLS HistogramInfo */
declare interface ClsHistogramInfo {
  /** 统计周期内的日志条数 */
  Count?: number;
  /** 按 period 取整后的 unix timestamp，单位毫秒 */
  BTime?: number;
}

/** 镜像 CLS LogInfo（一条原始日志） */
declare interface ClsLogInfo {
  /** 日志时间，单位 ms */
  Time?: number;
  /** 日志主题 ID */
  TopicId?: string;
  /** 日志主题名称 */
  TopicName?: string;
  /** 日志来源 IP */
  Source?: string;
  /** 日志文件名称 */
  FileName?: string;
  /** 日志上报请求包的 ID */
  PkgId?: string;
  /** 请求包内日志的 ID */
  PkgLogId?: string;
  /** 符合检索条件的关键词，用于高亮 */
  HighLights?: ClsHighLightItem[] | null;
  /** 日志内容的 Json 序列化字符串 */
  LogJson?: string;
  /** 日志来源主机名称 */
  HostName?: string;
  /** 原始日志（仅在日志创建索引异常时有值） */
  RawLog?: string;
  /** 日志创建索引异常原因（仅在日志创建索引异常时有值） */
  IndexStatus?: string;
}

/** 镜像 CLS LogItem（分析结果 KV） */
declare interface ClsLogItem {
  /** 日志 Key */
  Key?: string;
  /** 日志 Value */
  Value?: string;
}

/** 镜像 CLS LogItems */
declare interface ClsLogItems {
  /** 分析结果返回的 KV 数据对 */
  Data?: ClsLogItem[] | null;
}

/** 镜像 CLS LogsetInfo（日志集） */
declare interface ClsLogsetInfo {
  /** 日志集 ID */
  LogsetId?: string;
  /** 日志集名称 */
  LogsetName?: string;
  /** 创建时间，格式 YYYY-MM-DD HH:MM:SS */
  CreateTime?: string;
  /** 非空则表示创建该日志集的服务方 Uin */
  AssumerUin?: number;
  /** 云产品标识 */
  AssumerName?: string;
  /** 日志集绑定的标签 */
  Tags?: ClsTag[] | null;
  /** 日志集下日志主题的数目 */
  TopicCount?: number;
  /** 非空则表示创建该日志集的服务方角色 */
  RoleName?: string;
  /** 日志集下指标主题的数目 */
  MetricTopicCount?: number;
}

/** 镜像 CLS MultiTopicSearchInformation */
declare interface ClsMultiTopicSearchInformation {
  /** 要检索分析的日志主题 ID */
  TopicId?: string;
  /** 透传上次接口返回的 Context 值 */
  Context?: string;
}

/** 镜像 CLS SearchLogErrors */
declare interface ClsSearchLogErrors {
  /** 日志主题 ID */
  TopicId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 错误码 */
  ErrorCodeStr?: string;
}

/** 镜像 CLS SearchLogInfos */
declare interface ClsSearchLogInfos {
  /** 日志主题 ID */
  TopicId?: string;
  /** 日志存储生命周期 */
  Period?: number;
  /** 透传本次接口返回的 Context 值 */
  Context?: string;
}

/** 镜像 CLS SearchLogTopics（多日志主题检索信息） */
declare interface ClsSearchLogTopics {
  /** 多日志主题检索对应的错误信息 */
  Errors?: ClsSearchLogErrors[] | null;
  /** 多日志主题检索各日志主题信息 */
  Infos?: ClsSearchLogInfos[] | null;
}

/** 镜像 CLS Tag */
declare interface ClsTag {
  /** 标签键 */
  Key?: string;
  /** 标签值 */
  Value?: string;
}

/** 镜像 CLS TopicExtendInfo（日志主题扩展信息） */
declare interface ClsTopicExtendInfo {
  /** 日志主题免鉴权配置信息 */
  AnonymousAccess?: ClsAnonymousInfo;
}

/** 镜像 CLS TopicInfo（日志/指标主题） */
declare interface ClsTopicInfo {
  /** 日志集 ID */
  LogsetId?: string;
  /** 主题 ID */
  TopicId?: string;
  /** 主题名称 */
  TopicName?: string;
  /** 主题分区个数 */
  PartitionCount?: number;
  /** 主题是否开启索引 */
  Index?: boolean;
  /** 非空则表示创建该日志主题的服务方 Uin */
  AssumerUin?: number;
  /** 云产品标识 */
  AssumerName?: string;
  /** 创建时间，格式 yyyy-MM-dd HH:mm:ss */
  CreateTime?: string;
  /** 主题是否开启采集 */
  Status?: boolean;
  /** 主题绑定的标签信息 */
  Tags?: ClsTag[] | null;
  /** 非空则表示创建该日志主题的服务方使用的角色 */
  RoleName?: string;
  /** 该主题是否开启自动分裂 */
  AutoSplit?: boolean;
  /** 开启自动分裂时允许的最大分区数 */
  MaxSplitPartitions?: number;
  /** 主题的存储类型，hot/cold */
  StorageType?: string;
  /** 生命周期，单位天 */
  Period?: number;
  /** 云产品二级标识 */
  SubAssumerName?: string;
  /** 主题描述 */
  Describes?: string;
  /** 日志沉降标准存储生命周期，0 为未开启 */
  HotPeriod?: number;
  /** kms-cls 服务秘钥 id */
  KeyId?: string;
  /** 主题类型，0:日志主题，1:指标主题 */
  BizType?: number;
  /** 免鉴权开关 */
  IsWebTracking?: boolean;
  /** 日志主题扩展信息 */
  Extends?: ClsTopicExtendInfo;
  /** 异步迁移任务 ID */
  TopicAsyncTaskID?: string;
  /** 异步迁移状态 */
  MigrationStatus?: number;
  /** 异步迁移完成后预计生效日期 */
  EffectiveDate?: string;
  /** 是否开启记录公网来源 ip 和服务端接收时间 */
  IsSourceFrom?: boolean;
  /** 当前计费模式 */
  BillingMode?: number;
  /** 异步任务成功后的新计费模式 */
  NewBillingMode?: number;
}

/** 集群机房信息 */
declare interface ClusterRoomInfo {
  /** 集群id */
  ClusterId?: string;
  /** 机房id */
  RoomId?: string;
  /** 队列id */
  QueueId?: string;
  /** 供给说明 */
  Supplier?: string;
}

/** 代码仓库配置 */
declare interface CodeRepoConfig {
  /** 代码仓库Id */
  Id: string;
  /** 代码仓下载目标地址 */
  TargetPath: string;
}

/** 指定某个分组使用哪个执行记录作为当前对比对象 */
declare interface ComparisonCurrentTaskSelection {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测 */
  Category?: string;
  /** 评测模板ID，与模型身份、评测类别共同定位一个对比分组 */
  EvaluationTemplateId?: string;
  /** 该分组使用的执行记录ID；必须落在该分组的候选执行记录里，否则报参数错误 */
  TaskId?: string;
  /** 必须使用 Context 为当前 TaskId 返回的值，从 0 开始 */
  ModelIndex?: number;
}

/** 对比中定位评测项的键；效果评测为类别加评测项ID，性能评测额外包含压测配置名称 */
declare interface ComparisonEvaluationSetKey {
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测 */
  Category?: string;
  /** 评测项ID */
  EvaluationSetId?: string;
  /** 评测项名称，仅用于展示 同一评测项在不同历史基线中保存了不同名称时，取更新时间最新的基线中的名称 */
  EvaluationSetName?: string;
  /** 压测配置名称，用于区分同一评测集下的不同压测配置 性能评测填写；效果评测恒为空。历史数据没有配置名称时为空，按空配置参与比较 */
  ConfigName?: string;
}

/** 任务报告对比的评测项选项，含是否为共同评测项及其指标选项 */
declare interface ComparisonEvaluationSetOption {
  /** 效果评测的键为 Category 加评测项ID，性能评测额外包含压测配置名称 */
  Key?: ComparisonEvaluationSetKey;
  /** 该评测项下的可选指标 */
  MetricOptions?: ComparisonMetricOption[] | null;
  /** 是否为共同评测集：该评测类型下全部已选模型的 CurrentTask 都存在这个评测集键 交集按评测类型分别计算，不跨类型求交，否则混选效果和性能基线时必然为空 */
  IsCommon?: boolean;
  /** 每个评测类型默认选中该类型下第一个共同评测集 该类型没有共同评测集时不设默认项，由前端手工选择非共同项查看已有数据 */
  DefaultSelected?: boolean;
}

/** 单个评测项下的对比指标结果 */
declare interface ComparisonEvaluationSetResult {
  /** 该组指标所属的评测项 */
  EvaluationSet?: ComparisonEvaluationSetKey;
  /** 该评测项下的指标取值 */
  Metrics?: ComparisonMetricResult[] | null;
}

/** 查询对比结果时指定的评测项及其指标名称 */
declare interface ComparisonEvaluationSetSelection {
  /** 评测项键；其中 Category 必须与执行记录的评测类别一致，否则报参数错误 */
  EvaluationSet?: ComparisonEvaluationSetKey;
  /** 该评测项下要查询的指标名称；只返回请求指标与该评测项候选指标的交集 */
  MetricNames?: string[] | null;
}

/** 任务报告对比中某个评测项下的可选指标 */
declare interface ComparisonMetricOption {
  /** 指标名称 */
  Name?: string;
  /** 指标单位；效果指标取落库结果里的单位，性能指标按既有约定含在指标名中，此时为空 */
  Unit?: string;
}

/** 基线对比的扁平指标点，一条记录表示某基线在某评测项某指标上的取值 */
declare interface ComparisonMetricPoint {
  /** 该指标点来自哪条基线 */
  BaselineId?: string;
  /** 该基线的模型身份 */
  Model?: ComparisonModelIdentity;
  /** 该指标点所属的评测项 */
  EvaluationSet?: ComparisonEvaluationSetKey;
  /** 指标名称 */
  MetricName?: string;
  /** 指标值；IsInvalid 为 true 时是零值，不能当作真实值 0 */
  Value?: number;
  /** 指标单位，基线对比中恒为空，单位按既有约定包含在 MetricName 中 */
  Unit?: string;
  /** 值是否缺失 true: 该基线在这个评测集下没有这个指标，Value 为零值，不能当作真实值 0 false: Value 是基线中保存的真实值 */
  IsInvalid?: boolean;
}

/** 单个指标的对比取值；缺失时 IsInvalid 为 true 且取值为零值 */
declare interface ComparisonMetricResult {
  /** 指标名称 */
  MetricName?: string;
  /** 指标值；IsInvalid 为 true 时是零值，不能当作真实值 0 */
  Value?: number;
  /** 指标单位；性能指标按既有约定含在指标名中，此时为空 */
  Unit?: string;
  /** 值是否缺失 true: 请求的指标在结果中不存在，或性能结果文件缺失，Value 为零值 false: Value 是结果中的真实值 */
  IsInvalid?: boolean;
}

/** 模型对比中的模型身份；供应商、模型名称、版本、卡型四个字段按原值共同确定一个模型 */
declare interface ComparisonModelIdentity {
  /** 供应商名称，取基线中保存的快照，不读取配置管理中的模型当前值 */
  SupplierName?: string;
  /** 模型名称 */
  ModelName?: string;
  /** 模型版本，历史基线为空时按空值参与匹配，不与非空值合并 */
  Version?: string;
  /** 模型卡型，历史基线为空时按空值参与匹配，不与非空值合并 */
  GPUType?: string;
}

/** 显式模板模式下某个模型身份选中的评测模板 */
declare interface ComparisonModelTemplateSelection {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 显式选择；空列表表示该模型明确不选择任何模板 */
  EvaluationTemplateIds?: string[] | null;
}

/** 初始化模式下返回的模型身份及其关联的全部评测模板 */
declare interface ComparisonModelTemplates {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 该模型身份关联的全部评测模板 */
  Templates?: ComparisonTemplateBrief[] | null;
}

/** 按模型身份、评测类别和评测模板划分的对比分组，含当前执行记录与全部候选执行记录 */
declare interface ComparisonTaskGroup {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测 */
  Category?: string;
  /** 该分组使用的评测模板 */
  Template?: ComparisonTemplateBrief;
  /** 当前用于对比的执行记录；请求未指定时取该分组排序第一的执行记录 */
  CurrentTask?: ComparisonTaskOption;
  /** 当前分组全部有权限、状态为 COMPLETED 的 execution 元信息 */
  Tasks?: ComparisonTaskOption[] | null;
}

/** 可选执行记录的元信息；同一模型在不同执行记录中的模型下标可以不同 */
declare interface ComparisonTaskOption {
  /** 执行记录ID */
  TaskId?: string;
  /** 该执行记录所属的逻辑任务ID */
  MainTaskId?: string;
  /** 是该 TaskId 中的模型下标，从 0 开始 同一模型在不同 execution 中的下标可以不同，前端必须原样回传，不能跨 execution 复用 与其它接口响应中从 1 开始的 ModelIndex 不是同一口径 */
  ModelIndex?: number;
  /** 该执行记录中这个下标对应的模型身份 */
  Model?: ComparisonModelIdentity;
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测 */
  Category?: string;
  /** 该执行记录使用的评测模板ID */
  EvaluationTemplateId?: string;
  /** 评测模板名称快照，查不到时为空，由前端退回展示模板ID */
  EvaluationTemplateName?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 执行记录结束时间 */
  EndTime?: string;
  /** 逻辑任务内的执行序号，从 1 开始 */
  ExecutionSeq?: number;
}

/** 单个执行记录中单个模型的对比结果 */
declare interface ComparisonTaskResult {
  /** 执行记录ID */
  TaskId?: string;
  /** 该执行记录所属的逻辑任务ID */
  MainTaskId?: string;
  /** 该执行记录中的模型下标，从 0 开始，与请求原样对应 */
  ModelIndex?: number;
  /** 该下标对应的模型身份 */
  Model?: ComparisonModelIdentity;
  /** 按评测项组织的指标结果 */
  EvaluationSetResults?: ComparisonEvaluationSetResult[] | null;
}

/** 查询对比结果时指定的执行记录、模型下标与评测项指标范围 */
declare interface ComparisonTaskSelection {
  /** 执行记录ID */
  TaskId?: string;
  /** 必须原样使用 Context 为当前 TaskId 返回的值，不能由前端计算或跨 execution 复用 从 0 开始，与其它接口响应中从 1 开始的 ModelIndex 不是同一口径 */
  ModelIndex?: number;
  /** 该模型要查询的评测项与指标范围 */
  EvaluationSetSelections?: ComparisonEvaluationSetSelection[] | null;
}

/** 模型对比中的评测模板摘要 */
declare interface ComparisonTemplateBrief {
  /** 评测模板ID */
  EvaluationTemplateId?: string;
  /** 评测模板名称，取任务创建时的名称快照；模板改名或删除后仍按创建时的名称展示 */
  Name?: string;
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测 */
  Category?: string;
}

/** 模型性能评测多并发模式配置 */
declare interface ConcurrencyTestConfig {
  /** 测试方式，取值为 `BY_DURATION`（按时间）或 `BY_REQUEST_COUNT`（按请求数量），默认 `BY_DURATION` */
  TestMethod?: string;
  /** 并发数 */
  Concurrency?: number[];
  /** 上下文上限长度 */
  ContextLength?: number;
  /** 输入长度（Token 数） */
  InputTokenNumber?: number;
  /** 输出长度（Token 数） */
  OutputTokenNumber?: number;
  /** 评测持续时间（秒），TestMethod 为 `BY_DURATION` 时生效 */
  DurationInSeconds?: number;
  /** 请求数（与并发数对应），TestMethod 为 `BY_REQUEST_COUNT` 时生效 */
  RequestNumber?: number[];
  /** 预热配置 */
  WarmupConfig?: WarmupConfig;
  /** 终止条件 */
  StoppingCondition?: EvaluationStoppingCondition;
  /** 发送策略，`WAITING` 表示等待 worker 收到响应，`CONTINUOUS` 表示不等待持续发送 */
  SendingStrategy?: string;
}

/** 容器信息 */
declare interface Container {
  /** 名字 */
  Name: string | null;
  /** id */
  ContainerId: string | null;
  /** 镜像地址 */
  Image: string | null;
  /** 容器状态 */
  Status: ContainerStatus | null;
}

/** 第三方资源组的一条容器网段配置 */
declare interface ContainerCidrConfig {
  /** 名称 */
  Name?: string;
  /** 容器网段列表，1-10 个，IPv4 私有地址段标准 CIDR，掩码 /16-/28 */
  ContainerCidrList?: string[];
  /** 排除 IP 列表，最多 50 条，单个 IP 或 CIDR，需落在本条容器网段内 */
  ExcludeIpList?: string[];
  /** 适用节点范围：ALL（全部节点，含后续新增）/ SPECIFIED（指定节点 IP 范围） */
  NodeScope?: string;
  /** 适用节点 IP 范围，单个 IP 或 CIDR；NodeScope=SPECIFIED 时必填 */
  NodeIpRangeList?: string[];
}

/** 独立容器网络配置 */
declare interface ContainerNetworkConfig {
  /** 是否开启独立容器网络 */
  Enabled?: boolean;
  /** 容器网段，IPv4 私有地址段标准 CIDR；开启时必填 */
  ContainerCidr?: string;
  /** RDMA 网段，IPv4 私有地址段标准 CIDR */
  RdmaCidr?: string;
  /** RDMA 网卡（RDMA 设备名，如 mlx5_0） */
  RdmaDeviceList?: string[];
  /** 新字段：容器网段配置列表，最多 10 条；非空时以此为准，ContainerCidr 仅为兼容旧调用方保留 */
  ContainerCidrConfigList?: ContainerCidrConfig[];
}

/** 容器状态 */
declare interface ContainerStatus {
  /** 重启次数 */
  RestartCount: number | null;
  /** 状态 */
  State: string | null;
  /** 是否就绪 */
  Ready: boolean | null;
  /** 状态原因 */
  Reason: string | null;
  /** 容器的错误信息 */
  Message: string | null;
}

/** cos的路径信息 */
declare interface CosPathInfo {
  /** 存储桶 */
  Bucket: string | null;
  /** 所在地域 */
  Region: string | null;
  /** 路径列表，目前只支持单个 */
  Paths: string[] | null;
  /** COSFS 自定义挂载参数，用于覆盖 cosfs2 默认配置。 */
  MountParams?: string;
  /** COS 高性能桶（Rapid Bucket）所在可用区 */
  Zone?: string;
  /** COS 高性能桶所在私有网络 ID */
  VpcId?: string;
  /** COS 高性能桶所在子网 ID */
  SubnetId?: string;
}

/** 定时扩缩任务 */
declare interface CronScaleJob {
  /** Cron表达式，标识任务的执行时间，精确到分钟级 */
  Schedule: string;
  /** 定时任务名 */
  Name?: string | null;
  /** 目标实例数 */
  TargetReplicas?: number | null;
  /** 目标min */
  MinReplicas?: number | null;
  /** 目标max */
  MaxReplicas?: number | null;
  /** 例外时间，Cron表达式，在对应时间内不执行任务。最多支持3条。 */
  ExcludeDates?: string[] | null;
}

/** 跨账号拉取配置 */
declare interface CrossAccountConfig {
  /** 跨账号拉取时，被拉取日志所属账号的主账号 Uin */
  Uin?: string;
  /** 跨账号拉取时使用的角色名称 */
  RoleName?: string;
  /** 角色 ARN */
  RoleArn?: string;
  /** 外部 ID */
  ExternalId?: string;
}

/** 跨租户弹性网卡下Pod调用信息 */
declare interface CrossTenantENIInfo {
  /** Pod IP */
  PrimaryIP?: string | null;
  /** Pod Port */
  Port?: string | null;
}

/** 数据配置 */
declare interface DataConfig {
  /** 映射路径 */
  MappingPath?: string;
  /** 存储用途，用于标识该数据配置中数据的使用场景。枚举值：BUILTIN_CODE： 内置代码BUILTIN_DATA： 内置数据BUILTIN_MODEL： 内置模型USER_DATA： 用户数据USER_CODE： 用户代码USER_MODEL： 用户模型OUTPUT： 训练输出DEFAULT： 其他 */
  DataSourceUsage?: string | null;
  /** 存储类型，各取值对应的数据结构见下方枚举值说明。枚举值：DATASET： 数据集，填 DataSetSourceCOS： COS 对象存储，填 COSSource；仅 Train 支持COSFS： COS 挂载（COSFS），填 COSSourceCFS： CFS 文件存储，填 CFSSourceCFSTurbo： CFSTurbo 文件存储，填 CFSSource；兼容历史字段 CFSTurboSource；仅 Train 支持GooseFS： GooseFS 实例，填 GooseFSSourceGooseFSx： GooseFSx 实例，填 GooseFSSourceHDFS： HDFS 存储，填 HDFSSource；仅 Train 支持LOCAL_DISK： 本地磁盘，填 LocalDiskSourceHOST_PATH： 宿主机路径，填 HostPathSourcePUBLIC_DATA_SOURCE： 公有云数据源，填 PublicDataSourceCLOUD_PREMIUM： 高性能云硬盘（CBS），填 CBSSource，需指定 VolumeSizeInGB；仅 Notebook 支持CLOUD_SSD： SSD 云硬盘（CBS），填 CBSSource，需指定 VolumeSizeInGB；仅 Notebook 支持FREE： 免费云硬盘（CBS），填 CBSSource；仅 Notebook 支持CFS_TURBO： CFSTurbo 文件存储，填 CFSSource；仅 Notebook 支持BUILTIN_DATASET： 平台内置数据集，填 DataSetSourcePRELOAD_FILE： 预加载文件，填 PreloadFileSource */
  DataSourceType?: string | null;
  /** 来自数据集的数据 */
  DataSetSource?: DataSetConfig | null;
  /** 来自cos的数据 */
  COSSource?: CosPathInfo | null;
  /** 来自CFS的数据 */
  CFSSource?: CFSConfig | null;
  /** 来自HDFS的数据 */
  HDFSSource?: HDFSConfig | null;
  /** 配置GooseFS的数据 */
  GooseFSSource?: GooseFS | null;
  /** 配置TurboFS的数据 */
  CFSTurboSource?: CFSTurbo | null;
  /** 来自本地磁盘的信息 */
  LocalDiskSource?: LocalDisk | null;
  /** CBS配置信息 */
  CBSSource?: CBSConfig | null;
  /** 主机路径信息 */
  HostPathSource?: HostPath;
  /** 公有云数据源 */
  PublicDataSource?: PublicDataSourceFS | null;
  /** 预加载文件 */
  PreloadFileSource?: PreloadFileSource;
  /** goosefsx client id */
  GooseFSxClientClusterId?: string;
  /** 是否是只读存储 */
  ReadOnly?: boolean;
}

/** CVM节点数据盘 */
declare interface DataDisk {
  /** 云硬盘容量 */
  DiskSize?: number | null;
  /** 云硬盘类型 */
  DiskType?: string | null;
  /** 云硬盘ID */
  DiskId?: string | null;
  /** 是否在CVM实例删除时一并删掉 */
  DeleteWithInstance?: boolean | null;
  /** 磁盘快照ID */
  SnapshotId?: string | null;
  /** 是否加密 */
  Encrypt?: boolean | null;
  /** 加密key的ID */
  KmsKeyId?: string | null;
  /** 云硬盘性能，单位：MB/s */
  ThroughputPerformance?: number | null;
  /** 所属的独享集群ID */
  CdcId?: string | null;
  /** 突发性能 */
  BurstPerformance?: boolean | null;
}

/** 数据点 */
declare interface DataPoint {
  /** 指标名字 */
  Name: string;
  /** 值 */
  Value: number;
}

/** 数据集结构体 */
declare interface DataSetConfig {
  /** 数据集ID */
  Id: string;
}

/** 数据源简要信息 */
declare interface DataSourceBrief {
  /** 存储实例ID */
  StorageId?: string;
  /** 存储实例名称 */
  StorageName?: string;
  /** 存储目录 */
  WorkDir?: string;
  /** 数据源读写权限，RW/RO */
  Permission?: string;
}

/** 数据源信息 */
declare interface DataSourceInfo {
  /** 数据源ID */
  Id?: string;
  /** 数据源名称 */
  Name?: string;
  /** 创建者uin */
  Creator?: string;
  /** 创建者名称 */
  CreatorName?: string;
  /** 数据源类型英文名 */
  Type?: string;
  /** 数据源权限，取值有RW RO */
  Permission?: string;
  /** 数据源所属存储实例ID */
  StorageId?: string;
  /** 数据源所属存储实例名称 */
  StorageName?: string;
  /** 数据源挂载配置 */
  MountConfigure?: MountConfigureInfo;
  /** 创建时间, 格式为yyyy-mm-ddThh:mm:ssZ */
  CreateTime?: string;
  /** 更新时间, 格式为yyyy-mm-ddThh:mm:ssZ */
  UpdateTime?: string;
  /** 限制开关是否开启，只有开启时才有限制 */
  LimitMount?: boolean;
  /** 标签配置 */
  Tags?: Tag[];
  /** 额外配置,对应存储实例的额外配置 */
  ExtraConf?: StorageExtraConf | null;
  /** 挂载数据源时默认填充的容器内路径 */
  ContainerPath?: string;
}

/** 数据集组 */
declare interface DatasetGroup {
  /** 数据集ID */
  DatasetId?: string | null;
  /** 数据集名称 */
  DatasetName?: string | null;
  /** 创建者 */
  Creator?: string | null;
  /** 数据集版本 */
  DatasetVersion?: string | null;
  /** 数据集类型 */
  DatasetType?: string | null;
  /** 数据集标签 */
  DatasetTags?: Tag[] | null;
  /** 数据集标注任务名称 */
  DatasetAnnotationTaskName?: string | null;
  /** 数据集标注任务ID */
  DatasetAnnotationTaskId?: string | null;
  /** 处理进度 */
  Process?: number | null;
  /** 数据集状态 */
  DatasetStatus?: string | null;
  /** 错误详情 */
  ErrorMsg?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
  /** 外部关联TASKType */
  ExternalTaskType?: string | null;
  /** 数据集大小 */
  DatasetSize?: string | null;
  /** 数据集数据量 */
  FileNum?: number | null;
  /** 数据集源COS路径 */
  StorageDataPath?: CosPathInfo | null;
  /** 数据集标签存储路径 */
  StorageLabelPath?: CosPathInfo | null;
  /** 数据集版本聚合详情 */
  DatasetVersions?: DatasetInfo[] | null;
  /** 数据集标注状态 */
  AnnotationStatus?: string | null;
  /** 数据集类型 */
  AnnotationType?: string | null;
  /** 数据集标注格式 */
  AnnotationFormat?: string | null;
  /** 数据集范围 */
  DatasetScope?: string | null;
  /** 数据集OCR子场景 */
  OcrScene?: string | null;
  /** 数据集字典修改状态 */
  AnnotationKeyStatus?: string | null;
  /** 文本数据集导入方式 */
  ContentType?: string | null;
  /** 数据集建模类别。 */
  DatasetScene?: string | null;
  /** CFS配置 */
  CFSConfig?: CFSConfig | null;
  /** 数据集标签 */
  SceneTags?: string[] | null;
  /** 已标注数量 */
  NumAnnotated?: number | null;
  /** 标注规范 */
  AnnotationSpecification?: string | null;
  /** 标注Schema是否配置 */
  AnnotationSchemaConfigured?: boolean | null;
  /** 创建者名称 */
  CreatorNickname?: string | null;
  /** cfs路径是否有修改 */
  IsCfsUpdated?: boolean | null;
}

/** 数据集详情 */
declare interface DatasetInfo {
  /** 数据集id */
  DatasetId?: string | null;
  /** 数据集名称 */
  DatasetName?: string | null;
  /** 数据集创建者 */
  Creator?: string | null;
  /** 数据集版本 */
  DatasetVersion?: string | null;
  /** 数据集类型 */
  DatasetType?: string | null;
  /** 数据集标签 */
  DatasetTags?: Tag[] | null;
  /** 数据集对应标注任务名称 */
  DatasetAnnotationTaskName?: string | null;
  /** 数据集对应标注任务ID */
  DatasetAnnotationTaskId?: string | null;
  /** 处理进度 */
  Process?: number | null;
  /** 数据集状态 */
  DatasetStatus?: string | null;
  /** 错误详情 */
  ErrorMsg?: string | null;
  /** 数据集创建时间 */
  CreateTime?: string | null;
  /** 数据集更新时间 */
  UpdateTime?: string | null;
  /** 外部任务类型 */
  ExternalTaskType?: string | null;
  /** 数据集存储大小 */
  DatasetSize?: string | null;
  /** 数据集数据数量 */
  FileNum?: number | null;
  /** 数据集源cos 路径 */
  StorageDataPath?: CosPathInfo | null;
  /** 数据集输出cos路径 */
  StorageLabelPath?: CosPathInfo | null;
  /** 数据集标注状态 */
  AnnotationStatus?: string | null;
  /** 数据集类型 */
  AnnotationType?: string | null;
  /** 数据集标注格式 */
  AnnotationFormat?: string | null;
  /** 数据集范围 */
  DatasetScope?: string | null;
  /** 数据集OCR子场景 */
  OcrScene?: string | null;
  /** 数据集字典修改状态 */
  AnnotationKeyStatus?: string | null;
  /** 内容类型 */
  ContentType?: string | null;
  /** 数据集建模类别。 */
  DatasetScene?: string | null;
  /** CFS配置 */
  CFSConfig?: CFSConfig | null;
  /** 数据集标签 */
  SceneTags?: string[] | null;
  /** 已标注数量 */
  NumAnnotated?: number | null;
  /** 标注规范 */
  AnnotationSpecification?: string | null;
  /** 标注Schema是否配置 */
  AnnotationSchemaConfigured?: boolean | null;
  /** 创建者名称 */
  CreatorNickname?: string | null;
  /** cfs路径是否有修改 */
  IsCfsUpdated?: boolean | null;
}

/** 数据集名称-指标配置ID */
declare interface DatasetNameWithDatasetMetricsId {
  /** 数据集名称 */
  DatasetName?: string;
  /** 指标配置ID */
  DatasetMetricsId?: string;
}

/** DatasetProgress */
declare interface DatasetProgress {
  /** 数据集配置 */
  DatasetCFSConfig?: SimpleCFSConfig | null;
  /** 已标注数量 */
  ScoredCount?: number | null;
  /** 总数 */
  TotalCount?: number | null;
}

/** DatasetWithResults */
declare interface DatasetWithResults {
  /** 评测集路径信息 */
  DatasetCFSConfig?: SimpleCFSConfig | null;
  /** 评测输出配置 */
  Outputs?: EvaluationOutput[];
}

/** 默认内网调用信息 */
declare interface DefaultInnerCallInfo {
  /** 可以进行调用的VPC-ID */
  VpcIds?: string[] | null;
  /** 默认内网调用地址 */
  InnerHttpAddr?: string | null;
}

/** 默认Nginx网关结构 */
declare interface DefaultNginxGatewayCallInfo {
  /** host */
  Host?: string | null;
}

/** 聚合指标所包含的数据集及其对应的评测指标 */
declare interface DetailedMetric {
  /** 数据集名称 */
  DatasetName?: string;
  /** 评测指标名称 */
  MetricNames?: string[];
}

/** 设备对应的镜像信息 */
declare interface DeviceImageInfo {
  /** 设备类型, 支持GPU等 */
  DeviceType?: string | null;
  /** 镜像信息 */
  ImageInfo?: ImageInfo | null;
}

/** 对应设备的物料信息 */
declare interface DeviceMaterialInfo {
  /** 设备信息 */
  DeviceType?: string | null;
  /** 物料信息 */
  MaterialInfo?: MaterialInfo | null;
}

/** 编码后的启动命令信息 */
declare interface EncodedStartCmdInfo {
  /** 任务的启动命令，以base64格式输入，注意转换时需要完整输入{"StartCmd":"","PsStartCmd":"","WorkerStartCmd":""} */
  StartCmdInfo?: string;
}

/** 环境变量 */
declare interface EnvVar {
  /** 环境变量key */
  Name?: string | null;
  /** 环境变量value */
  Value?: string | null;
  /** 是否对外不可见,true 表示该环境变量的 Value 为敏感值. */
  IsPrivate?: boolean;
}

/** EvalFilter */
declare interface EvalFilter {
  /** 过滤字段名称 */
  Name?: string | null;
  /** 过滤字段取值 */
  Values?: string[] | null;
  /** 是否开启反向查询 */
  Negative?: boolean | null;
  /** 是否开启模糊匹配 */
  Fuzzy?: boolean | null;
}

/** EvalModel */
declare interface EvalModel {
  /** 模型通过CFS路径指定 */
  ModelCFSConfig?: SimpleCFSConfig;
  /** 内置大模型 */
  PublicAlgo?: PublicAlgo;
  /** 推理超参 */
  InferParam?: string;
  /** 推理服务启动参数 */
  ModelServiceCommand?: string;
  /** 推理服务环境变量 */
  ModelServiceEnvs?: EvaluationModelServiceEnv[];
  /** 评测脚本环境变量 */
  EvaluationFrameworkEnvs?: EvaluationFrameworkEnv[];
  /** 评测 system prompt */
  SystemPrompt?: string;
  /** 模型名称（如果有） */
  Name?: string;
  /** 模型服务调用信息 */
  ModelServiceAPIInfo?: ModelServiceAPIInfo;
  /** 第三方API调用信息 */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo;
  /** 数据源 */
  PublicDataSource?: PublicDataSourceFS;
  /** GooseFSx文件系统配置 */
  GooseFSx?: GooseFSx;
  /** COS物料 */
  CosPathInfo?: CosPathInfo;
  /** 评测集中推理结果作为模型的输出 */
  InferredResultsAsModel?: InferredResultsAsModel;
  /** 指标复用的配置 */
  MetricsReuseSpecs?: MetricsReuseSpec[];
  /** 推理服务的镜像 */
  ModelServiceImageInfo?: ImageInfo;
  /** GooseFS配置 */
  GooseFSSource?: GooseFS;
  /** 本模型在本次评测中关联的基线标准 ID；填写时校验基线是否存在 */
  BaselineIdList?: string[];
  /** 供应商名称；MANAGED 模式可不传，由后端从配置覆盖 */
  SupplierName?: string;
  /** GooseFSx 客户端集群 ID；PublicDataSource 底层为 GooseFSx 时填写，与训练保持一致 */
  GooseFSxClientClusterId?: string;
  /** 模型版本；历史数据和非页面调用允许为空 */
  Version?: string;
  /** 模型卡型；历史数据和非页面调用允许为空 */
  GPUType?: string;
  /** 模型信息来源；空字符串兼容历史调用；MANAGED 仅支持效果评测和性能评测 */
  ModelSource?: string;
  /** 配置管理中的模型 ID；MANAGED 时与 SupplierId 同时必填 */
  EvaluationModelInfoId?: string;
  /** 配置管理中的供应商 ID；MANAGED 时与 EvaluationModelInfoId 同时必填 MANAGED 模式下，后端使用配置覆盖 Name、Version、GPUType、SupplierName 和 ThirdPartyAPIInfo */
  SupplierId?: string;
}

/** 待评测模型服务的模型配置（名称、版本、卡型） */
declare interface EvalModelInfo {
  /** 模型名称 */
  Name?: string;
  /** 模型版本 */
  Version?: string;
  /** 模型部署使用的卡型 */
  GPUType?: string;
  /** 模型描述 */
  Description?: string;
  /** 创建响应和查询响应返回；单独修改模型时必填 */
  ModelInfoId?: string;
  /** 查询响应返回；单独修改模型时用于校验所属供应商 */
  SupplierId?: string;
  /** 创建者 */
  Creator?: UserBriefInfo;
  /** 更新时间 */
  UpdateTime?: string;
  /** 创建时间 */
  CreateTime?: string;
}

/** COS临时Credential */
declare interface EvaluationCOSCredential {
  /** 临时SecretId */
  TempSecretId?: string;
  /** 临时SecretKey */
  TempSecretKey?: string;
  /** 临时token */
  Token?: string;
  /** 有效期时长 */
  ExpiredTime?: number;
  /** 有效期开始时间 */
  StartTime?: number;
  /** 过期时间 */
  Expiration?: string;
}

/** 任务报告对比的模型列表项，按模型身份聚合模板任务的统计与模板清单 */
declare interface EvaluationComparisonModelSummary {
  /** 模型身份 */
  Model?: ComparisonModelIdentity;
  /** 该模型身份出现过的评测类别，去重 */
  Categories?: string[] | null;
  /** 按 MainTaskId 去重后的逻辑任务数 */
  TaskCount?: number;
  /** latest execution 状态为 COMPLETED 的逻辑任务数 */
  CompletedTaskCount?: number;
  /** 该模型身份下已完成执行记录的最近结束时间 */
  LatestEvaluationTime?: string;
  /** 该模型身份关联过的评测模板，按评测类别加模板ID去重，名称取最近一次快照 */
  Templates?: ComparisonTemplateBrief[] | null;
}

/** 评测按数据集返回的数量 */
declare interface EvaluationCountByDataset {
  /** 数据集名称 */
  DatasetName?: string;
  /** 总数量 */
  TotalCount?: number;
}

/** 评测任务配置 */
declare interface EvaluationCustomSpec {
  /** ID */
  SpecId?: string;
  /** 名称 */
  Name?: string;
  /** 创建者主账号 */
  Uin?: string;
  /** 创建者子账号 */
  SubUin?: string;
  /** 创建者名称 */
  SubUinName?: string;
  /** 创建时间（RFC3339） */
  CreateTime?: string;
  /** 更新时间（RFC3339） */
  UpdateTime?: string;
  /** 标签 */
  Tags?: Tag[];
  /** 镜像 */
  ImageInfo?: ImageInfo;
  /** 启动命令 */
  StartCommand?: string;
  /** 环境变量 */
  Envs?: EvaluationFrameworkEnv[];
  /** 挂载配置 */
  MountSpecs?: EvaluationMountSpec[];
  /** 用户备注 */
  Description?: string;
  /** 资源所属工作空间 ID，默认空间为 "0"；仅列表查询返回，创建与编辑时忽略本字段 */
  TiProjectId?: string;
}

/** 评测内置数据集类别 */
declare interface EvaluationDatasetCategoryEntry {
  /** 评测集类别 */
  Category?: string;
  /** 内置客观评测集 */
  ObjectiveDatasets?: BuiltInEvaluationDataset[];
  /** 子类别 */
  Entries?: EvaluationDatasetCategoryEntry[];
}

/** 评测任务的模型下数据集是否已评测的状态 */
declare interface EvaluationDatasetDetailedStatus {
  /** 数据集名称 */
  DatasetName?: string;
  /** 数据集索引，从1开始 */
  DatasetIndex?: number;
  /** 评测状态，和ObjevalEvent保持一致 */
  Status?: string;
}

/** 评测时间附属信息 */
declare interface EvaluationEventAttachment {
  /** 附属信息类别 */
  Type?: string;
  /** 客观评测指标 */
  ObjectiveMetrics?: ObjectiveMetric[];
  /** 如果 Type == `JudgedMetrics`，则返回自动评测指标数组 */
  JudgedMetrics?: JudgedMetric[];
}

/** 评测文件 */
declare interface EvaluationFile {
  /** 评测文件名 */
  Name?: string;
}

/** 评测脚本运行环境变量 */
declare interface EvaluationFrameworkEnv {
  /** 环境变量名 */
  Name?: string;
  /** 环境变量值 */
  Value?: string;
}

/** 评测指标的定义 */
declare interface EvaluationMetricConfig {
  /** 指标名 */
  Name?: string;
  /** 打分节点 */
  Pipeline?: PipelineItem[];
}

/** 评测任务的模型是否已评测的状态 */
declare interface EvaluationModelDetailedStatus {
  /** 模型名 */
  ModelName?: string;
  /** 模型索引，从1开始 */
  ModelIndex?: number;
  /** 该模型的评测状态，和ObjevalEvent保持一致 */
  Status?: string;
  /** 模型下数据集的评测状态 */
  DatasetStatuses?: EvaluationDatasetDetailedStatus[];
}

/** 评测任务相关的评测指标 */
declare interface EvaluationModelMetrics {
  /** 评测任务相关的评测指标 */
  ModelMetrics?: ModelMetrics[];
}

/** 评测用于创建在线服务的环境变量 */
declare interface EvaluationModelServiceEnv {
  /** 环境变量名 */
  Name?: string;
  /** 环境变量值 */
  Value?: string;
}

/** 模型视图中的非敏感供应商摘要 */
declare interface EvaluationModelSupplierBrief {
  /** 供应商 ID */
  SupplierId?: string;
  /** 供应商名称 */
  Name?: string;
  /** 供应商服务地址 */
  URL?: string;
  /** 调用对话补全的 Path */
  PathSuffix?: string;
  /** 供应商负责人列表 */
  AdministratorList?: UserBriefInfo[] | null;
}

/** 按模型维度展示的配置管理记录 */
declare interface EvaluationModelView {
  /** 模型配置 */
  ModelInfo?: EvalModelInfo;
  /** 该模型所属供应商的非敏感摘要 */
  Supplier?: EvaluationModelSupplierBrief;
}

/** 评测挂载路径配置 */
declare interface EvaluationMountSpec {
  /** 挂载路径 */
  MappingPath?: string;
  /** 类型 */
  Type?: string;
  /** 数据源 */
  PublicDataSource?: PublicDataSourceFS;
  /** GooseFSx配置 */
  GooseFSx?: GooseFSx;
  /** 数据集配置 */
  PublicDataset?: DataSetConfig;
  /** COS配置 */
  CosPathInfo?: CosPathInfo;
  /** GooseFS配置 */
  GooseFSSource?: GooseFS;
  /** 用于 PublicDataset 和 PublicDataSource 中底层为 GooseFSx 的情况 */
  GooseFSxClientClusterId?: string;
  /** 是否只读 */
  ReadOnly?: boolean;
}

/** 大模型评测输出配置 */
declare interface EvaluationOutput {
  /** 输出配置的类型，例如"": CFS"PUBLIC_DATA_SOURCE": 数据源"GOOSEFSX": GooseFSx"COS": COS */
  Type?: string;
  /** 相关输出底层配置的ID */
  Id?: string;
  /** 相关输出底层配置的路径 */
  Path?: string;
  /** 当Type填COS时，填写本字段 */
  CosPathInfo?: CosPathInfo;
  /** GooseFS配置 */
  GooseFSSource?: GooseFS;
  /** GooseFSx 配置 */
  GooseFSx?: GooseFSx;
  /** GooseFSx 客户端集群 ID，输出到公有数据源且底层为 GooseFSx 时填写 */
  GooseFSxClientClusterId?: string;
}

/** 评测资源结构体 */
declare interface EvaluationResource {
  /** 计费与资源 */
  ChargeType?: string;
  /** 计费与资源 */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 计费与资源 */
  Resources?: ResourceInfo;
  /** 资源类型 */
  InstanceType?: string;
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 部署类型 */
  DeployType?: string;
  /** 资源组类型 */
  ResourceGroupSWType?: string;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

/** 评测项 */
declare interface EvaluationSet {
  /** 评测集ID */
  EvaluationSetId?: string;
  /** 评测模式 */
  Mode?: string;
  /** 名称 */
  Name?: string;
  /** 评测集 */
  Dataset?: SimpleCFSConfig;
  /** 创建者 */
  Creator?: UserBriefInfo;
  /** 负责人 */
  AdministratorList?: UserBriefInfo[];
  /** 备注 */
  Description?: string;
  /** 评测集标签 */
  KeywordList?: string[];
  /** 更新时间 */
  UpdateTime?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 来源 */
  Source?: string;
  /** 资源说明，示例：推荐 CPU 4核、内存 8G */
  ResourceRemark?: string;
  /** 类型 */
  Category?: string;
  /** 用于记录性能评测的评测项中用户关注的指标 */
  PerformanceEvaluationMetricNameList?: MetricIntro[];
  /** 数据集就绪状态；CLS 日志数据回放评测项创建后，日志数据在后台异步拉取，本字段反映拉取进度 "PULLING": 数据集拉取中（尚未就绪） "READY": 数据集已就绪 "FAILED": 数据集拉取失败 */
  DatasetStatus?: string;
  /** DatasetStatus 为 `FAILED` 时的失败原因 */
  DatasetFailureReason?: string;
}

/** 评测集的基线标准 */
declare interface EvaluationSetBaseline {
  /** 评测项ID */
  EvaluationSetId?: string;
  /** 评测项名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头 */
  Name?: string;
  /** 基线指标列表，至少1个元素；每个元素的名称不重复，且名称集合等于对应评测项的Dataset.MetricNames */
  BaselineMetricList?: BaselineMetric[];
  /** 压测配置名称，取 PerformanceEvaluationConfig.Name 性能基线用于区分同一评测项下的多组压测配置，例如“并发10-短文本”和“并发50-长文本” 【后端校验】1. Category 为 EFFICIENCY 以外的基线必须为空; 2. 历史性能基线为空时按空配置参与对比 */
  ConfigName?: string;
}

/** 评测项变更的部分 */
declare interface EvaluationSetReference {
  /** 评测项ID */
  EvaluationSetId?: string;
  /** 针对评测项进行了修改的部分 */
  Dataset?: SimpleCFSConfig;
  /** 评测项来源 */
  Source?: string;
}

/** 模型性能评测停止条件 */
declare interface EvaluationStoppingCondition {
  /** 最大并发数，达到后停止（容量探测模式下生效） */
  MaxConcurrency?: number;
  /** 最大运行时长（秒），达到后停止 */
  MaxDurationInSeconds?: number;
  /** 最大失败率（0~1），达到后停止，例如 0.1 表示 10% */
  MaxFailureRate?: number;
  /** token 最低生成速度，单位为 token/s，达到后停止 */
  MinOutputThroughput?: number;
  /** 其他终止条件列表，采用 key-value 结构，满足任一条件即触发停止 */
  Conditions?: StoppingConditionItem[] | null;
}

/** EvaluationSummary */
declare interface EvaluationSummary {
  /** 任务id */
  TaskId?: string | null;
  /** 评测类型 */
  EvaluationType?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 客观评测指标 */
  ObjectiveMetrics?: ObjectiveMetric[] | null;
  /** 主观评测指标 */
  SubjectiveMetrics?: SubjectiveMetric[] | null;
  /** 评测名称 */
  TaskName?: string | null;
}

/** 评测列表顶部的逻辑任务统计；统计单位是逻辑任务的 latest execution，不受列表筛选和分页影响 */
declare interface EvaluationTaskStatistics {
  /** 权限范围内的逻辑任务总数 */
  TotalTaskCount?: number;
  /** latest execution 状态为 COMPLETED 的逻辑任务数 */
  CompletedTaskCount?: number;
  /** latest execution 状态为 EVALUATING 的逻辑任务数 */
  EvaluatingTaskCount?: number;
  /** latest execution 由评测模板创建的逻辑任务数 */
  TemplateTaskCount?: number;
}

/** 评测模板 */
declare interface EvaluationTemplate {
  /** 评测模板ID */
  EvaluationTemplateId?: string;
  /** 类型：CAPABILITY(功能)、EFFICIENCY(性能)、QUALITY(效果) */
  Category?: string;
  /** 评测模板名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头 */
  Name?: string;
  /** 【入参】评测模板对评测集的引用，以及独立出来可修改的部分 */
  EvaluationSetReferenceList?: EvaluationSetReference[];
  /** 【出参】评测项列表 */
  EvaluationSetList?: EvaluationSet[];
  /** 创建者信息 */
  Creator?: UserBriefInfo;
  /** 负责人列表 */
  AdministratorList?: UserBriefInfo[];
  /** 备注，最大长度512 */
  Description?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 重复运行次数 */
  Repetition?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 评测配置 */
  PerformanceEvaluationConfigList?: PerformanceEvaluationConfig[];
  /** 评测使用资源 */
  JobResource?: EvaluationResource;
}

/** K8s的Event */
declare interface Event {
  /** 事件的id */
  Id: string | null;
  /** 事件的具体信息 */
  Message: string | null;
  /** 事件第一次发生的时间 */
  FirstTimestamp: string | null;
  /** 事件最后一次发生的时间 */
  LastTimestamp: string | null;
  /** 事件发生的次数 */
  Count: number | null;
  /** 事件的类型 */
  Type: string | null;
  /** 事件关联的资源的类型 */
  ResourceKind: string | null;
  /** 事件关联的资源的名字 */
  ResourceName: string | null;
}

/** 执行命令探针检查行为 */
declare interface ExecAction {
  /** 执行命令列表 */
  Command?: string[];
}

/** 逻辑任务下的一次执行记录摘要 */
declare interface ExecutionRecord {
  /** 执行记录 ID（execution id）；切换详情及调用具体能力时使用 */
  TaskId?: string;
  /** 逻辑任务内的执行序号，从 1 开始 */
  ExecutionSeq?: number;
  /** 本次执行创建/启动时间，RFC3339 */
  CreateTime?: string;
  /** 本次执行进入终态的时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** 本次执行状态，枚举值与同类型列表项 Status 一致 */
  Status?: string;
  /** 是否为该逻辑任务下最新 execution（冗余展示字段） */
  IsLatest?: boolean;
}

/** 暴露网络配置 */
declare interface ExposeNetworkConfig {
  /** ssh配置 */
  SSHConfig?: SSHConfig;
  /** 容器端口暴露到公网配置 */
  ExposePortConfig?: ExposePortConfig;
}

/** 暴露端口信息 */
declare interface ExposePortConfig {
  /** 是否开启暴露容器服务端口 */
  Enable?: boolean | null;
  /** vpc id */
  VpcId?: string | null;
  /** clb id */
  ClbId?: string | null;
  /** clb domain */
  ClbHost?: string | null;
  /** 单条暴露端口信息 */
  PortElements?: PortElement[] | null;
}

/** 第三方节点 */
declare interface ExternalNode {
  /** 节点ip */
  Ip: string;
  /** ssh登录端口号 */
  Port: string;
  /** ssh登录用户名 */
  User: string;
  /** ssh登录用户密码 */
  Password: string;
  /** kms加密秘钥ID */
  KeyId: string;
  /** 节点名称 */
  Name?: string;
  /** 异构加速器类型，可选值NVIDIA、AMD、DCU、XPU、ZIXIAO等 */
  AcceleratorType?: string;
  /** 节点是否开启大页(目前仅服务内网版)默认值：false */
  EnableHugePages?: boolean;
}

/** 错误资源信息 */
declare interface FailResource {
  /** 资源组节点id */
  ResourceId?: string | null;
  /** 失败原因 */
  FailMsg?: string | null;
}

/** 按量计费纳管失败的节点信息 */
declare interface FailedPostpaidSWInstance {
  /** CVM节点ID */
  CVMInstanceId?: string | null;
  /** 纳管失败原因 */
  FailedErrorMessage?: string | null;
}

/** 过滤器 */
declare interface Filter {
  /** 过滤字段名称 */
  Name?: string;
  /** 过滤字段取值 */
  Values?: string[];
  /** 是否开启反向查询 */
  Negative?: boolean;
  /** 是否开启模糊匹配 */
  Fuzzy?: boolean;
}

/** 描述网关相关配置 */
declare interface GatewayConfig {
  /** 网关类型 */
  GatewayType?: string;
  /** 网关调度算法：轮询、一致性哈希等 */
  SchedulingAlgorithm?: string;
  /** 一致性哈希使用的Header字段名 */
  HashHeaderKey?: string;
}

/** 配置GooseFS参数 */
declare interface GooseFS {
  /** goosefs实例id */
  Id?: string | null;
  /** GooseFS类型，包括GooseFS和GooseFSx */
  Type?: string | null;
  /** GooseFSx实例需要挂载的路径 */
  Path?: string | null;
  /** GooseFS命名空间 */
  NameSpace?: string | null;
  /** 客户端的挂载参数，逗号分隔的参数名 */
  MountOptions?: string;
  /** GooseFS FUSE，支持用户自定义配置，输入格式为“空格”分隔的参数名 */
  FuseOptions?: string;
}

/** GosseFSx的配置 */
declare interface GooseFSx {
  /** goosefsx实例id */
  Id?: string;
  /** GooseFSx实例需要挂载的路径 */
  Path?: string;
}

/** gpu 详情 */
declare interface GpuDetail {
  /** GPU 显卡类型；枚举值: V100 A100 T4 */
  Name?: string | null;
  /** GPU 显卡数；单位为1/100卡，比如100代表1卡 */
  Value?: number | null;
}

/** 资源信息 */
declare interface GroupResource {
  /** CPU核数; 单位为1/1000核，比如100表示0.1核 */
  Cpu?: number;
  /** 内存；单位为MB */
  Memory?: number;
  /** 总卡数；GPUDetail 显卡数之和；单位为1/100卡，比如100代表1卡 */
  Gpu?: number | null;
  /** Gpu详情 */
  GpuDetailSet?: GpuDetail[] | null;
}

/** HDFS的参数配置 */
declare interface HDFSConfig {
  /** 集群实例ID,实例ID形如: emr-xxxxxxxx */
  Id: string;
  /** 路径 */
  Path: string;
}

/** http get 行为 */
declare interface HTTPGetAction {
  /** http 路径 */
  Path?: string;
  /** 调用端口 */
  Port?: number;
}

/** 健康探针 */
declare interface HealthProbe {
  /** 存活探针 */
  LivenessProbe?: Probe;
  /** 就绪探针 */
  ReadinessProbe?: Probe;
  /** 启动探针 */
  StartupProbe?: Probe;
}

/** hpa的描述 */
declare interface HorizontalPodAutoscaler {
  /** 最小实例数 */
  MinReplicas: number | null;
  /** 最大实例数 */
  MaxReplicas: number | null;
  /** 支持："gpu-util": GPU利用率。范围{10, 100} "cpu-util": CPU利用率。范围{10, 100} "memory-util": 内存利用率。范围{10, 100} "service-qps": 单个实例QPS值。范围{1, 5000}"concurrency-util":单个实例请求数量值。范围{1,100000} */
  HpaMetrics: Option[] | null;
  /** 扩容观察期，单位秒 */
  ScaleUpStabilizationWindowSeconds?: number;
  /** 缩容观察期，单位秒 */
  ScaleDownStabilizationWindowSeconds?: number;
}

/** 主机路径挂载配置 */
declare interface HostPath {
  /** 需要挂载的主机路径 */
  Path?: string;
}

/** 模型专业参数 */
declare interface HyperParameter {
  /** 最大nnz数 */
  MaxNNZ?: string | null;
  /** slot数 */
  SlotNum?: string | null;
  /** gpu cache 使用率 */
  CpuCachePercentage?: string | null;
  /** cpu cache 使用率 */
  GpuCachePercentage?: string | null;
  /** 是否开启分布式模式(true/false) */
  EnableDistributed?: string | null;
  /** TORCH_SCRIPT、MMDETECTION、DETECTRON2、HUGGINGFACE格式在进行优化时切分子图的最小算子数目，一般无需进行改动，默认为3 */
  MinBlockSizePt?: string | null;
  /** FROZEN_GRAPH、SAVED_MODEL格式在进行优化时切分子图的最小算子数目，一般无需进行改动，默认为10 */
  MinBlockSizeTf?: string | null;
  /** Stable Diffusion 模型优化参数 */
  PipelineArgs?: string | null;
  /** Stable Diffusion 模型优化参数，控制Lora模型的影响效果 */
  LoraScale?: string | null;
}

/** 镜像列表过滤 */
declare interface ImageFIlter {
  /** 过滤字段名称 */
  Name: string;
  /** 过滤值 */
  Values: string[];
  /** 是否反选 */
  Negative?: boolean;
}

/** 镜像描述信息 */
declare interface ImageInfo {
  /** 镜像类型：TCR为腾讯云TCR镜像; CCR为腾讯云TCR个人版镜像，PreSet为平台预置镜像，CUSTOM为第三方自定义镜像 */
  ImageType: string;
  /** 镜像地址 */
  ImageUrl: string;
  /** TCR镜像对应的地域 */
  RegistryRegion?: string | null;
  /** TCR镜像对应的实例id */
  RegistryId?: string | null;
  /** 是否允许导出全部内容 */
  AllowSaveAllContent?: boolean | null;
  /** 镜像名称 */
  ImageName?: string | null;
  /** 是否支持数据构建 */
  SupportDataPipeline?: boolean | null;
  /** 镜像仓库用户名密码信息(仅当ImageType为CUSTOM第三方镜像的时候需要) */
  ImageSecret?: ImageSecret | null;
  /** 镜像ID */
  ImageId?: string | null;
}

/** 自定义镜像仓库凭据 */
declare interface ImageSecret {
  /** 用于加密密码的KMS公钥ID */
  KeyId?: string | null;
  /** 用户名 */
  Username?: string | null;
  /** 密码,base64编码； 当keyId不为空时，密码是加密后的 */
  Password?: string | null;
  /** 用户凭据ID */
  SecretId?: string | null;
}

/** 多模态对话图片信息 */
declare interface ImageUrl {
  /** 图片url */
  Url?: string;
}

/** 推理代码的信息 */
declare interface InferCodeInfo {
  /** 推理代码所在的cos详情 */
  CosPathInfo: CosPathInfo | null;
}

/** 服务的调用信息，服务组下唯一 */
declare interface InferGatewayCallInfo {
  /** 内网http调用地址 */
  VpcHttpAddr: string | null;
  /** 内网https调用地址 */
  VpcHttpsAddr: string | null;
  /** 内网grpc调用地址 */
  VpcGrpcTlsAddr: string | null;
  /** 可访问的vpcid */
  VpcId: string | null;
  /** 后端ip对应的子网 */
  SubnetId: string | null;
}

/** 推理镜像详情 */
declare interface InferTemplate {
  /** 模板ID */
  InferTemplateId: string;
  /** 模板镜像 */
  InferTemplateImage: string;
}

/** 推理镜像组 */
declare interface InferTemplateGroup {
  /** 算法框架 */
  Framework: string | null;
  /** 版本号 */
  FrameworkVersion: string | null;
  /** 支持的训练框架集合 */
  Groups: string[] | null;
  /** 镜像模板参数列表 */
  InferTemplates: InferTemplate[] | null;
}

/** 评测集中推理结果作为模型输出的评测集集合 */
declare interface InferredResultsAsModel {
  /** 包含推理结果的评测集名称 */
  RelatedDatasetNames?: string[];
}

/** 私有连接通道信息 */
declare interface IngressPrivateLinkInfo {
  /** 用户VpcId */
  VpcId?: string | null;
  /** 用户子网ID */
  SubnetId?: string | null;
  /** 内网http调用地址 */
  InnerHttpAddr?: string[] | null;
  /** 内网https调用地址 */
  InnerHttpsAddr?: string[] | null;
  /** 私有连接状态 */
  State?: string | null;
}

/** 资源组节点信息 */
declare interface Instance {
  /** 资源组节点id */
  InstanceId?: string;
  /** 节点已用资源 */
  UsedResource?: ResourceInfo | null;
  /** 节点总资源 */
  TotalResource?: ResourceInfo | null;
  /** 节点状态注意：此字段为枚举值说明:DEPLOYING: 部署中RUNNING: 运行中DEPLOY_FAILED: 部署失败RELEASING 释放中RELEASED：已释放EXCEPTION：异常DEBT_OR_EXPIRED: 欠费过期 */
  InstanceStatus?: string | null;
  /** 创建人 */
  SubUin?: string;
  /** 创建时间:注意：北京时间，比如: 2021-12-01 12:00:00 */
  CreateTime?: string | null;
  /** 到期时间注意：北京时间，比如：2021-12-11 12:00:00 */
  ExpireTime?: string | null;
  /** 自动续费标识注意：此字段为枚举值说明：NOTIFY_AND_MANUAL_RENEW：手动续费(取消自动续费)且到期通知NOTIFY_AND_AUTO_RENEW：自动续费且到期通知DISABLE_NOTIFY_AND_MANUAL_RENEW：手动续费(取消自动续费)且到期不通知 */
  AutoRenewFlag?: string | null;
  /** 计费项ID */
  SpecId?: string;
  /** 计费项别名 */
  SpecAlias?: string;
  /** 计费项特性列表 */
  SpecFeatures?: string[] | null;
  /** 纳管cvmid */
  CvmInstanceId?: string;
  /** 部署失败错误码 */
  ErrCode?: string | null;
  /** 部署失败错误信息 */
  ErrMsg?: string | null;
  /** 节点可用资源 */
  AvailableResource?: ResourceInfo | null;
  /** 资源组节点的IP */
  InstanceIP?: string | null;
  /** 资源组节点的名称 */
  InstanceName?: string | null;
  /** cvm机型 */
  CvmInstanceType?: string | null;
  /** 是否自动续买 */
  AutoRenew?: boolean | null;
  /** 是否被隔离 */
  Isolated?: boolean;
  /** 维修任务信息 */
  RepairTaskInfo?: RepairTaskInfo;
  /** 节点可用区名称 */
  ZoneName?: string;
}

/** cvm购买市场选项 */
declare interface InstanceMarketOptions {
  /** 竞价市场选项 */
  SpotOptions?: SpotOptions;
  /** 市场类型 */
  MarketType?: string;
}

/** 资源组节点状态统计 */
declare interface InstanceStatusStatistic {
  /** 节点状态注意：枚举值RUNNING (运行中)DEPLOYING （部署中）DEPLOY_FAILED （部署失败）RELEASED （已经释放）EXCEPTION （异常）RELEASING （释放中） */
  InstanceStatus?: string | null;
  /** 此状态节点总数 */
  Count?: number | null;
}

/** 网络带宽相关信息配置 */
declare interface InternetAccessible {
  /** 计费类型 */
  InternetChargeType?: string;
  /** 带宽 */
  InternetMaxBandwidthOut?: number;
  /** 是否已指定公网ip */
  PublicIpAssigned?: boolean;
  /** 带宽包 */
  BandwidthPackageId?: string;
  /** 网络提供方 */
  InternetServiceProvider?: string;
}

/** 内网调用信息 */
declare interface IntranetCallInfo {
  /** 私有连接通道信息 */
  IngressPrivateLinkInfo?: IngressPrivateLinkInfo | null;
  /** 共享弹性网卡信息 */
  ServiceEIPInfo?: ServiceEIPInfo[] | null;
  /** 默认内网调用信息 */
  DefaultInnerCallInfos?: DefaultInnerCallInfo[] | null;
  /** 私有连接信息 */
  PrivateLinkInfos?: PrivateLinkInfo[] | null;
  /** 基于新网关的私有连接信息 */
  PrivateLinkInfosV2?: PrivateLinkInfo[] | null;
}

/** 具身智能 Isaac Sim GUI 配置 */
declare interface IsaacSimConfig {
  /** 是否启用 */
  Enable?: boolean;
  /** 访问方式：BROWSER（浏览器访问）/ STREAMING（串流访问） */
  AccessType?: string;
}

/** 资源组中的任务简要信息 */
declare interface JobBrief {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务类型 */
  TaskType?: string;
  /** 任务状态 */
  TaskStatus?: string;
  /** 任务创建者子账号UIN */
  SubUin?: string;
  /** 任务创建者子账号名称 */
  SubUinName?: string;
  /** 启动时间 */
  StartTime?: string;
  /** 任务占用的资源信息 */
  TaskResourceInfos?: TaskResourceInfo[];
  /** 任务调度到的节点信息 */
  InstanceSet?: ResourceInstanceInfo[];
  /** 任务启动的Pod名 */
  PodNames?: string[];
}

/** 裁判模型配置 */
declare interface JudgeModel {
  /** 裁判模型名 */
  Name?: string;
  /** 裁判模型API来源：MS：在线服务URL：第三方URL */
  Source?: string;
  /** 在线服务调用信息 */
  ModelServiceAPIInfo?: ModelServiceAPIInfo;
  /** 第三方URL调用信息 */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo;
  /** 裁判模型的调用参数，JSON */
  GenerationParams?: string;
  /** 裁判模型打分模板内容 */
  JudgeTemplateContent?: string;
  /** 调用裁判员模型的SystemPrompt */
  SystemPrompt?: string;
  /** 如果用户从页面创建，本字段记录了打分模板是从哪个内置/自定义打分模板创建的 */
  TemplateId?: string;
}

/** 裁判模型打分详情 */
declare interface JudgeModelDetail {
  /** Prompt输入 */
  Prompt?: string;
  /** 对应需求单区域3节点1的“模型评价” */
  Response?: string;
  /** 错误信息 */
  Error?: string;
  /** 裁判模型名称 */
  JudgeName?: string;
}

/** 打分模板输入提示 */
declare interface JudgeTemplateHint {
  /** 提示字段 */
  Hint?: string;
  /** 提示描述 */
  Description?: string;
}

/** 裁判模型打分模板信息 */
declare interface JudgeTemplateInfo {
  /** 名称 */
  Name?: string;
  /** 打分模板ID */
  TemplateId?: string;
  /** 模板类型 */
  NodeType?: string;
  /** 模板内容 */
  Content?: string;
}

/** 模型的回答与打分详情 */
declare interface JudgedDetail {
  /** 待评测模型的输入，JSON字符串。例如：```json{ "messages":[ {"role":"system","content":"xxx"}, {"role":"user","content":"1+1=?"}, {"role":"assistant","content":"2"}, {"role":"user","content":"1+2=?"}, {"role":"assistant","content":"3"}], "seed":123}``` */
  Request?: string;
  /** 裁判模型打分详情 */
  PipelineDetailedResults?: PipelineDetailedResults;
  /** 待评测模型的回答，JSON字符串列表 */
  Responses?: string[];
}

/** 指标 */
declare interface JudgedMetric {
  /** 指标名 */
  Name?: string;
  /** 指标值 */
  Value?: number;
  /** 值是否无效 */
  IsInvalid?: boolean;
  /** 单位 */
  Unit?: string;
}

/** 指标和权重 */
declare interface JudgedMetricAndWeight {
  /** 模型在该数据集下的一个评测指标 */
  Metric?: JudgedMetric;
  /** 该指标的权重 */
  Weight?: number;
}

/** 描述label详细信息 */
declare interface LabelValue {
  /** 标签名称 */
  LabelName: string;
  /** 标签的颜色 */
  LabelColor: string;
}

/** 本地磁盘信息 */
declare interface LocalDisk {
  /** 节点ID */
  InstanceId: string | null;
  /** 本地路径 */
  LocalPath?: string | null;
}

/** 本地磁盘规格 */
declare interface LocalDiskType {
  /** 本地磁盘类型。 */
  Type?: string;
  /** 本地磁盘属性。 */
  PartitionType?: string;
  /** 本地磁盘最小值。 */
  MinSize?: number;
  /** 本地磁盘最大值。 */
  MaxSize?: number;
  /** 购买时本地盘是否为必选。取值范围：REQUIRED：表示必选OPTIONAL：表示可选。 */
  RequiredLength?: string;
  /** 购买时本地盘是否为必选。取值范围：REQUIRED：表示必选OPTIONAL：表示可选。 */
  Required?: string;
}

/** 日志配置 */
declare interface LogConfig {
  /** 日志需要投递到cls的日志集 */
  LogsetId: string | null;
  /** 日志需要投递到cls的主题 */
  TopicId: string | null;
}

/** 单条日志数据结构 */
declare interface LogIdentity {
  /** 单条日志的ID */
  Id?: string | null;
  /** 单条日志的内容 */
  Message?: string | null;
  /** 这条日志对应的Pod名称 */
  PodName?: string | null;
  /** 日志的时间戳（RFC3339格式的时间字符串） */
  Timestamp?: string | null;
  /** 日志上报请求包的ID */
  PkgId?: string;
  /** 请求包内日志的ID */
  PkgLogId?: string;
}

/** 评测日志参数 */
declare interface LogParam {
  /** 查询用字段 */
  Service?: string | null;
  /** 查询用字段 */
  ServiceId?: string | null;
  /** 查询用字段 */
  InstanceType?: string | null;
  /** 查询用字段 */
  InstanceId?: string | null;
  /** 查询起始时间 */
  StartTime?: string | null;
}

/** CLS 日志数据拉取配置 */
declare interface LogPullConfig {
  /** 拉取方式 */
  PullMode?: string;
  /** 跨账号拉取配置 【后端校验】 PullMode == CROSS_ACCOUNT 时必填 */
  CrossAccountConfig?: CrossAccountConfig;
  /** 日志时间范围起始，RFC3339 格式，如 2026-04-01T10:00:00+08:00 */
  LogStartTime?: string;
  /** 日志时间范围结束，RFC3339 格式，如 2026-04-01T11:00:00+08:00 */
  LogEndTime?: string;
  /** 筛选条件，JSON 格式的字符串，用于过滤需要拉取的日志 */
  FilterQuery?: string;
  /** 日志集 ID（CLS LogSet） */
  LogSetId?: string;
  /** 日志主题 ID（CLS LogTopic） */
  LogTopicId?: string;
  /** 拉取到的日志总条数 */
  LogTotalNumber?: string;
  /** CLS 日志所在地域（如 'ap-guangzhou' 广州、'ap-shanghai' 上海） */
  Region?: string;
}

/** CLS 日志数据回放模式配置 */
declare interface LogReplayConfig {
  /** 预热比例，范围 [0, 1]，例如 0.1 表示用前 10% 的回放数据进行预热 */
  WarmupRatio?: number;
  /** 回放模式 "BY_TIMESTAMP": 按时间戳回放，按日志原始时间间隔还原真实流量节奏 "BY_CONCURRENCY": 多并发回放，以固定并发回放日志请求 "BY_SESSION_ID": 按 session id 回放，按会话粒度组织并回放请求 */
  ReplayMode?: string;
  /** 数据集中 session id 对应的字段名 */
  SessionIdField?: string;
  /** 数据集中时间戳对应的字段名 */
  TimestampField?: string;
  /** 数据集中请求体对应的字段名 */
  RequestBodyField?: string;
  /** 并发上限 */
  MaxConcurrency?: number;
  /** 终止条件 */
  StoppingCondition?: EvaluationStoppingCondition;
  /** 动态控制并发的配置，JSON 格式的字符串 根据运行时指标动态调整并发，目前仅支持 ttft、tpm 两类指标，填写示例：{"ttft": 2.0, "tpm": 100000} */
  DynamicConcurrencyControl?: string;
}

/** 物料信息 */
declare interface MaterialInfo {
  /** 存储类型 */
  StorageType?: string | null;
  /** Cos存储信息 */
  CosPathInfo?: CosPathInfo | null;
  /** 物料名，支持Code、Model */
  MaterialName?: string | null;
  /** 物料类型，支持PreSet(预置)、 Custom(自定义) */
  MaterialType?: string | null;
  /** 训练任务挂载路径 */
  MountPath?: string | null;
}

/** 空间成员信息 */
declare interface MemberInfo {
  /** 超管成员列表 */
  SuperAdmins?: UserBriefInfo[] | null;
  /** 空间内管理员列表 */
  Admins?: UserBriefInfo[] | null;
}

/** 对话输入内容 */
declare interface Message {
  /** 角色名。支持三个角色：system、user、assistant，其中system仅开头可出现一次，也可忽略。 */
  Role: string;
  /** 对话输入内容。 */
  Content?: string;
  /** 多模态对话输入内容，Content与MultiModalContents两者只需要填写其中一个即可，当对话中包含多模态对话信息时，则填写本参数 */
  MultiModalContents?: MultiModalContent[];
}

/** 多并发模式，在模型下，选指标的哪个并发作为最终结果 */
declare interface MetricConcurrencyConfig {
  /** 指标名 */
  Name?: string;
  /** 选定的并发数 */
  Concurrency?: number;
}

/** 指标数据 */
declare interface MetricData {
  /** 训练任务id */
  TaskId: string;
  /** 时间戳.unix timestamp,单位为秒 */
  Timestamp?: number | null;
  /** 用户uin */
  Uin?: string | null;
  /** 本次上报数据所处的训练周期数。 */
  Epoch?: number | null;
  /** 本次上报数据所处的训练迭代次数。 */
  Step?: number | null;
  /** 训练停止所需的迭代总数。 */
  TotalSteps?: number | null;
  /** 数据点。数组元素为不同指标的数据。数组长度不超过10。 */
  Points?: DataPoint[] | null;
}

/** 评测指标简介 */
declare interface MetricIntro {
  /** 指标名称 */
  Name?: string;
  /** 指标简介 */
  Description?: string;
  /** 指标单位 */
  Unit?: string;
}

/** 评测数据集-评测指标分数范围 */
declare interface MetricScoreRange {
  /** 评测指标名称 */
  Name?: string;
  /** 该评测指标下最小评分值 */
  Min?: number;
  /** 该评测指标下最大评分值 */
  Max?: number;
}

/** 评测复用指标的配置 */
declare interface MetricsReuseSpec {
  /** 评测ID */
  TaskId?: string;
  /** 评测名称 */
  TaskName?: string;
  /** 被复用的模型名称 */
  ModelName?: string;
  /** 被复用的数据集名称 */
  DatasetName?: string;
  /** 用户复用的指标 */
  Attachments?: EvaluationEventAttachment[];
  /** 性能评测复用：复用该任务下该模型的哪个压测配置（PerformanceEvaluationConfig.Name）的全部结果 */
  PerformanceEvaluationConfigName?: string;
}

/** 模型加速任务 */
declare interface ModelAccelerateTask {
  /** 模型加速任务ID */
  ModelAccTaskId?: string | null;
  /** 模型加速任务名称 */
  ModelAccTaskName?: string | null;
  /** 模型ID */
  ModelId?: string | null;
  /** 模型名称 */
  ModelName?: string | null;
  /** 模型版本 */
  ModelVersion?: string | null;
  /** 模型来源 */
  ModelSource?: string | null;
  /** 优化级别 */
  OptimizationLevel?: string | null;
  /** 任务状态 */
  TaskStatus?: string | null;
  /** input节点个数 */
  ModelInputNum?: number | null;
  /** input节点信息 */
  ModelInputInfos?: ModelInputInfo[] | null;
  /** GPU型号 */
  GPUType?: string | null;
  /** 计费模式 */
  ChargeType?: string | null;
  /** 加速比 */
  Speedup?: string | null;
  /** 模型输入cos路径 */
  ModelInputPath?: CosPathInfo | null;
  /** 模型输出cos路径 */
  ModelOutputPath?: CosPathInfo | null;
  /** 错误信息 */
  ErrorMsg?: string | null;
  /** 算法框架 */
  AlgorithmFramework?: string | null;
  /** 排队个数 */
  WaitNumber?: number | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 任务进度 */
  TaskProgress?: number | null;
  /** 模型格式 */
  ModelFormat?: string | null;
  /** 模型Tensor信息 */
  TensorInfos?: string[] | null;
  /** 模型专业参数 */
  HyperParameter?: HyperParameter | null;
  /** 加速引擎版本 */
  AccEngineVersion?: string | null;
  /** 标签 */
  Tags?: Tag[] | null;
  /** 优化模型是否已保存到模型仓库 */
  IsSaved?: boolean | null;
  /** SAVED_MODEL保存时配置的签名 */
  ModelSignature?: string | null;
  /** 是否是QAT模型 */
  QATModel?: boolean | null;
  /** 加速引擎对应的框架版本 */
  FrameworkVersion?: string | null;
  /** 模型版本ID */
  ModelVersionId?: string | null;
  /** 资源组id */
  ResourceGroupId?: string | null;
  /** 资源组名称 */
  ResourceGroupName?: string | null;
}

/** 优化模型版本列表 */
declare interface ModelAccelerateVersion {
  /** 模型id */
  ModelId: string | null;
  /** 优化模型版本id */
  ModelVersionId: string | null;
  /** 优化任务id */
  ModelJobId: string | null;
  /** 优化任务名称 */
  ModelJobName: string | null;
  /** 优化后模型版本 */
  ModelVersion: string | null;
  /** 加速比 */
  SpeedUp: string | null;
  /** 模型来源/任务名称/任务版本 */
  ModelSource: ModelSource | null;
  /** 模型cos路径 */
  CosPathInfo: CosPathInfo | null;
  /** 创建时间 */
  CreateTime: string | null;
  /** 模型规范 */
  ModelFormat: string | null;
  /** 状态 */
  Status: string | null;
  /** 进度 */
  Progress: number | null;
  /** 错误信息 */
  ErrorMsg: string | null;
  /** GPU类型 */
  GPUType: string | null;
  /** 模型cos路径 */
  ModelCosPath: CosPathInfo | null;
}

/** 模型-数据集-指标 */
declare interface ModelDatasetMetrics {
  /** 评测集索引，从1开始 */
  DatasetIndex?: number;
  /** 该模型在该数据集上的分数 */
  DatasetScore?: number;
  /** 该分数是否无效 */
  IsScoreInvalid?: boolean;
  /** 这个评测集占模型总分的权重，0~1的数字 */
  DatasetWeight?: number;
  /** 该模型在该数据集下的所有指标和权重 */
  MetricsAndWeights?: JudgedMetricAndWeight[];
  /** 失败的错误码 */
  FailureCode?: string;
  /** 失败的错误信息 */
  FailureReason?: string;
  /** 透传对应模型、对应数据集的（Subject 为 `MODEL_DATASET`） Event 的 Status */
  Status?: string;
  /** 数据集名称 */
  DatasetName?: string;
  /** 数据集类型 */
  DatasetType?: string;
}

/** 模型描述信息 */
declare interface ModelInfo {
  /** 模型版本id, DescribeTrainingModelVersion查询模型接口时的id自动学习类型的模型填写自动学习的任务id */
  ModelVersionId: string;
  /** 模型id */
  ModelId?: string;
  /** 模型名 */
  ModelName?: string;
  /** 模型版本 */
  ModelVersion?: string;
  /** 模型来源 */
  ModelSource?: string;
  /** cos路径信息 */
  CosPathInfo?: CosPathInfo;
  /** GooseFSx的配置，ModelSource为GooseFSx时有效 */
  GooseFSx?: GooseFSx | null;
  /** 模型对应的算法框架，预留 */
  AlgorithmFramework?: string | null;
  /** 默认为 NORMAL, 已加速模型: ACCELERATE, 自动学习模型 AUTO_ML */
  ModelType?: string | null;
  /** 模型格式 */
  ModelFormat?: string | null;
  /** 是否为私有化大模型 */
  IsPrivateModel?: boolean | null;
  /** 模型的类别 多模态MultiModal, 文本大模型 LLM */
  ModelCategory?: string;
  /** 数据源的配置 */
  PublicDataSource?: PublicDataSourceFS;
}

/** 模型输入信息 */
declare interface ModelInputInfo {
  /** input数据类型FIXED：固定RANGE：浮动 */
  ModelInputType: string | null;
  /** input数据尺寸 */
  ModelInputDimension: string[] | null;
}

/** 模型名为的模型，指标选哪些并发作为最终结果 */
declare interface ModelMetricConclusionConfig {
  /** 模型名称 */
  ModelName?: string;
  /** 该模型下的压测配置结论 */
  ModelPerfConfigList?: ModelPerfConfig[];
}

/** 模型的指标 */
declare interface ModelMetrics {
  /** 模型索引，从1开始 */
  ModelIndex?: number;
  /** 该模型在所有数据集下的所有指标 */
  DatasetScores?: ModelDatasetMetrics[];
  /** 模型的分数 */
  ModelScore?: number;
  /** 该分数是否**无效** */
  IsScoreInvalid?: boolean;
  /** 模型名称 */
  ModelName?: string;
  /** 模型完成第一个评测集的时间 */
  FirstCompletionTime?: string;
}

/** 性能评测中模型的压测配置结论 */
declare interface ModelPerfConfig {
  /** 压测配置名称，对应 PerformanceEvaluationConfig.Name */
  ConfigName?: string;
  /** 各指标选定的并发 */
  MetricConcurrencyConfigList?: MetricConcurrencyConfig[];
}

/** ModelProgress */
declare interface ModelProgress {
  /** 模型 */
  Model?: EvalModel | null;
  /** 已标注数量 */
  ScoredCount?: number | null;
  /** 总数 */
  TotalCount?: number | null;
  /** 人工标注得分 */
  Score?: number | null;
}

/** 评测在线服务API调用信息 */
declare interface ModelServiceAPIInfo {
  /** 服务组ID */
  ServiceGroupId?: string;
  /** 服务组名称 */
  ServiceGroupName?: string;
  /** 服务ID */
  ServiceId?: string;
  /** 服务版本 */
  ServiceVersion?: string;
  /** URL前缀 */
  URLPrefix?: string;
  /** 路径后缀 */
  PathSuffix?: string;
  /** 鉴权Token */
  AuthToken?: string;
}

/** 模型来源 */
declare interface ModelSource {
  /** 来源 */
  Source: string | null;
  /** 来源任务名称 */
  JobName: string | null;
  /** 来源任务版本 */
  JobVersion: string | null;
  /** 来源任务id */
  JobId: string | null;
  /** 模型名称 */
  ModelName: string | null;
  /** 算法框架 */
  AlgorithmFramework: string | null;
  /** 训练偏好 */
  TrainingPreference: string | null;
  /** 推理环境来源，SYSTEM/CUSTOM */
  ReasoningEnvironmentSource: string | null;
  /** 推理环境 */
  ReasoningEnvironment: string | null;
  /** 推理环境id */
  ReasoningEnvironmentId: string | null;
  /** 自定义推理环境 */
  ReasoningImageInfo: ImageInfo | null;
}

/** 数据源挂载配置 */
declare interface MountConfigureInfo {
  /** 数据源的相对路径，支持<@subaccount>这样的占位符 */
  WorkDir?: string;
}

/** 挂载的实例列表 */
declare interface MountInstanceInfo {
  /** 类型英文名 */
  Type?: string;
  /** 存储实例ID */
  StorageId?: string;
  /** 存储实例名称 */
  StorageName?: string;
  /** 状态枚举值：0： 可挂载（正常）1： 不可挂载（挂载限制）2： 不可挂载（存储配置关闭） */
  Status?: number;
  /** 额外配置 */
  ExtraConf?: StorageExtraConf | null;
}

/** 挂载限制 */
declare interface MountLimitInfo {
  /** 数据源类型英文名 */
  Type?: string;
  /** 数据源所属存储实例ID */
  StorageId?: string;
  /** 数据源所属存储实例名称 */
  StorageName?: string;
  /** 限制开关是否开启，只有开启时才有限制 */
  LimitMount?: boolean;
  /** 创建者uin */
  Creator?: string;
  /** 创建者名称 */
  CreatorName?: string;
  /** 创建时间, 格式为yyyy-mm-ddThh:mm:ssZ */
  CreateTime?: string;
  /** 更新时间, 格式为yyyy-mm-ddThh:mm:ssZ */
  UpdateTime?: string;
  /** 额外配置 */
  ExtraConf?: StorageExtraConf | null;
}

/** 多模态对话内容,支持图片与文字信息 */
declare interface MultiModalContent {
  /** 对话类型，text表示文本对话内容，image_url表示图片对话内容 */
  Type: string;
  /** 文本对话内容，当Type为text时需要填写该值 */
  Text?: string;
  /** 图片对话内容，当Type为image_url时需要填写该值 */
  ImageUrl?: ImageUrl;
}

/** 类型NotebookDetail */
declare interface NotebookDetail {
  /** notebook ID */
  Id?: string;
  /** notebook 名称 */
  Name?: string;
  /** 生命周期脚本 */
  LifecycleScriptId?: string | null;
  /** Pod-Name */
  PodName?: string | null;
  /** Update-Time */
  UpdateTime?: string;
  /** 是否访问公网 */
  DirectInternetAccess?: boolean;
  /** 预付费专用资源组 */
  ResourceGroupId?: string | null;
  /** 标签配置 */
  Tags?: Tag[] | null;
  /** 是否自动停止 */
  AutoStopping?: boolean;
  /** 其他GIT存储库，最多3个，单个长度不超过512字符 */
  AdditionalCodeRepoIds?: string[] | null;
  /** 自动停止时间，单位小时 */
  AutomaticStopTime?: number | null;
  /** 资源配置 */
  ResourceConf?: ResourceConf;
  /** 默认GIT存储库，长度不超过512字符 */
  DefaultCodeRepoId?: string;
  /** 训练输出 */
  EndTime?: string | null;
  /** 是否上报日志 */
  LogEnable?: boolean;
  /** 日志配置 */
  LogConfig?: LogConfig | null;
  /** VPC ID */
  VpcId?: string | null;
  /** 子网ID */
  SubnetId?: string | null;
  /** 任务状态 */
  Status?: string;
  /** 运行时长 */
  RuntimeInSeconds?: number | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 训练开始时间 */
  StartTime?: string | null;
  /** 计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中 */
  ChargeStatus?: string | null;
  /** 是否ROOT权限 */
  RootAccess?: boolean;
  /** 计贺金额信息，eg:2.00元/小时 */
  BillingInfos?: string[] | null;
  /** 存储卷大小 （单位时GB，最小10GB，必须是10G的倍数） */
  VolumeSizeInGB?: number | null;
  /** 失败原因 */
  FailureReason?: string | null;
  /** 计算资源付费模式 (- PREPAID：预付费，即包年包月 - POSTPAID_BY_HOUR：按小时后付费) */
  ChargeType?: string;
  /** 后付费资源规格说明 */
  InstanceTypeAlias?: string | null;
  /** 预付费资源组名称 */
  ResourceGroupName?: string | null;
  /** 存储的类型。取值包含： FREE: 预付费的免费存储 CLOUD_PREMIUM： 高性能云硬盘 CLOUD_SSD： SSD云硬盘 CFS: CFS存储，包含NFS和turbo */
  VolumeSourceType?: string | null;
  /** CFS存储的配置 */
  VolumeSourceCFS?: CFSConfig | null;
  /** 数据配置 */
  DataConfigs?: DataConfig[] | null;
  /** notebook 信息 */
  Message?: string | null;
  /** 数据源来源，eg：WeData_HDFS */
  DataSource?: string | null;
  /** 镜像信息 */
  ImageInfo?: ImageInfo;
  /** 镜像类型 */
  ImageType?: string | null;
  /** SSH配置 */
  SSHConfig?: SSHConfig | null;
  /** GooseFS存储配置 */
  VolumeSourceGooseFS?: GooseFS | null;
  /** 告警信息 */
  Warnings?: Warning[] | null;
  /** 子用户ID */
  SubUin?: string;
  /** 调度节点ID */
  ResourceGroupInstanceId?: string;
  /** 子用户名称 */
  SubUinName?: string;
  /** 任务实例创建时间 */
  JobCreateTime?: string;
  /** Appid */
  AppId?: string | null;
  /** 自定义环境变量 */
  Envs?: EnvVar[] | null;
  /** 自定义端口暴露 */
  ExposePortConfig?: ExposePortConfig;
  /** 系统盘信息 */
  SystemDiskConfig?: SystemDiskConfig;
  /** 项目ID */
  TiProjectId?: string;
  /** 描述 */
  Description?: string | null;
  /** Isaac Sim GUI 配置 */
  IsaacSimConfig?: IsaacSimConfig;
  /** 运行记录列表 */
  RunRecords?: NotebookRunRecord[];
  /** 最后操作者信息 */
  LatestOperatorInfo?: OperatorInfo;
  /** Worker配置 */
  WorkerConfig?: WorkerConfig;
  /** 是否有 worker 实例 */
  HasWorkerInstance?: boolean;
  /** 错误标题说明 */
  FailureTitle?: string;
  /** 发生错误的实例 ID */
  FailureInstanceIds?: string[];
  /** 开发机调度策略 */
  SchedulePolicy?: NotebookSchedulePolicy;
  /** 开始排队时间 */
  StartScheduleTime?: string;
  /** 资源供应属性 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

/** 开发机单次运行记录 */
declare interface NotebookRunRecord {
  /** 执行ID (Job 实例ID) */
  InstanceId?: string;
  /** 运行开始时间 */
  StartTime?: string | null;
  /** 结束时间 */
  EndTime?: string | null;
  /** 停止原因 */
  StopReason?: string | null;
  /** Job 状态 */
  Status?: string | null;
}

/** 开发机调度策略 */
declare interface NotebookSchedulePolicy {
  /** 优先级，取值 p0~p9，p0 最高。只在 EnableQueue=true 时生效；不传就用资源组的默认优先级 */
  PriorityClass?: string;
  /** 资源组资源不足时是否排队。true：进入排队中（Pending）等待调度；false：直接失败。只支持包年包月，默认 false */
  EnableQueue?: boolean;
}

/** Notebook列表元素 */
declare interface NotebookSetItem {
  /** notebook ID */
  Id?: string;
  /** notebook 名称 */
  Name?: string;
  /** 计费模式 */
  ChargeType?: string;
  /** 资源配置 */
  ResourceConf?: ResourceConf;
  /** 预付费资源组 */
  ResourceGroupId?: string | null;
  /** 存储卷大小 */
  VolumeSizeInGB?: number | null;
  /** 计费金额信息，eg：2.00元/小时 (for后付费) */
  BillingInfos?: string[] | null;
  /** 标签配置 */
  Tags?: Tag[] | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 启动时间 */
  StartTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string;
  /** 运行时间 */
  RuntimeInSeconds?: number | null;
  /** 计费状态 */
  ChargeStatus?: string | null;
  /** 状态 */
  Status?: string;
  /** 错误原因 */
  FailureReason?: string | null;
  /** 结束时间 */
  EndTime?: string | null;
  /** Pod名称 */
  PodName?: string | null;
  /** 后付费资源规格名称 */
  InstanceTypeAlias?: string | null;
  /** 预付费资源组名称 */
  ResourceGroupName?: string | null;
  /** 是否自动终止 */
  AutoStopping?: boolean;
  /** 自动停止时间 */
  AutomaticStopTime?: number | null;
  /** 存储的类型。取值包含： FREE: 预付费的免费存储 CLOUD_PREMIUM： 高性能云硬盘 CLOUD_SSD： SSD云硬盘 CFS: CFS存储，包含NFS和turbo */
  VolumeSourceType?: string | null;
  /** CFS存储的配置 */
  VolumeSourceCFS?: CFSConfig | null;
  /** notebook 信息 */
  Message?: string | null;
  /** notebook用户类型 */
  UserTypes?: string[] | null;
  /** SSH配置 */
  SSHConfig?: SSHConfig | null;
  /** GooseFS存储配置 */
  VolumeSourceGooseFS?: GooseFS | null;
  /** 子用户ID */
  SubUin?: string | null;
  /** 子用户名称 */
  SubUinName?: string;
  /** AppId */
  AppId?: string | null;
  /** 容器服务暴露端口配置 */
  ExposePortConfig?: ExposePortConfig;
  /** 描述 */
  Description?: string | null;
  /** 操作者信息 */
  LatestOperatorInfo?: OperatorInfo;
  /** 预付费专用资源组 */
  ResourceGroupInstanceId?: string;
}

/** 用于表示百分比或数量 */
declare interface NumOrPercent {
  /** Num,Percent ,分别表示数量和百分比，默认为 Num */
  Type?: string;
  /** 数值 */
  Value?: number;
}

/** Evaluation */
declare interface ObjectiveEvaluation {
  /** 任务ID */
  TaskId?: string | null;
  /** 评测名称 */
  Name?: string | null;
  /** 进度 */
  Progress?: number | null;
  /** 状态 */
  Status?: string | null;
  /** 失败原因 */
  FailureReason?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 计费与资源 */
  ChargeType?: string | null;
  /** 计费与资源 */
  ResourceGroupId?: string | null;
  /** 计费与资源 */
  Resources?: ResourceInfo | null;
  /** 资源类型 */
  InstanceType?: string | null;
  /** 资源组名称 */
  ResourceGroupName?: string | null;
  /** 错误码 */
  FailureCode?: string | null;
  /** 计费信息 */
  BillingInfo?: string | null;
  /** 计费状态 */
  BusinessStatus?: string | null;
  /** 评测的模型列表 */
  Models?: EvalModel[] | null;
  /** 评测集 */
  Datasets?: SimpleCFSConfig[] | null;
  /** 评测的开源数据集 */
  EvaluationSuites?: string[] | null;
  /** 标签 */
  Tags?: Tag[] | null;
  /** 资源组类型 */
  ResourceGroupSWType?: string;
  /** 已运行时长（秒） */
  DurationInSeconds?: number;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** Uin */
  Uin?: string;
  /** SubUin */
  SubUin?: string;
  /** SubUinName */
  SubUinName?: string;
  /** Region */
  Region?: string;
  /** 评测进度详情 */
  Events?: ObjevalEvent[];
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** TRAIN */
  CreateSource?: string;
  /** 评测进度 */
  JudgingProgress?: number;
  /** 模型第一个评测集完成的时间 */
  FirstCompletionTime?: string;
  /** 评测模式 */
  Mode?: string;
  /** 评测脚本资源 */
  JobResource?: EvaluationResource;
  /** 评测模板，当 Mode == EVALUATION_TEMPLATE 时返回 */
  EvaluationTemplate?: EvaluationTemplate;
  /** 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致 */
  MainTaskId?: string;
  /** 逻辑任务内的执行序号，从 1 开始 */
  ExecutionSeq?: number;
  /** 本次 execution 进入终态的时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** 是否为该逻辑任务下最新 execution（冗余展示字段） */
  IsLatest?: boolean;
  /** 同逻辑任务下全部 execution 摘要；仅当列表请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前） */
  ExecutionRecords?: ExecutionRecord[] | null;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 资源所属工作空间 ID，默认空间为 "0" */
  TiProjectId?: string;
}

/** 自动评测复用候选 */
declare interface ObjectiveEvaluationReuseCandidate {
  /** 逻辑任务 ID */
  MainTaskId?: string;
  /** 执行记录 ID（execution id） */
  TaskId?: string;
  /** 逻辑任务名称 */
  TaskName?: string;
  /** 命中的模型名 */
  ModelName?: string;
  /** 命中的数据集名 */
  DatasetName?: string;
  /** execution 状态 */
  Status?: string;
  /** execution 创建时间，RFC3339 */
  CreateTime?: string;
  /** execution 完成时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** execution 序号 */
  ExecutionSeq?: number;
  /** 是否为当前逻辑任务的最新 execution */
  IsLatest?: boolean;
  /** 该 execution 在该模型和数据集下可复用的指标 */
  Attachments?: EvaluationEventAttachment[] | null;
}

/** ObjectiveMetric */
declare interface ObjectiveMetric {
  /** 数据集文件路径 */
  DatasetFilepath?: string | null;
  /** 指标名称 */
  Name?: string | null;
  /** 指标值 */
  Value?: number | null;
  /** 客观评测集 */
  EvaluationSuite?: string | null;
  /** 指标单位 */
  Unit?: string | null;
}

/** 客观评测对比表格数据点 */
declare interface ObjevalCompMetric {
  /** 当前数据是哪个任务评出来的（ID） */
  TaskId?: string | null;
  /** 当前数据是哪个任务评出来的（任务名） */
  TaskName?: string | null;
  /** 当前数据是任务的哪个模型评出来的：行名 */
  Model?: EvalModel | null;
  /** 当前数据是任务的哪个开源数据集评出来的：列名 */
  EvaluationSuite?: string | null;
  /** 当前数据的值 */
  Value?: number | null;
}

/** 客观评测对比数据 */
declare interface ObjevalCompResult {
  /** 当前是哪个指标对应的数据 */
  MetricName?: string | null;
  /** 客观评测对比表格数据点 */
  ObjevalCompMetrics?: ObjevalCompMetric[] | null;
}

/** 评测详细进度 */
declare interface ObjevalEvent {
  /** // Subject 事件主题：// MODEL_DEPLOYMENT: 模型部署 -> 列表页// MODEL: 评测当前模型 -> 结果页// MODEL_DATASET: 评测当前数据集 -> 列表页 + 结果页 */
  Subject?: string;
  /** 状态 */
  Status?: string;
  /** 关于哪个模型（从 1 开始） */
  ModelIndex?: number;
  /** 关于哪个评测集（从 1 开始） */
  DatasetIndex?: number;
  /** 进度的总量 */
  TotalCount?: number;
  /** 进度的已完成量 */
  FinishedCount?: number;
  /** 事件开始时间 */
  StartTime?: string;
  /** 事件结束时间 */
  EndTime?: string;
  /** 已持续时长（秒） */
  DurationInSeconds?: number;
  /** 预估剩余时长（秒） */
  RemainingDurationInSeconds?: number;
  /** 评测时间附属信息 */
  Attachments?: EvaluationEventAttachment[];
  /** 评测集 */
  Dataset?: SimpleCFSConfig;
  /** 客观评测用户自定义评测集裁判员模型打分进度 */
  JudgedCount?: number;
  /** 推理失败数量 */
  InferenceFailureCount?: number;
  /** 打分失败数量 */
  JudgingFailureCount?: number;
  /** 评测运行的模式 */
  JobMode?: string;
  /** 评测相关的模型 */
  Model?: EvalModel;
  /** 失败原因错误码；Status 为 PENDING 时可能承载排队原因对应的错误码；空字符串表示无 */
  FailureCode?: string;
  /** 失败原因；Status 为 PENDING 时可能承载排队原因；空字符串表示无 */
  FailureReason?: string;
}

/** 操作者信息 */
declare interface OperatorInfo {
  /** 操作者子账号 UIN */
  SubUin?: string;
  /** 操作者子账号名称 */
  SubUinName?: string;
  /** 是否为平台操作 */
  IsPlatformOperator?: boolean;
  /** 操作类型 */
  OperationType?: string;
}

/** 键值对 */
declare interface Option {
  /** 指标名 */
  Name: string;
  /** 指标值 */
  Value: number;
}

/** 单个模型在单个压测配置下的评测结果 */
declare interface PerformanceConfigMetrics {
  /** 压测配置名称 */
  ConfigName?: string;
  /** 该配置下的评测状态枚举值：COMPLETED： 配置任务完成 */
  Status?: string;
  /** 失败时的错误码 */
  FailureCode?: string;
  /** 失败后的详细错误信息 */
  FailureReason?: string;
  /** 该配置的评测模式枚举值：CONCURRENCY_TEST： 多并发压测 */
  Mode?: string;
  /** 各阶段（并发数/梯度）的指标结果 */
  StageMetrics?: PerformanceStageMetrics[];
  /** 配置压测执行时长 */
  DurationInSeconds?: number;
  /** 仅 LOG_REPLAY 模式有值：本次回放结果与 CLS 原始日志记录值的聚合对比 */
  ReplayComparison?: ReplayComparison;
}

/** 模型性能评测任务结构体 */
declare interface PerformanceEvaluation {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  Name?: string;
  /** 模型配置 */
  Models?: EvalModel[];
  /** 任务描述 */
  Description?: string;
  /** 压测配置 */
  PerformanceEvaluationConfigList?: PerformanceEvaluationConfig[];
  /** 任务资源 */
  JobResource?: EvaluationResource;
  /** 评测配置模版ID */
  EvaluationTemplateId?: string;
  /** 评测状态枚举值：FAILED： 评测失败 */
  Status?: string;
  /** 运行时长单位：秒 */
  DurationInSeconds?: number;
  /** 失败原因 */
  FailureReason?: string;
  /** 失败错误码 */
  FailureCode?: string;
  /** 创建时间参数格式：2026-04-23 12:23:10 */
  CreateTime?: string;
  /** 更新时间参数格式：2026-04-23 12:23:10 */
  UpdateTime?: string;
  /** 评测事件详情 */
  Events?: ObjevalEvent[];
  /** 日志查询参数 */
  LogParams?: LogParam[];
  /** 用户uin */
  Uin?: string;
  /** 用户subuin */
  SubUin?: string;
  /** 用户subuin名称 */
  SubUinName?: string;
  /** 地域 */
  Region?: string;
  /** 评测模式枚举值：EVALUATION_TEMPLATE： 从评测模板创建 */
  Mode?: string;
  /** 计费详情 */
  BillingInfo?: string;
  /** 计费状态 */
  BusinessStatus?: string;
  /** 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致 */
  MainTaskId?: string;
  /** 逻辑任务内的执行序号，从 1 开始 */
  ExecutionSeq?: number;
  /** 本次 execution 进入终态的时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** 是否为该逻辑任务下最新 execution（冗余展示字段） */
  IsLatest?: boolean;
  /** 同逻辑任务下全部 execution 摘要；详情接口返回，列表仅当请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前） */
  ExecutionRecords?: ExecutionRecord[] | null;
}

/** 模型性能评测配置 */
declare interface PerformanceEvaluationConfig {
  /** 性能评测配置名称 */
  Name?: string;
  /** 性能评测模式 */
  Mode?: string;
  /** 多并发模式配置 */
  ConcurrencyTestConfig?: ConcurrencyTestConfig;
  /** 容量探测配置 */
  CapacityProbeConfig?: CapacityProbingConfig;
  /** 指标名列表 */
  ObservedMetrics?: string[];
  /** 评测集 */
  EvaluationSet?: EvaluationSet;
  /** 评测集来源 */
  DatasetSource?: string;
  /** Tokenizer路径 */
  TokenizerPath?: string;
  /** 推理超参 */
  InferenceParams?: string;
  /** CLS 日志数据回放模式配置 【后端校验】Mode = LOG_REPLAY 时必填 */
  LogReplayConfig?: LogReplayConfig;
}

/** 模型性能评测指标组 */
declare interface PerformanceEvaluationMetricGroup {
  /** 指标组名称，例如 `TTFT（首Token耗时）` */
  Name?: string;
  /** 指标简介，包含指标名、介绍和指标单位 */
  MetricIntros?: MetricIntro[];
}

/** 性能评测复用候选 */
declare interface PerformanceEvaluationReuseCandidate {
  /** 逻辑任务 ID */
  MainTaskId?: string;
  /** 执行记录 ID（execution id） */
  TaskId?: string;
  /** 逻辑任务名称 */
  TaskName?: string;
  /** 命中的模型名 */
  ModelName?: string;
  /** 命中的数据集名 */
  DatasetName?: string;
  /** execution 状态 */
  Status?: string;
  /** execution 创建时间，RFC3339 */
  CreateTime?: string;
  /** execution 完成时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** execution 序号 */
  ExecutionSeq?: number;
  /** 是否为当前逻辑任务的最新 execution */
  IsLatest?: boolean;
  /** 该 execution 在该模型和数据集下可复用的指标 */
  Metrics?: JudgedMetric[] | null;
}

/** 模型性能评测指标 */
declare interface PerformanceModelMetrics {
  /** 模型名称 */
  ModelName?: string;
  /** 该模型在各压测配置下的指标结果 */
  ConfigMetrics?: PerformanceConfigMetrics[];
}

/** 性能评测单个阶段（并发数/梯度）的评测结果 */
declare interface PerformanceStageMetrics {
  /** 并发数 */
  Concurrency?: number;
  /** 评测配置并发阶段下标 */
  StageIndex?: number;
  /** 评测状态枚举值：FAILED： 失败 */
  Status?: string;
  /** 性能指标列表 */
  Metrics?: JudgedMetric[];
  /** 时序数据 */
  TimeSeriesMetrics?: PerformanceTimeSeriesPoint[];
  /** 负载阶段 */
  Load?: number;
  /** 开始时间参数格式：2026-04-23 12:23:10 */
  StartTime?: string;
  /** 结束时间参数格式：2026-04-23 12:23:10 */
  EndTime?: string;
}

/** 性能评测时序数据点 */
declare interface PerformanceTimeSeriesPoint {
  /** 数据点时间戳，RFC3339 格式，如 `2026-04-01T10:00:30+08:00` */
  Timestamp?: string;
  /** 距离评测开始的秒数 */
  ElapsedSeconds?: number;
  /** 该时刻的各项指标值 */
  Metrics?: JudgedMetric[];
}

/** 有权限的资源组 */
declare interface PermissionResourceGroup {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 是否开启空间内编辑 */
  SpaceEditEnabled?: boolean;
}

/** 针对当前评测集、当前评测指标的某一条数据的打分详情 */
declare interface PipelineDetailedResults {
  /** 分数 */
  Score?: number;
  /** 裁判模型打分详情 */
  PipelineItemResults?: PipelineItemResult[];
}

/** 裁判模型打分阶段。之所以使用 Type 区别类型，而不是使用不同的数据结构，是为了便于算法人员批量配置。 */
declare interface PipelineItem {
  /** PREPROCESS 前处理 JUDGE_MODEL 裁判员模型POSTPROCESS 后处理 */
  Type?: string;
  /** （前处理/后处理的）脚本内容 */
  FileContent?: string;
  /** 裁判模型配置 */
  JudgeModel?: JudgeModel;
  /** 处理脚本模板ID */
  TemplateId?: string;
}

/** 针对当前评测集、当前评测指标的某一条数据的每个阶段处理过程 */
declare interface PipelineItemResult {
  /** Type 步骤类型- PREPROCESS： 前处理- JUDGE_MODEL：裁判模型打分- POSTPROCESS：后处理 */
  Type?: string;
  /** 前处理详情 */
  PreProcessDetail?: PreProcessDetail;
  /** 裁判模型打分详情 */
  JudgeModelDetail?: JudgeModelDetail;
  /** 后处理详情 */
  PostProcessDetail?: PostProcessDetail;
  /** 该结果是否是平台默认添加的步骤而产生的 */
  IsDefault?: boolean;
}

/** 可用区信息 */
declare interface Placement {
  /** 地域 */
  Zone?: string;
  /** 项目Id */
  ProjectIdSet?: string;
  /** 主机Id */
  HostIds?: string[];
  /** 主机ip */
  HostIp?: string;
  /** 项目Id */
  ProjectId?: string;
}

/** 平台镜像信息详情 */
declare interface PlatformImageInfo {
  /** 框架名 */
  Framework?: string | null;
  /** 镜像类型: ccr or tcr */
  ImageType?: string | null;
  /** 镜像地址 */
  ImageUrl?: string | null;
  /** TCR镜像示例所属地域 */
  RegistryRegion?: string | null;
  /** TCR镜像所属实例ID */
  RegistryId?: string | null;
  /** 镜像名称 */
  ImageName?: string | null;
  /** 镜像Id */
  ImageId?: string | null;
  /** 框架版本 */
  FrameworkVersion?: string | null;
  /** 支持的gpu列表 */
  SupportGpuList?: string[] | null;
  /** 描述信息 */
  Description?: string | null;
  /** 业务属性 */
  ExtraAttributes?: Attribute[] | null;
  /** 镜像适用场景Train/Inference/Notebook */
  ImageRange?: string[] | null;
  /** 是否支持分布式部署 */
  SupportDistributedDeploy?: boolean | null;
  /** 支持的地域 all(所有地域)/autonomous(自动驾驶地域)/general(通用地域) */
  RegionScope?: string | null;
}

/** Pod信息展示 */
declare interface Pod {
  /** pod名 */
  Name?: string | null;
  /** pod的唯一id */
  Uid?: string | null;
  /** 服务付费模式 */
  ChargeType?: string | null;
  /** pod的状态 */
  Phase?: string | null;
  /** pod的IP */
  IP?: string | null;
  /** pod的创建时间 */
  CreateTime?: string | null;
  /** 容器列表 */
  Containers?: Container | null;
  /** 容器列表 */
  ContainerInfos?: Container[] | null;
  /** 容器调用信息 */
  CrossTenantENIInfo?: CrossTenantENIInfo | null;
  /** 实例的状态信息 */
  Status?: string;
  /** 实例的开始调度时间 */
  StartScheduleTime?: string;
  /** 实例状态的补充信息 */
  Message?: string;
  /** 当前实例所在的节点 IP */
  NodeIP?: string;
  /** 当前实例所在节点id */
  NodeId?: string;
  /** 当时实例所属资源组 id */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 实例的资源占用信息 */
  ResourceInfo?: ResourceInfo;
}

/** 任务建模Pod信息 */
declare interface PodInfo {
  /** pod名 */
  Name?: string | null;
  /** pod的IP */
  IP?: string | null;
  /** pod状态枚举值：PENDING： 排队中RUNNING： 运行中SUCCEEDED： 已完成FAILED： 异常TERMINATING： 停止中TERMINATED： 已停止UNKNOWN： 未知 */
  Status?: string | null;
  /** pod启动时间 */
  StartTime?: string | null;
  /** pod结束时间 */
  EndTime?: string | null;
  /** pod资源配置 */
  ResourceConfigInfo?: ResourceConfigInfo | null;
  /** Pod所属任务的SubUin信息 */
  SubUin?: string | null;
}

/** SSH pod访问信息 */
declare interface PodSSHInfo {
  /** pod访问ip */
  Host?: string;
  /** pod ssh访问端口 */
  Port?: number;
  /** ssh访问命令 */
  LoginCommand?: string;
}

/** CLB 暴露端口信息，单个条目 */
declare interface PortElement {
  /** 任意符合条件字符串 */
  Name?: string | null;
  /** 容器服务监听端口号 */
  ServiceListenPort?: number | null;
  /** CLB监听暴露端口号 */
  PublicVisitPort?: number | null;
  /** 端口绑定状态 */
  BindStatus?: string;
  /** 协议 */
  Protocol?: string;
  /** 是否取消绑定 Clb */
  UnbindClb?: boolean;
}

/** 评测后处理步骤详情 */
declare interface PostProcessDetail {
  /** 结果 */
  Result?: string;
  /** 错误信息 */
  Error?: string;
}

/** 评测前处理步骤详情 */
declare interface PreProcessDetail {
  /** 结果 */
  Result?: string;
  /** 错误信息 */
  Error?: string;
}

/** CVM纳管前的预检查结果 */
declare interface PrecheckResult {
  /** CVM节点ID */
  CVMInstanceId?: string;
  /** 是否能被纳管，为true时RejectedInfo为空，为false的时候需要展示RejectedInfo中的信息 */
  Valid?: boolean;
  /** 被拒绝纳管的原因 */
  RejectedInfo?: RejectedInfo[];
}

/** 预加载文件 */
declare interface PreloadFileSource {
  /** 文件缓存 id */
  FileId?: string;
  /** 预加载文件类型 */
  PreloadFileType?: string;
}

/** 预制镜像详情 */
declare interface PresetImageInfo {
  /** 镜像id */
  ImageId?: string;
  /** 镜像仓库名称 */
  ImageRepo?: string;
  /** 镜像标签 */
  ImageTag?: string;
  /** 镜像url地址 */
  ImageUrl?: string;
  /** 镜像的大小 */
  ImageSize?: string;
  /** 镜像描述 */
  Description?: string;
  /** 适用模块 */
  ApplicableModuleList?: string[];
  /** 使用场景 */
  Scenario?: string;
  /** 框架名称 */
  Framework?: string;
  /** 框架版本 */
  FrameworkVersion?: string;
  /** 芯片类型 */
  ChipTypeList?: string[];
  /** 运行库版本 */
  ComputeLibVersion?: string;
  /** python版本 */
  PythonVersion?: string;
  /** 操作系统 */
  OS?: string;
  /** 运行库列表 */
  RuntimeLibList?: RuntimeLib[];
  /** 支持的gpu列表 */
  SupportGpuList?: string[];
  /** 扩展属性 */
  ExtraAttributeList?: Attribute[];
  /** 是否支持分布式部署 */
  SupportDistributedDeploy?: boolean;
  /** 是否最新稳定版本 */
  IsLatestStable?: boolean;
  /** 镜像的名称 */
  ImageName?: string;
  /** 镜像版本号（内部） */
  Version?: number;
  /** 录入时间参数格式：YYYY-MM-DDThh:mm:ssZ */
  CreateTime?: string;
  /** 更新时间参数格式：YYYY-MM-DDThh:mm:ssZ */
  UpdateTime?: string;
  /** 镜像类型枚举值：TCR： TCR类型的镜像 */
  ImageType?: string;
}

/** 私有连接信息 */
declare interface PrivateLinkInfo {
  /** 私有连接所在的VPCID */
  VpcId?: string | null;
  /** 私有连接所在的子网ID */
  SubnetId?: string | null;
  /** HTTP内网调用地址 */
  InnerHttpAddr?: string[] | null;
  /** HTTPS内网调用地址 */
  InnerHttpsAddr?: string[] | null;
  /** 私有连接状态 */
  State?: string | null;
  /** grpc内网调用地址 */
  InnerGrpcAddr?: string[];
  /** 创建者 UIN */
  CreatedBy?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 子用户名称 */
  SubUinName?: string;
}

/** 探针结构信息 */
declare interface Probe {
  /** 探针行为 */
  ProbeAction?: ProbeAction;
  /** 等待服务启动的延迟 */
  InitialDelaySeconds?: number;
  /** 轮询检查时间间隔 */
  PeriodSeconds?: number;
  /** 检查超时时长 */
  TimeoutSeconds?: number;
  /** 检测失败认定次数 */
  FailureThreshold?: number;
  /** 检测成功认定次数，就绪默认 3，存活/启动默认 1 */
  SuccessThreshold?: number;
}

/** 探针行为 */
declare interface ProbeAction {
  /** http get 行为 */
  HTTPGet?: HTTPGetAction;
  /** 执行命令检查 行为 */
  Exec?: ExecAction;
  /** tcp socket 检查行为 */
  TCPSocket?: TCPSocketAction;
  /** 探针类型，默认 HTTPGet，可选值：HTTPGet、Exec、TCPSocket */
  ActionType?: string;
}

/** PublicAlgo */
declare interface PublicAlgo {
  /** Llama3 系列模型 */
  GroupName?: string | null;
  /** llama_3_8b_chat-v1 */
  PublicAlgoVersionId?: string | null;
  /** v1 */
  Version?: string | null;
  /** llama_3_8b_chat */
  PublicAlgoGroupId?: string | null;
}

/** 公共算法版本信息 */
declare interface PublicAlgoVersion {
  /** 公共算法版本Id */
  PublicAlgoVersionId?: string | null;
  /** 对应的公共算法组Id */
  PublicAlgoGroupId?: string | null;
  /** 版本号 */
  Version?: string | null;
  /** 模型简介 */
  Introduction?: string | null;
  /** 预览信息 */
  PreviewInfo?: string | null;
  /** 预置训练镜像信息 */
  PresetTrainImageInfo?: ImageInfo | null;
  /** 预置训练代码信息 */
  PresetTrainCodeInfo?: MaterialInfo | null;
  /** 预置模型信息 */
  PresetModelInfo?: MaterialInfo | null;
  /** 是否已经被导入到我的算法 */
  IsImported?: boolean | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
  /** 默认训练资源规格 */
  DefaultResourceSpec?: ResourceSpec | null;
  /** 默认推理资源规格 */
  DefaultInferenceResourceSpec?: ResourceSpec | null;
  /** 是否支持直接部署推理服务 */
  SupportDeploy?: boolean | null;
  /** 内置训练数据集 */
  PresetTrainDataset?: MaterialInfo | null;
  /** 训练代码包下载路径 */
  TrainCodeDownloadUrl?: string | null;
  /** 内置数据下载路径 */
  TrainDataDownloadUrl?: string | null;
  /** 训练参数列表 */
  TrainParams?: TrainParam[] | null;
  /** 训练启动命令 */
  PresetTrainCodeStartCmd?: string | null;
  /** 是否非公开模型 */
  IsPrivateModel?: boolean | null;
  /** 各种设备下的训练镜像 */
  PresetTrainImageInfoList?: DeviceImageInfo[] | null;
  /** 各种设备下的推理镜像 */
  PresetInferenceImageInfoList?: DeviceImageInfo[] | null;
  /** 各种设备下的训练代码信息 */
  PresetTrainCodeInfoList?: DeviceMaterialInfo[] | null;
  /** 各种设备下的内置模型信息 */
  PresetModelInfoList?: DeviceMaterialInfo[] | null;
  /** 模型类别，比如LLM/MultiModal */
  ModelCategory?: string | null;
  /** 公共算法Id */
  PublicAlgoSeriesId?: string;
}

/** 公有云数据源结构 */
declare interface PublicDataSourceFS {
  /** 数据源id */
  DataSourceId?: string;
  /** 相对数据源子路径 */
  SubPath?: string;
}

/** RDMA配置 */
declare interface RDMAConfig {
  /** 是否开启RDMA */
  Enable?: boolean | null;
}

/** CVM节点被拒绝纳管的原因 */
declare interface RejectedInfo {
  /** CVM节点被拒绝纳管的原因类型 */
  Code?: string;
  /** CVM节点被拒绝纳管的具体原因信息 */
  Reason?: string;
}

/** cvm维修任务信息 */
declare interface RepairTaskInfo {
  /** 维修任务ID */
  TaskId?: string;
  /** 任务类型ID// - 101：实例运行隐患 // - 102：实例运行异常 // - 103：实例硬盘异常 // - 104：实例网络连接异常 // - 105：实例运行预警 // - 106：实例硬盘预警 // - 107：实例维护升级 */
  TaskTypeId?: number;
  /** 任务类型中文名 */
  TaskTypeName?: string;
  /** 任务创建时间 */
  CreateTime?: string;
  /** 任务详情 */
  TaskDetail?: string;
  /** 产品类型，支持取值： // // - CVM：云服务器 // - CDH：专用宿主机 // - CPM2.0：裸金属云服务器 */
  Product?: string;
}

/** LOG_REPLAY 回放结果与 CLS 原始日志的聚合对比 */
declare interface ReplayComparison {
  /** 扁平化的对比指标，Name 编码「<指标> <维度> <统计量>」，例如： "Output Tokens Diff P90"、"Latency Replay Mean"、"TTFT Reference Max" 指标：Output Tokens / Input Tokens / Latency / TTFT / TPOT / Cache Hit Rate 维度：Replay（回放）/ Reference（CLS 原始）/ Diff（差值） 统计量：Count / Mean / Min / Max / AbsMean（仅 Diff）/ P10 / P50 / P75 / P90 / P95 / P99 */
  Metrics?: JudgedMetric[] | null;
}

/** Notebook资源参数 */
declare interface ResourceConf {
  /** cpu 处理器资源, 单位为1/1000核 (for预付费) */
  Cpu?: number | null;
  /** memory 内存资源, 单位为1M (for预付费) */
  Memory?: number | null;
  /** gpu Gpu卡资源，单位为1/100卡，例如GpuType=T4时，1 Gpu = 1/100 T4卡 (for预付费) */
  Gpu?: number | null;
  /** GpuType 卡类型，参考资源组上对应的卡类型。eg: H800,A800,A100,T4,P4,V100等 (for预付费) */
  GpuType?: string | null;
  /** 计算规格 (for后付费)，可选值如下：TI.S.LARGE.POST: 4C8GTI.S.2XLARGE16.POST: 8C16GTI.S.2XLARGE32.POST: 8C32GTI.S.4XLARGE32.POST: 16C32GTI.S.4XLARGE64.POST: 16C64GTI.S.6XLARGE48.POST: 24C48GTI.S.6XLARGE96.POST: 24C96GTI.S.8XLARGE64.POST: 32C64GTI.S.8XLARGE128.POST : 32C128GTI.GN10.2XLARGE40.POST: 8C40G V1001TI.GN10.5XLARGE80.POST: 18C80G V1002TI.GN10.10XLARGE160.POST : 32C160G V1004TI.GN10.20XLARGE320.POST : 72C320G V1008TI.GN7.8XLARGE128.POST: 32C128G T41TI.GN7.10XLARGE160.POST: 40C160G T42TI.GN7.20XLARGE320.POST: 80C320G T4*4 */
  InstanceType?: string | null;
  /** 规格模版id */
  SpecTemplateId?: string;
}

/** 资源配置 */
declare interface ResourceConfigInfo {
  /** 角色，eg：PS、WORKER、DRIVER、EXECUTOR */
  Role: string;
  /** cpu核数，使用资源组时需配置。单位：1/1000，即1000=1核 */
  Cpu?: number;
  /** 内存，使用资源组时需配置。单位为MB */
  Memory?: number;
  /** gpu卡类型，使用资源组时需配置 */
  GpuType?: string;
  /** gpu卡数，使用资源组时需配置。单位：1/100，即100=1卡 */
  Gpu?: number;
  /** 算力规格ID计算规格 (for后付费)，可选值如下：TI.S.LARGE.POST: 4C8GTI.S.2XLARGE16.POST: 8C16GTI.S.2XLARGE32.POST: 8C32GTI.S.4XLARGE32.POST: 16C32GTI.S.4XLARGE64.POST: 16C64GTI.S.6XLARGE48.POST: 24C48GTI.S.6XLARGE96.POST: 24C96GTI.S.8XLARGE64.POST: 32C64GTI.S.8XLARGE128.POST : 32C128GTI.GN10.2XLARGE40.POST: 8C40G V1001TI.GN10.5XLARGE80.POST: 18C80G V1002TI.GN10.10XLARGE160.POST : 32C160G V1004TI.GN10.20XLARGE320.POST : 72C320G V1008TI.GN7.8XLARGE128.POST: 32C128G T41TI.GN7.10XLARGE160.POST: 40C160G T42TI.GN7.20XLARGE320.POST: 80C32 */
  InstanceType?: string;
  /** 计算节点数 */
  InstanceNum?: number;
  /** 算力规格名称计算规格 (for后付费)，可选值如下：4C8G8C16G8C32G16C32G6C64G24C48G24C96G32C64G32C128G8C40G V10018C80G V100232C160G V100472C320G V100832C128G T4140C160G T4280C32 */
  InstanceTypeAlias?: string;
  /** RDMA配置 */
  RDMAConfig?: RDMAConfig | null;
}

/** 资源组 */
declare interface ResourceGroup {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 可用节点个数(运行中的节点) */
  FreeInstance?: number;
  /** 总节点个数(所有节点) */
  TotalInstance?: number;
  /** 资源组已用的资源 */
  UsedResource?: GroupResource | null;
  /** 资源组总资源 */
  TotalResource?: GroupResource | null;
  /** 节点信息 */
  InstanceSet?: Instance[] | null;
  /** 标签列表 */
  TagSet?: Tag[] | null;
}

/** 资源组关联的工作空间信息 */
declare interface ResourceGroupAttachedWorkspace {
  /** 工作空间ID */
  TiProjectId?: string;
  /** 工作空间名 */
  TiProjectName?: string;
  /** 资源组在当前工作空间下占用资源的任务列表 */
  RunningJobs?: JobBrief[];
}

/** 工作空间绑定的资源组信息 */
declare interface ResourceGroupInWorkspace {
  /** 资源组ID */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 地域 */
  Region?: string;
  /** 是否有运行中的任务/服务占用 */
  Occupied?: boolean;
}

/** 在线服务中服务的资源组简略信息结构 */
declare interface ResourceGroupInfo {
  /** 资源组 id */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
}

/** 资源组运行/排队中的任务信息 */
declare interface ResourceGroupJobInfo {
  /** 任务类型 */
  TaskType?: string;
  /** 任务 ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务运行实例ID */
  TaskInstanceId?: string;
  /** 占用资源的时长，单位秒 */
  RunningSeconds?: number;
  /** 资源配置信息 */
  TaskResourceInfos?: TaskResourceInfo[];
  /** 排队序号 */
  WaitingQueueIndex?: number;
  /** 任务开始排队时间 */
  StartScheduleTime?: string;
  /** 排队时长 */
  PendingSeconds?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子账号UIN */
  SubUin?: string;
  /** 子账号名称 */
  SubUinName?: string;
  /** 资源组节点信息 */
  InstanceSet?: ResourceInstanceInfo[];
  /** 标签信息 */
  Tags?: Tag[];
  /** 工作空间信息 */
  WorkspaceBriefInfo?: WorkspaceBriefInfo;
  /** 源头任务ID */
  OriginalTaskId?: string;
  /** 任务运行优先级 0-9（0 为最高），默认值为5 */
  Priority?: number;
}

/** 资源组运行中的任务信息 */
declare interface ResourceGroupRunningJobInfo {
  /** 任务类型 */
  TaskType?: string;
  /** 任务 ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务运行实例ID */
  TaskInstanceId?: string;
  /** 占用资源的时长，单位秒 */
  RunningSeconds?: number;
  /** 资源配置信息 */
  TaskResourceInfos?: TaskResourceInfo[];
  /** 用户UIN */
  Uin?: string;
  /** 子账号UIN */
  SubUin?: string;
  /** 子账号名称 */
  SubUinName?: string;
  /** GPU平均利用率 */
  TaskGpuUtilizationAvg?: number;
  /** GPU最大利用率 */
  TaskGpuUtilizationMax?: number;
  /** 资源组节点信息 */
  InstanceSet?: ResourceInstanceInfo[];
  /** 任务创建时间 */
  CreateTime?: string;
  /** 运行的pod的名称 */
  PodNames?: string[];
  /** 标签信息 */
  Tags?: Tag[];
  /** 任务所在的工作空间信息 */
  WorkspaceBriefInfo?: WorkspaceBriefInfo;
  /** 源头任务ID */
  OriginalTaskId?: string;
  /** 任务运行优先级 0-9（0 为最高），默认值为5 */
  Priority?: number;
}

/** 描述资源信息 */
declare interface ResourceInfo {
  /** 处理器资源, 单位为1/1000核 */
  Cpu: number | null;
  /** 内存资源, 单位为1M */
  Memory: number | null;
  /** Gpu卡个数资源, 单位为0.01单位的GpuType.Gpu=100表示使用了“一张”gpu卡, 但此处的“一张”卡有可能是虚拟化后的1/4卡, 也有可能是整张卡. 取决于实例的机型例1 实例的机型带有1张虚拟gpu卡, 每张虚拟gpu卡对应1/4张实际T4卡, 则此时 GpuType=T4, Gpu=100, RealGpu=25.例2 实例的机型带有4张gpu整卡, 每张卡对应1张实际T4卡, 则 此时 GpuType=T4, Gpu=400, RealGpu=400. */
  Gpu?: number | null;
  /** Gpu卡型号 T4或者V100。仅展示当前 GPU 卡型号，若存在多类型同时使用，则参考 RealGpuDetailSet 的值。 */
  GpuType?: string | null;
  /** 创建或更新时无需填写，仅展示需要关注后付费非整卡实例对应的实际的Gpu卡资源, 表示gpu资源对应实际的gpu卡个数.RealGpu=100表示实际使用了一张gpu卡, 对应实际的实例机型, 有可能代表带有1/4卡的实例4个, 或者带有1/2卡的实例2个, 或者带有1卡的实力1个. */
  RealGpu?: number;
  /** 创建或更新时无需填写，仅展示需要关注。详细的GPU使用信息。 */
  RealGpuDetailSet?: GpuDetail[];
  /** 是否开启rdma */
  EnableRDMA?: boolean | null;
  /** rdma number */
  RdmaNumber?: number;
  /** root disk size(GB) */
  RootDisk?: number;
  /** data disk size(GB) */
  DataDisk?: number;
  /** rdma取值范围：[0, 99] */
  Rdma?: number;
}

/** 资源组节点信息 */
declare interface ResourceInstanceInfo {
  /** 资源组节点ID */
  InstanceId?: string;
  /** 资源组节点名称 */
  InstanceName?: string;
}

/** 资源组节点运行任务信息 */
declare interface ResourceInstanceRunningJobInfo {
  /** pod名称 */
  PodName?: string | null;
  /** 任务类型 */
  TaskType?: string | null;
  /** 任务id */
  TaskId?: string | null;
  /** 任务自定义名称 */
  TaskName?: string | null;
}

/** 资源级权限记录 */
declare interface ResourcePermission {
  /** 资源类型 */
  ResourceType?: string;
  /** 资源ID */
  Id?: string;
  /** 权限值 */
  Permission?: string;
  /** 资源名称 */
  Name?: string;
  /** 创建者子账号 */
  SubUin?: string;
  /** 创建者昵称 */
  SubUinName?: string;
  /** 数据源简要信息 */
  DataSourceBrief?: DataSourceBrief;
}

/** 重启保留资源配置 */
declare interface ResourceReservationConfig {
  /** 是否开启重启保留资源默认值：false开启后，任务自动重启时会为新任务保留原任务占用的节点资源，保留时长由 ReserveDurationInHours 指定；新任务开始调度后自动释放。 */
  Enable: boolean;
  /** 重启保留资源的保留时长取值范围：[1, 9999]单位：小时仅在 Enable 为 true 时生效；Enable 为 true 时该值必须大于 0。 */
  ReserveDurationInHours?: number;
}

/** TI资源规格 */
declare interface ResourceSpec {
  /** 规格简称 */
  SpecAlias?: string | null;
  /** 规格Id */
  SpecId?: string | null;
  /** 规则名称 */
  SpecName?: string | null;
}

/** 资源供应属性 */
declare interface ResourceSupplyAttribute {
  /** 资源供应类型。TIDE:潮汐;SPOT:竞价;空:常规按量后付费 */
  SupplyType?: string;
  /** 集群类型枚举值：DEFAULT： 默认集群THIRD： 第三方集群默认值：DEFAULT */
  ClusterType?: string;
}

/** ResponseScore */
declare interface ResponseScore {
  /** model 1 */
  Key?: string | null;
  /** 回答 */
  Response?: string | null;
  /** 是否打分 */
  IsScored?: boolean | null;
  /** 打分 */
  Score?: number | null;
}

/** 角色简要信息 */
declare interface RoleBriefInfo {
  /** 角色id */
  RoleId?: string | null;
  /** 角色名称 */
  RoleName?: string | null;
}

/** 角色信息 */
declare interface RoleInfo {
  /** 角色ID */
  RoleId?: string;
  /** 名称 */
  RoleName?: string;
  /** 角色类型。"SYSTEM" 内置角色，"CUSTOMER" 自定义角色 */
  RoleType?: string;
  /** 描述 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 绑定的用户数 */
  UserCount?: number;
}

/** 滚动更新策略 */
declare interface RollingUpdate {
  /** 滚动更新的最大不可用 */
  MaxUnavailable?: NumOrPercent;
  /** 滚动更新的最大新增实例 */
  MaxSurge?: NumOrPercent;
}

/** 预制镜像中的运行库详情 */
declare interface RuntimeLib {
  /** 运行库名称 */
  Name?: string;
  /** 运行库版本号 */
  Version?: string;
}

/** notebook ssh端口配置 */
declare interface SSHConfig {
  /** 是否开启ssh */
  Enable?: boolean | null;
  /** 公钥信息 */
  PublicKey?: string | null;
  /** 端口号 */
  Port?: number | null;
  /** 登录命令 */
  LoginCommand?: string | null;
  /** 登录地址是否改变 */
  IsAddressChanged?: boolean | null;
  /** POD访问信息 */
  PodSSHInfo?: PodSSHInfo | null;
  /** VPC内访问信息 */
  VpcSSHInfoList?: VpcSSHInfo[] | null;
  /** SSH登陆时系统用户名称 */
  SSHUserName?: string;
  /** 共享网关SSH登陆IP */
  IP?: string;
  /** SSH凭证列表 */
  UserCredentialIdList?: string[];
  /** 是否关闭 SSH 共享公网访问。仅在 SSHConfig.Enable=true 时生效。false 或未传表示使用共享公网入口；true 表示只开启任务 SSH，不申请共享公网入口。默认值：false */
  DisableSharedPublicAccess?: boolean;
}

/** 任务调度策略 */
declare interface SchedulePolicy {
  /** 任务优先级，取值 p0~p9，p0 最高、p9 最低 */
  PriorityClass?: string | null;
  /** 异常重启次数取值范围：[0, 100] */
  BackOffLimit?: number | null;
  /** 是否支持跨资源组调度默认值：false开启后，任务调度策略中会带上跨资源组调度标记 */
  CrossResourceGroupScheduling?: boolean;
  /** 是否关闭任务失败作为重启触发条件默认值：false取值含义：true 表示关闭任务失败触发，false 表示开启（默认，任务失败即重启）。本字段单独为 true 不会关闭重启，仍为任务失败即重启。只有与 CheckNodeFailureAsRestartTrigger 同时为 true，才改为节点故障触发（判定规则见该字段）。 */
  DisableTaskFailureAsRestartTrigger?: boolean;
  /** 是否开启节点故障作为重启触发条件默认值：false取值含义：true 表示开启节点故障触发，false 表示关闭（默认）。生效条件：需与 DisableTaskFailureAsRestartTrigger 同时为 true。生效后行为：任务失败后先确认节点故障，确认后才重启，超时未确认则不重启。未同时为 true 时（含本字段单独为 true）：任务失败即重启。 */
  CheckNodeFailureAsRestartTrigger?: boolean;
  /** 重启保留资源配置 */
  ResourceReservationConfig?: ResourceReservationConfig;
}

/** 表单模式调度策略参数 */
declare interface ScheduleStrategyForm {
  /** 默认优先级 0-9 */
  DefaultPriority?: number;
  /** 排队策略 */
  QueuePolicy?: string;
  /** 是否禁用抢占 */
  DisablePreempt?: boolean;
  /** 可被抢占的任务类型 */
  PreemptiveTaskTypes?: string[];
}

/** 定时的事务和行为 */
declare interface ScheduledAction {
  /** 是否要定时停止服务，true or false。true 则 ScheduleStopTime 必填， false 则 ScheduleStopTime 不生效 */
  ScheduleStop?: boolean;
  /** 要执行定时停止的时间，格式：“2022-01-26T19:46:22+08:00” */
  ScheduleStopTime?: string;
}

/** 服务的调度策略配置 */
declare interface SchedulingPolicy {
  /** 是否启用了跨资源组调度开关 */
  CrossResourceGroupScheduling?: boolean;
}

/** 表格数据集表头信息 */
declare interface SchemaInfo {
  /** 长度30字符内 */
  Name: string;
  /** 数据类型 */
  Type: string;
}

/** ScoreInfo */
declare interface ScoreInfo {
  /** 评测集的提示 */
  Prompt?: string | null;
  /** 评测集的标准响应 */
  StandardResponse?: string | null;
  /** 打分 */
  ResponseScores?: ResponseScore[] | null;
}

/** 评测调试时，单条数据和相关信息 */
declare interface ScoringInput {
  /** 数据集的一条输入 */
  Data?: string;
  /** 该数据的推理结果 */
  Responses?: string[];
}

/** 描述在线服务 */
declare interface Service {
  /** 服务组id */
  ServiceGroupId?: string;
  /** 服务id */
  ServiceId?: string;
  /** 服务组名 */
  ServiceGroupName?: string;
  /** 服务描述 */
  ServiceDescription?: string | null;
  /** 服务的详细信息 */
  ServiceInfo?: ServiceInfo | null;
  /** 集群id */
  ClusterId?: string | null;
  /** 地域 */
  Region?: string | null;
  /** 命名空间 */
  Namespace?: string | null;
  /** 付费类型 */
  ChargeType?: string | null;
  /** 包年包月服务的资源组id，按量计费的服务为空 */
  ResourceGroupId?: string | null;
  /** 包年包月服务对应的资源组名字 */
  ResourceGroupName?: string | null;
  /** 服务的标签 */
  Tags?: Tag[] | null;
  /** 服务所在的 ingress 的 name */
  IngressName?: string | null;
  /** 创建者 */
  CreatedBy?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
  /** 主账号 */
  Uin?: string | null;
  /** 子账号 */
  SubUin?: string | null;
  /** app_id */
  AppId?: number | null;
  /** 服务的业务状态CREATING 创建中CREATE_FAILED 创建失败CREATE_SUCCEED 创建成功ARREARS_STOP 因欠费停止WHITELIST_STOP 白名单额度不足RELEASE_FAILED 资源释放失败WHITELIST_RELEASE_FAILED 白名单资源释放失败TIMEOUT_EXCEPTION 创建超时异常BILLING 计费中WHITELIST_USING 白名单试用中 */
  BusinessStatus?: string | null;
  /** 已废弃,以ServiceInfo中的对应为准 */
  ServiceLimit?: ServiceLimit;
  /** 已废弃,以ServiceInfo中的对应为准 */
  ScheduledAction?: ScheduledAction;
  /** 服务创建失败的原因，创建成功后该字段为默认值 CREATE_SUCCEED */
  CreateFailedReason?: string | null;
  /** 服务状态CREATING 创建中CREATE_FAILED 创建失败TIMEOUT_EXCEPTION 创建超时异常Normal 正常运行中Stopped 已停止Stopping 停止中Abnormal 异常Pending 启动中Waiting 就绪中 */
  Status?: string | null;
  /** 费用信息 */
  BillingInfo?: string | null;
  /** 模型权重 */
  Weight?: number | null;
  /** 服务的创建来源AUTO_ML: 来自自动学习的一键发布DEFAULT: 其他来源 */
  CreateSource?: string | null;
  /** 版本号 */
  Version?: string | null;
  /** 服务组下服务的最高版本号 */
  LatestVersion?: string | null;
  /** 资源组类别 托管 NORMAL，纳管 SW */
  ResourceGroupSWType?: string | null;
  /** 服务的归档状态 Waiting 等待归档中，Archived 已归档 */
  ArchiveStatus?: string | null;
  /** 服务的部署类型 [STANDARD 标准部署，DIST 分布式多机部署] 默认STANDARD */
  DeployType?: string | null;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: string | null;
  /** 用于监控查询的Source枚举值，部分情况下与CreateSource不同，通过该字段兼容 */
  MonitorSource?: string;
  /** 服务创建者的子账号名称 */
  SubUinName?: string;
  /** 服务的调度策略 */
  SchedulingPolicy?: SchedulingPolicy;
  /** 外部的资源组信息，表示借调了哪些资源组的资源 */
  ExternalResourceGroups?: ResourceGroupInfo[];
  /** 服务所属的项目 id,0表示默认空间 */
  ProjectId?: string;
  /** 变更服务的子账户 */
  Changer?: string;
  /** 变更服务的子账户名称 */
  ChangerName?: string;
  /** 资源供应属性(潮汐/竞价等供应模式);空表示常规按量后付费 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute | null;
}

/** 服务的调用信息，服务组下唯一 */
declare interface ServiceCallInfo {
  /** 服务组id */
  ServiceGroupId?: string | null;
  /** 内网http调用地址 */
  InnerHttpAddr?: string | null;
  /** 内网https调用地址 */
  InnerHttpsAddr?: string | null;
  /** 内网http调用地址 */
  OuterHttpAddr?: string | null;
  /** 内网https调用地址 */
  OuterHttpsAddr?: string | null;
  /** 调用key */
  AppKey?: string | null;
  /** 调用secret */
  AppSecret?: string | null;
  /** 鉴权是否开启 */
  AuthorizationEnable?: boolean | null;
}

/** V2版本的服务调用信息 */
declare interface ServiceCallInfoV2 {
  /** 服务组id */
  ServiceGroupId?: string | null;
  /** 服务的公网调用地址 */
  InternetEndpoint?: string | null;
  /** 鉴权是否开启 */
  AuthorizationEnable?: boolean | null;
  /** 鉴权token，仅当AuthorizationEnable为true时有效 */
  AuthToken?: string | null;
  /** LLM token 列表 */
  AuthTokens?: AuthToken[];
  /** 是否开启限流 */
  EnableLimit?: boolean;
  /** 访问grpc时需携带的虚拟Host */
  GrpcHost?: string;
  /** 网关相关配置 */
  GatewayConfig?: GatewayConfig;
}

/** 服务共享弹性网卡设置 */
declare interface ServiceEIP {
  /** 是否开启TIONE内网到外部的访问 */
  EnableEIP?: boolean | null;
  /** 用户VpcId */
  VpcId?: string | null;
  /** 用户subnetId */
  SubnetId?: string | null;
}

/** 共享弹性网卡信息 */
declare interface ServiceEIPInfo {
  /** 服务ID */
  ServiceId?: string | null;
  /** 用户VpcId */
  VpcId?: string | null;
  /** 用户子网Id */
  SubnetId?: string | null;
}

/** 在线服务一个服务组的信息 */
declare interface ServiceGroup {
  /** 服务组id */
  ServiceGroupId?: string;
  /** 服务组名 */
  ServiceGroupName?: string;
  /** 创建者 */
  CreatedBy?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 主账号 */
  Uin?: string;
  /** 服务组下服务总数 */
  ServiceCount?: number | null;
  /** 服务组下在运行的服务数量 */
  RunningServiceCount?: number | null;
  /** 服务描述 */
  Services?: Service[] | null;
  /** 服务组状态，与服务一致 CREATING 创建中 CREATE_FAILED 创建失败 Normal 正常运行中 Stopped 已停止 Stopping 停止中 Abnormal 异常 Pending 启动中 Waiting 就绪中 */
  Status?: string | null;
  /** 服务组标签 */
  Tags?: Tag[] | null;
  /** 服务组下最高版本 */
  LatestVersion?: string | null;
  /** 服务的业务状态CREATING 创建中 CREATE_FAILED 创建失败 ARREARS_STOP 因欠费被强制停止 BILLING 计费中 WHITELIST_USING 白名单试用中 WHITELIST_STOP 白名单额度不足 */
  BusinessStatus?: string | null;
  /** 服务的计费信息 */
  BillingInfo?: string | null;
  /** 服务的创建来源 */
  CreateSource?: string | null;
  /** 服务组的权重更新状态UPDATING 更新中 UPDATED 更新成功 UPDATE_FAILED 更新失败 */
  WeightUpdateStatus?: string | null;
  /** 服务组下运行的pod数量 */
  ReplicasCount?: number | null;
  /** 服务组下期望的pod数 */
  AvailableReplicasCount?: number | null;
  /** 服务组的subuin */
  SubUin?: string;
  /** 服务组的app_id */
  AppId?: number;
  /** 是否开启鉴权 */
  AuthorizationEnable?: boolean;
  /** 限流鉴权 token 列表 */
  AuthTokens?: AuthToken[];
  /** 用于监控的创建来源字段 */
  MonitorSource?: string;
  /** 子用户的 nickname */
  SubUinName?: string;
  /** 网关日志投递相关配置 */
  GatewayLogConfig?: LogConfig;
  /** 网关路由相关配置 */
  GatewayConfig?: GatewayConfig;
  /** 变更服务的子账户 */
  Changer?: string;
  /** 变更服务的子账户名称 */
  ChangerName?: string;
  /** 智能路由（SmartRouter）配置与运行时状态。未开启时该字段为空 */
  SmartRouter?: SmartRouter | null;
}

/** 推理服务在集群中的信息 */
declare interface ServiceInfo {
  /** 期望运行的Pod数量，停止状态是0不同计费模式和调节模式下对应关系如下PREPAID 和 POSTPAID_BY_HOUR:手动调节模式下对应 实例数量自动调节模式下对应 基于时间的默认策略的实例数量HYBRID_PAID:后付费实例手动调节模式下对应 实例数量后付费实例自动调节模式下对应 时间策略的默认策略的实例数量 */
  Replicas: number | null;
  /** 镜像信息 */
  ImageInfo: ImageInfo | null;
  /** 环境变量 */
  Env: EnvVar[] | null;
  /** 资源信息 */
  Resources: ResourceInfo | null;
  /** 后付费实例对应的机型规格 */
  InstanceType: string;
  /** 模型信息 */
  ModelInfo: ModelInfo;
  /** 是否启用日志 */
  LogEnable: boolean;
  /** 日志配置 */
  LogConfig: LogConfig;
  /** 是否开启鉴权 */
  AuthorizationEnable: boolean;
  /** hpa配置 */
  HorizontalPodAutoscaler: HorizontalPodAutoscaler;
  /** 服务的状态描述 */
  Status: WorkloadStatus | null;
  /** 权重 */
  Weight: number | null;
  /** 资源总量 */
  ResourceTotal: ResourceInfo | null;
  /** 历史实例数 */
  OldReplicas: number | null;
  /** 计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数, 若不填则默认为1 */
  HybridBillingPrepaidReplicas: number | null;
  /** 历史 HYBRID_PAID 时的实例数，用户恢复服务 */
  OldHybridBillingPrepaidReplicas: number | null;
  /** 是否开启模型的热更新。默认不开启 */
  ModelHotUpdateEnable: boolean | null;
  /** 服务的规格别名 */
  InstanceAlias?: string;
  /** 实例数量调节方式,默认为手动支持：自动 - "AUTO", 手动 - "MANUAL" */
  ScaleMode?: string | null;
  /** 定时伸缩任务 */
  CronScaleJobs?: CronScaleJob[] | null;
  /** 定时伸缩策略 */
  ScaleStrategy?: string | null;
  /** 定时停止的配置 */
  ScheduledAction?: ScheduledAction | null;
  /** 实例列表 */
  PodList?: string[] | null;
  /** Pod列表信息 */
  Pods?: Pod | null;
  /** Pod列表信息 */
  PodInfos?: Pod[] | null;
  /** 服务限速限流相关配置 */
  ServiceLimit?: ServiceLimit | null;
  /** 是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。 */
  ModelTurboEnable?: boolean | null;
  /** 挂载 */
  VolumeMount?: VolumeMount | null;
  /** 推理代码信息 */
  InferCodeInfo?: InferCodeInfo | null;
  /** 服务的启动命令 */
  Command?: string | null;
  /** 开启TIONE内网访问外部设置 */
  ServiceEIP?: ServiceEIP | null;
  /** 服务端口，默认为8501 */
  ServicePort?: number | null;
  /** 服务的优雅退出时限。单位为秒，默认值为30，最小为1 */
  TerminationGracePeriodSeconds?: number;
  /** 服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束 */
  PreStopCommand?: string[];
  /** 是否启用grpc端口 */
  GrpcEnable?: boolean;
  /** 健康探针 */
  HealthProbe?: HealthProbe;
  /** 滚动更新配置 */
  RollingUpdate?: RollingUpdate;
  /** 单副本下的实例数，仅在部署类型为DIST、ROLE时生效，默认1 */
  InstancePerReplicas?: number;
  /** 批量数据盘挂载配置 */
  VolumeMounts?: VolumeMount[];
  /** 调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用 */
  SchedulingStrategy?: string;
  /** 服务实际运行的节点数 */
  NodeCount?: number;
  /** 推理模板Id参数格式：推理模板 ID */
  InferTemplateId?: string;
}

/** 服务的限流限速等配置 */
declare interface ServiceLimit {
  /** 是否开启实例层面限流限速，true or false。true 则 InstanceRpsLimit 必填， false 则 InstanceRpsLimit 不生效 */
  EnableInstanceRpsLimit?: boolean;
  /** 每个服务实例的 request per second 限速, 0 为不限流 */
  InstanceRpsLimit?: number;
  /** 是否开启单实例最大并发数限制，true or false。true 则 InstanceReqLimit 必填， false 则 InstanceReqLimit 不生效 */
  EnableInstanceReqLimit?: boolean;
  /** 每个服务实例的最大并发 */
  InstanceReqLimit?: number;
}

/** sidecar容器配置 */
declare interface SidecarSpec {
  /** 镜像配置 */
  ImageInfo?: ImageInfo;
}

/** 评测CFS数据结构 */
declare interface SimpleCFSConfig {
  /** cfs的实例的ID */
  Id: string;
  /** 存储的路径 */
  Path: string;
  /** 评测集类型 */
  Type?: string;
  /** 评测集名称 */
  Name?: string;
  /** 本评测集使用时的推理参数 */
  InferParam?: string;
  /** 裁判模型打分代码环境变量 */
  JudgingFrameworkEnvs?: EvaluationFrameworkEnv[];
  /** 数据集-指标配置的ID（非内置评测集必传） */
  DatasetMetricsId?: string;
  /** 本数据集已配置的指标的指标名：后端返回用 */
  MetricNames?: string[];
  /** COS物料 */
  CosPathInfo?: CosPathInfo;
  /** 评测集包含推理结果的模型名称 */
  InferredForModels?: string[];
  /** 自定义评测任务配置 */
  CustomSpec?: EvaluationCustomSpec;
  /** 待评测的文件名，为空默认为评测目录下所有文件 */
  FileRelativePaths?: string[];
  /** GooseFS配置 */
  GooseFSSource?: GooseFS;
  /** GooseFSx 配置 */
  GooseFSx?: GooseFSx;
  /** GooseFSx 客户端集群 ID */
  GooseFSxClientClusterId?: string;
  /** CLS 日志数据拉取配置 【后端校验】Type = `CLS_LOG` 时必填；拉取结果保存到本 Input 的 CosPathInfo */
  LogPullConfig?: LogPullConfig;
  /** CLS 日志数据拉取目标存储类型 【后端校验】Type = `CLS_LOG` 时必填 */
  LogPullTargetStorageType?: string;
}

/** 智能路由完整对象（挂在 ServiceGroup 的 44 号） */
declare interface SmartRouter {
  /** 智能路由开关状态（true=已开启，false=未开启/已停止） */
  Enabled?: boolean;
  /** 绑定的服务组 ID（一对一） */
  ServiceGroupId?: string;
  /** 组件列表（gateway + scheduler；repeated 为未来扩展预留） */
  ComponentList?: SmartRouterComponent[];
  /** 创建人 */
  Creator?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 智能路由组件（运行时视图，对齐 ModelService.RoleSpec + ServiceInfo.Status） */
declare interface SmartRouterComponent {
  /** 组件名称：{ServiceGroupId}-gateway / {ServiceGroupId}-scheduler */
  Name?: string;
  /** 组件类型："Gateway" / "Scheduler" */
  Type?: string;
  /** 组件镜像（从 K8s Deployment 实时查询） */
  ImageInfo?: ImageInfo | null;
  /** 期望配置（Replicas/Cpu/Memory/Env） */
  ResourceConfig?: SmartRouterResourceConfig | null;
  /** 组件状态：CREATING 创建中 / CREATE_FAILED 创建失败 / Normal 正常运行中 / Stopped 已停止 / Stopping 停止中 / Abnormal 异常 / Pending 启动中 / Waiting 就绪中 */
  Status?: string;
  /** 资源规格（查询时回显用户创建/修改时的资源选择）。公有云场景展示：ChargeType / Zone / ResourceSupplyAttribute / ResourceGroupSWType；内网版场景展示：QueueId */
  ResourceSpec?: SmartRouterResourceSpec | null;
  /** 业务状态（组件级计费状态，Gateway/Scheduler 独立判定）：Billing 计费中 / Normal 正常（未计费或已停止计费）/ WhitelistUsing 白名单使用中（免计费） */
  BusinessStatus?: string;
  /** 费用信息（组件级计费明细 JSON 字符串，格式与 Service.BillingInfo 一致，前端可复用同一渲染逻辑） */
  BillingInfo?: string;
  /** 组件 Pod 列表。Gateway、Scheduler 各自返回未驱逐的实例，结构与 ServiceInfo.PodInfos 相同。IP 取 Pod 状态里的 PodIP，未调度时为空。只在查询响应里返回，创建和修改不读取本字段。 */
  PodInfos?: Pod[] | null;
}

/** Gateway（Envoy）与 Scheduler（EPP）资源配置（字段完全一致，合并为统一类型） */
declare interface SmartRouterResourceConfig {
  /** 副本数，最小 1，建议 >=2 以确保高可用；Scheduler（EPP）默认 2（保障 EPP 高可用与 Gossip 同步） */
  Replicas: number;
  /** 处理器资源，单位为 1/1000 核（milliCPU），与 EMS 一致 */
  Cpu: number;
  /** 内存资源，单位为 1MB，与 EMS 一致 */
  Memory: number;
  /** 自定义环境变量，用于覆盖 Deployment 内置默认环境变量。Gateway 典型用途：覆盖 BACKEND_SERVICE_HOST 等；Scheduler 典型用途：覆盖 LRU_CAPACITY、BLOCK_SIZE_TOKENS 等 */
  Env?: EnvVar[];
  /** 实例类型/规格，用于指定组件运行的机器规格 */
  InstanceType?: string;
  /** sidecar 容器配置，复用推理服务同款 SidecarSpec；未设置或 ImageInfo.ImageUrl 为空时不创建 sidecar 容器。sidecar 容器环境变量与组件主容器保持一致，不单独下发 */
  Sidecar?: SidecarSpec | null;
}

/** 智能路由资源规格（整个智能路由实例共享，Gateway/Scheduler 两个组件使用同一套资源池）。对应推理服务 CreateModelServiceRequest 顶层的 ChargeType/Zone/QueueId 等字段语义。 */
declare interface SmartRouterResourceSpec {
  /** 付费模式：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）。不传则默认 POSTPAID_BY_HOUR */
  ChargeType?: string;
  /** 预付费资源组 ID（ChargeType=PREPAID 时必填） */
  ResourceGroupId?: string;
  /** 预付费资源组名称（output only，ChargeType=PREPAID 时有值，查询时回显） */
  ResourceGroupName?: string;
  /** 可用区（如 ap-guangzhou-3），公有云场景用于指定机器来源 */
  Zone?: string;
  /** 资源队列 ID（内网版使用，标识任务所属的调度队列） */
  QueueId?: string;
  /** 服务的优先级，可选范围 [0,9]，默认 0（内网版/私有化使用） */
  Priority?: number;
  /** 资源供应属性（潮汐/竞价等供应模式），公有云场景用于指定机器来源类型。仅区分供应来源，计费/部署/伸缩仍按后付费处理（ChargeType 恒为 POSTPAID_BY_HOUR） */
  ResourceSupplyAttribute?: ResourceSupplyAttribute | null;
  /** 资源组类型（output only，查询时回显供前端区分资源组表单）。枚举值：NORMAL（托管资源组）/ SW（纳管资源组）。按量计费（ChargeType=POSTPAID_BY_HOUR）时为空；写入时仍以查询到的资源组实际类型为准，调用方无需传入 */
  ResourceGroupSWType?: string;
}

/** 计费项内容 */
declare interface Spec {
  /** 计费项标签 */
  SpecId?: string;
  /** 计费项名称 */
  SpecName?: string;
  /** 计费项显示名称 */
  SpecAlias?: string;
  /** 是否售罄 */
  Available?: boolean;
  /** 当前资源售罄时，可用的区域有哪些 */
  AvailableRegion?: string[];
  /** 当前计费项支持的特性 */
  SpecFeatures?: string[] | null;
  /** 计费项类型 */
  SpecType?: string | null;
  /** GPU类型 */
  GpuType?: string | null;
  /** 计费项pid */
  Pid?: string | null;
  /** 计费项CategoryId */
  CategoryId?: string | null;
  /** CPU核数; 单位为1/1000核，比如100表示0.1核 */
  Cpu?: number | null;
  /** 内存；单位为1MB */
  Memory?: number | null;
  /** 总卡数；单位为1/100卡，比如100代表1卡 */
  Gpu?: number | null;
  /** 显存；单位为1/100GB，比如100代表1GB */
  GpuMemory?: number | null;
  /** cvm类型 */
  CVMInstanceType?: string | null;
  /** 是否被配额限制 */
  QuotaAllowed?: boolean;
  /** CVM机型实例族 */
  InstanceFamily?: string;
  /** 本地磁盘信息 */
  LocalDiskTypeList?: LocalDiskType[];
  /** 规格对应的额度(非精确) */
  Quota?: number;
  /** 支持的集群队列列表 */
  SupportedClusterList?: ClusterRoomInfo[];
  /** 可供货的可用区列表 */
  AvailableZones?: ZoneInfo[];
  /** 售罄原因 */
  SoldOutReason?: string;
}

/** 计费项询价结果 */
declare interface SpecPrice {
  /** 计费项名称 */
  SpecName?: string;
  /** 原价，单位：分。最大值42亿，超过则返回0 */
  TotalCost?: number;
  /** 优惠后的价格，单位：分 */
  RealTotalCost?: number;
  /** 计费项数量 */
  SpecCount?: number;
}

/** 规格模版 */
declare interface SpecTemp {
  /** 规格模版名称 */
  Name: string;
  /** 默认取值1.0，范围0.0-10000.0，步长为0.1 */
  Cpu: number;
  /** 单位G，默认取值1.00，范围0.25-1024000.00，步长为0.25 */
  Memory: number;
  /** 规格模版id，新增可不传，修改必传 */
  Id?: string;
  /** 卡型号 */
  GpuType?: string;
  /** 默认取值0.0，范围0.0-1025，步长为0.1（取值在0-1之间时）和1（取值大于等于1时） */
  Gpu?: number;
  /** 规格模版是否资源充足 */
  Available?: boolean | null;
}

/** 计费项询价单元 */
declare interface SpecUnit {
  /** 计费项名称 */
  SpecName: string;
  /** 计费项数量,建议不超过100万 */
  SpecCount: number;
}

/** 竞价实例购买选项 */
declare interface SpotOptions {
  /** 最高价格 */
  MaxPrice?: string;
  /** 竞价类型 */
  SpotInstanceType?: string;
}

/** 竞价类型节点购买参数 */
declare interface SpotPaidNode {
  /** 计费类型, 竞价默认写SPOTPAID */
  InstanceChargeType?: string;
  /** 实例所属可用区 */
  Placement?: Placement;
  /** 实例机型, S5.LARGE4 */
  InstanceType?: string;
  /** 实例系统盘配置信息 */
  SystemDisk?: SystemDisk;
  /** 实例数据盘配置信息 */
  DataDisks?: DataDisk[];
  /** 私有网络相关信息配置 */
  VirtualPrivateCloud?: VirtualPrivateCloud;
  /** 网络带宽相关信息配置 */
  InternetAccessible?: InternetAccessible;
  /** 购买实例数量 */
  InstanceCount?: number;
  /** 实例计费参数 */
  InstanceMarketOptions?: InstanceMarketOptions;
  /** 高性能计算集群ID */
  HpcClusterId?: string;
  /** 实例所属安全组 */
  SecurityGroupIds?: string[];
  /** 是否自动续买 */
  AutoRenew?: boolean;
  /** 实例名称模板 */
  InstanceName?: string;
}

/** 启动命令信息 */
declare interface StartCmdInfo {
  /** 启动命令 */
  StartCmd?: string;
  /** ps启动命令 */
  PsStartCmd?: string;
  /** worker启动命令 */
  WorkerStartCmd?: string;
}

/** 实例状况 */
declare interface StatefulSetCondition {
  /** 信息 */
  Message: string | null;
  /** 原因 */
  Reason: string | null;
  /** Status of the condition, one of True, False, Unknown. */
  Status: string | null;
  /** 类型 */
  Type: string | null;
  /** 上次更新的时间 */
  LastTransitionTime: string | null;
  /** 上次更新的时间 */
  LastUpdateTime?: string | null;
}

/** 单条终止条件（key-value 结构） */
declare interface StoppingConditionItem {
  /** 指标名，达到对应 Value 阈值后停止，常见取值： "MaxTTFT": 最大 TTFT（秒） "MaxTPOT": 最大 TPOT（秒） "MaxE2E": 最大 E2E（秒） */
  Key?: string;
  /** 该指标对应的阈值 */
  Value?: number;
}

/** 存储额外配置 */
declare interface StorageExtraConf {
  /** cfs的存储类型 // HP:通用性能型 // SD:通用标准型 // TP:turbo性能型 // TB:turbo标准型 // THP:吞吐型 */
  CFSStorageType?: string;
  /** cfs的协议 */
  CFSProtocol?: string;
}

/** 子账号信息 */
declare interface SubAccountInfo {
  /** 腾讯云主账号UIN */
  Uin?: string;
  /** 腾讯云子账号UIN */
  SubUin?: string;
  /** 子账号名称 */
  SubUinName?: string;
  /** 子账号在Linux下的UID */
  LinuxUid?: number;
  /** 子账号在Linux下的GID */
  LinuxGid?: number;
  /** 子账号在Linux下的用户名 */
  LinuxUserName?: string;
  /** 是否开启 root 登录 */
  EnableRootLogin?: boolean;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 主观评测对比表格数据点 */
declare interface SubevalCompMetric {
  /** 当前数据是哪个任务评出来的（ID） */
  TaskId?: string | null;
  /** 当前数据是哪个任务评出来的（任务名） */
  TaskName?: string | null;
  /** 当前数据是任务的哪个模型评出来的：行名 */
  Model?: EvalModel | null;
  /** 当前数据是任务的哪个CFS的数据集评出来的：列名 */
  Dataset?: SimpleCFSConfig | null;
  /** 当前数据的值 */
  Value?: number | null;
}

/** 主观评测对比数据 */
declare interface SubevalCompResult {
  /** 当前是哪个指标对应的数据 */
  MetricName?: string | null;
  /** 主观评测对比表格数据点 */
  SubevalCompMetrics?: SubevalCompMetric[] | null;
}

/** Evaluation */
declare interface SubjectiveEvaluation {
  /** 任务ID */
  TaskId?: string | null;
  /** 评测名称 */
  Name?: string | null;
  /** 进度 */
  Progress?: number | null;
  /** 状态 */
  Status?: string | null;
  /** 失败原因 */
  FailureReason?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 计费与资源 */
  ChargeType?: string | null;
  /** 计费与资源 */
  ResourceGroupId?: string | null;
  /** 计费与资源 */
  Resources?: ResourceInfo | null;
  /** 资源类型 */
  InstanceType?: string | null;
  /** 资源组名称 */
  ResourceGroupName?: string | null;
  /** 错误码 */
  FailureCode?: string | null;
  /** 计费信息 */
  BillingInfo?: string | null;
  /** 计费状态 */
  BusinessStatus?: string | null;
  /** 评测的模型列表 */
  Models?: EvalModel[] | null;
  /** 评测集 */
  Datasets?: SimpleCFSConfig[] | null;
  /** 标签 */
  Tags?: Tag[] | null;
  /** 资源组类型 */
  ResourceGroupSWType?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** Uin */
  Uin?: string;
  /** SubUin */
  SubUin?: string;
  /** SubUinName */
  SubUinName?: string;
  /** Region */
  Region?: string;
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 已运行时长（秒） */
  DurationInSeconds?: number;
  /** 估算剩余时长如果EndTime存在且不为空，则 DurationInSeconds := time.Now() - StartTime否则为估算剩余时长 */
  RemainingDurationInSeconds?: number;
  /** 评测进度详情 */
  Events?: ObjevalEvent[];
  /** 模型第一个评测集完成的时间 */
  FirstCompletionTime?: string;
  /** 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致 */
  MainTaskId?: string;
  /** 逻辑任务内的执行序号，从 1 开始 */
  ExecutionSeq?: number;
  /** 本次 execution 进入终态的时间，RFC3339；未终态时为空 */
  EndTime?: string;
  /** 是否为该逻辑任务下最新 execution（冗余展示字段） */
  IsLatest?: boolean;
  /** 同逻辑任务下全部 execution 摘要；仅当列表请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前） */
  ExecutionRecords?: ExecutionRecord[] | null;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 资源所属工作空间 ID，默认空间为 "0" */
  TiProjectId?: string;
}

/** 评测详细进度 */
declare interface SubjectiveEvaluationEvent {
  /** // Subject 事件主题：// MODEL_DEPLOYMENT: 模型部署 -> 列表页// MODEL: 评测当前模型 -> 结果页// MODEL_DATASET: 评测当前数据集 -> 列表页 + 结果页 */
  Subject?: string;
  /** 状态 */
  Status?: string;
  /** 关于哪个模型（从 1 开始） */
  ModelIndex?: number;
  /** 关于哪个评测集（从 1 开始） */
  DatasetIndex?: number;
  /** 进度的总量 */
  TotalCount?: number;
  /** 进度的已完成量 */
  FinishedCount?: number;
  /** 事件开始时间 */
  StartTime?: string;
  /** 事件结束时间 */
  EndTime?: string;
  /** 已持续时长（秒） */
  DurationInSeconds?: number;
  /** 预估剩余时长（秒） */
  RemainingDurationInSeconds?: number;
  /** 评测时间附属信息 */
  Attachments?: EvaluationEventAttachment[];
  /** 评测集 */
  Dataset?: SimpleCFSConfig;
  /** 模型 */
  Model?: EvalModel;
  /** 任务模式 */
  JobMode?: string;
  /** 失败原因错误码；Status 为 PENDING 时可能承载排队原因对应的错误码；空字符串表示无 */
  FailureCode?: string;
  /** 失败原因；Status 为 PENDING 时可能承载排队原因；空字符串表示无 */
  FailureReason?: string;
}

/** SubjectiveMetric */
declare interface SubjectiveMetric {
  /** 指标值 */
  Value?: number | null;
}

/** 待评测模型服务的供应商配置；查询响应只返回 AuthorizationHTTPHeader.Key，不返回 Value */
declare interface Supplier {
  /** 供应商名称 */
  Name?: string;
  /** 供应商服务地址 */
  URL?: string;
  /** 调用对话补全的 Path 自1.9.9.4起本参数生效 */
  PathSuffix?: string;
  /** 查询响应仅返回 Key，不返回 Value。 修改时 Key 非空且 Value 为空表示保留原 Value，Key 与 Value 都为空表示清空鉴权。 */
  AuthorizationHTTPHeader?: AuthorizationHTTPHeader;
  /** 负责人列表 */
  AdministratorList?: UserBriefInfo[] | null;
  /** 该供应商下的模型配置列表，至少一个元素 */
  ModelInfoList?: EvalModelInfo[] | null;
  /** 创建响应和查询响应返回；修改供应商时必填 */
  SupplierId?: string;
  /** 创建者 */
  Creator?: UserBriefInfo;
  /** 更新时间 */
  UpdateTime?: string;
  /** 创建时间 */
  CreateTime?: string;
}

/** 系统盘信息 */
declare interface SystemDisk {
  /** 云硬盘大小 */
  DiskSize?: number | null;
  /** 云硬盘类型 */
  DiskType?: string | null;
  /** 云硬盘ID */
  DiskId?: string | null;
  /** 所属的独享集群ID */
  CdcId?: string | null;
}

/** 系统盘配置 */
declare interface SystemDiskConfig {
  /** 系统盘类型：1-云硬盘，0-临时存储 */
  SystemDiskType?: number | null;
  /** 云硬盘信息 */
  CBSDisk?: CBSDisk | null;
}

/** tcp socket 健康探针检查行为 */
declare interface TCPSocketAction {
  /** 调用端口 */
  Port?: number;
}

/** 太极服务的调用信息 */
declare interface TJCallInfo {
  /** 调用地址 */
  HttpAddr?: string | null;
  /** token */
  Token?: string | null;
  /** 调用示例 */
  CallExample?: string | null;
}

/** 描述腾讯云标签 */
declare interface Tag {
  /** 标签键 */
  TagKey: string | null;
  /** 标签值 */
  TagValue: string | null;
}

/** Tag过滤参数 */
declare interface TagFilter {
  /** 标签键 */
  TagKey?: string;
  /** 多个标签值 */
  TagValues?: string[];
}

/** 任务占用的资源信息 */
declare interface TaskResourceInfo {
  /** 单节点 CPU 资源，单位：1/1000 核 */
  CpuNum?: number;
  /** 单节点内存资源，单位：1 MB */
  Memory?: number;
  /** 单节点 GPU 数量，单位：1/100 卡 */
  GpuNum?: number;
  /** 节点 GPU 类型 */
  GpuType?: string;
  /** 节点数量 */
  InstanceCount?: number;
  /** 是否开启 RDMA */
  EnableRDMA?: boolean;
}

/** 评测第三方模型API信息 */
declare interface ThirdPartyAPIInfo {
  /** 第三方URL */
  URL?: string;
  /** 评测第三方服务鉴权HTTP Header信息 */
  AuthorizationHTTPHeader?: AuthorizationHTTPHeader;
  /** 调用对话补全的 Path */
  PathSuffix?: string;
}

/** 训练超参 */
declare interface TrainParam {
  /** 参数名 */
  Name?: string | null;
  /** 默认参数值 */
  DefaultValue?: string | null;
  /** 参数注释 */
  Comment?: string | null;
  /** 参数类型 */
  Type?: string | null;
  /** 是否必选 */
  Required?: boolean;
  /** 参数值 */
  Value?: string;
  /** 参数范围 */
  Range?: string[];
  /** 参数选项 */
  Enum?: string[];
}

/** 训练诊断工具配置 */
declare interface TrainToolConfig {
  /** 是否开启 Hang 检测默认值：false */
  EnableHangMonitor?: boolean;
  /** Hang 检测的节点列表 */
  HangMonitorNodes?: string[];
  /** Hang 超时时间取值范围：[1, 14400]单位：分 */
  LogHangTimeoutInMinute?: number;
  /** 是否开启训练诊断默认值：false只能在创建任务时指定，运行中不可修改；任务重启沿用创建时的值。 */
  EnableProfiling?: boolean;
}

/** 模型版本列表 */
declare interface TrainingModelVersionDTO {
  /** 模型id */
  TrainingModelId?: string;
  /** 模型版本id */
  TrainingModelVersionId?: string;
  /** 模型版本 */
  TrainingModelVersion?: string;
  /** 模型来源 */
  TrainingModelSource?: string;
  /** 创建时间 */
  TrainingModelCreateTime?: string;
  /** 创建人uin */
  TrainingModelCreator?: string;
  /** 算法框架 */
  AlgorithmFramework?: string;
  /** 推理环境 */
  ReasoningEnvironment?: string;
  /** 推理环境来源 */
  ReasoningEnvironmentSource?: string;
  /** 模型指标 */
  TrainingModelIndex?: string;
  /** 训练任务名称 */
  TrainingJobName?: string;
  /** 模型cos路径 */
  TrainingModelCosPath?: CosPathInfo;
  /** 模型名称 */
  TrainingModelName?: string;
  /** 训练任务id */
  TrainingJobId?: string;
  /** 自定义推理环境 */
  ReasoningImageInfo?: ImageInfo;
  /** 模型版本创建时间 */
  CreateTime?: string;
  /** 模型处理状态STATUS_SUCCESS：导入成功，STATUS_FAILED：导入失败 ，STATUS_RUNNING：导入中 */
  TrainingModelStatus?: string | null;
  /** 模型处理进度 */
  TrainingModelProgress?: number | null;
  /** 模型错误信息 */
  TrainingModelErrorMsg?: string | null;
  /** 模型格式 */
  TrainingModelFormat?: string | null;
  /** 模型版本类型 */
  VersionType?: string | null;
  /** GPU类型 */
  GPUType?: string | null;
  /** 模型自动清理开关 */
  AutoClean?: string | null;
  /** 模型清理周期 */
  ModelCleanPeriod?: number | null;
  /** 模型数量保留上限 */
  MaxReservedModels?: number | null;
  /** 模型热更新目录 */
  ModelHotUpdatePath?: CosPathInfo | null;
  /** 推理环境id */
  ReasoningEnvironmentId?: string | null;
  /** 训练任务版本 */
  TrainingJobVersion?: string | null;
  /** 训练偏好 */
  TrainingPreference?: string | null;
  /** 自动学习任务id */
  AutoMLTaskId?: string | null;
  /** 是否QAT模型 */
  IsQAT?: boolean | null;
}

/** 训练任务详情 */
declare interface TrainingTaskDetail {
  /** 训练任务ID */
  Id?: string;
  /** 训练任务名称 */
  Name?: string;
  /** 主账号uin */
  Uin?: string;
  /** 子账号uin */
  SubUin?: string;
  /** 创建者名称 */
  SubUinName?: string | null;
  /** 地域 */
  Region?: string;
  /** 训练框架名称，eg：SPARK、PYSPARK、TENSORFLOW、PYTORCH */
  FrameworkName?: string | null;
  /** 训练框架版本 */
  FrameworkVersion?: string | null;
  /** 框架运行环境 */
  FrameworkEnvironment?: string | null;
  /** 计费模式 */
  ChargeType?: string;
  /** 预付费专用资源组 */
  ResourceGroupId?: string | null;
  /** 资源配置 */
  ResourceConfigInfos?: ResourceConfigInfo[];
  /** 标签 */
  Tags?: Tag[] | null;
  /** 训练模式，eg：PS_WORKER、DDP、MPI、HOROVOD */
  TrainingMode?: string | null;
  /** 代码包 */
  CodePackagePath?: CosPathInfo;
  /** 启动命令信息 */
  StartCmdInfo?: StartCmdInfo;
  /** 数据来源，eg：DATASET、COS */
  DataSource?: string | null;
  /** 数据配置 */
  DataConfigs?: DataConfig[] | null;
  /** 调优参数 */
  TuningParameters?: string | null;
  /** 训练输出 */
  Output?: CosPathInfo;
  /** 是否上报日志 */
  LogEnable?: boolean;
  /** 日志配置 */
  LogConfig?: LogConfig | null;
  /** VPC ID */
  VpcId?: string | null;
  /** 子网ID */
  SubnetId?: string | null;
  /** 自定义镜像信息 */
  ImageInfo?: ImageInfo | null;
  /** 运行时长 */
  RuntimeInSeconds?: number | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 训练开始时间 */
  StartTime?: string | null;
  /** 计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中 */
  ChargeStatus?: string;
  /** 最近一次实例ID */
  LatestInstanceId?: string | null;
  /** TensorBoard ID */
  TensorBoardId?: string | null;
  /** 备注 */
  Remark?: string | null;
  /** 失败原因 */
  FailureReason?: string | null;
  /** 更新时间 */
  UpdateTime?: string;
  /** 训练结束时间 */
  EndTime?: string | null;
  /** 计费金额信息，eg：2.00元/小时 (按量计费) */
  BillingInfo?: string | null;
  /** 预付费专用资源组名称 */
  ResourceGroupName?: string | null;
  /** 任务信息 */
  Message?: string | null;
  /** 任务状态枚举值：SUBMITTING： 提交中PENDING： 排队中STARTING： 启动中RUNNING： 运行中STOPPING： 停止中STOPPED： 已停止SUCCEED： 已完成FAILED： 异常SUBMIT_FAILED： 提交失败 */
  Status?: string;
  /** 回调地址 */
  CallbackUrl?: string | null;
  /** 任务关联的代码仓库配置 */
  CodeRepos?: CodeRepoConfig[];
  /** 暴露网络配置 */
  ExposeNetworkConfig?: ExposeNetworkConfig;
  /** 操作者信息 */
  OperatorInfo?: OperatorInfo;
}

/** 出参类型 */
declare interface TrainingTaskSetItem {
  /** 训练任务ID */
  Id?: string;
  /** 训练任务名称 */
  Name?: string;
  /** 框架名称 */
  FrameworkName?: string | null;
  /** 训练框架版本 */
  FrameworkVersion?: string | null;
  /** 框架运行环境 */
  FrameworkEnvironment?: string | null;
  /** 计费模式 */
  ChargeType?: string;
  /** 计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中 */
  ChargeStatus?: string;
  /** 预付费专用资源组 */
  ResourceGroupId?: string | null;
  /** 资源配置 */
  ResourceConfigInfos?: ResourceConfigInfo[];
  /** 训练模式eg：PS_WORKER、DDP、MPI、HOROVOD */
  TrainingMode?: string | null;
  /** 任务状态枚举值：SUBMITTING： 提交中PENDING： 排队中STARTING： 启动中RUNNING： 运行中STOPPING： 停止中STOPPED： 已停止FAILED： 异常SUCCEED： 已完成SUBMIT_FAILED： 提交失败 */
  Status?: string;
  /** 运行时长 */
  RuntimeInSeconds?: number | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 训练开始时间 */
  StartTime?: string | null;
  /** 训练结束时间 */
  EndTime?: string | null;
  /** 训练输出 */
  Output?: CosPathInfo;
  /** 失败原因 */
  FailureReason?: string | null;
  /** 更新时间 */
  UpdateTime?: string;
  /** 计费金额信息，eg：2.00元/小时 (按量计费) */
  BillingInfo?: string;
  /** 预付费专用资源组名称 */
  ResourceGroupName?: string;
  /** 自定义镜像信息 */
  ImageInfo?: ImageInfo | null;
  /** 任务信息 */
  Message?: string | null;
  /** 标签配置 */
  Tags?: Tag[] | null;
  /** 回调地址 */
  CallbackUrl?: string | null;
  /** 任务subUin信息 */
  SubUin?: string | null;
  /** 任务创建者名称 */
  SubUinName?: string | null;
  /** 任务AppId */
  AppId?: string;
  /** 环境变量 */
  Envs?: EnvVar[];
  /** 操作者信息 */
  LatestOperatorInfo?: OperatorInfo;
  /** 训练任务最新实例ID */
  LatestInstanceId?: string;
}

/** 大模型生成Token统计 */
declare interface Usage {
  /** 生成的token数目 */
  CompletionTokens?: number;
  /** 输入的token数目 */
  PromptTokens?: number;
  /** 总共token数目 */
  TotalTokens?: number;
}

/** 用户简要信息 */
declare interface UserBriefInfo {
  /** 子用户uin */
  SubUin?: string | null;
  /** 子用户名 */
  SubUinName?: string | null;
}

/** 跨账号 CLS 拉取的公共配置（PullMode / 账号配置 / 地域） */
declare interface UserLogConfig {
  /** 拉取模式 */
  PullMode?: string;
  /** 跨账号拉取配置 【后端校验】 PullMode == `CROSS_ACCOUNT` 时必填 */
  CrossAccountConfig?: CrossAccountConfig;
  /** 跨账号拉取的 CLS 地域 */
  Region?: string;
}

/** 用户+角色信息 */
declare interface UserRoleInfo {
  /** 子账号 */
  SubUin?: string;
  /** 名称 */
  NickName?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 角色列表 */
  Roles?: RoleInfo[];
}

/** 预付费纳管节点VPC信息 */
declare interface VPCInfo {
  /** vpc id */
  VpcId?: string | null;
  /** subnet id */
  SubnetId?: string | null;
  /** 内网IP地址 */
  PrivateIpAddresses?: string[] | null;
  /** 是否作为VPC网关 */
  AsVpcGateway?: boolean | null;
  /** ip v6地址数 */
  Ipv6AddressCount?: number | null;
}

/** 私有网络相关信息配置 */
declare interface VirtualPrivateCloud {
  /** vpcid */
  VpcId?: string;
  /** 子网id */
  SubnetId?: string;
  /** 是否是VpcGateway */
  AsVpcGateway?: boolean;
  /** ip */
  PrivateIpAddresses?: string[];
  /** 0 */
  Ipv6AddressCount?: number;
}

/** 外部挂载信息 */
declare interface VolumeMount {
  /** cfs的配置信息 */
  CFSConfig?: CFSConfig;
  /** 挂载源类型，CFS、COS、PUBLIC_DATA_SOURCE，默认为CFS */
  VolumeSourceType?: string;
  /** 自定义容器内挂载路径 */
  MountPath?: string | null;
  /** 挂载数据源时的配置信息 */
  PublicDataSource?: PublicDataSourceFS;
}

/** Notebook SSH配置私有连接详细信息 */
declare interface VpcSSHInfo {
  /** vpc id */
  VpcId?: string;
  /** 子网Id */
  SubnetId?: string;
  /** 用户自定义映射域名 */
  MappingDomain?: string;
  /** 终端节点VIP */
  PrivateLinkVip?: string;
  /** SSH端口 */
  Port?: number;
  /** ssh访问命令 */
  LoginCommand?: string;
}

/** 模型评测预热配置 */
declare interface WarmupConfig {
  /** 预热时长（秒） */
  WarmupDurationInSeconds?: number;
  /** 预热并发数 */
  WarmupConcurrency?: number;
  /** 预热数据集 */
  WarmupDataset?: WarmupDataset;
}

/** 模型性能评测预热数据集 */
declare interface WarmupDataset {
  /** 预热数据来源，`INPUT` 使用 Dataset 字段，`EVALUATION_SET` 使用 EvaluationSet 字段，`RANDOM` 使用随机数据 */
  Source?: string;
  /** 预热数据集输入，Source 为 `INPUT` 时填写 */
  Dataset?: SimpleCFSConfig;
  /** 预热使用的评测项，Source 为 `EVALUATION_SET` 时填写 */
  EvaluationSet?: EvaluationSet;
}

/** 任务生命周期中的非致命错误信息 */
declare interface Warning {
  /** warning原因 */
  Reason?: string | null;
  /** warning详细信息 */
  Message?: string | null;
}

/** 服务的权重 */
declare interface WeightEntry {
  /** 服务id */
  ServiceId: string;
  /** 流量权重值，ServiceGroup 下，不同服务版本根据权重比例分配流量 */
  Weight: number;
}

/** 指标和权重 */
declare interface WeightOfMetric {
  /** 指标名 */
  MetricName?: string;
  /** 指标的权重 */
  Weight?: number;
}

/** 数据集与指标权重 */
declare interface WeightsOfDataset {
  /** 评测集索引，从1开始 */
  DatasetIndex?: number;
  /** 该评测集分数占整体分数的权重 */
  Weight?: number;
  /** 指标的名称和权重 */
  MetricsWeights?: WeightOfMetric[];
}

/** 使用WhichModel来指定是哪个任务评测的第几个模型（因为多个任务可能评了同一个模型，被当作不同模型对待——见需求单评论）https://tapd.woa.com/tapd_fe/20421924/story/detail/1020421924118674103 */
declare interface WhichModel {
  /** 指定选的这个模型是哪个任务评测的 */
  TaskId: string | null;
  /** 指定选的这个模型是这个任务评测的第几个模型 */
  ModelIndex: number | null;
}

/** 开发机 worker 参数 */
declare interface WorkerConfig {
  /** 开启 */
  Enable?: boolean;
}

/** 工作负载的状态 */
declare interface WorkloadStatus {
  /** 当前实例数 */
  Replicas: number;
  /** 更新的实例数 */
  UpdatedReplicas: number;
  /** 就绪的实例数 */
  ReadyReplicas: number;
  /** 可用的实例数 */
  AvailableReplicas: number;
  /** 不可用的实例数 */
  UnavailableReplicas: number;
  /** Normal	正常运行中Abnormal	服务异常，例如容器启动失败等Waiting	服务等待中，例如容器下载镜像过程等Stopped 已停止 Pending 启动中Stopping 停止中 */
  Status: string;
  /** 工作负载的状况信息 */
  StatefulSetCondition?: StatefulSetCondition[];
  /** 工作负载历史的状况信息 */
  Conditions?: StatefulSetCondition[];
  /** 状态异常时，展示原因 */
  Reason?: string | null;
}

/** 工作空间 */
declare interface Workspace {
  /** 项目ID */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 绑定的资源组信息 */
  ResourceGroups?: ResourceGroupInWorkspace[];
  /** 当前用户对此空间拥有的权限 */
  ActionType?: string[];
  /** 工作空间状态 */
  Status?: string;
}

/** 工作空间简要信息 */
declare interface WorkspaceBriefInfo {
  /** 工作空间ID */
  TiProjectId?: string;
  /** 工作空间名 */
  TiProjectName?: string;
}

/** 工作空间任务信息 */
declare interface WorkspaceTaskInfo {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 地域 */
  Region?: string;
  /** 任务类型 */
  ResourceTaskType?: string;
  /** 任务所属资源组 */
  ResourceGroupId?: string;
}

/** 可用区基础信息 */
declare interface ZoneInfo {
  /** 可用区名 */
  Zone?: string;
  /** 可用区ID */
  ZoneId?: number;
}

declare interface ChatCompletionRequest {
  /** 对话的目标模型ID。自行部署的开源大模型聊天：部署的模型服务组ID，形如ms-q7pfr29p。 */
  Model: string;
  /** 输入对话历史。旧的对话在前，数组中最后一项应该为这次的问题。 */
  Messages: Message[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 仅当模型为自行部署的开源大模型时生效。采样随机值，默认值为0.7，取值范围[0,2]。较高的值(如0.8)将使输出更加随机，而较低的值(如0.2)将使输出更加确定。建议仅修改此参数或TopP，但不建议两者都修改。 */
  Temperature?: number;
  /** 仅当模型为自行部署的开源大模型时生效。核采样，默认值为1，取值范围[0,1]。指的是预先设置一个概率界限 p，然后将所有可能生成的token，根据概率大小从高到低排列，依次选取。当这些选取的token的累积概率大于或等于 p 值时停止，然后从已经选取的token中进行采样，生成下一个token。例如top_p为0.1时意味着模型只考虑累积概率为10%的token。建议仅修改此参数或Temperature，不建议两者都修改。 */
  TopP?: number;
  /** 仅当模型为自行部署的开源大模型时生效。默认 512，模型可生成内容的最长 token 数量，最大不能超过模型支持的上下文长度。 */
  MaxTokens?: number;
}

declare interface ChatCompletionResponse {
  /** 对话的模型服务组ID */
  Model?: string;
  /** 本次问答的答案。 */
  Choices?: Choice[];
  /** 会话Id。 */
  Id?: string;
  /** token统计 */
  Usage?: Usage;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAggregatedMetricConfigRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 聚合指标配置 */
  AggregatedMetricConfig?: AggregatedMetricConfig;
}

declare interface CreateAggregatedMetricConfigResponse {
  /** 聚合指标配置ID */
  AggregatedMetricConfigId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBaselineRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 基线标准 */
  Baseline?: Baseline;
}

declare interface CreateBaselineResponse {
  /** 基线标准ID */
  BaselineId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBillingInstanceSemiCheckTaskRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 计费类型 */
  ChargeType?: string;
  /** cvm实例id */
  CVMInstanceIds?: string[];
}

declare interface CreateBillingInstanceSemiCheckTaskResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBillingPostpaidSWInstancesRequest {
  /** 资源组ID */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 纳管的CVM节点列表 */
  CVMInstanceIds?: string[];
  /** 第三方节点 */
  ExternalNodes?: ExternalNode[];
  /** 竞价资源购买节点 */
  SpotPaidNodes?: SpotPaidNode[];
}

declare interface CreateBillingPostpaidSWInstancesResponse {
  /** 纳管失败的节点列表 */
  FailedCVMInstances?: FailedPostpaidSWInstance[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBillingResourceGroupRequest {
  /** 资源组名称注意：此字段仅支持英文、数字、下划线 _、短横 -，只能以英文、数字开头，长度为60个字注意：此字段相同地域相同资源组类型下不可同名。 */
  Name: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组类型;枚举值:空: 通用, TRAIN: 训练, INFERENCE: 推理 */
  Type?: string;
  /** 资源组标签列表注意：此字段从腾讯云标签服务获取。 */
  TagSet?: Tag[];
  /** 纳管资源组类型，可填空、NORMAL、SW */
  SWType?: string;
  /** 调度策略 */
  ScheduleStrategy?: string;
  /** 是否限制GPU按比例申请资源 */
  GpuPackageEnabled?: boolean;
  /** 资源组负责人 */
  SupervisorUins?: string[];
  /** 资源出借范围 */
  ResourceLendingScopes?: string[];
  /** 是否热备资源组 */
  IsHotBackupResourceGroup?: boolean;
  /** 需要关联的工作空间ID列表 */
  AttachedWorkspaceIds?: string[];
  /** 是否启用空间编辑, true-启用，false-禁用 */
  SpaceEditEnabled?: boolean;
  /** 第三方资源组关联的VpcId */
  VpcId?: string;
  /** 第三方资源组关联的子网ID */
  SubnetId?: string;
  /** 资源组节点来源类型枚举值：TIDE： 潮汐EXCLUSIVE： 独占 */
  ResourceMode?: string;
  /** 调度策略模式：form=表单模式，json=JSON模式；不传默认 json枚举值：form： 表单模式json： JSON模式 */
  ScheduleStrategyMode?: string;
  /** 表单模式调度策略参数 */
  ScheduleStrategyForm?: ScheduleStrategyForm;
}

declare interface CreateBillingResourceGroupResponse {
  /** 资源组id; */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBillingResourceInstanceHealthCheckTaskRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface CreateBillingResourceInstanceHealthCheckTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBillingResourceInstanceRequest {
  /** 资源组节点id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface CreateBillingResourceInstanceResponse {
  /** 校验结果 true: 有权限 false 无权限 */
  CheckResult?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataSourceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据源名称 */
  Name?: string;
  /** 数据源类型英文名 */
  Type?: string;
  /** 数据源权限，取值有RW RO */
  Permission?: string;
  /** 存储实例ID */
  StorageId?: string;
  /** 数据源挂载配置 */
  MountConfigure?: MountConfigureInfo;
  /** 标签配置 */
  Tags?: Tag[];
  /** 挂载数据源时默认填充的容器内路径 */
  ContainerPath?: string;
}

declare interface CreateDataSourceResponse {
  /** 数据源ID */
  Id?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatasetRequest {
  /** 数据集名称，不超过60个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头 */
  DatasetName: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据集类型枚举值：TYPE_DATASET_IMAGE： 图片TYPE_DATASET_LLM： 大模型TYPE_DATASET_TABLE： 表格TYPE_DATASET_OTHER： 其他 */
  DatasetType?: string;
  /** 数据源cos路径 */
  StorageDataPath?: CosPathInfo;
  /** 数据集标签cos存储路径 */
  StorageLabelPath?: CosPathInfo;
  /** 数据集标签 */
  DatasetTags?: Tag[];
  /** 数据集标注状态枚举值：STATUS_NON_ANNOTATED： 未标注STATUS_ANNOTATED： 已标注 */
  AnnotationStatus?: string;
  /** 标注类型枚举值：ANNOTATION_TYPE_CLASSIFICATION： 图片分类ANNOTATION_TYPE_DETECTION： 目标检测ANNOTATION_TYPE_SEGMENTATION： 图片分割ANNOTATION_TYPE_TRACKING： 目标跟踪ANNOTATION_TYPE_OCR： OCR */
  AnnotationType?: string;
  /** 标注格式枚举值：ANNOTATION_FORMAT_TI： TI-ONE平台格式ANNOTATION_FORMAT_PASCAL： Pascal Voc格式ANNOTATION_FORMAT_COCO： COCO格式ANNOTATION_FORMAT_FILE： 文件目录结构 */
  AnnotationFormat?: string;
  /** 表头信息 */
  SchemaInfos?: SchemaInfo[];
  /** 数据是否存在表头 */
  IsSchemaExisted?: boolean;
  /** 导入文件粒度枚举值：TYPE_TEXT_LINE： 按行TYPE_TEXT_FILE： 按文件 */
  ContentType?: string;
  /** 数据集建模一级类别枚举值：LLM： 大模型建模CV： 传统CV建模STRUCTURE： 大数据建模OTHER： 其它 */
  DatasetScene?: string;
  /** 数据集标签。 */
  SceneTags?: string[];
  /** 数据集CFS配置。仅支持LLM场景 */
  CFSConfig?: CFSConfig;
}

declare interface CreateDatasetResponse {
  /** 数据集ID */
  DatasetId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationCustomSpecRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务配置 */
  CustomSpec?: EvaluationCustomSpec;
}

declare interface CreateEvaluationCustomSpecResponse {
  /** 用户任务配置ID */
  SpecId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationDatasetMetricsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** ID指标和数据集 */
  DatasetMetricsId?: string;
  /** 该数据集包含的指标配置 */
  UserMetrics?: EvaluationMetricConfig[];
}

declare interface CreateEvaluationDatasetMetricsResponse {
  /** 该数据集-指标配置的ID */
  DatasetMetricsId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationJudgeTemplateRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 模板名称 */
  Name?: string;
  /** 模板内容 */
  Content?: string;
  /** 模板类型，包含前处理、后处理与打分三种类型 */
  NodeType?: string;
}

declare interface CreateEvaluationJudgeTemplateResponse {
  /** 打分模板ID */
  TemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationModelInfoRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 供应商及其下的模型列表；ModelInfoList 至少一个元素 */
  Supplier?: Supplier;
}

declare interface CreateEvaluationModelInfoResponse {
  /** 新建的供应商 ID */
  SupplierId?: string;
  /** 新建的模型 ID 列表，顺序与请求的 ModelInfoList 一致 */
  ModelInfoIds?: string[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationSetRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测项 */
  EvaluationSet?: EvaluationSet;
}

declare interface CreateEvaluationSetResponse {
  /** 评测项ID */
  EvaluationSetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEvaluationTemplateRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测模板 */
  EvaluationTemplate?: EvaluationTemplate;
}

declare interface CreateEvaluationTemplateResponse {
  /** 评测模板ID */
  EvaluationTemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateExportRequest {
  /** 服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测枚举值：- TRAIN- NOTEBOOK- INFER- BATCH */
  Service: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：- Service类型为TRAIN： 调用[DescribeTrainingTask接口](/document/product/851/75089)查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceId- Service类型为NOTEBOOK： 调用[DescribeNotebook接口](/document/product/851/95662)查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodName- Service类型为INFER： 调用[DescribeModelServiceGroup接口](/document/product/851/82285)查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceId- Service类型为BATCH： 调用[DescribeBatchTask接口](/document/product/851/80180)查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId */
  ServiceId?: string;
  /** 日志查询开始时间（RFC3339格式的时间字符串），默认值为当前时间的前一个小时 */
  StartTime?: string;
  /** 日志查询结束时间（RFC3339格式的时间字符串），开始时间和结束时间必须同时填或同时不填，默认值为当前时间 */
  EndTime?: string;
  /** 日志导出数据格式。json，csv，默认为csv */
  Format?: string;
  /** Pod的名称，即需要查询服务对应的Pod，和Service参数对应，不同Service的PodName获取方式不同，具体如下：- Service类型为TRAIN： 调用[DescribeTrainingTaskPods接口](/document/product/851/75088)查询训练任务pod列表，PodName为接口返回值中Response.PodNames- Service类型为NOTEBOOK： 调用[DescribeNotebook接口](/document/product/851/95662)查询Notebook详情，PodName为接口返回值中Response.NotebookDetail.PodName- Service类型为INFER： 调用[DescribeModelService接口](/document/product/851/82287)查询单个服务详情，PodName为接口返回值中Response.Service.ServiceInfo.PodInfos- Service类型为BATCH： 调用[DescribeBatchTask接口](/document/product/851/80180)查询跑批任务详情，PodName为接口返回值中Response.BatchTaskDetail. PodList注：支持结尾通配符* */
  PodName?: string;
  /** 描述任务的类型 */
  JobCategory?: string;
  /** 实例的类型 */
  InstanceType?: string;
  /** 查实例Id */
  InstanceId?: string;
  /** 日志类型： PLATFORM_INIT, PLATFORM_SANITY_CHECK, USER */
  Type?: string;
}

declare interface CreateExportResponse {
  /** 日志下载任务的ID */
  ExportId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelServiceAuthTokenRequest {
  /** 服务组 id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** token 名称 */
  Name?: string;
  /** Description 描述 */
  Description?: string;
}

declare interface CreateModelServiceAuthTokenResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelServiceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 新增版本时需要填写 */
  ServiceGroupId?: string;
  /** 不超过60个字，仅支持英文、数字、下划线"_"、短横"-"，只能以英文、数字开头 */
  ServiceGroupName?: string;
  /** 模型服务的描述 */
  ServiceDescription?: string;
  /** 付费模式,有 PREPAID （包年包月）和 POSTPAID_BY_HOUR（按量付费） */
  ChargeType?: string;
  /** 预付费模式下所属的资源组id，同服务组下唯一 */
  ResourceGroupId?: string;
  /** 模型信息，需要挂载模型时填写 */
  ModelInfo?: ModelInfo;
  /** 镜像信息，配置服务运行所需的镜像地址等信息 */
  ImageInfo?: ImageInfo;
  /** 环境变量，可选参数，用于配置容器中的环境变量 */
  Env?: EnvVar[];
  /** 资源描述，指定包年包月模式下的cpu,mem,gpu等信息，后付费无需填写 */
  Resources?: ResourceInfo;
  /** 使用DescribeBillingSpecs接口返回的规格列表中的值，或者参考实例列表:TI.S.MEDIUM.POST 2C4GTI.S.LARGE.POST 4C8GTI.S.2XLARGE16.POST 8C16GTI.S.2XLARGE32.POST 8C32GTI.S.4XLARGE32.POST 16C32GTI.S.4XLARGE64.POST 16C64GTI.S.6XLARGE48.POST 24C48GTI.S.6XLARGE96.POST 24C96GTI.S.8XLARGE64.POST 32C64GTI.S.8XLARGE128.POST 32C128GTI.GN7.LARGE20.POST 4C20G T41/4TI.GN7.2XLARGE40.POST 10C40G T41/2TI.GN7.2XLARGE32.POST 8C32G T41TI.GN7.5XLARGE80.POST 20C80G T41TI.GN7.8XLARGE128.POST 32C128G T41TI.GN7.10XLARGE160.POST 40C160G T42TI.GN7.20XLARGE320.POST 80C320G T4*4 */
  InstanceType?: string;
  /** 扩缩容类型 支持：自动 - "AUTO", 手动 - "MANUAL",默认为MANUAL */
  ScaleMode?: string;
  /** 实例数量, 不同计费模式和调节模式下对应关系如下PREPAID 和 POSTPAID_BY_HOUR:手动调节模式下对应 实例数量自动调节模式下对应 基于时间的默认策略的实例数量HYBRID_PAID:后付费实例手动调节模式下对应 实例数量后付费实例自动调节模式下对应 时间策略的默认策略的实例数量 */
  Replicas?: number;
  /** 自动伸缩信息 */
  HorizontalPodAutoscaler?: HorizontalPodAutoscaler;
  /** 是否开启日志投递，开启后需填写配置投递到指定cls */
  LogEnable?: boolean;
  /** 日志配置，需要投递服务日志到指定cls时填写 */
  LogConfig?: LogConfig;
  /** 是否开启接口鉴权，开启后自动生成token信息，访问需要token鉴权 */
  AuthorizationEnable?: boolean;
  /** 腾讯云标签 */
  Tags?: Tag[];
  /** 是否新增版本 */
  NewVersion?: boolean;
  /** 定时任务配置，使用定时策略时填写 */
  CronScaleJobs?: CronScaleJob[];
  /** 自动伸缩策略配置 HPA : 通过HPA进行弹性伸缩 CRON 通过定时任务进行伸缩 */
  ScaleStrategy?: string;
  /** 计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数 */
  HybridBillingPrepaidReplicas?: number;
  /** [AUTO_ML 自动学习，自动学习正式发布 AUTO_ML_FORMAL, DEFAULT 默认] */
  CreateSource?: string;
  /** 是否开启模型的热更新。默认不开启 */
  ModelHotUpdateEnable?: boolean;
  /** 定时停止配置 */
  ScheduledAction?: ScheduledAction;
  /** 挂载配置，目前只支持CFS */
  VolumeMount?: VolumeMount;
  /** 服务限速限流相关配置 */
  ServiceLimit?: ServiceLimit;
  /** 回调地址，用于回调创建服务状态信息，回调格式&amp;内容详情见：TI-ONE 接口回调说明 */
  CallbackUrl?: string;
  /** 是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。 */
  ModelTurboEnable?: boolean;
  /** 服务分类 */
  ServiceCategory?: string;
  /** 服务的启动命令，如遇特殊字符导致配置失败，可使用CommandBase64参数 */
  Command?: string;
  /** 是否开启TIONE内网访问外部，此功能仅支持后付费机型与从TIONE平台购买的预付费机型；使用从CVM选择资源组时此配置不生效。 */
  ServiceEIP?: ServiceEIP;
  /** 服务的启动命令，以base64格式进行输入，与Command同时配置时，仅当前参数生效 */
  CommandBase64?: string;
  /** 服务端口，仅在非内置镜像时生效，默认8501。不支持输入8501-8510,6006,9092 */
  ServicePort?: number;
  /** 服务的部署类型 [标准部署，分布式多机部署，] 默认STANDARD枚举值：STANDARD： 标准部署DIST： 多机分布式部署ROLE_SET： 多角色部署 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 服务的优雅退出时限。单位为秒，默认值为30，最小为1 */
  TerminationGracePeriodSeconds?: number;
  /** 服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束 */
  PreStopCommand?: string[];
  /** 是否启用 grpc 端口 */
  GrpcEnable?: boolean;
  /** 健康探针 */
  HealthProbe?: HealthProbe;
  /** 滚动更新策略 */
  RollingUpdate?: RollingUpdate;
  /** sidecar配置 */
  Sidecar?: SidecarSpec;
  /** 数据盘批量挂载配置，当前仅支持CFS，仅针对“模型来源-腾讯云存储、模型来源-腾讯云容器镜像、模型来源-资源组、模型来源-数据源”。 */
  VolumeMounts?: VolumeMount[];
  /** 调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用 */
  SchedulingStrategy?: string;
  /** 网关日志投递相关配置 */
  GatewayLogConfig?: LogConfig;
  /** 网关相关配置 */
  GatewayConfig?: GatewayConfig;
  /** 资源供应属性(潮汐/竞价等供应模式);空表示常规按量后付费 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 推理模板 ID */
  InferTemplateId?: string;
  /** 服务的优先级取值范围：[0, 9] */
  Priority?: number;
}

declare interface CreateModelServiceResponse {
  /** 生成的模型服务 */
  Service?: Service;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMountLimitRequest {
  /** 数据源类型英文名 */
  Type: string;
  /** 存储实例ID */
  StorageId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 限制开关是否开启，只有开启时才有限制，默认关闭 */
  LimitMount?: boolean;
}

declare interface CreateMountLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNotebookImageRequest {
  /** 镜像信息 */
  ImageInfo: ImageInfo;
  /** notebook id */
  NotebookId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 要保存的kernel数组 */
  Kernels?: string[];
  /** 是否保存到镜像中心 */
  RegisterToImageCenter?: boolean;
  /** 是否忽略无法被冻结的进程 */
  IgnoreUnfreezableProcesses?: boolean;
}

declare interface CreateNotebookImageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNotebookRequest {
  /** 名称。不超过60个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头 */
  Name: string;
  /** 计算资源付费模式 ，可选值为：PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费 */
  ChargeType: string;
  /** 计算资源配置 */
  ResourceConf: ResourceConf;
  /** 是否上报日志 */
  LogEnable: boolean;
  /** 是否ROOT权限 */
  RootAccess: boolean;
  /** 是否自动停止 */
  AutoStopping: boolean;
  /** 是否访问公网 */
  DirectInternetAccess: boolean;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组ID(for预付费) */
  ResourceGroupId?: string;
  /** Vpc-Id */
  VpcId?: string;
  /** 子网Id */
  SubnetId?: string;
  /** 存储的类型。取值包含：FREE：预付费的免费存储CLOUD_PREMIUM：高性能云硬盘CLOUD_SSD：SSD云硬盘CFS：CFS存储CFS_TURBO：CFS Turbo存储GooseFSx：GooseFSx存储 */
  VolumeSourceType?: string;
  /** 云硬盘存储卷大小，单位GB */
  VolumeSizeInGB?: number;
  /** CFS存储的配置 */
  VolumeSourceCFS?: CFSConfig;
  /** 日志配置 */
  LogConfig?: LogConfig;
  /** 生命周期脚本的ID */
  LifecycleScriptId?: string;
  /** 默认GIT存储库的ID */
  DefaultCodeRepoId?: string;
  /** 其他GIT存储库的ID，最多3个 */
  AdditionalCodeRepoIds?: string[];
  /** 自动停止时间，单位小时 */
  AutomaticStopTime?: number;
  /** 标签配置 */
  Tags?: Tag[];
  /** 数据存储挂载配置 */
  DataConfigs?: DataConfig[];
  /** 镜像信息 */
  ImageInfo?: ImageInfo;
  /** 镜像类型，包括SYSTEM、TCR、CCR */
  ImageType?: string;
  /** SSH配置信息 */
  SSHConfig?: SSHConfig;
  /** GooseFS存储配置 */
  VolumeSourceGooseFS?: GooseFS;
  /** 自定义环境变量 */
  Envs?: EnvVar[];
  /** 暴露开发机服务端口信息 */
  ExposePortConfig?: ExposePortConfig;
  /** 系统盘信息 */
  SystemDiskConfig?: SystemDiskConfig;
  /** 描述 */
  Description?: string;
  /** Isaac Sim GUI 配置 */
  IsaacSimConfig?: IsaacSimConfig;
  /** 开发机 worker 配置 */
  WorkerConfig?: WorkerConfig;
  /** 资源供应属性 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 队列ID */
  Queues?: string[];
}

declare interface CreateNotebookResponse {
  /** notebook标志 */
  Id?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateObjectiveEvaluationDraftRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID（如果是基于已创建的草稿进行编辑，保存时需要填写TaskId） */
  TaskId?: string;
  /** 用户创建草稿时需要提供名称，以重名校验 */
  Name?: string;
  /** 草稿内容，完全由前端解析、控制的字符串，后端不作修改 */
  Content?: string;
  /** 标签 */
  Tags?: Tag[];
}

declare interface CreateObjectiveEvaluationDraftResponse {
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateObjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 模型配置 */
  Models?: EvalModel[];
  /** 描述 */
  Description?: string;
  /** 创建来源 */
  CreateSource?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 资源组类型 */
  ResourceGroupSWType?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 评测集 */
  InputDatasets?: SimpleCFSConfig[];
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 草稿->任务需填写 */
  TaskId?: string;
  /** 评测模式 */
  Mode?: string;
  /** 自定义评测模式评测集资源 */
  JobResource?: EvaluationResource;
  /** 评测模板 */
  EvaluationTemplate?: EvaluationTemplate;
  /** 评测次数 */
  Repetition?: number;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

declare interface CreateObjectiveEvaluationResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePerformanceEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 性能评测配置 */
  PerformanceEvaluation?: PerformanceEvaluation;
}

declare interface CreatePerformanceEvaluationResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePresignedNotebookUrlRequest {
  /** Notebook ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface CreatePresignedNotebookUrlResponse {
  /** 携带认证TOKEN的URL */
  AuthorizedUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRoleRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 角色名称 */
  RoleName?: string;
  /** 角色备注 */
  Description?: string;
}

declare interface CreateRoleResponse {
  /** 角色ID */
  RoleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSubjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 模型配置 */
  Models?: EvalModel[];
  /** 描述 */
  Description?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 评测集 */
  InputDatasets?: SimpleCFSConfig[];
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 评测输出配置 */
  Output?: EvaluationOutput;
  /** 资源组纳管/托管类型 */
  ResourceGroupSWType?: string;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

declare interface CreateSubjectiveEvaluationResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTrainingModelRequest {
  /** 导入方式MODEL：导入新模型VERSION：导入新版本EXIST：导入现有版本 */
  ImportMethod: string;
  /** 推理环境来源（SYSTEM/CUSTOM） */
  ReasoningEnvironmentSource: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 模型名称，不超过60个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头 */
  TrainingModelName?: string;
  /** 标签配置 */
  Tags?: Tag[];
  /** 训练任务名称 */
  TrainingJobName?: string;
  /** 模型来源cos目录，以/结尾 */
  TrainingModelCosPath?: CosPathInfo;
  /** 算法框架 （PYTORCH/TENSORFLOW/DETECTRON2/PMML/MMDETECTION/ONNX) */
  AlgorithmFramework?: string;
  /** 推理环境 */
  ReasoningEnvironment?: string;
  /** 训练指标，最多支持1000字符 */
  TrainingModelIndex?: string;
  /** 模型版本 */
  TrainingModelVersion?: string;
  /** 自定义推理环境 */
  ReasoningImageInfo?: ImageInfo;
  /** 模型移动方式（CUT/COPY） */
  ModelMoveMode?: string;
  /** 训练任务ID */
  TrainingJobId?: string;
  /** 模型ID（导入新模型不需要，导入新版本需要） */
  TrainingModelId?: string;
  /** 模型存储cos目录 */
  ModelOutputPath?: CosPathInfo;
  /** 模型来源 （JOB/COS） */
  TrainingModelSource?: string;
  /** 模型偏好 */
  TrainingPreference?: string;
  /** 自动学习任务ID（已废弃） */
  AutoMLTaskId?: string;
  /** 任务版本 */
  TrainingJobVersion?: string;
  /** 模型版本类型；枚举值：NORMAL(通用) ACCELERATE(加速)注意: 默认为NORMAL */
  ModelVersionType?: string;
  /** 模型格式 （PYTORCH/TORCH_SCRIPT/DETECTRON2/SAVED_MODEL/FROZEN_GRAPH/PMML/MMDETECTION/ONNX/HUGGING_FACE_BERT/HUGGING_FACE_STABLE_DIFFUSION/HUGGING_FACE_STABLE_DIFFUSION_LORA/WEB_UI_STABLE_DIFFUSION） */
  ModelFormat?: string;
  /** 推理镜像ID */
  ReasoningEnvironmentId?: string;
  /** 模型自动清理开关(true/false)，当前版本仅支持SAVED_MODEL格式模型 */
  AutoClean?: string;
  /** 模型数量保留上限(默认值为24个，上限为24，下限为1，步长为1) */
  MaxReservedModels?: number;
  /** 模型清理周期(默认值为1分钟，上限为1440，下限为1分钟，步长为1) */
  ModelCleanPeriod?: number;
  /** 是否QAT模型 */
  IsQAT?: boolean;
}

declare interface CreateTrainingModelResponse {
  /** 模型ID，TrainingModel ID */
  Id?: string;
  /** 模型版本ID */
  TrainingModelVersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTrainingTaskRequest {
  /** 训练任务名称，不超过256个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头 */
  Name: string;
  /** 计费模式，eg：PREPAID 包年包月（资源组）;POSTPAID_BY_HOUR 按量计费 */
  ChargeType: string;
  /** 资源配置，需填写对应算力规格ID和节点数量，算力规格ID查询接口为DescribeBillingSpecsPrice，eg：[{"Role":"WORKER", "InstanceType": "TI.S.MEDIUM.POST", "InstanceNum": 1}] */
  ResourceConfigInfos: ResourceConfigInfo[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 训练框架名称，通过DescribeTrainingFrameworks接口查询，eg：SPARK、PYSPARK、TENSORFLOW、PYTORCH */
  FrameworkName?: string;
  /** 训练框架版本，通过DescribeTrainingFrameworks接口查询，eg：1.15、1.9 */
  FrameworkVersion?: string;
  /** 训练框架环境，通过DescribeTrainingFrameworks接口查询，eg：tf1.15-py3.7-cpu、torch1.9-py3.8-cuda11.1-gpu */
  FrameworkEnvironment?: string;
  /** 预付费专用资源组ID，通过DescribeBillingResourceGroups接口查询 */
  ResourceGroupId?: string;
  /** 标签配置 */
  Tags?: Tag[];
  /** 自定义镜像信息 */
  ImageInfo?: ImageInfo;
  /** COS代码包路径 */
  CodePackagePath?: CosPathInfo;
  /** 任务的启动命令，按任务训练模式输入，如遇特殊字符导致配置失败，可使用EncodedStartCmdInfo参数 */
  StartCmdInfo?: StartCmdInfo;
  /** 训练模式，通过DescribeTrainingFrameworks接口查询，eg：PS_WORKER、DDP、MPI、HOROVOD */
  TrainingMode?: string;
  /** 数据配置，数量不超过10个 */
  DataConfigs?: DataConfig[];
  /** VPC Id */
  VpcId?: string;
  /** 子网Id */
  SubnetId?: string;
  /** COS训练输出路径 */
  Output?: CosPathInfo;
  /** CLS日志配置 */
  LogConfig?: LogConfig;
  /** 调优参数，不超过2048个字符 */
  TuningParameters?: string;
  /** 是否上报日志 */
  LogEnable?: boolean;
  /** 备注，不超过1024个字符 */
  Remark?: string;
  /** 数据来源，eg：DATASET、COS、CFS、CFSTurbo、HDFS、GooseFSx */
  DataSource?: string;
  /** 回调地址，用于创建/启动/停止训练任务的异步回调。回调格式&amp;内容详见：[TI-ONE接口回调说明] */
  CallbackUrl?: string;
  /** 配置调度策略 */
  SchedulePolicy?: SchedulePolicy;
  /** 编码后的任务启动命令，与StartCmdInfo同时配置时，仅当前参数生效 */
  EncodedStartCmdInfo?: EncodedStartCmdInfo;
  /** 代码仓库配置 */
  CodeRepos?: CodeRepoConfig[];
  /** 网络暴露配置 */
  ExposeNetworkConfig?: ExposeNetworkConfig;
  /** 环境变量 */
  Envs?: EnvVar[];
  /** 训练诊断工具配置 */
  TrainToolConfig?: TrainToolConfig;
  /** 资源供应属性 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 队列ID */
  Queues?: string[];
}

declare interface CreateTrainingTaskResponse {
  /** 训练任务ID */
  Id?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAggregatedMetricConfigRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 聚合指标配置ID */
  AggregatedMetricConfigId?: string;
}

declare interface DeleteAggregatedMetricConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBaselineRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 基线标准ID */
  BaselineId?: string;
}

declare interface DeleteBaselineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBillingResourceGroupRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteBillingResourceGroupResponse {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataSourceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据源ID */
  Id?: string;
}

declare interface DeleteDataSourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDatasetRequest {
  /** 数据集id */
  DatasetId: string;
  /** 是否删除cos标签文件 */
  DeleteLabelEnable: boolean;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteDatasetResponse {
  /** 删除的datasetId */
  DatasetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEvaluationCustomSpecRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务配置ID */
  SpecId?: string;
}

declare interface DeleteEvaluationCustomSpecResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEvaluationJudgeTemplateRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 打分模板ID */
  TemplateId?: string;
}

declare interface DeleteEvaluationJudgeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEvaluationModelInfoRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 待删除的供应商 ID；其下所属模型一并删除 */
  SupplierId?: string;
}

declare interface DeleteEvaluationModelInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEvaluationSetRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测项ID */
  EvaluationSetId?: string;
}

declare interface DeleteEvaluationSetResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEvaluationTemplateRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测模板ID */
  EvaluationTemplateId?: string;
}

declare interface DeleteEvaluationTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteExportRequest {
  /** 日志下载任务的ID */
  ExportId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteExportResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelServiceAuthTokenRequest {
  /** 服务组 id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** token 值 */
  AuthTokenValue?: string;
}

declare interface DeleteModelServiceAuthTokenResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelServiceGroupRequest {
  /** 服务id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteModelServiceGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelServiceRequest {
  /** 服务id */
  ServiceId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务分类 */
  ServiceCategory?: string;
}

declare interface DeleteModelServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMountLimitRequest {
  /** TI工作空间ID仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。 */
  TiProjectId?: string;
  /** 数据源类型英文名 */
  Type?: string;
  /** 存储实例ID */
  StorageId?: string;
}

declare interface DeleteMountLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNotebookRequest {
  /** notebook id */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteNotebookResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteObjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DeleteObjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePerformanceEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DeletePerformanceEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRoleRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 角色ID */
  RoleId?: string;
}

declare interface DeleteRoleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSubjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DeleteSubjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTrainingModelRequest {
  /** 模型ID */
  TrainingModelId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否同步清理cos */
  EnableDeleteCos?: boolean;
  /** 删除模型类型，枚举值：NORMAL 普通，ACCELERATE 加速，不传则删除所有 */
  ModelVersionType?: string;
}

declare interface DeleteTrainingModelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTrainingModelVersionRequest {
  /** 模型版本ID */
  TrainingModelVersionId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否同步清理cos */
  EnableDeleteCos?: boolean;
}

declare interface DeleteTrainingModelVersionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTrainingTaskRequest {
  /** 训练任务ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DeleteTrainingTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUploadedAggregatedMetricsFileRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 已上传的文件 */
  File?: EvaluationFile;
}

declare interface DeleteUploadedAggregatedMetricsFileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUploadedDatasetMetricsFileRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 已上传的文件 */
  File?: EvaluationFile;
}

declare interface DeleteUploadedDatasetMetricsFileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessRulesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeAccessRulesResponse {
  /** 当前用户有哪些权限 */
  AccessRules?: AccessRule[];
  /** 权限点全量集合 */
  FullAccessRules?: AccessRule[];
  /** 当前用户拥有的空间外角色 */
  GlobalRoles?: string[];
  /** 当前用户可见的空间列表 */
  Workspaces?: Workspace[];
  /** 当前用户有哪些空间外权限 */
  OutsideAccessRules?: AccessRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAggregatedMetricConfigsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeAggregatedMetricConfigsResponse {
  /** 聚合指标配置 */
  AggregatedMetricConfigs?: AggregatedMetricConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAggregatedMetricsFilesCredentialRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeAggregatedMetricsFilesCredentialResponse {
  /** 临时COS目录 */
  TempFolder?: string;
  /** 临时COS桶 */
  TempBucket?: string;
  /** 临时COS凭证 */
  TempCosCredential?: EvaluationCOSCredential;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAggregatedMetricsOutputFileRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 聚合指标对比结果内容 */
  CSVContent?: string;
  /** 对比结果文件名称 */
  FileName?: string;
}

declare interface DescribeAggregatedMetricsOutputFileResponse {
  /** 聚合指标对比结果下载链接 */
  DownloadURL?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAnnotatedTaskListRequest {
  /** 偏移量，默认为0 */
  Offset: number;
  /** 页面大小，默认为10 */
  Limit: number;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件数组，支持数据集ID，标注场景、任务状态、数据集名称、人物名称的过滤，后面两个支持模糊查询 */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
  /** 排序方向：Asc Desc */
  Order?: string;
  /** 排序字段 */
  OrderField?: string;
}

declare interface DescribeAnnotatedTaskListResponse {
  /** 任务列表总数量 */
  TotalCount?: number;
  /** 标注任务详情列表 */
  TaskList?: AnnotationTaskInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAvailableSWInstancesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组ID */
  ResourceGroupId?: string;
  /** 节点计费类型，可选值为PREPAID和POSTPAID_BY_HOUR，默认值为PREPAID */
  ChargeType?: string;
  /** 分页的Marker */
  Marker?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
}

declare interface DescribeAvailableSWInstancesResponse {
  /** CVM实例与TI配置项信息 */
  Instances?: CVMInstanceWithSpec[];
  /** 下一页分页的Marker */
  Marker?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBaselineComparisonDataRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 已选基线；必须全部存在、全部有读取权限且类别都是 QUALITY 或 EFFICIENCY 【后端校验】任一基线不存在、无权限或类别为 CAPABILITY 时整体失败，不返回部分结果 */
  BaselineIds?: string[];
}

declare interface DescribeBaselineComparisonDataResponse {
  /** 按评测类型分组返回，QUALITY 在前、EFFICIENCY 在后，组内共同评测集置顶 */
  EvaluationSets?: BaselineComparisonEvaluationSetOption[] | null;
  /** 全部已选基线在上述评测集和指标上的原始值 雷达图、柱状图、基准模型差值和效果聚合指标由前端计算，后端不保存选择 */
  MetricPoints?: ComparisonMetricPoint[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBaselineComparisonOverviewRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** Filter.Name 仅支持 ModelName */
  Filters?: Filter[];
}

declare interface DescribeBaselineComparisonOverviewResponse {
  /** 去重后的模型身份数 */
  ModelCount?: number;
  /** 可对比基线数 */
  BaselineCount?: number;
  /** 去重后的评测集键数 */
  EvaluationSetCount?: number;
  /** 去重后的评测集键加指标名组合数，同名指标分属不同评测集时分别计数 */
  MetricCount?: number;
  /** 按模型身份聚合的基线摘要，按模型名称、供应商、版本、卡型升序 */
  Models?: BaselineComparisonModelSummary[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBaselineListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 筛选条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 每次请求的量 */
  Limit?: number;
}

declare interface DescribeBaselineListResponse {
  /** 总量 */
  TotalCount?: number;
  /** 基线标准列表 */
  BaselineList?: Baseline[];
  /** 供应商列表 */
  SupplierList?: string[];
  /** 模型名称列表 */
  ModelNameList?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingPermissionResourceGroupsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组id列表 */
  ResourceGroupIds?: string[];
}

declare interface DescribeBillingPermissionResourceGroupsResponse {
  /** 有权限的资源组 */
  ResourceGroups?: PermissionResourceGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceGroupAttachedWorkspacesRequest {
  /** 资源组ID */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeBillingResourceGroupAttachedWorkspacesResponse {
  /** 工作空间列表 */
  Workspaces?: ResourceGroupAttachedWorkspace[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceGroupRequest {
  /** 资源组id, 取值为创建资源组接口(CreateBillingResourceGroup)响应中的ResourceGroupId */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件注意: Filter.Name 只支持以下枚举值: InstanceId (资源组节点id) InstanceStatus (资源组节点状态)Filter.Values: 长度为1且Filter.Fuzzy=true时，支持模糊查询; 不为1时，精确查询Filter.Negative: 是否取反，默认为falseFilter.Fuzzy: 是否模糊查询，默认为false每次请求的Filters的上限为10，Filter.Values的上限为100 */
  Filters?: Filter[];
  /** 分页查询起始位置，如：Limit为10，第一页Offset为0，第二页Offset为10...即每页左边为闭区间; 默认0 */
  Offset?: number;
  /** 分页查询每页大小，默认20 */
  Limit?: number;
  /** 排序方向; 枚举值: ASC | DESC；默认DESC */
  Order?: string;
  /** 排序字段; 枚举值: CreateTime (创建时间) ｜ ExpireTime (到期时间)；默认CreateTime */
  OrderField?: string;
}

declare interface DescribeBillingResourceGroupResponse {
  /** 资源组节点总数； 注意接口是分页拉取的，total是指资源组节点总数，不是本次返回中InstanceSet数组的大小 */
  TotalCount?: number | null;
  /** 资源组节点信息 */
  InstanceSet?: Instance[] | null;
  /** 资源组纳管类型 */
  ResourceGroupSWType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceGroupRunningJobsRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件。ResourceInstanceId: 资源组节点ID，TaskType: 任务类型，TaskId: 任务 ID，TaskName: 任务名称，JobStatus: 任务状态 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 数据条数 */
  Limit?: number;
  /** 排序方向，ASC|DESC */
  Order?: string;
  /** 排序字段 */
  OrderField?: string;
}

declare interface DescribeBillingResourceGroupRunningJobsResponse {
  /** 资源组运行中的任务信息 */
  ResourceGroupRunningJobInfos?: ResourceGroupRunningJobInfo[] | null;
  /** 资源组中调度的任务信息 */
  ResourceGroupJobInfos?: ResourceGroupJobInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceGroupsRequest {
  /** TI工作空间ID仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。 */
  TiProjectId?: string;
  /** Filter.Name: 枚举值: ResourceGroupId (资源组id列表) ResourceGroupName (资源组名称列表) AvailableNodeCount（资源组中可用节点数量） Filter.Values: 长度为1且Filter.Fuzzy=true时，支持模糊查询; 不为1时，精确查询每次请求的Filters的上限为5，Filter.Values的上限为100 */
  Filters?: Filter[];
  /** 标签过滤 */
  TagFilters?: TagFilter[];
  /** 偏移量，默认为0；分页查询起始位置，如：Limit为100，第一页Offset为0，第二页OffSet为100....即每页左边为闭区间 */
  Offset?: number;
  /** 分页查询每页大小，默认20 */
  Limit?: number;
  /** 支持模糊查找资源组id和资源组名 */
  SearchWord?: string;
  /** 是否不展示节点列表; true: 不展示，false 展示；默认为false */
  DontShowInstanceSet?: boolean;
}

declare interface DescribeBillingResourceGroupsResponse {
  /** 资源组总数； 注意接口是分页拉取的，total是指资源组总数，不是本次返回中ResourceGroupSet数组的大小 */
  TotalCount?: number;
  /** 资源组详情 */
  ResourceGroupSet?: ResourceGroup[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceInstanceRunningJobsRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** 资源组节点id */
  ResourceInstanceId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeBillingResourceInstanceRunningJobsResponse {
  /** 资源组节点运行中的任务信息 */
  ResourceInstanceRunningJobInfos?: ResourceInstanceRunningJobInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingResourceInstanceStatusStatisticRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否用在现实历史节点 */
  HistoryInstances?: boolean;
}

declare interface DescribeBillingResourceInstanceStatusStatisticResponse {
  /** 资源组名称 */
  ResourceGroupName?: string | null;
  /** 资源组节点状态信息统计 */
  InstanceStatusSet?: InstanceStatusStatistic[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingSpecsPriceRequest {
  /** 询价参数，支持批量询价 */
  SpecsParam: SpecUnit[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeBillingSpecsPriceResponse {
  /** 计费项价格，支持批量返回 */
  SpecsPrice?: SpecPrice[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingSpecsRequest {
  /** 付费模式：POSTPAID_BY_HOUR按量计费、PREPAID包年包月 */
  ChargeType: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 枚举值：空、TRAIN、NOTEBOOK、INFERENCE或EMS */
  TaskType?: string;
  /** 资源类型：["", "CALC", "CPU", "GPU", "GPU-SW"] */
  ResourceType?: string;
}

declare interface DescribeBillingSpecsResponse {
  /** 计费项列表 */
  Specs?: Spec[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBuildInImagesRequest {
  /** 镜像过滤器 */
  ImageFilters?: ImageFIlter[];
}

declare interface DescribeBuildInImagesResponse {
  /** 内置镜像详情列表 */
  BuildInImageInfos?: ImageInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCVMSemiPrecheckRequest {
  /** 需要检查的CVM节点ID */
  CVMInstanceIds: string[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组ID */
  ResourceGroupId?: string;
  /** 计费类型，当前无用 */
  ChargeType?: string;
}

declare interface DescribeCVMSemiPrecheckResponse {
  /** 预检结果 */
  Result?: PrecheckResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeComparisonResultsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 指定用户选了哪些客观评测任务 */
  ObjectiveEvaluationIds?: string[];
  /** 指定用户选了哪些主观评测任务 */
  SubjectiveEvaluationIds?: string[];
  /** 指定客观评测选了哪些开源数据集 */
  EvaluationSuites?: string[];
  /** 指定主观评测选了哪些评测集 */
  SubjectiveDatasets?: SimpleCFSConfig[];
  /** 指定客观评测选了哪些模型 */
  ModelsForObjevals?: WhichModel[];
  /** 指定主观评测选了哪些模型 */
  ModelsForSubevals?: WhichModel[];
  /** 是否重置 */
  Reset?: boolean;
}

declare interface DescribeComparisonResultsResponse {
  /** 客观评测对比结果 */
  ObjevalCompResults?: ObjevalCompResult[];
  /** 主观评测对比结果 */
  SubevalCompResults?: SubevalCompResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeComparisonsOutputsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 指定用户选了哪些客观评测任务 */
  ObjectiveEvaluationIds?: string[];
  /** 指定用户选了哪些主观评测任务 */
  SubjectiveEvaluationIds?: string[];
  /** 指定客观评测选了哪些开源数据集 */
  EvaluationSuites?: string[];
  /** 指定主观评测选了哪些评测集 */
  SubjectiveDatasets?: SimpleCFSConfig[];
  /** 指定客观评测选了哪些模型 */
  ModelsForObjevals?: WhichModel[];
  /** 指定主观评测选了哪些模型 */
  ModelsForSubevals?: WhichModel[];
}

declare interface DescribeComparisonsOutputsResponse {
  /** 下载链接 */
  DownloadURL?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCrossAccountLogHistogramRequest {
  /** 跨账号 CLS 拉取公共配置 */
  Config?: UserLogConfig;
  /** 要查询的日志的起始时间，Unix 时间戳，单位 ms */
  From?: number;
  /** 要查询的日志的结束时间，Unix 时间戳，单位 ms */
  To?: number;
  /** 检索分析语句 */
  Query?: string;
  /** 要查询的日志主题 ID */
  TopicId?: string;
  /** 时间间隔，单位 ms，限制 (To-From)/Interval <= 200 */
  Interval?: number;
  /** 检索语法规则，0:Lucene，1:CQL（默认 0） */
  SyntaxRule?: number;
}

declare interface DescribeCrossAccountLogHistogramResponse {
  /** 统计周期，单位 ms */
  Interval?: number;
  /** 命中关键字的日志总条数 */
  TotalCount?: number;
  /** 周期内统计结果详情 */
  HistogramInfos?: ClsHistogramInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCrossAccountLogsRequest {
  /** 跨账号 CLS 拉取公共配置 */
  Config?: UserLogConfig;
  /** 要检索分析的日志的起始时间，Unix 时间戳（毫秒） */
  From?: number;
  /** 要检索分析的日志的结束时间，Unix 时间戳（毫秒） */
  To?: number;
  /** 检索分析语句，最大长度 12KB */
  QueryString?: string;
  /** 检索语法规则，0:Lucene，1:CQL（默认 1） */
  QuerySyntax?: number;
  /** 单个日志主题 ID（与 Topics 二选一） */
  TopicId?: string;
  /** 多日志主题列表（与 TopicId 二选一），最大 50 个 */
  Topics?: ClsMultiTopicSearchInformation[];
  /** 原始日志按时间排序返回，asc/desc，默认 desc */
  Sort?: string;
  /** 单次查询返回的原始日志条数，默认 100，最大 1000 */
  Limit?: number;
  /** 查询原始日志的偏移量，默认 0 */
  Offset?: number;
  /** 透传上次接口返回的 Context 值 */
  Context?: string;
  /** 统计分析采样率，默认 1（不采样） */
  SamplingRate?: number;
  /** true 使用新的检索结果返回方式（AnalysisRecords/Columns） */
  UseNewAnalysis?: boolean;
  /** 是否高亮符合检索条件的关键词 */
  HighLight?: boolean;
}

declare interface DescribeCrossAccountLogsResponse {
  /** 透传本次接口返回的 Context 值 */
  Context?: string;
  /** 符合检索条件的日志是否已全部返回 */
  ListOver?: boolean;
  /** 返回的是否为统计分析（SQL）结果 */
  Analysis?: boolean;
  /** 匹配检索条件的原始日志 */
  Results?: ClsLogInfo[] | null;
  /** 日志统计分析结果的列名（UseNewAnalysis 为 false 时生效） */
  ColNames?: string[] | null;
  /** 日志统计分析结果（UseNewAnalysis 为 false 时生效） */
  AnalysisResults?: ClsLogItems[] | null;
  /** 日志统计分析结果（UseNewAnalysis 为 true 时生效） */
  AnalysisRecords?: string[] | null;
  /** 日志统计分析结果的列属性（UseNewAnalysis 为 true 时生效） */
  Columns?: ClsColumn[] | null;
  /** 本次统计分析使用的采样率 */
  SamplingRate?: number;
  /** 多日志主题检索时，各日志主题的基本信息 */
  Topics?: ClsSearchLogTopics;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCrossAccountLogsetsRequest {
  /** 跨账号 CLS 拉取公共配置 */
  Config?: UserLogConfig;
  /** 过滤条件，支持 logsetName/logsetId/tagKey 等 */
  Filters?: ClsFilter[];
  /** 分页的偏移量，默认值为 0 */
  Offset?: number;
  /** 分页单页的限制数目，默认值为 20，最大值 100 */
  Limit?: number;
}

declare interface DescribeCrossAccountLogsetsResponse {
  /** 分页的总数目 */
  TotalCount?: number;
  /** 日志集列表 */
  Logsets?: ClsLogsetInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCrossAccountTopicsRequest {
  /** 跨账号 CLS 拉取公共配置 */
  Config?: UserLogConfig;
  /** 过滤条件，支持 topicName/logsetName/topicId/logsetId/tagKey 等 */
  Filters?: ClsFilter[];
  /** 分页的偏移量，默认值为 0 */
  Offset?: number;
  /** 分页单页限制数目，默认值为 20，最大值 100 */
  Limit?: number;
  /** 控制 Filters 相关字段是否精确匹配 */
  PreciseSearch?: number;
  /** 主题类型，0:日志主题（默认），1:指标主题 */
  BizType?: number;
}

declare interface DescribeCrossAccountTopicsResponse {
  /** 主题列表 */
  Topics?: ClsTopicInfo[] | null;
  /** 总数目 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataSourceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据源id */
  Id?: string;
}

declare interface DescribeDataSourceResponse {
  /** 数据源信息 */
  DataSourceInfo?: DataSourceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataSourcesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
  /** 偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
  /** 排序的依据字段 */
  OrderField?: string;
  /** 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列 */
  Order?: string;
}

declare interface DescribeDataSourcesResponse {
  /** 数据源列表 */
  DataSourceInfos?: DataSourceInfo[];
  /** 总条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatasetMetricsFilesCredentialRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeDatasetMetricsFilesCredentialResponse {
  /** 临时COS目录 */
  TempFolder?: string;
  /** 临时COS桶 */
  TempBucket?: string;
  /** 临时COS凭证 */
  TempCosCredential?: EvaluationCOSCredential;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatasetsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据集id列表 */
  DatasetIds?: string[];
  /** 数据集查询过滤条件，多个Filter之间的关系为逻辑与（AND）关系，过滤字段Filter.Name，类型为StringDatasetName，数据集名称DatasetScope，数据集范围，SCOPE_DATASET_PRIVATE或SCOPE_DATASET_PUBLIC */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
  /** 排序值，支持Asc或Desc，默认Desc */
  Order?: string;
  /** 排序字段，支持CreateTime或UpdateTime，默认CreateTime */
  OrderField?: string;
  /** 偏移值 */
  Offset?: number;
  /** 返回数据个数，默认20，最大支持200 */
  Limit?: number;
  /** 是否检查CFS。若开启，则在CFS挂载好之前，不会返回数据集列表。 */
  CFSChecking?: boolean;
  /** 是否返回CFS详情。 */
  CFSDetail?: boolean;
}

declare interface DescribeDatasetsResponse {
  /** 数据集总量（名称维度） */
  TotalCount?: number | null;
  /** 数据集按照数据集名称聚合的分组 */
  DatasetGroups?: DatasetGroup[] | null;
  /** 数据集ID总量 */
  DatasetIdNums?: number | null;
  /** 若开启了CFSChecking，则检查CFS是否准备完毕。若CFS未准备完毕，则返回true，并且TotalCount为0，DatasetGroups为空。 */
  CFSNotReady?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationBuiltInDatasetsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeEvaluationBuiltInDatasetsResponse {
  /** 内置的客观评测集 */
  ObjevalEntries?: EvaluationDatasetCategoryEntry[];
  /** 内置性能评测集配置 */
  BuiltInEvaluationDatasetList?: BuiltInEvaluationDataset[];
  /** 性能评测配置 */
  PerformanceEvaluationConfigList?: PerformanceEvaluationConfig[];
  /** 性能评测指标组 */
  PerformanceEvaluationMetricGroupList?: PerformanceEvaluationMetricGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationComparisonContextRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 初始化模式使用；与 ModelTemplateSelections 必须且只能填写一个 */
  Models?: ComparisonModelIdentity[];
  /** 显式模板模式使用；与 Models 必须且只能填写一个 */
  ModelTemplateSelections?: ComparisonModelTemplateSelection[];
  /** 可选；未指定的分组使用最新 completed execution */
  CurrentTasks?: ComparisonCurrentTaskSelection[];
}

declare interface DescribeEvaluationComparisonContextResponse {
  /** 各模型身份关联的评测模板清单 */
  ModelTemplates?: ComparisonModelTemplates[] | null;
  /** 按模型身份、评测类别和评测模板划分的对比分组 */
  TaskGroups?: ComparisonTaskGroup[] | null;
  /** 评测项选项，只针对各分组的 CurrentTask 计算 按评测类别分组返回，QUALITY 在前、EFFICIENCY 在后，组内共同评测项置顶 */
  EvaluationSets?: ComparisonEvaluationSetOption[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationComparisonModelListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测、BOTH 为两类都要 */
  Category?: string;
  /** Filter.Name 支持 ModelName、EvaluationTemplateId；筛选在服务端聚合与分页之前生效， TotalCount 同样是筛选后的总数 */
  Filters?: Filter[];
  /** 偏移量，作用于聚合后的模型身份 */
  Offset?: number;
  /** 返回数量，作用于聚合后的模型身份 */
  Limit?: number;
}

declare interface DescribeEvaluationComparisonModelListResponse {
  /** 权限范围内的顶部逻辑任务统计，不受当前列表筛选和分页影响 */
  Statistics?: EvaluationTaskStatistics;
  /** 筛选后去重的模型身份总数 */
  TotalCount?: number;
  /** 模型列表 */
  Models?: EvaluationComparisonModelSummary[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationComparisonResultsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 上限 20：性能结果需要按 execution 下载并解压结果文件，无上限会打死接口 */
  Selections?: ComparisonTaskSelection[];
}

declare interface DescribeEvaluationComparisonResultsResponse {
  /** 每个执行记录加模型下标一项 */
  Results?: ComparisonTaskResult[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationCustomSpecListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 获取量 */
  Limit?: number;
  /** 标签过滤 */
  TagFilters?: TagFilter[];
}

declare interface DescribeEvaluationCustomSpecListResponse {
  /** 任务配置 */
  CustomSpecList?: EvaluationCustomSpec[];
  /** 总量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationDatasetMetricsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据集-指标配置ID */
  DatasetMetricsId?: string;
}

declare interface DescribeEvaluationDatasetMetricsResponse {
  /** 该数据集包含的指标配置 */
  UserMetrics?: EvaluationMetricConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentAsyncResponseRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 调试推理任务ID */
  InferenceId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentAsyncResponseResponse {
  /** 调试推理结果 */
  AdjustmentInferenceResults?: AdjustmentInferenceResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentAsyncScoreRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 调试打分任务ID */
  AdjustmentId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentAsyncScoreResponse {
  /** 调试打分结果 */
  AdjustmentJudgeResults?: AdjustmentJudgeResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentResponseRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 调试推理待评测模型配置详情 */
  Model?: EvalModel;
  /** 调试推理数据 */
  Data?: string[];
  /** 数据集详情 */
  Dataset?: SimpleCFSConfig;
}

declare interface DescribeEvaluationJudgeAdjustmentResponseResponse {
  /** 调试推理任务ID */
  InferenceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeAdjustmentScoreRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 调试评测指标配置 */
  UserMetrics?: EvaluationMetricConfig;
  /** 调试打分数据+推理结果组合的列表 */
  ScoringInputs?: ScoringInput[];
  /** 数据集详情 */
  Dataset?: SimpleCFSConfig;
}

declare interface DescribeEvaluationJudgeAdjustmentScoreResponse {
  /** 调试打分任务ID */
  AdjustmentId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeTemplateContentRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 打分模板ID */
  TemplateId?: string;
  /** 打分模板类型：BUILT_IN 内置 USER 用户创建 */
  Type?: string;
}

declare interface DescribeEvaluationJudgeTemplateContentResponse {
  /** 打分模板内容 */
  Content?: string;
  /** 相关联的模板信息 */
  RelatedTemplateInfos?: JudgeTemplateInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationJudgeTemplateListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 模板类型 */
  NodeType?: string;
}

declare interface DescribeEvaluationJudgeTemplateListResponse {
  /** 内置打分模板信息 */
  BuiltInTemplates?: JudgeTemplateInfo[];
  /** 用户打分模板信息 */
  UserTemplates?: JudgeTemplateInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationModelInfoListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 查询视图：BY_SUPPLIER 按供应商聚合，BY_MODEL 按模型记录平铺 */
  Mode?: string;
  /** Filter.Name: - Supplier 供应商名称 - ModelName 模型名称 - SupplierId 供应商ID - ModelInfoId 模型ID */
  Filters?: Filter[];
  /** 分页偏移量，默认 0 */
  Offset?: number;
  /** 分页大小，取值范围 (0, 1000] */
  Limit?: number;
}

declare interface DescribeEvaluationModelInfoListResponse {
  /** BY_SUPPLIER 模式按供应商计数，BY_MODEL 模式按模型记录计数 */
  TotalCount?: number;
  /** 供应商视图；仅在 BY_SUPPLIER 模式返回；AuthorizationHTTPHeader.Value 永不返回 */
  SupplierList?: Supplier[] | null;
  /** 模型视图；仅在 BY_MODEL 模式返回 */
  ModelList?: EvaluationModelView[] | null;
  /** 当前项目历史录入过的卡型候选，不是固定枚举 */
  GPUTypeHistoryList?: string[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationPathNameRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 要查询的物料类型 */
  MaterialType?: string;
  /** CFS信息 */
  CFSConfig?: SimpleCFSConfig;
}

declare interface DescribeEvaluationPathNameResponse {
  /** 名称 */
  Name?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationSetListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 筛选条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 每次请求的量 */
  Limit?: number;
  /** 来源 */
  Source?: string;
}

declare interface DescribeEvaluationSetListResponse {
  /** 总量 */
  TotalCount?: number;
  /** 评测项列表 */
  EvaluationSetList?: EvaluationSet[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationSummariesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 训练ID */
  TrainTaskId?: string;
  /** 训练实例ID */
  TrainInstanceId?: string;
}

declare interface DescribeEvaluationSummariesResponse {
  /** 评测结果 */
  EvaluationSummaries?: EvaluationSummary[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationTemplateListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 筛选条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 每次请求的量 */
  Limit?: number;
}

declare interface DescribeEvaluationTemplateListResponse {
  /** 总量 */
  TotalCount?: number;
  /** 评测模板列表 */
  EvaluationTemplateList?: EvaluationTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEvaluationsMetricsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskIds?: string[];
  /** 聚合指标页面前端保存的信息 */
  SavedSpec?: string;
}

declare interface DescribeEvaluationsMetricsResponse {
  /** 所有任务相关联的评测指标 */
  EvaluationModelMetrics?: EvaluationModelMetrics[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEventsRequest {
  /** 服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测枚举值：TRAINNOTEBOOKINFERBATCH */
  Service: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：Service类型为TRAIN：调用DescribeTrainingTask接口查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceIdService类型为NOTEBOOK：调用DescribeNotebook接口查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodNameService类型为INFER：调用DescribeModelServiceGroup接口查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceIdService类型为BATCH：调用DescribeBatchTask接口查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId */
  ServiceId?: string;
  /** 查询事件最早发生的时间（RFC3339格式的时间字符串），默认值为当前时间的前一天 */
  StartTime?: string;
  /** 查询事件最晚发生的时间（RFC3339格式的时间字符串），默认值为当前时间 */
  EndTime?: string;
  /** 分页Limit，默认值为100，最大值为100 */
  Limit?: number;
  /** 分页Offset，默认值为0 */
  Offset?: number;
  /** 排列顺序（可选值为ASC, DESC ），默认为DESC */
  Order?: string;
  /** 排序的依据字段（可选值为FirstTimestamp, LastTimestamp），默认值为LastTimestamp */
  OrderField?: string;
  /** 过滤条件注意: Filter.Name：目前支持ResourceKind（按事件关联的资源类型过滤）；Type（按事件类型过滤）Filter.Values：对于Name为ResourceKind，Values的可选取值为Deployment, Replicaset, Pod等K8S资源类型；对于Name为Type，Values的可选取值仅为Normal或者Warning；Values为多个的时候表示同时满足Filter. Negative和Filter. Fuzzy没有使用 */
  Filters?: Filter[];
}

declare interface DescribeEventsResponse {
  /** 事件的列表 */
  Events?: Event[] | null;
  /** 此次查询的事件的个数 */
  TotalCount?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExportRequest {
  /** 日志下载任务的ID */
  ExportId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeExportResponse {
  /** 日志下载任务的ID */
  ExportId?: string;
  /** 日志下载文件名 */
  FileName?: string;
  /** 日志导出路径,有效期一个小时，请尽快使用该路径下载。 */
  CosPath?: string;
  /** 下载任务创建时间 */
  CreateTime?: string;
  /** 日志文件大小 */
  FileSize?: string;
  /** 日志下载状态。Processing:导出正在进行中，Completed:导出完成，Failed:导出失败，Expired:日志导出已过期(三天有效期), Queuing 排队中 */
  Status?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferTemplatesRequest {
}

declare interface DescribeInferTemplatesResponse {
  /** 模板列表 */
  FrameworkTemplates: InferTemplateGroup[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJudgeTemplateHintsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeJudgeTemplateHintsResponse {
  /** 打分模板输入提示 */
  Hints?: JudgeTemplateHint[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJudgedDatumRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 评测集索引，从1开始 */
  DatasetIndex?: number;
  /** Name: Status // - ALL:全部 // - FAILED:失败 // - SUCCEEDED:成功 */
  Filters?: Filter[];
  /** 第几条（由于是offset故从0开始） */
  Offset?: number;
  /** 评测指标分数范围筛选条件 */
  MetricScoreRangeFilter?: MetricScoreRange;
}

declare interface DescribeJudgedDatumResponse {
  /** 数据类型BUILT_IN_OBJDS: 内置客观评测集：返回BuiltInEvaluationDatasetItem字段USER: 用户评测集：返回Data字段 */
  Type?: string;
  /** 在框1的“数据预览”里，按需求展示成：role为user的列表元素 [role:user] 1+1=? [role:user] 1+2=?在框2里，展示每个字段，并且messages不做过滤，格式类似框1 */
  Data?: string;
  /** 内置评测集数据 */
  BuiltInEvaluationDatasetItem?: BuiltInEvaluationDatasetItem;
  /** 本数据集最多包含多少条数据（后续传入的 DatumIndex 需要小于等于该值） */
  TotalCount?: number;
  /** 失败条数 */
  FailedCount?: number;
  /** 该条数据实际为第几条数据，用于进一步请求打分详情 */
  DatumIndex?: number;
  /** 评测指标分数范围筛选条件 */
  MetricScoreRangeList?: MetricScoreRange[];
  /** 分数范围过滤后的数据总数 */
  FilteredTotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJudgedDatumScoringDetailRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 选择的模型的名称 */
  ModelNames?: string[];
  /** 评测集索引，从1开始 */
  DatasetIndex?: number;
  /** 该条数据是第几条，从1开始 */
  DatumIndex?: number;
  /** 评测指标名 */
  MetricName?: string;
}

declare interface DescribeJudgedDatumScoringDetailResponse {
  /** 模型输出与打分详情 */
  Details?: JudgedDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLLMAPIConnectivityRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测第三方url及鉴权信息 */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo;
  /** 评测时所需推理参数 */
  InferParam?: string;
  /** 模型名称 */
  ModelName?: string;
  /** 配置管理模式的供应商 ID；与 ModelInfoId 同时填写，后端读取保存的鉴权信息 */
  SupplierId?: string;
  /** 配置管理模式的模型 ID；与 SupplierId 同时填写 */
  ModelInfoId?: string;
}

declare interface DescribeLLMAPIConnectivityResponse {
  /** 访问状态 */
  Status?: string;
  /** 针对Status进一步说明 */
  Message?: string;
  /** 提示内容，前端进一步提示 */
  Hint?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLatestComparisonEvaluationsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeLatestComparisonEvaluationsResponse {
  /** 所选的客观评测列表 */
  ObjectiveEvaluations?: ObjectiveEvaluation[];
  /** 所选的主观评测列表 */
  SubjectiveEvaluations?: SubjectiveEvaluation[];
  /** 保存的聚合指标页面信息 */
  SavedSpec?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogsRequest {
  /** 服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测枚举值：TRAINNOTEBOOKINFERBATCH */
  Service: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 日志查询开始时间（RFC3339格式的时间字符串），默认值为当前时间的前一个小时 */
  StartTime?: string;
  /** 日志查询结束时间（RFC3339格式的时间字符串），默认值为当前时间 */
  EndTime?: string;
  /** 日志查询条数，默认值100，最大值1000 */
  Limit?: number;
  /** 服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：Service类型为TRAIN：调用DescribeTrainingTask接口查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceIdService类型为NOTEBOOK：调用DescribeNotebook接口查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodNameService类型为INFER：调用DescribeModelServiceGroup接口查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceIdService类型为BATCH：调用DescribeBatchTask接口查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId */
  ServiceId?: string;
  /** Pod的名称，即需要查询服务对应的Pod，和Service参数对应，不同Service的PodName获取方式不同，具体如下：Service类型为TRAIN：调用DescribeTrainingTaskPods接口查询训练任务pod列表，PodName为接口返回值中Response.PodNamesService类型为NOTEBOOK：调用DescribeNotebook接口查询Notebook详情，PodName为接口返回值中Response.NotebookDetail.PodNameService类型为INFER：调用DescribeModelService接口查询单个服务详情，PodName为接口返回值中Response.Service.ServiceInfo.PodInfosService类型为BATCH：调用DescribeBatchTask接口查询跑批任务详情，PodName为接口返回值中Response.BatchTaskDetail. PodList注：支持结尾通配符* */
  PodName?: string;
  /** 排序方向（可选值为ASC, DESC ），默认为DESC */
  Order?: string;
  /** 按哪个字段排序（可选值为Timestamp），默认值为Timestamp */
  OrderField?: string;
  /** 日志查询上下文，查询下一页的时候需要回传这个字段，该字段来自本接口的返回 */
  Context?: string;
  /** 过滤条件注意: Filter.Name：目前只支持Key（也就是按关键字过滤日志）Filter.Values：表示过滤日志的关键字；Values为多个的时候表示同时满足Filter. Negative和Filter. Fuzzy没有使用 */
  Filters?: Filter[];
  /** 使用OFFSET分页查询时，指定返回的数据偏移量，默认为0 */
  Offset?: number;
  /** 日志类别枚举值：stdout： stdoutstderr： stderr默认值："" */
  LogStream?: string;
}

declare interface DescribeLogsResponse {
  /** 分页的游标 */
  Context?: string | null;
  /** 日志数组 */
  Content?: LogIdentity[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelAccelerateTaskRequest {
  /** 模型加速任务ID */
  ModelAccTaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeModelAccelerateTaskResponse {
  /** 模型加速任务详情 */
  ModelAccelerateTask?: ModelAccelerateTask | null;
  /** 模型加速时长，单位s */
  ModelAccRuntimeInSecond?: number | null;
  /** 模型加速任务开始时间 */
  ModelAccStartTime?: string | null;
  /** 模型加速任务结束时间 */
  ModelAccEndTime?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelAccelerateVersionsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 Filter.Name: 枚举值: ModelJobName (任务名称)|TrainingModelVersionId (模型版本id) Filter.Values: 当长度为1时，支持模糊查询; 不为1时，精确查询每次请求的Filters的上限为10，Filter.Values的上限为100 */
  Filters?: Filter[];
  /** 排序字段; 枚举值: CreateTime (创建时间) ；默认CreateTime */
  OrderField?: string;
  /** 排序方向; 枚举值: ASC | DESC；默认DESC */
  Order?: string;
  /** 分页查询起始位置，如：Limit为100，第一页Offset为0，第二页Offset为100...即每页左边为闭区间; 默认0 */
  Offset?: number;
  /** 分页查询每页大小，最大20000; 默认10 */
  Limit?: number;
  /** 模型ID */
  TrainingModelId?: string;
}

declare interface DescribeModelAccelerateVersionsResponse {
  /** 优化模型总数； 注意接口是分页拉取的，total是指优化模型节点总数，不是本次返回中ModelAccelerateVersions数组的大小 */
  TotalCount?: number | null;
  /** 优化模型列表 */
  ModelAccelerateVersions?: ModelAccelerateVersion[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelServiceCallInfoRequest {
  /** 服务组id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务分类 */
  ServiceCategory?: string;
}

declare interface DescribeModelServiceCallInfoResponse {
  /** 服务调用信息 */
  ServiceCallInfo?: ServiceCallInfo;
  /** 升级网关调用信息 */
  InferGatewayCallInfo?: InferGatewayCallInfo;
  /** 默认nginx网关的调用信息 */
  DefaultNginxGatewayCallInfo?: DefaultNginxGatewayCallInfo;
  /** 太极服务的调用信息 */
  TJCallInfo?: TJCallInfo;
  /** 内网调用信息 */
  IntranetCallInfo?: IntranetCallInfo | null;
  /** 基于新网关的服务调用信息 */
  ServiceCallInfoV2?: ServiceCallInfoV2 | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelServiceGroupRequest {
  /** 服务组ID */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务分类 */
  ServiceCategory?: string;
}

declare interface DescribeModelServiceGroupResponse {
  /** 服务组信息 */
  ServiceGroup?: ServiceGroup | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelServiceGroupsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100 */
  Limit?: number;
  /** 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列 */
  Order?: string;
  /** 排序的依据字段， 取值范围 "CreateTime" "UpdateTime" */
  OrderField?: string;
  /** 分页参数，支持的分页过滤Name包括：["ClusterId", "ServiceId", "ServiceGroupName", "ServiceGroupId","Status","CreatedBy","ModelVersionId"] */
  Filters?: Filter[];
  /** 标签过滤参数 */
  TagFilters?: TagFilter[];
  /** 服务分类 */
  ServiceCategory?: string;
}

declare interface DescribeModelServiceGroupsResponse {
  /** 推理服务组数量。 */
  TotalCount?: number | null;
  /** 服务组信息 */
  ServiceGroups?: ServiceGroup[] | null;
  /** 当前uin和region下全量服务组数量 */
  GlobalTotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelServiceHotUpdatedRequest {
  /** 镜像信息，配置服务运行所需的镜像地址等信息 */
  ImageInfo: ImageInfo;
  /** 模型信息，需要挂载模型时填写 */
  ModelInfo?: ModelInfo;
  /** 挂载信息 */
  VolumeMount?: VolumeMount;
}

declare interface DescribeModelServiceHotUpdatedResponse {
  /** 模型加速标志位.Allowed 允许模型加速. Forbidden 禁止模型加速 */
  ModelTurboFlag?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelServiceRequest {
  /** 服务id */
  ServiceId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 服务分类 */
  ServiceCategory?: string;
}

declare interface DescribeModelServiceResponse {
  /** 服务信息 */
  Service?: Service;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMountInstanceRequest {
  /** 数据源类型英文名 */
  Type: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 存储实例ID */
  StorageId?: string;
}

declare interface DescribeMountInstanceResponse {
  /** 挂载的实例详情 */
  MountInstance?: MountInstanceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMountInstancesRequest {
  /** 数据源类型英文名 */
  Type: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
}

declare interface DescribeMountInstancesResponse {
  /** 挂载的实例列表 */
  MountInstances?: MountInstanceInfo[];
  /** 总条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMountLimitsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
  /** 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列 */
  Order?: string;
  /** 排序的依据字段 */
  OrderField?: string;
}

declare interface DescribeMountLimitsResponse {
  /** 挂载限制列表 */
  MountLimits?: MountLimitInfo[];
  /** 总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookRequest {
  /** notebook id */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeNotebookResponse {
  /** 详情 */
  NotebookDetail?: NotebookDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebooksRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 每页返回的实例数，默认为 10，最小值 0，最大值 100 */
  Limit?: number;
  /** 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列。默认为DESC */
  Order?: string;
  /** 根据哪个字段排序，如：CreateTime、UpdateTime，默认为UpdateTime */
  OrderField?: string;
  /** 过滤器，eg：[{ "Name": "Id", "Values": ["nb-123456789"] }]取值范围Name（名称）：notebook1Id（notebook ID）：nb-123456789Status（状态）：Starting / Running / Stopped / Stopping / Failed / SubmitFailedCreator（创建者 uin）：100014761913ChargeType（计费类型）：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）ChargeStatus（计费状态）：NOT_BILLING（未开始计费）/ BILLING（计费中）/ BILLING_STORAGE（存储计费中）/ARREARS_STOP（欠费停止）DefaultCodeRepoId（默认代码仓库ID）：cr-123456789AdditionalCodeRepoId（关联代码仓库ID）：cr-123456789LifecycleScriptId（生命周期ID）：ls-12312312311312 */
  Filters?: Filter[];
  /** 标签过滤器，eg：[{ "TagKey": "TagKeyA", "TagValue": ["TagValueA"] }] */
  TagFilters?: TagFilter[];
}

declare interface DescribeNotebooksResponse {
  /** notebook详情 */
  NotebookSet?: NotebookSetItem[];
  /** 总条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationDraftRequest {
  /** 任务ID */
  TaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeObjectiveEvaluationDraftResponse {
  /** 评测名称 */
  Name?: string;
  /** 草稿内容 */
  Content?: string;
  /** 该任务的Tag */
  Tags?: Tag[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationMetricsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
}

declare interface DescribeObjectiveEvaluationMetricsResponse {
  /** 所有模型在所有数据集下的所有指标及权重 */
  ModelMetrics?: ModelMetrics[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationOutputsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeObjectiveEvaluationOutputsResponse {
  /** 下载链接 */
  EvaluationCosUrl?: string;
  /** 评测名称 */
  Name?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationProgressRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeObjectiveEvaluationProgressResponse {
  /** 评测进度 */
  Progress?: number;
  /** 评测进度详情 */
  Events?: ObjevalEvent[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeObjectiveEvaluationResponse {
  /** 模型 */
  Models?: EvalModel[] | null;
  /** 评测集 */
  Datasets?: SimpleCFSConfig[] | null;
  /** 评测名称 */
  Name?: string;
  /** 状态 */
  Status?: string;
  /** 日志查询参数 */
  LogParams?: LogParam[] | null;
  /** 标签 */
  Tags?: Tag[] | null;
  /** 描述 */
  Description?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo | null;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** Uin */
  Uin?: string;
  /** SubUin */
  SubUin?: string;
  /** SubUinName */
  SubUinName?: string;
  /** Region */
  Region?: string;
  /** 纳管类型信息 */
  ResourceGroupSWType?: string;
  /** 创建时间，RFC3339 */
  CreateTime?: string;
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** TRAIN */
  CreateSource?: string;
  /** 评测任务创建时的版本，决定评测任务可展示的内容 */
  Functionality?: string;
  /** 模型-评测集详细状态，同ObjevalEvent */
  DetailedStatuses?: EvaluationModelDetailedStatus[];
  /** 评测模式 */
  Mode?: string;
  /** 评测脚本资源 */
  JobResource?: EvaluationResource;
  /** 评测模板 */
  EvaluationTemplate?: EvaluationTemplate;
  /** 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致 */
  MainTaskId?: string;
  /** 当前 execution 序号 */
  ExecutionSeq?: number;
  /** 当前 execution 进入终态的时间，RFC3339 */
  EndTime?: string;
  /** 当前 execution 是否为最新 */
  IsLatest?: boolean;
  /** 同逻辑任务下全部 execution，按 ExecutionSeq 降序（最新在前），供详情页切换 */
  ExecutionRecords?: ExecutionRecord[] | null;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationReuseCandidatesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** TaskId 永远表示精确 execution id；复用候选查询不使用 TaskId/MainTaskId 作为筛选条件 Filter.Name: Status DatasetName ModelName Mode 复用候选按 execution × model × dataset 维度匹配，且按逻辑任务聚合统计 TotalTaskCount */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
  /** 分页偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
}

declare interface DescribeObjectiveEvaluationReuseCandidatesResponse {
  /** 命中的逻辑任务总数（MainTaskId 去重后） */
  TotalTaskCount?: number;
  /** 按数据集聚合的逻辑任务数量 */
  CountsByDataset?: EvaluationCountByDataset[] | null;
  /** 当前页的 execution 候选，供用户选择具体 execution 复用 */
  Candidates?: ObjectiveEvaluationReuseCandidate[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeObjectiveEvaluationsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤 */
  Filters?: Filter[];
  /** Offset */
  Offset?: number;
  /** Limit */
  Limit?: number;
  /** 标签过滤 */
  TagFilters?: TagFilter[];
  /** 列表返回粒度 todo(wenxinglai): 后端目前仅校验 DetailLevel；RECORD_BRIEF / RECORD_DETAIL 的差异化返回暂未实现 空字符串或 `NONE`：仅返回每个逻辑任务的 latest execution（默认） `RECORD_BRIEF`：同时返回 ExecutionRecords `RECORD_DETAIL`：同时返回评测详情（TODO：暂未实现，预留枚举值） */
  DetailLevel?: string;
}

declare interface DescribeObjectiveEvaluationsResponse {
  /** 总数 */
  TotalCount?: number;
  /** 评测列表 */
  Evaluations?: ObjectiveEvaluation[];
  /** 权限范围内的顶部逻辑任务统计，不受当前列表筛选和分页影响 */
  Statistics?: EvaluationTaskStatistics;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePerformanceEvaluationListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 分页 */
  Offset?: number;
  /** 查询任务数量 */
  Limit?: number;
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
}

declare interface DescribePerformanceEvaluationListResponse {
  /** 任务总数 */
  TotalCount?: number;
  /** 任务详情 */
  PerformanceEvaluationList?: PerformanceEvaluation[];
  /** 逻辑数据任务 */
  Statistics?: EvaluationTaskStatistics;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePerformanceEvaluationMetricsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 为 true 时跳过时序数据，响应不返回 TimeSeriesMetrics */
  SkipTimeSeriesMetrics?: boolean;
  /** 为 true 时结合各配置的 ObservedMetrics 过滤，只返回被观察的指标； 某配置 ObservedMetrics 为空时该配置不过滤（返回全量） */
  FilterObservedMetrics?: boolean;
}

declare interface DescribePerformanceEvaluationMetricsResponse {
  /** 模型压测结果 */
  ModelMetrics?: PerformanceModelMetrics[];
  /** 模型压测结论 */
  ModelMetricConclusionConfigList?: ModelMetricConclusionConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePerformanceEvaluationOutputsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribePerformanceEvaluationOutputsResponse {
  /** 下载链接 */
  EvaluationCosUrl?: string;
  /** 评测名称 */
  Name?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePerformanceEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 执行记录 ID（execution id），指定要查看的 execution */
  TaskId?: string;
}

declare interface DescribePerformanceEvaluationResponse {
  /** 性能评测详情 */
  PerformanceEvaluation?: PerformanceEvaluation;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePerformanceEvaluationReuseCandidatesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** Filter.Name: - Status - ConfigName 压测配置名称（PerformanceEvaluationConfig.Name） - ModelName 复用候选按 execution × model × config 维度匹配，且按逻辑任务聚合统计 TotalTaskCount */
  Filters?: Filter[];
  /** 标签过滤条件 */
  TagFilters?: TagFilter[];
  /** 分页偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
}

declare interface DescribePerformanceEvaluationReuseCandidatesResponse {
  /** 命中的逻辑任务总数（MainTaskId 去重后） */
  TotalTaskCount?: number;
  /** 按压测配置名称聚合的逻辑任务数量（字段名沿用通用结构） */
  CountsByDataset?: EvaluationCountByDataset[] | null;
  /** 当前页的 execution 候选，供用户选择具体 execution 复用 */
  Candidates?: PerformanceEvaluationReuseCandidate[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlatformImagesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤器, Name支持ImageId/ImageName/SupportDataPipeline/AllowSaveAllContent/ImageRange，其中ImageRange支持枚举值Train,Inference,Notebook */
  Filters?: Filter[];
  /** 偏移信息 */
  Offset?: number;
  /** 返回数量, 默认100 */
  Limit?: number;
}

declare interface DescribePlatformImagesResponse {
  /** 数量 */
  TotalCount?: number;
  /** 镜像列表 */
  PlatformImageInfos?: PlatformImageInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePresetImageListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 业务过滤表达式 */
  Filters?: Filter[];
  /** 分页排序 */
  Offset?: number;
  /** 单页大小 */
  Limit?: number;
  /** 排序字段 */
  OrderField?: string[];
  /** 对应字段的排序方式 */
  Order?: string[];
}

declare interface DescribePresetImageListResponse {
  /** 记录总数 */
  TotalCount?: number;
  /** 镜像列表 */
  PresetImageList?: PresetImageInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePublicAlgoVersionListRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤器 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 返回记录条数，默认10 */
  Limit?: number;
  /** 是否需要聚合 */
  NeedsAggregate?: boolean;
}

declare interface DescribePublicAlgoVersionListResponse {
  /** 算法版本数量 */
  TotalCount?: number | null;
  /** 公共算法版本列表 */
  PublicAlgoVersions?: PublicAlgoVersion[] | null;
  /** 聚合后的公共算法版本列表 */
  AggregatePublicAlgoVersions?: AggregatePublicAlgoVersion[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRoleRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 角色ID */
  RoleId?: string;
  /** 资源类型 */
  ResourceType?: string;
  /** 偏移值 */
  Offset?: number;
  /** 分页数量 */
  Limit?: number;
  /** 过滤条件 */
  Filters?: Filter[];
}

declare interface DescribeRoleResponse {
  /** 角色ID */
  RoleId?: string;
  /** 角色名称 */
  RoleName?: string;
  /** 角色类型 */
  RoleType?: string;
  /** 描述 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 权限规则列表 */
  AccessRules?: AccessRule[];
  /** 资源级权限列表 */
  ResourcePermissions?: ResourcePermission[];
  /** 总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRoleUsersRequest {
  /** 角色ID */
  RoleId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeRoleUsersResponse {
  /** 符合过滤条件的用户总数 */
  TotalCount?: number;
  /** 用户列表 */
  Users?: UserRoleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRolesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 偏移值 */
  Offset?: number;
  /** 分页数量 */
  Limit?: number;
  /** 排序方式 */
  Order?: string;
  /** 排序字段 */
  OrderField?: string;
  /** 是否返回绑定的用户数 */
  WithUserCount?: boolean;
}

declare interface DescribeRolesResponse {
  /** 总数 */
  TotalCount?: number;
  /** 角色列表 */
  Roles?: RoleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScoringDetailRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
  /** 过滤 */
  Filters?: EvalFilter[];
  /** 不包含筛选条件的绝对序号——这是总体的第几条: 从1开始 */
  Index?: number;
  /** 基于Index和Filters的上一条、下一条 */
  Direction?: string;
}

declare interface DescribeScoringDetailResponse {
  /** TaskId */
  TaskId?: string;
  /** 用户请求时的过滤器 */
  Filters?: EvalFilter[] | null;
  /** 此刻各数据集的打分情况 */
  DatasetProgress?: DatasetProgress[] | null;
  /** 返回的是第几条 */
  Index?: number;
  /** prompt、response和打分 */
  ScoreInfo?: ScoreInfo | null;
  /** Tip 提示 */
  Tip?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubAccountLinuxUserInfosRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 分页偏移量（0 表示全量） */
  Offset?: number;
  /** 每页数量（0 表示全量） */
  Limit?: number;
  /** 过滤条件 */
  Filters?: Filter[];
}

declare interface DescribeSubAccountLinuxUserInfosResponse {
  /** 子账号信息列表 */
  SubAccountList?: SubAccountInfo[];
  /** 总数（配合分页使用） */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubjectiveEvaluationOutputsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeSubjectiveEvaluationOutputsResponse {
  /** 下载链接 */
  EvaluationCosUrl?: string;
  /** 评测名称 */
  Name?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubjectiveEvaluationProgressRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeSubjectiveEvaluationProgressResponse {
  /** 评测进度 */
  Progress?: number;
  /** 评测详细进度 */
  Events?: SubjectiveEvaluationEvent[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface DescribeSubjectiveEvaluationResponse {
  /** 模型与标注、得分 */
  ModelProgress?: ModelProgress[] | null;
  /** 评测集及其对应推理结果信息 */
  DatasetAndResults?: DatasetWithResults[] | null;
  /** 评测名称 */
  Name?: string;
  /** 评测状态 */
  Status?: string;
  /** 日志查询参数 */
  LogParams?: LogParam[] | null;
  /** 标签 */
  Tags?: Tag[];
  /** 描述 */
  Description?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo | null;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** Uin */
  Uin?: string;
  /** SubUin */
  SubUin?: string;
  /** SubUinName */
  SubUinName?: string;
  /** Region */
  Region?: string;
  /** 模型 */
  Models?: EvalModel[] | null;
  /** 评测集 */
  Datasets?: SimpleCFSConfig[] | null;
  /** 纳管类型信息 */
  ResourceGroupSWType?: string;
  /** 创建时间，RFC3339 */
  CreateTime?: string;
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 评测输出配置 */
  Output?: EvaluationOutput;
  /** 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致 */
  MainTaskId?: string;
  /** 当前 execution 序号 */
  ExecutionSeq?: number;
  /** 当前 execution 进入终态的时间，RFC3339 */
  EndTime?: string;
  /** 当前 execution 是否为最新 */
  IsLatest?: boolean;
  /** 同逻辑任务下全部 execution，按 ExecutionSeq 降序（最新在前），供详情页切换 */
  ExecutionRecords?: ExecutionRecord[] | null;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubjectiveEvaluationsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤 */
  Filters?: Filter[];
  /** Offset */
  Offset?: number;
  /** Limit */
  Limit?: number;
  /** 标签过滤 */
  TagFilters?: TagFilter[];
  /** 列表返回粒度 todo(wenxinglai): 后端目前仅校验 DetailLevel；RECORD_BRIEF / RECORD_DETAIL 的差异化返回暂未实现 空字符串或 `NONE`：仅返回每个逻辑任务的 latest execution（默认） `RECORD_BRIEF`：同时返回 ExecutionRecords `RECORD_DETAIL`：同时返回评测详情（TODO：暂未实现，预留枚举值） */
  DetailLevel?: string;
}

declare interface DescribeSubjectiveEvaluationsResponse {
  /** 总数 */
  TotalCount?: number;
  /** 评测列表 */
  Evaluations?: SubjectiveEvaluation[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingModelVersionRequest {
  /** 模型版本ID */
  TrainingModelVersionId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeTrainingModelVersionResponse {
  /** 模型版本 */
  TrainingModelVersion?: TrainingModelVersionDTO;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingModelVersionsRequest {
  /** 模型ID */
  TrainingModelId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件Filter.Name: 枚举值: TrainingModelVersionId (模型版本ID) ModelVersionType (模型版本类型) 其值支持: NORMAL(通用) ACCELERATE (加速) ModelFormat（模型格式）其值Filter.Values支持：TORCH_SCRIPT/PYTORCH/DETECTRON2/SAVED_MODEL/FROZEN_GRAPH/PMML AlgorithmFramework (算法框架) 其值Filter.Values支持：TENSORFLOW/PYTORCH/DETECTRON2Filter.Values: 当长度为1时，支持模糊查询; 不为1时，精确查询每次请求的Filters的上限为10，Filter.Values的上限为100 */
  Filters?: Filter[];
}

declare interface DescribeTrainingModelVersionsResponse {
  /** 模型版本列表 */
  TrainingModelVersions?: TrainingModelVersionDTO[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingTaskPodUrlRequest {
  /** 任务实例名 */
  PodName: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeTrainingTaskPodUrlResponse {
  /** Pod登录URL */
  PodUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingTaskPodsRequest {
  /** 训练任务ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeTrainingTaskPodsResponse {
  /** pod名称列表 */
  PodNames?: string[];
  /** 数量 */
  TotalCount?: number;
  /** pod详细信息 */
  PodInfoList?: PodInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingTaskRequest {
  /** 训练任务ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 训练任务实例ID */
  InstanceId?: string;
}

declare interface DescribeTrainingTaskResponse {
  /** 训练任务详情 */
  TrainingTaskDetail?: TrainingTaskDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingTasksRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤器，eg：[{ "Name": "Id", "Values": ["train-23091792777383936"] }]取值范围：Name（名称）：task1Id（task ID）：train-23091792777383936Status（状态）：SUBMITTING/PENDING/STARTING / RUNNING / STOPPING / STOPPED / FAILED / SUCCEED / SUBMIT_FAILEDResourceGroupId（资源组 Id）：trsg-kvvfrwl7Creator（创建者 uin）：100014761913ChargeType（计费类型）：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）CHARGE_STATUS（计费状态）：NOT_BILLING（未开始计费）/ BILLING（计费中）/ ARREARS_STOP（欠费停止） */
  Filters?: Filter[];
  /** 标签过滤器，eg：[{ "TagKey": "TagKeyA", "TagValue": ["TagValueA"] }] */
  TagFilters?: TagFilter[];
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认为10，最大为50 */
  Limit?: number;
  /** 输出列表的排列顺序。取值范围：ASC（升序排列）/ DESC（降序排列），默认为DESC */
  Order?: string;
  /** 排序的依据字段， 取值范围 "CreateTime" 、"UpdateTime"、"StartTime"，默认为UpdateTime */
  OrderField?: string;
}

declare interface DescribeTrainingTasksResponse {
  /** 训练任务集 */
  TrainingTaskSet?: TrainingTaskSetItem[];
  /** 数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUploadedAggregatedMetricsConfigRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeUploadedAggregatedMetricsConfigResponse {
  /** 聚合指标配置情况 */
  AggregatedMetricConfigs?: AggregatedMetricConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUploadedAggregatedMetricsFilesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeUploadedAggregatedMetricsFilesResponse {
  /** 打分配置文件 */
  JudgeConfig?: EvaluationFile;
  /** 其他文件 */
  Related?: EvaluationFile[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUploadedDatasetMetricsConfigRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 用户已选择的数据集名称 */
  DatasetNames?: string[];
}

declare interface DescribeUploadedDatasetMetricsConfigResponse {
  /** 指标配置情况 */
  DatasetMetricsIds?: DatasetNameWithDatasetMetricsId[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUploadedDatasetMetricsFilesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeUploadedDatasetMetricsFilesResponse {
  /** 打分配置文件 */
  JudgeConfig?: EvaluationFile;
  /** 其他文件 */
  Related?: EvaluationFile[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspaceMembersRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 数量 */
  Limit?: number;
  /** 排序字段 */
  OrderField?: string;
  /** 排序方式 */
  Order?: string;
  /** 是否包含角色信息 */
  WithRoles?: boolean;
}

declare interface DescribeWorkspaceMembersResponse {
  /** 总数 */
  TotalCount?: number;
  /** 用户列表 */
  Members?: UserRoleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspaceQuotaUsageRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeWorkspaceQuotaUsageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspaceQuotasRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DescribeWorkspaceQuotasResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspaceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否包含运行中的任务 */
  WithRunningTasks?: boolean;
  /** 是否包含有管理权限的人员信息 */
  WithMembers?: boolean;
}

declare interface DescribeWorkspaceResponse {
  /** 项目ID */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 运行中的任务信息 */
  RunningTasks?: WorkspaceTaskInfo[];
  /** 空间创建人信息 */
  Creator?: UserBriefInfo;
  /** 当前空间拥有的角色信息 */
  OwnedRoles?: RoleBriefInfo[];
  /** 空间成员信息 */
  MemberInfo?: MemberInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspacesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 偏移量 */
  Offset?: number;
  /** 数量 */
  Limit?: number;
  /** 排序字段 */
  OrderField?: string;
  /** 排序方式 */
  Order?: string;
}

declare interface DescribeWorkspacesResponse {
  /** 总数 */
  TotalCount?: number;
  /** 工作空间列表 */
  Workspaces?: Workspace[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyBillingResourceRequest {
  /** 资源组节点id列表注意: 单次最多100个 */
  ResourceIds: string[];
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface DestroyBillingResourceResponse {
  /** 节点失败详情 */
  FailResources?: FailResource[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableTrainingTaskClsConfigRequest {
  /** 训练任务ID */
  TaskId: string;
  /** 是否开启CLS日志投递 */
  LogEnable: boolean;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 日志配置 */
  LogConfig?: LogConfig;
}

declare interface EnableTrainingTaskClsConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBaselineRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 基线标准 */
  Baseline?: Baseline;
}

declare interface ModifyBaselineResponse {
  /** 基线标准ID */
  BaselineId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupAttachedWorkspacesRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupAttachedWorkspacesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupContainerNetworkRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** 独立容器网络配置 */
  ContainerNetworkConfig?: ContainerNetworkConfig;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupContainerNetworkResponse {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupEnableModelsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupEnableModelsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupHotBackupRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupHotBackupResponse {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupPresetResourceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupPresetResourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupQuotaRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupQuotaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** 资源组名称注意：此字段仅支持英文、数字、下划线 _、短横 -，只能以英文、数字开头，长度为60个字注意：此字段相同地域相同资源组类型下不可同名。 */
  Name: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组类型;枚举值:空: 通用, TRAIN: 训练, INFERENCE: 推理 */
  Type?: string;
  /** 资源组标签列表 */
  TagSet?: Tag[];
  /** 资源组调度策略 */
  ScheduleStrategy?: string;
  /** 是否限制GPU按比例申请资源 */
  GpuPackageEnabled?: boolean;
  /** 更多配置开启模块 */
  EnableModels?: string[];
  /** 规格模版 */
  SpecTemps?: SpecTemp[];
  /** 预设资源开关：枚举值： CLOSE,GPU.TEMPLATE */
  PresetResourceSwitch?: string;
  /** 是否可修改预设资源 */
  IsCanModifyPreset?: boolean;
  /** 资源组负责人 */
  SupervisorUins?: string[];
  /** 资源出借范围 */
  ResourceLendingScopes?: string[];
  /** 源组回收策略，取值范围：unified-scheduling（统一调度）或 force-reclaim（强制回收） */
  ReclaimPolicy?: string;
  /** 是否启用空间编辑, true-启用，false-禁用 */
  SpaceEditEnabled?: boolean;
  /** 调度策略模式枚举值：form： 表单模式json： JSON模式 */
  ScheduleStrategyMode?: string;
  /** 表单模式调度策略参数 */
  ScheduleStrategyForm?: ScheduleStrategyForm;
}

declare interface ModifyBillingResourceGroupResponse {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupScheduleStrategyRequest {
  /** 资源组id */
  ResourceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupScheduleStrategyResponse {
  /** 资源组id */
  ResourceGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBillingResourceGroupSpaceEditEnabledRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyBillingResourceGroupSpaceEditEnabledResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEvaluationModelInfoRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 按供应商维度编辑时填写；与 ModelInfo 必须且只能填写一个 */
  Supplier?: Supplier;
  /** 单独编辑模型时填写；与 Supplier 必须且只能填写一个 */
  ModelInfo?: EvalModelInfo;
}

declare interface ModifyEvaluationModelInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEvaluationSetRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测项 */
  EvaluationSet?: EvaluationSet;
}

declare interface ModifyEvaluationSetResponse {
  /** 评测项ID */
  EvaluationSetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEvaluationTemplateRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测模板 */
  EvaluationTemplate?: EvaluationTemplate;
}

declare interface ModifyEvaluationTemplateResponse {
  /** 评测模板ID */
  EvaluationTemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyModelServiceAuthTokenRequest {
  /** 服务组 id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否需要重置，如果为 true，重置 token 值 */
  NeedReset?: boolean;
  /** AuthToken 数据 */
  AuthToken?: AuthToken;
}

declare interface ModifyModelServiceAuthTokenResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyModelServiceAuthorizationRequest {
  /** 服务组Id */
  ServiceGroupId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否开启鉴权,true表示开启 */
  AuthorizationEnable?: boolean;
}

declare interface ModifyModelServiceAuthorizationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyModelServiceRequest {
  /** 服务id */
  ServiceId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 模型信息，需要挂载模型时填写 */
  ModelInfo?: ModelInfo;
  /** 镜像信息，配置服务运行所需的镜像地址等信息 */
  ImageInfo?: ImageInfo;
  /** 环境变量，可选参数，用于配置容器中的环境变量 */
  Env?: EnvVar[];
  /** 资源描述，指定预付费模式下的cpu,mem,gpu等信息，后付费无需填写 */
  Resources?: ResourceInfo;
  /** 使用DescribeBillingSpecs接口返回的规格列表中的值，或者参考实例列表:TI.S.MEDIUM.POST 2C4GTI.S.LARGE.POST 4C8GTI.S.2XLARGE16.POST 8C16GTI.S.2XLARGE32.POST 8C32GTI.S.4XLARGE32.POST 16C32GTI.S.4XLARGE64.POST 16C64GTI.S.6XLARGE48.POST 24C48GTI.S.6XLARGE96.POST 24C96GTI.S.8XLARGE64.POST 32C64GTI.S.8XLARGE128.POST 32C128GTI.GN7.LARGE20.POST 4C20G T41/4TI.GN7.2XLARGE40.POST 10C40G T41/2TI.GN7.2XLARGE32.POST 8C32G T41TI.GN7.5XLARGE80.POST 20C80G T41TI.GN7.8XLARGE128.POST 32C128G T41TI.GN7.10XLARGE160.POST 40C160G T42TI.GN7.20XLARGE320.POST 80C320G T4*4 */
  InstanceType?: string;
  /** 扩缩容类型 支持：自动 - "AUTO", 手动 - "MANUAL" */
  ScaleMode?: string;
  /** 实例数量, 不同计费模式和调节模式下对应关系如下PREPAID 和 POSTPAID_BY_HOUR:手动调节模式下对应 实例数量自动调节模式下对应 基于时间的默认策略的实例数量HYBRID_PAID:后付费实例手动调节模式下对应 实例数量后付费实例自动调节模式下对应 时间策略的默认策略的实例数量 */
  Replicas?: number;
  /** 自动伸缩信息 */
  HorizontalPodAutoscaler?: HorizontalPodAutoscaler;
  /** 是否开启日志投递，开启后需填写配置投递到指定cls */
  LogEnable?: boolean;
  /** 日志配置，需要投递服务日志到指定cls时填写 */
  LogConfig?: LogConfig;
  /** 特殊更新行为： "STOP": 停止, "RESUME": 重启, "SCALE": 扩缩容, 存在这些特殊更新行为时，会忽略其他更新字段 */
  ServiceAction?: string;
  /** 服务的描述 */
  ServiceDescription?: string;
  /** 自动伸缩策略 */
  ScaleStrategy?: string;
  /** 自动伸缩策略配置 HPA : 通过HPA进行弹性伸缩 CRON 通过定时任务进行伸缩 */
  CronScaleJobs?: CronScaleJob[];
  /** 计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数, 若不填则默认为1 */
  HybridBillingPrepaidReplicas?: number;
  /** 是否开启模型的热更新。默认不开启 */
  ModelHotUpdateEnable?: boolean;
  /** 定时停止配置 */
  ScheduledAction?: ScheduledAction;
  /** 服务限速限流相关配置 */
  ServiceLimit?: ServiceLimit;
  /** 挂载配置，目前只支持CFS */
  VolumeMount?: VolumeMount;
  /** 是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。默认不开启 */
  ModelTurboEnable?: boolean;
  /** 服务的启动命令，如遇特殊字符导致配置失败，可使用CommandBase64参数 */
  Command?: string;
  /** 是否开启TIONE内网访问外部，此功能仅支持后付费机型与从TIONE平台购买的预付费机型；使用从CVM选择资源组时此配置不生效。 */
  ServiceEIP?: ServiceEIP;
  /** 服务的启动命令，以base64格式进行输入，与Command同时配置时，仅当前参数生效 */
  CommandBase64?: string;
  /** 服务端口，仅在非内置镜像时生效，默认8501。不支持输入8501-8510,6006,9092 */
  ServicePort?: number;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 服务的优雅退出时限。单位为秒，默认值为30，最小为1 */
  TerminationGracePeriodSeconds?: number;
  /** 服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束 */
  PreStopCommand?: string[];
  /** 是否启动grpc端口 */
  GrpcEnable?: boolean;
  /** 健康探针 */
  HealthProbe?: HealthProbe;
  /** 滚动更新策略 */
  RollingUpdate?: RollingUpdate;
  /** sidecar配置 */
  Sidecar?: SidecarSpec;
  /** 资源组 id */
  ResourceGroupId?: string;
  /** 数据盘批量挂载配置，当前仅支持CFS，仅针对“模型来源-腾讯云存储、模型来源-腾讯云容器镜像、模型来源-资源组、模型来源-数据源”。 */
  VolumeMounts?: VolumeMount[];
  /** 调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用 */
  SchedulingStrategy?: string;
  /** 目标工作空间，不为0则进行迁移，源服务只允许在默认空间 */
  TargetProjectId?: number;
  /** 推理模板 ID，在内置大模型场景下使用 */
  InferTemplateId?: string;
  /** 服务的优先级取值范围：[0, 9] */
  Priority?: number;
}

declare interface ModifyModelServiceResponse {
  /** 生成的模型服务 */
  Service?: Service | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNotebookRequest {
  /** notebook id */
  Id: string;
  /** 名称。不超过60个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头 */
  Name: string;
  /** （不允许修改）计算资源付费模式 ，可选值为：PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费 */
  ChargeType: string;
  /** 计算资源配置 */
  ResourceConf: ResourceConf;
  /** 是否自动停止 */
  AutoStopping: boolean;
  /** 是否访问公网 */
  DirectInternetAccess: boolean;
  /** 是否ROOT权限 */
  RootAccess: boolean;
  /** 是否上报日志 */
  LogEnable: boolean;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 资源组ID(for预付费) */
  ResourceGroupId?: string;
  /** （不允许修改）Vpc-Id */
  VpcId?: string;
  /** （不允许修改）子网Id */
  SubnetId?: string;
  /** 存储卷大小，单位GB */
  VolumeSizeInGB?: number;
  /** （不允许修改）存储的类型。取值包含： FREE: 预付费的免费存储 CLOUD_PREMIUM： 高性能云硬盘 CLOUD_SSD： SSD云硬盘 CFS: CFS存储，包含NFS和turbo */
  VolumeSourceType?: string;
  /** （不允许修改）CFS存储的配置 */
  VolumeSourceCFS?: CFSConfig;
  /** 日志配置 */
  LogConfig?: LogConfig;
  /** 生命周期脚本的ID */
  LifecycleScriptId?: string;
  /** 默认GIT存储库的ID */
  DefaultCodeRepoId?: string;
  /** 其他GIT存储库的ID，最多3个 */
  AdditionalCodeRepoIds?: string[];
  /** 自动停止时间，单位小时 */
  AutomaticStopTime?: number;
  /** 标签配置 */
  Tags?: Tag[];
  /** 数据配置，只支持WEDATA_HDFS */
  DataConfigs?: DataConfig[];
  /** 镜像信息 */
  ImageInfo?: ImageInfo;
  /** 镜像类型，包括SYSTEM、TCR、CCR */
  ImageType?: string;
  /** SSH配置 */
  SSHConfig?: SSHConfig;
  /** 自定义环境变量 */
  Envs?: EnvVar[];
  /** 暴露容器端口配置 */
  ExposePortConfig?: ExposePortConfig;
  /** 系统盘信息 */
  SystemDiskConfig?: SystemDiskConfig;
  /** 描述 */
  Description?: string;
  /** Isaac Sim GUI 配置 */
  IsaacSimConfig?: IsaacSimConfig;
  /** 开发机 worker 配置 */
  WorkerConfig?: WorkerConfig;
  /** 资源供应属性 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
  /** 队列ID */
  Queues?: string[];
  /** 开发机调度策略 */
  SchedulePolicy?: NotebookSchedulePolicy;
}

declare interface ModifyNotebookResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNotebookTagsRequest {
  /** Notebook Id */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** Notebook修改标签集合 */
  Tags?: Tag[];
}

declare interface ModifyNotebookTagsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjectiveEvaluationMetricsWeightsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 数据集与指标权重 */
  DatasetWeights?: WeightsOfDataset[];
}

declare interface ModifyObjectiveEvaluationMetricsWeightsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjectiveEvaluationNameRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  Name?: string;
}

declare interface ModifyObjectiveEvaluationNameResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjectiveEvaluationRequest {
  /** 任务ID */
  TaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 评测集 */
  InputDatasets?: SimpleCFSConfig[];
  /** 模型配置 */
  Models?: EvalModel[];
  /** 描述 */
  Description?: string;
  /** 创建来源 */
  CreateSource?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 评测脚本资源 */
  JobResource?: EvaluationResource;
  /** 评测模式 */
  Mode?: string;
  /** 资源组类型 */
  ResourceGroupSWType?: string;
  /** 评测模板 */
  EvaluationTemplate?: EvaluationTemplate;
  /** 评测次数（默认为1） */
  Repetition?: number;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

declare interface ModifyObjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyObjevalTagsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测ID */
  TaskId?: string;
  /** 标签 */
  Tags?: Tag[];
}

declare interface ModifyObjevalTagsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPerformanceEvaluationConclusionConfigRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 性能评测模型整体结论 */
  ModelMetricConclusionConfigList?: ModelMetricConclusionConfig[];
}

declare interface ModifyPerformanceEvaluationConclusionConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPerformanceEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 压测配置 */
  PerformanceEvaluation?: PerformanceEvaluation;
  /** 接口修改内容 */
  ModificationField?: PerformanceEvaluation;
}

declare interface ModifyPerformanceEvaluationResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRoleAccessRulesRequest {
}

declare interface ModifyRoleAccessRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRoleRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 角色ID */
  RoleId?: string;
  /** 角色名称 */
  RoleName?: string;
  /** 描述 */
  Description?: string;
}

declare interface ModifyRoleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRoleUserGrantRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 角色ID列表 */
  RoleIds?: string[];
  /** 用户UIN列表 */
  SubUins?: string[];
  /** 授权方式 */
  Grant?: string;
}

declare interface ModifyRoleUserGrantResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyServiceGroupWeightsRequest {
  /** 服务组id */
  ServiceGroupId: string;
  /** 权重设置 */
  Weights: WeightEntry[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyServiceGroupWeightsResponse {
  /** 更新权重后的服务组信息 */
  ServiceGroup?: ServiceGroup | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySubevalTagsRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 评测ID */
  TaskId?: string;
  /** 标签 */
  Tags?: Tag[];
}

declare interface ModifySubevalTagsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySubjectiveEvaluationNameRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  Name?: string;
}

declare interface ModifySubjectiveEvaluationNameResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySubjectiveEvaluationRequest {
  /** 任务ID */
  TaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 名称 */
  Name?: string;
  /** 评测集 */
  InputDatasets?: SimpleCFSConfig[];
  /** 模型配置 */
  Models?: EvalModel[];
  /** 评测输出配置 */
  Output?: EvaluationOutput;
  /** 描述 */
  Description?: string;
  /** 计费 */
  ChargeType?: string;
  /** 资源 */
  ResourceGroupId?: string;
  /** 预付费资源 */
  Resources?: ResourceInfo;
  /** 资源类型 */
  InstanceType?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** 部署类型 */
  DeployType?: string;
  /** 单副本下的实例数，仅在部署类型为DIST时生效，默认1 */
  InstancePerReplicas?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 后付费资源信息 */
  InstanceTypeAlias?: string;
  /** 资源组软件类型 */
  ResourceGroupSWType?: string;
  /** 资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空 */
  ResourceSupplyAttribute?: ResourceSupplyAttribute;
}

declare interface ModifySubjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTrainingTaskSchedulingPolicyRequest {
  /** 训练任务 id */
  TrainingTaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 是否开启跨资源组调度。缺省为 false，仅改优先级时若任务已开启需显式传 true，否则会被关闭。 */
  CrossResourceGroupScheduling?: boolean;
  /** 调度策略 */
  SchedulePolicy?: SchedulePolicy;
}

declare interface ModifyTrainingTaskSchedulingPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserGrantRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 用户列表 */
  SubUins?: string[];
  /** 角色列表 */
  RoleIds?: string[];
  /** 授权类型 */
  Grant?: string;
}

declare interface ModifyUserGrantResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWorkspaceMembersRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ModifyWorkspaceMembersResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PushTrainingMetricsRequest {
  /** TI工作空间ID仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。 */
  TiProjectId?: string;
  /** 指标数据 */
  Data?: MetricData[];
}

declare interface PushTrainingMetricsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ReleaseBillingPostpaidSWInstancesRequest {
  /** 资源组ID */
  ResourceGroupId: string;
  /** 纳管节点列表 */
  InstanceIds: string[];
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface ReleaseBillingPostpaidSWInstancesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartNotebookRequest {
  /** notebook id */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface StartNotebookResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartTrainingTaskRequest {
  /** 训练任务ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface StartTrainingTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopModelAccelerateTaskRequest {
  /** 模型加速任务ID */
  ModelAccTaskId: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface StopModelAccelerateTaskResponse {
  /** 模型加速任务ID */
  ModelAccTaskId?: string | null;
  /** 异步任务ID */
  AsyncTaskId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopNotebookRequest {
  /** notebook id */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface StopNotebookResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopObjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface StopObjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopPerformanceEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface StopPerformanceEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopSubjectiveEvaluationRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
}

declare interface StopSubjectiveEvaluationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopTrainingTaskRequest {
  /** 训练任务ID */
  Id: string;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface StopTrainingTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitEvaluationScoreRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 任务id */
  TaskId?: string;
  /** 总体的第几条 */
  Index?: number;
  /** 打分 */
  Scores?: number[];
}

declare interface SubmitEvaluationScoreResponse {
  /** 任务id */
  TaskId?: string;
  /** 总体的第几条 */
  Index?: number;
  /** 打分 */
  Scores?: number[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDataSourceRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 数据源ID */
  Id?: string;
  /** 数据源名称 */
  Name?: string;
  /** 数据源权限，取值有RW RO */
  Permission?: string;
  /** 数据源挂载配置 */
  MountConfigure?: MountConfigureInfo;
  /** 挂载数据源时默认填充的容器内路径 */
  ContainerPath?: string;
}

declare interface UpdateDataSourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateMountLimitRequest {
  /** 数据源类型英文名 */
  Type: string;
  /** 存储实例ID */
  StorageId: string;
  /** 限制开关是否开启，只有开启时才有限制，默认关闭 */
  LimitMount: boolean;
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
}

declare interface UpdateMountLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSubAccountLinuxUserInfoRequest {
  /** TI工作空间ID使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。 */
  TiProjectId?: string;
  /** 子账号信息列表 */
  SubAccountList?: SubAccountInfo[];
}

declare interface UpdateSubAccountLinuxUserInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare namespace V20191022 {
  type VersionHeader = { headers: { 'X-TC-Version': '2019-10-22' } }

  /** 算法配置 */
  interface AlgorithmSpecification {
    /** 镜像名字 */
    TrainingImageName?: string | null;
    /** 输入模式File|Pipe */
    TrainingInputMode?: string | null;
    /** 算法名字 */
    AlgorithmName?: string | null;
  }

  /** 计费标签 */
  interface BillingLabel {
    /** 计费项标识 */
    Label: string | null;
    /** 存储大小 */
    VolumeSize: number;
    /** 计费状态None: 不计费StorageOnly: 仅存储计费Computing: 计算和存储都计费 */
    Status: string;
  }

  /** 接入CLS服务的配置 */
  interface ClsConfig {
    /** 接入类型，可选项为free、customer */
    Type: string;
    /** 自定义CLS的日志集ID，只有当Type为customer时生效 */
    LogSetId?: string;
    /** 自定义CLS的日志主题ID，只有当Type为customer时生效 */
    TopicId?: string;
  }

  /** 存储库列表 */
  interface CodeRepoSummary {
    /** 创建时间 */
    CreationTime: string;
    /** 更新时间 */
    LastModifiedTime: string;
    /** 存储库名称 */
    CodeRepositoryName: string;
    /** Git配置 */
    GitConfig: GitConfig;
    /** 是否有Git凭证 */
    NoSecret: boolean;
  }

  /** cos路径 */
  interface CosDataSource {
    /** cos桶 */
    Bucket: string | null;
    /** cos文件key */
    KeyPrefix: string | null;
    /** 分布式数据下载方式 */
    DataDistributionType: string | null;
    /** 数据类型 */
    DataType: string | null;
  }

  /** 数据源 */
  interface DataSource {
    /** cos数据源 */
    CosDataSource?: CosDataSource | null;
    /** 文件系统输入源 */
    FileSystemDataSource?: FileSystemDataSource | null;
  }

  /** 环境变量 */
  interface EnvConfig {
    /** 名称 */
    Name: string;
    /** 值 */
    Value: string;
  }

  /** 文件系统输入数据源 */
  interface FileSystemDataSource {
    /** 文件系统目录 */
    DirectoryPath?: string | null;
    /** 文件系统类型 */
    FileSystemType?: string | null;
    /** 文件系统访问模式 */
    FileSystemAccessMode?: string | null;
    /** 文件系统ID */
    FileSystemId?: string | null;
  }

  /** 过滤器 */
  interface Filter {
    /** 过滤字段名称 */
    Name?: string;
    /** 过滤字段取值 */
    Values?: string[];
  }

  /** 存储库Git相关配置 */
  interface GitConfig {
    /** git地址 */
    RepositoryUrl: string;
    /** 代码分支 */
    Branch?: string | null;
  }

  /** Git凭证 */
  interface GitSecret {
    /** 无密钥，默认选项 */
    NoSecret?: boolean;
    /** Git用户名密码base64编码后的字符串编码前的内容应为Json字符串，如{"UserName": "用户名", "Password":"密码"} */
    Secret?: string;
  }

  /** 输入数据配置 */
  interface InputDataConfig {
    /** 通道名 */
    ChannelName?: string | null;
    /** 数据源配置 */
    DataSource?: DataSource | null;
    /** 输入类型 */
    InputMode?: string | null;
    /** 文件类型 */
    ContentType?: string | null;
  }

  /** 模型输出 */
  interface ModelArtifacts {
    /** cos输出路径 */
    CosModelArtifacts: string | null;
  }

  /** notebook实例概览 */
  interface NotebookInstanceSummary {
    /** 创建时间 */
    CreationTime: string | null;
    /** 最近修改时间 */
    LastModifiedTime: string | null;
    /** notebook实例名字 */
    NotebookInstanceName: string | null;
    /** notebook实例状态，取值范围：Pending: 创建中Inservice: 运行中Stopping: 停止中Stopped: 已停止Failed: 失败 */
    NotebookInstanceStatus: string | null;
    /** 算力类型 */
    InstanceType: string | null;
    /** 实例ID */
    InstanceId: string | null;
    /** 启动时间 */
    StartupTime: string | null;
    /** 运行截止时间 */
    Deadline: string | null;
    /** 自动停止配置 */
    StoppingCondition: StoppingCondition | null;
    /** 是否是预付费实例 */
    Prepay: boolean | null;
    /** 计费标识 */
    BillingLabel: BillingLabel | null;
    /** 运行时长，秒 */
    RuntimeInSeconds: number | null;
    /** 剩余时长，秒 */
    RemainTimeInSeconds: number | null;
  }

  /** notebook生命周期脚本实例概览 */
  interface NotebookLifecycleScriptsSummary {
    /** notebook生命周期脚本名称 */
    NotebookLifecycleScriptsName: string;
    /** 创建时间 */
    CreationTime: string;
    /** 修改时间 */
    LastModifiedTime: string;
  }

  /** 输出数据配置 */
  interface OutputDataConfig {
    /** cos输出桶 */
    CosOutputBucket?: string | null;
    /** cos输出key前缀 */
    CosOutputKeyPrefix?: string | null;
    /** 文件系统输出，如果指定了文件系统，那么Cos输出会被忽略 */
    FileSystemDataSource?: FileSystemDataSource | null;
  }

  /** 计算资源配置 */
  interface ResourceConfig {
    /** 计算实例数量 */
    InstanceCount: number | null;
    /** 计算实例类型 */
    InstanceType: string | null;
    /** 挂载CBS大小（GB） */
    VolumeSizeInGB?: number | null;
  }

  /** 二级状态流水 */
  interface SecondaryStatusTransition {
    /** 状态开始时间 */
    StartTime: string | null;
    /** 状态结束时间 */
    EndTime: string | null;
    /** 状态名 */
    Status: string | null;
    /** 状态详情 */
    StatusMessage: string | null;
  }

  /** 终止条件 */
  interface StoppingCondition {
    /** 最长运行运行时间（秒） */
    MaxRuntimeInSeconds?: number | null;
    /** 最长等待运行时间（秒） */
    MaxWaitTimeInSeconds?: number | null;
  }

  /** 训练任务概要 */
  interface TrainingJobSummary {
    /** 任务创建时间 */
    CreationTime: string | null;
    /** 最近修改时间 */
    LastModifiedTime: string | null;
    /** 训练任务名 */
    TrainingJobName: string | null;
    /** 训练任务状态，取值范围InProgress：运行中Completed: 已完成Failed: 失败Stopping: 停止中Stopped：已停止 */
    TrainingJobStatus: string | null;
    /** 完成时间 */
    TrainingEndTime: string | null;
    /** 算了实例Id */
    InstanceId: string | null;
    /** 资源配置 */
    ResourceConfig: ResourceConfig | null;
  }

  /** VPC配置 */
  interface VpcConfig {
    /** 安全组id */
    SecurityGroupIds: string[] | null;
    /** 子网id */
    SubnetId: string | null;
  }

  interface CreateCodeRepositoryRequest {
    /** 存储库名称 */
    CodeRepositoryName: string;
    /** Git相关配置 */
    GitConfig: GitConfig;
    /** Git凭证 */
    GitSecret: GitSecret;
  }

  interface CreateCodeRepositoryResponse {
    /** 存储库名称 */
    CodeRepositoryName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateNotebookInstanceRequest {
    /** Notebook实例名称，不能超过63个字符规则：“^\[a-zA-Z0-9\](-\*\[a-zA-Z0-9\])\*$” */
    NotebookInstanceName: string;
    /** Notebook算力类型参考https://cloud.tencent.com/document/product/851/41239 */
    InstanceType: string;
    /** 数据卷大小(GB)用户持久化Notebook实例的数据 */
    VolumeSizeInGB: number;
    /** 外网访问权限，可取值Enabled/Disabled开启后，Notebook实例可以具有访问外网80，443端口的权限 */
    DirectInternetAccess?: string;
    /** Root用户权限，可取值Enabled/Disabled开启后，Notebook实例可以切换至root用户执行命令 */
    RootAccess?: string;
    /** 子网ID如果需要Notebook实例访问VPC内的资源，则需要选择对应的子网 */
    SubnetId?: string;
    /** 生命周期脚本名称必须是已存在的生命周期脚本，具体参考https://cloud.tencent.com/document/product/851/43140 */
    LifecycleScriptsName?: string;
    /** 默认存储库名称可以是已创建的存储库名称或者已https://开头的公共git库参考https://cloud.tencent.com/document/product/851/43139 */
    DefaultCodeRepository?: string;
    /** 其他存储库列表每个元素可以是已创建的存储库名称或者已https://开头的公共git库参考https://cloud.tencent.com/document/product/851/43139 */
    AdditionalCodeRepositories?: string[];
    /** 已弃用，请使用ClsConfig配置。是否开启CLS日志服务，可取值Enabled/Disabled，默认为Disabled开启后，Notebook运行的日志会收集到CLS中，CLS会产生费用，请根据需要选择 */
    ClsAccess?: string;
    /** 自动停止配置选择定时停止Notebook实例 */
    StoppingCondition?: StoppingCondition;
    /** 自动停止，可取值Enabled/Disabled取值为Disabled的时候StoppingCondition将被忽略取值为Enabled的时候读取StoppingCondition作为自动停止的配置 */
    AutoStopping?: string;
    /** 接入日志的配置，默认接入免费日志 */
    ClsConfig?: ClsConfig;
  }

  interface CreateNotebookInstanceResponse {
    /** Notebook实例名字 */
    NotebookInstanceName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateNotebookLifecycleScriptRequest {
    /** Notebook生命周期脚本名称 */
    NotebookLifecycleScriptsName: string;
    /** 创建脚本，base64编码base64后的脚本长度不能超过16384个字符 */
    CreateScript?: string;
    /** 启动脚本，base64编码base64后的脚本长度不能超过16384个字符 */
    StartScript?: string;
  }

  interface CreateNotebookLifecycleScriptResponse {
    /** 生命周期脚本名称 */
    NotebookLifecycleScriptsName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreatePresignedNotebookInstanceUrlRequest {
    /** Notebook实例名称规则：“^\[a-zA-Z0-9\](-\*\[a-zA-Z0-9\])\*$” */
    NotebookInstanceName: string;
    /** session有效时间，秒，取值范围[1800, 43200] */
    SessionExpirationDurationInSeconds?: number;
  }

  interface CreatePresignedNotebookInstanceUrlResponse {
    /** 授权url */
    AuthorizedUrl?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateTrainingJobRequest {
    /** 算法镜像配置 */
    AlgorithmSpecification: AlgorithmSpecification;
    /** 输出数据配置 */
    OutputDataConfig: OutputDataConfig;
    /** 资源实例配置 */
    ResourceConfig: ResourceConfig;
    /** 训练任务名称 */
    TrainingJobName: string;
    /** 输入数据配置 */
    InputDataConfig?: InputDataConfig[];
    /** 中止条件 */
    StoppingCondition?: StoppingCondition;
    /** 私有网络配置 */
    VpcConfig?: VpcConfig;
    /** 算法超级参数 */
    HyperParameters?: string;
    /** 环境变量配置 */
    EnvConfig?: EnvConfig[];
    /** 角色名称 */
    RoleName?: string;
    /** 在资源不足（ResourceInsufficient）时后台不定时尝试重新创建训练任务。可取值Enabled/Disabled默认值为Disabled即不重新尝试。设为Enabled时重新尝试有一定的时间期限，定义在 StoppingCondition 中 MaxWaitTimeInSecond中 ，默认值为1天，超过该期限创建失败。 */
    RetryWhenResourceInsufficient?: string;
  }

  interface CreateTrainingJobResponse {
    /** 训练任务名称 */
    TrainingJobName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteCodeRepositoryRequest {
    /** 存储库名称 */
    CodeRepositoryName: string;
  }

  interface DeleteCodeRepositoryResponse {
    /** 存储库名称 */
    CodeRepositoryName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteNotebookInstanceRequest {
    /** Notebook实例名称 */
    NotebookInstanceName: string;
  }

  interface DeleteNotebookInstanceResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteNotebookLifecycleScriptRequest {
    /** 生命周期脚本名称 */
    NotebookLifecycleScriptsName: string;
    /** 是否忽略已关联的 notebook 实例强行删除生命周期脚本，默认 false */
    Forcible?: boolean;
  }

  interface DeleteNotebookLifecycleScriptResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeCodeRepositoriesRequest {
    /** 偏移量，默认为0 */
    Offset?: number;
    /** 返回数量，默认为20 */
    Limit?: number;
    /** 过滤条件。instance-name - String - 是否必填：否 -（过滤条件）按照名称过滤。search-by-name - String - 是否必填：否 -（过滤条件）按照名称检索，模糊匹配。 */
    Filters?: Filter[];
    /** 排序规则。默认取DescendingDescending 按更新时间降序Ascending 按更新时间升序 */
    SortOrder?: string;
  }

  interface DescribeCodeRepositoriesResponse {
    /** 存储库总数目 */
    TotalCount?: number;
    /** 存储库列表 */
    CodeRepoSet?: CodeRepoSummary[] | null;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeCodeRepositoryRequest {
    /** 存储库名称 */
    CodeRepositoryName: string;
  }

  interface DescribeCodeRepositoryResponse {
    /** 创建时间 */
    CreationTime?: string;
    /** 更新时间 */
    LastModifiedTime?: string;
    /** 存储库名称 */
    CodeRepositoryName?: string;
    /** Git存储配置 */
    GitConfig?: GitConfig;
    /** 是否有Git凭证 */
    NoSecret?: boolean;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNotebookInstanceRequest {
    /** Notebook实例名称规则：“^\[a-zA-Z0-9\](-\*\[a-zA-Z0-9\])\*$” */
    NotebookInstanceName: string;
  }

  interface DescribeNotebookInstanceResponse {
    /** Notebook实例名称 */
    NotebookInstanceName?: string;
    /** Notebook算力资源类型 */
    InstanceType?: string | null;
    /** 角色的资源描述 */
    RoleArn?: string | null;
    /** 外网访问权限 */
    DirectInternetAccess?: string | null;
    /** Root用户权限 */
    RootAccess?: string | null;
    /** 子网ID */
    SubnetId?: string | null;
    /** 数据卷大小(GB) */
    VolumeSizeInGB?: number | null;
    /** 创建失败原因 */
    FailureReason?: string | null;
    /** Notebook实例创建时间 */
    CreationTime?: string | null;
    /** Notebook实例最近修改时间 */
    LastModifiedTime?: string | null;
    /** Notebook实例日志链接 */
    LogUrl?: string | null;
    /** Notebook实例状态Pending: 创建中Inservice: 运行中Stopping: 停止中Stopped: 已停止Failed: 失败 */
    NotebookInstanceStatus?: string | null;
    /** Notebook实例ID */
    InstanceId?: string | null;
    /** notebook生命周期脚本名称 */
    LifecycleScriptsName?: string | null;
    /** 默认存储库名称可以是已创建的存储库名称或者已https://开头的公共git库 */
    DefaultCodeRepository?: string | null;
    /** 其他存储库列表每个元素可以是已创建的存储库名称或者已https://开头的公共git库 */
    AdditionalCodeRepositories?: string[] | null;
    /** 是否开启CLS日志服务 */
    ClsAccess?: string | null;
    /** 是否预付费实例 */
    Prepay?: boolean | null;
    /** 实例运行截止时间 */
    Deadline?: string | null;
    /** 自动停止配置 */
    StoppingCondition?: StoppingCondition | null;
    /** Cls配置 */
    ClsConfig?: ClsConfig | null;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNotebookInstancesRequest {
    /** 偏移量 */
    Offset?: number;
    /** 限制数目 */
    Limit?: number;
    /** 排序规则。默认取DescendingDescending 按更新时间降序Ascending 按更新时间升序 */
    SortOrder?: string;
    /** 过滤条件。instance-name - String - 是否必填：否 -（过滤条件）按照名称过滤。search-by-name - String - 是否必填：否 -（过滤条件）按照名称检索，模糊匹配。lifecycle-name - String - 是否必填：否 -（过滤条件）按照生命周期脚本名称过滤。default-code-repo-name - String - 是否必填：否 -（过滤条件）按照默认存储库名称过滤。additional-code-repo-name - String - 是否必填：否 -（过滤条件）按照其他存储库名称过滤。billing-status - String - 是否必填：否 - （过滤条件）按照计费状态过滤，可取以下值 StorageOnly：仅存储计费的实例 Computing：计算和存储都计费的实例 */
    Filters?: Filter[];
    /** 【废弃字段】排序字段 */
    SortBy?: string;
  }

  interface DescribeNotebookInstancesResponse {
    /** Notebook实例列表 */
    NotebookInstanceSet?: NotebookInstanceSummary[];
    /** Notebook实例总数目 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNotebookLifecycleScriptRequest {
    /** 生命周期脚本名称 */
    NotebookLifecycleScriptsName: string;
  }

  interface DescribeNotebookLifecycleScriptResponse {
    /** 生命周期脚本名称 */
    NotebookLifecycleScriptsName?: string;
    /** 创建脚本 */
    CreateScript?: string | null;
    /** 启动脚本 */
    StartScript?: string | null;
    /** 创建时间 */
    CreationTime?: string;
    /** 最后修改时间 */
    LastModifiedTime?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNotebookLifecycleScriptsRequest {
    /** 偏移量，默认为0 */
    Offset?: number;
    /** 返回数量，默认为20 */
    Limit?: number;
    /** 过滤条件。instance-name - String - 是否必填：否 -（过滤条件）按照名称过滤。search-by-name - String - 是否必填：否 -（过滤条件）按照名称检索，模糊匹配。 */
    Filters?: Filter[];
    /** 排序规则。默认取DescendingDescending 按更新时间降序Ascending 按更新时间升序 */
    SortOrder?: string;
  }

  interface DescribeNotebookLifecycleScriptsResponse {
    /** Notebook生命周期脚本列表 */
    NotebookLifecycleScriptsSet?: NotebookLifecycleScriptsSummary[];
    /** Notebook生命周期脚本总数量 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNotebookSummaryRequest {
  }

  interface DescribeNotebookSummaryResponse {
    /** 实例总数 */
    AllInstanceCnt?: number;
    /** 计费实例总数 */
    BillingInstanceCnt?: number;
    /** 仅存储计费的实例总数 */
    StorageOnlyBillingInstanceCnt?: number;
    /** 计算和存储都计费的实例总数 */
    ComputingBillingInstanceCnt?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTrainingJobRequest {
    /** 训练任务名称 */
    TrainingJobName: string;
  }

  interface DescribeTrainingJobResponse {
    /** 算法镜像配置 */
    AlgorithmSpecification?: AlgorithmSpecification;
    /** 任务名称 */
    TrainingJobName?: string;
    /** 算法超级参数 */
    HyperParameters?: string | null;
    /** 输入数据配置 */
    InputDataConfig?: InputDataConfig[];
    /** 输出数据配置 */
    OutputDataConfig?: OutputDataConfig;
    /** 中止条件 */
    StoppingCondition?: StoppingCondition | null;
    /** 计算实例配置 */
    ResourceConfig?: ResourceConfig;
    /** 私有网络配置 */
    VpcConfig?: VpcConfig | null;
    /** 失败原因 */
    FailureReason?: string | null;
    /** 最近修改时间 */
    LastModifiedTime?: string;
    /** 任务开始时间 */
    TrainingStartTime?: string | null;
    /** 任务完成时间 */
    TrainingEndTime?: string | null;
    /** 模型输出配置 */
    ModelArtifacts?: ModelArtifacts | null;
    /** 详细状态，取值范围Starting：启动中Downloading: 准备训练数据Training: 正在训练Uploading: 上传训练结果Completed：已完成Failed: 失败MaxRuntimeExceeded: 任务超过最大运行时间Stopping: 停止中Stopped：已停止 */
    SecondaryStatus?: string;
    /** 详细状态事件记录 */
    SecondaryStatusTransitions?: SecondaryStatusTransition[] | null;
    /** 角色名称 */
    RoleName?: string | null;
    /** 训练任务状态，取值范围InProgress：运行中Completed: 已完成Failed: 失败Stopping: 停止中Stopped：已停止 */
    TrainingJobStatus?: string;
    /** 训练任务日志链接 */
    LogUrl?: string | null;
    /** 训练任务实例ID */
    InstanceId?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTrainingJobsRequest {
    /** 偏移量 */
    Offset?: number;
    /** 限制数目 */
    Limit?: number;
    /** 创建时间晚于 */
    CreationTimeAfter?: string;
    /** 创建时间早于 */
    CreationTimeBefore?: string;
    /** 根据名称过滤 */
    NameContains?: string;
    /** 根据状态过滤 */
    StatusEquals?: string;
    /** 过滤条件。instance-name - String - 是否必填：否 -（过滤条件）按照名称过滤。search-by-name - String - 是否必填：否 -（过滤条件）按照名称检索，模糊匹配。 */
    Filters?: Filter[];
  }

  interface DescribeTrainingJobsResponse {
    /** 训练任务列表 */
    TrainingJobSet?: TrainingJobSummary[];
    /** 训练任务总数目 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface StartNotebookInstanceRequest {
    /** Notebook实例名称 */
    NotebookInstanceName: string;
    /** 自动停止，可取值Enabled/Disabled取值为Disabled的时候StoppingCondition将被忽略取值为Enabled的时候读取StoppingCondition作为自动停止的配置 */
    AutoStopping?: string;
    /** 自动停止配置，只在AutoStopping为Enabled的时候生效 */
    StoppingCondition?: StoppingCondition;
  }

  interface StartNotebookInstanceResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface StopNotebookInstanceRequest {
    /** Notebook实例名称 */
    NotebookInstanceName: string;
  }

  interface StopNotebookInstanceResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface StopTrainingJobRequest {
    /** 训练任务名称 */
    TrainingJobName: string;
  }

  interface StopTrainingJobResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface UpdateCodeRepositoryRequest {
    /** 查询存储库名称 */
    CodeRepositoryName: string;
    /** Git凭证 */
    GitSecret?: GitSecret;
  }

  interface UpdateCodeRepositoryResponse {
    /** 存储库名称 */
    CodeRepositoryName?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface UpdateNotebookInstanceRequest {
    /** Notebook实例名称规则：“^\[a-zA-Z0-9\](-\*\[a-zA-Z0-9\])\*$” */
    NotebookInstanceName: string;
    /** 角色的资源描述 */
    RoleArn?: string;
    /** Root访问权限 */
    RootAccess?: string;
    /** 数据卷大小(GB) */
    VolumeSizeInGB?: number;
    /** 算力资源类型 */
    InstanceType?: string;
    /** notebook生命周期脚本名称 */
    LifecycleScriptsName?: string;
    /** 是否解绑生命周期脚本，默认 false。该值为true时，LifecycleScriptsName将被忽略 */
    DisassociateLifecycleScript?: boolean;
    /** 默认存储库名称可以是已创建的存储库名称或者已https://开头的公共git库 */
    DefaultCodeRepository?: string;
    /** 其他存储库列表每个元素可以是已创建的存储库名称或者已https://开头的公共git库 */
    AdditionalCodeRepositories?: string[];
    /** 是否取消关联默认存储库，默认false该值为true时，DefaultCodeRepository将被忽略 */
    DisassociateDefaultCodeRepository?: boolean;
    /** 是否取消关联其他存储库，默认false该值为true时，AdditionalCodeRepositories将被忽略 */
    DisassociateAdditionalCodeRepositories?: boolean;
    /** 已弃用，请使用ClsConfig配置。是否开启CLS日志服务，可取值Enabled/Disabled */
    ClsAccess?: string;
    /** 自动停止，可取值Enabled/Disabled取值为Disabled的时候StoppingCondition将被忽略取值为Enabled的时候读取StoppingCondition作为自动停止的配置 */
    AutoStopping?: string;
    /** 自动停止配置，只在AutoStopping为Enabled的时候生效 */
    StoppingCondition?: StoppingCondition;
    /** 接入日志的配置，默认使用免费日志服务。 */
    ClsConfig?: ClsConfig;
  }

  interface UpdateNotebookInstanceResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }
}

/** {@link Tione TI-ONE 训练平台} */
declare interface Tione {
  (): Versions;
  /** 与大模型聊天 {@link ChatCompletionRequest} {@link ChatCompletionResponse} */
  ChatCompletion(data: ChatCompletionRequest, config?: AxiosRequestConfig): AxiosPromise<ChatCompletionResponse>;
  /** 创建聚合指标配置 {@link CreateAggregatedMetricConfigRequest} {@link CreateAggregatedMetricConfigResponse} */
  CreateAggregatedMetricConfig(data?: CreateAggregatedMetricConfigRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAggregatedMetricConfigResponse>;
  /** 创建基线标准 {@link CreateBaselineRequest} {@link CreateBaselineResponse} */
  CreateBaseline(data?: CreateBaselineRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBaselineResponse>;
  /** 创建纳管预检查任务 {@link CreateBillingInstanceSemiCheckTaskRequest} {@link CreateBillingInstanceSemiCheckTaskResponse} */
  CreateBillingInstanceSemiCheckTask(data: CreateBillingInstanceSemiCheckTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBillingInstanceSemiCheckTaskResponse>;
  /** 创建按量计费资源组纳管节点 {@link CreateBillingPostpaidSWInstancesRequest} {@link CreateBillingPostpaidSWInstancesResponse} */
  CreateBillingPostpaidSWInstances(data: CreateBillingPostpaidSWInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBillingPostpaidSWInstancesResponse>;
  /** 创建资源组 {@link CreateBillingResourceGroupRequest} {@link CreateBillingResourceGroupResponse} */
  CreateBillingResourceGroup(data: CreateBillingResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBillingResourceGroupResponse>;
  /** 确认是否能够添加资源组节点 {@link CreateBillingResourceInstanceRequest} {@link CreateBillingResourceInstanceResponse} */
  CreateBillingResourceInstance(data: CreateBillingResourceInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBillingResourceInstanceResponse>;
  /** 创建资源组节点健康检测任务 {@link CreateBillingResourceInstanceHealthCheckTaskRequest} {@link CreateBillingResourceInstanceHealthCheckTaskResponse} */
  CreateBillingResourceInstanceHealthCheckTask(data?: CreateBillingResourceInstanceHealthCheckTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBillingResourceInstanceHealthCheckTaskResponse>;
  /** 创建数据源 {@link CreateDataSourceRequest} {@link CreateDataSourceResponse} */
  CreateDataSource(data?: CreateDataSourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataSourceResponse>;
  /** 创建数据集 {@link CreateDatasetRequest} {@link CreateDatasetResponse} */
  CreateDataset(data: CreateDatasetRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatasetResponse>;
  /** 创建评测任务配置 {@link CreateEvaluationCustomSpecRequest} {@link CreateEvaluationCustomSpecResponse} */
  CreateEvaluationCustomSpec(data?: CreateEvaluationCustomSpecRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationCustomSpecResponse>;
  /** 创建评测的数据集指标配置 {@link CreateEvaluationDatasetMetricsRequest} {@link CreateEvaluationDatasetMetricsResponse} */
  CreateEvaluationDatasetMetrics(data?: CreateEvaluationDatasetMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationDatasetMetricsResponse>;
  /** 创建评测打分模板 {@link CreateEvaluationJudgeTemplateRequest} {@link CreateEvaluationJudgeTemplateResponse} */
  CreateEvaluationJudgeTemplate(data?: CreateEvaluationJudgeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationJudgeTemplateResponse>;
  /** 创建待评测模型服务配置 {@link CreateEvaluationModelInfoRequest} {@link CreateEvaluationModelInfoResponse} */
  CreateEvaluationModelInfo(data?: CreateEvaluationModelInfoRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationModelInfoResponse>;
  /** 创建评测项 {@link CreateEvaluationSetRequest} {@link CreateEvaluationSetResponse} */
  CreateEvaluationSet(data?: CreateEvaluationSetRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationSetResponse>;
  /** 创建评测模板 {@link CreateEvaluationTemplateRequest} {@link CreateEvaluationTemplateResponse} */
  CreateEvaluationTemplate(data?: CreateEvaluationTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEvaluationTemplateResponse>;
  /** 创建日志下载任务 {@link CreateExportRequest} {@link CreateExportResponse} */
  CreateExport(data: CreateExportRequest, config?: AxiosRequestConfig): AxiosPromise<CreateExportResponse>;
  /** 创建模型服务 {@link CreateModelServiceRequest} {@link CreateModelServiceResponse} */
  CreateModelService(data?: CreateModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelServiceResponse>;
  /** 在线服务创建 AuthToken {@link CreateModelServiceAuthTokenRequest} {@link CreateModelServiceAuthTokenResponse} */
  CreateModelServiceAuthToken(data: CreateModelServiceAuthTokenRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelServiceAuthTokenResponse>;
  /** 创建挂载限制 {@link CreateMountLimitRequest} {@link CreateMountLimitResponse} */
  CreateMountLimit(data: CreateMountLimitRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMountLimitResponse>;
  /** 创建Notebook {@link CreateNotebookRequest} {@link CreateNotebookResponse} */
  CreateNotebook(data: CreateNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNotebookResponse>;
  /** 保存镜像 {@link CreateNotebookImageRequest} {@link CreateNotebookImageResponse} */
  CreateNotebookImage(data: CreateNotebookImageRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNotebookImageResponse>;
  /** 创建客观评测 {@link CreateObjectiveEvaluationRequest} {@link CreateObjectiveEvaluationResponse} */
  CreateObjectiveEvaluation(data?: CreateObjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateObjectiveEvaluationResponse>;
  /** 创建客观评测草稿 {@link CreateObjectiveEvaluationDraftRequest} {@link CreateObjectiveEvaluationDraftResponse} */
  CreateObjectiveEvaluationDraft(data?: CreateObjectiveEvaluationDraftRequest, config?: AxiosRequestConfig): AxiosPromise<CreateObjectiveEvaluationDraftResponse>;
  /** 创建性能评测 {@link CreatePerformanceEvaluationRequest} {@link CreatePerformanceEvaluationResponse} */
  CreatePerformanceEvaluation(data?: CreatePerformanceEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePerformanceEvaluationResponse>;
  /** 生成Notebook访问链接 {@link CreatePresignedNotebookUrlRequest} {@link CreatePresignedNotebookUrlResponse} */
  CreatePresignedNotebookUrl(data: CreatePresignedNotebookUrlRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePresignedNotebookUrlResponse>;
  /** 创建权限角色 {@link CreateRoleRequest} {@link CreateRoleResponse} */
  CreateRole(data?: CreateRoleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRoleResponse>;
  /** 创建主观评测 {@link CreateSubjectiveEvaluationRequest} {@link CreateSubjectiveEvaluationResponse} */
  CreateSubjectiveEvaluation(data?: CreateSubjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSubjectiveEvaluationResponse>;
  /** 导入模型 {@link CreateTrainingModelRequest} {@link CreateTrainingModelResponse} */
  CreateTrainingModel(data: CreateTrainingModelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTrainingModelResponse>;
  /** 创建模型训练任务 {@link CreateTrainingTaskRequest} {@link CreateTrainingTaskResponse} */
  CreateTrainingTask(data: CreateTrainingTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTrainingTaskResponse>;
  /** 删除聚合指标配置 {@link DeleteAggregatedMetricConfigRequest} {@link DeleteAggregatedMetricConfigResponse} */
  DeleteAggregatedMetricConfig(data?: DeleteAggregatedMetricConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAggregatedMetricConfigResponse>;
  /** 删除基线标准 {@link DeleteBaselineRequest} {@link DeleteBaselineResponse} */
  DeleteBaseline(data?: DeleteBaselineRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBaselineResponse>;
  /** 删除资源组 {@link DeleteBillingResourceGroupRequest} {@link DeleteBillingResourceGroupResponse} */
  DeleteBillingResourceGroup(data: DeleteBillingResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBillingResourceGroupResponse>;
  /** 删除数据源 {@link DeleteDataSourceRequest} {@link DeleteDataSourceResponse} */
  DeleteDataSource(data?: DeleteDataSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataSourceResponse>;
  /** 删除数据集 {@link DeleteDatasetRequest} {@link DeleteDatasetResponse} */
  DeleteDataset(data: DeleteDatasetRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDatasetResponse>;
  /** 删除评测任务配置 {@link DeleteEvaluationCustomSpecRequest} {@link DeleteEvaluationCustomSpecResponse} */
  DeleteEvaluationCustomSpec(data?: DeleteEvaluationCustomSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEvaluationCustomSpecResponse>;
  /** 删除评测打分模板 {@link DeleteEvaluationJudgeTemplateRequest} {@link DeleteEvaluationJudgeTemplateResponse} */
  DeleteEvaluationJudgeTemplate(data?: DeleteEvaluationJudgeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEvaluationJudgeTemplateResponse>;
  /** 删除待评测模型服务配置 {@link DeleteEvaluationModelInfoRequest} {@link DeleteEvaluationModelInfoResponse} */
  DeleteEvaluationModelInfo(data?: DeleteEvaluationModelInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEvaluationModelInfoResponse>;
  /** 删除评测项 {@link DeleteEvaluationSetRequest} {@link DeleteEvaluationSetResponse} */
  DeleteEvaluationSet(data?: DeleteEvaluationSetRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEvaluationSetResponse>;
  /** 删除评测模板 {@link DeleteEvaluationTemplateRequest} {@link DeleteEvaluationTemplateResponse} */
  DeleteEvaluationTemplate(data?: DeleteEvaluationTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEvaluationTemplateResponse>;
  /** 删除日志下载任务 {@link DeleteExportRequest} {@link DeleteExportResponse} */
  DeleteExport(data: DeleteExportRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteExportResponse>;
  /** 删除模型服务 {@link DeleteModelServiceRequest} {@link DeleteModelServiceResponse} */
  DeleteModelService(data: DeleteModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelServiceResponse>;
  /** 在线服务删除 AuthToken {@link DeleteModelServiceAuthTokenRequest} {@link DeleteModelServiceAuthTokenResponse} */
  DeleteModelServiceAuthToken(data: DeleteModelServiceAuthTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelServiceAuthTokenResponse>;
  /** 删除模型服务组 {@link DeleteModelServiceGroupRequest} {@link DeleteModelServiceGroupResponse} */
  DeleteModelServiceGroup(data: DeleteModelServiceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelServiceGroupResponse>;
  /** 删除挂载限制 {@link DeleteMountLimitRequest} {@link DeleteMountLimitResponse} */
  DeleteMountLimit(data?: DeleteMountLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMountLimitResponse>;
  /** 删除Notebook {@link DeleteNotebookRequest} {@link DeleteNotebookResponse} */
  DeleteNotebook(data: DeleteNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNotebookResponse>;
  /** 删除客观评测接口 {@link DeleteObjectiveEvaluationRequest} {@link DeleteObjectiveEvaluationResponse} */
  DeleteObjectiveEvaluation(data?: DeleteObjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteObjectiveEvaluationResponse>;
  /** 删除性能评测接口 {@link DeletePerformanceEvaluationRequest} {@link DeletePerformanceEvaluationResponse} */
  DeletePerformanceEvaluation(data?: DeletePerformanceEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePerformanceEvaluationResponse>;
  /** 删除权限角色 {@link DeleteRoleRequest} {@link DeleteRoleResponse} */
  DeleteRole(data?: DeleteRoleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRoleResponse>;
  /** 删除主观评测接口 {@link DeleteSubjectiveEvaluationRequest} {@link DeleteSubjectiveEvaluationResponse} */
  DeleteSubjectiveEvaluation(data?: DeleteSubjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSubjectiveEvaluationResponse>;
  /** 删除模型 {@link DeleteTrainingModelRequest} {@link DeleteTrainingModelResponse} */
  DeleteTrainingModel(data: DeleteTrainingModelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTrainingModelResponse>;
  /** 删除模型版本 {@link DeleteTrainingModelVersionRequest} {@link DeleteTrainingModelVersionResponse} */
  DeleteTrainingModelVersion(data: DeleteTrainingModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTrainingModelVersionResponse>;
  /** 删除训练任务 {@link DeleteTrainingTaskRequest} {@link DeleteTrainingTaskResponse} */
  DeleteTrainingTask(data: DeleteTrainingTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTrainingTaskResponse>;
  /** 删除已上传的聚合指标配置文件 {@link DeleteUploadedAggregatedMetricsFileRequest} {@link DeleteUploadedAggregatedMetricsFileResponse} */
  DeleteUploadedAggregatedMetricsFile(data?: DeleteUploadedAggregatedMetricsFileRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUploadedAggregatedMetricsFileResponse>;
  /** 删除已上传的指标配置文件 {@link DeleteUploadedDatasetMetricsFileRequest} {@link DeleteUploadedDatasetMetricsFileResponse} */
  DeleteUploadedDatasetMetricsFile(data?: DeleteUploadedDatasetMetricsFileRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUploadedDatasetMetricsFileResponse>;
  /** 列取权限角色的访问规则列表 {@link DescribeAccessRulesRequest} {@link DescribeAccessRulesResponse} */
  DescribeAccessRules(data?: DescribeAccessRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessRulesResponse>;
  /** 获取聚合指标配置 {@link DescribeAggregatedMetricConfigsRequest} {@link DescribeAggregatedMetricConfigsResponse} */
  DescribeAggregatedMetricConfigs(data?: DescribeAggregatedMetricConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAggregatedMetricConfigsResponse>;
  /** 获取聚合指标配置文件上传密钥 {@link DescribeAggregatedMetricsFilesCredentialRequest} {@link DescribeAggregatedMetricsFilesCredentialResponse} */
  DescribeAggregatedMetricsFilesCredential(data?: DescribeAggregatedMetricsFilesCredentialRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAggregatedMetricsFilesCredentialResponse>;
  /** 下载聚合指标对比结果文件 {@link DescribeAggregatedMetricsOutputFileRequest} {@link DescribeAggregatedMetricsOutputFileResponse} */
  DescribeAggregatedMetricsOutputFile(data?: DescribeAggregatedMetricsOutputFileRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAggregatedMetricsOutputFileResponse>;
  /** 查询标注任务列表 {@link DescribeAnnotatedTaskListRequest} {@link DescribeAnnotatedTaskListResponse} */
  DescribeAnnotatedTaskList(data: DescribeAnnotatedTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAnnotatedTaskListResponse>;
  /** 获取可纳管实例 {@link DescribeAvailableSWInstancesRequest} {@link DescribeAvailableSWInstancesResponse} */
  DescribeAvailableSWInstances(data?: DescribeAvailableSWInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAvailableSWInstancesResponse>;
  /** 查询基线对比数据 {@link DescribeBaselineComparisonDataRequest} {@link DescribeBaselineComparisonDataResponse} */
  DescribeBaselineComparisonData(data?: DescribeBaselineComparisonDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBaselineComparisonDataResponse>;
  /** 查询基线对比概览 {@link DescribeBaselineComparisonOverviewRequest} {@link DescribeBaselineComparisonOverviewResponse} */
  DescribeBaselineComparisonOverview(data?: DescribeBaselineComparisonOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBaselineComparisonOverviewResponse>;
  /** 获取基线标准列表 {@link DescribeBaselineListRequest} {@link DescribeBaselineListResponse} */
  DescribeBaselineList(data?: DescribeBaselineListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBaselineListResponse>;
  /** 获取有权限的资源组 {@link DescribeBillingPermissionResourceGroupsRequest} {@link DescribeBillingPermissionResourceGroupsResponse} */
  DescribeBillingPermissionResourceGroups(data?: DescribeBillingPermissionResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingPermissionResourceGroupsResponse>;
  /** 查询资源组节点列表 {@link DescribeBillingResourceGroupRequest} {@link DescribeBillingResourceGroupResponse} */
  DescribeBillingResourceGroup(data: DescribeBillingResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceGroupResponse>;
  /** 查询资源组绑定的工作空间列表 {@link DescribeBillingResourceGroupAttachedWorkspacesRequest} {@link DescribeBillingResourceGroupAttachedWorkspacesResponse} */
  DescribeBillingResourceGroupAttachedWorkspaces(data: DescribeBillingResourceGroupAttachedWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceGroupAttachedWorkspacesResponse>;
  /** 查询资源组运行中的任务 {@link DescribeBillingResourceGroupRunningJobsRequest} {@link DescribeBillingResourceGroupRunningJobsResponse} */
  DescribeBillingResourceGroupRunningJobs(data: DescribeBillingResourceGroupRunningJobsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceGroupRunningJobsResponse>;
  /** 查询资源组列表 {@link DescribeBillingResourceGroupsRequest} {@link DescribeBillingResourceGroupsResponse} */
  DescribeBillingResourceGroups(data?: DescribeBillingResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceGroupsResponse>;
  /** 查询资源组节点运行中的任务 {@link DescribeBillingResourceInstanceRunningJobsRequest} {@link DescribeBillingResourceInstanceRunningJobsResponse} */
  DescribeBillingResourceInstanceRunningJobs(data: DescribeBillingResourceInstanceRunningJobsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceInstanceRunningJobsResponse>;
  /** 查询资源组节点状态统计 {@link DescribeBillingResourceInstanceStatusStatisticRequest} {@link DescribeBillingResourceInstanceStatusStatisticResponse} */
  DescribeBillingResourceInstanceStatusStatistic(data: DescribeBillingResourceInstanceStatusStatisticRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingResourceInstanceStatusStatisticResponse>;
  /** 查询计费项列表 {@link DescribeBillingSpecsRequest} {@link DescribeBillingSpecsResponse} */
  DescribeBillingSpecs(data: DescribeBillingSpecsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingSpecsResponse>;
  /** 查询计费项价格 {@link DescribeBillingSpecsPriceRequest} {@link DescribeBillingSpecsPriceResponse} */
  DescribeBillingSpecsPrice(data: DescribeBillingSpecsPriceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingSpecsPriceResponse>;
  /** 获取内置镜像列表 {@link DescribeBuildInImagesRequest} {@link DescribeBuildInImagesResponse} */
  DescribeBuildInImages(data?: DescribeBuildInImagesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBuildInImagesResponse>;
  /** 检查纳管可选节点的配置是否符合纳管要求 {@link DescribeCVMSemiPrecheckRequest} {@link DescribeCVMSemiPrecheckResponse} */
  DescribeCVMSemiPrecheck(data: DescribeCVMSemiPrecheckRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCVMSemiPrecheckResponse>;
  /** 对比大模型评测 {@link DescribeComparisonResultsRequest} {@link DescribeComparisonResultsResponse} */
  DescribeComparisonResults(data?: DescribeComparisonResultsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeComparisonResultsResponse>;
  /** 下载评测对比结果 {@link DescribeComparisonsOutputsRequest} {@link DescribeComparisonsOutputsResponse} */
  DescribeComparisonsOutputs(data?: DescribeComparisonsOutputsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeComparisonsOutputsResponse>;
  /** 获取跨账号日志数量直方图 {@link DescribeCrossAccountLogHistogramRequest} {@link DescribeCrossAccountLogHistogramResponse} */
  DescribeCrossAccountLogHistogram(data?: DescribeCrossAccountLogHistogramRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCrossAccountLogHistogramResponse>;
  /** 跨账号检索分析日志 {@link DescribeCrossAccountLogsRequest} {@link DescribeCrossAccountLogsResponse} */
  DescribeCrossAccountLogs(data?: DescribeCrossAccountLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCrossAccountLogsResponse>;
  /** 获取跨账号日志集列表 {@link DescribeCrossAccountLogsetsRequest} {@link DescribeCrossAccountLogsetsResponse} */
  DescribeCrossAccountLogsets(data?: DescribeCrossAccountLogsetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCrossAccountLogsetsResponse>;
  /** 获取跨账号日志主题列表 {@link DescribeCrossAccountTopicsRequest} {@link DescribeCrossAccountTopicsResponse} */
  DescribeCrossAccountTopics(data?: DescribeCrossAccountTopicsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCrossAccountTopicsResponse>;
  /** 获取数据源详情 {@link DescribeDataSourceRequest} {@link DescribeDataSourceResponse} */
  DescribeDataSource(data?: DescribeDataSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataSourceResponse>;
  /** 获取数据源列表 {@link DescribeDataSourcesRequest} {@link DescribeDataSourcesResponse} */
  DescribeDataSources(data?: DescribeDataSourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataSourcesResponse>;
  /** 获取上传指标配置COS临时目录凭证 {@link DescribeDatasetMetricsFilesCredentialRequest} {@link DescribeDatasetMetricsFilesCredentialResponse} */
  DescribeDatasetMetricsFilesCredential(data?: DescribeDatasetMetricsFilesCredentialRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatasetMetricsFilesCredentialResponse>;
  /** 查询数据集列表 {@link DescribeDatasetsRequest} {@link DescribeDatasetsResponse} */
  DescribeDatasets(data?: DescribeDatasetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatasetsResponse>;
  /** 获取内置评测集 {@link DescribeEvaluationBuiltInDatasetsRequest} {@link DescribeEvaluationBuiltInDatasetsResponse} */
  DescribeEvaluationBuiltInDatasets(data?: DescribeEvaluationBuiltInDatasetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationBuiltInDatasetsResponse>;
  /** 查询任务报告对比的上下文 {@link DescribeEvaluationComparisonContextRequest} {@link DescribeEvaluationComparisonContextResponse} */
  DescribeEvaluationComparisonContext(data?: DescribeEvaluationComparisonContextRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationComparisonContextResponse>;
  /** 查询任务报告对比的模型列表 {@link DescribeEvaluationComparisonModelListRequest} {@link DescribeEvaluationComparisonModelListResponse} */
  DescribeEvaluationComparisonModelList(data?: DescribeEvaluationComparisonModelListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationComparisonModelListResponse>;
  /** 查询任务报告对比结果 {@link DescribeEvaluationComparisonResultsRequest} {@link DescribeEvaluationComparisonResultsResponse} */
  DescribeEvaluationComparisonResults(data?: DescribeEvaluationComparisonResultsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationComparisonResultsResponse>;
  /** 获取评测任务配置 {@link DescribeEvaluationCustomSpecListRequest} {@link DescribeEvaluationCustomSpecListResponse} */
  DescribeEvaluationCustomSpecList(data?: DescribeEvaluationCustomSpecListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationCustomSpecListResponse>;
  /** 获取指标配置详情 {@link DescribeEvaluationDatasetMetricsRequest} {@link DescribeEvaluationDatasetMetricsResponse} */
  DescribeEvaluationDatasetMetrics(data?: DescribeEvaluationDatasetMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationDatasetMetricsResponse>;
  /** 获取指标调试待评测服务推理异步结果 {@link DescribeEvaluationJudgeAdjustmentAsyncResponseRequest} {@link DescribeEvaluationJudgeAdjustmentAsyncResponseResponse} */
  DescribeEvaluationJudgeAdjustmentAsyncResponse(data?: DescribeEvaluationJudgeAdjustmentAsyncResponseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeAdjustmentAsyncResponseResponse>;
  /** 获取指标调试的异步打分结果 {@link DescribeEvaluationJudgeAdjustmentAsyncScoreRequest} {@link DescribeEvaluationJudgeAdjustmentAsyncScoreResponse} */
  DescribeEvaluationJudgeAdjustmentAsyncScore(data?: DescribeEvaluationJudgeAdjustmentAsyncScoreRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeAdjustmentAsyncScoreResponse>;
  /** 获取指标调试待评测服务推理异步请求 {@link DescribeEvaluationJudgeAdjustmentResponseRequest} {@link DescribeEvaluationJudgeAdjustmentResponseResponse} */
  DescribeEvaluationJudgeAdjustmentResponse(data?: DescribeEvaluationJudgeAdjustmentResponseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeAdjustmentResponseResponse>;
  /** 获取指标调试异步打分请求 {@link DescribeEvaluationJudgeAdjustmentScoreRequest} {@link DescribeEvaluationJudgeAdjustmentScoreResponse} */
  DescribeEvaluationJudgeAdjustmentScore(data?: DescribeEvaluationJudgeAdjustmentScoreRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeAdjustmentScoreResponse>;
  /** 获取评测打分模板内容 {@link DescribeEvaluationJudgeTemplateContentRequest} {@link DescribeEvaluationJudgeTemplateContentResponse} */
  DescribeEvaluationJudgeTemplateContent(data?: DescribeEvaluationJudgeTemplateContentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeTemplateContentResponse>;
  /** 获取评测打分模板名称列表 {@link DescribeEvaluationJudgeTemplateListRequest} {@link DescribeEvaluationJudgeTemplateListResponse} */
  DescribeEvaluationJudgeTemplateList(data?: DescribeEvaluationJudgeTemplateListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationJudgeTemplateListResponse>;
  /** 查询待评测模型服务配置 {@link DescribeEvaluationModelInfoListRequest} {@link DescribeEvaluationModelInfoListResponse} */
  DescribeEvaluationModelInfoList(data?: DescribeEvaluationModelInfoListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationModelInfoListResponse>;
  /** 查询评测相关路径的名称 {@link DescribeEvaluationPathNameRequest} {@link DescribeEvaluationPathNameResponse} */
  DescribeEvaluationPathName(data?: DescribeEvaluationPathNameRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationPathNameResponse>;
  /** 获取评测项列表 {@link DescribeEvaluationSetListRequest} {@link DescribeEvaluationSetListResponse} */
  DescribeEvaluationSetList(data?: DescribeEvaluationSetListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationSetListResponse>;
  /** 获取评测结果 {@link DescribeEvaluationSummariesRequest} {@link DescribeEvaluationSummariesResponse} */
  DescribeEvaluationSummaries(data?: DescribeEvaluationSummariesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationSummariesResponse>;
  /** 获取评测模板列表 {@link DescribeEvaluationTemplateListRequest} {@link DescribeEvaluationTemplateListResponse} */
  DescribeEvaluationTemplateList(data?: DescribeEvaluationTemplateListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationTemplateListResponse>;
  /** 获取评测任务对应的所有评测指标 {@link DescribeEvaluationsMetricsRequest} {@link DescribeEvaluationsMetricsResponse} */
  DescribeEvaluationsMetrics(data?: DescribeEvaluationsMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEvaluationsMetricsResponse>;
  /** 获取事件 {@link DescribeEventsRequest} {@link DescribeEventsResponse} */
  DescribeEvents(data: DescribeEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEventsResponse>;
  /** 查询日志下载任务详情 {@link DescribeExportRequest} {@link DescribeExportResponse} */
  DescribeExport(data: DescribeExportRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExportResponse>;
  /** @deprecated 查询推理镜像模板 {@link DescribeInferTemplatesRequest} {@link DescribeInferTemplatesResponse} */
  DescribeInferTemplates(data?: DescribeInferTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferTemplatesResponse>;
  /** 获取打分模板输入提示 {@link DescribeJudgeTemplateHintsRequest} {@link DescribeJudgeTemplateHintsResponse} */
  DescribeJudgeTemplateHints(data?: DescribeJudgeTemplateHintsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJudgeTemplateHintsResponse>;
  /** 获取评测后单条评测数据集内容 {@link DescribeJudgedDatumRequest} {@link DescribeJudgedDatumResponse} */
  DescribeJudgedDatum(data?: DescribeJudgedDatumRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJudgedDatumResponse>;
  /** 获取评测后单条评测结果详情 {@link DescribeJudgedDatumScoringDetailRequest} {@link DescribeJudgedDatumScoringDetailResponse} */
  DescribeJudgedDatumScoringDetail(data?: DescribeJudgedDatumScoringDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJudgedDatumScoringDetailResponse>;
  /** 评测前模型服务API连通性检测 {@link DescribeLLMAPIConnectivityRequest} {@link DescribeLLMAPIConnectivityResponse} */
  DescribeLLMAPIConnectivity(data?: DescribeLLMAPIConnectivityRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLLMAPIConnectivityResponse>;
  /** 获取最近的对比评测任务记录 {@link DescribeLatestComparisonEvaluationsRequest} {@link DescribeLatestComparisonEvaluationsResponse} */
  DescribeLatestComparisonEvaluations(data?: DescribeLatestComparisonEvaluationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLatestComparisonEvaluationsResponse>;
  /** 获取日志 {@link DescribeLogsRequest} {@link DescribeLogsResponse} */
  DescribeLogs(data: DescribeLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogsResponse>;
  /** 查询模型优化任务详情 {@link DescribeModelAccelerateTaskRequest} {@link DescribeModelAccelerateTaskResponse} */
  DescribeModelAccelerateTask(data: DescribeModelAccelerateTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelAccelerateTaskResponse>;
  /** 查询优化模型版本列表 {@link DescribeModelAccelerateVersionsRequest} {@link DescribeModelAccelerateVersionsResponse} */
  DescribeModelAccelerateVersions(data?: DescribeModelAccelerateVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelAccelerateVersionsResponse>;
  /** 查询单个服务 {@link DescribeModelServiceRequest} {@link DescribeModelServiceResponse} */
  DescribeModelService(data: DescribeModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelServiceResponse>;
  /** 展示服务的调用信息 {@link DescribeModelServiceCallInfoRequest} {@link DescribeModelServiceCallInfoResponse} */
  DescribeModelServiceCallInfo(data: DescribeModelServiceCallInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelServiceCallInfoResponse>;
  /** 查询单个服务组 {@link DescribeModelServiceGroupRequest} {@link DescribeModelServiceGroupResponse} */
  DescribeModelServiceGroup(data: DescribeModelServiceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelServiceGroupResponse>;
  /** 列举在线推理服务组 {@link DescribeModelServiceGroupsRequest} {@link DescribeModelServiceGroupsResponse} */
  DescribeModelServiceGroups(data?: DescribeModelServiceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelServiceGroupsResponse>;
  /** 查询模型服务能否开启热更新 {@link DescribeModelServiceHotUpdatedRequest} {@link DescribeModelServiceHotUpdatedResponse} */
  DescribeModelServiceHotUpdated(data: DescribeModelServiceHotUpdatedRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelServiceHotUpdatedResponse>;
  /** 非数据源挂载时校验实例是否可以挂载 {@link DescribeMountInstanceRequest} {@link DescribeMountInstanceResponse} */
  DescribeMountInstance(data: DescribeMountInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMountInstanceResponse>;
  /** 非数据源挂载时获取实例列表 {@link DescribeMountInstancesRequest} {@link DescribeMountInstancesResponse} */
  DescribeMountInstances(data: DescribeMountInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMountInstancesResponse>;
  /** 获取挂载限制列表 {@link DescribeMountLimitsRequest} {@link DescribeMountLimitsResponse} */
  DescribeMountLimits(data?: DescribeMountLimitsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMountLimitsResponse>;
  /** Notebook详情 {@link DescribeNotebookRequest} {@link DescribeNotebookResponse} */
  DescribeNotebook(data: DescribeNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookResponse>;
  /** Notebook列表 {@link DescribeNotebooksRequest} {@link DescribeNotebooksResponse} */
  DescribeNotebooks(data?: DescribeNotebooksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebooksResponse>;
  /** 获取客观评测详情接口 {@link DescribeObjectiveEvaluationRequest} {@link DescribeObjectiveEvaluationResponse} */
  DescribeObjectiveEvaluation(data?: DescribeObjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationResponse>;
  /** 获取客观评测草稿 {@link DescribeObjectiveEvaluationDraftRequest} {@link DescribeObjectiveEvaluationDraftResponse} */
  DescribeObjectiveEvaluationDraft(data: DescribeObjectiveEvaluationDraftRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationDraftResponse>;
  /** 获取评测后整体指标 {@link DescribeObjectiveEvaluationMetricsRequest} {@link DescribeObjectiveEvaluationMetricsResponse} */
  DescribeObjectiveEvaluationMetrics(data?: DescribeObjectiveEvaluationMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationMetricsResponse>;
  /** 获取客观评测模型推理输出 {@link DescribeObjectiveEvaluationOutputsRequest} {@link DescribeObjectiveEvaluationOutputsResponse} */
  DescribeObjectiveEvaluationOutputs(data?: DescribeObjectiveEvaluationOutputsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationOutputsResponse>;
  /** 获取客观评测推理进度 {@link DescribeObjectiveEvaluationProgressRequest} {@link DescribeObjectiveEvaluationProgressResponse} */
  DescribeObjectiveEvaluationProgress(data?: DescribeObjectiveEvaluationProgressRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationProgressResponse>;
  /** 获取自动评测复用已有结果的执行记录候选结果 {@link DescribeObjectiveEvaluationReuseCandidatesRequest} {@link DescribeObjectiveEvaluationReuseCandidatesResponse} */
  DescribeObjectiveEvaluationReuseCandidates(data?: DescribeObjectiveEvaluationReuseCandidatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationReuseCandidatesResponse>;
  /** 获取客观评测任务列表 {@link DescribeObjectiveEvaluationsRequest} {@link DescribeObjectiveEvaluationsResponse} */
  DescribeObjectiveEvaluations(data?: DescribeObjectiveEvaluationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeObjectiveEvaluationsResponse>;
  /** 获取性能评测详情 {@link DescribePerformanceEvaluationRequest} {@link DescribePerformanceEvaluationResponse} */
  DescribePerformanceEvaluation(data?: DescribePerformanceEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePerformanceEvaluationResponse>;
  /** 获取性能评测任务列表 {@link DescribePerformanceEvaluationListRequest} {@link DescribePerformanceEvaluationListResponse} */
  DescribePerformanceEvaluationList(data?: DescribePerformanceEvaluationListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePerformanceEvaluationListResponse>;
  /** 获取性能评测整体结果 {@link DescribePerformanceEvaluationMetricsRequest} {@link DescribePerformanceEvaluationMetricsResponse} */
  DescribePerformanceEvaluationMetrics(data?: DescribePerformanceEvaluationMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePerformanceEvaluationMetricsResponse>;
  /** 获取性能评测结果下载链接 {@link DescribePerformanceEvaluationOutputsRequest} {@link DescribePerformanceEvaluationOutputsResponse} */
  DescribePerformanceEvaluationOutputs(data?: DescribePerformanceEvaluationOutputsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePerformanceEvaluationOutputsResponse>;
  /** 获取性能评测复用已有结果的执行记录候选结果 {@link DescribePerformanceEvaluationReuseCandidatesRequest} {@link DescribePerformanceEvaluationReuseCandidatesResponse} */
  DescribePerformanceEvaluationReuseCandidates(data?: DescribePerformanceEvaluationReuseCandidatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePerformanceEvaluationReuseCandidatesResponse>;
  /** 查询平台镜像信息 {@link DescribePlatformImagesRequest} {@link DescribePlatformImagesResponse} */
  DescribePlatformImages(data?: DescribePlatformImagesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlatformImagesResponse>;
  /** 查询预制镜像列表 {@link DescribePresetImageListRequest} {@link DescribePresetImageListResponse} */
  DescribePresetImageList(data?: DescribePresetImageListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePresetImageListResponse>;
  /** 公共算法版本列表 {@link DescribePublicAlgoVersionListRequest} {@link DescribePublicAlgoVersionListResponse} */
  DescribePublicAlgoVersionList(data?: DescribePublicAlgoVersionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePublicAlgoVersionListResponse>;
  /** 获取角色详情 {@link DescribeRoleRequest} {@link DescribeRoleResponse} */
  DescribeRole(data?: DescribeRoleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRoleResponse>;
  /** 获取角色中的授权用户 {@link DescribeRoleUsersRequest} {@link DescribeRoleUsersResponse} */
  DescribeRoleUsers(data: DescribeRoleUsersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRoleUsersResponse>;
  /** 查询权限角色列表 {@link DescribeRolesRequest} {@link DescribeRolesResponse} */
  DescribeRoles(data?: DescribeRolesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRolesResponse>;
  /** 获取打分页面的信息接口 {@link DescribeScoringDetailRequest} {@link DescribeScoringDetailResponse} */
  DescribeScoringDetail(data?: DescribeScoringDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScoringDetailResponse>;
  /** 批量查询子账号Linux用户信息 {@link DescribeSubAccountLinuxUserInfosRequest} {@link DescribeSubAccountLinuxUserInfosResponse} */
  DescribeSubAccountLinuxUserInfos(data?: DescribeSubAccountLinuxUserInfosRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubAccountLinuxUserInfosResponse>;
  /** 获取主观评测详情接口 {@link DescribeSubjectiveEvaluationRequest} {@link DescribeSubjectiveEvaluationResponse} */
  DescribeSubjectiveEvaluation(data?: DescribeSubjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubjectiveEvaluationResponse>;
  /** 获取主观评测模型推理输出 {@link DescribeSubjectiveEvaluationOutputsRequest} {@link DescribeSubjectiveEvaluationOutputsResponse} */
  DescribeSubjectiveEvaluationOutputs(data?: DescribeSubjectiveEvaluationOutputsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubjectiveEvaluationOutputsResponse>;
  /** 获取主观评测推理进度接口 {@link DescribeSubjectiveEvaluationProgressRequest} {@link DescribeSubjectiveEvaluationProgressResponse} */
  DescribeSubjectiveEvaluationProgress(data?: DescribeSubjectiveEvaluationProgressRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubjectiveEvaluationProgressResponse>;
  /** 获取主观评测任务列表 {@link DescribeSubjectiveEvaluationsRequest} {@link DescribeSubjectiveEvaluationsResponse} */
  DescribeSubjectiveEvaluations(data?: DescribeSubjectiveEvaluationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubjectiveEvaluationsResponse>;
  /** 查询模型版本 {@link DescribeTrainingModelVersionRequest} {@link DescribeTrainingModelVersionResponse} */
  DescribeTrainingModelVersion(data: DescribeTrainingModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingModelVersionResponse>;
  /** 模型版本列表 {@link DescribeTrainingModelVersionsRequest} {@link DescribeTrainingModelVersionsResponse} */
  DescribeTrainingModelVersions(data: DescribeTrainingModelVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingModelVersionsResponse>;
  /** 训练任务详情 {@link DescribeTrainingTaskRequest} {@link DescribeTrainingTaskResponse} */
  DescribeTrainingTask(data: DescribeTrainingTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingTaskResponse>;
  /** 获取实例登录URL {@link DescribeTrainingTaskPodUrlRequest} {@link DescribeTrainingTaskPodUrlResponse} */
  DescribeTrainingTaskPodUrl(data: DescribeTrainingTaskPodUrlRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingTaskPodUrlResponse>;
  /** 训练任务pod列表 {@link DescribeTrainingTaskPodsRequest} {@link DescribeTrainingTaskPodsResponse} */
  DescribeTrainingTaskPods(data: DescribeTrainingTaskPodsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingTaskPodsResponse>;
  /** 模型训练任务列表 {@link DescribeTrainingTasksRequest} {@link DescribeTrainingTasksResponse} */
  DescribeTrainingTasks(data?: DescribeTrainingTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingTasksResponse>;
  /** 获取已上传文件解析后的聚合指标配置 {@link DescribeUploadedAggregatedMetricsConfigRequest} {@link DescribeUploadedAggregatedMetricsConfigResponse} */
  DescribeUploadedAggregatedMetricsConfig(data?: DescribeUploadedAggregatedMetricsConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUploadedAggregatedMetricsConfigResponse>;
  /** 获取已上传的聚合指标配置文件 {@link DescribeUploadedAggregatedMetricsFilesRequest} {@link DescribeUploadedAggregatedMetricsFilesResponse} */
  DescribeUploadedAggregatedMetricsFiles(data?: DescribeUploadedAggregatedMetricsFilesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUploadedAggregatedMetricsFilesResponse>;
  /** 获取已上传文件解析后的指标配置 {@link DescribeUploadedDatasetMetricsConfigRequest} {@link DescribeUploadedDatasetMetricsConfigResponse} */
  DescribeUploadedDatasetMetricsConfig(data?: DescribeUploadedDatasetMetricsConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUploadedDatasetMetricsConfigResponse>;
  /** 获取已上传的指标配置文件 {@link DescribeUploadedDatasetMetricsFilesRequest} {@link DescribeUploadedDatasetMetricsFilesResponse} */
  DescribeUploadedDatasetMetricsFiles(data?: DescribeUploadedDatasetMetricsFilesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUploadedDatasetMetricsFilesResponse>;
  /** 查询工作空间详情 {@link DescribeWorkspaceRequest} {@link DescribeWorkspaceResponse} */
  DescribeWorkspace(data?: DescribeWorkspaceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspaceResponse>;
  /** 查询空间成员列表 {@link DescribeWorkspaceMembersRequest} {@link DescribeWorkspaceMembersResponse} */
  DescribeWorkspaceMembers(data?: DescribeWorkspaceMembersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspaceMembersResponse>;
  /** 读取工作空间配额用量 {@link DescribeWorkspaceQuotaUsageRequest} {@link DescribeWorkspaceQuotaUsageResponse} */
  DescribeWorkspaceQuotaUsage(data?: DescribeWorkspaceQuotaUsageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspaceQuotaUsageResponse>;
  /** 读取工作空间配额 {@link DescribeWorkspaceQuotasRequest} {@link DescribeWorkspaceQuotasResponse} */
  DescribeWorkspaceQuotas(data?: DescribeWorkspaceQuotasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspaceQuotasResponse>;
  /** 查询工作空间列表 {@link DescribeWorkspacesRequest} {@link DescribeWorkspacesResponse} */
  DescribeWorkspaces(data?: DescribeWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspacesResponse>;
  /** 释放资源组节点 {@link DestroyBillingResourceRequest} {@link DestroyBillingResourceResponse} */
  DestroyBillingResource(data: DestroyBillingResourceRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyBillingResourceResponse>;
  /** 开启CLS日志投递 {@link EnableTrainingTaskClsConfigRequest} {@link EnableTrainingTaskClsConfigResponse} */
  EnableTrainingTaskClsConfig(data: EnableTrainingTaskClsConfigRequest, config?: AxiosRequestConfig): AxiosPromise<EnableTrainingTaskClsConfigResponse>;
  /** 编辑基线标准 {@link ModifyBaselineRequest} {@link ModifyBaselineResponse} */
  ModifyBaseline(data?: ModifyBaselineRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBaselineResponse>;
  /** 更新资源组 {@link ModifyBillingResourceGroupRequest} {@link ModifyBillingResourceGroupResponse} */
  ModifyBillingResourceGroup(data: ModifyBillingResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupResponse>;
  /** 修改资源组中关联的工作空间列表 {@link ModifyBillingResourceGroupAttachedWorkspacesRequest} {@link ModifyBillingResourceGroupAttachedWorkspacesResponse} */
  ModifyBillingResourceGroupAttachedWorkspaces(data?: ModifyBillingResourceGroupAttachedWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupAttachedWorkspacesResponse>;
  /** 更新第三方资源组独立容器网络配置 {@link ModifyBillingResourceGroupContainerNetworkRequest} {@link ModifyBillingResourceGroupContainerNetworkResponse} */
  ModifyBillingResourceGroupContainerNetwork(data: ModifyBillingResourceGroupContainerNetworkRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupContainerNetworkResponse>;
  /** 更新资源组可用模块 {@link ModifyBillingResourceGroupEnableModelsRequest} {@link ModifyBillingResourceGroupEnableModelsResponse} */
  ModifyBillingResourceGroupEnableModels(data?: ModifyBillingResourceGroupEnableModelsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupEnableModelsResponse>;
  /** 修改是否热备资源组 {@link ModifyBillingResourceGroupHotBackupRequest} {@link ModifyBillingResourceGroupHotBackupResponse} */
  ModifyBillingResourceGroupHotBackup(data: ModifyBillingResourceGroupHotBackupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupHotBackupResponse>;
  /** 更新资源组预设资源 {@link ModifyBillingResourceGroupPresetResourceRequest} {@link ModifyBillingResourceGroupPresetResourceResponse} */
  ModifyBillingResourceGroupPresetResource(data?: ModifyBillingResourceGroupPresetResourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupPresetResourceResponse>;
  /** 修改资源组配额 {@link ModifyBillingResourceGroupQuotaRequest} {@link ModifyBillingResourceGroupQuotaResponse} */
  ModifyBillingResourceGroupQuota(data?: ModifyBillingResourceGroupQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupQuotaResponse>;
  /** 更新资源组资源出借范围、调度策略、回收策略 {@link ModifyBillingResourceGroupScheduleStrategyRequest} {@link ModifyBillingResourceGroupScheduleStrategyResponse} */
  ModifyBillingResourceGroupScheduleStrategy(data: ModifyBillingResourceGroupScheduleStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupScheduleStrategyResponse>;
  /** 修改资源组空间内编辑 {@link ModifyBillingResourceGroupSpaceEditEnabledRequest} {@link ModifyBillingResourceGroupSpaceEditEnabledResponse} */
  ModifyBillingResourceGroupSpaceEditEnabled(data?: ModifyBillingResourceGroupSpaceEditEnabledRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBillingResourceGroupSpaceEditEnabledResponse>;
  /** 编辑待评测模型服务配置 {@link ModifyEvaluationModelInfoRequest} {@link ModifyEvaluationModelInfoResponse} */
  ModifyEvaluationModelInfo(data?: ModifyEvaluationModelInfoRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEvaluationModelInfoResponse>;
  /** 编辑评测项 {@link ModifyEvaluationSetRequest} {@link ModifyEvaluationSetResponse} */
  ModifyEvaluationSet(data?: ModifyEvaluationSetRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEvaluationSetResponse>;
  /** 编辑评测模板 {@link ModifyEvaluationTemplateRequest} {@link ModifyEvaluationTemplateResponse} */
  ModifyEvaluationTemplate(data?: ModifyEvaluationTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEvaluationTemplateResponse>;
  /** 更新模型服务 {@link ModifyModelServiceRequest} {@link ModifyModelServiceResponse} */
  ModifyModelService(data: ModifyModelServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyModelServiceResponse>;
  /** 在线服务修改 AuthToken {@link ModifyModelServiceAuthTokenRequest} {@link ModifyModelServiceAuthTokenResponse} */
  ModifyModelServiceAuthToken(data: ModifyModelServiceAuthTokenRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyModelServiceAuthTokenResponse>;
  /** 修改服务鉴权配置 {@link ModifyModelServiceAuthorizationRequest} {@link ModifyModelServiceAuthorizationResponse} */
  ModifyModelServiceAuthorization(data: ModifyModelServiceAuthorizationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyModelServiceAuthorizationResponse>;
  /** 修改Notebook {@link ModifyNotebookRequest} {@link ModifyNotebookResponse} */
  ModifyNotebook(data: ModifyNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNotebookResponse>;
  /** 修改Notebook标签 {@link ModifyNotebookTagsRequest} {@link ModifyNotebookTagsResponse} */
  ModifyNotebookTags(data: ModifyNotebookTagsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNotebookTagsResponse>;
  /** 编辑客观评测 {@link ModifyObjectiveEvaluationRequest} {@link ModifyObjectiveEvaluationResponse} */
  ModifyObjectiveEvaluation(data: ModifyObjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjectiveEvaluationResponse>;
  /** 修改评测整体指标权重 {@link ModifyObjectiveEvaluationMetricsWeightsRequest} {@link ModifyObjectiveEvaluationMetricsWeightsResponse} */
  ModifyObjectiveEvaluationMetricsWeights(data?: ModifyObjectiveEvaluationMetricsWeightsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjectiveEvaluationMetricsWeightsResponse>;
  /** 修改客观评测名称 {@link ModifyObjectiveEvaluationNameRequest} {@link ModifyObjectiveEvaluationNameResponse} */
  ModifyObjectiveEvaluationName(data?: ModifyObjectiveEvaluationNameRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjectiveEvaluationNameResponse>;
  /** 修改客观评测标签 {@link ModifyObjevalTagsRequest} {@link ModifyObjevalTagsResponse} */
  ModifyObjevalTags(data?: ModifyObjevalTagsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyObjevalTagsResponse>;
  /** 编辑性能评测 {@link ModifyPerformanceEvaluationRequest} {@link ModifyPerformanceEvaluationResponse} */
  ModifyPerformanceEvaluation(data?: ModifyPerformanceEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPerformanceEvaluationResponse>;
  /** 编辑性能评测任务最终指标配置 {@link ModifyPerformanceEvaluationConclusionConfigRequest} {@link ModifyPerformanceEvaluationConclusionConfigResponse} */
  ModifyPerformanceEvaluationConclusionConfig(data?: ModifyPerformanceEvaluationConclusionConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPerformanceEvaluationConclusionConfigResponse>;
  /** 修改自定义角色 {@link ModifyRoleRequest} {@link ModifyRoleResponse} */
  ModifyRole(data?: ModifyRoleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRoleResponse>;
  /** 修改自定义角色的权限规则 {@link ModifyRoleAccessRulesRequest} {@link ModifyRoleAccessRulesResponse} */
  ModifyRoleAccessRules(data?: ModifyRoleAccessRulesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRoleAccessRulesResponse>;
  /** 修改角色下的用户授权状态 {@link ModifyRoleUserGrantRequest} {@link ModifyRoleUserGrantResponse} */
  ModifyRoleUserGrant(data?: ModifyRoleUserGrantRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRoleUserGrantResponse>;
  /** 更新推理服务组流量分配 {@link ModifyServiceGroupWeightsRequest} {@link ModifyServiceGroupWeightsResponse} */
  ModifyServiceGroupWeights(data: ModifyServiceGroupWeightsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyServiceGroupWeightsResponse>;
  /** 修改主观评测标签 {@link ModifySubevalTagsRequest} {@link ModifySubevalTagsResponse} */
  ModifySubevalTags(data?: ModifySubevalTagsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySubevalTagsResponse>;
  /** 编辑主观评测 {@link ModifySubjectiveEvaluationRequest} {@link ModifySubjectiveEvaluationResponse} */
  ModifySubjectiveEvaluation(data: ModifySubjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySubjectiveEvaluationResponse>;
  /** 修改主观评测名称 {@link ModifySubjectiveEvaluationNameRequest} {@link ModifySubjectiveEvaluationNameResponse} */
  ModifySubjectiveEvaluationName(data?: ModifySubjectiveEvaluationNameRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySubjectiveEvaluationNameResponse>;
  /** 更新训练任务调度策略 {@link ModifyTrainingTaskSchedulingPolicyRequest} {@link ModifyTrainingTaskSchedulingPolicyResponse} */
  ModifyTrainingTaskSchedulingPolicy(data: ModifyTrainingTaskSchedulingPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTrainingTaskSchedulingPolicyResponse>;
  /** 更新用户权限配置 {@link ModifyUserGrantRequest} {@link ModifyUserGrantResponse} */
  ModifyUserGrant(data?: ModifyUserGrantRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserGrantResponse>;
  /** 更新空间成员列表 {@link ModifyWorkspaceMembersRequest} {@link ModifyWorkspaceMembersResponse} */
  ModifyWorkspaceMembers(data?: ModifyWorkspaceMembersRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWorkspaceMembersResponse>;
  /** 上报训练自定义指标 {@link PushTrainingMetricsRequest} {@link PushTrainingMetricsResponse} */
  PushTrainingMetrics(data?: PushTrainingMetricsRequest, config?: AxiosRequestConfig): AxiosPromise<PushTrainingMetricsResponse>;
  /** 释放按量计费的纳管节点 {@link ReleaseBillingPostpaidSWInstancesRequest} {@link ReleaseBillingPostpaidSWInstancesResponse} */
  ReleaseBillingPostpaidSWInstances(data: ReleaseBillingPostpaidSWInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<ReleaseBillingPostpaidSWInstancesResponse>;
  /** 启动Notebook {@link StartNotebookRequest} {@link StartNotebookResponse} */
  StartNotebook(data: StartNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<StartNotebookResponse>;
  /** 启动模型训练任务 {@link StartTrainingTaskRequest} {@link StartTrainingTaskResponse} */
  StartTrainingTask(data: StartTrainingTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StartTrainingTaskResponse>;
  /** 停止模型加速任务 {@link StopModelAccelerateTaskRequest} {@link StopModelAccelerateTaskResponse} */
  StopModelAccelerateTask(data: StopModelAccelerateTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StopModelAccelerateTaskResponse>;
  /** 停止Notebook {@link StopNotebookRequest} {@link StopNotebookResponse} */
  StopNotebook(data: StopNotebookRequest, config?: AxiosRequestConfig): AxiosPromise<StopNotebookResponse>;
  /** 停止客观评测 {@link StopObjectiveEvaluationRequest} {@link StopObjectiveEvaluationResponse} */
  StopObjectiveEvaluation(data?: StopObjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<StopObjectiveEvaluationResponse>;
  /** 停止性能评测 {@link StopPerformanceEvaluationRequest} {@link StopPerformanceEvaluationResponse} */
  StopPerformanceEvaluation(data?: StopPerformanceEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<StopPerformanceEvaluationResponse>;
  /** 停止主观评测接口 {@link StopSubjectiveEvaluationRequest} {@link StopSubjectiveEvaluationResponse} */
  StopSubjectiveEvaluation(data?: StopSubjectiveEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<StopSubjectiveEvaluationResponse>;
  /** 停止模型训练任务 {@link StopTrainingTaskRequest} {@link StopTrainingTaskResponse} */
  StopTrainingTask(data: StopTrainingTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StopTrainingTaskResponse>;
  /** 对在线服务的回复进行打分接口 {@link SubmitEvaluationScoreRequest} {@link SubmitEvaluationScoreResponse} */
  SubmitEvaluationScore(data?: SubmitEvaluationScoreRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitEvaluationScoreResponse>;
  /** 更新数据源 {@link UpdateDataSourceRequest} {@link UpdateDataSourceResponse} */
  UpdateDataSource(data?: UpdateDataSourceRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDataSourceResponse>;
  /** 更新挂载限制 {@link UpdateMountLimitRequest} {@link UpdateMountLimitResponse} */
  UpdateMountLimit(data: UpdateMountLimitRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateMountLimitResponse>;
  /** 更新子账号Linux用户信息 {@link UpdateSubAccountLinuxUserInfoRequest} {@link UpdateSubAccountLinuxUserInfoResponse} */
  UpdateSubAccountLinuxUserInfo(data?: UpdateSubAccountLinuxUserInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSubAccountLinuxUserInfoResponse>;
  /** 创建存储库 {@link V20191022.CreateCodeRepositoryRequest} {@link V20191022.CreateCodeRepositoryResponse} */
  CreateCodeRepository(data: V20191022.CreateCodeRepositoryRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.CreateCodeRepositoryResponse>;
  /** 创建Notebook实例 {@link V20191022.CreateNotebookInstanceRequest} {@link V20191022.CreateNotebookInstanceResponse} */
  CreateNotebookInstance(data: V20191022.CreateNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.CreateNotebookInstanceResponse>;
  /** 创建Notebook生命周期脚本 {@link V20191022.CreateNotebookLifecycleScriptRequest} {@link V20191022.CreateNotebookLifecycleScriptResponse} */
  CreateNotebookLifecycleScript(data: V20191022.CreateNotebookLifecycleScriptRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.CreateNotebookLifecycleScriptResponse>;
  /** 创建Notebook授权Url {@link V20191022.CreatePresignedNotebookInstanceUrlRequest} {@link V20191022.CreatePresignedNotebookInstanceUrlResponse} */
  CreatePresignedNotebookInstanceUrl(data: V20191022.CreatePresignedNotebookInstanceUrlRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.CreatePresignedNotebookInstanceUrlResponse>;
  /** 创建训练任务 {@link V20191022.CreateTrainingJobRequest} {@link V20191022.CreateTrainingJobResponse} */
  CreateTrainingJob(data: V20191022.CreateTrainingJobRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.CreateTrainingJobResponse>;
  /** 删除存储库 {@link V20191022.DeleteCodeRepositoryRequest} {@link V20191022.DeleteCodeRepositoryResponse} */
  DeleteCodeRepository(data: V20191022.DeleteCodeRepositoryRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DeleteCodeRepositoryResponse>;
  /** 删除Notebook实例 {@link V20191022.DeleteNotebookInstanceRequest} {@link V20191022.DeleteNotebookInstanceResponse} */
  DeleteNotebookInstance(data: V20191022.DeleteNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DeleteNotebookInstanceResponse>;
  /** 删除Notebook生命周期脚本 {@link V20191022.DeleteNotebookLifecycleScriptRequest} {@link V20191022.DeleteNotebookLifecycleScriptResponse} */
  DeleteNotebookLifecycleScript(data: V20191022.DeleteNotebookLifecycleScriptRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DeleteNotebookLifecycleScriptResponse>;
  /** 查询存储库列表 {@link V20191022.DescribeCodeRepositoriesRequest} {@link V20191022.DescribeCodeRepositoriesResponse} */
  DescribeCodeRepositories(data: V20191022.DescribeCodeRepositoriesRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeCodeRepositoriesResponse>;
  /** 查询存储库详情 {@link V20191022.DescribeCodeRepositoryRequest} {@link V20191022.DescribeCodeRepositoryResponse} */
  DescribeCodeRepository(data: V20191022.DescribeCodeRepositoryRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeCodeRepositoryResponse>;
  /** 查询Notebook实例 {@link V20191022.DescribeNotebookInstanceRequest} {@link V20191022.DescribeNotebookInstanceResponse} */
  DescribeNotebookInstance(data: V20191022.DescribeNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeNotebookInstanceResponse>;
  /** 查询Notebook实例列表 {@link V20191022.DescribeNotebookInstancesRequest} {@link V20191022.DescribeNotebookInstancesResponse} */
  DescribeNotebookInstances(data: V20191022.DescribeNotebookInstancesRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeNotebookInstancesResponse>;
  /** 查看notebook生命周期脚本详情 {@link V20191022.DescribeNotebookLifecycleScriptRequest} {@link V20191022.DescribeNotebookLifecycleScriptResponse} */
  DescribeNotebookLifecycleScript(data: V20191022.DescribeNotebookLifecycleScriptRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeNotebookLifecycleScriptResponse>;
  /** 查看notebook生命周期脚本列表 {@link V20191022.DescribeNotebookLifecycleScriptsRequest} {@link V20191022.DescribeNotebookLifecycleScriptsResponse} */
  DescribeNotebookLifecycleScripts(data: V20191022.DescribeNotebookLifecycleScriptsRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeNotebookLifecycleScriptsResponse>;
  /** 查询Notebook概览 {@link V20191022.DescribeNotebookSummaryRequest} {@link V20191022.DescribeNotebookSummaryResponse} */
  DescribeNotebookSummary(data: V20191022.DescribeNotebookSummaryRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeNotebookSummaryResponse>;
  /** 查询训练任务 {@link V20191022.DescribeTrainingJobRequest} {@link V20191022.DescribeTrainingJobResponse} */
  DescribeTrainingJob(data: V20191022.DescribeTrainingJobRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeTrainingJobResponse>;
  /** 查询训练任务列表 {@link V20191022.DescribeTrainingJobsRequest} {@link V20191022.DescribeTrainingJobsResponse} */
  DescribeTrainingJobs(data: V20191022.DescribeTrainingJobsRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.DescribeTrainingJobsResponse>;
  /** 启动Notebook实例 {@link V20191022.StartNotebookInstanceRequest} {@link V20191022.StartNotebookInstanceResponse} */
  StartNotebookInstance(data: V20191022.StartNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.StartNotebookInstanceResponse>;
  /** 停止Notebook实例 {@link V20191022.StopNotebookInstanceRequest} {@link V20191022.StopNotebookInstanceResponse} */
  StopNotebookInstance(data: V20191022.StopNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.StopNotebookInstanceResponse>;
  /** 停止训练任务 {@link V20191022.StopTrainingJobRequest} {@link V20191022.StopTrainingJobResponse} */
  StopTrainingJob(data: V20191022.StopTrainingJobRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.StopTrainingJobResponse>;
  /** 更新存储库 {@link V20191022.UpdateCodeRepositoryRequest} {@link V20191022.UpdateCodeRepositoryResponse} */
  UpdateCodeRepository(data: V20191022.UpdateCodeRepositoryRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.UpdateCodeRepositoryResponse>;
  /** 更新Notebook实例 {@link V20191022.UpdateNotebookInstanceRequest} {@link V20191022.UpdateNotebookInstanceResponse} */
  UpdateNotebookInstance(data: V20191022.UpdateNotebookInstanceRequest, config: AxiosRequestConfig & V20191022.VersionHeader): AxiosPromise<V20191022.UpdateNotebookInstanceResponse>;
}

export declare type Versions = ["2021-11-11", "2019-10-22"];

export default Tione;
