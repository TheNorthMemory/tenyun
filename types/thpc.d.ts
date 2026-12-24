/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 任务的应用环境配置信息。 */
declare interface Application {
  /** 待执行脚本命令。 */
  Commands: CommandItem[];
  /** 存储目录挂载配置。 */
  StorageMounts?: StorageMount[];
  /** 用户自定义环境变量。 */
  EnvVars?: EnvVar[];
  /** 容器配置信息。 */
  Docker?: Docker;
  /** 无 */
  OutputRedirect?: OutputRedirect;
  /** 表示所选训练框架，支持可选参数 - PyTorch：表示提交PyTorch训练作业- Custom：表示用户自定义作业默认参数为：Custom */
  JobType?: string;
  /** 表示所选训练框架，支持可选参数 - PyTorch：表示提交PyTorch训练作业- Custom：表示用户自定义作业默认参数为：Custom */
  TaskType?: string;
}

/** 描述CFS文件系统版本和挂载信息 */
declare interface CFSOption {
  /** 文件系统本地挂载路径。 */
  LocalPath: string;
  /** 文件系统远程挂载ip及路径。 */
  RemotePath?: string;
  /** 文件系统协议类型。NFS 3.0NFS 4.0TURBO */
  Protocol?: string;
  /** 文件系统存储类型，默认值SD；其中 SD 为通用标准型标准型存储， HP为通用性能型存储， TB为turbo标准型， TP 为turbo性能型。 */
  StorageType?: string;
  /** 文件系统挂载挂载命令参数选项。- NFS 3.0默认值：vers=3,nolock,proto=tcp,noresvport- NFS 4.0默认值：vers=4.0,noresvport- TURBO默认值：user_xattr */
  MountOption?: string;
  /** 文件系统ID 文件系统ID通过调用接口[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170)获取。 */
  FileSystemId?: string;
}

/** CFS存储选项概览信息。 */
declare interface CFSOptionOverview {
  /** 文件系统本地挂载路径。 */
  LocalPath: string;
  /** 文件系统远程挂载ip及路径。 */
  RemotePath: string;
  /** 文件系统协议类型。NFS 3.0。NFS 4.0。TURBO。 */
  Protocol: string;
  /** 文件系统存储类型，默认值SD；其中 SD 为通用标准型标准型存储， HP为通用性能型存储， TB为turbo标准型， TP 为turbo性能型。 */
  StorageType: string;
  /** 文件系统挂载命令参数选项。 */
  MountOption?: string;
}

/** 符合条件的集群活动信息。 */
declare interface ClusterActivity {
  /** 集群ID。 */
  ClusterId?: string;
  /** 集群活动ID。 */
  ActivityId?: string;
  /** 集群活动类型。取值范围：CreateAndAddNodes：创建实例并添加进集群RemoveNodesFromCluster：从集群移除实例TerminateNodes：销毁实例MountStorageOption：增加挂载选项并进行挂载UmountStorageOption：删除集群挂载存储选项并解挂载 */
  ActivityType?: string;
  /** 集群活动状态。取值范围：PENDING：等待运行RUNNING：运行中SUCCESSFUL：活动成功PARTIALLY_SUCCESSFUL：活动部分成功FAILED：活动失败 */
  ActivityStatus?: string;
  /** 集群活动状态码。 */
  ActivityStatusCode?: string;
  /** 集群活动结果详情。 */
  ResultDetail?: string | null;
  /** 集群活动起因。 */
  Cause?: string;
  /** 集群活动描述。 */
  Description?: string;
  /** 集群活动相关节点活动集合。 */
  RelatedNodeActivitySet?: NodeActivity[];
  /** 集群活动开始时间。 */
  StartTime?: string;
  /** 集群活动结束时间。 */
  EndTime?: string;
  /** 队列名称。集群级活动（如创建/删除集群）此字段为空，队列级活动（如扩容/缩容）为对应队列名。 */
  QueueName?: string | null;
}

/** 集群概览信息。 */
declare interface ClusterOverview {
  /** 集群ID。 */
  ClusterId?: string;
  /** 集群状态。取值范围：PENDING：创建中INITING：初始化中INIT_FAILED：初始化失败RUNNING：运行中TERMINATING：销毁中 */
  ClusterStatus?: string;
  /** 集群名称。 */
  ClusterName?: string;
  /** 集群位置信息。 */
  Placement?: Placement;
  /** 集群创建时间。 */
  CreateTime?: string;
  /** 集群调度器。 */
  SchedulerType?: string;
  /** 集群调度器版本。 */
  SchedulerVersion?: string;
  /** 计算节点数量。 */
  ComputeNodeCount?: number;
  /** 计算节点概览。 */
  ComputeNodeSet?: ComputeNodeOverview[];
  /** 管控节点数量。 */
  ManagerNodeCount?: number;
  /** 管控节点概览。 */
  ManagerNodeSet?: ManagerNodeOverview[];
  /** 登录节点概览。 */
  LoginNodeSet?: LoginNodeOverview[];
  /** 登录节点数量。 */
  LoginNodeCount?: number;
  /** 弹性伸缩类型。 */
  AutoScalingType?: string;
  /** 集群所属私有网络ID。 */
  VpcId?: string;
  /** 集群类型 */
  ClusterType?: string;
  /** 集群销毁保护开关状态，当前支持参数：- ON: 集群销毁保护打开- OFF: 集群销毁保护关闭 */
  DeletionProtection?: string;
}

/** 任务执行命令脚本。 */
declare interface CommandItem {
  /** 脚本命令 */
  Command: string;
}

/** 计算节点信息。 */
declare interface ComputeNode {
  /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
  InstanceChargeType?: string;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid;
  /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
  InstanceType?: string;
  /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
  SystemDisk?: SystemDisk;
  /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
  DataDisks?: DataDisk[];
  /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
  InternetAccessible?: InternetAccessible;
  /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
  InstanceName?: string;
  /** 实例所属项目ID。该参数可以通过调用 [DescribeProject](https://cloud.tencent.com/document/api/651/78725) 的返回值中的 projectId 字段来获取。不填为默认项目。 */
  ProjectId?: number;
  /** 实例资源类型，默认是CVM资源 */
  ResourceType?: string;
}

/** 计算节点概览。 */
declare interface ComputeNodeOverview {
  /** 计算节点ID。 */
  NodeId?: string;
}

/** COS挂载信息 */
declare interface CosOption {
  /** 文件系统本地挂载路径。 */
  LocalPath: string;
  /** COS桶地址，可以在COS桶详情页查看。 */
  RemotePath: string;
  /** cosfs2挂载工具支持的参数。 */
  MountParamsOption?: string;
}

/** COS存储选项概览信息。 */
declare interface CosOptionOverview {
  /** 文件系统本地挂载路径。 */
  LocalPath?: string;
  /** COS桶地址。 */
  RemotePath?: string;
  /** COS挂载参数 */
  MountOption?: string;
}

/** 描述了数据盘的信息 */
declare interface DataDisk {
  /** 数据盘大小，单位：GB。最小调整步长为10G，不同数据盘类型取值范围不同，具体限制详见：[存储概述](https://cloud.tencent.com/document/product/213/4952)。默认值为0，表示不购买数据盘。更多限制详见产品文档。 */
  DiskSize: number | null;
  /** 数据盘类型。数据盘类型限制详见[存储概述](https://cloud.tencent.com/document/product/213/4952)。取值范围：LOCAL_NVME：本地NVME硬盘，与InstanceType强相关，不支持指定LOCAL_PRO：本地HDD硬盘，与InstanceType强相关，不支持指定CLOUD_BASIC：普通云硬盘CLOUD_PREMIUM：高性能云硬盘CLOUD_SSD：SSD云硬盘CLOUD_HSSD：增强型SSD云硬盘CLOUD_TSSD：极速型SSD云硬盘CLOUD_BSSD：通用型SSD云硬盘 */
  DiskType?: string | null;
}

/** 容器配置信息。 */
declare interface Docker {
  /** 容器镜像地址 */
  Image: string;
  /** 容器运行参数 */
  RunArgs?: string[];
}

/** 描述了实例的增强服务启用情况与其设置，如云安全，腾讯云可观测平台等实例 Agent */
declare interface EnhancedService {
  /** 开启云安全服务。若不指定该参数，则默认开启云安全服务。 */
  SecurityService?: RunSecurityServiceEnabled;
  /** 开启腾讯云可观测平台服务。若不指定该参数，则默认开启腾讯云可观测平台服务。 */
  MonitorService?: RunMonitorServiceEnabled;
  /** 开启云自动化助手服务（TencentCloud Automation Tools，TAT）。若不指定该参数，默认开启云自动化助手服务。 */
  AutomationService?: RunAutomationServiceEnabled;
}

/** 用户自定义环境变量。 */
declare interface EnvVar {
  /** ENV */
  Name: string;
  /** test */
  Value: string;
}

/** 弹性扩容节点配置信息。 */
declare interface ExpansionNodeConfig {
  /** 扩容实例所在的位置。 */
  Placement: Placement;
  /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
  InstanceChargeType?: string;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid;
  /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
  InstanceType?: string;
  /** 私有网络相关信息配置。 */
  VirtualPrivateCloud?: VirtualPrivateCloud;
  /** 实例所属项目ID。该参数可以通过调用 [DescribeProject](https://cloud.tencent.com/document/api/651/78725) 的返回值中的 projectId 字段来获取。不填为默认项目。 */
  ProjectId?: number;
}

/** 扩容节点配置信息概览。 */
declare interface ExpansionNodeConfigOverview {
  /** 节点机型。 */
  InstanceType?: string | null;
  /** 扩容实例所在的位置。 */
  Placement?: Placement | null;
  /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。 */
  InstanceChargeType?: string | null;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid | null;
  /** 私有网络相关信息配置。 */
  VirtualPrivateCloud?: VirtualPrivateCloud | null;
  /** 指定有效的[镜像](https://cloud.tencent.com/document/product/213/4940)ID，格式形如`img-xxx`。 */
  ImageId?: string | null;
  /** 公网带宽相关信息设置。 */
  InternetAccessible?: InternetAccessible | null;
  /** 节点系统盘配置信息。 */
  SystemDisk?: SystemDisk | null;
  /** 节点数据盘配置信息。 */
  DataDisks?: DataDisk[] | null;
}

/** 扩容方式配置，定义用什么创建节点。 */
declare interface ExpansionPolicy {
  /** 扩容方式。可选值：LAUNCH_TEMPLATE（启动模板）、MULTI_CARD（多卡型混扩）。 */
  ExpansionMode?: string;
  /** 启动模板 ID 列表，最多 10 个。ExpansionMode=LAUNCH_TEMPLATE 时使用。 */
  LaunchTemplateIds?: string[] | null;
  /** 参考实例 ID，根据已有实例配置生成启动模板。 */
  ReferenceInstanceId?: string | null;
  /** 启动模板扩容覆盖配置。ExpansionMode=MULTI_CARD 时使用。 */
  TemplateOverrides?: TemplateOverrides | null;
  /** 候选规格排序策略。 */
  ExpansionPriority?: ExpansionPriority | null;
}

/** 候选计算资源规格排序策略。LARGE_FIRST/SMALL_FIRST 表示按规格大小选择候选资源，GPU 场景按卡数判断大小。 */
declare interface ExpansionPriority {
  /** 候选规格排序方式。可选值：LARGE_FIRST（大规格优先）、SMALL_FIRST（小规格优先）。 */
  InstanceSpecPriority?: string | null;
}

/** >描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等> * 若存在多个`Filter`时，`Filter`间的关系为逻辑与（`AND`）关系。> * 若同一个`Filter`存在多个`Values`，同一`Filter`下`Values`间的关系为逻辑或（`OR`）关系。 */
declare interface Filter {
  /** 需要过滤的字段。 */
  Name: string;
  /** 字段的过滤值。 */
  Values: string[];
}

/** 描述GooseFS挂载信息 */
declare interface GooseFSOption {
  /** 文件系统本地挂载路径。 */
  LocalPath: string;
  /** 文件系统远程挂载路径; 远端路径为GooseFS控制台看到的命名空间的url;命名空间文档参考https://cloud.tencent.com/document/product/1424/117877 */
  RemotePath: string;
  /** 文件系统master的ip和端口，此参数和FileSystemId互斥。 */
  Masters?: string[];
  /** GooseFS的文件ID；此参数和Masters 互斥。 */
  FileSystemId?: string;
}

/** GooseFS存储选项概览信息。 */
declare interface GooseFSOptionOverview {
  /** 文件系统本地挂载路径。 */
  LocalPath?: string;
  /** 文件系统远程挂载路径。 */
  RemotePath?: string;
  /** 文件系统master的ip和端口。 */
  Masters?: string[];
}

/** 描述GooseFSx挂载信息 */
declare interface GooseFSxOption {
  /** 文件系统master的ip和端口列表。 */
  Masters?: string[];
  /** 文件系统的本地挂载路径。GooseFSx目前只支持挂载在/goosefsx/{文件系统ID}_proxy/目录下。 */
  LocalPath?: string;
  /** GooseFSx文件系统ID 文件系统ID通过调用接口[DescribeFileSystems](https://cloud.tencent.com/document/api/1424/95789)获取。 */
  FileSystemId?: string;
}

/** GooseFSx存储选项概览信息。 */
declare interface GooseFSxOptionOverview {
  /** 文件系统master的ip和端口列表。 */
  Masters?: string[];
  /** 文件系统的本地挂载路径。GooseFSx目前只支持挂载在/goosefsx/{文件系统ID}_proxy/目录下。 */
  LocalPath?: string;
}

/** 描述了实例的计费模式 */
declare interface InstanceChargePrepaid {
  /** 购买实例的时长，单位：月。取值范围：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 36, 48, 60。 */
  Period: number | null;
  /** 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW：通知过期且自动续费NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费DISABLE_NOTIFY_AND_MANUAL_RENEW：不通知过期不自动续费默认取值：NOTIFY_AND_MANUAL_RENEW。若该参数指定为NOTIFY_AND_AUTO_RENEW，在账户余额充足的情况下，实例到期后将按月自动续费。 */
  RenewFlag?: string | null;
}

/** 描述了实例的公网可访问性，声明了实例的公网使用计费模式，最大带宽等 */
declare interface InternetAccessible {
  /** 网络计费类型。取值范围：BANDWIDTH_PREPAID：预付费按带宽结算TRAFFIC_POSTPAID_BY_HOUR：流量按小时后付费BANDWIDTH_POSTPAID_BY_HOUR：带宽按小时后付费BANDWIDTH_PACKAGE：带宽包用户默认取值：非带宽包用户默认与子机付费类型保持一致。 */
  InternetChargeType?: string | null;
  /** 公网出带宽上限，单位：Mbps。默认值：0Mbps。不同机型带宽上限范围不一致，具体限制详见购买网络带宽。 */
  InternetMaxBandwidthOut?: number | null;
}

/** 描述了单项的价格信息。 */
declare interface ItemPrice {
  /** 预支合计费用的原价，预付费模式使用，单位：元。 */
  OriginalPrice?: number | null;
  /** 预支合计费用的折扣价，预付费模式使用，单位：元。 */
  DiscountPrice?: number | null;
  /** 折扣，如20.0代表2折。 */
  Discount?: number | null;
  /** 后续合计费用的原价，后付费模式使用，单位：元。如返回了其他时间区间项，如UnitPriceSecondStep，则本项代表时间区间在(0, 96)小时；若未返回其他时间区间项，则本项代表全时段，即(0, ∞)小时 */
  UnitPrice?: number | null;
  /** 后续合计费用的折扣价，后付费模式使用，单位：元如返回了其他时间区间项，如DiscountUnitPriceSecondStep，则本项代表时间区间在(0, 96)小时；若未返回其他时间区间项，则本项代表全时段，即(0, ∞)小时 */
  DiscountUnitPrice?: number | null;
  /** 后续计价单元，后付费模式使用，可取值范围：HOUR：表示计价单元是按每小时来计算。当前涉及该计价单元的场景有：实例按小时后付费（POSTPAID_BY_HOUR）、带宽按小时后付费（BANDWIDTH_POSTPAID_BY_HOUR）：GB：表示计价单元是按每GB来计算。当前涉及该计价单元的场景有：流量按小时后付费（TRAFFIC_POSTPAID_BY_HOUR）。 */
  ChargeUnit?: string | null;
  /** 后续合计费用的折扣价，后付费模式使用，单位：元如返回了其他时间区间项，如UnitPriceDiscountfloat，则本项代表时间区间在(0, 96)小时；若未返回其他时间区间项，则本项代表全时段，即(0, ∞)小时 */
  UnitPriceDiscount?: number;
}

/** 提交Job作业信息 */
declare interface Job {
  /** 任务配置信息。 */
  Tasks: Task[];
  /** 作业名称。 */
  JobName?: string;
  /** 作业描述。 */
  JobDescription?: string;
  /** 作业优先级，数值越大，优先级越高，数值范围1～100。 */
  Priority?: number;
  /** 描述任务的依赖关系，DAG有向无环图。 */
  TaskDependencies?: TaskDependence[];
}

/** 作业概览信息 */
declare interface JobView {
  /** 作业ID */
  JobId?: string;
  /** 作业名称 */
  JobName?: string;
  /** 作业描述 */
  JobDescription?: string;
  /** 作业创建者 */
  Creator?: string;
  /** 作业优先级 */
  Priority?: number;
  /** 作业状态，包括CREATED, QUEING, STARTNG, RUNING, TERMINATING, TERMINATED, SUCCESS,FAILED */
  JobState?: string;
  /** 作业所属集群ID */
  ClusterId?: string;
  /** 作业所属队列名称 */
  QueueName?: string;
  /** 完成作业任务所需资源 */
  OccupyResources?: string;
  /** 作业任务创建时间 */
  CreateTime?: string;
  /** 作业任务结束时间 */
  EndTime?: string;
}

/** 登录节点信息。 */
declare interface LoginNode {
  /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
  InstanceChargeType?: string;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid;
  /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
  InstanceType?: string;
  /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
  SystemDisk?: SystemDisk;
  /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
  DataDisks?: DataDisk[];
  /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
  InternetAccessible?: InternetAccessible;
  /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
  InstanceName?: string;
  /** 实例所属项目ID。该参数可以通过调用 [DescribeProject](https://cloud.tencent.com/document/api/651/78725) 的返回值中的 projectId 字段来获取。不填为默认项目。 */
  ProjectId?: number;
}

/** 登录节点概览。 */
declare interface LoginNodeOverview {
  /** 登录节点ID。 */
  NodeId: string;
}

/** 描述了实例登录相关配置与信息。 */
declare interface LoginSettings {
  /** 实例登录密码。不同操作系统类型密码复杂度限制不一样，具体如下：Linux实例密码必须8到30位，至少包括两项[a-z]，[A-Z]、[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? / ]中的特殊符号。Windows实例密码必须12到30位，至少包括三项[a-z]，[A-Z]，[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? /]中的特殊符号。若不指定该参数，则由系统随机生成密码，并通过站内信方式通知到用户。 */
  Password?: string;
  /** 实例登录密钥 */
  KeyIds?: string[];
}

/** 管控节点信息 */
declare interface ManagerNode {
  /** 节点计费类型。枚举值： PREPAID： 预付费，即包年包月 POSTPAID_BY_HOUR： 按小时后付费 */
  InstanceChargeType?: string;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid;
  /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口DescribeInstanceTypeConfigs来获得最新的规格表或参见实例规格描述。 */
  InstanceType?: string;
  /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
  SystemDisk?: SystemDisk;
  /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
  DataDisks?: DataDisk[];
  /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
  InternetAccessible?: InternetAccessible;
  /** 节点显示名称。 不指定节点显示名称则默认显示‘未命名’。 购买多个节点，如果指定模式串{R:x}，表示生成数字[[x, x+n-1]，其中n表示购买节点的数量，例如server_{R:3}，购买1个时，节点显示名称为server_3；购买2个时，节点显示名称分别为server_3，server_4。支持指定多个模式串{R:x}。 购买多个节点，如果不指定模式串，则在节点显示名称添加后缀1、2...n，其中n表示购买节点的数量，例如server_，购买2个时，节点显示名称分别为server_1，server_2。 最多支持60个字符（包含模式串）。 */
  InstanceName?: string;
  /** 实例所属项目ID。该参数可以通过调用 DescribeProject 的返回值中的 projectId 字段来获取。不填为默认项目。 */
  ProjectId?: number;
  /** 增强服务。通过该参数可以指定是否开启云安全、腾讯云可观测平台等服务。若不指定该参数，则默认开启腾讯云可观测平台、云安全服务、自动化助手服务。 */
  EnhancedService?: EnhancedService;
}

/** 管控节点概览。 */
declare interface ManagerNodeOverview {
  /** 管控节点ID。 */
  NodeId?: string;
}

/** 节点活动信息。 */
declare interface NodeActivity {
  /** 节点活动所在的实例ID。 */
  NodeInstanceId?: string | null;
  /** 节点活动状态。取值范围：RUNNING：运行中SUCCESSFUL：活动成功FAILED：活动失败 */
  NodeActivityStatus?: string;
  /** 节点活动状态码。 */
  NodeActivityStatusCode?: string | null;
  /** 节点活动状态原因。 */
  NodeActivityStatusReason?: string | null;
}

/** 节点概览信息。 */
declare interface NodeOverview {
  /** 集群ID */
  ClusterId?: string;
  /** 节点实例ID。 */
  InstanceId?: string | null;
  /** 节点内网IP。 */
  PrivateIp?: string | null;
  /** 节点所在可用区信息。 */
  Zone?: string | null;
  /** 节点状态。SUBMITTED：已完成提交。CREATING：创建中。CREATED：完成创建。INITING：初始化中。INIT_FAILED：初始化失败。RUNNING：运行中。DELETING：销毁中。 */
  NodeState?: string | null;
  /** 节点巡检健康态(集群一致性巡检落库核销, 独立于 NodeState 生命周期态)。HEALTHY：健康。ABNORMAL：异常。UNKNOWN：未知(从未被巡检覆盖/新加入节点)。 */
  HealthStatus?: string | null;
  /** 镜像ID。 */
  ImageId?: string | null;
  /** 节点所属队列名称。 */
  QueueName?: string | null;
  /** 节点角色。Manager：管控节点。Compute：计算节点。Login：登录节点。ManagerBackup：备用管控节点。 */
  NodeRole?: string | null;
  /** 节点类型。STATIC：静态节点。DYNAMIC：弹性节点。 */
  NodeType?: string | null;
  /** thpc集群节点id */
  NodeId?: string | null;
  /** 节点的工作状态 */
  NodeAllocateState?: string;
  /** 节点的名称 */
  NodeName?: string;
  /** 节点的创建时间 */
  CreateTime?: string;
}

/** 描述节点执行脚本信息。 */
declare interface NodeScript {
  /** 节点执行脚本获取地址。目前仅支持cos地址。地址最大长度：255。 */
  ScriptPath: string;
  /** 脚本执行超时时间（包含拉取脚本的时间）。单位秒，默认值：30。取值范围：10～1200。 */
  Timeout?: number;
}

/** 输出重定向配置 */
declare interface OutputRedirect {
  /** 输出driver类型枚举值：local： 宿主机本地目录cos： 远端cos存储默认值：local */
  Driver?: string;
  /** 重定向配置参数日志重定向路径，用于指定任务日志的输出目标。取值格式与 Driver 类型关联：当 Driver 为 local 时，格式为本地文件路径，如 stdout=/tmp/train_out.log；当 Driver 为 cos 时，格式为 COS 存储桶路径，如 stdout=cos://test-123456.cos.ap-shanghai.myqcloud.com/test/. */
  Options?: string[];
}

/** 描述了实例的抽象位置 */
declare interface Placement {
  /** 实例所属的可用区名称。该参数可以通过调用 [DescribeZones](https://cloud.tencent.com/document/product/213/15707) 的返回值中的Zone字段来获取。 */
  Zone: string | null;
}

/** 价格 */
declare interface Price {
  /** 工作空间价格 */
  SpacePrice?: ItemPrice;
  /** 网络价格 */
  BandwidthPrice?: ItemPrice;
}

/** 扩容队列配置。 */
declare interface QueueConfig {
  /** 队列名称。 */
  QueueName: string;
  /** 队列中弹性节点数量最小值。默认值：0。取值范围：0～200。 */
  MinSize?: number;
  /** 队列中弹性节点数量最大值。默认值：10。取值范围：0～200。 */
  MaxSize?: number;
  /** 是否开启自动扩容。 */
  EnableAutoExpansion?: boolean;
  /** 是否开启自动缩容。 */
  EnableAutoShrink?: boolean;
  /** 指定有效的镜像ID，格式形如img-xxx。目前仅支持公有镜和特定自定义镜像。 */
  ImageId?: string;
  /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
  SystemDisk?: SystemDisk;
  /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
  DataDisks?: DataDisk[];
  /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
  InternetAccessible?: InternetAccessible;
  /** 扩容节点配置信息。 */
  ExpansionNodeConfigs?: ExpansionNodeConfig[];
  /** 队列中期望的空闲节点数量（包含弹性节点和静态节点）。默认值：0。队列中，处于空闲状态的节点小于此值，集群会扩容弹性节点；处于空闲状态的节点大于此值，集群会缩容弹性节点。 */
  DesiredIdleNodeCapacity?: number;
  /** 队列中期望的总节点数。 */
  DesiredNodeCount?: number;
  /** 扩容比例。默认值：100。取值范围：1～100。如果扩容比例为50，那么每轮只会扩容当前作业负载所需的50%数量的节点。 */
  ScaleOutRatio?: number;
  /** 比例扩容阈值。默认值：0。取值范围：0～200。当作业负载需要扩容节点数量大于此值，当前扩容轮次按照ScaleOutRatio配置的比例进行扩容。当作业负载需要扩容节点数量小于此值，当前扩容轮次扩容当前作业负载所需数量的节点。此参数配合ScaleOutRatio参数进行使用，用于比例扩容场景下，在作业负载所需节点数量较小时，加快收敛速度。 */
  ScaleOutNodeThreshold?: number;
  /** 每轮扩容最大节点个数。默认值：100。取值范围：1～100。 */
  MaxNodesPerCycle?: number;
  /** 扩容过程中，作业的内存在匹配实例机型时增大比例（不会影响作业提交的内存大小，只影响匹配计算过程）。针对场景：由于实例机型的总内存会大于实例内部的可用内存，16GB内存规格的实例，实例操作系统内的可用内存只有约14.9GB内存。假设此时提交一个需要15GB内存的作业，当ScaleUpMemRatio=0时，会匹配到16GB内存规格的实例,但是由于操作系统内的可用内存为14.9GB小于作业所需的15GB，扩容出来的实例作业无法运行起来。当ScaleUpMemRatio=10时，匹配实例规格会按照15*(1+10%)=16.5GB来进行实例规格匹配，则不会匹配到16GB的实例，而是更大内存规格的实例来保证作业能够被运行起来。 */
  ScaleUpMemRatio?: number;
  /** 增强服务。通过该参数可以指定是否开启云安全、腾讯云可观测平台等服务。若不指定该参数，则默认开启腾讯云可观测平台、云安全服务、自动化助手服务。 */
  EnhancedService?: EnhancedService;
  /** 扩容实例模板，可以在cvm侧进行设置 */
  LaunchTemplateIds?: string[];
}

/** 扩容队列配置概览。 */
declare interface QueueConfigOverview {
  /** 队列名称。 */
  QueueName?: string;
  /** 队列中弹性节点数量最小值。取值范围0～200。 */
  MinSize?: number;
  /** 队列中弹性节点数量最大值。取值范围0～200。 */
  MaxSize?: number;
  /** 是否开启自动扩容。 */
  EnableAutoExpansion?: boolean;
  /** 是否开启自动缩容。 */
  EnableAutoShrink?: boolean;
  /** 扩容节点配置信息。 */
  ExpansionNodeConfigs?: ExpansionNodeConfigOverview[];
  /** 队列中期望的空闲节点数量（包含弹性节点和静态节点）。默认值：0。队列中，处于空闲状态的节点小于此值，集群会扩容弹性节点；处于空闲状态的节点大于此值，集群会缩容弹性节点。 */
  DesiredIdleNodeCapacity?: number;
  /** 队列中期望的总节点数。 */
  DesiredNodeCount?: number;
  /** 扩容比例。默认值：100。取值范围：1～100。如果扩容比例为50，那么每轮只会扩容当前作业负载所需的50%数量的节点。 */
  ScaleOutRatio?: number;
  /** 比例扩容阈值。默认值：0。取值范围：0～200。当作业负载需要扩容节点数量大于此值，当前扩容轮次按照ScaleOutRatio配置的的比例进行扩容。当作业负载需要扩容节点数量小于此值，当前扩容轮次扩容当前作业负载所需数量的节点。此参数配合ScaleOutRatio参数进行使用，用于比例扩容场景下，在作业负载所需节点数量较小时，加快收敛速度。 */
  ScaleOutNodeThreshold?: number;
  /** 每轮扩容最大节点个数。 */
  MaxNodesPerCycle?: number;
  /** 扩容过程中，作业的内存在匹配实例机型时增大比例（不会影响作业提交的内存大小，只影响匹配计算过程）。针对场景：由于实例机型的总内存会大于实例内部的可用内存，16GB内存规格的实例，实例操作系统内的可用内存只有约14.9GB内存。假设此时提交一个需要15GB内存的作业，- 当ScaleUpMemRatio=0时，会匹配到16GB内存规格的实例,但是由于操作系统内的可用内存为14.9GB小于作业所需的15GB，扩容出来的实例作业无法运行起来。- 当ScaleUpMemRatio=10时，匹配实例规格会按照15*(1+10%)=16.5GB来进行实例规格匹配，则不会匹配到16GB的实例，而是更大内存规格的实例来保证作业能够被运行起来。 */
  ScaleUpMemRatio?: number;
}

/** 队列信息概览。 */
declare interface QueueOverview {
  /** 队列名称。 */
  QueueName?: string;
}

/** 描述了 “云自动化助手” 服务相关的信息。 */
declare interface RunAutomationServiceEnabled {
  /** 是否开启云自动化助手。取值范围：TRUE：表示开启云自动化助手服务FALSE：表示不开启云自动化助手服务默认取值：TRUE。 */
  Enabled?: boolean;
}

/** 描述了 “腾讯云可观测平台” 服务相关的信息。 */
declare interface RunMonitorServiceEnabled {
  /** 是否开启[腾讯云可观测平台](/document/product/248)服务。取值范围：TRUE：表示开启腾讯云可观测平台服务FALSE：表示不开启腾讯云可观测平台服务默认取值：TRUE。 */
  Enabled?: boolean;
}

/** 描述了 “云安全” 服务相关的信息。 */
declare interface RunSecurityServiceEnabled {
  /** 是否开启[云安全](/document/product/296)服务。取值范围：TRUE：表示开启云安全服务FALSE：表示不开启云安全服务默认取值：TRUE。 */
  Enabled?: boolean;
}

/** 伸缩策略配置，定义队列的容量语义。 */
declare interface ScalingPolicy {
  /** 期望节点数。 */
  DesiredCapacity?: number | null;
  /** 伸缩单位。可选值：NODE（按节点）、GPU_CARD（按 GPU 卡）。 */
  ScalingUnit?: string | null;
}

/** 描述了工作空间的计费模式 */
declare interface SpaceChargePrepaid {
  /** 购买实例的时长，单位：月。取值范围：1, 2, 3, 12, 24, 36。默认取值为1。 */
  Period?: number | null;
  /** 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW：通知过期且自动续费NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费DISABLE_NOTIFY_AND_MANUAL_RENEW：不通知过期不自动续费默认取值：NOTIFY_AND_MANUAL_RENEW。若该参数指定为NOTIFY_AND_AUTO_RENEW，在账户余额充足的情况下，实例到期后将按月自动续费。 */
  RenewFlag?: string | null;
}

/** 工作空间数据盘配置 */
declare interface SpaceDataDisk {
  /** 数据盘类型。数据盘类型限制详见[存储概述](https://cloud.tencent.com/document/product/213/4952)。取值范围： LOCAL_BASIC：本地硬盘 LOCAL_SSD：本地SSD硬盘 LOCAL_NVME：本地NVME硬盘，与InstanceType强相关，不支持指定 LOCAL_PRO：本地HDD硬盘，与InstanceType强相关，不支持指定 CLOUD_BASIC：普通云硬盘 CLOUD_PREMIUM：高性能云硬盘 CLOUD_SSD：SSD云硬盘 CLOUD_HSSD：增强型SSD云硬盘 CLOUD_TSSD：极速型SSD云硬盘 CLOUD_BSSD：通用型SSD云硬盘默认取值：LOCAL_BASIC。该参数对`ResizeInstanceDisk`接口无效。 */
  DiskType?: string;
  /** 数据盘 */
  DiskId?: string | null;
  /** 数据盘大小，单位：GB。最小调整步长为10G，不同数据盘类型取值范围不同，具体限制详见：[存储概述](https://cloud.tencent.com/document/product/213/4952)。默认值为0，表示不购买数据盘。更多限制详见产品文档。 */
  DiskSize?: number;
  /** 数据盘是否随子机销毁。取值范围：TRUE：子机销毁时，销毁数据盘，只支持按小时后付费云盘 FALSE：子机销毁时，保留数据盘 默认取值：TRUE 该参数目前仅用于 `RunInstances` 接口。 */
  DeleteWithInstance?: boolean | null;
  /** 数据盘快照ID。选择的数据盘快照大小需小于数据盘大小。 */
  SnapshotId?: string | null;
  /** 数据盘是加密。取值范围：true：加密 false：不加密 默认取值：false 该参数目前仅用于 `RunInstances` 接口。 */
  Encrypt?: boolean | null;
  /** 自定义CMK对应的ID，取值为UUID或者类似kms-abcd1234。用于加密云盘。该参数目前仅用于 `CreateWorkspaces` 接口。 */
  KmsKeyId?: string | null;
  /** 云硬盘性能，单位：MB/s */
  ThroughputPerformance?: number | null;
  /** 突发性能注：内测中。 */
  BurstPerformance?: boolean | null;
}

/** 描述工作空间的信息 */
declare interface SpaceInfo {
  /** 工作空间ID */
  SpaceId?: string;
  /** 工作空间类别 */
  SpaceClass?: string;
  /** 工作空间类型 */
  SpaceFamily?: string;
  /** 工作空间规格 */
  SpaceType?: string;
  /** 工作空间名称 */
  SpaceName?: string;
  /** 工作空间状态。取值范围：PENDING：表示创建中LAUNCH_FAILED：表示创建失败ONLINE：表示运行中ARREARS：表示隔离中TERMINATING：表示销毁中。 */
  SpaceState?: string;
  /** 工作空间计费模式 */
  SpaceChargeType?: string;
  /** 工作空间对应资源ID */
  ResourceId?: string;
  /** 自动续费标识 */
  RenewFlag?: string;
  /** 工作空间关联的工作列表 */
  Tags?: Tag[];
  /** 创建时间 */
  CreatedTime?: string;
  /** 到期时间 */
  ExpiredTime?: string;
  /** 工作空间所在位置 */
  Placement?: Placement;
  /** 工作空间的最新操作 */
  LatestOperation?: string | null;
  /** 工作空间的最新操作状态 */
  LatestOperationState?: string | null;
  /** 实例的内网IP */
  PrivateIpAddresses?: string[];
  /** 竞价工作空间实例回收的时间参数格式：2026-12-02 17:46:11 */
  SpotTerminationTime?: string;
}

/** 描述了工作空间的公网可访问性，声明了工作空间的公网使用计费模式，最大带宽等 */
declare interface SpaceInternetAccessible {
  /** 网络计费类型 */
  InternetChargeType?: string | null;
  /** 公网出带宽上限，默认为0 */
  InternetMaxBandwidthOut?: number | null;
  /** 是否分配公网IP */
  PublicIpAssigned?: boolean | null;
  /** 带宽包ID */
  BandwidthPackageId?: string | null;
}

/** 描述了实例的抽象位置，包括其所在的可用区，所属的项目 */
declare interface SpacePlacement {
  /** 可用区 */
  Zone: string;
  /** 项目，默认是0 */
  ProjectId?: number;
}

/** 工作空间系统盘配置 */
declare interface SpaceSystemDisk {
  /** 系统盘类型。系统盘类型限制详见[存储概述](https://cloud.tencent.com/document/product/213/4952)。取值范围：LOCAL_BASIC：本地硬盘LOCAL_SSD：本地SSD硬盘CLOUD_BASIC：普通云硬盘CLOUD_SSD：SSD云硬盘CLOUD_PREMIUM：高性能云硬盘CLOUD_BSSD：通用性SSD云硬盘CLOUD_HSSD：增强型SSD云硬盘CLOUD_TSSD：极速型SSD云硬盘默认取值：当前有库存的硬盘类型。 */
  DiskType?: string | null;
  /** 系统盘大小，单位：GB。默认值为 50 */
  DiskSize?: number | null;
}

/** 描述了工作空间VPC相关信息，包括子网，IP信息等 */
declare interface SpaceVirtualPrivateCloud {
  /** 私有网络ID */
  VpcId: string;
  /** 私有网络子网ID */
  SubnetId: string;
  /** 是否用作公网网关 */
  AsVpcGateway?: boolean;
  /** 私有网络子网 IP 数组 */
  PrivateIpAddresses?: string[];
  /** 为弹性网卡指定随机生成 */
  Ipv6AddressCount?: number;
}

/** 存储目录挂载配置。 */
declare interface StorageMount {
  /** 挂载源 */
  Source: string;
  /** 目标挂载位置 */
  Target: string;
  /** 挂载的存储类型，目前仅支持：local */
  StorageType?: string;
}

/** 描述集群文件系统选项 */
declare interface StorageOption {
  /** 集群挂载CFS文件系统选项。 */
  CFSOptions?: CFSOption[];
  /** 集群挂载GooseFS文件系统选项。 */
  GooseFSOptions?: GooseFSOption[];
  /** 集群挂载GooseFSx文件系统选项。 */
  GooseFSxOptions?: GooseFSxOption[];
  /** 集群挂载COS文件系统选项。 */
  CosOptions?: CosOption[];
}

/** 集群存储选项概览信息。 */
declare interface StorageOptionOverview {
  /** CFS存储选项概览信息列表。 */
  CFSOptions?: CFSOptionOverview[];
  /** GooseFS存储选项概览信息列表。 */
  GooseFSOptions?: GooseFSOptionOverview[];
  /** GooseFSx存储选项概览信息列表。 */
  GooseFSxOptions?: GooseFSxOptionOverview[];
  /** COS存储选项概览信息列表。 */
  CosOptions?: CosOptionOverview[];
}

/** 描述了操作系统所在块设备即系统盘的信息 */
declare interface SystemDisk {
  /** 系统盘类型。系统盘类型限制详见存储概述。取值范围：CLOUD_BASIC：普通云硬盘CLOUD_SSD：SSD云硬盘CLOUD_PREMIUM：高性能云硬盘默认取值：当前有库存的硬盘类型。 */
  DiskType?: string | null;
  /** 系统盘大小，单位：GB。默认值为 50 */
  DiskSize?: number | null;
}

/** 标签键值对。 */
declare interface Tag {
  /** 标签键 */
  Key: string;
  /** 标签值 */
  Value: string;
}

/** 创建资源工作空间时同时绑定的标签对说明 */
declare interface TagSpecification {
  /** 标签绑定的资源类型 */
  ResourceType: string;
  /** 标签对列表 */
  Tags: Tag[];
}

/** 作业任务配置信息。 */
declare interface Task {
  /** 作业任务的应用环境配置信息。 */
  Application: Application;
  /** 作业任务名称。 */
  TaskName?: string;
  /** 作业任务所需的节点数/副本数。 */
  TaskInstanceNum?: number;
  /** 任务超时时间(单位：秒)。 */
  Timeout?: number;
}

/** 任务的依赖关系。 */
declare interface TaskDependence {
  /** 依赖关系的起点任务名称。 */
  StartTask: string;
  /** 依赖关系的终点任务名称。 */
  EndTask: string;
}

/** 启动模板扩容覆盖配置。ExpansionMode=MULTI_CARD 时通过此对象指定机型族、卡数折算等覆盖参数。 */
declare interface TemplateOverrides {
  /** 候选机型族列表，最多 10 个。MULTI_CARD 模式的明确标志字段。 */
  InstanceFamilies?: string[] | null;
  /** 每节点 GPU 卡数。 */
  GpuCountPerNode?: number | null;
  /** 是否启用混合 GPU 卡数折算，默认 false。未传时保持已持久化的混卡开关。 */
  EnableMixedGpuCount?: boolean | null;
  /** 是否启用多可用区扩容。未传时保持已持久化的分区策略，局部更新不得覆盖。 */
  EnableMultiZone?: boolean | null;
  /** 是否开启按作业负载自动伸缩。开启后扩容数量由队列中排队作业的实际资源需求（节点数 / GPU 卡数）决定；关闭（默认）时按 DesiredCapacity 配额收敛。仅支持 Slurm 集群与同构队列，由服务端校验。 */
  EnableJobLoadAutoscaling?: boolean | null;
}

/** 描述了VPC相关信息 */
declare interface VirtualPrivateCloud {
  /** 私有网络ID，形如`vpc-xxx`。有效的VpcId可通过登录[控制台](https://console.cloud.tencent.com/vpc/vpc?rid=1)查询；也可以调用接口 [DescribeVpcEx](/document/api/215/1372) ，从接口返回中的`unVpcId`字段获取。若在创建子机时VpcId与SubnetId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
  VpcId: string | null;
  /** 私有网络子网ID，形如`subnet-xxx`。有效的私有网络子网ID可通过登录[控制台](https://console.cloud.tencent.com/vpc/subnet?rid=1)查询；也可以调用接口 [DescribeSubnets](/document/api/215/15784) ，从接口返回中的`unSubnetId`字段获取。若在创建子机时SubnetId与VpcId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
  SubnetId: string | null;
}

declare interface AddClusterStorageOptionRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 集群存储选项；集群已存在的节点和新增节点都会挂载此存储。 */
  StorageOption: StorageOption;
}

declare interface AddClusterStorageOptionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddNodesRequest {
  /** 集群中实例所在的位置。 */
  Placement: Placement;
  /** 集群ID。 */
  ClusterId: string;
  /** 私有网络相关信息配置。 */
  VirtualPrivateCloud: VirtualPrivateCloud;
  /** 添加节点数量。 */
  Count: number;
  /** 指定有效的镜像ID，格式形如img-xxx。目前支持部分公有镜像和自定义镜像。公共镜像请参考镜像限制 */
  ImageId?: string;
  /** 节点计费类型。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
  InstanceChargeType?: string;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
  InstanceChargePrepaid?: InstanceChargePrepaid;
  /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口DescribeInstanceTypeConfigs来获得最新的规格表或参见实例规格描述。 */
  InstanceType?: string;
  /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
  SystemDisk?: SystemDisk;
  /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
  DataDisks?: DataDisk[];
  /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
  InternetAccessible?: InternetAccessible;
  /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
  InstanceName?: string;
  /** 集群登录设置。 */
  LoginSettings?: LoginSettings;
  /** 集群中实例所属安全组。该参数可以通过调用 DescribeSecurityGroups 的返回值中的sgId字段来获取。若不指定该参数，则绑定默认安全组。 */
  SecurityGroupIds?: string[];
  /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
  ClientToken?: string;
  /** 队列名称。不指定则为默认队列。SLURM默认队列为：compute。 */
  QueueName?: string;
  /** 添加节点角色。默认值：ComputeCompute：计算节点。Login：登录节点。 */
  NodeRole?: string;
  /** 是否只预检此次请求。true：发送检查请求，不会创建实例。检查项包括是否填写了必需参数，请求格式，业务限制和云服务器库存。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId.false（默认）：发送正常请求，通过检查后直接创建实例 */
  DryRun?: boolean;
  /** 添加节点类型。默认取值：STATIC。STATIC：静态节点，不会参与弹性伸缩流程。DYNAMIC：弹性节点，会被弹性缩容的节点。管控节点和登录节点不支持此参数。 */
  NodeType?: string;
  /** 实例所属项目ID。该参数可以通过调用 DescribeProject 的返回值中的 projectId 字段来获取。不填为默认项目。 */
  ProjectId?: number;
  /** 要新增节点的资源类型。CVM：CVM实例类型资源WORKSPACE：工作空间类型实例资源默认值：CVM。 */
  ResourceType?: string;
}

declare interface AddNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AddQueueRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 队列名称。最多支持32个字符。 */
  QueueName: string;
}

declare interface AddQueueResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AttachNodesRequest {
  /** 集群id */
  ClusterId: string;
  /** 节点的实例id列表 */
  ResourceSet: string[];
  /** 队列名称。不指定则为默认队列：SLURM默认队列为：compute。 */
  QueueName?: string;
  /** 指定有效的镜像ID，格式形如img-xxx。目前仅支持公有镜像和特定自定义镜像。如不指定，则该字段是默认镜像。 */
  ImageId?: string;
  /** 要新增节点的资源类型。CVM：CVM实例类型资源WORKSPACE：工作空间类型实例资源默认值：CVM。 */
  ResourceType?: string;
  /** 提供给实例使用的用户数据，需要以 base64 方式编码，支持的最大数据大小为 16KB。关于获取此参数的详细介绍，请参阅Windows和Linux启动时运行命令。 */
  UserData?: string;
  /** 控制实例加入集群是否跳过重装系统默认值：False */
  SkipResetInstance?: boolean;
}

declare interface AttachNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindClusterVpcRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 私有网络ID，形如vpc-xxx。可通过调用DescribeVpcs获取。 */
  VpcId: string;
  /** 私有网络子网ID，形如subnet-xxx。可通过调用DescribeSubnets获取。 */
  SubnetId: string;
}

declare interface BindClusterVpcResponse {
  /** 集群ID。 */
  ClusterId?: string;
  /** 绑定的私有网络ID。 */
  VpcId?: string;
  /** 绑定的子网ID。 */
  SubnetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateClusterRequest {
  /** 集群中实例所在的位置。 */
  Placement?: Placement;
  /** 指定管理节点。 */
  ManagerNode?: ManagerNode;
  /** 指定管理节点的数量。默认取值：1。取值范围：1～2。 */
  ManagerNodeCount?: number;
  /** 指定计算节点。 */
  ComputeNode?: ComputeNode;
  /** 指定计算节点的数量。默认取值：0。 */
  ComputeNodeCount?: number;
  /** 调度器类型。默认取值：SLURM。SLURM：SLURM调度器。 */
  SchedulerType?: string;
  /** 创建调度器的版本号，可填写版本号为“latest” 和 各调度器支持的版本号；如果是"latest", 则代表创建的是平台当前支持的该类型调度器最新版本。如果不填写，默认创建的是“latest”版本调度器各调度器支持的集群版本：SLURM：21.08.8、23.11.7 */
  SchedulerVersion?: string;
  /** 指定有效的镜像ID，格式形如img-xxx。目前支持部分公有镜像和自定义镜像。公共镜像请参考镜像限制 */
  ImageId?: string;
  /** 私有网络相关信息配置。 */
  VirtualPrivateCloud?: VirtualPrivateCloud;
  /** 集群登录设置。 */
  LoginSettings?: LoginSettings;
  /** 集群中实例所属安全组。该参数可以通过调用 DescribeSecurityGroups 的返回值中的sgId字段来获取。若不指定该参数，则绑定默认安全组。 */
  SecurityGroupIds?: string[];
  /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
  ClientToken?: string;
  /** 是否只预检此次请求。true：发送检查请求，不会创建实例。检查项包括是否填写了必需参数，请求格式，业务限制和云服务器库存。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId.false（默认）：发送正常请求，通过检查后直接创建实例 */
  DryRun?: boolean;
  /** 域名字服务类型。默认取值：NIS。NIS：NIS域名字服务。 */
  AccountType?: string;
  /** 集群显示名称。 */
  ClusterName?: string;
  /** 集群存储选项 */
  StorageOption?: StorageOption;
  /** 指定登录节点。 */
  LoginNode?: LoginNode;
  /** 指定登录节点的数量。默认取值：0。取值范围：0～10。 */
  LoginNodeCount?: number;
  /** 创建集群时同时绑定的标签对说明。 */
  Tags?: Tag[];
  /** 弹性伸缩类型。默认值：THPC_AS */
  AutoScalingType?: string;
  /** 节点初始化脚本信息列表。 */
  InitNodeScripts?: NodeScript[];
  /** 高性能计算集群ID。若创建的实例为高性能计算实例，需指定实例放置的集群，否则不可指定。 */
  HpcClusterId?: string;
}

declare interface CreateClusterResponse {
  /** 集群ID。 */
  ClusterId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateScheduledActionRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** 队列名称。 */
  QueueName: string;
  /** 定时伸缩任务名称。 */
  ScheduledActionName: string;
  /** 定时伸缩任务生效起始时间，格式：YYYY-MM-DD HH:MM:SS。 */
  StartTime: string;
  /** 定时触发后队列期望节点数。 */
  DesiredCapacity: number;
  /** 定时伸缩任务生效结束时间，格式：YYYY-MM-DD HH:MM:SS。不传则永久有效。 */
  EndTime?: string;
  /** 重复策略，遵循 cron 表达式格式。不传则只执行一次。 */
  Recurrence?: string;
}

declare interface CreateScheduledActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkspacesRequest {
  /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
  ClientToken?: string;
  /** 实例所在的位置。通过该参数可以指定实例所属可用区，所属项目，所属宿主机（在专用宿主机上创建子机时指定）等属性。 注：如果您不指定LaunchTemplate参数，则Placement为必选参数。若同时传递Placement和LaunchTemplate，则默认覆盖LaunchTemplate中对应的Placement的值。 */
  Placement?: SpacePlacement;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月实例的购买时长、是否设置自动续费等属性。若指定实例的付费模式为预付费则该参数必传。 */
  SpaceChargePrepaid?: SpaceChargePrepaid;
  /** 工作空间计费类型，包括：PREPAID，UNDERWRITE。工作空间计费类型，包括：PREPAID，UNDERWRITE。 */
  SpaceChargeType?: string;
  /** 工作空间规格 */
  SpaceType?: string;
  /** 镜像ID */
  ImageId?: string;
  /** 工作空间系统盘信息 */
  SystemDisk?: SpaceSystemDisk;
  /** 工作空间数据盘信息 */
  DataDisks?: SpaceDataDisk[];
  /** 私有网络相关信息 */
  VirtualPrivateCloud?: SpaceVirtualPrivateCloud;
  /** 公网带宽相关信息设置 */
  InternetAccessible?: SpaceInternetAccessible;
  /** 购买工作空间实例的数量 */
  SpaceCount?: number;
  /** 工作空间显示名称 */
  SpaceName?: string;
  /** 工作空间登录设置 */
  LoginSettings?: LoginSettings;
  /** 工作空间所属安全组 */
  SecurityGroupIds?: string[];
  /** 增强服务 */
  EnhancedService?: EnhancedService;
  /** 是否只预检此次请求 */
  DryRun?: boolean;
  /** 提供给工作空间使用的用户数据 */
  UserData?: string;
  /** 置放群组id */
  DisasterRecoverGroupIds?: string[];
  /** 标签描述列表 */
  TagSpecification?: TagSpecification[];
  /** 高性能计算集群ID */
  HpcClusterId?: string;
  /** CAM角色名称 */
  CamRoleName?: string;
  /** 实例主机名。点号（.）和短横线（-）不能作为 HostName 的首尾字符，不能连续使用。Windows 实例：主机名名字符长度为[2, 15]，允许字母（不限制大小写）、数字和短横线（-）组成，不支持点号（.），不能全是数字。其他类型（Linux 等）实例：主机名字符长度为[2, 60]，允许支持多个点号，点之间为一段，每段允许字母（不限制大小写）、数字和短横线（-）组成。购买多台实例，如果指定模式串`{R:x}`，表示生成数字`[x, x+n-1]`，其中`n`表示购买实例的数量，例如`server{R:3}`，购买1台时，实例主机名为`server3`；购买2台时，实例主机名分别为`server3`，`server4`。支持指定多个模式串`{R:x}`。购买多台实例，如果不指定模式串，则在实例主机名添加后缀`1、2...n`，其中`n`表示购买实例的数量，例如`server`，购买2台时，实例主机名分别为`server1`，`server2`。 */
  HostName?: string;
}

declare interface CreateWorkspacesResponse {
  /** 工作空间ID */
  SpaceIdSet?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteClusterRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DeleteClusterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteClusterStorageOptionRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 本地挂载路径。 */
  LocalPath: string;
}

declare interface DeleteClusterStorageOptionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteJobRequest {
  /** 作业任务ID */
  JobId: string;
}

declare interface DeleteJobResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteNodesRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 节点ID。 */
  NodeIds: string[];
}

declare interface DeleteNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteQueueRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 队列名称。最多支持32个字符。 */
  QueueName: string;
}

declare interface DeleteQueueResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteScheduledActionRequest {
  /** 定时伸缩任务 ID 列表，最多 20 个。 */
  ScheduledActionIds: string[];
}

declare interface DeleteScheduledActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAutoScalingConfigurationRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 队列名称 */
  QueueName?: string;
}

declare interface DescribeAutoScalingConfigurationResponse {
  /** 集群ID。 */
  ClusterId?: string;
  /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。 */
  ExpansionBusyTime?: number;
  /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。 */
  ShrinkIdleTime?: number;
  /** 扩容队列配置概览列表。 */
  QueueConfigs?: QueueConfigOverview[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterActivitiesRequest {
  /** 集群ID。通过该参数指定需要查询活动历史记录的集群。 */
  ClusterId: string;
  /** 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。 */
  Limit?: number;
  /** queue-name 按照【队列名称】进行过滤。队列名称形如：compute。类型：String必选：否每次请求的Filters的上限为10，Filter.Values的上限为5。 */
  Filters?: Filter[];
}

declare interface DescribeClusterActivitiesResponse {
  /** 集群活动历史记录列表。 */
  ClusterActivitySet?: ClusterActivity[];
  /** 集群活动历史记录数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterDedicatedProxyRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DescribeClusterDedicatedProxyResponse {
  /** 代理是否已开通。true表示已开通，false表示从未开通。 */
  Enabled?: boolean;
  /** 终端节点ID。未开通代理时为空。 */
  EndPointId?: string | null;
  /** 终端节点VIP地址。未开通代理时为空。 */
  EndPointVip?: string | null;
  /** 终端节点是否就绪。true表示已就绪可用，false表示未就绪或未开通。 */
  EndPointReady?: boolean;
  /** 终端节点状态。取值范围：ACTIVE：已激活BINDCHANGE：变更中BINDINGCREATE：创建中BINDINGDELETE：删除中ABNORMAL：异常UNKNOWN：未知ASSUME_ROLE_FAILED：授权失败 */
  EndPointStatus?: string | null;
  /** 上次同步的终端节点状态（DB记录值）。 */
  LastKnownStatus?: string | null;
  /** 终端节点服务ID。 */
  EndPointServiceId?: string | null;
  /** 私有网络ID。 */
  VpcId?: string | null;
  /** 子网ID。 */
  SubnetId?: string | null;
  /** 代理创建时间。未开通时为空。 */
  CreateTime?: string | null;
  /** 上次状态同步时间。cron未同步过时为null。 */
  LastSyncTime?: string | null;
  /** 本次实时查询时间。未开通时为空。 */
  RealtimeQueryTime?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterMonitorStatusRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DescribeClusterMonitorStatusResponse {
  /** 集群监控状态 */
  MonitorStatus?: string;
  /** 集群关联的prometheus实例ID */
  PrometheusId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClusterStorageOptionRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DescribeClusterStorageOptionResponse {
  /** 集群存储选项信息概览。 */
  StorageOption?: StorageOptionOverview;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeClustersRequest {
  /** 集群ID列表。通过该参数可以指定需要查询信息的集群列表。如果您不指定该参数，则返回Limit数量以内的集群信息。 */
  ClusterIds?: string[];
  /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Limit?: number;
  /** cluster-type 按照【集群类型】进行过滤 类型：String 必选：否 每次请求的`Filters`的上限为10，`Filter.Values`的上限为5。 */
  Filters?: Filter[];
}

declare interface DescribeClustersResponse {
  /** 集群概览信息列表。 */
  ClusterSet?: ClusterOverview[];
  /** 集群数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInitNodeScriptsRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DescribeInitNodeScriptsResponse {
  /** 节点初始化脚本列表。 */
  InitNodeScriptSet?: NodeScript[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceFamiliesRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** GPU 厂商过滤条件。 */
  Vendor?: string;
}

declare interface DescribeInstanceFamiliesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobSubmitInfoRequest {
  /** 作业ID */
  JobId: string;
}

declare interface DescribeJobSubmitInfoResponse {
  /** 集群ID */
  ClusterId?: string;
  /** 队列名称 */
  QueueName?: string;
  /** 作业信息 */
  Job?: Job;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobsOverviewRequest {
  /** 集群ID */
  ClusterId: string;
}

declare interface DescribeJobsOverviewResponse {
  /** 作业任务数量 */
  JobTotal?: number;
  /** 排队中的作业任务数量 */
  QueuingJobTotal?: number;
  /** 运行中的作业数量 */
  RunningJobTotal?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJobsRequest {
  /** 作业任务ID列表 */
  JobIds?: string[];
  /** 过滤列表 */
  Filters?: Filter[];
  /** 偏移量，默认为0。 关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Limit?: number;
}

declare interface DescribeJobsResponse {
  /** 作业任务概览列表 */
  JobSet?: JobView[];
  /** 符合条件的作业任务数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNodesRequest {
  /** 集群ID。 */
  ClusterId?: string;
  /** queue-name 按照【队列名称】进行过滤。队列名称形如：compute。 类型：String 必选：否 node-role 按照【节点角色】进行过滤。节点角色形如：Manager。（Manager：管控节点。Compute：计算节点。Login：登录节点。ManagerBackup：备用管控节点。） 类型：String 必选：否 node-type 按照【节点类型】进行过滤。节点类型形如：STATIC。(STATIC：静态节点。DYNAMIC：弹性节点。) 类型：String 必选：否 instance-id 按照【CVM实例资源ID】进行过滤。资源ID名称形如：ins-xxx。 类型：String 必选：否 每次请求的`Filters`的上限为10，`Filter.Values`的上限为100。 */
  Filters?: Filter[];
  /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Limit?: number;
}

declare interface DescribeNodesResponse {
  /** 节点概览信息列表。 */
  NodeSet?: NodeOverview[];
  /** 符合条件的节点数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQueueAutoScalingOverviewRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** 队列名称列表。不传则返回所有队列的弹性伸缩概览信息。 */
  QueueNames?: string[];
}

declare interface DescribeQueueAutoScalingOverviewResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQueueAutoScalingRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** 队列名称。不传则返回所有队列的弹性伸缩配置。 */
  QueueName?: string;
}

declare interface DescribeQueueAutoScalingResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQueuesRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
  Limit?: number;
}

declare interface DescribeQueuesResponse {
  /** 队列概览信息列表。 */
  QueueSet?: QueueOverview[];
  /** 符合条件的队列数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeScheduledActionsRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** 队列名称。 */
  QueueName?: string;
  /** 定时伸缩任务 ID 列表。 */
  ScheduledActionIds?: string[];
  /** 任务状态过滤条件。 */
  Status?: string;
}

declare interface DescribeScheduledActionsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkspacesRequest {
  /** 集群ID列表。通过该参数可以指定需要查询信息的集群列表。如果您不指定该参数，则返回Limit数量以内的集群信息。 */
  SpaceIds?: string[];
  /** 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。 */
  Limit?: number;
  /** zone 按照【可用区】进行过滤 类型：String 必选：否 space-id 按照【工作空间实例ID】进行过滤 类型：String 必选：否 cvm-instance-id 按照【CVM实例ID】进行过滤 类型：String 必选：否 space-state 按照【工作空间状态】进行过滤 类型：String 必选：否 space-name 按照【工作空间别名】进行过滤 类型：String 必选：否 space-charge-type 按照【工作空间实例付费模式】进行过滤 类型：String 必选：否 tag-key 按照【标签键】进行过滤 类型：String 必选：否 tag-value 按照【标签值】进行过滤 类型：String 必选：否 每次请求的Filters的上限为10，Filter.Values的上限为5。 */
  Filters?: Filter[];
}

declare interface DescribeWorkspacesResponse {
  /** 集群概览信息列表 */
  SpaceSet?: SpaceInfo[];
  /** 集群数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetachNodesRequest {
  /** 集群id */
  ClusterId: string;
  /** 集群中的节点id */
  NodeIds: string[];
}

declare interface DetachNodesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableClusterDedicatedProxyRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DisableClusterDedicatedProxyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableClusterMonitorRequest {
  /** 集群ID。 */
  ClusterId: string;
}

declare interface DisableClusterMonitorResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableClusterDedicatedProxyRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 私有网络ID，形如vpc-xxx。可通过调用DescribeVpcs获取。若不指定，则使用集群已绑定的VPC。 */
  VpcId?: string;
  /** 私有网络子网ID，形如subnet-xxx。可通过调用DescribeSubnets获取。与VpcId需同时指定或同时不指定。 */
  SubnetId?: string;
}

declare interface EnableClusterDedicatedProxyResponse {
  /** 终端节点ID。 */
  EndPointId?: string;
  /** 终端节点VIP地址。 */
  EndPointVip?: string;
  /** 终端节点是否就绪。true表示已就绪，false表示未就绪。 */
  EndPointReady?: boolean;
  /** 终端节点状态。取值范围：ACTIVE：已激活BINDCHANGE：变更中BINDINGCREATE：创建中BINDINGDELETE：删除中 */
  EndPointStatus?: string;
  /** 私有网络ID。 */
  VpcId?: string;
  /** 子网ID。 */
  SubnetId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableClusterMonitorRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** Prometheus实例ID */
  PrometheusId: string;
}

declare interface EnableClusterMonitorResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateRegisterCodeRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 队列名称。 */
  QueueName?: string;
  /** 指定生成的注册码的过期时间, 单位为秒取值范围：[1, 604800]默认值：604800 */
  ExpireSeconds?: number;
}

declare interface GenerateRegisterCodeResponse {
  /** 集群队列的注册码,用于机器注册进入队列时使用默认值：无 */
  RegisterCode?: string;
  /** 注册码的过期时间, unix时间戳格式 */
  ExpireAt?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateRegisterCommandRequest {
  /** IDC集群ID，形如hpc-xxxxxxxx。 */
  ClusterId: string;
  /** 是否通过内网专线代理连接。true：IDC机器需经PrivateLink代理接入false：IDC机器可直连（默认值） */
  Proxy?: boolean;
  /** 私有网络ID，形如vpc-xxx。仅当Proxy=true且集群未绑定VPC时必填。与SubnetId需同时指定或同时不指定。 */
  VpcId?: string;
  /** 私有网络子网ID，形如subnet-xxx。仅当Proxy=true且集群未绑定VPC时必填。与VpcId需同时指定或同时不指定。 */
  SubnetId?: string;
  /** 注册码绑定的队列名称。不指定时由系统取集群默认队列。 */
  QueueName?: string;
  /** 注册码有效期，单位：秒。默认值为604800（7天）。 */
  ExpireSeconds?: number;
}

declare interface GenerateRegisterCommandResponse {
  /** 渲染好的节点注册命令，可直接在IDC机器上以root身份执行。 */
  RegisterCommand?: string;
  /** 节点注册码。作为不透明凭证使用，请妥善保管，仅在节点注册纳管时传入。 */
  RegisterCode?: string;
  /** 注册码到期的Unix时间戳，单位：秒。 */
  ExpireAt?: number;
  /** 回显本次是否走内网专线代理。 */
  Proxy?: boolean;
  /** 代理终端节点VIP地址。当Proxy=true且终端节点就绪时非空。 */
  EndPointVip?: string;
  /** 终端节点状态。取值范围：ACTIVE：已激活BINDCHANGE：变更中BINDINGCREATE：创建中BINDINGDELETE：删除中 */
  EndPointStatus?: string;
  /** 回显集群ID。 */
  ClusterId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface InquirePriceCreateWorkspacesRequest {
  /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
  ClientToken?: string;
  /** 实例所在的位置。通过该参数可以指定实例所属可用区，所属项目，所属宿主机（在专用宿主机上创建子机时指定）等属性。 注：如果您不指定LaunchTemplate参数，则Placement为必选参数。若同时传递Placement和LaunchTemplate，则默认覆盖LaunchTemplate中对应的Placement的值。 */
  Placement?: SpacePlacement;
  /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月实例的购买时长、是否设置自动续费等属性。若指定实例的付费模式为预付费则该参数必传。 */
  SpaceChargePrepaid?: SpaceChargePrepaid;
  /** 工作空间计费类型 */
  SpaceChargeType?: string;
  /** 工作空间规格 */
  SpaceType?: string;
  /** 镜像ID */
  ImageId?: string;
  /** 工作空间系统盘信息 */
  SystemDisk?: SpaceSystemDisk;
  /** 工作空间数据盘信息 */
  DataDisks?: SpaceDataDisk[];
  /** 私有网络相关信息 */
  VirtualPrivateCloud?: SpaceVirtualPrivateCloud;
  /** 公网带宽相关信息设置 */
  InternetAccessible?: SpaceInternetAccessible;
  /** 购买工作空间数量 */
  SpaceCount?: number;
  /** 工作空间显示名称 */
  SpaceName?: string;
  /** 工作空间登陆设置 */
  LoginSettings?: LoginSettings;
  /** 工作空间所属安全组 */
  SecurityGroupIds?: string[];
  /** 增强服务 */
  EnhancedService?: EnhancedService;
  /** 是否只预检此次请求 */
  DryRun?: boolean;
  /** 提供给工作空间使用的用户数据 */
  UserData?: string;
  /** 置放群组id */
  DisasterRecoverGroupIds?: string[];
  /** 标签描述列表 */
  TagSpecification?: TagSpecification[];
  /** 高性能计算集群ID */
  HpcClusterId?: string;
  /** CAM角色名称 */
  CamRoleName?: string;
  /** 实例主机名。点号（.）和短横线（-）不能作为 HostName 的首尾字符，不能连续使用。Windows 实例：主机名名字符长度为[2, 15]，允许字母（不限制大小写）、数字和短横线（-）组成，不支持点号（.），不能全是数字。其他类型（Linux 等）实例：主机名字符长度为[2, 60]，允许支持多个点号，点之间为一段，每段允许字母（不限制大小写）、数字和短横线（-）组成。购买多台实例，如果指定模式串`{R:x}`，表示生成数字`[x, x+n-1]`，其中`n`表示购买实例的数量，例如`server{R:3}`，购买1台时，实例主机名为`server3`；购买2台时，实例主机名分别为`server3`，`server4`。支持指定多个模式串`{R:x}`。购买多台实例，如果不指定模式串，则在实例主机名添加后缀`1、2...n`，其中`n`表示购买实例的数量，例如`server`，购买2台时，实例主机名分别为`server1`，`server2`。 */
  HostName?: string;
}

declare interface InquirePriceCreateWorkspacesResponse {
  /** 该参数表示对应配置实例的价格 */
  Price?: Price;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface InquirePriceModifyWorkspacesChargeTypeRequest {
  /** 工作空间 ID 列表。每次请求的工作空间计费模式必须一致。 */
  SpaceIds: string[];
  /** 转换的目标计费模式。当前仅支持 PREPAID（按量计费转包年包月）。 */
  SpaceChargeType: string;
  /** 是否只进行参数和资源预检。true：不发起询价、组单或正式下单；false：执行对应操作。默认为 false。 */
  DryRun?: boolean;
  /** 预付费参数。Period 和 RenewFlag 均为可选字段；未传入时后端使用默认值 Period=1、RenewFlag=NOTIFY_AND_MANUAL_RENEW。 */
  SpaceChargePrepaid?: SpaceChargePrepaid;
}

declare interface InquirePriceModifyWorkspacesChargeTypeResponse {
  /** 该参数表示对应规格工作空间的价格 */
  Price?: Price;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyClusterDeletionProtectionRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 集群删除保护开关。 可选值：OFF：关闭集群删除保护。ON：打开集群删除保护。 */
  DeletionProtection: string;
}

declare interface ModifyClusterDeletionProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInitNodeScriptsRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 节点初始化脚本信息列表。 */
  InitNodeScripts?: NodeScript[];
}

declare interface ModifyInitNodeScriptsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyNodeAttributeRequest {
  /** 节点ID，节点ID通过调用接口 DescribeNodes获取。 */
  NodeId: string;
  /** 节点别名 */
  NodeName?: string;
  /** 资源的分配状态: - IDLE: 资源空闲 - ISOLATE: 资源隔离 */
  NodeAllocateState?: string;
  /** 目标队列名 */
  QueueName?: string;
}

declare interface ModifyNodeAttributeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyScheduledActionRequest {
  /** 定时伸缩任务 ID。 */
  ScheduledActionId: string;
  /** 定时伸缩任务名称。 */
  ScheduledActionName?: string;
  /** 定时触发后队列期望节点数。 */
  DesiredCapacity?: number;
  /** 任务状态。 */
  Status?: string;
}

declare interface ModifyScheduledActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWorkspacesAttributeRequest {
  /** 工作空间列表 */
  SpaceIds: string[];
  /** 修改后的工作空间名称。可任意命名，但不得超过60个字符。 */
  SpaceName?: string;
}

declare interface ModifyWorkspacesAttributeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWorkspacesChargeTypeRequest {
  /** 工作空间 ID 列表。每次请求的工作空间计费模式必须一致。 */
  SpaceIds: string[];
  /** 转换的目标计费模式。当前仅支持 PREPAID（按量计费转包年包月）。 */
  SpaceChargeType: string;
  /** 是否只进行参数和资源预检。true：不发起询价、组单或正式下单；false：执行对应操作。默认为 false。 */
  DryRun?: boolean;
  /** 预付费参数。Period 和 RenewFlag 均为可选字段；未传入时后端使用默认值 Period=1、RenewFlag=NOTIFY_AND_MANUAL_RENEW。 */
  SpaceChargePrepaid?: SpaceChargePrepaid;
}

declare interface ModifyWorkspacesChargeTypeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWorkspacesRenewFlagRequest {
  /** 工作空间列表 */
  SpaceIds: string[];
  /** 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW：通知过期且自动续费NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费DISABLE_NOTIFY_AND_MANUAL_RENEW：不通知过期不自动续费若该参数指定为NOTIFY_AND_AUTO_RENEW，在账户余额充足的情况下，实例到期后将按月自动续费。 */
  RenewFlag: string;
}

declare interface ModifyWorkspacesRenewFlagResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SetAutoScalingConfigurationRequest {
  /** 集群ID。 */
  ClusterId: string;
  /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。默认值120。 */
  ExpansionBusyTime?: number;
  /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。单位秒。默认值300。 */
  ShrinkIdleTime?: number;
  /** 扩容队列配置列表。 */
  QueueConfigs?: QueueConfig[];
  /** 是否只预检此次请求。true：发送检查请求，不会绑定弹性伸缩组。检查项包括是否填写了必需参数，请求格式，业务限制。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId。false（默认）：发送正常请求，通过检查后直接绑定弹性伸缩组。 */
  DryRun?: boolean;
}

declare interface SetAutoScalingConfigurationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SetQueueAutoScalingRequest {
  /** 集群 ID。 */
  ClusterId: string;
  /** 队列名称。 */
  QueueName: string;
  /** 伸缩容量策略，用于设置目标容量及容量单位。单独传入时仅更新容量相关配置，未传字段保持原值。 */
  ScalingPolicy?: ScalingPolicy;
  /** 扩容策略，用于配置启动模板、机型族、GPU 卡数、规格优先级和多可用区等扩容方式。单独传入时仅更新扩容相关配置，未传字段保持原值。 */
  ExpansionPolicy?: ExpansionPolicy;
}

declare interface SetQueueAutoScalingResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitJobRequest {
  /** 集群id */
  ClusterId: string;
  /** 作业任务参数配置 */
  Job: Job;
  /** 队列名称。不指定则为默认队列：SLURM默认队列为：compute。 SGE默认队列为：all.q。 */
  QueueName?: string;
}

declare interface SubmitJobResponse {
  /** 作业任务ID */
  JobId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TerminateJobRequest {
  /** 作业任务ID */
  JobId: string;
}

declare interface TerminateJobResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TerminateWorkspacesRequest {
  /** 工作空间ID */
  SpaceIds: string[];
  /** 释放空间挂载的包年包月数据盘。true表示销毁空间同时释放包年包月数据盘，false表示只销毁空间。 */
  ReleasePrepaidDataDisks?: boolean;
}

declare interface TerminateWorkspacesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare namespace V20220401 {
  type VersionHeader = { headers: { 'X-TC-Version': '2022-04-01' } }

  /** 描述CFS文件系统版本和挂载信息 */
  interface CFSOption {
    /** 文件系统本地挂载路径。 */
    LocalPath: string;
    /** 文件系统远程挂载ip及路径。 */
    RemotePath: string;
    /** 文件系统协议类型，默认值NFS 3.0。NFS 3.0。NFS 4.0。TURBO。 */
    Protocol?: string;
    /** 文件系统存储类型，默认值SD；其中 SD 为通用标准型标准型存储， HP为通用性能型存储， TB为turbo标准型， TP 为turbo性能型。 */
    StorageType?: string;
  }

  /** CFS存储选项概览信息。 */
  interface CFSOptionOverview {
    /** 文件系统本地挂载路径。 */
    LocalPath: string;
    /** 文件系统远程挂载ip及路径。 */
    RemotePath: string;
    /** 文件系统协议类型。NFS 3.0。NFS 4.0。TURBO。 */
    Protocol: string;
    /** 文件系统存储类型，默认值SD；其中 SD 为通用标准型标准型存储， HP为通用性能型存储， TB为turbo标准型， TP 为turbo性能型。 */
    StorageType: string;
  }

  /** 符合条件的集群活动信息。 */
  interface ClusterActivity {
    /** 集群ID。 */
    ClusterId?: string;
    /** 集群活动ID。 */
    ActivityId?: string;
    /** 集群活动类型。取值范围：CreateAndAddNodes：创建实例并添加进集群RemoveNodesFromCluster：从集群移除实例TerminateNodes：销毁实例MountStorageOption：增加挂载选项并进行挂载UmountStorageOption：删除集群挂载存储选项并解挂载 */
    ActivityType?: string;
    /** 集群活动状态。取值范围：PENDING：等待运行RUNNING：运行中SUCCESSFUL：活动成功PARTIALLY_SUCCESSFUL：活动部分成功FAILED：活动失败 */
    ActivityStatus?: string;
    /** 集群活动状态码。 */
    ActivityStatusCode?: string;
    /** 集群活动结果详情。 */
    ResultDetail?: string | null;
    /** 集群活动起因。 */
    Cause?: string;
    /** 队列名称。集群级活动（如创建/删除集群）此字段为空，队列级活动（如扩容/缩容）为对应队列名。 */
    QueueName?: string | null;
    /** 集群活动描述。 */
    Description?: string;
    /** 集群活动相关节点活动集合。 */
    RelatedNodeActivitySet?: NodeActivity[];
    /** 集群活动开始时间。 */
    StartTime?: string;
    /** 集群活动结束时间。 */
    EndTime?: string;
  }

  /** 集群概览信息。 */
  interface ClusterOverview {
    /** 集群ID。 */
    ClusterId?: string;
    /** 集群状态。取值范围：PENDING：创建中INITING：初始化中INIT_FAILED：初始化失败RUNNING：运行中TERMINATING：销毁中 */
    ClusterStatus?: string;
    /** 集群名称。 */
    ClusterName?: string;
    /** 集群位置信息。 */
    Placement?: Placement;
    /** 集群创建时间。 */
    CreateTime?: string;
    /** 集群调度器。 */
    SchedulerType?: string;
    /** 计算节点数量。 */
    ComputeNodeCount?: number;
    /** 计算节点概览。 */
    ComputeNodeSet?: ComputeNodeOverview[];
    /** 管控节点数量。 */
    ManagerNodeCount?: number;
    /** 管控节点概览。 */
    ManagerNodeSet?: ManagerNodeOverview[];
    /** 登录节点概览。 */
    LoginNodeSet?: LoginNodeOverview[];
    /** 登录节点数量。 */
    LoginNodeCount?: number;
    /** 集群所属私有网络ID。 */
    VpcId?: string;
  }

  /** 计算节点信息。 */
  interface ComputeNode {
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk;
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
    InstanceName?: string;
  }

  /** 计算节点概览。 */
  interface ComputeNodeOverview {
    /** 计算节点ID。 */
    NodeId?: string;
  }

  /** 描述了数据盘的信息 */
  interface DataDisk {
    /** 数据盘大小，单位：GB。最小调整步长为10G，不同数据盘类型取值范围不同，具体限制详见：[存储概述](https://cloud.tencent.com/document/product/213/4952)。默认值为0，表示不购买数据盘。更多限制详见产品文档。 */
    DiskSize: number;
    /** 数据盘类型。数据盘类型限制详见[存储概述](https://cloud.tencent.com/document/product/213/4952)。取值范围：LOCAL_BASIC：本地硬盘LOCAL_SSD：本地SSD硬盘LOCAL_NVME：本地NVME硬盘，与InstanceType强相关，不支持指定LOCAL_PRO：本地HDD硬盘，与InstanceType强相关，不支持指定CLOUD_BASIC：普通云硬盘CLOUD_PREMIUM：高性能云硬盘CLOUD_SSD：SSD云硬盘CLOUD_HSSD：增强型SSD云硬盘CLOUD_TSSD：极速型SSD云硬盘默认取值：LOCAL_BASIC。 */
    DiskType?: string;
  }

  /** 弹性扩容节点配置信息。 */
  interface ExpansionNodeConfig {
    /** 扩容实例所在的位置。 */
    Placement: Placement;
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
    InstanceType?: string;
    /** 私有网络相关信息配置。 */
    VirtualPrivateCloud?: VirtualPrivateCloud;
  }

  /** 扩容节点配置信息概览。 */
  interface ExpansionNodeConfigOverview {
    /** 节点机型。 */
    InstanceType?: string | null;
    /** 扩容实例所在的位置。 */
    Placement?: Placement | null;
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。 */
    InstanceChargeType?: string | null;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid | null;
    /** 私有网络相关信息配置。 */
    VirtualPrivateCloud?: VirtualPrivateCloud | null;
    /** 指定有效的[镜像](https://cloud.tencent.com/document/product/213/4940)ID，格式形如`img-xxx`。 */
    ImageId?: string | null;
    /** 公网带宽相关信息设置。 */
    InternetAccessible?: InternetAccessible | null;
    /** 节点系统盘配置信息。 */
    SystemDisk?: SystemDisk | null;
    /** 节点数据盘配置信息。 */
    DataDisks?: DataDisk[] | null;
  }

  /** >描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等> * 若存在多个`Filter`时，`Filter`间的关系为逻辑与（`AND`）关系。> * 若同一个`Filter`存在多个`Values`，同一`Filter`下`Values`间的关系为逻辑或（`OR`）关系。 */
  interface Filter {
    /** 需要过滤的字段。 */
    Name: string;
    /** 字段的过滤值。 */
    Values: string[];
  }

  /** 描述GooseFS挂载信息 */
  interface GooseFSOption {
    /** 文件系统本地挂载路径。 */
    LocalPath: string;
    /** 文件系统远程挂载路径。 */
    RemotePath: string;
    /** 文件系统master的ip和端口。 */
    Masters: string[];
  }

  /** GooseFS存储选项概览信息。 */
  interface GooseFSOptionOverview {
    /** 文件系统本地挂载路径。 */
    LocalPath?: string;
    /** 文件系统远程挂载路径。 */
    RemotePath?: string;
    /** 文件系统master的ip和端口。 */
    Masters?: string[];
  }

  /** 描述了实例的计费模式 */
  interface InstanceChargePrepaid {
    /** 购买实例的时长，单位：月。取值范围：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 36, 48, 60。 */
    Period: number;
    /** 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW：通知过期且自动续费NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费DISABLE_NOTIFY_AND_MANUAL_RENEW：不通知过期不自动续费默认取值：NOTIFY_AND_MANUAL_RENEW。若该参数指定为NOTIFY_AND_AUTO_RENEW，在账户余额充足的情况下，实例到期后将按月自动续费。 */
    RenewFlag?: string;
  }

  /** 描述了实例的公网可访问性，声明了实例的公网使用计费模式，最大带宽等 */
  interface InternetAccessible {
    /** 网络计费类型。取值范围：BANDWIDTH_PREPAID：预付费按带宽结算TRAFFIC_POSTPAID_BY_HOUR：流量按小时后付费BANDWIDTH_POSTPAID_BY_HOUR：带宽按小时后付费BANDWIDTH_PACKAGE：带宽包用户默认取值：非带宽包用户默认与子机付费类型保持一致。 */
    InternetChargeType?: string;
    /** 公网出带宽上限，单位：Mbps。默认值：0Mbps。不同机型带宽上限范围不一致，具体限制详见购买网络带宽。 */
    InternetMaxBandwidthOut?: number;
  }

  /** 登录节点信息。 */
  interface LoginNode {
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk[];
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible[];
    /** 节点显示名称。 不指定节点显示名称则默认显示‘未命名’。 最多支持60个字符。 */
    InstanceName?: string;
  }

  /** 登录节点概览。 */
  interface LoginNodeOverview {
    /** 登录节点ID。 */
    NodeId: string;
  }

  /** 描述了实例登录相关配置与信息。 */
  interface LoginSettings {
    /** 实例登录密码。不同操作系统类型密码复杂度限制不一样，具体如下：Linux实例密码必须8到30位，至少包括两项[a-z]，[A-Z]、[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? / ]中的特殊符号。Windows实例密码必须12到30位，至少包括三项[a-z]，[A-Z]，[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? /]中的特殊符号。若不指定该参数，则由系统随机生成密码，并通过站内信方式通知到用户。 */
    Password?: string;
  }

  /** 管控节点信息 */
  interface ManagerNode {
    /** 节点计费类型。枚举值： PREPAID： 预付费，即包年包月 POSTPAID_BY_HOUR： 按小时后付费 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口DescribeInstanceTypeConfigs来获得最新的规格表或参见实例规格描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk;
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 节点显示名称。 不指定节点显示名称则默认显示‘未命名’。 购买多个节点，如果指定模式串{R:x}，表示生成数字[[x, x+n-1]，其中n表示购买节点的数量，例如server_{R:3}，购买1个时，节点显示名称为server_3；购买2个时，节点显示名称分别为server_3，server_4。支持指定多个模式串{R:x}。 购买多个节点，如果不指定模式串，则在节点显示名称添加后缀1、2...n，其中n表示购买节点的数量，例如server_，购买2个时，节点显示名称分别为server_1，server_2。 最多支持60个字符（包含模式串）。 */
    InstanceName?: string;
  }

  /** 管控节点概览。 */
  interface ManagerNodeOverview {
    /** 管控节点ID。 */
    NodeId?: string;
  }

  /** 节点活动信息。 */
  interface NodeActivity {
    /** 节点活动所在的实例ID。 */
    NodeInstanceId?: string | null;
    /** 节点活动状态。取值范围：RUNNING：运行中SUCCESSFUL：活动成功FAILED：活动失败 */
    NodeActivityStatus?: string;
    /** 节点活动状态码。 */
    NodeActivityStatusCode?: string | null;
    /** 节点活动状态原因。 */
    NodeActivityStatusReason?: string | null;
  }

  /** 节点概览信息。 */
  interface NodeOverview {
    /** 节点实例ID。 */
    InstanceId?: string | null;
    /** 节点所在可用区信息。 */
    Zone?: string | null;
    /** 节点状态。SUBMITTED：已完成提交。CREATING：创建中。CREATED：完成创建。INITING：初始化中。INIT_FAILED：初始化失败。RUNNING：运行中。DELETING：销毁中。 */
    NodeState?: string | null;
    /** 镜像ID。 */
    ImageId?: string | null;
    /** 节点所属队列名称。 */
    QueueName?: string | null;
    /** 节点角色。Manager：管控节点。Compute：计算节点。Login：登录节点。ManagerBackup：备用管控节点。 */
    NodeRole?: string | null;
    /** 节点类型。STATIC：静态节点。DYNAMIC：弹性节点。 */
    NodeType?: string | null;
  }

  /** 描述了实例的抽象位置 */
  interface Placement {
    /** 实例所属的可用区名称。该参数可以通过调用 [DescribeZones](https://cloud.tencent.com/document/product/213/15707) 的返回值中的Zone字段来获取。 */
    Zone: string;
  }

  /** 扩容队列配置。 */
  interface QueueConfig {
    /** 队列名称。 */
    QueueName: string;
    /** 队列中弹性节点数量最小值。取值范围0～200。 */
    MinSize?: number;
    /** 队列中弹性节点数量最大值。取值范围0～200。 */
    MaxSize?: number;
    /** 是否开启自动扩容。 */
    EnableAutoExpansion?: boolean;
    /** 是否开启自动缩容。 */
    EnableAutoShrink?: boolean;
    /** 指定有效的镜像ID，格式形如img-xxx。目前仅支持公有镜和特定自定义镜像。 */
    ImageId?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk;
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 扩容节点配置信息。 */
    ExpansionNodeConfigs?: ExpansionNodeConfig[];
    /** 扩容实例模板，可以在cvm侧进行设置 */
    LaunchTemplateIds?: string[];
  }

  /** 扩容队列配置概览。 */
  interface QueueConfigOverview {
    /** 队列名称。 */
    QueueName?: string;
    /** 队列中弹性节点数量最小值。取值范围0～200。 */
    MinSize?: number;
    /** 队列中弹性节点数量最大值。取值范围0～200。 */
    MaxSize?: number;
    /** 是否开启自动扩容。 */
    EnableAutoExpansion?: boolean;
    /** 是否开启自动缩容。 */
    EnableAutoShrink?: boolean;
    /** 扩容节点配置信息。 */
    ExpansionNodeConfigs?: ExpansionNodeConfigOverview[];
  }

  /** 队列信息概览。 */
  interface QueueOverview {
    /** 队列名称。 */
    QueueName?: string;
  }

  /** 描述集群文件系统选项 */
  interface StorageOption {
    /** 集群挂载CFS文件系统选项。 */
    CFSOptions?: CFSOption[];
    /** 集群挂载GooseFS文件系统选项。 */
    GooseFSOptions?: GooseFSOption[];
  }

  /** 集群存储选项概览信息。 */
  interface StorageOptionOverview {
    /** CFS存储选项概览信息列表。 */
    CFSOptions: CFSOptionOverview[];
    /** GooseFS存储选项概览信息列表。 */
    GooseFSOptions: GooseFSOptionOverview[];
  }

  /** 描述了操作系统所在块设备即系统盘的信息 */
  interface SystemDisk {
    /** 系统盘类型。系统盘类型限制详见存储概述。取值范围：LOCAL_BASIC：本地硬盘LOCAL_SSD：本地SSD硬盘CLOUD_BASIC：普通云硬盘CLOUD_SSD：SSD云硬盘CLOUD_PREMIUM：高性能云硬盘默认取值：当前有库存的硬盘类型。 */
    DiskType?: string;
    /** 系统盘大小，单位：GB。默认值为 50 */
    DiskSize?: number;
  }

  /** 标签键值对。 */
  interface Tag {
    /** 标签键 */
    Key: string;
    /** 标签值 */
    Value: string;
  }

  /** 描述了VPC相关信息 */
  interface VirtualPrivateCloud {
    /** 私有网络ID，形如`vpc-xxx`。有效的VpcId可通过登录[控制台](https://console.cloud.tencent.com/vpc/vpc?rid=1)查询；也可以调用接口 [DescribeVpcEx](/document/api/215/1372) ，从接口返回中的`unVpcId`字段获取。若在创建子机时VpcId与SubnetId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
    VpcId: string;
    /** 私有网络子网ID，形如`subnet-xxx`。有效的私有网络子网ID可通过登录[控制台](https://console.cloud.tencent.com/vpc/subnet?rid=1)查询；也可以调用接口 [DescribeSubnets](/document/api/215/15784) ，从接口返回中的`unSubnetId`字段获取。若在创建子机时SubnetId与VpcId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
    SubnetId: string;
  }

  interface AddClusterStorageOptionRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 集群存储选项。 */
    StorageOption: StorageOption;
  }

  interface AddClusterStorageOptionResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface AddNodesRequest {
    /** 集群中实例所在的位置。 */
    Placement: Placement;
    /** 集群ID。 */
    ClusterId: string;
    /** 私有网络相关信息配置。 */
    VirtualPrivateCloud: VirtualPrivateCloud;
    /** 添加节点数量。 */
    Count: number;
    /** 指定有效的镜像ID，格式形如img-xxx。目前仅支持公有镜像和特定自定义镜像。 */
    ImageId?: string;
    /** 节点计费类型。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口DescribeInstanceTypeConfigs来获得最新的规格表或参见实例规格描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk[];
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
    InstanceName?: string;
    /** 集群登录设置。 */
    LoginSettings?: LoginSettings;
    /** 集群中实例所属安全组。该参数可以通过调用 DescribeSecurityGroups 的返回值中的sgId字段来获取。若不指定该参数，则绑定默认安全组。 */
    SecurityGroupIds?: string[];
    /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
    ClientToken?: string;
    /** 队列名称。不指定则为默认队列。SLURM默认队列为：compute。 */
    QueueName?: string;
    /** 添加节点角色。默认值：ComputeCompute：计算节点。Login：登录节点。 */
    NodeRole?: string;
    /** 是否只预检此次请求。true：发送检查请求，不会创建实例。检查项包括是否填写了必需参数，请求格式，业务限制和云服务器库存。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId.false（默认）：发送正常请求，通过检查后直接创建实例 */
    DryRun?: boolean;
    /** 添加节点类型。默认取值：STATIC。STATIC：静态节点，不会参与弹性伸缩流程。DYNAMIC：弹性节点，会被弹性缩容的节点。管控节点和登录节点不支持此参数。 */
    NodeType?: string;
  }

  interface AddNodesResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface AddQueueRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 队列名称。最多支持32个字符。 */
    QueueName: string;
  }

  interface AddQueueResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface BindAutoScalingGroupRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 弹性伸缩启动配置ID。 */
    LaunchConfigurationId: string;
    /** 弹性伸缩组ID。 */
    AutoScalingGroupId: string;
    /** 队列名称。 */
    QueueName?: string;
    /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。默认值120。 */
    ExpansionBusyTime?: number;
    /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。单位秒。默认值300。 */
    ShrinkIdleTime?: number;
    /** 是否开启自动扩容，默认值true。 */
    EnableAutoExpansion?: boolean;
    /** 是否开启自动缩容，默认值true。 */
    EnableAutoShrink?: boolean;
    /** 是否只预检此次请求。true：发送检查请求，不会绑定弹性伸缩组。检查项包括是否填写了必需参数，请求格式，业务限制。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId。false（默认）：发送正常请求，通过检查后直接绑定弹性伸缩组。 */
    DryRun?: boolean;
  }

  interface BindAutoScalingGroupResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateClusterRequest {
    /** 集群中实例所在的位置。 */
    Placement: Placement;
    /** 指定管理节点。 */
    ManagerNode?: ManagerNode;
    /** 指定管理节点的数量。默认取值：1。取值范围：1～2。 */
    ManagerNodeCount?: number;
    /** 指定计算节点。 */
    ComputeNode?: ComputeNode;
    /** 指定计算节点的数量。默认取值：0。 */
    ComputeNodeCount?: number;
    /** 调度器类型。默认取值：SLURM。SLURM：SLURM调度器。 */
    SchedulerType?: string;
    /** 指定有效的镜像ID，格式形如img-xxx。目前支持部分公有镜像和自定义镜像。 */
    ImageId?: string;
    /** 私有网络相关信息配置。 */
    VirtualPrivateCloud?: VirtualPrivateCloud;
    /** 集群登录设置。 */
    LoginSettings?: LoginSettings;
    /** 集群中实例所属安全组。该参数可以通过调用 DescribeSecurityGroups 的返回值中的sgId字段来获取。若不指定该参数，则绑定默认安全组。 */
    SecurityGroupIds?: string[];
    /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
    ClientToken?: string;
    /** 是否只预检此次请求。true：发送检查请求，不会创建实例。检查项包括是否填写了必需参数，请求格式，业务限制和云服务器库存。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId.false（默认）：发送正常请求，通过检查后直接创建实例 */
    DryRun?: boolean;
    /** 域名字服务类型。默认取值：NIS。NIS：NIS域名字服务。 */
    AccountType?: string;
    /** 集群显示名称。 */
    ClusterName?: string;
    /** 集群存储选项 */
    StorageOption?: StorageOption;
    /** 指定登录节点。 */
    LoginNode?: LoginNode;
    /** 指定登录节点的数量。默认取值：0。取值范围：0～10。 */
    LoginNodeCount?: number;
    /** 创建集群时同时绑定的标签对说明。 */
    Tags?: Tag[];
    /** 弹性伸缩类型。AS：集群自动扩缩容由弹性伸缩产品实现。THPC_AS：集群自动扩缩容由THPC产品内部实现。 */
    AutoScalingType?: string;
  }

  interface CreateClusterResponse {
    /** 集群ID。 */
    ClusterId?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteClusterRequest {
    /** 集群ID。 */
    ClusterId: string;
  }

  interface DeleteClusterResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteClusterStorageOptionRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 本地挂载路径。 */
    LocalPath: string;
  }

  interface DeleteClusterStorageOptionResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteNodesRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 节点ID。 */
    NodeIds: string[];
  }

  interface DeleteNodesResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteQueueRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 队列名称。最多支持32个字符。 */
    QueueName: string;
  }

  interface DeleteQueueResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeAutoScalingConfigurationRequest {
    /** 集群ID。 */
    ClusterId: string;
  }

  interface DescribeAutoScalingConfigurationResponse {
    /** 集群ID。 */
    ClusterId?: string;
    /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。 */
    ExpansionBusyTime?: number;
    /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。 */
    ShrinkIdleTime?: number;
    /** 扩容队列配置概览列表。 */
    QueueConfigs?: QueueConfigOverview[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeClusterActivitiesRequest {
    /** 集群ID。通过该参数指定需要查询活动历史记录的集群。 */
    ClusterId: string;
    /** 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。 */
    Offset?: number;
    /** 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。 */
    Limit?: number;
    /** queue-name 按照【队列名称】进行过滤。队列名称形如：compute。类型：String必选：否每次请求的Filters的上限为10，Filter.Values的上限为5。 */
    Filters?: Filter[];
  }

  interface DescribeClusterActivitiesResponse {
    /** 集群活动历史记录列表。 */
    ClusterActivitySet?: ClusterActivity[];
    /** 集群活动历史记录数量。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeClusterStorageOptionRequest {
    /** 集群ID。 */
    ClusterId: string;
  }

  interface DescribeClusterStorageOptionResponse {
    /** 集群存储选项信息概览。 */
    StorageOption?: StorageOptionOverview;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeClustersRequest {
    /** 集群ID列表。通过该参数可以指定需要查询信息的集群列表。如果您不指定该参数，则返回Limit数量以内的集群信息。 */
    ClusterIds?: string[];
    /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Offset?: number;
    /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Limit?: number;
  }

  interface DescribeClustersResponse {
    /** 集群概览信息列表。 */
    ClusterSet?: ClusterOverview[];
    /** 集群数量。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeNodesRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** queue-name 按照【队列名称】进行过滤。队列名称形如：compute。类型：String必选：否node-role 按照【节点角色】进行过滤。节点角色形如：Manager。（Manager：管控节点。Compute：计算节点。Login：登录节点。ManagerBackup：备用管控节点。）类型：String必选：否node-type 按照【节点类型】进行过滤。节点类型形如：STATIC。(STATIC：静态节点。DYNAMIC：弹性节点。)类型：String必选：否每次请求的`Filters`的上限为10，`Filter.Values`的上限为5。 */
    Filters?: Filter[];
    /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Offset?: number;
    /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Limit?: number;
  }

  interface DescribeNodesResponse {
    /** 节点概览信息列表。 */
    NodeSet?: NodeOverview[];
    /** 符合条件的节点数量。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeQueuesRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Offset?: number;
    /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Limit?: number;
  }

  interface DescribeQueuesResponse {
    /** 队列概览信息列表。 */
    QueueSet?: QueueOverview[];
    /** 符合条件的节点数量。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface SetAutoScalingConfigurationRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。默认值120。 */
    ExpansionBusyTime?: number;
    /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。单位秒。默认值300。 */
    ShrinkIdleTime?: number;
    /** 扩容队列配置列表。 */
    QueueConfigs?: QueueConfig[];
    /** 是否只预检此次请求。true：发送检查请求，不会绑定弹性伸缩组。检查项包括是否填写了必需参数，请求格式，业务限制。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId。false（默认）：发送正常请求，通过检查后直接绑定弹性伸缩组。 */
    DryRun?: boolean;
  }

  interface SetAutoScalingConfigurationResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }
}

declare namespace V20211109 {
  type VersionHeader = { headers: { 'X-TC-Version': '2021-11-09' } }

  /** 描述CFS文件系统版本和挂载信息 */
  interface CFSOption {
    /** 文件系统本地挂载路径 */
    LocalPath: string;
    /** 文件系统远程挂载ip及路径 */
    RemotePath: string;
    /** 文件系统协议类型，默认值NFS 3.0。NFS 3.0。NFS 4.0。TURBO。 */
    Protocol?: string;
    /** 文件系统存储类型，默认值SD；其中 SD 为通用标准型标准型存储， HP为通用性能型存储， TB为turbo标准型， TP 为turbo性能型。 */
    StorageType?: string;
  }

  /** 集群概览信息。 */
  interface ClusterOverview {
    /** 集群ID。 */
    ClusterId?: string;
    /** 集群状态。取值范围：PENDING：创建中INITING：初始化中INIT_FAILED：初始化失败RUNNING：运行中TERMINATING：销毁中 */
    ClusterStatus?: string;
    /** 集群名称。 */
    ClusterName?: string;
    /** 集群位置信息。 */
    Placement?: Placement;
    /** 集群创建时间。 */
    CreateTime?: string;
    /** 集群调度器。 */
    SchedulerType?: string;
    /** 计算节点数量。 */
    ComputeNodeCount?: number;
    /** 计算节点概览。 */
    ComputeNodeSet?: ComputeNodeOverview[];
    /** 管控节点数量。 */
    ManagerNodeCount?: number;
    /** 管控节点概览。 */
    ManagerNodeSet?: ManagerNodeOverview[];
    /** 登录节点概览。 */
    LoginNodeSet?: LoginNodeOverview[];
    /** 登录节点数量。 */
    LoginNodeCount?: number;
  }

  /** 计算节点信息。 */
  interface ComputeNode {
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk;
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 节点显示名称。不指定节点显示名称则默认显示‘未命名’。最多支持60个字符。 */
    InstanceName?: string;
  }

  /** 计算节点概览。 */
  interface ComputeNodeOverview {
    /** 计算节点ID。 */
    NodeId?: string;
  }

  /** 描述了数据盘的信息 */
  interface DataDisk {
    /** 数据盘大小，单位：GB。最小调整步长为10G，不同数据盘类型取值范围不同，具体限制详见：[存储概述](https://cloud.tencent.com/document/product/213/4952)。默认值为0，表示不购买数据盘。更多限制详见产品文档。 */
    DiskSize: number;
    /** 数据盘类型。数据盘类型限制详见[存储概述](https://cloud.tencent.com/document/product/213/4952)。取值范围：LOCAL_BASIC：本地硬盘LOCAL_SSD：本地SSD硬盘LOCAL_NVME：本地NVME硬盘，与InstanceType强相关，不支持指定LOCAL_PRO：本地HDD硬盘，与InstanceType强相关，不支持指定CLOUD_BASIC：普通云硬盘CLOUD_PREMIUM：高性能云硬盘CLOUD_SSD：SSD云硬盘CLOUD_HSSD：增强型SSD云硬盘CLOUD_TSSD：极速型SSD云硬盘默认取值：LOCAL_BASIC。 */
    DiskType?: string;
  }

  /** 描述GooseFS挂载信息 */
  interface GooseFSOption {
    /** 文件系统本地挂载路径 */
    LocalPath: string;
    /** 文件系统远程挂载路径 */
    RemotePath: string;
    /** 文件系统master的ip和端口 */
    Masters: string[];
  }

  /** 描述了实例的计费模式 */
  interface InstanceChargePrepaid {
    /** 购买实例的时长，单位：月。取值范围：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 36, 48, 60。 */
    Period: number;
    /** 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW：通知过期且自动续费NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费DISABLE_NOTIFY_AND_MANUAL_RENEW：不通知过期不自动续费默认取值：NOTIFY_AND_MANUAL_RENEW。若该参数指定为NOTIFY_AND_AUTO_RENEW，在账户余额充足的情况下，实例到期后将按月自动续费。 */
    RenewFlag?: string;
  }

  /** 描述了实例的公网可访问性，声明了实例的公网使用计费模式，最大带宽等 */
  interface InternetAccessible {
    /** 网络计费类型。取值范围：BANDWIDTH_PREPAID：预付费按带宽结算TRAFFIC_POSTPAID_BY_HOUR：流量按小时后付费BANDWIDTH_POSTPAID_BY_HOUR：带宽按小时后付费BANDWIDTH_PACKAGE：带宽包用户默认取值：非带宽包用户默认与子机付费类型保持一致。 */
    InternetChargeType?: string;
    /** 公网出带宽上限，单位：Mbps。默认值：0Mbps。不同机型带宽上限范围不一致，具体限制详见购买网络带宽。 */
    InternetMaxBandwidthOut?: number;
  }

  /** 登录节点信息。 */
  interface LoginNode {
    /** 节点[计费类型](https://cloud.tencent.com/document/product/213/2180)。PREPAID：预付费，即包年包月POSTPAID_BY_HOUR：按小时后付费SPOTPAID：竞价付费默认值：POSTPAID_BY_HOUR。 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口[DescribeInstanceTypeConfigs](https://cloud.tencent.com/document/api/213/15749)来获得最新的规格表或参见[实例规格](https://cloud.tencent.com/document/product/213/11518)描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk[];
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible[];
    /** 节点显示名称。 不指定节点显示名称则默认显示‘未命名’。 最多支持60个字符。 */
    InstanceName?: string;
  }

  /** 登录节点概览。 */
  interface LoginNodeOverview {
    /** 登录节点ID。 */
    NodeId: string;
  }

  /** 描述了实例登录相关配置与信息。 */
  interface LoginSettings {
    /** 实例登录密码。不同操作系统类型密码复杂度限制不一样，具体如下：Linux实例密码必须8到30位，至少包括两项[a-z]，[A-Z]、[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? / ]中的特殊符号。Windows实例密码必须12到30位，至少包括三项[a-z]，[A-Z]，[0-9] 和 [( ) \` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? /]中的特殊符号。若不指定该参数，则由系统随机生成密码，并通过站内信方式通知到用户。 */
    Password?: string;
  }

  /** 管控节点信息 */
  interface ManagerNode {
    /** 节点计费类型。枚举值： PREPAID： 预付费，即包年包月 POSTPAID_BY_HOUR： 按小时后付费 */
    InstanceChargeType?: string;
    /** 预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月节点的购买时长、是否设置自动续费等属性。若指定节点的付费模式为预付费则该参数必传。 */
    InstanceChargePrepaid?: InstanceChargePrepaid;
    /** 节点机型。不同实例机型指定了不同的资源规格。 具体取值可通过调用接口DescribeInstanceTypeConfigs来获得最新的规格表或参见实例规格描述。 */
    InstanceType?: string;
    /** 节点系统盘配置信息。若不指定该参数，则按照系统默认值进行分配。 */
    SystemDisk?: SystemDisk;
    /** 节点数据盘配置信息。若不指定该参数，则默认不购买数据盘。支持购买的时候指定21块数据盘，其中最多包含1块LOCAL_BASIC数据盘或者LOCAL_SSD数据盘，最多包含20块CLOUD_BASIC数据盘、CLOUD_PREMIUM数据盘或者CLOUD_SSD数据盘。 */
    DataDisks?: DataDisk[];
    /** 公网带宽相关信息设置。若不指定该参数，则默认公网带宽为0Mbps。 */
    InternetAccessible?: InternetAccessible;
    /** 节点显示名称。 不指定节点显示名称则默认显示‘未命名’。 购买多个节点，如果指定模式串{R:x}，表示生成数字[[x, x+n-1]，其中n表示购买节点的数量，例如server_{R:3}，购买1个时，节点显示名称为server_3；购买2个时，节点显示名称分别为server_3，server_4。支持指定多个模式串{R:x}。 购买多个节点，如果不指定模式串，则在节点显示名称添加后缀1、2...n，其中n表示购买节点的数量，例如server_，购买2个时，节点显示名称分别为server_1，server_2。 最多支持60个字符（包含模式串）。 */
    InstanceName?: string;
  }

  /** 管控节点概览。 */
  interface ManagerNodeOverview {
    /** 管控节点ID。 */
    NodeId?: string;
  }

  /** 描述了实例的抽象位置 */
  interface Placement {
    /** 实例所属的可用区名称。该参数可以通过调用 [DescribeZones](https://cloud.tencent.com/document/product/213/15707) 的返回值中的Zone字段来获取。 */
    Zone: string;
  }

  /** 描述集群文件系统选项 */
  interface StorageOption {
    /** 集群挂载CFS文件系统选项 */
    CFSOptions?: CFSOption[];
    /** 集群挂在GooseFS文件系统选项 */
    GooseFSOptions?: GooseFSOption[];
  }

  /** 描述了操作系统所在块设备即系统盘的信息 */
  interface SystemDisk {
    /** 系统盘类型。系统盘类型限制详见存储概述。取值范围：LOCAL_BASIC：本地硬盘LOCAL_SSD：本地SSD硬盘CLOUD_BASIC：普通云硬盘CLOUD_SSD：SSD云硬盘CLOUD_PREMIUM：高性能云硬盘默认取值：当前有库存的硬盘类型。 */
    DiskType?: string;
    /** 系统盘大小，单位：GB。默认值为 50 */
    DiskSize?: number;
  }

  /** 标签键值对。 */
  interface Tag {
    /** 标签键 */
    Key: string;
    /** 标签值 */
    Value: string;
  }

  /** 描述了VPC相关信息 */
  interface VirtualPrivateCloud {
    /** 私有网络ID，形如`vpc-xxx`。有效的VpcId可通过登录[控制台](https://console.cloud.tencent.com/vpc/vpc?rid=1)查询；也可以调用接口 [DescribeVpcEx](/document/api/215/1372) ，从接口返回中的`unVpcId`字段获取。若在创建子机时VpcId与SubnetId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
    VpcId: string;
    /** 私有网络子网ID，形如`subnet-xxx`。有效的私有网络子网ID可通过登录[控制台](https://console.cloud.tencent.com/vpc/subnet?rid=1)查询；也可以调用接口 [DescribeSubnets](/document/api/215/15784) ，从接口返回中的`unSubnetId`字段获取。若在创建子机时SubnetId与VpcId同时传入`DEFAULT`，则强制使用默认vpc网络。 */
    SubnetId: string;
  }

  interface BindAutoScalingGroupRequest {
    /** 集群ID。 */
    ClusterId: string;
    /** 弹性伸缩启动配置ID。 */
    LaunchConfigurationId: string;
    /** 弹性伸缩组ID。 */
    AutoScalingGroupId: string;
    /** 队列名称。 */
    QueueName?: string;
    /** 任务连续等待时间，队列的任务处于连续等待的时间。单位秒。默认值120。 */
    ExpansionBusyTime?: number;
    /** 节点连续空闲（未运行作业）时间，一个节点连续处于空闲状态时间。单位秒。默认值300。 */
    ShrinkIdleTime?: number;
    /** 是否开启自动扩容，默认值true。 */
    EnableAutoExpansion?: boolean;
    /** 是否开启自动缩容，默认值true。 */
    EnableAutoShrink?: boolean;
    /** 是否只预检此次请求。true：发送检查请求，不会绑定弹性伸缩组。检查项包括是否填写了必需参数，请求格式，业务限制。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId。false（默认）：发送正常请求，通过检查后直接绑定弹性伸缩组。 */
    DryRun?: boolean;
  }

  interface BindAutoScalingGroupResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateClusterRequest {
    /** 集群中实例所在的位置。 */
    Placement: Placement;
    /** 指定管理节点。 */
    ManagerNode?: ManagerNode;
    /** 指定管理节点的数量。默认取值：1。取值范围：1～2。 */
    ManagerNodeCount?: number;
    /** 指定计算节点。 */
    ComputeNode?: ComputeNode;
    /** 指定计算节点的数量。默认取值：0。 */
    ComputeNodeCount?: number;
    /** 调度器类型。SLURM：SLURM调度器。 */
    SchedulerType?: string;
    /** 指定有效的[镜像](https://cloud.tencent.com/document/product/213/4940)ID，格式形如`img-xxx`。目前仅支持公有镜像。 */
    ImageId?: string;
    /** 私有网络相关信息配置。 */
    VirtualPrivateCloud?: VirtualPrivateCloud;
    /** 集群登录设置。 */
    LoginSettings?: LoginSettings;
    /** 集群中实例所属安全组。该参数可以通过调用 [DescribeSecurityGroups](https://cloud.tencent.com/document/api/215/15808) 的返回值中的sgId字段来获取。若不指定该参数，则绑定默认安全组。 */
    SecurityGroupIds?: string[];
    /** 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。 */
    ClientToken?: string;
    /** 是否只预检此次请求。true：发送检查请求，不会创建实例。检查项包括是否填写了必需参数，请求格式，业务限制和云服务器库存。如果检查不通过，则返回对应错误码；如果检查通过，则返回RequestId.false（默认）：发送正常请求，通过检查后直接创建实例 */
    DryRun?: boolean;
    /** 域名字服务类型。默认值：NISNIS：NIS域名字服务。 */
    AccountType?: string;
    /** 集群显示名称。 */
    ClusterName?: string;
    /** 集群存储选项 */
    StorageOption?: StorageOption;
    /** 已废弃。指定登录节点。 */
    LoginNode?: LoginNode[];
    /** 已废弃。指定登录节点的数量。默认取值：0。取值范围：0～10。 */
    LoginNodeCount?: number;
    /** 创建集群时同时绑定的标签对说明。 */
    Tags?: Tag[];
  }

  interface CreateClusterResponse {
    /** 集群ID。 */
    ClusterId?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteClusterRequest {
    /** 集群ID。 */
    ClusterId: string;
  }

  interface DeleteClusterResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeClustersRequest {
    /** 集群ID列表。通过该参数可以指定需要查询信息的集群列表。如果您不指定该参数，则返回Limit数量以内的集群信息。 */
    ClusterIds?: string[];
    /** 偏移量，默认为0。关于`Offset`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Offset?: number;
    /** 返回数量，默认为20，最大值为100。关于`Limit`的更进一步介绍请参考 API [简介](https://cloud.tencent.com/document/api/213/15688)中的相关小节。 */
    Limit?: number;
  }

  interface DescribeClustersResponse {
    /** 集群概览信息列表。 */
    ClusterSet?: ClusterOverview[];
    /** 集群数量。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }
}

/** {@link Thpc 高性能计算平台} */
declare interface Thpc {
  (): Versions;
  /** 添加集群存储选项 {@link AddClusterStorageOptionRequest} {@link AddClusterStorageOptionResponse} */
  AddClusterStorageOption(data: AddClusterStorageOptionRequest, config?: AxiosRequestConfig): AxiosPromise<AddClusterStorageOptionResponse>;
  /** 添加节点 {@link AddNodesRequest} {@link AddNodesResponse} */
  AddNodes(data: AddNodesRequest, config?: AxiosRequestConfig): AxiosPromise<AddNodesResponse>;
  /** 添加队列 {@link AddQueueRequest} {@link AddQueueResponse} */
  AddQueue(data: AddQueueRequest, config?: AxiosRequestConfig): AxiosPromise<AddQueueResponse>;
  /** 绑定计算资源到集群 {@link AttachNodesRequest} {@link AttachNodesResponse} */
  AttachNodes(data: AttachNodesRequest, config?: AxiosRequestConfig): AxiosPromise<AttachNodesResponse>;
  /** 绑定IDC集群VPC {@link BindClusterVpcRequest} {@link BindClusterVpcResponse} */
  BindClusterVpc(data: BindClusterVpcRequest, config?: AxiosRequestConfig): AxiosPromise<BindClusterVpcResponse>;
  /** 创建集群 {@link CreateClusterRequest} {@link CreateClusterResponse} */
  CreateCluster(data?: CreateClusterRequest, config?: AxiosRequestConfig): AxiosPromise<CreateClusterResponse>;
  /** 创建定时伸缩任务 {@link CreateScheduledActionRequest} {@link CreateScheduledActionResponse} */
  CreateScheduledAction(data: CreateScheduledActionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateScheduledActionResponse>;
  /** 创建工作空间 {@link CreateWorkspacesRequest} {@link CreateWorkspacesResponse} */
  CreateWorkspaces(data?: CreateWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkspacesResponse>;
  /** 删除集群 {@link DeleteClusterRequest} {@link DeleteClusterResponse} */
  DeleteCluster(data: DeleteClusterRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteClusterResponse>;
  /** 删除集群存储选项 {@link DeleteClusterStorageOptionRequest} {@link DeleteClusterStorageOptionResponse} */
  DeleteClusterStorageOption(data: DeleteClusterStorageOptionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteClusterStorageOptionResponse>;
  /** 删除作业任务 {@link DeleteJobRequest} {@link DeleteJobResponse} */
  DeleteJob(data: DeleteJobRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteJobResponse>;
  /** 删除节点 {@link DeleteNodesRequest} {@link DeleteNodesResponse} */
  DeleteNodes(data: DeleteNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteNodesResponse>;
  /** 删除队列 {@link DeleteQueueRequest} {@link DeleteQueueResponse} */
  DeleteQueue(data: DeleteQueueRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteQueueResponse>;
  /** 删除定时伸缩任务 {@link DeleteScheduledActionRequest} {@link DeleteScheduledActionResponse} */
  DeleteScheduledAction(data: DeleteScheduledActionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteScheduledActionResponse>;
  /** 查询弹性伸缩配置信息 {@link DescribeAutoScalingConfigurationRequest} {@link DescribeAutoScalingConfigurationResponse} */
  DescribeAutoScalingConfiguration(data: DescribeAutoScalingConfigurationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAutoScalingConfigurationResponse>;
  /** 查询集群活动历史记录 {@link DescribeClusterActivitiesRequest} {@link DescribeClusterActivitiesResponse} */
  DescribeClusterActivities(data: DescribeClusterActivitiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterActivitiesResponse>;
  /** 查询IDC集群专线代理状态 {@link DescribeClusterDedicatedProxyRequest} {@link DescribeClusterDedicatedProxyResponse} */
  DescribeClusterDedicatedProxy(data: DescribeClusterDedicatedProxyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterDedicatedProxyResponse>;
  /** 查询集群的监控状态 {@link DescribeClusterMonitorStatusRequest} {@link DescribeClusterMonitorStatusResponse} */
  DescribeClusterMonitorStatus(data: DescribeClusterMonitorStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterMonitorStatusResponse>;
  /** 查询集群存储选项 {@link DescribeClusterStorageOptionRequest} {@link DescribeClusterStorageOptionResponse} */
  DescribeClusterStorageOption(data: DescribeClusterStorageOptionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClusterStorageOptionResponse>;
  /** 查询集群列表 {@link DescribeClustersRequest} {@link DescribeClustersResponse} */
  DescribeClusters(data?: DescribeClustersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeClustersResponse>;
  /** 查询节点初始化脚本列表 {@link DescribeInitNodeScriptsRequest} {@link DescribeInitNodeScriptsResponse} */
  DescribeInitNodeScripts(data: DescribeInitNodeScriptsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInitNodeScriptsResponse>;
  /** 查询可用机型族列表 {@link DescribeInstanceFamiliesRequest} {@link DescribeInstanceFamiliesResponse} */
  DescribeInstanceFamilies(data: DescribeInstanceFamiliesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceFamiliesResponse>;
  /** 查询作业提交信息 {@link DescribeJobSubmitInfoRequest} {@link DescribeJobSubmitInfoResponse} */
  DescribeJobSubmitInfo(data: DescribeJobSubmitInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobSubmitInfoResponse>;
  /** 查询作业任务 {@link DescribeJobsRequest} {@link DescribeJobsResponse} */
  DescribeJobs(data?: DescribeJobsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobsResponse>;
  /** 查询集群下作业任务的概览信息 {@link DescribeJobsOverviewRequest} {@link DescribeJobsOverviewResponse} */
  DescribeJobsOverview(data: DescribeJobsOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJobsOverviewResponse>;
  /** 查询指定集群节点列表 {@link DescribeNodesRequest} {@link DescribeNodesResponse} */
  DescribeNodes(data?: DescribeNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNodesResponse>;
  /** 查询队列弹性伸缩配置 {@link DescribeQueueAutoScalingRequest} {@link DescribeQueueAutoScalingResponse} */
  DescribeQueueAutoScaling(data: DescribeQueueAutoScalingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQueueAutoScalingResponse>;
  /** 查询队列弹性伸缩概览 {@link DescribeQueueAutoScalingOverviewRequest} {@link DescribeQueueAutoScalingOverviewResponse} */
  DescribeQueueAutoScalingOverview(data: DescribeQueueAutoScalingOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQueueAutoScalingOverviewResponse>;
  /** 查询队列列表 {@link DescribeQueuesRequest} {@link DescribeQueuesResponse} */
  DescribeQueues(data: DescribeQueuesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQueuesResponse>;
  /** 查询定时伸缩任务 {@link DescribeScheduledActionsRequest} {@link DescribeScheduledActionsResponse} */
  DescribeScheduledActions(data: DescribeScheduledActionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeScheduledActionsResponse>;
  /** 查询工作空间列表 {@link DescribeWorkspacesRequest} {@link DescribeWorkspacesResponse} */
  DescribeWorkspaces(data?: DescribeWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkspacesResponse>;
  /** 从集群解绑节点 {@link DetachNodesRequest} {@link DetachNodesResponse} */
  DetachNodes(data: DetachNodesRequest, config?: AxiosRequestConfig): AxiosPromise<DetachNodesResponse>;
  /** 关闭IDC集群专线代理 {@link DisableClusterDedicatedProxyRequest} {@link DisableClusterDedicatedProxyResponse} */
  DisableClusterDedicatedProxy(data: DisableClusterDedicatedProxyRequest, config?: AxiosRequestConfig): AxiosPromise<DisableClusterDedicatedProxyResponse>;
  /** 关闭集群的监控能力 {@link DisableClusterMonitorRequest} {@link DisableClusterMonitorResponse} */
  DisableClusterMonitor(data: DisableClusterMonitorRequest, config?: AxiosRequestConfig): AxiosPromise<DisableClusterMonitorResponse>;
  /** 开启IDC集群专线代理 {@link EnableClusterDedicatedProxyRequest} {@link EnableClusterDedicatedProxyResponse} */
  EnableClusterDedicatedProxy(data: EnableClusterDedicatedProxyRequest, config?: AxiosRequestConfig): AxiosPromise<EnableClusterDedicatedProxyResponse>;
  /** 启动集群的监控能力 {@link EnableClusterMonitorRequest} {@link EnableClusterMonitorResponse} */
  EnableClusterMonitor(data: EnableClusterMonitorRequest, config?: AxiosRequestConfig): AxiosPromise<EnableClusterMonitorResponse>;
  /** 创建注册码 {@link GenerateRegisterCodeRequest} {@link GenerateRegisterCodeResponse} */
  GenerateRegisterCode(data: GenerateRegisterCodeRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateRegisterCodeResponse>;
  /** 生成IDC集群节点注册命令 {@link GenerateRegisterCommandRequest} {@link GenerateRegisterCommandResponse} */
  GenerateRegisterCommand(data: GenerateRegisterCommandRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateRegisterCommandResponse>;
  /** 创建工作空间询价 {@link InquirePriceCreateWorkspacesRequest} {@link InquirePriceCreateWorkspacesResponse} */
  InquirePriceCreateWorkspaces(data?: InquirePriceCreateWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<InquirePriceCreateWorkspacesResponse>;
  /** 询价工作空间转换计费模式 {@link InquirePriceModifyWorkspacesChargeTypeRequest} {@link InquirePriceModifyWorkspacesChargeTypeResponse} */
  InquirePriceModifyWorkspacesChargeType(data: InquirePriceModifyWorkspacesChargeTypeRequest, config?: AxiosRequestConfig): AxiosPromise<InquirePriceModifyWorkspacesChargeTypeResponse>;
  /** 修改集群删除保护状态 {@link ModifyClusterDeletionProtectionRequest} {@link ModifyClusterDeletionProtectionResponse} */
  ModifyClusterDeletionProtection(data: ModifyClusterDeletionProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyClusterDeletionProtectionResponse>;
  /** 修改节点初始化脚本 {@link ModifyInitNodeScriptsRequest} {@link ModifyInitNodeScriptsResponse} */
  ModifyInitNodeScripts(data: ModifyInitNodeScriptsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInitNodeScriptsResponse>;
  /** 修改节点属性 {@link ModifyNodeAttributeRequest} {@link ModifyNodeAttributeResponse} */
  ModifyNodeAttribute(data: ModifyNodeAttributeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyNodeAttributeResponse>;
  /** 修改定时伸缩任务 {@link ModifyScheduledActionRequest} {@link ModifyScheduledActionResponse} */
  ModifyScheduledAction(data: ModifyScheduledActionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyScheduledActionResponse>;
  /** 修改工作空间的属性 {@link ModifyWorkspacesAttributeRequest} {@link ModifyWorkspacesAttributeResponse} */
  ModifyWorkspacesAttribute(data: ModifyWorkspacesAttributeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWorkspacesAttributeResponse>;
  /** 工作空间转换计费模式 {@link ModifyWorkspacesChargeTypeRequest} {@link ModifyWorkspacesChargeTypeResponse} */
  ModifyWorkspacesChargeType(data: ModifyWorkspacesChargeTypeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWorkspacesChargeTypeResponse>;
  /** 修改工作空间的续费标识 {@link ModifyWorkspacesRenewFlagRequest} {@link ModifyWorkspacesRenewFlagResponse} */
  ModifyWorkspacesRenewFlag(data: ModifyWorkspacesRenewFlagRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWorkspacesRenewFlagResponse>;
  /** 设置弹性伸缩配置信息 {@link SetAutoScalingConfigurationRequest} {@link SetAutoScalingConfigurationResponse} */
  SetAutoScalingConfiguration(data: SetAutoScalingConfigurationRequest, config?: AxiosRequestConfig): AxiosPromise<SetAutoScalingConfigurationResponse>;
  /** 配置队列弹性伸缩 {@link SetQueueAutoScalingRequest} {@link SetQueueAutoScalingResponse} */
  SetQueueAutoScaling(data: SetQueueAutoScalingRequest, config?: AxiosRequestConfig): AxiosPromise<SetQueueAutoScalingResponse>;
  /** 提交作业任务 {@link SubmitJobRequest} {@link SubmitJobResponse} */
  SubmitJob(data: SubmitJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitJobResponse>;
  /** 终止作业任务 {@link TerminateJobRequest} {@link TerminateJobResponse} */
  TerminateJob(data: TerminateJobRequest, config?: AxiosRequestConfig): AxiosPromise<TerminateJobResponse>;
  /** 销毁工作空间 {@link TerminateWorkspacesRequest} {@link TerminateWorkspacesResponse} */
  TerminateWorkspaces(data: TerminateWorkspacesRequest, config?: AxiosRequestConfig): AxiosPromise<TerminateWorkspacesResponse>;
  /** 添加集群存储选项 {@link V20220401.AddClusterStorageOptionRequest} {@link V20220401.AddClusterStorageOptionResponse} */
  AddClusterStorageOption(data: V20220401.AddClusterStorageOptionRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.AddClusterStorageOptionResponse>;
  /** 添加节点 {@link V20220401.AddNodesRequest} {@link V20220401.AddNodesResponse} */
  AddNodes(data: V20220401.AddNodesRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.AddNodesResponse>;
  /** 添加队列 {@link V20220401.AddQueueRequest} {@link V20220401.AddQueueResponse} */
  AddQueue(data: V20220401.AddQueueRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.AddQueueResponse>;
  /** 绑定弹性伸缩组 {@link V20220401.BindAutoScalingGroupRequest} {@link V20220401.BindAutoScalingGroupResponse} */
  BindAutoScalingGroup(data: V20220401.BindAutoScalingGroupRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.BindAutoScalingGroupResponse>;
  /** 创建集群 {@link V20220401.CreateClusterRequest} {@link V20220401.CreateClusterResponse} */
  CreateCluster(data: V20220401.CreateClusterRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.CreateClusterResponse>;
  /** 删除集群 {@link V20220401.DeleteClusterRequest} {@link V20220401.DeleteClusterResponse} */
  DeleteCluster(data: V20220401.DeleteClusterRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DeleteClusterResponse>;
  /** 删除集群存储选项 {@link V20220401.DeleteClusterStorageOptionRequest} {@link V20220401.DeleteClusterStorageOptionResponse} */
  DeleteClusterStorageOption(data: V20220401.DeleteClusterStorageOptionRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DeleteClusterStorageOptionResponse>;
  /** 删除节点 {@link V20220401.DeleteNodesRequest} {@link V20220401.DeleteNodesResponse} */
  DeleteNodes(data: V20220401.DeleteNodesRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DeleteNodesResponse>;
  /** 删除队列 {@link V20220401.DeleteQueueRequest} {@link V20220401.DeleteQueueResponse} */
  DeleteQueue(data: V20220401.DeleteQueueRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DeleteQueueResponse>;
  /** 查询弹性伸缩配置信息 {@link V20220401.DescribeAutoScalingConfigurationRequest} {@link V20220401.DescribeAutoScalingConfigurationResponse} */
  DescribeAutoScalingConfiguration(data: V20220401.DescribeAutoScalingConfigurationRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeAutoScalingConfigurationResponse>;
  /** 查询集群活动历史记录 {@link V20220401.DescribeClusterActivitiesRequest} {@link V20220401.DescribeClusterActivitiesResponse} */
  DescribeClusterActivities(data: V20220401.DescribeClusterActivitiesRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeClusterActivitiesResponse>;
  /** 查询集群存储选项 {@link V20220401.DescribeClusterStorageOptionRequest} {@link V20220401.DescribeClusterStorageOptionResponse} */
  DescribeClusterStorageOption(data: V20220401.DescribeClusterStorageOptionRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeClusterStorageOptionResponse>;
  /** 查询集群列表 {@link V20220401.DescribeClustersRequest} {@link V20220401.DescribeClustersResponse} */
  DescribeClusters(data: V20220401.DescribeClustersRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeClustersResponse>;
  /** 查询指定集群节点列表 {@link V20220401.DescribeNodesRequest} {@link V20220401.DescribeNodesResponse} */
  DescribeNodes(data: V20220401.DescribeNodesRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeNodesResponse>;
  /** 查询队列列表 {@link V20220401.DescribeQueuesRequest} {@link V20220401.DescribeQueuesResponse} */
  DescribeQueues(data: V20220401.DescribeQueuesRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.DescribeQueuesResponse>;
  /** 设置弹性伸缩配置信息 {@link V20220401.SetAutoScalingConfigurationRequest} {@link V20220401.SetAutoScalingConfigurationResponse} */
  SetAutoScalingConfiguration(data: V20220401.SetAutoScalingConfigurationRequest, config: AxiosRequestConfig & V20220401.VersionHeader): AxiosPromise<V20220401.SetAutoScalingConfigurationResponse>;
  /** 绑定弹性伸缩组 {@link V20211109.BindAutoScalingGroupRequest} {@link V20211109.BindAutoScalingGroupResponse} */
  BindAutoScalingGroup(data: V20211109.BindAutoScalingGroupRequest, config: AxiosRequestConfig & V20211109.VersionHeader): AxiosPromise<V20211109.BindAutoScalingGroupResponse>;
  /** 创建集群 {@link V20211109.CreateClusterRequest} {@link V20211109.CreateClusterResponse} */
  CreateCluster(data: V20211109.CreateClusterRequest, config: AxiosRequestConfig & V20211109.VersionHeader): AxiosPromise<V20211109.CreateClusterResponse>;
  /** 删除集群 {@link V20211109.DeleteClusterRequest} {@link V20211109.DeleteClusterResponse} */
  DeleteCluster(data: V20211109.DeleteClusterRequest, config: AxiosRequestConfig & V20211109.VersionHeader): AxiosPromise<V20211109.DeleteClusterResponse>;
  /** 查询集群列表 {@link V20211109.DescribeClustersRequest} {@link V20211109.DescribeClustersResponse} */
  DescribeClusters(data: V20211109.DescribeClustersRequest, config: AxiosRequestConfig & V20211109.VersionHeader): AxiosPromise<V20211109.DescribeClustersResponse>;
}

export declare type Versions = ["2023-03-21", "2022-04-01", "2021-11-09"];

export default Thpc;
