/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** mongodb慢查模板概览明细 */
declare interface Aggregation {
  /** 平均执行时间（ms）。 */
  AvgExecTime?: number;
  /** 平均扫描行数。 */
  AvgDocsExamined?: number;
  /** 产生慢查次数（/天）。 */
  SlowLogCount?: number;
  /** 内存排序次数。 */
  SortCount?: number;
  /** 慢查模板概览。 */
  SlowLogs?: string[];
}

/** 通知模板 */
declare interface AlarmProfileList {
  /** 0-不是 1-是 */
  IsWebHook?: number;
  /** 接收告警用户数量 */
  ReceiveUinCount?: number;
  /** 语言 */
  Lang?: string;
  /** 模板类型 */
  TemplateType?: string;
  /** 备注 */
  Remark?: string;
  /** 接收组数量 */
  ReceiveGroupCount?: number;
  /** 更新用户的uin */
  UpdateUin?: number;
  /** 接收类型 */
  ReceiveType?: number[];
  /** 接收用户信息 */
  ReceiveInfo?: ReceiveInfo[];
  /** 更新时间，格式: "yyyy-MM-dd HH:mm:ss" */
  UpdateTime?: string;
  /** 模板名 */
  TemplateName?: string;
  /** 发送渠道 */
  SendChannel?: number[];
  /** 模板id */
  TemplateId?: number;
  /** webhook数量 */
  WebHookCount?: number;
}

/** 告警规则 */
declare interface AlarmsRules {
  /** 间隔 */
  Interval: number;
  /** 告警名 */
  Name: string;
  /** 指标 */
  Metric: string;
  /** 操作符 */
  Operator: string;
  /** 等级 fatal-致命critical-严重warning-告警information-通知 */
  Severity: string;
  /** 指标值 */
  Value?: number;
}

/** DB 层审计日志单条明细。字段由 DruidCommonUtil#changeLogsTdsqlDB 和 BusinessCodeUtils 固定输出。LogType=All 时额外追加 FlowTime。 */
declare interface AuditDBLogItem {
  /** SQL 执行时间点（格式化字符串，yyyy-MM-dd HH:mm:ss）。 */
  Timestamp?: string | null;
  /** 集群 ID。 */
  ClusterId?: string | null;
  /** 影响行数。 */
  AffectRows?: number | null;
  /** 扫描行数。 */
  CheckRows?: number | null;
  /** CPU 耗时（微秒）。 */
  CpuTime?: number | null;
  /** 后端 Set Host（源字段 dbHost）。 */
  SetHost?: string | null;
  /** SQL 执行所在的数据库名。 */
  DBName?: string | null;
  /** SQL 执行返回的错误码，0 表示成功。 */
  ErrCode?: string | null;
  /** SQL 执行耗时（微秒）。 */
  ExecTime?: number | null;
  /** 客户端来源 IP。 */
  Host?: string | null;
  /** Set 名称（源字段 instanceId）。 */
  SetName?: string | null;
  /** IO 等待时间（微秒）。 */
  IoWaitTime?: number | null;
  /** 锁等待时间（微秒）。 */
  LockWaitTime?: number | null;
  /** SQL 开始时间（纳秒级时间戳）。 */
  SqlStartTimeNs?: number | null;
  /** 查询 ID（用于关联查询）。 */
  QueryId?: string | null;
  /** 查询序号（同一事务内 SQL 的序列号）。 */
  QueryNo?: number | null;
  /** 返回行数（扫描结果集行数）。 */
  SentRows?: number | null;
  /** 执行的 SQL 语句原文。 */
  Sql?: string | null;
  /** SQL 模板 ID。 */
  SqlTemplateId?: string | null;
  /** SQL 类型（如 Select、Insert、Update、Delete 等）。 */
  SqlType?: string | null;
  /** 涉及的表。 */
  Tables?: string | null;
  /** 线程 ID。 */
  ThreadId?: string | null;
  /** SQL 开始时间（毫秒级时间戳）。 */
  SqlStartTime?: number | null;
  /** 事务存活时间（微秒）。 */
  TrxLivingTime?: number | null;
  /** 执行 SQL 的数据库用户名。 */
  User?: string | null;
  /** 事务 ID。 */
  TrxId?: string | null;
  /** 内部 XID。 */
  InternalXId?: string | null;
  /** 业务码（由业务侧 SQL 注释中 i/o/p 等 KV 提取）。 */
  BusinessCode?: string | null;
  /** 网关流转耗时（毫秒），仅 LogType=All 时由 Gateway 日志关联后返回；LogType=DB 时该字段不下发。 */
  FlowTime?: number | null;
}

/** 实例详细信息 */
declare interface AuditInstance {
  /** 审计状态，已开通审计为：YES，未开通审计为：ON。 */
  AuditStatus?: string;
  /** 审计日志大小，为兼容老版本用。 */
  BillingAmount?: number;
  /** 计费确认状态，0-未确认；1-已确认。 */
  BillingConfirmed?: number;
  /** 低频存储时长。 */
  ColdLogExpireDay?: number;
  /** 低频日志存储量单位MB。 */
  ColdLogSize?: number;
  /** 高频日志存储天数。 */
  HotLogExpireDay?: number;
  /** 高频日志存储量，单位MB。 */
  HotLogSize?: number;
  /** 实例Id。 */
  InstanceId?: string;
  /** 日志保存总天数，为高频存储时长+低频存储时长。 */
  LogExpireDay?: number;
  /** 实例创建时间。 */
  CreateTime?: string;
  /** 实例详细信息。 */
  InstanceInfo?: AuditInstanceInfo;
}

/** 实例列表查询条件 */
declare interface AuditInstanceFilter {
  /** 搜索条件名称 */
  Name: string;
  /** 要搜索的条件的值 */
  Values: string[];
}

/** 实例详情 */
declare interface AuditInstanceInfo {
  /** appId。 */
  AppId?: number;
  /** 审计状态，0-未开通审计；1-已开通审计。 */
  AuditStatus?: number;
  /** 实例Id。 */
  InstanceId?: string;
  /** 实例名称。 */
  InstanceName?: string;
  /** 项目Id。 */
  ProjectId?: number;
  /** 实例所在地域。 */
  Region?: string;
  /** 资源Tags。 */
  ResourceTags?: string[];
}

/** 审计日志文件 */
declare interface AuditLogFile {
  /** 审计日志文件生成异步任务ID。 */
  AsyncRequestId?: number;
  /** 审计日志文件名称。 */
  FileName?: string;
  /** 审计日志文件创建时间。格式为 : "2019-03-20 17:09:13"。 */
  CreateTime?: string;
  /** 文件状态值。可能返回的值为："creating" - 生成中;"failed" - 创建失败;"success" - 已生成; */
  Status?: string;
  /** 文件大小，单位为 KB。 */
  FileSize?: number;
  /** 审计日志下载地址。 */
  DownloadUrl?: string;
  /** 错误信息。 */
  ErrMsg?: string;
  /** 文件生成进度。（单位：%） */
  Progress?: number;
  /** 文件生成成功时间。格式: "yyyy-MM-dd HH:mm:ss" */
  FinishTime?: string;
}

/** 过滤条件。可按设置的过滤条件过滤日志。 */
declare interface AuditLogFilter {
  /** 客户端地址。 */
  Host?: string[];
  /** 数据库名称。 */
  DBName?: string[];
  /** 用户名。 */
  User?: string[];
  /** 返回行数。表示筛选返回行数大于该值的审计日志。 */
  SentRows?: number;
  /** 影响行数。表示筛选影响行数大于该值的审计日志。 */
  AffectRows?: number;
  /** 执行时间。单位为：µs。表示筛选执行时间大于该值的审计日志。 */
  ExecTime?: number;
}

/** 审计日志查询过滤条件集合。所有字段均可选。注意：MultiSql 、 ExcludeMultiSql 以 JSON 字符串承载二维数组（云 API 平台不支持二维数组），示例：[[a,b]] 表示 (a OR b)。 */
declare interface AuditLogQueryFilter {
  /** SQL 类型列表，取值如 SELECT、INSERT、UPDATE、DELETE 等。 */
  SqlType?: string[];
  /** 执行耗时范围（毫秒），长度为 2 的数组：[最小值, 最大值]。 */
  ExecTime?: number[];
  /** IO 等待耗时范围（毫秒），长度为 2 的数组。 */
  IoWaitTime?: number[];
  /** CPU 耗时范围（毫秒），长度为 2 的数组。 */
  CpuTime?: number[];
  /** 锁等待耗时范围（毫秒），长度为 2 的数组。 */
  LockWaitTime?: number[];
  /** SQL 执行错误码，例如 0 表示成功。 */
  ErrCode?: string;
  /** 错误信息。 */
  ErrInfo?: string;
  /** 数据库名列表。 */
  DBName?: string[];
  /** 用户名列表。 */
  User?: string[];
  /** 来源 IP 列表。 */
  Host?: string[];
  /** 线程 ID 列表。 */
  ThreadId?: string[];
  /** 代理节点 Host 列表。 */
  ProxyHostList?: string[];
  /** 后端 Set Host 列表。 */
  SetHostList?: string[];
  /** 后端 Set ID 列表。 */
  SetIdList?: string[];
  /** 多 SQL 关键词条件，JSON 字符串，内部为二维数组：第一级为 AND，第二级为 OR。注意云 API 平台不支持二维数组，此处用字符串承载，服务端自动解析。 */
  MultiSql?: string;
  /** 排除的多 SQL 关键词条件，JSON 字符串，结构同 MultiSql。 */
  ExcludeMultiSql?: string;
  /** SQL 模板 ID。 */
  SqlTemplateId?: string;
  /** SQL 开始时间，示例：2026-10-10 11:05:06.002211参数格式：YYYY-MM-DD hh:mm:ss.SSSSSS */
  SqlStartTime?: string;
  /** 查询 ID，关联查询时使用（LogType=All 时必填）。 */
  QueryId?: string;
}

/** Proxy 层审计日志单条明细。字段由 DruidCommonUtil#changeLogsTdsqlProxy 和 BusinessCodeUtils 固定输出。 */
declare interface AuditProxyLogItem {
  /** SQL 执行时间点（格式化字符串，yyyy-MM-dd HH:mm:ss）。 */
  Timestamp?: string | null;
  /** 集群 ID（dcdb/mariadb 集群标识，与 InstanceId 相同）。 */
  ClusterId?: string | null;
  /** 影响行数。 */
  AffectRows?: number | null;
  /** 是否自动提交。1 表示开启，0 表示关闭。 */
  Autocommit?: string | null;
  /** MySQL 网络协议命令类型（如 COM_QUERY、COM_CONNECT 等）。 */
  ComType?: string | null;
  /** 新建连接耗时。 */
  ConnTc?: number | null;
  /** 后端 DB 实例地址（多个用英文逗号分隔）。 */
  DBHost?: string | null;
  /** SQL 执行所在的数据库名。 */
  DBName?: string | null;
  /** SQL 执行返回的错误码，0 表示成功。 */
  ErrCode?: string | null;
  /** 错误信息。 */
  ErrInfo?: string | null;
  /** SQL 执行耗时（微秒）。 */
  ExecTime?: number | null;
  /** 请求结束后仍占用的连接数（非事务请求通常为 0）。 */
  HoldConns?: string | null;
  /** 客户端来源 IP。 */
  Host?: string | null;
  /** 是否开启全局一致性读（0 否、1 是）。 */
  Mc?: string | null;
  /** SQL 开始时间（微秒精度中的微秒部分）。 */
  SqlStartTimeUs?: number | null;
  /** 本次请求新建的连接数。 */
  NewConnNum?: number | null;
  /** Proxy 代理节点地址。 */
  ProxyHost?: string | null;
  /** Proxy ID。 */
  ProxyId?: string | null;
  /** 查询 ID（用于关联查询）。 */
  QueryId?: string | null;
  /** 返回行数（扫描结果集行数）。 */
  SentRows?: number | null;
  /** 是否为 Proxy 改写后的查询：0 原始查询，1 改写后查询。 */
  Splited?: number | null;
  /** 执行的 SQL 语句原文。 */
  Sql?: string | null;
  /** SQL 模板。 */
  SqlTemplate?: string | null;
  /** SQL 模板 ID。 */
  SqlTemplateId?: string | null;
  /** SQL 类型（如 Select、Insert、Create、Login、Set 等）。 */
  SqlType?: string | null;
  /** 涉及的表（多表以英文逗号分隔）。 */
  Tables?: string | null;
  /** 线程 ID。 */
  ThreadId?: string | null;
  /** SQL 开始时间（毫秒级时间戳）。 */
  SqlStartTime?: number | null;
  /** 执行 SQL 的数据库用户名。 */
  User?: string | null;
  /** 客户端连接的 HostPort。 */
  HostPort?: string | null;
  /** Proxy 节点处理线程 ID。 */
  ProxyThread?: string | null;
  /** 后端 DB Host 数量。 */
  DbHostNum?: string | null;
  /** 业务码（由业务侧 SQL 注释中 i/o/p 等 KV 提取）。 */
  BusinessCode?: string | null;
  /** 业务标签（根据业务码后置补齐）。 */
  BusinessTag?: string | null;
}

/** redis自治事件任务详情 */
declare interface AutonomyActionVo {
  /** 自治任务ID。 */
  ActionId?: number;
  /** 自治事件ID。 */
  EventId?: number;
  /** 类型：支持RedisAutoScaleUp */
  Type?: string;
  /** 自治任务触发时间。格式: "yyyy-MM-dd HH:mm:ss" */
  TriggerTime?: string;
  /** 自治任务创建时间。格式: "yyyy-MM-dd HH:mm:ss" */
  CreateTime?: string;
  /** 自治任务更新时间，格式: "yyyy-MM-dd HH:mm:ss" */
  UpdateTime?: string;
  /** 自治任务完成时间。格式: "yyyy-MM-dd HH:mm:ss" */
  FinishTime?: string;
  /** 剩余时间，单位：秒。 */
  ExpireTime?: number;
  /** 触发原因。 */
  Reason?: string;
  /** 自治任务状态：RUNNING，FINISHED，TERMINATED，CANCELLED其中：RUNNING - 运行中 FINISHED - 已完成 TERMINATED - 已终止 CANCELLED - 已取消 */
  Status?: string;
}

/** 自治事件详情 */
declare interface AutonomyEventVo {
  /** 自治事件ID。 */
  EventId?: number;
  /** 自治事件类型：支持RunningAutoRecovery，RedisAutoScale */
  Type?: string;
  /** 自治事件状态：支持 RUNNING，FINISHED，TERMINATED */
  Status?: string;
  /** 触发原因。 */
  Reason?: string;
  /** 自治任务触发时间。 */
  TriggerTime?: number;
  /** 自治任务最后触发时间。 */
  LastTriggerTime?: number;
  /** 自治任务创建时间。 */
  CreateTime?: number;
  /** 自治任务更新时间。 */
  UpdateTime?: number;
  /** 自治任务完成时间；非结束状态的时候，该值无意义。 */
  FinishTime?: number;
}

/** 自治用户配置详情 */
declare interface AutonomyUserProfileInfo {
  /** 是否开启自治。枚举值：true，false。其中：true - 开启false - 关闭 */
  Enabled?: boolean;
  /** 用户Uin。 */
  Uin?: string;
  /** 内存上限。 */
  MemoryUpperLimit?: number;
  /** 指标阈值规则。 */
  ThresholdRule?: MetricThreshold;
  /** 自治功能类型。 */
  EnabledItems?: string[];
}

/** 阻塞树节点，表示一个被阻塞会话。若该会话又阻塞了其它会话，则通过children递归表达。 */
declare interface BlockingChainNode {
  /** 被阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。 */
  BlockedSessionId?: number | null;
  /** 被阻塞会话事务ID。 */
  BlockedTransactionId?: number | null;
  /** 被阻塞会话等待时长（毫秒）。 */
  BlockedWaitTimeMs?: number | null;
  /** 被阻塞会话正在等待的锁模式（SQL Server原生lock_mode枚举，常见取值：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M）。 */
  BlockedLockMode?: string | null;
  /** 被阻塞会话等待资源。 */
  BlockedWaitResource?: string | null;
  /** 被阻塞会话数据库用户。 */
  BlockedLoginName?: string | null;
  /** 被阻塞会话客户端主机。 */
  BlockedHostName?: string | null;
  /** 被阻塞会话客户端应用名。 */
  BlockedClientApp?: string | null;
  /** 被阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status 文本），常见取值：running / sleeping / suspended / background。 */
  BlockedStatus?: string | null;
  /** 被阻塞会话事务隔离级别（SQL Server 原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。 */
  BlockedIsolationLevel?: string | null;
  /** 被阻塞会话当前显式事务名（XEvent transactionname）。 */
  BlockedTransactionName?: string | null;
  /** 被阻塞会话当前显式事务嵌套层数（XEvent trancount）。 */
  BlockedTranCount?: number | null;
  /** 被阻塞会话显式事务 BEGIN TRAN 时刻（XEvent lasttranstarted，SQL Server 服务端本地时区的 ISO 8601 字符串，无时区后缀）。多语句事务场景下比 lastbatchstarted 更稳定。咨视值 1900-01-01T00:00:00 表示未知。 */
  BlockedLastTranStarted?: string | null;
  /** 被阻塞会话正在执行的 SQL 原文（对应 DBCC INPUTBUFFER 返回内容，单条最长 16KB，超长截断）。 */
  BlockedInputBuffer?: string | null;
  /** 被阻塞SQL归一化模板。 */
  BlockedSqlTemplate?: string | null;
  /** 被阻塞SQL模板MD5。 */
  BlockedSqlMd5?: string | null;
  /** 根因分类（继承自所属报告的rootCause）。 */
  RootCause?: string | null;
  /** 本节点上报事件时间（__time），格式：yyyy-MM-dd HH:mm:ss。 */
  ReportTime?: string | null;
  /** 本节点又阻塞的下级会话（可能为空）。 */
  Children?: BlockingChainNode[] | null;
}

/** 阻塞树，一棵阻塞链的完整视图。一棵树的定义：同一(instanceId, monitorLoop)下，通过blocker/blocked边可达构成的一个连通分量。根节点是入度为0的会话（即从未被任何会话阻塞的头blocker）。一个monitorLoop可能对应多棵独立阻塞树。 */
declare interface BlockingChainTree {
  /** 监控轮次ID（同一实例内唯一标识一次采集快照，同一快照可包含多棵独立阻塞树）。 */
  MonitorLoop?: string | null;
  /** 阻塞发生所在的数据库名称（整条链路隶属同一 database，放在树级返回一次即可）。 */
  DatabaseName?: string | null;
  /** 头阻塞会话ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。 */
  BlockingSessionId?: number | null;
  /** 头阻塞会话事务ID。 */
  BlockingTransactionId?: number | null;
  /** 头阻塞会话数据库用户。 */
  BlockingLoginName?: string | null;
  /** 头阻塞会话客户端主机。 */
  BlockingHostName?: string | null;
  /** 头阻塞会话客户端应用名。 */
  BlockingClientApp?: string | null;
  /** 头阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status 文本），常见取值：running / sleeping / suspended / background。sleeping + BlockingTranCount>0 是 C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。 */
  BlockingStatus?: string | null;
  /** 头阻塞会话事务隔离级别（SQL Server 原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。 */
  BlockingIsolationLevel?: string | null;
  /** 头阻塞会话当前显式事务嵌套层数（XEvent trancount）。>0 表示持有显式事务；与 BlockingStatus=sleeping 组合是 C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。 */
  BlockingTranCount?: number | null;
  /** 头阻塞会话正在执行的 SQL 原文（对应 DBCC INPUTBUFFER 返回内容，单条最长 16KB，超长截断）。 */
  BlockingInputBuffer?: string | null;
  /** 头阻塞SQL归一化模板。 */
  BlockingSqlTemplate?: string | null;
  /** 头阻塞SQL模板MD5。 */
  BlockingSqlMd5?: string | null;
  /** 头阻塞会话自身的等待时长（毫秒，来自XML blocking-process/process的waittime属性）。多数场景为0。 */
  BlockingWaitTimeMs?: number | null;
  /** 根因分类。 */
  RootCause?: string | null;
  /** 根因分类的可读中文描述（服务端已完成中文化，前端可直接展示；与 RootCause 代号一一对应；未识别或空值统一返回“未识别”）。 */
  RootCauseDesc?: string | null;
  /** 该链路阻塞事件的起始时间（该树内__time最小值），格式：yyyy-MM-dd HH:mm:ss。 */
  StartTime?: string | null;
  /** 该链路阻塞事件的结束时间（该树内__time最大值），格式：yyyy-MM-dd HH:mm:ss。 */
  EndTime?: string | null;
  /** 该链路最长等待时长（毫秒），作为链路影响时长。 */
  DurationMs?: number | null;
  /** 该链路被阻塞会话数（等价于树节点数-1，即受影响会话数）。 */
  ChainLength?: number | null;
  /** 树深度（根节点为0，最长路径的深度）。 */
  ChainDepth?: number | null;
  /** 被阻塞节点子树（可能为空，也可能多叉或多层）。 */
  Details?: BlockingChainNode[] | null;
}

/** 阻塞日志扁平明细行：一次blocked_process_report（blocker→blocked边）在某一次monitorLoop内被lock monitor捕获的瞬时数据。 */
declare interface BlockingLogItem {
  /** 本条明细行上报时间（事件时间，__time；时区UTC+8），格式：yyyy-MM-dd HH:mm:ss。 */
  ReportTime?: string | null;
  /** 监控轮次ID（同一实例内唯一标识一次采集快照，可透传至DescribeBlockingLockTree下钻查看完整阻塞树）。文本承载数值。 */
  MonitorLoop?: string | null;
  /** 被阻塞方的等待时长（毫秒）。来源：Kafka顶层Fields.duration÷1000（微秒→毫秒），来自SQL Server内核XEvent事件的duration字段。与BlockedWaitTimeMs来源不同但通常非常接近（非严格相等，两者为同一事件的两个独立快照）；仅为OrderBy=durationMs排序别名保留。 */
  DurationMs?: number | null;
  /** 阻塞发生所在的数据库名称。 */
  DatabaseName?: string | null;
  /** 阻塞发生所在的数据库 ID（Fields.database_id，对应 SQL Server sys.databases.database_id）。可配合 DatabaseName 使用：ID 稳定、Name 易读；Name 在重命名场景下会变化，ID 则不会。采样为空时该字段不返回。 */
  DatabaseId?: number | null;
  /** 阻塞锁资源归属的对象 ID（Fields.object_id，对应 SQL Server sys.objects.object_id）。标识具体的表/视图/存储过程等用户对象；可结合 sys.objects 元数据查询对象名。采样为空时该字段不返回。 */
  ObjectId?: number | null;
  /** 阻塞锁资源归属的索引 ID（Fields.index_id，对应 SQL Server sys.indexes.index_id）。常见取值：0=堆（无聚集索引）、1=聚集索引、>1=非聚集索引；>250 通常为系统内部索引（如全文/XML/空间索引），诊断时按"是否为用户索引"判断即可。采样为空时该字段不返回。 */
  IndexId?: number | null;
  /** 根因分类（与枚举BlockingRootCause一一对应）。取值：C1_LONG_QUERY=长查询正常运行阻塞；C2_SLEEPING_UNCOMMITTED=休眠会话且存在未提交事务；C3_CLIENT_NOT_FETCHING=客户端未取完结果行；C4_APP_DEADLOCK=应用层分布式死锁；C5_ROLLBACK=会话正在rollback；C6_ORPHAN_TRANSACTION=孤立事务；UNKNOWN=未识别。 */
  RootCause?: string | null;
  /** 根因分类的可读中文描述（服务端已完成中文化，前端可直接展示；与RootCause代号一一对应，例如C1_LONG_QUERY→"长查询正常运行阻塞，考虑优化SQL/索引"，未识别或空值统一返回"未识别"）。 */
  RootCauseDesc?: string | null;
  /** 头阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。 */
  BlockingSessionId?: number | null;
  /** 头阻塞会话数据库用户。 */
  BlockingLoginName?: string | null;
  /** 头阻塞会话客户端主机。 */
  BlockingHostName?: string | null;
  /** 头阻塞会话客户端应用名。 */
  BlockingClientApp?: string | null;
  /** 头阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status文本），常见取值：running / sleeping / suspended / background。sleeping+trancount>0是C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。 */
  BlockingStatus?: string | null;
  /** 头阻塞会话事务隔离级别（SQL Server原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。 */
  BlockingIsolationLevel?: string | null;
  /** 头阻塞会话当前显式事务名（XEvent transactionname，如user_transaction / implicit_transaction）。 */
  BlockingTransactionName?: string | null;
  /** 头阻塞会话当前显式事务嵌套层数（XEvent trancount）。>0表示持有显式事务；与BlockingStatus=sleeping组合是C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。 */
  BlockingTranCount?: number | null;
  /** 头阻塞会话显式事务BEGIN TRAN时刻（XEvent lasttranstarted，SQL Server服务端本地时区的ISO 8601字符串，无时区后缀）。该字段代表事务持锁开始时刻：ReportTime-BlockingLastTranStarted≈事务持锁时长，用于C1_LONG_QUERY / C6_ORPHAN_TRANSACTION根因复核；在多语句事务场景下比lastbatchstarted更稳定（不会被每个新batch刷新）。值为空表示XML未提供该属性（blocking-process侧常见）。 */
  BlockingLastTranStarted?: string | null;
  /** 头阻塞会话正在执行的SQL原文（对应DBCC INPUTBUFFER返回内容，单条最长16KB，超长截断）。 */
  BlockingInputBuffer?: string | null;
  /** 头阻塞SQL归一化模板。 */
  BlockingSqlTemplate?: string | null;
  /** 头阻塞SQL模板MD5。 */
  BlockingSqlMd5?: string | null;
  /** 头阻塞会话持有或请求的锁模式（SQL Server原生lock_mode枚举；blocker通常不处于等锁状态，该字段多为空）。 */
  BlockingLockMode?: string | null;
  /** 头阻塞会话自身的等待时长（毫秒）。多数场景为0。 */
  BlockingWaitTimeMs?: number | null;
  /** 被阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。 */
  BlockedSessionId?: number | null;
  /** 被阻塞会话事务ID（SQL Server transaction_id，bigint）。 */
  BlockedTransactionId?: number | null;
  /** 被阻塞会话等待时长（毫秒）。来源：XML <blocked-process><process waittime>属性（来自ys.dm_os_waiting_tasks.wait_duration_ms在report生成瞬间的快照）。与DurationMs来源不同但通常非常接近；仅为OrderBy=blockedWaitTimeMs排序别名保留。 */
  BlockedWaitTimeMs?: number | null;
  /** 被阻塞会话正在等待的锁模式（SQL Server原生lock_mode枚举，常见取值：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M）。 */
  BlockedLockMode?: string | null;
  /** 被阻塞会话等待资源。 */
  BlockedWaitResource?: string | null;
  /** 被阻塞会话数据库用户。 */
  BlockedLoginName?: string | null;
  /** 被阻塞会话客户端主机。 */
  BlockedHostName?: string | null;
  /** 被阻塞会话客户端应用名。 */
  BlockedClientApp?: string | null;
  /** 被阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status文本），常见取值：running / sleeping / suspended / background。 */
  BlockedStatus?: string | null;
  /** 被阻塞会话事务隔离级别（SQL Server原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。 */
  BlockedIsolationLevel?: string | null;
  /** 被阻塞会话当前显式事务名（XEvent transactionname）。 */
  BlockedTransactionName?: string | null;
  /** 被阻塞会话当前显式事务嵌套层数（XEvent trancount）。 */
  BlockedTranCount?: number | null;
  /** 被阻塞会话显式事务BEGIN TRAN时刻（XEvent lasttranstarted，SQL Server服务端本地时区的ISO 8601字符串，无时区后缀）。该字段代表事务开始时刻，在多语句事务场景下比lastbatchstarted更稳定。咨视值1900-01-01T00:00:00表示未知。 */
  BlockedLastTranStarted?: string | null;
  /** 被阻塞会话正在执行的SQL原文（对应DBCC INPUTBUFFER返回内容，单条最长16KB，超长截断）。 */
  BlockedInputBuffer?: string | null;
  /** 被阻塞SQL归一化模板。 */
  BlockedSqlTemplate?: string | null;
  /** 被阻塞SQL模板MD5。 */
  BlockedSqlMd5?: string | null;
  /** 被阻塞方 blocked_process_report 原始 XML 文本（含完整执行计划、等待链、死锁明细等原始现场；字段体积较大，KB 级起步）。仅当请求参数 WithXml=true 时才返回；默认 false 时该字段省略，不出现在响应体中。 */
  BlockedProcessXml?: string | null;
}

/** 阻塞趋势时序点，表示某个粒度 bucket 的阻塞聚合统计。 */
declare interface BlockingTrendPoint {
  /** 该 bucket 的实际聚合区间左端（含），格式：yyyy-MM-dd HH:mm:ss。聚合区间为前闭后开 [StartTime, EndTime)。 */
  StartTime?: string | null;
  /** 该 bucket 的实际聚合区间右端（不含），格式：yyyy-MM-dd HH:mm:ss。即 StartTime + GranularityMs。 */
  EndTime?: string | null;
  /** 该 bucket 内的阻塞 report 行数（底层 blocked_process_report 事件数），无数据 bucket 返回 0。 */
  LockCount?: number | null;
  /** 该 bucket 内观测到的不同 monitorLoop 数量（lock monitor 扫描快照数），无数据 bucket 返回 0。 */
  MonitorLoopCount?: number | null;
}

/** redis延迟分布区间详情 */
declare interface CmdCostGroup {
  /** 该延迟区间内命令数占总命令数百分比 */
  Percent?: number;
  /** 延迟区间上界，单位ms */
  CostUpperLimit?: string;
  /** 延迟区间下界，单位ms */
  CostLowerLimit?: string;
  /** 该延迟区间内命令次数 */
  Count?: number;
}

/** redis命令延迟趋势 */
declare interface CmdPerfInfo {
  /** redis命令 */
  Command?: string;
  /** 监控数据 */
  SeriesData?: MonitorMetricSeriesData;
}

/** 联系人contact描述。 */
declare interface ContactItem {
  /** 联系人id。 */
  Id?: number;
  /** 联系人姓名。 */
  Name?: string;
  /** 联系人绑定的邮箱。 */
  Mail?: string;
}

/** 死锁事件列表。按事件时间倒序排列（最近的死锁在前）。 */
declare interface DeadLockLogItem {
  /** 实例 ID，例如 mssql-ks3s56dj。 */
  InstanceId?: string;
  /** 时间字段来源。XML_EVENT 表示时间来自 xml_deadlock_report 的引擎打点；OBSERVED_LOG 表示时间来自 chain/lock 观测记录（partial 事件）。 */
  TimestampSource?: string;
  /** 降级原因码。IsPartial=true 时值为 XML_NOT_AVAILABLE；否则为空。 */
  PartialReasonCode?: string | null;
  /** 被回滚的进程内部指针列表，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 对齐，可用于死锁环节点定位。 */
  VictimProcessIds?: string[];
  /** 原始负载是否被上游截断。true 表示 XmlReport 或 chain/lock payload 有过截断，会影响诊断可信度。 */
  PayloadTruncated?: boolean;
  /** 组成本事件的所有 XEvent 原始消息 UUID 列表（去重后按字典序排序），用于多源溯源、审计、补数。 */
  SourceUuids?: string[];
  /** 实际可归因（有 TransactionId）的事务数量。 */
  ObservedTransactionCount?: number;
  /** 死锁发生时间。ISO-8601 带偏移格式，例如 2026-09-16T06:58:52.611+00:00。来源于 XEvent 原始 timestamp。 */
  EventTimestamp?: string;
  /** 死锁图完整性。COMPLETE 表示成功装配 xml_deadlock_report；MISSING 表示无 xml 只有 chain/lock 消息（对应 IsPartial=true）。 */
  GraphStatus?: string;
  /** 本次响应中是否内联了原始死锁 XML。仅当请求参数 IncludeXml=true 且事件为 COMPLETE 时为 true。 */
  XmlIncluded?: boolean;
  /** 参与死锁的进程总数。2 方死锁最常见，N 方死锁更严重。 */
  ProcessCount?: number;
  /** 参与死锁的事务列表（按 IsVictim=true 排前、TransactionId 升序）。每个事务下可能有多个 Session（例如并行执行 worker）。 */
  Transactions?: DeadlockTransaction[];
  /** 引擎内的死锁编号，例如 84。与 SQL Server 端 xml_deadlock_report 对齐。同实例短期内可辨识，重启后会复用。若上游数据缺失则为 null。 */
  DeadlockId?: string;
  /** 原始 SQL Server 死锁图 XML 字符串（xml_deadlock_report 输出）。IncludeXml=false 或事件为 partial 时为 null。可用于前端直接绘制死锁环、AI 深度诊断，或落到对象存储做冷归档。 */
  XmlReport?: string;
  /** 原始 XML 字节数，用于采集侧健康度评估。partial 事件为 null。 */
  OriginalXmlBytes?: number;
  /** 被 SQL Server 选中回滚的会话 SPID 列表（去重）。DBA 复盘定位牺牲者的核心字段。 */
  VictimSessionIds?: number[];
  /** 是否为降级 partial 事件。true 表示无 xml_deadlock_report，Transactions/Resources 只能从 chain/lock 消息尽力还原。AI 诊断前建议过滤 IsPartial=true 的记录。 */
  IsPartial?: boolean;
  /** 涉及的数据库名去重列表，用于分库聚合与影响范围判断。 */
  DatabaseNames?: string[];
  /** 事件唯一 ID，格式为 xml:<uuid> 或 partial:<uuid>。前缀 xml 表示由 xml_deadlock_report 装配的完整事件；partial 表示只有 chain/lock 消息的降级事件。可作为幂等主键。 */
  EventId?: string;
  /** 死锁事件级签名（SHA-1 前 16 位）。基于参与死锁的所有锁资源三元组 (Kind, ObjectName, IndexName, Mode) 排序后计算，用于聚合相同锁冲突模式的死锁模板。partial 事件无 Resources 时为 null。 */
  DeadlockSignature?: string;
  /** 死锁涉及的锁资源节点列表。每个资源节点有若干 Owners（持有边）与 Waiters（等待边），二者组合构成死锁环。partial 事件为空数组。 */
  Resources?: DeadlockResource[];
  /** XE 辅助事件（chain/lock）与 XML 图的关联状态。MATCHED 表示至少一个 chain/lock 消息已关联到该 xml；UNMATCHED 表示只有孤立 xml 或降级 partial 事件。 */
  AssociationStatus?: string;
  /** 参与死锁的事务总数（有 TransactionId 的会话按事务分组后的数量）。当存在无 TransactionId 的会话时为 null，通过 ObservedTransactionCount 与该字段的差值可以判断归因缺失情况。 */
  TransactionCount?: number;
}

/** SQL Server 执行栈中的单个帧。 */
declare interface DeadlockFrame {
  /** 帧对应的行号（存储过程内的行号）。 */
  Line?: number;
  /** 语句在存储过程文本内的起始字节偏移。 */
  StatementStart?: number;
  /** 存储过程名。adhoc 表示动态 SQL、非存过。 */
  ProcName?: string;
  /** SQL 句柄（0x 十六进制字节），用于拉取具体语句文本和关联执行计划。 */
  SqlHandle?: string;
  /** 语句在存储过程文本内的结束字节偏移。StatementStart/StatementEnd 组合用于精确切片。 */
  StatementEnd?: number;
}

/** 死锁涉及的锁资源节点。Owners（持有边）+ Waiters（等待边）与 Transactions[].Processes[] 关联，构成完整死锁环。 */
declare interface DeadlockResource {
  /** 锁资源对应的索引名。keylock/ridlock 尤为重要，可判断索引设计是否合理。 */
  IndexName?: string;
  /** 分区 HoBT ID（从 Attributes.hobtid 抽出）。分区表死锁排查必需字段，可定位到具体物理分区。 */
  PartitionId?: string;
  /** 等待该锁资源的进程列表（死锁环的等待边）。 */
  Waiters?: WaiterItem[];
  /** 锁资源类型。常见值：keylock / pagelock / objectlock / ridlock / applicationlock / exchangeEvent 等。 */
  Kind?: string;
  /** 锁模式。常见值：X（排他）/ U（更新）/ S（共享）/ IX / IU / RangeS-U / RangeX-X 等。 */
  Mode?: string;
  /** 关联对象 ID（从 Attributes.associatedObjectId 抽出）。ObjectName 为空时可用于兜底定位对象。 */
  AssociatedObjectId?: string;
  /** SQL Server 引擎内的锁资源指针，例如 lock26054644a80。环内节点唯一标识，串联 Owners/Waiters。 */
  Id?: string;
  /** 锁资源对应的数据库对象名，格式 '数据库.架构.表'，例如 tempdb.dbo.dl_a。applicationlock 无此字段。 */
  ObjectName?: string;
  /** 持有该锁资源的进程列表（死锁环的持有边）。 */
  Owners?: OwnerItem[];
}

/** 参与死锁的单个进程/会话。 */
declare interface DeadlockSession {
  /** SQL 归一化后的指纹（SHA-1 前 16 位）。去掉字面量、注释、参数名、空白差异后计算，抗字面量差异，用于聚合相同 SQL 模板。SqlText 为空时为 null。 */
  SqlFingerprint?: string;
  /** SQL Server 登录账号，用于权限归因。可判断是 SQLAgent、业务账号还是 DBA 账号。 */
  LoginName?: string;
  /** 会话执行栈帧列表（xml 的 executionStack.frame），用于定位到存储过程内的具体语句区间。partial 事件为空数组。 */
  Frames?: DeadlockFrame[];
  /** 事务隔离级别，例如 'read committed (2)'、'repeatable read (3)'、'serializable (4)' 等。显著影响锁形态和死锁模式。 */
  IsolationLevel?: string;
  /** 进程状态。常见值：suspended（挂起等锁）/ running / background。判断是否运行中被检测终止。 */
  ProcessStatus?: string;
  /** 客户端应用名（xml 的 clientapp）。判断连接来源，例如 SQLAgent Job、ORM、SSMS、业务服务名等。 */
  ClientApp?: string;
  /** 会话的 DEADLOCK_PRIORITY 设置。-10 表示主动降级为牺牲者候选；10 表示优先级更高。可解释为何这一方成为牺牲品。 */
  Priority?: number;
  /** 会话当前活跃的数据库名（xml 的 currentdbname）。 */
  DatabaseName?: string;
  /** 本进程当前持有的锁资源描述列表（死锁环的持有边）。格式同 LockRequest 但结尾为 'holding'。partial 事件为空数组。 */
  LockHold?: string[];
  /** 会话最近执行的 SQL 文本（xml 的 InputBuf）。是 AI 诊断的主输入与 SqlFingerprint 的来源。 */
  SqlText?: string;
  /** 客户端主机的 IP 地址（点分十进制，来自 message.ip）。判断是否来自同一台机器、批处理源。 */
  Host?: string;
  /** 会话当前活跃的数据库 ID（xml 的 currentdb）。 */
  DatabaseId?: number;
  /** 本事务是否为牺牲事务。true 表示 SQL Server 已回滚该事务；false 表示正常提交；null 表示 XML 缺 VictimProcessIds 无法判定。 */
  IsVictim?: boolean;
  /** 等锁时长，单位毫秒。判断死锁检测延迟、事务超时的辅助指标。 */
  WaitTimeMs?: number;
  /** 事务开始时间（xml 里的 lasttranstarted，本地时间字符串，如 2026-09-16T14:58:23.840）。用于分析长事务、锁持有时长。 */
  LastTransStarted?: string;
  /** 该边对应进程的并行执行子线程 ID。 */
  ExecutionContextId?: number;
  /** SQL Server 引擎内的进程指针，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 拼接死锁环。partial 事件为 null。 */
  ProcessId?: string;
  /** 归一化后的客户端应用名。去掉 SQLAgent 的 JobId（16-64 位十六进制串）、Step 号、GUID、末尾进程号等易变部分，用于按应用类别聚合。 */
  ClientAppNormalized?: string;
  /** 本进程正在等待的锁资源描述列表（死锁环的等待边）。每条形如 'keylock on tempdb.dbo.dl_a mode X waiting'。applicationlock 会展示原始资源名（如 'lock_a'）。partial 事件为空数组。 */
  LockRequest?: string[];
  /** SQL Server 会话 ID。日志排查主键。 */
  SessionId?: number;
}

/** 参与死锁的单个事务。 */
declare interface DeadlockTransaction {
  /** 事务最终状态。Rollback（被回滚，对应 IsVictim=true）/ Normal（正常，对应 IsVictim=false）/ Unknown（无 victim 信息）。 */
  Status?: string;
  /** SQL Server 引擎内的事务 ID。同实例短期内唯一。与 Auxiliary 记录里的 transaction_id 对齐。 */
  TransactionId?: string;
  /** 本事务是否为牺牲事务。true 表示 SQL Server 已回滚该事务；false 表示正常提交；null 表示 XML 缺 VictimProcessIds 无法判定。 */
  IsVictim?: boolean;
  /** 该事务下的进程/会话列表。并行计划下同一事务可能包含多个 worker（SessionId 相同 ExecutionContextId 不同）。 */
  Sessions?: DeadlockSession[];
}

/** MongoDB 产品会话查询特有参数。 */
declare interface DescribeProcessListMongodbParams {
  /** 线程的ID，用于筛选线程列表。 */
  Id?: number;
  /** 线程的操作主机地址，用于筛选线程列表。 */
  Host?: string;
  /** 线程的操作数据库，用于筛选线程列表，如果是多个使用 ',' 分割。 */
  Db?: string;
  /** 命令过滤条件（本地扩展参数，非 v1 官方入参）。 */
  Command?: string;
  /** 线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。 */
  Time?: number;
  /** 命令类型，如果是多个使用 ',' 分割。 */
  Type?: string;
}

/** MySQL 系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）会话查询特有参数。 */
declare interface DescribeProcessListMysqlParams {
  /** 用户名过滤条件。 */
  User?: string;
  /** 主机地址过滤条件。 */
  Host?: string;
  /** 数据库名过滤条件。 */
  Db?: string;
  /** 命令过滤条件，支持 "Not Sleep" 表示非睡眠连接。 */
  Command?: string;
  /** 执行时间阈值（秒）过滤条件。 */
  Time?: number;
  /** 会话ID过滤条件。 */
  Id?: number;
  /** 会话状态过滤条件。 */
  State?: string;
  /** SQL信息过滤条件。 */
  Info?: string;
  /** 会话统计维度，目前仅支持 SqlTag。示例：[{"Dimension":"SqlTag","Data":["p=position","c=idCard"]}]。 */
  StatDimensions?: StatDimension[];
}

/** PostgreSQL 产品会话查询特有参数。 */
declare interface DescribeProcessListPostgresParams {
  /** 会话状态过滤条件。 */
  State?: string;
  /** 进程ID过滤条件。 */
  Pid?: number;
  /** 主机地址过滤条件。 */
  Host?: string;
  /** 数据库名过滤条件。 */
  DbName?: string;
  /** 用户名过滤条件。 */
  UserName?: string;
  /** SQL信息过滤条件。 */
  Info?: string;
  /** 应用名过滤条件。 */
  AppName?: string;
  /** 语句开始时间过滤条件。 */
  StatementStart?: string;
}

/** Redis 产品会话查询特有参数。 */
declare interface DescribeProcessListRedisParams {
  /** 偏移量，默认为0。 */
  Offset?: number;
}

/** SQL Server 产品会话查询特有参数。列名与 PAAS ExecuteDBBrainQuery SqlNo=2 模板 Filter 白名单对齐（id/user/host/db/command/state/time/info）。 */
declare interface DescribeProcessListSqlServerParams {
  /** 会话ID过滤条件。 */
  SessionId?: number;
  /** 主机名过滤条件，模糊匹配。 */
  HostName?: string;
  /** 登录名过滤条件。 */
  LoginName?: string;
  /** 数据库名过滤条件。 */
  DbName?: string;
  /** 会话状态过滤条件，如 running / sleeping / suspended。 */
  Status?: string;
  /** 命令类型过滤条件，支持 "Not Sleep" 表示非睡眠连接。 */
  Command?: string;
  /** SQL 文本模糊过滤条件。 */
  SqlText?: string;
  /** 执行时长阈值（秒）过滤条件，仅返回执行时长不小于该值的会话。 */
  Time?: number;
}

/** 实例诊断历史事件 */
declare interface DiagHistoryEventItem {
  /** 诊断类型。支持值包括"高危账号","自增键耗尽","连接性检查","CPU利用率","死锁","全表扫描","高并发/压力请求","预编译语句过多","内存利用率","Metadata lock","磁盘超限","内存超限","只读锁","只读实例剔除","行锁","活跃会话","慢SQL","数据库快照","磁盘空间利用率","执行计划变化","主从切换","Table open cache命中率低","大表","事务未提交","事务导致复制延迟"等。 */
  DiagType?: string;
  /** 结束时间。 */
  EndTime?: string;
  /** 开始时间。 */
  StartTime?: string;
  /** 事件唯一ID 。 */
  EventId?: number;
  /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
  Severity?: number;
  /** 诊断概要。 */
  Outline?: string;
  /** 诊断项说明。 */
  DiagItem?: string;
  /** 实例 ID 。 */
  InstanceId?: string;
  /** 保留字段。 */
  Metric?: string;
  /** 地域。 */
  Region?: string;
  /** 集群ID。 */
  ClusterId?: string;
  /** 集群名称。 */
  ClusterName?: string;
  /** vip地址。 */
  Vip?: string;
  /** vip端口。 */
  Vport?: number;
}

/** 健康报告URL信息 */
declare interface DiagReportUrlItem {
  /** 异步任务ID。 */
  AsyncRequestId?: number | null;
  /** 报告下载地址。 */
  ReportUrl?: string | null;
  /** 链接过期时间，Unix时间戳（秒），-1表示永不过期。 */
  ExpireTime?: number | null;
}

/** 异常事件信息。 */
declare interface EventInfo {
  /** 事件 ID 。 */
  EventId?: number;
  /** 诊断类型。包含以下值：内存利用率，CPU利用率，磁盘空间利用率，复制，复制IO线程中断。 */
  DiagType?: string;
  /** 开始时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX" */
  StartTime?: string;
  /** 结束时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX" */
  EndTime?: string;
  /** 概要。 */
  Outline?: string;
  /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
  Severity?: number;
  /** 扣分。 */
  ScoreLost?: number;
  /** 保留字段。 */
  Metric?: string;
  /** 告警数目。 */
  Count?: number;
}

/** 描述组信息。 */
declare interface GroupItem {
  /** 组id。 */
  Id?: number;
  /** 组名称。 */
  Name?: string;
  /** 组成员数量。 */
  MemberCount?: number;
}

/** 健康报告任务详情。 */
declare interface HealthReportTask {
  /** 异步任务请求 ID。 */
  AsyncRequestId?: number;
  /** 任务的触发来源，支持的取值包括："DAILY_INSPECTION" - 实例巡检；"SCHEDULED" - 定时生成；"MANUAL" - 手动触发。 */
  Source?: string;
  /** 任务完成进度，单位%。 */
  Progress?: number;
  /** 任务创建时间，如“2025-09-30 12:13:14”。 */
  CreateTime?: string;
  /** 任务开始执行时间，如“2025-09-30 13:13:14”。 */
  StartTime?: string;
  /** 任务完成执行时间，如“2025-09-30 14:13:14”。 */
  EndTime?: string;
  /** 任务所属实例的基础信息。 */
  InstanceInfo?: InstanceBasicInfo;
  /** 健康报告中的健康信息。 */
  HealthStatus?: HealthStatus;
  /** 任务所属实例的标签信息 */
  Tags?: TagInfo[];
}

/** 获取健康得分返回的详情。 */
declare interface HealthScoreInfo {
  /** 异常详情。 */
  IssueTypes?: IssueTypeInfo[];
  /** 异常事件总数。 */
  EventsTotalCount?: number;
  /** 健康得分。 */
  HealthScore?: number;
  /** 健康等级, 如："HEALTH", "SUB_HEALTH", "RISK", "HIGH_RISK"。其中：HEALTH - 健康SUB_HEALTH - 亚健康RISK - 危险HIGH_RISK - 高危 */
  HealthLevel?: string;
}

/** 健康得分趋势 */
declare interface HealthScoreTimeSeriesData {
  /** 平均得分 */
  Avg?: number;
  /** 健康状态1-health2-warning3-critical */
  HealthStatus?: number;
  /** 指标名称 */
  Metric?: string;
  /** 得分序列 */
  Series?: number[];
  /** 时间序列，单位：毫秒数 */
  Timestamp?: number[];
  /** 单位 */
  Unit?: string;
}

/** 实例健康详情。 */
declare interface HealthStatus {
  /** 健康分数，满分100。 */
  HealthScore?: number;
  /** 健康等级，取值包括："HEALTH" - 健康；"SUB_HEALTH" - 亚健康；"RISK"- 危险；"HIGH_RISK" - 高危。 */
  HealthLevel?: string;
  /** 总扣分分数。 */
  ScoreLost?: number;
  /** 扣分详情。 */
  ScoreDetails?: ScoreDetail[];
  /** 健康等级版本，默认为"V1" */
  HealthLevelVersion?: string;
}

/** 索引详细信息 */
declare interface IndexDDLInfo {
  /** 索引名称。 */
  IndexName?: string;
  /** 创建索引语句。 */
  DDL?: string;
}

/** 推荐的索引 */
declare interface IndexesToBuild {
  /** 索引id，唯一标识一个索引。 */
  Id?: number;
  /** 创建索引命令。 */
  IndexCommand?: string;
  /** 索引字符串。 */
  IndexStr?: string;
  /** 优化级别，1-4，优先级从高到低。 */
  Level?: number;
  /** 索引得分。 */
  Score?: number;
  /** 签名。 */
  Signs?: string[];
  /** 0-待创建；1-创建中。 */
  Status?: number;
}

/** 无效索引 */
declare interface IndexesToDrop {
  /** 索引字符串。 */
  IndexStr?: string;
  /** 索引得分。 */
  Score?: number;
  /** 无效原因。 */
  Reason?: string;
  /** 删除索引命令。 */
  IndexCommand?: string;
  /** 索引名。 */
  IndexName?: string;
}

/** 实例基础信息。 */
declare interface InstanceBasicInfo {
  /** 实例ID。 */
  InstanceId?: string;
  /** 实例名称。 */
  InstanceName?: string;
  /** 实例内网IP。 */
  Vip?: string;
  /** 实例内网Port。 */
  Vport?: number;
  /** 实例产品。 */
  Product?: string;
  /** 实例引擎版本。 */
  EngineVersion?: string;
  /** CPU数量，对于Redis为0。 */
  Cpu?: number;
  /** 实例部署模式。MySQL 实例类型取值包括"STANDARD"-标准类型,"CUSTOM"-普通类型, "EXCLUSIVE"-独占类型, "CUSTOMER_AGENT"-用户代理类型, "CUSTOMER_DIRECT"-用户直连类型,"CLOUD_NATIVE_CLUSTER_EXCLUSIVE"-云原生独占集群, "CLOUD_NATIVE_CLUSTER"-云原生集群。 */
  DeployMode?: string;
  /** 实例内存配置。 */
  InstanceConf?: RedisInstanceConf;
  /** DBbrain是否支持该实例。 */
  IsSupported?: boolean;
  /** 实例内存，单位MB。 */
  Memory?: number;
  /** 实例地域。 */
  Region?: string;
  /** 实例子网统一ID，对于redis为空字符串。 */
  UniqSubnetId?: string;
  /** 实例私有网络统一ID，对于redis为空字符串。 */
  UniqVpcId?: string;
  /** 实例磁盘容量，对于Redis为0。 */
  Volume?: number;
}

/** 实例配置。 */
declare interface InstanceConfs {
  /** 数据库巡检开关, Yes/No。 */
  DailyInspection?: string;
  /** 实例概览开关，Yes/No。 */
  OverviewDisplay?: string;
  /** redis大key分析的自定义分割符，仅redis使用 */
  KeyDelimiters?: string[];
  /** 分片节点数量。 */
  ShardNum?: string;
  /** 是否开启大key周期性分析，仅redis产品有效。 */
  AnalysisTopKey?: string;
}

/** 实例id */
declare interface InstanceID {
  /** 实例id */
  InstanceId?: string;
}

/** 查询实例列表，返回实例的相关信息的对象。 */
declare interface InstanceInfo {
  /** 实例ID。 */
  InstanceId?: string;
  /** 实例名称。 */
  InstanceName?: string;
  /** 实例所属地域。 */
  Region?: string;
  /** 健康得分。 */
  HealthScore?: number;
  /** 所属产品。 */
  Product?: string;
  /** 异常事件数量。 */
  EventCount?: number;
  /** 实例类型：1:MASTER；2:DR，3：RO，4:SDR。 */
  InstanceType?: number;
  /** 核心数。 */
  Cpu?: number;
  /** 内存，单位MB。 */
  Memory?: number;
  /** 硬盘存储，单位GB。 */
  Volume?: number;
  /** 数据库版本。 */
  EngineVersion?: string;
  /** 内网地址。 */
  Vip?: string;
  /** 内网端口。 */
  Vport?: number;
  /** 接入来源。 */
  Source?: string;
  /** 分组ID。 */
  GroupId?: string;
  /** 分组组名。 */
  GroupName?: string;
  /** 实例状态：0：发货中；1：运行正常；4：销毁中；5：隔离中。 */
  Status?: number;
  /** 子网统一ID。 */
  UniqSubnetId?: string;
  /** cdb类型。 */
  DeployMode?: string;
  /** cdb实例初始化标志：0：未初始化；1：已初始化。 */
  InitFlag?: number;
  /** 任务状态。 */
  TaskStatus?: number;
  /** 私有网络统一ID。 */
  UniqVpcId?: string;
  /** 实例巡检/概览的状态。 */
  InstanceConf?: InstanceConfs;
  /** 资源到期时间。 */
  DeadlineTime?: string;
  /** 是否是DBbrain支持的实例。 */
  IsSupported?: boolean;
  /** 实例安全审计日志开启状态：ON： 安全审计开启；OFF： 未开启安全审计。 */
  SecAuditStatus?: string;
  /** 实例审计日志开启状态，ALL_AUDIT： 开启全审计；RULE_AUDIT： 开启规则审计；UNBOUND： 未开启审计。 */
  AuditPolicyStatus?: string;
  /** 实例审计日志运行状态：normal： 运行中； paused： 欠费暂停。 */
  AuditRunningStatus?: string;
  /** 内网vip。 */
  InternalVip?: string;
  /** 内网port。 */
  InternalVport?: number;
  /** 创建时间。 */
  CreateTime?: string;
  /** 所属集群ID（仅对集群数据库产品该字段非空，如TDSQL-C）。 */
  ClusterId?: string;
  /** 所属集群名称（仅对集群数据库产品该字段非空，如TDSQL-C）。 */
  ClusterName?: string;
  /** 自建MySQL的Agent状态，"not_deployed" - 未部署，"deploying" - 部署中，"connected" - 连接正常，"deploy_failed" - 连接失败，"monitoring" - 连接正常，"stopped" - 暂停连接，"connect_failed" - 连接失败，unknown - 未知。 */
  AgentStatus?: string;
  /** 自建MySQL的实例状态，"not_attached" - 未连接，"attached" - 连接正常，"failed" - 连接失败，"stopped" - 停止监控，unknown- 未知。 */
  InstanceStatus?: string;
}

/** 数据库实例基本信息 */
declare interface InstanceItem {
  /** 实例ID。 */
  InstanceId?: string;
  /** 数据库类型，如 mysql、cynosdb、mariadb、dcdb、mongodb、postgres、redis、dbbrain-mysql、tdstore。 */
  Product?: string;
  /** 地域英文ID。 */
  Region?: string;
  /** 集群ID，仅集群类产品返回。 */
  ClusterId?: string | null;
  /** 引擎版本。 */
  EngineVersion?: string | null;
  /** 实例状态，1表示运行中。 */
  Status?: number | null;
  /** 实例创建时间。 */
  CreateTime?: string | null;
  /** 实例到期时间。 */
  DeadlineTime?: string | null;
}

/** 指标信息。 */
declare interface IssueTypeInfo {
  /** 指标分类：AVAILABILITY：可用性，MAINTAINABILITY：可维护性，PERFORMANCE，性能，RELIABILITY可靠性。 */
  IssueType: string;
  /** 异常事件。 */
  Events: EventInfo[];
  /** 异常事件总数。 */
  TotalCount: number;
}

/** 邮件发送配置 */
declare interface MailConfiguration {
  /** 是否开启邮件发送: 0, 否; 1, 是。 */
  SendMail: number;
  /** 地域配置, 如["ap-guangzhou", "ap-shanghai"]。巡检的邮件发送模板，配置需要发送巡检邮件的地域；订阅的邮件发送模板，配置当前订阅实例的所属地域。 */
  Region: string[];
  /** 包含的健康等级，包括值：HEALTH-健康，SUB_HEALTH-亚健康，RISK-风险，HIGH_RISK-高危。 */
  HealthStatus: string[];
  /** 联系人id, 联系人/联系组不能都为空。 */
  ContactPerson?: number[];
  /** 联系组id, 联系人/联系组不能都为空。 */
  ContactGroup?: number[];
}

/** 自治指标阈值 */
declare interface MetricThreshold {
  /** 指标。 */
  Metric?: string;
  /** 阈值。 */
  Threshold?: number;
  /** 时间间隔。 */
  Duration?: number;
}

/** MongoDB 集合级空间使用明细，包含集合的存储、索引、碎片等各维度指标。 */
declare interface MongoCollectionDetail {
  /** 集合命名空间，格式为 db.collection。 */
  CollStats?: string | null;
  /** 集合逻辑大小（字节，未压缩）。 */
  CollectionSize?: number | null;
  /** 集合已分配但未使用的空间（字节）。 */
  DataFree?: number | null;
  /** 空间利用率（百分比字符串）。 */
  SpaceRatio?: string | null;
  /** 碎片率（百分比字符串）。 */
  FragRatio?: string | null;
  /** 集合数据大小（字节）。 */
  Size?: number | null;
  /** 所有索引占用大小（字节）。 */
  TotalIndexSize?: number | null;
  /** 平均文档大小（字节）。 */
  AvgObjSize?: number | null;
  /** 集合实际占用存储大小（字节，压缩后）。 */
  StorageSize?: number | null;
  /** 文档数量。 */
  Count?: number | null;
  /** 压缩率（百分比字符串）。 */
  CompressionRatio?: string | null;
  /** 可复用文件空间（字节）。 */
  FileReuseBytes?: number | null;
}

/** Mongodb索引项 */
declare interface MongoDBIndex {
  /** 实例id。 */
  ClusterId?: string;
  /** 表名。 */
  Collection?: string;
  /** 库名。 */
  Db?: string;
  /** 优化级别，1-4，优先级从高到低。 */
  Level?: number;
  /** 得分。 */
  Score?: number;
  /** 推荐索引列表。 */
  IndexesToBuild?: IndexesToBuild[];
  /** 无效索引列表。 */
  IndexesToDrop?: IndexesToDrop[];
}

/** mongodb会话详情 */
declare interface MongoDBProcessItem {
  /** 是否内部IP */
  IsInternalIp?: boolean | null;
  /** 语句类型 */
  Type?: string | null;
  /** 语句详情 */
  Command?: string | null;
  /** 节点ID */
  InstanceNodeId?: string | null;
  /** 客户端ip */
  Host?: string | null;
  /** 运行时间 */
  Time?: number | null;
  /** 会话ID */
  ID?: number | null;
  /** 分片名称 */
  ShardName?: string | null;
  /** 用户 */
  User?: string | null;
  /** 数据库 */
  DB?: string | null;
}

/** mongodb 会话列表 返回数据结构 */
declare interface MongoDBProcessList {
  /** 列名字段 */
  Names?: string[] | null;
  /** 接口返回数据详情 */
  Data?: MongoDBProcessItem[] | null;
}

/** MongoDB 产品库级空间对象项，描述单个数据库的空间使用统计信息。 */
declare interface MongoDBSchemaSpaceItem {
  /** 数据库名。 */
  Db?: string | null;
  /** 数据采集时间戳（毫秒）。 */
  Timestamp?: number | null;
  /** 磁盘占用大小（字节）。 */
  SizeOnDisk?: number | null;
  /** 库级数据大小（字节）。 */
  Size?: number | null;
  /** 库级平均文档大小（字节）。 */
  AvgObjSize?: number | null;
  /** 库级文档数量。 */
  Count?: number | null;
  /** 库级存储大小（字节）。 */
  StorageSize?: number | null;
  /** 库级索引总大小（字节）。 */
  TotalIndexSize?: number | null;
  /** 库级已分配未使用空间（字节）。 */
  DataFree?: number | null;
  /** 库级碎片率（百分比字符串）。 */
  FragRatio?: string | null;
  /** 库级可复用文件空间（字节）。 */
  FileReuseBytes?: number | null;
  /** 库空间占比（百分比字符串）。 */
  DatabaseRatio?: string | null;
}

/** MongoDB 产品表级（集合级）空间对象项，描述单个集合的空间使用统计信息。 */
declare interface MongoDBTableSpaceItem {
  /** 应用 Id（AppId）。 */
  AppId?: number | null;
  /** 实例 Id。 */
  InstanceId?: string | null;
  /** 数据库名。 */
  Db?: string | null;
  /** 数据采集时间戳（毫秒）。 */
  Timestamp?: number | null;
  /** 磁盘占用大小（字节）。 */
  SizeOnDisk?: number | null;
  /** 集合级空间使用明细。 */
  Collection?: MongoCollectionDetail | null;
}

/** MongoDB 产品的会话列表结果。 */
declare interface MongodbProcessResult {
  /** 会话列表数据。 */
  ProcessList?: MongoDBProcessList | null;
}

/** MongoDB 产品表空间数据对象。对应 V1 底层返回的顶层包装结构，包含集合级空间明细数组 SpaceSchemas 与外层采集时间戳 Timestamp。 */
declare interface MongodbSpaceObjectItem {
  /** 集合级空间明细数组。每项含顶层标识字段（AppId/InstanceId/Db/Timestamp/SizeOnDisk）与嵌套 Collection 明细。 */
  SpaceSchemas?: MongoDBTableSpaceItem[] | null;
  /** 数据采集时间戳（秒）。 */
  Timestamp?: number | null;
}

/** 监控数据（浮点型） */
declare interface MonitorFloatMetric {
  /** 指标名称。 */
  Metric?: string;
  /** 指标单位。 */
  Unit?: string;
  /** 指标值。 */
  Values?: number[];
}

/** 单位时间间隔内的监控指标数据（浮点型） */
declare interface MonitorFloatMetricSeriesData {
  /** 监控指标。 */
  Series?: MonitorFloatMetric[];
  /** 监控指标对应的时间戳。 */
  Timestamp?: number[];
}

/** 监控数据 */
declare interface MonitorMetric {
  /** 指标名称。 */
  Metric?: string;
  /** 指标单位。 */
  Unit?: string;
  /** 指标值。 */
  Values?: number[];
}

/** 单位时间间隔内的监控指标数据 */
declare interface MonitorMetricSeriesData {
  /** 监控指标。 */
  Series?: MonitorMetric[];
  /** 监控指标对应的时间戳。（精度：秒） */
  Timestamp?: number[];
}

/** 关系型数据库线程 */
declare interface MySqlProcess {
  /** 线程ID。 */
  ID?: string;
  /** 线程的操作账号名。 */
  User?: string;
  /** 线程的操作主机地址。 */
  Host?: string;
  /** 线程的操作数据库。 */
  DB?: string;
  /** 线程的操作状态。包含以下枚举值：Sending data​-线程正在处理查询结果， ​Sorting result​-线程正在对查询结果进行排序​，Creating tmp table​-线程正在创建临时表，Altering table​-线程正在执行表结构变更，Updating-线程执行更新中。 */
  State?: string;
  /** 线程的执行类型。包含以下枚举值：Sleep-线程处于空闲状态，Query-线程正在执行一个查询，Connect-从服务器连接到主服务器，Execute-线程正在执行预处理语句。 */
  Command?: string;
  /** 线程的操作时长，单位秒。 */
  Time?: string;
  /** 线程的操作语句。 */
  Info?: string;
  /** sql类型 */
  SqlType?: string | null;
}

/** MySQL 系列产品单个会话项。 */
declare interface MySqlProcessItem {
  /** 线程ID。 */
  ID?: string | null;
  /** 线程的操作账号名。 */
  User?: string | null;
  /** 线程的操作主机地址。 */
  Host?: string | null;
  /** 线程的操作数据库。 */
  DB?: string | null;
  /** 线程的操作状态。 */
  State?: string | null;
  /** 线程的执行类型。 */
  Command?: string | null;
  /** 线程的操作时长，单位秒。 */
  Time?: string | null;
  /** 线程的操作语句。 */
  Info?: string | null;
  /** SQL 类型。 */
  SqlType?: string | null;
  /** 节点ID（仅 TDStore 产品返回）。 */
  NodeId?: string | null;
}

/** MySQL 系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）的会话列表结果。 */
declare interface MysqlProcessResult {
  /** 实时线程列表。 */
  ProcessList?: MySqlProcessItem[] | null;
  /** SQL 会话统计信息。仅当请求参数中包含 StatDimensions 时可能返回。 */
  Statistics?: ProcessStatisticInfo[] | null;
  /** 会话统计信息（仅在请求中 Statistics=true 时返回）。 */
  ProcessStatistics?: ProcessStatistics | null;
}

/** MySQL 系列产品空间对象项（单表明细）。 */
declare interface MysqlSpaceObjectItem {
  /** 数据库名。 */
  TableSchema?: string | null;
  /** 表名（Level=TABLE时返回）。 */
  TableName?: string | null;
  /** 存储引擎（Level=TABLE时返回）。 */
  Engine?: string | null;
  /** 表状态（仅单表查询 DescribeTableSpaceDataV2 返回；取值：-1 表示库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。 */
  TableStatus?: number | null;
  /** 行数。 */
  TableRows?: number | null;
  /** 总使用空间（MB）。 */
  TotalLength?: number | null;
  /** 数据空间（MB）。 */
  DataLength?: number | null;
  /** 索引空间（MB）。 */
  IndexLength?: number | null;
  /** 碎片空间（MB）。 */
  DataFree?: number | null;
  /** 碎片率（%）。 */
  FragRatio?: number | null;
  /** 物理文件大小（MB）。 */
  PhysicalFileSize?: number | null;
}

/** 节点维度的会话统计项（仅 TDStore 产品返回）。 */
declare interface NodeStatItem {
  /** 节点ID。 */
  NodeId?: string | null;
  /** 总数。 */
  Count?: number | null;
  /** 活跃数。 */
  Running?: number | null;
}

/** 持有该锁资源的进程列表（死锁环的持有边）。 */
declare interface OwnerItem {
  /** 锁模式。常见值：X（排他）/ U（更新）/ S（共享）/ IX / IU / RangeS-U / RangeX-X 等。 */
  Mode?: string;
  /** 该边对应进程的并行执行子线程 ID。 */
  ExecutionContextId?: number;
  /** SQL Server 引擎内的进程指针，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 拼接死锁环。partial 事件为 null。 */
  ProcessId?: string;
  /** SQL Server 会话 ID。日志排查主键。 */
  SessionId?: number;
}

/** PostgreSQL 单个会话详情，列名全大写（对齐 v1 handler upperNames）。 */
declare interface PostgresProcessItem {
  /** 进程ID（后端进程 pid）。 */
  PID?: string | null;
  /** 客户端 IP。 */
  Host?: string | null;
  /** 客户端端口。 */
  ClientPort?: string | null;
  /** 数据库名。 */
  DB?: string | null;
  /** 用户名。 */
  User?: string | null;
  /** SQL 语句。 */
  Info?: string | null;
  /** 应用名。 */
  AppName?: string | null;
  /** 语句开始时间。 */
  StatementStart?: string | null;
  /** 会话状态。 */
  State?: string | null;
  /** SQL ID（模板 ID）。 */
  SqlId?: string | null;
  /** 运行时间，单位秒。 */
  TimeSec?: string | null;
}

/** PostgreSQL 会话列表数据结构：{"Names":[...], "Data":[{...}, ...]}。 */
declare interface PostgresProcessList {
  /** 列名字段。 */
  Names?: string[] | null;
  /** 接口返回数据详情。 */
  Data?: PostgresProcessItem[] | null;
}

/** PostgreSQL 产品的会话列表结果。 */
declare interface PostgresProcessResult {
  /** 会话列表数据。 */
  ProcessList?: PostgresProcessList | null;
  /** 会话统计信息（仅在请求中 Statistics=true 时返回）。 */
  ProcessStatistics?: ProcessStatistics | null;
}

/** PostgreSQL 产品空间对象项（单表明细）。字段语义与 MySQL 不同：使用 pg_relation_size / pg_total_relation_size 等 PG 特有指标。 */
declare interface PostgresSpaceObjectItem {
  /** 数据库名（PostgreSQL 顶层 catalog）。 */
  TableCatalog?: string | null;
  /** Schema 名（Level=TABLE 时返回）。 */
  TableSchema?: string | null;
  /** 表名（Level=TABLE 时返回）。 */
  TableName?: string | null;
  /** 表状态（仅单表查询 DescribeTableSpaceDataV2 返回；取值：-1 表示库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。 */
  TableStatus?: number | null;
  /** 表本身大小（MB），对应 pg_relation_size。 */
  RelationSize?: number | null;
  /** 表数据大小（MB），含 TOAST 但不含索引，对应 pg_table_size。 */
  TableSize?: number | null;
  /** 索引大小（MB），对应 pg_indexes_size。 */
  IndexSize?: number | null;
  /** 总大小（MB），含数据、索引、TOAST，对应 pg_total_relation_size。 */
  TotalRelationSize?: number | null;
  /** 表膨胀率（PostgreSQL 特有指标）。 */
  TableBloat?: number | null;
  /** 表行数。 */
  TableRows?: number | null;
}

/** 实时会话详情。 */
declare interface Process {
  /** 会话 ID。 */
  Id?: number;
  /** 访问来源，IP 地址和端口号。格式：IP:Port */
  Address?: string;
  /** 文件描述符。 */
  FileDescriptor?: number;
  /** 会话名称，使用 CLIENT SETNAME 命令设置。 */
  Name?: string;
  /** 最后一次执行的命令。 */
  LastCommand?: string;
  /** 会话存活时间，单位：秒。 */
  Age?: number;
  /** 最后一次执行命令后空闲的时间，单位：秒。 */
  Idle?: number;
  /** 会话所属的 Proxy节点 ID。 */
  ProxyId?: string;
}

/** 实时会话统计详情。 */
declare interface ProcessStatistic {
  /** 会话详情数组。 */
  Items: SessionItem[];
  /** 总连接数。 */
  AllConnSum: number;
  /** 总活跃连接数。 */
  ActiveConnSum: number;
}

/** 会话统计信息（按指定维度聚合，维度值由 Dimension 字段标识，如 SqlTag）。 */
declare interface ProcessStatisticInfo {
  /** 统计分析的维度，如 SqlTag。 */
  Dimension?: string | null;
  /** 统计分析的维度下的统计数据详情。 */
  Data?: StatisticDataInfo[] | null;
}

/** 会话统计信息（仅在请求 Statistics=true 时返回）。按 User/Host/DB/SqlTpl/Node 维度返回。 */
declare interface ProcessStatistics {
  /** 按用户维度的统计列表。 */
  UserStatistics?: StatItem[] | null;
  /** 按主机维度的统计列表。 */
  HostStatistics?: StatItem[] | null;
  /** 按数据库维度的统计列表。 */
  DBStatistics?: StatItem[] | null;
  /** 按SQL模板维度的统计列表。 */
  SqlTplStatistics?: SqlTplStatItem[] | null;
  /** 按节点维度的统计列表（仅TDStore产品返回）。 */
  NodeStatistics?: NodeStatItem[] | null;
}

/** 用户配置的信息 */
declare interface ProfileInfo {
  /** 语言类型, 包含“zh”-中文，“en”-英文。 */
  Language: string;
  /** 邮件模板的内容。 */
  MailConfiguration: MailConfiguration;
}

/** 接收组信息 */
declare interface ReceiveInfo {
  /** 接收组 */
  ReceiveGroup?: number[];
  /** 最后接收时间，格式: "HH:mm:ss" */
  EndReceiveTime?: string;
  /** 接收名 */
  ReceiveName?: string;
  /** 推送渠道 */
  SendChannel?: number[];
  /** 开始时间，格式: "HH:mm:ss" */
  StartReceiveTime?: string;
  /** 接收用户列表 */
  ReceiveUin?: ReceiveUin[];
}

/** 接收用户 */
declare interface ReceiveUin {
  /** 用户名 */
  UinName?: string;
  /** 用户id */
  Uin?: string;
}

/** Redis大Key分析任务详情。 */
declare interface RedisBigKeyTask {
  /** 异步任务请求 ID。 */
  AsyncRequestId?: number;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务开始时间。 */
  StartTime?: string;
  /** 任务结束时间。 */
  EndTime?: string;
  /** 任务状态。 */
  TaskStatus?: string;
  /** 任务执行进度。 */
  Progress?: number;
  /** 任务包含的分片节点序号列表。 */
  ShardIds?: number[];
}

/** redis访问命令详情 */
declare interface RedisCmdInfo {
  /** redis命令 */
  Cmd?: string;
  /** 命令次数 */
  Count?: number;
}

/** redis命令cost详情 */
declare interface RedisCostCmd {
  /** 命令 */
  Cmd?: string;
  /** 最大cost */
  MaxCost?: number;
}

/** Redis全量Key的聚合信息。 */
declare interface RedisGlobalKeyInfo {
  /** 占用内存大小，单位Byte。 */
  Capacity?: number;
  /** Key个数。 */
  Count?: number;
  /** 剩余过期时间范围的结束时间，当小于0时，代表已过期时间，单位：小时。当RangeMin与RangeMax同时为空时，代表未设置过期时间。当RangeMax为空时，代表剩余过期时间大于等于RangeMin小时。 */
  RangeMax?: number | null;
  /** 剩余过期时间范围的起始时间，当小于0时，代表已过期时间，单位：小时。当RangeMin与RangeMax同时为空时，代表未设置过期时间。当RangeMin为空时，代表已过期。 */
  RangeMin?: number | null;
}

/** Redis实例内存配置参数 */
declare interface RedisInstanceConf {
  /** 副本数量 */
  ReplicasNum?: string;
  /** 分片数量 */
  ShardNum?: string;
  /** 分片内存大小，单位MB */
  ShardSize?: string;
}

/** redis key的内存占用等信息。 */
declare interface RedisKeySpaceData {
  /** key名。 */
  Key?: string;
  /** key类型。 */
  Type?: string;
  /** key编码方式。包括 int、string、linkedlist、hashtable、skiplist、zipmap、ziplist、intset、quicklist、listpack。 */
  Encoding?: string;
  /** key过期时间戳（毫秒），0代表未设置过期时间。 */
  ExpireTime?: number;
  /** key内存大小，单位Byte。 */
  Length?: number;
  /** 元素个数。 */
  ItemCount?: number;
  /** 最大元素长度。 */
  MaxElementSize?: number;
  /** 平均元素长度。 */
  AveElementSize?: number;
  /** 所属分片序号。 */
  ShardId?: string;
  /** key所属数据库编号。 */
  Db?: number;
}

/** Redis DescribeMetricTopProxies 接口返回数据 */
declare interface RedisMetricTopProxiesData {
  /** host */
  Host?: string | null;
  /** Proxy Id */
  InstanceProxyId?: string | null;
  /** 端口 */
  Port?: number | null;
  /** 最新的值 */
  Value?: number | null;
  /** 时间（秒） */
  Timestamp?: number[] | null;
  /** 序列数据 */
  Series?: MonitorFloatMetric[] | null;
}

/** redis key前缀空间信息 */
declare interface RedisPreKeySpaceData {
  /** 平均元素长度。 */
  AveElementSize: number;
  /** 总占用内存（Byte）。 */
  Length: number;
  /** key前缀。 */
  KeyPreIndex: string;
  /** 元素数量。 */
  ItemCount: number;
  /** key个数。 */
  Count: number;
  /** 最大元素长度。 */
  MaxElementSize: number;
}

/** Redis 单个会话详情。ProxyId 与 NodeId 二选一：proxy 模式下返回 ProxyId，直连模式下返回 NodeId。 */
declare interface RedisProcessItem {
  /** 会话 ID。 */
  Id?: number | null;
  /** 访问来源，IP 地址和端口号。格式：IP:Port。 */
  Address?: string | null;
  /** 文件描述符。 */
  FileDescriptor?: number | null;
  /** 会话名称，使用 CLIENT SETNAME 命令设置。 */
  Name?: string | null;
  /** 最后一次执行的命令。 */
  LastCommand?: string | null;
  /** 会话存活时间，单位：秒。 */
  Age?: number | null;
  /** 最后一次执行命令后空闲的时间，单位：秒。 */
  Idle?: number | null;
  /** 会话所属的 Proxy 节点 ID（仅在 proxy 模式下返回）。 */
  ProxyId?: string | null;
  /** 会话所属的 Node 节点 ID（仅在直连模式下返回）。 */
  NodeId?: string | null;
}

/** Redis 产品的会话列表结果。Proxy 模式返回 Processes + ProxyCount；直连模式返回 Processes + NodeCount。 */
declare interface RedisProcessResult {
  /** 实时会话详情列表。 */
  Processes?: RedisProcessItem[] | null;
  /** 该实例的 Proxy 节点数量，可用于分页查询（仅在 proxy 模式下返回）。 */
  ProxyCount?: number | null;
  /** 该实例的 Node 节点数量，可用于分页查询（仅在直连模式下返回）。 */
  NodeCount?: number | null;
}

/** 实例SQL限流任务。 */
declare interface SQLFilter {
  /** 任务ID。 */
  Id?: number;
  /** 任务状态，取值包括RUNNING - 运行中, FINISHED - 已完成, TERMINATED - 已终止。 */
  Status?: string;
  /** SQL类型，取值包括SELECT, UPDATE, DELETE, INSERT, REPLACE。 */
  SqlType?: string;
  /** 筛选SQL的关键词，多个关键词用英文逗号拼接。 */
  OriginKeys?: string;
  /** 筛选SQL的规则。 */
  OriginRule?: string;
  /** 已拒绝SQL数目。 */
  RejectedSqlCount?: number;
  /** 当前并发数。 */
  CurrentConcurrency?: number;
  /** 最大并发数。 */
  MaxConcurrency?: number;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 当前时间。 */
  CurrentTime?: string;
  /** 限流过期时间。 */
  ExpireTime?: string;
}

/** SchemaItem数组 */
declare interface SchemaItem {
  /** 数据库名称 */
  Schema: string;
}

/** 库空间统计数据。 */
declare interface SchemaSpaceData {
  /** 库名。 */
  TableSchema?: string;
  /** 数据空间（MB）。 */
  DataLength?: number;
  /** 索引空间（MB）。 */
  IndexLength?: number;
  /** 碎片空间（MB）。 */
  DataFree?: number;
  /** 总使用空间（MB）。 */
  TotalLength?: number;
  /** 碎片率（%）。 */
  FragRatio?: number;
  /** 行数。 */
  TableRows?: number;
  /** 库中所有表对应的独立物理文件大小加和（MB）。 */
  PhysicalFileSize?: number;
}

/** 库空间时序数据 */
declare interface SchemaSpaceTimeSeries {
  /** 库名 */
  TableSchema?: string;
  /** 单位时间间隔内的空间指标数据。 */
  SeriesData?: MonitorMetricSeriesData;
}

/** 扣分详情。 */
declare interface ScoreDetail {
  /** 扣分项分类，取值包括：可用性、可维护性、性能及可靠性。 */
  IssueType?: string;
  /** 扣分总分。 */
  ScoreLost?: number;
  /** 扣分总分上限。 */
  ScoreLostMax?: number;
  /** 扣分项列表。 */
  Items?: ScoreItem[];
}

/** 诊断扣分项。 */
declare interface ScoreItem {
  /** 异常诊断项名称。 */
  DiagItem: string;
  /** 诊断项分类，取值包括：可用性、可维护性、性能及可靠性。 */
  IssueType: string;
  /** 健康等级，取值包括：信息、提示、告警、严重、致命。 */
  TopSeverity: string;
  /** 该异常诊断项出现次数。 */
  Count: number;
  /** 扣分分数。 */
  ScoreLost: number;
}

/** 安全审计日志导出任务信息 */
declare interface SecLogExportTaskInfo {
  /** 异步任务Id。 */
  AsyncRequestId?: number;
  /** 任务开始时间。 */
  StartTime?: string;
  /** 任务结束时间。 */
  EndTime?: string;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务状态。 */
  Status?: string;
  /** 任务执行进度。 */
  Progress?: number;
  /** 导出日志开始时间。 */
  LogStartTime?: string;
  /** 导出日志结束时间。 */
  LogEndTime?: string;
  /** 日志文件总大小，单位KB。 */
  TotalSize?: number;
  /** 风险等级列表。0 无风险；1 低风险；2 中风险；3 高风险。 */
  DangerLevels?: number[];
}

/** 实时会话访问来源详情。 */
declare interface SessionItem {
  /** 访问来源。 */
  Ip?: string;
  /** 当前访问来源活跃连接数 */
  ActiveConn?: string;
  /** 当前访问来源总连接数 */
  AllConn?: number;
  /** 是否为内网ip */
  IsInternalIp?: boolean;
}

/** redis top慢日志聚合详情。 */
declare interface SlowLogAgg {
  /** 命令模板。 */
  Cmd?: string;
  /** 命令详情。 */
  Detail?: string;
  /** 执行次数。 */
  ExecTimes?: number;
  /** 总耗时。单位：s */
  QueryTime?: number;
  /** 平均执行时间。单位：s */
  QueryTimeAvg?: number;
  /** 最大执行时间。单位：s */
  QueryTimeMax?: number;
  /** 最小执行时间。单位：s */
  QueryTimeMin?: number;
  /** 总耗时占比。单位：% */
  QueryTimeRatio?: number;
}

/** 慢日志来源地址详情。 */
declare interface SlowLogHost {
  /** 来源地址。 */
  UserHost: string;
  /** 该来源地址的慢日志数目占总数目的比例，单位%。 */
  Ratio: number;
  /** 该来源地址的慢日志数目。 */
  Count: number;
}

/** 慢日志详细信息 */
declare interface SlowLogInfoItem {
  /** 慢日志记录时间，当product=mysql时，如果数据库版本<=8.0.14 记录的是慢sql完成时间，否则记录的是开始执行时间，格式: "yyyy-MM-dd HH:mm:ss" */
  Timestamp?: string;
  /** sql语句 */
  SqlText?: string;
  /** 数据库 */
  Database?: string;
  /** User来源 */
  UserName?: string;
  /** IP来源 */
  UserHost?: string;
  /** 执行时间,单位秒 */
  QueryTime?: number;
  /** 锁时间,单位秒 */
  LockTime?: number;
  /** 扫描行数 */
  RowsExamined?: number;
  /** 返回行数 */
  RowsSent?: number;
  /**  */
  InstanceId?: string;
  /**  */
  ClientAppName?: string;
  /**  */
  ClientHostName?: string;
}

/** 慢日志TopSql */
declare interface SlowLogTopSqlItem {
  /** sql总锁等待时间，单位秒 */
  LockTime?: number;
  /** 最大锁等待时间，单位秒 */
  LockTimeMax?: number;
  /** 最小锁等待时间，单位秒 */
  LockTimeMin?: number;
  /** 总扫描行数 */
  RowsExamined?: number;
  /** 最大扫描行数 */
  RowsExaminedMax?: number;
  /** 最小扫描行数 */
  RowsExaminedMin?: number;
  /** 总耗时，单位秒 */
  QueryTime?: number;
  /** 最大执行时间，单位秒 */
  QueryTimeMax?: number;
  /** 最小执行时间，单位秒 */
  QueryTimeMin?: number;
  /** 总返回行数 */
  RowsSent?: number;
  /** 最大返回行数 */
  RowsSentMax?: number;
  /** 最小返回行数 */
  RowsSentMin?: number;
  /** 执行次数 */
  ExecTimes?: number;
  /** sql模板 */
  SqlTemplate?: string;
  /** 带参数SQL（随机） */
  SqlText?: string;
  /** 数据库名 */
  Schema?: string;
  /** 总耗时占比，单位% */
  QueryTimeRatio?: number;
  /** sql总锁等待时间占比，单位% */
  LockTimeRatio?: number;
  /** 总扫描行数占比，单位% */
  RowsExaminedRatio?: number;
  /** 总返回行数占比，单位% */
  RowsSentRatio?: number;
  /** 平均执行时间，单位秒 */
  QueryTimeAvg?: number;
  /** 平均返回行数 */
  RowsSentAvg?: number;
  /** 平均锁等待时间，单位秒 */
  LockTimeAvg?: number;
  /** 平均扫描行数 */
  RowsExaminedAvg?: number;
  /** SQL模板的MD5值 */
  Md5?: string;
  /**  */
  SqlType?: string;
  /**  */
  InstanceId?: string;
}

/** 慢日志来源用户详情。 */
declare interface SlowLogUser {
  /** 来源用户名。 */
  UserName?: string;
  /** 该来源用户名的慢日志数目占总数目的比例，单位%。 */
  Ratio?: number;
  /** 该来源用户名的慢日志数目。 */
  Count?: number;
}

/** 分段耗时 SQL 分布 */
declare interface SqlCostDistribution {
  /** sql条数。 */
  Count?: number;
  /** 分段耗时下边界，单位是秒。 */
  From?: number;
  /** 分段耗时上边界，单位是秒。 */
  To?: number;
  /** 耗时占比。单位（%） */
  Ratio?: number;
}

/** 执行计划字段说明项。提供 EXPLAIN / VisualExplain 输出中各字段的中文释义，便于前端在展示可视化执行计划时进行翻译。 */
declare interface SqlExplainFieldDescV2 {
  /** 字段英文名，与 Explain / VisualExplain 中出现的字段一致，例如 access_type、key、rows。 */
  Field?: string;
  /** 字段中文释义。 */
  Desc?: string;
}

/** EXPLAIN 输出结果。Names 为 EXPLAIN 列名顺序，Data 为按行展开的执行计划数据。 */
declare interface SqlExplainResultV2 {
  /** EXPLAIN 列名顺序，与 Data 中每一行的字段一一对应。 */
  Names?: string[];
  /** 执行计划行列表。 */
  Data?: SqlExplainRowV2[];
}

/** EXPLAIN TRADITIONAL 格式的执行计划行（共 12 列），字段语义与 MySQL 原生 EXPLAIN 输出一致。 */
declare interface SqlExplainRowV2 {
}

/** SQL 涉及的表信息。包含库名与表名，用于在前端展示 SQL 涉及的表清单。 */
declare interface SqlExplainTableRefV2 {
  /** 表名。 */
  TableName?: string;
  /** 表所在的数据库名。 */
  TableSchema?: string;
}

/** SQL Server 单个会话详情，字段与前端会话列表页面保持精简 8 列结构，来源于 sys.dm_exec_sessions + sys.dm_exec_requests + sys.dm_exec_sql_text。 */
declare interface SqlServerProcessItem {
  /** 会话ID。 */
  ID?: string | null;
  /** 登录用户名。 */
  User?: string | null;
  /** 客户端主机名或 IP。 */
  Host?: string | null;
  /** 所在数据库。 */
  DB?: string | null;
  /** 命令类型。 */
  Command?: string | null;
  /** 会话状态，如 running / sleeping / suspended。 */
  State?: string | null;
  /** 运行时间，单位秒。 */
  TimeSec?: string | null;
  /** 当前执行的 SQL 文本。 */
  Info?: string | null;
}

/** SQL Server 会话列表数据结构：{"Names":[...], "Data":[{...}, ...]}。 */
declare interface SqlServerProcessList {
  /** 列名字段。 */
  Names?: string[] | null;
  /** 接口返回数据详情。 */
  Data?: SqlServerProcessItem[] | null;
}

/** SQL Server 产品的会话列表结果。 */
declare interface SqlServerProcessResult {
  /** 会话列表数据。 */
  ProcessList?: SqlServerProcessList | null;
  /** 会话统计信息（仅在请求中 Statistics=true 时返回）。 */
  ProcessStatistics?: ProcessStatistics | null;
}

/** SQL Server 产品空间对象项。字段结构与 MysqlSpaceObjectItem 同构，无 FragRatio / PhysicalFileSize。库级查询额外返回 LogLength（日志空间，MB），恒等式：DataLength + LogLength = TotalLength。 */
declare interface SqlServerSpaceObjectItem {
  /** 数据库名。 */
  TableSchema?: string | null;
  /** 表名（Level=TABLE 时返回），库内限定名 schema.table。 */
  TableName?: string | null;
  /** 存储引擎标识（Level=TABLE 时返回），固定为 SqlServer。 */
  Engine?: string | null;
  /** 表状态（仅单表查询返回；取值：-1 库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。 */
  TableStatus?: number | null;
  /** 行数。 */
  TableRows?: number | null;
  /** 总使用空间（MB）。 */
  TotalLength?: number | null;
  /** 数据空间（MB）。 */
  DataLength?: number | null;
  /** 索引空间（MB）。 */
  IndexLength?: number | null;
  /** 日志空间（MB），SQL Server 库级查询独有指标；恒等式：DataLength + LogLength = TotalLength。 */
  LogLength?: number | null;
  /** 碎片空间（MB），对应保留空洞 reserved-used。 */
  DataFree?: number | null;
}

/** SQL 模板维度的会话统计项。 */
declare interface SqlTplStatItem {
  /** SQL模板。 */
  SqlTpl?: string | null;
  /** SQL类型。 */
  SqlType?: string | null;
  /** SQL示例。 */
  SqlExample?: string | null;
  /** Schema示例。 */
  SchemaExample?: string | null;
  /** 总数。 */
  Count?: number | null;
  /** 活跃数。 */
  Running?: number | null;
  /** 总执行时间。 */
  TimeSum?: number | null;
  /** 最大执行时间。 */
  TimeMax?: number | null;
  /** 平均执行时间。 */
  TimeAvg?: number | null;
}

/** 会话统计维度定义。 */
declare interface StatDimension {
  /** 维度名称，目前仅支持：SqlTag。 */
  Dimension: string;
  /** SQL 标签过滤与统计信息。示例：["p=position","c=idCard"]。 */
  Data?: string[];
}

/** 会话统计基础项，按 User/Host/DB 维度使用。 */
declare interface StatItem {
  /** 用户名（按用户维度统计时返回）。 */
  User?: string | null;
  /** 主机地址（按主机维度统计时返回）。 */
  Host?: string | null;
  /** 数据库名（按数据库维度统计时返回）。 */
  DB?: string | null;
  /** 总数。 */
  Count?: number | null;
  /** 活跃数。 */
  Running?: number | null;
  /** 总执行时间。 */
  TimeSum?: number | null;
  /** 平均执行时间。 */
  TimeAvg?: number | null;
}

/** 统计分析维度下的统计数据详情。 */
declare interface StatisticDataInfo {
  /** 统计维度的值。 */
  Name?: string | null;
  /** 平均时间。 */
  TimeAvg?: number | null;
  /** 总时间。 */
  TimeSum?: number | null;
  /** 数量。 */
  Count?: number | null;
}

/** sql会话统计信息 */
declare interface StatisticInfo {
  /** 统计分析的维度。 */
  Dimension?: string;
  /** 统计分析的维度下的统计数据详情。 */
  Data?: StatisticDataInfo[];
}

/** 表结构。 */
declare interface Table {
  /** 库名。 */
  TableSchema?: string;
  /** 表名。 */
  TableName?: string;
  /** 库表的存储引擎。 */
  Engine?: string;
  /** 行数。 */
  TableRows?: number;
  /** 总使用空间（MB）。 */
  TotalLength?: number;
}

/** 库表空间统计数据。 */
declare interface TableSpaceData {
  /** 表名。 */
  TableName?: string;
  /** 库名。 */
  TableSchema?: string;
  /** 库表的存储引擎。 */
  Engine?: string;
  /** 数据空间（MB）。 */
  DataLength?: number;
  /** 索引空间（MB）。 */
  IndexLength?: number;
  /** 碎片空间（MB）。 */
  DataFree?: number;
  /** 总使用空间（MB）。 */
  TotalLength?: number;
  /** 碎片率（%）。 */
  FragRatio?: number;
  /** 行数。 */
  TableRows?: number;
  /** 表对应的独立物理文件大小（MB）。 */
  PhysicalFileSize?: number;
}

/** TaskInfo */
declare interface TableSpaceDataRefreshTasksTaskInfo {
  /** AsyncRequestId（字段详细说明待补充） */
  AsyncRequestId?: number | null;
  /** InstanceId（字段详细说明待补充） */
  InstanceId?: string | null;
  /** TaskStatus（字段详细说明待补充） */
  TaskStatus?: string | null;
  /** 底层 task_item 状态，仅 mysql TableSpace 会基于该字段做 TaskStatus 兜底。 */
  InternalTaskStatus?: string | null;
  /** Progress（字段详细说明待补充） */
  Progress?: number | null;
  /** 格式：yyyy-MM-dd HH:mm:ss。 */
  CreateTime?: string | null;
  /** 格式：yyyy-MM-dd HH:mm:ss。 */
  StartTime?: string | null;
  /** 格式：yyyy-MM-dd HH:mm:ss。 */
  EndTime?: string | null;
  /** Item（字段详细说明待补充） */
  Item?: string | null;
}

/** 库表空间时序数据 */
declare interface TableSpaceTimeSeries {
  /** 表名。 */
  TableName?: string;
  /** 库名。 */
  TableSchema?: string;
  /** 库表的存储引擎。 */
  Engine?: string;
  /** 单位时间间隔内的空间指标数据。 */
  SeriesData?: MonitorFloatMetricSeriesData;
}

/** 表统计信息明细 */
declare interface TableStatistics {
  /** 表名。 */
  TableName?: string;
  /** Schema 名。 */
  TableSchema?: string;
  /** 库名（catalog）。 */
  DatabaseName?: string;
  /** 存储引擎。 */
  Engine?: string;
  /** 数据空间。单位：MB */
  DataLength?: number;
  /** 索引空间。单位：MB */
  IndexLength?: number;
  /** 总分配空间。单位：MB */
  TotalLength?: number;
  /** 已用空间。单位：MB */
  UsedLength?: number;
  /** 碎片空间。单位：MB */
  DataFree?: number;
  /** 行数。 */
  TableRows?: number;
  /** 碎片率（%）。 */
  FragRatio?: number;
  /** 物理文件大小。单位：MB */
  PhysicalFileSize?: number;
}

/** 标签过滤组。组内 TagPairs 之间为 OR 关系；不同 TagFilterGroup 之间为 AND 关系。 */
declare interface TagFilterGroup {
  /** 过滤条件-标签组 */
  TagPairs?: TagPair[];
}

/** 实例标签信息 */
declare interface TagInfo {
  /** 实例标签key */
  TagKey?: string;
  /** 实例标签value */
  TagValue?: string;
}

/** 标签键值对过滤条件。 */
declare interface TagPair {
  /** 过滤条件-标签key */
  TagKey?: string;
  /** 过滤条件标签-value */
  TagValue?: string[];
}

/** 展示 redis kill 会话任务状态。 */
declare interface TaskInfo {
  /** 异步任务 ID。 */
  AsyncRequestId?: number;
  /** 当前实例所有 proxy 列表。 */
  InstProxyList?: string[];
  /** 当前实例所有 proxy 数量。 */
  InstProxyCount?: number;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务启动时间。 */
  StartTime?: string;
  /** 任务的状态，支持的取值包括："created" - 新建；"chosen" - 待执行； "running" - 执行中；"failed" - 失败；"finished" - 已完成。 */
  TaskStatus?: string;
  /** 完成 kill 任务的 proxyId。 */
  FinishedProxyList?: string[];
  /** kill 任务实行失败的 proxyId。 */
  FailedProxyList?: string[];
  /** 任务结束时间。 */
  EndTime?: string;
  /** 任务执行进度。 */
  Progress?: number;
  /** 实例 ID。 */
  InstanceId?: string;
}

/** 通知模板 */
declare interface TemplateInfo {
  /** 模板id,通过接口[通知模板查询](https://cloud.tencent.com/document/product/1130/97726)获得。 */
  TemplateId: string;
  /** 模板名,通过接口[通知模板查询](https://cloud.tencent.com/document/product/1130/97726)获得。 */
  TemplateName: string;
}

/** 单位时间间隔内的慢日志统计 */
declare interface TimeSlice {
  /** 总数 */
  Count: number;
  /** 统计开始时间 */
  Timestamp: number;
}

/** 热key分析返回信息 */
declare interface TopHotKeys {
  /** 访问频次。 */
  Count?: number;
  /** 热Key所属数据库。 */
  Db?: string;
  /** Redis节点。 */
  InstanceNodeId?: string;
  /** 热Key。 */
  Key?: string;
  /** 数据类型。 */
  Type?: string;
}

/** 审计日志TopSql */
declare interface TopSqlTpl {
  /** 执行次数 */
  ExecTimes?: number | null;
  /** SQL模板Id，数据类型Long。 */
  SqlTemplateId?: string | null;
  /** 最小影响行数 */
  AffectRowsMin?: number | null;
  /** sql模板 */
  SqlTemplate?: string | null;
  /** 表名 */
  TableName?: string | null;
  /** 最大影响行数 */
  AffectRowsMax?: number | null;
  /** sql类型 */
  SqlType?: string | null;
  /** 影响行数 */
  AffectRows?: number | null;
  /** DB名 */
  DB?: string | null;
  /** 最小锁等待时间 */
  LockWaitTimeMin?: number | null;
  /** cpu时间 */
  CpuTime?: number | null;
  /** 最大io等待时间，单位秒 */
  IoWaitTimeMax?: number | null;
  /** 最大锁等待时间，单位秒 */
  LockWaitTimeMax?: number | null;
  /** 最小检查行数 */
  CheckRowsMin?: number | null;
  /** 检查行数 */
  CheckRows?: number | null;
  /** 最大cpu时间，单位秒 */
  CpuTimeMax?: number | null;
  /** 最小io等待时间，单位秒 */
  IoWaitTimeMin?: number | null;
  /** 最大执行时间，单位秒 */
  LatencyMax?: number | null;
  /** io等待时间，单位秒 */
  IoWaitTime?: number | null;
  /** 最大检查行数 */
  CheckRowsMax?: number | null;
  /** 最小cpu时间，单位秒 */
  CpuTimeMin?: number | null;
  /** sql详情 */
  SqlText?: string | null;
  /** 锁等待时间，单位秒 */
  LockWaitTime?: number | null;
  /** 最小执行时间，单位秒 */
  LatencyMin?: number | null;
  /** 执行时间，单位秒 */
  Latency?: number | null;
  /** queryTime 占比，单位% */
  QueryTimeRatio?: string | null;
  /** 平均扫描行数 */
  CheckRowsAvg?: number;
  /** 平均cpu时间 */
  CpuTimeAvg?: number;
  /** 平均io等待时间 */
  IoWaitTimeAvg?: number;
  /** 平均执行时间 */
  LatencyAvg?: number;
  /** 平均锁等待时长 */
  LockWaitTimeAvg?: number;
  /** 发送行数 */
  SentRows?: number;
  /** 平均发送行数 */
  SentRowsAvg?: number;
  /** 平均影响行数 */
  AffectRowsAvg?: number;
}

/** 用户配置的相关信息，包括邮件配置。 */
declare interface UserProfile {
  /** 配置的id。 */
  ProfileId?: string;
  /** 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。 */
  ProfileType?: string;
  /** 配置级别，支持值包括："User" - 用户级别，"Instance" - 实例级别，其中数据库巡检邮件配置为用户级别，定期生成邮件配置为实例级别。 */
  ProfileLevel?: string;
  /** 配置名称。 */
  ProfileName?: string;
  /** 配置详情。 */
  ProfileInfo?: ProfileInfo;
}

/** 等待该锁资源的进程列表（死锁环的等待边）。 */
declare interface WaiterItem {
  /** 该边持有或申请的锁模式。 */
  Mode?: string;
  /** 并行执行子线程 ID。0 表示主线程；大于 0 表示并行计划的 worker。SessionId + ExecutionContextId 组合可唯一区分并行执行下的 worker。 */
  ExecutionContextId?: number;
  /** 进程内部指针，对应 Transactions[].Processes[].ProcessId。 */
  ProcessId?: string;
  /** 该边对应进程的 SPID，便于前端直接展示无需回查。 */
  SessionId?: number;
  /** 仅 Waiters 边有值。常见值：wait（普通等待）/ convert（锁转换，如从 S 升级到 X）。owner 边无此字段。 */
  RequestType?: string;
}

declare interface AddUserContactRequest {
  /** 联系人姓名，由中英文、数字、空格、!@#$%^&*()_+-=（）组成，不能以下划线开头，长度在20以内。 */
  Name: string;
  /** 邮箱地址，支持大小写字母、数字、下划线、连字符及@字符， 只能以数字或字母开头，邮箱地址不可重复。 */
  ContactInfo: string;
  /** 服务产品类型，固定值："mysql"。 */
  Product: string;
}

declare interface AddUserContactResponse {
  /** 添加成功的联系人id。 */
  Id?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelDBAutonomyActionRequest {
  /** 自治任务ID。 */
  ActionId: number;
  /** 实列ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface CancelDBAutonomyActionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelDBAutonomyEventRequest {
  /** 自治事件ID。 */
  EventId: number;
  /** 实列ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface CancelDBAutonomyEventResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelKillTaskRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface CancelKillTaskResponse {
  /** kill会话任务终止成功返回1。 */
  Status: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelRedisBigKeyAnalysisTasksRequest {
  /** 自治任务ID。 */
  AsyncRequestIds: number[];
  /** 实列ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface CancelRedisBigKeyAnalysisTasksResponse {
  /** 终止大Key任务结果；0-成功。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CloseAuditServiceRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。 */
  Product: string;
  /** NodeRequestType主要标识数据库产品类型，与Product保持一致。如："dcdb" ,"mariadb"。 */
  NodeRequestType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
}

declare interface CloseAuditServiceResponse {
  /** 0-关闭审计成功，非0关闭审计失败。 */
  TaskId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAuditLogFileRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB。 */
  Product: string;
  /** 与Product保持一致。如："dcdb" ,"mariadb" */
  NodeRequestType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2025-03-17T00:00:00+00:00”。 */
  StartTime: string;
  /** 结束时间，如“2025-03-17T01:00:00+00:00”。 */
  EndTime: string;
  /** 过滤条件。可按设置的过滤条件过滤日志。 */
  Filter?: AuditLogFilter;
}

declare interface CreateAuditLogFileResponse {
  /** 审计日志文件下载的任务ID */
  AsyncRequestId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDBDiagReportTaskRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。TDSQL MySQL数据库类型，实例ID应填写为“实例ID&amp;分片ID”的格式。 */
  InstanceId: string;
  /** 开始时间，如“2020-11-08T14:00:00+08:00”。 */
  StartTime: string;
  /** 结束时间，如“2020-11-09T14:00:00+08:00”。 */
  EndTime: string;
  /** 是否发送邮件: 0 - 否，1 - 是。 */
  SendMailFlag: number;
  /** 接收邮件的联系人ID数组。 */
  ContactPerson?: number[];
  /** 接收邮件的联系组ID数组。 */
  ContactGroup?: number[];
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface CreateDBDiagReportTaskResponse {
  /** 异步任务的请求 ID，可使用此 ID 查询异步任务的执行结果。 */
  AsyncRequestId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDBDiagReportUrlRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。示例值：cdb-dctw4edd */
  InstanceId: string;
  /** 健康报告相应的任务ID，可通过[DescribeDBDiagReportTasks](https://cloud.tencent.com/document/product/1130/54873)查询。 */
  AsyncRequestId: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface CreateDBDiagReportUrlResponse {
  /** 健康报告浏览地址。 */
  ReportUrl?: string;
  /** 健康报告浏览地址到期时间戳（秒）。 */
  ExpireTime?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDBDiagReportUrlsRequest {
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"cynosdb" - 云数据库 TDSQL-C for MySQL，"mongodb" - 云数据库 MongoDB，"postgres" - 云数据库 PostgreSQL。 */
  Product: string;
  /** 异步任务ID列表。 */
  AsyncRequestIds: number[];
}

declare interface CreateDBDiagReportUrlsResponse {
  /** URL条目总数。 */
  TotalCount?: number | null;
  /** 报告URL信息列表。 */
  Items?: DiagReportUrlItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateIgnoreDiagRecordRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，取值：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、dcdb（TDSQL MySQL 版）、mariadb（TDSQL MariaDB 版）、redis（云数据库 Redis）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）。 */
  Product: string;
  /** 诊断项名称，用于指定需要忽略或取消忽略的诊断事件类型。 */
  DiagItem: string;
  /** 忽略状态，取值：1（取消忽略），2（忽略）。 */
  Status: number;
}

declare interface CreateIgnoreDiagRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateKillTaskRequest {
  /** kill会话任务的关联实例ID。 */
  InstanceId: string;
  /** 任务持续时间，单位秒，手动关闭任务传-1。 */
  Duration: number;
  /** 任务过滤条件，客户端IP。 */
  Host?: string;
  /** 任务过滤条件，数据库库名,多个","隔开。 */
  DB?: string;
  /** 任务过滤条件，相关命令，多个","隔开。 */
  Command?: string;
  /** 任务过滤条件，支持单条件前缀匹配。 */
  Info?: string;
  /** 任务过滤条件，支持多个关键字匹配，与Info参数互斥。 */
  Infos?: string[];
  /** 任务过滤条件，用户类型。 */
  User?: string;
  /** 任务过滤条件，会话持续时长，单位秒。 */
  Time?: number;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface CreateKillTaskResponse {
  /** kill会话任务创建成功返回1 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMailProfileRequest {
  /** 邮件配置内容。 */
  ProfileInfo: ProfileInfo;
  /** 配置级别，支持值包括："User" - 用户级别，"Instance" - 实例级别，其中数据库巡检邮件配置为用户级别，定期生成邮件配置为实例级别。 */
  ProfileLevel: string;
  /** 配置名称，需要保持唯一性，数据库巡检邮件配置名称自拟；定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。 */
  ProfileName: string;
  /** 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。 */
  ProfileType: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
  Product: string;
  /** 配置绑定的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。当配置级别为"Instance"时需要传入且只能为一个实例；当配置级别为“User”时，此参数不填。 */
  BindInstanceIds?: string[];
}

declare interface CreateMailProfileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMongoDBKillTaskRequest {
  /** kill会话任务的关联实例ID。 */
  InstanceId: string;
  /** 任务持续时间，单位秒，手动关闭任务传-1。 */
  Duration: number;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product: string;
  /** 任务过滤条件，客户端IP。 */
  Host?: string;
  /** 命名空间 */
  DB?: string[];
  /** update,insert,query,getmore,remove,killcursors,command,compressed,none */
  Type?: string;
  /** kill任务过滤条件，会话持续时长，单位秒。 */
  Time?: number;
}

declare interface CreateMongoDBKillTaskResponse {
  /** kill会话任务创建成功返回1 */
  Status?: number;
  /** 异常信息 */
  ErrorMsg?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProxySessionKillTaskRequest {
  /** 实例 ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
  /** 实列代理ID。 */
  InstanceProxyId?: string;
}

declare interface CreateProxySessionKillTaskResponse {
  /** 创建 kill 会话任务返回的异步任务 id */
  AsyncRequestId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRedisBigKeyAnalysisTaskRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 分片节点序号列表。当列表为空时，选择所有分片节点。 */
  ShardIds?: number[];
  /** Top Key前缀的分隔符列表。目前仅支持以下分割符：[",", ";", ":", "_", "-", "+", "@", "=", "|", "#", "."]，当列表为空时，默认选择所有分隔符。 */
  KeyDelimiterList?: string[];
  /** 历史备份文件ID */
  BackupId?: string;
}

declare interface CreateRedisBigKeyAnalysisTaskResponse {
  /** 异步任务ID。 */
  AsyncRequestId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSchedulerMailProfileRequest {
  /** 取值范围1-7，分别代表周一至周日。 */
  WeekConfiguration: number[];
  /** 邮件配置内容。 */
  ProfileInfo: ProfileInfo;
  /** 配置名称，需要保持唯一性，定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。 */
  ProfileName: string;
  /** 配置订阅的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  BindInstanceId: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
  Product: string;
}

declare interface CreateSchedulerMailProfileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityAuditLogExportTaskRequest {
  /** 安全审计组Id。 */
  SecAuditGroupId: string;
  /** 导出日志开始时间，例如2020-12-28 00:00:00。 */
  StartTime: string;
  /** 导出日志结束时间，例如2020-12-28 01:00:00。 */
  EndTime: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
  Product: string;
  /** 日志风险等级列表，支持值包括：0 无风险；1 低风险；2 中风险；3 高风险。 */
  DangerLevels?: number[];
}

declare interface CreateSecurityAuditLogExportTaskResponse {
  /** 日志导出任务Id。 */
  AsyncRequestId: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSqlFilterRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** SQL语句的类型，取值包括SELECT, UPDATE, DELETE, INSERT, REPLACE。其中：SELECT - 查询 UPDATE - 更新 DELETE - 删除 INSERT - 插入 REPLACE - 替换 */
  SqlType: string;
  /** 关键字，用于筛选SQL语句，多个关键字用英文逗号分隔，逗号不能作为关键词，多个关键词之间的关系为“逻辑与”。 */
  FilterKey: string;
  /** 最大并发度，取值不能小于0，如果该值设为 0，则表示限制所有匹配的SQL执行。 */
  MaxConcurrency: number;
  /** 限流时长，单位秒，支持-1和小于2147483647的正整数，-1表示永不过期。 */
  Duration: number;
  /** 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。 */
  SessionToken?: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface CreateSqlFilterResponse {
  /** 限流任务ID。 */
  FilterId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTableSpaceDataRefreshTaskV2Request {
  /** 服务产品类型，mysql, cynosdb, dcdb, mariadb, postgres, mongodb, tdstore, sqlserver */
  Product: string;
  /** 数据库名（SchemaName）。与 TableName 同时传入时执行单库刷新（仅刷新指定表）。 */
  TableSchema?: string;
  /** 表名（TableName）。与 TableSchema 同时传入时执行单库刷新；支持逗号分隔多个表名， */
  TableName?: string;
  /** 集群 ID（dcdb 产品场景使用，与 InstanceId 二选一）。 */
  ClusterId?: string;
  /** InstanceId（字段详细说明待补充） */
  InstanceId?: string;
}

declare interface CreateTableSpaceDataRefreshTaskV2Response {
  /** AsyncRequestId（字段详细说明待补充） */
  AsyncRequestId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateUserAutonomyProfileRequest {
  /** 配置类型，为需要配置的功能枚举值，目前包含以下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置） */
  ProfileType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
  /** 自治功能相关配置，标准JSON字符串格式。 */
  ProfileInfo?: string;
}

declare interface CreateUserAutonomyProfileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAuditLogFileRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB， "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL， "postgres" - 云数据库 PostgreSQL。 */
  Product: string;
  /** NodeRequestType主要标识数据库产品类型，与Product保持一致。该字段规则如下： 当product为"dcdb"则输入"dcdb"， 当product为"mariadb"则输入"mariadb"， 当product为"mysql"则输入"mysql"， 当product为"cynosdb"则输入"mysql"， 当product为"postgres"则输入"postgres"。 */
  NodeRequestType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 审计日志文件生成异步任务ID。可通过[查询审计日志文件](https://cloud.tencent.com/document/product/1130/90371)获得。 */
  AsyncRequestId: number;
}

declare interface DeleteAuditLogFileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDBDiagReportTasksRequest {
  /** 需要删除的任务id列表。可通过[查询健康报告生成任务列表](https://cloud.tencent.com/document/product/1130/57805)获取 */
  AsyncRequestIds: number[];
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"dbbrain-mysql" - 自建 MySQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product?: string;
}

declare interface DeleteDBDiagReportTasksResponse {
  /** 任务删除状态, 0-删除成功 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRedisBigKeyAnalysisTasksRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 待删除的异步任务ID列表。 */
  AsyncRequestIds: number[];
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DeleteRedisBigKeyAnalysisTasksResponse {
  /** 状态值，为0时代表正常处理。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityAuditLogExportTasksRequest {
  /** 安全审计组Id。 */
  SecAuditGroupId: string;
  /** 日志导出任务Id列表，接口会忽略不存在或已删除的任务Id。 */
  AsyncRequestIds: number[];
  /** 服务产品类型，支持值： "mysql" - 云数据库 MySQL。 */
  Product: string;
}

declare interface DeleteSecurityAuditLogExportTasksResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSqlFiltersRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 限流任务ID列表。通过接口[创建实例SQL限流任务](https://cloud.tencent.com/document/product/1130/72835)获得。 */
  FilterIds: number[];
  /** 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。 */
  SessionToken?: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DeleteSqlFiltersResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAlarmTemplateRequest {
  /** 搜索字段 */
  TemplateNameRegexp: string;
  /** 返回限制长度，最大值: 50，默认值: 50 */
  Limit: number;
  /** 偏置，最大值: 无限制，默认值: 0 */
  Offset: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL */
  Product?: string;
}

declare interface DescribeAlarmTemplateResponse {
  /** 模板列表 */
  ProfileList?: AlarmProfileList[];
  /** 模板总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAllUserContactRequest {
  /** 服务产品类型，固定值：mysql。 */
  Product: string;
  /** 联系人名数组，支持模糊搜索。 */
  Names?: string[];
}

declare interface DescribeAllUserContactResponse {
  /** 联系人的总数量。 */
  TotalCount?: number;
  /** 联系人的信息。 */
  Contacts?: ContactItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAllUserGroupRequest {
  /** 服务产品类型，固定值：mysql。 */
  Product: string;
  /** 联系组名称数组，支持模糊搜索。 */
  Names?: string[];
}

declare interface DescribeAllUserGroupResponse {
  /** 组总数。 */
  TotalCount?: number;
  /** 组信息。 */
  Groups?: GroupItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAuditInstanceListRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。 */
  Product: string;
  /** NodeRequestType主要标识数据库产品类型，与Product保持一致。如："dcdb" ,"mariadb"。 */
  NodeRequestType: string;
  /** 审计状态标识，0-未开通审计；1-已开通审计，默认为0。 */
  AuditSwitch?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 查询数目，默认为20，最大为100。 */
  Limit?: number;
  /** 查询实例的搜索条件。Name包括：InstanceId， InstanceName。 */
  Filters?: AuditInstanceFilter[];
}

declare interface DescribeAuditInstanceListResponse {
  /** 符合条件的实例个数。 */
  TotalCount?: number;
  /** 实例详情。 */
  Items?: AuditInstance[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAuditLogFilesRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB， "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL， "postgres" - 云数据库 PostgreSQL */
  Product: string;
  /** 该字段规则如下： 当product为"dcdb"则输入"dcdb"， 当product为"mariadb"则输入"mariadb"， 当product为"mysql"则输入"mysql"， 当product为"cynosdb"则输入"mysql"， 当product为"postgres"则输入"postgres"。 */
  NodeRequestType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 查询数目，默认为20，最大为100。 */
  Limit?: number;
}

declare interface DescribeAuditLogFilesResponse {
  /** 符合条件的审计日志文件个数。 */
  TotalCount?: number;
  /** 审计日志文件详情。 */
  Items?: AuditLogFile[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBlockingLockTreeRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，固定为sqlserver。 */
  Product: string;
  /** lock monitor 扫描轮次 ID（可从 DescribeBlockingTimeRange 返回的 MonitorLoops 列表选择，也可从 DescribeBlockingLogs / DescribeBlockingTrees 返回的 MonitorLoop 字段获取）。与 BlockingTime 二选一，MonitorLoop 优先。 */
  MonitorLoop?: string;
  /** 阻塞时间点，格式：yyyy-MM-dd HH:mm:ss。当 MonitorLoop 为空时使用该字段定位：后端会在该时间点±1分钟范围内寻找最接近的 MonitorLoop 并下钻其阻塞树。与 MonitorLoop 二选一。BlockingTime 必须在最近 30 天内，否则返回 InvalidParameterValue。 */
  BlockingTime?: string;
}

declare interface DescribeBlockingLockTreeResponse {
  /** 阻塞树列表（同一 MonitorLoop 下可能存在多棵独立阻塞树，按链路影响时长倒序）。若按 BlockingTime 定位时未找到附近 MonitorLoop，返回空列表。 */
  Items?: BlockingChainTree[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBlockingLogsRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，固定为sqlserver。 */
  Product: string;
  /** 查询起始时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss。必须在最近 30 天内，否则返回 InvalidParameterValue。 */
  StartTime: string;
  /** 查询结束时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss，需大于 StartTime。单次查询跨度必须 ≤ 1 天（24 小时），否则返回 InvalidParameterValue。大跨度趋势场景请改用 DescribeBlockingTrend。 */
  EndTime: string;
  /** 根因过滤（可选），支持：C1_LONG_QUERY=长事务查询持锁；C2_SLEEP_UNCOMMITTED=sleeping会话持未提交事务；C3_LOCK_ESCALATION=锁升级；C4_HIGH_CONCURRENCY=高并发争用；C5_INDEX_MISS=索引缺失导致大范围锁；C6_ORPHAN_TRAN=孤儿事务。 */
  RootCause?: string;
  /** 头SQL（blocker）MD5过滤（可选）。 */
  BlockingSqlMd5?: string;
  /** 被阻塞SQL（blocked）MD5过滤（可选）。 */
  BlockedSqlMd5?: string;
  /** 数据库名列表过滤（可选），按阻塞事件所在数据库名过滤；列表内任意匹配即命中，最多50项。多库实例场景下推荐用本字段定位阻塞所在库。 */
  DatabaseNames?: string[];
  /** 头阻塞会话 ID（SPID）列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockingSessionIds?: number[];
  /** 被阻塞会话 ID（SPID）列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockedSessionIds?: number[];
  /** 头阻塞登录名列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockingLoginNames?: string[];
  /** 被阻塞登录名列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockedLoginNames?: string[];
  /** 头阻塞客户端主机列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockingHostNames?: string[];
  /** 被阻塞客户端主机列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockedHostNames?: string[];
  /** 头阻塞客户端应用列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockingClientApps?: string[];
  /** 被阻塞客户端应用列表过滤（可选），列表内任意匹配即命中，最多50项。 */
  BlockedClientApps?: string[];
  /** 被阻塞方等待锁模式列表过滤（可选），SQL Server原生lock_mode枚举，常见取值（非穷尽）：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M；serializable隔离级别下还可能出现RangeS-S / RangeS-U / RangeX-X / RangeI-N系列。列表内任意匹配即命中，最多50项。 */
  BlockedLockModes?: string[];
  /** 被阻塞方等待时长下限（毫秒，含），用于筛选慢阻塞（可选）。 */
  DurationMsMin?: number;
  /** 被阻塞方等待时长上限（毫秒，含），用于筛选阻塞时长不超过某值的记录（可选）。 */
  DurationMsMax?: number;
  /** 排序字段（可选），支持reportTime（按明细行上报时间，默认）/ durationMs（按链路阻塞时长）/ blockedWaitTimeMs（按被阻塞方等待时长）/ blockingWaitTimeMs（按头阻塞自身等待时长）。 */
  OrderBy?: string;
  /** 排序方向（可选），支持desc（默认，倒序）/ asc（正序）。 */
  OrderDirection?: string;
  /** 返回条数上限，默认20，最大100。 */
  Limit?: number;
  /** 偏移量，默认 0。 */
  Offset?: number;
  /** 是否返回原始 blocked_process_report XML（可选，默认 false 不返回）。该字段体积较大（KB 级起步，含完整执行计划/等待链/死锁明细等原始上下文），常规列表展示不需要，仅在需要查看完整 XML 现场（如线下诊断、离线分析）时将本参数置为 true 按需拉取。 */
  WithXml?: boolean;
}

declare interface DescribeBlockingLogsResponse {
  /** 满足条件的阻塞明细总条数。 */
  TotalCount?: number;
  /** 阻塞明细行列表（按OrderBy / OrderDirection排序）。 */
  Items?: BlockingLogItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBlockingTrendRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，固定为sqlserver。 */
  Product: string;
  /** 查询起始时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss。必须在最近 30 天内，否则返回 InvalidParameterValue。 */
  StartTime: string;
  /** 查询结束时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss，需大于 StartTime。单次查询跨度必须 ≤ 7 天（Trend 走 Druid 原生聚合，跨度比明细类接口更宽泛），否则返回 InvalidParameterValue。 */
  EndTime: string;
}

declare interface DescribeBlockingTrendResponse {
  /** 使用的粒度名称，取值：SECONDS / MINUTES / FIVE_MINUTES / TEN_MINUTES / FIFTEEN_MINUTES / THIRTY_MINUTES / HOUR。时间窗口 ≤ 1 分钟时自动采用 SECONDS（1 秒）粒度。 */
  Granularity?: string;
  /** 粒度对应的毫秒值（SECONDS=1000，MINUTES=60000，... HOUR=3600000）。 */
  GranularityMs?: number;
  /** 阻塞趋势时序点列表（按 ReportTime 升序，稠密时序：窗口内每个 bucket 都返回一个点，无数据 bucket 补零）。 */
  DataPoints?: BlockingTrendPoint[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBAuditLogTopSqlsRequest {
  /** 开始时间，如“2019-09-10 12:13:14”。 */
  StartTime: string;
  /** 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。 */
  EndTime: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product: string;
  /** 实例 ID 。 */
  InstanceId: string;
  /** 排序键，目前支持 QueryTime,ExecTimes,RowsSent,LockTime以及RowsExamined 等排序键，默认为QueryTime。 */
  OrderBy?: string;
  /** 排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。 */
  OrderByDirection?: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 表名 */
  TableName?: string;
  /** Hosts名 */
  Hosts?: string[];
  /** sql codes */
  SqlCodes?: string[];
  /** sql语句 */
  SqlSample?: string;
  /** 用户名列表 */
  Users?: string[];
}

declare interface DescribeDBAuditLogTopSqlsResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** top sql 列表 */
  TopSqls?: TopSqlTpl[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBAuditLogsRequest {
  /** 服务产品类型。当前 云 API 仅支持：dcdb、mariadb（cdb、cynosdb 已切至中台）。 */
  Product: string;
  /** 开始时间，格式 yyyy-MM-dd HH:mm:ss。 */
  StartTime: string;
  /** 结束时间，格式 yyyy-MM-dd HH:mm:ss。 */
  EndTime: string;
  /** 实例 ID，必填。dcdb、mariadb 场景以实例维度查询审计日志。 */
  InstanceId?: string;
  /** 日志类型：Proxy 代理日志，DB 数据库日志，All 全部。 */
  LogType?: string;
  /** 排序字段，默认 Timestamp。 */
  SortBy?: string;
  /** 排序方式：ASC 升序，DESC 降序。默认 DESC。 */
  OrderBy?: string;
  /** 偏移量，默认 0。 */
  Offset?: number;
  /** 返回数量，默认 20，最大 100。 */
  Limit?: number;
  /** SQL 开始时间（毫秒级时间戳），根据 QueryId 关联查询时使用。 */
  SqlStartTime?: number;
  /** 审计日志查询过滤条件集合。 */
  Filter?: AuditLogQueryFilter;
  /** 集群 ID，dcdb 产品以集群维度查询审计日志 */
  ClusterId?: string;
}

declare interface DescribeDBAuditLogsResponse {
  /** 满足条件的总条数。 */
  TotalCount?: number | null;
  /** 过滤后记录数。 */
  FilteredRecords?: number | null;
  /** Proxy 层审计日志列表。LogType=Proxy 或 All 时返回，字段结构参见 AuditProxyLogItem。 */
  ProxyLogs?: AuditProxyLogItem[];
  /** DB 层审计日志列表。LogType=DB 或 All 时返回，字段结构参见 AuditDBLogItem。 */
  DBLogs?: AuditDBLogItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBAutonomyActionRequest {
  /** 自治任务ID。可通过 [DescribeDBAutonomyActions](https://cloud.tencent.com/document/product/1130/116974) 接口获取。 */
  ActionId: number;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeDBAutonomyActionResponse {
  /** 自治任务ID。 */
  ActionId?: number;
  /** 自治事件ID。 */
  EventId?: number;
  /** 任务ID。 */
  TaskId?: number;
  /** 类型：支持RedisAutoScaleUp */
  Type?: string;
  /** 自治任务触发时间。格式: "yyyy-MM-dd HH:mm:ss" */
  TriggerTime?: string;
  /** 自治任务创建时间。格式: "yyyy-MM-dd HH:mm:ss" */
  CreateTime?: string;
  /** 自治任务更新时间。格式: "yyyy-MM-dd HH:mm:ss" */
  UpdateTime?: string;
  /** 自治任务完成时间。格式: "yyyy-MM-dd HH:mm:ss" */
  FinishTime?: string;
  /** 剩余时间，单位：秒。 */
  ExpireTime?: number;
  /** 触发原因。 */
  Reason?: string;
  /** 自治任务状态：支持 RUNNING，FINISHED，TERMINATED，CANCELLED其中：RUNNING - 运行中 FINISHED - 已完成 TERMINATED - 已终止 CANCELLED - 已取消 */
  Status?: string;
  /** 任务相关的图表等信息。 */
  Info?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBAutonomyActionsRequest {
  /** 事件ID。可通过 [DescribeDBDiagHistory](https://cloud.tencent.com/document/product/1130/39559) 接口获取。 */
  EventId: number;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeDBAutonomyActionsResponse {
  /** 自治事件总数。 */
  TotalCount?: number;
  /** 自治事件列表。 */
  Actions?: AutonomyActionVo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBAutonomyEventsRequest {
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
  /** 实列ID。 */
  InstanceId: string;
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 分页参数，默认值为0。 */
  Offset?: number;
  /** 分页参数，默认值为20。 */
  Limit?: number;
}

declare interface DescribeDBAutonomyEventsResponse {
  /** 自治事件列表总数。 */
  TotalCount?: number;
  /** 自治事件列表。 */
  Events?: AutonomyEventVo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBDiagEventRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&Shard实例ID，如：dcdbt-157xxxk&shard-qxxxx */
  InstanceId: string;
  /** 事件 ID 。通过“获取实例诊断历史[DescribeDBDiagHistory](https://cloud.tencent.com/document/product/1130/39559) ”获取。 */
  EventId: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL ;"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeDBDiagEventResponse {
  /** 诊断项。 */
  DiagItem?: string;
  /** 诊断类型。支持值包括"高危账号","自增键耗尽","连接性检查","CPU利用率","死锁","全表扫描","高并发/压力请求","预编译语句过多","内存利用率","Metadata lock","磁盘超限","内存超限","只读锁","只读实例剔除","行锁","活跃会话","慢SQL","数据库快照","磁盘空间利用率","执行计划变化","主从切换","Table open cache命中率低","大表","事务未提交","事务导致复制延迟"等。 */
  DiagType?: string;
  /** 事件 ID 。 */
  EventId?: number;
  /** 诊断事件详情，若无附加解释信息则输出为空。 */
  Explanation?: string;
  /** 诊断概要。 */
  Outline?: string;
  /** 诊断出的问题。 */
  Problem?: string;
  /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
  Severity?: number;
  /** 开始时间。格式: "yyyy-MM-dd HH:mm:ss" */
  StartTime?: string;
  /** 诊断建议，若无建议则输出为空。 */
  Suggestions?: string;
  /** 保留字段。 */
  Metric?: string;
  /** 结束时间。格式: "yyyy-MM-dd HH:mm:ss" */
  EndTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBDiagEventsRequest {
  /** 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。 */
  StartTime: string;
  /** 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。 */
  EndTime: string;
  /** 风险等级列表，取值按影响程度从高至低分别为：1 - 致命、2 -严重、3 - 告警、4 - 提示、5 -健康。 */
  Severities?: number[];
  /** 诊断项列表，对于MySQL支持Connectivity,IUDSlow,SlowSql,SlowQueries,WaitRowLock,TrxNotCommit,DDLWaitMDL,IUDWaitMDL,QueryWaitMDL,DeadLock,ReadLock,SqlWaitMDL,FlushWaitLock,HighActiveSession,HighRequest,ManyPrepareStatement,SpaceUsage,MemoryUsage,CpuUsage,DbHealthCheck,LowTableOpenCacheHit,RiskAccount,BigTable,ReplIOError,ReplROResources,ReplSqlError,ReplDelayByDDL,ReplDelayByTrx,ReplDelayByRLock,AutoIncrement,AutoIncrementOverflowV2,BinlogDumpNonGtid,ReplDelay,Switch,BackendInstanceMigration,RoRemove,OutOfStorage,OutOfMemory,CpuUsagePeak,MemoryUsagePeak,SpaceUsagePeak,SqlJoinColumnTypeInconsistent,HighLatencyInTimeWindow */
  DiagItems?: string[];
  /** 实例ID列表。可通过 DescribeDiagDBInstances 接口获取。查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&amp;Shard实例ID，如：dcdbt-157xxxk&amp;shard-qxxxx */
  InstanceIds?: string[];
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"mongodb"- 云数据库MongoDB, "postgres"-云数据库postgres,云数据库"redis" - 云数据库 Redis，"mariadb"-数据库mariadb，"cynosdb"-数据库 TDSQL-C, "dcdb"-数据库TDSQL MySQL 默认为"mysql"。 */
  Product?: string;
  /** 偏移量，默认0。 */
  Offset?: number;
  /** 返回数量，默认20，最大值为50。 */
  Limit?: number;
}

declare interface DescribeDBDiagEventsResponse {
  /** 诊断事件的总数目。 */
  TotalCount?: number;
  /** 诊断事件的列表。 */
  Items?: DiagHistoryEventItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBDiagHistoryRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&Shard实例ID，如：dcdbt-157xxxk&shard-qxxxx */
  InstanceId: string;
  /** 开始时间，如“2019-09-10 12:13:14”。结束时间与开始时间的间隔最大可为2天。 */
  StartTime: string;
  /** 结束时间，如“2019-09-11 12:13:14”，结束时间与开始时间的间隔最大可为2天。 */
  EndTime: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL ;"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeDBDiagHistoryResponse {
  /** 事件描述。 */
  Events?: DiagHistoryEventItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBDiagReportContentRequest {
  /** 实例名 */
  InstanceId: string;
  /** 异步任务ID */
  AsyncRequestId: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeDBDiagReportContentResponse {
  /** 报告内容。 */
  Report?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBDiagReportTasksRequest {
  /** 第一个任务的开始时间，用于范围查询，时间格式如：2019-09-10 12:13:14。 */
  StartTime?: string;
  /** 最后一个任务的开始时间，用于范围查询，时间格式如：2019-09-10 12:13:14。 */
  EndTime?: string;
  /** 实例ID数组，用于筛选指定实例的任务列表。。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceIds?: string[];
  /** 任务的触发来源，支持的取值包括："DAILY_INSPECTION" - 实例巡检；"SCHEDULED" - 计划任务；"MANUAL" - 手动触发。 */
  Sources?: string[];
  /** 报告的健康等级，支持的取值包括："HEALTH" - 健康；"SUB_HEALTH" - 亚健康；"RISK" - 危险；"HIGH_RISK" - 高危。 */
  HealthLevels?: string;
  /** 任务的状态，支持的取值包括："created" - 新建；"chosen" - 待执行； "running" - 执行中；"failed" - 失败；"finished" - 已完成。 */
  TaskStatuses?: string;
  /** 偏移量，默认0。 */
  Offset?: number;
  /** 返回数量，默认20，最大值为100。 */
  Limit?: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product?: string;
  /** 根据任务所属实例的标签信息进行过滤 */
  TagFilters?: TagFilterGroup[];
}

declare interface DescribeDBDiagReportTasksResponse {
  /** 任务总数目。 */
  TotalCount?: number;
  /** 任务列表。 */
  Tasks?: HealthReportTask[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBInstancesRequest {
  /** 实例ID列表，最多支持100个。支持多种数据库产品的实例ID，系统会根据实例ID前缀自动识别产品类型。 */
  InstanceIds: string[];
}

declare interface DescribeDBInstancesResponse {
  /** 实例列表。 */
  Items?: InstanceItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBPerfTimeSeriesRequest {
  /** 需要获取性能趋势的实例ID。 */
  InstanceId: string;
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 指标名称，多个指标之间用逗号分隔。 */
  Metric: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB */
  Product: string;
  /** 需要获取性能趋势的集群ID。 */
  ClusterId?: string;
  /** 性能数据统计粒度。 */
  Period?: number;
  /** 实列节点ID。 */
  InstanceNodeId?: string;
  /** 实列代理ID。 */
  InstanceProxyId?: string;
  /** 代理节点ID。 */
  ProxyId?: string;
}

declare interface DescribeDBPerfTimeSeriesResponse {
  /** 实列性能数据。 */
  Data?: MonitorMetricSeriesData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDBSpaceStatusRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。(备注，dcdb的InstanceId 要求使用 ClusterId&amp;InstanceId代替) */
  InstanceId: string;
  /** 时间段天数，截止日期为当日，默认为7天。 */
  RangeDays?: number;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，"mongodb" - 云数据库 MongoDB，"dcdb" -（TDSQL MySQL 版）、"mariadb" -（TDSQL MariaDB 版）、"tdstore" - 云数据库TDSQL Boundless，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeDBSpaceStatusResponse {
  /** 磁盘增长量(MB)。 */
  Growth?: number;
  /** 磁盘剩余(MB)。 */
  Remain?: number;
  /** 磁盘总量(MB)。 */
  Total?: number;
  /** 预计可用天数。 */
  AvailableDays?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseAutonomyStatusRequest {
  /** 实例 ID。 */
  InstanceId: string;
  /** 服务产品类型。取值：mongodb（云数据库 MongoDB）。 */
  Product: string;
  /** 自治功能类型。取值：AutoIndexAdvice（索引推荐）。 */
  Type: string;
}

declare interface DescribeDatabaseAutonomyStatusResponse {
  /** 自治功能开关状态。取值：0（关闭）、1（开启）。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDatabaseObjectV2Request {
  /** 服务产品类型。取值：sqlserver（云数据库 Sqlserver）。 */
  Product: string;
  /** 查询对象类型。枚举值：TableDDL： 建表+索引DDLTableStatistics： 表空间统计 */
  ObjectType: string;
  /** 实例 ID。SQLServer: mssql-xxxx。 */
  InstanceId?: string;
  /** 库名（catalog）。TableStatistics 时必填；TableDDL 时可选。 */
  TableSchema?: string;
  /** 当产品为sqlserver时，表名/视图名，支持 schema.table 格式，未带 schema 默认 dbo */
  TableName?: string;
}

declare interface DescribeDatabaseObjectV2Response {
  /** 索引 DDL 列表，每项为一条 CREATE INDEX 语句，无索引时为空数组。 */
  IndexDDLs?: IndexDDLInfo[];
  /** 建表 DDL 语句，对象不存在时为空串。 */
  TableDDL?: string;
  /** 表名。 */
  TableName?: string;
  /** 库名。 */
  TableSchema?: string;
  /** 表空间统计。 */
  TableStatistics?: TableStatistics;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeadLockLogsRequest {
  /** 服务产品类型。取值：sqlserver（云数据库 Sqlserver）。 */
  Product: string;
  /** 实例 ID。SQLServer: mssql-xxxx。 */
  InstanceId: string;
  /** 查询开始时间，格式 yyyy-MM-dd HH:mm:ss，按 UTC+8 解析；也兼容带偏移的 ISO-8601（如 2026-09-16T00:00:00+08:00）。半开区间左闭。参数格式：2026-09-16 00:00:00 */
  StartTime: string;
  /** 查询结束时间，格式同 StartTime。EndTime 必须大于 StartTime，且总查询窗口不超过 24 小时。半开区间右开。参数格式：2026-09-16 23:59:59 */
  EndTime: string;
  /** 分页偏移量，非负整数，默认 0。当 Offset>0 时必须同时传入 ResultVersion，否则报 INVALID_PARAMETER。 */
  Offset?: number;
  /** 单页返回死锁事件数量，范围 [1, 100]。默认 20。 */
  Limit?: number;
  /** 是否在响应中包含原始死锁图 XML（XmlReport）。默认 false，避免响应体过大。仅在需要绘制完整死锁环时置 true。 */
  IncludeXml?: boolean;
  /** 结果集版本号，最大 128 字符。首次查询无需传入；翻页时必须透传首次响应中的 ResultVersion，服务端会校验结果集是否发生变化，变化时返回 RESULT_CHANGED 提示重新拉取首页。 */
  ResultVersion?: string;
}

declare interface DescribeDeadLockLogsResponse {
  /** 是否还有更多分页。true 表示 Offset+Limit < TotalCount，客户端可用 Offset+Limit 与本次 ResultVersion 继续翻页。 */
  HasMore?: boolean;
  /** 当前查询窗口内可用的死锁事件总数（去重、关联、时间窗口过滤后）。 */
  TotalCount?: number;
  /** 结果集版本号（SHA-256 十六进制）。同一批数据在同一查询条件下保持不变；数据发生变化时版本变化。翻页必须透传。 */
  ResultVersion?: string;
  /** 死锁事件列表。按事件时间倒序排列（最近的死锁在前）。 */
  Items?: DeadLockLogItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDiagDBInstancesRequest {
  /** 是否是DBbrain支持的实例，固定传 true。 */
  IsSupported: boolean;
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"cynosdb" - 云数据库 TDSQL-C for MySQL，"dbbrain-mysql" - 自建 MySQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product: string;
  /** 分页参数，偏移量。 */
  Offset: number;
  /** 分页参数，分页值，最大值为100。 */
  Limit: number;
  /** 根据实例名称条件查询。 */
  InstanceNames?: string[];
  /** 根据实例ID条件查询。 */
  InstanceIds?: string[];
  /** 根据地域条件查询。 */
  Regions?: string[];
}

declare interface DescribeDiagDBInstancesResponse {
  /** 实例总数。 */
  TotalCount?: number;
  /** 全实例巡检状态：0：开启全实例巡检；1：未开启全实例巡检。 */
  DbScanStatus?: number;
  /** 实例相关信息。 */
  Items?: InstanceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHealthScoreRequest {
  /** 需要获取健康得分的实例ID。可通过 DescribeDiagDBInstances 接口获取。如果是dcdb(TDSQL MySQL)，请使用 {ClusterId}&amp;{InstanceId} 拼接结果代替入参 */
  InstanceId: string;
  /** 获取健康得分的时间，时间格式如：2019-09-10 12:13:14。 */
  Time: string;
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"cynosdb" - 云数据库 TDSQL-C for MySQL，"dcdb" - 云数据库 TDSQL MySQL，"mariadb" - 云数据库 MariaDB，"tdstore" - 云数据库 TDSQL TDStore 版，"mongodb" - 云数据库 MongoDB，"sqlserver" - 云数据库 SQL Server，"postgres" - 云数据库 PostgreSQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
  Product: string;
}

declare interface DescribeHealthScoreResponse {
  /** 健康得分以及异常扣分项。 */
  Data?: HealthScoreInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHealthScoreTimeSeriesRequest {
  /** 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。 */
  StartTime: string;
  /** 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。 */
  EndTime: string;
  /** 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb 默认为"mysql"。 */
  Product: string;
}

declare interface DescribeHealthScoreTimeSeriesResponse {
  /** 健康得分趋势数据 */
  Data?: HealthScoreTimeSeriesData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIndexRecommendAggregationSlowLogsRequest {
  /** 服务产品类型，支持值包括："mongodb" - 云数据库 。 */
  Product: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 数据库名称。 */
  Db: string;
  /** 表名。 */
  Collection: string;
  /** 签名。这个值是 [DescribeIndexRecommendInfo](https://cloud.tencent.com/document/product/1130/98911) 接口返回 */
  Signs: string[];
}

declare interface DescribeIndexRecommendAggregationSlowLogsResponse {
  /** 查询实例慢查询聚合结果。 */
  Aggregation?: Aggregation;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIndexRecommendInfoRequest {
  /** 服务产品类型，支持值包括："mongodb" - 云数据库 。 */
  Product: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
}

declare interface DescribeIndexRecommendInfoResponse {
  /** 索引推荐的集合数量。 */
  CollectionNum?: number;
  /** 索引推荐的索引数量。 */
  IndexNum?: number;
  /** 索引项。 */
  Items?: MongoDBIndex[];
  /** 优化级别，1-4，优先级从高到低。 */
  Level?: number;
  /** 历史优化数。 */
  Optimized?: number;
  /** 累计优化条数。 */
  OptimizedCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInterfaceEncryptKeyV2Request {
}

declare interface DescribeInterfaceEncryptKeyV2Response {
  /** RSA 公钥，Base64 编码格式，用于前端加密敏感数据。 */
  PublicKey?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMailProfileRequest {
  /** 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。 */
  ProfileType: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product: string;
  /** 分页偏移量。 */
  Offset: number;
  /** 分页单位，最大支持50。 */
  Limit: number;
  /** 根据邮件配置名称查询，定期发送的邮件配置名称遵循："scheduler_"+{instanceId}的规则。 */
  ProfileName?: string;
}

declare interface DescribeMailProfileResponse {
  /** 邮件配置详情。 */
  ProfileList?: UserProfile[];
  /** 邮件配置总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMetricTopProxiesRequest {
  /** 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。 */
  StartTime: string;
  /** 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。 */
  EndTime: string;
  /** 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb 默认为"mysql"。 */
  Product: string;
  /** 指标 eg: cpu_util, connections */
  Metric: string;
  /** 默认前20条 */
  Limit?: number;
}

declare interface DescribeMetricTopProxiesResponse {
  /** 命令列表 */
  Data?: RedisMetricTopProxiesData[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMongoDBProcessListRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值：mongodb */
  Product: string;
  /** 线程的ID，用于筛选线程列表。 */
  ID?: number;
  /** 线程的操作主机地址，用于筛选线程列表。 */
  Host?: string;
  /** 线程的操作数据库，用于筛选线程列表,如果是多个 使用 ',' 分割 */
  DB?: string;
  /** 命令类型 ,如果是多个 使用 ',' 分割 */
  Type?: string;
  /** 线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。 */
  Time?: number;
  /** 返回数量，默认20。 */
  Limit?: number;
}

declare interface DescribeMongoDBProcessListResponse {
  /** 数据 */
  ProcessList?: MongoDBProcessList | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMySqlProcessListRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。其中 dcdb(即TDSQL MySQL) 的查询入参InstanceId特殊，需要使用 ClusterId + &amp; + InstanceId 来组合代替， 如：tdsqlshard-s1230&amp;shard-abcd */
  InstanceId: string;
  /** 线程的ID，用于筛选线程列表。 */
  ID?: number;
  /** 线程的操作账号名，用于筛选线程列表。 */
  User?: string;
  /** 线程的操作主机地址，用于筛选线程列表。 */
  Host?: string;
  /** 线程的操作数据库，用于筛选线程列表。 */
  DB?: string;
  /** 线程的操作状态。包含以下枚举值：Sending data​-线程正在处理查询结果， ​Sorting result​-线程正在对查询结果进行排序​，Creating tmp table​-线程正在创建临时表，Altering table​-线程正在执行表结构变更，Updating-线程执行更新中。 */
  State?: string;
  /** 线程的执行类型。包含以下枚举值：Sleep-线程处于空闲状态，Query-线程正在执行一个查询，Connect-从服务器连接到主服务器，Execute-线程正在执行预处理语句。 */
  Command?: string;
  /** 线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。 */
  Time?: number;
  /** 线程的操作语句，用于筛选线程列表。 */
  Info?: string;
  /** 返回数量，默认20。 */
  Limit?: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL 默认为"mysql"。 */
  Product?: string;
  /** 会话统计的维度信息,可以多个维度。 */
  StatDimensions?: StatDimension[];
}

declare interface DescribeMySqlProcessListResponse {
  /** 实时线程列表。 */
  ProcessList?: MySqlProcess[];
  /** sql会话统计信息。如果请求参数中包含StatDimensions，该参数则可能返回，否则不返回。 */
  Statistics?: StatisticInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeNoPrimaryKeyTablesRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 查询日期，如2021-05-27，最早为30天前的日期。 */
  Date: string;
  /** 查询数目，默认为20，最大为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeNoPrimaryKeyTablesResponse {
  /** 无主键表总数。 */
  NoPrimaryKeyTableCount?: number;
  /** 与昨日扫描无主键表的差值，正数为增加，负数为减少，0为无变化。 */
  NoPrimaryKeyTableCountDiff?: number;
  /** 记录的无主键表总数（不超过无主键表总数），可用于分页查询。 */
  NoPrimaryKeyTableRecordCount?: number;
  /** 无主键表列表。 */
  NoPrimaryKeyTables?: Table[];
  /** 采集时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProcessListV2Request {
  /** 服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（云原生数据库 CynosDB）、tdstore（TDSQL TDStore）、postgres（云数据库 PostgreSQL）、mongodb（云数据库 MongoDB）、redis（云数据库 Redis）。 */
  Product: string;
  /** 实例ID。 */
  InstanceId: string;
  /** 实例节点ID。 */
  InstanceNodeId?: string;
  /** 节点ID列表。 */
  NodeIds?: string[];
  /** 查询数目，默认为20。 */
  Limit?: number;
  /** 是否返回统计信息。 */
  Statistics?: boolean;
  /** MySQL系列产品(mysql, cynosdb, dcdb, mariadb, tdstore, dbbrain-mysql)特有参数。 */
  Mysql?: DescribeProcessListMysqlParams;
  /** MongoDB特有参数。 */
  Mongodb?: DescribeProcessListMongodbParams;
  /** PostgreSQL特有参数。 */
  Postgres?: DescribeProcessListPostgresParams;
  /** Redis特有参数。 */
  Redis?: DescribeProcessListRedisParams;
  /** SQL Server特有参数。 */
  Sqlserver?: DescribeProcessListSqlServerParams;
}

declare interface DescribeProcessListV2Response {
  /** MySQL系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）的会话列表结果。当产品为 mysql/cynosdb/tdstore/dcdb/mariadb 时返回。 */
  MysqlResult?: MysqlProcessResult | null;
  /** MongoDB产品的会话列表结果。当产品为 mongodb 时返回。 */
  MongodbResult?: MongodbProcessResult | null;
  /** PostgreSQL产品的会话列表结果。当产品为 postgres 时返回。 */
  PostgresResult?: PostgresProcessResult | null;
  /** Redis产品的会话列表结果。当产品为 redis 时返回。 */
  RedisResult?: RedisProcessResult | null;
  /** SQL Server产品的会话列表结果。当产品为 sqlserver 时返回。 */
  SqlserverResult?: SqlServerProcessResult | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProxyProcessStatisticsRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 该实例下需要查询的某一个 ProxyID 。 */
  InstanceProxyId: string;
  /** 返回数量。 */
  Limit: number;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
  /** 偏移量，默认0。 */
  Offset?: number;
  /** 按照某字段排序。支持值包括："AllConn"，"ActiveConn"，"Ip"。其中：- AllConn ：表示总连接数（活跃连接 + 非活跃连接）- ActiveConn：表示活跃连接数- Ip：表示 IP 地址 */
  SortBy?: string;
  /** 排序方向。支持值包括："DESC"，"ASC"。其中：- DESC：降序- ASC：升序 */
  OrderDirection?: string;
}

declare interface DescribeProxyProcessStatisticsResponse {
  /** 实时会话统计详情。 */
  ProcessStatistics?: ProcessStatistic;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProxySessionKillTasksRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** kill 会话异步任务 ID, 接口 CreateProxySessionKillTask 调用成功后获取。 */
  AsyncRequestIds: number[];
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeProxySessionKillTasksResponse {
  /** kill 任务的详情。 */
  Tasks?: TaskInfo[];
  /** 任务总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisBigKeyAnalysisTasksRequest {
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 实例ID。 */
  InstanceId: string;
  /** 查询数目，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeRedisBigKeyAnalysisTasksResponse {
  /** 任务总数。 */
  TotalCount?: number;
  /** 任务列表。 */
  Tasks?: RedisBigKeyTask[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisCmdPerfTimeSeriesRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。 */
  StartTime: string;
  /** 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。 */
  EndTime: string;
  /** 需要分析的redis命令 */
  CommandList: string[];
  /** 监控指标，包括：qps,latency_p99,latency_avg,latency_max，以逗号分隔其中：qps - 每秒查询率 latency_p99 - 99分位延迟 latency_avg - 平均延迟 latency_max - 最大延迟 */
  Metric: string;
  /** Period，监控指标时间粒度，单位秒，若不提供则根据开始时间和结束时间取默认值 */
  Period?: number;
}

declare interface DescribeRedisCmdPerfTimeSeriesResponse {
  /** redis命令延迟趋势 */
  CmdPerfList?: CmdPerfInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisCommandCostStatisticsRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。 */
  StartTime: string;
  /** 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。 */
  EndTime: string;
  /** 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeRedisCommandCostStatisticsResponse {
  /** redis延迟分布区间 */
  CmdCostGroups?: CmdCostGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisCommandOverviewRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。 */
  StartTime: string;
  /** 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。 */
  EndTime: string;
  /** 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeRedisCommandOverviewResponse {
  /** redis访问命令统计 */
  CmdList?: RedisCmdInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisProcessListRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 查询的Proxy节点数量上限，默认值为20，最大值为50。 */
  Limit?: number;
  /** Proxy节点的偏移量，默认值为0。 */
  Offset?: number;
}

declare interface DescribeRedisProcessListResponse {
  /** 该实例的Proxy节点数量，可用于分页查询。 */
  ProxyCount?: number;
  /** 实时会话详情列表。 */
  Processes?: Process[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisSlowLogTopSqlsRequest {
  /** 实例 ID 。 */
  InstanceId: string;
  /** 开始时间，如“2019-09-10 12:13:14”。 */
  StartTime: string;
  /** 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。 */
  EndTime: string;
  /** 服务产品类型，支持值： "redis" - 云数据库 Redis。 */
  Product: string;
  /** Redis Proxy节点ID。 */
  InstanceProxyId?: string;
  /** 排序键，支持ExecTimes,QueryTime,QueryTimeMax,QueryTimeAvg等排序键，默认为QueryTime。 */
  SortBy?: string;
  /** 排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。 */
  OrderBy?: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeRedisSlowLogTopSqlsResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 慢日志 top sql 列表。 */
  Rows?: SlowLogAgg[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisTopBigKeysRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 查询某个日期最新的任务，如2021-05-27，最早可为前30天的日期。该参数与AsyncRequestId参数不可同时为空。 */
  Date?: string;
  /** 排序字段，取值包括Capacity - 内存，ItemCount - 元素数量，默认为Capacity。 */
  SortBy?: string;
  /** key类型筛选条件，默认为不进行筛选，取值包括string, list, set, hash, sortedset, stream。 */
  KeyType?: string;
  /** 查询数目，默认为20，最大值为100。 */
  Limit?: number;
  /** 异步任务ID。当为空时，选择最近任务的ID。 */
  AsyncRequestId?: number;
  /** 分片节点序号列表。当列表为空时，选择所有分片节点。 */
  ShardIds?: number[];
  /** 是否仅查询未设置过期时间的大Key。当为true时，仅查询未设置过期时间的大Key，默认为false。 */
  UnExpireKey?: boolean;
}

declare interface DescribeRedisTopBigKeysResponse {
  /** top key列表。 */
  TopKeys?: RedisKeySpaceData[];
  /** 采集时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisTopCostCommandsRequest {
  /** 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。 */
  StartTime: string;
  /** 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。 */
  EndTime: string;
  /** 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb 默认为"mysql"。 */
  Product: string;
  /** 默认前20条 */
  Limit?: number;
}

declare interface DescribeRedisTopCostCommandsResponse {
  /** 命令列表 */
  TopCostCmdList?: RedisCostCmd[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisTopHotKeysRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2024-09-22T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。 */
  StartTime: string;
  /** 结束时间，如“2024-09-22T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。 */
  EndTime: string;
  /** 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。 */
  Product: string;
  /** Redis 节点数组。 */
  InstanceNodeIds?: string[];
  /** top 数目，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
}

declare interface DescribeRedisTopHotKeysResponse {
  /** 热Key分析结果 */
  TopHotKeys?: TopHotKeys[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisTopKeyPrefixListRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 查询日期，如2021-05-27，最早可为前30天的日期。 */
  Date: string;
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 查询数目，默认为20，最大值为500。 */
  Limit?: number;
  /** 分片ID数组。 */
  ShardIds?: number[];
}

declare interface DescribeRedisTopKeyPrefixListResponse {
  /** top key前缀列表。 */
  Items?: RedisPreKeySpaceData[];
  /** 采集时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRedisUnExpiredKeyStatisticsRequest {
  /** 实例 ID。可通过接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括 "redis" - 云数据库 Redis。 */
  Product: string;
  /** 查询某个日期最新的任务，如2021-05-27，最早可为前30天的日期。该参数与AsyncRequestId参数不可同时为空。 */
  Date?: string;
  /** 异步任务ID。当为空时，选择最近任务的ID。 */
  AsyncRequestId?: number;
  /** 分片节点序号列表。当列表为空时，选择所有分片节点。 */
  ShardIds?: number[];
}

declare interface DescribeRedisUnExpiredKeyStatisticsResponse {
  /** 全量Key的聚合分布信息列表。 */
  SeriesData?: RedisGlobalKeyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityAuditLogDownloadUrlsRequest {
  /** 安全审计组Id。 */
  SecAuditGroupId: string;
  /** 异步任务Id。 */
  AsyncRequestId: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
  Product: string;
}

declare interface DescribeSecurityAuditLogDownloadUrlsResponse {
  /** 导出结果的COS链接列表。当结果集很大时，可能会切分为多个url下载。 */
  Urls: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityAuditLogExportTasksRequest {
  /** 安全审计组Id。 */
  SecAuditGroupId: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
  Product: string;
  /** 日志导出任务Id列表。 */
  AsyncRequestIds?: number[];
  /** 偏移量，默认0。 */
  Offset?: number;
  /** 返回数量，默认20，最大值为100。 */
  Limit?: number;
}

declare interface DescribeSecurityAuditLogExportTasksResponse {
  /** 安全审计日志导出任务列表。 */
  Tasks: SecLogExportTaskInfo[];
  /** 安全审计日志导出任务总数。 */
  TotalCount: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSlowLogQueryTimeStatsRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2019-09-10 12:13:14”，截止时间与开始时间的间隔小于7天。 */
  StartTime: string;
  /** 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。 */
  EndTime: string;
  /** "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"sqlserver" - 云数据库 SQL Server，默认为"mysql"。 */
  Product: string;
  /** Proxy节点ID。 */
  InstanceProxyId?: string;
  /** 实例节点ID。 */
  InstanceNodeId?: string;
  /** 查询类型，目前支持值：mongod，mongos。其中：mongod - MongoDB的数据存储节点mongos - MongoDB的路由节点 */
  Type?: string;
}

declare interface DescribeSlowLogQueryTimeStatsResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 慢日志 top sql 列表。 */
  Items?: SqlCostDistribution[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSlowLogTimeSeriesStatsRequest {
  /** 实例 ID 。 */
  InstanceId: string;
  /** 开始时间，如“2019-09-10 12:13:14”。 */
  StartTime: string;
  /** 结束时间，如“2019-09-10 12:13:14”，结束时间与开始时间的间隔最大可为7天。 */
  EndTime: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，默认为"mysql"。 */
  Product?: string;
  /** Proxy节点ID。 */
  InstanceProxyId?: string;
  /** 实列节点ID。 */
  InstanceNodeId?: string;
  /** 查询类型，目前支持值：mongod，mongos。 */
  Type?: string;
}

declare interface DescribeSlowLogTimeSeriesStatsResponse {
  /** 柱间单位时间间隔，单位为秒。 */
  Period?: number;
  /** 单位时间间隔内慢日志数量统计。 */
  TimeSeries?: TimeSlice[];
  /** 单位时间间隔内的实例 cpu 利用率监控数据。 */
  SeriesData?: MonitorMetricSeriesData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSlowLogTopSqlsRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** 开始时间，如“2019-09-10 12:13:14”。 */
  StartTime: string;
  /** 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。 */
  EndTime: string;
  /** 排序键，目前支持 QueryTime,ExecTimes,RowsSent,LockTime以及RowsExamined 等排序键，默认为QueryTime。其中：QueryTime-查询耗时ExecTimes-执行次数RowsSent-返回行数LockTime-锁等待时间RowsExamined-扫描行数 */
  SortBy?: string;
  /** 排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。 */
  OrderBy?: string;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 数据库名称数组。 */
  SchemaList?: SchemaItem[];
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL， "tdstore" - 云数据库TDSQL Boundless，"sqlserver" - 云数据库 SQL Server，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeSlowLogTopSqlsResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 慢日志 top sql 列表 */
  Rows?: SlowLogTopSqlItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSlowLogUserHostStatsRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** 查询范围的开始时间，格式: "yyyy-MM-dd'T'HH:mm:ssXXX"。 */
  StartTime: string;
  /** 查询范围的结束时间，格式: "yyyy-MM-dd'T'HH:mm:ssXXX"。 */
  EndTime: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"sqlserver" - 云数据库 SQL Server，默认为"mysql"。 */
  Product?: string;
  /** SQL模板的MD5值 */
  Md5?: string;
  /** 仅Redis产品使用；实例Proxy ID。 */
  InstanceProxyId?: string;
  /** 仅Redis产品使用；命令。 */
  Cmd?: string;
}

declare interface DescribeSlowLogUserHostStatsResponse {
  /** 来源地址数目。 */
  TotalCount?: number;
  /** 各来源地址的慢日志占比详情列表。 */
  Items?: SlowLogHost[];
  /** 各来源用户名的慢日志占比详情列表。 */
  UserNameItems?: SlowLogUser[];
  /** 来源用户数目。 */
  UserTotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSlowLogsRequest {
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，"tdstore" - 云数据库TDSQL Boundless，"sqlserver" - 云数据库 SQL Server， 默认为"mysql"。 */
  Product: string;
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** sql 模板的 md5 值，可通过 DescribeSlowLogTopSqls 接口获取。 */
  Md5: string;
  /** 开始时间，如“2019-09-10 12:13:14”。 */
  StartTime: string;
  /** 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。 */
  EndTime: string;
  /** 偏移量，默认为0。 */
  Offset: number;
  /** 查询数目，默认为20，最大为100。 */
  Limit: number;
  /** 数据库列表 */
  DB?: string[];
  /** 关键字 */
  Key?: string[];
  /** 用户 */
  User?: string[];
  /** IP 来源 */
  Ip?: string[];
  /** 耗时区间,耗时区间的左右边界分别对应数组的第0个元素和第一个元素 */
  Time?: number[];
}

declare interface DescribeSlowLogsResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 慢日志明细 */
  Rows?: SlowLogInfoItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSqlExplainV2Request {
  /** 服务产品类型。取值：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、dcdb（TDSQL MySQL 版）、mariadb（TDSQL MariaDB 版）、tdstore、 sqlserver。 */
  Product: string;
  /** 待分析的 SQL 语句。仅支持单条 SELECT 语句；若以 EXPLAIN 开头会自动剥离 EXPLAIN 前缀后分析。最大 4096 字符。 */
  SqlText: string;
  /** 实例 ID。MySQL: cdb-xxxxxxx，TDSQL-C: cynosdbmysql-ins-xxxxxxx，MariaDB: tdsql-xxxxx，TDSQL-MySQL： '集群id&amp;分片id',如果TDSQL-MySQL数据库类型同时传入了集群id则instanceId字段只需要传入分片id。最大 64 字符。与 ClusterId 至少需传入其一。 */
  InstanceId?: string;
  /** 数据库名。可选，但建议填写；为空时按当前 SQL 上下文执行,会使用默认数据库兜底执行，如果SqlText采用的全限定名的库表字段，则当前schema可以不填写。最大 64 字符。 */
  Schema?: string;
  /** 集群 ID。仅 TDSQL-MySQL时使用，与 InstanceId 至少需传入其一。最大 64 字符。 */
  ClusterId?: string;
  /** 是否输出可视化执行树默认值：false */
  Visual?: boolean;
}

declare interface DescribeSqlExplainV2Response {
  /** 数据库名，回显请求中的 Schema。 */
  Schema?: string;
  /** SQL 文本，回显请求中的 SqlText。 */
  SqlText?: string;
  /** SQL 涉及的表名列表。 */
  Tables?: SqlExplainTableRefV2[];
  /** 执行计划详细信息。由数据库 EXPLAIN 输出透传，内容为 JSON 字符串，包含 Meta（列定义）与 Data（执行计划行）两部分；Format=JSON 时为 EXPLAIN FORMAT=JSON 的原始结果。 */
  Explain?: SqlExplainResultV2;
  /** 执行计划字段说明列表。仅当请求 Visual=true 或走 SqlTemplateKey 路径时返回，用于前端展示字段中文释义。 */
  FieldDesc?: SqlExplainFieldDescV2[];
  /** 可视化执行计划树，当Visual=true时返回 */
  VisualExplain?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSqlFiltersRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 任务ID列表，用于筛选任务列表。 */
  FilterIds?: number[];
  /** 任务状态列表，用于筛选任务列表，取值包括RUNNING - 运行中, FINISHED - 已完成, TERMINATED - 已终止。 */
  Statuses?: string[];
  /** 偏移量，默认为0。 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100。 */
  Limit?: number;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeSqlFiltersResponse {
  /** 限流任务总数目。 */
  TotalCount?: number;
  /** 限流任务列表。 */
  Items?: SQLFilter[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSqlTemplateRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 数据库名。 */
  Schema: string;
  /** SQL语句。 */
  SqlText: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeSqlTemplateResponse {
  /** 数据库名。 */
  Schema?: string;
  /** SQL语句。 */
  SqlText?: string;
  /** SQL类型。 */
  SqlType?: string;
  /** SQL模板内容。 */
  SqlTemplate?: string;
  /** SQL模板ID。 */
  SqlId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTableSpaceDataRefreshTasksV2Request {
  /** 服务产品类型，mysql, cynosdb, dcdb, mariadb, postgres, mongodb, tdstore, sqlserver */
  Product: string;
  /** 集群 ID（dcdb 产品场景使用，与 InstanceId 二选一）。 */
  ClusterId?: string;
  /** 实例 ID，可选；为空时按用户维度查询。 */
  InstanceId?: string;
  /** AsyncRequestIds（字段详细说明待补充） */
  AsyncRequestIds?: number[];
  /** TaskStatuses（字段详细说明待补充） */
  TaskStatuses?: string[];
  /** 任务创建时间起始（含），格式 yyyy-MM-dd HH:mm:ss。 */
  StartTime?: string;
  /** 任务创建时间结束（含），格式 yyyy-MM-dd HH:mm:ss。 */
  EndTime?: string;
  /** 默认 CreateTime。 */
  OrderBy?: string;
  /** 默认 DESC。 */
  OrderDirection?: string;
  /** 查询开始位置（偏移量），默认 0。 */
  Offset?: number;
  /** 列表查询数量，默认 10。 */
  Limit?: number;
}

declare interface DescribeTableSpaceDataRefreshTasksV2Response {
  /** 任务列表。 */
  Tasks?: TableSpaceDataRefreshTasksTaskInfo[];
  /** 查询结果总数量。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTableSpaceDataV2Request {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型（用于云 API 平台路由到对应产品后端）。取值：mysql / cynosdb / mariadb / postgres / mongodb / sqlserver 等。 */
  Product: string;
  /** 数据库名（PG 系产品的 schema 名；MongoDB 为 database 名；MySQL / CynosDB / SqlServer 为库名）。PostgreSQL / MySQL / CynosDB / SqlServer 必传；MongoDB 可不传（底层使用 optString(""), 不传时按空库名查询）。 */
  TableSchema: string;
  /** 表名（MongoDB 场景下为 collection 名，如 oplog.rs）。PostgreSQL / MySQL / CynosDB / SqlServer 必传；MongoDB 可不传（底层对该字段为空时直接返回空列表而非报错）。 */
  TableName: string;
  /** 表所在的 Catalog（数据库目录）名。PostgreSQL / TBase 等 PG 系产品必传（例如 postgres），用于唯一定位 (catalog, schema, name) 三元组；MySQL / CynosDB / MongoDB / SqlServer 等非 PG 系产品可不传。 */
  TableCatalog?: string;
  /** 查询日期，格式：yyyy-MM-dd。MySQL / CynosDB / PostgreSQL / SqlServer 可选（默认当天）；MongoDB 本接口不读取该字段（底层通过 dbbrain.collInfo 直接查询实时集合空间，不区分日期）。 */
  Date?: string;
  /** 排序字段。本接口（单表/单集合明细查询）均为可选：MySQL / CynosDB 可选，默认按 total_length 排序；PostgreSQL 可选，默认按 relation_size 排序；SqlServer 本接口不消费该字段的值；MongoDB 本接口完全不读取该字段。如需在 Top 表/库场景使用排序，请改用 DescribeTopSpaceTablesV2 / DescribeTopSpaceSchemasV2 接口。 */
  SortBy?: string;
  /** 返回条数上限，默认 20，最大 100。MySQL / CynosDB / PostgreSQL 本接口会读取该参数控制明细条数；MongoDB 本接口不读取该字段（底层按入参 TableName 精确匹配返回集合明细，不受 Limit 控制）；SqlServer 本接口会校验但不消费其值。 */
  Limit?: number;
  /** MongoDB 专用——表名/集合名是否按正则模糊匹配。默认 true。其他产品忽略该字段。 */
  Regex?: boolean;
}

declare interface DescribeTableSpaceDataV2Response {
  /** MySQL 系列产品表空间数据。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb 时返回。 */
  MysqlTableSpaceData?: MysqlSpaceObjectItem | null;
  /** PostgreSQL 产品表空间数据。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。 */
  PostgresTableSpaceData?: PostgresSpaceObjectItem | null;
  /** MongoDB 产品表空间数据。当产品为 mongodb 时返回。包含集合级明细数组 SpaceSchemas 以及外层采集时间戳 Timestamp（秒级）。 */
  MongodbTableSpaceData?: MongodbSpaceObjectItem | null;
  /** SQL Server 产品表空间数据。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构，无 FragRatio / PhysicalFileSize。 */
  SqlServerTableSpaceData?: SqlServerSpaceObjectItem | null;
  /** 数据采集时间戳（秒）。可能为空（部分产品分支/异常场景下不保证返回），调用方请做空值兼容。 */
  Timestamp?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceSchemaTimeSeriesRequest {
  /** 实例ID。 */
  InstanceId: string;
  /** 返回的Top库数量，最大值为100，默认为20。 */
  Limit?: number;
  /** 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。 */
  SortBy?: string;
  /** 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。 */
  StartDate?: string;
  /** 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。 */
  EndDate?: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeTopSpaceSchemaTimeSeriesResponse {
  /** 返回的Top库空间统计信息的时序数据列表。 */
  TopSpaceSchemaTimeSeries: SchemaSpaceTimeSeries[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceSchemasRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 返回的Top库数量，最大值为100，默认为20。 */
  Limit?: number;
  /** 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。其中：DataLength - 数据长度 IndexLength - 索引长度 TotalLength - 总长度 DataFree - 空闲空间 FragRatio - 碎片率 TableRows - 表行数 PhysicalFileSize - 物理文件大小 */
  SortBy?: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeTopSpaceSchemasResponse {
  /** 返回的Top库空间统计信息列表。 */
  TopSpaceSchemas?: SchemaSpaceData[];
  /** 采集库空间数据的时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceSchemasV2Request {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）。 */
  Product: string;
  /** 查询日期，格式：yyyy-MM-dd。默认当天。 */
  Date?: string;
  /** 排序字段。MySQL/PG/TDSQL 系列支持：DataLength/IndexLength/TotalLength/DataFree/FragRatio/TableRows，默认 DataLength。MongoDB 支持：StorageSize/Size/AvgObjSize/Count/TotalIndexSize/DataFree，默认 StorageSize。 */
  SortBy?: string;
  /** 返回数量，默认20，最大100。 */
  Limit?: number;
}

declare interface DescribeTopSpaceSchemasV2Response {
  /** MySQL/PG/TDSQL 系列产品库级空间对象列表。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb/postgres 时返回。库级返回项中不包含 TableName/Engine 字段。 */
  MysqlObjects?: MysqlSpaceObjectItem[] | null;
  /** PostgreSQL 产品库级空间对象列表。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。库级返回项中不包含 TableSchema/TableName 字段。 */
  PostgresObjects?: PostgresSpaceObjectItem[] | null;
  /** MongoDB 产品库级空间对象列表。当产品为 mongodb 时返回。 */
  MongodbObjects?: MongoDBSchemaSpaceItem[] | null;
  /** SQL Server 产品库级空间对象列表。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构，库级查询额外返回 LogLength（日志空间，MB）。 */
  SqlServerObjects?: SqlServerSpaceObjectItem[] | null;
  /** 数据采集时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceTableTimeSeriesRequest {
  /** 实例 ID 。 */
  InstanceId: string;
  /** 返回的Top表数量，最大值为100，默认为20。 */
  Limit?: number;
  /** 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize，默认为 PhysicalFileSize。 */
  SortBy?: string;
  /** 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。 */
  StartDate?: string;
  /** 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。 */
  EndDate?: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeTopSpaceTableTimeSeriesResponse {
  /** 返回的Top表空间统计信息的时序数据列表。 */
  TopSpaceTableTimeSeries?: TableSpaceTimeSeries[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceTablesRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 返回的Top表数量，最大值为100，默认为20。 */
  Limit?: number;
  /** 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。其中：DataLength - 数据长度 IndexLength - 索引长度 TotalLength - 总长度 DataFree - 空闲空间 FragRatio - 碎片率 TableRows - 表行数 PhysicalFileSize - 物理文件大小 */
  SortBy?: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeTopSpaceTablesResponse {
  /** 返回的Top表空间统计信息列表。 */
  TopSpaceTables?: TableSpaceData[];
  /** 采集表空间数据的时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopSpaceTablesV2Request {
  /** 实例ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）。 */
  Product: string;
  /** 查询日期，格式：yyyy-MM-dd。默认当天。 */
  Date?: string;
  /** 排序字段。MySQL/PG/TDSQL 系列支持：PhysicalFileSize/DataLength/IndexLength/TotalLength/DataFree/FragRatio/TableRows，默认 PhysicalFileSize。MongoDB 支持：Collection.CollectionSize/Collection.StorageSize/Collection.Size/Collection.AvgObjSize/Collection.Count/Collection.TotalIndexSize，默认 Collection.CollectionSize。 */
  SortBy?: string;
  /** 返回数量，默认20，最大100。 */
  Limit?: number;
}

declare interface DescribeTopSpaceTablesV2Response {
  /** MySQL/PG/TDSQL 系列产品表级空间对象列表。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb/postgres 时返回。 */
  MysqlObjects?: MysqlSpaceObjectItem[] | null;
  /** PostgreSQL 产品表级空间对象列表。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。 */
  PostgresObjects?: PostgresSpaceObjectItem[] | null;
  /** MongoDB 产品表级（集合级）空间对象列表。当产品为 mongodb 时返回。 */
  MongodbObjects?: MongoDBTableSpaceItem[] | null;
  /** SQL Server 产品表级空间对象列表。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构（TableName 为库内限定名 schema.table）。 */
  SqlServerObjects?: SqlServerSpaceObjectItem[] | null;
  /** 数据采集时间戳（秒）。 */
  Timestamp?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserAutonomyProfileRequest {
  /** 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）。 */
  ProfileType: string;
  /** 实列ID。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
}

declare interface DescribeUserAutonomyProfileResponse {
  /** 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）。 */
  ProfileType?: string;
  /** 更新时间。 */
  UpdateTime?: string;
  /** 自治用户配置。 */
  ProfileInfo?: AutonomyUserProfileInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUserSqlAdviceRequest {
  /** 实例 ID。可通过 DescribeDiagDBInstances 接口获取。 */
  InstanceId: string;
  /** SQL语句。 */
  SqlText: string;
  /** 库名。 */
  Schema?: string;
  /** 服务产品类型，支持值"dcdb" - 云数据库TDSQL MySQL；"mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL；"dbbrain-mysql" - 自建 MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface DescribeUserSqlAdviceResponse {
  /** SQL优化建议，可解析为JSON数组，无需优化时输出为空。 */
  Advices?: string;
  /** SQL优化建议备注，可解析为String数组，无需优化时输出为空。 */
  Comments?: string;
  /** SQL语句。 */
  SqlText?: string;
  /** 库名。 */
  Schema?: string;
  /** 相关表的DDL信息，可解析为JSON数组。 */
  Tables?: string;
  /** SQL执行计划，可解析为JSON，无需优化时输出为空。 */
  SqlPlan?: string;
  /** SQL优化后的成本节约详情，可解析为JSON，无需优化时输出为空。 */
  Cost?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface KillMySqlThreadsRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** kill会话任务的阶段，取值包括："Prepare"-准备阶段，"Commit"-提交阶段。 */
  Stage: string;
  /** 需要kill的sql会话ID列表，通过接口[查询实时线程列表](https://cloud.tencent.com/document/product/1130/57824)此参数用于Prepare阶段。 */
  Threads?: number[];
  /** 执行ID，此参数用于Commit阶段。 */
  SqlExecId?: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
  Product?: string;
  /** 默认是true，会记录下kill的记录；该参数为true, 则在kill操作前校验目标会话是否存在，存在则继续kill，否则取消kill。为了加快kill速度，可设置为false。 */
  RecordHistory?: boolean;
}

declare interface KillMySqlThreadsResponse {
  /** kill完成的sql会话ID列表。 */
  Threads?: number[];
  /** 执行ID， Prepare阶段的任务输出，用于Commit阶段中指定执行kill操作的会话ID。 */
  SqlExecId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAlarmPolicyRequest {
  /** 策略类型，固定值：instance， instance-代表实例类型策略 */
  ApplyType: string;
  /** 策略是否开启，0-代表开启，1-代表关闭 */
  Enable: number;
  /** 实例id列表，可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceIds: InstanceID[];
  /** User-动态关联该用户所有实例Instance-关联实例列表的实例 */
  NewProfileLevel: string;
  /** 新策略名，包含中文英文数字，长度在60个字符以内，不能以“_”开头。 */
  NewProfileName: string;
  /** 旧策略名，包含中文英文数字，长度在60个字符以内，不能以“_”开头。 */
  ProfileName: string;
  /** 策略类型，固定值：alarm_policy */
  ProfileType: string;
  /** 备注 */
  Remark: string;
  /** 规则类型 0-快速，1-自定义 若值为0，则QuickRule不能为空，若值为1，则Rules 不能为空 */
  RuleType: number;
  /** 接受模板 */
  TemplateInfo: TemplateInfo[];
  /** 快速规则 支持包括fatal-致命, critical-严重,warning-告警,information-通知，与Rules互斥 */
  QuickRule?: string;
  /** 自定义规则，与QuickRule互斥。 */
  Rules?: AlarmsRules[];
}

declare interface ModifyAlarmPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAuditServiceRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。 */
  Product: string;
  /** 与Product保持一致。如："dcdb" ,"mariadb"。 */
  NodeRequestType: string;
  /** 实例ID。 */
  InstanceId: string;
  /** 日志保存总时长，只能是7,30,90,180,365,1095,1825。 */
  LogExpireDay: number;
  /** 高频日志保存时长，只能是7,30,90,180,365,1095,1825。 */
  HotLogExpireDay: number;
}

declare interface ModifyAuditServiceResponse {
  /** 审计配置修改结果，0-修改成功,非0-修改失败。 */
  Success?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDiagDBInstanceConfRequest {
  /** 实例配置，包括巡检、概览开关等。 */
  InstanceConfs: InstanceConfs;
  /** 生效实例地域，固定为"All"，代表全地域。 */
  Regions: string;
  /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，"redis" - 云数据库 Redis。 */
  Product: string;
  /** 指定更改巡检状态的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceIds?: string[];
}

declare interface ModifyDiagDBInstanceConfResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySqlFiltersRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** SQL限流任务ID列表。可通过接口[查询实例SQL限流任务列表](https://cloud.tencent.com/document/product/1130/72831)获得。 */
  FilterIds: number[];
  /** 限流任务状态，仅支持传参TERMINATED - 终止。 */
  Status: string;
  /** 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。 */
  SessionToken?: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface ModifySqlFiltersResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserAutonomyProfileRequest {
  /** 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置） */
  ProfileType: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，支持值包括： "redis" - 云数据库 Redis。 */
  Product: string;
  /** 自治功能相关配置，标准JSON字符串格式。 */
  NewProfileInfo?: string;
}

declare interface ModifyUserAutonomyProfileResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OpenAuditServiceRequest {
  /** 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。 */
  Product: string;
  /** 与Product保持一致。如："dcdb" ,"mariadb"。 */
  NodeRequestType: string;
  /** 实例ID。 */
  InstanceId: string;
  /** 日志保存总时长，只能是7,30,90,180,365,1095,1825。 */
  LogExpireDay: number;
  /** 高频日志保存时长，只能是7,30,90,180,365,1095,1825。 */
  HotLogExpireDay: number;
}

declare interface OpenAuditServiceResponse {
  /** taskId 为0表示开通审计成功，否则开通失败 */
  TaskId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateAgentSwitchRequest {
  /** Agent标识。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  AgentId: string;
  /** 停止或重连Agent，支持值包括："on" - 重连Agent， "off" - 停止Agent。 */
  Switch: string;
  /** 服务产品类型，仅支持 "dbbrain-mysql" - 自建MySQL。 */
  Product: string;
}

declare interface UpdateAgentSwitchResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDatabaseAutonomyStatusRequest {
  /** 实例 ID。 */
  InstanceId: string;
  /** 服务产品类型。取值：mongodb（云数据库 MongoDB）。 */
  Product: string;
  /** 自治功能类型。取值：AutoIndexAdvice（索引推荐）。 */
  Type: string;
  /** 开关状态。取值：0（关闭）、1（开启）。 */
  Status: number;
}

declare interface UpdateDatabaseAutonomyStatusResponse {
  /** 操作结果状态。取值：1（操作成功）。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateMonitorSwitchRequest {
  /** 停止或重连Agent实例，支持值包括："on" - 重连实例， "off" - 停止实例。 */
  Switch: string;
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 服务产品类型，仅支持 "dbbrain-mysql" - 自建MySQL。 */
  Product: string;
}

declare interface UpdateMonitorSwitchResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyUserAccountRequest {
  /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
  InstanceId: string;
  /** 数据库账号名。 */
  User: string;
  /** 数据库账号密码。 */
  Password: string;
  /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
  Product?: string;
}

declare interface VerifyUserAccountResponse {
  /** 会话token，有效期为5分钟。 */
  SessionToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare namespace V20191016 {
  type VersionHeader = { headers: { 'X-TC-Version': '2019-10-16' } }

  /** 联系人contact描述。 */
  interface ContactItem {
    /** 联系人id。 */
    Id?: number;
    /** 联系人姓名。 */
    Name?: string;
    /** 联系人绑定的邮箱。 */
    Mail?: string;
  }

  /** 实例诊断历史事件 */
  interface DiagHistoryEventItem {
    /** 诊断类型。 */
    DiagType?: string;
    /** 结束时间。 */
    EndTime?: string;
    /** 开始时间。 */
    StartTime?: string;
    /** 事件 ID 。 */
    EventId?: number;
    /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
    Severity?: number;
    /** 概要。 */
    Outline?: string;
    /** 诊断项。 */
    DiagItem?: string;
    /** 实例 ID 。 */
    InstanceId?: string;
    /** 保留字段 */
    Metric?: string;
    /** 地域 */
    Region?: string;
  }

  /** 异常事件信息。 */
  interface EventInfo {
    /** 事件 ID 。 */
    EventId?: number;
    /** 诊断类型。 */
    DiagType?: string;
    /** 开始时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX" */
    StartTime?: string;
    /** 结束时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX" */
    EndTime?: string;
    /** 概要。 */
    Outline?: string;
    /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
    Severity?: number;
    /** 扣分。 */
    ScoreLost?: number;
    /** 保留字段。 */
    Metric?: string;
    /** 告警数目。 */
    Count?: number;
  }

  /** 描述组信息。 */
  interface GroupItem {
    /** 组id。 */
    Id?: number;
    /** 组名称。 */
    Name?: string;
    /** 组成员数量。 */
    MemberCount?: number;
  }

  /** 健康报告任务详情。 */
  interface HealthReportTask {
    /** 异步任务请求 ID。 */
    AsyncRequestId?: number;
    /** 任务的触发来源，支持的取值包括："DAILY_INSPECTION" - 实例巡检；"SCHEDULED" - 定时生成；"MANUAL" - 手动触发。 */
    Source?: string;
    /** 任务完成进度，单位%。 */
    Progress?: number;
    /** 任务创建时间，格式: "yyyy-MM-dd HH:mm:ss"。 */
    CreateTime?: string;
    /** 任务开始执行时间，格式: "yyyy-MM-dd HH:mm:ss"。 */
    StartTime?: string;
    /** 任务完成执行时间，格式: "yyyy-MM-dd HH:mm:ss"。 */
    EndTime?: string;
    /** 任务所属实例的基础信息。 */
    InstanceInfo?: InstanceBasicInfo;
    /** 健康报告中的健康信息。 */
    HealthStatus?: HealthStatus;
  }

  /** 获取健康得分返回的详情。 */
  interface HealthScoreInfo {
    /** 异常详情。 */
    IssueTypes: IssueTypeInfo[];
    /** 异常事件总数。 */
    EventsTotalCount: number;
    /** 健康得分。 */
    HealthScore: number;
    /** 健康等级, 如："HEALTH", "SUB_HEALTH", "RISK", "HIGH_RISK"。 */
    HealthLevel: string;
  }

  /** 实例健康详情。 */
  interface HealthStatus {
    /** 健康分数，满分100。 */
    HealthScore?: number;
    /** 健康等级，取值包括："HEALTH" - 健康；"SUB_HEALTH" - 亚健康；"RISK"- 危险；"HIGH_RISK" - 高危。 */
    HealthLevel?: string;
    /** 总扣分分数。 */
    ScoreLost?: number;
    /** 扣分详情。 */
    ScoreDetails?: ScoreDetail[];
    /** 健康等级版本，默认为V1 */
    HealthLevelVersion?: string;
  }

  /** 实例基础信息。 */
  interface InstanceBasicInfo {
    /** 实例ID。 */
    InstanceId?: string;
    /** 实例名称。 */
    InstanceName?: string;
    /** 实例内网IP。 */
    Vip?: string;
    /** 实例内网Port。 */
    Vport?: number;
    /** 实例产品。 */
    Product?: string;
    /** 实例引擎版本。 */
    EngineVersion?: string;
    /** CPU数量，对于Redis为0。 */
    Cpu?: number;
    /** 实例部署模式，取值包括"CUSTOM", "EXCLUSIVE", "CUSTOMER_AGENT", "CUSTOMER_DIRECT","CLOUD_NATIVE_CLUSTER_EXCLUSIVE", "CLOUD_NATIVE_CLUSTER"。 */
    DeployMode?: string;
    /** 实例内存配置。 */
    InstanceConf?: RedisInstanceConf;
    /** DBbrain是否支持该实例。 */
    IsSupported?: boolean;
    /** 实例内存，单位MB。 */
    Memory?: number;
    /** 实例地域。 */
    Region?: string;
    /** 实例子网统一ID，对于redis为空字符串。 */
    UniqSubnetId?: string;
    /** 实例私有网络统一ID，对于redis为空字符串。 */
    UniqVpcId?: string;
    /** 实例磁盘容量，对于Redis为0。 */
    Volume?: number;
  }

  /** 实例配置。 */
  interface InstanceConfs {
    /** 数据库巡检开关, Yes/No。 */
    DailyInspection?: string;
    /** 实例概览开关，Yes/No。 */
    OverviewDisplay?: string;
    /** redis大key分析的自定义分割符，仅redis使用 */
    KeyDelimiters?: string[];
  }

  /** 查询实例列表，返回实例的相关信息的对象。 */
  interface InstanceInfo {
    /** 实例ID。 */
    InstanceId?: string;
    /** 实例名称。 */
    InstanceName?: string;
    /** 实例所属地域。 */
    Region?: string;
    /** 健康得分。 */
    HealthScore?: number;
    /** 所属产品。 */
    Product?: string;
    /** 异常事件数量。 */
    EventCount?: number;
    /** 实例类型：1:MASTER；2:DR，3：RO，4:SDR。 */
    InstanceType?: number;
    /** 核心数。 */
    Cpu?: number;
    /** 内存，单位MB。 */
    Memory?: number;
    /** 硬盘存储，单位GB。 */
    Volume?: number;
    /** 数据库版本。 */
    EngineVersion?: string;
    /** 内网地址。 */
    Vip?: string;
    /** 内网端口。 */
    Vport?: number;
    /** 接入来源。 */
    Source?: string;
    /** 分组ID。 */
    GroupId?: string;
    /** 分组组名。 */
    GroupName?: string;
    /** 实例状态：0：发货中；1：运行正常；4：销毁中；5：隔离中。 */
    Status?: number;
    /** 子网统一ID。 */
    UniqSubnetId?: string;
    /** cdb类型。 */
    DeployMode?: string;
    /** cdb实例初始化标志：0：未初始化；1：已初始化。 */
    InitFlag?: number;
    /** 任务状态。 */
    TaskStatus?: number;
    /** 私有网络统一ID。 */
    UniqVpcId?: string;
    /** 实例巡检/概览的状态。 */
    InstanceConf?: InstanceConfs;
    /** 资源到期时间。 */
    DeadlineTime?: string;
    /** 是否是DBbrain支持的实例。 */
    IsSupported?: boolean;
    /** 实例安全审计日志开启状态：ON： 安全审计开启；OFF： 未开启安全审计。 */
    SecAuditStatus?: string;
    /** 实例审计日志开启状态，ALL_AUDIT： 开启全审计；RULE_AUDIT： 开启规则审计；UNBOUND： 未开启审计。 */
    AuditPolicyStatus?: string;
    /** 实例审计日志运行状态：normal： 运行中； paused： 欠费暂停。 */
    AuditRunningStatus?: string;
    /** 内网vip。 */
    InternalVip?: string;
    /** 内网port。 */
    InternalVport?: number;
    /** 创建时间。 */
    CreateTime?: string;
    /** 所属集群ID（仅对集群数据库产品该字段非空，如TDSQL-C）。 */
    ClusterId?: string;
    /** 所属集群名称（仅对集群数据库产品该字段非空，如TDSQL-C）。 */
    ClusterName?: string;
  }

  /** 指标信息。 */
  interface IssueTypeInfo {
    /** 指标分类：AVAILABILITY：可用性，MAINTAINABILITY：可维护性，PERFORMANCE，性能，RELIABILITY可靠性。 */
    IssueType: string;
    /** 异常事件。 */
    Events: EventInfo[];
    /** 异常事件总数。 */
    TotalCount: number;
  }

  /** 邮件发送配置 */
  interface MailConfiguration {
    /** 是否开启邮件发送: 0, 否; 1, 是。 */
    SendMail: number;
    /** 地域配置, 如["ap-guangzhou", "ap-shanghai"]。巡检的邮件发送模板，配置需要发送巡检邮件的地域；订阅的邮件发送模板，配置当前订阅实例的所属地域。 */
    Region: string[];
    /** 包含的健康等级，包括值：HEALTH-健康，SUB_HEALTH-亚健康，RISK-风险，HIGH_RISK-高危。 */
    HealthStatus: string[];
    /** 联系人id, 联系人/联系组不能都为空。 */
    ContactPerson?: number[];
    /** 联系组id, 联系人/联系组不能都为空。 */
    ContactGroup?: number[];
  }

  /** 监控数据（浮点型） */
  interface MonitorFloatMetric {
    /** 指标名称。 */
    Metric?: string;
    /** 指标单位。 */
    Unit?: string;
    /** 指标值。 */
    Values?: number[];
  }

  /** 单位时间间隔内的监控指标数据（浮点型） */
  interface MonitorFloatMetricSeriesData {
    /** 监控指标。 */
    Series?: MonitorFloatMetric[];
    /** 监控指标对应的时间戳。 */
    Timestamp?: number[];
  }

  /** 监控数据 */
  interface MonitorMetric {
    /** 指标名称。 */
    Metric?: string;
    /** 指标单位。 */
    Unit?: string;
    /** 指标值。 */
    Values?: number[];
  }

  /** 单位时间间隔内的监控指标数据 */
  interface MonitorMetricSeriesData {
    /** 监控指标。 */
    Series?: MonitorMetric[];
    /** 监控指标对应的时间戳。（精度：秒） */
    Timestamp?: number[];
  }

  /** 关系型数据库线程 */
  interface MySqlProcess {
    /** 线程ID。 */
    ID?: string;
    /** 线程的操作账号名。 */
    User?: string;
    /** 线程的操作主机地址。 */
    Host?: string;
    /** 线程的操作数据库。 */
    DB?: string;
    /** 线程的操作状态。 */
    State?: string;
    /** 线程的执行类型。 */
    Command?: string;
    /** 线程的操作时长，单位秒。 */
    Time?: string;
    /** 线程的操作语句。 */
    Info?: string;
    /** sql类型 */
    SqlType?: string | null;
  }

  /** 用户配置的信息 */
  interface ProfileInfo {
    /** 语言类型, 包含“zh”-中文，“en”-英文。 */
    Language: string;
    /** 邮件模板的内容。 */
    MailConfiguration: MailConfiguration;
  }

  /** Redis实例内存配置参数 */
  interface RedisInstanceConf {
    /** 副本数量 */
    ReplicasNum?: string;
    /** 分片数量 */
    ShardNum?: string;
    /** 分片内存大小，单位MB */
    ShardSize?: string;
  }

  /** SchemaItem数组 */
  interface SchemaItem {
    /** 数据库名称 */
    Schema: string;
  }

  /** 库空间统计数据。 */
  interface SchemaSpaceData {
    /** 库名。 */
    TableSchema?: string;
    /** 数据空间（MB）。 */
    DataLength?: number;
    /** 索引空间（MB）。 */
    IndexLength?: number;
    /** 碎片空间（MB）。 */
    DataFree?: number;
    /** 总使用空间（MB）。 */
    TotalLength?: number;
    /** 碎片率（%）。 */
    FragRatio?: number;
    /** 行数。 */
    TableRows?: number;
    /** 库中所有表对应的独立物理文件大小加和（MB）。 */
    PhysicalFileSize?: number;
  }

  /** 库空间时序数据 */
  interface SchemaSpaceTimeSeries {
    /** 库名 */
    TableSchema?: string;
    /** 单位时间间隔内的空间指标数据。 */
    SeriesData?: MonitorMetricSeriesData;
  }

  /** 扣分详情。 */
  interface ScoreDetail {
    /** 扣分项分类，取值包括：可用性、可维护性、性能及可靠性。 */
    IssueType?: string;
    /** 扣分总分。 */
    ScoreLost?: number;
    /** 扣分总分上限。 */
    ScoreLostMax?: number;
    /** 扣分项列表。 */
    Items?: ScoreItem[];
  }

  /** 诊断扣分项。 */
  interface ScoreItem {
    /** 异常诊断项名称。 */
    DiagItem: string;
    /** 诊断项分类，取值包括：可用性、可维护性、性能及可靠性。 */
    IssueType: string;
    /** 健康等级，取值包括：信息、提示、告警、严重、致命。 */
    TopSeverity: string;
    /** 该异常诊断项出现次数。 */
    Count: number;
    /** 扣分分数。 */
    ScoreLost: number;
  }

  /** 安全审计日志导出任务信息 */
  interface SecLogExportTaskInfo {
    /** 异步任务Id。 */
    AsyncRequestId?: number;
    /** 任务开始时间。 */
    StartTime?: string;
    /** 任务结束时间。 */
    EndTime?: string;
    /** 任务创建时间。 */
    CreateTime?: string;
    /** 任务状态。 */
    Status?: string;
    /** 任务执行进度。 */
    Progress?: number;
    /** 导出日志开始时间。 */
    LogStartTime?: string;
    /** 导出日志结束时间。 */
    LogEndTime?: string;
    /** 日志文件总大小，单位KB。 */
    TotalSize?: number;
    /** 风险等级列表。0 无风险；1 低风险；2 中风险；3 高风险。 */
    DangerLevels?: number[];
  }

  /** 慢日志来源地址详情。 */
  interface SlowLogHost {
    /** 来源地址。 */
    UserHost: string;
    /** 该来源地址的慢日志数目占总数目的比例，单位%。 */
    Ratio: number;
    /** 该来源地址的慢日志数目。 */
    Count: number;
  }

  /** 慢日志TopSql */
  interface SlowLogTopSqlItem {
    /** sql总锁等待时间 */
    LockTime?: number;
    /** 最大锁等待时间 */
    LockTimeMax?: number;
    /** 最小锁等待时间 */
    LockTimeMin?: number;
    /** 总扫描行数 */
    RowsExamined?: number;
    /** 最大扫描行数 */
    RowsExaminedMax?: number;
    /** 最小扫描行数 */
    RowsExaminedMin?: number;
    /** 总耗时 */
    QueryTime?: number;
    /** 最大执行时间 */
    QueryTimeMax?: number;
    /** 最小执行时间 */
    QueryTimeMin?: number;
    /** 总返回行数 */
    RowsSent?: number;
    /** 最大返回行数 */
    RowsSentMax?: number;
    /** 最小返回行数 */
    RowsSentMin?: number;
    /** 执行次数 */
    ExecTimes?: number;
    /** sql模板 */
    SqlTemplate?: string;
    /** 带参数SQL（随机） */
    SqlText?: string;
    /** 数据库名 */
    Schema?: string;
    /** 总耗时占比 */
    QueryTimeRatio?: number;
    /** sql总锁等待时间占比 */
    LockTimeRatio?: number;
    /** 总扫描行数占比 */
    RowsExaminedRatio?: number;
    /** 总返回行数占比 */
    RowsSentRatio?: number;
    /** 平均执行时间 */
    QueryTimeAvg?: number;
    /** 平均返回行数 */
    RowsSentAvg?: number;
    /** 平均锁等待时间 */
    LockTimeAvg?: number;
    /** 平均扫描行数 */
    RowsExaminedAvg?: number;
    /** SQL模板的MD5值 */
    Md5?: string;
  }

  /** 慢日志来源用户详情。 */
  interface SlowLogUser {
    /** 来源用户名。 */
    UserName?: string;
    /** 该来源用户名的慢日志数目占总数目的比例，单位%。 */
    Ratio?: number;
    /** 该来源用户名的慢日志数目。 */
    Count?: number;
  }

  /** 库表空间统计数据。 */
  interface TableSpaceData {
    /** 表名。 */
    TableName?: string;
    /** 库名。 */
    TableSchema?: string;
    /** 库表的存储引擎。 */
    Engine?: string;
    /** 数据空间（MB）。 */
    DataLength?: number;
    /** 索引空间（MB）。 */
    IndexLength?: number;
    /** 碎片空间（MB）。 */
    DataFree?: number;
    /** 总使用空间（MB）。 */
    TotalLength?: number;
    /** 碎片率（%）。 */
    FragRatio?: number;
    /** 行数。 */
    TableRows?: number;
    /** 表对应的独立物理文件大小（MB）。 */
    PhysicalFileSize?: number;
  }

  /** 库表空间时序数据 */
  interface TableSpaceTimeSeries {
    /** 表名。 */
    TableName?: string;
    /** 库名。 */
    TableSchema?: string;
    /** 库表的存储引擎。 */
    Engine?: string;
    /** 单位时间间隔内的空间指标数据。 */
    SeriesData?: MonitorFloatMetricSeriesData;
  }

  /** 单位时间间隔内的慢日志统计 */
  interface TimeSlice {
    /** 总数 */
    Count?: number;
    /** 统计开始时间 */
    Timestamp?: number;
  }

  /** 用户配置的相关信息，包括邮件配置。 */
  interface UserProfile {
    /** 配置的id。 */
    ProfileId?: string;
    /** 配置类型。 */
    ProfileType?: string;
    /** 配置级别，"User"或"Instance"。 */
    ProfileLevel?: string;
    /** 配置名称。 */
    ProfileName?: string;
    /** 配置详情。 */
    ProfileInfo?: ProfileInfo;
  }

  interface AddUserContactRequest {
    /** 联系人姓名，大小写字母+数字+下划线，最小 2 位最大 60 位的长度， 不能以"_"开头，且联系人名保持唯一。 */
    Name: string;
    /** 邮箱地址，大小写字母、数字及下划线组成， 不能以"_"开头。 */
    ContactInfo: string;
    /** 服务产品类型，固定值："mysql"。 */
    Product: string;
  }

  interface AddUserContactResponse {
    /** 添加成功的联系人id。 */
    Id?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateDBDiagReportTaskRequest {
    /** 实例ID。 */
    InstanceId: string;
    /** 开始时间，如“2020-11-08T14:00:00+08:00”。 */
    StartTime: string;
    /** 结束时间，如“2020-11-09T14:00:00+08:00”。 */
    EndTime: string;
    /** 是否发送邮件: 0 - 否，1 - 是。 */
    SendMailFlag: number;
    /** 接收邮件的联系人ID数组。 */
    ContactPerson?: number[];
    /** 接收邮件的联系组ID数组。 */
    ContactGroup?: number[];
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface CreateDBDiagReportTaskResponse {
    /** 异步任务的请求 ID，可使用此 ID 查询异步任务的执行结果。 */
    AsyncRequestId?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateDBDiagReportUrlRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。示例值：cdb-dctw4edd */
    InstanceId: string;
    /** 健康报告相应的任务ID，可通过[DescribeDBDiagReportTasks](https://cloud.tencent.com/document/product/1130/54873)查询。 */
    AsyncRequestId: number;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface CreateDBDiagReportUrlResponse {
    /** 健康报告浏览地址。 */
    ReportUrl?: string;
    /** 健康报告浏览地址到期时间戳（秒）。 */
    ExpireTime?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateMailProfileRequest {
    /** 邮件配置内容。 */
    ProfileInfo: ProfileInfo;
    /** 配置级别，支持值包括："User" - 用户级别，"Instance" - 实例级别，其中数据库巡检邮件配置为用户级别，定期生成邮件配置为实例级别。 */
    ProfileLevel: string;
    /** 配置名称，需要保持唯一性，数据库巡检邮件配置名称自拟；定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。 */
    ProfileName: string;
    /** 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。 */
    ProfileType: string;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
    Product: string;
    /** 配置绑定的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。当配置级别为"Instance"时需要传入且只能为一个实例；当配置级别为“User”时，此参数不填。 */
    BindInstanceIds?: string[];
  }

  interface CreateMailProfileResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateSchedulerMailProfileRequest {
    /** 取值范围1-7，分别代表周一至周日。 */
    WeekConfiguration: number[];
    /** 邮件配置内容。 */
    ProfileInfo: ProfileInfo;
    /** 配置名称，需要保持唯一性，定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。 */
    ProfileName: string;
    /** 配置订阅的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    BindInstanceId: string;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。 */
    Product: string;
  }

  interface CreateSchedulerMailProfileResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreateSecurityAuditLogExportTaskRequest {
    /** 安全审计组Id。 */
    SecAuditGroupId: string;
    /** 导出日志开始时间，例如2020-12-28 00:00:00。 */
    StartTime: string;
    /** 导出日志结束时间，例如2020-12-28 01:00:00。 */
    EndTime: string;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
    Product: string;
    /** 日志风险等级列表，支持值包括：0 无风险；1 低风险；2 中风险；3 高风险。 */
    DangerLevels?: number[];
  }

  interface CreateSecurityAuditLogExportTaskResponse {
    /** 日志导出任务Id。 */
    AsyncRequestId?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DeleteSecurityAuditLogExportTasksRequest {
    /** 安全审计组Id。 */
    SecAuditGroupId: string;
    /** 日志导出任务Id列表，接口会忽略不存在或已删除的任务Id。 */
    AsyncRequestIds: number[];
    /** 服务产品类型，支持值： "mysql" - 云数据库 MySQL。 */
    Product: string;
  }

  interface DeleteSecurityAuditLogExportTasksResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeAllUserContactRequest {
    /** 服务产品类型，固定值：mysql。 */
    Product: string;
    /** 联系人名数组，支持模糊搜索。 */
    Names?: string[];
  }

  interface DescribeAllUserContactResponse {
    /** 联系人的总数量。 */
    TotalCount?: number;
    /** 联系人的信息。 */
    Contacts?: ContactItem[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeAllUserGroupRequest {
    /** 服务产品类型，固定值：mysql。 */
    Product: string;
    /** 联系组名称数组，支持模糊搜索。 */
    Names?: string[];
  }

  interface DescribeAllUserGroupResponse {
    /** 组总数。 */
    TotalCount?: number;
    /** 组信息。 */
    Groups?: GroupItem[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeDBDiagEventRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** 事件 ID 。通过“获取实例诊断历史[DescribeDBDiagHistory](https://cloud.tencent.com/document/product/1130/39559) ”获取。 */
    EventId?: number;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeDBDiagEventResponse {
    /** 诊断项。 */
    DiagItem?: string;
    /** 诊断类型。支持值包括"高危账号","自增键耗尽","连接性检查","CPU利用率","死锁","全表扫描","高并发/压力请求","预编译语句过多","内存利用率","Metadata lock","磁盘超限","内存超限","只读锁","只读实例剔除","行锁","活跃会话","慢SQL","数据库快照","磁盘空间利用率","执行计划变化","主从切换","Table open cache命中率低","大表","事务未提交","事务导致复制延迟"等。 */
    DiagType?: string;
    /** 事件 ID 。 */
    EventId?: number;
    /** 事件详情。 */
    Explanation?: string;
    /** 概要。 */
    Outline?: string;
    /** 诊断出的问题。 */
    Problem?: string;
    /** 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。 */
    Severity?: number;
    /** 开始时间。格式: "yyyy-MM-dd HH:mm:ss" */
    StartTime?: string;
    /** 建议。 */
    Suggestions?: string;
    /** 保留字段。 */
    Metric?: string;
    /** 结束时间。格式: "yyyy-MM-dd HH:mm:ss" */
    EndTime?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeDBDiagHistoryRequest {
    /** 实例 ID 。 */
    InstanceId: string;
    /** 开始时间，如“2019-09-10 12:13:14”。 */
    StartTime: string;
    /** 结束时间，如“2019-09-11 12:13:14”，结束时间与开始时间的间隔最大可为2天。 */
    EndTime: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeDBDiagHistoryResponse {
    /** 事件描述。 */
    Events?: DiagHistoryEventItem[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeDBDiagReportTasksRequest {
    /** 第一个任务的开始时间，用于范围查询，时间格式如：2019-09-10T12:13:14+08:00。 */
    StartTime?: string;
    /** 最后一个任务的开始时间，用于范围查询，时间格式如：2019-09-10T12:13:14+08:00。 */
    EndTime?: string;
    /** 实例ID数组，用于筛选指定实例的任务列表，可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceIds?: string[];
    /** 任务的触发来源，支持的取值包括："DAILY_INSPECTION" - 实例巡检；"SCHEDULED" - 计划任务；"MANUAL" - 手动触发。 */
    Sources?: string[];
    /** 报告的健康等级，支持的取值包括："HEALTH" - 健康；"SUB_HEALTH" - 亚健康；"RISK" - 危险；"HIGH_RISK" - 高危。 */
    HealthLevels?: string;
    /** 任务的状态，支持的取值包括："created" - 新建；"chosen" - 待执行； "running" - 执行中；"failed" - 失败；"finished" - 已完成。 */
    TaskStatuses?: string;
    /** 偏移量，默认0。 */
    Offset?: number;
    /** 返回数量，默认20。 */
    Limit?: number;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL；"redis" - 云数据库 Redis，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeDBDiagReportTasksResponse {
    /** 任务总数目。 */
    TotalCount?: number;
    /** 任务列表。 */
    Tasks?: HealthReportTask[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeDBSpaceStatusRequest {
    /** 实例 ID 。 */
    InstanceId: string;
    /** 时间段天数，截止日期为当日，默认为7天。 */
    RangeDays?: number;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeDBSpaceStatusResponse {
    /** 磁盘增长量(MB)。 */
    Growth?: number;
    /** 磁盘剩余(MB)。 */
    Remain?: number;
    /** 磁盘总量(MB)。 */
    Total?: number;
    /** 预计可用天数。 */
    AvailableDays?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeDiagDBInstancesRequest {
    /** 是否是DBbrain支持的实例，固定传 true。 */
    IsSupported: boolean;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
    Product: string;
    /** 分页参数，偏移量。 */
    Offset: number;
    /** 分页参数，分页值。 */
    Limit: number;
    /** 根据实例名称条件查询。 */
    InstanceNames?: string[];
    /** 根据实例ID条件查询。 */
    InstanceIds?: string[];
    /** 根据地域条件查询。 */
    Regions?: string[];
  }

  interface DescribeDiagDBInstancesResponse {
    /** 实例总数。 */
    TotalCount?: number;
    /** 全实例巡检状态：0：开启全实例巡检；1：未开启全实例巡检。 */
    DbScanStatus?: number;
    /** 实例相关信息。 */
    Items?: InstanceInfo[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeHealthScoreRequest {
    /** 需要获取健康得分的实例ID。 */
    InstanceId: string;
    /** 获取健康得分的时间。 */
    Time: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，默认为"mysql"。 */
    Product: string;
  }

  interface DescribeHealthScoreResponse {
    /** 健康得分以及异常扣分项。 */
    Data?: HealthScoreInfo;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeMailProfileRequest {
    /** 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。 */
    ProfileType: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
    Product: string;
    /** 分页偏移量。 */
    Offset: number;
    /** 分页单位，最大支持50。 */
    Limit: number;
    /** 根据邮件配置名称查询，定期发送的邮件配置名称遵循："scheduler_"+{instanceId}的规则。 */
    ProfileName?: string;
  }

  interface DescribeMailProfileResponse {
    /** 邮件配置详情。 */
    ProfileList?: UserProfile[];
    /** 邮件模板总数。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeMySqlProcessListRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** 线程的ID，用于筛选线程列表。 */
    ID?: number;
    /** 线程的操作账号名，用于筛选线程列表。 */
    User?: string;
    /** 线程的操作主机地址，用于筛选线程列表。 */
    Host?: string;
    /** 线程的操作数据库，用于筛选线程列表。 */
    DB?: string;
    /** 线程的操作状态，用于筛选线程列表。包含以下值：Sending data，Updating, Opening tables 等 */
    State?: string;
    /** 线程的执行类型，用于筛选线程列表。包含以下值：Sleep，Query ，Connect ，Binlog Dump等 */
    Command?: string;
    /** 线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。 */
    Time?: number;
    /** 线程的操作语句，用于筛选线程列表。 */
    Info?: string;
    /** 返回数量，默认20。 */
    Limit?: number;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL 默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeMySqlProcessListResponse {
    /** 实时线程列表。 */
    ProcessList?: MySqlProcess[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeSecurityAuditLogDownloadUrlsRequest {
    /** 安全审计组Id。 */
    SecAuditGroupId: string;
    /** 异步任务Id。 */
    AsyncRequestId: number;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
    Product: string;
  }

  interface DescribeSecurityAuditLogDownloadUrlsResponse {
    /** 导出结果的COS链接列表。当结果集很大时，可能会切分为多个url下载。 */
    Urls?: string[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeSecurityAuditLogExportTasksRequest {
    /** 安全审计组Id。 */
    SecAuditGroupId: string;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL。 */
    Product: string;
    /** 日志导出任务Id列表。 */
    AsyncRequestIds?: number[];
    /** 偏移量，默认0。 */
    Offset?: number;
    /** 返回数量，默认20。 */
    Limit?: number;
  }

  interface DescribeSecurityAuditLogExportTasksResponse {
    /** 安全审计日志导出任务列表。 */
    Tasks?: SecLogExportTaskInfo[];
    /** 安全审计日志导出任务总数。 */
    TotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeSlowLogTimeSeriesStatsRequest {
    /** 实例 ID 。 */
    InstanceId: string;
    /** 开始时间，如“2019-09-10 12:13:14”。 */
    StartTime: string;
    /** 结束时间，如“2019-09-10 12:13:14”，结束时间与开始时间的间隔最大可为7天。 */
    EndTime: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeSlowLogTimeSeriesStatsResponse {
    /** 柱间单位时间间隔，单位为秒。 */
    Period?: number;
    /** 单位时间间隔内慢日志数量统计。 */
    TimeSeries?: TimeSlice[];
    /** 单位时间间隔内的实例 cpu 利用率监控数据。 */
    SeriesData?: MonitorMetricSeriesData;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeSlowLogTopSqlsRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** 开始时间，如“2019-09-10 12:13:14”。 */
    StartTime: string;
    /** 截止时间，如“2019-09-10 12:13:14”，截止时间与开始时间的间隔最大可为7天。 */
    EndTime: string;
    /** 排序键，目前支持 QueryTime,ExecTimes,RowsSent,LockTime以及RowsExamined 等排序键。其中：QueryTime - 查询耗时 ExecTimes - 执行次数 RowsSent - 返回行数 LockTime - 锁等待时间 RowsExamined - 扫描行数 */
    SortBy?: string;
    /** 排序方式，支持ASC（升序）以及DESC（降序）。 */
    OrderBy?: string;
    /** 返回数量，默认为20，最大值为100。 */
    Limit?: number;
    /** 偏移量，默认为0。 */
    Offset?: number;
    /** 数据库名称数组。 */
    SchemaList?: SchemaItem[];
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeSlowLogTopSqlsResponse {
    /** 符合条件的记录总数。 */
    TotalCount?: number;
    /** 慢日志 top sql 列表 */
    Rows?: SlowLogTopSqlItem[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeSlowLogUserHostStatsRequest {
    /** 实例ID。 */
    InstanceId: string;
    /** 查询范围的开始时间，时间格式如：2019-09-10 12:13:14。 */
    StartTime: string;
    /** 查询范围的结束时间，时间格式如：2019-09-10 12:13:14。 */
    EndTime: string;
    /** 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeSlowLogUserHostStatsResponse {
    /** 来源地址数目。 */
    TotalCount?: number;
    /** 各来源地址的慢日志占比详情列表。 */
    Items?: SlowLogHost[];
    /** 各来源用户名的慢日志占比详情列表。 */
    UserNameItems?: SlowLogUser[];
    /** 来源用户数目。 */
    UserTotalCount?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTopSpaceSchemaTimeSeriesRequest {
    /** 实例ID。 */
    InstanceId: string;
    /** 返回的Top库数量，最大值为100，默认为20。 */
    Limit?: number;
    /** 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。 */
    SortBy?: string;
    /** 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。 */
    StartDate?: string;
    /** 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。 */
    EndDate?: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeTopSpaceSchemaTimeSeriesResponse {
    /** 返回的Top库空间统计信息的时序数据列表。 */
    TopSpaceSchemaTimeSeries?: SchemaSpaceTimeSeries[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTopSpaceSchemasRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** 返回的Top库数量，最大值为100，默认为20。 */
    Limit?: number;
    /** 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。其中：DataLength - 数据长度 IndexLength - 索引长度 TotalLength - 总长度 DataFree - 空闲空间 FragRatio - 碎片率 TableRows - 表行数 PhysicalFileSize - 物理文件大小 */
    SortBy?: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeTopSpaceSchemasResponse {
    /** 返回的Top库空间统计信息列表。 */
    TopSpaceSchemas?: SchemaSpaceData[];
    /** 采集库空间数据的时间戳（秒）。 */
    Timestamp?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTopSpaceTableTimeSeriesRequest {
    /** 实例 ID 。 */
    InstanceId: string;
    /** 返回的Top表数量，最大值为100，默认为20。 */
    Limit?: number;
    /** 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize，默认为 PhysicalFileSize。 */
    SortBy?: string;
    /** 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。 */
    StartDate?: string;
    /** 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。 */
    EndDate?: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeTopSpaceTableTimeSeriesResponse {
    /** 返回的Top表空间统计信息的时序数据列表。 */
    TopSpaceTableTimeSeries?: TableSpaceTimeSeries[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeTopSpaceTablesRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** 返回的Top表数量，最大值为100，默认为20。 */
    Limit?: number;
    /** 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。DataLength - 数据长度 IndexLength - 索引长度 TotalLength - 总长度 DataFree - 空闲空间 FragRatio - 碎片率 TableRows - 表行数 PhysicalFileSize - 物理文件大小 */
    SortBy?: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL，默认为"mysql"。 */
    Product?: string;
  }

  interface DescribeTopSpaceTablesResponse {
    /** 返回的Top表空间统计信息列表。 */
    TopSpaceTables?: TableSpaceData[];
    /** 采集表空间数据的时间戳（秒）。 */
    Timestamp?: number;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeUserSqlAdviceRequest {
    /** 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceId: string;
    /** SQL语句。 */
    SqlText: string;
    /** 库名。 */
    Schema?: string;
  }

  interface DescribeUserSqlAdviceResponse {
    /** SQL优化建议，可解析为JSON数组。 */
    Advices?: string;
    /** SQL优化建议备注，可解析为String数组。 */
    Comments?: string;
    /** SQL语句。 */
    SqlText?: string;
    /** 库名。 */
    Schema?: string;
    /** 相关表的DDL信息，可解析为JSON数组。 */
    Tables?: string;
    /** SQL执行计划，可解析为JSON。 */
    SqlPlan?: string;
    /** SQL优化后的成本节约详情，可解析为JSON。 */
    Cost?: string;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface ModifyDiagDBInstanceConfRequest {
    /** 巡检开关。 */
    InstanceConfs: InstanceConfs;
    /** 生效实例地域，固定为"All"，代表全地域。 */
    Regions: string;
    /** 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL。 */
    Product: string;
    /** 指定更改巡检状态的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。 */
    InstanceIds?: string[];
  }

  interface ModifyDiagDBInstanceConfResponse {
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }
}

/** {@link Dbbrain 数据库智能管家 DBbrain} */
declare interface Dbbrain {
  (): Versions;
  /** 添加联系人信息 {@link AddUserContactRequest} {@link AddUserContactResponse} */
  AddUserContact(data: AddUserContactRequest, config?: AxiosRequestConfig): AxiosPromise<AddUserContactResponse>;
  /** 终止自治任务（单次） {@link CancelDBAutonomyActionRequest} {@link CancelDBAutonomyActionResponse} */
  CancelDBAutonomyAction(data: CancelDBAutonomyActionRequest, config?: AxiosRequestConfig): AxiosPromise<CancelDBAutonomyActionResponse>;
  /** 终止自治事件 {@link CancelDBAutonomyEventRequest} {@link CancelDBAutonomyEventResponse} */
  CancelDBAutonomyEvent(data: CancelDBAutonomyEventRequest, config?: AxiosRequestConfig): AxiosPromise<CancelDBAutonomyEventResponse>;
  /** 终止中断会话任务 {@link CancelKillTaskRequest} {@link CancelKillTaskResponse} */
  CancelKillTask(data: CancelKillTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CancelKillTaskResponse>;
  /** 终止大Key任务 {@link CancelRedisBigKeyAnalysisTasksRequest} {@link CancelRedisBigKeyAnalysisTasksResponse} */
  CancelRedisBigKeyAnalysisTasks(data: CancelRedisBigKeyAnalysisTasksRequest, config?: AxiosRequestConfig): AxiosPromise<CancelRedisBigKeyAnalysisTasksResponse>;
  /** 关闭数据审计 {@link CloseAuditServiceRequest} {@link CloseAuditServiceResponse} */
  CloseAuditService(data: CloseAuditServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CloseAuditServiceResponse>;
  /** 创建审计日志文件 {@link CreateAuditLogFileRequest} {@link CreateAuditLogFileResponse} */
  CreateAuditLogFile(data: CreateAuditLogFileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAuditLogFileResponse>;
  /** 创建健康报告生成任务 {@link CreateDBDiagReportTaskRequest} {@link CreateDBDiagReportTaskResponse} */
  CreateDBDiagReportTask(data: CreateDBDiagReportTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDBDiagReportTaskResponse>;
  /** 创建健康报告浏览地址 {@link CreateDBDiagReportUrlRequest} {@link CreateDBDiagReportUrlResponse} */
  CreateDBDiagReportUrl(data: CreateDBDiagReportUrlRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDBDiagReportUrlResponse>;
  /** 批量创建健康报告下载链接 {@link CreateDBDiagReportUrlsRequest} {@link CreateDBDiagReportUrlsResponse} */
  CreateDBDiagReportUrls(data: CreateDBDiagReportUrlsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDBDiagReportUrlsResponse>;
  /** 创建忽略诊断项 {@link CreateIgnoreDiagRecordRequest} {@link CreateIgnoreDiagRecordResponse} */
  CreateIgnoreDiagRecord(data: CreateIgnoreDiagRecordRequest, config?: AxiosRequestConfig): AxiosPromise<CreateIgnoreDiagRecordResponse>;
  /** 创建中断会话的任务 {@link CreateKillTaskRequest} {@link CreateKillTaskResponse} */
  CreateKillTask(data: CreateKillTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateKillTaskResponse>;
  /** 创建邮件配置 {@link CreateMailProfileRequest} {@link CreateMailProfileResponse} */
  CreateMailProfile(data: CreateMailProfileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMailProfileResponse>;
  /** 创建MongoDB中断会话的任务 {@link CreateMongoDBKillTaskRequest} {@link CreateMongoDBKillTaskResponse} */
  CreateMongoDBKillTask(data: CreateMongoDBKillTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMongoDBKillTaskResponse>;
  /** 创建中止代理节点会话的任务 {@link CreateProxySessionKillTaskRequest} {@link CreateProxySessionKillTaskResponse} */
  CreateProxySessionKillTask(data: CreateProxySessionKillTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProxySessionKillTaskResponse>;
  /** 创建redis实例即时大key分析任务 {@link CreateRedisBigKeyAnalysisTaskRequest} {@link CreateRedisBigKeyAnalysisTaskResponse} */
  CreateRedisBigKeyAnalysisTask(data: CreateRedisBigKeyAnalysisTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRedisBigKeyAnalysisTaskResponse>;
  /** 创建定期生成的邮件发送配置 {@link CreateSchedulerMailProfileRequest} {@link CreateSchedulerMailProfileResponse} */
  CreateSchedulerMailProfile(data: CreateSchedulerMailProfileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSchedulerMailProfileResponse>;
  /** 创建安全审计日志导出任务 {@link CreateSecurityAuditLogExportTaskRequest} {@link CreateSecurityAuditLogExportTaskResponse} */
  CreateSecurityAuditLogExportTask(data: CreateSecurityAuditLogExportTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityAuditLogExportTaskResponse>;
  /** 创建实例SQL限流任务 {@link CreateSqlFilterRequest} {@link CreateSqlFilterResponse} */
  CreateSqlFilter(data: CreateSqlFilterRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSqlFilterResponse>;
  /** 创建表空间数据刷新任务V2 {@link CreateTableSpaceDataRefreshTaskV2Request} {@link CreateTableSpaceDataRefreshTaskV2Response} */
  CreateTableSpaceDataRefreshTaskV2(data: CreateTableSpaceDataRefreshTaskV2Request, config?: AxiosRequestConfig): AxiosPromise<CreateTableSpaceDataRefreshTaskV2Response>;
  /** 开启自治功能 {@link CreateUserAutonomyProfileRequest} {@link CreateUserAutonomyProfileResponse} */
  CreateUserAutonomyProfile(data: CreateUserAutonomyProfileRequest, config?: AxiosRequestConfig): AxiosPromise<CreateUserAutonomyProfileResponse>;
  /** 删除审计日志文件 {@link DeleteAuditLogFileRequest} {@link DeleteAuditLogFileResponse} */
  DeleteAuditLogFile(data: DeleteAuditLogFileRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAuditLogFileResponse>;
  /** 删除健康报告生成任务 {@link DeleteDBDiagReportTasksRequest} {@link DeleteDBDiagReportTasksResponse} */
  DeleteDBDiagReportTasks(data: DeleteDBDiagReportTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDBDiagReportTasksResponse>;
  /** 删除redis实例大key分析任务 {@link DeleteRedisBigKeyAnalysisTasksRequest} {@link DeleteRedisBigKeyAnalysisTasksResponse} */
  DeleteRedisBigKeyAnalysisTasks(data: DeleteRedisBigKeyAnalysisTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRedisBigKeyAnalysisTasksResponse>;
  /** 删除安全审计日志导出任务 {@link DeleteSecurityAuditLogExportTasksRequest} {@link DeleteSecurityAuditLogExportTasksResponse} */
  DeleteSecurityAuditLogExportTasks(data: DeleteSecurityAuditLogExportTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityAuditLogExportTasksResponse>;
  /** 删除实例SQL限流任务 {@link DeleteSqlFiltersRequest} {@link DeleteSqlFiltersResponse} */
  DeleteSqlFilters(data: DeleteSqlFiltersRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSqlFiltersResponse>;
  /** 通知模板查询 {@link DescribeAlarmTemplateRequest} {@link DescribeAlarmTemplateResponse} */
  DescribeAlarmTemplate(data: DescribeAlarmTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAlarmTemplateResponse>;
  /** 获取邮件发送中联系人信息 {@link DescribeAllUserContactRequest} {@link DescribeAllUserContactResponse} */
  DescribeAllUserContact(data: DescribeAllUserContactRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAllUserContactResponse>;
  /** 获取邮件发送中联系组信息 {@link DescribeAllUserGroupRequest} {@link DescribeAllUserGroupResponse} */
  DescribeAllUserGroup(data: DescribeAllUserGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAllUserGroupResponse>;
  /** 查询实例列表 {@link DescribeAuditInstanceListRequest} {@link DescribeAuditInstanceListResponse} */
  DescribeAuditInstanceList(data: DescribeAuditInstanceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAuditInstanceListResponse>;
  /** 查询审计日志文件 {@link DescribeAuditLogFilesRequest} {@link DescribeAuditLogFilesResponse} */
  DescribeAuditLogFiles(data: DescribeAuditLogFilesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAuditLogFilesResponse>;
  /** 查询SQL Server指定MonitorLoop或BlockingTime下的锁阻塞树 {@link DescribeBlockingLockTreeRequest} {@link DescribeBlockingLockTreeResponse} */
  DescribeBlockingLockTree(data: DescribeBlockingLockTreeRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBlockingLockTreeResponse>;
  /** 查询SQL Server阻塞日志扁平明细列表 {@link DescribeBlockingLogsRequest} {@link DescribeBlockingLogsResponse} */
  DescribeBlockingLogs(data: DescribeBlockingLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBlockingLogsResponse>;
  /** 查询SQL Server阻塞趋势时序 {@link DescribeBlockingTrendRequest} {@link DescribeBlockingTrendResponse} */
  DescribeBlockingTrend(data: DescribeBlockingTrendRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBlockingTrendResponse>;
  /** 获取审计日志TOP SQL模板列表 {@link DescribeDBAuditLogTopSqlsRequest} {@link DescribeDBAuditLogTopSqlsResponse} */
  DescribeDBAuditLogTopSqls(data: DescribeDBAuditLogTopSqlsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBAuditLogTopSqlsResponse>;
  /** 获取数据库审计日志 {@link DescribeDBAuditLogsRequest} {@link DescribeDBAuditLogsResponse} */
  DescribeDBAuditLogs(data: DescribeDBAuditLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBAuditLogsResponse>;
  /** 查询自治事件任务详情 {@link DescribeDBAutonomyActionRequest} {@link DescribeDBAutonomyActionResponse} */
  DescribeDBAutonomyAction(data: DescribeDBAutonomyActionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBAutonomyActionResponse>;
  /** 查询自治事件任务列表 {@link DescribeDBAutonomyActionsRequest} {@link DescribeDBAutonomyActionsResponse} */
  DescribeDBAutonomyActions(data: DescribeDBAutonomyActionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBAutonomyActionsResponse>;
  /** 查询自治事件列表 {@link DescribeDBAutonomyEventsRequest} {@link DescribeDBAutonomyEventsResponse} */
  DescribeDBAutonomyEvents(data: DescribeDBAutonomyEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBAutonomyEventsResponse>;
  /** 获取诊断事件详情 {@link DescribeDBDiagEventRequest} {@link DescribeDBDiagEventResponse} */
  DescribeDBDiagEvent(data: DescribeDBDiagEventRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBDiagEventResponse>;
  /** 获取诊断事件列表 {@link DescribeDBDiagEventsRequest} {@link DescribeDBDiagEventsResponse} */
  DescribeDBDiagEvents(data: DescribeDBDiagEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBDiagEventsResponse>;
  /** 获取实例诊断历史 {@link DescribeDBDiagHistoryRequest} {@link DescribeDBDiagHistoryResponse} */
  DescribeDBDiagHistory(data: DescribeDBDiagHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBDiagHistoryResponse>;
  /** 查询健康诊断报告内容 {@link DescribeDBDiagReportContentRequest} {@link DescribeDBDiagReportContentResponse} */
  DescribeDBDiagReportContent(data: DescribeDBDiagReportContentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBDiagReportContentResponse>;
  /** 查询健康报告生成任务列表 {@link DescribeDBDiagReportTasksRequest} {@link DescribeDBDiagReportTasksResponse} */
  DescribeDBDiagReportTasks(data?: DescribeDBDiagReportTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBDiagReportTasksResponse>;
  /** 查询数据库实例信息（支持批量多数据库实例类型查询） {@link DescribeDBInstancesRequest} {@link DescribeDBInstancesResponse} */
  DescribeDBInstances(data: DescribeDBInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBInstancesResponse>;
  /** 获取性能趋势 {@link DescribeDBPerfTimeSeriesRequest} {@link DescribeDBPerfTimeSeriesResponse} */
  DescribeDBPerfTimeSeries(data: DescribeDBPerfTimeSeriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBPerfTimeSeriesResponse>;
  /** 获取指定时间段内的实例空间使用概览 {@link DescribeDBSpaceStatusRequest} {@link DescribeDBSpaceStatusResponse} */
  DescribeDBSpaceStatus(data: DescribeDBSpaceStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDBSpaceStatusResponse>;
  /** 查询数据库自治功能状态 {@link DescribeDatabaseAutonomyStatusRequest} {@link DescribeDatabaseAutonomyStatusResponse} */
  DescribeDatabaseAutonomyStatus(data: DescribeDatabaseAutonomyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseAutonomyStatusResponse>;
  /** 查询数据库表信息V2 {@link DescribeDatabaseObjectV2Request} {@link DescribeDatabaseObjectV2Response} */
  DescribeDatabaseObjectV2(data: DescribeDatabaseObjectV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeDatabaseObjectV2Response>;
  /** 查询死锁日志 {@link DescribeDeadLockLogsRequest} {@link DescribeDeadLockLogsResponse} */
  DescribeDeadLockLogs(data: DescribeDeadLockLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeadLockLogsResponse>;
  /** 获取实例信息列表 {@link DescribeDiagDBInstancesRequest} {@link DescribeDiagDBInstancesResponse} */
  DescribeDiagDBInstances(data: DescribeDiagDBInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDiagDBInstancesResponse>;
  /** 获取健康得分 {@link DescribeHealthScoreRequest} {@link DescribeHealthScoreResponse} */
  DescribeHealthScore(data: DescribeHealthScoreRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHealthScoreResponse>;
  /** 获取实例健康得分趋势 {@link DescribeHealthScoreTimeSeriesRequest} {@link DescribeHealthScoreTimeSeriesResponse} */
  DescribeHealthScoreTimeSeries(data: DescribeHealthScoreTimeSeriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHealthScoreTimeSeriesResponse>;
  /** 慢查模板概览 {@link DescribeIndexRecommendAggregationSlowLogsRequest} {@link DescribeIndexRecommendAggregationSlowLogsResponse} */
  DescribeIndexRecommendAggregationSlowLogs(data: DescribeIndexRecommendAggregationSlowLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIndexRecommendAggregationSlowLogsResponse>;
  /** 查询实例的索引推荐信息 {@link DescribeIndexRecommendInfoRequest} {@link DescribeIndexRecommendInfoResponse} */
  DescribeIndexRecommendInfo(data: DescribeIndexRecommendInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIndexRecommendInfoResponse>;
  /** 查询接口加密公钥 {@link DescribeInterfaceEncryptKeyV2Request} {@link DescribeInterfaceEncryptKeyV2Response} */
  DescribeInterfaceEncryptKeyV2(data?: DescribeInterfaceEncryptKeyV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeInterfaceEncryptKeyV2Response>;
  /** 获取邮件配置 {@link DescribeMailProfileRequest} {@link DescribeMailProfileResponse} */
  DescribeMailProfile(data: DescribeMailProfileRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMailProfileResponse>;
  /** 获取Redis Proxy 指标 {@link DescribeMetricTopProxiesRequest} {@link DescribeMetricTopProxiesResponse} */
  DescribeMetricTopProxies(data: DescribeMetricTopProxiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMetricTopProxiesResponse>;
  /** 查询MongoDB实时会话列表 {@link DescribeMongoDBProcessListRequest} {@link DescribeMongoDBProcessListResponse} */
  DescribeMongoDBProcessList(data: DescribeMongoDBProcessListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMongoDBProcessListResponse>;
  /** 查询实时线程列表 {@link DescribeMySqlProcessListRequest} {@link DescribeMySqlProcessListResponse} */
  DescribeMySqlProcessList(data: DescribeMySqlProcessListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMySqlProcessListResponse>;
  /** 查询实例无主键表 {@link DescribeNoPrimaryKeyTablesRequest} {@link DescribeNoPrimaryKeyTablesResponse} */
  DescribeNoPrimaryKeyTables(data: DescribeNoPrimaryKeyTablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeNoPrimaryKeyTablesResponse>;
  /** 查询实时会话列表接口 {@link DescribeProcessListV2Request} {@link DescribeProcessListV2Response} */
  DescribeProcessListV2(data: DescribeProcessListV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeProcessListV2Response>;
  /** 获取单个proxy实时会话统计详情 {@link DescribeProxyProcessStatisticsRequest} {@link DescribeProxyProcessStatisticsResponse} */
  DescribeProxyProcessStatistics(data: DescribeProxyProcessStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProxyProcessStatisticsResponse>;
  /** 查询代理节点 kill 会话任务执行状态 {@link DescribeProxySessionKillTasksRequest} {@link DescribeProxySessionKillTasksResponse} */
  DescribeProxySessionKillTasks(data: DescribeProxySessionKillTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProxySessionKillTasksResponse>;
  /** 查询redis大key分析任务列表 {@link DescribeRedisBigKeyAnalysisTasksRequest} {@link DescribeRedisBigKeyAnalysisTasksResponse} */
  DescribeRedisBigKeyAnalysisTasks(data: DescribeRedisBigKeyAnalysisTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisBigKeyAnalysisTasksResponse>;
  /** 查询命令延迟趋势 {@link DescribeRedisCmdPerfTimeSeriesRequest} {@link DescribeRedisCmdPerfTimeSeriesResponse} */
  DescribeRedisCmdPerfTimeSeries(data: DescribeRedisCmdPerfTimeSeriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisCmdPerfTimeSeriesResponse>;
  /** 查询命令延迟分布 {@link DescribeRedisCommandCostStatisticsRequest} {@link DescribeRedisCommandCostStatisticsResponse} */
  DescribeRedisCommandCostStatistics(data: DescribeRedisCommandCostStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisCommandCostStatisticsResponse>;
  /** 查询访问命令统计 {@link DescribeRedisCommandOverviewRequest} {@link DescribeRedisCommandOverviewResponse} */
  DescribeRedisCommandOverview(data: DescribeRedisCommandOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisCommandOverviewResponse>;
  /** 获取Redis实例proxy实时会话详情 {@link DescribeRedisProcessListRequest} {@link DescribeRedisProcessListResponse} */
  DescribeRedisProcessList(data: DescribeRedisProcessListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisProcessListResponse>;
  /** 获取redis慢SQL模板列表 {@link DescribeRedisSlowLogTopSqlsRequest} {@link DescribeRedisSlowLogTopSqlsResponse} */
  DescribeRedisSlowLogTopSqls(data: DescribeRedisSlowLogTopSqlsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisSlowLogTopSqlsResponse>;
  /** 查询redis实例大key列表 {@link DescribeRedisTopBigKeysRequest} {@link DescribeRedisTopBigKeysResponse} */
  DescribeRedisTopBigKeys(data: DescribeRedisTopBigKeysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisTopBigKeysResponse>;
  /** 查询访问命令Cost TopN {@link DescribeRedisTopCostCommandsRequest} {@link DescribeRedisTopCostCommandsResponse} */
  DescribeRedisTopCostCommands(data: DescribeRedisTopCostCommandsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisTopCostCommandsResponse>;
  /** 获取redis top热key {@link DescribeRedisTopHotKeysRequest} {@link DescribeRedisTopHotKeysResponse} */
  DescribeRedisTopHotKeys(data: DescribeRedisTopHotKeysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisTopHotKeysResponse>;
  /** 查询redis实例top key前缀列表 {@link DescribeRedisTopKeyPrefixListRequest} {@link DescribeRedisTopKeyPrefixListResponse} */
  DescribeRedisTopKeyPrefixList(data: DescribeRedisTopKeyPrefixListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisTopKeyPrefixListResponse>;
  /** 查询redis全量key统计分布 {@link DescribeRedisUnExpiredKeyStatisticsRequest} {@link DescribeRedisUnExpiredKeyStatisticsResponse} */
  DescribeRedisUnExpiredKeyStatistics(data: DescribeRedisUnExpiredKeyStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRedisUnExpiredKeyStatisticsResponse>;
  /** 查询安全审计日志导出文件下载链接 {@link DescribeSecurityAuditLogDownloadUrlsRequest} {@link DescribeSecurityAuditLogDownloadUrlsResponse} */
  DescribeSecurityAuditLogDownloadUrls(data: DescribeSecurityAuditLogDownloadUrlsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityAuditLogDownloadUrlsResponse>;
  /** 查询安全审计日志导出任务列表 {@link DescribeSecurityAuditLogExportTasksRequest} {@link DescribeSecurityAuditLogExportTasksResponse} */
  DescribeSecurityAuditLogExportTasks(data: DescribeSecurityAuditLogExportTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityAuditLogExportTasksResponse>;
  /** 获取慢日志分段耗时统计 {@link DescribeSlowLogQueryTimeStatsRequest} {@link DescribeSlowLogQueryTimeStatsResponse} */
  DescribeSlowLogQueryTimeStats(data: DescribeSlowLogQueryTimeStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSlowLogQueryTimeStatsResponse>;
  /** 获取慢日志统计柱状图 {@link DescribeSlowLogTimeSeriesStatsRequest} {@link DescribeSlowLogTimeSeriesStatsResponse} */
  DescribeSlowLogTimeSeriesStats(data: DescribeSlowLogTimeSeriesStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSlowLogTimeSeriesStatsResponse>;
  /** 获取慢SQL模板列表 {@link DescribeSlowLogTopSqlsRequest} {@link DescribeSlowLogTopSqlsResponse} */
  DescribeSlowLogTopSqls(data: DescribeSlowLogTopSqlsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSlowLogTopSqlsResponse>;
  /** 获取慢日志来源地址统计分布图 {@link DescribeSlowLogUserHostStatsRequest} {@link DescribeSlowLogUserHostStatsResponse} */
  DescribeSlowLogUserHostStats(data: DescribeSlowLogUserHostStatsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSlowLogUserHostStatsResponse>;
  /** 获取SQL模板在指定时间段内的详细信息 {@link DescribeSlowLogsRequest} {@link DescribeSlowLogsResponse} */
  DescribeSlowLogs(data: DescribeSlowLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSlowLogsResponse>;
  /** 查询 SQL 执行计划V2 {@link DescribeSqlExplainV2Request} {@link DescribeSqlExplainV2Response} */
  DescribeSqlExplainV2(data: DescribeSqlExplainV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeSqlExplainV2Response>;
  /** 查询实例SQL限流任务列表 {@link DescribeSqlFiltersRequest} {@link DescribeSqlFiltersResponse} */
  DescribeSqlFilters(data: DescribeSqlFiltersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSqlFiltersResponse>;
  /** 查询SQL模板 {@link DescribeSqlTemplateRequest} {@link DescribeSqlTemplateResponse} */
  DescribeSqlTemplate(data: DescribeSqlTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSqlTemplateResponse>;
  /** 查询表空间数据刷新任务V2 {@link DescribeTableSpaceDataRefreshTasksV2Request} {@link DescribeTableSpaceDataRefreshTasksV2Response} */
  DescribeTableSpaceDataRefreshTasksV2(data: DescribeTableSpaceDataRefreshTasksV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeTableSpaceDataRefreshTasksV2Response>;
  /** 查询单表（单集合）空间明细（融合接口） {@link DescribeTableSpaceDataV2Request} {@link DescribeTableSpaceDataV2Response} */
  DescribeTableSpaceDataV2(data: DescribeTableSpaceDataV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeTableSpaceDataV2Response>;
  /** 获取Top库在指定时间段内的每日空间统计信息 {@link DescribeTopSpaceSchemaTimeSeriesRequest} {@link DescribeTopSpaceSchemaTimeSeriesResponse} */
  DescribeTopSpaceSchemaTimeSeries(data: DescribeTopSpaceSchemaTimeSeriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceSchemaTimeSeriesResponse>;
  /** 获取Top库的空间统计信息 {@link DescribeTopSpaceSchemasRequest} {@link DescribeTopSpaceSchemasResponse} */
  DescribeTopSpaceSchemas(data: DescribeTopSpaceSchemasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceSchemasResponse>;
  /** 查询库级空间 Top 对象接口 {@link DescribeTopSpaceSchemasV2Request} {@link DescribeTopSpaceSchemasV2Response} */
  DescribeTopSpaceSchemasV2(data: DescribeTopSpaceSchemasV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceSchemasV2Response>;
  /** 获取Top表在指定时间段内的每日空间统计信息 {@link DescribeTopSpaceTableTimeSeriesRequest} {@link DescribeTopSpaceTableTimeSeriesResponse} */
  DescribeTopSpaceTableTimeSeries(data: DescribeTopSpaceTableTimeSeriesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceTableTimeSeriesResponse>;
  /** 获取Top表的空间统计信息 {@link DescribeTopSpaceTablesRequest} {@link DescribeTopSpaceTablesResponse} */
  DescribeTopSpaceTables(data: DescribeTopSpaceTablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceTablesResponse>;
  /** 查询表级空间 Top 对象（融合接口） {@link DescribeTopSpaceTablesV2Request} {@link DescribeTopSpaceTablesV2Response} */
  DescribeTopSpaceTablesV2(data: DescribeTopSpaceTablesV2Request, config?: AxiosRequestConfig): AxiosPromise<DescribeTopSpaceTablesV2Response>;
  /** 查询自治功能配置 {@link DescribeUserAutonomyProfileRequest} {@link DescribeUserAutonomyProfileResponse} */
  DescribeUserAutonomyProfile(data: DescribeUserAutonomyProfileRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserAutonomyProfileResponse>;
  /** 获取SQL优化建议 {@link DescribeUserSqlAdviceRequest} {@link DescribeUserSqlAdviceResponse} */
  DescribeUserSqlAdvice(data: DescribeUserSqlAdviceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUserSqlAdviceResponse>;
  /** 中断MySql会话线程 {@link KillMySqlThreadsRequest} {@link KillMySqlThreadsResponse} */
  KillMySqlThreads(data: KillMySqlThreadsRequest, config?: AxiosRequestConfig): AxiosPromise<KillMySqlThreadsResponse>;
  /** 修改告警策略 {@link ModifyAlarmPolicyRequest} {@link ModifyAlarmPolicyResponse} */
  ModifyAlarmPolicy(data: ModifyAlarmPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAlarmPolicyResponse>;
  /** 修改审计配置 {@link ModifyAuditServiceRequest} {@link ModifyAuditServiceResponse} */
  ModifyAuditService(data: ModifyAuditServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAuditServiceResponse>;
  /** 修改实例巡检开关状态 {@link ModifyDiagDBInstanceConfRequest} {@link ModifyDiagDBInstanceConfResponse} */
  ModifyDiagDBInstanceConf(data: ModifyDiagDBInstanceConfRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDiagDBInstanceConfResponse>;
  /** 更改实例限流任务状态 {@link ModifySqlFiltersRequest} {@link ModifySqlFiltersResponse} */
  ModifySqlFilters(data: ModifySqlFiltersRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySqlFiltersResponse>;
  /** 修改自治功能（实例级） {@link ModifyUserAutonomyProfileRequest} {@link ModifyUserAutonomyProfileResponse} */
  ModifyUserAutonomyProfile(data: ModifyUserAutonomyProfileRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserAutonomyProfileResponse>;
  /** 开通数据库审计 {@link OpenAuditServiceRequest} {@link OpenAuditServiceResponse} */
  OpenAuditService(data: OpenAuditServiceRequest, config?: AxiosRequestConfig): AxiosPromise<OpenAuditServiceResponse>;
  /** 更新Agent状态 {@link UpdateAgentSwitchRequest} {@link UpdateAgentSwitchResponse} */
  UpdateAgentSwitch(data: UpdateAgentSwitchRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateAgentSwitchResponse>;
  /** 设置数据库自治功能状态 {@link UpdateDatabaseAutonomyStatusRequest} {@link UpdateDatabaseAutonomyStatusResponse} */
  UpdateDatabaseAutonomyStatus(data: UpdateDatabaseAutonomyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDatabaseAutonomyStatusResponse>;
  /** 更新Agent实例状态 {@link UpdateMonitorSwitchRequest} {@link UpdateMonitorSwitchResponse} */
  UpdateMonitorSwitch(data: UpdateMonitorSwitchRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateMonitorSwitchResponse>;
  /** 验证用户数据库账号权限 {@link VerifyUserAccountRequest} {@link VerifyUserAccountResponse} */
  VerifyUserAccount(data: VerifyUserAccountRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyUserAccountResponse>;
  /** 添加联系人信息 {@link V20191016.AddUserContactRequest} {@link V20191016.AddUserContactResponse} */
  AddUserContact(data: V20191016.AddUserContactRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.AddUserContactResponse>;
  /** 创建健康报告生成任务 {@link V20191016.CreateDBDiagReportTaskRequest} {@link V20191016.CreateDBDiagReportTaskResponse} */
  CreateDBDiagReportTask(data: V20191016.CreateDBDiagReportTaskRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.CreateDBDiagReportTaskResponse>;
  /** 创建健康报告浏览地址 {@link V20191016.CreateDBDiagReportUrlRequest} {@link V20191016.CreateDBDiagReportUrlResponse} */
  CreateDBDiagReportUrl(data: V20191016.CreateDBDiagReportUrlRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.CreateDBDiagReportUrlResponse>;
  /** 创建邮件配置 {@link V20191016.CreateMailProfileRequest} {@link V20191016.CreateMailProfileResponse} */
  CreateMailProfile(data: V20191016.CreateMailProfileRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.CreateMailProfileResponse>;
  /** 创建定期生成的邮件发送配置 {@link V20191016.CreateSchedulerMailProfileRequest} {@link V20191016.CreateSchedulerMailProfileResponse} */
  CreateSchedulerMailProfile(data: V20191016.CreateSchedulerMailProfileRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.CreateSchedulerMailProfileResponse>;
  /** 创建安全审计日志导出任务 {@link V20191016.CreateSecurityAuditLogExportTaskRequest} {@link V20191016.CreateSecurityAuditLogExportTaskResponse} */
  CreateSecurityAuditLogExportTask(data: V20191016.CreateSecurityAuditLogExportTaskRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.CreateSecurityAuditLogExportTaskResponse>;
  /** 删除安全审计日志导出任务 {@link V20191016.DeleteSecurityAuditLogExportTasksRequest} {@link V20191016.DeleteSecurityAuditLogExportTasksResponse} */
  DeleteSecurityAuditLogExportTasks(data: V20191016.DeleteSecurityAuditLogExportTasksRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DeleteSecurityAuditLogExportTasksResponse>;
  /** 获取邮件发送中联系人信息 {@link V20191016.DescribeAllUserContactRequest} {@link V20191016.DescribeAllUserContactResponse} */
  DescribeAllUserContact(data: V20191016.DescribeAllUserContactRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeAllUserContactResponse>;
  /** 获取邮件发送中联系组信息 {@link V20191016.DescribeAllUserGroupRequest} {@link V20191016.DescribeAllUserGroupResponse} */
  DescribeAllUserGroup(data: V20191016.DescribeAllUserGroupRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeAllUserGroupResponse>;
  /** 获取诊断事件详情 {@link V20191016.DescribeDBDiagEventRequest} {@link V20191016.DescribeDBDiagEventResponse} */
  DescribeDBDiagEvent(data: V20191016.DescribeDBDiagEventRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeDBDiagEventResponse>;
  /** 获取实例诊断历史 {@link V20191016.DescribeDBDiagHistoryRequest} {@link V20191016.DescribeDBDiagHistoryResponse} */
  DescribeDBDiagHistory(data: V20191016.DescribeDBDiagHistoryRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeDBDiagHistoryResponse>;
  /** 查询健康报告生成任务列表 {@link V20191016.DescribeDBDiagReportTasksRequest} {@link V20191016.DescribeDBDiagReportTasksResponse} */
  DescribeDBDiagReportTasks(data: V20191016.DescribeDBDiagReportTasksRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeDBDiagReportTasksResponse>;
  /** 获取指定时间段内的实例空间使用概览 {@link V20191016.DescribeDBSpaceStatusRequest} {@link V20191016.DescribeDBSpaceStatusResponse} */
  DescribeDBSpaceStatus(data: V20191016.DescribeDBSpaceStatusRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeDBSpaceStatusResponse>;
  /** 获取实例信息列表 {@link V20191016.DescribeDiagDBInstancesRequest} {@link V20191016.DescribeDiagDBInstancesResponse} */
  DescribeDiagDBInstances(data: V20191016.DescribeDiagDBInstancesRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeDiagDBInstancesResponse>;
  /** 获取健康得分 {@link V20191016.DescribeHealthScoreRequest} {@link V20191016.DescribeHealthScoreResponse} */
  DescribeHealthScore(data: V20191016.DescribeHealthScoreRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeHealthScoreResponse>;
  /** 获取邮件配置 {@link V20191016.DescribeMailProfileRequest} {@link V20191016.DescribeMailProfileResponse} */
  DescribeMailProfile(data: V20191016.DescribeMailProfileRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeMailProfileResponse>;
  /** 查询实时线程列表 {@link V20191016.DescribeMySqlProcessListRequest} {@link V20191016.DescribeMySqlProcessListResponse} */
  DescribeMySqlProcessList(data: V20191016.DescribeMySqlProcessListRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeMySqlProcessListResponse>;
  /** 查询安全审计日志导出文件下载链接 {@link V20191016.DescribeSecurityAuditLogDownloadUrlsRequest} {@link V20191016.DescribeSecurityAuditLogDownloadUrlsResponse} */
  DescribeSecurityAuditLogDownloadUrls(data: V20191016.DescribeSecurityAuditLogDownloadUrlsRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeSecurityAuditLogDownloadUrlsResponse>;
  /** 查询安全审计日志导出任务列表 {@link V20191016.DescribeSecurityAuditLogExportTasksRequest} {@link V20191016.DescribeSecurityAuditLogExportTasksResponse} */
  DescribeSecurityAuditLogExportTasks(data: V20191016.DescribeSecurityAuditLogExportTasksRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeSecurityAuditLogExportTasksResponse>;
  /** 获取慢日志统计柱状图 {@link V20191016.DescribeSlowLogTimeSeriesStatsRequest} {@link V20191016.DescribeSlowLogTimeSeriesStatsResponse} */
  DescribeSlowLogTimeSeriesStats(data: V20191016.DescribeSlowLogTimeSeriesStatsRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeSlowLogTimeSeriesStatsResponse>;
  /** 按照Sql模板查询指定时间段内的慢日志统计结果 {@link V20191016.DescribeSlowLogTopSqlsRequest} {@link V20191016.DescribeSlowLogTopSqlsResponse} */
  DescribeSlowLogTopSqls(data: V20191016.DescribeSlowLogTopSqlsRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeSlowLogTopSqlsResponse>;
  /** 获取慢日志来源地址统计分布图 {@link V20191016.DescribeSlowLogUserHostStatsRequest} {@link V20191016.DescribeSlowLogUserHostStatsResponse} */
  DescribeSlowLogUserHostStats(data: V20191016.DescribeSlowLogUserHostStatsRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeSlowLogUserHostStatsResponse>;
  /** 获取Top库在指定时间段内的每日空间统计信息 {@link V20191016.DescribeTopSpaceSchemaTimeSeriesRequest} {@link V20191016.DescribeTopSpaceSchemaTimeSeriesResponse} */
  DescribeTopSpaceSchemaTimeSeries(data: V20191016.DescribeTopSpaceSchemaTimeSeriesRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeTopSpaceSchemaTimeSeriesResponse>;
  /** 获取Top库的空间统计信息 {@link V20191016.DescribeTopSpaceSchemasRequest} {@link V20191016.DescribeTopSpaceSchemasResponse} */
  DescribeTopSpaceSchemas(data: V20191016.DescribeTopSpaceSchemasRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeTopSpaceSchemasResponse>;
  /** 获取Top表在指定时间段内的每日空间统计信息 {@link V20191016.DescribeTopSpaceTableTimeSeriesRequest} {@link V20191016.DescribeTopSpaceTableTimeSeriesResponse} */
  DescribeTopSpaceTableTimeSeries(data: V20191016.DescribeTopSpaceTableTimeSeriesRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeTopSpaceTableTimeSeriesResponse>;
  /** 获取Top表的空间统计信息 {@link V20191016.DescribeTopSpaceTablesRequest} {@link V20191016.DescribeTopSpaceTablesResponse} */
  DescribeTopSpaceTables(data: V20191016.DescribeTopSpaceTablesRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeTopSpaceTablesResponse>;
  /** 获取SQL优化建议 {@link V20191016.DescribeUserSqlAdviceRequest} {@link V20191016.DescribeUserSqlAdviceResponse} */
  DescribeUserSqlAdvice(data: V20191016.DescribeUserSqlAdviceRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.DescribeUserSqlAdviceResponse>;
  /** 修改实例巡检开关状态 {@link V20191016.ModifyDiagDBInstanceConfRequest} {@link V20191016.ModifyDiagDBInstanceConfResponse} */
  ModifyDiagDBInstanceConf(data: V20191016.ModifyDiagDBInstanceConfRequest, config: AxiosRequestConfig & V20191016.VersionHeader): AxiosPromise<V20191016.ModifyDiagDBInstanceConfResponse>;
}

export declare type Versions = ["2021-05-27", "2019-10-16"];

export default Dbbrain;
