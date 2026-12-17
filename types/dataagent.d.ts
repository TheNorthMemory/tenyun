/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 追加文件 */
declare interface AppendDocument {
  /** 文件名称 */
  FileName: string;
  /** 文件id */
  FileId: string;
  /** 文件url */
  FileUrl: string;
  /** 文件大小 */
  FileSize: number;
}

/** 文件分片 */
declare interface Chunk {
  /** 切片ID */
  Id?: string;
  /** 切片内容 */
  Content?: string;
  /** 切片的字数 */
  Size?: number;
  /** 切片概要 */
  Summary?: string;
  /** 分段类型枚举值：0： 自动分段1： 新建分段 */
  ChunkSource?: number;
}

/** 知识库文档表列信息 */
declare interface ColumnInfo {
  /** 列名称 */
  Name?: string;
  /** 列类型：int, bigint, double, date, datetime, string，decimal */
  Type?: string;
  /** 列名称描述 */
  Description?: string;
  /** 列索引 */
  Index?: number;
  /** 原始字段名称 */
  OriginalName?: string;
}

/** cos 文件信息 */
declare interface CosFileInfo {
  /** 文件名称，包含后缀 */
  FileName?: string;
  /** 文件类型，"PDF", "DOC", "DOCX", "XLS", "XLSX", "PPT", "PPTX", "MD", "TXT", "PNG", "JPG", "JPEG", "CSV" */
  FileType?: string;
  /** 用户文件的cosurl */
  UserCosUrl?: string;
}

/** 知识库文件信息 */
declare interface FileInfo {
  /** 文件名称 */
  FileName: string;
  /** 文件大小，字节 */
  FileSize: number;
  /** 文件类型,0=文本,1=表格，默认0 */
  Type: number;
  /** 文件ID */
  FileId: string;
  /** 状态，0：数据处理中 1：可用 -1：错误 */
  Status?: number;
  /** 操作者 */
  CreateUser?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 分片策略 */
  ChunkConfig?: KnowledgeTaskConfig;
  /** 文件来源0=unknow,1=user_cos,2=local */
  Source?: number;
  /** 文件url */
  FileUrl?: string;
  /** 是否官方示例，0=否，1=是 */
  IsShowCase?: number;
  /** 文档摘要 */
  DocumentSummary?: string;
  /** 网页地址 */
  WebUrl?: string;
  /** 文件能力标识列表 */
  Capabilities?: string[];
  /** 0:关闭 1:开启图谱构建（入库时构建图谱），默认0 */
  EnableGraphBuild?: number;
  /** 0:关闭 1:开启树构建（入库时构建树），默认0 */
  EnableTreeBuild?: number;
  /** 图谱构建状态：null=未启用图谱; 0=待入库; 1=入库中; 2=入库成功; -1=入库失败（仅 EnableGraphBuild=1 时有意义） */
  GraphBuildStatus?: number;
  /** 图谱构建状态：null=未启用图谱; 0=待入库; 1=入库中; 2=入库成功; -1=入库失败（仅 EnableGraphBuild=1 时有意义） */
  TreeBuildStatus?: number;
}

/** 文件任务状态 */
declare interface FileTaskStatus {
  /** 文件id */
  FileId?: string;
  /** 状态枚举值：0： 处理中1： 可用-1： 错误 */
  Status?: number;
  /** 是否已拉取过状态枚举值：0： 未被拉取过状态1： 已被拉取过状态 */
  IsTerminated?: number;
  /** 错误信息，状态-1时不为空 */
  ErrorMsg?: string;
}

/** 知识库信息 */
declare interface KnowledgeBase {
  /** 知识库id */
  KnowledgeBaseId?: string;
  /** 知识库名称 */
  KnowledgeBaseName?: string;
  /** 知识库描述 */
  KnowledgeBaseDesc?: string;
  /** 创建者subuin */
  Creator?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 文件数量 */
  FileNum?: number;
  /** 知识库关联的数据库列表，目前是只绑定一个数据源，数组预留拓展 */
  DatasourceIds?: string[];
  /** 知识库任务配置 */
  Config?: KnowledgeTaskConfig;
}

/** 任务配置 */
declare interface KnowledgeTaskConfig {
  /** 切片类型 0:自定义切片，1：智能切片 */
  ChunkType?: number;
  /** /智能切片：最小值 1000，默认 4800 自定义切片：正整数即可,默认值 1000 */
  MaxChunkSize?: number;
  /** 切片分隔符,自定义切片使用：默认值为：["\n\n", "\n", "。", "！", "？", "，", ""] */
  Delimiters?: string[] | null;
  /** 自定义切片使用:默认0 可重叠字符长度 */
  ChunkOverlap?: number;
  /** 表格类文档解析 */
  Columns?: ColumnInfo[];
  /** 带检索的索引列表 */
  Indexes?: number[];
  /** 0：不生成文档摘要，1：生成文档概要。默认0，当取1时，GenParaSummary必须也为1 */
  GenDocSummary?: number;
  /** 0：不生成段落摘要，1：生成段落概要。默认0 */
  GenParaSummary?: number;
  /** 0：不开启图片理解，1：开启图片理解。默认1取值范围：[1, 10000]默认值：1 */
  EnableImageUnderstanding?: number;
  /** 是否开启表格结构化提取枚举值：0： 不开启表格提取1： 开启表格提取默认值：1 */
  EnableExtractDb?: number;
  /** 0:关闭 1:开启图谱构建（入库时），默认0 */
  EnableGraphBuild?: number;
  /** 0:关闭 1:开启树构建（入库时），默认0 */
  EnableTreeBuild?: number;
}

/** 模型详情 */
declare interface ModelList {
  /** 模型版本名称 */
  Model?: string;
  /** 模型厂商 */
  Vendor?: string;
  /** 展示名称 */
  DisplayName?: string;
  /** 模型描述 */
  Description?: string;
  /** 上下文窗口大小，单位 token */
  ContextWindow?: number;
  /** 模型图标 URL */
  IconUrl?: string;
  /** 计费倍率 */
  CreditMultiplier?: number;
  /** 思考配置 */
  Thinking?: Thinking;
}

/** 用户对象的权限 */
declare interface ModelUserAuthority {
  /** 实例id */
  InstanceId?: string;
  /** 模块，分为知识库knowledge、数据源datasource、自定义场景scene */
  Module?: string;
  /** 对象创建者 */
  CreatorUin?: string;
  /** 对象id,分为知识库id、数据源id、场景id */
  ObjectId?: string;
  /** 作用范围：1仅自己使用，2指定用户，0全员 */
  UseScope?: number;
  /** 可使用的用户列表 */
  AuthorityUins?: string[];
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
}

/** 记录列表 */
declare interface RecordList {
  /** 会话上下文 */
  Context?: string;
  /** 记录id */
  RecordId?: string;
  /** 追踪id */
  TraceId?: string;
  /** 会话id */
  SessionId?: string;
  /** 问题 */
  Question?: string;
  /** 回答 */
  Answer?: string;
  /** 0-否定反馈, 1-肯定反馈 */
  Feedback?: number;
  /** 错误信息 */
  ErrorContext?: string;
  /** 创建时间 */
  CreateTime?: string;
  /** 更新时间 */
  UpdateTime?: string;
  /** 模型信息 */
  Model?: string;
}

/** 会话的归属与保存状态 */
declare interface SessionTargetInfo {
  /** targetID */
  TargetId?: string;
  /** targetType */
  TargetType?: string;
  /** target名称 */
  TargetName?: string;
  /** 资源名称 */
  Source?: string;
  /** 最后活跃时间参数格式：2026-11-05 14:30:00 */
  LastInteractionTime?: string;
  /** 上下文 */
  SurfaceContext?: SurfaceContext;
  /** 是否保存 */
  Saved?: boolean;
  /** 保存时间 */
  SavedAt?: string;
  /** 是否删除 */
  Deleted?: boolean;
}

/** 前端宿主环境上下文 */
declare interface SurfaceContext {
  /** 地域 */
  Region?: string;
}

/** 模型思考强度 */
declare interface Thinking {
  /** 模式枚举值：toggle： 可开关always_on： 固定开启always_off： 固定关闭unconfigured： 未配置 */
  Mode?: string;
  /** 默认是否开启思考 */
  DefaultEnabled?: boolean;
  /** 思考强度可选项，如 ["high","max"] */
  EffortOptions?: string[];
  /** 默认思考强度 */
  DefaultEffort?: string;
}

/** 上传任务 */
declare interface UploadJob {
  /** id */
  Id?: number;
  /** 任务id */
  JobId?: string;
  /** 实例id */
  InstanceId?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
  /** uin */
  Uin?: string;
  /** subuin */
  SubUin?: string;
  /** Pending、FileUploading、FileParsing、Success、Failed */
  Status?: string;
  /** 任务创建时间 */
  CreateTime?: string;
  /** 任务更新时间 */
  UpdateTime?: string;
  /** 错误信息 */
  Message?: string;
}

declare interface AddChunkRequest {
  /** 实例ID */
  InstanceId: string;
  /** 文件ID */
  FileId: string;
  /** 新增chunk的后面一个ChunkID。如果是空就是插到队尾。插入位置的下一个 chunkId。如果插到最前面，传入原切片的第一个。 */
  BeforeChunkId?: string;
  /** 显式指定的位置,实际的位置。从 0 开始计算。0 代表插到最前面，chunk total 代表插到最后面。 */
  InsertPos?: number;
  /** chunk内容 */
  Content?: string;
  /** 新 Chunk 插入到目标 Chunk ​之后的位置。插入位置的上一个 chunkId */
  AfterChunkId?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface AddChunkResponse {
  /** 新增的ChunkId */
  ChunkId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AppendKnowledgeTaskRequest {
  /** 实例id */
  InstanceId?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
  /** 文件id */
  FileId?: string;
  /** 追加的文档列表 */
  Documents?: AppendDocument[];
}

declare interface AppendKnowledgeTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ChatAIRequest {
  /** 会话ID */
  SessionId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 问题内容 */
  Question?: string;
  /** 上下文 */
  Context?: string;
  /** 模型 */
  Model?: string;
  /** 是否深度思考 */
  DeepThinking?: boolean;
  /** 数据源id */
  DataSourceIds?: string[];
  /** agent类型 */
  AgentType?: string;
  /** 需要重新生成答案的记录ID */
  OldRecordId?: string;
  /** 知识库id列表 */
  KnowledgeBaseIds?: string[];
  /** 版本信息 */
  ArchVersion?: string;
  /** 新增。提交幂等键：前端生成并持久化，断线重试必须保持原值；不填时后台自动生成，但重试将无法命中幂等（可能重复提交）。冲突时后台返回 409 */
  ClientRequestId?: string;
  /** 队列操作枚举值：submit： 默认，发消息/运行中自动入队run_now： 立即执行排队消息 */
  Operation?: string;
  /** 目标排队消息 ID，run_now 必填 */
  QueueId?: string;
  /** 立即执行幂等键，重试保持不变，run_now 必填 */
  CommandId?: string;
}

declare interface ChatAIResponse {
  /** 唯一请求 ID，每次请求都会返回。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。 */
  RequestId?: string;
}

declare interface CreateDataAgentSessionRequest {
  /** 实例ID */
  InstanceId?: string;
}

declare interface CreateDataAgentSessionResponse {
  /** 会话 */
  SessionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteChunkRequest {
  /** 实例ID */
  InstanceId: string;
  /** 文件ID */
  FileId: string;
  /** 切片ID */
  ChunkIds: string[];
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface DeleteChunkResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteDataAgentSessionRequest {
  /** 实例ID */
  InstanceId?: string;
  /** 会话ID */
  SessionId?: string;
  /** 批量删除 会话id 列表 */
  SessionIds?: string[];
  /** 上下文 */
  SurfaceContext?: SurfaceContext;
}

declare interface DeleteDataAgentSessionResponse {
  /** 删除的会话ID */
  SessionId?: string;
  /** 删除的会话ID列表 */
  SessionIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExecuteAgentApiRequest {
  /** 参数路径 */
  RequestPath?: string;
  /** 参数值 */
  RequestData?: string;
  /** post还是get枚举值：post： post请求get： get请求 */
  RequestType?: string;
}

declare interface ExecuteAgentApiResponse {
  /** 请求路径 */
  RequestPath?: string;
  /** 返回的具体指 */
  AgentData?: string;
  /** 错误码信息 */
  ErrorMsg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExecuteAgentApiV1Request {
  /** 参数路径 */
  RequestPath?: string;
  /** post还是get枚举值：post： post请求get： get请求 */
  RequestType?: string;
}

declare interface ExecuteAgentApiV1Response {
  /** 唯一请求 ID，每次请求都会返回。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。 */
  RequestId?: string;
}

declare interface GetJobsByKnowledgeBaseIdRequest {
  /** 实例ID */
  InstanceId?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface GetJobsByKnowledgeBaseIdResponse {
  /** 任务列表详情 */
  Jobs?: UploadJob[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetKnowledgeBaseFileListRequest {
  /** 实例id */
  InstanceId: string;
  /** 默认 1 表示第一页，可以不填 */
  Page?: number;
  /** 默认 10 一页展示 10 条，可以不填 */
  PageSize?: number;
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface GetKnowledgeBaseFileListResponse {
  /** 文件信息列表 */
  FileList?: FileInfo[];
  /** 文件信息总数 */
  Total?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetKnowledgeBaseListRequest {
  /** 实例id */
  InstanceId: string;
}

declare interface GetKnowledgeBaseListResponse {
  /** 用户实例所有知识库列表 */
  KnowledgeBaseList?: KnowledgeBase[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetUploadJobDetailsRequest {
  /** 实例ID */
  InstanceId?: string;
  /** 任务id */
  JobId?: string;
}

declare interface GetUploadJobDetailsResponse {
  /** 任务详情 */
  Job?: UploadJob;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetUserInstanceListRequest {
}

declare interface GetUserInstanceListResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyChunkRequest {
  /** 实例ID */
  InstanceId: string;
  /** 文件ID */
  FileId: string;
  /** 切片ID */
  ChunkId?: string;
  /** 编辑后的文本 */
  Content?: string;
  /** 分段概要 */
  Summary?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface ModifyChunkResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyKnowledgeBaseRequest {
  /** 实例id */
  InstanceId: string;
  /** 操作类型：Create，Update，Delete */
  OperateType: string;
  /** 知识库id，update和delete时必填 */
  KnowledgeBaseId?: string;
  /** 知识库名称，create和update时必填。只允许字母、数字、汉字、下划线 */
  KnowledgeBaseName?: string;
  /** 知识库描述，create和update时必填 */
  KnowledgeBaseDesc?: string;
  /** 1仅自己使用，2指定用户，0全员 */
  UseScope?: number;
  /** 可使用用户列表 */
  AuthorityUins?: string[];
  /** 知识库任务配置 */
  Config?: KnowledgeTaskConfig;
}

declare interface ModifyKnowledgeBaseResponse {
  /** 知识库id */
  KnowledgeBaseId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyUserAuthorityRequest {
  /** 实例ID */
  InstanceId: string;
  /** 分为知识库knowledge、数据源datasource、自定义场景scene */
  Module: string;
  /** 对象id,分为知识库id、数据源id、场景id */
  ObjectId: string;
  /** 作用范围：1仅自己使用，2指定用户，0全员 */
  UseScope?: number;
  /** 可使用的用户列表，UseScope=0/1,取值为[] */
  AuthorityUins?: string[];
}

declare interface ModifyUserAuthorityResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryChunkListRequest {
  /** 表示第一页 */
  Page?: number;
  /** 默认一页展示 10 条 */
  PageSize?: number;
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface QueryChunkListResponse {
  /** 总数 */
  Total?: number;
  /** 文档的自动分段数 */
  AutoTotal?: number;
  /** 文档的手动新建分段数 */
  ManualTotal?: number;
  /** 分片信息 */
  Chunks?: Chunk[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryKnowledgeTaskRequest {
  /** 实例id */
  InstanceId?: string;
  /** 知识库id */
  KnowledgeBaseId?: string;
  /** 文件id列表 */
  FileIds?: string[];
}

declare interface QueryKnowledgeTaskResponse {
  /** 文档任务详情对象 */
  FileList?: FileTaskStatus[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryModelsRequest {
  /** 实例id */
  InstanceId?: string;
}

declare interface QueryModelsResponse {
  /** 模型列表 */
  Models?: ModelList[];
  /** 200成功，500失败 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryUserAuthorityRequest {
  /** 实例ID */
  InstanceId: string;
  /** 分为知识库knowledge、数据源datasource、自定义场景scene */
  Module: string;
  /** 对象id,分为知识库id、数据源id、场景id */
  ObjectId: string;
}

declare interface QueryUserAuthorityResponse {
  /** 对象权限信息 */
  ModelUserAuthority?: ModelUserAuthority;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryUserSessionDetailRequest {
  /** 会话id */
  SessionId?: string;
  /** 分页参数 */
  Limit?: number;
  /** 偏移量 */
  Offset?: number;
  /** 实例id */
  InstanceId?: string;
  /** 上下文 */
  SurfaceContext?: SurfaceContext;
}

declare interface QueryUserSessionDetailResponse {
  /** 用户 Id */
  SubAccountUin?: string;
  /** 会话id */
  SessionId?: string;
  /** 会话详情数组 */
  RecordList?: RecordList[];
  /** 记录总数 */
  TotalCount?: number;
  /** 运行中的聊天请求, 返回为json字符串 */
  RunRecord?: string;
  /** 会话归属信息 */
  SessionTargetInfo?: SessionTargetInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopChatAIRequest {
  /** 会话ID */
  SessionId?: string;
  /** 实例ID */
  InstanceId?: string;
  /** 项目id */
  ProjectId?: string;
  /** 指定停止某个 Run；省略时停止当前活动 Run */
  RunId?: string;
}

declare interface StopChatAIResponse {
  /** 会话 */
  SessionId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UploadAndCommitFileRequest {
  /** 实例id */
  InstanceId?: string;
  /** 上传文件列表 */
  CosFiles?: CosFileInfo[];
  /** 知识库id */
  KnowledgeBaseId?: string;
}

declare interface UploadAndCommitFileResponse {
  /** 上传任务 */
  JobId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Dataagent 腾讯云数据分析智能体} */
declare interface Dataagent {
  (): Versions;
  /** 添加文档切片 {@link AddChunkRequest} {@link AddChunkResponse} */
  AddChunk(data: AddChunkRequest, config?: AxiosRequestConfig): AxiosPromise<AddChunkResponse>;
  /** 文件追加 {@link AppendKnowledgeTaskRequest} {@link AppendKnowledgeTaskResponse} */
  AppendKnowledgeTask(data?: AppendKnowledgeTaskRequest, config?: AxiosRequestConfig): AxiosPromise<AppendKnowledgeTaskResponse>;
  /** DataAgent问答 {@link ChatAIRequest} {@link ChatAIResponse} */
  ChatAI(data?: ChatAIRequest, config?: AxiosRequestConfig): AxiosPromise<ChatAIResponse>;
  /** 生成DataAgent SessionID {@link CreateDataAgentSessionRequest} {@link CreateDataAgentSessionResponse} */
  CreateDataAgentSession(data?: CreateDataAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDataAgentSessionResponse>;
  /** 删除文档切片 {@link DeleteChunkRequest} {@link DeleteChunkResponse} */
  DeleteChunk(data: DeleteChunkRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteChunkResponse>;
  /** 删除会话 {@link DeleteDataAgentSessionRequest} {@link DeleteDataAgentSessionResponse} */
  DeleteDataAgentSession(data?: DeleteDataAgentSessionRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteDataAgentSessionResponse>;
  /** 执行下发agent对应的命令 {@link ExecuteAgentApiRequest} {@link ExecuteAgentApiResponse} */
  ExecuteAgentApi(data?: ExecuteAgentApiRequest, config?: AxiosRequestConfig): AxiosPromise<ExecuteAgentApiResponse>;
  /** 流式执行下发agent对应的命令 {@link ExecuteAgentApiV1Request} {@link ExecuteAgentApiV1Response} */
  ExecuteAgentApiV1(data?: ExecuteAgentApiV1Request, config?: AxiosRequestConfig): AxiosPromise<ExecuteAgentApiV1Response>;
  /** 根据知识库id查询上传job列表 {@link GetJobsByKnowledgeBaseIdRequest} {@link GetJobsByKnowledgeBaseIdResponse} */
  GetJobsByKnowledgeBaseId(data?: GetJobsByKnowledgeBaseIdRequest, config?: AxiosRequestConfig): AxiosPromise<GetJobsByKnowledgeBaseIdResponse>;
  /** 获取知识库文件列表 {@link GetKnowledgeBaseFileListRequest} {@link GetKnowledgeBaseFileListResponse} */
  GetKnowledgeBaseFileList(data: GetKnowledgeBaseFileListRequest, config?: AxiosRequestConfig): AxiosPromise<GetKnowledgeBaseFileListResponse>;
  /** 获取知识库列表 {@link GetKnowledgeBaseListRequest} {@link GetKnowledgeBaseListResponse} */
  GetKnowledgeBaseList(data: GetKnowledgeBaseListRequest, config?: AxiosRequestConfig): AxiosPromise<GetKnowledgeBaseListResponse>;
  /** 查询上传任务详情 {@link GetUploadJobDetailsRequest} {@link GetUploadJobDetailsResponse} */
  GetUploadJobDetails(data?: GetUploadJobDetailsRequest, config?: AxiosRequestConfig): AxiosPromise<GetUploadJobDetailsResponse>;
  /** 获取用户实例列表 {@link GetUserInstanceListRequest} {@link GetUserInstanceListResponse} */
  GetUserInstanceList(data?: GetUserInstanceListRequest, config?: AxiosRequestConfig): AxiosPromise<GetUserInstanceListResponse>;
  /** 编辑分片 {@link ModifyChunkRequest} {@link ModifyChunkResponse} */
  ModifyChunk(data: ModifyChunkRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyChunkResponse>;
  /** 修改知识库 {@link ModifyKnowledgeBaseRequest} {@link ModifyKnowledgeBaseResponse} */
  ModifyKnowledgeBase(data: ModifyKnowledgeBaseRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyKnowledgeBaseResponse>;
  /** 修改对象的用户权限信息 {@link ModifyUserAuthorityRequest} {@link ModifyUserAuthorityResponse} */
  ModifyUserAuthority(data: ModifyUserAuthorityRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyUserAuthorityResponse>;
  /** 文档切片查询 {@link QueryChunkListRequest} {@link QueryChunkListResponse} */
  QueryChunkList(data?: QueryChunkListRequest, config?: AxiosRequestConfig): AxiosPromise<QueryChunkListResponse>;
  /** 查询知识库任务 {@link QueryKnowledgeTaskRequest} {@link QueryKnowledgeTaskResponse} */
  QueryKnowledgeTask(data?: QueryKnowledgeTaskRequest, config?: AxiosRequestConfig): AxiosPromise<QueryKnowledgeTaskResponse>;
  /** 查询模型信息 {@link QueryModelsRequest} {@link QueryModelsResponse} */
  QueryModels(data?: QueryModelsRequest, config?: AxiosRequestConfig): AxiosPromise<QueryModelsResponse>;
  /** 查询对象的用户权限信息 {@link QueryUserAuthorityRequest} {@link QueryUserAuthorityResponse} */
  QueryUserAuthority(data: QueryUserAuthorityRequest, config?: AxiosRequestConfig): AxiosPromise<QueryUserAuthorityResponse>;
  /** 获取用户session详情 {@link QueryUserSessionDetailRequest} {@link QueryUserSessionDetailResponse} */
  QueryUserSessionDetail(data?: QueryUserSessionDetailRequest, config?: AxiosRequestConfig): AxiosPromise<QueryUserSessionDetailResponse>;
  /** 终止问答返回流 {@link StopChatAIRequest} {@link StopChatAIResponse} */
  StopChatAI(data?: StopChatAIRequest, config?: AxiosRequestConfig): AxiosPromise<StopChatAIResponse>;
  /** cos上传提交文件 {@link UploadAndCommitFileRequest} {@link UploadAndCommitFileResponse} */
  UploadAndCommitFile(data?: UploadAndCommitFileRequest, config?: AxiosRequestConfig): AxiosPromise<UploadAndCommitFileResponse>;
}

export declare type Versions = ["2025-05-13"];

export default Dataagent;
