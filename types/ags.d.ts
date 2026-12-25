/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** API密钥简略信息 */
declare interface APIKeyInfo {
  /** API密钥名称 */
  Name?: string;
  /** API密钥ID */
  KeyId?: string;
  /** 密钥状态。可以为API_KEY_STATUS_ACTIVE，或API_KEY_STATUS_INACTIVE */
  Status?: string;
  /** 隐藏部分字符的API密钥，方便用户辨认 */
  MaskedKey?: string;
  /** API密钥创建时间 */
  CreatedAt?: string;
  /** API密钥最后使用时间参数格式：遵循RFC3339规范的UTC时间格式，例如2025-09-12T09:05:00Z密钥从未使用过时不返回该字段；使用时间异步聚合更新，存在分钟级延迟。 */
  LastUsedAt?: string;
}

/** 主账号配额总览 */
declare interface AccountQuotaOverview {
  /** 主账号各资源维度的配额上限 */
  Quota?: QuotaResourceInfo;
  /** 主账号各资源维度的当前用量 */
  Usage?: QuotaResourceInfo;
}

/** Deployment 对 Sandbox Instance 的亲和配置。 */
declare interface AffinityConfiguration {
  /** Affinity 模式。枚举值：BEST_EFFORT：优先复用原 Instance，不可用时允许改选。STRICT：只复用原 Instance，不可用时失败且不改选。EXCLUSIVE：一个 Affinity ID 独占一个 Instance，不能迁移。缺失或空字符串表示关闭 Affinity。 */
  Mode?: string;
  /** 请求和响应使用的 Affinity Header 名称。必须符合 HTTP field-name token 语法，长度为 1..128 个 ASCII 字节，且不能使用平台保留 Header。 */
  HeaderName?: string;
}

/** 用于记录 Agent Bucket 的 Storage Source */
declare interface AgentBucketStorageSource {
  /** 用于传入 AgentBucket 的 LibraryID */
  LibraryId?: string;
  /** 用于传入 AgentBucket 的 spaceId */
  SpaceId?: string;
  /** 用于传入 AgentBucket 的 AccessDomain */
  AccessDomain?: string;
}

/** AgentCbs 配置 */
declare interface AgentCbsSource {
  /** AgentCbs 数据盘容量 */
  Capacity: string;
}

/** AgentCbs 配置 */
declare interface AgentCbsSpec {
  /** AgentCBS 数据盘容量。参数格式：无前导零的正整数加 Gi 后缀。入参限制：容量须符合支持的容量档位；新建模板时不得超过账号在当前地域的生效上限。 */
  Capacity?: string;
}

/** 异步任务 */
declare interface AsyncTask {
  /** 异步任务 ID。变配任务的 ID 由 ResizeSandboxInstance 接口返回。 */
  TaskId?: string;
  /** 异步任务类型。SANDBOX_INSTANCE_RESIZE 表示沙箱实例变配。 */
  TaskType?: string;
  /** 任务关联的资源 ID。变配任务中为沙箱实例 ID。 */
  ResourceId?: string;
  /** 任务创建时间，采用 RFC 3339 格式，使用 UTC 时间。 */
  CreateTime?: string;
  /** 任务结束时间，采用 RFC 3339 格式，使用 UTC 时间。任务尚未结束时不返回。 */
  FinishTime?: string;
  /** 任务失败时返回的错误码和错误描述。 */
  Error?: AsyncTaskError;
  /** 与任务类型对应的执行详情。沙箱实例变配任务可查看 Resize 字段。 */
  Details?: AsyncTaskDetails;
}

/** 异步任务详情 */
declare interface AsyncTaskDetails {
  /** 沙箱实例变配任务详情，包含原规格、目标规格及是否保留内存。 */
  Resize?: AsyncTaskResizeDetails;
}

/** 异步任务错误信息 */
declare interface AsyncTaskError {
  /** 任务失败的错误码。FailedOperation.ResizeRolledBack 表示变配失败，实例已回退至原规格。 */
  Code?: string;
  /** 任务失败的原因，可结合错误码判断是否需要检查实例状态后再重试。 */
  Message?: string;
}

/** 变配异步任务详情 */
declare interface AsyncTaskResizeDetails {
  /** 是否保留进程内存。当前仅支持 false，恢复后需重新启动业务进程。 */
  PreserveMemory?: boolean;
  /** 本次变配前的主容器规格。 */
  SourceResources?: ResizeResources;
  /** 本次变配请求指定的主容器目标规格。 */
  TargetResources?: ResizeResources;
}

/** 沙箱工具日志推送CLS相关配置 */
declare interface CLSConfig {
  /** 沙箱工具日志推送所使用的CLS日志主题ID */
  TopicId?: string;
}

/** 可以添加到正在运行的容器中或从中移除的 POSIX POSIX capabilities。 */
declare interface Capabilities {
  /** 要添加的capabilities取值参考：["SYS_ADMIN"] */
  Add?: string[];
  /** 要移除的capabilities取值参考：["ALL"] */
  Drop?: string[];
}

/** CFS 存储源配置 */
declare interface CfsSource {
  /** CFS 文件系统 ID */
  FileSystemId: string | null;
  /** 已固化的 CFS 路径，不包含模板变量 */
  Path: string | null;
}

/** CFS 存储模板；PathPattern 表达派生规则 */
declare interface CfsSpec {
  /** CFS 或 Agent CFS 文件系统 ID。参数格式：以 cfs- 开头。 */
  FileSystemId: string | null;
  /** CFS 文件系统内的路径模板。参数格式：支持 ${reuse_key} 变量，派生时替换为实际复用键。入参限制：新建存储模板时必须包含 ${reuse_key}。历史固定路径模板仍兼容。 */
  PathPattern: string | null;
}

/** 文件存储配置 */
declare interface CfsStorageSource {
  /** CFS资源ID */
  FileSystemId?: string;
  /** CFS挂载路径 */
  Path?: string;
}

/** Agent Record 内容来源。Type 判别 MANUAL 与 URL_IMPORT。 */
declare interface CloudAgentSourceInput {
  /** 来源类型。MANUAL：直接提交 Agent Descriptors JSON 文本；URL_IMPORT：从远端 Agent Card / AGUI 端点导入。 */
  Type: string | null;
  /** Type=MANUAL 时必填；值为通用 JSON object 文本；A2A 标准校验或 AGUI/CUSTOM 规则由后端执行。（JSON 字符串形式） */
  Descriptors?: string | null;
  /** A2A：Agent Card URL；AGUI：Runtime Endpoint URL。Type=URL_IMPORT 时必填，HTTPS。 */
  EndpointURL?: string | null;
}

/** 审计日志条目。记录 Registry / Record / Version 维度的动作。 */
declare interface CloudAuditLog {
  /** 审计日志 ID。 */
  AuditLogId: string | null;
  /** 所属 Registry ID。 */
  RegistryId: string | null;
  /** 动作发起者（主账号 UIN 或子账号 UIN）。 */
  Actor: string | null;
  /** Action 名称，等同 X-TC-Action。 */
  Action: string | null;
  /** 动作脱敏摘要对象；使用云 API 字段命名，字段随 Action 而变；不包含凭据、预签名 URL 或完整 Descriptor。（JSON 字符串形式） */
  Details: string | null;
  /** 动作发生时间。 */
  CreateTime: string | null;
  /** 关联 Record ID；仅 Record / Version 相关动作。 */
  RecordId?: string | null;
  /** 关联 Version ID；仅 Version 相关动作。 */
  VersionId?: string | null;
}

/** 通用文件来源。FILE 用于 Plugin 原始文件上传，SizeBytes 必填，SHA256 可选；VERSION 仅用于 UpdateRegistryRecord 复用同一 Record 的 READY 文件版本，仅填写 SourceVersionId。与其他来源互斥，不校验插件格式或语义。 */
declare interface CloudFileSourceInput {
  /** 通用文件来源类型，区分大小写。枚举值：FILE： 创建 Plugin 文件版本，必须填写 SizeBytes，SHA256 可选；随后通过预签名 PUT 链接上传原始文件。VERSION： 仅 UpdateRegistryRecord 支持，复用同一 Skill 或 Plugin Record 的 READY 文件版本，仅填写 SourceVersionId。Registry 不做 Plugin 文件内容格式或语义校验，由运行端解析加载。VERSION 不继承来源版本的 Metadata 和 SupportedHarnessVersions。 */
  Type: string;
  /** 待上传 Plugin 文件的原始字节数。FILE 时必填，VERSION 时禁止填写。取值范围：[1, 54525952]单位：字节上限 52 MiB，服务端校验实际上传文件的字节数；不推断文件格式。 */
  SizeBytes?: number;
  /** 期望的文件 SHA-256 摘要。FILE 时可选，VERSION 时禁止填写。参数格式：64 位小写十六进制字符串。提供时服务端计算实际文件摘要并比对；省略时仍计算摘要并在 READY 版本的 ContentSHA256 中返回。 */
  SHA256?: string;
  /** 用于复用文件内容的来源 Version ID。参数格式：rv- 前缀的 Version ID。入参限制：VERSION 时必填，FILE 时禁止填写。只能在 UpdateRegistryRecord 中引用同一 Record 下未删除、内容 READY 且存在可用制品的 Skill 或 Plugin 文件版本。只复用文件，不继承来源版本的 Metadata 和 SupportedHarnessVersions；不能跨 Record 或跨 Registry 复用。 */
  SourceVersionId?: string;
}

/** 通用过滤条件。Name 为字段名，Values 为字段候选值；字段间 AND、Values 内 OR。 */
declare interface CloudFilter {
  /** 过滤字段名。DescribeRegistryList 支持 name / search（模糊搜索）与 archived / status（true / false / all）；DescribeRegistryRecordList 支持 name / search（模糊）、descriptor-type、lifecycle-status（精确）。 */
  Name: string | null;
  /** 过滤字段候选值列表；至少 1 项。 */
  Values: string[] | null;
}

/** MCP Record 内容来源。Type 判别 MANUAL 与 URL_IMPORT。 */
declare interface CloudMCPSourceInput {
  /** 来源类型。MANUAL：直接提交 MCP Descriptors JSON 文本；URL_IMPORT：从远端 MCP server.json URL 导入。 */
  Type: string | null;
  /** Type=MANUAL 时必填；值为完整 MCP server.json 对象的 JSON 文本；完整 MCP 2025-12-11 标准校验由后端执行。（JSON 字符串形式） */
  Descriptors?: string | null;
  /** 远端 MCP server.json URL；HTTPS。Type=URL_IMPORT 时必填。Version 从远端 initialize.serverInfo.version 观测获得，无需请求参数。 */
  EndpointURL?: string | null;
}

/** Registry Record 对象。Record 只保存元数据；协议描述符与内容状态请通过 Version 相关接口获取。 */
declare interface CloudRecord {
  /** Record ID；格式 rec- + 8 位小写字母/数字。 */
  RecordId: string | null;
  /** 所属 Registry ID。 */
  RegistryId: string | null;
  /** Record 名称；同一 Registry 内可重复。 */
  Name: string | null;
  /** 描述。 */
  Description: string | null;
  /** 协议描述符类型；创建后不可变。 */
  DescriptorType: string | null;
  /** 生命周期状态。ACTIVE：可用；DELETED：软删除墓碑，不再参与常规查询、下发或版本配额。 */
  LifecycleStatus: string | null;
  /** 创建时间，ISO 8601 UTC。 */
  CreateTime: string | null;
  /** 最近一次更新时间。 */
  UpdateTime: string | null;
  /** 所属租户 AppId。普通模式返回，MARKETPLACE 模式不返回。 */
  AppId?: number | null;
  /** 创建者主账号 UIN。普通模式返回，MARKETPLACE 模式不返回。 */
  CreatorUin?: string | null;
  /** 创建者子账号 UIN；主账号直接创建时为空。普通模式返回，MARKETPLACE 模式不返回。 */
  CreatorSubAccountUin?: string | null;
  /** Record 下未删除 Version 数量。MARKETPLACE 模式仅统计市场可读版本。 */
  VersionCount?: number | null;
  /** Record 下所有 Label Name（含未绑定 Label），包括系统 Label（stable / latest）和自定义 Label。仅名称，不含 VersionId、更新时间或操作者。MARKETPLACE 模式仅统计市场可读版本。 */
  LabelSet?: string[] | null;
}

/** Record Label 变更操作项。Operation=SET 时可携带 VersionId；DELETE 时禁止 VersionId。 */
declare interface CloudRecordLabelMutation {
  /** 操作类型。SET：创建或移动 Label；DELETE：删除自定义 Label（stable/latest 保留 Label 禁止删除）。 */
  Operation: string | null;
  /** Label 名称，长度 1..63，格式 ^[a-z][a-z0-9._-]{0,62}$，按小写规范化。stable、latest 为系统保留 Label。 */
  Name: string | null;
  /** 目标 Version ID。SET 时可选：省略表示未绑定（自定义 Label 允许，stable 禁止）；DELETE 时禁止携带。 */
  VersionId?: string | null;
  /** 变更原因，最大 1024 字符，可选。 */
  Reason?: string | null;
}

/** Record 的版本信息，包含不可变描述符、来源配置与审批状态。DescribeRegistryRecordVersionList 另返回所属 Record 当前的 Name、Description、DescriptorType 展示投影；这些展示字段不属于版本快照，其他接口可不返回。 */
declare interface CloudRecordVersion {
  /** Version ID；格式 rv- + 8 位小写字母/数字。 */
  VersionId?: string | null;
  /** 所属 Record ID。 */
  RecordId?: string | null;
  /** Version 递增序号（1 起）。 */
  Revision?: number | null;
  /** Version 状态。 */
  Status?: string | null;
  /** 审批模式；创建时锁定，后续变更 Registry 审批模式不影响本 Version。 */
  ApprovalMode?: string | null;
  /** 所属租户 AppId。 */
  AppId?: number | null;
  /** 创建者主账号 UIN。 */
  CreatorUin?: string | null;
  /** 创建时间。 */
  CreateTime?: string | null;
  /** 最近一次更新时间。 */
  UpdateTime?: string | null;
  /** Version 别名（可选）。 */
  VersionName?: string | null;
  /** 协议描述符对象。（JSON 字符串形式） */
  Descriptors?: string | null;
  /** 内容来源。 */
  SourceType?: string | null;
  /** 规范化来源配置对象。（JSON 字符串形式） */
  SourceConfig?: string | null;
  /** 内容状态。 */
  ContentStatus?: string | null;
  /** READY 内容 SHA-256。 */
  ContentSHA256?: string | null;
  /** READY 内容字节数。 */
  ContentSizeBytes?: number | null;
  /** 配置内容规范化后的 SHA-256（用于幂等去重）。 */
  ConfigSHA256?: string | null;
  /** 创建者子账号 UIN。 */
  CreatorSubAccountUin?: string | null;
  /** Version 历次审批动作。 */
  ApprovalActions?: CloudVersionApprovalAction[] | null;
  /** 文件内容就绪时间，UTC RFC3339 格式。仅 TAR_PACKAGE 或 FILE 来源且 ContentStatus=READY 的版本返回；其他来源或未就绪文件为空。Skill 沿用现有 TAR 内容校验机制，Plugin 仅确认文件大小和完整性。 */
  ContentReadyTime?: string | null;
  /** 本次 Version 的变更原因，最大 4096 字符；不可修改。Revision 1 或未填写时返回空字符串。 */
  ChangeLog?: string | null;
  /** 当前绑定该 Version 的 Label Name 列表（例如 stable / latest 或自定义 Label 名称）。未绑定 Label 不在此返回。 */
  LabelSet?: string[] | null;
  /** 该资产版本支持的 Harness 引擎与具体版本对象列表。参数格式：元素为 HarnessVersionReference，包含必填的 HarnessEngine 和 HarnessEngineVersion，原样使用 DescribeHarnessEngineList 返回值；每个字段 1 至 128 字符，最多 128 项，按二元组区分大小写去重。不使用拼接标识、通配符或版本范围。默认值：[]随版本创建，不继承。省略或空列表表示未声明，不代表支持所有 Harness。旧字符串快照按未声明返回 []，不推断引擎，不匹配兼容筛选。supported_harness_engine 和 supported_harness_version 必须同时传入并精确匹配同一个对象；Managed Harness 按目标引擎与版本二元组校验。 */
  SupportedHarnessVersions?: HarnessVersionReference[];
  /** 版本元数据的 Name/Value 对象数组。参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.<key> 按完整小写名称精确筛选，规则不变。 */
  Metadata?: MetadataEntry[];
  /** 所属 Record 当前的名称。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，用于卡片展示。展示投影不保存到不可变版本快照；其他返回版本信息的接口可不包含此字段。 */
  Name?: string;
  /** 所属 Record 当前的描述。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，允许为空字符串。Record 描述更新后，列表查询同步反映新值，包括空字符串；固定 VersionId、Descriptors 和其他版本内容不变。其他返回版本信息的接口可不包含此字段。 */
  Description?: string;
  /** 所属 Record 的底层资产类型。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，用于卡片展示及 descriptor_type 筛选。取值包括 MCP、A2A、AGUI、CUSTOM、AGENT_SKILLS 和 PLUGIN。不新增 Kind 或 TOOL 类型；此展示投影不保存到版本快照，其他返回版本信息的接口可不包含此字段。 */
  DescriptorType?: string;
}

/** Registry 对象。包含注册中心的基本信息与 Record 计数。 */
declare interface CloudRegistry {
  /** Registry ID；格式 reg- + 8 位小写字母/数字。 */
  RegistryId: string | null;
  /** Registry 同一 AppId + Region 唯一名称。 */
  Name: string | null;
  /** 描述。 */
  Description: string | null;
  /** 审批模式；AUTO 自动通过，MANUAL 需人工审批；创建时确定，不可修改。 */
  ApprovalMode: string | null;
  /** Registry 所在腾讯云地域，如 ap-guangzhou。 */
  Region: string | null;
  /** Registry 状态。ACTIVE / ARCHIVED。 */
  Status: string | null;
  /** 创建时间，ISO 8601 UTC，如 2026-08-11T10:00:00Z。 */
  CreateTime: string | null;
  /** 最近一次更新时间，ISO 8601 UTC。 */
  UpdateTime: string | null;
  /** Registry 下 Record 总数。 */
  RecordCount: number | null;
  /** 权威读取的腾讯云自定义标签，按 Key、Value 稳定排序；无标签时固定返回空数组，不返回 null。 */
  Tags: CloudTag[];
  /** Stable Label 已绑定的 Record 数量。Approved Version 数量和可对外消费的 Record 数量已不再等价。 */
  PublishedRecordCount?: number | null;
  /** 所属租户 AppId。 */
  AppId?: number | null;
  /** 创建者主账号 UIN。 */
  CreatorUin?: string | null;
  /** 创建者子账号 UIN；主账号直接创建时为空字符串。 */
  CreatorSubAccountUin?: string | null;
}

/** AGENT_SKILLS 内容来源。Type 判别 MANUAL 与 TAR_PACKAGE 两种模式。 */
declare interface CloudSkillSourceInput {
  /** 来源类型。MANUAL：直接提交 SKILL.md 文本；TAR_PACKAGE：由服务端签发 COS PUT 预签名 URL，客户端上传后由服务端异步校验。 */
  Type: string | null;
  /** SKILL.md 原文；Type=MANUAL 时必填非空；Type=TAR_PACKAGE 时不得提供。 */
  SkillMd?: string | null;
}

/** 腾讯云自定义标签。 */
declare interface CloudTag {
  /** 自定义标签键；不可使用 qcs:、project 或项目预留前缀，且不可包含首尾空格。 */
  Key: string | null;
  /** 自定义标签值，不可包含首尾空格。 */
  Value: string | null;
}

/** Version 一次审批动作条目。 */
declare interface CloudVersionApprovalAction {
  /** 动作 ID。 */
  ActionId?: string | null;
  /** 动作类型。 */
  ActionType?: string | null;
  /** 动作发起者类型。USER 用户；SYSTEM 系统自动通过。 */
  ActorType?: string | null;
  /** 发起者主账号 UIN。 */
  ActorUin?: string | null;
  /** 发起者子账号 UIN。 */
  ActorSubAccountUin?: string | null;
  /** 动作留言。 */
  Comment?: string | null;
  /** 发生时间。 */
  CreateTime?: string | null;
  /** 对应云 API 请求的 RequestId。 */
  RequestId?: string | null;
}

/** 桌面电脑环境类沙箱配置 */
declare interface ComputerConfiguration {
  /** waa沙箱工具配置 */
  WAAConfiguration?: WAAConfiguration;
  /** 配置内置 OSWorld */
  OSWorldConfiguration?: OSWorldConfiguration;
}

/** COS 存储源配置 */
declare interface CosSource {
  /** COS 访问 Endpoint */
  Endpoint: string | null;
  /** COS Bucket 名称 */
  BucketName: string | null;
  /** 已固化的 COS Bucket 路径，不包含模板变量 */
  BucketPath: string | null;
}

/** COS 存储模板；BucketPathPattern 表达派生规则 */
declare interface CosSpec {
  /** COS 访问域名。填写 default 时，系统生成默认访问域名。 */
  Endpoint: string | null;
  /** COS 存储桶名称。 */
  BucketName: string | null;
  /** COS 存储桶内的路径模板。参数格式：支持 ${reuse_key} 变量，派生时替换为实际复用键。入参限制：新建存储模板时必须包含 ${reuse_key}。历史固定路径模板仍兼容。 */
  BucketPathPattern: string | null;
}

/** 沙箱实例对象存储挂载配置 */
declare interface CosStorageSource {
  /** 对象存储访问域名 */
  Endpoint?: string;
  /** 对象存储桶名称 */
  BucketName?: string;
  /** 对象存储桶路径，必须为以/起始的绝对路径 */
  BucketPath?: string;
}

/** 沙箱自定义配置 */
declare interface CustomConfiguration {
  /** 镜像地址 */
  Image?: string;
  /** 镜像仓库类型：enterprise、personal、custom枚举值：enterprise： tcr 企业容器镜像服务personal： ccr 个人容器镜像服务 */
  ImageRegistryType?: string;
  /** 启动命令 */
  Command?: string[];
  /** 启动参数 */
  Args?: string[];
  /** 环境变量 */
  Env?: EnvVar[];
  /** 端口配置 */
  Ports?: PortConfiguration[];
  /** 资源配置 */
  Resources?: ResourceConfiguration;
  /** 探针配置 */
  Probe?: ProbeConfiguration;
  /** 沙箱 DNS 配置 */
  DNSConfig?: DNSConfig;
  /** 沙箱安全上下文 */
  SecurityContext?: SecurityContext;
  /** 业务容器运行期间的存活探针入参限制：仅支持 HTTP GET，必须指定 HttpGet 的路径和端口。启动实例时，省略此项会继承工具配置，指定此项会整体替换工具的存活探针。更新工具仅影响后续新启动的实例。重启策略为 Never 时仅保存配置。 */
  LivenessProbe?: LivenessProbeConfiguration;
  /** 业务容器重启策略枚举值：Always： 存活探测连续失败达到阈值时，按重启配置自动重启业务容器。Never： 不自动重启业务容器。当前仅保存存活探针配置，不执行业务存活探测。启动实例时，实例指定的策略优先，未指定时沿用工具策略。合并后若已指定 LivenessProbe 或 RestartConfig 且未指定策略，按 Always 处理。三项均未设置时沿用原有规则。 */
  RestartPolicy?: string;
  /** 业务容器自动重启的次数限制和退避配置启动实例时，未指定的字段沿用工具配置。自动重启需要有效的存活探针。重启策略为 Never 时仅保存配置。 */
  RestartConfig?: RestartConfiguration;
}

/** 沙箱自定义配置详细信息 */
declare interface CustomConfigurationDetail {
  /** 镜像地址 */
  Image?: string;
  /** 镜像仓库类型：enterprise、personal、custom。枚举值：enterprise： TCR 企业容器镜像服务personal： CCR 个人容器镜像服务 */
  ImageRegistryType?: string;
  /** 镜像 Digest */
  ImageDigest?: string;
  /** 启动命令 */
  Command?: string[];
  /** 启动参数 */
  Args?: string[];
  /** 环境变量 */
  Env?: EnvVar[];
  /** 端口配置 */
  Ports?: PortConfiguration[];
  /** 资源配置 */
  Resources?: ResourceConfiguration;
  /** 探针配置 */
  Probe?: ProbeConfiguration;
  /** 沙箱 DNS 配置 */
  DNSConfig?: DNSConfig;
  /** 沙箱安全上下文 */
  SecurityContext?: SecurityContext;
  /** 已保存的业务容器 HTTP 存活探针配置未声明时省略此字段。重启策略为 Never 时，返回配置不代表正在执行存活探测。 */
  LivenessProbe?: LivenessProbeConfiguration;
  /** 已保存的业务容器重启策略枚举值：Always： 存活探测连续失败达到阈值时，按重启配置自动重启业务容器。Never： 不自动重启业务容器。当前仅保存存活探针配置，不执行业务存活探测。未声明策略时可省略此字段。 */
  RestartPolicy?: string;
  /** 已保存的业务容器自动重启配置未指定的子字段不返回。MaxRestarts 为 0 表示重启次数不限。 */
  RestartConfig?: RestartConfiguration;
}

/** 沙箱自定义 dns 配置 */
declare interface DNSConfig {
  /** DNS 服务器地址参数格式：需要有效 IP 地址默认值：10.0.0.1 */
  Servers: string[];
  /** 搜索域(对应 resolv.conf 的 search 指令) */
  Searches?: string[];
  /** 配置项(对应 resolv.conf 选项) */
  Options?: string[];
}

/** Deployment 稳定访问入口定义 */
declare interface Deployment {
  /** Deployment 稳定 ID，格式为 dpl- 加 8 位小写 base36 字符。 */
  DeploymentId?: string;
  /** 唯一且创建后不可修改的名称，必须符合 DNS-1123 命名规范。 */
  DeploymentName?: string;
  /** 用于关联 Sandbox Tool 的标识，格式为 sdt- 加 8 位小写 base36 字符。 */
  ToolId?: string;
  /** 完整的活跃容量配置。 */
  ScalingConfiguration?: ScalingConfiguration;
  /** 完整的空闲生命周期配置。 */
  LifecycleConfiguration?: LifecycleConfiguration;
  /** 可选 Affinity 配置；未启用时省略。 */
  AffinityConfiguration?: AffinityConfiguration;
  /** Deployment 控制面状态。枚举值：ACTIVE：入口可用。DELETING：入口已关闭并正在异步删除。DELETE_FAILED：最近一次异步删除失败，可再次调用 DeleteDeployment。 */
  Status?: string;
  /** DELETE_FAILED 状态下 1..1024 个 UTF-8 字节的安全失败摘要，格式为 {Code}[.{SubCode}]: {Message}；其他状态省略。 */
  StatusReason?: string;
  /** 创建时间，UTC、秒精度 RFC3339 格式。 */
  CreatedTime?: string;
  /** 最近一次成功公共配置写入或 Deployment 状态迁移时间，UTC、秒精度 RFC3339 格式。 */
  UpdatedTime?: string;
  /** 标签 */
  Tags?: Tag[];
}

/** 环境变量 */
declare interface EnvVar {
  /** 环境变量名 */
  Name?: string;
  /** 环境变量值 */
  Value?: string;
}

/** Agent 状态切换事件信息 */
declare interface EventActionsInfo {
  /** 状态增量，JSON 字符串，最大长度 8192 字符。 */
  StateDelta?: string | null;
}

/** 事件内容信息 */
declare interface EventContentInfo {
  /** 角色，最大长度 64 字符。 */
  Role?: string | null;
  /** 内容片段列表。 */
  Parts?: EventPartInfo[] | null;
}

/** 事件信息 */
declare interface EventInfo {
  /** 事件 ID。为空时由服务生成。 */
  EventId?: string | null;
  /** 调用 ID，最大长度 128 字符。 */
  InvocationId?: string | null;
  /** 事件作者，最大长度 128 字符。 */
  Author?: string | null;
  /** 事件内容。 */
  Content?: EventContentInfo | null;
  /** 事件动作信息。StateDelta 为 JSON 对象字符串 */
  Actions?: EventActionsInfo | null;
  /** 事件元数据。 */
  Metadata?: string | null;
  /** 事件扩展信息 JSON 对象字符串，最大长度 8192 字符。 */
  Extensions?: string | null;
  /** 错误码，最大长度 128 字符。 */
  ErrorCode?: string | null;
  /** 错误信息，最大长度 2048 字符。 */
  ErrorMessage?: string | null;
  /** 事件时间。 */
  Timestamp?: string;
}

/** 用于描述事件中心中的一条事件记录，包含事件标识、所属资源、事件类型、级别、发生时间、原因及业务扩展信息。 */
declare interface EventItem {
  /** 事件唯一标识，用于区分事件及识别重复投递。聚合模式下为该聚合结果代表事件的标识。 */
  EventId?: string;
  /** 事件来源。 */
  Source?: string;
  /** 事件关联的对象类型。 */
  ObjectType?: string;
  /** 事件关联的对象 ID。 */
  ObjectId?: string;
  /** 事件级别。Normal 表示正常事件，Warning 表示告警事件。 */
  EventLevel?: string;
  /** 事件类型。 */
  EventType?: string;
  /** 事件原因标识，无原因信息时不返回。例如 Manual 表示通过停止接口主动停止，包括人工、脚本或 SDK 调用，不代表一定由人工操作。 */
  Reason?: string;
  /** 事件的说明文本。建议使用 EventType 和 Reason 判断事件类型及原因，不依赖说明文本进行业务判断。 */
  Message?: string;
  /** 事件扩展信息，以 JSON 字符串返回。当前 Sandbox 事件包含 ToolId、ToolType，以及可选的 ToolName。调用方需解析 JSON 字符串后读取扩展字段。 */
  Extensions?: string;
  /** 事件发生时间，RFC3339 格式。仅 Raw 模式返回。 */
  OccurredAt?: string;
  /** 当前查询范围内，该聚合结果包含的去重事件数。仅 Aggregate 模式返回。当前生命周期事件逐条展示，该值为 1。 */
  Count?: number;
  /** 当前查询范围内，该聚合结果中最早的事件发生时间，RFC3339 格式。仅 Aggregate 模式返回，不代表该对象历史上的首次事件时间。 */
  FirstOccurredAt?: string;
  /** 当前查询范围内，该聚合结果中最近的事件发生时间，RFC3339 格式。仅 Aggregate 模式返回，不代表该对象此后不会再发生事件。 */
  LastOccurredAt?: string;
}

/** 多模态内容片段信息 */
declare interface EventPartInfo {
  /** 文本内容，最大长度 8192 字符。 */
  Text?: string | null;
  /** 是否为思考内容。 */
  Thought?: boolean | null;
  /** 工具调用信息，JSON 字符串，最大长度 8192 字符。 */
  FunctionCall?: string | null;
  /** 工具返回信息，JSON 字符串，最大长度 8192 字符。 */
  FunctionResponse?: string | null;
  /** 内联数据。 */
  InlineData?: InlineDataInfo | null;
}

/** 过滤列表规则 */
declare interface Filter {
  /** 属性名称, 若存在多个Filter时，Filter间的关系为逻辑与（AND）关系。 */
  Name?: string;
  /** 属性值, 若同一个Filter存在多个Values，同一Filter下Values间的关系为逻辑或（OR）关系。 */
  Values?: string[];
}

/** 已购买GPU资源详细信息 */
declare interface GPUResource {
  /** GPU 资源 ID，与沙箱 InstanceId、底层 VM ID 不同。 */
  ResourceId?: string;
  /** 所属 GPU 资源组 ID。 */
  ResourceGroupId?: string;
  /** GPU资源状态，大小写敏感：Delivering（准备中）、Active（已生效）、Isolated（已隔离）、Destroying（释放中）。不返回 Destroyed 和补偿完成的 Failed。 */
  State?: string;
  /** 占用状态，大小写敏感：Idle（可领取）、Allocating（领取中）、InUse（使用中）、Returning（归还中）、Unavailable（暂不可用）。不能根据 InstanceId 是否存在判断是否空闲。 */
  AllocationState?: string;
  /** 已绑定的最终 AGS 沙箱实例 ID；尚未绑定或未占用时可能不返回。 */
  InstanceId?: string;
  /** 生效时间，未生效时可能不返回。 */
  ActiveAt?: string;
  /** 到期时间，未生效时可能不返回。 */
  ExpireAt?: string;
  /** 续费标记：0 不自动续费，1 自动续费，2 不再续费。 */
  RenewFlag?: number;
  /** 安全的状态原因标识；空串表示无额外原因，PhysicalUnavailable 表示物理状态不可用，BindingPending 表示绑定身份尚待确认。未知值应作状态确认中处理。 */
  StatusReason?: string;
}

/** GPU 资源组元数据及统计；资源组是管理集合，期限和续费标记逐台保存。 */
declare interface GPUResourceGroup {
  /** GPU 资源组 ID。 */
  ResourceGroupId?: string;
  /** 资源组名称。 */
  Name?: string;
  /** 资源组固定规格；已下架规格的已购组仍可查询。 */
  Spec?: GPUResourceGroupSpec;
  /** 当前资源统计。 */
  Statistics?: GPUResourceGroupStatistics;
}

/** 已购买 GPU 资源组的固定规格及展示元数据。 */
declare interface GPUResourceGroupSpec {
  /** GPU 类型标识，例如 5090d。 */
  GPUType?: string;
  /** GPU 类型展示名称；为空时使用 GPUType 展示。 */
  GPUTypeAlias?: string;
  /** 单台实例全部 GPU 的总显存，单位 GiB；不需要再乘 GPUNum。0 表示展示元数据未维护。 */
  GPUMemoryGiB?: number;
  /** 单台实例 CPU 核数。 */
  CPU?: number;
  /** 单台实例主机内存，单位 GiB；不是 GPU 显存。 */
  Memory?: number;
  /** 单台实例的 GPU 卡数。 */
  GPUNum?: number;
}

/** 组内当前资源统计。可用/占用是额外维度，不能与 StateCounts 相加。 */
declare interface GPUResourceGroupStatistics {
  /** 组内当前资源总数，单位台；不含已销毁和补偿完成的失败资源。 */
  TotalCount?: number;
  /** Active、无占用且物理状态当前可领取的资源数量，单位台。 */
  AvailableCount?: number;
  /** 仍被占用或绑定的资源数量，含领取中、使用中及归还未完成，单位台。 */
  AllocatedCount?: number;
  /** 资源状态计数，四项之和等于本组 TotalCount。 */
  StateCounts?: GPUResourceStateCount;
}

/** 当前地域可售 GPU 规格与当前租户可购买额度。 */
declare interface GPUResourceSpec {
  /** GPU 类型标识，例如 5090d。 */
  GPUType?: string;
  /** GPU 类型展示名称；为空时使用 GPUType 展示。 */
  GPUTypeAlias?: string;
  /** 单台实例全部 GPU 的总显存，单位 GiB；不需要再乘 GPUNum。0 表示展示元数据未维护。 */
  GPUMemoryGiB?: number;
  /** 单台实例 CPU 核数。 */
  CPU?: number;
  /** 单台实例主机内存，单位 GiB；不是 GPU 显存。 */
  Memory?: number;
  /** 单台实例的 GPU 卡数。 */
  GPUNum?: number;
  /** 当前可购买数量，单位台，不是卡数；0 表示确认无额度，null 表示额度未知。实际购买时仍会重新校验。 */
  AvailableCount?: number | null;
}

/** 资源状态计数；四项之和为组内 TotalCount，不含已销毁和补偿完成的失败资源。 */
declare interface GPUResourceStateCount {
  /** 准备中的资源数量，单位台。 */
  Delivering?: number;
  /** 已生效的资源数量，单位台；不等于当前可领取数量。 */
  Active?: number;
  /** 已隔离的资源数量，单位台。 */
  Isolated?: number;
  /** 正在释放的资源数量，单位台。 */
  Destroying?: number;
}

/** 资产版本支持的 Harness 引擎与具体版本。HarnessEngine 和 HarnessEngineVersion 原样使用 DescribeHarnessEngineList 返回的选项，两个字段共同确定兼容性。 */
declare interface HarnessVersionReference {
  /** Harness 引擎标识，原样使用 DescribeHarnessEngineList 返回的 HarnessEngine，例如 pi。参数格式：必填，1 至 128 字符，区分大小写，不含空白、通配符或范围表达式。与同一对象的 HarnessEngineVersion 共同标识支持的版本。 */
  HarnessEngine: string;
  /** Harness 引擎的具体版本，原样使用 DescribeHarnessEngineList 返回的 HarnessEngineVersion，例如 1.3.0。参数格式：必填，1 至 128 字符，区分大小写，不含空白、通配符或版本范围。必须与同一个对象的 HarnessEngine 精确匹配；不能只比较版本号，也不自行拼接标识。 */
  HarnessEngineVersion: string;
}

/** HTTP GET 探测动作配置 */
declare interface HttpGetAction {
  /** 路径 */
  Path?: string;
  /** 端口 */
  Port?: number;
  /** 协议 */
  Scheme?: string;
}

/** 镜像仓库配置 */
declare interface ImageRegistryConfig {
  /** registry 凭证资源 ID，作为唯一 credential 字段 */
  CredentialId?: string;
  /** registry 只能通过用户 VPC 访问时传入 */
  NetworkConfig?: ImageRegistryNetworkConfig;
}

/** 镜像仓库网络配置 */
declare interface ImageRegistryNetworkConfig {
  /** 镜像仓库所在vpc，ImageRegistryNetworkConfig 非空时必填 */
  VpcId?: string;
  /** 镜像仓库所在subnet，ImageRegistryNetworkConfig 非空时必填 */
  SubnetId?: string;
  /** 可以访问镜像仓库的安全组，ImageRegistryNetworkConfig 非空时必填 */
  SecurityGroupId?: string;
}

/** 镜像卷挂载源配置 */
declare interface ImageStorageSource {
  /** 镜像地址 */
  Reference?: string;
  /** 镜像仓库类型：enterprise、personal。 */
  ImageRegistryType?: string;
  /** 镜像内部的路径 */
  SubPath?: string;
  /** 镜像 Digest，请求时无需传入 */
  Digest?: string;
}

/** WAA初始化脚本配置 */
declare interface InitScript {
  /** 脚本内容类型。可选值为 powershell、python。未配置时默认为 powershell。使用 python 时，镜像需预装 Python 3。枚举值：powershell： 脚本内容为powershell，不填写即为默认powershellpython： 脚本内容为python */
  Type?: string;
  /** UTF-8 编码的脚本正文，最大 32 KiB（32,768 字节），不能包含空字符（NUL）。启动实例时显式传入空字符串 "" 可禁用本次脚本。 */
  Content?: string;
  /** 脚本执行的超时时间，单位为秒。取值为 1 至 300 的整数，未配置时默认为 300 秒。取值范围：[1, 300]单位：秒 */
  TimeoutSeconds?: number;
}

/** 文件内容数据信息 */
declare interface InlineDataInfo {
  /** 媒体类型，最大长度 128 字符。 */
  MimeType?: string | null;
  /** Base64 编码数据，最大长度 8192 字符。 */
  Data?: string | null;
}

/** Deployment 管理的 Sandbox Instance 的空闲生命周期配置 */
declare interface LifecycleConfiguration {
  /** Sandbox Instance 没有活跃 Deployment 请求或连接后进入 IdleAction 的秒数，必须大于等于 30。 */
  IdleTimeoutSeconds?: number;
  /** 空闲处理动作。枚举值：STOP：停止并释放 Sandbox Instance。PAUSE：暂停并保留 Sandbox Instance 状态。 */
  IdleAction?: string;
}

/** 业务主容器存活探针。仅支持 HTTP GET，配置时必须指定 HttpGet 的路径和端口。配置 LivenessProbe、RestartPolicy 或 RestartConfig 中任一项时，若工具与实例配置合并后的重启策略为 Always（含默认值），必须提供有效的 LivenessProbe。Never 时仅保存探针配置，不执行存活探测。初始延迟、超时、周期以秒计，默认分别为 30、3、10。成功阈值固定为 1，失败阈值默认 3。 */
declare interface LivenessProbeConfiguration {
  /** HTTP GET 探测配置 */
  HttpGet: HttpGetAction;
  /** 业务容器开始运行后，首次存活探测前的等待时间取值范围：[1, 2147483647]单位：秒默认值：30 */
  InitialDelaySeconds?: number;
  /** 单次 HTTP 存活探测的超时时间取值范围：[1, 2147483647]单位：秒默认值：3填写超过 5 秒的值时，实际按 5 秒执行。 */
  TimeoutSeconds?: number;
  /** 相邻两次存活探测的时间间隔取值范围：[1, 2147483647]单位：秒默认值：10填写小于 10 秒的值时，实际按 10 秒执行。 */
  PeriodSeconds?: number;
  /** 判定存活探测成功所需的连续成功次数，仅支持 1默认值：1 */
  SuccessThreshold?: number;
  /** 判定业务容器存活探测失败所需的连续失败次数取值范围：[1, 2147483647]默认值：3填写 1 或 2 时按 3 次生效。达到阈值后，系统根据重启策略和重启次数上限决定是否重启业务容器。 */
  FailureThreshold?: number;
}

/** 沙箱工具日志采集相关配置 */
declare interface LogConfiguration {
  /** 日志推送CLS的配置。 */
  CLSConfig?: CLSConfig;
  /** 日志源配置 */
  LogSources?: LogSources;
}

/** 日志源配置 */
declare interface LogSources {
  /** 需要采集的日志文件路径，必须是 /logs/ 目录下的文件，不支持子目录，最大支持 10 个文件。 */
  Files?: string[] | null;
}

/** 版本元数据的字符串名称和值。Name 必须非空、小写且在同一 Metadata 数组内唯一；重复名称不允许覆盖。 */
declare interface MetadataEntry {
  /** 元数据名称。参数格式：非空小写字符串，同一 Metadata 数组内唯一，不自动转换大小写。重复名称返回 InvalidParameter，即使 Value 相同也拒绝。 */
  Name: string;
  /** 元数据的字符串值。参数格式：允许空字符串，保留大小写，不支持嵌套对象、数组、数字、布尔值或 null。publisher 的 Value 为发布者展示名称。 */
  Value: string;
}

/** metadata 项 */
declare interface MetadataVar {
  /** 元数据名 */
  Name?: string;
  /** 元数据值 */
  Value?: string;
}

/** 沙箱实例存储挂载配置可选项，用于覆盖沙箱工具的存储配置的部分选项，并提供子路径挂载配置。 */
declare interface MountOption {
  /** 指定沙箱工具中的存储配置名称 */
  Name?: string;
  /** 沙箱实例本地挂载路径（可选），默认继承工具中的存储配置 */
  MountPath?: string;
  /** 沙箱实例存储挂载子路径（可选） */
  SubPath?: string;
  /** 沙箱实例存储挂载读写权限（可选），默认继承工具存储配置 */
  ReadOnly?: boolean;
}

/** 沙箱网络配置 */
declare interface NetworkConfiguration {
  /** 网络模式（当前支持 PUBLIC, VPC, SANDBOX） */
  NetworkMode: string;
  /** VPC网络相关配置 */
  VpcConfig?: VPCConfig;
}

/** OSWorld 内置版本配置 */
declare interface OSWorldConfiguration {
  /** 指定内置 OSWorld 版本枚举值：osworld1： osworld v1osworld2： osworld v2默认值：osworld1 */
  Version?: string;
}

/** 端口配置 */
declare interface PortConfiguration {
  /** 端口名 */
  Name?: string;
  /** 端口 */
  Port?: number;
  /** 协议 */
  Protocol?: string;
}

/** 镜像预热产物 */
declare interface PreCacheImage {
  /** 镜像地址 */
  Image?: string;
  /** 镜像 Digest */
  ImageDigest?: string;
  /** 镜像仓库类型：enterprise、personal、custom 。枚举值：enterprise： tcr 企业容器镜像服务personal： ccr 个人容器镜像服务 */
  ImageRegistryType?: string;
  /** 镜像预热状态 */
  Status?: string;
  /** 镜像预热创建时间 */
  CreateTime?: string;
  /** 镜像预热ID */
  PreCacheImageId?: string;
  /** 镜像预热来源枚举值：AUTO： Sandbox Tool / Instance 自动预热EXPLICIT： 手动预热TCR_AUTO： TCR自动预热 */
  SourceType?: string;
  /** 镜像预热存储大小单位：Byte */
  CachedImageSizeBytes?: number;
  /** 镜像预热完成时间 */
  ReadyTime?: string;
  /** 该预热镜像最近一次被沙箱实例使用时间 */
  LastUsedTime?: string;
  /** 镜像预热闲置过期清理配置 */
  IdleTTL?: string;
  /** 预计镜像预热过期清理时间 */
  ExpireTime?: string;
  /** 镜像仓库ID */
  PreCacheImageRepositoryId?: string;
}

/** 预热镜像自动清理策略 */
declare interface PreCacheImageCleanupPolicy {
  /** 自动清理策略ID */
  CleanupPolicyId?: string;
  /** 自动清理策略名 */
  Name?: string;
  /** 策略启用配置 */
  Enabled?: boolean;
  /** 镜像仓库地址精准匹配，空串表示不限域名 */
  RegistryHost?: string;
  /** 镜像仓库名正则匹配，匹配 命名空间/仓库 完整路径，非锚定子串匹配，语法与 TCR 预热触发器一致；空串表示全部 Repo */
  RepoPattern?: string;
  /** 闲置过期清理时间规范化正数时长，例如 7d */
  IdleTTL?: string;
  /** 策略创建时间 */
  CreateTime?: string;
  /** 策略最近更新时间 */
  UpdateTime?: string;
}

/** 健康检查探针配置 */
declare interface ProbeConfiguration {
  /** HTTP GET 探测配置 */
  HttpGet?: HttpGetAction;
  /** 健康检查就绪超时 */
  ReadyTimeoutMs?: number;
  /** 健康检查单次探测超时 */
  ProbeTimeoutMs?: number;
  /** 健康检查间隔 */
  ProbePeriodMs?: number;
  /** 健康检查成功阈值 */
  SuccessThreshold?: number;
  /** 健康检查失败阈值 */
  FailureThreshold?: number;
}

/** 配额组资源信息 */
declare interface QuotaGroupOverview {
  /** 配额组关联的标签键值 */
  Tag?: Tag;
  /** 配额组名称 */
  Name?: string;
  /** 配额组各资源维度的配额上限 */
  Quota?: QuotaResourceInfo;
  /** 配额组各资源维度的当前用量 */
  Usage?: QuotaResourceInfo;
  /** 创建时间参数格式：RFC3339 格式 */
  CreateTime?: string;
  /** 最后更新时间参数格式：RFC3339 格式 */
  UpdateTime?: string;
}

/** 主账号资源信息 */
declare interface QuotaResourceInfo {
  /** 沙箱工具配额或当前用量单位：个 */
  SandboxTools?: number;
  /** 沙箱实例配额或当前用量单位：个 */
  SandboxInstances?: number;
  /** 暂停实例配额或当前用量单位：个 */
  PausedInstances?: number;
  /** 暂停实例配额或当前用量。目前只在主账号中返回单位：核 */
  CPUCores?: number;
  /** 内存配额或当前用量单位：GiB */
  MemoryGiB?: number;
  /** 最大镜像预热并发处理数量单位：个 */
  PreCacheImageConcurrency?: number;
}

/** 自定义沙箱实例需要调整的 CPU 和内存规格配置。- CPU 配置。例如 2 表示 2 核，2000m 表示 2000 毫核- 内存配置。例如 4Gi 或 4096Mi */
declare interface ResizeResources {
  /** 沙箱实例主容器的 CPU 规格。可按核或毫核指定，例如 2 和 2000m 均表示 2 核。 */
  CPU: string;
  /** 沙箱实例主容器的内存规格。使用 Gi 或 Mi 指定，例如 4Gi 和 4096Mi 均表示 4 GiB。 */
  Memory: string;
}

/** 分辨率配置 */
declare interface Resolution {
  /** 桌面分辨率的宽度，单位为像素。取值范围为 640–4096，含边界。单位：像素 */
  Width?: number;
  /** 桌面分辨率的高度，单位为像素。取值范围为 480–2160，含边界。单位：像素 */
  Height?: number;
}

/** 资源配置 */
declare interface ResourceConfiguration {
  /** cpu 资源量 */
  CPU?: string;
  /** 内存资源量 */
  Memory?: string;
  /** 自定义磁盘大小枚举值：1Gi： 1Gi5Gi： 5Gi10Gi： 10Gi20Gi： 20Gi */
  Storage?: string | null;
  /** 关联的GPU资源组ID */
  GPUResourceGroupId?: string;
}

/** 沙箱自动重启配置，用于设置最大重启次数、重启计数重置间隔和最大基础退避间隔。各字段均为可选，启动实例时按字段覆盖工具配置；未指定的字段继承工具配置或使用服务默认策略。仅在重启策略允许自动重启时生效。 */
declare interface RestartConfiguration {
  /** 业务容器连续异常时允许的最大自动重启次数取值范围：[0, 2147483647]默认值：50 表示不限次数。启动实例时优先继承工具配置。显式启用自动重启且实例和工具均未设置此项时，默认最多重启 5 次。每次判断是否重启前，若距上次记录的重启时间已达到 StableDurationSeconds，则先将重启计数清零。 */
  MaxRestarts?: number;
  /** 自动重启计数的重置间隔取值范围：[1, 2147483647]单位：秒判断是否重启时，若距上次记录的重启时间已达到该间隔，则先将重启计数清零。此间隔按经过的时间计算，不要求期间每次探测都成功。实例和工具均未设置时，使用运行节点的配置。 */
  StableDurationSeconds?: number;
  /** 连续自动重启时基础退避间隔的上限取值范围：[1, 2147483647]单位：秒该上限在加入随机抖动前生效，实际等待时间可能超过该值。初始退避间隔由运行节点配置决定，不受该上限限制。首次重启前若没有历史重启记录，无需等待退避间隔。实例和工具均未设置时，使用运行节点的配置。 */
  MaxIntervalSeconds?: number;
}

/** 沙箱实例结构体信息 */
declare interface SandboxInstance {
  /** 沙箱实例唯一标识符 */
  InstanceId: string;
  /** 所属沙箱工具 ID */
  ToolId: string;
  /** 所属沙箱工具名称 */
  ToolName: string;
  /** 实例状态：STARTING（启动中）、RUNNING（运行中）、STOPPING（停止中）、STOPPED（已停止）、STOP_FAILED（停止失败）、FAILED（失败状态）、RESIZING（规格配置更新中）枚举值：STARTING： 启动中RUNNING： 运行中STOPPING： 停止中STOPPED： 已停止STOP_FAILED： 停止失败FAILED： 失败状态RESIZING： 规格配置更新中 */
  Status: string;
  /** 是否常驻实例 */
  Persistent?: boolean;
  /** 超时时间（秒），null 表示无超时设置 */
  TimeoutSeconds?: number;
  /** 过期时间（ISO 8601 格式），null 表示无过期时间 */
  ExpiresAt?: string;
  /** 停止原因：manual（手动）、timeout（超时）、error（错误）、system（系统），仅在状态为 STOPPED、STOP_FAILED 或 FAILED 时有值。当 provider 停止失败时，状态为 STOP_FAILED，原因为 error */
  StopReason?: string;
  /** 创建时间（ISO 8601 格式） */
  CreateTime?: string;
  /** 更新时间（ISO 8601 格式） */
  UpdateTime?: string;
  /** 存储挂载选项 */
  MountOptions?: MountOption[];
  /** 沙箱实例自定义配置 */
  CustomConfiguration?: CustomConfigurationDetail;
  /** 桌面电脑环境类沙箱配置 */
  ComputerConfiguration?: ComputerConfiguration;
  /** 网络模式枚举值：PUBLIC： 公网访问SANDBOX： 无网络INTERNAL_SERVICE： 腾讯云内部公共服务可以覆盖工具级别的网络配置。但如果一个工具本身就不支持 VPC 网络，那么即便在实例设置里选了 VPC 模式，也是无效的 */
  NetworkMode?: string;
  /** 沙箱实例元数据 */
  Metadata?: MetadataVar[];
  /** 沙箱访问认证模式枚举值：DEFAULT： 默认，即 TOKEN 认证TOKEN： Token认证，即所有端口访问都需携带TOKENNONE： 免认证，即所有端口访问无需携带TOKENPUBLIC： 公开模式，即ENVD管理端口（49983）访问需携带TOKEN，其他端口无需携带TOKEN默认值：DEFAULT */
  AuthMode?: string;
  /** 表示发起实例启动并取得该实例的账号 UIN */
  SubAccountUin?: string;
}

/** 沙箱快照 */
declare interface SandboxSnapshot {
  /** 沙箱快照 ID */
  SnapshotId?: string;
  /** 沙箱快照名称 */
  SnapshotName?: string;
  /** 源沙箱实例 ID，沙箱快照由其派生 */
  SourceInstanceId?: string;
  /** 制作快照时是否包含内存状态 */
  MemoryIncluded?: boolean;
  /** 沙箱快照状态枚举值：ACTIVE： 可用DELETING： 删除中DELETED： 已删除 */
  Status?: string;
  /** 用于说明沙箱快照处于该状态的原因 */
  StatusReason?: string;
  /** 云资源标签 */
  Tags?: Tag[];
  /** 创建时间参数格式：ISO8601 */
  CreateTime?: string;
  /** 更新时间参数格式：ISO8601 */
  UpdateTime?: string;
}

/** 沙箱工具结构体 */
declare interface SandboxTool {
  /** 沙箱工具唯一标识符 */
  ToolId: string;
  /** 沙箱工具名称，长度 1-50 字符，支持中英文、数字、下划线。同一 AppId 下沙箱工具名称必须唯一 */
  ToolName?: string;
  /** 沙箱工具类型，取值：browser（浏览器工具）、code-interpreter（代码解释器工具）、computer（计算机控制工具）、mobile（移动设备工具） */
  ToolType?: string;
  /** 沙箱工具状态，取值：CREATING（创建中）、ACTIVE（可用）、DELETING（删除中）、FAILED（失败） */
  Status?: string;
  /** 沙箱工具描述信息，最大长度 200 字符 */
  Description?: string;
  /** 是否常驻沙箱 */
  Persistent?: boolean;
  /** 默认超时时间，支持格式：5m、300s、1h 等，不指定则使用系统默认值（5 分钟）。最大 24 小时 */
  DefaultTimeoutSeconds?: number;
  /** 网络配置 */
  NetworkConfiguration?: NetworkConfiguration;
  /** 标签规格，包含资源标签绑定关系。用于为沙箱工具绑定标签，支持多种资源类型的标签绑定 */
  Tags?: Tag[];
  /** 沙箱工具创建时间，格式：ISO8601 */
  CreateTime?: string;
  /** 沙箱工具更新时间，格式：ISO8601 */
  UpdateTime?: string;
  /** 沙箱工具绑定角色ARN */
  RoleArn?: string;
  /** 沙箱工具中实例存储挂载配置 */
  StorageMounts?: StorageMount[];
  /** 沙箱工具自定义配置 */
  CustomConfiguration?: CustomConfigurationDetail;
  /** 沙箱工具日志推送相关配置 */
  LogConfiguration?: LogConfiguration;
  /** 桌面电脑环境类沙箱配置 */
  ComputerConfiguration?: ComputerConfiguration;
  /** 用于说明沙箱工具处于该状态的原因 */
  StatusReason?: string;
}

/** Deployment 活跃容量配置 */
declare interface ScalingConfiguration {
  /** 活跃 Sandbox Instance 下限，必须大于等于 0。 */
  MinInstanceCount?: number;
  /** 活跃 Sandbox Instance 上限，必须大于等于 1，并且不小于 MinInstanceCount。 */
  MaxInstanceCount?: number;
  /** 每个活跃 Sandbox Instance 同时持有的 Deployment 请求或连接 Lease 上限，必须大于等于 1。 */
  MaxInstanceRequestConcurrency?: number;
}

/** SecurityContext 包含将应用于容器的安全配置。 */
declare interface SecurityContext {
  /** 是否开启特权默认值：true */
  Privileged?: boolean;
  /** Capabilities 指的是可以添加到正在运行的容器中或从中移除的 POSIX capabilities。 */
  Capabilities?: Capabilities;
}

/** 会话信息 */
declare interface SessionInfo {
  /** 会话 ID。 */
  SessionId?: string;
  /** 会话所属空间 ID。 */
  SpaceId?: string;
  /** Session 快照状态 */
  State?: SessionState;
  /** 会话元数据，以键值对数组形式表示。每个元素包含 Metadata 名称和对应值，最多支持 64 项。 */
  Metadata?: MetadataVar[];
  /** Agent ID。 */
  AgentId?: string;
  /** 用户 ID。 */
  UserId?: string;
  /** 会话标题。 */
  Title?: string;
  /** 事件数量。 */
  EventCount?: number;
  /** 创建时间。 */
  CreateTime?: string;
  /** 更新时间。 */
  UpdateTime?: string;
}

/** 描述会话空间的完整信息。会话空间是用户状态、会话和事件的上级资源及隔离边界，同一个会话只能属于一个会话空间。 */
declare interface SessionSpaceInfo {
  /** 会话空间唯一标识，由服务端生成，最大长度为 128 个字符。调用方不应自行构造或解析。 */
  SpaceId?: string;
  /** 会话空间名称，用于标识会话空间的业务用途，最大长度为 128 个字符。 */
  Name?: string;
  /** 会话空间描述，用于说明业务用途和使用范围，最大长度为 512 个字符。为空时该字段可能不返回 */
  Description?: string;
  /** 会话空间当前状态。枚举值：Active： 正常可用Deleting： 正在删除 */
  Status?: string;
  /** 是否为系统默认会话空间。true 表示默认会话空间，false 表示普通会话空间。默认会话空间不允许删除。 */
  Default?: boolean;
  /** 会话空间创建时间，采用 ISO 8601/RFC 3339 格式。 */
  CreateTime?: string;
  /** 会话空间最后更新时间，采用 ISO 8601/RFC 3339 格式。 */
  UpdateTime?: string;
}

/** Session 快照状态 */
declare interface SessionState {
  /** 自定义状态 JSON 对象字符串 */
  CustomState?: string;
}

/** Volume 真实存储信息；Cos、Cfs 等类型字段必须且只能设置一个 */
declare interface Storage {
  /** 真实 COS 存储来源 */
  Cos?: CosSource | null;
  /** 真实 CFS 存储来源 */
  Cfs?: CfsSource | null;
  /** AgentCBS 配置 */
  AgentCbs?: AgentCbsSource;
}

/** 沙箱工具中实例存储挂载配置 */
declare interface StorageMount {
  /** 存储挂载配置名称 */
  Name?: string;
  /** 存储配置 */
  StorageSource?: StorageSource | null;
  /** 沙箱实例本地挂载路径 */
  MountPath?: string;
  /** 存储挂载读写权限配置，默认为false */
  ReadOnly?: boolean;
  /** Volume的引用 */
  Volume?: VolumeRef | null;
  /** VolumeTemplate 的引用以及派生规则 */
  VolumeTemplate?: VolumeTemplateRef | null;
}

/** 挂载存储配置 */
declare interface StorageSource {
  /** 对象存储桶配置 */
  Cos?: CosStorageSource;
  /** 镜像卷配置 */
  Image?: ImageStorageSource;
  /** 文件存储配置 */
  Cfs?: CfsStorageSource;
  /** AgentBucket 存储配置 */
  AgentBucket?: AgentBucketStorageSource;
}

/** VolumeTemplate 存储规格；Cos、Cfs 等类型字段必须且只能设置一个 */
declare interface StorageSpec {
  /** COS 模板存储规格。入参限制：StorageType 为 Cos 时使用，与 Cfs、AgentCbs 互斥。 */
  Cos?: CosSpec | null;
  /** CFS 模板存储规格。入参限制：StorageType 为 Cfs 时使用，与 Cos、AgentCbs 互斥。 */
  Cfs?: CfsSpec | null;
  /** AgentCBS 模板存储规格。入参限制：StorageType 为 AgentCbs 时使用，与 Cos、Cfs 互斥。 */
  AgentCbs?: AgentCbsSpec;
}

/** 标签 */
declare interface Tag {
  /** 标签键 */
  Key?: string;
  /** 标签值 */
  Value?: string;
}

/** 沙箱工具VPC相关配置 */
declare interface VPCConfig {
  /** VPC子网ID列表 */
  SubnetIds?: string[];
  /** 安全组ID列表 */
  SecurityGroupIds?: string[];
}

/** 沙箱存储 */
declare interface Volume {
  /** 数据卷唯一标识。参数格式：以 vol- 开头，后接 UUID 字符串。请使用接口返回的完整 ID。 */
  VolumeId: string | null;
  /** Volume 名称 */
  VolumeName: string | null;
  /** 数据卷访问模式。枚举值：ReadWriteOnce： 同一个数据卷同一时间仅允许一个沙箱实例读写挂载。ReadWriteMany： 允许多个沙箱实例同时读写挂载同一个数据卷。ReadOnlyMany： 允许多个沙箱实例同时只读挂载同一个数据卷。访问模式约束同一个数据卷的并发挂载能力。AgentCBS 数据卷使用 ReadWriteOnce。 */
  AccessMode: string | null;
  /** 数据卷回收策略。枚举值：Retain： 沙箱实例停止后保留数据卷。Delete： 沙箱实例停止后自动删除模板派生的 ReadWriteOnce 数据卷记录；不会删除 COS/CFS 底层数据。独立创建的数据卷使用 Retain；模板派生数据卷继承模板策略。ReadWriteMany 和 ReadOnlyMany 数据卷不会因单个实例停止而自动回收。 */
  ReclaimPolicy: string | null;
  /** 数据卷生命周期状态。枚举值：CREATING： 创建中。ACTIVE： 可供引用和挂载。DELETING： 删除中。DELETED： 已删除。FAILED： 创建失败。该字段不区分已挂载和未挂载；ReadWriteOnce 数据卷的当前挂载实例见 MountedInstanceId。 */
  Status: string | null;
  /** 数据卷存储类型。枚举值：Cos： COS 对象存储。Cfs： CFS 文件存储，包含 AgentCFS。AgentCbs： AgentCBS 数据盘。Storage 中的对应成员与该值一致。AgentCFS 使用 Cfs 类型。 */
  StorageType: string | null;
  /** 真实存储信息；内部类型字段与 StorageType 一致 */
  Storage: Storage | null;
  /** 派生数据卷的来源存储模板 ID。参数格式：volt-xxxxxxxx。仅模板派生的数据卷返回；独立创建的数据卷不返回。 */
  VolumeTemplateId?: string | null;
  /** 模板派生数据卷实际使用的复用键。与来源模板共同标识派生卷的复用身份，独立创建的数据卷不返回。未显式指定复用键时，ReadWriteOnce 使用系统生成的唯一键，ReadWriteMany 和 ReadOnlyMany 使用 __shared__。 */
  ReuseKey?: string | null;
  /** AgentCBS 数据盘容量。参数格式：正整数后接 Gi，不包含前导零。仅 AgentCbs 类型使用该字段；COS/CFS 数据卷不返回。 */
  Capacity?: string | null;
  /** Standalone 自有标签；派生 Volume 投影模板标签 */
  Tags?: Tag[] | null;
  /** 数据卷创建时间。参数格式：UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。 */
  CreatedAt?: string | null;
  /** 数据卷更新时间。参数格式：UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。 */
  UpdatedAt?: string | null;
  /** 数据卷预留的存储访问角色 ARN。当前仅保存并返回该配置，不作为数据卷存储凭证来源；实际凭证仍使用 SandboxTool.RoleArn。未配置时不返回。 */
  StorageRoleArn?: string | null;
  /** 当前挂载该 ReadWriteOnce 数据卷的沙箱实例 ID。未挂载或访问模式不是 ReadWriteOnce 时不返回。 */
  MountedInstanceId?: string;
}

/** 对 Volume 的引用，其中 Name 或 Id 之一必须不为空 */
declare interface VolumeRef {
  /** Volume 名称；服务端在当前认证 AppId 下解析为稳定 VolumeId */
  VolumeName?: string | null;
  /** 稳定 Volume ID，格式 vol-xxxxxxxx */
  VolumeId?: string | null;
}

/** 沙箱存储模板 */
declare interface VolumeTemplate {
  /** 存储模板 ID。参数格式：volt-xxxxxxxx。 */
  VolumeTemplateId: string | null;
  /** 存储模板名称。参数格式：仅支持小写字母、数字、连字符（-）和下划线（_），且必须以小写字母或数字开头。入参限制：长度为 1～128 个字符；同一账号内未删除的模板名称不可重复。 */
  VolumeTemplateName: string | null;
  /** 派生数据卷的访问模式。入参限制：AgentCBS 仅支持 ReadWriteOnce。枚举值：ReadWriteOnce： 同一数据卷同一时间仅允许一个沙箱实例挂载，可读写。ReadWriteMany： 支持多个沙箱实例读写。ReadOnlyMany： 支持多个沙箱实例只读挂载。 */
  AccessMode: string | null;
  /** 派生数据卷的回收策略。入参限制：AgentCBS 仅支持 Retain。枚举值：Retain： 实例停止后保留数据卷。Delete： 实例停止后回收其使用的派生 ReadWriteOnce 数据卷记录，不删除 COS/CFS 中的实际数据。ReadWriteMany 和 ReadOnlyMany 数据卷不随单个实例停止自动回收。 */
  ReclaimPolicy: string | null;
  /** 存储模板状态。枚举值：CREATING： 创建中。ACTIVE： 可用。DELETING： 删除中。FAILED： 创建失败。 */
  Status: string | null;
  /** 存储模板的存储规格。入参限制：Cos、Cfs、AgentCbs 必须且只能设置一个，并与 StorageType 对应。 */
  StorageSpec: StorageSpec | null;
  /** 存储类型。入参限制：StorageSpec 中对应类型的字段必须与本字段一致。枚举值：Cos： COS 对象存储。Cfs： CFS 文件存储。AgentCbs： AgentCBS 数据盘。Agent CFS 同样使用 Cfs 类型。 */
  StorageType: string | null;
  /** 派生数据卷的名称模板。参数格式：支持 ${reuse_key} 变量，不支持其他变量。新建模板的派生卷名称为“模板名称-替换复用键后的名称模板”。入参限制：最长 256 个字符。新建存储模板时必须且只能包含一次 ${reuse_key}；最终派生的数据卷名称不得超过 128 个字符。历史模板仍兼容原有命名规则。 */
  VolumeNamePattern?: string | null;
  /** AgentCBS 模板的兼容容量字段。参数格式：AgentCBS 容量使用无前导零的正整数加 Gi 后缀。入参限制：创建 AgentCBS 模板时应使用 StorageSpec.AgentCbs.Capacity；同时填写本字段时，两者必须一致。更新时可通过本字段调整模板容量，仅影响此后新生成的数据卷，复用已有数据卷时容量不变。COS/CFS 不使用本字段限制容量。 */
  DefaultCapacity?: string | null;
  /** 预留的存储访问角色 ARN。入参限制：AgentCBS 不支持填写本字段。当前不作为挂载鉴权角色的来源。COS 挂载使用沙箱工具的 RoleArn。 */
  StorageRoleArn?: string | null;
  /** 存储模板的资源标签。 */
  Tags?: Tag[] | null;
  /** 存储模板创建时间。参数格式：采用 UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。 */
  CreatedAt?: string | null;
  /** 存储模板更新时间。参数格式：采用 UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。 */
  UpdatedAt?: string | null;
}

/** 对 VolumeTemplate 的引用 */
declare interface VolumeTemplateRef {
  /** VolumeTemplate 名称 */
  VolumeTemplateName: string | null;
  /** 复用键，可为字面量或 ${metadata.xxx} */
  ReuseKey?: string | null;
}

/** waa自定义配置项 */
declare interface WAAConfiguration {
  /** 自定义waa镜像ID */
  ImageId?: string;
  /** WAA 沙箱的桌面分辨率配置，单位为像素。 */
  Resolution?: Resolution;
  /** WAA 沙箱实例的一次性初始化脚本，在实例交付前执行。 */
  InitScript?: InitScript;
}

declare interface AcquireDeploymentTokenRequest {
  /** 目标 ACTIVE Deployment 的稳定 ID。 */
  DeploymentId: string;
}

declare interface AcquireDeploymentTokenResponse {
  /** 只用于目标 Deployment 数据面入口的短期 bearer Token，格式为 dpt_ 加非空、无 padding 的 Base64URL opaque 后缀。 */
  Token?: string;
  /** Token 的绝对过期时间，UTC、秒精度 RFC3339 格式。 */
  ExpiresAt?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AcquireSandboxInstanceTokenRequest {
  /** 沙箱实例ID，生成的访问Token将仅可用于访问此沙箱实例 */
  InstanceId: string;
}

declare interface AcquireSandboxInstanceTokenResponse {
  /** 访问Token */
  Token?: string;
  /** 过期时间 */
  ExpiresAt?: string;
  /** 除管控面envd端口(49983)以外端口的访问Token */
  TrafficToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AppendEventRequest {
  /** 会话所属空间 ID。 */
  SpaceId: string;
  /** 用户 ID。可通过调用方业务系统接口获取。 */
  UserId: string;
  /** 会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。 */
  SessionId: string;
  /** 事件内容。 */
  Event: EventInfo;
  /** Agent ID。可选。 */
  AgentId?: string;
}

declare interface AppendEventResponse {
  /** 事件信息。 */
  Event?: EventInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ApproveRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Version ID。 */
  VersionId: string;
  /** 动作留言；非空。 */
  Comment: string;
}

declare interface ApproveRegistryRecordResponse {
  /** 更新后的 Version。 */
  Version?: CloudRecordVersion;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CancelRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Version ID。 */
  VersionId: string;
  /** 动作留言；非空。 */
  Comment: string;
}

declare interface CancelRegistryRecordResponse {
  /** 更新后的 Version。 */
  Version?: CloudRecordVersion;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAPIKeyRequest {
  /** API密钥名称，方便用户记忆 */
  Name?: string;
}

declare interface CreateAPIKeyResponse {
  /** 用户传入的API密钥名称，方便用户记忆 */
  Name?: string;
  /** 生成的API密钥，仅返回此一次，后续无法获取 */
  APIKey?: string;
  /** API密钥ID */
  KeyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDeploymentRequest {
  /** 唯一的 Deployment 名称，必须符合 DNS-1123 命名规范，创建后不可修改。 */
  DeploymentName: string;
  /** 用于关联 Sandbox Tool 的标识，格式为 sdt- 加 8 位小写 base36 字符。 */
  ToolId?: string;
  /** 伸缩配置；省略的成员由服务端补全默认值。 */
  ScalingConfiguration?: ScalingConfiguration;
  /** 空闲生命周期配置；省略的成员由服务端补全默认值。 */
  LifecycleConfiguration?: LifecycleConfiguration;
  /** Affinity 配置；省略或空 Mode 表示不启用。 */
  AffinityConfiguration?: AffinityConfiguration;
  /** 标签 */
  Tags?: Tag[];
}

declare interface CreateDeploymentResponse {
  /** 已创建并完成默认值物化的 Deployment。 */
  Deployment?: Deployment;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePreCacheImageCleanupPolicyRequest {
  /** 策略名 */
  Name: string;
  /** 闲置过期时间参数格式：正数 m/h/d */
  IdleTTL: string;
  /** 镜像仓库地址入参限制：精准匹配，不传或空串表示不限，最多 255 字符 */
  RegistryHost?: string;
  /** 镜像仓库名入参限制：正则匹配，最多 256 字符，编译后指令数不超过 128，账号全部启用策略合计不超过 1280；不传或空串表示全部 Repo */
  RepoPattern?: string;
  /** 策略启用配置枚举值：true： 启用策略false： 禁用策略默认值：true */
  Enabled?: boolean;
}

declare interface CreatePreCacheImageCleanupPolicyResponse {
  /** 清理策略详情 */
  CleanupPolicy?: PreCacheImageCleanupPolicy;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePreCacheImageTaskRequest {
  /** 镜像地址。仅支持 repository:tag、repository@sha256:<64 位摘要> 或 repository:tag@sha256:<64 位摘要>。 */
  Image: string;
  /** 镜像仓库类型：enterprise、personal、custom枚举值：enterprise： tcr 企业容器镜像服务personal： ccr 个人容器镜像服务 */
  ImageRegistryType: string;
  /** 镜像仓库配置 */
  ImageRegistryConfig?: ImageRegistryConfig;
  /** 镜像预热类型枚举值：image： 镜像预热image_volume： 镜像卷预热默认值：image */
  PreCacheType?: string;
  /** 镜像或镜像卷的闲置清理设置。枚举值：inherit： 继承账号配置的自动清理策略0： 永不自动清理正整数加 m/h/d： 空闲相应时间后自动清理默认值：inherit新建资源时，未传此参数则继承账号策略。重复预热并复用已有资源时，未传此参数则保留原设置。 */
  IdleTTL?: string;
}

declare interface CreatePreCacheImageTaskResponse {
  /** 镜像地址 */
  Image?: string;
  /** 镜像 Digest */
  ImageDigest?: string;
  /** 镜像仓库类型：enterprise、personal。 */
  ImageRegistryType?: string;
  /** 预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。使用此 ID 调用 DescribePreCacheImageTask 查询进度。查询镜像卷时，同时指定 PreCacheType 为 image_volume。 */
  PreCacheImageId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRegistryRecordRequest {
  /** 所属 Registry ID。 */
  RegistryId: string;
  /** Record 名称，长度 1..255，同一租户、Registry 内按规范化 Name 唯一（大小写不敏感）；软删除后允许复用。 */
  Name: string;
  /** 资产类型。取值包括 MCP、A2A、AGUI、CUSTOM、AGENT_SKILLS 和 PLUGIN。Record 创建后不可修改。PLUGIN 按通用文件资产保存，由运行端解析和加载。 */
  DescriptorType: string;
  /** Record 描述，最大 4096 字符，可选，默认空。 */
  Description?: string;
  /** Revision 1 的展示名称，可选。 */
  VersionName?: string;
  /** DescriptorType=MCP 时必填，其他类型禁止。 */
  MCPSource?: CloudMCPSourceInput;
  /** DescriptorType=A2A 或 AGUI 时必填，其他类型禁止。 */
  AgentSource?: CloudAgentSourceInput;
  /** DescriptorType=AGENT_SKILLS 时必填，其他类型禁止。 */
  SkillSource?: CloudSkillSourceInput;
  /** DescriptorType=CUSTOM 时必填，其他类型禁止。内容必须是 JSON object 字符串；服务端解析后写入 CloudRecordVersion.Descriptors，Version 的 SourceType 固定为 MANUAL、SourceConfig 固定为空对象。 */
  CustomDescriptors?: string;
  /** Plugin 通用文件来源。DescriptorType=PLUGIN 时必填，其他类型禁止。入参限制：Create 仅支持 Type=FILE；声明 SizeBytes 为 1..54525952 字节，可选 SHA256 为 64 位小写十六进制摘要。Registry 保存原始文件，不校验插件内容格式或语义；由运行端解析和加载。Skill 继续使用原 SkillSource。 */
  FileSource?: CloudFileSourceInput;
  /** 本版本支持的 HarnessVersionReference 对象列表；每项包含 HarnessEngine 和 HarnessEngineVersion，原样使用 DescribeHarnessEngineList 返回的选项。入参限制：两个字段均必填，各为 1 至 128 字符的精确值，区分大小写，不含空白、通配符或版本范围；最多 128 项，按引擎与版本二元组去重。不接受旧字符串数组、null、缺少字段或额外字段。省略或空数组表示未声明，不继承前一版本，不代表支持所有 Harness。兼容性按同一对象的引擎与版本共同判断。修改兼容声明需创建新 Version，文件资产可通过 FileSource.Type=VERSION 复用制品。 */
  SupportedHarnessVersions?: HarnessVersionReference[];
  /** 版本元数据的 Name/Value 对象数组。参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.<key> 按完整小写名称精确筛选，规则不变。 */
  Metadata?: MetadataEntry[];
}

declare interface CreateRegistryRecordResponse {
  /** 新 Record ID。 */
  RecordId?: string | null;
  /** 新建的 Record 详情。 */
  Record?: CloudRecord;
  /** 本次创建的 Revision 1 Version 详情。 */
  Version?: CloudRecordVersion;
  /** 文件上传预签名 URL。使用文件上传方式创建 Skill 或 Plugin 版本时返回；Plugin 文件使用 application/octet-stream 上传。 */
  UploadURL?: string | null;
  /** 文件上传链接的过期时间，使用文件上传方式创建 Skill 或 Plugin 版本时返回。参数格式：ISO 8601 UTC，例如 2026-10-21T15:30:08Z。 */
  ExpireTime?: string | null;
  /** 文件版本的内容状态，使用文件上传方式创建 Skill 或 Plugin 版本时返回。创建上传会话后通常为 UPLOADING；文件处理完成后为 READY，失败为 FAILED。 */
  ContentStatus?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRegistryRequest {
  /** 同一 AppId + Region 唯一、长度 1–255 */
  Name: string;
  /** 描述文本；最长 4096。 */
  Description?: string;
  /** 审批模式；创建时确定，创建后不可修改；省略时默认为 AUTO，枚举值区分大小写。 */
  ApprovalMode?: string;
  /** 创建时绑定的腾讯云自定义标签；Key 不可重复；最多 10 个。 */
  Tags?: CloudTag[];
}

declare interface CreateRegistryResponse {
  /** 创建成功的 Registry ID。 */
  RegistryId?: string;
  /** Registry 详细信息。 */
  Registry?: CloudRegistry;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSandboxSnapshotRequest {
  /** 待制作快照的沙箱实例 ID */
  InstanceId?: string;
  /** 快照名称 */
  SnapshotName?: string;
  /** 制作快照时是否包含内存状态 */
  Memory?: boolean;
  /** 云资源标签 */
  Tags?: Tag[];
  /** 幂等 token */
  ClientToken?: string;
}

declare interface CreateSandboxSnapshotResponse {
  /** 沙箱快照 */
  Snapshot?: SandboxSnapshot;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSandboxToolRequest {
  /** 沙箱工具名称，长度 1-50 字符，支持英文、数字、下划线和连接线。同一 AppId 下沙箱工具名称必须唯一 */
  ToolName: string;
  /** 沙箱工具类型，目前支持：browser、code-interpreter、custom等枚举值：browser： browsercode-interpreter： code-interpretermobile： mobileosworld： osworldcustom： customswebench： swebenchaio： aioandroid-world： android-worldwaa： waa */
  ToolType: string;
  /** 网络配置 */
  NetworkConfiguration: NetworkConfiguration;
  /** 沙箱工具描述，最大长度 200 字符 */
  Description?: string;
  /** 默认超时时间，支持格式：5m、300s、1h 等，不指定则使用系统默认值（5 分钟）。最大 24 小时 */
  DefaultTimeout?: string;
  /** 标签规格，为沙箱工具绑定标签，支持多种资源类型的标签绑定 */
  Tags?: Tag[];
  /** 幂等性 Token，长度不超过 64 字符 */
  ClientToken?: string;
  /** 角色ARN */
  RoleArn?: string;
  /** 沙箱工具存储配置 */
  StorageMounts?: StorageMount[];
  /** 沙箱工具自定义配置 */
  CustomConfiguration?: CustomConfiguration;
  /** 桌面电脑环境类沙箱配置 */
  ComputerConfiguration?: ComputerConfiguration;
  /** 沙箱工具日志推送相关配置 */
  LogConfiguration?: LogConfiguration;
  /** 常驻沙箱标识 */
  Persistent?: boolean;
}

declare interface CreateSandboxToolResponse {
  /** 创建的沙箱工具 ID */
  ToolId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSessionRequest {
  /** 会话所属空间 ID。 */
  SpaceId: string;
  /** 用户 ID。可通过调用方业务系统接口获取。 */
  UserId: string;
  /** Agent ID。可选。 */
  AgentId?: string;
  /** 会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。 */
  SessionId?: string;
  /** 会话标题，最大长度 256 字符。 */
  Title?: string;
  /** 初始会话状态。 */
  State?: SessionState;
  /** 创建会话时设置的初始元数据，以键值对数组形式表示。每个元素包含 Metadata 名称和对应值。入参限制：本参数可选，最多支持 64 项。Name 不能为空或重复，最大长度为 253 字节；Value 最大长度为 1024 字节，允许为空字符串。Metadata 序列化后的总大小不能超过 64 KiB。 */
  Metadata?: MetadataVar[];
}

declare interface CreateSessionResponse {
  /** 会话信息。 */
  Session?: SessionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSessionSpaceRequest {
  /** 会话空间名称，用于标识会话空间的业务用途。入参限制：必填；去除首尾空白后不能为空；最大长度为 128 个字符。建议名称包含业务和环境信息，便于识别和管理。 */
  Name: string;
  /** 会话空间描述，用于补充说明会话空间的业务用途。入参限制：选填；最大长度为 512 个字符。未传入时创建为空描述。 */
  Description?: string;
  /** 创建 SessionSpace 时为资源绑定标签。 */
  Tags?: Tag[];
}

declare interface CreateSessionSpaceResponse {
  /** 创建成功后的会话空间完整信息。接口成功时一定返回；接口失败时返回 Error，不会返回该字段。 */
  SessionSpace?: SessionSpaceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVolumeRequest {
  /** 数据卷名称 */
  VolumeName: string;
  /** 访问模式：ReadWriteOnce、ReadWriteMany 或 ReadOnlyMany枚举值：ReadWriteOnce： 单实例独占读写ReadWriteMany： 多实例共享读写ReadOnlyMany： 多实例共享只读 */
  AccessMode: string;
  /** 存储类型，例如 Cos、Cfs、AgentBucket；StorageSpec 或 Storage 中对应类型的字段必须与该值一致；Volume 必填，模板派生 Volume 从 VolumeTemplate 继承枚举值：Cos： 使用 Cos 作为 Volume 存储后端Cfs： 使用 Cfs 作为存储后端 */
  StorageType: string;
  /** Volume 的真实存储信息 */
  Storage: Storage;
  /** 标签 */
  Tags?: Tag[];
  /** 幂等 Token，最长 64 字符 */
  ClientToken?: string;
  /** 访问底层存储使用的角色 ARN （暂未使用，目前使用沙箱工具的角色ARN） */
  StorageRoleArn?: string;
}

declare interface CreateVolumeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVolumeTemplateRequest {
  /** volume 模板名称 */
  VolumeTemplateName: string;
  /** 访问模式：ReadWriteOnce、ReadWriteMany 或 ReadOnlyMany枚举值：ReadWriteOnce： 单实例独占读写ReadWriteMany： 多实例共享读写ReadOnlyMany： 多实例共享只读 */
  AccessMode: string;
  /** 回收策略：Retain 或 Delete枚举值：Retain： 派生出的 Volume 在被沙箱使用后会保留Delete： 派生出的 Volume 在沙箱删除后会跟随删除 */
  ReclaimPolicy: string;
  /** 模板存储规格；内部类型字段与 StorageType 一致 */
  StorageSpec: StorageSpec;
  /** 存储类型，例如 Cos、Cfs、AgentBucket、AgentCBS；StorageSpec 或 Storage 中对应类型的字段必须与该值一致 */
  StorageType: string;
  /** 派生 Volume 名称模板，可包含 ${reuse_key} */
  VolumeNamePattern?: string;
  /** 预留容量字段，COS/CFS 不生效 */
  DefaultCapacity?: string;
  /** 访问底层存储使用的角色 ARN */
  StorageRoleArn?: string;
  /** 资源标签 */
  Tags?: Tag[];
  /** 幂等 Token，最长 64 字符 */
  ClientToken?: string;
}

declare interface CreateVolumeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAPIKeyRequest {
  /** 需要删除的API密钥ID */
  KeyId: string;
}

declare interface DeleteAPIKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDeploymentRequest {
  /** 待删除的 Deployment ID。 */
  DeploymentId: string;
}

declare interface DeleteDeploymentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteGPUResourceGroupRequest {
  /** 待删除的 GPU 资源组 ID，必填、非空，最多 64 字节。资源组必须属于当前租户，且已清空有效 GPU 实例、占用绑定和关联沙箱工具。 */
  ResourceGroupId: string;
}

declare interface DeleteGPUResourceGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePreCacheImageCleanupPolicyRequest {
  /** 清理策略ID */
  CleanupPolicyId: string;
}

declare interface DeletePreCacheImageCleanupPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePreCacheImageRequest {
  /** 镜像地址 */
  Image?: string;
  /** 镜像摘要。按镜像参数定位时，请使用创建预热任务返回的 ImageDigest。 */
  ImageDigest?: string;
  /** 镜像仓库类型：enterprise、personal、custom 。枚举值：enterprise： tcr 企业容器镜像服务personal： ccr 个人容器镜像服务 */
  ImageRegistryType?: string;
  /** 预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。按 ID 卸载镜像卷须同时指定 PreCacheType 为 image_volume。也可改用 Image、ImageDigest 和 ImageRegistryType 三个参数定位，两种方式互斥。 */
  PreCacheImageId?: string;
  /** 预热资源类型枚举值：image： 普通镜像image_volume： 镜像卷默认值：image卸载镜像卷时请指定 image_volume。仅卸载当前账号的预热记录，保留底层镜像卷，资源被引用时不能卸载。 */
  PreCacheType?: string;
}

declare interface DeletePreCacheImageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** 可选。传入时只删除 Record 下指定 Version（软删除）；省略时删除整个 Record。显式传入空字符串或 null 返回 InvalidParameter.VersionId，不得回退为删除整个 Record。 */
  VersionId?: string;
  /** 删除原因，最大 1024 字符。删除单个 Version 时必填；删除整个 Record 时可选。 */
  Reason?: string;
}

declare interface DeleteRegistryRecordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRegistryRequest {
  /** Registry ID。 */
  RegistryId: string;
}

declare interface DeleteRegistryResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSandboxSnapshotRequest {
  /** 待删除的沙箱快照 ID */
  SnapshotId: string;
}

declare interface DeleteSandboxSnapshotResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSandboxToolRequest {
  /** 沙箱工具ID */
  ToolId: string;
}

declare interface DeleteSandboxToolResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSessionRequest {
  /** 会话所属空间 ID。 */
  SpaceId: string;
  /** 用户 ID。可通过调用方业务系统接口获取。 */
  UserId: string;
  /** 会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。 */
  SessionId: string;
  /** Agent ID。可选。 */
  AgentId?: string;
}

declare interface DeleteSessionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSessionSpaceRequest {
  /** 需要删除的会话空间唯一标识。 */
  SpaceId: string;
}

declare interface DeleteSessionSpaceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteVolumeRequest {
  /** 稳定 Volume ID，格式 vol-xxxxxxxx */
  VolumeId?: string;
  /** volume 名称 和 VolumeId 二选一 */
  VolumeName?: string;
}

declare interface DeleteVolumeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteVolumeTemplateRequest {
  /** 稳定 VolumeTemplate ID，格式 volt-xxxxxxxx */
  VolumeTemplateId?: string;
  /** Template 名称 和 VolumeTemplateId 二选一 */
  VolumeTemplateName?: string;
}

declare interface DeleteVolumeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAPIKeyListRequest {
}

declare interface DescribeAPIKeyListResponse {
  /** API密钥简略信息列表。 */
  APIKeySet?: APIKeyInfo[];
  /** 列表中API密钥数量 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAsyncTaskRequest {
  /** 异步任务 ID。查询变配结果时，传入 ResizeSandboxInstance 返回的 ResizeTaskId。未传入时须同时指定 TaskType 和 ResourceId。 */
  TaskId?: string;
  /** 异步任务类型。沙箱实例变配使用 SANDBOX_INSTANCE_RESIZE。按实例查询时须同时指定 ResourceId。 */
  TaskType?: string;
  /** 任务关联的资源 ID。查询沙箱实例变配任务时填写实例 ID，并指定 TaskType。未指定 TaskId 时返回该实例最近一次变配任务。 */
  ResourceId?: string;
}

declare interface DescribeAsyncTaskResponse {
  /** 任务状态。NOT_FOUND 表示未找到匹配任务，PROCESSING 表示处理中，SUCCEEDED 表示成功，FAILED 表示失败。失败时可查看 AsyncTask.Error。 */
  TaskStatus?: string;
  /** 匹配的异步任务信息。TaskStatus 为 NOT_FOUND 时不返回此字段。 */
  AsyncTask?: AsyncTask;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeploymentListRequest {
  /** 分页偏移量，默认 0，必须大于等于 0。 */
  Offset?: number;
  /** 分页返回数量，默认 20，范围 1..200。 */
  Limit?: number;
  /** 查询过滤条件。Filter.Name 枚举值：deployment-id：按 DeploymentId 精确匹配deployment-name：按 DeploymentName 精确匹配deployment-name-like：按 DeploymentName 进行普通文本包含匹配，%、_ 等字符没有通配语义tool-id：按 ToolId 精确匹配status：按 Deployment 状态精确匹配，支持 ACTIVE、DELETING、DELETE_FAILED所有匹配均区分大小写。不同 Filter 之间为 AND，同一 Filter 的 Values 之间为 OR。 */
  Filters?: Filter[];
}

declare interface DescribeDeploymentListResponse {
  /** 当前页完整 Deployment；无匹配时为空数组。 */
  DeploymentSet?: Deployment[];
  /** 应用 Filters 后、分页前的结果总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeploymentRequest {
  /** 待查询的 Deployment ID。 */
  DeploymentId: string;
}

declare interface DescribeDeploymentResponse {
  /** 完整 Deployment。 */
  Deployment?: Deployment;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEventCenterEventsRequest {
  /** 事件筛选条件，用于按事件来源、对象、类型、级别及工具等信息查询事件。入参限制：最多支持 12 个筛选条件，同名筛选条件不可重复；每个条件支持 1～20 个值，每个值非空且不超过 256 字节。支持的筛选字段：Source、ObjectType、ObjectId、EventType、EventLevel、Reason、EventId、ToolId、ToolType、Message。 */
  Filters?: Filter[];
  /** 查询开始时间，包含该时间点。参数格式：RFC3339 格式，例如 2026-10-23T13:28:00Z。入参限制：必须早于 EndTime，且不能早于当前时间前 7 天。默认值：不传时默认为 EndTime 前 1 小时。 */
  StartTime?: string;
  /** 查询结束时间，不包含该时间点。参数格式：RFC3339 格式，例如 2026-10-23T14:28:00Z。入参限制：必须晚于 StartTime，不应晚于当前时间。默认值：不传时默认为当前时间。查询范围为 [StartTime, EndTime)。 */
  EndTime?: string;
  /** 分页偏移量。取值范围：[0, 10000]默认值：0Raw 模式按去重后的事件分页，Aggregate 模式按聚合结果分页。 */
  Offset?: number;
  /** 单次返回的最大结果条数。取值范围：[1, 100]默认值：10 */
  Limit?: number;
  /** 事件结果的时间排序方向。枚举值：Asc： 按时间升序排列，较早的事件在前。Desc： 按时间降序排列，较新的事件在前。默认值。默认值：DescRaw 模式按事件发生时间排序；Aggregate 模式按聚合结果最近发生时间排序。 */
  Order?: string;
  /** 事件查询模式。枚举值：Raw： 明细模式，返回去重后的事件明细。默认值。Aggregate： 聚合模式，返回聚合结果及事件数量、首次和最近发生时间；生命周期事件仍逐条展示。默认值：RawRaw 返回去重后的事件明细；Aggregate 返回聚合结果。 */
  Mode?: string;
}

declare interface DescribeEventCenterEventsResponse {
  /** 本次查询返回的事件明细或聚合结果列表。无匹配结果时返回空数组。 */
  Events?: EventItem[];
  /** 符合查询条件的结果总数，不受 Offset 和 Limit 影响。Raw 模式为去重后的事件总数，Aggregate 模式为聚合结果总数。 */
  TotalCount?: number;
  /** 本次查询实际使用的开始时间，RFC3339 格式，包含该时间点。 */
  StartTime?: string;
  /** 本次查询实际使用的结束时间，RFC3339 格式，不包含该时间点。 */
  EndTime?: string;
  /** 本次查询实际使用的模式。枚举值：Raw： 明细模式。Aggregate： 聚合模式。 */
  Mode?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEventsRequest {
  /** 会话所属空间 ID。 */
  SpaceId: string;
  /** 用户 ID。可通过调用方业务系统接口获取。 */
  UserId: string;
  /** 会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。 */
  SessionId: string;
  /** Agent ID。可选。 */
  AgentId?: string;
  /** 事件作者。取值示例：user、assistant、tool。 */
  Author?: string;
  /** 起始时间，仅返回该时间之后的事件，使用 RFC3339 格式，最大长度 64 字符。 */
  AfterTimestamp?: string;
  /** 分页偏移量，默认为 0。 */
  Offset?: number;
  /** 返回数量，默认为 50，最大值为 200。 */
  Limit?: number;
}

declare interface DescribeEventsResponse {
  /** 事件列表。 */
  Events?: EventInfo[];
  /** 符合条件的事件总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGPUResourceGroupsRequest {
  /** 过滤条件，最多 10 项，Name 不可重复，每项 Values 为 1–10 个值。不同 Name 为 AND、同一 Values 为 OR。支持 resource-group-id（精确 ID）、resource-group-name（精确名称）、resource-group-name-like（普通文本子串，% 和 _ 不作为通配符）、gpu-type、gpu-num、cpu、memory。ID/GPUType 最多 64 字节，名称最多 128 字节；gpu-num 为正整数字符串，cpu/memory 为正数字符串，单位核/GiB。 */
  Filters?: Filter[];
  /** 分页偏移量，默认为 0，必须大于等于 0。 */
  Offset?: number;
  /** 每页条数，省略或传 0 时取 100；非零取值范围 1–500。 */
  Limit?: number;
}

declare interface DescribeGPUResourceGroupsResponse {
  /** 匹配的资源组列表；无匹配时为 []。 */
  ResourceGroups?: GPUResourceGroup[];
  /** 匹配的资源组总数，分页前计算。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGPUResourceSpecsRequest {
  /** GPU 类型标识，例如 5090d；指定时必须同时提供 CPU、Memory、GPUNum。 */
  GPUType?: string;
  /** CPU 核数，必须为正数；与 GPUType、Memory、GPUNum 同时提供。 */
  CPU?: number;
  /** 主机内存 GiB，必须为正数；与 GPUType、CPU、GPUNum 同时提供。 */
  Memory?: number;
  /** 单台 GPU 卡数，必须为正整数；与 GPUType、CPU、Memory 同时提供。 */
  GPUNum?: number;
  /** 分页偏移量，默认为 0，必须大于等于 0。 */
  Offset?: number;
  /** 每页条数，省略或传 0 时取 100；非零取值范围 1–500。 */
  Limit?: number;
}

declare interface DescribeGPUResourceSpecsResponse {
  /** 可售规格与额度列表；无可售规格时为 []。 */
  GPUResourceSpecSet?: GPUResourceSpec[];
  /** 筛选后、分页前的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGPUResourcesRequest {
  /** 按资源组 ID 过滤，可省略，最多 64 字节。 */
  ResourceGroupId?: string;
  /** 按GPU资源 ID 过滤，最多 500 个，每个为非空字符串且最多 64 字节；值之间为 OR，与其他条件为 AND。 */
  ResourceIds?: string[];
  /** 按GPU状态过滤，可省略。大小写敏感：Delivering、Active、Isolated、Destroying。 */
  State?: string;
  /** 按占用状态过滤，可省略。大小写敏感：Idle、Allocating、InUse、Returning、Unavailable。 */
  AllocationState?: string;
  /** 分页偏移量，默认为 0，必须大于等于 0。 */
  Offset?: number;
  /** 每页条数，省略或传 0 时取 100；非零取值范围 1–500。 */
  Limit?: number;
}

declare interface DescribeGPUResourcesResponse {
  /** GPU 资源列表；每台一条，无匹配时为 []。 */
  Resources?: GPUResource[];
  /** 筛选后、分页前的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePreCacheImageCleanupPolicyListRequest {
  /** 策略 ID 列表入参限制：最多 100 个，每个 1～64 字符；指定时 Offset、Limit、Filters 不生效，不存在或已删除的 ID 被忽略 */
  CleanupPolicyIds?: string[];
  /** 过滤器入参限制：Filter={Name:String,Values:String[]}；最多 10 个 Filter，每个 Filter 的 Name 和 Values 必填，Values 最多 10 个、每个最多 255 字符 */
  Filters?: Filter[];
  /** 偏移值默认值：0 */
  Offset?: number;
  /** 返回数量限制取值范围：[1, 100]默认值：20 */
  Limit?: number;
}

declare interface DescribePreCacheImageCleanupPolicyListResponse {
  /** 清理策略集合 */
  CleanupPolicySet?: PreCacheImageCleanupPolicy[];
  /** 返回策略数单位：个 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePreCacheImageListRequest {
  /** 查询过滤条件。支持 pre-cache-image-id、image、image-digest、image-registry-type、status 和 source-type。入参限制：最多传入 10 项。仅普通镜像支持 pre-cache-image-repository-id，镜像卷不支持该条件。不同条件之间为“且”，同一条件的多个取值之间为“或”。image 按前缀匹配，不传 status 时返回所有状态。 */
  Filters?: Filter[];
  /** 返回数据列数取值范围：[1, 100]默认值：20 */
  MaxResults?: number;
  /** NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。 */
  NextToken?: string;
  /** 默认 false；仅控制是否返回精确总数 */
  NeedTotalCount?: boolean;
  /** 返回数量取值范围：[1, 100]默认值：20 */
  Limit?: number;
  /** 普通分页的起始偏移量默认值：0取值为非负整数，查询镜像卷时最大为 20000。与 Limit 配合使用，不能与 MaxResults 或 NextToken 同时使用。 */
  Offset?: number;
  /** 预热资源类型枚举值：image： 普通镜像image_volume： 镜像卷默认值：image查询镜像卷时请指定 image_volume。一次仅查询一种资源。 */
  PreCacheType?: string;
}

declare interface DescribePreCacheImageListResponse {
  /** 镜像预热总数 */
  TotalCount?: number;
  /** 镜像预热列表 */
  PreCacheImageList?: PreCacheImage[];
  /** 如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。 */
  NextToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePreCacheImageTaskRequest {
  /** 镜像地址 */
  Image?: string;
  /** 镜像仓库类型：enterprise、personal、custom 。枚举值：enterprise： tcr 企业容器镜像服务personal： ccr 个人容器镜像服务 */
  ImageRegistryType?: string;
  /** 镜像 Digest */
  ImageDigest?: string;
  /** 预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。查询镜像卷时须指定 PreCacheType 为 image_volume。按 ID 查询时不可同时传入 Image、ImageDigest、ImageRegistryType、Scopes 或 ImageRegistryConfig。 */
  PreCacheImageId?: string;
  /** 镜像预热类型枚举值：image： 镜像预热image_volume： 镜像卷预热默认值：image */
  PreCacheType?: string;
}

declare interface DescribePreCacheImageTaskResponse {
  /** 镜像地址 */
  Image?: string;
  /** 镜像 Digest */
  ImageDigest?: string;
  /** 镜像仓库类型：enterprise、personal。 */
  ImageRegistryType?: string;
  /** 普通镜像或镜像卷的预热状态。枚举值：Pending： 等待预热Processing： 预热中Success： 预热成功Failed： 预热失败Cancelled： 已取消Deleted： 已删除或已卸载Isolated： 已隔离，仅适用于普通镜像 */
  Status?: string;
  /** 镜像预热状态描述 */
  Message?: string;
  /** 镜像预热创建时间 */
  CreateTime?: string;
  /** 预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。命中已登记的预热资源时返回。仅按镜像参数查到尚未登记的结果时，不返回此字段。 */
  PreCacheImageId?: string;
  /** 镜像预热资源的来源类型，取值为 EXPLICIT、AUTO枚举值：EXPLICIT： 手动创建AUTO： 自动创建TCR_AUTO： TCR自动预热 */
  SourceType?: string;
  /** 镜像预热存储大小单位：Byte */
  CachedImageSizeBytes?: number;
  /** 镜像预热完成时间 */
  ReadyTime?: string;
  /** 该预热镜像最近一次被沙箱实例使用时间 */
  LastUsedTime?: string;
  /** 镜像预热闲置清理时间枚举值：inherit： 继承账号配置的自动清理策略0： 永不自动清理正整数加 m/h/d： 空闲相应时间后自动清理 */
  IdleTTL?: string;
  /** 预计过期清理时间 */
  ExpireTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQuotaOverviewRequest {
  /** 分页偏移量，从 0 开始，默认值为 0，必须大于等于 0。单位：偏移量 */
  Offset?: number;
  /** 每页返回的配额组数量单位：个 */
  Limit?: number;
  /** 配额组过滤条件 */
  Filters?: Filter[];
}

declare interface DescribeQuotaOverviewResponse {
  /** 主账号配额上限及全账号当前用量 */
  AccountQuotaOverview?: AccountQuotaOverview;
  /** 当前分页下的配额组配额与用量列表。没有数据时返回空数组。 */
  QuotaGroupSet?: QuotaGroupOverview[];
  /** 满足过滤条件的配额组总数，不受当前分页大小影响。单位：个 */
  TotalCount?: number;
  /** 本次查询完成时间，格式为 RFC3339 */
  DataTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryAuditLogListRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId?: string;
  /** Version ID；仅过滤 Version 维度动作，可选。 */
  VersionId?: string;
  /** Action 精确过滤（如 record.version.create），可选。 */
  ActionFilter?: string;
  /** 发起者过滤（主账号 UIN 或子账号 UIN），可选。 */
  Actor?: string;
  /** 起始时间；ISO 8601，可选。 */
  StartTime?: string;
  /** 结束时间；ISO 8601，可选。 */
  EndTime?: string;
  /** 分页起始偏移，默认 0。 */
  Offset?: number;
  /** 分页条数，默认 20，最大 100。 */
  Limit?: number;
}

declare interface DescribeRegistryAuditLogListResponse {
  /** Record 维度的审计日志。 */
  AuditLogSet?: CloudAuditLog[];
  /** 符合条件的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryListRequest {
  /** 分页起始偏移，默认 0。 */
  Offset?: number;
  /** 分页条数，默认 20，最大 100。 */
  Limit?: number;
  /** 过滤条件。Name 支持：name/search（模糊）、archived/status（true/false/all）、tag-key 和 tag:<key>；最多 6 个标签过滤组，每个标签过滤组最多 10 个 Values，同 Key 多值为 OR，不同 Key 为 AND。 */
  Filters?: CloudFilter[];
}

declare interface DescribeRegistryListResponse {
  /** Registry 对象数组。 */
  RegistrySet?: CloudRegistry[];
  /** 符合条件的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryRecordListRequest {
  /** RegistryId 必填。大写常量 MARKETPLACE 表示服务端主 YAML marketplace.registry_ids 配置的工具市场；真实 reg-xxx 表示具体 Registry。省略、空字符串、null 或其他大小写均拒绝。市场读取要求已认证身份，只返回配置来源内未删除、已审批的可读版本，文件还须 READY 和有效制品；不回退私有目录。 */
  RegistryId: string;
  /** 分页起始偏移，默认 0。 */
  Offset?: number;
  /** 分页条数，默认 20，最大 100。 */
  Limit?: number;
  /** 过滤条件。支持 Filter.Name：name/search（按 Record Name 模糊搜索）；其他名称返回 InvalidParameter.Filters.Name。 */
  Filters?: CloudFilter[];
}

declare interface DescribeRegistryRecordListResponse {
  /** Record 对象数组。 */
  RecordSet?: CloudRecord[];
  /** 符合条件的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryRecordRequest {
  /** RegistryId 必填。大写常量 MARKETPLACE 表示服务端主 YAML marketplace.registry_ids 配置的工具市场；真实 reg-xxx 表示具体 Registry。省略、空字符串、null 或其他大小写均拒绝。市场读取要求已认证身份，只返回配置来源内未删除、已审批的可读版本，文件还须 READY 和有效制品；不回退私有目录。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Version ID，与 Label 互斥。指定时返回该 Version；均省略时等价于 Label=stable。 */
  VersionId?: string;
  /** Label 名称，与 VersionId 互斥。指定时返回 Label 当前指向的 Version；均省略时等价于 stable。 */
  Label?: string;
}

declare interface DescribeRegistryRecordResponse {
  /** Record 元数据和全部 Label。 */
  Record?: CloudRecord;
  /** 根据 VersionId / Label 解析得到的完整 Version。 */
  Version?: CloudRecordVersion | null;
  /** 解析方式：DEFAULT_STABLE / LABEL / VERSION_ID。 */
  ResolvedBy?: string | null;
  /** 通过 Label 解析（ResolvedBy=LABEL 或 DEFAULT_STABLE）时返回该 Label 名称，例如 stable。 */
  ResolvedLabel?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryRecordVersionListRequest {
  /** 父 Registry ID，与 RecordId 同时省略或为空字符串时使用市场查询；两者均非空时使用普通查询。市场查询仅返回服务端 marketplace.registry_ids 配置来源的未删除资产的 APPROVED 版本；文件还需 READY 且制品可用。普通查询保持 AppID 隔离和原 CAM 权限，即使显式指定官方 Registry 也按普通权限处理。仅一个 ID 非空返回 InvalidParameter。 */
  RegistryId: string;
  /** Record ID。市场和普通 Registry 查询均可省略，提供时仅查询该 Record 的版本。省略时查询 RegistryId 所选范围内的可读版本。查询各 Record 的稳定版本时显式传 Filters 的 label=stable。 */
  RecordId?: string;
  /** 分页起始偏移，默认 0。 */
  Offset?: number;
  /** 分页条数，默认 20，最大 100。 */
  Limit?: number;
  /** 过滤条件。两种模式默认支持 label、search、descriptor_type、supported_harness_engine、supported_harness_version、metadata. 前缀、status、source_type；record_id 和 version_id 仅支持市场模式。同 key 多值 OR，不同 key AND。supported_harness_engine 与 supported_harness_version 必须同时提供，分别对 HarnessEngine 和 HarnessEngineVersion 区分大小写精确匹配，并命中 SupportedHarnessVersions 中同一个对象；禁止跨元素组合，未声明兼容性时不匹配，只提供其中一个返回 InvalidParameter.Filters。search 仅允许单个关键词，匹配 Record 名称或描述；label 匹配当前绑定版本。metadata. 后完整小写文本作为顶层 key，按字符串值精确匹配，不解析嵌套路径。status 支持 PREPARING/PENDING_APPROVAL/APPROVED/REJECTED/CANCELED；source_type 支持 MANUAL/URL_IMPORT/TAR_PACKAGE/FILE。未知或重复 key、空 Values、非法值拒绝。无 Filters 不默认 stable，市场默认浏览显式传 label=stable；筛选不能扩大可读范围。 */
  Filters?: CloudFilter[];
}

declare interface DescribeRegistryRecordVersionListResponse {
  /** 筛选和分页后的版本数组。普通模式指定 RecordId 时按 Revision 降序，普通跨 Record 查询与市场查询均按 CreateTime 降序、VersionId 升序。市场模式只返回公开字段。支持此版本契约的后端返回 SupportedHarnessVersions 和 Metadata 数组，未设置时返回空数组。Metadata 的每项由字符串 Name 和 Value 组成。无匹配时返回空数组。 */
  VersionSet?: CloudRecordVersion[];
  /** 符合条件的总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRegistryRequest {
  /** Registry ID。 */
  RegistryId: string;
}

declare interface DescribeRegistryResponse {
  /** Registry 详情。 */
  Registry?: CloudRegistry;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSandboxInstanceListRequest {
  /** 沙箱实例ID列表，指定要查询的实例。如果为空则查询所有实例。最大支持100个ID */
  InstanceIds?: string[];
  /** 沙箱工具ID，指定时查询该沙箱模板下的实例，为空则查询所有沙箱模板的实例 */
  ToolId?: string;
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100 */
  Limit?: number;
  /** 过滤条件 */
  Filters?: Filter[];
  /** 每次调用返回的最大结果数。如果查询返回的时候有NextToken返回，您可以使用NextToken值获取更多页结果， 当NextToke返回空或者返回的结果数量小于MaxResults时，表示没有更多数据了。允许的最大页面大小为 100。 */
  MaxResults?: number;
  /** 如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。每个分页令牌在 24 小时后过期。 */
  NextToken?: string;
  /** 是否返回符合当前查询条件的沙箱实例总数，仅在使用 MaxResults/NextToken 分页时生效。设置为 true 时，首次请求（NextToken 为空）计算并返回精确的 TotalCount；后续使用 NextToken 翻页时返回首次请求计算的 TotalCount，分页期间该值保持不变。重新发起不带 NextToken 的请求时将重新计算。使用 NextToken 翻页时，本参数及其他查询参数必须与首次请求保持一致。默认值为 false，此时 TotalCount 返回 0。 */
  NeedTotalCount?: boolean;
}

declare interface DescribeSandboxInstanceListResponse {
  /** 沙箱实例列表 */
  InstanceSet?: SandboxInstance[];
  /** 符合条件的实例总数 */
  TotalCount?: number;
  /** 如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。每个分页令牌在 24 小时后过期。 */
  NextToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSandboxInstancesRequest {
  /** 沙箱实例ID列表，指定要查询的实例。如果为空则查询所有实例。最大支持100个ID */
  InstanceIds: string[];
}

declare interface DescribeSandboxInstancesResponse {
  /** 沙箱实例列表 */
  InstanceSet?: SandboxInstance[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSandboxSnapshotListRequest {
  /** 待查询的沙箱快照 ID 列表 */
  SnapshotIds?: string[];
  /** 过滤条件 */
  Filters?: Filter[];
  /** 偏移量，与 NextToken 参数互斥 */
  Offset?: number;
  /** 返回数量上限 */
  Limit?: number;
  /** 分页偏移 token，与 Offset 参数互斥 */
  NextToken?: string;
  /** 每次调用返回的最大结果数。如果查询返回的时候有NextToken返回，您可以使用NextToken值获取更多页结果， 当NextToke返回空或者返回的结果数量小于MaxResults时，表示没有更多数据了。允许的最大页面大小为 100。 */
  MaxResults?: number;
}

declare interface DescribeSandboxSnapshotListResponse {
  /** 查询到的沙箱快照列表 */
  SnapshotSet?: SandboxSnapshot[];
  /** 查询到的沙箱快照数量 */
  TotalCount?: number;
  /** 分页偏移 token，可用于下一次查询 */
  NextToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSandboxToolListRequest {
  /** 沙箱工具ID列表，指定要查询的工具。如果为空则查询所有工具。最大支持100个ID */
  ToolIds?: string[];
  /** 偏移量，默认为0 */
  Offset?: number;
  /** 返回数量，默认为20，最大值为100 */
  Limit?: number;
  /** 过滤条件。支持 access-policy-id 按关联的访问策略 ID 反向查询；其他过滤条件沿用沙箱工具列表接口约定。 */
  Filters?: Filter[];
}

declare interface DescribeSandboxToolListResponse {
  /** 沙箱工具列表 */
  SandboxToolSet?: SandboxTool[];
  /** 符合条件的沙箱工具总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionRequest {
  /** 会话所属空间 ID。 */
  SpaceId: string;
  /** 用户 ID。可通过调用方业务系统接口获取。 */
  UserId: string;
  /** 会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。 */
  SessionId: string;
  /** Agent ID。可选。 */
  AgentId?: string;
  /** 返回最近事件数量，默认为 0，最大值为 200。 */
  NumRecentEvents?: number;
  /** 事件起始时间，RFC3339 格式，最大长度 64 字符。 */
  AfterTimestamp?: string;
}

declare interface DescribeSessionResponse {
  /** 会话信息。 */
  Session?: SessionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionSpaceRequest {
  /** 需要查询的会话空间唯一标识。入参限制：必填，不能为空。可通过 CreateSessionSpace 或 DescribeSessionSpaces 获取，不应自行构造。 */
  SpaceId: string;
}

declare interface DescribeSessionSpaceResponse {
  /** 查询到的会话空间信息。 */
  SessionSpace?: SessionSpaceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionSpacesRequest {
  /** 分页查询的起始偏移量。 */
  Offset?: number;
  /** 单次分页查询返回的会话空间数量。 */
  Limit?: number;
  /** 会话空间筛选条件列表，支持按空间 ID 精确匹配、名称精确或模糊匹配、描述模糊匹配。同一 Filter 内多个 Values 之间为 OR，不同 Filter 之间为 AND。不传或传空数组时不增加筛选限制。入参限制：Filter.Name 支持 space-id、name、name-like、description-like，不可重复。name 与 name-like 不可同时提供。Values 不可为空数组，筛选值不可为空或纯空白。匹配区分大小写，包含匹配中的 %、_ 按普通字符处理，不具有通配含义。例如 Name 为 name-like，Values 为 ["客服","测试"]，表示查询名称包含“客服”或“测试”的会话空间。 */
  Filters?: Filter[];
}

declare interface DescribeSessionSpacesResponse {
  /** 会话空间列表。 */
  SessionSpaces?: SessionSpaceInfo[];
  /** 满足查询条件的会话空间总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSessionsRequest {
  /** 查询的会话空间 ID。 */
  SpaceId: string;
  /** Agent ID 列表，最多支持 100 个。 */
  AgentIds?: string[];
  /** 用户 ID 列表，最多支持 100 个。 */
  UserIds?: string[];
  /** 分页偏移量，默认为 0。 */
  Offset?: number;
  /** 返回数量，默认为 20，最大值为 100。 */
  Limit?: number;
  /** 会话 ID 列表，最多支持 100 个。 */
  SessionIds?: string[];
  /** 会话筛选条件列表，支持 Metadata 精确匹配、标题精确匹配和标题模糊匹配。同一 Filter 内多个 Values 之间为 OR，不同 Filter 之间为 AND。不传或传空数组时不增加筛选限制。入参限制：最多传入 10 个 Filter，每个 Filter 最多支持 100 个 Values。Filter.Name 不可重复，支持 metadata:MetadataKey、title、title-like；title 与 title-like 不可同时提供。标题筛选值不可为空或纯空白。匹配区分大小写，标题包含匹配中的 %、_ 按普通字符处理，不具有通配含义。例如 Name 为 title-like，Values 为 ["客服","测试"]，表示查询标题包含“客服”或“测试”的会话。Name 为 metadata:env，Values 为 ["dev","test"]，表示按 Metadata env 的值精确筛选。标题条件与 Metadata、SessionIds、UserIds 筛选条件可组合使用，条件之间为 AND。筛选在分页前执行，TotalCount 为符合条件的会话总数。 */
  Filters?: Filter[];
}

declare interface DescribeSessionsResponse {
  /** 符合条件的会话总数。 */
  TotalCount?: number;
  /** 会话列表。 */
  Sessions?: SessionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVolumeListRequest {
  /** 数据卷 ID 精确过滤列表。参数格式：数据卷 ID 以 vol- 开头，请使用创建或查询接口返回的完整 ID。入参限制：最多 100 个 ID，单个 ID 最长 64 个字符。VolumeIds 非空时优先按 ID 查询，VolumeNames 不参与过滤；Filters 仍然生效。 */
  VolumeIds?: string[];
  /** 数据卷名称精确过滤列表，名称在当前账号内解析。入参限制：最多 100 个名称，单个名称最长 128 个字符。仅在 VolumeIds 为空时按名称查询；Filters 仍然生效。 */
  VolumeNames?: string[];
  /** 数据卷过滤条件。支持 volume-name（数据卷名称）、status（状态）、volume-template-id（来源存储模板 ID）、tag-key（标签键）、tag-value（标签值）及 tag:标签键（指定标签键的值）。入参限制：最多 10 个过滤条件；每个条件的 Name 最长 64 个字符，Values 为 1～10 项，单项最长 256 个字符。status 支持 CREATING、ACTIVE、DELETING、DELETED、FAILED。不同过滤名称之间为 AND；同名过滤条件的 Values 合并去重，值之间为 OR。标签过滤对独立数据卷使用自身标签，对模板派生数据卷使用模板标签。 */
  Filters?: Filter[];
  /** 分页偏移量，从 0 开始。默认值：0取值须为非负整数。 */
  Offset?: number;
  /** 单次返回的数据卷数量上限。取值范围：[1, 100]默认值：20未传入或传入 0 时按默认值 20 处理。 */
  Limit?: number;
}

declare interface DescribeVolumeListResponse {
  /** 当前分页中符合过滤条件且调用者有权限访问的数据卷列表。按创建时间降序排列；创建时间相同时按数据卷 ID 降序排列。无匹配数据时返回空列表。 */
  VolumeSet?: Volume[];
  /** 符合过滤条件且调用者有权限访问的 Volume 总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVolumeTemplateListRequest {
  /** VolumeTemplate ID 精确过滤列表，单次最多 100 个，格式为 volt-xxxxxxxx */
  VolumeTemplateIds?: string[];
  /** VolumeTemplate 名称精确过滤列表 */
  VolumeTemplateNames?: string[];
  /** 通用过滤条件；不同 Filter 之间为 AND，同一 Filter 的 Values 之间为 OR */
  Filters?: Filter[];
  /** 分页偏移量，从 0 开始，默认值为 0 */
  Offset?: number;
  /** 单次返回数量，默认值为 20，最大值为 100 */
  Limit?: number;
}

declare interface DescribeVolumeTemplateListResponse {
  /** 模板列表 */
  VolumeTemplateSet?: VolumeTemplate[];
  /** 符合过滤条件且调用者有权限访问的 VolumeTemplate 总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSkillPackageDownloadURLRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID；必须 AGENT_SKILLS 且 ContentStatus=READY。 */
  RecordId: string;
  /** 可选。指定要下载的 Version；与 Label 互斥；均省略时使用 Stable。 */
  VersionId?: string;
  /** 可选。指定要下载的 Label 目标；与 VersionId 互斥；均省略时使用 Stable。 */
  Label?: string;
}

declare interface GetSkillPackageDownloadURLResponse {
  /** COS GET 预签名 URL；带 response-content-disposition；默认 TTL 5 分钟；bearer 凭证禁止持久化。 */
  DownloadURL?: string;
  /** URL 过期时间。 */
  ExpireTime?: string;
  /** 服务端记录的 SHA-256；下载后应本地自检。 */
  SHA256?: string;
  /** 解析出的 Version ID（Stable Version）。 */
  ResolvedVersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSkillPackageUploadURLRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Version ID；格式 rv- + 8 位小写字母/数字。 */
  VersionId: string;
}

declare interface GetSkillPackageUploadURLResponse {
  /** Version 详情（Revision 不变）。 */
  Version?: CloudRecordVersion;
  /** 新的 COS PUT 预签名 URL。 */
  UploadURL?: string;
  /** 重试后的内容状态。 */
  ContentStatus?: string;
  /** UploadURL 过期时间。 */
  ExpireTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDeploymentRequest {
  /** 待修改的 Deployment ID。 */
  DeploymentId: string;
  /** 完整替换伸缩配置；提供时必须包含全部三个成员。 */
  ScalingConfiguration?: ScalingConfiguration;
  /** 完整替换生命周期配置；提供时必须包含全部两个成员。 */
  LifecycleConfiguration?: LifecycleConfiguration;
  /** 标签 */
  Tags?: Tag[];
}

declare interface ModifyDeploymentResponse {
  /** 修改后的完整 Deployment。 */
  Deployment?: Deployment;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyGPUResourceGroupRequest {
  /** GPU 资源组 ID，必填、非空，最多 64 字节。 */
  ResourceGroupId: string;
  /** 新的资源组名称；去除首尾空白后不能为空，最多 128 字节，UTF-8 中文通常占 3 字节。 */
  Name: string;
}

declare interface ModifyGPUResourceGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySessionRequest {
  /** 会话所属的 SessionSpace ID。 */
  SpaceId: string;
  /** 会话所属的用户 ID。 */
  UserId: string;
  /** 待修改的会话 ID。 */
  SessionId: string;
  /** 修改后的会话标题。入参限制：本参数可选，最大长度为 255 个字符。不传表示保持原会话标题不变，传空字符串表示清空会话标题。Title 与 Metadata 至少传入一项。 */
  Title?: string;
  /** 修改后的完整会话元数据，以键值对数组形式表示。入参限制：本参数可选，最多支持 64 项。Name 不能为空或重复，最大长度为 253 字节；Value 最大长度为 1024 字节，允许为空字符串。Metadata 序列化后的总大小不能超过 64 KiB。不传表示保持原 Metadata 不变；传空数组表示清空全部 Metadata；传非空数组表示使用传入内容全量覆盖原 Metadata。Metadata 与 Title 至少传入一项。 */
  Metadata?: MetadataVar[];
}

declare interface ModifySessionResponse {
  /** 修改后的完整会话信息。 */
  Session?: SessionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySessionSpaceRequest {
  /** 需要修改的会话空间唯一标识。 */
  SpaceId: string;
  /** 修改后的会话空间名称。 */
  Name: string;
  /** 修改后的会话空间描述。 */
  Description?: string;
}

declare interface ModifySessionSpaceResponse {
  /** 修改后的会话空间信息。 */
  SessionSpace?: SessionSpaceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PauseSandboxInstanceRequest {
  /** 沙箱实例ID */
  InstanceId: string;
  /** 可选。带内存暂停，恢复后保留进程和内存状态。true=带内存；false=仅磁盘；不传=系统默认（当前默认 true，带内存）。 */
  Memory?: boolean;
}

declare interface PauseSandboxInstanceResponse {
  /** 目标沙箱实例当前的状态枚举值：PAUSING： 正在暂停中PAUSED： 已暂停PAUSE_FAILED： 暂停失败 */
  InstanceStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PreviewRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** 可选。指定要预览的目标 Version；与 Label 互斥；均省略时使用 Stable。 */
  VersionId?: string;
  /** 可选。指定要预览的目标 Label；与 VersionId 互斥；均省略时使用 Stable。 */
  Label?: string;
}

declare interface PreviewRegistryRecordResponse {
  /** 只读元数据预览结果对象（JSON 字符串形式）。字段：StatusCode（远端 HTTP 状态码，必返）、Body（远端响应体截断字符串，必返）、HasUpdate（Boolean，必返；远端内容按 Sync 相同的规范化规则处理后是否与请求 Version 配置不同；Error 非空时固定返回 false，此时不表示远端没有变化）、Error（调用错误信息，可选）。 */
  PreviewResult?: string;
  /** 实际预览的 Version ID（由 VersionId / Label 解析得到）。 */
  ResolvedVersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RejectRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Version ID。 */
  VersionId: string;
  /** 动作留言；非空。 */
  Comment: string;
}

declare interface RejectRegistryRecordResponse {
  /** 更新后的 Version。 */
  Version?: CloudRecordVersion;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResizeSandboxInstanceRequest {
  /** 待变配的自定义沙箱实例 ID。 */
  InstanceId: string;
  /** 主容器的目标规格。需同时指定 CPU 和内存。 */
  Resources: ResizeResources;
  /** 是否保留进程内存。当前仅支持传入 false，运行中的实例会重启，进程内存不会保留。 */
  PreserveMemory: boolean;
  /** 用于保证请求幂等性的客户端令牌，区分大小写，最长 64 个字符。重试同一请求时请保持令牌和请求参数不变。 */
  ClientToken?: string;
}

declare interface ResizeSandboxInstanceResponse {
  /** 变配任务 ID。返回该 ID 表示请求已受理。将其作为 TaskId 传给 DescribeAsyncTask 可查询执行结果。 */
  ResizeTaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResumeSandboxInstanceRequest {
  /** 沙箱实例ID */
  InstanceId: string;
  /** 超时时间，超过这个时间就自动回收实例。支持格式：5m、300s、1h 等，默认 5m。最小 30s，最大 24h */
  Timeout?: string;
}

declare interface ResumeSandboxInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartSandboxInstanceRequest {
  /** 沙箱工具 ID，与 ToolName 至少有一个要填 */
  ToolId?: string;
  /** 沙箱工具名称，与 ToolId 至少有一个要填 */
  ToolName?: string;
  /** 待克隆的源沙箱 ID */
  SourceInstanceId?: string;
  /** 待启动的沙箱快照 ID */
  SnapshotId?: string;
  /** 超时时间，超过这个时间就自动回收实例。支持格式：5m、300s、1h 等，默认 5m。最小 30s，最大 24h */
  Timeout?: string;
  /** 幂等性 Token，长度不超过 64 字符 */
  ClientToken?: string;
  /** 沙箱实例存储挂载配置 */
  MountOptions?: MountOption[];
  /** 沙箱实例自定义配置 */
  CustomConfiguration?: CustomConfiguration;
  /** 沙箱访问认证模式枚举值：DEFAULT： 默认，即TOKEN认证TOKEN： Token认证，即所有端口访问都需携带TokenNONE： 免认证，即所有端口访问无需携带TokenPUBLIC： 公开模式，即ENVD管理端口（49983）访问需携带Token，其他端口无需携带Token默认值：DEFAULT */
  AuthMode?: string;
  /** 沙箱元数据 */
  Metadata?: MetadataVar[];
  /** 启动沙箱实例时追加挂载规则，仅支持 volume、cfs、cos、image */
  StorageMounts?: StorageMount[];
  /** 实例启动模式。DEFAULT：使用原有同步创建流程，为默认值；WAIT_UNTIL_HEALTHY：使用持久化后台创建流程，受理后可能返回 STARTING，需查询实例状态确认最终结果，当前仅支持WAA沙箱和GPU沙箱。 */
  StartMode?: string;
  /** 桌面电脑环境类沙箱配置 */
  ComputerConfiguration?: ComputerConfiguration;
  /** 指定配额组 */
  QuotaGroupId?: string;
}

declare interface StartSandboxInstanceResponse {
  /** 创建的沙箱实例完整信息 */
  Instance?: SandboxInstance;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopSandboxInstanceRequest {
  /** 沙箱实例ID */
  InstanceId: string;
}

declare interface StopSandboxInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SyncRegistryRecordRequest {
  /** 父 Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** 可选。指定要同步的目标 Version；与 Label 互斥；均省略时使用 Stable。 */
  VersionId?: string;
  /** 可选。指定要同步的目标 Label；与 VersionId 互斥；均省略时使用 Stable。Label 在请求开始时只解析一次。 */
  Label?: string;
  /** 可选，最大 4096 字符。若同步创建新 Version，将写入新 Version 的 ChangeLog；省略时保存为空。 */
  ChangeLog?: string;
}

declare interface SyncRegistryRecordResponse {
  /** 同步结果：UNCHANGED（远端无变化）/ VERSION_CREATED（远端有变化，已生成新 Version）/ FAILED（同步失败）。 */
  SyncStatus?: string | null;
  /** 作为同步来源解析出的 Version ID（可能由 Label 解析而来）；不为空。 */
  ResolvedVersionId?: string | null;
  /** SyncStatus=VERSION_CREATED 时返回：本次新建的 Version。 */
  CreatedVersion?: CloudRecordVersion;
  /** SyncStatus=VERSION_CREATED 时返回：同步后的最新 Record。 */
  Record?: CloudRecord;
  /** 最后一次同步时间，ISO 8601 UTC。 */
  LastSyncTime?: string | null;
  /** 失败错误码；SyncStatus=FAILED 时返回。 */
  ErrorCode?: string | null;
  /** 失败错误信息；SyncStatus=FAILED 时返回。 */
  ErrorMessage?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdatePreCacheImageCleanupPolicyRequest {
  /** 清理策略ID */
  CleanupPolicyId: string;
  /** 清理策略名 */
  Name?: string;
  /** 镜像仓库地址入参限制：精准匹配，不传或空串表示不限，最多 255 字符 */
  RegistryHost?: string;
  /** 镜像仓库名入参限制：正则匹配，最多 256 字符，编译后指令数不超过 128，账号全部启用策略合计不超过 1280。不传或空串表示全部 Repo。 */
  RepoPattern?: string;
  /** 闲置过期时间参数格式：正数 m/h/d */
  IdleTTL?: string;
  /** 策略启用配置枚举值：true： 启用策略false： 禁用策略默认值：true */
  Enabled?: boolean;
}

declare interface UpdatePreCacheImageCleanupPolicyResponse {
  /** 清理策略详情 */
  CleanupPolicy?: PreCacheImageCleanupPolicy;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRegistryRecordRequest {
  /** Registry ID。 */
  RegistryId: string;
  /** Record ID。 */
  RecordId: string;
  /** Record 描述，可选。Record 更新模式下允许，允许空字符串清空；Version 创建模式禁止。 */
  Description?: string;
  /** 新 Version 的展示名，可选。仅 Version 创建模式允许。 */
  VersionName?: string;
  /** 新 Version 的变更原因，最大 4096 字符，可选。仅 Version 创建模式允许。 */
  ChangeLog?: string;
  /** Version 创建模式：现有 Record 的 DescriptorType=MCP 时可提交。 */
  MCPSource?: CloudMCPSourceInput;
  /** Version 创建模式：现有 Record 的 DescriptorType=A2A 或 AGUI 时可提交。 */
  AgentSource?: CloudAgentSourceInput;
  /** Version 创建模式：现有 Record 的 DescriptorType=AGENT_SKILLS 时可提交。 */
  SkillSource?: CloudSkillSourceInput;
  /** Version 创建模式：现有 Record 的 DescriptorType=CUSTOM 时可提交，必须是 JSON object 字符串。 */
  CustomDescriptors?: string;
  /** Record 更新模式：Label 变更列表，最多 32 条，同一次请求中 Label Name 不可重复。 */
  LabelMutations?: CloudRecordLabelMutation[];
  /** Skill 或 Plugin 后续版本的文件来源。PLUGIN 可使用 FILE 上传新文件，或使用 VERSION 复用同一 Record 的 READY 制品；Skill 仅通过 VERSION 复用现有文件。与其他内容来源互斥。VERSION 只提交 Type、SourceVersionId；Metadata 和 SupportedHarnessVersions 由本次请求单独声明，不继承来源版本。 */
  FileSource?: CloudFileSourceInput;
  /** 资产版本支持的 Harness 引擎与具体版本列表。每个元素同时包含 HarnessEngine 和 HarnessEngineVersion，取值原样使用 DescribeHarnessEngineList 返回的选项。入参限制：最多 128 个元素；两个字段均必填，长度 1～128，区分大小写，不允许空白、通配符或版本范围。按完整配对去重；不接受字符串数组或 null。省略或空数组表示未声明兼容性，不表示兼容全部。仅随新 Version 写入，后续修改需创建新 Version。筛选时 supported_harness_engine 与 supported_harness_version 必须同时传入，并在同一元素中精确匹配。 */
  SupportedHarnessVersions?: HarnessVersionReference[];
  /** 版本元数据的 Name/Value 对象数组。参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.<key> 按完整小写名称精确筛选，规则不变。 */
  Metadata?: MetadataEntry[];
}

declare interface UpdateRegistryRecordResponse {
  /** 更新后的 Record。 */
  Record?: CloudRecord;
  /** Version 创建模式返回：本次创建的新 Version。 */
  Version?: CloudRecordVersion;
  /** Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。 */
  UploadURL?: string | null;
  /** Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。 */
  ExpireTime?: string | null;
  /** Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。 */
  ContentStatus?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRegistryRequest {
  /** Registry ID。 */
  RegistryId: string;
  /** 新的描述；必填；最长 4096。 */
  Description: string;
}

declare interface UpdateRegistryResponse {
  /** 更新后的 Registry 详情。 */
  Registry?: CloudRegistry;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSandboxInstanceRequest {
  /** 沙箱实例ID */
  InstanceId: string;
  /** 手动设置实例还需运行多久，如 5m、300s、1h。未传入时保持原设置；传入后从本次设置开始重新计时。仅正在运行、且未设置为永久运行的实例可修改。修改时不会缩短已获得的自动续期时间。 */
  Timeout?: string;
  /** 实例元数据。 */
  Metadata?: MetadataVar[];
}

declare interface UpdateSandboxInstanceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSandboxToolRequest {
  /** 沙箱工具ID */
  ToolId: string;
  /** 沙箱工具描述，最大长度200字符 */
  Description?: string;
  /** 网络配置 */
  NetworkConfiguration?: NetworkConfiguration;
  /** 标签 */
  Tags?: Tag[];
  /** 沙箱工具自定义配置 */
  CustomConfiguration?: CustomConfiguration;
  /** 桌面电脑环境类沙箱配置 */
  ComputerConfiguration?: ComputerConfiguration;
  /** 按挂载名称更新沙箱工具已有镜像卷的镜像来源和镜像内目录。入参限制：每项须提供已有镜像卷的 Name，以及 StorageSource.Image 中的 Reference 和 ImageRegistryType。同一请求中的 Name 须唯一。Reference 须包含镜像标签或 SHA-256 摘要。取值参考：[{"Name":"runtime","StorageSource":{"Image":{"Reference":"ccr.ccs.tencentyun.com/example/runtime:v2","ImageRegistryType":"personal","SubPath":"assets"}}}]省略本参数或传空数组时保留原配置。SubPath 省略时保留原目录，传空字符串时使用镜像根目录，传非空路径时使用指定目录。工具沿用原有 MountPath 和 ReadOnly，镜像摘要由服务解析。 */
  StorageMounts?: StorageMount[];
  /**  */
  LogConfiguration?: LogConfiguration;
}

declare interface UpdateSandboxToolResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateVolumeRequest {
  /** 稳定 Volume ID，格式 vol-xxxxxxxx */
  VolumeId?: string;
  /** 标签 */
  Tags?: Tag[];
  /** volume 名称 和 VolumeId 二选一 */
  VolumeName?: string;
}

declare interface UpdateVolumeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateVolumeTemplateRequest {
  /** 稳定 VolumeTemplate ID，格式 volt-xxxxxxxx */
  VolumeTemplateId?: string;
  /** 标签 */
  Tags?: Tag[];
  /** 默认容量 */
  DefaultCapacity?: string;
  /** Template 名称和VolumeTemplateId 二选一 */
  VolumeTemplateName?: string;
}

declare interface UpdateVolumeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Ags Agent 沙箱服务} */
declare interface Ags {
  (): Versions;
  /** 获取 Deployment Token {@link AcquireDeploymentTokenRequest} {@link AcquireDeploymentTokenResponse} */
  AcquireDeploymentToken(data: AcquireDeploymentTokenRequest, config?: AxiosRequestConfig): AxiosPromise<AcquireDeploymentTokenResponse>;
  /** 获取沙箱实例的访问Token {@link AcquireSandboxInstanceTokenRequest} {@link AcquireSandboxInstanceTokenResponse} */
  AcquireSandboxInstanceToken(data: AcquireSandboxInstanceTokenRequest, config?: AxiosRequestConfig): AxiosPromise<AcquireSandboxInstanceTokenResponse>;
  /** 追加事件 {@link AppendEventRequest} {@link AppendEventResponse} */
  AppendEvent(data: AppendEventRequest, config?: AxiosRequestConfig): AxiosPromise<AppendEventResponse>;
  /** 审批通过 Record 版本 {@link ApproveRegistryRecordRequest} {@link ApproveRegistryRecordResponse} */
  ApproveRegistryRecord(data: ApproveRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<ApproveRegistryRecordResponse>;
  /** 取消 Record 版本 {@link CancelRegistryRecordRequest} {@link CancelRegistryRecordResponse} */
  CancelRegistryRecord(data: CancelRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<CancelRegistryRecordResponse>;
  /** 创建新的API密钥 {@link CreateAPIKeyRequest} {@link CreateAPIKeyResponse} */
  CreateAPIKey(data?: CreateAPIKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAPIKeyResponse>;
  /** 创建 Deployment {@link CreateDeploymentRequest} {@link CreateDeploymentResponse} */
  CreateDeployment(data: CreateDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDeploymentResponse>;
  /** 创建镜像预热自动清理策略 {@link CreatePreCacheImageCleanupPolicyRequest} {@link CreatePreCacheImageCleanupPolicyResponse} */
  CreatePreCacheImageCleanupPolicy(data: CreatePreCacheImageCleanupPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePreCacheImageCleanupPolicyResponse>;
  /** 创建预热镜像任务 {@link CreatePreCacheImageTaskRequest} {@link CreatePreCacheImageTaskResponse} */
  CreatePreCacheImageTask(data: CreatePreCacheImageTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePreCacheImageTaskResponse>;
  /** 创建 Registry {@link CreateRegistryRequest} {@link CreateRegistryResponse} */
  CreateRegistry(data: CreateRegistryRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRegistryResponse>;
  /** 创建 Record {@link CreateRegistryRecordRequest} {@link CreateRegistryRecordResponse} */
  CreateRegistryRecord(data: CreateRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRegistryRecordResponse>;
  /** 创建沙箱快照 {@link CreateSandboxSnapshotRequest} {@link CreateSandboxSnapshotResponse} */
  CreateSandboxSnapshot(data?: CreateSandboxSnapshotRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSandboxSnapshotResponse>;
  /** 创建沙箱工具 {@link CreateSandboxToolRequest} {@link CreateSandboxToolResponse} */
  CreateSandboxTool(data: CreateSandboxToolRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSandboxToolResponse>;
  /** 创建会话 {@link CreateSessionRequest} {@link CreateSessionResponse} */
  CreateSession(data: CreateSessionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSessionResponse>;
  /** 创建会话空间 {@link CreateSessionSpaceRequest} {@link CreateSessionSpaceResponse} */
  CreateSessionSpace(data: CreateSessionSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSessionSpaceResponse>;
  /** 创建 Volume {@link CreateVolumeRequest} {@link CreateVolumeResponse} */
  CreateVolume(data: CreateVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVolumeResponse>;
  /** 创建 VolumeTemplate {@link CreateVolumeTemplateRequest} {@link CreateVolumeTemplateResponse} */
  CreateVolumeTemplate(data: CreateVolumeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVolumeTemplateResponse>;
  /** 删除API密钥 {@link DeleteAPIKeyRequest} {@link DeleteAPIKeyResponse} */
  DeleteAPIKey(data: DeleteAPIKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAPIKeyResponse>;
  /** 删除 Deployment {@link DeleteDeploymentRequest} {@link DeleteDeploymentResponse} */
  DeleteDeployment(data: DeleteDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDeploymentResponse>;
  /** 删除空GPU资源组 {@link DeleteGPUResourceGroupRequest} {@link DeleteGPUResourceGroupResponse} */
  DeleteGPUResourceGroup(data: DeleteGPUResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteGPUResourceGroupResponse>;
  /** 删除镜像预热 {@link DeletePreCacheImageRequest} {@link DeletePreCacheImageResponse} */
  DeletePreCacheImage(data?: DeletePreCacheImageRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePreCacheImageResponse>;
  /** 删除镜像预热自动清理策略 {@link DeletePreCacheImageCleanupPolicyRequest} {@link DeletePreCacheImageCleanupPolicyResponse} */
  DeletePreCacheImageCleanupPolicy(data: DeletePreCacheImageCleanupPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePreCacheImageCleanupPolicyResponse>;
  /** 删除 Registry {@link DeleteRegistryRequest} {@link DeleteRegistryResponse} */
  DeleteRegistry(data: DeleteRegistryRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRegistryResponse>;
  /** 删除 Record {@link DeleteRegistryRecordRequest} {@link DeleteRegistryRecordResponse} */
  DeleteRegistryRecord(data: DeleteRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRegistryRecordResponse>;
  /** 删除沙箱快照 {@link DeleteSandboxSnapshotRequest} {@link DeleteSandboxSnapshotResponse} */
  DeleteSandboxSnapshot(data: DeleteSandboxSnapshotRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSandboxSnapshotResponse>;
  /** 删除沙箱工具 {@link DeleteSandboxToolRequest} {@link DeleteSandboxToolResponse} */
  DeleteSandboxTool(data: DeleteSandboxToolRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSandboxToolResponse>;
  /** 删除会话 {@link DeleteSessionRequest} {@link DeleteSessionResponse} */
  DeleteSession(data: DeleteSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSessionResponse>;
  /** 删除会话空间 {@link DeleteSessionSpaceRequest} {@link DeleteSessionSpaceResponse} */
  DeleteSessionSpace(data: DeleteSessionSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSessionSpaceResponse>;
  /** 删除 Volume {@link DeleteVolumeRequest} {@link DeleteVolumeResponse} */
  DeleteVolume(data?: DeleteVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteVolumeResponse>;
  /** 删除 VolumeTemplate {@link DeleteVolumeTemplateRequest} {@link DeleteVolumeTemplateResponse} */
  DeleteVolumeTemplate(data?: DeleteVolumeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteVolumeTemplateResponse>;
  /** 获取API密钥列表 {@link DescribeAPIKeyListRequest} {@link DescribeAPIKeyListResponse} */
  DescribeAPIKeyList(data?: DescribeAPIKeyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAPIKeyListResponse>;
  /** 查询异步任务 {@link DescribeAsyncTaskRequest} {@link DescribeAsyncTaskResponse} */
  DescribeAsyncTask(data?: DescribeAsyncTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAsyncTaskResponse>;
  /** 查询 Deployment {@link DescribeDeploymentRequest} {@link DescribeDeploymentResponse} */
  DescribeDeployment(data: DescribeDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeploymentResponse>;
  /** 查询 Deployment 列表 {@link DescribeDeploymentListRequest} {@link DescribeDeploymentListResponse} */
  DescribeDeploymentList(data?: DescribeDeploymentListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeploymentListResponse>;
  /** 查询事件中心事件列表 {@link DescribeEventCenterEventsRequest} {@link DescribeEventCenterEventsResponse} */
  DescribeEventCenterEvents(data?: DescribeEventCenterEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEventCenterEventsResponse>;
  /** 查询事件列表 {@link DescribeEventsRequest} {@link DescribeEventsResponse} */
  DescribeEvents(data: DescribeEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEventsResponse>;
  /** 查询GPU资源组 {@link DescribeGPUResourceGroupsRequest} {@link DescribeGPUResourceGroupsResponse} */
  DescribeGPUResourceGroups(data?: DescribeGPUResourceGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGPUResourceGroupsResponse>;
  /** 查询GPU可售规格及额度 {@link DescribeGPUResourceSpecsRequest} {@link DescribeGPUResourceSpecsResponse} */
  DescribeGPUResourceSpecs(data?: DescribeGPUResourceSpecsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGPUResourceSpecsResponse>;
  /** 查询GPU资源 {@link DescribeGPUResourcesRequest} {@link DescribeGPUResourcesResponse} */
  DescribeGPUResources(data?: DescribeGPUResourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGPUResourcesResponse>;
  /** 查询镜像预热自动清理策略 {@link DescribePreCacheImageCleanupPolicyListRequest} {@link DescribePreCacheImageCleanupPolicyListResponse} */
  DescribePreCacheImageCleanupPolicyList(data?: DescribePreCacheImageCleanupPolicyListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePreCacheImageCleanupPolicyListResponse>;
  /** 查询镜像预热列表 {@link DescribePreCacheImageListRequest} {@link DescribePreCacheImageListResponse} */
  DescribePreCacheImageList(data?: DescribePreCacheImageListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePreCacheImageListResponse>;
  /** 查询镜像预热任务信息 {@link DescribePreCacheImageTaskRequest} {@link DescribePreCacheImageTaskResponse} */
  DescribePreCacheImageTask(data?: DescribePreCacheImageTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePreCacheImageTaskResponse>;
  /** 查询账号配额总览 {@link DescribeQuotaOverviewRequest} {@link DescribeQuotaOverviewResponse} */
  DescribeQuotaOverview(data?: DescribeQuotaOverviewRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQuotaOverviewResponse>;
  /** 查询 Registry 详情 {@link DescribeRegistryRequest} {@link DescribeRegistryResponse} */
  DescribeRegistry(data: DescribeRegistryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryResponse>;
  /** 查询审计日志 {@link DescribeRegistryAuditLogListRequest} {@link DescribeRegistryAuditLogListResponse} */
  DescribeRegistryAuditLogList(data: DescribeRegistryAuditLogListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryAuditLogListResponse>;
  /** 查询 Registry 列表 {@link DescribeRegistryListRequest} {@link DescribeRegistryListResponse} */
  DescribeRegistryList(data?: DescribeRegistryListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryListResponse>;
  /** 查询 Record 详情 {@link DescribeRegistryRecordRequest} {@link DescribeRegistryRecordResponse} */
  DescribeRegistryRecord(data: DescribeRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryRecordResponse>;
  /** 查询 Record 列表 {@link DescribeRegistryRecordListRequest} {@link DescribeRegistryRecordListResponse} */
  DescribeRegistryRecordList(data: DescribeRegistryRecordListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryRecordListResponse>;
  /** 查询 Record 版本列表 {@link DescribeRegistryRecordVersionListRequest} {@link DescribeRegistryRecordVersionListResponse} */
  DescribeRegistryRecordVersionList(data: DescribeRegistryRecordVersionListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRegistryRecordVersionListResponse>;
  /** 查询沙箱实例列表 {@link DescribeSandboxInstanceListRequest} {@link DescribeSandboxInstanceListResponse} */
  DescribeSandboxInstanceList(data?: DescribeSandboxInstanceListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSandboxInstanceListResponse>;
  /** 查询沙箱实例 {@link DescribeSandboxInstancesRequest} {@link DescribeSandboxInstancesResponse} */
  DescribeSandboxInstances(data: DescribeSandboxInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSandboxInstancesResponse>;
  /** 查询沙箱快照列表 {@link DescribeSandboxSnapshotListRequest} {@link DescribeSandboxSnapshotListResponse} */
  DescribeSandboxSnapshotList(data?: DescribeSandboxSnapshotListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSandboxSnapshotListResponse>;
  /** 查询沙箱工具列表 {@link DescribeSandboxToolListRequest} {@link DescribeSandboxToolListResponse} */
  DescribeSandboxToolList(data?: DescribeSandboxToolListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSandboxToolListResponse>;
  /** 查询会话 {@link DescribeSessionRequest} {@link DescribeSessionResponse} */
  DescribeSession(data: DescribeSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionResponse>;
  /** 查询会话空间详情 {@link DescribeSessionSpaceRequest} {@link DescribeSessionSpaceResponse} */
  DescribeSessionSpace(data: DescribeSessionSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionSpaceResponse>;
  /** 查询会话空间列表 {@link DescribeSessionSpacesRequest} {@link DescribeSessionSpacesResponse} */
  DescribeSessionSpaces(data?: DescribeSessionSpacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionSpacesResponse>;
  /** 会话列表 {@link DescribeSessionsRequest} {@link DescribeSessionsResponse} */
  DescribeSessions(data: DescribeSessionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSessionsResponse>;
  /** 查询 Volume 列表 {@link DescribeVolumeListRequest} {@link DescribeVolumeListResponse} */
  DescribeVolumeList(data?: DescribeVolumeListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVolumeListResponse>;
  /** 查询 VolumeTemplate 列表 {@link DescribeVolumeTemplateListRequest} {@link DescribeVolumeTemplateListResponse} */
  DescribeVolumeTemplateList(data?: DescribeVolumeTemplateListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVolumeTemplateListResponse>;
  /** 生成 Skill 包下载 URL {@link GetSkillPackageDownloadURLRequest} {@link GetSkillPackageDownloadURLResponse} */
  GetSkillPackageDownloadURL(data: GetSkillPackageDownloadURLRequest, config?: AxiosRequestConfig): AxiosPromise<GetSkillPackageDownloadURLResponse>;
  /** 生成 Skill 包上传 URL {@link GetSkillPackageUploadURLRequest} {@link GetSkillPackageUploadURLResponse} */
  GetSkillPackageUploadURL(data: GetSkillPackageUploadURLRequest, config?: AxiosRequestConfig): AxiosPromise<GetSkillPackageUploadURLResponse>;
  /** 修改 Deployment {@link ModifyDeploymentRequest} {@link ModifyDeploymentResponse} */
  ModifyDeployment(data: ModifyDeploymentRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDeploymentResponse>;
  /** 修改GPU资源组名称 {@link ModifyGPUResourceGroupRequest} {@link ModifyGPUResourceGroupResponse} */
  ModifyGPUResourceGroup(data: ModifyGPUResourceGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyGPUResourceGroupResponse>;
  /** 修改会话 {@link ModifySessionRequest} {@link ModifySessionResponse} */
  ModifySession(data: ModifySessionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySessionResponse>;
  /** 修改会话空间 {@link ModifySessionSpaceRequest} {@link ModifySessionSpaceResponse} */
  ModifySessionSpace(data: ModifySessionSpaceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySessionSpaceResponse>;
  /** 暂停沙箱实例 {@link PauseSandboxInstanceRequest} {@link PauseSandboxInstanceResponse} */
  PauseSandboxInstance(data: PauseSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<PauseSandboxInstanceResponse>;
  /** 测试调用 Record 端点 {@link PreviewRegistryRecordRequest} {@link PreviewRegistryRecordResponse} */
  PreviewRegistryRecord(data: PreviewRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<PreviewRegistryRecordResponse>;
  /** 驳回 Record 版本 {@link RejectRegistryRecordRequest} {@link RejectRegistryRecordResponse} */
  RejectRegistryRecord(data: RejectRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<RejectRegistryRecordResponse>;
  /** 调整沙箱实例资源配置 {@link ResizeSandboxInstanceRequest} {@link ResizeSandboxInstanceResponse} */
  ResizeSandboxInstance(data: ResizeSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ResizeSandboxInstanceResponse>;
  /** 恢复沙箱实例 {@link ResumeSandboxInstanceRequest} {@link ResumeSandboxInstanceResponse} */
  ResumeSandboxInstance(data: ResumeSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<ResumeSandboxInstanceResponse>;
  /** 启动沙箱实例 {@link StartSandboxInstanceRequest} {@link StartSandboxInstanceResponse} */
  StartSandboxInstance(data?: StartSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<StartSandboxInstanceResponse>;
  /** 停止沙箱实例 {@link StopSandboxInstanceRequest} {@link StopSandboxInstanceResponse} */
  StopSandboxInstance(data: StopSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<StopSandboxInstanceResponse>;
  /** 同步 Record 描述符 {@link SyncRegistryRecordRequest} {@link SyncRegistryRecordResponse} */
  SyncRegistryRecord(data: SyncRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<SyncRegistryRecordResponse>;
  /** 更新镜像预热自动清理策略 {@link UpdatePreCacheImageCleanupPolicyRequest} {@link UpdatePreCacheImageCleanupPolicyResponse} */
  UpdatePreCacheImageCleanupPolicy(data: UpdatePreCacheImageCleanupPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<UpdatePreCacheImageCleanupPolicyResponse>;
  /** 更新 Registry {@link UpdateRegistryRequest} {@link UpdateRegistryResponse} */
  UpdateRegistry(data: UpdateRegistryRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRegistryResponse>;
  /** 更新 Record 可变元数据 {@link UpdateRegistryRecordRequest} {@link UpdateRegistryRecordResponse} */
  UpdateRegistryRecord(data: UpdateRegistryRecordRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRegistryRecordResponse>;
  /** 更新沙箱实例 {@link UpdateSandboxInstanceRequest} {@link UpdateSandboxInstanceResponse} */
  UpdateSandboxInstance(data: UpdateSandboxInstanceRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSandboxInstanceResponse>;
  /** 更新沙箱工具 {@link UpdateSandboxToolRequest} {@link UpdateSandboxToolResponse} */
  UpdateSandboxTool(data: UpdateSandboxToolRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSandboxToolResponse>;
  /** 更新 Volume {@link UpdateVolumeRequest} {@link UpdateVolumeResponse} */
  UpdateVolume(data?: UpdateVolumeRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateVolumeResponse>;
  /** 更新 VolumeTemplate {@link UpdateVolumeTemplateRequest} {@link UpdateVolumeTemplateResponse} */
  UpdateVolumeTemplate(data?: UpdateVolumeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateVolumeTemplateResponse>;
}

export declare type Versions = ["2025-09-20"];

export default Ags;
