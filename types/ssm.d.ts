/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 凭据关联产品时被赋予的权限 */
declare interface ProductPrivilegeUnit {
  /** 权限名称。权限名称，当前可选：GlobalPrivilegesDatabasePrivilegesTablePrivilegesColumnPrivileges当权限为DatabasePrivileges时，必须通过参数Database指定数据库名；当权限为TablePrivileges时，必须通过参数Database和TableName指定数据库名以及数据库中的表名；当权限为ColumnPrivileges时，必须通过参数Database、TableName和ColumnName指定数据库、数据库中的表名以及表中的列名。 */
  PrivilegeName: string;
  /** 权限列表。对于Mysql产品来说，可选权限值为：1. GlobalPrivileges 中权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "PROCESS", "DROP","REFERENCES","INDEX","ALTER","SHOW DATABASES","CREATE TEMPORARY TABLES","LOCK TABLES","EXECUTE","CREATE VIEW","SHOW VIEW","CREATE ROUTINE","ALTER ROUTINE","EVENT","TRIGGER"。注意，不传该参数表示清除该权限。2. DatabasePrivileges 权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "DROP","REFERENCES","INDEX","ALTER","CREATE TEMPORARY TABLES","LOCK TABLES","EXECUTE","CREATE VIEW","SHOW VIEW","CREATE ROUTINE","ALTER ROUTINE","EVENT","TRIGGER"。注意，不传该参数表示清除该权限。3. TablePrivileges 权限的可选值为：权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "DROP","REFERENCES","INDEX","ALTER","CREATE VIEW","SHOW VIEW", "TRIGGER"。注意，不传该参数表示清除该权限。4. ColumnPrivileges 权限的可选值为："SELECT","INSERT","UPDATE","REFERENCES"。注意，不传该参数表示清除该权限。 */
  Privileges: string[];
  /** 仅当PrivilegeName为DatabasePrivileges时这个值才有效。 */
  Database?: string;
  /** 仅当PrivilegeName为TablePrivileges时这个值才有效，并且此时需要填充Database显式指明所在的数据库实例。 */
  TableName?: string;
  /** 仅当PrivilegeName为ColumnPrivileges时这个值才生效，并且此时必须填充：Database - 显式指明所在的数据库实例。TableName - 显式指明所在表 */
  ColumnName?: string;
  /** 仅当PrivilegeName为SchemaPrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  SchemaName?: string;
  /** 仅当PrivilegeName为SequencePrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  SequenceName?: string;
  /** 仅当PrivilegeName为ProcedurePrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  ProcedureName?: string;
  /** 仅当PrivilegeName为TypePrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  TypeName?: string;
  /** 仅当PrivilegeName为FunctionPrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  FunctionName?: string;
  /** 仅当PrivilegeName为ViewPrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  ViewName?: string;
  /** 仅当PrivilegeName为MatviewPrivileges时这个值才生效，并且此时必须填充：目前仅postgresSQL需要 */
  MatviewName?: string;
}

/** 凭据账户信息 */
declare interface SecretAccount {
  /** 凭据拥有者账号的主账号 UIN。 */
  AccountUin?: string;
  /** 凭据拥有者账号的名称。拥有者为请求者本人（单账号场景）时，没有名称数据来源，返回空字符串。 */
  AccountName?: string;
  /** 凭据拥有者账号的 AppID。 */
  AccountAppID?: string;
}

/** 凭据对应的账户信息(用户名、主机、版本号、轮转时间) */
declare interface SecretAccountInfo {
  /** 账户名称 */
  AccountName?: string;
  /** 账户登录主机 */
  Host?: string[];
  /** 账号状态（生效中/待轮转） */
  Version?: string;
  /** 账号轮转时间 */
  RotatedTime?: string;
}

/** 凭据的基础信息 */
declare interface SecretMetadata {
  /** 凭据名称 */
  SecretName?: string;
  /** 凭据的描述信息 */
  Description?: string;
  /** 用于加密凭据的KMS KeyId */
  KmsKeyId?: string;
  /** 创建者UIN */
  CreateUin?: number;
  /** 凭据状态，取值如下：枚举值：Enabled： 凭据已启用Disabled： 凭据已禁用PendingDelete： 计划删除中PendingCreate： 云产品凭据创建中CreateFailed： 云产品凭据创建失败Deleting： 云产品凭据异步删除中DeleteFailed： 云产品凭据异步删除失败 */
  Status?: string;
  /** 凭据删除日期，对于status为PendingDelete 的有效，unix时间戳 */
  DeleteTime?: number;
  /** 凭据创建时间，unix时间戳 */
  CreateTime?: number;
  /** 用于加密凭据的KMS CMK类型，DEFAULT 表示SecretsManager 创建的默认密钥， CUSTOMER 表示用户指定的密钥 */
  KmsKeyType?: string;
  /** 1:--开启轮转；0--禁止轮转 */
  RotationStatus?: number;
  /** 下一次轮转开始时间，unix 时间戳 */
  NextRotationTime?: number;
  /** 0 -- 用户自定义凭据；1 -- 云产品凭据；2 -- SSH密钥对凭据；3 -- 云API密钥对凭据；4 -- Redis类型凭据； */
  SecretType?: number;
  /** 云产品名称，仅在SecretType为1，即凭据类型为云产品凭据时生效 */
  ProductName?: string;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对凭据的名称。 */
  ResourceName?: string;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所属的项目ID。 */
  ProjectID?: number;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所关联的CVM实例ID。 */
  AssociatedInstanceIDs?: string[];
  /** 当凭据类型为云API密钥对凭据时，此字段有效，用于表示云API密钥对所属的用户UIN。 */
  TargetUin?: number;
  /** 轮转的频率，以天作为单位，在轮转开启状态下生效。 */
  RotationFrequency?: number;
  /** 云产品凭据对应的云产品实例 ID 号。 */
  ResourceID?: string;
  /** 用户指定的轮转开始时间。 */
  RotationBeginTime?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥加密1： 软密钥加密默认值：0 */
  EncryptType?: number;
  /** 凭据密钥加密切换中 */
  EncryptSwitching?: boolean;
  /** 创建者 UIN 字符串 */
  CreateUinString?: string;
  /** 所属者 UIN 字符串用以兼容uint64,防止精度丢失 */
  TargetUinString?: string;
  /** 凭据归属账号信息 */
  Owner?: SecretAccount;
}

/** 标签键和标签值 */
declare interface Tag {
  /** 标签键 */
  TagKey: string;
  /** 标签值 */
  TagValue: string;
}

/** 标签过滤器 */
declare interface TagFilter {
  /** 标签键 */
  TagKey: string;
  /** 标签值。标签值 */
  TagValue?: string[];
}

/** 凭据版本号列表信息 */
declare interface VersionInfo {
  /** 版本号 */
  VersionId?: string;
  /** 创建时间，unix时间戳。 */
  CreateTime?: number;
  /** 该版本持有的公开版本标签列表，用于查看标签指向。自定义、云产品及 Redis/MongoDB 凭据在版本列表中返回此字段，仅包含 Stage_Current；无标签时返回空数组 []。 */
  VersionStages?: string[];
}

declare interface CreateProductSecretRequest {
  /** 凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。 */
  SecretName: string;
  /** 创建的云产品账号名称。入参限制：以字母开头，只能包含字母、数字和下划线；长度不能超过对应云产品账号名的最大长度，并需为轮转账号名预留 _r 后缀所占的 2 个字符。 */
  UserNamePrefix: string;
  /** 凭据所绑定的云产品名称，如Mysql，可以通过DescribeSupportedProducts接口获取所支持的云产品名称。 */
  ProductName: string;
  /** 云产品实例ID。取值参考：DescribeInstanceInfoDescribeDBInstancesDescribeInstancesDescribeInstances实例ID为凭据所绑定云产品的实例ID，请通过对应云产品的实例查询接口获取；PostgreSQL、TDSQL-C 等产品可在对应产品的控制台实例列表中查看。 */
  InstanceID: string;
  /** 账号的域名，IP形式，支持填入%。 */
  Domains: string[];
  /** 将凭据与云产品实例绑定时，需要授予的权限列表。 */
  PrivilegesList: ProductPrivilegeUnit[];
  /** 描述信息，用于详细描述用途等，最大支持2048字节。 */
  Description?: string;
  /** 指定对凭据进行加密的KMS CMK。如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。您也可以指定在同region 下自行创建的KMS CMK进行加密。 */
  KmsKeyId?: string;
  /** 标签列表。 */
  Tags?: Tag[];
  /** 用户自定义的开始轮转时间，格式：2006-01-02 15:04:05。当EnableRotation为True时，此参数必填。 */
  RotationBeginTime?: string;
  /** 是否开启轮转True -- 开启False -- 不开启如果不指定，默认为False。 */
  EnableRotation?: boolean;
  /** 轮转周期，以天为单位，默认为1天。 */
  RotationFrequency?: number;
  /** KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。取值参考：DescribeClusters可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。 */
  KmsHsmClusterId?: string;
  /** 账户备注 */
  AccountRemark?: string;
  /** 数据库账号类型，目前仅在创建sqlserver凭据场景会使用到，仅支持L3枚举值：L3： 普通权限账号 */
  AccountType?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥1： 软件密钥默认值：0 */
  EncryptType?: number;
  /** 创建的凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，在当前账号下创建凭据；为其他账号创建凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface CreateProductSecretResponse {
  /** 创建的凭据名称。 */
  SecretName?: string;
  /** 标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误。 */
  TagCode?: number;
  /** 标签操作的返回信息。 */
  TagMsg?: string;
  /** 创建云产品凭据异步任务ID号。 */
  FlowID?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSSHKeyPairSecretRequest {
  /** 凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。 */
  SecretName: string;
  /** 密钥对创建后所属的项目ID。 */
  ProjectId: number;
  /** 描述信息，用于详细描述用途等，最大支持2048字节。 */
  Description?: string;
  /** 指定对凭据进行加密的KMS CMK。如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。您也可以指定在同region 下自行创建的KMS CMK进行加密。 */
  KmsKeyId?: string;
  /** 标签列表。 */
  Tags?: Tag[];
  /** 用户自定义输入的SSH密钥对的名称，可由数字，字母和下划线组成，只能以数字和字母开头，长度不超过25个字符。 */
  SSHKeyName?: string;
  /** KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。取值参考：DescribeClusters可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。 */
  KmsHsmClusterId?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥1： 软件密钥默认值：0 */
  EncryptType?: number;
  /** 创建凭据的目标腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，在当前账号下创建；为其他账号创建时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface CreateSSHKeyPairSecretResponse {
  /** 创建的凭据名称。 */
  SecretName?: string;
  /** 创建的SSH密钥ID。 */
  SSHKeyID?: string;
  /** 创建的SSH密钥名称。 */
  SSHKeyName?: string;
  /** 标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误 */
  TagCode?: number;
  /** 标签操作的返回信息。 */
  TagMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSecretRequest {
  /** 凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。一旦创建不可修改。 */
  SecretName: string;
  /** 凭据版本，查询凭据信息时需要根据SecretName 和 VersionId进行查询，最长64 字节，使用字母、数字或者 - _ . 的组合并且以字母或数字开头。若为空，则使用默认的初始凭据版本号。可选，若为空或该凭据为云产品类凭据，则该版本号默认为 SSM_Current。 */
  VersionId?: string;
  /** 描述信息，用于详细描述用途等，最大支持2048字节。 */
  Description?: string;
  /** 指定对凭据进行加密的KMS CMK。如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。您也可以指定在同region 下自行创建的KMS CMK进行加密。 */
  KmsKeyId?: string;
  /** 凭据类型，默认为0自定义凭据。 */
  SecretType?: number;
  /** 二进制凭据信息base64编码后的明文。SecretBinary 和 SecretString 必须且只能设置一个，最大支持32KB字节。 */
  SecretBinary?: string;
  /** 文本类型凭据信息明文（不需要进行base64编码）。SecretBinary 和 SecretString 必须且只能设置一个，最大支持32KB字节。 */
  SecretString?: string;
  /** JSON 格式字符串，用于指定特定凭据类型的额外配置。 */
  AdditionalConfig?: string;
  /** 标签列表 */
  Tags?: Tag[];
  /** KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。取值参考：DescribeClusters可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。 */
  KmsHsmClusterId?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥加密1： 软密钥加密 */
  EncryptType?: number;
  /** 凭据所属的目标账号 UIN。参数格式：不含空格、无前导零的正十进制主账号 UIN。不传或为空时，在当前账号下创建；指定其他账号时，需要满足多账号管理授权及共享套餐等条件。 */
  OwnerUin?: string;
}

declare interface CreateSecretResponse {
  /** 新创建的凭据名称。 */
  SecretName?: string;
  /** 新创建的凭据版本。 */
  VersionId?: string;
  /** 标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误 */
  TagCode?: number;
  /** 标签操作的返回信息 */
  TagMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateServiceRequest {
  /** 仅支持 PostPay，区分大小写枚举值：PostPay： 后付费 按量计费模式仅支持 PostPay，区分大小写 */
  PayMode: string;
  /** 客户端生成的创建请求标识。同一次逻辑创建发生重试时，须使用相同的值。参数格式：1～64 个可见 ASCII 字符（! 至 ~）。入参限制：必填；不能含空格、中文或控制字符。建议使用 ssm-<UUID>，不要包含密钥或个人信息。默认值：留空，由调用方生成；不要设置固定默认值。SSM 将其透传给计费侧，不存储或返回。订单状态不明时先核单，再决定是否用原值重试。 */
  ClientToken: string;
}

declare interface CreateServiceResponse {
  /** SSM 服务资源 ID，供调用方保存并标识该服务资源。参数格式：一期后付费为 ssm_ 加 AppId，如 ssm_1250000000。默认值：留空。返回时资源可能仍在发货，不代表服务已可用。 */
  ResourceId?: string;
  /** 计费交易订单号，用于核对本次开通订单参数格式：留空；不承诺固定长度或纯数字格式。默认值：留空。来自计费返回的订单号；订单形成不代表发货完成。 */
  OrderId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecretRequest {
  /** 指定需要删除的凭据名称。 */
  SecretName: string;
  /** 指定计划删除日期，单位（天），0（默认）表示立即删除， 1-30 表示预留的天数，超出该日期之后彻底删除。当凭据类型为SSH密钥对凭据时，此字段只能取值只能为0。 */
  RecoveryWindowInDays?: number;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，取值：True -- 表示不仅仅清理此凭据中存储的SSH密钥信息，还会将SSH密钥对从CVM侧进行清理。注意，如果SSH密钥此时绑定了CVM实例，那么会清理失败。False -- 表示仅仅清理此凭据中存储的SSH密钥信息，不在CVM侧进行清理。 */
  CleanSSHKey?: boolean;
  /** 删除模式枚举值：0： 仅删除凭据1： 删除凭据和账号默认值为 0。值为 1 仅支持部分云产品凭据（SecretType 为 1 或 4）；PostgreSQL 和 MongoDB 不支持。对拟删除且非受保护的云账号，若被其他凭据引用会拒绝删除。 */
  DeleteMode?: number;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，删除该账号下的凭据。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface DeleteSecretResponse {
  /** 指定删除的凭据名称。 */
  SecretName?: string;
  /** 删除时间的 Unix 时间戳。单位：秒计划删除时为计划删除时间；同步立即删除时为请求处理时间；异步删除时为任务接收时间，SSM 删除任务状态可通过 FlowID 查询。 */
  DeleteTime?: number;
  /** 异步删除任务 ID异步删除任务提交后返回，可用于调用 DescribeAsyncRequestInfo 查询 SSM 删除任务状态；同步删除和计划删除不返回此字段。云账号清理另行异步执行，SSM 任务成功不代表云账号已删除。 */
  FlowID?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSecretVersionRequest {
  /** 指定凭据名称。 */
  SecretName: string;
  /** 指定该名称下需要删除的凭据的版本号。仅支持删除自定义凭据版本。目标版本持有 Stage_Current 时返回 FailedOperation，须先通过 UpdateSecret 将标签迁移到其他已有版本。同一凭据的多个版本持有 Stage_Current 时也返回 FailedOperation，须先通过 UpdateSecret 修复重复绑定。存在并发写入或轮转等操作、未取得共享写锁时返回 OperationDenied。 */
  VersionId: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface DeleteSecretVersionResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 凭据版本号。 */
  VersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAsyncRequestInfoRequest {
  /** 异步任务ID号 */
  FlowID: number;
  /** 异步任务所属凭据的腾讯云主账号 UIN。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，查询当前账号的任务；查询其他账号的任务时，需指定任务所属账号，并满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface DescribeAsyncRequestInfoResponse {
  /** 0:处理中，1:处理成功，2:处理失败 */
  TaskStatus?: number;
  /** 任务描述信息。 */
  Description?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRotationDetailRequest {
  /** 指定需要获取凭据轮转详细信息的凭据名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface DescribeRotationDetailResponse {
  /** 是否允许轮转，true表示开启轮转，false表示禁止轮转。 */
  EnableRotation?: boolean;
  /** 凭据配置的轮转周期。云产品凭据和访问密钥凭据以天为单位。 */
  Frequency?: number;
  /** 最近一次轮转的时间，显式可见的时间字符串，格式 2006-01-02 15:04:05。 */
  LatestRotateTime?: string;
  /** 下一次开始轮转的时间，显式可见的时间字符串，格式 2006-01-02 15:04:05。 */
  NextRotateBeginTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeRotationHistoryRequest {
  /** 指定需要获取凭据轮转历史的凭据名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，查询当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface DescribeRotationHistoryResponse {
  /** 版本号列表 */
  VersionIDs?: string[];
  /** 版本号个数，可以给用户展示的版本号个数上限为10个。 */
  TotalCount?: number;
  /** 凭据对应账号相关信息云产品凭据可返回当前、上一及历史轮转版本对应的账号信息。个别版本的账号信息获取失败时可能被跳过；无账号信息时该字段可能不返回。该列表与 VersionIDs 的数量不一定相同。 */
  AccountInfoList?: SecretAccountInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSecretRequest {
  /** 指定需要获取凭据详细信息的凭据名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface DescribeSecretResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 凭据描述信息。 */
  Description?: string;
  /** 用于加密的KMS CMK ID。 */
  KmsKeyId?: string;
  /** 创建者UIN。 */
  CreateUin?: number;
  /** 凭据状态：Enabled、Disabled、PendingDelete, Creating, Failed。 */
  Status?: string;
  /** 删除日期，unix 时间戳，非计划删除状态的凭据为0。 */
  DeleteTime?: number;
  /** 创建日期。 */
  CreateTime?: number;
  /** 0 -- 用户自定义凭据类型；1 -- 数据库凭据类型；2 -- SSH密钥对凭据类型；3 -- 云API密钥（AKSK）凭据类型（使用此功能需要联系云助手单独开启白名单）；4 -- Redis类型凭据。 */
  SecretType?: number;
  /** 云产品名称。 */
  ProductName?: string;
  /** 云产品实例ID。 */
  ResourceID?: string;
  /** 是否开启轮转：True -- 开启轮转；False -- 关闭轮转。 */
  RotationStatus?: boolean;
  /** 轮转周期，默认以天为单位。 */
  RotationFrequency?: number;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对凭据的名称。 */
  ResourceName?: string;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所属的项目ID。 */
  ProjectID?: number;
  /** 当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所关联的CVM实例ID。 */
  AssociatedInstanceIDs?: string[];
  /** 当凭据类型为云API密钥对凭据时，此字段有效，用于表示此云API密钥对所属的用户UIN。 */
  TargetUin?: number;
  /** 凭据额外配置 */
  AdditionalConfig?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥加密1： 软密钥加密默认值：0 */
  EncryptType?: number;
  /** 凭据更新状态 */
  EncryptSwitching?: boolean;
  /** 创建者 uin 字符串 */
  CreateUinString?: string;
  /** 所属用户UIN 字符串 */
  TargetUinString?: string;
  /** 对应云产品的账号信息 */
  AccountInfoList?: SecretAccountInfo[];
  /** 下次轮转日期。参数格式：YYYY-MM-DD开启轮转且可计算下次轮转日期时返回。 */
  NextRotationTime?: string;
  /** 凭据所属账号信息。账号名称无法获取时可能为空。 */
  Owner?: SecretAccount;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSupportedProductsRequest {
}

declare interface DescribeSupportedProductsResponse {
  /** 支持的所有云产品列表。每种云产品与凭据类型的对应关系如下：当SecretType为1时，支持的云产品列表包括：Mysql、Tdsql-mysql、Tdsql_C_Mysql；当SecretType为2时，支持的产品列表为：Cvm；当SecretType为3时，支持的产品列表为：Cam（此功能的使用需要联系云助手单独开始白名单）；当SecretType为4时，支持的产品列表为：Redis。 */
  Products?: string[];
  /** 支持的产品个数 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableSecretRequest {
  /** 指定停用的凭据名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，停用该账号下的凭据。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface DisableSecretResponse {
  /** 停用的凭据名称。 */
  SecretName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableSecretRequest {
  /** 指定启用凭据的名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，启用该账号下的凭据。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface EnableSecretResponse {
  /** 启用的凭据名称。 */
  SecretName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetRegionsRequest {
}

declare interface GetRegionsResponse {
  /** region列表。 */
  Regions: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSSHKeyPairValueRequest {
  /** 凭据名称，此凭据只能为SSH密钥对凭据类型。读取本人凭据时，SecretName 与 SSHKeyId 至少填写一项；读取其他账号分享的凭据时，必须填写 SecretName。两者同时填写时须对应同一凭据。 */
  SecretName?: string;
  /** 密钥对ID，是云服务器中密钥对的唯一标识。 */
  SSHKeyId?: string;
  /** 凭据所属账号的 AppId。默认值：0读取其他账号分享的凭据时，填写分享方的 AppId，并同时传入 SecretName；需满足分享授权及相关账号关系要求。不传、传 0 或传入当前账号 AppId 时，读取当前账号的凭据。 */
  SecretOwnerAppId?: number;
}

declare interface GetSSHKeyPairValueResponse {
  /** SSH密钥对ID。 */
  SSHKeyID?: string;
  /** 公钥明文，使用base64编码。 */
  PublicKey?: string;
  /** 私钥明文，使用base64编码 */
  PrivateKey?: string;
  /** 此密钥对所属的项目ID。 */
  ProjectID?: number;
  /** SSH密钥对的描述信息。用户可以在CVM侧控制台对密钥对的描述信息进行修改。 */
  SSHKeyDescription?: string;
  /** SSH密钥对的名称。用户可以在CVM侧控制台对密钥对的名称进行修改。 */
  SSHKeyName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetSecretValueRequest {
  /** 指定凭据的名称。 */
  SecretName: string;
  /** 指定要读取的凭据版本号。仅传 VersionId 时按该版本号精确读取；云产品及 Redis/MongoDB 凭据可通过 SSM_Current 读取当前版本。入参限制：同时指定 VersionStage 时，两者必须指向同一版本，否则返回 ResourceNotFound。自定义、云产品及 Redis/MongoDB 凭据在 VersionId 和 VersionStage 均未指定时，默认读取 Stage_Current 标签指向的版本；未设置该标签返回 InvalidParameterValue，不回退到 SSM_Current。 */
  VersionId?: string;
  /** 用于加密返回凭据值的 PEM 格式公钥，支持 RSA 2048 和 SM2。未指定时，凭据值按原有方式返回。 */
  EncryptionPublicKey?: string;
  /** 非对称加密算法，仅在指定 EncryptionPublicKey 时生效。支持 SM2、SM2_C1C3C2_ASN1、RSAES_PKCS1_V1_5、RSAES_OAEP_SHA_1、RSAES_OAEP_SHA_256，默认值为 SM2。 */
  EncryptionAlgorithm?: string;
  /** 用于选择凭据版本的标签。支持自定义、云产品及 Redis/MongoDB 凭据。枚举值：Stage_Current： 读取用户设置的当前版本标签所绑定的版本。标签不会自动设置，也不会跟随账号迁移。仅支持 Stage_Current，大小写敏感。仅传标签时按绑定关系取值；与 VersionId 同时传入时必须指向同一版本。两者均不传时默认解析 Stage_Current，未设置该标签返回 InvalidParameterValue。 */
  VersionStage?: string;
}

declare interface GetSecretValueResponse {
  /** 凭据的名称。 */
  SecretName?: string;
  /** 该凭据对应的版本号。 */
  VersionId?: string;
  /** 在创建凭据(CreateSecret)时，如果指定的是二进制数据，则该字段为返回结果，并且使用base64进行编码，应用方需要进行base64解码后获取原始数据。SecretBinary和SecretString只有一个不为空。 */
  SecretBinary?: string;
  /** 在创建凭据(CreateSecret)时，如果指定的是普通文本数据，则该字段为返回结果。SecretBinary和SecretString只有一个不为空。 */
  SecretString?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetServiceStatusRequest {
}

declare interface GetServiceStatusResponse {
  /** true表示服务已开通，false 表示服务尚未开通。 */
  ServiceEnabled?: boolean;
  /** 服务不可用类型： 0-未购买，1-正常， 2-欠费停服， 3-资源释放。 */
  InvalidType?: number;
  /** true表示用户已经可以使用密钥安全托管功能，false表示用户暂时不能使用密钥安全托管功能。 */
  AccessKeyEscrowEnabled?: boolean;
  /** 过期时间 */
  ExpireTime?: string;
  /** 计算性能限制 */
  QPSLimit?: number;
  /** 凭据个数限制 */
  SecretLimit?: number;
  /** 付费模式 */
  PayModel?: string;
  /** 自动续费标识，0:手动续费 1:自动续费 2:到期不续 */
  RenewFlag?: number;
  /** 资源id */
  ResourceId?: string;
  /** 已托管凭据个数 */
  TotalCount?: number;
  /** 预付费购买 SSM 资源的地域 ID */
  ResourceRegion?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListSecretVersionIdsRequest {
  /** 凭据名称 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface ListSecretVersionIdsResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 凭据版本信息列表，包含版本号、创建时间及支持类型的版本标签。自定义、云产品及 Redis/MongoDB 凭据的每个版本返回 VersionStages，用于查看 Stage_Current 的绑定。仅返回 Stage_Current。 */
  Versions?: VersionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ListSecretsRequest {
  /** 查询列表的起始位置，以0开始，不设置默认为0。 */
  Offset?: number;
  /** 单次查询返回的最大数量。不传或传 0 时使用默认值 10。当 OwnerUinList 包含其他账号时，最大值为 100，超过 100 返回 InvalidParameterValue。 */
  Limit?: number;
  /** 根据创建时间的排序方式，0或者不设置则使用降序排序， 1 表示升序排序。 */
  OrderType?: number;
  /** 根据凭据状态进行过滤。默认为0表示查询全部。1 -- 表示查询Enabled 凭据列表。2 -- 表示查询Disabled 凭据列表。3 -- 表示查询PendingDelete 凭据列表。4 -- 表示PendingCreate。5 -- 表示CreateFailed。其中状态PendingCreate和CreateFailed只有在SecretType为云产品凭据时生效 */
  State?: number;
  /** 根据凭据名称进行过滤，为空表示不过滤。 */
  SearchSecretName?: string;
  /** 标签过滤条件。 */
  TagFilters?: TagFilter[];
  /** 0 -- 表示用户自定义凭据，默认为0。1 -- 表示用户云产品凭据。2 -- 表示SSH密钥对凭据。3 -- 表示云API密钥对凭据。 */
  SecretType?: number;
  /** 此参数仅在SecretType参数值为1时生效，当SecretType值为1时：如果ProductName值为空，则表示查询所有类型的云产品凭据；如果ProductName值为某个指定的云产品值如Mysql时，则表示查询Mysql数据库凭据；如果ProductName值为多个云产品值，如：Mysql,Tdsql-mysql,Tdsql_C_Mysql（多个值以英文逗号,分隔开）则表示查询三种云产品类型的凭据；支持的云产品列表请通过接口：DescribeSupportedProducts进行查询。 */
  ProductName?: string;
  /** 凭据加密类型枚举值：0： KMS 密钥加密1： 软密钥加密默认值：0 */
  EncryptType?: number;
  /** 云产品实例 ID */
  InstanceID?: string;
  /** 指定需要查询的凭据所属账号主账号 UIN 列表。不传或传空列表时，仅查询当前账号的凭据。传入其他账号时，仅查询列表中指定账号的凭据；如需同时查询当前账号，须在列表中显式包含当前账号 UIN。入参限制：每项为有效的数字 UIN 字符串，列表最多 100 项，重复项也计入数量限制。查询其他账号须具备相应的多账号管理权限。 */
  OwnerUinList?: string[];
}

declare interface ListSecretsResponse {
  /** 根据State和SearchSecretName 筛选的凭据总数。 */
  TotalCount?: number;
  /** 返回凭据信息列表。 */
  SecretMetadatas?: SecretMetadata[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PutSecretValueRequest {
  /** 指定需要增加版本的凭据名称。 */
  SecretName: string;
  /** 指定新增凭据版本的版本号。可选，未指定时由系统生成 UUID v4，并通过响应 VersionId 返回。参数格式：最长64字节，使用字母、数字或 - _ . 的组合，并以字母或数字开头。省略 VersionId 的每次调用都会生成新版本。需要识别同一版本或处理重试时，由调用方生成并复用 VersionId；已有版本号返回 ResourceInUse.VersionIdExists。 */
  VersionId?: string;
  /** 二进制凭据信息，使用base64编码。SecretBinary 和 SecretString 必须且只能设置一个。 */
  SecretBinary?: string;
  /** 文本类型凭据信息明文（不需要进行base64编码），SecretBinary 和 SecretString 必须且只能设置一个。 */
  SecretString?: string;
  /** 为新增版本设置版本标签，仅支持 Stage_Current，大小写敏感。本接口仅支持自定义凭据。入参限制：SecretString 和 SecretBinary 必须且只能指定一个非空值。 */
  VersionStage?: string;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，向该账号下的凭据新增版本。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface PutSecretValueResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 新增加的版本号。 */
  VersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RestoreSecretRequest {
  /** 指定需要恢复的凭据名称。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，恢复该账号下计划删除中的凭据。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface RestoreSecretResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RotateProductSecretRequest {
  /** 需要轮转的凭据名。 */
  SecretName: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。不支持跨账号轮转访问密钥凭据。 */
  OwnerUin?: string;
}

declare interface RotateProductSecretResponse {
  /** 当凭据类型为云产品凭据时（即SecretType为1，如MySQL、Tdsql等托管凭据）此字段有效，返回轮转异步任务ID号。 */
  FlowID?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateDescriptionRequest {
  /** 指定需要更新描述信息的凭据名。 */
  SecretName: string;
  /** 新的描述信息，最大长度2048个字节。 */
  Description: string;
  /** 凭据所属腾讯云主账号 UIN。指定其他账号时，更新该账号下凭据的描述信息。参数格式：规范的十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。 */
  OwnerUin?: string;
}

declare interface UpdateDescriptionResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateRotationStatusRequest {
  /** 云产品凭据名称。 */
  SecretName: string;
  /** 是否开启轮转。枚举值：true： 开启轮转false： 禁止轮转 */
  EnableRotation: boolean;
  /** 轮转周期，以天为单位。开启轮转时需传入符合该凭据类型要求的周期。 */
  Frequency?: number;
  /** 用户设置的期望开始轮转时间。开启轮转时，不填则使用当前时间。参数格式：YYYY-MM-DD hh:mm:ss入参限制：传入时须晚于当前时间。 */
  RotationBeginTime?: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface UpdateRotationStatusResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateSecretRequest {
  /** 指定需要更新凭据内容的名称。 */
  SecretName: string;
  /** 指定需要更新内容或设置版本标签的已有版本号，必填。指定 VersionStage 时，将该标签迁移到此版本。目标版本不存在返回 ResourceNotFound；凭据处于 PendingCreate 或 CreateFailed 状态时返回 FailedOperation。 */
  VersionId: string;
  /** 新的二进制凭据内容，须使用 Base64 编码，仅自定义凭据支持通过本接口更新内容。入参限制：未指定 VersionStage 时，SecretString 和 SecretBinary 必须且只能一个非空；指定 VersionStage 时可均不传以仅迁移标签，但不能同时非空。云产品及 Redis/MongoDB 凭据须省略两项内容。 */
  SecretBinary?: string;
  /** 新的文本凭据内容，无需 Base64 编码，仅自定义凭据支持通过本接口更新内容。入参限制：未指定 VersionStage 时，SecretString 和 SecretBinary 必须且只能一个非空；指定 VersionStage 时可均不传以仅迁移标签，但不能同时非空。云产品及 Redis/MongoDB 凭据须省略两项内容。 */
  SecretString?: string;
  /** 将 Stage_Current 标签设置或迁移到 VersionId 指定的已有版本，大小写敏感。入参限制：支持自定义、云产品及 Redis/MongoDB 凭据；VersionId 必填。自定义凭据可仅设置标签，也可同时更新内容；SecretString 和 SecretBinary 不能同时非空。云产品及 Redis/MongoDB 仅支持标签操作，两项内容均须省略。标签绑定版本号，原轮转流程保持不变；绑定历史版本不保证账密仍有效。 */
  VersionStage?: string;
  /** 凭据所属腾讯云主账号 UIN。参数格式：十进制主账号 UIN 字符串。不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。 */
  OwnerUin?: string;
}

declare interface UpdateSecretResponse {
  /** 凭据名称。 */
  SecretName?: string;
  /** 凭据版本号。 */
  VersionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Ssm 凭据管理系统} */
declare interface Ssm {
  (): Versions;
  /** 创建云产品凭据 {@link CreateProductSecretRequest} {@link CreateProductSecretResponse} */
  CreateProductSecret(data: CreateProductSecretRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProductSecretResponse>;
  /** 创建SSH密钥对凭据 {@link CreateSSHKeyPairSecretRequest} {@link CreateSSHKeyPairSecretResponse} */
  CreateSSHKeyPairSecret(data: CreateSSHKeyPairSecretRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSSHKeyPairSecretResponse>;
  /** 创建凭据 {@link CreateSecretRequest} {@link CreateSecretResponse} */
  CreateSecret(data: CreateSecretRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSecretResponse>;
  /** 开通 SSM 服务 {@link CreateServiceRequest} {@link CreateServiceResponse} */
  CreateService(data: CreateServiceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateServiceResponse>;
  /** 删除凭据信息 {@link DeleteSecretRequest} {@link DeleteSecretResponse} */
  DeleteSecret(data: DeleteSecretRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecretResponse>;
  /** 删除指定版本的凭据 {@link DeleteSecretVersionRequest} {@link DeleteSecretVersionResponse} */
  DeleteSecretVersion(data: DeleteSecretVersionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSecretVersionResponse>;
  /** 查询异步任务的执行结果 {@link DescribeAsyncRequestInfoRequest} {@link DescribeAsyncRequestInfoResponse} */
  DescribeAsyncRequestInfo(data: DescribeAsyncRequestInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAsyncRequestInfoResponse>;
  /** 查询凭据轮转详情 {@link DescribeRotationDetailRequest} {@link DescribeRotationDetailResponse} */
  DescribeRotationDetail(data: DescribeRotationDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRotationDetailResponse>;
  /** 查询凭据轮转历史版本 {@link DescribeRotationHistoryRequest} {@link DescribeRotationHistoryResponse} */
  DescribeRotationHistory(data: DescribeRotationHistoryRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeRotationHistoryResponse>;
  /** 获取凭据详细信息 {@link DescribeSecretRequest} {@link DescribeSecretResponse} */
  DescribeSecret(data: DescribeSecretRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSecretResponse>;
  /** 查询支持的云产品列表 {@link DescribeSupportedProductsRequest} {@link DescribeSupportedProductsResponse} */
  DescribeSupportedProducts(data?: DescribeSupportedProductsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSupportedProductsResponse>;
  /** 停用凭据 {@link DisableSecretRequest} {@link DisableSecretResponse} */
  DisableSecret(data: DisableSecretRequest, config?: AxiosRequestConfig): AxiosPromise<DisableSecretResponse>;
  /** 启用凭据 {@link EnableSecretRequest} {@link EnableSecretResponse} */
  EnableSecret(data: EnableSecretRequest, config?: AxiosRequestConfig): AxiosPromise<EnableSecretResponse>;
  /** 获取控制台展示region列表 {@link GetRegionsRequest} {@link GetRegionsResponse} */
  GetRegions(data?: GetRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<GetRegionsResponse>;
  /** 获取SSH密钥对凭据明文 {@link GetSSHKeyPairValueRequest} {@link GetSSHKeyPairValueResponse} */
  GetSSHKeyPairValue(data?: GetSSHKeyPairValueRequest, config?: AxiosRequestConfig): AxiosPromise<GetSSHKeyPairValueResponse>;
  /** 获取凭据明文 {@link GetSecretValueRequest} {@link GetSecretValueResponse} */
  GetSecretValue(data: GetSecretValueRequest, config?: AxiosRequestConfig): AxiosPromise<GetSecretValueResponse>;
  /** 获取用户服务开通状态 {@link GetServiceStatusRequest} {@link GetServiceStatusResponse} */
  GetServiceStatus(data?: GetServiceStatusRequest, config?: AxiosRequestConfig): AxiosPromise<GetServiceStatusResponse>;
  /** 获取指定凭据下的版本列表信息。 {@link ListSecretVersionIdsRequest} {@link ListSecretVersionIdsResponse} */
  ListSecretVersionIds(data: ListSecretVersionIdsRequest, config?: AxiosRequestConfig): AxiosPromise<ListSecretVersionIdsResponse>;
  /** 获取凭据的详细信息列表 {@link ListSecretsRequest} {@link ListSecretsResponse} */
  ListSecrets(data?: ListSecretsRequest, config?: AxiosRequestConfig): AxiosPromise<ListSecretsResponse>;
  /** 增加新版本凭据 {@link PutSecretValueRequest} {@link PutSecretValueResponse} */
  PutSecretValue(data: PutSecretValueRequest, config?: AxiosRequestConfig): AxiosPromise<PutSecretValueResponse>;
  /** 恢复计划删除中的凭据 {@link RestoreSecretRequest} {@link RestoreSecretResponse} */
  RestoreSecret(data: RestoreSecretRequest, config?: AxiosRequestConfig): AxiosPromise<RestoreSecretResponse>;
  /** 轮转云产品凭据 {@link RotateProductSecretRequest} {@link RotateProductSecretResponse} */
  RotateProductSecret(data: RotateProductSecretRequest, config?: AxiosRequestConfig): AxiosPromise<RotateProductSecretResponse>;
  /** 更新凭据描述信息 {@link UpdateDescriptionRequest} {@link UpdateDescriptionResponse} */
  UpdateDescription(data: UpdateDescriptionRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateDescriptionResponse>;
  /** 设置云产品凭据轮转策略 {@link UpdateRotationStatusRequest} {@link UpdateRotationStatusResponse} */
  UpdateRotationStatus(data: UpdateRotationStatusRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateRotationStatusResponse>;
  /** 更新凭据内容 {@link UpdateSecretRequest} {@link UpdateSecretResponse} */
  UpdateSecret(data: UpdateSecretRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateSecretResponse>;
}

export declare type Versions = ["2019-09-23"];

export default Ssm;
