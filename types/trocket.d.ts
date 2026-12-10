/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 客户端订阅详情，可用于辅助判断哪些客户端订阅关系不一致 */
declare interface ClientSubscriptionInfo {
  /** 客户端ID */
  ClientId?: string;
  /** 客户端地址 */
  ClientAddr?: string;
  /** 订阅主题 */
  Topic?: string;
  /** 订阅表达式 */
  SubString?: string;
  /** 订阅方式 */
  ExpressionType?: string;
}

/** 消费组信息 */
declare interface ConsumeGroupItem {
  /** 实例ID */
  InstanceId?: string;
  /** 消费组名称 */
  ConsumerGroup?: string;
  /** 是否开启消费 */
  ConsumeEnable?: boolean;
  /** 顺序投递：true并发投递：false */
  ConsumeMessageOrderly?: boolean;
  /** 最大重试次数 */
  MaxRetryTimes?: number;
  /** 备注 */
  Remark?: string;
  /** 4.x的集群ID */
  ClusterIdV4?: string | null;
  /** 4.x的命名空间 */
  NamespaceV4?: string | null;
  /** 4.x的消费组名称 */
  ConsumerGroupV4?: string | null;
  /** 4.x的完整命名空间 */
  FullNamespaceV4?: string | null;
  /** 订阅的主题个数 */
  SubscribeTopicNum?: number;
  /** 创建时间 */
  CreateTime?: number | null;
  /** 绑定的标签列表 */
  TagList?: Tag[];
  /** 重试策略 */
  RetryPolicy?: RetryPolicy;
  /** 消费模式，枚举值如下：CLUSTERING：集群/广播消费LITE：LiteTopic 消费 */
  ConsumeModel?: string;
  /** 自定义的死信Topic名称 */
  DeadLetterTargetTopic?: string;
  /** 资源更新时间单位：毫秒 */
  UpdateTime?: number | null;
  /** Lite 订阅模式 */
  LiteSubModel?: string | null;
  /** Lite 是否通配订阅 */
  LiteSubWildcard?: boolean | null;
}

/** 消费者客户端 */
declare interface ConsumerClient {
  /** 客户端ID */
  ClientId?: string;
  /** 客户端地址 */
  ClientAddr?: string;
  /** 客户端SDK语言 */
  Language?: string;
  /** 客户端SDK版本 */
  Version?: string;
  /** 客户端消费堆积 */
  ConsumerLag?: number | null;
  /** 消费者客户端类型，枚举值如下：grpc：GRPC协议remoting：Remoting协议http：HTTP协议 */
  ChannelProtocol?: string | null;
  /** 开启灰度消费特性后，此值为消费者实例的灰度标签参数格式：gray-label */
  ConsumerLabel?: string | null;
}

/** 消费组标签 */
declare interface ConsumerLabel {
  /** 标签 */
  Label?: string;
  /** 标签状态枚举值：ACTIVE： 生效中DELETING： 删除中UNKNOWN： 未知 */
  State?: string;
  /** 更新时间单位：毫秒(ms) */
  UpdatedAt?: number;
}

/** 批量标签接口的单条失败项 */
declare interface ConsumerLabelFailure {
  /** 失败项标识 */
  Key?: ConsumerLabelKey | null;
  /** 错误信息 */
  Error?: ErrorInfo | null;
}

/** 消费组灰度标签项 */
declare interface ConsumerLabelItem {
  /** 标签名称 */
  Label?: string | null;
  /** 标签状态 */
  State?: string | null;
  /** 最近更新时间 */
  UpdatedAt?: number | null;
}

/** 消费组灰度标签键 */
declare interface ConsumerLabelKey {
  /** 消费组名称 */
  Group?: string | null;
  /** 灰度标签名称 */
  Label?: string | null;
}

/** 单个消费组下的标签列表 */
declare interface ConsumerLabelList {
  /** 消费组名称 */
  Group?: string | null;
  /** 标签数量 */
  TotalCount?: number | null;
  /** 标签列表 */
  Labels?: ConsumerLabelItem[] | null;
}

/** 单个标签键命中的 Topic 路由结果 */
declare interface ConsumerLabelRoute {
  /** 标签键 */
  Key?: ConsumerLabelKey | null;
  /** 命中的路由规则列表 */
  Routes?: ConsumerLabelRouteItem[] | null;
}

/** 标签命中的单条 Topic 路由规则项 */
declare interface ConsumerLabelRouteItem {
  /** Topic 名称 */
  Topic?: string | null;
  /** 匹配条件 */
  MatchCondition?: string | null;
  /** 目标消费组灰度标签名称 */
  TargetConsumerLabel?: string | null;
}

/** 消费组灰度路由配置键 */
declare interface ConsumerRouteKey {
  /** Topic 名称 */
  Topic?: string | null;
  /** 消费组名称 */
  Group?: string | null;
}

/** 消费组灰度路由配置及标签键 */
declare interface ConsumerRouteLabelKey {
  /** Topic 名称 */
  Topic?: string | null;
  /** 消费组名称 */
  Group?: string | null;
  /** 灰度标签名称，为空表示完整路由配置 */
  Label?: string | null;
}

/** 批量删除路由配置的单条失败项 */
declare interface DeleteConsumerRouteConfigFailure {
  /** 失败项标识 */
  Key?: ConsumerRouteLabelKey | null;
  /** 错误信息 */
  Error?: ErrorInfo | null;
}

/** 批量查询路由配置的单条结果 */
declare interface DescribeConsumerRouteConfigItem {
  /** 配置项标识 */
  Key?: ConsumerRouteKey | null;
  /** 版本号 */
  Version?: number | null;
  /** 路由规则列表 */
  Rules?: RouteRule[] | null;
  /** 切流时间戳 */
  CutTimestamp?: number | null;
}

/** Topic&Group维度的权限配置 */
declare interface DetailedRolePerm {
  /** 权限对应的资源可以是主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。可以是消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Resource: string;
  /** 是否开启生产权限 */
  PermWrite: boolean;
  /** 是否开启消费权限 */
  PermRead: boolean;
  /** 授权资源类型（Topic:主题; Group:消费组） */
  ResourceType: string;
  /** 资源备注 */
  Remark?: string;
}

/** 同 UniqKey/MsgId 命中的其它消息项 */
declare interface DuplicateMessageItem {
  /** 消息体 */
  Body?: string | null;
  /** 详情参数 */
  Properties?: string | null;
  /** 生产时间 */
  ProduceTime?: string | null;
  /** 消息ID */
  MessageId?: string | null;
  /** 生产者地址 */
  ProducerAddr?: string | null;
}

/** 接入点信息 */
declare interface Endpoint {
  /** 接入点类型，枚举值如下：- VPC：VPC 网络- PUBLIC：公网- INTERNAL：支撑网 */
  Type?: string;
  /** 状态，OPEN 开启，CLOSE 关闭，PROCESSING 操作中， */
  Status?: string;
  /** 付费类型，仅公网PREPAID 包年包月POSTPAID 按量付费 */
  PayMode?: string | null;
  /** 接入点地址 */
  EndpointUrl?: string | null;
  /** VPC ID */
  VpcId?: string | null;
  /** 子网ID */
  SubnetId?: string | null;
  /** 公网带宽，Mbps为单位 */
  Bandwidth?: number | null;
  /** 公网放通规则 */
  IpRules?: IpRule[] | null;
  /** 公网是否按流量计费 */
  BillingFlow?: boolean | null;
}

/** 错误信息 */
declare interface ErrorInfo {
  /** 错误码 */
  Code?: string | null;
  /** 错误信息 */
  Message?: string | null;
}

/** 查询过滤器 */
declare interface Filter {
  /** 过滤条件参数名 */
  Name: string;
  /** 过滤条件的值 */
  Values: string[];
}

/** 实例列表页中的实例信息 */
declare interface FusionInstanceItem {
  /** 实例ID */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 实例版本 */
  Version?: string;
  /** 实例类型，EXPERIMENT，体验版BASIC，基础版PRO，专业版PLATINUM，铂金版 */
  InstanceType?: string;
  /** 实例状态，RUNNING, 运行中MAINTAINING，维护中ABNORMAL，异常OVERDUE，欠费DESTROYED，已删除CREATING，创建中MODIFYING，变配中CREATE_FAILURE，创建失败MODIFY_FAILURE，变配失败DELETING，删除中 */
  InstanceStatus?: string;
  /** 实例主题数上限 */
  TopicNumLimit?: number;
  /** 实例消费组数量上限 */
  GroupNumLimit?: number;
  /** 计费模式，枚举值如下：- POSTPAID：按量计费- PREPAID：包年包月 */
  PayMode?: string;
  /** 到期时间，**Unix时间戳（毫秒）** */
  ExpiryTime?: number | null;
  /** 备注信息 */
  Remark?: string | null;
  /** 主题数量 */
  TopicNum?: number;
  /** 消费组数量 */
  GroupNum?: number;
  /** 标签列表 */
  TagList?: Tag[] | null;
  /** 商品规格 */
  SkuCode?: string;
  /** TPS限流值 */
  TpsLimit?: number | null;
  /** 弹性TPS限流值 */
  ScaledTpsLimit?: number;
  /** 消息保留时间，小时为单位 */
  MessageRetention?: number;
  /** 延迟消息最大时长，小时为单位 */
  MaxMessageDelay?: number;
  /** 预付费集群是否自动续费，枚举值如下：- 0: 不自动续费- 1: 自动续费 */
  RenewFlag?: number;
  /** 4.x独有数据 */
  InstanceItemExtraInfo?: InstanceItemExtraInfo | null;
  /** 预销毁时间，**Unix时间戳（毫秒）** */
  DestroyTime?: number | null;
  /** 所属可用区列表，参考 [DescribeZones](https://cloud.tencent.com/document/product/1596/77929) 接口返回中的 [ZoneInfo](https://cloud.tencent.com/document/api/1596/77932) 数据结构。 */
  ZoneIds?: number[] | null;
  /** 是否开启删除保护 */
  EnableDeletionProtection?: boolean;
  /** 实例创建时间 */
  CreateTime?: number | null;
  /** 弹性TPS开关 */
  ScaledTpsEnabled?: boolean | null;
}

/** 实例列表页中的实例信息 */
declare interface InstanceItem {
  /** 实例ID */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 实例版本 */
  Version?: string;
  /** 实例类型，EXPERIMENT，体验版BASIC，基础版PRO，专业版PLATINUM，铂金版 */
  InstanceType?: string;
  /** 实例状态，RUNNING, 运行中MAINTAINING，维护中ABNORMAL，异常OVERDUE，欠费DESTROYED，已删除CREATING，创建中MODIFYING，变配中CREATE_FAILURE，创建失败MODIFY_FAILURE，变配失败DELETING，删除中 */
  InstanceStatus?: string;
  /** 实例主题数上限 */
  TopicNumLimit?: number;
  /** 实例消费组数量上限 */
  GroupNumLimit?: number;
  /** 计费模式，枚举值如下：- POSTPAID：按量计费- PREPAID：包年包月 */
  PayMode?: string;
  /** 到期时间戳，**Unix时间戳（毫秒）** */
  ExpiryTime?: number | null;
  /** 备注信息 */
  Remark?: string | null;
  /** 主题数量 */
  TopicNum?: number;
  /** 消费组数量 */
  GroupNum?: number;
  /** 标签列表 */
  TagList?: Tag[] | null;
  /** 商品规格 */
  SkuCode?: string;
  /** TPS限流值 */
  TpsLimit?: number;
  /** 弹性TPS限流值 */
  ScaledTpsLimit?: number;
  /** 消息保留时间，小时为单位 */
  MessageRetention?: number;
  /** 延迟消息最大时长，小时为单位 */
  MaxMessageDelay?: number;
  /** 是否自动续费，仅针对预付费集群（0: 不自动续费；1:自动续费） */
  RenewFlag?: number;
}

/** 4.x集群和5.0集群列表统一显示 4.x特殊数据承载接口 */
declare interface InstanceItemExtraInfo {
  /** 是否vip */
  IsVip?: boolean | null;
  /** 4.x专享集群状态 */
  VipInstanceStatus?: number | null;
  /** 专享集群峰值带宽 */
  MaxBandWidth?: number | null;
  /** 专享集群规格 */
  SpecName?: string | null;
  /** 专享集群节点数量 */
  NodeCount?: number | null;
  /** 专享集群最大存储 */
  MaxStorage?: number | null;
  /** 专享集群最大保留时间，单位：小时 */
  MaxRetention?: number | null;
  /** 专项集群最大保留时间，单位：小时 */
  MinRetention?: number | null;
  /** 4.0共享集群状态 */
  InstanceStatus?: number | null;
  /** 是否已冻结 */
  IsFrozen?: boolean;
}

/** IP规则 */
declare interface IpRule {
  /** IP地址 */
  Ip: string;
  /** 是否允许放行，默认为false表示拒绝 */
  Allow: boolean;
  /** 备注信息 */
  Remark: string;
}

/** 消息记录 */
declare interface MessageItem {
  /** 消息ID */
  MsgId?: string | null;
  /** 消息tag */
  Tags?: string | null;
  /** 消息key */
  Keys?: string | null;
  /** 客户端地址 */
  ProducerAddr?: string | null;
  /** 消息发送时间 */
  ProduceTime?: string | null;
  /** 死信重发次数 */
  DeadLetterResendTimes?: number | null;
  /** 死信重发成功次数 */
  DeadLetterResendSuccessTimes?: number | null;
  /** 消息进入死信队列的时间 */
  EnterDeadLetterTime?: string | null;
}

/** 消息轨迹 */
declare interface MessageTraceItem {
  /** 消息处理阶段，枚举值如下：- produce：消息生产- persist：消息存储- consume：消息消费 */
  Stage?: string | null;
  /** 轨迹详情 */
  Data?: string | null;
}

/** MessageTrack */
declare interface MessageTrackItem {
  /** 消费组名称 */
  ConsumerGroup?: string;
  /** 消费状态, CONSUMED: 已消费 CONSUMED_BUT_FILTERED: 已过滤 NOT_CONSUME: 未消费 ENTER_RETRY: 进入重试队列 ENTER_DLQ: 进入死信队列 UNKNOWN: 查询不到消费状态 */
  ConsumeStatus?: string;
  /** track类型 */
  TrackType?: string;
  /** 异常信息 */
  ExceptionDesc?: string | null;
  /** 消费状态来源，枚举值如下：- DIFF_OFFSET：通过服务端offset计算- TRACE_REPORT：通过上报的轨迹判断 */
  ConsumeStatusSource?: string;
}

/** 迁移中的主题 */
declare interface MigratingTopic {
  /** 主题名称 */
  TopicName?: string;
  /** 迁移状态 S_RW_D_NA 源集群读写，S_RW_D_R 源集群读写目标集群读，S_RW_D_RW 源集群读写目标集群读写，S_R_D_RW 源集群读目标集群读写，S_NA_D_RW 目标集群读写 */
  MigrationStatus?: string;
  /** 是否完成健康检查 */
  HealthCheckPassed?: boolean;
  /** 上次健康检查返回的错误信息，仅在HealthCheckPassed为false时有效。 NotChecked 未执行检查， Unknown 未知错误, TopicNotImported 主题未导入, TopicNotExistsInSourceCluster 主题在源集群中不存在, TopicNotExistsInTargetCluster 主题在目标集群中不存在, ConsumerConnectedOnTarget 目标集群上存在消费者连接, SourceTopicHasNewMessagesIn5Minutes 源集群主题前5分钟内有新消息写入, TargetTopicHasNewMessagesIn5Minutes 目标集群主题前5分钟内有新消息写入, SourceTopicHasNoMessagesIn5Minutes 源集群前5分钟内没有新消息写入, TargetTopicHasNoMessagesIn5Minutes 源集群前5分钟内没有新消息写入, ConsumerGroupCountNotMatch 订阅组数量不一致, SourceTopicHasUnconsumedMessages 源集群主题存在未消费消息, */
  HealthCheckError?: string;
  /** 命名空间，仅4.x集群有效 */
  Namespace?: string;
  /** 4.x的命名空间 */
  NamespaceV4?: string | null;
  /** 4.x的主题名称 */
  TopicNameV4?: string | null;
  /** 4.x的完整命名空间 */
  FullNamespaceV4?: string | null;
  /** 上次健康检查返回的错误列表 */
  HealthCheckErrorList?: string[];
}

/** 迁移任务信息 */
declare interface MigrationTaskItem {
  /** 任务ID */
  TaskId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 0 - 未指定（存量）1 - 元数据导入 */
  Type?: number;
  /** 主题总数 */
  TopicNum?: number;
  /** 消费组总数 */
  GroupNum?: number;
  /** 任务状态： 0，迁移中 1，迁移成功 2，迁移完成，只有部分数据完成迁移 */
  Status?: number;
  /** 创建时间 */
  CreateTime?: number;
}

/** 价格标签信息，一个完整的价格标签包含计价类别和计费项标签。 */
declare interface PriceTag {
  /** 计价名称（枚举值：tps：TPS基础价；stepTps：TPS步长） */
  Name?: string;
  /** 计费项对应的步长数 */
  Step?: number | null;
}

/** 生产者信息 */
declare interface ProducerInfo {
  /** 客户端ID */
  ClientId?: string | null;
  /** 客户端IP */
  ClientIp?: string | null;
  /** 客户端语言 - JAVA((byte) 0)- CPP((byte) 1) - DOTNET((byte) 2) - PYTHON((byte) 3)- DELPHI((byte) 4)- ERLANG((byte) 5)- RUBY((byte) 6)- OTHER((byte) 7)- HTTP((byte) 8)- GO((byte) 9)- PHP((byte) 10)- OMS((byte) 11) */
  Language?: string | null;
  /** 客户端版本 */
  Version?: string | null;
  /** 最后生产时间，**Unix时间戳（秒）** */
  LastUpdateTimestamp?: number | null;
  /** 生产者客户端协议类型，枚举如下：- grpc：GRpc协议- remoting：Remoting协议- http：HTTP协议 */
  ChannelProtocol?: string | null;
}

/** 商品售卖信息 */
declare interface ProductSKU {
  /** 产品类型，EXPERIMENT，体验版BASIC，基础版PRO，专业版PLATINUM，铂金版 */
  InstanceType?: string;
  /** 规格代码 */
  SkuCode?: string;
  /** TPS上限 */
  TpsLimit?: number;
  /** 弹性TPS上限 */
  ScaledTpsLimit?: number;
  /** 主题数量上限默认值 */
  TopicNumLimit?: number;
  /** 消费组数量上限 */
  GroupNumLimit?: number;
  /** 默认消息保留时间，小时为单位 */
  DefaultRetention?: number;
  /** 可调整消息保留时间上限，小时为单位 */
  RetentionUpperLimit?: number;
  /** 可调整消息保留时间下限，小时为单位 */
  RetentionLowerLimit?: number;
  /** 延时消息最大时长，小时为单位 */
  MaxMessageDelay?: number;
  /** 是否可购买 */
  OnSale?: boolean;
  /** 计费项信息 */
  PriceTags?: PriceTag[];
  /** 主题数量上限默认最大值 */
  TopicNumUpperLimit?: number;
}

/** 批量写入路由配置的单条失败项 */
declare interface PutConsumerRouteConfigFailure {
  /** 失败项标识 */
  Key?: ConsumerRouteKey | null;
  /** 错误信息 */
  Error?: ErrorInfo | null;
}

/** 批量写入路由配置的单个配置项 */
declare interface PutConsumerRouteConfigItem {
  /** Topic 名称 */
  Topic?: string | null;
  /** 消费组名称 */
  Group?: string | null;
  /** 路由规则列表 */
  Rules?: RouteRule[] | null;
}

/** Topic&Group粒度鉴权下，权限明细 */
declare interface ResourcePermVo {
  /** 是否有消息的读权限 */
  PermRead?: boolean | null;
  /** 是否有消息的写权限 */
  PermWrite?: boolean | null;
}

/** 重试策略 */
declare interface RetryPolicy {
  /** 重试策略类型，枚举值如下：- EXPONENTIAL：固定间隔- CUSTOMIZED：阶梯退避 */
  PolicyType: string;
  /** 固定重试间隔，仅在重试策略为固定间隔时生效 */
  RetryInterval?: number;
}

/** 角色信息 */
declare interface RoleItem {
  /** 角色名称 */
  RoleName: string;
  /** 是否开启消费 */
  PermRead: boolean;
  /** 是否开启生产 */
  PermWrite: boolean;
  /** Access Key */
  AccessKey?: string;
  /** Secret Key */
  SecretKey?: string;
  /** 备注信息 */
  Remark?: string;
  /** 角色的创建时间，Unix时间戳（毫秒） */
  CreatedTime?: number;
  /** 角色的更新时间，Unix时间戳（毫秒） */
  ModifiedTime?: number;
  /** 权限类型，默认按集群授权（Cluster：集群级别；TopicAndGroup：主题&amp;消费组级别） */
  PermType?: string;
  /** Topic和Group维度权限配置 */
  DetailedRolePerms?: DetailedRolePerm[] | null;
  /** 此角色对相关Topic的权限明细 */
  TopicPerm?: ResourcePermVo | null;
  /** 此角色对相关ConsumeGroup的权限明细 */
  GroupPerm?: ResourcePermVo | null;
}

/** 消费组路由规格 */
declare interface RouteRule {
  /** 路由匹配条件 */
  MatchCondition?: string;
  /** 标签 */
  TargetConsumerLabel?: string;
}

/** 路由规则版本 */
declare interface RouteRuleVersion {
  /** 版本号 */
  Version?: number;
  /** 切流时间戳单位：毫秒（ms） */
  CutTimestamp?: number;
  /** 更新时间戳单位：毫秒（ms） */
  UpdatedAt?: number;
  /** 路由规则列表 */
  Rules?: RouteRule[];
}

/** 平滑迁移任务 */
declare interface SmoothMigrationTaskItem {
  /** 任务ID */
  TaskId?: string | null;
  /** 任务名称 */
  TaskName?: string | null;
  /** 源集群名称 */
  SourceClusterName?: string | null;
  /** 目标集群实例ID */
  InstanceId?: string | null;
  /** 网络连接类型， PUBLIC 公网 VPC 私有网络 OTHER 其他 */
  ConnectionType?: string | null;
  /** 源集群NameServer地址 */
  SourceNameServer?: string | null;
  /** 任务状态:Configuration 迁移配置,SourceConnecting 连接源集群中, MetaDataImport 元数据导入,EndpointSetup 切换接入点,ServiceMigration 切流中,Completed 已完成,Cancelled 已取消 */
  TaskStatus?: string | null;
  /** 目标集群实例版本，4 表示4.x版本5 表示5.x版本 */
  InstanceVersion?: string | null;
}

/** 消费组配置信息 */
declare interface SourceClusterGroupConfig {
  /** 消费组名称，可在[DescribeSourceClusterGroupList](https://cloud.tencent.com/document/api/1493/118006)接口返回的[SourceClusterGroupConfig](https://cloud.tencent.com/document/api/1493/96031)数据中获取。 */
  GroupName: string | null;
  /** 备注信息 */
  Remark?: string | null;
  /** 是否已导入，作为入参时无效 */
  Imported?: boolean | null;
  /** 命名空间，仅4.x集群有效 */
  Namespace?: string | null;
  /** 导入状态Unknown 未知Success 成功Failure 失败AlreadyExists 已存在仅作为出参时使用 */
  ImportStatus?: string | null;
  /** 4.x的命名空间，出参使用 */
  NamespaceV4?: string | null;
  /** 4.x的消费组名，出参使用 */
  GroupNameV4?: string | null;
  /** 4.x的完整命名空间，出参使用 */
  FullNamespaceV4?: string | null;
  /** 是否为顺序投递，5.0有效 */
  ConsumeMessageOrderly?: boolean | null;
}

/** 源集群主题配置 */
declare interface SourceClusterTopicConfig {
  /** 主题名称，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicName: string;
  /** 主题类型，5.x版本UNSPECIFIED 未指定NORMAL 普通消息FIFO 顺序消息DELAY 延迟消息TRANSACTION 事务消息4.x版本Normal 普通消息PartitionedOrder 分区顺序消息Transaction 事务消息DelayScheduled 延时消息 */
  TopicType: string;
  /** 队列数 */
  QueueNum: number;
  /** 备注信息 */
  Remark?: string;
  /** 是否已导入，作为入参时无效 */
  Imported?: boolean;
  /** 命名空间，仅4.x集群有效 */
  Namespace?: string;
  /** 导入状态，Unknown 未知，AlreadyExists 已存在，Success 成功，Failure 失败仅作为出参可用 */
  ImportStatus?: string;
  /** 4.x的命名空间，出参使用 */
  NamespaceV4?: string;
  /** 4.x的主题名，出参使用 */
  TopicNameV4?: string;
  /** 4.x的完整命名空间，出参使用 */
  FullNamespaceV4?: string;
}

/** 主题与消费组的订阅关系数据 */
declare interface SubscriptionData {
  /** 实例ID */
  InstanceId?: string | null;
  /** 主题名称 */
  Topic?: string | null;
  /** 主题类型 */
  TopicType?: string | null;
  /** 单个节点上主题队列数 */
  TopicQueueNum?: number | null;
  /** 消费组名称 */
  ConsumerGroup?: string | null;
  /** 是否在线 */
  IsOnline?: boolean | null;
  /** 消费类型，枚举值如下：- PULL：PULL 消费类型- PUSH：PUSH 消费类型- POP：POP 消费类型 */
  ConsumeType?: string | null;
  /** 订阅规则 */
  SubString?: string | null;
  /** 过滤类型 */
  ExpressionType?: string | null;
  /** 订阅一致性，枚举如下：- 0: 订阅一致- 1: 订阅不一致 */
  Consistency?: number | null;
  /** 消费堆积 */
  ConsumerLag?: number | null;
  /** 最后消费进度更新时间，**Unix时间戳（毫秒）** */
  LastUpdateTime?: number | null;
  /** 最大重试次数 */
  MaxRetryTimes?: number | null;
  /** 是否顺序消费 */
  ConsumeMessageOrderly?: boolean | null;
  /** 消费模式: BROADCASTING 广播模式;CLUSTERING 集群模式; */
  MessageModel?: string | null;
  /** 订阅不一致的客户端列表 */
  ClientSubscriptionInfos?: ClientSubscriptionInfo[] | null;
}

/** 标签数据 */
declare interface Tag {
  /** 标签名称 */
  TagKey: string | null;
  /** 标签值 */
  TagValue: string | null;
}

/** 标签过滤器 */
declare interface TagFilter {
  /** 标签键名称 */
  TagKey: string;
  /** 标签值列表 */
  TagValues: string[];
}

/** 主题消费进度 */
declare interface TopicConsumeStats {
  /** 主题名称 */
  Topic?: string;
  /** 主题类型，枚举值如下：- UNSPECIFIED：未指定- NORMAL：普通消息- FIFO：顺序消息- DELAY：延时消息- TRANSACTION：事务消息 */
  TopicType?: string;
  /** 单节点主题队列数量 */
  QueueNum?: number;
  /** 消费堆积 */
  ConsumerLag?: number;
  /** 订阅规则，`*`表示订阅全部TAG */
  SubString?: string;
  /** 最后消费进度更新时间，**Unix时间戳（毫秒）** */
  LastUpdateTime?: number;
}

/** 列表上的主题信息 */
declare interface TopicItem {
  /** 实例ID */
  InstanceId?: string;
  /** 主题名称 */
  Topic?: string;
  /** 主题类型NORMAL:普通消息,FIFO:顺序消息,DELAY:延时消息,TRANSACTION:事务消息 */
  TopicType?: string;
  /** 队列数量 */
  QueueNum?: number;
  /** 备注信息 */
  Remark?: string;
  /** 4.x的集群id */
  ClusterIdV4?: string | null;
  /** 4.x的命名空间 */
  NamespaceV4?: string | null;
  /** 4.x的主题名称 */
  TopicV4?: string | null;
  /** 4.x的完整命名空间 */
  FullNamespaceV4?: string | null;
  /** 消息保留时长 */
  MsgTTL?: number;
  /** 绑定的标签列表 */
  TagList?: Tag[];
  /** LITE 类型 Topic 专用：是否开启自动过期删除 */
  AutoExpireDelete?: boolean | null;
  /** LITE 类型 Topic 专用：自动过期时间单位：分钟 */
  AutoExpireTime?: number | null;
  /** 主题创建时间单位：毫秒 */
  CreateTime?: number | null;
  /** 主题更新时间单位：毫秒 */
  UpdateTime?: number | null;
}

/** 迁移主题修改状态后的结果 */
declare interface TopicStageChangeResult {
  /** 主题名称 */
  TopicName?: string;
  /** 是否成功 */
  Success?: boolean;
  /** 命名空间，仅4.x有效 */
  Namespace?: string;
}

/** 主题队列级别的消费详情 */
declare interface TopicStatsDetail {
  /** Broker节点名称 */
  BrokerName?: string | null;
  /** 队列编号 */
  QueueId?: number | null;
  /** 生产消息位点 */
  BrokerOffset?: number | null;
  /** 最新消费位点 */
  CommitOffset?: number | null;
  /** 堆积总数单位：条 */
  MessageCount?: number | null;
  /** 最后消费时间单位：毫秒 */
  LastUpdateTimestamp?: number | null;
}

/** VPC信息 */
declare interface VpcInfo {
  /** VPC ID */
  VpcId: string;
  /** 子网ID */
  SubnetId: string;
}

/** proxy调度时各个可用区有无调度任务 */
declare interface ZoneScheduledItem {
  /** 可用区ID */
  ZoneId?: string;
  /** 有剔除的调度任务且没有切回的可用区时，该值为true，反之为false */
  NodePermWipeFlag?: boolean;
}

declare interface ChangeMigratingTopicToNextStageRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 主题名称列表，主题名称可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicNameList: string[];
  /** 命名空间列表，仅4.x集群有效，与TopicNameList一一对应，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  NamespaceList?: string[];
}

declare interface ChangeMigratingTopicToNextStageResponse {
  /** 迁移主题状态修改的结果列表 */
  Results?: TopicStageChangeResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConsumerGroupRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 最大重试次数，取值范围0～1000 */
  MaxRetryTimes: number;
  /** 是否开启消费 */
  ConsumeEnable: boolean;
  /** 顺序投递：true并发投递：false */
  ConsumeMessageOrderly: boolean;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 备注信息，最多 128 个字符 */
  Remark?: string;
  /** 标签列表 */
  TagList?: Tag[];
  /** 重试策略 */
  RetryPolicy?: RetryPolicy;
  /** 轻量主题 */
  LiteTopic?: string;
  /** 自定义死信 Topic非必选，死信消息默认投递到系统死信 Topic */
  DeadLetterTargetTopic?: string;
  /** 是否开启通配符订阅默认值：false */
  LiteSubWildcard?: boolean;
  /** 轻量消息的订阅模式枚举值：Shared： 共享模式Exclusive： 排他模式默认值：Shared */
  LiteSubModel?: string;
}

declare interface CreateConsumerGroupResponse {
  /** 集群ID */
  InstanceId?: string;
  /** 消费组名称 */
  ConsumerGroup?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConsumerLabelRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 标签 */
  Label: string;
  /** 消费组 */
  Group: string;
}

declare interface CreateConsumerLabelResponse {
  /** 实例 ID */
  InstanceId?: string;
  /** 消费组 */
  Group?: string;
  /** 标签 */
  Label?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConsumerLabelsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组标签列表入参限制：批量上限为 32 条 */
  Labels?: ConsumerLabelKey[];
}

declare interface CreateConsumerLabelsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 失败数量 */
  FailedCount?: number | null;
  /** 创建失败的消费组标签列表 */
  Failures?: ConsumerLabelFailure[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInstanceRequest {
  /** 实例类型，枚举值如下：- EXPERIMENT：体验版- BASIC：基础版- PRO：专业版- PLATINUM：铂金版 */
  InstanceType: string;
  /** 集群名称，不能为空， 3-64个字符，只能包含数字、字母、“-”和“_” */
  Name: string;
  /** 商品规格，从 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参获得。 */
  SkuCode: string;
  /** 集群绑定的VPC信息 */
  VpcList: VpcInfo[];
  /** 备注信息 */
  Remark?: string;
  /** 标签列表 */
  TagList?: Tag[];
  /** 是否开启公网，默认值为false表示不开启 */
  EnablePublic?: boolean;
  /** 公网是否按流量计费，默认值为false表示不按流量计费 */
  BillingFlow?: boolean;
  /** 公网带宽（单位：兆），默认值为0。如果开启公网，该字段必须为大于0的正整数 */
  Bandwidth?: number;
  /** 公网访问白名单，不填表示拒绝所有 IP 访问 */
  IpRules?: IpRule[];
  /** 消息保留时长（单位：小时），取值范围参考 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参：- 默认值：DefaultRetention 参数- 最小值：RetentionLowerLimit 参数- 最大值：RetentionUpperLimit 参数 */
  MessageRetention?: number;
  /** 付费模式（0: 后付费；1: 预付费），默认值为0 */
  PayMode?: number;
  /** 预付费集群是否自动续费（0: 不自动续费；1: 自动续费），默认值为0 */
  RenewFlag?: number;
  /** 预付费集群的购买时长（单位：月），取值范围为1～60，默认值为1 */
  TimeSpan?: number;
  /** 最大可创建主题数，从 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参：- 默认值和最小值：TopicNumLimit 参数- 最大值：TopicNumUpperLimit 参数 */
  MaxTopicNum?: number;
  /** 部署可用区列表，从 [DescribeZones](https://cloud.tencent.com/document/product/1596/77929) 接口返回中的 [ZoneInfo](https://cloud.tencent.com/document/api/1596/77932) 数据结构中获得。 */
  ZoneIds?: number[];
}

declare interface CreateInstanceResponse {
  /** 集群ID */
  InstanceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMigrationTaskRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 0 - 未指定（存量）1 - 元数据导入 */
  Type: number;
  /** 待导入的消费组列表 */
  Topics?: TopicItem[];
  /** 待导入的消费组列表 */
  Groups?: ConsumeGroupItem[];
  /** 待导入的角色列表 */
  Roles?: RoleItem[];
}

declare interface CreateMigrationTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRoleRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 角色名称，不能为空，只支持数字 大小写字母 分隔符("_","-")，不能超过 32 个字符 */
  Role: string;
  /** 是否开启生产权限 */
  PermWrite: boolean;
  /** 是否开启消费权限 */
  PermRead: boolean;
  /** 备注 */
  Remark: string;
  /** 权限类型，默认按集群授权（Cluster：集群级别；TopicAndGroup：主题&消费组级别） */
  PermType?: string;
  /** Topic&Group维度权限配置，权限类型为 TopicAndGroup 时必填 */
  DetailedPerms?: DetailedRolePerm[];
  /** AK、SK的生成方式，AUTO：后端自动生成，MANUAL：用户手动输入 */
  RoleGenerateMode?: string;
  /** 选择MANUAL模式下，需要手动输入AK值 */
  AccessKey?: string;
  /** 选择MANUAL模式下，需要手动输入SK值 */
  SecretKey?: string;
}

declare interface CreateRoleResponse {
  /** 角色名 */
  Role?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTopicRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 主题类型枚举值：NORMAL： 普通消息FIFO： 顺序消息DELAY： 延迟消息TRANSACTION： 事务消息LITE： 轻量消息PRIORITY： 优先级消息 */
  TopicType: string;
  /** 队列数量，取值范围3～16 */
  QueueNum?: number;
  /** 备注信息，最多 128 个字符 */
  Remark?: string;
  /** 消息保留时长（单位：小时） */
  MsgTTL?: number;
  /** 标签列表 */
  TagList?: Tag[];
  /** 是否过期自动删除（仅针对轻量主题类型） */
  AutoExpireDelete?: boolean;
  /** 过期时间，单位：秒（仅针对轻量主题类型） */
  AutoExpireTime?: number;
}

declare interface CreateTopicResponse {
  /** 集群ID */
  InstanceId?: string;
  /** 主题名 */
  Topic?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsumerGroupRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface DeleteConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsumerLabelRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
  /** 标签 */
  Label: string;
}

declare interface DeleteConsumerLabelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsumerLabelsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 批量删除的消费标签列表入参限制：批量上限为 32 条 */
  Labels?: ConsumerLabelKey[];
}

declare interface DeleteConsumerLabelsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 失败数量 */
  FailedCount?: number;
  /** 删除失败的消费组标签列表 */
  Failures?: ConsumerLabelFailure[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsumerRouteConfigRequest {
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
  /** 消费者标签传入 Label 表示只删除该标签路由，不传表示删除完整路由 */
  Label?: string;
}

declare interface DeleteConsumerRouteConfigResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConsumerRouteConfigsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 批量删除的消费组路由列表入参限制：批量上限为 32 条传入 Label 表示只删除该标签路由，不传表示删除完整路由 */
  Configs: ConsumerRouteLabelKey[];
}

declare interface DeleteConsumerRouteConfigsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 失败数量 */
  FailedCount?: number;
  /** 删除失败的消费者路由列表 */
  Failures?: DeleteConsumerRouteConfigFailure[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteInstanceRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
}

declare interface DeleteInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRoleRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 角色名称，从 [DescribeRoleList](https://cloud.tencent.com/document/api/1493/98862) 接口响应中的 [RoleItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Role: string;
}

declare interface DeleteRoleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSmoothMigrationTaskRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
}

declare interface DeleteSmoothMigrationTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTopicRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
}

declare interface DeleteTopicResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerClientListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
}

declare interface DescribeConsumerClientListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消费客户端 */
  Data?: ConsumerClient[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerClientRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 客户端ID，从 DescribeConsumerClientList 接口中的 ConsumerClient 出参中获得。 */
  ClientId: string;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface DescribeConsumerClientResponse {
  /** 客户端详情 */
  Client?: ConsumerClient | null;
  /** 主题消费信息 */
  TopicList?: TopicConsumeStats[] | null;
  /** 订阅主题总数 */
  TopicTotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerGroupListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 标签过滤器 */
  TagFilters?: TagFilter[];
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 查询指定主题下的消费组 */
  FromTopic?: string;
  /** 按照指定字段排序，枚举值如下：- subscribeNum：订阅 Topic 个数 */
  SortedBy?: string;
  /** 按升序或降序排列，枚举值如下：- asc：升序- desc：降序 */
  SortOrder?: string;
}

declare interface DescribeConsumerGroupListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消费组列表 */
  Data?: ConsumeGroupItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerGroupRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface DescribeConsumerGroupResponse {
  /** 在线消费者数量 */
  ConsumerNum?: number;
  /** TPS */
  Tps?: number;
  /** 消息堆积数量 */
  ConsumerLag?: number;
  /** 消费类型，枚举值如下：PULL：PULL 消费类型PUSH：PUSH 消费类型POP：POP 消费类型 */
  ConsumeType?: string;
  /** 创建时间，Unix时间戳（毫秒） */
  CreatedTime?: number;
  /** 顺序投递：true并发投递：false */
  ConsumeMessageOrderly?: boolean;
  /** 是否开启消费 */
  ConsumeEnable?: boolean;
  /** 最大重试次数 */
  MaxRetryTimes?: number;
  /** 备注 */
  Remark?: string;
  /** 消费模式：BROADCASTING 广播模式CLUSTERING 集群模式 */
  MessageModel?: string;
  /** 重试策略 */
  RetryPolicy?: RetryPolicy;
  /** 消费模式枚举值：CLUSTERING： 集群/广播消费LITE： LiteTopic消费默认值：CLUSTERING */
  ConsumeModel?: string;
  /** 订阅的轻量主题（仅适用于轻量消费模式） */
  LiteTopic?: string | null;
  /** 自定义死信Topic */
  DeadLetterTargetTopic?: string | null;
  /** 资源更新时间单位：毫秒 */
  UpdateTime?: number | null;
  /** 是否开启通配符订阅默认值：false */
  LiteSubWildcard?: boolean | null;
  /** 轻量消息的订阅模式枚举值：Shared： 共享模式Exclusive： 排他模式默认值：Shared */
  LiteSubModel?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerLabelListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
}

declare interface DescribeConsumerLabelListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 标签列表 */
  Labels?: ConsumerLabel[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerLabelListsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组名称列表入参限制：批量上限为 32 条 */
  Groups: string[];
}

declare interface DescribeConsumerLabelListsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消费者标签列表 */
  Results?: ConsumerLabelList[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerLabelRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
  /** 标签 */
  Label: string;
}

declare interface DescribeConsumerLabelResponse {
  /** 标签详情 */
  Label?: ConsumerLabel;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerLabelRoutesRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 批量查询的消费者标签列表入参限制：批量上限为 32 条 */
  Labels: ConsumerLabelKey[];
}

declare interface DescribeConsumerLabelRoutesResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消费者标签绑定的路由 */
  Results?: ConsumerLabelRoute[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerLagRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 命名空间，4.x集群必填，从 [DescribeRocketMQNamespaces](https://cloud.tencent.com/document/api/1179/63419) 接口返回的 [RocketMQNamespace](https://cloud.tencent.com/document/api/1179/46089) 或控制台获得。 */
  Namespace?: string;
  /** 订阅主题，不为空则查询订阅了该主题的消费组的堆积，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  SubscribeTopic?: string;
}

declare interface DescribeConsumerLagResponse {
  /** 堆积数 */
  ConsumerLag?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerRouteConfigRequest {
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
}

declare interface DescribeConsumerRouteConfigResponse {
  /** 版本号 */
  Version?: number;
  /** 路由规格 */
  Rules?: RouteRule[];
  /** 切流时间戳 */
  CutTimestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerRouteConfigsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 批量查询的路由配置列表入参限制：批量上限为 32 条 */
  Configs: ConsumerRouteKey[];
}

declare interface DescribeConsumerRouteConfigsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 路由配置列表 */
  Results?: DescribeConsumerRouteConfigItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerRouteVersionListRequest {
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
}

declare interface DescribeConsumerRouteVersionListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 版本列表 */
  Versions?: RouteRuleVersion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFusionInstanceListRequest {
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 标签过滤器 */
  TagFilters?: TagFilter[];
}

declare interface DescribeFusionInstanceListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 实例列表 */
  Data?: FusionInstanceItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceListRequest {
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 标签过滤器 */
  TagFilters?: TagFilter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
}

declare interface DescribeInstanceListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 实例列表 */
  Data?: InstanceItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
}

declare interface DescribeInstanceResponse {
  /** 实例类型，EXPERIMENT 体验版BASIC 基础版PRO 专业版PLATINUM 铂金版 */
  InstanceType?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 实例名称 */
  InstanceName?: string;
  /** 主题数量 */
  TopicNum?: number;
  /** 实例最大主题数量 */
  TopicNumLimit?: number;
  /** 消费组数量 */
  GroupNum?: number;
  /** 实例最大消费组数量 */
  GroupNumLimit?: number;
  /** 消息保留时间，小时为单位 */
  MessageRetention?: number;
  /** 最大可调整消息保留时间，小时为单位 */
  RetentionUpperLimit?: number;
  /** 最小可调整消息保留时间，小时为单位 */
  RetentionLowerLimit?: number;
  /** TPS限流值 */
  TpsLimit?: number;
  /** 弹性TPS限流值 */
  ScaledTpsLimit?: number;
  /** 延迟消息最长时间，小时为单位 */
  MaxMessageDelay?: number;
  /** 创建时间，**Unix时间戳（毫秒）** */
  CreatedTime?: number;
  /** 消息发送接收比例 */
  SendReceiveRatio?: number;
  /** 标签 */
  TagList?: Tag[] | null;
  /** 接入点列表 */
  EndpointList?: Endpoint[] | null;
  /** 主题队列数上限 */
  TopicQueueNumUpperLimit?: number;
  /** 主题队列数下限 */
  TopicQueueNumLowerLimit?: number;
  /** 备注信息 */
  Remark?: string;
  /** 实例状态，枚举值如下：- RUNNING：运行中- ABNORMAL：异常- OVERDUE：隔离中- DESTROYED：已销毁- CREATING：创建中- MODIFYING：变配中- CREATE_FAILURE：创建失败- MODIFY_FAILURE：变配失败- DELETING：删除中 */
  InstanceStatus?: string;
  /** 实例规格 */
  SkuCode?: string;
  /** 计费模式，枚举值如下：- POSTPAID：后付费按量计费- PREPAID：预付费包年包月 */
  PayMode?: string;
  /** 是否开启弹性TPS */
  ScaledTpsEnabled?: boolean;
  /** 预付费集群是否自动续费，枚举值如下：- 0: 不自动续费- 1: 自动续费 */
  RenewFlag?: number;
  /** 到期时间，**Unix时间戳（毫秒）** */
  ExpiryTime?: number;
  /** 角色数量限制 */
  RoleNumLimit?: number;
  /** 是否开启 ACL */
  AclEnabled?: boolean | null;
  /** topic个数免费额度 */
  TopicNumLowerLimit?: number | null;
  /** 最大可设置的topic个数 */
  TopicNumUpperLimit?: number | null;
  /** 所属可用区列表，参考 [DescribeZones](https://cloud.tencent.com/document/product/1596/77929) 接口返回中的 [ZoneInfo](https://cloud.tencent.com/document/api/1596/77932) 数据结构。 */
  ZoneIds?: number[];
  /** proxy节点数量 */
  NodeCount?: number | null;
  /** proxy调度详情 */
  ZoneScheduledList?: ZoneScheduledItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMessageListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 要查询消息的开始时间，**Unix时间戳（毫秒）** */
  StartTime: number;
  /** 要查询消息的结束时间，**Unix时间戳（毫秒）** */
  EndTime: number;
  /** 一次查询标识。第一次查询可传空字符串，当查询结果涉及分页，请求下一页数据时该入参的值取上一次请求响应中的出参TaskRequestId 值即可。 */
  TaskRequestId: string;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 消息 ID，从 [DescribeMessageList](https://cloud.tencent.com/document/api/1493/114593) 接口返回的 [MessageItem](https://cloud.tencent.com/document/api/1493/96031) 或业务日志中获得。 */
  MsgId?: string;
  /** 消息 Key，从 [DescribeMessageList](https://cloud.tencent.com/document/api/1493/114593) 接口返回的 [MessageItem](https://cloud.tencent.com/document/api/1493/96031) 或业务日志中获得。 */
  MsgKey?: string;
  /** 查询最近N条消息 最大不超过1024，默认-1为其他查询条件 */
  RecentMessageNum?: number;
  /** 是否查询死信消息，默认为false */
  QueryDeadLetterMessage?: boolean;
  /** 消息 Tag，从 [DescribeMessageList](https://cloud.tencent.com/document/api/1493/114593) 接口返回的 [MessageItem](https://cloud.tencent.com/document/api/1493/96031) 或业务日志中获得。 */
  Tag?: string;
  /** 轻量主题 */
  LiteTopic?: string;
}

declare interface DescribeMessageListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消息记录列表 */
  Data?: MessageItem[] | null;
  /** 一次查询ID */
  TaskRequestId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMessageRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 消息 ID，从 DescribeMessageList 接口或业务日志中获得。 */
  MsgId: string;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 是否是死信消息，默认为false */
  QueryDeadLetterMessage?: boolean;
  /** 是否是延时消息，默认为false */
  QueryDelayMessage?: boolean;
}

declare interface DescribeMessageResponse {
  /** 消息体 */
  Body?: string;
  /** 详情参数 */
  Properties?: string;
  /** 生产时间 */
  ProduceTime?: string;
  /** 消息ID */
  MessageId?: string | null;
  /** 生产者地址 */
  ProducerAddr?: string;
  /** 消息消费情况列表 */
  MessageTracks?: MessageTrackItem[] | null;
  /** 主题名称 */
  ShowTopicName?: string;
  /** 轻量主题名称 */
  LiteTopic?: string;
  /** 消息消费情况列表总条数 */
  MessageTracksCount?: number | null;
  /** 5.x 时间轮定时消息状态，仅在查询定时消息（命中 RMQ_SYS_WHEEL_TIMER）时返回。枚举值：PENDING（未到期）、DELIVERED（已到期投递）、RECALLED（已撤回）、NOT_FOUND（消息不存在）、UNSUPPORTED（该消息类型不支持状态查询，如 4.x DelayLevel 延迟消息）。 */
  DelayMessageStatus?: string | null;
  /** 同 UniqKey/MsgId 命中的消息总条数，为 0 时表示没有重复消息 */
  DuplicateMessagesCount?: number | null;
  /** 同 UniqKey/MsgId 命中的其它消息列表 */
  DuplicateMessages?: DuplicateMessageItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMessageTraceRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 消息 ID，从 DescribeMessageList 接口返回的 MessageItem 或业务日志中获得。 */
  MsgId: string;
  /** 是否是死信消息，默认为false */
  QueryDeadLetterMessage?: boolean;
  /** 是否是延时消息，默认为false */
  QueryDelayMessage?: boolean;
  /** 是否为重试消息 */
  QueryRetryMessage?: boolean;
  /** 查询重试消息时，需要指定具体的消费组名称 */
  GroupId?: string;
}

declare interface DescribeMessageTraceResponse {
  /** 主题名称 */
  ShowTopicName?: string;
  /** 轻量主题名称 */
  LiteTopic?: string;
  /** 轨迹详情 */
  Data?: MessageTraceItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMigratingGroupStatsRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 消费组名称，可在[DescribeSourceClusterGroupList](https://cloud.tencent.com/document/api/1493/118006)接口返回的[SourceClusterGroupConfig](https://cloud.tencent.com/document/api/1493/96031)或控制台中获取。 */
  GroupName: string;
  /** 命名空间，仅迁移至4.x集群有效，可在[DescribeSourceClusterGroupList](https://cloud.tencent.com/document/api/1493/118006)接口返回的[SourceClusterGroupConfig](https://cloud.tencent.com/document/api/1493/96031)或控制台中获取。 */
  Namespace?: string;
}

declare interface DescribeMigratingGroupStatsResponse {
  /** 源集群消费组堆积 */
  SourceConsumeLag?: number;
  /** 目标集群消费组堆积 */
  TargetConsumeLag?: number;
  /** 源集群连接客户端列表 */
  SourceConsumerClients?: ConsumerClient[];
  /** 目标集群连接客户端列表 */
  TargetConsumerClients?: ConsumerClient[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMigratingTopicListRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
}

declare interface DescribeMigratingTopicListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 主题列表 */
  MigrateTopics?: MigratingTopic[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMigratingTopicStatsRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 主题名称，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicName: string;
  /** 命名空间，仅迁移至4.x集群有效，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  Namespace?: string;
}

declare interface DescribeMigratingTopicStatsResponse {
  /** 源集群的消费者数量 */
  SourceClusterConsumerCount?: number;
  /** 目标集群的消费者数量 */
  TargetClusterConsumerCount?: number;
  /** 源集群消费组列表 */
  SourceClusterConsumerGroups?: string[];
  /** 目标集群消费组列表 */
  TargetClusterConsumerGroups?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMigrationTaskListRequest {
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
}

declare interface DescribeMigrationTaskListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 迁移任务列表 */
  Tasks?: MigrationTaskItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProducerListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
}

declare interface DescribeProducerListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 生产者信息列表 */
  ProducerList?: ProducerInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProductSKUsRequest {
}

declare interface DescribeProductSKUsResponse {
  /** 商品配置信息 */
  Data?: ProductSKU[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRoleListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
}

declare interface DescribeRoleListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 角色信息列表 */
  Data?: RoleItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSmoothMigrationTaskListRequest {
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
}

declare interface DescribeSmoothMigrationTaskListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 任务列表 */
  Data?: SmoothMigrationTaskItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSourceClusterGroupListRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台上获得。 */
  TaskId: string;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
}

declare interface DescribeSourceClusterGroupListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 消费组配置列表 */
  Groups?: SourceClusterGroupConfig[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicListByGroupRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
}

declare interface DescribeTopicListByGroupResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 主题列表 */
  Data?: SubscriptionData[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicListRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 标签过滤器 */
  TagFilters?: TagFilter[];
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
  /** 按照消费组查询订阅的主题 */
  FromGroup?: string;
}

declare interface DescribeTopicListResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 主题列表 */
  Data?: TopicItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 过滤查询条件列表，请在引用此参数的API说明中了解使用方法。 */
  Filters?: Filter[];
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
}

declare interface DescribeTopicResponse {
  /** 实例ID */
  InstanceId?: string;
  /** 主题名称 */
  Topic?: string;
  /** 主题类型UNSPECIFIED:未指定,NORMAL:普通消息,FIFO:顺序消息,DELAY:延时消息,TRANSACTION:事务消息 */
  TopicType?: string;
  /** 队列数量 */
  QueueNum?: number;
  /** 备注 */
  Remark?: string;
  /** 创建时间，Unix时间戳（毫秒） */
  CreatedTime?: number;
  /** 最后写入时间，Unix时间戳（毫秒） */
  LastUpdateTime?: number;
  /** 订阅数量 */
  SubscriptionCount?: number;
  /** 订阅关系列表 */
  SubscriptionData?: SubscriptionData[];
  /** 消息保留时长，单位：小时 */
  MsgTTL?: number;
  /** 是否自动删除仅适用于轻量主题 */
  AutoExpireDelete?: boolean;
  /** 自动过期时间单位：分钟仅适用于轻量主题 */
  AutoExpireTime?: number;
  /** 主题的更新时间单位：毫秒 */
  UpdateTime?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicStatsRequest {
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组ID，可通过DescribeConsumerGroupList接口返回的ConsumerGroup字段或控制台查询 */
  GroupId: string;
  /** 查询起始位置，默认为0。 */
  Offset?: number;
  /** 查询结果限制数量，默认20。 */
  Limit?: number;
}

declare interface DescribeTopicStatsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 队列级别的消费详情 */
  Data?: TopicStatsDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DoHealthCheckOnMigratingTopicRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 主题名称，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicName: string;
  /** 是否忽略当前检查 */
  IgnoreCheck?: boolean;
  /** 命名空间，仅迁移至4.x集群有效，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  Namespace?: string;
}

declare interface DoHealthCheckOnMigratingTopicResponse {
  /** 是否通过 */
  Passed?: boolean;
  /** 健康检查返回的错误信息NotChecked 未执行检查， Unknown 未知错误, TopicNotImported 主题未导入,TopicNotExistsInSourceCluster 主题在源集群中不存在, TopicNotExistsInTargetCluster 主题在目标集群中不存在, ConsumerConnectedOnTarget 目标集群上存在消费者连接, SourceTopicHasNewMessagesIn5Minutes 源集群主题前5分钟内有新消息写入, TargetTopicHasNewMessagesIn5Minutes 目标集群主题前5分钟内有新消息写入, SourceTopicHasNoMessagesIn5Minutes 源集群前5分钟内没有新消息写入, TargetTopicHasNoMessagesIn5Minutes 源集群前5分钟内没有新消息写入, ConsumerGroupCountNotMatch 订阅组数量不一致, SourceTopicHasUnconsumedMessages 源集群主题存在未消费消息。 */
  Reason?: string | null;
  /** 健康检查返回的错误信息列表 */
  ReasonList?: string[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportSourceClusterConsumerGroupsRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 待导入的消费组列表 */
  GroupList: SourceClusterGroupConfig[];
}

declare interface ImportSourceClusterConsumerGroupsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportSourceClusterTopicsRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 待导入的主题列表 */
  TopicList: SourceClusterTopicConfig[];
}

declare interface ImportSourceClusterTopicsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyConsumerGroupRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 是否开启消费 */
  ConsumeEnable: boolean;
  /** 顺序投递：true并发投递：false */
  ConsumeMessageOrderly: boolean;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
  /** 最大重试次数，取值范围0～1000 */
  MaxRetryTimes?: number;
  /** 备注信息，最多 128 个字符 */
  Remark?: string;
  /** 重试策略 */
  RetryPolicy?: RetryPolicy;
  /** 自定义死信Topic */
  DeadLetterTargetTopic?: string;
}

declare interface ModifyConsumerGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceEndpointRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 接入点类型，PUBLIC 公网 */
  Type: string;
  /** 公网带宽，Mbps为单位 */
  Bandwidth?: number;
  /** 公网安全组信息 */
  IpRules?: IpRule[];
  /** 公网是否按流量计费 */
  BillingFlow?: boolean;
}

declare interface ModifyInstanceEndpointResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 实例名称，不能为空, 3-64个字符，只能包含数字、字母、“-”和“_” */
  Name?: string;
  /** 备注信息，最多 128 个字符 */
  Remark?: string;
  /** 消息发送和接收的比例 */
  SendReceiveRatio?: number;
  /** 商品规格，从 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参获得。 */
  SkuCode?: string;
  /** 消息保留时长（单位：小时），取值范围参考 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参：- 默认值：DefaultRetention 参数- 最小值：RetentionLowerLimit 参数- 最大值：RetentionUpperLimit 参数 */
  MessageRetention?: number;
  /** 是否开启弹性TPS */
  ScaledTpsEnabled?: boolean;
  /** 是否开启ACL */
  AclEnabled?: boolean;
  /** 最大可创建主题数，取值范围参考 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参：- 最小值和默认值：TopicNumLimit 参数- 最大值：TopicNumUpperLimit 参数 */
  MaxTopicNum?: number;
  /** 免费额度之外的主题个数，免费额度参考 [DescribeProductSKUs](https://cloud.tencent.com/document/api/1493/107676) 接口中的 [ProductSKU](https://cloud.tencent.com/document/api/1493/96031) 出参中的 TopicNumLimit 参数。 */
  ExtraTopicNum?: string;
  /** 是否开启删除保护 */
  EnableDeletionProtection?: boolean;
  /** 部署可用区列表 */
  ZoneIds?: string[];
}

declare interface ModifyInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRoleRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 角色名称，从 [DescribeRoleList](https://cloud.tencent.com/document/api/1493/98862) 接口中返回的 [RoleItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Role: string;
  /** 是否开启消费 */
  PermRead: boolean;
  /** 是否开启生产 */
  PermWrite: boolean;
  /** 权限类型，默认按集群授权（Cluster：集群维度；TopicAndGroup：主题和消费组维度） */
  PermType?: string;
  /** 备注 */
  Remark?: string;
  /** Topic&Group维度权限配置，权限类型为 TopicAndGroup 时必填 */
  DetailedPerms?: DetailedRolePerm[];
}

declare interface ModifyRoleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTopicRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 队列数量，取值范围3～16 */
  QueueNum?: number;
  /** 备注信息，最多 128 个字符 */
  Remark?: string;
  /** 消息保留时长（单位：小时） */
  MsgTTL?: number;
  /** 是否过期自动删除（仅针对轻量主题类型） */
  AutoExpireDelete?: boolean;
  /** 过期时间（仅针对轻量主题类型）取值范围：[30, 720]单位：分钟 */
  AutoExpireTime?: number;
}

declare interface ModifyTopicResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PutConsumerRouteConfigRequest {
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 消费组 */
  Group: string;
  /** 路由规则覆盖式写入 */
  Rules: RouteRule[];
}

declare interface PutConsumerRouteConfigResponse {
  /** 实例 ID */
  InstanceId?: string;
  /** 主题 */
  Topic?: string;
  /** 消费组 */
  Group?: string;
  /** 版本号 */
  Version?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PutConsumerRouteConfigsRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 批量写入的消费者路由配置列表入参限制：批量上限为 32 条覆盖式写入 */
  Configs?: PutConsumerRouteConfigItem[];
}

declare interface PutConsumerRouteConfigsResponse {
  /** 查询总数 */
  TotalCount?: number;
  /** 失败数量 */
  FailedCount?: number;
  /** 写入失败的消费者路由配置列表 */
  Failures?: PutConsumerRouteConfigFailure[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RemoveMigratingTopicRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 主题名称，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicName: string;
  /** 命名空间，仅迁移至4.x集群有效，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  Namespace?: string;
}

declare interface RemoveMigratingTopicResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResendDeadLetterMessageRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 死信消息ID列表 */
  MessageIds: string[];
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface ResendDeadLetterMessageResponse {
  /** 重发消息结果 */
  ResendResult?: boolean | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResetConsumerGroupOffsetRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 重置位点的时间戳（单位：毫秒），指定为 -1 时表示重置到最新位点 */
  ResetTimestamp: number;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface ResetConsumerGroupOffsetResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RollbackMigratingTopicStageRequest {
  /** 任务ID，可在[DescribeSmoothMigrationTaskList](https://cloud.tencent.com/document/api/1493/119997)接口返回的[SmoothMigrationTaskItem](https://cloud.tencent.com/document/api/1493/96031)或控制台中获得。 */
  TaskId: string;
  /** 主题名称，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  TopicName: string;
  /** 命名空间，仅迁移至4.x集群有效，可在[DescribeMigratingTopicList](https://cloud.tencent.com/document/api/1493/118007)接口返回的[MigratingTopic](https://cloud.tencent.com/document/api/1493/96031)数据结构中获得。 */
  Namespace?: string;
}

declare interface RollbackMigratingTopicStageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SendMessageRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 消息内容 */
  MsgBody: string;
  /** 消息Key */
  MsgKey?: string;
  /** 消息Tag */
  MsgTag?: string;
  /** 轻量主题 */
  LiteTopic?: string;
  /** 指定队列优先级 */
  Priority?: number;
}

declare interface SendMessageResponse {
  /** 消息ID */
  MsgId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyMessageConsumptionRequest {
  /** 腾讯云 RocketMQ 实例 ID，从 [DescribeFusionInstanceList](https://cloud.tencent.com/document/api/1493/106745) 接口或控制台获得。 */
  InstanceId: string;
  /** 主题名称，从 [DescribeTopicList](https://cloud.tencent.com/document/api/1493/96030) 接口返回的 [TopicItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  Topic: string;
  /** 消息ID */
  MsgId: string;
  /** 客户端 ID，不指定该参数时消息将被发送到对应消费组内任意客户端 */
  ClientId?: string;
  /** 消费组名称，从 [DescribeConsumerGroupList](https://cloud.tencent.com/document/api/1493/101535) 接口返回的 [ConsumeGroupItem](https://cloud.tencent.com/document/api/1493/96031) 或控制台获得。 */
  ConsumerGroup?: string;
}

declare interface VerifyMessageConsumptionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Trocket 消息队列 RocketMQ 版} */
declare interface Trocket {
  (): Versions;
  /** 平滑迁移：修改迁移中的Topic状态进入下一步 {@link ChangeMigratingTopicToNextStageRequest} {@link ChangeMigratingTopicToNextStageResponse} */
  ChangeMigratingTopicToNextStage(data: ChangeMigratingTopicToNextStageRequest, config?: AxiosRequestConfig): AxiosPromise<ChangeMigratingTopicToNextStageResponse>;
  /** 创建消费组 {@link CreateConsumerGroupRequest} {@link CreateConsumerGroupResponse} */
  CreateConsumerGroup(data: CreateConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConsumerGroupResponse>;
  /** 创建消费组灰度标签 {@link CreateConsumerLabelRequest} {@link CreateConsumerLabelResponse} */
  CreateConsumerLabel(data: CreateConsumerLabelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConsumerLabelResponse>;
  /** 批量创建消费组灰度标签 {@link CreateConsumerLabelsRequest} {@link CreateConsumerLabelsResponse} */
  CreateConsumerLabels(data: CreateConsumerLabelsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConsumerLabelsResponse>;
  /** 创建集群 {@link CreateInstanceRequest} {@link CreateInstanceResponse} */
  CreateInstance(data: CreateInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInstanceResponse>;
  /** 创建元数据迁移上云任务 {@link CreateMigrationTaskRequest} {@link CreateMigrationTaskResponse} */
  CreateMigrationTask(data: CreateMigrationTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMigrationTaskResponse>;
  /** 创建角色 {@link CreateRoleRequest} {@link CreateRoleResponse} */
  CreateRole(data: CreateRoleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRoleResponse>;
  /** 创建主题 {@link CreateTopicRequest} {@link CreateTopicResponse} */
  CreateTopic(data: CreateTopicRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTopicResponse>;
  /** 删除消费组 {@link DeleteConsumerGroupRequest} {@link DeleteConsumerGroupResponse} */
  DeleteConsumerGroup(data: DeleteConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsumerGroupResponse>;
  /** 删除消费组灰度标签 {@link DeleteConsumerLabelRequest} {@link DeleteConsumerLabelResponse} */
  DeleteConsumerLabel(data: DeleteConsumerLabelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsumerLabelResponse>;
  /** 批量删除消费组灰度标签 {@link DeleteConsumerLabelsRequest} {@link DeleteConsumerLabelsResponse} */
  DeleteConsumerLabels(data: DeleteConsumerLabelsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsumerLabelsResponse>;
  /** 删除消费组灰度路由配置 {@link DeleteConsumerRouteConfigRequest} {@link DeleteConsumerRouteConfigResponse} */
  DeleteConsumerRouteConfig(data: DeleteConsumerRouteConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsumerRouteConfigResponse>;
  /** 批量删除消费组灰度路由配置 {@link DeleteConsumerRouteConfigsRequest} {@link DeleteConsumerRouteConfigsResponse} */
  DeleteConsumerRouteConfigs(data: DeleteConsumerRouteConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConsumerRouteConfigsResponse>;
  /** 删除集群 {@link DeleteInstanceRequest} {@link DeleteInstanceResponse} */
  DeleteInstance(data: DeleteInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteInstanceResponse>;
  /** 删除角色 {@link DeleteRoleRequest} {@link DeleteRoleResponse} */
  DeleteRole(data: DeleteRoleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRoleResponse>;
  /** 删除平滑迁移任务 {@link DeleteSmoothMigrationTaskRequest} {@link DeleteSmoothMigrationTaskResponse} */
  DeleteSmoothMigrationTask(data: DeleteSmoothMigrationTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSmoothMigrationTaskResponse>;
  /** 删除主题 {@link DeleteTopicRequest} {@link DeleteTopicResponse} */
  DeleteTopic(data: DeleteTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTopicResponse>;
  /** 查询消费者客户端详情 {@link DescribeConsumerClientRequest} {@link DescribeConsumerClientResponse} */
  DescribeConsumerClient(data: DescribeConsumerClientRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerClientResponse>;
  /** 查询消费组下的客户端连接列表 {@link DescribeConsumerClientListRequest} {@link DescribeConsumerClientListResponse} */
  DescribeConsumerClientList(data: DescribeConsumerClientListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerClientListResponse>;
  /** 查询消费组详情 {@link DescribeConsumerGroupRequest} {@link DescribeConsumerGroupResponse} */
  DescribeConsumerGroup(data: DescribeConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerGroupResponse>;
  /** 查询消费组列表 {@link DescribeConsumerGroupListRequest} {@link DescribeConsumerGroupListResponse} */
  DescribeConsumerGroupList(data: DescribeConsumerGroupListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerGroupListResponse>;
  /** 查询消费组某个灰度标签详情 {@link DescribeConsumerLabelRequest} {@link DescribeConsumerLabelResponse} */
  DescribeConsumerLabel(data: DescribeConsumerLabelRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerLabelResponse>;
  /** 查询消费组下全部灰度标签列表 {@link DescribeConsumerLabelListRequest} {@link DescribeConsumerLabelListResponse} */
  DescribeConsumerLabelList(data: DescribeConsumerLabelListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerLabelListResponse>;
  /** 批量查询消费组灰度标签列表 {@link DescribeConsumerLabelListsRequest} {@link DescribeConsumerLabelListsResponse} */
  DescribeConsumerLabelLists(data: DescribeConsumerLabelListsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerLabelListsResponse>;
  /** 批量查询消费组灰度标签路由 {@link DescribeConsumerLabelRoutesRequest} {@link DescribeConsumerLabelRoutesResponse} */
  DescribeConsumerLabelRoutes(data: DescribeConsumerLabelRoutesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerLabelRoutesResponse>;
  /** 查询指定消费组堆积数 {@link DescribeConsumerLagRequest} {@link DescribeConsumerLagResponse} */
  DescribeConsumerLag(data: DescribeConsumerLagRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerLagResponse>;
  /** 查询消费组当前生效的灰度路由配置 {@link DescribeConsumerRouteConfigRequest} {@link DescribeConsumerRouteConfigResponse} */
  DescribeConsumerRouteConfig(data: DescribeConsumerRouteConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerRouteConfigResponse>;
  /** 批量查询消费组灰度路由配置 {@link DescribeConsumerRouteConfigsRequest} {@link DescribeConsumerRouteConfigsResponse} */
  DescribeConsumerRouteConfigs(data: DescribeConsumerRouteConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerRouteConfigsResponse>;
  /** 查询消费组灰度路由配置版本列表 {@link DescribeConsumerRouteVersionListRequest} {@link DescribeConsumerRouteVersionListResponse} */
  DescribeConsumerRouteVersionList(data: DescribeConsumerRouteVersionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerRouteVersionListResponse>;
  /** 查询集群列表 {@link DescribeFusionInstanceListRequest} {@link DescribeFusionInstanceListResponse} */
  DescribeFusionInstanceList(data?: DescribeFusionInstanceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFusionInstanceListResponse>;
  /** 查询集群信息 {@link DescribeInstanceRequest} {@link DescribeInstanceResponse} */
  DescribeInstance(data: DescribeInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceResponse>;
  /** 查询 5.X 集群列表 {@link DescribeInstanceListRequest} {@link DescribeInstanceListResponse} */
  DescribeInstanceList(data?: DescribeInstanceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceListResponse>;
  /** 查询消息详情 {@link DescribeMessageRequest} {@link DescribeMessageResponse} */
  DescribeMessage(data: DescribeMessageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMessageResponse>;
  /** 查询消息列表 {@link DescribeMessageListRequest} {@link DescribeMessageListResponse} */
  DescribeMessageList(data: DescribeMessageListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMessageListResponse>;
  /** 查询消息轨迹 {@link DescribeMessageTraceRequest} {@link DescribeMessageTraceResponse} */
  DescribeMessageTrace(data: DescribeMessageTraceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMessageTraceResponse>;
  /** 查看迁移消费组的实时数据 {@link DescribeMigratingGroupStatsRequest} {@link DescribeMigratingGroupStatsResponse} */
  DescribeMigratingGroupStats(data: DescribeMigratingGroupStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMigratingGroupStatsResponse>;
  /** 平滑迁移：查询Topic迁移状态列表 {@link DescribeMigratingTopicListRequest} {@link DescribeMigratingTopicListResponse} */
  DescribeMigratingTopicList(data: DescribeMigratingTopicListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMigratingTopicListResponse>;
  /** 查询迁移主题的实时数据 {@link DescribeMigratingTopicStatsRequest} {@link DescribeMigratingTopicStatsResponse} */
  DescribeMigratingTopicStats(data: DescribeMigratingTopicStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMigratingTopicStatsResponse>;
  /** 获取数据迁移任务列表 {@link DescribeMigrationTaskListRequest} {@link DescribeMigrationTaskListResponse} */
  DescribeMigrationTaskList(data?: DescribeMigrationTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMigrationTaskListResponse>;
  /** 查询生产者信息列表 {@link DescribeProducerListRequest} {@link DescribeProducerListResponse} */
  DescribeProducerList(data: DescribeProducerListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProducerListResponse>;
  /** 查询产品售卖规格 {@link DescribeProductSKUsRequest} {@link DescribeProductSKUsResponse} */
  DescribeProductSKUs(data?: DescribeProductSKUsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProductSKUsResponse>;
  /** 查询角色列表 {@link DescribeRoleListRequest} {@link DescribeRoleListResponse} */
  DescribeRoleList(data: DescribeRoleListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRoleListResponse>;
  /** 查询平滑迁移任务列表 {@link DescribeSmoothMigrationTaskListRequest} {@link DescribeSmoothMigrationTaskListResponse} */
  DescribeSmoothMigrationTaskList(data?: DescribeSmoothMigrationTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSmoothMigrationTaskListResponse>;
  /** 平滑迁移：获取源集群的group列表 {@link DescribeSourceClusterGroupListRequest} {@link DescribeSourceClusterGroupListResponse} */
  DescribeSourceClusterGroupList(data: DescribeSourceClusterGroupListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSourceClusterGroupListResponse>;
  /** 查询主题详情 {@link DescribeTopicRequest} {@link DescribeTopicResponse} */
  DescribeTopic(data: DescribeTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicResponse>;
  /** 查询主题列表 {@link DescribeTopicListRequest} {@link DescribeTopicListResponse} */
  DescribeTopicList(data: DescribeTopicListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicListResponse>;
  /** 查询消费组订阅的主题列表 {@link DescribeTopicListByGroupRequest} {@link DescribeTopicListByGroupResponse} */
  DescribeTopicListByGroup(data: DescribeTopicListByGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicListByGroupResponse>;
  /** 查询主题队列级别的消费详情 {@link DescribeTopicStatsRequest} {@link DescribeTopicStatsResponse} */
  DescribeTopicStats(data: DescribeTopicStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicStatsResponse>;
  /** 迁移主题健康检查 {@link DoHealthCheckOnMigratingTopicRequest} {@link DoHealthCheckOnMigratingTopicResponse} */
  DoHealthCheckOnMigratingTopic(data: DoHealthCheckOnMigratingTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DoHealthCheckOnMigratingTopicResponse>;
  /** 平滑迁移任务导入 Group 元数据 {@link ImportSourceClusterConsumerGroupsRequest} {@link ImportSourceClusterConsumerGroupsResponse} */
  ImportSourceClusterConsumerGroups(data: ImportSourceClusterConsumerGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ImportSourceClusterConsumerGroupsResponse>;
  /** 平滑迁移任务导入 Topic 元数据 {@link ImportSourceClusterTopicsRequest} {@link ImportSourceClusterTopicsResponse} */
  ImportSourceClusterTopics(data: ImportSourceClusterTopicsRequest, config?: AxiosRequestConfig): AxiosPromise<ImportSourceClusterTopicsResponse>;
  /** 修改消费组属性 {@link ModifyConsumerGroupRequest} {@link ModifyConsumerGroupResponse} */
  ModifyConsumerGroup(data: ModifyConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyConsumerGroupResponse>;
  /** 修改集群属性 {@link ModifyInstanceRequest} {@link ModifyInstanceResponse} */
  ModifyInstance(data: ModifyInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceResponse>;
  /** 修改集群接入点 {@link ModifyInstanceEndpointRequest} {@link ModifyInstanceEndpointResponse} */
  ModifyInstanceEndpoint(data: ModifyInstanceEndpointRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceEndpointResponse>;
  /** 修改角色 {@link ModifyRoleRequest} {@link ModifyRoleResponse} */
  ModifyRole(data: ModifyRoleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRoleResponse>;
  /** 修改主题属性 {@link ModifyTopicRequest} {@link ModifyTopicResponse} */
  ModifyTopic(data: ModifyTopicRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTopicResponse>;
  /** 写入消费组灰度路由配置 {@link PutConsumerRouteConfigRequest} {@link PutConsumerRouteConfigResponse} */
  PutConsumerRouteConfig(data: PutConsumerRouteConfigRequest, config?: AxiosRequestConfig): AxiosPromise<PutConsumerRouteConfigResponse>;
  /** 批量写入消费组灰度路由配置 {@link PutConsumerRouteConfigsRequest} {@link PutConsumerRouteConfigsResponse} */
  PutConsumerRouteConfigs(data: PutConsumerRouteConfigsRequest, config?: AxiosRequestConfig): AxiosPromise<PutConsumerRouteConfigsResponse>;
  /** 移除正在平滑迁移的主题 {@link RemoveMigratingTopicRequest} {@link RemoveMigratingTopicResponse} */
  RemoveMigratingTopic(data: RemoveMigratingTopicRequest, config?: AxiosRequestConfig): AxiosPromise<RemoveMigratingTopicResponse>;
  /** 重新发送死信消息 {@link ResendDeadLetterMessageRequest} {@link ResendDeadLetterMessageResponse} */
  ResendDeadLetterMessage(data: ResendDeadLetterMessageRequest, config?: AxiosRequestConfig): AxiosPromise<ResendDeadLetterMessageResponse>;
  /** 重置消费位点 {@link ResetConsumerGroupOffsetRequest} {@link ResetConsumerGroupOffsetResponse} */
  ResetConsumerGroupOffset(data: ResetConsumerGroupOffsetRequest, config?: AxiosRequestConfig): AxiosPromise<ResetConsumerGroupOffsetResponse>;
  /** 回滚主题迁移进度至上一阶段 {@link RollbackMigratingTopicStageRequest} {@link RollbackMigratingTopicStageResponse} */
  RollbackMigratingTopicStage(data: RollbackMigratingTopicStageRequest, config?: AxiosRequestConfig): AxiosPromise<RollbackMigratingTopicStageResponse>;
  /** 发送消息 {@link SendMessageRequest} {@link SendMessageResponse} */
  SendMessage(data: SendMessageRequest, config?: AxiosRequestConfig): AxiosPromise<SendMessageResponse>;
  /** 消息消费验证 {@link VerifyMessageConsumptionRequest} {@link VerifyMessageConsumptionResponse} */
  VerifyMessageConsumption(data: VerifyMessageConsumptionRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyMessageConsumptionResponse>;
}

export declare type Versions = ["2023-03-08"];

export default Trocket;
