/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 元数据展示信息 */
declare interface DisplayMetadata {
  /** 展示的名称 */
  Name?: string;
  /** 展示的值 */
  Value?: string;
}

/** 按量计费推量数据属性 */
declare interface DosageAttribute {
  /** 属性 KEY */
  AttributeKey?: string;
  /** 属性值 */
  AttributeValue?: string;
}

/** 按量计费推量数据 */
declare interface DosageData {
  /** 用量唯一ID，用来标识唯一一条用量 */
  DosageId: string;
  /** 用量值（长整型数值）。需要小数数值时，可按用量单位缩放(小时->秒)，或者按10^8放大。dosage>=0 */
  Dosage: number;
  /** 开始时间，格式固定为：yyyy-MM-dd HH:mm:ss。以北京时间为时区。 */
  StartTime: string;
  /** 结束时间，格式固定为：yyyy-MM-dd HH:mm:ss。以北京时间为时区。如果是时长类型用量，Dosage取值需和 EndTime、StartTime的间隔时间保持一致，即满足 Dosage = EndTime - StartTime。EndTime不能低于计量的时间窗口 */
  EndTime: string;
  /** 推量数据属性 */
  Attributes?: DosageAttribute[];
}

/** 按量计费开通信息 */
declare interface DosageInfo {
  /** 推量参数 */
  DosageType?: string;
  /** 按量计费项状态 */
  Status?: string;
  /** 按量计费项激活时间参数格式：2025-11-28T18:10:00+08:00 */
  ActivationDate?: string;
  /** 按量计费项失活时间参数格式：2025-11-28T18:10:00+08:00 */
  DeactivationDate?: string;
}

/** 描述键值对过滤器，用于条件过滤查询。例如过滤 ID、名称、状态等- 若存在多个 Filter 时，Filter间的关系为逻辑与（AND）关系。- 若同一个 Filter 存在多个 Values，同一 Filter 下 Values 间的关系为逻辑或（OR）关系。 */
declare interface Filter {
  /** 需要过滤的字段 */
  Name: string;
  /** 字段的过滤值 */
  Values: string[];
}

/** 表示应用实例的软件授权，包含颁发信息、激活信息等内容。 */
declare interface License {
  /** License ID */
  LicenseId?: string;
  /** 软件授权模式。枚举值说明Permanent永久授权。该授权不受有效期限制。Subscription订阅授权。授权如果过了有效期，则会进入过期状态。Accept验收期授权。用于需要验收的软件处于验收期间的授权，授权如果过了验收有效期，则会进入过期状态。 */
  LicenseMode?: string;
  /** 软件的授权状态。枚举值说明Issued已颁发，等待激活。一般来说，如果软件已经在运行，不会出现该状态。Active授权在有效期内，这是软件运行期间最常见的状态。Expired授权已过期。订阅类的软件授权有有效期，如果服务器时间已晚于有效期，则会进入过期状态。Isolated授权已隔离。有截止日期的授权，当用户授权到期时，先进入此状态，用户可以去续费，超过7天不续费则授权进入Destroyed状态。Destroyed授权已失效/销毁。用户如果退货软件，则授权会自动失效。 */
  LicenseStatus?: string;
  /** 软件供应方 ID。 */
  ProviderId?: number;
  /** 软件包 ID。 */
  SoftwarePackageId?: string;
  /** 软件包版本。 */
  SoftwarePackageVersion?: string;
  /** 被授权的用户 UIN。 */
  AuthorizedUserUin?: string;
  /** 被授权的应用实例 ID。 */
  AuthorizedCloudappId?: string;
  /** 被授权的角色 ID。 */
  AuthorizedCloudappRoleId?: string;
  /** 被授权的软件规格，具体字段请参考结构SaleParam */
  AuthorizedSpecification?: SaleParam[];
  /** 被授权的软件的计费模式。枚举值说明1线上计费，软件的授权从腾讯云线上购买，支持续费、退款等操作。2线下计费，软件的授权线下签订合同购买，定向客户交付，无法从线上续费和退款。4免费 */
  BillingMode?: number;
  /** 授权时长（单位由LifeSpanUnit确定，枚举值有Y年/M月/D日三种） */
  LifeSpan?: number;
  /** 授权颁发时间。 */
  IssueDate?: string;
  /** 授权激活时间，如从未激活则返回 null。 */
  ActivationDate?: string | null;
  /** 授权过期时间 */
  ExpirationDate?: string | null;
  /** 授权时长单位，枚举值有Y年/M月/D日三种 */
  LifeSpanUnit?: string;
  /** 授权的类型：Standard正式版/Development开发版/Trial体验版 */
  LicenseType?: string;
  /** 授权的层级：Master 主授权；Child 子授权/增强型授权 */
  LicenseLevel?: string;
  /** License 内容信息 */
  LicenseData?: LicenseData;
  /** License 颁发地址 */
  IssueURL?: string;
  /** 商品供应商 UIN */
  ProviderUin?: string;
  /** License 创建来源 ID */
  CreateSource?: string;
}

/** License 内容信息 */
declare interface LicenseData {
  /** License 文本内容。支持密钥、证书等文本形式，二进制的密钥需要伙伴进行 base64 转码 */
  Text: string;
  /** 部署服务输出信息，基于部署签发 License 时需要该参数。 */
  DeploymentOutput?: string;
  /** License 前端展示信息。key、value 形式，比如可传入，颁发机构：XXXX 有限公司 */
  Metadata?: DisplayMetadata[];
  /** 用量类型 */
  DosageType?: string;
}

/** License 内容信息 */
declare interface PartnerLicenseData {
  /** License 文本内容。可传入密钥、证书等文本型 License 内容，二进制内容请进行 base64 编码 */
  Text: string;
  /** License 的额外信息，JSON 字符串格式 */
  ExtraData?: string;
}

/** 资源包license信息 */
declare interface ResourcePackLicense {
  /** licenseID */
  LicenseId?: string;
  /** 激活时间 */
  ActivationDate?: string;
  /** 过期时间 */
  ExpirationDate?: string;
  /** license状态枚举值：Active： 已激活Expired： 已过期Isolated： 已隔离Destroyed： 已销毁 */
  Status?: string;
  /** license规格 */
  AuthorizedSpecification?: SaleParam[];
  /** 资源ID */
  ResourceId?: string;
}

/** 表示商品 SKU 的单个售卖参数 */
declare interface SaleParam {
  /** 售卖参数标识 */
  ParamKey: string;
  /** 售卖参数的展示名称 */
  ParamKeyName: string | null;
  /** 参数 Id */
  ParamId?: string;
  /** 参数值 Id */
  ParamValueId?: string;
  /** 售卖参数值，当ParamType=Quant时，该值有可能为Null */
  ParamValue?: string | null;
  /** 售卖参数值的展示名称 */
  ParamValueName?: string | null;
  /** 售卖参数的类型，目前支持枚举类Enum/数量类Quant */
  ParamType?: string | null;
  /** 模块ID */
  ModuleId?: string;
  /** 模块key */
  ModuleKey?: string;
  /** 模块名称 */
  ModuleName?: string;
  /** 规格单位 */
  ParamUnit?: string;
}

declare interface DescribeCloudappLicenseRequest {
  /** 云应用实例 ID */
  CloudappId: string;
}

declare interface DescribeCloudappLicenseResponse {
  /** 主商品 License 信息 */
  MainLicense?: License;
  /** 增购项 License 信息 */
  AdditionLicenseList?: License[];
  /** 按量计费项信息 */
  DosageItems?: DosageInfo[];
  /** 资源包信息 */
  ResourcePacks?: ResourcePackLicense[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLicenseRequest {
  /** 可选过滤器 */
  Filters?: Filter[];
}

declare interface DescribeLicenseResponse {
  /** 针对上面raw的签名 */
  Token?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IssueLicenseRequest {
  /** 云应用实例 ID */
  CloudappId: string;
  /** 云应用颁发的 License 授权 ID。系统中唯一，伙伴可通过 License 颁发的订阅接口中获取 */
  LicenseId: string;
  /** License 的详细数据 */
  LicenseData: PartnerLicenseData;
  /** License 的激活模式枚举值： immediate ： 立即激活 scheduled： 指定时间激活 */
  ActivateMode?: string;
  /** 激活时间，指定时间激活时需要传该字段 */
  ActivateAt?: string;
}

declare interface IssueLicenseResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SendMeasuresRequest {
  /** 云应用实例 ID */
  CloudappId: string;
  /** 用量推送时间 */
  ReportDate: string;
  /** 用量明细列表 */
  DosageList: DosageData[];
  /** 用量推送参数，取值为云应用商品后付费项定义的推量参数（ID） */
  DosageType?: string;
}

declare interface SendMeasuresResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyLicenseRequest {
}

declare interface VerifyLicenseResponse {
  /** 软件的详细授权信息。 */
  License?: License;
  /** 当前请求服务端的时间戳，格式为RFC3339 */
  Timestamp?: string;
  /** 对License字段对应的json数据的签名 */
  Signature?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Cloudapp 云应用} */
declare interface Cloudapp {
  (): Versions;
  /** 查询云应用实例 License 数据 {@link DescribeCloudappLicenseRequest} {@link DescribeCloudappLicenseResponse} */
  DescribeCloudappLicense(data: DescribeCloudappLicenseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloudappLicenseResponse>;
  /** 获取license信息 {@link DescribeLicenseRequest} {@link DescribeLicenseResponse} */
  DescribeLicense(data?: DescribeLicenseRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLicenseResponse>;
  /** 颁发 License {@link IssueLicenseRequest} {@link IssueLicenseResponse} */
  IssueLicense(data: IssueLicenseRequest, config?: AxiosRequestConfig): AxiosPromise<IssueLicenseResponse>;
  /** 按量计费-用量推送 {@link SendMeasuresRequest} {@link SendMeasuresResponse} */
  SendMeasures(data: SendMeasuresRequest, config?: AxiosRequestConfig): AxiosPromise<SendMeasuresResponse>;
  /** 从应用软件进程验证授权信息 {@link VerifyLicenseRequest} {@link VerifyLicenseResponse} */
  VerifyLicense(data?: VerifyLicenseRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyLicenseResponse>;
}

export declare type Versions = ["2022-05-30"];

export default Cloudapp;
