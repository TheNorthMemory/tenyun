/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** AccountInfo 实例账号信息 账号最大连接数限制与过期时间本期不支持，已从请求与响应中移除。 */
declare interface AccountInfo {
  /** 账号名 */
  Name?: string;
  /** 可登录主机，% 表示不限制来源 */
  Host?: string;
  /** 账号状态。取值：normal-正常、locked-已锁定（锁定后禁止登录，账号保留） */
  Status?: string;
}

/** AiEngineSpec AI 计算引擎（Ray 算力底座）购买参数。仅 Enable=true 时开通，开通作为创建流程的阻塞子步骤。 */
declare interface AiEngineSpec {
  /** 是否开通 AI 计算引擎。开通作为创建流程的阻塞子步骤，实例需等 AI 引擎就绪后才置为 running，开通失败实例进入 blocked。 */
  Enable?: boolean;
  /** AI 计算引擎使用的安全组ID列表，元素格式为 sg- 加 1-40 位字母或数字，最多 5 个，重复项自动去重；不传时使用平台默认配置。格式非法或超过 5 个返回 InvalidParameterValue.SecurityGroupIds。 */
  SecurityGroupIds?: string[];
}

/** AnalysisSpec 分析引擎规格（analysiscatalog + sqle 组件）。传入本结构即视为启用分析引擎；Cpu 与 Memory 须命中 DescribeSpecs（Engine=Analysis）返回的售卖档位；TDE 透明数据加密开关在本结构内。 */
declare interface AnalysisSpec {
  /** 是否启用分析引擎。注意：创建流程按 Analysis 结构是否存在判断，传入本结构即启用，本字段当前不参与判断。 */
  Enable?: boolean;
  /** 分析引擎数据面组件的 CPU 核数，单位：核。必填，须为大于 0 的整数，且与 Memory 组合命中 DescribeSpecs（Engine=Analysis）返回的档位，否则返回 InvalidParameterValue.Spec。 */
  Cpu?: number;
  /** 分析引擎数据面组件的内存大小，单位：GB。必填，须为大于 0 的整数，且与 Cpu 组合命中售卖档位。 */
  Memory?: number;
  /** 分析引擎数据面组件的节点数，单位：个，最小 1。analysiscatalog 管控组件的副本数由实例的 DeployMode 决定（高可用版 3、单节点版 1）。 */
  NodeCount?: number;
  /** 分析引擎数据面组件的磁盘容量，单位：GB；不传时使用默认值 20GB。仅作用于分析引擎数据面，管控组件使用默认磁盘。 */
  DiskSize?: number;
  /** Analysis 数据面组件的存储类型，取值须在该引擎 DescribeSpecs（Engine=Analysis）返回的 DiskTypes 内，常见 CLOUD_PREMIUM、CLOUD_SSD、CLOUD_HSSD、LOCAL_SSD。不传默认 CLOUD_SSD，不会沿用实例顶层 DiskType */
  StorageType?: string;
  /** 是否开启 TDE 透明数据加密，默认 false，开启后实例生命周期内不可关闭（内核约束）。仅启用分析引擎时可开启：开启时校验 CAM 服务角色授权，未授权返回 AuthFailure.TDEKmsRole；并在客户账号下幂等创建 KMS CMK，失败返回 FailedOperation.TDECreateKey；TDE 地域未配置时返回 UnsupportedOperation.TDEVersion。 */
  EnableEncryption?: boolean;
}

/** ConnectionEndpoint 单个连接端点，对应控制台连接信息中的一个条目。Address 为空表示还没有可用地址：Status=opening 时正在开通（此时也刻意不给地址），Status=closed 时未开启或引擎未启用 */
declare interface ConnectionEndpoint {
  /** 连接方式英文标识，如 MySQL、ArrowFlightSQL、LanceDB、IcebergREST、OpenSearch、SearchDashboard */
  Name?: string;
  /** 连接方式标题（控制台条目名称），如 MySQL 协议、Arrow Flight SQL */
  Title?: string;
  /** 连接方式说明文案，描述该接入方式适用的场景 */
  Description?: string;
  /** 连接地址，格式为 {VIP}:{端口}，如 10.0.15.25:3306。未开启（closed）或开启中（opening）时为空字符串 */
  Address?: string;
  /** 开通状态。取值：closed-未开启、opening-开启中（已提交开通，云巢尚未完成绑定）、opened-已开启 */
  Status?: string;
  /** 开通状态中文描述，与 Status 对应：未开启 / 开启中 / 已开启 */
  StatusDesc?: string;
}

/** EngineConfig 引擎配置，列表页、详情页与引擎管理共用。仅包含已启用的引擎（未启用的不返回），故无 Enable 标记；宽表引擎未建成时不返回 */
declare interface EngineConfig {
  /** 引擎类型。取值：Nexa-数据库引擎、Analysis-分析引擎、Search-搜索引擎、WideTable-宽表引擎 */
  EngineType?: string;
  /** 该引擎的CPU核数，单位：核，取该引擎数据面组件的规格；无数据面组件时取管控组件的规格 */
  Cpu?: number;
  /** 该引擎的内存大小，单位：GB，取该引擎数据面组件的规格；无数据面组件时取管控组件的规格 */
  Memory?: number;
  /** 该引擎的节点数量，单位：个，仅统计数据面节点，不含管控组件副本 */
  NodeCount?: number;
  /** 该引擎的内核版本，如 1.2507.1.0，取自实例创建时选定的引擎版本；宽表引擎返回上游确认的集群版本 */
  KernelVersion?: string;
  /** 该引擎的磁盘大小，单位：GB，取该引擎数据面组件的规格；无数据面组件时取管控组件的规格 */
  DiskSize?: number;
  /** 该引擎的磁盘类型。取值：CLOUD_PREMIUM-高性能云盘、CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘 */
  DiskType?: string;
  /** 该引擎的内网访问地址（VIP），取该引擎数据面组件的网络记录；无网络记录时为空字符串 */
  Vip?: string;
  /** 该引擎的服务端口，各引擎监听端口不同：Nexa 为 3306、Analysis 为 6008、Search 为 9200；无网络记录时为 0 */
  VPort?: number;
  /** 该引擎的创建时间，取该引擎下最早创建的组件时间，格式为 YYYY-MM-DD HH:mm:ss */
  CreateTime?: string;
  /** 该引擎是否开启 TDE 透明数据加密。取值：true-已开启、false-未开启。TDE 归属分析引擎，故仅 Analysis 引擎会返回 true，其余引擎不返回该字段 */
  EnableEncryption?: boolean | null;
}

/** InstanceListItem 实例列表项，仅包含列表页展示所需字段；实例的完整配置信息请调用 DescribeInstanceDetail 查询 */
declare interface InstanceListItem {
  /** 实例ID，全局唯一，格式为 tdsqlnexa- 加 10 位 base36 字符，如 tdsqlnexa-3wu8sxzosu */
  InstanceId?: string;
  /** 实例名称，长度 0-64 个字符；创建时未指定则由系统自动生成 */
  InstanceName?: string;
  /** 实例状态。取值：creating-创建中、running-运行中、modifying-变配中、adding_engines-添加引擎中、removing_engines-移除引擎中、modifying_dashboard-变更Dashboard中、isolating-隔离中、isolated-已隔离、destroying-销毁中、destroyed-已销毁 */
  Status?: string;
  /** 实例状态的中文描述，与 Status 一一对应，如 创建中、运行中 */
  StatusDesc?: string;
  /** 实例所在地域，如 ap-guangzhou */
  Region?: string;
  /** 实例主可用区，如 ap-guangzhou-7 */
  Zone?: string;
  /** 实例的可用区列表，单可用区实例为单元素，多可用区实例返回多个可用区 */
  Zones?: string[] | null;
  /** 实例所属私有网络ID，如 vpc-777724wx */
  VpcId?: string;
  /** 实例所属子网ID，如 subnet-f2mnqyt4 */
  SubnetId?: string;
  /** 实例的内网访问地址（VIP），控制台与业务连接使用该地址 */
  Vip?: string;
  /** 实例的内网服务端口，固定为 3306（MySQL 协议业务端口） */
  VPort?: number;
  /** 实例CPU核数，单位：核，取数据库引擎（runtime 组件）的规格 */
  Cpu?: number;
  /** 实例内存大小，单位：GB，取数据库引擎（runtime 组件）的规格 */
  Memory?: number;
  /** 实例磁盘大小，单位：GB，取数据库引擎（runtime 组件）的规格 */
  DiskSize?: number;
  /** 实例磁盘类型。取值：CLOUD_PREMIUM-高性能云盘、CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘 */
  DiskType?: string;
  /** 可用性配置。取值：HighAvailability-高可用版、SingleNode-单节点版 */
  DeployMode?: string;
  /** 该实例已启用的引擎配置列表，未启用的引擎不返回；无引擎信息时为空数组 */
  Engines?: EngineConfig[] | null;
  /** 实例创建时间，格式为 YYYY-MM-DD HH:mm:ss */
  CreateTime?: string;
  /** 当前状态下允许对该实例执行的操作名称列表，用于控制台按钮展示；当前状态不满足前置条件的操作不会出现在列表中 */
  AllowedActions?: string[] | null;
}

/** NTSSpec NTS 传输服务规格（ntsmaster + nts 组件）。传入本结构即视为启用 NTS；ntsmaster 固定 2 个节点，NodeCount 全部作为 nts 组件的节点数；Cpu 与 Memory 两个组件共用同一份规格，与 ModifyInstanceNTSSpec 口径一致。 */
declare interface NTSSpec {
  /** 是否启用 NTS 传输服务。注意：创建流程按 NTS 结构是否存在判断，传入本结构即启用，本字段当前不参与判断。 */
  Enable?: boolean;
  /** ntsmaster 与 nts 组件共用的 CPU 核数，单位：核。 */
  Cpu?: number;
  /** ntsmaster 与 nts 组件共用的内存大小，单位：GB。 */
  Memory?: number;
  /** nts 组件的节点数，单位：个；ntsmaster 固定 2 节点，由系统分配，不占用本字段。 */
  NodeCount?: number;
  /** 各 NTS 组件的磁盘容量，单位：GB；不传时使用默认值 20GB。NTS 挂盘只存日志，盘型固定为 CLOUD_SSD，不对外提供。 */
  DiskSize?: number;
}

/** SaleRegionInfo 售卖地域信息 */
declare interface SaleRegionInfo {
  /** 地域标识，如 ap-guangzhou */
  Region?: string;
  /** 地域名称，如 广州地域 */
  RegionName?: string;
  /** 地域是否开放售卖。取值：1-可售卖，0-不可售卖 */
  Enable?: number;
  /** 该地域下的可用区列表，仅包含已开放售卖的可用区 */
  ZoneList?: SaleZoneInfo[] | null;
}

/** SaleZoneInfo 售卖可用区信息 */
declare interface SaleZoneInfo {
  /** 可用区标识，如 ap-guangzhou-6 */
  Zone?: string;
  /** 可用区名称，如 广州六区 */
  ZoneName?: string;
  /** 可用区是否开放售卖。取值：1-可售卖，0-不可售卖 */
  Enable?: number;
  /** 该可用区支持的磁盘类型。取值：CLOUD_PREMIUM-高性能云盘、CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘。创建实例时 DiskType 只能取本字段返回的值 */
  DiskTypes?: string[] | null;
}

/** SearchSpec 搜索引擎规格（searchmaster + search + searchDashboard 三类组件）。传入本结构即视为启用搜索引擎；Cpu 与 Memory 须命中 DescribeSpecs（Engine=Search）返回的售卖档位，searchmaster 的副本数由实例的 DeployMode 决定。 */
declare interface SearchSpec {
  /** 是否启用搜索引擎。注意：创建流程按 Search 结构是否存在判断，传入本结构即启用，本字段当前不参与判断。 */
  Enable?: boolean;
  /** search 数据面组件的 CPU 核数，单位：核。必填，须为大于 0 的整数，且与 Memory 组合命中 DescribeSpecs（Engine=Search）返回的档位，否则返回 InvalidParameterValue.Spec。 */
  Cpu?: number;
  /** search 数据面组件的内存大小，单位：GB。必填，须为大于 0 的整数，且与 Cpu 组合命中售卖档位。 */
  Memory?: number;
  /** search 数据面组件的节点数，单位：个，最小 1。searchmaster 为管控组件，其副本数由实例的 DeployMode 决定（高可用版 3、单节点版 1），不取本字段。 */
  NodeCount?: number;
  /** search 数据面组件的磁盘容量，单位：GB；不传时使用默认值 20GB。仅作用于 search 组件，searchmaster 始终使用管控侧默认磁盘。 */
  DiskSize?: number;
  /** Search 数据面组件的存储类型，取值须在该引擎 DescribeSpecs（Engine=Search）返回的 DiskTypes 内，常见 CLOUD_PREMIUM、CLOUD_SSD、CLOUD_HSSD、LOCAL_SSD。不传默认 CLOUD_SSD，不会沿用实例顶层 DiskType */
  StorageType?: string;
  /** 是否额外部署 SearchDashboard（Kibana 类）组件，默认 false。该组件规格固定为 1C1G 单节点，不接受调用方指定。 */
  EnableDashboard?: boolean;
}

/** SpecItem 售卖规格项。StorageType、SpecType 仅 Engine=WideTable 时返回，其余字段各引擎通用 */
declare interface SpecItem {
  /** 规格编码，格式为 {CPU}C{内存}G，如 1C2G。宽表引擎下同一编码可能对应云盘和本地盘两种档位，需结合 StorageType 区分 */
  SpecCode?: string;
  /** 规格名称。宽表引擎当前不返回名称，该字段为空字符串 */
  SpecName?: string;
  /** CPU 核数 */
  Cpu?: number;
  /** 内存大小(GB) */
  Memory?: number;
  /** 默认磁盘大小(GB) */
  Disk?: number;
  /** 磁盘大小下限(GB)，创建实例时 DiskSize 的取值下限 */
  DiskMin?: number;
  /** 磁盘大小上限(GB)，创建实例时 DiskSize 的取值上限 */
  DiskMax?: number;
  /** 节点数下限，创建实例时 NodeCount 的取值下限 */
  NodeMin?: number;
  /** 节点数上限，创建实例时 NodeCount 的取值上限 */
  NodeMax?: number;
  /** 支持的磁盘类型。取值：CLOUD_PREMIUM-高性能云盘、CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘。宽表引擎固定返回空数组，盘型请看 StorageType */
  DiskTypes?: string[] | null;
  /** 宽表盘型，仅 Engine=WideTable 时返回。取值：CLOUD_SSD-云盘、LOCAL_SSD-本地SSD盘 */
  StorageType?: string;
  /** 宽表规格类型（CPU:内存），仅 Engine=WideTable 时返回。取值：1:2、1:4，仅供展示筛选，创建实例时无需传入 */
  SpecType?: string;
}

/** VersionInfo 版本信息 */
declare interface VersionInfo {
  /** 内核版本号，可直接作为创建实例的 KernelVersion 参数传入 */
  Version?: string;
  /** 版本标签。取值：stable-稳定版，beta-测试版 */
  Tag?: string;
  /** 版本发布时间，格式 YYYY-MM-DD HH:mm:ss；未记录时为空字符串 */
  ReleaseTime?: string;
}

/** WideTableNodeInfo 宽表数据节点明细，逐节点一行。磁盘为节点配置容量维度，实时用量待存储监控接入 */
declare interface WideTableNodeInfo {
  /** 节点名（pod 名） */
  NodeName?: string;
  /** 节点 IP 地址 */
  Ip?: string;
  /** 节点状态（上游视角），如 running */
  NodeStatus?: string;
  /** 数据盘容量(GB) */
  DataDisk?: number;
  /** 日志盘容量(GB) */
  LogDisk?: number;
  /** 节点ID（上游 TDSQL-B 节点标识） */
  NodeId?: string;
}

/** WideTableSpec 宽表引擎规格的对外契约，创建实例与添加引擎两个入口共用。宽表引擎由 Nexa 代持创建外部 TDSQL-B 集群，用户不感知该集群；StorageType、Cpu、Memory、DiskSize 须命中 DescribeSpecs（Engine=WideTable）返回的盘型与档位，NodeCount 须与实例的 DeployMode 匹配。流程内部规格见 workflow/types.WideTableSpec。 */
declare interface WideTableSpec {
  /** 宽表存储类型。取值：CLOUD_SSD-云盘、LOCAL_SSD-本地SSD盘；兼容别名 CLOUD_HSSD、CLOUD_TCS（内部归一化为对应盘型）。必填，且该盘型须出现在上游档位目录中，否则返回 InvalidParameterValue.Spec。 */
  StorageType: string;
  /** 单节点 CPU 核数（整数核），必填。Cpu 与 Memory 必须命中 DescribeSpecs（Engine=WideTable）返回的档位，且内存需为 CPU 的 2 倍或 4 倍，否则返回 InvalidParameterValue.Spec。 */
  Cpu: number;
  /** 单节点内存大小，单位：GB，必填。需与 Cpu 组成上游档位目录中真实存在的规格。 */
  Memory: number;
  /** 单节点磁盘容量，单位：GB，必填；须落在该档位的磁盘上下限（DescribeSpecs 返回的 DiskMin～DiskMax）之间，实例总容量 = 单节点容量 × 节点数。 */
  DiskSize: number;
  /** 宽表数据节点数：基础版（DeployMode=SingleNode）必须为 1；高可用版（DeployMode=HighAvailability）必须至少 3，须显式传入。超出该档位的节点数范围时返回 InvalidParameterValue.Spec。 */
  NodeCount?: number;
}

declare interface CreateInstanceAccountRequest {
  /** 实例ID */
  InstanceId: string;
  /** 账号名，长度 1-32 个字符 */
  Name: string;
  /** 账号密码，长度 8-64 个字符。复杂度不做前置校验，由引擎的密码策略决定，不合规时返回 FailedOperation.DownstreamError */
  Password: string;
  /** 可登录主机，默认 %（不限制来源）。传具体主机时仅该主机可登录 */
  Host?: string;
}

declare interface CreateInstanceAccountResponse {
  /** 账号ID，格式为 {账号名}@{主机}，如 app_user@% */
  AccountId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInstancesRequest {
  /** 实例所属私有网络ID，如 vpc-qiw9x3c7。必填，须为 Region 下已存在的私有网络，且与 SubnetId 同属一个 VPC。 */
  VpcId: string;
  /** 实例所属子网ID，如 subnet-fqjveegs。必填，须属于 VpcId 指定的私有网络，且其可用区覆盖 Zone 或 Zones 中的可用区。 */
  SubnetId: string;
  /** 实例数据库引擎（Nexa runtime 组件）的 CPU 核数，单位：核。必填，须为大于 0 的整数；与 Memory 的组合必须是 DescribeSpecs（Engine=Nexa）返回的售卖档位之一，否则返回 InvalidParameterValue.Spec。 */
  Cpu: number;
  /** 实例数据库引擎的内存大小，单位：GB。必填，须为大于 0 的整数；与 Cpu 的组合必须是 DescribeSpecs（Engine=Nexa）返回的售卖档位之一，否则返回 InvalidParameterValue.Spec。 */
  Memory: number;
  /** 实例数据库引擎的磁盘容量，单位：GB。必填，须为大于 0 的整数，并落在该档位的磁盘上下限（DescribeSpecs 返回的 DiskMin～DiskMax）之间。 */
  DiskSize: number;
  /** 实例数据库引擎的磁盘类型。必填，取值：CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘、LOCAL_SSD-本地SSD盘，传入其他值返回 InvalidParameterValue。注意：DescribeSaleInfo 返回的 DiskTypes 可能包含 CLOUD_PREMIUM，本接口当前不接受该盘型 */
  DiskType: string;
  /** 实例名称，长度 0-64 个字符。不传或传空字符串时，默认取本次生成的实例ID（tdsqlnexa- 开头）。 */
  InstanceName?: string;
  /** 主可用区，如 ap-guangzhou-7。与 Zones 至少传一个，两者同时传入时以 Zones 为准；须为 Region 下已开放售卖的可用区（见 DescribeSaleInfo），否则返回 InvalidParameterValue.Zone。 */
  Zone?: string;
  /** 可用区列表，1-3 个元素，元素不可重复，须与 Region 同地域。首元素为主可用区，各组件的多副本按顺序轮询均分到这些可用区。与 Zone 至少传一个，同时传入时以本字段为准；超过 3 个或含重复值返回 InvalidParameterValue.Zone。高可用版（DeployMode=HighAvailability）建议传入多个可用区以获得跨可用区容灾。 */
  Zones?: string[];
  /** Nexa 数据面（runtime）节点数，单位：个，默认 1，最小 1。管控组件 catalog 的副本数由 DeployMode 决定（高可用版 3、单节点版 1），不取本字段。 */
  NodeCount?: number;
  /** 实例 root 账号密码，长度 8-64 位，须同时包含大写字母、小写字母、数字和特殊字符（如 !@#&*_+-）；不能包含空白字符，也不能包含 % $ = 三个字符（连接串与格式串场景会被转义或截断）。不传时由系统随机生成并加密保存。不符合规则返回 InvalidParameterValue.AdminPassword。 */
  AdminPassword?: string;
  /** 创建数量，默认 1，取值 1-100（超出范围按参数校验失败返回 InvalidParameterValue）。注意：当前实现只按第一个实例创建记录并启动创建流程，返回值中其余实例ID不会被真正创建，请固定传 1。 */
  GoodsNum?: number;
  /** 服务端口，当前版本不生效：端口由创建流程固定分配（MySQL 协议业务端口为 3306），本字段不参与创建。 */
  Port?: number;
  /** 内核版本号，如 1.2507.1.0，可通过 DescribeVersions 查询可选版本。不传时自动选取该产品最新启用的版本；传入的版本不存在或未启用时返回 InvalidParameterValue.KernelVersion。 */
  KernelVersion?: string;
  /** 可用性配置，取值：HighAvailability-高可用版（管控组件 3 副本）、SingleNode-单节点版（管控组件 1 副本）。不传默认 SingleNode，传入其他值返回 InvalidParameterValue。 */
  DeployMode?: string;
  /** 是否启用 Nexa 数据面引擎（AS 组件），不传默认 true。为 false 时不创建 Nexa 引擎及其管控组件，此时 Cpu、Memory 也不再用于匹配 Nexa 售卖规格。 */
  EnableNexa?: boolean;
  /** 搜索引擎规格，不传则不启用。传入后按 SearchSpec 创建 searchmaster、search 组件，可选 SearchDashboard；Cpu 与 Memory 须命中 DescribeSpecs（Engine=Search）返回的档位。 */
  Search?: SearchSpec;
  /** 分析引擎规格，不传则不启用。传入后创建 analysiscatalog 与 sqle 组件；TDE 透明数据加密开关在本结构的 EnableEncryption 中。 */
  Analysis?: AnalysisSpec;
  /** 宽表引擎规格，不传则不启用。启用时由 Nexa 代持创建外部 TDSQL-B 集群（用户不感知该集群），规格与盘型按上游档位目录校验，NodeCount 须与 DeployMode 匹配，不合法返回 InvalidParameterValue.Spec。 */
  WideTable?: WideTableSpec;
  /** NTS 传输服务规格，不传则不启用。ntsmaster 固定 2 节点，NodeCount 作为 nts 组件的节点数，Cpu 与 Memory 由两个组件共用。 */
  NTS?: NTSSpec;
  /** 是否启用 GooseFS 缓存加速，默认 false。创建时据此从 COS 资源池分配桶：启用时只匹配已配置 GooseFS 的桶，未启用时只匹配未配置 GooseFS 的桶。 */
  EnableGooseFS?: boolean;
  /** AI 计算引擎（MCE Ray 算力底座）购买选项，不传则不开通。开通作为创建流程的阻塞子步骤，实例需等 AI 引擎就绪后才置为 running，开通失败实例进入 blocked。 */
  AiEngine?: AiEngineSpec;
}

declare interface CreateInstancesResponse {
  /** 本次创建的实例ID列表，元素格式为 tdsqlnexa- 加 10 位 base36 字符，如 tdsqlnexa-fyglwl6kti。当前版本一次请求只创建一个实例，正常返回 1 个元素。 */
  InstanceIds?: string[] | null;
  /** 创建流程的异步任务ID，格式为 {InstanceId}-create-instance-{唯一后缀}，用于在流程日志中追踪本次创建；实例进度请按 InstanceId 调用 DescribeInstances 或 DescribeInstanceDetail 查询。 */
  FlowId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceAccountsRequest {
  /** 实例ID */
  InstanceId: string;
  /** 账号名筛选，精确匹配（引擎侧按 User 等值过滤），不传返回全部 */
  Name?: string;
  /** 分页偏移量，从 0 开始，表示跳过前 N 条记录，默认 0 */
  Offset?: number;
  /** 单次返回的记录数，取值范围 1-100，默认 10，超出范围返回 InvalidParameterValue */
  Limit?: number;
}

declare interface DescribeInstanceAccountsResponse {
  /** 符合条件的账号总数，不受 Offset/Limit 影响 */
  TotalCount?: number;
  /** 当前页的账号列表，不含引擎内置账号 */
  Items?: AccountInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceConnectionRequest {
  /** 实例ID */
  InstanceId: string;
}

declare interface DescribeInstanceConnectionResponse {
  /** Nexa 引擎连接端点。Nexa 引擎按固定顺序返回 4 个连接端点。默认连接端点随实例创建开通；其余端点默认未开启，状态（Status）为 closed，连接地址（Address）为空。 */
  Nexa?: ConnectionEndpoint[] | null;
  /** Search 引擎连接端点列表 */
  Search?: ConnectionEndpoint[] | null;
  /** Analysis 引擎连接端点列表 */
  Analysis?: ConnectionEndpoint[] | null;
  /** 宽表引擎 连接端点。宽表引擎未启用或尚未建成时，返回空数组。连接开通中会返回一个端点，但连接地址（Address）为空；连接开通后，该端点会提供用于读写宽表数据的连接地址。 */
  WideTable?: ConnectionEndpoint[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceDetailRequest {
  /** 实例ID，必填，长度 1-64 个字符，格式为 tdsqlnexa- 加 10 位 base36 字符，如 tdsqlnexa-3wu8sxzosu；未传或长度超出范围返回 InvalidParameterValue，实例不存在返回 ResourceNotFound.Instance */
  InstanceId: string;
}

declare interface DescribeInstanceDetailResponse {
  /** 实例ID，全局唯一，格式为 tdsqlnexa- 加 10 位 base36 字符，如 tdsqlnexa-3wu8sxzosu */
  InstanceId?: string;
  /** 实例名称，长度 0-64 个字符；创建时未指定则由系统自动生成 */
  InstanceName?: string;
  /** 实例所在地域，如 ap-guangzhou */
  Region?: string;
  /** 实例主可用区，如 ap-guangzhou-7 */
  Zone?: string;
  /** 实例的可用区列表，单可用区实例为单元素，多可用区实例返回多个可用区 */
  Zones?: string[] | null;
  /** 实例状态。取值：creating-创建中、running-运行中、modifying-变配中、adding_engines-添加引擎中、removing_engines-移除引擎中、modifying_dashboard-变更Dashboard中、isolating-隔离中、isolated-已隔离、destroying-销毁中、destroyed-已销毁 */
  Status?: string;
  /** 实例状态的中文描述，与 Status 一一对应，如 创建中、运行中 */
  StatusDesc?: string;
  /** 实例的节点总数，单位：个，按实例下所有组件的 node_count 求和，含管控组件副本（高可用版 catalog、analysiscatalog 各 3 个），因此可能大于 Engines 中节点数之和；组件记录缺失或查询失败时返回 0 */
  NodeCount?: number;
  /** 实例CPU核数，单位：核，取数据库引擎（runtime 组件）的规格 */
  Cpu?: number;
  /** 实例内存大小，单位：GB，取数据库引擎（runtime 组件）的规格 */
  Memory?: number;
  /** 实例磁盘大小，单位：GB，取数据库引擎（runtime 组件）的规格 */
  DiskSize?: number;
  /** 实例磁盘类型。取值：CLOUD_PREMIUM-高性能云盘、CLOUD_SSD-云盘、CLOUD_HSSD-增强型云盘 */
  DiskType?: string;
  /** 实例内核版本，如 1.2507.1.0，取实例创建时选定的引擎版本 */
  KernelVersion?: string;
  /** 实例所属私有网络ID，如 vpc-777724wx，取数据库引擎（runtime 组件）业务端口 3306 的网络记录 */
  VpcId?: string;
  /** 实例所属子网ID，如 subnet-f2mnqyt4，取数据库引擎（runtime 组件）业务端口 3306 的网络记录 */
  SubnetId?: string;
  /** 实例的内网访问地址（VIP），控制台与业务连接使用该地址 */
  Vip?: string;
  /** 实例的内网服务端口，固定为 3306（MySQL 协议业务端口）；查询不到 runtime 网络记录时为 0 */
  VPort?: number;
  /** 可用性配置。取值：HighAvailability-高可用版、SingleNode-单节点版 */
  DeployMode?: string;
  /** 该实例已启用的引擎配置列表，未启用的引擎不返回；无引擎信息时为空数组 */
  Engines?: EngineConfig[] | null;
  /** 是否开启 GooseFS 加速。取值：true-已开启、false-未开启 */
  EnableGooseFS?: boolean;
  /** 是否开启 TDE 透明数据加密。取值：true-已开启、false-未开启；开启后实例生命周期内不可关闭 */
  EnableEncryption?: boolean;
  /** 当前状态下允许对该实例执行的操作名称列表，用于控制台按钮展示，与 DescribeInstances 返回同一份；含增删引擎、变配等，当前状态不满足前置条件的操作不会出现在列表中 */
  AllowedActions?: string[] | null;
  /** 实例创建时间，格式为 YYYY-MM-DD HH:mm:ss */
  CreateTime?: string;
  /** 实例最后更新时间，格式为 YYYY-MM-DD HH:mm:ss */
  UpdateTime?: string;
  /** 实例到期时间，格式为 YYYY-MM-DD HH:mm:ss；未设置到期时间时不返回该字段 */
  ExpireTime?: string | null;
  /** 实例隔离时间，格式为 YYYY-MM-DD HH:mm:ss；未隔离时不返回该字段 */
  IsolatedTime?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceEnginesRequest {
  /** 实例ID */
  InstanceId: string;
  /** 引擎类型筛选，区分大小写。取值：Nexa-数据库引擎、Analysis-分析引擎、Search-搜索引擎。不传返回全部引擎。不支持按 WideTable 筛选，传其他值返回 InvalidParameterValue */
  EngineType?: string;
}

declare interface DescribeInstanceEnginesResponse {
  /** 引擎总数，等于筛选后的 Items 长度 */
  TotalCount?: number;
  /** 引擎配置列表，仅包含已启用的引擎 */
  Items?: EngineConfig[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstanceNTSRequest {
  /** 实例ID */
  InstanceId: string;
}

declare interface DescribeInstanceNTSResponse {
  /** 实例ID */
  InstanceId?: string;
  /** 服务状态。取值：running-运行中、enabling-开启中、disabling-关闭中、modifying-调整规格中、failed-异常（开启/关闭流程失败）、disabled-未开启 */
  Status?: string;
  /** 服务状态中文描述，可直接展示：运行中 / 开启中 / 关闭中 / 调整规格中 / 异常 / 未开启 */
  StatusDesc?: string;
  /** 单节点 CPU 核数，ntsmaster 与 nts 组件共用；未开启时为 0 */
  Cpu?: number;
  /** 单节点内存大小(GB)，ntsmaster 与 nts 组件共用；未开启时为 0 */
  Memory?: number;
  /** 节点总数，为 ntsmaster（固定 2）与 nts 组件节点数之和；未开启时为 0 */
  NodeCount?: number;
  /** 服务版本，取实例内核版本 */
  Version?: string;
  /** 开通时间，为组件最近一次开启或调整规格的时间，格式 YYYY-MM-DD HH:mm:ss；未开启时为空字符串 */
  CreateTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInstancesRequest {
  /** 实例ID筛选，按包含关系模糊匹配，可只传实例ID的一部分，如传 tdsqlnexa 可匹配全部实例；不传时不做该条件过滤 */
  InstanceId?: string;
  /** 实例名称筛选，按包含关系模糊匹配，不区分大小写；不传时不做该条件过滤 */
  InstanceName?: string;
  /** 状态筛选，精确匹配。取值：creating-创建中、running-运行中、modifying-变配中、adding_engines-添加引擎中、removing_engines-移除引擎中、modifying_dashboard-变更Dashboard中、isolating-隔离中、isolated-已隔离、destroying-销毁中、destroyed-已销毁。传入枚举外的值返回 InvalidParameterValue.Status。不传时默认排除已销毁（destroyed）的实例 */
  Status?: string;
  /** 排序字段，区分大小写，默认值：id。取值：id-实例主键、create_time-创建时间、update_time-更新时间、instance_name-实例名称、instance_id-实例ID、status-实例状态。传入白名单外的值返回 InvalidParameterValue.OrderBy。按非唯一字段排序时会自动追加 id 作为次级排序键，保证分页结果稳定 */
  OrderBy?: string;
  /** 排序方向，默认值：DESC。取值：ASC-正序、DESC-倒序。传入其他值返回 InvalidParameterValue */
  OrderType?: string;
  /** 分页偏移量，从 0 开始，表示跳过前 N 条记录，需与 Limit 配合使用。默认值：0 */
  Offset?: number;
  /** 单次返回的记录数。取值范围：1-100，默认值：10，超出范围返回 InvalidParameterValue */
  Limit?: number;
}

declare interface DescribeInstancesResponse {
  /** 符合条件的实例总数，不受 Offset/Limit 影响，可与 Limit 配合计算总页数；筛选条件变化时会随之变化 */
  TotalCount?: number;
  /** 当前页的实例列表，按 OrderBy/OrderType 排序；无符合条件的实例时返回空数组 */
  Items?: InstanceListItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSaleInfoRequest {
}

declare interface DescribeSaleInfoResponse {
  /** 可售卖地域列表，仅包含已开放售卖的地域 */
  RegionList?: SaleRegionInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSpecsRequest {
  /** 引擎类型，区分大小写。取值：Nexa-数据库引擎、Analysis-分析引擎、Search-搜索引擎、WideTable-宽表引擎、NTS-传输服务。不传或传空字符串时按 Nexa 处理 */
  Engine?: string;
}

declare interface DescribeSpecsResponse {
  /** 售卖规格列表。宽表以外的引擎按 CPU 从低到高、内存从低到高返回；宽表按上游返回顺序 */
  SpecSet?: SpecItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVersionsRequest {
}

declare interface DescribeVersionsResponse {
  /** 可用版本总数 */
  TotalCount?: number;
  /** 可用版本列表，仅包含已开放使用的版本，新录入的版本排在前面 */
  Items?: VersionInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWideTableEngineRequest {
  /** 实例ID（Nexa 实例，tdsqlnexa- 开头） */
  InstanceId: string;
}

declare interface DescribeWideTableEngineResponse {
  /** 是否已启用并建成宽表引擎。为 false 时其余字段均为空值或 0 */
  Enabled?: boolean;
  /** 宽表集群字符集，创建时固定为 utf8mb4 */
  Charset?: string;
  /** 宽表引擎内网连接地址（VIP），未启用时为空 */
  Vip?: string;
  /** 宽表引擎连接端口，固定为 4408；未启用时为 0 */
  VPort?: number;
  /** 宽表引擎状态。取值：creating-创建中、running-运行中、modifying-变配中、restarting-重启中、modifying_params-改参中、removing-摘除中、removed-已摘除 */
  Status?: string;
  /** 宽表存储类型。取值：CLOUD_SSD-云盘、LOCAL_SSD-本地SSD盘 */
  StorageType?: string;
  /** 宽表集群创建时间，格式 YYYY-MM-DD HH:mm:ss；未启用时为空 */
  CreateTime?: string;
  /** 宽表集群内核版本（上游 TDSQL-B 创建的版本），上游不可达时为空 */
  KernelVersion?: string;
  /** 宽表单节点 CPU 核数，上游不可达时为 0 */
  Cpu?: number;
  /** 宽表单节点内存(GB)，上游不可达时为 0 */
  Memory?: number;
  /** 宽表数据节点数量，上游不可达时为 0 */
  NodeCount?: number;
  /** 宽表数据节点明细，仅包含数据节点（hybrid），MC 管控节点不展示；上游不可达时为空数组 */
  NodeItems?: WideTableNodeInfo[] | null;
  /** 上游 TDSQL-B 是否不可达。为 true 时 KernelVersion、Cpu、Memory、NodeCount、NodeItems 等上游来源字段为零值，本地字段（Status、Vip、VPort、StorageType 等）仍可用 */
  UpstreamUnreachable?: boolean;
  /** 宽表集群实例ID（TDSQL-B 侧，tdsql3- 开头），与请求中的 Nexa 实例ID 不同；未启用时为空 */
  InstanceId?: string;
  /** 宽表集群所在地域，未启用时为空 */
  Region?: string;
  /** 宽表集群归属的应用ID，未启用时为 0 */
  AppId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyInstancesRequest {
  /** 待销毁的实例ID列表，至少 1 个。不存在的实例当前会被静默跳过，建议调用后按实例ID查询状态确认 */
  InstanceIds?: string[];
}

declare interface DestroyInstancesResponse {
  /** 异步任务流ID，格式为 {InstanceId}-destroy-instance-{唯一后缀}。批量销毁时按请求中第一个实例ID生成，仅用于日志追踪，不代表整批任务的进度 */
  FlowId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IsolateInstancesRequest {
  /** 待隔离的实例ID列表，至少 1 个。只有状态为 running 的实例会被隔离；实例不存在或状态不是 running 时当前实现不会报错 */
  InstanceIds?: string[];
}

declare interface IsolateInstancesResponse {
  /** 隔离成功的实例ID列表 */
  SuccessInstanceIds?: string[] | null;
  /** 隔离失败的实例ID列表，当前实现仅在数据库更新报错时计入；实例不存在或状态不满足时更新 0 行，仍会计入成功列表 */
  FailedInstanceIds?: string[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInstanceAccountPasswordRequest {
  /** 实例ID */
  InstanceId: string;
  /** 账号名，长度 1-32 个字符。内置 root 账号不允许修改 */
  Name: string;
  /** 新密码，长度 8-64 个字符。复杂度不做前置校验，由引擎的密码策略决定，不合规时返回 FailedOperation.DownstreamError */
  Password: string;
  /** 可登录主机，默认 %（不限制来源），需与创建账号时的 Host 一致，否则定位不到账号 */
  Host?: string;
}

declare interface ModifyInstanceAccountPasswordResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ReleaseIsolatedInstancesRequest {
  /** 待解隔离的实例ID列表，至少 1 个。只有状态为 isolated 的实例会被恢复；实例不存在或状态不是 isolated 时当前实现不会报错 */
  InstanceIds?: string[];
}

declare interface ReleaseIsolatedInstancesResponse {
  /** 解隔离成功的实例ID列表 */
  SuccessInstanceIds?: string[] | null;
  /** 解隔离失败的实例ID列表，当前实现仅在数据库更新报错时计入；实例不存在或状态不满足时更新 0 行，仍会计入成功列表 */
  FailedInstanceIds?: string[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Nexa TDSQL Nexa} */
declare interface Nexa {
  (): Versions;
  /** 创建实例账号 {@link CreateInstanceAccountRequest} {@link CreateInstanceAccountResponse} */
  CreateInstanceAccount(data: CreateInstanceAccountRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInstanceAccountResponse>;
  /** 创建实例 {@link CreateInstancesRequest} {@link CreateInstancesResponse} */
  CreateInstances(data: CreateInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInstancesResponse>;
  /** 查询实例账号列表 {@link DescribeInstanceAccountsRequest} {@link DescribeInstanceAccountsResponse} */
  DescribeInstanceAccounts(data: DescribeInstanceAccountsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceAccountsResponse>;
  /** 查询实例连接信息 {@link DescribeInstanceConnectionRequest} {@link DescribeInstanceConnectionResponse} */
  DescribeInstanceConnection(data: DescribeInstanceConnectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceConnectionResponse>;
  /** 查询实例详情 {@link DescribeInstanceDetailRequest} {@link DescribeInstanceDetailResponse} */
  DescribeInstanceDetail(data: DescribeInstanceDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceDetailResponse>;
  /** 查询实例引擎列表 {@link DescribeInstanceEnginesRequest} {@link DescribeInstanceEnginesResponse} */
  DescribeInstanceEngines(data: DescribeInstanceEnginesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceEnginesResponse>;
  /** 查询实例NTS传输服务 {@link DescribeInstanceNTSRequest} {@link DescribeInstanceNTSResponse} */
  DescribeInstanceNTS(data: DescribeInstanceNTSRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstanceNTSResponse>;
  /** 查询实例列表 {@link DescribeInstancesRequest} {@link DescribeInstancesResponse} */
  DescribeInstances(data?: DescribeInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInstancesResponse>;
  /** 查询可用售卖地域 {@link DescribeSaleInfoRequest} {@link DescribeSaleInfoResponse} */
  DescribeSaleInfo(data?: DescribeSaleInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSaleInfoResponse>;
  /** 查询售卖规格 {@link DescribeSpecsRequest} {@link DescribeSpecsResponse} */
  DescribeSpecs(data?: DescribeSpecsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSpecsResponse>;
  /** 查询可用版本列表 {@link DescribeVersionsRequest} {@link DescribeVersionsResponse} */
  DescribeVersions(data?: DescribeVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVersionsResponse>;
  /** 查询宽表引擎详情 {@link DescribeWideTableEngineRequest} {@link DescribeWideTableEngineResponse} */
  DescribeWideTableEngine(data: DescribeWideTableEngineRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWideTableEngineResponse>;
  /** 销毁实例 {@link DestroyInstancesRequest} {@link DestroyInstancesResponse} */
  DestroyInstances(data?: DestroyInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyInstancesResponse>;
  /** 隔离实例 {@link IsolateInstancesRequest} {@link IsolateInstancesResponse} */
  IsolateInstances(data?: IsolateInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<IsolateInstancesResponse>;
  /** 修改实例账号密码 {@link ModifyInstanceAccountPasswordRequest} {@link ModifyInstanceAccountPasswordResponse} */
  ModifyInstanceAccountPassword(data: ModifyInstanceAccountPasswordRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInstanceAccountPasswordResponse>;
  /** 解隔离实例 {@link ReleaseIsolatedInstancesRequest} {@link ReleaseIsolatedInstancesResponse} */
  ReleaseIsolatedInstances(data?: ReleaseIsolatedInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<ReleaseIsolatedInstancesResponse>;
}

export declare type Versions = ["2026-07-13"];

export default Nexa;
