/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** Credit使用情况。该结构用于 CreditUsageSet 数组中的逐周期用量。 */
declare interface CreditUsage {
  /** Budget刷新周期。枚举值：1d：按天刷新7d：按周刷新30d：按月刷新仅在 CreditUsageSet 数组元素中返回。 */
  BudgetDuration?: string | null;
  /** 下次刷新时间。用户组关联Budget且Budget设置重置周期时返回；未关联Budget或未设置重置周期时为空。 */
  BudgetResetAt?: string | null;
  /** Credit上限。用户组关联Budget且Budget设置最大预算时返回；未设置最大预算时为空。 */
  Limit?: number | null;
  /** 用户组已使用的Credit数量。 */
  Used?: number;
}

/** 过滤器条件 */
declare interface Filter {
  /** 过滤器的名称 */
  Name: string;
  /** 过滤器的值数组 */
  Values: string[];
}

/** Key信息 */
declare interface KeyInfo {
  /** 是否禁用Key */
  Blocked?: boolean;
  /** Key关联的Budget ID。未关联Budget时返回空字符串。 */
  BudgetId?: string | null;
  /** Key关联的Budget名称。未关联Budget时返回空字符串。 */
  BudgetName?: string | null;
  /** 创建时间 */
  CreatedTime?: string;
  /** Key按Budget刷新周期划分的Credit使用情况。当关联Budget配置多个刷新周期时，按1d、7d、30d顺序返回各周期用量；未关联Budget时返回空数组。 */
  CreditUsageSet?: CreditUsage[];
  /** Key的值 */
  Key?: string;
  /** Key的ID */
  KeyId?: string;
  /** Key名称 */
  KeyName?: string;
  /** 修改时间 */
  ModifiedTime?: string;
  /** 限速信息 */
  RateLimitConfig?: RateLimitConfigForKey;
  /** Key状态枚举值：Active： 正常 */
  Status?: string;
  /** 标签 */
  Tags?: TagInfo[];
  /** 所属的用户组ID */
  UserGroupId?: string;
  /** 所属的用户组名称 */
  UserGroupName?: string;
}

/** 限速配置 */
declare interface RateLimitConfigForKey {
  /** 最大并发请求数量单位：次 */
  MaxParallelRequest?: number;
  /** 每分钟限制的请求数量单位：次/分钟 */
  RPM?: number;
  /** 每分钟限制的Token数量单位：个/分钟 */
  TPM?: number;
}

/** 模型路由实例的标签信息 */
declare interface TagInfo {
  /** 标签的键 */
  TagKey: string;
  /** 标签的值 */
  TagValue: string;
}

declare interface DescribeKeysRequest {
  /** 模型路由实例ID */
  ModelRouterId: string;
  /** 过滤列表支持：KeyName、BudgetId、tag-key、tag:<tag-key>。 */
  Filters?: Filter[];
  /** API Key的ID列表 */
  KeyIds?: string[];
  /** 本次查询限制的数量取值范围：[1, 100]默认值：20 */
  Limit?: number;
  /** 本次查询偏移量 */
  Offset?: number;
}

declare interface DescribeKeysResponse {
  /** API Key列表 */
  Keys?: KeyInfo[];
  /** 符合条件的总数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Cmr 模型路由} */
declare interface Cmr {
  (): Versions;
  /** 查询指定模型路由实例的API Key列表 {@link DescribeKeysRequest} {@link DescribeKeysResponse} */
  DescribeKeys(data: DescribeKeysRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeKeysResponse>;
}

export declare type Versions = ["2018-03-17"];

export default Cmr;
