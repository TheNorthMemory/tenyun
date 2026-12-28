/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 自动删除策略配置信息 */
declare interface AutoDeletePolicy {
  /** 策略 ID */
  PolicyId?: string;
  /** 文件系统Id */
  FileSystemId?: string;
  /** 自动清理策略名称 */
  PolicyName?: string;
  /** 待清理的路径 */
  Paths?: string[];
  /** 自动清理策略状态枚举值：enabling： 启用中enabled： 已启用disabling： 禁用中disabed： 已禁用deleting： 删除中failed： 失败creating： 创建中updating： 修改中 */
  Status?: string;
  /** 清理策略创建时间参数格式：YYYY-MM-DD hh:mm:ss */
  CreateTime?: string;
  /** 策略更新时间参数格式：YYYY-MM-DD hh:mm:ss */
  UpdateTime?: string;
  /** 策略所属地域 */
  Region?: string;
  /** 错误信息 */
  ErrMsg?: string;
}

/** 自动扩容规则 */
declare interface AutoScaleUpRule {
  /** 自动扩容策略开启，关闭 */
  Status?: string;
  /** 集群用量占比，到达这个值后开始扩容,范围[10-90] */
  ScaleThreshold?: number;
  /** 扩容后使用量跟集群总量比例,范围[10-90] */
  TargetThreshold?: number;
}

/** 快照策略信息 */
declare interface AutoSnapshotPolicyInfo {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 快照策略名称 */
  PolicyName?: string;
  /** 快照策略创建时间 */
  CreationTime?: string;
  /** 关联的文件系统个数 */
  FileSystemNums?: number;
  /** 快照定期备份在一星期哪一天，该参数与DayOfMonth,IntervalDays互斥 */
  DayOfWeek?: string;
  /** 快照定期备份在一天的哪一小时 */
  Hour?: string;
  /** 是否激活定期快照功能,1代表已激活，0代表未激活 */
  IsActivated?: number;
  /** 下一次触发快照时间 */
  NextActiveTime?: string;
  /** 快照策略状态，available代表快照策略状态正常。这里只有一种状态 */
  Status?: string;
  /** 账号ID */
  AppId?: number;
  /** 保留时间 */
  AliveDays?: number;
  /** 地域 */
  RegionName?: string;
  /** 文件系统信息 */
  FileSystems?: FileSystemByPolicy[];
  /** 快照定期备份在一个月的某个时间；该参数与DayOfWeek,IntervalDays互斥 */
  DayOfMonth?: string | null;
  /** 快照定期间隔天数，1-365 天；该参数与DayOfMonth,DayOfWeek互斥 */
  IntervalDays?: number | null;
  /** 跨地域复制的快照保留时间，单位天 */
  CrossRegionsAliveDays?: number;
  /** 快照策略标签 */
  Tags?: TagInfo[];
}

/** 版本控制-协议详情 */
declare interface AvailableProtoStatus {
  /** 售卖状态。可选值有 sale_out 售罄、saling可售、no_saling不可销售 */
  SaleStatus?: string;
  /** 协议类型。可选值有 NFS、CIFS、TURBO */
  Protocol?: string;
}

/** 版本控制-区域数组 */
declare interface AvailableRegion {
  /** 区域名称，如“ap-beijing” */
  Region?: string;
  /** 区域名称，如“bj” */
  RegionName?: string;
  /** 区域可用情况，当区域内至少有一个可用区处于可售状态时，取值为AVAILABLE，否则为UNAVAILABLE */
  RegionStatus?: string;
  /** 可用区数组 */
  Zones?: AvailableZone[];
  /** 区域中文名称，如“广州” */
  RegionCnName?: string;
}

/** 版本控制-类型数组 */
declare interface AvailableType {
  /** 协议与售卖详情 */
  Protocols?: AvailableProtoStatus[];
  /** 存储类型。返回值中 SD 为通用标准型存储， HP为通用性能型存储， TB为Turbo标准型， TP 为Turbo性能型。 */
  Type?: string;
  /** 是否支持预付费。返回值中 true 为支持、false 为不支持 */
  Prepayment?: boolean;
  /** 文件系统版本枚举值：v1.5： 通用系列v3.1： 通用系列（增强型）v4.0： Turbo系列 */
  Version?: string;
}

/** 版本控制-可用区数组 */
declare interface AvailableZone {
  /** 可用区名称 */
  Zone?: string;
  /** 可用区ID */
  ZoneId?: number;
  /** 可用区中文名称 */
  ZoneCnName?: string;
  /** Type数组 */
  Types?: AvailableType[];
  /** 可用区中英文名称 */
  ZoneName?: string;
}

/** 对象存储桶 */
declare interface BucketInfo {
  /** 桶名称 */
  Name?: string;
  /** 桶所在地域 */
  Region?: string | null;
}

/** CFS文件系统访问凭证绑定的文件系统列表 */
declare interface CFSCertBindFileSystems {
  /** 文件系统ID */
  FileSystemId?: string | null;
  /** 文件系统访问凭证状态 */
  Status?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
}

/** CFS文件系统访问凭证列表 */
declare interface CFSCerts {
  /** 访问凭证ID */
  CertId?: string | null;
  /** 访问凭证描述 */
  CertDesc?: string | null;
  /** 访问凭证状态:ActivatingActivatedDeactivatingDeactivatedDeletingDeletedUnknown */
  Status?: string | null;
  /** 访问凭证创建人 */
  OperatorUin?: string | null;
  /** 访问凭证Hash */
  CertHash?: string | null;
  /** 创建时间 */
  CreateTime?: string | null;
  /** 更新时间 */
  UpdateTime?: string | null;
  /** 访问凭证绑定的文件系统列表 */
  BindFileSystems?: CFSCertBindFileSystems[] | null;
  /** 访问凭证类型 */
  Type?: string;
}

/** 有规则冲突时返回的已有冲突规则信息列表 */
declare interface CheckResult {
  /** 生命周期管理策略ID */
  LifecyclePolicyID: string;
  /** 文件系统ID */
  FileSystemId: string;
  /** 目录绝对路径 */
  Path: string;
  /** 生命周期管理策略关联的管理规则列表 */
  LifecycleRules: LifecycleRule[];
  /** 目标路径 */
  TargetPath: string;
}

/** 数据流动信息 */
declare interface DataFlowInfo {
  /** 数据流动管理 ID */
  DataFlowId?: string;
  /** 数据流动名称 */
  DataFlowName?: string;
  /** 源端数据类型 */
  SourceStorageType?: string;
  /** 源端存储地址 */
  SourceStorageAddress?: string;
  /** 源端路径 */
  SourcePath?: string;
  /** 设置数据流动时指定的文件系统内目标路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。示例：若挂载的是CFS根目录 /，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/subdir/test1/test2 */
  TargetPath?: string;
  /** available：已生效pending：配置中unavailable：失效deleting：删除中 */
  Status?: string;
  /** 创建时间 */
  CreationTime?: string;
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 0：不开启自动更新1：开启自动更新 */
  AutoRefresh?: number;
  /** KafkaConsumer 消费时使用的Topic参数 */
  UserKafkaTopic?: string;
  /** 服务地址 */
  ServerAddr?: string;
  /** Kafka消费用户名 */
  UserName?: string;
  /** 自动刷新的状态，available：已生效pending：配置中unavailable：失效 */
  AutoRefreshStatus?: string;
  /** 自动刷新开启时间 */
  AutoRefreshTime?: string;
}

/** 数据检索信息 */
declare interface DataRetrievalInfo {
  /** 数据检索策略名称 */
  DataRetrievalName?: string;
  /** 迁移任务id示例值：migrate-001 */
  DataRetrievalId?: string;
  /** 文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取示例值：cfs-xxxxxx */
  FileSystemId?: string;
  /** 聚合检索条件 */
  CompoundCondition?: string;
  /** 创建时间示例值：2023-01-09 15:03:57 */
  CreateTime?: string;
  /** 数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一 */
  DayOfWeek?: string;
  /** 数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一 */
  DayOfMonth?: string;
  /** 重复时间点,0-23，小时 */
  Hour?: string;
  /** 列表检索条件 */
  QueryCondition?: string;
  /** 修改时间参数格式：2023-01-10 15:03:57 */
  UpdateTime?: string;
}

/** 数据检索任务信息 */
declare interface DataRetrievalTaskInfo {
  /** 数据检索任务ID示例值：dataretrievaltask-123456 */
  DataRetrievalTaskID?: string;
  /** 迁移任务id示例值：migrate-001 */
  DataRetrievalId?: string;
  /** 文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取示例值：cfs-xxxxxx */
  FileSystemId?: string;
  /** 聚合检索条件示例值：from entries|where size >4096 */
  CompoundCondition?: string;
  /** 列表检索条件 */
  QueryCondition?: string;
  /** 创建时间示例值：2023-01-09 15:03:57 */
  CreateTime?: string;
  /** 任务状态已完成：completed排队中：waiting进行中：running失败：failed */
  State?: string;
  /** 文件数量示例：1000 */
  FileNum?: number;
  /** 目录数量示例：1000 */
  DirNum?: number;
  /** 总文件大小，单位KiB示例：1024 */
  Size?: number;
  /** 文件清单下载地址示例值：https://xx-12345.cos.ap-shanghai.myqcloud.com/list.csv */
  FileList?: string;
  /** 检索错误提示。默认：Null，当Status为failed时，将提示信息展示给用户。 */
  ErrorInfo?: string;
}

/** 购买完额外性能之后的值 */
declare interface ExstraPerformanceInfo {
  /** fixed: 最终值固定 */
  Type?: string;
  /** 额外购买的CFS性能值，单位MB/s。 */
  Performance?: number;
}

/** 绑定快照策略的文件系统信息 */
declare interface FileSystemByPolicy {
  /** 文件系统名称 */
  CreationToken?: string;
  /** 文件系统ID */
  FileSystemId?: string;
  /** 文件系统大小，单位Byte */
  SizeByte?: number;
  /** 存储类型，HP：通用性能型；SD：通用标准型；TP:turbo性能型；TB：turbo标准型；THP：吞吐型 */
  StorageType?: string;
  /** 快照总大小，单位GiB */
  TotalSnapshotSize?: number;
  /** 文件系统创建时间 */
  CreationTime?: string;
  /** 文件系统所在区ID */
  ZoneId?: number;
}

/** 文件系统客户端信息 */
declare interface FileSystemClient {
  /** 文件系统IP地址 */
  CfsVip?: string;
  /** 客户端IP地址 */
  ClientIp?: string;
  /** 文件系统所属VPCID */
  VpcId?: string;
  /** 可用区名称，例如ap-beijing-1，参考[简介](https://cloud.tencent.com/document/api/582/38144)文档中的地域与可用区列表 */
  Zone?: string;
  /** 可用区中文名称 */
  ZoneName?: string;
  /** 该文件系统被挂载到客户端上的路径信息 */
  MountDirectory?: string;
}

/** 文件系统基本信息 */
declare interface FileSystemInfo {
  /** 创建时间 */
  CreationTime?: string;
  /** 用户自定义名称 */
  CreationToken?: string;
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 文件系统状态。取值范围：creating:创建中mounting:挂载中create_failed:创建失败available:可使用unserviced:停服中upgrading:升级中 */
  LifeCycleState?: string;
  /** 文件系统已使用容量。单位：Byte */
  SizeByte?: number;
  /** 文件系统空间限制。单位:GiB */
  SizeLimit?: number;
  /** 区域 ID */
  ZoneId?: number;
  /** 区域名称 */
  Zone?: string;
  /** 文件系统协议类型, 支持 NFS,CIFS,TURBO */
  Protocol?: string;
  /** 存储类型，HP：通用性能型；SD：通用标准型；TP:turbo性能型；TB：turbo标准型；THP：吞吐型 */
  StorageType?: string;
  /** 文件系统绑定的预付费存储包 */
  StorageResourcePkg?: string;
  /** 文件系统绑定的预付费带宽包（暂未支持） */
  BandwidthResourcePkg?: string;
  /** 文件系统绑定权限组信息 */
  PGroup?: PGroup;
  /** 用户自定义名称 */
  FsName?: string;
  /** 文件系统是否加密,true：代表加密，false：非加密 */
  Encrypted?: boolean;
  /** 加密所使用的密钥，可以为密钥的 ID 或者 ARN */
  KmsKeyId?: string;
  /** 应用ID */
  AppId?: number;
  /** 文件系统吞吐上限，吞吐上限是根据文件系统当前已使用存储量、绑定的存储资源包以及吞吐资源包一同确定. 单位MiB/s */
  BandwidthLimit?: number;
  /** 文件系统关联的快照策略 */
  AutoSnapshotPolicyId?: string;
  /** 文件系统处理快照状态,snapping：快照中，normal：正常状态 */
  SnapStatus?: string;
  /** 文件系统容量规格上限单位:GiB */
  Capacity?: number;
  /** 文件系统标签列表 */
  Tags?: TagInfo[];
  /** 文件系统生命周期管理状态NotAvailable：不可用Available:可用 */
  TieringState?: string;
  /** 分层存储详情 */
  TieringDetail?: TieringDetailInfo;
  /** 文件系统自动扩容策略 */
  AutoScaleUpRule?: AutoScaleUpRule;
  /** 文件系统版本 */
  Version?: string;
  /** 额外性能信息 */
  ExstraPerformanceInfo?: ExstraPerformanceInfo[] | null;
  /** basic：标准版元数据类型enhanced：增项版元数据类型 */
  MetaType?: string;
  /** 业务场景。枚举值：AgentSandbox： 创建 AgentCFS */
  Scenario?: string;
  /** 过满删除容量占比，0.0 表示关闭取值范围：[0.0, 1.0] */
  FullDeleteCapacityUsage?: number;
  /** 过满删除最小存活时间，单位秒单位：秒 */
  FullDeleteMinTtl?: number;
  /** 过期删除 TTL，单位秒，0 表示关闭单位：秒 */
  ExpireDeleteTtl?: number;
}

/** 条件过滤 */
declare interface Filter {
  /** 值 */
  Values: string[];
  /** 名称 */
  Name: string;
}

/** 入参权限组规则列表 */
declare interface InputPermissionGroupRules {
  /** 允许访问的客户端IP */
  AuthClientIp: string;
  /** 读写权限, ro为只读，rw为读写 */
  RWPermission: string;
  /** 用户权限。其中all_squash为所有访问用户都会被映射为匿名用户或用户组；no_all_squash为访问用户会先与本机用户匹配，匹配失败后再映射为匿名用户或用户组；root_squash为将来访的root用户映射为匿名用户或用户组；no_root_squash为来访的root用户保持root帐号权限。 */
  UserPermission: string;
  /** 规则优先级，1-100。 其中 1 为最高，100为最低 */
  Priority: number;
  /** 权限组规则备注入参限制：1-255个字符 */
  RuleDescription?: string;
}

/** 生命周期任务 */
declare interface LifecycleDataTaskInfo {
  /** 任务id */
  TaskId?: string;
  /** 任务状态枚举值：init： 排队中running： 执行中finished： 已完成failed： 失败stopping： 停止中stopped： 已停止 */
  TaskStatus?: string;
  /** 任务创建时间 */
  CreationTime?: string;
  /** 任务结束时间 */
  FinishTime?: string;
  /** 文件总数 */
  FileTotalCount?: number;
  /** 处理成功文件数量 */
  FileSuccessedCount?: number;
  /** 当前已经失败的文件数 */
  FileFailedCount?: number;
  /** 文件容量，单位Byte */
  FileTotalSize?: number;
  /** 已处理完成的文件容量，单位Byte */
  FileSuccessedSize?: number;
  /** 已处理失败文件容量，单位Byte */
  FileFailedSize?: number;
  /** 总文件列表 */
  FileTotalList?: string;
  /** 成功的文件列表 */
  FileSuccessedList?: string;
  /** 失败文件的列表 */
  FileFailedList?: string;
  /** FileSystemId */
  FileSystemId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务路径 */
  TaskPath?: string;
  /** 任务类型,archive:表示沉降任务，restore：表示拉取任务 */
  Type?: string;
  /** 数据流动Id */
  DataFlowId?: string;
  /** 当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。ture：覆盖false：不覆盖（同时也不会释放热存数据）为空时，默认为false */
  IsOverwrite?: boolean;
  /** 数据清单文件路径，清单文件内每行为待处理文件的完整路径。所有路径（包括清单文件路径、清单文件内每行表示的待处理文件的路径）必须以 /cfs 开头，指向CFS文件系统内已存在的文件，与 TaskPath 参数二选一填写。示例：若挂载的是CFS根目录 /，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/lists/archive_list.txt若挂载的是CFS子目录 /subdir，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/subdir/lists/archive_list.txt */
  ListPath?: string;
}

/** 生命周期管理策略信息 */
declare interface LifecyclePolicy {
  /** 生命周期管理策略创建的时间 */
  CreateTime: string;
  /** 生命周期管理策略ID */
  LifecyclePolicyID: string;
  /** 生命周期管理策略名称 */
  LifecyclePolicyName: string | null;
  /** 生命周期管理策略关联的管理规则列表 */
  LifecycleRules: LifecycleRule[] | null;
  /** 生命周期管理策略关联目录的绝对路径列表 */
  Paths: PathInfo[] | null;
}

/** 生命周期管理策略关联的管理规则 */
declare interface LifecycleRule {
  /** 数据转储后的存储类型。其中：InfrequentAccess：低频介质存储；ColdStorage：冷存储。 */
  StorageType: string;
  /** 数据转储文件类型。其中，BIG_FILE：超大文件；STD_FILE：普通文件；SMALL_FILE：小文件；ALL：所有文件。 */
  FileType: string;
  /** 数据转储行为。其中，Archive：沉降；Noarchive：不沉降。 */
  Action: string;
  /** 数据转储触发时间。由“DEFAULT_ATIME_”与“数字”组成，单位为天。当 Action 为 Noarchive，请保持为空。 */
  Interval?: string | null;
  /** 数据转储文件最大规格。其数值需使用“数字+单位”格式进行表示，单位支持K（KiB）、M（MiB）、G（GiB）。 */
  FileMaxSize?: string | null;
  /** 数据转储文件最小规格。其数值需使用“数字+单位”格式进行表示，单位支持K（KiB）、M（MiB）、G（GiB）。 */
  FileMinSize?: string | null;
  /** 策略类型 */
  PolicyType?: string;
  /** 阈值范围[10-90] */
  ExpireThreshold?: number;
  /** 阈值范围[10-90] */
  TargetThreshold?: number;
  /** 当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。ture：覆盖false：不覆盖（同时也不会释放热存数据）为空时，默认为false */
  IsOverwrite?: boolean;
  /** 新建文件是否近实时同步至 S3。true：近实时同步（30 秒内）/ false：基于策略配置时间同步。默认 false。仅当 StorageType=ExternalStorage 时生效 */
  IsCreateRealTimeSync?: boolean;
  /** 修改文件是否近实时同步至 S3。true：近实时同步（30 秒内）/ false：基于策略配置时间同步。默认 false。仅当 StorageType=ExternalStorage 时生效。与 IsOverwrite 独立 */
  IsModifyRealTimeSync?: boolean;
  /** 删除文件是否同步至 S3。true：同步删除（30 秒内）/ false：不同步删除。默认 false。为 true 时要求目标 COS Bucket 已开启多版本。仅当 StorageType=ExternalStorage 时生效 */
  IsSyncDelete?: boolean;
}

/** CFS数据迁移任务信息 */
declare interface MigrationTaskInfo {
  /** 迁移任务名称 */
  TaskName?: string;
  /** 迁移任务id */
  TaskId?: string;
  /** 迁移方式标志位，默认为0。0: 桶迁移；1: 清单迁移 */
  MigrationType?: number;
  /** 迁移模式，默认为0。0: 全量迁移 */
  MigrationMode?: number;
  /** 数据源桶名称 */
  BucketName?: string;
  /** 数据源桶地域 */
  BucketRegion?: string;
  /** 数据源桶地址 */
  BucketAddress?: string;
  /** 清单地址 */
  ListAddress?: string;
  /** 文件系统实例名称 */
  FsName?: string;
  /** 文件系统实例Id */
  FileSystemId?: string;
  /** 文件系统内目录路径，不涉及实际挂载子目录/根目录，无需以/cfs/作为前缀 */
  FsPath?: string;
  /** 同名文件迁移时覆盖策略，默认为0。0: 最后修改时间优先；1: 全覆盖；2: 不覆盖 */
  CoverType?: number;
  /** 创建时间 */
  CreateTime?: number;
  /** 完成/终止时间 */
  EndTime?: number;
  /** 迁移状态。0: 已完成；1: 创建中；2: 运行中；3: 终止中；4: 已终止；5: 创建失败；6: 运行失败；7: 结束中；8: 删除中；9: 等待中 */
  Status?: number;
  /** 文件数量 */
  FileTotalCount?: number;
  /** 已迁移文件数量 */
  FileMigratedCount?: number;
  /** 迁移失败文件数量 */
  FileFailedCount?: number;
  /** 文件容量，单位Byte */
  FileTotalSize?: number;
  /** 已迁移文件容量，单位Byte */
  FileMigratedSize?: number;
  /** 迁移失败文件容量，单位Byte */
  FileFailedSize?: number;
  /** 全部清单 */
  FileTotalList?: string;
  /** 已完成文件清单 */
  FileCompletedList?: string;
  /** 失败文件清单 */
  FileFailedList?: string;
  /** 源桶路径 */
  BucketPath?: string;
  /** 迁移方向。0: 对象存储迁移至文件系统，1: 文件系统迁移至对象存储。默认 0 */
  Direction?: number;
  /** 数据源服务商枚举值：COS： 腾讯云COSOSS： 阿里云OSSOBS： 华为云OBSBOS： 百度云BOSTOS： 火山引擎TOS */
  SrcService?: string;
}

/** 挂载点信息 */
declare interface MountInfo {
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 挂载点 ID */
  MountTargetId?: string;
  /** 挂载点 IP */
  IpAddress?: string;
  /** 挂载根目录 */
  FSID?: string;
  /** 挂载点状态，包括creating：创建中；available：运行中；deleting：删除中；create_failed： 创建失败 */
  LifeCycleState?: string;
  /** 网络类型，包括VPC,CCN */
  NetworkInterface?: string;
  /** 私有网络 ID */
  VpcId?: string;
  /** 私有网络名称 */
  VpcName?: string;
  /** 子网 Id */
  SubnetId?: string;
  /** 子网名称 */
  SubnetName?: string;
  /** CFS Turbo使用的云联网ID */
  CcnID?: string;
  /** 云联网中CFS Turbo使用的网段 */
  CidrBlock?: string;
  /** 占用用户ip列表 */
  ServerList?: string[];
  /** 是否占用超过200个ip */
  ServerListTruncated?: boolean;
}

/** 文件系统绑定权限组信息 */
declare interface PGroup {
  /** 权限组ID */
  PGroupId?: string;
  /** 权限组名称 */
  Name?: string;
}

/** 权限组数组 */
declare interface PGroupInfo {
  /** 权限组ID */
  PGroupId?: string;
  /** 权限组名称 */
  Name?: string;
  /** 描述信息 */
  DescInfo?: string;
  /** 创建时间 */
  CDate?: string;
  /** 关联文件系统个数 */
  BindCfsNum?: number;
}

/** 权限组规则列表 */
declare interface PGroupRuleInfo {
  /** 规则ID */
  RuleId?: string;
  /** 允许访问的客户端IP */
  AuthClientIp?: string;
  /** 读写权限, ro为只读，rw为读写 */
  RWPermission?: string;
  /** all_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息 */
  UserPermission?: string;
  /** 规则优先级，1-100。 其中 1 为最高，100为最低 */
  Priority?: number;
  /** 权限组规则备注描述参数格式：1-255个字符 */
  RuleDescription?: string;
}

/** 生命周期管理策略关联目录的绝对路径 */
declare interface PathInfo {
  /** 文件系统ID */
  FileSystemId: string;
  /** 目录绝对路径 */
  Path: string;
  /** 数据流动Id */
  DataFlowId?: string;
}

/** 快照信息 */
declare interface SnapshotInfo {
  /** 创建快照时间 */
  CreationTime?: string;
  /** 快照名称 */
  SnapshotName?: string;
  /** 快照ID */
  SnapshotId?: string;
  /** 快照状态，creating-创建中；available-运行中；deleting-删除中；rollbacking-new 创建新文件系统中；create-failed 创建失败 */
  Status?: string;
  /** 地域名称 */
  RegionName?: string;
  /** 文件系统ID */
  FileSystemId?: string;
  /** 快照大小单位：MiB */
  Size?: number;
  /** 保留时长天 */
  AliveDay?: number;
  /** 快照进度百分比，1表示1% 范围1-100 */
  Percent?: number;
  /** 账号ID */
  AppId?: number;
  /** 快照删除时间 */
  DeleteTime?: string;
  /** 文件系统名称 */
  FsName?: string;
  /** 快照标签 */
  Tags?: TagInfo[];
  /** 快照类型，general为通用系列快照，turbo为Turbo系列快照 */
  SnapshotType?: string | null;
  /** 实际快照时间，反映快照对应文件系统某个时刻的数据。 */
  SnapshotTime?: string | null;
  /** 快照完成时间 */
  FinishTime?: string;
}

/** 快照操作日志 */
declare interface SnapshotOperateLog {
  /** 操作类型CreateCfsSnapshot：创建快照DeleteCfsSnapshot：删除快照CreateCfsFileSystem：创建文件系统UpdateCfsSnapshotAttribute：更新快照 */
  Action?: string;
  /** 操作时间 */
  ActionTime?: string;
  /** 操作名称CreateCfsSnapshotDeleteCfsSnapshotCreateCfsFileSystemUpdateCfsSnapshotAttribute */
  ActionName?: string;
  /** 操作者uin */
  Operator?: string;
  /** 1-任务进行中；2-任务成功；3-任务失败 */
  Result?: number;
}

/** 文件系统快照统计 */
declare interface SnapshotStatistics {
  /** 地域 */
  Region?: string;
  /** 快照总个数 */
  SnapshotNumber?: number;
  /** 快照总容量，单位是MiB */
  SnapshotSize?: number;
}

/** Tag信息单元 */
declare interface TagInfo {
  /** 标签键 */
  TagKey: string;
  /** 标签值 */
  TagValue: string;
}

/** 分层存储详细信息 */
declare interface TieringDetailInfo {
  /** 低频存储容量单位：Byte, B, 字节 */
  TieringSizeInBytes?: number;
  /** 冷存储容量单位：Byte, B, 字节 */
  SecondaryTieringSizeInBytes?: number;
}

/** 文件系统配额信息 */
declare interface UserQuota {
  /** 指定配额类型，包括Uid、Gid、Dir */
  UserType: string;
  /** UID/GID信息 */
  UserId: string;
  /** 容量硬限制，单位GiB */
  CapacityHardLimit: number;
  /** 文件硬限制，单位个 */
  FileHardLimit: number;
  /** 文件系统ID */
  FileSystemId: string;
  /** 容量使用，单位GiB */
  CapacityUsed?: number;
  /** 文件使用个数，单位个 */
  FileUsed?: number;
  /** 需设置配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。不同目录之间不可存在包含关系。示例：若挂载的是CFS根目录 /，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/subdir/test1/test2 */
  DirectoryPath?: string | null;
  /** 配置规则状态，inavailable---配置中，available --已生效，deleting--删除中，deleted 已删除，failed--配置失败 */
  Status?: string;
}

declare interface ApplyPathLifecyclePolicyRequest {
  /** 生命周期管理策略ID */
  LifecyclePolicyID: string;
  /** 生命周期管理策略所关联的目录路径列表，每个路径必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。示例：若挂载的是CFS根目录 /，需关联挂载路径下的 test1/test2，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需关联挂载路径下的 test1/test2，则入参值为 /cfs/subdir/test1/test2 */
  Paths?: PathInfo[];
}

declare interface ApplyPathLifecyclePolicyResponse {
  /** 有规则冲突时返回的已有冲突规则信息 */
  CheckResults?: CheckResult[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindAccessCertRequest {
  /** 访问凭证ID */
  CertId: string;
  /** 文件系统 ID */
  FileSystemId: string;
}

declare interface BindAccessCertResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindAutoSnapshotPolicyRequest {
  /** 需要解绑的文件系统ID列表，用"," 分割，文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) */
  AutoSnapshotPolicyId: string;
  /** 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取 */
  FileSystemIds: string;
}

declare interface BindAutoSnapshotPolicyResponse {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAccessCertRequest {
  /** 证书描述，不超过64字符 */
  CertDesc: string;
  /** 凭证类型枚举值：ssh： 通用系列文件系统凭证gss： Turbo系列文件系统凭证默认值：ssh */
  Type?: string;
}

declare interface CreateAccessCertResponse {
  /** 凭证唯一标识 */
  CertId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAutoDeletePolicyRequest {
  /** 文件系统 ID */
  FileSystemId: string;
  /** 自动清理策略名称 */
  PolicyName: string;
  /** 自动清理策略路径列表 */
  Paths: string[];
}

declare interface CreateAutoDeletePolicyResponse {
  /** 自动清理策略ID */
  PolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAutoSnapshotPolicyRequest {
  /** 快照重复时间点,0-23，小时 */
  Hour: string;
  /** 策略名称,限制64个字符数量仅支持输入中文、字母、数字、_或- */
  PolicyName?: string;
  /** 快照重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，IntervalDays 三者选一 */
  DayOfWeek?: string;
  /** 快照保留时长，单位天，默认永久0 */
  AliveDays?: number;
  /** 快照按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek，IntervalDays 三者选一 */
  DayOfMonth?: string;
  /** 间隔天数，与DayOfWeek，DayOfMonth 三者选一 */
  IntervalDays?: number;
  /** 快照策略标签 */
  ResourceTags?: TagInfo[];
}

declare interface CreateAutoSnapshotPolicyResponse {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCfsFileSystemRequest {
  /** 可用区名称取值参考：查询可用区列表 */
  Zone: string;
  /** 网络类型枚举值：VPC： 私有网络CCN： 云联网通用标准型/性能型（含增强型）、吞吐型请选择VPCTurbo标准型/性能型可选VPC或CCN当 Scenario=AgentSandbox 时，即创建 AgentCFS时无需传入，传入将被忽略。 */
  NetInterface: string;
  /** 权限组 ID。权限组规定了一组可来访白名单及操作权限。取值参考：DescribeCfsPGroupspgroupbasic 为【默认权限组】，【默认权限组】允许所有IP地址访问及读写权限。 注意：当 Scenario=AgentSandbox 时，即创建 AgentCFS ，必须传入 pgroupbasic【默认权限组】，传其他值报错。 */
  PGroupId: string;
  /** 文件系统协议类型枚举值：NFS： 通用标准型（含增强型）、通用性能型（含增强型）支持创建此协议的实例CIFS： 即SMB协议，仅部分可用区的通用标准型、吞吐型支持此协议。TURBO： Turbo标准型/Turbo性能型/AgentCFS是支持创建此协议的实例默认值：NFS */
  Protocol?: string;
  /** 文件系统存储类型其中 SD 为通用标准型存储， HP为通用性能型存储， TB为Turbo标准型， TP 为Turbo性能型。枚举值：SD： 通用标准型（含增强型）。通用标准型 version = v1.5，通用标准型（增强型） version = v3.1。HP： 通用性能型（含增强型）。通用性能型 version = v1.5，通用性能型（增强型） version = v3.1。TB： Turbo标准型TP： Turbo性能型THP： 吞吐型默认值：SD */
  StorageType?: string;
  /** 私有网络（VPC） ID，若网络类型选择的是VPC，该字段为必填。取值参考：查询VPC列表当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略。 */
  VpcId?: string;
  /** 子网 ID，若网络类型选择的是VPC，该字段为必填。取值参考：查询子网列表当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略。 */
  SubnetId?: string;
  /** 指定IP地址，仅VPC网络支持；若不填写、将在该子网下随机分配 IP，Turbo系列当前不支持指定 */
  MountIP?: string;
  /** 用户自定义文件系统名称 */
  FsName?: string;
  /** 文件系统是否加密，若留空则默认为不加密 */
  Encrypted?: boolean;
  /** 加密密钥 ID仅通用系列文件系统加密时必须指定。通用系列文件系统加密为白名单功能，且非所有地域均支持，如需使用请提交工单申请。 */
  KmsKeyId?: string;
  /** 文件系统标签 */
  ResourceTags?: TagInfo[];
  /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。用于保证请求幂等性的字符串失效时间为2小时。 */
  ClientToken?: string;
  /** 云联网ID， 若网络类型选择的是CCN，该字段为必填取值参考：查询CCN列表当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略 */
  CcnId?: string;
  /** 云联网中CFS使用的网段， 若网络类型选择的是CCN，该字段为必填，且不能和Ccn中已经绑定的网段冲突当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略 */
  CidrBlock?: string;
  /** 文件系统容量，turbo系列必填单位：GiBTurbo标准型起售20TiB，即20480 GiB，扩容步长10TiB，即10240 GiB。Turbo性能型起售10TiB，即10240 GiB，扩容步长10TiB，即10240 GiB。 */
  Capacity?: number;
  /** 文件系统快照 ID取值参考：DescribeCfsSnapshots */
  SnapshotId?: string;
  /** 定期快照策略 ID取值参考：DescribeAutoSnapshotPolicies */
  AutoSnapshotPolicyId?: string;
  /** 是否开启自动扩容策略，仅turbo类型文件存储支持 */
  EnableAutoScaleUp?: boolean;
  /** 文件系统版本号。枚举值：v1.5： 创建通用标准型/通用性能型文件系统v3.1： 创建通用标准型（增强型）/通用性能型（增强型）文件系统，如需创建增强型，此为必填项。v4.0： 创建Turbo标准型、Turbo性能型、吞吐型文件系统，非必填项创建通用标准型（增强型）、通用性能型（增强型）须加白主账号，如需使用请联系我们。 */
  CfsVersion?: string;
  /** turbo文件系统元数据类型枚举值：basic： 创建标准版元数据。enhanced： 创建增强版元数据详情参见Turbo 文件系统元数据类型 */
  MetaType?: string;
  /** 业务场景。枚举值：AgentSandbox： 创建 AgentCFS 时必传 */
  Scenario?: string;
  /** 容量型文件系统的缓存（NVMe）容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。起售 80TiB（81920 GiB），步长 40TiB（40960 GiB）。不传时按起售值 81920 创建。示例值：81920单位：GiB */
  CacheSize?: number;
}

declare interface CreateCfsFileSystemResponse {
  /** 文件系统创建时间 */
  CreationTime?: string;
  /** 用户自定义文件系统名称 */
  CreationToken?: string;
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 文件系统状态，可能出现状态包括：“creating” 创建中, “create_failed” 创建失败, “available” 可用, “unserviced” 不可用, “upgrading” 升级中， “deleting” 删除中。 */
  LifeCycleState?: string;
  /** 文件系统已使用容量大小，单位为 Byte */
  SizeByte?: number;
  /** 可用区 ID */
  ZoneId?: number;
  /** 用户自定义文件系统名称 */
  FsName?: string;
  /** 文件系统是否加密 */
  Encrypted?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCfsPGroupRequest {
  /** 权限组名称，1-64个字符且只能为中文，字母，数字，下划线或横线 */
  Name: string;
  /** 权限组描述信息，1-255个字符 */
  DescInfo?: string;
}

declare interface CreateCfsPGroupResponse {
  /** 权限组 ID */
  PGroupId?: string;
  /** 权限组名字 */
  Name?: string;
  /** 权限组描述信息 */
  DescInfo?: string;
  /** 已经与该权限组绑定的文件系统个数 */
  BindCfsNum?: number;
  /** 权限组创建时间 */
  CDate?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCfsRuleRequest {
  /** 权限组 ID，可通过DescribeCfsPGroups接口获取 */
  PGroupId: string;
  /** 可以填写单个 IP 或者单个网段，例如 10.1.10.11 或者 10.10.1.0/24。默认来访地址为*表示允许所有。同时需要注意，此处需填写 CVM 的内网 IP。 */
  AuthClientIp: string;
  /** 规则优先级，参数范围1-100。 其中 1 为最高，100为最低 */
  Priority: number;
  /** 读写权限, 值为 RO、RW；其中 RO 为只读，RW 为读写，不填默认为只读 */
  RWPermission?: string;
  /** 用户权限，值为 all_squash、no_all_squash、root_squash、no_root_squash。默认值为root_squashall_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息 */
  UserPermission?: string;
  /** 权限组规则备注说明。入参限制：1-255个字符 */
  RuleDescription?: string;
}

declare interface CreateCfsRuleResponse {
  /** 规则 ID */
  RuleId?: string;
  /** 权限组 ID */
  PGroupId?: string;
  /** 客户端 IP */
  AuthClientIp?: string;
  /** 读写权限 */
  RWPermission?: string;
  /** 用户权限 */
  UserPermission?: string;
  /** 优先级 */
  Priority?: number;
  /** 权限组规则备注描述 */
  RuleDescription?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCfsSnapshotRequest {
  /** 文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) */
  FileSystemId: string;
  /** 快照名称，支持不超过64字符长度，支持中文、数字、_、- */
  SnapshotName?: string;
  /** 快照标签 */
  ResourceTags?: TagInfo[];
}

declare interface CreateCfsSnapshotResponse {
  /** 文件系统快照id */
  SnapshotId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataFlowRequest {
  /** 文件系统 ID ，通过查询文件系统 DescribeCfsFileSystems 获取 */
  FileSystemId: string;
  /** 源端数据类型；包含S3_COS，S3_L5 */
  SourceStorageType: string;
  /** 源端存储地址 */
  SourceStorageAddress: string;
  /** 源端路径 */
  SourcePath: string;
  /** 设置数据流动时指定的文件系统内目标路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。示例：若挂载的是CFS根目录 /，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/subdir/test1/test2 */
  TargetPath: string;
  /** 密钥 ID */
  SecretId: string;
  /** 密钥 key */
  SecretKey: string;
  /** 数据流动名称；支持不超过64字符长度，支持中文、数字、_、- */
  DataFlowName?: string;
  /** 0：不开启自动更新 1：开启自动更新 */
  AutoRefresh?: number;
  /** KafkaConsumer 消费时使用的Topic参数 */
  UserKafkaTopic?: string;
  /** 服务地址 示例值：kafkaconsumer-ap-beijing.cls.tencentyun.com:9095 */
  ServerAddr?: string;
  /** Kafka消费用户名.示例值：name */
  UserName?: string;
  /** Kafka消费用户密码。默认${SecretId}#${SecretKey}。 */
  Password?: string;
}

declare interface CreateDataFlowResponse {
  /** 数据流动管理 ID */
  DataFlowId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDataRetrievalRequest {
  /** 文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取 示例值：cfs-xxxxxx */
  FileSystemId: string;
  /** 数据检索名称 示例值：DataDive */
  DataRetrievalName: string;
  /** 聚合检索条件 示例值：from entries|where size >4096 */
  CompoundCondition?: string;
  /** 列表检索条件 */
  QueryCondition?: string;
  /** 数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一 示例值：1 */
  DayOfMonth?: string;
  /** 数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一 示例值：2,3 */
  DayOfWeek?: string;
  /** 重复时间点,0-23，小时 示例值：1,3,5 */
  Hour?: string;
}

declare interface CreateDataRetrievalResponse {
  /** 数据检索ID示例值：dataretrieval-123456 */
  DataRetrievalId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLifecycleDataTaskRequest {
  /** 文件系统唯一 ID */
  FileSystemId: string;
  /** 生命周期任务类型；archive：沉降；restore：预热；release：数据释放；metaload：元数据加载 */
  Type: string;
  /** 任务名称 */
  TaskName: string;
  /** 需要沉降的路径或文件，仅支持传入1个路径，不允许为空。 */
  TaskPath?: string;
  /** 数据流动 ID ，该接口可以通过 DescribeDataFlow 查询 */
  DataFlowId?: string;
  /** 当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。 ture：覆盖 false：不覆盖（同时也不会释放热存数据） 为空时，默认为false */
  IsOverwrite?: boolean;
  /** 数据清单文件路径，清单文件内每行为待处理文件的完整路径。所有路径（包括清单文件路径、清单文件内每行表示的待处理文件的路径）必须以 /cfs 开头，指向CFS文件系统内已存在的文件，与 TaskPath 参数二选一填写。示例：若挂载的是CFS根目录 /，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/lists/archive_list.txt若挂载的是CFS子目录 /subdir，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/subdir/lists/archive_list.txt */
  ListPath?: string;
}

declare interface CreateLifecycleDataTaskResponse {
  /** 任务 ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLifecyclePolicyDownloadTaskRequest {
  /** 任务Id */
  TaskId?: string;
  /** 下载文件的类型，包含 FileSuccessList，FileTotalList，FileFailedList */
  Type?: string;
}

declare interface CreateLifecyclePolicyDownloadTaskResponse {
  /** 下载路径 */
  DownloadAddress?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLifecyclePolicyRequest {
  /** 生命周期管理策略名称，中文/英文/数字/下划线/中划线的组合，不超过64个字符 */
  LifecyclePolicyName: string;
  /** 生命周期管理策略关联的管理规则列表 */
  LifecycleRules: LifecycleRule[];
}

declare interface CreateLifecyclePolicyResponse {
  /** 生命周期管理策略ID */
  LifecyclePolicyID?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMigrationTaskRequest {
  /** 迁移任务名称 */
  TaskName: string;
  /** 迁移方式标志位，默认为0。0：桶迁移；1：清单迁移 */
  MigrationType: number;
  /** 迁移模式，默认为0。0: 全量迁移 */
  MigrationMode: number;
  /** 数据源账号的 SecretId */
  SrcSecretId: string;
  /** 数据源账号的 SecretKey */
  SrcSecretKey: string;
  /** 文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取 */
  FileSystemId: string;
  /** 文件系统内目录路径，不涉及实际挂载子目录/根目录，无需以/cfs/作为前缀 */
  FsPath: string;
  /** 同名文件迁移时覆盖策略，默认为0。0: 最后修改时间优先；1: 全覆盖；2: 不覆盖 */
  CoverType: number;
  /** 数据源服务商枚举值：COS： 腾讯云COSOSS： 阿里云OSSOBS： 华为云OBSBOS： 百度云BOSTOS： 火山引擎TOS */
  SrcService: string;
  /** 数据源桶名称；桶迁移时，BucketName 和 BucketAddress 必填其一，清单迁移时无需填写此参数 */
  BucketName?: string;
  /** 数据源桶地域 */
  BucketRegion?: string;
  /** 数据源桶地址；桶迁移时，BucketName 和 BucketAddress 必填其一，清单迁移时无需填写此参数 */
  BucketAddress?: string;
  /** 清单地址，迁移方式为清单迁移时必填 */
  ListAddress?: string;
  /** 目标文件系统名称 */
  FsName?: string;
  /** 源桶路径，默认为 / */
  BucketPath?: string;
  /** 迁移方向；0：对象存储迁移至文件系统，1：文件系统迁移至对象存储。默认为0 */
  Direction?: number;
}

declare interface CreateMigrationTaskResponse {
  /** 迁移任务 ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAccessCertRequest {
  /** 访问凭证ID */
  CertId: string;
}

declare interface DeleteAccessCertResponse {
  /** 凭证唯一标识 */
  CertId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAutoDeletePolicyRequest {
  /** 文件系统 ID */
  FileSystemId: string;
  /** 自动清理策略ID */
  PolicyId: string;
}

declare interface DeleteAutoDeletePolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAutoSnapshotPolicyRequest {
  /** 快照策略ID，查询快照策略接口获取,[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) */
  AutoSnapshotPolicyId: string;
}

declare interface DeleteAutoSnapshotPolicyResponse {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCfsFileSystemRequest {
  /** 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取。说明，进行删除文件系统操作前需要先调用 DeleteMountTarget 接口删除该文件系统的挂载点，否则会删除失败。 */
  FileSystemId: string;
}

declare interface DeleteCfsFileSystemResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCfsPGroupRequest {
  /** 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取 */
  PGroupId: string;
}

declare interface DeleteCfsPGroupResponse {
  /** 权限组 ID */
  PGroupId?: string;
  /** 用户 ID */
  AppId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCfsRuleRequest {
  /** 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取 */
  PGroupId: string;
  /** 规则 ID，可通过[DescribeCfsRules](https://cloud.tencent.com/document/api/582/38156)接口获取 */
  RuleId: string;
}

declare interface DeleteCfsRuleResponse {
  /** 规则 ID */
  RuleId?: string;
  /** 权限组 ID */
  PGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCfsSnapshotRequest {
  /** 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取 */
  SnapshotId?: string;
  /** 需要删除的文件系统快照ID 列表，快照ID，跟ID列表至少填一项快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取 */
  SnapshotIds?: string[];
}

declare interface DeleteCfsSnapshotResponse {
  /** 文件系统ID */
  SnapshotId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataFlowRequest {
  /** 数据流动管理 ID */
  DataFlowId: string;
  /** 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取 */
  FileSystemId?: string;
}

declare interface DeleteDataFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataRetrievalRequest {
  /** 数据检索 ID。可通过 DescribeDataRetrieval 接口获取。 */
  DataRetrievalId: string;
}

declare interface DeleteDataRetrievalResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLifecyclePolicyRequest {
  /** 生命周期管理策略ID */
  LifecyclePolicyID: string;
}

declare interface DeleteLifecyclePolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMigrationTaskRequest {
  /** 迁移任务ID */
  TaskId: string;
}

declare interface DeleteMigrationTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUserQuotaRequest {
  /** 文件系统ID，通过查询文件系统列表获取；DescribeCfsFileSystems */
  FileSystemId: string;
  /** 指定配额类型，包括Uid（按用户ID限制）、Gid（按用户组ID限制）、Dir（按目录限制） */
  UserType: string;
  /** UID/GID信息，和DirectoryPath参数，两者必须填写一个 */
  UserId?: string;
  /** 需删除配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。该参数与 UserId 参数至少填写一个。示例：若挂载的是CFS根目录 /，需删除挂载路径下 test1/test2 的配额，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需删除挂载路径下 test1/test2 的配额，则入参值为 /cfs/subdir/test1/test2 */
  DirectoryPath?: string;
}

declare interface DeleteUserQuotaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessCertsRequest {
  /** 访问凭证描述 */
  CertDesc?: string;
  /** 访问凭证ID列表 */
  CertIds?: string[];
  /** 起始位置 */
  Offset?: number;
  /** 长度 */
  Limit?: number;
}

declare interface DescribeAccessCertsResponse {
  /** 访问凭证列表 */
  Certs?: CFSCerts[];
  /** 访问凭证数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoDeletePoliciesRequest {
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 分页偏移量 */
  Offset?: number;
  /** 分页大小 */
  Limit?: number;
}

declare interface DescribeAutoDeletePoliciesResponse {
  /** 自动清理策略列表 */
  Policies?: AutoDeletePolicy[];
  /** 总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoSnapshotPoliciesRequest {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 分页码 */
  Offset?: number;
  /** 页面长 */
  Limit?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 升序，降序 */
  Order?: string;
  /** 排序字段 */
  OrderField?: string;
}

declare interface DescribeAutoSnapshotPoliciesResponse {
  /** 快照策略总个数 */
  TotalCount?: number;
  /** 快照策略信息 */
  AutoSnapshotPolicies?: AutoSnapshotPolicyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAvailableZoneInfoRequest {
}

declare interface DescribeAvailableZoneInfoResponse {
  /** 各可用区的资源售卖情况以及支持的存储类型、存储协议等信息 */
  RegionZones?: AvailableRegion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBucketListRequest {
  /** 数据源服务商。COS: 腾讯云COS，OSS: 阿里云OSS，OBS:华为云OBS */
  SrcService: string;
  /** 数据源账号的SecretId */
  SrcSecretId: string;
  /** 数据源账号的SecretKey */
  SrcSecretKey: string;
}

declare interface DescribeBucketListResponse {
  /** 桶的数量 */
  TotalCount?: number;
  /** 桶列表 */
  BucketList?: BucketInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsFileSystemClientsRequest {
  /** 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取 */
  FileSystemId: string;
  /** Offset 分页码，默认为0 */
  Offset?: number;
  /** Limit 页面大小，默认为10，最大值为100 */
  Limit?: number;
}

declare interface DescribeCfsFileSystemClientsResponse {
  /** 客户端列表 */
  ClientList?: FileSystemClient[];
  /** 文件系统总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsFileSystemsRequest {
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 私有网络（VPC） ID */
  VpcId?: string;
  /** 子网 ID */
  SubnetId?: string;
  /** Offset 分页码,默认0 */
  Offset?: number;
  /** Limit 页面大小，默认10 */
  Limit?: number;
  /** 用户自定义名称 */
  CreationToken?: string;
  /** 过滤条件。Protocol - Array of String - 是否必填：否 -（过滤条件）按协议过滤。(NFS | CIFS | TURBO) StorageType - Array of String - 是否必填：否 -（过滤条件）按存储类型过滤。(SD | HP | TB | TP | THP) LifeCycleState - Array of String - 是否必填：否 -（过滤条件）按生命周期过滤。(creating | create_failed | available | deleting | delete_failed | upgrading | unserviced | expanding) Zone - Array of String - 是否必填：否 -（过滤条件）按可用区过滤。(例如：ap-guangzhou-3) IpAddress - Array of String - 是否必填：否 -（过滤条件）按导出点IP地址过滤。(例如：10.0.0.3) PGroupId - Array of String - 是否必填：否 -（过滤条件）按权限组ID过滤。(例如：pgroup-xxxxxrxt) PGroupName - Array of String - 是否必填：否 -（过滤条件）按权限组名称过滤。(例如：默认权限组) Scenario- Array of String - 是否必填：否 -（过滤条件）按权限组名称过滤。(例如：AgentSandbox) */
  Filters?: Filter[];
  /** 标签 */
  Tags?: TagInfo[];
}

declare interface DescribeCfsFileSystemsResponse {
  /** 文件系统信息 */
  FileSystems?: FileSystemInfo[];
  /** 文件系统总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsPGroupsRequest {
}

declare interface DescribeCfsPGroupsResponse {
  /** 权限组信息列表 */
  PGroupList?: PGroupInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsRulesRequest {
  /** 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取 */
  PGroupId: string;
}

declare interface DescribeCfsRulesResponse {
  /** 权限组规则列表 */
  RuleList?: PGroupRuleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsServiceStatusRequest {
}

declare interface DescribeCfsServiceStatusResponse {
  /** 该用户当前 CFS 服务的状态，none 为未开通，creating 为开通中，created 为已开通 */
  CfsServiceStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsSnapshotOverviewRequest {
}

declare interface DescribeCfsSnapshotOverviewResponse {
  /** 统计信息 */
  StatisticsList?: SnapshotStatistics[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCfsSnapshotsRequest {
  /** 文件系统 ID，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取 */
  FileSystemId?: string;
  /** 快照 ID */
  SnapshotId?: string;
  /** 分页起始位置，默认为0 */
  Offset?: number;
  /** 页面长度，默认为20 */
  Limit?: number;
  /** 过滤条件。SnapshotId - Array of String - 是否必填：否 -（过滤条件）按快照ID过滤。SnapshotName - Array of String - 是否必填：否 -（过滤条件）按照快照名称过滤。FileSystemId - Array of String - 是否必填：否 -（过滤条件）按文件系统ID过滤。FsName - Array of String - 是否必填：否 -（过滤条件）按文件系统名过滤。Status - Array of String - 是否必填：否 -（过滤条件）按照快照状态过滤。状态分类：creating：创建中 | available：运行中 | deleting：删除中 | rollbacking_new：由快照创建新文件系统中 | create-failed：创建失败。tag-key - Array of String - 是否必填：否 -（过滤条件）按照标签键进行过滤。tag:tag-key - Array of String - 是否必填：否 -（过滤条件）按照标签键值对进行过滤。 tag-key 使用具体的标签键进行替换。 */
  Filters?: Filter[];
  /** 按创建时间排序取值 */
  OrderField?: string;
  /** 排序；升序或者降序 */
  Order?: string;
}

declare interface DescribeCfsSnapshotsResponse {
  /** 总个数 */
  TotalCount?: number;
  /** 快照信息描述 */
  Snapshots?: SnapshotInfo[];
  /** 快照列表快照汇总 */
  TotalSize?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataFlowRequest {
  /** 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取 */
  FileSystemId?: string;
  /** 数据流动 ID ，由创建数据流动返回 */
  DataFlowId?: string;
  /** 每次查询返回值个数，默认20；最大100 */
  Limit?: number;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 文件系统版本；版本号：v1.5，v3.0，v3.1，v4.0 */
  CfsVersion?: string;
}

declare interface DescribeDataFlowResponse {
  /** 查询总数量 */
  TotalCount?: number;
  /** 无 */
  DataFlows?: DataFlowInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataRetrievalRequest {
  /** 分页偏移量，默认值为 0。 */
  Offset?: number;
  /** 分页单页限制数目，默认值为 20，最大值为 100。 */
  Limit?: number;
  /** 过滤条件列表。支持的过滤字段：FileSystemId（文件系统 ID）、DataRetrievalId（数据检索 ID）、Name（数据检索名称，支持模糊搜索）。最多支持 10 个。 */
  Filters?: Filter[];
}

declare interface DescribeDataRetrievalResponse {
  /** 数据检索总数。 */
  TotalCount?: number;
  /** 数据检索策略的详细信息 */
  DataRetrievals?: DataRetrievalInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDataRetrievalTaskRequest {
  /** 开始时间。须早于 EndTime ，仅支持查询最近3个月内的任务数据参数格式：2024-11-19 10:15:37 */
  StartTime: string;
  /** 结束时间。须晚于 StartTime ，仅支持查询最近3个月内的任务数据。参数格式：2024-10- 19 10:15:37 */
  EndTime: string;
  /** 数据检索ID示例值：dataretrieval-123456 */
  DataRetrievalId: string;
  /** 分页的偏移量，默认值为0。 示例值：0 */
  Offset?: number;
  /** 分页单页限制数目，默认值为20，最大值100。 示例值：20 */
  Limit?: number;
  /** DataRetrievalTaskID按照【数据检索任务id】进行过滤。类型：String */
  Filters?: Filter[];
}

declare interface DescribeDataRetrievalTaskResponse {
  /** 数据检索任务总量 示例值：0 */
  TotalCount?: number;
  /** 检索任务详情 */
  DataRetrievalTasks?: DataRetrievalTaskInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLifecycleDataTaskRequest {
  /** 开始时间。须早于 EndTime ，仅支持查询最近3个月内的任务数据。 */
  StartTime: string;
  /** 结束时间。须晚于 StartTime ，仅支持查询最近3个月内的任务数据。 */
  EndTime: string;
  /** 任务ID */
  TaskId?: string;
  /** Offset 分页码 */
  Offset?: number;
  /** Limit 页面大小 */
  Limit?: number;
  /** 过滤条件，TaskName，FileSystemId，Type */
  Filters?: Filter[];
  /** 文件系统版本；v3.1: pcfs/hifs v4.0:Turbo */
  CfsVersion?: string;
}

declare interface DescribeLifecycleDataTaskResponse {
  /** 任务数组 */
  LifecycleDataTask?: LifecycleDataTaskInfo[];
  /** 查询结果总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLifecyclePoliciesRequest {
  /** 生命周期管理策略名称 */
  LifecyclePolicyName?: string;
  /** 每个分页包含的生命周期管理策略个数 */
  PageSize?: number;
  /** 列表的分页页码 */
  PageNumber?: number;
  /** 文件系统ID */
  FileSystemId?: string;
  /** 生命周期管理策略ID */
  LifecyclePolicyID?: string;
}

declare interface DescribeLifecyclePoliciesResponse {
  /** 列表的分页页码 */
  PageNumber?: number;
  /** 每个分页包含的生命周期管理策略个数 */
  PageSize?: number;
  /** 生命周期管理策略总数 */
  TotalCount?: number;
  /** 生命周期管理策略列表 */
  LifecyclePolicies?: LifecyclePolicy[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMigrationTasksRequest {
  /** 分页的偏移量，默认值为0。 */
  Offset?: number;
  /** 分页单页限制数目，默认值为20，最大值100。 */
  Limit?: number;
  /** taskId按照【迁移任务id】进行过滤。类型：String必选：否 taskName按照【迁移任务名字】进行模糊搜索过滤。类型：String必选：否每次请求的Filters的上限为10，Filter.Values的上限为100。 */
  Filters?: Filter[];
}

declare interface DescribeMigrationTasksResponse {
  /** 迁移任务的总数量 */
  TotalCount?: number;
  /** 迁移任务详情 */
  MigrationTasks?: MigrationTaskInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMountTargetsRequest {
  /** 文件系统 ID，[查询文件系统列表](https://cloud.tencent.com/document/api/582/38170)可以获得id */
  FileSystemId: string;
}

declare interface DescribeMountTargetsResponse {
  /** 挂载点详情 */
  MountTargets?: MountInfo[];
  /** 挂载点数量 */
  NumberOfMountTargets?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSnapshotOperationLogsRequest {
  /** 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取 */
  SnapshotId: string;
  /** 起始时间，格式“YYYY-MM-DD hh:mm:ss” */
  StartTime: string;
  /** 结束时间，格式“YYYY-MM-DD hh:mm:ss” */
  EndTime: string;
}

declare interface DescribeSnapshotOperationLogsResponse {
  /** 快照ID */
  SnapshotId?: string;
  /** 操作日志 */
  SnapshotOperates?: SnapshotOperateLog[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserQuotaRequest {
  /** 文件系统 ID,通过[查询文件系统列表](https://cloud.tencent.com/document/api/582/38170)获取 */
  FileSystemId: string;
  /** 过滤条件。UserType - Array of String - 是否必填：否 -（过滤条件）按配额类型过滤。(Uid|Gid|Dir，分别对应用户，用户组，目录 )UserId- Array of String - 是否必填：否 -（过滤条件）按用户id过滤。 */
  Filters?: Filter[];
  /** Offset 分页码，默认值0 */
  Offset?: number;
  /** Limit 页面大小，可填范围为大于0的整数，默认值是10 */
  Limit?: number;
}

declare interface DescribeUserQuotaResponse {
  /** UserQuota条目总数 */
  TotalCount?: number;
  /** UserQuota条目 */
  UserQuotaInfo?: UserQuota[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DoDirectoryOperationRequest {
  /** 文件系统 ID。当前仅 Turbo 系列文件系统支持调用此接口，通用系列文件系统（含增强型）不支持调用。 */
  FileSystemId: string;
  /** create：创建目录，等同于mkdir。check：确认目录是否存在，等同于stat。move：对文件/目录进行重命名，等同于mv。 */
  OpetationType: string;
  /** 系统会默认递归创建路径中的所有父级目录。路径必须从 /cfs/ 开始，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。示例：若操作为 create/check若挂载的是CFS根目录 /，需在挂载路径下创建/检查是否存在 test1/test2，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需在挂载路径下创建/检查是否存在 test1/test2，则入参值为 /cfs/subdir/test1/test2若操作为 move若挂载的是CFS根目录 /，需在挂载路径下移动 test1/test2 下的文件到 DestPath，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需在挂载路径下挂载路径下移动 test1/test2 下的文件到 DestPath，则入参值为 /cfs/subdir/test1/test2 */
  DirectoryPath: string;
  /** 创建目录的权限，若不传，默认为0755。若OperationType为 check，此值无实际意义。 */
  Mode?: string;
  /** mv 操作的目标目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。示例：若挂载的是CFS根目录 /，需将 DirectoryPath 下的文件移动到挂载路径下的 test3/test4，则入参值为 /cfs/test3/test4若挂载的是CFS子目录 /subdir，需将 DirectoryPath 下的文件移动到挂载路径下的 test3/test4，则入参值为 /cfs/subdir/ test3/test4 */
  DestPath?: string;
}

declare interface DoDirectoryOperationResponse {
  /** 1:成功 0:失败。创建目录的操作，1表示创建成功，0表示创建失败。 确认目录是否存在的操作，1表示目录存在，0表示目录不存在。此外，创建目录操作若目录已存在，也会返回创建成功。 */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DownloadAccessCertRequest {
  /** 访问凭证ID */
  CertId: string;
  /** 凭证读写类型。其中，通用凭证控制仅支持下载读写凭证，配置 RO 下载将不生效，文件后缀为.pem；Turbo凭证支持下载读写凭证、只读凭证，文件后缀.key。枚举值：RO： 只读凭证，仅Turbo系列文件系统支持，通用系列文件凭证配置后不生效。RW： 读写凭证。默认值：RW */
  AccessMode?: string;
}

declare interface DownloadAccessCertResponse {
  /** 访问凭证 */
  CertData?: string;
  /** 访问凭证ID */
  CertId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAutoDeletePolicyRequest {
  /** 文件系统 ID */
  FileSystemId: string;
  /** 自动清理策略 ID */
  PolicyId: string;
  /** 自动清理路径列表 */
  Paths?: string[];
  /** 自动清理策略名称 */
  PolicyName?: string;
  /** 策略状态枚举值：enabled： 启用disabled： 禁用 */
  Status?: string;
}

declare interface ModifyAutoDeletePolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDataFlowRequest {
  /** 数据流动管理 ID ，通过查询数据流动接口获取 */
  DataFlowId: string;
  /** 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取 */
  FileSystemId: string;
  /** 数据流动名称；支持不超过64字符长度，支持中文、数字、_、- */
  DataFlowName?: string;
  /** 密钥 ID */
  SecretId?: string;
  /** 密钥 key */
  SecretKey?: string;
  /** KafkaConsumer 消费时使用的Topic参数 */
  UserKafkaTopic?: string;
  /** 服务地址 */
  ServerAddr?: string;
  /** name */
  UserName?: string;
  /** Kafka消费用户密码 */
  Password?: string;
  /** 元数据增量更新开关；1开启，0关闭 */
  AutoRefresh?: number;
}

declare interface ModifyDataFlowResponse {
  /** 数据流动管理 ID */
  DataFlowId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDataRetrievalRequest {
  /** 数据检索ID示例值：dataretrieval-123456 */
  DataRetrievalId: string;
  /** 数据检索名称示例值：DataDive */
  DataRetrievalName?: string;
  /** 聚合检索条件 示例值：from entries|where size >4096 */
  CompoundCondition?: string;
  /** 列表检索条件 */
  QueryCondition?: string;
  /** 数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一 */
  DayOfMonth?: string;
  /** 数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一 */
  DayOfWeek?: string;
  /** 重复时间点,0-23，小时 */
  Hour?: string;
}

declare interface ModifyDataRetrievalResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFileSystemAutoScaleUpRuleRequest {
  /** 文件系统 ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) */
  FileSystemId: string;
  /** 扩容阈值，范围[10-90] */
  ScaleUpThreshold: number;
  /** 扩容后目标阈值，范围[10-90]，该值要小于 ScaleUpThreshold */
  TargetThreshold: number;
  /** 规则状态 0：关闭，1：开启；不传保留原状态 */
  Status?: number;
}

declare interface ModifyFileSystemAutoScaleUpRuleResponse {
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 规则状态 0：关闭，1：开启 */
  Status?: number;
  /** 扩容阈值，范围[10-90] */
  ScaleUpThreshold?: number;
  /** 扩容后达到阈值，范围[10-90] */
  TargetThreshold?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLifecyclePolicyRequest {
  /** 生命周期管理策略名称，中文/英文/数字/下划线/中划线的组合，不超过64个字符 */
  LifecyclePolicyName: string;
  /** 生命周期管理策略关联的管理规则列表 */
  LifecycleRules: LifecycleRule[];
  /** 生命周期管理策略ID */
  LifecyclePolicyID: string;
}

declare interface ModifyLifecyclePolicyResponse {
  /** 生命周期管理策略ID */
  LifecyclePolicyID?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OverrideCfsRulesRequest {
  /** 权限组 ID */
  PermissionGroupId: string;
  /** 权限组规则列表 */
  RuleList: InputPermissionGroupRules[];
}

declare interface OverrideCfsRulesResponse {
  /** 权限组规则列表 */
  RuleList?: PGroupRuleInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RunDataRetrievalTaskRequest {
  /** 数据检索 ID。可通过 DescribeDataRetrieval 接口获取。 */
  DataRetrievalId: string;
}

declare interface RunDataRetrievalTaskResponse {
  /** 数据检索任务 ID。 */
  DataRetrievalTaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ScaleUpFileSystemRequest {
  /** 文件系统ID，通过查询文件系统列表获取；DescribeCfsFileSystems */
  FileSystemId: string;
  /** 扩容的目标容量（单位GiB） */
  TargetCapacity: number;
  /** 缓存空间扩容的目标容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。步长 40960 GiB（40TiB）。不传表示仅扩容容量空间、缓存空间保持不变单位：GiB */
  TargetCacheSize?: number;
}

declare interface ScaleUpFileSystemResponse {
  /** 文件系统Id */
  FileSystemId?: string;
  /** 扩容的目标容量（单位GiB） */
  TargetCapacity?: number;
  /** 缓存空间扩容的目标容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。步长 40960 GiB（40TiB）。不传表示仅扩容容量空间、缓存空间保持不变单位：GIB */
  TargetCacheSize?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SetUserQuotaRequest {
  /** 文件系统 ID,通过查询文件系统列表获取 */
  FileSystemId: string;
  /** 指定配额类型，包括Uid、Gid，Dir，分别代表用户配额，用户组配额，目录配额 */
  UserType: string;
  /** UID/GID信息 */
  UserId?: string;
  /** 容量硬限制，单位GiB。设置范围10-10000000。 */
  CapacityHardLimit?: number;
  /** 文件硬限制取值范围：[1000, 1000000000]单位：个默认值：无默认值 */
  FileHardLimit?: number;
  /** 需设置配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。不同目录之间不可存在包含关系。示例：若挂载的是CFS根目录 /，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/test1/test2若挂载的是CFS子目录 /subdir，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/subdir/test1/test2 */
  DirectoryPath?: string;
}

declare interface SetUserQuotaResponse {
  /** UID/GID信息 */
  UserId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SignUpCfsServiceRequest {
}

declare interface SignUpCfsServiceResponse {
  /** 该用户当前 CFS 服务的状态，creating 是开通中，created 是已开通 */
  CfsServiceStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopLifecycleDataTaskRequest {
  /** 任务ID */
  TaskId: string;
}

declare interface StopLifecycleDataTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopMigrationTaskRequest {
  /** 迁移任务Id */
  TaskId: string;
}

declare interface StopMigrationTaskResponse {
  /** 迁移任务Id */
  TaskId?: string;
  /** 迁移状态。0: 已完成；1: 创建中；2: 运行中；3: 终止中；4: 已终止；5: 创建失败；6: 运行失败；7: 结束中；8: 删除中；9: 等待中 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindAccessCertRequest {
  /** 访问凭证ID */
  CertId: string;
  /** 文件系统 ID */
  FileSystemId: string;
}

declare interface UnbindAccessCertResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UnbindAutoSnapshotPolicyRequest {
  /** 需要解绑的文件系统ID列表，用"," 分割，文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) */
  FileSystemIds: string;
  /** 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取 */
  AutoSnapshotPolicyId: string;
}

declare interface UnbindAutoSnapshotPolicyResponse {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateAccessCertRequest {
  /** 访问凭证ID */
  CertId: string;
  /** 访问凭证描述 */
  CertDesc: string;
}

declare interface UpdateAccessCertResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateAutoSnapshotPolicyRequest {
  /** 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取 */
  AutoSnapshotPolicyId: string;
  /** 快照策略名称，不超过64个字符 */
  PolicyName?: string;
  /** 快照定期备份，按照星期一到星期日。 1代表星期一，7代表星期日，与DayOfMonth，IntervalDays 三者选一个 */
  DayOfWeek?: string;
  /** 快照定期备份在一天的哪一小时 */
  Hour?: string;
  /** 快照保留天数 */
  AliveDays?: number;
  /** 是否激活定期快照功能；1代表激活，0代表未激活 */
  IsActivated?: number;
  /** 定期快照在每月的第几天创建快照，该参数与DayOfWeek,IntervalDays 三者选一 */
  DayOfMonth?: string;
  /** 间隔天数定期执行快照，该参数与DayOfWeek,DayOfMonth 三者选一 */
  IntervalDays?: number;
}

declare interface UpdateAutoSnapshotPolicyResponse {
  /** 快照策略ID */
  AutoSnapshotPolicyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsFileSystemNameRequest {
  /** 文件系统 ID,通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取 */
  FileSystemId: string;
  /** 用户自定义文件系统名称，64字节内的中文字母数字或者 _,-,与CreationToken 至少填一个 */
  FsName?: string;
}

declare interface UpdateCfsFileSystemNameResponse {
  /** 用户自定义文件系统名称 */
  CreationToken?: string;
  /** 文件系统ID */
  FileSystemId?: string;
  /** 用户自定义文件系统名称 */
  FsName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsFileSystemPGroupRequest {
  /** 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取 */
  PGroupId: string;
  /** 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取 */
  FileSystemId: string;
}

declare interface UpdateCfsFileSystemPGroupResponse {
  /** 权限组 ID */
  PGroupId?: string;
  /** 文件系统 ID */
  FileSystemId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsFileSystemSizeLimitRequest {
  /** 文件系统容量限制大小，输入范围0-1073741824, 单位为GB；其中输入值为0时，表示不限制文件系统容量。 */
  FsLimit: number;
  /** 文件系统 ID，此功能需要开白使用，请[提交工单](https://console.cloud.tencent.com/workorder/category?from=ticket-tab)进行申请。当前仅支持通用标准型文件系统设置存储容量上限。该参数通过[查询文件系统](https://cloud.tencent.com/document/product/582/38170)获取。 */
  FileSystemId: string;
}

declare interface UpdateCfsFileSystemSizeLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsPGroupRequest {
  /** 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取 */
  PGroupId: string;
  /** 权限组名称，1-64个字符且只能为中文，字母，数字，下划线或横线 */
  Name?: string;
  /** 权限组描述信息，1-255个字符。 Name和Descinfo不能同时为空 */
  DescInfo?: string;
}

declare interface UpdateCfsPGroupResponse {
  /** 权限组ID */
  PGroupId?: string;
  /** 权限组名称 */
  Name?: string;
  /** 描述信息 */
  DescInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsRuleRequest {
  /** 权限组 ID，可通过DescribeCfsPGroups接口获取 */
  PGroupId: string;
  /** 规则 ID，可通过DescribeCfsRules接口获取 */
  RuleId: string;
  /** 可以填写单个 IP 或者单个网段，例如 10.1.10.11 或者 10.10.1.0/24。默认来访地址为*表示允许所有。同时需要注意，此处需填写 CVM 的内网 IP。 */
  AuthClientIp?: string;
  /** 读写权限, 值为RO、RW；其中 RO 为只读，RW 为读写，不填默认为只读 */
  RWPermission?: string;
  /** 用户权限，值为all_squash、no_all_squash、root_squash、no_root_squash，默认值为root_squashall_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息 */
  UserPermission?: string;
  /** 规则优先级，参数范围1-100。 其中 1 为最高，100为最低，默认值为100 */
  Priority?: number;
  /** 权限组规则备注说明入参限制：1-255个字符 */
  RuleDescription?: string;
}

declare interface UpdateCfsRuleResponse {
  /** 权限组 ID */
  PGroupId?: string;
  /** 规则 ID */
  RuleId?: string;
  /** 允许访问的客户端 IP 或者 IP 段 */
  AuthClientIp?: string;
  /** 读写权限 */
  RWPermission?: string;
  /** 用户权限 */
  UserPermission?: string;
  /** 优先级 */
  Priority?: number;
  /** 权限组规则备注描述 */
  RuleDescription?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateCfsSnapshotAttributeRequest {
  /** 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取 */
  SnapshotId: string;
  /** 文件系统快照名称，与AliveDays 必须填一个，快照名称，支持不超过64字符长度，支持中文、数字、_、- */
  SnapshotName?: string;
  /** 文件系统快照保留天数，与SnapshotName必须填一个，如果原来是永久保留时间，不允许修改成短期有效期 */
  AliveDays?: number;
}

declare interface UpdateCfsSnapshotAttributeResponse {
  /** 文件系统快照ID */
  SnapshotId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateFileSystemBandwidthLimitRequest {
  /** 文件系统 ID,可通过[DescribeCfsFileSystems](https://cloud.tencent.com/document/api/582/38170)接口获取 */
  FileSystemId: string;
  /** 文件系统带宽，仅吞吐型可填。单位MiB/s，最小为1GiB/s，最大200GiB/s。 */
  BandwidthLimit: number;
}

declare interface UpdateFileSystemBandwidthLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Cfs 文件存储} */
declare interface Cfs {
  (): Versions;
  /** 配置生命周期策略关联目录 {@link ApplyPathLifecyclePolicyRequest} {@link ApplyPathLifecyclePolicyResponse} */
  ApplyPathLifecyclePolicy(data: ApplyPathLifecyclePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ApplyPathLifecyclePolicyResponse>;
  /** 绑定访问凭证 {@link BindAccessCertRequest} {@link BindAccessCertResponse} */
  BindAccessCert(data: BindAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<BindAccessCertResponse>;
  /** 文件系统绑定快照策略 {@link BindAutoSnapshotPolicyRequest} {@link BindAutoSnapshotPolicyResponse} */
  BindAutoSnapshotPolicy(data: BindAutoSnapshotPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<BindAutoSnapshotPolicyResponse>;
  /** 创建访问凭证 {@link CreateAccessCertRequest} {@link CreateAccessCertResponse} */
  CreateAccessCert(data: CreateAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAccessCertResponse>;
  /** 创建数据自动化清理策略 {@link CreateAutoDeletePolicyRequest} {@link CreateAutoDeletePolicyResponse} */
  CreateAutoDeletePolicy(data: CreateAutoDeletePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAutoDeletePolicyResponse>;
  /** 创建定期快照策略 {@link CreateAutoSnapshotPolicyRequest} {@link CreateAutoSnapshotPolicyResponse} */
  CreateAutoSnapshotPolicy(data: CreateAutoSnapshotPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAutoSnapshotPolicyResponse>;
  /** 创建文件系统 {@link CreateCfsFileSystemRequest} {@link CreateCfsFileSystemResponse} */
  CreateCfsFileSystem(data: CreateCfsFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCfsFileSystemResponse>;
  /** 创建权限组 {@link CreateCfsPGroupRequest} {@link CreateCfsPGroupResponse} */
  CreateCfsPGroup(data: CreateCfsPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCfsPGroupResponse>;
  /** 创建权限组规则 {@link CreateCfsRuleRequest} {@link CreateCfsRuleResponse} */
  CreateCfsRule(data: CreateCfsRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCfsRuleResponse>;
  /** 创建文件系统快照 {@link CreateCfsSnapshotRequest} {@link CreateCfsSnapshotResponse} */
  CreateCfsSnapshot(data: CreateCfsSnapshotRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCfsSnapshotResponse>;
  /** 创建数据流动 {@link CreateDataFlowRequest} {@link CreateDataFlowResponse} */
  CreateDataFlow(data: CreateDataFlowRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataFlowResponse>;
  /** 创建数据检索 {@link CreateDataRetrievalRequest} {@link CreateDataRetrievalResponse} */
  CreateDataRetrieval(data: CreateDataRetrievalRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataRetrievalResponse>;
  /** 创建数据管理任务 {@link CreateLifecycleDataTaskRequest} {@link CreateLifecycleDataTaskResponse} */
  CreateLifecycleDataTask(data: CreateLifecycleDataTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLifecycleDataTaskResponse>;
  /** 创建生命周期策略 {@link CreateLifecyclePolicyRequest} {@link CreateLifecyclePolicyResponse} */
  CreateLifecyclePolicy(data: CreateLifecyclePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLifecyclePolicyResponse>;
  /** 创建下载生命周期文件列表任务 {@link CreateLifecyclePolicyDownloadTaskRequest} {@link CreateLifecyclePolicyDownloadTaskResponse} */
  CreateLifecyclePolicyDownloadTask(data?: CreateLifecyclePolicyDownloadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLifecyclePolicyDownloadTaskResponse>;
  /** 创建迁移任务 {@link CreateMigrationTaskRequest} {@link CreateMigrationTaskResponse} */
  CreateMigrationTask(data: CreateMigrationTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMigrationTaskResponse>;
  /** 删除访问凭证 {@link DeleteAccessCertRequest} {@link DeleteAccessCertResponse} */
  DeleteAccessCert(data: DeleteAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAccessCertResponse>;
  /** 删除指定自动删除策略 {@link DeleteAutoDeletePolicyRequest} {@link DeleteAutoDeletePolicyResponse} */
  DeleteAutoDeletePolicy(data: DeleteAutoDeletePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAutoDeletePolicyResponse>;
  /** 删除快照策略 {@link DeleteAutoSnapshotPolicyRequest} {@link DeleteAutoSnapshotPolicyResponse} */
  DeleteAutoSnapshotPolicy(data: DeleteAutoSnapshotPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAutoSnapshotPolicyResponse>;
  /** 删除文件系统 {@link DeleteCfsFileSystemRequest} {@link DeleteCfsFileSystemResponse} */
  DeleteCfsFileSystem(data: DeleteCfsFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCfsFileSystemResponse>;
  /** 删除权限组 {@link DeleteCfsPGroupRequest} {@link DeleteCfsPGroupResponse} */
  DeleteCfsPGroup(data: DeleteCfsPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCfsPGroupResponse>;
  /** 删除权限组规则 {@link DeleteCfsRuleRequest} {@link DeleteCfsRuleResponse} */
  DeleteCfsRule(data: DeleteCfsRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCfsRuleResponse>;
  /** 删除文件系统快照 {@link DeleteCfsSnapshotRequest} {@link DeleteCfsSnapshotResponse} */
  DeleteCfsSnapshot(data?: DeleteCfsSnapshotRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCfsSnapshotResponse>;
  /** 删除数据流动 {@link DeleteDataFlowRequest} {@link DeleteDataFlowResponse} */
  DeleteDataFlow(data: DeleteDataFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataFlowResponse>;
  /** 删除数据检索 {@link DeleteDataRetrievalRequest} {@link DeleteDataRetrievalResponse} */
  DeleteDataRetrieval(data: DeleteDataRetrievalRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataRetrievalResponse>;
  /** 删除生命周期管理策略 {@link DeleteLifecyclePolicyRequest} {@link DeleteLifecyclePolicyResponse} */
  DeleteLifecyclePolicy(data: DeleteLifecyclePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLifecyclePolicyResponse>;
  /** 删除迁移任务 {@link DeleteMigrationTaskRequest} {@link DeleteMigrationTaskResponse} */
  DeleteMigrationTask(data: DeleteMigrationTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMigrationTaskResponse>;
  /** 删除文件系统配额 {@link DeleteUserQuotaRequest} {@link DeleteUserQuotaResponse} */
  DeleteUserQuota(data: DeleteUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUserQuotaResponse>;
  /** 查询访问凭证列表 {@link DescribeAccessCertsRequest} {@link DescribeAccessCertsResponse} */
  DescribeAccessCerts(data?: DescribeAccessCertsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessCertsResponse>;
  /** 查询数据自动删除策略列表 {@link DescribeAutoDeletePoliciesRequest} {@link DescribeAutoDeletePoliciesResponse} */
  DescribeAutoDeletePolicies(data?: DescribeAutoDeletePoliciesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoDeletePoliciesResponse>;
  /** 查询文件系统快照策略列表信息 {@link DescribeAutoSnapshotPoliciesRequest} {@link DescribeAutoSnapshotPoliciesResponse} */
  DescribeAutoSnapshotPolicies(data?: DescribeAutoSnapshotPoliciesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoSnapshotPoliciesResponse>;
  /** 查询区域可用情况 {@link DescribeAvailableZoneInfoRequest} {@link DescribeAvailableZoneInfoResponse} */
  DescribeAvailableZoneInfo(data?: DescribeAvailableZoneInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAvailableZoneInfoResponse>;
  /** 获取对象存储桶列表 {@link DescribeBucketListRequest} {@link DescribeBucketListResponse} */
  DescribeBucketList(data: DescribeBucketListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBucketListResponse>;
  /** 查询文件系统客户端 {@link DescribeCfsFileSystemClientsRequest} {@link DescribeCfsFileSystemClientsResponse} */
  DescribeCfsFileSystemClients(data: DescribeCfsFileSystemClientsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsFileSystemClientsResponse>;
  /** 查询文件系统 {@link DescribeCfsFileSystemsRequest} {@link DescribeCfsFileSystemsResponse} */
  DescribeCfsFileSystems(data?: DescribeCfsFileSystemsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsFileSystemsResponse>;
  /** 查询权限组列表 {@link DescribeCfsPGroupsRequest} {@link DescribeCfsPGroupsResponse} */
  DescribeCfsPGroups(data?: DescribeCfsPGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsPGroupsResponse>;
  /** 查询权限组规则 {@link DescribeCfsRulesRequest} {@link DescribeCfsRulesResponse} */
  DescribeCfsRules(data: DescribeCfsRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsRulesResponse>;
  /** 查询CFS服务状态 {@link DescribeCfsServiceStatusRequest} {@link DescribeCfsServiceStatusResponse} */
  DescribeCfsServiceStatus(data?: DescribeCfsServiceStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsServiceStatusResponse>;
  /** 文件系统快照概览 {@link DescribeCfsSnapshotOverviewRequest} {@link DescribeCfsSnapshotOverviewResponse} */
  DescribeCfsSnapshotOverview(data?: DescribeCfsSnapshotOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsSnapshotOverviewResponse>;
  /** 查询快照列表 {@link DescribeCfsSnapshotsRequest} {@link DescribeCfsSnapshotsResponse} */
  DescribeCfsSnapshots(data?: DescribeCfsSnapshotsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCfsSnapshotsResponse>;
  /** 查询数据流动信息 {@link DescribeDataFlowRequest} {@link DescribeDataFlowResponse} */
  DescribeDataFlow(data?: DescribeDataFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataFlowResponse>;
  /** 查询数据检索 {@link DescribeDataRetrievalRequest} {@link DescribeDataRetrievalResponse} */
  DescribeDataRetrieval(data?: DescribeDataRetrievalRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataRetrievalResponse>;
  /** 查询数据检索任务 {@link DescribeDataRetrievalTaskRequest} {@link DescribeDataRetrievalTaskResponse} */
  DescribeDataRetrievalTask(data: DescribeDataRetrievalTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDataRetrievalTaskResponse>;
  /** 查询数据管理任务 {@link DescribeLifecycleDataTaskRequest} {@link DescribeLifecycleDataTaskResponse} */
  DescribeLifecycleDataTask(data: DescribeLifecycleDataTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLifecycleDataTaskResponse>;
  /** 查询生命周期管理策略 {@link DescribeLifecyclePoliciesRequest} {@link DescribeLifecyclePoliciesResponse} */
  DescribeLifecyclePolicies(data?: DescribeLifecyclePoliciesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLifecyclePoliciesResponse>;
  /** 获取迁移任务列表 {@link DescribeMigrationTasksRequest} {@link DescribeMigrationTasksResponse} */
  DescribeMigrationTasks(data?: DescribeMigrationTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMigrationTasksResponse>;
  /** 查询文件系统挂载点 {@link DescribeMountTargetsRequest} {@link DescribeMountTargetsResponse} */
  DescribeMountTargets(data: DescribeMountTargetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMountTargetsResponse>;
  /** 查询快照操作日志 {@link DescribeSnapshotOperationLogsRequest} {@link DescribeSnapshotOperationLogsResponse} */
  DescribeSnapshotOperationLogs(data: DescribeSnapshotOperationLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSnapshotOperationLogsResponse>;
  /** 查询文件系统配额 {@link DescribeUserQuotaRequest} {@link DescribeUserQuotaResponse} */
  DescribeUserQuota(data: DescribeUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserQuotaResponse>;
  /** 目录操作接口 {@link DoDirectoryOperationRequest} {@link DoDirectoryOperationResponse} */
  DoDirectoryOperation(data: DoDirectoryOperationRequest, config?: AxiosRequestConfig): AxiosPromise<DoDirectoryOperationResponse>;
  /** 下载访问凭证 {@link DownloadAccessCertRequest} {@link DownloadAccessCertResponse} */
  DownloadAccessCert(data: DownloadAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<DownloadAccessCertResponse>;
  /** 修改自动删除策略名称或清理路径 {@link ModifyAutoDeletePolicyRequest} {@link ModifyAutoDeletePolicyResponse} */
  ModifyAutoDeletePolicy(data: ModifyAutoDeletePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAutoDeletePolicyResponse>;
  /** 修改数据流动相关参数 {@link ModifyDataFlowRequest} {@link ModifyDataFlowResponse} */
  ModifyDataFlow(data: ModifyDataFlowRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDataFlowResponse>;
  /** 修改数据检索 {@link ModifyDataRetrievalRequest} {@link ModifyDataRetrievalResponse} */
  ModifyDataRetrieval(data: ModifyDataRetrievalRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDataRetrievalResponse>;
  /** 更新文件系统自动扩容策略 {@link ModifyFileSystemAutoScaleUpRuleRequest} {@link ModifyFileSystemAutoScaleUpRuleResponse} */
  ModifyFileSystemAutoScaleUpRule(data: ModifyFileSystemAutoScaleUpRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFileSystemAutoScaleUpRuleResponse>;
  /** 更新生命周期策略 {@link ModifyLifecyclePolicyRequest} {@link ModifyLifecyclePolicyResponse} */
  ModifyLifecyclePolicy(data: ModifyLifecyclePolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLifecyclePolicyResponse>;
  /** 批量覆盖式创建权限组规则 {@link OverrideCfsRulesRequest} {@link OverrideCfsRulesResponse} */
  OverrideCfsRules(data: OverrideCfsRulesRequest, config?: AxiosRequestConfig): AxiosPromise<OverrideCfsRulesResponse>;
  /** 执行数据检索任务 {@link RunDataRetrievalTaskRequest} {@link RunDataRetrievalTaskResponse} */
  RunDataRetrievalTask(data: RunDataRetrievalTaskRequest, config?: AxiosRequestConfig): AxiosPromise<RunDataRetrievalTaskResponse>;
  /** 文件系统存储量扩容 {@link ScaleUpFileSystemRequest} {@link ScaleUpFileSystemResponse} */
  ScaleUpFileSystem(data: ScaleUpFileSystemRequest, config?: AxiosRequestConfig): AxiosPromise<ScaleUpFileSystemResponse>;
  /** 设置文件系统配额 {@link SetUserQuotaRequest} {@link SetUserQuotaResponse} */
  SetUserQuota(data: SetUserQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<SetUserQuotaResponse>;
  /** 开通CFS服务 {@link SignUpCfsServiceRequest} {@link SignUpCfsServiceResponse} */
  SignUpCfsService(data?: SignUpCfsServiceRequest, config?: AxiosRequestConfig): AxiosPromise<SignUpCfsServiceResponse>;
  /** 终止生命周期任务的接口 {@link StopLifecycleDataTaskRequest} {@link StopLifecycleDataTaskResponse} */
  StopLifecycleDataTask(data: StopLifecycleDataTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StopLifecycleDataTaskResponse>;
  /** 终止迁移任务 {@link StopMigrationTaskRequest} {@link StopMigrationTaskResponse} */
  StopMigrationTask(data: StopMigrationTaskRequest, config?: AxiosRequestConfig): AxiosPromise<StopMigrationTaskResponse>;
  /** 解绑访问凭证 {@link UnbindAccessCertRequest} {@link UnbindAccessCertResponse} */
  UnbindAccessCert(data: UnbindAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindAccessCertResponse>;
  /** 解绑快照策略 {@link UnbindAutoSnapshotPolicyRequest} {@link UnbindAutoSnapshotPolicyResponse} */
  UnbindAutoSnapshotPolicy(data: UnbindAutoSnapshotPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<UnbindAutoSnapshotPolicyResponse>;
  /** 更新访问凭证 {@link UpdateAccessCertRequest} {@link UpdateAccessCertResponse} */
  UpdateAccessCert(data: UpdateAccessCertRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateAccessCertResponse>;
  /** 更新定期快照策略 {@link UpdateAutoSnapshotPolicyRequest} {@link UpdateAutoSnapshotPolicyResponse} */
  UpdateAutoSnapshotPolicy(data: UpdateAutoSnapshotPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateAutoSnapshotPolicyResponse>;
  /** 更新文件系统名 {@link UpdateCfsFileSystemNameRequest} {@link UpdateCfsFileSystemNameResponse} */
  UpdateCfsFileSystemName(data: UpdateCfsFileSystemNameRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsFileSystemNameResponse>;
  /** 更新文件系统的权限组 {@link UpdateCfsFileSystemPGroupRequest} {@link UpdateCfsFileSystemPGroupResponse} */
  UpdateCfsFileSystemPGroup(data: UpdateCfsFileSystemPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsFileSystemPGroupResponse>;
  /** 更新文件系统存储容量限制 {@link UpdateCfsFileSystemSizeLimitRequest} {@link UpdateCfsFileSystemSizeLimitResponse} */
  UpdateCfsFileSystemSizeLimit(data: UpdateCfsFileSystemSizeLimitRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsFileSystemSizeLimitResponse>;
  /** 更新权限组信息 {@link UpdateCfsPGroupRequest} {@link UpdateCfsPGroupResponse} */
  UpdateCfsPGroup(data: UpdateCfsPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsPGroupResponse>;
  /** 更新权限组规则 {@link UpdateCfsRuleRequest} {@link UpdateCfsRuleResponse} */
  UpdateCfsRule(data: UpdateCfsRuleRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsRuleResponse>;
  /** 更新文件系统快照信息 {@link UpdateCfsSnapshotAttributeRequest} {@link UpdateCfsSnapshotAttributeResponse} */
  UpdateCfsSnapshotAttribute(data: UpdateCfsSnapshotAttributeRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateCfsSnapshotAttributeResponse>;
  /** 更新文件系统吞吐 {@link UpdateFileSystemBandwidthLimitRequest} {@link UpdateFileSystemBandwidthLimitResponse} */
  UpdateFileSystemBandwidthLimit(data: UpdateFileSystemBandwidthLimitRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateFileSystemBandwidthLimitResponse>;
}

export declare type Versions = ["2019-07-19"];

export default Cfs;
