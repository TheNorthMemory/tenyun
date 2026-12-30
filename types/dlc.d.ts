/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 引擎的访问信息 */
declare interface AccessInfo {
  /** 访问引擎的方法 */
  AccessType?: string | null;
  /** 访问引擎的url，内部的部分参数需要根据实际情况替换 */
  AccessConnectionInfos?: string[] | null;
}

/** 洞察分析结果返回体 */
declare interface AnalysisTaskResults {
  /** 任务Id */
  Id?: string;
  /** 任务创建时间，毫秒时间戳 */
  InstanceStartTime?: number;
  /** 任务结束时间，毫秒时间戳 */
  InstanceCompleteTime?: number;
  /** 任务状态：0 初始化， 1 执行中， 2 执行成功，3 数据写入中，4 排队中。-1 执行失败，-3 已取消。 */
  State?: number;
  /** 任务SQL语句 */
  SQL?: string;
  /** 计算资源名字 */
  DataEngineName?: string;
  /** 单位毫秒，引擎内执行耗时, 反映真正用于计算所需的耗时，即从 Spark 任务第一个 Task 开始执行到任务结束之间的耗时。具体的：会统计任务的每个 Spark Stage 第一个 Task 到最后一个 Task 完成时长之和，不包含任务开始的排队耗时（即剔除从任务提交到 Spark Task 开始执行之间的调度等其他耗时），也不包含任务执行过程中多个 Spark Stage 之间因 executor 资源不足而等待执行 Task 所消耗的时间。 */
  JobTimeSum?: number;
  /** 单位秒，累计 CPU* 秒 ( 累计 CPU * 时 = 累计 CPU* 秒/ 3600)，统计参与计算所用 Spark Executor 每个 core 的 CPU 执行时长总和 */
  TaskTimeSum?: number;
  /** 数据扫描总行数 */
  InputRecordsSum?: number;
  /** 数据扫描总 bytes */
  InputBytesSum?: number;
  /** 输出总行数 */
  OutputRecordsSum?: number;
  /** 输出总 bytes */
  OutputBytesSum?: number;
  /** shuffle read 总 bytes */
  ShuffleReadBytesSum?: number;
  /** shuffle read 总行数 */
  ShuffleReadRecordsSum?: number;
  /** 洞察结果类型分类，一个 json 数组，有如下几种类型：SPARK-StageScheduleDelay（资源抢占）, SPARK-ShuffleFailure（Shuffle异常）, SPARK-SlowTask（慢task）, SPARK-DataSkew（数据倾斜）, SPARK-InsufficientResource（磁盘或内存不足） */
  AnalysisStatus?: string;
  /** 任务输出文件总数 */
  OutputFilesNum?: number;
  /** 任务输出小文件总数 */
  OutputSmallFilesNum?: number;
  /** shuffle write 总 Bytes 大小单位：Bytes默认值：无 */
  ShuffleWriteBytesSum?: number;
}

/** API Key 响应 */
declare interface ApiKeyInfo {
  /** apiKey的Id */
  ApiKeyId?: string;
  /** apiKey名称 */
  Name?: string;
  /** apiKey */
  ApiKey?: string;
  /** 推理服务Id */
  ServiceId?: string;
  /** 推理服务名称 */
  ServiceName?: string;
  /** 状态枚举值：Active： 正常 */
  Status?: string;
  /** appid */
  AppId?: number;
  /** 主账号uin */
  Uin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 子账号uin */
  SubAccountUin?: string;
}

/** API Key 响应类. */
declare interface ApiKeyResponseInfo {
  /** apiKey的id */
  ApiKeyId?: string;
  /** apikey名称 */
  Name?: string;
  /** apikey内容 */
  ApiKey?: string;
  /** 推理服务id */
  ServiceId?: string;
  /** 推理服务名称 */
  ServiceName?: string;
  /** apikey状态枚举值：Active： 正常 */
  Status?: string;
  /** appid */
  AppId?: number;
  /** 主账号uin */
  Uin?: string;
  /** 子账号uin */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
}

/** 元数据基本对象 */
declare interface Asset {
  /** 主键 */
  Id?: number | null;
  /** 名称 */
  Name?: string | null;
  /** 对象GUID值 */
  Guid?: string | null;
  /** 数据目录 */
  Catalog?: string | null;
  /** 描述信息 */
  Description?: string;
  /** 对象owner */
  Owner?: string;
  /** 对象owner账户 */
  OwnerAccount?: string;
  /** 权限 */
  PermValues?: KVPair[];
  /** 附加属性 */
  Params?: KVPair[];
  /** 附加业务属性 */
  BizParams?: KVPair[];
  /** 数据版本 */
  DataVersion?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifiedTime?: string;
  /** 数据源主键 */
  DatasourceId?: number;
}

/** tcc 审计信息 */
declare interface Audit {
  /** 创建者 */
  Creator?: string;
  /** 最后修改者 */
  LastModifier?: string;
  /** 创建时间戳 */
  CreatedAt?: number;
  /** 最后修改时间戳 */
  LastModifiedAt?: number;
  /** 最后修改时间（已废弃）参数格式：2024-11-01 11:01:01 */
  LastModifiedTime?: string;
  /** 创建时间（已废弃）参数格式：2024-11-01 11:01:01 */
  CreatedTime?: string;
}

/** spark session batch SQL的消耗信息 */
declare interface BatchSQLCostInfo {
  /** 任务id */
  BatchId?: string;
  /** 引擎名称 */
  DataEngineName?: string;
  /** 引擎id */
  DataEngineId?: string;
  /** 本次消耗，单位cu */
  Cost?: number;
  /** 时间开销，秒 */
  TimeCost?: number;
  /** 操作者 */
  Operator?: string;
}

/** SparkSQL批任务信息 */
declare interface BatchSqlTask {
  /** SQL子任务唯一标识 */
  TaskId?: string;
  /** 运行SQL */
  ExecuteSQL?: string;
  /** 任务信息，成功则返回：Task Success!，失败则返回异常信息 */
  Message?: string;
}

/** 评测容器自身资源规格 */
declare interface BenchmarkResourceInfo {
  /** 评测容器所在资源包 ID */
  ResourcePartitionId?: string;
  /** 评测容器所在资源组 */
  Queue?: string;
  /** 评测容器计费项（规格） */
  BillingItem?: string;
  /** 规格数量 */
  Spec?: number;
}

/** 模型评测汇总信息（排行榜数据项） */
declare interface BenchmarkSummaryInfo {
  /** 模型名称 */
  ModelName?: string | null;
  /** 模型提供方 */
  Provider?: string | null;
  /** 模型类型 */
  ModelType?: string | null;
  /** 参数量 */
  ParameterSize?: string | null;
  /** 评测所用的服务名称 */
  ServiceName?: string | null;
  /** 评测任务名称 */
  TaskName?: string | null;
  /** 该模型的评测任务总数 */
  BenchmarkCount?: number | null;
  /** 输入 Token 数 */
  InputTokens?: number | null;
  /** 输出 Token 数 */
  OutputTokens?: number | null;
  /** 每秒请求数 (QPS) */
  RequestsPerSecond?: number | null;
  /** 最大并发数 */
  MaxConcurrency?: number | null;
  /** TTFT 平均值(ms) */
  TimeToFirstTokenAvg?: number | null;
  /** TTFT 中间值(ms) */
  TimeToFirstTokenMedian?: number | null;
  /** TTFT P99 值(ms) */
  TimeToFirstTokenP99?: number | null;
  /** TPOT 平均值(ms) */
  TimePerOutputTokenAvg?: number | null;
  /** TPOT 中间值(ms) */
  TimePerOutputTokenMedian?: number | null;
  /** TPOT P99 值(ms) */
  TimePerOutputTokenP99?: number | null;
  /** ITL 平均值(ms) */
  InterTokenLatencyAvg?: number | null;
  /** ITL 中间值(ms) */
  InterTokenLatencyMedian?: number | null;
  /** ITL P99 值(ms) */
  InterTokenLatencyP99?: number | null;
  /** E2E 平均值(ms) */
  EndToEndAvg?: number | null;
  /** E2E 中间值(ms) */
  EndToEndMedian?: number | null;
  /** E2E P99 值(ms) */
  EndToEndP99?: number | null;
  /** 评测完成时间（毫秒时间戳） */
  CreateTime?: number | null;
}

/** 性能评测任务信息 */
declare interface BenchmarkTaskInfo {
  /** benchmark任务id */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 关联的推理服务ID */
  ServiceId?: string | null;
  /** 关联的推理服务名称 */
  ServiceName?: string | null;
  /** 任务状态（Running/Completed/Failed/Pending/Stopped） */
  Status?: string | null;
  /** 输入 Token 数 */
  InputTokens?: number | null;
  /** 输出 Token 数 */
  OutputTokens?: number | null;
  /** 每秒请求数 (QPS) */
  RequestsPerSecond?: number | null;
  /** 最大并发数 */
  MaxConcurrency?: number | null;
  /** Prompts 总数 */
  TotalPrompts?: number | null;
  /** 是否经 Ingress 网关（true=网关, false=集群内直连 SVC） */
  UseGateway?: boolean | null;
  /** 直连模式下使用的部署名称（仅 UseGateway=false 时有值） */
  DeploymentName?: string | null;
  /** API Key ID（走网关时使用的 API Key 标识） */
  ApiKeyId?: string;
  /** API Key 名称 */
  ApiKeyName?: string;
  /** TTFT 平均值(ms) */
  TimeToFirstTokenAvg?: number | null;
  /** TTFT 中间值(ms) */
  TimeToFirstTokenMedian?: number | null;
  /** TTFT P99 值(ms) */
  TimeToFirstTokenP99?: number | null;
  /** TPOT 平均值(ms) */
  TimePerOutputTokenAvg?: number | null;
  /** TPOT 中间值(ms) */
  TimePerOutputTokenMedian?: number | null;
  /** TPOT P99 值(ms) */
  TimePerOutputTokenP99?: number | null;
  /** ITL 平均值(ms) */
  InterTokenLatencyAvg?: number | null;
  /** ITL 中间值(ms) */
  InterTokenLatencyMedian?: number | null;
  /** ITL P99 值(ms) */
  InterTokenLatencyP99?: number | null;
  /** E2E 平均值(ms) */
  EndToEndAvg?: number | null;
  /** E2E 中间值(ms) */
  EndToEndMedian?: number | null;
  /** E2E P99 值(ms) */
  EndToEndP99?: number | null;
  /** Token 吞吐量 (output tokens/s) */
  TokenThroughput?: number | null;
  /** 请求吞吐量 (requests/s) */
  RequestThroughput?: number | null;
  /** 错误信息（失败时） */
  ErrorMessage?: string | null;
  /** appid */
  AppId?: number | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 主账号uin */
  Uin?: string;
  /** 子账号uin */
  SubAccountUin?: string;
}

/** tcc BucketPartitioning定义 */
declare interface BucketPartitioning {
  /** 分桶字段 */
  FieldNames?: string[];
  /** 分桶数 */
  NumBuckets?: number;
}

/** CFS详情 */
declare interface CFSFileSystemInfo {
  /** 文件系统ID */
  FileSystemId?: string;
}

/** CFS Turbo 文件系统信息（仅包含可用状态的文件系统） */
declare interface CFSTurboFileSystemInfo {
  /** CFS Turbo ID */
  FileSystemId?: string;
}

/** chdfs产品vpc信息 */
declare interface CHDFSProductVpcInfo {
  /** vpc id */
  VpcId?: string;
  /** vpc名称 */
  VpcName?: string;
  /** vpc子网信息列表 */
  VpcCidrBlock?: VpcCidrBlock[];
  /** 规则Id */
  RuleId?: number;
  /** 权限组Id */
  AccessGroupId?: string;
}

/** COS详情 */
declare interface COSBucketInfo {
  /** COS桶名称 */
  Name?: string;
}

/** CSV类型数据格式 */
declare interface CSV {
  /** 压缩格式，["Snappy", "Gzip", "None"选一]。 */
  CodeCompress?: string;
  /** CSV序列化及反序列化数据结构。 */
  CSVSerde?: CSVSerde;
  /** 标题行，默认为0。 */
  HeadLines?: number | null;
  /** 格式，默认值为CSV */
  Format?: string | null;
}

/** CSV序列化及反序列化数据结构 */
declare interface CSVSerde {
  /** CSV序列化转义符，默认为"\\"，最长8个字符，如 Escape: "/\" */
  Escape?: string;
  /** CSV序列化字段域符，默认为"'"，最长8个字符, 如 Quote: "\"" */
  Quote?: string;
  /** CSV序列化分隔符，默认为"\t"，最长8个字符, 如 Separator: "\t" */
  Separator?: string;
}

/** 数据目录配置 */
declare interface CatalogConfig {
  /** 数据目录唯一 ID */
  Id?: string;
  /** 数据目录名字 */
  Name?: string;
  /** 数据目录类型枚举值：LAKEHOUSE： LAKEHOUSE类型 */
  Type?: string;
  /** 数据目录描述信息 */
  Comment?: string;
  /** 状态枚举值：2： 连接成功 */
  Status?: number;
  /** 数据目录属性 */
  Properties?: KVPair[];
  /** 连接信息 */
  Connection?: ConnectionConfig;
  /** 操作人 uin */
  Operator?: string;
  /** 连接日志 */
  Message?: string;
  /** 审计信息 */
  Audit?: Audit;
  /** 创建时间（已废弃）参数格式：2024-01-01 12:00:00 */
  CreateTime?: string;
  /** 更新时间（已废弃）参数格式：2024-01-01 12:00:00 */
  UpdateTime?: string;
}

/** tcc TableInfo定义 */
declare interface CatalogTaleInfo {
  /** 表名称 */
  Name?: string;
  /** 描述 */
  Comment?: string;
  /** 字段信息 */
  Columns?: ColumnInfo[];
  /** 属性值 */
  Properties?: KVPair[];
  /** 分区 */
  Partitioning?: Partitioning[];
  /** 索引 */
  Indexes?: IndexInfo[];
  /** 编辑者/审计信息 */
  Audit?: Audit;
  /** 数据目录名称 */
  CatalogName?: string;
  /** 数据库名称 */
  SchemaName?: string;
  /** 表格式 */
  TableFormat?: string;
  /** 表格式类型枚举值：v2： TcIceberg v2版本 */
  FormatType?: string;
  /** 表类型枚举值：Managed： 内部表 */
  TableType?: string;
  /** 场景类型枚举值：REALTIME： 实时类型 */
  TableMode?: string;
}

/** 用于返回训练作业的checkpoint的配置信息 */
declare interface CheckpointConfig {
  /** Checkpoint 产出存储的 Catalog 配置 JSON（结构同顶层 Catalog） */
  Catalog?: string;
  /** 保存策略：steps / epoch / none，默认 steps；GRPO 仅支持 steps / none */
  SaveStrategy?: string;
  /** 保存频率（每 N 步或每 N epoch），默认 500 */
  SaveFreq?: number;
  /** 最大保留数量，0 表示不限制，默认 3 */
  MaxKeep?: number;
  /** 容器内输出目录回退值（可选；正常场景由 Checkpoint 挂载路径决定，仅在挂载路径为空时生效，默认 /workspace/output/{mode}） */
  OutputDir?: string;
}

/** Checkpoint 训练指标（仅 checkpoint 目录且 snapshot 存在时有值） */
declare interface CheckpointMetrics {
  /** 当前 checkpoint 对应的 epoch */
  Epoch?: number;
  /** 全局训练步数 */
  Step?: number;
  /** 训练 loss（归一化后） */
  Loss?: number;
  /** 评估 loss（归一化后） */
  EvalLoss?: number;
  /** 学习率 */
  LearningRate?: number;
  /** snapshot 中的原始 metrics 键值对列表（前端可展开查看） */
  RawMetrics?: MetricItem[];
}

/** Checkpoint 挂载摘要 */
declare interface CheckpointMountInfo {
  /** 存储类型：COS / CFS / CFS_TURBO / GOOSEFS */
  StorageType?: string;
  /** 容器内挂载路径 */
  MountPath?: string;
  /** COS key 前缀 或 CFS/GooseFS 子路径 */
  VolumeSubPath?: string;
  /** 实际访问的 COS bucket */
  Bucket?: string;
  /** COS region */
  Region?: string;
  /** 是否平台托管桶（影响凭证选择） */
  PlatformManaged?: boolean;
  /** 快照在平台 COS 桶中的 key（仅 CFS/GooseFS 有值） */
  SnapshotKey?: string;
}

/** 腾讯云资源标签键值对 */
declare interface CloudTag {
  /** 标签键 */
  TagKey?: string;
  /** 标签值 */
  TagValue?: string;
  /** 标签类型：Custom（自定义）/ System（系统）/ All（全部），仅查询接口返回 */
  Category?: string | null;
}

/** 日志条目。 */
declare interface ClsLogEntry {
  /** Unix 毫秒时间戳。 */
  Time?: number;
  /** 日志 JSON 字符串。 */
  LogJson?: string;
}

/** CLS 日志主题条目 */
declare interface ClsTopicItem {
  /** 日志主题 ID */
  TopicId?: string;
  /** 日志主题名称 */
  TopicName?: string;
}

/** 集群组响应 */
declare interface ClusterGroup {
  /** 集群组 ID（系统生成） */
  Id?: string | null;
  /** 集群组名称 */
  Name?: string | null;
  /** 集群组描述 */
  Description?: string | null;
  /** 配置 */
  Config?: string | null;
  /** 应用 ID（多租户） */
  AppId?: number | null;
  /** 创建者主账号 UIN */
  Uin?: string | null;
  /** 创建者子账号 UIN */
  SubAccountUin?: string | null;
  /** 创建时间 */
  CreateTime?: number | null;
  /** 更新时间 */
  UpdateTime?: number | null;
  /** 是否已软删除 */
  Deleted?: boolean | null;
  /** 删除时间（软删时写入，活跃记录为 null） */
  DeleteTime?: number | null;
}

/** 集群pod详情 */
declare interface ClusterPod {
  /** Pod名称 */
  PodName?: string;
  /** Pod IP */
  PodIp?: string;
  /** Pod状态 */
  Status?: string;
  /** Pod阶段 */
  Phase?: string;
  /** 所属节点 */
  NodeName?: string;
  /** 节点IP */
  NodeIp?: string;
  /** 命名空间 */
  Namespace?: string;
  /** CPU请求 */
  CpuRequest?: string;
  /** CPU限制 */
  CpuLimit?: string;
  /** 内存请求 */
  MemoryRequest?: string;
  /** 内存限制 */
  MemoryLimit?: string;
  /** GPU数量 */
  GpuCount?: string;
  /** 容器镜像 */
  Image?: string;
  /** Pod角色(head/worker) */
  Role?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 启动时间（毫秒时间戳） */
  StartTime?: number;
}

/** 数据表列信息。 */
declare interface Column {
  /** 列名称，不区分大小写，最大支持25个字符。 */
  Name: string;
  /** string|tinyint|smallint|int|bigint|boolean|float|double|decimal|timestamp|date|binary|array|map|struct|uniontype */
  Type: string;
  /** 对该类的注释。 */
  Comment?: string | null;
  /** 表示整个 numeric 的长度 */
  Precision?: number;
  /** 表示小数部分的长度 */
  Scale?: number;
  /** 是否为null */
  Nullable?: string;
  /** 字段位置，小的在前 */
  Position?: number;
  /** 字段创建时间参数格式：YYYY-MM-DD hh:mm:ss */
  CreateTime?: string;
  /** 字段修改时间参数格式：YYYY-MM-DD hh:mm:ss */
  ModifiedTime?: string;
  /** 是否为分区字段 */
  IsPartition?: boolean;
  /** 数据脱敏策略信息 */
  DataMaskStrategyInfo?: DataMaskStrategyInfo | null;
  /** 数据字段说明 */
  TypeText?: string;
}

/** tcc table列定义 */
declare interface ColumnInfo {
  /** 字段名 */
  Name?: string;
  /** 字段类型枚举值：integer： 数值类型 */
  Type?: string;
  /** 字段描述 */
  Comment?: string;
  /** 字段设置（已废弃） */
  FieldSetting?: string;
  /** 是否为主键（已废弃）枚举值：true： 是主键 */
  IsPrimaryKey?: boolean;
  /** 字段类型 sqlType 格式 */
  TypeText?: string;
}

/** 任务公共指标 */
declare interface CommonMetrics {
  /** 创建任务时长，单位：ms */
  CreateTaskTime?: number | null;
  /** 预处理总时长，单位：ms */
  ProcessTime?: number | null;
  /** 排队时长，单位：ms */
  QueueTime?: number | null;
  /** 执行时长，单位：ms */
  ExecutionTime?: number | null;
  /** 是否命中结果缓存 */
  IsResultCacheHit?: boolean | null;
  /** 匹配物化视图数据量 */
  MatchedMVBytes?: number | null;
  /** 匹配物化视图列表 */
  MatchedMVs?: string | null;
  /** 结果数据量，单位：byte */
  AffectedBytes?: string | null;
  /** 结果行数 */
  AffectedRows?: number | null;
  /** 扫描数据量，单位：byte */
  ProcessedBytes?: number | null;
  /** 扫描行数 */
  ProcessedRows?: number | null;
}

/** tcc链接信息 */
declare interface ConnectionConfig {
  /** mysql数据源连接信息 */
  MysqlConnection?: MysqlConnection;
  /** hive数据源连接信息 */
  EmrHiveConnection?: HiveConnection;
  /** doris数据源连接信息 */
  TCHouseDConnection?: DorisConnection;
  /** 数据卷连接信息 */
  VolumeConnection?: VolumeConnection;
  /** lakehouse连接信息 */
  LakeHouseConnection?: LakeHouseConnection;
  /** PostgreSQL数据源连接信息 */
  PostgreSQLConnection?: PostgreSQLConnection;
  /** dlc数据源连接信息 */
  DlcConnection?: DlcConnection;
}

/** 任务 core 用量信息 */
declare interface CoreInfo {
  /** 时间戳(毫秒)数组 */
  Timestamp?: number[];
  /** core 用量 */
  CoreUsage?: number[];
}

/** cos权限描述 */
declare interface CosPermission {
  /** cos路径 */
  CosPath?: string | null;
  /** 权限【"read","write"】 */
  Permissions?: string[] | null;
}

/** CPU resource summary item aggregated from all running deployments. */
declare interface CpuSummaryItem {
  /** CPU 总核数（headCpu + cpu × replicas 的总和） */
  TotalCpuCores?: number;
  /** 内存总量（headMem + mem × replicas 的总和，单位 GB） */
  TotalMemoryGB?: number;
  /** 运行中的副本总数 */
  Replicas?: number;
}

/** 定时启停策略信息 */
declare interface CrontabResumeSuspendStrategy {
  /** 定时拉起时间：如：周一&周三8点 */
  ResumeTime?: string;
  /** 定时挂起时间：如：周一&周三20点 */
  SuspendTime?: string;
  /** 挂起配置：0（默认）：等待任务结束后挂起、1：强制挂起 */
  SuspendStrategy?: number;
}

/** 自定义参数 */
declare interface CustomConfig {
  /** 自定义参数名 */
  ConfigKey?: string;
  /** 自定义参数值 */
  ConfigValue?: string;
}

/** DLC 数据目录访问权限 */
declare interface DLCCatalogAccess {
  /** VPCID */
  VpcId: string;
  /** 产品类型 */
  Product: string;
  /** 描述信息 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
}

/** 迁移列对象 */
declare interface DMSColumn {
  /** 名称 */
  Name?: string | null;
  /** 描述 */
  Description?: string | null;
  /** 类型 */
  Type?: string | null;
  /** 排序 */
  Position?: number | null;
  /** 附加参数 */
  Params?: KVPair[] | null;
  /** 业务参数 */
  BizParams?: KVPair[] | null;
  /** 是否分区 */
  IsPartition?: boolean | null;
}

/** 列排序对象 */
declare interface DMSColumnOrder {
  /** 列名 */
  Col?: string | null;
  /** 排序 */
  Order?: number | null;
}

/** 迁移元数据分区对象 */
declare interface DMSPartition {
  /** 数据库名称 */
  DatabaseName?: string;
  /** 数据目录名称 */
  SchemaName?: string;
  /** 表名称 */
  TableName?: string;
  /** 数据版本 */
  DataVersion?: number;
  /** 分区名称 */
  Name?: string;
  /** 值列表 */
  Values?: string[];
  /** 存储大小 */
  StorageSize?: number;
  /** 记录数量 */
  RecordCount?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifiedTime?: string;
  /** 最后访问时间 */
  LastAccessTime?: string;
  /** 附件属性 */
  Params?: KVPair[];
  /** 存储对象 */
  Sds?: DMSSds;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

/** 元数据存储描述属性 */
declare interface DMSSds {
  /** 存储地址 */
  Location?: string | null;
  /** 输入格式 */
  InputFormat?: string | null;
  /** 输出格式 */
  OutputFormat?: string | null;
  /** bucket数量 */
  NumBuckets?: number | null;
  /** 是是否压缩 */
  Compressed?: boolean | null;
  /** 是否有子目录 */
  StoredAsSubDirectories?: boolean | null;
  /** 序列化lib */
  SerdeLib?: string | null;
  /** 序列化名称 */
  SerdeName?: string | null;
  /** 桶名称 */
  BucketCols?: string[] | null;
  /** 序列化参数 */
  SerdeParams?: KVPair[] | null;
  /** 附加参数 */
  Params?: KVPair[] | null;
  /** 列排序(Expired) */
  SortCols?: DMSColumnOrder | null;
  /** 列 */
  Cols?: DMSColumn[] | null;
  /** 列排序字段 */
  SortColumns?: DMSColumnOrder[] | null;
}

/** DMSTable基本信息 */
declare interface DMSTable {
  /** 视图文本 */
  ViewOriginalText?: string | null;
  /** 视图文本 */
  ViewExpandedText?: string | null;
  /** hive维护版本 */
  Retention?: number | null;
  /** 存储对象 */
  Sds?: DMSSds | null;
  /** 分区列 */
  PartitionKeys?: DMSColumn[] | null;
  /** 分区 */
  Partitions?: DMSPartition[] | null;
  /** 表类型 */
  Type?: string | null;
  /** 数据库名称 */
  DbName?: string | null;
  /** Schema名称 */
  SchemaName?: string | null;
  /** 存储大小 */
  StorageSize?: number | null;
  /** 记录数量 */
  RecordCount?: number | null;
  /** 生命周期 */
  LifeTime?: number | null;
  /** 最后访问时间 */
  LastAccessTime?: string | null;
  /** 数据更新时间 */
  DataUpdateTime?: string | null;
  /** 结构更新时间 */
  StructUpdateTime?: string | null;
  /** 列 */
  Columns?: DMSColumn[] | null;
  /** 表名 */
  Name?: string | null;
}

/** DMSTable信息 */
declare interface DMSTableInfo {
  /** DMS表信息 */
  Table: DMSTable | null;
  /** 基础对象信息 */
  Asset: Asset | null;
}

/** DataEngine基本信息 */
declare interface DataEngineBasicInfo {
  /** DataEngine名称 */
  DataEngineName?: string;
  /** 数据引擎状态 -2已删除 -1失败 0初始化中 1挂起 2运行中 3准备删除 4删除中 */
  State?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 返回信息 */
  Message?: string;
  /** 引擎id */
  DataEngineId?: string;
  /** 引擎类型，有效值：PrestoSQL/SparkSQL/SparkBatch */
  DataEngineType?: string;
  /** 用户ID */
  AppId?: number;
  /** 账号ID */
  UserUin?: string;
}

/** 引擎配置信息 */
declare interface DataEngineConfigInstanceInfo {
  /** 引擎ID */
  DataEngineId?: string;
  /** 用户自定义配置项集合 */
  DataEngineConfigPairs?: DataEngineConfigPair[];
  /** 作业集群资源参数配置模板 */
  SessionResourceTemplate?: SessionResourceTemplate;
}

/** 引擎配置 */
declare interface DataEngineConfigPair {
  /** 配置项 */
  ConfigItem: string;
  /** 配置值 */
  ConfigValue: string;
}

/** 集群Session配置信息. */
declare interface DataEngineImageSessionParameter {
  /** 配置id */
  ParameterId: string;
  /** 小版本镜像ID */
  ChildImageVersionId: string;
  /** 集群类型：SparkSQL/PrestoSQL/SparkBatch */
  EngineType: string;
  /** 参数key */
  KeyName: string;
  /** Key描述信息 */
  KeyDescription: string | null;
  /** value类型 */
  ValueType: string;
  /** value长度限制 */
  ValueLengthLimit: string | null;
  /** value正则限制 */
  ValueRegexpLimit: string | null;
  /** value默认值 */
  ValueDefault: string | null;
  /** 是否为公共版本：1：公共；2：私有 */
  IsPublic: number;
  /** 配置类型：1：session配置（默认）；2：common配置；3：cluster配置 */
  ParameterType: number;
  /** 提交方式：User(用户)、BackGround（后台） */
  SubmitMethod: string;
  /** 操作者 */
  Operator: string | null;
  /** 插入时间 */
  InsertTime: string;
  /** 更新时间 */
  UpdateTime: string;
}

/** 集群大版本镜像信息。 */
declare interface DataEngineImageVersion {
  /** 镜像大版本ID */
  ImageVersionId?: string;
  /** 镜像大版本名称 */
  ImageVersion?: string;
  /** 镜像大版本描述 */
  Description?: string;
  /** 是否为公共版本：1：公共；2：私有 */
  IsPublic?: number;
  /** 集群类型：SparkSQL/PrestoSQL/SparkBatch */
  EngineType?: string;
  /** 版本状态：1：初始化；2：上线；3：下线 */
  IsSharedEngine?: number;
  /** 版本状态：1：初始化；2：上线；3：下线 */
  State?: number;
  /** 插入时间 */
  InsertTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** DataEngine详细信息 */
declare interface DataEngineInfo {
  /** DataEngine名称 */
  DataEngineName: string;
  /** 引擎类型 spark/presto */
  EngineType: string;
  /** 集群资源类型 spark_private/presto_private/presto_cu/spark_cu */
  ClusterType: string;
  /** 引用ID */
  QuotaId?: string;
  /** 数据引擎状态 -2已删除 -1失败 0初始化中 1挂起 2运行中 3准备删除 4删除中 */
  State?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 集群规格 */
  Size?: number | null;
  /** 计费模式 0共享模式 1按量计费 2包年包月 */
  Mode?: number;
  /** 最小集群数 */
  MinClusters?: number | null;
  /** 最大集群数 */
  MaxClusters?: number | null;
  /** 是否自动恢复 */
  AutoResume?: boolean | null;
  /** 自动恢复时间 */
  SpendAfter?: number | null;
  /** 集群网段 */
  CidrBlock?: string | null;
  /** 是否为默认引擎 */
  DefaultDataEngine?: boolean | null;
  /** 返回信息 */
  Message?: string | null;
  /** 引擎id */
  DataEngineId?: string;
  /** 操作者 */
  SubAccountUin?: string;
  /** 到期时间 */
  ExpireTime?: string;
  /** 隔离时间 */
  IsolatedTime?: string;
  /** 冲正时间 */
  ReversalTime?: string;
  /** 用户名称 */
  UserAlias?: string | null;
  /** 标签对集合 */
  TagList?: TagInfo[] | null;
  /** 引擎拥有的权限 */
  Permissions?: string[] | null;
  /** 是否自定挂起集群：false（默认）：不自动挂起、true：自动挂起 */
  AutoSuspend?: boolean | null;
  /** 定时启停集群策略：0（默认）：关闭定时策略、1：开启定时策略（注：定时启停策略与自动挂起策略互斥） */
  CrontabResumeSuspend?: number | null;
  /** 定时启停策略，复杂类型：包含启停时间、挂起集群策略 */
  CrontabResumeSuspendStrategy?: CrontabResumeSuspendStrategy | null;
  /** 引擎执行任务类型，有效值：SQL/BATCH */
  EngineExecType?: string | null;
  /** 自动续费标志，0，初始状态，默认不自动续费，若用户有预付费不停服特权，自动续费。1：自动续费。2：明确不自动续费 */
  RenewFlag?: number | null;
  /** 集群自动挂起时间 */
  AutoSuspendTime?: number | null;
  /** 网络连接配置 */
  NetworkConnectionSet?: NetworkConnection[] | null;
  /** ui的跳转地址 */
  UiURL?: string | null;
  /** 引擎的资源类型 */
  ResourceType?: string | null;
  /** 集群镜像版本ID */
  ImageVersionId?: string | null;
  /** 集群镜像小版本ID */
  ChildImageVersionId?: string | null;
  /** 集群镜像版本名字 */
  ImageVersionName?: string | null;
  /** 是否开启备集群 */
  StartStandbyCluster?: boolean | null;
  /** spark jar 包年包月集群是否开启弹性 */
  ElasticSwitch?: boolean | null;
  /** spark jar 包年包月集群弹性上限 */
  ElasticLimit?: number | null;
  /** 是否为默认引擎 */
  DefaultHouse?: boolean | null;
  /** 单个集群任务最大并发数 */
  MaxConcurrency?: number | null;
  /** 任务排队上限时间 */
  TolerableQueueTime?: number | null;
  /** 用户appid */
  UserAppId?: number | null;
  /** 用户uin */
  UserUin?: string | null;
  /** SessionResourceTemplate */
  SessionResourceTemplate?: SessionResourceTemplate | null;
  /** 自动授权开关 */
  AutoAuthorization?: boolean | null;
  /** 引擎版本，支持Native/SuperSQL */
  EngineGeneration?: string | null;
  /** 引擎详细类型，支持：SparkSQL/SparkBatch/PrestoSQL/Kyuubi */
  EngineTypeDetail?: string | null;
  /** 引擎网络ID */
  EngineNetworkId?: string | null;
  /** 标准引擎关联的资源组个数 */
  EngineResourceGroupCount?: number | null;
  /** 引擎当前使用量（Cu） */
  EngineResourceUsedCU?: number | null;
  /** 引擎的访问信息 */
  AccessInfos?: AccessInfo[] | null;
  /** 引擎所在网络名称 */
  EngineNetworkName?: string | null;
  /** 是否使用预留池 */
  IsPoolMode?: string | null;
  /** 是否支持AI，false: 不支持；true：支持 */
  IsSupportAI?: boolean | null;
  /** 网关id */
  GatewayId?: string | null;
  /** 网关状态 */
  GatewayState?: number | null;
  /** 是否能执行AI任务 */
  IsAIGateway?: boolean | null;
  /** 1:AI引擎，0:非AI引擎 */
  IsAIEngine?: number | null;
  /** 引擎资源弹性伸缩策略 */
  ScheduleElasticityConf?: ScheduleElasticityConf;
  /** GPU 信息 */
  GPUInfo?: GPUInfo;
  /** GPU 使用量 */
  EngineResourceUsedGPU?: number;
  /** GPU 总规格 */
  GPUTotalSize?: number;
  /** GPU 机型 */
  InstanceModel?: string;
  /** 节点数量 */
  NodeNum?: number;
  /** 引擎规格，包含负载弹性或分时弹性 */
  SizeWithElastic?: number;
  /** 最大弹性值，包含负载弹性或分时弹性 */
  MaxElasticSize?: number;
  /** 当前查询身份及地域的租户类型枚举值：0： Hybris1： TCC单租2： TCC多租 */
  EngineTenantType?: number;
  /** 是否支持多租 */
  SupportTccMultiTenant?: boolean;
}

/** 引擎规格详情 */
declare interface DataEngineScaleInfo {
  /** 引擎ID */
  DataEngineId?: string;
  /** 引擎名称 */
  DataEngineName?: string;
  /** 引擎规格详情 */
  ScaleDetail?: DataEngineScaleInfoDetail[];
}

/** 引擎规格详情 */
declare interface DataEngineScaleInfoDetail {
  /** 统计开始时间，格式为：yyyy-MM-dd HH:mm:ss */
  StartTime?: string;
  /** 统计结束时间，格式为：yyyy-MM-dd HH:mm:ss */
  EndTime?: string;
  /** 当前统计时间段，引擎规格 */
  CU?: number;
}

/** 数据表数据格式。 */
declare interface DataFormat {
  /** 文本格式，TextFile。 */
  TextFile?: TextFile | null;
  /** 文本格式，CSV。 */
  CSV?: CSV | null;
  /** 文本格式，Json。 */
  Json?: Other | null;
  /** Parquet格式 */
  Parquet?: Other | null;
  /** ORC格式 */
  ORC?: Other | null;
  /** AVRO格式 */
  AVRO?: Other | null;
}

/** 数据治理规则 */
declare interface DataGovernPolicy {
  /** 治理规则类型，Customize: 自定义；Intelligence: 智能治理 */
  RuleType?: string;
  /** 治理引擎 */
  GovernEngine?: string;
}

/** 数据脱敏策略信息 */
declare interface DataMaskStrategy {
  /** 策略ID */
  StrategyId?: string | null;
  /** 用户AppId */
  UserAppId?: string | null;
  /** 用户Uin */
  Uin?: string | null;
  /** 操作用户子账号uin */
  SubAccountUin?: string | null;
  /** 策略名称 */
  StrategyName?: string | null;
  /** MASK_SHOW_FIRST_4; MASK_SHOW_LAST_4;MASK_HASH; MASK_DATE_SHOW_YEAR; MASK_NULL; MASK_DEFAULT 等 */
  StrategyType?: string | null;
  /** 策略描述 */
  StrategyDesc?: string | null;
  /** 用户组策略列表 */
  Groups?: GroupInfo[] | null;
  /** 用户子账号uin列表，按;拼接 */
  Users?: string | null;
  /** 1: 生效中； 0：已删除 */
  State?: number | null;
  /** 策略创建时间，毫秒时间戳 */
  CreateTime?: number | null;
  /** 策略更新时间，毫秒时间戳 */
  UpdateTime?: number | null;
}

/** 数据脱敏策略信息 */
declare interface DataMaskStrategyInfo {
  /** 策略名称 */
  StrategyName?: string;
  /** MASK_SHOW_FIRST_4; MASK_SHOW_LAST_4;MASK_HASH; MASK_DATE_SHOW_YEAR; MASK_NULL; MASK_DEFAULT 等 */
  StrategyType?: string;
  /** 策略描述 */
  StrategyDesc?: string;
  /** 用户组策略列表 */
  Groups?: GroupInfo[] | null;
  /** 用户子账号uin列表，按;拼接 */
  Users?: string;
  /** 策略Id */
  StrategyId?: string;
}

/** 数据脱敏策略权限对象 */
declare interface DataMaskStrategyPolicy {
  /** 数据脱敏权限对象 */
  PolicyInfo?: Policy | null;
  /** 数据脱敏策略ID */
  DataMaskStrategyId?: string | null;
  /** 绑定字段类型 */
  ColumnType?: string | null;
}

/** 数据源详细信息 */
declare interface DataSourceInfo {
  /** 数据源实例的唯一ID */
  InstanceId?: string | null;
  /** 数据源的名称 */
  InstanceName?: string | null;
  /** 数据源的JDBC访问链接 */
  JdbcUrl?: string | null;
  /** 用于访问数据源的用户名 */
  User?: string | null;
  /** 数据源访问密码，需要base64编码 */
  Password?: string | null;
  /** 数据源的VPC和子网信息 */
  Location?: DatasourceConnectionLocation | null;
  /** 默认数据库名 */
  DbName?: string | null;
}

/** 数据库对象 */
declare interface DatabaseInfo {
  /** 数据库名称，长度0~128，支持数字、字母下划线，不允许数字大头，统一转换为小写。 */
  DatabaseName: string;
  /** 数据库描述信息，长度 0~500。 */
  Comment?: string | null;
  /** 数据库属性列表。 */
  Properties?: Property[] | null;
  /** 数据库cos路径 */
  Location?: string;
}

/** 数据库对象 */
declare interface DatabaseResponseInfo {
  /** 数据库名称。 */
  DatabaseName?: string;
  /** 数据库描述信息，长度 0~256。 */
  Comment?: string;
  /** 允许针对数据库的属性元数据信息进行指定。 */
  Properties?: Property[] | null;
  /** 数据库创建时间戳，单位：s。 */
  CreateTime?: string | null;
  /** 数据库更新时间戳，单位：s。 */
  ModifiedTime?: string | null;
  /** cos存储路径 */
  Location?: string;
  /** 建库用户昵称 */
  UserAlias?: string;
  /** 建库用户ID */
  UserSubUin?: string;
  /** 数据治理配置项 */
  GovernPolicy?: DataGovernPolicy | null;
  /** 数据库ID（无效字段） */
  DatabaseId?: string;
  /** 所属catalog名称 */
  CatalogName?: string | null;
  /** 所属catalog 类型 */
  CatalogType?: string | null;
  /** 是否InformationSchema */
  IsInformationSchema?: boolean | null;
}

/** 数据文件名（可选），JSONL/parquet 文件名，位于挂载目录下；后训练场景等价于旧 Dataset 字段。数据集 COS 路径指向具体文件时后端自动提取文件名，无需填写 */
declare interface DatasetMount {
  /** 数据集ID */
  DatasetId?: string;
  /** 数据集名称 */
  DatasetName?: string;
  /** 挂载信息 */
  Catalog?: string;
  /** 验证集信息 */
  Eval?: EvalDatasetConfig;
  /** 数据集为单个文件时，若需挂载单个文件，需提供文件名 */
  FileName?: string;
}

/** 数据源属性 */
declare interface DatasourceConnectionConfig {
  /** Mysql数据源连接的属性 */
  Mysql?: MysqlInfo | null;
  /** Hive数据源连接的属性 */
  Hive?: HiveInfo | null;
  /** Kafka数据源连接的属性 */
  Kafka?: KafkaInfo | null;
  /** 其他数据源连接的属性 */
  OtherDatasourceConnection?: OtherDatasourceConnection | null;
  /** PostgreSQL数据源连接的属性 */
  PostgreSql?: DataSourceInfo | null;
  /** SQLServer数据源连接的属性 */
  SqlServer?: DataSourceInfo | null;
  /** ClickHouse数据源连接的属性 */
  ClickHouse?: DataSourceInfo | null;
  /** Elasticsearch数据源连接的属性 */
  Elasticsearch?: ElasticsearchInfo | null;
  /** TDSQL-PostgreSQL数据源连接的属性 */
  TDSQLPostgreSql?: DataSourceInfo | null;
  /** Doris数据源连接的属性 */
  TCHouseD?: TCHouseD | null;
  /** TccHive数据目录连接信息 */
  TccHive?: TccHive;
  /** MongoDB 数据源 */
  MongoDB?: DataSourceInfo;
  /** TCHouseP数据源 */
  TCHouseP?: TCHousePInfo;
}

/** 数据源信息 */
declare interface DatasourceConnectionInfo {
  /** 数据源数字Id */
  Id: number;
  /** 数据源字符串Id */
  DatasourceConnectionId: string;
  /** 数据源名称 */
  DatasourceConnectionName: string;
  /** 数据源描述 */
  DatasourceConnectionDesc: string;
  /** 数据源类型，支持DataLakeCatalog、IcebergCatalog、Result、Mysql、HiveCos、HiveHdfs */
  DatasourceConnectionType: string;
  /** 数据源属性 */
  DatasourceConnectionConfig: DatasourceConnectionConfig | null;
  /** 数据源状态：0（初始化）、1（成功）、-1（已删除）、-2（失败）、-3（删除中） */
  State: number;
  /** 地域 */
  Region: string;
  /** 用户AppId */
  AppId: string;
  /** 数据源创建时间 */
  CreateTime: string;
  /** 数据源最近一次更新时间 */
  UpdateTime: string;
  /** 数据源同步失败原因 */
  Message: string;
  /** 数据源绑定的计算引擎信息 */
  DataEngines?: DataEngineInfo[] | null;
  /** 创建人 */
  UserAlias?: string;
  /** 网络配置列表 */
  NetworkConnectionSet?: NetworkConnection[] | null;
  /** 连通性状态：0（未测试，默认）、1（正常）、2（失败） */
  ConnectivityState?: number;
  /** 连通性测试提示信息 */
  ConnectivityTips?: string;
  /** 自定义参数 */
  CustomConfig?: CustomConfig[];
  /** 是否允许回退 */
  AllowRollback?: boolean;
  /** 当前 Catalog 场景的租户类型枚举值：0： Hybris1： TCC单租2： TCC多租 */
  CatalogTenantType?: number;
  /** 是否支持多租 */
  SupportTccMultiTenant?: boolean;
}

/** 数据源连接的网络信息 */
declare interface DatasourceConnectionLocation {
  /** 数据连接所在Vpc实例Id，如“vpc-azd4dt1c”。 */
  VpcId: string;
  /** Vpc的IPv4 CIDR */
  VpcCidrBlock: string;
  /** 数据连接所在子网的实例Id，如“subnet-bthucmmy” */
  SubnetId: string;
  /** Subnet的IPv4 CIDR */
  SubnetCidrBlock: string;
}

/** 任务依赖包信息 */
declare interface DependencyPackage {
  /** 依赖包类型 */
  PackageSource?: string | null;
  /** 依赖包信息 */
  MavenPackage?: string | null;
  /** 依赖包仓库 */
  MavenRepository?: string | null;
  /** maven包exclusion信息 */
  MavenExclusion?: string | null;
  /** pypi包信息 */
  PypiPackage?: string | null;
  /** pypi索引地址 */
  PypiIndexUrl?: string | null;
  /** 文件包的类型 */
  PackageType?: string | null;
  /** 文件包的路径 */
  PackagePath?: string | null;
}

/** 部署信息 */
declare interface DeploymentInfo {
  /** 部署 ID */
  DeploymentId?: string | null;
  /** 部署名称 */
  Name?: string | null;
  /** 关联的服务ID */
  ServiceId?: string | null;
  /** 部署使用的模型版本号 */
  ModelVersion?: string | null;
  /** 部署状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 推理引擎（vLLM/SGLang 等） */
  Engine?: string | null;
  /** 期望副本数 */
  Replicas?: number | null;
  /** 可用副本数 */
  AvailableReplicas?: number | null;
  /** 资源配置（JSON 字符串） */
  ResourceConfig?: string | null;
  /** ray head 是否开启高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 高级参数（JSON 字符串） */
  AdvancedParams?: string | null;
  /** 是否开启自动伸缩 */
  AutoscalingEnabled?: boolean | null;
  /** 模型存储配置（Catalog JSON，记录模型 COS 挂载信息） */
  ModelStorageConfig?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** Neutrino Serve ID (RayService CR name) */
  NeutrinoServeId?: string | null;
  /** Ray Dashboard 访问地址（通过 Ingress 代理，仅 Running 状态的部署有值） */
  RayDashboardUrl?: string | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源队列名称 */
  Queue?: string | null;
  /** App id */
  AppId?: number;
  /** Uin */
  Uin?: string;
  /** SubAccountUin */
  SubAccountUin?: string;
  /** AdvancedOptions 高级参数（JSON 字符串，扁平 KV 结构，key 形如 spec.rayClusterConfig.headGroupSpec.serviceType） */
  AdvancedOptions?: string | null;
  /** 自定义镜像地址（为空则使用引擎默认镜像） */
  Image?: string | null;
  /** 资源分区名称（后端按 ResourcePartitionId 反查 ResourceService 填充；分区不存在或 ResourceManager 未启用时可能为 null） */
  ResourcePartitionName?: string | null;
}

/** 部署副本信息 */
declare interface DeploymentReplicaInfo {
  /** 关联的部署ID */
  DeploymentId?: number | null;
  /** 副本名称 */
  Name?: string | null;
  /** 副本状态（Running/Pending/Failed/Terminated） */
  Status?: string | null;
  /** 重启次数 */
  RestartCount?: number | null;
  /** 节点类型（head/worker） */
  NodeType?: string | null;
  /** 启动时间（毫秒时间戳） */
  StartTime?: number | null;
  /** Pod IP */
  PodIp?: string | null;
  /** 节点名称 */
  NodeName?: string | null;
  /** 节点 IP */
  NodeIp?: string | null;
  /** 命名空间 */
  Namespace?: string | null;
  /** CPU 请求 */
  CpuRequest?: string | null;
  /** CPU 限制 */
  CpuLimit?: string | null;
  /** 内存请求 */
  MemoryRequest?: string | null;
  /** 内存限制 */
  MemoryLimit?: string | null;
  /** GPU 数量 */
  GpuCount?: number | null;
  /** 容器镜像 */
  Image?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
}

/** 部署的资源规格 */
declare interface DeploymentResourceInfo {
  /** 部署业务唯一标识（deploymentUid） */
  DeploymentId?: string;
  /** 部署名称 */
  DeploymentName?: string;
  /** 部署状态 */
  Status?: string;
  /** Worker 节点 BillingItem */
  WorkerBillingItem?: string;
  /** Worker 节点规格倍数 */
  WorkerSpec?: number;
  /** Worker 节点资源类型，枚举： • GU — GPU 计费单位 • CU — CPU 计费单位 */
  WorkerResourceType?: string;
  /** Head 节点 BillingItem */
  HeadBillingItem?: string;
  /** Head 节点规格倍数 */
  HeadSpec?: number;
  /** Head 节点资源类型。当前实现恒为 CU */
  HeadResourceType?: string;
  /** GPU 型号。CPU 部署或型号未知时为空串 "" */
  GpuType?: string;
  /** 期望副本数 */
  Replicas?: number;
}

/** tcc DlcConnection定义 */
declare interface DlcConnection {
  /** 实例id */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
}

/** tcc doris连接信息 */
declare interface DorisConnection {
  /** 实例id */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** JDBC连接地址 */
  JDBCUrl?: string;
  /** 账号 */
  User?: string;
  /** 密码 */
  Password?: string;
  /** 网络信息 */
  NetWork?: NetWork;
}

/** 入站下载信息（结果集 / 日志通用）. */
declare interface DownloadInfo {
  /** 下载链接地址. */
  Url?: string;
  /** 文件格式（如 CSV / JSON）. */
  Format?: string;
  /** 文件大小（字节）. */
  Size?: number;
  /** 链接有效时长（秒）. */
  ExpireSeconds?: number;
}

/** 引擎资源弹性伸缩计划 */
declare interface ElasticPlan {
  /** 最小集群数 */
  MinElasticClusters?: number;
  /** 最大集群数 */
  MaxElasticClusters?: number;
  /** 最大排队时间 */
  TolerableQueueTime?: number;
  /** 开始时间，Once格式：yyyy-MM-dd HH:mm:ss; 非Once格式： HH:mm:ss */
  StartTime?: string;
  /** 结束时间，Once格式：yyyy-MM-dd HH:mm:ss; 非Once格式： HH:mm:ss */
  EndTime?: string;
  /** 分时弹性上限 */
  ElasticLimit?: number;
}

/** Elasticsearch数据源的详细信息 */
declare interface ElasticsearchInfo {
  /** 数据源ID */
  InstanceId?: string | null;
  /** 数据源名称 */
  InstanceName?: string | null;
  /** 用户名 */
  User?: string | null;
  /** 密码，需要base64编码 */
  Password?: string | null;
  /** 数据源的VPC和子网信息 */
  Location?: DatasourceConnectionLocation | null;
  /** 默认数据库名称 */
  DbName?: string | null;
  /** 访问Elasticsearch的ip、端口信息 */
  ServiceInfo?: IpPortPair[] | null;
}

/** EMR-TKE 集群资源用量 */
declare interface EmrResourceUsage {
  /** CPU 用量，例如 2core */
  Cpu?: string;
  /** 内存用量，例如 4GB */
  Mem?: string;
}

/** 描述一个推理引擎的能力 */
declare interface EngineCapabilities {
  /** GPU 是否可选 */
  GpuOptional?: boolean;
  /** 是否支持并行配置 */
  SupportsParallelConfig?: boolean;
  /** 是否支持远程代码 */
  SupportsRemoteCode?: boolean;
  /** GPU 显存配置键名 */
  GpuMemoryKey?: string;
  /** 并行配置键名列表 */
  ParallelKeys?: ParallelKeyMapping[];
}

/** 引擎依赖管理，对应 Spark 的 --jars / --files / --archives / --py-files 四类资源。每条 JAR 要么 COS 路径（cos:///cosn://），要么 Maven GAV（group:artifact:version）；files/archives/pyFiles 是 COS 路径列表（pyFiles 支持 .py/.zip/.egg/.whl）。 */
declare interface EngineConfigDependencies {
  /** JAR 列表：每行一个 COS 路径或 Maven GAV。 */
  Jars?: string[];
  /** files 列表：COS 路径，下载到 executor 工作目录（不解压）。 */
  Files?: string[];
  /** archives 列表：COS 路径，下载并解压到 executor 工作目录。 */
  Archives?: string[];
  /** pyFiles 列表：COS 路径（.py/.zip/.egg/.whl），等价 Spark --py-files。 */
  PyFiles?: string[];
}

/** 引擎网络信息 */
declare interface EngineNetworkInfo {
  /** 引擎网络名字 */
  EngineNetworkName?: string | null;
  /** 引擎网络状态，0--初始化，2--可用，-1--已删除 */
  EngineNetworkState?: number | null;
  /** 引擎网络cidr */
  EngineNetworkCidr?: string | null;
  /** 引擎网络ID */
  EngineNetworkId?: string | null;
  /** 创建时间 */
  CreateTime?: number | null;
  /** 更新时间 */
  UpdateTime?: number | null;
  /** 私有连接个数 */
  PrivateLinkNumber?: number | null;
  /** 计算引擎个数 */
  EngineNumber?: number | null;
  /** 网关信息 */
  GateWayInfo?: GatewayInfo[] | null;
}

/** 引擎资源组参数 配置项 */
declare interface EngineResourceGroupConfigPair {
  /** 配置项 */
  ConfigItem: string | null;
  /** 配置项的值 */
  ConfigValue: string | null;
}

/** TensorFlow、Pytorch、SK-learn镜像信息列表 */
declare interface EngineSessionImage {
  /** Spark镜像唯一id */
  SparkImageId?: string | null;
  /** Spark镜像版本名称 */
  SparkImageVersion?: string | null;
  /** 小版本镜像类型.1:TensorFlow、2:Pytorch、3:SK-learn */
  SparkImageType?: number | null;
  /** 镜像地址 */
  SparkImageTag?: string | null;
}

/** 入站作业入口（Entrypoint）. */
declare interface EntrypointInfo {
  /** SQL 语句文本，须为 Base64 编码的 UTF-8 文本。仅 SPARK_SQL 模式可传且必填（解码后 ≤1MB）；SPARK_BATCH 模式禁止传。 */
  Statement?: string;
  /** 作业文件路径（JAR/Python），须匹配配置的路径前缀白名单。以 .py 结尾判定为 Python 入口（EntryPoint 禁传），否则为 JAR 入口（EntryPoint 必填）。 */
  EntryFile?: string;
  /** 入口类名（main class 全限定名）。JAR 入口（EntryFile 非 .py 结尾）必填；Python 入口（.py 结尾）禁传；SPARK_SQL 模式禁止传。 */
  EntryPoint?: string;
  /** 主方法参数列表（JSON 数组字符串），仅 SPARK_BATCH 模式可传；SPARK_SQL 模式禁止传。 */
  MainArgs?: string;
}

/** 环境变量标签 */
declare interface Env {
  /** 名称 */
  Name?: string;
  /** 值 */
  Value?: string;
}

/** 验证数据集配置（作为 DatasetMount 属性，与训练集一对一） */
declare interface EvalDatasetConfig {
  /** 验证集模式：none / split / separate */
  EvalMode?: string;
  /** 自动拆分比例（1-20，即 1%-20%），仅 split 生效 */
  EvalSplitRatio?: number;
  /** 独立验证数据集 ID（dataset 表），仅 separate 生效；与 Catalog 二选一 */
  EvalDatasetId?: string;
  /** 验证数据集名称（dataset 表 name 字段，与 EvalDatasetId 配对） */
  EvalDatasetName?: string;
  /** 原始 Catalog 卷定义 JSON（仅 separate 生效，无数据集 ID 时使用，直接并入顶层 Catalog；与 EvalDatasetId 二选一） */
  Catalog?: string;
  /** 验证用单文件名（可选，JSONL/parquet 文件名，位于挂载目录下；仅基于单个文件验证时指定） */
  FileName?: string;
}

/** 数据实验室事件项 */
declare interface EventItem {
  /** 事件时间（Unix 时间戳，毫秒） */
  EventTime?: number;
  /** 组件名称，来源于 event.involvedObject.kind */
  Component?: string;
  /** 事件级别，来源于 event.type 的原始值（如 Normal、Warning） */
  Level?: string;
  /** 事件内容，来源于 event.message */
  Message?: string;
  /** 关联的 K8s 对象名称，来源于 event.involvedObject.name */
  InvolvedObjectName?: string;
  /** 事件来源组件，来源于 event.source.component */
  SourceComponent?: string;
  /** 事件原因，来源于 event.reason */
  Reason?: string;
}

/** 案例分类详情 */
declare interface ExampleCategories {
  /** 分类名称 */
  Categories?: string;
}

/** 案例难度详情 */
declare interface ExampleDifficulties {
  /** 案例难度 */
  Difficulty?: string;
}

/** 案例实体 */
declare interface ExampleEntity {
  /** ID */
  Id?: number;
  /** 案例ID */
  ExampleId?: string;
  /** 标题 */
  Title?: string;
  /** 描述 */
  Description?: string;
  /** README */
  Readme?: string;
  /** 案例归档URL */
  CodeArchiveUrl?: string;
  /** 图片URL */
  Image?: string;
  /** 实验室镜像地址 */
  LabImage?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 分类 */
  Category?: string;
  /** 标签 */
  Tags?: string[];
  /** 案例热度 */
  Popularity?: number;
  /** 难度 */
  Difficulty?: string;
  /** 预估时间（分钟） */
  EstimatedTime?: number;
  /** 排序 */
  SortOrder?: number;
  /** 是否启用 */
  IsEnabled?: boolean;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 是否删除 */
  Deleted?: number;
}

/** 案例标签返回值 */
declare interface ExampleTag {
  /** 案例标签名称 */
  Tag?: string;
  /** 标签数量 */
  Count?: number;
}

/** SQL语句对象 */
declare interface Execution {
  /** 自动生成SQL语句。 */
  SQL: string;
}

/** 绑定失败的条目. */
declare interface FailedItem {
  /** apiKey的Id */
  ApiKeyId?: string;
  /** 失败原因 */
  Reason?: string;
}

/** FavorInfo */
declare interface FavorInfo {
  /** 优先事项 */
  Priority?: number;
  /** Catalog名称 */
  Catalog?: string;
  /** DataBase名称 */
  DataBase?: string;
  /** Table名称 */
  Table?: string;
}

/** 文件/目录节点 */
declare interface FileNode {
  /** 文件/目录名称 */
  Name?: string | null;
  /** 节点类型：file 或 directory */
  Type?: string | null;
  /** 文件大小（字节），目录为 null */
  Size?: number | null;
  /** 子节点列表（仅目录有效） */
  Children?: FileNode[] | null;
  /** 文件最后修改时间（毫秒时间戳）单位：ms */
  LastModifyTime?: number;
}

/** 筛选条件定义 */
declare interface Filter {
  /** 筛选字段名，对应实体属性名（驼峰命名） */
  Name?: string;
  /** 筛选操作符：EQ/NE/GT/GE/LT/LE/LIKE/IN，默认EQ */
  Operator?: string;
  /** 筛选值列表，EQ/NE/GT/GE/LT/LE/LIKE取第一个值，IN使用完整列表 */
  Values?: string[];
}

/** 流程活动详情 */
declare interface FlowActivityDetail {
  /** 活动编码；国际站返回英文编码，国内站返回中文描述 */
  ActivityCode?: string;
  /** 活动状态：1-运行中，2-已完成，-2-失败 */
  Status?: number;
  /** 活动创建时间 */
  CreateTime?: string;
  /** 耗时（秒），活动未完成时省略 */
  Duration?: number | null;
}

/** 流程详情 */
declare interface FlowDetail {
  /** 流程ID（数据库主键） */
  FlowId?: number;
  /** Temporal Workflow ID */
  WorkFlowId?: string | null;
  /** 流程编码 */
  WorkFlowCode?: string;
  /** 流程进度，0~100 */
  Progress?: number;
  /** 流程状态 */
  Status?: number;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 流程活动列表 */
  Activities?: FlowActivityDetail[] | null;
}

/** 流程简要信息 */
declare interface FlowInfo {
  /** 流程ID */
  FlowId?: number;
  /** 流程编码 */
  WorkFlowCode?: string;
  /** 流程状态 */
  Status?: number;
}

/** GPU 机型 */
declare interface GPUInfo {
  /** 计费项 */
  BillingItem?: string;
  /** 机型 */
  Model?: string;
  /** cu */
  CU?: number;
  /** gpu 机型 */
  Type?: string;
  /** 数量 */
  Num?: number;
  /** 显存 */
  GPUMemory?: number;
  /** 机型 */
  InstanceType?: string;
  /** 售卖情况（1-缺货，2-低库存，3-充足） */
  SaleStatus?: number;
}

/** 网关基础信息，包括id，名称，规格和状态 */
declare interface GatewayInfo {
  /** 网关ID， */
  GatewayId?: string | null;
  /** 网关名称，全局唯一 */
  GatewayName?: string | null;
  /** 网关的规格 */
  Size?: number | null;
  /** -2已删除 -1失败 0初始化中 1挂起 2运行中 3准备删除 4删除中 5挂起中 6启动中 7隔离中 8隔离 9续费中 10变配中 11冲正中 */
  State?: number | null;
  /** 计费模式 */
  PayMode?: number | null;
  /** 模式 */
  Mode?: number | null;
}

/** goosefs返回参数 */
declare interface GooseFSClustersInfo {
  /** 集群 ID，形如 g_cvm_xxx */
  ClusterId?: string;
  /** 集群名称 */
  Name?: string;
  /** 所属子网 ID */
  SubnetId?: string;
  /** 可用区 */
  Zone?: string;
  /** Master RPC 地址，多个地址用英文逗号拼接，例如 "10.0.1.10:19998,10.0.1.11:19998"，供 CSI 驱动连接用 */
  MasterRPCAddress?: string;
}

/** 推理模型接入goosefs参数 */
declare interface GooseFSConfig {
  /** goosefs集群id */
  ClusterId: string;
  /** goosefs命名空间名称 */
  GooseFSPath: string;
  /** 主从节点信息 */
  MasterAddresses: string[];
}

/** 运行中部署的 GPU 资源汇总 */
declare interface GpuSummaryItem {
  /** GPU 型号 */
  GpuType?: string | null;
  /** GPU 总数（gpuNum × replicas） */
  GpuCount?: number | null;
  /** 运行中的副本数 */
  Replicas?: number | null;
}

/** 数据脱敏用户组信息 */
declare interface GroupInfo {
  /** 用户组ID */
  WorkGroupId?: number;
  /** 策略类型 */
  StrategyType?: string;
}

/** head组规格 */
declare interface HeadSpecDTO {
  /** head/worker名称 */
  Name?: string;
  /** Pod CPU核数 */
  PodCpu?: number;
  /** Pod 内存大小 */
  PodMem?: number;
  /** GPU类型 */
  GpuType?: string;
  /** GPU数量 */
  GpuNum?: number;
  /** 环境变量列表 */
  Envs?: Env[];
  /** 标签列表 */
  Labels?: Label[];
  /** 资源标签列表（用于追加到 headGroupSpec/workerGroupSpec 的 resources map 中，对应 Ray/K8s 的自定义资源声明），Value 必须为字符串形式的整数 */
  ResourcesLabels?: Label[];
  /** Pod数量 */
  PodNum?: number;
  /** 是否支持高级可用 */
  HighAvailability?: boolean;
  /** 资源类型,CPU,GPU */
  ResourceType?: string;
  /** 机型 */
  InstanceType?: string;
  /** 规格数量 */
  Spec?: number;
  /** 资源ID(唯一) */
  BillingItem?: string;
}

/** tcc hive连接信息 */
declare interface HiveConnection {
  /** 实例id */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 元数据url */
  MetaStoreUrl?: string;
  /** 网络信息 */
  NetWork?: NetWork;
  /** hive版本 */
  HiveVersion?: string;
}

/** hive类型数据源的信息 */
declare interface HiveInfo {
  /** hive metastore的地址 */
  MetaStoreUrl: string;
  /** hive数据源类型，代表数据储存的位置，COS或者HDFS */
  Type: string;
  /** 数据源所在的私有网络信息 */
  Location: DatasourceConnectionLocation;
  /** 如果类型为HDFS，需要传一个用户名 */
  User?: string;
  /** 如果类型为HDFS，需要选择是否高可用 */
  HighAvailability?: boolean;
  /** 如果类型为COS，需要填写COS桶连接 */
  BucketUrl?: string;
  /** json字符串。如果类型为HDFS，需要填写该字段 */
  HdfsProperties?: string;
  /** Hive的元数据库信息 */
  Mysql?: MysqlInfo | null;
  /** emr集群Id */
  InstanceId?: string | null;
  /** emr集群名称 */
  InstanceName?: string | null;
  /** EMR集群中hive组件的版本号 */
  HiveVersion?: string;
  /** Kerberos详细信息 */
  KerberosInfo?: KerberosInfo | null;
  /** 是否开启Kerberos */
  KerberosEnable?: boolean | null;
}

/** Hive表分区信息 */
declare interface HiveTablePartition {
  /** 分区信息名称 */
  Partition?: string;
  /** 分区记录数 */
  Records?: number;
  /** 分区数据文件存储量 */
  DataFileStorage?: number;
  /** 分区创建时间 */
  CreateTime?: string;
  /** 分区schema更新时间 */
  ModifiedTime?: string;
  /** 最后一次分区更新的访问时间 */
  LastAccessTime?: string;
}

/** 集群事件日志 */
declare interface HouseEventsInfo {
  /** 事件时间 */
  Time?: string[] | null;
  /** 事件类型 */
  EventsAction?: string[] | null;
  /** 集群信息 */
  ClusterInfo?: string[] | null;
}

/** Iceberg表分区信息 */
declare interface IcebergTablePartition {
  /** 分区信息名称 */
  Partition?: string;
  /** 分区记录数 */
  Records?: number;
  /** 分区数据文件数量 */
  DataFileSize?: number;
  /** 分区数据文件存储量 */
  DataFileStorage?: number;
  /** 分区创建时间 */
  CreateTime?: string;
  /** 分区更新时间 */
  UpdateTime?: string;
  /** 最后一次分区更新的快照ID */
  LastUpdateSnapshotId?: string;
  /** 分区的location */
  Location?: LocationInfo;
}

/** 镜像响应类 */
declare interface ImageDto {
  /** 镜像ID */
  Id?: number;
  /** 镜像名称 */
  Name?: string;
  /** 镜像地址 */
  Url?: string;
  /** 镜像描述 */
  Description?: string;
  /** 镜像类型（Ray/Workspace） */
  Type?: string;
  /** 镜像内置的 Ray 版本号 */
  RayVersion?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
}

/** tcc IndexInfo定义 */
declare interface IndexInfo {
  /** 索引名称 */
  Name?: string;
  /** 索引类型枚举值：primary_key： 主键 */
  Type?: string;
  /** 索引字段 */
  FieldNames?: string[];
}

/** 推理引擎具体信息 */
declare interface InferenceEngineInfo {
  /** 引擎标识符 */
  EngineId?: string;
  /** 引擎名称 */
  Name?: string;
  /** 引擎版本 */
  Version?: string;
  /** 引擎描述 */
  Description?: string;
  /** 标签列表 */
  Tags?: string[];
  /** 支持的模型类型 */
  ModelTypes?: string[];
  /** 是否独占，如果为 true，表示自定义模型看不到这个推理引擎，通常用于自研内置模型 */
  Exclusive?: boolean;
  /** 是否启用 */
  Enabled?: boolean;
  /** 引擎能力声明 */
  Capabilities?: EngineCapabilities;
}

/** 推理模型信息 */
declare interface InferenceModelInfo {
  /** Model ID */
  ModelId?: string | null;
  /** 模型业务唯一标识 */
  ModelUid?: string | null;
  /** 模型名称 */
  Name?: string | null;
  /** 模型提供方 */
  Provider?: string | null;
  /** 模型描述 */
  Description?: string | null;
  /** 模型类型 */
  ModelType?: string | null;
  /** 支持的引擎 */
  SupportedEngines?: string[];
  /** 参数量 */
  ParameterSize?: string | null;
  /** 模型标签 */
  Tags?: string[] | null;
  /** 最新版本号 */
  LatestVersion?: string | null;
  /** 版本总数 */
  VersionCount?: number | null;
  /** 关联的推理服务数量 */
  ServiceCount?: number | null;
  /** 是否有存储（内置模型和用户上传模型均为 true） */
  HasStorage?: boolean | null;
  /** 存储地域 */
  StorageRegion?: string | null;
  /** 是否使用用户自带存储桶 */
  HasCustomStorage?: boolean | null;
  /** 存储后端类型（如 COS、GOOSEFS、CFSTURBO） */
  StorageType?: string | null;
  /** 是否是内置模型 */
  BuiltIn?: boolean | null;
  /** 任务类型列表 */
  Tasks?: string[] | null;
  /** 云账户的 APP ID */
  AppId?: number | null;
  /** 云账户的 UIN */
  Uin?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 云账户的 Sub UIN */
  SubAccountUin?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[] | null;
  /** 模型来源标识（如 train-checkpoint=训练 Checkpoint 注册；空=普通上传等无注册元信息链路） */
  ModelSource?: string;
  /** 模型类别：Base=普通（基座）模型；LoRA=LoRA Adapter 系列（各版本为 Adapter） */
  ModelCategory?: string;
  /** LoRA 基座模型 UID（仅 ModelCategory=LoRA 时有值） */
  BaseModelUid?: string;
  /** 最新版本的全局唯一标识（VersionUid）。CreateInferenceModel 返回时即初始版本的 VersionUid */
  LatestVersionUid?: string;
  /** LoRA 基座模型版本 UID（仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersionUid?: string;
  /** LoRA 基座模型名称（仅 ModelCategory=LoRA 且基座存在时有值；列表展示「基座模型及版本」用） */
  BaseModelName?: string;
  /** LoRA 基座模型版本号（如 v2；仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersion?: string;
}

/** 推理服务信息 */
declare interface InferenceServiceInfo {
  /** 服务ID */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型ID */
  ModelId?: number | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** Ray Dashboard 访问地址（通过 Ingress 代理） */
  RayDashboardUrl?: string | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** 运行中部署的 GPU 资源汇总 */
  GpuResourceSummary?: GpuSummaryItem[] | null;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
}

/** ip端口对信息 */
declare interface IpPortPair {
  /** ip信息 */
  Ip?: string | null;
  /** 端口信息 */
  Port?: number | null;
}

/** 入站作业摘要（DescribeJobList.Items[] 元素）. */
declare interface JobBriefInfo {
  /** 作业唯一标识. */
  JobId?: string;
  /** 作业名称. */
  JobName?: string;
  /** 创建/提交者子账号 UIN。 */
  CreatorSubUin?: string;
  /** 作业状态. */
  State?: string;
  /** 引擎大类. */
  MajorType?: string;
  /** 引擎子类型. */
  MinorType?: string;
  /** 运行模式（WAREHOUSE / JOB）. */
  RunMode?: string;
  /** 计算仓库 ID，RunMode=WAREHOUSE 时非空. */
  WarehouseId?: string;
  /** 资源分区编码. */
  PartitionCode?: string;
  /** 资源分区展示名（解析不到时为空）. */
  PartitionName?: string;
  /** 队列名称. */
  QueueName?: string;
  /** 流作业 checkpoint 路径（MinorType=SPARK_STREAM 时非空）。同一流作业的多次运行必须复用同一路径，变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 创建时间（Unix 毫秒时间戳）. */
  CreateTime?: number;
  /** 提交时间（Unix 毫秒时间戳）. */
  SubmitTime?: number;
  /** 完成时间（Unix 毫秒时间戳）. */
  FinishTime?: number;
  /** 运行时长（毫秒）. */
  RunningTimeMs?: number;
  /** 计算仓库名称（列表整页批量反查填充；warehouse 模式下非空）. */
  WarehouseName?: string;
}

/** 作业定义列表项 POJO（精简版）. */
declare interface JobDefinitionItemInfo {
  /** 作业定义唯一标识符（ID）。 */
  JobDefinitionId?: string;
  /** 作业定义名称。 */
  Name?: string;
  /** 作业定义描述。 */
  Description?: string;
  /** 作业主类型。 */
  MajorType?: string;
  /** 作业子类型。 */
  MinorType?: string;
  /** 流作业 checkpoint 路径（MinorType=SPARK_STREAM 时非空）。同一流作业的多次运行必须复用同一路径，变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 创建者（子账号 UIN）。 */
  CreatorSubUin?: string;
  /** 创建时间（Unix 毫秒时间戳）。 */
  CreateTime?: number;
  /** 更新时间（Unix 毫秒时间戳）。 */
  UpdateTime?: number;
  /** 分区编码。 */
  PartitionCode?: string;
  /** 分区展示名（解析不到时为空）。 */
  PartitionName?: string;
  /** 队列名称。 */
  QueueName?: string;
  /** 运行模式: JOB | WAREHOUSE. */
  RunMode?: string;
  /** 计算仓库 ID, RunMode=WAREHOUSE 时非空. */
  WarehouseId?: string;
  /** 请求时间窗口（InstanceTimeRange，默认 7 天）内的作业实例数。 */
  InstanceCount?: number;
  /** 运行时/镜像编码（可选值见 DescribeSparkRuntimes）。JOB 模式取定义自身配置，WAREHOUSE 模式取所属计算仓库运行时；解析不到时为空。 */
  RuntimeCode?: string;
  /** 运行时展示名（如 Spark 3.5.5），与 RuntimeCode 配套；解析不到时为空。 */
  RuntimeName?: string;
  /** 计算仓库名称（列表整页按去重后的仓库反查填充；warehouse 模式下非空，仓库已销毁时仍回填历史名称）。 */
  WarehouseName?: string;
}

/** 作业详情 POJO. */
declare interface JobDetailInfo {
  /** 作业唯一标识. */
  JobId?: string;
  /** 作业名称. */
  JobName?: string;
  /** 创建/提交者子账号 UIN。 */
  CreatorSubUin?: string;
  /** 作业状态. */
  State?: string;
  /** 引擎大类. */
  MajorType?: string;
  /** 引擎子类型. */
  MinorType?: string;
  /** 运行模式（WAREHOUSE / JOB）. */
  RunMode?: string;
  /** 计算仓库 ID，RunMode=WAREHOUSE 时非空. */
  WarehouseId?: string;
  /** 资源分区编码. */
  PartitionCode?: string;
  /** 资源分区展示名（解析不到时为空）. */
  PartitionName?: string;
  /** 队列名称. */
  QueueName?: string;
  /** 流作业 checkpoint 路径（MinorType=SPARK_STREAM 时非空）。同一流作业的多次运行必须复用同一路径，变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 创建时间（Unix 毫秒时间戳）. */
  CreateTime?: number;
  /** 提交时间（Unix 毫秒时间戳）. */
  SubmitTime?: number;
  /** 完成时间（Unix 毫秒时间戳）. */
  FinishTime?: number;
  /** 运行时长（毫秒）. */
  RunningTimeMs?: number;
  /** 计算仓库名称（详情接口反查填充，warehouse 模式下非空）. */
  WarehouseName?: string;
  /** 流程 ID。 */
  FlowId?: string;
  /** 执行 ID。 */
  ExecutionId?: string;
  /** 作业来源。 */
  JobSource?: string;
  /** 排队等待时长（毫秒）。 */
  WaitingTimeMs?: number;
  /** Spark UI 历史链接。 */
  HistoryUrl?: string;
  /** 失败时的错误信息。 */
  ErrorMessage?: string;
  /** 自定义 Spark conf（JSON 字符串，由 job_config 组装）. */
  CustomProperties?: string;
  /** 环境变量. */
  EnvVars?: KVPair[];
  /** 运行时/镜像。 */
  RuntimeCode?: string;
  /** 运行时展示名（如 Spark 3.5.5），与 RuntimeCode 配套；解析不到时为空。 */
  RuntimeName?: string;
  /** Catalog 版本码。 */
  SysCatalogVersion?: string;
}

/** 日志详情 */
declare interface JobLogResult {
  /** 日志时间戳，毫秒 */
  Time?: number | null;
  /** 日志topic id */
  TopicId?: string | null;
  /** 日志topic name */
  TopicName?: string | null;
  /** 日志内容，json字符串 */
  LogJson?: string | null;
  /** 日志ID */
  PkgLogId?: string | null;
}

/** 任务Pod信息 */
declare interface JobPodEntity {
  /** Pod名称 */
  PodName?: string;
  /** Pod IP */
  PodIp?: string;
  /** Pod状态 */
  Status?: string;
  /** Pod阶段 */
  Phase?: string;
  /** 所属节点 */
  NodeName?: string;
  /** 节点IP */
  NodeIp?: string;
  /** 命名空间 */
  Namespace?: string;
  /** CPU请求 */
  CpuRequest?: string;
  /** CPU限制 */
  CpuLimit?: string;
  /** 内存请求 */
  MemoryRequest?: string;
  /** 内存限制 */
  MemoryLimit?: string;
  /** GPU数量 */
  GpuCount?: string;
  /** 容器镜像 */
  Image?: string;
  /** Pod角色(head/worker) */
  Role?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 启动时间 */
  StartTime?: number;
}

/** 作业配置 */
declare interface JobSpec {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** ResourceConfigId */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 集群组Id */
  GroupId?: string;
  /** 集群id */
  ClusterId?: string;
  /** 默认计算组名称 */
  ClusterGroup?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺时按 Local 处理 */
  JobPackageSource?: string;
  /** 优先级 */
  Priority?: number;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置产生的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数，JSON 字符串 */
  AdvancedOptions?: string;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略 */
  DispatchStrategy?: string;
  /** 作业提交目标：GROUP（按计算组分派）/ CLUSTER（指定集群）/ SERVERLESS（按 Serverless 拉起） */
  SubmissionTarget?: string;
  /** 集群组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 网络配置，JSON 字符串 */
  NetworkConfig?: string;
}

/** 任务状态历史记录 */
declare interface JobStatusHistory {
  /** 历史记录ID */
  Id?: number;
  /** 作业ID */
  JobId?: string;
  /** 作业名称 */
  JobName?: string;
  /** 源状态 */
  FromState?: string;
  /** 目标状态 */
  ToState?: string;
  /** 触发事件 */
  Event?: string;
  /** 消息 */
  Message?: string;
  /** 转换时间（毫秒时间戳） */
  TransitionTime?: number;
}

/** 通用键值对 POJO（替代各 DTO 中重复定义的 PropEntry / KVPair / PropertyEntry）。 */
declare interface KVPair {
  /** 配置的key值 */
  Key: string;
  /** 配置的value值 */
  Value: string;
}

/** Kafka连接信息 */
declare interface KafkaInfo {
  /** kafka实例Id */
  InstanceId: string;
  /** kafka数据源的网络信息 */
  Location: DatasourceConnectionLocation;
}

/** Kerberos详细信息 */
declare interface KerberosInfo {
  /** Krb5Conf文件值 */
  Krb5Conf?: string;
  /** KeyTab文件值 */
  KeyTab?: string;
  /** 服务主体 */
  ServicePrincipal?: string;
}

/** 节点标签模型 */
declare interface Label {
  /** 名称 */
  Name?: string;
  /** 值 */
  Value?: string;
}

/** LakeFileSystem使用的临时token */
declare interface LakeFileSystemToken {
  /** Token使用的临时密钥的ID */
  SecretId?: string;
  /** Token使用的临时密钥 */
  SecretKey?: string;
  /** Token信息 */
  Token?: string;
  /** 过期时间 */
  ExpiredTime?: number;
  /** 颁布时间 */
  IssueTime?: number;
}

/** 描述DLC托管存储基本信息 */
declare interface LakeFsInfo {
  /** 托管存储名称 */
  Name?: string;
  /** 托管存储类型 */
  Type?: string;
  /** 存储用量 */
  SpaceUsedSize?: number;
  /** 创建时候的时间戳 */
  CreateTimeStamp?: number;
  /** 是否是用户默认桶，0：默认桶，1：非默认桶 */
  DefaultBucket?: number;
  /** 托管存储short name */
  ShortName?: string;
  /** 桶描述信息 */
  Description?: string;
  /** 托管桶状态，当前取值为：creating、bind、readOnly、isolate */
  Status?: string;
  /** 托管存储桶标签列表 */
  TagList?: TagInfo[];
  /** 是否是多AZ存储桶 */
  MultiAZ?: boolean;
  /** 存储桶配置信息 */
  Configuration?: KVPair[];
}

/** tcc lakehouse 连接信息 */
declare interface LakeHouseConnection {
  /** 元数据服务id */
  MetastoreEndpointServiceId?: string;
  /** endpoint服务id */
  EndpointServiceId?: string;
  /** 元数据url */
  MetaStoreUrl?: string;
  /** ranger信息 */
  RangerConnection?: RangerConnection;
  /** hive版本 */
  HiveVersion?: string;
  /** 存储位置 */
  Location?: string;
  /** 网络信息 */
  NetWork?: NetWork;
}

/** 负载均衡条目（字段严格对齐 CLB DescribeLoadBalancers） */
declare interface LbItem {
  /** 负载均衡实例 ID，例如 lb-xxxxxxxx */
  LoadBalancerId?: string;
  /** 负载均衡实例名称 */
  LoadBalancerName?: string;
  /** 网络类型：OPEN=公网属性；INTERNAL=内网属性 */
  LoadBalancerType?: string;
}

/** 关联的推理服务信息 */
declare interface LinkedServiceInfo {
  /** 服务 UID */
  ServiceId?: string;
  /** 服务名称 */
  ServiceName?: string | null;
}

/** tcc ListPartition定义 */
declare interface ListPartition {
  /** 分区名 */
  Name?: string;
  /** 分区列表 */
  Lists?: Literal[];
  /** 属性 */
  Properties?: KVPair[];
}

/** tcc ListPartitioning分区定义 */
declare interface ListPartitioning {
  /** 分区字段 */
  FieldNames?: string[];
  /** 分区列表信息 */
  Assignments?: ListPartition[];
}

/** tcc Literal定义 */
declare interface Literal {
  /** 数值 */
  Value?: string;
  /** 类型枚举值：integer： 整数类型 */
  DataType?: string;
}

/** Location信息结构 */
declare interface LocationInfo {
  /** 桶名称 */
  Bucket?: string;
  /** location路径 */
  DataLocation?: string;
}

/** 元数据加锁内容 */
declare interface LockComponentInfo {
  /** 数据库名称 */
  DbName: string;
  /** 表名称 */
  TableName?: string;
  /** 分区 */
  Partition?: string;
  /** 锁类型：SHARED_READ、SHARED_WRITE、EXCLUSIVE */
  LockType?: string;
  /** 锁级别：DB、TABLE、PARTITION */
  LockLevel?: string;
  /** 锁操作：SELECT,INSERT,UPDATE,DELETE,UNSET,NO_TXN */
  DataOperationType?: string;
  /** 是否保持Acid */
  IsAcid?: boolean;
  /** 是否动态分区写 */
  IsDynamicPartitionWrite?: boolean;
}

/** 创建 RayServe 推理服务时一并挂载的 LoRA 模型版本 */
declare interface LoraAdapterBinding {
  /** LoRA 模型版本 UID（ListModelVersions 返回的 VersionUid；该模型须以部署基座为 BaseModelUid） */
  ModelVersionUid: string;
}

/** 单个 LoRA Adapter（LoRA 模型版本）绑定项. */
declare interface LoraItem {
  /** 模型版本 UID */
  ModelVersionUid?: string;
  /** 模型 UID */
  ModelUid?: string;
  /** 模型名称 */
  ModelName?: string;
  /** 模型版本 */
  Version?: string;
  /** 别名 */
  Alias?: string;
  /** Lora Rank */
  AdapterRank?: number;
}

/** LoRA Adapter 元信息 */
declare interface LoraVersionMeta {
  /** Lora Rank */
  Rank?: number;
  /** Lora Alpha */
  Alpha?: number;
  /** LoRA dropout */
  Dropout?: number;
  /** 注入的目标模块 */
  TargetModules?: string[];
  /** PEFT 类型（如 LORA） */
  PEFTType?: string;
  /** 任务类型（如 CAUSAL_LM） */
  TaskType?: string;
  /** 训练时声明的基座名称或路径（base_model_name_or_path） */
  BaseModelNameOrPath?: string;
  /** 最大 rank（含 rank_pattern 分模块 rank；仅当其大于 Rank 时返回） */
  MaxRank?: number;
}

/** mcp 请求任务详情的返回 */
declare interface MCPTaskInfo {
  /** 任务 ID */
  Id?: string;
  /** BatchId */
  BatchId?: string;
  /** 状态 */
  State?: number;
  /** 任务类型 */
  TaskType?: string;
  /** 任务类型 */
  TaskKind?: string;
  /** 引擎详情 */
  EngineTypeDetail?: string;
  /** SQL 类型 */
  SQLType?: string;
  /** SQL */
  SQL?: string;
  /** 是否截断 */
  IsSQLCutOff?: boolean;
  /** 数据库名称 */
  DatabaseName?: string;
  /** 引擎 ID */
  DataEngineId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** JobId */
  SparkJobId?: string;
  /** Job 名称 */
  SparkJobName?: string;
  /** 操作人 Uin */
  OperateUin?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 开始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 引擎耗时单位：毫秒 */
  UsedTime?: number;
  /** 执行总耗时单位：毫秒 */
  TotalTime?: number;
  /** 进度 */
  Progress?: number;
  /** 输出信息 */
  OutputMessage?: string;
  /** 结果集 */
  DataSet?: string;
}

/** MCP 任务结果返回 */
declare interface MCPTaskResultInfo {
  /** 任务 ID */
  TaskId?: string;
  /** 状态 */
  State?: number;
  /** 结果集 Schema */
  ResultSchema?: Column[];
  /** 结果集 */
  ResultSet?: string;
  /** 是否还有其他结果 */
  NextToken?: string;
  /** 影响行数 */
  RowAffectInfo?: string;
  /** 输出信息 */
  OutputMessage?: string;
  /** 展示 format */
  DisplayFormat?: string;
  /** 能否下载 */
  CanDownload?: boolean;
  /** 结果花费时间单位：毫秒 */
  QueryResultTime?: number;
  /** 是否超大 */
  IsResultOversize?: boolean;
}

/** 校验消息项 */
declare interface MessageItem {
  /** 计费项标识 */
  BillingItem?: string;
  /** 校验失败描述信息 */
  Message?: string;
}

/** 元数据库基本信息 */
declare interface MetaDatabaseInfo {
  /** 数据库名称。 */
  DatabaseName: string;
  /** 数据库描述信息，长度 0~2048。 */
  Comment?: string | null;
}

/** 原始指标键值对 */
declare interface MetricItem {
  /** 指标名 */
  Key?: string;
  /** 指标值（字符串形式） */
  Value?: string;
}

/** 维度标签集合。当前已知 key：QueueName（多队列时序）、QueueAlias（队列展示别名，前端图例展示用，alias 缺省时回落为队列 code）、GpuType（GPU 类指标按卡型拆分时携带）、ResourceType（预留，时序路径当前不输出）。未来扩展新维度（如 Region / Zone）时，以 optional 属性形式追加到本 schema */
declare interface MetricLabels {
  /** GPU 卡型简称，取值如 T4 / A10 / V100 / L20 / H20。来自 TKE GPU Exporter 暴露的 gpu_info.name，由查询层归一（name="Tesla T4" → GpuType="T4"）；未识别的卡型保留原始 name 值 */
  GpuType?: string | null;
  /** 队列编码 code（多队列时序查询时，每个 series 携带所属队列 code，与 GpuType 组合区分曲线；展示别名见 QueueAlias） */
  QueueName?: string | null;
  /** 队列展示别名（多队列时序查询时每个 series 携带，前端图例展示用；队列不存在或 alias 为空时回落为队列 code） */
  QueueAlias?: string | null;
  /** 计费项资源类型（CPU / HM_CPU）。Overview 路径的 CPU / 内存类指标按计费项资源类型拆分 series 时携带；时序路径当前不输出该字段（预留对齐 MetricLabels 定义） */
  ResourceType?: string | null;
}

/** 监控指标值（不含展示名，前端按 MetricKey 自行映射文案） */
declare interface MetricValue {
  /** 指标键名，如 cpu_allocation、cpu_quota_total 等 */
  MetricKey?: string;
  /** 指标当前值，可能为 null（PromQL 返回空数据集时），前端按 null 视作"无数据"处理 */
  Value?: number | null;
  /** 指标单位，如 core、card、GB */
  Unit?: string;
  /** 资源类型：cpu / gpu / memory / vram / kueue / consumption */
  ResourceType?: string | null;
  /** 维度标签。单 series 指标（CPU / 内存 / Kueue 等）不出现此字段；多 series 指标（GPU 类按卡型拆分）每条 MetricValue 携带不同的 Labels 区分维度。前端按 (MetricKey, Labels) 二元组识别每条记录 */
  Labels?: MetricLabels | null;
}

/** 监控指标数据 */
declare interface MetricsData {
  /** 每秒请求数（QPS） */
  RequestsPerSecond?: number;
  /** 错误率（0~1） */
  ErrorRate?: number;
  /** P95 延迟（毫秒） */
  P95LatencyMs?: number;
  /** P99 延迟（毫秒） */
  P99LatencyMs?: number;
  /** 队列深度（排队中的请求数） */
  QueueDepth?: number;
  /** TTFT P99 延迟（毫秒，仅 vLLM） */
  TimeToFirstTokenP99Ms?: number;
  /** TPOT P99 延迟（毫秒，仅 vLLM） */
  TimePerOutputTokenP99Ms?: number;
  /** Token 吞吐量（tokens/s，仅 vLLM） */
  TokenThroughput?: number;
  /** GPU 利用率（0~100，百分比） */
  GpuUtilization?: number;
  /** GPU 显存已用（MB） */
  GpuMemoryUsedMB?: number;
  /** GPU 显存总量（MB） */
  GpuMemoryTotalMB?: number;
  /** CPU 利用率（0~100，百分比） */
  CpuUtilization?: number;
  /** 内存已用（字节） */
  MemoryUsedBytes?: number;
  /** 内存总量（字节） */
  MemoryTotalBytes?: number;
  /** 网络接收速度（MB/s） */
  NetworkReceiveMBPerSecond?: number;
  /** 网络发送速度（MB/s） */
  NetworkSendMBPerSecond?: number;
}

/** DLC分区信息查询返回数据结构 */
declare interface MixedTablePartitions {
  /** 数据表格式 */
  TableFormat?: string;
  /** 分区总数 */
  TotalSize?: number;
  /** 分页查询的游标信息，在获取下一页信息时需要回传到服务端 */
  NextCursor?: string;
  /** iceberg表分区信息 */
  IcebergPartitions?: IcebergTablePartition[];
  /** hive表分区信息 */
  HivePartitions?: HiveTablePartition[];
}

/** MLFlow 实验追踪配置 */
declare interface MlFlowConfig {
  /** MlFlow 追踪模式：local=MlFlow Sidecar / remote=已有 MlFlow Server / none=不启用 */
  MlFlowMode?: string;
  /** 已有MlFlow Server 的 ID（仅 mlFlowMode=remote 时填写，前端下拉选择后传入） */
  MlFlowServerId?: string;
  /** MlFlow Sidecar 持久化存储的 COS 路径（仅 mlFlowMode=local 时填写） */
  MlFlowCosPath?: string;
}

/** 资源配置（规格模式 BillingItem+Spec，或手动模式 PodCpu+PodMem，二选一）。" + "未传时使用默认值（4C8G） */
declare interface MlFlowResourceConfig {
  /** 资源 ID（规格模式必填） */
  BillingItem?: string;
  /** 购买份数（规格模式必填，每 Pod 的规格倍数） */
  Spec?: number;
  /** pod CPU 核数（手动模式必填，单 Pod 粒度） */
  PodCpu?: number;
  /** pod 内存大小 GB（手动模式必填，单 Pod 粒度） */
  PodMem?: number;
}

/** MlFlow Server 业务信息 */
declare interface MlFlowServerInfo {
  /** MLflow 实例的 ID */
  ServerId?: string;
  /** 实例名称 */
  ServerName?: string;
  /** 资源分区 ID */
  ResourcePartitionId?: string;
  /** 资源包名 */
  ResourcePartitionName?: string;
  /** 资源组（逻辑队列名，可选） */
  Queue?: string;
  /** 集群内MLflow访问地址。用于训练作业上报 metrics */
  TrackingUri?: string;
  /** 集群外访问地址（Ingress URL） */
  UiUrl?: string;
  /** 状态：CREATED / CREATING / RUNNING / FAILED / STOPPED枚举值：CREATED： 已创建CREATING： 创建中RUNNING： 运行中FAILED： 失败STOPPED： 已停止 */
  Status?: string;
  /** 仅失败时展示错误信息 */
  ErrorMessage?: string;
  /** MLflow 镜像地址 */
  Image?: string;
  /** 存储配置 JSON，具体结构按 storageMode 解释（cos / cfs / local） */
  StorageConfig?: string;
  /** 存储模式枚举值：cos： cos 对象存储cfs： cfs 文件系统存储 */
  StorageMode?: string;
  /** 启动参数（用户自定义；null = 默认命令，编辑弹窗预填用） */
  ServerArgs?: string;
  /** 描述信息（纯文本；null = 未填写） */
  Description?: string;
  /** 应用 ID */
  AppId?: number;
  /** 创建者 UIN */
  Uin?: string;
  /** 创建人子账号 UIN（实际提交者，存量数据可能为空） */
  SubAccountUin?: string;
  /** 创建人子账号名称（CAM 动态回填，非持久化；查询失败时为空） */
  SubAccountName?: string;
  /** 创建时间（epoch 毫秒）单位：毫秒 */
  CreateTime?: number;
  /** 更新时间（epoch 毫秒）单位：毫秒 */
  UpdateTime?: number;
  /** 资源配置 JSON */
  ResourceConfig?: string;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[] | null;
  /** 最近一次成功探测 Deployment 的时间（epoch millis，Neutrino 透传）；NULL=尚未成功探测过。 */
  LastProbeSuccessTime?: number;
  /** 最近一次成功探测后的连续失败次数（>0 表示当前 Status 可能过期） */
  ConsecutiveProbeFailures?: number;
  /** 最近一次探测失败原因（Neutrino 透传，仅诊断展示） */
  LastProbeError?: string;
  /** 关联训练实例总数（ray-nexus 侧统计，仅 ListMlflowServers 返回；详情/监控请用 QueryMlFlowServerInstanceStats） */
  TotalInstanceCount?: number;
  /** 关联的运行中（RUNNING）训练实例数（仅 ListMlflowServers 返回；详情/监控请用 QueryMlflowServerInstanceStats） */
  RunningInstanceCount?: number;
}

/** 模型版本信息 */
declare interface ModelVersionInfo {
  /** 版本ID */
  VersionId?: string | null;
  /** 关联的模型ID */
  ModelId?: string | null;
  /** 版本号（如 v1, v2） */
  Version?: string | null;
  /** 该版本的存储 URI */
  StorageUri?: string | null;
  /** 版本说明 */
  Description?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 关联的推理服务列表 */
  LinkedServices?: LinkedServiceInfo[] | null;
  /** 是否使用用户自带存储桶（true=用户自带桶，false=平台托管） */
  UseCustomStorage?: boolean;
}

/** 绑定融合桶信息 */
declare interface MountPointAssociates {
  /** 桶Id */
  BucketId?: string;
  /** vpcId */
  VpcId?: string;
  /** 子网地址 */
  VpcCidrBlock?: string;
  /** 权限组Id */
  AccessGroupId?: string;
  /** 权限规则Id */
  AccessRuleId?: number;
}

/** tcc mysql连接信息 */
declare interface MysqlConnection {
  /** 实例id */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** JDBC连接地址 */
  JDBCUrl?: string;
  /** 账号 */
  User?: string;
  /** 密码 */
  Password?: string;
  /** 网络信息 */
  NetWork?: NetWork;
}

/** Mysql类型数据源信息 */
declare interface MysqlInfo {
  /** 连接mysql的jdbc url */
  JdbcUrl: string;
  /** 用户名 */
  User: string;
  /** mysql密码 */
  Password: string;
  /** mysql数据源的网络信息 */
  Location: DatasourceConnectionLocation;
  /** 数据库名称 */
  DbName?: string;
  /** 数据库实例ID，和数据库侧保持一致 */
  InstanceId?: string | null;
  /** 数据库实例名称，和数据库侧保持一致 */
  InstanceName?: string | null;
}

/** tcc 通用命名标识 */
declare interface NameIdentifier {
  /** 名称 */
  Name?: string;
  /** 命名空间 */
  Namespace?: string[];
}

/** 网络配置信息 */
declare interface NetWork {
  /** 服务clbip */
  ClbIp?: string;
  /** 服务clbPort */
  ClbPort?: string;
  /** vpc实例id */
  VpcId?: string;
  /** vpc网段 */
  VpcCidrBlock?: string;
  /** 子网实例id */
  SubnetId?: string;
  /** 子网网段 */
  SubnetCidrBlock?: string;
}

/** 网络配置 */
declare interface NetworkConnection {
  /** 网络配置id */
  Id?: number;
  /** 网络配置唯一标志符 */
  AssociateId?: string;
  /** 计算引擎id */
  HouseId?: string;
  /** 数据源id(已废弃) */
  DatasourceConnectionId?: string;
  /** 网络配置状态（0-初始化，1-正常） */
  State?: number | null;
  /** 创建时间 */
  CreateTime?: number;
  /** 修改时间 */
  UpdateTime?: number | null;
  /** 创建用户Appid */
  Appid?: number | null;
  /** 计算引擎名称 */
  HouseName?: string;
  /** 网络配置名称 */
  DatasourceConnectionName?: string;
  /** 网络配置类型 */
  NetworkConnectionType?: number | null;
  /** 创建用户uin */
  Uin?: string | null;
  /** 创建用户SubAccountUin */
  SubAccountUin?: string | null;
  /** 网络配置描述 */
  NetworkConnectionDesc?: string | null;
  /** 数据源vpcid */
  DatasourceConnectionVpcId?: string | null;
  /** 数据源SubnetId */
  DatasourceConnectionSubnetId?: string | null;
  /** 数据源SubnetId */
  DatasourceConnectionCidrBlock?: string | null;
  /** 数据源SubnetCidrBlock */
  DatasourceConnectionSubnetCidrBlock?: string | null;
  /** 支持 eg */
  EGSupport?: number;
}

/** Notebook Session详细信息。 */
declare interface NotebookSessionInfo {
  /** Session名称 */
  Name?: string;
  /** 类型，当前支持：spark、pyspark、sparkr、sql */
  Kind?: string;
  /** DLC Spark作业引擎名称 */
  DataEngineName?: string;
  /** Session相关配置，当前支持：eni、roleArn以及用户指定的配置 */
  Arguments?: KVPair[] | null;
  /** 运行程序地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentFiles?: string[] | null;
  /** 依赖的jar程序地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentJars?: string[] | null;
  /** 依赖的python程序地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentPython?: string[] | null;
  /** 依赖的pyspark虚拟环境地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramArchives?: string[] | null;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  DriverSize?: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  ExecutorSize?: string;
  /** 指定的Executor数量，默认为1 */
  ExecutorNumbers?: number;
  /** 代理用户，默认为root */
  ProxyUser?: string;
  /** 指定的Session超时时间，单位秒，默认3600秒 */
  TimeoutInSecond?: number;
  /** Spark任务返回的AppId */
  SparkAppId?: string;
  /** Session唯一标识 */
  SessionId?: string;
  /** Session状态，包含：not_started（未启动）、starting（已启动）、idle（等待输入）、busy(正在运行statement)、shutting_down（停止）、error（异常）、dead（已退出）、killed（被杀死）、success（正常停止） */
  State?: string;
  /** Session创建时间 */
  CreateTime?: string;
  /** 其它信息 */
  AppInfo?: KVPair[] | null;
  /** Spark ui地址 */
  SparkUiUrl?: string;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于ExecutorNumbers */
  ExecutorMaxNumbers?: number;
  /** session类型，group：资源组下session independent：独立资源session， 不依赖资源组 */
  SessionType?: string;
  /** 引擎id */
  DataEngineId?: string;
  /** 资源组id */
  ResourceGroupId?: string;
  /** 资源组名称 */
  ResourceGroupName?: string;
  /** session，pod大小 */
  PodSize?: number;
  /** pod数量 */
  PodNumbers?: number;
  /** spark app名称 */
  SparkAppName?: string;
}

/** 按批提交Statement运行SQL任务。 */
declare interface NotebookSessionStatementBatchInformation {
  /** 任务详情列表 */
  NotebookSessionStatementBatch?: NotebookSessionStatementInfo[] | null;
  /** 当前批任务是否运行完成 */
  IsAvailable?: boolean;
  /** Session唯一标识 */
  SessionId?: string;
  /** Batch唯一标识 */
  BatchId?: string | null;
}

/** NotebookSessionStatement详情。 */
declare interface NotebookSessionStatementInfo {
  /** 完成时间戳 */
  Completed?: number;
  /** 开始时间戳 */
  Started?: number;
  /** 完成进度，百分制 */
  Progress?: number;
  /** Session Statement唯一标识 */
  StatementId?: string;
  /** Session Statement状态，包含：waiting（排队中）、running（运行中）、available（正常）、error（异常）、cancelling（取消中）、cancelled（已取消） */
  State?: string;
  /** Statement输出信息 */
  OutPut?: StatementOutput | null;
  /** 批任务id */
  BatchId?: string;
  /** 运行语句 */
  Code?: string;
  /** 任务ID */
  TaskId?: string;
}

/** notebook session列表信息。 */
declare interface NotebookSessions {
  /** 类型，当前支持：spark、pyspark、sparkr、sql */
  Kind?: string;
  /** Session唯一标识 */
  SessionId?: string;
  /** 代理用户，默认为root */
  ProxyUser?: string;
  /** Session状态，包含：not_started（未启动）、starting（已启动）、idle（等待输入）、busy(正在运行statement)、shutting_down（停止）、error（异常）、dead（已退出）、killed（被杀死）、success（正常停止） */
  State?: string;
  /** Spark任务返回的AppId */
  SparkAppId?: string;
  /** Session名称 */
  Name?: string;
  /** Session创建时间 */
  CreateTime?: string;
  /** 引擎名称 */
  DataEngineName?: string;
  /** 最新的运行时间 */
  LastRunningTime?: string;
  /** 创建者 */
  Creator?: string;
  /** spark ui地址 */
  SparkUiUrl?: string;
  /** session类型，group：资源组session independent：独立资源session，不依赖资源组 */
  SessionType?: string;
  /** 引擎id */
  DataEngineId?: string;
  /** 资源组id */
  ResourceGroupId?: string;
  /** 资源组名字 */
  ResourceGroupName?: string;
  /** Kernel id */
  KernelId?: string;
  /** spark app名称 */
  SparkAppName?: string;
}

/** 开通了第三方访问的用户信息 */
declare interface OpendThirdAccessUserInfo {
  /** id信息 */
  Id?: number;
  /** 用户主UIN */
  Uin?: string;
  /** 用户AppId */
  AppId?: string;
  /** 开通时间 */
  CreateTime?: string;
}

/** 操作资源组，返回的操作失败信息 */
declare interface OperateEngineResourceGroupFailMessage {
  /** 引擎资源组名称 */
  EngineResourceGroupName?: string;
  /** 操作失败的提示信息 */
  FailMessage?: string;
}

/** 数据优化引擎信息 */
declare interface OptimizerEngineInfo {
  /** 引擎资源名称 */
  HouseName: string;
  /** 引擎资源ID */
  HouseId: string;
  /** 该参数仅针对spark作业引擎有效，用于执行数据优化任务的资源大小，不填时将采用该引擎所有资源 */
  HouseSize?: number | null;
}

/** 数据格式其它类型。 */
declare interface Other {
  /** 枚举类型，默认值为Json，可选值为[Json, Parquet, ORC, AVRD]之一。 */
  Format?: string;
}

/** 非DLC产品CHDFS绑定 */
declare interface OtherCHDFSBinding {
  /** 产品名称 */
  ProductName?: string;
  /** 用户名称（该字段已废弃） */
  SuperUser?: string[];
  /** vpc配置信息 */
  VpcInfo?: CHDFSProductVpcInfo[];
  /** 是否与该桶绑定（该字段已废弃） */
  IsBind?: boolean;
}

/** 其他数据源 */
declare interface OtherDatasourceConnection {
  /** 网络参数 */
  Location: DatasourceConnectionLocation;
}

/** 概览数据项，用于监控 */
declare interface OverviewItem {
  /** 图表类型（与请求中的 ChartTypes 对应） */
  ChartType?: string;
  /** 当前瞬时值（如 QPS=15.2、延迟=120.5ms、利用率=85.0%）。查询失败或无数据时为 null */
  Value?: number;
}

/** ParallelKeyMapping 用于 inference engine 并行配置参数 key 映射 */
declare interface ParallelKeyMapping {
  /** 并行类型 */
  Type?: string;
  /** 该并行类型对应的参数 key 列表 */
  Keys?: string[];
}

/** 对指定参数的更新、增加、删除 */
declare interface Param {
  /** 参数key，例如： */
  ConfigItem?: string;
  /** 参数值 */
  ConfigValue?: string;
  /** 下发操作，支持：ADD、DELETE、MODIFY */
  Operate?: string;
}

/** 数据表分块信息。 */
declare interface Partition {
  /** 分区列名。 */
  Name?: string;
  /** 分区类型。 */
  Type?: string;
  /** 对分区的描述。 */
  Comment?: string;
  /** 隐式分区转换策略 */
  Transform?: string;
  /** 转换策略参数 */
  TransformArgs?: string[] | null;
  /** 创建时间 */
  CreateTime?: number;
}

/** 资源分区详情 */
declare interface PartitionDetail {
  /** 分区编码 */
  PartitionCode?: string;
  /** 分区名称 */
  PartitionName?: string;
  /** 分区描述 */
  Description?: string | null;
  /** 地域 */
  Region?: number;
  /** 产品信息 */
  ProductInfo?: string | null;
  /** 资源池编码 */
  ResourcePoolCode?: string | null;
  /** 资源配额列表 */
  ResourceQuota?: ResourceQuota[] | null;
  /** 各计费项的单 worker/executor 最大可调度资源量列表，用于约束提交作业时可申请的规格上限；仅包含分区已有的非 GPU 计费项，无可返回项时为空数组 */
  SchedulableLimitList?: SchedulableLimit[] | null;
  /** 付费模式 */
  PayMode?: number;
  /** 续费标志 */
  RenewFlag?: number;
  /** 调度器类型 */
  Scheduler?: string | null;
  /** 状态 */
  Status?: number;
  /** 过期时间参数格式：yyyy-MM-dd hh:mm:ss */
  ExpireTime?: string;
  /** 过期时间参数格式：yyyy-MM-dd hh:mm:ss */
  IsolatedTimestamp?: string;
  /** 资源已绑定的标签列表，由标签平台 GetResources 接口实时查询得到 */
  Tags?: CloudTag[] | null;
  /** 资源池形态：SYSTEM（系统）/ USER（用户）/ EXTERNAL_TKE（纳管外部 TKE 集群） */
  ResourcePoolKind?: string;
  /** 纳管外部集群的原始 ID（例如 EMR 实例 ID emr-xxx），仅 EXTERNAL_TKE 等纳管场景有值 */
  ExternalClusterId?: string;
}

/** 资源分区信息 */
declare interface PartitionInfo {
  /** 分区名称 */
  Name?: string;
  /** 分区编码 */
  PartitionCode?: string;
  /** 描述 */
  Description?: string | null;
  /** 状态：11-发货中，1-运行中，2-隔离中，3-已销毁 */
  Status?: number;
  /** 队列数量 */
  QueueCount?: number;
  /** 资源配置（配额） */
  ResourceQuota?: ResourceQuota[] | null;
  /** 各计费项的单 worker/executor 最大可调度资源量列表，用于约束提交作业时可申请的规格上限；仅包含分区已有的非 GPU 计费项，无可返回项时为空数组 */
  SchedulableLimitList?: SchedulableLimit[] | null;
  /** 计费类型：1-包年包月，0-按量计费 */
  PayMode?: number;
  /** 续费标志：0-默认，1-自动续费，2-不自动续费（仅预付费有效）；按量计费分区无该字段 */
  RenewFlag?: number | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
  /** 过期时间 */
  ExpireTime?: string | null;
  /** 资源隔离时间，格式：yyyy-MM-dd HH:mm:ss。仅分区处于隔离中时返回该字段，用于展示分区被隔离后多久会被自动删除；未隔离或已恢复的分区不返回该字段 */
  IsolatedTime?: string | null;
  /** 资源池形态：SYSTEM（系统）/ USER（用户）/ EXTERNAL_TKE（纳管外部 TKE 集群） */
  ResourcePoolKind?: string | null;
  /** 纳管外部集群的原始 ID（例如 EMR 实例 ID emr-xxx），仅 EXTERNAL_TKE 等纳管场景有值 */
  ExternalClusterId?: string | null;
  /** 资源已绑定的标签列表，由标签平台 GetResources 接口实时查询得到；列表场景下仅对当前页分区加载，单分区标签查询失败时降级留空 */
  Tags?: CloudTag[] | null;
}

/** tcc Partition分区定义 */
declare interface Partitioning {
  /** 转换策略 */
  Strategy?: string;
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

/** Workspace 持久化工作目录配置 */
declare interface PersistentWorkDir {
  /** 是否启用持久化工作目录；为空或 false 时沿用 emptyDir 行为 */
  Enabled?: boolean;
  /** 持久化存储类型：COS / CFS */
  Type?: string;
  /** COS Bucket 名称（Type=COS 时必填） */
  Bucket?: string;
  /** CFS 文件系统 ID（Type=CFS 时必填） */
  FileSystemId?: string;
  /** Bucket / 文件系统下的子路径，必须以 '/' 开头且不含 '..' */
  VolumeSubPath?: string;
}

/** MlFlow Server Pod 信息 */
declare interface PodItem {
  /** Pod 名称 */
  PodName?: string;
  /** 命名空间 */
  Namespace?: string;
  /** K8s Pod Phase */
  Phase?: string;
  /** 计算后的状态 */
  Status?: string;
  /** Pod IP */
  PodIp?: string;
  /** 调度节点名 */
  NodeName?: string;
  /** 容器镜像 */
  Image?: string;
  /** CPU 请求 */
  CpuRequest?: string;
  /** CPU 限制 */
  CpuLimit?: string;
  /** 内存请求 */
  MemoryRequest?: string;
  /** 内存限制 */
  MemoryLimit?: string;
  /** 创建时间（epoch millis） */
  CreateTime?: number;
  /** 启动时间（epoch millis） */
  StartTime?: number;
}

/** 权限对象 */
declare interface Policy {
  /** 需要授权的数据库名，填 * 代表当前Catalog下所有数据库。当授权类型为管理员级别时，只允许填 “*”，当授权类型为数据连接级别时只允许填空，其他类型下可以任意指定数据库。 */
  Database: string;
  /** 需要授权的数据源名称，管理员级别下只支持填 * （代表该级别全部资源）；数据源级别和数据库级别鉴权的情况下，只支持填COSDataCatalog或者*；在数据表级别鉴权下可以填写用户自定义数据源。不填情况下默认为DataLakeCatalog。注意：如果是对用户自定义数据源进行鉴权，DLC能够管理的权限是用户接入数据源的时候提供的账户的子集。 */
  Catalog: string;
  /** 需要授权的表名，填 * 代表当前Database有表（TClake场景下暂不支持通配符）。当授权类型为管理员级别时，只允许填“*”，当授权类型为数据连接级别、数据库级别时只允许填空，其他类型下可以任意指定数据表。 */
  Table: string;
  /** 授权的权限操作，对于不同级别的鉴权提供不同操作。管理员权限：ALL，不填默认为ALL；数据连接级鉴权：CREATE；数据库级别鉴权：ALL、CREATE、ALTER、DROP；数据表权限：ALL、SELECT、INSERT、ALTER、DELETE、DROP、UPDATE。注意：在数据表权限下，指定的数据源不为COSDataCatalog的时候，只支持SELECT操作。 */
  Operation: string;
  /** 授权类型，现在支持八种授权类型：ADMIN:管理员级别鉴权 DATASOURCE：数据连接级别鉴权 DATABASE：数据库级别鉴权 TABLE：表级别鉴权 VIEW：视图级别鉴权 FUNCTION：函数级别鉴权 COLUMN：列级别鉴权 ENGINE：数据引擎鉴权。不填默认为管理员级别鉴权。 */
  PolicyType?: string;
  /** 需要授权的函数名，填 * 代表当前Catalog下所有函数。当授权类型为管理员级别时，只允许填“*”，当授权类型为数据连接级别时只允许填空，其他类型下可以任意指定函数。 */
  Function?: string | null;
  /** 需要授权的视图，填 * 代表当前Database下所有视图。当授权类型为管理员级别时，只允许填“*”，当授权类型为数据连接级别、数据库级别时只允许填空，其他类型下可以任意指定视图。 */
  View?: string | null;
  /** 需要授权的列，填 * 代表当前所有列。当授权类型为管理员级别时，只允许填“*” */
  Column?: string | null;
  /** 需要授权的数据引擎，填 * 代表当前所有引擎。当授权类型为管理员级别时，只允许填“*” */
  DataEngine?: string | null;
  /** 用户是否可以进行二次授权。当为true的时候，被授权的用户可以将本次获取的权限再次授权给其他子用户。默认为false */
  ReAuth?: boolean | null;
  /** 权限来源，入参不填。USER：权限来自用户本身；WORKGROUP：权限来自绑定的工作组 */
  Source?: string | null;
  /** 授权模式，入参不填。COMMON：普通模式；SENIOR：高级模式。 */
  Mode?: string | null;
  /** 操作者，入参不填。 */
  Operator?: string | null;
  /** 权限创建的时间，入参不填 */
  CreateTime?: string | null;
  /** 权限所属工作组的ID，只有当该权限的来源为工作组时才会有值。即仅当Source字段的值为WORKGROUP时该字段才有值。 */
  SourceId?: number | null;
  /** 权限所属工作组的名称，只有当该权限的来源为工作组时才会有值。即仅当Source字段的值为WORKGROUP时该字段才有值。 */
  SourceName?: string | null;
  /** 策略ID */
  Id?: number | null;
  /** 引擎类型 */
  EngineGeneration?: string;
  /** 需要授权的Model名，填 * 代表当前Database下所有表。当授权类型为管理员级别时，只允许填“*”，当授权类型为数据连接级别、数据库级别时只允许填空，其他类型下可以任意指定数据表。 */
  Model?: string;
  /** 权限来源是否为管理员 */
  IsAdminPolicy?: boolean;
  /** user和workgroup对应的确定性字符串PolicyId */
  PolicyId?: string;
}

/** 策略集合 */
declare interface Policys {
  /** 策略集合 */
  PolicySet?: Policy[] | null;
  /** 策略总数 */
  TotalCount?: number;
}

/** 后训练资源规格配置 */
declare interface PostTrainingResources {
  /** Head 节点资源规格 */
  Head?: HeadSpecDTO;
  /** Worker 节点资源规格 */
  Worker?: WorkerSpecDTO[];
}

/** tcc PostgreSQL连接信息 */
declare interface PostgreSQLConnection {
  /** IP地址 */
  Ip?: string;
  /** 端口 */
  Port?: string;
  /** 用户名 */
  User?: string;
  /** 密码 */
  Password?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 实例名字 */
  InstanceName?: string;
  /** 网络信息 */
  NetWork?: NetWork;
  /** 数据库 */
  Database?: string;
}

/** Presto监控指标 */
declare interface PrestoMonitorMetrics {
  /** Alluxio本地缓存命中率 */
  LocalCacheHitRate?: number | null;
  /** Fragment缓存命中率 */
  FragmentCacheHitRate?: number | null;
}

/** Prometheus 实例概览 */
declare interface PrometheusInstanceItem {
  /** Prometheus 实例 ID，例如 prom-xxxxxxxx */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 所属 VPC ID */
  VpcId?: string;
  /** 所属子网 ID */
  SubnetId?: string;
  /** 实例状态：1=创建中, 2=运行中, 3=异常, 4=重启中, 5=销毁中, 6=已停机, 7=已删除, 8=欠费停服中, 9=欠费已停服 */
  InstanceStatus?: number;
  /** 是否与 TKE 集群同 VPC；true 会被前置排序 */
  SameVpcWithTke?: boolean;
}

/** 数据库和数据表属性信息 */
declare interface Property {
  /** 属性key名称。 */
  Key: string;
  /** 属性key对应的value。 */
  Value: string;
}

/** python-spark镜像信息。 */
declare interface PythonSparkImage {
  /** spark镜像唯一id */
  SparkImageId?: string;
  /** 集群小版本镜像id */
  ChildImageVersionId?: string;
  /** spark镜像名称 */
  SparkImageVersion?: string;
  /** spark镜像描述信息 */
  Description?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 队列信息 */
declare interface QueueInfo {
  /** 队列ID */
  Id?: number;
  /** 不可变的Code */
  QueueName?: string;
  /** 队列别名（用户可改显示名）；alias 为空时回落为 QueueName */
  Alias?: string;
  /** 资源用量列表 */
  ResourceUsage?: ResourceUsage[] | null;
  /** 队列各资源类型的实时余量（总量 / 已用量 / 可用量）。由 Kueue Prometheus 指标实时计算；监控关闭或查询失败时为 null，字段省略不返回 */
  ResourceQuotas?: QueueResourceQuota[] | null;
  /** 队列描述 */
  Description?: string | null;
  /** 是否为默认队列 */
  IsDefault?: number;
  /** 队列类型：1-独占型，2-共享型 */
  QueueType?: number;
  /** 队列混合计费弹性状态（由队列开关与分区按量身份状态派生）枚举值：NONE：未开通PENDING：已提交开通，等待分区按量身份创建完成ENABLED：已开通，分区按量身份运行中FROZEN：已开通，但分区按量身份非运行中（欠费冻结等），弹性量已清零，恢复前不可扩容 */
  HybridElasticStatus?: string;
  /** 队列级混合弹性上限（CU），开通（HybridElasticEnabled=true）/修改（MaxElasticCu）时指定仅 PENDING / ENABLED / FROZEN 状态的队列返回；未开通（NONE）或已关闭（自然回落中）时省略 */
  MaxElasticCu?: number | null;
}

/** 队列维度单条资源配额数据（含总量、已用量、可用量） */
declare interface QueueResourceQuota {
  /** 资源类型标识。CPU / HM_CPU 类计费项统一映射为 "CU"；GPU 类计费项取卡型简称（如 "T4"、"H20"） */
  ResourceType?: string;
  /** 资源单位。CU 类为 "core"；GPU 类为 "card" */
  Unit?: string;
  /** 配额总量，由 resource_usage 最大值（index 1）× spec 折算得出 */
  Total?: number;
  /** 当前已使用量，计费 spec 口径：队列内业务容器（ray-head/ray-worker）的 Pod limits 之和，经 kube_pod_labels 按 local queue 过滤。依赖 kube_pod_labels 指标采集，未开启时恒为 0 */
  Used?: number;
  /** 可用量（总量 - 已使用量，截断至 0）。当 used 超出 total 时（例如配额尚未生效或数据短暂不一致），返回 0 而非负数 */
  Available?: number;
}

/** tcc RangePartition定义 */
declare interface RangePartition {
  /** 分区名 */
  Name?: string;
  /** 下界 */
  Lower?: Literal;
  /** 上界 */
  Upper?: Literal;
  /** 属性 */
  Properties?: KVPair[];
}

/** tcc RangePartitioning定义 */
declare interface RangePartitioning {
  /** 字段名 */
  FieldName?: string;
  /** 分区信息 */
  Assignments?: RangePartition[];
}

/** tcc ranger连接信息 */
declare interface RangerConnection {
  /** 服务名称 */
  ServiceName?: string;
  /** 服务url */
  ServiceUrl?: string;
  /** 用户名 */
  UserName?: string;
  /** 密码 */
  Password?: string;
}

/** Ray集群实体 */
declare interface RayClusterEntity {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

/** 集群状态历史详情 */
declare interface RayClusterHistory {
  /** 历史记录ID */
  Id?: number;
  /** 集群/数据实验室ID */
  ClusterId?: string;
  /** 集群/数据实验室名称 */
  ClusterName?: string;
  /** 源状态 */
  FromState?: string;
  /** 目标状态 */
  ToState?: string;
  /** 触发事件 */
  Event?: string;
  /** 消息 */
  Message?: string;
  /** 转换时间（毫秒时间戳） */
  TransitionTime?: number;
}

/** Ray 任务事件项 */
declare interface RayJobEventItem {
  /** 事件时间（Unix 时间戳，毫秒） */
  EventTime?: number;
  /** 组件名称，来源于 event.involvedObject.kind */
  Component?: string;
  /** 事件级别，来源于 event.type 的原始值（如 Normal、Warning） */
  Level?: string;
  /** 事件内容，来源于 event.message */
  Message?: string;
  /** 关联的 K8s 对象名称，来源于 event.involvedObject.name */
  InvolvedObjectName?: string;
  /** 事件来源组件，来源于 event.source.component */
  SourceComponent?: string;
  /** 事件原因，来源于 event.reason */
  Reason?: string;
}

/** Ray任务提交实体 */
declare interface RayJobSubmitEntity {
  /** 任务ID */
  Id?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 任务状态 */
  Status?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 任务名称 */
  JobName?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户主账号UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 历史记录链接 */
  HistoryUrl?: string;
  /** 运行时间(ms) */
  RunningTime?: number;
  /** 完成时间 */
  FinishTime?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 失败原因/错误信息 */
  ErrorMessage?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 镜像地址 */
  Image?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 来源配置ID */
  SpecId?: string;
  /** 来源配置名称 */
  SpecName?: string;
  /** 高级参数，JSON 字符串（透传到 Neutrino） */
  AdvancedOptions?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 作业来源（如 RAY_JOB / RAY_SERVE / 平台直提交等） */
  JobSource?: string;
}

/** 推荐的推理高级参数 */
declare interface RecommendedAdvancedParams {
  /** 是否启用 trust_remote_code */
  EnableRemoteCode?: boolean | null;
  /** GPU 显存利用率（百分比，例如 90 表示 90%） */
  GpuMemoryUtilization?: number | null;
  /** Tensor 并行度 */
  TensorParallelSize?: number | null;
  /** Pipeline 并行度 */
  PipelineParallelSize?: number | null;
  /** Data 并行度 */
  DataParallelSize?: number | null;
  /** 推理引擎参数列表 */
  EngineArgs?: RecommendedKeyValue[] | null;
  /** 环境变量列表 */
  EnvVars?: RecommendedKeyValue[] | null;
  /** Ray Actor Options 列表 */
  RayOptions?: RecommendedKeyValue[] | null;
}

/** Key-Value 键值对 */
declare interface RecommendedKeyValue {
  /** 键 */
  Key?: string | null;
  /** 值 */
  Value?: string | null;
}

/** 可售卖地域信息 */
declare interface RegionInfo {
  /** 地域编码，如 ap-chongqing */
  RegionCode?: string;
  /** 地域名称，如 重庆 */
  RegionName?: string;
  /** 地域状态：AVAILABLE-可用，UNAVAILABLE-不可用 */
  Status?: string;
}

/** 注册元信息（携带即注册语义：storageUri 为训练产物根，零拷贝引用） */
declare interface RegisterMeta {
  /** Checkpoint 子路径不能为空 */
  CheckpointSubPath?: string;
  /** 来源训练实例标识（接入方自定义语义，可选） */
  InstanceId?: string;
  /** 接入方扩展键值列表（原样落库，平台不解释） */
  Extras?: KVPair[];
}

/** 副本信息 */
declare interface ReplicaInfo {
  /** 期望副本数 */
  Desired?: number;
  /** 可用（就绪）副本数 */
  Available?: number;
}

/** 数据治理资源配置项 */
declare interface ResourceConf {
  /** 当为TCLake优化资源时，优化任务的并行度 */
  Parallelism?: number;
}

/** 资源配置响应 */
declare interface ResourceConfig {
  /** 模板ID */
  Id?: string;
  /** 模板名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 模板类型(ray,spark) */
  Type?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
}

/** 数据优化资源信息结构 */
declare interface ResourceInfo {
  /** 归属类型 */
  AttributionType?: string;
  /** 资源类型 */
  ResourceType?: string;
  /** 引擎名称 */
  Name?: string;
  /** 如资源类型为spark-sql 取值为Name, 如为spark-batch 取值为session app_name */
  Instance?: string;
  /** 亲和性 */
  Favor?: FavorInfo[] | null;
  /** 状态 */
  Status?: number;
  /** 标准引擎资源组信息 */
  ResourceGroupName?: string;
  /** 资源配置信息 */
  ResourceConf?: ResourceConf;
}

/** 资源配额 */
declare interface ResourceQuota {
  /** 可售卖资源规格 */
  ResourceSpec?: ResourceSpec;
  /** 配额数量请注意，CPU类型计费项为32的整数倍，GPU类型计费项为1的整数倍。 */
  Quota?: number;
}

/** 可售卖资源规格信息 */
declare interface ResourceSaleInfo {
  /** 可售卖资源规格 */
  ResourceSpec?: ResourceSpec;
  /** 规格步长 */
  Step?: number | null;
  /** 最大资源数量，仅GU有值 */
  MaxSpec?: number | null;
  /** 库存情况，对当前地域该计费项实时可新增数量的分级预估。取值复用 BcpConstants 库存状态常量：EnoughStock：余量充足NormalStock：余量正常UnderStock：余量紧张WithoutStock：无库存该值为底层提供的预估值，不代表保证可发货量，仅用于展示库存概况。当请求 Region 与资源池地域不一致、cold-start 缓存未 ready、或该计费项在快照中缺失时返回 null。 */
  StatusCategory?: string | null;
}

/** 资源规格 */
declare interface ResourceSpec {
  /** 资源包类型 */
  ResourceType?: string;
  /** 机型，例如X40/T20，仅GU有值 */
  InstanceType?: string | null;
  /** 四层计费项枚举值：sv_dlc_standard_cu_standard_cu： 标准型cpu，最小单位32sv_dlc_high_memory_cu_high_memory_cu： 高内存型cpu，最小单位32sv_dlc_gn7_gn75xlarge80： T4，最小单位1sv_dlc_gn10xp_gn10xp2xlarge40： V100，最小单位1若您想要了解更多的计费规格和产品细节，欢迎联系我们。 */
  BillingItem?: string;
  /** 规格描述 */
  SpecDesc?: string;
  /** 规格，格式为 {gpu}:{cpu}:{mem}:{vram} */
  Spec?: string;
  /** GPU类型 */
  GpuType?: string | null;
  /** 单个物理节点上该计费项对应的最大 GPU 卡数，CPU / HM_CPU 恒为 0 */
  MaxCardPerNode?: number;
}

/** 资源用量信息，描述某种资源类型的用量范围 */
declare interface ResourceUsage {
  /** 资源规格 */
  ResourceSpec?: ResourceSpec;
  /** 最小用量 */
  Min?: number;
  /** 最大用量 */
  Max?: number;
}

/** 结果集列定义（DescribeJobResult.Columns 的元素）. */
declare interface ResultColumn {
  /** 列名。 */
  Name?: string;
  /** 列数据类型（如 int / string）。 */
  DataType?: string;
  /** 列注释。 */
  Comment?: string;
  /** 是否可为 NULL。 */
  Nullable?: boolean;
}

/** 结果集单行数据（DescribeJobResult.Rows 的元素）. */
declare interface ResultRow {
  /** 本行的单元格值列表，与 SchemaJson 列定义顺序一一对应；NULL 值以 null 表示. */
  Values?: string[];
}

/** SQL查询任务 */
declare interface SQLTask {
  /** base64加密后的SQL语句 */
  SQL: string;
  /** 任务的配置信息 */
  Config?: KVPair[];
}

/** 计费项最大可调度限制 */
declare interface SchedulableLimit {
  /** 四层计费项，与 ResourceQuota[].ResourceSpec.BillingItem 同值 */
  BillingItem?: string;
  /** 该计费项下单 worker/executor 可申请的最大可调度资源量，单位随计费项资源类型：CPU 计费项为 CU 数，GPU 计费项为 GU（卡）数 */
  MaxSchedulableUnits?: number;
}

/** 引擎资源弹性伸缩策略 */
declare interface ScheduleElasticityConf {
  /** 是否开启弹性伸缩：true/false */
  ScheduledElasticityEnabled?: boolean;
  /** 调度类型：ONCE（一次性调度），DAILY（每日调度），WEEKLY（每周调度），MONTHLY（每月调度） */
  ScheduleType?: string;
  /** 调度日期：WEEKLY传：1~7； MONTHLY传:1~31；其它类型不传 */
  ScheduleDays?: number[];
  /** 调度时区 */
  TimeZone?: string;
  /** 弹性伸缩计划 */
  ElasticPlans?: ElasticPlan[];
}

/** script实例。 */
declare interface Script {
  /** 脚本Id，长度36字节。 */
  ScriptId?: string;
  /** 脚本名称，长度0-25。 */
  ScriptName?: string;
  /** 脚本描述，长度0-50。 */
  ScriptDesc?: string | null;
  /** 默认关联数据库。 */
  DatabaseName?: string;
  /** SQL描述，长度0-10000。 */
  SQLStatement?: string | null;
  /** 更新时间戳， 单位：ms。 */
  UpdateTime?: number;
}

/** 服务监控指标 */
declare interface ServiceMetricsItem {
  /** 服务 UID，服务唯一标识 */
  ServiceId?: string;
  /** 服务显示名称 */
  ServiceName?: string;
  /** 服务状态 */
  Status?: string;
  /** 推理引擎 */
  Engine?: string;
  /** 模型名称 */
  ModelName?: string;
  /** OpenAI 兼容的模型标识符 */
  ModelIdentifier?: string;
  /** 副本信息 */
  Replicas?: ReplicaInfo;
  /** 监控指标数据 */
  Metrics?: MetricsData;
}

/** Spark批作业集群Session资源配置模板； */
declare interface SessionResourceTemplate {
  /** driver规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  DriverSize?: string;
  /** executor规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  ExecutorSize?: string;
  /** 指定executor数量，最小值为1，最大值小于集群规格 */
  ExecutorNums?: number;
  /** 指定executor max数量（动态配置场景下），最小值为1，最大值小于集群规格（当ExecutorMaxNumbers小于ExecutorNums时，改值设定为ExecutorNums） */
  ExecutorMaxNumbers?: number;
  /** 运行时参数 */
  RunningTimeParameters?: DataEngineConfigPair[];
}

/** 共享挂载文件/目录项 */
declare interface SharedMountFileItem {
  /** 文件或目录名 */
  Name?: string;
  /** 类型：file / directory */
  Type?: string;
  /** 文件大小（字节，仅 Type=file 时有值） */
  Size?: number;
  /** 最后修改时间（毫秒时间戳，仅 Type=file 时有值） */
  LastModified?: number;
  /** 相对 MountPath 的完整路径 */
  Path?: string;
  /** Checkpoint 训练指标（仅 checkpoint 目录且 snapshot 存在时有值） */
  Metrics?: CheckpointMetrics;
}

/** tcc SingleFieldPartitioning定义 */
declare interface SingleFieldPartitioning {
  /** 分区字段 */
  FieldName?: string;
}

/** 混合表中，change表的数据保存时间，单位为天 */
declare interface SmartOptimizerChangeTablePolicy {
  /** change表的数据保存时间，单位为天 */
  DataRetentionTime?: number;
}

/** SmartOptimizerIndexPolicy */
declare interface SmartOptimizerIndexPolicy {
  /** 开启索引 */
  IndexEnable?: string;
}

/** SmartOptimizerLifecyclePolicy */
declare interface SmartOptimizerLifecyclePolicy {
  /** 生命周期启用 */
  LifecycleEnable?: string;
  /** 过期时间 */
  Expiration?: number;
  /** 是否删表，该字段废弃已使用，用TableExpiration策略替代 */
  DropTable?: boolean;
  /** 过期字段 */
  ExpiredField?: string;
  /** 过期字段格式 */
  ExpiredFieldFormat?: string;
}

/** SmartOptimizerPolicy */
declare interface SmartOptimizerPolicy {
  /** 是否继承 */
  Inherit?: string;
  /** 数据治理资源 */
  Resources?: ResourceInfo[] | null;
  /** 数据重写策略 */
  Written?: SmartOptimizerWrittenPolicy | null;
  /** 数据过期策略 */
  Lifecycle?: SmartOptimizerLifecyclePolicy | null;
  /** SmartOptimizerIndexPolicy */
  Index?: SmartOptimizerIndexPolicy | null;
  /** SmartOptimizerChangeTablePolicy */
  ChangeTable?: SmartOptimizerChangeTablePolicy | null;
  /** 表过期策略 */
  TableExpiration?: TableExpirationPolicy;
}

/** SmartOptimizerWrittenPolicy */
declare interface SmartOptimizerWrittenPolicy {
  /** none/enable/disable/default */
  WrittenEnable?: string;
  /** 用户自定义高级参数 */
  AdvancePolicy?: WrittenAdvancePolicy | null;
}

/** SmartPolicyRequest */
declare interface SmartPolicy {
  /** 基础信息 */
  BaseInfo?: SmartPolicyBaseInfo | null;
  /** 策略描述 */
  Policy?: SmartOptimizerPolicy | null;
}

/** SmartPolicyBaseInfo */
declare interface SmartPolicyBaseInfo {
  /** 用户uin */
  Uin: string;
  /** Catalog/Database/Table */
  PolicyType?: string;
  /** Catalog名称 */
  Catalog?: string;
  /** 数据库名称 */
  Database?: string;
  /** 表名称 */
  Table?: string;
  /** 用户appid */
  AppId?: string;
}

/** 排序结构 */
declare interface Sort {
  /** 排序字段 */
  Field: string;
  /** 是否按照ASC排序，否则DESC排序 */
  Asc: boolean;
}

/** 排序字段定义 */
declare interface SortField {
  /** 排序字段名，对应实体属性名（驼峰命名） */
  Field?: string;
  /** 排序方向：ASC（升序）或DESC（降序），默认ASC */
  Order?: string;
}

/** 合并策略sort类型的规则定义 */
declare interface SortOrder {
  /** sort的数据表列名称 */
  Column?: string;
  /** 按照升序或者降序进行排序 */
  SortDirection?: string;
  /** null值放在开头或者末尾 */
  NullOrder?: string;
}

/** spark作业详情。 */
declare interface SparkJobInfo {
  /** spark作业ID */
  JobId?: string;
  /** spark作业名 */
  JobName?: string;
  /** spark作业类型，可去1或者2，1表示batch作业， 2表示streaming作业 */
  JobType?: number;
  /** 引擎名 */
  DataEngine?: string;
  /** 该字段已下线，请使用字段Datasource */
  Eni?: string;
  /** 程序包是否本地上传，cos或者lakefs */
  IsLocal?: string;
  /** 程序包路径 */
  JobFile?: string;
  /** 角色ID */
  RoleArn?: number;
  /** spark作业运行主类 */
  MainClass?: string;
  /** 命令行参数，spark作业命令行参数，空格分隔 */
  CmdArgs?: string;
  /** spark原生配置，换行符分隔 */
  JobConf?: string;
  /** 依赖jars是否本地上传，cos或者lakefs */
  IsLocalJars?: string;
  /** spark作业依赖jars，逗号分隔 */
  JobJars?: string;
  /** 依赖文件是否本地上传，cos或者lakefs */
  IsLocalFiles?: string;
  /** spark作业依赖文件，逗号分隔 */
  JobFiles?: string;
  /** spark作业driver资源大小 */
  JobDriverSize?: string;
  /** spark作业executor资源大小 */
  JobExecutorSize?: string;
  /** spark作业executor个数 */
  JobExecutorNums?: number;
  /** spark流任务最大重试次数 */
  JobMaxAttempts?: number;
  /** spark作业创建者 */
  JobCreator?: string;
  /** spark作业创建时间 */
  JobCreateTime?: number;
  /** spark作业更新时间 */
  JobUpdateTime?: number;
  /** spark作业最近任务ID */
  CurrentTaskId?: string;
  /** spark作业最近运行状态，初始化：0，运行中：1，成功：2，数据写入中： 3， 排队中： 4， 失败： -1， 已删除： -3，已过期： -5 */
  JobStatus?: number;
  /** spark流作业统计 */
  StreamingStat?: StreamingStatistics | null;
  /** 数据源名 */
  DataSource?: string | null;
  /** pyspark：依赖上传方式，1、cos；2、lakefs（控制台使用，该方式不支持直接接口调用） */
  IsLocalPythonFiles?: string | null;
  /** 注：该返回值已废弃 */
  AppPythonFiles?: string | null;
  /** archives：依赖上传方式，1、cos；2、lakefs（控制台使用，该方式不支持直接接口调用） */
  IsLocalArchives?: string | null;
  /** archives：依赖资源 */
  JobArchives?: string | null;
  /** Spark Image 版本 */
  SparkImage?: string | null;
  /** pyspark：python依赖, 除py文件外，还支持zip/egg等归档格式，多文件以逗号分隔 */
  JobPythonFiles?: string | null;
  /** 当前job正在运行或准备运行的任务个数 */
  TaskNum?: number | null;
  /** 引擎状态：-100（默认：未知状态），-2~11：引擎正常状态； */
  DataEngineStatus?: number | null;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于JobExecutorNums */
  JobExecutorMaxNumbers?: number | null;
  /** 镜像版本 */
  SparkImageVersion?: string | null;
  /** 查询脚本关联id */
  SessionId?: string | null;
  /** spark_emr_livy */
  DataEngineClusterType?: string | null;
  /** Spark 3.2-EMR */
  DataEngineImageVersion?: string | null;
  /** 任务资源配置是否继承集群模板，0（默认）不继承，1：继承 */
  IsInherit?: number | null;
  /** 是否使用session脚本的sql运行任务：false：否，true：是 */
  IsSessionStarted?: boolean | null;
  /** 引擎详细类型：SparkSQL、PrestoSQL、SparkBatch、StandardSpark、StandardPresto */
  EngineTypeDetail?: string | null;
  /** 标准引擎依赖包 */
  DependencyPackages?: DependencyPackage[];
  /** 作业运行鉴权身份 */
  RunAsIdentity?: string;
}

/** Spark 集群资源规格（CU 维度），Spec.Spark 平铺字段载体。 */
declare interface SparkJobSpec {
  /** Driver 资源规格（CU 数）. */
  DriverCU?: number;
  /** Executor 资源规格（CU 数）. */
  ExecutorCU?: number;
  /** Executor 实例数量（弹性伸缩关闭时的固定数量）. */
  ExecutorNum?: number;
  /** 是否开启弹性扩缩容. */
  DynamicAllocation?: boolean;
  /** 弹性扩缩容最小 Executor 数. */
  MinExecutors?: number;
  /** 弹性扩缩容最大 Executor 数. */
  MaxExecutors?: number;
}

/** Spark监控数据 */
declare interface SparkMonitorMetrics {
  /** shuffle写溢出到COS数据量，单位：byte */
  ShuffleWriteBytesCos?: number | null;
  /** shuffle写数据量，单位：byte */
  ShuffleWriteBytesTotal?: number | null;
}

/** SparkSQL批任务运行日志 */
declare interface SparkSessionBatchLog {
  /** 日志步骤：BEG/CS/DS/DSS/DSF/FINF/RTO/CANCEL/CT/DT/DTS/DTF/FINT/EXCE */
  Step?: string;
  /** 时间 */
  Time?: string;
  /** 日志提示 */
  Message?: string;
  /** 日志操作 */
  Operate?: SparkSessionBatchLogOperate[] | null;
}

/** SparkSQL批任务日志操作信息。 */
declare interface SparkSessionBatchLogOperate {
  /** 操作提示 */
  Text?: string;
  /** 操作类型：COPY、LOG、UI、RESULT、List、TAB */
  Operate?: string;
  /** 补充信息：如：taskid、sessionid、sparkui等 */
  Supplement?: KVPair[] | null;
}

/** spark session详细信息 */
declare interface SparkSessionInfo {
  /** spark session id */
  SparkSessionId?: string;
  /** spark session名称 */
  SparkSessionName?: string;
  /** 资源组id */
  ResourceGroupId?: string;
  /** engine session id */
  EngineSessionId?: string;
  /** engine sessionname */
  EngineSessionName?: string;
  /** 自动销毁时间 */
  IdleTimeoutMin?: number;
  /** driver规格 */
  DriverSpec?: string;
  /** executor规格 */
  ExecutorSpec?: string;
  /** executor最小数量 */
  ExecutorNumMin?: number;
  /** executor最大数量 */
  ExecutorNumMax?: number;
  /** 总规格最小 */
  TotalSpecMin?: number;
  /** 总规格最大 */
  TotalSpecMax?: number;
  /** 状态，STARTING、RUNNING、TERMINATED */
  State?: string;
  /** 应用 ID */
  ApplicationId?: string;
  /** 应用启动时间 */
  ApplicationStartTime?: number;
}

/** 作业资源规格（跨引擎平铺载体；字段须与请求 MajorType 匹配）。 */
declare interface Spec {
  /** SPARK 资源规格（CU 维度）；MajorType=SPARK 时必填，其余引擎字段须为空。 */
  Spark?: SparkJobSpec | null;
}

/** 节点规格信息 */
declare interface SpecInfo {
  /** 规格名称 */
  Name?: string | null;
  /** 当前规格的cu数 */
  Cu?: number | null;
  /** 当前规格的cpu数 */
  Cpu?: number | null;
  /** 当前规格的内存数，单位G */
  Memory?: number | null;
}

/** 标准引擎资源组，配置相关信息 */
declare interface StandardEngineResourceGroupConfigInfo {
  /** 引擎资源组 ID */
  ResourceGroupId?: string;
  /** 引擎ID */
  DataEngineId?: string;
  /** 资源组静态参数，需要重启资源组生效 */
  StaticConfigPairs?: EngineResourceGroupConfigPair[];
  /** 资源组动态参数，下一个任务生效。 */
  DynamicConfigPairs?: EngineResourceGroupConfigPair[];
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
}

/** 用户标准引擎资源组信息 */
declare interface StandardEngineResourceGroupInfo {
  /** 标准引擎资源组ID */
  EngineResourceGroupId?: string;
  /** 标准引擎资源组名称，支持1-50个英文、汉字、数字、连接线-或下划线_ */
  EngineResourceGroupName?: string;
  /** 创建者 */
  Creator?: string;
  /** 资源组 状态，-1--删除、0--启动中、2--运行、3--暂停、4--暂停中、7--切换引擎中、8--配置修改中。9--资源组重启中，10--因为变配导致资源组启动、11--因为隔离导致资源组挂起、12- 资源配置下发中、 13-接入点隔离导致资源组挂起中 */
  ResourceGroupState?: number;
  /** 自动启动，（任务提交自动拉起资源组）0-自动启动，1-不自动启动 */
  AutoLaunch?: number;
  /** 自动挂起资源组。0-自动挂起，1-不自动挂起 */
  AutoPause?: number;
  /** 自动挂起时间，单位分钟，取值范围在1-999（在无任务AutoPauseTime后，资源组自动挂起） */
  AutoPauseTime?: number;
  /** driver的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  DriverCuSpec?: string;
  /** executor的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  ExecutorCuSpec?: string;
  /** 任务并发数 */
  MaxConcurrency?: number;
  /** executor最小数量， */
  MinExecutorNums?: number;
  /** executor最大数量， */
  MaxExecutorNums?: number;
  /** 创建时间戳 */
  CreateTime?: number;
  /** 更新时间戳 */
  UpdateTime?: number;
  /** 是否待重启，作为有资源参数，静态参数修改未重启生效的标识；0-- 不需要重启、1--因为资源参数待重启、2--因静态参数重启、3--因资源和静态参数而待重启、4--因网络配置而待重启、5--因网络配置和资源配置而待重启、6--因网络配置和静态参数而待重启、7--因网络配置，资源参数和静态参数而待重启、 */
  NeedRestart?: number;
  /** 绑定的引擎名称 */
  DataEngineName?: string;
  /** 绑定的引擎ID */
  DataEngineId?: string;
  /** 绑定的引擎状态 */
  DataEngineState?: number | null;
  /** 接入点ID */
  AccessPointId?: string | null;
  /** 接入点名称 */
  AccessPointName?: string | null;
  /** 接入点状态 */
  AccessPointState?: number | null;
  /** 资源组类型，console/ default */
  ResourceGroupType?: string | null;
  /** 引擎网络ID */
  EngineNetworkId?: string | null;
  /** 网络配置名称 */
  NetworkConfigNames?: string[] | null;
  /** AI类型资源组的框架类型 */
  FrameType?: string | null;
  /** AI类型资源组的镜像类型，内置：bulit-in，自定义：custom */
  ImageType?: string | null;
  /** 镜像名称 */
  ImageName?: string | null;
  /** 镜像id */
  ImageVersion?: string | null;
  /** AI资源组的可用资源上限 */
  Size?: number | null;
  /** 是否是默认资源组 */
  IsDefault?: boolean | null;
  /** 资源组场景 */
  ResourceGroupScene?: string | null;
  /** python类型资源组python单机节点资源上限，该值要小于资源组的资源上限.small:1cu medium:2cu large:4cu xlarge:8cu 4xlarge:16cu 8xlarge:32cu 16xlarge:64cu，如果是高内存型资源，在类型前面加上m. */
  PythonCuSpec?: string | null;
  /** Spark类型资源组资源配置模式，fast：快速模式，custom：自定义模式 */
  SparkSpecMode?: string | null;
  /** Spark类型资源组资源上限 */
  SparkSize?: number | null;
  /** Spark类型资源组资源最小值 */
  SparkMinSize?: number | null;
  /** 自定义镜像容器镜像服务domain 名称 */
  PublicDomain?: string;
  /** 自定义镜像容器镜像服务tcr实例id */
  RegistryId?: string;
  /** 容器镜像服务tcr所在地域 */
  RegionName?: string;
  /** 资源组启动耗时 */
  LaunchTime?: string;
}

/** statement信息 */
declare interface StatementInformation {
  /** SQL任务唯一ID */
  TaskId?: string;
  /** SQL内容 */
  SQL?: string;
}

/** notebook session statement输出信息。 */
declare interface StatementOutput {
  /** 执行总数 */
  ExecutionCount?: number;
  /** Statement数据 */
  Data?: KVPair[] | null;
  /** Statement状态:ok,error */
  Status?: string;
  /** 错误名称 */
  ErrorName?: string;
  /** 错误类型 */
  ErrorValue?: string | null;
  /** 错误堆栈信息 */
  ErrorMessage?: string[] | null;
  /** SQL类型任务结果返回 */
  SQLResult?: string;
}

/** spark流任务统计信息 */
declare interface StreamingStatistics {
  /** 任务开始时间 */
  StartTime: string;
  /** 数据接收器数 */
  Receivers: number;
  /** 运行中的接收器数 */
  NumActiveReceivers: number;
  /** 不活跃的接收器数 */
  NumInactiveReceivers: number;
  /** 运行中的批数 */
  NumActiveBatches: number;
  /** 待处理的批数 */
  NumRetainedCompletedBatches: number;
  /** 已完成的批数 */
  NumTotalCompletedBatches: number;
  /** 平均输入速率 */
  AverageInputRate: number;
  /** 平均等待时长 */
  AverageSchedulingDelay: number;
  /** 平均处理时长 */
  AverageProcessingTime: number;
  /** 平均延时 */
  AverageTotalDelay: number;
}

/** Doris数据源详细信息 */
declare interface TCHouseD {
  /** 数据源实例的唯一ID */
  InstanceId?: string;
  /** 数据源名称 */
  InstanceName?: string;
  /** 数据源的JDBC */
  JdbcUrl?: string;
  /** 用于访问数据源的用户 */
  User?: string;
  /** 数据源访问密码，需要base64编码 */
  Password?: string;
  /** 数据源的VPC和子网信息 */
  Location?: DatasourceConnectionLocation | null;
  /** 默认数据库名 */
  DbName?: string;
  /** 访问信息 */
  AccessInfo?: string;
}

/** TCHouseP 结构 */
declare interface TCHousePInfo {
  /** 实例id */
  InstanceId?: string | null;
  /** 实例名称 */
  InstanceName?: string | null;
  /** JdbcUrl */
  JdbcUrl?: string | null;
  /** 用户名 */
  User?: string | null;
  /** 密码 */
  Password?: string | null;
  /** 地址 */
  Location?: DatasourceConnectionLocation | null;
  /** 数据库名称 */
  DbName?: string | null;
  /** 地址信息 */
  AccessInfo?: string | null;
}

/** 表字段描述信息 */
declare interface TColumn {
  /** 字段名称 */
  Name: string;
  /** 字段类型 */
  Type: string;
  /** 字段描述 */
  Comment?: string;
  /** 字段默认值 */
  Default?: string;
  /** 字段是否是非空 */
  NotNull?: boolean;
  /** 表示整个 numeric 的长度,取值1-38 */
  Precision?: number;
  /** 表示小数部分的长度Scale小于Precision */
  Scale?: number;
  /** 字段位置，小的在前 */
  Position?: number;
  /** 是否为分区字段 */
  IsPartition?: boolean;
}

/** 表分区字段信息 */
declare interface TPartition {
  /** 字段名称 */
  Name: string;
  /** 字段类型 */
  Type?: string;
  /** 字段描述 */
  Comment?: string;
  /** 分区类型（已废弃） */
  PartitionType?: string;
  /** 分区格式（已废弃） */
  PartitionFormat?: string;
  /** 分区分隔数（已废弃） */
  PartitionDot?: number;
  /** 分区转换策略 */
  Transform?: string;
  /** 策略参数 */
  TransformArgs?: string[];
}

/** 数据表配置信息 */
declare interface TableBaseInfo {
  /** 该数据表所属数据库名字 */
  DatabaseName: string;
  /** 数据表名字 */
  TableName: string;
  /** 该数据表所属数据源名字 */
  DatasourceConnectionName?: string;
  /** 该数据表备注 */
  TableComment?: string | null;
  /** 具体类型，表or视图 */
  Type?: string;
  /** 数据格式类型，hive，iceberg等 */
  TableFormat?: string;
  /** 建表用户昵称 */
  UserAlias?: string;
  /** 建表用户ID */
  UserSubUin?: string;
  /** 数据治理配置项 */
  GovernPolicy?: DataGovernPolicy | null;
  /** 库数据治理是否关闭，关闭：true，开启：false */
  DbGovernPolicyIsDisable?: string | null;
  /** 智能数据治理配置项 */
  SmartPolicy?: SmartPolicy | null;
  /** T-ICEBERG表的主键 */
  PrimaryKeys?: string[] | null;
}

/** 表过期策略 */
declare interface TableExpirationPolicy {
  /** 是否启用策略 */
  Enabled: boolean;
  /** 表过期时间，单位：天 */
  Expiration: number;
}

/** 返回数据表的相关信息。 */
declare interface TableInfo {
  /** 数据表配置信息。 */
  TableBaseInfo: TableBaseInfo;
  /** 数据表格式。每次入参可选如下其一的KV结构，[TextFile，CSV，Json, Parquet, ORC, AVRD]。 */
  DataFormat: DataFormat;
  /** 数据表列信息。 */
  Columns: Column[];
  /** 数据表分块信息。 */
  Partitions: Partition[];
  /** 数据存储路径。当前仅支持cos路径，格式如下：cosn://bucket-name/filepath。 */
  Location: string;
}

/** 查询表信息对象 */
declare interface TableResponseInfo {
  /** 数据表基本信息。 */
  TableBaseInfo?: TableBaseInfo;
  /** 数据表列信息。 */
  Columns?: Column[] | null;
  /** 数据表分块信息。 */
  Partitions?: Partition[] | null;
  /** 数据存储路径。 */
  Location?: string;
  /** 数据表属性信息。 */
  Properties?: Property[] | null;
  /** 数据表更新时间, 单位: ms。 */
  ModifiedTime?: string;
  /** 数据表创建时间,单位: ms。 */
  CreateTime?: string;
  /** 数据格式。 */
  InputFormat?: string;
  /** 数据表存储大小（单位：Byte） */
  StorageSize?: number;
  /** 数据表行数 */
  RecordCount?: number;
  /** xxxx */
  MapMaterializedViewName?: string;
  /** 访问热点 */
  HeatValue?: number;
  /** InputFormat的缩写 */
  InputFormatShort?: string;
}

/** 标签 */
declare interface Tag {
  /** 标签键 */
  TagKey?: string;
  /** 标签值 */
  TagValue?: string;
}

/** 标签对信息 */
declare interface TagInfo {
  /** 标签键 */
  TagKey?: string;
  /** 标签值 */
  TagValue?: string;
}

/** 任务类型，任务如SQL查询等。 */
declare interface Task {
  /** SQL查询任务 */
  SQLTask?: SQLTask;
  /** Spark SQL查询任务 */
  SparkSQLTask?: SQLTask;
}

/** 任务实例。 */
declare interface TaskFullRespInfo {
  /** 任务所属Database的名称。 */
  DatabaseName?: string;
  /** 任务数据量。 */
  DataAmount?: number;
  /** 任务Id。 */
  Id?: string;
  /** 计算耗时，单位： ms */
  UsedTime?: number;
  /** 任务输出路径。 */
  OutputPath?: string;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务状态：0 初始化， 1 执行中， 2 执行成功，3 数据写入中，4 排队中。-1 执行失败，-3 已取消。 */
  State?: number;
  /** 任务SQL类型，DDL|DML等 */
  SQLType?: string;
  /** 任务SQL语句 */
  SQL?: string;
  /** 结果是否过期。 */
  ResultExpired?: boolean;
  /** 数据影响统计信息。 */
  RowAffectInfo?: string;
  /** 任务结果数据表。 */
  DataSet?: string | null;
  /** 失败信息, 例如：errorMessage。该字段已废弃。 */
  Error?: string;
  /** 任务执行进度num/100(%) */
  Percentage?: number;
  /** 任务执行输出信息。 */
  OutputMessage?: string;
  /** 执行SQL的引擎类型 */
  TaskType?: string;
  /** 任务进度明细 */
  ProgressDetail?: string | null;
  /** 任务结束时间 */
  UpdateTime?: string | null;
  /** 计算资源id */
  DataEngineId?: string | null;
  /** 执行sql的子uin */
  OperateUin?: string | null;
  /** 计算资源名字 */
  DataEngineName?: string | null;
  /** 导入类型是本地导入还是cos */
  InputType?: string | null;
  /** 导入配置 */
  InputConf?: string | null;
  /** 数据条数 */
  DataNumber?: number | null;
  /** 查询数据能不能下载 */
  CanDownload?: boolean | null;
  /** 用户别名 */
  UserAlias?: string | null;
  /** spark应用作业名 */
  SparkJobName?: string | null;
  /** spark应用作业Id */
  SparkJobId?: string | null;
  /** spark应用入口jar文件 */
  SparkJobFile?: string | null;
  /** spark ui url */
  UiUrl?: string | null;
  /** 任务耗时，单位： ms */
  TotalTime?: number | null;
  /** spark app job执行task的程序入口参数 */
  CmdArgs?: string | null;
  /** 集群镜像大版本名称 */
  ImageVersion?: string | null;
  /** driver规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  DriverSize?: string | null;
  /** executor规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  ExecutorSize?: string | null;
  /** 指定executor数量，最小值为1，最大值小于集群规格 */
  ExecutorNums?: number | null;
  /** 指定executor max数量（动态配置场景下），最小值为1，最大值小于集群规格（当ExecutorMaxNumbers小于ExecutorNums时，改值设定为ExecutorNums） */
  ExecutorMaxNumbers?: number | null;
  /** 任务公共指标数据 */
  CommonMetrics?: CommonMetrics | null;
  /** spark任务指标数据 */
  SparkMonitorMetrics?: SparkMonitorMetrics | null;
  /** presto任务指标数据 */
  PrestoMonitorMetrics?: PrestoMonitorMetrics | null;
  /** 结果文件格式：默认为csv */
  ResultFormat?: string | null;
  /** 引擎类型，SparkSQL：SparkSQL 引擎；SparkBatch：Spark作业引擎；PrestoSQL：Presto引擎 */
  EngineTypeDetail?: string | null;
  /** spark引擎资源组名称 */
  ResourceGroupName?: string | null;
  /** 任务来源信息,如thirdPartyApi,dataExploration, sparkAppTask等 */
  Source?: string;
  /** 子渠道信息，一般由第三方调用定义 */
  SourceExtra?: string;
  /** 创建人uin */
  CreatorUin?: string;
  /** 创建人名字 */
  CreatorAlias?: string;
  /** 引擎参数 */
  CustomizedConf?: string;
  /** 单位秒，累计 CPU* 秒 ( 累计 CPU * 时 = 累计 CPU* 秒/ 3600)，统计参与计算所用 Spark Executor 每个 core 的 CPU 执行时长总和示例值：4329 */
  TaskTimeSum?: number;
  /** 引擎执行时间 */
  StageStartTime?: number;
  /** 数据扫描条数 */
  InputRecordsSum?: number;
  /** 健康状态 */
  AnalysisStatusType?: number;
  /** 输出总行数 */
  OutputRecordsSum?: number;
  /** 输出总大小 */
  OutputBytesSum?: number;
  /** 输出文件个数 */
  OutputFilesNum?: number;
  /** 输出小文件个数 */
  OutputSmallFilesNum?: number;
  /** 数据shuffle行数 */
  ShuffleReadRecordsSum?: number;
  /** 数据shuffle大小 */
  ShuffleReadBytesSum?: number;
  /** spark作业id */
  SparkAppId?: string;
  /** 任务大类，DLC2.0中任务区分为两大类，sql任务和作业任务 */
  TaskCategory?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 引擎类型，用做任务详情页跳转引擎tab */
  EngineType?: string;
  /** 引擎是否支持洞察数据采集 */
  EngineHasListenerConfig?: boolean;
  /** spark引擎资源组id */
  ResourceGroupId?: string;
  /** 任务计算耗时 */
  JobTimeSum?: number;
  /** 任务启动耗时 */
  LaunchTime?: string;
  /** Gpu Driver 规格 */
  GpuDriverSize?: number;
  /** Gpu Executor 规格 */
  GpuExecutorSize?: number;
  /** ShuffleWrite数据量 */
  ShuffleWriteBytesSum?: number;
  /** 活跃core */
  ActiveCore?: number;
  /** 排队时间单位：毫秒 */
  QueueTime?: number;
  /** 资源组类型 */
  ResourceGroupType?: string;
  /** 任务标签参数格式：任意字符串 */
  Tag?: string;
}

/** 任务监控信息 */
declare interface TaskMonitorInfo {
  /** 任务id */
  TaskId?: string;
  /** 引擎名称 */
  HouseName?: string;
  /** sql语句 */
  QuerySQL?: string;
  /** 任务时间 */
  CreateTime?: string;
  /** 执行时间 */
  UsedTime?: string;
  /** 数据扫描量 */
  DataAmount?: string;
  /** 指标信息 */
  QueryStats?: string;
}

/** 各模型类型对应的可选任务列表 */
declare interface TaskOptions {
  /** 模型类型 */
  ModelType?: string;
  /** 任务场景 */
  Tasks?: string[];
}

/** 任务实例。 */
declare interface TaskResponseInfo {
  /** 任务所属Database的名称。 */
  DatabaseName?: string;
  /** 任务数据量。 */
  DataAmount?: number;
  /** 任务Id。 */
  Id?: string;
  /** 计算耗时，单位： ms */
  UsedTime?: number;
  /** 任务输出路径。 */
  OutputPath?: string;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务状态：0 初始化， 1 执行中， 2 执行成功，3 数据写入中，4 排队中。-1 执行失败，-3 已取消。 */
  State?: number;
  /** 任务SQL类型，DDL|DML等 */
  SQLType?: string;
  /** 任务SQL语句 */
  SQL?: string;
  /** 结果是否过期。 */
  ResultExpired?: boolean;
  /** 数据影响统计信息。 */
  RowAffectInfo?: string;
  /** 任务结果数据表。 */
  DataSet?: string;
  /** 失败信息, 例如：errorMessage。该字段已废弃。 */
  Error?: string;
  /** 任务执行进度num/100(%) */
  Percentage?: number;
  /** 任务执行输出信息。 */
  OutputMessage?: string;
  /** 执行SQL的引擎类型 */
  TaskType?: string;
  /** 任务进度明细 */
  ProgressDetail?: string;
  /** 任务结束时间 */
  UpdateTime?: string;
  /** 计算资源id */
  DataEngineId?: string;
  /** 执行sql的子uin */
  OperateUin?: string;
  /** 计算资源名字 */
  DataEngineName?: string;
  /** 导入类型是本地导入还是cos */
  InputType?: string;
  /** 导入配置 */
  InputConf?: string;
  /** 数据条数 */
  DataNumber?: number;
  /** 查询数据能不能下载 */
  CanDownload?: boolean;
  /** 用户别名 */
  UserAlias?: string;
  /** spark应用作业名 */
  SparkJobName?: string;
  /** spark应用作业Id */
  SparkJobId?: string;
  /** spark应用入口jar文件 */
  SparkJobFile?: string;
  /** spark ui url */
  UiUrl?: string;
  /** 任务耗时，单位： ms */
  TotalTime?: number;
  /** spark app job执行task的程序入口参数 */
  CmdArgs?: string;
  /** 集群镜像大版本名称 */
  ImageVersion?: string;
  /** driver规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  DriverSize?: string;
  /** executor规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  ExecutorSize?: string;
  /** 指定executor数量，最小值为1，最大值小于集群规格 */
  ExecutorNums?: number;
  /** 指定executor max数量（动态配置场景下），最小值为1，最大值小于集群规格（当ExecutorMaxNumbers小于ExecutorNums时，改值设定为ExecutorNums） */
  ExecutorMaxNumbers?: number;
  /** 任务公共指标数据 */
  CommonMetrics?: CommonMetrics | null;
  /** spark任务指标数据 */
  SparkMonitorMetrics?: SparkMonitorMetrics | null;
  /** presto任务指标数据 */
  PrestoMonitorMetrics?: PrestoMonitorMetrics | null;
  /** 结果文件格式：默认为csv */
  ResultFormat?: string;
  /** 引擎类型，SparkSQL：SparkSQL 引擎；SparkBatch：Spark作业引擎；PrestoSQL：Presto引擎 */
  EngineTypeDetail?: string;
  /** spark引擎资源组名称 */
  ResourceGroupName?: string;
  /** 任务执行耗时 */
  JobTimeSum?: number;
}

/** 任务结果信息。 */
declare interface TaskResultInfo {
  /** 任务唯一ID */
  TaskId?: string;
  /** 数据源名称，当前任务执行时候选中的默认数据源 */
  DatasourceConnectionName?: string;
  /** 数据库名称，当前任务执行时候选中的默认数据库 */
  DatabaseName?: string;
  /** 当前执行的SQL，一个任务包含一个SQL */
  SQL?: string;
  /** 执行任务的类型，现在分为DDL、DML、DQL */
  SQLType?: string;
  /** 任务当前的状态，0：初始化 1：任务运行中 2：任务执行成功 3：数据写入中 4：排队中 -1：任务执行失败 -3：用户手动终止 。只有任务执行成功的情况下，才会返回任务执行的结果 */
  State?: number;
  /** 扫描的数据量，单位byte */
  DataAmount?: number;
  /** 计算耗时，单位： ms */
  UsedTime?: number;
  /** 任务结果输出的COS桶地址 */
  OutputPath?: string;
  /** 任务创建时间，时间戳 */
  CreateTime?: string;
  /** 任务执行信息，成功时返回success，失败时返回失败原因 */
  OutputMessage?: string;
  /** 被影响的行数 */
  RowAffectInfo?: string;
  /** 结果的schema信息 */
  ResultSchema?: Column[] | null;
  /** 结果信息，反转义后，外层数组的每个元素为一行数据 */
  ResultSet?: string;
  /** 分页信息，如果没有更多结果数据，nextToken为空 */
  NextToken?: string;
  /** 任务执行进度num/100(%) */
  Percentage?: number;
  /** 任务进度明细 */
  ProgressDetail?: string;
  /** 控制台展示格式。table：表格展示 text：文本展示 */
  DisplayFormat?: string;
  /** 任务耗时，单位： ms */
  TotalTime?: number;
  /** 获取结果消耗的时间 */
  QueryResultTime?: number;
  /** base64 编码结果集 */
  ResultSetEncode?: string;
}

/** 批量顺序执行任务集合 */
declare interface TasksInfo {
  /** 任务类型，SQLTask：SQL查询任务。SparkSQLTask：Spark SQL查询任务 */
  TaskType: string;
  /** 容错策略。Proceed：前面任务出错/取消后继续执行后面的任务。Terminate：前面的任务出错/取消之后终止后面任务的执行，后面的任务全部标记为已取消。 */
  FailureTolerance: string;
  /** base64加密后的SQL语句，用";"号分隔每个SQL语句，一次最多提交50个任务。严格按照前后顺序执行 */
  SQL: string;
  /** 任务的配置信息，当前仅支持SparkSQLTask任务。 */
  Config?: KVPair[];
  /** 任务的用户自定义参数信息 */
  Params?: KVPair[];
}

/** 任务概览 */
declare interface TasksOverview {
  /** 正在排队的任务个数 */
  TaskQueuedCount: number;
  /** 初始化的任务个数 */
  TaskInitCount: number;
  /** 正在执行的任务个数 */
  TaskRunningCount: number;
  /** 当前时间范围的总任务个数 */
  TotalTaskCount: number;
}

/** TccHive数据结构 */
declare interface TccHive {
  /** 实例ID */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 终端节点服务ID */
  EndpointServiceId?: string;
  /** thrift连接地址 */
  MetaStoreUrl?: string;
  /** hive版本 */
  HiveVersion?: string;
  /** 网络信息 */
  TccConnection?: NetWork;
  /** Hms终端节点服务ID */
  HmsEndpointServiceId?: string;
}

/** 文本格式 */
declare interface TextFile {
  /** 文本类型，本参数取值为TextFile。 */
  Format?: string;
  /** 处理文本用的正则表达式。 */
  Regex?: string;
}

/** 训练作业实例详情 */
declare interface TrainingJobInstance {
  /** 实例 ID（即 RayJob UUID） */
  InstanceId?: string;
  /** 关联配置 ID */
  SpecId?: string;
  /** 配置名称 */
  SpecName?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 综合状态 */
  Status?: string;
  /** 错误信息 */
  ErrorMessage?: string;
  /** RayJob 实际启动时间（毫秒） */
  JobCreateTime?: number;
  /** RayJob 运行时长（毫秒） */
  JobRunningTime?: number;
  /** Ray Dashboard History 链接 */
  HistoryUrl?: string;
  /** 创建人 */
  Creator?: string;
  /** 子账号 UIN */
  SubAccountUin?: string;
  /** 子账号名称 */
  SubAccountName?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 资源分区 ID */
  ResourcePartitionId?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 提交时 runtime_env JSON */
  RuntimeEnv?: string;
  /** 提交时 entrypoint */
  Entrypoint?: string;
  /** 提交时镜像 */
  Image?: string;
  /** 提交时资源配置 JSON */
  ResourceConfig?: string;
  /** 提交时存储卷挂载配置 JSON */
  Catalog?: string;
  /** 提交时高级参数 JSON */
  AdvancedOptions?: string;
  /** 训练子类型快照（LAB / CUSTOM_CODE / POST_TRAINING） */
  Kind?: string;
  /** 提交时代码包 URL */
  CodePackageUrl?: string;
  /** 提交时 MLflow 配置 JSON */
  MlFlowConfig?: string;
  /** Checkpoint 挂载摘要（实例级） */
  CheckpointMountInfo?: CheckpointMountInfo;
  /** 训练方式（sft / dpo / cpt / grpo），仅 POST_TRAINING 有值 */
  Mode?: string;
  /** 基础模型 modelUid（仅 POST_TRAINING 有值，用于关联推理模型仓库） */
  BaseModelUid?: string;
  /** 基础模型名称（仅 POST_TRAINING 有值） */
  BaseModelName?: string;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 创建实例时的数据集挂载列表快照（List<DatasetMount>，仅详情返回） */
  Datasets?: DatasetMount[];
  /** 创建实例时的 Checkpoint 产出配置快照（仅详情返回） */
  Checkpoint?: CheckpointConfig;
  /** 创建实例时的调优参数快照（仅 POST_TRAINING，仅详情返回） */
  TuningParams?: TrainingTuningParams;
  /** 创建实例时的断点续训意图声明快照（仅详情返回） */
  ResumeTraining?: boolean;
  /** 自定义网络配置 */
  NetworkConfig?: string;
  /** 断点续训来源实例 ID（仅续训产生的实例有值，仅详情返回） */
  ResumeSourceInstanceId?: string;
}

/** 训练作业配置 */
declare interface TrainingJobSpec {
  /** 训练作业配置 ID */
  SpecId?: string | null;
  /** 训练作业配置名称 */
  SpecName?: string | null;
  /** 配置描述 */
  Description?: string | null;
  /** 提交模式（LAB / CUSTOM_CODE / POST_TRAINING / UNKNOWN） */
  Kind?: string | null;
  /** 启动命令 */
  Entrypoint?: string | null;
  /** 镜像地址 */
  Image?: string | null;
  /** 镜像拉取类型（BuiltIn / Custom / CustomCcr） */
  ImagePullType?: string;
  /** 镜像拉取策略（Always / IfNotPresent / Never） */
  ImagePullPolicy?: string;
  /** 代码包 COS URL */
  CodePackageUrl?: string | null;
  /** Ray runtime_env 配置 JSON */
  RuntimeEnv?: string | null;
  /** 资源配置模板 ID */
  ResourceConfigId?: string;
  /** 资源配置 JSON */
  ResourceConfig?: string | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 队列名称 */
  Queue?: string | null;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** Checkpoint 挂载摘要 */
  CheckpointMountInfo?: CheckpointMountInfo | null;
  /** 存储卷挂载配置 JSON */
  Catalog?: string | null;
  /** 创建人 */
  Creator?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 关联实例总数 */
  InstanceCount?: number | null;
  /** 是否存在运行中实例 */
  HasRunningInstances?: boolean | null;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 提交时 MLflow 配置 JSON（含 MlFlowMode / MlFlowTrackingUri 等） */
  MlFlowConfig?: string;
  /** 产出模型名称（用于后续模型注册） */
  OutputModelName?: string;
  /** 训练模式：sft / dpo / cpt / grpo（仅 POST_TRAINING 有值） */
  Mode?: string;
  /** 基础模型 modelUid（仅 POST_TRAINING 有值） */
  BaseModelUid?: string;
  /** 基础模型名称（仅 POST_TRAINING 有值） */
  BaseModelName?: string;
  /** 提交时的数据集挂载列表（List<DatasetMount>，仅详情返回） */
  Datasets?: DatasetMount[];
  /** 提交时的 Checkpoint 产出配置（仅详情返回） */
  LastInstanceStatus?: string;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 提交时的 Checkpoint 产出配置（仅详情返回） */
  Checkpoint?: CheckpointConfig;
  /** 提交时的调优参数（仅 POST_TRAINING，仅详情返回） */
  TuningParams?: TrainingTuningParams;
  /** 提交时的断点续训意图声明（仅详情返回） */
  ResumeTraining?: boolean;
  /** 高级参数 JSON（透传给 Neutrino advanced_options） */
  AdvancedOptions?: string;
  /** 创建人子账号 UIN（实际提交者） */
  SubAccountUin?: string;
  /** 创建人子账号名称（CAM 解析，解析失败为 null） */
  SubAccountName?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

/** 零代码后训练参数 */
declare interface TrainingParams {
  /** 每卡 batch size，SFT/DPO 用。GRPO 返回 null */
  PerDeviceBatchSize?: number;
  /** 梯度累积步数，用于放大有效 batch；GRPO 返回 null。 */
  GradientAccumulationSteps?: number;
  /** 是否开启梯度检查点（省显存换计算），GRPO 返回 null。 */
  GradientCheckpointing?: boolean;
  /** 最大序列/上下文长度，所有模式都返回。 */
  CutoffLen?: number;
  /** 推荐学习率；SFT/DPO 按算法+微调方式给值，GRPO 返回 null（由入口脚本默认值决定）。 */
  LearningRate?: number;
  /** 推荐训练轮次，所有模式都返回。 */
  Epochs?: number;
  /** 推荐 LoRA rank（仅 finetuneType=lora 有值，全参微调/GRPO 返回 null）。 */
  LoraRank?: number;
  /** warmup 步数占总步数比例；GRPO 返回 null。 */
  WarmupRatio?: number;
  /** GRPO 每步训练的 prompt 总数；SFT/DPO 返回 null。 */
  TrainBatchSize?: number;
  /** GRPO PPO 阶段 mini-batch 大小；SFT/DPO 返回 null。 */
  PPOMiniBatchSize?: number;
  /** GRPO rollout（vLLM/sglang）占用 GPU 显存比例（0~1）；SFT/DPO 返回 null。 */
  GpuMemoryUtilization?: number;
  /** GRPO rollout 单次最大生成长度；SFT/DPO 返回 null。 */
  MaxResponseLength?: number;
  /** GRPO 每个 prompt 的采样数（group size）；SFT/DPO 返回 null。 */
  NumSamplesPerPrompt?: number;
}

/** 调优参数（高级参数，仅 POST_TRAINING 使用；CUSTOM_CODE / LAB 禁止传入） */
declare interface TrainingTuningParams {
  /** 微调方式：lora / full / freeze；默认由算法决定（SFT/DPO=lora，CPT/GRPO=full） */
  FineTuneType?: string;
  /** LoRA rank，仅 finetuneType=lora 时生效 */
  LoraRank?: number;
  /** LoRA alpha */
  LoraAlpha?: number;
  /** LoRA dropout */
  LoraDropout?: number;
  /** LoRA 目标层，默认 all */
  LoraTarget?: string;
  /** 训练模式：balanced / quality / speed / custom */
  TrainingMode?: string;
  /** 训练轮数 */
  Epochs?: number;
  /** 学习率 */
  LearningRate?: number;
  /** 每卡 batch size */
  PerDeviceBatchSize?: number;
  /** 梯度累积步数 */
  GradientAccumulationSteps?: number;
  /** 上下文长度 */
  CutoffLen?: number;
  /** 最大样本数 */
  MaxSamples?: number;
  /** 是否启用 gradient checkpointing，默认 true */
  GradientCheckPointing?: boolean;
  /** 学习率调度器类型，默认 cosine */
  LrScheduler?: string;
  /** warmup 比例，默认 0.03 */
  WarmupRatio?: number;
  /** DPO beta，仅 mode=dpo 时生效 */
  DPOBeta?: number;
  /** DPO loss：sigmoid / hinge / ipo / kto_pair */
  DPOLoss?: string;
  /** 兼容旧请求；当前 GRPO 默认使用 verl 内置 rule reward */
  RewardFunctionCode?: string;
  /** 兼容旧请求；当前 GRPO 默认使用 verl 内置 rule reward */
  RewardFunctionCosPath?: string;
  /** GRPO KL 系数，默认 0.001 */
  KLCoefficient?: number;
  /** 每个 prompt 的采样数（group size），默认 8 */
  NumSamplesPerPrompt?: number;
  /** 最大响应生成长度，默认 1024 */
  MaxResponseLength?: number;
  /** rollout 生成温度，默认 1.0 */
  RollOutTemperature?: number;
  /** rollout backend：vllm / sglang，默认 vllm */
  RollOutBackend?: string;
  /** PPO clip ratio，默认 0.2 */
  ClipRatio?: number;
  /** PPO mini batch size，默认 128 */
  PPOMiniBatchSize?: number;
  /** PPO epochs（每批数据的更新轮数），默认 1 */
  PPOEpochs?: number;
  /** 训练总 batch size（每步 prompt 数量），默认 128 */
  TrainBatchSize?: number;
  /** rollout tensor model parallel size，默认 1 */
  TensorModelParallelSize?: number;
  /** vLLM GPU memory utilization，默认 0.5 */
  GpuMemoryUtilization?: number;
  /** Actor Token 上限 / GPU */
  PPOMaxTokenLenPerGpu?: number;
  /** LogProb Token 上限 / GPU */
  LogProbMaxTokenLenPerGpu?: number;
  /** Actor 参数 Offload */
  ActorParamOffload?: boolean;
  /** 优化器 Offload */
  ActorOptimizerOffload?: boolean;
  /** Ref 参数 Offload */
  RefParamOffload?: boolean;
  /** Actor Micro Batch / GPU */
  PPOMicroBatchSizePerGpu?: number;
  /** LogProb Micro Batch / GPU */
  RollOutLogProbMicroBatchSizePerGpu?: number;
  /** 直接追加为命令行 override，优先级最高 */
  GRPORawOverrides?: string;
}

/** tcc TruncatePartitioning定义 */
declare interface TruncatePartitioning {
  /** 截取长度 */
  Width?: number;
  /** 字段名 */
  FieldName?: string;
}

/** 通用的键值对数据结构 */
declare interface TypeKVPair {
  /** key值 */
  Key?: string | null;
  /** value值 */
  Value?: string | null;
}

/** UDF权限信息 */
declare interface UDFPolicyInfo {
  /** 权限类型示例：select，alter，drop */
  Accesses?: string[];
  /** 拥有权限的用户信息 */
  Users?: string[];
  /** 拥有权限的工作组的信息 */
  Groups?: string[];
}

/** 配置下发参数 */
declare interface UpdateConfContext {
  /** 参数类型，可选：StaticConfigType，DynamicConfigType */
  ConfigType: string;
  /** 参数的配置数组 */
  Params: Param[];
}

/** 用户详细信息 */
declare interface UserDetailInfo {
  /** 用户Id */
  UserId?: string;
  /** 返回的信息类型，Group：返回的当前用户的工作组信息；DataAuth：返回的当前用户的数据权限信息；EngineAuth：返回的当前用户的引擎权限信息 */
  Type?: string;
  /** 用户类型：ADMIN：管理员 COMMON：一般用户 */
  UserType?: string;
  /** 用户描述信息 */
  UserDescription?: string;
  /** 数据权限信息集合 */
  DataPolicyInfo?: Policys | null;
  /** 引擎权限集合 */
  EnginePolicyInfo?: Policys | null;
  /** 绑定到该用户的工作组集合信息 */
  WorkGroupInfo?: WorkGroups | null;
  /** 用户别名 */
  UserAlias?: string;
  /** 行过滤集合 */
  RowFilterInfo?: Policys | null;
  /** 账号类型 */
  AccountType?: string;
  /** 数据源权限集合 */
  CatalogPolicyInfo?: Policys | null;
  /** 模型权限集合 */
  ModelPolicyInfo?: Policys;
}

/** 绑定到同一个工作组的用户Id的集合 */
declare interface UserIdSetOfWorkGroupId {
  /** 工作组Id */
  WorkGroupId: number;
  /** 用户Id集合，和CAM侧Uin匹配 */
  UserIds: string[];
}

/** 授权用户信息 */
declare interface UserInfo {
  /** 用户Id，和子用户uin相同 */
  UserId?: string;
  /** 用户描述信息，方便区分不同用户 */
  UserDescription?: string;
  /** 单独给用户绑定的权限集合 */
  PolicySet?: Policy[] | null;
  /** 当前用户的创建者 */
  Creator?: string;
  /** 创建时间，格式如2021-07-28 16:19:32 */
  CreateTime?: string;
  /** 关联的工作组集合 */
  WorkGroupSet?: WorkGroupMessage[] | null;
  /** 是否是主账号 */
  IsOwner?: boolean;
  /** 用户类型。ADMIN：管理员 COMMON：普通用户。 */
  UserType?: string;
  /** 用户别名 */
  UserAlias?: string;
  /** 账号类型 */
  AccountType?: string;
  /** policy集合长度单位：个默认值：1 */
  PolicySetLength?: number;
  /** workgroup集合长度单位：个默认值：1 */
  WorkGroupSetLength?: number;
}

/** 用户部分信息 */
declare interface UserMessage {
  /** 用户Id，和CAM侧子用户Uin匹配 */
  UserId?: string;
  /** 用户描述 */
  UserDescription?: string | null;
  /** 当前用户的创建者 */
  Creator?: string;
  /** 当前用户的创建时间，形如2021-07-28 16:19:32 */
  CreateTime?: string;
  /** 用户别名 */
  UserAlias?: string;
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

/** 用户角色 */
declare interface UserRole {
  /** 角色ID */
  RoleId?: number;
  /** 用户app ID */
  AppId?: string;
  /** 用户ID */
  Uin?: string;
  /** 角色权限 */
  Arn?: string;
  /** 最近修改时间戳 */
  ModifyTime?: number;
  /** 角色描述信息 */
  Desc?: string;
  /** 角色名称 */
  RoleName?: string;
  /** 创建者UIN */
  Creator?: string;
  /** cos授权路径列表 */
  CosPermissionList?: CosPermission[];
  /** cam策略json */
  PermissionJson?: string;
  /** 是否设置为常驻：1非常驻（默认）、2常驻（仅能设置一个常驻） */
  IsDefault?: number;
}

/** 用户vpc网络连接信息 */
declare interface UserVpcConnectionInfo {
  /** 引擎网络ID */
  EngineNetworkId?: string | null;
  /** 用户vpcid */
  UserVpcId?: string | null;
  /** 用户终端节点ID */
  UserVpcEndpointId?: string | null;
  /** 用户终端节点名称 */
  UserVpcEndpointName?: string | null;
  /** 接入点信息 */
  AccessConnectionInfos?: string[] | null;
}

/** 用户信息集合 */
declare interface Users {
  /** 用户信息集合 */
  UserSet?: UserMessage[] | null;
  /** 用户总数 */
  TotalCount?: number;
}

/** 视图基本配置信息 */
declare interface ViewBaseInfo {
  /** 该视图所属数据库名字 */
  DatabaseName: string;
  /** 视图名称 */
  ViewName: string;
  /** 视图创建人昵称 */
  UserAlias?: string;
  /** 视图创建人ID */
  UserSubUin?: string;
}

/** 查询视图信息对象 */
declare interface ViewResponseInfo {
  /** 视图基本信息。 */
  ViewBaseInfo?: ViewBaseInfo;
  /** 视图列信息。 */
  Columns?: Column[] | null;
  /** 视图属性信息。 */
  Properties?: Property[] | null;
  /** 视图创建时间。 */
  CreateTime?: string;
  /** 视图更新时间。 */
  ModifiedTime?: string;
}

/** tcc volume 连接信息 */
declare interface VolumeConnection {
  /** 存储路径 */
  Location?: string;
}

/** VPC子网信息 */
declare interface VpcCidrBlock {
  /** 子网Id */
  CidrId?: string;
  /** 子网网段 */
  CidrAddr?: string;
}

/** vpc信息 */
declare interface VpcInfo {
  /** vpc Id */
  VpcId?: string;
  /** vpc子网 */
  VpcCidrBlock?: string;
  /** 规则Id */
  RuleId?: number;
  /** 权限组Id */
  AccessGroupId?: string;
}

/** 计算仓库基础信息（对外 API 响应，DescribeWarehouses 列表结构）. */
declare interface WarehouseInfo {
  /** 仓库 id（格式 "dlc-wh-xxxxxxxx"）. */
  WarehouseId?: string;
  /** 仓库名称，租户内唯一。 */
  Name?: string;
  /** 创建者子账号 UIN。 */
  CreatorSubUin?: string;
  /** 仓库描述信息。 */
  Description?: string;
  /** fermion 合并后的单一状态。取值：STARTING / RUNNING / STOPPING / STOPPED / UPDATING / UNAVAILABLE / DESTROYING（销毁中，只读：不接受任何生命周期操作）。 */
  State?: string;
  /** 资源池编码. */
  PartitionCode?: string;
  /** 资源池展示名（解析不到时为空）. */
  PartitionName?: string;
  /** 资源组/队列名。 */
  QueueName?: string;
  /** 规格详情（profile 完整基础信息，describe 与 list 均返回）. */
  ProfileDetail?: WarehouseProfileBriefInfo | null;
  /** 创建时间（毫秒时间戳）。 */
  CreateTime?: number;
  /** 最后更新时间（毫秒时间戳）。 */
  UpdateTime?: number;
  /** 活跃集群数（describe 与 list 均返回）。集群明细等完整快照仅 DescribeWarehouseDetail 的 Observability 返回。 */
  ActiveClusters?: number;
  /** 最小集群数（即最小实例数下限；describe 与 list 均返回）. */
  MinClusters?: number;
  /** 最大集群数（即最大实例数上限；describe 与 list 均返回）. */
  MaxClusters?: number;
  /** 运行时/镜像. */
  RuntimeCode?: string;
  /** 运行时展示名（如 Spark 3.5.5），与 RuntimeCode 配套；解析不到时为空. */
  RuntimeName?: string;
  /** Catalog 版本码. */
  SysCatalogVersion?: string;
  /** 环境变量. */
  EnvVars?: KVPair[];
  /** 静态运行参数（RuntimeConf）：spark.* KV 的 JSON 字符串（如 "{\"spark.sql.shuffle.partitions\":\"400\"}"），spark-submit 时生效。 */
  RuntimeConf?: string;
  /** 动态参数（DynamicProperties）：spark.* KV 的 JSON 字符串，运行期生效（会话级，openSession 弱注入，即改即生效）。 */
  DynamicProperties?: string;
}

/** Warehouse Profile 对外基础信息（对外 API 精简视图）. */
declare interface WarehouseProfileBriefInfo {
  /** 规格编码（常见 XS / S / M / L / XL，租户自定义编码亦合法）. */
  ProfileCode?: string;
  /** 规格名称. */
  ProfileName?: string;
  /** 规格描述. */
  Description?: string;
  /** 规格展示文案（后端渲染后的字符串，如 "4CU"；前端直接展示，不做二次拼装）. */
  Spec?: string;
  /** 适用场景描述. */
  Scenario?: string;
}

/** 工作组详细信息 */
declare interface WorkGroupDetailInfo {
  /** 工作组Id */
  WorkGroupId?: number;
  /** 工作组名称 */
  WorkGroupName?: string;
  /** 包含的信息类型。User：用户信息；DataAuth：数据权限；EngineAuth:引擎权限 */
  Type?: string;
  /** 工作组上绑定的用户集合 */
  UserInfo?: Users;
  /** 数据权限集合 */
  DataPolicyInfo?: Policys;
  /** 引擎权限集合 */
  EnginePolicyInfo?: Policys;
  /** 工作组描述信息 */
  WorkGroupDescription?: string;
  /** 行过滤信息集合 */
  RowFilterInfo?: Policys;
  /** 数据目录权限集 */
  CatalogPolicyInfo?: Policy | null;
  /** 数据目录权限 */
  DataCatalogPolicyInfo?: Policys;
  /** 模型权限 */
  ModelPolicyInfo?: Policys;
}

/** 同一个用户绑定的工作组集合 */
declare interface WorkGroupIdSetOfUserId {
  /** 用户Id，和CAM侧Uin匹配 */
  UserId: string;
  /** 工作组Id集合 */
  WorkGroupIds: number[];
}

/** 工作组信息 */
declare interface WorkGroupInfo {
  /** 查询到的工作组唯一Id */
  WorkGroupId?: number;
  /** 工作组名称 */
  WorkGroupName?: string;
  /** 工作组描述 */
  WorkGroupDescription?: string;
  /** 工作组关联的用户数量 */
  UserNum?: number;
  /** 工作组关联的用户集合 */
  UserSet?: UserMessage[] | null;
  /** 工作组绑定的权限集合 */
  PolicySet?: Policy[] | null;
  /** 工作组的创建人 */
  Creator?: string;
  /** 工作组的创建时间，形如2021-07-28 16:19:32 */
  CreateTime?: string;
}

/** 工作组部分信息 */
declare interface WorkGroupMessage {
  /** 工作组唯一Id */
  WorkGroupId?: number;
  /** 工作组名称 */
  WorkGroupName?: string;
  /** 工作组描述 */
  WorkGroupDescription?: string;
  /** 创建者 */
  Creator?: string;
  /** 工作组创建的时间，形如2021-07-28 16:19:32 */
  CreateTime?: string;
}

/** 工作组集合 */
declare interface WorkGroups {
  /** 工作组信息集合 */
  WorkGroupSet?: WorkGroupMessage[] | null;
  /** 工作组总数 */
  TotalCount?: number;
}

/** worker组规格 */
declare interface WorkerSpecDTO {
  /** worker名称 */
  Name?: string;
  /** Pod CPU核数 */
  PodCpu?: number;
  /** Pod 内存大小 */
  PodMem?: number;
  /** GPU类型 */
  GpuType?: string;
  /** GPU数量 */
  GpuNum?: number;
  /** 环境变量列表 */
  Envs?: Env[];
  /** 标签列表 */
  Labels?: Label[];
  /** 资源标签列表（用于追加到 headGroupSpec/workerGroupSpec 的 resources map 中，对应 Ray/K8s 的自定义资源声明），Value 必须为字符串形式的整数 */
  ResourcesLabels?: Label[];
  /** 最小Pod数量 */
  MinPodNum?: number;
  /** 最大Pod数量 */
  MaxPodNum?: number;
  /** 是否开启弹性伸缩（true=开启，false/null=关闭）。开启后按 MinPodNum/MaxPodNum 弹性伸缩，关闭则按固定副本数运行 */
  EnableAutoScaling?: boolean;
  /** 资源类型,CPU,GPU */
  ResourceType?: string;
  /** 机型，例如X40/T20 */
  InstanceType?: string;
  /** 规格数量 */
  Spec?: number;
  /** 资源ID(唯一) */
  BillingItem?: string;
}

/** Smart Optimizer高级参数配置数据结构 */
declare interface WrittenAdvancePolicy {
  /** 是否启用合并 */
  CompactEnable?: string;
  /** 是否启用历史数据清理 */
  DeleteEnable?: string;
  /** 合并最新文件数量 */
  MinInputFiles?: number;
  /** 合并文件目录文件大小 */
  TargetFileSizeBytes?: number;
  /** 保留过期时间的快照数量 */
  RetainLast?: number;
  /** 快照过期时间 */
  BeforeDays?: number;
  /** 快照过期执行周期 */
  ExpiredSnapshotsIntervalMin?: number;
  /** 移除孤立文件执行周期 */
  RemoveOrphanIntervalMin?: number;
  /** 是否开启COW表合并 */
  CowCompactEnable?: string;
  /** 文件合并策略 */
  CompactStrategy?: string;
  /** sort合并策略的规则定义 */
  SortOrders?: SortOrder[] | null;
}

declare interface AddDMSPartitionsRequest {
  /** 分区 */
  Partitions?: DMSPartition[];
}

declare interface AddDMSPartitionsResponse {
  /** 成功数量 */
  Total?: number;
  /** 分区值 */
  Partitions?: DMSPartition[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddDeploymentRequest {
  /** ServiceId */
  ServiceId: string;
  /** 部署名称 */
  DeploymentName: string;
  /** 推理引擎（vllm / xgboost） */
  Engine: string;
  /** 副本数 */
  Replicas: number;
  /** 资源分区 ID（目标 K8s 集群分区） */
  ResourcePartitionId: string;
  /** 模型版本（如 v1, v2），未提供时使用最新版本 */
  ModelVersion?: string;
  /** 是否开启 ray head 高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 高级参数（JSON 字符串，可选） */
  AdvancedParams?: string;
  /** 队列名（K8s namespace） */
  Queue?: string;
  /** 是否启用弹性伸缩 */
  AutoscalingEnabled?: boolean;
  /** 镜像名称 */
  Image?: string;
  /** 高级参数 */
  AdvancedOptions?: string;
  /** NetworkConfig */
  NetworkConfig?: string;
  /** 可选：创建时一并挂载的 LoRA 模型版本（首次启动即生效） */
  LoraBindings?: LoraAdapterBinding[];
  /** 用户上传代码包的原始文件名（详情页「代码引用」回显用） */
  CodePackageOriginalName?: string;
  /** 代码包 URI（Git URL / COS URI） */
  CodePackageUri?: string;
}

declare interface AddDeploymentResponse {
  /** DeploymentId */
  DeploymentId?: string | null;
  /** 部署名称 */
  Name?: string | null;
  /** 关联的服务ID */
  ServiceId?: string | null;
  /** 部署使用的模型版本号 */
  ModelVersion?: string | null;
  /** 部署状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 推理引擎（vLLM/SGLang 等） */
  Engine?: string | null;
  /** 期望副本数 */
  Replicas?: number | null;
  /** 可用副本数 */
  AvailableReplicas?: number | null;
  /** 资源配置（JSON 字符串） */
  ResourceConfig?: string | null;
  /** 是否开启 ray head 高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 高级参数（JSON 字符串） */
  AdvancedParams?: string | null;
  /** 是否开启自动伸缩 */
  AutoscalingEnabled?: boolean | null;
  /** 最小副本数（自动伸缩时使用） */
  MinReplicas?: number | null;
  /** 最大副本数（自动伸缩时使用） */
  MaxReplicas?: number | null;
  /** 弹性伸缩配置（JSON 字符串） */
  AutoscalerOptions?: string | null;
  /** 模型存储配置（Catalog JSON，记录模型 COS 挂载信息） */
  ModelStorageConfig?: string | null;
  /** AppId */
  AppId?: number | null;
  /** Uin */
  Uin?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** Neutrino Serve ID (RayService CR name) */
  NeutrinoServeId?: string | null;
  /** Ray Dashboard 访问地址（通过 Ingress 代理，仅 Running 状态的部署有值） */
  RayDashboardUrl?: string | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源队列名称 */
  Queue?: string | null;
  /** SubAccountUin */
  SubAccountUin?: string;
  /** 镜像名称 */
  Image?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 高级参数 */
  AdvancedOptions?: string;
  /** 用户代码包 URL */
  CodePackageUri?: string;
  /** 用户上传代码包的原始文件名 */
  CodePackageOriginalName?: string;
  /** 部署当前挂载的 LoRA 模型版本列表。 */
  LoraBindings?: LoraItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddOptimizerEnginesRequest {
  /** 数据目录名称 */
  Catalog: string;
  /** 引擎信息列表 */
  Engines: OptimizerEngineInfo[];
  /** 数据库名称 */
  Database?: string;
  /** 数据表名称 */
  Table?: string;
}

declare interface AddOptimizerEnginesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddUsersToWorkGroupRequest {
  /** 要操作的工作组和用户信息 */
  AddInfo: UserIdSetOfWorkGroupId;
}

declare interface AddUsersToWorkGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AlterDMSDatabaseRequest {
  /** 当前名称 */
  CurrentName?: string;
  /** schema名称 */
  SchemaName?: string;
  /** 路径 */
  Location?: string;
  /** 基础对象 */
  Asset?: Asset;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface AlterDMSDatabaseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AlterDMSPartitionRequest {
  /** 当前名称，变更前db名称 */
  CurrentDbName: string;
  /** 当前名称，变更前table名称 */
  CurrentTableName: string;
  /** 当前名称，变更前Part名称 */
  CurrentValues: string;
  /** 分区 */
  Partition?: DMSPartition;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface AlterDMSPartitionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AlterDMSTableRequest {
  /** 当前名称 */
  CurrentName: string;
  /** 当前数据库名称 */
  CurrentDbName: string;
  /** 基础对象 */
  Asset?: Asset;
  /** 表类型 */
  Type?: string;
  /** 数据库名称 */
  DbName?: string;
  /** 存储大小 */
  StorageSize?: number;
  /** 记录数量 */
  RecordCount?: number;
  /** 生命周期 */
  LifeTime?: number;
  /** 数据更新时间 */
  DataUpdateTime?: string;
  /** 结构更新时间 */
  StructUpdateTime?: string;
  /** 最后访问时间 */
  LastAccessTime?: string;
  /** 存储对象 */
  Sds?: DMSSds;
  /** 列 */
  Columns?: DMSColumn[];
  /** 分区键值 */
  PartitionKeys?: DMSColumn[];
  /** 视图文本 */
  ViewOriginalText?: string;
  /** 视图文本 */
  ViewExpandedText?: string;
  /** 分区 */
  Partitions?: DMSPartition[];
  /** 当前表名 */
  Name?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface AlterDMSTableResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AlterTableCommentRequest {
  /** 修改表的基本信息 */
  TableBaseInfo: TableBaseInfo;
}

declare interface AlterTableCommentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AssignMangedTablePropertiesRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
  /** 表字段信息 */
  Columns: TColumn[];
  /** 表分区信息 */
  Partitions?: TPartition[];
  /** 表属性信息 */
  Properties?: Property[];
  /** V2 upsert表 upsert键 */
  UpsertKeys?: string[];
}

declare interface AssignMangedTablePropertiesResponse {
  /** 分配的原生表表属性 */
  Properties?: Property[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AssociateDatasourceHouseRequest {
  /** 网络配置名称 */
  DatasourceConnectionName: string;
  /** 数据源类型 */
  DatasourceConnectionType: string;
  /** 数据源网络配置 */
  DatasourceConnectionConfig: DatasourceConnectionConfig;
  /** 引擎名称，只允许绑定一个引擎 */
  DataEngineNames: string[];
  /** 网络类型，2-跨源型，4-增强型 */
  NetworkConnectionType: number;
  /** 网络配置描述 */
  NetworkConnectionDesc?: string;
}

declare interface AssociateDatasourceHouseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AttachDataMaskPolicyRequest {
  /** 要绑定的数据脱敏策略权限对象集合 */
  DataMaskStrategyPolicySet?: DataMaskStrategyPolicy[];
}

declare interface AttachDataMaskPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AttachUserPolicyRequest {
  /** 用户Id，和子用户uin相同，需要先使用CreateUser接口创建用户。可以使用DescribeUsers接口查看。 */
  UserId: string;
  /** 鉴权策略集合 */
  PolicySet?: Policy[];
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface AttachUserPolicyResponse {
  /** 要授权的策略列表 */
  PolicySet?: Policy[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AttachWorkGroupPolicyRequest {
  /** 工作组Id */
  WorkGroupId: number;
  /** 要绑定的策略集合 */
  PolicySet?: Policy[];
}

declare interface AttachWorkGroupPolicyResponse {
  /** 要授权的策略列表 */
  PolicySet?: Policy[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindApiKeyRequest {
  /** apiKey的Id */
  ApiKeyIds: string[];
  /** 服务Id */
  ServiceId: string;
}

declare interface BindApiKeyResponse {
  /** ApiKey成功返回 */
  SuccessList?: ApiKeyResponseInfo[];
  /** 失败列表 */
  FailedList?: FailedItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindWorkGroupsToUserRequest {
  /** 绑定的用户和工作组信息 */
  AddInfo: WorkGroupIdSetOfUserId;
}

declare interface BindWorkGroupsToUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelNotebookSessionStatementBatchRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** 批任务唯一标识 */
  BatchId: string;
}

declare interface CancelNotebookSessionStatementBatchResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelNotebookSessionStatementRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** Session Statement唯一标识 */
  StatementId: string;
}

declare interface CancelNotebookSessionStatementResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelRayJobRequest {
  /** 任务ID */
  Id: string;
}

declare interface CancelRayJobResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelSparkSessionBatchSQLRequest {
  /** 批任务唯一标识 */
  BatchId: string;
  /** 用户自定义主键，若不为空，则使用该值进行查询 */
  CustomKey?: string;
}

declare interface CancelSparkSessionBatchSQLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelTaskRequest {
  /** 任务Id，全局唯一 */
  TaskId: string;
}

declare interface CancelTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelTasksRequest {
  /** 任务Id数组，全局唯一 */
  TaskId: string[];
  /** 配置信息，key-value数组，对外不可见。key1：AuthorityRole（鉴权角色，默认传SubUin，base64加密，仅在jdbc提交任务时使用） */
  Config?: KVPair[];
}

declare interface CancelTasksResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelTrainingJobInstanceRequest {
  /** 实例 ID（即 RayJob UUID，与 JobId 同值，保留兼容） */
  InstanceId?: string;
}

declare interface CancelTrainingJobInstanceResponse {
  /** 训练实例详情 */
  Instance?: TrainingJobInstance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckApiKeyNameRequest {
  /** apiKey名称 */
  Name: string;
}

declare interface CheckApiKeyNameResponse {
  /** apiKey是否存在 */
  Exists?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckDataEngineConfigPairsValidityRequest {
  /** 引擎小版本ID */
  ChildImageVersionId?: string;
  /** 用户自定义参数 */
  DataEngineConfigPairs?: DataEngineConfigPair[];
  /** 引擎大版本ID，存在小版本ID时仅需传入小版本ID，不存在时会获取当前大版本下最新的小版本ID。 */
  ImageVersionId?: string;
}

declare interface CheckDataEngineConfigPairsValidityResponse {
  /** 参数有效性：ture:有效，false:至少存在一个无效参数； */
  IsAvailable?: boolean;
  /** 无效参数集合 */
  UnavailableConfig?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckDataEngineImageCanBeRollbackRequest {
  /** 引擎唯一id */
  DataEngineId: string;
}

declare interface CheckDataEngineImageCanBeRollbackResponse {
  /** 回滚后日志记录id */
  ToRecordId?: string;
  /** 回滚前日志记录id */
  FromRecordId?: string;
  /** 是否能够回滚 */
  IsRollback?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckDataEngineImageCanBeUpgradeRequest {
  /** 集群id */
  DataEngineId: string;
}

declare interface CheckDataEngineImageCanBeUpgradeResponse {
  /** 当前大版本下，可升级的集群镜像小版本id */
  ChildImageVersionId?: string;
  /** 是否能够升级 */
  IsUpgrade?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckJobSpecNameRequest {
  /** 训练作业配置名 */
  SpecName?: string;
  /** 排除的配置 ID（编辑场景排除自己；创建场景不传） */
  SpecId?: string;
}

declare interface CheckJobSpecNameResponse {
  /** 名称是否可用（未重名且不含保留字） */
  Available?: boolean;
  /** 不可用时的原因；可用时为 null */
  Reason?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckLockMetaDataRequest {
  /** 锁ID */
  LockId: number;
  /** 数据源名称 */
  DatasourceConnectionName?: string;
  /** 事务ID */
  TxnId?: number;
  /** 过期时间ms */
  ElapsedMs?: number;
}

declare interface CheckLockMetaDataResponse {
  /** 锁ID */
  LockId?: number;
  /** 锁状态：ACQUIRED、WAITING、ABORT、NOT_ACQUIRED */
  LockState?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckModelIdentifierRequest {
  /** 模型标识符 */
  ModelIdentifier: string;
}

declare interface CheckModelIdentifierResponse {
  /** 模型标识符是否已存在 */
  Exists?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckModifyPartitionRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 目标资源配额列表（计费项+目标数量） */
  TargetResourceQuotaList: ResourceQuota[];
}

declare interface CheckModifyPartitionResponse {
  /** 是否允许变配：true-允许，false-不允许 */
  CanModify?: boolean;
  /** 校验失败时的不足资源描述信息列表，校验通过时为null */
  MessageList?: MessageItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckQueueNameRequest {
  /** 队列名称 */
  QueueName: string;
  /** 分区编码，用于校验同分区下队列名称是否重复 */
  PartitionCode?: string;
}

declare interface CheckQueueNameResponse {
  /** 校验是否通过：true-通过，false-不通过 */
  IsValid?: string;
  /** 校验失败原因，校验通过时为空 */
  Message?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckResourceNameRequest {
  /** 资源名称 */
  ResourceName: string;
}

declare interface CheckResourceNameResponse {
  /** 校验是否通过 */
  IsValid?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckServiceNameRequest {
  /** 服务名称 */
  ServiceName: string;
}

declare interface CheckServiceNameResponse {
  /** 名称是否已存在 */
  Exists?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CopyJobSpecRequest {
  /** 原配置ID */
  SpecId: string;
  /** 新配置名称（可选，留空则自动命名为 '原名-copy'） */
  NewName?: string;
}

declare interface CopyJobSpecResponse {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置产生的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数配置，json类型 */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterGroup 等价，新调用方使用 GroupId） */
  GroupId?: string | null;
  /** 默认集群 ID（与 GroupId 互斥） */
  ClusterId?: string | null;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配NULL： 无 */
  DispatchStrategy?: string;
  /** 作业提交目标：GROUP（按计算组分派）/ CLUSTER（指定集群）/ SERVERLESS（按 Serverless 拉起）枚举值：GROUP： 按计算组分派CLUSTER： 指定集群SERVERLESS： 按 Serverless 拉起 */
  SubmissionTarget?: string;
  /** 集群组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateApiKeyRequest {
  /** API Key 名称 */
  Name: string;
  /** 绑定的推理服务ID（可选，为空表示创建后不绑定任何服务） */
  ServiceId?: string;
  /** 负载类型编号 */
  WorkloadId?: string;
  /** lab 公钥 */
  PublicKey?: string;
  /** Key 用途。可选值 serve、ssh、dashboard、proxy。不传时按 serve 处理，但不能显式传 null 或空串 */
  Scope?: string;
}

declare interface CreateApiKeyResponse {
  /** API Key ID（唯一标识） */
  ApiKeyId?: string;
  /** API Key 名称（用户创建时指定的可读名称） */
  Name?: string;
  /** API Key 值（完整密钥字符串，用于鉴权时携带在请求头中） */
  ApiKey?: string;
  /** 关联的推理服务ID */
  ServiceId?: string;
  /** 关联的推理服务名称 */
  ServiceName?: string;
  /** API Key 状态，可选值：Active（活跃可用）/ Revoked（已停用）。空闲 Key 通常为 Active 状态 */
  Status?: string;
  /** 应用ID */
  AppId?: number;
  /** 主账号UIN */
  Uin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 负载类型编号 */
  WorkloadId?: string;
  /** apikey 过期时间 */
  ExpiresAt?: number;
  /** 通道类型 */
  TunnelUrl?: string;
  /** Lab 上 SSH 服务的主机公钥 */
  HostKey?: string;
  /** 用户名称 */
  User?: string;
  /** 访问地址 */
  DashboardUrl?: string;
  /** Key 用途。可选值 serve、ssh、dashboard、proxy。不传时按 serve 处理，但不能显式传 null 或空串 */
  Scope?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBenchmarkTaskRequest {
  /** 推理服务Id */
  ServiceId: string;
  /** 任务名称（可选，不填则自动生成） */
  TaskName?: string;
  /** 每个 Prompt 的平均输入 Token 数 */
  InputTokens?: number;
  /** 模型输出的最大 Token 数 */
  OutputTokens?: number;
  /** 每秒发送的请求数 (QPS) */
  RequestsPerSecond?: number;
  /** 最大同时并发请求数 */
  MaxConcurrency?: number;
  /** 评测使用的 Prompt 总数 */
  TotalPrompts?: number;
  /** 是否经 Ingress 网关访问推理服务（默认 true；false 则集群内直连 SVC） */
  UseGateway?: boolean;
  /** ray部署集群Id */
  DeploymentId?: string;
  /** apiKey的Id */
  ApiKeyId?: string;
  /** 评测容器所在资源包 ID */
  ResourcePartitionId?: string;
  /** 评测容器所在资源包下的资源组名称 */
  Queue?: string;
  /** 评测容器计费项（规格）。仅允许 CPU 计费项。 */
  BillingItem?: string;
  /** 评测容器计费项规格倍数 */
  Spec?: number;
  /** 评测路由模型（可选）：基座或 "<基座>:<LoRA Adapter 别名>"，不传默认压测基座 */
  ModelIdentifier?: string;
}

declare interface CreateBenchmarkTaskResponse {
  /** benchmark任务id */
  TaskId?: string;
  /** benchmark任务名称 */
  TaskName?: string;
  /** 推理服务id */
  ServiceId?: string;
  /** 推理服务名称 */
  ServiceName?: string;
  /** 任务状态枚举值：Completed： 完成 */
  Status?: string;
  /** 输入token量 */
  InputTokens?: number;
  /** 输出token量 */
  OutputTokens?: number;
  /** 每秒请求量 */
  RequestsPerSecond?: number;
  /** 最大并发量 */
  MaxConcurrency?: number;
  /** prompts总量 */
  TotalPrompts?: number;
  /** 是否使用Gateway */
  UseGateway?: boolean;
  /** 部署集群名称 */
  DeploymentName?: string;
  /** apikey的id */
  ApiKeyId?: string;
  /** apikey名称 */
  ApiKeyName?: string;
  /** 主账号uin */
  Uin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** appid */
  AppId?: number;
  /** 子账号uin */
  SubAccountUin?: string;
  /** 与本次评测关联的部署及其资源规格。 */
  DeploymentResources?: DeploymentResourceInfo[];
  /** 评测容器自身使用的资源规格 */
  Resources?: BenchmarkResourceInfo;
  /** <基座>:<LoRA Adapter 别名> */
  ModelIdentifier?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCHDFSBindingProductRequest {
  /** 需要绑定的元数据加速桶名 */
  MountPoint: string;
  /** 桶的类型，分为cos和lakefs */
  BucketType: string;
  /** 产品名称 */
  ProductName: string;
  /** 引擎名称，ProductName选择DLC产品时，必传此参数。其他产品可不传 */
  EngineName?: string;
  /** vpc信息，产品名称为other时必传此参数 */
  VpcInfo?: VpcInfo[];
}

declare interface CreateCHDFSBindingProductResponse {
  /** 绑定信息 */
  MountPointAssociates?: MountPointAssociates[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateClusterGroupRequest {
  /** 集群组名称 */
  Name: string;
  /** 集群组描述 */
  Description?: string;
  /** 集群组配置 */
  Config?: string;
}

declare interface CreateClusterGroupResponse {
  /** 集群组 ID */
  Id?: string;
  /** 集群组名称 */
  Name?: string;
  /** 集群组描述 */
  Description?: string;
  /** 应用 ID（多租户） */
  AppId?: number;
  /** 创建者主账号 UIN */
  Uin?: string;
  /** 创建者子账号 UIN */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 修改时间 */
  UpdateTime?: number;
  /** 集群组配置 */
  Config?: string | null;
  /** 是否已软删除 */
  Deleted?: boolean | null;
  /** 删除时间（软删时写入，活跃记录为 null） */
  DeleteTime?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDMSDatabaseRequest {
  /** 基础元数据对象 */
  Asset?: Asset;
  /** Schema目录 */
  SchemaName?: string;
  /** Db存储路径 */
  Location?: string;
  /** 数据库名称 */
  Name?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface CreateDMSDatabaseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDMSTableRequest {
  /** 基础对象 */
  Asset?: Asset;
  /** 表类型：EXTERNAL_TABLE, VIRTUAL_VIEW, MATERIALIZED_VIEW */
  Type?: string;
  /** 数据库名称 */
  DbName?: string;
  /** 存储大小 */
  StorageSize?: number;
  /** 记录数量 */
  RecordCount?: number;
  /** 生命周期 */
  LifeTime?: number;
  /** 数据更新时间 */
  DataUpdateTime?: string;
  /** 结构更新时间 */
  StructUpdateTime?: string;
  /** 最后访问时间 */
  LastAccessTime?: string;
  /** 存储对象 */
  Sds?: DMSSds;
  /** 列 */
  Columns?: DMSColumn[];
  /** 分区键值 */
  PartitionKeys?: DMSColumn[];
  /** 视图文本 */
  ViewOriginalText?: string;
  /** 视图文本 */
  ViewExpandedText?: string;
  /** 分区 */
  Partitions?: DMSPartition[];
  /** 表名称 */
  Name?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface CreateDMSTableResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataEngineRequest {
  /** 引擎类型spark/presto */
  EngineType: string;
  /** 虚拟集群名称 */
  DataEngineName: string;
  /** 集群类型 spark_private/presto_private/presto_cu/spark_cu */
  ClusterType: string;
  /** 计费模式 0=共享模式 1=按量计费 2=包年包月 */
  Mode: number;
  /** 是否自动启动集群 */
  AutoResume: boolean;
  /** 最小资源 */
  MinClusters?: number;
  /** 最大资源 */
  MaxClusters?: number;
  /** 是否为默认虚拟集群 */
  DefaultDataEngine?: boolean;
  /** VPC网段 */
  CidrBlock?: string;
  /** 描述信息 */
  Message?: string;
  /** 集群规模 */
  Size?: number;
  /** 计费类型，后付费：0，预付费：1。当前只支持后付费，不填默认为后付费。 */
  PayMode?: number;
  /** 资源使用时长，后付费：固定填1，预付费：最少填1，代表购买资源一个月，最长不超过120。默认1 */
  TimeSpan?: number;
  /** 资源使用时长的单位，后付费：h，预付费：m。默认为h */
  TimeUnit?: string;
  /** 资源的自动续费标志。后付费无需续费，固定填0；预付费下：0表示手动续费、1代表自动续费、2代表不续费，在0下如果是大客户，会自动帮大客户续费。默认为0 */
  AutoRenew?: number;
  /** 创建资源的时候需要绑定的标签信息 */
  Tags?: TagInfo[];
  /** 是否自定挂起集群：false（默认）：不自动挂起、true：自动挂起 */
  AutoSuspend?: boolean;
  /** 定时启停集群策略：0（默认）：关闭定时策略、1：开启定时策略（注：定时启停策略与自动挂起策略互斥） */
  CrontabResumeSuspend?: number;
  /** 定时启停策略，复杂类型：包含启停时间、挂起集群策略 */
  CrontabResumeSuspendStrategy?: CrontabResumeSuspendStrategy;
  /** 引擎执行任务类型，有效值：SQL/BATCH，标准引擎默认为BATCH */
  EngineExecType?: string;
  /** 单个集群最大并发任务数，默认5 */
  MaxConcurrency?: number;
  /** 可容忍的排队时间，默认0。当任务排队的时间超过可容忍的时间时可能会触发扩容。如果该参数为0，则表示一旦有任务排队就可能立即触发扩容。 */
  TolerableQueueTime?: number;
  /** 集群自动挂起时间，默认10分钟 */
  AutoSuspendTime?: number;
  /** 资源类型。Standard_CU：标准型；Memory_CU：内存型 */
  ResourceType?: string;
  /** 集群高级配置 */
  DataEngineConfigPairs?: DataEngineConfigPair[];
  /** 集群镜像版本名字。如SuperSQL-P 1.1;SuperSQL-S 3.2等,不传，默认创建最新镜像版本的集群 */
  ImageVersionName?: string;
  /** 主集群名称，创建容灾集群时指定 */
  MainClusterName?: string;
  /** spark jar 包年包月集群是否开启弹性 */
  ElasticSwitch?: boolean;
  /** spark jar 包年包月集群弹性上限 */
  ElasticLimit?: number;
  /** spark作业集群session资源配置模板 */
  SessionResourceTemplate?: SessionResourceTemplate;
  /** 自动授权 */
  AutoAuthorization?: boolean;
  /** 引擎网络ID */
  EngineNetworkId?: string;
  /** 引擎世代，SuperSQL：代表supersql引擎，Native：代表标准引擎。默认值为SuperSQL */
  EngineGeneration?: string;
}

declare interface CreateDataEngineResponse {
  /** 虚拟引擎id */
  DataEngineId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataMaskStrategyRequest {
  /** 数据脱敏策略详情 */
  Strategy?: DataMaskStrategyInfo;
}

declare interface CreateDataMaskStrategyResponse {
  /** 策略id */
  StrategyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatabaseRequest {
  /** 数据库基础信息 */
  DatabaseInfo: DatabaseInfo;
  /** 数据源名称，默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
}

declare interface CreateDatabaseResponse {
  /** 生成的建库执行语句对象。 */
  Execution?: Execution;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatasourceConnectionRequest {
  /** 数据连接名称 */
  DatasourceConnectionName: string;
  /** 数据连接类型 */
  DatasourceConnectionType: string;
  /** 数据连接属性 */
  DatasourceConnectionConfig: DatasourceConnectionConfig;
  /** 数据连接所属服务 */
  ServiceType: string;
  /** 数据连接描述 */
  DatasourceConnectionDesc?: string;
  /** 数据引擎名称数组 */
  DataEngineNames?: string[];
  /** 网络连接名称 */
  NetworkConnectionName?: string;
  /** 网络连接描述 */
  NetworkConnectionDesc?: string;
  /** 网络连接类型 （2-夸源型，4-增强型） */
  NetworkConnectionType?: number;
  /** 自定义配置 */
  CustomConfig?: CustomConfig[];
}

declare interface CreateDatasourceConnectionResponse {
  /** 数据连接Id */
  DatasourceConnectionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateExportTaskRequest {
  /** 数据来源，lakefsStorage、taskResult */
  InputType: string;
  /** 导出任务输入配置 */
  InputConf: KVPair[];
  /** 导出任务输出配置 */
  OutputConf: KVPair[];
  /** 目标数据源的类型，目前支持导出到cos */
  OutputType?: string;
}

declare interface CreateExportTaskResponse {
  /** 任务id */
  TaskId: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateImportTaskRequest {
  /** 数据来源，cos */
  InputType: string;
  /** 输入配置 */
  InputConf: KVPair[];
  /** 输出配置 */
  OutputConf: KVPair[];
  /** 目标数据源的类型，目前支持导入到托管存储，即lakefsStorage */
  OutputType?: string;
}

declare interface CreateImportTaskResponse {
  /** 任务id */
  TaskId: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInferenceModelRequest {
  /** 模型名称（最长 256） */
  Name: string;
  /** 模型类型（如 LLM、Embedding、Reranker、ASR、TTS 等） */
  ModelType: string;
  /** 初始版本号（必填，如 v1、v1.5） */
  InitialVersion: string;
  /** 模型提供方 */
  Provider?: string;
  /** 模型描述 */
  Description?: string;
  /** 模型参数量（如 7B、1.5B） */
  ParameterSize?: string;
  /** 模型标签列表 */
  Tags?: string[];
  /** 模型存储 URI（可选，如 cos://bucket-name/models/name/） */
  StorageUri?: string;
  /** 是否使用用户自带存储桶（默认 false 表示平台托管） */
  UseCustomStorage?: boolean;
  /** 任务类型列表（如 ["Text Generation", "Embedding"]） */
  Tasks?: string[];
  /** 模型 UID（可选，前端预先生成的 UID，不传则后端自动生成） */
  ModelUid?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
  /** 模型文件来源于goosefs */
  GooseFSConfig?: GooseFSConfig;
  /** 模型上传来源类型枚举值：Local： 本地上传COS： COS上传CFS： CFS上传CFSTurbo： CFSTurbo上传GooseFS： GooseFS上传 */
  StorageType?: string;
  /** 模型来源标识（如 train-checkpoint=训练 Checkpoint 注册；空=普通上传等无注册元信息链路） */
  ModelSource?: string;
  /** 注册元信息（携带即注册语义：storageUri 为训练产物根，零拷贝引用） */
  RegisterMeta?: RegisterMeta;
  /** 产物文件树（可选，仅注册语义下有意义；结构同 GetModelFiles 响应 FileNode） */
  FileList?: FileNode[];
  /** LoRA 基座模型 UID（仅 ModelCategory=LoRA 时有值） */
  BaseModelUid?: string;
  /** LoRA 基座模型版本 UID（仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersionUid?: string;
  /** 模型类别：Base=普通（基座）模型；LoRA=LoRA Adapter 系列（各版本为 Adapter） */
  ModelCategory?: string;
}

declare interface CreateInferenceModelResponse {
  /** 模型ID */
  ModelId?: string | null;
  /** 模型UID */
  ModelUid?: string;
  /** 模型名称 */
  Name?: string;
  /** 模型提供方 */
  Provider?: string;
  /** 模型描述 */
  Description?: string;
  /** 模型类型 */
  ModelType?: string;
  /** 参数大小 */
  ParameterSize?: string;
  /** 模型标签 */
  Tags?: string[];
  /** 最新版本 */
  LatestVersion?: string;
  /** 版本总数 */
  VersionCount?: number;
  /** 关联的推理服务数量 */
  ServiceCount?: number;
  /** 是否有存储 */
  HasStorage?: boolean;
  /** 是否使用用户自带存储桶 */
  HasCustomStorage?: boolean;
  /** 存储后端类型 */
  StorageType?: string;
  /** 是否内置模型 */
  BuiltIn?: boolean;
  /** 任务类型列表 */
  Tasks?: string[];
  /** APPID */
  AppId?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** Sub UIN */
  SubAccountUin?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
  /** 模型来源标识（如 train-checkpoint=训练 Checkpoint 注册；空=普通上传等无注册元信息链路） */
  ModelSource?: string;
  /** 模型类别：Base=普通（基座）模型；LoRA=LoRA Adapter 系列（各版本为 Adapter） */
  ModelCategory?: string;
  /** LoRA 基座模型 UID（仅 ModelCategory=LoRA 时有值） */
  BaseModelUid?: string;
  /** 最新版本的全局唯一标识（VersionUid）。CreateInferenceModel 返回时即初始版本的 VersionUid */
  LatestVersionUid?: string;
  /** LoRA 基座模型版本 UID（仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersionUid?: string;
  /** LoRA 基座模型名称（仅 ModelCategory=LoRA 且基座存在时有值；列表展示「基座模型及版本」用） */
  BaseModelName?: string;
  /** LoRA 基座模型版本号（如 v2；仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersion?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInferenceServiceRequest {
  /** 推理服务名称 */
  Name: string;
  /** 模型 UID（业务级唯一标识） */
  ModelUid: string;
  /** 推理引擎（vllm / xgboost） */
  Engine: string;
  /** 副本数 */
  Replicas: number;
  /** 资源分区 ID（目标 K8s 集群分区） */
  ResourcePartitionId: string;
  /** Ray Serve 部署镜像 */
  Image: string;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier: string;
  /** 队列名（K8s namespace） */
  Queue: string;
  /** 部署名称（可选，未提供时自动生成） */
  DeploymentName?: string;
  /** 模型版本（如 v1, v2），未提供时使用最新版本 */
  ModelVersion?: string;
  /** ray head 是否开始高可用（是否申请 redis 实例用于 head 连接） */
  HeadHighAvailabilityEnabled?: boolean;
  /** 高级参数（JSON 字符串，可选） */
  AdvancedParams?: string;
  /** 镜像拉取策略（默认 IfNotPresent） */
  ImagePullPolicy?: string;
  /** 是否启用弹性伸缩 */
  AutoscalingEnabled?: boolean;
  /** 最小副本数（启用弹性伸缩时生效，0 表示缩容到 0） */
  MinReplicas?: number;
  /** 最大副本数（启用弹性伸缩时生效） */
  MaxReplicas?: number;
  /** Autoscaler 配置（JSON 字符串） */
  AutoscalerOptions?: string;
  /** ApiKeyIds */
  ApiKeyIds?: string[];
  /** AdvancedOptions 高级参数 JSON 字符串（可选），扁平 KV 结构，作用于 K8s RayService CR YAML 字段级 */
  AdvancedOptions?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
  /** 自定义RayServe提交 */
  IsCustom?: boolean;
  /** python runtime env */
  RuntimeEnv?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 可选：创建时一并挂载的 LoRA 模型版本（首次启动即生效） */
  LoraBindings?: LoraAdapterBinding[];
  /** 未指定 ApiKeyIds 时，是否自动创建默认 API Key，默认 true。传 false 时，服务创建后不绑定任何 Key，需要再调用 CreateApiKey / BindApiKey 绑定后才能鉴权调用。指定了非空 ApiKeyIds 时，这个参数不生效。 */
  AutoCreateApiKey?: boolean;
}

declare interface CreateInferenceServiceResponse {
  /** 服务ID */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型ID */
  ModelId?: number | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** ray head 是否开启高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** API Key 绑定结果（success 表示成功，其他为错误信息） */
  ApiKeyBindMessage?: string;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
  /** AdvancedOptions 高级参数 JSON 字符串（扁平 KV 结构，取自第一个部署） */
  AdvancedOptions?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
  /** 部署模式 */
  DeploymentMode?: string;
  /** 是否是自定义 RayServe 创建 */
  IsCustom?: boolean;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInternalTableRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
  /** 表字段信息 */
  Columns: TColumn[];
  /** 表分区信息 */
  Partitions?: TPartition[];
  /** 表属性信息 */
  Properties?: Property[];
}

declare interface CreateInternalTableResponse {
  /** 创建托管存储内表sql语句描述 */
  Execution?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateJobDefinitionRequest {
  /** 作业定义名称。必填，trim 后非空。 */
  Name?: string;
  /** 作业定义描述。 */
  Description?: string;
  /** 引擎大类，非必传，缺省 SPARK；当前仅支持 SPARK。 */
  MajorType?: string;
  /** 作业子类型，SPARK_SQL / SPARK_BATCH / SPARK_STREAM，必填；决定 Entrypoint 字段的校验规则。 */
  MinorType?: string;
  /** 流作业 checkpoint 路径（如 cosn://bucket/path/checkpoint）。MinorType=SPARK_STREAM 时必填；同一作业的多次运行必须复用同一路径，变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 资源分区代码，仅 RunMode=JOB 可传（QueueName 非空时必填）；RunMode=WAREHOUSE 时禁止传（被仓库反查值覆盖）。 */
  PartitionCode?: string;
  /** 队列名称，仅 RunMode=JOB 可传且须与 PartitionCode 成对；RunMode=WAREHOUSE 时禁止传。 */
  QueueName?: string;
  /** 运行时/镜像编码（可选值见 DescribeSparkRuntimes）。RunMode=JOB 新建时必填（无基座继承语义）；克隆场景可省略（继承源定义快照）；RunMode=WAREHOUSE 时忽略。 */
  RuntimeCode?: string;
  /** 内置 Catalog 版本码（取值为 DescribeSysCatalogList 返回的目录子类型）。RunMode=JOB 新建时条件必填：未传时若可用（enabled）SysCatalog 唯一则自动选中，多个/零个报错；克隆场景可省略（继承源定义快照）；RunMode=WAREHOUSE 时禁止传。 */
  SysCatalogVersion?: string;
  /** 自定义 Spark conf（JSON 字符串，亦接受多行 key=value 文本，归一化为 JSON 存储、出参恒为 JSON），作为 SPARK_CUSTOM 配置通道落库，两种运行模式均生效。 */
  CustomProperties?: string;
  /** 环境变量（KEY=VALUE）列表。仅 RunMode=JOB 可传；RunMode=WAREHOUSE 时禁止传。 */
  EnvVars?: KVPair[];
  /** 运行模式，必填。可选值：WAREHOUSE（提交到计算仓库执行）/ JOB（按 Spec 独享资源）。两种模式的参数集严格隔离，详见各字段说明。 */
  RunMode?: string;
  /** 计算仓库 ID。RunMode=WAREHOUSE 时必填（仓库需可启动）；RunMode=JOB 时禁止传。 */
  WarehouseId?: string;
  /** 任务渠道标签：调用方传入则用，否则兜底 UNKNOWN。 */
  JobSource?: string;
  /** 任务子渠道标签：调用方传入则用，否则为空。 */
  SourceExtra?: string;
}

declare interface CreateJobDefinitionResponse {
  /** 作业定义唯一标识符（ID）。 */
  JobDefinitionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateJobFromDefinitionRequest {
  /** 作业定义 ID（由 CreateJobDefinition 返回）。必填。 */
  JobDefinitionId: string;
  /** 任务渠道标签：非空则覆盖定义上的渠道，否则继承定义值。 */
  JobSource?: string;
  /** 任务子渠道标签：非空则覆盖定义上的子渠道，否则继承定义值。 */
  SourceExtra?: string;
}

declare interface CreateJobFromDefinitionResponse {
  /** 作业唯一标识符（ID）。 */
  JobId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateJobRequest {
  /** 作业名称，长度 ≤256；可省略，省略时服务端回退为 JobId。 */
  JobName?: string;
  /** 流作业 checkpoint 路径（如 cosn://bucket/path/checkpoint）。MinorType=SPARK_STREAM 时必填；同一作业的多次运行必须复用同一路径，变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 引擎大类，非必传，缺省 SPARK；当前仅支持 SPARK。 */
  MajorType?: string;
  /** 作业子类型，决定入口形态：SPARK_SQL（SQL 作业，Entrypoint.Statement 必填）/ SPARK_BATCH（批处理作业，Entrypoint.EntryFile 必填）/ SPARK_STREAM（流作业，EntryFile 与 CheckpointLocation 必填）。 */
  MinorType?: string;
  /** 工作流实例关联 ID（长度 ≤64）：同一工作流/会话的多条 SQL 作业传相同 FlowId，可共享同一 Spark 会话、复用已就绪引擎。MinorType=SPARK_SQL 时必填；FlowId 非空时必须同时传 ExecutionId。WAREHOUSE 模式下 FlowId 即会话句柄（一个 FlowId 只对应一个会话）：会话过期或已销毁后须换新 FlowId，否则返回 FailedOperation.FlowIdNotExists。 */
  FlowId?: string;
  /** 工作流内部执行标识（长度 ≤64），同一 FlowId 下每次提交须唯一（如自增序号/UUID）。用于重复提交防重：同一账号下命中未删除的同 (FlowId, ExecutionId) 作业时返回 FailedOperation.FlowExecutionConflict。FlowId 非空时必填（SPARK_SQL 因 FlowId 必填而必填）。 */
  ExecutionId?: string;
  /** 任务渠道标签：调用方传入则用，否则兜底 UNKNOWN。 */
  JobSource?: string;
  /** 任务子渠道标签：调用方传入则用，否则为空。 */
  SourceExtra?: string;
  /** 运行模式，必填。WAREHOUSE / JOB. */
  RunMode?: string;
  /** 计算仓库 ID。RunMode=WAREHOUSE 时必填（仓库需处于 RUNNING，或 STOPPED 且 AutoStart 开启（提交后冷启动拉起））；RunMode=JOB 时必须为空。 */
  WarehouseId?: string;
  /** 运行时/镜像编码（可选值见 DescribeSparkRuntimes）。RunMode=JOB 时必填；RunMode=WAREHOUSE 时忽略。 */
  RuntimeCode?: string;
  /** 内置 Catalog 版本码（取值为 DescribeSysCatalogList 返回的目录子类型）。RunMode=JOB 时条件必填：未传时若可用（enabled）SysCatalog 唯一则自动选中，多个/零个报错；RunMode=WAREHOUSE 时禁止传。 */
  SysCatalogVersion?: string;
  /** 资源分区代码，仅 RunMode=JOB 可传（QueueName 非空时必填）；RunMode=WAREHOUSE 时禁止传。 */
  PartitionCode?: string;
  /** 队列名称，必须与 PartitionCode 成对使用（RunMode=JOB 下可选）；RunMode=WAREHOUSE 下被仓库反查值覆盖，无需传。 */
  QueueName?: string;
  /** 集群规格配置。RunMode=JOB 时必填（MajorType 对应引擎字段须非空、其余引擎字段须为空）；RunMode=WAREHOUSE 时忽略。 */
  Spec?: Spec;
  /** 自定义 Spark conf（JSON 字符串，亦接受多行 key=value 文本，归一化为 JSON 存储、出参恒为 JSON），作为 SPARK_CUSTOM 配置通道落库，两种运行模式均生效。 */
  CustomProperties?: string;
  /** 依赖管理（jars / files / archives / pyFiles）。仅 RunMode=JOB 可传；RunMode=WAREHOUSE 时禁止传。 */
  Dependencies?: EngineConfigDependencies;
  /** 环境变量（KEY=VALUE）列表。仅 RunMode=JOB 可传；RunMode=WAREHOUSE 时禁止传。 */
  EnvVars?: KVPair[];
  /** 入口点配置，必填。SPARK_SQL 时 Statement 必填（≤1MB）；SPARK_BATCH 时 Statement 或 EntryFile 至少其一（EntryFile 须匹配路径前缀白名单）。 */
  Entrypoint?: EntrypointInfo;
}

declare interface CreateJobResponse {
  /** 作业唯一标识符（ID）。 */
  JobId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateJobSpecRequest {
  /** 入口命令不能为空 */
  Entrypoint: string;
  /** 配置名称（可选，不填则自动生成） */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 资源配置模板ID */
  ResourceConfigId?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 高级参数json */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterId 互斥；与老字段 ClusterGroup 等价，新调用方优先使用 GroupId） */
  GroupId?: string;
  /** 默认集群 ID（与 GroupId 互斥，同时非空将返回 InvalidParameter.ClusterAndGroupConflict） */
  ClusterId?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配 */
  DispatchStrategy?: string;
  /** 用户自定义网络配置JSON */
  NetworkConfig?: string;
}

declare interface CreateJobSpecResponse {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 资源配置模板ID */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置下未进入终态的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数json */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterGroup 等价，新调用方使用 GroupId） */
  GroupId?: string | null;
  /** 默认集群 ID（与 GroupId 互斥） */
  ClusterId?: string | null;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配 */
  DispatchStrategy?: string;
  /** 作业提交目标枚举值：GROUP： 按计算组分派 */
  SubmissionTarget?: string;
  /** 计算组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLabRequest {
  /** 数据实验室名称 */
  Name: string;
  /** 资源分区ID */
  ResourcePartitionId: string;
  /** 队列名称 */
  Queue: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** 数据实验室描述 */
  Description?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 存储卷和挂载卷配置 */
  Catalog?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 服务类型列表(VSCODE, JUPYTER, WEBSHELL)，不填则使用默认配置 */
  ServiceTypes?: string[];
  /** 案例ID，当 startMode=EXAMPLE 时必填 */
  ExampleId?: string;
  /** 案例代码包地址，当 startMode=EXAMPLE 时填写 */
  CodeArchiveUrl?: string;
  /** Lab sidecar 镜像拉取策略（Always, IfNotPresent, Never） */
  LabImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
}

declare interface CreateLabResponse {
  /** 案例模板ID（从案例创建时返回） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMetaDatabaseRequest {
  /** 数据源名称，默认DataLakeCatalog */
  DatasourceConnectionName?: string;
  /** 元数据库基本信息 */
  MetaDatabaseInfo?: MetaDatabaseInfo;
  /** 数据治理配置项 */
  GovernPolicy?: DataGovernPolicy;
  /** 智能数据治理配置 */
  SmartPolicy?: SmartPolicy;
}

declare interface CreateMetaDatabaseResponse {
  /** 本批次提交的任务的批次Id */
  BatchId?: string;
  /** 任务Id集合，按照执行顺序排列 */
  TaskIdSet?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMlflowServerRequest {
  /** MlFlow Server 名称 */
  ServerName?: string;
  /** 资源分区 ID */
  ResourcePartitionId?: string;
  /** 资源组（逻辑队列名，可选） */
  Queue?: string;
  /** MlFlow 镜像 */
  Image?: string;
  /** 存储配置 JSON，按 StorageMode 解释：cos={bucket,region,path}，cfs={fileSystemId,path}（cos/cfs 必填，local 为空） */
  StorageConfig?: string;
  /** 存储模式: cos / cfs / local */
  StorageMode?: string;
  /** MlFlow的资源配置 */
  ResourceConfig?: MlFlowResourceConfig;
  /** 启动参数（可选，单个字符串，如 "--workers 4"）；分词后追加在平台固定命令之后，下次 start 时生效。平台保留参数（--host/--port/--backend-store-uri 等）不允许指定；不传或空白为默认命令 */
  ServerArgs?: string;
  /** 标签列表（TagKey-TagValue），用于将 MLflow Server 与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 描述信息（可选，纯文本，不允许换行，最长 1024）；不传或空白为未填写 */
  Description?: string;
}

declare interface CreateMlflowServerResponse {
  /** MlFlow Server 业务信息 */
  MlFlowServer?: MlFlowServerInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelVersionRequest {
  /** 模型UID */
  ModelUid: string;
  /** 模型版本号 */
  ModelVersion: string;
  /** 版本说明 */
  Description?: string;
  /** 该版本的存储 URI（可选，如 cos://bucket-name/models/name/v2/） */
  StorageUri?: string;
  /** 是否使用用户自带存储桶（默认 false 表示平台托管） */
  UseCustomStorage?: boolean;
  /** 创建模型时，模型从goosfe里面选取，则需要传递该参数 */
  GooseFSConfig?: GooseFSConfig;
  /** 模型上传路径类型枚举值：LOCAL： 本地上传CFS： CFS上传COS： COS上传CFSTurbo： CFSTurbo上传GooseFS： GooseFS上传选择cos、cfs、cfstrubo则必须要传storageuri，选择local时不能传递goosefsconfig */
  StorageType?: string;
  /** 模型来源标识（可选；有 RegisterMeta 时必填；须与模型现有来源一致） */
  ModelSource?: string;
  /** 注册元信息（仅注册语义创建的版本有值，与创建请求 RegisterMeta 结构一致） */
  RegisterMeta?: RegisterMeta;
  /** 产物文件树（可选，仅注册语义下有意义；结构同 GetModelFiles 响应 FileNode） */
  FileList?: FileNode[];
}

declare interface CreateModelVersionResponse {
  /** 版本ID */
  VersionId?: string | null;
  /** 关联的模型ID */
  ModelId?: string | null;
  /** 该版本的存储 URI */
  StorageUri?: string | null;
  /** 版本说明 */
  Description?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 关联的推理服务列表 */
  LinkedServices?: LinkedServiceInfo[] | null;
  /** 模型版本号 */
  Version?: string;
  /** 是否使用用户自带存储桶（true=用户自带桶，false=平台托管） */
  UseCustomStorage?: boolean;
  /** 注册元信息（仅注册语义创建的版本有值，与创建请求 RegisterMeta 结构一致） */
  RegisterMeta?: RegisterMeta;
  /** 版本业务唯一标识；LoRA 模型版本挂载到部署时以此引用 */
  VersionUid?: string;
  /** LoRA Adapter 元信息（仅 LoRA 模型版本有值，解析自 adapter_config.json） */
  LoraMeta?: LoraVersionMeta;
  /** LoRA pool 异步导入状态（Importing/Ready/Failed；NULL=就绪），未就绪不能挂载 */
  PoolImportStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNotebookSessionRequest {
  /** Session名称 */
  Name: string;
  /** 类型，当前支持：spark、pyspark、sparkr、sql */
  Kind: string;
  /** DLC Spark作业引擎名称 */
  DataEngineName: string;
  /** session文件地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentFiles?: string[];
  /** 依赖的jar程序地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentJars?: string[];
  /** 依赖的python程序地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramDependentPython?: string[];
  /** 依赖的pyspark虚拟环境地址，当前支持：cosn://和lakefs://两种路径 */
  ProgramArchives?: string[];
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  DriverSize?: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  ExecutorSize?: string;
  /** 指定的Executor数量，默认为1 */
  ExecutorNumbers?: number;
  /** Session相关配置，当前支持：1. dlc.eni: 用户配置的eni网关信息，可以通过该字段设置；2. dlc.role.arn: 用户配置的roleArn鉴权策略配置信息，可以通过该字段设置；3. dlc.sql.set.config: 用户配置的集群配置信息，可以通过该字段设置； */
  Arguments?: KVPair[];
  /** 代理用户，默认为root */
  ProxyUser?: string;
  /** 指定的Session超时时间，单位秒，默认3600秒 */
  TimeoutInSecond?: number;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于ExecutorNumbers */
  ExecutorMaxNumbers?: number;
  /** 指定spark版本名称，当前任务使用该spark镜像运行 */
  SparkImage?: string;
  /** 是否继承集群的资源类配置：0：自定义（默认），1：继承集群； */
  IsInherit?: number;
}

declare interface CreateNotebookSessionResponse {
  /** Session唯一标识 */
  SessionId?: string;
  /** Spark任务返回的AppId */
  SparkAppId?: string;
  /** Session状态，包含：not_started（未启动）、starting（已启动）、idle（等待输入）、busy(正在运行statement)、shutting_down（停止）、error（异常）、dead（已退出）、killed（被杀死）、success（正常停止） */
  State?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNotebookSessionStatementRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** 执行的代码 */
  Code: string;
  /** 类型，当前支持：spark、pyspark、sparkr、sql */
  Kind: string;
}

declare interface CreateNotebookSessionStatementResponse {
  /** Session Statement详情 */
  NotebookSessionStatement?: NotebookSessionStatementInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateNotebookSessionStatementSupportBatchSQLRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** 执行的代码 */
  Code: string;
  /** 类型，当前支持：sql */
  Kind: string;
  /** 是否保存运行结果 */
  SaveResult: boolean;
}

declare interface CreateNotebookSessionStatementSupportBatchSQLResponse {
  /** Session Statement详情 */
  NotebookSessionStatementBatches?: NotebookSessionStatementBatchInformation;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePartitionQueueRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 资源规格列表，定义队列的资源类型及大小范围 */
  ResourceUsages: ResourceUsage[];
  /** 队列类型：1-独占型，2-共享型 */
  QueueType: number;
  /** 队列编码（不可变 code）：透传时按 RFC1123 校验并作为队列的固定标识；未透传时系统自动生成（格式 dlc-rg-xxxxxxxx）。落库后不可修改 */
  QueueName?: string;
  /** 队列别名（显示名）：用户可见、可修改；未提供时等于最终 QueueName。可与其它队列重复 */
  Alias?: string;
  /** 队列描述 */
  Description?: string;
  /** 创建同时开通混合弹性（可选，仅 true 生效）：开通后队列可按需弹性扩容，超出包月配额部分按量计费。仅独占型（QueueType=1）且单一标准 CU 计费项的队列允许开通，共享型携带返回 InvalidParameterValue.HybridQueueNotExclusive */
  HybridElasticEnabled?: boolean;
  /** 混合弹性上限（CU，可选）：HybridElasticEnabled=true 时必传；须大于 0、为采购对齐单元的整数倍且不超过全局护栏 hybrid_elastic_max_cu */
  MaxElasticCu?: number;
}

declare interface CreatePartitionQueueResponse {
  /** 新创建的资源队列ID */
  Id?: number;
  /** 最终生效的队列编码（含系统生成场景），与 DescribePartitionQueues 出参的 QueueName 语义一致 */
  QueueName?: string;
  /** 队列别名（显示名） */
  Alias?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePartitionRequest {
  /** 交易类型：purchase-新购 */
  ActionType: string;
  /** 付费模式：1-预付费 */
  PayMode: number;
  /** 资源配额列表（计费项+数量） */
  ResourceQuotaList: ResourceQuota[];
  /** 时间大小，预付费时为购买月数 */
  TimeSpan: number;
  /** 时间单位，预付费为m（月） */
  TimeUnit: string;
  /** 自动续费标志：0-默认，1-自动续费，2-不自动续费（仅预付费有效） */
  AutoRenewFlag?: number;
  /** 弹性资源池名称，用于订单页展示 */
  Name?: string;
  /** 资源包描述 */
  Description?: string;
}

declare interface CreatePartitionResponse {
  /** 子订单号 */
  DealName?: string;
  /** 大订单号 */
  BigDealId?: string | null;
  /** 冻结流水号（后付费返回；预付费为空） */
  BillId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRayClusterRequest {
  /** 集群名称（可选，不填写则默认使用集群ID） */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属计算组 ID */
  GroupId?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 存储卷和挂载卷配置 */
  Catalog?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 自定义网络配置参数格式：{"appId":22,"uin":"111","uniqVpcId":"vpc-xxx","subnetId":"subnet-xxx"} */
  NetworkConfig?: string;
}

declare interface CreateRayClusterResponse {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateResourceConfigRequest {
  /** 模板名称 */
  Name: string;
  /** 描述 */
  Description?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 模板类型，不填默认是Ray */
  Type?: string;
}

declare interface CreateResourceConfigResponse {
  /** 模板ID */
  Id?: string;
  /** 模板名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 模板类型 */
  Type?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateResultDownloadRequest {
  /** 查询结果任务Id */
  TaskId: string;
  /** 下载格式 */
  Format: string;
  /** 是否重新生成下载文件，仅当之前任务状态为 timeout | error 时有效 */
  Force?: boolean;
}

declare interface CreateResultDownloadResponse {
  /** 下载任务Id */
  DownloadId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateScriptRequest {
  /** 脚本名称，最大不能超过255个字符。 */
  ScriptName: string;
  /** base64编码后的sql语句 */
  SQLStatement: string;
  /** 脚本描述， 不能超过50个字符 */
  ScriptDesc?: string;
  /** 数据库名称 */
  DatabaseName?: string;
}

declare interface CreateScriptResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSparkAppForTDLCRequest {
  /** spark作业名 */
  AppName: string;
  /** spark作业类型，1代表spark jar作业，2代表spark streaming作业 */
  AppType: number;
  /** 执行spark作业的数据引擎名称 */
  DataEngine: string;
  /** spark作业程序包文件路径 */
  AppFile: string;
  /** 数据访问策略，CAM Role arn，控制台通过数据作业—>作业配置获取，SDK通过DescribeUserRoles接口获取对应的值； */
  RoleArn: number;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppDriverSize: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppExecutorSize: string;
  /** spark作业executor个数 */
  AppExecutorNums: number;
  /** 该字段已下线，请使用字段Datasource */
  Eni?: string;
  /** spark作业程序包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocal?: string;
  /** spark作业主类 */
  MainClass?: string;
  /** spark配置，以换行符分隔 */
  AppConf?: string;
  /** spark 作业依赖jar包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalJars?: string;
  /** spark 作业依赖jar包（--jars），以逗号分隔 */
  AppJars?: string;
  /** spark作业依赖文件资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalFiles?: string;
  /** spark作业依赖文件资源（--files）（非jar、zip），以逗号分隔 */
  AppFiles?: string;
  /** spark作业程序入参，空格分割 */
  CmdArgs?: string;
  /** 最大重试次数，只对spark流任务生效 */
  MaxRetries?: number;
  /** 数据源名称 */
  DataSource?: string;
  /** pyspark：依赖上传方式，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalPythonFiles?: string;
  /** pyspark作业依赖python资源（--py-files），支持py/zip/egg等归档格式，多文件以逗号分隔 */
  AppPythonFiles?: string;
  /** spark作业依赖archives资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalArchives?: string;
  /** spark作业依赖archives资源（--archives），支持tar.gz/tgz/tar等归档格式，以逗号分隔 */
  AppArchives?: string;
  /** Spark Image 版本号 */
  SparkImage?: string;
  /** Spark Image 版本名称 */
  SparkImageVersion?: string;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于AppExecutorNums */
  AppExecutorMaxNumbers?: number;
  /** 关联dlc查询脚本id */
  SessionId?: string;
  /** 任务资源配置是否继承集群模板，0（默认）不继承，1：继承 */
  IsInherit?: number;
  /** 是否使用session脚本的sql运行任务：false：否，true：是 */
  IsSessionStarted?: boolean;
  /** 依赖包信息 */
  DependencyPackages?: DependencyPackage[];
}

declare interface CreateSparkAppForTDLCResponse {
  /** App唯一标识 */
  SparkAppId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSparkAppRequest {
  /** spark作业名 */
  AppName: string;
  /** spark作业类型，1代表spark jar作业，2代表spark streaming作业 */
  AppType: number;
  /** 执行spark作业的数据引擎名称 */
  DataEngine: string;
  /** spark作业程序包文件路径 */
  AppFile: string;
  /** 数据访问策略，CAM Role arn，控制台通过数据作业—>作业配置获取，SDK通过DescribeUserRoles接口获取对应的值； */
  RoleArn: number;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppDriverSize: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppExecutorSize: string;
  /** spark作业executor个数 */
  AppExecutorNums: number;
  /** 该字段已下线，请使用字段Datasource */
  Eni?: string;
  /** spark作业程序包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocal?: string;
  /** spark作业主类 */
  MainClass?: string;
  /** spark配置，以换行符分隔 */
  AppConf?: string;
  /** spark 作业依赖jar包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalJars?: string;
  /** spark 作业依赖jar包（--jars），以逗号分隔 */
  AppJars?: string;
  /** spark作业依赖文件资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalFiles?: string;
  /** spark作业依赖文件资源（--files）（非jar、zip），以逗号分隔 */
  AppFiles?: string;
  /** spark作业程序入参，空格分割 */
  CmdArgs?: string;
  /** 最大重试次数，只对spark流任务生效 */
  MaxRetries?: number;
  /** 数据源名称 */
  DataSource?: string;
  /** pyspark：依赖上传方式，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalPythonFiles?: string;
  /** pyspark作业依赖python资源（--py-files），支持py/zip/egg等归档格式，多文件以逗号分隔 */
  AppPythonFiles?: string;
  /** spark作业依赖archives资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalArchives?: string;
  /** spark作业依赖archives资源（--archives），支持tar.gz/tgz/tar等归档格式，以逗号分隔 */
  AppArchives?: string;
  /** Spark Image 版本号 */
  SparkImage?: string;
  /** Spark Image 版本名称 */
  SparkImageVersion?: string;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于AppExecutorNums */
  AppExecutorMaxNumbers?: number;
  /** 关联dlc查询脚本id */
  SessionId?: string;
  /** 任务资源配置是否继承集群模板，0（默认）不继承，1：继承 */
  IsInherit?: number;
  /** 是否使用session脚本的sql运行任务：false：否，true：是 */
  IsSessionStarted?: boolean;
  /** 依赖包信息 */
  DependencyPackages?: DependencyPackage[];
}

declare interface CreateSparkAppResponse {
  /** App唯一标识 */
  SparkAppId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSparkAppTaskRequest {
  /** spark作业名 */
  JobName: string;
  /** spark作业程序入参，以空格分隔；一般用于周期性调用使用 */
  CmdArgs?: string;
  /** 任务来源信息 */
  SourceInfo?: KVPair[];
}

declare interface CreateSparkAppTaskResponse {
  /** 批Id */
  BatchId?: string;
  /** 任务Id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSparkSessionBatchSQLRequest {
  /** DLC Spark作业引擎名称 */
  DataEngineName: string;
  /** 运行sql，需要base64编码。 */
  ExecuteSQL: string;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  DriverSize?: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  ExecutorSize?: string;
  /** 指定的Executor数量，默认为1 */
  ExecutorNumbers?: number;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于ExecutorNumbers */
  ExecutorMaxNumbers?: number;
  /** 指定的Session超时时间，单位秒，默认3600秒 */
  TimeoutInSecond?: number;
  /** Session唯一标识，当指定sessionid，则使用该session运行任务。 */
  SessionId?: string;
  /** 指定要创建的session名称 */
  SessionName?: string;
  /** Session相关配置，当前支持：1.dlc.eni：用户配置的eni网关信息，可以用过该字段设置；2.dlc.role.arn：用户配置的roleArn鉴权策略配置信息，可以用过该字段设置；3.dlc.sql.set.config：用户配置的集群配置信息，可以用过该字段设置； */
  Arguments?: KVPair[];
  /** 是否继承集群的资源类配置：0：不继承（默认），1：继承集群； */
  IsInherit?: number;
  /** 用户自定义主键，需唯一 */
  CustomKey?: string;
  /** 任务来源信息 */
  SourceInfo?: KVPair[];
}

declare interface CreateSparkSessionBatchSQLResponse {
  /** 批任务唯一标识 */
  BatchId?: string;
  /** Statement任务列表信息 */
  Statements?: StatementInformation[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSparkSubmitTaskRequest {
  /** 任务名称 */
  TaskName: string;
  /** 任务类型：当前支持1: BatchType, 2: StreamingType, 4: SQLType */
  TaskType: number;
  /** 引擎名称，当前仅支持Spark批作业集群 */
  DataEngineName: string;
  /** 指定运行的程序脚本路径，当前仅支持jar和py，对于SQLType该值设为空字符串 */
  PackagePath: string;
  /** 指定的鉴权信息 */
  RoleArn: number;
  /** 运行任务所需资源是否继承自集群上配置资源信息，0（默认，不继承）、1（继承，当设置为该值，则任务级资源配置可不额外指定） */
  IsInherit: number;
  /** jar任务时需要指定主程序 */
  MainClass?: string;
  /** 当前DriverSize规格仅支持（内存型集群则使用m前缀的枚举值）: small/medium/large/xlarge/m.small/m.medium/m.large/m.xlarge */
  DriverSize?: string;
  /** 当前ExecutorSize规格仅支持（内存型集群则使用m前缀的枚举值）: small/medium/large/xlarge/m.small/m.medium/m.large/m.xlarge */
  ExecutorSize?: string;
  /** 指定使用的executor数量，最小为1 */
  ExecutorNumbers?: number;
  /** 指定使用的executor最大数量, 当该值大于ExecutorNums则自动开启动态 */
  ExecutorMaxNumbers?: number;
  /** 提交任务的附加配置集合，当前支持Key包含：MAINARGS：程序入口参数，空格分割(SqlType任务通过该值指定base64加密后的sql)、SPARKCONFIG：Spark配置，以换行符分隔、ENI：Eni连接信息、DEPENDENCYPACKAGEPATH：依赖的程序包（--jars、--py-files:支持py/zip/egg等归档格式），多文件以逗号分隔、DEPENDENCYFILEPATH：依赖文件资源（--files: 非jar、zip），多文件以逗号分隔、DEPENDENCYARCHIVESPATH：依赖archives资源（--archives: 支持tar.gz/tgz/tar等归档格式)，多文件以逗号分隔、MAXRETRIES：任务重试次数，非流任务默认为1、SPARKIMAGE：Spark镜像版本号，支持使用dlc镜像/用户自定的tcr镜像运行任务、SPARKIMAGEVERSION：Spark镜像版本名称，与SPARKIMAGE一一对应；SPARKPRESETCODE：base64后的notebook预置代码；SPARKENV：base64后的spark环境变量；SPARKGITINFO：base64后的git相关信息 */
  CmdArgs?: KVPair[];
  /** 任务来源信息 */
  SourceInfo?: KVPair[];
  /** ai资源组名称 */
  ResourceGroupName?: string;
}

declare interface CreateSparkSubmitTaskResponse {
  /** 批作业ID */
  BatchId?: string;
  /** 批任务ID，用改ID进行任务的查询与删除等 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStandardEngineResourceGroupRequest {
  /** 标准引擎资源组名称 */
  EngineResourceGroupName: string;
  /** 标准引擎名称 */
  DataEngineName: string;
  /** 自动启动，（任务提交自动拉起资源组）0-自动启动，1-不自动启动 */
  AutoLaunch?: number;
  /** 自动挂起资源组。0-自动挂起，1-不自动挂起 */
  AutoPause?: number;
  /** driver的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  DriverCuSpec?: string;
  /** executor的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  ExecutorCuSpec?: string;
  /** executor最小数量， */
  MinExecutorNums?: number;
  /** executor最大数量 */
  MaxExecutorNums?: number;
  /** 创建资源组后是否直接拉起，0-拉起，1-不拉起 */
  IsLaunchNow?: number;
  /** 自动挂起时间，单位分钟，取值范围在1-999（在无任务AutoPauseTime后，资源组自动挂起） */
  AutoPauseTime?: number;
  /** 资源组静态参数，需要重启资源组生效 */
  StaticConfigPairs?: EngineResourceGroupConfigPair[];
  /** 资源组动态参数，下一个任务生效。 */
  DynamicConfigPairs?: EngineResourceGroupConfigPair[];
  /** 任务并发数，默人是5个 */
  MaxConcurrency?: number;
  /** 网络配置名称 */
  NetworkConfigNames?: string[];
  /** 自定义镜像域名 */
  PublicDomain?: string;
  /** 自定义镜像实例id */
  RegistryId?: string;
  /** AI类型资源组的框架类型，machine-learning，python，spark-ml，不填默认为machine-learning */
  FrameType?: string;
  /** 镜像类型，bulit-in：内置，custom：自定义，不填默认为bulit-in */
  ImageType?: string;
  /** 镜像名称 */
  ImageName?: string;
  /** 镜像id */
  ImageVersion?: string;
  /** AI资源组有效，资源组可用资源上限，该值需要小于引擎资源上限 */
  Size?: number;
  /** 资源组场景 */
  ResourceGroupScene?: string;
  /** 自定义镜像所在地域 */
  RegionName?: string;
  /** python类型资源组python单机节点资源上限，该值要小于资源组的资源上限.small:1cu medium:2cu large:4cu xlarge:8cu 4xlarge:16cu 8xlarge:32cu 16xlarge:64cu，如果是高内存型资源，在类型前面加上m. */
  PythonCuSpec?: string;
  /** 仅SQL资源组资源配置模式，fast：快速模式，custom：自定义模式 */
  SparkSpecMode?: string;
  /** 仅SQL资源组资源上限，仅用于快速模块 */
  SparkSize?: number;
  /** GPUDriver规格 */
  DriverGPUSpec?: number;
  /** GPUExecutor规格 */
  ExecutorGPUSpec?: number;
  /** GPU上限 */
  GPULimitSize?: number;
  /** GPU规格 */
  GPUSize?: number;
  /** Pod GPU规格上限 */
  PythonGPUSpec?: number;
}

declare interface CreateStandardEngineResourceGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStoreLocationRequest {
  /** 计算结果存储cos路径，如：cosn://bucketname/ */
  StoreLocation: string;
}

declare interface CreateStoreLocationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTableRequest {
  /** 数据表配置信息 */
  TableInfo: TableInfo;
}

declare interface CreateTableResponse {
  /** 生成的建表执行语句对象。 */
  Execution?: Execution;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTaskRequest {
  /** 计算任务，该参数中包含任务类型及其相关配置信息 */
  Task: Task;
  /** 数据库名称。如果SQL语句中有数据库名称，优先使用SQL语句中的数据库，否则使用该参数指定的数据库（注：当提交建库sql时，该字段传空字符串）。 */
  DatabaseName?: string;
  /** 默认数据源名称。 */
  DatasourceConnectionName?: string;
  /** 数据引擎名称，不填提交到默认集群 */
  DataEngineName?: string;
  /** 标准spark执行任务resourceGroupName */
  ResourceGroupName?: string;
  /** 任务来源信息 */
  SourceInfo?: KVPair[];
}

declare interface CreateTaskResponse {
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTasksInOrderRequest {
  /** 数据库名称。如果SQL语句中有数据库名称，优先使用SQL语句中的数据库，否则使用该参数指定的数据库。 */
  DatabaseName: string;
  /** SQL任务信息 */
  Tasks: TasksInfo;
  /** 数据源名称，默认为COSDataCatalog */
  DatasourceConnectionName?: string;
}

declare interface CreateTasksInOrderResponse {
  /** 本批次提交的任务的批次Id */
  BatchId: string;
  /** 任务Id集合，按照执行顺序排列 */
  TaskIdSet: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTasksRequest {
  /** 数据库名称。如果SQL语句中有数据库名称，优先使用SQL语句中的数据库，否则使用该参数指定的数据库（注：当提交建库sql时，该字段传空字符串）。 */
  DatabaseName: string;
  /** SQL任务信息 */
  Tasks: TasksInfo;
  /** 数据源名称，默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
  /** 计算引擎名称，不填任务提交到默认集群 */
  DataEngineName?: string;
  /** spark集群资源组名称 */
  ResourceGroupName?: string;
  /** 是否使用multi- statement方式运行一批次任务，true: 是，false: 否 */
  IsMultiStatement?: boolean;
  /** 任务来源信息 */
  SourceInfo?: KVPair[];
}

declare interface CreateTasksResponse {
  /** 本批次提交的任务的批次Id */
  BatchId?: string;
  /** 任务Id集合，按照执行顺序排列 */
  TaskIdSet?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTcIcebergTableRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
  /** 表字段信息 */
  Columns: TColumn[];
  /** 为true时只获取sql而不执行 */
  DryRun: boolean;
  /** 表分区信息 */
  Partitions?: TPartition[];
  /** 表属性信息 */
  Properties?: Property[];
}

declare interface CreateTcIcebergTableResponse {
  /** amoro的SessionId */
  SessionId?: string;
  /** 执行的sql */
  SQL?: string;
  /** 为true时只返回sql而不实际执行 */
  DryRun?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTrainingJobInstanceRequest {
  /** 训练作业配置 ID */
  SpecId: string;
}

declare interface CreateTrainingJobInstanceResponse {
  /** 训练实例详情配置 */
  Instance?: TrainingJobInstance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserRequest {
  /** 需要授权的子用户uin，可以通过腾讯云控制台右上角 → “账号信息” → “账号ID进行查看”。 */
  UserId: string;
  /** 用户描述信息，方便区分不同用户 */
  UserDescription?: string;
  /** 绑定到用户的权限集合 */
  PolicySet?: Policy[];
  /** 用户类型。ADMIN：管理员 COMMON：一般用户。当用户类型为管理员的时候，不能设置权限集合和绑定的工作组集合，管理员默认拥有所有权限。该参数不填默认为COMMON */
  UserType?: string;
  /** 绑定到用户的工作组ID集合。 */
  WorkGroupIds?: number[];
  /** 用户别名，字符长度小50 */
  UserAlias?: string;
  /** 账号类型，UserAccount：用户账号 RoleAccount：角色账号，默认为用户账号 */
  AccountType?: string;
}

declare interface CreateUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserRoleRequest {
  /** 角色Arn信息 */
  Arn: string;
  /** 角色描述信息 */
  Desc: string;
  /** 角色名称 */
  Name?: string;
  /** cos授权路径列表 */
  CosPermissionList?: CosPermission[];
  /** cam策略json */
  PermissionJson?: string;
  /** 是否设置为常驻：1非常驻（默认）、2常驻（仅能设置一个常驻） */
  IsDefault?: number;
}

declare interface CreateUserRoleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserVpcConnectionRequest {
  /** 用户vpcid */
  UserVpcId: string;
  /** 用户子网 */
  UserSubnetId: string;
  /** 用户终端节点名称 */
  UserVpcEndpointName: string;
  /** 引擎网络ID */
  EngineNetworkId: string;
  /** 手动指定vip，不填自动分配子网下的一个ip */
  UserVpcEndpointVip?: string;
}

declare interface CreateUserVpcConnectionResponse {
  /** 终端节点IP */
  UserVpcEndpointId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkGroupRequest {
  /** 工作组名称 */
  WorkGroupName: string;
  /** 工作组描述 */
  WorkGroupDescription?: string;
  /** 工作组绑定的鉴权策略集合 */
  PolicySet?: Policy[];
  /** 需要绑定到工作组的用户Id集合 */
  UserIds?: string[];
}

declare interface CreateWorkGroupResponse {
  /** 工作组Id，全局唯一 */
  WorkGroupId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteApiKeyRequest {
  /** apiKey的Id */
  ApiKeyId?: string;
}

declare interface DeleteApiKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBenchmarkTaskRequest {
  /** 评测任务ID */
  TaskId: string;
}

declare interface DeleteBenchmarkTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCHDFSBindingProductRequest {
  /** 需要解绑的元数据加速桶名 */
  MountPoint: string;
  /** 桶的类型，分为cos和lakefs */
  BucketType: string;
  /** 产品名称 */
  ProductName: string;
  /** 引擎名称，ProductName选择DLC产品时，必传此参数。其他产品可不传 */
  EngineName?: string;
  /** vpc信息，ProductName选择other时，必传此参数 */
  VpcInfo?: VpcInfo[];
}

declare interface DeleteCHDFSBindingProductResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteClusterGroupRequest {
  /** 集群组 ID */
  Id: string;
  /** 是否强制删除（Detach 模式）；false=Block（默认），true=Detach */
  Force?: boolean;
}

declare interface DeleteClusterGroupResponse {
  /** 集群组 ID（系统生成） */
  Id?: string;
  /** 集群组名称（同一 AppId 下唯一） */
  Name?: string;
  /** 集群组描述 */
  Description?: string;
  /** 集群组配置 */
  Config?: string | null;
  /** 应用 ID（多租户） */
  AppId?: number;
  /** 创建者主账号 UIN */
  Uin?: string;
  /** 创建者子账号 UIN */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 是否已软删除（false=活跃, true=已删除） */
  Deleted?: boolean | null;
  /** 删除时间（软删时写入，活跃记录为 null） */
  DeleteTime?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataEngineRequest {
  /** 删除虚拟集群的名称数组 */
  DataEngineNames: string[];
}

declare interface DeleteDataEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataMaskStrategyRequest {
  /** 数据脱敏策略Id */
  StrategyId?: string;
}

declare interface DeleteDataMaskStrategyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDeploymentRequest {
  /** DeploymentId */
  DeploymentId: string;
}

declare interface DeleteDeploymentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteInferenceServiceRequest {
  /** 推理服务ID */
  ServiceId: string;
  /** 删除关联的 APIKeys */
  DeleteBoundApiKeys?: boolean;
}

declare interface DeleteInferenceServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteJobSpecRequest {
  /** 配置ID */
  SpecId: string;
}

declare interface DeleteJobSpecResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLabRequest {
  /** 工作区ID */
  Id: string;
}

declare interface DeleteLabResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMetaDatabaseRequest {
  /** 数据库名称 */
  DatabaseName: string;
  /** 数据源名称，默认DataLakeCatalog */
  DatasourceConnectionName?: string;
}

declare interface DeleteMetaDatabaseResponse {
  /** 本批次提交的任务的批次Id */
  BatchId?: string;
  /** 任务Id集合，按照执行顺序排列 */
  TaskIdSet?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMlflowServerRequest {
  /** MlFlow Server的ID */
  ServerId?: string;
}

declare interface DeleteMlflowServerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelRequest {
  /** 模型 UID */
  ModelUid: string;
}

declare interface DeleteModelResponse {
  /** 删除的模型版本数量 */
  DeletedVersionCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteModelVersionRequest {
  /** 模型UID */
  ModelUid: string;
  /** 要删除的版本号（如 v1, v2） */
  ModelVersion: string;
}

declare interface DeleteModelVersionResponse {
  /** 是否整个模型已被删除（最后一个版本被删除时为 true） */
  ModelDeleted?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNativeSparkSessionRequest {
  /** 引擎id */
  DataEngineId?: string;
  /** 资源组id */
  ResourceGroupId?: string;
  /** spark session名称 */
  EngineSessionName?: string;
}

declare interface DeleteNativeSparkSessionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNotebookSessionRequest {
  /** Session唯一标识 */
  SessionId: string;
}

declare interface DeleteNotebookSessionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePartitionQueueRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 队列名称 */
  QueueName: string;
  /** 队列ID */
  Id: number;
}

declare interface DeletePartitionQueueResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRayClusterRequest {
  /** 集群ID */
  Id: string;
}

declare interface DeleteRayClusterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRayJobRequest {
  /** 任务ID */
  Id: string;
}

declare interface DeleteRayJobResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteResourceConfigRequest {
  /** 模板ID */
  Id: string;
}

declare interface DeleteResourceConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteScriptRequest {
  /** 脚本id，其可以通过DescribeScripts接口提取 */
  ScriptIds: string[];
}

declare interface DeleteScriptResponse {
  /** 删除的脚本数量 */
  ScriptsAffected: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSparkAppRequest {
  /** spark作业名 */
  AppName: string;
}

declare interface DeleteSparkAppResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStandardEngineResourceGroupRequest {
  /** 标准引擎资源组名称 */
  EngineResourceGroupName: string;
}

declare interface DeleteStandardEngineResourceGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTableRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
}

declare interface DeleteTableResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteThirdPartyAccessUserRequest {
}

declare interface DeleteThirdPartyAccessUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTrainingJobInstanceRequest {
  /** 训练实例 ID */
  InstanceId?: string;
}

declare interface DeleteTrainingJobInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTrainingJobSpecRequest {
  /** 训练作业配置 ID */
  SpecId: string;
}

declare interface DeleteTrainingJobSpecResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUserRequest {
  /** 需要删除的用户的Id */
  UserIds: string[];
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface DeleteUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUserVpcConnectionRequest {
  /** 引擎网络ID */
  EngineNetworkId: string;
  /** 终端节点ID */
  UserVpcEndpointId: string;
}

declare interface DeleteUserVpcConnectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUsersFromWorkGroupRequest {
  /** 要删除的用户信息 */
  AddInfo: UserIdSetOfWorkGroupId;
}

declare interface DeleteUsersFromWorkGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWorkGroupRequest {
  /** 要删除的工作组Id集合 */
  WorkGroupIds: number[];
}

declare interface DeleteWorkGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAdvancedStoreLocationRequest {
}

declare interface DescribeAdvancedStoreLocationResponse {
  /** 是否启用高级设置：0-否，1-是 */
  Enable?: number;
  /** 查询结果保存cos路径 */
  StoreLocation?: string;
  /** 是否有托管存储权限 */
  HasLakeFs?: boolean;
  /** 托管存储状态，HasLakeFs等于true时，该值才有意义 */
  LakeFsStatus?: string;
  /** 托管存储桶类型 */
  BucketType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBindablePrometheusRequest {
  /** TKE 集群 ID */
  ClusterId: string;
  /** Prometheus 实例 ID（用于列表精确搜索） */
  InstanceId?: string;
  /** 分页大小，默认 20，最大 100 */
  Limit?: number;
  /** 分页偏移，默认 0 */
  Offset?: number;
}

declare interface DescribeBindablePrometheusResponse {
  /** TKE 集群是否已绑定 Prometheus 实例 */
  Bound?: boolean;
  /** Prometheus 实例总数（未分页前）；Bound=false 时有意义 */
  TotalCount?: number;
  /** Prometheus 实例列表；Bound=false 时返回；已按同 VPC 优先稳定排序 */
  Instances?: PrometheusInstanceItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCatalogTableInfoRequest {
  /** Catalog名称 */
  CatalogName: string;
  /** Schema名称 */
  SchemaName: string;
  /** Table名称 */
  TableName: string;
}

declare interface DescribeCatalogTableInfoResponse {
  /** Table详细信息 */
  Table?: CatalogTaleInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCatalogTableNamesPageRequest {
  /** catalog名称 */
  CatalogName: string;
  /** Schema名称 */
  SchemaName: string;
  /** 每页大小 */
  Limit?: number;
  /** 页数 */
  Offset?: number;
  /** 是否基于快照 */
  SnapshotBased?: boolean;
  /** 快照id */
  SnapshotId?: string;
  /** table匹配规则 */
  TableNamePattern?: string;
}

declare interface DescribeCatalogTableNamesPageResponse {
  /** table名字列表 */
  TableNames?: NameIdentifier[];
  /** table总数 */
  TotalCount?: number;
  /** 快照id */
  SnapshotId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCatalogTableNamesRequest {
  /** Catalog名称 */
  CatalogName: string;
  /** Schema名称 */
  SchemaName: string;
}

declare interface DescribeCatalogTableNamesResponse {
  /** Table名称列表 */
  TableNames?: NameIdentifier[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCatalogsRequest {
  /** 数据目录 ID */
  CatalogId?: string;
  /** 数据目录名称 */
  Name?: string;
  /** 操作人 uin */
  Operator?: string;
  /** 排序字段，支持 CreateTime / UpdateTime（默认 UpdateTime） */
  Sort?: string;
  /** true:升序（默认）/ false:降序 */
  Asc?: string;
  /** 分页大小 */
  Limit?: number;
  /** 分页偏移 */
  Offset?: number;
  /** 状态：0 注册中 / 1 待测试 / 2 连接成功 / 3 连接失败 / 4 删除中 / 5 已删除枚举值：0： 注册中 */
  Status?: number;
  /** 数据目录类型枚举值：LAKEHOUSE： lakehouse类型 */
  Type?: string;
  /** 在这个时间之后创建（时间戳） */
  CreatedAfter?: number;
  /** 在这个时间之前创建（时间戳） */
  CreatedBefore?: number;
}

declare interface DescribeCatalogsResponse {
  /** Catalog详细信息列表 */
  Catalogs?: CatalogConfig[];
  /** Catalog总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClsTopicsRequest {
  /** 日志主题名称（模糊匹配），可为空 */
  TopicName?: string;
  /** 日志主题 ID（精确匹配），可为空 */
  TopicId?: string;
  /** 分页偏移量，从 0 开始，默认 0 */
  Offset?: number;
  /** 分页每页条数，默认 20，最大 100 */
  Limit?: number;
}

declare interface DescribeClsTopicsResponse {
  /** 满足条件的日志主题总数（与入参 Limit 无关） */
  TotalCount?: number;
  /** 日志主题列表 */
  Topics?: ClsTopicItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterEventLogSwitchRequest {
  /** TKE 集群 ID */
  ClusterId: string;
}

declare interface DescribeClusterEventLogSwitchResponse {
  /** TKE 集群 ID（回显） */
  ClusterId?: string;
  /** 事件日志是否已开启 */
  Enable?: boolean;
  /** 关联的 CLS 日志集 ID（Enable=true 时返回） */
  LogsetId?: string;
  /** 关联的 CLS 日志主题 ID（Enable=true 时返回） */
  TopicId?: string;
  /** 关联的 CLS 日志主题所在地域（Enable=true 时返回） */
  TopicRegion?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterGroupClustersRequest {
  /** 计算组 ID */
  Id: string;
  /** 返回样例 ClusterId 的最大数量（默认 5） */
  SampleLimit?: number;
  /** Cluster 状态列表枚举值：running： 运行中 */
  Status?: string[];
}

declare interface DescribeClusterGroupClustersResponse {
  /** 活跃 cluster 总数 */
  Count?: number;
  /** 前 N 个样例 */
  SampleClusters?: RayClusterEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterGroupRequest {
  /** 集群组 ID */
  Id: string;
  /** 是否包含已软删除的记录（默认 false，仅返回活跃记录；true 时允许返回 deleted=1 的记录，用于悬挂 cluster 回显场景） */
  IncludeDeleted?: boolean;
}

declare interface DescribeClusterGroupResponse {
  /** 集群组 ID（系统生成） */
  Id?: string;
  /** 集群组名称（同一 AppId 下唯一） */
  Name?: string;
  /** 集群组描述 */
  Description?: string;
  /** 集群组配置 */
  Config?: string;
  /** 应用 ID（多租户） */
  AppId?: number;
  /** 创建者主账号 UIN */
  Uin?: string;
  /** 创建者子账号 UIN */
  SubAccountUin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number;
  /** 是否已软删除（false=活跃，true=已删除） */
  Deleted?: boolean;
  /** 删除时间（软删时写入，活跃记录为 null） */
  DeleteTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterMonitorInfosRequest {
  /** 引擎Id */
  DataEngineId: string;
  /** 任务创建时间的起始时间 */
  TimeStart?: string;
  /** 任务创建时间的结束时间 */
  TimeEnd?: string;
  /** 指标名称 */
  MetricName?: string;
}

declare interface DescribeClusterMonitorInfosResponse {
  /** 集群监控信息列表 */
  Info?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDLCCatalogAccessRequest {
  /** 显示条数 */
  Limit?: number;
  /** 记录数量 */
  Offset?: number;
  /** 过滤条件 */
  Filter?: Filter;
}

declare interface DescribeDLCCatalogAccessResponse {
  /** 总数 */
  TotalCount?: number;
  /** DLCCatalog授权列表 */
  Rows?: DLCCatalogAccess[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDMSDatabaseRequest {
  /** 数据库名称 */
  Name?: string;
  /** schema名称 */
  SchemaName?: string;
  /** 匹配规则，只支持填* */
  Pattern?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DescribeDMSDatabaseResponse {
  /** 数据库名称 */
  Name?: string;
  /** schema名称 */
  SchemaName?: string;
  /** 存储地址 */
  Location?: string;
  /** 数据对象 */
  Asset?: Asset;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDMSPartitionsRequest {
  /** 数据库名 */
  DatabaseName: string;
  /** 表名称 */
  TableName: string;
  /** schema名称 */
  SchemaName?: string;
  /** 名称 */
  Name?: string;
  /** 单个分区名称，精准匹配 */
  Values?: string[];
  /** 多个分区名称，精准匹配 */
  PartitionNames?: string[];
  /** 多个分区字段的匹配，模糊匹配 */
  PartValues?: string[];
  /** 过滤SQL */
  Filter?: string;
  /** 最大分区数量 */
  MaxParts?: number;
  /** 翻页跳过数量 */
  Offset?: number;
  /** 页面数量 */
  Limit?: number;
  /** 表达式 */
  Expression?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DescribeDMSPartitionsResponse {
  /** 分区信息 */
  Partitions?: DMSPartition[];
  /** 总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDMSTableRequest {
  /** 数据库名称 */
  DbName?: string;
  /** 数据库schema名称 */
  SchemaName?: string;
  /** 表名称 */
  Name?: string;
  /** catalog类型 */
  Catalog?: string;
  /** 查询关键词 */
  Keyword?: string;
  /** 查询模式，只支持填* */
  Pattern?: string;
  /** 表类型 */
  Type?: string;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DescribeDMSTableResponse {
  /** 基础对象 */
  Asset?: Asset;
  /** 视图文本 */
  ViewOriginalText?: string;
  /** 视图文本 */
  ViewExpandedText?: string;
  /** hive维护版本 */
  Retention?: number;
  /** 存储对象 */
  Sds?: DMSSds;
  /** 分区列 */
  PartitionKeys?: DMSColumn[] | null;
  /** 分区 */
  Partitions?: DMSPartition[] | null;
  /** 表类型 */
  Type?: string;
  /** 数据库名称 */
  DbName?: string;
  /** Schame名称 */
  SchemaName?: string;
  /** 存储大小 */
  StorageSize?: number;
  /** 记录数量 */
  RecordCount?: number;
  /** 生命周期 */
  LifeTime?: number;
  /** 最后访问时间 */
  LastAccessTime?: string;
  /** 数据更新时间 */
  DataUpdateTime?: string;
  /** 结构更新时间 */
  StructUpdateTime?: string;
  /** 列 */
  Columns?: DMSColumn[] | null;
  /** 表名称 */
  Name?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDMSTablesRequest {
  /** 数据库名称 */
  DbName?: string;
  /** 数据库schema名称 */
  SchemaName?: string;
  /** 表名称 */
  Name?: string;
  /** catalog类型 */
  Catalog?: string;
  /** 查询关键词 */
  Keyword?: string;
  /** 查询模式，只支持填* */
  Pattern?: string;
  /** 表类型 */
  Type?: string;
  /** 筛选参数：更新开始时间 */
  StartTime?: string;
  /** 筛选参数：更新结束时间 */
  EndTime?: string;
  /** 分页参数 */
  Limit?: number;
  /** 分页参数 */
  Offset?: number;
  /** 排序字段：create_time：创建时间 */
  Sort?: string;
  /** 排序字段：true：升序（默认），false：降序 */
  Asc?: boolean;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DescribeDMSTablesResponse {
  /** DMS元数据列表信息 */
  TableList?: DMSTableInfo[] | null;
  /** 统计值 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEngineEventsRequest {
  /** 虚拟集群名称 */
  DataEngineName: string;
  /** 返回数量，默认为10，最大为100 */
  Limit?: number;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 资源组id */
  SessionId?: string;
  /** 查询开始时间，用于筛选资源组启停事件的时间范围，不传则不限制开始时间参数格式：YYYY-mm-dd HH:MM:SS */
  StartTime?: string;
  /** 查询结束时间，用于筛选资源组启停事件的时间范围，不传则不限制结束时间。需大于等于 StartTime参数格式：YYYY-mm-dd HH:MM:SS */
  EndTime?: string;
}

declare interface DescribeDataEngineEventsResponse {
  /** 事件详细信息 */
  Events?: HouseEventsInfo[] | null;
  /** 分页号 */
  Page?: number;
  /** 分页大小 */
  Size?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 总条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEngineImageVersionsRequest {
  /** 引擎类型：SparkSQL、PrestoSQL、SparkBatch、StandardSpark、StandardPresto */
  EngineType: string;
  /** 排序字段: InsertTime（插入时间，默认），UpdateTime（更新时间） */
  Sort?: string;
  /** 排序方式：false（降序，默认），true（升序） */
  Asc?: boolean;
}

declare interface DescribeDataEngineImageVersionsResponse {
  /** 集群大版本镜像信息列表 */
  ImageParentVersions?: DataEngineImageVersion[];
  /** 总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEnginePythonSparkImagesRequest {
  /** 集群镜像小版本ID */
  ChildImageVersionId: string;
}

declare interface DescribeDataEnginePythonSparkImagesResponse {
  /** PYSPARK镜像信息列表 */
  PythonSparkImages?: PythonSparkImage[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEngineRequest {
  /** House名称 */
  DataEngineName: string;
}

declare interface DescribeDataEngineResponse {
  /** 数据引擎详细信息 */
  DataEngine?: DataEngineInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEngineSessionParametersRequest {
  /** 引擎id */
  DataEngineId: string;
  /** 引擎名称，当指定引擎名称后优先使用名称获取配置 */
  DataEngineName?: string;
}

declare interface DescribeDataEngineSessionParametersResponse {
  /** 集群Session配置列表 */
  DataEngineParameters?: DataEngineImageSessionParameter[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEnginesRequest {
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 过滤类型，支持如下的过滤类型，传参Name应为以下其中一个, data-engine-name - String（数据引擎名称）：engine-type - String（引擎类型：spark：spark 引擎，presto：presto引擎），state - String (数据引擎状态 -2已删除 -1失败 0初始化中 1挂起 2运行中 3准备删除 4删除中) ， mode - String（计费模式 0共享模式 1按量计费 2包年包月） ， create-time - String（创建时间，10位时间戳） message - String （描述信息），cluster-type - String (集群资源类型 spark_private/presto_private/presto_cu/spark_cu/kyuubi_cu)，engine-id - String（数据引擎ID），key-word - String（数据引擎名称或集群资源类型或描述信息模糊搜索），engine-exec-type - String（引擎执行任务类型，SQL/BATCH），engine-network-id - String（引擎网络Id） */
  Filters?: Filter[];
  /** 排序字段，支持如下字段类型，create-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc。 */
  Sorting?: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 已废弃，请使用DatasourceConnectionNameSet */
  DatasourceConnectionName?: string;
  /** 是否不返回共享引擎，true不返回共享引擎，false可以返回共享引擎 */
  ExcludePublicEngine?: boolean;
  /** 参数应该为引擎权限类型，有效类型："USE", "MODIFY", "OPERATE", "MONITOR", "DELETE" */
  AccessTypes?: string[];
  /** 引擎执行任务类型，有效值：SQL/BATCH，默认为SQL */
  EngineExecType?: string;
  /** 引擎类型，有效值：spark/presto/kyuubi，为空时默认获取非kyuubi引擎（网关引擎） */
  EngineType?: string;
  /** 网络配置列表，若传入该参数，则返回网络配置关联的计算引擎 */
  DatasourceConnectionNameSet?: string[];
  /** 引擎版本，有效值：Native/SuperSQL，为空时默认获取SuperSQL引擎 */
  EngineGeneration?: string;
  /** 引擎类型，支持：SparkSQL、SparkBatch、PrestoSQL、Kyuubi */
  EngineTypeDetail?: string;
  /** 默认 false, 为 true 时仅列出具有洞察 listener 的引擎 */
  ListHasListener?: boolean;
}

declare interface DescribeDataEnginesResponse {
  /** 数据引擎列表 */
  DataEngines?: DataEngineInfo[] | null;
  /** 总条数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataEnginesScaleDetailRequest {
  /** 引擎名称列表 */
  DataEngineNames?: string[];
  /** 开始时间，时间格式：yyyy-MM-dd HH:mm:ss，最长查询一个月内的记录 */
  StartTime?: string;
  /** 结束时间，时间格式：yyyy-MM-dd HH:mm:ss，最长查询一个月内的记录 */
  EndTime?: string;
}

declare interface DescribeDataEnginesScaleDetailResponse {
  /** 引擎规格统计详细信息 */
  Scales?: DataEngineScaleInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataMaskStrategiesRequest {
  /** 分页参数，单页返回数据量，默认10 */
  Limit?: number;
  /** 分页参数，数据便偏移量，默认0 */
  Offset?: number;
  /** 过滤字段，strategy-name: 按策略名称搜索 */
  Filters?: Filter[];
}

declare interface DescribeDataMaskStrategiesResponse {
  /** 总数据脱敏策略数 */
  TotalCount?: number;
  /** 数据脱敏策略列表 */
  Strategies?: DataMaskStrategy[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseRequest {
  /** 数据库名称 */
  DatabaseName: string;
  /** 数据连接名称，不填默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
}

declare interface DescribeDatabaseResponse {
  /** 数据库信息 */
  DatabaseInfo?: DatabaseResponseInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabasesRequest {
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 数据偏移量，从0开始，默认为0。 */
  Offset?: number;
  /** 模糊匹配，库名关键字。 */
  KeyWord?: string;
  /** 数据源唯名称，该名称可以通过DescribeDatasourceConnection接口查询到。默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
  /** 排序字段，CreateTime：创建时间，Name：数据库名称 */
  Sort?: string;
  /** 排序类型：false：降序（默认）、true：升序 */
  Asc?: boolean;
  /** 查询类型：all：全部数据（默认）、permission：有权限的数据注意：此字段需要开启白名单使用，如果需要使用，请提交工单联系我们。 */
  DescribeType?: string;
}

declare interface DescribeDatabasesResponse {
  /** 数据库对象列表。 */
  DatabaseList?: DatabaseResponseInfo[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatasourceConnectionRequest {
  /** 连接ID列表，指定要查询的连接ID */
  DatasourceConnectionIds?: string[];
  /** 过滤条件，当前支持的过滤键为：DatasourceConnectionName（数据源连接名）。DatasourceConnectionType （数据源连接连接类型） */
  Filters?: Filter[];
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认20，最大值100 */
  Limit?: number;
  /** 排序字段，支持如下字段类型，create-time（默认，创建时间）、update-time（更新时间） */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为desc */
  Sorting?: string;
  /** 筛选字段：起始时间 */
  StartTime?: string;
  /** 筛选字段：截止时间 */
  EndTime?: string;
  /** 连接名称列表，指定要查询的连接名称 */
  DatasourceConnectionNames?: string[];
  /** 连接类型，支持Mysql/HiveCos/Kafka/DataLakeCatalog */
  DatasourceConnectionTypes?: string[];
  /** 返回指定hive版本的数据源，该参数指定后，会过滤掉该参数指定版本以外的hive数据源，非hive数据源正常返回 */
  HiveVersion?: string[];
}

declare interface DescribeDatasourceConnectionResponse {
  /** 数据连接总数 */
  TotalCount?: number;
  /** 数据连接对象集合 */
  ConnectionSet?: DatasourceConnectionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEmrClusterInfoRequest {
  /** EMR 集群 ID，例如 emr-40ybwbbn */
  InstanceId: string;
}

declare interface DescribeEmrClusterInfoResponse {
  /** EMR 集群 ID，例如 emr-40ybwbbn */
  ClusterId?: string;
  /** EMR 集群名称 */
  ClusterName?: string;
  /** 集群绑定的 COS Bucket 名称 */
  CosBucket?: string;
  /** 关联的 TKE 集群 ID，例如 cls-xxxxxxxx */
  TkeClusterId?: string;
  /** 集群资源用量（Cpu / Mem） */
  ResourceUsage?: EmrResourceUsage | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEngineNetworksRequest {
  /** 排序字段 */
  SortBy?: string;
  /** 升序，降序 */
  Sorting?: string;
  /** 过滤条件可选，engine-network-id--引擎网络ID，engine-network-state--引擎网络状态 */
  Filters?: Filter[];
  /** 数据条数 */
  Limit?: number;
  /** 偏移量 */
  Offset?: number;
}

declare interface DescribeEngineNetworksResponse {
  /** 引擎网络信息 */
  EngineNetworkInfos?: EngineNetworkInfo[];
  /** 总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEngineNodeSpecRequest {
  /** 引擎名称 */
  DataEngineName?: string;
}

declare interface DescribeEngineNodeSpecResponse {
  /** driver可用的规格 */
  DriverSpec?: SpecInfo[] | null;
  /** executor可用的规格 */
  ExecutorSpec?: SpecInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEngineUsageInfoRequest {
  /** 数据引擎ID */
  DataEngineId: string;
}

declare interface DescribeEngineUsageInfoResponse {
  /** 集群总规格 */
  Total?: number;
  /** 已占用集群规格 */
  Used?: number;
  /** 剩余集群规格 */
  Available?: number;
  /** 剩余集群规格百分比 */
  AvailPercent?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFlowDetailListRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 页码，从1开始，默认为1 */
  Page?: number;
  /** 每页返回数量，默认为10 */
  PageSize?: number;
}

declare interface DescribeFlowDetailListResponse {
  /** 流程详情列表 */
  FlowDetailList?: FlowDetail[];
  /** 总记录数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFlowListRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 页码，从1开始，默认为1 */
  Page?: number;
  /** 每页返回数量，默认为10 */
  PageSize?: number;
}

declare interface DescribeFlowListResponse {
  /** 流程列表 */
  FlowInfoList?: FlowInfo[];
  /** 总记录数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeForbiddenTableProRequest {
}

declare interface DescribeForbiddenTableProResponse {
  /** 被禁用的表属性列表，该列表的属性不可进行增删改操作 */
  ForbiddenTableProperties?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobDefinitionDetailRequest {
  /** 作业定义 ID。必填。 */
  JobDefinitionId: string;
}

declare interface DescribeJobDefinitionDetailResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobDefinitionsRequest {
  /** 页码，从1开始，默认为1. */
  Page?: number;
  /** 每页返回数量，默认为10. */
  PageSize?: number;
  /** 高级过滤条件列表，元素 Name 为过滤字段名（PascalCase，可用字段与操作符约束见各接口 Filters 说明），Values 为过滤值列表；未列入白名单或非 PascalCase 的 Name 报 InvalidParameter。 */
  Filters?: Filter[];
  /** 排序字段列表，元素 Field 为排序字段名（PascalCase，与响应字段命名对齐，可用字段见各接口 SortFields 说明），Order 为排序方向（ASC/DESC，不传默认 DESC）；未列入白名单或非 PascalCase 的 Field 报 InvalidParameter。 */
  SortFields?: SortField[];
  /** 创建时间下限（Unix 毫秒时间戳）。 */
  CreateTimeStart?: number;
  /** 创建时间上限（Unix 毫秒时间戳）。 */
  CreateTimeEnd?: number;
  /** 作业实例计数时间窗口（毫秒时长）。不传时默认 7 天。 */
  InstanceTimeRange?: number;
}

declare interface DescribeJobDefinitionsResponse {
  /** 总记录数. */
  Total?: number;
  /** 作业定义列表项。 */
  Items?: JobDefinitionItemInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobDetailRequest {
  /** 作业唯一标识符（ID）。必填。 */
  JobId: string;
}

declare interface DescribeJobDetailResponse {
  /** 作业详情，JSON 嵌套在 JobDetail 键下。 */
  JobDetail?: JobDetailInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobListRequest {
  /** 页码，从1开始，默认为1. */
  Page?: number;
  /** 每页返回数量，默认为10. */
  PageSize?: number;
  /** 高级过滤条件列表，元素 Name 为过滤字段名（PascalCase，可用字段与操作符约束见各接口 Filters 说明），Values 为过滤值列表；未列入白名单或非 PascalCase 的 Name 报 InvalidParameter。 */
  Filters?: Filter[];
  /** 排序字段列表，元素 Field 为排序字段名（PascalCase，与响应字段命名对齐，可用字段见各接口 SortFields 说明），Order 为排序方向（ASC/DESC，不传默认 DESC）；未列入白名单或非 PascalCase 的 Field 报 InvalidParameter。 */
  SortFields?: SortField[];
  /** 创建时间下限（Unix 毫秒时间戳）。 */
  CreateTimeStart?: number;
  /** 创建时间上限（Unix 毫秒时间戳）。 */
  CreateTimeEnd?: number;
}

declare interface DescribeJobListResponse {
  /** 总记录数. */
  Total?: number;
  /** 作业摘要列表。 */
  Items?: JobBriefInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobLogRequest {
  /** 作业 ID（必填）。 */
  JobId: string;
  /** 日志类型（必填）。可选值：SPARK_SQL_OPERATION / SPARK_BATCH_OPERATION / SPARK_LAUNCH / SPARK_DRIVER_STDOUT / SPARK_DRIVER_LOG4J / SPARK_EXECUTOR_STDOUT / SPARK_EXECUTOR_LOG4J。 */
  LogType?: string;
  /** Statement 序号（1-based，仅 LogType=SPARK_SQL_OPERATION 时可传），定位多语句作业中的具体语句。 */
  StatementIndex?: number;
  /** 分页游标（首页不传，后续页原样透传上一响应的 Cursor；不透明，无需解析）。无法续读时以 HasMore=false 终止分页。 */
  Cursor?: string;
  /** 返回上限（行数），范围 [1, 1000]。 */
  Limit?: number;
  /** 关键词过滤。 */
  Keyword?: string;
  /** Pod 名称过滤。 */
  PodName?: string;
  /** 日志级别过滤。取值：ERROR / WARN / INFO / DEBUG / TRACE，非法值拒绝。 */
  LogLevel?: string;
  /** 起始时间，Unix 毫秒。 */
  From?: number;
  /** 结束时间，Unix 毫秒。 */
  To?: number;
}

declare interface DescribeJobLogResponse {
  /** 日志行数据。 */
  Lines?: string[];
  /** 下一页游标（不透明令牌，原样透传回请求即可；无更多日志时不返回）。 */
  Cursor?: string;
  /** 是否还有更多日志。 */
  HasMore?: boolean;
  /** 日志条目列表。 */
  Results?: ClsLogEntry[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobResultRequest {
  /** 作业唯一标识符（ID）。必填。 */
  JobId: string;
  /** 页码，从1开始，默认为1. */
  Page?: number;
  /** 每页返回数量，默认为10. */
  PageSize?: number;
  /** Statement 序号（1-based），多语句作业时指定；缺省为 0，取整作业第一个结果集. */
  StatementIndex?: number;
}

declare interface DescribeJobResultResponse {
  /** 总记录数. */
  Total?: number;
  /** 作业 ID。 */
  JobId?: string;
  /** 结果状态（对客）：SUCCEEDED（结果集可用，含 0 行——DDL/DML 等无结果集语句亦归入此类，message 说明）/ UNAVAILABLE（终态无结果：statement 已失败或取消）/ ERROR（结果集拉取出错）/ NOT_READY（结果未就绪）/ NOT_SUPPORTED（作业形态不产出结果集）。 */
  State?: string;
  /** 状态描述（SUCCEEDED 0 行时为无结果集说明；ERROR 为错误信息；UNAVAILABLE 为 statement 失败/取消原因）。 */
  Message?: string;
  /** 列定义列表（按结果集列顺序；State=SUCCEEDED 才有）。 */
  Columns?: ResultColumn[];
  /** 结果集全量行数（未按在线展示上限封顶）。Total 为在线可见行数，二者不等说明仅部分行可内联查看，完整结果通过 Download 获取。 */
  TotalRows?: number;
  /** 行数据（State=SUCCEEDED 才有），每行为 {"Values": [单元格值...]} 数组。 */
  Rows?: ResultRow[];
  /** 下载链接（结果集可用时按需返回；结果过大无法内联展示时仅返回 Download）。 */
  Download?: DownloadInfo;
  /** 本页内容是否因响应大小限制被截断（单元格/行超限，结果集仅 1 行时也可能触发）。行数超过在线展示上限不由本标记表达，以 TotalRows > Total 判断，完整结果通过 Download 获取. */
  Truncated?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLakeFsDirSummaryRequest {
}

declare interface DescribeLakeFsDirSummaryResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLakeFsInfoRequest {
}

declare interface DescribeLakeFsInfoResponse {
  /** 托管存储信息 */
  LakeFsInfos?: LakeFsInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLakeFsTaskResultRequest {
  /** 需要访问的任务结果路径 */
  FsPath: string;
}

declare interface DescribeLakeFsTaskResultResponse {
  /** 路径的访问实例 */
  AccessToken?: LakeFileSystemToken;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMCPSubUinRequest {
}

declare interface DescribeMCPSubUinResponse {
  /** 子 Uin */
  Subuin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMCPTaskRequest {
  /** 任务 ID */
  TaskId?: string;
}

declare interface DescribeMCPTaskResponse {
  /** 任务详细信息 */
  TaskInfo?: MCPTaskInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMCPTaskResultRequest {
  /** 任务ID */
  TaskId: string;
  /** 下一次请求数据 */
  NextToken?: string;
}

declare interface DescribeMCPTaskResultResponse {
  /** 任务结果信息 */
  TaskResult?: MCPTaskResultInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMlFlowConfigRequest {
  /** 训练实例 ID */
  InstanceId: string;
}

declare interface DescribeMlFlowConfigResponse {
  /** MLflow 的实验 ID，对应训练作业配置 */
  ExperimentID?: string;
  /** MLflow 的 RunID，对应训练作业实例 ID */
  RunID?: string;
  /** 实例级 MLflow 模式：local / remote / none。云上一般为 Remote枚举值：remote： 使用远程 MLflow local： 使用本地启动的 MLflownone： 不启用 MLflow */
  MlFlowMode?: string;
  /** 实例级 MLflow 访问 URL */
  MlFlowUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMlflowServerEventsRequest {
  /** MlFlowServer的ID */
  ServerId?: string;
  /** 查询起始时间，单位ms */
  StartTime?: number;
  /** 查询结束时间，单位ms */
  EndTime?: number;
  /** 翻页上下文，首次查询不传，后续翻页传入上一次返回的 Context 值 */
  Context?: string;
  /** 事件类型过滤，仅允许 ASCII 字母（如 Normal、Warning） */
  EventType?: string;
  /** 每次查询数量 */
  PageSize?: number;
  /** 排序字段，目前只支持EventTime */
  SortFields?: SortField[];
}

declare interface DescribeMlflowServerEventsResponse {
  /** 翻页上下文，下一次分页请求时传入此值 */
  Context?: string;
  /** 是否已经返回所有符合条件的日志，true 表示已全部返回 */
  ListOver?: boolean;
  /** 本次检索实际使用的起始时间（Unix 时间戳，毫秒） */
  StartTime?: number;
  /** 本次检索实际使用的结束时间（Unix 时间戳，毫秒） */
  EndTime?: number;
  /** 事件列表 */
  Events?: EventItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMlflowServerPodsRequest {
  /** MlFlowServer所使用的ID */
  ServerId?: string;
}

declare interface DescribeMlflowServerPodsResponse {
  /** MlFlowServer的Pod列表，实际上只有1个POD */
  Items?: PodItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMlflowServerRequest {
  /** MlFlowServer的ID */
  ServerId?: string;
}

declare interface DescribeMlflowServerResponse {
  /** MlFlowServer的详情 */
  MlFlowServer?: MlFlowServerInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelEnginesRequest {
  /** 模型业务唯一标识 */
  ModelUid: string;
}

declare interface DescribeModelEnginesResponse {
  /** 可用的推理引擎列表 */
  Engines?: InferenceEngineInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelTaskOptionsRequest {
  /** 模型类型（如 LLM、Embedding、ML），不传返回全部类型的 Tasks */
  ModelType?: string;
}

declare interface DescribeModelTaskOptionsResponse {
  /** 各模型类型对应的可选任务列表 */
  TaskOptions?: TaskOptions[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNativeSparkSessionsRequest {
  /** 引擎ID */
  DataEngineId?: string;
  /** 资源组ID */
  ResourceGroupId?: string;
  /** 项目ID */
  ProjectId?: string;
  /** 用户Uin */
  UserUin?: string;
}

declare interface DescribeNativeSparkSessionsResponse {
  /** spark session列表 */
  SparkSessionsList?: SparkSessionInfo[];
  /** 资源组总规格 */
  TotalSpec?: number;
  /** 资源组当前可用规格 */
  TotalAvailable?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNetworkConnectionsRequest {
  /** 网络配置类型 */
  NetworkConnectionType?: number;
  /** 计算引擎名称 */
  DataEngineName?: string;
  /** 数据源vpcid */
  DatasourceConnectionVpcId?: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 网络配置名称 */
  NetworkConnectionName?: string;
}

declare interface DescribeNetworkConnectionsResponse {
  /** 总条数 */
  TotalCount: number;
  /** 网络配置列表 */
  NetworkConnectionSet: NetworkConnection[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionLogRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** 分页参数，默认200 */
  Limit?: number;
  /** 分页参数，默认0 */
  Offset?: number;
}

declare interface DescribeNotebookSessionLogResponse {
  /** 日志信息，默认获取最新的200条 */
  Logs?: string[];
  /** 分页参数，默认200 */
  Limit?: number;
  /** 分页参数，默认0 */
  Offset?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionRequest {
  /** Session唯一标识 */
  SessionId: string;
}

declare interface DescribeNotebookSessionResponse {
  /** Session详情信息 */
  Session?: NotebookSessionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionStatementRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** Session Statement唯一标识 */
  StatementId: string;
  /** 任务唯一标识 */
  TaskId?: string;
}

declare interface DescribeNotebookSessionStatementResponse {
  /** Session Statement详情 */
  NotebookSessionStatement?: NotebookSessionStatementInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionStatementSqlResultRequest {
  /** 任务唯一ID */
  TaskId: string;
  /** 返回结果的最大行数，范围0~1000，默认为1000. */
  MaxResults?: number;
  /** 上一次请求响应返回的分页信息。第一次可以不带，从头开始返回数据，每次返回MaxResults字段设置的数据量。 */
  NextToken?: string;
  /** 批次Id */
  BatchId?: string;
  /** 返回结果集中字段值长度截取，如果超过该长度则截取到该长度 */
  DataFieldCutLen?: number;
}

declare interface DescribeNotebookSessionStatementSqlResultResponse {
  /** 任务Id */
  TaskId?: string;
  /** 结果数据 */
  ResultSet?: string;
  /** schema */
  ResultSchema?: Column[];
  /** 分页信息 */
  NextToken?: string;
  /** 存储结果地址 */
  OutputPath?: string;
  /** 引擎计算耗时 */
  UseTime?: number;
  /** 结果条数 */
  AffectRows?: number;
  /** 数据扫描量 */
  DataAmount?: number;
  /** spark ui地址 */
  UiUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionStatementsRequest {
  /** Session唯一标识 */
  SessionId: string;
  /** 批任务id */
  BatchId: string;
}

declare interface DescribeNotebookSessionStatementsResponse {
  /** Session Statement详情 */
  NotebookSessionStatements?: NotebookSessionStatementBatchInformation;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNotebookSessionsRequest {
  /** DLC Spark作业引擎名称 */
  DataEngineName: string;
  /** Session状态，包含：not_started（未启动）、starting（已启动）、idle（等待输入）、busy(正在运行statement)、shutting_down（停止）、error（异常）、dead（已退出）、killed（被杀死）、success（正常停止） */
  State?: string[];
  /** 排序字段（默认按创建时间） */
  SortFields?: string[];
  /** 排序字段：true：升序、false：降序（默认） */
  Asc?: boolean;
  /** 分页参数，默认10 */
  Limit?: number;
  /** 分页参数，默认0 */
  Offset?: number;
  /** 过滤类型，支持如下的过滤类型，传参Name应为以下其中一个, engine-generation - String（引擎时代： supersql：supersql引擎，native：标准引擎）：notebook-keyword - String（数据引擎名称或sessionid或sessionname的模糊搜索） */
  Filters?: Filter[];
}

declare interface DescribeNotebookSessionsResponse {
  /** session总数量 */
  TotalElements?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 当前页码 */
  Page?: number;
  /** 当前页数量 */
  Size?: number;
  /** session列表信息 */
  Sessions?: NotebookSessions[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOtherCHDFSBindingListRequest {
  /** 桶名 */
  BucketId: string;
}

declare interface DescribeOtherCHDFSBindingListResponse {
  /** 非DLC 产品绑定列表 */
  OtherCHDFSBindingList?: OtherCHDFSBinding[];
  /** 总记录数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePartitionDetailRequest {
  /** 分区编码 */
  PartitionCode: string;
}

declare interface DescribePartitionDetailResponse {
  /** 分区详情 */
  PartitionDetail?: PartitionDetail;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePartitionMonitorOverviewRequest {
  /** 资源分区编码 */
  PartitionCode: string;
  /** 资源组（队列）名称，可选。不传时返回 partition 维度指标（含 pending_workloads / admission_wait_seconds / top_queue_by_cpu 排队卡片、_limit_business 计费口径已使用量、quota_total 配额、postpay_month_consumed_total 当月已消耗）；传入时切换为 queue 维度：仅返回 queue 前缀指标（queue_limit_business 计费口径已使用量 / queue_admitted Kueue 对照口径 / queue_pending_workloads / queue_admission_wait_seconds）+ 该队列的配额指标（cpu_quota_total / memory_quota_total / gpu_quota_total / vram_quota_total，数值来自队列的 resource_usage 而非分区 resource_config）+ postpay_month_consumed_total */
  QueueName?: string;
  /** 指标 key 过滤列表，为空则返回全部指标 */
  MetricKeys?: string[];
}

declare interface DescribePartitionMonitorOverviewResponse {
  /** 监控指标列表 */
  Metrics?: MetricValue[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePartitionQueuesRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 筛选条件列表 */
  Filters?: Filter[];
  /** 页码 */
  Page?: number;
  /** 每页返回数量 */
  PageSize?: number;
  /** 是否返回队列实时余量（ResourceQuotas），默认 false 不返回。余量需实时查询 Prometheus，仅在需要时透传 true。Used 为计费 spec 口径（队列内业务容器 Pod limits，经 kube_pod_labels 队列过滤），依赖 kube_pod_labels 指标采集 */
  ShowResourceQuotas?: boolean;
}

declare interface DescribePartitionQueuesResponse {
  /** 队列列表 */
  QueueList?: QueueInfo[];
  /** 默认队列信息 */
  DefaultQueue?: QueueInfo;
  /** 总记录数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePartitionsRequest {
  /** 页码，从1开始，默认为1 */
  Page?: number;
  /** 每页返回数量，默认为10 */
  PageSize?: number;
  /** 排序字段列表，按数组顺序依次应用，可选 */
  SortFields?: SortField[];
  /** 筛选条件列表，多个条件之间为AND关系，可选 */
  Filters?: Filter[];
}

declare interface DescribePartitionsResponse {
  /** 资源包列表 */
  Partitions?: PartitionInfo[];
  /** 总记录数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePostTrainingPresetRequest {
  /** 使用的大模型微调算法枚举值：sft： Supervised Fine-Tuning，监督微调dpo： Direct Preference Optimization，模型偏好训练微调grpo： Group Relative Policy Optimization，组相对策略优化 */
  Mode: string;
  /** 训练模式，会根据不同训练模式推荐不同的训练参数枚举值：balanced： 均衡模式，标准配置，兼顾训练速度和模型效果quality： 质量优先，更低学习率 / 更多轮次 / 更大 LoRA rank，追求最佳效果speed： 速度优先，大 batch / 关闭 grad_ckpt / 短序列，最快迭代验证custom： 自定义模式，手动调整各项参数默认值：balanced */
  TrainingMode: string;
  /** 参数微调方式枚举值：lora： 轻量级微调大模型的方法full： 全参数大模型微调 */
  FineTuneType: string;
  /** 模型参数大小，如 0.8B，就是 0.8的参数量。370B 模型，就是 370 */
  ParameterSize?: number;
}

declare interface DescribePostTrainingPresetResponse {
  /** 推荐的训练资源 */
  Resource?: PostTrainingResources;
  /** 推荐的训练参数 */
  TrainingParams?: TrainingParams;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRecommendedParamsRequest {
  /** 模型业务唯一标识 */
  ModelUid: string;
  /** 推理引擎 ID，如 vllm、xgboost（必填） */
  Engine: string;
}

declare interface DescribeRecommendedParamsResponse {
  /** 推荐来源: builtin | matched | default */
  Source?: string | null;
  /** 推荐的高级参数 */
  AdvancedParams?: RecommendedAdvancedParams | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeResourceGroupUsageInfoRequest {
  /** 资源组ID */
  SessionId: string;
}

declare interface DescribeResourceGroupUsageInfoResponse {
  /** 资源上限 */
  Total?: number;
  /** 已占用资源 */
  Used?: number;
  /** 剩余可用资源 */
  Available?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeResultDownloadRequest {
  /** 查询任务Id */
  DownloadId: string;
}

declare interface DescribeResultDownloadResponse {
  /** 下载文件路径 */
  Path?: string;
  /** 任务状态 init | queue | format | compress | success| timeout | error */
  Status?: string;
  /** 任务异常原因 */
  Reason?: string;
  /** 临时SecretId */
  SecretId?: string;
  /** 临时SecretKey */
  SecretKey?: string;
  /** 临时Token */
  Token?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSaleRegionsRequest {
}

declare interface DescribeSaleRegionsResponse {
  /** 可售卖地域列表 */
  RegionList?: RegionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSaleResourceInfoRequest {
}

declare interface DescribeSaleResourceInfoResponse {
  /** 可售卖资源规格列表，包含规格、步长、单账户上限、以及库存情况 */
  SaleResourceInfoList?: ResourceSaleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSchemaNamesPageRequest {
  /** 数据目录名称 */
  CatalogName: string;
  /** 分页大小 */
  Limit?: number;
  /** 分页偏移 */
  Offset?: number;
  /** 是否快照分页 */
  SnapshotBased?: boolean;
  /** 快照 ID */
  SnapshotId?: string;
  /** SQL查询格式匹配 */
  SchemaNamePattern?: string;
}

declare interface DescribeSchemaNamesPageResponse {
  /** 数据库名称列表 */
  SchemaNames?: NameIdentifier[];
  /** 总数 */
  TotalCount?: number;
  /** 快照 ID */
  SnapshotId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScriptsRequest {
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 按字段排序，支持如下字段类型，update-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序，默认asc */
  Sorting?: string;
  /** 过滤条件，如下支持的过滤类型，传参Name应为其一script-id - String - （过滤条件）script-id取值形如：157de0d1-26b4-4df2-a2d0-b64afc406c25。script-name-keyword - String - （过滤条件）数据表名称,形如：script-test。 */
  Filters?: Filter[];
}

declare interface DescribeScriptsResponse {
  /** Script列表 */
  Scripts?: Script[] | null;
  /** 实例总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionImageVersionRequest {
  /** 引擎Id */
  DataEngineId: string;
  /** 框架类型：machine-learning、python、spark-ml */
  FrameworkType: string;
}

declare interface DescribeSessionImageVersionResponse {
  /** 扩展镜像列表 */
  EngineSessionImages?: EngineSessionImage[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkAppJobRequest {
  /** spark作业Id，与JobName同时存在时，JobName无效，JobId与JobName至少存在一个 */
  JobId?: string;
  /** spark作业名 */
  JobName?: string;
}

declare interface DescribeSparkAppJobResponse {
  /** spark作业详情 */
  Job?: SparkJobInfo | null;
  /** 查询的spark作业是否存在 */
  IsExists?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkAppJobsRequest {
  /** 返回结果按照该字段排序 */
  SortBy?: string;
  /** 正序或者倒序，例如：desc */
  Sorting?: string;
  /** 过滤条件，如下支持的过滤类型，传参Name应为其一:spark-job-name（作业名称），spark-job-id（作业id），spark-app-type（作业类型，1：批任务，2：流任务，4：SQL作业），user-name（创建人），key-word（作业名称或ID关键词模糊搜索） */
  Filters?: Filter[];
  /** 更新时间起始点，支持格式：yyyy-MM-dd HH:mm:ss */
  StartTime?: string;
  /** 更新时间截止点，支持格式：yyyy-MM-dd HH:mm:ss */
  EndTime?: string;
  /** 查询列表偏移量, 默认值0 */
  Offset?: number;
  /** 查询列表限制数量, 默认值100 */
  Limit?: number;
}

declare interface DescribeSparkAppJobsResponse {
  /** spark作业列表详情 */
  SparkAppJobs?: SparkJobInfo[];
  /** spark作业总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkAppTasksRequest {
  /** spark作业Id */
  JobId: string;
  /** 分页查询偏移量 */
  Offset?: number;
  /** 分页查询Limit */
  Limit?: number;
  /** 执行实例id */
  TaskId?: string;
  /** 更新时间起始点，支持格式：yyyy-MM-dd HH:mm:ss */
  StartTime?: string;
  /** 更新时间截止点，支持格式：yyyy-MM-dd HH:mm:ss */
  EndTime?: string;
  /** 按照该参数过滤,支持task-state */
  Filters?: Filter[];
}

declare interface DescribeSparkAppTasksResponse {
  /** 任务结果（该字段已废弃） */
  Tasks?: TaskResponseInfo | null;
  /** 任务总数 */
  TotalCount?: number;
  /** 任务结果列表 */
  SparkAppTasks?: TaskResponseInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkSessionBatchSQLCostRequest {
  /** SparkSQL唯一标识 */
  BatchIds?: string[];
}

declare interface DescribeSparkSessionBatchSQLCostResponse {
  /** 任务消耗 */
  CostInfo?: BatchSQLCostInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkSessionBatchSQLRequest {
  /** SparkSQL唯一标识 */
  BatchId: string;
  /** 用户自定义主键, 若不为空，则按照该值查询 */
  CustomKey?: string;
}

declare interface DescribeSparkSessionBatchSQLResponse {
  /** 状态：0：运行中、1：成功、2：失败、3：取消、4：超时； */
  State?: number;
  /** SQL子任务列表，仅展示运行完成的子任务，若某个任务运行失败，后续其它子任务不返回 */
  Tasks?: BatchSqlTask[] | null;
  /** 非sql运行的异常事件信息，包含资源创建失败、调度异常，JOB超时等，正常运行下该Event值为空 */
  Event?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSparkSessionBatchSqlLogRequest {
  /** SparkSQL唯一标识 */
  BatchId: string;
  /** 用户自定义主键，若不为空，则按照该值进行查询 */
  CustomKey?: string;
}

declare interface DescribeSparkSessionBatchSqlLogResponse {
  /** 状态：0：运行中、1：成功、2：失败、3：取消、4：超时； */
  State?: number;
  /** 日志信息列表 */
  LogSet?: SparkSessionBatchLog[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStandardEngineResourceGroupConfigInfoRequest {
  /** 排序字段 */
  SortBy?: string;
  /** 升序，降序 */
  Sorting?: string;
  /** 过滤条件可选，engine-resource-group-id--引擎资源组ID，engine-id---引擎ID */
  Filters?: Filter[];
  /** 数据条数，默认10 */
  Limit?: number;
  /** 偏移量，默认0 */
  Offset?: number;
}

declare interface DescribeStandardEngineResourceGroupConfigInfoResponse {
  /** 总数 */
  Total?: number;
  /** 标准引擎资源组，配置相关信息 */
  StandardEngineResourceGroupConfigInfos?: StandardEngineResourceGroupConfigInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStandardEngineResourceGroupsRequest {
  /** 排序字段 */
  SortBy?: string;
  /** 升序，降序 */
  Sorting?: string;
  /** 过滤条件可选，app-id--用户appID，engine-resource-group-id--引擎资源组ID，data-engine-name--引擎名称，engine-resource-group-name---引擎资源组名称（模糊查询），engine-resource-group-state---引擎资源组状态engine-resource-group-name-unique --引擎资源组名称（完全匹配） */
  Filters?: Filter[];
  /** 数据条数，默认10 */
  Limit?: number;
  /** 偏移量，默认0 */
  Offset?: number;
}

declare interface DescribeStandardEngineResourceGroupsResponse {
  /** 标准引擎资源组信息 */
  UserEngineResourceGroupInfos?: StandardEngineResourceGroupInfo[];
  /** 资源组总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStoreLocationRequest {
}

declare interface DescribeStoreLocationResponse {
  /** 返回用户设置的结果存储位置路径，如果未设置则返回空字符串："" */
  StoreLocation?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubUserAccessPolicyRequest {
}

declare interface DescribeSubUserAccessPolicyResponse {
  /** 子用户访问策略 */
  PolicyDocument?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTCLakeMetaInstanceRequest {
}

declare interface DescribeTCLakeMetaInstanceResponse {
  /** 开通状态枚举值：Running： 开通成功 */
  Status?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTablePartitionsRequest {
  /** 数据目录名称 */
  Catalog: string;
  /** 数据库名称 */
  Database: string;
  /** 数据表名称 */
  Table: string;
  /** 查询偏移位置 */
  Offset: number;
  /** 当次查询的数量限制 */
  Limit: number;
  /** 模糊查询的分区名称 */
  FuzzyPartition?: string;
  /** 排序信息 */
  Sorts?: Sort[];
  /** 分页查询的游标信息 */
  Cursor?: string;
}

declare interface DescribeTablePartitionsResponse {
  /** 分区信息值 */
  MixedPartitions?: MixedTablePartitions;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTableRequest {
  /** 查询对象表名称 */
  TableName: string;
  /** 查询表所在的数据库名称。 */
  DatabaseName: string;
  /** 查询表所在的数据源名称 */
  DatasourceConnectionName?: string;
}

declare interface DescribeTableResponse {
  /** 数据表对象 */
  Table?: TableResponseInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTablesNameRequest {
  /** 列出该数据库下所属数据表。 */
  DatabaseName: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 数据偏移量，从0开始，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为其一table-name - String - （过滤条件）数据表名称,形如：table-001。table-id - String - （过滤条件）table id形如：12342。 */
  Filters?: Filter[];
  /** 指定查询的数据源名称，默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
  /** 起始时间：用于对更新时间的筛选，格式为yyyy-mm-dd HH:MM:SS */
  StartTime?: string;
  /** 终止时间：用于对更新时间的筛选，格式为yyyy-mm-dd HH:MM:SS */
  EndTime?: string;
  /** 排序字段，支持：CreateTime（创建时间）、UpdateTime（更新时间）、StorageSize（存储空间）、RecordCount（行数）、Name（表名称）（不传则默认按name升序） */
  Sort?: string;
  /** 排序字段，false：降序（默认）；true：升序 */
  Asc?: boolean;
  /** table type，表类型查询,可用值:EXTERNAL_TABLE,INDEX_TABLE,MANAGED_TABLE,MATERIALIZED_VIEW,TABLE,VIEW,VIRTUAL_VIEW */
  TableType?: string;
  /** 筛选字段-表格式：不传（默认）为查全部；LAKEFS：托管表；ICEBERG：非托管iceberg表；HIVE：非托管hive表；OTHER：非托管其它； */
  TableFormat?: string;
}

declare interface DescribeTablesNameResponse {
  /** 数据表名称对象列表。 */
  TableNameList?: string[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTablesRequest {
  /** 列出该数据库下所属数据表。 */
  DatabaseName: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 数据偏移量，从0开始，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为其一table-name - String - （过滤条件）数据表名称,形如：table-001。table-id - String - （过滤条件）table id形如：12342。 */
  Filters?: Filter[];
  /** 指定查询的数据源名称，默认为DataLakeCatalog */
  DatasourceConnectionName?: string;
  /** 起始时间：用于对更新时间的筛选，格式为yyyy-mm-dd HH:MM:SS */
  StartTime?: string;
  /** 终止时间：用于对更新时间的筛选，格式为yyyy-mm-dd HH:MM:SS */
  EndTime?: string;
  /** 排序字段，支持：CreateTime（创建时间）、UpdateTime（更新时间）、StorageSize（存储空间）、RecordCount（行数）、Name（表名称）（不传则默认按name升序） */
  Sort?: string;
  /** 排序字段，false：降序（默认）；true：升序 */
  Asc?: boolean;
  /** table type，表类型查询,可用值:EXTERNAL_TABLE,INDEX_TABLE,MANAGED_TABLE,MATERIALIZED_VIEW,TABLE,VIEW,VIRTUAL_VIEW */
  TableType?: string;
  /** 筛选字段-表格式：不传（默认）为查全部；LAKEFS：托管表；ICEBERG：非托管iceberg表；HIVE：非托管hive表；OTHER：非托管其它； */
  TableFormat?: string;
  /** 查询类型：all：全部数据（默认）、permission：有权限的数据注意：此字段需要开启白名单使用，如果需要使用，请提交工单联系我们。 */
  DescribeType?: string;
}

declare interface DescribeTablesResponse {
  /** 数据表对象列表。 */
  TableList?: TableResponseInfo[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskDetailRequest {
  /** 任务id */
  TaskInstanceId: string;
}

declare interface DescribeTaskDetailResponse {
  /** 任务详情信息 */
  TaskDetail?: TaskFullRespInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskListRequest {
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个,其中task-id支持最大50个过滤个数，其他过滤参数支持的总数不超过5个。task-id - String - （任务ID准确过滤）task-id取值形如：e386471f-139a-4e59-877f-50ece8135b99。task-state - String - （任务状态过滤）取值范围 0(初始化)， 1(运行中)， 2(成功)， -1(失败)。task-sql-keyword - String - （SQL语句关键字模糊过滤）取值形如：DROP TABLE。task-operator- string （子uin过滤）task-kind - string （任务类型过滤） */
  Filters?: Filter[];
  /** 排序字段，支持如下字段类型，create-time（创建时间，默认） */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc。 */
  Sorting?: string;
  /** 起始时间点，格式为yyyy-mm-dd HH:MM:SS。默认为45天前的当前时刻 */
  StartTime?: string;
  /** 结束时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近45天数据查询。默认为当前时刻 */
  EndTime?: string;
  /** 数据引擎名称，用于筛选 */
  DataEngineName?: string;
  /** spark引擎资源组名称 */
  ResourceGroupName?: string;
  /** 引擎id列表 */
  HouseIds?: string[];
}

declare interface DescribeTaskListResponse {
  /** 任务对象列表。 */
  TaskList?: TaskFullRespInfo[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskLogRequest {
  /** 列表返回的Id */
  TaskId: string;
  /** 开始运行时间，unix时间戳（毫秒） */
  StartTime: number;
  /** 结束运行时间，unix时间戳（毫秒） */
  EndTime: number;
  /** 分页大小，最大1000，配合Context一起使用 */
  Limit: number;
  /** 下一次分页参数，第一次传空。透传上次接口返回的Context值，可获取后续更多日志，总计最多可获取1万条原始日志，过期时间1小时。 */
  Context?: string;
  /** 是否升序排列，true:升序排序，false:倒序，默认false，倒序排列 */
  Asc?: boolean;
  /** 预览日志的通用过滤条件 */
  Filters?: Filter[];
  /** SparkSQL任务唯一ID */
  BatchId?: string;
}

declare interface DescribeTaskLogResponse {
  /** 下一次分页参数 */
  Context?: string;
  /** 是否获取完结 */
  ListOver?: boolean;
  /** 日志详情 */
  Results?: JobLogResult[];
  /** 日志url */
  LogUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskMonitorInfosRequest {
  /** 任务ID列表，上限50个 */
  TaskIdList?: string[];
  /** 引擎名称 */
  HouseName?: string;
  /** 任务创建时间的起始时间 */
  CreateTimeStart?: string;
  /** 任务创建时间的结束时间 */
  CreateTimeEnd?: string;
  /** 每一页条数 */
  Limit?: number;
  /** 偏移量 */
  Offset?: number;
}

declare interface DescribeTaskMonitorInfosResponse {
  /** 任务监控信息列表 */
  TaskMonitorInfoList?: TaskMonitorInfo[];
  /** 任务总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskResourceUsageRequest {
  /** 任务 id */
  TaskInstanceId: string;
}

declare interface DescribeTaskResourceUsageResponse {
  /** core 用量信息 */
  CoreInfo?: CoreInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskResultRequest {
  /** 任务唯一ID，仅支持30天内的任务 */
  TaskId: string;
  /** 上一次请求响应返回的分页信息。第一次可以不带，从头开始返回数据，每次返回MaxResults字段设置的数据量。 */
  NextToken?: string;
  /** 返回结果的最大行数，范围0~1000，默认为1000. */
  MaxResults?: number;
  /** 是否转化数据类型 */
  IsTransformDataType?: boolean;
  /** 返回结果集中字段长度截取，如果字段值长度超过该长度则截取到该长度 */
  DataFieldCutLen?: number;
}

declare interface DescribeTaskResultResponse {
  /** 查询的任务信息，返回为空表示输入任务ID对应的任务不存在。只有当任务状态为成功（2）的时候，才会返回任务的结果。 */
  TaskInfo?: TaskResultInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTasksAnalysisRequest {
  /** 数据引擎名称，用于筛选 */
  DataEngineName?: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个: task-id - String - （任务ID准确过滤）task-id 取值形如：e386471f-139a-4e59-877f-50ece8135b99。task-state - String - （任务状态过滤）取值范围 0(初始化)， 1(运行中)， 2(成功)， -1(失败)，rule-id - String - （洞察类型）取值范围 SPARK-StageScheduleDelay（资源抢占）, SPARK-ShuffleFailure（Shuffle异常）, SPARK-SlowTask（慢task）, SPARK-DataSkew（数据倾斜）, SPARK-InsufficientResource（磁盘或内存不足） */
  Filters?: Filter[];
  /** 排序字段，支持如下字段类型，instance-start-time (任务开始时间）,job-time-sum （单位毫秒，引擎内执行耗时）,task-time-sum （CU资源消耗，单位秒）,input-bytes-sum（数据扫描总大小，单位bytes）,shuffle-read-bytes-sum（数据shuffle总大小，单位bytes） */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc。 */
  Sorting?: string;
  /** 任务开始时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近30天数据查询。默认为当前时刻 */
  StartTime?: string;
  /** 结束时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近30天数据查询。默认为当前时刻 */
  EndTime?: string;
}

declare interface DescribeTasksAnalysisResponse {
  /** 洞察结果分页列表 */
  TaskList?: AnalysisTaskResults[];
  /** 洞察结果总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTasksCostInfoRequest {
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个,其中task-id支持最大50个过滤个数，其他过滤参数支持的总数不超过5个。task-id - String - （任务ID准确过滤）task-id取值形如：e386471f-139a-4e59-877f-50ece8135b99。task-state - String - （任务状态过滤）取值范围 0(初始化)， 1(运行中)， 2(成功)， -1(失败)。task-sql-keyword - String - （SQL语句关键字模糊过滤）取值形如：DROP TABLE。task-operator- string （子uin过滤） */
  Filters?: Filter[];
  /** 起始时间点，格式为yyyy-mm-dd HH:MM:SS。默认为45天前的当前时刻 */
  StartTime?: string;
  /** 结束时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近45天数据查询。默认为当前时刻 */
  EndTime?: string;
  /** 数据引擎名称，用于筛选 */
  DataEngineName?: string;
  /** 下一页的标识 */
  SearchAfter?: string;
  /** 每页的大小 */
  PageSize?: number;
}

declare interface DescribeTasksCostInfoResponse {
  /** 下一页的标识 */
  SearchAfter?: string;
  /** 返回的数据，字符串类型的二维数组，首行为列中文名称 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTasksOverviewRequest {
  /** 开始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 筛选条件 */
  Filters?: Filter[];
  /** 引擎名 */
  DataEngineName?: string;
  /** DataEngine-dm8bjs29 */
  HouseIds?: string[];
}

declare interface DescribeTasksOverviewResponse {
  /** 各类任务个数大于0 */
  TasksOverview?: TasksOverview;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTasksRequest {
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个,其中task-id支持最大50个过滤个数，其他过滤参数支持的总数不超过5个。task-id - String - （任务ID准确过滤）task-id取值形如：e386471f-139a-4e59-877f-50ece8135b99。task-state - String - （任务状态过滤）取值范围 0(初始化)， 1(运行中)， 2(成功)， -1(失败)。task-sql-keyword - String - （SQL语句关键字模糊过滤）取值形如：DROP TABLE。task-operator- string （子uin过滤）task-kind - string （任务类型过滤） */
  Filters?: Filter[];
  /** 排序字段，支持如下字段类型，create-time（创建时间，默认）、update-time（更新时间） */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc。 */
  Sorting?: string;
  /** 起始时间点，格式为yyyy-mm-dd HH:MM:SS。默认为45天前的当前时刻 */
  StartTime?: string;
  /** 结束时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近45天数据查询。默认为当前时刻 */
  EndTime?: string;
  /** 数据引擎名称，用于筛选 */
  DataEngineName?: string;
  /** spark引擎资源组名称 */
  ResourceGroupName?: string;
}

declare interface DescribeTasksResponse {
  /** 任务对象列表。 */
  TaskList?: TaskResponseInfo[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 任务概览信息 */
  TasksOverview?: TasksOverview | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeThirdPartyAccessUserRequest {
}

declare interface DescribeThirdPartyAccessUserResponse {
  /** 用户信息 */
  UserInfo?: OpendThirdAccessUserInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTkeClusterImportInfoRequest {
  /** EMR 集群 ID（注意：不是 TKE 集群 ID）。 */
  EmrClusterId: string;
}

declare interface DescribeTkeClusterImportInfoResponse {
  /** 分区名称。 */
  PartitionName?: string;
  /** EMR 集群 ID。 */
  EmrClusterId?: string;
  /** COS Bucket 名称。 */
  CosBucketId?: string;
  /** Prometheus 托管实例 ID。 */
  PrometheusInstanceId?: string;
  /** Prometheus 托管实例名称；查询失败或未命中返回空字符串。 */
  PrometheusInstanceName?: string;
  /** 负载均衡实例 ID。 */
  LoadBalancerId?: string;
  /** 负载均衡实例名称；查询失败或未命中返回空字符串。 */
  LoadBalancerName?: string;
  /** 容器日志 CLS 日志主题 ID。 */
  ContainerLogTopicId?: string;
  /** 容器日志 CLS 日志主题名称；查询失败或未命中返回空字符串。 */
  ContainerLogTopicName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingCheckpointsRequest {
  /** 训练作业实例ID */
  InstanceId?: string;
  /** 当前浏览的子路径 */
  SubPath?: string;
}

declare interface DescribeTrainingCheckpointsResponse {
  /** 当前层级文件/目录列表 */
  Items?: SharedMountFileItem[];
  /** 当前挂载路径 */
  MountPath?: string;
  /** 当前浏览的子路径 */
  SubPath?: string;
  /** 存储类型：COS / CFS / CFS_TURBO / GOOSEFS */
  StorageType?: string;
  /** 存储路径（COS 桶路径或 CFS/GooseFSx 挂载路径） */
  StoragePath?: string;
  /** 训练产物根的完整存储 URI（注册推理模型用，如 cos://bucket/path/、cfs://fs-id/path/）；作为 CreateInferenceModel / CreateModelVersion 的 StorageUri 传回（配合 UseCustomStorage=true） */
  ArtifactRootUri?: string;
  /** 错误或提示信息（仅在请求异常时有值） */
  Message?: string;
  /** 快照时间戳（仅 CFS/GooseFSx 存储时有值） */
  SnapshotTimestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingJobInstanceRequest {
  /** 训练实例ID */
  InstanceId: string;
}

declare interface DescribeTrainingJobInstanceResponse {
  /** 训练实例详情 */
  Instance?: TrainingJobInstance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTrainingJobSpecRequest {
  /** 配置 ID */
  SpecId?: string;
}

declare interface DescribeTrainingJobSpecResponse {
  /** 训练作业配置详情 */
  Spec?: TrainingJobSpec;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUDFPolicyRequest {
  /** udf名称 */
  Name: string;
  /** 数据库名(全局UDF：global-function) */
  DatabaseName: string;
  /** 数据目录名 */
  CatalogName: string;
}

declare interface DescribeUDFPolicyResponse {
  /** UDF权限信息 */
  UDFPolicyInfos?: UDFPolicyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUpdatableDataEnginesRequest {
  /** 引擎配置操作命令，UpdateSparkSQLLakefsPath 更新托管表路径，UpdateSparkSQLResultPath 更新结果桶路径 */
  DataEngineConfigCommand: string;
  /** 是否使用托管存储作为结果存储 */
  UseLakeFs?: boolean;
  /** 用户自定义结果存储路径 */
  CustomResultPath?: string;
}

declare interface DescribeUpdatableDataEnginesResponse {
  /** 集群基础信息 */
  DataEngineBasicInfos?: DataEngineBasicInfo[];
  /** 集群个数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserDataEngineConfigRequest {
  /** 排序方式，desc表示倒序，asc表示正序 */
  Sorting?: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 排序字段，支持如下字段类型，create-time */
  SortBy?: string;
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个,每种过滤参数支持的过滤值不超过5个。app-id - String - （appid过滤）engine-id - String - （引擎ID过滤） */
  Filters?: Filter[];
}

declare interface DescribeUserDataEngineConfigResponse {
  /** 用户引擎自定义配置项列表。 */
  DataEngineConfigInstanceInfos?: DataEngineConfigInstanceInfo[];
  /** 配置项总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserInfoRequest {
  /** 用户Id */
  UserId?: string;
  /** 必传字段，查询的信息类型，Group：工作组 DataAuth：数据权限 EngineAuth:引擎权限 RowFilter：行级别权限 */
  Type?: string;
  /** 查询的过滤条件。当Type为Group时，支持Key为workgroup-name的模糊搜索；当Type为DataAuth时，支持key：policy-type：权限类型。policy-source：数据来源。data-name：库表的模糊搜索。当Type为EngineAuth时，支持key：policy-type：权限类型。policy-source：数据来源。engine-name：库表的模糊搜索。 */
  Filters?: Filter[];
  /** 排序字段。当Type为Group时，支持create-time、group-name当Type为DataAuth时，支持create-time当Type为EngineAuth时，支持create-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc */
  Sorting?: string;
  /** 返回数量，默认20，最大值100 */
  Limit?: number;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
  /** TF 资源 ID */
  PolicyId?: string;
}

declare interface DescribeUserInfoResponse {
  /** 用户详细信息 */
  UserInfo?: UserDetailInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserRegisterTimeRequest {
}

declare interface DescribeUserRegisterTimeResponse {
  /** 用户注册时间 */
  RegisterTime?: number;
  /** 是否时老用户 */
  IsOldUser?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserRolesRequest {
  /** 列举的数量限制 */
  Limit: number;
  /** 列举的偏移位置 */
  Offset: number;
  /** 按照arn模糊列举 */
  Fuzzy?: string;
  /** 返回结果按照该字段排序 */
  SortBy?: string;
  /** 正序或者倒序，例如：desc */
  Sorting?: string;
  /** 是否设置为常驻：1非常驻（默认）、2常驻（仅能设置一个常驻） */
  IsDefault?: number;
}

declare interface DescribeUserRolesResponse {
  /** 符合列举条件的总数量 */
  Total?: number;
  /** 用户角色信息 */
  UserRoles?: UserRole[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserTypeRequest {
  /** 用户ID（UIN），如果不填默认为调用方的子UIN */
  UserId?: string;
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface DescribeUserTypeResponse {
  /** 用户类型。ADMIN：管理员 COMMON：普通用户 */
  UserType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserVpcConnectionRequest {
  /** 引擎网络ID */
  EngineNetworkId: string;
  /** 引擎ID集合 */
  DataEngineIds?: string[];
  /** 终端节点ID集合 */
  UserVpcEndpointIds?: string[];
}

declare interface DescribeUserVpcConnectionResponse {
  /** 用户vpc连接信息 */
  UserVpcConnectionInfos?: UserVpcConnectionInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUsersRequest {
  /** 指定查询的子用户uin，用户需要通过CreateUser接口创建。 */
  UserId?: string;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认20，最大值100 */
  Limit?: number;
  /** 排序字段，支持如下字段类型，create-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc */
  Sorting?: string;
  /** 过滤条件，支持如下字段类型，user-type：根据用户类型过滤。user-keyword：根据用户名称过滤 */
  Filters?: Filter[];
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface DescribeUsersResponse {
  /** 查询到的用户总数 */
  TotalCount?: number;
  /** 查询到的授权用户信息集合 */
  UserSet?: UserInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeViewsRequest {
  /** 列出该数据库下所属数据表。 */
  DatabaseName: string;
  /** 返回数量，默认为10，最大值为100。 */
  Limit?: number;
  /** 数据偏移量，从0开始，默认为0。 */
  Offset?: number;
  /** 过滤条件，如下支持的过滤类型，传参Name应为其一view-name - String - （过滤条件）数据表名称,形如：view-001。view-id - String - （过滤条件）view id形如：12342。 */
  Filters?: Filter[];
  /** 数据库所属的数据源名称 */
  DatasourceConnectionName?: string;
  /** 排序字段 */
  Sort?: string;
  /** 排序规则，true:升序；false:降序 */
  Asc?: boolean;
  /** 按视图更新时间筛选，开始时间，如2021-11-11 00:00:00 */
  StartTime?: string;
  /** 按视图更新时间筛选，结束时间，如2021-11-12 00:00:00 */
  EndTime?: string;
  /** 查询类型：all：全部数据（默认）、permission：有权限的数据注意：此字段需要开启白名单使用，如果需要使用，请提交工单联系我们。 */
  DescribeType?: string;
}

declare interface DescribeViewsResponse {
  /** 视图对象列表。 */
  ViewList?: ViewResponseInfo[];
  /** 实例总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWarehousesRequest {
  /** 页码，从1开始，默认为1. */
  Page?: number;
  /** 每页返回数量，默认为10. */
  PageSize?: number;
  /** 高级过滤条件列表，元素 Name 为过滤字段名（PascalCase，可用字段与操作符约束见各接口 Filters 说明），Values 为过滤值列表；未列入白名单或非 PascalCase 的 Name 报 InvalidParameter。 */
  Filters?: Filter[];
  /** 排序字段列表，元素 Field 为排序字段名（PascalCase，与响应字段命名对齐，可用字段见各接口 SortFields 说明），Order 为排序方向（ASC/DESC，不传默认 DESC）；未列入白名单或非 PascalCase 的 Field 报 InvalidParameter。 */
  SortFields?: SortField[];
}

declare interface DescribeWarehousesResponse {
  /** 总记录数. */
  Total?: number;
  /** 计算仓库列表。 */
  WarehouseList?: WarehouseInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkGroupInfoRequest {
  /** 工作组Id */
  WorkGroupId?: number;
  /** 查询信息类型：User：用户信息 DataAuth：数据权限 EngineAuth：引擎权限 */
  Type?: string;
  /** 查询的过滤条件。当Type为User时，支持Key为user-name的模糊搜索；当Type为DataAuth时，支持key：policy-type：权限类型。policy-source：数据来源。data-name：库表的模糊搜索。当Type为EngineAuth时，支持key：policy-type：权限类型。policy-source：数据来源。engine-name：库表的模糊搜索。 */
  Filters?: Filter[];
  /** 排序字段。当Type为User时，支持create-time、user-name当Type为DataAuth时，支持create-time当Type为EngineAuth时，支持create-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc */
  Sorting?: string;
  /** 返回数量，默认20，最大值100 */
  Limit?: number;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 要授权的策略列表 */
  PolicyId?: string;
}

declare interface DescribeWorkGroupInfoResponse {
  /** 工作组详细信息 */
  WorkGroupInfo?: WorkGroupDetailInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkGroupsRequest {
  /** 查询的工作组Id，不填或填0表示不过滤。 */
  WorkGroupId?: number;
  /** 过滤条件，当前仅支持按照工作组名称进行模糊搜索。Key为workgroup-name */
  Filters?: Filter[];
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认20，最大值100 */
  Limit?: number;
  /** 排序字段，支持如下字段类型，create-time */
  SortBy?: string;
  /** 排序方式，desc表示正序，asc表示反序， 默认为asc */
  Sorting?: string;
}

declare interface DescribeWorkGroupsResponse {
  /** 工作组总数 */
  TotalCount: number;
  /** 工作组信息集合 */
  WorkGroupSet: WorkGroupInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetachUserPolicyRequest {
  /** 用户Id，和CAM侧Uin匹配 */
  UserId: string;
  /** 解绑的权限集合 */
  PolicySet?: Policy[];
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
  /** 要授权的策略列表 */
  PolicyIds?: string[];
}

declare interface DetachUserPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetachWorkGroupPolicyRequest {
  /** 工作组Id */
  WorkGroupId: number;
  /** 解绑的权限集合 */
  PolicySet?: Policy[];
  /** 要授权的策略列表 */
  PolicyIds?: string[];
}

declare interface DetachWorkGroupPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DropDMSDatabaseRequest {
  /** 数据库名称 */
  Name: string;
  /** 是否删除数据 */
  DeleteData?: boolean;
  /** 是否级联删除 */
  Cascade?: boolean;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DropDMSDatabaseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DropDMSPartitionsRequest {
  /** 数据库名称 */
  DatabaseName?: string;
  /** 数据库Schema名称 */
  SchemaName?: string;
  /** 数据表名称 */
  TableName?: string;
  /** 分区名称 */
  Name?: string;
  /** 单个分区名称 */
  Values?: string[];
  /** 是否删除分区数据 */
  DeleteData?: boolean;
  /** 数据源连接名 */
  DatasourceConnectionName?: string;
}

declare interface DropDMSPartitionsResponse {
  /** 状态 */
  Status?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DropDMSTableRequest {
  /** 数据库名称 */
  DbName?: string;
  /** 表名称 */
  Name?: string;
  /** 是否删除数据 */
  DeleteData?: boolean;
  /** 环境属性 */
  EnvProps?: KVPair;
  /** 数据目录信息 */
  DatasourceConnectionName?: string;
}

declare interface DropDMSTableResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateCreateMangedTableSqlRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
  /** 表字段信息 */
  Columns: TColumn[];
  /** 表分区信息 */
  Partitions?: TPartition[];
  /** 表属性信息 */
  Properties?: Property[];
  /** V2 upsert表 upsert键 */
  UpsertKeys?: string[];
}

declare interface GenerateCreateMangedTableSqlResponse {
  /** 创建托管存储内表sql语句描述 */
  Execution?: Execution;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateInternalTableRequest {
  /** 表基本信息 */
  TableBaseInfo: TableBaseInfo;
  /** 字段信息 */
  Columns: TColumn[];
  /** 分区信息 */
  Partitions?: TPartition[];
  /** 属性 */
  Properties?: Property[];
  /** V2 upsert表 upsert键 */
  UpsertKeys?: string[];
}

declare interface GenerateInternalTableResponse {
  /** 返回sql */
  Execution?: Execution;
  /** 是否tciceberg */
  IsTIcebergSql?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetExampleDetailRequest {
  /** 案例ID */
  ExampleId: string;
}

declare interface GetExampleDetailResponse {
  /** ID */
  Id?: number;
  /** 案例ID */
  ExampleId?: string;
  /** 标题 */
  Title?: string;
  /** 描述 */
  Description?: string;
  /** README */
  Readme?: string;
  /** 案例归档URL */
  CodeArchiveUrl?: string;
  /** 图片URL */
  Image?: string;
  /** 实验室镜像 */
  LabImage?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 分类 */
  Category?: string;
  /** 案例标签 */
  Tags?: string[];
  /** 难度 */
  Difficulty?: string;
  /** 预估时间（分钟） */
  EstimatedTime?: number;
  /** 排序 */
  SortOrder?: number;
  /** 是否启用 */
  IsEnabled?: boolean;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 是否删除 */
  Deleted?: number;
  /** 案例热度 */
  Popularity?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetInferenceModelRequest {
  /** 模型UID */
  ModelUid?: string;
}

declare interface GetInferenceModelResponse {
  /** 模型ID */
  ModelId?: string;
  /** 模型UID */
  ModelUid?: string;
  /** 模型名称 */
  Name?: string;
  /** 模型提供方 */
  Provider?: string;
  /** 模型描述 */
  Description?: string;
  /** 模型类型 */
  ModelType?: string;
  /** 模型参数量 */
  ParameterSize?: string;
  /** 模型标签列表 */
  Tags?: string[];
  /** 最新版本号 */
  LatestVersion?: string;
  /** 版本总数 */
  VersionCount?: number;
  /** 关联的推理服务数量 */
  ServiceCount?: number;
  /** 是否有存储 */
  HasStorage?: boolean;
  /** 存储地域 */
  StorageRegion?: string;
  /** 是否使用用户自带存储桶 */
  HasCustomStorage?: boolean;
  /** 存储后端类型 */
  StorageType?: string;
  /** 是否内置模型 */
  BuiltIn?: boolean;
  /** 任务类型列表 */
  Tasks?: string[];
  /** 模型支持的推理引擎列表 */
  SupportedEngines?: string[];
  /** UIN */
  Uin?: string;
  /** APPID */
  AppId?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** Sub UIN */
  SubAccountUin?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[] | null;
  /** 模型类别：Base=普通（基座）模型；LoRA=LoRA Adapter 系列（各版本为 Adapter） */
  ModelCategory?: string;
  /** LoRA 基座模型 UID（仅 ModelCategory=LoRA 时有值） */
  BaseModelUid?: string;
  /** 最新版本的全局唯一标识（VersionUid）。CreateInferenceModel 返回时即初始版本的 VersionUid */
  LatestVersionUid?: string;
  /** LoRA 基座模型版本 UID（仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersionUid?: string;
  /** LoRA 基座模型名称（仅 ModelCategory=LoRA 且基座存在时有值；列表展示「基座模型及版本」用） */
  BaseModelName?: string;
  /** LoRA 基座模型版本号（如 v2；仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersion?: string;
  /** 模型来源标识（如 train-checkpoint=训练 Checkpoint 注册；空=普通上传等无注册元信息链路） */
  ModelSource?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetInferenceServiceRequest {
  /** ServiceId */
  ServiceId: string;
}

declare interface GetInferenceServiceResponse {
  /** ServiceId */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** Ray Dashboard 访问地址（通过 Ingress 代理） */
  RayDashboardUrl?: string | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** 运行中部署的 GPU 资源汇总 */
  GpuResourceSummary?: GpuSummaryItem[] | null;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
  /** 部署模式 */
  DeploymentMode?: string;
  /** 是否为自定义代码部署 */
  IsCustom?: boolean;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetJobSpecRequest {
  /** 配置ID */
  SpecId: string;
}

declare interface GetJobSpecResponse {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean | null;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string | null;
  /** 默认队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置产生的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数json */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterGroup 等价，新调用方使用 GroupId） */
  GroupId?: string | null;
  /** 默认集群 ID（与 GroupId 互斥） */
  ClusterId?: string | null;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配 */
  DispatchStrategy?: string;
  /** 作业提交目标枚举值：GROUP： 按计算组分派 */
  SubmissionTarget?: string;
  /** 计算组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 用户自定义网络配置 */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabDetailRequest {
  /** 工作区ID */
  Id: string;
}

declare interface GetLabDetailResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabEventRequest {
  /** 数据实验室ID */
  Id: string;
  /** 每页数量 */
  PageSize?: number;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface GetLabEventResponse {
  /** 是否已经返回所有符合条件的日志，true 表示已全部返回 */
  ListOver?: boolean;
  /** 事件列表 */
  Events?: EventItem[];
  /** 事件开始时间单位：毫秒 */
  StartTime?: number;
  /** 事件结束时间单位：毫秒 */
  EndTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabHistoryRequest {
  /** 数据实验室ID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
}

declare interface GetLabHistoryResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 集群状态历史详情列表 */
  Items?: RayClusterHistory[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabPodYamlRequest {
  /** 数据实验室ID */
  Id: string;
  /** Pod名称 */
  PodName?: string;
}

declare interface GetLabPodYamlResponse {
  /** Pod YAML */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabPodsRequest {
  /** 数据实验室ID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface GetLabPodsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 集群的Pod列表 */
  Items?: ClusterPod[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabServiceUrlsRequest {
  /** 数据实验室ID */
  Id: string;
}

declare interface GetLabServiceUrlsResponse {
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  ServiceUrls?: KVPair[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetLabYamlRequest {
  /** 数据实验室Id */
  Id: string;
}

declare interface GetLabYamlResponse {
  /** RayCluster YAML */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetModelConfigRequest {
  /** 模型UID */
  ModelUid: string;
  /** 模型版本 */
  ModelVersion?: string;
}

declare interface GetModelConfigResponse {
  /** 模型名称 */
  ModelName?: string | null;
  /** config.json 原始内容（JSON 字符串） */
  ConfigJson?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetModelFilesRequest {
  /** 模型UID */
  ModelUid: string;
  /** 模型版本 */
  ModelVersion?: string;
}

declare interface GetModelFilesResponse {
  /** 模型ID */
  ModelId?: number | null;
  /** 模型名称 */
  ModelName?: string | null;
  /** 文件树根节点列表 */
  Files?: FileNode[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetModelReadmeRequest {
  /** 模型UID */
  ModelUid: string;
  /** 模型版本 */
  ModelVersion?: string;
}

declare interface GetModelReadmeResponse {
  /** 模型名称 */
  ModelName?: string | null;
  /** 模型提供方 */
  Provider?: string | null;
  /** 模型类型 */
  ModelType?: string | null;
  /** 参数量 */
  ParameterSize?: string | null;
  /** 是否是内置模型 */
  BuiltIn?: boolean | null;
  /** README 内容（Markdown 格式） */
  Readme?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetOptimizerPolicyRequest {
  /** 策略描述 */
  SmartPolicy: SmartPolicy;
}

declare interface GetOptimizerPolicyResponse {
  /** 智能优化策略 */
  SmartOptimizerPolicy?: SmartOptimizerPolicy;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterEventRequest {
  /** Ray集群ID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 翻页上下文，首次查询不传，后续翻页传入上一次返回的 Context 值 */
  Context?: string;
}

declare interface GetRayClusterEventResponse {
  /** 翻页上下文，下一次分页请求时传入此值 */
  Context?: string;
  /** 是否已经返回所有符合条件的日志，true 表示已全部返回 */
  ListOver?: boolean;
  /** 事件列表 */
  Events?: EventItem[];
  /** 事件开始时间单位：毫秒 */
  StartTime?: number;
  /** 事件结束时间单位：毫秒 */
  EndTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterHistoryRequest {
  /** 集群/数据实验室ID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
}

declare interface GetRayClusterHistoryResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 集群状态历史详情列表 */
  Items?: RayClusterHistory[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterPodYamlRequest {
  /** 集群ID */
  Id: string;
  /** Pod名称 */
  PodName?: string;
}

declare interface GetRayClusterPodYamlResponse {
  /** Pod YAML */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterPodsRequest {
  /** 集群ID */
  Id: string;
  /** 起始时间（毫秒时间戳） */
  StartTime?: number;
  /** 截止时间（毫秒时间戳） */
  EndTime?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 过滤条件列表 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface GetRayClusterPodsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 集群的Pod列表 */
  Items?: ClusterPod[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterRequest {
  /** 集群ID */
  Id: string;
}

declare interface GetRayClusterResponse {
  /** 获取Ray集群详情请求 */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayClusterYamlRequest {
  /** 集群ID */
  Id: string;
}

declare interface GetRayClusterYamlResponse {
  /** RayCluster YAML */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobEventRequest {
  /** ray-job ID */
  Id: string;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 翻页上下文，首次查询不传，后续翻页传入上一次返回的 Context 值 */
  Context?: string;
  /** 分页大小 */
  PageSize?: number;
  /** 事件类型过滤，仅允许 ASCII 字母（如 Normal、Warning） */
  EventType?: string;
}

declare interface GetRayJobEventResponse {
  /** 翻页上下文，下一次分页请求时传入此值 */
  Context?: string;
  /** 是否已经返回所有符合条件的日志，true 表示已全部返回 */
  ListOver?: boolean;
  /** 事件列表 */
  Events?: RayJobEventItem[];
  /** 事件开始时间单位：毫秒 */
  StartTime?: number;
  /** 事件结束时间单位：毫秒 */
  EndTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobHistoryRequest {
  /** ray-jobID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
}

declare interface GetRayJobHistoryResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 作业状态历史列表 */
  Items?: JobStatusHistory[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobPodYamlRequest {
  /** 任务ID */
  Id?: string;
  /** Pod名称 */
  PodName?: string;
}

declare interface GetRayJobPodYamlResponse {
  /** Pod Yaml */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobPodsRequest {
  /** 任务ID */
  Id: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 提交时间起始过滤-时间戳（毫秒，可选 */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒，可选） */
  EndTime?: number;
  /** 过滤条件（列表名称） */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface GetRayJobPodsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 作业pod列表 */
  Items?: JobPodEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobRequest {
  /** 任务ID */
  Id: string;
}

declare interface GetRayJobResponse {
  /** 任务ID */
  Id?: string;
  /** 所属集群ID */
  ClusterId?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** Ray Submission ID */
  SubmissionId?: string;
  /** 任务状态 */
  Status?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 任务名称 */
  JobName?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户主账号UIN */
  Uin?: string;
  /** 创建账号 */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 历史记录链接 */
  HistoryUrl?: string;
  /** 运行时间(ms) */
  RunningTime?: number;
  /** 完成时间 */
  FinishTime?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 失败原因/错误信息 */
  ErrorMessage?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 镜像地址 */
  Image?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 来源配置ID */
  SpecId?: string;
  /** 来源配置名称 */
  SpecName?: string;
  /** 高级参数，JSON 字符串（透传到 Neutrino） */
  AdvancedOptions?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 业务来源标识（调用上下文，长度上限 64，禁止控制字符） */
  JobSource?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayJobYamlRequest {
  /** 任务ID */
  Id: string;
}

declare interface GetRayJobYamlResponse {
  /** RayJob YAML */
  Yaml?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRayServeEventRequest {
  /** DeploymentId */
  Id: string;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 翻页上下文，首次查询不传，后续翻页传入上一次返回的 Context 值 */
  Context?: string;
  /** 分页大小 */
  PageSize?: number;
  /** 事件类型过滤，仅允许 ASCII 字母（如 Normal、Warning） */
  EventType?: string;
}

declare interface GetRayServeEventResponse {
  /** 翻页上下文，下一次分页请求时传入此值 */
  Context?: string;
  /** 是否已经返回所有符合条件的日志，true 表示已全部返回 */
  ListOver?: boolean;
  /** 事件列表 */
  Events?: RayJobEventItem[];
  /** 事件开始时间单位：毫秒 */
  StartTime?: number;
  /** 事件结束时间单位：毫秒 */
  EndTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetResourceConfigRequest {
  /** 模板ID */
  Id: string;
}

declare interface GetResourceConfigResponse {
  /** 模板ID */
  Id?: string;
  /** 模板名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** 模板类型 */
  Type?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GrantDLCCatalogAccessRequest {
  /** 授权VpcId */
  VpcId: string;
  /** 产品(EMR|DLC|Doris|Inlong|Wedata) */
  Product: string;
  /** 描述 */
  Description?: string;
  /** VPC所属账号UIN */
  VpcUin?: string;
  /** VPC所属账号AppId */
  VpcAppId?: number;
}

declare interface GrantDLCCatalogAccessResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportExternalClusterRequest {
  /** 资源池对应的分区名称。 */
  PartitionName: string;
  /** 集群类型。TKE：直接导入裸 TKE 集群，ClusterId 填 TKE 集群 ID（如 cls-xxxxxxxx）；EMR：通过 EMR 集群导入，ClusterId 填 EMR 集群 ID（如 emr-xxxxxxxx）。 */
  ClusterType: string;
  /** 集群 ID。ClusterType=TKE 时填 TKE 集群 ID（如 cls-xxxxxxxx）；ClusterType=EMR 时填 EMR 集群 ID（如 emr-xxxxxxxx）。 */
  ClusterId: string;
  /** COS Bucket 名称（含 AppId 后缀），例如 my-bucket-1250000000。 */
  CosBucketId?: string;
  /** Prometheus 托管实例 ID，例如 prom-xxxxxxxx。 */
  PrometheusInstanceId?: string;
  /** 负载均衡实例 ID，例如 lb-xxxxxxxx。 */
  LoadBalancerId?: string;
  /** 节点标签键值对（Key-Value 列表），用于将资源池调度限定到具备对应标签的节点。 */
  NodeLabels?: KVPair[];
  /** 资源池对应的默认分区描述，透传给下游 ResourceManager 用于分区创建。 */
  PartitionDescription?: string;
  /** 目标账号 AppId（跨账号导入时填写，不填则使用当前账号）。TargetAppId 和 TargetUin 必须同时填写或同时不填。 */
  TargetAppId?: number;
  /** 目标账号 UIN（跨账号导入时填写，不填则使用当前账号）。TargetAppId 和 TargetUin 必须同时填写或同时不填。 */
  TargetUin?: string;
}

declare interface ImportExternalClusterResponse {
  /** 已落库的 resource_pool 主行 ID。 */
  ResourcePoolId?: number;
  /** 资源池唯一编码。 */
  ResourcePoolCode?: string;
  /** 注册工作流 ID，可用于查询进度。 */
  WorkflowId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportTkeClusterRequest {
  /** 资源池对应的分区名称。 */
  PartitionName: string;
  /** EMR 集群 ID（注意：不是 TKE 集群 ID）。 */
  EmrClusterId: string;
  /** COS Bucket 名称（含 AppId 后缀），例如 my-bucket-1250000000。 */
  CosBucketId?: string;
  /** Prometheus 托管实例 ID，例如 prom-xxxxxxxx。 */
  PrometheusInstanceId?: string;
  /** 负载均衡实例 ID，例如 lb-xxxxxxxx。 */
  LoadBalancerId?: string;
  /** 容器日志 CLS 日志主题 ID。 */
  ContainerLogTopicId?: string;
  /** 节点标签键值对（Key-Value 列表），用于将资源池调度限定到具备对应标签的 EMR-TKE 节点。 */
  NodeLabels?: KVPair[];
  /** 资源池对应的默认分区描述，透传给下游 ResourceManager 用于分区创建。 */
  PartitionDescription?: string;
}

declare interface ImportTkeClusterResponse {
  /** 已落库的 resource_pool 主行 ID。 */
  ResourcePoolId?: number;
  /** 资源池唯一编码。 */
  ResourcePoolCode?: string;
  /** 注册工作流 ID，可用于查询进度。 */
  WorkflowId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface InitializeTCLakeRequest {
}

declare interface InitializeTCLakeResponse {
  /** 实例Id */
  InstanceId?: string;
  /** 是否成功 */
  IsSuccess?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface LabResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** Lab sidecar 镜像拉取策略（Always, IfNotPresent, Never） */
  LabImagePullPolicy?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string | null;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

declare interface LaunchStandardEngineResourceGroupsRequest {
  /** 标准引擎资源组名称 */
  EngineResourceGroupNames: string[];
}

declare interface LaunchStandardEngineResourceGroupsResponse {
  /** 批量操作资源组时，操作失败的资源组相关信息 */
  OperateEngineResourceGroupFailMessages?: OperateEngineResourceGroupFailMessage[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListApiKeysRequest {
  /** 页码（默认1） */
  Page?: number;
  /** 每页数量（默认200） */
  PageSize?: number;
  /** 创建时间起始过滤-毫秒时间戳 */
  StartTime?: number;
  /** 创建时间截止过滤-毫秒时间戳 */
  EndTime?: number;
  /** 过滤条件。支持的过滤字段：Keyword（Key 名称模糊搜索，取第一个 Value）、Status（状态精确匹配，取第一个 Value，如 Active、Revoked） */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 按推理服务 ID 过滤（在服务端过滤）。效果和 Filters 里传 Name=ServiceId 一样，两种都传时以这个参数为准。服务不存在时返回空列表。 */
  ServiceId?: string;
}

declare interface ListApiKeysResponse {
  /** ApiKey列表 */
  Items?: ApiKeyInfo[];
  /** ApiKey总记录数 */
  Total?: number;
  /** ApiKey总页数 */
  Page?: number;
  /** 单页最大记录数 */
  PageSize?: number;
  /** 记录总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListAvailableApiKeysRequest {
  /** 页数 */
  Page?: number;
  /** 单页大小 */
  PageSize?: number;
}

declare interface ListAvailableApiKeysResponse {
  /** 总共apikey数量 */
  Total?: number;
  /** 页数 */
  Page?: number;
  /** 单页大小 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 具体apikey 列表 */
  Items?: ApiKeyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListBenchmarkSummaryRequest {
  /** 页码（从1开始） */
  Page?: number;
  /** 每页数量（最大 200） */
  PageSize?: number;
  /** 开始时间 */
  StartTime?: number;
  /** 结束时间 */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段 */
  SortFields?: SortField[];
}

declare interface ListBenchmarkSummaryResponse {
  /** 模型评测汇总列表（排行榜数据） */
  Items?: BenchmarkSummaryInfo[] | null;
  /** 总记录数 */
  Total?: number | null;
  /** 当前页码 */
  Page?: number | null;
  /** 每页数量 */
  PageSize?: number | null;
  /** 总页数 */
  TotalPages?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListBenchmarkTasksRequest {
  /** 推理服务Id */
  ServiceId: string;
  /** 页数 */
  Page?: number;
  /** 页大小 */
  PageSize?: number;
  /** 开始时间 */
  StartTime?: number;
  /** 结束时间 */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段 */
  SortFields?: SortField[];
}

declare interface ListBenchmarkTasksResponse {
  /** benchmark列表 */
  Items?: BenchmarkTaskInfo[];
  /** 总量 */
  Total?: number;
  /** 页数 */
  Page?: number;
  /** 页大小 */
  PageSize?: number;
  /** 页总量 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListClusterGroupsRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 提交时间起始过滤-时间戳（毫秒，可选） */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒，可选） */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListClusterGroupsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 集群组列表 */
  Items?: ClusterGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListDeploymentReplicasRequest {
  /** DeploymentId */
  DeploymentId: string;
  /** 页码（从1开始） */
  Page?: number;
  /** 每页数量（最大 200） */
  PageSize?: number;
  /** 起始时间单位： ms */
  StartTime?: number;
  /** 结束时间单位： ms */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段 */
  SortFields?: SortField[];
}

declare interface ListDeploymentReplicasResponse {
  /** 副本列表 */
  Items?: DeploymentReplicaInfo[] | null;
  /** 总记录数 */
  Total?: number | null;
  /** 当前页码 */
  Page?: number | null;
  /** 每页数量 */
  PageSize?: number | null;
  /** 总页数 */
  TotalPages?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListDeploymentsRequest {
  /** 推理服务ID */
  ServiceId: string;
  /** 页码（从1开始） */
  Page?: number;
  /** 每页数量（最大 200） */
  PageSize?: number;
  /** 创建时间起始单位：ms */
  StartTime?: number;
  /** 创建时间截止单位：ms */
  EndTime?: number;
  /** 额外过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListDeploymentsResponse {
  /** 部署列表 */
  Items?: DeploymentInfo[] | null;
  /** 总记录数 */
  Total?: number | null;
  /** 当前页码 */
  Page?: number | null;
  /** 每页数量 */
  PageSize?: number | null;
  /** 总页数 */
  TotalPages?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListExampleCategoriesRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
}

declare interface ListExampleCategoriesResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 分类列表 */
  Items?: ExampleCategories[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListExampleDifficultiesRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
}

declare interface ListExampleDifficultiesResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 分类列表 */
  Items?: ExampleDifficulties[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListExampleTagsRequest {
  /** 案例标签 */
  Category?: string;
}

declare interface ListExampleTagsResponse {
  /** 标签总数 */
  Total?: number;
  /** 当前页码 */
  Page?: number;
  /** 每页显示标签数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 标签实体 */
  Items?: ExampleTag[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListExamplesRequest {
  /** 分类 */
  Category?: string;
  /** 关键词 */
  Keyword?: string;
  /** 标签数组，多个标签 AND 关系；与 Category/Keyword 之间也是 AND */
  Tags?: string[];
  /** DEFAULT（sort_order ASC, create_time DESC）/ POPULARITY（按热度降序），非法值降级为 DEFAULT */
  OrderBy?: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
}

declare interface ListExamplesResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 案例管理列表 */
  Items?: ExampleEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListImagesRequest {
  /** 关键词搜索（模糊匹配名称或描述） */
  Keyword?: string;
  /** 镜像类型过滤（Ray/Workspace） */
  Type?: string;
  /** 页数 */
  Page?: number;
  /** 数量 */
  PageSize?: number;
}

declare interface ListImagesResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 镜像列表 */
  Items?: ImageDto[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListInferenceEnginesRequest {
  /** 当前页码 */
  Page?: number;
  /** 每页的数量 */
  PageSize?: number;
  /** 创建时间起始过滤-时间戳（毫秒，可选）单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤-时间戳（毫秒，可选）单位：ms */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListInferenceEnginesResponse {
  /** 数据列表 */
  Items?: InferenceEngineInfo[];
  /** 总记录数 */
  Total?: number;
  /** 当前页码 */
  Page?: number;
  /** 每页的数量 */
  PageSize?: number;
  /** 总的页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListInferenceModelsRequest {
  /** 页码（从1开始） */
  Page?: number;
  /** 每页数量（最大 200） */
  PageSize?: number;
  /** 开始时间 */
  StartTime?: number;
  /** 结束时间 */
  EndTime?: number;
  /** 过滤器 */
  Filters?: Filter[];
  /** 排序字段 */
  SortFields?: SortField[];
  /** 模型参数最小值 */
  ParameterSizeMin?: number;
  /** 模型参数最大值 */
  ParameterSizeMax?: number;
}

declare interface ListInferenceModelsResponse {
  /** 推理模型列表 */
  Items?: InferenceModelInfo[] | null;
  /** 总记录数 */
  Total?: number | null;
  /** 当前页码 */
  Page?: number | null;
  /** 每页数量 */
  PageSize?: number | null;
  /** 总页数 */
  TotalPages?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListInferenceServicesRequest {
  /** 页码（从1开始） */
  Page?: number;
  /** 每页数量（最大 200） */
  PageSize?: number;
  /** 创建时间起始过滤-时间戳（毫秒，可选）单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤-时间戳（毫秒，可选）单位：ms */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListInferenceServicesResponse {
  /** 推理服务列表 */
  Items?: InferenceServiceInfo[] | null;
  /** 总记录数 */
  Total?: number | null;
  /** 当前页码 */
  Page?: number | null;
  /** 每页数量 */
  PageSize?: number | null;
  /** 总页数 */
  TotalPages?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListJobSpecsRequest {
  /** 页数 */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 创建时间范围 - 开始时间（时间戳（毫秒））单位：ms */
  StartTime?: number;
  /** 创建时间范围 - 结束时间（时间戳（毫秒））单位：ms */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListJobSpecsResponse {
  /** 总数量 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 作业配置列表 */
  Items?: JobSpec[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListJobsBySpecRequest {
  /** 配置ID */
  SpecId: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 提交时间起始过滤-时间戳（毫秒，可选） */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒，可选） */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListJobsBySpecResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 数据列表 */
  Items?: RayJobSubmitEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListLabsRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 开始时间（毫秒时间戳） */
  StartTime?: number;
  /** 结束时间（毫秒时间戳） */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListLabsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 数据实验室列表 */
  Items?: LabResponse[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListMlflowServerTrainingInstancesRequest {
  /** MlFlowServer的ID */
  ServerId?: string;
  /** 分页过滤条件 */
  Filters?: Filter[];
  /** 分页筛选条件 */
  SortFields?: SortField[];
  /** 分页开始时间范围 */
  StartTime?: number;
  /** 分页结束时间范围 */
  EndTime?: number;
  /** 分页当前页号 */
  Page?: number;
  /** 分页每页大小 */
  PageSize?: number;
}

declare interface ListMlflowServerTrainingInstancesResponse {
  /** 返回训练实例列表 */
  Items?: TrainingJobInstance[];
  /** 总数 */
  Total?: number;
  /** 当前页 */
  Page?: number;
  /** 每页大小 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListMlflowServersRequest {
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 200，最大 200） */
  PageSize?: number;
  /** 创建时间起始过滤（毫秒时间戳）单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤（毫秒时间戳）单位：ms */
  EndTime?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListMlflowServersResponse {
  /** MlFlow列表 */
  Items?: MlFlowServerInfo[];
  /** MlFlow总数 */
  Total?: number;
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 200，最大 200） */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListModelVersionsRequest {
  /** 模型UID */
  ModelUid: string;
  /** 创建时间起始过滤-毫秒时间戳单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤-毫秒时间戳单位：ms */
  EndTime?: number;
  /** 额外过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 页码（默认1）取值范围：[1, 2147483647] */
  Page?: number;
  /** 每页数量（默认200）取值范围：[1, 2147483647] */
  PageSize?: number;
}

declare interface ListModelVersionsResponse {
  /** 模型版本列表 */
  Items?: ModelVersionInfo[] | null;
  /** 模型总数量 */
  Total?: number;
  /** 当前多少页 */
  Page?: number;
  /** 当前页模型数量 */
  PageSize?: number;
  /** 结果总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListRayClusterJobsRequest {
  /** 集群ID（必填） */
  ClusterId: string;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 额外过滤条件（ClusterId 已由外层单独传入，无需再在此处指定） */
  Filters?: Filter[];
  /** 提交时间起始过滤-时间戳（毫秒，可选） */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒，可选） */
  EndTime?: number;
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListRayClusterJobsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 该集群下的Ray作业列表 */
  Items?: RayJobSubmitEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListRayClustersRequest {
  /** 起始时间（毫秒时间戳） */
  StartTime?: number;
  /** 截止时间（毫秒时间戳） */
  EndTime?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 过滤条件列表 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
}

declare interface ListRayClustersResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** Ray cluster列表 */
  Items?: RayClusterEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListRayJobsRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 过滤条件列表（列表的字段名称） */
  Filters?: Filter[];
  /** 提交时间起始过滤-时间戳（毫秒，可选） */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒，可选） */
  EndTime?: number;
  /** 排序字段列表（列表字段） */
  SortFields?: SortField[];
}

declare interface ListRayJobsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** ray作业列表 */
  Items?: RayJobSubmitEntity[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListRegionLbsRequest {
  /** TKE 集群 ID，用于查询集群所属 VPC，进而过滤同 VPC 下的独占型 CLB，例如 cls-xxxxxxxx */
  ClusterId: string;
  /** 负载均衡实例 ID 列表，最多 20 个；不传则查询同地域全部实例 */
  LoadBalancerIds?: string[];
  /** 分页偏移量，从 0 开始，默认 0 */
  Offset?: number;
  /** 分页每页条数，默认 20，最大 100 */
  Limit?: number;
}

declare interface ListRegionLbsResponse {
  /** 满足条件的负载均衡实例总数（与入参 Limit 无关） */
  TotalCount?: number;
  /** 负载均衡信息列表 */
  Lbs?: LbItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListResourceConfigsRequest {
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 过滤条件列表（列表字段名称） */
  Filters?: Filter[];
  /** 提交时间起始过滤-时间戳（毫秒） */
  StartTime?: number;
  /** 提交时间截止过滤-时间戳（毫秒） */
  EndTime?: number;
  /** 排序字段列表（列表字段名称） */
  SortFields?: SortField[];
}

declare interface ListResourceConfigsResponse {
  /** 总记录数 */
  Total?: number;
  /** 当前页码（从1开始） */
  Page?: number;
  /** 页数 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 资源配置模板列表 */
  Items?: ResourceConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListServiceApiKeysRequest {
  /** 推理服务ID */
  ServiceId: string;
  /** 创建时间起始过滤-毫秒时间戳 */
  StartTime?: number;
  /** 创建时间截止过滤-毫秒时间戳 */
  EndTime?: number;
  /** 额外过滤条件 */
  Filters?: Filter[];
  /** 排序字段列表 */
  SortFields?: SortField[];
  /** 页码（默认1） */
  Page?: number;
  /** 每页数量（默认200） */
  PageSize?: number;
}

declare interface ListServiceApiKeysResponse {
  /** API Key记录 */
  Items?: ApiKeyInfo[];
  /** API Key记录总数 */
  Total?: number;
  /** 当前页码 */
  Page?: number;
  /** 每页记录数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListStoragesRequest {
  /** 存储类型筛选：CFS / CFSTurbo / COS / GooseFS；不填表示查询所有类型枚举值：CFS： CFS 文件.CFSTurbo： CFS Turbo 文件.COS ： COS Bucket.GooseFS： GooseFS . */
  StorageType?: string;
}

declare interface ListStoragesResponse {
  /** CFS列表 */
  CFSFileSystems?: CFSFileSystemInfo[];
  /** COS列表 */
  COSBuckets?: COSBucketInfo[];
  /** CFS Turbo 文件系统列表 */
  CFSTurboFileSystems?: CFSTurboFileSystemInfo[];
  /** GooseFS 集群列表（状态为 ACTIVE 的可用集群） */
  GooseFSClusters?: GooseFSClustersInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTaskJobLogDetailRequest {
  /** 开始运行时间，unix时间戳（毫秒） */
  StartTime: number;
  /** 结束运行时间，unix时间戳（毫秒） */
  EndTime: number;
  /** 分页大小，最大1000，配合Context一起使用 */
  Limit: number;
  /** 下一次分页参数，第一次传空 */
  Context: string;
  /** 列表返回的Id */
  TaskId?: string;
  /** 最近1000条日志是否升序排列，true:升序排序，false:倒序，默认false，倒序排列 */
  Asc?: boolean;
  /** 预览日志的通用过滤条件 */
  Filters?: Filter[];
  /** SparkSQL任务唯一ID */
  BatchId?: string;
  /** 引擎id */
  DataEngineId?: string;
  /** 资源组id */
  ResourceGroupId?: string;
}

declare interface ListTaskJobLogDetailResponse {
  /** 下一次分页参数 */
  Context?: string;
  /** 是否获取完结 */
  ListOver?: boolean;
  /** 日志详情 */
  Results?: JobLogResult[];
  /** 日志url(字段已废弃) */
  LogUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTaskJobLogNameRequest {
  /** 查询的taskId */
  TaskId: string;
  /** SparkSQL批任务唯一ID */
  BatchId?: string;
}

declare interface ListTaskJobLogNameResponse {
  /** 日志名称列表 */
  Names?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTkeCosBucketsRequest {
  /** cos 桶名字 */
  BucketName?: string;
  /** 分页 Limit */
  Limit?: number;
  /** 分页 Offset */
  Offset?: number;
}

declare interface ListTkeCosBucketsResponse {
  /** cos 桶列表 */
  Buckets?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTrainingJobInstanceRequest {
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 10） */
  PageSize?: number;
  /** 过滤条件列表，每项含 Name、Operator、Values */
  Filters?: Filter[];
  /** 排序字段列表，每项含 Field、Order（ASC/DESC） */
  SortFields?: SortField[];
  /** 创建时间起始过滤（毫秒时间戳）单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤（毫秒时间戳）单位：ms */
  EndTime?: number;
}

declare interface ListTrainingJobInstanceResponse {
  /** 训练作业实例列表 */
  Items?: TrainingJobInstance[];
  /** 列表元素个数 */
  Total?: number;
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 200，最大 200） */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListTrainingJobSpecRequest {
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 200，最大 200） */
  PageSize?: number;
  /** 创建时间起始过滤（毫秒时间戳）单位：ms */
  StartTime?: number;
  /** 创建时间截止过滤（毫秒时间戳）单位：ms */
  EndTime?: number;
  /** 过滤条件列表，每项含 Name、Operator、Values。提交模式过滤：LAB / CUSTOM_CODE / POST_TRAINING。示例：{"Name":"kind","Operator":"EQ","Values":["LAB"]} */
  Filters?: Filter[];
  /** 排序字段列表，每项含 Field、Order（ASC/DESC）。默认按 updateTime DESC */
  SortFields?: SortField[];
}

declare interface ListTrainingJobSpecResponse {
  /** 训练配置列表信息 */
  Items?: TrainingJobSpec[];
  /** 训练配置总数 */
  Total?: number;
  /** 当前页码，从 1 开始（默认 1） */
  Page?: number;
  /** 每页数量（默认 200，最大 200） */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface LockMetaDataRequest {
  /** 加锁内容 */
  LockComponentList: LockComponentInfo[];
  /** 数据源名称 */
  DatasourceConnectionName?: string;
  /** 事务id */
  TxnId?: number;
  /** 客户端信息 */
  AgentInfo?: string;
  /** 主机名 */
  Hostname?: string;
}

declare interface LockMetaDataResponse {
  /** 锁id */
  LockId?: number;
  /** 锁状态：ACQUIRED、WAITING、ABORT、NOT_ACQUIRED */
  LockState?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAdvancedStoreLocationRequest {
  /** 查询结果保存cos路径 */
  StoreLocation: string;
  /** 是否启用高级设置：0-否，1-是 */
  Enable: number;
}

declare interface ModifyAdvancedStoreLocationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyClusterPriorityRequest {
  /** 集群ID */
  Id: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority: number;
}

declare interface ModifyClusterPriorityResponse {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子账号UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDataEngineDescriptionRequest {
  /** 要修改的引擎的名称 */
  DataEngineName: string;
  /** 引擎的描述信息，最大长度为250 */
  Message: string;
}

declare interface ModifyDataEngineDescriptionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGovernEventRuleRequest {
}

declare interface ModifyGovernEventRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyJobDefinitionRequest {
  /** 作业定义 ID。必填。 */
  JobDefinitionId: string;
  /** 作业定义名称。创建后不可修改：仅接受与当前名称相同的值（回显），传不同值报错；不传表示不修改。 */
  Name?: string;
  /** 修改后的作业定义描述。 */
  Description?: string;
  /** 引擎大类（当前仅支持 SPARK）。 */
  MajorType?: string;
  /** 作业子类型，SPARK_SQL / SPARK_BATCH / SPARK_STREAM；非必填。 */
  MinorType?: string;
  /** 流作业 checkpoint 路径（如 cosn://bucket/path/checkpoint），非必填，传了即覆盖。SPARK_STREAM 定义必须非空；变更等于重置消费进度。 */
  CheckpointLocation?: string;
  /** 资源分区代码，仅目标 RunMode=JOB 可传（QueueName 非空时必填）；目标 RunMode=WAREHOUSE 时禁止传。 */
  PartitionCode?: string;
  /** 队列名称，仅目标 RunMode=JOB 可传且须与 PartitionCode 成对；目标 RunMode=WAREHOUSE 时禁止传。 */
  QueueName?: string;
  /** 运行时/镜像编码，可选（null=沿用当前值）。仅对 JOB 模式定义生效；目标 RunMode=WAREHOUSE 时禁止传。 */
  RuntimeCode?: string;
  /** 内置 Catalog 版本码（取值为 DescribeSysCatalogList 返回的目录子类型），可选（null=沿用当前值）。 */
  SysCatalogVersion?: string;
  /** 自定义 Spark conf（JSON 字符串，亦接受多行 key=value 文本，归一化为 JSON 存储、出参恒为 JSON），非必填，传了即整串覆盖。 */
  CustomProperties?: string;
  /** 环境变量（KEY=VALUE）列表，非必填，传了即整体覆盖。仅对 JOB 模式定义生效；目标 RunMode=WAREHOUSE 时禁止传。 */
  EnvVars?: KVPair[];
  /** 目标运行模式：WAREHOUSE / JOB；未传=保持不变。切换模式时两种模式的参数集严格隔离（切换 WAREHOUSE 须提供 WarehouseId 且禁传 JOB 模式专属字段，反之亦然）。 */
  RunMode?: string;
  /** 计算仓库 ID。仅目标 RunMode=WAREHOUSE 时可传（必填）；未传 RunMode 或目标为 JOB 时禁止传。 */
  WarehouseId?: string;
  /** 任务渠道标签：创建后不可变，仅幂等回显（传不同值报错）。 */
  JobSource?: string;
  /** 任务子渠道标签：调用方传入则用，否则为空。 */
  SourceExtra?: string;
}

declare interface ModifyJobDefinitionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLabPriorityRequest {
  /** 数据实验室ID */
  Id: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority: number;
}

declare interface ModifyLabPriorityResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPartitionDescriptionRequest {
  /** 分区编码 */
  PartitionCode: string;
  /** 分区描述 */
  Description: string;
}

declare interface ModifyPartitionDescriptionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPartitionQueueRequest {
  /** 资源队列ID */
  Id: number;
  /** 分区编码 */
  PartitionCode?: string;
  /** 队列编码（不可变 code）：可选。传入时作为与 Id 定位记录的一致性校验键，传入值必须与队列当前 QueueName 一致，不参与更新；携带混合弹性参数（HybridElasticEnabled 或 MaxElasticCu）时必传，否则返回 InvalidParameterValue.QueueNameRequiredForHybridElastic */
  QueueName?: string;
  /** 队列别名（显示名）：透传时更新，未透传时保持不变。可与其它队列重复 */
  Alias?: string;
  /** 队列描述 */
  Description?: string;
  /** 资源规格列表，定义队列的资源类型及大小范围。条件必填：修改配额或队列类型时必传；仅修改弹性上限（只传 MaxElasticCu）时可省略 */
  ResourceUsages?: ResourceUsage[];
  /** 队列类型：1-独占型，2-共享型。条件必填：修改配额或队列类型时必传；仅修改弹性上限（只传 MaxElasticCu）时可省略 */
  QueueType?: number;
  /** 队列混合弹性上限（CU，可选）：HybridElasticEnabled=true（开通）时必传；只传本字段（不传开关）时仅已开通混合弹性的队列允许修改。须大于 0、为采购对齐单元的整数倍且不超过全局护栏 hybrid_elastic_max_cu。仅传 MaxElasticCu（不传 QueueType / ResourceUsages / HybridElasticEnabled）时只更新上限，不触发队列配额刷新；已有弹性量高于新上限时不会被立即缩减，由后续缩容决策自然回落 */
  MaxElasticCu?: number;
  /** 混合弹性开关（可选）：true=开通混合弹性（须同时传 MaxElasticCu；身份已存在直接生效，否则首开下单，ON 状态队列幂等更新上限）；false=关闭（停止该队列的扩容信号，已有弹性量与机器由缩容自然回落，计量上报不受影响；待回调状态拒绝）。开关操作必须是纯弹性请求：不得与 QueueType / ResourceUsages / Alias / Description 同传。仅独占型非 default 队列允许携带混合弹性参数 */
  HybridElasticEnabled?: boolean;
}

declare interface ModifyPartitionQueueResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySparkAppBatchRequest {
  /** 需要批量修改的Spark作业任务ID列表 */
  SparkAppId: string[];
  /** 引擎ID */
  DataEngine?: string;
  /** driver规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  AppDriverSize?: string;
  /** executor规格：small,medium,large,xlarge；内存型(引擎类型)：m.small,m.medium,m.large,m.xlarge */
  AppExecutorSize?: string;
  /** 指定executor数量，最小值为1，最大值小于集群规格 */
  AppExecutorNums?: number;
  /** 指定executor max数量（动态配置场景下），最小值为1，最大值小于集群规格（当ExecutorMaxNumbers小于ExecutorNums时，改值设定为ExecutorNums） */
  AppExecutorMaxNumbers?: number;
  /** 任务资源配置是否继承集群模板，0（默认）不继承，1：继承 */
  IsInherit?: number;
}

declare interface ModifySparkAppBatchResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySparkAppForTDLCRequest {
  /** spark作业名 */
  AppName: string;
  /** spark作业类型，1代表spark jar作业，2代表spark streaming作业 */
  AppType: number;
  /** 执行spark作业的数据引擎名称 */
  DataEngine: string;
  /** spark作业程序包文件路径 */
  AppFile: string;
  /** 数据访问策略，CAM Role arn */
  RoleArn: number;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppDriverSize: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppExecutorSize: string;
  /** spark作业executor个数 */
  AppExecutorNums: number;
  /** spark作业Id */
  SparkAppId: string;
  /** 该字段已下线，请使用字段Datasource */
  Eni?: string;
  /** spark作业程序包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocal?: string;
  /** spark作业主类 */
  MainClass?: string;
  /** spark配置，以换行符分隔 */
  AppConf?: string;
  /** spark 作业依赖jar包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalJars?: string;
  /** spark 作业依赖jar包（--jars），以逗号分隔 */
  AppJars?: string;
  /** spark作业依赖文件资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalFiles?: string;
  /** spark作业依赖文件资源（--files）（非jar、zip），以逗号分隔 */
  AppFiles?: string;
  /** pyspark：依赖上传方式，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalPythonFiles?: string;
  /** pyspark作业依赖python资源（--py-files），支持py/zip/egg等归档格式，多文件以逗号分隔 */
  AppPythonFiles?: string;
  /** spark作业程序入参 */
  CmdArgs?: string;
  /** 最大重试次数，只对spark流任务生效 */
  MaxRetries?: number;
  /** 数据源名 */
  DataSource?: string;
  /** spark作业依赖archives资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalArchives?: string;
  /** spark作业依赖archives资源（--archives），支持tar.gz/tgz/tar等归档格式，以逗号分隔 */
  AppArchives?: string;
  /** Spark Image 版本号 */
  SparkImage?: string;
  /** Spark Image 版本名称 */
  SparkImageVersion?: string;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于AppExecutorNums */
  AppExecutorMaxNumbers?: number;
  /** 关联dlc查询脚本 */
  SessionId?: string;
  /** 任务资源配置是否继承集群配置模板：0（默认）不继承、1：继承 */
  IsInherit?: number;
  /** 是否使用session脚本的sql运行任务：false：否，true：是 */
  IsSessionStarted?: boolean;
  /** 标准引擎依赖包 */
  DependencyPackages?: DependencyPackage[];
}

declare interface ModifySparkAppForTDLCResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySparkAppRequest {
  /** spark作业名 */
  AppName: string;
  /** spark作业类型，1代表spark jar作业，2代表spark streaming作业 */
  AppType: number;
  /** 执行spark作业的数据引擎名称 */
  DataEngine: string;
  /** spark作业程序包文件路径 */
  AppFile: string;
  /** 数据访问策略，CAM Role arn */
  RoleArn: number;
  /** 指定的Driver规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppDriverSize: string;
  /** 指定的Executor规格，当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu） */
  AppExecutorSize: string;
  /** spark作业executor个数 */
  AppExecutorNums: number;
  /** spark作业Id */
  SparkAppId: string;
  /** 该字段已下线，请使用字段Datasource */
  Eni?: string;
  /** spark作业程序包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocal?: string;
  /** spark作业主类 */
  MainClass?: string;
  /** spark配置，以换行符分隔 */
  AppConf?: string;
  /** spark 作业依赖jar包是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalJars?: string;
  /** spark 作业依赖jar包（--jars），以逗号分隔 */
  AppJars?: string;
  /** spark作业依赖文件资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalFiles?: string;
  /** spark作业依赖文件资源（--files）（非jar、zip），以逗号分隔 */
  AppFiles?: string;
  /** pyspark：依赖上传方式，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalPythonFiles?: string;
  /** pyspark作业依赖python资源（--py-files），支持py/zip/egg等归档格式，多文件以逗号分隔 */
  AppPythonFiles?: string;
  /** spark作业程序入参 */
  CmdArgs?: string;
  /** 最大重试次数，只对spark流任务生效 */
  MaxRetries?: number;
  /** 数据源名 */
  DataSource?: string;
  /** spark作业依赖archives资源是否本地上传，cos：存放与cos，lakefs：本地上传（控制台使用，该方式不支持直接接口调用） */
  IsLocalArchives?: string;
  /** spark作业依赖archives资源（--archives），支持tar.gz/tgz/tar等归档格式，以逗号分隔 */
  AppArchives?: string;
  /** Spark Image 版本号 */
  SparkImage?: string;
  /** Spark Image 版本名称 */
  SparkImageVersion?: string;
  /** 指定的Executor数量（最大值），默认为1，当开启动态分配有效，若未开启，则该值等于AppExecutorNums */
  AppExecutorMaxNumbers?: number;
  /** 关联dlc查询脚本 */
  SessionId?: string;
  /** 任务资源配置是否继承集群配置模板：0（默认）不继承、1：继承 */
  IsInherit?: number;
  /** 是否使用session脚本的sql运行任务：false：否，true：是 */
  IsSessionStarted?: boolean;
  /** 标准引擎依赖包 */
  DependencyPackages?: DependencyPackage[];
}

declare interface ModifySparkAppResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTrainingJobSpecRequest {
  /** 配置 ID */
  SpecId?: string;
  /** 配置名称（不传则不更新） */
  SpecName?: string;
  /** 配置描述（不传则不更新） */
  Description?: string;
  /** 启动命令（不传则不更新） */
  Entrypoint?: string;
  /** 镜像地址（不传则不更新） */
  Image?: string;
  /** 镜像拉取类型（BuiltIn / Custom / CustomCcr，不传则不更新） */
  ImagePullType?: string;
  /** 镜像拉取策略（Always / IfNotPresent / Never，不传则不更新） */
  ImagePullPolicy?: string;
  /** 代码包 COS URL（不传则不更新） */
  CodePackageUrl?: string;
  /** 运行时环境配置 JSON（不传则不更新） */
  RuntimeEnv?: string;
  /** 资源配置模板 ID（可选） */
  ResourceConfigId?: string;
  /** 资源配置 JSON（不传则不更新） */
  ResourceConfig?: string;
  /** 资源分区 ID（不传则不更新） */
  ResourcePartitionId?: string;
  /** 队列名称（不传则不更新） */
  Queue?: string;
  /** 存储卷挂载配置 JSON（不传则不更新） */
  Catalog?: string;
  /** 作业优先级 1-9（不传则不更新） */
  Priority?: number;
  /** 高级参数 JSON（不传则不更新） */
  AdvancedOptions?: string;
  /** MlFlow 实验追踪配置（不传则不更新） */
  MlFlowConfig?: MlFlowConfig;
  /** 标签列表（TagKey-TagValue），null 不修改，空数组清空，非空全量替换 */
  Tags?: Tag[];
  /** 基础模型ID（用于模型挂载） */
  BaseModelUid?: string;
  /** 输出模型名（用于产出模型自动注册） */
  OutputModelName?: string;
  /** 训练模式：sft / dpo / cpt / grpo（仅 POST_TRAINING 有值） */
  Mode?: string;
  /** 数据集挂载列表（整体替换，不传则不更新） */
  Datasets?: DatasetMount[];
  /** Checkpoint 产出配置（整体替换，不传则不更新） */
  Checkpoint?: CheckpointConfig;
  /** 是否启用断点续训（创建时的意图声明；实际续训由实例级「断点续训」按钮触发，不传则不更新） */
  ResumeTraining?: boolean;
  /** 调优参数（整体替换，未填字段回模板默认值；不传则不更新；仅 POST_TRAINING） */
  TuningParams?: TrainingTuningParams;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

declare interface ModifyTrainingJobSpecResponse {
  /** 训练作业配置详情 */
  Spec?: TrainingJobSpec;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserRequest {
  /** 用户Id，和CAM侧Uin匹配 */
  UserId: string;
  /** 用户描述 */
  UserDescription: string;
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface ModifyUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserTypeRequest {
  /** 用户ID */
  UserId: string;
  /** 用户要修改到的类型，ADMIN：管理员，COMMON：一般用户。 */
  UserType: string;
  /** 用户来源类型TencentAccount（普通腾讯云用户） / EntraAccount（微软用户） */
  AccountType?: string;
}

declare interface ModifyUserTypeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWorkGroupRequest {
  /** 工作组Id */
  WorkGroupId: number;
  /** 工作组描述，最大字符数限制50 */
  WorkGroupDescription: string;
}

declare interface ModifyWorkGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PauseStandardEngineResourceGroupsRequest {
  /** 标准引擎资源组名称 */
  EngineResourceGroupNames: string[];
}

declare interface PauseStandardEngineResourceGroupsResponse {
  /** 批量操作资源组时，操作失败的资源组相关信息 */
  OperateEngineResourceGroupFailMessages?: OperateEngineResourceGroupFailMessage[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryDashboardOverviewRequest {
  /** 时间范围起始（Unix 时间戳，秒） */
  StartTime: string;
  /** 时间范围结束（Unix 时间戳，秒） */
  EndTime: string;
}

declare interface QueryDashboardOverviewResponse {
  /** 时间范围内所有服务的总 QPS（每秒请求数）均值单位：请求每秒 */
  TotalRequestsPerSecond?: number;
  /** 时间范围内全局 P99 延迟均值（毫秒）单位：毫秒 */
  AverageP99LatencyMs?: number;
  /** 时间范围内全局错误率均值（0~1，如 0.02 表示 2%）取值范围：[0, 1] */
  ErrorRate?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryDashboardServiceListRequest {
  /** 页码（默认1） */
  Page?: number;
  /** 每页数量（默认20） */
  PageSize?: number;
  /** 过滤条件。支持的过滤字段：Keyword（服务名称/模型名称模糊搜索）、Status（服务状态精确匹配，如 Running）、Engine（推理引擎匹配，如 vllm，用于 LLM 推理专项 tab，只要服务有至少一个 deployment 的 engine 匹配即返回）、ResourcePartitionId（资源分区精确匹配） */
  Filters?: Filter[];
  /** 排序字段列表（全局排序，支持按指标字段排序） */
  SortFields?: SortField[];
}

declare interface QueryDashboardServiceListResponse {
  /** 匹配过滤条件的服务总数 */
  Total?: number;
  /** 当前页码 */
  Page?: number;
  /** 每页数量 */
  PageSize?: number;
  /** 总页数 */
  TotalPages?: number;
  /** 服务监控指标列表 */
  Items?: ServiceMetricsItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryInternalTableWarehouseRequest {
  /** 库名 */
  DatabaseName: string;
  /** 表名 */
  TableName: string;
  /** catalog名称 */
  DatasourceConnectionName?: string;
}

declare interface QueryInternalTableWarehouseResponse {
  /** warehouse路径 */
  WarehousePath?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryMonitorOverviewRequest {
  /** 图表类型列表（批量查询多个指标的当前值） */
  ChartTypes: string[];
  /** 推理服务 ID（业务唯一标识） */
  ServiceId: string;
}

declare interface QueryMonitorOverviewResponse {
  /** 概览数据项列表，每项对应一个请求的 ChartType */
  Items?: OverviewItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryResultRequest {
  /** 任务ID */
  TaskId: string;
  /** objectListMarker={marker}&lastReadFile={filename}&lastReadOffsetlastReadFile为上一次读取的文件，lastReadOffset为上一次读取到的位置 */
  NextToken?: string;
}

declare interface QueryResultResponse {
  /** 任务Id */
  TaskId?: string;
  /** 结果数据 */
  ResultSet?: string;
  /** schema */
  ResultSchema?: Column[];
  /** 分页信息 */
  NextToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryTaskCostDetailRequest {
  /** 过滤条件，如下支持的过滤类型，传参Name应为以下其中一个,其中task-id支持最大50个过滤个数，其他过滤参数支持的总数不超过5个。task-id - String - （任务ID准确过滤）task-id取值形如：e386471f-139a-4e59-877f-50ece8135b99。task-state - String - （任务状态过滤）取值范围 0(初始化)， 1(运行中)， 2(成功)， -1(失败)。task-sql-keyword - String - （SQL语句关键字模糊过滤）取值形如：DROP TABLE。task-operator- string （子uin过滤） */
  Filters?: Filter[];
  /** 起始时间点，格式为yyyy-mm-dd HH:MM:SS。默认为45天前的当前时刻 */
  StartTime?: string;
  /** 结束时间点，格式为yyyy-mm-dd HH:MM:SS时间跨度在(0,30天]，支持最近45天数据查询。默认为当前时刻 */
  EndTime?: string;
  /** 数据引擎名称，用于筛选 */
  DataEngineName?: string;
  /** 下一页的标识 */
  SearchAfter?: string;
  /** 每页的大小 */
  PageSize?: number;
}

declare interface QueryTaskCostDetailResponse {
  /** 下一页的标识 */
  SearchAfter?: string;
  /** 返回的数据 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RegisterThirdPartyAccessUserRequest {
}

declare interface RegisterThirdPartyAccessUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RenewDataEngineRequest {
  /** CU队列名称 */
  DataEngineName: string;
  /** 续费时长，单位月，最少续费1一个月 */
  TimeSpan: number;
  /** 付费类型，默认为1，预付费 */
  PayMode?: number;
  /** 单位，默认m，仅能填m */
  TimeUnit?: string;
  /** 自动续费标志，0，初始状态，默认不自动续费，若用户有预付费不停服特权，自动续费。1：自动续费。2：明确不自动续费。不传该参数默认为0 */
  RenewFlag?: number;
}

declare interface RenewDataEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ReportHeartbeatMetaDataRequest {
  /** 数据源名称 */
  DatasourceConnectionName?: string;
  /** 锁ID */
  LockId?: number;
  /** 事务ID */
  TxnId?: number;
}

declare interface ReportHeartbeatMetaDataResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RerunBenchmarkTaskRequest {
  /** 评测任务ID */
  TaskId: string;
}

declare interface RerunBenchmarkTaskResponse {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 关联的推理服务ID */
  ServiceId?: string;
  /** 关联的推理服务名称 */
  ServiceName?: string;
  /** 任务状态 */
  Status?: string;
  /** 输入 Token 数 */
  InputTokens?: number;
  /** 输出 Token 数 */
  OutputTokens?: number;
  /** 每秒请求数 (QPS) */
  RequestsPerSecond?: number;
  /** 最大并发数 */
  MaxConcurrency?: number;
  /** Prompts 总数 */
  TotalPrompts?: number;
  /** 是否经网关。true=通过网关访问；false=集群内直连 SVC */
  UseGateway?: boolean;
  /** 直连模式下使用的部署名称（仅 UseGateway=false 时有值） */
  DeploymentName?: string;
  /** API Key ID（走网关时使用的 API Key 标识） */
  ApiKeyId?: string;
  /** API Key 名称 */
  ApiKeyName?: string;
  /** 主账号UIN */
  Uin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number;
  /** 应用ID */
  AppId?: number;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 评测容器自身使用的资源规格 */
  Resources?: BenchmarkResourceInfo;
  /** 与本次评测关联的部署及其资源规格 */
  DeploymentResources?: DeploymentResourceInfo[];
  /** 评测路由模型（可选）：基座或 "<基座>:<LoRA Adapter 别名>"，不传默认压测基座 */
  ModelIdentifier?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartDataEngineRequest {
  /** 引擎ID */
  DataEngineId: string;
  /** 是否强制重启，忽略任务 */
  ForcedOperation?: boolean;
}

declare interface RestartDataEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartDeploymentRequest {
  /** DeploymentId */
  DeploymentId: string;
}

declare interface RestartDeploymentResponse {
  /** DeploymentId */
  DeploymentId?: string | null;
  /** 部署名称 */
  Name?: string | null;
  /** 关联的服务ID */
  ServiceId?: string | null;
  /** 部署使用的模型版本号 */
  ModelVersion?: string | null;
  /** 部署状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 推理引擎（vLLM/SGLang 等） */
  Engine?: string | null;
  /** 期望副本数 */
  Replicas?: number | null;
  /** 可用副本数 */
  AvailableReplicas?: number | null;
  /** 资源配置（JSON 字符串） */
  ResourceConfig?: string | null;
  /** 高级参数（JSON 字符串） */
  AdvancedParams?: string | null;
  /** 是否开启自动伸缩 */
  AutoscalingEnabled?: boolean | null;
  /** 最小副本数（自动伸缩时使用） */
  MinReplicas?: number | null;
  /** 最大副本数（自动伸缩时使用） */
  MaxReplicas?: number | null;
  /** 模型存储配置（Catalog JSON，记录模型 COS 挂载信息） */
  ModelStorageConfig?: string | null;
  /** AppId */
  AppId?: number | null;
  /** Uin */
  Uin?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** Neutrino Serve ID (RayService CR name) */
  NeutrinoServeId?: string | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源队列名称 */
  Queue?: string | null;
  /** SubAccountUin */
  SubAccountUin?: string;
  /** ray head 是否开启高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 镜像名称 */
  Image?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 部署当前挂载的 LoRA 模型版本列表。 */
  LoraBindings?: LoraItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartInferenceServiceRequest {
  /** 推理服务ID */
  ServiceId: string;
}

declare interface RestartInferenceServiceResponse {
  /** 推理服务ID */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResumeTrainingJobInstanceRequest {
  /** 训练实例ID */
  InstanceId?: string;
  /** 续训指定的源 checkpoint 子目录（相对源实例 checkpoint 根；空 = 自动选最新） */
  ResumeCheckpointSubDir?: string;
}

declare interface ResumeTrainingJobInstanceResponse {
  /** 训练实例详情 */
  Instance?: TrainingJobInstance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RevokeDLCCatalogAccessRequest {
  /** VpcID */
  VpcId: string;
}

declare interface RevokeDLCCatalogAccessResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RollbackDataEngineImageRequest {
  /** 引擎ID */
  DataEngineId: string;
  /** 检查是否能回滚的接口返回的FromRecordId参数 */
  FromRecordId?: string;
  /** 检查是否能回滚的接口返回的ToRecordId参数 */
  ToRecordId?: string;
}

declare interface RollbackDataEngineImageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RunJobSpecRequest {
  /** 配置ID */
  SpecId: string;
  /** 外部工作流引擎业务键 flowId */
  FlowId?: string;
  /** 外部工作流引擎业务键 executionId */
  ExecutionId?: string;
  /** 业务来源标识（调用上下文，长度上限 64，禁止控制字符） */
  JobSource?: string;
}

declare interface RunJobSpecResponse {
  /** 任务ID */
  Id?: string;
  /** 所属集群ID */
  ClusterId?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** Ray Submission ID */
  SubmissionId?: string;
  /** 任务状态 */
  Status?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 任务名称 */
  JobName?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 历史记录链接 */
  HistoryUrl?: string;
  /** 运行时间(ms) */
  RunningTime?: number;
  /** 完成时间 */
  FinishTime?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 失败原因/错误信息 */
  ErrorMessage?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 镜像地址 */
  Image?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 来源配置ID */
  SpecId?: string;
  /** 来源配置名称 */
  SpecName?: string;
  /** 高级参数 */
  AdvancedOptions?: string;
  /** 优先级 */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 业务来源标识（调用上下文，长度上限 64，禁止控制字符） */
  JobSource?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SetOptimizerPolicyRequest {
  /** 优化策略 */
  SmartPolicy: SmartPolicy;
}

declare interface SetOptimizerPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartLabRequest {
  /** 工作区ID */
  Id: string;
}

declare interface StartLabResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartMlflowServerRequest {
  /** MlFlow Server的ID */
  ServerId?: string;
}

declare interface StartMlflowServerResponse {
  /** MlFlowServer的详情 */
  MlFlowServer?: MlFlowServerInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartRayClusterRequest {
  /** 集群ID */
  Id: string;
}

declare interface StartRayClusterResponse {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子账号UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopBenchmarkTaskRequest {
  /** 评测任务ID */
  TaskId: string;
}

declare interface StopBenchmarkTaskResponse {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 关联的推理服务ID */
  ServiceId?: string;
  /** 关联的推理服务名称 */
  ServiceName?: string;
  /** 任务状态 */
  Status?: string;
  /** 输入 Token 数 */
  InputTokens?: number;
  /** 输出 Token 数 */
  OutputTokens?: number;
  /** 每秒请求数 (QPS) */
  RequestsPerSecond?: number;
  /** 最大并发数 */
  MaxConcurrency?: number;
  /** Prompts 总数 */
  TotalPrompts?: number;
  /** 是否经网关。true=通过网关访问；false=集群内直连 SVC */
  UseGateway?: boolean;
  /** 直连模式下使用的部署名称（仅 UseGateway=false 时有值） */
  DeploymentName?: string;
  /** API Key ID（走网关时使用的 API Key 标识） */
  ApiKeyId?: string;
  /** API Key 名称 */
  ApiKeyName?: string;
  /** 主账号UIN */
  Uin?: string;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number;
  /** 应用ID */
  AppId?: number;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 评测容器自身使用的资源规格 */
  Resources?: BenchmarkResourceInfo;
  /** 与本次评测关联的部署及其资源规格。语义按模式区分： • 网关模式（UseGateway=true）：Service 下所有 Running 部署（长度可能 > 1） • 直连模式（UseGateway=false）：仅绑定的那个部署（长度恒为 1） */
  DeploymentResources?: DeploymentResourceInfo[];
  /** 发生错误时的错误信息 */
  ErrorMessage?: string;
  /** 评测路由模型（可选）：基座或 "<基座>:<LoRA Adapter 别名>"，不传默认压测基座 */
  ModelIdentifier?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopDeploymentRequest {
  /** DeploymentId */
  DeploymentId: string;
}

declare interface StopDeploymentResponse {
  /** DeploymentId */
  DeploymentId?: string | null;
  /** 部署名称 */
  Name?: string | null;
  /** 关联的服务ID */
  ServiceId?: string | null;
  /** 部署使用的模型版本号 */
  ModelVersion?: string | null;
  /** 部署状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 推理引擎（vLLM/SGLang 等） */
  Engine?: string | null;
  /** 期望副本数 */
  Replicas?: number | null;
  /** 可用副本数 */
  AvailableReplicas?: number | null;
  /** 资源配置（JSON 字符串） */
  ResourceConfig?: string | null;
  /** 高级参数（JSON 字符串） */
  AdvancedParams?: string | null;
  /** 是否开启自动伸缩 */
  AutoscalingEnabled?: boolean | null;
  /** 最小副本数（自动伸缩时使用） */
  MinReplicas?: number | null;
  /** 最大副本数（自动伸缩时使用） */
  MaxReplicas?: number | null;
  /** 模型存储配置（Catalog JSON，记录模型 COS 挂载信息） */
  ModelStorageConfig?: string | null;
  /** AppId */
  AppId?: number | null;
  /** Uin */
  Uin?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源队列名称 */
  Queue?: string | null;
  /** SubAccountUin */
  SubAccountUin?: string;
  /** ray head 是否开启高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 镜像名称 */
  Image?: string;
  /** 镜像拉取方式 */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 部署当前挂载的 LoRA 模型版本列表。 */
  LoraBindings?: LoraItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopInferenceServiceRequest {
  /** 推理服务ID */
  ServiceId: string;
}

declare interface StopInferenceServiceResponse {
  /** 推理服务ID */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[] | null;
  /** 部署模式 */
  DeploymentMode?: string;
  /** 是否为自定义代码部署 */
  IsCustom?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopLabRequest {
  /** 工作区ID */
  Id: string;
}

declare interface StopLabResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** Lab sidecar 镜像拉取策略（Always, IfNotPresent, Never） */
  LabImagePullPolicy?: string;
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopMlflowServerRequest {
  /** MlFlowServer的ID */
  ServerId?: string;
}

declare interface StopMlflowServerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopRayClusterRequest {
  /** 集群ID */
  Id: string;
}

declare interface StopRayClusterResponse {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子账号UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitRayJobRequest {
  /** 入口命令 */
  Entrypoint: string;
  /** 集群ID */
  ClusterId?: string;
  /** 资源分区ID */
  ResourcePartitionId?: string;
  /** 队列名称 */
  Queue?: string;
  /** 任务名称 */
  JobName?: string;
  /** 运行时环境 */
  RuntimeEnv?: string;
  /** 镜像名称 */
  Image?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 目录 */
  Catalog?: string;
  /** 弹性伸缩配置 */
  AutoscalerOptions?: string;
  /** 高级参数，JSON 字符串（透传到 Neutrino） */
  AdvancedOptions?: string;
  /** 计算组ID；与 ClusterId 互斥。组成员展开为候选集群后由 neutrino 侧路由 */
  GroupId?: string;
  /** 集群分派策略，本期仅支持 RANDOM；大小写不敏感 */
  DispatchStrategy?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 作业包 URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 业务来源标识，只为调用上下文，不落盘 JobSpec */
  JobSource?: string;
  /** 外部工作流引擎业务键 flowId */
  FlowId?: string;
  /** 外部工作流引擎业务键 executionId */
  ExecutionId?: string;
  /** 用户网络配置 JSON 字符串 */
  NetworkConfig?: string;
}

declare interface SubmitRayJobResponse {
  /** 任务ID */
  Id?: string;
  /** 所属集群ID */
  ClusterId?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** Ray Submission ID */
  SubmissionId?: string;
  /** 任务状态 */
  Status?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 任务名称 */
  JobName?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 历史记录链接 */
  HistoryUrl?: string;
  /** 运行时间(ms) */
  RunningTime?: number;
  /** 完成时间 */
  FinishTime?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 失败原因/错误信息 */
  ErrorMessage?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 镜像地址 */
  Image?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 来源配置ID */
  SpecId?: string;
  /** 来源配置名称 */
  SpecName?: string;
  /** 高级参数，JSON 字符串（透传到 Neutrino） */
  AdvancedOptions?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 业务来源标识（调用上下文） */
  JobSource?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitTrainingJobRequest {
  /** 训练作业配置名称（≤255 字符） */
  SpecName?: string;
  /** 描述（≤1024 字符） */
  Description?: string;
  /** 启动命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 镜像拉取策略（Always / IfNotPresent / Never） */
  ImagePullPolicy?: string;
  /** 代码包 COS URL */
  CodePackageUrl?: string;
  /** Ray runtime_env 配置 JSON（含 pip 依赖、env_vars 等，结构参见 2.1） */
  RuntimeEnv?: string;
  /** 资源配置模板 ID(可选) */
  ResourceConfigId?: string;
  /** 资源配置 JSON */
  ResourceConfig?: string;
  /** 资源分区 ID */
  ResourcePartitionId?: string;
  /** 队列名称 */
  Queue?: string;
  /** 存储卷挂载配置 JSON（含 Source 字段标记用途） */
  Catalog?: string;
  /** 高级参数 JSON（不传则不更新） */
  AdvancedOptions?: string;
  /** 基础模型Uid */
  BaseModelUid?: string;
  /** 算法模式：sft / dpo / cpt / grpo（仅 POST_TRAINING 必填，CUSTOM_CODE / LAB 禁止传入） */
  Mode?: string;
  /** 数据集挂载列表（元素含 DatasetId 或 Catalog 二选一 + DatasetName + Eval 属性） */
  Datasets?: DatasetMount[];
  /** Checkpoint 产出配置（POST_TRAINING 必填；CUSTOM_CODE / LAB 可选） */
  Checkpoint?: CheckpointConfig;
  /** 是否启用断点续训 */
  ResumeTraining?: boolean;
  /** 调优参数（高级参数，仅 POST_TRAINING 使用；CUSTOM_CODE / LAB 禁止传入） */
  TuningParams?: TrainingTuningParams;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 提交来源标签：LAB / CUSTOM_CODE（可选，用于溯源，不影响处理逻辑） */
  Kind?: string;
  /** MlFlow 实验追踪配置（可选，不传则不启用 MlFlow） */
  MlFlowConfig?: MlFlowConfig;
  /** 标签列表（TagKey-TagValue），用于将任务与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 产出模型名称（用于后续模型注册，当前仅保存） */
  OutputModelName?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

declare interface SubmitTrainingJobResponse {
  /** 训练作业配置详情 */
  Spec?: TrainingJobSpec;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SuspendResumeDataEngineRequest {
  /** 虚拟集群名称 */
  DataEngineName: string;
  /** 操作类型 suspend/resume */
  Operate: string;
}

declare interface SuspendResumeDataEngineResponse {
  /** 虚拟集群详细信息 */
  DataEngineName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SwitchDataEngineImageRequest {
  /** 引擎ID */
  DataEngineId: string;
  /** 新镜像版本ID */
  NewImageVersionId: string;
}

declare interface SwitchDataEngineImageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SwitchDataEngineRequest {
  /** 主集群名称 */
  DataEngineName: string;
  /** 是否开启备集群 */
  StartStandbyCluster: boolean;
}

declare interface SwitchDataEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindWorkGroupsFromUserRequest {
  /** 解绑的工作组Id和用户Id的关联关系 */
  AddInfo: WorkGroupIdSetOfUserId;
}

declare interface UnbindWorkGroupsFromUserResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnboundDatasourceHouseRequest {
  /** 网络配置名称 */
  NetworkConnectionName?: string;
}

declare interface UnboundDatasourceHouseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnlockMetaDataRequest {
  /** 锁ID */
  LockId: number;
  /** 数据源名称 */
  DatasourceConnectionName?: string;
}

declare interface UnlockMetaDataResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateApiKeyStatusRequest {
  /** apiKey的Id */
  ApiKeyId: string;
  /** apiKey的状态枚举值：Revoked： 不可用 */
  Status: string;
}

declare interface UpdateApiKeyStatusResponse {
  /** apiKey的Id */
  ApiKeyId?: string;
  /** apiKey名称 */
  Name?: string;
  /** apiKey内容 */
  ApiKey?: string;
  /** 推理服务id */
  ServiceId?: string;
  /** 推理服务名称 */
  ServiceName?: string;
  /** apiKey状态枚举值：Revoked： 不可用 */
  Status?: string;
  /** appid */
  AppId?: number;
  /** uin */
  Uin?: string;
  /** apiKey创建时间 */
  CreateTime?: number;
  /** apiKey更新时间 */
  UpdateTime?: number;
  /** 子账号uin */
  SubAccountUin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateClusterGroupRequest {
  /** 集群组 ID（定位要更新的集群组） */
  Id: string;
  /** 集群组名称（可选，为空则保持原名） */
  Name?: string;
  /** 集群组描述 */
  Description?: string;
  /** 集群组配置 */
  Config?: string;
}

declare interface UpdateClusterGroupResponse {
  /** 集群组 ID */
  Id?: string;
  /** 集群组名称 */
  Name?: string;
  /** 集群组描述 */
  Description?: string;
  /** 集群组配置 */
  Config?: string;
  /** 应用 ID（多租户） */
  AppId?: number;
  /** 创建者主账号 UIN */
  Uin?: string;
  /** 创建者子账号 UIN */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 是否已软删除 */
  Deleted?: boolean | null;
  /** 删除时间（软删时写入，活跃记录为 null） */
  DeleteTime?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDataEngineConfigRequest {
  /** 引擎ID */
  DataEngineIds: string[];
  /** 引擎配置命令，支持UpdateSparkSQLLakefsPath（更新原生表配置）、UpdateSparkSQLResultPath（更新结果路径配置） */
  DataEngineConfigCommand: string;
  /** 是否使用lakefs作为结果存储 */
  UseLakeFs?: boolean;
  /** 用户自定义结果路径 */
  CustomResultPath?: string;
}

declare interface UpdateDataEngineConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDataEngineRequest {
  /** 资源大小 */
  Size: number;
  /** 最小资源 */
  MinClusters: number;
  /** 最大资源 */
  MaxClusters: number;
  /** 开启自动刷新：true：开启、false（默认）：关闭 */
  AutoResume: boolean;
  /** 数据引擎名称 */
  DataEngineName: string;
  /** 相关信息 */
  Message: string;
  /** 是否自定挂起集群：false（默认）：不自动挂起、true：自动挂起 */
  AutoSuspend?: boolean;
  /** 定时启停集群策略：0（默认）：关闭定时策略、1：开启定时策略（注：定时启停策略与自动挂起策略互斥） */
  CrontabResumeSuspend?: number;
  /** 定时启停策略，复杂类型：包含启停时间、挂起集群策略 */
  CrontabResumeSuspendStrategy?: CrontabResumeSuspendStrategy;
  /** 单个集群最大并发任务数，默认5 */
  MaxConcurrency?: number;
  /** 可容忍的排队时间，默认0。当任务排队的时间超过可容忍的时间时可能会触发扩容。如果该参数为0，则表示一旦有任务排队就可能立即触发扩容。 */
  TolerableQueueTime?: number;
  /** 集群自动挂起时间 */
  AutoSuspendTime?: number;
  /** spark jar 包年包月集群是否开启弹性 */
  ElasticSwitch?: boolean;
  /** spark jar 包年包月集群弹性上限 */
  ElasticLimit?: number;
  /** Spark批作业集群Session资源配置模板 */
  SessionResourceTemplate?: SessionResourceTemplate;
  /** 引擎资源弹性伸缩策略 */
  ScheduleElasticityConf?: ScheduleElasticityConf;
}

declare interface UpdateDataEngineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDataMaskStrategyRequest {
  /** 数据脱敏策略详情 */
  Strategy?: DataMaskStrategyInfo;
}

declare interface UpdateDataMaskStrategyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDeploymentRequest {
  /** DeploymentId */
  DeploymentId: string;
  /** 模型版本（如 v1, v2），未提供时保持当前版本 */
  ModelVersion?: string;
  /** 推理引擎（vllm） */
  Engine?: string;
  /** 副本数 */
  Replicas?: number;
  /** 是否启用弹性伸缩 */
  AutoscalingEnabled?: boolean;
  /** 代码包 URI（可选，未传时从 primary deployment 继承） */
  CodePackageUri?: string;
  /** 代码包原始文件名（可选，详情页「代码引用」回显用，仅记录不参与业务逻辑） */
  CodePackageOriginalName?: string;
  /** CR / PodSpec overrides JSON（可选） */
  CrOverrides?: string;
  /** Head 节点高可用开关（可选，不传或 true 为开启，仅 false 为关闭；与当前值不同会触发服务重建） */
  HeadHighAvailabilityEnabled?: boolean;
  /** 可选：创建时一并挂载的 LoRA 模型版本（首次启动即生效） */
  LoraBindings?: LoraAdapterBinding[];
  /** ray runtime env 字段 */
  RuntimeEnv?: string;
}

declare interface UpdateDeploymentResponse {
  /** DeploymentId */
  DeploymentId?: string | null;
  /** 部署名称 */
  Name?: string | null;
  /** 关联的服务ID */
  ServiceId?: string | null;
  /** 部署使用的模型版本号 */
  ModelVersion?: string | null;
  /** 部署状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 推理引擎（vLLM/SGLang 等） */
  Engine?: string | null;
  /** 期望副本数 */
  Replicas?: number | null;
  /** 可用副本数 */
  AvailableReplicas?: number | null;
  /** 资源配置（JSON 字符串） */
  ResourceConfig?: string | null;
  /** 是否开启自动伸缩 */
  AutoscalingEnabled?: boolean | null;
  /** 模型存储配置（Catalog JSON，记录模型 COS 挂载信息） */
  ModelStorageConfig?: string | null;
  /** 创建时间（毫秒时间戳） */
  CreateTime?: number | null;
  /** 更新时间（毫秒时间戳） */
  UpdateTime?: number | null;
  /** 资源分区 ID */
  ResourcePartitionId?: string | null;
  /** 资源队列名称 */
  Queue?: string | null;
  /** ray head 是否开启高可用 */
  HeadHighAvailabilityEnabled?: boolean;
  /** 镜像名称 */
  Image?: string;
  /** 资源分区名称 */
  ResourcePartitionName?: string;
  /** 高级参数 */
  AdvancedOptions?: string;
  /** 部署当前挂载的 LoRA 模型版本列表。 */
  LoraBindings?: LoraItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateEngineResourceGroupNetworkConfigInfoRequest {
  /** 引擎资源组ID */
  EngineResourceGroupId: string;
  /** 是否立即重启资源组生效，0--立即生效，1--只保持不重启生效 */
  IsEffectiveNow: number;
  /** 资源组绑定的网络配置名称集合 */
  NetworkConfigNames?: string[];
}

declare interface UpdateEngineResourceGroupNetworkConfigInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateInferenceModelRequest {
  /** 推理模型UID */
  ModelUid: string;
  /** 模型名称（可选，不传则不修改） */
  Name?: string;
  /** 模型描述（可选） */
  Description?: string;
  /** 模型参数量（可选，如 7B、1.5B） */
  ParameterSize?: string;
  /** 模型标签列表（可选） */
  Tags?: string[];
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[];
}

declare interface UpdateInferenceModelResponse {
  /** 推理模型ID */
  ModelId?: string;
  /** 推理模型UID */
  ModelUid?: string;
  /** 模型名称 */
  Name?: string;
  /** 模型提供方 */
  Provider?: string;
  /** 模型描述 */
  Description?: string;
  /** 模型类型 */
  ModelType?: string;
  /** 模型参数量 */
  ParameterSize?: string;
  /** 标签 */
  Tags?: string[];
  /** 最新版本号 */
  LatestVersion?: string;
  /** 版本总数 */
  VersionCount?: number;
  /** 关联的推理服务数量 */
  ServiceCount?: number;
  /** 是否有存储 */
  HasStorage?: boolean;
  /** 是否使用用户自带存储桶 */
  HasCustomStorage?: boolean;
  /** 存储后端类型 */
  StorageType?: string;
  /** 是否内置模型 */
  BuiltIn?: boolean;
  /** 任务类型列表 */
  Tasks?: string[];
  /** APPID */
  AppId?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** SUB UIN */
  SubAccountUin?: string;
  /** 系统标签列表（TagKey-TagValue） */
  ResourceTags?: Tag[] | null;
  /** 模型类别：Base=普通（基座）模型；LoRA=LoRA Adapter 系列（各版本为 Adapter） */
  ModelCategory?: string;
  /** LoRA 基座模型 UID（仅 ModelCategory=LoRA 时有值） */
  BaseModelUid?: string;
  /** 最新版本的全局唯一标识（VersionUid）。CreateInferenceModel 返回时即初始版本的 VersionUid */
  LatestVersionUid?: string;
  /** LoRA 基座模型版本 UID（仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersionUid?: string;
  /** LoRA 基座模型名称（仅 ModelCategory=LoRA 且基座存在时有值；列表展示「基座模型及版本」用） */
  BaseModelName?: string;
  /** LoRA 基座模型版本号（如 v2；仅 ModelCategory=LoRA 且创建时指定了基座版本时有值） */
  BaseModelVersion?: string;
  /** 模型来源标识（可选；有 RegisterMeta 时必填，须在平台值域登记表内） */
  ModelSource?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateJobSpecPriorityRequest {
  /** 配置ID */
  SpecId: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority: number;
}

declare interface UpdateJobSpecPriorityResponse {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 默认计算组 ID */
  GroupId?: string | null;
  /** 默认集群 ID（与 GroupId 互斥） */
  ClusterId?: string | null;
  /** 集群分派策略（本期仅支持 RANDOM；NULL 时退化为依赖 ClusterGroup 配置兜底） */
  DispatchStrategy?: string;
  /** 作业提交目标：GROUP（按计算组分派）/ CLUSTER（指定集群）/ SERVERLESS（按 Serverless 拉起） */
  SubmissionTarget?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置下未进入终态的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数，JSON 字符串（内容为 Key-Value 对象） */
  AdvancedOptions?: string;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 计算组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺时按 Local 处理 */
  JobPackageSource?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateJobSpecRequest {
  /** 配置ID */
  SpecId: string;
  /** 入口命令 */
  Entrypoint: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 资源配置模板ID */
  ResourceConfigId?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 高级参数json */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterId 互斥；与老字段 ClusterGroup 等价，新调用方优先使用 GroupId） */
  GroupId?: string;
  /** 默认集群 ID（与 GroupId 互斥，同时非空将返回 InvalidParameter.ClusterAndGroupConflict） */
  ClusterId?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配 */
  DispatchStrategy?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
}

declare interface UpdateJobSpecResponse {
  /** 配置ID */
  Id?: string;
  /** 配置名称 */
  Name?: string;
  /** 配置描述 */
  Description?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取类型（Builtin: 内置, Custom: 自定义） */
  ImagePullType?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 资源配置模板是否变更 */
  ResourceConfigChanged?: boolean;
  /** 默认资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 默认队列名称 */
  Queue?: string;
  /** 所属队列别名 */
  QueueAlias?: string;
  /** 作业包URL */
  JobPackage?: string;
  /** 作业包名称 */
  JobPackageName?: string;
  /** 作业包来源类型（Local: 本地上传, Cos: 用户自有 COS 桶地址）；缺省时按 Local 处理 */
  JobPackageSource?: string;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 该配置产生的作业实例数量 */
  JobInstanceCount?: number;
  /** 是否有运行中的作业实例 */
  HasRunningJobs?: boolean;
  /** 高级参数json */
  AdvancedOptions?: string;
  /** 默认计算组名称（与 ClusterGroup 等价，新调用方使用 GroupId） */
  GroupId?: string | null;
  /** 默认集群 ID（与 GroupId 互斥） */
  ClusterId?: string | null;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number | null;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 集群分派策略枚举值：RANDOM： 随机分配 */
  DispatchStrategy?: string;
  /** 作业提交目标枚举值：GROUP： 按计算组分派 */
  SubmissionTarget?: string;
  /** 计算组名称 */
  GroupName?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 用户网络配置 JSON 字符串（跨租户 ENI 注入） */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateLabRequest {
  /** 数据实验室ID */
  Id: string;
  /** 数据实验室名称 */
  Name: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** 数据实验室描述 */
  Description?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 存储卷和挂载卷配置 */
  Catalog?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源分区ID */
  ResourcePartitionId?: string;
  /** 队列名称 */
  Queue?: string;
  /** 服务类型列表(VSCODE, JUPYTER, WEBSHELL)，不填则使用默认配置 */
  ServiceTypes?: string[];
  /** 案例ID，当 startMode=EXAMPLE 时必填 */
  ExampleId?: string;
  /** 案例代码包地址，当 startMode=EXAMPLE 时填写 */
  CodeArchiveUrl?: string;
  /** Lab sidecar 镜像拉取策略（Always, IfNotPresent, Never） */
  LabImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

declare interface UpdateLabResponse {
  /** 案例模板ID（startMode=EXAMPLE 时使用） */
  ExampleId?: string;
  /** 代码包/工程归档地址 */
  CodeArchiveUrl?: string;
  /** 数据实验室服务入口（服务类型 -> 访问地址） */
  Services?: TypeKVPair[];
  /** Lab 镜像地址（必填，用于开发工具如 Jupyter/VSCode/WebShell）。前端在"内置 / 自定义"两态中选择此值；当 Image 字段未显式传入时，后端会基于该字段按 R1（镜像表命中）/R2（同值 fallback）派生 Ray 集群镜像。 */
  LabImage?: string;
  /** Lab sidecar 镜像拉取策略（Always, IfNotPresent, Never） */
  LabImagePullPolicy?: string;
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 集群状态 */
  Status?: string;
  /** 状态详情/错误信息 */
  StatusMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 所属集群组名称 */
  GroupName?: string;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** Ray 集群镜像地址（可选，OpenAPI/SDK 高级控制入口）。前端不再传递此字段；为空时后端按 R1（镜像表查询命中）→ R2（同值 fallback）顺序自动派生。非空时直接作为 Ray 集群镜像，跳过派生（EXPLICIT），且后端不校验其与 LabImage 的兼容性。 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** Dashboard URL / 历史记录链接 */
  HistoryUrl?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 高级参数（扁平 Key-Value 的 JSON 字符串），Key 以 spec. 开头，按 RayCluster CRD 下钻；详见 ADVANCED_CLUSTER_OPTIONS_DESIGN.md */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 启动时间（最近一次启动） */
  StartTime?: number;
  /** 停止时间（最近一次停止/休眠） */
  StopTime?: number;
  /** 删除时间 */
  DeleteTime?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 持久化工作目录配置（可选）。启用后将 COS/CFS 指定路径挂载到容器内 /workspace 工作目录，与现有 Catalog 的卷配置互斥（不允许同时在 Catalog 中显式声明 MountPath=/workspace）。 */
  PersistentWorkDir?: PersistentWorkDir;
  /** 是否开启token认证 */
  EnableToken?: boolean;
  /** Token 认证密钥（开启 token 认证时由系统生成） */
  Token?: string;
  /** 弹性伸缩配置（JSON） */
  AutoscalerOptions?: string;
  /** Lab sidecar 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  LabImagePullType?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateNetworkConnectionRequest {
  /** 网络配置描述 */
  NetworkConnectionDesc?: string;
  /** 网络配置名称 */
  NetworkConnectionName?: string;
}

declare interface UpdateNetworkConnectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRayClusterRequest {
  /** 集群ID */
  Id: string;
  /** 集群名称（可选，不填写则默认使用集群ID） */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属计算组 ID */
  GroupId?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 镜像地址 */
  Image?: string;
  /** 镜像拉取策略（Always, IfNotPresent, Never） */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 资源配置 */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 存储卷和挂载卷配置 */
  Catalog?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
}

declare interface UpdateRayClusterResponse {
  /** 集群ID */
  Id?: string;
  /** 资源类型：CLUSTER-普通集群；WORKSPACE-数据实验室（开发入口） */
  Type?: string;
  /** 集群名称 */
  Name?: string;
  /** 集群描述 */
  Description?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 集群状态 */
  Status?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 计算组 ID */
  GroupId?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 资源配置ID */
  ResourceConfigId?: string;
  /** 镜像地址 */
  Image?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 镜像拉取类型（BuiltIn: 内置, Custom: 自定义-TCR, CustomCcr: 自定义-CCR） */
  ImagePullType?: string;
  /** 高级参数（规范化后的扁平 KV JSON） */
  AdvancedOptions?: string;
  /** 优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue） */
  Tags?: Tag[];
  /** 用户网络配置(JSON，跨租户 ENI 等) */
  NetworkConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRayJobPriorityRequest {
  /** 任务ID */
  Id: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority: number;
}

declare interface UpdateRayJobPriorityResponse {
  /** 任务ID */
  Id?: string;
  /** 所属集群ID */
  ClusterId?: string;
  /** 所属资源分区ID */
  ResourcePartitionId?: string;
  /** 默认资源分区名称 */
  ResourcePartitionName?: string;
  /** 所属队列名称 */
  Queue?: string;
  /** Ray Submission ID */
  SubmissionId?: string;
  /** 任务状态 */
  Status?: string;
  /** 入口命令 */
  Entrypoint?: string;
  /** 任务名称 */
  JobName?: string;
  /** 应用ID */
  AppId?: number;
  /** 用户主账号UIN */
  Uin?: string;
  /** 创建账号 */
  SubAccountUin?: string;
  /** 子用户名称（由聚合层通过 CAM 接口回填） */
  SubAccountName?: string;
  /** 历史记录链接 */
  HistoryUrl?: string;
  /** 运行时间(ms) */
  RunningTime?: number;
  /** 完成时间 */
  FinishTime?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 失败原因/错误信息 */
  ErrorMessage?: string;
  /** 运行时环境配置(JSON) */
  RuntimeEnv?: string;
  /** 镜像地址 */
  Image?: string;
  /** 资源配置(JSON) */
  ResourceConfig?: string;
  /** 存储卷和挂载卷配置(JSON) */
  Catalog?: string;
  /** 镜像拉取策略 */
  ImagePullPolicy?: string;
  /** 弹性伸缩配置(JSON) */
  AutoscalerOptions?: string;
  /** 来源配置ID */
  SpecId?: string;
  /** 来源配置名称 */
  SpecName?: string;
  /** 高级参数，JSON 字符串 */
  AdvancedOptions?: string;
  /** 作业优先级（1-9，数字越大优先级越高） */
  Priority?: number;
  /** 标签列表（TagKey-TagValue），用于将资源与腾讯云标签系统中的标签绑定 */
  Tags?: Tag[];
  /** 业务来源标识（调用上下文，长度上限 64，禁止控制字符） */
  JobSource?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateResourceConfigRequest {
  /** 资源配置模板Id */
  Id: string;
  /** 模板名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 模板类型(不传默认Ray) */
  Type?: string;
}

declare interface UpdateResourceConfigResponse {
  /** 模板ID */
  Id?: string;
  /** 模板名称 */
  Name?: string;
  /** 描述 */
  Description?: string;
  /** Head节点配置 */
  Head?: HeadSpecDTO;
  /** Worker节点配置 */
  Worker?: WorkerSpecDTO[];
  /** 创建时间 */
  CreateTime?: number;
  /** 更新时间 */
  UpdateTime?: number;
  /** 模板类型 */
  Type?: string;
  /** 应用ID */
  AppId?: number;
  /** 创建者UIN */
  Uin?: string;
  /** 子用户UIN */
  SubAccountUin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRowFilterRequest {
  /** 行过滤策略的id，此值可以通过DescribeUserInfo或者DescribeWorkGroupInfo接口获取 */
  PolicyId: number;
  /** 新的过滤策略。 */
  Policy: Policy;
}

declare interface UpdateRowFilterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateServiceAuthConfigRequest {
  /** 服务ID */
  ServiceId: string;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled: boolean;
}

declare interface UpdateServiceAuthConfigResponse {
  /** 服务ID */
  ServiceId?: string | null;
  /** 服务名称 */
  Name?: string | null;
  /** 关联的模型UID */
  ModelUid?: string | null;
  /** 关联的模型名称 */
  ModelName?: string | null;
  /** 关联的模型版本号 */
  ModelVersion?: string | null;
  /** 模型标识符（OpenAI 兼容 API 中的 model 字段） */
  ModelIdentifier?: string | null;
  /** 关联模型的类型（LLM / VLM / Embedding / Reranker / TTS / ASR / CV / NLP / ML） */
  ModelType?: string | null;
  /** 服务状态（Running/Stopped/Deploying/Failed） */
  Status?: string | null;
  /** 服务端点URL */
  EndpointUrl?: string | null;
  /** OpenAI 兼容统一入口 URL（通过 API-Key 路由，适用于 LLM/Embedding/Reranker） */
  UnifiedEndpointUrl?: string | null;
  /** KServe V2 协议统一入口 URL（通过 API-Key + model name 路由，适用于 XGBoost 等传统 ML 模型） */
  UnifiedV2EndpointUrl?: string | null;
  /** 应用ID */
  AppId?: number | null;
  /** 主账号UIN */
  Uin?: string | null;
  /** 创建时间（Unix 时间戳，毫秒） */
  CreateTime?: number | null;
  /** 更新时间（Unix 时间戳，毫秒） */
  UpdateTime?: number | null;
  /** 部署数量 */
  DeploymentCount?: number | null;
  /** 是否存在至少一个运行中的部署 */
  HasRunningDeployment?: boolean | null;
  /** Ray Dashboard 访问地址（通过 Ingress 代理） */
  RayDashboardUrl?: string | null;
  /** 是否启用 API-Key 鉴权 */
  ApiKeyAuthEnabled?: boolean | null;
  /** 是否强制开启 API-Key 鉴权（生产环境为 true，不允许关闭） */
  ApiKeyAuthForceEnabled?: boolean | null;
  /** 是否跳过 TLS 证书验证（自签证书场景，前端 curl 命令需加 -k 参数） */
  SkipTlsVerify?: boolean | null;
  /** 子账号UIN（实际操作者） */
  SubAccountUin?: string;
  /** 运行中部署的 CPU 资源汇总 */
  CpuResourceSummary?: CpuSummaryItem;
  /** 资源配置（JSON 字符串，取自第一个部署） */
  ResourceConfig?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateStandardEngineResourceGroupBaseInfoRequest {
  /** 引擎资源组名称 */
  EngineResourceGroupName: string;
  /** 自动启动，（任务提交自动拉起资源组）0-自动启动，1-不自动启动 */
  AutoLaunch: number;
  /** 自动挂起资源组。0-自动挂起，1-不自动挂起 */
  AutoPause: number;
  /** 自动挂起时间，单位分钟，取值范围在1-999（在无任务AutoPauseTime后，资源组自动挂起） */
  AutoPauseTime?: number;
  /** 任务并发数 */
  MaxConcurrency?: number;
}

declare interface UpdateStandardEngineResourceGroupBaseInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateStandardEngineResourceGroupConfigInfoRequest {
  /** 引擎资源组名称 */
  EngineResourceGroupName: string;
  /** 需要更新的配置 */
  UpdateConfContext: UpdateConfContext[];
  /** 是否立即重启资源组生效，0--立即生效，1--只保持不重启生效 */
  IsEffectiveNow: number;
}

declare interface UpdateStandardEngineResourceGroupConfigInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateStandardEngineResourceGroupResourceInfoRequest {
  /** 引擎资源组名称 */
  EngineResourceGroupName: string;
  /** driver的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  DriverCuSpec?: string;
  /** executor的cu规格：当前支持：small（默认，1cu）、medium（2cu）、large（4cu）、xlarge（8cu），内存型cu为cpu：men=1:8，m.small（1cu内存型）、m.medium（2cu内存型）、m.large（4cu内存型）、m.xlarge（8cu内存型） */
  ExecutorCuSpec?: string;
  /** executor最小数量， */
  MinExecutorNums?: number;
  /** executor最大数量 */
  MaxExecutorNums?: number;
  /** 是否立即重启资源组生效，0--立即生效，1--只保持不重启生效 */
  IsEffectiveNow?: number;
  /** AI资源组资源上限 */
  Size?: number;
  /** 镜像类型，内置镜像：built-in，自定义镜像：custom */
  ImageType?: string;
  /** 镜像名称 */
  ImageName?: string;
  /** 镜像版本，镜像id */
  ImageVersion?: string;
  /** 框架类型 */
  FrameType?: string;
  /** 自定义镜像域名 */
  PublicDomain?: string;
  /** 自定义镜像实例id */
  RegistryId?: string;
  /** 自定义镜像所属地域 */
  RegionName?: string;
  /** python类型资源组python单机节点资源上限，该值要小于资源组的资源上限.small:1cu medium:2cu large:4cu xlarge:8cu 4xlarge:16cu 8xlarge:32cu 16xlarge:64cu，如果是高内存型资源，在类型前面加上m. */
  PythonCuSpec?: string;
  /** 仅SQL资源组资源配置模式，fast：快速模式，custom：自定义模式 */
  SparkSpecMode?: string;
  /** 仅SQL资源组资源上限，仅用于快速模式 */
  SparkSize?: number;
  /** gpuDriver规格 */
  DriverGPUSpec?: number;
  /** gpuExcutor 规格 */
  ExecutorGPUSpec?: number;
  /** gpu 上限 */
  GPULimitSize?: number;
  /** gpu 规格 */
  GPUSize?: number;
  /** gpupod 规格 */
  PythonGPUSpec?: number;
}

declare interface UpdateStandardEngineResourceGroupResourceInfoResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateUDFPolicyRequest {
  /** UDF名称 */
  Name: string;
  /** 数据库名 */
  DatabaseName: string;
  /** 数据目录名 */
  CatalogName: string;
  /** UDF权限信息 */
  UDFPolicyInfos: UDFPolicyInfo[];
}

declare interface UpdateUDFPolicyResponse {
  /** UDF权限信息 */
  UDFPolicyInfos?: UDFPolicyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateUserDataEngineConfigRequest {
  /** 引擎ID */
  DataEngineId: string;
  /** 用户自定义引擎配置项集合。该参数需要传用户需要添加的全部配置项，例如，已有配置项k1:v1，添加k2:v2，需要传[k1:v1,k2:v2]。 */
  DataEngineConfigPairs?: DataEngineConfigPair[];
  /** 作业引擎资源配置模板 */
  SessionResourceTemplate?: SessionResourceTemplate;
}

declare interface UpdateUserDataEngineConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpgradeDataEngineImageRequest {
  /** 引擎ID */
  DataEngineId: string;
}

declare interface UpgradeDataEngineImageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Dlc 数据湖计算 DLC} */
declare interface Dlc {
  (): Versions;
  /** DMS元数据新增分区 {@link AddDMSPartitionsRequest} {@link AddDMSPartitionsResponse} */
  AddDMSPartitions(data?: AddDMSPartitionsRequest, config?: AxiosRequestConfig): AxiosPromise<AddDMSPartitionsResponse>;
  /** 为已有推理服务新增部署 {@link AddDeploymentRequest} {@link AddDeploymentResponse} */
  AddDeployment(data: AddDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<AddDeploymentResponse>;
  /** 添加数据优化资源 {@link AddOptimizerEnginesRequest} {@link AddOptimizerEnginesResponse} */
  AddOptimizerEngines(data: AddOptimizerEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<AddOptimizerEnginesResponse>;
  /** 添加用户到工作组 {@link AddUsersToWorkGroupRequest} {@link AddUsersToWorkGroupResponse} */
  AddUsersToWorkGroup(data: AddUsersToWorkGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AddUsersToWorkGroupResponse>;
  /** DMS元数据更新库 {@link AlterDMSDatabaseRequest} {@link AlterDMSDatabaseResponse} */
  AlterDMSDatabase(data?: AlterDMSDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<AlterDMSDatabaseResponse>;
  /** DMS元数据更新分区 {@link AlterDMSPartitionRequest} {@link AlterDMSPartitionResponse} */
  AlterDMSPartition(data: AlterDMSPartitionRequest, config?: AxiosRequestConfig): AxiosPromise<AlterDMSPartitionResponse>;
  /** DMS元数据更新表 {@link AlterDMSTableRequest} {@link AlterDMSTableResponse} */
  AlterDMSTable(data: AlterDMSTableRequest, config?: AxiosRequestConfig): AxiosPromise<AlterDMSTableResponse>;
  /** 修改表备注 {@link AlterTableCommentRequest} {@link AlterTableCommentResponse} */
  AlterTableComment(data: AlterTableCommentRequest, config?: AxiosRequestConfig): AxiosPromise<AlterTableCommentResponse>;
  /** 分配原生表表属性 {@link AssignMangedTablePropertiesRequest} {@link AssignMangedTablePropertiesResponse} */
  AssignMangedTableProperties(data: AssignMangedTablePropertiesRequest, config?: AxiosRequestConfig): AxiosPromise<AssignMangedTablePropertiesResponse>;
  /** 绑定数据源与队列 {@link AssociateDatasourceHouseRequest} {@link AssociateDatasourceHouseResponse} */
  AssociateDatasourceHouse(data: AssociateDatasourceHouseRequest, config?: AxiosRequestConfig): AxiosPromise<AssociateDatasourceHouseResponse>;
  /** 绑定数据脱敏策略 {@link AttachDataMaskPolicyRequest} {@link AttachDataMaskPolicyResponse} */
  AttachDataMaskPolicy(data?: AttachDataMaskPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<AttachDataMaskPolicyResponse>;
  /** 绑定鉴权策略到用户 {@link AttachUserPolicyRequest} {@link AttachUserPolicyResponse} */
  AttachUserPolicy(data: AttachUserPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<AttachUserPolicyResponse>;
  /** 绑定鉴权策略到工作组 {@link AttachWorkGroupPolicyRequest} {@link AttachWorkGroupPolicyResponse} */
  AttachWorkGroupPolicy(data: AttachWorkGroupPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<AttachWorkGroupPolicyResponse>;
  /** 绑定 API Key 到推理服务 {@link BindApiKeyRequest} {@link BindApiKeyResponse} */
  BindApiKey(data: BindApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<BindApiKeyResponse>;
  /** 绑定工作组到用户 {@link BindWorkGroupsToUserRequest} {@link BindWorkGroupsToUserResponse} */
  BindWorkGroupsToUser(data: BindWorkGroupsToUserRequest, config?: AxiosRequestConfig): AxiosPromise<BindWorkGroupsToUserResponse>;
  /** 取消session中执行的任务 {@link CancelNotebookSessionStatementRequest} {@link CancelNotebookSessionStatementResponse} */
  CancelNotebookSessionStatement(data: CancelNotebookSessionStatementRequest, config?: AxiosRequestConfig): AxiosPromise<CancelNotebookSessionStatementResponse>;
  /** 批量取消Session 中执行的任务 {@link CancelNotebookSessionStatementBatchRequest} {@link CancelNotebookSessionStatementBatchResponse} */
  CancelNotebookSessionStatementBatch(data: CancelNotebookSessionStatementBatchRequest, config?: AxiosRequestConfig): AxiosPromise<CancelNotebookSessionStatementBatchResponse>;
  /** 取消Ray任务 {@link CancelRayJobRequest} {@link CancelRayJobResponse} */
  CancelRayJob(data: CancelRayJobRequest, config?: AxiosRequestConfig): AxiosPromise<CancelRayJobResponse>;
  /** 取消Spark SQL批任务 {@link CancelSparkSessionBatchSQLRequest} {@link CancelSparkSessionBatchSQLResponse} */
  CancelSparkSessionBatchSQL(data: CancelSparkSessionBatchSQLRequest, config?: AxiosRequestConfig): AxiosPromise<CancelSparkSessionBatchSQLResponse>;
  /** 取消任务 {@link CancelTaskRequest} {@link CancelTaskResponse} */
  CancelTask(data: CancelTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CancelTaskResponse>;
  /** 批量取消任务 {@link CancelTasksRequest} {@link CancelTasksResponse} */
  CancelTasks(data: CancelTasksRequest, config?: AxiosRequestConfig): AxiosPromise<CancelTasksResponse>;
  /** 暂停（取消）实例 {@link CancelTrainingJobInstanceRequest} {@link CancelTrainingJobInstanceResponse} */
  CancelTrainingJobInstance(data?: CancelTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CancelTrainingJobInstanceResponse>;
  /** 检查 API Key 名称是否重复 {@link CheckApiKeyNameRequest} {@link CheckApiKeyNameResponse} */
  CheckApiKeyName(data: CheckApiKeyNameRequest, config?: AxiosRequestConfig): AxiosPromise<CheckApiKeyNameResponse>;
  /** 检查引擎用户自定义参数的有效性 {@link CheckDataEngineConfigPairsValidityRequest} {@link CheckDataEngineConfigPairsValidityResponse} */
  CheckDataEngineConfigPairsValidity(data?: CheckDataEngineConfigPairsValidityRequest, config?: AxiosRequestConfig): AxiosPromise<CheckDataEngineConfigPairsValidityResponse>;
  /** 查看集群是否能回滚 {@link CheckDataEngineImageCanBeRollbackRequest} {@link CheckDataEngineImageCanBeRollbackResponse} */
  CheckDataEngineImageCanBeRollback(data: CheckDataEngineImageCanBeRollbackRequest, config?: AxiosRequestConfig): AxiosPromise<CheckDataEngineImageCanBeRollbackResponse>;
  /** 查看集群镜像是否能够升级 {@link CheckDataEngineImageCanBeUpgradeRequest} {@link CheckDataEngineImageCanBeUpgradeResponse} */
  CheckDataEngineImageCanBeUpgrade(data: CheckDataEngineImageCanBeUpgradeRequest, config?: AxiosRequestConfig): AxiosPromise<CheckDataEngineImageCanBeUpgradeResponse>;
  /** 检查作业配置名是否可用 {@link CheckJobSpecNameRequest} {@link CheckJobSpecNameResponse} */
  CheckJobSpecName(data?: CheckJobSpecNameRequest, config?: AxiosRequestConfig): AxiosPromise<CheckJobSpecNameResponse>;
  /** 元数据锁检查 {@link CheckLockMetaDataRequest} {@link CheckLockMetaDataResponse} */
  CheckLockMetaData(data: CheckLockMetaDataRequest, config?: AxiosRequestConfig): AxiosPromise<CheckLockMetaDataResponse>;
  /** 检查模型标识符是否重复 {@link CheckModelIdentifierRequest} {@link CheckModelIdentifierResponse} */
  CheckModelIdentifier(data: CheckModelIdentifierRequest, config?: AxiosRequestConfig): AxiosPromise<CheckModelIdentifierResponse>;
  /** 变配校验 {@link CheckModifyPartitionRequest} {@link CheckModifyPartitionResponse} */
  CheckModifyPartition(data: CheckModifyPartitionRequest, config?: AxiosRequestConfig): AxiosPromise<CheckModifyPartitionResponse>;
  /** 资源队列名称合法性检测 {@link CheckQueueNameRequest} {@link CheckQueueNameResponse} */
  CheckQueueName(data: CheckQueueNameRequest, config?: AxiosRequestConfig): AxiosPromise<CheckQueueNameResponse>;
  /** 校验资源名称 {@link CheckResourceNameRequest} {@link CheckResourceNameResponse} */
  CheckResourceName(data: CheckResourceNameRequest, config?: AxiosRequestConfig): AxiosPromise<CheckResourceNameResponse>;
  /** 检查推理服务名称是否重复 {@link CheckServiceNameRequest} {@link CheckServiceNameResponse} */
  CheckServiceName(data: CheckServiceNameRequest, config?: AxiosRequestConfig): AxiosPromise<CheckServiceNameResponse>;
  /** 复制作业配置 {@link CopyJobSpecRequest} {@link CopyJobSpecResponse} */
  CopyJobSpec(data: CopyJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<CopyJobSpecResponse>;
  /** 创建 API Key {@link CreateApiKeyRequest} {@link CreateApiKeyResponse} */
  CreateApiKey(data: CreateApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApiKeyResponse>;
  /** 创建性能评测任务 {@link CreateBenchmarkTaskRequest} {@link CreateBenchmarkTaskResponse} */
  CreateBenchmarkTask(data: CreateBenchmarkTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBenchmarkTaskResponse>;
  /** 创建元数据加速桶和产品绑定关系 {@link CreateCHDFSBindingProductRequest} {@link CreateCHDFSBindingProductResponse} */
  CreateCHDFSBindingProduct(data: CreateCHDFSBindingProductRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCHDFSBindingProductResponse>;
  /** 创建集群组 {@link CreateClusterGroupRequest} {@link CreateClusterGroupResponse} */
  CreateClusterGroup(data: CreateClusterGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateClusterGroupResponse>;
  /** DMS元数据创建库 {@link CreateDMSDatabaseRequest} {@link CreateDMSDatabaseResponse} */
  CreateDMSDatabase(data?: CreateDMSDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDMSDatabaseResponse>;
  /** DMS元数据创建表 {@link CreateDMSTableRequest} {@link CreateDMSTableResponse} */
  CreateDMSTable(data?: CreateDMSTableRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDMSTableResponse>;
  /** 创建数据引擎. {@link CreateDataEngineRequest} {@link CreateDataEngineResponse} */
  CreateDataEngine(data: CreateDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataEngineResponse>;
  /** 创建数据脱敏策略 {@link CreateDataMaskStrategyRequest} {@link CreateDataMaskStrategyResponse} */
  CreateDataMaskStrategy(data?: CreateDataMaskStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataMaskStrategyResponse>;
  /** 生成建库SQL语句 {@link CreateDatabaseRequest} {@link CreateDatabaseResponse} */
  CreateDatabase(data: CreateDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatabaseResponse>;
  /** 创建数据源 {@link CreateDatasourceConnectionRequest} {@link CreateDatasourceConnectionResponse} */
  CreateDatasourceConnection(data: CreateDatasourceConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatasourceConnectionResponse>;
  /** 创建导出任务 {@link CreateExportTaskRequest} {@link CreateExportTaskResponse} */
  CreateExportTask(data: CreateExportTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateExportTaskResponse>;
  /** 创建导入任务 {@link CreateImportTaskRequest} {@link CreateImportTaskResponse} */
  CreateImportTask(data: CreateImportTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateImportTaskResponse>;
  /** 创建推理模型 {@link CreateInferenceModelRequest} {@link CreateInferenceModelResponse} */
  CreateInferenceModel(data: CreateInferenceModelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInferenceModelResponse>;
  /** 创建推理服务 {@link CreateInferenceServiceRequest} {@link CreateInferenceServiceResponse} */
  CreateInferenceService(data: CreateInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInferenceServiceResponse>;
  /** 创建托管存储内表 {@link CreateInternalTableRequest} {@link CreateInternalTableResponse} */
  CreateInternalTable(data: CreateInternalTableRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInternalTableResponse>;
  /** AI DLC 创建作业 {@link CreateJobRequest} {@link CreateJobResponse} */
  CreateJob(data?: CreateJobRequest, config?: AxiosRequestConfig): AxiosPromise<CreateJobResponse>;
  /** AI DLC 创建作业定义 {@link CreateJobDefinitionRequest} {@link CreateJobDefinitionResponse} */
  CreateJobDefinition(data?: CreateJobDefinitionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateJobDefinitionResponse>;
  /** AI DLC 按作业定义创建作业 {@link CreateJobFromDefinitionRequest} {@link CreateJobFromDefinitionResponse} */
  CreateJobFromDefinition(data: CreateJobFromDefinitionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateJobFromDefinitionResponse>;
  /** 创建作业配置 {@link CreateJobSpecRequest} {@link CreateJobSpecResponse} */
  CreateJobSpec(data: CreateJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<CreateJobSpecResponse>;
  /** 创建实验室 {@link CreateLabRequest} {@link CreateLabResponse} */
  CreateLab(data: CreateLabRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLabResponse>;
  /** 创建元数据库 {@link CreateMetaDatabaseRequest} {@link CreateMetaDatabaseResponse} */
  CreateMetaDatabase(data?: CreateMetaDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMetaDatabaseResponse>;
  /** 创建 MLflow Server 请求 {@link CreateMlflowServerRequest} {@link CreateMlflowServerResponse} */
  CreateMlflowServer(data?: CreateMlflowServerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMlflowServerResponse>;
  /** 创建模型新版本 {@link CreateModelVersionRequest} {@link CreateModelVersionResponse} */
  CreateModelVersion(data: CreateModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelVersionResponse>;
  /** 创建交互式session（notebook） {@link CreateNotebookSessionRequest} {@link CreateNotebookSessionResponse} */
  CreateNotebookSession(data: CreateNotebookSessionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNotebookSessionResponse>;
  /** 在session中执行代码片段 {@link CreateNotebookSessionStatementRequest} {@link CreateNotebookSessionStatementResponse} */
  CreateNotebookSessionStatement(data: CreateNotebookSessionStatementRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNotebookSessionStatementResponse>;
  /** 创建交互式session并执行SQL任务 {@link CreateNotebookSessionStatementSupportBatchSQLRequest} {@link CreateNotebookSessionStatementSupportBatchSQLResponse} */
  CreateNotebookSessionStatementSupportBatchSQL(data: CreateNotebookSessionStatementSupportBatchSQLRequest, config?: AxiosRequestConfig): AxiosPromise<CreateNotebookSessionStatementSupportBatchSQLResponse>;
  /** 新增资源包 {@link CreatePartitionRequest} {@link CreatePartitionResponse} */
  CreatePartition(data: CreatePartitionRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePartitionResponse>;
  /** 新增资源队列 {@link CreatePartitionQueueRequest} {@link CreatePartitionQueueResponse} */
  CreatePartitionQueue(data: CreatePartitionQueueRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePartitionQueueResponse>;
  /** 创建集群 {@link CreateRayClusterRequest} {@link CreateRayClusterResponse} */
  CreateRayCluster(data?: CreateRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRayClusterResponse>;
  /** 创建资源配置模板 {@link CreateResourceConfigRequest} {@link CreateResourceConfigResponse} */
  CreateResourceConfig(data: CreateResourceConfigRequest, config?: AxiosRequestConfig): AxiosPromise<CreateResourceConfigResponse>;
  /** 创建查询结果下载任务 {@link CreateResultDownloadRequest} {@link CreateResultDownloadResponse} */
  CreateResultDownload(data: CreateResultDownloadRequest, config?: AxiosRequestConfig): AxiosPromise<CreateResultDownloadResponse>;
  /** 创建sql脚本 {@link CreateScriptRequest} {@link CreateScriptResponse} */
  CreateScript(data: CreateScriptRequest, config?: AxiosRequestConfig): AxiosPromise<CreateScriptResponse>;
  /** 创建spark作业 {@link CreateSparkAppRequest} {@link CreateSparkAppResponse} */
  CreateSparkApp(data: CreateSparkAppRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSparkAppResponse>;
  /** 创建tdlc spark作业 {@link CreateSparkAppForTDLCRequest} {@link CreateSparkAppForTDLCResponse} */
  CreateSparkAppForTDLC(data: CreateSparkAppForTDLCRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSparkAppForTDLCResponse>;
  /** 启动Spark作业 {@link CreateSparkAppTaskRequest} {@link CreateSparkAppTaskResponse} */
  CreateSparkAppTask(data: CreateSparkAppTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSparkAppTaskResponse>;
  /** 创建并执行Spark SQL批任务 {@link CreateSparkSessionBatchSQLRequest} {@link CreateSparkSessionBatchSQLResponse} */
  CreateSparkSessionBatchSQL(data: CreateSparkSessionBatchSQLRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSparkSessionBatchSQLResponse>;
  /** 提交Spark批流任务 {@link CreateSparkSubmitTaskRequest} {@link CreateSparkSubmitTaskResponse} */
  CreateSparkSubmitTask(data: CreateSparkSubmitTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSparkSubmitTaskResponse>;
  /** 创建标准引擎资源组 {@link CreateStandardEngineResourceGroupRequest} {@link CreateStandardEngineResourceGroupResponse} */
  CreateStandardEngineResourceGroup(data: CreateStandardEngineResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStandardEngineResourceGroupResponse>;
  /** 修改结果存储位置 {@link CreateStoreLocationRequest} {@link CreateStoreLocationResponse} */
  CreateStoreLocation(data: CreateStoreLocationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStoreLocationResponse>;
  /** 生成建表SQL {@link CreateTableRequest} {@link CreateTableResponse} */
  CreateTable(data: CreateTableRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTableResponse>;
  /** 创建并执行SQL任务 {@link CreateTaskRequest} {@link CreateTaskResponse} */
  CreateTask(data: CreateTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTaskResponse>;
  /** 批量创建并执行SQL任务 {@link CreateTasksRequest} {@link CreateTasksResponse} */
  CreateTasks(data: CreateTasksRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTasksResponse>;
  /** @deprecated 按顺序创建任务 {@link CreateTasksInOrderRequest} {@link CreateTasksInOrderResponse} */
  CreateTasksInOrder(data: CreateTasksInOrderRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTasksInOrderResponse>;
  /** 创建TC-Iceberg表 {@link CreateTcIcebergTableRequest} {@link CreateTcIcebergTableResponse} */
  CreateTcIcebergTable(data: CreateTcIcebergTableRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTcIcebergTableResponse>;
  /** 基于配置创建实例并提交 RayJob {@link CreateTrainingJobInstanceRequest} {@link CreateTrainingJobInstanceResponse} */
  CreateTrainingJobInstance(data: CreateTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTrainingJobInstanceResponse>;
  /** 创建用户 {@link CreateUserRequest} {@link CreateUserResponse} */
  CreateUser(data: CreateUserRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserResponse>;
  /** 创建用户角色 {@link CreateUserRoleRequest} {@link CreateUserRoleResponse} */
  CreateUserRole(data: CreateUserRoleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserRoleResponse>;
  /** 创建用户vpc连接 {@link CreateUserVpcConnectionRequest} {@link CreateUserVpcConnectionResponse} */
  CreateUserVpcConnection(data: CreateUserVpcConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserVpcConnectionResponse>;
  /** 创建工作组 {@link CreateWorkGroupRequest} {@link CreateWorkGroupResponse} */
  CreateWorkGroup(data: CreateWorkGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkGroupResponse>;
  /** 删除 API Key {@link DeleteApiKeyRequest} {@link DeleteApiKeyResponse} */
  DeleteApiKey(data?: DeleteApiKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteApiKeyResponse>;
  /** 删除性能评测任务 {@link DeleteBenchmarkTaskRequest} {@link DeleteBenchmarkTaskResponse} */
  DeleteBenchmarkTask(data: DeleteBenchmarkTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBenchmarkTaskResponse>;
  /** 删除元数据加速桶和产品绑定关系 {@link DeleteCHDFSBindingProductRequest} {@link DeleteCHDFSBindingProductResponse} */
  DeleteCHDFSBindingProduct(data: DeleteCHDFSBindingProductRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCHDFSBindingProductResponse>;
  /** 删除集群组 {@link DeleteClusterGroupRequest} {@link DeleteClusterGroupResponse} */
  DeleteClusterGroup(data: DeleteClusterGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteClusterGroupResponse>;
  /** 删除数据引擎 {@link DeleteDataEngineRequest} {@link DeleteDataEngineResponse} */
  DeleteDataEngine(data: DeleteDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataEngineResponse>;
  /** 删除数据脱敏策略 {@link DeleteDataMaskStrategyRequest} {@link DeleteDataMaskStrategyResponse} */
  DeleteDataMaskStrategy(data?: DeleteDataMaskStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataMaskStrategyResponse>;
  /** 删除指定部署 {@link DeleteDeploymentRequest} {@link DeleteDeploymentResponse} */
  DeleteDeployment(data: DeleteDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDeploymentResponse>;
  /** 删除推理服务 {@link DeleteInferenceServiceRequest} {@link DeleteInferenceServiceResponse} */
  DeleteInferenceService(data: DeleteInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteInferenceServiceResponse>;
  /** 删除作业配置 {@link DeleteJobSpecRequest} {@link DeleteJobSpecResponse} */
  DeleteJobSpec(data: DeleteJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteJobSpecResponse>;
  /** 删除实验室 {@link DeleteLabRequest} {@link DeleteLabResponse} */
  DeleteLab(data: DeleteLabRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLabResponse>;
  /** 删除元数据库 {@link DeleteMetaDatabaseRequest} {@link DeleteMetaDatabaseResponse} */
  DeleteMetaDatabase(data: DeleteMetaDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMetaDatabaseResponse>;
  /** 删除 Mlflow Server {@link DeleteMlflowServerRequest} {@link DeleteMlflowServerResponse} */
  DeleteMlflowServer(data?: DeleteMlflowServerRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMlflowServerResponse>;
  /** 删除模型及其所有版本 {@link DeleteModelRequest} {@link DeleteModelResponse} */
  DeleteModel(data: DeleteModelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelResponse>;
  /** 删除模型版本 {@link DeleteModelVersionRequest} {@link DeleteModelVersionResponse} */
  DeleteModelVersion(data: DeleteModelVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteModelVersionResponse>;
  /** 销毁EG SparkSession {@link DeleteNativeSparkSessionRequest} {@link DeleteNativeSparkSessionResponse} */
  DeleteNativeSparkSession(data?: DeleteNativeSparkSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNativeSparkSessionResponse>;
  /** 删除交互式session（notebook） {@link DeleteNotebookSessionRequest} {@link DeleteNotebookSessionResponse} */
  DeleteNotebookSession(data: DeleteNotebookSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNotebookSessionResponse>;
  /** 删除资源队列 {@link DeletePartitionQueueRequest} {@link DeletePartitionQueueResponse} */
  DeletePartitionQueue(data: DeletePartitionQueueRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePartitionQueueResponse>;
  /** 删除集群 {@link DeleteRayClusterRequest} {@link DeleteRayClusterResponse} */
  DeleteRayCluster(data: DeleteRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRayClusterResponse>;
  /** 删除Ray任务 {@link DeleteRayJobRequest} {@link DeleteRayJobResponse} */
  DeleteRayJob(data: DeleteRayJobRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRayJobResponse>;
  /** 删除资源配置模板 {@link DeleteResourceConfigRequest} {@link DeleteResourceConfigResponse} */
  DeleteResourceConfig(data: DeleteResourceConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteResourceConfigResponse>;
  /** 删除sql脚本 {@link DeleteScriptRequest} {@link DeleteScriptResponse} */
  DeleteScript(data: DeleteScriptRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteScriptResponse>;
  /** 删除spark作业 {@link DeleteSparkAppRequest} {@link DeleteSparkAppResponse} */
  DeleteSparkApp(data: DeleteSparkAppRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSparkAppResponse>;
  /** 删除标准引擎资源组 {@link DeleteStandardEngineResourceGroupRequest} {@link DeleteStandardEngineResourceGroupResponse} */
  DeleteStandardEngineResourceGroup(data: DeleteStandardEngineResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStandardEngineResourceGroupResponse>;
  /** 删除表 {@link DeleteTableRequest} {@link DeleteTableResponse} */
  DeleteTable(data: DeleteTableRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTableResponse>;
  /** 移除第三方平台访问用户 {@link DeleteThirdPartyAccessUserRequest} {@link DeleteThirdPartyAccessUserResponse} */
  DeleteThirdPartyAccessUser(data?: DeleteThirdPartyAccessUserRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteThirdPartyAccessUserResponse>;
  /** 删除训练作业实例 {@link DeleteTrainingJobInstanceRequest} {@link DeleteTrainingJobInstanceResponse} */
  DeleteTrainingJobInstance(data?: DeleteTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTrainingJobInstanceResponse>;
  /** 软删除训练作业配置 {@link DeleteTrainingJobSpecRequest} {@link DeleteTrainingJobSpecResponse} */
  DeleteTrainingJobSpec(data: DeleteTrainingJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTrainingJobSpecResponse>;
  /** 删除用户 {@link DeleteUserRequest} {@link DeleteUserResponse} */
  DeleteUser(data: DeleteUserRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUserResponse>;
  /** 删除用户vpc连接 {@link DeleteUserVpcConnectionRequest} {@link DeleteUserVpcConnectionResponse} */
  DeleteUserVpcConnection(data: DeleteUserVpcConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUserVpcConnectionResponse>;
  /** 从工作组中删除用户 {@link DeleteUsersFromWorkGroupRequest} {@link DeleteUsersFromWorkGroupResponse} */
  DeleteUsersFromWorkGroup(data: DeleteUsersFromWorkGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUsersFromWorkGroupResponse>;
  /** 删除工作组 {@link DeleteWorkGroupRequest} {@link DeleteWorkGroupResponse} */
  DeleteWorkGroup(data: DeleteWorkGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWorkGroupResponse>;
  /** 查询高级设置 {@link DescribeAdvancedStoreLocationRequest} {@link DescribeAdvancedStoreLocationResponse} */
  DescribeAdvancedStoreLocation(data?: DescribeAdvancedStoreLocationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAdvancedStoreLocationResponse>;
  /** 查询 TKE 集群可绑定的 Prometheus 实例 {@link DescribeBindablePrometheusRequest} {@link DescribeBindablePrometheusResponse} */
  DescribeBindablePrometheus(data: DescribeBindablePrometheusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBindablePrometheusResponse>;
  /** 获取Catalog Table 详情 {@link DescribeCatalogTableInfoRequest} {@link DescribeCatalogTableInfoResponse} */
  DescribeCatalogTableInfo(data: DescribeCatalogTableInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCatalogTableInfoResponse>;
  /** 获取 Schema 下所有 Table {@link DescribeCatalogTableNamesRequest} {@link DescribeCatalogTableNamesResponse} */
  DescribeCatalogTableNames(data: DescribeCatalogTableNamesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCatalogTableNamesResponse>;
  /** 分页查询表名 {@link DescribeCatalogTableNamesPageRequest} {@link DescribeCatalogTableNamesPageResponse} */
  DescribeCatalogTableNamesPage(data: DescribeCatalogTableNamesPageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCatalogTableNamesPageResponse>;
  /** 查询数据目录列表 {@link DescribeCatalogsRequest} {@link DescribeCatalogsResponse} */
  DescribeCatalogs(data?: DescribeCatalogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCatalogsResponse>;
  /** 查询 CLS 日志主题列表 {@link DescribeClsTopicsRequest} {@link DescribeClsTopicsResponse} */
  DescribeClsTopics(data?: DescribeClsTopicsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClsTopicsResponse>;
  /** 查询 TKE 集群事件日志开关 {@link DescribeClusterEventLogSwitchRequest} {@link DescribeClusterEventLogSwitchResponse} */
  DescribeClusterEventLogSwitch(data: DescribeClusterEventLogSwitchRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterEventLogSwitchResponse>;
  /** 查询集群组详情 {@link DescribeClusterGroupRequest} {@link DescribeClusterGroupResponse} */
  DescribeClusterGroup(data: DescribeClusterGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterGroupResponse>;
  /** 查询计算组关联 cluster 列表 {@link DescribeClusterGroupClustersRequest} {@link DescribeClusterGroupClustersResponse} */
  DescribeClusterGroupClusters(data: DescribeClusterGroupClustersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterGroupClustersResponse>;
  /** 查询集群监控信息 {@link DescribeClusterMonitorInfosRequest} {@link DescribeClusterMonitorInfosResponse} */
  DescribeClusterMonitorInfos(data: DescribeClusterMonitorInfosRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterMonitorInfosResponse>;
  /** 查询DLCCatalog访问权限 {@link DescribeDLCCatalogAccessRequest} {@link DescribeDLCCatalogAccessResponse} */
  DescribeDLCCatalogAccess(data?: DescribeDLCCatalogAccessRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDLCCatalogAccessResponse>;
  /** DMS元数据获取库 {@link DescribeDMSDatabaseRequest} {@link DescribeDMSDatabaseResponse} */
  DescribeDMSDatabase(data?: DescribeDMSDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDMSDatabaseResponse>;
  /** DMS元数据获取分区 {@link DescribeDMSPartitionsRequest} {@link DescribeDMSPartitionsResponse} */
  DescribeDMSPartitions(data: DescribeDMSPartitionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDMSPartitionsResponse>;
  /** DMS元数据获取表 {@link DescribeDMSTableRequest} {@link DescribeDMSTableResponse} */
  DescribeDMSTable(data?: DescribeDMSTableRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDMSTableResponse>;
  /** DMS元数据获取表列表 {@link DescribeDMSTablesRequest} {@link DescribeDMSTablesResponse} */
  DescribeDMSTables(data?: DescribeDMSTablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDMSTablesResponse>;
  /** 获取数据引擎详细信息 {@link DescribeDataEngineRequest} {@link DescribeDataEngineResponse} */
  DescribeDataEngine(data: DescribeDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEngineResponse>;
  /** 查询扩缩容日志 {@link DescribeDataEngineEventsRequest} {@link DescribeDataEngineEventsResponse} */
  DescribeDataEngineEvents(data: DescribeDataEngineEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEngineEventsResponse>;
  /** 获取独享集群大版本镜像列表 {@link DescribeDataEngineImageVersionsRequest} {@link DescribeDataEngineImageVersionsResponse} */
  DescribeDataEngineImageVersions(data: DescribeDataEngineImageVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEngineImageVersionsResponse>;
  /** 获取PYSPARK镜像列表 {@link DescribeDataEnginePythonSparkImagesRequest} {@link DescribeDataEnginePythonSparkImagesResponse} */
  DescribeDataEnginePythonSparkImages(data: DescribeDataEnginePythonSparkImagesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEnginePythonSparkImagesResponse>;
  /** 获取指定小版本下的Session配置 {@link DescribeDataEngineSessionParametersRequest} {@link DescribeDataEngineSessionParametersResponse} */
  DescribeDataEngineSessionParameters(data: DescribeDataEngineSessionParametersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEngineSessionParametersResponse>;
  /** 查询DataEngines列表 {@link DescribeDataEnginesRequest} {@link DescribeDataEnginesResponse} */
  DescribeDataEngines(data?: DescribeDataEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEnginesResponse>;
  /** 查看引擎的规格明细 {@link DescribeDataEnginesScaleDetailRequest} {@link DescribeDataEnginesScaleDetailResponse} */
  DescribeDataEnginesScaleDetail(data?: DescribeDataEnginesScaleDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataEnginesScaleDetailResponse>;
  /** 查询数据脱敏策略列表 {@link DescribeDataMaskStrategiesRequest} {@link DescribeDataMaskStrategiesResponse} */
  DescribeDataMaskStrategies(data?: DescribeDataMaskStrategiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataMaskStrategiesResponse>;
  /** 查询数据库详细信息 {@link DescribeDatabaseRequest} {@link DescribeDatabaseResponse} */
  DescribeDatabase(data: DescribeDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseResponse>;
  /** 查询数据库列表 {@link DescribeDatabasesRequest} {@link DescribeDatabasesResponse} */
  DescribeDatabases(data?: DescribeDatabasesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabasesResponse>;
  /** 查询数据源信息 {@link DescribeDatasourceConnectionRequest} {@link DescribeDatasourceConnectionResponse} */
  DescribeDatasourceConnection(data?: DescribeDatasourceConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatasourceConnectionResponse>;
  /** 查询 EMR 集群详细信息 {@link DescribeEmrClusterInfoRequest} {@link DescribeEmrClusterInfoResponse} */
  DescribeEmrClusterInfo(data: DescribeEmrClusterInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEmrClusterInfoResponse>;
  /** 查询引擎网络信息 {@link DescribeEngineNetworksRequest} {@link DescribeEngineNetworksResponse} */
  DescribeEngineNetworks(data?: DescribeEngineNetworksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEngineNetworksResponse>;
  /** 获取引擎节点规格 {@link DescribeEngineNodeSpecRequest} {@link DescribeEngineNodeSpecResponse} */
  DescribeEngineNodeSpec(data?: DescribeEngineNodeSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEngineNodeSpecResponse>;
  /** 查询数据引擎资源使用情况 {@link DescribeEngineUsageInfoRequest} {@link DescribeEngineUsageInfoResponse} */
  DescribeEngineUsageInfo(data: DescribeEngineUsageInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEngineUsageInfoResponse>;
  /** 查询流程详情列表 {@link DescribeFlowDetailListRequest} {@link DescribeFlowDetailListResponse} */
  DescribeFlowDetailList(data: DescribeFlowDetailListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFlowDetailListResponse>;
  /** 查询分区流程列表 {@link DescribeFlowListRequest} {@link DescribeFlowListResponse} */
  DescribeFlowList(data: DescribeFlowListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFlowListResponse>;
  /** 查询被禁用的表属性列表（新） {@link DescribeForbiddenTableProRequest} {@link DescribeForbiddenTableProResponse} */
  DescribeForbiddenTablePro(data?: DescribeForbiddenTableProRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeForbiddenTableProResponse>;
  /** AI DLC 查询作业定义详情 {@link DescribeJobDefinitionDetailRequest} {@link DescribeJobDefinitionDetailResponse} */
  DescribeJobDefinitionDetail(data: DescribeJobDefinitionDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobDefinitionDetailResponse>;
  /** AI DLC 查询作业定义列表 {@link DescribeJobDefinitionsRequest} {@link DescribeJobDefinitionsResponse} */
  DescribeJobDefinitions(data?: DescribeJobDefinitionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobDefinitionsResponse>;
  /** AI DLC 查询作业详情 {@link DescribeJobDetailRequest} {@link DescribeJobDetailResponse} */
  DescribeJobDetail(data: DescribeJobDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobDetailResponse>;
  /** AI DLC 查询作业列表 {@link DescribeJobListRequest} {@link DescribeJobListResponse} */
  DescribeJobList(data?: DescribeJobListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobListResponse>;
  /** AI DLC 查询作业日志 {@link DescribeJobLogRequest} {@link DescribeJobLogResponse} */
  DescribeJobLog(data: DescribeJobLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobLogResponse>;
  /** AI DLC 获取作业结果集 {@link DescribeJobResultRequest} {@link DescribeJobResultResponse} */
  DescribeJobResult(data: DescribeJobResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobResultResponse>;
  /** 查询托管存储指定目录的Summary {@link DescribeLakeFsDirSummaryRequest} {@link DescribeLakeFsDirSummaryResponse} */
  DescribeLakeFsDirSummary(data?: DescribeLakeFsDirSummaryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLakeFsDirSummaryResponse>;
  /** 查询用户的托管存储信息 {@link DescribeLakeFsInfoRequest} {@link DescribeLakeFsInfoResponse} */
  DescribeLakeFsInfo(data?: DescribeLakeFsInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLakeFsInfoResponse>;
  /** 获取LakeFs上task执行结果访问信息 {@link DescribeLakeFsTaskResultRequest} {@link DescribeLakeFsTaskResultResponse} */
  DescribeLakeFsTaskResult(data: DescribeLakeFsTaskResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLakeFsTaskResultResponse>;
  /** 获取 MCP 用户子账号 {@link DescribeMCPSubUinRequest} {@link DescribeMCPSubUinResponse} */
  DescribeMCPSubUin(data?: DescribeMCPSubUinRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMCPSubUinResponse>;
  /** 查询任务列表MCP {@link DescribeMCPTaskRequest} {@link DescribeMCPTaskResponse} */
  DescribeMCPTask(data?: DescribeMCPTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMCPTaskResponse>;
  /** MCP获取任务结果查询 {@link DescribeMCPTaskResultRequest} {@link DescribeMCPTaskResultResponse} */
  DescribeMCPTaskResult(data: DescribeMCPTaskResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMCPTaskResultResponse>;
  /** 查询训练实例的 MLflow 接入配置 {@link DescribeMlFlowConfigRequest} {@link DescribeMlFlowConfigResponse} */
  DescribeMlFlowConfig(data: DescribeMlFlowConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMlFlowConfigResponse>;
  /** 查询 MLflow Server详情 {@link DescribeMlflowServerRequest} {@link DescribeMlflowServerResponse} */
  DescribeMlflowServer(data?: DescribeMlflowServerRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMlflowServerResponse>;
  /** 查询 MlFlow Server K8s 事件 {@link DescribeMlflowServerEventsRequest} {@link DescribeMlflowServerEventsResponse} */
  DescribeMlflowServerEvents(data?: DescribeMlflowServerEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMlflowServerEventsResponse>;
  /** 查询 MlFlow Server Pods 列表 {@link DescribeMlflowServerPodsRequest} {@link DescribeMlflowServerPodsResponse} */
  DescribeMlflowServerPods(data?: DescribeMlflowServerPodsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMlflowServerPodsResponse>;
  /** 获取模型可用的推理引擎列表 {@link DescribeModelEnginesRequest} {@link DescribeModelEnginesResponse} */
  DescribeModelEngines(data: DescribeModelEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelEnginesResponse>;
  /** 查询指定模型类型下可选的任务类型列表 {@link DescribeModelTaskOptionsRequest} {@link DescribeModelTaskOptionsResponse} */
  DescribeModelTaskOptions(data?: DescribeModelTaskOptionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelTaskOptionsResponse>;
  /** 查询标准引擎spark session列表 {@link DescribeNativeSparkSessionsRequest} {@link DescribeNativeSparkSessionsResponse} */
  DescribeNativeSparkSessions(data?: DescribeNativeSparkSessionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNativeSparkSessionsResponse>;
  /** 查询网络配置列表 {@link DescribeNetworkConnectionsRequest} {@link DescribeNetworkConnectionsResponse} */
  DescribeNetworkConnections(data?: DescribeNetworkConnectionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNetworkConnectionsResponse>;
  /** 查询交互式 session详情信息 {@link DescribeNotebookSessionRequest} {@link DescribeNotebookSessionResponse} */
  DescribeNotebookSession(data: DescribeNotebookSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionResponse>;
  /** 查询交互式 session日志 {@link DescribeNotebookSessionLogRequest} {@link DescribeNotebookSessionLogResponse} */
  DescribeNotebookSessionLog(data: DescribeNotebookSessionLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionLogResponse>;
  /** 查询session 中执行任务的详情 {@link DescribeNotebookSessionStatementRequest} {@link DescribeNotebookSessionStatementResponse} */
  DescribeNotebookSessionStatement(data: DescribeNotebookSessionStatementRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionStatementResponse>;
  /** 获取statement运行结果（作用于：Spark交互式SQL任务、Notebook任务）。 {@link DescribeNotebookSessionStatementSqlResultRequest} {@link DescribeNotebookSessionStatementSqlResultResponse} */
  DescribeNotebookSessionStatementSqlResult(data: DescribeNotebookSessionStatementSqlResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionStatementSqlResultResponse>;
  /** 查询Session中执行的任务列表 {@link DescribeNotebookSessionStatementsRequest} {@link DescribeNotebookSessionStatementsResponse} */
  DescribeNotebookSessionStatements(data: DescribeNotebookSessionStatementsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionStatementsResponse>;
  /** 查询交互式 session列表 {@link DescribeNotebookSessionsRequest} {@link DescribeNotebookSessionsResponse} */
  DescribeNotebookSessions(data: DescribeNotebookSessionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNotebookSessionsResponse>;
  /** 查询其他产品元数据加速桶绑定列表 {@link DescribeOtherCHDFSBindingListRequest} {@link DescribeOtherCHDFSBindingListResponse} */
  DescribeOtherCHDFSBindingList(data: DescribeOtherCHDFSBindingListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOtherCHDFSBindingListResponse>;
  /** 获取分区详情 {@link DescribePartitionDetailRequest} {@link DescribePartitionDetailResponse} */
  DescribePartitionDetail(data: DescribePartitionDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePartitionDetailResponse>;
  /** 查询资源分区监控实时概览 {@link DescribePartitionMonitorOverviewRequest} {@link DescribePartitionMonitorOverviewResponse} */
  DescribePartitionMonitorOverview(data: DescribePartitionMonitorOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePartitionMonitorOverviewResponse>;
  /** 查询指定分区的所有队列列表 {@link DescribePartitionQueuesRequest} {@link DescribePartitionQueuesResponse} */
  DescribePartitionQueues(data: DescribePartitionQueuesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePartitionQueuesResponse>;
  /** 查询分区列表 {@link DescribePartitionsRequest} {@link DescribePartitionsResponse} */
  DescribePartitions(data?: DescribePartitionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePartitionsResponse>;
  /** 获取零代码后训练的推荐参数配置 {@link DescribePostTrainingPresetRequest} {@link DescribePostTrainingPresetResponse} */
  DescribePostTrainingPreset(data: DescribePostTrainingPresetRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePostTrainingPresetResponse>;
  /** 获取推荐高级参数 {@link DescribeRecommendedParamsRequest} {@link DescribeRecommendedParamsResponse} */
  DescribeRecommendedParams(data: DescribeRecommendedParamsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRecommendedParamsResponse>;
  /** 展示标准引擎资源组资源用量 {@link DescribeResourceGroupUsageInfoRequest} {@link DescribeResourceGroupUsageInfoResponse} */
  DescribeResourceGroupUsageInfo(data: DescribeResourceGroupUsageInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeResourceGroupUsageInfoResponse>;
  /** 查询结果下载任务 {@link DescribeResultDownloadRequest} {@link DescribeResultDownloadResponse} */
  DescribeResultDownload(data: DescribeResultDownloadRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeResultDownloadResponse>;
  /** 查询可售卖的地域列表 {@link DescribeSaleRegionsRequest} {@link DescribeSaleRegionsResponse} */
  DescribeSaleRegions(data?: DescribeSaleRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSaleRegionsResponse>;
  /** 查询可售卖资源规格 {@link DescribeSaleResourceInfoRequest} {@link DescribeSaleResourceInfoResponse} */
  DescribeSaleResourceInfo(data?: DescribeSaleResourceInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSaleResourceInfoResponse>;
  /** 分页查询 Catalog 下 Schema 列表 {@link DescribeSchemaNamesPageRequest} {@link DescribeSchemaNamesPageResponse} */
  DescribeSchemaNamesPage(data: DescribeSchemaNamesPageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSchemaNamesPageResponse>;
  /** 查询SQL脚本列表 {@link DescribeScriptsRequest} {@link DescribeScriptsResponse} */
  DescribeScripts(data?: DescribeScriptsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScriptsResponse>;
  /** 获取内置镜像信息 {@link DescribeSessionImageVersionRequest} {@link DescribeSessionImageVersionResponse} */
  DescribeSessionImageVersion(data: DescribeSessionImageVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionImageVersionResponse>;
  /** 查询spark作业信息 {@link DescribeSparkAppJobRequest} {@link DescribeSparkAppJobResponse} */
  DescribeSparkAppJob(data?: DescribeSparkAppJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkAppJobResponse>;
  /** 查询spark作业列表 {@link DescribeSparkAppJobsRequest} {@link DescribeSparkAppJobsResponse} */
  DescribeSparkAppJobs(data?: DescribeSparkAppJobsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkAppJobsResponse>;
  /** 查询spark应用的运行任务实例列表 {@link DescribeSparkAppTasksRequest} {@link DescribeSparkAppTasksResponse} */
  DescribeSparkAppTasks(data: DescribeSparkAppTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkAppTasksResponse>;
  /** 获取Spark SQL批任务运行状态 {@link DescribeSparkSessionBatchSQLRequest} {@link DescribeSparkSessionBatchSQLResponse} */
  DescribeSparkSessionBatchSQL(data: DescribeSparkSessionBatchSQLRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkSessionBatchSQLResponse>;
  /** 获取Spark SQL批任务消耗 {@link DescribeSparkSessionBatchSQLCostRequest} {@link DescribeSparkSessionBatchSQLCostResponse} */
  DescribeSparkSessionBatchSQLCost(data?: DescribeSparkSessionBatchSQLCostRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkSessionBatchSQLCostResponse>;
  /** 查询Spark SQL批任务日志 {@link DescribeSparkSessionBatchSqlLogRequest} {@link DescribeSparkSessionBatchSqlLogResponse} */
  DescribeSparkSessionBatchSqlLog(data: DescribeSparkSessionBatchSqlLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSparkSessionBatchSqlLogResponse>;
  /** 查询标准引擎资源组的配置信息 {@link DescribeStandardEngineResourceGroupConfigInfoRequest} {@link DescribeStandardEngineResourceGroupConfigInfoResponse} */
  DescribeStandardEngineResourceGroupConfigInfo(data?: DescribeStandardEngineResourceGroupConfigInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStandardEngineResourceGroupConfigInfoResponse>;
  /** 查询标准引擎资源组信息 {@link DescribeStandardEngineResourceGroupsRequest} {@link DescribeStandardEngineResourceGroupsResponse} */
  DescribeStandardEngineResourceGroups(data?: DescribeStandardEngineResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStandardEngineResourceGroupsResponse>;
  /** 查询结果存储位置 {@link DescribeStoreLocationRequest} {@link DescribeStoreLocationResponse} */
  DescribeStoreLocation(data?: DescribeStoreLocationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStoreLocationResponse>;
  /** 查询子用户访问策略 {@link DescribeSubUserAccessPolicyRequest} {@link DescribeSubUserAccessPolicyResponse} */
  DescribeSubUserAccessPolicy(data?: DescribeSubUserAccessPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubUserAccessPolicyResponse>;
  /** 查询TCLake开通状态 {@link DescribeTCLakeMetaInstanceRequest} {@link DescribeTCLakeMetaInstanceResponse} */
  DescribeTCLakeMetaInstance(data?: DescribeTCLakeMetaInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTCLakeMetaInstanceResponse>;
  /** 查询表详情 {@link DescribeTableRequest} {@link DescribeTableResponse} */
  DescribeTable(data: DescribeTableRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTableResponse>;
  /** 查询表分区信息 {@link DescribeTablePartitionsRequest} {@link DescribeTablePartitionsResponse} */
  DescribeTablePartitions(data: DescribeTablePartitionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTablePartitionsResponse>;
  /** 查询数据表列表 {@link DescribeTablesRequest} {@link DescribeTablesResponse} */
  DescribeTables(data: DescribeTablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTablesResponse>;
  /** 查询数据表名称列表 {@link DescribeTablesNameRequest} {@link DescribeTablesNameResponse} */
  DescribeTablesName(data: DescribeTablesNameRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTablesNameResponse>;
  /** 历史任务详情查询 {@link DescribeTaskDetailRequest} {@link DescribeTaskDetailResponse} */
  DescribeTaskDetail(data: DescribeTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskDetailResponse>;
  /** 历史任务列表查询 {@link DescribeTaskListRequest} {@link DescribeTaskListResponse} */
  DescribeTaskList(data?: DescribeTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskListResponse>;
  /** 查询任务日志 {@link DescribeTaskLogRequest} {@link DescribeTaskLogResponse} */
  DescribeTaskLog(data: DescribeTaskLogRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskLogResponse>;
  /** 查询任务监控信息 {@link DescribeTaskMonitorInfosRequest} {@link DescribeTaskMonitorInfosResponse} */
  DescribeTaskMonitorInfos(data?: DescribeTaskMonitorInfosRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskMonitorInfosResponse>;
  /** 任务资源用量信息 {@link DescribeTaskResourceUsageRequest} {@link DescribeTaskResourceUsageResponse} */
  DescribeTaskResourceUsage(data: DescribeTaskResourceUsageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskResourceUsageResponse>;
  /** 查询任务结果(用于: SparkSQL、PrestoSQL) {@link DescribeTaskResultRequest} {@link DescribeTaskResultResponse} */
  DescribeTaskResult(data: DescribeTaskResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskResultResponse>;
  /** 查询任务列表 {@link DescribeTasksRequest} {@link DescribeTasksResponse} */
  DescribeTasks(data?: DescribeTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTasksResponse>;
  /** 洞察分析列表 {@link DescribeTasksAnalysisRequest} {@link DescribeTasksAnalysisResponse} */
  DescribeTasksAnalysis(data?: DescribeTasksAnalysisRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTasksAnalysisResponse>;
  /** 查询任务消耗 {@link DescribeTasksCostInfoRequest} {@link DescribeTasksCostInfoResponse} */
  DescribeTasksCostInfo(data?: DescribeTasksCostInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTasksCostInfoResponse>;
  /** 查看任务概览页 {@link DescribeTasksOverviewRequest} {@link DescribeTasksOverviewResponse} */
  DescribeTasksOverview(data?: DescribeTasksOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTasksOverviewResponse>;
  /** 查询开通的第三方平台访问用户信息 {@link DescribeThirdPartyAccessUserRequest} {@link DescribeThirdPartyAccessUserResponse} */
  DescribeThirdPartyAccessUser(data?: DescribeThirdPartyAccessUserRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeThirdPartyAccessUserResponse>;
  /** 查询已导入的 TKE 集群详情 {@link DescribeTkeClusterImportInfoRequest} {@link DescribeTkeClusterImportInfoResponse} */
  DescribeTkeClusterImportInfo(data: DescribeTkeClusterImportInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTkeClusterImportInfoResponse>;
  /** 列出训练实例下的 Checkpoint 文件 {@link DescribeTrainingCheckpointsRequest} {@link DescribeTrainingCheckpointsResponse} */
  DescribeTrainingCheckpoints(data?: DescribeTrainingCheckpointsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingCheckpointsResponse>;
  /** 查询训练实例详情 {@link DescribeTrainingJobInstanceRequest} {@link DescribeTrainingJobInstanceResponse} */
  DescribeTrainingJobInstance(data: DescribeTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingJobInstanceResponse>;
  /** 获取训练作业配置详情 {@link DescribeTrainingJobSpecRequest} {@link DescribeTrainingJobSpecResponse} */
  DescribeTrainingJobSpec(data?: DescribeTrainingJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTrainingJobSpecResponse>;
  /** 获取UDF权限信息 {@link DescribeUDFPolicyRequest} {@link DescribeUDFPolicyResponse} */
  DescribeUDFPolicy(data: DescribeUDFPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUDFPolicyResponse>;
  /** 查询可更新配置的引擎列表 {@link DescribeUpdatableDataEnginesRequest} {@link DescribeUpdatableDataEnginesResponse} */
  DescribeUpdatableDataEngines(data: DescribeUpdatableDataEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUpdatableDataEnginesResponse>;
  /** 查询用户自定义引擎参数 {@link DescribeUserDataEngineConfigRequest} {@link DescribeUserDataEngineConfigResponse} */
  DescribeUserDataEngineConfig(data?: DescribeUserDataEngineConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserDataEngineConfigResponse>;
  /** 获取用户详细信息 {@link DescribeUserInfoRequest} {@link DescribeUserInfoResponse} */
  DescribeUserInfo(data?: DescribeUserInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserInfoResponse>;
  /** 查询用户注册时间及是否是老用户 {@link DescribeUserRegisterTimeRequest} {@link DescribeUserRegisterTimeResponse} */
  DescribeUserRegisterTime(data?: DescribeUserRegisterTimeRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserRegisterTimeResponse>;
  /** 列举用户角色信息 {@link DescribeUserRolesRequest} {@link DescribeUserRolesResponse} */
  DescribeUserRoles(data: DescribeUserRolesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserRolesResponse>;
  /** 获取用户类型 {@link DescribeUserTypeRequest} {@link DescribeUserTypeResponse} */
  DescribeUserType(data?: DescribeUserTypeRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserTypeResponse>;
  /** 查询用户vpc连接信息 {@link DescribeUserVpcConnectionRequest} {@link DescribeUserVpcConnectionResponse} */
  DescribeUserVpcConnection(data: DescribeUserVpcConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserVpcConnectionResponse>;
  /** 获取用户列表信息 {@link DescribeUsersRequest} {@link DescribeUsersResponse} */
  DescribeUsers(data?: DescribeUsersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUsersResponse>;
  /** 查询视图列表 {@link DescribeViewsRequest} {@link DescribeViewsResponse} */
  DescribeViews(data: DescribeViewsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeViewsResponse>;
  /** AI DLC 查询计算仓库列表 {@link DescribeWarehousesRequest} {@link DescribeWarehousesResponse} */
  DescribeWarehouses(data?: DescribeWarehousesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWarehousesResponse>;
  /** 获取工作组详细信息 {@link DescribeWorkGroupInfoRequest} {@link DescribeWorkGroupInfoResponse} */
  DescribeWorkGroupInfo(data?: DescribeWorkGroupInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkGroupInfoResponse>;
  /** 获取工作组列表 {@link DescribeWorkGroupsRequest} {@link DescribeWorkGroupsResponse} */
  DescribeWorkGroups(data?: DescribeWorkGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkGroupsResponse>;
  /** 解绑用户鉴权策略 {@link DetachUserPolicyRequest} {@link DetachUserPolicyResponse} */
  DetachUserPolicy(data: DetachUserPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DetachUserPolicyResponse>;
  /** 解绑工作组鉴权策略 {@link DetachWorkGroupPolicyRequest} {@link DetachWorkGroupPolicyResponse} */
  DetachWorkGroupPolicy(data: DetachWorkGroupPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DetachWorkGroupPolicyResponse>;
  /** DMS元数据删除库 {@link DropDMSDatabaseRequest} {@link DropDMSDatabaseResponse} */
  DropDMSDatabase(data: DropDMSDatabaseRequest, config?: AxiosRequestConfig): AxiosPromise<DropDMSDatabaseResponse>;
  /** DMS元数据删除分区 {@link DropDMSPartitionsRequest} {@link DropDMSPartitionsResponse} */
  DropDMSPartitions(data?: DropDMSPartitionsRequest, config?: AxiosRequestConfig): AxiosPromise<DropDMSPartitionsResponse>;
  /** DMS元数据删除表 {@link DropDMSTableRequest} {@link DropDMSTableResponse} */
  DropDMSTable(data?: DropDMSTableRequest, config?: AxiosRequestConfig): AxiosPromise<DropDMSTableResponse>;
  /** 生成创建托管表语句 {@link GenerateCreateMangedTableSqlRequest} {@link GenerateCreateMangedTableSqlResponse} */
  GenerateCreateMangedTableSql(data: GenerateCreateMangedTableSqlRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateCreateMangedTableSqlResponse>;
  /** 创建内部表 {@link GenerateInternalTableRequest} {@link GenerateInternalTableResponse} */
  GenerateInternalTable(data: GenerateInternalTableRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateInternalTableResponse>;
  /** 获取案例管理详情 {@link GetExampleDetailRequest} {@link GetExampleDetailResponse} */
  GetExampleDetail(data: GetExampleDetailRequest, config?: AxiosRequestConfig): AxiosPromise<GetExampleDetailResponse>;
  /** 获取单个模型详情 {@link GetInferenceModelRequest} {@link GetInferenceModelResponse} */
  GetInferenceModel(data?: GetInferenceModelRequest, config?: AxiosRequestConfig): AxiosPromise<GetInferenceModelResponse>;
  /** 获取单个推理服务详情 {@link GetInferenceServiceRequest} {@link GetInferenceServiceResponse} */
  GetInferenceService(data: GetInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<GetInferenceServiceResponse>;
  /** 获取作业配置详情 {@link GetJobSpecRequest} {@link GetJobSpecResponse} */
  GetJobSpec(data: GetJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<GetJobSpecResponse>;
  /** 获取实验室详情 {@link GetLabDetailRequest} {@link GetLabDetailResponse} */
  GetLabDetail(data: GetLabDetailRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabDetailResponse>;
  /** 获取实验室事件 {@link GetLabEventRequest} {@link GetLabEventResponse} */
  GetLabEvent(data: GetLabEventRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabEventResponse>;
  /** 获取实验室的状态变更历史记录 {@link GetLabHistoryRequest} {@link GetLabHistoryResponse} */
  GetLabHistory(data: GetLabHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabHistoryResponse>;
  /** 获取实验室Pod的YAML内容 {@link GetLabPodYamlRequest} {@link GetLabPodYamlResponse} */
  GetLabPodYaml(data: GetLabPodYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabPodYamlResponse>;
  /** 获取实验室Pod列表 {@link GetLabPodsRequest} {@link GetLabPodsResponse} */
  GetLabPods(data: GetLabPodsRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabPodsResponse>;
  /** 获取实验室服务访问地址 {@link GetLabServiceUrlsRequest} {@link GetLabServiceUrlsResponse} */
  GetLabServiceUrls(data: GetLabServiceUrlsRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabServiceUrlsResponse>;
  /** 获取实验室对应的RayCluster YAML内容 {@link GetLabYamlRequest} {@link GetLabYamlResponse} */
  GetLabYaml(data: GetLabYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetLabYamlResponse>;
  /** 获取模型config {@link GetModelConfigRequest} {@link GetModelConfigResponse} */
  GetModelConfig(data: GetModelConfigRequest, config?: AxiosRequestConfig): AxiosPromise<GetModelConfigResponse>;
  /** 获取模型文件树 {@link GetModelFilesRequest} {@link GetModelFilesResponse} */
  GetModelFiles(data: GetModelFilesRequest, config?: AxiosRequestConfig): AxiosPromise<GetModelFilesResponse>;
  /** 获取模型README {@link GetModelReadmeRequest} {@link GetModelReadmeResponse} */
  GetModelReadme(data: GetModelReadmeRequest, config?: AxiosRequestConfig): AxiosPromise<GetModelReadmeResponse>;
  /** 获取策略 {@link GetOptimizerPolicyRequest} {@link GetOptimizerPolicyResponse} */
  GetOptimizerPolicy(data: GetOptimizerPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<GetOptimizerPolicyResponse>;
  /** 获取集群详情 {@link GetRayClusterRequest} {@link GetRayClusterResponse} */
  GetRayCluster(data: GetRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterResponse>;
  /** 获取集群事件 {@link GetRayClusterEventRequest} {@link GetRayClusterEventResponse} */
  GetRayClusterEvent(data: GetRayClusterEventRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterEventResponse>;
  /** 获取集群状态历史 {@link GetRayClusterHistoryRequest} {@link GetRayClusterHistoryResponse} */
  GetRayClusterHistory(data: GetRayClusterHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterHistoryResponse>;
  /** 获取集群Pod的YAML内容 {@link GetRayClusterPodYamlRequest} {@link GetRayClusterPodYamlResponse} */
  GetRayClusterPodYaml(data: GetRayClusterPodYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterPodYamlResponse>;
  /** 获取集群的Pod列表 {@link GetRayClusterPodsRequest} {@link GetRayClusterPodsResponse} */
  GetRayClusterPods(data: GetRayClusterPodsRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterPodsResponse>;
  /** 获取RayCluster的YAML内容 {@link GetRayClusterYamlRequest} {@link GetRayClusterYamlResponse} */
  GetRayClusterYaml(data: GetRayClusterYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayClusterYamlResponse>;
  /** 获取Ray任务详情 {@link GetRayJobRequest} {@link GetRayJobResponse} */
  GetRayJob(data: GetRayJobRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobResponse>;
  /** 获取Ray任务事件 {@link GetRayJobEventRequest} {@link GetRayJobEventResponse} */
  GetRayJobEvent(data: GetRayJobEventRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobEventResponse>;
  /** 获取Ray任务历史记录 {@link GetRayJobHistoryRequest} {@link GetRayJobHistoryResponse} */
  GetRayJobHistory(data: GetRayJobHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobHistoryResponse>;
  /** 获取Pod的YAML内容 {@link GetRayJobPodYamlRequest} {@link GetRayJobPodYamlResponse} */
  GetRayJobPodYaml(data?: GetRayJobPodYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobPodYamlResponse>;
  /** 获取作业的Pod列表 {@link GetRayJobPodsRequest} {@link GetRayJobPodsResponse} */
  GetRayJobPods(data: GetRayJobPodsRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobPodsResponse>;
  /** 获取RayJob的YAML内容 {@link GetRayJobYamlRequest} {@link GetRayJobYamlResponse} */
  GetRayJobYaml(data: GetRayJobYamlRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayJobYamlResponse>;
  /** 获取RayServe事件 {@link GetRayServeEventRequest} {@link GetRayServeEventResponse} */
  GetRayServeEvent(data: GetRayServeEventRequest, config?: AxiosRequestConfig): AxiosPromise<GetRayServeEventResponse>;
  /** 获取资源配置模板详情 {@link GetResourceConfigRequest} {@link GetResourceConfigResponse} */
  GetResourceConfig(data: GetResourceConfigRequest, config?: AxiosRequestConfig): AxiosPromise<GetResourceConfigResponse>;
  /** 授权DLCCatalog访问权限 {@link GrantDLCCatalogAccessRequest} {@link GrantDLCCatalogAccessResponse} */
  GrantDLCCatalogAccess(data: GrantDLCCatalogAccessRequest, config?: AxiosRequestConfig): AxiosPromise<GrantDLCCatalogAccessResponse>;
  /** 导入外部集群（注册资源池） {@link ImportExternalClusterRequest} {@link ImportExternalClusterResponse} */
  ImportExternalCluster(data: ImportExternalClusterRequest, config?: AxiosRequestConfig): AxiosPromise<ImportExternalClusterResponse>;
  /** 导入 TKE 集群（注册 EMR-TKE 资源池） {@link ImportTkeClusterRequest} {@link ImportTkeClusterResponse} */
  ImportTkeCluster(data: ImportTkeClusterRequest, config?: AxiosRequestConfig): AxiosPromise<ImportTkeClusterResponse>;
  /** 开通TCLake {@link InitializeTCLakeRequest} {@link InitializeTCLakeResponse} */
  InitializeTCLake(data?: InitializeTCLakeRequest, config?: AxiosRequestConfig): AxiosPromise<InitializeTCLakeResponse>;
  /** 批量启动标准引擎资源组 {@link LaunchStandardEngineResourceGroupsRequest} {@link LaunchStandardEngineResourceGroupsResponse} */
  LaunchStandardEngineResourceGroups(data: LaunchStandardEngineResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<LaunchStandardEngineResourceGroupsResponse>;
  /** 列出 API Key {@link ListApiKeysRequest} {@link ListApiKeysResponse} */
  ListApiKeys(data?: ListApiKeysRequest, config?: AxiosRequestConfig): AxiosPromise<ListApiKeysResponse>;
  /** 列出空闲 API Key（未绑定服务） {@link ListAvailableApiKeysRequest} {@link ListAvailableApiKeysResponse} */
  ListAvailableApiKeys(data?: ListAvailableApiKeysRequest, config?: AxiosRequestConfig): AxiosPromise<ListAvailableApiKeysResponse>;
  /** 查询评测排行榜 {@link ListBenchmarkSummaryRequest} {@link ListBenchmarkSummaryResponse} */
  ListBenchmarkSummary(data?: ListBenchmarkSummaryRequest, config?: AxiosRequestConfig): AxiosPromise<ListBenchmarkSummaryResponse>;
  /** 列出性能评测任务 {@link ListBenchmarkTasksRequest} {@link ListBenchmarkTasksResponse} */
  ListBenchmarkTasks(data: ListBenchmarkTasksRequest, config?: AxiosRequestConfig): AxiosPromise<ListBenchmarkTasksResponse>;
  /** 列出所有集群组 {@link ListClusterGroupsRequest} {@link ListClusterGroupsResponse} */
  ListClusterGroups(data?: ListClusterGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ListClusterGroupsResponse>;
  /** 列出部署的副本列表 {@link ListDeploymentReplicasRequest} {@link ListDeploymentReplicasResponse} */
  ListDeploymentReplicas(data: ListDeploymentReplicasRequest, config?: AxiosRequestConfig): AxiosPromise<ListDeploymentReplicasResponse>;
  /** 分页列出推理服务的部署列表 {@link ListDeploymentsRequest} {@link ListDeploymentsResponse} */
  ListDeployments(data: ListDeploymentsRequest, config?: AxiosRequestConfig): AxiosPromise<ListDeploymentsResponse>;
  /** 获取所有案例分类 {@link ListExampleCategoriesRequest} {@link ListExampleCategoriesResponse} */
  ListExampleCategories(data?: ListExampleCategoriesRequest, config?: AxiosRequestConfig): AxiosPromise<ListExampleCategoriesResponse>;
  /** 获取所有案例难度（去重） {@link ListExampleDifficultiesRequest} {@link ListExampleDifficultiesResponse} */
  ListExampleDifficulties(data?: ListExampleDifficultiesRequest, config?: AxiosRequestConfig): AxiosPromise<ListExampleDifficultiesResponse>;
  /** 列出案例标签 {@link ListExampleTagsRequest} {@link ListExampleTagsResponse} */
  ListExampleTags(data?: ListExampleTagsRequest, config?: AxiosRequestConfig): AxiosPromise<ListExampleTagsResponse>;
  /** 分页查询案例列表 {@link ListExamplesRequest} {@link ListExamplesResponse} */
  ListExamples(data?: ListExamplesRequest, config?: AxiosRequestConfig): AxiosPromise<ListExamplesResponse>;
  /** 列出所有镜像 {@link ListImagesRequest} {@link ListImagesResponse} */
  ListImages(data?: ListImagesRequest, config?: AxiosRequestConfig): AxiosPromise<ListImagesResponse>;
  /** 列出推理引擎及其信息 {@link ListInferenceEnginesRequest} {@link ListInferenceEnginesResponse} */
  ListInferenceEngines(data?: ListInferenceEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<ListInferenceEnginesResponse>;
  /** 列出推理模型 {@link ListInferenceModelsRequest} {@link ListInferenceModelsResponse} */
  ListInferenceModels(data?: ListInferenceModelsRequest, config?: AxiosRequestConfig): AxiosPromise<ListInferenceModelsResponse>;
  /** 列出推理服务 {@link ListInferenceServicesRequest} {@link ListInferenceServicesResponse} */
  ListInferenceServices(data?: ListInferenceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<ListInferenceServicesResponse>;
  /** 列出作业配置 {@link ListJobSpecsRequest} {@link ListJobSpecsResponse} */
  ListJobSpecs(data?: ListJobSpecsRequest, config?: AxiosRequestConfig): AxiosPromise<ListJobSpecsResponse>;
  /** 查询配置下的作业实例列表 {@link ListJobsBySpecRequest} {@link ListJobsBySpecResponse} */
  ListJobsBySpec(data: ListJobsBySpecRequest, config?: AxiosRequestConfig): AxiosPromise<ListJobsBySpecResponse>;
  /** 列出实验室 {@link ListLabsRequest} {@link ListLabsResponse} */
  ListLabs(data?: ListLabsRequest, config?: AxiosRequestConfig): AxiosPromise<ListLabsResponse>;
  /** 查询 MlFlow Server 关联的训练实例列表 {@link ListMlflowServerTrainingInstancesRequest} {@link ListMlflowServerTrainingInstancesResponse} */
  ListMlflowServerTrainingInstances(data?: ListMlflowServerTrainingInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<ListMlflowServerTrainingInstancesResponse>;
  /** 列出 MLflow Server {@link ListMlflowServersRequest} {@link ListMlflowServersResponse} */
  ListMlflowServers(data?: ListMlflowServersRequest, config?: AxiosRequestConfig): AxiosPromise<ListMlflowServersResponse>;
  /** 列出模型所有版本 {@link ListModelVersionsRequest} {@link ListModelVersionsResponse} */
  ListModelVersions(data: ListModelVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<ListModelVersionsResponse>;
  /** 列出指定集群下的作业 {@link ListRayClusterJobsRequest} {@link ListRayClusterJobsResponse} */
  ListRayClusterJobs(data: ListRayClusterJobsRequest, config?: AxiosRequestConfig): AxiosPromise<ListRayClusterJobsResponse>;
  /** 列出所有集群 {@link ListRayClustersRequest} {@link ListRayClustersResponse} */
  ListRayClusters(data?: ListRayClustersRequest, config?: AxiosRequestConfig): AxiosPromise<ListRayClustersResponse>;
  /** 列出Ray任务 {@link ListRayJobsRequest} {@link ListRayJobsResponse} */
  ListRayJobs(data?: ListRayJobsRequest, config?: AxiosRequestConfig): AxiosPromise<ListRayJobsResponse>;
  /** 列出用户同地域负载均衡 {@link ListRegionLbsRequest} {@link ListRegionLbsResponse} */
  ListRegionLbs(data: ListRegionLbsRequest, config?: AxiosRequestConfig): AxiosPromise<ListRegionLbsResponse>;
  /** 列出所有资源配置模板 {@link ListResourceConfigsRequest} {@link ListResourceConfigsResponse} */
  ListResourceConfigs(data?: ListResourceConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<ListResourceConfigsResponse>;
  /** 列出指定推理服务绑定的 API Key {@link ListServiceApiKeysRequest} {@link ListServiceApiKeysResponse} */
  ListServiceApiKeys(data: ListServiceApiKeysRequest, config?: AxiosRequestConfig): AxiosPromise<ListServiceApiKeysResponse>;
  /** 列出存储 {@link ListStoragesRequest} {@link ListStoragesResponse} */
  ListStorages(data?: ListStoragesRequest, config?: AxiosRequestConfig): AxiosPromise<ListStoragesResponse>;
  /** 查询日志详情 {@link ListTaskJobLogDetailRequest} {@link ListTaskJobLogDetailResponse} */
  ListTaskJobLogDetail(data: ListTaskJobLogDetailRequest, config?: AxiosRequestConfig): AxiosPromise<ListTaskJobLogDetailResponse>;
  /** 日志名称列表 {@link ListTaskJobLogNameRequest} {@link ListTaskJobLogNameResponse} */
  ListTaskJobLogName(data: ListTaskJobLogNameRequest, config?: AxiosRequestConfig): AxiosPromise<ListTaskJobLogNameResponse>;
  /** 获取tke纳管的用户cos {@link ListTkeCosBucketsRequest} {@link ListTkeCosBucketsResponse} */
  ListTkeCosBuckets(data?: ListTkeCosBucketsRequest, config?: AxiosRequestConfig): AxiosPromise<ListTkeCosBucketsResponse>;
  /** 列出训练作业实例 {@link ListTrainingJobInstanceRequest} {@link ListTrainingJobInstanceResponse} */
  ListTrainingJobInstance(data?: ListTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ListTrainingJobInstanceResponse>;
  /** 列出TCRay训练作业配置 {@link ListTrainingJobSpecRequest} {@link ListTrainingJobSpecResponse} */
  ListTrainingJobSpec(data?: ListTrainingJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<ListTrainingJobSpecResponse>;
  /** 元数据锁 {@link LockMetaDataRequest} {@link LockMetaDataResponse} */
  LockMetaData(data: LockMetaDataRequest, config?: AxiosRequestConfig): AxiosPromise<LockMetaDataResponse>;
  /** 修改高级设置 {@link ModifyAdvancedStoreLocationRequest} {@link ModifyAdvancedStoreLocationResponse} */
  ModifyAdvancedStoreLocation(data: ModifyAdvancedStoreLocationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAdvancedStoreLocationResponse>;
  /** 修改集群优先级 {@link ModifyClusterPriorityRequest} {@link ModifyClusterPriorityResponse} */
  ModifyClusterPriority(data: ModifyClusterPriorityRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyClusterPriorityResponse>;
  /** 修改引擎描述信息 {@link ModifyDataEngineDescriptionRequest} {@link ModifyDataEngineDescriptionResponse} */
  ModifyDataEngineDescription(data: ModifyDataEngineDescriptionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDataEngineDescriptionResponse>;
  /** 修改数据治理事件阈值 {@link ModifyGovernEventRuleRequest} {@link ModifyGovernEventRuleResponse} */
  ModifyGovernEventRule(data?: ModifyGovernEventRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGovernEventRuleResponse>;
  /** AI DLC 修改作业定义 {@link ModifyJobDefinitionRequest} {@link ModifyJobDefinitionResponse} */
  ModifyJobDefinition(data: ModifyJobDefinitionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyJobDefinitionResponse>;
  /** 修改实验室优先级 {@link ModifyLabPriorityRequest} {@link ModifyLabPriorityResponse} */
  ModifyLabPriority(data: ModifyLabPriorityRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLabPriorityResponse>;
  /** 修改分区描述 {@link ModifyPartitionDescriptionRequest} {@link ModifyPartitionDescriptionResponse} */
  ModifyPartitionDescription(data: ModifyPartitionDescriptionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPartitionDescriptionResponse>;
  /** 编辑资源队列 {@link ModifyPartitionQueueRequest} {@link ModifyPartitionQueueResponse} */
  ModifyPartitionQueue(data: ModifyPartitionQueueRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPartitionQueueResponse>;
  /** 更新spark作业 {@link ModifySparkAppRequest} {@link ModifySparkAppResponse} */
  ModifySparkApp(data: ModifySparkAppRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySparkAppResponse>;
  /** 批量修改Spark作业参数配置 {@link ModifySparkAppBatchRequest} {@link ModifySparkAppBatchResponse} */
  ModifySparkAppBatch(data: ModifySparkAppBatchRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySparkAppBatchResponse>;
  /** 更新tdlc spark作业 {@link ModifySparkAppForTDLCRequest} {@link ModifySparkAppForTDLCResponse} */
  ModifySparkAppForTDLC(data: ModifySparkAppForTDLCRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySparkAppForTDLCResponse>;
  /** 就地更新训练作业配置 {@link ModifyTrainingJobSpecRequest} {@link ModifyTrainingJobSpecResponse} */
  ModifyTrainingJobSpec(data?: ModifyTrainingJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTrainingJobSpecResponse>;
  /** 修改用户信息 {@link ModifyUserRequest} {@link ModifyUserResponse} */
  ModifyUser(data: ModifyUserRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserResponse>;
  /** 修改用户类型 {@link ModifyUserTypeRequest} {@link ModifyUserTypeResponse} */
  ModifyUserType(data: ModifyUserTypeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserTypeResponse>;
  /** 修改工作组信息 {@link ModifyWorkGroupRequest} {@link ModifyWorkGroupResponse} */
  ModifyWorkGroup(data: ModifyWorkGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWorkGroupResponse>;
  /** 批量暂停标准引擎资源组 {@link PauseStandardEngineResourceGroupsRequest} {@link PauseStandardEngineResourceGroupsResponse} */
  PauseStandardEngineResourceGroups(data: PauseStandardEngineResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<PauseStandardEngineResourceGroupsResponse>;
  /** 查询监控大盘概览 KPI {@link QueryDashboardOverviewRequest} {@link QueryDashboardOverviewResponse} */
  QueryDashboardOverview(data: QueryDashboardOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<QueryDashboardOverviewResponse>;
  /** 查询监控大盘服务列表 {@link QueryDashboardServiceListRequest} {@link QueryDashboardServiceListResponse} */
  QueryDashboardServiceList(data?: QueryDashboardServiceListRequest, config?: AxiosRequestConfig): AxiosPromise<QueryDashboardServiceListResponse>;
  /** 获取原生表warehouse路径 {@link QueryInternalTableWarehouseRequest} {@link QueryInternalTableWarehouseResponse} */
  QueryInternalTableWarehouse(data: QueryInternalTableWarehouseRequest, config?: AxiosRequestConfig): AxiosPromise<QueryInternalTableWarehouseResponse>;
  /** 查询监控概览数据（瞬时值） {@link QueryMonitorOverviewRequest} {@link QueryMonitorOverviewResponse} */
  QueryMonitorOverview(data: QueryMonitorOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<QueryMonitorOverviewResponse>;
  /** 获取任务结果查询 {@link QueryResultRequest} {@link QueryResultResponse} */
  QueryResult(data: QueryResultRequest, config?: AxiosRequestConfig): AxiosPromise<QueryResultResponse>;
  /** 查询任务消耗明细 {@link QueryTaskCostDetailRequest} {@link QueryTaskCostDetailResponse} */
  QueryTaskCostDetail(data?: QueryTaskCostDetailRequest, config?: AxiosRequestConfig): AxiosPromise<QueryTaskCostDetailResponse>;
  /** 注册第三方平台访问用户 {@link RegisterThirdPartyAccessUserRequest} {@link RegisterThirdPartyAccessUserResponse} */
  RegisterThirdPartyAccessUser(data?: RegisterThirdPartyAccessUserRequest, config?: AxiosRequestConfig): AxiosPromise<RegisterThirdPartyAccessUserResponse>;
  /** 续费包年包月数据引擎 {@link RenewDataEngineRequest} {@link RenewDataEngineResponse} */
  RenewDataEngine(data: RenewDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<RenewDataEngineResponse>;
  /** 上报元数据心跳 {@link ReportHeartbeatMetaDataRequest} {@link ReportHeartbeatMetaDataResponse} */
  ReportHeartbeatMetaData(data?: ReportHeartbeatMetaDataRequest, config?: AxiosRequestConfig): AxiosPromise<ReportHeartbeatMetaDataResponse>;
  /** 重新运行性能评测任务 {@link RerunBenchmarkTaskRequest} {@link RerunBenchmarkTaskResponse} */
  RerunBenchmarkTask(data: RerunBenchmarkTaskRequest, config?: AxiosRequestConfig): AxiosPromise<RerunBenchmarkTaskResponse>;
  /** 重启引擎 {@link RestartDataEngineRequest} {@link RestartDataEngineResponse} */
  RestartDataEngine(data: RestartDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<RestartDataEngineResponse>;
  /** 再次运行部署（以当前配置重新部署） {@link RestartDeploymentRequest} {@link RestartDeploymentResponse} */
  RestartDeployment(data: RestartDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<RestartDeploymentResponse>;
  /** 重启推理服务 {@link RestartInferenceServiceRequest} {@link RestartInferenceServiceResponse} */
  RestartInferenceService(data: RestartInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<RestartInferenceServiceResponse>;
  /** 断点续训（克隆实例） {@link ResumeTrainingJobInstanceRequest} {@link ResumeTrainingJobInstanceResponse} */
  ResumeTrainingJobInstance(data?: ResumeTrainingJobInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ResumeTrainingJobInstanceResponse>;
  /** 撤销DLCCatalog访问权限 {@link RevokeDLCCatalogAccessRequest} {@link RevokeDLCCatalogAccessResponse} */
  RevokeDLCCatalogAccess(data: RevokeDLCCatalogAccessRequest, config?: AxiosRequestConfig): AxiosPromise<RevokeDLCCatalogAccessResponse>;
  /** 回滚引擎镜像版本 {@link RollbackDataEngineImageRequest} {@link RollbackDataEngineImageResponse} */
  RollbackDataEngineImage(data: RollbackDataEngineImageRequest, config?: AxiosRequestConfig): AxiosPromise<RollbackDataEngineImageResponse>;
  /** 基于配置运行作业 {@link RunJobSpecRequest} {@link RunJobSpecResponse} */
  RunJobSpec(data: RunJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<RunJobSpecResponse>;
  /** 设置优化策略 {@link SetOptimizerPolicyRequest} {@link SetOptimizerPolicyResponse} */
  SetOptimizerPolicy(data: SetOptimizerPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<SetOptimizerPolicyResponse>;
  /** 启动实验室 {@link StartLabRequest} {@link StartLabResponse} */
  StartLab(data: StartLabRequest, config?: AxiosRequestConfig): AxiosPromise<StartLabResponse>;
  /** 启动 MlFlow Server（apply K8s 资源，幂等可重试） {@link StartMlflowServerRequest} {@link StartMlflowServerResponse} */
  StartMlflowServer(data?: StartMlflowServerRequest, config?: AxiosRequestConfig): AxiosPromise<StartMlflowServerResponse>;
  /** 启动集群 {@link StartRayClusterRequest} {@link StartRayClusterResponse} */
  StartRayCluster(data: StartRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<StartRayClusterResponse>;
  /** 停止性能评测任务 {@link StopBenchmarkTaskRequest} {@link StopBenchmarkTaskResponse} */
  StopBenchmarkTask(data: StopBenchmarkTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StopBenchmarkTaskResponse>;
  /** 停止部署 {@link StopDeploymentRequest} {@link StopDeploymentResponse} */
  StopDeployment(data: StopDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<StopDeploymentResponse>;
  /** 停止推理服务 {@link StopInferenceServiceRequest} {@link StopInferenceServiceResponse} */
  StopInferenceService(data: StopInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<StopInferenceServiceResponse>;
  /** 停止实验室 {@link StopLabRequest} {@link StopLabResponse} */
  StopLab(data: StopLabRequest, config?: AxiosRequestConfig): AxiosPromise<StopLabResponse>;
  /** 停止 MlFlow Server {@link StopMlflowServerRequest} {@link StopMlflowServerResponse} */
  StopMlflowServer(data?: StopMlflowServerRequest, config?: AxiosRequestConfig): AxiosPromise<StopMlflowServerResponse>;
  /** 停止集群 {@link StopRayClusterRequest} {@link StopRayClusterResponse} */
  StopRayCluster(data: StopRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<StopRayClusterResponse>;
  /** 提交Ray任务 {@link SubmitRayJobRequest} {@link SubmitRayJobResponse} */
  SubmitRayJob(data: SubmitRayJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitRayJobResponse>;
  /** 统一提交训练作业 {@link SubmitTrainingJobRequest} {@link SubmitTrainingJobResponse} */
  SubmitTrainingJob(data?: SubmitTrainingJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitTrainingJobResponse>;
  /** 挂起或启动数据引擎 {@link SuspendResumeDataEngineRequest} {@link SuspendResumeDataEngineResponse} */
  SuspendResumeDataEngine(data: SuspendResumeDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<SuspendResumeDataEngineResponse>;
  /** 切换主备集群 {@link SwitchDataEngineRequest} {@link SwitchDataEngineResponse} */
  SwitchDataEngine(data: SwitchDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<SwitchDataEngineResponse>;
  /** 切换引擎镜像版本 {@link SwitchDataEngineImageRequest} {@link SwitchDataEngineImageResponse} */
  SwitchDataEngineImage(data: SwitchDataEngineImageRequest, config?: AxiosRequestConfig): AxiosPromise<SwitchDataEngineImageResponse>;
  /** 解绑用户上的用户组 {@link UnbindWorkGroupsFromUserRequest} {@link UnbindWorkGroupsFromUserResponse} */
  UnbindWorkGroupsFromUser(data: UnbindWorkGroupsFromUserRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindWorkGroupsFromUserResponse>;
  /** 解绑数据源与队列 {@link UnboundDatasourceHouseRequest} {@link UnboundDatasourceHouseResponse} */
  UnboundDatasourceHouse(data?: UnboundDatasourceHouseRequest, config?: AxiosRequestConfig): AxiosPromise<UnboundDatasourceHouseResponse>;
  /** 元数据解锁 {@link UnlockMetaDataRequest} {@link UnlockMetaDataResponse} */
  UnlockMetaData(data: UnlockMetaDataRequest, config?: AxiosRequestConfig): AxiosPromise<UnlockMetaDataResponse>;
  /** 更新 API Key 状态 {@link UpdateApiKeyStatusRequest} {@link UpdateApiKeyStatusResponse} */
  UpdateApiKeyStatus(data: UpdateApiKeyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateApiKeyStatusResponse>;
  /** 更新集群组 {@link UpdateClusterGroupRequest} {@link UpdateClusterGroupResponse} */
  UpdateClusterGroup(data: UpdateClusterGroupRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateClusterGroupResponse>;
  /** 更新数据引擎配置 {@link UpdateDataEngineRequest} {@link UpdateDataEngineResponse} */
  UpdateDataEngine(data: UpdateDataEngineRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDataEngineResponse>;
  /** 修改引擎配置 {@link UpdateDataEngineConfigRequest} {@link UpdateDataEngineConfigResponse} */
  UpdateDataEngineConfig(data: UpdateDataEngineConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDataEngineConfigResponse>;
  /** 更新数据脱敏策略 {@link UpdateDataMaskStrategyRequest} {@link UpdateDataMaskStrategyResponse} */
  UpdateDataMaskStrategy(data?: UpdateDataMaskStrategyRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDataMaskStrategyResponse>;
  /** 更新部署配置 {@link UpdateDeploymentRequest} {@link UpdateDeploymentResponse} */
  UpdateDeployment(data: UpdateDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDeploymentResponse>;
  /** 更新标准引擎资源组网络配置信息 {@link UpdateEngineResourceGroupNetworkConfigInfoRequest} {@link UpdateEngineResourceGroupNetworkConfigInfoResponse} */
  UpdateEngineResourceGroupNetworkConfigInfo(data: UpdateEngineResourceGroupNetworkConfigInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateEngineResourceGroupNetworkConfigInfoResponse>;
  /** 更新推理模型 {@link UpdateInferenceModelRequest} {@link UpdateInferenceModelResponse} */
  UpdateInferenceModel(data: UpdateInferenceModelRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateInferenceModelResponse>;
  /** 更新作业配置 {@link UpdateJobSpecRequest} {@link UpdateJobSpecResponse} */
  UpdateJobSpec(data: UpdateJobSpecRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateJobSpecResponse>;
  /** 更新作业配置优先级 {@link UpdateJobSpecPriorityRequest} {@link UpdateJobSpecPriorityResponse} */
  UpdateJobSpecPriority(data: UpdateJobSpecPriorityRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateJobSpecPriorityResponse>;
  /** 更新实验室配置 {@link UpdateLabRequest} {@link UpdateLabResponse} */
  UpdateLab(data: UpdateLabRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateLabResponse>;
  /** 更新网络配置 {@link UpdateNetworkConnectionRequest} {@link UpdateNetworkConnectionResponse} */
  UpdateNetworkConnection(data?: UpdateNetworkConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateNetworkConnectionResponse>;
  /** 更新集群配置 {@link UpdateRayClusterRequest} {@link UpdateRayClusterResponse} */
  UpdateRayCluster(data: UpdateRayClusterRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRayClusterResponse>;
  /** 更新作业优先级 {@link UpdateRayJobPriorityRequest} {@link UpdateRayJobPriorityResponse} */
  UpdateRayJobPriority(data: UpdateRayJobPriorityRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRayJobPriorityResponse>;
  /** 更新资源配置模板 {@link UpdateResourceConfigRequest} {@link UpdateResourceConfigResponse} */
  UpdateResourceConfig(data: UpdateResourceConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateResourceConfigResponse>;
  /** 更新行过滤规则 {@link UpdateRowFilterRequest} {@link UpdateRowFilterResponse} */
  UpdateRowFilter(data: UpdateRowFilterRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRowFilterResponse>;
  /** 更新推理服务的 API-Key 鉴权配置 {@link UpdateServiceAuthConfigRequest} {@link UpdateServiceAuthConfigResponse} */
  UpdateServiceAuthConfig(data: UpdateServiceAuthConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateServiceAuthConfigResponse>;
  /** 更新标准引擎资源组基础信息 {@link UpdateStandardEngineResourceGroupBaseInfoRequest} {@link UpdateStandardEngineResourceGroupBaseInfoResponse} */
  UpdateStandardEngineResourceGroupBaseInfo(data: UpdateStandardEngineResourceGroupBaseInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateStandardEngineResourceGroupBaseInfoResponse>;
  /** 更新标准引擎资源组参数配置信息 {@link UpdateStandardEngineResourceGroupConfigInfoRequest} {@link UpdateStandardEngineResourceGroupConfigInfoResponse} */
  UpdateStandardEngineResourceGroupConfigInfo(data: UpdateStandardEngineResourceGroupConfigInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateStandardEngineResourceGroupConfigInfoResponse>;
  /** 更新标准引擎资源组资源信息 {@link UpdateStandardEngineResourceGroupResourceInfoRequest} {@link UpdateStandardEngineResourceGroupResourceInfoResponse} */
  UpdateStandardEngineResourceGroupResourceInfo(data: UpdateStandardEngineResourceGroupResourceInfoRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateStandardEngineResourceGroupResourceInfoResponse>;
  /** 修改UDF权限 {@link UpdateUDFPolicyRequest} {@link UpdateUDFPolicyResponse} */
  UpdateUDFPolicy(data: UpdateUDFPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateUDFPolicyResponse>;
  /** 修改用户引擎自定义配置 {@link UpdateUserDataEngineConfigRequest} {@link UpdateUserDataEngineConfigResponse} */
  UpdateUserDataEngineConfig(data: UpdateUserDataEngineConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateUserDataEngineConfigResponse>;
  /** 升级引擎镜像 {@link UpgradeDataEngineImageRequest} {@link UpgradeDataEngineImageResponse} */
  UpgradeDataEngineImage(data: UpgradeDataEngineImageRequest, config?: AxiosRequestConfig): AxiosPromise<UpgradeDataEngineImageResponse>;
}

export declare type Versions = ["2021-01-25"];

export default Dlc;
