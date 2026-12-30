/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 添加控制台用户响应 */
declare interface AddConsoleUsersRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 高级依赖配置 */
declare interface AdvancedDependencyConfig {
  /** 逻辑运算符号OR / AND */
  Operator?: string | null;
  /** 任务运行条件规则列表 */
  Conditions?: TaskRunConditionRule[] | null;
}

/** 高级运行参数（工作流高级运行时用户填入的参数） */
declare interface AdvancedParameter {
  /** 参数名 */
  ParamKey?: string | null;
  /** 参数值 */
  ParamValue?: string | null;
}

/** 告警配置 */
declare interface AlarmBrief {
  /** 告警 ID，创建时无需传入，由服务端生成 */
  AlarmId?: string | null;
  /** 告警的监控对象类型，如工作流、任务等，当前支持 1. WORKFLOW 2. TASK */
  AlarmMonitorType?: string | null;
  /** 告警组，最多 50 个 */
  AlarmGroups?: AlarmGroup[] | null;
  /** 被跳过时免打扰，默认值 false */
  DoNotDisturbWhenSkipped?: boolean | null;
  /** 被手动终止时免打扰，默认值 false */
  DoNotDisturbWhenManuallyTerminated?: boolean | null;
  /** 最后一次重试前免打扰，默认值 false */
  DoNotDisturbUntilTheLastRetry?: boolean | null;
}

/** 告警组 */
declare interface AlarmGroup {
  /** 通知渠道ID，可通过基础平台通知渠道相关接口获取 */
  ChannelId?: string | null;
  /** 通知渠道名称，可以是用户组名称或邮箱地址 */
  ChannelName?: string | null;
  /** 是否启用邮件渠道，默认值：false */
  IsEmailChannel?: boolean | null;
  /** 告警条件列表。取值：START：启动SUCCESS：成功FAILURE：失败MONITOR_INDICATOR_ALARM：监控指标告警 */
  AlarmConditions?: string[] | null;
  /** 通知渠道类型。取值：0 未指定，1 Email，2 Webhook，3 Teams，4 Slack */
  ChannelType?: number | null;
}

/** 分析智能体健康度汇总（列表页、详情页、检查页共用）。HealthStatus 由计数推导：Stale 或从未成功检查过返回 UNCHECKED；BlockerCount>0 返回 NEEDS_ACTION；SuggestionCount>0 返回 IMPROVABLE；否则 GOOD。 */
declare interface AnalysisAgentHealth {
  /** 健康状态。取值：NEEDS_ACTION / IMPROVABLE / GOOD / UNCHECKED */
  HealthStatus?: string;
  /** 检查后智能体配置或绑定资产有变化，结果已过期 */
  Stale?: boolean;
  /** BLOCKER 级别结论数 */
  BlockerCount?: number;
  /** SUGGESTION 级别结论数 */
  SuggestionCount?: number;
  /** HINT 级别结论数 */
  HintCount?: number;
  /** 最近一次成功检查的完成时间，毫秒时间戳；从未成功检查过为 0 */
  LastCheckTime?: string;
  /** 进行中的检查 ID；空串表示没有进行中的检查 */
  RunningCheckId?: string;
}

/** 分析智能体单个真实模型的变更。ModelId 去掉 custom-local: 前缀后不得重复。 */
declare interface AnalysisAgentModelChange {
  /** 当前编辑者目录中的完整模型 ID，不能是 Auto。 */
  ModelId: string;
  /** 未传保留原状态；允许禁用全部真实模型。 */
  Enabled: boolean | null;
  /** 未传保留原覆盖；空串清除覆盖；非空须为模型支持的强度档位。 */
  DefaultEffort: string | null;
}

/** 分析智能体模型策略增量，V1 / V2 共用。 */
declare interface AnalysisAgentModelPolicyPatch {
  /** 必填：ListAgentModels 编辑视图返回的 PolicyRevision，初始为 0。 */
  ExpectedRevision: string | null;
  /** 未传保留原默认（若本次禁用它则改为 Auto）；空串或 Auto 模型 ID 表示显式选择 Auto。 */
  DefaultModelId: string | null;
  /** 只提交有变动的模型；未提交的模型配置不变。 */
  Changes: AnalysisAgentModelChange[];
}

/** 分析空间列表项（精简视图；详情请调 GetAnalysisSpace） */
declare interface AnalysisSpaceListItem {
  /** 分析空间唯一标识。由 CreateAnalysisSpace 创建成功后返回；也可从 ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。 */
  AnalysisSpaceId?: string;
  /** 分析空间名称 */
  Name?: string;
  /** 分析空间描述 */
  Description?: string;
  /** 创建人 UIN */
  CreateUserUin?: string;
  /** 创建时间，毫秒级 Unix 时间戳 */
  CreateTime?: string;
  /** 分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景） */
  SpaceType?: number;
  /** 分析空间绑定计算资源id */
  ComputeResourceId?: string | null;
  /** 分析空间绑定计算资源类型标签 */
  ClusterType?: string | null;
  /** 负责人名称 */
  OwnerName?: string | null;
  /** 用户头像 */
  Avatar?: string | null;
  /** 最新更新人uin */
  UpdateUserUin?: string | null;
  /** 最新更新时间 */
  ModifyTime?: string | null;
  /** 健康度汇总（2026-11），用于列表页健康状态标签。 */
  Health?: AnalysisAgentHealth;
  /** 数据资产准备状态：READY / PREPARING / FAILED；PREPARING 时前端应禁用对话等入口 */
  PrepareStatus?: string;
  /** 最近一次准备失败的原因，仅 FAILED 时有值 */
  PrepareError?: string;
  /** 分析智能体绑定知识库id */
  KbId?: string | null;
}

/** 分析空间权限信息（仅供 UI 展示，非鉴权依据）。由 ACL v2 实时计算并回填；权限服务异常时为 null，前端应按最小权限兜底。 */
declare interface AnalysisSpacePermissionInfo {
  /** 粗粒度权限，取值：USE=使用权限，EDIT=编辑权限，MANAGE=管理权限 */
  Permission?: string;
  /** 细粒度权限点列表（当前通常为空数组） */
  AuthList?: string[];
}

/** 资源绑定入参项。仅需传入 ResourceType 和 ResourceId；支持 TABLE、 SEMANTIC_MODEL、ENTITY、LOGICAL_VIEW，后端会按类型校验格式并反查对应上游资源。 */
declare interface AnalysisSpaceResourceItem {
  /** 资源类型枚举：TABLE=数据表；SEMANTIC_MODEL=指标模型；ENTITY=本体实体；LOGICAL_VIEW=逻辑视图。其他值返回 InvalidParameter.InvalidParameter。 */
  ResourceType: string;
  /** 资源稳定唯一标识。TABLE 时为 catalog.schema.table 三段全名；SEMANTIC_MODEL 时为指标模型 ID 字符串；ENTITY 时为实体名称，例如 order_entity；LOGICAL_VIEW 时为逻辑视图 ID 的 int64 字符串形式。 */
  ResourceId: string;
  /** 直连TABLE类型数据的数据源id，非直连TABLE此字段为空 */
  ConnectionId?: string;
  /** 判断是否是外部数据（联邦型/直连型）-表专用 */
  IsExternal?: boolean;
  /** 数据目录来源。METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据） */
  CatalogSource?: string;
}

/** 字段级标签打标项 */
declare interface AssetFieldTagInfo {
  /** 标签ID；特殊值：-1表示清除标记，服务端清除该FieldName下所有字段标签 */
  TagId?: number;
  /** 标签名称 */
  TagName?: string;
  /** 标签类型；枚举值：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签 */
  Type?: number;
  /** 字段名称 */
  FieldName?: string;
  /** 字段类型，如string、int等 */
  FieldType?: string;
  /** 标签值ID；属性标签可为0 */
  TagValueId?: number;
  /** 标签值；非脱敏标签必填 */
  TagValue?: string;
}

/** 资产标识项（公共结构，用于标识一个资产） */
declare interface AssetItem {
  /** 资产类型（必填，大小写不敏感，服务端自动转大写处理）；来源：SearchAsset 返回的 Items[].AssetType枚举值：CATALOG：目录SCHEMA：模式VOLUME：卷TABLE：表VIEW：视图FUNCTION：函数MODEL：模型MODEL_VERSION：模型版本NOTEBOOK_FILE：笔记本DASHBOARD：仪表板CHAT_BI：ChatBI空间FILE：文件FOLDER：文件夹GIT_FOLDER：Git文件夹SQL_FILE：SQL文件WORKFLOW：工作流SCIENCE_EXPERIENCE：实验SCIENCE_ML_SERVER：模型服务JOB：离线数据接入任务STREAM_TASK：实时数据接入任务AGENT：智能体METRIC：指标SEMANTIC_MODEL：语义模型 */
  AssetType: string;
  /** 资产全局ID（必填）；来源：SearchAsset 返回的 Items[].AssetGuid */
  AssetGuid: string;
}

/** 资产级标签信息 */
declare interface AssetTagInfo {
  /** 标签ID */
  TagId?: string;
  /** 标签名称 */
  TagName?: string;
  /** 标签值ID，属性标签可为0；TagType=4时非必填 */
  TagValueId?: string;
  /** 标签值；TagType=4时非必填 */
  TagValue?: string;
  /** 标签是否已被删除（true=已删除，前端可据此置灰展示） */
  IsDeleted?: boolean;
  /** 标签类型；枚举值：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签 */
  Type?: number;
}

/** 资产标签投票记录 */
declare interface AssetTagVote {
  /** 主键ID */
  Id?: string;
  /** 资产类型，取值参考AssetType定义，如CATALOG、SCHEMA、TABLE、VIEW、MODEL、VOLUME、FUNCTION等 */
  PropertyType?: string;
  /** 资产ID */
  PropertyId?: string;
  /** 标签ID */
  LabelId?: string;
  /** 标签名称 */
  LabelName?: string;
  /** 标签值ID */
  LabelValueId?: string;
  /** 标签值 */
  LabelValue?: string;
  /** 创建人 */
  Creator?: string;
  /** 修改者 */
  Modifier?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifiedTime?: string;
  /** 所有者账号 */
  OwnerAccount?: string;
  /** 标签类型，取值：0=未知，1=治理标签，2=自定义标签，3=属性标签，4=脱敏标签 */
  Type?: number;
  /** 是否删除 */
  Deleted?: boolean;
}

/** 资产标签查询结果（GetAssetTags 接口 Items 列表的元素） */
declare interface AssetTagsResult {
  /** 资产类型；对应 SearchAsset 返回的 Items[].AssetType */
  AssetType?: string;
  /** 资产全局ID；对应 SearchAsset 返回的 Items[].AssetGuid */
  AssetGuid?: string;
  /** 该资产上挂载的资产级标签列表 */
  Tags?: AssetTagInfo[];
}

/** 批量异步操作的逐项结果 */
declare interface AsyncActionRsp {
  /** 多个操作项的结果列表 */
  ActionResults?: RunActionBrief[] | null;
}

/** OneFlow 透传的 Workspace 异步文件操作信息；作业状态由 Workspace 持久化和维护 */
declare interface AsyncOperation {
  /** 是否异步执行；ZIP 解压创建时为 true */
  IsAsync: boolean | null;
  /** Workspace 持久化的异步作业 ID，用于查询作业进度 */
  JobId: string | null;
  /** 调用方生成的提交幂等与链路追踪标识 */
  OperationId: string | null;
  /** 异步作业状态：0-未指定，1-已受理，2-解压中，3-回调处理中，4-成功，5-部分失败，6-失败 */
  Status: number | null;
}

/** 单个资产打标项（BatchAttachAssetTag 接口 Items 列表的元素） */
declare interface AttachAssetTagItem {
  /** 资产类型（必填），如 TABLE、VIEW 等；来源：SearchAsset 返回的 Items[].AssetType */
  AssetType: string;
  /** 资产全局ID（必填）；来源：SearchAsset 返回的 Items[].AssetGuid */
  AssetGuid: string;
  /** 资产级标签列表（可选），单个资产上限50个 */
  Tags?: AttachTagInfo[];
  /** 字段级标签列表（可选），TagId=-1时视为清除标记 */
  FieldTags?: AssetFieldTagInfo[];
}

/** 单个资产打标结果 */
declare interface AttachAssetTagResult {
  /** 该资产打标是否成功 */
  Success?: boolean;
  /** 失败时的错误信息，成功时为空 */
  Message?: string;
}

/** 资产级标签打标项（BatchAttachAssetTag 接口 Tags 列表的元素） */
declare interface AttachTagInfo {
  /** 标签ID（必填）；来源：ListTags 返回的 Items[].TagId；Type=2（自定义标签）且 CreateCustomTag=true 时可传 0，服务端按 TagName 自动创建 */
  TagId: number | null;
  /** 标签名称；Type=2 且 CreateCustomTag=true 时必填，服务端按名称 findOrCreate；其他类型可选，仅用于日志/展示 */
  TagName: string | null;
  /** 标签值ID；来源：ListTags 返回的 Items[].TagValues[].TagValueId；Type=1 必须已存在；Type=2 可传 0（按 TagValue 自动创建，每次只创建一个）；Type=3 可为 0；Type=4 传 0 */
  TagValueId: number | null;
  /** 标签值内容；Type=1 必须已存在；Type=2 非空时自动创建对应标签值；Type=3 可为空；Type=4 留空 */
  TagValue: string | null;
  /** 标签类型（必填）；枚举值：1-治理标签（标签和标签值必须已存在），2-自定义标签（CreateCustomTag=true 时自动创建），3-属性标签（只校验标签存在），4-脱敏标签（只校验标签存在，无标签值） */
  Type: number | null;
  /** 是否自动创建自定义标签（仅 Type=2 有效）；true=TagName 不存在时自动创建，TagValue 非空时自动创建标签值；false=不自动创建，TagId 必须已存在 */
  CreateCustomTag: boolean | null;
}

/** 审计信息 */
declare interface Audit {
  /** 创建者。注意：此字段可能返回null，表示取不到有效值 */
  Creator?: string | null;
  /** 创建时间戳 */
  CreatedAt?: string | null;
  /** 最后修改者。注意：此字段可能返回null，表示取不到有效值 */
  LastModifier?: string | null;
  /** 最后修改时间戳 */
  LastModifiedAt?: string | null;
  /** 创建者名称 */
  CreatorName?: string | null;
  /** 最后修改者名称 */
  LastModifierName?: string | null;
}

/** AutoML配置（仅 Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时需要）。未传时默认值：MaxRuntimeMinutes=60、MaxRunCount=100、MaxConcurrency=1；EvaluationMetric 与 SearchSpace 的默认值见字段说明 */
declare interface AutoMlConf {
  /** 评估指标（必填）。取值范围随实验类型不同：CLASSIFICATION：auto/f1/log_loss/precision/accuracy/roc_auc/rmse/mae（默认 auto，等价 log_loss）；REGRESSION：auto/deviance/rmse/mae/r2/mse（默认 auto，等价 deviance）；FORECASTING：smape/mse/rmse/mae/mdape（默认 smape） */
  EvaluationMetric: string;
  /** 搜索空间算法框架列表（必填）。取值范围随实验类型不同：CLASSIFICATION、REGRESSION：sklearn/xgboost/lightgbm；FORECASTING：Prophet/ARIMA/Deep-AR。未传或为空时默认使用该实验类型支持的全部算法 */
  SearchSpace: string[];
  /** 最大运行时间（分钟），默认60 */
  MaxRuntimeMinutes?: number;
  /** 最大运行次数，默认100 */
  MaxRunCount?: number;
  /** 最大运行并发，默认1，最大100 */
  MaxConcurrency?: number;
}

/** 批量资产打标响应（仅出参） */
declare interface BatchAttachAssetTagRsp {
  /** 打标成功的资产数量 */
  SuccessCount?: number;
  /** 打标失败的资产数量 */
  FailureCount?: number;
  /** 各资产打标详细结果，与入参 Items 顺序一一对应 */
  Results?: AttachAssetTagResult[];
}

/** 分桶分区策略 */
declare interface BucketPartitioning {
  /** 分桶字段 */
  FiledNames: string[];
  /** 分桶数 */
  NumBuckets: string;
}

/** 数据目录实体结构 */
declare interface Catalog {
  /** 数据目录唯一id */
  Id?: string | null;
  /** 数据目录名称 */
  Name?: string | null;
  /** 数据目录类型 */
  Type?: string | null;
  /** 数据目录描述信息 */
  Comment?: string | null;
  /** 状态信息：注册中0，待测试1，连接成功2，连接失败3，删除中4，已删除5 */
  Status?: string | null;
  /** 数据目录属性 */
  Properties?: KVPair[] | null;
  /** 操作人 */
  Operator?: string | null;
  /** 责任人信息 */
  MetaOwner?: MetaOwner | null;
  /** 审计信息 */
  Audit?: Audit;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 当前workspace权限级别，取值对应PermissionLevel，0-无权限，1-只读，2-读写 */
  CurrentWorkspacePermissionLevel?: number;
  /** tccatalog属性中的tccatalog.identifier */
  Identifier?: string;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 是否为外部数据目录（基于数据源连接创建的Catalog，如MYSQL、EMR_HIVE、TCHOUSE_D、POSTGRESQL、DLC等）。true:外部目录, false:内置目录（TABLE/MODEL/VOLUME） */
  IsExternal?: boolean;
  /** 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
  /** 数据目录来源 */
  CatalogSource?: string | null;
  /** 连接侧数据目录名或数据库名（仅分析版三段式数据源有值，二段式数据源为空字符串）。Doris/StarRocks/TChouse-D 等 MySQL 内核三段式数据源：external catalog 名称；PostgreSQL/Tencent PG/GaussDB/Hologres 等 PG 内核三段式数据源：databaseName；MySQL 等二段式数据源：空字符串。注意：此字段仅分析版（CatalogSource=CONNECTION）有效，专业版（METALAKE）不填充。 */
  ConnectionCatalogName?: string | null;
}

/** 直连目录创建后的自动元数据采集配置。 */
declare interface CatalogAutoCollectConfig {
  /** 计算资源ID，必填；目录落库后由采集编排校验，资源可用性及网络等由采集流程校验。 */
  ResourceGroupId: string;
  /** 采集调度配置，必填；复用现有 MetaCollectTriggerConfig，目录落库后由既有采集校验。 */
  TriggerConfig: MetaCollectTriggerConfig;
}

/** 字段信息 */
declare interface ColVO {
  /** 字段名 */
  ColName?: string | null;
  /** 字段属性类型: 0-DIMENSION 1-MEASURE */
  ColAttributeType?: number | null;
  /** 字段类型 */
  ColType?: string | null;
  /** 字段描述 */
  ColDesc?: string | null;
  /** 是否分区字段 */
  PartitionCol?: boolean | null;
  /** 字典表ID */
  DictCodeId?: string | null;
  /** 字典表中文名 */
  DictCodeName?: string | null;
  /** 时间精度: 1-YEAR 2-MONTH 3-DAY 4-HOUR 5-MINUTE 6-SECOND 7-MILLISECOND 8-WEEK 9-QUARTER -999-UNKNOW */
  TimePrecision?: number | null;
  /** 关联维度标识 */
  DimensionName?: string | null;
  /** 关联维度名称 */
  DimensionLabel?: string | null;
  /** 是否选中 */
  Selected?: boolean | null;
  /** 是否表达式字段 */
  IsExpression?: boolean | null;
  /** 表达式 */
  Expression?: string | null;
  /** 表达式字段ID */
  ExpressionId?: string | null;
}

/** 字段简要信息，用于批量修改表字段描述时传入 */
declare interface ColumnBrief {
  /** 字段名称 */
  Name: string;
  /** 字段类型 */
  Type?: string;
  /** 描述配置 */
  Comment?: string;
}

/** 字段描述更新失败信息 */
declare interface ColumnErrorMessages {
  /** 字段名称 */
  Name?: string;
  /** 错误原因 */
  ErrorMessage?: string;
}

/** 字段信息 */
declare interface ColumnInfo {
  /** 字段名称 */
  Name: string;
  /** 字段类型 */
  Type: string;
  /** 字段描述 */
  Comment?: string;
  /** 字段设置 */
  FieldSetting?: string;
  /** 是否为主键 */
  IsPrimaryKey?: boolean;
  /** 字段策略 */
  DataMaskStrategyInfo?: DataMaskStrategyInfo;
  /** 字段级标签列表，仅当请求中FetchOption.FetchTags=true时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
  /** 字段关联的字典维度信息，仅当请求中FetchOption.FetchDictDimensions=true时返回，默认不返回；若该字段未关联任何字典维度则为空 */
  DictDimension?: DictDimensionInfo | null;
}

/** 通用错误信息 */
declare interface CommonFailItem {
  /** uin或者groupId */
  Item?: string;
  /** 错误信息 */
  FailReason?: string;
}

/** 通用标签信息（用于查询展示场景），适用于表标签、字段标签等各类资产标签的轻量展示，供GetTable等接口返回使用 */
declare interface CommonTagInfo {
  /** 标签ID */
  LabelId?: string;
  /** 标签名称 */
  LabelName?: string;
  /** 标签值ID，属性标签（LabelType=3）可为0 */
  LabelValueId?: string | null;
  /** 标签值，脱敏标签（LabelType=4）时可为空 */
  LabelValue?: string | null;
  /** 标签类型，取值参考LabelType枚举定义：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签 */
  Type?: number;
  /** 标签是否已删除。true表示该LabelId在meta_biz_label中查不到记录，标签已被物理删除；false（默认）表示标签仍存在 */
  Deleted?: boolean;
}

/** 计算资源接入方式信息 */
declare interface ComputeAccessInfo {
  /** 接入连接详情 */
  AccessConnectionDetail?: string;
  /** 接入方式类型。枚举值：0（未指定）、1（引擎 JDBC 连接）、2（引擎 ODBC 连接） */
  AccessType?: number;
}

/** 计算资源基本信息 */
declare interface ComputeBasicInfo {
  /** 集群类型（引擎内核类型）。枚举值：SPARK（Spark 集群）、RAY（Ray 集群）、Flink（实时集群）、DORIS（TCHouse-D 集群） */
  ClusterType?: string;
  /** 引擎 ID */
  EngineId?: string;
  /** 根据计算资源状态映射的执行可用状态。枚举值：0 不可用、1 可用 */
  ExecAvailableStatus?: number;
  /** [已废弃，请使用 ComputeResourceId]（原描述：资源 ID） */
  ResourceId?: string;
  /** 资源名称 */
  ResourceName?: string;
  /** 资源状态。枚举值：1 待创建、2 创建中、3 运行中、4 已停止、5 停止中、6 启动中、7 更新中、8 删除中、9 已删除、10 隔离中、11 已隔离、13 失败、14 续费中、15 待支付（12 未使用） */
  ResourceStatus?: number;
  /** 资源类型。枚举值：1（平台集群，仅 CPU，用于数据接入，不支持集群类型）、2（作业集群，批量作业运行）、3（交互式集群，即席分析，支持 Spark/Doris 等引擎内核，内核由 Config.ClusterType 指定）、4（实时集群，Flink 实时任务） */
  ResourceType?: number;
  /** Flink SQL 任务开关状态（仅实时集群 ClusterType=Flink 有意义；值域与 Oceanus ClusterSession.Status 对齐）。0-未指定；1-未开启；2-开启中；3-已开启（可承接 Flink SQL 查询）；4-开启失败；5-关闭中。上游筛选口径：ResourceType=4 且 ClusterType=Flink 且 FlinkSQLStatus=3 */
  FlinkSQLStatus?: number;
  /** 计算资源 ID（规范命名，替代已废弃的 ResourceId）；与 ResourceId 双写同值 */
  ComputeResourceId?: string;
  /** 计费模式。枚举值：postpaid（按量计费）、prepaid（包年包月） */
  BillType?: string;
}

/** 计算资源配置信息 */
declare interface ComputeConfig {
  /** 是否开启自动启停（默认 true） */
  AutoStartStop?: boolean;
  /** 自动停止时间（秒），开启 AutoStartStop 后生效，集群空闲超过该时长自动挂起，传引擎时按分钟换算 */
  AutoStopSeconds?: number;
  /** 集群类型（引擎内核类型），仅 ResourceType=3（交互式集群）等支持集群类型的场景生效。枚举值：SPARK（Spark 集群，默认）、RAY（Ray 集群，DLC Serverless Ray）、Flink（Flink 实时集群）、DORIS（Doris 集群，TCHouse-D）。不传默认 SPARK；平台集群（ResourceType=1）不支持此参数，列表集群类型显示为空 */
  ClusterType?: string;
  /** 计算类型：枚举值 1-CPU（默认）、2-GPU；取值 2 时需同时传 InstanceType 和 InstanceCount */
  ComputeType?: number;
  /** 扩展信息（JSON 字符串） */
  Ext?: string;
  /** GPU 机器数量，范围 [1, 50] */
  InstanceCount?: number;
  /** GPU 机器规格，如 GN10X.2XLARGE40 */
  InstanceType?: string;
  /** 是否支持机器学习：true-支持，false-不支持（默认 false） */
  MLEnabled?: boolean;
  /** 最大 CU 数（仅数据接入/数据计算型可选，最小 1，最大 256，步长 1，且 max_cu >= min_cu） */
  MaxCU?: number;
  /** 数据分析型：单实例最大并发数（可选，最小 1，最大 512，步长 1，默认 32） */
  MaxConcurrency?: number;
  /** 数据分析型: 实例个数，可选，最小 1，最大 200，步长 1 */
  MaxInstances?: number;
  /** 最小 CU 数（仅数据接入/数据计算型可选，最小 1，最大 256，步长 1） */
  MinCU?: number;
  /** 交互式集群：最小实例数 */
  MinInstances?: number;
  /** 数据分析型：单实例配额（CU，可选，最小 1，最大 256，步长 1） */
  SingleInstanceQuota?: number;
  /** 规格标识 */
  Spec?: string;
  /** 规格快照（JSON 字符串） */
  SpecSnapshot?: string;
  /** 子网 ID */
  SubnetId?: string;
  /** VPC ID */
  VpcId?: string;
  /** 计算资源id */
  BoundResourceId?: string;
  /** 已绑定的计算资源 ID（规范命名，替代已废弃的 BoundResourceId）；空表示未绑定；与 BoundResourceId 双写同值 */
  BoundComputeResourceId?: string;
  /** 可用区 */
  Zone?: string;
}

/** 控制台用户组信息（对外标准版，与内部 UserGroupRoleInfo 解耦） */
declare interface ConsoleGroupInfo {
  /** 用户组 ID */
  GroupId?: string;
  /** 用户组名称 */
  GroupName?: string;
  /** 角色列表 */
  Roles?: RoleBasicInfo[] | null;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 用户组下用户数量 */
  UserCount?: number;
  /** 用户组类型。取值为枚举数值的字符串形式："0"=控制台系统类型（包含全部user）、"1"=控制台自定义类型、"2"=工作空间系统类型、"3"=工作空间自定义类型 */
  GroupType?: string;
}

/** 控制台用户组成员信息（对外标准版，与内部 GroupUserInfo 解耦） */
declare interface ConsoleGroupUserInfo {
  /** 用户 UIN */
  UserUin?: string;
  /** 用户名 */
  UserName?: string;
  /** 昵称 */
  Nickname?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 控制台角色信息（对外标准版，与内部 Role 解耦） */
declare interface ConsoleRoleInfo {
  /** 角色基本信息 */
  BasicInfo?: RoleBasicInfo | null;
  /** 角色元信息 */
  MetaData?: RoleMetaData | null;
  /** 角色权限 */
  Permissions?: RolePermission[] | null;
}

/** 控制台用户信息（规范化，与内部 UserDetailInfo 解耦） */
declare interface ConsoleUserInfo {
  /** 用户 UIN */
  UserUin?: string;
  /** 用户名 */
  UserName?: string;
  /** 昵称 */
  Nickname?: string;
  /** 角色列表 */
  Roles?: RoleBasicInfo[] | null;
  /** 用户来源，group：用户组、user:用户 */
  UserSource?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 是否主账号 */
  IsOwner?: boolean;
  /** 0: 普通用户 1: entraId用户 */
  UserTag?: number;
  /** 是否具有 admin 权限的子账号 */
  IsAdmin?: boolean;
}

/** COS 文件事件订阅配置（Location 与 COS 桶事件投递 CKafka 的联动） */
declare interface CosEventSubscription {
  /** CKafka 实例 ID，例如 ckafka-xxxxxxxx（订阅时必填） */
  InstanceId: string;
  /** CKafka 主题名称（订阅时必填） */
  TopicName: string;
  /** 服务角色名称，例如 COSNotifyRole（订阅时必填；服务端按当前租户拼接完整 ARN） */
  RoleArn: string;
  /** COS 存储桶所在地域，例如 ap-guangzhou（订阅时必填；过渡方案，后续可能改为服务端自动解析并移除） */
  Region: string;
}

/** 创建分析空间响应（仅返回 Key，详情请调 GetAnalysisSpace） */
declare interface CreateAnalysisSpaceRsp {
  /** 新建分析空间唯一标识。请保存该值，用于后续 GetAnalysisSpace、UpdateAnalysisSpace、DeleteAnalysisSpace 及资源绑定相关接口。 */
  AnalysisSpaceId?: string;
  /** 数据资产准备状态：同步执行时为 READY，后台准备时为 PREPARING */
  PrepareStatus?: string;
}

/** 创建数据目录的响应 */
declare interface CreateCatalogRsp {
  /** 新创建的数据目录的id */
  CatalogId?: string | null;
  /** 采集任务是否正常配置：仅确认任务已持久化时为 true；未开启、创建失败或无法确认时为 false。不包含首次执行结果，目录创建结果不受该字段影响。 */
  MetaCollectTaskConfigured?: boolean;
}

/** 创建计算资源返回结果 */
declare interface CreateComputeRsp {
  /** [已废弃，请使用 ComputeResourceId] 创建成功返回的计算资源 ID；与 ComputeResourceId 双写同值 */
  ResourceId?: string;
  /** 创建成功返回的计算资源 ID（规范命名，替代已废弃的 ResourceId）；与 ResourceId 双写同值 */
  ComputeResourceId?: string;
}

/** 创建控制台用户组响应 */
declare interface CreateConsoleGroupRsp {
  /** 创建成功的用户组 ID */
  GroupId?: string;
}

/** 创建实验响应 */
declare interface CreateExperimentRsp {
  /** 创建的实验ID */
  ExperimentId?: string;
}

/** 创建文件夹回包 */
declare interface CreateFolderRsp {
  /** 文件夹 ID */
  FolderId?: string;
}

/** 创建模型返回数据 */
declare interface CreateModelRsp {
  /** 模型信息 */
  Model?: ModelInfo;
}

/** 创建模型版本返回 */
declare interface CreateModelVersionRsp {
  /** 创建成功 */
  Created?: boolean;
}

/** 创建定时任务响应 */
declare interface CreateScheduledTaskRsp {
  /** 创建的任务详情 */
  Task?: ScheduledTaskDetail;
}

/** 创建schema的响应 */
declare interface CreateSchemaRsp {
  /** schema信息 */
  Schema?: Schema | null;
}

/** 创建标签入参（CreateTags 接口 Tags 列表的元素） */
declare interface CreateTagInfo {
  /** 标签名称（必填，最大长度255） */
  Name: string;
  /** 标签描述（可选，最大长度1000） */
  Description?: string;
  /** 管控状态（可选，默认为 1 未管控）枚举值：1：UNCONTROLLED：未管控2：SYSTEM_CONTROLLED：系统定义已管控3：CUSTOMER_CONTROLLED：用户自定义已管控 */
  Control?: number;
  /** 标签值列表（可选）；Type=4（脱敏标签）时非必填 */
  TagValues?: CreateTagValueInfo[];
  /** 标签类型枚举值：1：治理标签2：自定义标签3：属性标签4：脱敏标签 */
  Type?: number;
  /** 标签来源类型枚举值：1：系统标签2：自定义标签 */
  SourceType?: number;
  /** 安全规范类型列表，仅对脱敏标签（Type=4）有效枚举值：PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA */
  SecurityTypes?: string[];
  /** 关联的脱敏策略ID（仅当 Type=4 脱敏标签时有效，可空）。空字符串=不关联策略，仅创建标签 */
  PolicyId?: string;
  /** 关联调用方的工作空间ID（仅当 PolicyId 非空时有效） */
  PolicyBindingWorkspaceId?: string;
}

/** 创建标签单条结果 */
declare interface CreateTagResultItem {
  /** 标签名称（回填请求入参 Tags[].Name） */
  TagName?: string;
  /** 标签 ID；Result=1 时非 0，Result=2 时为 0 */
  TagId?: string;
  /** 处理结果状态码；1-成功（含同名复用），2-失败 */
  Result?: number;
  /** 是否本次新增；true-本次新建，false-同名已存在复用 */
  IsNewAdd?: boolean;
  /** 失败错误码（Result=2 时非空） */
  ErrorCode?: string;
  /** 失败错误文案（Result=2 时非空） */
  ErrorMessage?: string;
  /** 该标签下的标签值创建结果（顺序与请求 Tags[i].TagValues[] 对应） */
  TagValues?: CreateTagValueResultItem[];
}

/** 创建标签值入参（CreateTagValues 接口 TagValues 列表的元素） */
declare interface CreateTagValueInfo {
  /** 标签值内容（必填） */
  TagValue: string;
  /** 标签值权重（可选，正整数，默认为 1）；值越小排序越靠前；不传或传入小于等于 0 的值时自动取默认值 1 */
  Weight?: number;
}

/** 创建标签值单条结果 */
declare interface CreateTagValueResultItem {
  /** 标签值内容（回填请求入参 TagValues[].TagValue） */
  TagValue?: string;
  /** 标签值 ID；Result=1 时非 0，Result=2 时为 0 */
  TagValueId?: string;
  /** 处理结果状态码；1-成功，2-失败 */
  Result?: number;
  /** 是否本次新增；true-本次新建，false-已存在复用 */
  IsNewAdd?: boolean;
  /** 失败错误码（Result=2 时非空） */
  ErrorCode?: string;
  /** 失败错误文案（Result=2 时非空） */
  ErrorMessage?: string;
}

/** 创建标签响应 */
declare interface CreateTagsRsp {
  /** 响应消息 */
  Message?: string;
  /** 创建成功的标签ID列表 */
  TagIds?: string[];
  /** 标签与标签值的关联关系列表 */
  Tags?: TagIdRelation[];
  /** 每个标签的创建结果（顺序与请求 Tags[] 一一对应） */
  Items?: CreateTagResultItem[] | null;
}

/** 创建模型返回数据 */
declare interface CreateVolumeRsp {
  /** 数据卷信息 */
  Volume?: Volume;
}

/** CreateWorkflowRsp */
declare interface CreateWorkflowRsp {
  /** 工作流ID */
  WorkflowId?: string | null;
}

/** 创建工作空间角色结果 */
declare interface CreateWorkspaceRoleResult {
  /** 角色id */
  RoleId?: string;
  /** 创建工作空间角色是否成功 */
  Status?: boolean | null;
}

/** 创建工作空间响应 */
declare interface CreateWorkspaceRsp {
  /** 创建成功的工作空间ID */
  WorkspaceId?: string;
}

/** 用户组脱敏规则，描述某个用户组对应的脱敏方法 */
declare interface DataMaskGroup {
  /** 工作组 ID，对应 WeData 用户组 ID，必填，字符串类型。示例值："17738042827013749" */
  GroupId: string;
  /** 脱敏方法（策略类型），必填，直接透传给 DLC。合法值：MASK_SHOW_FIRST_4（保留前四个字符）、MASK_SHOW_LAST_4（保留后四个字符）、MASK_HASH（哈希脱敏）、MASK_DATE_SHOW_YEAR（日期脱敏保留年份）、MASK_NULL（置为 NULL）、MASK_DEFAULT（默认值脱敏） */
  StrategyType: string;
  /** 用户组名称 */
  GroupName?: string;
}

/** 脱敏策略绑定的敏感标签（精简视图）。相比通用 CommonTagInfo，仅保留策略视角下必要的三字段，避免序列化冗余。Type 固定为 4（DESENSITIZATION_LABEL 脱敏标签） */
declare interface DataMaskLabelInfo {
  /** 敏感标签 ID，对应 catalog-manager meta_biz_label.id */
  LabelId?: string;
  /** 敏感标签名称，对应 catalog-manager meta_biz_label.name */
  LabelName?: string;
  /** 标签类型，固定值 4（DESENSITIZATION_LABEL 脱敏标签）。参考 enum LabelType：1=业务标签、2=技术标签、3=分类标签、4=脱敏标签 */
  Type?: number;
}

/** 创建脱敏策略时的策略信息 */
declare interface DataMaskStrategyInfo {
  /** 策略名称，必填，长度 1~128 字符，同一项目下唯一 */
  StrategyName: string | null;
  /** 用户组脱敏规则列表，必填，至少包含一条规则。每条规则描述某个用户组对应的脱敏方法 */
  Groups: DataMaskGroup[] | null;
  /** 策略类型，必填，直接透传给 DLC。合法值：MASK_SHOW_FIRST_4（保留前四个字符）、MASK_SHOW_LAST_4（保留后四个字符）、MASK_HASH（哈希脱敏）、MASK_DATE_SHOW_YEAR（日期脱敏保留年份）、MASK_NULL（置为 NULL）、MASK_DEFAULT（默认值脱敏） */
  StrategyType?: string | null;
  /** 策略描述，可选，最大 512 字符 */
  StrategyDesc?: string | null;
  /** 策略ID */
  StrategyId?: string;
  /** 该脱敏策略当前绑定的敏感标签列表。使用场景：表详情弹窗回显“此策略关联了哪些敏感标签”，前端可 hover 展示。数据源：catalog-manager 域 meta_label_mask_policy_rel JOIN meta_biz_label，按 policy_id 反查。未关联任何敏感标签时为空数组。前置条件：仅当所在 ColumnInfo.DataMaskStrategyInfo 非空时才有查询意义。 */
  Labels?: DataMaskLabelInfo[] | null;
}

/** 删除分析空间响应 */
declare interface DeleteAnalysisSpaceRsp {
  /** 已删除的分析空间唯一标识，与请求中的 AnalysisSpaceId 一致。 */
  AnalysisSpaceId?: string;
  /** 是否删除成功 */
  Status?: boolean;
}

/** 删除数据目录描述的响应 */
declare interface DeleteCatalogRsp {
  /** 操作结果 */
  Result?: boolean | null;
}

/** 删除计算资源返回结果 */
declare interface DeleteComputeRsp {
  /** 是否存在运行中的任务（强制删除场景下返回） */
  HasRunningTasks?: boolean;
  /** 操作是否成功 */
  Status?: boolean;
}

/** 删除控制台用户组响应 */
declare interface DeleteConsoleGroupsRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 文件删除结果 */
declare interface DeleteFileResult {
  /** 被删除的文件 ID */
  FileId?: string | null;
  /** 删除是否成功 */
  Status?: boolean | null;
}

/** 删除文件夹回包 */
declare interface DeleteFolderRsp {
  /** 删除文件夹状态 */
  Status?: boolean;
}

/** 删除存储位置响应 */
declare interface DeleteLocationRsp {
  /** 是否成功删除 */
  Deleted?: boolean;
}

/** 删除模型结果 */
declare interface DeleteModelRsp {
  /** 是否删除成功 */
  Result?: boolean;
}

/** 删除SQL脚本响应 */
declare interface DeleteQueryRsp {
  /** SQL脚本ID */
  QueryId?: string;
  /** 操作状态：true(成功) 或 false(失败) */
  Status?: boolean;
}

/** 删除定时任务响应 */
declare interface DeleteScheduledTaskRsp {
  /** 删除是否成功 */
  Status?: boolean;
}

/** 删除Schema的响应 */
declare interface DeleteSchemaRsp {
  /** 操作结果 */
  Result?: boolean | null;
}

/** 删除table的响应 */
declare interface DeleteTableRsp {
  /** 操作结果 */
  Result?: boolean | null;
}

/** 删除标签响应 */
declare interface DeleteTagsRsp {
  /** 响应消息 */
  Message?: string;
  /** 物理删除成功的标签ID列表（治理标签转换为自定义标签，不在此列表中） */
  TagIds?: string[];
}

/** 删除view的响应 */
declare interface DeleteViewRsp {
  /** 操作结果 */
  Result?: boolean | null;
}

/** 删除模型结果 */
declare interface DeleteVolumeRsp {
  /** 是否删除成功 */
  Result?: boolean;
}

/** DeleteWorkflowRsp */
declare interface DeleteWorkflowRsp {
  /** 删除状态，true 表示成功 */
  Status?: boolean | null;
}

/** 删除工作空间角色结果 */
declare interface DeleteWorkspaceRoleResult {
  /** 删除工作空间角色是否成功 */
  Status?: boolean;
}

/** 删除工作空间响应 */
declare interface DeleteWorkspaceRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 任务依赖简要信息 */
declare interface DependOnBrief {
  /** 任务ID，可通过 ListWorkflowTasks 获取 */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
}

/** 字段关联的字典维度信息，仅返回类型为DICT（字典维度）的维度关联 */
declare interface DictDimensionInfo {
  /** 关联的标准字典代码ID */
  DictCodeId?: string;
  /** 字典项列表（key-value映射） */
  DictItems?: DictItem[] | null;
}

/** 字典项（key-value映射） */
declare interface DictItem {
  /** 字典键 */
  Key?: string;
  /** 字典值 */
  Value?: string;
}

/** 字典项 */
declare interface DictItemVO {
  /** 字典键 */
  Key?: string | null;
  /** 字典值 */
  Value?: string | null;
}

/** 维度来源绑定。一个维度可关联多个表/逻辑视图字段，每条绑定描述该来源下的字段信息；物理表和逻辑视图均支持多个、可混合。多来源必须在同一个目录（catalog）下，数据源与目录来源统一取顶层 DimensionVO 对应字段 */
declare interface DimensionSourceVO {
  /** 绑定记录 ID */
  Id?: string | null;
  /** 来源类型：0-数据表 1-逻辑视图 */
  SourceCategory?: number | null;
  /** 来源表信息（SourceCategory=0 时有值），含库名/表名/catalog */
  Source?: SourceVO | null;
  /** 逻辑视图 ID（SourceCategory=1 时有值） */
  LogicalViewId?: string | null;
  /** 逻辑视图名称（SourceCategory=1 时有值） */
  LogicalViewName?: string | null;
  /** 该来源下的维度字段名（各来源的列名可以不同） */
  ColName?: string | null;
  /** 该来源下的字段类型 */
  ColType?: string | null;
  /** 该来源下的字段描述 */
  ColDesc?: string | null;
  /** 该来源下的虚拟字段表达式；非空即虚拟字段；多来源限定同一目录，数据源/目录来源见顶层 DimensionVO 对应字段 */
  Expression?: string | null;
  /** 该来源下是否分区字段 */
  PartitionCol?: boolean | null;
  /** 是否主绑定：字典取值来源、旧协议单值字段（ColName、Source）的取值来源；SourceList 中恰有一条为 true */
  PrimaryBinding?: boolean | null;
}

/** 维度类型参数 */
declare interface DimensionTypeParamVO {
  /** 时间单位: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW */
  WindowUnit?: number | null;
  /** 时间格式 */
  TimeFormat?: string | null;
  /** 时间精度: 1-YEAR 2-MONTH 3-DAY 4-HOUR 5-MINUTE 6-SECOND 7-MILLISECOND 8-WEEK 9-QUARTER -999-UNKNOW */
  TimePrecision?: number | null;
  /** 字典表ID */
  DictCodeId?: string | null;
  /** 是否开始时间 */
  IsStart?: boolean | null;
  /** 是否结束时间 */
  IsEnd?: boolean | null;
  /** 字典项列表 */
  DictItems?: DictItemVO[] | null;
}

/** 节点关系 */
declare interface EdgeRelationVO {
  /** 来源字段名 */
  SourceNodeColName?: string | null;
  /** 目标字段名 */
  TargetNodeColName?: string | null;
  /** 关系类型 */
  RelationType?: string | null;
}

/** 节点连接 */
declare interface EdgeVO {
  /** 连接ID */
  EdgeId?: string | null;
  /** 来源节点ID */
  SourceNodeId?: string | null;
  /** 来源handle */
  SourceHandle?: string | null;
  /** 目标节点ID */
  TargetNodeId?: string | null;
  /** 目标handle */
  TargetHandle?: string | null;
  /** 关系列表 */
  EdgeRelationList?: EdgeRelationVO[] | null;
  /** 连接类型 */
  EdgeType?: string | null;
  /** join别名（YAML模型中joins[].name物化到edge的值；本体关系join_ref.name按此引用。非YAML创建或未命名时为空串） */
  JoinName?: string | null;
  /** join描述（YAML模型中joins[].description物化到edge的值，可为空串） */
  JoinDescription?: string | null;
}

/** 实体类型元数据 */
declare interface EntityTypeMeta {
  /** 实体类型，参考 ListEntityTypeMetas 返回值为准 */
  EntityType?: string;
  /** 显示名称 */
  DisplayName?: string;
}

/** 实验标签（调用方自定义的 key/value 键值对，非数据资产标签） */
declare interface ExperimentTag {
  /** 标签键（调用方自定义，系统保留 key 会被忽略） */
  Key?: string;
  /** 标签值（调用方自定义） */
  Value?: string;
}

/** ExportYaml响应 */
declare interface ExportYamlRsp {
  /** YAML */
  YamlContent?: string;
  /** 类型 */
  AssetType?: string;
  /** 名称 */
  AssetName?: string;
}

/** 表达式字段 */
declare interface ExpressionVO {
  /** 字段名 */
  ColName?: string | null;
  /** 字段类型 */
  ColType?: string | null;
  /** 表达式 */
  Expression?: string | null;
}

/** FeatureLookup */
declare interface FeatureLookup {
  /** 特征表全名（必填，三段式：catalog.schema.table_name），可通过 ListCatalogs、ListSchemas、ListTables 接口获取 */
  TableName?: string;
  /** 关联键（必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；事实表中用于 join 特征表 primary key 的列名；事实表与特征表 PK 列名一致时填一个，不一致时数量需与特征表 PK 一致 */
  LookupKey?: string[];
  /** 时间戳关联键（可选，TimeSeries 特征表 / point-in-time join 时必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；时序预测场景下若不指定，运行时默认使用事实表的 TimestampColumn */
  TimestampLookupKey?: string;
  /** 特征列名列表，列名可通过 GetTable 接口获取（返回 Table.Columns[].Name） */
  FeatureNames?: string[];
}

/** 特征表定义 */
declare interface FeatureTable {
  /** 表名称 */
  Name?: string;
  /** 全称 */
  FullName?: string;
  /** 资产描述 */
  Comment?: string | null;
  /** 数据库名称 */
  DatabaseName?: string | null;
  /** 修改时间，iso8601格式 */
  ModifiedTime?: string | null;
  /** 创建时间，iso8601格式 */
  CreateTime?: string | null;
  /** 标签 */
  Tags?: Tag[] | null;
  /** 责任人 */
  Owner?: Owner | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 资产ID */
  AssetGuid?: string | null;
}

/** catalog特征表详情 */
declare interface FeatureTableDetail {
  /** 特征表主键字段列表 */
  PrimaryKeys?: string[];
  /** 特征表时间戳字段名称 */
  TimestampField?: string;
  /** 在线特征表对应的来源表名称（离线表） */
  SourceTableName?: string;
  /** 在线特征表关联的工作流ID */
  WorkflowId?: string;
  /** 离线特征表对应生成的在线特征表名称 */
  OnlineTableName?: string;
  /** 离线特征表对应生成的在线特征表类型，取值：TENCENT_POSTGRESQL | REDIS），缺省 TENCENT_POSTGRESQL */
  OnlineTableType?: string;
  /** 离线特征表对应生成的在线特征表ConnectionId */
  ConnectionId?: string;
}

/** 数据获取选项，用于get/list请求中控制响应返回哪些额外内容 */
declare interface FetchOption {
  /** 是否在响应中返回权限列表，默认false */
  FetchPermissions?: boolean;
  /** 是否获取特征表详情，当AssetType为TABLE时有效 */
  FetchFeatureTableDetail?: boolean;
  /** 按权限过滤，传入权限列表，仅返回当前用户拥有指定权限的实体。例如传入["SELECT_TABLE"]则仅返回当前用户有SELECT_TABLE权限的实体。只对list接口生效，为空时不进行权限过滤 */
  FilterPermissions?: string[];
  /** 是否在响应中返回负责人信息。不传或为true时返回负责人信息（默认返回），显式传false时不返回 */
  FetchOwners?: boolean;
  /** 是否将用户Uin转换为用户名(userName)。影响范围：Audit中的CreatorName/LastModifierName、MetaOwner中的OwnerName。不传或为true时执行转换（默认转换），显式传false时不转换 */
  FetchUserInfo?: boolean;
  /** 是否返回字段脱敏策略信息，默认不返回，传true则会查询表字段对应的字段脱敏策略信息 */
  FetchMask?: boolean;
  /** 是否返回标签信息，默认不返回。传true时，GetTable/ListTables/GetCatalog/ListCatalogs/GetSchema/ListSchemas/GetView/ListViews/GetFunction/ListFunctions/GetVolume/ListVolumes/GetModel/ListModels等接口会在对应实体中返回标签（Tags）字段 */
  FetchTags?: boolean;
  /** 是否返回字段关联的字典维度信息，默认不传，不返回 */
  FetchDimensions?: boolean;
  /** 是否获取tclake表的snapshots文件信息（文件大小、文件数量、最后修改时间）各接口默认行为不同：GetTable：不传或未设置时默认获取（true），显式传 false 时跳过GetTables：不传或未设置时默认不获取（false），显式传 true 时获取；获取会显著增加接口耗时 */
  FetchTableFilesInfo?: boolean;
}

/** 统一搜索字段信息 */
declare interface FieldInfo {
  /** 字段名称 */
  Name?: string;
  /** 字段描述 */
  Comment?: string;
  /** 字段类型 */
  Type?: string;
  /** 语言类型 */
  Lang?: string;
  /** 字段内容或代码片段 */
  Content?: string;
  /** 字段采样值 */
  SampleValues?: string[];
}

/** 字段级标签信息，用于资产打标时指定字段维度的标签（入参+出参共用） */
declare interface FieldTagInfo {
  /** 字段名称（必填）；清除标记场景（LabelId=-1）下为待清除字段名 */
  FieldName: string;
  /** 标签ID特殊值：-1 表示「清除标记」，仅在 BatchAttachAssetTag 接口中生效：服务端会清除该 FieldName 下所有已有字段标签。使用 -1 时 FieldName 必填，其余字段可留空。 */
  LabelId?: string;
  /** 标签名称（可选） */
  LabelName?: string;
  /** 标签类型枚举值：1：GOVERNANCE_LABEL：治理标签2：CUSTOM_LABEL：自定义标签3：PROPERTY_LABEL：属性标签4：DESENSITIZATION_LABEL：脱敏标签字段打标规则：非脱敏标签（1/2/3）时 LabelValue 必填；脱敏标签（4）时 LabelValue 可为空 */
  LabelType?: number;
  /** 字段类型（可选），如 string、int、bigint 等 */
  FieldType?: string;
  /** 标签值ID（可选）；非脱敏标签（LabelType!=4）建议填充；属性标签（LabelType=3）可为0；脱敏标签（LabelType=4）及清除标记（LabelId=-1）场景可留空 */
  LabelValueId?: string;
  /** 标签值；非脱敏标签（LabelType!=4）必填，例如治理/自定义/属性标签均需携带业务语义值；脱敏标签（LabelType=4）及清除标记（LabelId=-1）场景可为空 */
  LabelValue?: string;
}

/** 文件到达触发信息 */
declare interface FileArrivalConfig {
  /** 运行命中的文件所在COS桶名举例：dlc-sh-store-139153****入参不填，如果填写则忽略； */
  CosBucket?: string | null;
  /** 运行命中的文件所在COS地域举例：ap-shanghai入参不填，如果填写则忽略； */
  CosRegion?: string | null;
  /** 文件存储路径举例：cosn://dlc-sh-store-139153***test/ */
  FileStoragePath?: string | null;
  /** 文件名匹配规则举例：空: 当前监听范围内的全部文件*.csv: 任意以 .csv 结尾的文件名orders_*.csv: orders_ 开头且以 .csv 结尾的文件名orders.csv: 精确匹配 orders.csv */
  FileNamePattern?: string | null;
  /** 是否包含子目录默认值：false是否递归匹配子目录，默认 false */
  Recursive?: boolean | null;
  /** 最小触发间隔时间参数格式：数字默认值：300单位：秒；默认 300秒（5 分钟）；60-86400 秒（1–1440 分钟）；两次触发之间的最小间隔。期间内到达的文件，需等待该时间结束后才会触发运行。 */
  MinTriggerIntervalTime?: string | null;
  /** 批次等待时间参数格式：数字默认值：120单位：秒；默认 120秒（2 分钟）；60-3600 秒（1–60 分钟）；文件到达后等待该时长才触发运行。若等待期间再次有新文件到达，则重新开始计时。 */
  BatchWaitTime?: string | null;
}

/** 文件运行配置 */
declare interface FileConfig {
  /** 高级运行参数，变量替换用，map-json String,String */
  Params?: string | null;
  /** 执行资源 ID。来源：ListComputeResources 接口返回的 ResourceId */
  ResourceId?: string | null;
  /** 默认 catalog */
  DefaultCatalog?: string | null;
  /** 默认 schema */
  DefaultSchema?: string | null;
  /** 高级配置，JSON 字符串 */
  AdvanceConfig?: string | null;
  /** 扩展参数，JSON 字符串 */
  ExtraParams?: string | null;
  /** Notebook 交互控件定义，JSON 字符串 */
  Widgets?: string | null;
  /** 各单元格输出配置。仅 Get 出参返回，入参忽略 */
  OutputConf?: FileOutputConf[];
  /** SQL脚本语法标记 */
  SqlSyntax?: string | null;
  /** 平台集群id */
  ClusterId?: string | null;
  /** 默认 Catalog 的来源类型，用于区分默认 Catalog 属于哪一套 Catalog 体系，可选。长度上限 32。取值：METALAKE - TC Catalog（元数据湖 Catalog）；SETATS - Setats Catalog。空值/非法值时后端读取兜底为 METALAKE。 */
  DefaultCatalogSource?: string | null;
}

/** 文件详情 */
declare interface FileInfo {
  /** 主账号 AppId */
  AppId?: string | null;
  /** 工作空间 ID */
  WorkspaceId?: string | null;
  /** 文件 ID */
  FileId?: string | null;
  /** 文件名，含后缀 */
  FileName?: string | null;
  /** 文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType */
  FileType?: string | null;
  /** 文件在工作空间中的完整路径，以 / 开头，如 /etl/daily/demo.ipynb */
  Path?: string | null;
  /** 文件运行配置 */
  FileConfig?: FileConfig;
  /** 绑定的 BundleId */
  BundleId?: string | null;
  /** 绑定的 BundleInfo，JSON 字符串 */
  BundleInfo?: string | null;
  /** 文件状态。active=正常，deleted=已删除 */
  Status?: string | null;
  /** 文件负责人用户名 */
  OwnerUserName?: string | null;
  /** 创建人子账号 Uin */
  CreateUserUin?: string | null;
  /** 最近更新人子账号 Uin */
  UpdateUserUin?: string | null;
  /** 创建时间，毫秒级时间戳 */
  CreateTime?: string | null;
  /** 最近更新时间，毫秒级时间戳 */
  UpdateTime?: string | null;
  /** 文件存储信息。仅当请求 IncludeContent=true 时返回内容 */
  Storage?: FileStorage;
  /** 当前调用方对该文件的权限点列表 */
  Permissions?: string | null;
  /** 是否已发布 */
  ReleaseStatus?: boolean | null;
  /** 资源模式。1=分布式，2=单节点 */
  ResourceMode?: number | null;
  /** ZIP 异步创建时透传 Workspace 作业信息；普通同步创建或其他复用该返回结构的接口不设置该字段 */
  AsyncOperation?: AsyncOperation | null;
  /** 脚本版本ID */
  VersionId?: string | null;
}

/** 文件元数据 */
declare interface FileMeta {
  /** 文件id */
  FileId?: string;
  /** 文件/文件夹名称 */
  FileName?: string;
  /** 文件类型 */
  FileType?: string;
  /** 创建时间，毫秒秒级时间戳参数格式：时间戳 */
  CreateTime?: string;
  /** 更新时间参数格式：时间戳字符串 */
  UpdateTime?: string;
  /** acl权限类型 */
  AllowActions?: string[];
  /** 是否收藏 */
  IsFavorite?: boolean;
  /** 文件path */
  PathName?: string;
  /** 是否系统创建 */
  IsSystemGenerated?: boolean;
}

/** 文件节点 */
declare interface FileNode {
  /** 当前节点 */
  Node?: FileMeta;
  /** 父节点 */
  Parent?: FileMeta;
  /** 创建人 */
  Creator?: UserInfo;
  /** 拥有者 */
  Owner?: UserInfo;
  /** 节点类型 */
  NodeType?: string;
  /** 原始路径 */
  OriginPath?: string;
  /** 回收时间 */
  DeleteTime?: string;
  /** 文件git配置 */
  GitConfig?: GitRepoConfig | null;
}

/** Notebook/Python单元格输出配置 */
declare interface FileOutputConf {
  /** 单元格 ID */
  CellId?: string | null;
  /** Dashboard 图表配置，JSON 字符串 */
  DashboardConf?: string | null;
  /** 执行结果文件的预签名下载链接 */
  OutputPath?: string | null;
}

/** 文件存储 */
declare interface FileStorage {
  /** 存储类型 */
  StorageType?: number;
  /** 存储路径 */
  StoragePath?: string;
  /** 文件内容 */
  Content?: string;
}

/** 文件夹定位器 */
declare interface FolderLocator {
  /** 节点id */
  FolderId?: string;
  /** 节点path */
  PathName?: string;
}

/** 代码片段 */
declare interface Fragment {
  /** 字段名称 */
  Name?: string;
  /** 字段类型 */
  Type?: string;
  /** 表字段描述 */
  Comment?: string;
  /** 片段内容 */
  Content?: string;
  /** 片段语言 */
  Lang?: string;
}

/** 函数详情 */
declare interface FunctionInfo {
  /** 函数名 */
  Name?: string;
  /** 函数类型，取值如JAVA、SCALA、PYTHON、SQL等 */
  FunctionType?: string;
  /** 引擎类型，取值如SPARK、HIVE、PRESTO等 */
  EngineType?: string;
  /** 类名 */
  ClassName?: string;
  /** 函数依赖的资源 */
  Resources?: FunctionResource[];
  /** 描述 */
  Comment?: string;
  /** 属性 */
  Properties?: KVPair[];
  /** 审计信息 */
  Audit?: Audit;
  /** owner信息 */
  MetaOwner?: MetaOwner;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回 */
  Tags?: CommonTagInfo[];
}

/** 函数资源 */
declare interface FunctionResource {
  /** 资源类型，取值如file(文件)、jar(jar包)、archive(归档文件)等 */
  ResourceType?: string;
  /** 资源路径 */
  Uri?: string;
}

/** 获取分析空间详情响应（仅基础信息，不含资源列表）。资源列表请调 ListAnalysisSpaceResources。 */
declare interface GetAnalysisSpaceRsp {
  /** 分析空间唯一标识。由 CreateAnalysisSpace 创建成功后返回；也可从 ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。 */
  AnalysisSpaceId?: string;
  /** 分析空间名称 */
  Name?: string;
  /** 分析空间描述（可能为空串） */
  Description?: string;
  /** 创建人 UIN */
  CreateUserUin?: string;
  /** 创建时间，毫秒级 Unix 时间戳（如 1784616382163） */
  CreateTime?: string;
  /** 最近修改人 UIN */
  UpdateUserUin?: string;
  /** 最近修改时间，毫秒级 Unix 时间戳（如 1784616382163） */
  ModifyTime?: string;
  /** 示例问题列表（无示例问题时为空数组 []） */
  ExampleQuestions?: string[];
  /** 当前用户对该分析空间的权限信息（仅供 UI 展示，非鉴权依据）。权限服务异常时为 null，前端应按最小权限兜底 */
  PermissionInfo?: AnalysisSpacePermissionInfo;
  /** 绑定的私有知识库 ID（只要分析空间存在，此字段一定非空） */
  KbId?: string;
  /** 分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景） */
  SpaceType?: number;
  /** 计算资源id */
  ComputeResourceId?: string;
  /** 计算资源id类型（SPARK/DORIS） */
  ClusterType?: string;
  /** 嵌出页首页图片 URL（华莱士嵌出界面优化需求）；空串表示未设置。DB 直读，展示在嵌出页首页中部品牌图区。 */
  HomepageImage?: string | null;
  /** 嵌出页首页欢迎语（华莱士嵌出界面优化需求）；空串表示未设置（首页不展示）。DB 直读，展示在嵌出页首页顶部标题下方；建议 ≤ 30 字。 */
  WelcomeMessage?: string | null;
  /** sql是否展示（1-展示，0-不展示），默认1 */
  ShowSql?: number | null;
  /** 负责人名称 */
  OwnerName?: string | null;
  /** 用户头像 */
  Avatar?: string | null;
  /** 健康度汇总（2026-11）；HealthStatus=UNCHECKED 表示从未成功检查过或结果已过期。 */
  Health?: AnalysisAgentHealth;
  /** 数据资产准备状态：READY（就绪）/ PREPARING（准备中，不能对话、不能再次编辑资源）/ FAILED（准备失败，资源已回滚到提交前） */
  PrepareStatus?: string;
  /** 最近一次准备失败的原因，仅 FAILED 时有值 */
  PrepareError?: string;
  /** 分析报告偏好：TRACEABLE=分析溯源，PRESENTATION=汇报与分享。 */
  ReportStyle?: string;
}

/** 根据资产查询标签响应 */
declare interface GetAssetTagsRsp {
  /** 资产标签查询结果列表 */
  Items?: AssetTagsResult[];
  /** 总数 */
  TotalCount?: number;
}

/** 获取数据目录详情的响应 */
declare interface GetCatalogRsp {
  /** catalog详情 */
  Catalog?: Catalog | null;
}

/** 查询计算资源详情返回结果 */
declare interface GetComputeRsp {
  /** 接入信息列表 */
  AccessInfos?: ComputeAccessInfo[];
  /** 基本信息 */
  BasicInfo?: ComputeBasicInfo | null;
  /** 计费模式。枚举值：postpaid（按量计费）、prepaid（包年包月） */
  BillType?: string;
  /** 资源能力列表：当前调用者对该计算资源拥有的操作能力，由平台 ACL 权限按最高档位收敛后返回。取值：read（查看资源）、read1（备用查看标识，历史兼容字段，始终与 read 成对返回、语义相同且无独立业务含义，调用方按 read 判断即可）、edit（编辑资源配置）、delete（删除资源）、manage（管理资源，含授权、变配与绑定）、run（启动资源）、stop（停止资源）、use（使用资源提交任务）。返回规则：MANAGE 档返回 read/read1/delete/edit/manage/run/stop/use 共 8 项；EDIT 档返回 read/read1/edit/run/stop/use；USE 档返回 read/read1/use；VIEW 档返回 read/read1；无查看权限时 GetCompute 直接返回权限错误，不返回空列表 */
  Capabilities?: string[];
  /** 创建时间，Unix 时间戳（毫秒） */
  CreateTime?: string;
  /** 创建者 */
  Creator?: string;
  /** 描述信息 */
  Description?: string;
  /** 引擎 ID */
  EngineId?: string;
  /** 引擎地域 */
  EngineRegion?: string;
  /** 到期时间，Unix 时间戳（毫秒） */
  ExpirationTime?: string;
  /** 付费信息 */
  PayInfo?: PayInfoOpenAPI | null;
  /** 资源配置信息 */
  ResourceConfig?: ComputeConfig | null;
  /** 更新时间，Unix 时间戳（毫秒） */
  UpdateTime?: string;
}

/** 获取文件内容响应 */
declare interface GetFileContentRsp {
  /** 文件ID；按 FilePath 查询时回显解析结果，便于调用方缓存 */
  FileId?: string;
  /** 文件名，不含路径 */
  FileName?: string;
  /** 文件全路径 */
  FilePath?: string;
  /** 文件类型，参考 ListEntityTypeMetas 返回值为准 */
  FileType?: string;
  /** 文件大小，字节 */
  FileSize?: string;
  /** 文件内容，base64 编码 */
  Content?: string;
  /** 内容编码方式，当前固定 base64 */
  ContentEncoding?: string;
}

/** 获取文件夹回包 */
declare interface GetFolderRsp {
  /** 文件夹信息 */
  Folder?: FileNode;
}

/** 查询存储位置详情响应 */
declare interface GetLocationRsp {
  /** 存储位置详情 */
  Location?: LocationInfo;
  /** COS 文件事件订阅明细（未订阅时为空） */
  FileEventSubscription?: CosEventSubscription;
}

/** 获取模型结果 */
declare interface GetModelRsp {
  /** 模型详情 */
  Model?: ModelInfo;
}

/** 获取模型版本结果 */
declare interface GetModelVersionRsp {
  /** 模型详情 */
  ModelVersion?: ModelVersionInfo;
}

/** 获取SQL脚本运行记录结果返回 */
declare interface GetQueryRunRsp {
  /** 执行内容 */
  Content?: string;
  /** 执行耗时(毫秒) */
  CostTime?: string;
  /** 执行开始时间 */
  CreateTime?: string;
  /** 结果数据 */
  Data?: string;
  /** 结果文件路径 */
  ResultFilePath?: string;
  /** 结果字段列表 */
  ResultSchema?: QueryResultColumn[];
  /** 结果总行数 */
  TotalCount?: string;
  /** Dashboard 配置 */
  DashboardConf?: string | null;
}

/** 获取schema详情的响应 */
declare interface GetSchemaRsp {
  /** schema详情 */
  Schema?: Schema | null;
}

/** GetSemanticModel响应V4 */
declare interface GetSemanticModelRsp {
  /** 语义模型详情 */
  Model?: SemanticModelVO | null;
}

/** 查询会话任务状态响应 */
declare interface GetSessionStatusRsp {
  /** 结果列表，与请求 Items 顺序一致 */
  Items?: SessionStatusItem[];
}

/** 获取table详情的响应 */
declare interface GetTableRsp {
  /** table详情 */
  Table?: TableInfo | null;
}

/** 批量获取表元数据响应 */
declare interface GetTablesRsp {
  /** 表信息列表。注意：仅返回当前workspace有权限的catalog下的表，无权限的表会被静默跳过 */
  Items?: TableInfo[] | null;
}

/** 批量查询标签名称和值响应 */
declare interface GetTagsRsp {
  /** 响应消息 */
  Message?: string;
  /** 标签信息结果列表，与请求 QueryItems 保持顺序对应 */
  Items?: TagInfoResult[];
}

/** 获取view详情的响应 */
declare interface GetViewRsp {
  /** view详情 */
  View?: ViewInfo | null;
}

/** volume返回详情 */
declare interface GetVolumeRsp {
  /** volume详情 */
  Volume?: Volume;
}

/** GetWorkflowRsp */
declare interface GetWorkflowRsp {
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 工作流基本信息 */
  BaseInfo?: WorkflowBaseInfoDetail | null;
  /** 工作流调度配置 */
  Trigger?: WorkflowTriggerConfiguration[] | null;
  /** 工作流参数列表 参数名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=> */
  ParamList?: ParamInfo[] | null;
  /** 标签 标签名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=> */
  LabelList?: LabelBrief[] | null;
  /** 工作流告警配置 */
  Alarm?: AlarmBrief | null;
  /** 监控指标配置 */
  MonitorMetric?: MonitorMetricBrief | null;
  /** 工作流高级设置 */
  AdvanceConfig?: WorkflowAdvanceConfig | null;
  /** 工作流任务列表 */
  TaskList?: WorkflowTask[] | null;
  /** 工作流绑定的 Bundle唯一标识，未绑定时为空 */
  BundleId?: string | null;
  /** Bundle信息 */
  BundleInfo?: string | null;
  /** Git配置ID */
  GitConfigId?: string | null;
  /** Git分支信息 */
  GitBranch?: string | null;
}

/** 查询工作流运行详情响应。 */
declare interface GetWorkflowRunRsp {
  /** 工作流运行信息 */
  WorkflowRun?: WorkflowRun | null;
}

/** GetWorkflowTaskRunRsp */
declare interface GetWorkflowTaskRunRsp {
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务运行ID */
  WorkflowTaskRunId?: string | null;
  /** 运行状态。取值参考工作流任务运行状态枚举，如 Pending / Running / Succeeded / Failed / Killed */
  RunState?: string | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 工作流运行ID */
  WorkflowRunId?: string | null;
  /** 任务ID */
  TaskId?: string | null;
  /** 任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述 */
  TaskTypeName?: string | null;
  /** 任务版本ID */
  TaskVersionId?: string | null;
  /** 触发类型枚举值：Scheduler： 调度触发Manual： 手动触发 */
  TriggerType?: string | null;
  /** 所属资源组ID */
  ResourceGroupId?: string | null;
  /** 错误码 */
  ErrorCodeString?: string | null;
  /** 运行用户UIN */
  RunUserUin?: string | null;
  /** 运行用户名称 */
  RunUserName?: string | null;
  /** 创建人UIN */
  CreateUserUin?: string | null;
  /** 执行平台执行ID */
  JobId?: string | null;
  /** 创建时间，单位：毫秒时间戳 */
  CreateTime?: string | null;
  /** 更新时间，单位：毫秒时间戳 */
  UpdateTime?: string | null;
  /** 依赖任务完成时间，单位：毫秒时间戳 */
  DependenceFinishedTime?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** 运行结束时间，单位：毫秒时间戳 */
  RunEndTime?: string | null;
  /** 运行时长，单位：秒 */
  RunCostTime?: string | null;
  /** 等待时长（依赖就绪到开始运行的等待耗时），单位：秒 */
  WaitTime?: string | null;
  /** 下发执行平台时间，单位：毫秒时间戳 */
  IssueTime?: string | null;
  /** 时区 */
  TimeZone?: string | null;
  /** 依赖上游任务ID列表。保留字段，暂时返回为[]保留字段，暂时返回为[] */
  DependOnList?: string[] | null;
  /** 运行参数 */
  RunParams?: string | null;
  /** 任务扩展信息，包含脚本路径 */
  TaskTypeExtensions?: string | null;
  /** 任务X坐标 */
  LeftCoordinate?: number | null;
  /** 任务Y坐标 */
  TopCoordinate?: number | null;
  /** 重试次数 */
  RetryTimes?: number | null;
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 重跑次数 */
  RerunTimes?: number | null;
  /** 是否最新一次运行 */
  IsLatestRun?: boolean | null;
  /** 资源组信息列表 */
  ResourceGroupInfoList?: ResourceGroupInfo[] | null;
  /** 错误消息 */
  ErrorMessage?: string | null;
  /** 运行结果 */
  RunResult?: string | null;
  /** 内嵌工作流任务运行详情（仅限 FOR_EACH 任务，其他任务类型不返回该字段） */
  InnerWorkflowTaskRun?: InnerWorkflowTaskRun | null;
  /** 计划调度时间参数格式：毫秒时间戳（UTC） */
  ScheduledTime?: string | null;
  /** 工作流调度文件到达方式配置 */
  FileArrivalConfig?: FileArrivalConfig | null;
  /** 任务输出参数（JSON 字符串）。物理任务来自执行平台 BatchDescribeJobMetaData 的 ParamJson，质量任务取 RunResult。 */
  OutputParams?: string | null;
}

/** 查询工作空间详情响应 */
declare interface GetWorkspaceRsp {
  /** 工作空间详情 */
  WorkspaceInfo?: WorkspaceInfo;
}

/** git配置 */
declare interface GitRepoConfig {
  /** 检出规则 */
  SparseCheckout?: SparseCheckoutConfig | null;
  /** Git 仓库地址 */
  RepoUrl?: string;
  /** 分支名 */
  Branch?: string;
  /** 关联的 gitAuth 配置名称 */
  AuthConfigName?: string;
}

/** 授权实体权限响应 */
declare interface GrantEntityPermissionRsp {
  /** 授权是否全部成功 */
  AllSuccess?: boolean;
  /** 授权失败的项 */
  FailedItems?: PermissionFailItem[];
}

/** 用户组用户信息 */
declare interface GroupUserInfo {
  /** 用户UIN */
  UserUin?: string;
  /** 用户名 */
  UserName?: string;
  /** 昵称 */
  Nickname?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 搜索命中的高亮 */
declare interface Highlighting {
  /** 名称 */
  Name?: string;
  /** 描述 */
  Comment?: string;
  /** 片段 */
  TextFragments?: Fragment[];
}

/** 高亮信息 */
declare interface HighlightingInfo {
  /** 资产名称 */
  AssetName?: string | null;
  /** 资产全名 */
  FullName?: string | null;
  /** 描述 */
  Comment?: string | null;
  /** 代码片段 */
  CodeFragments?: Fragment[] | null;
  /** 文本片段 */
  TextFragments?: Fragment[] | null;
  /** 标签(废弃) */
  Tags?: TagInfo[] | null;
  /** 标签 */
  TagFragments?: TagInfo[] | null;
  /** 别名高亮片段列表。使用场景：资产别名命中关键词时，返回带 标签的高亮片段供前端渲染 */
  AliasFragments?: string[] | null;
}

/** 索引结构 */
declare interface Index {
  /** 字段键值类型 */
  Type?: string | null;
  /** 名称 */
  Name?: string | null;
  /** 字段名称 */
  FieldNames?: string[] | null;
  /** 字段键值类型 */
  IndexType?: string | null;
}

/** 内嵌工作流任务简要信息（目前只有 FOR_EACH 工作流任务该字段才有值） */
declare interface InnerWorkflowTaskBrief {
  /** 任务ID */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述 */
  TaskTypeName?: string | null;
}

/** 内嵌工作流任务运行详情（仅限 FOR_EACH 任务） */
declare interface InnerWorkflowTaskRun {
  /** 当前页码 */
  PageNumber?: number | null;
  /** 每页大小 */
  PageSize?: number | null;
  /** 总记录数 */
  TotalCount?: number | null;
  /** 总页数 */
  TotalPageNumber?: number | null;
  /** 迭代运行列表 */
  Items?: InnerWorkflowTaskRunIteration[] | null;
  /** 迭代次数 */
  IterationCount?: number | null;
  /** 失败次数 */
  FailureCount?: number | null;
  /** 成功次数 */
  SuccessCount?: number | null;
  /** 内嵌工作流ID，可通过 ListWorkflows 获取 */
  InnerWorkflowId?: string | null;
  /** 内嵌任务ID，可通过 ListWorkflowTasks 获取 */
  InnerTaskId?: string | null;
  /** 内嵌任务运行状态数量统计（实例业务枚举键值对列表） */
  InnerTaskRunBizEnumInfos?: ScheduleBizEnumBrief[] | null;
}

/** 内嵌工作流单次迭代运行信息 */
declare interface InnerWorkflowTaskRunIteration {
  /** 内嵌工作流运行ID */
  WorkflowRunId?: string | null;
  /** 迭代序号 */
  IterationIndex?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** 运行结束时间，单位：毫秒时间戳 */
  RunEndTime?: string | null;
  /** 运行状态（参考工作流运行状态枚举） */
  RunState?: string | null;
  /** 运行时长，单位：秒 */
  RunCostTime?: string | null;
  /** 运行参数 */
  WorkflowParams?: string | null;
  /** 错误码 */
  ErrorCodeString?: string | null;
  /** 内嵌工作流内部的任务运行 */
  InnerTaskRun?: InnerWorkflowTaskRunIterationBrief | null;
}

/** 内嵌工作流迭代中的任务运行简要信息 */
declare interface InnerWorkflowTaskRunIterationBrief {
  /** 任务运行ID */
  WorkflowTaskRunId?: string | null;
  /** 迭代序号 */
  IterationIndex?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** 运行结束时间，单位：毫秒时间戳 */
  RunEndTime?: string | null;
  /** 运行状态 */
  RunState?: string | null;
  /** 运行时长，单位：秒 */
  RunCostTime?: string | null;
  /** 运行参数 */
  TaskParams?: string | null;
  /** 错误码 */
  ErrorCodeString?: string | null;
}

/** 嵌套工作流任务运行的查询选项。PageNumber：页码，从 1 开始PageSize：每页数量，最大 200RunStates：按运行状态过滤，如 ["SUCCESS"] */
declare interface InnerWorkflowTaskRunListOption {
  /** 分页页码，从 1 开始。非必填，默认 1 */
  PageNumber?: number | null;
  /** 每页大小。非必填，默认 10，取值范围 [10, 200] */
  PageSize?: number | null;
  /** 迭代运行状态，精确匹配。非必填，多选（多个值之间为 OR 关系）。可填 SUCCESS / FAILED 等，具体参考本接口出参 InnerWorkflowTaskRunIteration.RunState 字段返回值。 */
  RunStates?: string[] | null;
}

/** 扩展信息键值对 */
declare interface KVPair {
  /** 键 */
  Key?: string | null;
  /** 值 */
  Value?: string | null;
}

/** 标签列信息 */
declare interface Label {
  /** 列名，可通过 GetTable 接口获取（返回 Table.Columns[].Name） */
  ColumnName?: string;
  /** 缺失值填充 */
  MissingValueImputation?: string;
  /** 数据格式 */
  Format?: string;
}

/** 标签信息 */
declare interface LabelBrief {
  /** 标签名称 */
  LabelKey?: string | null;
  /** 标签值 */
  LabelValue?: string | null;
  /** 标签名称ID，可通过标签相关接口获取 */
  LabelKeyId?: string | null;
  /** 标签值ID，可通过标签相关接口获取 */
  LabelValueId?: string | null;
}

/** 查询分析空间列表响应。分页元数据在前。 */
declare interface ListAnalysisSpacesRsp {
  /** 当前页码 */
  PageNumber?: number;
  /** 当前页大小 */
  PageSize?: number;
  /** 满足条件的总条数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
  /** 分析空间列表 */
  Items?: AnalysisSpaceListItem[];
}

/** 获取数据目录名称列表响应 */
declare interface ListCatalogNamesRsp {
  /** 数据目录名列表 */
  Items?: NameIdentifier[] | null;
  /** 下页分页token信息(base64编码，包含offset、snapshotId等) */
  NextPageToken?: string | null;
}

/** 获取数据目录列表响应 */
declare interface ListCatalogsRsp {
  /** 数据目录列表 */
  Items?: Catalog[] | null;
  /** 下页分页token */
  NextPageToken?: string | null;
}

/** 查询控制台用户组成员列表响应 */
declare interface ListConsoleGroupUsersRsp {
  /** 用户组成员列表 */
  Items?: ConsoleGroupUserInfo[] | null;
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询控制台用户组列表响应 */
declare interface ListConsoleGroupsRsp {
  /** 用户组列表 */
  Items?: ConsoleGroupInfo[] | null;
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询控制台角色列表响应 */
declare interface ListConsoleRolesRsp {
  /** 角色列表 */
  Items?: ConsoleRoleInfo[] | null;
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询控制台用户列表响应 */
declare interface ListConsoleUsersRsp {
  /** 用户列表 */
  Items?: ConsoleUserInfo[] | null;
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询实体可授权权限范围响应 */
declare interface ListEntityPermissionScopesRsp {
  /** 可授权的权限类型列表 */
  Permissions?: string[];
}

/** 查询实体已授权列表响应 */
declare interface ListEntityPermissionsRsp {
  /** 权限授予列表 */
  Items?: PermissionGrant[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页条数 */
  PageSize?: number;
  /** 总条数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询实体类型元数据列表响应 */
declare interface ListEntityTypeMetasRsp {
  /** 实体类型元数据列表 */
  Items?: EntityTypeMeta[];
}

/** ListFeatureTableResp返回 */
declare interface ListFeatureTableResp {
  /** 总数 */
  TotalCount?: string | null;
  /** 返回列表 */
  Items?: FeatureTable[] | null;
  /** 下一页token，为空表示没有更多数据 */
  NextPageToken?: string | null;
}

/** 查询文件信息结果 */
declare interface ListFilesRsp {
  /** 文件/文件夹节点列表 */
  Items?: FileNode[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页条数 */
  PageSize?: number;
  /** 总条数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 列表条目：存储位置与其 COS 文件事件订阅平铺（前端无需二次取值/匹配） */
declare interface ListLocationItem {
  /** 存储位置详情 */
  Location?: LocationInfo;
  /** COS 文件事件订阅明细（未订阅时为空，非空即已订阅） */
  FileEventSubscription?: CosEventSubscription;
}

/** 分页查询存储位置列表响应 */
declare interface ListLocationsRsp {
  /** 存储位置详情列表（Deprecated: 请使用 Items，平铺含订阅状态；前端切换完成后移除） */
  Locations?: LocationInfo[];
  /** 结果总条数 */
  TotalCount?: number;
  /** 快照ID */
  SnapshotId?: string;
  /** 存储位置 + 订阅平铺列表（与 Locations 同序同长，前端优先使用本字段）；订阅状态判断：FileEventSubscription 非空即已开启 */
  Items?: ListLocationItem[];
  /** 当前页码，与请求 PageNumber 一致，从1开始；请求未设置时回填默认值1 */
  PageNumber?: number;
  /** 当前页大小，与请求 PageSize 一致；请求未设置时回填默认值10 */
  PageSize?: number;
}

/** 模型列表返回 */
declare interface ListModelsRsp {
  /** 模型列表 */
  Items?: ModelInfo[];
  /** 总数量 */
  TotalCount?: string;
  /** 分页令牌 */
  NextPageToken?: string;
}

/** 列表分区 */
declare interface ListPartition {
  /** 分区名 */
  Name: string;
  /** 分区列表 */
  List: Literal[];
  /** 属性 */
  Properties?: KVPair[];
}

/** 列表分区策略 */
declare interface ListPartitioning {
  /** 分区字段 */
  FiledNames: string[];
  /** 分区 */
  Assignments: ListPartition[];
}

/** 获取SQL脚本列表返回结果 */
declare interface ListQueriesRsp {
  /** SQL脚本列表 */
  Items?: QueryBrief[];
  /** 分页页码 */
  PageNumber?: number;
  /** 分页大小 */
  PageSize?: number;
  /** 总个数 */
  TotalCount?: string;
  /** 总分页页码 */
  TotalPageNumber?: string;
}

/** 获取SQL脚本运行记录列表返回结果 */
declare interface ListQueryRunsRsp {
  /** 运行记录列表 */
  Items?: QueryRun[];
  /** 分页页码 */
  PageNumber?: number;
  /** 分页大小 */
  PageSize?: number;
  /** 总个数 */
  TotalCount?: string;
  /** 总分页页码 */
  TotalPageNumber?: string;
}

/** 获取已发布SQL脚本列表返回结果 */
declare interface ListReleasedQueriesRsp {
  /** 已发布SQL脚本列表 */
  Items?: ReleasedQuery[];
  /** 分页页码 */
  PageNumber?: number;
  /** 分页大小 */
  PageSize?: number;
  /** 总个数 */
  TotalCount?: string;
  /** 总分页页码 */
  TotalPageNumber?: string;
}

/** 定时任务列表分页结果 */
declare interface ListScheduledTasksRsp {
  /** 当前页任务列表 */
  Tasks?: ScheduledTaskDetail[] | null;
  /** 符合筛选条件的任务总数 */
  Total?: number | null;
  /** 当前页码（从 1 开始） */
  Page?: number | null;
  /** 实际生效的每页数量 */
  PageSize?: number | null;
}

/** 获取数据库名称列表响应 */
declare interface ListSchemaNamesRsp {
  /** 数据库名列表 */
  Items?: NameIdentifier[] | null;
  /** 下页分页token信息(base64编码，包含offset、snapshotId等) */
  NextPageToken?: string | null;
}

/** 获取schema列表响应 */
declare interface ListSchemasRsp {
  /** schema列表 */
  Items?: Schema[] | null;
  /** 下页分页token */
  NextPageToken?: string | null;
}

/** ListSemanticModels响应 */
declare interface ListSemanticModelsRsp {
  /** 模型列表 */
  Models?: SemanticModelVO[] | null;
  /** 总数 */
  TotalCount?: number | null;
  /** 页码 */
  PageNumber?: number | null;
  /** 每页大小 */
  PageSize?: number | null;
  /** 已发布总数 */
  PublishTotalCount?: number | null;
  /** 已下线总数 */
  DisableTotalCount?: number | null;
  /** 满足查询条件的数据总页数 */
  TotalPageNumber?: number | null;
  /** 模型列表，与 Models 字段内容相同 */
  Items?: SemanticModelVO[] | null;
}

/** 获取数据表名称列表响应 */
declare interface ListTableNamesRsp {
  /** 数据表名数组 */
  Items?: NameIdentifier[] | null;
  /** 下页分页token信息(base64编码，包含offset、snapshotId等) */
  NextPageToken?: string | null;
}

/** 获取table列表响应 */
declare interface ListTablesRsp {
  /** tabl列表 */
  Items?: TableInfo[] | null;
  /** 下页分页token */
  NextPageToken?: string | null;
}

/** 查询标签列表响应 */
declare interface ListTagsRsp {
  /** 响应消息 */
  Message?: string;
  /** 标签列表 */
  Items?: TagItem[];
  /** 满足查询条件的数据总条数 */
  TotalCount?: number;
  /** 当前请求的数据页数 */
  PageNumber?: number;
  /** 当前请求的数据页条数 */
  PageSize?: number;
  /** 满足查询条件的数据总页数 */
  TotalPageNumber?: number;
}

/** 获取视图名称列表响应 */
declare interface ListViewNamesRsp {
  /** 视图名数组 */
  Items?: NameIdentifier[] | null;
  /** 下页分页token信息(base64编码，包含offset、snapshotId等) */
  NextPageToken?: string | null;
}

/** 获取view列表响应 */
declare interface ListViewsRsp {
  /** view列表 */
  Items?: ViewInfo[] | null;
  /** 下页分页token */
  NextPageToken?: string | null;
}

/** 数据卷返回信息 */
declare interface ListVolumesRsp {
  /** 数据卷信息 */
  Items?: Volume[];
  /** 总数据卷数量 */
  TotalCount?: string;
  /** 分页信息 */
  NextPageToken?: string;
}

/** ListWorkflowRunsRsp */
declare interface ListWorkflowRunsRsp {
  /** 当前页码 */
  PageNumber?: number | null;
  /** 每页大小 */
  PageSize?: number | null;
  /** 总记录数 */
  TotalCount?: number | null;
  /** 总页数 */
  TotalPageNumber?: number | null;
  /** 工作流运行列表 */
  Items?: WorkflowRun[] | null;
  /** 工作流运行状态数量统计。统计口径为当前筛选条件下的全量数据，不受 PageNumber / PageSize 影响 */
  BizStateEnumInfos?: ScheduleBizEnumBrief[] | null;
  /** 工作流运行错误码数量统计。统计口径为当前筛选条件下的全量数据，不受 PageNumber / PageSize 影响 */
  BizErrorCodeEnumInfos?: ScheduleBizEnumBrief[] | null;
}

/** 查询工作流任务运行列表响应。 */
declare interface ListWorkflowTaskRunsRsp {
  /** 当前页码 */
  PageNumber?: number | null;
  /** 每页大小 */
  PageSize?: number | null;
  /** 总记录数 */
  TotalCount?: number | null;
  /** 总页数 */
  TotalPageNumber?: number | null;
  /** 任务运行历史列表 */
  Items?: WorkflowTaskRun[] | null;
}

/** ListWorkflowsRsp */
declare interface ListWorkflowsRsp {
  /** 当前页码 */
  PageNumber?: number | null;
  /** 每页大小 */
  PageSize?: number | null;
  /** 总记录数 */
  TotalCount?: number | null;
  /** 总页数 */
  TotalPageNumber?: number | null;
  /** 工作流列表 */
  Items?: WorkflowBrief[] | null;
}

/** 查询工作空间用户组用户列表响应 */
declare interface ListWorkspaceGroupUsersRsp {
  /** 用户列表 */
  Items?: GroupUserInfo[];
  /** 当前页码默认值：1 */
  PageNumber?: number;
  /** 每页大小默认值：10 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询工作空间用户组列表响应 */
declare interface ListWorkspaceGroupsRsp {
  /** 用户组列表 */
  Items?: WorkspaceGroupInfo[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询工作空间角色列表 */
declare interface ListWorkspaceRolesRsp {
  /** 角色列表 */
  Items?: Role[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
}

/** 查询工作空间用户列表响应 */
declare interface ListWorkspaceUsersRsp {
  /** 用户列表 */
  Items?: WorkspaceUserInfo[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
  /** 扩展信息（连续翻页场景由服务端返回，下次翻页请求原样带上） */
  ExtendInfo?: string;
}

/** 查询工作空间列表响应 */
declare interface ListWorkspacesRsp {
  /** 工作空间列表 */
  Items?: WorkspaceInfo[];
  /** 当前页码 */
  PageNumber?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总记录数 */
  TotalCount?: number;
  /** 总页数 */
  TotalPageNumber?: number;
  /** 是否控制台管理员 */
  IsConsoleAdmin?: boolean;
}

/** 数值 */
declare interface Literal {
  /** 数值 */
  Value: string;
  /** 类型 */
  DataType: string;
}

/** 存储位置详情 */
declare interface LocationInfo {
  /** 存储位置名 */
  LocationName?: string;
  /** 存储位置URI */
  LocationUri?: string;
  /** 存储位置描述 */
  Comment?: string;
  /** 存储位置属性 */
  Properties?: KVPair[];
  /** 审计信息 */
  Audit?: Audit;
}

/** 更新location的操作单元，通过 UpdateType 指定操作类型 */
declare interface LocationUpdate {
  /** 更新类型，取值：modify_location_name、modify_location_comment、modify_location_properties、modify_file_event_subscription（操作COS文件事件订阅，WeData侧联动不透传TCLake；配合请求顶层FileEventSubscription字段：有值=开启/编辑订阅，未设置=关闭订阅） */
  UpdateType: string;
  /** 新的备注，可选，UpdateType 为 modify_location_comment 时使用 */
  NewComment?: string;
  /** 新增/修改的属性键值对列表，可选，UpdateType 为 modify_location_properties 时使用 */
  SetProperties?: KVPair[];
  /** 要移除的属性key列表，可选，UpdateType 为 modify_location_properties 时使用 */
  RemoveProperties?: string[];
  /** 新的名称，可选，UpdateType 为 modify_location_name 时使用 */
  NewName?: string;
}

/** 元数据采集调度配置 */
declare interface MetaCollectTriggerConfig {
  /** 周期类型，必填。取值：ONE_TIME_CYCLE：一次性（不周期触发，创建时立即运行一次，CrontabExpression 不填）HOUR_CYCLE：每小时，CrontabExpression 形如 0 30 * * * ?DAY_CYCLE：每天，CrontabExpression 形如 0 0 2 * * ?WEEK_CYCLE：每周，CrontabExpression 形如 0 0 2 ? * MON,THUMONTH_CYCLE：每月，CrontabExpression 形如 0 0 2 1,15,L * ?不支持分钟级、年级周期；最小触发间隔 1 小时 */
  CycleType: string;
  /** 配置方式，选填。仅支持 COMMON（常规，按 CycleType 配置周期），不填默认 COMMON */
  ConfigMode?: string | null;
  /** Cron 表达式（Quartz 6 段：秒 分 时 日 月 周），CycleType 非 ONE_TIME_CYCLE 时必填；须与 CycleType 及 Minute / Hour / WeekDays / MonthDays 明细一致 */
  CrontabExpression?: string | null;
  /** 调度时区（IANA 时区名），选填，如 Asia/Shanghai、UTC；不填默认 Asia/Shanghai */
  SchedulerTimeZone?: string | null;
  /** 调度生效起始时间（毫秒时间戳），选填，0 表示不限 */
  StartTime?: string | null;
  /** 调度生效截止时间（毫秒时间戳），选填，0 表示不限；非 0 时必须大于 StartTime */
  EndTime?: string | null;
  /** 周期明细-分钟（0~59），选填；HOUR_CYCLE 时用于前端回显，须与 CrontabExpression 分钟位一致 */
  Minute?: number | null;
  /** 周期明细-小时（0~23），选填；DAY_CYCLE / WEEK_CYCLE / MONTH_CYCLE 时用于前端回显，须与 CrontabExpression 小时位一致 */
  Hour?: number | null;
  /** 周期明细-星期，选填；WEEK_CYCLE 时用于前端回显。取值 1~7（1=周一 … 7=周日），须与 CrontabExpression 星期位一致 */
  WeekDays?: number[] | null;
  /** 周期明细-日期，选填；MONTH_CYCLE 时用于前端回显。取值 1~31，-1 表示月末（Cron 中的 L），须与 CrontabExpression 日期位一致 */
  MonthDays?: number[] | null;
}

/** 元数据责任人信息数据结构 */
declare interface MetaOwner {
  /** 元数据名称（全名）:catalog.schema.table */
  FullName?: string | null;
  /** 所有者类型:User */
  OwnerType?: string | null;
  /** 所有者:唯一标识(uin) */
  Owner?: string | null;
  /** 所有者名称 */
  OwnerName?: string | null;
  /** 数据目录来源，取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS。ListMetaOwners 走新参数 Catalogs 查询时，按入参回填；走旧参数 FullNames 查询时，按请求顶层 CatalogSource 回填（默认 METALAKE） */
  CatalogSource?: string | null;
  /** 数据源连接ID，与入参 Catalogs[].ConnectionId 对应。CatalogSource=CONNECTION 时返回该连接ID，用于区分同名目录的归属；METALAKE / SETATS 来源为空。 */
  ConnectionId?: string | null;
}

/** 模型信息 */
declare interface ModelInfo {
  /** 模型名称 */
  Name: string;
  /** catalog信息 */
  CatalogName: string;
  /** schema 信息 */
  SchemaName: string;
  /** 模型描述 */
  Comment?: string;
  /** 最新版本号 */
  LatestVersion?: string;
  /** 扩展数据 */
  Properties?: KVPair[];
  /** 审计数据 */
  Audit?: Audit;
  /** 责任人信息 */
  MetaOwner?: MetaOwner;
  /** id */
  Id?: string;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
}

/** 模型版本信息 */
declare interface ModelVersionInfo {
  /** 版本号 */
  Version?: string;
  /** 模型版本uri */
  Uri?: string;
  /** 描述信息 */
  Comment?: string;
  /** 扩展参数 */
  Properties?: KVPair[];
  /** 别名 */
  Aliases?: string[];
  /** 审计信息 */
  Audit?: Audit;
  /** 数据目录名 */
  CatalogName?: string;
  /** Schema名 */
  SchemaName?: string;
  /** 模型名字 */
  ModelName?: string;
  /** 标签列表 */
  Tags?: AssetTagVote[];
  /** 资产全局唯一ID */
  AssetGuid?: string;
}

/** 监控指标配置 */
declare interface MonitorMetricBrief {
  /** 监控指标 ID，创建时无需传入，由服务端生成 */
  MonitorMetricId?: string | null;
  /** 告警的监控对象类型，如工作流、任务等，当前支持 1. WORKFLOW 2. TASK */
  AlarmMonitorType?: string | null;
  /** 监控指标列表 */
  Metrics?: MonitorMetricItem[] | null;
}

/** 单个监控指标 */
declare interface MonitorMetricItem {
  /** 监控指标类型,有三种类型：1. RUN_DURATION（运行时长）2. WAIT_DURATION（等待时长）3. COMPLETION_TIME（完成时间） */
  MetricType?: string | null;
  /** 警告阈值，单位为毫秒级别，对于COMPLETION_TIME:从当日时间点00:00起算 */
  WarningThreshold?: string | null;
  /** 超时阈值，单位为毫秒级别，对于COMPLETION_TIME:从当日时间点00:00起算 */
  TimeoutThreshold?: string | null;
}

/** 名称标识符，用于各层级（catalog/schema/table/view等）名称列表接口的返回条目 */
declare interface NameIdentifier {
  /** 名称 */
  Name?: string | null;
  /** 命名空间 */
  Namespace?: string[] | null;
  /** 元数据来源，取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。响应体始终返回具体来源值，不会返回CATALOG_SOURCE_ALL。 */
  CatalogSource?: string | null;
  /** TCLAKE Catalog取值：（注册中0，待测试1，连接成功2，连接失败3，删除中4，已删除5）SETATS Catalog取值：（Creating=30, Available=31, Deleted=32, Scaling=33, Isolated=34, Failed=35，未知=0） */
  Status?: string;
  /** 数据源连接ID（仅 CONNECTION 来源时返回） */
  ConnectionId?: string | null;
  /** 数据源连接名称（仅CatalogSource=CONNECTION） */
  ConnectionName?: string | null;
  /** 数据源类型（仅 CONNECTION 来源时返回） */
  ConnectionType?: string;
}

/** 节点数据 */
declare interface NodeDataVO {
  /** 数据源ID */
  DatasourceId?: string | null;
  /** 数据源名称 */
  DatasourceName?: string | null;
  /** 数据目录名称 */
  CatalogName?: string | null;
  /** 库ID */
  DatabaseId?: string | null;
  /** 库名称 */
  DatabaseName?: string | null;
  /** 表ID */
  TableId?: string | null;
  /** 表名 */
  TableName?: string | null;
  /** 表中文名 */
  TableNameCn?: string | null;
  /** 表描述 */
  TableDesc?: string | null;
  /** 表类型 */
  TableType?: string | null;
  /** 是否主表 */
  MainNode?: boolean | null;
  /** 字段列表 */
  ColList?: ColVO[] | null;
  /** 表达式列表 */
  ExpressionList?: ExpressionVO[] | null;
  /** 接入类型: 0-PLATFORM */
  AccessType?: number | null;
  /** 来源类型: 0-数据表 1-逻辑视图 */
  SourceCategory?: number | null;
  /** 逻辑视图ID */
  LogicalViewId?: string | null;
}

/** 节点树 */
declare interface NodeTreeVO {
  /** 节点列表 */
  NodeList?: NodeVO[] | null;
  /** 连接列表 */
  EdgeList?: EdgeVO[] | null;
}

/** 节点 */
declare interface NodeVO {
  /** 节点ID */
  NodeId?: string | null;
  /** 节点类型 */
  NodeType?: string | null;
  /** 节点坐标 */
  Position?: string | null;
  /** 节点数据 */
  NodeData?: NodeDataVO | null;
}

/** 偏移窗口 */
declare interface OffsetWindowVO {
  /** 偏移窗口值 */
  OffsetWindowValue?: string | null;
  /** 时间单位: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW */
  OffsetWindowUnit?: number | null;
}

/** 排序字段 */
declare interface OrderBy {
  /** 排序方向，Asc（升序）或 Desc（降序），大小写不敏感 */
  Direction?: string;
  /** 排序字段名 */
  Name?: string;
}

/** 责任人 */
declare interface Owner {
  /** 用户ID */
  UserId?: string | null;
  /** 用户名称 */
  UserName?: string | null;
  /** 0:USER, 1:GROUP */
  Type?: number;
}

/** 参数键值对 */
declare interface ParamInfo {
  /** 参数ID，创建时无需传入，由服务端生成 */
  ParamId?: string | null;
  /** 参数名 */
  ParamKey?: string | null;
  /** 参数值 */
  ParamValue?: string | null;
}

/** 分区结构 */
declare interface Partitioning {
  /** 转换策略 */
  Strategy?: string;
  /** 分桶策略参数 */
  NumBuckets?: number;
  /** 字段名称 */
  FieldNames?: string[];
  /** 策略参数 */
  Width?: number;
  /** 字段名称 */
  FieldName?: string[];
  /** 按年分区策略 */
  YearPartitioning?: SingleFieldPartitioning;
  /** 按月分区策略 */
  MonthPartitioning?: SingleFieldPartitioning;
  /** 按天分区策略 */
  DayPartitioning?: SingleFieldPartitioning;
  /** 按小时分区策略 */
  HourPartitioning?: SingleFieldPartitioning;
  /** 按字段分区策略 */
  IdentityPartitioning?: SingleFieldPartitioning;
  /** 列表分区策略 */
  ListPartitioning?: ListPartitioning;
  /** 范围分区策略 */
  RangePartitioning?: RangePartitioning;
  /** 分桶分区策略 */
  BucketPartitioning?: BucketPartitioning;
  /** 截断分区策略 */
  TruncatePartitioning?: TruncatePartitioning;
}

/** 付费信息（OpenAPI） */
declare interface PayInfoOpenAPI {
  /** 自动续费。枚举值：0-手动续费（默认）、1-自动续费、2-明确不续费；后付费无需续费，固定 0 */
  AutoRenew?: number;
  /** 购买/续费时长，包年包月必填，最少 1，最长 120 */
  TimeSpan?: number;
  /** 时长单位。枚举值：m（月，默认）、y（年）；实时集群包年包月仅接受 m 或 y */
  TimeUnit?: string;
}

/** 实体权限信息，用于在get/list接口中返回当前用户对实体的权限列表 */
declare interface PermissionDetail {
  /** 当前用户对该实体拥有的权限列表 */
  Permissions?: string[];
  /** catalog在工作空间上的权限信息（可选）。取值：WORKSPACE_READONLY（只读）或WORKSPACE_READWRITE（读写） */
  CatalogWorkspacePrivilege?: string;
  /** deny权限总列表（用户deny ∪ 角色deny ∪ 继承deny，已去重，已从Permissions中排除） */
  DenyPrivilegeList?: string[];
}

/** 权限操作失败项（对齐 platform_business.FailItem{UserEntityPermission + FailReason}） */
declare interface PermissionFailItem {
  /** 失败的授权项 */
  Grant?: PermissionGrantItem;
  /** 失败原因 */
  FailReason?: string;
}

/** PermissionGrant 权限授予（OpenAPI 规范字段），对齐 OpenAPI 权限 Grant 标准化格式 */
declare interface PermissionGrant {
  /** 用户UIN或用户组ID */
  PrincipalUin?: string;
  /** 参考 web_standard_enum.proto -> PrincipalType（User / Group / Owner） */
  PrincipalType?: string;
  /** 用户名或用户组名 */
  PrincipalName?: string;
  /** 参考 web_standard_enum.proto -> PermissionType（MANAGE / EDIT / RUN / VIEW / USE） */
  Permission?: string;
  /** 是否继承自父级 */
  IsInherit?: boolean;
  /** 是否是实体拥有者 */
  IsOwner?: boolean;
  /** 是否是系统管理员 */
  IsAdmin?: boolean;
}

/** 权限授予项（对齐 platform_business.UserEntityPermission{Subject + Entity + Permission}） */
declare interface PermissionGrantItem {
  /** 必填，用户UIN或用户组ID，max_len=64 */
  PrincipalUin?: string;
  /** 必填，参考 web_standard_enum.proto -> PrincipalType（User / Group / Owner） */
  PrincipalType?: string;
  /** 必填，实体ID，max_len=128 */
  EntityId?: string;
  /** 必填，实体类型，参考 ListEntityTypeMetas 返回值为准 */
  EntityType?: string;
  /** 必填，参考 web_standard_enum.proto -> PermissionType（MANAGE / EDIT / RUN / VIEW / USE） */
  Permission?: string;
}

/** 通用bool返回 */
declare interface PlatformStatusRsp {
  /** 通用返回 */
  Status?: boolean | null;
}

/** 发布SQL脚本返回 */
declare interface PublishQueryRsp {
  /** 发布结果：true(成功) 或 false(失败) */
  Status?: boolean;
}

/** SQL脚本简要信息 */
declare interface QueryBrief {
  /** SQL脚本ID */
  QueryId?: string;
  /** 更新时间戳(毫秒) */
  UpdateTime?: string;
}

/** SQL脚本配置 */
declare interface QueryConfig {
  /** SQL脚本高级配置，base64 */
  AdvanceConfig?: string | null;
  /** SQL脚本默认catalog */
  DefaultCatalog?: string | null;
  /** SQL脚本默认schema */
  DefaultSchema?: string | null;
  /** SQL脚本额外参数，json字符串 */
  ExtraParams?: string | null;
  /** SQL脚本参数信息，json字符串 */
  Params?: string | null;
  /** SQL脚本绑定的资源组ID */
  ResourceId?: string | null;
  /** SQL脚本语法标记 */
  SqlSyntax?: string | null;
  /** 平台集群id */
  ClusterId?: string | null;
  /** 默认 Catalog 的来源类型，用于区分默认 Catalog 属于哪一套 Catalog 体系，可选。长度上限 32。取值：METALAKE - TC Catalog（元数据湖 Catalog）；SETATS - Setats Catalog。空值/非法值时后端读取兜底为 METALAKE。 */
  DefaultCatalogSource?: string | null;
}

/** SQL脚本运行结果字段信息 */
declare interface QueryResultColumn {
  /** 字段名称 */
  ColumnName?: string;
  /** 字段类型 */
  ColumnType?: string;
  /** 字段注释（可选） */
  Comment?: string;
}

/** SQL脚本详情返回 */
declare interface QueryRsp {
  /** 应用ID */
  AppId?: string;
  /** 创建时间戳(毫秒) */
  CreateTime?: string;
  /** SQL脚本创建人UIN */
  CreateUserUin?: string;
  /** SQL脚本负责人UIN */
  InchargeUserUin?: string;
  /** 父文件夹ID，根目录为空 */
  ParentFolderId?: string;
  /** 节点全路径，由各节点名称组成，如 /aaa/bbb/ccc.sql */
  Path?: string;
  /** 权限信息 */
  Permissions?: string;
  /** SQL脚本配置 */
  QueryConfig?: QueryConfig | null;
  /** SQL脚本ID */
  QueryId?: string;
  /** SQL脚本名称 */
  QueryName?: string;
  /** 是否已发布 */
  ReleaseStatus?: boolean;
  /** 状态：active(活跃) 或 deleted(已删除) */
  Status?: string;
  /** SQL脚本存储信息 */
  Storage?: QueryStorage | null;
  /** 更新时间戳(毫秒) */
  UpdateTime?: string;
  /** SQL脚本最近一次操作人UIN */
  UpdateUserUin?: string;
  /** 工作空间ID */
  WorkspaceId?: string;
}

/** SQL脚本运行记录 */
declare interface QueryRun {
  /** 结束时间戳(毫秒) */
  EndTime?: string;
  /** 运行失败的错误信息 */
  ErrorMessage?: string;
  /** 子查询执行记录 */
  Executions?: QueryRunExecution[];
  /** SQL脚本ID */
  QueryId?: string;
  /** 运行记录ID */
  RunId?: string;
  /** 运行记录名称 */
  RunName?: string;
  /** 开始时间戳(毫秒) */
  StartTime?: string;
  /** 运行状态枚举值：FAILED： 运行失败RUNNING： 运行中 */
  Status?: string;
  /** 执行耗时(毫秒) */
  TimeCost?: string;
  /** SQL语法标记快照：SPARK_SQL-Spark SQL语法(默认)，DORIS_SQL-Doris SQL语法枚举值：SPARK_SQL： Spark SQL语法DORIS_SQL： Doris SQL语法 */
  SqlSyntax?: string | null;
}

/** SQL脚本子查询执行记录 */
declare interface QueryRunExecution {
  /** 子查询执行内容 */
  Content?: string;
  /** 结束执行时间(秒) */
  EndTime?: string;
  /** 执行失败的错误信息 */
  ErrorMessage?: string;
  /** 子查询执行ID */
  ExecutionId?: string;
  /** 子查询名称 */
  ExecutionName?: string;
  /** 开始执行时间(秒) */
  StartTime?: string;
  /** 子查询状态 */
  Status?: string;
  /** 执行耗时(毫秒) */
  TimeCost?: string;
}

/** SQL脚本存储信息 */
declare interface QueryStorage {
  /** SQL脚本内容，Content 必须改传 base64 */
  Content?: string;
  /** 存储path */
  StoragePath?: string;
  /** 存储类型，参考 platform_business.Workspace.StorageType枚举值：1： 读/写请求中携带文件内容2： 存储是cos */
  StorageType?: number;
}

/** 范围分区 */
declare interface RangePartition {
  /** 分区名 */
  Name: string;
  /** 下界 */
  Lower: Literal;
  /** 上界 */
  Upper: Literal;
  /** 属性 */
  Properties?: KVPair[];
}

/** 范围分区策略 */
declare interface RangePartitioning {
  /** 分区字段 */
  FieldName: string;
  /** 分区 */
  Assignments: RangePartition[];
}

/** databuddy 产物json 响应 */
declare interface ReadProductJsonRsp {
  /** 文件路径 */
  Path?: string | null;
  /** 文件大小 */
  Size?: string | null;
  /** 文件内容 */
  Content?: string | null;
  /** 请求状态码 0-成功，其他-异常 */
  ResultCode?: number | null;
  /** 返回结果提示信息 */
  Message?: string | null;
}

/** 已发布SQL脚本信息 */
declare interface ReleasedQuery {
  /** 节点路径，用/分隔 */
  NodePath?: string;
  /** SQL脚本配置 */
  QueryConfig?: QueryConfig | null;
  /** SQL脚本ID */
  QueryId?: string;
  /** SQL脚本名称 */
  QueryName?: string;
  /** 发布版本ID */
  VersionId?: string;
}

/** 批量移除控制台用户响应 */
declare interface RemoveConsoleUsersRsp {
  /** 请求已完成处理；即使部分失败也为 true，逐个结果以 SuccessUins/FailItems 为准 */
  Status?: boolean;
  /** 删除成功的用户 UIN 列表 */
  SuccessUins?: string[];
  /** 失败项列表（Item 为用户 UIN，FailReason 为失败原因） */
  FailItems?: CommonFailItem[];
}

/** 批量移除工作空间用户响应 */
declare interface RemoveWorkspaceUsersRsp {
  /** 请求已完成处理；即使部分失败也为 true，逐个结果以 SuccessUins/FailItems 为准 */
  Status?: boolean;
  /** 移除成功的用户 UIN 列表 */
  SuccessUins?: string[];
  /** 失败项列表（Item 为用户 UIN，FailReason 为失败原因） */
  FailItems?: CommonFailItem[];
}

/** 资源组信息 */
declare interface ResourceGroupInfo {
  /** 资源组ID */
  ResourceGroupId?: string | null;
  /** 资源组名称 */
  ResourceGroupName?: string | null;
  /** 资源组状态参数格式：0 // 未指定 1 // 待创建 2 // 创建中 3 // 运行中 4 // 已停止 5 // 停止中 6 // 启动中 7 // 更新中 8 // 删除中 9 // 已删除 10 // 用户主动启动 / 自动启动（有任务提交且自动启停开启） 11 // 可用: 仅存在于数据计算型 12 // 不可用: 仅存在于数据计算型 13 // 失败 */
  ResourceGroupStatus?: string | null;
}

/** 回收实体权限响应 */
declare interface RevokeEntityPermissionRsp {
  /** 是否全部成功回收 */
  AllSuccess?: boolean;
  /** 回收失败的项 */
  FailedItems?: PermissionFailItem[];
}

/** 角色完整信息 */
declare interface Role {
  /** 角色基本信息 */
  BasicInfo?: RoleBasicInfo;
  /** 角色权限 */
  Permissions?: RolePermission[];
}

/** 角色基础信息 */
declare interface RoleBasicInfo {
  /** 角色ID，可通过 ListWorkspaceRoles / ListConsoleRoles 接口获取；创建/更新角色时无需填写（由系统自动生成，创建成功后从响应 Data.RoleId 获取） */
  Id?: string;
  /** 角色名称 */
  Name?: string;
  /** 角色描述 */
  Description?: string;
  /** 显示名称 */
  DisplayName?: string;
  /** 角色类型：workspace=工作空间系统角色，workspace_custom=工作空间自定义角色，console=控制台角色；查询时返回，创建时无需填写（系统固定创建自定义角色） */
  RoleType?: string;
  /** 角色来源（查询侧字段，创建时无需填写）：0=未指定，1=用户直绑，2=用户组继承，3=两者都有 */
  Source?: number;
  /** 继承来源的用户组名称列表（查询侧字段，创建时无需填写），Source=1 时为空 */
  GroupNames?: string[];
}

/** 角色元数据 */
declare interface RoleMetaData {
  /** 创建者 */
  Creator?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新者 */
  Updater?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 角色权限 */
declare interface RolePermission {
  /** 模块ID，须为当前租户已开通的功能模块（叶子节点）的模块ID（层级编码字符串，如 101=快速开始、109=工作流、116101103=工作空间管理_角色权限），非法值返回 InvalidParameterValue。模块清单获取方式：调用 ListWorkspaceModules 接口查询工作空间模块列表，取返回 Items[].ModuleId 字段（IsLeaf 为 true 的叶子节点）；也可通过控制台「工作空间设置-角色权限」页面查看 */
  ModuleId?: string;
  /** 模块访问权限，单值：R=只读，RW=读写，RWD=读写删除，N=无权限 */
  Permissions?: string;
}

/** 单个操作项的执行结果。 由 RunWorkflow / RerunWorkflowRun / KillWorkflowRun 共用： RunWorkflow—— WorkflowId / WorkflowName 有值，WorkflowRunId 为本次新创建的运行ID RerunWorkflowRun —— WorkflowId / WorkflowName / WorkflowRunId 均有值 KillWorkflowRun —— WorkflowId / WorkflowName / WorkflowRunId 均有值 */
declare interface RunActionBrief {
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 操作动作ID，用于追踪具体的执行动作 */
  RunActionId?: string | null;
  /** 失败错误信息，操作失败时返回具体的错误描述 */
  ErrorMessage?: string | null;
  /** 操作状态，true 表示成功，false 表示失败 */
  OpStatus?: boolean | null;
  /** 工作流运行ID。运行工作流场景为本次新创建的运行ID；重跑 / 终止场景为被操作的运行ID */
  WorkflowRunId?: string | null;
}

/** 枚举项统计（如运行状态、错误码的数量分布） */
declare interface ScheduleBizEnumBrief {
  /** 枚举标签键 */
  LabelKey?: string | null;
  /** 枚举标签值 */
  LabelValue?: string | null;
  /** 枚举项统计数量 */
  Count?: number | null;
}

/** 定时任务详情 */
declare interface ScheduledTaskDetail {
  /** 定时任务唯一标识 */
  ScheduledTaskId?: string;
  /** 任务名称 */
  Name?: string;
  /** 任务提示词 */
  Prompt?: string;
  /** 六段 cron 表达式 */
  Schedule?: string;
  /** 任务状态：1=ACTIVE，2=PAUSED */
  Status?: number;
  /** 会话类型：1=数据分析，2=数据工程 */
  SessionType?: number;
  /** 分析空间 ID */
  AnalysisSpaceId?: string;
  /** 工作空间 ID */
  WorkspaceId?: string;
  /** 创建人 UIN */
  CreateUserUin?: string;
  /** 创建时间，毫秒级 Unix 时间戳字符串 */
  CreateTime?: string;
  /** 最近修改时间，毫秒级 Unix 时间戳字符串 */
  ModifyTime?: string;
  /** 生效开始时间，上海时区本地零点的毫秒时间戳字符串；0 表示不传 */
  StartTime?: string;
  /** 生效结束时间，上海时区本地零点的毫秒时间戳字符串；0 表示不传 */
  EndTime?: string;
  /** 技能 ID 列表 */
  SkillIds?: string;
  /** 模型 ID */
  ModelId?: string;
  /** 调度类型：1=每天，2=间隔，3=单次 */
  ScheduleType?: number;
  /** 最近修改人 UIN */
  UpdateUserUin?: string;
  /** mcpId列表（逗号分隔） */
  MCPIds?: string;
  /** 标准时区 */
  Timezone?: string;
  /** 失败告警开关 */
  AlarmEnabled?: boolean;
  /** 告警渠道参数格式：合法 JSON 数组（元素含 notificationId），≤512 字符 */
  AlarmChannels?: string;
  /** 结构化提示词块（块模式返回原始存储态：resource_link/image 块 Uri 为空、展示靠 Name/MimeType/MetaJson；外链块 Uri 为原值；string 模式不返回） */
  Prompts?: ScheduledTaskPromptBlock[];
  /** 任务标签，英文逗号分隔；无标签时为空。 */
  Tags?: string;
  /** 实际生效的调度时区（IANA，如 Asia/Shanghai）。兼容期内与 Timezone 返回同值。 */
  TimeZone?: string;
}

/** 定时任务提示词中引用的文件 */
declare interface ScheduledTaskFile {
  /** 文件标识，与 Prompt 中占位符 [file:FileId/Name] 的 FileId 一致；仅支持 [A-Za-z0-9._-] */
  FileId?: string;
  /** 文件名，与 Prompt 中占位符 [file:FileId/Name] 的 Name 一致 */
  Name?: string;
  /** 可下载的 COS 地址（允许携带签名），仅用于一次性写入沙箱 */
  CosUrl?: string;
}

/** 定时任务结构化提示词块（与 ChatDataClaw prompt[] 对齐）：文件类块的临时签名 URL 不可持久化，后端按 Name 与 Files 匹配存稳定引用、执行时现签 */
declare interface ScheduledTaskPromptBlock {
  /** 块类型：text / resource_link / image / resource（与对话 ChatDataClaw 一致；选表/选指标块暂不支持） */
  Type?: string;
  /** 文本内容（type=text 时必填非空） */
  Text?: string;
  /** 资源 URI（resource_link 块必填；为临时签名 URL，后端按 Name 与 Files 匹配转存稳定引用、执行时现签；纯外链原样存储，失效风险由调用方自担） */
  Uri?: string;
  /** 资源名（原始文件名；resource_link/image 块与 Files.Name 匹配的关键键） */
  Name?: string;
  /** 展示标题（可空） */
  Title?: string;
  /** MIME 类型 */
  MimeType?: string;
  /** 前端 _meta 扁平结构的 JSON 字符串透传（含 base64 内嵌图片等；后端不解析、原样存储与回放） */
  MetaJson?: string;
  /** 选表块服务端字段：Catalog 来源（仅 uri=databuddy://table/... 有意义；仅供后端绑定分析空间，不透传 ACP） */
  CatalogSource?: string;
  /** 选表块服务端字段：直连数据源连接 ID（与 CatalogSource 配套；仅供后端绑定分析空间，不透传 ACP） */
  ConnectionId?: string;
  /** 选指标块服务端字段：指标模型 ID（非表 uri 的 resource_link 块；仅供后端写入分析空间，不透传 ACP） */
  ResourceId?: string;
}

/** 计划调度时间配置 */
declare interface ScheduledTimeConfig {
  /** 调度时区，IANA 时区 ID */
  ScheduledTimeZone?: string | null;
  /** 调度生效开始时间参数格式：毫秒时间戳（UTC） */
  StartTime?: string | null;
  /** 调度生效结束时间参数格式：毫秒时间戳（UTC） */
  EndTime?: string | null;
  /** 周期类型枚举值：DAY_CYCLE： 天HOUR_CYCLE： 小时MINUTE_CYCLE： 分钟WEEK_CYCLE： 周 */
  CycleType?: string | null;
  /** 周期步长 */
  CycleNum?: number | null;
}

/** Schema信息 */
declare interface Schema {
  /** schema名称 */
  Name: string;
  /** 描述。注意：此字段可能返回null，表示取不到有效值 */
  Comment?: string;
  /** 属性。注意：此字段可能返回null，表示取不到有效值 */
  Properties?: KVPair[];
  /** 审计信息。注意：此字段可能返回null，表示取不到有效值 */
  Audit?: Audit;
  /** owner信息 */
  MetaOwner?: MetaOwner;
  /** 资产全局唯一ID，通过WedataAssetUIDUtils.generateUID生成 */
  AssetGuid?: string;
  /** 当前用户对该schema的权限信息。注意：此字段可能返回null，请求中未开启FetchPermissions时不返回 */
  PermissionDetail?: PermissionDetail;
  /** 标签信息列表。注意：此字段可能返回null，请求中未开启FetchTags时不返回 */
  Tags?: CommonTagInfo[] | null;
}

/** 统一搜索出参 */
declare interface SearchAssetRsp {
  /** 结果列表 */
  Items?: SearchResult[] | null;
  /** 分页token，不为空时表示还有下一页数据，作为参数PageToken传递 */
  NextPageToken?: string | null;
}

/** 统一搜索返回结果 */
declare interface SearchResult {
  /** 资产全名 */
  FullName?: string | null;
  /** 资产全局ID */
  AssetGuid?: string | null;
  /** 各资产类别下的唯一ID */
  AssetId?: string | null;
  /** 资产名称 */
  AssetName?: string | null;
  /** 资产类型，参见ListEntityTypeMetas返回的EntityType */
  AssetType?: string | null;
  /** 用户活动 */
  UserActivityInfo?: UserActivityInfo | null;
  /** 热度，值范围：[1,2,3,4] */
  Popularity?: string | null;
  /** 资产标签 */
  Tags?: TagInfo[] | null;
  /** 责任人 */
  Owner?: Owner | null;
  /** 最近更新时间，毫秒时间戳 */
  ModifiedTime?: string | null;
  /** 描述 */
  Comment?: string | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 工作空间文件夹路径（废弃） */
  WorkspaceFolderPath?: string | null;
  /** 高亮(废弃) */
  Highlighting?: Highlighting[] | null;
  /** 各类资产扩展信息 */
  Properties?: KVPair[] | null;
  /** 工作空间文件夹路径 */
  WorkspacePath?: string | null;
  /** 字段信息 */
  FieldInfo?: FieldInfo[] | null;
  /** 废弃 */
  SignalLevel?: string | null;
  /** 热度值 */
  PopularityQuantity?: string | null;
  /** 高亮 */
  HighlightingInfo?: HighlightingInfo | null;
  /** 字段标签列表，返回资产下所有字段上打的标签信息，用于展示字段级标签；每项包含 LabelId、LabelName、LabelType、FieldName、FieldType */
  FieldTags?: FieldTagInfo[] | null;
  /** 资产别名列表。使用场景：仅指标、语义模型等业务资产支持多别名，其他资产类型返回空列表。前端可选择在资产名后面以【别名1、别名2】的形式展示 */
  Aliases?: string[] | null;
  /** 资产元数据来源。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。仅catalog类资产（CATALOG/SCHEMA/TABLE/VIEW/MODEL/VOLUME/FUNCTION/TABLE_COLUMN）返回该字段，非catalog类资产该字段为空字符串。 */
  CatalogSource?: string | null;
}

/** 语义模型 */
declare interface SemanticModelVO {
  /** ID */
  Id?: string | null;
  /** 标识 */
  Name?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 名称 */
  Label?: string | null;
  /** 元数据状态: 3-草稿 1-已发布 2-已下线 */
  MetadataStatus?: number | null;
  /** 负责人ID */
  OwnerId?: string | null;
  /** 负责人 */
  OwnerName?: string | null;
  /** 关联指标ID列表 */
  RelatedMetricIdList?: string[] | null;
  /** 关联指标列表 */
  RelatedMetricList?: SimpleMetricVO[] | null;
  /** 主节点 */
  MainNode?: SourceVO | null;
  /** 节点树 */
  NodeTree?: NodeTreeVO | null;
  /** 发布人ID */
  PublishUserId?: string | null;
  /** 发布人 */
  PublishUserName?: string | null;
  /** 发布时间（毫秒时间戳） */
  PublishTime?: string | null;
  /** 应用ID */
  TenantId?: string | null;
  /** 主账号ID */
  OwnerUserId?: string | null;
  /** 子账号ID */
  UserId?: string | null;
  /** 唯一ID */
  UniqueId?: string | null;
  /** 读写权限: 0-只读 1-可读写 */
  PermissionStatus?: number | null;
  /** 表列表 */
  TableList?: SourceVO[] | null;
  /** YAML ID */
  YamlId?: string | null;
  /** 创建来源类型: 0-表单创建 1-YAML创建 */
  CreateSourceType?: number | null;
  /** 创建人ID */
  CreateUserId?: string | null;
  /** 创建人 */
  CreateUserName?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: string | null;
  /** 更新人ID */
  UpdateUserId?: string | null;
  /** 更新人 */
  UpdateUserName?: string | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: string | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 工作空间名 */
  WorkspaceName?: string | null;
  /** 目录ID */
  CatalogId?: string | null;
  /** 目录名 */
  CatalogName?: string | null;
  /** 权限点列表 */
  PermissionPoints?: number[] | null;
  /** 关联维度列表 */
  RelatedDimensionList?: SimpleDimensionVO[] | null;
  /** 标签列表 */
  Tags?: TagRefVO[] | null;
  /** 逻辑视图列表 */
  LogicalViewList?: SimpleLogicalViewVO[] | null;
  /** 目录来源：TCC / SETATS；直连场景为空串 */
  CatalogSource?: string | null;
  /** 主表数据源类型：主表直连时为主表数据源类型（如 MYSQL / DORIS）；主表为逻辑视图时取主逻辑视图的数据源类型；平台接入（METALAKE / SETATS）或无主表时为空串 */
  DatasourceType?: string | null;
}

/** Force级联下线时因无权限等原因被跳过下线的对象明细（design §3.6） */
declare interface SemanticSkippedOfflineItem {
  /** 对象类型：METRIC / MODEL / DIMENSION / ENTITY */
  ItemType?: string;
  /** 对象ID */
  ItemId?: number;
  /** 对象名称（label优先，name兜底），用于前端展示 */
  ItemName?: string;
  /** 跳过原因（如「当前用户没有该指标的Manage权限，已跳过下线」），面向前端提示的可读文案 */
  Reason?: string;
}

/** 会话任务状态单条结果 */
declare interface SessionStatusItem {
  /** 对话 Session ID */
  SessionId?: string;
  /** 沙箱 Runtime ID */
  RuntimeId?: string;
  /** 任务运行状态: planning/working/pending/completed/failed */
  TaskStatus?: string;
}

/** 查询会话任务状态的单条查询项 */
declare interface SessionStatusQueryItem {
  /** 沙箱 Runtime ID */
  RuntimeId?: string;
  /** 对话 Session ID */
  SessionId?: string;
}

/** 维度简要信息 */
declare interface SimpleDimensionVO {
  /** 维度ID */
  Id?: string | null;
  /** 维度标识 */
  Name?: string | null;
  /** 维度标签 */
  Label?: string | null;
  /** 维度类型: 0-普通维度 1-时间维度 2-字典维度 */
  Type?: number | null;
  /** 维度描述 */
  Description?: string | null;
  /** 维度字段名 */
  ColName?: string | null;
  /** 维度参数JSON */
  TypeParam?: DimensionTypeParamVO | null;
  /** 字典编码ID */
  DictCodeId?: string | null;
  /** 来源ID */
  SourceId?: string | null;
  /** 来源表信息 */
  Source?: SourceVO | null;
  /** 负责人ID */
  OwnerId?: string | null;
  /** 负责人名称 */
  Owner?: string | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: string | null;
  /** 逻辑视图ID */
  LogicalViewId?: string | null;
  /** 逻辑视图名 */
  LogicalViewName?: string | null;
  /** 来源类型: 0-数据表 1-逻辑视图 */
  SourceCategory?: number | null;
  /** 是否有该维度的查询权限 */
  HasColumnPermission?: boolean | null;
  /** 维度关联的全部来源字段（指标详情/模型详情的维度展示用），物理表和逻辑视图均支持多个、可混合 */
  SourceList?: DimensionSourceVO[] | null;
  /** 关联来源数量（= SourceList 长度，单来源维度为 1） */
  SourceCount?: number | null;
}

/** 简要逻辑视图信息 */
declare interface SimpleLogicalViewVO {
  /** 逻辑视图ID */
  Id?: string | null;
  /** 逻辑视图名称 */
  Name?: string | null;
  /** 逻辑视图描述 */
  Description?: string | null;
}

/** 简要指标 */
declare interface SimpleMetricVO {
  /** 指标ID */
  Id?: string | null;
  /** 指标英文名 */
  Name?: string | null;
  /** 指标标签 */
  Label?: string | null;
  /** 指标业务口径 */
  Description?: string | null;
  /** 指标技术口径 */
  CalculateDescription?: string | null;
  /** 指标备注 */
  Note?: string | null;
  /** 指标等级: 0-未定义 1-T1 2-T2 3-T3 */
  MetricLevel?: number | null;
  /** 指标类型: 0-简单指标 1-派生指标 2-转化指标 3-比例指标 4-累积指标等 */
  Type?: number | null;
  /** 技术负责人ID */
  DevelopOwnerId?: string | null;
  /** 技术负责人名称 */
  DevelopOwnerName?: string | null;
  /** 业务负责人ID */
  BusinessOwnerId?: string | null;
  /** 业务负责人名称 */
  BusinessOwnerName?: string | null;
  /** 元数据状态: 3-草稿 1-已发布 2-已下线 */
  MetadataStatus?: number | null;
  /** 指标首字母索引 */
  Index?: string | null;
  /** 偏移窗口 */
  OffsetWindow?: OffsetWindowVO | null;
  /** 指标过滤条件 */
  Filter?: string | null;
  /** 来源ID */
  SourceId?: string | null;
  /** 依赖指标SourceId列表 */
  RelatedSourceIdList?: string[] | null;
  /** 逻辑视图 ID（与 SourceId 二选一，SourceCategory=1 时有值） */
  LogicalViewId?: string | null;
  /** 来源类型：0-数据源表 1-逻辑视图 */
  SourceCategory?: number | null;
  /** 依赖的简单指标的 LogicalViewId 列表（仅衍生指标有值，与 RelatedSourceIdList 互补：衍生指标可同时依赖数据表指标和逻辑视图指标，前端需两个列表都读取才能拿到完整的依赖来源集合） */
  RelatedLogicalViewIdList?: string[] | null;
}

/** 单字段分区 */
declare interface SingleFieldPartitioning {
  /** 分区字段 */
  FieldName: string;
}

/** 数据源 */
declare interface SourceVO {
  /** ID */
  Id?: string;
  /** 目录名 */
  CatalogName?: string;
  /** 库名 */
  DatabaseName?: string;
  /** 表名 */
  TableName?: string;
  /** 数据源 ID */
  DatasourceId?: string;
  /** 表类型。直连（AccessType=1）：数据源 ConnectionType（MYSQL / DORIS / ...）；非直连（AccessType=2）：TCC / SETATS */
  TableType?: string;
  /** 接入类型：1=DIRECT（直连数据源）2=PLATFORM（非直连 / 平台接入） */
  AccessType?: number;
  /** 数据源名称 */
  DatasourceName?: string | null;
}

/** git检出规则 */
declare interface SparseCheckoutConfig {
  /** 是否启用稀疏检出 */
  Enabled?: boolean | null;
  /** 是否使用 cone 模式（推荐 true，按目录匹配更高效） */
  ConeMode?: boolean | null;
  /** 稀疏检出路径列表（如 ["src/module-a/", "docs/"]） */
  Patterns?: string[] | null;
}

/** 用户基础展示信息 */
declare interface StandardUserInfo {
  /** 用户UIN */
  UserUin?: string;
  /** 用户名 */
  UserName?: string;
  /** 昵称 */
  Nickname?: string;
  /** 0: 普通用户 1: entraId用户 */
  UserTag?: string;
}

/** 启动计算资源返回结果 */
declare interface StartComputeRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 停止计算资源返回结果 */
declare interface StopComputeRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 表信息 */
declare interface TableInfo {
  /** 表名称 */
  Name?: string | null;
  /** 描述 */
  Comment?: string | null;
  /** 字段信息 */
  Columns?: ColumnInfo[] | null;
  /** 属性值 */
  Properties?: KVPair[] | null;
  /** 分区 */
  Partitioning?: Partitioning[] | null;
  /** 索引 */
  Indexes?: Index[] | null;
  /** 编辑者 */
  Audit?: Audit | null;
  /** 表版本 */
  TableFormat?: string | null;
  /** owner信息 */
  MetaOwner?: MetaOwner | null;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 总文件数 */
  FilesCount?: string | null;
  /** 总数据量大小 */
  FilesSize?: string | null;
  /** 表类型- Managed 内部- External 外部 */
  TableType?: string | null;
  /** 特征表类型：Online-在线表 Offline-离线表 空字符串-非特征表 */
  FeatureTableType?: string;
  /** 特征表详细信息，仅当FeatureTableType不为空时有值 */
  FeatureTableDetail?: FeatureTableDetail;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 表级标签列表，仅当请求中FetchOption.FetchTags=true时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
}

/** 标签 */
declare interface Tag {
  /** 名称 */
  Name?: string | null;
  /** 值 */
  Value?: string | null;
  /** 标签类型，参考 LabelType 枚举：0=未知，1=治理标签，2=自定义标签，3=属性标签，4=脱敏标签 */
  Type?: number | null;
}

/** 创建标签的单个结果（CreateTags 返回的 Tags[] 元素） */
declare interface TagIdRelation {
  /** 创建的标签ID */
  TagId?: string;
  /** 该标签下创建的标签值ID列表 */
  TagValueIds?: string[];
}

/** 标签信息，入参时用于指定打标标签，出参时返回资产已打的标签（入参+出参共用） */
declare interface TagInfo {
  /** 标签ID（入参必填） */
  LabelId: string;
  /** 标签名称（入参必填） */
  LabelName: string;
  /** 标签类型（入参必填）枚举值：1：GOVERNANCE_LABEL：治理标签（标签管理页手动创建）2：CUSTOM_LABEL：自定义标签（打标时自动创建）3：PROPERTY_LABEL：属性标签（Key-Value键值对）4：DESENSITIZATION_LABEL：脱敏标签（与脱敏策略绑定） */
  Type: number;
  /** 标签值ID（可选）；属性标签可为0；LabelType=4（脱敏标签）时非必填 */
  LabelValueId?: string;
  /** 标签值（可选）；LabelType=4（脱敏标签）时非必填 */
  LabelValue?: string;
  /** 【仅出参，入参无需填写】标签是否已被物理删除（true=已删除） */
  IsDeleted?: boolean;
  /** 【仅入参，出参不返回】是否自动创建自定义标签（可选，默认 false）；true=当 LabelName 非空且标签不存在时，自动创建 LabelType=2（CUSTOM_LABEL）的自定义标签；false=仅使用已有标签打标，标签不存在时报错 */
  CreateCustomLabel?: boolean;
}

/** GetTags 出参中标签信息结果 */
declare interface TagInfoResult {
  /** 标签ID；对应 ListTags 返回的 Items[].TagId */
  TagId?: string;
  /** 标签名称；对应 ListTags 返回的 Items[].TagName */
  TagName?: string;
  /** 该标签下的标签值结果列表；请求时传了 TagValueIds 则仅返回对应值，未传则返回空列表 */
  TagValues?: TagValueResultItem[];
}

/** ListTags出参中标签条目 */
declare interface TagItem {
  /** 标签主键ID */
  TagId?: string;
  /** 标签名称 */
  TagName?: string;
  /** 标签描述 */
  Description?: string;
  /** 工作空间：all-跨工作空间，其他值-工作空间隔离 */
  WorkspaceId?: string;
  /** 管控状态；枚举值：1-UNCONTROLLED:未管控，2-SYSTEM_CONTROLLED:系统定义已管控，3-CUSTOMER_CONTROLLED:用户自定义已管控 */
  Control?: number;
  /** 创建人腾讯云子账号UIN */
  CreateUserUin?: string;
  /** 最后修改人腾讯云子账号UIN */
  UpdateUserUin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: string;
  /** 更新时间（毫秒时间戳） */
  ModifyTime?: string;
  /** 标签值列表；TagType=4（脱敏标签）时可为空 */
  TagValues?: TagValueItem[];
  /** 标签类型；枚举值：1-GOVERNANCE_LABEL:治理标签，2-CUSTOM_LABEL:自定义标签，3-PROPERTY_LABEL:属性标签，4-DESENSITIZATION_LABEL:脱敏标签 */
  Type?: number;
  /** 标签来源类型：1-系统，2-自定义 */
  SourceType?: number;
  /** 安全规范类型（仅Type=4有效）；枚举值：PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA */
  SecurityTypes?: string[];
  /** 关联的脱敏策略简要信息（仅Type=4时回填） */
  MaskPolicy?: TagMaskPolicyBrief;
  /** 是否已软删进回收站（v3.5 新增）；ListTags 恒返回 false（回收站不通过 OpenAPI 暴露） */
  IsDeleted?: boolean;
  /** 删除人 UIN（仅 IsDeleted=true 时有值） */
  DeletedBy?: string;
  /** 删除时间（13 位毫秒时间戳，仅 IsDeleted=true 时有值；0 表示未知） */
  DeletedTime?: string;
}

/** 标签关联的脱敏策略简要信息（ListTags 返回的 Items[].MaskPolicy） */
declare interface TagMaskPolicyBrief {
  /** 脱敏策略 ID（前端用于跳转脱敏策略详情页） */
  PolicyId?: string;
  /** 脱敏策略名称 */
  PolicyName?: string;
  /** 关联建立时间（13位时间戳） */
  BindTime?: string;
}

/** 标签引用 */
declare interface TagRefVO {
  /** 标签ID */
  LabelId?: string | null;
  /** 标签值ID */
  LabelValueId?: string | null;
  /** 标签名称 */
  LabelName?: string | null;
  /** 标签值 */
  LabelValue?: string | null;
  /** 是否已失效 */
  Stale?: boolean | null;
}

/** 标签值信息 */
declare interface TagValueInfo {
  /** 标签值ID。ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中必填，可通过 ListTags 接口出参 Items[].TagValues[].TagValueId 获取，也可通过 CreateTagValues 创建后获取；按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中无需传入；查询接口出参中回填。ID 不存在或已删除时接口报错 TagValueNotExist */
  TagValueId?: string;
  /** 标签值内容。按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中必填；ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中无需传入，服务端忽略；查询接口出参中回填 */
  TagValue?: string;
  /** 标签来源，枚举值：0=未指定 1=用户直绑 2=用户组继承 3=两者都有。仅查询接口出参中返回；所有写接口均无需传入，服务端忽略 */
  Source?: number;
  /** 继承来源的用户组名称列表（标签来源 Source=1 用户直绑时为空）。仅查询接口出参中返回；所有写接口均无需传入，服务端忽略 */
  GroupNames?: string[];
}

/** ListTags出参中标签值条目 */
declare interface TagValueItem {
  /** 标签值主键ID */
  TagValueId?: string;
  /** 所属标签ID */
  TagId?: string;
  /** 标签值内容 */
  TagValue?: string;
  /** 标签值权重，正整数；值越小排序越靠前，默认为1 */
  Weight?: number;
  /** 创建人腾讯云子账号UIN */
  CreateUserUin?: string;
  /** 最后修改人腾讯云子账号UIN */
  UpdateUserUin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: string;
  /** 更新时间（毫秒时间戳） */
  ModifyTime?: string;
}

/** 标签和值的查询项，GetTags 接口 QueryItems 列表的元素（仅入参） */
declare interface TagValueQueryItem {
  /** 标签ID（必填）；来源：ListTags 返回的 Items[].TagId */
  TagId: string;
  /** 该标签下要查询的标签值ID列表（可选，不传则返回 TagValues 为空列表）；来源：ListTags 返回的 Items[].TagValues[].TagValueId */
  TagValueIds?: string[];
}

/** GetTags 出参中标签值结果项 */
declare interface TagValueResultItem {
  /** 标签值ID；对应 ListTags 返回的 Items[].TagValues[].TagValueId */
  TagValueId?: string;
  /** 标签值内容；对应 ListTags 返回的 Items[].TagValues[].TagValue */
  TagValue?: string;
}

/** 任务重试策略 */
declare interface TaskRetryStrategy {
  /** 最多重试次数，默认3 */
  MaxRetryTimes?: number | null;
  /** 重试之间等待时间，默认5 */
  RetryBetweenWaitTime?: number | null;
  /** 重试之间等待时间单位毫秒：MILLISECOND秒：SECOND分钟（默认）：MINUTE小时：HOUR */
  RetryBetweenWaitTimeUnit?: string | null;
  /** 任务运行失败时重试开关，默认为true */
  TaskRunFailureRetrySwitch?: boolean | null;
  /** 任务运行超时时重试开关，默认为false */
  TaskRunTimeoutRetrySwitch?: boolean | null;
}

/** 任务运行条件规则 */
declare interface TaskRunConditionRule {
  /** 上游任务ID */
  UpstreamTaskId?: string | null;
  /** 上游任务名称 */
  UpstreamTaskName?: string | null;
  /** 任务可运行条件支持的状态值： - SUCCESS: 成功 - FAILED: 失败 - UPSTREAM_FAILED: 上游失败 - EXCLUDED: 排除运行 */
  AllowedStates?: string[] | null;
}

/** 任务调度参数（运行/重跑工作流时的自定义参数） */
declare interface TaskSchedulingParameterBrief {
  /** 参数名 */
  ParamKey?: string | null;
  /** 参数值 */
  ParamValue?: string | null;
}

/** ### `TaskTypePropertyList` 中 `TaskTypeProperty` 针对不同任务类型需要填写不同的 key 和 value；### 1. NOTEBOOK 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || ------------ | ----------------- | ---------------------------------- | ----------------------- || Source | 来源 | 只支持填2或5,来源 2:GIT, 5:工作空间 | 是 || NotebookPath | Notebook 相对路径 | Source为5时，需从（ListFiles）获取 | Source 为 2、5 时，必填 |### 2. DATA_INTEGRATION 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || --------------------- | -------------------- | --------------------------------------- | -------- || Source | 来源 | 必填:4,表示来源为COS | 是 || TemplatePath | 数据接入任务配置路径 | 需从（ListBatchIngestionTasks）接口获取 | 是 || DataIntegrationTaskId | 数据接入任务ID | 需从（ListBatchIngestionTasks）接口获取 | 是 |### 3. RUN_WORKFLOW 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || ---------- | ---------- | ----------------------------- | -------- || WorkflowId | 选择工作流 | 需从（ListWorkflows）接口获取 | 是 |### 4. SQL 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || --------------- | ----------- | --------------------------------------------- | -------------------- || Source | 来源 | 只支持填2或5,来源 2:GIT, 5:工作空间 | 是 || SqlPath | SQL脚本路径 | SQL脚本路径 | Source 为 2 时，必填 || CodeFileName | 文件名称 | Source为5时，需从（ListReleasedQueries）接口获取 | 否 || CodeFileId | 文件ID | Source为5时，需从（ListReleasedQueries）接口获取 | Source 为 5 时，必填 || CodeFileVersion | 文件版本 | Source为5时，需从（ListReleasedQueries）接口获取 | 否 |### 5. PYTHON 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || ---------- | -------------- | -------------------------------------- | -------- || Source | 来源 | 只支持填2或5,来源 2:GIT, 5:工作空间 | 是 || SourcePath | Python脚本路径 | Source为5时，需从（ListFiles）接口获取 | 是 |### 6. DATA_QUALITY（质量监控）任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || -------------- | ---------------- | --------------------------------------------- | -------- || Source | 来源 | 必填:4,表示来源为COS | 是 || TemplatePath | 质量监控配置路径 | 需从（ListDataQualityTaskSummaries）接口获取 | 是 || SourceUniqueId | 质量监控ID | 需从（ListDataQualityTaskSummaries）接口获取 | 是 || ExecutionType | 执行类型 | 必填:SQL | 是 || AfterAspect | 质量任务后置切面 | 需从（ListDataQualityTaskSummaries）接口获取 | 否 || BeforeAspect | 质量任务前置切面 | 需从（ListDataQualityTaskSummaries）接口获取 | 否 |### 7. IF_ELSE 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || ---------- | -------- | --------------- | -------- || Conditions | 条件列表 | IF-ELSE条件配置 | 是 |### 8. FOR_EACH 任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || -------------- | ------------ | ---------------------------------- | -------- || MaxConcurrency | 最大并发数 | 最大并发数，默认为1 | 是 || MaxIterations | 最大迭代次数 | 最大迭代次数，默认1000 | 是 || LoopDataArray | 循环参数 | JSON格式的数组，或 {{}} 包裹的变量 | 是 |### 9. RAY_JOB（Ray作业）任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || -------------- | -------------------- | ---------------------------------- | -------- || RunMode | 运行方式 | 运行方式，取值：SERVERLESS（按需拉起集群）/ DEDICATED（提交到指定集群）。默认 DEDICATED | 是 || Entrypoint | 入口指令 | 入口指令 | 是 || JobConfig | 任务配置 | 如存储配置 + 计算环境。传值请参考前端页面保存Ray作业任务时调用UpdateWorkflow。Image请调用DLC接口ListImages接口Url字段获取 | RunMode 为 SERVERLESS 时，必填 || ClusterId | Ray 集群 | 需从所选计算资源下已配置的 Ray 集群（引擎）列表中选择，可通过计算资源相关接口获取 | RunMode 为 DEDICATED 时，必填 || Source | 任务来源 | 任务来源，取值：1（本地文件）/ 5（工作空间） | 是 || JobPackage | 任务来源文件地址 | 任务来源路径：Source 为 1 时存本地上传文件的 COS 地址（支持 .zip / .py 文件）；Source 为 5 时存所选工作空间文件/文件夹路径 | 是 || JobPackageName | 任务来源本地文件名 | 任务来源本地文件名 | Source 为 1 时，必填 || CodeFileId | 代码文件ID | Source 为 5 时，需从工作空间文件选择组件获取所选文件/文件夹对应的ID | Source 为 5 时，必填 || WorkspaceEntryType | 工作空间入口类型 | Source 为 5 时，所选工作空间条目的类型：FILE（文件）/ FOLDER（文件夹），由前端选择器随选择目标自动写入 | Source 为 5 时，必填 |### 10. DEPENDENCY_SENSOR（依赖检查）任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || --------------------------- | -------------- | ---------------------------------------------------------- | -------- || checkIntervalSeconds | 检查间隔（秒） | 轮询检查间隔，数字字符串，取值 5~600，缺省默认 10 | 否 || workflowDependencyCondition | 依赖工作流配置 | 依赖条件 JSON 字符串，结构见下方说明 | 是 |> 说明：> 1. 属性键大小写敏感，仅允许以上两个 key，不允许重复或出现未知 key。> 2. 该任务类型不支持 `RuntimePropertyList`，传入会报错。#### workflowDependencyCondition 结构```json{ "condition": { "dependencies": [ { "workflowId": "被依赖工作流ID", "workflowName": "工作流名称", "taskIds": [], "timeOffsetExpression": "${yyyyMMdd-1d}", "expectedState": "SUCCESS", "logicalRelWithPre": "and" } ] }}```| 字段 | 是否必需 | 描述 || -------------------- | ---------------------- | -------------------------------------------------------------------- || dependencies | 是 | 依赖项列表，1~20 项 || workflowId | 是 | 被依赖工作流 ID，不能等于当前工作流自身 ID || workflowName | 否 | 工作流名称快照，仅用于回显，读取时以最新名称覆盖 || taskIds | 否 | 本期必须为空数组（表示依赖整个工作流），传非空值会被忽略 || timeOffsetExpression | 是 | 时间偏移表达式，格式见下 || expectedState | 是 | 期望上游状态，本期仅支持 `SUCCESS` || logicalRelWithPre | 首项可空，其余项必填 | 与前一项的逻辑关系，本期仅支持 `and` |**timeOffsetExpression 格式**：`${基础格式[±N单位]}`- 基础格式：`yyyy` / `yyyyMM` / `yyyyMMdd` / `yyyyMMddHH` / `yyyyMMddHHmm` / `yyyyMMddHHmmss`- 偏移单位（大小写敏感）：`y`（年）/ `M`（月）/ `w`（周）/ `d`（天）/ `H`（时）/ `m`（分）/ `s`（秒）- 不允许包含空格- 示例：`${yyyyMMdd}`、`${yyyyMMdd-1d}`、`${yyyyMM+1y}`### 11. JAR（Spark Jar）任务类型#### 属性配置| 属性键 | 属性名称 | 描述 | 是否必需 || ------------ | ------------ | -------------------------------------------------------------------------------------------- | -------- || Source | 来源 | 只支持填 5，表示来源为工作空间 | 是 || SourcePath | Jar 文件路径 | 工作空间中 Jar 文件的完整路径，必须以 `.jar` 结尾（不区分大小写） | 是 || MainClass | 主类 | 作业入口类全限定名，如 `com.example.JobMain`，长度 1~128 | 是 || ProgramArgs | 程序参数 | 传给 main 方法的参数，单个字符串，多个参数以空格分隔，长度不超过 65536，支持 `${}` 参数 | 否 || EngineConfig | 引擎参数 | Spark 参数（SparkConfig，最多 100 项，key 唯一）及数据访问策略（RoleArn，数字字符串） | 否 |> 说明：> 1. 仅支持作业集群（DATA_COMPUTE），不支持交互式集群。> 2. 资源配置通过 `RuntimePropertyList` 传入，参见下方 RuntimePropertyList 说明（ResourceMode、ExecutorCU 等）。### RuntimePropertyList任务运行参数列表，用于配置任务运行时的计算资源，与 TaskTypePropertyList（任务扩展属性）区分：TaskTypePropertyList 承载任务自身的业务配置（如脚本来源、路径等），RuntimePropertyList 承载任务运行时的资源配置（如资源模式、CU规格、Executor数量等）。主要适用于需要配置计算资源的任务类型（如 NOTEBOOK、PYTHON）。具体可填写的属性键以任务类型属性配置为准，可通过 ListWorkflowTaskTypeProperties 接口获取（propertyType 为 RUNTIME 的属性项）。常见运行参数键说明：| 属性键 | 属性名称 | 描述 | 必填性（联动条件满足时） | 默认值 || ---------- | -------------- | ---------------------------------- | -------- | -------- || ResourceMode | 资源模式 | 1：分布式；2：单节点 | 是 | 1 || ConfigType | 配置类型 | DEFAULT：默认配置；CUSTOM：自定义配置 | 是 | DEFAULT || ExecutorAllocation | Executor分配模式 | DYNAMIC：动态分配；FIXED：固定分配 | 是（分布式且自定义配置时） | DYNAMIC || ExecutorMinNum | Executor最小个数 | 正整数 | 是（动态分配时） | 1 || ExecutorMaxNum | Executor最大个数 | 正整数 | 是（动态分配时） | 1 || ExecutorFixedNum | Executor固定个数 | 正整数 | 否（固定分配时） | - || ExecutorCU | Executor资源规格 | small / medium / large / xlarge / 4xlarge | 否（分布式且自定义配置时） | - || DriverCU | Driver资源规格 | small / medium / large / xlarge / 4xlarge | 否（分布式且自定义配置时 或者单节点时） | - || ExecutorGPU | Executor GPU数量 | 0表示不使用GPU | 否（分布式且自定义配置时） | - || DriverGPU | Driver GPU数量 | 0表示不使用GPU | 否（分布式且自定义配置时） | - || Style | 配置样式 | UI / JSON | 是（自定义配置时） | UI |补充说明：1. "必填性"指属性配置中的必填标记，仅当属性联动条件（如 ResourceMode=1 且 ConfigType=CUSTOM）满足时才触发必填校验；2. ConfigType 为 DEFAULT（默认配置）时，需调用 ListComputeResourceOptions 接口获取所选计算资源的默认规格值，并将其填充到运行参数（ExecutorCU、DriverCU、ExecutorMinNum、ExecutorMaxNum 等）后传入；ConfigType 为 CUSTOM（自定义配置）时，运行参数由调用方自行指定； */
declare interface TaskType {
  /** 任务类型：SQL：用于执行SQL查询和数据处理操作；DATA_INTEGRATION：用于离线数据接入操作；NOTEBOOK：用于运行Notebook脚本；RUN_WORKFLOW：用于执行嵌套工作流；PYTHON：用于运行Python脚本；RAY_JOB：用于运行Ray作业；DATA_QUALITY：用于数据质量监控；IF_ELSE：用于条件分支判断；FOR_EACH：用于循环遍历执行； */
  TaskTypeName?: string | null;
  /** Notebook 类型扩展信息 */
  Notebook?: TaskTypeNotebookExt | null;
  /** 任务扩展属性列表，具体填写参考TaskType.TaskPropertyList描述 */
  TaskTypePropertyList?: TaskTypeProperty[] | null;
  /** 运行时属性列表，具体填写参考TaskType.RuntimePropertyList描述 */
  RuntimePropertyList?: TaskTypeProperty[] | null;
}

/** （本对象在TaskType内已废弃，统一使用TaskType.TaskTypePropertyList）Notebook 类型任务扩展 */
declare interface TaskTypeNotebookExt {
  /** 脚本来源。取值：SCRIPT_SOURCE_LOCAL（本地）/ SCRIPT_SOURCE_GIT（Git 仓库）/SCRIPT_SOURCE_CFS（CFS 文件系统）/ SCRIPT_SOURCE_COS（COS 对象存储）/SCRIPT_SOURCE_WORKSPACE（工作空间） */
  Source?: string | null;
  /** 前端显示使用，对执行平台无意义 */
  DisplayPath?: string | null;
  /** Notebook 相对路径 */
  NotebookPath?: string | null;
  /** Notebook 绝对路径 */
  NotebookAbsolutePath?: string | null;
}

/** 任务类型属性键值对 */
declare interface TaskTypeProperty {
  /** 属性键名。用于TaskType内的入参时，若不传或为空，该属性项被服务端静默忽略（不报错），等同于该属性未配置。合法 PropertyKey 清单请参考TaskType中描述。 */
  PropertyKey?: string | null;
  /** 属性值 */
  PropertyValue?: string | null;
}

/** 训练数据配置 */
declare interface TrainingData {
  /** Catalog名称（必填，三段式第一部分），可通过 ListCatalogs 接口获取（返回 Items[].Name） */
  Catalog: string;
  /** Schema名称（必填，三段式第二部分），可通过 ListSchemas 接口获取（返回 Items[].Name） */
  Schema: string;
  /** Table名称（必填，三段式第三部分），可通过 ListTables 接口获取（返回 Items[].Name） */
  Table: string;
  /** 目标标签列（必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；分类为结果列、回归为标签列、时序预测为预测目标列 */
  TargetLabel?: Label;
  /** 忽略的列（可选），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name） */
  DiscardedLabels?: Label[];
  /** 时序预测 时间列（可选，仅预测类型需要），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name） */
  PredictionLabel?: Label;
  /** 时间间隔单位 */
  EvaluationInterval?: string;
  /** 时序步长 */
  ForecastHorizon?: number;
  /** 结果集Catalog名称（可选，三段式第一部分），可通过 ListCatalogs 接口获取（返回 Items[].Name） */
  StorageCatalog?: string;
  /** 结果集Schema名称（可选，三段式第二部分），可通过 ListSchemas 接口获取（返回 Items[].Name） */
  StorageSchema?: string;
  /** 结果集Table名称（可选，三段式第三部分），可通过 ListTables 接口获取（返回 Items[].Name） */
  StorageTable?: string;
  /** 选中的列（可选），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name） */
  SelectedLabels?: Label[];
  /** 特征查找配置 */
  FeatureLookup?: FeatureLookup[];
}

/** 截断分区策略 */
declare interface TruncatePartitioning {
  /** 字段名 */
  FiledName: string;
  /** 截取长度 */
  Width: string;
}

/** UnbindWorkflowBundleRsp */
declare interface UnbindWorkflowBundleRsp {
  /** 操作状态，true 表示成功 */
  Status?: boolean | null;
}

/** 更新分析空间响应 */
declare interface UpdateAnalysisSpaceRsp {
  /** 已更新的分析空间唯一标识，与请求中的 AnalysisSpaceId 一致。 */
  AnalysisSpaceId?: string;
  /** 仅提交模型策略时返回更新后的版本。 */
  PolicyRevision?: string | null;
}

/** 修改数据目录信息响应 */
declare interface UpdateCatalogRsp {
  /** 是否成功 */
  Result?: boolean;
}

/** 更新计算资源返回结果 */
declare interface UpdateComputeRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 修改控制台用户组响应 */
declare interface UpdateConsoleGroupRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 修改控制台用户响应 */
declare interface UpdateConsoleUsersRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 更新实体权限响应 */
declare interface UpdateEntityPermissionRsp {
  /** 是否全部成功 */
  AllSuccess?: boolean;
  /** 失败的项 */
  FailedItems?: PermissionFailItem[];
}

/** 更新文件夹回包 */
declare interface UpdateFolderRsp {
  /** 更新文件夹结果，true为成功 */
  Status?: boolean;
}

/** 修改函数信息响应 */
declare interface UpdateFunctionRsp {
  /** 更新后的函数信息 */
  Function?: FunctionInfo;
}

/** 修改存储位置响应 */
declare interface UpdateLocationRsp {
  /** 修改后的存储位置详情 */
  Location?: LocationInfo;
  /** COS 文件事件订阅明细（未订阅时为空） */
  FileEventSubscription?: CosEventSubscription;
}

/** 修改模型信息响应 */
declare interface UpdateModelRsp {
  /** 更新后的模型信息 */
  Model?: ModelInfo;
}

/** 修改模型版本信息响应 */
declare interface UpdateModelVersionRsp {
  /** 更新后的模型版本信息 */
  ModelVersion?: ModelVersionInfo;
}

/** 修改脱敏策略关联的 wrapper（三态语义：不传=保持/PolicyId非空=关联或更换/PolicyId空字符串=解绑） */
declare interface UpdatePolicyAttaching {
  /** 目标策略 ID；非空=关联/更换，空字符串=解绑；来源：ListDataMaskPolicies 返回的 Items[].PolicyId；一个脱敏标签同一时刻只能关联 1 个脱敏策略 */
  PolicyId?: string;
  /** 关联调用方的工作空间 ID；关联/更换场景必填且禁止传 all；解绑场景可选 */
  WorkspaceId?: string;
}

/** 更新定时任务响应 */
declare interface UpdateScheduledTaskRsp {
  /** 定时任务 */
  Task?: ScheduledTaskDetail | null;
}

/** 修改 schema 信息响应 */
declare interface UpdateSchemaRsp {
  /** 更新后的 schema 信息 */
  Schema?: Schema;
}

/** 修改安全规范的 wrapper（区分未传与显式清空）；不传该字段=保持原值；传空数组=显式清空；传非空=覆盖更新 */
declare interface UpdateSecurityTypes {
  /** 安全规范列表（覆盖更新；空数组 = 显式清空）；取值范围：PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA */
  SecurityTypes?: string[];
}

/** 修改表字段描述响应 */
declare interface UpdateTableColumnRsp {
  /** 整体结果，true表示全部成功 */
  Result?: boolean;
  /** 失败的字段列表（部分成功场景），全部成功时为空 */
  FailedColumns?: ColumnErrorMessages[];
}

/** 修改表信息响应 */
declare interface UpdateTableRsp {
  /** 更新后的表信息 */
  Table?: TableInfo;
}

/** 修改标签入参 */
declare interface UpdateTagInfo {
  /** 标签ID（必填）；来源：ListTags 返回的 Items[].TagId 或 CreateTags 返回的 TagIds[] */
  TagId: number;
  /** 标签名称（可选；系统标签 SourceType=1 不可改） */
  Name?: string;
  /** 标签描述（可选） */
  Description?: string;
  /** 管控状态（可选，不传则保持原值不变）；枚举值：1-UNCONTROLLED，2-SYSTEM_CONTROLLED，3-CUSTOMER_CONTROLLED */
  Control?: number;
  /** 标签值列表（可选；系统标签 SourceType=1 不可改）；TagValues[].TagValueId 来源：ListTags 返回的 Items[].TagValues[].TagValueId（0 表示新增） */
  TagValues?: UpdateTagValueInfo[];
  /** 安全规范变更（仅 Type=4 脱敏标签有效）；不传=保持原值；传 SecurityTypes.Values=[]（空数组）=显式清空；传非空=覆盖更新；枚举值：PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA */
  SecurityTypes?: UpdateSecurityTypes;
  /** 脱敏策略关联变更（仅 Type=4 脱敏标签有效）；不传=保持原关联不动；PolicyId 非空=关联/更换；PolicyId 空字符串=解绑；⚠️ 一个脱敏标签同一时刻只能关联 1 个脱敏策略 */
  Policy?: UpdatePolicyAttaching;
}

/** 修改标签值入参 */
declare interface UpdateTagValueInfo {
  /** 标签值ID（必填）；0 表示新增；来源：ListTags 返回的 Items[].TagValues[].TagValueId */
  TagValueId: number;
  /** 标签值内容（可选，不传则保持原值） */
  TagValue?: string;
  /** 标签值权重（可选，不传则保持原值） */
  Weight?: number;
  /** 删除标志：true-删除该标签值，false-保留 */
  DeleteFlag?: boolean;
}

/** 修改标签响应 */
declare interface UpdateTagsRsp {
  /** 响应消息 */
  Message?: string;
  /** 受影响的标签ID列表 */
  TagIds?: string[];
}

/** 修改视图信息响应 */
declare interface UpdateViewRsp {
  /** 更新后的视图信息 */
  View?: ViewInfo;
}

/** 修改数据卷信息响应 */
declare interface UpdateVolumeRsp {
  /** 更新后的数据卷信息 */
  Volume?: Volume;
}

/** UpdateWorkflowRsp */
declare interface UpdateWorkflowRsp {
  /** 更新状态，true 表示成功 */
  Status?: boolean | null;
}

/** 修改工作空间用户组标签响应 */
declare interface UpdateWorkspaceGroupsTagsRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 更新工作空间角色结果 */
declare interface UpdateWorkspaceRoleResult {
  /** 更新工作空间角色是否成功 */
  Status?: boolean;
}

/** 修改工作空间响应 */
declare interface UpdateWorkspaceRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 修改工作空间用户标签响应 */
declare interface UpdateWorkspaceUsersTagsRsp {
  /** 操作是否成功 */
  Status?: boolean;
}

/** 用户对资产的操作信息 */
declare interface UserActivityInfo {
  /** 是否收藏- true 是- false 否 */
  IsFavorite: boolean;
  /** 上次查看时间 */
  LastViewTime: string;
}

/** 用户基本信息 */
declare interface UserInfo {
  /** uin */
  UserUin?: string;
  /** 子用户名称 */
  UserName?: string;
  /** 子用户昵称 */
  Nickname?: string;
  /** 0: 普通用户 1: entraId用户 */
  UserTag?: string;
}

/** 用户/用户组标签维度信息（用户管理域独立结构，与通用 TagInfo 解耦，仅供用户/用户组标签接口使用） */
declare interface UserTagInfo {
  /** 标签维度ID。ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中必填，可通过 ListTags 接口出参 Items[].TagId 获取，也可通过 CreateTags 创建后获取；按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中无需传入；查询接口出参中回填。ID 不存在或已删除时接口报错 TagNotExist */
  TagId?: string;
  /** 标签名称。按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中必填；ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中无需传入，服务端忽略；查询接口出参中回填 */
  TagName?: string;
  /** 该标签维度下绑定的标签值集合，元素结构见 TagValueInfo。ID 模式写接口中元素 TagValueId 必填；按名称模式接口中元素 TagValue 必填；查询接口出参中回填 */
  Values?: TagValueInfo[];
}

/** 视图信息 */
declare interface ViewInfo {
  /** 表名称 */
  Name?: string | null;
  /** 描述 */
  Comment?: string | null;
  /** 字段信息 */
  Columns?: ColumnInfo[] | null;
  /** 属性值 */
  Properties?: KVPair[] | null;
  /** 编辑者 */
  Audit?: Audit | null;
  /** owner信息 */
  MetaOwner?: MetaOwner | null;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
}

/** 数据卷信息 */
declare interface Volume {
  /** 名称 */
  Name: string;
  /** catalog信息 */
  CatalogName: string;
  /** schema 信息 */
  SchemaName: string;
  /** 模型描述 */
  Comment?: string;
  /** 存储位置 */
  StorageLocation?: string;
  /** 扩展数据 */
  Properties?: KVPair[];
  /** 审计数据 */
  Audit?: Audit;
  /** 数据卷类型，取值：MANAGED(内部管理)、EXTERNAL(外部存储) */
  Type?: string;
  /** 责任人信息 */
  MetaOwner?: MetaOwner;
  /** 资产全局唯一ID */
  AssetGuid?: string;
  /** 当前用户对该实体的权限信息 */
  PermissionDetail?: PermissionDetail;
  /** 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回 */
  Tags?: CommonTagInfo[] | null;
}

/** 工作流完整配置 */
declare interface Workflow {
  /** 工作空间ID，可通过 ListWorkspaces 获取 */
  WorkspaceId?: string | null;
  /** 工作流基本信息 */
  BaseInfo?: WorkflowBaseInfo | null;
  /** 工作流调度配置 */
  Trigger?: WorkflowTriggerConfiguration[] | null;
  /** 工作流参数列表 参数名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=> 最长128个字符 */
  ParamList?: ParamInfo[] | null;
  /** 标签 标签名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=>'，最长128个字符 */
  LabelList?: LabelBrief[] | null;
  /** 工作流告警配置 */
  Alarm?: AlarmBrief | null;
  /** 监控指标配置 */
  MonitorMetric?: MonitorMetricBrief | null;
  /** 工作流高级设置 */
  AdvanceConfig?: WorkflowAdvanceConfig | null;
  /** 工作流任务列表 */
  TaskList?: WorkflowTask[] | null;
  /** BundleId，可通过 Bundle 相关接口获取 */
  BundleId?: string | null;
  /** Bundle信息 */
  BundleInfo?: string | null;
  /** GIT配置ID，对应GetWorkspaceConfig接口中的ConfigKey - */
  GitConfigId?: string | null;
  /** Git分支信息 */
  GitBranch?: string | null;
}

/** 工作流高级设置 */
declare interface WorkflowAdvanceConfig {
  /** 排队模式，决定运行数达到最大并发数上限时的处理方式。ON：排队等待，最长等待 48 小时，超时后自动跳过；OFF：直接跳过本次运行。取值：ON、OFF。非必填，默认 OFF */
  QueuingMode?: string | null;
  /** 同一工作流同时运行的实例数上限。默认值为 1，只能输入大于 0 的整数，输入非法值自动转换为 1。排队模式为 ON 或 OFF 时均生效 */
  MaxConcurrentNum?: number | null;
}

/** 工作流基本信息（入参用） */
declare interface WorkflowBaseInfo {
  /** 工作流名称，长度不超过 1024 */
  WorkflowName?: string | null;
  /** 工作流ID，创建时无需传入，由服务端生成 */
  WorkflowId?: string | null;
  /** 工作流运行人UIN */
  RunUserUin?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 工作流负责人用户名 */
  OwnerUserName?: string | null;
  /** 创建人UIN。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错） */
  CreateUserUin?: string | null;
}

/** 工作流基本信息（出参用，含系统生成字段与负责人展示信息） */
declare interface WorkflowBaseInfoDetail {
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 创建人UIN */
  CreateUserUin?: string | null;
  /** 工作流运行人UIN */
  RunUserUin?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 工作流负责人用户名 */
  OwnerUserName?: string | null;
  /** 工作流负责人UIN */
  OwnerUserUin?: string | null;
  /** 工作流负责人展示名 */
  OwnerDisplayName?: string | null;
  /** 创建时间，单位：毫秒时间戳 */
  CreateTime?: string | null;
  /** 更新时间，单位：毫秒时间戳 */
  UpdateTime?: string | null;
}

/** 工作流列表项 */
declare interface WorkflowBrief {
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 创建人UIN */
  CreateUserUin?: string | null;
  /** 工作流负责人用户名 */
  OwnerUserName?: string | null;
  /** 工作流负责人UIN */
  OwnerUserUin?: string | null;
  /** 工作流负责人展示名 */
  OwnerDisplayName?: string | null;
  /** 创建时间，单位：毫秒时间戳 */
  CreateTime?: string | null;
  /** 更新时间，单位：毫秒时间戳 */
  UpdateTime?: string | null;
  /** 标签列表 */
  LabelList?: LabelBrief[] | null;
  /** 工作流调度配置 */
  Trigger?: WorkflowTriggerConfiguration[] | null;
  /** 工作流运行人UIN */
  RunUserUin?: string | null;
  /** 工作流运行人用户名 */
  RunUserName?: string | null;
  /** 工作流任务节点列表 */
  TaskList?: WorkflowTaskNodeBrief[] | null;
  /** 工作流运行情况列表 */
  WorkflowRunList?: WorkflowRunBrief[] | null;
  /** 资源组信息列表 */
  ResourceGroupInfoList?: ResourceGroupInfo[] | null;
  /** 授权权限类型PERMISSION_TYPE_UNSPECIFIED：未指定权限MANAGE : 管理权限：包含所有操作权限RUN : 运行权限：可执行实体VIEW : 查看权限：可查看实体内容 */
  Permission?: string | null;
  /** 工作流绑定的 Bundle 唯一标识，未绑定时为空 */
  BundleId?: string | null;
  /** Bundle信息 */
  BundleInfo?: string | null;
  /** Git配置ID */
  GitConfigId?: string | null;
  /** Git分支信息 */
  GitBranch?: string | null;
}

/** 工作流运行信息 */
declare interface WorkflowRun {
  /** 主账号ID */
  AppId?: string | null;
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 工作流运行ID */
  WorkflowRunId?: string | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 触发方式，Scheduler、ManualTrigger、Event (参考SchedulerTriggerType) */
  TriggerType?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** pending 状态开始时间，单位：毫秒时间戳 */
  PendingStartTime?: string | null;
  /** queue 状态开始时间，单位：毫秒时间戳 */
  QueueStartTime?: string | null;
  /** 运行结束时间，单位：毫秒时间戳 */
  RunEndTime?: string | null;
  /** 终态时间，运行进入终态时都有值，单位：毫秒时间戳 */
  EndTime?: string | null;
  /** 运行时长，单位：秒 */
  RunCostTime?: string | null;
  /** 并发排队花费时间，单位：秒 */
  QueueCostTime?: string | null;
  /** 等待资源花费时间，单位：秒 */
  PendingCostTime?: string | null;
  /** 运行状态。CREATE("初始化"), QUEUED("等待中"), PENDING("准备中"), RUNNING("运行中"), SKIPPED("跳过运行"), SUCCESS("成功"), FAILED("失败"), TERMINATING("终止中"), TERMINATED("终止"), CANCELLED("被手动终止")等 */
  RunState?: string | null;
  /** 计算资源（任务的资源组ID集合） */
  ResourceGroupIds?: string[] | null;
  /** 运行用户UIN */
  RunUserUin?: string | null;
  /** 运行用户名称 */
  RunUserName?: string | null;
  /** 错误码 */
  ErrorCodeString?: string | null;
  /** 运行参数 */
  WorkflowParams?: string | null;
  /** 工作流版本ID */
  WorkflowVersionId?: string | null;
  /** 当前工作流是否支持重跑 */
  SupportRerun?: boolean | null;
  /** 工作流运行创建时间，单位：毫秒时间戳 */
  CreateTime?: string | null;
  /** 重跑次数 */
  RerunTimes?: number | null;
  /** 运行的任务范围，任务ID列表 */
  SelectedTaskIds?: string[] | null;
  /** 资源组信息列表 */
  ResourceGroupInfoList?: ResourceGroupInfo[] | null;
  /** 标签列表 */
  LabelList?: LabelBrief[] | null;
  /** 父工作流运行ID 【由嵌套工作流触发独有】 */
  ParentWorkflowRunId?: string | null;
  /** 父工作流任务运行ID 【由嵌套工作流触发独有】 */
  ParentWorkflowTaskRunId?: string | null;
  /** 父工作流任务运行名称 【由嵌套工作流触发独有】 */
  ParentWorkflowTaskRunName?: string | null;
  /** 授权权限类型PERMISSION_TYPE_UNSPECIFIED：未指定权限MANAGE : 管理权限：包含所有操作权限RUN : 运行权限：可执行实体VIEW : 查看权限：可查看实体内容 */
  Permission?: string | null;
  /** 工作流高级运行时用户填入的参数 */
  AdvancedParameters?: AdvancedParameter[] | null;
  /** 计划调度时间参数格式：毫秒时间戳（UTC） */
  ScheduledTime?: string | null;
  /** 工作流调度文件到达方式配置 */
  FileArrivalConfig?: FileArrivalConfig | null;
}

/** 工作流列表项的运行情况 */
declare interface WorkflowRunBrief {
  /** 工作流运行ID */
  WorkflowRunId?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** 运行状态。CREATE("初始化"), QUEUED("等待中"), PENDING("准备中"), RUNNING("运行中"), SKIPPED("跳过运行"), SUCCESS("成功"), FAILED("失败"), TERMINATING("终止中"), TERMINATED("终止"), CANCELLED("被手动终止")等 */
  RunState?: string | null;
  /** 运行错误码 */
  ErrorCodeString?: string | null;
}

/** 工作流任务信息。 注意：本结构同时用于入参（CreateWorkflow / UpdateWorkflow）与出参（GetWorkflow）， 其中 CreateTime / UpdateTime / CreateUserUin 为系统生成字段，仅在出参中有值， 入参传值不生效（服务端忽略且不报错）。 */
declare interface WorkflowTask {
  /** 任务参数 */
  ParamList?: ParamInfo[] | null;
  /** 任务依赖 */
  DependOnList?: DependOnBrief[] | null;
  /** 任务ID，创建时无需传入，由服务端生成 */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务类型 */
  TaskType?: TaskType | null;
  /** 计算资源组ID，计算资源取值通过 ListComputeResourceOptions 接口获取，入参 ResourceTypes 需按任务类型传值：DATA_INTEGRATION 传 [1]（平台集群），PYTHON/NOTEBOOK/RAY_JOB/DATA_QUALITY/IF_ELSE 传 [2]（作业集群），SQL 传 [2,3]（交互式+作业集群），其余任务类型无需填写本字段。 */
  ResourceGroupId?: string | null;
  /** 任务描述 */
  Description?: string | null;
  /** 任务告警 */
  Alarm?: AlarmBrief | null;
  /** 监控指标 */
  MonitorMetric?: MonitorMetricBrief | null;
  /** 任务重试策略 */
  TaskRetryStrategy?: TaskRetryStrategy | null;
  /** 任依赖运行条件ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败ALL_FAILED: 全部失败：所有上游依赖任务都失败ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行ADVANCED:运行条件为高级模式时配置 */
  DependOnRunCondition?: string | null;
  /** 任务X坐标 */
  LeftCoordinate?: number | null;
  /** 任务Y坐标 */
  TopCoordinate?: number | null;
  /** 任务高级运行参数，当DependOnRunCondition为ADVANCED时配置 */
  AdvancedDependencyConfig?: AdvancedDependencyConfig | null;
  /** 内嵌任务（FOR_EACH任务的子任务） */
  InnerTask?: WorkflowTask | null;
  /** 创建时间，单位：毫秒时间戳。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错） */
  CreateTime?: string | null;
  /** 更新时间，单位：毫秒时间戳。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错） */
  UpdateTime?: string | null;
  /** 创建人UIN。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错） */
  CreateUserUin?: string | null;
}

/** 工作流列表项中的工作流任务节点简要信息 */
declare interface WorkflowTaskNodeBrief {
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 任务ID */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述 */
  TaskTypeName?: string | null;
  /** 任务依赖列表 */
  DependOnList?: DependOnBrief[] | null;
  /** 任务资源组ID */
  ResourceGroupId?: string | null;
  /** 任务资源组名称 */
  ResourceGroupName?: string | null;
  /** 任务X坐标 */
  LeftCoordinate?: number | null;
  /** 任务Y坐标 */
  TopCoordinate?: number | null;
  /** 任务重试策略 */
  TaskRetryStrategy?: TaskRetryStrategy | null;
  /** 任务依赖运行条件ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败ALL_FAILED: 全部失败：所有上游依赖任务都失败ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行ADVANCED:运行条件为高级模式时配置 */
  DependOnRunCondition?: string | null;
  /** 高级依赖配置 */
  AdvancedDependencyConfig?: AdvancedDependencyConfig | null;
  /** 内嵌工作流任务节点 */
  InnerTask?: WorkflowTaskNodeBrief | null;
}

/** 工作流任务运行信息 */
declare interface WorkflowTaskRun {
  /** 任务名称 */
  TaskName?: string | null;
  /** 任务运行ID */
  WorkflowTaskRunId?: string | null;
  /** 运行状态。如CREATE("初始化"), QUEUED("等待中"), PENDING("准备中"), RUNNING("运行中"), SKIPPED("跳过运行"), SUCCESS("成功"), FAILED("失败"), TERMINATING("终止中"), TERMINATED("终止"), CANCELLED("被手动终止")等 */
  RunState?: string | null;
  /** 工作空间ID */
  WorkspaceId?: string | null;
  /** 工作流ID */
  WorkflowId?: string | null;
  /** 工作流运行ID */
  WorkflowRunId?: string | null;
  /** 任务ID */
  TaskId?: string | null;
  /** 任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述 */
  TaskTypeName?: string | null;
  /** 任务版本ID */
  TaskVersionId?: string | null;
  /** 触发类型枚举值：Manual： 手动触发Scheduler： 调度触发 */
  TriggerType?: string | null;
  /** 所属资源组ID */
  ResourceGroupId?: string | null;
  /** 错误码 */
  ErrorCodeString?: string | null;
  /** 运行用户UIN */
  RunUserUin?: string | null;
  /** 运行用户名称 */
  RunUserName?: string | null;
  /** 创建人UIN */
  CreateUserUin?: string | null;
  /** 执行平台执行ID */
  JobId?: string | null;
  /** 创建时间，单位：毫秒时间戳 */
  CreateTime?: string | null;
  /** 更新时间，单位：毫秒时间戳 */
  UpdateTime?: string | null;
  /** 依赖任务完成时间，单位：毫秒时间戳 */
  DependenceFinishedTime?: string | null;
  /** 运行开始时间，单位：毫秒时间戳 */
  RunStartTime?: string | null;
  /** 运行结束时间，单位：毫秒时间戳 */
  RunEndTime?: string | null;
  /** 运行时长，单位：秒 */
  RunCostTime?: string | null;
  /** 等待时长（依赖就绪到开始运行的等待耗时），单位：秒 */
  WaitTime?: string | null;
  /** 下发执行平台时间，单位：毫秒时间戳 */
  IssueTime?: string | null;
  /** 时区 */
  TimeZone?: string | null;
  /** 依赖上游任务ID列表。保留字段，暂时返回为[]保留字段，暂时返回为[] */
  DependOnList?: string[] | null;
  /** 运行参数 */
  RunParams?: string | null;
  /** 任务扩展信息，包含脚本路径 */
  TaskTypeExtensions?: string | null;
  /** 任务X坐标 */
  LeftCoordinate?: number | null;
  /** 任务Y坐标 */
  TopCoordinate?: number | null;
  /** 重试次数，为 0 则表示首次运行 */
  RetryTimes?: number | null;
  /** 工作流名称 */
  WorkflowName?: string | null;
  /** 重跑次数 */
  RerunTimes?: number | null;
  /** 是否最新一次运行 */
  IsLatestRun?: boolean | null;
  /** 资源组信息列表 */
  ResourceGroupInfoList?: ResourceGroupInfo[] | null;
  /** 运行结果 */
  RunResult?: string | null;
  /** 任务依赖运行条件ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败ALL_FAILED: 全部失败：所有上游依赖任务都失败ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行ADVANCED:运行条件为高级模式时配置 */
  DependOnRunCondition?: string | null;
  /** 高级依赖配置 */
  AdvancedDependencyConfig?: AdvancedDependencyConfig | null;
  /** 内嵌工作流任务信息 */
  InnerTask?: InnerWorkflowTaskBrief | null;
  /** 计划调度时间参数格式：毫秒时间戳，UTC */
  ScheduledTime?: string | null;
  /** 工作流调度文件到达方式配置 */
  FileArrivalConfig?: FileArrivalConfig | null;
  /** 任务输出参数（JSON 字符串） */
  OutputParams?: string | null;
}

/** 工作流调度高级配置。 */
declare interface WorkflowTriggerAdvancedConfiguration {
  /** <p>该工作流下的所有任务重试模式，仅当TriggerMode为CONTINUE_RUN时有效。枚举值：onFailure： 失败时自动重试never： 从不重试 */
  TaskRetryMode?: string | null;
}

/** 工作流调度配置。 */
declare interface WorkflowTriggerConfiguration {
  /** 调度配置ID，创建时无需传入，由服务端生成 */
  TriggerId?: string | null;
  /** 调度状态 启动：START，暂停：PAUSE */
  SchedulerStatus?: string | null;
  /** 触发方式，定时触发：TIME_TRIGGER持续运行：CONTINUE_RUN注意：TIME_TRIGGER 模式下，SchedulerStatus、SchedulerTimeZone、StartTime、EndTime、ConfigMode、CycleType、CrontabExpression 必填；CONTINUE_RUN 模式下，AdvancedConfig必填； */
  TriggerMode?: string | null;
  /** 调度时区 */
  SchedulerTimeZone?: string | null;
  /** 调度生效时间，单位：毫秒时间戳。必须小于 EndTime */
  StartTime?: string | null;
  /** 调度结束时间，单位：毫秒时间戳。必须大于 StartTime */
  EndTime?: string | null;
  /** 配置方式，常规：COMMON，CRON表达式：CRON_EXPRESSION */
  ConfigMode?: string | null;
  /** 周期类型：支持的类型为 ONEOFF_CYCLE: 一次性 YEAR_CYCLE: 年 MONTH_CYCLE: 月 WEEK_CYCLE: 周 DAY_CYCLE: 天HOUR_CYCLE: 小时 MINUTE_CYCLE: 分钟 CRONTAB_CYCLE: crontab表达式类型 */
  CycleType?: string | null;
  /** cron表达式 */
  CrontabExpression?: string | null;
  /** Json格式，对账使用 */
  ExtraInfo?: string | null;
  /** 高级配置 */
  AdvancedConfig?: WorkflowTriggerAdvancedConfiguration | null;
  /** 工作流调度文件到达方式配置 */
  FileArrivalConfig?: FileArrivalConfig | null;
}

/** 工作空间用户组信息 */
declare interface WorkspaceGroupInfo {
  /** 用户组ID */
  GroupId?: string;
  /** 用户组名称 */
  GroupName?: string;
  /** 角色列表 */
  Roles?: RoleBasicInfo[];
  /** 创建时间，毫秒时间戳 */
  CreateTime?: string;
  /** 更新时间，毫秒时间戳 */
  UpdateTime?: string;
  /** 用户组下用户数量 */
  UserCount?: number;
  /** 用户组类型。取值为枚举数值的字符串形式："0"=控制台系统类型（包含全部user）、"1"=控制台自定义类型、"2"=工作空间系统类型（包含工作空间全部user）、"3"=工作空间自定义类型 */
  GroupType?: string;
  /** 该组直接绑定的标签（不含继承） */
  Tags?: UserTagInfo[];
}

/** 工作空间信息 */
declare interface WorkspaceInfo {
  /** 工作空间ID */
  WorkspaceId?: string;
  /** 工作空间名称 */
  WorkspaceName?: string;
  /** 工作空间描述 */
  Description?: string;
  /** 工作空间地域（如 ap-guangzhou） */
  WorkspaceRegion?: string;
  /** 工作空间状态：0=未指定 1=创建中 2=创建失败 3=正常运行中 4=已删除 */
  Status?: number;
  /** 失败原因（Status=2 创建失败时有值） */
  ErrorReason?: string;
  /** 创建者信息 */
  Creator?: StandardUserInfo;
  /** 创建时间，毫秒时间戳 */
  CreateTime?: string;
  /** 更新时间，毫秒时间戳 */
  UpdateTime?: string;
  /** 当前用户是否拥有该工作空间的访问权限 */
  HasAccess?: boolean;
}

/** 工作空间用户信息 */
declare interface WorkspaceUserInfo {
  /** 用户UIN */
  UserUin?: string;
  /** 用户名 */
  UserName?: string;
  /** 昵称 */
  Nickname?: string;
  /** 角色列表 */
  Roles?: RoleBasicInfo[];
  /** 用户来源，group：用户组、user：用户 */
  UserSource?: string;
  /** 创建时间，毫秒时间戳 */
  CreateTime?: string;
  /** 更新时间，毫秒时间戳 */
  UpdateTime?: string;
  /** 是否主账号 */
  IsOwner?: boolean;
  /** 0: 普通用户 1: entraId用户 */
  UserTag?: number;
  /** 是否具有 admin 权限的子账号 */
  IsAdmin?: boolean;
  /** 合并后标签（用户直绑 + 用户组继承） */
  Tags?: UserTagInfo[];
  /** CAM用户绑定的手机号 */
  PhoneNum?: string;
  /** CAM用户绑定的邮箱地址 */
  Email?: string;
}

/** YAML操作详情 */
declare interface YamlDetail {
  /** 名称 */
  Name?: string;
  /** 类型 */
  ItemType?: string;
  /** 操作 */
  OperationType?: string;
  /** 成功 */
  Success?: boolean;
  /** 错误 */
  ErrorMessage?: string;
  /** ID */
  Id?: string;
}

/** YAML操作响应 */
declare interface YamlOpRsp {
  /** 成功 */
  Success?: boolean;
  /** 消息 */
  Message?: string;
  /** 汇总 */
  Summary?: YamlSummary;
  /** 模型 */
  Model?: YamlDetail;
  /** 维度 */
  Dimensions?: YamlDetail[];
  /** 指标 */
  Metrics?: YamlDetail[];
  /** 模型操作结果列表（YAML 用 models 数组写法时回填；YAML 用 model 单数写法时该字段为空，请读 Model）。model 与 models 在同一 YAML 内互斥；多 models 允许同时携带 metrics（通过 model_ref 归属）/ dimensions（与 model 解耦） */
  Models?: YamlDetail[];
  /** 实体操作结果列表（YAML 用 entities 数组写法时回填；YAML 用 entity 单数写法时该字段为空）。entity 与 entities 在同一 YAML 内互斥，不会同时出现 */
  Entities?: YamlDetail[];
  /** 异步任务ID(Async=true时返回,同步为0) */
  TaskId?: string;
  /** 任务状态 PENDING/RUNNING/SUCCESS/FAILED */
  TaskStatus?: string;
  /** 错误摘要(仅FAILED时非空) */
  ErrorMessage?: string;
  /** Force级联下线时因无权限等原因被跳过下线的对象明细（design §3.6）。整体仍Success，这些对象未下线并在此逐项列出（含可读Reason）。同步/预算内异步等价响应均回填此字段。 */
  SkippedOfflineItems?: SemanticSkippedOfflineItem[];
}

/** YAML操作汇总 */
declare interface YamlSummary {
  /** 总数 */
  TotalItems?: number;
  /** 成功 */
  SuccessCount?: number;
  /** 失败 */
  FailedCount?: number;
  /** 操作类型 */
  OperationType?: string;
}

declare interface AddConsoleUsersRequest {
  /** 角色 ID 列表，可通过 ListConsoleRoles 接口获取枚举值：2001： 控制台管理员2002： 控制台成员 */
  RoleIds: string[];
  /** 用户 UIN 列表，单次最多100个，与 UserNames 二选一必传，同时传入或均不传入将返回错误。仅支持添加 CAM 中已存在的账号。 */
  UserUins?: string[];
  /** 要创建的角色SSO账号名列表，与 UserUins 二选一必传，同时传入或均不传入将返回错误入参限制：字母、数字以及 +=,.@-_ 字符，最长 64 个字符 */
  UserNames?: string[];
  /** Cam角色ID身份提供商类型为SAML，且支持控制台登录的角色ID，您可以调用GetRole接口获取Role id：https://cloud.tencent.com/document/product/598/36221 */
  CamRoleId?: string;
}

declare interface AddConsoleUsersResponse {
  /** 返回结果 */
  Data?: AddConsoleUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddWorkspaceGroupsRequest {
  /** 用户组ID，可通过 ListConsoleGroups 接口获取 */
  GroupIds: string[];
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色ID，可通过 ListWorkspaceRoles 接口获取 */
  RoleIds: string[];
}

declare interface AddWorkspaceGroupsResponse {
  /** 添加结果 */
  Data?: PlatformStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddWorkspaceUsersRequest {
  /** 用户ID */
  UserUins: string[];
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色ID，可通过 ListWorkspaceRoles 接口获取 */
  RoleIds: string[];
}

declare interface AddWorkspaceUsersResponse {
  /** 结果 */
  Data?: PlatformStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchAttachAssetTagRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 批量打标请求列表；每项指定一个资产及其标签信息 */
  Items?: AttachAssetTagItem[];
}

declare interface BatchAttachAssetTagResponse {
  /** 返回结果 */
  Data?: BatchAttachAssetTagRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAnalysisSpaceRequest {
  /** 工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。 */
  WorkspaceId: string;
  /** 分析空间名称（必填；同企业同 workspace 下唯一；1.UTF-8 不超过255字节（大约85个汉字。2.不含含/或\。3.ASCII 控制字符范围（0-31和 127）。4.去掉首尾空格后不能是.或..） */
  Name: string;
  /** 分析空间描述（可选） */
  Description?: string;
  /** 创建时同时绑定的资源列表，可选且不超过 30 条。支持 TABLE=数据表、SEMANTIC_MODEL=指标模型、ENTITY=本体实体、LOGICAL_VIEW=逻辑视图；每项传 ResourceType 和 ResourceId。 */
  Resources?: AnalysisSpaceResourceItem[];
  /** 示例问题列表（可选；最多 20 条，单条长度不超过 500 字符） */
  ExampleQuestions?: string[];
  /** 分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景） */
  SpaceType?: number;
  /** TC资源选择计算资源id（通过listComputeResources接口获取） */
  ComputeResourceId?: string;
  /** 计算资源类型标签（通过listComputeResources接口获取） */
  ClusterType?: string;
  /** 嵌出页首页图片 URL（可选；华莱士嵌出界面优化需求）。展示位置：嵌出页首页中部品牌图区。前端上传图片后拿到 URL 再传给后端，后端仅做持久化，不校验图片内容。空串=未设置首页图片。 */
  HomepageImage?: string;
  /** 嵌出页首页欢迎语（可选；华莱士嵌出界面优化需求）。展示位置：嵌出页首页顶部标题下方。建议 ≤ 30 字，空串=首页不展示欢迎语。 */
  WelcomeMessage?: string;
  /** 用户头像（只接受cos白名单cos.wedata3.hos以及随机头像CDN：cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png） */
  Avatar?: string;
  /** 是否在后台准备数据资产（可选，默认 false）：true 时请求内只做参数校验，智能体置为 PREPARING 后立即返回，资源校验、写入和知识库同步在后台完成，前端轮询 GetAnalysisSpace 的 PrepareStatus；不传保持同步行为 */
  AsyncPrepare?: boolean;
  /** 分析报告偏好：TRACEABLE=分析溯源，PRESENTATION=汇报与分享。不传时按当前租户默认规则处理。 */
  ReportStyle?: string;
}

declare interface CreateAnalysisSpaceResponse {
  /** 返回结果 */
  Data?: CreateAnalysisSpaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCatalogRequest {
  /** catalog名称 */
  Name: string;
  /** catalog类型, 可选值TABLE、MODEL、VOLUME */
  Type: string;
  /** 工作空间唯一id */
  WorkspaceId: string;
  /** 描述 */
  Comment?: string;
  /** connection 的 ID，通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（融合版新增字段），取值参考 CatalogSourceEnum：METALAKE（专业版）/ CONNECTION（分析版），不传时默认按 METALAKE 处理 */
  CatalogSource?: string;
  /** 连接侧数据目录名或数据库名，三段式数据源必填，二段式数据源（如 MySQL）不填。Doris/StarRocks/TChouse-D 等 MySQL 内核三段式数据源填写 external catalog 名称；PostgreSQL/Tencent PG/GaussDB/Hologres 等 PG 内核三段式数据源填写 databaseName；MySQL 等二段式数据源不填。 */
  ConnectionCatalogName?: string;
  /** 自动元数据采集配置，可选；仅适用于原接口创建 CONNECTION 直连目录，不参与目录创建逻辑。按外层 message presence 区分行为：未传时保持旧行为，仅创建目录，不创建采集任务；已传且配置合法时，目录创建成功后创建采集任务，并固定立即运行一次；显式传 {} 属于非法配置，但不阻塞目录创建、不回滚目录，目录保留且不创建采集任务。自动采集结果不扩展 CreateCatalogRsp；响应仍只返回 CatalogId。 */
  AutoCollectConfig?: CatalogAutoCollectConfig;
}

declare interface CreateCatalogResponse {
  /** 创建catalog响应 */
  Data?: CreateCatalogRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源名称，字母、数字、下划线，最大 128 字符 */
  ResourceName: string;
  /** 计算资源类型，必填，无默认值，需显式指定下列取值之一。枚举值：1（平台集群，仅 CPU，用于数据接入，不支持集群类型）、2（作业集群，批量作业运行）、3（交互式集群，即席分析，支持 Spark/Doris 等引擎内核，内核由 Config.ClusterType 指定）、4（实时集群，Flink 实时任务）。需创建带引擎内核的集群（如 Spark）请传 3，并配合 Config.ClusterType 字段 */
  ResourceType: number;
  /** 计费模式。枚举值：postpaid（按量计费，默认值）、prepaid（包年包月）。规则：取值 prepaid 时必须同时传 PayInfo（TimeSpan 取 1~120）；取值 postpaid 时不应传 PayInfo；不传默认 postpaid */
  BillType?: string;
  /** 资源配置信息 */
  Config?: ComputeConfig;
  /** 资源创建方式，可选，不传默认为 0。枚举值：0（未指定）、1（仅创建，集群创建后不自动启动）、2（创建并启动，集群创建后自动拉起）。0 与 1 行为一致，均为仅创建；ResourceType=2（作业集群）时后端强制按 2 处理，此参数不生效 */
  CreateType?: number;
  /** 描述信息，最大 300 字符，可选 */
  Description?: string;
  /** 引擎 ID，仅包年包月（BillType=prepaid）场景需要传入：Ray 集群传在 DLC 购买页预创建的引擎 ID，TCHouse-D（ClusterType=DORIS）集群传在 TCHouse-D 购买页预生成的集群 ID；按量计费（postpaid）场景无需传入，由平台自动创建引擎 */
  EngineId?: string;
  /** 引擎镜像版本，可选。对应引擎镜像 ID，如 "Standard-S 1.1"、"Ai-Universal"。不传默认使用最新版本；传入时需在配置的镜像列表中存在，否则报错 */
  EngineVersion?: string;
  /** 付费信息，仅 BillType=prepaid（包年包月）时必填，postpaid 时不应传。TimeSpan：购买时长，必填，1~120；TimeUnit：时长单位，m-月（默认）、y-年；AutoRenew：续费方式，0-手动续费（默认）、1-自动续费、2-明确不续费 */
  PayInfo?: PayInfoOpenAPI;
}

declare interface CreateComputeResponse {
  /** 创建计算资源返回结果 */
  Data?: CreateComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConsoleGroupRequest {
  /** 用户组名称 */
  GroupName: string;
  /** 用户组别名 */
  GroupNickname?: string;
  /** 用户组描述 */
  Description?: string;
}

declare interface CreateConsoleGroupResponse {
  /** 返回结果 */
  Data?: CreateConsoleGroupRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateExperimentRequest {
  /** 工作空间ID（必填），可通过 ListWorkspaces 接口获取（返回 Items[].WorkspaceId） */
  WorkspaceId: string;
  /** 实验名称（必填），同一工作空间内唯一 */
  Name: string;
  /** 实验类型（必填），取值：MACHINE_LEARNING（机器学习）/ CLASSIFICATION（分类）/ REGRESSION（回归）/ FORECASTING（时间序列预测）/ AGENT（智能体）。传入其他值将返回 InvalidParameter.ExperimentTypeInvalid */
  Type: string;
  /** 实验描述（可选），建议长度不超过 1024 字符 */
  Description?: string;
  /** Studio目录树文件夹节点ID（可选），即实验所在的目录节点，可通过 ListFiles 接口获取（返回 Items[].Node.FileId） */
  StudioId?: string;
  /** 实验标签列表（可选），由调用方自定义的 key/value 键值对（key、value 均为字符串），无需从其他接口获取；系统保留标签 key 会被忽略 */
  Tags?: ExperimentTag[];
  /** AutoML配置（可选，仅 Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时需要），包含评估指标、搜索空间、最大运行时间/次数/并发等。未传时默认值：MaxRuntimeMinutes=60、MaxRunCount=100、MaxConcurrency=1；EvaluationMetric 与 SearchSpace 默认值见字段说明 */
  AutoMlConf?: AutoMlConf;
  /** 训练数据配置（可选，仅 AutoML 类型实验需要），指定训练数据表（Catalog.Schema.Table 三段式，可通过 ListCatalogs/ListSchemas/ListTables 接口获取）与目标标签列 */
  TrainingData?: TrainingData;
  /** 计算资源组ID（Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时必填，其他类型可选），指定实验运行所使用的计算资源，可通过 ListComputeResourceOptions 接口获取（返回 Resources[].BasicInfo.ResourceId） */
  ResourceGroupId?: string;
}

declare interface CreateExperimentResponse {
  /** 返回结果 */
  Data?: CreateExperimentRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFileRequest {
  /** 工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId */
  WorkspaceId: string;
  /** 文件名，含后缀，最长 255 字节。不能以 . 或 .. 开头/结尾，不能含空格与控制字符 */
  FileName: string;
  /** 父文件夹路径，以 / 开头、末尾不带 /，根目录传 /。来源：ListFiles 接口返回的 Path */
  ParentFolderPath?: string;
  /** 文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType */
  FileType?: string;
  /** 文件运行配置 */
  FileConfig?: FileConfig;
  /** 绑定的 BundleId。来源：ListBundles 接口返回的 BundleId */
  BundleId?: string;
  /** 绑定的 BundleInfo，JSON 字符串 */
  BundleInfo?: string;
  /** 文件初始内容。不传则按FileType 生成默认内容 */
  Storage?: FileStorage;
  /** 是否将 Storage 中的 ZIP 文件异步解压创建，默认 false。true 时异步作业由 Workspace 负责全生命周期，响应仅通过 AsyncOperation 返回作业信息（FileId 为空）；作业进度查询由基础平台 WS 接口实现，不在本协议中定义。 */
  ExtractArchive?: boolean;
}

declare interface CreateFileResponse {
  /** 返回结果 */
  Data?: FileInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFolderRequest {
  /** 工作空间名称 */
  WorkspaceId: string;
  /** 文件夹名称 */
  FolderName: string;
  /** 文件夹类型枚举值：FOLDER： 文件夹GIT_FOLDER： git文件夹 */
  FolderType: string;
  /** 父节点 */
  ParentFolder?: FolderLocator;
  /** git配置，FolderType=GIT_FOLDER 时必填 */
  GitConfig?: GitRepoConfig;
}

declare interface CreateFolderResponse {
  /** 创建文件夹结果 */
  Data?: CreateFolderRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLocationRequest {
  /** COS 文件事件订阅配置，可选；不设置时不订阅（仅 COS 类型 Location 生效）。设置时先订阅 COS 桶事件投递到 CKafka 再创建 Location，创建失败自动回滚退订 */
  FileEventSubscription?: CosEventSubscription;
}

declare interface CreateLocationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelRequest {
  /** catalog 信息 */
  CatalogName: string;
  /** schema 信息 */
  SchemaName: string;
  /** 模型名称 */
  ModelName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 描述信息 */
  Comment?: string;
  /** 扩展参数 */
  Properties?: KVPair[];
}

declare interface CreateModelResponse {
  /** 创建返回模型信息 */
  Data?: CreateModelRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelVersionRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 模型名称 */
  ModelName: string;
  /** 地址 */
  Uri: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 别名列表 */
  Aliases?: string[];
  /** 描述 */
  Comment?: string;
  /** 扩展信息 */
  Properties?: KVPair[];
}

declare interface CreateModelVersionResponse {
  /** 创建返回结果 */
  Data?: CreateModelVersionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateQueryRequest {
  /** SQL脚本名称，必填 */
  QueryName: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** 父文件夹ID，根目录为空字符串。来源：ListFiles 接口返回的 FileId */
  ParentFolderId: string;
}

declare interface CreateQueryResponse {
  /** SQL脚本详情返回 */
  Data?: QueryRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateScheduledTaskRequest {
  /** 工作空间 ID（通过listWorkSpaces接口获取） */
  WorkspaceId: string;
  /** 任务名称，最大 256 字符 */
  Name: string;
  /** 六段 cron 表达式 */
  Schedule: string;
  /** 会话类型：1=数据分析，2=数据工程 */
  SessionType: number;
  /** 调度类型：1=每天，2=间隔，3=单次 */
  ScheduleType: number;
  /** 任务提示词（与 Prompts 二选一——结构化块模式下可不传本字段）任务提示词 */
  Prompt?: string;
  /** 分析空间 ID（可选，含数据分析任务；通过 listAnalysisSpaces 接口获取）。不传时，执行前由后端默认创建隐藏智能体；传了则必须是当前工作空间下存在的分析空间 */
  AnalysisSpaceId?: string;
  /** 技能 ID 列表（通过listCustomSkills接口获取） */
  SkillIds?: string;
  /** 模型 ID（通过listAIModels接口获取） */
  ModelId?: string;
  /** 上海时区本地零点的毫秒时间戳字符串；0 表示不传 */
  StartTime?: string;
  /** 上海时区本地零点的毫秒时间戳字符串；0 表示不传 */
  EndTime?: string;
  /** mcpid列表（mcpconnectionid），通过listMcpConnectors接口获取 */
  MCPIds?: string;
  /** 本次新上传的文件列表，在 Prompt 中通过占位符 [file:FileId/Name] 引用；创建时一次性写入任务沙箱 /root/uploads/{FileId}/{Name}，不落库。 */
  Files?: ScheduledTaskFile[];
  /** 标准时区，如 Asia/Shanghai */
  Timezone?: string;
  /** 是否开启失败告警 */
  AlarmEnabled?: boolean;
  /** 告警渠道参数格式：AlarmEnabled=true 时必填且必须是合法 JSON 数组（元素含 notificationId），≤512 字符 */
  AlarmChannels?: string;
  /** 结构化提示词块（与 ChatDataClaw prompt[] 对齐；与 Prompt 互斥，同传报错；文件类块的临时 URL 不可持久化，按 Name 与 Files 匹配转稳定引用） */
  Prompts?: ScheduledTaskPromptBlock[];
  /** 模板 Tags，英文逗号分隔，整体最多 256 字符；不传表示无标签。 */
  Tags?: string;
  /** 调度时区（IANA，如 Asia/Shanghai）。不传时使用部署地域默认时区；与 Timezone 同传时必须同值。 */
  TimeZone?: string;
}

declare interface CreateScheduledTaskResponse {
  /** 返回结果 */
  Data?: CreateScheduledTaskRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSchemaRequest {
  /** catalog名称 */
  CatalogName: string;
  /** schema名称 */
  Name: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 描述 */
  Comment?: string;
  /** 数据源连接ID，可选（融合版新增字段）。分析版catalog不支持创建schema，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface CreateSchemaResponse {
  /** schema信息 */
  Data?: CreateSchemaRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSemanticModelRequest {
  /** YAML */
  YamlContent: string;
  /** 工作空间ID */
  WorkspaceId: string;
  /** 异步开关,缺省false保持同步;true时始终返回TaskId+TaskStatus=RUNNING */
  Async?: boolean;
}

declare interface CreateSemanticModelResponse {
  /** 返回结果 */
  Data?: YamlOpRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 要创建的标签列表（必填） */
  Tags: CreateTagInfo[];
  /** 请求来源（可选，内部标识，外部调用无需填写） */
  Source?: string;
  /** 是否为租户共享标签（可选，默认false）；true=跨工作空间共享，false=当前工作空间私有 */
  Shared?: boolean;
}

declare interface CreateTagsResponse {
  /** 返回结果 */
  Data?: CreateTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVolumeRequest {
  /** catalog 信息 */
  CatalogName: string;
  /** schema 信息 */
  SchemaName: string;
  /** 数据卷名称 */
  VolumeName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 描述信息 */
  Comment?: string;
  /** 扩展参数 */
  Properties?: KVPair[];
  /** 存储位置 */
  StorageLocation?: string;
  /** 数据卷类型 */
  Type?: string;
}

declare interface CreateVolumeResponse {
  /** 创建返回数据卷信息 */
  Data?: CreateVolumeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkflowRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流基本信息。必填，其中 WorkflowName 必填且工作空间内唯一 */
  BaseInfo: WorkflowBaseInfo;
  /** 工作流调度配置 */
  Trigger?: WorkflowTriggerConfiguration[];
  /** 工作流参数列表 */
  ParamList?: ParamInfo[];
  /** 标签列表 */
  LabelList?: LabelBrief[];
  /** 工作流告警配置 */
  Alarm?: AlarmBrief;
  /** 监控指标配置。若告警条件中选择了监控告警，则本字段必填 */
  MonitorMetric?: MonitorMetricBrief;
  /** 工作流高级设置 */
  AdvanceConfig?: WorkflowAdvanceConfig;
  /** 工作流任务列表 */
  TaskList?: WorkflowTask[];
  /** BundleId，可通过 Bundle 相关接口获取 */
  BundleId?: string;
  /** Bundle信息 */
  BundleInfo?: string;
  /** Git配置ID，可通过 Git 配置相关接口获取 */
  GitConfigId?: string;
  /** Git分支信息 */
  GitBranch?: string;
}

declare interface CreateWorkflowResponse {
  /** 创建工作流响应内容 */
  Data?: CreateWorkflowRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkspaceRequest {
  /** 工作空间名称，max_len=128 */
  WorkspaceName: string;
  /** 工作空间地域（如 ap-guangzhou），max_len=64 */
  WorkspaceRegion: string;
  /** 工作空间描述，max_len=300 */
  Description?: string;
}

declare interface CreateWorkspaceResponse {
  /** 创建成功的工作空间ID */
  Data?: CreateWorkspaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkspaceRoleRequest {
  /** 工作空间id */
  WorkspaceId: string;
  /** 角色基础信息 */
  BasicInfo: RoleBasicInfo;
  /** 角色权限 */
  Permissions?: RolePermission[];
}

declare interface CreateWorkspaceRoleResponse {
  /** 创建工作空间角色返回 */
  Data?: CreateWorkspaceRoleResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAnalysisSpaceRequest {
  /** 分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。 */
  AnalysisSpaceId: string;
  /** 工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。 */
  WorkspaceId: string;
}

declare interface DeleteAnalysisSpaceResponse {
  /** 返回结果 */
  Data?: DeleteAnalysisSpaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCatalogRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface DeleteCatalogResponse {
  /** 操作结果 */
  Data?: DeleteCatalogRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致 */
  ComputeResourceId?: string;
  /** 是否强制删除 */
  ForceDelete?: boolean;
}

declare interface DeleteComputeResponse {
  /** 删除计算资源返回结果 */
  Data?: DeleteComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsoleGroupsRequest {
  /** 要删除的用户组 ID 列表，单次最多100个；可通过 ListConsoleGroups 接口获取 */
  GroupIds: string[];
}

declare interface DeleteConsoleGroupsResponse {
  /** 返回结果 */
  Data?: DeleteConsoleGroupsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFileRequest {
  /** 工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId */
  WorkspaceId: string;
  /** 文件 ID。来源：CreateFile / ListFiles / GetFile 接口返回的 FileId */
  FileId: string;
  /** 文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType */
  FileType?: string;
}

declare interface DeleteFileResponse {
  /** 返回结果 */
  Data?: DeleteFileResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFolderRequest {
  /** 工作空间id */
  WorkspaceId: string;
  /** 待删除的文件夹 */
  Folder: FolderLocator;
  /** 软删除还是从回收站硬删除枚举值：false： 软删除到回收站true： 从回收站硬删除 */
  ForceDelete?: boolean;
}

declare interface DeleteFolderResponse {
  /** 删除文件夹结果 */
  Data?: DeleteFolderRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLocationRequest {
  /** 存储位置名，必填 */
  LocationName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
}

declare interface DeleteLocationResponse {
  /** 返回结果 */
  Data?: DeleteLocationRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 模型名称 */
  ModelName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
}

declare interface DeleteModelResponse {
  /** 删除结果 */
  Data?: DeleteModelRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteQueryRequest {
  /** SQL脚本ID，必填 来源CreateQuery / ListQueryRuns 接口返回的 QueryId */
  QueryId: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
}

declare interface DeleteQueryResponse {
  /** 删除SQL脚本响应 */
  Data?: DeleteQueryRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteScheduledTaskRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 定时任务唯一标识；由创建接口返回的 Task.ScheduledTaskId 获取 */
  ScheduledTaskId: string;
}

declare interface DeleteScheduledTaskResponse {
  /** 返回结果 */
  Data?: DeleteScheduledTaskRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSchemaRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据源连接ID，可选（融合版新增字段）。分析版catalog不支持删除schema，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface DeleteSchemaResponse {
  /** 操作结果 */
  Data?: DeleteSchemaRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSemanticModelRequest {
  /** YAML */
  YamlContent: string;
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface DeleteSemanticModelResponse {
  /** 返回结果 */
  Data?: YamlOpRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTableRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 表名 */
  TableName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据源连接ID，可选（融合版新增字段）。分析版catalog不支持删除表，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface DeleteTableResponse {
  /** 操作结果 */
  Data?: DeleteTableRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 要删除的标签ID列表（必填）；来源：ListTags 返回的 Items[].TagId */
  TagIds: string[];
}

declare interface DeleteTagsResponse {
  /** 返回结果 */
  Data?: DeleteTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteViewRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** View名称 */
  ViewName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据源连接ID，可选（融合版新增字段）；分析版 catalog 不支持删除视图，传入非空（或 CatalogSource=CONNECTION）时返回 CATALOG_SOURCE_NOT_SUPPORTED。 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum；仅 METALAKE 支持删除视图，其它取值一律返回不支持错误。 */
  CatalogSource?: string;
}

declare interface DeleteViewResponse {
  /** 操作结果 */
  Data?: DeleteViewRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteVolumeRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 数据卷名称 */
  VolumeName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
}

declare interface DeleteVolumeResponse {
  /** 删除结果 */
  Data?: DeleteVolumeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWorkflowRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 待删除的工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
}

declare interface DeleteWorkflowResponse {
  /** 删除工作流响应内容 */
  Data?: DeleteWorkflowRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWorkspaceRequest {
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface DeleteWorkspaceResponse {
  /** 操作结果 */
  Data?: DeleteWorkspaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWorkspaceRoleRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色ID，可通过 ListWorkspaceRoles 接口获取 */
  RoleId: string;
}

declare interface DeleteWorkspaceRoleResponse {
  /** 删除工作空间角色结果 */
  Data?: DeleteWorkspaceRoleResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableSemanticModelRequest {
  /** YAML */
  YamlContent: string;
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface DisableSemanticModelResponse {
  /** 返回结果 */
  Data?: YamlOpRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableSemanticModelRequest {
  /** YAML */
  YamlContent: string;
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface EnableSemanticModelResponse {
  /** 返回结果 */
  Data?: YamlOpRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExportSemanticModelRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 语义模型 ID，可通过 ListSemanticModels 接口获取 */
  SemanticModelId?: string;
  /** 指标 ID，可通过 ListMetrics 接口获取 */
  MetricId?: string;
  /** 维度 ID，可通过 ListDimensions 接口获取 */
  DimensionId?: string;
  /** 语义模型名称 */
  SemanticModelName?: string;
  /** 指标名称 */
  MetricName?: string;
  /** 维度名称 */
  DimensionName?: string;
  /** 实体 ID，可通过 wedata 云 API 的 ListEntities 接口获取，也可改传 EntityName（实体英文名称） */
  EntityId?: string;
  /** 实体名称 */
  EntityName?: string;
}

declare interface ExportSemanticModelResponse {
  /** 返回结果 */
  Data?: ExportYamlRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetAnalysisSpaceRequest {
  /** 分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。 */
  AnalysisSpaceId: string;
  /** 工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。 */
  WorkspaceId: string;
}

declare interface GetAnalysisSpaceResponse {
  /** 返回结果 */
  Data?: GetAnalysisSpaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetAssetTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 批量查询项列表（必填），每项指定资产类型和资产ID */
  QueryItems: AssetItem[];
}

declare interface GetAssetTagsResponse {
  /** 返回结果 */
  Data?: GetAssetTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetCatalogRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据目录id，通过ListCatalogs接口获取 */
  CatalogId?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface GetCatalogResponse {
  /** catalog详情 */
  Data?: GetCatalogRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致 */
  ComputeResourceId?: string;
}

declare interface GetComputeResponse {
  /** 查询计算资源详情返回结果 */
  Data?: GetComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetFileContentRequest {
  /** 工作空间ID，必填，最大长度64 */
  WorkspaceId: string;
  /** 文件ID，FileId/FilePath 二选一，最大长度128；非空时优先生效 */
  FileId?: string;
}

declare interface GetFileContentResponse {
  /** 文件内容查询结果 */
  Data?: GetFileContentRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetFileRequest {
  /** 工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId */
  WorkspaceId: string;
  /** 文件 ID。来源：CreateFile / ListFiles 接口返回的 FileId。与 FilePath 二选一 */
  FileId?: string;
  /** 文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType */
  FileType?: string;
  /** 是否返回文件内容。true 时 Storage.Content 返回 base64 内容，默认 false */
  IncludeContent?: boolean;
  /** 文件版本 ID。来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本 */
  VersionId?: string;
  /** 文件完整路径，以 / 开头，如 /etl/daily/demo.ipynb。与 FileId 二选一 */
  FilePath?: string;
}

declare interface GetFileResponse {
  /** 返回结果 */
  Data?: FileInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetFolderRequest {
  /** 工作空间id */
  WorkspaceId: string;
  /** 文件夹定位 */
  Folder: FolderLocator;
}

declare interface GetFolderResponse {
  /** 文件夹详情结果 */
  Data?: GetFolderRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLocationRequest {
  /** 存储位置名，必填 */
  LocationName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
}

declare interface GetLocationResponse {
  /** 返回结果 */
  Data?: GetLocationRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetModelRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 模型名称 */
  ModelName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
}

declare interface GetModelResponse {
  /** 获取模型结果 */
  Data?: GetModelRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetModelVersionRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 模型名称 */
  ModelName: string;
  /** 模型版本号 */
  ModelVersion: number;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
}

declare interface GetModelVersionResponse {
  /** 获取模型结果 */
  Data?: GetModelVersionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetQueryRequest {
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** 是否返回SQL脚本内容，true：返回，false：不返回，默认false */
  IncludeContent?: boolean;
  /** SQL脚本ID，与QueryPath二选一。来源CreateQuery / ListQueryRuns 接口返回的 QueryId */
  QueryId?: string;
  /** SQL脚本路径，与QueryId入参二选一 */
  QueryPath?: string;
  /** 版本id（不带就读当前版本）来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本 */
  VersionId?: string;
}

declare interface GetQueryResponse {
  /** SQL脚本详情返回 */
  Data?: QueryRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetQueryRunRequest {
  /** 子查询执行ID（对应底层 JobExecutionId），必填。来源：ListQueryRuns 接口返回的 ExecutionId */
  ExecutionId: string;
  /** 运行记录ID（对应底层 JobId），必填。来源：ListQueryRuns 接口返回的 RunId */
  RunId: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
}

declare interface GetQueryRunResponse {
  /** 获取SQL脚本运行记录结果返回 */
  Data?: GetQueryRunRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSchemaRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface GetSchemaResponse {
  /** schema详情 */
  Data?: GetSchemaRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSemanticModelRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 模型ID，可通过ListSemanticModel接口获取 */
  Id?: string;
  /** 模型名称 */
  Name?: string;
}

declare interface GetSemanticModelResponse {
  /** 返回结果 */
  Data?: GetSemanticModelRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSessionStatusRequest {
  /** 工作空间 ID */
  WorkspaceId?: string;
  /** 待查询的会话列表（支持传多个，传一条即单条查询） */
  Items?: SessionStatusQueryItem[];
}

declare interface GetSessionStatusResponse {
  /** 返回结果 */
  Data?: GetSessionStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetTableRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 表名 */
  TableName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface GetTableResponse {
  /** 表信息 */
  Data?: GetTableRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetTablesRequest {
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 表的全名列表，格式为 catalogName.schemaName.tableName，必填，至少1条，最大20条 */
  FullNames: string[];
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，要求所有FullNames属于同一catalog（分析版额外约束）；空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface GetTablesResponse {
  /** 返回结果 */
  Data?: GetTablesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 查询项列表（必填），每项指定 TagId 和 TagValueIds 的对应关系；来源：ListTags 返回的 Items[].TagId 和 Items[].TagValues[].TagValueId */
  QueryItems: TagValueQueryItem[];
}

declare interface GetTagsResponse {
  /** 返回结果 */
  Data?: GetTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetViewRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** View名称 */
  ViewName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）；非空 → 走分析版路径（CONNECTION），从直连数据源实时查询 view 详情；空 / 缺省 → 由 CatalogSource 决定路由，未传 CatalogSource 时默认走专业版 TCLake（METALAKE）路径 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS；路由优先级：显式非空 CatalogSource > 非空 ConnectionId（视为 CONNECTION）> 默认 METALAKE；说明：CatalogSource 非空时，ConnectionId 将被忽略，仅当 CatalogSource 为空且 ConnectionId 非空时才按 CONNECTION 兜底路由。 */
  CatalogSource?: string;
}

declare interface GetViewResponse {
  /** view详情 */
  Data?: GetViewRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetVolumeRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 数据卷名称 */
  VolumeName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
}

declare interface GetVolumeResponse {
  /** 获取volume详情 */
  Data?: GetVolumeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetWorkflowRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
}

declare interface GetWorkflowResponse {
  /** 获取工作流详细信息响应内容 */
  Data?: GetWorkflowRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetWorkflowRunRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流运行ID，可通过 ListWorkflowRuns 获取。必填 */
  WorkflowRunId: string;
}

declare interface GetWorkflowRunResponse {
  /** 查询工作流运行详情响应内容 */
  Data?: GetWorkflowRunRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetWorkflowTaskRunRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 任务运行ID，可通过 ListWorkflowTaskRuns 获取。必填 */
  WorkflowTaskRunId: string;
  /** 内嵌工作流任务运行列表选项（仅限 FOR_EACH 任务使用）。非必填 */
  InnerWorkflowTaskRunListOption?: InnerWorkflowTaskRunListOption;
}

declare interface GetWorkflowTaskRunResponse {
  /** 查询任务运行详情响应内容 */
  Data?: GetWorkflowTaskRunRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetWorkspaceRequest {
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface GetWorkspaceResponse {
  /** 工作空间详情 */
  Data?: GetWorkspaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GrantEntityPermissionRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 授权列表，最多100条 */
  Grants: PermissionGrantItem[];
}

declare interface GrantEntityPermissionResponse {
  /** 响应数据 */
  Data?: GrantEntityPermissionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface KillWorkflowRunRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
  /** 待终止的工作流运行ID列表，可通过 ListWorkflowRuns 获取 */
  WorkflowRunIds?: string[];
  /** 是否终止该工作流下所有未进入终态的运行。非必填，默认 false */
  KillAllRuns?: boolean;
  /** 是否只终止处于准备中（Pending）状态的运行，即已获得并发、任务尚未开始下发的运行；不包含排队等待并发中的运行。非必填，默认 false。仅在未指定 WorkflowRunIds 且 KillAllRuns未指定 或为 false 时生效 */
  OnlyKillPendingRuns?: boolean;
}

declare interface KillWorkflowRunResponse {
  /** 终止工作流的运行响应内容 */
  Data?: AsyncActionRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListAnalysisSpacesRequest {
  /** 工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。 */
  WorkspaceId: string;
  /** 分析空间类型过滤，枚举值：1=普通空间（默认），2=临时分析空间；null/0 视为 1 */
  SpaceType?: number;
  /** 页码，从 1 开始；未传默认 1，显式传入必须大于等于 1。 */
  PageNumber?: number;
  /** 每页数量；未传默认 10，显式传入必须在 10 到 200 之间。 */
  PageSize?: number;
  /** 名称关键字 */
  Keyword?: string;
  /** 分析空间id列表（通过listAnalysisSpace接口获取） */
  AnalysisSpaceIds?: string[];
  /** 起始更新时间，毫秒时间戳 */
  StartUpdateTime?: number;
}

declare interface ListAnalysisSpacesResponse {
  /** 返回结果 */
  Data?: ListAnalysisSpacesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListCatalogNamesRequest {
  /** workspace唯一id，必填 */
  WorkspaceId: string;
  /** 最大结果条数，可选，默认10 */
  MaxResults?: string;
  /** 分页token信息(base64编码，包含offset、snapshotId等) */
  PageToken?: string;
  /** catalog类型，参考CatalogType(当前支持：TABLE、MODEL、VOLUME)，可选，不填默认查询所有类型 */
  Types?: string[];
  /** 数据目录来源筛选，取值参考CatalogSourceEnum(METALAKE/CONNECTION/SETATS) */
  CatalogSources?: string[];
  /** 数据源连接ID，可选。传入后仅返回该数据源下的 catalog/database；不传则不做过滤，返回全部数据。 */
  ConnectionId?: string;
}

declare interface ListCatalogNamesResponse {
  /** 返回结果 */
  Data?: ListCatalogNamesRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListCatalogsRequest {
  /** 工作空间唯一id */
  WorkspaceId: string;
  /** 最大结果条数 */
  MaxResults?: number;
  /** 分页token */
  PageToken?: string;
  /** catalog类型，可填：TABLE、MODEL、VOLUME */
  Types?: string[];
  /** 是否只返回当前工作空间有权限的，false时会额外返回当前用户有权限管理的catalog */
  CurrentWorkspaceOnly?: boolean;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据目录来源筛选（融合版新增字段），取值参考 CatalogSourceEnum。空数组或不传→只查tclake；["METALAKE"]→只查tclake；["CONNECTION"]→只查分析版ana_catalog；["METALAKE","CONNECTION"]→合并返回 */
  CatalogSources?: string[];
  /** 数据源连接ID，可选。传入后仅返回该数据源下的 catalog/database；不传则不做过滤，返回全部数据。 */
  ConnectionId?: string;
}

declare interface ListCatalogsResponse {
  /** 操作结果 */
  Data?: ListCatalogsRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListConsoleGroupUsersRequest {
  /** 用户组 ID，可通过 ListConsoleGroups 接口获取 */
  GroupId: string;
  /** 用户名称或 UIN 模糊匹配 */
  UserKeyword?: string;
  /** 通过 UIN 批量查询用户信息 */
  UserUins?: string[];
  /** 多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]，默认按创建时间降序 */
  OrderBys?: OrderBy[];
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，最小10，最大100 */
  PageSize?: number;
}

declare interface ListConsoleGroupUsersResponse {
  /** 返回结果 */
  Data?: ListConsoleGroupUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListConsoleGroupsRequest {
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，最小10，最大100 */
  PageSize?: number;
  /** 通过用户组ID批量查询；用户组ID可通过 ListConsoleGroups 接口获取 */
  GroupIds?: string[];
  /** 用户组名称模糊匹配 */
  GroupKeyword?: string;
  /** 多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]，默认按创建时间降序 */
  OrderBys?: OrderBy[];
}

declare interface ListConsoleGroupsResponse {
  /** 返回结果 */
  Data?: ListConsoleGroupsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListConsoleRolesRequest {
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，最小10，最大100 */
  PageSize?: number;
  /** 角色名称或描述模糊匹配 */
  RoleKeyword?: string;
}

declare interface ListConsoleRolesResponse {
  /** 返回结果 */
  Data?: ListConsoleRolesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListConsoleUsersRequest {
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，最小10，最大100 */
  PageSize?: number;
  /** 用户名称与 UIN 模糊匹配 */
  UserKeyword?: string;
  /** 用于过滤角色关联的用户枚举值：2001： 控制台管理员2002： 控制台成员可通过 ListConsoleRoles 接口获取 */
  RoleIds?: string[];
  /** 多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]，默认按创建时间降序 */
  OrderBys?: OrderBy[];
}

declare interface ListConsoleUsersResponse {
  /** 控制台用户列表 */
  Data?: ListConsoleUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListEntityPermissionScopesRequest {
  /** 实体类型枚举值：WORKFLOW： 工作流FOLDER： 文件夹FILE： 文件DASHBOARD： 仪表盘COMPUTE_RESOURCE： 计算资源NOTEBOOK_FILE： NotebookSQL_FILE： SQLJOB： 离线接入CONNECTION： 数据连接SCIENCE_EXPERIENCE： 模型实验SCIENCE_ML_SERVER： 模型服务CHAT_BI： 智能分析空间STREAM_TASK： 实时接入METRIC： 指标AGENT： 智能体DATABUDDY_BUSINESS_SPACE： Databuddy业务空间SEMANTIC_MODEL： 语义模型KNOWLEDGE_BASE： 知识库 */
  EntityType: string;
  /** 工作空间ID(建议传) */
  WorkspaceId?: string;
}

declare interface ListEntityPermissionScopesResponse {
  /** 返回结果 */
  Data?: ListEntityPermissionScopesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListEntityPermissionsRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 实体ID，目标资源的唯一标识，与 EntityType 对应；可通过对应资源类型的列表接口获取，如工作流可通过 ListWorkflows、文件/文件夹可通过 ListFiles、数据连接可通过 ListConnections、仪表盘可通过 ListDashboards、计算资源可通过 ListComputes、离线接入任务可通过 ListBatchIngestionTasks 获取。 */
  EntityId: string;
  /** 实体类型。取值范围可通过 ListEntityTypeMetas 接口查询（返回当前工作空间支持的全部实体类型），常见取值如 WORKFLOW（工作流）、FOLDER（文件夹）、FILE（文件）、DASHBOARD（仪表盘）等。传入取值范围外的类型时，接口返回空列表而非报错。 */
  EntityType: string;
  /** 页码，默认1，小于1时按1处理 */
  PageNumber?: number;
  /** 每页数量，默认10，取值范围为 [10,200]，越界时自动收敛到边界值 */
  PageSize?: number;
}

declare interface ListEntityPermissionsResponse {
  /** 查询实体已授权列表返回结果 */
  Data?: ListEntityPermissionsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListEntityTypeMetasRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 场景类型枚举值：0： 未指定（默认，返回空）1： 文件系统场景2： 最近使用场景3： 搜索场景4： 收藏场景 */
  SceneType?: number;
}

declare interface ListEntityTypeMetasResponse {
  /** 查询实体类型元数据返回结果 */
  Data?: ListEntityTypeMetasRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListFeatureTablesRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 关键字 */
  Keyword?: string;
  /** Catalog目录列表 */
  CatalogNames?: string[];
  /** 标签列表 */
  Tags?: string[];
  /** 我负责的 */
  OwnerMe?: boolean;
  /** 最大结果条数，可选，取值1～50 */
  MaxResults?: number;
  /** 分页token信息(base64编码)，可选 */
  PageToken?: string;
  /** 排序，Name(CreateTime/ModifiedTime), Direction(Desc/Asc) */
  OrderBys?: OrderBy[];
}

declare interface ListFeatureTablesResponse {
  /** 返回信息 */
  Data?: ListFeatureTableResp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListFilesRequest {
  /** 工作空间id */
  WorkspaceId: string;
  /** 父目录，不填默认查询根节点 */
  Parent?: FolderLocator;
  /** 按文件类型过滤 */
  FileTypes?: string[];
  /** 文件名模糊匹配 */
  NameKeyword?: string;
  /** 按所有者UIN过滤，多值为或关系 */
  OwnerUserUins?: string[];
  /** 是否只列出文件夹，默认 false */
  OnlyFolder?: boolean;
  /** 排序字段列表，如创建时间 [{Name: 'CreateTime', Direction: 'DESC'}]，文件名称 [{Name: 'Name', Direction: 'ASC'}] */
  OrderBys?: OrderBy[];
  /** 页码，默认1，最小值1 */
  PageNumber?: number;
  /** 每页条数，默认10，最小值10，最大值100取值范围：[10, 100] */
  PageSize?: number;
}

declare interface ListFilesResponse {
  /** 文件列表结果 */
  Data?: ListFilesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListLocationsRequest {
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 存储位置名匹配模式，支持SQL LIKE语法 */
  LocationNamePattern?: string;
  /** 是否基于快照分页 */
  SnapshotBased?: boolean;
  /** 快照ID，首次查询时不传，后续传入上一次 ListLocations 响应返回的 SnapshotId */
  SnapshotId?: string;
  /** 页码，从1开始，可选，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，取值范围 1~500 */
  PageSize?: number;
}

declare interface ListLocationsResponse {
  /** 返回结果 */
  Data?: ListLocationsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListModelsRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 最大结果条数，默认10，取值1~10000 */
  MaxResults: number;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 分页信息 */
  PageToken?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
}

declare interface ListModelsResponse {
  /** 返回信息 */
  Data?: ListModelsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListQueriesRequest {
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** 请求的数据页数，默认值为1，取值大于等于1 */
  PageNumber?: number;
  /** 每页显示的数据条数，默认值为10，最小值为10，最大值为200 */
  PageSize?: number;
  /** 要查询的起始更新时间戳(毫秒)，可选 */
  StartUpdateTime?: number;
}

declare interface ListQueriesResponse {
  /** 获取SQL脚本列表返回结果 */
  Data?: ListQueriesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListQueryRunsRequest {
  /** SQL脚本ID，必填。来源：CreateQuery / ListQueries 接口返回的 QueryId */
  QueryId: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** 结束时间戳(毫秒)，可选 */
  EndTime?: number;
  /** 请求的数据页数，默认值为1，取值大于等于1 */
  PageNumber?: number;
  /** 每页显示的数据条数，默认值为10，最小值为10，最大值为200 */
  PageSize?: number;
  /** 运行记录ID列表，可选（不传返回全部）来源：ListQueryRuns 接口返回的 RunId */
  RunIds?: string[];
  /** 起始时间戳(毫秒)，可选，默认查询近30天 */
  StartTime?: number;
  /** SQL脚本版本ID，获取指定版本下的运行记录，可选。来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本 */
  VersionId?: string;
}

declare interface ListQueryRunsResponse {
  /** 获取SQL脚本运行记录列表返回结果 */
  Data?: ListQueryRunsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListReleasedQueriesRequest {
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** 请求的数据页数，默认值为1，取值大于等于1 */
  PageNumber?: number;
  /** 每页显示的数据条数，默认值为10，最小值为10，最大值为200 */
  PageSize?: number;
  /** SQL脚本名称，模糊搜索，可选 */
  QueryName?: string;
}

declare interface ListReleasedQueriesResponse {
  /** 获取已发布SQL脚本列表返回结果 */
  Data?: ListReleasedQueriesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListScheduledTaskLogsRequest {
}

declare interface ListScheduledTaskLogsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListScheduledTasksRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
}

declare interface ListScheduledTasksResponse {
  /** 定时任务列表分页结果 */
  Data?: ListScheduledTasksRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListSchemaNamesRequest {
  /** 数据目录名，必填 */
  CatalogName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 最大结果条数，可选，默认10 */
  MaxResults?: string;
  /** 分页token信息(base64编码，包含offset、snapshotId等) */
  PageToken?: string;
  /** 数据源连接ID，可选（融合版新增字段） */
  ConnectionId?: string;
  /** 数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS */
  CatalogSource?: string;
}

declare interface ListSchemaNamesResponse {
  /** 返回结果 */
  Data?: ListSchemaNamesRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListSchemasRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 最大结果条数 */
  MaxResults?: number;
  /** 分页token */
  PageToken?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface ListSchemasResponse {
  /** 操作结果 */
  Data?: ListSchemasRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListSemanticModelsRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 模型ID列表，通过ListSemanticModels接口获取 */
  IdList?: string[];
  /** 【已废弃，请改用 Keyword】为兼容存量调用方保留，与 Keyword 同时传时以 Keyword 为准关键词 */
  KeyWord?: string;
  /** 关键词规范拼写，替代 KeyWord；与 KeyWord 同时传时以本字段为准 */
  Keyword?: string;
  /** 负责人列表 */
  OwnerList?: string[];
  /** 更新人列表 */
  UpdateUserList?: string[];
  /** 开始更新时间 */
  StartUpdateTime?: string;
  /** 结束更新时间 */
  EndUpdateTime?: string;
  /** 元数据状态列表 */
  MetadataStatusList?: number[];
  /** 排序方式 */
  OrderByUpdateTime?: string;
  /** 页码页码，从 1 开始 */
  PageNumber?: number;
  /** 每页大小每页返回条数，取值范围 [10, 200]，默认 10 */
  PageSize?: number;
  /** 数据源 ID 筛选，关联 t_source.datasource_id（不传=不参与筛选），可通过ListConnections接口获取 */
  DatasourceId?: string;
  /** 筛选未关联任何数据源的语义模型（DatasourceId 为空且 FilterNullDatasource=true 时生效） */
  FilterNullDatasource?: boolean;
  /** 目录来源筛选，可选，取值: METALAKE / SETATS（非法取值报 InvalidParameterValue）。按语义模型主表（main_source_id 对应 t_source 行）的 table_type 过滤，与 SemanticModelVO.CatalogSource 归一规则一致：SETATS 仅匹配主表非直连且 table_type = 'SETATS' 的模型；METALAKE 匹配主表非直连且 table_type 非 'SETATS'（含存量空/脏 table_type 兜底）的模型；直连主表 / 无主表（含主表为逻辑视图）的模型不匹配任何 CatalogSource 筛选值。不传或空串表示不参与筛选 */
  CatalogSource?: string;
  /** 仅筛选未关联任何业务域的语义模型，默认 false。模型标签未命中任何存活业务域标签。true 时忽略 DomainIdList（两者互斥） */
  OrphanOnly?: boolean;
  /** 业务域 ID 列表，按业务域筛选。传入后通过业务域关联的标签反查命中的语义模型 ID 集合，与入参的 IdList 取并集进行查询。业务域 ID 可通过 wedata 云 API 的 ListOntologyDomains 接口获取 */
  DomainIdList?: number[];
  /** 多字段排序参数列表，数组顺序即排序优先级，同一个 Name 不得重复。Name 当前仅支持 UpdateTime-按更新时间排序；Direction 取值：Asc-升序，Desc-降序。与 OrderByUpdateTime 同时传入时以 OrderBys 为准 */
  OrderBys?: OrderBy[];
}

declare interface ListSemanticModelsResponse {
  /** 返回结果 */
  Data?: ListSemanticModelsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTableNamesRequest {
  /** 数据目录名，必填 */
  CatalogName: string;
  /** 数据库名，必填 */
  SchemaName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 最大结果条数，可选，默认10 */
  MaxResults?: string;
  /** 分页token信息(base64编码，包含offset、snapshotId等) */
  PageToken?: string;
  /** 数据源连接ID，可选（融合版新增字段） */
  ConnectionId?: string;
  /** 数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS */
  CatalogSource?: string;
}

declare interface ListTableNamesResponse {
  /** 返回结果 */
  Data?: ListTableNamesRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTablesRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 最大结果条数 */
  MaxResults?: number;
  /** 分页token */
  PageToken?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface ListTablesResponse {
  /** 操作结果 */
  Data?: ListTablesRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 标签ID列表（可选，精确过滤，多个ID用数组传入）来源：ListTags 返回的 Items[].TagId 或 CreateTags 返回的 TagIds[] */
  TagIds?: string[];
  /** 标签名称列表（可选，精确查询，多个名称用数组传入；KeyWord 优先级更高） */
  TagNames?: string[];
  /** 管控状态过滤（可选，不传则不过滤）枚举值：1：UNCONTROLLED：未管控2：SYSTEM_CONTROLLED：系统定义已管控3：CUSTOMER_CONTROLLED：用户自定义已管控 */
  Control?: number;
  /** 标签类型列表（可选，多选，不传默认查询类型1和2）枚举值：1：GOVERNANCE_LABEL：治理标签2：CUSTOM_LABEL：自定义标签3：PROPERTY_LABEL：属性标签4：DESENSITIZATION_LABEL：脱敏标签 */
  Types?: number[];
  /** 排序方式列表（可选），不传默认按 ID 降序；每项格式为 "字段名 方向"支持字段：CreateTime：创建时间Id：标签ID支持方向：asc（升序）、desc（降序），不区分大小写⚠️ 字段名或方向非法时返回参数错误 */
  OrderBy?: string[];
  /** 来源类型筛选（可选，不传不过滤）枚举值：1：系统标签（由系统初始化注入）2：自定义标签（用户创建） */
  SourceTypes?: number[];
  /** 安全规范筛选（可选，仅对 Type=4 脱敏标签有效，不传不过滤，大小写敏感）枚举值：PII：个人身份信息GDPR：欧盟通用数据保护条例HIPAA：美国健康保险可携性和责任法案PCI-DSS：支付卡行业数据安全标准CCPA：加州消费者隐私法案PDPA：个人数据保护法 */
  SecurityTypes?: string[];
  /** 策略关联状态筛选（可选，仅对 Type=4 脱敏标签有效）枚举值：0：不过滤（默认）1：已关联脱敏策略2：未关联脱敏策略 */
  PolicyBindStatus?: number;
  /** 是否查询租户共享标签（可选）：true-跨工作空间共享标签，false-当前工作空间标签 */
  Shared?: boolean;
  /** 页码（可选），从1开始，默认为1 */
  PageNumber?: number;
  /** 每页返回数量（可选），默认10，最小10，最大200 */
  PageSize?: number;
  /** 关键词（可选，模糊查询标签名称，优先级高于TagNames） */
  Keyword?: string;
}

declare interface ListTagsResponse {
  /** 返回结果 */
  Data?: ListTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListViewNamesRequest {
  /** 数据目录名，必填 */
  CatalogName: string;
  /** 数据库名，必填 */
  SchemaName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 最大结果条数，可选，默认10 */
  MaxResults?: string;
  /** 分页token信息(base64编码，包含offset、snapshotId等) */
  PageToken?: string;
  /** 数据源连接ID，可选（融合版新增字段） */
  ConnectionId?: string;
  /** 数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS */
  CatalogSource?: string;
}

declare interface ListViewNamesResponse {
  /** 返回结果 */
  Data?: ListViewNamesRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListViewsRequest {
  /** 数据目录名 */
  CatalogName: string;
  /** 数据库名 */
  SchemaName: string;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 最大结果条数，默认10 */
  MaxResults?: number;
  /** 分页token */
  PageToken?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
  /** 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。可通过 ListConnections 获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface ListViewsResponse {
  /** 操作结果 */
  Data?: ListViewsRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListVolumesRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** schema名称 */
  SchemaName: string;
  /** 获取数量 */
  MaxResults: number;
  /** 调用时所在workspace唯一id */
  WorkspaceId: string;
  /** 分页信息 */
  PageToken?: string;
  /** 数据获取选项，可选，控制是否返回权限信息及按权限过滤 */
  FetchOption?: FetchOption;
}

declare interface ListVolumesResponse {
  /** 接口返回信息 */
  Data?: ListVolumesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkflowRunsRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 分页页码，从 1 开始。非必填，默认 1 */
  PageNumber?: number;
  /** 每页大小。非必填，默认 10，取值范围 [10, 200] */
  PageSize?: number;
  /** 工作流ID，精确匹配。非必填，单值取值参考：ListWorkflows 返回值 Data */
  WorkflowId?: string;
  /** 工作流名称关键字，对 WorkflowName 做模糊匹配。非必填，单值 */
  WorkflowNameKeyword?: string;
  /** 运行创建时间下界，范围匹配（CreateTime >= 本值），单位：毫秒时间戳。非必填，单值，对应出参 WorkflowRun.CreateTime */
  CreateStartTime?: string;
  /** 运行创建时间上界，范围匹配（CreateTime <= 本值），单位：毫秒时间戳。非必填，单值，对应出参 WorkflowRun.CreateTime */
  CreateEndTime?: string;
  /** 运行状态，精确匹配。非必填，多选（多个值之间为 OR 关系）。运行状态。CREATE("初始化"), QUEUED("等待中"), PENDING("准备中"), RUNNING("运行中"), SKIPPED("跳过运行"), SUCCESS("成功"), FAILED("失败"), TERMINATING("终止中"), TERMINATED("终止"), CANCELLED("被手动终止")等 */
  RunStates?: string[];
  /** 错误码，精确匹配。非必填，多选（多个值之间为 OR 关系） */
  ErrorCodeStrings?: string[];
  /** 运行人UIN，精确匹配。非必填，多选（多个值之间为 OR 关系） */
  RunUserUins?: string[];
  /** 标签名称ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系） */
  LabelKeyIds?: string[];
  /** 标签值ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系） */
  LabelValueIds?: string[];
  /** 排序条件，多个之间按数组顺序表示优先级。非必填，默认按 CreateTime Desc。可排序字段白名单：CreateTime、EndTime、RunCostTime */
  OrderBys?: OrderBy[];
}

declare interface ListWorkflowRunsResponse {
  /** 工作流运行列表响应内容 */
  Data?: ListWorkflowRunsRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkflowTaskRunsRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 任务ID，可通过 ListWorkflowTasks 获取。非必填，精确匹配。与 WorkflowRunId 至少传一个：仅传 TaskId 时查询该任务的全部运行历史。 */
  TaskId?: string;
  /** 工作流运行ID，可通过 ListWorkflowRuns 获取。非必填，精确匹配。与 TaskId 至少传一个：仅传 WorkflowRunId 时查询该次工作流运行下的全部任务运行。 */
  WorkflowRunId?: string;
  /** 分页页码，从 1 开始。非必填，默认 1 */
  PageNumber?: number;
  /** 每页大小。非必填，默认 10，取值范围 [10, 200] */
  PageSize?: number;
}

declare interface ListWorkflowTaskRunsResponse {
  /** 查询工作流任务历史运行列表响应内容 */
  Data?: ListWorkflowTaskRunsRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkflowsRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 分页页码，从 1 开始。非必填，默认 1 */
  PageNumber?: number;
  /** 每页大小。非必填，默认 10，取值范围 [10, 200] */
  PageSize?: number;
  /** 工作流名称关键字，对 WorkflowName 做模糊匹配。非必填，单值 */
  WorkflowNameKeyword?: string;
  /** 工作流名称，精确匹配。非必填，多选（多个值之间为 OR 关系） */
  WorkflowNames?: string[];
  /** 工作流ID，精确匹配。非必填，多选（多个值之间为 OR 关系）取值参考：ListWorkflows 返回值 Data */
  WorkflowIds?: string[];
  /** 工作流运行人UIN，精确匹配。非必填，多选（多个值之间为 OR 关系） */
  RunUserUins?: string[];
  /** 标签名称ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系） */
  LabelKeyIds?: string[];
  /** 标签值ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系） */
  LabelValueIds?: string[];
  /** 快速筛选类型。非必填，单值，当前仅支持 MY_FAVORITE（我收藏的） */
  QuickSelectionType?: string;
  /** 排序条件，多个之间按数组顺序表示优先级。非必填。可排序字段白名单：CreateTime */
  OrderBys?: OrderBy[];
}

declare interface ListWorkflowsResponse {
  /** 查询工作流列表响应内容 */
  Data?: ListWorkflowsRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkspaceGroupUsersRequest {
  /** 工作空间id */
  WorkspaceId: string;
  /** 用户组ID，可通过 ListWorkspaceGroups 接口获取 */
  GroupId: string;
  /** 关键字，支持按用户名模糊搜索 */
  NameKeywords?: string;
  /** 用户UIN列表，按UIN精确筛选 */
  UserUins?: string[];
  /** "OrderBys": [{"Name": "CreateTime", "Direction": "DESC" }] */
  OrderBys?: OrderBy[];
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小取值范围：[1, 100]默认值：10 */
  PageSize?: number;
}

declare interface ListWorkspaceGroupUsersResponse {
  /** 返回结果 */
  Data?: ListWorkspaceGroupUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkspaceGroupsRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 通过用户组ID批量查询；用户组ID可通过 ListWorkspaceGroups 接口获取 */
  GroupIds?: string[];
  /** 用户组名称模糊匹配 */
  GroupKeyword?: string;
  /** 用于过滤角色关联的用户组；可通过 ListWorkspaceRoles 接口获取 */
  RoleIds?: string[];
  /** 多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}]；传入单个即单字段排序，默认按创建时间降序 */
  OrderBys?: OrderBy[];
  /** 页码，从1开始，默认1；小于1时按1处理 */
  PageNumber?: number;
  /** 每页大小，默认10，取值范围为 [1,100]，越界时自动收敛到边界值 */
  PageSize?: number;
  /** 用户组类型筛选。取值为枚举数值的字符串形式："0"=控制台系统类型（包含全部user）、"1"=控制台自定义类型、"2"=工作空间系统类型（包含工作空间全部user）、"3"=工作空间自定义类型 */
  GroupType?: string;
}

declare interface ListWorkspaceGroupsResponse {
  /** 工作空间用户组列表 */
  Data?: ListWorkspaceGroupsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkspaceRolesRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 关键字，支持按角色名称模糊搜索 */
  NameKeyword?: string;
  /** 页码，从1开始，默认1默认值：1 */
  PageNumber?: number;
  /** 每页大小，默认10，取值范围为 [1,100]，越界时自动收敛到边界值默认值：10 */
  PageSize?: number;
}

declare interface ListWorkspaceRolesResponse {
  /** 工作空间角色结果 */
  Data?: ListWorkspaceRolesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkspaceUsersRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 用户名称或 UIN 模糊匹配 */
  UserKeyword?: string;
  /** 角色ID列表，过滤角色关联的用户；可通过 ListWorkspaceRoles 接口获取 */
  RoleIds?: string[];
  /** 用户UIN列表，按UIN精确筛选 */
  UserUins?: string[];
  /** 排序字段列表，如 [{Name: CreateTime, Direction: DESC}]；传入单个即单字段排序，默认按创建时间降序 */
  OrderBys?: OrderBy[];
  /** 页码，默认1，从1开始；小于1时按1处理 */
  PageNumber?: number;
  /** 每页条数，默认10，取值范围为 [1,100]，越界时自动收敛到边界值 */
  PageSize?: number;
  /** 扩展信息（首次请求为空，翻页请求带响应中的ExtendInfo。连续翻页且item涉及权限过滤等场景，用于定位下次offset） */
  ExtendInfo?: string;
}

declare interface ListWorkspaceUsersResponse {
  /** 查询工作空间用户列表响应 */
  Data?: ListWorkspaceUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListWorkspacesRequest {
  /** 工作空间ID精确匹配 */
  WorkspaceId?: string;
  /** 工作空间名称模糊匹配 */
  WorkspaceKeyword?: string;
  /** 工作空间状态过滤（多选）：0=未指定 1=创建中 2=创建失败 3=正常运行中 4=已删除 */
  StatusList?: number[];
  /** 多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}]；传入单个即单字段排序，默认按创建时间降序 */
  OrderBys?: OrderBy[];
  /** 页码，从1开始，默认1 */
  PageNumber?: number;
  /** 每页大小，默认10，最小10，最大100 */
  PageSize?: number;
  /** 工作空间地域过滤（多选），如 ap-guangzhou */
  WorkspaceRegion?: string[];
  /** 创建者UIN过滤（多选） */
  Creator?: string[];
}

declare interface ListWorkspacesResponse {
  /** 工作空间列表 */
  Data?: ListWorkspacesRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PublishQueryRequest {
  /** SQL脚本ID，必填。来源：CreateQuery / ListQueries 接口返回的 QueryId */
  QueryId: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** SQL脚本配置，可选 */
  QueryConfig?: QueryConfig;
  /** SQL脚本存储信息（含脚本内容），可选 */
  Storage?: QueryStorage;
}

declare interface PublishQueryResponse {
  /** 发布SQL脚本返回 */
  Data?: PublishQueryRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ReadProductJsonRequest {
  /** 工作空间ID */
  WorkspaceId?: string;
  /** 沙盒runtimeId */
  RuntimeId?: string;
  /** 沙盒sessionId */
  SessionId?: string;
}

declare interface ReadProductJsonResponse {
  /** 返回对象实体 */
  Data?: ReadProductJsonRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveConsoleUsersRequest {
  /** 必填，待移除的用户 UIN 列表，单次最多10个 */
  UserUins: string[];
}

declare interface RemoveConsoleUsersResponse {
  /** 批量移除控制台用户结果 */
  Data?: RemoveConsoleUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveWorkspaceGroupsRequest {
  /** 用户组ID列表，可通过 ListWorkspaceGroups 接口获取 */
  GroupIds: string[];
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface RemoveWorkspaceGroupsResponse {
  /** 移除工作空间用户组是否成功 */
  Data?: PlatformStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveWorkspaceUsersRequest {
  /** 必填，待移除的用户 UIN 列表，用户 UIN 可通过 ListWorkspaceUsers 接口获取，单次最多10个 */
  UserUins: string[];
  /** 工作空间ID */
  WorkspaceId: string;
}

declare interface RemoveWorkspaceUsersResponse {
  /** 批量移除工作空间用户结果 */
  Data?: RemoveWorkspaceUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RerunWorkflowRunRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
  /** 工作流运行ID，可通过 ListWorkflowRuns 获取。必填 */
  WorkflowRunId: string;
  /** 运行类型。必填。取值：1 普通运行，2 高级运行 */
  RunType: number;
  /** 运行类型为高级运行时填写的自定义运行参数 */
  AdvancedParams?: TaskSchedulingParameterBrief[];
  /** 本次需要重跑指定的任务ID集合，可通过 ListWorkflowTasks 获取，不传默认重跑该工作流下所有任务 */
  TaskIds?: string[];
  /** 计划调度时间列表配置 */
  ScheduledTimeConfig?: ScheduledTimeConfig;
}

declare interface RerunWorkflowRunResponse {
  /** 重跑工作流响应内容 */
  Data?: AsyncActionRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RevokeEntityPermissionRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 回收列表，最多100条 */
  Grants: PermissionGrantItem[];
}

declare interface RevokeEntityPermissionResponse {
  /** 响应数据 */
  Data?: RevokeEntityPermissionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RunWorkflowRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
  /** 运行类型。必填。取值：1 普通运行，2 高级运行 */
  RunType: number;
  /** 运行类型为高级运行时填写的自定义运行参数 */
  AdvancedParams?: TaskSchedulingParameterBrief[];
  /** 本次需要运行指定的任务ID集合，可通过 ListWorkflowTasks 获取，不传默认运行该工作流下所有任务 */
  TaskIds?: string[];
  /** 幂等令牌。非必填，相同令牌的重复请求只会触发一次运行 */
  IdempotencyToken?: string;
  /** 计划调度时间列表配置 */
  ScheduledTimeConfig?: ScheduledTimeConfig;
}

declare interface RunWorkflowResponse {
  /** 运行工作流响应内容 */
  Data?: AsyncActionRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SearchAssetRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 最大结果条数，默认30，可选30～50 */
  MaxResults?: number;
  /** 关键字 */
  Keyword?: string;
  /** 资产类型列表，类型参见ListEntityTypeMetas的返回 */
  AssetTypes?: string[];
  /** 分页token信息，取上一页返回NextPageToken */
  PageToken?: string;
  /** 按资产负责人检索my 我负责的(包含my时其他uin不生效)uin 指定用户uin */
  Owner?: string[];
  /** 标签IDs，可通过 ListTags 获取 */
  TagIds?: number[];
  /** 标签值IDs，可通过 ListTags 获取 */
  TagValueIds?: number[];
  /** 更新时间，13位时间戳 */
  ModifiedTime?: string;
  /** 数据目录列表 */
  CatalogNames?: string[];
  /** 工作空间路径筛选(非catalog类资产) */
  WorkspacePaths?: string[];
  /** 是否开启混合搜索 */
  EnableHybridSearch?: boolean;
  /** 字段标签ID列表（可选）。使用场景：根据字段上打的标签检索资产（表），返回包含该字段标签的资产。与 TagIds 的区别：TagIds 是表级标签过滤，FieldTagIds 是字段级标签过滤。规格要求：int64 数组，最多支持 20 个标签 ID 同时过滤。可通过 ListTags 获取 */
  FieldTagIds?: number[];
  /** 排序，为空时默认按相关度倒排序Name:PopularityQuantity 热度Direction:Desc 降序Asc 升序 */
  OrderBys?: OrderBy[];
}

declare interface SearchAssetResponse {
  /** 返回信息 */
  Data?: SearchAssetRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致 */
  ComputeResourceId?: string;
}

declare interface StartComputeResponse {
  /** 启动计算资源返回结果 */
  Data?: StartComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致 */
  ComputeResourceId?: string;
}

declare interface StopComputeResponse {
  /** 停止计算资源返回结果 */
  Data?: StopComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindWorkflowBundleRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
}

declare interface UnbindWorkflowBundleResponse {
  /** 解绑工作流Bundle信息响应内容 */
  Data?: UnbindWorkflowBundleRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateAnalysisSpaceRequest {
  /** 分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。 */
  AnalysisSpaceId: string;
  /** 工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。 */
  WorkspaceId: string;
  /** 示例问题列表（必填，采用全量覆盖语义）。调用方必须完整回传当前列表；传空数组 [] 表示清空。最多 20 条，单条长度不超过 500 字符。 */
  ExampleQuestions: string[];
  /** 分析空间名称（可选；传入则更新；1.UTF-8 不超过255字节（大约85个汉字。2.不含/或\。3.ASCII 控制字符范围（0-31和 127）。4.去掉首尾空格后不能是.或..）） */
  Name?: string;
  /** 分析空间描述（可选；传入则更新） */
  Description?: string;
  /** 分析空间计算资源id（通过listComputeResources接口获取） */
  ComputeResourceId?: string;
  /** 计算资源类型标签（SPARK/DORIS）（通过listComputeResources接口获取） */
  ClusterType?: string;
  /** 嵌出页首页图片 URL（可选；华莱士嵌出界面优化需求）。proto3 optional PATCH 三态：未传→不修改（保留原值）；显式传空串→清空首页图片（回到未上传态）；显式传非空→更新首页图片 URL。 */
  HomepageImage?: string;
  /** 嵌出页首页欢迎语（可选；华莱士嵌出界面优化需求）。proto3 optional PATCH 三态（语义同 HomepageImage）；建议 ≤ 30 字。 */
  WelcomeMessage?: string;
  /** 是否展示sql（0-不展示，1-展示），默认1 */
  ShowSql?: number;
  /** 用户头像（只接受cos白名单cos.wedata3.hos以及随机头像CDN：cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png） */
  Avatar?: string;
  /** 分析报告偏好（可选）：TRACEABLE=分析溯源，PRESENTATION=汇报与分享；未传表示不修改。 */
  ReportStyle?: string;
  /** 未传不修改模型策略。提交时须携带版本及至少一项变更。 */
  ModelPolicyPatch?: AnalysisAgentModelPolicyPatch;
}

declare interface UpdateAnalysisSpaceResponse {
  /** 返回结果 */
  Data?: UpdateAnalysisSpaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCatalogRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新描述，可选，为空表示不修改注释 */
  NewComment?: string;
  /** 数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface UpdateCatalogResponse {
  /** 返回结果 */
  Data?: UpdateCatalogRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateComputeRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致 */
  ComputeResourceId?: string;
  /** 资源配置信息 */
  Config?: ComputeConfig;
  /** 描述信息 */
  Description?: string;
  /** 计算资源名称 */
  ResourceName?: string;
  /** 更新字段掩码，空列表表示全量更新，包含 "Config" 触发引擎变配 */
  UpdateFields?: string[];
}

declare interface UpdateComputeResponse {
  /** 更新计算资源返回结果 */
  Data?: UpdateComputeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateConsoleGroupRequest {
  /** 用户组 ID，可通过 ListConsoleGroups 接口获取 */
  GroupId: string;
  /** 修改标识：USER_GROUP_OPER_TYPE_ADD_USER(1)=添加成员、USER_GROUP_OPER_TYPE_DELETE_USER(2)=删除成员、USER_GROUP_OPER_TYPE_BASIC_INFO(3)=基础信息（别名和描述） */
  OperType: number;
  /** 用户组名称 */
  GroupName?: string;
  /** 用户组别名 */
  GroupNickname?: string;
  /** 用户组描述 */
  Description?: string;
  /** 成员 UIN 列表（OperType 为添加/删除成员时使用），单次最多100个 */
  UserUins?: string[];
}

declare interface UpdateConsoleGroupResponse {
  /** 返回结果 */
  Data?: UpdateConsoleGroupRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateConsoleUsersRequest {
  /** 用户 UIN 列表，单次最多100个 */
  UserUins: string[];
  /** 角色 ID 列表枚举值：2001： 控制台管理员2002： 控制台成员可通过 ListConsoleRoles 接口获取 */
  RoleIds: string[];
}

declare interface UpdateConsoleUsersResponse {
  /** 返回结果 */
  Data?: UpdateConsoleUsersRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateEntityPermissionRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 更新列表，最多100条 */
  Grants: PermissionGrantItem[];
}

declare interface UpdateEntityPermissionResponse {
  /** 响应数据 */
  Data?: UpdateEntityPermissionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFileRequest {
  /** 工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId */
  WorkspaceId: string;
  /** 文件 ID。来源：CreateFile / ListFiles / GetFile 接口返回的 FileId */
  FileId: string;
  /** 文件运行配置。不传则不更新配置 */
  FileConfig?: FileConfig;
  /** 文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType */
  FileType?: string;
  /** 绑定的 BundleId。来源：ListBundles 接口返回的 BundleId */
  BundleId?: string;
  /** 绑定的 BundleInfo，JSON 字符串 */
  BundleInfo?: string;
  /** 文件内容。不传则不更新内容 */
  Storage?: FileStorage;
  /** 目标文件名，非空且与当前文件名不同时执行 rename 动作。长度不超过 SCRIPT_NAME_MAX_LENGTH，禁止以 . 或 .. 开头/结尾，禁止空格、双点、控制字符及 Linux 保留名（参考 docs/linux_filename_rules.md）。与 ExtensionType 一起校验后缀合法性 */
  FileName?: string;
  /** 目标父目录路径，非空时执行 move 动作。根目录传 /；与 FileName 可同时出现，语义为「移动+重命名」。与 CreateFile 的 ParentFolderPath 保持一致 */
  ParentFolderPath?: string;
  /** 目标父目录的 FileType。取值：FOLDER、GIT_FOLDER。仅当 ParentFolderPath 非空时使用；缺省时按解析出的父目录实际类型处理 */
  TargetFileType?: string;
  /** 动作类型（选填，默认取值1，未来版本会强制校验）。取值：1 = UPDATE_CONTENT（仅更新 FileConfig / Storage / Bundle*，禁止传 FileName / ParentFolderPath / TargetFileType）；2 = RENAME（仅重命名，必须传 FileName，禁止传 ParentFolderPath / FileConfig / Storage / Bundle*）；3 = MOVE（仅移动，必须传 ParentFolderPath，禁止传 FileName / FileConfig / Storage / Bundle*）。参数互斥校验失败会返回 ParamIllegal 错误 */
  UpdateAction?: number;
}

declare interface UpdateFileResponse {
  /** 返回结果 */
  Data?: FileInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFolderRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 待更新文件夹 */
  Folder?: FolderLocator;
  /** 操作类型枚举值：1： 重命名2： 移动 */
  OperationType?: string;
  /** 重命名后的文件名，OperationType = 1时生效 */
  FolderName?: string;
  /** 移动的目的文件夹，OperationType = 2时生效 */
  TargetParent?: FolderLocator;
}

declare interface UpdateFolderResponse {
  /** 更新文件夹结果 */
  Data?: UpdateFolderRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFunctionRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** schema名称，必填 */
  SchemaName: string;
  /** 函数名称，必填 */
  FunctionName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新描述，可选，为空表示不修改注释 */
  NewComment?: string;
}

declare interface UpdateFunctionResponse {
  /** 返回结果 */
  Data?: UpdateFunctionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateLocationRequest {
  /** 存储位置名，必填 */
  LocationName: string;
  /** 更新location的操作列表，必填。通过 UpdateType 指定操作类型，支持的 UpdateType：modify_location_name（修改名称）、modify_location_comment（修改描述）、modify_location_properties（修改属性）、modify_file_event_subscription（操作COS文件事件订阅开关） */
  Updates: LocationUpdate[];
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** COS 文件事件订阅配置，可选；不设置时不改动现有订阅（仅 COS 类型 Location 生效）。设置时：先按新配置重新订阅（同桶覆盖写，幂等），再修改 Location 元数据。与 Updates 中的 modify_file_event_subscription 配合表达开关操作：Updates 含该类型且本字段有值=开启/编辑订阅；Updates 含该类型且本字段未设置=关闭订阅；Updates 不含该类型时维持默认语义（不设置不动、设置覆盖） */
  FileEventSubscription?: CosEventSubscription;
}

declare interface UpdateLocationResponse {
  /** 返回结果 */
  Data?: UpdateLocationRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateModelRequest {
  /** 目录名称，必填 */
  CatalogName: string;
  /** 模式名称，必填 */
  SchemaName: string;
  /** 模型名称，必填 */
  ModelName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新名称，可选，为空表示不修改名称 */
  NewName?: string;
  /** 新注释，可选，为空表示不修改注释 */
  NewComment?: string;
}

declare interface UpdateModelResponse {
  /** 返回结果 */
  Data?: UpdateModelRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateModelVersionRequest {
  /** 目录名称，必填 */
  CatalogName: string;
  /** 模式名称，必填 */
  SchemaName: string;
  /** 模型名称，必填 */
  ModelName: string;
  /** 模型版本号，必填 */
  ModelVersion: number;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 要添加的别名，可选 */
  AddedAliases?: string[];
  /** 要移除的别名，可选 */
  RemovedAliases?: string[];
  /** 新注释，可选，为空表示不修改注释 */
  NewComment?: string;
}

declare interface UpdateModelVersionResponse {
  /** 返回结果 */
  Data?: UpdateModelVersionRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateQueryRequest {
  /** SQL脚本ID，必填 来源CreateQuery / ListQueryRuns 接口返回的 QueryId */
  QueryId: string;
  /** 工作空间ID，必填 */
  WorkspaceId: string;
  /** SQL脚本配置 */
  QueryConfig?: QueryConfig;
  /** SQL脚本存储信息 */
  Storage?: QueryStorage;
}

declare interface UpdateQueryResponse {
  /** SQL脚本详情返回 */
  Data?: QueryRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateScheduledTaskRequest {
  /** 工作空间 ID */
  WorkspaceId: string;
  /** 定时任务唯一标识 */
  ScheduledTaskId: string;
  /** 本次编辑新上传的文件列表，在 Prompt 中通过占位符 [file:FileId/Name] 引用；只需传本次新增的文件，历史文件已在沙箱中无需重传。 */
  Files?: ScheduledTaskFile[];
  /** 标准时区 */
  Timezone?: string;
  /** 失败告警开关 */
  AlarmEnabled?: boolean;
  /** 告警渠道 */
  AlarmChannels?: string;
  /** 结构化提示词块（PATCH：非空数组=块模式全量替换并按块引用重算附件；空/未传=不更新；与 Prompt 互斥） */
  Prompts?: ScheduledTaskPromptBlock[];
  /** 分析空间 ID（不传=保持原值；传空串=解除绑定，数据分析任务解除后执行时默认使用隐藏智能体；非空=改为该分析空间，须为当前工作空间下存在的分析空间） */
  AnalysisSpaceId?: string;
  /** 调度时区（IANA，如 Asia/Shanghai）。不传保持原值，空串恢复部署地域默认时区；与 Timezone 同传时必须同值。 */
  TimeZone?: string;
  /** 任务标签（英文逗号分隔，最多 256 字符，不含控制字符；不传保留，空串清空，非空覆盖）。 */
  Tags?: string;
}

declare interface UpdateScheduledTaskResponse {
  /** 更新后的定时任务详情 */
  Data?: UpdateScheduledTaskRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSchemaRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** schema名称，必填 */
  SchemaName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新描述，可选，为空表示不修改注释 */
  NewComment?: string;
  /** 数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface UpdateSchemaResponse {
  /** 返回结果 */
  Data?: UpdateSchemaRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSemanticModelRequest {
  /** YAML */
  YamlContent: string;
  /** 工作空间ID */
  WorkspaceId: string;
  /** 异步开关,缺省false保持同步 */
  Async?: boolean;
  /** 强制下线开关,缺省false保持存量校验;Async+Force可组合 */
  Force?: boolean;
}

declare interface UpdateSemanticModelResponse {
  /** 返回结果 */
  Data?: YamlOpRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateTableColumnRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** 数据库名称，必填 */
  SchemaName: string;
  /** 表名，必填 */
  TableName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 字段描述列表，必填 */
  Columns: ColumnBrief[];
  /** 数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface UpdateTableColumnResponse {
  /** 返回结果 */
  Data?: UpdateTableColumnRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateTableRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** 数据库名称，必填 */
  SchemaName: string;
  /** 表名，必填 */
  TableName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新名称，可选，为空表示不修改名称 */
  NewName?: string;
  /** 新描述，可选，为空表示不修改注释 */
  NewComment?: string;
  /** 数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取 */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。 */
  CatalogSource?: string;
}

declare interface UpdateTableResponse {
  /** 返回结果 */
  Data?: UpdateTableRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateTagsRequest {
  /** 工作空间ID（必填） */
  WorkspaceId: string;
  /** 要修改的标签列表（必填） */
  Tags: UpdateTagInfo[];
}

declare interface UpdateTagsResponse {
  /** 返回结果 */
  Data?: UpdateTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateViewRequest {
  /** 数据目录名称，必填 */
  CatalogName: string;
  /** 数据库名称，必填 */
  SchemaName: string;
  /** View名，必填 */
  ViewName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新名称，可选，为空表示不修改名称 */
  NewName?: string;
  /** 新描述，可选，为空表示不修改注释 */
  NewComment?: string;
  /** 数据源连接ID，可选（融合版新增字段） */
  ConnectionId?: string;
  /** 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS；路由优先级：显式非空 CatalogSource > 非空 ConnectionId（视为 CONNECTION）> 默认 METALAKE；行为说明：METALAKE 下发 tcLake 引擎（支持改视图名+描述）；CONNECTION 外接直连数据源不支持修改视图，一律返回 CATALOG_SOURCE_NOT_SUPPORTED；SETATS 待支持。 */
  CatalogSource?: string;
}

declare interface UpdateViewResponse {
  /** 返回结果 */
  Data?: UpdateViewRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateVolumeRequest {
  /** 目录名称，必填 */
  CatalogName: string;
  /** 模式名称，必填 */
  SchemaName: string;
  /** 数据卷名称，必填 */
  VolumeName: string;
  /** 调用时所在workspace唯一id，必填 */
  WorkspaceId: string;
  /** 新名称，可选，为空表示不修改名称 */
  NewName?: string;
  /** 新注释，可选，为空表示不修改注释 */
  NewComment?: string;
}

declare interface UpdateVolumeResponse {
  /** 返回结果 */
  Data?: UpdateVolumeRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkflowRequest {
  /** 工作空间ID，可通过 ListWorkspaces 获取。必填 */
  WorkspaceId: string;
  /** 待更新的工作流ID，可通过 ListWorkflows 获取。必填 */
  WorkflowId: string;
  /** 需要清空的字段名列表，用于将指定字段重置为空。每项为斜杠分隔的字段路径（如 /BaseInfo/Description、/ParamList:[参数ID]），路径段与 NewSetting 字段名一致；列表字段用 字段名:[主键值] 定位单个元素、不带 [] 表示清空整个列表；workflowId、workspaceId、baseInfo 等标识类受保护字段不可删除，路径无效或未命中将返回 InvalidParameterValue 报错。 */
  FieldToRemoveList?: string[];
  /** 更新后的工作流配置，仅传入需要变更的部分即可 */
  NewSetting?: Workflow;
}

declare interface UpdateWorkflowResponse {
  /** 更新工作流响应内容 */
  Data?: UpdateWorkflowRsp | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceGroupsRolesRequest {
  /** 用户组ID，可通过 ListWorkspaceGroups 接口获取 */
  GroupIds: string[];
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色ID，可通过 ListWorkspaceRoles 接口获取 */
  RoleIds: string[];
}

declare interface UpdateWorkspaceGroupsRolesResponse {
  /** 修改工作空间用户组角色是否成功 */
  Data?: PlatformStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceGroupsTagsRequest {
  /** 必填，用户组ID列表，单次最多100个；可通过 ListWorkspaceGroups 接口获取 */
  GroupIds: string[];
  /** 必填，工作空间ID */
  WorkspaceId: string;
  /** 标签列表，覆盖写用户组的标签；传即覆盖更新，不传或为空则清除全部标签 */
  Tags?: UserTagInfo[];
}

declare interface UpdateWorkspaceGroupsTagsResponse {
  /** 修改工作空间用户组标签响应 */
  Data?: UpdateWorkspaceGroupsTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 工作空间名称，max_len=128 */
  WorkspaceName: string;
  /** 工作空间描述，max_len=300 */
  Description?: string;
}

declare interface UpdateWorkspaceResponse {
  /** 操作结果 */
  Data?: UpdateWorkspaceRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceRoleRequest {
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色信息 */
  BasicInfo: RoleBasicInfo;
  /** 功能点权限 */
  Permissions?: RolePermission[];
}

declare interface UpdateWorkspaceRoleResponse {
  /** 更新工作空间角色结果 */
  Data?: UpdateWorkspaceRoleResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceUsersRolesRequest {
  /** 用户ID */
  UserUins: string[];
  /** 工作空间ID */
  WorkspaceId: string;
  /** 角色ID，可通过 ListWorkspaceRoles 接口获取 */
  RoleIds: string[];
}

declare interface UpdateWorkspaceUsersRolesResponse {
  /** 结果 */
  Data?: PlatformStatusRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateWorkspaceUsersTagsRequest {
  /** 必填，用户UIN列表，单次最多100个 */
  UserUins: string[];
  /** 必填，工作空间ID */
  WorkspaceId: string;
  /** 待更新的标签集合（标签维度及标签值通过 ID 指定），覆盖更新语义：传入后将被覆盖为目标用户的全部直绑标签，不传或传空数组则清空目标用户的所有直绑标签。每个元素中 TagId 必填，Values[].TagValueId 必填；传入的 TagValue、Source、GroupNames 服务端不读取，无需传入。标签维度与标签值可先通过 CreateTags / CreateTagValues 创建，再通过 ListTags 获取 ID（TagId 取 Items[].TagId，TagValueId 取 Items[].TagValues[].TagValueId）。 */
  Tags?: UserTagInfo[];
}

declare interface UpdateWorkspaceUsersTagsResponse {
  /** 修改工作空间用户标签响应 */
  Data?: UpdateWorkspaceUsersTagsRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Databuddy 大数据智能体工作台DataBuddy} */
declare interface Databuddy {
  (): Versions;
  /** 添加控制台用户 {@link AddConsoleUsersRequest} {@link AddConsoleUsersResponse} */
  AddConsoleUsers(data: AddConsoleUsersRequest, config?: AxiosRequestConfig): AxiosPromise<AddConsoleUsersResponse>;
  /** 添加工作空间用户组 {@link AddWorkspaceGroupsRequest} {@link AddWorkspaceGroupsResponse} */
  AddWorkspaceGroups(data: AddWorkspaceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<AddWorkspaceGroupsResponse>;
  /** 添加工作空间用户 {@link AddWorkspaceUsersRequest} {@link AddWorkspaceUsersResponse} */
  AddWorkspaceUsers(data: AddWorkspaceUsersRequest, config?: AxiosRequestConfig): AxiosPromise<AddWorkspaceUsersResponse>;
  /** 批量资产打标 {@link BatchAttachAssetTagRequest} {@link BatchAttachAssetTagResponse} */
  BatchAttachAssetTag(data: BatchAttachAssetTagRequest, config?: AxiosRequestConfig): AxiosPromise<BatchAttachAssetTagResponse>;
  /** 创建分析空间 {@link CreateAnalysisSpaceRequest} {@link CreateAnalysisSpaceResponse} */
  CreateAnalysisSpace(data: CreateAnalysisSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAnalysisSpaceResponse>;
  /** 创建数据目录 {@link CreateCatalogRequest} {@link CreateCatalogResponse} */
  CreateCatalog(data: CreateCatalogRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCatalogResponse>;
  /** 创建计算资源 {@link CreateComputeRequest} {@link CreateComputeResponse} */
  CreateCompute(data: CreateComputeRequest, config?: AxiosRequestConfig): AxiosPromise<CreateComputeResponse>;
  /** 创建控制台用户组 {@link CreateConsoleGroupRequest} {@link CreateConsoleGroupResponse} */
  CreateConsoleGroup(data: CreateConsoleGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConsoleGroupResponse>;
  /** 创建实验 {@link CreateExperimentRequest} {@link CreateExperimentResponse} */
  CreateExperiment(data: CreateExperimentRequest, config?: AxiosRequestConfig): AxiosPromise<CreateExperimentResponse>;
  /** 创建代码文件 {@link CreateFileRequest} {@link CreateFileResponse} */
  CreateFile(data: CreateFileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFileResponse>;
  /** 创建文件夹 {@link CreateFolderRequest} {@link CreateFolderResponse} */
  CreateFolder(data: CreateFolderRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFolderResponse>;
  /** 创建存储位置 {@link CreateLocationRequest} {@link CreateLocationResponse} */
  CreateLocation(data?: CreateLocationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLocationResponse>;
  /** 创建模型 {@link CreateModelRequest} {@link CreateModelResponse} */
  CreateModel(data: CreateModelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelResponse>;
  /** 创建模型版本 {@link CreateModelVersionRequest} {@link CreateModelVersionResponse} */
  CreateModelVersion(data: CreateModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelVersionResponse>;
  /** 创建SQL脚本 {@link CreateQueryRequest} {@link CreateQueryResponse} */
  CreateQuery(data: CreateQueryRequest, config?: AxiosRequestConfig): AxiosPromise<CreateQueryResponse>;
  /** 创建定时任务 {@link CreateScheduledTaskRequest} {@link CreateScheduledTaskResponse} */
  CreateScheduledTask(data: CreateScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateScheduledTaskResponse>;
  /** 创建Schema {@link CreateSchemaRequest} {@link CreateSchemaResponse} */
  CreateSchema(data: CreateSchemaRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSchemaResponse>;
  /** 创建语义模型 {@link CreateSemanticModelRequest} {@link CreateSemanticModelResponse} */
  CreateSemanticModel(data: CreateSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSemanticModelResponse>;
  /** 创建标签 {@link CreateTagsRequest} {@link CreateTagsResponse} */
  CreateTags(data: CreateTagsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTagsResponse>;
  /** 创建数据卷 {@link CreateVolumeRequest} {@link CreateVolumeResponse} */
  CreateVolume(data: CreateVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVolumeResponse>;
  /** 创建工作流 {@link CreateWorkflowRequest} {@link CreateWorkflowResponse} */
  CreateWorkflow(data: CreateWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkflowResponse>;
  /** 创建工作空间 {@link CreateWorkspaceRequest} {@link CreateWorkspaceResponse} */
  CreateWorkspace(data: CreateWorkspaceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkspaceResponse>;
  /** 创建工作空间角色 {@link CreateWorkspaceRoleRequest} {@link CreateWorkspaceRoleResponse} */
  CreateWorkspaceRole(data: CreateWorkspaceRoleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkspaceRoleResponse>;
  /** 删除分析空间 {@link DeleteAnalysisSpaceRequest} {@link DeleteAnalysisSpaceResponse} */
  DeleteAnalysisSpace(data: DeleteAnalysisSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAnalysisSpaceResponse>;
  /** 删除catalog {@link DeleteCatalogRequest} {@link DeleteCatalogResponse} */
  DeleteCatalog(data: DeleteCatalogRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCatalogResponse>;
  /** 删除计算资源 {@link DeleteComputeRequest} {@link DeleteComputeResponse} */
  DeleteCompute(data: DeleteComputeRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteComputeResponse>;
  /** 删除控制台用户组 {@link DeleteConsoleGroupsRequest} {@link DeleteConsoleGroupsResponse} */
  DeleteConsoleGroups(data: DeleteConsoleGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsoleGroupsResponse>;
  /** 删除代码文件 {@link DeleteFileRequest} {@link DeleteFileResponse} */
  DeleteFile(data: DeleteFileRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFileResponse>;
  /** 删除文件夹 {@link DeleteFolderRequest} {@link DeleteFolderResponse} */
  DeleteFolder(data: DeleteFolderRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFolderResponse>;
  /** 删除存储位置 {@link DeleteLocationRequest} {@link DeleteLocationResponse} */
  DeleteLocation(data: DeleteLocationRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLocationResponse>;
  /** 删除模型 {@link DeleteModelRequest} {@link DeleteModelResponse} */
  DeleteModel(data: DeleteModelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelResponse>;
  /** 删除SQL脚本 {@link DeleteQueryRequest} {@link DeleteQueryResponse} */
  DeleteQuery(data: DeleteQueryRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteQueryResponse>;
  /** 删除定时任务 {@link DeleteScheduledTaskRequest} {@link DeleteScheduledTaskResponse} */
  DeleteScheduledTask(data: DeleteScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteScheduledTaskResponse>;
  /** 删除schema {@link DeleteSchemaRequest} {@link DeleteSchemaResponse} */
  DeleteSchema(data: DeleteSchemaRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSchemaResponse>;
  /** 删除语义模型 {@link DeleteSemanticModelRequest} {@link DeleteSemanticModelResponse} */
  DeleteSemanticModel(data: DeleteSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSemanticModelResponse>;
  /** 删除table {@link DeleteTableRequest} {@link DeleteTableResponse} */
  DeleteTable(data: DeleteTableRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTableResponse>;
  /** 删除标签 {@link DeleteTagsRequest} {@link DeleteTagsResponse} */
  DeleteTags(data: DeleteTagsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTagsResponse>;
  /** 删除view {@link DeleteViewRequest} {@link DeleteViewResponse} */
  DeleteView(data: DeleteViewRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteViewResponse>;
  /** 删除数据卷 {@link DeleteVolumeRequest} {@link DeleteVolumeResponse} */
  DeleteVolume(data: DeleteVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteVolumeResponse>;
  /** 删除工作流 {@link DeleteWorkflowRequest} {@link DeleteWorkflowResponse} */
  DeleteWorkflow(data: DeleteWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWorkflowResponse>;
  /** 删除工作空间 {@link DeleteWorkspaceRequest} {@link DeleteWorkspaceResponse} */
  DeleteWorkspace(data: DeleteWorkspaceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWorkspaceResponse>;
  /** 删除工作空间角色 {@link DeleteWorkspaceRoleRequest} {@link DeleteWorkspaceRoleResponse} */
  DeleteWorkspaceRole(data: DeleteWorkspaceRoleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWorkspaceRoleResponse>;
  /** 下线语义模型 {@link DisableSemanticModelRequest} {@link DisableSemanticModelResponse} */
  DisableSemanticModel(data: DisableSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<DisableSemanticModelResponse>;
  /** 上线语义模型 {@link EnableSemanticModelRequest} {@link EnableSemanticModelResponse} */
  EnableSemanticModel(data: EnableSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<EnableSemanticModelResponse>;
  /** 导出语义模型 {@link ExportSemanticModelRequest} {@link ExportSemanticModelResponse} */
  ExportSemanticModel(data: ExportSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<ExportSemanticModelResponse>;
  /** 获取分析空间详情 {@link GetAnalysisSpaceRequest} {@link GetAnalysisSpaceResponse} */
  GetAnalysisSpace(data: GetAnalysisSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<GetAnalysisSpaceResponse>;
  /** 根据资产查询标签列表 {@link GetAssetTagsRequest} {@link GetAssetTagsResponse} */
  GetAssetTags(data: GetAssetTagsRequest, config?: AxiosRequestConfig): AxiosPromise<GetAssetTagsResponse>;
  /** 查询catalog详情 {@link GetCatalogRequest} {@link GetCatalogResponse} */
  GetCatalog(data: GetCatalogRequest, config?: AxiosRequestConfig): AxiosPromise<GetCatalogResponse>;
  /** 查询计算资源详情 {@link GetComputeRequest} {@link GetComputeResponse} */
  GetCompute(data: GetComputeRequest, config?: AxiosRequestConfig): AxiosPromise<GetComputeResponse>;
  /** 获取代码文件详情 {@link GetFileRequest} {@link GetFileResponse} */
  GetFile(data: GetFileRequest, config?: AxiosRequestConfig): AxiosPromise<GetFileResponse>;
  /** 获取文件内容 {@link GetFileContentRequest} {@link GetFileContentResponse} */
  GetFileContent(data: GetFileContentRequest, config?: AxiosRequestConfig): AxiosPromise<GetFileContentResponse>;
  /** 获取文件夹详情 {@link GetFolderRequest} {@link GetFolderResponse} */
  GetFolder(data: GetFolderRequest, config?: AxiosRequestConfig): AxiosPromise<GetFolderResponse>;
  /** 查询存储位置详情 {@link GetLocationRequest} {@link GetLocationResponse} */
  GetLocation(data: GetLocationRequest, config?: AxiosRequestConfig): AxiosPromise<GetLocationResponse>;
  /** 获取模型详情 {@link GetModelRequest} {@link GetModelResponse} */
  GetModel(data: GetModelRequest, config?: AxiosRequestConfig): AxiosPromise<GetModelResponse>;
  /** 获取模型版本详情 {@link GetModelVersionRequest} {@link GetModelVersionResponse} */
  GetModelVersion(data: GetModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<GetModelVersionResponse>;
  /** 获取SQL脚本详情 {@link GetQueryRequest} {@link GetQueryResponse} */
  GetQuery(data: GetQueryRequest, config?: AxiosRequestConfig): AxiosPromise<GetQueryResponse>;
  /** 获取SQL脚本运行记录的结果 {@link GetQueryRunRequest} {@link GetQueryRunResponse} */
  GetQueryRun(data: GetQueryRunRequest, config?: AxiosRequestConfig): AxiosPromise<GetQueryRunResponse>;
  /** 查询schema详情 {@link GetSchemaRequest} {@link GetSchemaResponse} */
  GetSchema(data: GetSchemaRequest, config?: AxiosRequestConfig): AxiosPromise<GetSchemaResponse>;
  /** 查询语义模型详情 {@link GetSemanticModelRequest} {@link GetSemanticModelResponse} */
  GetSemanticModel(data: GetSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<GetSemanticModelResponse>;
  /** 查询会话任务运行状态 {@link GetSessionStatusRequest} {@link GetSessionStatusResponse} */
  GetSessionStatus(data?: GetSessionStatusRequest, config?: AxiosRequestConfig): AxiosPromise<GetSessionStatusResponse>;
  /** 查询table详情 {@link GetTableRequest} {@link GetTableResponse} */
  GetTable(data: GetTableRequest, config?: AxiosRequestConfig): AxiosPromise<GetTableResponse>;
  /** 批量获取表的元数据 {@link GetTablesRequest} {@link GetTablesResponse} */
  GetTables(data: GetTablesRequest, config?: AxiosRequestConfig): AxiosPromise<GetTablesResponse>;
  /** 批量查询标签名称和值 {@link GetTagsRequest} {@link GetTagsResponse} */
  GetTags(data: GetTagsRequest, config?: AxiosRequestConfig): AxiosPromise<GetTagsResponse>;
  /** 查询view详情 {@link GetViewRequest} {@link GetViewResponse} */
  GetView(data: GetViewRequest, config?: AxiosRequestConfig): AxiosPromise<GetViewResponse>;
  /** 获取数据卷详情 {@link GetVolumeRequest} {@link GetVolumeResponse} */
  GetVolume(data: GetVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<GetVolumeResponse>;
  /** 获取工作流详细信息 {@link GetWorkflowRequest} {@link GetWorkflowResponse} */
  GetWorkflow(data: GetWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<GetWorkflowResponse>;
  /** 查询工作流运行详情 {@link GetWorkflowRunRequest} {@link GetWorkflowRunResponse} */
  GetWorkflowRun(data: GetWorkflowRunRequest, config?: AxiosRequestConfig): AxiosPromise<GetWorkflowRunResponse>;
  /** 查询任务运行详情 {@link GetWorkflowTaskRunRequest} {@link GetWorkflowTaskRunResponse} */
  GetWorkflowTaskRun(data: GetWorkflowTaskRunRequest, config?: AxiosRequestConfig): AxiosPromise<GetWorkflowTaskRunResponse>;
  /** 查询工作空间详情 {@link GetWorkspaceRequest} {@link GetWorkspaceResponse} */
  GetWorkspace(data: GetWorkspaceRequest, config?: AxiosRequestConfig): AxiosPromise<GetWorkspaceResponse>;
  /** 授权实体权限 {@link GrantEntityPermissionRequest} {@link GrantEntityPermissionResponse} */
  GrantEntityPermission(data: GrantEntityPermissionRequest, config?: AxiosRequestConfig): AxiosPromise<GrantEntityPermissionResponse>;
  /** 终止工作流的运行 {@link KillWorkflowRunRequest} {@link KillWorkflowRunResponse} */
  KillWorkflowRun(data: KillWorkflowRunRequest, config?: AxiosRequestConfig): AxiosPromise<KillWorkflowRunResponse>;
  /** 查询分析空间列表 {@link ListAnalysisSpacesRequest} {@link ListAnalysisSpacesResponse} */
  ListAnalysisSpaces(data: ListAnalysisSpacesRequest, config?: AxiosRequestConfig): AxiosPromise<ListAnalysisSpacesResponse>;
  /** 获取数据目录名称列表 {@link ListCatalogNamesRequest} {@link ListCatalogNamesResponse} */
  ListCatalogNames(data: ListCatalogNamesRequest, config?: AxiosRequestConfig): AxiosPromise<ListCatalogNamesResponse>;
  /** 获取数据目录列表 {@link ListCatalogsRequest} {@link ListCatalogsResponse} */
  ListCatalogs(data: ListCatalogsRequest, config?: AxiosRequestConfig): AxiosPromise<ListCatalogsResponse>;
  /** 查询控制台用户组成员列表 {@link ListConsoleGroupUsersRequest} {@link ListConsoleGroupUsersResponse} */
  ListConsoleGroupUsers(data: ListConsoleGroupUsersRequest, config?: AxiosRequestConfig): AxiosPromise<ListConsoleGroupUsersResponse>;
  /** 查询控制台用户组列表 {@link ListConsoleGroupsRequest} {@link ListConsoleGroupsResponse} */
  ListConsoleGroups(data?: ListConsoleGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ListConsoleGroupsResponse>;
  /** 查询控制台角色列表 {@link ListConsoleRolesRequest} {@link ListConsoleRolesResponse} */
  ListConsoleRoles(data?: ListConsoleRolesRequest, config?: AxiosRequestConfig): AxiosPromise<ListConsoleRolesResponse>;
  /** 查询控制台用户列表 {@link ListConsoleUsersRequest} {@link ListConsoleUsersResponse} */
  ListConsoleUsers(data?: ListConsoleUsersRequest, config?: AxiosRequestConfig): AxiosPromise<ListConsoleUsersResponse>;
  /** 查询实体权限类型 {@link ListEntityPermissionScopesRequest} {@link ListEntityPermissionScopesResponse} */
  ListEntityPermissionScopes(data: ListEntityPermissionScopesRequest, config?: AxiosRequestConfig): AxiosPromise<ListEntityPermissionScopesResponse>;
  /** 查询实体已授权列表 {@link ListEntityPermissionsRequest} {@link ListEntityPermissionsResponse} */
  ListEntityPermissions(data: ListEntityPermissionsRequest, config?: AxiosRequestConfig): AxiosPromise<ListEntityPermissionsResponse>;
  /** 查询实体类型元数据 {@link ListEntityTypeMetasRequest} {@link ListEntityTypeMetasResponse} */
  ListEntityTypeMetas(data: ListEntityTypeMetasRequest, config?: AxiosRequestConfig): AxiosPromise<ListEntityTypeMetasResponse>;
  /** 查询特征表列表 {@link ListFeatureTablesRequest} {@link ListFeatureTablesResponse} */
  ListFeatureTables(data: ListFeatureTablesRequest, config?: AxiosRequestConfig): AxiosPromise<ListFeatureTablesResponse>;
  /** 获取文件夹和文件列表 {@link ListFilesRequest} {@link ListFilesResponse} */
  ListFiles(data: ListFilesRequest, config?: AxiosRequestConfig): AxiosPromise<ListFilesResponse>;
  /** 分页查询存储位置列表 {@link ListLocationsRequest} {@link ListLocationsResponse} */
  ListLocations(data: ListLocationsRequest, config?: AxiosRequestConfig): AxiosPromise<ListLocationsResponse>;
  /** 分页获取模型列表 {@link ListModelsRequest} {@link ListModelsResponse} */
  ListModels(data: ListModelsRequest, config?: AxiosRequestConfig): AxiosPromise<ListModelsResponse>;
  /** 获取SQL脚本列表 {@link ListQueriesRequest} {@link ListQueriesResponse} */
  ListQueries(data: ListQueriesRequest, config?: AxiosRequestConfig): AxiosPromise<ListQueriesResponse>;
  /** 获取SQL脚本的所有运行记录 {@link ListQueryRunsRequest} {@link ListQueryRunsResponse} */
  ListQueryRuns(data: ListQueryRunsRequest, config?: AxiosRequestConfig): AxiosPromise<ListQueryRunsResponse>;
  /** 获取已发布的SQL脚本列表 {@link ListReleasedQueriesRequest} {@link ListReleasedQueriesResponse} */
  ListReleasedQueries(data: ListReleasedQueriesRequest, config?: AxiosRequestConfig): AxiosPromise<ListReleasedQueriesResponse>;
  /** 查询执行记录列表 {@link ListScheduledTaskLogsRequest} {@link ListScheduledTaskLogsResponse} */
  ListScheduledTaskLogs(data?: ListScheduledTaskLogsRequest, config?: AxiosRequestConfig): AxiosPromise<ListScheduledTaskLogsResponse>;
  /** 查询定时任务列表 {@link ListScheduledTasksRequest} {@link ListScheduledTasksResponse} */
  ListScheduledTasks(data: ListScheduledTasksRequest, config?: AxiosRequestConfig): AxiosPromise<ListScheduledTasksResponse>;
  /** 获取数据库名称列表 {@link ListSchemaNamesRequest} {@link ListSchemaNamesResponse} */
  ListSchemaNames(data: ListSchemaNamesRequest, config?: AxiosRequestConfig): AxiosPromise<ListSchemaNamesResponse>;
  /** 查询schema列表 {@link ListSchemasRequest} {@link ListSchemasResponse} */
  ListSchemas(data: ListSchemasRequest, config?: AxiosRequestConfig): AxiosPromise<ListSchemasResponse>;
  /** 查询语义模型列表 {@link ListSemanticModelsRequest} {@link ListSemanticModelsResponse} */
  ListSemanticModels(data: ListSemanticModelsRequest, config?: AxiosRequestConfig): AxiosPromise<ListSemanticModelsResponse>;
  /** 获取数据表名称列表 {@link ListTableNamesRequest} {@link ListTableNamesResponse} */
  ListTableNames(data: ListTableNamesRequest, config?: AxiosRequestConfig): AxiosPromise<ListTableNamesResponse>;
  /** 查询table列表 {@link ListTablesRequest} {@link ListTablesResponse} */
  ListTables(data: ListTablesRequest, config?: AxiosRequestConfig): AxiosPromise<ListTablesResponse>;
  /** 查询标签列表 {@link ListTagsRequest} {@link ListTagsResponse} */
  ListTags(data: ListTagsRequest, config?: AxiosRequestConfig): AxiosPromise<ListTagsResponse>;
  /** 获取视图名称列表 {@link ListViewNamesRequest} {@link ListViewNamesResponse} */
  ListViewNames(data: ListViewNamesRequest, config?: AxiosRequestConfig): AxiosPromise<ListViewNamesResponse>;
  /** 查询view列表 {@link ListViewsRequest} {@link ListViewsResponse} */
  ListViews(data: ListViewsRequest, config?: AxiosRequestConfig): AxiosPromise<ListViewsResponse>;
  /** 分页获取数据卷列表 {@link ListVolumesRequest} {@link ListVolumesResponse} */
  ListVolumes(data: ListVolumesRequest, config?: AxiosRequestConfig): AxiosPromise<ListVolumesResponse>;
  /** 工作流运行列表 {@link ListWorkflowRunsRequest} {@link ListWorkflowRunsResponse} */
  ListWorkflowRuns(data: ListWorkflowRunsRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkflowRunsResponse>;
  /** 查询工作流任务历史运行列表 {@link ListWorkflowTaskRunsRequest} {@link ListWorkflowTaskRunsResponse} */
  ListWorkflowTaskRuns(data: ListWorkflowTaskRunsRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkflowTaskRunsResponse>;
  /** 查询工作流列表 {@link ListWorkflowsRequest} {@link ListWorkflowsResponse} */
  ListWorkflows(data: ListWorkflowsRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkflowsResponse>;
  /** 查询工作空间用户组用户列表 {@link ListWorkspaceGroupUsersRequest} {@link ListWorkspaceGroupUsersResponse} */
  ListWorkspaceGroupUsers(data: ListWorkspaceGroupUsersRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkspaceGroupUsersResponse>;
  /** 查询工作空间用户组列表 {@link ListWorkspaceGroupsRequest} {@link ListWorkspaceGroupsResponse} */
  ListWorkspaceGroups(data: ListWorkspaceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkspaceGroupsResponse>;
  /** 查询工作空间角色列表 {@link ListWorkspaceRolesRequest} {@link ListWorkspaceRolesResponse} */
  ListWorkspaceRoles(data: ListWorkspaceRolesRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkspaceRolesResponse>;
  /** 查询工作空间用户列表 {@link ListWorkspaceUsersRequest} {@link ListWorkspaceUsersResponse} */
  ListWorkspaceUsers(data: ListWorkspaceUsersRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkspaceUsersResponse>;
  /** 查询工作空间列表 {@link ListWorkspacesRequest} {@link ListWorkspacesResponse} */
  ListWorkspaces(data?: ListWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<ListWorkspacesResponse>;
  /** 发布SQL脚本 {@link PublishQueryRequest} {@link PublishQueryResponse} */
  PublishQuery(data: PublishQueryRequest, config?: AxiosRequestConfig): AxiosPromise<PublishQueryResponse>;
  /** 读取databuddy产物 {@link ReadProductJsonRequest} {@link ReadProductJsonResponse} */
  ReadProductJson(data?: ReadProductJsonRequest, config?: AxiosRequestConfig): AxiosPromise<ReadProductJsonResponse>;
  /** 批量移除控制台用户 {@link RemoveConsoleUsersRequest} {@link RemoveConsoleUsersResponse} */
  RemoveConsoleUsers(data: RemoveConsoleUsersRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveConsoleUsersResponse>;
  /** 移除工作空间用户组 {@link RemoveWorkspaceGroupsRequest} {@link RemoveWorkspaceGroupsResponse} */
  RemoveWorkspaceGroups(data: RemoveWorkspaceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveWorkspaceGroupsResponse>;
  /** 批量移除工作空间用户 {@link RemoveWorkspaceUsersRequest} {@link RemoveWorkspaceUsersResponse} */
  RemoveWorkspaceUsers(data: RemoveWorkspaceUsersRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveWorkspaceUsersResponse>;
  /** 重跑工作流 {@link RerunWorkflowRunRequest} {@link RerunWorkflowRunResponse} */
  RerunWorkflowRun(data: RerunWorkflowRunRequest, config?: AxiosRequestConfig): AxiosPromise<RerunWorkflowRunResponse>;
  /** 回收实体权限 {@link RevokeEntityPermissionRequest} {@link RevokeEntityPermissionResponse} */
  RevokeEntityPermission(data: RevokeEntityPermissionRequest, config?: AxiosRequestConfig): AxiosPromise<RevokeEntityPermissionResponse>;
  /** 运行工作流 {@link RunWorkflowRequest} {@link RunWorkflowResponse} */
  RunWorkflow(data: RunWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<RunWorkflowResponse>;
  /** 资产统一搜索 {@link SearchAssetRequest} {@link SearchAssetResponse} */
  SearchAsset(data: SearchAssetRequest, config?: AxiosRequestConfig): AxiosPromise<SearchAssetResponse>;
  /** 启动计算资源 {@link StartComputeRequest} {@link StartComputeResponse} */
  StartCompute(data: StartComputeRequest, config?: AxiosRequestConfig): AxiosPromise<StartComputeResponse>;
  /** 停止计算资源 {@link StopComputeRequest} {@link StopComputeResponse} */
  StopCompute(data: StopComputeRequest, config?: AxiosRequestConfig): AxiosPromise<StopComputeResponse>;
  /** 解绑工作流Bundle信息 {@link UnbindWorkflowBundleRequest} {@link UnbindWorkflowBundleResponse} */
  UnbindWorkflowBundle(data: UnbindWorkflowBundleRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindWorkflowBundleResponse>;
  /** 更新分析空间 {@link UpdateAnalysisSpaceRequest} {@link UpdateAnalysisSpaceResponse} */
  UpdateAnalysisSpace(data: UpdateAnalysisSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateAnalysisSpaceResponse>;
  /** 修改数据目录信息 {@link UpdateCatalogRequest} {@link UpdateCatalogResponse} */
  UpdateCatalog(data: UpdateCatalogRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCatalogResponse>;
  /** 更新计算资源 {@link UpdateComputeRequest} {@link UpdateComputeResponse} */
  UpdateCompute(data: UpdateComputeRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateComputeResponse>;
  /** 修改控制台用户组 {@link UpdateConsoleGroupRequest} {@link UpdateConsoleGroupResponse} */
  UpdateConsoleGroup(data: UpdateConsoleGroupRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateConsoleGroupResponse>;
  /** 修改控制台用户角色 {@link UpdateConsoleUsersRequest} {@link UpdateConsoleUsersResponse} */
  UpdateConsoleUsers(data: UpdateConsoleUsersRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateConsoleUsersResponse>;
  /** 更新实体权限 {@link UpdateEntityPermissionRequest} {@link UpdateEntityPermissionResponse} */
  UpdateEntityPermission(data: UpdateEntityPermissionRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateEntityPermissionResponse>;
  /** 更新代码文件 {@link UpdateFileRequest} {@link UpdateFileResponse} */
  UpdateFile(data: UpdateFileRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFileResponse>;
  /** 更新文件夹（支持文件夹重命名、移动文件夹） {@link UpdateFolderRequest} {@link UpdateFolderResponse} */
  UpdateFolder(data: UpdateFolderRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFolderResponse>;
  /** 修改函数信息 {@link UpdateFunctionRequest} {@link UpdateFunctionResponse} */
  UpdateFunction(data: UpdateFunctionRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFunctionResponse>;
  /** 修改存储位置 {@link UpdateLocationRequest} {@link UpdateLocationResponse} */
  UpdateLocation(data: UpdateLocationRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateLocationResponse>;
  /** 修改模型信息 {@link UpdateModelRequest} {@link UpdateModelResponse} */
  UpdateModel(data: UpdateModelRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateModelResponse>;
  /** 修改模型版本信息 {@link UpdateModelVersionRequest} {@link UpdateModelVersionResponse} */
  UpdateModelVersion(data: UpdateModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateModelVersionResponse>;
  /** 更新SQL脚本 {@link UpdateQueryRequest} {@link UpdateQueryResponse} */
  UpdateQuery(data: UpdateQueryRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateQueryResponse>;
  /** 更新定时任务 {@link UpdateScheduledTaskRequest} {@link UpdateScheduledTaskResponse} */
  UpdateScheduledTask(data: UpdateScheduledTaskRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateScheduledTaskResponse>;
  /** 修改schema信息 {@link UpdateSchemaRequest} {@link UpdateSchemaResponse} */
  UpdateSchema(data: UpdateSchemaRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSchemaResponse>;
  /** 更新语义模型 {@link UpdateSemanticModelRequest} {@link UpdateSemanticModelResponse} */
  UpdateSemanticModel(data: UpdateSemanticModelRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSemanticModelResponse>;
  /** 修改表信息 {@link UpdateTableRequest} {@link UpdateTableResponse} */
  UpdateTable(data: UpdateTableRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateTableResponse>;
  /** 修改表字段描述 {@link UpdateTableColumnRequest} {@link UpdateTableColumnResponse} */
  UpdateTableColumn(data: UpdateTableColumnRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateTableColumnResponse>;
  /** 修改标签 {@link UpdateTagsRequest} {@link UpdateTagsResponse} */
  UpdateTags(data: UpdateTagsRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateTagsResponse>;
  /** 修改视图信息 {@link UpdateViewRequest} {@link UpdateViewResponse} */
  UpdateView(data: UpdateViewRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateViewResponse>;
  /** 修改数据卷信息 {@link UpdateVolumeRequest} {@link UpdateVolumeResponse} */
  UpdateVolume(data: UpdateVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateVolumeResponse>;
  /** 更新工作流 {@link UpdateWorkflowRequest} {@link UpdateWorkflowResponse} */
  UpdateWorkflow(data: UpdateWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkflowResponse>;
  /** 修改工作空间 {@link UpdateWorkspaceRequest} {@link UpdateWorkspaceResponse} */
  UpdateWorkspace(data: UpdateWorkspaceRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceResponse>;
  /** 更新工作空间用户组角色 {@link UpdateWorkspaceGroupsRolesRequest} {@link UpdateWorkspaceGroupsRolesResponse} */
  UpdateWorkspaceGroupsRoles(data: UpdateWorkspaceGroupsRolesRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceGroupsRolesResponse>;
  /** 修改工作空间用户组标签 {@link UpdateWorkspaceGroupsTagsRequest} {@link UpdateWorkspaceGroupsTagsResponse} */
  UpdateWorkspaceGroupsTags(data: UpdateWorkspaceGroupsTagsRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceGroupsTagsResponse>;
  /** 更新工作空间角色 {@link UpdateWorkspaceRoleRequest} {@link UpdateWorkspaceRoleResponse} */
  UpdateWorkspaceRole(data: UpdateWorkspaceRoleRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceRoleResponse>;
  /** 修改工作空间用户角色 {@link UpdateWorkspaceUsersRolesRequest} {@link UpdateWorkspaceUsersRolesResponse} */
  UpdateWorkspaceUsersRoles(data: UpdateWorkspaceUsersRolesRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceUsersRolesResponse>;
  /** 修改工作空间用户标签 {@link UpdateWorkspaceUsersTagsRequest} {@link UpdateWorkspaceUsersTagsResponse} */
  UpdateWorkspaceUsersTags(data: UpdateWorkspaceUsersTagsRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateWorkspaceUsersTagsResponse>;
}

export declare type Versions = ["2026-07-15"];

export default Databuddy;
