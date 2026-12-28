/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** ACL对象实体 */
declare interface Acl {
  /** Acl资源类型，（0:UNKNOWN，1:ANY，2:TOPIC，3:GROUP，4:CLUSTER，5:TRANSACTIONAL_ID）当前只有TOPIC， */
  ResourceType?: number;
  /** 资源名称，和resourceType相关如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称 */
  ResourceName?: string;
  /** 用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户 */
  Principal?: string;
  /** 默认\*,表示任何host都可以访问，当前ckafka不支持host为\*，但是后面开源kafka的产品化会直接支持 */
  Host?: string;
  /** Acl操作方式(0:UNKNOWN，1:ANY，2:ALL，3:READ，4:WRITE，5:CREATE，6:DELETE，7:ALTER，8:DESCRIBE，9:CLUSTER_ACTION，10:DESCRIBE_CONFIGS，11:ALTER_CONFIGS，12:IDEMPOTEN_WRITE) */
  Operation?: number;
  /** 权限类型(0:UNKNOWN，1:ANY，2:DENY，3:ALLOW) */
  PermissionType?: number;
}

/** AclRule列表接口出参 */
declare interface AclRule {
  /** ACL规则名 */
  RuleName?: string;
  /** ckafka集群实例Id */
  InstanceId?: string;
  /** ACL规则匹配类型，目前只支持前缀匹配，枚举值列表：PREFIXED */
  PatternType?: string;
  /** 表示前缀匹配的前缀的值 */
  Pattern?: string;
  /** Acl资源类型,目前只支持Topic,枚举值列表：Topic */
  ResourceType?: string;
  /** 该规则所包含的ACL信息 */
  AclList?: string;
  /** 规则所创建的时间 */
  CreateTimeStamp?: string;
  /** 预设ACL规则是否应用到新增的topic中 */
  IsApplied?: number;
  /** 规则更新时间 */
  UpdateTimeStamp?: string;
  /** 规则的备注 */
  Comment?: string;
  /** 其中一个显示的对应的TopicName */
  TopicName?: string;
  /** 应用该ACL规则的Topic数 */
  TopicCount?: number;
  /** patternType的中文显示 */
  PatternTypeTitle?: string;
}

/** 表示ACL 规则的四元组信息 */
declare interface AclRuleInfo {
  /** Acl操作方式，枚举值(所有操作: All, 读：Read，写：Write) */
  Operation: string;
  /** 权限类型，Deny：拒绝，Allow：允许。 */
  PermissionType: string;
  /** 表示任何host都可以访问 */
  Host: string;
  /** 用户，User:*表示任何user都可以访问，当前用户只能是用户列表中包含的用户。传入格式需要带【User:】前缀。例如用户A，传入为User:A。 */
  Principal: string;
}

/** AclRule列表接口返回结果 */
declare interface AclRuleResp {
  /** 总数据条数 */
  TotalCount?: number;
  /** AclRule列表 */
  AclRuleList?: AclRule[];
}

/** 数据处理-解析参数 */
declare interface AnalyseParam {
  /** 解析格式，JSON，DELIMITER分隔符，REGULAR正则提取，SOURCE处理上层所有结果 */
  Format: string;
  /** 分隔符、正则表达式 */
  Regex?: string;
  /** 需再次处理的KEY——模式 */
  InputValueType?: string;
  /** 需再次处理的KEY——KEY表达式 */
  InputValue?: string;
}

/** 存储着分配给该消费者的 partition 信息 */
declare interface Assignment {
  /** assingment版本信息 */
  Version?: number;
  /** topic信息列表 */
  Topics?: GroupInfoTopics[];
}

/** 批量解析 */
declare interface BatchAnalyseParam {
  /** ONE_BY_ONE单条输出，MERGE合并输出 */
  Format: string;
}

/** 批量发送消息内容 */
declare interface BatchContent {
  /** 发送的消息体 */
  Body: string;
  /** 发送消息的键名 */
  Key?: string;
}

/** 批量修改topic参数 */
declare interface BatchModifyTopicInfo {
  /** 主题名 */
  TopicName: string;
  /** 分区数 */
  PartitionNum?: number;
  /** 备注 */
  Note?: string;
  /** 副本数 */
  ReplicaNum?: number;
  /** 消息删除策略，可以选择delete 或者compact */
  CleanUpPolicy?: string;
  /** 当producer设置request.required.acks为-1时，min.insync.replicas指定replicas的最小数目 */
  MinInsyncReplicas?: number;
  /** 是否允许非ISR的副本成为Leader */
  UncleanLeaderElectionEnable?: boolean;
  /** topic维度的消息保留时间（毫秒）范围1 分钟到90 天 */
  RetentionMs?: number;
  /** topic维度的消息保留大小，单位为Byte，范围1 GB到1024 GB。 */
  RetentionBytes?: number;
  /** Segment分片滚动的时长（毫秒），范围1 天到90 天 */
  SegmentMs?: number;
  /** 批次的消息大小，范围1 KB到12 MB */
  MaxMessageBytes?: number;
  /** 消息保存的时间类型：CreateTime/LogAppendTime */
  LogMsgTimestampType?: string;
}

/** 批量修改topic属性结果 */
declare interface BatchModifyTopicResultDTO {
  /** ckafka集群实例Id */
  InstanceId?: string;
  /** 主题名 */
  TopicName?: string;
  /** 操作返回码 */
  ReturnCode?: string;
  /** 操作返回信息 */
  Message?: string;
}

/** 主题占用Broker磁盘大小 */
declare interface BrokerTopicData {
  /** 主题名称 */
  TopicName?: string;
  /** 主题Id */
  TopicId?: string;
  /** 主题占用Broker 容量大小，单位为Bytes。 */
  DataSize?: number;
}

/** broker维度topic 流量排行指标 */
declare interface BrokerTopicFlowData {
  /** 主题名 */
  TopicName?: string;
  /** 主题Id */
  TopicId?: string;
  /** Topic 流量(MB) */
  TopicTraffic?: string;
}

/** ClickHouse连接源参数 */
declare interface ClickHouseConnectParam {
  /** ClickHouse的连接port */
  Port: number;
  /** ClickHouse连接源的用户名 */
  UserName: string;
  /** ClickHouse连接源的密码 */
  Password: string;
  /** ClickHouse连接源的实例资源 */
  Resource: string;
  /** ClickHouse连接源是否为自建集群 */
  SelfBuilt: boolean;
  /** ClickHouse连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** ClickHouse连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean | null;
}

/** ClickHouse修改连接源参数 */
declare interface ClickHouseModifyConnectParam {
  /** ClickHouse连接源的实例资源【不支持修改】 */
  Resource: string;
  /** ClickHouse的连接port【不支持修改】 */
  Port?: number;
  /** ClickHouse连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** ClickHouse连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** ClickHouse连接源的用户名 */
  UserName?: string;
  /** ClickHouse连接源的密码 */
  Password?: string;
  /** ClickHouse连接源是否为自建集群【不支持修改】 */
  SelfBuilt?: boolean;
  /** 是否更新到关联的Datahub任务，默认为true */
  IsUpdate?: boolean;
}

/** ClickHouse类型入参 */
declare interface ClickHouseParam {
  /** ClickHouse的集群 */
  Cluster: string;
  /** ClickHouse的数据库名 */
  Database: string;
  /** ClickHouse的数据表名 */
  Table: string;
  /** ClickHouse的schema */
  Schema: ClickHouseSchema[];
  /** 实例资源 */
  Resource: string;
  /** ClickHouse的连接ip */
  Ip?: string;
  /** ClickHouse的连接port */
  Port?: number;
  /** ClickHouse的用户名 */
  UserName?: string;
  /** ClickHouse的密码 */
  Password?: string;
  /** 实例vip */
  ServiceVip?: string;
  /** 实例的vpcId */
  UniqVpcId?: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
  /** ClickHouse是否抛弃解析失败的消息，默认为true */
  DropInvalidMessage?: boolean;
  /** ClickHouse 类型，emr-clickhouse : "emr";cdw-clickhouse : "cdwch";自建 : "" */
  Type?: string;
  /** 当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效 */
  DropCls?: DropCls;
  /** 每批次投递到 ClickHouse 表消息数量，默认为 1000 条。提高该参数值，有利于减少往 ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。 */
  BatchSize?: number;
  /** 每次从 topic 中拉取消息大小，默认为 1MB，即至少要从 topic 中批量拉取 1MB 消息，才进行数据投递到 ClickHouse 操作。提高该参数值，有利于减少往 ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。 */
  ConsumerFetchMinBytes?: number;
  /** 每次从 topic 拉取消息最大等待时间，当超过当前最大等待时间时，即使没有拉取到 ConsumerFetchMinBytes 大小，也将进行 ClickHouse 投递操作。提高该参数值，有利于减少往 ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。 */
  ConsumerFetchMaxWaitMs?: number;
}

/** ClickHouse的Schema */
declare interface ClickHouseSchema {
  /** 表的列名 */
  ColumnName: string;
  /** 该列对应的jsonKey名 */
  JsonKey: string;
  /** 表列项的类型 */
  Type: string;
  /** 列项是否允许为空 */
  AllowNull: boolean;
}

/** Cls类型入参 */
declare interface ClsParam {
  /** 生产的信息是否为json格式 */
  DecodeJson: boolean;
  /** cls日志主题id */
  Resource: string;
  /** cls日志集id */
  LogSet?: string;
  /** 当DecodeJson为false时必填 */
  ContentKey?: string;
  /** 指定消息中的某字段内容作为cls日志的时间。字段内容格式需要是秒级时间戳 */
  TimeField?: string;
}

/** 集群信息实体 */
declare interface ClusterInfo {
  /** 集群Id */
  ClusterId?: number;
  /** 集群名称 */
  ClusterName?: string;
  /** 集群最大磁盘 单位GB */
  MaxDiskSize?: number;
  /** 集群最大带宽 单位MB/s */
  MaxBandWidth?: number;
  /** 集群当前可用磁盘 单位GB */
  AvailableDiskSize?: number;
  /** 集群当前可用带宽 单位MB/s */
  AvailableBandWidth?: number;
  /** 集群所属可用区，表明集群归属的可用区 */
  ZoneId?: number;
  /** 集群节点所在的可用区，若该集群为跨可用区集群，则包含该集群节点所在的多个可用区。 */
  ZoneIds?: number[];
}

/** 高级配置对象 */
declare interface Config {
  /** 消息保留时间，单位ms。 */
  Retention?: number;
  /** 最小同步复制数 */
  MinInsyncReplicas?: number | null;
  /** 日志清理模式，默认 delete。delete：日志按保存时间删除；compact：日志按 key 压缩；compact, delete：日志按 key 压缩且会保存时间删除。 */
  CleanUpPolicy?: string | null;
  /** Segment 分片滚动的时长，单位ms。 */
  SegmentMs?: number | null;
  /** 0表示 false。 1表示 true。 */
  UncleanLeaderElectionEnable?: number | null;
  /** Segment 分片滚动的字节数，单位bytes */
  SegmentBytes?: number | null;
  /** 最大消息字节数，单位bytes */
  MaxMessageBytes?: number | null;
  /** 消息保留文件大小，单位Bytes */
  RetentionBytes?: number | null;
  /** 消息保存的时间类型，CreateTime表示生产者创建这条消息的时间;LogAppendTime表示broker接收到消息的时间。 */
  LogMsgTimestampType?: string | null;
}

/** 返回连接源的Id */
declare interface ConnectResourceResourceIdResp {
  /** 连接源的Id */
  ResourceId?: string;
}

/** Connection信息 */
declare interface Connection {
  /** 主题名 */
  TopicName?: string;
  /** 消费组ID */
  GroupId?: string;
  /** 主题Id */
  TopicId?: string;
}

/** 用户组实体 */
declare interface ConsumerGroup {
  /** 用户组名称 */
  ConsumerGroupName?: string;
  /** 订阅信息实体 */
  SubscribedInfo?: SubscribedInfo[];
}

/** 消费者组消费速度排行 */
declare interface ConsumerGroupSpeed {
  /** 消费者组名称 */
  ConsumerGroupName?: string;
  /** 消费速度 Count/Minute */
  Speed?: number;
}

/** 消费组主题对象 */
declare interface ConsumerGroupTopic {
  /** 主题ID */
  TopicId?: string;
  /** 主题名称 */
  TopicName?: string;
}

/** 消息记录 */
declare interface ConsumerRecord {
  /** 主题名 */
  Topic?: string;
  /** 分区id */
  Partition?: number;
  /** 位点 */
  Offset?: number;
  /** 消息key */
  Key?: string | null;
  /** 消息value */
  Value?: string | null;
  /** 消息时间戳 */
  Timestamp?: number;
  /** 消息headers */
  Headers?: string | null;
}

/** Cos Datahub 任务接入参数 */
declare interface CosParam {
  /** cos 存储桶名称 */
  BucketName: string;
  /** 地域代码 */
  Region: string;
  /** 对象名称 */
  ObjectKey?: string;
  /** 汇聚消息量的大小（单位：MB) */
  AggregateBatchSize?: number;
  /** 汇聚的时间间隔（单位：小时） */
  AggregateInterval?: number;
  /** 消息汇聚后的文件格式（支持csv, json） */
  FormatOutputType?: string;
  /** 转储的对象目录前缀 */
  ObjectKeyPrefix?: string;
  /** 根据strptime 时间格式化的分区格式 */
  DirectoryTimeFormat?: string;
  /** 时间时区, 默认 UTC+08:00参数格式：UTC+08:00 */
  Timezone?: string;
  /** 源数据解析格式枚举值：JSON： JSON格式Debezium： Debezium格式 */
  SourceDataFormat?: string;
}

/** 创建数据转储返回值 */
declare interface CreateDatahubTaskRes {
  /** 转储任务id */
  TaskId?: string;
  /** 数据转储Id */
  DatahubId?: string;
}

/** 创建后付费接口返回的 Data 数据结构 */
declare interface CreateInstancePostData {
  /** CreateInstancePre返回固定为0，不能作为CheckTaskStatus的查询条件。只是为了保证和后台数据结构对齐。 */
  FlowId?: number;
  /** 订单号列表 */
  DealNames?: string[];
  /** ckafka集群实例Id，当购买多个实例时，默认返回购买的第一个实例 id */
  InstanceId?: string;
  /** 订单和购买实例对应映射列表 */
  DealNameInstanceIdMapping?: DealInstanceDTO[];
  /** CAM鉴权返回的eventId */
  EventId?: string;
}

/** 后付费实例相关接口返回结构 */
declare interface CreateInstancePostResp {
  /** 返回的code，0为正常，非0为错误 */
  ReturnCode?: string;
  /** 接口返回消息，当接口报错时提示错误信息 */
  ReturnMessage?: string;
  /** 返回的Data数据 */
  Data?: CreateInstancePostData;
}

/** 创建预付费接口返回的Data */
declare interface CreateInstancePreData {
  /** CreateInstancePre返回固定为0，不能作为CheckTaskStatus的查询条件。只是为了保证和后台数据结构对齐。 */
  FlowId?: number;
  /** 订单号列表 */
  DealNames?: string[];
  /** ckafka集群实例Id，当购买多个实例时，默认返回购买的第一个实例 id */
  InstanceId?: string;
  /** 订单和购买实例对应映射列表 */
  DealNameInstanceIdMapping?: DealInstanceDTO[];
  /** CAM鉴权返回的eventId */
  EventId?: string;
}

/** 预付费实例相关接口返回结构 */
declare interface CreateInstancePreResp {
  /** 返回的code，0为正常，非0为错误 */
  ReturnCode?: string;
  /** 成功消息 */
  ReturnMessage?: string;
  /** 操作型返回的Data数据 */
  Data?: CreateInstancePreData;
  /** 删除时间。目前该参数字段已废弃，将会在未来被删除 */
  DeleteRouteTimestamp?: string | null;
}

/** 创建主题返回 */
declare interface CreateTopicResp {
  /** 主题Id */
  TopicId?: string;
}

/** Ctsdb连接源参数 */
declare interface CtsdbConnectParam {
  /** Ctsdb的连接port */
  Port?: number;
  /** Ctsdb连接源的实例vip */
  ServiceVip?: string;
  /** Ctsdb连接源的vpcId */
  UniqVpcId?: string;
  /** Ctsdb连接源的用户名 */
  UserName?: string;
  /** Ctsdb连接源的密码 */
  Password?: string;
  /** Ctsdb连接源的实例资源 */
  Resource?: string;
}

/** Ctsdb连接源参数(更新) */
declare interface CtsdbModifyConnectParam {
  /** Ctsdb的连接port */
  Port?: number;
  /** Ctsdb连接源的实例vip */
  ServiceVip?: string;
  /** Ctsdb连接源的vpcId */
  UniqVpcId?: string;
  /** Ctsdb连接源的用户名 */
  UserName?: string;
  /** Ctsdb连接源的密码 */
  Password?: string;
  /** Ctsdb连接源的实例资源 */
  Resource?: string;
}

/** Ctsdb类型入参 */
declare interface CtsdbParam {
  /** 连接管理实例资源 */
  Resource?: string;
  /** Ctsdb的metric */
  CtsdbMetric?: string;
}

/** CVM和IP信息 */
declare interface CvmAndIpInfo {
  /** ckafka集群实例Id */
  CkafkaInstanceId?: string;
  /** CVM实例ID(ins-test )或POD IP(10.0.0.30) */
  InstanceId?: string;
  /** IP地址 */
  Ip?: string;
}

/** Datahub资源配置 */
declare interface DatahubResource {
  /** 资源类型 type类型如下:KAFKA,EB_ES,EB_COS,EB_CLS,EB_,MONGODB,HTTP,TDW,ES,CLICKHOUSE,DTS,CLS,COS,TOPIC,MYSQL,MQTT,MYSQL_DATA,DORIS,POSTGRESQL,TDSQL_C_POSTGRESQL,TDSQL_POSTGRESQL,WAREHOUSE_POSTGRESQL,TDSQL_C_MYSQL,MARIADB,SQLSERVER,CTSDB,SCF */
  Type: string;
  /** ckafka配置，Type为KAFKA时必填 */
  KafkaParam?: KafkaParam | null;
  /** EB配置，Type为EB时必填 */
  EventBusParam?: EventBusParam | null;
  /** MongoDB配置，Type为MONGODB时必填 */
  MongoDBParam?: MongoDBParam | null;
  /** Es配置，Type为ES时必填 */
  EsParam?: EsParam | null;
  /** Tdw配置，Type为TDW时必填 */
  TdwParam?: TdwParam | null;
  /** Dts配置，Type为DTS时必填 */
  DtsParam?: DtsParam | null;
  /** ClickHouse配置，Type为CLICKHOUSE时必填 */
  ClickHouseParam?: ClickHouseParam | null;
  /** Cls配置，Type为CLS时必填 */
  ClsParam?: ClsParam | null;
  /** Cos配置，Type为COS时必填 */
  CosParam?: CosParam | null;
  /** MySQL配置，Type为MYSQL时必填 */
  MySQLParam?: MySQLParam | null;
  /** PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填 */
  PostgreSQLParam?: PostgreSQLParam | null;
  /** Topic配置，Type为Topic时必填 */
  TopicParam?: TopicParam | null;
  /** MariaDB配置，Type为MARIADB时必填 */
  MariaDBParam?: MariaDBParam | null;
  /** SQLServer配置，Type为SQLSERVER时必填 */
  SQLServerParam?: SQLServerParam | null;
  /** Ctsdb配置，Type为CTSDB时必填 */
  CtsdbParam?: CtsdbParam | null;
  /** Scf配置，Type为SCF时必填 */
  ScfParam?: ScfParam | null;
  /** MQTT配置，Type为 MQTT 时必填 */
  MqttParam?: MqttParam | null;
  /** IceBerg配置 */
  IcebergParam?: IcebergParam;
}

/** Datahub请求的taskid */
declare interface DatahubTaskIdRes {
  /** 任务id */
  TaskId?: string;
  /** DatahubId */
  DatahubId?: string | null;
}

/** Datahub任务信息 */
declare interface DatahubTaskInfo {
  /** 任务Id */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务类型，SOURCE数据接入，SINK数据流出 */
  TaskType?: string;
  /** 状态，-1创建失败，0创建中，1运行中，2删除中，3已删除，4删除失败，5暂停中，6已暂停，7暂停失败，8恢复中，9恢复失败 */
  Status?: number;
  /** 数据源 */
  SourceResource?: DatahubResource;
  /** 数据目标 */
  TargetResource?: DatahubResource;
  /** 任务创建时间 */
  CreateTime?: string;
  /** 异常信息 */
  ErrorMessage?: string;
  /** 创建进度百分比 */
  TaskProgress?: number;
  /** 任务当前处于的步骤 */
  TaskCurrentStep?: string;
  /** Datahub转储Id */
  DatahubId?: string;
  /** 步骤列表 */
  StepList?: string[];
  /** 任务描述信息 */
  Description?: string;
  /** 任务并发数默认值：1 */
  TaskMax?: number;
  /** 任务同步限流值,单位MB/s默认值：20MB/s */
  SyncThrottleLimit?: number;
  /** 任务是否自动扩容标识枚举值：true： 自动扩容false： 手动扩容默认值：true */
  AutoExpandFlag?: boolean;
  /** 不影响任务执行的警告信息 */
  WarnMessage?: string;
}

/** Datahub主题 */
declare interface DatahubTopicDTO {
  /** 名称 */
  Name?: string;
  /** Topic名称 */
  TopicName?: string;
  /** Topic Id */
  TopicId?: string;
  /** 分区数 */
  PartitionNum?: number;
  /** 过期时间，单位ms */
  RetentionMs?: number;
  /** 备注 */
  Note?: string;
  /** 状态，1使用中，2删除中 */
  Status?: number;
}

/** Datahub Topic 响应 */
declare interface DatahubTopicResp {
  /** 主题名称 */
  TopicName?: string;
  /** 主题Id */
  TopicId?: string;
}

/** 数据处理——Value处理参数——转换时间格式参数 */
declare interface DateParam {
  /** 时间格式 */
  Format?: string;
  /** 输入类型，string，unix时间戳，默认string */
  TargetType?: string;
  /** 时区，默认GMT+8 */
  TimeZone?: string;
}

/** 预付费/后付费接口中，订单和 CKafka 实例映射数据结构 */
declare interface DealInstanceDTO {
  /** 订单流水 */
  DealName?: string;
  /** 订单流水对应购买的 CKafka 实例 id 列表 */
  InstanceIdList?: string[];
}

/** 变配类型查询出参 */
declare interface DescModifyType {
  /** 变配类型 */
  ModifyType?: number;
  /** 是否迁移标志 */
  MigrateFlag?: boolean;
}

/** topic链接信息 */
declare interface DescribeConnectInfoResultDTO {
  /** ip地址 */
  IpAddr?: string | null;
  /** 连结时间 */
  Time?: string | null;
  /** 是否支持的版本 */
  IsUnSupportVersion?: boolean;
}

/** 查询连接源具体数据的返参 */
declare interface DescribeConnectResource {
  /** 连接源的Id */
  ResourceId?: string;
  /** 连接源名称 */
  ResourceName?: string;
  /** 连接源描述 */
  Description?: string;
  /** 连接源类型 */
  Type?: string;
  /** 连接源的状态 */
  Status?: number;
  /** 连接源的创建时间 */
  CreateTime?: string;
  /** 连接源的异常信息 */
  ErrorMessage?: string;
  /** 该连接源关联的Datahub任务数 */
  DatahubTaskCount?: number;
  /** 连接源的当前所处步骤 */
  CurrentStep?: string;
  /** 创建进度百分比 */
  TaskProgress?: number;
  /** 步骤列表 */
  StepList?: string[];
  /** Dts配置，Type为DTS时返回 */
  DtsConnectParam?: DtsConnectParam | null;
  /** MongoDB配置，Type为MONGODB时返回 */
  MongoDBConnectParam?: MongoDBConnectParam | null;
  /** Es配置，Type为ES时返回 */
  EsConnectParam?: EsConnectParam | null;
  /** ClickHouse配置，Type为CLICKHOUSE时返回 */
  ClickHouseConnectParam?: ClickHouseConnectParam | null;
  /** MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时返回 */
  MySQLConnectParam?: MySQLConnectParam | null;
  /** PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时返回 */
  PostgreSQLConnectParam?: PostgreSQLConnectParam | null;
  /** MariaDB配置，Type为MARIADB时返回 */
  MariaDBConnectParam?: MariaDBConnectParam | null;
  /** SQLServer配置，Type为SQLSERVER时返回 */
  SQLServerConnectParam?: SQLServerConnectParam | null;
  /** Ctsdb配置，Type为CTSDB时返回 */
  CtsdbConnectParam?: CtsdbConnectParam | null;
  /** Doris 配置，Type 为 DORIS 时返回 */
  DorisConnectParam?: DorisConnectParam | null;
  /** Kafka配置，Type 为 KAFKA 时返回 */
  KafkaConnectParam?: KafkaConnectParam | null;
  /** MQTT配置，Type 为 MQTT 时返回 */
  MqttConnectParam?: MqttConnectParam | null;
  /** Iceberg配置，Type为ICEBERG时返回 */
  IcebergConnectParam?: IcebergConnectParam;
  /** 标签列表 */
  Tags?: Tag[];
}

/** 查询连接源具体数据的返参 */
declare interface DescribeConnectResourceResp {
  /** 连接源的Id */
  ResourceId?: string;
  /** 连接源名称 */
  ResourceName?: string;
  /** 连接源描述 */
  Description?: string;
  /** 连接源类型 */
  Type?: string;
  /** 连接源的状态 枚举值: -1 (创建失败) 、0 (创建中) 、 1 (运行中)、 2 (删除中) 、 4 (删除失败) 、 5 (配置更改中) 、 6 (配置更改失败) 、 7 (异常) */
  Status?: number;
  /** 连接源的创建时间 */
  CreateTime?: string;
  /** 连接源的异常信息 */
  ErrorMessage?: string;
  /** 连接源的当前所处步骤 */
  CurrentStep?: string;
  /** 步骤列表 */
  StepList?: string[] | null;
  /** MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时返回 */
  MySQLConnectParam?: MySQLConnectParam | null;
  /** PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时返回 */
  PostgreSQLConnectParam?: PostgreSQLConnectParam | null;
  /** Dts配置，Type为DTS时返回 */
  DtsConnectParam?: DtsConnectParam | null;
  /** MongoDB配置，Type为MONGODB时返回 */
  MongoDBConnectParam?: MongoDBConnectParam | null;
  /** Es配置，Type为ES时返回 */
  EsConnectParam?: EsConnectParam | null;
  /** ClickHouse配置，Type为CLICKHOUSE时返回 */
  ClickHouseConnectParam?: ClickHouseConnectParam | null;
  /** MariaDB配置，Type为MARIADB时返回 */
  MariaDBConnectParam?: MariaDBConnectParam | null;
  /** SQLServer配置，Type为SQLSERVER时返回 */
  SQLServerConnectParam?: SQLServerConnectParam | null;
  /** Ctsdb配置，Type为CTSDB时返回 */
  CtsdbConnectParam?: CtsdbConnectParam | null;
  /** Doris 配置，Type 为 DORIS 时返回 */
  DorisConnectParam?: DorisConnectParam | null;
  /** Kafka配置，Type 为 KAFKA 时返回 */
  KafkaConnectParam?: KafkaConnectParam | null;
  /** MQTT配置，Type 为 MQTT 时返回 */
  MqttConnectParam?: MqttConnectParam | null;
  /** Iceberg配置，Type为ICEBERG时返回 */
  IcebergConnectParam?: IcebergConnectParam;
  /** 标签列表 */
  Tags?: Tag[];
  /** iceberg数据库和表信息 */
  IcebergDatabases?: IcebergDatabaseInfo[];
}

/** 查询连接源列表的返参 */
declare interface DescribeConnectResourcesResp {
  /** 连接源个数 */
  TotalCount?: number;
  /** 连接源数据 */
  ConnectResourceList?: DescribeConnectResource[];
}

/** 查询Datahub任务信息 */
declare interface DescribeDatahubTaskRes {
  /** 任务ID */
  TaskId?: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务类型，SOURCE数据接入，SINK数据流出 */
  TaskType?: string;
  /** 状态，-1创建失败，0创建中，1运行中，2删除中，3已删除，4删除失败，5暂停中，6已暂停，7暂停失败，8恢复中，9恢复失败 */
  Status?: number;
  /** 数据源 */
  SourceResource?: DatahubResource;
  /** 数据目标 */
  TargetResource?: DatahubResource;
  /** Connection列表 */
  Connections?: Connection[];
  /** 任务创建时间 */
  CreateTime?: string;
  /** 消息处理规则 */
  TransformParam?: TransformParam | null;
  /** 数据接入ID */
  DatahubId?: string;
  /** 绑定的SchemaId */
  SchemaId?: string;
  /** 绑定的Schema名称 */
  SchemaName?: string;
  /** 数据处理规则 */
  TransformsParam?: TransformsParam | null;
  /** 异常信息 */
  ErrorMessage?: string;
  /** 任务标签列表 */
  Tags?: Tag[];
  /** 任务描述信息 */
  Description?: string;
  /** 1:正常 2:隔离中 */
  IsolateStatus?: number;
  /** 并发数默认值：1 */
  TaskMax?: number;
  /** 并发流量预估参考上限，MB/s */
  SyncThrottleLimit?: number;
  /** 自动扩容 true:自动扩容 false:手动扩容默认值：true */
  AutoExpandFlag?: boolean;
  /** 不影响任务执行的警告信息 */
  WarnMessage?: string;
}

/** 查询Datahub任务列表 */
declare interface DescribeDatahubTasksRes {
  /** 任务总数 */
  TotalCount?: number;
  /** Datahub任务信息列表 */
  TaskList?: DatahubTaskInfo[];
}

/** Datahub Topic详情 */
declare interface DescribeDatahubTopicResp {
  /** 名称 */
  Name?: string;
  /** Topic名称 */
  TopicName?: string;
  /** Topic Id */
  TopicId?: string;
  /** 分区数 */
  PartitionNum?: number;
  /** 过期时间，单位ms */
  RetentionMs?: number;
  /** 备注 */
  Note?: string;
  /** 用户名 */
  UserName?: string;
  /** 密码 */
  Password?: string;
  /** 状态，1使用中，2删除中 */
  Status?: number;
  /** 服务路由地址 */
  Address?: string;
}

/** Datahub主题列表 */
declare interface DescribeDatahubTopicsResp {
  /** 总数 */
  TotalCount?: number;
  /** Topic列表 */
  TopicList?: DatahubTopicDTO[];
}

/** DescribeGroup返回实体 */
declare interface DescribeGroup {
  /** 消费分组名称 */
  Group?: string;
  /** 该 group 使用的协议。 */
  Protocol?: string;
}

/** Doris 连接源参数 */
declare interface DorisConnectParam {
  /** Doris jdbc 负载均衡连接 port，通常映射到 fe 的 9030 端口 */
  Port: number;
  /** Doris 连接源的用户名 */
  UserName: string;
  /** Doris 连接源的密码 */
  Password: string;
  /** Doris 连接源的实例资源 */
  Resource: string;
  /** Doris 连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** Doris 连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** Doris 连接源是否为自建集群 */
  SelfBuilt?: boolean;
  /** Doris 的 http 负载均衡连接 port，通常映射到 be 的 8040 端口 */
  BePort?: number;
}

/** Doris 连接源修改参数 */
declare interface DorisModifyConnectParam {
  /** Doris 连接源的实例资源 */
  Resource: string;
  /** Doris jdbc 负载均衡连接 port，通常映射到 fe 的 9030 端口 */
  Port?: number;
  /** Doris 连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** Doris 连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** Doris 连接源的用户名 */
  UserName?: string;
  /** Doris 连接源的密码 */
  Password?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** Doris 连接源是否为自建集群 */
  SelfBuilt?: boolean;
  /** Doris 的 http 负载均衡连接 port，通常映射到 be 的 8040 端口 */
  BePort?: number;
}

/** dip失败消息写入cls的配置 */
declare interface DropCls {
  /** 是否投递到cls */
  DropInvalidMessageToCls?: boolean;
  /** 投递cls的地域 */
  DropClsRegion?: string;
  /** 投递cls的账号 */
  DropClsOwneruin?: string;
  /** 投递cls的主题 */
  DropClsTopicId?: string;
  /** 投递cls的日志集id */
  DropClsLogSet?: string;
}

/** Dts连接源参数 */
declare interface DtsConnectParam {
  /** Dts的连接port */
  Port: number;
  /** Dts消费分组的Id */
  GroupId: string;
  /** Dts消费分组的账号 */
  UserName: string;
  /** Dts消费分组的密码 */
  Password: string;
  /** Dts实例Id */
  Resource: string;
  /** Dts订阅的topic */
  Topic: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
}

/** Dts修改连接源参数 */
declare interface DtsModifyConnectParam {
  /** Dts实例Id【不支持修改】 */
  Resource: string;
  /** Dts的连接port【不支持修改】 */
  Port?: number;
  /** Dts消费分组的Id */
  GroupId?: string;
  /** Dts消费分组的账号 */
  UserName?: string;
  /** Dts消费分组的密码 */
  Password?: string;
  /** 是否更新到关联的Datahub任务，默认为true */
  IsUpdate?: boolean;
  /** Dts订阅的topic【不支持修改】 */
  Topic?: string;
}

/** Dts类型入参 */
declare interface DtsParam {
  /** Dts实例Id */
  Resource: string;
  /** Dts的连接ip */
  Ip?: string;
  /** Dts的连接port */
  Port?: number;
  /** Dts订阅的topic */
  Topic?: string;
  /** Dts消费分组的Id */
  GroupId?: string;
  /** Dts消费分组的账号 */
  GroupUser?: string;
  /** Dts消费分组的密码 */
  GroupPassword?: string;
  /** false同步原始数据，true同步解析后的json格式数据,默认true */
  TranSql?: boolean;
}

/** 动态硬盘扩容配置 */
declare interface DynamicDiskConfig {
  /** 动态硬盘扩容配置开关（0: 关闭，1: 开启） */
  Enable?: number | null;
  /** 每次磁盘动态扩容大小百分比 */
  StepForwardPercentage?: number | null;
  /** 磁盘配额百分比触发条件，即消息达到此值触发硬盘自动扩容事件 */
  DiskQuotaPercentage?: number | null;
  /** 最大扩容硬盘大小，以 GB 为单位 */
  MaxDiskSpace?: number | null;
}

/** 动态消息保留时间配置 */
declare interface DynamicRetentionTime {
  /** 动态消息保留时间配置开关（0: 关闭，1: 开启） */
  Enable?: number | null;
  /** 磁盘配额百分比触发条件，即消息达到此值触发消息保留时间变更事件 */
  DiskQuotaPercentage?: number | null;
  /** 每次向前调整消息保留时间百分比 */
  StepForwardPercentage?: number | null;
  /** 保底时长，单位分钟 */
  BottomRetention?: number | null;
}

/** Es连接源参数 */
declare interface EsConnectParam {
  /** Es的连接port */
  Port: number;
  /** Es连接源的用户名 */
  UserName: string;
  /** Es连接源的密码 */
  Password: string;
  /** Es连接源的实例资源 */
  Resource: string;
  /** Es连接源是否为自建集群 */
  SelfBuilt: boolean;
  /** Es连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** Es连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean | null;
  /** es类型枚举值：CLUSTER： 普通集群esSERVERLESS： serverless形态es */
  EsType?: string;
  /** es版本默认值：7.14.2 */
  EsVersion?: string;
  /** endpointUrl，es的serverless版本的访问入口地址 */
  EndpointUrl?: string;
  /** 集群版 ES 连接协议，默认http协议枚举值：http： http协议https： https协议 */
  Protocol?: string;
}

/** Es修改连接源参数 */
declare interface EsModifyConnectParam {
  /** Es连接源的实例资源【不支持修改】 */
  Resource: string;
  /** Es的连接port【不支持修改】 */
  Port?: number;
  /** Es连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** Es连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** Es连接源的用户名 */
  UserName?: string;
  /** Es连接源的密码 */
  Password?: string;
  /** Es连接源是否为自建集群【不支持修改】 */
  SelfBuilt?: boolean;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** es类型枚举值：CLUSTER： 普通集群esSERVERLESS： serverless形态es */
  EsType?: string;
  /** es版本，默认7.14.2默认值：7.14.2 */
  EsVersion?: string;
  /** endpointUrl，es的serverless版本的访问入口地址 */
  EndpointUrl?: string;
  /** 集群版 ES 连接协议，默认http协议枚举值：http： http协议https： https协议 */
  Protocol?: string;
}

/** Es类型入参 */
declare interface EsParam {
  /** Es实例资源Id */
  Resource: string;
  /** Es的连接port */
  Port?: number;
  /** Es用户名 */
  UserName?: string;
  /** Es密码 */
  Password?: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
  /** 实例vip */
  ServiceVip?: string;
  /** 实例的vpcId */
  UniqVpcId?: string;
  /** Es是否抛弃解析失败的消息 */
  DropInvalidMessage?: boolean;
  /** Es自定义index名称 */
  Index?: string;
  /** Es自定义日期后缀 */
  DateFormat?: string;
  /** 非json格式数据的自定义key */
  ContentKey?: string;
  /** Es是否抛弃非json格式的消息 */
  DropInvalidJsonMessage?: boolean;
  /** 转储到Es中的文档ID取值字段名 */
  DocumentIdField?: string;
  /** Es自定义index名称的类型，STRING，JSONPATH，默认为STRING */
  IndexType?: string;
  /** 当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效 */
  DropCls?: DropCls;
  /** 转储到ES的消息为Database的binlog时，如果需要同步数据库操作，即增删改的操作到ES时填写数据库表主键 */
  DatabasePrimaryKey?: string;
  /** 死信队列 */
  DropDlq?: FailureParam;
  /** 使用数据订阅格式导入 es 时，消息与 es 索引字段映射关系。不填默认为默认字段匹配 */
  RecordMappingList?: EsRecordMapping[];
  /** 消息要映射为 es 索引中 @timestamp 的字段，如果当前配置为空，则使用消息的时间戳进行映射 */
  DateField?: string;
  /** 用来区分当前索引映射，属于新建索引还是存量索引。"EXIST_MAPPING"：从存量索引中选择；"NEW_MAPPING"：新建索引 */
  RecordMappingMode?: string;
  /** 集群版 ES 连接协议，默认http协议枚举值：http： http协议https： https协议 */
  Protocol?: string;
  /** 用户选择数据订阅任务的数据（如DTS）时，源数据的格式枚举值：Debezium： Debezium格式jsonCanal： Canal格式json */
  SourceDataFormat?: string;
}

/** 消息字段与 es 索引的映射关系 */
declare interface EsRecordMapping {
  /** es 索引成员名称 */
  ColumnName?: string;
  /** 消息字段名称 */
  JsonKey?: string;
}

/** EventBus配置 */
declare interface EventBusParam {
  /** 资源类型。COS/ES/CLS */
  Type: string;
  /** 是否为自建集群 */
  SelfBuilt: boolean;
  /** 实例资源 */
  Resource: string;
  /** SCF云函数命名空间 */
  Namespace?: string;
  /** SCF云函数函数名 */
  FunctionName?: string;
  /** SCF云函数版本及别名 */
  Qualifier?: string;
}

/** 实例公网路由IP白名单返回结果对象 */
declare interface ExternalAccessInfoWrapper {
  /** IP白名单放通规则数 */
  TotalCount?: number;
  /** IP白名单 */
  IpWhitelist?: IpWhitelistDTO[];
}

/** 数据处理规则失败处理 */
declare interface FailureParam {
  /** 类型，DLQ死信队列，IGNORE_ERROR保留，DROP丢弃 */
  Type: string;
  /** Ckafka类型死信队列 */
  KafkaParam?: KafkaParam;
  /** 重试间隔 */
  RetryInterval?: number;
  /** 重试次数 */
  MaxRetryAttempts?: number;
  /** DIP Topic类型死信队列 */
  TopicParam?: TopicParam;
  /** 死信队列类型，CKAFKA，TOPIC */
  DlqType?: string;
}

/** 数据处理——处理链 */
declare interface FieldParam {
  /** 解析 */
  Analyse: AnalyseParam;
  /** 二次解析 */
  SecondaryAnalyse?: SecondaryAnalyseParam;
  /** 数据处理 */
  SMT?: SMTParam[];
  /** 测试结果 */
  Result?: string;
  /** 解析结果 */
  AnalyseResult?: SMTParam[];
  /** 二次解析结果 */
  SecondaryAnalyseResult?: SMTParam[];
  /** JSON格式解析结果 */
  AnalyseJsonResult?: string;
  /** JSON格式二次解析结果 */
  SecondaryAnalyseJsonResult?: string;
}

/** 查询过滤器>描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等> * 若存在多个`Filter`时，`Filter`间的关系为逻辑与（`AND`）关系。> * 若同一个`Filter`存在多个`Values`，同一`Filter`下`Values`间的关系为逻辑或（`OR`）关系。> */
declare interface Filter {
  /** 需要过滤的字段。 */
  Name: string;
  /** 字段的过滤值。 */
  Values: string[];
}

/** 过滤器参数 */
declare interface FilterMapParam {
  /** Key值 */
  Key: string;
  /** 匹配模式，前缀匹配PREFIX，后缀匹配SUFFIX，包含匹配CONTAINS，EXCEPT除外匹配，数值匹配NUMBER，IP匹配IP */
  MatchMode: string;
  /** Value值 */
  Value: string;
  /** 固定REGULAR */
  Type?: string;
}

/** 组实体 */
declare interface Group {
  /** 消费分组名称 */
  GroupName?: string;
}

/** consumer信息 */
declare interface GroupInfoMember {
  /** coordinator 为消费分组中的消费者生成的唯一 ID */
  MemberId?: string;
  /** 客户消费者 SDK 自己设置的 client.id 信息 */
  ClientId?: string;
  /** 一般存储客户的 IP 地址 */
  ClientHost?: string;
  /** 存储着分配给该消费者的 partition 信息 */
  Assignment?: Assignment;
}

/** GroupInfo内部topic对象 */
declare interface GroupInfoTopics {
  /** 分配的 topic 名称 */
  Topic?: string;
  /** 分配的 partition 信息 */
  Partitions?: number[];
}

/** 组偏移量分区对象 */
declare interface GroupOffsetPartition {
  /** topic 的 partitionId */
  Partition?: number;
  /** consumer 提交的 offset 位置 */
  Offset?: number;
  /** 支持消费者提交消息时，传入 metadata 作为它用，当前一般为空字符串 */
  Metadata?: string;
  /** 错误码 */
  ErrorCode?: number;
  /** 当前 partition 最新的 offset */
  LogEndOffset?: number;
  /** 未消费的消息个数 */
  Lag?: number;
}

/** 消费分组主题对象 */
declare interface GroupOffsetTopic {
  /** 主题名称 */
  Topic?: string;
  /** 该主题分区数组，其中每个元素为一个 json object */
  Partitions?: GroupOffsetPartition[];
}

/** Iceberg连接源参数 */
declare interface IcebergConnectParam {
  /** EMR实例的HiveMetaStore节点IP参数格式：多个使用英文分号;分隔创建连接时必选，编辑连接时不接收该参数 */
  ServiceVip?: string;
  /** EMR实例ID创建连接时必选，编辑连接时不接收该参数 */
  Resource?: string;
  /** EMR实例的集群网络vpcId创建连接时必选，编辑连接时不接收该参数 */
  UniqVpcId?: string;
  /** 认证类型枚举值：NONE： 无认证KERBEROS： Kerberos认证开启Kerberos认证的EMR实例，此处需传入KERBEROS，创建连接时必选，编辑连接时非必选 */
  AuthType?: string;
  /** EMR实例的HiveMetaStore节点IP绑定的弹性网卡Id列表数量和顺序必须与ServiceVip字段中的多个IP对应，创建连接时必选，编辑连接时不接收该参数 */
  EniIdList?: string[];
  /** Catalog数据目录类型枚举值：HIVE： Hive Catalog默认值：HIVE仅支持Hive Catalog */
  CatalogType?: string;
  /** 用于Kerberos认证的user.keytab文件的内容入参限制：文件内容需使用Base64编码AuthType为KERBEROS时必传 */
  KeyTabContent?: string;
  /** 用于Kerberos认证的krb5.conf文件的内容入参限制：文件内容需使用Base64编码AuthType为KERBEROS时必传 */
  KRB5ConfContent?: string;
  /** 用户的Kerberos身份凭证 */
  KerberosUserPrincipal?: string;
  /** HiveMetastore服务端配置的Kerberos Principalhive-site.xml中hive.metastore.kerberos.principal的值 */
  KerberosPrincipal?: string;
  /** 是否更新并重启所有关联的连接器任务编辑连接时使用，如果不传，则根据认证类型及认证参数是否发生变化，来判断是否更新并重启所有关联的连接器任务 */
  IsUpdate?: boolean;
}

/** iceberg数据 */
declare interface IcebergDatabaseInfo {
  /** 数据库名 */
  Name?: string;
  /** 表名称 */
  Tables?: string[];
}

/** Iceberg接入参数 */
declare interface IcebergParam {
  /** Iceberg 连接资源 (EMR 实例) */
  Resource?: string;
  /** 目标数据库名（Hive catalog 下的 namespace），必填 */
  Database?: string;
  /** 目标表名 */
  TableName?: string;
  /** 消息解析格式，当前仅支持 JSON枚举值：JSON： JSON解析格式 */
  SchemeType?: string;
  /** 表字段扩展开关枚举值：true： 开false： 关 */
  EnableFieldExtension?: boolean;
  /** Upset/CDC 模式，默认off枚举值：Off： OffUPSERT： UPSERTCDC： CDC */
  UpsertMode?: string;
  /** 主键字段：UPSERT / CDC 模式必填（多个字段以英文逗号分隔） */
  PrimaryKeys?: string;
}

/** InquireCkafkaPrice接口询价返回值 */
declare interface InquireCkafkaPriceResp {
  /** 实例价格 */
  InstancePrice?: InquiryPrice;
  /** 公网带宽价格 */
  PublicNetworkBandwidthPrice?: InquiryPrice | null;
}

/** 询价返回参数 */
declare interface InquiryBasePrice {
  /** 单位原价 */
  UnitPrice?: number;
  /** 折扣单位价格 */
  UnitPriceDiscount?: number;
  /** 合计原价 */
  OriginalPrice?: number;
  /** 折扣合计价格 */
  DiscountPrice?: number;
  /** 折扣(单位是%) */
  Discount?: number;
  /** 商品数量 */
  GoodsNum?: number | null;
  /** 付费货币 */
  Currency?: string | null;
  /** 硬盘专用返回参数 */
  DiskType?: string | null;
  /** 购买时长 */
  TimeSpan?: number | null;
  /** 购买时长单位("m"按月, "h"按小时) */
  TimeUnit?: string | null;
  /** 购买数量 */
  Value?: number;
}

/** 详细类别的价格 */
declare interface InquiryDetailPrice {
  /** 额外内网带宽价格 */
  BandwidthPrice?: InquiryBasePrice | null;
  /** 硬盘价格 */
  DiskPrice?: InquiryBasePrice | null;
  /** 额外分区价格 */
  PartitionPrice?: InquiryBasePrice | null;
  /** 额外Topic价格 */
  TopicPrice?: InquiryBasePrice | null;
  /** 实例套餐价格 */
  InstanceTypePrice?: InquiryBasePrice;
}

/** 购买硬盘参数 */
declare interface InquiryDiskParam {
  /** 购买硬盘类型: SSD(SSD), CLOUD_SSD(SSD云硬盘), CLOUD_PREMIUM(高性能云硬盘), CLOUD_BASIC(云盘) */
  DiskType?: string;
  /** 购买硬盘大小: 单位GB */
  DiskSize?: number;
}

/** 询价返回参数 */
declare interface InquiryPrice {
  /** 单位原价 */
  UnitPrice?: number;
  /** 折扣单位价格 */
  UnitPriceDiscount?: number;
  /** 合计原价 */
  OriginalPrice?: number;
  /** 折扣合计价格 */
  DiscountPrice?: number;
  /** 折扣(单位是%) */
  Discount?: number;
  /** 商品数量 */
  GoodsNum?: number;
  /** 付费货币 */
  Currency?: string;
  /** 硬盘专用返回参数 */
  DiskType?: string | null;
  /** 购买时长 */
  TimeSpan?: number;
  /** 购买时长单位("m"按月, "h"按小时) */
  TimeUnit?: string;
  /** 购买数量 */
  Value?: number | null;
  /** 详细类别的价格 */
  DetailPrices?: InquiryDetailPrice | null;
}

/** 公网带宽参数 */
declare interface InquiryPublicNetworkParam {
  /** 公网计费模式: BANDWIDTH_PREPAID(包年包月), BANDWIDTH_POSTPAID_BY_HOUR(带宽按小时计费) */
  PublicNetworkChargeType?: string;
  /** 公网带宽, 单位MB 取值需是0，或是3的倍数 */
  PublicNetworkMonthly?: number;
}

/** 实例对象 */
declare interface Instance {
  /** ckafka集群实例Id */
  InstanceId?: string;
  /** ckafka集群实例Name */
  InstanceName?: string;
  /** 实例的状态。0: 创建中，1: 运行中，2: 删除中, 3: 已删除, 5: 隔离中, 7: 升级中, -1: 创建失败 */
  Status?: number;
  /** 是否开源实例。开源：true，不开源：false */
  IfCommunity?: boolean;
}

/** 实例购买付费参数 */
declare interface InstanceChargeParam {
  /** 实例付费类型: PREPAID(包年包月), POSTPAID_BY_HOUR(按量付费) */
  InstanceChargeType?: string;
  /** 购买时长: 包年包月时需要填写, 按量计费无需填写 */
  InstanceChargePeriod?: number;
}

/** 实例配置实体 */
declare interface InstanceConfigDO {
  /** 是否自动创建主题 */
  AutoCreateTopicsEnable?: boolean;
  /** 分区数 */
  DefaultNumPartitions?: number;
  /** 默认的复制Factor */
  DefaultReplicationFactor?: number;
}

/** 实例详情 */
declare interface InstanceDetail {
  /** ckafka集群实例Id */
  InstanceId?: string;
  /** ckafka集群实例名称 */
  InstanceName?: string;
  /** 访问实例的vip 信息 */
  Vip?: string;
  /** 访问实例的端口信息 */
  Vport?: string;
  /** 虚拟IP列表 */
  VipList?: VipEntity[];
  /** 实例的状态。0: 创建中，1: 运行中，2: 删除中, 3: 已删除, 5: 隔离中, 7: 升级中, -1: 创建失败 */
  Status?: number;
  /** 实例带宽，单位Mbps */
  Bandwidth?: number;
  /** ckafka集群实例磁盘大小，单位G */
  DiskSize?: number;
  /** 可用区域ID */
  ZoneId?: number;
  /** vpcId，如果为空，说明是基础网络 */
  VpcId?: string;
  /** 子网id */
  SubnetId?: string;
  /** 实例是否续费，int 枚举值：1表示自动续费，2表示明确不自动续费 */
  RenewFlag?: number;
  /** 实例状态 int：1表示健康，2表示告警，3 表示实例状态异常 */
  Healthy?: number;
  /** 实例状态信息 */
  HealthyMessage?: string;
  /** 实例创建时间 */
  CreateTime?: number;
  /** 实例过期时间 */
  ExpireTime?: number;
  /** 是否为内部客户。值为1 表示内部客户 */
  IsInternal?: number;
  /** Topic个数 */
  TopicNum?: number;
  /** 标识tag */
  Tags?: Tag[];
  /** kafka版本信息 */
  Version?: string;
  /** 跨可用区 */
  ZoneIds?: number[];
  /** ckafka售卖类型 */
  Cvm?: number;
  /** ckafka集群实例类型 */
  InstanceType?: string;
  /** ckafka集群实例磁盘类型 */
  DiskType?: string;
  /** 当前规格最大Topic数 */
  MaxTopicNumber?: number;
  /** 当前规格最大Partition数 */
  MaxPartitionNumber?: number;
  /** 计划升级配置时间 */
  RebalanceTime?: string;
  /** 实例当前partition数量 */
  PartitionNumber?: number;
  /** ckafka集群实例公网带宽类型 */
  PublicNetworkChargeType?: string;
  /** 公网带宽 最小3Mbps 最大999Mbps 仅专业版支持填写 */
  PublicNetwork?: number;
  /** ckafka集群实例底层集群类型 */
  ClusterType?: string;
  /** 实例功能列表 */
  Features?: string[];
  /** 实例级别消息保留大小单位：byte默认值：-1实例级别消息保留大小 */
  RetentionBytes?: number;
}

/** 实例 / topic 维度限流策略 */
declare interface InstanceQuotaConfigResp {
  /** 生产限流大小，单位 MB/s */
  QuotaProducerByteRate: number | null;
  /** 消费限流大小，单位 MB/s */
  QuotaConsumerByteRate: number | null;
}

/** 实例路由 */
declare interface InstanceRoute {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 路由Id */
  RouteId: number;
}

/** 实例版本信息 */
declare interface InstanceVersion {
  /** ckafka集群实例版本 */
  KafkaVersion?: string;
  /** broker版本信息 */
  CurBrokerVersion?: string;
  /** 最新版本信息 */
  LatestBrokerVersion?: LatestBrokerVersion[];
  /** 允许跨大版本内核升级 */
  AllowUpgradeHighVersion?: boolean;
  /** 允许升级的大版本 */
  HighVersionSet?: string[];
  /** 允许小版本号配置自动删除消费者组 */
  AllowAutoDeleteTimestamp?: boolean;
  /** 允许修改事务ID过期时间配置 */
  AllowModifyTxnIdExpiration?: boolean;
}

/** 实例公网路由IP白名单列表对象 */
declare interface IpWhitelistDTO {
  /** 放通IP或网段 */
  CidrBlock?: string;
  /** 描述 */
  PolicyDescription?: string;
}

/** 数据处理——Value处理参数——Jsonpath替换参数 */
declare interface JsonPathReplaceParam {
  /** 被替换值，Jsonpath表达式 */
  OldValue: string;
  /** 替换值，Jsonpath表达式或字符串 */
  NewValue: string;
}

/** key-value二次解析 */
declare interface KVParam {
  /** 分隔符 */
  Delimiter: string;
  /** key-value二次解析分隔符 */
  Regex: string;
  /** 保留源Key，默认为false不保留 */
  KeepOriginalKey?: string;
}

/** Kafka连接源参数 */
declare interface KafkaConnectParam {
  /** Kafka连接源的实例资源, 非自建时必填，NetworkType=VPC时传clb实例id */
  Resource?: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
  /** 是否更新到关联的Dip任务 */
  IsUpdate?: boolean | null;
  /** Kafka连接的broker地址, NetworkType=PUBLIC公网时必填 */
  BrokerAddress?: string;
  /** CKafka连接源的实例资源地域, 跨地域时必填 */
  Region?: string;
  /** 网络类型：PUBLIC公网；VPC */
  NetworkType?: string;
  /** vpcId，NetworkType=VPC时必传 */
  UniqVpcId?: string;
  /** vip，NetworkType=VPC时必传 */
  ServiceVip?: string;
  /** 端口，NetworkType=VPC时必传 */
  Port?: number;
  /** 跨云同步下需要客户传递唯一Id标志一组资源 */
  CrossNetResourceUniqueId?: string;
  /** 跨云子网ID */
  CrossNetVpcSubNetId?: string;
  /** 用户输入原始broker接入点地址 */
  OriginalBrokerAddresses?: string;
}

/** Ckafka配置 */
declare interface KafkaParam {
  /** 是否为自建集群 */
  SelfBuilt: boolean;
  /** ckafka集群实例Id */
  Resource: string;
  /** 主题名，多个以“,”分隔 */
  Topic?: string;
  /** Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp */
  OffsetType?: string | null;
  /** Offset类型为timestamp时必传，传时间戳，精确到秒 */
  StartTime?: number | null;
  /** 实例资源名称 */
  ResourceName?: string | null;
  /** 可用区 */
  ZoneId?: number | null;
  /** 主题Id */
  TopicId?: string | null;
  /** Topic的分区数 */
  PartitionNum?: number | null;
  /** 启用容错实例/开启死信队列 */
  EnableToleration?: boolean | null;
  /** Qps 限制 */
  QpsLimit?: number;
  /** Table到Topic的路由，「分发到多个topic」开关打开时必传 */
  TableMappings?: TableMapping[] | null;
  /** 「分发到多个topic」开关，默认为false */
  UseTableMapping?: boolean;
  /** 使用的Topic是否需要自动创建（目前只支持SOURCE流入任务，如果不使用分发到多个topic，需要在Topic字段填写需要自动创建的topic名） */
  UseAutoCreateTopic?: boolean;
  /** 写入Topic时是否进行压缩，不开启填"none"，开启的话，填写"open"。 */
  CompressionType?: string;
  /** 源topic消息1条扩增成msgMultiple条写入目标topic(该参数目前只有ckafka流入ckafka适用) */
  MsgMultiple?: number;
  /** 数据同步专用参数, 正常数据处理可为空, 实例级别同步: 仅同步元数据填写"META_SYNC_INSTANCE_TYPE", 同步元数据及全部topic内消息的填写"META_AND_DATA_SYNC_INSTANCE_TYPE"; topic级别同步: 选中的源和目标topic中的消息(需要目标实例也包含该topic)填写"DATA_SYNC_TYPE" */
  ConnectorSyncType?: string;
  /** 数据同步专用参数, 当通过时,希望下游的消息写入分区与上游的一致,则填true,但下游分区小于上游时,会报错; 不需要一致则为false, 默认为false */
  KeepPartition?: boolean;
  /** 正则匹配Topic列表 */
  TopicRegularExpression?: string;
  /** Topic 前缀 */
  Prefix?: string;
  /** Topic前缀分隔符 */
  Separator?: string;
  /** 多选topic列表 */
  TopicList?: string[];
}

/** 最新版本信息列表 */
declare interface LatestBrokerVersion {
  /** ckafka集群实例版本 */
  KafkaVersion?: string;
  /** broker版本号 */
  BrokerVersion?: string;
}

/** CVM和IP 信息列表 */
declare interface ListCvmAndIpInfoRsp {
  /** cvm和IP 列表 */
  CvmList?: CvmAndIpInfo[];
  /** 实例数据量 */
  TotalCount?: number;
}

/** 小写字符解析 */
declare interface LowercaseParam {
}

/** Map参数 */
declare interface MapParam {
  /** key值 */
  Key: string;
  /** 类型，DEFAULT默认，DATE系统预设-时间戳，CUSTOMIZE自定义，MAPPING映射 */
  Type?: string;
  /** 值 */
  Value?: string;
}

/** MariaDB连接源参数 */
declare interface MariaDBConnectParam {
  /** MariaDB的连接port */
  Port: number;
  /** MariaDB连接源的用户名 */
  UserName: string;
  /** MariaDB连接源的密码 */
  Password: string;
  /** MariaDB连接源的实例资源 */
  Resource: string;
  /** MariaDB连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** MariaDB连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
}

/** MariaDB连接源参数 */
declare interface MariaDBModifyConnectParam {
  /** MariaDB连接源的实例资源【不支持修改】 */
  Resource: string;
  /** MariaDB的连接port【不支持修改】 */
  Port?: number;
  /** MariaDB连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** MariaDB连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** MariaDB连接源的用户名 */
  UserName?: string;
  /** MariaDB连接源的密码 */
  Password?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
}

/** MariaDB类型入参 */
declare interface MariaDBParam {
  /** MariaDB的数据库名称，"*"为全数据库 */
  Database: string;
  /** MariaDB的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写 */
  Table: string;
  /** 该MariaDB在连接管理内的Id */
  Resource: string;
  /** 复制存量信息(schema_only不复制, initial全量)，默认值initial */
  SnapshotMode?: string;
  /** 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键 */
  KeyColumns?: string;
  /** 当Table输入的是前缀时，该项值为true，否则为false */
  IsTablePrefix?: boolean;
  /** 输出格式，DEFAULT、CANAL_1、CANAL_2 */
  OutputFormat?: string;
  /** 如果该值为all，则DDL数据以及DML数据也会写入到选中的topic；若该值为dml，则只有DML数据写入到选中的topic */
  IncludeContentChanges?: string;
  /** 如果该值为true，且MySQL中"binlog_rows_query_log_events"配置项的值为"ON"，则流入到topic的数据包含原SQL语句；若该值为false，流入到topic的数据不包含原SQL语句 */
  IncludeQuery?: boolean;
  /** 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带 */
  RecordWithSchema?: boolean;
}

/** 修改实例属性的配置对象 */
declare interface ModifyInstanceAttributesConfig {
  /** 自动创建 true 表示开启，false 表示不开启 */
  AutoCreateTopicEnable?: boolean;
  /** 新创建主题的默认分区数,如果AutoCreateTopicEnable设置为true没有设置该值时，默认设置为3 */
  DefaultNumPartitions?: number;
  /** 新创建主题的默认副本数如果AutoCreateTopicEnable设置为true时，该值必须大于0 */
  DefaultReplicationFactor?: number;
}

/** MongoDB连接源参数 */
declare interface MongoDBConnectParam {
  /** MongoDB的连接port */
  Port: number;
  /** MongoDB连接源的用户名 */
  UserName: string;
  /** MongoDB连接源的密码 */
  Password: string;
  /** MongoDB连接源的实例资源 */
  Resource: string;
  /** MongoDB连接源是否为自建集群 */
  SelfBuilt: boolean;
  /** MongoDB连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** MongoDB连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
}

/** MongoDB修改连接源参数 */
declare interface MongoDBModifyConnectParam {
  /** MongoDB连接源的实例资源【不支持修改】 */
  Resource: string;
  /** MongoDB的连接port【不支持修改】 */
  Port?: number;
  /** MongoDB连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** MongoDB连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** MongoDB连接源的用户名 */
  UserName?: string;
  /** MongoDB连接源的密码 */
  Password?: string;
  /** MongoDB连接源是否为自建集群【不支持修改】 */
  SelfBuilt?: boolean;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
}

/** MongoDB类型入参 */
declare interface MongoDBParam {
  /** MongoDB的数据库名称 */
  Database: string;
  /** MongoDB的集群 */
  Collection: string;
  /** 是否复制存量数据，默认传参true */
  CopyExisting: boolean;
  /** 实例资源 */
  Resource: string;
  /** MongoDB的连接ip */
  Ip?: string;
  /** MongoDB的连接port */
  Port?: number;
  /** MongoDB数据库用户名 */
  UserName?: string;
  /** MongoDB数据库密码 */
  Password?: string;
  /** 监听事件类型，为空时表示全选。取值包括insert,update,replace,delete,invalidate,drop,dropdatabase,rename，多个类型间使用,逗号分隔 */
  ListeningEvent?: string;
  /** 主从优先级，默认主节点 */
  ReadPreference?: string;
  /** 聚合管道 */
  Pipeline?: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
}

/** MQTT连接源参数 */
declare interface MqttConnectParam {
  /** MQTT的连接port */
  Port: number;
  /** MQTT连接源的用户名 */
  UserName: string;
  /** MQTT连接源的密码 */
  Password: string;
  /** MQTT连接源的实例资源 */
  Resource: string;
  /** MQTT的连接ip */
  ServiceVip: string;
  /** MQTT Instance vpc-id */
  UniqVpcId: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
  /** 是否更新到关联的Dip任务 */
  IsUpdate?: boolean | null;
  /** MQTT连接源的实例资源地域, 跨地域时必填 */
  Region?: string;
  /** IP */
  Ip?: string;
}

/** 创建MQTT 为Source的Data Hub Task参数 */
declare interface MqttParam {
  /** 需要同步的MQTT Topic列表, CSV格式 */
  Topics: string;
  /** 用于控制会话的持久性。cleanSession 为true时，连接时会创建一个全新的会话。 cleanSession = false时，连接时会恢复之前的会话。 */
  CleanSession: boolean;
  /** MQTT instance-id */
  Resource?: string;
  /** MQTT实例VIP */
  Ip?: string;
  /** MQTT VIP 端口 */
  Port?: number;
  /** MQTT实例用户名 */
  UserName?: string;
  /** MQTT实例内账户密码 */
  Password?: string;
  /** QoS */
  Qos?: number;
  /** tasks.max 订阅Topic的并发Task个数, 默认为1; 当设置大于1时, 使用Shared Subscription */
  MaxTasks?: number;
  /** MQTT 实例的Service VIP */
  ServiceVip?: string;
  /** MQTT实例的VPC ID */
  UniqVpcId?: string;
  /** 是否为自建集群, MQTT只支持非自建集群 */
  SelfBuilt?: boolean;
  /** MQTT消息过滤sql语句 */
  SqlFilter?: string;
}

/** MySQL连接源参数 */
declare interface MySQLConnectParam {
  /** MySQL的连接port */
  Port: number;
  /** MySQL连接源的用户名 */
  UserName: string;
  /** MySQL连接源的密码 */
  Password: string;
  /** MySQL连接源的实例资源 */
  Resource: string;
  /** MySQL连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** MySQL连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean | null;
  /** 当type为TDSQL_C_MYSQL时，必填 */
  ClusterId?: string;
  /** Mysql 连接源是否为自建集群 */
  SelfBuilt?: boolean;
}

/** MySQL修改连接源参数 */
declare interface MySQLModifyConnectParam {
  /** MySQL连接源的实例资源【不支持修改】 */
  Resource: string;
  /** MySQL的连接port【不支持修改】 */
  Port?: number;
  /** MySQL连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** MySQL连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** MySQL连接源的用户名 */
  UserName?: string;
  /** MySQL连接源的密码 */
  Password?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** 当type为TDSQL_C_MYSQL时 */
  ClusterId?: string;
  /** 是否是自建的集群 */
  SelfBuilt?: boolean;
}

/** MySQL类型入参 */
declare interface MySQLParam {
  /** MySQL的数据库名称，"*"为全数据库 */
  Database: string;
  /** MySQL的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写，需要填入正则表达式时，格式为"数据库名\\.数据表名" */
  Table: string;
  /** 该MySQL在连接管理内的Id */
  Resource: string;
  /** 复制存量信息(schema_only不复制, initial全量)，默认值initial */
  SnapshotMode?: string;
  /** 存放MySQL的Ddl信息的Topic，为空则默认不存放 */
  DdlTopic?: string;
  /** "TABLE" 表示读取项为 table，"QUERY" 表示读取项为 query */
  DataSourceMonitorMode?: string;
  /** 当 "DataMonitorMode"="TABLE" 时，传入需要读取的 Table；当 "DataMonitorMode"="QUERY" 时，传入需要读取的查询 sql 语句 */
  DataSourceMonitorResource?: string;
  /** "TIMESTAMP" 表示增量列为时间戳类型，"INCREMENT" 表示增量列为自增 id 类型 */
  DataSourceIncrementMode?: string;
  /** 传入需要监听的列名称 */
  DataSourceIncrementColumn?: string;
  /** "HEAD" 表示复制存量 + 增量数据，"TAIL" 表示只复制增量数据 */
  DataSourceStartFrom?: string;
  /** "INSERT" 表示使用 Insert 模式插入，"UPSERT" 表示使用 Upsert 模式插入 */
  DataTargetInsertMode?: string;
  /** 当 "DataInsertMode"="UPSERT" 时，传入当前 upsert 时依赖的主键 */
  DataTargetPrimaryKeyField?: string;
  /** 表与消息间的映射关系 */
  DataTargetRecordMapping?: RecordMapping[];
  /** 事件路由到特定主题的正则表达式，默认为(.*) */
  TopicRegex?: string;
  /** TopicRegex的引用组，指定$1、$2等 */
  TopicReplacement?: string;
  /** 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键 */
  KeyColumns?: string;
  /** Mysql 是否抛弃解析失败的消息，默认为true */
  DropInvalidMessage?: boolean;
  /** 当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效 */
  DropCls?: DropCls;
  /** 输出格式，DEFAULT、CANAL_1、CANAL_2 */
  OutputFormat?: string;
  /** 当Table输入的是前缀时，该项值为true，否则为false */
  IsTablePrefix?: boolean;
  /** 如果该值为all，则DDL数据以及DML数据也会写入到选中的topic；若该值为dml，则只有DML数据写入到选中的topic */
  IncludeContentChanges?: string;
  /** 如果该值为true，且MySQL中"binlog_rows_query_log_events"配置项的值为"ON"，则流入到topic的数据包含原SQL语句；若该值为false，流入到topic的数据不包含原SQL语句 */
  IncludeQuery?: boolean;
  /** 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带 */
  RecordWithSchema?: boolean;
  /** 存放信令表的数据库名称 */
  SignalDatabase?: string;
  /** 输入的table是否为正则表达式，如果该选项以及IsTablePrefix同时为true，该选项的判断优先级高于IsTablePrefix */
  IsTableRegular?: boolean;
  /** 信号表 */
  SignalTable?: string | null;
  /** datetime 类型字段转换为时间戳的时区 */
  DateTimeZone?: string;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
}

/** 操作类型返回的Data结构 */
declare interface OperateResponseData {
  /** 流程Id */
  FlowId?: number;
  /** RouteIdDto */
  RouteDTO?: RouteDTO;
}

/** 分区实体 */
declare interface Partition {
  /** 分区ID */
  PartitionId?: number;
}

/** 分区和位移 */
declare interface PartitionOffset {
  /** 分区 */
  Partition?: string;
  /** 位点偏移量 */
  Offset?: number;
}

/** partition信息 */
declare interface Partitions {
  /** 分区 */
  Partition: number;
  /** partition 消费位移 */
  Offset: number;
}

/** PostgreSQL连接源参数 */
declare interface PostgreSQLConnectParam {
  /** PostgreSQL的连接port */
  Port: number;
  /** PostgreSQL连接源的用户名 */
  UserName: string;
  /** PostgreSQL连接源的密码 */
  Password: string;
  /** PostgreSQL连接源的实例资源 */
  Resource: string;
  /** PostgreSQL连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** PostgreSQL连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 当type为TDSQL_C_POSTGRESQL时，必填 */
  ClusterId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** PostgreSQL连接源是否为自建集群 */
  SelfBuilt?: boolean;
}

/** PostgreSQL修改连接源参数 */
declare interface PostgreSQLModifyConnectParam {
  /** PostgreSQL连接源的实例资源【不支持修改】 */
  Resource: string;
  /** PostgreSQL的连接port【不支持修改】 */
  Port?: number;
  /** PostgreSQL连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** PostgreSQL连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** PostgreSQL连接源的用户名 */
  UserName?: string;
  /** PostgreSQL连接源的密码 */
  Password?: string;
  /** 当type为TDSQL_C_POSTGRESQL时，该参数才有值【不支持修改】 */
  ClusterId?: string;
  /** 是否更新到关联的Datahub任务 */
  IsUpdate?: boolean;
  /** 是否为自建集群 */
  SelfBuilt?: boolean;
}

/** PostgreSQL类型入参 */
declare interface PostgreSQLParam {
  /** PostgreSQL的数据库名称 */
  Database: string;
  /** PostgreSQL的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"Schema名.数据表名"的格式进行填写，需要填入正则表达式时，格式为"Schema名\\.数据表名" */
  Table: string;
  /** 该PostgreSQL在连接管理内的Id */
  Resource: string;
  /** 插件名(decoderbufs/pgoutput)，默认为decoderbufs */
  PluginName: string;
  /** 复制存量信息(never增量, initial全量)，默认为initial */
  SnapshotMode?: string;
  /** 上游数据格式(JSON/Debezium), 当数据库同步模式为默认字段匹配时,必填 */
  DataFormat?: string;
  /** "INSERT" 表示使用 Insert 模式插入，"UPSERT" 表示使用 Upsert 模式插入 */
  DataTargetInsertMode?: string;
  /** 当 "DataInsertMode"="UPSERT" 时，传入当前 upsert 时依赖的主键 */
  DataTargetPrimaryKeyField?: string;
  /** 表与消息间的映射关系 */
  DataTargetRecordMapping?: RecordMapping[];
  /** 是否抛弃解析失败的消息，默认为true */
  DropInvalidMessage?: boolean;
  /** 输入的table是否为正则表达式 */
  IsTableRegular?: boolean;
  /** 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键 */
  KeyColumns?: string;
  /** 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带 */
  RecordWithSchema?: boolean;
}

/** 消息价格实体 */
declare interface Price {
  /** 折扣价 */
  RealTotalCost?: number;
  /** 原价 */
  TotalCost?: number;
}

/** 建立私有连接的参数 */
declare interface PrivateLinkParam {
  /** 客户实例的vip */
  ServiceVip: string;
  /** 客户实例的vpcId */
  UniqVpcId: string;
}

/** 普罗米修斯打通的vipVport */
declare interface PrometheusDTO {
  /** export类型（JmxExport\NodeExport） */
  Type?: string;
  /** vip */
  SourceIp?: string;
  /** vport */
  SourcePort?: number;
  /** broker地址 */
  BrokerIp?: string;
  /** VPC ID信息 */
  VpcId?: string;
  /** 子网ID信息 */
  SubnetId?: string;
}

/** Prometheus 监控返回 */
declare interface PrometheusResult {
  /** 返回的code，0为正常，非0为错误 */
  ReturnCode?: string;
  /** 成功消息 */
  ReturnMessage?: string;
  /** 操作型返回的Data数据,可能有flowId等 */
  Data?: OperateResponseData;
}

/** record 与数据库表的映射关系 */
declare interface RecordMapping {
  /** 消息的 key 名称 */
  JsonKey?: string | null;
  /** 消息类型 */
  Type?: string;
  /** 消息是否允许为空 */
  AllowNull?: boolean | null;
  /** 对应映射列名称 */
  ColumnName?: string | null;
  /** 数据库表额外字段 */
  ExtraInfo?: string | null;
  /** 当前列大小 */
  ColumnSize?: string | null;
  /** 当前列精度 */
  DecimalDigits?: string | null;
  /** 是否为自增列 */
  AutoIncrement?: boolean | null;
  /** 数据库表默认参数 */
  DefaultValue?: string | null;
}

/** 数据处理——Value处理参数——正则替换参数 */
declare interface RegexReplaceParam {
  /** 正则表达式 */
  Regex: string;
  /** 替换新值 */
  NewValue: string;
}

/** 地域实体对象 */
declare interface Region {
  /** 地域ID */
  RegionId?: number;
  /** 地域名称 */
  RegionName?: string;
  /** 区域名称 */
  AreaName?: string;
  /** 地域代码 */
  RegionCode?: string;
  /** 地域代码（V3版本） */
  RegionCodeV3?: string;
  /** NONE:默认值不支持任何特殊类型 实例类型 */
  Support?: string;
  /** 是否支持ipv6, 0：表示不支持，1：表示支持 */
  Ipv6?: number;
  /** 是否支持跨可用区, 0：表示不支持，1：表示支持 */
  MultiZone?: number;
}

/** RenewCkafkaInstance接口出参bigDealIds */
declare interface RenewCkafkaInstanceResp {
  /** 订单号 */
  BigDealId?: string;
  /** 子订单号 */
  DealName?: string;
}

/** 数据处理——Value处理参数——替换参数 */
declare interface ReplaceParam {
  /** 被替换值 */
  OldValue: string;
  /** 替换值 */
  NewValue: string;
}

/** 路由实体对象 */
declare interface Route {
  /** 实例接入方式0：PLAINTEXT (明文方式，没有带用户信息老版本及社区版本都支持)1：SASL_PLAINTEXT（明文方式，不过在数据开始时，会通过SASL方式登录鉴权，仅社区版本支持）2：SSL（SSL加密通信，没有带用户信息，老版本及社区版本都支持）3：SASL_SSL（SSL加密通信，在数据开始时，会通过SASL方式登录鉴权，仅社区版本支持） */
  AccessType?: number;
  /** 路由Id */
  RouteId?: number;
  /** 路由网络类型(3:vpc路由;7:内部支撑路由;1:公网路由) */
  VipType?: number;
  /** 虚拟IP列表 */
  VipList?: VipEntity[];
  /** 域名 */
  Domain?: string | null;
  /** 域名port */
  DomainPort?: number | null;
  /** 时间戳 */
  DeleteTimestamp?: string;
  /** 子网Id */
  Subnet?: string | null;
  /** 虚拟IP列表(1对1 broker节点) */
  BrokerVipList?: VipEntity[];
  /** 私有网络Id */
  VpcId?: string | null;
  /** 备注信息 */
  Note?: string | null;
  /** 路由的状态。1: 创建中，2: 创建成功，3: 创建失败，4: 删除中，6: 删除失败 */
  Status?: number | null;
}

/** RouteDTO */
declare interface RouteDTO {
  /** 路由Id */
  RouteId?: number;
}

/** 路由列表过滤器 */
declare interface RouteFilter {
  /** 过滤名称,目前支持security-group-id,按安全组关联过滤 */
  Name?: string;
  /** 过滤值,当过滤名称为security-group-id时仅支持传单个value */
  Values?: string[];
  /** 过滤关系,支持IN和NOT_IN,默认为IN */
  Relation?: string;
}

/** 数据处理ROW输出格式配置 */
declare interface RowParam {
  /** 行内容，KEY_VALUE，VALUE */
  RowContent: string;
  /** key和value间的分隔符 */
  KeyValueDelimiter?: string;
  /** 元素建的分隔符 */
  EntryDelimiter?: string;
}

/** 数据处理——数据处理参数 */
declare interface SMTParam {
  /** 数据处理KEY */
  Key: string;
  /** 操作，DATE系统预设-时间戳，CUSTOMIZE自定义，MAPPING映射，JSONPATH */
  Operate: string;
  /** 数据类型，ORIGINAL原始，STRING，INT64，FLOAT64，BOOLEAN，MAP，ARRAY */
  SchemeType: string;
  /** 数据处理VALUE */
  Value?: string;
  /** VALUE处理 */
  ValueOperate?: ValueParam;
  /** 原始VALUE */
  OriginalValue?: string;
  /** VALUE处理链 */
  ValueOperates?: ValueParam[];
}

/** SQLServer连接源参数 */
declare interface SQLServerConnectParam {
  /** SQLServer的连接port */
  Port: number;
  /** SQLServer连接源的用户名 */
  UserName: string;
  /** SQLServer连接源的密码 */
  Password: string;
  /** SQLServer连接源的实例资源 */
  Resource: string;
  /** SQLServer连接源的实例vip，当为腾讯云实例时，必填 */
  ServiceVip?: string;
  /** SQLServer连接源的vpcId，当为腾讯云实例时，必填 */
  UniqVpcId?: string;
  /** 是否更新到关联的Dip任务 */
  IsUpdate?: boolean;
}

/** SQLServer修改连接源参数 */
declare interface SQLServerModifyConnectParam {
  /** SQLServer连接源的实例资源【不支持修改】 */
  Resource: string;
  /** SQLServer的连接port【不支持修改】 */
  Port?: number;
  /** SQLServer连接源的实例vip【不支持修改】 */
  ServiceVip?: string;
  /** SQLServer连接源的vpcId【不支持修改】 */
  UniqVpcId?: string;
  /** SQLServer连接源的用户名 */
  UserName?: string;
  /** SQLServer连接源的密码 */
  Password?: string;
  /** 是否更新到关联的Dip任务 */
  IsUpdate?: boolean;
}

/** SQLServer类型入参 */
declare interface SQLServerParam {
  /** SQLServer的数据库名称 */
  Database: string;
  /** SQLServer的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写 */
  Table: string;
  /** 该SQLServer在连接管理内的Id */
  Resource: string;
  /** 复制存量信息(schema_only增量, initial全量)，默认为initial */
  SnapshotMode?: string;
}

/** 各版本销售信息 */
declare interface SaleInfo {
  /** 手动设置的flag标志，true表示售罄，false表示可售。 */
  Flag?: boolean;
  /** ckafka版本号(1.1.1/2.4.2/0.10.2/3.9.2) */
  Version?: string;
  /** 专业版、标准版标志 */
  Platform?: string;
  /** 售罄标志：true售罄 */
  SoldOut?: boolean;
}

/** 实例缩容应答 */
declare interface ScalingDownResp {
  /** 订单号列表 */
  DealNames?: string[];
}

/** Scf类型入参 */
declare interface ScfParam {
  /** SCF云函数函数名 */
  FunctionName: string;
  /** SCF云函数命名空间, 默认为default */
  Namespace?: string;
  /** SCF云函数版本及别名, 默认为$DEFAULT */
  Qualifier?: string;
  /** 每批最大发送消息数, 默认为1000 */
  BatchSize?: number;
  /** SCF调用失败后重试次数, 默认为5 */
  MaxRetries?: number;
}

/** 数据处理——二次解析参数 */
declare interface SecondaryAnalyseParam {
  /** 分隔符 */
  Regex: string;
}

/** 安全组路由信息 */
declare interface SecurityGroupRoute {
  /** 路由信息 */
  InstanceRoute?: InstanceRoute;
  /** 关联的安全组列表 */
  SecurityGroupIds?: string[];
  /** ckafka集群实例名称 */
  InstanceName?: string;
  /** 路由vpcId */
  VpcId?: string;
  /** 路由vip */
  Vip?: string;
}

/** 安全组路由操作结果返回值 */
declare interface SecurityGroupRouteOperateResp {
  /** 操作返回的code，0为正常，非0为错误 */
  ReturnCode?: string | null;
  /** 操作返回的信息 */
  ReturnMessage?: string | null;
}

/** 安全组路由信息返回结果 */
declare interface SecurityGroupRouteResp {
  /** 符合条件的安全组路由信息总数 */
  TotalCount?: number;
  /** 符合条件的安全组路由信息列表 */
  SecurityGroupRoutes?: SecurityGroupRoute[];
}

/** 值支持一拆多，即将一个值拆为一个数组 */
declare interface SplitParam {
  /** 分隔符 */
  Regex: string;
}

/** 订阅信息实体 */
declare interface SubscribedInfo {
  /** 订阅的主题名 */
  TopicName?: string;
  /** 订阅的分区 */
  Partition?: number[];
  /** 分区offset信息 */
  PartitionOffset?: PartitionOffset[];
  /** 订阅的主题ID */
  TopicId?: string;
}

/** 数据处理——Value处理参数——截取参数 */
declare interface SubstrParam {
  /** 截取起始位置 */
  Start: number;
  /** 截取截止位置 */
  End: number;
}

/** Table、Topic路由 */
declare interface TableMapping {
  /** 库名 */
  Database: string;
  /** 表名，多个表,（逗号）隔开 */
  Table: string;
  /** Topic名称 */
  Topic: string;
  /** Topic ID */
  TopicId: string;
}

/** 实例详情中的标签对象 */
declare interface Tag {
  /** 标签的key */
  TagKey: string;
  /** 标签的值 */
  TagValue: string;
}

/** Tdw类型入参 */
declare interface TdwParam {
  /** Tdw的bid */
  Bid: string;
  /** Tdw的tid */
  Tid: string;
  /** 默认true */
  IsDomestic?: boolean;
  /** TDW地址，默认tl-tdbank-tdmanager.tencent-distribute.com */
  TdwHost?: string;
  /** TDW端口，默认8099 */
  TdwPort?: number;
}

/** 限流规则详情 */
declare interface ThrottleRuleDetail {
  /** 限流规则标识 */
  ThrottleRuleId?: number;
  /** 限流类型枚举值：1： 用户/客户端限流2： 消费组限流3： topic限流 */
  ThrottleType?: number;
  /** 客户端id */
  ClientId?: string;
  /** 用户名 */
  UserName?: string;
  /** 消费限流值,单位MB/s */
  ConsumeThrottle?: number;
  /** 更新时间 */
  UpdateTime?: string;
  /** topic名称 */
  TopicName?: string;
  /** topicId */
  TopicId?: string;
}

/** 限流规则列表返回 */
declare interface ThrottleRuleResult {
  /** 总数量 */
  TotalCount?: number;
  /** 规则列表 */
  ThrottleRuleList?: ThrottleRuleDetail[];
}

/** 返回的topic对象 */
declare interface Topic {
  /** 主题的ID */
  TopicId?: string;
  /** 主题的名称 */
  TopicName?: string;
  /** 备注 */
  Note?: string | null;
}

/** 主题详情 */
declare interface TopicDetail {
  /** 主题名 */
  TopicName?: string;
  /** 主题Id */
  TopicId?: string;
  /** 分区数 */
  PartitionNum?: number;
  /** topic副本数 最小值 1,最大值 3 */
  ReplicaNum?: number;
  /** 备注 */
  Note?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 是否开启ip鉴权白名单，true表示开启，false表示不开启 */
  EnableWhiteList?: boolean;
  /** ip白名单中ip个数 */
  IpWhiteListCount?: number;
  /** 数据备份cos bucket: 转存到cos 的bucket地址 */
  ForwardCosBucket?: string;
  /** 数据备份cos 状态： 1 不开启数据备份，0 开启数据备份 */
  ForwardStatus?: number;
  /** 数据备份到cos的周期频率 */
  ForwardInterval?: number;
  /** 高级配置 */
  Config?: Config;
  /** 消息保留时间配置(用于动态配置变更记录) */
  RetentionTimeConfig?: TopicRetentionTimeConfigRsp;
  /** 0:正常，1：已删除，2：删除中 */
  Status?: number;
  /** 标签列表 */
  Tags?: Tag[] | null;
}

/** topic 流量排行 */
declare interface TopicFlowRanking {
  /** 主题Id */
  TopicId?: string;
  /** 主题名称 */
  TopicName?: string;
  /** 分区数 */
  PartitionNum?: number;
  /** 副本数 */
  ReplicaNum?: number;
  /** Topic 流量,单位MB(设置date时以sum方式聚合) */
  TopicTraffic?: string;
  /** Topic 消息堆积 */
  MessageHeap?: number;
}

/** topic 生产消息数据，消费者数据 */
declare interface TopicFlowRankingResult {
  /** Topic 流量数组 */
  TopicFlow?: TopicFlowRanking[];
  /** 消费者组消费速度排行速度 */
  ConsumeSpeed?: ConsumerGroupSpeed[];
  /** Topic 消息堆积/占用磁盘排行 */
  TopicMessageHeap?: TopicMessageHeapRanking[];
  /** Broker Ip 列表 */
  BrokerIp?: string[];
  /** 单个broker 节点 Topic占用的数据大小 */
  BrokerTopicData?: BrokerTopicData[];
  /** 单个Broker 节点Topic 流量的大小(单位MB) */
  BrokerTopicFlowData?: BrokerTopicFlowData[];
}

/** topic副本及详细信息 */
declare interface TopicInSyncReplicaInfo {
  /** 分区名称 */
  Partition?: string;
  /** Leader Id */
  Leader?: number;
  /** 副本集 */
  Replica?: string;
  /** ISR */
  InSyncReplica?: string;
  /** 起始Offset */
  BeginOffset?: number;
  /** 末端Offset */
  EndOffset?: number;
  /** 消息数 */
  MessageCount?: number;
  /** 未同步副本集 */
  OutOfSyncReplica?: string;
}

/** Topic 副本及详情数据集合 */
declare interface TopicInSyncReplicaResult {
  /** Topic详情及副本合集 */
  TopicInSyncReplicaList?: TopicInSyncReplicaInfo[];
  /** 总计个数 */
  TotalCount?: number;
}

/** topic消息堆积、占用磁盘排行 */
declare interface TopicMessageHeapRanking {
  /** 主题ID */
  TopicId?: string;
  /** 主题名称 */
  TopicName?: string;
  /** 分区数 */
  PartitionNum?: number;
  /** 副本数 */
  ReplicaNum?: number;
  /** Topic 流量，单位为MB。 */
  TopicTraffic?: string;
  /** topic消息堆积/占用磁盘，单位为Bytes。 */
  MessageHeap?: number;
}

/** Topic配置 */
declare interface TopicParam {
  /** 单独售卖Topic的Topic名称 */
  Resource: string;
  /** Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp */
  OffsetType?: string | null;
  /** Offset类型为timestamp时必传，传时间戳，精确到秒 */
  StartTime?: number | null;
  /** Topic的TopicId【出参】 */
  TopicId?: string;
  /** 写入Topic时是否进行压缩，不开启填"none"，开启的话，可选择"gzip", "snappy", "lz4"中的一个进行填写。 */
  CompressionType?: string;
  /** 使用的Topic是否需要自动创建（目前只支持SOURCE流入任务） */
  UseAutoCreateTopic?: boolean;
  /** 源topic消息1条扩增成msgMultiple条写入目标topic(该参数目前只有ckafka流入ckafka适用) */
  MsgMultiple?: number;
}

/** 分区详情 */
declare interface TopicPartitionDO {
  /** Partition 分区ID */
  Partition?: number;
  /** Leader 运行状态，0表示正常运行 */
  LeaderStatus?: number;
  /** ISR 个数 */
  IsrNum?: number;
  /** 副本个数 */
  ReplicaNum?: number;
}

/** 统一返回的TopicResponse */
declare interface TopicResult {
  /** 返回的主题信息列表 */
  TopicList?: Topic[];
  /** 符合条件的 topic 数量 */
  TotalCount?: number;
}

/** Topic消息保留时间配置返回信息 */
declare interface TopicRetentionTimeConfigRsp {
  /** 期望值，即用户配置的Topic消息保留时间(单位分钟) */
  Expect?: number;
  /** 当前值，即当前生效值(可能存在动态调整，单位分钟) */
  Current?: number;
  /** 最近变更时间 */
  ModTimeStamp?: number;
}

/** DescribeTopicSubscribeGroup接口出参 */
declare interface TopicSubscribeGroup {
  /** 总数 */
  TotalCount?: number;
  /** 消费分组状态数量信息 */
  StatusCountInfo?: string;
  /** 消费分组信息 */
  GroupsInfo?: GroupInfoResponse[];
  /** 此次请求是否异步的状态。实例里分组较少的会直接返回结果,Status为1。当分组较多时,会异步更新缓存，Status为0时不会返回分组信息，直至Status为1更新完毕返回结果。 */
  Status?: number;
}

/** 数据处理参数 */
declare interface TransformParam {
  /** 解析格式，JSON，DELIMITER分隔符，REGULAR正则提取 */
  AnalysisFormat: string;
  /** 输出格式 */
  OutputFormat: string;
  /** 是否保留解析失败数据 */
  FailureParam: FailureParam;
  /** 原始数据 */
  Content: string;
  /** 数据来源，TOPIC从源topic拉取，CUSTOMIZE自定义 */
  SourceType: string;
  /** 分隔符、正则表达式 */
  Regex?: string;
  /** Map */
  MapParam?: MapParam[];
  /** 过滤器 */
  FilterParam?: FilterMapParam[];
  /** 测试结果 */
  Result?: string;
  /** 解析结果 */
  AnalyseResult?: MapParam[];
  /** 底层引擎是否使用eb */
  UseEventBus?: boolean;
}

/** 数据处理参数 */
declare interface TransformsParam {
  /** 原始数据 */
  Content: string;
  /** 处理链 */
  FieldChain: FieldParam[];
  /** 过滤器 */
  FilterParam?: FilterMapParam[];
  /** 失败处理 */
  FailureParam?: FailureParam;
  /** 测试结果 */
  Result?: string;
  /** 数据来源 */
  SourceType?: string;
  /** 输出格式，JSON，ROW，默认为JSON */
  OutputFormat?: string;
  /** 输出格式为ROW必填 */
  RowParam?: RowParam;
  /** 是否保留数据源Topic元数据信息（源Topic、Partition、Offset），默认为false */
  KeepMetadata?: boolean;
  /** 数组解析 */
  BatchAnalyse?: BatchAnalyseParam;
}

/** Url解析 */
declare interface UrlDecodeParam {
  /** 编码 */
  CharsetName?: string;
}

/** 用户实体 */
declare interface User {
  /** 用户id */
  UserId?: number;
  /** 用户名称 */
  Name?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 最后更新时间 */
  UpdateTime?: string;
}

/** 数据处理——Value处理参数 */
declare interface ValueParam {
  /** 处理模式，REPLACE替换，SUBSTR截取，DATE日期转换，TRIM去除前后空格，REGEX_REPLACE正则替换，URL_DECODE，LOWERCASE转换为小写 */
  Type: string;
  /** 替换，TYPE=REPLACE时必传 */
  Replace?: ReplaceParam | null;
  /** 截取，TYPE=SUBSTR时必传 */
  Substr?: SubstrParam | null;
  /** 时间转换，TYPE=DATE时必传 */
  Date?: DateParam | null;
  /** 正则替换，TYPE=REGEX_REPLACE时必传 */
  RegexReplace?: RegexReplaceParam | null;
  /** 值支持一拆多，TYPE=SPLIT时必传 */
  Split?: SplitParam | null;
  /** key-value二次解析，TYPE=KV时必传 */
  KV?: KVParam | null;
  /** 处理结果 */
  Result?: string | null;
  /** JsonPath替换，TYPE=JSON_PATH_REPLACE时必传 */
  JsonPathReplace?: JsonPathReplaceParam | null;
  /** Url解析 */
  UrlDecode?: UrlDecodeParam | null;
  /** 小写字符解析 */
  Lowercase?: LowercaseParam | null;
}

/** 虚拟IP实体 */
declare interface VipEntity {
  /** 虚拟IP */
  Vip?: string;
  /** 虚拟端口 */
  Vport?: string;
}

/** zone信息实体 */
declare interface ZoneInfo {
  /** 可用区 */
  ZoneId?: string;
  /** 是否内部APP枚举值：0： 外部1： 内部默认值：0 */
  IsInternalApp?: number;
  /** 应用标识 */
  AppId?: number;
  /** 可用区是否售罄标识，true表示已售罄，false表示未售罄。 */
  Flag?: boolean;
  /** 可用区名称 */
  ZoneName?: string;
  /** 可用区状态枚举值：3： 开启4： 关闭可用区状态以SoldOut为准 */
  ZoneStatus?: number;
  /** 额外标识 */
  Exflag?: string;
  /** true为售罄，false为未售罄 */
  SoldOut?: string;
  /** 标准版售罄信息 */
  SalesInfo?: SaleInfo[];
  /** 额外标识 */
  ExtraFlag?: string;
}

declare interface AclResponse {
  /** 符合条件的总数据条数 */
  TotalCount?: number;
  /** ACL列表 */
  AclList?: Acl[];
}

declare interface AssociateRoutesSecurityGroupRequest {
  /** 绑定路由的列表 */
  InstanceRoutes: InstanceRoute[];
  /** 安全组id */
  SecurityGroupId: string;
}

declare interface AssociateRoutesSecurityGroupResponse {
  /** 返回结果 */
  Result?: SecurityGroupRouteOperateResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AuthorizeTokenRequest {
  /** ckafka集群实例Id, 可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 用户 */
  User: string;
  /** token串 */
  Tokens: string;
}

declare interface AuthorizeTokenResponse {
  /** 0 成功 */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchCreateAclRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** Acl资源类型，(2:TOPIC） */
  ResourceType: number;
  /** 资源列表数组，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取。 */
  ResourceNames: string[];
  /** 设置的ACL规则列表，可通过[DescribeAclRule](https://cloud.tencent.com/document/product/597/89217)接口获取。 */
  RuleList: AclRuleInfo[];
}

declare interface BatchCreateAclResponse {
  /** 状态码：0-修改成功，否则修改失败 */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchModifyGroupOffsetsRequest {
  /** 消费分组名称取值参考：DescribeGroup */
  GroupName: string;
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** partition信息 */
  Partitions: Partitions[];
  /** 指定topic，默认所有topic取值参考：DescribeTopic */
  TopicName?: string[];
}

declare interface BatchModifyGroupOffsetsResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchModifyTopicAttributesRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 主题属性列表 (同一个批次最多支持10个)，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取 */
  Topic: BatchModifyTopicInfo[];
}

declare interface BatchModifyTopicAttributesResponse {
  /** 返回结果 */
  Result?: BatchModifyTopicResultDTO[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelAuthorizationTokenRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 用户 */
  User: string;
  /** token串 */
  Tokens: string;
}

declare interface CancelAuthorizationTokenResponse {
  /** 0 成功 非0 失败 */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CdcClusterResponse {
  /** 任务ID */
  TaskId?: number;
}

declare interface CheckCdcClusterRequest {
  /** 任务ID */
  TaskId: number;
}

declare interface CheckCdcClusterResponse {
  /** 返回结果状态Success */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ConsumerGroupResponse {
  /** 符合条件的消费组数量 */
  TotalCount?: number;
  /** 主题列表 */
  TopicList?: ConsumerGroupTopic[];
  /** 消费分组List */
  GroupList?: ConsumerGroup[];
  /** 所有分区数量 */
  TotalPartition?: number;
  /** 监控的分区列表 */
  PartitionListForMonitor?: Partition[];
  /** 主题总数 */
  TotalTopic?: number;
  /** 监控的主题列表 */
  TopicListForMonitor?: ConsumerGroupTopic[];
  /** 监控的组列表 */
  GroupListForMonitor?: Group[];
}

declare interface CreateAclRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER) */
  ResourceType: number;
  /** Acl操作方式，(2:ALL，3:READ，4:WRITE，5:CREATE，6:DELETE，7:ALTER，8:DESCRIBE，9:CLUSTER_ACTION，10:DESCRIBE_CONFIGS，11:ALTER_CONFIGS，12:IDEMPOTENT_WRITE) */
  Operation: number;
  /** 权限类型，(2:DENY，3:ALLOW)，当前ckafka支持ALLOW(相当于白名单)，其它用于后续兼容开源kafka的acl时使用 */
  PermissionType: number;
  /** 资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。 */
  ResourceName?: string;
  /** 默认为*，表示任何host都可以访问。支持填写IP或网段，支持“;”分隔。 */
  Host?: string;
  /** 用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户。传入时需要加 User: 前缀,如用户A则传入User:A。 */
  Principal?: string;
  /** 资源名称列表,Json字符串格式。ResourceName和resourceNameList只能指定其中一个。 */
  ResourceNameList?: string;
}

declare interface CreateAclResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAclRuleRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** Acl资源类型,目前只支持Topic,枚举值列表：Topic */
  ResourceType: string;
  /** ACL规则匹配类型，目前支持前缀匹配与预设策略，枚举值列表：PREFIXED/PRESET */
  PatternType: string;
  /** 规则名称 */
  RuleName: string;
  /** 设置的ACL规则列表 */
  RuleList: AclRuleInfo[];
  /** 表示前缀匹配的前缀的值 (当PatternType取值为PREFIXED时，此参数必填) */
  Pattern?: string;
  /** 预设ACL规则是否应用到新增的topic中。默认为0，表示否。取值为1时表示是。 */
  IsApplied?: number;
  /** ACL规则的备注 */
  Comment?: string;
}

declare interface CreateAclRuleResponse {
  /** 规则的唯一表示Key */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCdcClusterRequest {
  /** cdc的id */
  CdcId: string;
  /** vpcId,一个地域只有唯一一个vpcid用于CDC */
  CdcVpcId: string;
  /** 每个CDC集群有唯一一个子网ID */
  CdcSubnetId: string;
  /** 所在可用区ID */
  ZoneId: number;
  /** 实例带宽,单位MB/s; 最小值:20MB/s, 高级版最大值:360MB/s,专业版最大值:100000MB/s 标准版固定带宽规格: 40MB/s, 100MB/s, 150MB/s */
  Bandwidth: number;
  /** cdc集群的总磁盘 */
  DiskSize: number;
  /** ckafka集群实例磁盘类型 */
  DiskType: string;
  /** 系统盘类型 */
  SystemDiskType: string;
}

declare interface CreateCdcClusterResponse {
  /** 无 */
  Result?: CdcClusterResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConnectResourceRequest {
  /** 连接源名称 */
  ResourceName: string;
  /** 连接源类型 */
  Type: string;
  /** 连接源描述 */
  Description?: string;
  /** Dts配置，Type为DTS时必填 */
  DtsConnectParam?: DtsConnectParam;
  /** MongoDB配置，Type为MONGODB时必填 */
  MongoDBConnectParam?: MongoDBConnectParam;
  /** Es配置，Type为ES时必填 */
  EsConnectParam?: EsConnectParam;
  /** ClickHouse配置，Type为CLICKHOUSE时必填 */
  ClickHouseConnectParam?: ClickHouseConnectParam;
  /** MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时必填 */
  MySQLConnectParam?: MySQLConnectParam;
  /** PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填 */
  PostgreSQLConnectParam?: PostgreSQLConnectParam;
  /** MariaDB配置，Type为MARIADB时必填 */
  MariaDBConnectParam?: MariaDBConnectParam;
  /** SQLServer配置，Type为SQLSERVER时必填 */
  SQLServerConnectParam?: SQLServerConnectParam;
  /** Doris 配置，Type为 DORIS 时必填 */
  DorisConnectParam?: DorisConnectParam;
  /** Kafka配置，Type为 KAFKA 时必填 */
  KafkaConnectParam?: KafkaConnectParam;
  /** MQTT配置，Type为 MQTT 时必填 */
  MqttConnectParam?: MqttConnectParam;
  /** Iceberg配置，Type为ICEBERG时必填 */
  IcebergConnectParam?: IcebergConnectParam;
  /** 标签列表 */
  Tags?: Tag[];
}

declare interface CreateConnectResourceResponse {
  /** 连接源的Id */
  Result?: ConnectResourceResourceIdResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConsumerRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 消费分组名称 */
  GroupName: string;
  /** 主题名，TopicName、TopicNameList 需要显示指定一个存在的主题名 */
  TopicName?: string;
  /** 主题名列表 */
  TopicNameList?: string[];
}

declare interface CreateConsumerResponse {
  /** 创建消费者组返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatahubTaskRequest {
  /** 任务名称,只能以字母起始,允许包含字母、数字、- 、. 、 下划线且长度不超过64 (、为分割符号规则不包含) */
  TaskName: string;
  /** 任务类型，SOURCE数据接入，SINK数据流出 */
  TaskType: string;
  /** 数据源 */
  SourceResource?: DatahubResource;
  /** 数据目标 */
  TargetResource?: DatahubResource;
  /** 数据处理规则 */
  TransformParam?: TransformParam;
  /** 实例连接参数【已废弃】 */
  PrivateLinkParam?: PrivateLinkParam;
  /** 选择所要绑定的SchemaId */
  SchemaId?: string;
  /** 数据处理规则 */
  TransformsParam?: TransformsParam;
  /** 任务Id */
  TaskId?: string;
  /** 标签列表 */
  Tags?: Tag[];
  /** 任务描述信息 */
  Description?: string;
}

declare interface CreateDatahubTaskResponse {
  /** 返回结果 */
  Result?: CreateDatahubTaskRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDatahubTopicRequest {
  /** 名称，字符串长度不超过 128 个字符。必须以当前用户的实际 AppId 和连字符（-）开头，其余部分仅支持字母、数字和连字符（-）。AppId 可通过 GetUserAppId 接口获取。 */
  Name: string;
  /** Partition个数，最大值为500，大于0 */
  PartitionNum: number;
  /** 消息保留时间，单位ms，当前最小值为60000ms */
  RetentionMs: number;
  /** 主题备注，是一个不超过 64 个字符的字符串，可以包含字母、数字和横划线(-)。 */
  Note?: string;
  /** 标签列表 */
  Tags?: Tag[];
}

declare interface CreateDatahubTopicResponse {
  /** 返回创建结果 */
  Result?: DatahubTopicResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInstancePreRequest {
  /** ckafka集群实例Name，是一个不超过 128 个字符的任意字符串。 */
  InstanceName: string;
  /** 可用区。当购买多可用区实例时，当前参数为主可用区。 查看可用区 */
  ZoneId: number;
  /** 预付费购买时长，例如 "1m",就是一个月,取值范围 1m~36m */
  Period: string;
  /** 国际站标准版实例规格。目前只有国际站标准版使用当前字段区分规格，国内站标准版使用峰值带宽区分规格。除了国际站标准版外的所有实例填写 1 即可。国际站标准版实例：入门型(general)]填写1；[标准型(standard)]填写2；[进阶型(advanced)]填写3；[容量型(capacity)]填写4；[高阶型1(specialized-1)]填写5；[高阶型2(specialized-2)]填写6；[高阶型3(specialized-3)]填写7；[高阶型4(specialized-4)]填写8。 */
  InstanceType: number;
  /** 私有网络Id */
  VpcId: string;
  /** 子网id */
  SubnetId: string;
  /** 可选。实例日志的最长保留时间，单位分钟，不填默认为1440（1天），可设置范围为1分钟到90天。 */
  MsgRetentionTime?: number;
  /** 创建实例时可以选择集群Id, 该入参表示集群Id */
  ClusterId?: number;
  /** 预付费自动续费标记，0表示默认状态(用户未设置，即初始状态)， 1表示自动续费，2表示明确不自动续费(用户设置) */
  RenewFlag?: number;
  /** CKafka版本号[2.4.1, 2.4.2, 2.8.1, 3.2.3, 3.9.2], 默认取值是2.4.1。2.4.1 与 2.4.2 属于同一个版本，传任意一个均可。 */
  KafkaVersion?: string;
  /** 实例类型: [标准版实例]填写 "standard" (默认), [专业版实例]填写 "profession",[高级版实例]填写"premium" */
  SpecificationsType?: string;
  /** 磁盘大小，如果跟控制台规格配比不相符，则无法创建成功。默认取值为500，步长设置为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122562 */
  DiskSize?: number;
  /** 实例带宽,默认值为40，单位MB/s; 最小值:20MB/s, 高级版最大值:360MB/s,专业版最大值:100000MB/s 标准版固定带宽规格: 40MB/s, 100MB/s, 150MB/s。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/11745 */
  BandWidth?: number;
  /** 分区大小，如果跟控制台规格配比不相符，则无法创建成功。默认值为800，步长为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122563 */
  Partition?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 专业版/高级版实例磁盘类型，标准版实例不需要填写。枚举值：CLOUD_SSD： SSD云硬盘CLOUD_PREMIUM： 高性能云硬盘默认值：CLOUD_PREMIUM */
  DiskType?: string;
  /** 是否创建跨可用区实例，当前参数为 true 时，zoneIds必填 */
  MultiZoneFlag?: boolean;
  /** 可用区列表，购买多可用区实例时为必填项 */
  ZoneIds?: number[];
  /** 公网带宽大小，单位 Mbps。默认是没有加上免费 3Mbps 带宽。例如总共需要 3Mbps 公网带宽，此处传 0；总共需要 6Mbps 公网带宽，此处传 3。默认值为 0。需要保证传入参数为 3 的整数倍 */
  PublicNetworkMonthly?: number;
  /** 购买实例数量。非必填，默认值为 1。当传入该参数时，会创建多个 instanceName 加后缀区分的实例 */
  InstanceNum?: number;
  /** 是否自动选择代金券:1-是;0否。默认为0 */
  AutoVoucher?: number;
  /** 弹性带宽开关 0不开启 1开启（0默认） */
  ElasticBandwidthSwitch?: number;
  /** 自定义证书Id,仅当SpecificationsType为profession时生效,支持自定义证书能力可通过DescribeCertificateDetail接口获取 */
  CustomSSLCertId?: string;
  /** 弹性存储开关枚举值：0： 关闭1： 开启默认值：0 */
  StoreQuantityType?: number;
}

declare interface CreateInstancePreResponse {
  /** 返回结果 */
  Result?: CreateInstancePreResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMetaAndDataSyncDatahubTaskRequest {
  /** 任务名称64字符内 */
  TaskName: string;
  /** 同步源连接参数格式：resource-test */
  SourceResourceId: string;
  /** 同步目标连接参数格式：resource-test */
  TargetResourceId: string;
  /** 标签列表 */
  Tags?: Tag[];
  /** Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp枚举值：earliest： 最开始位置latest： 最新位置timestamp： 时间点位置 */
  OffsetType?: string;
  /** 正则匹配Topic列表与TopicList参数二选一 */
  TopicRegularExpression?: string;
  /** 多选topic列表与TopicRegularExpression参数二选一 */
  TopicList?: string[];
  /** Topic 前缀 */
  Prefix?: string;
  /** Topic前缀分隔符仅支持 "." / "-" / "_" */
  Separator?: string;
  /** 连接器任务描述128字符内 */
  Description?: string;
}

declare interface CreateMetaAndDataSyncDatahubTaskResponse {
  /** 返回结果 */
  Result?: CreateDatahubTaskRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMetaDataAndOffsetSyncDatahubTaskRequest {
  /** 任务名称参数格式：task-test64字符内 */
  TaskName: string;
  /** 同步源连接参数格式：resource-test */
  SourceResourceId: string;
  /** 同步目标链接参数格式：resource-test */
  TargetResourceId: string;
  /** 连接器任务描述128字符内 */
  Description?: string;
  /** Offset类型，最开始位置earliest，最新位置latest枚举值：earliest： 最开始位置latest： 最新位置 */
  OffsetType?: string;
  /** 正则匹配Topic列表与TopicList参数二选一 */
  TopicRegularExpression?: string;
  /** 多选topic列表与TopicRegularExpression参数二选一 */
  TopicList?: string[];
  /** Topic 前缀 */
  Prefix?: string;
  /** Topic前缀分隔符仅支持 "." / "-" / "_" */
  Separator?: string;
  /** 标签列表 */
  Tags?: Tag[];
}

declare interface CreateMetaDataAndOffsetSyncDatahubTaskResponse {
  /** 返回结果 */
  Result?: CreateDatahubTaskRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMetaSyncDatahubTaskRequest {
  /** 连接器任务名称64字符内 */
  TaskName: string;
  /** 同步源连接参数格式：resource-test */
  SourceResourceId: string;
  /** 同步目标连接参数格式：resource-test */
  TargetResourceId: string;
  /** 连接器任务描述128字符内 */
  Description?: string;
  /** 标签列表 */
  Tags?: Tag[];
}

declare interface CreateMetaSyncDatahubTaskResponse {
  /** 返回结果 */
  Result?: CreateDatahubTaskRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePartitionRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取 */
  TopicName: string;
  /** 主题分区个数，传入参数为修改后的分区数，而不是增加的分区数，因此传入参数需要大于当前主题分区个数。 */
  PartitionNum: number;
}

declare interface CreatePartitionResponse {
  /** 返回的结果集 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePostPaidInstanceRequest {
  /** 私有网络Id,可通过DescribeVpcs接口获取 */
  VpcId: string;
  /** 子网Id,可通过DescribeSubnets接口获取 */
  SubnetId: string;
  /** ckafka集群实例名称，是一个长度不超过128的任意字符。 */
  InstanceName?: string;
  /** 国际站标准版实例规格。目前只有国际站标准版使用当前字段区分规格，国内站标准版使用峰值带宽区分规格。除了国际站标准版外的所有实例填写 1 即可。国际站标准版实例：入门型(general)]填写1；[标准型(standard)]填写2；[进阶型(advanced)]填写3；[容量型(capacity)]填写4；[高阶型1(specialized-1)]填写5；[高阶型2(specialized-2)]填写6；[高阶型3(specialized-3)]填写7；[高阶型4(specialized-4)]填写8。 */
  InstanceType?: number;
  /** 实例日志的默认最长保留时间，单位分钟。不传入该参数时默认为 1440 分钟（1天），最大30天。当 topic 显式设置消息保留时间时，以 topic 保留时间为准 */
  MsgRetentionTime?: number;
  /** 创建实例时可以选择集群Id, 该入参表示集群Id。不指定实例所在集群则不传入该参数 */
  ClusterId?: number;
  /** 实例版本。目前支持当前支持"2.4.1", "2.4.2","2.8.1", "3.2.3", "3.9.2"，默认取值"2.4.1"。"2.4.1" 与 "2.4.2" 属于同一个版本，传任意一个均可。 */
  KafkaVersion?: string;
  /** 实例类型。"standard"：标准版，"profession"：专业版。 (标准版仅国际站支持，国内站目前支持专业版) */
  SpecificationsType?: string;
  /** 专业版实例磁盘类型，标准版实例不需要填写枚举值：CLOUD_SSD： SSD云硬盘CLOUD_PREMIUM： 高性能云硬盘默认值：CLOUD_PREMIUM */
  DiskType?: string;
  /** 实例内网峰值带宽，默认值为40。单位 MB/s。标准版需传入当前实例规格所对应的峰值带宽。注意如果创建的实例为专业版实例，峰值带宽，分区数等参数配置需要满足专业版的计费规格，可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/11745 */
  BandWidth?: number;
  /** 实例硬盘大小，默认取值为500，步长设置为100。需要满足当前实例的计费规格，可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122562 */
  DiskSize?: number;
  /** 实例最大分区数量，需要满足当前实例的计费规格。默认值为800，步长为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122563 */
  Partition?: number;
  /** 实例最大 topic 数量，需要满足当前实例的计费规格。默认值为800，步长设置为100。 */
  TopicNum?: number;
  /** 实例所在的可用区。当创建多可用区实例时，该参数为创建的默认接入点所在子网的可用区 id。ZoneId、ZoneIds不能同时为空，可通过DescribeCkafkaZone接口获取。 */
  ZoneId?: number;
  /** 当前实例是否为多可用区实例。 */
  MultiZoneFlag?: boolean;
  /** 当实例为多可用区实例时，多可用区 id 列表。注意参数 ZoneId 对应的多可用区需要包含在该参数数组中。ZoneId、ZoneIds不能同时为空，可通过DescribeCkafkaZone接口获取。 */
  ZoneIds?: number[];
  /** 购买实例数量。非必填，默认值为 1。当传入该参数时，会创建多个 instanceName 加后缀区分的实例 */
  InstanceNum?: number;
  /** 公网带宽大小，单位 Mbps。单位：Mbps */
  PublicNetworkMonthly?: number;
  /** 标签 */
  Tags?: Tag[];
  /** 弹性带宽开关 0不开启 1开启（0默认) */
  ElasticBandwidthSwitch?: number;
  /** 自定义证书Id,仅当SpecificationsType为profession时生效,支持自定义证书能力可通过DescribeCertificateDetail接口获取 */
  CustomSSLCertId?: string;
  /** 弹性存储开关枚举值：0： 关闭1： 开启默认值：0 */
  StoreQuantityType?: number;
}

declare interface CreatePostPaidInstanceResponse {
  /** 返回结果 */
  Result?: CreateInstancePostResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePrometheusRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 私有网络Id,可通过[DescribeVpcs](https://cloud.tencent.com/document/product/215/15778)接口获取 */
  VpcId: string;
  /** 子网Id,可通过[DescribeSubnets](https://cloud.tencent.com/document/product/215/15784)接口获取 */
  SubnetId: string;
}

declare interface CreatePrometheusResponse {
  /** 打通普罗米修斯 */
  Result?: PrometheusResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRouteRequest {
  /** ckafka集群实例id,可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 路由网络类型(3:vpc路由;7:内部支撑路由;1:公网路由) */
  VipType: number;
  /** vpc网络Id,当vipType为3时必填 */
  VpcId?: string;
  /** vpc子网id,当vipType为3时必填 */
  SubnetId?: string;
  /** 访问类型：0-plaintext；1-sasl_plaintext；3-sasl_ssl; 4-sasl_scram_sha_256; 5-sasl_scram_sha_512 默认为0vipType=3,支持 0,1,3,4,5vipType=7,支持0,1,3vipType=1,支持1,3 */
  AccessType?: number;
  /** 是否需要权限管理,该字段已废弃 */
  AuthFlag?: number;
  /** 调用方appId */
  CallerAppid?: number;
  /** 公网带宽,公网路由必传,且是3的倍数,无默认值 */
  PublicNetwork?: number;
  /** vip地址 */
  Ip?: string;
  /** 备注信息 */
  Note?: string;
  /** 关联安全组有序列表 */
  SecurityGroupIds?: string[];
  /** 公网路由IP白名单预设配置入参限制：vipType=1 */
  IpWhitelist?: IpWhitelistDTO[];
}

declare interface CreateRouteResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSystemMaintenanceTimeRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 持续维护时长，1-24小时 */
  Duration: number;
  /** 维护时长，第一位表示周一，0表示不维护，1表示维护 */
  Week: number[];
  /** 每天维护窗口打开时间 */
  StartTime: string;
}

declare interface CreateSystemMaintenanceTimeResponse {
  /** 返回结果集 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateThrottleRuleRequest {
  /** 实例Id */
  InstanceId: string;
  /** 限流类型:枚举值：1： 用户/客户端限流2： 消费组维度限流3： Topic限流 */
  ThrottleType: number;
  /** 消费组名 */
  GroupNameList?: string[];
  /** 消费限流值,生产消费限流值,必填一个单位MB/s */
  ConsumeThrottle?: number;
  /** 生产限流值,生产消费限流值,单位MB/s */
  ProduceThrottle?: number;
  /** 用户客户端id */
  ClientIdList?: string[];
  /** 用户名 */
  UserNameList?: string[];
  /** topic名称 */
  TopicNameList?: string[];
}

declare interface CreateThrottleRuleResponse {
  /** 返回信息 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTokenRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 用户名 */
  User: string;
}

declare interface CreateTokenResponse {
  /** token串 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTopicIpWhiteListRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取 */
  TopicName: string;
  /** ip白名单列表，最大值为512，即最大允许传入512个ip。 */
  IpWhiteList: string[];
}

declare interface CreateTopicIpWhiteListResponse {
  /** 删除主题IP白名单结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTopicRequest {
  /** 实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 只能包含字母、数字、下划线、“-”、“.” */
  TopicName: string;
  /** Partition个数，大于0 */
  PartitionNum: number;
  /** 副本个数，不能多于 broker 数，最大为3 */
  ReplicaNum: number;
  /** ip白名单开关, 1:打开 0:关闭，默认不打开 */
  EnableWhiteList?: number;
  /** Ip白名单列表，配额限制，enableWhileList=1时必选 */
  IpWhiteList?: string[];
  /** 清理日志策略，日志清理模式，默认为"delete"。"delete"：日志按保存时间删除，"compact"：日志按 key 压缩，"compact, delete"：日志按 key 压缩且会按保存时间删除。 */
  CleanUpPolicy?: string;
  /** 主题备注入参限制：不超过 64 个字符 */
  Note?: string;
  /** 最小同步副本数默认值：1最小值为1 */
  MinInsyncReplicas?: number;
  /** 是否允许未同步的副本选为leader，0:不允许，1:允许，默认取实例维度的值 */
  UncleanLeaderElectionEnable?: number;
  /** 可选参数，消息保留时间取值范围：[60000, 7776000000]单位：毫秒默认值：7200000 */
  RetentionMs?: number;
  /** Segment分片滚动的时长单位：毫秒默认值：86400000最小值为86400000ms（1天） */
  SegmentMs?: number;
  /** 主题消息最大值，单位为 Byte，最小值1024Bytes(即1KB)，最大值为12582912Bytes（即12MB） */
  MaxMessageBytes?: number;
  /** 预设ACL规则, 1:打开 0:关闭，默认不打开 */
  EnableAclRule?: number;
  /** 预设ACL规则的名称 */
  AclRuleName?: string;
  /** 可选, 保留文件大小. 默认为-1,单位Byte, 当前最小值为1073741824。取值范围：[1073741824, 1099511627776]单位：字节特殊值：-1表示无限制 */
  RetentionBytes?: number;
  /** 标签列表 */
  Tags?: Tag[];
  /** 消息保存的时间类型:CreateTime/LogAppendTime */
  LogMsgTimestampType?: string;
}

declare interface CreateTopicResponse {
  /** 返回创建结果 */
  Result?: CreateTopicResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserRequest {
  /** ckafka集群实例Id，可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 用户名称 */
  Name: string;
  /** 用户密码 */
  Password?: string;
}

declare interface CreateUserResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAclRequest {
  /** ckafka集群实例Id，可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER) */
  ResourceType: number;
  /** 资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。 */
  ResourceName: string;
  /** Acl操作方式枚举值：2： ALL3： READ4： WRITE5： CREATE6： DELETE7： ALTER8： DESCRIBE9： CLUSTER_ACTION10： DESCRIBE_CONFIGS11： ALTER_CONFIGS12： IDEMPOTENT_WRITE合法取值与 ResourceType 相关，传入组合以外的值将返回参数错误。本参数必须与 PermissionType 同时传入ResourceType=2（TOPIC）：2、3、4、5、6、7、8、10、11ResourceType=3（GROUP）：2、3、6、8ResourceType=4（CLUSTER）：2、5、7、8、9、10、11、12 */
  Operation: number;
  /** 权限类型，当前ckafka支持ALLOW(相当于白名单)，其它用于后续兼容开源kafka的acl时使用枚举值：2： DENY3： ALLOW本参数必须与 Operation 同时传入 */
  PermissionType: number;
  /** 默认为*，表示任何host都可以访问，当前ckafka不支持host为*，但是后面开源kafka的产品化会直接支持删除时与 Principal、Operation、PermissionType 一起参与精确匹配 */
  Host?: string;
  /** 用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户删除时不校验该用户是否仍存在，允许清理已删除用户的残留策略；该参数与 Host、Operation、PermissionType 一起参与精确匹配 */
  Principal?: string;
}

declare interface DeleteAclResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAclRuleRequest {
  /** 实例id信息，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** acl规则名称，可通过DescribeAclRule接口获取。 */
  RuleName: string;
}

declare interface DeleteAclRuleResponse {
  /** 返回被删除的规则的ID */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteConnectResourceRequest {
  /** 连接源的Id */
  ResourceId: string;
}

declare interface DeleteConnectResourceResponse {
  /** 连接源的Id */
  Result?: ConnectResourceResourceIdResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface DeleteDatahubTaskResponse {
  /** 操作结果 */
  Result?: DatahubTaskIdRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDatahubTopicRequest {
  /** Topic名称 */
  Name: string;
}

declare interface DeleteDatahubTopicResponse {
  /** 返回的结果集 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGroupRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取。 */
  InstanceId: string;
  /** 消费组名称，可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取。 */
  Group: string;
}

declare interface DeleteGroupResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGroupSubscribeTopicRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 消费分组名称 */
  Group: string;
  /** 主题名 */
  Topic: string;
}

declare interface DeleteGroupSubscribeTopicResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteInstancePostRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
}

declare interface DeleteInstancePostResponse {
  /** 返回结果 */
  Result?: InstanceDeleteResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteInstancePreRequest {
  /** ckafka集群实例Id，可通过DescribeInstances接口获取 */
  InstanceId: string;
}

declare interface DeleteInstancePreResponse {
  /** 返回结果 */
  Result?: CreateInstancePreResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRouteRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 路由id,可通过[DescribeRoute](https://cloud.tencent.com/document/product/597/45484)接口获取 */
  RouteId: number;
  /** 调用方appId */
  CallerAppid?: number;
  /** 设置定时删除路由时间,仅类型为公网路由支持定时删除,可选择未来的24小时的任意时间 */
  DeleteRouteTime?: string;
}

declare interface DeleteRouteResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRouteTriggerTimeRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 修改删除路由的定时时间 */
  DelayTime: string;
}

declare interface DeleteRouteTriggerTimeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteThrottleRuleRequest {
  /** 限流规则Id */
  ThrottleRuleId: string;
  /** 实例标识 */
  InstanceId: string;
}

declare interface DeleteThrottleRuleResponse {
  /** 返回信息 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTopicRequest {
  /** ckafka 实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** ckafka 主题名称取值参考：DescribeTopic */
  TopicName: string;
}

declare interface DeleteTopicResponse {
  /** 返回的结果集 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteUserRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取。 */
  InstanceId: string;
  /** 用户名称，可通过[DescribeUser](https://cloud.tencent.com/document/product/597/40855)接口获取。 */
  Name: string;
}

declare interface DeleteUserResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeACLRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER) */
  ResourceType: number;
  /** 资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。 */
  ResourceName?: string;
  /** 偏移位置 */
  Offset?: number;
  /** 个数限制，默认值为50，最大值为50。 */
  Limit?: number;
  /** 关键字匹配 */
  SearchWord?: string;
}

declare interface DescribeACLResponse {
  /** 返回的ACL结果集对象 */
  Result?: AclResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccessPolicyRequest {
  /** 实例ID */
  InstanceId: string;
  /** 路由ID */
  RouteId: number;
}

declare interface DescribeAccessPolicyResponse {
  /** 实例公网IP白名单配置列表 */
  Result?: ExternalAccessInfoWrapper;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAclRuleRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** ACL规则名 */
  RuleName?: string;
  /** ACL规则匹配类型 （PREFIXED：前缀匹配，PRESET：预设策略） */
  PatternType?: string;
  /** 是否读取简略的ACL规则，默认值为false，表示不读取简略的ACL规则。 */
  IsSimplified?: boolean;
}

declare interface DescribeAclRuleResponse {
  /** 返回的AclRule结果集对象 */
  Result?: AclRuleResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCkafkaVersionRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
}

declare interface DescribeCkafkaVersionResponse {
  /** 实例版本信息 */
  Result?: InstanceVersion;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCkafkaZoneRequest {
  /** cdc集群Id */
  CdcId?: string;
}

declare interface DescribeCkafkaZoneResponse {
  /** 查询结果复杂对象实体 */
  Result?: ZoneResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConnectResourceRequest {
  /** 连接源的Id */
  ResourceId: string;
}

declare interface DescribeConnectResourceResponse {
  /** 连接源数据信息 */
  Result?: DescribeConnectResourceResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConnectResourcesRequest {
  /** 连接源类型 */
  Type?: string;
  /** 连接源名称的关键字查询,支持模糊匹配 */
  SearchWord?: string;
  /** 分页偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为1000 (超过1000,则限制为1000) */
  Limit?: number;
  /** 连接源的关键字查询, 根据地域查询本地域内连接管理列表中的连接(仅支持包含region输入的连接源) */
  ResourceRegion?: string;
  /** 自建连接过滤标识 true:过滤自建连接 false:不过滤自建连接 */
  SelfBuilt?: boolean;
}

declare interface DescribeConnectResourcesResponse {
  /** 连接源列表 */
  Result?: DescribeConnectResourcesResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConsumerGroupRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 用户需要查询的group名称。 */
  GroupName?: string;
  /** 用户需要查询的group中的对应的topic名称，如果指定了该参数，而group又未指定则忽略该参数。 */
  TopicName?: string;
  /** 返回消费组的限制数量，最大支持50 */
  Limit?: number;
  /** 消费组列表的起始偏移量 */
  Offset?: number;
}

declare interface DescribeConsumerGroupResponse {
  /** 返回的消费分组信息 */
  Result?: ConsumerGroupResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCvmInfoRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
}

declare interface DescribeCvmInfoResponse {
  /** 返回结果 */
  Result?: ListCvmAndIpInfoRsp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatahubGroupOffsetsRequest {
  /** （过滤条件）按照实例 ID 过滤 */
  Name: string;
  /** Kafka 消费分组 */
  Group: string;
  /** 模糊匹配 topicName */
  SearchWord?: string;
  /** 本次查询的偏移位置，默认为0 */
  Offset?: number;
  /** 本次返回结果的最大个数，默认为50，最大值为50 */
  Limit?: number;
}

declare interface DescribeDatahubGroupOffsetsResponse {
  /** 返回的结果对象 */
  Result?: GroupOffsetResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface DescribeDatahubTaskResponse {
  /** 返回结果 */
  Result?: DescribeDatahubTaskRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatahubTasksRequest {
  /** 返回数量，默认为20，最大值为100 (超过100限制为100) */
  Limit?: number;
  /** 分页偏移量，默认为0 */
  Offset?: number;
  /** 过滤条件，按照 TaskName 过滤，支持模糊查询 */
  SearchWord?: string;
  /** 转储的目标类型 */
  TargetType?: string;
  /** 任务类型，SOURCE数据接入，SINK数据流出 */
  TaskType?: string;
  /** 转储的源类型 */
  SourceType?: string;
  /** 转储的资源 */
  Resource?: string;
}

declare interface DescribeDatahubTasksResponse {
  /** 返回任务查询结果 */
  Result?: DescribeDatahubTasksRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatahubTopicRequest {
  /** 弹性topic名称 */
  Name: string;
}

declare interface DescribeDatahubTopicResponse {
  /** 返回的结果对象 */
  Result?: DescribeDatahubTopicResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatahubTopicsRequest {
  /** 搜索词对Name或TopicName或TopicId字段进行模糊匹配 */
  SearchWord?: string;
  /** 本次查询的偏移位置，默认为0 */
  Offset?: number;
  /** 本次返回结果的最大个数取值范围：[1, 100]默认值：20 */
  Limit?: number;
  /** 是否从连接查询topic列表默认值：false */
  QueryFromConnectResource?: boolean;
  /** 连接的ID */
  ConnectResourceId?: string;
  /** topic资源表达式 */
  TopicRegularExpression?: string;
}

declare interface DescribeDatahubTopicsResponse {
  /** 主题列表 */
  Result?: DescribeDatahubTopicsResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGroupInfoRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** Kafka 消费分组列表,可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取 */
  GroupList: string[];
}

declare interface DescribeGroupInfoResponse {
  /** 返回的结果 */
  Result?: GroupInfoResponse[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGroupOffsetsRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** Kafka 消费分组取值参考：DescribeGroup */
  Group: string;
  /** group 订阅的主题名称数组，如果没有该数组，则表示指定的 group 下所有 topic 信息取值参考：DescribeTopic */
  Topics?: string[];
  /** 模糊匹配 topicName */
  SearchWord?: string;
  /** 本次查询的偏移位置，默认为0 */
  Offset?: number;
  /** 本次返回结果的最大个数，默认为50，最大值为50 */
  Limit?: number;
}

declare interface DescribeGroupOffsetsResponse {
  /** 返回结果 */
  Result?: GroupOffsetResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGroupRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 搜索关键字 */
  SearchWord?: string;
  /** 偏移量 */
  Offset?: number;
  /** 最大返回数量默认值：20 */
  Limit?: number;
  /** 仅支持 GroupState 筛选, 支持的筛选状态有 Empty/Stable 注意：该参数只能在2.8/3.2 版本生效 */
  Filters?: Filter[];
}

declare interface DescribeGroupResponse {
  /** 返回结果 */
  Result?: GroupResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceAttributesRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
}

declare interface DescribeInstanceAttributesResponse {
  /** 实例属性返回结果对象。 */
  Result?: InstanceAttributesResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstancesDetailRequest {
  /** （过滤条件）按照实例ID过滤 */
  InstanceId?: string;
  /** （过滤条件）按照实例名,实例Id,可用区,私有网络id,子网id 过滤，支持模糊查询 */
  SearchWord?: string;
  /** （过滤条件）实例的状态，不填默认返回全部枚举值：-1： 创建失败0： 创建中1： 运行中2： 删除中3： 已删除4： 删除失败5： 隔离中7： 升级中 */
  Status?: number[];
  /** 偏移量，不填默认为0。 */
  Offset?: number;
  /** 返回数量，不填则默认10，最大值20。 */
  Limit?: number;
  /** 匹配标签key值。 */
  TagKey?: string;
  /** 过滤器。filter.Name 支持('Ip', 'VpcId', 'SubNetId', 'InstanceType','InstanceId') ,filter.Values最多传递10个值. */
  Filters?: Filter[];
  /** 已经废弃， 使用InstanceIdList */
  InstanceIds?: string;
  /** 按照实例ID过滤 */
  InstanceIdList?: string[];
  /** 根据标签列表过滤实例（取交集） */
  TagList?: Tag[];
}

declare interface DescribeInstancesDetailResponse {
  /** 返回的实例详情结果对象 */
  Result?: InstanceDetailResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstancesRequest {
  /** （查询条件）按照ckafka集群实例Id过滤 */
  InstanceId?: string;
  /** 搜索词 ex:（查询条件）按照实例名称过滤，支持模糊查询 */
  SearchWord?: string;
  /** （查询条件）实例的状态 不填默认返回全部枚举值：-1： 创建失败0： 创建中1： 运行中2： 删除中3： 已删除4： 删除失败5： 隔离中7： 升级中 */
  Status?: number[];
  /** 偏移量，不填默认为0 */
  Offset?: number;
  /** 返回数量，不填则默认10，最大值100 */
  Limit?: number;
  /** 已废弃。匹配标签key值。 */
  TagKey?: string;
  /** （查询条件）私有网络Id */
  VpcId?: string;
}

declare interface DescribeInstancesResponse {
  /** 返回的结果 */
  Result?: InstanceResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModifyTypeRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 升配后的带宽，单位mb */
  BandWidth: number;
  /** 升配后的磁盘，单位G */
  DiskSize: number;
  /** 磁盘类型，例如 CLOUD_PREMIUM */
  DiskType: string;
  /** 分区数量 */
  Partition: number;
  /** topic数量 */
  Topic: number;
  /** 实例类型例如 sp_ckafka_profession */
  Type: string;
  /** 变配入口 */
  ModifyEntry?: string;
  /** 是否可用区变更 false: 非可用区变更 true: 可用区变更 默认false */
  ModifyZone?: boolean;
}

declare interface DescribeModifyTypeResponse {
  /** 返回的变配类型结构 */
  Result?: DescModifyType;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePrometheusRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
}

declare interface DescribePrometheusResponse {
  /** Prometheus监控映射列表 */
  Result?: PrometheusDTO[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegionRequest {
  /** 偏移量 */
  Offset?: number;
  /** 返回最大结果数 */
  Limit?: number;
  /** 业务字段，可忽略枚举值：ckafka： ckafka业务cmq： cmq业务默认值：ckafka */
  Business?: string;
  /** cdc专有集群业务字段，可忽略 */
  CdcId?: string;
}

declare interface DescribeRegionResponse {
  /** 返回地域枚举结果列表 */
  Result?: Region[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRouteRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 路由Id */
  RouteId?: number;
  /** 是否显示主路由，true时会在返回原路由列表的基础上,再额外展示实例创建时的主路由信息(且不被InternalFlag/UsedFor等参数过滤影响) */
  MainRouteFlag?: boolean;
}

declare interface DescribeRouteResponse {
  /** 返回的路由信息结果集 */
  Result?: RouteResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityGroupRoutesRequest {
  /** 路由信息 */
  InstanceRoute?: InstanceRoute;
  /** 过滤器 */
  Filters?: RouteFilter[];
  /** 分页Offset,默认0 */
  Offset?: number;
  /** 分页Limit,默认20 */
  Limit?: number;
  /** 关键词,可根据实例id/实例名称/vip模糊搜索 */
  SearchWord?: string;
}

declare interface DescribeSecurityGroupRoutesResponse {
  /** 返回的安全组路由信息结果对象 */
  Result?: SecurityGroupRouteResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskStatusRequest {
  /** 流程Id */
  FlowId: number;
}

declare interface DescribeTaskStatusResponse {
  /** 返回结果 */
  Result?: TaskStatusResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeThrottleRulesRequest {
  /** 实例Id */
  InstanceId: string;
  /** 关键字 */
  SearchWord?: string;
  /** 返回数量，不填则默认为20，最大值200 */
  Limit?: number;
  /** 偏移数，默认为0 */
  Offset?: number;
  /** 限流维度枚举值：1： 实例维度限流2： topic维度限流默认值：1 */
  ThrottleDimension?: number;
}

declare interface DescribeThrottleRulesResponse {
  /** 返回信息 */
  Result?: ThrottleRuleResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicAttributesRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取 */
  TopicName: string;
}

declare interface DescribeTopicAttributesResponse {
  /** 返回的结果对象 */
  Result?: TopicAttributesResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicDetailRequest {
  /** ckafka集群实例Id，可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** （过滤条件）按照topicName过滤，支持模糊查询 */
  SearchWord?: string;
  /** 偏移量，不填默认为0 */
  Offset?: number;
  /** 返回数量，不填则默认 20，取值要大于0 */
  Limit?: number;
  /** Acl预设策略名称 */
  AclRuleName?: string;
  /** 根据特定的属性排序(目前支持PartitionNum/CreateTime)，默认值为CreateTime。该参数为空时，默认按CreateTime倒序排序 */
  OrderBy?: string;
  /** 0-顺序、1-倒序，默认值为0。 */
  OrderType?: number;
  /** 目前支持 ReplicaNum （副本数）筛选 */
  Filters?: Filter[];
  /** 搜索topic时是否忽略大小写敏感 */
  SearchWordIgnoreCaseFlag?: boolean;
}

declare interface DescribeTopicDetailResponse {
  /** 返回的主题详情实体 */
  Result?: TopicDetailResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicFlowRankingRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 排行类别，PRO：Topic生产流量；CON：Topic消费流量 */
  RankingType: string;
  /** 排行起始日期 */
  BeginDate?: string;
  /** 排行结束日期 */
  EndDate?: string;
  /** Broker IP 地址 */
  BrokerIp?: string;
}

declare interface DescribeTopicFlowRankingResponse {
  /** 流量排行返回结果 */
  Result?: TopicFlowRankingResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicProduceConnectionRequest {
  /** ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 主题名，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取。 */
  TopicName: string;
}

declare interface DescribeTopicProduceConnectionResponse {
  /** 链接信息返回结果集 */
  Result?: DescribeConnectInfoResultDTO[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 过滤条件，按照 topicName 过滤，支持模糊查询 */
  SearchWord?: string;
  /** 偏移量，不填默认为0 */
  Offset?: number;
  /** 返回数量，不填则默认为20，最大值为50 */
  Limit?: number;
  /** Acl预设策略名称 */
  AclRuleName?: string;
}

declare interface DescribeTopicResponse {
  /** 返回的结果 */
  Result?: TopicResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicSubscribeGroupRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 主题名 */
  TopicName: string;
  /** 分页时的起始位置 */
  Offset?: number;
  /** 分页时的个数默认值：20 */
  Limit?: number;
}

declare interface DescribeTopicSubscribeGroupResponse {
  /** 返回结果 */
  Result?: TopicSubscribeGroup;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopicSyncReplicaRequest {
  /** 实例ID取值参考：DescribeInstances */
  InstanceId: string;
  /** 主题名称取值参考：DescribeTopic */
  TopicName: string;
  /** 偏移量，不填默认为0 */
  Offset?: number;
  /** 返回数量，默认值为20，必须大于0。 */
  Limit?: number;
  /** 仅筛选未同步副本 */
  OutOfSyncReplicaOnly?: boolean;
}

declare interface DescribeTopicSyncReplicaResponse {
  /** 返回topic 副本详情 */
  Result?: TopicInSyncReplicaResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTypeInstancesRequest {
  /** （过滤条件）按照实例ID过滤 */
  InstanceId?: string;
  /** （过滤条件）按照实例名称过滤，支持模糊查询 */
  SearchWord?: string;
  /** （过滤条件）实例的状态，不填默认返回全部枚举值：-1： 创建失败0： 创建中1： 运行中2： 删除中3： 已删除4： 删除失败5： 隔离中7： 升级中 */
  Status?: number[];
  /** 偏移量，不填默认为0 */
  Offset?: number;
  /** 返回数量，不填则默认10，最大值100 */
  Limit?: number;
  /** 匹配标签key值。 */
  TagKey?: string;
}

declare interface DescribeTypeInstancesResponse {
  /** 返回的结果 */
  Result?: InstanceResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 按照名称过滤支持模糊匹配 */
  SearchWord?: string;
  /** 偏移量 */
  Offset?: number;
  /** 返回数量默认值：20 */
  Limit?: number;
}

declare interface DescribeUserResponse {
  /** 返回结果 */
  Result?: UserResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisassociateRoutesSecurityGroupRequest {
  /** 解绑路由的列表 */
  InstanceRoutes: InstanceRoute[];
  /** 安全组id */
  SecurityGroupId: string;
}

declare interface DisassociateRoutesSecurityGroupResponse {
  /** 返回结果 */
  Result?: SecurityGroupRouteOperateResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FetchDatahubMessageByOffsetRequest {
  /** 弹性topic名称，可通过[DescribeDatahubTopics](https://cloud.tencent.com/document/product/597/86863)接口获取 */
  Name: string;
  /** 分区id */
  Partition: number;
  /** 位点信息 */
  Offset: number;
}

declare interface FetchDatahubMessageByOffsetResponse {
  /** 返回结果 */
  Result?: ConsumerRecord;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FetchLatestDatahubMessageListRequest {
  /** 弹性topic名称取值参考：DescribeDatahubTopics */
  Name: string;
  /** 分区id */
  Partition: number;
  /** 位点信息 */
  Offset?: number;
  /** 最大查询条数取值范围：[1, 100] */
  MessageCount?: number;
}

declare interface FetchLatestDatahubMessageListResponse {
  /** 返回结果。 */
  Result?: ConsumerRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FetchMessageByOffsetRequest {
  /** ckafka集群实例Id，可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 主题名，可通过DescribeTopic接口获取 */
  Topic: string;
  /** 分区id */
  Partition: number;
  /** 位点信息 */
  Offset: number;
}

declare interface FetchMessageByOffsetResponse {
  /** 返回结果 */
  Result?: ConsumerRecord;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FetchMessageListByOffsetRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 主题名 */
  Topic: string;
  /** 分区id */
  Partition: number;
  /** 位点信息 */
  Offset: number;
  /** 最大查询条数，默认20，最大20 */
  SinglePartitionRecordNumber?: number;
}

declare interface FetchMessageListByOffsetResponse {
  /** 返回结果。注意，列表中不返回具体的消息内容（key、value），如果需要查询具体消息内容，请使用FetchMessageByOffset接口 */
  Result?: ConsumerRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface FetchMessageListByTimestampRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 主题名 */
  Topic: string;
  /** 分区id */
  Partition?: number;
  /** 查询开始时间，13位时间戳 */
  StartTime?: number;
  /** 最大查询条数，默认20，最大20, 最小1 */
  SinglePartitionRecordNumber?: number;
}

declare interface FetchMessageListByTimestampResponse {
  /** 返回结果。注意，列表中不返回具体的消息内容（key、value），如果需要查询具体消息内容，请使用FetchMessageByOffset接口 */
  Result?: ConsumerRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GroupInfoResponse {
  /** 错误码，正常为0 */
  ErrorCode?: string;
  /** group 状态描述（常见的为 Empty、Stable、Dead 三种状态）：Dead：消费分组不存在Empty：消费分组，当前没有任何消费者订阅PreparingRebalance：消费分组处于 rebalance 状态CompletingRebalance：消费分组处于 rebalance 状态Stable：消费分组中各个消费者已经加入，处于稳定状态 */
  State?: string;
  /** 消费分组选择的协议类型正常的消费者一般为 consumer 但有些系统采用了自己的协议如 kafka-connect 用的就是 connect。只有标准的 consumer 协议，本接口才知道具体的分配方式的格式，才能解析到具体的 partition 的分配情况 */
  ProtocolType?: string;
  /** 消费者 partition 分配算法常见的有如下几种(Kafka 消费者 SDK 默认的选择项为 range)：range、 roundrobin、 sticky */
  Protocol?: string;
  /** 仅当 state 为 Stable 且 protocol_type 为 consumer 时， 该数组才包含信息 */
  Members?: GroupInfoMember[];
  /** 消费分组名称 */
  Group?: string;
}

declare interface GroupOffsetResponse {
  /** 符合调节的总结果数 */
  TotalCount?: number;
  /** 该主题分区数组，其中每个元素为一个 json object */
  TopicList?: GroupOffsetTopic[];
}

declare interface GroupResponse {
  /** 计数 */
  TotalCount?: number;
  /** GroupList */
  GroupList?: DescribeGroup[];
  /** 消费分组配额 */
  GroupCountQuota?: number;
}

declare interface InquireCkafkaPriceRequest {
  /** 国内站标准版填写standards2, 国际站标准版填写standard,专业版填写profession,高级版填写premium */
  InstanceType: string;
  /** 购买/续费付费类型(购买时不填的话, 默认获取购买包年包月一个月的费用) */
  InstanceChargeParam?: InstanceChargeParam;
  /** 购买/续费时购买的实例数量(不填时, 默认为1个) */
  InstanceNum?: number;
  /** 实例内网带宽大小, 单位MB/s (购买时必填，专业版/高级版询价时带宽信息必填) */
  Bandwidth?: number;
  /** 实例的硬盘购买类型以及大小 (购买时必填，专业版/高级版询价时磁盘信息必填) */
  InquiryDiskParam?: InquiryDiskParam;
  /** 实例消息保留时间大小, 单位小时 (购买时必填) */
  MessageRetention?: number;
  /** 购买实例topic数, 单位个 (购买时必填) */
  Topic?: number;
  /** 购买实例分区数, 单位个 (购买时必填，专业版/高级版询价时带宽信息必填)分区上限 最大值: 40000,步长: 100可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563 */
  Partition?: number;
  /** 购买地域, 可通过查看DescribeCkafkaZone这个接口获取ZoneId */
  ZoneIds?: number[];
  /** 标记操作, 新购填写purchase, 续费填写renew, (不填时, 默认为purchase) */
  CategoryAction?: string;
  /** 国内站购买的版本, sv_ckafka_instance_s2_1(入门型), sv_ckafka_instance_s2_2(标准版), sv_ckafka_instance_s2_3(进阶型), 如果instanceType为standards2, 但该参数为空, 则默认值为sv_ckafka_instance_s2_1 */
  BillType?: string;
  /** 公网带宽计费模式, 目前只有专业版支持公网带宽 (购买公网带宽时必填),取值为3的倍数 */
  PublicNetworkParam?: InquiryPublicNetworkParam;
  /** 续费时的实例id, 续费时填写 */
  InstanceId?: string;
}

declare interface InquireCkafkaPriceResponse {
  /** 返回结果 */
  Result?: InquireCkafkaPriceResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface InstanceAttributesResponse {
  /** ckafka集群实例Id */
  InstanceId?: string;
  /** ckafka集群实例Name */
  InstanceName?: string;
  /** 接入点 VIP 列表信息 */
  VipList?: VipEntity[];
  /** 虚拟IP */
  Vip?: string;
  /** 虚拟端口 */
  Vport?: string;
  /** 实例的状态。0: 创建中，1: 运行中，2: 删除中, 3: 已删除, 5: 隔离中, 7: 升级中, -1: 创建失败 */
  Status?: number;
  /** 实例带宽，单位：Mbps */
  Bandwidth?: number;
  /** 实例的存储大小，单位：GB */
  DiskSize?: number;
  /** 可用区 */
  ZoneId?: number;
  /** VPC 的 ID，为空表示是基础网络 */
  VpcId?: string;
  /** 子网 ID， 为空表示基础网络 */
  SubnetId?: string;
  /** 实例健康状态， 1：健康，2：告警，3：异常 */
  Healthy?: number;
  /** 实例健康信息，当前会展示磁盘利用率，最大长度为256 */
  HealthyMessage?: string;
  /** 创建时间 */
  CreateTime?: number;
  /** 消息保存时间,单位为分钟 */
  MsgRetentionTime?: number;
  /** 自动创建 Topic 配置， 若该字段为空，则表示未开启自动创建 */
  Config?: InstanceConfigDO;
  /** 剩余创建分区数 */
  RemainderPartitions?: number;
  /** 剩余创建主题数 */
  RemainderTopics?: number;
  /** 当前创建分区数 */
  CreatedPartitions?: number;
  /** 当前创建主题数 */
  CreatedTopics?: number;
  /** 标签数组 */
  Tags?: Tag[];
  /** 过期时间 */
  ExpireTime?: number;
  /** 可用区列表 */
  ZoneIds?: number[];
  /** ckafka集群实例版本 */
  Version?: string;
  /** 最大分组数 */
  MaxGroupNum?: number;
  /** 售卖类型,0:标准版,1:专业版 */
  Cvm?: number;
  /** 实例类型枚举值：profession： 专业版premium： 高级版serverless： serverless版其他： 标准版（如:standards2/standard，该版本已停售） */
  InstanceType?: string;
  /** 表示该实例支持的特性。FEATURE_SUBNET_ACL:表示acl策略支持设置子网。 */
  Features?: string[];
  /** 动态消息保留策略 */
  RetentionTimeConfig?: DynamicRetentionTime;
  /** 最大连接数 */
  MaxConnection?: number;
  /** 公网带宽 */
  PublicNetwork?: number;
  /** 该字段已废弃,无实际含义 */
  DeleteRouteTimestamp?: string;
  /** 剩余创建分区数 */
  RemainingPartitions?: number;
  /** 剩余创建主题数 */
  RemainingTopics?: number;
  /** 动态硬盘扩容策略 */
  DynamicDiskConfig?: DynamicDiskConfig;
  /** 系统维护时间 */
  SystemMaintenanceTime?: string;
  /** 实例级别消息最大大小 */
  MaxMessageByte?: number;
  /** 实例计费类型 POSTPAID_BY_HOUR 按小时付费; PREPAID 包年包月 */
  InstanceChargeType?: string;
  /** 是否开启弹性带宽白名单1:已开启弹性带宽白名单;0:未开启弹性带宽白名单; */
  ElasticBandwidthSwitch?: number;
  /** 弹性带宽开通状态1:未开启弹性带宽;16: 开启弹性带宽中;32:开启弹性带宽成功;33:关闭弹性带宽中;34:关闭弹性带宽成功;64:开启弹性带宽失败;65:关闭弹性带宽失败; */
  ElasticBandwidthOpenStatus?: number;
  /** 集群类型CLOUD_IDC IDC集群CLOUD_CVM_SHARE CVM共享集群CLOUD_CVM_YUNTI 云梯CVM集群CLOUD_CVM CVM集群CLOUD_CDC CDC集群CLOUD_EKS_TSE EKS集群 */
  ClusterType?: string;
  /** 免费分区数量 */
  FreePartitionNumber?: number;
  /** 弹性带宽上浮值 */
  ElasticFloatBandwidth?: number;
  /** ssl自定义证书id 仅自定义证书实例集群返回 */
  CustomCertId?: string;
  /** 集群topic默认 unclean.leader.election.enable配置: 1 开启 0 关闭 */
  UncleanLeaderElectionEnable?: number;
  /** 实例删除保护开关: 1 开启 0 关闭 */
  DeleteProtectionEnable?: number;
  /** 实例级别消息保留大小单位：bytes默认值：-1 */
  RetentionBytes?: number;
  /** 事务ID最大空闲时间，超时未提交的事务将被标记为过期单位：ms */
  TransactionalIdExpirationMs?: number;
}

declare interface InstanceDeleteResponse {
  /** 删除实例返回的任务Id */
  FlowId?: number;
}

declare interface InstanceDetailResponse {
  /** 符合条件的实例总数 */
  TotalCount?: number;
  /** 符合条件的实例详情列表 */
  InstanceList?: InstanceDetail[];
}

declare interface InstanceResponse {
  /** 符合条件的实例列表 */
  InstanceList?: Instance[];
  /** 符合条件的结果总数 */
  TotalCount?: number;
}

declare interface InstanceScalingDownRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 缩容模式 1:稳定变配 2.高速变配 */
  UpgradeStrategy: number;
  /** 磁盘大小 单位 GB 最大值为500000,步长100可以通过以下链接查看规格限制：https://cloud.tencent.com/document/product/597/122562 */
  DiskSize?: number;
  /** 峰值带宽 单位 MB/s可以通过以下链接查看规格限制及对应步长: https://cloud.tencent.com/document/product/597/11745 */
  BandWidth?: number;
  /** 分区上限 最大值: 40000, 步长: 100可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563 */
  Partition?: number;
}

declare interface InstanceScalingDownResponse {
  /** 返回结果 */
  Result?: ScalingDownResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IsolatedInstancePreRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
}

declare interface IsolatedInstancePreResponse {
  /** 返回结果 */
  Result?: CreateInstancePreResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface JgwOperateResponse {
  /** 返回的code，0为正常，非0为错误 */
  ReturnCode?: string;
  /** 成功消息 */
  ReturnMessage?: string;
  /** 操作型返回的Data数据,可能有flowId等 */
  Data?: OperateResponseData | null;
}

declare interface ModifyAccessPolicyRequest {
  /** 实例ID */
  InstanceId: string;
  /** 路由ID */
  RouteId: number;
  /** 公网IP白名单配置不传默认删除全部配置 */
  IpWhitelist?: IpWhitelistDTO[];
}

declare interface ModifyAccessPolicyResponse {
  /** 修改公网IP白名单结果 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAclRuleRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** ACL规则名取值参考：DescribeAclRule */
  RuleName: string;
  /** 修改预设规则时传入,是否应用到新增的Topic枚举值：0： 不允许应用到新增的topic1： 允许应用到新增的topic默认值：0 */
  IsApplied?: number;
}

declare interface ModifyAclRuleResponse {
  /** 规则的唯一表示Key */
  Result?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyConnectResourceRequest {
  /** 连接源的Id */
  ResourceId: string;
  /** 连接源名称，为空时不修改 */
  ResourceName?: string;
  /** 连接源描述，为空时不修改 */
  Description?: string;
  /** 连接源类型，修改数据源参数时，需要与原Type相同，否则编辑数据源无效 */
  Type?: string;
  /** Dts配置，Type为DTS时必填 */
  DtsConnectParam?: DtsModifyConnectParam;
  /** MongoDB配置，Type为MONGODB时必填 */
  MongoDBConnectParam?: MongoDBModifyConnectParam;
  /** Es配置，Type为ES时必填 */
  EsConnectParam?: EsModifyConnectParam;
  /** ClickHouse配置，Type为CLICKHOUSE时必填 */
  ClickHouseConnectParam?: ClickHouseModifyConnectParam;
  /** MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时必填 */
  MySQLConnectParam?: MySQLModifyConnectParam;
  /** PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填 */
  PostgreSQLConnectParam?: PostgreSQLModifyConnectParam;
  /** MariaDB配置，Type为MARIADB时必填 */
  MariaDBConnectParam?: MariaDBModifyConnectParam;
  /** SQLServer配置，Type为SQLSERVER时必填 */
  SQLServerConnectParam?: SQLServerModifyConnectParam;
  /** Ctsdb配置，Type为CTSDB */
  CtsdbConnectParam?: CtsdbModifyConnectParam;
  /** Doris配置，Type为DORIS */
  DorisConnectParam?: DorisModifyConnectParam;
  /** Kafka配置，Type为 KAFKA 时必填 */
  KafkaConnectParam?: KafkaConnectParam;
  /** MQTT配置，Type为 MQTT 时必填 */
  MqttConnectParam?: MqttConnectParam;
  /** Iceberg配置，Type为ICEBERG时必填 */
  IcebergConnectParam?: IcebergConnectParam;
}

declare interface ModifyConnectResourceResponse {
  /** 连接源的Id */
  Result?: ConnectResourceResourceIdResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
  /** 任务名称 */
  TaskName?: string;
  /** 任务描述信息 */
  Description?: string;
  /** 任务并发上限，数据同步限流生效值，内网约一个并发20MB/s */
  TasksMax?: number;
  /** 数据同步限流值上限,根据TasksMax参数预估参考值，可不传，实际不生效，内网约为一个并发20MB/s单位：MB/s */
  SyncThrottleLimit?: number;
  /** 开启自动扩容枚举值：true： 自动扩容false： 手动扩容 */
  AutoExpandFlag?: boolean;
}

declare interface ModifyDatahubTaskResponse {
  /** 任务id */
  Result?: DatahubTaskIdRes;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDatahubTopicRequest {
  /** 弹性topic名称取值参考：DescribeDatahubTopics */
  Name: string;
  /** 消息保留时间，单位：ms，当前最小值为60000ms。 */
  RetentionMs: number;
  /** 主题备注入参限制：不超过64个字符 */
  Note?: string;
  /** 标签列表 */
  Tags?: Tag[];
}

declare interface ModifyDatahubTopicResponse {
  /** 返回结果集 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGroupOffsetsRequest {
  /** ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 消费分组名称,可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取 */
  Group: string;
  /** 重置offset的策略,入参含义 0. 对齐shift-by参数,代表把offset向前或向后移动shift条 1. 对齐参考(by-duration,to-datetime,to-earliest,to-latest),代表把offset移动到指定timestamp的位置 2. 对齐参考(to-offset),代表把offset移动到指定的offset位置 */
  Strategy: number;
  /** 需要重置的主题名列表 */
  Topics: string[];
  /** 当strategy为0时，必须包含该字段，可以大于零代表会把offset向后移动shift条，小于零则将offset向前回溯shift条数。正确重置后新的offset应该是(old_offset + shift)，需要注意的是如果新的offset小于partition的earliest则会设置为earliest，如果大于partition 的latest则会设置为latest */
  Shift?: number;
  /** 单位ms。当strategy为1时，必须包含该字段，其中-2表示重置offset到最开始的位置，-1表示重置到最新的位置(相当于清空)，其它值则代表指定的时间，会获取topic中指定时间的offset然后进行重置，需要注意的是，如果指定的时间不存在消息，则获取最末尾的offset。 */
  ShiftTimestamp?: number;
  /** 需要重新设置的offset位置。当strategy为2，必须包含该字段。 */
  Offset?: number;
  /** 需要重新设置的partition的列表，如果没有指定Topics参数。则重置全部topics的对应的Partition列表里的partition。指定Topics时则重置指定的topic列表的对应的Partitions列表的partition。 */
  Partitions?: number[];
}

declare interface ModifyGroupOffsetsResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceAttributesRequest {
  /** ckafka集群实例Id,可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 实例日志的最长保留时间，单位分钟，最大90天，最小为1min */
  MsgRetentionTime?: number;
  /** ckafka集群实例Name */
  InstanceName?: string;
  /** 实例配置 */
  Config?: ModifyInstanceAttributesConfig;
  /** 动态消息保留策略配置 */
  DynamicRetentionConfig?: DynamicRetentionTime;
  /** 用于修改升级版本或升配定时任务的执行时间，Unix时间戳，精确到秒 */
  RebalanceTime?: number;
  /** 公网带宽 最小3Mbps 最大999Mbps 仅专业版支持填写 */
  PublicNetwork?: number;
  /** 动态硬盘扩容策略配置 */
  DynamicDiskConfig?: DynamicDiskConfig;
  /** 实例级别单条消息大小（单位byte) 最大 12582912(不包含) 最小1024(不包含) */
  MaxMessageByte?: number;
  /** 是否允许未同步的副本选为 leader: 1 开启 0 关闭 */
  UncleanLeaderElectionEnable?: number;
  /** 实例删除保护开关: 1 开启 0 关闭 */
  DeleteProtectionEnable?: number;
  /** 实例级别消息保留大小单位：byte默认值：-1实例级别消息保留大小 */
  RetentionBytes?: number;
  /** 是否封禁高风险admin接口; true则封禁高风险adminApi; 关闭后不支持打开,仅专业版支持; 默认是false 对高风险admin接口不做处理 */
  AdminSecurity?: boolean;
  /** 事务ID最大空闲时间，超时未提交的事务将被标记为过期取值范围：[3600000, 604800000]单位：ms */
  TransactionalIdExpirationMs?: number;
}

declare interface ModifyInstanceAttributesResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstancePreRequest {
  /** ckafka集群实例Id,可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 磁盘大小 单位 GB 最大值为500000,步长100可以通过以下链接查看规格限制：https://cloud.tencent.com/document/product/597/122562 */
  DiskSize?: number;
  /** 峰值带宽 单位 MB/s可以通过以下链接查看规格限制及对应步长: https://cloud.tencent.com/document/product/597/11745 */
  BandWidth?: number;
  /** 分区上限 最大值: 40000, 步长: 100可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563 */
  Partition?: number;
}

declare interface ModifyInstancePreResponse {
  /** 变更预付费实例配置返回结构 */
  Result?: CreateInstancePreResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPasswordRequest {
  /** 实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 用户名称，可通过[DescribeUser](https://cloud.tencent.com/document/product/597/40855)接口获取。 */
  Name: string;
  /** 用户当前密码 */
  Password: string;
  /** 用户新密码 */
  PasswordNew: string;
}

declare interface ModifyPasswordResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRouteSecurityGroupsRequest {
  /** 实例路由 */
  InstanceRoute: InstanceRoute;
  /** 修改后的安全组有序列表。注意:不指定此参数或传空列表则代表解绑所有关联的安全组。 */
  SecurityGroupIds?: string[];
}

declare interface ModifyRouteSecurityGroupsResponse {
  /** 返回结果 */
  Result?: SecurityGroupRouteOperateResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRoutineMaintenanceTaskRequest {
  /** ckafka集群实例id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取 */
  InstanceId: string;
  /** 自动化运维类别, 类别如下: QUOTA、ANALYSIS、RE_BALANCE、ELASTIC_BANDWIDTH */
  MaintenanceType: string;
  /** INSTANCE_STORAGE_CAPACITY(磁盘自动扩容)/MESSAGE_RETENTION_PERIOD(磁盘动态消息保留策略) */
  MaintenanceSubtype: string;
  /** 主题名 */
  TopicName?: string;
  /** 任务触发阈值 */
  ConfigureThreshold?: number;
  /** 任务调整步长 */
  ConfigureStepSize?: number;
  /** 任务调整上限 */
  ConfigureLimit?: number;
  /** 任务预期触发时间，存储从当日 0AM 开始偏移的秒数 */
  PlannedTime?: number;
  /** 任务额外信息 */
  ExtraConfig?: string;
  /** 任务状态,0 开启,1 关闭 */
  Status?: number;
  /** 执行week day */
  Week?: string;
}

declare interface ModifyRoutineMaintenanceTaskResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyThrottleRuleRequest {
  /** 规则标识 */
  ThrottleRuleId: number;
  /** 实例Id */
  InstanceId: string;
  /** 消费限流值单位MB/s */
  ConsumeThrottle?: number;
}

declare interface ModifyThrottleRuleResponse {
  /** 返回信息 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTopicAttributesRequest {
  /** ckafka集群实例Id取值参考：DescribeInstances */
  InstanceId: string;
  /** 主题名取值参考：DescribeTopic */
  TopicName: string;
  /** 主题备注入参限制：不超过64个字符默认值："" */
  Note?: string;
  /** IP 白名单开关，1：打开；0：关闭。 */
  EnableWhiteList?: number;
  /** 最小同步副本数默认值：1最小值为1 */
  MinInsyncReplicas?: number;
  /** 是否允许未同步的副本选为leader枚举值：0： 不允许1： 允许默认值：0 */
  UncleanLeaderElectionEnable?: number;
  /** Segment分片滚动的时长取值范围：[86400000, 31536000000]单位：毫秒默认值：86400000最小值为86400000ms（1天） */
  RetentionMs?: number;
  /** 主题消息最大值取值范围：[1024, 12582912]单位：Bytes */
  MaxMessageBytes?: number;
  /** Segment 分片滚动的时长单位：毫秒最小值为86400000ms（1天） */
  SegmentMs?: number;
  /** 消息删除策略，可以选择delete 或者compact枚举值：delete： 按保留时间/大小删除旧消息compact： 日志压缩，按 Key 保留最新值 */
  CleanUpPolicy?: string;
  /** Ip白名单列表，配额限制，enableWhileList=1时必选 */
  IpWhiteList?: string[];
  /** 预设ACL规则, 1:打开 0:关闭，默认不打开 */
  EnableAclRule?: number;
  /** ACL规则名 */
  AclRuleName?: string;
  /** 可选, 保留文件大小取值范围：[1073741824, 1099511627776]单位：Bytes */
  RetentionBytes?: number;
  /** 标签列表 */
  Tags?: Tag[];
  /** 生产限流，单位 MB/s；设置为-1，则生产不限流 */
  QuotaProducerByteRate?: number;
  /** 消费限流，单位 MB/s；设置为-1，则消费不限流 */
  QuotaConsumerByteRate?: number;
  /** topic副本数 最小值 1,最大值 3 */
  ReplicaNum?: number;
  /** 消息保存的时间类型：CreateTime/LogAppendTime */
  LogMsgTimestampType?: string;
}

declare interface ModifyTopicAttributesResponse {
  /** 返回结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PauseDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface PauseDatahubTaskResponse {
  /** 任务id */
  Result?: DatahubTaskIdRes | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RenewCkafkaInstanceRequest {
  /** ckafka集群实例Id,可通过DescribeInstances接口获取 */
  InstanceId: string;
  /** 续费时长, 默认为1, 单位是月 */
  TimeSpan?: number;
}

declare interface RenewCkafkaInstanceResponse {
  /** 返回值 */
  Result?: RenewCkafkaInstanceResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestartDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface RestartDatahubTaskResponse {
  /** 任务id */
  Result?: DatahubTaskIdRes | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResumeDatahubTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface ResumeDatahubTaskResponse {
  /** 任务id */
  Result?: DatahubTaskIdRes | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RouteResponse {
  /** 路由信息列表 */
  Routers?: Route[];
}

declare interface SendMessageRequest {
  /** DataHub接入ID */
  DataHubId: string;
  /** 发送消息内容(单次请求最多500条) */
  Message: BatchContent[];
}

declare interface SendMessageResponse {
  /** 消息ID列表 */
  MessageId?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TaskStatusResponse {
  /** 任务状态:0 成功1 失败2 进行中 */
  Status?: number;
  /** 输出信息 */
  Output?: string;
}

declare interface TopicAttributesResponse {
  /** 主题 ID */
  TopicId?: string;
  /** 创建时间的秒级时间戳 */
  CreateTime?: number;
  /** 主题备注 */
  Note?: string;
  /** 分区个数 */
  PartitionNum?: number;
  /** IP 白名单开关，1：打开； 0：关闭 */
  EnableWhiteList?: number;
  /** IP 白名单列表 */
  IpWhiteList?: string[];
  /** topic 配置数组 */
  Config?: Config;
  /** 分区详情 */
  Partitions?: TopicPartitionDO[];
  /** ACL预设策略开关，1：打开； 0：关闭 */
  EnableAclRule?: number;
  /** 预设策略列表 */
  AclRuleList?: AclRule[];
  /** topic 限流策略 */
  QuotaConfig?: InstanceQuotaConfigResp;
  /** 副本数 */
  ReplicaNum?: number;
}

declare interface TopicDetailResponse {
  /** 返回的主题详情列表 */
  TopicList?: TopicDetail[];
  /** 符合条件的所有主题详情数量 */
  TotalCount?: number;
}

declare interface UpgradeBrokerVersionRequest {
  /** ckafka集群实例Id */
  InstanceId: string;
  /** 版本升级类型枚举值：1： 小版本迁移升级(推荐)5： 小版原地升级 */
  Type: number;
  /** 版本号 */
  SourceVersion: string;
  /** 版本号 */
  TargetVersion: string;
  /** 延迟时间 */
  DelayTimeStamp?: string;
}

declare interface UpgradeBrokerVersionResponse {
  /** 升配结果 */
  Result?: JgwOperateResponse;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UserResponse {
  /** 符合条件的用户列表 */
  Users?: User[];
  /** 符合条件的总用户数 */
  TotalCount?: number;
}

declare interface ZoneResponse {
  /** zone列表 */
  ZoneList?: ZoneInfo[];
  /** 最大购买实例个数 */
  MaxBuyInstanceNum?: number;
  /** 最大购买带宽 单位Mb/s */
  MaxBandwidth?: number;
  /** 后付费单位价格 */
  UnitPrice?: Price;
  /** 后付费消息单价 */
  MessagePrice?: Price;
  /** 用户独占集群信息 */
  ClusterInfo?: ClusterInfo[];
  /** 购买标准版配置 */
  Standard?: string;
  /** 购买标准版S2配置 */
  StandardS2?: string;
  /** 购买专业版配置 */
  Profession?: string;
  /** 购买物理独占版配置 */
  Physical?: string;
  /** 公网带宽 最小3Mbps 最大999Mbps 仅专业版支持填写 已废弃,无实际意义 */
  PublicNetwork?: string;
  /** 公网带宽配置 */
  PublicNetworkLimit?: string;
  /** 请求Id */
  RequestId?: string;
  /** 分页offset */
  Offset?: number;
  /** 分页limit */
  Limit?: number;
  /** 是否必须录入tag */
  ForceCheckTag?: boolean;
}

/** {@link Ckafka 消息队列 CKafka 版} */
declare interface Ckafka {
  (): Versions;
  /** 绑定路由安全组 {@link AssociateRoutesSecurityGroupRequest} {@link AssociateRoutesSecurityGroupResponse} */
  AssociateRoutesSecurityGroup(data: AssociateRoutesSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<AssociateRoutesSecurityGroupResponse>;
  /** 实例授权token {@link AuthorizeTokenRequest} {@link AuthorizeTokenResponse} */
  AuthorizeToken(data: AuthorizeTokenRequest, config?: AxiosRequestConfig): AxiosPromise<AuthorizeTokenResponse>;
  /** 批量添加 ACL 策略 {@link BatchCreateAclRequest} {@link BatchCreateAclResponse} */
  BatchCreateAcl(data: BatchCreateAclRequest, config?: AxiosRequestConfig): AxiosPromise<BatchCreateAclResponse>;
  /** 批量修改消费组offset {@link BatchModifyGroupOffsetsRequest} {@link BatchModifyGroupOffsetsResponse} */
  BatchModifyGroupOffsets(data: BatchModifyGroupOffsetsRequest, config?: AxiosRequestConfig): AxiosPromise<BatchModifyGroupOffsetsResponse>;
  /** 批量设置主题属性 {@link BatchModifyTopicAttributesRequest} {@link BatchModifyTopicAttributesResponse} */
  BatchModifyTopicAttributes(data: BatchModifyTopicAttributesRequest, config?: AxiosRequestConfig): AxiosPromise<BatchModifyTopicAttributesResponse>;
  /** 取消授权token {@link CancelAuthorizationTokenRequest} {@link CancelAuthorizationTokenResponse} */
  CancelAuthorizationToken(data: CancelAuthorizationTokenRequest, config?: AxiosRequestConfig): AxiosPromise<CancelAuthorizationTokenResponse>;
  /** 查询cdc任务接口 {@link CheckCdcClusterRequest} {@link CheckCdcClusterResponse} */
  CheckCdcCluster(data: CheckCdcClusterRequest, config?: AxiosRequestConfig): AxiosPromise<CheckCdcClusterResponse>;
  /** 添加 ACL 策略 {@link CreateAclRequest} {@link CreateAclResponse} */
  CreateAcl(data: CreateAclRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAclResponse>;
  /** 添加 ACL 规则 {@link CreateAclRuleRequest} {@link CreateAclRuleResponse} */
  CreateAclRule(data: CreateAclRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAclRuleResponse>;
  /** 创建cdc-ckafka集群 {@link CreateCdcClusterRequest} {@link CreateCdcClusterResponse} */
  CreateCdcCluster(data: CreateCdcClusterRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCdcClusterResponse>;
  /** 创建连接器连接 {@link CreateConnectResourceRequest} {@link CreateConnectResourceResponse} */
  CreateConnectResource(data: CreateConnectResourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConnectResourceResponse>;
  /** 创建消费者组 {@link CreateConsumerRequest} {@link CreateConsumerResponse} */
  CreateConsumer(data: CreateConsumerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConsumerResponse>;
  /** 创建连接器任务 {@link CreateDatahubTaskRequest} {@link CreateDatahubTaskResponse} */
  CreateDatahubTask(data: CreateDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatahubTaskResponse>;
  /** 创建DIP主题 {@link CreateDatahubTopicRequest} {@link CreateDatahubTopicResponse} */
  CreateDatahubTopic(data: CreateDatahubTopicRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDatahubTopicResponse>;
  /** 创建实例(预付费包年包月) {@link CreateInstancePreRequest} {@link CreateInstancePreResponse} */
  CreateInstancePre(data: CreateInstancePreRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInstancePreResponse>;
  /** 创建连接器实例同步任务-元数据、消息数据同步 {@link CreateMetaAndDataSyncDatahubTaskRequest} {@link CreateMetaAndDataSyncDatahubTaskResponse} */
  CreateMetaAndDataSyncDatahubTask(data: CreateMetaAndDataSyncDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMetaAndDataSyncDatahubTaskResponse>;
  /** 创建连接器实例同步任务-元数据、消息数据、消费位点同步 {@link CreateMetaDataAndOffsetSyncDatahubTaskRequest} {@link CreateMetaDataAndOffsetSyncDatahubTaskResponse} */
  CreateMetaDataAndOffsetSyncDatahubTask(data: CreateMetaDataAndOffsetSyncDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMetaDataAndOffsetSyncDatahubTaskResponse>;
  /** 创建连接器实例同步任务-元数据同步 {@link CreateMetaSyncDatahubTaskRequest} {@link CreateMetaSyncDatahubTaskResponse} */
  CreateMetaSyncDatahubTask(data: CreateMetaSyncDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMetaSyncDatahubTaskResponse>;
  /** 增加主题分区 {@link CreatePartitionRequest} {@link CreatePartitionResponse} */
  CreatePartition(data: CreatePartitionRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePartitionResponse>;
  /** 创建按量计费实例（新） {@link CreatePostPaidInstanceRequest} {@link CreatePostPaidInstanceResponse} */
  CreatePostPaidInstance(data: CreatePostPaidInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePostPaidInstanceResponse>;
  /** 添加普罗米修斯监控 {@link CreatePrometheusRequest} {@link CreatePrometheusResponse} */
  CreatePrometheus(data: CreatePrometheusRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePrometheusResponse>;
  /** 添加实例路由 {@link CreateRouteRequest} {@link CreateRouteResponse} */
  CreateRoute(data: CreateRouteRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRouteResponse>;
  /** 创建修改系统维护时间 {@link CreateSystemMaintenanceTimeRequest} {@link CreateSystemMaintenanceTimeResponse} */
  CreateSystemMaintenanceTime(data: CreateSystemMaintenanceTimeRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSystemMaintenanceTimeResponse>;
  /** 批量创建限流规则 {@link CreateThrottleRuleRequest} {@link CreateThrottleRuleResponse} */
  CreateThrottleRule(data: CreateThrottleRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateThrottleRuleResponse>;
  /** 创建token {@link CreateTokenRequest} {@link CreateTokenResponse} */
  CreateToken(data: CreateTokenRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTokenResponse>;
  /** 创建主题 {@link CreateTopicRequest} {@link CreateTopicResponse} */
  CreateTopic(data: CreateTopicRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTopicResponse>;
  /** 创建主题IP白名单 {@link CreateTopicIpWhiteListRequest} {@link CreateTopicIpWhiteListResponse} */
  CreateTopicIpWhiteList(data: CreateTopicIpWhiteListRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTopicIpWhiteListResponse>;
  /** 添加用户 {@link CreateUserRequest} {@link CreateUserResponse} */
  CreateUser(data: CreateUserRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserResponse>;
  /** 删除ACL {@link DeleteAclRequest} {@link DeleteAclResponse} */
  DeleteAcl(data: DeleteAclRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAclResponse>;
  /** 删除ACL规则 {@link DeleteAclRuleRequest} {@link DeleteAclRuleResponse} */
  DeleteAclRule(data: DeleteAclRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAclRuleResponse>;
  /** 删除连接器连接 {@link DeleteConnectResourceRequest} {@link DeleteConnectResourceResponse} */
  DeleteConnectResource(data: DeleteConnectResourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteConnectResourceResponse>;
  /** 删除连接器任务 {@link DeleteDatahubTaskRequest} {@link DeleteDatahubTaskResponse} */
  DeleteDatahubTask(data: DeleteDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDatahubTaskResponse>;
  /** 删除DIP主题 {@link DeleteDatahubTopicRequest} {@link DeleteDatahubTopicResponse} */
  DeleteDatahubTopic(data: DeleteDatahubTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDatahubTopicResponse>;
  /** 删除消费组 {@link DeleteGroupRequest} {@link DeleteGroupResponse} */
  DeleteGroup(data: DeleteGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGroupResponse>;
  /** 删除消费分组订阅的topic {@link DeleteGroupSubscribeTopicRequest} {@link DeleteGroupSubscribeTopicResponse} */
  DeleteGroupSubscribeTopic(data: DeleteGroupSubscribeTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGroupSubscribeTopicResponse>;
  /** 删除后付费实例 {@link DeleteInstancePostRequest} {@link DeleteInstancePostResponse} */
  DeleteInstancePost(data: DeleteInstancePostRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteInstancePostResponse>;
  /** 删除预付费实例 {@link DeleteInstancePreRequest} {@link DeleteInstancePreResponse} */
  DeleteInstancePre(data: DeleteInstancePreRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteInstancePreResponse>;
  /** 删除路由 {@link DeleteRouteRequest} {@link DeleteRouteResponse} */
  DeleteRoute(data: DeleteRouteRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRouteResponse>;
  /** 修改路由触发时间 {@link DeleteRouteTriggerTimeRequest} {@link DeleteRouteTriggerTimeResponse} */
  DeleteRouteTriggerTime(data: DeleteRouteTriggerTimeRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRouteTriggerTimeResponse>;
  /** 删除限流规则 {@link DeleteThrottleRuleRequest} {@link DeleteThrottleRuleResponse} */
  DeleteThrottleRule(data: DeleteThrottleRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteThrottleRuleResponse>;
  /** 删除主题 {@link DeleteTopicRequest} {@link DeleteTopicResponse} */
  DeleteTopic(data: DeleteTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTopicResponse>;
  /** 删除用户 {@link DeleteUserRequest} {@link DeleteUserResponse} */
  DeleteUser(data: DeleteUserRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteUserResponse>;
  /** 枚举ACL {@link DescribeACLRequest} {@link DescribeACLResponse} */
  DescribeACL(data: DescribeACLRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeACLResponse>;
  /** 查看实例公网IP白名单配置 {@link DescribeAccessPolicyRequest} {@link DescribeAccessPolicyResponse} */
  DescribeAccessPolicy(data: DescribeAccessPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccessPolicyResponse>;
  /** 查询ACL规则列表 {@link DescribeAclRuleRequest} {@link DescribeAclRuleResponse} */
  DescribeAclRule(data: DescribeAclRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAclRuleResponse>;
  /** 查询实例版本信息 {@link DescribeCkafkaVersionRequest} {@link DescribeCkafkaVersionResponse} */
  DescribeCkafkaVersion(data: DescribeCkafkaVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCkafkaVersionResponse>;
  /** 查看可用区列表 {@link DescribeCkafkaZoneRequest} {@link DescribeCkafkaZoneResponse} */
  DescribeCkafkaZone(data?: DescribeCkafkaZoneRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCkafkaZoneResponse>;
  /** 查询连接器连接详情 {@link DescribeConnectResourceRequest} {@link DescribeConnectResourceResponse} */
  DescribeConnectResource(data: DescribeConnectResourceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConnectResourceResponse>;
  /** 查询连接器连接列表 {@link DescribeConnectResourcesRequest} {@link DescribeConnectResourcesResponse} */
  DescribeConnectResources(data?: DescribeConnectResourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConnectResourcesResponse>;
  /** 查询消费分组信息 {@link DescribeConsumerGroupRequest} {@link DescribeConsumerGroupResponse} */
  DescribeConsumerGroup(data: DescribeConsumerGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConsumerGroupResponse>;
  /** 获取实例的CVM信息 {@link DescribeCvmInfoRequest} {@link DescribeCvmInfoResponse} */
  DescribeCvmInfo(data: DescribeCvmInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCvmInfoResponse>;
  /** 获取Datahub消费分组offset {@link DescribeDatahubGroupOffsetsRequest} {@link DescribeDatahubGroupOffsetsResponse} */
  DescribeDatahubGroupOffsets(data: DescribeDatahubGroupOffsetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatahubGroupOffsetsResponse>;
  /** 查询连接器任务详情 {@link DescribeDatahubTaskRequest} {@link DescribeDatahubTaskResponse} */
  DescribeDatahubTask(data: DescribeDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatahubTaskResponse>;
  /** 查询连接器任务列表 {@link DescribeDatahubTasksRequest} {@link DescribeDatahubTasksResponse} */
  DescribeDatahubTasks(data?: DescribeDatahubTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatahubTasksResponse>;
  /** 获取DIP主题属性 {@link DescribeDatahubTopicRequest} {@link DescribeDatahubTopicResponse} */
  DescribeDatahubTopic(data: DescribeDatahubTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatahubTopicResponse>;
  /** 查询DIP主题列表 {@link DescribeDatahubTopicsRequest} {@link DescribeDatahubTopicsResponse} */
  DescribeDatahubTopics(data?: DescribeDatahubTopicsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatahubTopicsResponse>;
  /** 枚举消费分组(精简版) {@link DescribeGroupRequest} {@link DescribeGroupResponse} */
  DescribeGroup(data: DescribeGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGroupResponse>;
  /** 获取消费分组信息 {@link DescribeGroupInfoRequest} {@link DescribeGroupInfoResponse} */
  DescribeGroupInfo(data: DescribeGroupInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGroupInfoResponse>;
  /** 获取消费分组offset {@link DescribeGroupOffsetsRequest} {@link DescribeGroupOffsetsResponse} */
  DescribeGroupOffsets(data: DescribeGroupOffsetsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGroupOffsetsResponse>;
  /** 获取实例属性 {@link DescribeInstanceAttributesRequest} {@link DescribeInstanceAttributesResponse} */
  DescribeInstanceAttributes(data: DescribeInstanceAttributesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceAttributesResponse>;
  /** 获取实例列表信息 {@link DescribeInstancesRequest} {@link DescribeInstancesResponse} */
  DescribeInstances(data?: DescribeInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstancesResponse>;
  /** 获取实例集群列表详情 {@link DescribeInstancesDetailRequest} {@link DescribeInstancesDetailResponse} */
  DescribeInstancesDetail(data?: DescribeInstancesDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstancesDetailResponse>;
  /** 查询实例变配类型 {@link DescribeModifyTypeRequest} {@link DescribeModifyTypeResponse} */
  DescribeModifyType(data: DescribeModifyTypeRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModifyTypeResponse>;
  /** 获取实例Prometheus信息 {@link DescribePrometheusRequest} {@link DescribePrometheusResponse} */
  DescribePrometheus(data: DescribePrometheusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePrometheusResponse>;
  /** 枚举地域 {@link DescribeRegionRequest} {@link DescribeRegionResponse} */
  DescribeRegion(data?: DescribeRegionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegionResponse>;
  /** 查看路由信息 {@link DescribeRouteRequest} {@link DescribeRouteResponse} */
  DescribeRoute(data: DescribeRouteRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRouteResponse>;
  /** 查询安全组路由信息列表 {@link DescribeSecurityGroupRoutesRequest} {@link DescribeSecurityGroupRoutesResponse} */
  DescribeSecurityGroupRoutes(data?: DescribeSecurityGroupRoutesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityGroupRoutesResponse>;
  /** 查询任务状态 {@link DescribeTaskStatusRequest} {@link DescribeTaskStatusResponse} */
  DescribeTaskStatus(data: DescribeTaskStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskStatusResponse>;
  /** 查询实例限流规则列表 {@link DescribeThrottleRulesRequest} {@link DescribeThrottleRulesResponse} */
  DescribeThrottleRules(data: DescribeThrottleRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeThrottleRulesResponse>;
  /** 获取主题列表 {@link DescribeTopicRequest} {@link DescribeTopicResponse} */
  DescribeTopic(data: DescribeTopicRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicResponse>;
  /** 获取主题属性 {@link DescribeTopicAttributesRequest} {@link DescribeTopicAttributesResponse} */
  DescribeTopicAttributes(data: DescribeTopicAttributesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicAttributesResponse>;
  /** 获取主题列表详情 {@link DescribeTopicDetailRequest} {@link DescribeTopicDetailResponse} */
  DescribeTopicDetail(data: DescribeTopicDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicDetailResponse>;
  /** Topic 流量排行 {@link DescribeTopicFlowRankingRequest} {@link DescribeTopicFlowRankingResponse} */
  DescribeTopicFlowRanking(data: DescribeTopicFlowRankingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicFlowRankingResponse>;
  /** 查询topic生产端连接信息 {@link DescribeTopicProduceConnectionRequest} {@link DescribeTopicProduceConnectionResponse} */
  DescribeTopicProduceConnection(data: DescribeTopicProduceConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicProduceConnectionResponse>;
  /** 查询订阅某主题消息分组信息 {@link DescribeTopicSubscribeGroupRequest} {@link DescribeTopicSubscribeGroupResponse} */
  DescribeTopicSubscribeGroup(data: DescribeTopicSubscribeGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicSubscribeGroupResponse>;
  /** 获取Topic 同步副本信息 {@link DescribeTopicSyncReplicaRequest} {@link DescribeTopicSyncReplicaResponse} */
  DescribeTopicSyncReplica(data: DescribeTopicSyncReplicaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopicSyncReplicaResponse>;
  /** 获取实例列表 {@link DescribeTypeInstancesRequest} {@link DescribeTypeInstancesResponse} */
  DescribeTypeInstances(data?: DescribeTypeInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTypeInstancesResponse>;
  /** 根据实例id查询用户信息 {@link DescribeUserRequest} {@link DescribeUserResponse} */
  DescribeUser(data: DescribeUserRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserResponse>;
  /** 解绑路由安全组 {@link DisassociateRoutesSecurityGroupRequest} {@link DisassociateRoutesSecurityGroupResponse} */
  DisassociateRoutesSecurityGroup(data: DisassociateRoutesSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DisassociateRoutesSecurityGroupResponse>;
  /** 查询Datahub Topic消息 {@link FetchDatahubMessageByOffsetRequest} {@link FetchDatahubMessageByOffsetResponse} */
  FetchDatahubMessageByOffset(data: FetchDatahubMessageByOffsetRequest, config?: AxiosRequestConfig): AxiosPromise<FetchDatahubMessageByOffsetResponse>;
  /** 查询Datahub Topic最新消息列表 {@link FetchLatestDatahubMessageListRequest} {@link FetchLatestDatahubMessageListResponse} */
  FetchLatestDatahubMessageList(data: FetchLatestDatahubMessageListRequest, config?: AxiosRequestConfig): AxiosPromise<FetchLatestDatahubMessageListResponse>;
  /** 查询消息 {@link FetchMessageByOffsetRequest} {@link FetchMessageByOffsetResponse} */
  FetchMessageByOffset(data: FetchMessageByOffsetRequest, config?: AxiosRequestConfig): AxiosPromise<FetchMessageByOffsetResponse>;
  /** 根据位点查询消息列表 {@link FetchMessageListByOffsetRequest} {@link FetchMessageListByOffsetResponse} */
  FetchMessageListByOffset(data: FetchMessageListByOffsetRequest, config?: AxiosRequestConfig): AxiosPromise<FetchMessageListByOffsetResponse>;
  /** 根据时间戳查询消息列表 {@link FetchMessageListByTimestampRequest} {@link FetchMessageListByTimestampResponse} */
  FetchMessageListByTimestamp(data: FetchMessageListByTimestampRequest, config?: AxiosRequestConfig): AxiosPromise<FetchMessageListByTimestampResponse>;
  /** Ckafka询价 {@link InquireCkafkaPriceRequest} {@link InquireCkafkaPriceResponse} */
  InquireCkafkaPrice(data: InquireCkafkaPriceRequest, config?: AxiosRequestConfig): AxiosPromise<InquireCkafkaPriceResponse>;
  /** 按量实例扩缩容 {@link InstanceScalingDownRequest} {@link InstanceScalingDownResponse} */
  InstanceScalingDown(data: InstanceScalingDownRequest, config?: AxiosRequestConfig): AxiosPromise<InstanceScalingDownResponse>;
  /** 隔离预付费实例 {@link IsolatedInstancePreRequest} {@link IsolatedInstancePreResponse} */
  IsolatedInstancePre(data: IsolatedInstancePreRequest, config?: AxiosRequestConfig): AxiosPromise<IsolatedInstancePreResponse>;
  /** 修改实例公网IP白名单配置 {@link ModifyAccessPolicyRequest} {@link ModifyAccessPolicyResponse} */
  ModifyAccessPolicy(data: ModifyAccessPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAccessPolicyResponse>;
  /** 修改Acl预设规则 {@link ModifyAclRuleRequest} {@link ModifyAclRuleResponse} */
  ModifyAclRule(data: ModifyAclRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAclRuleResponse>;
  /** 编辑连接器连接 {@link ModifyConnectResourceRequest} {@link ModifyConnectResourceResponse} */
  ModifyConnectResource(data: ModifyConnectResourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyConnectResourceResponse>;
  /** 修改连接器任务 {@link ModifyDatahubTaskRequest} {@link ModifyDatahubTaskResponse} */
  ModifyDatahubTask(data: ModifyDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDatahubTaskResponse>;
  /** 修改DIP主题属性 {@link ModifyDatahubTopicRequest} {@link ModifyDatahubTopicResponse} */
  ModifyDatahubTopic(data: ModifyDatahubTopicRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDatahubTopicResponse>;
  /** 设置Groups 消费分组offset {@link ModifyGroupOffsetsRequest} {@link ModifyGroupOffsetsResponse} */
  ModifyGroupOffsets(data: ModifyGroupOffsetsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGroupOffsetsResponse>;
  /** 设置实例属性 {@link ModifyInstanceAttributesRequest} {@link ModifyInstanceAttributesResponse} */
  ModifyInstanceAttributes(data: ModifyInstanceAttributesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceAttributesResponse>;
  /** 预付费实例变配接口 {@link ModifyInstancePreRequest} {@link ModifyInstancePreResponse} */
  ModifyInstancePre(data: ModifyInstancePreRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstancePreResponse>;
  /** 修改密码 {@link ModifyPasswordRequest} {@link ModifyPasswordResponse} */
  ModifyPassword(data: ModifyPasswordRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPasswordResponse>;
  /** 修改路由安全组关联 {@link ModifyRouteSecurityGroupsRequest} {@link ModifyRouteSecurityGroupsResponse} */
  ModifyRouteSecurityGroups(data: ModifyRouteSecurityGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRouteSecurityGroupsResponse>;
  /** 设置自动化运维属性 {@link ModifyRoutineMaintenanceTaskRequest} {@link ModifyRoutineMaintenanceTaskResponse} */
  ModifyRoutineMaintenanceTask(data: ModifyRoutineMaintenanceTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRoutineMaintenanceTaskResponse>;
  /** 修改实例限流规则 {@link ModifyThrottleRuleRequest} {@link ModifyThrottleRuleResponse} */
  ModifyThrottleRule(data: ModifyThrottleRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyThrottleRuleResponse>;
  /** 设置主题属性 {@link ModifyTopicAttributesRequest} {@link ModifyTopicAttributesResponse} */
  ModifyTopicAttributes(data: ModifyTopicAttributesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTopicAttributesResponse>;
  /** 暂停连接器任务 {@link PauseDatahubTaskRequest} {@link PauseDatahubTaskResponse} */
  PauseDatahubTask(data: PauseDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<PauseDatahubTaskResponse>;
  /** 续费Ckafka实例 {@link RenewCkafkaInstanceRequest} {@link RenewCkafkaInstanceResponse} */
  RenewCkafkaInstance(data: RenewCkafkaInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<RenewCkafkaInstanceResponse>;
  /** 重启连接器任务 {@link RestartDatahubTaskRequest} {@link RestartDatahubTaskResponse} */
  RestartDatahubTask(data: RestartDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<RestartDatahubTaskResponse>;
  /** 恢复连接器任务 {@link ResumeDatahubTaskRequest} {@link ResumeDatahubTaskResponse} */
  ResumeDatahubTask(data: ResumeDatahubTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ResumeDatahubTaskResponse>;
  /** HTTP发送消息 {@link SendMessageRequest} {@link SendMessageResponse} */
  SendMessage(data: SendMessageRequest, config?: AxiosRequestConfig): AxiosPromise<SendMessageResponse>;
  /** broker版本升级接口 {@link UpgradeBrokerVersionRequest} {@link UpgradeBrokerVersionResponse} */
  UpgradeBrokerVersion(data: UpgradeBrokerVersionRequest, config?: AxiosRequestConfig): AxiosPromise<UpgradeBrokerVersionResponse>;
}

export declare type Versions = ["2019-08-19"];

export default Ckafka;
