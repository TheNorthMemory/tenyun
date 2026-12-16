/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 付费信息详情 */
declare interface ChargeAttribute {
  /** 到期时间 */
  CurDeadline?: string;
  /** 付费方式 */
  PayMode?: string;
  /** 自动付费标识：0:默认未设置 1:自动续费 2 不自动续费 */
  AutoRenewFlag?: number;
  /** 资源ID */
  ResourceId?: string;
}

/** 客户侧集群管理节点信息 */
declare interface ClientClusterManagerNodeInfo {
  /** 客户端节点IP */
  NodeIp?: string;
  /** 节点Instance Id */
  NodeInstanceId?: string;
  /** 初始密码 */
  InitialPassword?: string;
  /** 所属集群id */
  ClusterId?: string;
}

/** 客户端节点属性 */
declare interface ClientNodeAttribute {
  /** 客户端节点IP */
  ClientNodeIp?: string;
  /** 客户端节点服务状态, Active(运行中), Adding(添加中), Destroying(销毁中), Down(已停止) */
  Status?: string;
  /** 客户端节点类型，extend(扩展节点)，manager(管理节点) */
  ClientType?: string;
  /** 节点所属vpcid */
  VpcId?: string;
  /** 节点所属子网id */
  SubnetId?: string;
  /** cvmId */
  InstanceId?: string;
  /** 自定义挂载点 */
  MountPoint?: string;
  /** 客户端集群id */
  ClusterId?: string;
  /**  */
  MountPoints?: MountPointEntry[];
}

/** 查询Client Token */
declare interface ClientToken {
  /** 节点 IP */
  NodeIp?: string | null;
  /** 挂载点 */
  LocalDirectory?: string | null;
  /** 可以访问的 GooseFS 目录 */
  GooseFSDirectory?: string | null;
  /** token */
  Token?: string | null;
}

/** 集群基本字段 */
declare interface ClusterInfo {
  /** 集群ID */
  ClusterId?: string;
  /** 集群名 */
  Name?: string;
  /** 子网所在的可用区 */
  Zone?: string;
  /** 集群类型, 可填goosefs */
  Type?: string;
  /** 集群状态 ACTIVE(运行中), CREATING(创建中), DESTROYING(销毁中), FAIL(创建失败),Expanding(扩容中) */
  Status?: string;
  /** vpc ID */
  VpcId?: string;
  /** 子网ID */
  SubnetId?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新属性时间 */
  ModifyTime?: string;
  /** Tag数组 */
  Tag?: Tag[];
  /** 集群版本号 */
  SoftVersion?: string;
  /** 集群部署模式 */
  ClusterDeployType?: string;
  /** 集群容量，master 托管模式时=纳管 worker 容量 */
  DataCapacity?: number;
  /** master 节点数量 */
  MasterNodeCount?: number;
  /** worker 节点数量 */
  WorkerNodeCount?: number;
  /** client 节点数 */
  ClientNodeCount?: number;
  /** 拥有者Uin */
  OwnerUin?: number;
}

/** 客户端集群挂载信息 */
declare interface ClusterMountAttr {
  /** 挂载的文件系统Id */
  StorageFileSystemId?: string;
  /** 客户端集群挂载点。入参是节点的自定义挂载点，出参是集群的默认挂载点 */
  MountPoint?: string | null;
}

/** goosefsx客户端集群信息 */
declare interface CustomerClusterAttr {
  /** 集群id */
  ClusterId?: string;
  /** vpc网络id */
  VpcId?: string;
  /** 子网id */
  SubnetId?: string;
  /** 客户端数量 */
  ClientNum?: number;
  /** 集群名称 */
  ClusterName?: string;
  /** 集群类型：0: 默认集群（文件系统创建时构建，不可销毁）；1: 扩展集群（客户端数量为0时可销毁） */
  ClusterType?: number;
  /** 管理节点信息 */
  ManagerNodes?: ClientClusterManagerNodeInfo[];
  /** 集群状态：0:creating 创建中；1: created 创建完成; 2: deleting 删除中； 3: deleted 删除完成； 4: failed 创建失败 */
  Status?: number;
  /** 客户端集群挂载存储集合 */
  ClusterMountSet?: ClusterMountAttr[];
  /**  */
  Zone?: string;
  /**  */
  MountStorageNum?: number;
  /**  */
  StorageFileSystemId?: string;
}

/** 数据流动任务属性 */
declare interface DataRepositoryTaskAttribute {
  /** 数据流通任务类型, FS_TO_COS(文件系统到COS Bucket),或者Bucket到文件系统(COS_TO_FS) */
  TaskType?: string;
  /** bucket名 */
  Bucket?: string;
  /** bucket路径 */
  TaskPath?: string;
  /** 总的容量(单位Byte) */
  TotalCapacity?: number;
  /** 已完成的数据量(单位Byte) */
  FinishedCapacity?: number;
  /** 任务创建时间 */
  TaskCreateTime?: string;
  /** 任务开始执行时间 */
  TaskStartTime?: string;
  /** 任务结束时间 */
  TaskEndTime?: string | null;
  /** INIT(任务初始化中) RUNNING(任务执行中) SUCCESS(任务已完成) FAIL(任务失败) */
  TaskStatus?: string;
  /** 任务ID */
  TaskId?: string;
  /** 任务名 */
  TaskName?: string;
  /** 任务失败原因 */
  TaskFailMsg?: string;
  /** 总共的文件个数 */
  TotalFileNumber?: number;
  /** 已完成的文件个数 */
  FinishedFileNumber?: number;
  /** 列表地址 */
  TextLocation?: string;
  /** 执行器类型 */
  RepositoryType?: string;
  /** 是否自定义路径 */
  EnableDataFlowSubPath?: boolean;
  /** 自定义路径 */
  DataFlowSubPath?: string;
  /** 是否支持自定义目的路径（沉降表示桶前缀，预热表示本地路径） */
  EnableCustomDestPath?: boolean;
  /** 自定义目的路径（沉降表示桶前缀，预热表示本地路径） */
  CustomDestPath?: string;
  /** 任务路径是否表示绝对路径（暂时仅支持沉降使用） */
  IsTaskPathAbsolute?: boolean;
  /** 任务内容输出桶 */
  OutputBucket?: string | null;
  /** 任务内容输出桶前缀 */
  OutputPrefix?: string | null;
  /** 是否支持自定义数据源路径(暂时仅支持清单过滤使用) */
  EnableCustomSrcPath?: boolean | null;
  /** 自定义数据源路径(暂时仅支持清单过滤使用) */
  CustomSrcPath?: string | null;
  /** 每秒完成文件数（非实时速率）单位：Count */
  FilePerSec?: number;
  /** 每秒完成字节数（非实时速率）单位：B/s */
  BytesPerSec?: number;
}

/** 数据预热任务参数 */
declare interface DistributedLoadAttrs {
  /** 预热类型，枚举值 LoadByPath｜LoadByList */
  LoadType: string;
  /** 是否跳过相同文件，默认为 true */
  SkipIfExists?: boolean;
  /** 预热路径，入参单条挂载路径。入参数LoadType为LoadByPath，该参数不应为空 */
  LoadByPath?: string;
  /** 通过文件列表批量预热，入参为 cos://bucket-appid/ 开头的 COS 路径，且仅支持 txt 格式文件，长度不能超过255个字符。入参数LoadType为LoadByList，该参数不应为空 */
  LoadByList?: string;
  /** 副本数配置，枚举值，可选值 SingleReplica（单副本，默认）｜MaxReplica（最大副本） */
  Replica?: string;
  /** 同步执行元数据预热，并基于预热后的元数据执行 DistributedLoad。默认为 false */
  MetadataSync?: boolean;
}

/** 周期执行启动配置 */
declare interface ExecutePeriodAttribute {
  /** 选择的周期类型枚举值：DAY： 每天执行 WEEK： 每周执行MONTH： 每月执行 */
  PeriodType?: string;
  /** 选择每周执行时必填，需要选择周几,0-6 分别是周日到周六取值范围：[0, 6]默认值：0 */
  StartWeekday?: number;
  /** 选择每月执行时必填，1-28日选择一天取值范围：[1, 28]默认值：1 */
  StartDate?: number;
  /** 周期中的时间点，取值0~59取值范围：[0, 59] */
  StartMinute?: number;
  /** 24小时周期开始的小时数，取值0~23取值范围：[0, 23]默认值：1 */
  StartHour?: number;
}

/** 执行时间 */
declare interface ExecutionPlan {
  /** 执行类型枚举值：scheduled： 指定时间执行periodic： 周期执行 */
  ExecuteMode?: string;
  /** 任务执行时间参数格式：2026-07-23 08:30入参限制：只有立即执行或者指定时间执行时设置，周期执行不需要设置默认值：当前时间 */
  ExecuteAt?: string | null;
  /** 周期执行的时间设置入参限制：选择周期执行时必填 */
  ExecutePeriod?: ExecutePeriodAttribute | null;
  /** 任务等待时间取值范围：[1, 500]单位：H默认值：12任务执行的等待时间，超过时间任务未启动，自动取消 */
  WaitTime?: number;
}

/** 文件系统属性 */
declare interface FSAttribute {
  /** 文件系统类型, 可填goosefs和goosefsx */
  Type?: string;
  /** 文件系统ID */
  FileSystemId?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** GooseFSx文件系统属性 */
  GooseFSxAttribute?: GooseFSxAttribute;
  /** 文件系统状态 ACTIVE(运行中), CREATING(创建中), DESTROYING(销毁中), FAIL(创建失败),EXPANDING(扩容中),PROBING(容灾中) */
  Status?: string;
  /** 文件系统名 */
  Name?: string;
  /** 文件系统备注描述 */
  Description?: string;
  /** vpc ID */
  VpcId?: string;
  /** 子网ID */
  SubnetId?: string;
  /** 子网所在的可用区 */
  Zone?: string;
  /** Tag数组 */
  Tag?: Tag[];
  /** 更新属性时间 */
  ModifyTime?: string;
  /** 文件系统付费信息 */
  ChargeAttribute?: ChargeAttribute;
}

/** Fileset信息 */
declare interface FilesetInfo {
  /** Fileset id */
  FsetId?: string;
  /** Fileset名称 */
  FsetName?: string;
  /** Fileset目录 */
  FsetDir?: string;
  /** Fileset容量配额限定值 */
  QuotaSizeLimit?: string;
  /** 已使用容量配额 */
  QuotaSizeUsed?: string;
  /** 容量配额使用占比 */
  QuotaSizeUsedPercent?: string;
  /** Fileset文件数配额限定值 */
  QuotaFilesLimit?: string;
  /** 已使用文件数配额 */
  QuotaFilesUsed?: string;
  /** 文件数配额使用占比 */
  QuotaFilesUsedPercent?: string;
  /** Fileset审计 */
  AuditState?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** Fileset状态：creating 配置中 active 已生效 modify 修改中 */
  Status?: string;
}

/** GooseFSx文件系统的属性 */
declare interface GooseFSxAttribute {
  /** GooseFSx的型号 */
  Model?: string;
  /** 容量单位是GB, 例如4608(4.5TB) */
  Capacity?: number;
  /** 要关联映射的bucket列表 */
  MappedBucketList?: MappedBucket[];
  /** 客户侧管理节点信息 */
  ClientManagerNodeList?: ClientClusterManagerNodeInfo[];
}

/** GooseFSx创建时候的属性 */
declare interface GooseFSxBuildElement {
  /** GooseFSx的型号 */
  Model: string;
  /** 容量单位是GB, 例如4608(4.5TB) */
  Capacity: number;
  /** 要关联映射的bucket列表 */
  MappedBucketList?: MappedBucket[];
}

/** 添加删除客户端节点列表 */
declare interface LinuxNodeAttribute {
  /** cvmId */
  InstanceId?: string;
  /** 节点所属vpcid */
  VpcId?: string;
  /** 节点所属子网id */
  SubnetId?: string;
  /** linux客户端节点地址 */
  LinuxClientNodeIp?: string;
  /** 自定义挂载点 */
  MountPoint?: string;
}

/** 数据预热任务参数 */
declare interface LoadDataAttrs {
  /** 预热类型，枚举值 LoadByPath｜LoadByList */
  LoadType: string;
  /** 是否跳过相同文件，默认为 true */
  SkipIfExists?: boolean;
  /** 预热路径，入参单条挂载路径。入参数LoadType为LoadByPath，该参数不应为空 */
  LoadByPath?: string;
  /** 通过文件列表批量预热，入参为 cos://bucket-appid/ 开头的 COS 路径，且仅支持 txt 格式文件，长度不能超过255个字符。入参数LoadType为LoadByList，该参数不应为空 */
  LoadByList?: string;
  /** 副本数配置，枚举值，可选值 SingleReplica（单副本，默认）｜MaxReplica（最大副本） */
  Replica?: string;
}

/** 预热任务参数 */
declare interface LoadTaskAttrs {
  /** 预热任务 ID */
  TaskId?: string;
  /** 预热任务类型，枚举值，MetadataLoad｜DistributedLoad */
  TaskType?: string;
  /** 任务描述，支持中文 */
  Description?: string;
  /** 任务优先级，数值越高代表优先级越高，边界值 1-9999，默认值为 1 */
  Priority?: number;
  /** 元数据预热任务参数，用于仅预热元数据时入参。入参数TaskType为MetadataLoad时，该参数不应为空。 */
  MetadataLoadAttrs?: MetadataLoadAttrs;
  /** 数据预热任务参数。入参数TaskType为DistributedLoad时，该参数不应为空。 */
  DistributedLoadAttrs?: DistributedLoadAttrs;
  /** 仅预热数据参数。入参数TaskType为LoadData时，该参数不应为空。 */
  LoadDataAttrs?: LoadDataAttrs;
  /** 将任务执行报告写入 COS 的路径，如果不需要报告则入参空 */
  ReportPath?: string;
  /** 枚举，Completed，Running，Waiting，Cancelled */
  State?: string;
  /** 任务执行信息，打印预热文件成功个数，失败个数，预热耗时信息 */
  TaskMessage?: string;
  /** 预热任务创建时间 */
  CreateTime?: string;
  /** 预热任务变更时间 */
  ModifyTime?: string;
  /** 任务提交账号，子账号或服务角色 ID */
  Requester?: string;
}

/** 创建预热任务 */
declare interface LoadTaskCreationAttrs {
  /** 预热任务类型，枚举值，MetadataLoad｜DistributedLoad。 */
  TaskType: string;
  /** 任务优先级，数值越高代表优先级越高，边界值 1-9999，默认值为 1 */
  Priority?: number;
  /** 任务描述，支持中文 */
  Description?: string;
  /** 元数据预热任务参数，用于仅预热元数据时入参。入参数TaskType为MetadataLoad时，该参数不应为空。 */
  MetadataLoadAttrs?: MetadataLoadAttrs;
  /** 数据预热任务参数。入参数TaskType为DistributedLoad时，该参数不应为空。 */
  DistributedLoadAttrs?: DistributedLoadAttrs;
  /** 将任务执行报告写入 COS 的路径，如果不需要报告则入参空 */
  ReportPath?: string;
  /** 仅预热数据任务参数。入参数TaskType为LoadData时，该参数不应为空。 */
  LoadDataAttrs?: LoadDataAttrs;
}

/** 清单配置 */
declare interface ManifestAttr {
  /** 桶名字 */
  Bucket?: string;
  /** 目录前缀 */
  Prefix?: string;
  /** 文件属性 */
  Attributes?: string[];
  /** 桶所在地域桶所在的地域，可以不填，认为是实例所在地域 */
  Region?: string;
}

/** 关联的对象Bucket, 并将其映射到文件系统某个路径上 */
declare interface MappedBucket {
  /** 对象存储Bucket名 */
  BucketName: string;
  /** 映射到的文件系统路径, 默认为/ */
  FileSystemPath: string;
  /** 数据流动的自动策略, 包含加载与沉降。策略可以是多种的组合按需加载(OnDemandImport)自动加载元数据(AutoImportMeta)自动加载数据(AutoImportData)周期加载(PeriodImport)周期沉降(PeriodExport)立即沉降(ImmediateExport) */
  DataRepositoryTaskAutoStrategy?: string[];
  /** 绑定bucket的数据流动策略ID */
  RuleId?: string;
  /** 规则备注与描述 */
  RuleDescription?: string;
  /** 桶关联状态 0：关联中 1：关联完成 */
  Status?: number;
  /** 是否使用全球加速域名 */
  AccelerateFlag?: boolean;
  /** 桶所在的园区 */
  BucketRegion?: string;
  /** 自定义Endpoint */
  Endpoint?: string;
}

/** 元数据预热参数 */
declare interface MetadataLoadAttrs {
  /** 预热类型，枚举值 LoadByPath｜LoadByList */
  LoadType: string;
  /** 是否跳过相同文件，默认为 true */
  SkipIfExists?: boolean;
  /** 预热路径，入参单条挂载路径，长度不能超过255个字符。入参数LoadType为LoadByPath，该参数不应为空 */
  LoadByPath?: string;
  /** 通过文件列表批量预热，入参为 cos://bucket-appid/ 开头的 COS 路径，且仅支持 txt 格式文件，长度不能超过255个字符。入参数LoadType为LoadByList，该参数不应为空 */
  LoadByList?: string;
}

/** 客户端挂载点 */
declare interface MountPointEntry {
  /**  */
  StorageFileSystemId?: string;
  /**  */
  MountDir?: string;
}

/** Policy扫描规则 */
declare interface PolicyRuleOperator {
  /** 规则名枚举值：CREATION_TIME_DAYS： 创建时间，比较的value 是days，数字整数。判断条件均为与“今天”相差。例如 CREATION_TIME > 5，指的是创建时间-今天大于5天，即5天前（以及更早）创建的文件CHANGE_TIME_DAYS： 元数据修改时间，比较的value 是days，数字整数。判断条件均为与“今天”相差。例如 CHANGE_TIME > 5，指的是元数据修改时间-今天大于5天，即5天前以及更早修改元数据的文件MODIFICATION_TIME_DAYS： 数据修改时间，比较的value 是days，数字整数。判断条件均为与“今天”相差。例如 MODIFICATION_TIME > 5，指的是数据修改时间-今天大于5天，即5天前（以及更早）修改的文件ACCESS_TIME_DAYS： 访问时间，比较的value 是days，数字整数。判断条件均为与“今天”相差。例如 ACCESS_TIME > 5，指的是访问时间-今天大于5天，即5天前（以及更早）访问的文件CREATION_TIME_DATE： 创建时间，比较的value 是date,日期，格式为YYYY-MM-DD。判断条件均为与value对应的日期的对比。例如 CREATION_TIME > 2026-06-01，指的是创建时间晚于2026年6月1日CHANGE_TIME_DATE： 元数据修改时间，比较的value 是date,日期，格式为YYYY-MM-DD。判断条件均为与value对应的日期的对比。例如 CHANGE_TIME > 2026-06-01，指的是元数据修改晚于2026年6月1日MODIFICATION_TIME_DATE： 数据修改时间，比较的value 是date,日期，格式为YYYY-MM-DD。判断条件均为与value对应的日期的对比。例如 MODIFICATION_TIME > 2026-06-01，指的是数据修改时间晚于2026年6月1日ACCESS_TIME_DATE： 访问时间，比较的value 是date,日期，格式为YYYY-MM-DD。判断条件均为与value对应的日期的对比。例如 ACCESS_TIME > 2026-06-01，指的是访问时间晚于2026年6月1日FILE_SIZE： 文件大小，数字，单位byte，整数，0 ～ 64位整数最大值 */
  Key?: string;
  /** 比较关系枚举值：>： 大于>=： 大于等于=： 相等<： 小于<=： 小于等于 */
  Operator?: string;
  /** 比较值如果Key是CREATION_TIME_DAYS、CHANGE_TIME_DAYS、MODIFICATION_TIME_DAYS、ACCESS_TIME_DAYS时，值是整数；如果Key是CREATION_TIME_DATE、CHANGE_TIME_DATE、MODIFICATION_TIME_DATE、ACCESS_TIME_DATE时，值是日期，格式是YYYY-MM-DD；如果Key是FILE_SIZE，值是整数，单位是byte */
  Value?: string;
}

/** 扫描规则信息 */
declare interface PolicyRuleTaskAttribute {
  /** 规则id */
  RuleId?: string;
  /** 规则名称 */
  Name?: string;
  /** 扫描目录 */
  ScanDir?: string;
  /** 执行计划 */
  Execution?: ExecutionPlan;
  /** 扫描规则 */
  PolicyRuleSet?: PolicyRuleOperator[] | null;
  /** 是否输出清单 */
  EnableManifest?: boolean;
  /** 输出清单配置 */
  Manifest?: ManifestAttr | null;
  /** 任务状态枚举值：0： 启用（enable）1： 禁用（disable）默认值：0 */
  Status?: number;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
}

/** 角色凭证 */
declare interface RoleToken {
  /** 角色名 */
  RoleName?: string;
  /** 用于goosefs client/sdk等 */
  Token?: string;
}

/** 扫描规则执行信息 */
declare interface RuleExecuteAttribute {
  /** 执行id */
  RecordId?: string;
  /** 开始执行时间 */
  StartTime?: string;
  /** 执行结束时间 */
  EndTime?: string;
  /** 执行状态枚举值：0： 等待中1： 执行中2： 已完成3： 已跳过默认值：0已跳过是指任务排队超过了任务的等待时间会自动跳过 */
  Status?: number;
  /** 存储量单位：GB默认值：0不足1G按照1G 统计 */
  Capacity?: number;
  /** 文件数 */
  FileCount?: number;
  /** 文件清单路径参数格式：http://xxx/xxx/xx */
  ManifestUrl?: string;
}

/** vpc子网信息 */
declare interface SubnetInfo {
  /** vpc id */
  VpcId: string;
  /** 子网ID */
  SubnetId?: string;
  /** 应用的集群；可以是集群id,也可以是All */
  UsedCluster?: string;
  /** cidr，只有当IsDirectConnect为true时才生效 */
  CIDR?: string;
  /** 是否为专线接入场景 */
  IsDirectConnect?: boolean;
}

/** 文件系统关联的标签 */
declare interface Tag {
  /** 标签键 */
  Key: string;
  /** 标签值 */
  Value: string;
}

/** 用户配额信息 */
declare interface UserQuotaInfo {
  /** 配额id */
  QuotaId?: string;
  /** 配额类型 */
  QuotaType?: string;
  /** 配额对象名称，对应UID/GID的值 */
  QuotaObjectName?: string;
  /** 容量配额限定值 */
  QuotaSizeLimit?: string;
  /** 已使用容量配额 */
  QuotaSizeUsed?: string;
  /** 容量配额使用占比 */
  QuotaSizeUsedPercent?: string;
  /** 文件数配额限定值 */
  QuotaFilesLimit?: string;
  /** 已使用文件数配额 */
  QuotaFilesUsed?: string;
  /** 文件数配额使用占比 */
  QuotaFilesUsedPercent?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 配额状态：creating 配置中 active 已生效 modify 修改中 */
  Status?: string;
}

declare interface AddCrossVpcSubnetSupportForClientNodeRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 子网信息 */
  SubnetInfo: SubnetInfo;
}

declare interface AddCrossVpcSubnetSupportForClientNodeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AttachFileSystemBucketRequest {
  /** 无 */
  FileSystemId: string;
  /** 关联新Bucket */
  Bucket: MappedBucket;
}

declare interface AttachFileSystemBucketResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchAddClientNodesRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 添加客户端节点列表 */
  ClientNodes: LinuxNodeAttribute[];
  /** 是否单集群默认是false */
  SingleClusterFlag?: boolean;
  /** 客户端集群id */
  ClusterId?: string;
}

declare interface BatchAddClientNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchDeleteClientNodesRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 删除的客户端节点列表 */
  ClientNodes: LinuxNodeAttribute[];
  /** 是否单集群，默认是false */
  SingleClusterFlag?: boolean;
  /** 客户端集群id */
  ClusterId?: string;
}

declare interface BatchDeleteClientNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BuildClientNodeMountCommandRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 自定义挂载目录的绝对路径, 如果未指定, 则会使用默认值, 格式/goosefsx/${fs_id}-proxy. 比如/goosefsx/x-c60-a2b3d4-proxy */
  CustomMountDir?: string;
  /** 客户端集群ID */
  ClusterId?: string;
}

declare interface BuildClientNodeMountCommandResponse {
  /** 挂载命令 */
  Command?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BuildCustomerClusterRequest {
  /** 文件系统id */
  FileSystemId?: string;
  /** vpc网络ID */
  VpcId?: string;
  /** 子网id */
  SubnetId?: string;
  /** 集群名称 */
  ClusterName?: string;
  /** 可用区 */
  Zone?: string;
}

declare interface BuildCustomerClusterResponse {
  /** 客户端集群Id */
  ClusterId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelLoadTaskRequest {
  /** 集群 ID */
  ClusterId: string;
  /** 预热任务 ID */
  TaskId: string;
}

declare interface CancelLoadTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelPolicyRuleExecuteRecordRequest {
  /** 规则id */
  RuleId: string;
  /** 文件系统ID */
  FileSystemId: string;
  /** 执行记录id */
  RecordId: string;
}

declare interface CancelPolicyRuleExecuteRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataRepositoryTaskRequest {
  /** 数据流通任务类型, FS_TO_COS(文件系统到COS Bucket),或者COS_TO_FS(COS Bucket到文件系统) */
  TaskType: string;
  /** COS存储桶名 */
  Bucket: string;
  /** 文件系统ID */
  FileSystemId: string;
  /** 对于FS_TO_COS, TaskPath是Bucket映射目录的相对路径, 对于COS_TO_FS是COS上的路径。如果置为空, 则表示全部数据 */
  TaskPath: string;
  /** 任务名称 */
  TaskName: string;
  /** 任务路径是否表示绝对路径（暂时仅支持沉降使用） */
  IsTaskPathAbsolute?: boolean;
  /** 数据流通方式 MSP_AFM 手动加载 RAW_AFM 按需加载 */
  RepositoryType?: string;
  /** 文件列表下载地址，以http开头 */
  TextLocation?: string;
  /** 是否开启自定义路径(暂时仅供预热使用) */
  EnableDataFlowSubPath?: boolean;
  /** 自定义路径(暂时仅供预热使用) */
  DataFlowSubPath?: string;
  /** 是否开启自定义目的路径（预热任务表示本地路径，沉降任务表示COS桶前缀） */
  EnableCustomDestPath?: boolean;
  /** 自定义目的路径（预热任务表示本地路径，沉降任务表示COS桶前缀） */
  CustomDestPath?: string;
  /** 输出的COS桶，用于存放任务执行的相关结果（当前用于存放任务失败时的失败文件列表） */
  OutputBucket?: string;
  /** 输出的COS桶的前缀，用于存放任务执行的相关结果（当前用于存放任务失败时的失败文件列表） */
  OutputPrefix?: string;
  /** 是否支持自定义数据源路径(暂时仅支持清单过滤使用) */
  EnableCustomSrcPath?: boolean;
  /** 自定义数据源路径(暂时仅支持清单过滤使用) */
  CustomSrcPath?: string;
}

declare interface CreateDataRepositoryTaskResponse {
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFileSystemRequest {
  /** 文件系统名 */
  Name: string;
  /** 文件系统备注描述 */
  Description: string;
  /** vpc网络ID */
  VpcId: string;
  /** 子网ID */
  SubnetId: string;
  /** 子网所在的可用区 */
  Zone: string;
  /** 文件系统类型, 可填goosefs和goosefsx */
  Type?: string;
  /** 文件系统关联的tag */
  Tag?: Tag[];
  /** GooseFSx构建时要传递的参数 */
  GooseFSxBuildElements?: GooseFSxBuildElement;
  /** 客户端集群所属的安全组 */
  SecurityGroupId?: string;
  /** 集群ssh通信端口，默认是22 */
  ClusterPort?: number;
}

declare interface CreateFileSystemResponse {
  /** 创建成功返回的文件系统ID： */
  FileSystemId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFilesetRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** Fileset名称 */
  FsetName: string;
  /** Fileset目录 */
  FsetDir: string;
  /** Fileset容量配额（需带单位G） */
  QuotaSizeLimit?: string;
  /** Fileset文件数配额 */
  QuotaFilesLimit?: string;
  /** Fileset文件删除操作审计 */
  AuditState?: string;
}

declare interface CreateFilesetResponse {
  /** Fileset id */
  FsetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLoadTaskRequest {
  /** 集群 ID */
  ClusterId: string;
  /** 创建预热任务参数 */
  LoadTaskCreationAttrs: LoadTaskCreationAttrs;
}

declare interface CreateLoadTaskResponse {
  /** 预热任务 ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePolicyRuleRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 扫描目录 */
  ScanDir: string;
  /** 规则名称 */
  Name: string;
  /** 执行计划 */
  Execution: ExecutionPlan;
  /** 过滤规则 */
  PolicyRuleSet?: PolicyRuleOperator[];
  /** 是否输出清单 */
  EnableManifest?: boolean;
  /** 清单配置 */
  Manifest?: ManifestAttr;
}

declare interface CreatePolicyRuleResponse {
  /** 规则id */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserQuotaRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 配额类型，UID或GID */
  QuotaType: string;
  /** 配额对象名称，对应UID或者GID的值 */
  QuotaObjectName: string;
  /** 容量配额（需带单位G） */
  QuotaSizeLimit?: string;
  /** 文件数配额 */
  QuotaFilesLimit?: string;
}

declare interface CreateUserQuotaResponse {
  /** 配额id */
  QuotaId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCrossVpcSubnetSupportForClientNodeRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 子网信息 */
  SubnetInfo: SubnetInfo;
}

declare interface DeleteCrossVpcSubnetSupportForClientNodeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCustomerClusterRequest {
  /** 文件系统id */
  FileSystemId?: string;
  /** 客户端集群ID */
  ClusterId?: string;
}

declare interface DeleteCustomerClusterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFileSystemRequest {
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface DeleteFileSystemResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFilesetRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** Fileset id */
  FsetId: string;
}

declare interface DeleteFilesetResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePolicyRuleRequest {
  /** 规则id */
  RuleId: string;
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface DeletePolicyRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUserQuotaRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 配额id */
  QuotaId: string;
}

declare interface DeleteUserQuotaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClientNodesRequest {
  /** 文件系统Id */
  FileSystemId: string;
}

declare interface DescribeClientNodesResponse {
  /** 客户端节点数组 */
  ClientNodes: ClientNodeAttribute[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterClientTokenRequest {
  /** 集群ID */
  ClusterId: string;
}

declare interface DescribeClusterClientTokenResponse {
  /** 客户端凭证 */
  ClientTokens?: ClientToken[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterRoleTokenRequest {
  /** 集群ID */
  ClusterId: string;
  /** 角色名 */
  RoleName: string;
}

declare interface DescribeClusterRoleTokenResponse {
  /** 角色凭证 */
  RoleTokens?: RoleToken[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomerClusterRequest {
  /** 文件系统id */
  FileSystemId?: string;
}

declare interface DescribeCustomerClusterResponse {
  /** 客户端集群列表 */
  ClusterSet?: CustomerClusterAttr[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataRepositoryTaskStatusRequest {
  /** task id */
  TaskId: string;
  /** file system id */
  FileSystemId: string;
}

declare interface DescribeDataRepositoryTaskStatusResponse {
  /** 任务id */
  TaskId?: string;
  /** 任务状态 0(初始化中), 1(运行中), 2(已完成), 3(任务失败) */
  Status?: number;
  /** 已完成的文件数量 */
  FinishedFileNumber?: number;
  /** 已完成的数据量 */
  FinishedCapacity?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataRepositoryTasksRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 偏移量 */
  Offset: number;
  /** 最大返回数量 */
  Limit: number;
}

declare interface DescribeDataRepositoryTasksResponse {
  /** 数据流动任务列表 */
  DataRepositoryTaskList?: DataRepositoryTaskAttribute[];
  /** 任务总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFileSystemBucketsRequest {
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface DescribeFileSystemBucketsResponse {
  /** bucket列表 */
  BucketList?: MappedBucket[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFileSystemsRequest {
  /** 偏移量 */
  Offset: number;
  /** 每页的数量 */
  Limit: number;
}

declare interface DescribeFileSystemsResponse {
  /** 文件系统列表 */
  FSAttributeList?: FSAttribute[];
  /** 总共的文件系统数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFilesetGeneralConfigRequest {
  /** 文件系统id */
  FileSystemId: string;
}

declare interface DescribeFilesetGeneralConfigResponse {
  /** 配额对root用户生效 */
  EnforceQuotaOnRoot?: string;
  /** 配置状态 */
  Status?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFilesetsRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** FsetId列表 */
  FilesetIds?: string[];
  /** FsetDir列表 */
  FilesetDirs?: string[];
}

declare interface DescribeFilesetsResponse {
  /** Fileset列表 */
  FilesetList?: FilesetInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLoadTaskRequest {
  /** 集群 ID */
  ClusterId: string;
  /** 预热任务 ID */
  TaskId: string;
}

declare interface DescribeLoadTaskResponse {
  /** 预热任务参数 */
  LoadTaskAttrs?: LoadTaskAttrs;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePolicyRuleExecuteRecordRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 偏移量 */
  Offset: number;
  /** 最大返回数量 */
  Limit: number;
  /** 规则id */
  RuleId?: string;
}

declare interface DescribePolicyRuleExecuteRecordResponse {
  /** 执行记录详情 */
  RuleExecuteList?: RuleExecuteAttribute[];
  /** 任务总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePolicyRuleRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 偏移量 */
  Offset: number;
  /** 最大返回数量 */
  Limit: number;
}

declare interface DescribePolicyRuleResponse {
  /** 规则任务详情 */
  PolicyRuleTaskList?: PolicyRuleTaskAttribute[];
  /** 任务总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserQuotaRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** QuotaId列表 */
  QuotaIds?: string[];
  /** 配额类型 */
  QuotaType?: string;
  /** 配额对象名称列表 */
  QuotaObjectNames?: string[];
}

declare interface DescribeUserQuotaResponse {
  /** 配额信息列表 */
  QuotaList?: UserQuotaInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetachFileSystemBucketRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 要解绑的Bucket名 */
  BucketName: string;
}

declare interface DetachFileSystemBucketResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisablePolicyRuleRequest {
  /** 规则ID */
  RuleId: string;
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface DisablePolicyRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnablePolicyRuleRequest {
  /** 规则ID */
  RuleId: string;
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface EnablePolicyRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExpandCapacityRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 新增扩容的系统容量(单位 GiB) */
  ExpandedCapacity: number;
  /** 容量修改类型：add/sub */
  ModifyType?: string;
  /** 是否是快速扩容,只针对部分model有效 */
  RapidExpansion?: boolean;
}

declare interface ExpandCapacityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListClustersRequest {
  /** 偏移量 */
  Offset: number;
  /** 每页的数量 */
  Limit: number;
}

declare interface ListClustersResponse {
  /** 总共的文件系统数量 */
  TotalCount?: number;
  /** 集群基本字段列表 */
  ClusterInfoList?: ClusterInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListLoadTasksRequest {
  /** 集群 ID */
  ClusterId: string;
  /** 偏移量 */
  Offset: number;
  /** 偏移量 */
  Limit: number;
  /** 任务创建起始时间戳，默认为3天前：当前时间戳-86400*3 */
  StartTimestamp?: number;
  /** 任务变更时间戳 */
  EndTimestamp?: number;
  /** 筛选任务状态，枚举Waiting,Running,Canceled,Completed。默认返回所有任务 */
  State?: string;
  /** 筛选优先级任务，默认返回所有任务 */
  Priority?: number;
}

declare interface ListLoadTasksResponse {
  /** 预热任务参数 */
  LoadTaskList?: LoadTaskAttrs[];
  /** 任务数总量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDataRepositoryBandwidthRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 带宽, 单位MB/S */
  Bandwidth: number;
}

declare interface ModifyDataRepositoryBandwidthResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDataRepositoryTaskStatusRequest {
  /** 文件系统ID */
  FileSystemId: string;
  /** 数据流动任务ID */
  TaskId: string;
  /** 修改数据流动任务目标状态对应的类型，仅支持任务暂停和恢复（暂停对应pause，恢复对应resume）枚举值：pause： 暂停resume： 恢复 */
  ModifyType: string;
}

declare interface ModifyDataRepositoryTaskStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MountMultipleStorageFileSystemRequest {
  /** 客户端集群所属的文件系统id */
  FileSystemId?: string;
  /** 客户端集群Id */
  CustomerClusterId?: string;
  /** 挂载的存储集群的id */
  StorageFileSystemId?: string;
}

declare interface MountMultipleStorageFileSystemResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryClientNodeMountCommandRequest {
  /** 客户端集群ID */
  ClusterId?: string;
  /** 集群挂载信息 */
  ClusterMountInfo?: ClusterMountAttr[];
  /** 文件系统id */
  FileSystemId?: string;
}

declare interface QueryClientNodeMountCommandResponse {
  /** 挂载命令 */
  Command?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryCrossVpcSubnetSupportForClientNodeRequest {
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface QueryCrossVpcSubnetSupportForClientNodeResponse {
  /** 支持的子网信息集合 */
  SubnetInfoCollection?: SubnetInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryDataRepositoryBandwidthRequest {
  /** 文件系统ID */
  FileSystemId: string;
}

declare interface QueryDataRepositoryBandwidthResponse {
  /** 数据流动带宽, 单位MB/s */
  Bandwidth?: number;
  /** 带宽状态。1:待扩容;2:运行中;3:扩容中 */
  BandwidthStatus?: number;
  /** 能设置的最小带宽, 单位MB/s */
  MinBandwidth?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFilesetGeneralConfigRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 配额对root用户生效 */
  EnforceQuotaOnRoot?: string;
}

declare interface UpdateFilesetGeneralConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFilesetRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** Fileset id */
  FsetId: string;
  /** 容量配额限定值 */
  QuotaSizeLimit?: string;
  /** 文件数配额限定值 */
  QuotaFilesLimit?: string;
  /** Fileset文件删除操作审计 */
  AuditState?: string;
}

declare interface UpdateFilesetResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateLoadTaskPriorityRequest {
  /** 集群 ID */
  ClusterId: string;
  /** 预热任务 ID */
  TaskId: string;
  /** 任务优先级，数值越高代表优先级越高，边界值 1-9999，默认值为 1 */
  Priority: number;
}

declare interface UpdateLoadTaskPriorityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateUserQuotaRequest {
  /** 文件系统id */
  FileSystemId: string;
  /** 配额id */
  QuotaId: string;
  /** 容量配额限定值 */
  QuotaSizeLimit?: string;
  /** 文件数配额限定值 */
  QuotaFilesLimit?: string;
}

declare interface UpdateUserQuotaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Goosefs 数据加速器 GooseFS} */
declare interface Goosefs {
  (): Versions;
  /** 为客户端节点添加跨vpc或子网访问能力 {@link AddCrossVpcSubnetSupportForClientNodeRequest} {@link AddCrossVpcSubnetSupportForClientNodeResponse} */
  AddCrossVpcSubnetSupportForClientNode(data: AddCrossVpcSubnetSupportForClientNodeRequest, config?: AxiosRequestConfig): AxiosPromise<AddCrossVpcSubnetSupportForClientNodeResponse>;
  /** 为文件系统关联Bucket {@link AttachFileSystemBucketRequest} {@link AttachFileSystemBucketResponse} */
  AttachFileSystemBucket(data: AttachFileSystemBucketRequest, config?: AxiosRequestConfig): AxiosPromise<AttachFileSystemBucketResponse>;
  /** 批量添加客户端节点 {@link BatchAddClientNodesRequest} {@link BatchAddClientNodesResponse} */
  BatchAddClientNodes(data: BatchAddClientNodesRequest, config?: AxiosRequestConfig): AxiosPromise<BatchAddClientNodesResponse>;
  /** 批量删除客户端节点 {@link BatchDeleteClientNodesRequest} {@link BatchDeleteClientNodesResponse} */
  BatchDeleteClientNodes(data: BatchDeleteClientNodesRequest, config?: AxiosRequestConfig): AxiosPromise<BatchDeleteClientNodesResponse>;
  /** 生成客户端节点的挂载命令 {@link BuildClientNodeMountCommandRequest} {@link BuildClientNodeMountCommandResponse} */
  BuildClientNodeMountCommand(data: BuildClientNodeMountCommandRequest, config?: AxiosRequestConfig): AxiosPromise<BuildClientNodeMountCommandResponse>;
  /** 创建客户端集群 {@link BuildCustomerClusterRequest} {@link BuildCustomerClusterResponse} */
  BuildCustomerCluster(data?: BuildCustomerClusterRequest, config?: AxiosRequestConfig): AxiosPromise<BuildCustomerClusterResponse>;
  /** 取消 GooseFS 预热任务 {@link CancelLoadTaskRequest} {@link CancelLoadTaskResponse} */
  CancelLoadTask(data: CancelLoadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CancelLoadTaskResponse>;
  /** 取消正在执行扫描的任务 {@link CancelPolicyRuleExecuteRecordRequest} {@link CancelPolicyRuleExecuteRecordResponse} */
  CancelPolicyRuleExecuteRecord(data: CancelPolicyRuleExecuteRecordRequest, config?: AxiosRequestConfig): AxiosPromise<CancelPolicyRuleExecuteRecordResponse>;
  /** 创建数据流动任务 {@link CreateDataRepositoryTaskRequest} {@link CreateDataRepositoryTaskResponse} */
  CreateDataRepositoryTask(data: CreateDataRepositoryTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataRepositoryTaskResponse>;
  /** 创建文件系统 {@link CreateFileSystemRequest} {@link CreateFileSystemResponse} */
  CreateFileSystem(data: CreateFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFileSystemResponse>;
  /** 创建Fileset {@link CreateFilesetRequest} {@link CreateFilesetResponse} */
  CreateFileset(data: CreateFilesetRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFilesetResponse>;
  /** 创建 GooseFS 预热任务 {@link CreateLoadTaskRequest} {@link CreateLoadTaskResponse} */
  CreateLoadTask(data: CreateLoadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLoadTaskResponse>;
  /** 创建扫描规则 {@link CreatePolicyRuleRequest} {@link CreatePolicyRuleResponse} */
  CreatePolicyRule(data: CreatePolicyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePolicyRuleResponse>;
  /** 创建用户配额 {@link CreateUserQuotaRequest} {@link CreateUserQuotaResponse} */
  CreateUserQuota(data: CreateUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserQuotaResponse>;
  /** 为客户端节点删除跨vpc子网访问能力 {@link DeleteCrossVpcSubnetSupportForClientNodeRequest} {@link DeleteCrossVpcSubnetSupportForClientNodeResponse} */
  DeleteCrossVpcSubnetSupportForClientNode(data: DeleteCrossVpcSubnetSupportForClientNodeRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCrossVpcSubnetSupportForClientNodeResponse>;
  /** 删除客户端集群 {@link DeleteCustomerClusterRequest} {@link DeleteCustomerClusterResponse} */
  DeleteCustomerCluster(data?: DeleteCustomerClusterRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCustomerClusterResponse>;
  /** 删除文件系统 {@link DeleteFileSystemRequest} {@link DeleteFileSystemResponse} */
  DeleteFileSystem(data: DeleteFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFileSystemResponse>;
  /** 删除Fileset {@link DeleteFilesetRequest} {@link DeleteFilesetResponse} */
  DeleteFileset(data: DeleteFilesetRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFilesetResponse>;
  /** 删除扫描规则 {@link DeletePolicyRuleRequest} {@link DeletePolicyRuleResponse} */
  DeletePolicyRule(data: DeletePolicyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePolicyRuleResponse>;
  /** 删除用户配额 {@link DeleteUserQuotaRequest} {@link DeleteUserQuotaResponse} */
  DeleteUserQuota(data: DeleteUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUserQuotaResponse>;
  /** 列出集群中所有的客户端节点 {@link DescribeClientNodesRequest} {@link DescribeClientNodesResponse} */
  DescribeClientNodes(data: DescribeClientNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClientNodesResponse>;
  /** 查询GooseFS集群客户端凭证 {@link DescribeClusterClientTokenRequest} {@link DescribeClusterClientTokenResponse} */
  DescribeClusterClientToken(data: DescribeClusterClientTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterClientTokenResponse>;
  /** 查询GooseFS集群角色凭证 {@link DescribeClusterRoleTokenRequest} {@link DescribeClusterRoleTokenResponse} */
  DescribeClusterRoleToken(data: DescribeClusterRoleTokenRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterRoleTokenResponse>;
  /** 查询客户端集群 {@link DescribeCustomerClusterRequest} {@link DescribeCustomerClusterResponse} */
  DescribeCustomerCluster(data?: DescribeCustomerClusterRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomerClusterResponse>;
  /** 获取数据流动任务实时状态 {@link DescribeDataRepositoryTaskStatusRequest} {@link DescribeDataRepositoryTaskStatusResponse} */
  DescribeDataRepositoryTaskStatus(data: DescribeDataRepositoryTaskStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataRepositoryTaskStatusResponse>;
  /** 列出数据流动任务 {@link DescribeDataRepositoryTasksRequest} {@link DescribeDataRepositoryTasksResponse} */
  DescribeDataRepositoryTasks(data: DescribeDataRepositoryTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataRepositoryTasksResponse>;
  /** 罗列文件系统关联的Bucket映射 {@link DescribeFileSystemBucketsRequest} {@link DescribeFileSystemBucketsResponse} */
  DescribeFileSystemBuckets(data: DescribeFileSystemBucketsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFileSystemBucketsResponse>;
  /** 列出文件系统 {@link DescribeFileSystemsRequest} {@link DescribeFileSystemsResponse} */
  DescribeFileSystems(data: DescribeFileSystemsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFileSystemsResponse>;
  /** 查询Fileset通用配置 {@link DescribeFilesetGeneralConfigRequest} {@link DescribeFilesetGeneralConfigResponse} */
  DescribeFilesetGeneralConfig(data: DescribeFilesetGeneralConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFilesetGeneralConfigResponse>;
  /** 查询Fileset列表 {@link DescribeFilesetsRequest} {@link DescribeFilesetsResponse} */
  DescribeFilesets(data: DescribeFilesetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFilesetsResponse>;
  /** 查询 GooseFS 预热任务 {@link DescribeLoadTaskRequest} {@link DescribeLoadTaskResponse} */
  DescribeLoadTask(data: DescribeLoadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLoadTaskResponse>;
  /** 列出扫描规则 {@link DescribePolicyRuleRequest} {@link DescribePolicyRuleResponse} */
  DescribePolicyRule(data: DescribePolicyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePolicyRuleResponse>;
  /** 列出扫描规则执行记录 {@link DescribePolicyRuleExecuteRecordRequest} {@link DescribePolicyRuleExecuteRecordResponse} */
  DescribePolicyRuleExecuteRecord(data: DescribePolicyRuleExecuteRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePolicyRuleExecuteRecordResponse>;
  /** 查询用户配额 {@link DescribeUserQuotaRequest} {@link DescribeUserQuotaResponse} */
  DescribeUserQuota(data: DescribeUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserQuotaResponse>;
  /** 解绑文件系统与Bucket的映射 {@link DetachFileSystemBucketRequest} {@link DetachFileSystemBucketResponse} */
  DetachFileSystemBucket(data: DetachFileSystemBucketRequest, config?: AxiosRequestConfig): AxiosPromise<DetachFileSystemBucketResponse>;
  /** 禁用扫描规则 {@link DisablePolicyRuleRequest} {@link DisablePolicyRuleResponse} */
  DisablePolicyRule(data: DisablePolicyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DisablePolicyRuleResponse>;
  /** 启用扫描规则 {@link EnablePolicyRuleRequest} {@link EnablePolicyRuleResponse} */
  EnablePolicyRule(data: EnablePolicyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<EnablePolicyRuleResponse>;
  /** 扩展文件系统容量 {@link ExpandCapacityRequest} {@link ExpandCapacityResponse} */
  ExpandCapacity(data: ExpandCapacityRequest, config?: AxiosRequestConfig): AxiosPromise<ExpandCapacityResponse>;
  /** 列出 GooseFS 集群 {@link ListClustersRequest} {@link ListClustersResponse} */
  ListClusters(data: ListClustersRequest, config?: AxiosRequestConfig): AxiosPromise<ListClustersResponse>;
  /** 列出 GooseFS 预热任务 {@link ListLoadTasksRequest} {@link ListLoadTasksResponse} */
  ListLoadTasks(data: ListLoadTasksRequest, config?: AxiosRequestConfig): AxiosPromise<ListLoadTasksResponse>;
  /** 修改数据流动带宽 {@link ModifyDataRepositoryBandwidthRequest} {@link ModifyDataRepositoryBandwidthResponse} */
  ModifyDataRepositoryBandwidth(data: ModifyDataRepositoryBandwidthRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDataRepositoryBandwidthResponse>;
  /** 修改数据流动任务的状态 {@link ModifyDataRepositoryTaskStatusRequest} {@link ModifyDataRepositoryTaskStatusResponse} */
  ModifyDataRepositoryTaskStatus(data: ModifyDataRepositoryTaskStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDataRepositoryTaskStatusResponse>;
  /** 挂载多个存储集群 {@link MountMultipleStorageFileSystemRequest} {@link MountMultipleStorageFileSystemResponse} */
  MountMultipleStorageFileSystem(data?: MountMultipleStorageFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<MountMultipleStorageFileSystemResponse>;
  /** 查询生成客户端节点的挂载命令 {@link QueryClientNodeMountCommandRequest} {@link QueryClientNodeMountCommandResponse} */
  QueryClientNodeMountCommand(data?: QueryClientNodeMountCommandRequest, config?: AxiosRequestConfig): AxiosPromise<QueryClientNodeMountCommandResponse>;
  /** 查询客户端节点跨vpc子网访问能力 {@link QueryCrossVpcSubnetSupportForClientNodeRequest} {@link QueryCrossVpcSubnetSupportForClientNodeResponse} */
  QueryCrossVpcSubnetSupportForClientNode(data: QueryCrossVpcSubnetSupportForClientNodeRequest, config?: AxiosRequestConfig): AxiosPromise<QueryCrossVpcSubnetSupportForClientNodeResponse>;
  /** 查询数据流动带宽 {@link QueryDataRepositoryBandwidthRequest} {@link QueryDataRepositoryBandwidthResponse} */
  QueryDataRepositoryBandwidth(data: QueryDataRepositoryBandwidthRequest, config?: AxiosRequestConfig): AxiosPromise<QueryDataRepositoryBandwidthResponse>;
  /** 修改Fileset {@link UpdateFilesetRequest} {@link UpdateFilesetResponse} */
  UpdateFileset(data: UpdateFilesetRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFilesetResponse>;
  /** 修改Fileset通用配置 {@link UpdateFilesetGeneralConfigRequest} {@link UpdateFilesetGeneralConfigResponse} */
  UpdateFilesetGeneralConfig(data: UpdateFilesetGeneralConfigRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFilesetGeneralConfigResponse>;
  /** 变更 GooseFS 预热任务优先级 {@link UpdateLoadTaskPriorityRequest} {@link UpdateLoadTaskPriorityResponse} */
  UpdateLoadTaskPriority(data: UpdateLoadTaskPriorityRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateLoadTaskPriorityResponse>;
  /** 修改用户配额 {@link UpdateUserQuotaRequest} {@link UpdateUserQuotaResponse} */
  UpdateUserQuota(data: UpdateUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateUserQuotaResponse>;
}

export declare type Versions = ["2022-05-19"];

export default Goosefs;
