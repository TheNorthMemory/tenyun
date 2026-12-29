/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 集群内节点的规格磁盘规格描述 */
declare interface AttachCBSSpec {
  /** 节点磁盘类型，例如“CLOUD_SSD”\"CLOUD_PREMIUM" */
  DiskType?: string;
  /** 磁盘容量，单位G */
  DiskSize?: number;
  /** 磁盘总数 */
  DiskCount?: number;
  /** 描述 */
  DiskDesc?: string;
}

/** 备份任务详情 */
declare interface BackUpJobDisplay {
  /** 备份任务id */
  JobId?: number;
  /** 备份任务名 */
  Snapshot?: string;
  /** 任务类型(元数据),(数据) */
  BackUpType?: string;
  /** 备份数据量 */
  BackUpSize?: number;
  /** 任务创建时间 */
  BackUpTime?: string;
  /** 任务过期时间 */
  ExpireTime?: string;
  /** 任务状态 */
  JobStatus?: string;
  /** 处理数据量 */
  ProcessSize?: number;
  /** 错误原因 */
  ErrorReason?: string;
}

/** 备份表信息 */
declare interface BackupTableContent {
  /** 数据库 */
  Database: string;
  /** 表 */
  Table: string;
  /** 表总字节数 */
  TotalBytes: number;
  /** 虚拟cluster */
  VCluster?: string;
  /** 表ip */
  Ips?: string;
  /** zk路径 */
  ZooPath?: string;
  /** cvm的ip地址 */
  Rip?: string;
}

/** 资源信息 */
declare interface CNResource {
  /** 资源id */
  ID?: number;
  /** 集群的id */
  InstanceID?: string;
  /** 用户appid */
  AppID?: number;
  /** 用户uin */
  Uin?: string;
  /** 组件 */
  Component?: string;
  /** 部署模式 */
  DeployMode?: number;
  /** 规格名称 */
  SpecName?: string;
  /** 资源id */
  ResourceID?: string;
  /** 资源的状态 */
  Status?: number;
  /** 私有网络ip */
  IP?: string;
  /** 核数 */
  CPU?: number;
  /** 内存 */
  Memory?: number;
  /** 存储大小 */
  Storage?: number;
  /** 服务器ID */
  UUID?: string;
  /** 地域 */
  Region?: string;
  /** 地区 */
  Zone?: string;
  /** 详细信息 */
  Details?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 过期时间 */
  ExpireTime?: string;
}

/** 集群计费相关信息 */
declare interface Charge {
  /** 计费类型，“PREPAID” 预付费，“POSTPAID_BY_HOUR” 后付费 */
  ChargeType: string;
  /** ChargeType为PREPAID时，必传，表示是否自动续费，1表示自动续费开启 */
  RenewFlag?: number;
  /** ChargeType为PREPAID时，必传，表示计费时间长度，多少个月 */
  TimeSpan?: number;
}

/** 新增或是修改ck用户 */
declare interface CkUserAlterInfo {
  /** 集群实例id */
  InstanceId: string;
  /** 用户名 */
  UserName: string;
  /** base64加密后的密码 */
  PassWord: string;
  /** 描述 */
  Describe?: string;
  /** 账户的当前密码 */
  OriginalPassword?: string;
}

/** 用于返回XML格式的配置文件和内容以及其他配置文件有关的信息 */
declare interface ClusterConfigsInfoFromEMR {
  /** 配置文件名称 */
  FileName?: string;
  /** 配置文件对应的相关属性信息 */
  FileConf?: string;
  /** 配置文件对应的其他属性信息 */
  KeyConf?: string;
  /** 配置文件的内容，base64编码 */
  OriParam?: string;
  /** 用于表示当前配置文件是不是有过修改后没有重启，提醒用户需要重启 */
  NeedRestart?: number;
  /** 保存配置文件的路径 */
  FilePath?: string;
  /** 节点级配置的ip，当ConfigLevel取值为node时，此参数必选； */
  Ip?: string;
  /** 可选参数，参数取值：node,cluster; node: 节点级参数配置，cluster: 实例级参数配置； */
  ConfigLevel?: string;
}

/** clickhouse vcluster信息 */
declare interface ClusterInfo {
  /** vcluster名字 */
  ClusterName?: string;
  /** 当前cluster的IP列表 */
  NodeIps?: string[];
}

/** 云原生实例详情 */
declare interface CnInstanceInfo {
  /** ID值 */
  ID?: number;
  /** cdwch-cn或者其他 */
  InstanceType?: string;
  /** cdwch-cn或者其他 */
  InstanceName?: string;
  /** Running */
  Status?: string;
  /** 运行中 */
  StatusDesc?: string;
  /** 无 */
  InstanceStateInfo?: InstanceStateInfo;
  /** - */
  InstanceID?: string;
  /** 无 */
  Resources?: CNResource[];
  /** desc */
  IsSecondaryZone?: string;
  /** desc */
  SecondaryZoneInfo?: string;
}

/** 配置文件修改信息 */
declare interface ConfigSubmitContext {
  /** 配置文件名称 */
  FileName: string;
  /** 配置文件旧内容，base64编码 */
  OldConfValue: string;
  /** 配置文件新内容，base64编码 */
  NewConfValue: string;
  /** 保存配置文件的路径 */
  FilePath?: string;
  /** 节点ip信息，可选参数，当修改集群节点级配置（例如keeper_config.xml）时此参数必填； */
  Ip?: string;
}

/** 数据库权限信息 */
declare interface DatabasePrivilegeInfo {
  /** 数据库名称 */
  DatabaseName: string;
  /** 库表权限，SELECT、INSERT_ALL、ALTER、TRUNCATE、DROP_TABLE、CREATE_TABLE、DROP_DATABASE */
  DatabasePrivileges?: string[];
  /** 库下面的表权限 */
  TablePrivilegeList?: TablePrivilegeInfo[];
}

/** 群磁盘加密信息。用于 DescribeInstances / DescribeInstance 返回实例的当前加密配置，供控制台、SDK、运维侧识别该集群是否启用磁盘加密、使用的是哪一把 KMS 根密钥 */
declare interface DiskEncryptInfo {
  /** 加密类型枚举值：CUSTOMER_KMS： 客户自定义的KMS密钥信息TENCENT_KEY： 使用腾讯云自动创建的KMS密钥信息 */
  EncryptType?: string;
  /** KMS 根密钥ID */
  KmsKeyId?: string;
  /** KMS密钥地域 */
  KmsRegion?: string;
  /** KMS 根密钥 key 名 */
  KmsKeyName?: string;
}

/** 磁盘规格描述 */
declare interface DiskSpec {
  /** 磁盘类型，例如“CLOUD_SSD", "LOCAL_SSD"等 */
  DiskType: string;
  /** 磁盘类型说明，例如"云SSD", "本地SSD"等 */
  DiskDesc: string;
  /** 磁盘最小规格大小，单位G */
  MinDiskSize: number;
  /** 磁盘最大规格大小，单位G */
  MaxDiskSize: number;
  /** 磁盘数目 */
  DiskCount: number;
}

/** 事件任务 */
declare interface EventTask {
  /** 集群id */
  InstanceId?: string;
  /** 事件任务的id */
  EventTaskId?: number;
  /** 处理人uin */
  HandleUser?: string;
  /** 事件名称 */
  EventCode?: string;
  /** CVM相关事件的维修id */
  RepairId?: string;
  /** 事件名称描述 */
  EventNameDescribe?: string;
  /** 事件等级（0-低；1-中；2-高；3-严重） */
  EventPriority?: number;
  /** 事件详情 */
  EventDetail?: string;
  /** 影响集群节点 */
  IP?: string;
  /** 事件触发时间 */
  CreateTime?: string;
  /** 事件状态(1-待处理;2-已预约;3-处理中;4-已完成;5-处理中;6-自动处理中;-1-已忽略;-2-已删除) */
  Status?: number;
  /** 是否需要授权维修：1-不需要，2-需要 */
  NeedAuthorization?: number;
  /** 该事件涉及到的操作类型（OnlineMigrationForInstance-实例在线迁移,OnlineMaintenanceForInstance-实例在线维修,等） */
  OperationType?: string[];
  /** 完成时间 */
  FinishTime?: string;
  /** 操作指引 */
  OperationGuide?: string;
  /** 资源id */
  ResourceId?: string;
}

/** 集群分组信息描述 */
declare interface GroupInfo {
  /** 分组名称 */
  GroupName: string;
  /** 分片变量名称 */
  ShardName: string;
  /** 副本变量名称 */
  ReplicaName: string;
}

/** 集群配置信息 */
declare interface InstanceConfigInfo {
  /** 配置项名称 */
  ConfKey: string;
  /** 配置项内容 */
  ConfValue: string;
  /** 默认值 */
  DefaultValue?: string;
  /** 是否需要重启 */
  NeedRestart?: boolean;
  /** 是否可编辑 */
  Editable?: boolean;
  /** 配置项解释 */
  ConfDesc?: string;
  /** 文件名称 */
  FileName?: string;
  /** 规则名称类型 */
  ModifyRuleType?: string;
  /** 规则名称内容 */
  ModifyRuleValue?: string;
  /** 修改人的uin */
  Uin?: string;
  /** 修改时间 */
  ModifyTime?: string;
  /** 取值范围 */
  ValueRange?: string;
  /** 标记异常 */
  AbnormalParam?: string;
  /** 是否生效 */
  ConfigEffective?: string;
}

/** KV配置 */
declare interface InstanceConfigItem {
  /** key */
  ConfKey: string;
  /** value */
  ConfValue: string;
  /** add/delete/update */
  ModifyType?: string;
  /** 是否需要重启 */
  NeedRestart?: boolean;
  /** 修改前的值 */
  OriginalConfValue?: string;
}

/** Instance表detail字段 */
declare interface InstanceDetail {
  /** 告警策略是否可用 */
  EnableAlarmStrategy?: boolean;
}

/** 实例的描述信息 */
declare interface InstanceInfo {
  /** 集群实例ID, "cdw-xxxx" 字符串类型 */
  InstanceId?: string;
  /** 集群实例名称 */
  InstanceName?: string;
  /** 状态,Init 创建中; Serving 运行中；Deleted已销毁；Deleting 销毁中；Modify 集群变更中； */
  Status?: string;
  /** 版本 */
  Version?: string;
  /** 地域, ap-guangzhou */
  Region?: string;
  /** 可用区， ap-guangzhou-3 */
  Zone?: string;
  /** 私有网络名称 */
  VpcId?: string;
  /** 子网名称 */
  SubnetId?: string;
  /** 付费类型，"hour", "prepay" */
  PayMode?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 过期时间 */
  ExpireTime?: string;
  /** 数据节点描述信息 */
  MasterSummary?: NodesSummary;
  /** zookeeper节点描述信息 */
  CommonSummary?: NodesSummary;
  /** 高可用,"true" "false" */
  HA?: string;
  /** 访问地址，例如 "10.0.0.1:9000" */
  AccessInfo?: string;
  /** 记录ID，数值型 */
  Id?: number;
  /** regionId, 表示地域 */
  RegionId?: number;
  /** 可用区说明，例如 "广州二区" */
  ZoneDesc?: string;
  /** 错误流程说明信息 */
  FlowMsg?: string;
  /** 状态描述，例如“运行中”等 */
  StatusDesc?: string;
  /** 自动续费标记 */
  RenewFlag?: boolean;
  /** 标签列表 */
  Tags?: Tag[];
  /** 监控信息 */
  Monitor?: string;
  /** 是否开通日志 */
  HasClsTopic?: boolean;
  /** 日志主题ID */
  ClsTopicId?: string;
  /** 日志集ID */
  ClsLogSetId?: string;
  /** 是否支持xml配置管理 */
  EnableXMLConfig?: number;
  /** 区域 */
  RegionDesc?: string;
  /** 弹性网卡地址 */
  Eip?: string;
  /** 冷热分层系数 */
  CosMoveFactor?: number;
  /** external/local/yunti */
  Kind?: string;
  /** 是否弹性ck */
  IsElastic?: boolean;
  /** 集群详细状态 */
  InstanceStateInfo?: InstanceStateInfo;
  /** ZK高可用 */
  HAZk?: boolean;
  /** 挂载盘,默认0:没有类型；1:裸盘;2:lvm */
  MountDiskType?: number;
  /** chproxy连接ip */
  CHProxyVip?: string;
  /** cos buket的名字 */
  CosBucketName?: string;
  /** 是否可以挂载云盘 */
  CanAttachCbs?: boolean;
  /** 是否可以挂载云盘阵列 */
  CanAttachCbsLvm?: boolean;
  /** 是否可以挂载cos */
  CanAttachCos?: boolean;
  /** 服务信息 */
  Components?: ServiceInfo[];
  /** 可升级的内核版本 */
  UpgradeVersions?: string;
  /** ex-index */
  EsIndexId?: string;
  /** username */
  EsIndexUsername?: string;
  /** password */
  EsIndexPassword?: string;
  /** true */
  HasEsIndex?: boolean;
  /** true */
  IsSecondaryZone?: boolean;
  /** desc */
  SecondaryZoneInfo?: string;
  /** 是否clickhouse-keeper */
  ClickHouseKeeper?: boolean;
  /** 实例扩展信息 */
  Details?: InstanceDetail;
  /** 安全组白名单 */
  IsWhiteSGs?: boolean;
  /** 绑定的安全组 */
  BindSGs?: string[];
  /** 是否开启公网clb */
  HasPublicCloudClb?: boolean;
  /** 可升级的zk版本 */
  UpgradeZkVersions?: string;
  /** 是否显示rip */
  ShowRip?: string;
  /** 实例类型：标准型 standard，无keeper节点类型noKeeper； */
  InstanceType?: string;
  /** keyvalue视图 */
  EnableConfigKeyValue?: string;
  /** 实例是否开启HTTPS枚举值：true： 已开启HTTPSfalse： 未开启HTTPS */
  HttpsEnabled?: boolean;
  /** 集群磁盘加密配置 */
  DiskEncryptInfo?: DiskEncryptInfo;
}

/** 实例节点描述信息 */
declare interface InstanceNode {
  /** IP地址 */
  Ip?: string;
  /** 机型，如 S1 */
  Spec?: string;
  /** cpu核数 */
  Core?: number;
  /** 内存大小 */
  Memory?: number;
  /** 磁盘类型 */
  DiskType?: string;
  /** 磁盘大小 */
  DiskSize?: number;
  /** 所属clickhouse cluster名称 */
  Cluster?: string;
  /** 节点所属的分组信息 */
  NodeGroups?: GroupInfo[];
  /** VPC IP */
  Rip?: string;
  /** ture的时候表示该节点上部署了chPROXY进程 */
  IsCHProxy?: boolean;
  /** 节点状态 */
  Status?: string;
  /** 节点uuid */
  UUID?: string;
  /** 区 */
  Zone?: string;
  /** 去描述 */
  ZoneDesc?: string;
  /** 真实资源id */
  RealResourceId?: string;
  /** 子网信息 */
  SubnetId?: string;
  /** 私有链接的直连ip */
  DirectIP?: string;
}

/** 集群状态抽象后的结构体 */
declare interface InstanceStateInfo {
  /** 集群状态，例如：Serving */
  InstanceState?: string;
  /** 集群操作创建时间 */
  FlowCreateTime?: string;
  /** 集群操作名称 */
  FlowName?: string;
  /** 集群操作进度 */
  FlowProgress?: number;
  /** 集群状态描述，例如：运行中 */
  InstanceStateDesc?: string;
  /** 集群流程错误信息，例如：“创建失败，资源不足” */
  FlowMsg?: string;
  /** 当前步骤的名称，例如：”购买资源中“ */
  ProcessName?: string;
  /** 请求id */
  RequestId?: string;
  /** 流程的二级名称 */
  ProcessSubName?: string | null;
  /** 请求ID */
  RequestID?: string | null;
}

/** kv配置，多层级item */
declare interface MapConfigItem {
  /** key */
  ConfKey?: string;
  /** 列表 */
  Items?: InstanceConfigInfo[];
}

/** 创建集群时的规格 */
declare interface NodeSpec {
  /** 规格名称 */
  SpecName: string;
  /** 数量 */
  Count: number;
  /** 云盘大小 */
  DiskSize: number;
}

/** 节点角色描述信息 */
declare interface NodesSummary {
  /** 机型，如 S1 */
  Spec?: string;
  /** 节点数目 */
  NodeSize?: number;
  /** cpu核数，单位个 */
  Core?: number;
  /** 内存大小，单位G */
  Memory?: number;
  /** 磁盘大小，单位G */
  Disk?: number;
  /** 磁盘类型 */
  DiskType?: string;
  /** 磁盘描述 */
  DiskDesc?: string;
  /** 挂载云盘信息 */
  AttachCBSSpec?: AttachCBSSpec;
  /** 子产品类型 */
  SubProductType?: string;
  /** 规格对应的核数 */
  SpecCore?: number;
  /** 规格对应的内存大小 */
  SpecMemory?: number;
  /** 磁盘的数量 */
  DiskCount?: number;
  /** 磁盘的最大大小 */
  MaxDiskSize?: number;
  /** 是否为加密云盘 */
  Encrypt?: number;
}

/** 资源规格描述信息 */
declare interface ResourceSpec {
  /** 规格名称，例如“SCH1" */
  Name?: string;
  /** cpu核数 */
  Cpu?: number;
  /** 内存大小，单位G */
  Mem?: number;
  /** 分类标记，STANDARD/BIGDATA/HIGHIO分别表示标准型/大数据型/高IO */
  Type?: string;
  /** 系统盘描述信息 */
  SystemDisk?: DiskSpec;
  /** 数据盘描述信息 */
  DataDisk?: DiskSpec;
  /** 最大节点数目限制 */
  MaxNodeSize?: number;
  /** 是否可用，false代表售罄 */
  Available?: boolean;
  /** 规格描述信息 */
  ComputeSpecDesc?: string;
  /** 规格名 */
  DisplayName?: string;
  /** 库存数 */
  InstanceQuota?: number;
}

/** 策略详情 */
declare interface ScheduleStrategy {
  /** 备份桶名称 */
  CosBucketName?: string;
  /** 备份保留天数 */
  RetainDays?: number;
  /** 备份的天 */
  WeekDays?: string;
  /** 备份小时 */
  ExecuteHour?: number;
  /** 策略id */
  ScheduleId?: number;
  /** 下次备份时间 */
  NextBackupTime?: string;
}

/** 列表页搜索的标记列表 */
declare interface SearchTags {
  /** 标签的键 */
  TagKey?: string;
  /** 标签的值 */
  TagValue?: string;
  /** 1表示只输入标签的键，没有输入值；0表示输入键时且输入值 */
  AllValue?: number;
}

/** 副可用区详情 */
declare interface SecondaryZoneInfo {
  /** 副可用区 */
  SecondaryZone?: string;
  /** 可用区可用的子网id */
  SecondarySubnet?: string;
  /** 可用区可用的子网可用ip的数量 */
  UserIpNum?: string;
  /** 可用区可用的子网可用ip的数量 */
  SecondaryUserSubnetIPNum?: number;
}

/** 服务详细信息描述。 */
declare interface ServiceInfo {
  /** 服务名称 */
  Name?: string;
  /** 服务的版本 */
  Version?: string;
}

/** 表权限 */
declare interface TablePrivilegeInfo {
  /** 表名称 */
  TableName: string;
  /** 表权限列表 SELECT、INSERT_ALL、ALTER、TRUNCATE、DROP_TABLE 查询、插入、设置、清空表、删除表 */
  TablePrivileges: string[];
}

/** 标签描述 */
declare interface Tag {
  /** 标签的键 */
  TagKey: string;
  /** 标签的值 */
  TagValue: string;
}

declare interface ActionAlterCkUserRequest {
  /** 用户信息 */
  UserInfo: CkUserAlterInfo;
  /** api接口类型，AddSystemUser新增用户，UpdateSystemUser，修改用户 */
  ApiType: string;
}

declare interface ActionAlterCkUserResponse {
  /** 错误信息 */
  ErrMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBackUpScheduleRequest {
  /** 集群id */
  InstanceId: string;
  /** 策略类型 meta(元数据) data (表数据) */
  ScheduleType: string;
  /** 操作类型 create(创建) update(编辑修改) */
  OperationType: string;
  /** 保留天数 例如7 */
  RetainDays?: number;
  /** 编辑时需要传 */
  ScheduleId?: number;
  /** 选择的星期 逗号分隔，例如 2 代表周二 */
  WeekDays?: string;
  /** 执行小时 */
  ExecuteHour?: number;
  /** 备份表列表 */
  BackUpTables?: BackupTableContent[];
}

declare interface CreateBackUpScheduleResponse {
  /** 错误描述 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInstanceNewRequest {
  /** 可用区 */
  Zone: string;
  /** 是否高可用 */
  HaFlag: boolean;
  /** 私有网络 */
  UserVPCId: string;
  /** 子网 */
  UserSubnetId: string;
  /** 系统版本 */
  ProductVersion: string;
  /** 计费方式 */
  ChargeProperties: Charge;
  /** 实例名称 */
  InstanceName: string;
  /** 数据节点SpecName从DescribeSpec接口中返回的DataSpec.Name获取 */
  DataSpec: NodeSpec;
  /** 标签列表（废弃） */
  Tags?: Tag;
  /** 日志主题ID */
  ClsLogSetId?: string;
  /** COS桶名称 */
  CosBucketName?: string;
  /** 是否是裸盘挂载，默认值 0 为 未挂载，1 为挂载。 */
  MountDiskType?: number;
  /** 是否是ZK高可用 */
  HAZk?: boolean;
  /** ZK节点SpecName从DescribeSpec接口中返回的CommonSpec结构体的Name（ZK节点）获取 */
  CommonSpec?: NodeSpec;
  /** 标签列表 */
  TagItems?: Tag[];
  /** 副可用区信息 */
  SecondaryZoneInfo?: SecondaryZoneInfo[];
  /** default账号登录实例的密码。8-16个字符，至少包含大写字母、小写字母、数字和特殊字符!@#%^*中的三种，第一个字符不能为特殊字符 */
  CkDefaultUserPwd?: string;
  /** 集群类型 */
  ClusterType?: string;
}

declare interface CreateInstanceNewResponse {
  /** 流程ID */
  FlowId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBackUpDataRequest {
  /** 集群id */
  InstanceId: string;
  /** 任务id */
  BackUpJobId?: number;
  /** 是否删除所有数据 */
  IsDeleteAll?: boolean;
}

declare interface DeleteBackUpDataResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBackUpJobDetailRequest {
  /** 集群id */
  InstanceId: string;
  /** 任务id */
  BackUpJobId: number;
}

declare interface DescribeBackUpJobDetailResponse {
  /** 备份表详情 */
  TableContents?: BackupTableContent[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBackUpJobRequest {
  /** 集群id */
  InstanceId: string;
  /** 分页大小 */
  PageSize?: number;
  /** 页号 */
  PageNum?: number;
  /** 开始时间 */
  BeginTime?: string;
  /** 结束时间 */
  EndTime?: string;
}

declare interface DescribeBackUpJobResponse {
  /** 任务列表 */
  BackUpJobs?: BackUpJobDisplay[];
  /** 错误描述 */
  ErrorMsg?: string;
  /** 数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBackUpScheduleRequest {
  /** 集群id */
  InstanceId: string;
}

declare interface DescribeBackUpScheduleResponse {
  /** 备份是否开启 */
  BackUpOpened?: boolean;
  /** 元数据备份策略 */
  MetaStrategy?: ScheduleStrategy;
  /** 表数据备份策略 */
  DataStrategy?: ScheduleStrategy;
  /** 备份表列表 */
  BackUpContents?: BackupTableContent[];
  /** 备份的状态 */
  BackUpStatus?: number;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBackUpTablesRequest {
  /** 集群id */
  InstanceId: string;
}

declare interface DescribeBackUpTablesResponse {
  /** 可备份表列表 */
  AvailableTables?: BackupTableContent[];
  /** 错误描述 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCNInstancesRequest {
  /** 搜索的集群id名称 */
  SearchInstanceID?: string;
  /** 搜索的集群name */
  SearchInstanceName?: string;
  /** 分页参数，第一页为0，第二页为10 */
  Offset?: number;
  /** 分页参数，分页步长，默认为10 */
  Limit?: number;
  /** 搜索标签列表 */
  SearchTags?: SearchTags[];
  /** 集群类型，弹性版或自研数仓版 */
  InstanceType?: string;
  /** 组件名称列表 */
  Components?: string[];
}

declare interface DescribeCNInstancesResponse {
  /** 实例总数 */
  TotalCount?: number;
  /** 实例数组 */
  InstancesList?: CnInstanceInfo[];
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCkSqlApisRequest {
  /** 实例id */
  InstanceId: string;
  /** api接口名称,GetClusters:获取集群cluster列表GetSystemUsers:获取系统用户列表CheckNodeCluster: 检查节点是否隶属一个clusterGetClusterDatabases: 获取一个cluster下的数据库列表GetClusterTables: 获取一个cluster下的数据库表列表GetPrivilegeUsers: 获取授权的用户列表GET_USER_CLUSTER_PRIVILEGES:获取用户cluster下的权限GetUserClusterNewPrivileges:获取用户cluster下的权限 (新版）RevokeClusterUser:解绑cluster用户DeleteSystemUser:删除系统用户 —— 必须所有cluster先解绑GetUserOptionMessages:获取用户配置备注信息GET_USER_CONFIGS:获取用户配置列表 QUOTA、PROFILE、POLICY */
  ApiType: string;
  /** clickhouse逻辑集群名称，可通过连接集群执行 SHOW CLUSTERS 查询获得。当 ApiType 取值为 GET_SYSTEM_USERS、GET_PRIVILEGE_USERS、GET_CLUSTER_DATABASES或GET_CLUSTER_TABLES 时，本参数必填。 */
  Cluster?: string;
  /** 用户名称，api与user相关的必填 */
  UserName?: string;
  /** 账户的类型 */
  UserType?: string;
  /** 实例类型枚举值：SSC： 弹性版实例Standard： 标准版实例 */
  InstanceType?: string;
}

declare interface DescribeCkSqlApisResponse {
  /** 返回的查询数据，大部分情况是list，也可能是bool */
  ReturnData?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterConfigsRequest {
  /** 集群实例ID */
  InstanceId: string;
}

declare interface DescribeClusterConfigsResponse {
  /** 返回实例的配置文件相关的信息 */
  ClusterConfList?: ClusterConfigsInfoFromEMR[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEventTasksRequest {
  /** 集群id */
  InstanceId: string;
  /** 过滤的事件任务id */
  EventTaskId?: number;
  /** 页码，默认为1 */
  PageNumber?: number;
  /** 每页数量（支持10、20、30、50、100、200），默认为100 */
  PageSize?: number;
  /** 事件名称过滤 */
  EventCode?: string;
  /** (1-待处理;2-已预约;3-处理中;4-已结束;5-处理中;-1-已忽略;-2-已删除) */
  Status?: number[];
  /** 创建时间范围开始 (格式: YYYY-MM-DD HH:MM:SS)，最大支持查询180天信息 */
  StartTime?: string;
  /** 创建时间范围结束 (格式: YYYY-MM-DD HH:MM:SS) */
  EndTime?: string;
  /** 排序字段（事件类型：event_code；触发时间：create_time；完成时间：end_time） */
  SortField?: string;
  /** 排序顺序 (asc/desc) */
  SortOrder?: string;
}

declare interface DescribeEventTasksResponse {
  /** 产生的事件任务 */
  EventTasks?: EventTask[];
  /** 事件任务总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceClustersRequest {
  /** 实例ID */
  InstanceId: string;
}

declare interface DescribeInstanceClustersResponse {
  /** cluster列表 */
  Clusters?: ClusterInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceKeyValConfigsRequest {
  /** 集群实例ID */
  InstanceId: string;
  /** 搜索的配置项名称 */
  SearchConfigName?: string;
}

declare interface DescribeInstanceKeyValConfigsResponse {
  /** 参数列表 */
  ConfigItems?: InstanceConfigInfo[];
  /** 未配置的参数列表 */
  UnConfigItems?: InstanceConfigInfo[] | null;
  /** 配置的多层级参数列表 */
  MapConfigItems?: MapConfigItem[] | null;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceNodesRequest {
  /** 集群实例ID */
  InstanceId: string;
  /** 集群角色类型，“DATA” 为数据节点、“COMMON” 为 ZooKeeper 节点，默认为 "DATA" 数据节点。 */
  NodeRole?: string;
  /** 分页参数，第一页为0，第二页为10 */
  Offset?: number;
  /** 分页参数，分页步长，默认为10 */
  Limit?: number;
  /** 展现策略，All时显示所有 */
  DisplayPolicy?: string;
  /** 当true的时候返回所有节点，即Limit无限大 */
  ForceAll?: boolean;
}

declare interface DescribeInstanceNodesResponse {
  /** 总数 */
  TotalCount?: number;
  /** 实例节点总数 */
  InstanceNodesList?: InstanceNode[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceRequest {
  /** 集群实例ID */
  InstanceId: string;
  /** 是否是open api查询 */
  IsOpenApi?: boolean;
}

declare interface DescribeInstanceResponse {
  /** 实例描述信息 */
  InstanceInfo?: InstanceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceShardsRequest {
  /** 集群实例ID */
  InstanceId: string;
}

declare interface DescribeInstanceShardsResponse {
  /** 实例shard信息 */
  InstanceShardsList?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceStateRequest {
  /** 集群实例名称 */
  InstanceId: string;
}

declare interface DescribeInstanceStateResponse {
  /** 集群状态，例如：Serving */
  InstanceState?: string;
  /** 集群操作创建时间 */
  FlowCreateTime?: string;
  /** 集群操作名称 */
  FlowName?: string;
  /** 集群操作进度 */
  FlowProgress?: number;
  /** 集群状态描述，例如：运行中 */
  InstanceStateDesc?: string;
  /** 集群流程错误信息，例如：“创建失败，资源不足” */
  FlowMsg?: string;
  /** 当前步骤的名称，例如：”购买资源中“ */
  ProcessName?: string;
  /** 当前步骤的名称，例如：”购买资源中“ */
  ProcessSubName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstancesNewRequest {
  /** 搜索的集群id名称 */
  SearchInstanceId?: string;
  /** 搜索的集群name */
  SearchInstanceName?: string;
  /** 分页参数，第一页为0，第二页为10 */
  Offset?: number;
  /** 分页参数，分页步长，默认为10 */
  Limit?: number;
  /** 搜索标签列表 */
  SearchTags?: SearchTags[];
  /** 信息详细与否 */
  IsSimple?: boolean;
  /** vip列表 */
  Vips?: string[];
}

declare interface DescribeInstancesNewResponse {
  /** 实例总数 */
  TotalCount?: number;
  /** 实例数组 */
  InstancesList?: InstanceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSpecRequest {
  /** 地域信息，例如"ap-guangzhou-1" */
  Zone: string;
  /** 计费类型，PREPAID 包年包月，POSTPAID_BY_HOUR 按量计费 */
  PayMode?: string;
  /** 是否弹性ck */
  IsElastic?: boolean;
  /** 是否是购买页面需要的spec */
  CaseType?: number;
}

declare interface DescribeSpecResponse {
  /** zookeeper节点规格描述 */
  CommonSpec?: ResourceSpec[];
  /** 数据节点规格描述 */
  DataSpec?: ResourceSpec[];
  /** 云盘列表 */
  AttachCBSSpec?: DiskSpec[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyInstanceRequest {
  /** 集群id */
  InstanceId: string;
}

declare interface DestroyInstanceResponse {
  /** 作业id */
  FlowID?: string;
  /** 集群id */
  InstanceID?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyClusterConfigsRequest {
  /** 集群ID，例如cdwch-xxxx */
  InstanceId: string;
  /** 配置文件修改信息 */
  ModifyConfContext: ConfigSubmitContext[];
  /** 修改原因 */
  Remark?: string;
}

declare interface ModifyClusterConfigsResponse {
  /** 流程相关信息 */
  FlowId?: number;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceKeyValConfigsRequest {
  /** 实例ID */
  InstanceId: string;
  /** 新增配置列表 */
  AddItems?: InstanceConfigItem[];
  /** 更新配置列表 */
  UpdateItems?: InstanceConfigItem[];
  /** 删除配置列表 */
  DeleteItems?: InstanceConfigItem;
  /** 删除配置列表 */
  DelItems?: InstanceConfigItem[];
  /** 备注 */
  Remark?: string;
}

declare interface ModifyInstanceKeyValConfigsResponse {
  /** 错误信息 */
  ErrorMsg?: string;
  /** ID */
  FlowId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserNewPrivilegeRequest {
  /** 实例id */
  InstanceId: string;
  /** clickhouse逻辑集群名称，可通过连接集群执行 SHOW CLUSTERS 查询获得 */
  Cluster: string;
  /** 用户名 */
  UserName: string;
  /** 是否所有数据库表 */
  AllDatabase: boolean;
  /** 全局权限 */
  GlobalPrivileges?: string[];
  /** 数据库表权限 */
  DatabasePrivilegeList?: DatabasePrivilegeInfo[];
  /** 实例类型枚举值：SSC： 弹性版实例Standard： 标准版实例 */
  InstanceType?: string;
}

declare interface ModifyUserNewPrivilegeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OpenBackUpRequest {
  /** 集群id */
  InstanceId: string;
  /** OPEN 或者CLOSE */
  OperationType: string;
  /** 桶名字 */
  CosBucketName: string;
}

declare interface OpenBackUpResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecoverBackUpJobRequest {
  /** 集群id */
  InstanceId: string;
  /** 任务id */
  BackUpJobId: number;
}

declare interface RecoverBackUpJobResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResizeDiskRequest {
  /** 实例唯一ID */
  InstanceId: string;
  /** 节点类型，DATA：clickhouse节点，COMMON：为zookeeper节点 */
  Type: string;
  /** 磁盘扩容后容量，不能小于原有用量。clickhouse最小200，且为100的整数倍。 zk最小100，且为10的整数倍； */
  DiskSize: number;
}

declare interface ResizeDiskResponse {
  /** 流程ID */
  FlowId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartInstanceRequest {
  /** 实例id */
  InstanceId: string;
  /** 节点类型，可选值：CK / ZK / CHPROXY */
  NodeType: string;
  /** 符合节点类型的要重启的节点ip列表 */
  NodeIpList: string[];
  /** 是否滚动重启，默认为true */
  RollingRestart?: boolean;
}

declare interface RestartInstanceResponse {
  /** 任务id */
  FlowId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ScaleCNOutUpInstanceRequest {
  /** 实例唯一ID */
  InstanceId: string;
  /** warehouse名称 */
  VirtualCluster: string;
  /** 子网id */
  UserSubnetID: string;
  /** 新的warehouse的个数 */
  NewCount: number;
  /** 集群的规格2X-Small、X-Small、Small */
  NewSpecName: string;
}

declare interface ScaleCNOutUpInstanceResponse {
  /** 流程ID */
  FlowId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ScaleOutInstanceRequest {
  /** 实例唯一ID */
  InstanceId: string;
  /** 节点类型，DATA：clickhouse节点，COMMON：为zookeeper节点 */
  Type: string;
  /** 调整clickhouse节点数量 */
  NodeCount: number;
  /** v_cluster分组，	新增扩容节点将加入到已选择的v_cluster分组中，提交同步VIP生效. */
  ScaleOutCluster?: string;
  /** 子网剩余ip数量，用于判断当前实例子网剩余ip数是否能扩容。需要根据实际填写 */
  UserSubnetIPNum?: number;
  /** 同步元数据节点IP （uip），扩容的时候必填 */
  ScaleOutNodeIp?: string;
  /** 缩容节点shard的节点IP （uip），其中ha集群需要主副节点ip都传入以逗号分隔，缩容的时候必填 */
  ReduceShardInfo?: string[];
}

declare interface ScaleOutInstanceResponse {
  /** 流程ID */
  FlowId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ScaleUpInstanceRequest {
  /** 实例唯一ID */
  InstanceId: string;
  /** 节点类型，DATA：clickhouse节点，COMMON：为zookeeper节点 */
  Type: string;
  /** clickhouse节点规格。 */
  SpecName: string;
  /** 是否滚动重启，false为不滚动重启，true为滚动重启 */
  ScaleUpEnableRolling: boolean;
}

declare interface ScaleUpInstanceResponse {
  /** 流程ID */
  FlowId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 错误信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Cdwch 腾讯云数据仓库TCHouse-C} */
declare interface Cdwch {
  (): Versions;
  /** 新增、修改集群用户接口 {@link ActionAlterCkUserRequest} {@link ActionAlterCkUserResponse} */
  ActionAlterCkUser(data: ActionAlterCkUserRequest, config?: AxiosRequestConfig): AxiosPromise<ActionAlterCkUserResponse>;
  /** 创建或者修改备份策略 {@link CreateBackUpScheduleRequest} {@link CreateBackUpScheduleResponse} */
  CreateBackUpSchedule(data: CreateBackUpScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBackUpScheduleResponse>;
  /** 创建集群openApi {@link CreateInstanceNewRequest} {@link CreateInstanceNewResponse} */
  CreateInstanceNew(data: CreateInstanceNewRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInstanceNewResponse>;
  /** 删除备份数据 {@link DeleteBackUpDataRequest} {@link DeleteBackUpDataResponse} */
  DeleteBackUpData(data: DeleteBackUpDataRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBackUpDataResponse>;
  /** 查询备份任务列表 {@link DescribeBackUpJobRequest} {@link DescribeBackUpJobResponse} */
  DescribeBackUpJob(data: DescribeBackUpJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBackUpJobResponse>;
  /** 查询备份任务详情 {@link DescribeBackUpJobDetailRequest} {@link DescribeBackUpJobDetailResponse} */
  DescribeBackUpJobDetail(data: DescribeBackUpJobDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBackUpJobDetailResponse>;
  /** 查询备份策略信息 {@link DescribeBackUpScheduleRequest} {@link DescribeBackUpScheduleResponse} */
  DescribeBackUpSchedule(data: DescribeBackUpScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBackUpScheduleResponse>;
  /** 获取可备份表信息 {@link DescribeBackUpTablesRequest} {@link DescribeBackUpTablesResponse} */
  DescribeBackUpTables(data: DescribeBackUpTablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBackUpTablesResponse>;
  /** 获取云原生实例列表 {@link DescribeCNInstancesRequest} {@link DescribeCNInstancesResponse} */
  DescribeCNInstances(data?: DescribeCNInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCNInstancesResponse>;
  /** 查询集群用户相关信息 {@link DescribeCkSqlApisRequest} {@link DescribeCkSqlApisResponse} */
  DescribeCkSqlApis(data: DescribeCkSqlApisRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCkSqlApisResponse>;
  /** 获取集群配置文件内容 {@link DescribeClusterConfigsRequest} {@link DescribeClusterConfigsResponse} */
  DescribeClusterConfigs(data: DescribeClusterConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterConfigsResponse>;
  /** 获取产生的事件任务 {@link DescribeEventTasksRequest} {@link DescribeEventTasksResponse} */
  DescribeEventTasks(data: DescribeEventTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEventTasksResponse>;
  /** 描述实例信息 {@link DescribeInstanceRequest} {@link DescribeInstanceResponse} */
  DescribeInstance(data: DescribeInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceResponse>;
  /** vcluster列表 {@link DescribeInstanceClustersRequest} {@link DescribeInstanceClustersResponse} */
  DescribeInstanceClusters(data: DescribeInstanceClustersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceClustersResponse>;
  /** 在集群详情页面获取所有参数列表 {@link DescribeInstanceKeyValConfigsRequest} {@link DescribeInstanceKeyValConfigsResponse} */
  DescribeInstanceKeyValConfigs(data: DescribeInstanceKeyValConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceKeyValConfigsResponse>;
  /** 获取实例节点信息列表 {@link DescribeInstanceNodesRequest} {@link DescribeInstanceNodesResponse} */
  DescribeInstanceNodes(data: DescribeInstanceNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceNodesResponse>;
  /** 获取实例shard信息列表 {@link DescribeInstanceShardsRequest} {@link DescribeInstanceShardsResponse} */
  DescribeInstanceShards(data: DescribeInstanceShardsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceShardsResponse>;
  /** 获取集群实例状态 {@link DescribeInstanceStateRequest} {@link DescribeInstanceStateResponse} */
  DescribeInstanceState(data: DescribeInstanceStateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceStateResponse>;
  /** 获取实例简单信息列表 {@link DescribeInstancesNewRequest} {@link DescribeInstancesNewResponse} */
  DescribeInstancesNew(data?: DescribeInstancesNewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstancesNewResponse>;
  /** 获取集群规格 {@link DescribeSpecRequest} {@link DescribeSpecResponse} */
  DescribeSpec(data: DescribeSpecRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSpecResponse>;
  /** 销毁集群api {@link DestroyInstanceRequest} {@link DestroyInstanceResponse} */
  DestroyInstance(data: DestroyInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyInstanceResponse>;
  /** 修改集群配置文件接口 {@link ModifyClusterConfigsRequest} {@link ModifyClusterConfigsResponse} */
  ModifyClusterConfigs(data: ModifyClusterConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyClusterConfigsResponse>;
  /** KV模式修改配置接口 {@link ModifyInstanceKeyValConfigsRequest} {@link ModifyInstanceKeyValConfigsResponse} */
  ModifyInstanceKeyValConfigs(data: ModifyInstanceKeyValConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceKeyValConfigsResponse>;
  /** 新增、修改集群账号cluster权限（新版） {@link ModifyUserNewPrivilegeRequest} {@link ModifyUserNewPrivilegeResponse} */
  ModifyUserNewPrivilege(data: ModifyUserNewPrivilegeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserNewPrivilegeResponse>;
  /** 开启或者关闭策略 {@link OpenBackUpRequest} {@link OpenBackUpResponse} */
  OpenBackUp(data: OpenBackUpRequest, config?: AxiosRequestConfig): AxiosPromise<OpenBackUpResponse>;
  /** 备份恢复 {@link RecoverBackUpJobRequest} {@link RecoverBackUpJobResponse} */
  RecoverBackUpJob(data: RecoverBackUpJobRequest, config?: AxiosRequestConfig): AxiosPromise<RecoverBackUpJobResponse>;
  /** 扩容磁盘容量 {@link ResizeDiskRequest} {@link ResizeDiskResponse} */
  ResizeDisk(data: ResizeDiskRequest, config?: AxiosRequestConfig): AxiosPromise<ResizeDiskResponse>;
  /** 重启实例 {@link RestartInstanceRequest} {@link RestartInstanceResponse} */
  RestartInstance(data: RestartInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<RestartInstanceResponse>;
  /** 通过接口弹性伸缩云原生集群(openapi) {@link ScaleCNOutUpInstanceRequest} {@link ScaleCNOutUpInstanceResponse} */
  ScaleCNOutUpInstance(data: ScaleCNOutUpInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ScaleCNOutUpInstanceResponse>;
  /** 水平调整实例节点 {@link ScaleOutInstanceRequest} {@link ScaleOutInstanceResponse} */
  ScaleOutInstance(data: ScaleOutInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ScaleOutInstanceResponse>;
  /** 垂直扩缩容节点规格 {@link ScaleUpInstanceRequest} {@link ScaleUpInstanceResponse} */
  ScaleUpInstance(data: ScaleUpInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ScaleUpInstanceResponse>;
}

export declare type Versions = ["2020-09-15"];

export default Cdwch;
