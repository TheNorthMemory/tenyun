/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

declare interface SearchProRequest {
  /** 搜索词 */
  Query: string;
  /** 返回结果类型，不传默认为0。（仅旗舰版支持该参数）枚举值：0： 公开网页信源结果 注：旗舰版在此模式下会额外返回一部分不影响接口耗时的“优质权威垂直信源”结果。1： 优质权威垂直信源结果2： 混合结果 */
  Mode?: number;
  /** 指定网址搜索/过滤。指定网址搜索：需要查询某个特定网址的内容时，传入"Site=qq.com|sohu.com"，实现只搜索qq.com和sohu.com的结果；每次搜索仅支持指定20个域名。指定网址过滤：需要排除某个特定网址的内容时，传入"Site=exclude:qq.com|sohu.com"，实现过滤qq.com和sohu.com的结果；每次搜索最多支持过滤20个域名。注意： 该参数与mode参数共同使用时，仅对公开网页信源结果（自然结果）生效，对优质权威垂直信源结果（VR卡）不生效。 */
  Site?: string;
  /** 控制返回结果条数，可取值：cnt=10/20/30/40/50。枚举值：10： 返回10条结果20： 返回20条结果30： 返回30条结果40： 返回40条结果50： 返回50条结果 */
  Cnt?: number;
  /** 垂直领域搜索。（仅旗舰版支持该参数）枚举值：gov： 政府news： 新闻acad： 学术finance： 财经 */
  Industry?: string;
  /** 大模型友好摘要开关字段枚举值：open_summary： 【默认开启】passage 摘要升级为模型友好摘要，模型根据 query 相关性，从原文中抽取最相关的片段组成摘要，内容均来自原文，更简洁、更相关、更省 token。close_summary： passage 摘要关闭模型提炼抽取，回退为原始摘要，可节省约 30ms 耗时。 */
  Switch?: string;
  /** 搜索时效范围，以下五种入参形态不支持混合使用。d[N]：最近N天，N取值1-30整数，N值为空时默认N=1。m[N]：最近N月，N取值1-12整数，N值为空时默认N=1。y[N]：最近N年，N取值1-5整数，N值为空时默认N=1。yyyy-mm-dd：指定某一日。（不得早于1970-01-01，不得晚于请求当天日期）yyyy-mm-dd,yyyy-mm-dd：从日期A至日期B，包含AB。（日期B不得晚于日期A；二者均不得早于1970-01-01，不得晚于请求当天日期）示例：2026.6.15分别传参d2/m2/y2进行搜索，则搜索结果的时间范围分别为“2026.6.15、2026.6.14”/“2026.6、2026.5”/“2026、2025”，以此类推。枚举值：d7： 最近七天m3： 最近三月y2： 最近两年2026-08-20： 2026-08-20当天2026-08-20,2026-08-30： 2026-08-20至2026-08-30 */
  Freshness?: string;
  /** 返回附件子链信息（仅旗舰版支持该参数）附件子链信息包括"子链标题"和"子链URL"，单个doc最多返回10条子链信息。true：返回false：不返回未传参时默认不返回 */
  Deeplinks?: boolean;
  /** 是否返回content全文，未传参默认返回截断content枚举值：true： 返回content全文false： 不返回content */
  NeedContent?: boolean;
  /** 请求版本枚举值：general： 通用版flagship： 旗舰版默认值：不传时使用账号在控制台设置的默认版本 */
  VersionID?: string;
  /** 信源范围控制枚举值：global_acc： 召回境内+境外低风险站点cn_only： 只召回境内站点，过滤全部境外站点icp_only： 只召回境内有ICP备案站点 */
  SourceScope?: string;
}

declare interface SearchProResponse {
  /** 原始查询语 */
  Query?: string;
  /** 搜索结果页面详情，格式为json字符串。title：结果标题date：内容发布时间url：内容发布源urlpassage：摘要content：默认返回截断正文，通过入参NeedContent控制返回完整正文或关闭正文site：网站名称，部分不知名站点结果可能为空score：相关性得分，取值0～1，越靠近1表示越相关authority_level：权威度得分，取值0～5，数值越大表示越权威pics：图片列表，单个doc返回0～10条caption：图片描述origin_url：源图url地址favicon：网站图标链接，部分不知名站点结果可能为空deeplinks：附件子链信息，单个doc最多返回10条子链信息。（仅旗舰版返回该字段，通过Deeplinks入参控制）title：子链标题url：子链地址 */
  Pages?: string[];
  /** 用户版本：general/flagship（通用/旗舰） */
  Version?: string;
  /** 提示信息 */
  Msg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Wsa 元宝搜索} */
declare interface Wsa {
  (): Versions;
  /** 元宝搜索 {@link SearchProRequest} {@link SearchProResponse} */
  SearchPro(data: SearchProRequest, config?: AxiosRequestConfig): AxiosPromise<SearchProResponse>;
}

export declare type Versions = ["2025-05-08"];

export default Wsa;
