/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** AI 爬虫检测的具体配置。 */
declare interface AICrawlerDetection {
  /** AI 爬虫检测是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** AI 爬虫检测的执行动作，当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值仅支持：Deny：拦截；Monitor：观察；Allow：放行；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 仅支持 JSChallenge 和 ManagedChallenge。 */
  Action?: SecurityAction;
}

/** API 资源。 */
declare interface APIResource {
  /** 资源 ID。 */
  Id?: string;
  /** 资源名称。 */
  Name?: string;
  /** API 资源关联的 API 服务 ID 列表。 */
  APIServiceIds?: string[];
  /** 资源路径。 */
  Path?: string;
  /** 请求方法列表。支持以下取值：GET, POST, PUT, HEAD, PATCH, OPTIONS, DELETE。 */
  Methods?: string[];
  /** 请求内容匹配规则的具体内容，需符合表达式语法，详细规范参见产品文档。 */
  RequestConstraint?: string;
}

/** API 服务配置。 */
declare interface APIService {
  /** API 服务 ID。 */
  Id?: string;
  /** API 服务名称。 */
  Name?: string;
  /** 基础路径。 */
  BasePath?: string;
}

/** AWS S3 目的地信息。通过 IAM 角色 + External ID 授权 EdgeOne 将实时日志投递至客户的 AWS S3 桶，无需提供长期访问密钥，详情见 [推送至 AWS S3](https://cloud.tencent.com/document/product/1552/96007)。 */
declare interface AWSS3 {
  /** AWS S3 存储桶对应的服务端点域名，取值可参考 AWS 服务端点。例如：s3.us-west-2.amazonaws.com 。 */
  Endpoint: string;
  /** AWS S3 存储桶名称。可在 AWS S3 控制台 Buckets（存储桶）列表中查看对应桶名。长度须为 3–63 个字符，只能包含小写字母、数字、句点（.）和连字符（-），且必须以字母或数字开头和结尾。 */
  BucketName: string;
  /** 日志文件在 AWS S3 桶中的存储目录路径，以 / 分隔可创建多级目录，且不能包含 ./.. 等相对路径段，路径总长度不超过 1024 个字节。当目录路径存在时直接使用该路径，当目录路径不存在时会自动创建。目录名仅允许由字母、数字、 及 !-_.*'() 构成。示例：eo-logs/l7-access-logs 。 */
  Path: string;
  /** 授权 EdgeOne 访问 AWS S3 桶的 IAM 角色的 ARN。需先在 AWS 账号中创建一个授予 EdgeOne 写入权限的 IAM 角色（创建方式详情见 推送至 AWS S3），创建后可在 AWS IAM 控制台的角色详情页顶部查看并复制该角色的 ARN。例如：arn:aws:iam::123456789012:role/eo-logs 。 */
  RoleARN: string;
  /** 数据压缩类型，取值有: gzip：gzip压缩。不填表示不启用压缩。 */
  CompressType?: string;
}

/** 中国大陆加速优化配置。 */
declare interface AccelerateMainland {
  /** 是否开启中国大陆加速优化配置，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 中国大陆加速优化配置。 */
declare interface AccelerateMainlandParameters {
  /** 中国大陆加速优化配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 加速类型 */
declare interface AccelerateType {
  /** 加速开关。取值范围： on：打开;off：关闭。 */
  Switch: string;
}

/** 加速域名 */
declare interface AccelerationDomain {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 加速域名名称。 */
  DomainName?: string;
  /** 加速域名状态枚举值：online： 已生效process： 部署中offline： 已停用init： 未生效，待激活站点 */
  DomainStatus?: string;
  /** CNAME 地址。 */
  Cname?: string;
  /** IPv6 状态，取值有：follow：遵循站点IPv6配置；on：开启状态；off：关闭状态。 */
  IPv6Status?: string | null;
  /** 加速域名归属权验证状态，取值有： pending：待验证；finished：已完成验证。 */
  IdentificationStatus?: string | null;
  /** 加速域名需进行归属权验证才能继续提供服务时，该对象会携带对应验证方式所需要的信息。 */
  OwnershipVerification?: OwnershipVerification | null;
  /** 源站信息。 */
  OriginDetail?: OriginDetail | null;
  /** 回源协议，取值有：FOLLOW：协议跟随；HTTP：HTTP协议回源；HTTPS：HTTPS协议回源。 */
  OriginProtocol?: string | null;
  /** HTTP 回源端口。 */
  HttpOriginPort?: number | null;
  /** HTTPS 回源端口。 */
  HttpsOriginPort?: number | null;
  /** 加速域名证书信息。 */
  Certificate?: AccelerationDomainCertificate | null;
  /** 创建时间。 */
  CreatedOn?: string;
  /** 修改时间。 */
  ModifiedOn?: string;
  /** 域名因合规问题产生的地区访问限制列表。 */
  ComplianceRestrictions?: ComplianceRestriction[];
}

/** 加速域名所对应的证书信息。 */
declare interface AccelerationDomainCertificate {
  /** 配置服务端证书的模式，取值有： disable：不配置服务端证书； eofreecert：通过自动验证申请免费证书并部署。验证方式详见：[申请免费证书支持的验证方式](https://cloud.tencent.com/document/product/1552/90437) - 在 NS 或者 DNSPod 托管接入模式下，仅支持自动验证的方式申请免费证书。 - 当免费证书申请失败时会导致证书部署失败，您可以通过检查免费证书申请结果接口获取申请失败原因。eofreecert_manual：部署 DNS 委派验证或者文件验证申请的免费证书。在部署免费证书前，您需要触发申请免费证书接口申请免费证书。在免费证书申请成功后，你可以通过该枚举值对免费证书进行部署； 注意：在对免费证书部署时，需要保证当前已存在申请成功的免费证书。您可以通过检查免费证书申请结果接口检查当前是否已存在申请成功的免费证书。 sslcert：配置 SSL 托管服务端证书。 */
  Mode?: string;
  /** 服务端证书列表，相关证书部署在 EO 的入口侧。 */
  List?: CertificateInfo[] | null;
  /** 在边缘双向认证场景下，该字段为客户端的 CA 证书，部署在 EO 节点内，用于 EO 节点认证客户端证书。 */
  ClientCertInfo?: MutualTLS;
  /** 用于分别开启/关闭回源双向认证和源站证书校验。回源双向认证的证书用于 EO 回源时携带，源站可选择校验该证书用于确保请求来源于受信任的 EO 节点。源站证书校验开启时，证书配置用于 EO 节点校验源站证书是否可信。 */
  UpstreamCertInfo?: UpstreamCertInfo;
}

/** 访问 URL 重定向 配置参数。 */
declare interface AccessURLRedirectParameters {
  /** 状态码，取值为 301、302、303、307、308 之一。 */
  StatusCode?: number;
  /** 目标请求协议。枚举值：http： 目标请求协议为 HTTP。https： 目标请求协议为 HTTPS。follow： 跟随请求。 */
  Protocol?: string;
  /** 目标 HostName。 */
  HostName?: HostName | null;
  /** 目标路径。 */
  URLPath?: URLPath | null;
  /** 携带查询参数。 */
  QueryString?: AccessURLRedirectQueryString | null;
  /** 目标端口配置。不填写此参数时，按 FollowProtocol 模式处理，即重定向地址中不显式指定端口，由目标协议使用默认端口，HTTP 使用 80，HTTPS 使用 443。 */
  Port?: AccessURLRedirectPort | null;
}

/** 访问 URL 重定向目标端口配置参数。 */
declare interface AccessURLRedirectPort {
  /** 目标端口配置枚举值：FollowProtocol： 使用目标协议的默认端口。重定向地址中不显式指定端口，由目标协议使用默认端口，HTTP 使用 80，HTTPS 使用 443。FollowRequest： 跟随客户端请求的目标端口。请求地址显式携带端口时沿用该端口；未显式携带时，重定向地址中不携带端口。Custom： 使用指定的自定义端口。 */
  Action?: string;
  /** 自定义目标端口。取值范围：[1, 65535]当 Action 为 Custom 时，此字段必填；当 Action 为 FollowProtocol 或 FollowRequest 时，此字段不生效。 */
  Value?: number;
}

/** 访问 URL 重定向 配置参数。 */
declare interface AccessURLRedirectQueryString {
  /** 执行动作，取值有：full：全部保留；ignore：全部忽略。 */
  Action?: string;
}

/** 账号保护配置。 */
declare interface AccountProtectionSettings {
  /** 账号保护功能开关。枚举值：on： 开启；off： 关闭。默认值：off。 */
  Enabled?: string;
  /** 请求目的。用于标识请求所属的业务操作场景。 枚举值： ACCOUNT.CHANGE_PASSWORD：在已知原密码的情况下修改密码的请求； ACCOUNT.CHANGE_SECURITY_QUESTION：修改账号安全问题的请求； ACCOUNT.CHECK_EXISTENCE：校验账号是否已存在的请求，常见于登录或注册页面输入邮箱、手机号后的预校验； ACCOUNT.LOGIN：登录账号的请求； ACCOUNT.REGISTER：注册新账号的请求； ACCOUNT.RESET_PASSWORD：重置密码的请求，通常通过邮箱或短信验证身份后设置新密码； ACCOUNT.UPDATE：修改账号关联信息的请求，例如手机号、邮箱、支付卡号、收货地址等； ASSET.CHECK_GIFTCARD_BALANCE：通过卡号等信息查询礼品卡余额的请求； ASSET.CHECK_LOYALTY_POINTS：查询账号积分余额的请求； ASSET.REDEEM_CODE：使用兑换码兑换权益的请求； BROWSE.QUERY：站内搜索商品或服务的请求； PAYMENT.ADD_TO_CART：将商品加入购物车的请求； PAYMENT.GET_METHODS：获取账号已绑定支付方式列表的请求； PAYMENT.MAKE_PAYMENT：提交支付、结算或转账的请求。 */
  RequestPurpose?: string;
  /** 用户标识在请求来源中的位置，其中 key 替换为实际的参数名称。取值有：http.request.cookies["key"]：从 Cookie 中获取名称为 key 的 Cookie 值；http.request.headers["key"]：从请求头中获取名称为 key 的头部值；http.request.uri.args["key"]：从 URL 查询参数中获取名称为 key 的参数值。 */
  UserIDSource?: string;
  /** 用户风险等级配置。 */
  UserRiskProfile?: UserRiskProfile;
}

/** 精准防护条件 */
declare interface AclCondition {
  /** 匹配字段，取值有：host：请求域名；sip：客户端IP；ua：User-Agent；cookie：会话 Cookie；cgi：CGI 脚本；xff：XFF 扩展头部；url：请求 URL；accept：请求内容类型；method：请求方式；header：请求头部；app_proto：应用层协议；sip_proto：网络层协议；uabot：UA 特征规则，仅bot自定义规则可用；idcid：IDC 规则，仅bot自定义规则可用；sipbot：搜索引擎规则，仅bot自定义规则可用；portrait：画像分析，仅bot自定义规则可用；header_seq：请求头顺序，仅bot自定义规则可用；hdr：请求正文，仅Web防护自定义规则可用。 */
  MatchFrom: string;
  /** 匹配字符串。当 MatchFrom 为 header 时，可以填入 header 的 key 作为参数。 */
  MatchParam: string;
  /** 匹配关系，取值有：equal：字符串等于；not_equal：数值不等于；include：字符包含；not_include：字符不包含；match：ip匹配；not_match：ip不匹配；include_area：地域包含；is_empty：存在字段但值为空；not_exists：不存在关键字段；regexp：正则匹配；len_gt：数值大于；len_lt：数值小于；len_eq：数值等于；match_prefix：前缀匹配；match_suffix：后缀匹配；wildcard：通配符。 */
  Operator: string;
  /** 匹配内容。 */
  MatchContent: string;
}

/** ACL配置 */
declare interface AclConfig {
  /** 开关，取值有： on：开启； off：关闭。 */
  Switch: string;
  /** 用户自定义规则。 */
  AclUserRules: AclUserRule[];
  /** 托管定制规则 */
  Customizes?: AclUserRule[];
}

/** 用户自定义规则 */
declare interface AclUserRule {
  /** 规则名。 */
  RuleName: string;
  /** 处罚动作，取值有：trans：放行；drop：拦截；monitor：观察；ban：IP 封禁；redirect：重定向；page：指定页面；alg：JavaScript 挑战。 */
  Action: string;
  /** 规则状态，取值有：on：生效；off：失效。 */
  RuleStatus: string;
  /** 自定义规则。 */
  AclConditions: AclCondition[];
  /** 规则优先级，取值范围0-100。 */
  RulePriority: number;
  /** 规则 Id。仅出参使用。 */
  RuleID?: number;
  /** 更新时间。仅出参使用。 */
  UpdateTime?: string;
  /** ip 封禁的惩罚时间。Action 是 ban 时必填，且不能为空，取值范围0-2天。 */
  PunishTime?: number;
  /** ip 封禁的惩罚时间单位，取值有：second：秒；minutes：分；hour：小时。默认为 second。 */
  PunishTimeUnit?: string;
  /** 自定义返回页面的名称。Action 是 page 时必填，且不能为空。 */
  Name?: string;
  /** 自定义返回页面的实例 Id。默认为0，代表使用系统默认拦截页面。该参数已废弃。 */
  PageId?: number;
  /** 自定义响应 Id。该 Id 可通过查询自定义错误页列表接口获取。默认值为default，使用系统默认页面。Action 是 page 时必填，且不能为空。 */
  CustomResponseId?: string;
  /** 自定义返回页面的响应码。Action 是 page 时必填，且不能为空，取值: 100~600，不支持 3xx 响应码。默认值：567。 */
  ResponseCode?: number;
  /** 重定向时候的地址。Action 是 redirect 时必填，且不能为空。 */
  RedirectUrl?: string;
}

/** 规则引擎功能项操作，对于一种功能只对应下面三种类型的其中一种，RuleAction 数组中的每一项只能是其中一个类型，更多功能项的填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
declare interface Action {
  /** 常规功能操作，选择该类型的功能项有： 访问URL 重写（AccessUrlRedirect）； 回源 URL 重写 （UpstreamUrlRedirect）； QUIC（QUIC）； WebSocket （WebSocket）； 视频拖拽（VideoSeek）； Token 鉴权（Authentication）； 自定义CacheKey（CacheKey）； 节点缓存 TTL （Cache）； 浏览器缓存 TTL（MaxAge）； 离线缓存（OfflineCache）； 智能加速（SmartRouting）； 分片回源（RangeOriginPull）； HTTP/2 回源（UpstreamHttp2）； Host Header 重写（HostHeader）； 强制 HTTPS（ForceRedirect）； 回源 HTTPS（OriginPullProtocol）； 单连接下载限速（ResponseSpeedLimit）； 缓存预刷新（CachePrefresh）； 智能压缩（Compression）； Hsts； ClientIpHeader； SslTlsSecureConf； OcspStapling； HTTP/2 访问（Http2）； 回源跟随重定向(UpstreamFollowRedirect)； 修改源站(Origin)。 七层回源超时(HTTPUpstreamTimeout)。 Http应答（HttpResponse）。 */
  NormalAction?: NormalAction | null;
  /** 带有请求头/响应头的功能操作，选择该类型的功能项有： 修改 HTTP 请求头（RequestHeader）； 修改HTTP响应头（ResponseHeader）。 */
  RewriteAction?: RewriteAction | null;
  /** 带有状态码的功能操作，选择该类型的功能项有： 自定义错误页面（ErrorPage）； 状态码缓存 TTL（StatusCodeCache）。 */
  CodeAction?: CodeAction | null;
}

/** 自适应频控 */
declare interface AdaptiveFrequencyControl {
  /** 自适应频控是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
  /** 自适应频控的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 自适应频控的限制等级，当 Enabled 为 on 时，此字段必填。取值有：Loose：宽松；Moderate：适中；Strict：严格。 */
  Sensitivity?: string;
  /** 自适应频控的处置方式，当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值支持：Monitor：观察；Deny：拦截；Challenge：挑战，其中ChallengeActionParameters.Name仅支持JSChallenge。 */
  Action?: SecurityAction;
}

/** IP 网段详情。 */
declare interface Addresses {
  /** IPv4 网段列表。 */
  IPv4?: string[];
  /** IPv6 网段列表。 */
  IPv6?: string[];
}

/** 描述键值对过滤器，用于条件过滤查询，支持模糊查询。例如过滤ID、名称、状态等。若存在多个Filter时，Filter间的关系为逻辑与（AND）关系。若同一个Filter存在多个Values，同一Filter下Values间的关系为逻辑或（OR）关系。 */
declare interface AdvancedFilter {
  /** 需要过滤的字段。 */
  Name: string;
  /** 字段的过滤值。 */
  Values: string[];
  /** 是否启用模糊查询。 */
  Fuzzy?: boolean;
}

/** 高级回源优化配置参数。 */
declare interface AdvancedOriginRoutingParameters {
  /** 回源优化方向，取值有：MainlandChinaAndGlobalAdaptive：自适应。域名需同时开启「智能加速」后生效，EdgeOne将根据客户端与源站的实际地理位置，自动匹配最优回源优化方向，无需手动指定。例如 www.example.com 开启「高级回源优化」，但「智能加速」关闭或仅部分匹配条件开启时，「高级回源优化」将不生效。 */
  Direction: string;
}

/** AI规则引擎防护 */
declare interface AiRule {
  /** AI规则引擎状态，取值有： smart_status_close：关闭； smart_status_open：拦截处置； smart_status_observe：观察处置。 */
  Mode: string;
}

/** Bot主动特征识别客户端行为校验。 */
declare interface AlgDetectJS {
  /** 操作名称。 */
  Name?: string;
  /** 工作量证明 (proof_Of-Work)校验强度，默认low，取值有：low：低；middle：中；high：高。 */
  WorkLevel?: string;
  /** 执行方式，js延迟执行的时间。单位为ms，默认500，取值：0～1000。 */
  ExecuteMode?: number;
  /** 客户端末启用JS（末完成检测）统计周期。单位为秒，默认10，取值：5～3600。 */
  InvalidStatTime?: number;
  /** 客户端末启用JS（末完成检测）触发阈值。单位为次，默认300，取值：1～100000000。 */
  InvalidThreshold?: number;
  /** Bot主动特征识别客户端行为校验结果。 */
  AlgDetectResults?: AlgDetectResult[];
}

/** Bot主动特征识别校验结果。 */
declare interface AlgDetectResult {
  /** 校验结果，取值有：invalid：不合法Cookie；cookie_empty：末携带Cookie或Cookie己过期；js_empty：客户端末启用JS（末完成检测）；low：会话速率和周期特征校验低风险；middle：会话速率和周期特征校验中风险；high：会话速率和周期特征校验高风险；timeout：检测超时时长；not_browser：不合法浏览器；is_bot：Bot客户端。 */
  Result?: string;
  /** 处罚动作，取值有：drop：拦截；monitor：观察；silence：静默；shortdelay：（短时间）等待后响应；longdelay：（长时间）等待后响应。 */
  Action?: string;
}

/** Bot主动特征识别规则。 */
declare interface AlgDetectRule {
  /** 规则id。 */
  RuleID?: number;
  /** 规则名。 */
  RuleName?: string;
  /** 规则开关。 */
  Switch?: string;
  /** 自定义规则。 */
  AlgConditions?: AclCondition[];
  /** Cookie校验和会话行为分析。 */
  AlgDetectSession?: AlgDetectSession;
  /** 客户端行为校验。 */
  AlgDetectJS?: AlgDetectJS[];
  /** 更新时间。仅出参使用。 */
  UpdateTime?: string;
}

/** Cookie校验与会话跟踪。 */
declare interface AlgDetectSession {
  /** 操作名称。 */
  Name?: string;
  /** 校验方式，默认update_detect，取值有：detect：仅校验；update_detect：更新Cookie并校验。 */
  DetectMode?: string;
  /** 会话速率和周期特征校验开关，默认off，取值有：off：关闭；on：打开。 */
  SessionAnalyzeSwitch?: string;
  /** 校验结果为未携带Cookie或Cookie已过期的统计周期。单位为秒，默认10，取值：5～3600。 */
  InvalidStatTime?: number;
  /** 校验结果为未携带Cookie或Cookie已过期的触发阈值。单位为次，默认300，取值：1～100000000。 */
  InvalidThreshold?: number;
  /** Cookie校验校验结果。 */
  AlgDetectResults?: AlgDetectResult[];
  /** 会话速率和周期特征校验结果。 */
  SessionBehaviors?: AlgDetectResult[];
}

/** 别称域名信息。 */
declare interface AliasDomain {
  /** 别称域名名称。 */
  AliasName?: string;
  /** 站点 ID。 */
  ZoneId?: string;
  /** 目标域名名称。 */
  TargetName?: string;
  /** 别称域名状态，取值有： active：已生效； pending：部署中； conflict：被找回。 stop：已停用； */
  Status?: string;
  /** 封禁模式，取值有： 0：未封禁； 11：合规封禁； 14：未备案封禁。 */
  ForbidMode?: number;
  /** 别称域名创建时间。 */
  CreatedOn?: string;
  /** 别称域名修改时间。 */
  ModifiedOn?: string;
}

/** 安全执行动作为放行时的附加参数。该参数用于指定在命中安全规则并执行放行动作时，系统所采取的附加处置动作。不同处置动作由不同且固定的参数组合进行配置，系统将根据所配置的参数组合判定实际生效的处置动作类型。在同一次放行执行过程中，仅允许配置并生效一种处置动作，多个处置动作对应的参数组合不可同时出现，否则视为非法配置。为空则采用默认放行处置动作。AllowActionParameters 支持以下附加处置动作：默认：当 AllowActionParameters 为空，立即跳过当前安全模块剩余规则，继续匹配后续安全模块。延迟放行：对请求增加响应延迟，并继续匹配当前模块的剩余规则。对应参数 MinDelayTime、MaxDelayTime。 */
declare interface AllowActionParameters {
  /** 最小延迟响应时间，当配置为 0s 时，表示不延迟直接响应。支持的单位有：s：秒，取值范围 0～5。 */
  MinDelayTime?: string;
  /** 最大延迟响应时间，支持的单位有：s：秒，取值范围 5～10。 */
  MaxDelayTime?: string;
}

/** 应用代理实例 */
declare interface ApplicationProxy {
  /** 站点ID。 */
  ZoneId?: string;
  /** 站点名称。 */
  ZoneName?: string;
  /** 代理ID。 */
  ProxyId?: string;
  /** 当ProxyType=hostname时，表示域名或子域名；当ProxyType=instance时，表示代理名称。 */
  ProxyName?: string;
  /** 四层代理模式，取值有：hostname：表示子域名模式；instance：表示实例模式。 */
  ProxyType?: string;
  /** 调度模式，取值有：ip：表示Anycast IP调度；domain：表示CNAME调度。 */
  PlatType?: string;
  /** 加速区域，取值有：mainland：中国大陆境内;overseas：全球（不含中国大陆）。默认值：overseas */
  Area?: string;
  /** 是否开启安全，取值有：0：关闭安全；1：开启安全。 */
  SecurityType?: number;
  /** 是否开启加速，取值有：0：关闭加速；1：开启加速。 */
  AccelerateType?: number;
  /** 会话保持时间，单位为秒。 */
  SessionPersistTime?: number;
  /** 状态，取值有：online：启用；offline：停用；progress：部署中；stopping：停用中；fail：部署失败/停用失败。 */
  Status?: string;
  /** 封禁状态，取值有：banned：已封禁;banning：封禁中；recover：已解封；recovering：解封禁中。 */
  BanStatus?: string;
  /** 调度信息。 */
  ScheduleValue?: string[];
  /** 当ProxyType=hostname时：表示代理加速唯一标识。 */
  HostId?: string;
  /** Ipv6访问配置。 */
  Ipv6?: Ipv6;
  /** 更新时间。 */
  UpdateTime?: string;
  /** 规则列表。 */
  ApplicationProxyRules?: ApplicationProxyRule[];
  /** 中国大陆加速优化配置。 */
  AccelerateMainland?: AccelerateMainland;
}

/** 应用代理规则 */
declare interface ApplicationProxyRule {
  /** 协议，取值有：TCP：TCP协议；UDP：UDP协议。 */
  Proto: string;
  /** 端口，支持格式：单个端口，如：80。端口段，如：81-82。表示81，82两个端口。注意：一条规则最多可填写20个端口。 */
  Port: string[];
  /** 源站类型，取值有：custom：手动添加；loadbalancer：负载均衡；origins：源站组。 */
  OriginType: string;
  /** 源站信息：当 OriginType 为 custom 时，表示一个或多个源站，如`["8.8.8.8","9.9.9.9"]` 或 `OriginValue=["test.com"]`；当 OriginType 为 loadbalancer 时，表示一个负载均衡，如`["lb-3pbiw4d9iqz0"]`；当 OriginType 为 origins 时，要求有且仅有一个元素，表示源站组ID，如`["origin-537f5b41-162a-11ed-abaa-525400c5da15"]`。 */
  OriginValue: string[];
  /** 规则ID。 */
  RuleId?: string;
  /** 状态，取值有：online：启用；offline：停用；progress：部署中；stopping：停用中；fail：部署失败/停用失败。 */
  Status?: string;
  /** 传递客户端IP，取值有：TOA：TOA（仅Proto=TCP时可选）；PPV1：Proxy Protocol传递，协议版本V1（仅Proto=TCP时可选）；PPV2：Proxy Protocol传递，协议版本V2；OFF：不传递。默认值：OFF。 */
  ForwardClientIp?: string;
  /** 是否开启会话保持，取值有：true：开启；false：关闭。默认值：false。 */
  SessionPersist?: boolean;
  /** 会话保持的时间，单位为秒，只有当SessionPersist为true时，该值才会生效。 */
  SessionPersistTime?: number;
  /** 源站端口，支持格式：单端口，如：80。端口段：81-82，表示81，82两个端口。 */
  OriginPort?: string;
  /** 规则标签。 */
  RuleTag?: string;
}

/** 站点归属信息 */
declare interface AscriptionInfo {
  /** 主机记录。 */
  Subdomain?: string;
  /** 记录类型。 */
  RecordType?: string;
  /** 记录值。 */
  RecordValue?: string;
}

/** 音频流配置参数。 */
declare interface AudioTemplateInfo {
  /** 音频流的编码格式。可选值为：libfdk_aac。 */
  Codec: string;
  /** 音频通道数，可选值：2：双通道。默认值：2。 */
  AudioChannel?: number;
}

/** Token 鉴权 配置参数。 */
declare interface AuthenticationParameters {
  /** 鉴权类型。取值有：TypeA：鉴权方式 A 类型，具体含义请参考 [鉴权方式 A](https://cloud.tencent.com/document/product/1552/109329)；TypeB：鉴权方式 B 类型，具体含义请参考 [鉴权方式 B](https://cloud.tencent.com/document/product/1552/109330)；TypeC：鉴权方式 C 类型，具体含义请参考 [鉴权方式 C](https://cloud.tencent.com/document/product/1552/109331)；TypeD：鉴权方式 D 类型，具体含义请参考 [鉴权方式 D](https://cloud.tencent.com/document/product/1552/109332)；TypeVOD：鉴权方式 V 类型，具体含义请参考 [鉴权方式 V](https://cloud.tencent.com/document/product/1552/109333)。 */
  AuthType?: string;
  /** 主鉴权密钥，由 6～40 位大小写英文字母或数字组成，不能包含 " 和 $。 */
  SecretKey?: string;
  /** 鉴权 URL 的有效时长，单位为秒，取值：1～630720000。用于判断客户端访问请求是否过期：若当前时间超过 “timestamp + 有效时长” 时间，则为过期请求，直接返回 403。若当前时间未超过 “timestamp + 有效时长” 时间，则请求未过期，继续校验 md5 字符串。注意：当 AuthType 为 TypeA、TypeB、TypeC、TypeD 之一时，此字段必填。 */
  Timeout?: number;
  /** 备鉴权密钥，由 6～40 位大小写英文字母或数字组成，不能包含 " 和 $。 */
  BackupSecretKey?: string;
  /** 鉴权参数名称，节点将校验此参数名对应的值。由 1～100 位大小写字母、数字或下划线组成。注意：当 AuthType 为 TypeA、TypeD 之一时，此字段必填。 */
  AuthParam?: string;
  /** 鉴权时间戳，和 AuthParam 字段的值不能相同。注意：当 AuthType 为 TypeD 时，此字段必填。 */
  TimeParam?: string;
  /** 鉴权时间格式，取值有：dec：十进制；hex：十六进制。注意：当 AuthType 为 TypeD 时，此字段必填。默认为 hex。 */
  TimeFormat?: string;
}

/** 流量防盗刷（仅适用中国大陆地区）的具体配置。 */
declare interface BandwidthAbuseDefense {
  /** 流量防盗刷（仅适用中国大陆地区）是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
  /** 流量防盗刷的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 流量防盗刷（仅适用中国大陆地区）的处置方式，当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值支持：Monitor：观察；Deny：拦截；Challenge：挑战，其中ChallengeActionParameters.Name仅支持JSChallenge。 */
  Action?: SecurityAction;
}

/** Bot 管理的基础配置，对策略关联的所有域名生效。可以通过 CustomRules 进行精细化定制。 */
declare interface BasicBotSettings {
  /** 客户端 IP 的来源 IDC 配置，用于处置来自 IDC（数据中心） 的客户端 IP 的访问请求。此类来源请求不是由移动端或浏览器端直接访问。 */
  SourceIDC?: SourceIDC;
  /** 搜索引擎爬虫配置，用于处置来自搜索引擎爬虫的请求。此类请求的 IP、User-Agent 或 rDNS 结果匹配已知搜索引擎爬虫。 */
  SearchEngineBots?: SearchEngineBots;
  /** 商业或开源工具 UA 特征配置（原 UA 特征规则），用于处置来自已知商业工具或开源工具的访问请求。此类请求的 User-Agent 头部符合已知商业或开源工具特征。 */
  KnownBotCategories?: KnownBotCategories;
  /** IP 威胁情报库（原客户端画像分析）配置，用于处置近期访问行为具有特定风险特征的客户端 IP。 */
  IPReputation?: IPReputation;
  /** Bot 智能分析的具体配置。 */
  BotIntelligence?: BotIntelligence;
}

/** 计费数据项。 */
declare interface BillingData {
  /** 数据时间戳。 */
  Time?: string;
  /** 数值。 */
  Value?: number;
  /** 数据点所属站点 ID。若使用内容标识符功能，则该项值为内容标识符。 */
  ZoneId?: string;
  /** 数据点所属域名。 */
  Host?: string;
  /** 数据点所属四层代理实例 ID。 */
  ProxyId?: string;
  /** 数据点所属计费大区 ID。计费大区以实际服务用户客户端的 EdgeOne 节点所在区域为准。取值有：CH：中国大陆境内AF：非洲AS1：亚太一区AS2：亚太二区AS3：亚太三区EU：欧洲MidEast：中东NA：北美 SA：南美 */
  RegionId?: string;
}

/** 计费数据过滤条件。 */
declare interface BillingDataFilter {
  /** 参数名称。 */
  Type: string;
  /** 参数值。 */
  Value: string;
}

/** 策略模板绑定的域名信息 */
declare interface BindDomainInfo {
  /** 域名。 */
  Domain?: string;
  /** 域名所属的站点 ID。 */
  ZoneId?: string;
  /** 绑定状态，取值有: process：绑定中；online：绑定成功；fail：绑定失败。 */
  Status?: string;
}

/** 共享 CNAME 和接入域名的绑定关系 */
declare interface BindSharedCNAMEMap {
  /** 需要绑定或解绑的共享 CNAME。 */
  SharedCNAME: string;
  /** 加速域名，可传递多个，最多20个。 */
  DomainNames: string[];
}

/** Web安全IP封禁的附加参数 */
declare interface BlockIPActionParameters {
  /** 封禁 IP 的惩罚时长。支持的单位有：s：秒，取值范围1～120；m：分，取值范围1～120；h：小时，取值范围1～48。 */
  Duration: string;
}

/** 安全Bot配置 */
declare interface BotConfig {
  /** bot开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 通用详细基础规则。如果为null，默认使用历史配置。 */
  BotManagedRule?: BotManagedRule;
  /** 用户画像规则。如果为null，默认使用历史配置。 */
  BotPortraitRule?: BotPortraitRule;
  /** Bot智能分析。如果为null，默认使用历史配置。 */
  IntelligenceRule?: IntelligenceRule;
  /** Bot自定义规则。如果为null，默认使用历史配置。 */
  BotUserRules?: BotUserRule[];
  /** Bot主动特征识别规则。 */
  AlgDetectRule?: AlgDetectRule[];
  /** Bot托管定制策略，入参可不填，仅出参使用。 */
  Customizes?: BotUserRule[];
}

/** Bot扩展处置方式，多处置动作组合。 */
declare interface BotExtendAction {
  /** 处置动作，取值有：monitor：观察；alg：JavaScript挑战；captcha：托管挑战；random：随机，按照ExtendActions分配处置动作和比例；silence：静默；shortdelay：短时响应；longdelay：长时响应。 */
  Action: string;
  /** 处置方式的触发概率，范围0-100。 */
  Percent?: number;
}

/** Bot 智能分析的具体配置。 */
declare interface BotIntelligence {
  /** Bot 智能分析的具体配置开关。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** Bot 智能分析的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 基于客户端和请求特征，将请求来源分为人类来源请求、合法 Bot 请求、疑似 Bot 请求和高风险 Bot 请求，并提供请求处置选项。 */
  BotRatings?: BotRatings;
}

/** Bot 规则，下列规则ID可参考接口 DescribeBotManagedRules返回的ID信息 */
declare interface BotManagedRule {
  /** 触发规则后的处置方式，取值有：drop：拦截；trans：放行；alg：Javascript挑战；monitor：观察。 */
  Action: string;
  /** 本规则的ID。仅出参使用。 */
  RuleID?: number;
  /** 放行的规则ID。默认所有规则不配置放行。 */
  TransManagedIds?: number[];
  /** JS挑战的规则ID。默认所有规则不配置JS挑战。 */
  AlgManagedIds?: number[];
  /** 数字验证码的规则ID。默认所有规则不配置数字验证码。 */
  CapManagedIds?: number[];
  /** 观察的规则ID。默认所有规则不配置观察。 */
  MonManagedIds?: number[];
  /** 拦截的规则ID。默认所有规则不配置拦截。 */
  DropManagedIds?: number[];
}

/** Web 安全的 BOT 规则结构。 */
declare interface BotManagement {
  /** Bot 管理是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** Bot 管理的自定义规则，组合各类爬虫和请求行为特征，精准定义 Bot 并配置定制化处置方式。 */
  CustomRules?: BotManagementCustomRules;
  /** Bot 管理的基础配置，对策略关联的所有域名生效。可以通过 CustomRules 进行精细化定制。 */
  BasicBotSettings?: BasicBotSettings;
  /** 客户端认证规则的定义列表。该功能内测中，如需使用，请提工单。 */
  ClientAttestationRules?: ClientAttestationRules;
  /** 配置浏览器伪造识别规则（原主动特征识别规则）。设置注入 JavaScript 的响应页面范围，浏览器校验选项，以及对非浏览器客户端的处置方式。 */
  BrowserImpersonationDetection?: BrowserImpersonationDetection;
}

/** Bot 规则项的具体配置，用于覆盖上层的默认配置。 */
declare interface BotManagementActionOverrides {
  /** Bot 规则组下的具体项，用于改写此单条规则项配置的内容，Ids 所对应的具体信息请参考 DescribeBotManagedRules 接口返回的信息。 */
  Ids?: string[];
  /** Ids 中指定 Bot 规则项的处置动作。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Disabled：未启用，不启用指定规则；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Allow：放行（仅限Bot基础特征管理）。 */
  Action?: SecurityAction;
}

/** Web 安全的 Bot 自定义规则。 */
declare interface BotManagementCustomRule {
  /** Bot 自定义规则的 ID。通过规则 ID 可支持不同的规则配置操作： 增加新规则：ID 为空或不指定 ID 参数；修改已有规则：指定需要更新/修改的规则 ID；删除已有规则：BotManagementCustomRules 参数中，Rules 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** Bot 自定义规则的名称。 */
  Name?: string;
  /** Bot 自定义规则是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** Bot 自定义规则的优先级，范围是 1 ~ 100，默认为 50。 */
  Priority?: number;
  /** Bot 自定义规则的具体内容，需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** 按权重分配的安全执行动作列表。 */
  Action?: SecurityWeightedAction[];
}

/** Bot 自定义规则的配置。 */
declare interface BotManagementCustomRules {
  /** Bot 自定义规则的列表。使用 ModifySecurityPolicy 修改 Web 防护配置时： 若未指定 SecurityPolicy.BotManagement.CustomRules 中的 Rules 参数，或 Rules 参数长度为零：清空所有 Bot 自定义规则配置。 若 SecurityPolicy.BotManagement 参数中，未指定 CustomRules 参数值：保持已有 Bot 自定义规则配置，不做修改。 */
  Rules?: BotManagementCustomRule[];
}

/** Web 安全的基础 BOT 规则结构。 */
declare interface BotManagementLite {
  /** 人机校验页的具体配置。 */
  CAPTCHAPageChallenge?: CAPTCHAPageChallenge;
  /** AI爬虫检测的具体配置。 */
  AICrawlerDetection?: AICrawlerDetection;
}

/** bot 用户画像规则 */
declare interface BotPortraitRule {
  /** 本功能的开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 本规则的ID。仅出参使用。 */
  RuleID?: number;
  /** JS挑战的规则ID。默认所有规则不配置JS挑战。 */
  AlgManagedIds?: number[];
  /** 数字验证码的规则ID。默认所有规则不配置数字验证码。 */
  CapManagedIds?: number[];
  /** 观察的规则ID。默认所有规则不配置观察。 */
  MonManagedIds?: number[];
  /** 拦截的规则ID。默认所有规则不配置拦截。 */
  DropManagedIds?: number[];
}

/** 基于客户端和请求特征，将请求来源分为人类来源请求、合法 Bot 请求、疑似 Bot 请求和高风险 Bot 请求，并提供请求处置选项。 */
declare interface BotRatings {
  /** 恶意 Bot 请求的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Allow：放行；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge。 */
  HighRiskBotRequestsAction?: SecurityAction;
  /** 疑似 Bot 请求的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Allow：放行；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge。 */
  LikelyBotRequestsAction?: SecurityAction;
  /** 友好 Bot 请求的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Allow：放行；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge。 */
  VerifiedBotRequestsAction?: SecurityAction;
  /** 正常 Bot 请求的执行动作。 SecurityAction 的 Name 取值支持：Allow：放行。 */
  HumanRequestsAction?: SecurityAction;
}

/** Cookie 校验和会话跟踪行为具体配置。 */
declare interface BotSessionValidation {
  /** 是否更新 Cookie 并校验。取值有：on：更新 Cookie 并校验；off：仅校验。 */
  IssueNewBotSessionCookie?: string;
  /** 更新 Cookie 并校验时的触发阈值，仅当 IssueNewBotSessionCookie 为 on 时有效。 */
  MaxNewSessionTriggerConfig?: MaxNewSessionTriggerConfig;
  /** 未携带 Cookie 或 Cookie 已过期的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  SessionExpiredAction?: SecurityAction;
  /** 不合法 Cookie 的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  SessionInvalidAction?: SecurityAction;
  /** 会话速率和周期特征校验的具体配置。 */
  SessionRateControl?: SessionRateControl;
}

/** Bot自定义规则 */
declare interface BotUserRule {
  /** 规则名，只能以英文字符，数字，下划线组合，且不能以下划线开头。 */
  RuleName: string;
  /** 处置动作，取值有：drop：拦截；monitor：观察；trans：放行；redirect：重定向；page：指定页面；alg：JavaScript 挑战；captcha：托管挑战；random：随机处置；silence：静默；shortdelay：短时响应；longdelay：长时响应。 */
  Action: string;
  /** 规则状态，取值有：on：生效；off：不生效。默认 on 生效。 */
  RuleStatus: string;
  /** 规则详情。 */
  AclConditions: AclCondition[];
  /** 规则权重，取值范围0-100。 */
  RulePriority: number;
  /** 规则 Id。仅出参使用。 */
  RuleID?: number;
  /** 随机处置的处置方式及占比，非随机处置可不填暂不支持。 */
  ExtendActions?: BotExtendAction[];
  /** 过滤词，取值有：sip：客户端 ip。默认为空字符串。 */
  FreqFields?: string[];
  /** 更新时间。仅出参使用。 */
  UpdateTime?: string;
  /** 统计范围。取值有：source_to_eo：（响应）源站到 EdgeOne；client_to_eo：（请求）客户端到 EdgeOne。默认为 source_to_eo。 */
  FreqScope?: string[];
  /** 自定义返回页面的名称。Action 是 page 时必填，且不能为空。 */
  Name?: string;
  /** 自定义响应 Id。该 Id 可通过查询自定义错误页列表接口获取。默认值为default，使用系统默认页面。Action 是 page 时必填，且不能为空。 */
  CustomResponseId?: string;
  /** 自定义返回页面的响应码。Action 是 page 时必填，且不能为空，取值: 100~600，不支持 3xx 响应码。默认值：567。 */
  ResponseCode?: number;
  /** 重定向时候的地址。Action 是 redirect 时必填，且不能为空。 */
  RedirectUrl?: string;
}

/** 浏览器伪造识别规则（原主动特征识别规则）的配置。 */
declare interface BrowserImpersonationDetection {
  /** 浏览器伪造识别规则的列表。使用 ModifySecurityPolicy 修改 Web 防护配置时： 若未指定 SecurityPolicy.BotManagement.BrowserImpersonationDetection 中的 Rules 参数，或 Rules 参数长度为零： 清空所有浏览器伪造识别规则配置。 若 SecurityPolicy.BotManagement 参数中，未指定 BrowserImpersonationDetection 参数值： 保持已有浏览器伪造识别规则配置，不做修改。 */
  Rules?: BrowserImpersonationDetectionRule[];
}

/** Bot 浏览器校验规则（原主动特征识别规则）的 Action。 */
declare interface BrowserImpersonationDetectionAction {
  /** Cookie 校验和会话跟踪配置。 */
  BotSessionValidation?: BotSessionValidation;
  /** 客户端行为校验配置。 */
  ClientBehaviorDetection?: ClientBehaviorDetection;
}

/** 浏览器伪造识别规则（原主动特征识别规则）。 */
declare interface BrowserImpersonationDetectionRule {
  /** 浏览器伪造识别规则的 ID。通过规则 ID 可支持不同的规则配置操作： 增加新规则：ID 为空或不指定 ID 参数；修改已有规则：指定需要更新/修改的规则 ID；删除已有规则：BrowserImpersonationDetection 参数中，Rules 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** 浏览器伪造识别规则的名称。 */
  Name?: string;
  /** 浏览器伪造识别规则是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** 浏览器伪造识别规则的具体内容，其中仅支持请求方式（Method）、请求路径（Path）和请求 URL 的配置，需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** 浏览器伪造识别规则的处置方式，包括 Cookie 校验和会话跟踪配置以及客户端行为校验配置。 */
  Action?: BrowserImpersonationDetectionAction;
}

/** 人机校验页的具体配置。 */
declare interface CAPTCHAPageChallenge {
  /** 人机校验页是否开启，取值有：on：开启；off：关闭。 */
  Enabled?: string;
}

/** cc配置项。 */
declare interface CC {
  /** Waf开关，取值为： on：开启； off：关闭。 */
  Switch: string;
  /** 策略ID。 */
  PolicyId?: number;
}

/** 实时日志投递到腾讯云 CLS 的配置信息。 */
declare interface CLSTopic {
  /** 腾讯云 CLS 日志集 ID。 */
  LogSetId: string;
  /** 腾讯云 CLS 日志主题 ID。 */
  TopicId: string;
  /** 腾讯云 CLS 日志集所在的地域。 */
  LogSetRegion: string;
}

/** CNAME 接入类型站点参数详情。 */
declare interface CNAMEDetail {
  /** 是否伪站点，取值有： 0：非伪站点； 1：伪站点。 */
  IsFake?: number;
  /** 归属权验证信息。详情请参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789) 。 */
  OwnershipVerification?: OwnershipVerification;
}

/** 缓存时间设置 */
declare interface Cache {
  /** 缓存配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 缓存过期时间设置。单位为秒，最大可设置为 365 天。 */
  CacheTime?: number;
  /** 是否开启强制缓存，取值有：on：开启；off：关闭。 */
  IgnoreCacheControl?: string | null;
}

/** 缓存规则配置。 */
declare interface CacheConfig {
  /** 缓存配置。 */
  Cache?: Cache | null;
  /** 不缓存配置。 */
  NoCache?: NoCache | null;
  /** 遵循源站配置。 */
  FollowOrigin?: FollowOrigin | null;
}

/** 节点缓存 TTL 自定义缓存时间配置参数。 */
declare interface CacheConfigCustomTime {
  /** 自定义缓存时间开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 自定义缓存时间数值，单位为秒，取值：0-315360000。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  CacheTime?: number;
}

/** 节点缓存 TTL 配置参数。 */
declare interface CacheConfigParameters {
  /** 遵循源站缓存配置。FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  FollowOrigin?: FollowOrigin | null;
  /** 不缓存配置。FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  NoCache?: NoCache | null;
  /** 自定义缓存时间配置。FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  CustomTime?: CacheConfigCustomTime | null;
}

/** 缓存键配置。 */
declare interface CacheKey {
  /** 是否开启全路径缓存，取值有：on：开启全路径缓存（即关闭参数忽略）；off：关闭全路径缓存（即开启参数忽略）。 */
  FullUrlCache?: string;
  /** 是否忽略大小写缓存，取值有：on：忽略；off：不忽略。 */
  IgnoreCase?: string;
  /** CacheKey 中包含请求参数。 */
  QueryString?: QueryString | null;
}

/** 缓存键配置。 */
declare interface CacheKeyConfigParameters {
  /** 是否开启全路径缓存，取值有：on：开启全路径缓存（即关闭参数忽略）；off：关闭全路径缓存（即开启参数忽略）。 */
  FullURLCache?: string;
  /** 是否忽略大小写缓存，取值有：on：忽略；off：不忽略。 */
  IgnoreCase?: string;
  /** 查询字符串保留配置参数。此字段和 FullURLCache 必须同时设置，但不能同为 on。 */
  QueryString?: CacheKeyQueryString;
}

/** 自定义 Cache Key Cookie 配置参数。 */
declare interface CacheKeyCookie {
  /** 功能开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 缓存动作，取值有：full：全部保留； ignore：全部忽略； includeCustom：保留指定参数；excludeCustom：忽略指定参数。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Action?: string;
  /** 自定义 Cache Key Cookie 名称列表。注意：当 Action 为 includeCustom 或 excludeCustom 时，此字段必填；当 Action 为 full 或 ignore 时，无需填写此字段，若填写则不生效。 */
  Values?: string[];
}

/** 自定义 Cache Key HTTP 请求头配置参数。 */
declare interface CacheKeyHeader {
  /** 功能开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 自定义 Cache Key HTTP 请求头列表。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Values?: string[];
}

/** 自定义 Cache Key 配置参数。 */
declare interface CacheKeyParameters {
  /** 查询字符串全部保留开关，取值有：on：开启；off：关闭。注意：FullURLCache、IgnoreCase、Header、Scheme、Cookie 至少设置一个配置。此字段和 QueryString.Switch 必须同时设置，但不能同为 on。 */
  FullURLCache?: string;
  /** 查询字符串保留配置参数。此字段和 FullURLCache 必须同时设置，但不能同为 on。 */
  QueryString?: CacheKeyQueryString | null;
  /** 忽略大小写开关，取值有：on：开启；off：关闭。注意：FullURLCache、IgnoreCase、Header、Scheme、Cookie 至少设置一个配置。 */
  IgnoreCase?: string;
  /** HTTP 请求头配置参数。FullURLCache、IgnoreCase、Header、Scheme、Cookie 至少设置一个配置。 */
  Header?: CacheKeyHeader | null;
  /** 请求协议开关，取值有：on：开启；off：关闭。注意：FullURLCache、IgnoreCase、Header、Scheme、Cookie 至少设置一个配置。 */
  Scheme?: string;
  /** Cookie 配置参数。FullURLCache、IgnoreCase、Header、Scheme、Cookie 至少设置一个配置。 */
  Cookie?: CacheKeyCookie | null;
}

/** 自定义 Cache Key 查询字符串配置参数。 */
declare interface CacheKeyQueryString {
  /** 查询字符串保留/忽略指定参数开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 查询字符串保留/忽略指定参数动作。取值有：includeCustom：表示保留部分参数；excludeCustom：表示忽略部分参数。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Action?: string;
  /** 查询字符串中需保留/忽略的参数名列表。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Values?: string[];
}

/** 节点缓存 TTL 配置参数。 */
declare interface CacheParameters {
  /** 缓存遵循源站。不填表示不设置该配置，FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  FollowOrigin?: FollowOrigin | null;
  /** 不缓存。不填表示不设置该配置，FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  NoCache?: NoCache | null;
  /** 自定义缓存时间。不填表示不设置该配置，FollowOrigin、NoCache、CustomTime 最多只能配置一个 Switch 为 on。 */
  CustomTime?: CustomTime | null;
}

/** 缓存预刷新 */
declare interface CachePrefresh {
  /** 缓存预刷新配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 缓存预刷新百分比，取值范围：1-99。 */
  Percent?: number;
}

/** 缓存预刷新 配置参数。 */
declare interface CachePrefreshParameters {
  /** 缓存预刷新开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 预刷新时间设置为节点缓存时间的百分比数值，取值：1～99。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  CacheTimePercent?: number;
}

/** 节点缓存清除类型取值为 purge_cache_tag 时附带的信息。 */
declare interface CacheTag {
  /** 待清除缓存的域名列表。 */
  Domains: string[];
}

/** https 证书配置。 */
declare interface CertificateInfo {
  /** 证书 ID。来源于 SSL 侧，您可以前往 [SSL 证书列表](https://console.cloud.tencent.com/ssl) 查看 CertId。 */
  CertId: string;
  /** 证书备注名。 */
  Alias?: string;
  /** 证书类型，取值有：default：默认证书；upload：用户上传；managed：腾讯云托管。 */
  Type?: string;
  /** 证书过期时间。 */
  ExpireTime?: string;
  /** 证书部署时间。 */
  DeployTime?: string;
  /** 签名算法。 */
  SignAlgo?: string;
  /** 证书状态，取值有：deployed：已部署；processing：部署中；applying：申请中；failed：申请失败；issued：绑定失败。 */
  Status?: string;
}

/** 安全执行动作为挑战时的附加参数。该参数用于指定在命中安全规则并执行挑战动作时，系统所采取的附加处置动作。挑战处置动作通过 ChallengeOption 进行细分，不同挑战类型对应不同的交互形式及参数要求，系统将根据所选挑战类型，生效对应的参数配置。ChallengeActionParameters 支持以下挑战处置类型：插页式挑战：响应新页面，并在新页面内运行认证机制。对应 ChallengeOption 取值 InterstitialChallenge。内嵌式挑战：响应 SDK 挑战。对应 ChallengeOption 取值 InlineChallenge。JavaScript 挑战：浏览器无感验证，浏览器自动完成校验并展示请求资源。对应 ChallengeOption 取值 JSChallenge。托管挑战：响应包含 JavaScript 程序的重定向页面，用于校验浏览器运行环境。对应 ChallengeOption 取值 ManagedChallenge。 */
declare interface ChallengeActionParameters {
  /** 安全执行的具体挑战动作。枚举值：InterstitialChallenge： 插页式挑战；InlineChallenge： 内嵌式挑战（SDK 挑战）；ManagedChallenge： 托管挑战。仅适用于用户通过浏览器直接访问的 HTML 网页。API 接口、网页内 XHR/AJAX 异步请求、移动 App、命令行工具等场景无法完成验证，请勿配置；JSChallenge： JavaScript 挑战。仅适用于用户通过浏览器直接访问的 HTML 网页。API 接口、网页内 XHR/AJAX 异步请求、移动 App、命令行工具等场景无法完成验证，请勿配置。 */
  ChallengeOption: string;
  /** 重复挑战的时间间隔，当 ChallengeOption 为 InterstitialChallenge/InlineChallenge 时，该字段必填。默认值为 300s。支持的单位有：s：秒，取值范围1～60；m：分，取值范围1～60；h：小时，取值范围1～24。 */
  Interval?: string;
  /** 客户端认证方式 ID 。当 Name 为 InterstitialChallenge/InlineChallenge 时，该字段必填。 */
  AttesterId?: string;
}

/** 各个健康检查区域下源站的健康状态。 */
declare interface CheckRegionHealthStatus {
  /** 健康检查区域，ISO-3166-1 两位字母代码。 */
  Region?: string;
  /** 单健康检查区域下探测源站的健康状态，取值有：Healthy：健康；Unhealthy：不健康； Undetected：未探测到数据。说明：单健康检查区域下所有源站为健康，则状态为健康，否则为不健康。 */
  Healthy?: string;
  /** 源站健康状态。 */
  OriginHealthStatus?: OriginHealthStatus[];
}

/** 客户端认证规则 */
declare interface ClientAttestationRule {
  /** 客户端认证规则的 ID。通过规则 ID 可支持不同的规则配置操作： 增加新规则：ID 为空或不指定 ID 参数； 修改已有规则：指定需要更新/修改的规则 ID； 删除已有规则：BotManagement 参数中，ClientAttestationRule 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** 客户端认证规则的名称。 */
  Name?: string;
  /** 规则是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** 规则的优先级，数值越小越优先执行，范围是 0 ~ 100，默认为 0。 */
  Priority?: number;
  /** 规则的具体内容，需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** 客户端认证选项 ID。 */
  AttesterId?: string;
  /** 客户端认证未通过的处置方式。SecurityAction.Name 取值范围如下：Allow：放行，其中 AllowActionParameters 支持 MinDelayTime 和 MaxDelayTime 配置；Deny：拦截，其中 DenyActionParameters 中支持 BlockIp、ReturnCustomPage 和 Stall 配置；Monitor：观察；Challenge：挑战，其中 ChallengeActionParameters.ChallengeOption 支持 JSChallenge、ManagedChallenge、InterstitialChallenge 和 InlineChallenge；Redirect：重定向至URL。 */
  InvalidAttestationAction?: SecurityAction;
  /** 客户端设备配置。若 ClientAttestationRules 参数中，未指定 DeviceProfiles 参数值：保持已有客户端设备配置，不做修改。 */
  DeviceProfiles?: DeviceProfile[];
  /** 账号保护配置。 */
  AccountProtectionSettings?: AccountProtectionSettings;
}

/** 客户端认证的配置。 */
declare interface ClientAttestationRules {
  /** 客户端认证的列表。使用 ModifySecurityPolicy 修改 Web 防护配置时： 若未指定 SecurityPolicy.BotManagement.ClientAttestationRules 中的 Rules 参数，或 Rules 参数长度为零：清空所有客户端认证规则配置。 若 SecurityPolicy.BotManagement 参数中，未指定 ClientAttestationRules 参数值：保持已有客户端认证规则配置，不做修改。 */
  Rules?: ClientAttestationRule[];
}

/** 认证选项配置。 */
declare interface ClientAttester {
  /** 认证选项 ID。 */
  Id?: string;
  /** 认证选项名称。 */
  Name?: string;
  /** 认证规则类型。仅出参返回，取值有：PRESET: 系统预置规则，仅允许修改 AttesterDuration；CUSTOM: 用户自定义规则。 */
  Type?: string;
  /** 认证方法。取值有：TC-RCE: 使用风险识别 RCE 进行认证；TC-CAPTCHA: 使用天御验证码进行认证；TC-EO-CAPTCHA: 使用 EdgeOne 人机校验进行认证。 */
  AttesterSource?: string;
  /** 认证有效时间。默认为 60s，支持的单位有：s：秒，取值范围 60～43200；m：分，取值范围 1～720；h：小时，取值范围 1～12。 */
  AttesterDuration?: string;
  /** 是否开启认证结果使用限制。 枚举值：on： 开启off： 关闭默认值：off */
  UsageLimit?: string;
  /** 认证结果最大使用次数。当 UsageLimit 为 on 时，此字段必填。取值范围：[1, 100000] */
  MaxUsageCount?: number;
  /** TC-RCE 认证的配置信息。当 AttesterSource 参数值为 TC-RCE 时，此字段必填。 */
  TCRCEOption?: TCRCEOption;
  /** TC-CAPTCHA 认证的配置信息。当 AttesterSource 参数值为 TC-CAPTCHA 时，此字段必填。 */
  TCCaptchaOption?: TCCaptchaOption;
  /** TC-EO-CAPTCHA 认证的配置信息。当 AttesterSource 参数值为 TC-EO-CAPTCHA 时，此字段必填。 */
  TCEOCaptchaOption?: TCEOCaptchaOption;
}

/** 客户端行为校验 */
declare interface ClientBehaviorDetection {
  /** 工作量证明校验强度。取值有：low：低；medium：中；high：高。 */
  CryptoChallengeIntensity?: string;
  /** 客户端行为校验的执行方式。取值有：0ms：立即执行；100ms：延迟 100ms 执行；200ms：延迟 200ms 执行；300ms：延迟 300ms 执行；400ms：延迟 400ms 执行；500ms：延迟 500ms 执行；600ms：延迟 600ms 执行；700ms：延迟 700ms 执行；800ms：延迟 800ms 执行；900ms：延迟 900ms 执行；1000ms：延迟 1000ms 执行。 */
  CryptoChallengeDelayBefore?: string;
  /** 触发阈值统计的时间窗口，取值有：5s：5 秒内；10s：10 秒内；15s：15 秒内；30s：30 秒内；60s：60 秒内；5m：5 分钟内；10m：10 分钟内；30m：30 分钟内；60m：60 分钟内。 */
  MaxChallengeCountInterval?: string;
  /** 触发阈值统计的累计次数，取值范围 1 ~ 100000000。 */
  MaxChallengeCountThreshold?: number;
  /** 客户端未启用 JS（未完成检测）时的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  ChallengeNotFinishedAction?: SecurityAction;
  /** 客户端检测超时的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  ChallengeTimeoutAction?: SecurityAction;
  /** Bot 客户端的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  BotClientAction?: SecurityAction;
}

/** 智能客户端过滤 */
declare interface ClientFiltering {
  /** 智能客户端过滤是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
  /** 智能客户端过滤的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 智能客户端过滤的处置方式，当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值支持：Monitor：观察；Deny：拦截；Challenge：挑战，其中ChallengeActionParameters.Name仅支持JSChallenge。 */
  Action?: SecurityAction;
}

/** 回源时携带客户端 IP 所属地域信息，值的格式为 ISO-3166-1 两位字母代码。 */
declare interface ClientIPCountryParameters {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 存放客户端 IP 所属地域信息的请求头名称，当 Switch=on 时有效。为空则使用默认值：EO-Client-IPCountry。 */
  HeaderName?: string;
}

/** 存储客户端请求IP的头部信息配置。 */
declare interface ClientIPHeaderParameters {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 回源时，存放客户端 IP 的请求头名称。当 Switch 为 on 时，该参数必填。该参数不允许填写 X-Forwarded-For。 */
  HeaderName?: string;
}

/** 回源时携带客户端IP所属地域信息，值的格式为ISO-3166-1两位字母代码。 */
declare interface ClientIpCountry {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 存放客户端 IP 所属地域信息的请求头名称，当 Switch=on 时有效。为空则使用默认值：EO-Client-IPCountry。 */
  HeaderName?: string;
}

/** 存储客户端请求IP的头部信息配置 */
declare interface ClientIpHeader {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 回源时，存放客户端 IP 的请求头名称。当 Switch 为 on 时，该参数必填。该参数不允许填写 X-Forwarded-For。 */
  HeaderName?: string;
}

/** 接入域名 CNAME 配置状态 */
declare interface CnameStatus {
  /** 接入域名。 */
  RecordName?: string;
  /** EdgeOne 分配给接入域名的 CNAME。 */
  Cname?: string;
  /** CNAME 配置状态校验结果，取值有：active：表示接入域名已正确配置到 EdgeOne 为其分配的指定 CNAME；moved：表示接入域名未配置到 EdgeOne 为其分配的指定 CNAME；invalid：表示接入域名配置的 CNAME 为 EdgeOne 为其他域名分配的 CNAME，会导致服务异常，请修改为 EdgeOne 为该接入域名提供的指定 CNAME，您可通过本结构体的 Cname 字段获取 EdgeOne 为该接入域名提供的 CNAME。 */
  Status?: string;
}

/** 规则引擎带有状态码的动作 */
declare interface CodeAction {
  /** 功能名称，功能名称填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
  Action: string;
  /** 操作参数。 */
  Parameters: RuleCodeActionParams[];
}

/** 因政府法律法规、用户协议等规定，对资源进行地区访问限制信息。 */
declare interface ComplianceRestriction {
  /** 下发访问限制的原因。枚举值：ICP_RECORD_REQUIRED： 未备案；GOVERNMENT_ORDER： 政府指令。 */
  Reason?: string;
  /** 限制访问地区的具体国家/地区码，使用“ISO 3166 国家/地区代码标准”。参数格式：查看链接：https://www.iso.org/iso-3166-country-codes.html。 */
  Region?: string;
}

/** 组件被引用的实例信息，用于展示该组件与边缘函数等资源的绑定关系。当边缘函数需要访问组件（如 KV 命名空间）时，会建立引用关系，通过此结构体可查看引用的具体实例详情及所属站点信息。 */
declare interface ComponentReference {
  /** 引用的实例类型。取值有：edge-function：边缘函数。 */
  ReferenceType?: string;
  /** 引用的实例 ID。根据 ReferenceType 的取值不同，返回对应的实例 ID：当 ReferenceType 为 edge-function 时：返回边缘函数 ID，格式形如：ef-2vc5oe9mzqhm。 */
  ReferenceId?: string;
  /** 引用的实例名称。根据 ReferenceType 的取值不同，返回对应的实例名称：当 ReferenceType 为 edge-function 时：返回边缘函数名称。 */
  ReferenceName?: string;
  /** 站点 ID。引用该命名空间的实例所属的站点标识。 */
  ZoneId?: string;
  /** 站点名称。引用该命名空间的实例所属的站点名称。 */
  ZoneName?: string;
  /** 引用该命名空间的实例所属站点的别名。若未设置站点别名，则返回空字符串。 */
  AliasZoneName?: string;
}

/** 智能压缩配置。 */
declare interface Compression {
  /** 智能压缩配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 支持的压缩算法列表，取值有：brotli：brotli算法；gzip：gzip算法。 */
  Algorithms?: string[];
}

/** 智能压缩配置。 */
declare interface CompressionParameters {
  /** 智能压缩配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 支持的压缩算法列表。当 Switch 为 on 时，此字段必填，否则此字段不生效。取值有：brotli：brotli 算法；gzip：gzip 算法。 */
  Algorithms?: string[];
}

/** 地区策略配置。 */
declare interface ConfigGroupFunctionRegionSelection {
  /** 指定执行的函数，取值为函数在站点内的唯一标识。当 TriggerType 为 direct 时生效。 */
  Function: string;
  /** 国家/地区列表。示例值：CN：中国，CN.GD：中国广东。取值请参考：国家/地区及对应代码枚举。 */
  Regions: string[];
}

/** 边缘函数触发规则。 */
declare interface ConfigGroupFunctionTrigger {
  /** 匹配条件。 */
  Condition: string;
  /** 函数选择配置类型：枚举值：direct： 直接指定执行函数weight： 基于权重比选择函数region： 基于客户端 IP 的国家/地区选择函数 */
  TriggerType?: string;
  /** 指定执行的函数，取值为函数在站点内的唯一标识。当 TriggerType 为 direct 时生效。 */
  Function?: string;
  /** 基于客户端 IP 国家/地区的函数选择配置。 */
  RegionMappingSelections?: ConfigGroupFunctionRegionSelection[];
  /** 基于权重的函数选择配置。 */
  WeightedSelections?: ConfigGroupFunctionWeightedSelection[];
  /** 规则描述。 */
  Remark?: string;
}

/** 权重策略配置。 */
declare interface ConfigGroupFunctionWeightedSelection {
  /** 指定执行的函数，取值为函数在站点内的唯一标识。当 TriggerType 为 direct 时生效。 */
  Function: string;
  /** 选中权重。取值范围0-100，所有的权重之和需要为100。 选中概率计算方式为： weight/100。例如设置了两个函数 A 和 B ，其中 A 的权重为30，那么 B 的权重必须为70，最终选中 A 的概率为30%，选中 B 的概率为70%。 */
  Weight: number;
}

/** 七层加速规则，执行顺序由数组顺序决定。 */
declare interface ConfigGroupRuleEngineItem {
  /** 规则名称。名称长度限制不超过 255 个字符。 */
  RuleName?: string;
  /** 规则注释。可以填写多个注释。 */
  Description?: string[];
  /** 子规则分支。此列表当前只支持填写一项规则，多填无效。 */
  Branches?: RuleBranch[] | null;
}

/** 配置组版本信息。 */
declare interface ConfigGroupVersionInfo {
  /** 配置组版本 ID，创建配置组版本时 EdgeOne 分配的唯一资源 ID。参数格式：ver-2kplomhisdcb取值参考：CreateConfigGroupVersion 返回值 VersionIdDescribeConfigGroupVersions 返回值 ConfigGroupVersionInfos */
  VersionId: string;
  /** 配置组版本号。该参数仅作展示使用，配置组每创建一次新版本，该版本号自增加一，初始版本的版本号为 "0"。取值参考：DescribeConfigGroupVersions 返回值 ConfigGroupVersionInfos */
  VersionNumber?: string;
  /** 配置组版本所基于的来源版本 ID，在创建配置组版本时进行指定来源版本 ID，新版本将在该来源版本的配置基础上派生创建。参数格式：ver-2kplomhisdcb取值参考：CreateConfigGroupVersion 返回值 VersionIdDescribeConfigGroupVersions 返回值 ConfigGroupVersionInfos */
  SourceVersion?: string;
  /** 版本归属的配置组类型。枚举值：l7_acceleration： 七层加速配置组edge_functions： 原边缘函数触发规则配置组，已废弃，现使用 edge_function_triggers。web_security： Web 防护配置组edge_function_lists： 边缘函数代码配置组edge_function_triggers： 边缘函数触发规则配置组 */
  GroupType?: string;
  /** 版本归属的配置组 ID。参数格式：cg-2kplomhisdcb */
  GroupId?: string;
  /** 版本描述。 */
  Description?: string;
  /** 版本生效状态。枚举值：creating： 版本创建中inactive： 版本未生效active： 版本已生效 */
  Status?: string;
  /** 版本创建时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  CreateTime?: string;
}

/** 版本管理配置组工作模式信息。 */
declare interface ConfigGroupWorkModeInfo {
  /** 配置组类型。枚举值：l7_acceleration： 七层加速配置组edge_functions： 原边缘函数触发规则配置组，已废弃，请使用 edge_function_triggers。web_security： Web 防护配置组edge_function_lists： 边缘函数代码配置组edge_function_triggers： 边缘函数触发规则配置组 */
  ConfigGroupType: string;
  /** 工作模式，可选项如下：immediate_effect: 即时生效模式；version_control: 版本管理模式。 */
  WorkMode: string;
}

/** 内容压缩配置。 */
declare interface ContentCompressionParameters {
  /** 内容压缩配置开关，取值有：on：开启；off：关闭。当 Switch 为 on 时，将同时支持 brotli 和 gzip 压缩算法。 */
  Switch: string;
}

/** 内容标识符。该功能仅白名单开放。 */
declare interface ContentIdentifier {
  /** 内容标识符 ID。 */
  ContentId?: string;
  /** 内容标识符描述。 */
  Description?: string;
  /** 被规则引擎引用的次数。 */
  ReferenceCount?: number;
  /** 绑定的套餐 ID。 */
  PlanId?: string;
  /** 绑定的标签。 */
  Tags?: Tag[];
  /** 内容标识符状态，取值有： active：已生效； deleted：已删除。 */
  Status?: string;
  /** 创建时间，时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  CreatedOn?: string;
  /** 最新一次更新时间，时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  ModifiedOn?: string;
  /** 删除时间，状态非 deleted 时候为空；时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  DeletedOn?: string | null;
}

/** 当前生效的回源 IP 网段。 */
declare interface CurrentOriginACL {
  /** 回源 IP 网段详情。 */
  EntireAddresses?: Addresses | null;
  /** 版本号。 */
  Version?: string | null;
  /** 版本生效时间，时间是北京时间 UTC+8， 遵循 ISO 8601 标准的日期和时间格式。 */
  ActiveTime?: string | null;
  /** 本参数用于记录当前版本生效前是否完成「我已更新至最新回源 IP 网段」的确认。取值有：true：版本生效时，已完成更新至最新回源 IP 的确认；false：版本生效时，仍未完成已更新至最新回源 IP 的确认，回源 IP 网段由后台强制更新至最新版本。注意：本参数返回 false 时，请及时确认您的源站防火墙配置是否已更新至最新的回源 IP 网段，以避免出现回源失败。 */
  IsPlaned?: string | null;
}

/** 定制配置 */
declare interface CustomAction {
  /** 定制配置的配置项 Id。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口的返回值 CustomActionSet[].ActionId 获取。 */
  ActionId: string;
  /** 该定制配置项下各参数字段的取值。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取。 */
  Parameters: CustomActionParameter[];
}

/** 定制配置的单个字段参数内容。 */
declare interface CustomActionParameter {
  /** 定制配置项下各参数字段名称。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters[].Name 获取，如 "Seconds"、"Ports"、"StatusCode"。 */
  Name: string;
  /** 定制配置项下各参数字段值的类型。枚举值：String： 字符串类型。Integer： 整型类型。Float： 浮点数类型。Boolean： 布尔类型。ArrayOfString： 字符串数组类型。ArrayOfInteger： 整型数组类型。ArrayOfFloat： 浮点数数组类型。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters[].Type 获取。 */
  ValueType: string;
  /** 字符串类型参数值。当 ValueType 为 String 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  StringValue?: string;
  /** 整型类型参数值。当 ValueType 为 Integer 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  IntegerValue?: number;
  /** 浮点数类型参数值。当 ValueType 为 Float 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  FloatValue?: number;
  /** 布尔类型参数值。当 ValueType 为 Boolean 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  BooleanValue?: boolean;
  /** 字符串数组类型参数值。当 ValueType 为 ArrayOfString 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  StringArrayValue?: string[];
  /** 整型数组类型参数值。当 ValueType 为 ArrayOfInteger 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  IntegerArrayValue?: number[];
  /** 浮点数数组类型参数值。当 ValueType 为 ArrayOfFloat 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口返回值 CustomActionSet[].Parameters 获取参数值的默认值、单位、限制等说明。 */
  FloatArrayValue?: number[];
}

/** 定制配置操作参数。 */
declare interface CustomActionParameters {
  /** 需要配置的定制配置列表。 */
  CustomActions: CustomAction[];
}

/** 实时日志投递到自定义 HTTP(S) 接口的配置信息。 */
declare interface CustomEndpoint {
  /** 实时日志投递的自定义 HTTP 接口地址，暂仅支持 HTTP/HTTPS 协议。 */
  Url: string;
  /** 填写自定义的 SecretId 用于生成加密签名，如果源站需要鉴权此参数必填。 */
  AccessId?: string;
  /** 填写自定义的 SecretKey 用于生成加密签名，如果源站需要鉴权此参数必填。 */
  AccessKey?: string;
  /** 数据压缩类型，取值有: gzip：使用 gzip 方式压缩。不填表示不启用压缩。 */
  CompressType?: string;
  /** POST 请求投递日志时，使用的应用层协议类型，取值有： http：HTTP 协议；https：HTTPS 协议。如果不填默认根据填写的 URL 地址解析出协议类型。 */
  Protocol?: string;
  /** 投递日志时携带的自定义请求头。若您填写的头部名称为 Content-Type 等 EdgeOne 日志推送默认携带的头部，那么您填写的头部值将覆盖默认值。头部值引用单个变量${batchSize}，以获取每次 POST 请求中包含的日志条数。 */
  Headers?: Header[];
}

/** 自定义错误码页面结构体。 */
declare interface CustomErrorPage {
  /** 自定义错误页面 ID。 */
  PageId?: string;
  /** 站点 ID。 */
  ZoneId?: string;
  /** 自定义错误页面名称。 */
  Name?: string;
  /** 自定义错误页面类型。 */
  ContentType?: string;
  /** 自定义错误页面描述。 */
  Description?: string;
  /** 自定义错误页面内容。 */
  Content?: string;
  /** 自定义错误页面引用。 */
  References?: ErrorPageReference[];
}

/** 实时日志投递任务中的自定义日志字段，字段支持自定义命名和配置取值表达式，使用详情见 [自定义日志字段表达式]()。 */
declare interface CustomExpressionField {
  /** 自定义日志字段名称。可输入1-100个字符，允许的字符为字母、数字、_，仅能以字母开头，该名称不能重复。 */
  Name: string;
  /** 自定义日志字段的取值表达式，表达式长度上限 4KB，语法说明详见 自定义日志字段表达式。 */
  Expression: string;
  /** 是否投递该字段，不填表示不投递此字段。 */
  Enabled?: boolean;
}

/** 实时日志投递任务中的自定义日志字段。 */
declare interface CustomField {
  /** 自定义日志字段类型。从 HTTP 请求和响应中的指定位置提取数据，取值有：ReqHeader：从 HTTP 请求头中提取指定字段值；RspHeader：从 HTTP 响应头中提取指定字段值；Cookie: 从 Cookie 中提取指定字段值；ReqBody: 从 HTTP 请求正文中通过 Google RE2 正则表达式提取指定内容。 */
  Name: string;
  /** 根据字段类型（Name）填入字段值的定义。需要区分大小写。当字段类型为 ReqHeader、RspHeader、Cookie 时，填入需要提取值的参数名称，例如：Accept-Language。可输入 1-100 个字符，允许的字符开头为字母，中间为字母、数字、-，结尾为字母、数字；当字段类型为 ReqBody 时，填入 Google RE2 正则表达式，正则表达式长度上限为 4KB。 */
  Value: string;
  /** 是否投递该字段，不填表示不投递此字段。 */
  Enabled?: boolean;
}

/** 安全自定义组用于集中管理一组可复用的安全匹配条目，例如可以将多个 JA3/JA4 TLS 指纹保存为一个 TLS 指纹组，并在安全规则中直接引用该组，从而避免在多条规则中重复维护相同的指纹列表。 */
declare interface CustomGroup {
  /** 自定义组的唯一标识 ID。 */
  GroupId?: string;
  /** 自定义组名称。 */
  GroupName?: string;
  /** 自定义组类型。枚举值：TLSFingerprint： TLS 指纹组UA： UA 组Referer： Referer 组 */
  GroupType?: string;
  /** 自定义组条目列表。 */
  GroupItems?: CustomGroupItem[];
  /** 自定义组条目总数量。 */
  GroupItemTotalCount?: number;
  /** 自定义组被引用的次数。 */
  RefCount?: number;
}

/** 自定义组条目。 */
declare interface CustomGroupItem {
  /** 条目内容。 */
  Content: string;
  /** 条目类型。枚举值：JA3： JA3 指纹，仅当所属组 GroupType 为 TLSFingerprint 时可用JA4： JA4 指纹，仅当所属组 GroupType 为 TLSFingerprint 时可用UA： UA 值，仅当所属组 GroupType 为 UA 时可用Referer： Referer 值，仅当所属组 GroupType 为 Referer 时可用 */
  ItemType: string;
}

/** 引用自定义组的安全模块 */
declare interface CustomGroupReference {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 实体类型。枚举值：WebSec.ZonePolicy： 站点级防护策略WebSec.HostPolicy： 域名级防护策略WebSec.Template： 策略模板WebSec.APIResource： API 资源WebSec.JSInjectionRule： 注入规则DDoS.L4Proxy： 四层代理 DDoS 防护DDoS.L3Transit： 三层代播 DDoS 防护 */
  EntityType?: string;
  /** 实体标识，根据 EntityType 不同代表不同的含义：WebSec.ZonePolicy：站点 IDWebSec.HostPolicy：域名WebSec.Template：模板 IDWebSec.APIResource：API 资源 IDWebSec.JSInjectionRule：JavaScript 注入规则 IDDDoS.L4Proxy：实例 IDDDoS.L3Transit：实例 ID */
  EntityId?: string;
  /** 实体标识，根据 EntityType 不同代表不同的含义：WebSec.ZonePolicy：空WebSec.HostPolicy：空WebSec.Template：模板名称WebSec.APIResource：API 资源名称WebSec.JSInjectionRule：JavaScript 注入规则名称DDoS.L4Proxy：空DDoS.L3Transit：空 */
  EntityName?: string;
  /** 子实体类型。枚举值：WebSec.ExceptionRule： 防护例外规则WebSec.BasicAccessRule： 基础访问管控WebSec.PreciseMatchRule： 精确匹配规则WebSec.RateLimitRule： 精准速率限制WebSec.BotCustomRule： 高级 Bot 管理 - 自定义规则DDoS.L4Proxy.IpAccessControl： 四层代理 DDoS 防护 - IP 黑白名单DDoS.L3Transit.IpAccessControl： 三层代播 DDoS 防护 - IP 黑白名单 */
  SubEntityType?: string;
  /** 子实体标识，根据 SubEntityType 不同代表不同的含义：WebSec.ExceptionRule：规则 IDWebSec.BasicAccessRule：规则 IDWebSec.PreciseMatchRule：规则 IDWebSec.RateLimitRule：规则 IDWebSec.BotCustomRule：规则 IDDDoS.L4Proxy.IpAccessControl：空DDoS.L3Transit.IpAccessControl：空EntityType 与 SubEntityType 为对应关系，不同的 EntityType 支持不同的 SubEntityType。WebSec.ZonePolicy，WebSec.HostPolicy 和 WebSec.Template 支持如下 SubEntityType：WebSec.ExceptionRuleWebSec.BasicAccessRuleWebSec.PreciseMatchRuleWebSec.RateLimitRuleWebSec.BotCustomRuleDDoS.L4Proxy 支持如下 SubEntityType：DDoS.L4Proxy.IpAccessControlDDoS.L3Transit 支持如下 SubEntityType：DDoS.L3Transit.IpAccessControl */
  SubEntityId?: string;
  /** 子实体名称，根据 SubEntityType 不同代表不同的含义：WebSec.ExceptionRule：规则名称WebSec.BasicAccessRule：规则名称WebSec.PreciseMatchRule：规则名称WebSec.RateLimitRule：规则名称WebSec.BotCustomRule：规则名称DDoS.L4Proxy.IpAccessControl：空DDoS.L3Transit.IpAccessControl：空 */
  SubEntityName?: string;
}

/** Web 防护功能下的自定义规则。 */
declare interface CustomRule {
  /** 自定义规则的名称。 */
  Name: string;
  /** 自定义规则的具体内容，需符合表达式语法，详细规范参见 产品文档 。 */
  Condition: string;
  /** 自定义规则的处置动作。SecurityAction.Name 取值范围如下：Allow：放行，其中 AllowActionParameters 支持 MinDelayTime 和 MaxDelayTime 配置；Deny：拦截，其中 DenyActionParameters 中支持 BlockIp、ReturnCustomPage 和 Stall 配置；Monitor：观察；Challenge：挑战，其中 ChallengeActionParameters.ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Redirect：重定向至URL。 */
  Action: SecurityAction;
  /** 自定义规则是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
  /** 自定义规则的 ID。通过规则 ID 可支持不同的规则配置操作：增加新规则：ID 为空或不指定 ID 参数；修改已有规则：指定需要更新/修改的规则 ID；删除已有规则：CustomRules 参数中，Rules 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** 自定义规则的类型。取值有：BasicAccessRule：基础访问管控；PreciseMatchRule：精准匹配规则；ManagedAccessRule：专家定制规则，仅出参支持。说明：当未指定 RuleType 时，默认为 PreciseMatchRule。 */
  RuleType?: string;
  /** 自定义规则的优先级，范围是 0 ~ 100，默认为 0，仅支持精准匹配规则（PreciseMatchRule）。 */
  Priority?: number;
}

/** Web安全的自定义规则结构 */
declare interface CustomRules {
  /** 自定义规则的定义列表。使用 ModifySecurityPolicy 修改 Web 防护配置时: - 若未指定 Rules 参数，或 Rules 参数长度为零：清空所有自定义规则配置。 - 若 SecurityPolicy 参数中，未指定 CustomRules 参数值：保持已有自定义规则配置，不做修改。 */
  Rules?: CustomRule[];
}

/** 节点缓存 TTL 自定义缓存时间参数配置。 */
declare interface CustomTime {
  /** 自定义缓存时间开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 忽略源站 CacheControl 开关，取值有：on：开启；off：关闭。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  IgnoreCacheControl?: string;
  /** 自定义缓存时间数值，单位为秒，取值：0～315360000。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  CacheTime?: number;
}

/** 自定义变量详情。 */
declare interface CustomVariable {
  /** 变量名称。需填写完整前缀：user.zone.* 表示站点级自定义变量，user.rule.* 表示规则级自定义变量。前缀后的自定义部分仅支持大小写字母、数字和下划线。变量名称区分大小写，长度不能超过 50 个字符。变量创建成功后，名称不可修改。 */
  Name: string;
  /** 变量初始值。支持使用常量字符串、变量以及公式。长度不能超过 255 个字符。 */
  InitialValue?: string;
  /** 变量描述。长度限制不超过 60 个字符。 */
  Description?: string;
}

/** 自定义变量运算详情。 */
declare interface CustomVariableOperation {
  /** 子规则分支。此列表当前只支持填写一项规则，多填无效。 */
  Branches?: CustomVariableOperationRuleBranch[] | null;
  /** 规则注释。可以填写多个注释。 */
  Description?: string[];
}

/** 自定义变量规则操作。 */
declare interface CustomVariableOperationRuleAction {
  /** 操作名称。名称需要与参数结构体对应，例如 Name=Set，则 SetParameters 必填。当前仅支持填写 Set。Set：自定义变量设置； */
  Name: string;
  /** 自定义变量设置参数。此参数中若存在多条运算，按照数组的顺序依次执行。当 Name 取值为 Set 时，该参数必填。 */
  SetParameters?: SetParameters | null;
}

/** 自定义变量运算子规则分支。 */
declare interface CustomVariableOperationRuleBranch {
  /** 匹配条件。 */
  Condition?: string;
  /** 操作。注意：Actions 和 SubRules 不可同时为空。 */
  Actions?: CustomVariableOperationRuleAction[] | null;
  /** 子规则列表。此列表中若存在多条规则，按照从上往下的顺序依次执行。注意：SubRules 和 Actions 不可同时为空。且当前只支持填写一层 SubRules。 */
  SubRules?: CustomVariableOperationSubRule[] | null;
}

/** 自定义变量运算子规则。 */
declare interface CustomVariableOperationSubRule {
  /** 子规则分支 */
  Branches?: CustomVariableOperationRuleBranch[] | null;
  /** 规则注释。 */
  Description?: string[];
}

/** 负载均衡实例 HTTP/HTTPS 健康检查策略下可配置的自定义头部。 */
declare interface CustomizedHeader {
  /** 自定义头部 Key。 */
  Key: string;
  /** 自定义头部 Value。 */
  Value: string;
}

/** DDoS配置 */
declare interface DDoS {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** DDoS攻击事件对象 */
declare interface DDoSAttackEvent {
  /** 事件 ID。 */
  EventId?: string;
  /** 攻击类型。 */
  AttackType?: string;
  /** 攻击状态。枚举值：0： 观察中1： 攻击中2： 攻击结束 */
  AttackStatus?: number;
  /** 攻击最大带宽，单位为 bps。 */
  AttackMaxBandWidth?: number;
  /** 攻击包速率峰值，单位为 pps。 */
  AttackPacketMaxRate?: number;
  /** 攻击开始时间戳。单位：秒 */
  AttackStartTime?: number;
  /** 攻击结束时间戳。单位：秒 */
  AttackEndTime?: number;
  /** DDoS 策略组 ID。 */
  PolicyId?: number | null;
  /** 站点 ID。 */
  ZoneId?: string | null;
  /** 攻击事件所属地区。枚举值：overseas： 全球（除中国大陆地区）数据；mainland： 中国大陆地区数据。 */
  Area?: string | null;
  /** 封禁解封信息。 */
  DDoSBlockData?: DDoSBlockData[] | null;
  /** 被 DDoS 攻击的目的 IP 列表。 */
  DDoSAttackDips?: string[];
}

/** DDoS封禁解封信息 */
declare interface DDoSBlockData {
  /** 开始时间，采用unix时间戳。 */
  StartTime: number;
  /** 结束时间，采用unix时间戳, 为0表示还处于封禁中。 */
  EndTime: number;
  /** 封禁受影响区域。 */
  BlockArea: string;
}

/** 独立 DDoS 防护配置。 */
declare interface DDoSProtection {
  /** 指定独立 DDoS 的防护范围。取值为： protect_all_domains：独立 DDoS 防护对站点内全部域名生效，新接入域名自动开启独立 DDoS 防护，入参为 protect_all_domains 时，入参 DomainDDoSProtections 不作处理； protect_specified_domains：仅对指定域名生效，具体范围可通过 DomainDDoSProtection 参数指定。 */
  ProtectionOption: string;
  /** 域名的独立 DDoS 防护配置。在入参场景中： 当 ProtectionOption 保持为 protect_specified_domains 时：未填写的域名维持原有独立 DDoS 防护配置不变，显式指定的域名​按传入参数更新； 当 ProtectionOption 由 protect_all_domains 切换为 protect_specified_domains 时：若 DomainDDoSProtections 传空，停用站点下全部域名的独立 DDoS 防护；若 DomainDDoSProtections 不为空，参数中指定的域名停用或保持独立 DDoS 防护，其余未列出的域名统一停用独立 DDoS 防护。 */
  DomainDDoSProtections?: DomainDDoSProtection[];
  /** 共享 CNAME 的独立 DDoS 防护配置。仅作为出参使用。 */
  SharedCNAMEDDoSProtections?: DomainDDoSProtection[];
}

/** 适用于四层代理或 Web 站点服务的独立 DDoS 防护规格配置。 */
declare interface DDosProtectionConfig {
  /** 中国大陆地区独立 DDoS 防护的规格。详情请参考 [独立 DDoS 防护相关费用](https://cloud.tencent.com/document/product/1552/94162)PLATFORM：平台默认防护，即不开启独立 DDoS 防护；BASE30_MAX300：开启独立 DDoS 防护，提供 30 Gbps 保底防护带宽以及 300 Gbps 弹性防护带宽；BASE60_MAX600：开启独立 DDoS 防护，提供 60 Gbps 保底防护带宽以及 600 Gbps 弹性防护带宽。不填写参数时，取默认值 PLATFORM。 */
  LevelMainland?: string;
  /** 中国大陆地区独立 DDoS 防护的弹性防护带宽配置。仅当开启中国大陆区域独立 DDos 防护时有效（详见 LevelMainland 参数配置），且取值范围有如下限制：开启中国大陆地区独立 DDoS 防护，使用 30 Gbps 保底防护带宽规格时（ LevelMainland 参数值为 BASE30_MAX300 ）：有效取值范围为 30 至 300，单位为 Gbps；开启中国大陆地区独立 DDoS 防护，使用 60 Gbps 保底防护带宽规格时（ LevelMainland 参数值为 BASE60_MAX600 ）：有效取值范围为 60 至 600，单位为 Gbps；使用平台默认防护（ LevelMainland 参数值为 PLATFORM ）：不支持配置，本参数值无效。 */
  MaxBandwidthMainland?: number;
  /** 全球（除中国大陆以外）地区独立 DDoS 防护的规格。PLATFORM：平台默认防护，即不开启独立 DDoS 防护；ANYCAST300：开启独立 DDoS 防护，提供 300 Gbps 防护带宽；ANYCAST_ALLIN：开启独立 DDoS 防护，使用全部可用防护资源进行防护。不填写参数时，取默认值 PLATFORM。 */
  LevelOverseas?: string;
}

/** DNSPod 托管类型站点参数详情。 */
declare interface DNSPodDetail {
  /** 是否伪站点，取值有： 0：非伪站点； 1：伪站点。 */
  IsFake?: number;
}

/** 默认拦截动作配置。当安全规则命中并触发拦截处置动作时，若 SecurityAction 仅指定了 Name 为 Deny 且未指定 DenyActionParameters，则按功能模块维度匹配并使用此处定义的默认参数配置：ManagedRules 托管规则默认拦截处置动作配置。OtherModules 除托管规则外的安全防护规则（自定义规则、速率限制 和 Bot 管理功能）默认拦截处置动作配置。 */
declare interface DefaultDenySecurityActionParameters {
  /** 托管规则默认拦截处置动作配置。	DenyActionParameters 支持的配置参数：ReturnCustomPage：是否使用自定义页面。ResponseCode：自定义页面的状态码。ErrorPageId：自定义页面的 PageId。 */
  ManagedRules?: DenyActionParameters;
  /** 除托管规则外的安全防护规则（自定义规则、速率限制 和 Bot 管理功能）默认拦截处置动作配置。	DenyActionParameters 支持的配置参数：ReturnCustomPage：是否使用自定义页面。ResponseCode：自定义页面的状态码。ErrorPageId：自定义页面的 PageId。 */
  OtherModules?: DenyActionParameters;
}

/** https 服务端证书配置 */
declare interface DefaultServerCertInfo {
  /** 服务器证书 ID。 */
  CertId: string;
  /** 证书备注名。 */
  Alias?: string;
  /** 证书类型，取值有：default: 默认证书;upload:用户上传;managed:腾讯云托管。 */
  Type?: string;
  /** 证书过期时间。 */
  ExpireTime?: string;
  /** 证书生效时间。 */
  EffectiveTime?: string;
  /** 证书公用名。 */
  CommonName?: string;
  /** 证书SAN域名。 */
  SubjectAltName?: string[];
  /** 部署状态，取值有：processing: 部署中；deployed: 已部署；failed: 部署失败。 */
  Status?: string;
  /** Status为失败时,此字段返回失败原因。 */
  Message?: string;
  /** 证书算法。 */
  SignAlgo?: string;
}

/** 实时日志投递条件，用于定义投递日志范围。DeliveryCondition 数组内多个项的关系为“或”，内层 Conditions 数组内多个项的关系为“且”。 */
declare interface DeliveryCondition {
  /** 日志过滤条件，详细的过滤条件如下：EdgeResponseStatusCode：按照 EdgeOne 节点响应返回给客户端的状态码进行过滤。 支持运算符：equal、great、less、great_equal、less_equal 取值范围：任意大于等于 0 的整数OriginResponseStatusCode：按照源站响应状态码进行过滤。 支持运算符：equal、great、less、great_equal、less_equal 取值范围：任意大于等于 -1 的整数SecurityAction：按照请求命中安全规则后的最终处置动作进行过滤。 支持运算符：equal 可选项如下： -：未知/未命中 Monitor：观察 JSChallenge：JavaScript 挑战 Deny：拦截 Allow：放行 BlockIP：IP 封禁 Redirect：重定向 ReturnCustomPage：返回自定义页面 ManagedChallenge：托管挑战 Silence：静默 LongDelay：长时间等待后响应 ShortDelay：短时间等待后响应SecurityModule：按照最终处置请求的安全模块名称进行过滤。 支持运算符：equal 可选项如下： -：未知/未命中 CustomRule：Web防护 - 自定义规则 RateLimitingCustomRule：Web防护 - 速率限制规则 ManagedRule：Web防护 - 托管规则 L7DDoS：Web防护 - CC攻击防护 BotManagement：Bot管理 - Bot基础管理 BotClientReputation：Bot管理 - 客户端画像分析 BotBehaviorAnalysis：Bot管理 - Bot智能分析 BotCustomRule：Bot管理 - 自定义Bot规则 BotActiveDetection：Bot管理 - 主动特征识别 */
  Conditions?: QueryCondition[];
}

/** 安全执行动作为拦截时的附加参数。该参数用于指定在命中安全规则并执行拦截动作时，系统所采取的附加处置动作。不同处置动作由不同且固定的参数组合进行配置，系统将根据所配置的参数组合判定实际生效的处置动作类型。在同一次拦截执行过程中，仅允许配置并生效一种处置动作，多个处置动作对应的参数组合不可同时出现，否则视为非法配置。为空则采用默认拦截处置动作。DenyActionParameters 支持以下附加处置动作：默认：当 DenyActionParameters 为空，或未启用任何附加处置动作时，系统将执行默认拦截处置，即响应拦截页面。IP 封禁：对触发规则的客户端来源 IP 进行持续封禁。对应参数 BlockIp、BlockIpDuration。自定义页面拦截：使用指定的自定义页面内容响应请求。对应参数 ReturnCustomPage、ResponseCode、ErrorPageId。静默：接受客户端请求但不返回。对应参数 Stall。 */
declare interface DenyActionParameters {
  /** 是否对来源 IP 延长封禁。取值有：on：开启；off：关闭。启用后，对触发规则的客户端 IP 持续拦截。当启用该选项时，必须同时指定 BlockIpDuration 参数。注意：该选项不可与 ReturnCustomPage 或 Stall 选项同时启用。 */
  BlockIp?: string;
  /** 当 BlockIP 为 on 时IP 的封禁时长。 */
  BlockIpDuration?: string;
  /** 是否使用自定义页面。取值有：on：开启；off：关闭。启用后，使用自定义页面内容拦截（响应）请求，当启用该选项时，必须同时指定 ResponseCode 和 ErrorPageId 参数。注意：该选项不可与 BlockIp 或 Stall 选项同时启用。 */
  ReturnCustomPage?: string;
  /** 自定义页面的状态码。 */
  ResponseCode?: string;
  /** 自定义页面的PageId。 */
  ErrorPageId?: string;
  /** 是否对请求来源挂起不予处理。取值有：on：开启；off：关闭。启用后，不再响应当前连接会话内请求，且不会主动断开连接。用于爬虫对抗时，消耗客户端连接资源。注意：该选项不可与 BlockIp 或 ReturnCustomPage 选项同时启用。 */
  Stall?: string;
}

/** 配置组版本发布记录详情。 */
declare interface DeployRecord {
  /** 发布版本的详细信息。 */
  ConfigGroupVersionInfos?: ConfigGroupVersionInfo[];
  /** 发布时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  DeployTime?: string;
  /** 发布状态，取值有： deploying ：发布中；failure ：发布失败；success： 发布成功。 */
  Status?: string;
  /** 发布结果信息。 */
  Message?: string;
  /** 发布记录 ID。 */
  RecordId?: string;
  /** 变更说明。 */
  Description?: string;
}

/** 域名配置信息 */
declare interface DetailHost {
  /** 站点ID。 */
  ZoneId?: string;
  /** 加速服务状态，取值为： process：部署中； online：已启动； offline：已关闭。 */
  Status?: string;
  /** 域名。 */
  Host?: string;
  /** 站点名称。 */
  ZoneName?: string;
  /** 分配的Cname域名 */
  Cname?: string;
  /** 资源ID。 */
  Id?: string;
  /** 实例ID。 */
  InstanceId?: string;
  /** 锁状态。 */
  Lock?: number;
  /** 域名状态类型。 */
  Mode?: number;
  /** 域名加速地域，取值有： global：全球； mainland：中国大陆； overseas：境外区域。 */
  Area?: string;
  /** 加速类型配置项。 */
  AccelerateType?: AccelerateType | null;
  /** Https配置项。 */
  Https?: Https | null;
  /** 缓存配置项。 */
  CacheConfig?: CacheConfig | null;
  /** 源站配置项。 */
  Origin?: Origin | null;
  /** 安全类型。 */
  SecurityType?: SecurityType | null;
  /** 缓存键配置项。 */
  CacheKey?: CacheKey | null;
  /** 智能压缩配置项。 */
  Compression?: Compression | null;
  /** Waf防护配置项。 */
  Waf?: Waf | null;
  /** CC防护配置项。 */
  CC?: CC | null;
  /** DDoS防护配置。 */
  DDoS?: DDoS | null;
  /** 智能路由配置项。 */
  SmartRouting?: SmartRouting | null;
  /** Ipv6访问配置项。 */
  Ipv6?: Ipv6 | null;
  /** 回源时是否携带客户端IP所属地域信息的配置。 */
  ClientIpCountry?: ClientIpCountry | null;
}

/** 检测长度限制配置条件。 */
declare interface DetectLengthLimitCondition {
  /** 匹配条件的参数名称，取值有：body_depth：请求正文包部分的检测深度。 */
  Name: string;
  /** 匹配条件的参数值，取值与 Name 成对使用。当 Name 值为 body_depth 时， Values 只支持传入单个值，取值有：10KB；64KB；128KB。 */
  Values: string[];
}

/** 检测长度限制 */
declare interface DetectLengthLimitConfig {
  /** 检测长度限制的规则列表。 */
  DetectLengthLimitRules: DetectLengthLimitRule[];
}

/** 检测长度限制规则详情 */
declare interface DetectLengthLimitRule {
  /** 规则Id。仅出参使用。 */
  RuleId: number;
  /** 规则名称。仅出参使用。 */
  RuleName: string;
  /** 规则描述，仅出参使用。 */
  Description: string;
  /** 规则配置条件。仅出参使用。 */
  Conditions: DetectLengthLimitCondition[];
  /** 处置方式，取值有：skip：当请求正文数据超过 Conditions 出参中 body_depth 设置的检测深度时，跳过所有请求正文内容的检测；scan：仅检测 Conditions 出参中 body_depth 设置的检测深度，对超出部分的请求正文内容直接截断处理，超出部分的请求正文不会经过安全检测。仅出参使用。 */
  Action: string;
}

/** 客户端设备配置 */
declare interface DeviceProfile {
  /** 客户端设备类型。取值有：iOS；Android；WebView；WeChatMiniProgram。 */
  ClientType: string;
  /** 高风险请求的最低风险分数。分数大于等于该值时，判定为高风险。取值范围：[2, 99]默认值：50 */
  HighRiskMinScore?: number;
  /** 高风险请求的处置方式。SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Redirect：重定向；Challenge：挑战。默认值为 Monitor。 */
  HighRiskRequestAction?: SecurityAction;
  /** 中风险请求的最低风险分数。分数大于等于该值且小于 HighRiskMinScore 时，判定为中风险；低于该值时，判定为低风险。取值范围：[1, 98]默认值：15 */
  MediumRiskMinScore?: number;
  /** 中风险请求的处置方式。SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Redirect：重定向；Challenge：挑战。默认值为 Monitor。 */
  MediumRiskRequestAction?: SecurityAction;
}

/** 最新IP白名单列表相比于当前IP白名单列表的区别 */
declare interface DiffIPWhitelist {
  /** 最新IP白名单列表。 */
  LatestIPWhitelist: IPWhitelist;
  /** 最新IP白名单列表相比于当前IP白名单列表，新增部分。 */
  AddedIPWhitelist: IPWhitelist;
  /** 最新IP白名单列表相比于当前IP白名单列表，删减部分。 */
  RemovedIPWhitelist: IPWhitelist;
  /** 最新IP白名单列表相比于当前IP白名单列表，不变部分。 */
  NoChangeIPWhitelist: IPWhitelist;
}

/** DNS 记录 */
declare interface DnsRecord {
  /** 站点 ID。注意：ZoneId 仅做出参使用，在 ModifyDnsRecords 不可作为入参使用，如有传此参数，会忽略。 */
  ZoneId?: string;
  /** DNS 记录 ID。 */
  RecordId?: string;
  /** DNS 记录名。 */
  Name?: string;
  /** DNS 记录类型，取值有：A：将域名指向一个外网 IPv4 地址，如 8.8.8.8；AAAA：将域名指向一个外网 IPv6 地址；MX：用于邮箱服务器。存在多条 MX 记录时，优先级越低越优先；CNAME：将域名指向另一个域名，再由该域名解析出最终 IP 地址；TXT：对域名进行标识和说明，常用于域名验证和 SPF 记录（反垃圾邮件）；NS：如果需要将子域名交给其他 DNS 服务商解析，则需要添加 NS 记录。根域名无法添加 NS 记录；CAA：指定可为本站点颁发证书的 CA；SRV：标识某台服务器使用了某个服务，常见于微软系统的目录管理。 */
  Type?: string;
  /** DNS 记录解析线路，不指定默认为 Default，表示默认解析线路，代表全部地域生效。解析线路配置仅适用于当 Type（DNS 记录类型）为 A、AAAA、CNAME 时。取值请参考：[解析线路及对应代码枚举](https://cloud.tencent.com/document/product/1552/112542)。 */
  Location?: string;
  /** DNS 记录内容。根据 Type 值填入与之相对应的内容。 */
  Content?: string;
  /** 缓存时间，取值范围 60~86400，数值越小，修改记录各地生效时间越快，单位：秒。 */
  TTL?: number;
  /** DNS 记录权重，取值范围 -1~100，为 -1 时表示不分配权重，为 0 时表示不解析。权重配置仅适用于当 Type（DNS 记录类型）为 A、AAAA、CNAME 时。 */
  Weight?: number;
  /** MX 记录优先级，取值范围 0~50，数值越小越优先。 */
  Priority?: number;
  /** DNS 记录解析状态，取值有：enable：已生效；disable：已停用。注意：Status 仅做出参使用，在 ModifyDnsRecords 不可作为入参使用，如有传此参数，会忽略。 */
  Status?: string;
  /** 创建时间。注意：CreatedOn 仅做出参使用，在 ModifyDnsRecords 不可作为入参使用，如有传此参数，会忽略。 */
  CreatedOn?: string;
  /** 修改时间。注意：ModifiedOn 仅做出参使用，在 ModifyDnsRecords 不可作为入参使用，如有传此参数，会忽略。 */
  ModifiedOn?: string;
}

/** 站点 CNAME 模式接入验证归属权或域名申请免费证书时，使用 DNS 解析验证时所需的信息。 */
declare interface DnsVerification {
  /** 主机记录。 */
  Subdomain?: string;
  /** 记录类型。 */
  RecordType?: string;
  /** 记录值。 */
  RecordValue?: string;
}

/** 域名的独立 DDoS 防护信息。 */
declare interface DomainDDoSProtection {
  /** 域名。 */
  Domain: string;
  /** 域名的独立 DDoS 开关，取值为： on：已开启； off：已关闭。 */
  Switch: string;
}

/** 拦截页面的总体配置，用于配置各个模块的拦截后行为。 */
declare interface DropPageConfig {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** Waf(托管规则)模块的拦截页面配置。如果为null，默认使用历史配置。 */
  WafDropPageDetail?: DropPageDetail;
  /** 自定义页面的拦截页面配置。如果为null，默认使用历史配置。 */
  AclDropPageDetail?: DropPageDetail;
}

/** 拦截页面的配置信息 */
declare interface DropPageDetail {
  /** 拦截页面的唯一 Id。系统默认包含一个自带拦截页面，Id 值为0。该 Id 可通过创建拦截页面接口进行上传获取。如传入0，代表使用系统默认拦截页面。该参数已废弃。 */
  PageId: number;
  /** 拦截页面的 HTTP 状态码。状态码取值：100～600，不支持 3xx 状态码。托管规则拦截页面默认：566，安全防护（除托管规则外）拦截页面默认：567. */
  StatusCode: number;
  /** 页面文件名或 url。 */
  Name: string;
  /** 页面的类型，取值有：page：指定页面。 */
  Type: string;
  /** 自定义响应 Id。该 Id 可通过查询自定义错误页列表接口获取。默认值为default，使用系统默认页面。Type 类型是 page 时必填，且不能为空。 */
  CustomResponseId?: string;
}

/** 安全实例状态。 */
declare interface EntityStatus {
  /** 实例名，现在只有子域名。 */
  Entity?: string;
  /** 实例配置下发状态，取值有：online：配置已生效；fail：配置失败； process：配置下发中。 */
  Status?: string;
  /** 实例配置下发信息提示。 */
  Message?: string;
}

/** 环境信息。 */
declare interface EnvInfo {
  /** 环境 ID。 */
  EnvId?: string;
  /** 环境类型，取值有：production: 生产环境；staging: 测试环境。 */
  EnvType?: string;
  /** 环境状态，取值有：creating：创建中；running：稳定运行中，可进行版本变更；version_deploying：版本部署中，不能进行新的变更。 */
  Status?: string;
  /** 当前环境的配置生效范围：当 EnvType 取值为 production 时，该参数值为 ["ALL"]，代表全网生效；当 EnvType 取值为 staging 时，会返回测试节点 IP，可用于绑定 host 测试。 */
  Scope?: string[];
  /** 当前环境中各配置组实际生效的版本，根据 Status 的取值有以下两种情况：当 Status 取值为 version_deploying 时，本字段返回的值为执行变更动作之前生效的版本，即新版本部署期间，实际生效的版本为执行变更动作之前的版本；当 Status 取值为 running 时，本字段返回的值即为当前实际生效的版本。 */
  CurrentConfigGroupVersionInfos?: ConfigGroupVersionInfo[];
  /** 创建时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  CreateTime?: string;
  /** 更新时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  UpdateTime?: string;
}

/** 自定义错误页面。 */
declare interface ErrorPage {
  /** 状态码。支持范围为 400、403、404、405、414、416、451、500、501、502、503、504。 */
  StatusCode: number;
  /** 重定向 URL，需要为完整跳转路径，如 https://www.test.com/error.html。 */
  RedirectURL: string;
}

/** 自定义错误页面配置参数。 */
declare interface ErrorPageParameters {
  /** 自定义错误页面配置列表。 */
  ErrorPageParams?: ErrorPage[] | null;
}

/** 自定义错误页面被引用的来源 */
declare interface ErrorPageReference {
  /** 引用的业务 ID，如自定义拦截规则 ID。 */
  BusinessId?: string;
}

/** 例外规则，用于配置需要跳过特定场景的规则 */
declare interface ExceptConfig {
  /** 配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 例外规则详情。如果为null，默认使用历史配置。 */
  ExceptUserRules?: ExceptUserRule[];
}

/** 例外规则的配置，包含生效的条件，生效的范围。 */
declare interface ExceptUserRule {
  /** 规则名称，不可使用中文。 */
  RuleName: string;
  /** 规则的处置方式，当前仅支持skip：跳过全部托管规则。 */
  Action: string;
  /** 规则生效状态，取值有：on：生效；off：失效。 */
  RuleStatus: string;
  /** 规则ID。仅出参使用。默认由底层生成。 */
  RuleID?: number;
  /** 更新时间，如果为null，默认由底层按当前时间生成。 */
  UpdateTime?: string;
  /** 匹配条件。 */
  ExceptUserRuleConditions?: ExceptUserRuleCondition[];
  /** 规则生效的范围。 */
  ExceptUserRuleScope?: ExceptUserRuleScope;
  /** 优先级，取值范围0-100。如果为null，默认由底层设置为0。 */
  RulePriority?: number;
}

/** 例外规则生效的具体条件。 */
declare interface ExceptUserRuleCondition {
  /** 匹配项，取值有：host：请求域名；sip：客户端IP；ua：User-Agent；cookie：会话 Cookie；cgi：CGI 脚本；xff：XFF 扩展头部；url：请求 URL；accept：请求内容类型；method：请求方式；header：请求头部；sip_proto：网络层协议。 */
  MatchFrom?: string;
  /** 匹配项的参数。仅当 MatchFrom 为 header 时，可以使用本参数，值可填入 header 的 key 作为参数。 */
  MatchParam?: string;
  /** 匹配操作符，取值有：equal：字符串等于；not_equal：数值不等于；include：字符包含；not_include：字符不包含；match：ip匹配；not_match：ip不匹配；include_area：地域包含；is_empty：存在字段但值为空；not_exists：不存在关键字段；regexp：正则匹配；len_gt：数值大于；len_lt：数值小于；len_eq：数值等于；match_prefix：前缀匹配；match_suffix：后缀匹配；wildcard：通配符。 */
  Operator?: string;
  /** 匹配值。 */
  MatchContent?: string;
}

/** 例外规则的生效范围。 */
declare interface ExceptUserRuleScope {
  /** 例外规则类型。其中complete模式代表全量数据进行例外，partial模式代表可选择指定模块指定字段进行例外，该字段取值有：complete：完全跳过模式；partial：部分跳过模式。 */
  Type?: string;
  /** 生效的模块，该字段取值有：waf：托管规则；rate：速率限制；acl：自定义规则；cc：cc攻击防护；bot：Bot防护。 */
  Modules?: string[];
  /** 跳过部分规则ID的例外规则详情。如果为null，默认使用历史配置。 */
  PartialModules?: PartialModule[];
  /** 跳过具体字段不去扫描的例外规则详情。如果为null，默认使用历史配置。 */
  SkipConditions?: SkipCondition[];
}

/** Web安全的例外规则 */
declare interface ExceptionRule {
  /** 例外规则的 ID。通过规则 ID 可支持不同的规则配置操作： 增加新规则：ID 为空或不指定 ID 参数； 修改已有规则：指定需要更新/修改的规则 ID； 删除已有规则：ExceptionRules 参数中，Rules 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** 例外规则的名称。 */
  Name?: string;
  /** 例外规则的具体内容，需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** 例外规则执行选项，取值有：WebSecurityModules: 指定例外规则的安全防护模块，需配合 WebSecurityModulesForException 使用；WebSecuritySubmodules: 指定例外规则的安全防护子模块，需配合 WebSecuritySubmodulesForException 使用；ManagedRules：指定例外规则的具体托管规则，需配合 ManagedRulesForException 使用；ManagedRuleGroups：指定例外规则的托管规则组，需配合 ManagedRuleGroupsForException 使用。 */
  SkipScope?: string;
  /** 跳过请求的具体类型，取值有：SkipOnAllRequestFields: 跳过所有请求；SkipOnSpecifiedRequestFields: 跳过指定请求字段。仅当 SkipScope 为 ManagedRules 或 ManagedRuleGroups 时有效。 */
  SkipOption?: string;
  /** 指定例外规则的安全防护模块，仅当 SkipScope 为 WebSecurityModules 时有效，取值有：websec-mod-managed-rules：托管规则；websec-mod-rate-limiting：速率限制；websec-mod-custom-rules：自定义规则；websec-mod-adaptive-control：自适应频控、智能客户端过滤、慢速攻击防护、流量盗刷防护；websec-mod-bot：Bot管理。 */
  WebSecurityModulesForException?: string[];
  /** 指定例外规则的安全防护子模块，仅当 SkipScope 为 WebSecuritySubmodules 时有效。枚举值：websec-mod-managed-rules/semantic-analysis： 托管规则-深度分析websec-mod-managed-rules/managed-rule-groups： 托管规则-规则集websec-mod-managed-rules/frequent-scanning-protection： 托管规则-高频扫描防护websec-mod-rate-limiting-rules： 速率限制规则websec-mod-custom-rules： 自定义规则websec-mod-http-ddos-protection/adaptive-frequency-control： HTTP DDoS 防护-自适应频控websec-mod-http-ddos-protection/client-filtering： HTTP DDoS 防护-智能客户端过滤websec-mod-http-ddos-protection/bandwidth-abuse-defense： HTTP DDoS 防护-流量盗刷防护websec-mod-bot-management/basic-feature： 高级 Bot 管理-基础特征管理websec-mod-bot-management/ip-reputation： 高级 Bot 管理-客户端画像分析websec-mod-bot-management/bot-intelligence： 高级 Bot 管理-智能 Bot 分析websec-mod-bot-management/custom-rules： 高级 Bot 管理-自定义规则websec-mod-bot-management/browser-impersonation-detection： 高级 Bot 管理-主动特征识别websec-mod-bot-management/client-attestation-rules： 高级 Bot 管理-客户端认证websec-mod-bot-management-lite/ai-crawler-detection： 基础 Bot 管理-AI 爬虫处置websec-mod-bot-management-lite/captcha-page-challenge： 基础 Bot 管理-人机校验页 */
  WebSecuritySubmodulesForException?: string[];
  /** 指定例外规则的具体托管规则，仅当 SkipScope 为 ManagedRules 时有效。 */
  ManagedRulesForException?: string[];
  /** 指定例外规则的托管规则组，仅当 SkipScope 为 ManagedRuleGroups 时有效。 */
  ManagedRuleGroupsForException?: string[];
  /** 指定例外规则跳过指定请求字段的具体配置，仅当 SkipScope 为 ManagedRules 或 ManagedRuleGroups 并且 SkipOption 为 SkipOnSpecifiedRequestFields 时有效。 */
  RequestFieldsForException?: RequestFieldsForException[];
  /** 例外规则是否开启。取值有：on：开启off：关闭 */
  Enabled?: string;
}

/** Web安全的例外规则 */
declare interface ExceptionRules {
  /** 例外规则的定义列表。使用 ModifySecurityPolicy 修改 Web 防护配置时: 若未指定 Rules 参数，或 Rules 参数长度为零：清空所有例外规则配置。若 SecurityPolicy 参数中，未指定 ExceptionRules 参数值：保持已有例外规则配置，不做修改。 */
  Rules?: ExceptionRule[];
}

/** 失败原因 */
declare interface FailReason {
  /** 失败原因。 */
  Reason: string;
  /** 处理失败的资源列表。 */
  Targets: string[];
}

/** 站点归属权校验——文件校验信息。 */
declare interface FileAscriptionInfo {
  /** 文件校验目录。 */
  IdentifyPath: string;
  /** 文件校验内容。 */
  IdentifyContent: string;
}

/** 站点 CNAME 模式接入验证归属权或域名申请免费证书时，使用 HTTP 访问验证文件时所需的信息。 */
declare interface FileVerification {
  /** EdgeOne 后台服务器将通过 http://{Host}{URL Path} 的格式（例如 http://www.example.com/.well-known/teo-verification/z12h416twn.txt）获取文件验证信息。其中，本字段为您需要创建的 URL Path 部分，Host 为当前加速域名。 */
  Path?: string;
  /** 验证文件的内容。该字段的内容需要您填写至 Path 字段返回的 txt 文件中。 */
  Content?: string;
}

/** 描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等。若存在多个Filter时，Filter间的关系为逻辑与（AND）关系。若同一个Filter存在多个Values，同一Filter下Values间的关系为逻辑或（OR）关系。 */
declare interface Filter {
  /** 需要过滤的字段。 */
  Name: string;
  /** 字段的过滤值。 */
  Values: string[];
}

/** 慢速攻击的首段包配置。 */
declare interface FirstPartConfig {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 首段包的统计时长，单位是秒，即期望首段包的统计时长是多少，默认5秒。 */
  StatTime?: number;
}

/** 统计曲线数据项 */
declare interface FloatTimingDataItem {
  /** 返回数据对应时间点，采用 unix 秒级时间戳。 */
  Timestamp?: number;
  /** 具体数值。 */
  Value?: number;
}

/** 时序类型详细数据 */
declare interface FloatTimingTypeValue {
  /** 数据和。 */
  Sum?: number;
  /** 最大值。 */
  Max?: number;
  /** 平均值。 */
  Avg?: number;
  /** 指标名。 */
  MetricName?: string;
  /** 详细数据。 */
  Detail?: FloatTimingDataItem[];
}

/** 缓存遵循源站配置。 */
declare interface FollowOrigin {
  /** 遵循源站配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 源站未返回 Cache-Control 头时，缓存/不缓存开关。当 Switch 为 on 时，此字段必填，当 Switch 为 off 时，无需填写此字段，若填写则不生效。取值有：on：缓存；off：不缓存。 */
  DefaultCache?: string;
  /** 源站未返回 Cache-Control 头时，使用/不使用默认缓存策略开关。当 DefaultCache 为 on 时，此字段必填，否则此字段不生效；当 DefaultCacheTime 不为 0 时，此字段必须为 off。取值有：on：使用默认缓存策略；off：不使用默认缓存策略。 */
  DefaultCacheStrategy?: string;
  /** 源站未返回 Cache-Control 头时，表示默认的缓存时间，单位为秒，取值：0-315360000。当 DefaultCache 为 on 时，此字段必填，否则此字段不生效；当 DefaultCacheStrategy 为 on 时， 此字段必须为 0。 */
  DefaultCacheTime?: number;
}

/** 访问协议强制 HTTPS 跳转配置。 */
declare interface ForceRedirect {
  /** 访问强制跳转配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 重定向状态码，取值有：301：301跳转；302：302跳转。 */
  RedirectStatusCode?: number;
}

/** 访问协议强制 HTTPS 跳转配置。 */
declare interface ForceRedirectHTTPSParameters {
  /** 访问强制跳转配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 重定向状态码。当 Switch 为 on 时，此字段必填，否则此字段不生效。取值有：301：301跳转；302：302跳转。 */
  RedirectStatusCode?: number;
}

/** 高频扫描防护配置选项，当某一访客的请求频繁命中「配置为拦截」的托管规则时，在一段时间内封禁该访客所有请求。 */
declare interface FrequentScanningProtection {
  /** 高频扫描防护规则是否开启。取值有：on：开启，高频扫描防护规则生效；off：关闭，高频扫描防护规则不生效。 */
  Enabled?: string;
  /** 高频扫描防护的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 高频扫描防护的处置动作。 当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值支持：Deny：拦截，响应拦截页面；Monitor：观察，不处理请求记录安全事件到日志中；JSChallenge：JavaScript 挑战，响应 JavaScript 挑战页面。 */
  Action?: SecurityAction;
  /** 请求统计的匹配方式，当 Enabled 为 on 时，此字段必填。取值有：http.request.xff_header_ip：客户端 IP（优先匹配 XFF 头部）；http.request.ip：客户端 IP。 */
  CountBy?: string;
  /** 此参数指定高频扫描防护的阈值，即在 CountingPeriod 所设置时间范围内命中「配置为拦截」的托管规则时的累计拦截次数，取值范围 1 ~ 4294967294，例如 100，当超过此统计值时，后续请求将触发 Action 所设置的处置动作。当 Enabled 为 on 时，此字段必填。 */
  BlockThreshold?: number;
  /** 此参数指定高频扫描防护所统计的时间窗口，即命中「配置为拦截」的托管规则的请求的统计时间窗口，取值 5 ~ 1800，单位仅支持秒（s），例如 5s。 当 Enabled 为 on 时，此字段必填。 */
  CountingPeriod?: string;
  /** 此参数指定高频扫描防护 Action 参数所设置处置动作的持续时长，取值范围 60 ~ 86400，单位仅支持秒（s），例如 60s。当 Enabled 为 on 时，此字段必填。 */
  ActionDuration?: string;
}

/** 边缘函数详情 */
declare interface Function {
  /** 函数 ID。 */
  FunctionId?: string;
  /** 站点 ID。 */
  ZoneId?: string;
  /** 函数名字。 */
  Name?: string;
  /** 函数描述。 */
  Remark?: string;
  /** 函数内容。 */
  Content?: string;
  /** 函数默认域名。 */
  Domain?: string;
  /** 边缘函数默认域名因合规问题产生的地区访问限制列表。 */
  DomainComplianceRestrictions?: ComplianceRestriction[];
  /** 创建时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  CreateTime?: string;
  /** 修改时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  UpdateTime?: string;
}

/** 边缘函数组件绑定配置，用于建立边缘函数与组件（如 KV 命名空间）的关联关系。通过绑定配置，边缘函数代码可在运行时通过指定的变量名访问绑定的资源。 */
declare interface FunctionComponentBinding {
  /** 绑定的组件类型。取值有：kv_namespace：KV 命名空间。 */
  Type: string;
  /** 用于绑定的变量名。限制 1-50 个字符，允许的字符为字母、数字和下划线，其中数字不能在开头。在边缘函数代码中通过该变量名访问绑定的组件。根据 Type 的取值不同，使用方式如下：当 Type 为 kv_namespace 时：在代码中可通过该变量名访问 KV 命名空间，例如设置为 "MY_KV" 时，可通过 MY_KV.get("key") 进行读写操作。 */
  VariableName: string;
  /** KV 命名空间配置参数。用于指定绑定的 KV 命名空间详情。当 Type 为 kv_namespace 时，此字段必填。 */
  KVNamespaceParameters?: KVNamespaceParameters | null;
}

/** 边缘函数环境变量 */
declare interface FunctionEnvironmentVariable {
  /** 变量的名称，限制只能包含大小写字母、数字，特殊字符仅支持 @ . - _ ，最大 64 个字节，不支持重复。 */
  Key: string;
  /** 变量的值，限制最大 5000 字节，默认值为空。 */
  Value?: string;
  /** 变量的类型，取值有：string：字符串类型；json：json 对象类型。secret：密钥类型。默认值为：string。 */
  Type?: string;
}

/** 地区策略配置。 */
declare interface FunctionRegionSelection {
  /** 函数 ID 。 */
  FunctionId: string;
  /** 国家/地区列表。示例值：CN：中国，CN.GD：中国广东。取值请参考：[国家/地区及对应代码枚举](https://cloud.tencent.com/document/product/1552/112542)。 */
  Regions: string[];
}

/** 边缘函数副本。 */
declare interface FunctionReplica {
  /** 函数 ID。 */
  FunctionId?: string;
  /** 边缘函数副本名称。 */
  ReplicaName?: string;
  /** 边缘函数副本内容。格式为 JavaScript 代码。 */
  Content?: string;
  /** 边缘函数副本描述。 */
  Remark?: string;
  /** 边缘函数副本创建时间。 */
  CreatedOn?: string;
  /** 边缘函数副本更新时间。 */
  ModifiedOn?: string;
}

/** 边缘函数触发规则。 */
declare interface FunctionRule {
  /** 规则ID。 */
  RuleId?: string;
  /** 规则条件列表，列表项之间为或关系。 */
  FunctionRuleConditions?: FunctionRuleCondition[];
  /** 函数选择配置类型： direct：直接指定执行函数； weight：基于权重比选择函数； region：基于客户端 IP 的国家/地区选择函数。 */
  TriggerType?: string;
  /** 指定执行的函数 ID。当 TriggerType 为 direct 时有效。 */
  FunctionId?: string;
  /** 指定执行的函数名称。 */
  FunctionName?: string;
  /** 基于客户端 IP 国家/地区的函数选择配置。 */
  RegionMappingSelections?: FunctionRegionSelection[];
  /** 基于权重的函数选择配置。 */
  WeightedSelections?: FunctionWeightedSelection[];
  /** 函数触发规则优先级，数值越大，优先级越高。 */
  Priority?: number;
  /** 规则描述。 */
  Remark?: string;
  /** 创建时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  CreateTime?: string;
  /** 更新时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  UpdateTime?: string;
}

/** 边缘函数触发规则条件。 */
declare interface FunctionRuleCondition {
  /** 边缘函数触发规则条件，该列表内所有项全部满足即判断该条件满足。 */
  RuleConditions: RuleCondition[];
}

/** 权重策略配置。 */
declare interface FunctionWeightedSelection {
  /** 函数 ID 。 */
  FunctionId: string;
  /** 选中权重。取值范围0-100，所有的权重之和需要为100。选中概率计算方式为：weight/100。例如设置了两个函数 A 和 B ，其中 A 的权重为30，那么 B 的权重必须为70，最终选中 A 的概率为30%，选中 B 的概率为70%。 */
  Weight: number;
}

/** 多通道安全网关可用地域 */
declare interface GatewayRegion {
  /** 地域 ID 。 */
  RegionId?: string;
  /** 中文地域名称。 */
  CNName?: string;
  /** 英文地域名称。 */
  ENName?: string;
}

/** Grpc配置项 */
declare interface Grpc {
  /** 是否开启 Grpc 配置，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** gRPC 配置项。 */
declare interface GrpcParameters {
  /** gRPC 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** HSTS 配置参数。 */
declare interface HSTSParameters {
  /** HSTS 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 缓存 HSTS 头部时间，单位为秒，取值：1-31536000。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Timeout?: number;
  /** 是否允许其他子域名继承相同的 HSTS 头部，取值有：on：允许其他子域名继承相同的 HSTS 头部；off：不允许其他子域名继承相同的 HSTS 头部。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  IncludeSubDomains?: string;
  /** 是否允许浏览器预加载 HSTS 头部，取值有：on：允许浏览器预加载 HSTS 头部；off：不允许浏览器预加载 HSTS 头部。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Preload?: string;
}

/** HTTP2 接入配置参数。 */
declare interface HTTP2Parameters {
  /** HTTP2 接入配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** HTTP 应答配置参数。 */
declare interface HTTPResponseParameters {
  /** 响应状态码。支持 2XX、4XX、5XX，不包括 499、514、101、301、302、303、509、520-599。 */
  StatusCode?: number;
  /** 响应页面 ID。 */
  ResponsePage?: string;
}

/** 七层回源超时配置。 */
declare interface HTTPUpstreamTimeoutParameters {
  /** HTTP 应答超时时间。取值范围：[5, 600]单位：秒默认值：15节点把请求发给源站后开始计时，在设定时间内没有收到源站返回的任何数据即判定超时；开始收到响应后，相邻两次收到数据的间隔超过设定值同样判定超时。节点向源站上传请求体时，相邻两次发送数据的间隔也受该值限制。该值不限制整个响应的总耗时，只要源站持续返回数据，大文件下载不会因此中断。注意：该参数未设置时出参不返回。 */
  ResponseTimeout?: number;
  /** 回源 TCP 建连超时时间。取值范围：[5, 120]单位：秒默认值：5节点向源站发起 TCP 连接后，如果源站在设定时间内没有完成应答，判定本次建连超时。该值只约束 TCP 建连本身；连接建立后等待源站响应的时间由 ResponseTimeout 控制。注意：该参数未设置时出参不返回。 */
  TCPConnectTimeout?: number;
  /** 回源长连接空闲超时时间。取值范围：[5, 600]单位：秒回源请求完成后，节点与源站之间的连接放回连接池进入空闲状态，如果在设定时间内没有新的回源请求复用这条连接，节点主动关闭连接。该参数只作用于直接连接源站的节点，EdgeOne 节点之间的内部连接不受影响；该参数只对 HTTP/1.x 连接生效，HTTP/2 与 HTTP/3（QUIC）连接不受影响。建议该值小于源站的长连接超时时间（例如 Nginx 的 keepalive_timeout 默认为 75 秒），否则节点可能复用一条已被源站关闭的连接，导致回源失败或重试。注意：该参数未设置时出参不返回。 */
  KeepaliveTimeout?: number;
}

/** 刷新预热附带的头部信息 */
declare interface Header {
  /** HTTP头部名称。 */
  Name: string;
  /** HTTP头部值。 */
  Value: string;
}

/** HTTP 头部设置规则。 */
declare interface HeaderAction {
  /** HTTP 头部设置方式。取值有：set：设置。变更指定头部参数的取值为设置后的值；del：删除。删除指定的头部参数；add：增加。增加指定的头部参数。 */
  Action: string;
  /** HTTP 头部名称。 */
  Name: string;
  /** HTTP 头部值。当 Action 取值为 set 或者 add 时，该参数必填；当 Action 取值为 del 时，该参数无需填写。 */
  Value?: string;
}

/** 负载均衡实例健康检查策略。 */
declare interface HealthChecker {
  /** 健康检查策略，取值有：HTTP；HTTPS；TCP；UDP；ICMP Ping；NoCheck。注意：NoCheck 表示不启用健康检查策略。 */
  Type: string;
  /** 检查端口。当 Type=HTTP 或 Type=HTTPS 或 Type=TCP 或 Type=UDP 时为必填。 */
  Port?: number;
  /** 检查频率，表示多久发起一次健康检查任务，单位为秒。可配置 10-600 秒。 */
  Interval?: number;
  /** 每一次健康检查的超时时间，若健康检查消耗时间大于此值，则检查结果判定为“不健康”， 单位为秒，默认值为 5s，取值必须小于 Interval。 */
  Timeout?: number;
  /** 健康阈值，表示连续几次健康检查结果为"健康"，则判断源站为"健康"，单位为次，默认 3 次，最小取值 1 次。 */
  HealthThreshold?: number;
  /** 不健康阈值，表示连续几次健康检查结果为"不健康"，则判断源站为"不健康"，单位为次，默认 2 次。 */
  CriticalThreshold?: number;
  /** 该参数仅当 Type=HTTP 或 Type=HTTPS 时有效，表示探测路径，需要填写完整的 host/path，不包含协议部分，例如：www.example.com/test。 */
  Path?: string;
  /** 探测请求 Host Header 策略，仅当 Type=HTTP 或 Type=HTTPS ，且实例类型为 HTTP 专用型（V2）时生效。取值有：FollowCheckURL：遵循探测 URL 指定的 Host，即 HealthChecker.Path 字段中的 Host 部分将作为探测的 Host 地址；FollowOriginGroup：遵循源站组配置的回源 Host Header，即探测时使用本次探测源站所在源站组的 OriginGroup.HostHeader 字段值作为探测 Host 地址，若该源站组未配置 HostHeader，则使用 HealthChecker.Path 字段中的 Host 部分作为探测的 Host 地址；FollowOrigin：遵循源站地址，即探测时使用本次探测源站所在源站组中对应源站记录的 OriginGroup.Records[N].Record 字段值（即源站本身地址）作为探测的 Host 地址。默认为 FollowCheckURL。 */
  HostHeaderPolicy?: string;
  /** 该参数仅当 Type=HTTP 或 Type=HTTPS 时有效，表示请求方法，取值有：GET；HEAD。 */
  Method?: string;
  /** 该参数仅当 Type=HTTP 或 Type=HTTPS 时有效，表示探测节点向源站发起健康检查时，响应哪些状态码可用于认定探测结果为健康。 */
  ExpectedCodes?: string[];
  /** 该参数仅当 Type=HTTP 或 Type=HTTPS 时有效，表示探测请求携带的自定义 HTTP 请求头，至多可配置 10 个。 */
  Headers?: CustomizedHeader[];
  /** 该参数仅当 Type=HTTP 或 Type=HTTPS 时有效，表示是否启用遵循 301/302 重定向。启用后，301/302 默认为"健康"的状态码，默认跳转 3 次。 */
  FollowRedirect?: string;
  /** 该参数仅当 Type=UDP 时有效，表示健康检查发送的内容。只允许 ASCII 可见字符，最大长度限制 500 个字符。 */
  SendContext?: string;
  /** 该参数仅当 Type=UDP 时有效，表示健康检查期望源站返回结果。只允许 ASCII 可见字符，最大长度限制 500 个字符。 */
  RecvContext?: string;
  /** 健康检查探测集群。指定本负载均衡实例发起健康探测的集群区域范围，探测集群地区分布详见健康检查策略介绍，仅 HTTP 专用型（V2）版本负载均衡实例支持设置。取值有：global：由全球所有区域的探测集群发起探测，包括中国大陆区域以及非中国大陆区域，各个区域的集群独立维护各自的探测结果；mainland_china：仅由中国大陆区域的探测集群发起探测，当前中国大陆区域共用一个探测集群，探测结果由中国大陆区域的探测集群维护，其他区域跟随中国大陆区域的集群的探测结果；overseas：仅由非中国大陆区域的探测集群发起探测，当前非中国大陆区域包含多个地区的探测集群，探测结果由各个地区的探测集群独立维护，中国大陆区域的探测结果由所有其他地区的探测集群的探测结果汇总生成。默认为 global。 */
  ProbeCluster?: string;
}

/** https 服务端证书配置 */
declare interface HostCertInfo {
  /** 服务器证书 ID。 */
  CertId: string | null;
  /** 证书备注名。 */
  Alias?: string | null;
  /** 证书类型，取值有：default：默认证书；upload：用户上传；managed：腾讯云托管。 */
  Type?: string | null;
  /** 证书过期时间。 */
  ExpireTime?: string | null;
  /** 证书部署时间。 */
  DeployTime?: string | null;
  /** 签名算法。 */
  SignAlgo?: string | null;
  /** 证书状态，取值有：deployed：已部署；processing：部署中；applying：申请中；failed：申请失败；issued：绑定失败。 */
  Status?: string | null;
}

/** Host Header 重写配置参数。 */
declare interface HostHeaderParameters {
  /** 执行动作，取值有：followOrigin：跟随源站域名；custom：自定义。 */
  Action?: string;
  /** Host Header 重写，需要填写完整域名。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  ServerName?: string;
}

/** 访问 URL 重定向 HostName 配置参数。 */
declare interface HostName {
  /** 目标 HostName 配置，取值有：follow：跟随请求；custom：自定义。 */
  Action?: string;
  /** 目标 HostName 自定义取值，最大长度 1024。注意：当 Action 为 custom 时，此字段必填；当 Action 为 follow 时，此字段不生效。 */
  Value?: string;
}

/** 域名级策略。 */
declare interface HostPolicy {
  /** 站点级策略，针对站点下所有域名生效的策略，详情见 站点级策略。 */
  Host?: string;
  /** 当前域名使用的策略类型。取值有：ZoneDefault：使用站点级策略，即 ZoneDefaultPolicy 中定义的策略配置。Custom：使用域名级策略。使用该选项时，必须同时配置 Policy 字段，指定详细策略配置。Template：使用策略模板。使用该选项时，必须同时配置 TemplateId 字段，指定当前域名使用的策略模板。 */
  PolicyType?: string;
  /** 可选。当 PolicyType 为 Custom 时，该字段为当前域名的详细策略配置，对当前域名生效。 */
  Policy?: SecurityPolicy;
  /** 可选。当 PolicyType 为 Template 时，该字段用于指定当前域名所使用的策略模板的 Id。 */
  TemplateId?: string;
}

/** 域名证书配置 */
declare interface HostsCertificate {
  /** 域名。 */
  Host?: string | null;
  /** 配置证书的模式，取值有：disable：不配置证书；eofreecert：配置 EdgeOne 免费证书； sslcert：配置 SSL 证书； */
  Mode?: string;
  /** 服务端证书配置。 */
  HostCertInfo?: HostCertInfo[] | null;
  /** 申请类型，取值有：apply：托管EdgeOne；none：不托管EdgeOne。不填，默认取值为none。 */
  ApplyType?: string | null;
}

/** Hsts配置 */
declare interface Hsts {
  /** 是否开启，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** MaxAge 数值。单位为秒，最大值为1天。 */
  MaxAge?: number;
  /** 是否包含子域名，取值有：on：开启；off：关闭。 */
  IncludeSubDomains?: string;
  /** 是否开启预加载，取值有：on：开启；off：关闭。 */
  Preload?: string;
}

/** HTTP DDOS防护配置。 */
declare interface HttpDDoSProtection {
  /** 自适应频控的具体配置。 */
  AdaptiveFrequencyControl?: AdaptiveFrequencyControl;
  /** 智能客户端过滤的具体配置。 */
  ClientFiltering?: ClientFiltering;
  /** 流量防盗刷的具体配置。 */
  BandwidthAbuseDefense?: BandwidthAbuseDefense;
  /** 慢速攻击防护的具体配置。 */
  SlowAttackDefense?: SlowAttackDefense;
}

/** 域名 https 加速配置，默认为关闭状态 */
declare interface Https {
  /** http2 配置开关，取值有：on：开启；off：关闭。 */
  Http2?: string;
  /** OCSP 配置开关，取值有：on：开启；off：关闭。 */
  OcspStapling?: string;
  /** Tls 版本设置，取值有：TLSv1：TLSv1版本；TLSv1.1：TLSv1.1版本；TLSv1.2：TLSv1.2版本；TLSv1.3：TLSv1.3版本。修改时必须开启连续的版本。 */
  TlsVersion?: string[];
  /** HSTS 配置。 */
  Hsts?: Hsts | null;
  /** 证书配置。 */
  CertInfo?: ServerCertInfo[] | null;
  /** 申请类型，取值有：apply：托管EdgeOne；none：不托管EdgeOne。不填，默认取值为none。 */
  ApplyType?: string;
  /** 密码套件，取值有：loose-v2023：提供高兼容性，安全性一般，支持 TLS 1.0-1.3 密码套件；general-v2023：提供较高兼容性，安全性中等，支持 TLS 1.2-1.3 密码套件；strict-v2023：提供高安全性能，禁用所有含不安全隐患的加密套件，支持 TLS 1.2-1.3 密码套件。 */
  CipherSuite?: string;
}

/** 存储定时过期时间和对应 IP。 */
declare interface IPExpireInfo {
  /** 定时过期时间，遵循 ISO 8601 标准的日期和时间格式。例如 "2022-01-01T00:00:00+08:00"。 */
  ExpireTime?: string;
  /** IP 列表。仅支持 IP 及 IP 网段。 */
  IPList?: string[];
}

/** IP 网段组 */
declare interface IPGroup {
  /** IP 组 Id，创建时填 0 即可。 */
  GroupId: number;
  /** IP 组名称。 */
  Name: string;
  /** IP 组内容，仅支持 IP 及 IP 网段。 */
  Content: string[];
  /** IP 组中正在生效的 IP 或网段个数。作为出参时有效，作为入参时无需填写该字段。 */
  IPTotalCount?: number;
  /** IP 定时过期信息。作为入参，用于为指定的 IP 地址或网段配置定时过期时间。作为出参，包含以下两类信息：当前未到期的定时过期信息：尚未触发的过期配置。一周内已到期的定时过期信息：已触发的过期配置。 */
  IPExpireInfo?: IPExpireInfo[];
  /** IP 组被引用的数量。 */
  RefCount?: number;
}

/** 引用 IP 组的安全模块 */
declare interface IPGroupReference {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 实体类型。枚举值：WebSec.ZonePolicy： 站点级防护策略WebSec.HostPolicy： 域名级防护策略WebSec.Template： 策略模板DDoS.L4Proxy： 四层代理 DDoS 防护DDoS.L3Transit： 三层代播 DDoS 防护 */
  EntityType?: string;
  /** 实体标识，根据 EntityType 不同代表不同的含义：WebSec.ZonePolicy：站点 ID；WebSec.HostPolicy：域名；WebSec.Template：模板 ID；DDoS.L4Proxy：实例 ID；DDoS.L3Transit：实例 ID。 */
  EntityId?: string;
  /** 实体标识，根据 EntityType 不同代表不同的含义：WebSec.ZonePolicy：空；WebSec.HostPolicy：空；WebSec.Template：模板名称；DDoS.L4Proxy：空；DDoS.L3Transit：空。 */
  EntityName?: string;
  /** 子实体类型。枚举值：WebSec.ExceptionRule： 防护例外规则WebSec.BasicAccessRule： 基础访问管控WebSec.PreciseMatchRule： 精确匹配规则WebSec.RateLimitRule： 精准速率限制WebSec.BotCustomRule： 高级 Bot 管理 - 自定义规则DDoS.L4Proxy.IpAccessControl： 四层代理 DDoS 防护 - IP 黑白名单DDoS.L3Transit.IpAccessControl： 三层代播 DDoS 防护 - IP 黑白名单 */
  SubEntityType?: string;
  /** 子实体标识，根据 SubEntityType 不同代表不同的含义：WebSec.ExceptionRule：规则 ID；WebSec.BasicAccessRule：规则 ID；WebSec.PreciseMatchRule：规则 ID；WebSec.RateLimitRule：规则 ID；WebSec.BotCustomRule：规则 ID；DDoS.L4Proxy.IpAccessControl：空；DDoS.L3Transit.IpAccessControl：空。EntityType 与 SubEntityType 为对应关系，不同的 EntityType 支持不同的 SubEntityType。WebSec.ZonePolicy，WebSec.HostPolicy 和 WebSec.Template 支持如下 SubEntityType：WebSec.ExceptionRule；WebSec.BasicAccessRule；WebSec.PreciseMatchRule；WebSec.RateLimitRule；WebSec.BotCustomRule。DDoS.L4Proxy 支持如下 SubEntityType：DDoS.L4Proxy.IpAccessControl；DDoS.L3Transit 支持如下 SubEntityType：DDoS.L3Transit.IpAccessControl。 */
  SubEntityId?: string;
  /** 子实体名称，根据 SubEntityType 不同代表不同的含义：WebSec.ExceptionRule：规则名称；WebSec.BasicAccessRule：规则名称；WebSec.PreciseMatchRule：规则名称；WebSec.RateLimitRule：规则名称；WebSec.BotCustomRule：规则名称；DDoS.L4Proxy.IpAccessControl：规则名称，block 表示黑名单，allow 表示白名单；DDoS.L3Transit.IpAccessControl：规则名称，block 表示黑名单，allow 表示白名单。 */
  SubEntityName?: string;
}

/** IP 归属信息查询 */
declare interface IPRegionInfo {
  /** IP 地址，IPV4 或 IPV6。 */
  IP?: string;
  /** IP 是否属于 EdgeOne 节点，取值有：yes：该 IP 属于 EdgeOne 节点；no：该 IP 不属于 EdgeOne 节点。 */
  IsEdgeOneIP?: string;
}

/** IP 情报库（原客户端画像分析）配置。 */
declare interface IPReputation {
  /** IP 情报库（原客户端画像分析）。取值有：on：开启；off：关闭。 */
  Enabled?: string;
  /** IP 情报库（原客户端画像分析）的具体配置内容。 */
  IPReputationGroup?: IPReputationGroup;
}

/** IP 情报库（原客户端画像分析）的具体配置。 */
declare interface IPReputationGroup {
  /** IP 情报库（原客户端画像分析）的执行动作。SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Disabled：未启用，不启用指定规则；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge。 */
  BaseAction?: SecurityAction;
  /** IP 情报库（原客户端画像分析）的具体配置，用于覆盖 BaseAction 中的默认配置。其中 BotManagementActionOverrides 的 Ids 中可以填写：IPREP_WEB_AND_DDOS_ATTACKERS_LOW：网络攻击 - 一般置信度；IPREP_WEB_AND_DDOS_ATTACKERS_MID：网络攻击 - 中等置信度；IPREP_WEB_AND_DDOS_ATTACKERS_HIGH：网络攻击 - 高置信度；IPREP_PROXIES_AND_ANONYMIZERS_LOW：网络代理 - 一般置信度；IPREP_PROXIES_AND_ANONYMIZERS_MID：网络代理 - 中等置信度；IPREP_PROXIES_AND_ANONYMIZERS_HIGH：网络代理 - 高置信度；IPREP_SCANNING_TOOLS_LOW：扫描器 - 一般置信度；IPREP_SCANNING_TOOLS_MID：扫描器 - 中等置信度；IPREP_SCANNING_TOOLS_HIGH：扫描器 - 高置信度；IPREP_ATO_ATTACKERS_LOW：账号接管攻击 - 一般置信度；IPREP_ATO_ATTACKERS_MID：账号接管攻击 - 中等置信度；IPREP_ATO_ATTACKERS_HIGH：账号接管攻击 - 高置信度；IPREP_WEB_SCRAPERS_AND_TRAFFIC_BOTS_LOW：恶意 BOT - 一般置信度；IPREP_WEB_SCRAPERS_AND_TRAFFIC_BOTS_MID：恶意 BOT - 中等置信度；IPREP_WEB_SCRAPERS_AND_TRAFFIC_BOTS_HIGH：恶意 BOT - 高置信度。 */
  BotManagementActionOverrides?: BotManagementActionOverrides[];
}

/** IP SSL相关信息 */
declare interface IPSSLConfig {
  /** IP SSL 关联域名所属站点ID。如果Status值为 unbound 时，该字段为空值。 */
  ZoneId?: string | null;
  /** IP SSL关联的域名。如果Status值为 unbound 时，该字段为空值。 */
  AssociatedDomain?: string | null;
  /** 关联状态， 取值如下：bound：IP SSL配置已绑定binding：IP SSL配置绑定中unbinding：IP SSL配置解绑中unbound：IP SSL配置未绑定 */
  Status?: string;
}

/** IP SSL 配置信息 */
declare interface IPSSLSetting {
  /** 操作类型， 取值如下： bind：绑定 unbind：解绑 */
  Operation: string;
  /** 要绑定的IP SSL的所属域名。 */
  AssociatedDomain: string;
}

/** 源站防护IP白名单 */
declare interface IPWhitelist {
  /** IPv4列表。 */
  IPv4: string[];
  /** IPv6列表。 */
  IPv6: string[];
}

/** IPv6 访问配置。 */
declare interface IPv6Parameters {
  /** IPv6 访问功能配置，取值有：on：开启 IPv6 访问功能；off：关闭 IPv6 访问功能。 */
  Switch?: string;
}

/** 站点验证信息 */
declare interface Identification {
  /** 站点名称。 */
  ZoneName?: string;
  /** 验证子域名。验证站点时，该值为空。验证子域名是为具体子域名。 */
  Domain?: string;
  /** 验证状态，取值有： pending：验证中； finished：验证完成。 */
  Status?: string;
  /** 站点归属权校验：Dns校验信息。 */
  Ascription?: AscriptionInfo;
  /** 域名当前的 NS 记录。 */
  OriginalNameServers?: string[];
  /** 站点归属权校验：文件校验信息。 */
  FileAscription?: FileAscriptionInfo;
}

/** 图片优化配置。 */
declare interface ImageOptimize {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 推理 API Token 信息。 */
declare interface InferenceAPIToken {
  /** 推理 API Token ID。 */
  TokenId?: string;
  /** 推理 API Token 名称。 */
  Name?: string;
  /** 推理 API Token 内容。 */
  Content?: string;
  /** 创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732)。 */
  CreateTime?: string;
}

/** 推理服务的亲和配置 */
declare interface InferenceAffinityConfig {
  /** 推理服务亲和总开关。枚举值：On： 开启推理服务亲和；Off： 关闭推理服务亲和。 */
  Switch: string;
  /** 推理服务亲和方式。枚举值：SessionId： 根据会话 ID 实现亲和。默认值：SessionId。 */
  AffinityMode?: string;
  /** 推理服务亲和性配置。当 AffinityMode 为 SessionId 时必填。 */
  SessionIdAffinityConfig?: SessionIdAffinityConfig;
}

/** 推理服务自动伸缩配置。 */
declare interface InferenceAutoScalingConfig {
  /** 最小实例数量。当配置了伸缩策略并且策略处于有效期时，将不会生效。 */
  MinInstanceCount: number;
  /** 伸缩策略列表。最多支持 5 个策略。 */
  ScalingPolicies?: InferenceScalingPolicy[];
}

/** 推理服务的容器配置。 */
declare interface InferenceContainerConfig {
  /** 镜像类型。取值有：TCR：腾讯云容器镜像服务的镜像。 */
  ImageType: string;
  /** TCR 镜像仓库信息。当 ImageType 为 TCR 时必填。 */
  TcrRepositoryConfig?: InferenceTCRRepositoryConfig | null;
  /** 容器启动时执行的命令，未填写时默认使用镜像的 Entrypoint/CMD。最长支持 1024 字符。 */
  StartupCommand?: string;
  /** 容器运行时的环境变量。最多支持 50 个变量。 */
  EnvironmentVariables?: InferenceEnvironmentVariable[];
  /** 容器健康检查配置。 */
  HealthCheckConfig?: InferenceHealthCheckConfig;
}

/** 推理服务容器配置的修改参数。 */
declare interface InferenceContainerConfigForModify {
  /** 镜像类型。取值有：TCR：腾讯云容器镜像服务的镜像。 */
  ImageType?: string;
  /** TCR 镜像仓库信息。当 ImageType 为 TCR 时必填。 */
  TcrRepositoryConfig?: InferenceTCRRepositoryConfig;
  /** 容器启动时执行的命令，未填写时默认使用镜像的 Entrypoint/CMD。最长支持 1024 字符。 */
  StartupCommand?: string;
  /** 容器运行时的环境变量。最多支持 50 个变量。 */
  EnvironmentVariables?: InferenceEnvironmentVariable[];
  /** 容器健康检查配置。 */
  HealthCheckConfig?: InferenceHealthCheckConfig;
}

/** 推理服务的域名信息。 */
declare interface InferenceDomain {
  /** 域名名称。 */
  Domain?: string;
  /** 域名状态。枚举值：Online： 已生效；Process： 部署中；Offline： 已停用；Init： 未生效，待激活站点；Forbidden： 域名被禁用。 */
  Status?: string;
  /** 推理任务请求鉴权开关。枚举值：Off： 关闭鉴权；On： 开启鉴权。默认值：On。 */
  AuthSwitch?: string;
  /** CNAME 地址。校验域名 CNAME 配置状态，请参考 CheckCnameStatus 接口。 */
  Cname?: string;
  /** 域名需进行归属权验证才能继续提供服务时，该对象会携带对应验证方式所需要的信息。验证归属权，请参考 VerifyOwnership 接口。 */
  OwnershipVerification?: OwnershipVerification;
  /** 域名证书信息。申请免费证书，请参考 ApplyFreeCertificate 接口；检查免费证书申请结果，请参考 CheckFreeCertificateVerification 接口；配置域名证书，请参考 ModifyHostsCertificate 接口。 */
  Certificate?: HostsCertificate;
  /** 创建时间。 */
  CreateTime?: string;
  /** 修改时间。 */
  UpdateTime?: string;
}

/** 推理容器运行时的环境变量。 */
declare interface InferenceEnvironmentVariable {
  /** 变量名。仅允许包含大小写字母、数字、下划线，且必须以字母或下划线开头。长度限制不超过 64 个字符。 */
  Key: string;
  /** 变量值。支持任意可见字符如字母、数字、符号等。长度限制不超过 2048 个字符。 */
  Value?: string;
}

/** 推理服务硬件配置。 */
declare interface InferenceHardwareConfig {
  /** 推理服务单个实例分配的 GPU 卡数，当前仅支持整数值，且必须为 HardwareSpecId 对应规格的 AllowedGPUNums 中的可选值。若不填充，则使用所选 HardwareSpecId 规格对应的默认 GPUNum 值。 */
  GPUNum?: number;
  /** 推理服务单个实例分配的 CPU 核数，当前仅支持整数值。若不填充，则使用所选 HardwareSpecId 规格对应的默认 CPUNum 值。 */
  CPUNum?: number;
  /** 推理服务单实例分配的内存大小。单位：MB若不填充，则使用所选 HardwareSpecId 对应规格的默认 MemSize 值；若填充，则必须为 1024 的整数倍。 */
  MemSize?: number;
  /** 推理服务单实例分配的临时磁盘大小。单位：MB若不填充，则使用所选 HardwareSpecId 对应规格的默认 DiskSize 值；若填充，则必须为 1024 的整数倍。 */
  DiskSize?: number;
}

/** 推理服务资源硬件配置的修改参数。 */
declare interface InferenceHardwareConfigForModify {
  /** 推理服务单实例分配的 CPU 核数，当前仅支持整数值。若不填充，则不修改。 */
  CPUNum?: number;
  /** 推理服务单实例分配的内存大小。单位：MB若不填充，则不修改；若填写，则必须为 1024 的整数倍。 */
  MemSize?: number;
  /** 推理服务单实例分配的临时磁盘大小。单位：MB若不填充，则不修改；若填充，则必须为 1024 的整数倍。 */
  DiskSize?: number;
}

/** 推理硬件规格信息。 */
declare interface InferenceHardwareSpecification {
  /** 规格标识。已废弃，参考使用字段 HardwareSpecId。 */
  Spec?: string;
  /** 规格唯一标识 ID。 */
  HardwareSpecId?: string;
  /** 规格名称。 */
  Name?: string;
  /** 规格默认分配的 GPU 卡数。 */
  GPUNum?: number;
  /** 规格默认分配的 CPU 核数。 */
  CPUNum?: number;
  /** 规格默认分配的内存大小。单位：MB */
  MemSize?: number;
  /** 规格默认分配的显存大小。单位：MB */
  GPUMemSize?: number;
  /** 规格默认分配的磁盘大小。单位：MB */
  DiskSize?: number;
  /** 规格当前支持的 GPU 卡数列表。若不填充或填充空数组，则仅支持规格默认分配的 GPU 卡数。 */
  AllowedGPUNums?: number[];
}

/** 边缘推理健康检查配置。 */
declare interface InferenceHealthCheckConfig {
  /** 启动探针。若不填充，则不配置启动探针检查。 */
  StartupProbe?: InferenceProbe;
  /** 存活探针。若不填充，则不配置存活探针检查。 */
  LivenessProbe?: InferenceProbe;
  /** 就绪探针。若不填充，则不配置就绪探针检查。 */
  ReadinessProbe?: InferenceProbe;
}

/** 推理服务人工设置实例配置。 */
declare interface InferenceManualInstanceConfig {
  /** 固定实例数量。 */
  FixedInstanceCount: number;
}

/** 推理探针。 */
declare interface InferenceProbe {
  /** 探针检查类型。枚举值：HTTPGet： HTTP GET 方式检查；TCPSocket： TCP 套接字方式检查；GRPC： GRPC 方式检查。默认值：HTTPGet */
  ProbeType: string;
  /** HTTP GET 请求检查配置。入参限制：ProbeType 取值为 HTTPGet 时必填。 探测 HTTP 响应状态码大于等于 200 且小于 400 时判定为健康。 */
  HTTPGet?: InferenceProbeHTTPGetConfig;
  /** TCP 套接字检查配置。入参限制：ProbeType 取值为 TCPSocket 时必填。探测成功建立 TCP 连接即视为健康。 */
  TCPSocket?: InferenceProbeTCPSocketConfig;
  /** GRPC 检查配置。入参限制：ProbeType 取值为 GRPC 时必填。调用 gRPC 健康检查接口，响应的 status 为 SERVING 视为健康。 */
  GRPC?: InferenceProbeGRPCConfig;
  /** 初始延迟时间。取值范围：[0, 600]单位：秒默认值：0 */
  InitialDelaySeconds?: number;
  /** 探测时间间隔。取值范围：[1, 120]单位：秒默认值：10 */
  PeriodSeconds?: number;
  /** 探测超时时间取值范围：[1, 120]单位：秒默认值：1 */
  TimeoutSeconds?: number;
  /** 探测成功阈值。取值范围：[1, 120]单位：次默认值：1启动探针和存活探针取值固定为 1 。 */
  SuccessThreshold?: number;
  /** 探测失败阈值。取值范围：[1, 120]单位：次默认值：3 */
  FailureThreshold?: number;
}

/** 推理探针 gRPC 检查配置。 */
declare interface InferenceProbeGRPCConfig {
  /** 探测端口默认值：0若不填充或填充 0 时，则跟随服务 ListenPort；若填充，端口有效取值范围：[1024, 9999]。 */
  Port?: number;
  /** 探测服务名称。入参限制：最大长度为 256 个字符。如果未填充，则使用 gRPC 定义的默认行为。 */
  Service?: string;
}

/** 推理探针 HTTP GET 请求配置。 */
declare interface InferenceProbeHTTPGetConfig {
  /** HTTP 探测路径。参数格式：必须以 / 开头，最大长度 256 个字符。默认值：/health */
  Path?: string;
  /** HTTP 探测端口。若不填充或填充 0 时，则跟随服务 ListenPort；若填充，端口有效取值范围：[1024, 9999]。 */
  Port?: number;
}

/** 推理探针 TCP 套接字检查配置。 */
declare interface InferenceProbeTCPSocketConfig {
  /** TCP 套接字探测端口。默认值：0若不填充或填充 0 时，则跟随服务 ListenPort；若填充，端口有效取值范围：[1024, 9999]。 */
  Port?: number;
}

/** 推理服务的资源配置。 */
declare interface InferenceResourceConfig {
  /** 扩容缩容的方式。取值有：Auto：根据请求量自动调整实例数量；Manual：人工设置固定的实例数量。 */
  ScalingMode: string;
  /** 硬件规格标识。已废弃，请参考使用 HardwareSpecId。 */
  HardwareSpec?: string;
  /** 硬件规格唯一标识 ID，可通过 DescribeInferenceHardwareSpecifications 接口获取当前站点支持的硬件规格。系统默认按照所选 HardwareSpecId 对应的硬件规格配置推理服务所需资源；如需调整，可通过 HardwareConfig 自定义硬件资源配置。 */
  HardwareSpecId?: string;
  /** 推理服务硬件配置。作为入参时，若未填充则按照所选 HardwareSpecId 规格的默认值配置硬件资源；若填充则优先按照填写值进行配置。 */
  HardwareConfig?: InferenceHardwareConfig;
  /** 推理服务自动伸缩配置。当 ScalingMode 为 Auto 时必填。 */
  AutoScalingConfig?: InferenceAutoScalingConfig | null;
  /** 推理服务人工设置实例配置。当 ScalingMode 为 Manual 时必填。 */
  ManualInstanceConfig?: InferenceManualInstanceConfig | null;
  /** 单实例的并发数。默认值为 1。 */
  Concurrency?: number;
}

/** 推理服务资源配置的修改参数。 */
declare interface InferenceResourceConfigForModify {
  /** 扩容缩容的方式。取值有：Auto：根据请求量自动调整实例数量；Manual：人工设置固定的实例数量。 */
  ScalingMode?: string;
  /** 推理服务自动伸缩配置。当 ScalingMode 为 Auto 时必填。 */
  AutoScalingConfig?: InferenceAutoScalingConfig;
  /** 推理服务人工设置实例配置。当 ScalingMode 为 Manual 时必填。 */
  ManualInstanceConfig?: InferenceManualInstanceConfig;
  /** 单实例的并发数。默认值为 1。 */
  Concurrency?: number;
  /** 推理服务的硬件资源配置。 */
  HardwareConfig?: InferenceHardwareConfigForModify;
}

/** 边缘推理弹性伸缩策略。 */
declare interface InferenceScalingPolicy {
  /** 策略名称。长度限制为 1~30 个字符。同一服务内策略名称需唯一。 */
  PolicyName: string;
  /** 策略类型，创建后不可修改。取值：ScheduledScaling：定时伸缩。 */
  PolicyType: string;
  /** 定时伸缩配置。当 PolicyType 取值为 ScheduledScaling 时，该字段必填。 */
  ScheduledScalingPolicy?: InferenceScheduledScalingPolicy;
}

/** 边缘推理定时伸缩动作配置，用于描述一条具体的定时伸缩动作。 */
declare interface InferenceScheduledScalingAction {
  /** Cron 表达式，用于描述定时伸缩动作的触发时间。采用 5 字段标准 Cron 格式：分钟 小时 日期 月份 星期。不支持秒字段和年份字段。 */
  CronExpression: string;
  /** 命中该定时伸缩动作后，推理服务需要调整到的最小实例数。若同一评估窗口内多个定时伸缩动作同时命中，则使用其中最大的 MinInstanceCount。 */
  MinInstanceCount: number;
}

/** 边缘推理定时伸缩有效期范围配置。 */
declare interface InferenceScheduledScalingEffectiveRange {
  /** 有效期类型。取值有：LongTerm：长期有效；Custom：自定义起止日期。 */
  EffectiveType: string;
  /** 有效期起始日期。当 EffectiveType 为 Custom 时必填；当 EffectiveType 为 LongTerm 时不传该字段。 */
  StartDate?: string;
  /** 有效期终止日期。当 EffectiveType 为 Custom 时必填，且不得早于 StartDate；当 EffectiveType 为 LongTerm 时不传该字段。 */
  EndDate?: string;
}

/** 边缘推理定时伸缩策略配置。 */
declare interface InferenceScheduledScalingPolicy {
  /** 定时伸缩动作列表。至少填写 1 个，最多支持 10 个。 */
  ScheduledActions: InferenceScheduledScalingAction[];
  /** 有效期范围，用于描述该定时伸缩策略长期有效或仅在指定日期范围内有效。 */
  EffectiveRange: InferenceScheduledScalingEffectiveRange;
  /** 时区，使用 [IANA 时区](https://www.iana.org/time-zones) 标识 ScheduledActions 中的触发时间，例如 UTC、Asia/Shanghai、America/New_York、Europe/London、Asia/Kolkata。不传时默认使用 UTC。 */
  TimeZone?: string;
}

/** 推理服务信息。 */
declare interface InferenceService {
  /** 推理服务 ID。 */
  ServiceId?: string;
  /** 推理服务的名称。 */
  Name?: string;
  /** 描述信息。 */
  Description?: string;
  /** 模型服务监听端口。取值范围：[1024, 9999] */
  ListenPort?: number;
  /** 推理服务的请求路径列表。最多支持 20 个路径。 */
  RequestPaths?: string[];
  /** 推理服务的容器配置。 */
  Containers?: InferenceContainerConfig[];
  /** 推理服务的资源配置。 */
  ResourceConfig?: InferenceResourceConfig;
  /** 推理服务亲和性配置。 */
  AffinityConfig?: InferenceAffinityConfig;
  /** 推理服务状态，包含以下几种状态：Deploying：部署中；Running：运行中；Stopping：停止中；Stopped：已停止；Exception：异常；Banned：被封禁。 */
  Status?: string;
  /** 伸缩状态。取值有：Normal：稳定运行，无进行中的伸缩操作；ScalingOut：扩容中；ScalingIn：缩容中。 */
  ScalingStatus?: string;
  /** 当前运行中的实例数量。 */
  CurrentInstanceCount?: number;
  /** 推理访问地址，可通过链接访问底层模型进行推理。 */
  InferenceURL?: string;
  /** 创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
}

/** 推理服务单次部署配置。 */
declare interface InferenceServiceConfig {
  /** 模型服务需要监听的端口。 */
  ListenPort?: number;
  /** 推理服务的请求路径列表。 */
  RequestPaths?: string[];
  /** 推理服务的容器配置。 */
  Containers?: InferenceContainerConfig[];
  /** 推理服务的资源配置。 */
  ResourceConfig?: InferenceResourceConfig;
  /** 推理服务亲和性配置。 */
  AffinityConfig?: InferenceAffinityConfig;
}

/** 推理服务部署日志信息。 */
declare interface InferenceServiceDeploymentLogInfo {
  /** 日志消息内容。 */
  LogMessage?: string;
  /** 日志产生时间。 */
  Timestamp?: string;
}

/** 推理服务部署历史记录。 */
declare interface InferenceServiceDeploymentRecord {
  /** 部署记录 ID。 */
  RecordId?: string;
  /** 部署操作类型，取值：create：创建；update：更新；resume：启用；stop：停用。 */
  Operation?: string;
  /** 部署状态，取值：processing：部署中；succeeded：部署成功；failed：部署失败。 */
  Status?: string;
  /** 部署时长，单位：秒。 */
  Duration?: number;
  /** 本次推理服务部署的配置。 */
  InferenceServiceConfig?: InferenceServiceConfig;
  /** 部署发起时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732)。 */
  CreateTime?: string;
  /** 该部署配置是否是当前生效配置，取值： active：当前生效配置； inactive：历史版本或异常版本配置。 */
  ActiveStatus?: string;
}

/** 推理服务的实例信息。 */
declare interface InferenceServiceInstance {
  /** 实例 ID。 */
  InstanceId?: string;
  /** 实例状态。枚举值：Pending： 等待中；Running： 运行中；Succeeded： 成功结束；Failed： 失败结束；Unknown： 未知状态。 */
  Status?: string;
  /** 创建时间。 */
  CreateTime?: string;
}

/** 推理服务监控数据项。 */
declare interface InferenceServiceMonitorItem {
  /** 监控数据对应时间点。 */
  Timestamp?: string;
  /** 具体数值。 */
  Value?: number;
}

/** 推理服务监控数据记录。 */
declare interface InferenceServiceMonitorRecord {
  /** 推理服务 ID。 */
  ServiceId?: string;
  /** 指标名称。 */
  MetricName?: string;
  /** 详细推理服务监控数据。 */
  InferenceServiceMonitorItems?: InferenceServiceMonitorItem[];
}

/** 推理的 TCR 镜像仓库配置。 */
declare interface InferenceTCRRepositoryConfig {
  /** TCR 服务类型。取值有：Personal：个人版；Enterprise：企业版。 */
  TCRType: string;
  /** 镜像地址。 */
  Image: string;
  /** 镜像仓库实例 ID。当 TCRType = Enterprise 时必填。 */
  RegistryId?: string;
  /** 地域名称。 */
  RegionName?: string;
}

/** 智能分析规则 */
declare interface IntelligenceRule {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 规则详情。 */
  IntelligenceRuleItems?: IntelligenceRuleItem[];
}

/** Bot智能分析规则详情 */
declare interface IntelligenceRuleItem {
  /** 智能分析标签，取值有：evil_bot：恶意bot；suspect_bot：疑似bot；good_bot：良好bot；normal：正常请求。 */
  Label: string;
  /** 触发智能分析标签对应的处置方式，取值有：drop：拦截；trans：放行；alg：Javascript挑战；captcha：数字验证码；monitor：观察。 */
  Action: string;
}

/** IP黑白名单及IP区域控制配置 */
declare interface IpTableConfig {
  /** 开关，取值有：on：开启；off：关闭； */
  Switch: string;
  /** 基础管控规则。如果为null，默认使用历史配置。 */
  IpTableRules?: IpTableRule[];
}

/** 自定义规则-基础访问管控配置。 */
declare interface IpTableRule {
  /** 动作，取值有： drop：拦截； trans：放行； monitor：观察。 */
  Action: string;
  /** 根据类型匹配，取值有：ip：客户端 IP 进行匹配；area：客户端 IP 所属地区匹配；asn：客户端所属的自治系统进行匹配；referer：请求头 Referer 进行匹配；ua：请求头 User-Agent 进行匹配；url：请求 URL 进行匹配。 */
  MatchFrom: string;
  /** 规则的匹配方式。取值有： match：匹配，适用于 MatchFrom 为 ip； not_match：不匹配，适用于 MatchFrom 为 ip； include_area：地域包含，适用于 MatchFrom 为 area； not_include_area：地域不包含，适用于 MatchFrom 为 area； asn_match：ASN 包含，适用于 MatchFrom 为 asn； asn_not_match：ASN 不包含，适用于 MatchFrom 为 asn； equal：等于，适用于 MatchFrom 为 ua , referer； not_equal：不等于，适用于 MatchFrom 为 ua , referer； include：通配符匹配，适用于 MatchFrom 为 ua , referer , url； not_include：通配符不匹配，适用于 MatchFrom 为 ua , referer； is_emty：配置内容为空，适用于 MatchFrom 为 ua , referer； not_exists：配置内容不存在，适用于 MatchFrom 为 ua , referer。 */
  Operator?: string;
  /** 规则id。仅出参使用。 */
  RuleID?: number;
  /** 更新时间。仅出参使用。 */
  UpdateTime?: string;
  /** 规则启用状态。取值有： on：启用； off：未启用。当入参缺省时，按 on 取值。 */
  Status?: string;
  /** 规则名。 */
  RuleName?: string;
  /** 匹配内容。支持多值输入。当输入多个匹配值时，请使用英文逗号分隔；当 MatchFrom 为 ua 时，不支持多值输入；当 Operator 为 is_empty 或 not_exists 时，本字段入参值无效。 */
  MatchContent?: string;
}

/** Ipv6访问配置 */
declare interface Ipv6 {
  /** Ipv6 访问功能配置，取值有：on：开启Ipv6访问功能；off：关闭Ipv6访问功能。 */
  Switch: string;
}

/** 视频即时处理配置 */
declare interface JITVideoProcess {
  /** 视频即时处理配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** JavaScript 注入规则。 */
declare interface JSInjectionRule {
  /** 规则 ID。 */
  RuleId?: string;
  /** 规则名称。 */
  Name?: string;
  /** 规则优先级，数值越小越优先执行，范围是 0 ~ 100，默认为 0。 */
  Priority?: number;
  /** 匹配条件内容。需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** JavaScript 注入选项。默认值为 run-attestations，取值有： no-injection: 不注入 JavaScript; inject-sdk-only: 注入当前支持的所有认证方式的 SDK，当前支持：TC-RCE 和 TC-CAPTCHA。注意：若需执行认证检测，请配置挑战规则。 */
  InjectJS?: string;
}

/** 即时转码模板详情。 */
declare interface JustInTimeTranscodeTemplate {
  /** 即时转码模板唯一标识。 */
  TemplateId?: string;
  /** 转码模板名称。 */
  TemplateName?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 模板类型，取值：preset：系统预置模板；custom：用户自定义模板。 */
  Type?: string;
  /** 启用视频流开关，取值：on：开启；off：关闭。 */
  VideoStreamSwitch?: string;
  /** 启用音频流开关，取值：on：开启；off：关闭。 */
  AudioStreamSwitch?: string;
  /** 视频流配置参数，仅当 VideoStreamSwitch 为 on，该字段有效。 */
  VideoTemplate?: VideoTemplateInfo;
  /** 音频流配置参数，仅当 AudioStreamSwitch 为 on，该字段有效。 */
  AudioTemplate?: AudioTemplateInfo;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732)。 */
  UpdateTime?: string;
}

/** KV 命名空间信息，包含命名空间的基本属性、存储容量使用情况以及被引用关系。KV 命名空间是边缘函数存储键值对数据的容器，可在边缘函数中通过绑定方式进行读写操作。 */
declare interface KVNamespace {
  /** 命名空间名称。在同站点下具有唯一性。 */
  Namespace?: string;
  /** 命名空间描述。创建时填写的备注信息，用于说明命名空间的用途或业务含义。最大支持 256 个字符。 */
  Remark?: string;
  /** KV 存储空间可用容量，单位为字节（Byte）。表示该命名空间可存储数据的最大容量上限，当前默认为 1 GB。 */
  Capacity?: number;
  /** KV 存储空间已用容量，单位为字节（Byte）。表示该命名空间当前已使用的存储空间大小。 */
  CapacityUsed?: number;
  /** 命名空间被引用实例的列表。展示当前命名空间被哪些边缘函数实例引用，以及引用的站点信息。若未被引用，则返回空数组。 */
  References?: ComponentReference[];
  /** 命名空间的创建时间，遵循 ISO 8601 标准，格式为 YYYY-MM-DDThh:mm:ssZ（UTC 时间）。 */
  CreatedOn?: string;
  /** 命名空间的最后修改时间，遵循 ISO 8601 标准，格式为 YYYY-MM-DDThh:mm:ssZ（UTC 时间）。 */
  ModifiedOn?: string;
}

/** 边缘函数绑定 KV 命名空间时所需的详细配置参数，用于指定绑定的命名空间来源。通过此配置，边缘函数可操作指定站点下的 KV 命名空间。 */
declare interface KVNamespaceParameters {
  /** KV 命名空间所属的站点 ID。指定要绑定的 KV 命名空间所在的站点，支持跨站点绑定。 */
  ZoneId: string;
  /** KV 命名空间名称。指定要绑定的具体命名空间，可通过 DescribeKVNamespace 接口获取站点下的命名空间列表。 */
  Namespace: string;
}

/** KV 键值对数据，包含键名、键值和过期时间信息。 */
declare interface KeyValuePair {
  /** 键名。每个键名不能为空，长度为 1-512 个字符，支持合法 UTF-8 字符。 */
  Key?: string;
  /** 键值。入参时不能为空，最大支持 1 MB。出参时若键不存在，则返回空字符串。 */
  Value?: string;
  /** 过期时间，遵循 ISO 8601 标准，格式为 YYYY-MM-DDThh:mm:ssZ（UTC 时间）。出参时若为空字符串，表示该键值对永不过期。 */
  Expiration?: string;
}

/** 商业或开源工具 UA 特征配置（原 UA 特征规则）。 */
declare interface KnownBotCategories {
  /** 来自已知商业工具或开源工具的访问请求的处置方式。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Disabled：未启用，不启用指定规则；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Allow：放行（待废弃）。 */
  BaseAction?: SecurityAction;
  /** 指定已知商业工具或开源工具的访问请求的处置方式。 */
  BotManagementActionOverrides?: BotManagementActionOverrides[];
}

/** 离线日志详细信息 */
declare interface L4OfflineLog {
  /** 四层代理实例 ID。 */
  ProxyId?: string;
  /** 日志所属区域，取值有：mainland：中国大陆境内;overseas：全球（不含中国大陆）。 */
  Area?: string;
  /** 离线日志数据包名。 */
  LogPacketName?: string;
  /** 离线日志下载地址。 */
  Url?: string;
  /** 日志打包时间，此参数已经废弃。 */
  LogTime?: number;
  /** 日志打包开始时间。 */
  LogStartTime?: string;
  /** 日志打包结束时间。 */
  LogEndTime?: string;
  /** 日志大小，单位为 Byte。 */
  Size?: number;
}

/** 四层代理实例。 */
declare interface L4Proxy {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 四层代理实例 ID。 */
  ProxyId?: string;
  /** 四层代理实例名称。 */
  ProxyName?: string;
  /** 四层代理实例的加速区域。 mainland：中国大陆可用区；overseas： 全球可用区（不含中国大陆）； global：全球可用区。 */
  Area?: string;
  /** 接入 CNAME。 */
  Cname?: string;
  /** 开启固定 IP 后，该值会返回对应的接入 IP；未开启时，该值为空。 */
  Ips?: string[];
  /** 四层代理实例状态。online：已启用；offline：已停用；progress：部署中；	stopping：停用中；banned：已封禁；fail：部署失败/停用失败。 */
  Status?: string;
  /** 是否开启 IPv6 访问。 on：开启； off：关闭。 */
  Ipv6?: string;
  /** 是否开启固定 IP。 on：开启； off：关闭。 */
  StaticIp?: string;
  /** 是否开启中国大陆网络优化。 on：开启 off：关闭 */
  AccelerateMainland?: string;
  /** 安全防护配置。本字段已废弃。 */
  DDosProtectionConfig?: DDosProtectionConfig | null;
  /** 四层代理实例下的转发规则数量。 */
  L4ProxyRuleCount?: number;
  /** 最新变更时间。 */
  UpdateTime?: string;
}

/** 四层远程鉴权信息 */
declare interface L4ProxyRemoteAuth {
  /** 四层远程鉴权开关，取值有：on：表示开启;off：表示关闭。 */
  Switch: string;
  /** 远程鉴权服务地址，格式为: domain/ip:port。例：example.auth.com:8888 */
  Address: string;
  /** 远程鉴权服务不可访问后，经过四层转发规则默认回源行为，取值有：reject：表示进行拦截，拒绝访问;allow：表示允许通过。 */
  ServerFaultyBehavior: string;
}

/** 四层代理转发规则详情。 */
declare interface L4ProxyRule {
  /** 转发规则 ID。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数请勿填写；在 ModifyL4ProxyRules 作为入参使用时，该参数必填。 */
  RuleId?: string;
  /** 转发协议。取值有：TCP：TCP 协议；UDP：UDP 协议。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数必填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写时表示不修改。 */
  Protocol?: string;
  /** 转发端口，支持按照以下形式填写：单端口，如：80；端口段，如：81-85。表示 81、82、83、84、85 五个端口。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数必填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写时表示不修改。 */
  PortRange?: string[];
  /** 源站类型，取值有：IP_DOMAIN：IP/域名源站；ORIGIN_GROUP：源站组；LB：负载均衡，当前仅白名单开放。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数必填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写时表示不修改。 */
  OriginType?: string;
  /** 源站地址：当 OriginType 为 IP_DOMAIN 时，填写 IP 或域名，如 8.8.8.8 或 test.com ；当 OriginType 为 ORIGIN_GROUP 时，填写源站组 ID，如 og-537y24vf5b41；如果引用了其它站点的源站组，格式为{源站组 ID}@{ZoneID}。例如：og-testorigin@zone-38moq1z10wwwy；当 OriginType 为 LB 时，填写负载均衡实例 ID，如 lb-2qwk30xf7s9g；如果引用了其它站点的负载均衡，格式为{负载均衡 ID}@{ZoneID}。例如：lb-2rxpamcyqfzg@zone-38moq1z10wwwy。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数必填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写时表示不修改。 */
  OriginValue?: string[];
  /** 源站端口，支持按照以下形式填写：单端口，如：80；端口段，如：81-85，表示 81、82、83、84、85 五个端口。填写端口段时，则需要与转发端口段长度保持一致，例如转发端口：80-90，则转发端口：90-100。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数必填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写时表示不修改。 */
  OriginPortRange?: string;
  /** 传递客户端 IP 的形式，取值有：TOA：TOA（仅 Protocol = TCP 时可选）； PPV1：Proxy Protocol 传递，协议版本 V1（仅 Protocol = TCP 时可选）；PPV2：Proxy Protocol 传递，协议版本 V2； SPP：Simple Proxy Protocol 传递，（仅 Protocol = UDP 时可选）； OFF：不传递。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数选填，不填写时默认为 OFF；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写表示不修改。 */
  ClientIPPassThroughMode?: string;
  /** 是否开启会话保持，取值有：on：开启；off：关闭。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数选填，不填写时默认为 off；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写表示不修改。 */
  SessionPersist?: string;
  /** 会话保持时间，取值范围为 30-3600，单位为秒。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数选填，仅当 SessionPersist = on 时，该值才会生效，且当 SessionPersist = on ，该值不填写默认为 3600；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写表示不修改。 */
  SessionPersistTime?: number;
  /** 规则标签。可输入1-50 个任意字符。注意：L4ProxyRule 在 CreateL4ProxyRules 作为入参使用时，该参数选填；在 ModifyL4ProxyRules 作为入参使用时，该参数选填，不填写表示不修改。 */
  RuleTag?: string;
  /** 规则状态，取值有：online：已启用；offline：已停用；progress：部署中；stopping：停用中；fail：部署失败/停用失败。注意：L4ProxyRule 在 CreateL4ProxyRules、ModifyL4ProxyRules 作为入参使用时，该参数请勿填写。 */
  Status?: string;
  /** BuID。 */
  BuId?: string;
  /** 远程鉴权信息。注意：RemoteAuth 在 CreateL4ProxyRules 或 ModifyL4ProxyRules 不可作为入参使用，如有传此参数，会忽略。在 DescribeL4ProxyRules 返回为空时，表示没有开启远程鉴权。 */
  RemoteAuth?: L4ProxyRemoteAuth | null;
}

/** 七层离线日志详细信息。 */
declare interface L7OfflineLog {
  /** 离线日志域名。 */
  Domain?: string;
  /** 日志所属区域，取值有：mainland：中国大陆境内; overseas：全球（不含中国大陆）。 */
  Area?: string;
  /** 离线日志数据包名。 */
  LogPacketName?: string;
  /** 离线日志下载地址。 */
  Url?: string;
  /** 日志打包时间，此参数已经废弃。 */
  LogTime?: number;
  /** 日志打包开始时间。 */
  LogStartTime?: string;
  /** 日志打包结束时间。 */
  LogEndTime?: string;
  /** 日志原始大小，单位 Byte。 */
  Size?: number;
}

/** 负载均衡实例信息。 */
declare interface LoadBalancer {
  /** 实例 ID。 */
  InstanceId?: string;
  /** 实例名称，可输入 1-200 个字符，允许字符为 a-z，A-Z，0-9，_，-。 */
  Name?: string;
  /** 实例类型，取值有：HTTP_V2：HTTP 专用型（V2），支持添加 HTTP 专用型和通用型源站组，仅支持被站点加速相关服务引用（如域名服务和规则引擎）。该实例类型支持选择发起探测的区域，可显著降低探测请求量但对源站的健康感知灵敏度更低；HTTP：HTTP 专用型（V1），支持添加 HTTP 专用型和通用型源站组，仅支持被站点加速相关服务引用（如域名服务和规则引擎）。该实例类型不支持选择发起探测的区域，探测请求量较大但对源站的健康感知灵敏度更高；GENERAL：通用型，仅支持添加通用型源站组，能被站点加速服务（如域名服务和规则引擎）和四层代理引用。该实例类型不支持选择发起探测的区域，探测请求量较大但对源站的健康感知灵敏度更高。 */
  Type?: string;
  /** 健康检查策略。详情请参考 健康检查策略介绍。 */
  HealthChecker?: HealthChecker;
  /** 源站组间的流量调度策略，取值有：Pritory：按优先级顺序进行故障转移 。 */
  SteeringPolicy?: string;
  /** 实际访问某源站失败时的请求重试策略，详情请参考 请求重试策略介绍，取值有：OtherOriginGroup：单次请求失败后，请求优先重试下一优先级源站组；OtherRecordInOriginGroup：单次请求失败后，请求优先重试同源站组内的其他源站。 */
  FailoverPolicy?: string;
  /** 源站组健康状态。 */
  OriginGroupHealthStatus?: OriginGroupHealthStatus[];
  /** 负载均衡状态，取值有：Pending：部署中；Deleting：删除中；Running：已生效。 */
  Status?: string;
  /** 该负载均衡实例绑的四层代理实例的列表。 */
  L4UsedList?: string[];
  /** 该负载均衡实例绑定的七层域名列表。 */
  L7UsedList?: string[];
  /** 负载均衡被引用实例的列表。 */
  References?: OriginGroupReference[];
}

/** 日志分析日志下载任务。 */
declare interface LogAnalysisDownloadTask {
  /** 任务 ID。 */
  TaskId?: string;
  /** 站点 ID。 */
  ZoneId?: string;
  /** 数据归属地区，取值有：mainland：中国大陆境内；overseas：全球（不含中国大陆）。 */
  Area?: string;
  /** 开始时间，示例值：2020-04-29T00:00:00Z。 */
  StartTime?: string;
  /** 结束时间，示例值：2020-04-30T00:00:00Z。 */
  EndTime?: string;
  /** 日志类型，取值有： l7-access-logs：七层访问日志；web-attack：托管规则日志。 */
  LogType?: string;
  /** 日志匹配条件，长度上限 12KB。 */
  Condition?: string;
  /** 文件格式，取值有：csv 。 */
  Format?: string;
  /** 原始日志是否按时间排序返回，取值有：asc：升序；desc：降序。 */
  Sort?: string;
  /** 任务状态，取值有：loading：处理中，等待生成下载链接； failed: 处理失败，当前任务无法下载;completed：已完成打包，可以下载。 */
  Status?: string;
  /** 任务创建时间，任务创建成功后将保留3天。 */
  CreateTime?: string;
  /** 下载地址，仅当 Status = completed 时有返回值。 */
  Url?: string;
  /** 下载任务过期时间，过期后下载地址将不可用，请通过本接口获取新的下载地址。 */
  ExpireTime?: string;
}

/** 实时日志投递的输出格式。您可以直接通过 FormatType 参数使用指定预设日志输出格式（JSON Lines / csv），也可以在预设日志输出格式基础上，通过其他参数来自定义变体输出格式，使用详情见 [自定义日志输出格式](https://cloud.tencent.com/document/product/1552/110448)。 */
declare interface LogFormat {
  /** 日志输出格式，取值有：json：使用预设日志输出格式 JSON Lines，单条日志中的字段以键值对方式呈现；csv：使用预设日志输出格式 csv，单条日志中仅呈现字段值，不呈现字段名称。template：使用用户自定义输出模板，单条日志中支持按照自定义模板进行自定义排版和拼接，需配合 RecordTemplate 字段使用。 */
  FormatType: string;
  /** 在每个日志投递批次之前添加的字符串。每个日志投递批次可能包含多条日志记录。 */
  BatchPrefix?: string;
  /** 在每个日志投递批次后附加的字符串。 */
  BatchSuffix?: string;
  /** 单条日志前缀，在每条日志记录之前添加的字符串。 */
  RecordPrefix?: string;
  /** 单条日志后缀，在每条日志记录后附加的字符串。 */
  RecordSuffix?: string;
  /** 日志分隔符，插入日志记录之间作为分隔的字符串，取值有：\n：换行符；\t：制表符；，：半角逗号。 */
  RecordDelimiter?: string;
  /** 日志模板，单条日志的输出模板，长度限制 4KB，仅当 FormatType = template 生效。支持对配置的推送字段按照模板进行自定义排版和拼接。 */
  RecordTemplate?: string;
  /** 字段分隔符，单条日志记录内，插入字段之间作为分隔符的字符串，仅当 FormatType = csv 生效。取值有：\t：制表符；，：半角逗号；;：半角分号。 */
  FieldDelimiter?: string;
}

/** 日志分析的日志信息 */
declare interface LogItem {
  /** 日志产生的时间点，采用 unix 毫秒级时间戳。 */
  Timestamp?: number;
  /** 日志的具体内容，采用JSON字符串格式。 */
  LogJson?: string;
}

/** 日志分析日志库。 */
declare interface LogStore {
  /** 日志库所属站点 ID 。 */
  ZoneId?: string;
  /** 日志库 ID 。 */
  LogStoreId?: string;
  /** 日志类型。取值有：l7-access-logs ：七层访问日志；web-attack ：托管规则日志。 */
  LogType?: string;
  /** 数据区域。取值有：mainland ：中国大陆；overseas ：全球（不含中国大陆）。 */
  Area?: string;
  /** 日志库当前存储量，单位：Byte 。 */
  UsedStorageSize?: number;
  /** 日志库内日志留存时长，单位：天。取值有：31；183；365。 */
  RetentionDays?: number;
  /** 日志库内日志来源明细列表。 */
  DataSources?: LogStoreDataSource[];
  /** 创建时间。 */
  CreateTime?: string;
  /** 更新时间。 */
  UpdateTime?: string;
}

/** 日志库内日志来源，当前支持的日志来源为实时日志投递任务。可通过 [DescribeRealtimeLogDeliveryTasks](https://cloud.tencent.com/document/product/1552/104110) 接口查询对应实时日志投递任务详情。 */
declare interface LogStoreDataSource {
  /** 实时日志投递任务归属站点 ID 。 */
  ZoneId?: string;
  /** 写入本日志库的实时日志投递任务 ID 。 */
  RealtimeLogDeliveryTaskId?: string;
}

/** 投递到 EdgeOne 日志库的配置信息，可通过 DescribeLogStores 接口查询可配置的日志库。 */
declare interface LogStoreDeliveryInfo {
  /** 推送目标日志库所属站点 ID。 */
  ZoneId: string;
  /** 推送目标日志库的 ID 。 */
  LogStoreId: string;
}

/** 托管规则的项配置 */
declare interface ManagedRuleAction {
  /** 托管规则组下的具体项，用于改写此单条规则项配置的内容，具体参考产品文档。 */
  RuleId: string;
  /** RuleId 中指定托管规则项的处置动作。 SecurityAction 的 Name 取值支持：Deny：拦截，响应拦截页面；Monitor：观察，不处理请求记录安全事件到日志中；Disabled：未启用，不扫描请求跳过该规则。 */
  Action: SecurityAction;
}

/** 托管规则自动更新选项 */
declare interface ManagedRuleAutoUpdate {
  /** 是否开启自动更新至最新版本。取值有：on：开启off：关闭 */
  AutoUpdateToLatestVersion: string;
  /** 当前使用的版本，格式符合ISO 8601标准，如2023-12-21T12:00:32Z，默认为空，仅出参。 */
  RulesetVersion?: string;
}

/** 托管规则详情 */
declare interface ManagedRuleDetail {
  /** 托管规则Id。 */
  RuleId?: string;
  /** 托管规则的防护级别。取值有：low：低风险，此规则风险较低，适用于非常严格控制环境下的访问场景，该等级规则可能造成较多的误报；medium：中风险，表示此条规则风险正常，适用较为严格的防护场景；high：高风险，表示此条规则风险较高，大多数场景不会产生误报；extreme：超高风险，表示此条规则风险极高，基本不会产生误报； */
  RiskLevel?: string;
  /** 规则描述。 */
  Description?: string;
  /** 规则标签。部分类型的规则不存在标签。 */
  Tags?: string[];
  /** 规则所属版本。 */
  RuleVersion?: string;
}

/** 托管规则组配置。 */
declare interface ManagedRuleGroup {
  /** 托管规则的组名称，未指定配置的规则分组将按照默认配置处理，GroupId 的具体取值参考产品文档。 */
  GroupId: string;
  /** 托管规则组的防护级别。取值有：loose：宽松，只包含超高风险规则，此时需配置Action，且RuleActions配置无效；normal：正常，包含超高风险和高风险规则，此时需配置Action，且RuleActions配置无效；strict：严格，包含超高风险、高风险和中风险规则，此时需配置Action，且RuleActions配置无效；extreme：超严格，包含超高风险、高风险、中风险和低风险规则，此时需配置Action，且RuleActions配置无效；custom：自定义，精细化策略，按单条规则配置处置方式，此时Action字段无效，使用RuleActions配置单条规则的精细化策略。 */
  SensitivityLevel: string;
  /** 托管规则组的处置动作。SecurityAction 的 Name 取值支持：Deny：拦截，响应拦截页面；Monitor：观察，不处理请求记录安全事件到日志中；Disabled：未启用，不扫描请求跳过该规则。 */
  Action: SecurityAction;
  /** 托管规则组下规则项的具体配置，仅在 SensitivityLevel 为 custom 时配置生效。 */
  RuleActions?: ManagedRuleAction[];
  /** 托管规则组信息，仅出参。 */
  MetaData?: ManagedRuleGroupMeta;
}

/** 托管规则组信息 */
declare interface ManagedRuleGroupMeta {
  /** 托管规则组描述，仅出参。 */
  GroupDetail?: string;
  /** 托管规则组名称，仅出参。 */
  GroupName?: string;
  /** 当前托管规则组下的所有子规则信息，仅出参。 */
  RuleDetails?: ManagedRuleDetail[];
}

/** Web安全的托管规则 */
declare interface ManagedRules {
  /** 托管规则是否开启。取值有：on：开启，所有托管规则按配置生效；off：关闭，所有托管规则不生效。 */
  Enabled: string;
  /** 评估模式是否开启，仅在 Enabled 参数为 on 时有效。取值有：on：开启，表示所有托管规则以观察模式生效；off：关闭，表示所有托管规则以实际配置生效。 */
  DetectionOnly: string;
  /** 托管规则深度分析选项是否开启，仅在 Enabled 参数为 on 时有效。取值有：on：开启，对请求进行深度分析后进行处理；off：关闭，对请求不进行深度分析，直接进行处理。 此参数待废弃，深度分析规则开关迁移至 SemanticAnalysisRules.Enabled 参数。 */
  SemanticAnalysis?: string;
  /** 深度分析配置选项，识别请求中的恶意行为（如：SQL 注入，XSS 攻击等），对恶意请求进行日志记录和拦截。 */
  SemanticAnalysisRules?: SemanticAnalysisRules;
  /** 托管规则自动更新选项。 */
  AutoUpdate?: ManagedRuleAutoUpdate;
  /** 托管规则组的配置。如果此结构传空数组或 GroupId 未包含在列表内将按照默认方式处理。 */
  ManagedRuleGroups?: ManagedRuleGroup[];
  /** 高频扫描防护配置选项，当某一访客的请求频繁命中「配置为拦截」的托管规则时，在一段时间内封禁该访客所有请求。 */
  FrequentScanningProtection?: FrequentScanningProtection;
}

/** 浏览器缓存规则配置，用于设置 MaxAge 默认值，默认为关闭状态 */
declare interface MaxAge {
  /** 是否遵循源站，取值有：on：遵循源站，忽略MaxAge 时间设置；off：不遵循源站，使用MaxAge 时间设置。 */
  FollowOrigin?: string;
  /** MaxAge 时间设置，单位为秒，取值：0～315360000。注意：时间为0，即不缓存。 */
  MaxAgeTime?: number;
}

/** 浏览器缓存 TTL 配置参数。 */
declare interface MaxAgeParameters {
  /** 遵循源站 Cache-Control 开关，取值有：on：遵循源站，忽略 CacheTime 时间设置；off：不遵循源站，使用 CacheTime 时间设置。 */
  FollowOrigin?: string;
  /** 自定义缓存时间数值，单位为秒，取值：0～315360000。注意：当 FollowOrigin 为 off 时，表示不遵循源站，使用 CacheTime 设置缓存时间，否则此字段不生效。 */
  CacheTime?: number;
}

/** Bot 管理中校验的触发阈值。 */
declare interface MaxNewSessionTriggerConfig {
  /** 触发阈值统计的时间窗口，取值有：5s：5 秒内；10s：10 秒内；15s：15 秒内；30s：30 秒内；60s：60 秒内；5m：5 分钟内；10m：10 分钟内；30m：30 分钟内；60m：60 分钟内。 */
  MaxNewSessionCountInterval?: string;
  /** 触发阈值统计的累计次数，取值范围 1 ~ 100000000。 */
  MaxNewSessionCountThreshold?: number;
}

/** 正文传输最小速率阈值的具体配置。 */
declare interface MinimalRequestBodyTransferRate {
  /** 正文传输最小速率阈值，单位仅支持bps。 */
  MinimalAvgTransferRateThreshold: string;
  /** 正文传输最小速率统计时间范围，取值有：10s：10秒；30s：30秒；60s：60秒；120s：120秒。 */
  CountingPeriod: string;
  /** 正文传输最小速率阈值是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
}

/** 修改源站配置参数。 */
declare interface ModifyOriginParameters {
  /** 源站类型。取值有：IPDomain：IPV4、IPV6 或域名类型源站；OriginGroup：源站组类型源站；LoadBalance：负载均衡，该功能内测中，如需使用，请提工单；COS：腾讯云 COS 对象存储源站；AWSS3：支持 AWS S3 协议的所有对象存储源站。 */
  OriginType?: string;
  /** 源站地址，根据 OriginType 的取值分为以下情况：当 OriginType = IPDomain 时，该参数请填写 IPV4、IPV6 地址或域名；当 OriginType = COS 时，该参数请填写 COS 桶的访问域名；当 OriginType = AWSS3，该参数请填写 S3 桶的访问域名；当 OriginType = OriginGroup 时，该参数请填写源站组 ID；当为出参的时候，如果引用了其它站点的源站组，格式为{源站组 ID}@{ZoneID}。例如：og-testorigin@zone-38moq1z10wwwy；当 OriginType = LoadBalance 时，该参数请填写负载均衡实例 ID，该功能当前仅白名单开放；当为出参的时候，如果引用了其它站点的负载均衡，格式为{负载均衡 ID}@{ZoneID}。例如：lb-2rxpamcyqfzg@zone-38moq1z10wwwy。 */
  Origin?: string;
  /** 回源协议配置。当 OriginType 取值为 IPDomain、OriginGroup、LoadBalance 时该参数必填。取值有：http：使用 HTTP 协议；https：使用 HTTPS 协议；follow：协议跟随。 */
  OriginProtocol?: string;
  /** HTTP 回源端口，取值范围 1～65535。当回源协议 OriginProtocol 为 http 或者 follow 时该参数必填。 */
  HTTPOriginPort?: number;
  /** HTTPS 回源端口，取值范围 1～65535。当回源协议 OriginProtocol 为 https 或者 follow 时该参数必填。 */
  HTTPSOriginPort?: number;
  /** 指定是否允许访问私有对象存储源站，当源站类型 OriginType = COS 或 AWSS3 时该参数必填，取值有：on：使用私有鉴权；off：不使用私有鉴权。 */
  PrivateAccess?: string;
  /** 私有鉴权使用参数，该参数仅当 OriginType = AWSS3 且 PrivateAccess = on 时会生效。 */
  PrivateParameters?: OriginPrivateParameters | null;
}

/** 修改 HTTP 回源请求头配置参数。 */
declare interface ModifyRequestHeaderParameters {
  /** HTTP 头部设置规则列表。 */
  HeaderActions?: HeaderAction[] | null;
}

/** 修改 HTTP 节点响应头配置参数。 */
declare interface ModifyResponseHeaderParameters {
  /** HTTP 回源头部规则列表。 */
  HeaderActions?: HeaderAction[] | null;
}

/** 多通道安全网关详情 */
declare interface MultiPathGateway {
  /** 网关 ID。 */
  GatewayId?: string;
  /** 网关名。 */
  GatewayName?: string;
  /** 网关类型，取值有： cloud：云上网关，腾讯云创建和管理的网关。 private：自有网关，用户部署的私有网关。 */
  GatewayType?: string;
  /** 网关端口，范围 1～65535（除去 8888 ）。 */
  GatewayPort?: number;
  /** 网关状态，取值有： creating : 创建中； online : 在线； offline : 离线； disable : 已停用。 */
  Status?: string;
  /** 网关 IP， 格式为 IPv4。 */
  GatewayIP?: string;
  /** 网关地域 Id，可以从接口 DescribeMultiPathGatewayRegions 获取 RegionId 列表。 */
  RegionId?: string;
  /** 线路信息，当查询网关信息详情 DescribeMultiPathGateway 的时候会返回，当查询网关列表 DescribeMultiPathGateways 的时候不会返回。 */
  Lines?: MultiPathGatewayLine[];
  /** 网关回源 IP 列表发生了变化是否需要重新确认，取值有：true：回源 IP 列表发生了变化，需要确认；false：回源 IP 列表未发生变化，无需确认。 */
  NeedConfirm?: string;
}

/** 当前生效的回源 IP 网段。 */
declare interface MultiPathGatewayCurrentOriginACL {
  /** 回源 IP 网段详情。 */
  EntireAddresses?: Addresses;
  /** 版本号。 */
  Version?: number;
  /** 本参数用于记录当前版本生效前是否完成「我已更新至最新回源 IP 网段」的确认。取值有：true：已完成更新至最新回源 IP 的确认；false：未完成更新至最新回源 IP 的确认；注意：本参数返回 false 时，请及时确认您的源站防火墙配置是否已更新至最新的回源 IP 网段，以避免出现回源失败。 */
  IsPlaned?: string;
}

/** 多通道安全网关线路信息 */
declare interface MultiPathGatewayLine {
  /** 线路 ID ， 其中 line-0 和 line-1 为系统内置线路 ID，取值有: line-0：直连线路，不支持添加、编辑和删除； line-1： EdgeOne 四层代理线路，支持修改实例和规则，不支持删除； line-2 及以上：EdgeOne 四层代理线路或者自定义线路，支持修改、删除实例和规则。 */
  LineId?: string;
  /** 线路类型，取值有：direct ：直连线路，不支持编辑、不支持删除；proxy ：EdgeOne 四层代理线路，支持编辑修改实例和规则，不支持删除；custom ：自定义线路，支持编辑、支持删除。 */
  LineType?: string;
  /** 线路地址，格式为 host:port 。 */
  LineAddress?: string;
  /** 四层代理实例 ID ，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）返回。 */
  ProxyId?: string;
  /** 转发规则 ID ，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）返回。 */
  RuleId?: string;
}

/** 当回源 IP 网段发生更新时，该字段会返回下一个版本将要生效的回源 IP 网段，包含与当前生效的回源 IP 网段的对比。 */
declare interface MultiPathGatewayNextOriginACL {
  /** 版本号。 */
  Version?: number;
  /** 回源 IP 网段详情。 */
  EntireAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 MultiPathGatewayCurrentOrginACL 中回源 IP 网段新增的部分。 */
  AddedAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 MultiPathGatewayCurrentOrginACL 中回源 IP 网段删减的部分。 */
  RemovedAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 MultiPathGatewayCurrentOrginACL 中回源 IP 网段无变化的部分。 */
  NoChangeAddresses?: Addresses;
}

/** 多通道网关示例实例与回源 IP 网段的绑定关系，以及回源 IP 网段详情。 */
declare interface MultiPathGatewayOriginACLInfo {
  /** 当前生效的回源 IP 网段。 */
  MultiPathGatewayCurrentOriginACL?: MultiPathGatewayCurrentOriginACL;
  /** 当回源 IP 网段发生更新时，该字段会返回下一个版本将要生效的回源 IP 网段，包含与当前回源 IP 网段的对比。无更新时该字段为空。 */
  MultiPathGatewayNextOriginACL?: MultiPathGatewayNextOriginACL;
}

/** HTTPS 双向认证。 */
declare interface MutualTLS {
  /** 双向认证配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 双向认证证书列表。注意：MutualTLS 在 ModifyHostsCertificate 作为入参使用时，该参数传入对应证书的 CertId 即可。您可以前往 [SSL 证书列表](https://console.cloud.tencent.com/ssl) 查看 CertId。 */
  CertInfos?: CertificateInfo[];
}

/** NS 接入类型站点参数详情。 */
declare interface NSDetail {
  /** 是否开启 CNAME 加速，取值有： enabled：开启； disabled：关闭。 */
  CnameSpeedUp?: string;
  /** 是否存在同名站点，取值有： 0：不存在同名站点； 1：已存在同名站点。 */
  IsFake?: number;
  /** 归属权验证信息。针对 NS 接入类型的站点，将当前的 NS 服务器切换至腾讯云 EdgeOne 指定的 NS 服务器，即视为通过归属权验证。详情请参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789) 。 */
  OwnershipVerification?: OwnershipVerification;
  /** 由 EdgeOne 检测到的站点当前正在使用的 NS 服务器列表。 */
  OriginalNameServers?: string[];
  /** 腾讯云 EdgeOne 分配的 NS 服务器列表。需要将当前站点 NS 服务器指向该地址，站点才能生效。 */
  NameServers?: string[];
  /** 用户自定义 NS 服务器域名信息。如果启用了自定义 NS 服务，需要在域名注册厂商内将 NS 指向该地址。 */
  VanityNameServers?: VanityNameServers;
  /** 用户自定义 NS 服务器对应的 IP 地址信息。 */
  VanityNameServersIps?: VanityNameServersIps[];
}

/** 网络错误日志记录配置项 */
declare interface NetworkErrorLogging {
  /** 是否开启网络错误日志记录配置，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 网络错误日志记录配置项。 */
declare interface NetworkErrorLoggingParameters {
  /** 网络错误日志记录配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 当回源 IP 网段发生更新时，该字段会返回下一个版本将要生效的回源 IP 网段，包含与当前生效的回源 IP 网段的对比。 */
declare interface NextOriginACL {
  /** 版本号。 */
  Version?: string;
  /** 版本生效时间，时间是北京时间 UTC+8， 遵循 ISO 8601 标准的日期和时间格式。 */
  PlannedActiveTime?: string;
  /** 回源 IP 网段详情。 */
  EntireAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 CurrentOrginACL 中回源 IP 网段新增的部分。 */
  AddedAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 CurrentOrginACL 中回源 IP 网段删减的部分。 */
  RemovedAddresses?: Addresses;
  /** 最新回源 IP 网段相较于 CurrentOrginACL 中回源 IP 网段无变化的部分。 */
  NoChangeAddresses?: Addresses;
}

/** 不缓存配置 */
declare interface NoCache {
  /** 不缓存配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 规则引擎常规类型的动作 */
declare interface NormalAction {
  /** 功能名称，功能名称填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
  Action: string;
  /** 参数。 */
  Parameters: RuleNormalActionParams[];
}

/** NS 接入，切换 DNS 服务器所需的信息。 */
declare interface NsVerification {
  /** NS 接入时，分配给用户的 DNS 服务器地址，需要将域名的 NameServer 切换至该地址。 */
  NameServers?: string[];
}

/** OCSP 装订配置参数。 */
declare interface OCSPStaplingParameters {
  /** OCSP 装订配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 离线缓存是否开启 */
declare interface OfflineCache {
  /** 离线缓存是否开启，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 离线缓存是否开启。 */
declare interface OfflineCacheParameters {
  /** 离线缓存开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 源站配置。 */
declare interface Origin {
  /** 主源站列表。 */
  Origins?: string[];
  /** 备源站列表。 */
  BackupOrigins?: string[];
  /** 回源协议配置，取值有：http：强制 http 回源；follow：协议跟随回源；https：强制 https 回源。 */
  OriginPullProtocol?: string;
  /** 源站为腾讯云 COS 时，是否为私有访问 bucket，取值有：on：私有访问；off：公共访问。 */
  CosPrivateAccess?: string;
}

/** 需要配置特定回源 IP 网段回源的实例。 */
declare interface OriginACLEntity {
  /** 实例类型，取值有：- l7：七层加速域名；- l4：四层代理实例。 */
  Type: string;
  /** 实例详情，取值有：- 当 Type = l7 时，请填写七层加速域名；- 当 Type = l4 时，请填写四层代理实例 ID。 */
  Instances: string[];
  /** 操作模式，取值有：enable：启用；disable：停用。 */
  OperationMode: string;
}

/** 回源 IP 网段版本信息。 */
declare interface OriginACLFamilyInfo {
  /** 源站防护版本号。格式说明：标准版本：gaz-xxxxx：全球；mlc-xxxxx：中国；emc-xxxxx：海外(全球不含中国)；精简版(平台级版本)：plat-gaz-xxxxxx：精简全球版；plat-mlc-xxxxxx：精简中国版；plat-emc-xxxxxx：精简海外(全球不含中国)版；缩写说明：gaz：Global AZ Availability Zone;mlc：mainlandChina;emc：Exclude mainlandChina. */
  Version?: string;
  /** 版本生效时间，时间是北京时间 UTC+8， 遵循 ISO 8601 标准的日期和时间格式。 */
  ActiveTime?: string;
  /** 回源 IP 网段详情。 */
  EntireAddresses?: Addresses;
  /** 源站防护回源ACL控制域。取值说明如下：gaz：标准全球可用区控制域；mlc：标准中国大陆可用区控制域；emc：标准全球(不含中国大陆)可用区控制域；plat-gaz：精简全球可用区控制域；plat-mlc：精简中国大陆可用区控制域；plat-emc：精简全球(不含中国大陆)可用区控制域； */
  OriginACLFamily?: string;
}

/** 七层加速域名/四层代理实例与回源 IP 网段的绑定关系，同时包含回源 IP 网段详情和选择可切换的回源 IP 网段列表。 */
declare interface OriginACLInfo {
  /** 七层加速域名源站防护模式，取值有：all：自动纳入防护模式，站点内所有七层加速域名已纳入源站防护列表，包含后续新增的七层加速域名；specific：指定加入防护模式，仅防护已绑定的七层加速域名。 */
  L7EnableMode?: string;
  /** 启用了特定回源 IP 网段回源的七层加速域名列表。源站防护未开启时为空。 */
  L7Hosts?: string[];
  /** 四层代理实例源站防护模式，取值有：all：自动纳入防护模式，站点内所有四层代理实例已纳入源站防护列表，包含后续新增的四层代理实例；specific：指定加入防护模式，仅防护已绑定的四层代理实例。 */
  L4EnableMode?: string;
  /** 启用了特定回源 IP 网段回源的四层代理实例列表。源站防护未开启时为空。 */
  L4ProxyIds?: string[];
  /** 当前生效的回源 IP 网段。源站防护未开启时为空。 */
  CurrentOriginACL?: CurrentOriginACL | null;
  /** 当回源 IP 网段发生更新时，该字段会返回下一个版本将要生效的回源 IP 网段，包含与当前回源 IP 网段的对比。无更新或者源站防护未开启时该字段为空。 */
  NextOriginACL?: NextOriginACL | null;
  /** 源站防护状态，取值有：online：已生效；offline：已停用；updating: 配置部署中。 */
  Status?: string;
  /** 源站防护回源ACL控制域。 */
  OriginACLFamily?: string;
}

/** 回源鉴权参数。 */
declare interface OriginAuthenticationParameters {
  /** 回源鉴权请求属性。 */
  RequestProperties: OriginAuthenticationRequestProperties[];
}

/** 回源鉴权请求属性。 */
declare interface OriginAuthenticationRequestProperties {
  /** 设置回源鉴权参数类型，取值有：QueryString：表示设置回源鉴权参数类型为查询字符串；Header：表示设置回源鉴权参数类型为请求头。 */
  Type: string;
  /** 设置回源鉴权类型对应的参数名称。 */
  Name: string;
  /** 设置回源鉴权类型对应的参数值。 */
  Value: string;
}

/** HTTPS 源站证书校验的模式。 */
declare interface OriginCertificateVerify {
  /** 源站证书校验模式。取值有：disable:禁用源站证书校验。custom_ca:使用指定受信任 CA 证书校验。 */
  VerificationMode: string;
  /** 指定受信任的 CA 证书列表，源站证书需要由该 CA 签发才能校验通过。 注意：仅当 VerificationMode 为 custom_ca 时，需要传入该参数，指定受信任的CA证书信息。OriginCertificateVerify 在 ModifyHostsCertificate 作为入参使用时，该参数传入对应证书的 CertId 即可。您可以前往 [SSL 证书列表](https://console.cloud.tencent.com/ssl) 查看 CertId。 */
  CustomCACerts?: CertificateInfo[];
}

/** 加速域名源站信息。 */
declare interface OriginDetail {
  /** 源站类型，取值有：IP_DOMAIN：IPV4、IPV6 或域名类型源站；COS：腾讯云 COS 对象存储源站；AWS_S3：AWS S3 对象存储源站；ORIGIN_GROUP：源站组类型源站；VOD：云点播；SPACE：源站卸载，当前仅白名单开放；LB：负载均衡，当前仅白名单开放。 */
  OriginType?: string;
  /** 源站地址，根据 OriginType 的取值分为以下情况：当 OriginType = IP_DOMAIN 时，该参数为 IPv4、IPv6 地址或域名；当 OriginType = COS 时，该参数为 COS 桶的访问域名；当 OriginType = AWS_S3，该参数为 S3 桶的访问域名；当 OriginType = ORIGIN_GROUP 时，该参数为源站组 ID；如果引用了其它站点的源站组，格式为{源站组 ID}@{ZoneID}。例如：og-testorigin@zone-38moq1z10wwwy当 OriginType = VOD 时，该参数请填写云点播应用 ID ；当 OriginType = LB 时，该参数请填写负载均衡实例 ID，该功能当前仅白名单开放；如果引用了其它站点的负载均衡，格式为{负载均衡 ID}@{ZoneID}。例如：lb-2rxpamcyqfzg@zone-38moq1z10wwwy当 OriginType = SPACE 时，该参数请填写源站卸载空间 ID，该功能当前仅白名单开放。 */
  Origin?: string;
  /** 备用源站组 ID，该参数仅在 OriginType = ORIGIN_GROUP 且配置了备源站组时会生效。 */
  BackupOrigin?: string;
  /** 主源源站组名称，当 OriginType = ORIGIN_GROUP 时该参数会返回值。 */
  OriginGroupName?: string;
  /** 备用源站组名称，该参数仅当 OriginType = ORIGIN_GROUP 且配置了备用源站组时会生效。 */
  BackOriginGroupName?: string;
  /** 指定是否允许访问私有对象存储源站，该参数仅当源站类型OriginType = COS 或 AWS_S3 时会生效，取值有：on：使用私有鉴权；off：不使用私有鉴权。不填写，默认值为 off。 */
  PrivateAccess?: string;
  /** 私有鉴权使用参数，该参数仅当源站类型 PrivateAccess = on 时会生效。 */
  PrivateParameters?: PrivateParameter[] | null;
  /** 当前配置的回源 HOST 头。 */
  HostHeader?: string;
  /** MO 子应用 ID */
  VodeoSubAppId?: number;
  /** MO 分发范围，取值有： All：全部 Bucket：存储桶 */
  VodeoDistributionRange?: string;
  /** MO 存储桶 ID，分发范围(DistributionRange)为存储桶(Bucket)时必填 */
  VodeoBucketId?: string;
  /** 云点播回源范围，当 OriginType = VOD 时该参数会返回值。取值有:all：当前源站对应的云点播应用内所有文件，默认值为 all； bucket：当前源站对应的云点播应用下指定某一个存储桶内的文件。通过参数 VodBucketId 来指定存储桶。 */
  VodOriginScope?: string;
  /** 云点播存储桶 ID，该参数当 OriginType = VOD 且 VodOriginScope = bucket 时必填。数据来源：云点播专业版应用下存储桶的存储 ID 。 */
  VodBucketId?: string;
}

/** 源站组信息 */
declare interface OriginGroup {
  /** 源站组ID。 */
  GroupId?: string;
  /** 源站组名称。 */
  Name?: string;
  /** 源站组类型，取值有：GENERAL：通用型源站组；HTTP： HTTP专用型源站组。 */
  Type?: string;
  /** 源站记录信息。 */
  Records?: OriginRecord[];
  /** 源站组被引用实例列表。 */
  References?: OriginGroupReference[];
  /** 源站组创建时间。 */
  CreateTime?: string;
  /** 源站组更新时间。 */
  UpdateTime?: string;
  /** 回源Host Header。 */
  HostHeader?: string;
}

/** 源站组健康状态。 */
declare interface OriginGroupHealthStatus {
  /** 源站组 ID。 */
  OriginGroupID?: string;
  /** 源站组名。 */
  OriginGroupName?: string;
  /** 源站组类型，取值有：HTTP：HTTP 专用型；GENERAL：通用型。 */
  OriginType?: string;
  /** 优先级。 */
  Priority?: string;
  /** 源站组里各源站的健康状态。 */
  OriginHealthStatus?: OriginHealthStatus[];
}

/** 源站组健康状态详情。 */
declare interface OriginGroupHealthStatusDetail {
  /** 源站组 ID。 */
  OriginGroupId?: string;
  /** 根据所有探测区域的结果综合决策出来的源站组下各个源站的健康状态。超过一半的地域判定该源站不健康，则对应状态为不健康，否则为健康。 */
  OriginHealthStatus?: OriginHealthStatus[];
  /** 各个健康检查区域下源站的健康状态。 */
  CheckRegionHealthStatus?: CheckRegionHealthStatus[];
}

/** 负载均衡实例中需要绑定的源站组和优先级关系。 */
declare interface OriginGroupInLoadBalancer {
  /** 优先级，填写格式为 "priority_" + "数字"，最高优先级为 "priority_1"。参考取值有：priority_1：第一优先级；priority_2：第二优先级；priority_3：第三优先级。其他优先级可以将数字递增，最多可以递增至 "priority_10"。 */
  Priority: string;
  /** 源站组 ID。 */
  OriginGroupId: string;
}

/** 源站组引用服务。 */
declare interface OriginGroupReference {
  /** 引用服务类型，取值有：acceleration-domain: 加速域名；rule-engine: 规则引擎；load-balancer: 负载均衡；application-proxy: 四层代理。 */
  InstanceType?: string;
  /** 引用类型的实例ID。 */
  InstanceId?: string;
  /** 引用类型的实例名称。 */
  InstanceName?: string;
  /** 引用站点ID。 */
  ZoneId?: string;
  /** 引用站点名称。 */
  ZoneName?: string;
  /** 引用站点别名。 */
  AliasZoneName?: string;
}

/** 源站组里的源站健康状态。 */
declare interface OriginHealthStatus {
  /** 源站。 */
  Origin?: string;
  /** 源站健康状态，取值有：Healthy：健康；Unhealthy：不健康；Undetected：未探测到数据。 */
  Healthy?: string;
}

/** 加速域名源站信息。 */
declare interface OriginInfo {
  /** 源站类型，取值有：IP_DOMAIN：IPV4、IPV6 或域名类型源站；COS：腾讯云 COS 对象存储源站；AWS_S3：AWS S3 对象存储源站；ORIGIN_GROUP：源站组类型源站；VOD：云点播；SPACE：源站卸载，当前仅白名单开放；LB：负载均衡，当前仅白名单开放。 */
  OriginType: string;
  /** 源站地址，根据 OriginType 的取值分为以下情况：当 OriginType = IP_DOMAIN 时，该参数为 IPv4、IPv6 地址或域名；当 OriginType = COS 时，该参数为 COS 桶的访问域名；当 OriginType = AWS_S3，该参数为 S3 桶的访问域名；当 OriginType = ORIGIN_GROUP 时，该参数为源站组 ID；支持跨站点引用其他站点的源站组 ID当 OriginType = VOD 时，该参数为云点播应用 ID；当 OriginType = LB 时，该参数为负载均衡实例 ID，该功能当前仅白名单开放；支持跨站点引用其他站点的负载均衡实例 ID；当 OriginType = SPACE 时，该参数为源站卸载空间 ID，该功能当前仅白名单开放。 */
  Origin: string;
  /** 备用源站组 ID，该参数仅在 OriginType = ORIGIN_GROUP 时生效，该字段为旧版能力，调用后控制台无法进行配置修改，如需使用请提交工单咨询。 */
  BackupOrigin?: string;
  /** 指定是否允许访问私有对象存储源站，该参数仅当源站类型 OriginType = COS 或 AWS_S3 时会生效，取值有：on：使用私有鉴权；off：不使用私有鉴权。不填写时，默认值为off。 */
  PrivateAccess?: string;
  /** 私有鉴权使用参数，该参数仅当源站类型 PrivateAccess = on 时会生效。 */
  PrivateParameters?: PrivateParameter[];
  /** 自定义回源 HOST 头，该参数仅当 OriginType = IP_DOMAIN 时生效。当 OriginType 是其它类型源站时，不需要传入该参数，否则会报错。当 OriginType = COS 或 AWS_S3 时，回源 HOST 头将与源站域名保持一致。当 OriginType = ORIGIN_GROUP 时，回源 HOST 头遵循源站组内配置，如果没有配置则默认为加速域名。当 OriginType = VOD 或 SPACE 时，无需配置该头部，按对应的回源域名生效。 */
  HostHeader?: string;
  /** VODEO 子应用 ID。该参数当 OriginType = VODEO 时必填。 */
  VodeoSubAppId?: number;
  /** VODEO 分发范围，该参数当 OriginType = VODEO 时必填。取值有： All：当前应用下所有存储桶； Bucket：指定的某一个存储桶。 */
  VodeoDistributionRange?: string;
  /** VODEO 存储桶 ID，该参数当 OriginType = VODEO 且 VodeoDistributionRange = Bucket 时必填。 */
  VodeoBucketId?: string;
  /** 云点播回源范围，该参数当 OriginType = VOD 时生效。取值有：all：当前源站对应的云点播应用内所有文件；bucket：当前源站对应的云点播应用下指定某一个存储桶内的文件，通过参数 VodBucketId 来指定存储桶。不填写时，默认值为 all。 */
  VodOriginScope?: string;
  /** VOD 存储桶 ID，该参数当 OriginType = VOD 且 VodOriginScope = bucket 时必填。数据来源：云点播专业版应用下存储桶的存储 ID 。 */
  VodBucketId?: string;
}

/** 对象存储源站私有鉴权参数。 */
declare interface OriginPrivateParameters {
  /** 鉴权参数 Access Key ID。 */
  AccessKeyId: string;
  /** 鉴权参数 Secret Access Key。 */
  SecretAccessKey: string;
  /** 鉴权版本。取值有：v2：v2版本；v4：v4版本。 */
  SignatureVersion: string;
  /** 存储桶地域。 */
  Region?: string;
}

/** 源站防护信息 */
declare interface OriginProtectionInfo {
  /** 站点ID。 */
  ZoneId?: string;
  /** 域名列表。 */
  Hosts?: string[];
  /** 代理ID列表。 */
  ProxyIds?: string[];
  /** 当前版本的IP白名单。 */
  CurrentIPWhitelist?: IPWhitelist | null;
  /** 该站点是否需要更新源站白名单，取值有：true ：需要更新IP白名单 ；false ：无需更新IP白名单。 */
  NeedUpdate?: boolean;
  /** 源站防护状态，取值有：online ：源站防护启用中 ；offline ：源站防护已停用 ；nonactivate ：源站防护未激活，仅在从未使用过源站防护功能的站点调用中返回。 */
  Status?: string;
  /** 站点套餐是否支持源站防护，取值有：true ：支持 ；false ：不支持。 */
  PlanSupport?: boolean;
  /** 最新IP白名单与当前IP白名单的对比。 */
  DiffIPWhitelist?: DiffIPWhitelist | null;
}

/** 回源 HTTPS 配置参数。 */
declare interface OriginPullProtocolParameters {
  /** 回源协议配置，取值有：http：使用 HTTP 协议回源；https：使用 HTTPS 协议回源；follow：协议跟随。 */
  Protocol?: string;
}

/** 源站组记录 */
declare interface OriginRecord {
  /** 源站记录值，不包含端口信息，可以为：IPv4，IPv6，域名格式。 */
  Record: string;
  /** 源站类型，取值有：IP_DOMAIN：IPV4、IPV6、域名类型源站；COS：COS源。AWS_S3：AWS S3对象存储源站。 */
  Type?: string;
  /** 源站记录ID。 */
  RecordId?: string;
  /** 【源站权重】：用于控制流量分配优先级的参数，取值范围：0-100（整数）：空值：不设置权重，系统按默认策略调度；0 值：明确设置权重为0，流量将不会分配到该源站，注意事项：必须确保至少有一个源站的权重值大于0；正常值：数值越大分配流量越多 ； */
  Weight?: number | null;
  /** 是否私有鉴权，当源站类型 RecordType=COS/AWS_S3 时生效，取值有：true：使用私有鉴权；false：不使用私有鉴权。不填写，默认值为：false。 */
  Private?: boolean;
  /** 私有鉴权参数，当源站类型Private=true时有效。 */
  PrivateParameters?: PrivateParameter[];
}

/** 该结构体表示各种场景、模式下，用于验证用户对站点域名的归属权内容。 */
declare interface OwnershipVerification {
  /** CNAME 、无域名接入时，使用 DNS 解析验证时所需的信息。详情参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789)。 */
  DnsVerification?: DnsVerification | null;
  /** CNAME 、无域名接入时，使用文件验证时所需的信息。详情参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789)。 */
  FileVerification?: FileVerification | null;
  /** NS 接入，切换 DNS 服务器所需的信息。详情参考 [修改 DNS 服务器](https://cloud.tencent.com/document/product/1552/90452)。 */
  NsVerification?: NsVerification | null;
}

/** 例外规则的详细模块配置。 */
declare interface PartialModule {
  /** 模块名称，取值为：managed-rule：托管规则 Id；managed-group：托管规则组；waf：待废弃，托管规则。 */
  Module?: string;
  /** 模块下的需要例外的具体规则ID列表。 */
  Include?: number[];
}

/** 套餐信息 */
declare interface Plan {
  /** 套餐类型。取值有：plan-trial: 试用版套餐；plan-personal: 个人版套餐；plan-basic: 基础版套餐；plan-standard: 标准版套餐；plan-enterprise-v2: 企业版套餐；plan-enterprise-model-a: 企业版 Model A 套餐；plan-enterprise: 旧企业版套餐；plan-makers-pro: Makers 专业版套餐；plan-makers-business: Makers 商业版套餐；枚举值：plan-trial： 试用版套餐plan-personal： 个人版套餐plan-basic： 基础版套餐plan-standard： 标准版套餐plan-enterprise-v2： 企业版套餐plan-enterprise-model-a： 企业版 Model A 套餐plan-enterprise： 旧企业版套餐plan-makers-pro： Makers 专业版套餐plan-makers-business： Makers 商业版套餐 */
  PlanType?: string;
  /** 套餐 ID。形如 edgeone-2y041pblwaxe。 */
  PlanId?: string;
  /** 服务区域，取值有：mainland: 中国大陆；overseas: 全球（不包括中国大陆）；global: 全球（包括中国大陆）。 */
  Area?: string;
  /** 自动续费开关。取值有：true: 已开启自动续费；false: 未开启自动续费。 */
  AutoRenewal?: boolean;
  /** 套餐状态，取值有：normal：正常状态；expiring-soon：即将到期状态；expired：到期状态；isolated：隔离状态；overdue-isolated：欠费隔离状态。 */
  Status?: string;
  /** 付费类型，取值有：0: 后付费；1: 预付费。 */
  PayMode?: number;
  /** 套餐绑定的站点信息，包括站点id和站点名称，站点状态。 */
  ZonesInfo?: ZoneInfo[];
  /** 套餐内智能加速请求数规格，单位：次。 */
  SmartRequestCapacity?: number;
  /** 套餐内VAU规格，单位：个。 */
  VAUCapacity?: number;
  /** 套餐内内容加速流量规格，单位：字节。 */
  AccTrafficCapacity?: number;
  /** 套餐内客户端认证流量规格，单位：字节。 */
  ClientAuthTrafficCapacity?: number;
  /** 套餐内智能加速流量规格，单位：字节。 */
  SmartTrafficCapacity?: number;
  /** 套餐内DDoS防护流量规格，单位：字节。 */
  DDoSTrafficCapacity?: number;
  /** 套餐内安全流量规格，单位：字节。 */
  SecTrafficCapacity?: number;
  /** 套餐内安全请求数规格，单位：次。 */
  SecRequestCapacity?: number;
  /** 套餐内四层加速流量规格，单位：字节。 */
  L4TrafficCapacity?: number;
  /** 套餐内中国大陆网络优化流量规格，单位：字节。 */
  CrossMLCTrafficCapacity?: number;
  /** 套餐是否允许绑定新站点，取值有：true: 允许绑定新站点；false: 不允许绑定新站点。 */
  Bindable?: string;
  /** 套餐生效时间。 */
  EnabledTime?: string;
  /** 套餐过期时间。 */
  ExpiredTime?: string;
  /** 套餐所支持的功能，取值有：ContentAcceleration：内容加速功能；SmartAcceleration：智能加速功能；L4：四层加速功能；Waf：高级 Web 防护；QUIC：QUIC功能；CrossMLC：中国大陆网络优化功能；ProcessMedia：媒体处理功能；L4DDoS：四层DDoS防护功能；L7DDoS功能只会出现以下所有规格中的一项L7DDoS.CM30G；七层DDoS防护功能-中国大陆30G保底带宽规格；L7DDoS.CM60G；七层DDoS防护功能-中国大陆60G保底带宽规格；L7DDoS.CM100G；七层DDoS防护功能-中国大陆100G保底带宽规格；L7DDoS.Anycast300G；七层DDoS防护功能-中国大陆以外Anycast300G保底带宽规格；L7DDoS.AnycastUnlimited；七层DDoS防护功能-中国大陆以外Anycast无上限全力防护规格；L7DDoS.CM30G_Anycast300G；七层DDoS防护功能-中国大陆30G保底带宽规格，中国大陆以外Anycast300G保底带宽规格；L7DDoS.CM60G_Anycast300G；七层DDoS防护功能-中国大陆60G保底带宽规格，中国大陆以外Anycast300G保底带宽规格；L7DDoS.CM100G_Anycast300G；七层DDoS防护功能-中国大陆100G保底带宽规格，中国大陆以外Anycast300G保底带宽规格；L7DDoS.CM30G_AnycastUnlimited；七层DDoS防护功能-中国大陆30G保底带宽规格，中国大陆以外Anycast无上限全力防护规格；L7DDoS.CM60G_AnycastUnlimited；七层DDoS防护功能-中国大陆60G保底带宽规格，中国大陆以外Anycast无上限全力防护规格；L7DDoS.CM100G_AnycastUnlimited；七层DDoS防护功能-中国大陆100G保底带宽规格，中国大陆以外Anycast无上限全力防护规格； */
  Features?: string[];
}

/** edgeone套餐信息 */
declare interface PlanInfo {
  /** 结算货币类型，取值有： CNY ：人民币结算； USD ：美元结算。 */
  Currency: string;
  /** 套餐所含流量，该流量数值为安全加速流量，内容加速流量和智能加速流量的总和（单位：字节）。 */
  Flux: number;
  /** 结算周期，取值有： y ：按年结算； m ：按月结算； h ：按小时结算； M ：按分钟结算； s ：按秒结算。 */
  Frequency: string;
  /** 套餐类型，取值有： sta ：全球内容分发网络（不包括中国大陆）标准版套餐； sta_with_bot ：全球内容分发网络（不包括中国大陆）标准版套餐附带bot管理； sta_cm ：中国大陆内容分发网络标准版套餐； sta_cm_with_bot ：中国大陆内容分发网络标准版套餐附带bot管理； sta_global ：全球内容分发网络（包括中国大陆）标准版套餐； sta_global_with_bot ：全球内容分发网络（包括中国大陆）标准版套餐附带bot管理； ent ：全球内容分发网络（不包括中国大陆）企业版套餐； ent_with_bot ： 全球内容分发网络（不包括中国大陆）企业版套餐附带bot管理； ent_cm ：中国大陆内容分发网络企业版套餐； ent_cm_with_bot ：中国大陆内容分发网络企业版套餐附带bot管理； ent_global ：全球内容分发网络（包括中国大陆）企业版套餐； ent_global_with_bot ：全球内容分发网络（包括中国大陆）企业版套餐附带bot管理。 */
  PlanType: string;
  /** 套餐价格（单位：分）。 */
  Price: number;
  /** 套餐所含请求次数，该请求次数为安全加速请求次数。（单位：次）。 */
  Request: number;
  /** 套餐所能绑定的站点个数。 */
  SiteNumber: number;
  /** 套餐加速区域类型，取值有： mainland ：中国大陆； overseas ：全球（不包括中国大陆）； global ：全球（包括中国大陆）。 */
  Area: string;
}

/** POST请求上传文件流式传输最大限制 */
declare interface PostMaxSize {
  /** 是否开启 POST 请求上传文件限制，平台默认为限制为32MB，取值有：on：开启限制；off：关闭限制。 */
  Switch: string;
  /** 最大限制，该字段仅在 Switch 为 on 时生效，取值在 1MB 和 800MB 之间，单位字节。 */
  MaxSize?: number;
}

/** POST 请求上传文件流式传输最大限制。 */
declare interface PostMaxSizeParameters {
  /** 是否开启 POST 请求上传文件限制，单位为 Byte，平台默认为限制为 32 * 220 Byte，取值有：on：开启限制；off：关闭限制。 */
  Switch?: string;
  /** POST 请求上传文件流式传输最大限制，该字段仅在 Switch 为 on 时生效，取值在 1MB 和 800MB 之间，单位字节。 */
  MaxSize?: number;
}

/** 回源限速限制详情。 */
declare interface PrefetchOriginLimit {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 加速域名。 */
  DomainName?: string;
  /** 回源限速限制的加速区域。预热时，该加速区域将会受到配置的Bandwidth值限制。取值有：Overseas：全球可用区（不含中国大陆）；MainlandChina：中国大陆可用区。 */
  Area?: string;
  /** 回源限速带宽。预热时回到源站的带宽上限值，取值范围 100 - 100,000，单位 Mbps。 */
  Bandwidth?: number;
  /** 回源限速限制创建的时间。 */
  CreateTime?: string;
  /** 回源限速限制更新的时间。 */
  UpdateTime?: string;
}

/** 预付费套餐计费参数 */
declare interface PrepaidPlanParam {
  /** 订阅预付费套餐的周期，单位：月，取值有：1，2，3，4，5，6，7，8，9，10，11，12，24，36。不填写使用默认值 1。 */
  Period?: number;
  /** 预付费套餐的自动续费标志，取值有： on：开启自动续费； off：不开启自动续费。不填写使用默认值 off，自动续费时，默认续费1个月。 */
  RenewFlag?: string;
}

/** 对象存储源站私有鉴权参数 */
declare interface PrivateParameter {
  /** 私有鉴权参数名称，取值有：AccessKeyId：鉴权参数 Access Key ID；SecretAccessKey：鉴权参数 Secret Access Key；SignatureVersion：鉴权版本，v2 或者 v4；Region：存储桶地域。 */
  Name: string;
  /** 私有鉴权参数值。 */
  Value: string;
}

/** QUIC 配置项。 */
declare interface QUICParameters {
  /** QUIC 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 查询条件 */
declare interface QueryCondition {
  /** 筛选条件的key。 */
  Key: string;
  /** 查询条件操作符，操作类型有：equals: 等于；notEquals: 不等于；include: 包含；notInclude: 不包含; startWith: 开始的值是value；notStartWith: 不以value的值开始；endWith: 结尾是value值；notEndWith: 不以value的值结尾。 */
  Operator: string;
  /** 筛选条件的值。 */
  Value: string[];
}

/** CacheKey中包含请求参数 */
declare interface QueryString {
  /** CacheKey是否由QueryString组成，取值有：on：是；off：否。 */
  Switch: string;
  /** CacheKey使用QueryString的方式，取值有：includeCustom：使用部分url参数；excludeCustom：排除部分url参数。 */
  Action?: string;
  /** 使用/排除的url参数数组。 */
  Value?: string[];
}

/** Quic配置项 */
declare interface Quic {
  /** 是否开启 Quic 配置，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 刷新/预热 可用量及配额 */
declare interface Quota {
  /** 单次批量提交配额上限。 */
  Batch: number;
  /** 每日提交配额上限。 */
  Daily: number;
  /** 每日剩余的可提交配额。 */
  DailyAvailable: number;
  /** 刷新预热缓存类型，取值有： purge_prefix：按前缀刷新； purge_url：按URL刷新； purge_host：按Hostname刷新； purge_all：刷新全部缓存内容； purge_cache_tag：按CacheTag刷新； prefetch_url：按URL预热。 */
  Type: string;
}

/** 分片回源配置参数。 */
declare interface RangeOriginPullParameters {
  /** 分片回源开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** 速率限制规则 */
declare interface RateLimitConfig {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 速率限制-用户规则列表。如果为null，默认使用历史配置。 */
  RateLimitUserRules?: RateLimitUserRule[];
  /** 速率限制模板功能。如果为null，默认使用历史配置。 */
  RateLimitTemplate?: RateLimitTemplate;
  /** 智能客户端过滤。如果为null，默认使用历史配置。 */
  RateLimitIntelligence?: RateLimitIntelligence;
  /** 速率限制-托管定制规则。如果为null，默认使用历史配置。 */
  RateLimitCustomizes?: RateLimitUserRule[];
}

/** 智能客户端过滤 */
declare interface RateLimitIntelligence {
  /** 功能开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 执行动作，取值有：monitor：观察；alg：挑战。 */
  Action: string;
  /** 规则id，仅出参使用。 */
  RuleId?: number;
}

/** 速率限制模板 */
declare interface RateLimitTemplate {
  /** 模板等级名称，取值有：sup_loose：超级宽松；loose：宽松；emergency：紧急；normal：适中；strict：严格；close：关闭，仅精准速率限制生效。 */
  Mode: string;
  /** 模板处置方式，取值有：alg：JavaScript挑战；monitor：观察。不填写默认取alg。 */
  Action?: string;
  /** 模板值详情。仅出参返回。 */
  RateLimitTemplateDetail?: RateLimitTemplateDetail;
}

/** 模板当前详细配置 */
declare interface RateLimitTemplateDetail {
  /** 模板等级名称，取值有：sup_loose：超级宽松；loose：宽松；emergency：紧急；normal：适中；strict：严格；close：关闭，仅精准速率限制生效。 */
  Mode: string;
  /** 唯一id。 */
  ID: number;
  /** 模板处置方式，取值有：alg：JavaScript挑战；monitor：观察。 */
  Action: string;
  /** 惩罚时间，取值范围0-2天，单位秒。 */
  PunishTime: number;
  /** 统计阈值，单位是次，取值范围0-4294967294。 */
  Threshold: number;
  /** 统计周期，取值范围0-120秒。 */
  Period: number;
}

/** RateLimit规则 */
declare interface RateLimitUserRule {
  /** 速率限制统计阈值，单位是次，取值范围0-4294967294。 */
  Threshold: number;
  /** 速率限制统计时间，取值范围 10/20/30/40/50/60 单位是秒。 */
  Period: number;
  /** 规则名，只能以英文字符，数字，下划线组合，且不能以下划线开头。 */
  RuleName: string;
  /** 处置动作，取值有： monitor：观察； drop：拦截； redirect：重定向； page：指定页面；alg：JavaScript 挑战。 */
  Action: string;
  /** 惩罚时长，0-2天。 */
  PunishTime: number;
  /** 处罚时长单位，取值有：second：秒；minutes：分钟；hour：小时。 */
  PunishTimeUnit: string;
  /** 规则状态，取值有：on：生效；off：不生效。默认 on 生效。 */
  RuleStatus: string;
  /** 规则详情。 */
  AclConditions: AclCondition[];
  /** 规则权重，取值范围0-100。 */
  RulePriority: number;
  /** 规则 Id。仅出参使用。 */
  RuleID?: number;
  /** 过滤词，取值有：sip：客户端 ip。默认为空字符串。 */
  FreqFields?: string[];
  /** 更新时间。仅出参使用。修改时默认为当前时间。 */
  UpdateTime?: string;
  /** 统计范围。取值有：source_to_eo：（响应）源站到 EdgeOne；client_to_eo：（请求）客户端到 EdgeOne。默认为 source_to_eo。 */
  FreqScope?: string[];
  /** 自定义返回页面的名称。Action 是 page 时必填，且不能为空。 */
  Name?: string;
  /** 自定义响应 Id。该 Id 可通过查询自定义错误页列表接口获取。默认值为default，使用系统默认页面。Action 是 page 时必填，且不能为空。 */
  CustomResponseId?: string;
  /** 自定义返回页面的响应码。Action 是 page 时必填，且不能为空，取值: 100~600，不支持 3xx 响应码。默认值：567。 */
  ResponseCode?: number;
  /** 重定向时候的地址。Action 是 redirect 时必填，且不能为空。 */
  RedirectUrl?: string;
}

/** 速率限制的具体配置。 */
declare interface RateLimitingRule {
  /** 精准速率限制的 ID。通过规则 ID 可支持不同的规则配置操作： 增加新规则：ID 为空或不指定 ID 参数；修改已有规则：指定需要更新/修改的规则 ID；删除已有规则：RateLimitingRules 参数中，Rules 列表中未包含的已有规则将被删除。 */
  Id?: string;
  /** 精准速率限制的名称。 */
  Name?: string;
  /** 精准速率限制的具体内容，需符合表达式语法，详细规范参见产品文档。 */
  Condition?: string;
  /** 限速方式。在统计时间窗口 CountingPeriod 内，对满足特征 CountBy 的请求，支持配置以下限速方式：Block: 阻断访问源。当统计次数超过阈值 MaxRequestThreshold 时，在 ActionDuration 时长内，对满足特征的所有后续请求执行 Action 处置；Throttle: 仅处置超额请求。当统计次数超过阈值 MaxRequestThreshold 时，仅对超过阈值的请求执行 Action 处置，窗口结束后停止处置。此时，ActionDuration 参数将被忽略。默认值为 Block。 */
  Mode?: string;
  /** 速率阈值请求特征的匹配方式， 当 Enabled 为 on 时，此字段必填。当条件有多个时，将组合多个条件共同进行统计计算，条件最多不可超过5条。取值有：http.request.ip：客户端 IP；http.request.xff_header_ip：客户端 IP（优先匹配 XFF 头部）；http.request.uri.path：请求的访问路径；http.request.cookies['session']：名称为 session 的 Cookie，其中 session 可替换为自己指定的参数；http.request.headers['user-agent']：名称为 user-agent 的 HTTP 头部，其中 user-agent 可替换为自己指定的参数；http.request.ja3：请求的 JA3 指纹；http.request.ja4：请求的 JA4 指纹；http.request.uri.query['test']：名称为 test 的 URL 查询参数，其中 test 可替换为自己指定的参数。 */
  CountBy?: string[];
  /** 精准速率限制在时间范围内的累计拦截次数，取值范围 1 ~ 100000。 */
  MaxRequestThreshold?: number;
  /** 统计的时间窗口，取值有：1s：1秒；5s：5秒；10s：10秒；20s：20秒；30s：30秒；40s：40秒；50s：50秒；1m：1分钟；2m：2分钟；5m：5分钟；10m：10分钟；1h：1小时。 */
  CountingPeriod?: string;
  /** Action 动作的持续时长，单位仅支持：s：秒，取值 1 ~ 120；m：分钟，取值 1 ~ 120；h：小时，取值 1 ~ 48；d：天，取值 1 ~ 30。当 Mode 为 Throttle 时，此参数将被忽略，不会生效。 */
  ActionDuration?: string;
  /** 精准速率限制的处置方式。SecurityAction.Name 取值范围如下：Allow：放行，其中 AllowActionParameters 支持 MinDelayTime 和 MaxDelayTime 配置；Deny：拦截，其中 DenyActionParameters 中支持 ReturnCustomPage 和 Stall 配置；Monitor：观察；Challenge：挑战，其中 ChallengeActionParameters.ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Redirect：重定向至URL。 */
  Action?: SecurityAction;
  /** 精准速率限制的优先级，范围是 0 ~ 100，默认为 0。 */
  Priority?: number;
  /** 精准速率限制规则是否开启。取值有：on：开启；off：关闭。 */
  Enabled?: string;
}

/** 精准速率限制的配置 */
declare interface RateLimitingRules {
  /** 精准速率限制的定义列表。使用 ModifySecurityPolicy 修改 Web 防护配置时: 若未指定 Rules 参数，或 Rules 参数长度为零：清空所有精准速率限制配置。 若 SecurityPolicy 参数中，未指定 RateLimitingRules 参数值：保持已有自定义规则配置，不做修改。 */
  Rules?: RateLimitingRule[];
}

/** 实时日志投递任务。 */
declare interface RealtimeLogDeliveryTask {
  /** 实时日志投递任务 ID。 */
  TaskId?: string;
  /** 实时日志投递任务的名称。 */
  TaskName?: string;
  /** 实时日志投递任务的状态，取值有： enabled: 已启用； disabled: 已停用；deleted: 异常删除状态，请检查推送目的地是否还能正常接收日志。 */
  DeliveryStatus?: string;
  /** 实时日志投递任务类型，取值有： cls: 推送到腾讯云 CLS； custom_endpoint：推送到自定义 HTTP(S) 地址； s3：推送到 S3 兼容（兼容 SigV4 鉴权算法）的对象存储的地址；aws_s3：推送到 AWS S3 存储桶地址；edgeone_logstore：推送到 EdgeOne 日志库，作为 EdgeOne 日志分析 的数据来源。log_analysis：推送到 EdgeOne 日志分析。 */
  TaskType?: string;
  /** 实时日志投递任务对应的实体（七层域名或者四层代理实例）列表。取值示例如下： 七层域名：domain.example.com； 四层代理实例：sid-2s69eb5wcms7。 */
  EntityList?: string[];
  /** 数据投递类型，取值有： l7-access-logs：七层访问日志；application：四层代理日志； function：边缘函数运行日志； web-attack：托管规则日志； domain：站点加速日志； web-rateLiming：速率限制和 CC 攻击防护日志；web-rule：自定义规则日志； web-bot：Bot 管理日志。 */
  LogType?: string;
  /** 数据投递区域，取值有： mainland：中国大陆境内； overseas：全球（不含中国大陆）。 */
  Area?: string;
  /** 投递的预设字段列表。 */
  Fields?: string[];
  /** 投递的自定义字段列表。 */
  CustomFields?: CustomField[];
  /** 投递的自定义表达式字段列表。 */
  CustomExpressionFields?: CustomExpressionField[];
  /** 日志投递的过滤条件。 */
  DeliveryConditions?: DeliveryCondition[];
  /** 采样比例，采用千分制，取值范围为1-1000，例如：605 表示采样比例为 60.5%。 */
  Sample?: number;
  /** 日志投递的输出格式。出参为 null 时表示为默认格式，默认格式逻辑如下：当 TaskType 取值为 custom_endpoint 时，默认格式为多个 JSON 对象组成的数组，每个 JSON 对象为一条日志；当 TaskType 取值为 s3 时，默认格式为 JSON Lines。 */
  LogFormat?: LogFormat | null;
  /** CLS 的配置信息。 */
  CLS?: CLSTopic | null;
  /** 自定义 HTTP 服务的配置信息。 */
  CustomEndpoint?: CustomEndpoint | null;
  /** S3 兼容（兼容 SigV4 鉴权算法）的对象存储的配置信息。 */
  S3?: S3 | null;
  /** AWS S3 的对象存储的配置信息，使用 IAM 角色授权，免长期密钥，仅适用于 AWS 原生 S3 。 */
  AWSS3?: AWSS3 | null;
  /** 投递到 EdgeOne 日志库的配置信息。仅 TaskType = edgeone_logstore 或 TaskType = log_analysis 的任务有返回。 */
  LogStoreDeliveryInfo?: LogStoreDeliveryInfo | null;
  /** 创建时间。 */
  CreateTime?: string;
  /** 更新时间。 */
  UpdateTime?: string;
}

/** 安全执行动作为重定向时的附加参数。该参数用于指定在命中安全规则并执行重定向动作时，系统所采取的附加处置动作。不同处置动作由不同且固定的参数组合进行配置，系统将根据所配置的参数组合判定实际生效的处置动作类型。在同一次重定向执行过程中，仅允许配置并生效一种处置动作，多个处置动作对应的参数组合不可同时出现，否则视为非法配置。RedirectActionParameters 支持以下附加处置动作：重定向：将客户端请求重定向至指的目标 URL 。对应参数 URL。 */
declare interface RedirectActionParameters {
  /** 重定向的URL。 */
  URL: string;
}

/** 引用/被引用的实例信息。 */
declare interface ReferenceHolder {
  /** 站点ID。 */
  ZoneId: string;
  /** 实例类型，取值如下：acceleration-domain：加速域名； */
  Type: string;
  /** 被引用/引用的实例信息。 */
  Instance: string;
}

/** 预付费套餐自动续费配置项。 */
declare interface RenewFlag {
  /** 预付费套餐的自动续费标志，取值有： on：开启自动续费； off：不开启自动续费。 */
  Switch: string;
}

/** 正文传输超时时长的具体配置。 */
declare interface RequestBodyTransferTimeout {
  /** 正文传输超时时长，取值 5 ~ 120，单位仅支持秒（s）。 */
  IdleTimeout: string;
  /** 正文传输超时时长是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
}

/** 例外规则中的跳过字段配置 */
declare interface RequestFieldsForException {
  /** 跳过的具体字段。取值支持：body.json：JSON 请求内容；此时 Condition 支持 key、value, TargetField 支持 key、value，例如 { "Scope": "body.json", "Condition": "", "TargetField": "key" }，表示 JSON 请求内容所有参数跳过 WAF 扫描；cookie：Cookie；此时 Condition 支持 key、value, TargetField 支持 key、value，例如 { "Scope": "cookie", "Condition": "${key} in ['account-id'] and ${value} like ['prefix-*']", "TargetField": "value" }，表示 Cookie 参数名称等于account-id 并且参数值通配符匹配 prefix-* 跳过 WAF 扫描；header：HTTP 头部参数；此时 Condition 支持 key、value, TargetField 支持 key、value，例如 { "Scope": "header", "Condition": "${key} like ['x-auth-*']", "TargetField": "value" }，表示 header 参数名称通配符匹配 x-auth-* 跳过 WAF 扫描；uri.query：URL 编码内容/查询参数；此时 Condition 支持 key、value, TargetField 支持 key、value，例如 { "Scope": "uri.query", "Condition": "${key} in ['action'] and ${value} in ['upload', 'delete']", "TargetField": "value" }，表示 URL 编码内容/查询参数的参数名称等于 action 并且参数值等于 upload 或 delete 跳过 WAF 扫描；uri：请求路径URI；此时 Condition 必须为空， TargetField 支持 query、path、fullpath，例如 { "Scope": "uri", "Condition": "", "TargetField": "query" }，表示请求路径 URI 仅查询参数跳过 WAF 扫描；body：请求正文内容。此时 Condition 必须为空， TargetField 支持 fullbody、multipart，例如 { "Scope": "body", "Condition": "", "TargetField": "fullbody" }，表示请求正文内容为完整请求正文跳过 WAF 扫描； */
  Scope: string;
  /** 跳过的具体字段的表达式，需要符合表达式语法。Condition 支持表达式配置语法： 按规则的匹配条件表达式语法编写，支持引用 key、value。 支持 in、like 操作符，以及 and 逻辑组合。例如：${key} in ['x-trace-id']：参数名称等于x-trace-id。${key} in ['x-trace-id'] and ${value} like ['Bearer *']：参数名称等于x-trace-id并且参数值通配符匹配Bearer *。 */
  Condition: string;
  /** Scope 参数使用不同取值时，TargetField 表达式中支持的值如下： body.json：支持 key、value cookie：支持 key、value header：支持 key、value uri.query：支持 key、value uri：支持 path、query、fullpath body：支持 fullbody、multipart */
  TargetField: string;
}

/** 计费资源 */
declare interface Resource {
  /** 资源 ID。 */
  Id?: string;
  /** 付费模式，取值有：0：后付费。 */
  PayMode?: number;
  /** 创建时间。 */
  CreateTime?: string;
  /** 生效时间。 */
  EnableTime?: string;
  /** 失效时间。 */
  ExpireTime?: string;
  /** 套餐状态，取值有：normal：正常；isolated：隔离；destroyed：销毁。 */
  Status?: string;
  /** 询价参数。 */
  Sv?: Sv[];
  /** 是否自动续费，取值有：0：默认状态；1：自动续费；2：不自动续费。 */
  AutoRenewFlag?: number;
  /** 套餐关联资源 ID。 */
  PlanId?: string;
  /** 地域，取值有：mainland：中国大陆境内；overseas：中国大陆境外。global：全球。 */
  Area?: string;
  /** 资源类型，取值有：plan：套餐类型；pay-as-you-go：后付费类型。value-added：增值服务类型。 */
  Group?: string | null;
  /** 当前资源绑定的站点数量。 */
  ZoneNumber?: number | null;
  /** 资源标记类型，取值有：vodeo：vodeo资源。 */
  Type?: string;
}

/** 单连接下载限速配置参数。 */
declare interface ResponseSpeedLimitParameters {
  /** 下载限速模式，取值有：LimitUponDownload：全过程下载限速；LimitAfterSpecificBytesDownloaded：全速下载特定字节后开始限速；LimitAfterSpecificSecondsDownloaded：全速下载特定时间后开始限速。 */
  Mode: string;
  /** 限速值，指定限速大小，填写含单位的数值或变量。当前支持单位有：KB/s。 */
  MaxSpeed: string;
  /** 限速开始值，可以为下载大小或指定时长，填写含单位的数值或变量，指定下载大小或指定时长。- 当Mode 取值为 LimitAfterSpecificBytesDownloaded 时，单位取值有： KB；- 当Mode 取值为 LimitAfterSpecificSecondsDownloaded 时，单位取值有： s。 */
  StartAt?: string;
}

/** Web安全自定义页面的附加参数 */
declare interface ReturnCustomPageActionParameters {
  /** 响应状态码。 */
  ResponseCode: string;
  /** 响应的自定义页面ID。 */
  ErrorPageId: string;
}

/** 规则引擎HTTP请求头/响应头类型的动作 */
declare interface RewriteAction {
  /** 功能名称，功能名称填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
  Action: string;
  /** 参数。 */
  Parameters: RuleRewriteActionParams[];
}

/** 规则引擎规则项，Conditions 数组内多个项的关系为 或，内层 Conditions 列表内多个项的关系为 且。 */
declare interface Rule {
  /** 执行功能判断条件。注意：满足该数组内任意一项条件，功能即可执行。 */
  Conditions: RuleAndConditions[];
  /** 执行的功能。注意：Actions 和 SubRules 不可都为空 */
  Actions?: Action[];
  /** 嵌套规则。注意：SubRules 和 Actions 不可都为空 */
  SubRules?: SubRuleItem[];
}

/** 规则引擎条件且关系条件列表 */
declare interface RuleAndConditions {
  /** 规则引擎条件，该数组内所有项全部满足即判断该条件满足。 */
  Conditions: RuleCondition[];
}

/** 子规则分支。 */
declare interface RuleBranch {
  /** [匹配条件](https://cloud.tencent.com/document/product/1552/90438)。 */
  Condition?: string;
  /** [操作](https://cloud.tencent.com/document/product/1552/90438)。注意：Actions 和 SubRules 不可同时为空。 */
  Actions?: RuleEngineAction[] | null;
  /** 子规则列表。此列表中时存在多条规则，按照从上往下的顺序依次执行。注意：SubRules 和 Actions 不可同时为空。且当前只支持填写一层 SubRules。 */
  SubRules?: RuleEngineSubRule[] | null;
}

/** 规则引擎可应用于匹配请求的设置详细信息，可选参数配置项 */
declare interface RuleChoicePropertiesItem {
  /** 参数名称。 */
  Name: string;
  /** 参数值类型。 CHOICE：参数值只能在 ChoicesValue 中选择； TOGGLE：参数值为开关类型，可在 ChoicesValue 中选择； CUSTOM_NUM：参数值用户自定义，整型类型； CUSTOM_STRING：参数值用户自定义，字符串类型。 */
  Type: string;
  /** 参数值的可选值。注意：若参数值为用户自定义则该数组为空数组。 */
  ChoicesValue: string[];
  /** 数值参数的最小值，非数值参数或 Min 和 Max 值都为 0 则此项无意义。 */
  Min: number;
  /** 数值参数的最大值，非数值参数或 Min 和 Max 值都为 0 则此项无意义。 */
  Max: number;
  /** 参数值是否支持多选或者填写多个。 */
  IsMultiple: boolean;
  /** 是否允许为空。 */
  IsAllowEmpty: boolean;
  /** 特殊参数。 为 NULL：RuleAction 选择 NormalAction； 成员参数 Id 为 Action：RuleAction 选择 RewirteAction； 成员参数 Id 为 StatusCode：RuleAction 选择 CodeAction。 */
  ExtraParameter: RuleExtraParameter;
}

/** 规则引擎条件使用StatusCode字段动作参数 */
declare interface RuleCodeActionParams {
  /** 状态 Code。 */
  StatusCode: number;
  /** 参数名称，参数填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
  Name: string;
  /** 参数值。 */
  Values: string[];
}

/** 规则引擎条件参数 */
declare interface RuleCondition {
  /** 运算符，取值有： equal: 等于； notequal: 不等于； exist: 存在； notexist: 不存在。 */
  Operator: string;
  /** 匹配类型，取值有： filename：文件名； extension：文件后缀； host：HOST； full_url：URL Full，当前站点下完整 URL 路径，必须包含 HTTP 协议，Host 和 路径； url：URL Path，当前站点下 URL 路径的请求； client_country：客户端国家/地区； query_string：查询字符串，当前站点下请求 URL 的查询字符串； request_header：HTTP 请求头部。 client_ip：客户端 IP。 request_protocol：请求协议。 request_method：HTTP 请求方法。 */
  Target: string;
  /** 对应匹配类型的参数值，仅在匹配类型为查询字符串或HTTP请求头并且运算符取值为存在或不存在时允许传空数组，对应匹配类型有： 文件后缀：jpg、txt 等文件后缀； 文件名称：例如 foo.jpg 中的 foo； 全部（站点任意请求）：all； HOST：当前站点下的 host ，例如www.maxx55.com； URL Path：当前站点下 URL 路径的请求，例如：/example； URL Full：当前站点下完整 URL 请求，必须包含 HTTP 协议，Host 和 路径，例如：https://www.maxx55.cn/example； 客户端国家/地区：符合 ISO3166 标准的国家/地区标识； 查询字符串: 当前站点下 URL 请求中查询字符串的参数值，例如 lang=cn&version=1 中的 cn 和 1； HTTP 请求头: HTTP 请求头部字段值，例如 Accept-Language:zh-CN,zh;q=0.9中的zh-CN,zh;q=0.9 ； 客户端 IP: 当前请求携带的客户端请求 IP，支持 IPv4/IPv6, 支持 IP 段； 请求协议: 当前请求的协议，取值范围为：HTTP、HTTPS； HTTP 请求方法: 当前请求的方法，取值范围为：GET、HEAD、POST、PUT、DELETE、TRACE、CONNECT、OPTIONS、PATCH、COPY、LOCK、MKCOL、MOVE、PROPFIND、PROPPATCH、UNLOCK。 */
  Values?: string[];
  /** 是否忽略参数值的大小写，默认值为 false。 */
  IgnoreCase?: boolean;
  /** 对应匹配类型的参数名称，在 Target 值为以下取值时有效，有效时值不能为空： query_string（查询字符串）: 当前站点下URL请求中查询字符串的参数名称，例如lang=cn&version=1中的lang和version； request_header（HTTP 请求头）: HTTP请求头部字段名，例如Accept-Language:zh-CN,zh;q=0.9中的Accept-Language。 */
  Name?: string;
  /** 是否忽略参数名称的大小写，默认值为 false。 */
  IgnoreNameCase?: boolean | null;
}

/** 规则引擎操作。 */
declare interface RuleEngineAction {
  /** 操作名称。名称需要与参数结构体对应，例如 Name=Cache，则 CacheParameters 必填。Cache：节点缓存 TTL；CacheKey：自定义 Cache Key；CachePrefresh：缓存预刷新；AccessURLRedirect：访问 URL 重定向；UpstreamURLRewrite：回源 URL 重写；QUIC：QUIC；WebSocket：WebSocket；Authentication：Token 鉴权；MaxAge：浏览器缓存 TTL；StatusCodeCache：状态码缓存 TTL；OfflineCache：离线缓存；SmartRouting：智能加速；AdvancedOriginRouting：高级回源优化；RangeOriginPull：分片回源 ；UpstreamHTTP2：HTTP2 回源；HostHeader：Host Header 重写；ForceRedirectHTTPS：访问协议强制 HTTPS 跳转配置；OriginPullProtocol：回源 HTTPS；Compression：智能压缩配置；HSTS：HSTS；ClientIPHeader：存储客户端请求 IP 的头部信息配置；OCSPStapling：OCSP 装订；HTTP2：HTTP2 接入；PostMaxSize：POST 请求上传文件流式传输最大限制配置；ClientIPCountry：回源时携带客户端 IP 所属地域信息；UpstreamFollowRedirect：回源跟随重定向参数配置；UpstreamRequest：回源请求参数；Shield：源站卸载配置；TLSConfig：SSL/TLS 安全；ModifyOrigin：修改源站； SiteFailover：源站故障转移；HTTPUpstreamTimeout：七层回源超时配置；HttpResponse：HTTP 应答；ErrorPage：自定义错误页面；ModifyResponseHeader：修改 HTTP 节点响应头；ModifyRequestHeader：修改 HTTP 节点请求头；ResponseSpeedLimit：单连接下载限速；SetContentIdentifier：设置内容标识符；Vary：Vary 特性配置；ContentCompression：内容压缩配置；OriginAuthentication：回源鉴权配置；CustomAction：定制配置。 */
  Name: string;
  /** 节点缓存 TTL 配置参数，当 Name 取值为 Cache 时，该参数必填。 */
  CacheParameters?: CacheParameters | null;
  /** 自定义 Cache Key 配置参数，当 Name 取值为 CacheKey 时，该参数必填。 */
  CacheKeyParameters?: CacheKeyParameters | null;
  /** 缓存预刷新配置参数，当 Name 取值为 CachePrefresh 时，该参数必填。 */
  CachePrefreshParameters?: CachePrefreshParameters | null;
  /** 访问 URL 重定向配置参数，当 Name 取值为 AccessURLRedirect 时，该参数必填。 */
  AccessURLRedirectParameters?: AccessURLRedirectParameters | null;
  /** 回源 URL 重写配置参数，当 Name 取值为 UpstreamURLRewrite 时，该参数必填。 */
  UpstreamURLRewriteParameters?: UpstreamURLRewriteParameters | null;
  /** QUIC 配置参数，当 Name 取值为 QUIC 时，该参数必填。 */
  QUICParameters?: QUICParameters | null;
  /** WebSocket 配置参数，当 Name 取值为 WebSocket 时，该参数必填。 */
  WebSocketParameters?: WebSocketParameters | null;
  /** Token 鉴权配置参数，当 Name 取值为 Authentication 时，该参数必填。 */
  AuthenticationParameters?: AuthenticationParameters | null;
  /** 浏览器缓存 TTL 配置参数，当 Name 取值为 MaxAge 时，该参数必填。 */
  MaxAgeParameters?: MaxAgeParameters | null;
  /** 状态码缓存 TTL 配置参数，当 Name 取值为 StatusCodeCache 时，该参数必填。 */
  StatusCodeCacheParameters?: StatusCodeCacheParameters | null;
  /** 离线缓存配置参数，当 Name 取值为 OfflineCache 时，该参数必填。 */
  OfflineCacheParameters?: OfflineCacheParameters | null;
  /** 智能加速配置参数，当 Name 取值为 SmartRouting 时，该参数必填。 */
  SmartRoutingParameters?: SmartRoutingParameters | null;
  /** 高级回源优化配置参数，当 Name 取值为 AdvancedOriginRouting 时，该参数必填。 */
  AdvancedOriginRoutingParameters?: AdvancedOriginRoutingParameters | null;
  /** 分片回源配置参数，当 Name 取值为 RangeOriginPull 时，该参数必填。 */
  RangeOriginPullParameters?: RangeOriginPullParameters | null;
  /** HTTP2 回源配置参数，当 Name 取值为 UpstreamHTTP2 时，该参数必填。 */
  UpstreamHTTP2Parameters?: UpstreamHTTP2Parameters | null;
  /** Host Header 重写配置参数，当 Name 取值为 HostHeader 时，该参数必填。 */
  HostHeaderParameters?: HostHeaderParameters | null;
  /** 访问协议强制 HTTPS 跳转配置，当 Name 取值为 ForceRedirectHTTPS 时，该参数必填。 */
  ForceRedirectHTTPSParameters?: ForceRedirectHTTPSParameters | null;
  /** 回源 HTTPS 配置参数，当 Name 取值为 OriginPullProtocol 时，该参数必填。 */
  OriginPullProtocolParameters?: OriginPullProtocolParameters | null;
  /** 智能压缩配置，当 Name 取值为 Compression 时，该参数必填。 */
  CompressionParameters?: CompressionParameters | null;
  /** HSTS 配置参数，当 Name 取值为 HSTS 时，该参数必填。 */
  HSTSParameters?: HSTSParameters | null;
  /** 存储客户端请求 IP 的头部信息配置，当 Name 取值为 ClientIPHeader 时，该参数必填。 */
  ClientIPHeaderParameters?: ClientIPHeaderParameters | null;
  /** OCSP 装订配置参数，当 Name 取值为 OCSPStapling 时，该参数必填。 */
  OCSPStaplingParameters?: OCSPStaplingParameters | null;
  /** HTTP2 接入配置参数，当 Name 取值为 HTTP2 时，该参数必填。 */
  HTTP2Parameters?: HTTP2Parameters | null;
  /** POST 请求上传文件流式传输最大限制配置，当 Name 取值为 PostMaxSize 时，该参数必填。 */
  PostMaxSizeParameters?: PostMaxSizeParameters | null;
  /** 回源时携带客户端 IP 所属地域信息配置参数，当 Name 取值为 ClientIPCountry 时，该参数必填。 */
  ClientIPCountryParameters?: ClientIPCountryParameters | null;
  /** 回源跟随重定向参数配置，当 Name 取值为 UpstreamFollowRedirect 时，该参数必填。 */
  UpstreamFollowRedirectParameters?: UpstreamFollowRedirectParameters | null;
  /** 回源请求参数配置参数，当 Name 取值为 UpstreamRequest 时，该参数必填。 */
  UpstreamRequestParameters?: UpstreamRequestParameters | null;
  /** 源站卸载配置参数，当 Name 取值为 Shield 时，该参数必填。 */
  ShieldParameters?: ShieldParameters | null;
  /** SSL/TLS 安全配置参数，当 Name 取值为 TLSConfig 时，该参数必填。 */
  TLSConfigParameters?: TLSConfigParameters | null;
  /** 修改源站配置参数，当 Name 取值为 ModifyOrigin 时，该参数必填。 */
  ModifyOriginParameters?: ModifyOriginParameters | null;
  /** 源站故障转移配置参数，当 Name 取值为 SiteFailover 时，该参数必填。 */
  SiteFailoverParameters?: SiteFailoverParameters | null;
  /** 七层回源超时配置，当 Name 取值为 HTTPUpstreamTimeout 时，该参数必填。 */
  HTTPUpstreamTimeoutParameters?: HTTPUpstreamTimeoutParameters | null;
  /** HTTP 应答配置参数，当 Name 取值为 HttpResponse 时，该参数必填。 */
  HttpResponseParameters?: HTTPResponseParameters | null;
  /** 自定义错误页面配置参数，当 Name 取值为 ErrorPage 时，该参数必填。 */
  ErrorPageParameters?: ErrorPageParameters | null;
  /** 修改 HTTP 节点响应头配置参数，当 Name 取值为 ModifyResponseHeader 时，该参数必填。 */
  ModifyResponseHeaderParameters?: ModifyResponseHeaderParameters | null;
  /** 修改 HTTP 节点请求头配置参数，当 Name 取值为 ModifyRequestHeader 时，该参数必填。 */
  ModifyRequestHeaderParameters?: ModifyRequestHeaderParameters | null;
  /** 单连接下载限速配置参数，当 Name 取值为 ResponseSpeedLimit 时，该参数必填。 */
  ResponseSpeedLimitParameters?: ResponseSpeedLimitParameters | null;
  /** 内容标识配置参数，当 Name 取值为 SetContentIdentifier 时，该参数必填。 */
  SetContentIdentifierParameters?: SetContentIdentifierParameters | null;
  /** Vary 特性配置参数，当 Name 取值为 Vary 时，该参数必填。 */
  VaryParameters?: VaryParameters;
  /** 内容压缩配置参数，当 Name 取值为 ContentCompression 时，该参数必填。该参数为白名单功能，如有需要，请联系腾讯云工程师处理。 */
  ContentCompressionParameters?: ContentCompressionParameters;
  /** 回源鉴权配置参数，当 Name 取值为 OriginAuthentication 时，该参数必填。该参数为白名单功能，如有需要，请联系腾讯云工程师处理。 */
  OriginAuthenticationParameters?: OriginAuthenticationParameters;
  /** 定制配置操作参数，当 Name 取值为 CustomAction 时，该参数必填。您可以通过 DescribeAvailableCustomActionsForRuleEngine 接口的返回值 CustomActionSet 获取您当前支持的定制配置项列表。 */
  CustomActionParameters?: CustomActionParameters;
}

/** 规则引擎操作定制配置。 */
declare interface RuleEngineCustomAction {
  /** 定制配置唯一 ID。 */
  ActionId?: string;
  /** 定制配置名称。 */
  Name?: string;
  /** 定制配置描述。 */
  Description?: string;
  /** 定制配置参数定义列表。 */
  Parameters?: RuleEngineCustomActionParameterSchema[];
  /** 定制配置支持的匹配条件。支持匹配条件参考官方文档 通用参考-配置语法-变量。 */
  SupportedConditions?: string[];
}

/** 规则引擎操作定制配置参数结构定义。 */
declare interface RuleEngineCustomActionParameterSchema {
  /** 参数字段名称。 */
  Name?: string;
  /** 参数字段类型，取值有：Boolean：布尔；Integer：整型；Float：浮点型；String：字符串；ArrayOfInteger：整型数组；ArrayOfFloat：浮点型数组；ArrayOfString：字符串数组。 */
  ValueType?: string;
  /** 参数字段描述。 */
  Description?: string;
  /** 参数字段默认值。 */
  Default?: string;
  /** 参数字段单位。 */
  Unit?: string;
  /** 参数字段是否必填。默认值：false若填充，则适用于所有参数字段类型校验；若不填充则不校验。 */
  Required?: boolean;
  /** 参数字段最小值。若填充，适用于整数、浮点数、整数数组、浮点数数组类型参数的数值校验；若不填充则不校验。 */
  MinValue?: number;
  /** 参数字段最大值。若填充，适用于整数、浮点数、整数数组、浮点数数组类型参数的数值校验；若不填充则不校验。 */
  MaxValue?: number;
  /** 参数字段最小长度。若填充，适用于字符串、字符串数组类型参数的数值校验；若不填充则不校验。 */
  MinLength?: number;
  /** 参数字段最大长度。若填充，适用于字符串、字符串数组类型参数的数值校验；若不填充则不校验。 */
  MaxLength?: number;
  /** 参数字段最小项数。若填充，适用于各类数组类型参数的数值校验；若不填充则不校验。 */
  MinItems?: number;
  /** 参数字段最大项数。若填充，适用于各类数组类型参数的数值校验；若不填充则不校验。 */
  MaxItems?: number;
  /** 参数字段项是否唯一。默认值：false若填充，适用于各类数组类型参数的数值校验；若不填充则不校验。 */
  UniqueItems?: boolean;
  /** 参数字段允许的格式。若填充，需要校验字符串或者字符串数组内容合适；若不填充则不校验。 */
  AllowedPattern?: string;
  /** 参数字段允许的取值，若为空则不校验。若本参数填充，则说明对应参数为枚举类型，仅允许填充本参数数组中的值；若不填充则不校验。 */
  AllowedValues?: string[];
  /** 参数字段最小步长。若填充，适用于浮点型和浮点型数组类型参数的数值校验；若不填充则不校验。 */
  MultipleOf?: string;
}

/** 规则引擎规则详情。 */
declare interface RuleEngineItem {
  /** 规则状态。取值有： enable: 启用； disable: 未启用。 */
  Status?: string;
  /** 规则 ID。规则的唯一性标识，当调用 ModifyL7AccRule 时，该参数必填。 */
  RuleId?: string;
  /** 规则名称。名称长度限制不超过 255 个字符。 */
  RuleName?: string;
  /** 规则注释。可以填写多个注释。 */
  Description?: string[];
  /** 规则级自定义变量列表。CustomVariable.Name 需要使用 user.rule. 作为前缀。变量按照数组顺序依次初始化，InitialValue 支持引用站点级自定义变量，以及位于当前变量之前的规则级自定义变量，不支持引用当前变量自身或位于其后的规则级自定义变量。站点级自定义变量可通过 DescribeZoneCustomVariables 接口查询。当 Branches 为空时 CustomVariable 不允许填写，填写无效。 */
  CustomVariables?: CustomVariable[] | null;
  /** 规则级自定义变量运算详情。运算中支持引用站点级自定义变量和当前规则已定义的规则级自定义变量。站点级自定义变量可通过 DescribeZoneCustomVariables 接口查询。此列表当前只支持填写一项规则，多填无效。当 Branches 为空时 CustomVariableOperations 不允许填写，填写无效。 */
  CustomVariableOperations?: CustomVariableOperation[] | null;
  /** 子规则分支。此列表当前只支持填写一项规则，多填无效。 */
  Branches?: RuleBranch[] | null;
  /** 规则优先级。仅作为出参使用。 */
  RulePriority?: number;
}

/** 子规则。 */
declare interface RuleEngineSubRule {
  /** 子规则分支 */
  Branches?: RuleBranch[] | null;
  /** 规则注释。 */
  Description?: string[];
}

/** 规则引擎参数详情信息，特殊参数类型。 */
declare interface RuleExtraParameter {
  /** 参数名，取值有： Action：修改 HTTP 头部所需参数，RuleAction 选择 RewirteAction； StatusCode：状态码相关功能所需参数，RuleAction 选择 CodeAction。 */
  Id: string;
  /** 参数值类型。 CHOICE：参数值只能在 Values 中选择； CUSTOM_NUM：参数值用户自定义，整型类型； CUSTOM_STRING：参数值用户自定义，字符串类型。 */
  Type: string;
  /** 可选参数值。注意：当 Id 的值为 StatusCode 时数组中的值为整型，填写参数值时请填写字符串的整型数值。 */
  Choices: string[];
}

/** 规则引擎规则详情 */
declare interface RuleItem {
  /** 规则ID。 */
  RuleId?: string;
  /** 规则名称，名称字符串长度 1~255。 */
  RuleName?: string;
  /** 规则状态，取值有: enable: 启用； disable: 未启用。 */
  Status?: string;
  /** 规则内容。 */
  Rules?: Rule[];
  /** 规则优先级, 值越大优先级越高，最小为 1。 */
  RulePriority?: number;
  /** 规则标签。 */
  Tags?: string[];
}

/** 规则引擎条件常规动作参数 */
declare interface RuleNormalActionParams {
  /** 参数名称，参数填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。 */
  Name: string;
  /** 参数值。 */
  Values: string[];
}

/** 规则引擎条件 HTTP 请求/响应头操作动作参数。 */
declare interface RuleRewriteActionParams {
  /** 功能参数名称，参数填写规范可调用接口 [查询规则引擎的设置参数](https://cloud.tencent.com/document/product/1552/80618) 查看。现在只有三种取值： add：添加 HTTP 头部； set：重写 HTTP 头部； del：删除 HTTP 头部。 */
  Action: string;
  /** 参数名称。 */
  Name: string;
  /** 参数值。 */
  Values: string[];
}

/** 规则引擎可应用于匹配请求的设置详细信息。 */
declare interface RulesProperties {
  /** 值为参数名称。 */
  Name?: string;
  /** 数值参数的最小值，非数值参数或 Min 和 Max 值都为 0 则此项无意义。 */
  Min?: number;
  /** 参数值的可选值。注意：若参数值为用户自定义则该数组为空数组。 */
  ChoicesValue?: string[];
  /** 参数值类型。 CHOICE：参数值只能在 ChoicesValue 中选择； TOGGLE：参数值为开关类型，可在 ChoicesValue 中选择； OBJECT：参数值为对象类型，ChoiceProperties 为改对象类型关联的属性； CUSTOM_NUM：参数值用户自定义，整型类型； CUSTOM_STRING：参数值用户自定义，字符串类型。注意：当参数类型为 OBJECT 类型时，请注意参考 [示例2 参数为 OBJECT 类型的创建](https://cloud.tencent.com/document/product/1552/80622) */
  Type?: string;
  /** 数值参数的最大值，非数值参数或 Min 和 Max 值都为 0 则此项无意义。 */
  Max?: number;
  /** 参数值是否支持多选或者填写多个。 */
  IsMultiple?: boolean;
  /** 是否允许为空。 */
  IsAllowEmpty?: boolean;
  /** 该参数对应的关联配置参数，属于调用接口的必填参数。注意：如果可选参数无特殊新增参数则该数组为空数组。 */
  ChoiceProperties?: RuleChoicePropertiesItem[];
  /** 为 NULL：无特殊参数，RuleAction 选择 NormalAction； */
  ExtraParameter?: RuleExtraParameter | null;
}

/** 规则引擎可应用于匹配请求的设置列表及其详细信息 */
declare interface RulesSettingAction {
  /** 功能名称，取值有： 访问URL 重写（AccessUrlRedirect）； 回源 URL 重写 （UpstreamUrlRedirect）； 自定义错误页面(ErrorPage)； QUIC（QUIC）； WebSocket （WebSocket）； 视频拖拽（VideoSeek）； Token 鉴权（Authentication）； 自定义CacheKey（CacheKey）； 节点缓存 TTL （Cache）； 浏览器缓存 TTL（MaxAge）； 离线缓存（OfflineCache）； 智能加速（SmartRouting）； 分片回源（RangeOriginPull）； HTTP/2 回源（UpstreamHttp2）； Host Header 重写（HostHeader）； 强制 HTTPS（ForceRedirect）； 回源 HTTPS（OriginPullProtocol）； 缓存预刷新（CachePrefresh）； 智能压缩（Compression）； 修改 HTTP 请求头（RequestHeader）； 修改HTTP响应头（ResponseHeader）; 状态码缓存 TTL（StatusCodeCache）; Hsts； ClientIpHeader； TlsVersion； OcspStapling。 */
  Action: string;
  /** 参数信息。 */
  Properties: RulesProperties[];
}

/** 实时日志投递到 AWS S3 兼容存储桶的配置信息。 */
declare interface S3 {
  /** 不包含存储桶名称或路径的 URL，例如：`https://storage.googleapis.com`、`https://s3.ap-northeast-2.amazonaws.com`、`https://cos.ap-nanjing.myqcloud.com`。 */
  Endpoint: string;
  /** 存储桶所在的地域，例如：`ap-northeast-2`。 */
  Region: string;
  /** 存储桶名称和日志存储目录，例如：`your_bucket_name/EO-logs/`。如果存储桶中无此目录则会自动创建。 */
  Bucket: string;
  /** 访问存储桶使用的 Access Key ID。 */
  AccessId: string;
  /** 访问存储桶使用的 secret key。 */
  AccessKey: string;
  /** 数据压缩类型，取值有: gzip：gzip压缩。不填表示不启用压缩。 */
  CompressType?: string;
}

/** 搜索引擎规则配置。 */
declare interface SearchEngineBots {
  /** 来自搜索引擎爬虫的请求的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Disabled：未启用，不启用指定规则；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Allow：放行（待废弃）。 */
  BaseAction?: SecurityAction;
  /** 指定搜索引擎爬虫请求的处置方式。 */
  BotManagementActionOverrides?: BotManagementActionOverrides[];
}

/** 安全数据Entry返回值 */
declare interface SecEntry {
  /** 查询维度值。 */
  Key: string;
  /** 查询维度下详细数据。 */
  Value: SecEntryValue[];
}

/** 安全数据维度值信息 */
declare interface SecEntryValue {
  /** 指标名称。 */
  Metric: string;
  /** 时序数据详情。 */
  Detail: TimingDataItem[];
  /** 最大值。 */
  Max: number;
  /** 平均值。 */
  Avg: number;
  /** 数据总和。 */
  Sum: number;
}

/** 安全的执行动作 */
declare interface SecurityAction {
  /** 安全执行的具体动作。取值有：Deny：拦截，阻止请求访问站点资源；Monitor：观察，仅记录日志；Redirect：重定向至 URL；Disabled：未启用，不启用指定规则；Allow：放行， 跳过当前安全模块剩余规则。当配置 AllowActionParameters 参数时延迟响应；Challenge：挑战，响应挑战内容；BlockIP：待废弃，IP 封禁；ReturnCustomPage：待废弃，使用指定页面拦截；JSChallenge：待废弃，JavaScript 挑战；ManagedChallenge：待废弃，托管挑战。 */
  Name: string;
  /** 当 Name 为 Deny 时的附加参数。 */
  DenyActionParameters?: DenyActionParameters;
  /** 当 Name 为 Redirect 时的附加参数。 */
  RedirectActionParameters?: RedirectActionParameters;
  /** 当 Name 为 Allow 时的附加参数。 */
  AllowActionParameters?: AllowActionParameters;
  /** 当 Name 为 Challenge 时的附加参数。 */
  ChallengeActionParameters?: ChallengeActionParameters;
  /** 待废弃，当 Name 为 BlockIP 时的附加参数。 */
  BlockIPActionParameters?: BlockIPActionParameters;
  /** 待废弃，当 Name 为 ReturnCustomPage 时的附加参数。 */
  ReturnCustomPageActionParameters?: ReturnCustomPageActionParameters;
}

/** Web安全配置 */
declare interface SecurityConfig {
  /** 托管规则。如果入参为空或不填，默认使用历史配置。 */
  WafConfig?: WafConfig;
  /** 速率限制。如果入参为空或不填，默认使用历史配置。 */
  RateLimitConfig?: RateLimitConfig;
  /** 自定义规则。如果入参为空或不填，默认使用历史配置。 */
  AclConfig?: AclConfig;
  /** Bot配置。如果入参为空或不填，默认使用历史配置。 */
  BotConfig?: BotConfig;
  /** 七层防护总开关。如果入参为空或不填，默认使用历史配置。 */
  SwitchConfig?: SwitchConfig;
  /** 基础访问管控。如果入参为空或不填，默认使用历史配置。 */
  IpTableConfig?: IpTableConfig;
  /** 例外规则配置。如果入参为空或不填，默认使用历史配置。 */
  ExceptConfig?: ExceptConfig;
  /** 自定义拦截页面配置。如果入参为空或不填，默认使用历史配置。 */
  DropPageConfig?: DropPageConfig;
  /** 模板配置。此处仅出参数使用。 */
  TemplateConfig?: TemplateConfig;
  /** 慢速攻击配置。如果入参为空或不填，默认使用历史配置。 */
  SlowPostConfig?: SlowPostConfig;
  /** 检测长度限制配置。仅出参使用。 */
  DetectLengthLimitConfig?: DetectLengthLimitConfig;
}

/** 回源请求携带安全头部配置，配置生效后将携带对应 keyname 的请求头部回源。 */
declare interface SecurityHeadersToOrigin {
  /** Bot 标识信息回源头部配置。枚举值：EO-Bot-Botnet-ID： 基于 Bot 请求特征生成的识别标识。 */
  BotIdentificationHeaders?: string[];
  /** 高级 Bot 管理模块识别结果回源头部配置。枚举值：EO-Bot-Client-Attestation： 高级 Bot 管理 - 客户端认证模块认证票据校验结果；EO-Bot-Client-Risk： 高级 Bot 管理 - 客户端认证模块设备风险评估结果；EO-Bot-Intelligence： 高级 Bot 管理 - Bot 智能分析模块识别结果；EO-Bot-IP-Reputation： 高级 Bot 管理 - 客户端画像分析识别结果；EO-Bot-Known-Tool： 高级 Bot 管理 - 基础特征管理 - UA 特征规则模块识别结果；EO-Bot-Search-Engine： 高级 Bot 管理 - 基础特征管理 - 搜索引擎规则模块识别结果；EO-Bot-Source-IDC： 高级 Bot 管理 - 基础特征管理 - IDC 规则模块识别结果；EO-Bot-User-Risk： 高级 Bot 管理 - 客户端认证模块账号风险评估结果。 */
  BotManagementHeaders?: string[];
  /** 客户端指纹信息回源头部配置。枚举值：EO-Bot-Fingerprint： 客户端指纹信息。 */
  ClientFingerprintHeaders?: string[];
}

/** 安全策略配置 */
declare interface SecurityPolicy {
  /** 自定义规则配置。 */
  CustomRules?: CustomRules;
  /** 托管规则配置。 */
  ManagedRules?: ManagedRules;
  /** HTTP DDOS 防护配置。 */
  HttpDDoSProtection?: HttpDDoSProtection;
  /** 速率限制规则配置。 */
  RateLimitingRules?: RateLimitingRules;
  /** 例外规则配置。 */
  ExceptionRules?: ExceptionRules;
  /** Bot 管理配置。 */
  BotManagement?: BotManagement;
  /** 基础 Bot 管理配置。 */
  BotManagementLite?: BotManagementLite;
  /** 默认拦截动作配置。 */
  DefaultDenySecurityActionParameters?: DefaultDenySecurityActionParameters;
  /** 回源请求携带安全头部配置，配置生效后将携带对应 keyname 的请求头部回源。 */
  SecurityHeadersToOrigin?: SecurityHeadersToOrigin;
}

/** 策略模板信息 */
declare interface SecurityPolicyTemplateInfo {
  /** 策略模板所属的站点 ID。 */
  ZoneId?: string;
  /** 策略模板 ID。 */
  TemplateId?: string;
  /** 策略模板名称。 */
  TemplateName?: string;
  /** 策略模板绑定的域名信息。 */
  BindDomains?: BindDomainInfo[];
}

/** 安全策略模板的绑定关系。 */
declare interface SecurityTemplateBinding {
  /** 模板ID */
  TemplateId?: string;
  /** 模板绑定状态。 */
  TemplateScope?: TemplateScope[];
}

/** 安全类型配置项。 */
declare interface SecurityType {
  /** 安全类型开关，取值为： on：开启； off：关闭。 */
  Switch: string;
}

/** 按权重分配的 SecurityAction。 */
declare interface SecurityWeightedAction {
  /** Bot 自定义规则的处置方式。取值有：Allow：放行，其中 AllowActionParameters 支持 MinDelayTime 和 MaxDelayTime 配置；Deny：拦截，其中 DenyActionParameters 中支持 BlockIp、ReturnCustomPage 和 Stall 配置；Monitor：观察；Challenge：挑战，其中 ChallengeActionParameters.ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Redirect：重定向至URL。 */
  SecurityAction?: SecurityAction;
  /** 当前 SecurityAction 的权重，仅支持 10 ~ 100 且必须为 10 的倍数，其中 Weight 参数全部相加须等于 100。 */
  Weight?: number;
}

/** 深度分析配置选项。 */
declare interface SemanticAnalysisRules {
  /** 深度分析规则是否开启。取值有：on：开启，深度分析规则生效；off：关闭，深度分析规则不生效。 */
  Enabled?: string;
  /** 深度分析下规则项的具体配置。 */
  RuleActions?: ManagedRuleAction[];
  /** 深度分析配置信息，仅出参使用。 */
  MetaData?: ManagedRuleGroupMeta;
}

/** https 服务端证书配置 */
declare interface ServerCertInfo {
  /** 服务器证书 ID。来源于 SSL 侧，您可以前往 [SSL 证书列表](https://console.cloud.tencent.com/ssl) 查看 CertId。 */
  CertId: string;
  /** 证书备注名。 */
  Alias?: string;
  /** 证书类型，取值有：default：默认证书；upload：用户上传；managed：腾讯云托管。 */
  Type?: string;
  /** 证书过期时间。 */
  ExpireTime?: string;
  /** 证书部署时间。 */
  DeployTime?: string;
  /** 签名算法。 */
  SignAlgo?: string;
  /** 证书归属域名名称。 */
  CommonName?: string;
}

/** 基于会话ID的亲和配置。 */
declare interface SessionIdAffinityConfig {
  /** 会话 ID 参数的传递位置。不填写时默认为 Header。枚举值：Header： 在请求头中传递参数。默认值：Header。 */
  Source?: string;
  /** 传递会话 ID 的请求头名称。当 Source 为 Header 时必填。不填写时默认为 EO-Infer-Session-Id。入参限制：长度为 1-64 个字符，仅支持字母、数字、中划线。默认值：EO-Infer-Session-Id。 */
  HeaderName?: string;
}

/** 会话速率和周期特征校验配置。 */
declare interface SessionRateControl {
  /** 会话速率和周期特征校验配置是否开启。取值有：on：启用off：关闭 */
  Enabled?: string;
  /** 会话速率和周期特征校验高风险的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  HighRateSessionAction?: SecurityAction;
  /** 会话速率和周期特征校验中风险的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  MidRateSessionAction?: SecurityAction;
  /** 会话速率和周期特征校验低风险的执行动作。 SecurityAction 的 Name 取值支持：Deny：拦截，其中 DenyActionParameters 中支持 Stall 配置；Monitor：观察；Allow：等待后响应，其中 AllowActionParameters 需要 MinDelayTime 和 MaxDelayTime 配置。 */
  LowRateSessionAction?: SecurityAction;
}

/** 内容标识配置参数。 */
declare interface SetContentIdentifierParameters {
  /** 内容标识id */
  ContentIdentifier?: string;
}

/** 自定义变量设置参数。 */
declare interface SetParameters {
  /** 自定义变量名称。自定义变量必须先被定义才可进行运算。 */
  Name: string;
  /** 自定义变量赋值。支持使用常量字符串、变量以及公式，不支持中文。长度不能超过 1000 个字符。 */
  Value: string;
}

/** 共享CNAME明细 */
declare interface SharedCNAMEInfo {
  /** 共享CNAME类型：取值范围如下：custom：由用户创建的自定义共享CNAMEip-ssl：IP SSL类型的共享CNAMEzero-rating：免流类型的共享CNAMEpreset：预置资源类型的共享CNAME */
  Type?: string;
  /** 共享CNAME名称。 */
  SharedCNAME?: string;
  /** 描述。 */
  Description?: string;
  /** 当type为ip-ssl时，展示该共享CNAME关联的 IP SSL 配置信息。 */
  IPSSLConfig?: IPSSLConfig;
  /** 共享CNAME绑定的加速域名数量。 */
  BindDomainCount?: number;
  /** 加入该共享CNAME的加速域名列表。当加入的域名数量超过100个时，只返回前100个加速域名。 */
  AccelerationDomains?: ReferenceHolder[];
}

/** 源站卸载配置参数。 */
declare interface ShieldParameters {
  /** 源站卸载空间 ID。 */
  ShieldSpaceId: string;
}

/** 源站故障转移 配置参数内部结构。 */
declare interface SiteFailover {
  /** 源站故障转移类型。取值有：FailoverToHost:回源到指定 IP/域名； FailoverToCOS:回源到腾讯云 COS；FailoverToS3CompatibleObjectStorage:回源到 S3 兼容； FailoverRedirectToURL :重定向至指定 URL； FailoverCustomResponsePage:使用自定义响应页面。 */
  Mode: string;
  /** 源站地址，根据 Mode 的取值分为以下情况：当 Mode = FailoverToHost 时，该参数请填写 IPV4、IPV6 地址或域名；当 Mode = FailoverToCOS 时，该参数请填写 COS 桶的访问域名；当 Mode = FailoverToS3CompatibleObjectStorage，该参数请填写 S3 桶的访问域名。 */
  Origin?: string;
  /** 回源协议配置。当 Mode 取值为 FailoverToHost 时该参数必填。取值有：http：使用 HTTP 协议；https：使用 HTTPS 协议；follow：协议跟随。 */
  OriginProtocol?: string;
  /** HTTP 回源端口，取值范围 1～65535。当回源协议 OriginProtocol 为 http 或者 follow 时该参数必填。 */
  HTTPOriginPort?: number;
  /** HTTPS 回源端口，取值范围 1～65535。当回源协议 OriginProtocol 为 https 或者 follow 时该参数必填。 */
  HTTPSOriginPort?: number;
  /** 回源Host Header 重写配置， */
  UpstreamHostHeader?: HostHeaderParameters;
  /** 回源 URL 重写配置。 */
  UpstreamURLRewrite?: UpstreamURLRewriteParameters;
  /** 回源请求参数配置。 */
  UpstreamRequestParameters?: UpstreamRequestParameters;
  /** HTTP2 回源配置参数。 */
  UpstreamHTTP2Parameters?: UpstreamHTTP2Parameters;
  /** 指定是否允许访问私有对象存储源站，当源站类型 Mode = FailoverToCOS 或 FailoverToS3CompatibleObjectStorage 时该参数必填，取值有：on：使用私有鉴权；off：不使用私有鉴权。 */
  PrivateAccess?: string;
  /** 私有鉴权使用参数，该参数仅当 Mode = FailoverToS3CompatibleObjectStorage 且 PrivateAccess = on 时会生效。 */
  PrivateParameters?: OriginPrivateParameters;
  /** 重定向目标 URL。当 Mode 取值为 FailoverRedirectToURL 时该参数必填。 */
  RedirectURL?: string;
  /** 响应页面 ID。当 Mode 取值为 FailoverCustomResponsePage 时该参数必填。 */
  ResponsePageId?: string;
  /** 响应状态码。当 Mode 取值为 FailoverRedirectToURL 或 FailoverCustomResponsePage 时该参数必填。取值有：当 Mode = FailoverRedirectToURL 时，该参数取值为 301、302、303、307、308 之一；当 Mode = FailoverCustomResponsePage 时，该参数取值为 400、403、404、405、414、416、451、500、501、502、503、504 之一。 */
  StatusCode?: number;
}

/** 源站故障转移配置参数。 */
declare interface SiteFailoverParameters {
  /** 源站故障转移条件状态码。当源站返回的响应状态码命中本字段返回时，才会按照SiteFailoverParams执行源站转移。该参数取值为 4xx、5xx 之一。 */
  SiteFailoverStatusCodes: number[];
  /** 源站故障转移配置参数列表。最小长度为1，最大长度为2。 */
  SiteFailoverParams: SiteFailover[];
}

/** 例外规则的跳过匹配条件，即在例外时根据本匹配条件，略过指定字段及内容。 */
declare interface SkipCondition {
  /** 例外跳过类型，取值为：header_fields：HTTP请求Header；cookie：HTTP请求Cookie；query_string：HTTP请求URL中的Query参数；uri：HTTP请求URI；body_raw：HTTP请求Body；body_json： JSON格式的HTTP Body。 */
  Type: string;
  /** 选择跳过的字段，取值为：args：uri 下选择 query 参数: ?name1=jack&age=12；path：uri 下选择部分路径：/path/to/resource.jpg；full：uri 下选择完整路径：example.com/path/to/resource.jpg?name1=jack&age=12；upload_filename：分段文件名，即分段传输文件时；keys：所有的Key；values：匹配Key对应的值；key_value：匹配Key及匹配Value。 */
  Selector: string;
  /** 匹配Key所使用的匹配方式，取值为：equal：精准匹配，等于；wildcard：通配符匹配，支持 * 通配。 */
  MatchFromType?: string;
  /** 匹配Key的值。 */
  MatchFrom?: string[];
  /** 匹配Content所使用的匹配方式，取值为：equal：精准匹配，等于；wildcard：通配符匹配，支持 * 通配。 */
  MatchContentType?: string;
  /** 匹配Value的值。 */
  MatchContent?: string[];
}

/** 慢速攻击防护的具体配置。 */
declare interface SlowAttackDefense {
  /** 慢速攻击防护是否开启。取值有：on：开启；off：关闭。 */
  Enabled: string;
  /** 慢速攻击防护的规则 ID，仅作为出参返回。 */
  Id?: string;
  /** 慢速攻击防护的处置方式，当 Enabled 为 on 时，此字段必填。SecurityAction 的 Name 取值支持：Monitor：观察；Deny：拦截； */
  Action?: SecurityAction;
  /** 正文传输最小速率阈值的具体配置，当 Enabled 为 on 时，此字段必填。 */
  MinimalRequestBodyTransferRate?: MinimalRequestBodyTransferRate;
  /** 正文传输超时时长的具体配置，当 Enabled 为 on 时，此字段必填。 */
  RequestBodyTransferTimeout?: RequestBodyTransferTimeout;
}

/** 慢速攻击配置。 */
declare interface SlowPostConfig {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 首包配置。 */
  FirstPartConfig?: FirstPartConfig;
  /** 基础配置。 */
  SlowRateConfig?: SlowRateConfig;
  /** 慢速攻击的处置动作，取值有：monitor：观察；drop：拦截。 */
  Action?: string;
  /** 本规则的Id。 */
  RuleId?: number;
}

/** 慢速攻击的基础配置。 */
declare interface SlowRateConfig {
  /** 开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 统计的间隔，单位是秒，即在首段包传输结束后，将数据传输轴按照本参数切分，每个分片独立计算慢速攻击。 */
  Interval?: number;
  /** 统计时应用的速率阈值，单位是bps，即如果本分片中的传输速率没达到本参数的值，则判定为慢速攻击，应用慢速攻击的处置方式。 */
  Threshold?: number;
}

/** 智能加速配置 */
declare interface SmartRouting {
  /** 智能加速配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 智能加速配置。 */
declare interface SmartRoutingParameters {
  /** 智能加速配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** IDC 规则配置的具体内容。 */
declare interface SourceIDC {
  /** 来自指定 IDC 请求的处置方式。 SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Disabled：未启用，不启用指定规则；Challenge：挑战，其中 ChallengeActionParameters 中的 ChallengeOption 支持 JSChallenge 和 ManagedChallenge；Allow：放行（待废弃）。 */
  BaseAction?: SecurityAction;
  /** 指定 IDC 请求的处置方式。 */
  BotManagementActionOverrides?: BotManagementActionOverrides[];
}

/** 支持标准debug结构体 */
declare interface StandardDebug {
  /** Debug 功能开关，取值有：on：开启；off：关闭。 */
  Switch: string;
  /** 允许的客户端来源。支持填写 IPv4 以及 IPv6 的 IP/IP 段。0.0.0.0/0 表示允许所有 IPv4 客户端进行调试，::/0 表示允许所有 IPv6 客户端进行调试。 */
  AllowClientIPList: string[];
  /** Debug 功能到期时间。超出设置的时间，则功能失效。 */
  ExpireTime: string;
}

/** Debug 调试结构体。 */
declare interface StandardDebugParameters {
  /** Debug 功能开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 允许的客户端来源。支持填写 IPv4 以及 IPv6 的 IP 网段。0.0.0.0/0 表示允许所有 IPv4 客户端进行调试；::/0 表示允许所有 IPv6 客户端进行调试；不能填写 127.0.0.1。注意：当 Switch 字段为 on 时，此字段必填，且填写个数为 1～100；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  AllowClientIPList?: string[];
  /** Debug 功能到期时间。超出设置的时间，则功能失效。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  Expires?: string;
}

/** 统计结果行。 */
declare interface StatisticsRecord {
  /** 列表单行记录。 */
  Record?: string[];
}

/** 状态码缓存 TTL 配置参数内部结构。 */
declare interface StatusCodeCacheParam {
  /** 状态码，取值为 400、 401、403、 404、 405、 407、 414、 500、 501、 502、 503、 504、 509、 514 之一。 */
  StatusCode?: number;
  /** 缓存时间数值，单位为秒，取值：0～31536000。 */
  CacheTime?: number;
}

/** 状态码缓存 TTL 配置参数。 */
declare interface StatusCodeCacheParameters {
  /** 状态码缓存 TTL 。 */
  StatusCodeCacheParams?: StatusCodeCacheParam[] | null;
}

/** 嵌套规则信息。 */
declare interface SubRule {
  /** 执行功能判断条件。注意：满足该数组内任意一项条件，功能即可执行。 */
  Conditions: RuleAndConditions[];
  /** 执行的功能。 */
  Actions: Action[];
}

/** 规则引擎嵌套规则 */
declare interface SubRuleItem {
  /** 嵌套规则信息。 */
  Rules: SubRule[];
  /** 规则标签。 */
  Tags?: string[];
}

/** 询价参数 */
declare interface Sv {
  /** 询价参数键。 */
  Key: string;
  /** 询价参数值。 */
  Value: string;
  /** 询价参数映射的配额，取值有：zone：站点数；custom-rule：自定义规则数；rate-limiting-rule：速率限制规则数；l4-proxy-instance：四层代理实例数。 */
  Pack?: string | null;
  /** 询价参数映射的四层代理实例Id。 */
  InstanceId?: string | null;
  /** 询价参数对应的防护等级。取值有： cm_30G：中国大陆加速区域保底防护30Gbps； cm_60G：中国大陆加速区域保底防护60Gbps； cm_100G：中国大陆加速区域保底防护100Gbps； anycast_300G：全球加速区域（除中国大陆）Anycast联防300Gbps； anycast_unlimited：全球加速区域（除中国大陆）Anycast无上限全力防护； cm_30G_anycast_300G：中国大陆加速区域保底防护30Gbps，全球加速区域（除中国大陆）Anycast联防300Gbps； cm_30G_anycast_unlimited：中国大陆加速区域保底防护30Gbps，全球加速区域（除中国大陆）Anycast无上限全力防护； cm_60G_anycast_300G：中国大陆加速区域保底防护60Gbps，全球加速区域（除中国大陆）Anycast联防300Gbps； cm_60G_anycast_unlimited：中国大陆加速区域保底防护60Gbps，全球加速区域（除中国大陆）Anycast无上限全力防护； cm_100G_anycast_300G：中国大陆加速区域保底防护100Gbps，全球加速区域（除中国大陆）Anycast联防300Gbps； cm_100G_anycast_unlimited：中国大陆加速区域保底防护100Gbps，全球加速区域（除中国大陆）Anycast无上限全力防护。 */
  ProtectionSpecs?: string | null;
}

/** 功能总开关 */
declare interface SwitchConfig {
  /** Web类型的安全总开关，取值有：on：开启；off：关闭。不影响DDoS与Bot的开关。 */
  WebSwitch: string;
}

/** 验证码认证实例信息。 */
declare interface TCCaptchaOption {
  /** CaptchaAppId 信息。 */
  CaptchaAppId: string;
  /** AppSecretKey 信息。 */
  AppSecretKey: string;
}

/** EdgeOne 人机校验认证实例信息。 */
declare interface TCEOCaptchaOption {
  /** 浏览器端 WebView 人机校验交互模式。枚举值：Invisible： 无感验证Adaptive： 自适应交互验证默认值：Invisible */
  CaptchaMode?: string;
  /** 移动端原生 App 人机校验交互模式。枚举值：Invisible： 无感验证Visible： 交互验证默认值：Invisible */
  MobileCaptchaMode?: string;
}

/** RCE 认证选项实例信息。 */
declare interface TCRCEOption {
  /** Channel 信息。 */
  Channel: string;
  /** RCE Channel 的开通地域，目前可选的取值范围：ap-beijing：华北地区（北京）；ap-jakarta：亚太东南（雅加达）；ap-singapore：亚太东南（新加坡）；eu-frankfurt：欧洲地区（法兰克福）；na-siliconvalley：美国西部（硅谷）。 */
  Region?: string;
}

/** SSL/TLS 安全配置参数。 */
declare interface TLSConfigParameters {
  /** TLS 版本。至少填写一个，如果是多个时，需要为连续版本号，例如：开启 TLS1、1.1、1.2 和 1.3，不可仅开启 1 和 1.2 而关闭 1.1。取值有：TLSv1：TLSv1 版本；TLSv1.1：TLSv1.1 版本；TLSv1.2：TLSv1.2 版本；TLSv1.3：TLSv1.3 版本。 */
  Version?: string[];
  /** 密码套件。详细介绍请参考 [TLS 版本及密码套件说明](https://cloud.tencent.com/document/product/1552/86545)。取值有：loose-v2023：loose-v2023 密码套件；general-v2023：general-v2023 密码套件；strict-v2023：strict-v2023 密码套件。 */
  CipherSuite?: string;
}

/** 标签配置 */
declare interface Tag {
  /** 标签键。 */
  TagKey: string | null;
  /** 标签值。 */
  TagValue: string | null;
}

/** 内容管理任务结果 */
declare interface Task {
  /** 任务 ID。 */
  JobId?: string;
  /** 资源。 */
  Target?: string;
  /** 任务类型。 */
  Type?: string;
  /** 节点缓存清除方法，取值有：invalidate：标记过期，用户请求时触发回源校验，即发送带有 If-None-Match 和 If-Modified-Since 头部的 HTTP 条件请求。若源站响应 200，则节点会回源拉取新的资源并更新缓存；若源站响应 304，则节点不会更新缓存；delete：直接删除节点缓存，用户请求时触发回源拉取资源。 */
  Method?: string;
  /** 状态。取值有：processing：处理中；success：成功；failed：失败；timeout：超时；canceled：已取消。 */
  Status?: string;
  /** 任务创建时间。 */
  CreateTime?: string;
  /** 任务完成时间。 */
  UpdateTime?: string;
  /** 刷新、预热失败类型。取值有：taskFailed：任务失败；quotaExceeded：配额超限；downloadManifestFailed：下载描述文件失败；accessDenied：访问被拒绝。originPullFailed：回源失败。 */
  FailType?: string;
  /** 清除缓存、预热缓存的失败原因描述。 */
  FailMessage?: string;
}

/** 安全模板配置 */
declare interface TemplateConfig {
  /** 模板ID。 */
  TemplateId: string;
  /** 模板名称。 */
  TemplateName: string;
}

/** 安全模板绑定域名状态 */
declare interface TemplateScope {
  /** 站点ID。 */
  ZoneId?: string | null;
  /** 实例状态列表。 */
  EntityStatus?: EntityStatus[] | null;
}

/** 统计曲线数据项 */
declare interface TimingDataItem {
  /** 返回数据对应时间点，采用 unix 秒级时间戳。 */
  Timestamp?: number;
  /** 具体数值。 */
  Value?: number;
}

/** 时序数据信息 */
declare interface TimingDataRecord {
  /** 查询维度值。 */
  TypeKey?: string;
  /** Integer 类型的详细时序数据，查询指标值类型为 Integer 指标会由本字段返回对应时序数据。 **注意**：若查询指标未明确说明指标值类型，默认由本字段返回数据。 */
  TypeValue?: TimingTypeValue[];
  /** Float 类型的详细时序数据，查询指标值类型为 Float 指标会由本字段返回对应时序数据。 */
  FloatTypeValue?: FloatTimingTypeValue[];
}

/** 时序类型详细数据 */
declare interface TimingTypeValue {
  /** 数据和。 */
  Sum: number;
  /** 最大值。 */
  Max: number;
  /** 平均值。 */
  Avg: number;
  /** 指标名。 */
  MetricName: string;
  /** 详细数据。 */
  Detail: TimingDataItem[] | null;
}

/** Top类数据记录 */
declare interface TopDataRecord {
  /** 查询维度值。 */
  TypeKey: string;
  /** top数据排行。 */
  DetailData: TopDetailData[];
}

/** Top数据的详细信息 */
declare interface TopDetailData {
  /** 字段名。 */
  Key: string;
  /** 字段值。 */
  Value: number;
}

/** TopN的Entry数据 */
declare interface TopEntry {
  /** top查询维度值。 */
  Key: string;
  /** 查询具体数据。 */
  Value: TopEntryValue[];
}

/** TopN数据Entry */
declare interface TopEntryValue {
  /** 排序实体名。 */
  Name: string;
  /** 排序实体数量。 */
  Count: number;
}

/** URL 规范化配置参数。 */
declare interface URLNormalizationParameters {
  /** 是否开启 URL 规范化。枚举值：on： 开启 URL 规范化。off： 关闭 URL 规范化。开启后，客户端请求到达边缘节点时按 RFC-3986 规范化；规则引擎、缓存刷新预热、安全防护等均基于规范化后的 URL。对客户端接入与回源请求双向生效。Token 鉴权计算仍使用规范化前的 URL。当 Switch 取值为 on 时，需要设置 URL 规范化的行为（是否开启反斜杠规范为正斜杠 ConvertBackslashesToForwardSlashes、是否开启合并连续正斜杠 CollapseConsecutiveSlashes、请求参数是否开启百分比编码 PercentEncodeRequestParams）。 */
  Switch: string;
  /** 是否开启反斜杠规范为正斜杠。枚举值：on： 开启反斜杠规范为正斜杠。off： 不开启反斜杠规范为正斜杠。默认值：off该字段属于 URL 规范化的行为，若您需要开启反斜杠规范为正斜杠，则需要打开 URL 规范化开关，即 Switch 取值为 on。 */
  ConvertBackslashesToForwardSlashes?: string;
  /** 是否开启合并连续正斜杠。枚举值：on： 表示开启合并连续正斜杠。off： 表示不开启合并连续正斜杠。默认值：off该字段属于 URL 规范化的行为，若您需要开启合并连续正斜杠，则需要打开 URL 规范化开关，即 Switch 取值为 on。 */
  CollapseConsecutiveSlashes?: string;
  /** 请求参数是否开启百分比编码。枚举值：on： 请求参数开启百分比编码。off： 请求参数不开启百分比编码。默认值：off该字段属于 URL 规范化的行为，若您需要请求参数开启百分比编码，则需要打开 URL 规范化开关，即 Switch 取值为 on。 */
  PercentEncodeRequestParams?: string;
}

/** 访问 URL 重定向路径配置参数。 */
declare interface URLPath {
  /** 执行动作，取值有：follow：跟随请求；custom：自定义；regex：正则匹配。 */
  Action?: string;
  /** 正则匹配的表达式，长度范围为 1～1024。注意：当 Action 为 regex 时，此字段必填；当 Action 为 follow 或 custom 时，无需填写此字段，若填写则不生效。 */
  Regex?: string;
  /** 重定向的目标URL，长度范围为 1～1024。注意：当 Action 为 regex 或 custom 时，此字段必填；当 Action 为 follow 时，无需填写此字段，若填写则不生效。 */
  Value?: string;
}

/** 用于分别开启/关闭回源双向认证和源站证书校验。回源双向认证的证书用于 EO 回源时携带，源站可选择校验该证书用于确保请求来源于受信任的 EO 节点。源站证书校验开启时，证书配置用于 EO 节点校验源站证书是否可信。 */
declare interface UpstreamCertInfo {
  /** 在回源双向认证场景下，该字段为 EO 节点回源时携带的证书（包含公钥、私钥即可），部署在 EO 节点，用于源站对 EO 节点进行认证。在作为入参使用时，不填写表示保持原有配置。 */
  UpstreamMutualTLS?: MutualTLS;
  /** 在源站证书校验场景下，该字段为 EO 节点回源时用于验证的 CA 证书，部署在 EO 节点，用于 EO 节点对服务端证书进行认证。在作为入参使用时，不填写表示保持原有配置。 */
  UpstreamCertificateVerify?: OriginCertificateVerify;
}

/** 回源跟随重定向参数配置。 */
declare interface UpstreamFollowRedirectParameters {
  /** 回源跟随重定向配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 最大重定向次数。取值为 1-5。注意：当 Switch 为 on 时，此字段必填；当 Switch 为 off 时，无需填写此字段，若填写则不生效。 */
  MaxTimes?: number;
}

/** HTTP2 回源配置。 */
declare interface UpstreamHTTP2Parameters {
  /** HTTP2 回源配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
}

/** Http2回源配置 */
declare interface UpstreamHttp2 {
  /** http2 回源配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 回源请求参数 Cookie 配置。 */
declare interface UpstreamRequestCookie {
  /** 回源请求参数 Cookie 配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 回源请求参数 Cookie 模式。当 Switch 为 on 时，该参数必填。取值有：full：表示全部保留；ignore：表示全部忽略；includeCustom：表示保留部分参数；excludeCustom：表示忽略部分参数。 */
  Action?: string;
  /** 指定参数值。仅当查询字符串模式 Action 为 includeCustom 或者 excludeCustom 时该参数生效，用于指定需要保留或者忽略的参数。最大支持 10 个参数。 */
  Values?: string[];
}

/** 回源请求参数配置参数。 */
declare interface UpstreamRequestParameters {
  /** 查询字符串配置。可选配置项，不填表示不配置。 */
  QueryString?: UpstreamRequestQueryString | null;
  /** Cookie 配置。可选配置项，不填表示不配置。 */
  Cookie?: UpstreamRequestCookie | null;
}

/** 回源请求参数查询字符串配置。 */
declare interface UpstreamRequestQueryString {
  /** 回源请求参数查询字符串配置开关，取值有：on：开启；off：关闭。 */
  Switch?: string;
  /** 查询字符串模式。当 Switch 为 on 时，该参数必填。取值有：full：全部保留；ignore：全部忽略；includeCustom：保留部分参数；excludeCustom：忽略部分参数。 */
  Action?: string;
  /** 指定参数值。仅当查询字符串模式 Action 为 includeCustom 或者 excludeCustom 时该参数生效，用于指定需要保留或者忽略的参数。最大支持 10 个参数。 */
  Values?: string[];
}

/** 回源 URL 重写 配置参数。 */
declare interface UpstreamURLRewriteParameters {
  /** 回源 URL 重写类型。仅支持填写 Path。 */
  Type?: string;
  /** 回源 URL 重写动作。取值有：replace：指替换完整路径。用于将完整的请求 URL Path 替换为指定路径。addPrefix：指增加路径前缀。用于增加指定路径前缀至请求 URL Path。rmvPrefix：指移除路径前缀。用于移除请求 URL Path 的指定路径前缀。regexReplace：指正则替换完整路径。用于通过 Google RE2 正则表达式匹配和替换完整路径。 */
  Action?: string;
  /** 回源 URL 重写值。需要满足 URL Path 规范，且保证重写后的 Path 以 / 开头，以防止回源 URL 的 Host 被修改，长度范围为 1～1024。当 Action 为 addPrefix 时，不能以 / 结尾；当 Action 为 rmvPrefix 时，不能存在 *；当 Action 为 regexReplace 时，支持用 $NUM 引用正则捕获组，其中 NUM 代表组编号，如 $1，最多支持 $9。 */
  Value?: string;
  /** 回源 URL 重写用于正则替换匹配完整路径的正则表达式。需要满足 Google RE2 规范，长度范围为 1～1024。当 Action 为 regexReplace 时，此字段必填，否则无需填写此字段。 */
  Regex?: string;
}

/** 用户风险等级配置。风险分数范围为 0～100，分数越高表示风险越高。 */
declare interface UserRiskProfile {
  /** 高风险请求的最低风险分数。分数大于等于该值时，判定为高风险。取值范围：[2, 99]默认值：50 */
  HighRiskMinScore?: number;
  /** 高风险请求的处置方式。SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Redirect：重定向；Challenge：挑战。默认值：Monitor */
  HighRiskRequestAction?: SecurityAction;
  /** 中风险请求的最低风险分数。分数大于等于该值且小于 HighRiskMinScore 时，判定为中风险；低于该值时，判定为低风险。取值范围：[1, 98]默认值：15 */
  MediumRiskMinScore?: number;
  /** 中风险请求的处置方式。SecurityAction 的 Name 取值支持：Deny：拦截；Monitor：观察；Redirect：重定向；Challenge：挑战。默认值：Monitor */
  MediumRiskRequestAction?: SecurityAction;
}

/** 自定义 nameservers */
declare interface VanityNameServers {
  /** 自定义 ns 开关，取值有： on：开启； off：关闭。 */
  Switch: string;
  /** 自定义 ns 列表。 */
  Servers?: string[];
}

/** 自定义名字服务器 IP 信息 */
declare interface VanityNameServersIps {
  /** 自定义名字服务器名称。 */
  Name: string;
  /** 自定义名字服务器 IPv4 地址。 */
  IPv4: string;
}

/** [Vary 特性](https://cloud.tencent.com/document/product/1552/89301) 配置参数。 */
declare interface VaryParameters {
  /** Vary 特性配置开关，取值有：on：开启；off：关闭。 */
  Switch: string;
}

/** 视频流配置参数。 */
declare interface VideoTemplateInfo {
  /** 视频流的编码格式，可选值：H.264: 使用 H.264 编码；H.265: 使用 H.265 编码。 */
  Codec: string;
  /** 视频帧率，取值范围：[0, 30]，单位：Hz。取值为 0，表示帧率和原始视频保持一致，但最大不超过 30。默认值：0。 */
  Fps?: number;
  /** 视频流的码率，取值范围：0 和 [128, 10000]，单位：kbps。取值为 0，表示自动根据视频画面和质量选择视频码率。默认值：0。 */
  Bitrate?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 1920]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 视频流高度（或短边）的最大值，取值范围：0 和 [128, 1080]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁”或者“拉长”。black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。默认值：black 。 */
  FillType?: string;
}

/** 无 */
declare interface Waf {
  /** Waf开关，取值为： on：开启； off：关闭。 */
  Switch: string;
  /** 策略ID。 */
  PolicyId?: number;
}

/** Waf配置。 */
declare interface WafConfig {
  /** WafConfig开关，取值有： on：开启； off：关闭。开关仅与配置是否生效有关，即使为off（关闭），也可以正常修改配置的内容。 */
  Switch: string;
  /** 上一次设置的防护级别，取值有： loose：宽松； normal：正常； strict：严格； stricter：超严格； custom：自定义。 */
  Level: string;
  /** 全局WAF模式，取值有： block：阻断（全局阻断，但可对详细规则配置观察）； observe：观察（无论详细规则配置什么，都为观察）。 */
  Mode: string;
  /** 托管规则详细配置。如果为null，默认使用历史配置。 */
  WafRule?: WafRule;
  /** AI规则引擎防护配置。如果为null，默认使用历史配置。 */
  AiRule?: AiRule;
}

/** Waf规则 */
declare interface WafRule {
  /** 托管规则开关，取值有： on：开启； off：关闭。 */
  Switch: string;
  /** 黑名单ID列表，将规则ID加入本参数列表中代表该ID关闭，即该规则ID不再生效。 */
  BlockRuleIDs: number[];
  /** 观察模式ID列表，将规则ID加入本参数列表中代表该ID使用观察模式生效，即该规则ID进入观察模式。 */
  ObserveRuleIDs: number[];
}

/** 序列化的安全结构 */
declare interface WebSecurity {
  /** 站点级策略的配置详情。 */
  ZoneDefaultPolicy?: SecurityPolicy;
  /** 域名级策略的配置详情。 */
  HostPolicy?: HostPolicy[];
  /** 策略模板的配置详情。 */
  Templates?: WebSecurityTemplates[];
}

/** 模板的安全配置。 */
declare interface WebSecurityTemplates {
  /** 策略模板的 ID */
  TemplateId?: string;
  /** 策略模板名称。由中文、英文、数字和下划线组成，不能以下划线开头，且长度不能超过 32 个字符。 */
  TemplateName?: string;
  /** 策略模板的策略配置，配置对所有关联了该策略模板的域名生效。 */
  Policy?: SecurityPolicy;
}

/** WebSocket配置 */
declare interface WebSocket {
  /** WebSocket 超时时间配置开关，取值有：on：使用Timeout作为WebSocket超时时间；off：平台仍支持WebSocket连接，此时使用系统默认的15秒为超时时间。 */
  Switch: string;
  /** 超时时间，单位为秒，最大超时时间120秒。 */
  Timeout?: number;
}

/** WebSocket 配置。 */
declare interface WebSocketParameters {
  /** WebSocket 超时时间配置开关，取值有：on：使用 Timeout 作为 WebSocket 超时时间；off：平台仍支持 WebSocket 连接，此时使用系统默认的 15 秒为超时时间。 */
  Switch?: string;
  /** 超时时间，单位为秒，最大超时时间 120 秒。注意：当 Switch 为 on 时，此字段必填，否则此字段不生效。 */
  Timeout?: number;
}

/** 站点详情。 */
declare interface Zone {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 站点名称。 */
  ZoneName?: string;
  /** 同名站点标识。允许输入数字、英文、"." 、"-" 和 "_" 组合，长度 200 个字符以内。 */
  AliasZoneName?: string;
  /** 站点加速区域，取值有： global：全球可用区； mainland：中国大陆可用区； overseas：全球可用区（不含中国大陆）。 */
  Area?: string;
  /** 站点接入类型，取值有： full：NS 接入类型； partial：CNAME 接入类型； noDomainAccess：无域名接入类型；dnsPodAccess：DNSPod 托管类型，该类型要求您的域名已托管在腾讯云 DNSPod； pages：Pages 类型； ai：边缘推理接入类型。 */
  Type?: string;
  /** 站点关联的标签。 */
  Tags?: Tag[];
  /** 计费资源列表。 */
  Resources?: Resource[];
  /** NS 类型站点详情。仅当 Type = full 时返回值。 */
  NSDetail?: NSDetail;
  /** CNAME 类型站点详情。仅当 Type = partial 时返回值。 */
  CNAMEDetail?: CNAMEDetail;
  /** DNSPod 托管类型站点详情。仅当 Type = dnsPodAccess 时返回值。 */
  DNSPodDetail?: DNSPodDetail;
  /** 站点创建时间。 */
  CreatedOn?: string;
  /** 站点修改时间。 */
  ModifiedOn?: string;
  /** 站点状态，取值有： active：NS 已切换； pending：NS 未切换； moved：NS 已切走； deactivated：被封禁。 initializing：待绑定套餐。 */
  Status?: string;
  /** CNAME 接入状态，取值有： finished：站点已验证； pending：站点验证中。 */
  CnameStatus?: string;
  /** 展示状态，取值有： active：已启用； inactive：未生效； paused：已停用。 */
  ActiveStatus?: string;
  /** 锁定状态，取值有： enable：正常，允许进行修改操作； disable：锁定中，不允许进行修改操作； plan_migrate：套餐迁移中，不允许进行修改操作。 */
  LockStatus?: string;
  /** 站点是否关闭。 */
  Paused?: boolean;
  /** 是否伪站点（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段），取值有： 0：非伪站点； 1：伪站点。 */
  IsFake?: number;
  /** 是否开启 CNAME 加速（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段），取值有： enabled：开启； disabled：关闭。 */
  CnameSpeedUp?: string;
  /** 归属权验证信息。（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段） */
  OwnershipVerification?: OwnershipVerification | null;
  /** 站点当前使用的 NS 列表。（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段） */
  OriginalNameServers?: string[];
  /** 腾讯云分配的 NS 列表。（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段） */
  NameServers?: string[];
  /** 用户自定义 NS 信息。（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段） */
  VanityNameServers?: VanityNameServers | null;
  /** 用户自定义 NS IP 信息。（该字段为历史保留字段，已不再维护，请根据站点类型参考对应字段） */
  VanityNameServersIps?: VanityNameServersIps[] | null;
  /** 版本管理配置组工作模式。站点各配置模块可按照配置组维度开启「版本管理模式」或「即时生效模式」，详情请参考 [版本管理](https://cloud.tencent.com/document/product/1552/113690)。 */
  WorkModeInfos?: ConfigGroupWorkModeInfo[];
}

/** 站点加速配置。 */
declare interface ZoneConfig {
  /** 智能加速配置。 */
  SmartRouting?: SmartRoutingParameters | null;
  /** 缓存过期时间配置。 */
  Cache?: CacheConfigParameters | null;
  /** 浏览器缓存配置。 */
  MaxAge?: MaxAgeParameters | null;
  /** 节点缓存键配置。 */
  CacheKey?: CacheKeyConfigParameters | null;
  /** 缓存预刷新配置。 */
  CachePrefresh?: CachePrefreshParameters | null;
  /** 离线缓存配置。 */
  OfflineCache?: OfflineCacheParameters | null;
  /** 智能压缩配置。 */
  Compression?: CompressionParameters | null;
  /** 访问协议强制 HTTPS 跳转配置。 */
  ForceRedirectHTTPS?: ForceRedirectHTTPSParameters | null;
  /** HSTS 相关配置。 */
  HSTS?: HSTSParameters | null;
  /** TLS 相关配置。 */
  TLSConfig?: TLSConfigParameters | null;
  /** OCSP 装订配置。 */
  OCSPStapling?: OCSPStaplingParameters | null;
  /** HTTP2 相关配置。 */
  HTTP2?: HTTP2Parameters | null;
  /** QUIC 访问配置。 */
  QUIC?: QUICParameters | null;
  /** HTTP2 回源配置。 */
  UpstreamHTTP2?: UpstreamHTTP2Parameters | null;
  /** IPv6 访问配置。 */
  IPv6?: IPv6Parameters | null;
  /** WebSocket 配置。 */
  WebSocket?: WebSocketParameters | null;
  /** POST 请求传输配置。 */
  PostMaxSize?: PostMaxSizeParameters | null;
  /** 客户端 IP 回源请求头配置。 */
  ClientIPHeader?: ClientIPHeaderParameters | null;
  /** 回源时是否携带客户端 IP 所属地域信息的配置。 */
  ClientIPCountry?: ClientIPCountryParameters | null;
  /** gRPC 协议支持配置。 */
  Grpc?: GrpcParameters | null;
  /** 网络错误日志记录配置。 */
  NetworkErrorLogging?: NetworkErrorLoggingParameters | null;
  /** 中国大陆加速优化配置。 */
  AccelerateMainland?: AccelerateMainlandParameters | null;
  /** 标准 Debug 配置。 */
  StandardDebug?: StandardDebugParameters | null;
  /** URL 规范化配置。 */
  URLNormalization?: URLNormalizationParameters | null;
}

/** 站点配置相关信息。 */
declare interface ZoneConfigParameters {
  /** 站点名称。 */
  ZoneName?: string;
  /** 站点配置信息。 */
  ZoneConfig?: ZoneConfig | null;
}

/** 站点级自定义变量配置，包括变量定义和变量运算。 */
declare interface ZoneCustomVariables {
  /** 站点级自定义变量列表。CustomVariable.Name 需要使用 user.zone. 作为前缀。变量按照数组顺序依次初始化，InitialValue 仅支持引用位于当前变量之前的变量，不支持引用当前变量自身或位于当前变量之后的变量。 */
  CustomVariables: CustomVariable[];
  /** 站点级自定义变量运算规则。运算中支持引用已定义的站点级自定义变量。此列表当前只支持填写一项规则，多填无效。 */
  CustomVariableOperations: CustomVariableOperation[];
}

/** 站点完整配置结构。 */
declare interface ZoneFullConfig {
  /** 语法版本，当前默认为 1.0，输入其他值将会报错。 */
  FormatVersion: string;
  /** 站点级配置，包含「站点加速」中所有配置项，且所有项均为必选，否则配置无效。 */
  ZoneConfig?: ZoneConfig;
  /** 站点级自定义变量配置，包括变量定义和变量运算。 */
  ZoneCustomVariables?: ZoneCustomVariables;
  /** 规则级配置，包含「规则引擎」中所有规则，且数组可为空，表示不启用任何规则。 */
  Rules?: ConfigGroupRuleEngineItem[];
  /** Web 安全防护配置，对应控制台中「安全防护 - Web 防护」里支持的功能。 */
  WebSecurity?: WebSecurity;
  /** 边缘函数触发规则配置，包含触发「边缘函数」中所有规则，且数组可为空，表示不启用任何规则。 */
  FunctionTriggers?: ConfigGroupFunctionTrigger[];
}

/** 返回站点信息 */
declare interface ZoneInfo {
  /** 站点id。 */
  ZoneId?: string;
  /** 站点名称。 */
  ZoneName?: string;
  /** 站点是否停用。取值有：false：非停用；true：停用。 */
  Paused?: boolean;
}

/** 站点配置。 */
declare interface ZoneSetting {
  /** 站点名称。 */
  ZoneName?: string;
  /** 站点加速区域信息，取值有： mainland：中国境内加速； overseas：中国境外加速。 */
  Area?: string;
  /** 节点缓存键配置。 */
  CacheKey?: CacheKey | null;
  /** Quic访问配置。 */
  Quic?: Quic | null;
  /** POST请求传输配置。 */
  PostMaxSize?: PostMaxSize | null;
  /** 智能压缩配置。 */
  Compression?: Compression | null;
  /** Http2回源配置。 */
  UpstreamHttp2?: UpstreamHttp2 | null;
  /** 访问协议强制Https跳转配置。 */
  ForceRedirect?: ForceRedirect | null;
  /** 缓存过期时间配置。 */
  CacheConfig?: CacheConfig | null;
  /** 源站配置。 */
  Origin?: Origin | null;
  /** 智能加速配置。 */
  SmartRouting?: SmartRouting | null;
  /** 浏览器缓存配置。 */
  MaxAge?: MaxAge | null;
  /** 离线缓存配置。 */
  OfflineCache?: OfflineCache | null;
  /** WebSocket配置。 */
  WebSocket?: WebSocket | null;
  /** 客户端IP回源请求头配置。 */
  ClientIpHeader?: ClientIpHeader | null;
  /** 缓存预刷新配置。 */
  CachePrefresh?: CachePrefresh | null;
  /** Ipv6访问配置。 */
  Ipv6?: Ipv6 | null;
  /** Https 加速配置。 */
  Https?: Https | null;
  /** 回源时是否携带客户端IP所属地域信息的配置。 */
  ClientIpCountry?: ClientIpCountry | null;
  /** Grpc协议支持配置。 */
  Grpc?: Grpc | null;
  /** 网络错误日志记录配置。 */
  NetworkErrorLogging?: NetworkErrorLogging | null;
  /** 图片优化相关配置。 */
  ImageOptimize?: ImageOptimize | null;
  /** 中国大陆加速优化配置。 */
  AccelerateMainland?: AccelerateMainland | null;
  /** 标准 Debug 配置。 */
  StandardDebug?: StandardDebug | null;
  /** 视频即时处理配置。 */
  JITVideoProcess?: JITVideoProcess | null;
}

declare interface ApplyFreeCertificateRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 申请免费证书的目标域名。 */
  Domain: string;
  /** 申请免费证书的验证方式，详细验证方式说明参考[免费证书申请方式说明文档](https://cloud.tencent.com/document/product/1552/90437) ，相关取值有：http_challenge：HTTP 访问文件验证方式，通过 HTTP 访问域名指定 URL 获取文件信息以完成免费证书申请验证；dns_challenge：DNS 委派验证方式，通过添加指定的主机记录解析指向 EdgeOne 以完成免费证书申请验证。注意：在触发本接口后，你需要根据返回的验证信息，完成验证内容配置。配置完成后，还需要通过检查免费证书申请结果接口进行验证，验证通过后，即可申请成功。在免费证书申请成功后，你可以调用配置域名证书接口为当前域名部署免费证书。 */
  VerificationMethod: string;
}

declare interface ApplyFreeCertificateResponse {
  /** 当 VerificationMethod 为 dns_challenge 时，域名申请免费证书的相关验证信息。 */
  DnsVerification?: DnsVerification;
  /** 当 VerificationMethod 为 http_challenge 时，域名申请免费证书的相关验证信息。 */
  FileVerification?: FileVerification;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindSecurityTemplateToEntityRequest {
  /** 需要绑定或解绑的域名所属站点 ID。 */
  ZoneId: string;
  /** 绑定至策略模板（或者从策略模板解绑）的域名列表。 */
  Entities: string[];
  /** 绑定或解绑操作选项。枚举值：bind： 绑定域名至策略模板。unbind-keep-policy： 将域名从策略模板解绑，解绑时保留当前策略。unbind-use-default： 将域名从策略模板解绑，并使用默认空白策略。 */
  Operate: string;
  /** 指定绑定或解绑的策略模板 ID 或站点全局策略。如需绑定至策略模板，或从策略模板解绑，请指定策略模板 ID；如需绑定至站点全局策略，或从站点全局策略解绑，请使用 @ZoneLevel@domain 参数值。注意：解绑后，域名将使用独立策略，并单独计算规则配额，请确保解绑前套餐规则配额充足。 */
  TemplateId: string;
  /** 传入域名如果已经绑定了策略模板（含站点级防护策略），通过设置该参数表示是否替换该模板。枚举值：true： 替换域名当前绑定的模板。false： 不替换域名当前绑定的模板。默认值：true注意：当设置为 false 时，若传入域名已经绑定策略模板，API 将返回错误；站点级防护策略也为一种策略模板。 */
  OverWrite?: boolean;
}

declare interface BindSecurityTemplateToEntityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindSharedCNAMERequest {
  /** 加速域名所属站点 ID。 */
  ZoneId: string;
  /** 绑定类型，取值有：bind：绑定；unbind：解绑。 */
  BindType: string;
  /** 接入域名与共享 CNAME 的绑定关系。 */
  BindSharedCNAMEMaps: BindSharedCNAMEMap[];
}

declare interface BindSharedCNAMEResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BindZoneToPlanRequest {
  /** 未绑定套餐的站点ID。 */
  ZoneId: string;
  /** 待绑定的目标套餐ID。 */
  PlanId: string;
}

declare interface BindZoneToPlanResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckCnameStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 需要检测 CNAME 配置状态的域名列表，可以为：加速域名;别称域名。 */
  RecordNames: string[];
}

declare interface CheckCnameStatusResponse {
  /** 接入域名的 CNAME 配置状态信息列表。 */
  CnameStatus?: CnameStatus[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckFreeCertificateVerificationRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 加速域名，该域名为[申请免费证书](https://cloud.tencent.com/document/product/1552/124807)时使用的域名。 */
  Domain: string;
}

declare interface CheckFreeCertificateVerificationResponse {
  /** 免费证书申请成功时，该证书颁发给的域名。注意：一个域名只允许申请一本免费证书， 如果已经有泛域名申请了免费证书的情况下，其子域名会匹配使用该泛域名证书。 */
  CommonName?: string;
  /** 免费证书申请成功时，该证书使用的签名算法，当前仅支持 RSA 2048。 */
  SignatureAlgorithm?: string;
  /** 免费证书申请成功时，该证书的过期时间。时间为世界标准时间（UTC）， 遵循 ISO 8601 标准的日期和时间格式。 */
  ExpireTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CheckResourceRequest {
}

declare interface CheckResourceResponse {
  /** 资源是否存在 */
  IsExistsResource?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ConfirmMultiPathGatewayOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
  /** 回源 IP 版本号。 */
  OriginACLVersion: number;
}

declare interface ConfirmMultiPathGatewayOriginACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ConfirmOriginACLUpdateRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface ConfirmOriginACLUpdateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAccelerationDomainRequest {
  /** 加速域名所属站点 ID。 */
  ZoneId: string;
  /** 加速域名。 */
  DomainName: string;
  /** 源站信息。 */
  OriginInfo: OriginInfo;
  /** 回源协议，取值有：FOLLOW：协议跟随；HTTP：HTTP 协议回源；HTTPS：HTTPS 协议回源。不填默认为：FOLLOW。 */
  OriginProtocol?: string;
  /** HTTP 回源端口，默认值80，取值：1～65535。当 OriginProtocol = FOLLOW 或 HTTP 时生效。 */
  HttpOriginPort?: number;
  /** HTTPS 回源端口，默认值443，取值：1～65535。当 OriginProtocol = FOLLOW 或 HTTPS 时生效。 */
  HttpsOriginPort?: number;
  /** IPv6 状态，取值有：follow：遵循站点 IPv6 配置；on：开启状态；off：关闭状态。不填默认为：follow。 */
  IPv6Status?: string;
  /** 指定域名绑定的共享 CNAME 地址，不传时使用默认 CNAME。绑定共享 CNAME 要求所有域名的调度策略保持一致，以下配置将影响调度策略，在不一致时绑定共享 CNAME 将按照以下方式处理：- IPv6 访问：不允许创建域名，请修改 IPv6Status 已保持与共享 CNAME 绑定的其余域名配置一致；- DDoS 防护：如果选择的共享 CNAME 已启用 DDoS 防护，则创建域名时，将默认为该域名启用 DDoS 防护。- 中国大陆网络优化（国际加速）：不允许创建域名，请保持当前域名的中国大陆网络优化（国际加速）配置与共享 CNAME 绑定的其余域名一致后重试。注：共享 CNAME 当前仍在内测中，如需使用，请联系我们开通。 */
  SharedCNAME?: string;
}

declare interface CreateAccelerationDomainResponse {
  /** 当您的站点未进行归属权验证时，您可通过该参数返回的信息单独对域名进行归属权校验。详情参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789)。 */
  OwnershipVerification?: OwnershipVerification | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAliasDomainRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 别称域名名称。 */
  AliasName: string;
  /** 目标域名名称。 */
  TargetName: string;
  /** 证书配置，取值有： none：不配置； hosting：SSL托管证书。默认取值为 none。 */
  CertType?: string;
  /** 当 CertType 取值为 hosting 时需填入相应证书 ID。 */
  CertId?: string[];
}

declare interface CreateAliasDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateApplicationProxyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 当 ProxyType=hostname 时，表示域名或子域名；当 ProxyType=instance 时，表示代理名称。 */
  ProxyName: string;
  /** 调度模式，取值有：ip：表示Anycast IP调度；domain：表示CNAME调度。 */
  PlatType: string;
  /** 是否开启安全，取值有：0：关闭安全；1：开启安全。 */
  SecurityType: number;
  /** 是否开启加速，取值有：0：关闭加速；1：开启加速。 */
  AccelerateType: number;
  /** 四层代理模式，取值有： instance：表示实例模式。不填写使用默认值instance。 */
  ProxyType?: string;
  /** 会话保持时间，取值范围：30-3600，单位：秒。不填写使用默认值600。 */
  SessionPersistTime?: number;
  /** Ipv6 访问配置。不填写表示关闭 Ipv6 访问。 */
  Ipv6?: Ipv6;
  /** 规则详细信息。不填写则不创建规则。 */
  ApplicationProxyRules?: ApplicationProxyRule[];
  /** 中国大陆加速优化配置。不填写表示关闭中国大陆加速优化。 */
  AccelerateMainland?: AccelerateMainland;
}

declare interface CreateApplicationProxyResponse {
  /** 新增的四层代理应用ID。 */
  ProxyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateApplicationProxyRuleRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
  /** 协议，取值有：TCP：TCP协议；UDP：UDP协议。 */
  Proto: string;
  /** 端口，支持格式：80：80端口；81-90：81至90端口。 */
  Port: string[];
  /** 源站类型，取值有：custom：手动添加；loadbalancer：负载均衡；origins：源站组。 */
  OriginType: string;
  /** 源站信息：当 OriginType 为 custom 时，表示一个或多个源站，如`["8.8.8.8","9.9.9.9"]` 或 `OriginValue=["test.com"]`；当 OriginType 为 loadbalancer 时，表示一个负载均衡，如`["lb-xdffsfasdfs"]`；当 OriginType 为 origins 时，要求有且仅有一个元素，表示源站组ID，如`["origin-537f5b41-162a-11ed-abaa-525400c5da15"]`。 */
  OriginValue: string[];
  /** 传递客户端IP，取值有：TOA：TOA（仅Proto=TCP时可选）；PPV1：Proxy Protocol传递，协议版本V1（仅Proto=TCP时可选）；PPV2：Proxy Protocol传递，协议版本V2；OFF：不传递。默认值：OFF。 */
  ForwardClientIp?: string;
  /** 是否开启会话保持，取值有：true：开启；false：关闭。默认值：false。 */
  SessionPersist?: boolean;
  /** 会话保持的时间，单位为秒，只有当SessionPersist为true时，该值才会生效。 */
  SessionPersistTime?: number;
  /** 源站端口，支持格式：单端口：80；端口段：81-90，81至90端口。 */
  OriginPort?: string;
  /** 规则标签。默认值为空字符串。 */
  RuleTag?: string;
}

declare interface CreateApplicationProxyRuleResponse {
  /** 规则ID */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCLSIndexRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 实时日志投递任务 ID。 */
  TaskId: string;
}

declare interface CreateCLSIndexResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateConfigGroupVersionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 待新建版本的配置组 ID。您可以通过查询环境信息接口（DescribeEnvironments）获取完整的环境信息，环境信息中包含了每个配置组类型的配置组 ID。取值参考：DescribeEnvironments 返回值 EnvInfos */
  GroupId: string;
  /** 待提交的版本配置内容。要求采用 JSON 格式，按照 UTF-8 方式进行编码。配置文件内容可参考下方示例和 配置组语法说明。注意：当 InputType 为 Content（或不传）时本参数必填，且配置内容大小不能超过 10 MB；当 InputType 为 UploadId 时本参数不能传入。 */
  Content?: string;
  /** 版本描述，可输入最大长度为 50 个字符，可以通过本字段填写该版本的使用场景等。 */
  Description?: string;
  /** 新版本所基于的来源版本 ID。新版本将在该来源版本的配置基础上派生创建。该字段可选，未传入时默认采用当前生产环境正在生效的版本作为来源版本。取值参考：CreateConfigGroupVersion 返回值 VersionIdDescribeConfigGroupVersions 返回值 ConfigGroupVersionInfos */
  SourceVersion?: string;
}

declare interface CreateConfigGroupVersionResponse {
  /** 版本 ID。 */
  VersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateContentIdentifierRequest {
  /** 内容标识符的描述，长度限制不超过 20 个字符。 */
  Description: string;
  /** 待绑定的目标套餐 ID，仅限企业版可用。当您账号下已存在套餐时，需要先前往 [套餐管理](https://console.cloud.tencent.com/edgeone/package) 获取套餐 ID，直接将内容标识符绑定至该套餐；若您当前没有可绑定的套餐时，请先购买企业版套餐。 */
  PlanId: string;
  /** 标签。该参数用于对内容标识符进行分权限管控。您需要先前往 [标签控制台](https://console.cloud.tencent.com/tag/taglist) 创建标签才可以在此处传入对应的标签键和标签值。 */
  Tags?: Tag[];
}

declare interface CreateContentIdentifierResponse {
  /** 生成的内容标识符 ID。创建完成之后您可以前往规则引擎在一定匹配条件下「设置内容标识符」。 */
  ContentId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCustomGroupRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组名称。 */
  GroupName: string;
  /** 自定义组类型。创建后不可修改，不同类型的自定义组支持的条目类型不同。枚举值：TLSFingerprint： TLS 指纹组，支持 JA3、JA4 类型的条目UA： UA 组，支持 UA 类型的条目Referer： Referer 组，支持 Referer 类型的条目 */
  GroupType: string;
  /** 自定义组条目列表。 */
  GroupItems: CustomGroupItem[];
}

declare interface CreateCustomGroupResponse {
  /** 自定义组唯一标识 ID。 */
  GroupId?: string;
  /** 自定义组名称。 */
  GroupName?: string;
  /** 自定义组类型。枚举值：TLSFingerprint： TLS 指纹组UA： UA 组Referer： Referer 组 */
  GroupType?: string;
  /** 自定义组条目列表。 */
  GroupItems?: CustomGroupItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateCustomizeErrorPageRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义响应页面名称，名称为 2-30 个字符。 */
  Name: string;
  /** 自定义响应页面类型，取值有：text/htmlapplication/jsonplain/texttext/xmltext/csstext/javascriptapplication/javascripttext/markdown */
  ContentType: string;
  /** 自定义响应页面描述，描述不超过 60 个字符。 */
  Description?: string;
  /** 自定义响应页面内容，内容不超过 16KB。 */
  Content?: string;
}

declare interface CreateCustomizeErrorPageResponse {
  /** 自定义响应页面 ID。 */
  PageId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDnsRecordRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** DNS 记录名，如果是中文、韩文、日文域名，需要转换为 punycode 后输入。 */
  Name: string;
  /** DNS 记录类型，取值有：A：将域名指向一个外网 IPv4 地址，如 8.8.8.8；AAAA：将域名指向一个外网 IPv6 地址；MX：用于邮箱服务器。存在多条 MX 记录时，优先级越低越优先；CNAME：将域名指向另一个域名，再由该域名解析出最终 IP 地址；TXT：对域名进行标识和说明，常用于域名验证和 SPF 记录（反垃圾邮件）；NS：如果需要将子域名交给其他 DNS 服务商解析，则需要添加 NS 记录。根域名无法添加 NS 记录；CAA：指定可为本站点颁发证书的 CA；SRV：标识某台服务器使用了某个服务，常见于微软系统的目录管理。不同的记录类型呢例如 SRV、CAA 记录对主机记录名称、记录值格式有不同的要求，各记录类型的详细说明介绍和格式示例请参考：[解析记录类型介绍](https://cloud.tencent.com/document/product/1552/90453)。 */
  Type: string;
  /** DNS 记录内容，根据 Type 值填入与之相对应的内容，如果是中文、韩文、日文域名，需要转换为 punycode 后输入。 */
  Content: string;
  /** DNS 记录解析线路，不指定默认为 Default，表示默认解析线路，代表全部地域生效。- 解析线路配置仅适用于当 Type（DNS 记录类型）为 A、AAAA、CNAME 时。- 解析线路配置仅适用于标准版、企业版套餐使用，取值请参考：[解析线路及对应代码枚举](https://cloud.tencent.com/document/product/1552/112542)。 */
  Location?: string;
  /** 缓存时间，用户可指定值范围 60~86400，数值越小，修改记录各地生效时间越快，默认为 300，单位：秒。 */
  TTL?: number;
  /** DNS 记录权重，用户可指定值范围 -1~100，设置为 0 时表示不解析，不指定默认为 -1，表示不设置权重。权重配置仅适用于当 Type（DNS 记录类型）为 A、AAAA、CNAME 时。注意：同一个子域名下，相同解析线路的不同 DNS 记录，应保持同时设置权重或者同时都不设置权重。 */
  Weight?: number;
  /** MX 记录优先级，该参数仅在当 Type（DNS 记录类型）为 MX 时生效，值越小优先级越高，用户可指定值范围0~50，不指定默认为0。 */
  Priority?: number;
}

declare interface CreateDnsRecordResponse {
  /** DNS 记录 ID。 */
  RecordId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateEdgeKVNamespaceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。输入内容有以下限制：支持输入 1-50 个字符，允许的字符为 a-z、A-Z、0-9、-，且 - 不能单独注册或连续使用，不能放在开头或结尾。在同站点下，名称需保证唯一。 */
  Namespace: string;
  /** 命名空间描述。用于说明命名空间的用途或业务含义。最大支持 256 个字符。 */
  Remark?: string;
}

declare interface CreateEdgeKVNamespaceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFunctionReplicaRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 边缘函数副本名称。限制可输入 1-50 个字符，允许的字符为a-z、0-9、-，且-不能单独注册或连续使用，不能放在开头或结尾。同一 FunctionId 下副本名称需唯一。 */
  ReplicaName: string;
  /** 边缘函数副本内容，当前仅支持 JavaScript 代码，最大支持 5MB。 */
  Content: string;
  /** 边缘函数副本描述。最大支持 50 个字符。 */
  Remark?: string;
}

declare interface CreateFunctionReplicaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFunctionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数名称，只能包含小写字母、数字、连字符，以数字或字母开头，以数字或字母结尾，最大支持 30 个字符。 */
  Name: string;
  /** 函数内容，当前仅支持 JavaScript 代码，最大支持 5MB 大小。 */
  Content: string;
  /** 函数描述，最大支持 60 个字符。 */
  Remark?: string;
}

declare interface CreateFunctionResponse {
  /** 函数 ID。 */
  FunctionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateFunctionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则条件列表，相同触发规则的不同条件匹配项之间为或关系。 */
  FunctionRuleConditions: FunctionRuleCondition[];
  /** 函数选择配置类型： direct：直接指定执行函数； weight：基于权重比选择函数； region：基于客户端 IP 的国家/地区选择函数。不填时默认为 direct 。 */
  TriggerType?: string;
  /** 指定执行的函数 ID。当 TriggerType 为 direct 或 TriggerType 不填时生效。 */
  FunctionId?: string;
  /** 基于客户端 IP 国家/地区的函数选择配置，当 TriggerType 为 region 时生效且 RegionMappingSelections 必填。RegionMappingSelections 中至少包含一项 Regions 为 Default 的配置。 */
  RegionMappingSelections?: FunctionRegionSelection[];
  /** 基于权重的函数选择配置，当 TriggerType 为 weight 时生效且 WeightedSelections 必填。WeightedSelections 中的所有权重之和需要为100。 */
  WeightedSelections?: FunctionWeightedSelection[];
  /** 规则描述，最大支持 60 个字符。 */
  Remark?: string;
}

declare interface CreateFunctionRuleResponse {
  /** 规则 ID。 */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInferenceAPITokenRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理 API Token 的名称，长度限制不超过 30 个字符。 */
  Name: string;
}

declare interface CreateInferenceAPITokenResponse {
  /** 推理 API Token ID。 */
  TokenId?: string;
  /** 推理 API Token 内容。 */
  Content?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInferenceDomainRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务ID。 */
  ServiceId: string;
  /** 推理服务域名。 */
  Domain: string;
  /** 推理任务请求鉴权开关。枚举值：Off： 关闭鉴权；On： 开启鉴权。默认值：On。 */
  AuthSwitch?: string;
}

declare interface CreateInferenceDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateInferenceServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务的名称。长度限制不超过 30 个字符，仅支持小写字母、数字、连字符，以字母开头，数字或字母结尾，不支持重复。 */
  Name: string;
  /** 模型服务监听端口。取值范围：[1024, 9999] */
  ListenPort: number;
  /** 推理服务的容器配置。当前仅支持设置 1 个容器。 */
  Containers: InferenceContainerConfig[];
  /** 推理服务的资源配置。 */
  ResourceConfig: InferenceResourceConfig;
  /** 推理服务亲和性配置。 */
  AffinityConfig?: InferenceAffinityConfig;
  /** 推理服务的请求路径列表。最多支持 20 个路径。 */
  RequestPaths?: string[];
  /** 描述信息。长度限制不超过 60 个字符。 */
  Description?: string;
}

declare interface CreateInferenceServiceResponse {
  /** 服务 ID。 */
  ServiceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateJustInTimeTranscodeTemplateRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 即时转码模板名称，长度限制：64 个字符。 */
  TemplateName: string;
  /** 模板描述信息，长度限制：256 个字符。默认为空。 */
  Comment?: string;
  /** 启用视频流开关，取值：on：开启；off：关闭。默认值：on。 */
  VideoStreamSwitch?: string;
  /** 启用音频流开关，取值：on：开启；off：关闭。默认值：on。 */
  AudioStreamSwitch?: string;
  /** 视频流配置参数，当 VideoStreamSwitch 为 on，该字段必填。 */
  VideoTemplate?: VideoTemplateInfo;
  /** 音频流配置参数，当 AudioStreamSwitch 为 on，该字段必填。 */
  AudioTemplate?: AudioTemplateInfo;
}

declare interface CreateJustInTimeTranscodeTemplateResponse {
  /** 即时转码模板唯一标识，用于即时转码 URL 拼接。 */
  TemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateL4ProxyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例名称，可输入 1-50 个字符，允许的字符为 a-z、0-9、-，且 - 不能单独注册或连续使用，不能放在开头或结尾。创建完成后不支持修改。 */
  ProxyName: string;
  /** 四层代理实例加速区域。mainland：中国大陆可用区；overseas：全球可用区（不含中国大陆）；global：全球可用区。 */
  Area: string;
  /** 是否开启 IPv6 访问，不填写时默认为 off。该配置仅在部分加速区域和安全防护配置下支持开启，详情请参考 [新建四层代理实例](https://cloud.tencent.com/document/product/1552/90025) 。取值为：on：开启；off：关闭。 */
  Ipv6?: string;
  /** 是否开启固定 IP，不填写时默认为 off。该配置仅在部分加速区域和安全防护配置下支持开启，详情请参考 [新建四层代理实例](https://cloud.tencent.com/document/product/1552/90025) 。取值为：on：开启；off：关闭。 */
  StaticIp?: string;
  /** 是否开启中国大陆网络优化，不填写时默认为 off。该配置仅在部分加速区域和安全防护配置下支持开启，详情请参考 [新建四层代理实例](https://cloud.tencent.com/document/product/1552/90025) 。取值为：on：开启；off：关闭。 */
  AccelerateMainland?: string;
  /** L3/L4 DDoS 防护配置，不填写时默认使用平台默认防护选项。详情参考 [独立 DDoS 防护](https://cloud.tencent.com/document/product/1552/95994)。本字段已废弃，请使用 DDosProtectionId 字段指定关联的DDoS防护配置。 */
  DDosProtectionConfig?: DDosProtectionConfig;
}

declare interface CreateL4ProxyResponse {
  /** 四层实例 ID。 */
  ProxyId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateL4ProxyRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 转发规则列表。单次最多支持 200 条转发规则。注意：L4ProxyRule 在此处使用时，Protocol、PortRange、OriginType、OriginValue、OriginPortRange 为必填字段；ClientIPPassThroughMode、SessionPersist、SessionPersistTime、RuleTag 均为选填字段；RuleId、Status 请勿填写。 */
  L4ProxyRules: L4ProxyRule[];
}

declare interface CreateL4ProxyRulesResponse {
  /** 新增转发规则的 ID，以数组的形式返回。 */
  L4ProxyRuleIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateL7AccRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则内容。 */
  Rules: RuleEngineItem[];
}

declare interface CreateL7AccRulesResponse {
  /** 规则 ID 列表。 */
  RuleIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLoadBalancerRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 实例名称，可输入 1-200 个字符，允许字符为 a-z，A-Z，0-9，_，-。 */
  Name: string;
  /** 实例类型，取值有：HTTP_V2：HTTP 专用型（V2），支持添加 HTTP 专用型和通用型源站组，仅支持被站点加速相关服务引用（如域名服务和规则引擎）。该实例类型支持选择发起探测的区域，可显著降低探测请求量但对源站的健康感知灵敏度更低；HTTP：HTTP 专用型（V1），支持添加 HTTP 专用型和通用型源站组，仅支持被站点加速相关服务引用（如域名服务和规则引擎）。该实例类型不支持选择发起探测的区域，探测请求量较大但对源站的健康感知灵敏度更高；GENERAL：通用型，仅支持添加通用型源站组，能被站点加速服务（如域名服务和规则引擎）和四层代理引用。该实例类型不支持选择发起探测的区域，探测请求量较大但对源站的健康感知灵敏度更高。 */
  Type: string;
  /** 源站组列表及其对应的容灾调度优先级。详情请参考 快速创建负载均衡实例 中的示例场景。 */
  OriginGroups: OriginGroupInLoadBalancer[];
  /** 健康检查策略。详情请参考 健康检查策略介绍。不填写时，默认为不启用健康检查。 */
  HealthChecker?: HealthChecker;
  /** 源站组间的流量调度策略，取值有：Pritory：按优先级顺序进行故障转移。默认值为 Pritory。 */
  SteeringPolicy?: string;
  /** 实际访问某源站失败时的请求重试策略，详情请参考 请求重试策略介绍，取值有：OtherOriginGroup：单次请求失败后，请求优先重试下一优先级源站组；OtherRecordInOriginGroup：单次请求失败后，请求优先重试同源站组内的其他源站。默认值为 OtherRecordInOriginGroup。 */
  FailoverPolicy?: string;
}

declare interface CreateLoadBalancerResponse {
  /** 负载均衡实例 ID。 */
  InstanceId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLogAnalysisDownloadTaskRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 数据归属地区，可选值：mainland：中国大陆境内；overseas：全球（不含中国大陆）。注意：若站点服务区域为“全球可用区”，获取全部数据需要分别查询 mainland 和 overseas 的数据。 */
  Area: string;
  /** 开始时间，示例值：2020-04-29T00:00:00Z。套餐版本不同，支持的可查询开始时间至今的最大时间跨度不同，详情请见 套餐选型对比。 */
  StartTime: string;
  /** 结束时间，示例值：2020-04-30T00:00:00Z。单次查询的开始时间到结束时间跨度最大为 31 天。 */
  EndTime: string;
  /** 日志类型，可选值： l7-access-logs：七层访问日志；web-attack：托管规则日志。默认为 l7-access-logs 。 */
  LogType?: string;
  /** 日志匹配条件，最大长度 12KB。 */
  Condition?: string;
  /** 文件格式，可选值：csv默认为 csv。 */
  Format?: string;
  /** 原始日志的时间排序，可选值： asc：升序； desc：降序。 默认为 desc。 */
  Sort?: string;
}

declare interface CreateLogAnalysisDownloadTaskResponse {
  /** 日志分析下载任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLogStoreRequest {
  /** 日志库所属站点 ID 。 */
  ZoneId: string;
  /** 日志类型。取值有：l7-access-logs ：七层访问日志；web-attack ：托管规则日志。 */
  LogType: string;
  /** 数据区域。取值有：mainland ：中国大陆；overseas ：全球（不含中国大陆）。 */
  Area: string;
  /** 日志库内日志留存时长，单位：天。可选值：31 ；183 ；365 。 */
  RetentionDays: number;
}

declare interface CreateLogStoreResponse {
  /** 本次创建出的日志库 ID 。 */
  LogStoreId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMultiPathGatewayLineRequest {
  /** 站点 ID 。 */
  ZoneId: string;
  /** 多通道安全网关 ID 。 */
  GatewayId: string;
  /** 线路类型，取值有： direct ：直连线路，不支持修改和删除。 proxy ：EdgeOne 四层代理线路，支持修改实例 ID 和规则 ID，不支持删除。 custom ：自定义线路，支持修改、删除实例 ID 和规则 ID。 */
  LineType: string;
  /** 线路地址，格式为 ip:port。 */
  LineAddress: string;
  /** 四层代理实例 ID，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）必传，可由接口 [DescribeL4Proxy](https://cloud.tencent.com/document/api/1552/103413) 获取。 */
  ProxyId?: string;
  /** 转发规则 ID ，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）必传，可以从接口 [DescribeL4ProxyRules](https://cloud.tencent.com/document/api/1552/103412) 获取。 */
  RuleId?: string;
}

declare interface CreateMultiPathGatewayLineResponse {
  /** 线路 ID ， 取值有: line-1： EdgeOne 四层代理线路，支持修改实例和规则，不支持删除； line-2 及以上：EdgeOne 四层代理线路或者自定义线路，支持修改、删除实例和规则。 */
  LineId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMultiPathGatewayRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关类型，取值有： cloud：云上网关，腾讯云创建和管理的网关； private：自有网关，用户部署的私有网关。 */
  GatewayType: string;
  /** 网关名称，16 个字符以内，可用字符（a-z,A-Z,0-9,-,_）。 */
  GatewayName: string;
  /** 网关端口，范围 1～65535（除去 8888 ）。 */
  GatewayPort: number;
  /** 网关地域，GatewayType 取值为 cloud（云上网关）必填。可以从接口 DescribeMultiPathGatewayRegions 获取 RegionId 列表。 */
  RegionId?: string;
  /** 网关地址，GatewayType 取值为 private（自有网关）必填，使用该地址时，请确保该地址已录入腾讯云多通道安全加速网关系统。如未录入，需要在本接口调用前通过工单或者联系架构师把网关 IP 地址提前录入腾讯云多通道安全加速网关系统。 */
  GatewayIP?: string;
}

declare interface CreateMultiPathGatewayResponse {
  /** 网关 ID。 */
  GatewayId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMultiPathGatewaySecretKeyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 多通道安全加速网关接入密钥，base64字符串，编码前字符串长度为 32-48 个字符，非必填，不填系统自动生成，可通过接口 DescribeMultiPathGatewaySecretKey 查询。 */
  SecretKey?: string;
}

declare interface CreateMultiPathGatewaySecretKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateOriginGroupRequest {
  /** 站点 ID */
  ZoneId: string;
  /** 源站记录信息，此参数必填。 */
  Records: OriginRecord[];
  /** 源站组名称，可输入1 - 200个字符，允许的字符为 a - z, A - Z, 0 - 9, _, - 。 */
  Name?: string;
  /** 源站组类型，此参数必填，取值有：GENERAL：通用型源站组，仅支持添加 IP/域名 源站，可以被域名服务、规则引擎、四层代理、通用型负载均衡、HTTP 专用型负载均衡引用；HTTP： HTTP 专用型源站组，支持添加 IP/域名、对象存储源站作为源站，无法被四层代理引用，仅支持被添加加速域名、规则引擎-修改源站、HTTP 专用型负载均衡引用。 */
  Type?: string;
  /** 回源 Host Header，仅 Type = HTTP 时传入生效，规则引擎修改 Host Header 配置优先级高于源站组的 Host Header。 */
  HostHeader?: string;
}

declare interface CreateOriginGroupResponse {
  /** 源站组ID。 */
  OriginGroupId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePlanForZoneRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 所要购买套餐的类型，取值有： sta: 全球内容分发网络（不包括中国大陆）标准版套餐； sta_with_bot: 全球内容分发网络（不包括中国大陆）标准版套餐附带bot管理； sta_cm: 中国大陆内容分发网络标准版套餐； sta_cm_with_bot: 中国大陆内容分发网络标准版套餐附带bot管理； sta_global ：全球内容分发网络（包括中国大陆）标准版套餐； sta_global_with_bot ：全球内容分发网络（包括中国大陆）标准版套餐附带bot管理； ent: 全球内容分发网络（不包括中国大陆）企业版套餐； ent_with_bot: 全球内容分发网络（不包括中国大陆）企业版套餐附带bot管理； ent_cm: 中国大陆内容分发网络企业版套餐； ent_cm_with_bot: 中国大陆内容分发网络企业版套餐附带bot管理。 ent_global ：全球内容分发网络（包括中国大陆）企业版套餐； ent_global_with_bot ：全球内容分发网络（包括中国大陆）企业版套餐附带bot管理。当前账户可购买套餐类型请以DescribeAvailablePlans返回为准。 */
  PlanType: string;
}

declare interface CreatePlanForZoneResponse {
  /** 购买的资源名字列表。 */
  ResourceNames?: string[];
  /** 购买的订单号列表。 */
  DealNames?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePlanRequest {
  /** 订阅的套餐类型，取值有： personal：个人版套餐，预付费套餐； basic：基础版套餐，预付费套餐； standard：标准版套餐，预付费套餐； enterprise：企业版套餐，后付费套餐。订阅预付费套餐时，请确保账号内有足够余额，余额不足会产生一个待支付的订单。计费概述参考 [Edgeone计费概述](https://cloud.tencent.com/document/product/1552/94156)不同套餐区别参考 [Edgeone计费套餐选型对比](https://cloud.tencent.com/document/product/1552/94165) */
  PlanType: string;
  /** 是否自动使用代金券，取值有： true：是； false：否。该参数仅在 PlanType 为 personal, basic, standard 时有效。不填写使用默认值 false。 */
  AutoUseVoucher?: string;
  /** 订阅预付费套餐参数，PlanType 为 personal, basic, standard 时，可以选填该参数，用于传入套餐的订阅时长和是否开启自动续费。不填该参数时，默认开通套餐时长为 1 个月，不开启自动续费。 */
  PrepaidPlanParam?: PrepaidPlanParam;
}

declare interface CreatePlanResponse {
  /** 套餐 ID，形如 edgeone-2unuvzjmmn2q。 */
  PlanId?: string;
  /** 订单号。 */
  DealName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePrefetchTaskRequest {
  /** 站点 ID。若您希望快速提交不同站点下的 Targets Url，可以将其填写为 *，但前提是调用该 API 的账号必须具备主账号下全部站点资源的权限。 */
  ZoneId: string;
  /** 要预热的资源列表，必填。每个元素格式类似如下:http://www.example.com/example.txt。注意：提交任务数受计费套餐配额限制，请查看 [EO计费套餐](https://cloud.tencent.com/document/product/1552/77380)。 */
  Targets?: string[];
  /** 预热模式，取值有：default：默认模式，即预热到中间层；edge：边缘预热模式，即预热到边缘和中间层。不填写时，默认值为 default。注意事项：1.预热至边缘产生的边缘层流量，会计入计费流量；2.边缘预热默认分配单独的预热额度 1000 条/天，不消费常规预热额度。说明：该参数为白名单功能，如有需要，请联系腾讯云工程师处理。 */
  Mode?: string;
  /** 是否对url进行encode，若内容含有非 ASCII 字符集的字符，请开启此开关进行编码转换（编码规则遵循 RFC3986）。 */
  EncodeUrl?: boolean;
  /** 若需要携带 HTTP 头部信息预热，可入参该参数，否则放空即可。 */
  Headers?: Header[];
  /** 媒体分片预热控制，取值有：on：开启分片预热，预热描述文件，并递归解析描述文件分片进行预热；off：仅预热提交的描述文件；不填写时，默认值为 off。注意事项：1. 支持的描述文件为 M3U8，对应分片为 TS；2. 要求描述文件能正常请求，并按行业标准描述分片路径；3. 递归解析深度不超过 3 层；4. 解析获取的分片会正常累加每日预热用量，当用量超出配额时，会静默处理，不再执行预热。说明：该参数为白名单功能，如有需要，请联系腾讯云工程师处理。 */
  PrefetchMediaSegments?: string;
}

declare interface CreatePrefetchTaskResponse {
  /** 任务 ID。 */
  JobId?: string;
  /** 失败的任务列表。 */
  FailedList?: FailReason[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePurgeTaskRequest {
  /** 站点 ID。若您希望快速提交不同站点下的 Targets Url，可以将其填写为 *，但前提是调用该 API 的账号必须具备主账号下全部站点资源的权限。 */
  ZoneId: string;
  /** 节点缓存清除类型，取值有：purge_url：URL刷新；purge_prefix：目录刷新；purge_host：Hostname 刷新；purge_all：站点下全部缓存刷新（取该值时不支持 ZoneId 入参为 *）；purge_cache_tag：cache-tag 刷新。缓存清除类型详情请查看[清除缓存](https://cloud.tencent.com/document/product/1552/70759)。 */
  Type: string;
  /** 节点缓存清除方法，针对目录刷新、Hostname 刷新以及刷新全部缓存类型有效，取值有： invalidate：仅刷新目录下产生了更新的资源； delete：无论目录下资源是否更新都刷新节点资源。默认值： invalidate。 */
  Method?: string;
  /** 需清除缓存的资源列表，如 https://www.example.com/example.jpg，必须携带协议信息。更多元素格式依据清除缓存类型而定，可参考下方接口调用示例。单次提交的任务数受计费套餐配额限制，请查看 [EO 计费套餐](https://cloud.tencent.com/document/product/1552/77380)。 */
  Targets?: string[];
  /** 若有编码转换，仅清除编码转换后匹配的资源。若内容含有非 ASCII 字符集的字符，请开启此开关进行编码转换（编码规则遵循 RFC3986）。 */
  EncodeUrl?: boolean;
  /** 节点缓存清除类型取值为 purge_cache_tag 时，该参数必填，入参值为域名。 */
  CacheTag?: CacheTag;
}

declare interface CreatePurgeTaskResponse {
  /** 任务 ID。 */
  JobId?: string;
  /** 失败的任务列表及原因。 */
  FailedList?: FailReason[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRealtimeLogDeliveryTaskRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 数据投递区域，可选值：mainland：中国大陆境内；overseas：全球（不含中国大陆）。 */
  Area: string;
  /** 数据投递类型，可选值：l7-access-logs：七层访问日志；application：四层代理日志；function：边缘函数运行日志；web-attack：托管规则日志；以下类型日志合并入 l7-access-logs，不再支持新增：domain：站点加速日志；web-rateLiming：速率限制和 CC 攻击防护日志；web-rule：自定义规则日志；web-bot：Bot 管理日志。 */
  LogType: string;
  /** 实时日志投递任务的名称，格式为数字、英文、-和_组合，最多 200 个字符。 */
  TaskName: string;
  /** 实时日志投递任务类型，取值有：cls: 推送到腾讯云 CLS；custom_endpoint：推送到自定义 HTTP(S) 地址；s3：推送到 S3 兼容（兼容 SigV4 鉴权算法）的对象存储的地址，当 LogType = web-attack 时不支持该任务类型；aws_s3：推送到 AWS S3 存储桶地址，使用 IAM 角色授权，免长期密钥，仅适用于 AWS 原生 S3；edgeone_logstore：推送到 EdgeOne 日志库，作为 EdgeOne 日志分析 的数据来源。仅当 LogType = l7-access-logs 或 web-attack 时支持。log_analysis：推送到 EdgeOne 日志分析。注意：此类型已废弃不再支持新增，如需继续推送日志到 EdgeOne 日志分析功能使用，请使用 edgeone_logstore 作为替代。 */
  TaskType: string;
  /** 实时日志投递任务对应的实体列表。取值示例如下：七层域名：domain.example.com四层代理实例：sid-2s69eb5wcms7边缘函数实例：test-zone-2mxigizoh9l9-1257626257取值参考：DescribeL4Proxy */
  EntityList: string[];
  /** 投递的预设字段列表。取值参考：七层访问日志（站点加速日志）四层代理日志边缘函数运行日志取值参考：DescribeLogFields */
  Fields: string[];
  /** 投递的自定义字段列表，支持在 HTTP 请求头、响应头、Cookie、请求正文中提取指定内容。自定义字段名称不能重复，仅七层访问日志（LogType= l7-access-logs 或 domain）支持添加自定义字段。允许配置的自定义字段个数有配额限制，如遇配额不足请 [联系我们](https://cloud.tencent.com/online-service?from=sales&amp;source=PRESALE)。 */
  CustomFields?: CustomField[];
  /** 投递的自定义表达式字段列表，可以通过自定义日志推送字段名称和取值表达式，实现个性化的实时日志内容推送，使用详情见 [自定义日志字段表达式](https://cloud.tencent.com/document/product/1552/105794)。仅七层访问日志（LogType= l7-access-logs 或 domain）支持添加自定义字段。允许配置的自定义字段个数有配额限制，如遇配额不足请 [联系我们](https://cloud.tencent.com/online-service?from=sales&amp;source=PRESALE) 。**注意**：若 CustomExpressionFields 中存在命名 与 Fields 和 CustomFields 中同名的字段，以 CustomExpressionFields 中的取值为准。 */
  CustomExpressionFields?: CustomExpressionField[];
  /** 日志投递的过滤条件，不填表示投递全量日志。 */
  DeliveryConditions?: DeliveryCondition[];
  /** 采样比例，采用千分制，取值范围为1-1000，例如：填写 605 表示采样比例为 60.5%。不填表示采样比例为 100%。 */
  Sample?: number;
  /** 日志投递的输出格式，使用详情见 自定义日志输出格式。不填表示为默认格式，默认格式逻辑如下：当 TaskType 取值为 custom_endpoint 时，默认格式为多个 JSON 对象组成的数组，每个 JSON 对象为一条日志；当 TaskType 取值为 s3 或 aws_s3 时，默认格式为 JSON Lines；特别地，当 TaskType 取值为 cls 或 log_analysis 时，LogFormat.FormatType 的值只能为 json，且 LogFormat 中其他参数将被忽略，建议不传 LogFormat。 */
  LogFormat?: LogFormat;
  /** CLS 的配置信息。当 TaskType 取值为 cls 时，该参数必填。 */
  CLS?: CLSTopic;
  /** 自定义 HTTP 服务的配置信息。当 TaskType 取值为 custom_endpoint 时，该参数必填。 */
  CustomEndpoint?: CustomEndpoint;
  /** S3 兼容（兼容 SigV4 鉴权算法）的对象存储的配置信息。当 TaskType 取值为 s3 时，该参数必填。 */
  S3?: S3;
  /** AWS S3 的对象存储的配置信息，使用 IAM 角色授权，免长期密钥，仅适用于 AWS 原生 S3 。当 TaskType 为 aws_s3 时，该参数必填。 */
  AWSS3?: AWSS3;
  /** 推送到 EdgeOne 日志库的配置信息，作为 EdgeOne 日志分析 的数据来源。当 TaskType = edgeone_logstore 时，该参数必填。指定的日志库可以是当前账号下任意有权限站点的日志库，允许投递到跨站点的日志库。可通过 DescribeLogStores 查询当前拥有的日志库，仅可选择 LogType + Area 与当前推送任务相同的日志库作为投递目标。若无可用的日志库，可先通过 CreateLogStore 接口创建对应日志库。 */
  LogStoreDeliveryInfo?: LogStoreDeliveryInfo;
}

declare interface CreateRealtimeLogDeliveryTaskResponse {
  /** 创建成功的任务ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则名称，名称字符串长度 1～255。 */
  RuleName: string;
  /** 规则状态，取值有： enable: 启用； disable: 未启用。 */
  Status: string;
  /** 规则内容。 */
  Rules: Rule[];
  /** 规则标签。 */
  Tags?: string[];
}

declare interface CreateRuleResponse {
  /** 规则 ID。 */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityAPIResourceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** API 资源列表。 */
  APIResources?: APIResource[];
}

declare interface CreateSecurityAPIResourceResponse {
  /** API 资源 ID 列表。 */
  APIResourceIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityAPIServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** API 服务列表。 */
  APIServices?: APIService[];
}

declare interface CreateSecurityAPIServiceResponse {
  /** API 服务 ID 列表。 */
  APIServiceIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityClientAttesterRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 认证选项列表。 */
  ClientAttesters?: ClientAttester[];
}

declare interface CreateSecurityClientAttesterResponse {
  /** 认证选项 ID 列表。 */
  ClientAttesterIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityIPGroupRequest {
  /** 站点 Id。 */
  ZoneId: string;
  /** IP 组信息。 */
  IPGroup: IPGroup;
}

declare interface CreateSecurityIPGroupResponse {
  /** IP 组 Id。 */
  GroupId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecurityJSInjectionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** JavaScript 注入规则列表。 */
  JSInjectionRules?: JSInjectionRule[];
}

declare interface CreateSecurityJSInjectionRuleResponse {
  /** JavaScript 注入规则 ID 列表。 */
  JSInjectionRuleIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSharedCNAMERequest {
  /** 共享 CNAME 所属站点的 ID。 */
  ZoneId: string;
  /** 共享 CNAME 前缀。请输入合法的域名前缀，例如"test-api"、"test-api.com"，限制输入 50 个字符。共享 CNAME 完整格式为：`<自定义前缀>++share.dnse[0-5].com`。例如前缀传入 example.com，EO 会为您创建共享 CNAME：example.com.sai2ig51kaa5.share.dnse2.com。 */
  SharedCNAMEPrefix: string;
  /** 描述。可输入 1-50 个任意字符。 */
  Description?: string;
}

declare interface CreateSharedCNAMEResponse {
  /** 共享 CNAME。格式为：`<自定义前缀>++share.dnse[0-5].com`。 */
  SharedCNAME?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWebSecurityTemplateRequest {
  /** 站点 ID。该参数明确策略模板在访问权限上归属的站点。 */
  ZoneId: string;
  /** 策略模板名称。由中文、英文、数字和下划线组成，不能以下划线开头，且长度不能超过 32 个字符。 */
  TemplateName: string;
  /** 安全策略模板配置内容，字段为空时生成默认配置。目前支持 Web 防护模块中的例外规则、自定义规则、速率限制规则和托管规则配置，通过表达式语法对安全策略进行配置。 Bot 管理规则配置暂不支持，正在开发中。 */
  SecurityPolicy?: SecurityPolicy;
}

declare interface CreateWebSecurityTemplateResponse {
  /** 策略模板 ID。 */
  TemplateId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateZoneRequest {
  /** 站点接入类型。该参数取值如下，不填写时默认为 partial：partial：CNAME 接入；full：NS 接入；noDomainAccess：无域名接入；dnsPodAccess：DNSPod 托管接入，该接入模式要求您的域名已托管在 DNSPod 内；ai：边缘推理接入。 */
  Type?: string;
  /** 站点名称。CNAME/NS 接入的时，请传入二级域名（example.com）作为站点名称；无域名接入时，该值请保留为空。 */
  ZoneName?: string;
  /** Type 取值为 partial/full 时，七层域名的加速区域。以下为该参数取值，不填写时该值默认为 overseas。Type 取值为 noDomainAccess 时该值请保留为空： global: 全球可用区； mainland: 中国大陆可用区； overseas: 全球可用区（不含中国大陆）。 */
  Area?: string;
  /** 待绑定的目标套餐 ID。当您账号下已存在套餐时，可以填写此参数，直接将站点绑定至该套餐。若您当前没有可绑定的套餐时，可通过 [CreatePlan](https://cloud.tencent.com/document/product/1552/105771) 购买套餐。注意：如果不填写此参数，将创建一个处于“init”状态的站点，该站点为未激活状态，并不会显示在控制台上。您可以通过访问 [BindZoneToPlan](https://cloud.tencent.com/document/product/1552/83042) 来绑定套餐并激活站点，激活后站点可以正常提供服务。 */
  PlanId?: string;
  /** 同名站点标识。限制输入数字、英文、"." 、"-" 和 "_"，长度 200 个字符以内。详情参考 [同名站点标识](https://cloud.tencent.com/document/product/1552/70202)，无此使用场景时，该字段保留为空即可。 */
  AliasZoneName?: string;
  /** 标签。该参数用于对站点进行分权限管控、分账。需要先前往 [标签控制台](https://console.cloud.tencent.com/tag/taglist) 创建对应的标签才可以在此处传入对应的标签键和标签值。 */
  Tags?: Tag[];
  /** 是否允许重复接入。 true：允许重复接入； false：不允许重复接入。不填写使用默认值false。 */
  AllowDuplicates?: boolean;
  /** 是否跳过站点现有的DNS记录扫描。默认值：false。 */
  JumpStart?: boolean;
}

declare interface CreateZoneResponse {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 站点归属权验证信息。站点完成创建后，您还需要完成归属权校验，站点才能正常服务。Type = partial 时，您需要参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789) 前往您的域名解析服务商添加 TXT 记录或者前往根域名服务器添加文件，再调用接口 [VerifyOwnership]() 完成验证；Type = full 时，您需要参考 [修改 DNS 服务器](https://cloud.tencent.com/document/product/1552/90452) 切换 DNS 服务器即可，可通过接口 [VerifyOwnership]() 查询 DNS 是否切换成功；Type = noDomainAccess 时，该值为空，不需要进行任何操作。 */
  OwnershipVerification?: OwnershipVerification | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAccelerationDomainsRequest {
  /** 加速域名所属站点ID。 */
  ZoneId: string;
  /** 需要删除的加速域名ID列表。 */
  DomainNames: string[];
  /** 是否强制删除。当域名存在关联资源（如马甲域名、流量调度功能）时，是否强制删除该域名，取值有： true：删除该域名及所有关联资源； false：当该加速域名存在关联资源时，不允许删除。不填写，默认值为：false。 */
  Force?: boolean;
}

declare interface DeleteAccelerationDomainsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAliasDomainRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 待删除别称域名名称。如果为空，则不执行删除操作。 */
  AliasNames?: string[];
}

declare interface DeleteAliasDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteApplicationProxyRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
}

declare interface DeleteApplicationProxyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteApplicationProxyRuleRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
  /** 规则ID。 */
  RuleId: string;
}

declare interface DeleteApplicationProxyRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteContentIdentifierRequest {
  /** 内容标识符 ID。 */
  ContentId: string;
}

declare interface DeleteContentIdentifierResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCustomErrorPageRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义响应页面 ID。 */
  PageId: string;
}

declare interface DeleteCustomErrorPageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteCustomGroupRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组唯一标识 ID。 */
  GroupId: string;
}

declare interface DeleteCustomGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDnsRecordsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 待删除的 DNS 记录 ID 列表，上限：1000。 */
  RecordIds: string[];
}

declare interface DeleteDnsRecordsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteEdgeKVNamespaceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 要删除的命名空间名称。 */
  Namespace: string;
}

declare interface DeleteEdgeKVNamespaceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFunctionReplicaRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 需要删除的函数的副本名称。支持以列表的形式传入。 */
  ReplicaNames: string[];
}

declare interface DeleteFunctionReplicaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFunctionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
}

declare interface DeleteFunctionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteFunctionRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则 ID 列表。 */
  RuleIds: string[];
}

declare interface DeleteFunctionRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteInferenceAPITokenRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理 API Token 的 ID。 */
  TokenId: string;
}

declare interface DeleteInferenceAPITokenResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteJustInTimeTranscodeTemplatesRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 需删除的即时转码模板唯一标识数组，长度限制：100。 */
  TemplateIds: string[];
}

declare interface DeleteJustInTimeTranscodeTemplatesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteL4ProxyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
}

declare interface DeleteL4ProxyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteL4ProxyRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 转发规则 ID 列表。单次最多支持 200 条转发规则。 */
  RuleIds: string[];
}

declare interface DeleteL4ProxyRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteL7AccRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 需要删除的规则 ID 列表。您可以通过 DescribeL7AccRules 获取 Ruleid。 */
  RuleIds: string[];
}

declare interface DeleteL7AccRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLoadBalancerRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 负载均衡实例 ID。 */
  InstanceId: string;
}

declare interface DeleteLoadBalancerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLogStoreRequest {
  /** 待删除的日志库所属站点 ID 。 */
  ZoneId: string;
  /** 待删除的日志库 ID 。 */
  LogStoreId: string;
}

declare interface DeleteLogStoreResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMultiPathGatewayLineRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
  /** 线路 ID。 */
  LineId: string;
}

declare interface DeleteMultiPathGatewayLineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteMultiPathGatewayRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
}

declare interface DeleteMultiPathGatewayResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteOriginGroupRequest {
  /** 站点 ID */
  ZoneId: string;
  /** 源站组 ID，此参数必填。 */
  GroupId: string;
}

declare interface DeleteOriginGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRealtimeLogDeliveryTaskRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 实时日志投递任务 ID。 */
  TaskId: string;
}

declare interface DeleteRealtimeLogDeliveryTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 指定删除的规则 ID 列表。 */
  RuleIds: string[];
}

declare interface DeleteRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityAPIResourceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 需要删除的 API 资源 ID 列表。 */
  APIResourceIds?: string[];
}

declare interface DeleteSecurityAPIResourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityAPIServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** API 服务 ID 列表。 */
  APIServiceIds?: string[];
}

declare interface DeleteSecurityAPIServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityClientAttesterRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 客户端认证选项 ID。 */
  ClientAttesterIds?: string[];
}

declare interface DeleteSecurityClientAttesterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityIPGroupRequest {
  /** 站点 Id。 */
  ZoneId: string;
  /** IP 组 Id。 */
  GroupId: number;
}

declare interface DeleteSecurityIPGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecurityJSInjectionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** JavaScript 注入规则 ID 列表。 */
  JSInjectionRuleIds: string[];
}

declare interface DeleteSecurityJSInjectionRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSharedCNAMERequest {
  /** 共享 CNAME 所属站点 ID。 */
  ZoneId: string;
  /** 需要删除的共享 CNAME。 */
  SharedCNAME: string;
}

declare interface DeleteSharedCNAMEResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWebSecurityTemplateRequest {
  /** 站点 ID。需要传入目标策略模板在访问权限上归属的站点，可使用 DescribeWebSecurityTemplates 接口查询策略模板归属的站点。 */
  ZoneId: string;
  /** 策略模板 ID。 */
  TemplateId: string;
}

declare interface DeleteWebSecurityTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteZoneRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DeleteZoneResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeployConfigGroupVersionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 环境 ID。请填写版本需要发布到的环境 ID。 */
  EnvId: string;
  /** 需要发布的版本信息。可以同时变更多个不同配置组的版本，每个配置组一次仅支持变更一个版本。 */
  ConfigGroupVersionInfos: ConfigGroupVersionInfo[];
  /** 变更说明。用于描述此次变更的内容、原因，最大支持 100 个字符。 */
  Description: string;
}

declare interface DeployConfigGroupVersionResponse {
  /** 发布记录 ID。 */
  RecordId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAccelerationDomainsRequest {
  /** 加速域名所属站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，上限：200。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前 zone-id 下所有域名信息。详细的过滤条件如下：domain-name：按照加速域名进行过滤；origin-type：按照源站类型进行过滤；origin：按照主源站地址进行过滤；backup-origin： 按照备用源站地址进行过滤；domain-cname：按照 CNAME 进行过滤；share-cname：按照共享 CNAME 进行过滤； */
  Filters?: AdvancedFilter[];
  /** 可根据该字段对返回结果进行排序，取值有：created_on：加速域名创建时间；domain-name：加速域名。不填写时，默认对返回结果按照 domain-name 排序。 */
  Order?: string;
  /** 排序方向，如果是字段值为数字，则根据数字大小排序；如果字段值为文本，则根据 ASCII 码的大小排序。取值有：asc：升序排列；desc：降序排列。不填写使用默认值 asc。 */
  Direction?: string;
  /** 匹配方式，取值有：all：返回匹配所有查询条件的加速域名；any：返回匹配任意一个查询条件的加速域名。不填写时默认值为 all。 */
  Match?: string;
}

declare interface DescribeAccelerationDomainsResponse {
  /** 符合查询条件的加速域名个数。 */
  TotalCount?: number;
  /** 符合查询条件的所有加速域名的信息。 */
  AccelerationDomains?: AccelerationDomain[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAliasDomainsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：target-name：目标域名名称进行过滤；alias-name：按照别称域名名称进行过滤。模糊查询时仅支持过滤字段名为 alias-name。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeAliasDomainsResponse {
  /** 符合条件的别称域名个数。 */
  TotalCount?: number;
  /** 别称域名详细信息列表。 */
  AliasDomains?: AliasDomain[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeApplicationProxiesRequest {
  /** 站点ID。该参数必填。 */
  ZoneId?: string;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：proxy-id 按照【代理ID】进行过滤。代理ID形如：proxy-ev2sawbwfd。 类型：String 必选：否zone-id 按照【站点ID】进行过滤。站点ID形如：zone-vawer2vadg。 类型：String 必选：否rule-tag 按照【规则标签】对应用代理下的规则进行过滤。规则标签形如：rule-service-1。 类型：String 必选：否 */
  Filters?: Filter[];
  /** 分页查询偏移量。默认为0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeApplicationProxiesResponse {
  /** 应用代理列表。 */
  ApplicationProxies?: ApplicationProxy[];
  /** 记录总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAvailableCustomActionsForRuleEngineRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 过滤条件，多个条件为且关系，Filters.Values 的上限为 20。该参数不填写时，返回当前站点下所有可用的规则引擎定制配置。详细的过滤条件如下：action-id：按照定制配置唯一标识 ID 进行过滤；name：按照定制配置名称进行过滤。模糊查询时仅支持过滤字段名为 name。 */
  Filters?: AdvancedFilter[];
  /** 分页查询限制数目。取值范围：[0, 1000]默认值：20 */
  Limit?: number;
  /** 分页偏移量。默认值：0 */
  Offset?: number;
  /** 排序字段，取值有：action-id：按照定制配置唯一标识 ID 排序；create-time：按照定制配置创建时间排序。默认值：action-id。 */
  SortBy?: string;
  /** 排序方式，取值有：asc：升序排序；desc：降序排序。默认值：desc。 */
  SortOrder?: string;
}

declare interface DescribeAvailableCustomActionsForRuleEngineResponse {
  /** 符合条件的规则引擎定制配置的总数。 */
  TotalCount?: number;
  /** 符合条件的规则引擎定制配置的列表。 */
  CustomActionSet?: RuleEngineCustomAction[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAvailableOriginACLFamilyRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前站点下所有可用版本。源站防护的 IP 段控制域包含标准控制域和精简控制域。标准控制域和精简控制域主要区别在于提供的回源 IP 网段数量差异，后者数量更少,但是使用上有限制，如需使用请联系技术支持。具体取值说明如下：详细的过滤条件如下：OriginACLFamily：按照控制域进行过滤；gaz：标准全球可用区控制域；mlc：标准中国大陆可用区控制域；emc：标准全球(不含中国大陆)可用区控制域；plat-gaz：精简全球可用区控制域；plat-mlc：精简中国大陆可用区控制域；plat-emc：精简全球(不含中国大陆)可用区控制域；plat-specific-gaz：定制版控全球可用区制域；plat-specific-mlc：定制版控中国大陆可用区控制域；plat-specific-emc：定制版控全球（不含中国大陆）可用区控制域。 */
  Filters?: Filter[];
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，最大值：100。 */
  Limit?: number;
}

declare interface DescribeAvailableOriginACLFamilyResponse {
  /** 源站防护 IP 段详细信息总数。 */
  TotalCount?: number;
  /** 回源 IP 网段详细信息列表。 */
  OriginACLFamilyInfos?: OriginACLFamilyInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAvailablePlansRequest {
}

declare interface DescribeAvailablePlansResponse {
  /** 当前账户可购买套餐类型及相关信息。 */
  PlanInfo?: PlanInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBillingDataRequest {
  /** 起始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** 站点 ID 集合，此参数必填。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** 指标列表，取值如下：四/七层加速流量：acc_flux: 内容加速流量，单位为 Byte；smt_flux: 智能加速流量，单位为 Byte；l4_flux: 四层加速流量，单位为 Byte；sec_flux: 独立防护流量，单位为 Byte；zxctg_flux: 中国大陆网络优化流量，单位为 Byte。四/七层加速带宽:acc_bandwidth: 内容加速带宽，单位为 bps；smt_bandwidth: 智能加速带宽，单位为 bps；l4_bandwidth: 四层加速带宽，单位为 bps；sec_bandwidth: 独立防护带宽，单位为 bps；zxctg_bandwidth: 中国大陆网络优化带宽，单位为 bps。HTTP/HTTPS 安全请求数：sec_request_clean: HTTP/HTTPS 请求，单位为次。增值服务用量：smt_request_clean: 智能加速请求，单位为次；quic_request: QUIC 请求，单位为次；bot_request_clean: Bot 请求，单位为次；cls_count: 实时日志推送条数，单位为条；ddos_bandwidth: 弹性 DDoS 防护带宽，单位为 bps。边缘计算用量：edgefunction_request：边缘函数请求数，单位为次；edgefunction_cpu_time：边缘函数CPU处理时间，单位为毫秒。媒体处理用量：total_transcode：所有规格音频，视频即时转码，转封装时长，单位为秒；remux：转封装时长，单位为秒；transcode_audio：音频转码时长，单位为秒；transcode_H264_SD：H.264 编码方式的标清视频（短边 <= 480 px）时长，单位为秒；transcode_H264_HD：H.264 编码方式的高清视频（短边 <= 720 px）时长，单位为秒；transcode_H264_FHD：H.264 编码方式的全高清视频（短边 <= 1080 px）时长，单位为秒；transcode_H264_2K：H.264 编码方式的 2K 视频（短边 <= 1440 px）时长，单位为秒。 */
  MetricName: string;
  /** 查询时间粒度，取值有：5min：5 分钟粒度；hour：1 小时粒度；day：1 天粒度。 */
  Interval: string;
  /** 过滤条件，详细的过滤条件取值如下：host：按照域名进行过滤。示例值：test.example.com。proxy-id：按照四层代理实例 ID 进行过滤。示例值：sid-2rugn89bkla9。region-id：按照计费大区进行过滤。可选项如下： CH：中国大陆境内 AF：非洲 AS1：亚太一区 AS2：亚太二区 AS3：亚太三区 EU：欧洲 MidEast：中东 NA：北美 SA：南美说明：相同 `Type` 的 `BillingDataFilter` 之间为“或”关系，不同 `Type` 的 `BillingDataFilter` 之间为“且”关系。 */
  Filters?: BillingDataFilter[];
  /** 分组聚合维度。最多允许同时按照两种维度进行分组。取值如下： zone-id：按照站点 ID 进行分组，若使用了内容标识符功能，则优先按照内容标识符分组；host：按照域名进行分组； proxy-id：按照四层代理实例 ID 进行分组； region-id：按照计费大区进行分组。 */
  GroupBy?: string[];
}

declare interface DescribeBillingDataResponse {
  /** 数据点列表。 */
  Data?: BillingData[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigGroupVersionDetailRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 版本 ID。VersionId 在创建版本接口（CreateConfigGroupVersion）的出参中会返回。也可通过查询配置组版本列表接口（DescribeConfigGroupVersions）获取。 */
  VersionId: string;
}

declare interface DescribeConfigGroupVersionDetailResponse {
  /** 版本信息。 */
  ConfigGroupVersionInfo?: ConfigGroupVersionInfo;
  /** 版本文件的内容，仅当版本文件大小不超过 10 MB 时返回；超过 10 MB 时本参数为空，请通过出参 ContentDownloadUrl 返回的下载链接获取。以 JSON 格式返回，详情可参考 配置组语法说明。 */
  Content?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeConfigGroupVersionsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 配置组 ID。 */
  GroupId: string;
  /** 过滤条件，Filters.Values 的上限为 20，该参数不填写时，返回所选配置组下的所有版本信息。详细的过滤条件如下：version-id：按照版本 ID 进行过滤； */
  Filters?: AdvancedFilter[];
  /** 分页查询偏移量。默认值为 0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值为 20，最大值为 100。 */
  Limit?: number;
}

declare interface DescribeConfigGroupVersionsResponse {
  /** 版本总数。 */
  TotalCount?: number;
  /** 版本信息列表。 */
  ConfigGroupVersionInfos?: ConfigGroupVersionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeContentIdentifiersRequest {
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 过滤条件，Filters 的上限为 20，Filters.Values 的上限为 20。该参数不填写时，默认返回当前 AppId 下有权限的内容标识符。详细的过滤条件如下：description：按照内容标识符描述批量进行过滤；例如：test；content-id：按照内容标识符 ID 批量进行过滤；例如：eocontent-2noz78a8ev6k；tag-key：按照标签键进行过滤； tag-value： 按照标签值进行过滤；status：按照内容标识符状态进行过滤，取值有：active：生效中；deleted：已删除。仅支持按照 description 模糊查询，其余字段需要精准查询。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeContentIdentifiersResponse {
  /** 符合过滤条件的内容标识符总数。 */
  TotalCount?: number;
  /** 内容标识符详细内容列表。 */
  ContentIdentifiers?: ContentIdentifier[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeContentQuotaRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeContentQuotaResponse {
  /** 刷新相关配额。 */
  PurgeQuota?: Quota[] | null;
  /** 预热相关配额。 */
  PrefetchQuota?: Quota[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomErrorPagesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 过滤条件，Filters.Values 的上限为 20，详细的过滤条件Name值如下：page-id： 按照页面 ID 进行过滤；name： 按照页面名称进行过滤；description：按照页面描述过滤；content-type：按照页面类型过滤。 */
  Filters?: AdvancedFilter[];
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeCustomErrorPagesResponse {
  /** 自定义响应页面总数。 */
  TotalCount?: number;
  /** 自定义响应页面数据列表。 */
  ErrorPages?: CustomErrorPage[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomGroupReferencesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组 ID。 */
  GroupId: string;
  /** 分页偏移量。默认值：0 */
  Offset?: number;
  /** 分页查询引用自定义组的配置条数。取值范围：[1, 200]默认值：20 */
  Limit?: number;
}

declare interface DescribeCustomGroupReferencesResponse {
  /** 引用对应自定义组的配置信息。 */
  References?: CustomGroupReference[];
  /** 查询结果总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomGroupRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组唯一标识 ID。 */
  GroupId: string;
  /** GroupItems 分页查询限制数目。取值范围：[1, 50000]默认值：500 */
  Limit?: number;
  /** GroupItems 分页查询偏移量。默认值：0 */
  Offset?: number;
}

declare interface DescribeCustomGroupResponse {
  /** 自定义组唯一标识 ID。 */
  GroupId?: string;
  /** 自定义组名称。 */
  GroupName?: string;
  /** 自定义组类型。枚举值：TLSFingerprint： TLS 指纹组UA： UA 组Referer： Referer 组 */
  GroupType?: string;
  /** 自定义组条目列表。 */
  GroupItems?: CustomGroupItem[];
  /** 自定义组条目总数量。 */
  GroupItemTotalCount?: number;
  /** 自定义组被引用的次数。 */
  RefCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCustomGroupsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组类型列表。不传则查询所有类型的列表。 */
  GroupTypes?: string[];
  /** 分页查询限制数目。取值范围：[1, 100]默认值：10 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0 */
  Offset?: number;
}

declare interface DescribeCustomGroupsResponse {
  /** 满足类型列表条件的自定义组总数量。 */
  GroupTotalCount?: number;
  /** 满足类型列表条件的自定义组列表。 */
  CustomGroups?: CustomGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDDoSAttackDataRequest {
  /** 开始时间。时间为世界标准时间（UTC），遵循 ISO 8601 标准的日期和时间格式。 */
  StartTime: string;
  /** 结束时间。时间为世界标准时间（UTC），遵循 ISO 8601 标准的日期和时间格式。查询时间范围（EndTime - StartTime）需小于等于 31 天。 */
  EndTime: string;
  /** 统计指标列表，至少填写 1 个，且不允许重复。枚举值：ddos_attackMaxBandwidth： 攻击带宽峰值，单位 bps；ddos_attackMaxPackageRate： 攻击包速率峰值，单位 pps；ddos_attackBandwidth： 攻击带宽曲线，单位 bps；ddos_attackPackageRate： 攻击包速率曲线，单位 pps。 */
  MetricNames: string[];
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：【腾讯云 EdgeOne】云 API 变更通知。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 * 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** DDoS 策略组 ID 列表，不填默认选择全部策略 ID。 */
  PolicyIds?: number[];
  /** 查询时间粒度，不填将根据开始时间与结束时间的间隔自动推算粒度，具体为：1 小时范围内以 min 粒度查询，2 天范围内以 5min 粒度查询，7 天范围内以 hour 粒度查询，超过 7 天以 day 粒度查询。枚举值：min： 1 分钟；5min： 5分钟；hour： 1小时；day： 1天。 */
  Interval?: string;
  /** 数据归属地区。枚举值：overseas： 全球（除中国大陆地区）数据；mainland： 中国大陆地区数据；global： 全球数据。默认值：global */
  Area?: string;
  /** 过滤条件，QueryCondition.Value 的集合数量上限为 20，详细的过滤条件 QueryCondition.Key 值如下：ddos-attack-dip：按照 DDoS 攻击目的 IP 进行过滤，QueryCondition.Operator 仅支持 equals。 */
  Filters?: QueryCondition[];
}

declare interface DescribeDDoSAttackDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** DDoS 攻击数据内容列表。 */
  Data?: SecEntry[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDDoSAttackEventRequest {
  /** 开始时间，时间范围为 30 天。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** ddos策略组集合，不填默认选择全部策略。 */
  PolicyIds?: number[];
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds?: string[];
  /** 分页查询的限制数目，默认值为20，最大查询条目为1000。 */
  Limit?: number;
  /** 分页的偏移量，默认值为0。 */
  Offset?: number;
  /** 展示攻击详情的参数，若填false，默认只返回攻击次数，不返回攻击详情；若填true，返回攻击详情。 */
  ShowDetail?: boolean;
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据；不填默认取值为global。 */
  Area?: string;
  /** 排序字段，取值有：MaxBandWidth：带宽峰值；AttackStartTime：攻击开始时间。不填默认值为：AttackStartTime。 */
  OrderBy?: string;
  /** 排序方式，取值有：asc：升序方式；desc：降序方式。不填默认值为：desc。 */
  OrderType?: string;
}

declare interface DescribeDDoSAttackEventResponse {
  /** DDOS攻击事件数据列表。 */
  Data?: DDoSAttackEvent[] | null;
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDDoSAttackTopDataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** 查询的统计指标，取值有：ddos_attackFlux_protocol：按各协议的攻击流量排行；ddos_attackPackageNum_protocol：按各协议的攻击包量排行；ddos_attackNum_attackType：按各攻击类型的攻击数量排行；ddos_attackNum_sregion：按攻击源地区的攻击数量排行；ddos_attackFlux_sip：按攻击源IP的攻击数量排行；ddos_attackFlux_sregion：按攻击源地区的攻击数量排行。 */
  MetricName: string;
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds?: string[];
  /** DDoS策略组ID集合，不填默认选择全部策略ID。 */
  PolicyIds?: number[];
  /** 攻击类型，取值有：flood：洪泛攻击；icmpFlood：icmp洪泛攻击；all：所有的攻击类型。不填默认为all，表示查询全部攻击类型。 */
  AttackType?: string;
  /** 协议类型，取值有：tcp：tcp协议；udp：udp协议；all：所有的协议类型。不填默认为all，表示查询所有协议。 */
  ProtocolType?: string;
  /** 端口号。 */
  Port?: number;
  /** 查询前多少个数据，不填默认默认为10， 表示查询前top 10的数据。 */
  Limit?: number;
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据。不填将根据用户所在地智能选择地区。 */
  Area?: string;
}

declare interface DescribeDDoSAttackTopDataResponse {
  /** DDoS攻击Top数据列表。 */
  Data?: TopEntry[] | null;
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDDoSProtectionRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeDDoSProtectionResponse {
  /** 独立 DDoS 防护配置。用于控制独立 DDoS 防护的生效范围。 */
  DDoSProtection?: DDoSProtection;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDefaultCertificatesRequest {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 过滤条件，Filters.Values的上限为5。详细的过滤条件如下：zone-id 按照【站点ID】进行过滤。站点ID形如：zone-xxx。 类型：String 必选：是 */
  Filters?: Filter[];
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
}

declare interface DescribeDefaultCertificatesResponse {
  /** 证书总数。 */
  TotalCount?: number;
  /** 默认证书列表。 */
  DefaultServerCertInfo?: DefaultServerCertInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDeployHistoryRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 环境 ID。 */
  EnvId: string;
  /** 过滤条件，Filters.Values 的上限为 20，详细的过滤条件如下：record-id：按照发布记录 ID 进行过滤进行过滤。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeDeployHistoryResponse {
  /** 发布记录总数。 */
  TotalCount?: number;
  /** 发布记录详情。 */
  Records?: DeployRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDnsRecordsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，上限：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为20。详细的过滤条件如下：id： 按照 DNS 记录 ID 进行过滤，支持模糊查询；name：按照 DNS 记录名称进行过滤，支持模糊查询；content：按照 DNS 记录内容进行过滤，支持模糊查询；type：按照 DNS 记录类型进行过滤，不支持模糊查询。可选项： A：将域名指向一个外网 IPv4 地址，如 8.8.8.8； AAAA：将域名指向一个外网 IPv6 地址； CNAME：将域名指向另一个域名，再由该域名解析出最终 IP 地址； TXT：对域名进行标识和说明，常用于域名验证和 SPF 记录（反垃圾邮件）； NS：如果需要将子域名交给其他 DNS 服务商解析，则需要添加 NS 记录。根域名无法添加 NS 记录； CAA：指定可为本站点颁发证书的 CA； SRV：标识某台服务器使用了某个服务，常见于微软系统的目录管理； MX：指定收件人邮件服务器。ttl：按照解析生效时间进行过滤，不支持模糊查询。 */
  Filters?: AdvancedFilter[];
  /** 排序依据，取值有：content：DNS 记录内容；created-on：DNS 记录创建时间；name：DNS 记录名称；ttl：缓存时间；type：DNS 记录类型。默认根据 type, name 属性组合排序。 */
  SortBy?: string;
  /** 列表排序方式，取值有：asc：升序排列；desc：降序排列。默认值为 asc。 */
  SortOrder?: string;
  /** 匹配方式，取值有：all：返回匹配所有查询条件的记录；any：返回匹配任意一个查询条件的记录。默认值为 all。 */
  Match?: string;
}

declare interface DescribeDnsRecordsResponse {
  /** DNS 记录总数。 */
  TotalCount?: number;
  /** DNS 记录列表。 */
  DnsRecords?: DnsRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEdgeKVNamespacesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 排序依据，取值有：created-on：创建时间；updated-on：更新时间。默认值为 created-on。 */
  SortBy?: string;
  /** 列表排序方式，取值有：asc：升序排列；desc：降序排列。默认值为 desc。 */
  SortOrder?: string;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回站点 ID 下全部 KV 命名空间。详细的过滤条件如下：namespace：按照 KV 命名空间名称进行过滤，支持模糊查询；remark：按照命名空间描述进行过滤，支持模糊查询。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeEdgeKVNamespacesResponse {
  /** 符合条件的命名空间总数。 */
  TotalCount?: number;
  /** KV 命名空间信息列表。若无符合条件的命名空间，则返回空数组。 */
  KVNamespaces?: KVNamespace[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeEnvironmentsRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeEnvironmentsResponse {
  /** 环境总数。 */
  TotalCount?: number;
  /** 环境列表。 */
  EnvInfos?: EnvInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFunctionComponentBindingsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：name：按照绑定的变量名进行过滤，支持模糊查询；type：按照绑定类型进行过滤，不支持模糊查询。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeFunctionComponentBindingsResponse {
  /** 符合条件的函数绑定总数。 */
  TotalCount?: number;
  /** 函数组件绑定列表。 */
  FunctionComponentBindings?: FunctionComponentBinding[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFunctionReplicasRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：200。 */
  Limit?: number;
  /** 排序依据，取值有： created-on：创建时间。 默认根据 created-on 属性排序。 */
  SortBy?: string;
  /** 列表排序方式，取值有： asc：升序排列； desc：降序排列。 默认值为 asc。 */
  SortOrder?: string;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回函数 ID 下全部函数副本。详细的过滤条件如下： replica-name：按照函数副本名称进行过滤，支持模糊查询。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeFunctionReplicasResponse {
  /** 边缘函数副本总数。 */
  TotalCount?: number;
  /** 边缘函数副本列表。 */
  FunctionReplicas?: FunctionReplica[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFunctionRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 过滤条件列表，多个条件为且关系，Filters.Values 的上限为 20。详细的过滤条件如下：rule-id：按照【规则 ID】进行精确匹配。function-id：按照【函数 ID】进行精确匹配。remark：按照【规则描述】进行模糊匹配。 */
  Filters?: Filter[];
}

declare interface DescribeFunctionRulesResponse {
  /** 规则详情列表。 */
  FunctionRules?: FunctionRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFunctionRuntimeEnvironmentRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
}

declare interface DescribeFunctionRuntimeEnvironmentResponse {
  /** 环境变量列表。 */
  EnvironmentVariables?: FunctionEnvironmentVariable[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeFunctionsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 按照函数 ID 列表过滤。 */
  FunctionIds?: string[];
  /** 过滤条件列表，多个条件为且关系，Filters.Values 的上限为 20。详细的过滤条件如下：name：按照【函数名称】进行模糊匹配。remark：按照【函数描述】进行模糊匹配。 */
  Filters?: Filter[];
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：200。 */
  Limit?: number;
}

declare interface DescribeFunctionsResponse {
  /** 符合查询条件的函数总数。 */
  TotalCount?: number;
  /** 符合查询条件的所有函数信息。 */
  Functions?: Function[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeHostsSettingRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值： 0，最小值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值： 100，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：host：按照域名进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeHostsSettingResponse {
  /** 域名列表。 */
  DetailHosts?: DetailHost[];
  /** 域名数量。 */
  TotalNumber?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIPGroupReferencesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** IP 组 ID。 */
  GroupId: number;
  /** 分页偏移量。默认值：0 */
  Offset?: number;
  /** 分页查询引用 IP 组的配置条数。取值范围：[1, 200]默认值：20 */
  Limit?: number;
}

declare interface DescribeIPGroupReferencesResponse {
  /** 引用对应 IP 组的配置信息。 */
  References?: IPGroupReference[];
  /** 查询结果总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIPRegionRequest {
  /** 待查询的 IP 列表，支持 IPV4 和 IPV6，最大可查询 100 条。 */
  IPs: string[];
}

declare interface DescribeIPRegionResponse {
  /** IP 归属信息列表。 */
  IPRegionInfo?: IPRegionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeIdentificationsRequest {
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：zone-name：按照站点名称进行过滤。 */
  Filters: Filter[];
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeIdentificationsResponse {
  /** 符合条件的站点个数。 */
  TotalCount?: number;
  /** 站点验证信息列表。 */
  Identifications?: Identification[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceAPITokensRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
}

declare interface DescribeInferenceAPITokensResponse {
  /** Token 的总数。 */
  TotalCount?: number;
  /** Token 列表。 */
  Tokens?: InferenceAPIToken[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceDomainsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 排序字段。枚举值：CreateTime： 域名创建时间；UpdateTime： 域名修改时间。默认值：CreateTime。 */
  SortBy?: string;
  /** 排序方式。枚举值：Asc： 升序方式；Desc： 降序方式。默认值：Desc。 */
  SortOrder?: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20。最大值：200。 */
  Limit?: number;
}

declare interface DescribeInferenceDomainsResponse {
  /** 推理服务域名总数。 */
  TotalCount?: number;
  /** 推理服务域名列表。 */
  Domains?: InferenceDomain[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceHardwareSpecificationsRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeInferenceHardwareSpecificationsResponse {
  /** 硬件规格列表。 */
  HardwareSpecifications?: InferenceHardwareSpecification[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceServiceDeploymentLogsRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 部署记录 ID。 */
  RecordId: string;
  /** 需检索日志的开始时间。 */
  StartTime?: string;
  /** 需检索日志的结束时间。默认查询时间范围（EndTime - StartTime）为最近 7 天。 */
  EndTime?: string;
  /** 排序字段，取值有：timestamp：日志生成时间。默认值为：timestamp。 */
  SortBy?: string;
  /** 排序方式，取值有：asc：升序方式；desc：降序方式。默认值为：desc。 */
  SortOrder?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeInferenceServiceDeploymentLogsResponse {
  /** 符合条件的部署日志总数。 */
  TotalCount?: number;
  /** 部署日志列表。 */
  DeploymentLogInfoSet?: InferenceServiceDeploymentLogInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceServiceDeploymentRecordsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 排序字段，取值有：create-time：部署创建时间。默认值为：create-time。 */
  SortBy?: string;
  /** 排序方式，取值有：asc：升序方式；desc：降序方式。默认值为：desc。 */
  SortOrder?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：20，最大值：100。 */
  Limit?: number;
}

declare interface DescribeInferenceServiceDeploymentRecordsResponse {
  /** 部署历史总数。 */
  TotalCount?: number;
  /** 推理服务部署历史列表。 */
  RecordSet?: InferenceServiceDeploymentRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceServiceInstancesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 过滤条件，多个条件为且关系，Filters.Values 的上限为 20。不填写该参数时，返回当前推理服务下符合其他查询条件的所有实例。入参限制：Filter.Name：过滤条件名称。当前支持以下取值：Status：按状态过滤。 */
  Filters?: Filter[];
  /** 排序字段。枚举值：CreateTime： 实例创建时间。默认值：CreateTime */
  SortBy?: string;
  /** 排序方式。枚举值：Asc： 升序方式；Desc： 降序方式。默认值：Desc。 */
  SortOrder?: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20。最大值：1000。 */
  Limit?: number;
}

declare interface DescribeInferenceServiceInstancesResponse {
  /** 符合当前查询条件的实例总数。 */
  TotalCount?: number;
  /** 推理服务的实例列表。 */
  Instances?: InferenceServiceInstance[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceServiceMonitorDataRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。最多传入10个推理服务 ID。 */
  ServiceIds: string[];
  /** 指标列表，最多支持 10 个指标。取值有：cpu_usage_average: CPU 平均使用率，单位：%，指标类型：Float；cpu_usage_max: CPU 最大使用率，单位：%，指标类型：Float；gpu_usage_average: GPU 平均使用率，单位：%，指标类型：Float；gpu_usage_max: GPU 最大使用率，单位：%，指标类型：Float；instance_num_average: 实例平均数量，单位：个，指标类型：Float；instance_num_max: 实例最大数量，单位：个，指标类型：Float；gpu_memory_usage_max: 显存最大使用率，单位：%，指标类型：Float；memory_usage_average: 内存平均使用率，单位：%，指标类型：Float；memory_usage_max: 内存最大使用率，单位：%，指标类型：Float； */
  MetricNames: string[];
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（EndTime - StartTime）需小于等于 30 天。 */
  EndTime: string;
  /** 查询时间粒度，取值有：min: 1分钟，支持1天范围内的查询；5min: 5分钟，支持7天范围内的查询；hour: 1小时，支持30天范围内的查询；day: 1天，支持30天范围内的查询；不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：2小时范围内以 min 粒度查询，2天范围内以 5min 粒度查询，7天范围内以 hour 粒度查询，超过7天以 day 粒度查询。 */
  Interval?: string;
}

declare interface DescribeInferenceServiceMonitorDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 推理服务监控数据。 */
  InferenceServiceMonitorRecords?: InferenceServiceMonitorRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeInferenceServicesRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 过滤条件，上限 20 个，多个条件为且关系，Filters.Values 的上限为 20。详细的过滤条件如下：service-name：按照服务名称进行过滤；service-id：按照服务 ID 过滤；status：按照服务状态过滤。模糊查询时仅支持过滤字段名为 service-name。 */
  Filters?: AdvancedFilter[];
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：200。 */
  Limit?: number;
  /** 可根据该字段对返回结果进行排序，取值有：create-time：创建时间。不填写时默认按照 create-time 排序。 */
  Order?: string;
  /** 排序方向，如果是字段值为数字，则根据数字大小排序；如果字段值为文本，则根据 ASCII 码的大小排序。取值有：asc：从小到大排序；desc：从大到小排序。不填写使用默认值 desc。 */
  Direction?: string;
}

declare interface DescribeInferenceServicesResponse {
  /** 满足条件的服务总数。 */
  TotalCount?: number;
  /** 推理服务列表。 */
  Services?: InferenceService[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeJustInTimeTranscodeTemplatesRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 过滤条件，Filters 的上限为 20，Filters.Values 的上限为 20。该参数不填写时，默认返回当前 ZoneId 下有权限的即时转码模板。详细的过滤条件如下：template-name：按照模板名批量进行过滤。例如：mytemplate；template-type：按照模板类型批量进行过滤。例如：preset 或 custom。template-id：按照模板 ID 批量进行过滤。例如：C1LZ7982VgTpYhJ7M。默认为空。 */
  Filters?: Filter[];
  /** 排序字段，取值有：createTime：模板创建时间。默认值为：createTime。 */
  SortBy?: string;
  /** 排序方式，取值有：asc：升序方式；desc：降序方式。默认值为：desc。 */
  SortOrder?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeJustInTimeTranscodeTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 模板详情列表。 */
  TemplateSet?: JustInTimeTranscodeTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeL4ProxyRequest {
  /** 四层代理实例所属站点的 ID。 */
  ZoneId: string;
  /** 分页查询偏移量，不填写时默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前 zone-id 下所有四层代理实例信息。详细的过滤条件如下：proxy-id：按照四层代理实例 ID 进行过滤；ddos-protection-type：按照安全防护类型进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeL4ProxyResponse {
  /** 四层代理实例的数量。 */
  TotalCount?: number;
  /** 四层代理实例列表。 */
  L4Proxies?: L4Proxy[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeL4ProxyRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 分页查询偏移量，不填写时默认为 0。 */
  Offset: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit: number;
  /** 过滤条件，Filters.Values的上限为20。不填写时返回当前四层实例下所有的规则信息，详细的过滤条件如下： rule-id：按照规则 ID 对四层代理实例下的规则进行过滤。规则 ID 形如：rule-31vv7qig0vjy； rule-tag：按照规则标签对四层代理实例下的规则进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeL4ProxyRulesResponse {
  /** 转发规则总数。 */
  TotalCount?: number;
  /** 转发规则列表。 */
  L4ProxyRules?: L4ProxyRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeL7AccRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 过滤条件，Filters.Values 的上限为 20，不填写此参数时默认按顺序返回站点下的规则。详细的过滤条件如下：rule-id：按照规则 ID 进行过滤。 */
  Filters?: Filter[];
  /** 分页查询限制数目，默认值：20，上限：1000。 */
  Limit?: number;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
}

declare interface DescribeL7AccRulesResponse {
  /** 规则总数。 */
  TotalCount?: number;
  /** 规则列表，规则按照从上到下的顺序执行，详情参考[规则生效优先级](https://cloud.tencent.com/document/product/1552/70901)。 */
  Rules?: RuleEngineItem[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeL7AccSettingRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeL7AccSettingResponse {
  /** 站点加速全局配置。 */
  ZoneSetting?: ZoneConfigParameters | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLoadBalancerListRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，最大值：100。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前 zone-id 下所有负载均衡实例信息。详细的过滤条件如下：InstanceName：按照负载均衡实例名称进行过滤；InstanceId：按照负载均衡实例 ID 进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeLoadBalancerListResponse {
  /** 负载均衡实例总数。 */
  TotalCount?: number;
  /** 负载均衡实例列表。 */
  LoadBalancerList?: LoadBalancer[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogAnalysisDetailRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 数据归属地区，可选值：mainland：中国大陆境内；overseas：全球（不含中国大陆）。注意：若站点服务区域为“全球可用区”，获取全部数据需要分别查询 mainland 和 overseas 的数据。 */
  Area: string;
  /** 开始时间，示例值：2020-04-29T00:00:00Z。套餐版本不同，支持的可查询开始时间至今的最大时间跨度不同，详情请见 套餐选型对比。 */
  StartTime: string;
  /** 结束时间，示例值：2020-04-30T00:00:00Z。单次查询的开始时间到结束时间跨度最大为 31 天。 */
  EndTime: string;
  /** 日志类型，可选值： l7-access-logs：七层访问日志；web-attack：托管规则日志。默认为 l7-access-logs 。 */
  LogType?: string;
  /** 日志匹配条件，最大长度 12KB。 */
  Condition?: string;
  /** 分页查询限制数目，默认值：20，最大值 100。 */
  Limit?: number;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 原始日志是否按时间排序返回；可选值：asc：升序；desc：降序。默认为 desc。 */
  Sort?: string;
}

declare interface DescribeLogAnalysisDetailResponse {
  /** 符合日志匹配条件的日志详情列表。 */
  LogDetail?: LogItem[];
  /** 符合日志匹配条件的日志总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogAnalysisDownloadTasksRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 数据归属地区，可选值： mainland：中国大陆境内； overseas：全球（不含中国大陆）。 注意：若站点服务区域为“全球可用区”，获取全部数据需要分别查询 mainland 和 overseas 的数据。 */
  Area: string;
  /** 日志类型，可选值： l7-access-logs：七层访问日志；web-attack：托管规则日志。默认为 l7-access-logs 。 */
  LogType?: string;
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：task-id：按照日志下载任务 ID进行过滤，可选值参考 CreateLogAnalysisDownloadTask 接口返回的 TaskId。取值参考：CreateLogAnalysisDownloadTask */
  Filters?: AdvancedFilter[];
  /** 分页查询限制数目，默认值：20，最大值 100。 */
  Limit?: number;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
}

declare interface DescribeLogAnalysisDownloadTasksResponse {
  /** 符合日志匹配条件的日志分析下载任务总条数。 */
  TotalCount?: number;
  /** 符合日志匹配条件的日志分析下载任务列表。 */
  Tasks?: LogAnalysisDownloadTask[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogAnalysisStatisticsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 数据归属地区，可选值：mainland：中国大陆境内；overseas：全球（不含中国大陆）。注意：若站点服务区域为“全球可用区”，获取全部数据需要分别查询 mainland 和 overseas 的数据。 */
  Area: string;
  /** 日志类型，可选值： l7-access-logs：七层访问日志；web-attack：托管规则日志。默认为 l7-access-logs 。 */
  LogType: string;
  /** 开始时间，示例值：2020-04-29T00:00:00Z。套餐版本不同，支持的可查询开始时间至今的最大时间跨度不同，详情请见 套餐选型对比。 */
  StartTime: string;
  /** 结束时间，示例值：2020-04-30T00:00:00Z。单次查询的开始时间到结束时间跨度最大为 31 天。 */
  EndTime: string;
  /** 统计查询语句，由 [检索条件] | [SQL语句] 构成，管道符 “|” 后的 SQL 段必填；检索条件段可为空（如 | SELECT ...），表示在全量数据上聚合。长度上限 12KB，SQL 默认 Limit 100，最大 Limit 10000 。示例：带检索条件： ${EdgeCacheStatus} in ['miss','other'] | select EdgeCacheStatus as status, count(\*) as cnt group by status limit 2不带检索条件：| select EdgeCacheStatus as status, count(\*) as cnt group by status */
  Query: string;
}

declare interface DescribeLogAnalysisStatisticsResponse {
  /** 日志分析统计结果的列名，对应入参 Query 中 SQL 部分 SELECT 的字段。示例：入参 Query = ${EdgeCacheStatus} in ['miss','other'] | select EdgeCacheStatus as status, count(*) as cnt group by status limit 2出参 Columns = ["status","cnt"] */
  Columns?: string[];
  /** 日志分析统计结果的数据行，每行值下标与列下标一一对应。示例：Columns = ["status","cnt"]Records = [["miss","9695"],["other","278"]] */
  Records?: StatisticsRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLogStoresRequest {
  /** 站点 ID 集合。最多传入 100 个站点 ID，若需查询腾讯云主账号下所有站点数据，请用 ["*"] 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：log-store-id：按日志库 ID 过滤；area：按数据区域过滤，取值有： mainland：中国大陆;overseas：全球（不含中国大陆）；log-type：按日志类型过滤，取值有： l7-access-logs：七层访问日志；web-attack：托管规则日志。 */
  Filters?: AdvancedFilter[];
  /** 分页查询限制数目，默认值：20，最大值 100。 */
  Limit?: number;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
}

declare interface DescribeLogStoresResponse {
  /** 符合条件的日志库列表。 */
  LogStores?: LogStore[];
  /** 符合条件的日志库总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewayLineRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
  /** 线路 ID。 */
  LineId: string;
}

declare interface DescribeMultiPathGatewayLineResponse {
  /** 线路信息。 */
  Line?: MultiPathGatewayLine;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewayOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
}

declare interface DescribeMultiPathGatewayOriginACLResponse {
  /** 多通道网关实例与回源 IP 网段的绑定关系详情。 */
  MultiPathGatewayOriginACLInfo?: MultiPathGatewayOriginACLInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewayRegionsRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeMultiPathGatewayRegionsResponse {
  /** 网关可用地域列表。 */
  GatewayRegions?: GatewayRegion[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewayRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
}

declare interface DescribeMultiPathGatewayResponse {
  /** 网关详情。 */
  GatewayDetail?: MultiPathGateway;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewaySecretKeyRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeMultiPathGatewaySecretKeyResponse {
  /** 接入密钥。 */
  SecretKey?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultiPathGatewaysRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 网关列表的过滤字段，该参数不填写时，返回当前 appid 下所有网关信息，详细的过滤条件如下： gateway-type：按照网关类型进行过滤，支持取值 cloud 和 private，分别代表过滤云上网关和自由网关； keyword：按照网关名的关键字进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeMultiPathGatewaysResponse {
  /** 网关详情。 */
  Gateways?: MultiPathGateway[];
  /** 总条数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeOriginACLResponse {
  /** 七层加速域名/四层代理实例与回源 IP 网段的绑定关系详情。 */
  OriginACLInfo?: OriginACLInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOriginGroupHealthStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 负载均衡实例 ID。 */
  LBInstanceId: string;
  /** 源站组 ID。不填写时默认获取负载均衡下所有源站组的健康状态。 */
  OriginGroupIds?: string[];
}

declare interface DescribeOriginGroupHealthStatusResponse {
  /** 源站组下源站的健康状态。 */
  OriginGroupHealthStatusList?: OriginGroupHealthStatusDetail[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOriginGroupRequest {
  /** 站点ID，此参数必填。 */
  ZoneId?: string;
  /** 分页查询偏移量，不填默认为0。 */
  Offset?: number;
  /** 分页查询限制数目，不填默认为20，取值：1-1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：origin-group-id：按照源站组 ID 进行过滤，不支持模糊查询。源站组 ID 形如：origin-2ccgtb24-7dc5-46s2-9r3e-95825d53dwe3a；origin-group-name： 按照源站组名称进行过滤，使用模糊查询时，仅支持填写一个源站组名称。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeOriginGroupResponse {
  /** 记录总数。 */
  TotalCount?: number;
  /** 源站组信息。 */
  OriginGroups?: OriginGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOriginProtectionRequest {
  /** 查询的站点ID集合。该参数必填。 */
  ZoneIds?: string[];
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：need-update 按照【站点是否需要更新源站防护IP白名单】进行过滤。 类型：String 必选：否 可选项： true：需要更新 false：无需更新plan-support 按照【站点套餐是否支持源站防护】进行过滤。 类型：String 必选：否 可选项： true：支持 false：不支持 */
  Filters?: Filter[];
  /** 分页查询偏移量，默认为0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface DescribeOriginProtectionResponse {
  /** 源站防护信息。 */
  OriginProtectionInfo?: OriginProtectionInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeOverviewL7DataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 查询的指标，取值有：l7Flow_outFlux: Edegone响应流量；l7Flow_inFlux: Edgeone请求流量；l7Flow_outBandwidth: Edegone响应带宽；l7Flow_inBandwidth: Edegone请求带宽；l7Flow_hit_outFlux: 缓存命中流量；l7Flow_request: 访问请求数；l7Flow_flux: 访问请求上行+下行流量；l7Flow_bandwidth：访问请求上行+下行带宽。 */
  MetricNames: string[];
  /** 站点 ID 集合，此参数必填。 */
  ZoneIds?: string[];
  /** 查询的域名集合，此参数已经废弃。 */
  Domains?: string[];
  /** 查询的协议类型，取值有：http: http协议；https: https协议；http2: http2协议；all: 所有协议。不填默认为all，此参数暂未生效。 */
  Protocol?: string;
  /** 查询时间粒度，取值有：min：1分钟；5min：5分钟；hour：1小时；day：1天。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：1小时范围内以min粒度查询，2天范围内以5min粒度查询，7天范围内以hour粒度查询，超过7天以day粒度查询。 */
  Interval?: string;
  /** 过滤条件，详细的过滤条件Key值如下：socket 按照【HTTP协议类型】进行过滤。 对应的Value可选项如下： HTTP：HTTP 协议； HTTPS：HTTPS协议； QUIC：QUIC协议。domain 按照【域名】进行过滤。tagKey 按照【标签Key】进行过滤。tagValue 按照【标签Value】进行过滤。 */
  Filters?: QueryCondition[];
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据。不填默认取值为global。 */
  Area?: string;
}

declare interface DescribeOverviewL7DataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层监控类时序流量数据列表。 */
  Data?: TimingDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePlansRequest {
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：plan-type 按照【套餐类型】进行过滤。 可选的类型有： plan-trial：试用版套餐； plan-personal：个人版套餐； plan-basic：基础版套餐； plan-standard：标准版套餐； plan-enterprise：企业版套餐。 plan-id 按照【套餐 ID】进行过滤。套餐 ID 形如：edgeone-268z103ob0sx。area 按照【套餐加速地域】进行过滤。 服务区域，可选的类型有： mainland: 中国大陆； overseas: 全球（不包括中国大陆)； global: 全球（包括中国大陆)。status 按照【套餐状态】进行过滤。 可选的状态有： normal：正常状态； expiring-soon：即将过期； expired：已到期; isolated：已隔离。 */
  Filters?: Filter[];
  /** 排序字段，取值有： enable-time：生效时间； expire-time：过期时间。不填写使用默认值 enable-time。 */
  Order?: string;
  /** 排序方向，取值有：asc：从小到大排序；desc：从大到小排序。不填写使用默认值 desc。 */
  Direction?: string;
  /** 分页查询限制数目。默认值：20，最大值：200。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribePlansResponse {
  /** 符合条件的套餐个数。 */
  TotalCount?: number;
  /** 套餐信息列表。 */
  Plans?: Plan[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePrefetchOriginLimitRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，上限：100。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：domain-name：按照域名过滤。domain-name 形如：www.qq.com，不支持模糊查询；area：按照限制加速区域过滤，不支持模糊查询。可选项： Overseas：全球可用区（不含中国大陆）； MainlandChina：中国大陆可用区。 */
  Filters?: Filter[];
}

declare interface DescribePrefetchOriginLimitResponse {
  /** 回源限速限制总数。 */
  TotalCount?: number;
  /** 回源限速限制详情List。 */
  Limits?: PrefetchOriginLimit[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePrefetchTasksRequest {
  /** 站点ID。此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。 */
  ZoneId?: string;
  /** 查询起始时间，时间与 job-id 必填一个。 */
  StartTime?: string;
  /** 查询结束时间，时间与 job-id 必填一个。 */
  EndTime?: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，上限：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。详细的过滤条件如下：job-id：按照任务 ID 进行过滤。job-id 形如：1379afjk91u32h，暂不支持多值，不支持模糊查询；target：按照目标资源信息进行过滤。target 形如：http://www.qq.com/1.txt，暂不支持多值，不支持模糊查询；domains：按照域名行过滤。domains 形如：www.qq.com，不支持模糊查询；statuses：按照任务状态进行过滤，不支持模糊查询。可选项： processing：处理中 success：成功 failed：失败 timeout：超时 canceled：已取消 invalid：无效。即源站响应非 2xx 状态码，请检查源站服务。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribePrefetchTasksResponse {
  /** 该查询条件总共条目数。 */
  TotalCount?: number;
  /** 任务结果列表。 */
  Tasks?: Task[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePurgeTasksRequest {
  /** 站点 ID。此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。 */
  ZoneId?: string;
  /** 查询起始时间，时间与 job-id 必填一个。 */
  StartTime?: string;
  /** 查询结束时间，时间与 job-id 必填一个。 */
  EndTime?: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：job-id：按照任务 ID 进行过滤。job-id 形如：1379afjk91u32h，暂不支持多值，不支持模糊查询；target：按照目标资源信息进行过滤，target 形如：http://www.qq.com/1.txt 或者 tag1，暂不支持多值，支持模糊查询；domains：按照域名进行过滤，形如：www.qq.com，不支持模糊查询；statuses：按照任务状态进行过滤，不支持模糊查询。可选项： processing：处理中 success：成功 failed：失败 timeout：超时 canceled：已取消type：按照清除缓存类型进行过滤，暂不支持多值，不支持模糊查询。可选项： purge_url：URL purge_prefix：前缀 purge_all：全部缓存内容 purge_host：Hostname purge_cache_tag：CacheTag */
  Filters?: AdvancedFilter[];
}

declare interface DescribePurgeTasksResponse {
  /** 该查询条件总共条目数。 */
  TotalCount?: number;
  /** 任务结果列表。 */
  Tasks?: Task[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRealtimeLogDeliveryTasksRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：1000。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前 zone-id 下所有实时日志投递任务信息。详细的过滤条件如下：task-id：按照实时日志投递任务 ID进行过滤。不支持模糊查询。task-name：按照实时日志投递任务名称进行过滤。支持模糊查询，使用模糊查询时，仅支持填写一个实时日志投递任务名称。entity-list：按照实时日志投递任务对应的实体进行过滤。不支持模糊查询。示例值：domain.example.com 或者 sid-2s69eb5wcms7。task-type：按照实时日志投递任务类型进行过滤。不支持模糊查询。可选项如下： cls: 推送到腾讯云 CLS； custom_endpoint：推送到自定义 HTTP(S) 地址； s3：推送到 S3 兼容（兼容 SigV4 鉴权算法）的对象存储的地址； log_analysis：推送到 EdgeOne 日志分析。 aws_s3：推送到 AWS S3 存储桶地址。 edgeone_logstore：推送到 EdgeOne 日志库。 */
  Filters?: AdvancedFilter[];
}

declare interface DescribeRealtimeLogDeliveryTasksResponse {
  /** 符合查询条件的实时日志投递任务个数。 */
  TotalCount?: number;
  /** 符合查询条件的所有实时日志投递任务列表。 */
  RealtimeLogDeliveryTasks?: RealtimeLogDeliveryTask[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：rule-id：按照规则 ID 进行过滤。 */
  Filters?: Filter[];
}

declare interface DescribeRulesResponse {
  /** 站点 ID。 */
  ZoneId?: string;
  /** 规则列表，按规则执行顺序从先往后排序。 */
  RuleItems?: RuleItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRulesSettingRequest {
}

declare interface DescribeRulesSettingResponse {
  /** 规则引擎可应用匹配请求的设置列表及其详细建议配置信息。 */
  Actions?: RulesSettingAction[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityAPIResourceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribeSecurityAPIResourceResponse {
  /** API 资源总数量。 */
  TotalCount?: number;
  /** API 资源列表。 */
  APIResources?: APIResource[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityAPIServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribeSecurityAPIServiceResponse {
  /** API 服务总数量。 */
  TotalCount?: number;
  /** API 服务列表。 */
  APIServices?: APIService[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityClientAttesterRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribeSecurityClientAttesterResponse {
  /** 认证选项总数量。 */
  TotalCount?: number;
  /** 认证选项列表。 */
  ClientAttesters?: ClientAttester[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityIPGroupContentRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** IP 组 ID。 */
  GroupId: number;
  /** 分页查询限制数目。默认值：2000，最大值：100000。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribeSecurityIPGroupContentResponse {
  /** IP 组中正在生效的 IP 或网段个数。 */
  IPTotalCount?: number;
  /** 满足查询条件的 IP 或网段列表。受 Limit 和 Offset 参数限制。 */
  IPList?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityIPGroupInfoRequest {
  /** 站点的 ID ，用于指定查询的站点范围。 */
  ZoneId: string;
  /** 单次返回的最大条目数。默认值为 20 ，最大查询条目为 1000 。 */
  Limit?: number;
  /** 分页查询的起始条目偏移量。默认值为 0 。 */
  Offset?: number;
}

declare interface DescribeSecurityIPGroupInfoResponse {
  /** 返回的满足条件的 IP 组数量。 */
  TotalCount?: number;
  /** IP 组的详细配置信息。包含每个 IP 组的 ID 、名称和 IP /网段列表信息。 */
  IPGroups?: IPGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityIPGroupRequest {
  /** 站点 ID ，用于指定查询的站点范围。 */
  ZoneId: string;
  /** 指定安全 IP 组 ID。 提供该参数时，仅查询指定 ID 的安全 IP 组配置； 不传递参数时，返回站点下所有安全 IP 组信息。 */
  GroupIds?: number[];
}

declare interface DescribeSecurityIPGroupResponse {
  /** 安全 IP 组的详细配置信息。包含每个安全 IP 组的 ID 、名称、IP / 网段总数量、 IP / 网段列表信息和过期时间信息。 */
  IPGroups?: IPGroup[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityJSInjectionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
}

declare interface DescribeSecurityJSInjectionRuleResponse {
  /** JavaScript 注入规则总数量。 */
  TotalCount?: number;
  /** JavaScript 注入规则列表。 */
  JSInjectionRules?: JSInjectionRule[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityPolicyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 安全策略类型，可使用以下参数值进行查询： ZoneDefaultPolicy：用于指定查询站点级策略；Template：用于指定查询策略模板，需要同时指定 TemplateId 参数；Host：用于指定查询域名级策略（注意：当使用域名来指定域名服务策略时，仅支持已经应用了域名级策略的域名服务或者策略模板）。 */
  Entity?: string;
  /** 指定策略模板 ID。当 Entity 参数值为 Template 时，使用本参数指定策略模板的 ID 查询模板配置。 */
  TemplateId?: string;
  /** 指定域名。当 Entity 参数值为 Host 时，使用本参数指定的域名级策略查询域名配置，例如：使用 www.example.com ，配置该域名的域名级策略。 */
  Host?: string;
}

declare interface DescribeSecurityPolicyResponse {
  /** 安全策略配置。 */
  SecurityPolicy?: SecurityPolicy | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecurityTemplateBindingsRequest {
  /** 要查询的站点 ID。 */
  ZoneId: string;
  /** 要查询的策略模板 ID。 */
  TemplateId: string[];
}

declare interface DescribeSecurityTemplateBindingsResponse {
  /** 指定策略模板的绑定关系列表。当某个站点中的域名包含在指定策略模板的绑定关系中时，绑定关系列表 `TemplateScope` 中会包含该站点的 `ZoneId`，和该站点下的和该策略模板有关的域名绑定关系。注意：当没有任何域名正在绑定或已经绑定到指定策略模板时，绑定关系为空。即：返回结构体中，`TemplateScope` 数组长度为 0。绑定关系中，同一域名可能在 `EntityStatus` 列表中重复出现，并标记为不同 `Status` 。例如，正在被绑定到其他策略模板的域名，会同时标记为 `online` 和 `pending` 。 */
  SecurityTemplate?: SecurityTemplateBinding[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSharedCNAMERequest {
  /** 共享CNAME所属站点ID。 */
  ZoneId: string;
  /** 过滤条件，Filters.Values的上限为20。详细的过滤条件如下：shared-cname 按照【共享CNAME】进行过滤。 类型：String 必选：否type 按照【共享canme类型】进行过滤。 类型：String 必选：否description 按照【描述】进行过滤。 类型：String 必选：否 */
  Filters?: AdvancedFilter[];
  /** 列表排序方式，取值有：asc：升序排列；desc：降序排列。默认值为asc。 */
  Direction?: string;
  /** 匹配方式，取值有：all：返回匹配所有查询条件的共享CNAME；any：返回匹配任意一个查询条件的共享CNAME。默认值为all。 */
  Match?: string;
  /** 排序依据，取值有：create-time：创建时间；shared-cname：共享CNAME；默认根据shared-cname属性排序。 */
  Order?: string;
  /** 分页查询偏移量，默认为 0。 */
  Offset?: number;
  /** 分页查询限制数目，默认值：20，上限：200。 */
  Limit?: number;
}

declare interface DescribeSharedCNAMEResponse {
  /** 符合过滤条件的共享CNAME总数。 */
  TotalCount?: number;
  /** 共享CNAME列表明细。 */
  SharedCNAMEInfo?: SharedCNAMEInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingFunctionAnalysisDataRequest {
  /** 站点 ID 集合，至少填入1个站点 ID。 */
  ZoneIds: string[];
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（EndTime - StartTime）需小于等于 7 天。 */
  EndTime: string;
  /** 指标列表，取值有:function_requestCount: 边缘函数请求数，为累计值；function_cpuCostTime: 边缘函数执行的平均 CPU 耗时，单位为微秒；function_wallClockTime: 边缘函数执行的平均墙上时钟耗时，单位为微秒。 */
  MetricNames: string[];
  /** 查询时间粒度，取值有：min: 1分钟；5min: 5分钟；hour: 1小时；day: 1天。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：2 小时范围内以 min 粒度查询，2 天范围内以 5min 粒度查询，7 天范围内以 hour 粒度查询，超过 7 天以 day 粒度查询。 */
  Interval?: string;
  /** 过滤条件，Filters.Value 的集合数量上限为20，详细的过滤条件 Key 值如下：domain：按照子域名进行过滤，示例值： www.example.com。function-name：按照边缘函数名称进行过滤，示例值： test051301-zone-2r2fdoxxxx-130000000。function-result：按照边缘函数执行结果进行过滤。对应 Value 的可选项如下： success：成功； fail：失败。 */
  Filters?: QueryCondition[];
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据。不填默认取值为 global。 */
  Area?: string;
}

declare interface DescribeTimingFunctionAnalysisDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 时序数据列表。 */
  Data?: TimingDataRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingL4DataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** 查询指标，取值有：**l4Flow_flux**: 访问总流量，单位：Byte，指标值类型：Integer；**l4Flow_inFlux**: 访问入流量，单位：Byte，指标值类型：Integer；**l4Flow_outFlux**: 访问出流量，单位：Byte，指标值类型：Integer；**l4Flow_inBandwidth**: 访问入向带宽峰值，单位：bps，指标值类型：Integer；**l4Flow_outBandwidth**: 访问出向带宽峰值，单位：bps，指标值类型：Integer；**l4Flow_connections**: 访问并发连接数，单位：个，指标值类型：Integer ；**l4Flow_newConnectionsRate**: 新建连接数速率，单位：个/秒，指标值类型： Float，保留两位小数。**注意**： Integer 值类型的指标将从 Data.N.TypeValue 返回对应时序数据；Float 值类型的指标将从 Data.N.FloatTypeValue 返回对应时序数据。 */
  MetricNames: string[];
  /** 站点ID，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** 四层实例列表, 不填表示选择全部实例。 */
  ProxyIds?: string[];
  /** 查询时间粒度，取值有：**min**: 1分钟 ；**5min**: 5分钟 ；**hour**: 1小时 ；**day**: 1天 。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：1小时范围内以 min 粒度查询，2天范围内以 5min 粒度查询，7天范围内以 hour 粒度查询，超过7天以 day 粒度查询。 */
  Interval?: string;
  /** 过滤条件，详细的过滤条件Key值如下：**ruleId**：按照转发规则 ID 进行过滤。**proxyId**：按照四层代理实例 ID 进行过滤。 */
  Filters?: QueryCondition[];
  /** 数据归属地区。该参数已废弃。请在 Filters.country 中按客户端地域过滤数据。 */
  Area?: string;
}

declare interface DescribeTimingL4DataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 四层时序流量数据列表。对于不同的查询指标，根据指标值类型的不同，会从不同的参数返回时序数据。目前存在的值类型有以下两种：Integer：Integer 值类型的指标将从 Data.N.TypeValue 返回对应时序数据。对应的查询指标 MetricName 有：l4Flow_flux：访问总流量；l4Flow_inFlux：访问入流量；l4Flow_outFlux：访问出流量；l4Flow_inBandwidth：访问入向带宽峰值；l4Flow_outBandwidth：访问出向带宽峰值；l4Flow_connections：访问并发连接数。Float：Float 值类型的指标将从 Data.N.FloatTypeValue 返回对应时序数据。对应的查询指标 MetricName 有：l4Flow_newConnectionsRate：新建连接数速率。本接口暂不支持指定维度查询，默认按主账号汇总返回数据，即 Data.N.TypeKey = AppId，AppId 是腾讯云主账号唯一标识，N 恒等于 1。 */
  Data?: TimingDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingL7AnalysisDataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（EndTime - StartTime）需小于等于 31 天。 */
  EndTime: string;
  /** 指标列表，取值有:l7Flow_outFlux: L7 EdgeOne 响应流量，单位：Byte；l7Flow_inFlux: L7 客户端请求流量，单位：Byte；l7Flow_flux: L7 访问总流量（EdgeOne 响应+客户端请求），单位：Byte；l7Flow_outBandwidth: L7 EdgeOne 响应带宽，单位：bps；l7Flow_inBandwidth：L7 客户端请求带宽，单位：bps；l7Flow_bandwidth：L7 访问总带宽（EdgeOne 响应+客户端请求），单位：bps；l7Flow_request: L7 访问请求数，单位：次； l7Flow_avgResponseTime: L7 访问平均响应耗时，单位：ms； l7Flow_avgFirstByteResponseTime: L7 访问平均首字节响应耗时，单位：ms；l7Flow_requestRate: L7 访问请求速率，单位：qps。 */
  MetricNames: string[];
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：【腾讯云 EdgeOne】云 API 变更通知。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 * 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds?: string[];
  /** 查询时间粒度。枚举值：min： 1分钟5min： 5分钟hour： 1小时day： 1天不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：2 小时范围内以 min 粒度查询，2 天范围内以 5min 粒度查询，7 天范围内以 hour 粒度查询，超过 7 天以 day 粒度查询。 */
  Interval?: string;
  /** 筛选数据时使用的过滤条件，取值参考 指标分析筛选条件说明 中针对 L7 访问流量、带宽、请求数的可用筛选项。如需限定站点或内容标识符，请在 ZoneIds.N 参数中另行传入对应的值。 */
  Filters?: QueryCondition[];
  /** 数据归属地区。该参数已废弃。请在 Filters.country 中按客户端地域过滤数据。 */
  Area?: string;
}

declare interface DescribeTimingL7AnalysisDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层时序流量数据列表。对于不同的查询指标，根据指标值类型的不同，会从不同的参数返回时序数据。目前存在的值类型有以下两种： Integer：Integer 值类型的指标将从 Data.N.TypeValue 返回对应时序数据。对应的查询指标 MetricName 有： l7Flow_outFlux：L7 EdgeOne 响应流量，单位：Byte； l7Flow_inFlux：L7 客户端请求流量，单位：Byte； l7Flow_flux：L7 访问总流量（EdgeOne 响应+客户端请求），单位：Byte； l7Flow_outBandwidth：L7 EdgeOne 响应带宽，单位：bps； l7Flow_inBandwidth：L7 客户端请求带宽，单位：bps； l7Flow_bandwidth：L7 访问总带宽（EdgeOne 响应+客户端请求），单位：bps； l7Flow_request：L7 访问请求数，单位：次； l7Flow_avgResponseTime：L7 访问平均响应耗时，单位：ms； l7Flow_avgFirstByteResponseTime：L7 访问平均首字节响应耗时，单位：ms。 Float：Float 值类型的指标将从 Data.N.FloatTypeValue 返回对应时序数据。对应的查询指标 MetricName 有： l7Flow_requestRate：L7 访问请求速率，单位：qps。 */
  Data?: TimingDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingL7CacheDataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 查询的指标，取值有：l7Cache_outFlux：响应流量；l7Cache_request：响应请求数； l7Cache_outBandwidth：响应带宽。 */
  MetricNames: string[];
  /** 站点 ID 集合，此参数必填。 */
  ZoneIds?: string[];
  /** 过滤条件，详细的过滤条件如下：domain 按照【子域名】进行过滤，子域名形如： test.example.com。 类型：String 必选：否url 按照【URL】进行过滤，此参数只支持30天的时间范围，URL形如：/content。 类型：String 必选：否resourceType 按照【资源类型】进行过滤，此参数只支持30天的时间范围，资源类型形如：jpg，png。 类型：String 必选：否cacheType 按照【缓存类型】进行过滤。 类型：String 必选：否 可选项： hit：命中缓存； dynamic：资源不可缓存； miss：未命中缓存。statusCode 按照【状态码】进行过滤，此参数只支持30天的时间范围。 类型：String 必选：否 可选项： 1XX：1xx类型的状态码； 100：100状态码； 101：101状态码； 102：102状态码； 2XX：2xx类型的状态码； 200：200状态码； 201：201状态码； 202：202状态码； 203：203状态码； 204：204状态码； 100：100状态码； 206：206状态码； 207：207状态码； 3XX：3xx类型的状态码； 300：300状态码； 301：301状态码； 302：302状态码； 303：303状态码； 304：304状态码； 305：305状态码； 307：307状态码； 4XX：4xx类型的状态码； 400：400状态码； 401：401状态码； 402：402状态码； 403：403状态码； 404：404状态码； 405：405状态码； 406：406状态码； 407：407状态码； 408：408状态码； 409：409状态码； 410：410状态码； 411：411状态码； 412：412状态码； 412：413状态码； 414：414状态码； 415：415状态码； 416：416状态码； 417：417状态码； 422：422状态码； 423：423状态码； 424：424状态码； 426：426状态码； 451：451状态码； 5XX：5xx类型的状态码； 500：500状态码； 501：501状态码； 502：502状态码； 503：503状态码； 504：504状态码； 505：505状态码； 506：506状态码； 507：507状态码； 510：510状态码； 514：514状态码； 544：544状态码。tagKey 按照【标签Key】进行过滤。 类型：String 必选：否tagValue 按照【标签Value】进行过滤。 类型：String 必选：否 */
  Filters?: QueryCondition[];
  /** 查询时间粒度，可选的值有：min：1分钟的时间粒度；5min：5分钟的时间粒度；hour：1小时的时间粒度；day：1天的时间粒度。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：一小时范围内以min粒度查询，两天范围内以5min粒度查询，七天范围内以hour粒度查询，超过七天以day粒度查询。 */
  Interval?: string;
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据。不填默认取值为global。 */
  Area?: string;
}

declare interface DescribeTimingL7CacheDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层缓存分析时序类流量数据列表。 */
  Data?: TimingDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTimingL7OriginPullDataRequest {
  /** 站点 ID 集合，此参数必填。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** 指标列表，取值有:l7Flow_outFlux_hy: EdgeOne 节点至源站方向的请求流量，单位：Byte；l7Flow_outBandwidth_hy: EdgeOne 节点至源站方向的请求带宽，单位：bps；l7Flow_request_hy: EdgeOne 节点至源站方向的请求数，单位：次。l7Flow_inFlux_hy: 源站至 EdgeOne 节点方向的响应流量，单位：Byte；l7Flow_inBandwidth_hy: 源站至 EdgeOne 节点方向的响应带宽，单位：bps。 */
  MetricNames: string[];
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** 查询时间粒度，取值有：min: 1分钟；5min: 5分钟；hour: 1小时；day: 1天。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：2 小时范围内以 min 粒度查询，2 天范围内以 5min 粒度查询，7 天范围内以 hour 粒度查询，超过 7 天以 day 粒度查询。 */
  Interval?: string;
  /** 过滤条件，详细的过滤条件如下：domain：客户端请求的域名。若按泛域名接入 EdgeOne，则数据中记录为泛域名，而不是具体域名。originStatusCode：回源状态码，仅当 MetricNames = ["l7Flow_request_hy"] 时支持本过滤项。对应的 Value 可选项如下：1xx：1xx 类型的状态码；2xx：2xx 类型的状态码；3xx：3xx 类型的状态码；4xx：4xx 类型的状态码；5xx：5xx 类型的状态码；在 [0, 600) 范围内的整数（不包括 600）。**注意**：当 DimensionName 不为空时，仅支持 equals 运算符。 */
  Filters?: QueryCondition[];
  /** 查询维度名称，取值有：domain：客户端请求的域名。若按泛域名接入 EdgeOne，则数据中记录为泛域名。使用 domain 维度时必须在 Filters 中包含 domain 过滤项，指定总数不超过 100 个需要查询的域名列表；origin-status-code：回源状态码，如 200、404，仅当 MetricNames = ["l7Flow_request_hy"] 时支持本维度；origin-status-code-category：回源状态码类别，如 2xx、4xx，仅当 MetricNames =["l7Flow_request_hy"] 时支持本维度。若 DimensionName 入参为空，默认按 AppId 维度汇总，只返回一组数据。若 DimensionName 入参不为空，则按照传入的查询维度分组返回对应的时序数据。例如：当 DimensionName = origin-status-code 时：返回数据中 TimingDataRecords.TypeKey 为具体回源状态码，例如 200。返回数据中 TimingDataRecords.TypeValue 是该状态码对应的时序数据。注意：当指定 DimensionName 查询时，禁止并发调用。若超出查询频率限制，会返回错误 InvalidParameter.ActionInProgress 。 */
  DimensionName?: string;
}

declare interface DescribeTimingL7OriginPullDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 回源时序数据列表。 */
  TimingDataRecords?: TimingDataRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopFunctionAnalysisDataRequest {
  /** 站点 ID 集合，至少填入1个站点 ID。 */
  ZoneIds: string[];
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（EndTime - StartTime）需小于等于 7 天。 */
  EndTime: string;
  /** 查询的指标，取值有：function_requestCount_functionResult: 按照执行结果的维度统计边缘函数的请求数；function_requestCount_functionName: 按照函数名称的维度统计边缘函数的请求数；function_requestCount_domain: 按照域名的维度统计边缘函数的请求数。 */
  MetricName: string;
  /** 查询前多少个 top 数据，最大值为1000。不填默认为10，表示查询 top10 的数据。 */
  Limit?: number;
  /** 过滤条件，Filters.Value 的集合数量上限为20，详细的过滤条件 Key 值如下：domain：按照子域名进行过滤，示例值： www.example.com。function-name：按照边缘函数名称进行过滤，示例值： test051301-zone-2r2fdoxxxx-130000000。function-result：按照边缘函数执行结果进行过滤。对应 Value 的可选项如下： success：成功； fail：失败。 */
  Filters?: QueryCondition[];
  /** 查询时间粒度，取值有：min: 1分钟；5min: 5分钟；hour: 1小时；day: 1天。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：2 小时范围内以 min 粒度查询，2 天范围内以 5min 粒度查询，7 天范围内以 hour 粒度查询，超过 7 天以 day 粒度查询。 */
  Interval?: string;
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据。不填默认取值为global。 */
  Area?: string;
}

declare interface DescribeTopFunctionAnalysisDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 按照 MetricName 指定统计维度的前 topN 数据列表。 */
  Data?: TopDataRecord[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopL7AnalysisDataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。查询时间范围（`EndTime` - `StartTime`）需小于等于 31 天。 */
  EndTime: string;
  /** 查询的指标，取值有： l7Flow_outFlux_country：按国家/地区维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_province：按中国大陆境内省份维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_statusCode：按状态码维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_domain：按域名维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_url：按 URL Path 维度统计 L7 EdgeOne 响应流量指标; l7Flow_outFlux_resourceType：按资源类型维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_sip：按客户端 IP 维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_referers：按 Referer 维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_ua_device：按设备类型维度统计 L7 EdgeOne 响应流量指标; l7Flow_outFlux_ua_browser：按浏览器类型维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_ua_os：按操作系统类型维度统计 L7 EdgeOne 响应流量指标； l7Flow_outFlux_ua：按 User-Agent 维度统计 L7 EdgeOne 响应流量指标； l7Flow_request_country：按国家/地区维度统计 L7 访问请求数指标； l7Flow_request_province：按中国大陆境内省份维度统计 L7 访问请求数指标； l7Flow_request_statusCode：按状态码维度统计 L7 访问请求数指标； l7Flow_request_domain：按域名维度统计 L7 访问请求数指标； l7Flow_request_url：按 URL Path 维度统计 L7 访问请求数指标; l7Flow_request_resourceType：按资源类型维度统计 L7 访问请求数指标； l7Flow_request_sip：按客户端 IP 维度统计 L7 访问请求数指标； l7Flow_request_referers：按 Referer 维度统计 L7 访问请求数指标； l7Flow_request_ua_device：按设备类型维度统计 L7 访问请求数指标; l7Flow_request_ua_browser：按浏览器类型维度统计 L7 访问请求数指标； l7Flow_request_ua_os：按操作系统类型维度统计 L7 访问请求数指标； l7Flow_request_ua：按 User-Agent 维度统计 L7 访问请求数指标。 */
  MetricName: string;
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。最多传入 100 个站点 ID。若需查询腾讯云主账号下所有站点数据，请用 `*` 代替，查询账号级别数据需具备本接口全部站点资源权限。 */
  ZoneIds: string[];
  /** 查询前多少个 top 数据，最大值为1000。不填默认为10，表示查询 top10 的数据。 */
  Limit?: number;
  /** 筛选数据时使用的过滤条件，取值参考 [指标分析筛选条件说明](https://cloud.tencent.com/document/product/1552/98219) 中针对 L7 访问流量、带宽、请求数的可用筛选项。如需限定站点或内容标识符，请在 `ZoneIds.N` 参数中另行传入对应的值。 */
  Filters?: QueryCondition[];
  /** 查询时间粒度，该参数无效，待废弃。 */
  Interval?: string;
  /** 数据归属地区。该参数已废弃。请在 `Filters.country` 中按客户端地域过滤数据。 */
  Area?: string;
}

declare interface DescribeTopL7AnalysisDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层访问数据按照 MetricName 指定统计维度的前 topN 数据列表。 */
  Data?: TopDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTopL7CacheDataRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 查询的指标，取值有： l7Cache_outFlux_domain：host/域名； l7Cache_outFlux_url：url地址； l7Cache_outFlux_resourceType：资源类型； l7Cache_outFlux_statusCode：状态码。 */
  MetricName: string;
  /** 站点 ID 集合，此参数必填。 */
  ZoneIds: string[];
  /** 查询前多少个数据，最大值为1000，不填默认为10， 表示查询前top 10的数据。 */
  Limit?: number;
  /** 过滤条件，详细的过滤条件如下：domain 按照【子域名】进行过滤，子域名形如： test.example.com。 类型：String 必选：否url 按照【URL】进行过滤，此参数只支持30天的时间范围，URL形如：/content。 类型：String 必选：否resourceType 按照【资源类型】进行过滤，此参数只支持30天的时间范围，资源类型形如：jpg，png。 类型：String 必选：否cacheType 按照【缓存类型】进行过滤。 类型：String 必选：否 可选项： hit：命中缓存； dynamic：资源不可缓存； miss：未命中缓存。statusCode 按照【状态码】进行过滤，此参数只支持30天的时间范围。 类型：String 必选：否 可选项： 1XX：1xx类型的状态码； 100：100状态码； 101：101状态码； 102：102状态码； 2XX：2xx类型的状态码； 200：200状态码； 201：201状态码； 202：202状态码； 203：203状态码； 204：204状态码； 100：100状态码； 206：206状态码； 207：207状态码； 3XX：3xx类型的状态码； 300：300状态码； 301：301状态码； 302：302状态码； 303：303状态码； 304：304状态码； 305：305状态码； 307：307状态码； 4XX：4xx类型的状态码； 400：400状态码； 401：401状态码； 402：402状态码； 403：403状态码； 404：404状态码； 405：405状态码； 406：406状态码； 407：407状态码； 408：408状态码； 409：409状态码； 410：410状态码； 411：411状态码； 412：412状态码； 412：413状态码； 414：414状态码； 415：415状态码； 416：416状态码； 417：417状态码； 422：422状态码； 423：423状态码； 424：424状态码； 426：426状态码； 451：451状态码； 5XX：5xx类型的状态码； 500：500状态码； 501：501状态码； 502：502状态码； 503：503状态码； 504：504状态码； 505：505状态码； 506：506状态码； 507：507状态码； 510：510状态码； 514：514状态码； 544：544状态码。tagKey 按照【标签Key】进行过滤。 类型：String 必选：否tagValue 按照【标签Value】进行过滤。 类型：String 必选：否 */
  Filters?: QueryCondition[];
  /** 查询时间粒度，取值有：min: 1分钟；5min: 5分钟；hour: 1小时；day: 1天。不填将根据开始时间跟结束时间的间距自动推算粒度，具体为：一小时范围内以min粒度查询，两天范围内以5min粒度查询，七天范围内以hour粒度查询，超过七天以day粒度查询。 */
  Interval?: string;
  /** 数据归属地区，取值有：overseas：全球（除中国大陆地区）数据；mainland：中国大陆地区数据；global：全球数据。不填默认取值为global。 */
  Area?: string;
}

declare interface DescribeTopL7CacheDataResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层缓存TopN流量数据列表。 */
  Data?: TopDataRecord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWebSecurityTemplateRequest {
  /** 站点 ID。需要传入目标策略模板在访问权限上归属的站点，可使用 DescribeWebSecurityTemplates 接口查询策略模板归属的站点。 */
  ZoneId: string;
  /** 策略模板 ID。 */
  TemplateId: string;
}

declare interface DescribeWebSecurityTemplateResponse {
  /** 安全策略模板配置内容，Bot 配置暂不支持，正在开发中。 */
  SecurityPolicy?: SecurityPolicy;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWebSecurityTemplatesRequest {
  /** 站点 ID 列表。单次查询最多传入 100 个站点。 */
  ZoneIds: string[];
}

declare interface DescribeWebSecurityTemplatesResponse {
  /** 策略模板总数。 */
  TotalCount?: number;
  /** 策略模板列表。 */
  SecurityPolicyTemplates?: SecurityPolicyTemplateInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZoneConfigImportResultRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 表示需要查询结果的导入配置任务 Id，导入任务 Id 仅支持查询最近 7 天的导入任务。 */
  TaskId: string;
}

declare interface DescribeZoneConfigImportResultResponse {
  /** 本次导入任务的导入状态。取值有： success：表示配置项导入成功； failure：表示配置项导入失败； doing：表示配置项正在导入中。 */
  Status?: string;
  /** 本次导入任务的状态的提示信息。当配置项导入失败时，可通过本字段查看失败原因。 */
  Message?: string;
  /** 本次导入任务的配置内容。 */
  Content?: string;
  /** 本次导入任务的开始时间。 */
  ImportTime?: string;
  /** 本次导入任务的结束时间。 */
  FinishTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZoneCustomVariablesRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DescribeZoneCustomVariablesResponse {
  /** 站点级自定义变量列表。 */
  CustomVariables?: CustomVariable[];
  /** 站点级自定义变量运算规则。 */
  CustomVariableOperations?: CustomVariableOperation[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZoneSettingRequest {
  /** 站点ID。 */
  ZoneId: string;
}

declare interface DescribeZoneSettingResponse {
  /** 站点配置。 */
  ZoneSetting?: ZoneSetting | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeZonesRequest {
  /** 分页查询偏移量。默认值：0。 */
  Offset?: number;
  /** 分页查询限制数目。默认值：20，最大值：100。 */
  Limit?: number;
  /** 过滤条件，Filters.Values 的上限为 20。该参数不填写时，返回当前 appid 下有权限的所有站点信息。详细的过滤条件如下：zone-name：按照站点名称进行过滤；zone-type：按照站点类型进行过滤。可选项： full：NS 接入类型； partial：CNAME 接入类型； partialComposite：无域名接入类型； dnsPodAccess：DNSPod 托管接入类型； pages：Pages 接入类型； ai：边缘推理接入类型。zone-id：按照站点 ID 进行过滤，站点 ID 形如：zone-2noz78a8ev6k；status：按照站点状态进行过滤。可选项： active：NS 已切换； pending：NS 待切换； deleted：已删除。tag-key：按照标签键进行过滤；tag-value： 按照标签值进行过滤；alias-zone-name： 按照同名站点标识进行过滤。模糊查询时支持过滤字段名为 zone-name 或 alias-zone-name。 */
  Filters?: AdvancedFilter[];
  /** 可根据该字段对返回结果进行排序，取值有： type：接入类型； area：加速区域； create-time：创建时间； zone-name：站点名称； use-time：最近使用时间； active-status：生效状态。不填写时对返回结果默认按照 create-time 排序。 */
  Order?: string;
  /** 排序方向，如果是字段值为数字，则根据数字大小排序；如果字段值为文本，则根据 ascill 码的大小排序。取值有： asc：从小到大排序； desc：从大到小排序。不填写使用默认值 desc。 */
  Direction?: string;
}

declare interface DescribeZonesResponse {
  /** 符合条件的站点个数。 */
  TotalCount?: number;
  /** 站点列表详情。 */
  Zones?: Zone[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DestroyPlanRequest {
  /** 套餐 ID，形如 edgeone-2wdo315m2y4c。 */
  PlanId: string;
}

declare interface DestroyPlanResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface DisableOriginACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DownloadL4LogsRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 站点 ID 集合，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。 */
  ZoneIds: string[];
  /** 四层实例 ID 集合。 */
  ProxyIds?: string[];
  /** 分页查询的限制数目，默认值为 20，最大查询条目为 300。 */
  Limit?: number;
  /** 分页的偏移量，默认值为 0。 */
  Offset?: number;
}

declare interface DownloadL4LogsResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 四层离线日志数据列表。 */
  Data?: L4OfflineLog[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DownloadL7LogsRequest {
  /** 开始时间。 */
  StartTime: string;
  /** 结束时间。 */
  EndTime: string;
  /** 站点ID集合，此参数将于2024年05月30日后由可选改为必填，详见公告：[【腾讯云 EdgeOne】云 API 变更通知](https://cloud.tencent.com/document/product/1552/104902)。 */
  ZoneIds: string[];
  /** 子域名集合，不填默认选择全部子域名。 */
  Domains?: string[];
  /** 分页查询的限制数目，默认值为 20，最大查询条目为 300。 */
  Limit?: number;
  /** 分页的偏移量，默认值为 0。 */
  Offset?: number;
}

declare interface DownloadL7LogsResponse {
  /** 查询结果的总条数。 */
  TotalCount?: number;
  /** 七层离线日志数据列表。 */
  Data?: L7OfflineLog[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DummyParseZoneFullConfigRequest {
}

declare interface DummyParseZoneFullConfigResponse {
  /** 站点完整配置结构。 */
  ZoneFullConfig?: ZoneFullConfig;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EdgeKVDeleteRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。 */
  Namespace: string;
  /** 键名列表。数组长度上限为 20。每个键名不能为空，长度为 1-512 个字符，支持合法 UTF-8 字符。删除单个键时传入包含一个元素的数组。 */
  Keys: string[];
}

declare interface EdgeKVDeleteResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EdgeKVGetRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。可通过 DescribeEdgeKVNamespaces 接口获取站点下的命名空间列表。 */
  Namespace: string;
  /** 键名列表。数组长度上限为 20。每个键名不能为空，长度为 1-512 个字符，支持合法 UTF-8 字符。查询单个键时传入包含一个元素的数组。 */
  Keys: string[];
}

declare interface EdgeKVGetResponse {
  /** 键值对数据列表。按入参 Keys 的顺序依次返回结果，若某键不存在，则对应项的 Value 字段返回空字符串。 */
  Data?: KeyValuePair[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EdgeKVListRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。 */
  Namespace: string;
  /** 键名前缀过滤。只返回以指定前缀开头的键名，长度为 1-512 个字符。不填写表示返回所有键名；不允许传入空字符串。 */
  Prefix?: string;
  /** 游标位置。标识当前查询的起始位置，用于遍历大量数据。首次查询时不填写，从头开始遍历；后续查询时填写上一次返回的 Cursor 值，从该位置继续向后遍历。 */
  Cursor?: string;
  /** 返回的键名数量。默认值：20，最大值：1000。 */
  Limit?: number;
}

declare interface EdgeKVListResponse {
  /** 键名列表。 */
  Keys?: string[];
  /** 游标位置。标识当前遍历的位置，用于获取下一批数据。将此值填入下次请求的 Cursor 参数中，可继续向后遍历。若为空字符串，表示已遍历完所有数据。 */
  Cursor?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EdgeKVPutRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。 */
  Namespace: string;
  /** 键名，长度为 1-512 个字符，支持合法 UTF-8 字符。 */
  Key: string;
  /** 键值。不能为空，最大支持 1 MB。支持存储字符串数据。 */
  Value: string;
  /** 键值对的过期时间，绝对时间，单位为秒，表示从 1970 年 1 月 1 日 00:00:00（UTC）起经过的秒数（即 Unix 时间戳）。取值必须大于等于当前时间 + 60，即过期时间距当前至少 60 秒。当 Expiration 与 ExpirationTTL 同时填写时，以 ExpirationTTL 为准；当两者均不填写时，键值对永不过期。 */
  Expiration?: number;
  /** 键值对的存活时长，相对时间，单位为秒，表示数据将在写入后经过指定秒数过期。取值范围：大于等于 60。当 Expiration 与 ExpirationTTL 同时填写时，以 ExpirationTTL 为准；当两者均不填写时，键值对永不过期。 */
  ExpirationTTL?: number;
}

declare interface EdgeKVPutResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 七层加速域名源站防护模式，默认值: specific。all：自动纳入防护模式，站点内所有七层加速域名将自动加入到源站防护列表中，包含后续新增的七层加速域名；specific：指定加入防护模式，需要人工指定期望加入到源站防护的七层加速域名（通过 L7Hosts 参数指定），未指定的资源不会加入到源站防护列表中，后续的防护资源调整可通过 ModifyOriginACL 接口进行。注意：取值为 all 时，L7Hosts 请保留为空；当站点下七层加速域名数量超过 200 时，请先通过 specific 模式启用，剩余资源通过 ModifyOriginACL 接口启用后，再通过 ModifyOriginACL 接口切换为 all。 */
  L7EnableMode?: string;
  /** 需要开启源站防护的七层加速域名列表，仅当参数 L7EnableMode 为 specific 时生效。本字段最多支持一次开启 200 个七层加速域名；当期望开启的域名个数超过 200 时，请联合使用 ModifyOriginACL 接口进行分片配置。 */
  L7Hosts?: string[];
  /** 四层代理实例源站防护模式，默认值: specific。all：自动纳入防护模式，站点内所有四层代理实例将自动加入到源站防护列表中，包含后续新增的四层代理实例资源；specific：指定加入防护模式，需要人工指定期望加入到源站防护的四层代理实例（通过 L4ProxyIds 参数指定），未指定的资源不会加入到源站防护列表中，后续的防护资源调整可通过 ModifyOriginACL 接口进行。注意：取值为 all 时，L4ProxyIds 请保留为空；当站点下四层代理实例数量超过 100 时，请先通过 specific 模式启用，剩余资源通过 ModifyOriginACL 接口启用后，再通过 ModifyOriginACL 接口切换为 all。 */
  L4EnableMode?: string;
  /** 需要开启源站防护的四层代理实例列表，仅当参数 L4EnableMode 为 specific 时生效。本字段最多支持一次开启 100 个四层代理实例；当期望开启的四层代理实例个数超过 100 时，请联合使用 ModifyOriginACL 接口进行分片配置。 */
  L4ProxyIds?: string[];
  /** 源站防护回源ACL控制域，不填则默认用标准全球控制域；可用控制域信息可以通过DescribeAvailableOriginACLFamily接口查询获得。具体取值说明如下：gaz：标准全球可用区控制域；mlc：标准中国大陆可用区控制域；emc：标准全球(不含中国大陆)可用区控制域；plat-gaz：精简全球可用区控制域；plat-mlc：精简中国大陆可用区控制域；plat-emc：精简全球(不含中国大陆)可用区控制域； */
  OriginACLFamily?: string;
}

declare interface EnableOriginACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExportZoneConfigRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 导出配置项的类型列表，不填表示导出所有类型的配置，当前支持的取值有：L7AccelerationConfig：表示导出七层加速配置，对应控制台「站点加速-全局加速配置」和「站点加速-规则引擎」。WebSecurity：表示导出 Web 防护配置。AccelerationDomain：表示导出加速域名配置，对应控制台「域名服务-域名管理」和「域名服务-共享 CNAME 管理」。Origin：表示导出源站配置，对应控制台「源站配置-源站组」和「源站配置-负载均衡」。 需注意：后续支持导出的类型会随着迭代增加，导出所有类型时需要注意导出文件大小，建议使用时指定需要导出的配置类型，以便控制请求响应包负载大小。 */
  Types?: string[];
}

declare interface ExportZoneConfigResponse {
  /** 导出的配置内容，仅当导出配置文件大小不超过 10 MB 时返回；超过 10 MB 时本参数为空，请通过出参 ContentDownloadUrl 返回的下载链接获取。以 JSON 格式返回，按照 UTF-8 方式进行编码，配置内容可参考下方示例。 */
  Content?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface HandleFunctionRuntimeEnvironmentRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 操作类型，取值有：setEnvironmentVariable：设置环境变量，当环境变量存在时为修改行为，否则为添加行为；deleteEnvironmentVariable：删除环境变量变量；clearEnvironmentVariable：清空环境变量变量；resetEnvironmentVariable：重置环境变量变量。 */
  Operation: string;
  /** 环境变量列表，函数运行环境最多支持 64 个变量。当 Operation 取值为 setEnvironmentVariable、deleteEnvironmentVariable、resetEnvironmentVariable 时必填。 */
  EnvironmentVariables?: FunctionEnvironmentVariable[];
}

declare interface HandleFunctionRuntimeEnvironmentResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IdentifyZoneRequest {
  /** 站点名称。 */
  ZoneName: string;
  /** 站点下的子域名。如果验证站点下的子域名，则传该值，否则为空。 */
  Domain?: string;
}

declare interface IdentifyZoneResponse {
  /** 站点归属校验：Dns校验信息。 */
  Ascription?: AscriptionInfo;
  /** 站点归属权校验：文件校验信息。 */
  FileAscription?: FileAscriptionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImportZoneConfigRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 待导入的配置内容，适用于快速导入的场景。要求采用 JSON 格式，按照 UTF-8 方式进行编码。配置内容可通过站点配置导出接口（ExportZoneConfig）获取。您可以单独导入「站点加速-全局加速配置」、「站点加速-规则引擎」或「站点加速-规则引擎-站点级自定义变量」，传入对应的字段即可，详情可以参考下方示例。注意：ExportZoneConfig 导出的 AccelerationDomain（加速域名配置）、Origin（源站配置）暂不支持通过本接口导入，若 Content 中包含上述配置内容，将导致导入失败。「站点加速-规则引擎-站点级自定义变量」对应字段 ZoneCustomVariables。Content 中未包含该字段时，将清空站点上已有的站点级自定义变量；该字段已传入，且 CustomVariables、CustomVariableOperations 均为空列表时，同样清空。版本管理发布或回滚到未包含该字段的版本时，也会清空站点级自定义变量，效果与回滚到当时未配置该项的版本一致。若 Content 已包含该字段，但上述两个子字段未同时给出，将导致导入失败。注意：InputType 为 Content（或不传）时本参数必填，且不能超过 10 MB；为 UploadId 时不能传入 */
  Content?: string;
}

declare interface ImportZoneConfigResponse {
  /** 表示该次导入配置的任务 Id，通过查询站点配置导入结果接口（DescribeZoneConfigImportResult）获取本次导入任务执行的结果。注意：导入任务 Id 仅支持查询最近 7 天的导入任务。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IncreasePlanQuotaRequest {
  /** 套餐 ID, 形如 edgeone-2unuvzjmmn2q。 */
  PlanId: string;
  /** 新增的套餐配额类型，取值有： site：站点数； precise_access_control_rule：Web 防护 - 自定义规则 - 精准匹配策略的规则配额； rate_limiting_rule：Web 防护 - 速率限制 - 精准速率限制模块的规则配额。 */
  QuotaType: string;
  /** 新增的配额个数。单次新增的配额个数上限为 100。 */
  QuotaNumber: number;
}

declare interface IncreasePlanQuotaResponse {
  /** 订单号。 */
  DealName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAccelerationDomainRequest {
  /** 加速域名所属站点ID。 */
  ZoneId: string;
  /** 加速域名名称。 */
  DomainName: string;
  /** 源站信息。 */
  OriginInfo?: OriginInfo;
  /** 回源协议，取值有：FOLLOW: 协议跟随；HTTP: HTTP协议回源；HTTPS: HTTPS协议回源。不填保持原有配置。 */
  OriginProtocol?: string;
  /** HTTP回源端口，取值为1-65535，当OriginProtocol=FOLLOW/HTTP时生效, 不填保持原有配置。 */
  HttpOriginPort?: number;
  /** HTTPS回源端口，取值为1-65535，当OriginProtocol=FOLLOW/HTTPS时生效，不填保持原有配置。 */
  HttpsOriginPort?: number;
  /** IPv6状态，取值有：follow：遵循站点IPv6配置；on：开启状态；off：关闭状态。不填保持原有配置。 */
  IPv6Status?: string;
}

declare interface ModifyAccelerationDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAccelerationDomainStatusesRequest {
  /** 加速域名所属站点ID。 */
  ZoneId: string;
  /** 要执行状态变更的加速域名列表。 */
  DomainNames: string[];
  /** 加速域名状态，取值有：online：启用；offline：停用。 */
  Status: string;
  /** 是否强制停用。当域名存在关联资源（如马甲域名、流量调度功能）时，是否强制停用该域名，取值有： true：停用该域名及所有关联资源； false：当该加速域名存在关联资源时，不允许停用。不填写，默认值为：false。 */
  Force?: boolean;
}

declare interface ModifyAccelerationDomainStatusesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAliasDomainRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 别称域名名称。 */
  AliasName: string;
  /** 目标域名名称。 */
  TargetName: string;
  /** 证书配置，取值有： none：不配置； hosting：SSL托管证书； apply：申请免费证书。不填写保持原有配置。 */
  CertType?: string;
  /** 当 CertType 取值为 hosting 时填入相应证书 ID。 */
  CertId?: string[];
}

declare interface ModifyAliasDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAliasDomainStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 别称域名状态，取值有： false：开启别称域名； true：关闭别称域名。 */
  Paused: boolean;
  /** 待修改状态的别称域名名称。如果为空，则不执行修改状态操作。 */
  AliasNames?: string[];
}

declare interface ModifyAliasDomainStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApplicationProxyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 代理 ID。 */
  ProxyId: string;
  /** 当 ProxyType=hostname 时，表示域名或子域名；当 ProxyType=instance 时，表示代理名称。 */
  ProxyName: string;
  /** 会话保持时间，取值范围：30-3600，单位：秒。不填写保持原有配置。 */
  SessionPersistTime?: number;
  /** 四层代理模式，取值有：instance：表示实例模式。不填写使用默认值instance。 */
  ProxyType?: string;
  /** Ipv6 访问配置，不填写保持原有配置。 */
  Ipv6?: Ipv6;
  /** 中国大陆加速优化配置。 不填写表示保持原有配置。 */
  AccelerateMainland?: AccelerateMainland;
}

declare interface ModifyApplicationProxyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApplicationProxyRuleRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
  /** 规则ID。 */
  RuleId: string;
  /** 源站类型，取值有：custom：手动添加；origins：源站组。 */
  OriginType: string;
  /** 端口，支持格式：80：80端口；81-90：81至90端口。 */
  Port: string[];
  /** 协议，取值有：TCP：TCP协议；UDP：UDP协议。不填保持原有值。 */
  Proto?: string;
  /** 源站信息：当 OriginType 为 custom 时，表示一个或多个源站，如`["8.8.8.8","9.9.9.9"]` 或 `OriginValue=["test.com"]`；当 OriginType 为 origins 时，要求有且仅有一个元素，表示源站组ID，如`["origin-537f5b41-162a-11ed-abaa-525400c5da15"]`。不填保持原有值。 */
  OriginValue?: string[];
  /** 传递客户端IP，取值有：TOA：TOA（仅Proto=TCP时可选）；PPV1：Proxy Protocol传递，协议版本V1（仅Proto=TCP时可选）；PPV2：Proxy Protocol传递，协议版本V2；OFF：不传递。不填保持原有值。 */
  ForwardClientIp?: string;
  /** 是否开启会话保持，取值有：true：开启；false：关闭。不填为false。 */
  SessionPersist?: boolean;
  /** 会话保持的时间，单位为秒，只有当SessionPersist为true时，该值才会生效。 */
  SessionPersistTime?: number;
  /** 源站端口，支持格式：单端口：80；端口段：81-90，81至90端口。 */
  OriginPort?: string;
  /** 规则标签。不填保持原有值。 */
  RuleTag?: string;
}

declare interface ModifyApplicationProxyRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApplicationProxyRuleStatusRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
  /** 规则ID。 */
  RuleId: string;
  /** 状态，取值有：offline: 停用；online: 启用。 */
  Status: string;
}

declare interface ModifyApplicationProxyRuleStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyApplicationProxyStatusRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 代理ID。 */
  ProxyId: string;
  /** 状态，取值有：offline: 停用；online: 启用。 */
  Status: string;
}

declare interface ModifyApplicationProxyStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyContentIdentifierRequest {
  /** 内容标识符 ID。 */
  ContentId: string;
  /** 内容标识符描述，长度限制不超过 20 个字符。 */
  Description: string;
}

declare interface ModifyContentIdentifierResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomErrorPageRequest {
  /** 自定义响应页面 ID。 */
  PageId: string;
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义响应页面名称，名称为 2 - 60 个字符。 */
  Name?: string;
  /** 自定义响应页面描述，描述内容不超过 60 个字符。 */
  Description?: string;
  /** 自定义响应页面类型，取值有：text/htmlapplication/jsonplain/texttext/xmltext/csstext/javascriptapplication/javascripttext/markdown */
  ContentType?: string;
  /** 自定义响应页面内容。内容不超过 16KB。 */
  Content?: string;
}

declare interface ModifyCustomErrorPageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyCustomGroupRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 自定义组唯一标识 ID。 */
  GroupId: string;
  /** 自定义组名称。该字段不填时则保留原值。 */
  GroupName?: string;
  /** 指定本次对 GroupItems 的更新方式。枚举值：Replace： 使用 GroupItems 全量替换原有条目列表Append： 追加 GroupItems 到组条目列表中Remove： 从原有条目列表中移除与 GroupItems 中 Content 和 ItemType 均相同的条目。若指定条目不存在，则忽略该条目默认值：Replace */
  GroupItemOperation?: string;
  /** 自定义组条目列表。该字段不填时则保留原值。 */
  GroupItems?: CustomGroupItem[];
}

declare interface ModifyCustomGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDDoSProtectionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 独立 DDoS 防护配置。 */
  DDoSProtection: DDoSProtection;
}

declare interface ModifyDDoSProtectionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDnsRecordsRequest {
  /** 站点 ID 。 */
  ZoneId: string;
  /** DNS 记录修改数据列表，一次最多修改100条。 */
  DnsRecords?: DnsRecord[];
}

declare interface ModifyDnsRecordsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDnsRecordsStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 待启用的 DNS 记录 ID 列表，上限：200。注意：同个 DNS 记录 ID 不能同时存在于 RecordsToEnable 和 RecordsToDisable。 */
  RecordsToEnable?: string[];
  /** 待停用的 DNS 记录 ID 列表，上限：200。注意：同个 DNS 记录 ID 不能同时存在于 RecordsToEnable 和 RecordsToDisable。 */
  RecordsToDisable?: string[];
}

declare interface ModifyDnsRecordsStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyEdgeKVNamespaceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 命名空间名称。 */
  Namespace: string;
  /** 命名空间描述。用于说明命名空间的用途或业务含义。最大支持 256 个字符。 */
  Remark?: string;
}

declare interface ModifyEdgeKVNamespaceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFunctionComponentBindingsRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 操作类型，取值有：bind：绑定组件；bind-override：绑定组件。若绑定已存在则为重绑定行为，否则为绑定行为；unbind：解绑组件；rebind：重置绑定关系。清空所有现有绑定，并设置为传入的绑定列表。若传入空列表，则清空所有绑定。 */
  Operation: string;
  /** 操作的函数组件绑定列表。当 Operation 为 rebind 且传入空列表时，表示清空所有绑定。 */
  FunctionComponentBindings: FunctionComponentBinding[];
}

declare interface ModifyFunctionComponentBindingsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFunctionReplicaRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 需要修改的边缘函数副本名称。 */
  ReplicaName: string;
  /** 边缘函数副本内容，当前仅支持 JavaScript 代码，最大支持 5MB。 */
  Content?: string;
  /** 边缘函数副本描述。最大支持 50 个字符。 */
  Remark?: string;
}

declare interface ModifyFunctionReplicaResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFunctionRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 函数 ID。 */
  FunctionId: string;
  /** 函数描述，最大支持 60 个字符，不填写保持原有配置。 */
  Remark?: string;
  /** 函数内容，当前仅支持 JavaScript 代码，最大支持 5MB 大小，不填写保持原有配置。 */
  Content?: string;
}

declare interface ModifyFunctionResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFunctionRulePriorityRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则 ID 列表，必须填入调整优先级后的所有规则 ID，多条规则执行顺序依次从上往下，不填写保持原优先级顺序。 */
  RuleIds: string[];
}

declare interface ModifyFunctionRulePriorityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyFunctionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则 ID。您可以先通过 DescribeFunctionRules 接口来获取需要修改的规则的 RuleId，然后传入修改后的规则内容，原规则内容会被覆盖式更新。 */
  RuleId: string;
  /** 规则条件列表，相同触发规则的不同条件匹配项之间为或关系，不填写保持原有配置。 */
  FunctionRuleConditions?: FunctionRuleCondition[];
  /** 函数选择配置类型： direct：直接指定执行函数； weight：基于权重比选择函数； region：基于客户端 IP 的国家/地区选择函数。不填时默认为 direct 。 */
  TriggerType?: string;
  /** 指定执行的函数 ID。当 TriggerType 为 direct 或 TriggerType 不填时生效。 */
  FunctionId?: string;
  /** 基于客户端 IP 国家/地区的函数选择配置，当 TriggerType 为 region 时生效且 RegionMappingSelections 必填。RegionMappingSelections 中必须包含一项 Regions 为 Default 的配置，同时还需至少配置一项其他具体的 Region。 */
  RegionMappingSelections?: FunctionRegionSelection[];
  /** 基于权重的函数选择配置，当 TriggerType 为 weight 时生效且 WeightedSelections 必填。WeightedSelections 中的所有权重之和需要为100。 */
  WeightedSelections?: FunctionWeightedSelection[];
  /** 规则描述，最大支持 60 个字符，不填写保持原有配置。 */
  Remark?: string;
}

declare interface ModifyFunctionRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyHostsCertificateRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 需要修改证书配置的加速域名。 */
  Hosts: string[];
  /** 配置服务端证书的模式，取值有：disable：不配置服务端证书；eofreecert：通过自动验证申请免费证书并部署。验证方式详见：[申请免费证书支持的验证方式](https://cloud.tencent.com/document/product/1552/90437)- 在 NS 或者 DNSPod 托管接入模式下，仅支持自动验证的方式申请免费证书。- 当免费证书申请失败时会导致证书部署失败，您可以通过检查免费证书申请结果接口获取申请失败原因。eofreecert_manual：部署 DNS 委派验证或者文件验证申请的免费证书。在部署免费证书前，您需要触发申请免费证书接口申请免费证书。在免费证书申请成功后，你可以通过该枚举值对免费证书进行部署；注意：在对免费证书部署时，需要保证当前已存在申请成功的免费证书。您可以通过检查免费证书申请结果接口检查当前是否已存在申请成功的免费证书。sslcert：配置 SSL 托管服务端证书。 */
  Mode?: string;
  /** SSL 证书配置，本参数仅在 mode 为 sslcert 时生效，传入对应证书的 CertId 即可。您可以前往 [SSL 证书列表](https://console.cloud.tencent.com/ssl) 查看 CertId。 */
  ServerCertInfo?: ServerCertInfo[];
  /** 托管类型，取值有：none：不托管EO；apply：托管EO不填，默认取值为none。 */
  ApplyType?: string;
  /** 在边缘双向认证场景下，该字段为客户端的 CA 证书，部署在 EO 节点内，用于客户端对 EO 节点进行认证。默认关闭，不填写表示保持原有配置。 */
  ClientCertInfo?: MutualTLS;
  /** 用于分别开启/关闭回源双向认证和源站证书校验。默认关闭，不填写表示保持原有配置。回源双向认证配置当前为白名单内侧中，如需使用，请[联系我们](https://cloud.tencent.com/online-service)。 */
  UpstreamCertInfo?: UpstreamCertInfo;
}

declare interface ModifyHostsCertificateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyInferenceServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 模型服务监听端口。取值范围：[1024, 9999] */
  ListenPort?: number;
  /** 推理服务的请求路径列表。最多支持 20 个路径。 */
  RequestPaths?: string[];
  /** 推理服务的容器配置。当前仅支持设置 1 个容器。 */
  Containers?: InferenceContainerConfigForModify[];
  /** 推理服务的资源配置。 */
  ResourceConfig?: InferenceResourceConfigForModify;
  /** 推理服务亲和性配置 */
  AffinityConfig?: InferenceAffinityConfig;
  /** 描述信息。长度限制不超过 60 个字符。 */
  Description?: string;
}

declare interface ModifyInferenceServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL4ProxyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 应用 ID。 */
  ProxyId: string;
  /** 是否开启 IPv6 访问。 不填该参数时，表示不修改该配置。该配置仅在部分加速区域和安全防护配置下支持开启，详情请参考 [新建四层代理实例](https://cloud.tencent.com/document/product/1552/90025) 。取值为：on：开启； off：关闭。 */
  Ipv6?: string;
  /** 是否开启中国大陆网络优化。不填该参数时，表示不修改该配置。该配置仅在部分加速区域和安全防护配置下支持开启，详情请参考 [新建四层代理实例](https://cloud.tencent.com/document/product/1552/90025) 。取值为：on：开启； off：关闭。 */
  AccelerateMainland?: string;
}

declare interface ModifyL4ProxyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL4ProxyRulesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 转发规则列表。单次最多支持 200 条转发规则。注意：L4ProxyRule 在此处使用时，RuleId 为必填字段；Protocol、PortRange、OriginType、OriginValue、OriginPortRange、ClientIPPassThroughMode、SessionPersist、SessionPersistTime、RuleTag 均为选填字段，不填写表示不修改；Status 请勿填写。 */
  L4ProxyRules: L4ProxyRule[];
}

declare interface ModifyL4ProxyRulesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL4ProxyRulesStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 转发规则 ID 列表。单次最多支持 200 条转发规则。 */
  RuleIds: string[];
  /** 转发规则状态，取值有：online：启用；offline：停用。 */
  Status: string;
}

declare interface ModifyL4ProxyRulesStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL4ProxyStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 四层代理实例 ID。 */
  ProxyId: string;
  /** 四层代理实例状态，取值有：online：启用；offline：停用。 */
  Status: string;
}

declare interface ModifyL4ProxyStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL7AccRulePriorityRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 站点 ID 下完整的规则 ID 列表，规则 ID 列表可以通过 [查询七层加速规则](https://cloud.tencent.com/document/product/1552/115820) 获取，最终优先级顺序将调整成规则 ID 列表的顺序，从前往后依次执行。 */
  RuleIds: string[];
}

declare interface ModifyL7AccRulePriorityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL7AccRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 需要修改的规则。您可以先通过 DescribeL7AccRules 接口来获取需要修改的规则的 Ruleid，然后传入修改后的规则内容，原规则内容会被覆盖式更新。 */
  Rule: RuleEngineItem;
}

declare interface ModifyL7AccRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyL7AccSettingRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 站点加速全局配置，该参数中的配置会对站点下的所有域名生效。您只需直接修改所需的配置，未传入的其他配置将保持原有状态。 */
  ZoneConfig: ZoneConfig;
}

declare interface ModifyL7AccSettingResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLoadBalancerRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 负载均衡实例 ID。 */
  InstanceId: string;
  /** 实例名称，可输入 1-200 个字符，允许字符为 a-z，A-Z，0-9，_，-。不填写表示维持原有配置。 */
  Name?: string;
  /** 源站组列表及其对应的容灾调度优先级。详情请参考 [快速创建负载均衡实例](https://cloud.tencent.com/document/product/1552/104223) 中的示例场景。不填写表示维持原有配置。 */
  OriginGroups?: OriginGroupInLoadBalancer[];
  /** 健康检查策略。详情请参考 [健康检查策略介绍](https://cloud.tencent.com/document/product/1552/104228)。不填写表示维持原有配置。 */
  HealthChecker?: HealthChecker;
  /** 源站组间的流量调度策略，取值有：Pritory：按优先级顺序进行故障转移 。不填写表示维持原有配置。 */
  SteeringPolicy?: string;
  /** 实际访问某源站失败时的请求重试策略，详情请参考 [请求重试策略介绍](https://cloud.tencent.com/document/product/1552/104227)，取值有：OtherOriginGroup：单次请求失败后，请求优先重试下一优先级源站组；OtherRecordInOriginGroup：单次请求失败后，请求优先重试同源站组内的其他源站。不填写表示维持原有配置。 */
  FailoverPolicy?: string;
}

declare interface ModifyLoadBalancerResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLogStoreRequest {
  /** 待修改的日志库所属站点 ID。 */
  ZoneId: string;
  /** 待修改的日志库 ID 。 */
  LogStoreId: string;
  /** 日志库内日志留存时长，单位：天。可选值：31 ；183 ；365 。注意：修改日志存储时长后，已有日志与新增日志将统一按照修改后存储时长淘汰，预计 24 小时左右生效。上一次修改生效前不可再次修改，请谨慎修改。 */
  RetentionDays?: number;
}

declare interface ModifyLogStoreResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyMultiPathGatewayLineRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 多通道安全加速网关 ID 。 */
  GatewayId: string;
  /** 线路 ID ， 取值有: line-1： EdgeOne 四层代理线路，支持修改实例和规则，不支持删除； line-2 及以上：EdgeOne 四层代理线路或者自定义线路，支持修改、删除实例和规则。 */
  LineId: string;
  /** 线路类型，取值有： proxy ：EdgeOne 四层代理线路，支持修改实例和规则，不支持删除； custom ：自定义线路，支持编辑、删除实例和规则。 */
  LineType?: string;
  /** 线路地址，格式为 host:port，直连线路（ LineType 取值为 direct ）不允许修改，其余类型支持修改。 */
  LineAddress?: string;
  /** 四层代理实例 ID ，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）可传入，进行修改。 */
  ProxyId?: string;
  /** 转发规则 ID ，当线路类型 LineType 取值为 proxy（EdgeOne 四层代理）可传入，进行修改。 */
  RuleId?: string;
}

declare interface ModifyMultiPathGatewayLineResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyMultiPathGatewayRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 网关 ID。 */
  GatewayId: string;
  /** 网关名称，16 个字符以内，可用字符（a-z,A-Z,0-9,-,_）。 */
  GatewayName?: string;
  /** 网关地址，GatewayType 取值为 private（自有网关）可填入进行修改，使用该地址时，请确保该地址已录入腾讯云多通道安全加速网关系统。如未录入，需要在本接口调用前通过工单或者联系架构师把网关 IP 地址提前录入腾讯云多通道安全加速网关系统。 */
  GatewayIP?: string;
  /** 网关端口，范围 1～65535（除去 8888 ），只支持修改 GatewayType 取值为 private 的自有网关。 */
  GatewayPort?: number;
}

declare interface ModifyMultiPathGatewayResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyMultiPathGatewaySecretKeyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 多通道安全加速网关接入密钥，base64 字符串，编码前字符串长度为 32-48 个字符。 */
  SecretKey: string;
}

declare interface ModifyMultiPathGatewaySecretKeyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyMultiPathGatewayStatusRequest {
  /** 网关 ID。 */
  GatewayId: string;
  /** 站点 ID。 */
  ZoneId: string;
  /** 修改网关的启用停用状态，取值有： offline：停用； online：启用。 */
  GatewayStatus?: string;
}

declare interface ModifyMultiPathGatewayStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOriginACLRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 七层加速域名源站防护模式，默认值: specific。all：自动纳入防护模式，站点内所有七层加速域名将自动加入到源站防护列表中，包含后续新增的七层加速域名；specific：指定加入防护模式，需要人工指定期望加入到源站防护的七层加速域名（通过 L7Hosts 参数指定），未指定的资源不会加入到源站防护列表中，后续的防护资源调整可通过 ModifyOriginACL 接口进行。注意：取值为 all 时，L7Hosts 请保留为空；当站点下七层加速域名数量超过 200 时，请先通过 specific 模式启用，剩余资源通过 ModifyOriginACL 接口启用后，再通过 ModifyOriginACL 接口切换为 all。 */
  L7EnableMode?: string;
  /** 四层代理实例源站防护模式，默认值: specific。all：自动纳入防护模式，站点内所有四层代理实例将自动加入到源站防护列表中，包含后续新增的四层代理实例资源；specific：指定加入防护模式，需要人工指定期望加入到源站防护的四层代理实例（通过 L4ProxyIds 参数指定），未指定的资源不会加入到源站防护列表中，后续的防护资源调整可通过 ModifyOriginACL 接口进行。注意：取值为 all 时，L4ProxyIds 请保留为空；当站点下四层代理实例数量超过 100 时，请先通过 specific 模式启用，剩余资源通过 ModifyOriginACL 接口启用后，再通过 ModifyOriginACL 接口切换为 all。 */
  L4EnableMode?: string;
  /** 需要启用/关闭特定回源 IP 网段回源的实例。注意：本参数仅适用于 指定加入防护模式 下的资源调整；当对应层级的源站防护模式为 all 时，该类型的资源列表由系统自动维护，本参数中请勿包含该类型的资源，如需手动调整，请先通过 L7EnableMode/L4EnableMode 将对应层级切换为 specific。 */
  OriginACLEntities?: OriginACLEntity[];
  /** 源站防护回源ACL控制域，不填则默认不变；控制域信息可以通过DescribeAvailableOriginACLFamily接口查询获得。具体取值说明如下：gaz：标准全球可用区控制域；mlc：标准中国大陆可用区控制域；emc：标准全球(不含中国大陆)可用区控制域；plat-gaz：精简全球可用区控制域；plat-mlc：精简中国大陆可用区控制域；plat-emc：精简全球(不含中国大陆)可用区控制域； */
  OriginACLFamily?: string;
}

declare interface ModifyOriginACLResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyOriginGroupRequest {
  /** 站点 ID */
  ZoneId: string;
  /** 源站组 ID，此参数必填。 */
  GroupId: string;
  /** 源站组名称，不填保持原有配置，可输入1 - 200个字符，允许的字符为 a - z, A - Z, 0 - 9, _, - 。 */
  Name?: string;
  /** 源站组类型，取值有：GENERAL：通用型源站组，仅支持添加 IP/域名 源站，可以被域名服务、规则引擎、四层代理、通用型负载均衡引用；HTTP： HTTP专用型源站组，支持添加 IP/域名、对象存储源站，无法被四层代理引用。不填保持原有配置。 */
  Type?: string;
  /** 源站记录信息，不填保持原有配置。 */
  Records?: OriginRecord[];
  /** 回源 Host Header，仅 Type = HTTP 时生效， 不填或者填空表示不配置回源Host，规则引擎修改 Host Header 配置优先级高于源站组的 Host Header。 */
  HostHeader?: string;
}

declare interface ModifyOriginGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPlanRequest {
  /** 套餐 ID，形如 edgeone-2unuvzjmmn2q。 */
  PlanId: string;
  /** 预付费套餐自动续费配置。若开启了自动续费，则会在套餐到期前一天自动续费，仅支持个人版，基础版，标准版套餐。不填写表示保持原有配置。 */
  RenewFlag?: RenewFlag;
}

declare interface ModifyPlanResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPrefetchOriginLimitRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 加速域名。 */
  DomainName: string;
  /** 回源限速限制的加速区域。预热时，该加速区域将会受到配置的Bandwidth值限制。取值有：Overseas：全球可用区（不含中国大陆）；MainlandChina：中国大陆可用区。 */
  Area: string;
  /** 回源限速带宽。预热时回到源站的带宽上限值，取值范围 100 - 100,000，单位 Mbps。 */
  Bandwidth: number;
  /** 回源限速限制控制开关。用于启用/删除本条回源限速限制，取值有：on：启用限制；off：删除限制。 */
  Enabled: string;
}

declare interface ModifyPrefetchOriginLimitResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRealtimeLogDeliveryTaskRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 实时日志投递任务 ID。 */
  TaskId: string;
  /** 实时日志投递任务的名称，格式为数字、英文、-和_组合，最多 200 个字符。不填保持原有配置。 */
  TaskName?: string;
  /** 实时日志投递任务的状态，取值有：enabled: 启用；disabled: 停用。不填保持原有配置。 */
  DeliveryStatus?: string;
  /** 实时日志投递任务对应的实体（七层域名或者四层代理实例）列表。取值示例如下：七层域名：domain.example.com；四层代理实例：sid-2s69eb5wcms7。不填保持原有配置。取值参考：DescribeApplicationProxies */
  EntityList?: string[];
  /** 投递的预设字段列表。不填保持原有配置。取值参考：DescribeLogFields */
  Fields?: string[];
  /** 投递的自定义字段列表，支持在 HTTP 请求头、响应头、Cookie、请求正文中提取指定内容。自定义字段名称不能重复，仅七层访问日志（LogType= l7-access-logs 或 domain）支持添加自定义字段。允许配置的自定义字段个数有配额限制，如遇配额不足请 [联系我们](https://cloud.tencent.com/online-service?from=sales&amp;source=PRESALE)。 */
  CustomFields?: CustomField[];
  /** 投递的自定义表达式字段列表，可以通过自定义日志推送字段名称和取值表达式，实现个性化的实时日志内容推送，使用详情见 [自定义日志字段表达式](https://cloud.tencent.com/document/product/1552/105794)。仅七层访问日志（LogType= l7-access-logs 或 domain）支持添加自定义字段。允许配置的自定义字段个数有配额限制，如遇配额不足请 [联系我们](https://cloud.tencent.com/online-service?from=sales&amp;source=PRESALE) 。**注意**：若 CustomExpressionFields 中存在命名 与 Fields 和 CustomFields 中同名的字段，以 CustomExpressionFields 中的取值为准。 */
  CustomExpressionFields?: CustomExpressionField[];
  /** 日志投递的过滤条件。不填表示投递全量日志。 */
  DeliveryConditions?: DeliveryCondition[];
  /** 采样比例，采用千分制，取值范围为1-1000，例如：填写 605 表示采样比例为 60.5%。不填保持原有配置。 */
  Sample?: number;
  /** 日志投递的输出格式，使用详情见 自定义日志输出格式。不填表示为默认格式，默认格式逻辑如下：当 TaskType 取值为 custom_endpoint 时，默认格式为多个 JSON 对象组成的数组，每个 JSON 对象为一条日志；当 TaskType 取值为 s3 时，默认格式为 JSON Lines；特别地，当 TaskType 取值为 cls 或 log_analysis 时，LogFormat.FormatType 的值只能为 json，且 LogFormat 中其他参数将被忽略，建议不传 LogFormat。 */
  LogFormat?: LogFormat;
  /** 自定义 HTTP 服务的配置信息，不填保持原有配置。 */
  CustomEndpoint?: CustomEndpoint;
  /** S3 兼容（兼容 SigV4 鉴权算法）的对象存储的配置信息，不填保持原有配置。 */
  S3?: S3;
  /** AWS S3 对象存储的配置信息，不填保持原有配置。 */
  AWSS3?: AWSS3;
}

declare interface ModifyRealtimeLogDeliveryTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 规则名称，字符串名称长度 1~255。 */
  RuleName: string;
  /** 规则内容。 */
  Rules: Rule[];
  /** 规则 ID。 */
  RuleId: string;
  /** 规则状态，取值有： enable: 启用； disable: 未启用。 */
  Status: string;
  /** 规则标签。 */
  Tags?: string[];
}

declare interface ModifyRuleResponse {
  /** 规则 ID。 */
  RuleId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityAPIResourceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** API 资源列表。 */
  APIResources?: APIResource[];
}

declare interface ModifySecurityAPIResourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityAPIServiceRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** API 服务列表。 */
  APIServices?: APIService[];
}

declare interface ModifySecurityAPIServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityClientAttesterRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 认证选项列表。 */
  ClientAttesters?: ClientAttester[];
}

declare interface ModifySecurityClientAttesterResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityIPGroupRequest {
  /** 站点 Id。 */
  ZoneId: string;
  /** IP 组配置。 */
  IPGroup: IPGroup;
  /** 操作类型，取值有： append: 向 IPGroup 中添加新的 IP 地址或设置定时过期时间； remove: 从 IPGroup 中删除指定的 IP 地址或其定时过期时间； update: 完全替换 IPGroup 中 Content 或 ExpireInfo 的内容，并且可以修改 IPGroup 的名称。 使用 append 操作时注意： 为 IP 或网段添加定时过期时间时，必须晚于当前时间。如果该 IP 或网段在组中不存在，必须同时在 Content 参数中添加该 IP 或网段。若该 IP 或网段已存在过期时间，则新时间将覆盖原有时间。 使用 remove 操作时注意： 删除 IP 或网段时，相关的未过期的定时过期时间也会被删除； 删除定时过期时间时，仅能删除当前未过期的时间。 使用 update 操作时注意： 替换 Content 内容时，不在 Content 中的 IP 或网段的未过期时间会被删除； 替换 IPExpireInfo 内容时，IPExpireInfo 中的 IP 或网段必须在 Content 中或在 IP 组中存在。 */
  Mode: string;
}

declare interface ModifySecurityIPGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityJSInjectionRuleRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** JavaScript 注入规则列表。 */
  JSInjectionRules?: JSInjectionRule[];
}

declare interface ModifySecurityJSInjectionRuleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySecurityPolicyRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 安全策略配置。当 SecurityPolicy 参数中的 ExceptionRules 被设置时，SecurityConfig 参数中的 ExceptConfig 将被忽略；当 SecurityPolicy 参数中的 CustomRules 被设置时，SecurityConfig 参数中的 AclConfig、 IpTableConfig 将被忽略；当 SecurityPolicy 参数中的 HttpDDoSProtection 和 RateLimitingRules 被设置时，SecurityConfig 参数中的 RateLimitConfig 将被忽略；当 SecurityPolicy 参数中的 ManagedRule 被设置时，SecurityConfig 参数中的 WafConfig 将被忽略；当 SecurityPolicy 参数中的 BotManagement 被设置时，SecurityConfig 参数中的 BotConfig 将被忽略；对于例外规则、自定义规则、速率限制、托管规则以及 Bot 管理策略配置建议使用 SecurityPolicy 参数进行设置。 */
  SecurityConfig: SecurityConfig;
  /** 安全策略配置。对 Web 例外规则、防护自定义策略、速率规则、托管规则和 Bot 管理配置建议使用，支持表达式语法对安全策略进行配置。 */
  SecurityPolicy?: SecurityPolicy;
  /** 安全策略类型，可使用以下参数值： ZoneDefaultPolicy：用于指定站点级策略；Template：用于指定策略模板，需要同时指定 TemplateId 参数；Host：用于指定域名级策略（注意：当使用域名来指定域名服务策略时，仅支持已经应用了域名级策略的域名服务或者策略模板）。 */
  Entity?: string;
  /** 指定域名。当 Entity 参数值为 Host 时，使用本参数指定的域名级策略，例如：使用 www.example.com ，配置该域名的域名级策略。 */
  Host?: string;
  /** 指定策略模板 ID。当 Entity 参数值为 Template 时，使用本参数指定策略模板的 ID。 */
  TemplateId?: string;
}

declare interface ModifySecurityPolicyResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySharedCNAMERequest {
  /** 共享 CNAME 所属站点 ID。 */
  ZoneId: string;
  /** 共享 CNAME。 */
  SharedCNAME: string;
  /** 请输入调整后的描述。 */
  Description?: string;
  /** 设置IP SSL 类型的共享CNAME 的 IP SSL 信息。 */
  IPSSLSetting?: IPSSLSetting;
}

declare interface ModifySharedCNAMEResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWebSecurityTemplateRequest {
  /** 站点 ID。需要传入目标策略模板在访问权限上归属的站点，可使用 DescribeWebSecurityTemplates 接口查询策略模板归属的站点。 */
  ZoneId: string;
  /** 策略模板 ID。 */
  TemplateId: string;
  /** 修改后的策略模板名称。由中文、英文、数字和下划线组成，不能以下划线开头，且长度不能超过32个字符。字段为空时则不修改。 */
  TemplateName?: string;
  /** 安全策略模板配置内容。值为空时不修改；没有传入的子模块结构不会被修改。目前支持 Web 防护模块中的例外规则、自定义规则、速率限制规则和托管规则配置，通过表达式语法对安全策略进行配置。 Bot 管理规则配置暂不支持，正在开发中。特别说明：当入参某个子模块结构时，请确保携带所有需要保留的规则内容，未传入规则内容视为删除。 */
  SecurityPolicy?: SecurityPolicy;
}

declare interface ModifyWebSecurityTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneCustomVariablesRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 站点级自定义变量列表。CustomVariable.Name 需要使用 user.zone. 作为前缀。变量按照数组顺序依次初始化，InitialValue 仅支持引用位于当前变量之前的变量，不支持引用当前变量自身或位于当前变量之后的变量。 */
  CustomVariables?: CustomVariable[];
  /** 站点级自定义变量运算规则。运算中支持引用已定义的站点级自定义变量。此列表当前只支持填写一项规则，多填无效。 */
  CustomVariableOperations?: CustomVariableOperation[];
}

declare interface ModifyZoneCustomVariablesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 站点接入方式，取值有：full：NS 接入；partial：CNAME 接入，如果站点当前是无域名接入，仅支持切换到 CNAME 接入；dnsPodAccess：DNSPod 托管接入，该接入模式要求您的域名已托管在 DNSPod 内。不填写保持原有配置。 */
  Type?: string;
  /** 自定义站点信息，以替代系统默认分配的名称服务器。不填写保持原有配置。当站点是无域名接入方式时不允许传此参数。 */
  VanityNameServers?: VanityNameServers;
  /** 同名站点标识。限制输入数字、英文、"." 、"-" 和 "_"，长度 200 个字符以内。 */
  AliasZoneName?: string;
  /** 站点接入地域，取值有： global：全球； mainland：中国大陆； overseas：境外区域。当站点是无域名接入方式时，不允许传此参数。 */
  Area?: string;
  /** 站点名称。仅当站点由无域名接入方式切换到CNAME接入方式的场景下有效。 */
  ZoneName?: string;
}

declare interface ModifyZoneResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneSettingRequest {
  /** 待变更的站点 ID。 */
  ZoneId: string;
  /** 缓存过期时间配置。不填写表示保持原有配置。 */
  CacheConfig?: CacheConfig;
  /** 节点缓存键配置。不填写表示保持原有配置。 */
  CacheKey?: CacheKey;
  /** 浏览器缓存配置。不填写表示保持原有配置。 */
  MaxAge?: MaxAge;
  /** 离线缓存配置。不填写表示保持原有配置。 */
  OfflineCache?: OfflineCache;
  /** Quic 访问配置。不填写表示保持原有配置。 */
  Quic?: Quic;
  /** Post 请求传输配置。不填写表示保持原有配置。 */
  PostMaxSize?: PostMaxSize;
  /** 智能压缩配置。不填写表示保持原有配置。 */
  Compression?: Compression;
  /** Http2 回源配置。不填写表示保持原有配置。 */
  UpstreamHttp2?: UpstreamHttp2;
  /** 访问协议强制 Https 跳转配置。不填写表示保持原有配置。 */
  ForceRedirect?: ForceRedirect;
  /** Https 加速配置。不填写表示保持原有配置。 */
  Https?: Https;
  /** 源站配置。不填写表示保持原有配置。 */
  Origin?: Origin;
  /** 智能加速配置。不填写表示保持原有配置。 */
  SmartRouting?: SmartRouting;
  /** WebSocket 配置。不填写表示保持原有配置。 */
  WebSocket?: WebSocket;
  /** 客户端 IP 回源请求头配置。不填写表示保持原有配置。 */
  ClientIpHeader?: ClientIpHeader;
  /** 缓存预刷新配置。不填写表示保持原有配置。 */
  CachePrefresh?: CachePrefresh;
  /** Ipv6 访问配置。不填写表示保持原有配置。 */
  Ipv6?: Ipv6;
  /** 回源时是否携带客户端 IP 所属地域信息的配置。不填写表示保持原有配置。 */
  ClientIpCountry?: ClientIpCountry;
  /** Grpc 协议支持配置。不填写表示保持原有配置。 */
  Grpc?: Grpc;
  /** 网络错误日志记录配置。不填写表示保持原有配置。 */
  NetworkErrorLogging?: NetworkErrorLogging;
  /** 图片优化配置。不填写表示关闭。 */
  ImageOptimize?: ImageOptimize;
  /** 标准 Debug 配置。 */
  StandardDebug?: StandardDebug;
  /** 视频即时处理配置。不填写表示保持原有配置。 */
  JITVideoProcess?: JITVideoProcess;
}

declare interface ModifyZoneSettingResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneStatusRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 站点状态，取值有： false：开启站点； true：关闭站点。 */
  Paused: boolean;
}

declare interface ModifyZoneStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyZoneWorkModeRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 版本管理配置组工作模式。站点各配置模块可按照配置组维度开启「版本管理模式」或「即时生效模式」，详情请参考 [版本管理](https://cloud.tencent.com/document/product/1552/113690)。 */
  WorkModeInfos?: ConfigGroupWorkModeInfo[];
}

declare interface ModifyZoneWorkModeResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OperateInferenceDomainRequest {
  /** 站点 ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 推理服务域名。 */
  Domain: string;
  /** 操作类型。枚举值：Resume： 启用域名；Stop： 停用域名；Delete： 删除域名。 */
  Operation: string;
}

declare interface OperateInferenceDomainResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface OperateInferenceServiceRequest {
  /** 站点ID。 */
  ZoneId: string;
  /** 推理服务 ID。 */
  ServiceId: string;
  /** 操作类型，包含以下几种：Stop：停止；Resume：启动；Delete：删除。 */
  Operation: string;
}

declare interface OperateInferenceServiceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RefreshMultiPathGatewaySecretKeyRequest {
  /** 站点 ID。 */
  ZoneId: string;
}

declare interface RefreshMultiPathGatewaySecretKeyResponse {
  /** 多通道安全加速网关接入密钥。 */
  SecretKey?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RenewPlanRequest {
  /** 套餐 ID，形如 edgeone-2unuvzjmmn2q。 */
  PlanId: string;
  /** 续费套餐的时长，单位：月，取值有：1，2，3，4，5，6，7，8，9，10，11，12，24，36。 */
  Period: number;
  /** 是否自动使用代金券，取值有： true：是； false：否。不填写使用默认值 false。 */
  AutoUseVoucher?: string;
}

declare interface RenewPlanResponse {
  /** 订单号。 */
  DealName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpgradePlanRequest {
  /** 套餐 ID，形如 edgeone-2unuvzjmmn2q。 */
  PlanId: string;
  /** 需要升级到的目标套餐版本，取值有： basic：基础版套餐； standard：标准版套餐。 */
  PlanType: string;
  /** 是否自动使用代金券，取值有： true：是； false：否。不填写使用默认值 false。 */
  AutoUseVoucher?: string;
}

declare interface UpgradePlanResponse {
  /** 订单号。 */
  DealName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyOwnershipRequest {
  /** 站点域名或者站点下的加速域名。 */
  Domain: string;
}

declare interface VerifyOwnershipResponse {
  /** 归属权验证结果。success：验证成功；fail：验证失败。 */
  Status?: string;
  /** 当验证结果为不通过时，该字段会返回原因，协助您排查问题。 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare namespace V20220106 {
  type VersionHeader = { headers: { 'X-TC-Version': '2022-01-06' } }

  /** 失败原因 */
  interface FailReason {
    /** 失败原因 */
    Reason: string;
    /** 处理失败的资源列表。该列表元素来源于输入参数中的Targets，因此格式和入参中的Targets保持一致 */
    Targets: string[];
  }

  /** 刷新预热附带的头部信息 */
  interface Header {
    /** HTTP头部 */
    Name: string;
    /** HTTP头部值 */
    Value: string;
  }

  /** 计费资源 */
  interface Resource {
    /** 资源 ID。 */
    Id: string;
    /** 付费模式，取值有：0：后付费。 */
    PayMode: number;
    /** 创建时间。 */
    CreateTime: string;
    /** 生效时间。 */
    EnableTime: string;
    /** 失效时间。 */
    ExpireTime: string;
    /** 套餐状态，取值有：normal：正常；isolated：隔离；destroyed：销毁。 */
    Status: string;
    /** 询价参数。 */
    Sv: Sv[];
    /** 是否自动续费，取值有：0：默认状态；1：自动续费；2：不自动续费。 */
    AutoRenewFlag: number;
    /** 套餐关联资源 ID。 */
    PlanId: string;
    /** 地域，取值有：mainland：国内；overseas：海外。 */
    Area: string;
  }

  /** 询价参数 */
  interface Sv {
    /** 询价参数键。 */
    Key: string;
    /** 询价参数值。 */
    Value: string;
  }

  /** 标签配置 */
  interface Tag {
    /** 标签键 */
    TagKey: string | null;
    /** 标签值 */
    TagValue: string | null;
  }

  /** 内容管理任务结果 */
  interface Task {
    /** 任务ID */
    JobId: string;
    /** 状态 */
    Status: string;
    /** 资源 */
    Target: string;
    /** 任务类型 */
    Type: string;
    /** 任务创建时间 */
    CreateTime: string;
    /** 任务完成时间 */
    UpdateTime: string;
  }

  /** 站点信息 */
  interface Zone {
    /** 站点ID。 */
    Id: string;
    /** 站点名称。 */
    Name: string;
    /** 站点当前使用的 NS 列表。 */
    OriginalNameServers: string[];
    /** 腾讯云分配的 NS 列表。 */
    NameServers: string[];
    /** 站点状态，取值有： active：NS 已切换； pending：NS 未切换； moved：NS 已切走； deactivated：被封禁。 */
    Status: string;
    /** 站点接入方式，取值有 full：NS 接入； partial：CNAME 接入。 */
    Type: string;
    /** 站点是否关闭。 */
    Paused: boolean;
    /** 是否开启cname加速，取值有： enabled：开启； disabled：关闭。 */
    CnameSpeedUp: string;
    /** cname 接入状态，取值有： finished：站点已验证； pending：站点验证中。 */
    CnameStatus: string;
    /** 资源标签列表。 */
    Tags: Tag[];
    /** 计费资源列表。 */
    Resources: Resource[];
    /** 站点创建时间。 */
    CreatedOn: string;
    /** 站点修改时间。 */
    ModifiedOn: string;
    /** 站点接入地域，取值为： global：全球； mainland：中国大陆； overseas：境外区域。 */
    Area: string;
  }

  /** 站点查询过滤条件 */
  interface ZoneFilter {
    /** 过滤字段名，支持的列表如下： name：站点名； status：站点状态； tagKey：标签键； tagValue: 标签值。 */
    Name: string;
    /** 过滤字段值。 */
    Values: string[];
    /** 是否启用模糊查询，仅支持过滤字段名为name。模糊查询时，Values长度最大为1。默认为false。 */
    Fuzzy?: boolean;
  }

  interface CreatePrefetchTaskRequest {
    /** Zone ID */
    ZoneId: string;
    /** 要预热的资源列表，每个元素格式类似如下:http://www.example.com/example.txt */
    Targets?: string[];
    /** 是否对url进行encode若内容含有非 ASCII 字符集的字符，请开启此开关，编码转换（编码规则遵循 RFC3986） */
    EncodeUrl?: boolean;
    /** 附带的http头部信息 */
    Headers?: Header[];
  }

  interface CreatePrefetchTaskResponse {
    /** 任务ID */
    JobId: string;
    /** 失败的任务列表 */
    FailedList: FailReason[] | null;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface CreatePurgeTaskRequest {
    /** Zone ID */
    ZoneId: string;
    /** 类型，当前支持的类型：- purge_url：URL- purge_prefix：前缀- purge_host：Hostname- purge_all：全部缓存 */
    Type: string;
    /** 要刷新的资源列表，每个元素格式依据Type而定1) Type = purge_host 时形如：www.example.com 或 foo.bar.example.com2) Type = purge_prefix 时形如：http://www.example.com/example3) Type = purge_url 时形如：https://www.example.com/example.jpg4）Type = purge_all 时Targets可为空，不需要填写 */
    Targets?: string[];
    /** 若有编码转换，仅清除编码转换后匹配的资源若内容含有非 ASCII 字符集的字符，请开启此开关，编码转换（编码规则遵循 RFC3986） */
    EncodeUrl?: boolean;
  }

  interface CreatePurgeTaskResponse {
    /** 任务ID */
    JobId: string;
    /** 失败的任务列表及原因 */
    FailedList: FailReason[] | null;
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribePrefetchTasksRequest {
    /** 任务ID */
    JobId?: string;
    /** 查询起始时间 */
    StartTime?: string;
    /** 查询结束时间 */
    EndTime?: string;
    /** 查询起始偏移量 */
    Offset?: number;
    /** 查询最大返回的结果条数 */
    Limit?: number;
    /** 查询的状态允许的值为：processing、success、failed、timeout、invalid */
    Statuses?: string[];
    /** zone id */
    ZoneId?: string;
    /** 查询的域名列表 */
    Domains?: string[];
    /** 查询的资源 */
    Target?: string;
  }

  interface DescribePrefetchTasksResponse {
    /** 该查询条件总共条目数 */
    TotalCount: number;
    /** 任务结果列表 */
    Tasks: Task[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribePurgeTasksRequest {
    /** 任务ID */
    JobId?: string;
    /** 类型 */
    Type?: string;
    /** 查询起始时间 */
    StartTime?: string;
    /** 查询结束时间 */
    EndTime?: string;
    /** 查询起始偏移量 */
    Offset?: number;
    /** 查询最大返回的结果条数 */
    Limit?: number;
    /** 查询的状态允许的值为：processing、success、failed、timeout、invalid */
    Statuses?: string[];
    /** zone id */
    ZoneId?: string;
    /** 查询的域名列表 */
    Domains?: string[];
    /** 查询内容 */
    Target?: string;
  }

  interface DescribePurgeTasksResponse {
    /** 该查询条件总共条目数 */
    TotalCount: number;
    /** 任务结果列表 */
    Tasks: Task[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }

  interface DescribeZonesRequest {
    /** 分页查询偏移量。默认值：0，最小值：0。 */
    Offset?: number;
    /** 分页查询限制数目。默认值：1000，最大值：1000。 */
    Limit?: number;
    /** 查询条件过滤器，复杂类型。 */
    Filters?: ZoneFilter[];
  }

  interface DescribeZonesResponse {
    /** 符合条件的站点个数。 */
    TotalCount: number;
    /** 站点详细信息列表。 */
    Zones: Zone[];
    /** 唯一请求 ID，每次请求都会返回。 */
    RequestId?: string;
  }
}

/** {@link Teo 边缘安全加速平台} */
declare interface Teo {
  (): Versions;
  /** 申请免费证书 {@link ApplyFreeCertificateRequest} {@link ApplyFreeCertificateResponse} */
  ApplyFreeCertificate(data: ApplyFreeCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<ApplyFreeCertificateResponse>;
  /** 绑定或解绑安全策略模板 {@link BindSecurityTemplateToEntityRequest} {@link BindSecurityTemplateToEntityResponse} */
  BindSecurityTemplateToEntity(data: BindSecurityTemplateToEntityRequest, config?: AxiosRequestConfig): AxiosPromise<BindSecurityTemplateToEntityResponse>;
  /** 绑定共享 CNAME {@link BindSharedCNAMERequest} {@link BindSharedCNAMEResponse} */
  BindSharedCNAME(data: BindSharedCNAMERequest, config?: AxiosRequestConfig): AxiosPromise<BindSharedCNAMEResponse>;
  /** 为站点绑定套餐 {@link BindZoneToPlanRequest} {@link BindZoneToPlanResponse} */
  BindZoneToPlan(data: BindZoneToPlanRequest, config?: AxiosRequestConfig): AxiosPromise<BindZoneToPlanResponse>;
  /** 校验域名 CNAME 配置状态 {@link CheckCnameStatusRequest} {@link CheckCnameStatusResponse} */
  CheckCnameStatus(data: CheckCnameStatusRequest, config?: AxiosRequestConfig): AxiosPromise<CheckCnameStatusResponse>;
  /** 检查免费证书申请结果 {@link CheckFreeCertificateVerificationRequest} {@link CheckFreeCertificateVerificationResponse} */
  CheckFreeCertificateVerification(data: CheckFreeCertificateVerificationRequest, config?: AxiosRequestConfig): AxiosPromise<CheckFreeCertificateVerificationResponse>;
  /** 检查资源是否存在 {@link CheckResourceRequest} {@link CheckResourceResponse} */
  CheckResource(data?: CheckResourceRequest, config?: AxiosRequestConfig): AxiosPromise<CheckResourceResponse>;
  /** 确认多通道安全加速网关回源 IP 网段更新 {@link ConfirmMultiPathGatewayOriginACLRequest} {@link ConfirmMultiPathGatewayOriginACLResponse} */
  ConfirmMultiPathGatewayOriginACL(data: ConfirmMultiPathGatewayOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<ConfirmMultiPathGatewayOriginACLResponse>;
  /** 确认回源 IP 网段更新 {@link ConfirmOriginACLUpdateRequest} {@link ConfirmOriginACLUpdateResponse} */
  ConfirmOriginACLUpdate(data: ConfirmOriginACLUpdateRequest, config?: AxiosRequestConfig): AxiosPromise<ConfirmOriginACLUpdateResponse>;
  /** 创建加速域名 {@link CreateAccelerationDomainRequest} {@link CreateAccelerationDomainResponse} */
  CreateAccelerationDomain(data: CreateAccelerationDomainRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAccelerationDomainResponse>;
  /** 创建别称域名 {@link CreateAliasDomainRequest} {@link CreateAliasDomainResponse} */
  CreateAliasDomain(data: CreateAliasDomainRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAliasDomainResponse>;
  /** 创建应用代理（旧） {@link CreateApplicationProxyRequest} {@link CreateApplicationProxyResponse} */
  CreateApplicationProxy(data: CreateApplicationProxyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApplicationProxyResponse>;
  /** 创建应用代理规则（旧） {@link CreateApplicationProxyRuleRequest} {@link CreateApplicationProxyRuleResponse} */
  CreateApplicationProxyRule(data: CreateApplicationProxyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateApplicationProxyRuleResponse>;
  /** 创建 CLS 索引 {@link CreateCLSIndexRequest} {@link CreateCLSIndexResponse} */
  CreateCLSIndex(data: CreateCLSIndexRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCLSIndexResponse>;
  /** 创建配置组版本 {@link CreateConfigGroupVersionRequest} {@link CreateConfigGroupVersionResponse} */
  CreateConfigGroupVersion(data: CreateConfigGroupVersionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateConfigGroupVersionResponse>;
  /** 创建内容标识符 {@link CreateContentIdentifierRequest} {@link CreateContentIdentifierResponse} */
  CreateContentIdentifier(data: CreateContentIdentifierRequest, config?: AxiosRequestConfig): AxiosPromise<CreateContentIdentifierResponse>;
  /** 创建自定义组 {@link CreateCustomGroupRequest} {@link CreateCustomGroupResponse} */
  CreateCustomGroup(data: CreateCustomGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCustomGroupResponse>;
  /** 创建自定义响应页面 {@link CreateCustomizeErrorPageRequest} {@link CreateCustomizeErrorPageResponse} */
  CreateCustomizeErrorPage(data: CreateCustomizeErrorPageRequest, config?: AxiosRequestConfig): AxiosPromise<CreateCustomizeErrorPageResponse>;
  /** 创建 DNS 记录 {@link CreateDnsRecordRequest} {@link CreateDnsRecordResponse} */
  CreateDnsRecord(data: CreateDnsRecordRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDnsRecordResponse>;
  /** 创建 KV 命名空间 {@link CreateEdgeKVNamespaceRequest} {@link CreateEdgeKVNamespaceResponse} */
  CreateEdgeKVNamespace(data: CreateEdgeKVNamespaceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateEdgeKVNamespaceResponse>;
  /** 创建边缘函数 {@link CreateFunctionRequest} {@link CreateFunctionResponse} */
  CreateFunction(data: CreateFunctionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFunctionResponse>;
  /** 创建边缘函数副本 {@link CreateFunctionReplicaRequest} {@link CreateFunctionReplicaResponse} */
  CreateFunctionReplica(data: CreateFunctionReplicaRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFunctionReplicaResponse>;
  /** 创建边缘函数触发规则 {@link CreateFunctionRuleRequest} {@link CreateFunctionRuleResponse} */
  CreateFunctionRule(data: CreateFunctionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateFunctionRuleResponse>;
  /** 创建推理 API Token {@link CreateInferenceAPITokenRequest} {@link CreateInferenceAPITokenResponse} */
  CreateInferenceAPIToken(data: CreateInferenceAPITokenRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInferenceAPITokenResponse>;
  /** 创建推理域名 {@link CreateInferenceDomainRequest} {@link CreateInferenceDomainResponse} */
  CreateInferenceDomain(data: CreateInferenceDomainRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInferenceDomainResponse>;
  /** 创建推理服务 {@link CreateInferenceServiceRequest} {@link CreateInferenceServiceResponse} */
  CreateInferenceService(data: CreateInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateInferenceServiceResponse>;
  /** 创建即时转码模板 {@link CreateJustInTimeTranscodeTemplateRequest} {@link CreateJustInTimeTranscodeTemplateResponse} */
  CreateJustInTimeTranscodeTemplate(data: CreateJustInTimeTranscodeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateJustInTimeTranscodeTemplateResponse>;
  /** 创建四层代理实例 {@link CreateL4ProxyRequest} {@link CreateL4ProxyResponse} */
  CreateL4Proxy(data: CreateL4ProxyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateL4ProxyResponse>;
  /** 创建四层代理转发规则 {@link CreateL4ProxyRulesRequest} {@link CreateL4ProxyRulesResponse} */
  CreateL4ProxyRules(data: CreateL4ProxyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateL4ProxyRulesResponse>;
  /** 创建七层加速规则 {@link CreateL7AccRulesRequest} {@link CreateL7AccRulesResponse} */
  CreateL7AccRules(data: CreateL7AccRulesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateL7AccRulesResponse>;
  /** 创建负载均衡实例 {@link CreateLoadBalancerRequest} {@link CreateLoadBalancerResponse} */
  CreateLoadBalancer(data: CreateLoadBalancerRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLoadBalancerResponse>;
  /** 创建日志分析的日志下载任务 {@link CreateLogAnalysisDownloadTaskRequest} {@link CreateLogAnalysisDownloadTaskResponse} */
  CreateLogAnalysisDownloadTask(data: CreateLogAnalysisDownloadTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLogAnalysisDownloadTaskResponse>;
  /** 创建日志库 {@link CreateLogStoreRequest} {@link CreateLogStoreResponse} */
  CreateLogStore(data: CreateLogStoreRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLogStoreResponse>;
  /** 创建多通道安全加速网关 {@link CreateMultiPathGatewayRequest} {@link CreateMultiPathGatewayResponse} */
  CreateMultiPathGateway(data: CreateMultiPathGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMultiPathGatewayResponse>;
  /** 创建多通道安全加速网关线路 {@link CreateMultiPathGatewayLineRequest} {@link CreateMultiPathGatewayLineResponse} */
  CreateMultiPathGatewayLine(data: CreateMultiPathGatewayLineRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMultiPathGatewayLineResponse>;
  /** 创建多通道安全加速网关密钥 {@link CreateMultiPathGatewaySecretKeyRequest} {@link CreateMultiPathGatewaySecretKeyResponse} */
  CreateMultiPathGatewaySecretKey(data: CreateMultiPathGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMultiPathGatewaySecretKeyResponse>;
  /** 创建源站组 {@link CreateOriginGroupRequest} {@link CreateOriginGroupResponse} */
  CreateOriginGroup(data: CreateOriginGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateOriginGroupResponse>;
  /** 创建套餐 {@link CreatePlanRequest} {@link CreatePlanResponse} */
  CreatePlan(data: CreatePlanRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePlanResponse>;
  /** 为未购买套餐的站点购买套餐 {@link CreatePlanForZoneRequest} {@link CreatePlanForZoneResponse} */
  CreatePlanForZone(data: CreatePlanForZoneRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePlanForZoneResponse>;
  /** 创建预热任务 {@link CreatePrefetchTaskRequest} {@link CreatePrefetchTaskResponse} */
  CreatePrefetchTask(data: CreatePrefetchTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePrefetchTaskResponse>;
  /** 创建清除缓存任务 {@link CreatePurgeTaskRequest} {@link CreatePurgeTaskResponse} */
  CreatePurgeTask(data: CreatePurgeTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePurgeTaskResponse>;
  /** 创建实时日志投递任务 {@link CreateRealtimeLogDeliveryTaskRequest} {@link CreateRealtimeLogDeliveryTaskResponse} */
  CreateRealtimeLogDeliveryTask(data: CreateRealtimeLogDeliveryTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRealtimeLogDeliveryTaskResponse>;
  /** 创建规则引擎规则（旧） {@link CreateRuleRequest} {@link CreateRuleResponse} */
  CreateRule(data: CreateRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateRuleResponse>;
  /** 创建 API 资源 {@link CreateSecurityAPIResourceRequest} {@link CreateSecurityAPIResourceResponse} */
  CreateSecurityAPIResource(data: CreateSecurityAPIResourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityAPIResourceResponse>;
  /** 创建 API 服务 {@link CreateSecurityAPIServiceRequest} {@link CreateSecurityAPIServiceResponse} */
  CreateSecurityAPIService(data: CreateSecurityAPIServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityAPIServiceResponse>;
  /** 创建客户端认证选项 {@link CreateSecurityClientAttesterRequest} {@link CreateSecurityClientAttesterResponse} */
  CreateSecurityClientAttester(data: CreateSecurityClientAttesterRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityClientAttesterResponse>;
  /** 创建安全 IP 组 {@link CreateSecurityIPGroupRequest} {@link CreateSecurityIPGroupResponse} */
  CreateSecurityIPGroup(data: CreateSecurityIPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityIPGroupResponse>;
  /** 创建 JavaScript 注入规则 {@link CreateSecurityJSInjectionRuleRequest} {@link CreateSecurityJSInjectionRuleResponse} */
  CreateSecurityJSInjectionRule(data: CreateSecurityJSInjectionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecurityJSInjectionRuleResponse>;
  /** 创建共享 CNAME {@link CreateSharedCNAMERequest} {@link CreateSharedCNAMEResponse} */
  CreateSharedCNAME(data: CreateSharedCNAMERequest, config?: AxiosRequestConfig): AxiosPromise<CreateSharedCNAMEResponse>;
  /** 创建安全策略配置模板 {@link CreateWebSecurityTemplateRequest} {@link CreateWebSecurityTemplateResponse} */
  CreateWebSecurityTemplate(data: CreateWebSecurityTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWebSecurityTemplateResponse>;
  /** 创建站点 {@link CreateZoneRequest} {@link CreateZoneResponse} */
  CreateZone(data?: CreateZoneRequest, config?: AxiosRequestConfig): AxiosPromise<CreateZoneResponse>;
  /** 批量删除加速域名 {@link DeleteAccelerationDomainsRequest} {@link DeleteAccelerationDomainsResponse} */
  DeleteAccelerationDomains(data: DeleteAccelerationDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAccelerationDomainsResponse>;
  /** 删除别称域名 {@link DeleteAliasDomainRequest} {@link DeleteAliasDomainResponse} */
  DeleteAliasDomain(data: DeleteAliasDomainRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAliasDomainResponse>;
  /** 删除应用代理（旧） {@link DeleteApplicationProxyRequest} {@link DeleteApplicationProxyResponse} */
  DeleteApplicationProxy(data: DeleteApplicationProxyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteApplicationProxyResponse>;
  /** 删除应用代理规则（旧） {@link DeleteApplicationProxyRuleRequest} {@link DeleteApplicationProxyRuleResponse} */
  DeleteApplicationProxyRule(data: DeleteApplicationProxyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteApplicationProxyRuleResponse>;
  /** 删除内容标识符 {@link DeleteContentIdentifierRequest} {@link DeleteContentIdentifierResponse} */
  DeleteContentIdentifier(data: DeleteContentIdentifierRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteContentIdentifierResponse>;
  /** 删除自定义响应页面 {@link DeleteCustomErrorPageRequest} {@link DeleteCustomErrorPageResponse} */
  DeleteCustomErrorPage(data: DeleteCustomErrorPageRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCustomErrorPageResponse>;
  /** 删除自定义组 {@link DeleteCustomGroupRequest} {@link DeleteCustomGroupResponse} */
  DeleteCustomGroup(data: DeleteCustomGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteCustomGroupResponse>;
  /** 批量删除 DNS 记录 {@link DeleteDnsRecordsRequest} {@link DeleteDnsRecordsResponse} */
  DeleteDnsRecords(data: DeleteDnsRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDnsRecordsResponse>;
  /** 删除 KV 命名空间 {@link DeleteEdgeKVNamespaceRequest} {@link DeleteEdgeKVNamespaceResponse} */
  DeleteEdgeKVNamespace(data: DeleteEdgeKVNamespaceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteEdgeKVNamespaceResponse>;
  /** 删除边缘函数 {@link DeleteFunctionRequest} {@link DeleteFunctionResponse} */
  DeleteFunction(data: DeleteFunctionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFunctionResponse>;
  /** 删除边缘函数副本 {@link DeleteFunctionReplicaRequest} {@link DeleteFunctionReplicaResponse} */
  DeleteFunctionReplica(data: DeleteFunctionReplicaRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFunctionReplicaResponse>;
  /** 删除边缘函数触发规则 {@link DeleteFunctionRulesRequest} {@link DeleteFunctionRulesResponse} */
  DeleteFunctionRules(data: DeleteFunctionRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteFunctionRulesResponse>;
  /** 删除推理 API Token {@link DeleteInferenceAPITokenRequest} {@link DeleteInferenceAPITokenResponse} */
  DeleteInferenceAPIToken(data: DeleteInferenceAPITokenRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteInferenceAPITokenResponse>;
  /** 删除即时转码模板 {@link DeleteJustInTimeTranscodeTemplatesRequest} {@link DeleteJustInTimeTranscodeTemplatesResponse} */
  DeleteJustInTimeTranscodeTemplates(data: DeleteJustInTimeTranscodeTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteJustInTimeTranscodeTemplatesResponse>;
  /** 删除四层代理实例 {@link DeleteL4ProxyRequest} {@link DeleteL4ProxyResponse} */
  DeleteL4Proxy(data: DeleteL4ProxyRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteL4ProxyResponse>;
  /** 删除四层代理转发规则 {@link DeleteL4ProxyRulesRequest} {@link DeleteL4ProxyRulesResponse} */
  DeleteL4ProxyRules(data: DeleteL4ProxyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteL4ProxyRulesResponse>;
  /** 删除七层加速规则 {@link DeleteL7AccRulesRequest} {@link DeleteL7AccRulesResponse} */
  DeleteL7AccRules(data: DeleteL7AccRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteL7AccRulesResponse>;
  /** 删除负载均衡实例 {@link DeleteLoadBalancerRequest} {@link DeleteLoadBalancerResponse} */
  DeleteLoadBalancer(data: DeleteLoadBalancerRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLoadBalancerResponse>;
  /** 删除日志库 {@link DeleteLogStoreRequest} {@link DeleteLogStoreResponse} */
  DeleteLogStore(data: DeleteLogStoreRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLogStoreResponse>;
  /** 删除多通道安全加速网关 {@link DeleteMultiPathGatewayRequest} {@link DeleteMultiPathGatewayResponse} */
  DeleteMultiPathGateway(data: DeleteMultiPathGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMultiPathGatewayResponse>;
  /** 删除多通道安全加速网关线路 {@link DeleteMultiPathGatewayLineRequest} {@link DeleteMultiPathGatewayLineResponse} */
  DeleteMultiPathGatewayLine(data: DeleteMultiPathGatewayLineRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteMultiPathGatewayLineResponse>;
  /** 删除源站组 {@link DeleteOriginGroupRequest} {@link DeleteOriginGroupResponse} */
  DeleteOriginGroup(data: DeleteOriginGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteOriginGroupResponse>;
  /** 删除实时日志投递任务 {@link DeleteRealtimeLogDeliveryTaskRequest} {@link DeleteRealtimeLogDeliveryTaskResponse} */
  DeleteRealtimeLogDeliveryTask(data: DeleteRealtimeLogDeliveryTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRealtimeLogDeliveryTaskResponse>;
  /** 批量删除规则引擎规则（旧） {@link DeleteRulesRequest} {@link DeleteRulesResponse} */
  DeleteRules(data: DeleteRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteRulesResponse>;
  /** 删除 API 资源 {@link DeleteSecurityAPIResourceRequest} {@link DeleteSecurityAPIResourceResponse} */
  DeleteSecurityAPIResource(data: DeleteSecurityAPIResourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityAPIResourceResponse>;
  /** 删除 API 服务 {@link DeleteSecurityAPIServiceRequest} {@link DeleteSecurityAPIServiceResponse} */
  DeleteSecurityAPIService(data: DeleteSecurityAPIServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityAPIServiceResponse>;
  /** 删除客户端认证选项 {@link DeleteSecurityClientAttesterRequest} {@link DeleteSecurityClientAttesterResponse} */
  DeleteSecurityClientAttester(data: DeleteSecurityClientAttesterRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityClientAttesterResponse>;
  /** 删除安全 IP 组 {@link DeleteSecurityIPGroupRequest} {@link DeleteSecurityIPGroupResponse} */
  DeleteSecurityIPGroup(data: DeleteSecurityIPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityIPGroupResponse>;
  /** 删除 JavaScript 注入规则 {@link DeleteSecurityJSInjectionRuleRequest} {@link DeleteSecurityJSInjectionRuleResponse} */
  DeleteSecurityJSInjectionRule(data: DeleteSecurityJSInjectionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecurityJSInjectionRuleResponse>;
  /** 删除共享 CNAME {@link DeleteSharedCNAMERequest} {@link DeleteSharedCNAMEResponse} */
  DeleteSharedCNAME(data: DeleteSharedCNAMERequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSharedCNAMEResponse>;
  /** 删除安全策略配置模板 {@link DeleteWebSecurityTemplateRequest} {@link DeleteWebSecurityTemplateResponse} */
  DeleteWebSecurityTemplate(data: DeleteWebSecurityTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWebSecurityTemplateResponse>;
  /** 删除站点 {@link DeleteZoneRequest} {@link DeleteZoneResponse} */
  DeleteZone(data: DeleteZoneRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteZoneResponse>;
  /** 发布配置组版本 {@link DeployConfigGroupVersionRequest} {@link DeployConfigGroupVersionResponse} */
  DeployConfigGroupVersion(data: DeployConfigGroupVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DeployConfigGroupVersionResponse>;
  /** 查询加速域名列表 {@link DescribeAccelerationDomainsRequest} {@link DescribeAccelerationDomainsResponse} */
  DescribeAccelerationDomains(data: DescribeAccelerationDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAccelerationDomainsResponse>;
  /** 查询别称域名信息列表 {@link DescribeAliasDomainsRequest} {@link DescribeAliasDomainsResponse} */
  DescribeAliasDomains(data: DescribeAliasDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAliasDomainsResponse>;
  /** 查询应用代理列表（旧） {@link DescribeApplicationProxiesRequest} {@link DescribeApplicationProxiesResponse} */
  DescribeApplicationProxies(data?: DescribeApplicationProxiesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeApplicationProxiesResponse>;
  /** 查询规则引擎可用的定制配置列表 {@link DescribeAvailableCustomActionsForRuleEngineRequest} {@link DescribeAvailableCustomActionsForRuleEngineResponse} */
  DescribeAvailableCustomActionsForRuleEngine(data: DescribeAvailableCustomActionsForRuleEngineRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAvailableCustomActionsForRuleEngineResponse>;
  /** 查询源站防护可配置控制域列表信息 {@link DescribeAvailableOriginACLFamilyRequest} {@link DescribeAvailableOriginACLFamilyResponse} */
  DescribeAvailableOriginACLFamily(data: DescribeAvailableOriginACLFamilyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAvailableOriginACLFamilyResponse>;
  /** 查询当前账户可购买套餐信息列表 {@link DescribeAvailablePlansRequest} {@link DescribeAvailablePlansResponse} */
  DescribeAvailablePlans(data?: DescribeAvailablePlansRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAvailablePlansResponse>;
  /** 查询计费数据 {@link DescribeBillingDataRequest} {@link DescribeBillingDataResponse} */
  DescribeBillingData(data: DescribeBillingDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBillingDataResponse>;
  /** 查询配置组版本详情 {@link DescribeConfigGroupVersionDetailRequest} {@link DescribeConfigGroupVersionDetailResponse} */
  DescribeConfigGroupVersionDetail(data: DescribeConfigGroupVersionDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigGroupVersionDetailResponse>;
  /** 查询配置组版本列表 {@link DescribeConfigGroupVersionsRequest} {@link DescribeConfigGroupVersionsResponse} */
  DescribeConfigGroupVersions(data: DescribeConfigGroupVersionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeConfigGroupVersionsResponse>;
  /** 批量查询内容标识符 {@link DescribeContentIdentifiersRequest} {@link DescribeContentIdentifiersResponse} */
  DescribeContentIdentifiers(data?: DescribeContentIdentifiersRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeContentIdentifiersResponse>;
  /** 查询内容管理接口配额 {@link DescribeContentQuotaRequest} {@link DescribeContentQuotaResponse} */
  DescribeContentQuota(data: DescribeContentQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeContentQuotaResponse>;
  /** 查询自定义响应页面列表 {@link DescribeCustomErrorPagesRequest} {@link DescribeCustomErrorPagesResponse} */
  DescribeCustomErrorPages(data: DescribeCustomErrorPagesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomErrorPagesResponse>;
  /** 查询自定义组 {@link DescribeCustomGroupRequest} {@link DescribeCustomGroupResponse} */
  DescribeCustomGroup(data: DescribeCustomGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomGroupResponse>;
  /** 查询自定义组引用信息 {@link DescribeCustomGroupReferencesRequest} {@link DescribeCustomGroupReferencesResponse} */
  DescribeCustomGroupReferences(data: DescribeCustomGroupReferencesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomGroupReferencesResponse>;
  /** 查询自定义组列表 {@link DescribeCustomGroupsRequest} {@link DescribeCustomGroupsResponse} */
  DescribeCustomGroups(data: DescribeCustomGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCustomGroupsResponse>;
  /** 查询DDoS攻击时序数据 {@link DescribeDDoSAttackDataRequest} {@link DescribeDDoSAttackDataResponse} */
  DescribeDDoSAttackData(data: DescribeDDoSAttackDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDDoSAttackDataResponse>;
  /** 查询DDoS攻击事件列表 {@link DescribeDDoSAttackEventRequest} {@link DescribeDDoSAttackEventResponse} */
  DescribeDDoSAttackEvent(data: DescribeDDoSAttackEventRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDDoSAttackEventResponse>;
  /** 查询DDoS攻击Top数据 {@link DescribeDDoSAttackTopDataRequest} {@link DescribeDDoSAttackTopDataResponse} */
  DescribeDDoSAttackTopData(data: DescribeDDoSAttackTopDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDDoSAttackTopDataResponse>;
  /** 查询站点的独立 DDoS 防护信息 {@link DescribeDDoSProtectionRequest} {@link DescribeDDoSProtectionResponse} */
  DescribeDDoSProtection(data: DescribeDDoSProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDDoSProtectionResponse>;
  /** 查询默认证书列表（旧） {@link DescribeDefaultCertificatesRequest} {@link DescribeDefaultCertificatesResponse} */
  DescribeDefaultCertificates(data?: DescribeDefaultCertificatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDefaultCertificatesResponse>;
  /** 查询版本发布历史 {@link DescribeDeployHistoryRequest} {@link DescribeDeployHistoryResponse} */
  DescribeDeployHistory(data: DescribeDeployHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDeployHistoryResponse>;
  /** 查询 DNS 记录列表 {@link DescribeDnsRecordsRequest} {@link DescribeDnsRecordsResponse} */
  DescribeDnsRecords(data: DescribeDnsRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDnsRecordsResponse>;
  /** 查询 KV 命名空间 {@link DescribeEdgeKVNamespacesRequest} {@link DescribeEdgeKVNamespacesResponse} */
  DescribeEdgeKVNamespaces(data: DescribeEdgeKVNamespacesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEdgeKVNamespacesResponse>;
  /** 查询环境信息 {@link DescribeEnvironmentsRequest} {@link DescribeEnvironmentsResponse} */
  DescribeEnvironments(data: DescribeEnvironmentsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeEnvironmentsResponse>;
  /** 查询函数组件绑定列表 {@link DescribeFunctionComponentBindingsRequest} {@link DescribeFunctionComponentBindingsResponse} */
  DescribeFunctionComponentBindings(data: DescribeFunctionComponentBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFunctionComponentBindingsResponse>;
  /** 查询边缘函数副本列表 {@link DescribeFunctionReplicasRequest} {@link DescribeFunctionReplicasResponse} */
  DescribeFunctionReplicas(data: DescribeFunctionReplicasRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFunctionReplicasResponse>;
  /** 查询边缘函数触发规则 {@link DescribeFunctionRulesRequest} {@link DescribeFunctionRulesResponse} */
  DescribeFunctionRules(data: DescribeFunctionRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFunctionRulesResponse>;
  /** 查询边缘函数运行环境 {@link DescribeFunctionRuntimeEnvironmentRequest} {@link DescribeFunctionRuntimeEnvironmentResponse} */
  DescribeFunctionRuntimeEnvironment(data: DescribeFunctionRuntimeEnvironmentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFunctionRuntimeEnvironmentResponse>;
  /** 查询边缘函数列表 {@link DescribeFunctionsRequest} {@link DescribeFunctionsResponse} */
  DescribeFunctions(data: DescribeFunctionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeFunctionsResponse>;
  /** 查询域名详细配置（旧） {@link DescribeHostsSettingRequest} {@link DescribeHostsSettingResponse} */
  DescribeHostsSetting(data: DescribeHostsSettingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeHostsSettingResponse>;
  /** 查询 IP 分组引用信息 {@link DescribeIPGroupReferencesRequest} {@link DescribeIPGroupReferencesResponse} */
  DescribeIPGroupReferences(data: DescribeIPGroupReferencesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIPGroupReferencesResponse>;
  /** 查询 IP 归属信息 {@link DescribeIPRegionRequest} {@link DescribeIPRegionResponse} */
  DescribeIPRegion(data: DescribeIPRegionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIPRegionResponse>;
  /** 查询站点的验证信息 {@link DescribeIdentificationsRequest} {@link DescribeIdentificationsResponse} */
  DescribeIdentifications(data: DescribeIdentificationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeIdentificationsResponse>;
  /** 查询推理 API Token {@link DescribeInferenceAPITokensRequest} {@link DescribeInferenceAPITokensResponse} */
  DescribeInferenceAPITokens(data: DescribeInferenceAPITokensRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceAPITokensResponse>;
  /** 查询推理服务域名列表 {@link DescribeInferenceDomainsRequest} {@link DescribeInferenceDomainsResponse} */
  DescribeInferenceDomains(data: DescribeInferenceDomainsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceDomainsResponse>;
  /** 查询推理硬件规格列表 {@link DescribeInferenceHardwareSpecificationsRequest} {@link DescribeInferenceHardwareSpecificationsResponse} */
  DescribeInferenceHardwareSpecifications(data: DescribeInferenceHardwareSpecificationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceHardwareSpecificationsResponse>;
  /** 查询推理服务部署日志 {@link DescribeInferenceServiceDeploymentLogsRequest} {@link DescribeInferenceServiceDeploymentLogsResponse} */
  DescribeInferenceServiceDeploymentLogs(data: DescribeInferenceServiceDeploymentLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceServiceDeploymentLogsResponse>;
  /** 查询推理服务部署历史列表 {@link DescribeInferenceServiceDeploymentRecordsRequest} {@link DescribeInferenceServiceDeploymentRecordsResponse} */
  DescribeInferenceServiceDeploymentRecords(data: DescribeInferenceServiceDeploymentRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceServiceDeploymentRecordsResponse>;
  /** 查询推理服务实例 {@link DescribeInferenceServiceInstancesRequest} {@link DescribeInferenceServiceInstancesResponse} */
  DescribeInferenceServiceInstances(data: DescribeInferenceServiceInstancesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceServiceInstancesResponse>;
  /** 查询推理服务监控数据 {@link DescribeInferenceServiceMonitorDataRequest} {@link DescribeInferenceServiceMonitorDataResponse} */
  DescribeInferenceServiceMonitorData(data: DescribeInferenceServiceMonitorDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceServiceMonitorDataResponse>;
  /** 查询推理服务 {@link DescribeInferenceServicesRequest} {@link DescribeInferenceServicesResponse} */
  DescribeInferenceServices(data: DescribeInferenceServicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeInferenceServicesResponse>;
  /** 获取即时转码模板列表 {@link DescribeJustInTimeTranscodeTemplatesRequest} {@link DescribeJustInTimeTranscodeTemplatesResponse} */
  DescribeJustInTimeTranscodeTemplates(data: DescribeJustInTimeTranscodeTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeJustInTimeTranscodeTemplatesResponse>;
  /** 查询四层代理实例列表 {@link DescribeL4ProxyRequest} {@link DescribeL4ProxyResponse} */
  DescribeL4Proxy(data: DescribeL4ProxyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeL4ProxyResponse>;
  /** 查询四层代理转发规则列表 {@link DescribeL4ProxyRulesRequest} {@link DescribeL4ProxyRulesResponse} */
  DescribeL4ProxyRules(data: DescribeL4ProxyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeL4ProxyRulesResponse>;
  /** 查询七层加速规则 {@link DescribeL7AccRulesRequest} {@link DescribeL7AccRulesResponse} */
  DescribeL7AccRules(data: DescribeL7AccRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeL7AccRulesResponse>;
  /** 查询七层加速全局配置 {@link DescribeL7AccSettingRequest} {@link DescribeL7AccSettingResponse} */
  DescribeL7AccSetting(data: DescribeL7AccSettingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeL7AccSettingResponse>;
  /** 查询负载均衡实例列表 {@link DescribeLoadBalancerListRequest} {@link DescribeLoadBalancerListResponse} */
  DescribeLoadBalancerList(data: DescribeLoadBalancerListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLoadBalancerListResponse>;
  /** 查询日志分析日志详情 {@link DescribeLogAnalysisDetailRequest} {@link DescribeLogAnalysisDetailResponse} */
  DescribeLogAnalysisDetail(data: DescribeLogAnalysisDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogAnalysisDetailResponse>;
  /** 查询日志分析的日志下载任务 {@link DescribeLogAnalysisDownloadTasksRequest} {@link DescribeLogAnalysisDownloadTasksResponse} */
  DescribeLogAnalysisDownloadTasks(data: DescribeLogAnalysisDownloadTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogAnalysisDownloadTasksResponse>;
  /** 查询日志分析统计结果 {@link DescribeLogAnalysisStatisticsRequest} {@link DescribeLogAnalysisStatisticsResponse} */
  DescribeLogAnalysisStatistics(data: DescribeLogAnalysisStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogAnalysisStatisticsResponse>;
  /** 查询日志库列表 {@link DescribeLogStoresRequest} {@link DescribeLogStoresResponse} */
  DescribeLogStores(data: DescribeLogStoresRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLogStoresResponse>;
  /** 查询多通道安全加速网关详情 {@link DescribeMultiPathGatewayRequest} {@link DescribeMultiPathGatewayResponse} */
  DescribeMultiPathGateway(data: DescribeMultiPathGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewayResponse>;
  /** 查询多通道安全加速网关线路详情 {@link DescribeMultiPathGatewayLineRequest} {@link DescribeMultiPathGatewayLineResponse} */
  DescribeMultiPathGatewayLine(data: DescribeMultiPathGatewayLineRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewayLineResponse>;
  /** 查询多通道安全加速网关源站防护详情 {@link DescribeMultiPathGatewayOriginACLRequest} {@link DescribeMultiPathGatewayOriginACLResponse} */
  DescribeMultiPathGatewayOriginACL(data: DescribeMultiPathGatewayOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewayOriginACLResponse>;
  /** 查询多通道安全加速网关可用地域列表 {@link DescribeMultiPathGatewayRegionsRequest} {@link DescribeMultiPathGatewayRegionsResponse} */
  DescribeMultiPathGatewayRegions(data: DescribeMultiPathGatewayRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewayRegionsResponse>;
  /** 查询多通道安全加速网关接入密钥 {@link DescribeMultiPathGatewaySecretKeyRequest} {@link DescribeMultiPathGatewaySecretKeyResponse} */
  DescribeMultiPathGatewaySecretKey(data: DescribeMultiPathGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewaySecretKeyResponse>;
  /** 查询多通道安全加速网关列表 {@link DescribeMultiPathGatewaysRequest} {@link DescribeMultiPathGatewaysResponse} */
  DescribeMultiPathGateways(data: DescribeMultiPathGatewaysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultiPathGatewaysResponse>;
  /** 查询源站防护详情 {@link DescribeOriginACLRequest} {@link DescribeOriginACLResponse} */
  DescribeOriginACL(data: DescribeOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOriginACLResponse>;
  /** 获取源站组列表 {@link DescribeOriginGroupRequest} {@link DescribeOriginGroupResponse} */
  DescribeOriginGroup(data?: DescribeOriginGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOriginGroupResponse>;
  /** 查询负载均衡实例下源站组健康状态 {@link DescribeOriginGroupHealthStatusRequest} {@link DescribeOriginGroupHealthStatusResponse} */
  DescribeOriginGroupHealthStatus(data: DescribeOriginGroupHealthStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOriginGroupHealthStatusResponse>;
  /** 查询源站防护信息（旧） {@link DescribeOriginProtectionRequest} {@link DescribeOriginProtectionResponse} */
  DescribeOriginProtection(data?: DescribeOriginProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOriginProtectionResponse>;
  /** 查询监控流量时序数据（待废弃） {@link DescribeOverviewL7DataRequest} {@link DescribeOverviewL7DataResponse} */
  DescribeOverviewL7Data(data: DescribeOverviewL7DataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeOverviewL7DataResponse>;
  /** 查询套餐信息列表 {@link DescribePlansRequest} {@link DescribePlansResponse} */
  DescribePlans(data?: DescribePlansRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePlansResponse>;
  /** 查询预热回源限速限制 {@link DescribePrefetchOriginLimitRequest} {@link DescribePrefetchOriginLimitResponse} */
  DescribePrefetchOriginLimit(data: DescribePrefetchOriginLimitRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePrefetchOriginLimitResponse>;
  /** 查询预热任务状态 {@link DescribePrefetchTasksRequest} {@link DescribePrefetchTasksResponse} */
  DescribePrefetchTasks(data?: DescribePrefetchTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePrefetchTasksResponse>;
  /** 查询清除缓存历史记录 {@link DescribePurgeTasksRequest} {@link DescribePurgeTasksResponse} */
  DescribePurgeTasks(data?: DescribePurgeTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePurgeTasksResponse>;
  /** 查询实时日志投递任务列表 {@link DescribeRealtimeLogDeliveryTasksRequest} {@link DescribeRealtimeLogDeliveryTasksResponse} */
  DescribeRealtimeLogDeliveryTasks(data: DescribeRealtimeLogDeliveryTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRealtimeLogDeliveryTasksResponse>;
  /** 查询规则引擎规则（旧） {@link DescribeRulesRequest} {@link DescribeRulesResponse} */
  DescribeRules(data: DescribeRulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRulesResponse>;
  /** 查询规则引擎的设置参数（旧） {@link DescribeRulesSettingRequest} {@link DescribeRulesSettingResponse} */
  DescribeRulesSetting(data?: DescribeRulesSettingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRulesSettingResponse>;
  /** 查询 API 资源 {@link DescribeSecurityAPIResourceRequest} {@link DescribeSecurityAPIResourceResponse} */
  DescribeSecurityAPIResource(data: DescribeSecurityAPIResourceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityAPIResourceResponse>;
  /** 查询 API 服务 {@link DescribeSecurityAPIServiceRequest} {@link DescribeSecurityAPIServiceResponse} */
  DescribeSecurityAPIService(data: DescribeSecurityAPIServiceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityAPIServiceResponse>;
  /** 查询客户端认证选项 {@link DescribeSecurityClientAttesterRequest} {@link DescribeSecurityClientAttesterResponse} */
  DescribeSecurityClientAttester(data: DescribeSecurityClientAttesterRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityClientAttesterResponse>;
  /** 查询安全 IP 组 {@link DescribeSecurityIPGroupRequest} {@link DescribeSecurityIPGroupResponse} */
  DescribeSecurityIPGroup(data: DescribeSecurityIPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityIPGroupResponse>;
  /** 分页查询 IP 组中的 IP 列表 {@link DescribeSecurityIPGroupContentRequest} {@link DescribeSecurityIPGroupContentResponse} */
  DescribeSecurityIPGroupContent(data: DescribeSecurityIPGroupContentRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityIPGroupContentResponse>;
  /** 查询安全 IP 组（已废弃） {@link DescribeSecurityIPGroupInfoRequest} {@link DescribeSecurityIPGroupInfoResponse} */
  DescribeSecurityIPGroupInfo(data: DescribeSecurityIPGroupInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityIPGroupInfoResponse>;
  /** 查询 JavaScript 注入规则 {@link DescribeSecurityJSInjectionRuleRequest} {@link DescribeSecurityJSInjectionRuleResponse} */
  DescribeSecurityJSInjectionRule(data: DescribeSecurityJSInjectionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityJSInjectionRuleResponse>;
  /** 查询安全防护配置详情 {@link DescribeSecurityPolicyRequest} {@link DescribeSecurityPolicyResponse} */
  DescribeSecurityPolicy(data: DescribeSecurityPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityPolicyResponse>;
  /** 查询指定策略模板的绑定关系列表 {@link DescribeSecurityTemplateBindingsRequest} {@link DescribeSecurityTemplateBindingsResponse} */
  DescribeSecurityTemplateBindings(data: DescribeSecurityTemplateBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecurityTemplateBindingsResponse>;
  /** 查询共享CNAME列表 {@link DescribeSharedCNAMERequest} {@link DescribeSharedCNAMEResponse} */
  DescribeSharedCNAME(data: DescribeSharedCNAMERequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSharedCNAMEResponse>;
  /** 查询边缘函数分析时序数据 {@link DescribeTimingFunctionAnalysisDataRequest} {@link DescribeTimingFunctionAnalysisDataResponse} */
  DescribeTimingFunctionAnalysisData(data: DescribeTimingFunctionAnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingFunctionAnalysisDataResponse>;
  /** 查询四层流量时序数据 {@link DescribeTimingL4DataRequest} {@link DescribeTimingL4DataResponse} */
  DescribeTimingL4Data(data: DescribeTimingL4DataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingL4DataResponse>;
  /** 查询流量分析时序数据 {@link DescribeTimingL7AnalysisDataRequest} {@link DescribeTimingL7AnalysisDataResponse} */
  DescribeTimingL7AnalysisData(data: DescribeTimingL7AnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingL7AnalysisDataResponse>;
  /** 查询缓存分析时序数据（待废弃） {@link DescribeTimingL7CacheDataRequest} {@link DescribeTimingL7CacheDataResponse} */
  DescribeTimingL7CacheData(data: DescribeTimingL7CacheDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingL7CacheDataResponse>;
  /** 查询回源时序数据 {@link DescribeTimingL7OriginPullDataRequest} {@link DescribeTimingL7OriginPullDataResponse} */
  DescribeTimingL7OriginPullData(data: DescribeTimingL7OriginPullDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTimingL7OriginPullDataResponse>;
  /** 查询边缘函数分析Top数据 {@link DescribeTopFunctionAnalysisDataRequest} {@link DescribeTopFunctionAnalysisDataResponse} */
  DescribeTopFunctionAnalysisData(data: DescribeTopFunctionAnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopFunctionAnalysisDataResponse>;
  /** 查询流量分析Top数据 {@link DescribeTopL7AnalysisDataRequest} {@link DescribeTopL7AnalysisDataResponse} */
  DescribeTopL7AnalysisData(data: DescribeTopL7AnalysisDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopL7AnalysisDataResponse>;
  /** 查询缓存分析Top数据（待废弃） {@link DescribeTopL7CacheDataRequest} {@link DescribeTopL7CacheDataResponse} */
  DescribeTopL7CacheData(data: DescribeTopL7CacheDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTopL7CacheDataResponse>;
  /** 查询安全策略配置模板详情 {@link DescribeWebSecurityTemplateRequest} {@link DescribeWebSecurityTemplateResponse} */
  DescribeWebSecurityTemplate(data: DescribeWebSecurityTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWebSecurityTemplateResponse>;
  /** 查询安全策略配置模板列表 {@link DescribeWebSecurityTemplatesRequest} {@link DescribeWebSecurityTemplatesResponse} */
  DescribeWebSecurityTemplates(data: DescribeWebSecurityTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWebSecurityTemplatesResponse>;
  /** 查询站点配置导入结果 {@link DescribeZoneConfigImportResultRequest} {@link DescribeZoneConfigImportResultResponse} */
  DescribeZoneConfigImportResult(data: DescribeZoneConfigImportResultRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZoneConfigImportResultResponse>;
  /** 查询站点级自定义变量 {@link DescribeZoneCustomVariablesRequest} {@link DescribeZoneCustomVariablesResponse} */
  DescribeZoneCustomVariables(data: DescribeZoneCustomVariablesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZoneCustomVariablesResponse>;
  /** 查询站点配置（旧） {@link DescribeZoneSettingRequest} {@link DescribeZoneSettingResponse} */
  DescribeZoneSetting(data: DescribeZoneSettingRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZoneSettingResponse>;
  /** 查询站点列表 {@link DescribeZonesRequest} {@link DescribeZonesResponse} */
  DescribeZones(data?: DescribeZonesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeZonesResponse>;
  /** 销毁套餐 {@link DestroyPlanRequest} {@link DestroyPlanResponse} */
  DestroyPlan(data: DestroyPlanRequest, config?: AxiosRequestConfig): AxiosPromise<DestroyPlanResponse>;
  /** 关闭源站防护 {@link DisableOriginACLRequest} {@link DisableOriginACLResponse} */
  DisableOriginACL(data: DisableOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<DisableOriginACLResponse>;
  /** 下载四层离线日志 {@link DownloadL4LogsRequest} {@link DownloadL4LogsResponse} */
  DownloadL4Logs(data: DownloadL4LogsRequest, config?: AxiosRequestConfig): AxiosPromise<DownloadL4LogsResponse>;
  /** 下载七层离线日志 {@link DownloadL7LogsRequest} {@link DownloadL7LogsResponse} */
  DownloadL7Logs(data: DownloadL7LogsRequest, config?: AxiosRequestConfig): AxiosPromise<DownloadL7LogsResponse>;
  /** 站点完整配置结构定义 {@link DummyParseZoneFullConfigRequest} {@link DummyParseZoneFullConfigResponse} */
  DummyParseZoneFullConfig(data?: DummyParseZoneFullConfigRequest, config?: AxiosRequestConfig): AxiosPromise<DummyParseZoneFullConfigResponse>;
  /** 删除 KV 数据 {@link EdgeKVDeleteRequest} {@link EdgeKVDeleteResponse} */
  EdgeKVDelete(data: EdgeKVDeleteRequest, config?: AxiosRequestConfig): AxiosPromise<EdgeKVDeleteResponse>;
  /** 查询 KV 数据 {@link EdgeKVGetRequest} {@link EdgeKVGetResponse} */
  EdgeKVGet(data: EdgeKVGetRequest, config?: AxiosRequestConfig): AxiosPromise<EdgeKVGetResponse>;
  /** 查询 KV 键名列表 {@link EdgeKVListRequest} {@link EdgeKVListResponse} */
  EdgeKVList(data: EdgeKVListRequest, config?: AxiosRequestConfig): AxiosPromise<EdgeKVListResponse>;
  /** 写入 KV 数据 {@link EdgeKVPutRequest} {@link EdgeKVPutResponse} */
  EdgeKVPut(data: EdgeKVPutRequest, config?: AxiosRequestConfig): AxiosPromise<EdgeKVPutResponse>;
  /** 开启源站防护 {@link EnableOriginACLRequest} {@link EnableOriginACLResponse} */
  EnableOriginACL(data: EnableOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<EnableOriginACLResponse>;
  /** 导出站点配置 {@link ExportZoneConfigRequest} {@link ExportZoneConfigResponse} */
  ExportZoneConfig(data: ExportZoneConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ExportZoneConfigResponse>;
  /** 操作边缘函数运行环境 {@link HandleFunctionRuntimeEnvironmentRequest} {@link HandleFunctionRuntimeEnvironmentResponse} */
  HandleFunctionRuntimeEnvironment(data: HandleFunctionRuntimeEnvironmentRequest, config?: AxiosRequestConfig): AxiosPromise<HandleFunctionRuntimeEnvironmentResponse>;
  /** 认证站点 {@link IdentifyZoneRequest} {@link IdentifyZoneResponse} */
  IdentifyZone(data: IdentifyZoneRequest, config?: AxiosRequestConfig): AxiosPromise<IdentifyZoneResponse>;
  /** 导入站点配置 {@link ImportZoneConfigRequest} {@link ImportZoneConfigResponse} */
  ImportZoneConfig(data: ImportZoneConfigRequest, config?: AxiosRequestConfig): AxiosPromise<ImportZoneConfigResponse>;
  /** 增购套餐配额 {@link IncreasePlanQuotaRequest} {@link IncreasePlanQuotaResponse} */
  IncreasePlanQuota(data: IncreasePlanQuotaRequest, config?: AxiosRequestConfig): AxiosPromise<IncreasePlanQuotaResponse>;
  /** 修改加速域名信息 {@link ModifyAccelerationDomainRequest} {@link ModifyAccelerationDomainResponse} */
  ModifyAccelerationDomain(data: ModifyAccelerationDomainRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAccelerationDomainResponse>;
  /** 批量修改加速域名状态 {@link ModifyAccelerationDomainStatusesRequest} {@link ModifyAccelerationDomainStatusesResponse} */
  ModifyAccelerationDomainStatuses(data: ModifyAccelerationDomainStatusesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAccelerationDomainStatusesResponse>;
  /** 修改别称域名 {@link ModifyAliasDomainRequest} {@link ModifyAliasDomainResponse} */
  ModifyAliasDomain(data: ModifyAliasDomainRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAliasDomainResponse>;
  /** 修改别称域名状态 {@link ModifyAliasDomainStatusRequest} {@link ModifyAliasDomainStatusResponse} */
  ModifyAliasDomainStatus(data: ModifyAliasDomainStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAliasDomainStatusResponse>;
  /** 修改应用代理（旧） {@link ModifyApplicationProxyRequest} {@link ModifyApplicationProxyResponse} */
  ModifyApplicationProxy(data: ModifyApplicationProxyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApplicationProxyResponse>;
  /** 修改应用代理规则（旧） {@link ModifyApplicationProxyRuleRequest} {@link ModifyApplicationProxyRuleResponse} */
  ModifyApplicationProxyRule(data: ModifyApplicationProxyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApplicationProxyRuleResponse>;
  /** 修改应用代理规则的状态（旧） {@link ModifyApplicationProxyRuleStatusRequest} {@link ModifyApplicationProxyRuleStatusResponse} */
  ModifyApplicationProxyRuleStatus(data: ModifyApplicationProxyRuleStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApplicationProxyRuleStatusResponse>;
  /** 修改应用代理的状态（旧） {@link ModifyApplicationProxyStatusRequest} {@link ModifyApplicationProxyStatusResponse} */
  ModifyApplicationProxyStatus(data: ModifyApplicationProxyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyApplicationProxyStatusResponse>;
  /** 修改内容标识符 {@link ModifyContentIdentifierRequest} {@link ModifyContentIdentifierResponse} */
  ModifyContentIdentifier(data: ModifyContentIdentifierRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyContentIdentifierResponse>;
  /** 修改自定义响应页面 {@link ModifyCustomErrorPageRequest} {@link ModifyCustomErrorPageResponse} */
  ModifyCustomErrorPage(data: ModifyCustomErrorPageRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomErrorPageResponse>;
  /** 修改自定义组 {@link ModifyCustomGroupRequest} {@link ModifyCustomGroupResponse} */
  ModifyCustomGroup(data: ModifyCustomGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyCustomGroupResponse>;
  /** 修改站点的独立 DDoS 防护 {@link ModifyDDoSProtectionRequest} {@link ModifyDDoSProtectionResponse} */
  ModifyDDoSProtection(data: ModifyDDoSProtectionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDDoSProtectionResponse>;
  /** 批量修改 DNS 记录 {@link ModifyDnsRecordsRequest} {@link ModifyDnsRecordsResponse} */
  ModifyDnsRecords(data: ModifyDnsRecordsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDnsRecordsResponse>;
  /** 批量修改 DNS 记录状态 {@link ModifyDnsRecordsStatusRequest} {@link ModifyDnsRecordsStatusResponse} */
  ModifyDnsRecordsStatus(data: ModifyDnsRecordsStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDnsRecordsStatusResponse>;
  /** 修改 KV 命名空间 {@link ModifyEdgeKVNamespaceRequest} {@link ModifyEdgeKVNamespaceResponse} */
  ModifyEdgeKVNamespace(data: ModifyEdgeKVNamespaceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyEdgeKVNamespaceResponse>;
  /** 修改边缘函数 {@link ModifyFunctionRequest} {@link ModifyFunctionResponse} */
  ModifyFunction(data: ModifyFunctionRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFunctionResponse>;
  /** 修改函数组件绑定 {@link ModifyFunctionComponentBindingsRequest} {@link ModifyFunctionComponentBindingsResponse} */
  ModifyFunctionComponentBindings(data: ModifyFunctionComponentBindingsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFunctionComponentBindingsResponse>;
  /** 编辑边缘函数副本 {@link ModifyFunctionReplicaRequest} {@link ModifyFunctionReplicaResponse} */
  ModifyFunctionReplica(data: ModifyFunctionReplicaRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFunctionReplicaResponse>;
  /** 修改边缘函数触发规则 {@link ModifyFunctionRuleRequest} {@link ModifyFunctionRuleResponse} */
  ModifyFunctionRule(data: ModifyFunctionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFunctionRuleResponse>;
  /** 修改边缘函数触发规则优先级 {@link ModifyFunctionRulePriorityRequest} {@link ModifyFunctionRulePriorityResponse} */
  ModifyFunctionRulePriority(data: ModifyFunctionRulePriorityRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyFunctionRulePriorityResponse>;
  /** 配置域名证书 {@link ModifyHostsCertificateRequest} {@link ModifyHostsCertificateResponse} */
  ModifyHostsCertificate(data: ModifyHostsCertificateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyHostsCertificateResponse>;
  /** 修改推理服务 {@link ModifyInferenceServiceRequest} {@link ModifyInferenceServiceResponse} */
  ModifyInferenceService(data: ModifyInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyInferenceServiceResponse>;
  /** 修改四层代理实例 {@link ModifyL4ProxyRequest} {@link ModifyL4ProxyResponse} */
  ModifyL4Proxy(data: ModifyL4ProxyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL4ProxyResponse>;
  /** 修改四层代理转发规则 {@link ModifyL4ProxyRulesRequest} {@link ModifyL4ProxyRulesResponse} */
  ModifyL4ProxyRules(data: ModifyL4ProxyRulesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL4ProxyRulesResponse>;
  /** 修改四层代理转发规则状态 {@link ModifyL4ProxyRulesStatusRequest} {@link ModifyL4ProxyRulesStatusResponse} */
  ModifyL4ProxyRulesStatus(data: ModifyL4ProxyRulesStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL4ProxyRulesStatusResponse>;
  /** 修改四层代理实例状态 {@link ModifyL4ProxyStatusRequest} {@link ModifyL4ProxyStatusResponse} */
  ModifyL4ProxyStatus(data: ModifyL4ProxyStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL4ProxyStatusResponse>;
  /** 修改七层加速规则 {@link ModifyL7AccRuleRequest} {@link ModifyL7AccRuleResponse} */
  ModifyL7AccRule(data: ModifyL7AccRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL7AccRuleResponse>;
  /** 修改七层加速规则优先级 {@link ModifyL7AccRulePriorityRequest} {@link ModifyL7AccRulePriorityResponse} */
  ModifyL7AccRulePriority(data: ModifyL7AccRulePriorityRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL7AccRulePriorityResponse>;
  /** 修改七层加速全局配置 {@link ModifyL7AccSettingRequest} {@link ModifyL7AccSettingResponse} */
  ModifyL7AccSetting(data: ModifyL7AccSettingRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyL7AccSettingResponse>;
  /** 修改负载均衡实例 {@link ModifyLoadBalancerRequest} {@link ModifyLoadBalancerResponse} */
  ModifyLoadBalancer(data: ModifyLoadBalancerRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLoadBalancerResponse>;
  /** 修改日志库 {@link ModifyLogStoreRequest} {@link ModifyLogStoreResponse} */
  ModifyLogStore(data: ModifyLogStoreRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLogStoreResponse>;
  /** 修改多通道安全加速网关信息 {@link ModifyMultiPathGatewayRequest} {@link ModifyMultiPathGatewayResponse} */
  ModifyMultiPathGateway(data: ModifyMultiPathGatewayRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyMultiPathGatewayResponse>;
  /** 修改多通道安全加速网关线路信息 {@link ModifyMultiPathGatewayLineRequest} {@link ModifyMultiPathGatewayLineResponse} */
  ModifyMultiPathGatewayLine(data: ModifyMultiPathGatewayLineRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyMultiPathGatewayLineResponse>;
  /** 修改多通道安全加速网关接入密钥 {@link ModifyMultiPathGatewaySecretKeyRequest} {@link ModifyMultiPathGatewaySecretKeyResponse} */
  ModifyMultiPathGatewaySecretKey(data: ModifyMultiPathGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyMultiPathGatewaySecretKeyResponse>;
  /** 修改多通道安全加速网关状态 {@link ModifyMultiPathGatewayStatusRequest} {@link ModifyMultiPathGatewayStatusResponse} */
  ModifyMultiPathGatewayStatus(data: ModifyMultiPathGatewayStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyMultiPathGatewayStatusResponse>;
  /** 变更源站防护实例 {@link ModifyOriginACLRequest} {@link ModifyOriginACLResponse} */
  ModifyOriginACL(data: ModifyOriginACLRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOriginACLResponse>;
  /** 修改源站组 {@link ModifyOriginGroupRequest} {@link ModifyOriginGroupResponse} */
  ModifyOriginGroup(data: ModifyOriginGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyOriginGroupResponse>;
  /** 修改套餐配置 {@link ModifyPlanRequest} {@link ModifyPlanResponse} */
  ModifyPlan(data: ModifyPlanRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPlanResponse>;
  /** 配置预热回源限速限制 {@link ModifyPrefetchOriginLimitRequest} {@link ModifyPrefetchOriginLimitResponse} */
  ModifyPrefetchOriginLimit(data: ModifyPrefetchOriginLimitRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPrefetchOriginLimitResponse>;
  /** 修改实时日志投递任务 {@link ModifyRealtimeLogDeliveryTaskRequest} {@link ModifyRealtimeLogDeliveryTaskResponse} */
  ModifyRealtimeLogDeliveryTask(data: ModifyRealtimeLogDeliveryTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRealtimeLogDeliveryTaskResponse>;
  /** 修改规则引擎规则（旧） {@link ModifyRuleRequest} {@link ModifyRuleResponse} */
  ModifyRule(data: ModifyRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyRuleResponse>;
  /** 修改 API 资源 {@link ModifySecurityAPIResourceRequest} {@link ModifySecurityAPIResourceResponse} */
  ModifySecurityAPIResource(data: ModifySecurityAPIResourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityAPIResourceResponse>;
  /** 修改 API 服务 {@link ModifySecurityAPIServiceRequest} {@link ModifySecurityAPIServiceResponse} */
  ModifySecurityAPIService(data: ModifySecurityAPIServiceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityAPIServiceResponse>;
  /** 修改客户端认证选项 {@link ModifySecurityClientAttesterRequest} {@link ModifySecurityClientAttesterResponse} */
  ModifySecurityClientAttester(data: ModifySecurityClientAttesterRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityClientAttesterResponse>;
  /** 修改安全 IP 组 {@link ModifySecurityIPGroupRequest} {@link ModifySecurityIPGroupResponse} */
  ModifySecurityIPGroup(data: ModifySecurityIPGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityIPGroupResponse>;
  /** 修改 JavaScript 注入规则 {@link ModifySecurityJSInjectionRuleRequest} {@link ModifySecurityJSInjectionRuleResponse} */
  ModifySecurityJSInjectionRule(data: ModifySecurityJSInjectionRuleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityJSInjectionRuleResponse>;
  /** 修改Web&Bot安全配置 {@link ModifySecurityPolicyRequest} {@link ModifySecurityPolicyResponse} */
  ModifySecurityPolicy(data: ModifySecurityPolicyRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySecurityPolicyResponse>;
  /** 修改共享 CNAME {@link ModifySharedCNAMERequest} {@link ModifySharedCNAMEResponse} */
  ModifySharedCNAME(data: ModifySharedCNAMERequest, config?: AxiosRequestConfig): AxiosPromise<ModifySharedCNAMEResponse>;
  /** 修改安全策略配置模板 {@link ModifyWebSecurityTemplateRequest} {@link ModifyWebSecurityTemplateResponse} */
  ModifyWebSecurityTemplate(data: ModifyWebSecurityTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWebSecurityTemplateResponse>;
  /** 修改站点 {@link ModifyZoneRequest} {@link ModifyZoneResponse} */
  ModifyZone(data: ModifyZoneRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneResponse>;
  /** 修改站点级自定义变量 {@link ModifyZoneCustomVariablesRequest} {@link ModifyZoneCustomVariablesResponse} */
  ModifyZoneCustomVariables(data: ModifyZoneCustomVariablesRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneCustomVariablesResponse>;
  /** 修改站点配置（旧） {@link ModifyZoneSettingRequest} {@link ModifyZoneSettingResponse} */
  ModifyZoneSetting(data: ModifyZoneSettingRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneSettingResponse>;
  /** 切换站点状态 {@link ModifyZoneStatusRequest} {@link ModifyZoneStatusResponse} */
  ModifyZoneStatus(data: ModifyZoneStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneStatusResponse>;
  /** 修改站点工作模式 {@link ModifyZoneWorkModeRequest} {@link ModifyZoneWorkModeResponse} */
  ModifyZoneWorkMode(data: ModifyZoneWorkModeRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyZoneWorkModeResponse>;
  /** 操作推理服务域名 {@link OperateInferenceDomainRequest} {@link OperateInferenceDomainResponse} */
  OperateInferenceDomain(data: OperateInferenceDomainRequest, config?: AxiosRequestConfig): AxiosPromise<OperateInferenceDomainResponse>;
  /** 操作推理服务 {@link OperateInferenceServiceRequest} {@link OperateInferenceServiceResponse} */
  OperateInferenceService(data: OperateInferenceServiceRequest, config?: AxiosRequestConfig): AxiosPromise<OperateInferenceServiceResponse>;
  /** 刷新多通道安全加速网关密钥 {@link RefreshMultiPathGatewaySecretKeyRequest} {@link RefreshMultiPathGatewaySecretKeyResponse} */
  RefreshMultiPathGatewaySecretKey(data: RefreshMultiPathGatewaySecretKeyRequest, config?: AxiosRequestConfig): AxiosPromise<RefreshMultiPathGatewaySecretKeyResponse>;
  /** 续费套餐 {@link RenewPlanRequest} {@link RenewPlanResponse} */
  RenewPlan(data: RenewPlanRequest, config?: AxiosRequestConfig): AxiosPromise<RenewPlanResponse>;
  /** 升级套餐 {@link UpgradePlanRequest} {@link UpgradePlanResponse} */
  UpgradePlan(data: UpgradePlanRequest, config?: AxiosRequestConfig): AxiosPromise<UpgradePlanResponse>;
  /** 验证归属权 {@link VerifyOwnershipRequest} {@link VerifyOwnershipResponse} */
  VerifyOwnership(data: VerifyOwnershipRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyOwnershipResponse>;
  /** @deprecated 创建预热任务 {@link V20220106.CreatePrefetchTaskRequest} {@link V20220106.CreatePrefetchTaskResponse} */
  CreatePrefetchTask(data: V20220106.CreatePrefetchTaskRequest, config: AxiosRequestConfig & V20220106.VersionHeader): AxiosPromise<V20220106.CreatePrefetchTaskResponse>;
  /** @deprecated 创建清除缓存任务 {@link V20220106.CreatePurgeTaskRequest} {@link V20220106.CreatePurgeTaskResponse} */
  CreatePurgeTask(data: V20220106.CreatePurgeTaskRequest, config: AxiosRequestConfig & V20220106.VersionHeader): AxiosPromise<V20220106.CreatePurgeTaskResponse>;
  /** 查询预热任务状态 {@link V20220106.DescribePrefetchTasksRequest} {@link V20220106.DescribePrefetchTasksResponse} */
  DescribePrefetchTasks(data: V20220106.DescribePrefetchTasksRequest, config: AxiosRequestConfig & V20220106.VersionHeader): AxiosPromise<V20220106.DescribePrefetchTasksResponse>;
  /** 查询清除缓存历史记录 {@link V20220106.DescribePurgeTasksRequest} {@link V20220106.DescribePurgeTasksResponse} */
  DescribePurgeTasks(data: V20220106.DescribePurgeTasksRequest, config: AxiosRequestConfig & V20220106.VersionHeader): AxiosPromise<V20220106.DescribePurgeTasksResponse>;
  /** 查询用户站点信息列表 {@link V20220106.DescribeZonesRequest} {@link V20220106.DescribeZonesResponse} */
  DescribeZones(data: V20220106.DescribeZonesRequest, config: AxiosRequestConfig & V20220106.VersionHeader): AxiosPromise<V20220106.DescribeZonesResponse>;
}

export declare type Versions = ["2022-09-01", "2022-01-06"];

export default Teo;
