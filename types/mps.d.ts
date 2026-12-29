/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** AI 智能分析模板详情 */
declare interface AIAnalysisTemplateItem {
  /** 智能分析模板唯一标识。 */
  Definition?: number;
  /** 智能分析模板名称。 */
  Name?: string;
  /** 智能分析模板描述信息。 */
  Comment?: string;
  /** 智能分类任务控制参数。 */
  ClassificationConfigure?: ClassificationConfigureInfo | null;
  /** 智能标签任务控制参数。 */
  TagConfigure?: TagConfigureInfo | null;
  /** 智能封面任务控制参数。 */
  CoverConfigure?: CoverConfigureInfo | null;
  /** 智能按帧标签任务控制参数。 */
  FrameTagConfigure?: FrameTagConfigureInfo | null;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 模板类型，取值范围：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string | null;
}

/** AI配音任务 */
declare interface AIDubbingTaskInput {
  /** AI配音模板id。 */
  Definition?: number;
  /** AI配音自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定配音参数。 */
  RawParameter?: RawAIDubbingParameter;
  /** AI配音自定义参数，当 Definition 不填 0 时有效。 当填写了该结构中的部分配音参数时，将使用填写的参数覆盖AI配音模板中的参数。 该参数用于高度定制场景，建议您仅使用 Definition 指定配音参数。 */
  OverrideParameter?: OverrideAIDubbingParameter;
  /** 文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage;
  /** 外部源字幕文件信息。 */
  SrcSubtitleInfo?: MediaInputInfo;
  /** 外部字幕文件信息，译文字幕。 */
  DstSubtitleInfos?: DstSubtitleInput[];
  /** 文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}注意：目前不支持BatchProcessMedia接口。 */
  OutputObjectPath?: string;
  /** AI配音扩展参数，序列化的 json 字符串。 */
  ExtendedParameter?: string;
  /** 关联剧集ID。注意：配音模式为按角色智能配音时此值生效。 */
  DramaId?: string;
}

/** AI配音结果信息 */
declare interface AIDubbingTaskOutput {
  /** 基于画面提取的字幕文件路径。 */
  OriginSubtitlePath?: string;
  /** 基于画面提取的字幕翻译文件路径。 */
  TranslateSubtitlePath?: string;
  /** 音色克隆后的视频文件地址 */
  VoiceClonedVideo?: string;
  /** 音色克隆的标注文件地址 */
  VoiceClonedMarkFile?: string;
  /** 视频输出路径。 */
  VideoPath?: string;
  /** 基于画面提取的字幕文件FileId。 */
  OriginSubtitleFileId?: string;
  /** 基于画面提取的字幕翻译文件FileId 。 */
  TranslateSubtitleFileId?: string;
  /** 标记文件路径。 */
  SpeakerPath?: string;
  /** 标记文件Fileid。 */
  SpeakerFileId?: string;
  /** 擦除视频输出FileId。 */
  EraseVideoFileId?: string;
  /** 擦除视频输出路径。 */
  EraseVideoPath?: string;
  /** 译文配音音频文件路径。 */
  DstAudioPath?: string;
  /** 译文配音音频文件FileId。 */
  DstAudioFileId?: string;
  /** 音色克隆编辑信息用于音色克隆二次修改的编辑信息 */
  DubbingEditInfoUrl?: string;
  /** 擦除的字幕位置。注意：仅对字幕提取且开启返回字幕位置时有效。 */
  SubtitlePos?: SubtitlePosition | null;
  /** AI配音任务输出文件的存储位置。 */
  OutputStorage?: TaskOutputStorage;
}

/** AI配音任务结果 */
declare interface AIDubbingTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误信息。 */
  Message?: string;
  /** AI配音任务输入。 */
  Input?: AIDubbingTaskInput | null;
  /** AI配音任务输出。 */
  Output?: AIDubbingTaskOutput | null;
  /** 任务进度。 */
  Progress?: number;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string;
}

/** 视频内容识别模板详情 */
declare interface AIRecognitionTemplateItem {
  /** 视频内容识别模板唯一标识。 */
  Definition?: number;
  /** 视频内容识别模板名称。 */
  Name?: string;
  /** 视频内容识别模板描述信息。 */
  Comment?: string;
  /** 人脸识别控制参数。 */
  FaceConfigure?: FaceConfigureInfo;
  /** 文本全文识别控制参数。 */
  OcrFullTextConfigure?: OcrFullTextConfigureInfo;
  /** 文本关键词识别控制参数。 */
  OcrWordsConfigure?: OcrWordsConfigureInfo;
  /** 语音全文识别控制参数。 */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo;
  /** 语音关键词识别控制参数。 */
  AsrWordsConfigure?: AsrWordsConfigureInfo;
  /** 语音翻译控制参数。 */
  TranslateConfigure?: TranslateConfigureInfo | null;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 模板类型，取值范围：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string | null;
}

/** 动作识别参数配置 */
declare interface ActionConfigInfo {
  /** 动作识别任务开关，可选值：ON：开启；OFF：关闭。 */
  Switch: string;
}

/** 编排原子任务 */
declare interface Activity {
  /** 原子任务类型：input: 起始节点output：终止节点action-trans：转码action-samplesnapshot：采样截图action-AIAnalysis: 分析action-AIRecognition：识别action-aiReview：审核action-animated-graphics：转动图action-image-sprite：雪碧图action-snapshotByTimeOffset: 时间点截图action-adaptive-substream：自适应码流action-AIQualityControl：媒体质检action-SmartSubtitles：智能字幕action-exec-rules：判断规则action-SmartErase：智能擦除 */
  ActivityType: string;
  /** 前驱节点索引数组。注意：创建和修改编排时，该参数无效，由服务端自动生成。 */
  PredriveIndex?: number[];
  /** 后驱节点索引数组 */
  ReardriveIndex?: number[];
  /** 原子任务参数 */
  ActivityPara?: ActivityPara | null;
}

/** 编排原子任务 */
declare interface ActivityPara {
  /** 视频转码任务 */
  TranscodeTask?: TranscodeTaskInput | null;
  /** 视频转动图任务 */
  AnimatedGraphicTask?: AnimatedGraphicTaskInput | null;
  /** 视频按时间点截图任务 */
  SnapshotByTimeOffsetTask?: SnapshotByTimeOffsetTaskInput | null;
  /** 视频采样截图任务 */
  SampleSnapshotTask?: SampleSnapshotTaskInput | null;
  /** 视频截雪碧图任务 */
  ImageSpriteTask?: ImageSpriteTaskInput | null;
  /** 转自适应码流任务 */
  AdaptiveDynamicStreamingTask?: AdaptiveDynamicStreamingTaskInput | null;
  /** 视频内容审核类型任务 */
  AiContentReviewTask?: AiContentReviewTaskInput | null;
  /** 视频内容分析类型任务 */
  AiAnalysisTask?: AiAnalysisTaskInput | null;
  /** 视频内容识别类型任务 */
  AiRecognitionTask?: AiRecognitionTaskInput | null;
  /** 媒体质检任务 */
  QualityControlTask?: AiQualityControlTaskInput | null;
  /** 任务条件判断 */
  ExecRulesTask?: ExecRulesTask | null;
  /** 智能字幕任务 */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput | null;
  /** 智能擦除任务 */
  SmartEraseTask?: SmartEraseTaskInput | null;
  /** AI配音任务。 */
  AIDubbingTask?: AIDubbingTaskInput;
}

/** 编排子任务输出 */
declare interface ActivityResItem {
  /** 转码任务输出 */
  TranscodeTask?: MediaProcessTaskTranscodeResult | null;
  /** 转动图任务输出 */
  AnimatedGraphicTask?: MediaProcessTaskAnimatedGraphicResult | null;
  /** 时间点截图任务输出 */
  SnapshotByTimeOffsetTask?: MediaProcessTaskSnapshotByTimeOffsetResult | null;
  /** 采样截图任务输出 */
  SampleSnapshotTask?: MediaProcessTaskSampleSnapshotResult | null;
  /** 雪碧图任务输出 */
  ImageSpriteTask?: MediaProcessTaskImageSpriteResult | null;
  /** 自适应码流任务输出 */
  AdaptiveDynamicStreamingTask?: MediaProcessTaskAdaptiveDynamicStreamingResult | null;
  /** 识别任务输出 */
  RecognitionTask?: ScheduleRecognitionTaskResult | null;
  /** 审核任务输出 */
  ReviewTask?: ScheduleReviewTaskResult | null;
  /** 分析任务输出 */
  AnalysisTask?: ScheduleAnalysisTaskResult | null;
  /** 媒体质检任务输出 */
  QualityControlTask?: ScheduleQualityControlTaskResult | null;
  /** 条件判断任务输出 */
  ExecRuleTask?: ScheduleExecRuleTaskResult | null;
  /** 智能字幕任务输出 */
  SmartSubtitlesTask?: ScheduleSmartSubtitleTaskResult | null;
  /** 智能擦除任务输出 */
  SmartEraseTask?: SmartEraseTaskResult | null;
  /** AI配音任务输出。 */
  AIDubbingTask?: AIDubbingTaskResult;
}

/** 编排任务输出 */
declare interface ActivityResult {
  /** 原子任务类型。Transcode：转码。SampleSnapshot：采样截图。AnimatedGraphics：转动图。SnapshotByTimeOffset：时间点截图。ImageSprites：雪碧图。AdaptiveDynamicStreaming：自适应码流。AiContentReview：内容审核。AIRecognition：智能识别。AIAnalysis：智能分析。AiQualityControl：媒体质检。SmartSubtitles：智能字幕。SmartErase：智能擦除。Dubbing: AI配音 */
  ActivityType?: string;
  /** 原子任务输出。 */
  ActivityResItem?: ActivityResItem;
}

/** AdBreakInfo。 */
declare interface AdBreakInfo {
  /** SourceLocationId。 */
  SourceLocationId?: string;
  /** VodSourceName。 */
  VodSourceName?: string;
  /** Offset。 */
  Offset?: number;
  /** MessageType，分SpliceInsert和TimeSignal。 */
  MessageType?: string;
  /** TimeSignalConf。 */
  TimeSignalConf?: TimeSignalInfo;
  /** SpliceInsertConf。 */
  SpliceInsertConf?: SpliceInsertInfo;
  /** Metadatas。 */
  Metadatas?: Metadata[];
  /** SourceLocationName。 */
  SourceLocationName?: string;
}

/** 转自适应码流信息 */
declare interface AdaptiveDynamicStreamingInfoItem {
  /** 转自适应码流规格。 */
  Definition?: number;
  /** 打包格式，可能为 HLS和 MPEG-DASH 两种。 */
  Package?: string;
  /** 播放路径。 */
  Path?: string;
  /** 自适应码流文件的存储位置。 */
  Storage?: TaskOutputStorage;
}

/** 对视频转自适应码流的输入参数类型 */
declare interface AdaptiveDynamicStreamingTaskInput {
  /** 转自适应码流模板 ID。 */
  Definition: number;
  /** 水印列表，支持多张图片或文字水印，最大可支持 10 张。 */
  WatermarkSet?: WatermarkInput[];
  /** 数字水印参数 */
  BlindWatermark?: BlindWatermarkInput | null;
  /** 转自适应码流后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 转自适应码流后，manifest 文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}_adaptiveDynamicStreaming_{definition}.{format}。 */
  OutputObjectPath?: string;
  /** 转自适应码流后，子流文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：{inputName}_adaptiveDynamicStreaming_{definition}_{subStreamNumber}.{format}。 */
  SubStreamObjectName?: string;
  /** 转自适应码流（仅 HLS）后，分片文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：{inputName}_adaptiveDynamicStreaming_{definition}_{subStreamNumber}_{segmentNumber}.{format}。 */
  SegmentObjectName?: string;
  /** 外挂字幕功能，指定要插入的字幕文件。 */
  AddOnSubtitles?: AddOnSubtitle[] | null;
  /** Drm信息。 */
  DrmInfo?: DrmInfo | null;
  /** 自适应转码模板类型：Common：音视频类型PureAudio：纯音频类型 */
  DefinitionType?: string;
  /** 硬字幕（压制字幕）功能，指定字幕来源、字体大小、位置等字幕参数。 */
  SubtitleTemplate?: SubtitleTemplate | null;
  /** 转码参数扩展字段 */
  StdExtInfo?: string;
  /** 指定pts时间的帧设为关键帧，并切片。单位毫秒（允许相对偏差<=1ms）。当同时指定gop和切片时长时，会共同作用。注意需开启RawPts，保持帧率随源，并确保传入的pts时间在源中是有对应帧的。 */
  KeyPTSList?: number[] | null;
  /** 外挂音频功能，指定要插入的音频文件。 */
  AddOnAudios?: AddOnAudio[];
  /** 非空时直接替换模板的 StreamInfos 字段，字段格式与创建自适应模板时的 StreamInfos 完全一致 */
  StdExtStreamInfos?: AdaptiveStreamTemplate[];
}

/** 转自适应码流模板详情 */
declare interface AdaptiveDynamicStreamingTemplate {
  /** 转自适应码流模板唯一标识。 */
  Definition?: number;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 转自适应码流模板名称。 */
  Name?: string;
  /** 转自适应码流模板描述信息。 */
  Comment?: string;
  /** 转自适应码流格式，取值范围：HLS，MPEG-DASH。 */
  Format?: string;
  /** 转自适应码流输入流参数信息，最多输入10路流。 */
  StreamInfos?: AdaptiveStreamTemplate[];
  /** 是否禁止视频低码率转高码率，取值范围：0：否，1：是。 */
  DisableHigherVideoBitrate?: number;
  /** 是否禁止视频分辨率转高分辨率，取值范围：0：否，1：是。 */
  DisableHigherVideoResolution?: number;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
  /** 是否为纯音频，0表示视频，1表示纯音频 */
  PureAudio?: number | null;
  /** 分片类型，可选值：ts-segment：HLS+TS 切片ts-byterange：HLS+TS byte rangemp4-segment：HLS+MP4 切片mp4-byterange：HLS/DASH+MP4 byte rangets-packed-audio：TS+Packed Audiomp4-packed-audio：MP4+Packed AudioDASH格式下SegmentType只能为mp4-byterange默认值：ts-segment注：自适应码流的hls分片格式以此字段为准 */
  SegmentType?: string | null;
}

/** 自适应转码流参数模板 */
declare interface AdaptiveStreamTemplate {
  /** 音频参数信息。 */
  Audio: AudioTemplateInfo;
  /** 视频参数信息。 */
  Video?: VideoTemplateInfo;
  /** 是否移除音频流，取值范围：0：否，1：是。 */
  RemoveAudio?: number;
  /** 是否移除视频流，取值范围：0：否，1：是。 */
  RemoveVideo?: number;
  /** 音频参数信息列表。注意：参数只在自适应转码使用音轨合并多音轨时使用, 参数数组长度最大为64。 */
  AudioList?: AudioTemplateInfo[] | null;
}

/** 增加盲水印配置 */
declare interface AddBlindWatermarkConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string | null;
  /** 盲水印嵌入数据 */
  EmbedInfo?: BlindWatermarkEmbedInfo | null;
}

/** 外挂音频。 */
declare interface AddOnAudio {
  /** 音频文件输入信息。注意：（1）音频流的编码格式支持：aac、ac3、eac3、flac、opus和mp3；（2）当转自适应码流模板中设置的切片类型为ts的时候，音频流的编码格式不能为flac。 */
  InputInfo: MediaInputInfo;
  /** 音轨名称，如：中文、English。注意：仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符。 */
  AudioName?: string;
  /** 音轨语言，如：chi、eng，遵循 ISO 639-2 */
  AudioLanguage?: string;
  /** 默认音频轨道。为true时指定当前音频为默认音频轨道，最多可指定1条默认音频轨道。默认值：false */
  DefaultTrack?: boolean;
}

/** 图片处理编排中使用的输入参数。 */
declare interface AddOnImageInput {
  /** 图片类型。 */
  Type?: string;
  /** 图片路径。 */
  Image?: MediaInputInfo;
}

/** 图片处理附加输入参数。 */
declare interface AddOnParameter {
  /** 附加图片输入。 */
  ImageSet?: AddOnImageInput[];
  /** 图片处理输出配置。 */
  OutputConfig?: ImageProcessOutputConfig;
  /** 图片处理附加 prompt，只针对某些场景可用。 */
  ExtPrompt?: ImageProcessPrompt[];
}

/** 外挂字幕。 */
declare interface AddOnSubtitle {
  /** 插入形式，可选值：subtitle-stream：插入字幕轨道close-caption-708：CEA-708字幕编码到SEI帧close-caption-608：CEA-608字幕编码到SEI帧 */
  Type?: string | null;
  /** 字幕文件。 */
  Subtitle?: MediaInputInfo | null;
  /** 字幕名称 。注意：仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符。 */
  SubtitleName?: string | null;
  /** 字幕语言，比如：eng */
  SubtitleLanguage?: string;
  /** 字幕输出格式。取值{"WebVTT","TTML"}。默认值："WebVTT" */
  OutputFormat?: string;
  /** 默认字幕轨道。为true时指定当前字幕为默认字幕轨道，最多可指定1条默认字幕轨道。默认值：false */
  DefaultTrack?: boolean;
}

/** 超分配置 */
declare interface AdvancedSuperResolutionConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 高级超分类型。枚举值：standard： 通用超分super： 高级超分super版ultra： 高级超分ultra版fidelity： 高级超分fidelity版fidelity_v2： 高级超分fidelity_v2版 */
  Type?: string | null;
  /** 输出图片模式，默认percent。 aspect: 超分至指定宽高的较大矩形。 fixed: 超分至固定宽高，强制缩放。 percent: 超分倍率，可以为小数。 */
  Mode?: string | null;
  /** 超分倍率，可以为小数。注意：当Mode等于percent时使用。 */
  Percent?: number | null;
  /** 目标图片宽度，不能超过4096。注意：当Mode等于aspect或fixed时，优先使用此配置。 */
  Width?: number | null;
  /** 目标图片高度，不能超过4096。注意：当Mode等于aspect或fixed时，优先使用此配置。 */
  Height?: number | null;
  /** 目标图片长边长度，不能超过4096。注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。 */
  LongSide?: number | null;
  /** 目标图片短边长度，不能超过4096。注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。 */
  ShortSide?: number | null;
}

/** Agent结果文件上传COS时，需传入的信息。 需创建并授权MPS_QcsRole角色。 */
declare interface AgentStoreCosParam {
  /** 存储至 cos 的 bucket 桶名称。需要cos存储时，该值必填。 示例值：bucket。 */
  CosBucketName?: string;
  /** 存储至 cos 的 bucket 区域。与bucket所属区域相同，上传cos时必填。 示例值：ap-guangzhou */
  CosBucketRegion?: string;
  /** 存储至 cos 的 bucket 路径。可选。示例值：my_file */
  CosBucketPath?: string;
}

/** 智能分析结果 */
declare interface AiAnalysisResult {
  /** 任务的类型，可以取的值有：Classification：智能分类Cover：智能封面Tag：智能标签FrameTag：智能按帧标签Highlight：智能精彩集锦DeLogo：智能擦除Description：大模型摘要Dubbing：智能译制VideoRemake: 视频去重VideoComprehension: 视频（音频）理解Cutout：视频抠图Reel：智能成片 */
  Type?: string;
  /** 视频内容分析智能分类任务的查询结果，当任务类型为 Classification 时有效。 */
  ClassificationTask?: AiAnalysisTaskClassificationResult | null;
  /** 视频内容分析智能封面任务的查询结果，当任务类型为 Cover 时有效。 */
  CoverTask?: AiAnalysisTaskCoverResult | null;
  /** 视频内容分析智能标签任务的查询结果，当任务类型为 Tag 时有效。 */
  TagTask?: AiAnalysisTaskTagResult | null;
  /** 视频内容分析智能按帧标签任务的查询结果，当任务类型为 FrameTag 时有效。 */
  FrameTagTask?: AiAnalysisTaskFrameTagResult | null;
  /** 视频内容分析集锦任务的查询结果，当任务类型为 Highlight时有效。 */
  HighlightTask?: AiAnalysisTaskHighlightResult | null;
  /** 视频内容分析智能擦除任务的查询结果，当任务类型为 DeLogo 时有效。 */
  DeLogoTask?: AiAnalysisTaskDelLogoResult | null;
  /** 视频内容分析拆条任务的查询结果，当任务类型为 SegmentRecognition 时有效。 */
  SegmentTask?: AiAnalysisTaskSegmentResult | null;
  /** 视频内容分析片头片尾任务的查询结果，当任务类型为 HeadTailRecognition 时有效。 */
  HeadTailTask?: AiAnalysisTaskHeadTailResult | null;
  /** 视频内容分析摘要任务的查询结果，当任务类型为 Description 时有效。 */
  DescriptionTask?: AiAnalysisTaskDescriptionResult | null;
  /** 视频内容分析横转竖任务的查询结果，当任务类型为 HorizontalToVertical 时有效。 */
  HorizontalToVerticalTask?: AiAnalysisTaskHorizontalToVerticalResult | null;
  /** 视频内容分析译制任务的查询结果，当任务类型为 Dubbing 时有效。 */
  DubbingTask?: AiAnalysisTaskDubbingResult | null;
  /** 视频内容分析去重任务的查询结果，当任务类型为 VideoRemake 时有效。 */
  VideoRemakeTask?: AiAnalysisTaskVideoRemakeResult | null;
  /** 视频（音频）理解任务的查询结果，当任务类型为 VideoComprehension 时有效。 */
  VideoComprehensionTask?: AiAnalysisTaskVideoComprehensionResult | null;
  /** 视频内容分析智能抠图任务的查询结果，当任务类型为Cutout时有效。 */
  CutoutTask?: AiAnalysisTaskCutoutResult | null;
  /** 视频内容分析AI解说二创任务的查询结果，当任务类型为Reel时有效。 */
  ReelTask?: AiAnalysisTaskReelResult | null;
  /** 智能分析通用任务的查询结果，当任务类型为Generic时有效。 */
  GenericTask?: AiAnalysisTaskGenericResult | null;
}

/** 智能分类任务输入类型 */
declare interface AiAnalysisTaskClassificationInput {
  /** 视频智能分类模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能分类结果信息 */
declare interface AiAnalysisTaskClassificationOutput {
  /** 视频智能分类列表。 */
  ClassificationSet: MediaAiAnalysisClassificationItem[];
}

/** 智能分类任务结果类型 */
declare interface AiAnalysisTaskClassificationResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能分类任务输入。 */
  Input?: AiAnalysisTaskClassificationInput;
  /** 智能分类任务输出。 */
  Output?: AiAnalysisTaskClassificationOutput | null;
}

/** 智能分类任务输入类型 */
declare interface AiAnalysisTaskCoverInput {
  /** 视频智能封面模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能封面结果信息 */
declare interface AiAnalysisTaskCoverOutput {
  /** 智能封面列表。 */
  CoverSet: MediaAiAnalysisCoverItem[];
  /** 智能封面的存储位置。 */
  OutputStorage: TaskOutputStorage;
}

/** 智能封面结果类型 */
declare interface AiAnalysisTaskCoverResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能封面任务输入。 */
  Input?: AiAnalysisTaskCoverInput;
  /** 智能封面任务输出。 */
  Output?: AiAnalysisTaskCoverOutput | null;
}

/** 智能抠图任务输入类型 */
declare interface AiAnalysisTaskCutoutInput {
  /** 视频智能抠图模板 ID。 */
  Definition: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 视频抠图结果信息 */
declare interface AiAnalysisTaskCutoutOutput {
  /** 视频智能抠图文件路径。 */
  Path?: string;
  /** 视频智能抠图的存储位置。 */
  OutputStorage?: TaskOutputStorage;
}

/** 视频智能抠图结果数据结构 */
declare interface AiAnalysisTaskCutoutResult {
  /** 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误信息 */
  Message?: string;
  /** 抠图任务输入 */
  Input?: AiAnalysisTaskCutoutInput;
  /** 抠图任务输出 */
  Output?: AiAnalysisTaskCutoutOutput | null;
  /** 任务进度 */
  Progress?: number;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string;
  /** 任务结束执行的时间，采用 ISO 日期格式。 */
  FinishTime?: string;
}

/** 智能擦除任务输入类型 */
declare interface AiAnalysisTaskDelLogoInput {
  /** 视频智能擦除模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能擦除结果信息 */
declare interface AiAnalysisTaskDelLogoOutput {
  /** 擦除后文件的路径。 */
  Path?: string;
  /** 擦除后文件的存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 基于画面提取的字幕文件路径。 */
  OriginSubtitlePath?: string;
  /** 基于画面提取的字幕翻译文件路径。 */
  TranslateSubtitlePath?: string;
  /** 擦除的字幕位置。注意：仅对字幕提取且开启返回字幕位置时有效。 */
  SubtitlePos?: SubtitlePosition | null;
  /** 音色克隆后的视频文件地址 */
  VoiceClonedVideo?: string | null;
  /** 音色克隆的标注文件地址 */
  VoiceClonedMarkFile?: string | null;
  /** 仅做擦除的视频结果路径 */
  ErasedVideoPath?: string;
  /** 音色克隆编辑信息用于音色克隆二次修改的编辑信息 */
  DubbingEditInfoUrl?: string;
  /** 擦除后文件的FileId。 */
  FileId?: string;
  /** 基于画面提取的字幕文件FileId。 */
  OriginSubtitleFileId?: string;
  /** 基于画面提取的字幕翻译文件FileId 。 */
  TranslateSubtitleFileId?: string;
}

/** 智能擦除结果类型 */
declare interface AiAnalysisTaskDelLogoResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能擦除任务输入。 */
  Input?: AiAnalysisTaskDelLogoInput;
  /** 智能擦除任务输出。 */
  Output?: AiAnalysisTaskDelLogoOutput | null;
}

/** 智能分类任务输入类型 */
declare interface AiAnalysisTaskDescriptionInput {
  /** 视频智能描述模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能描述结果信息 */
declare interface AiAnalysisTaskDescriptionOutput {
  /** 视频智能描述列表。 */
  DescriptionSet: MediaAiAnalysisDescriptionItem[];
}

/** 智能描述结果类型 */
declare interface AiAnalysisTaskDescriptionResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能描述任务输入。 */
  Input?: AiAnalysisTaskDescriptionInput;
  /** 智能描述任务输出。 */
  Output?: AiAnalysisTaskDescriptionOutput | null;
}

/** 智能译制任务输入类型 */
declare interface AiAnalysisTaskDubbingInput {
  /** 视频译制模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能译制结果信息 */
declare interface AiAnalysisTaskDubbingOutput {
  /** 译制视频路径。 */
  VideoPath?: string;
  /** 标记文件路径 */
  SpeakerPath?: string;
  /** 音色id */
  VoiceId?: string;
  /** 译制视频存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 额外结果，目前包含字幕文件结果 Url */
  ExtraOutput?: string;
  /** 译制视频FileId。 */
  VideoFileId?: string;
  /** 标记文件FileId。 */
  SpeakerFileId?: string;
}

/** 智能译制结果类型 */
declare interface AiAnalysisTaskDubbingResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能译制任务输入。 */
  Input?: AiAnalysisTaskDubbingInput;
  /** 智能译制任务输出。 */
  Output?: AiAnalysisTaskDubbingOutput | null;
}

/** 智能按帧标签任务输入类型 */
declare interface AiAnalysisTaskFrameTagInput {
  /** 视频智能按帧标签模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能按帧标签结果信息 */
declare interface AiAnalysisTaskFrameTagOutput {
  /** 视频按帧标签列表。 */
  SegmentSet: MediaAiAnalysisFrameTagSegmentItem[];
}

/** 智能按帧标签结果类型 */
declare interface AiAnalysisTaskFrameTagResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能按帧标签任务输入。 */
  Input?: AiAnalysisTaskFrameTagInput;
  /** 智能按帧标签任务输出。 */
  Output?: AiAnalysisTaskFrameTagOutput | null;
}

/** 智能分析通用任务输入类型 */
declare interface AiAnalysisTaskGenericInput {
  /** 智能分析模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能分析通用结果信息 */
declare interface AiAnalysisTaskGenericOutput {
  /** 存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 任务结果。 */
  Result?: string;
}

/** 智能分析通用结果类型 */
declare interface AiAnalysisTaskGenericResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。枚举值：PROCESSING： 处理中SUCCESS： 成功FAIL： 失败 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能分析任务输入。 */
  Input?: AiAnalysisTaskGenericInput;
  /** 智能分析任务输出。 */
  Output?: AiAnalysisTaskGenericOutput | null;
}

/** 片头片尾任务输入类型 */
declare interface AiAnalysisTaskHeadTailInput {
  /** 片头片尾识别模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 片头片尾结果信息 */
declare interface AiAnalysisTaskHeadTailOutput {
  /** 片头pts。 */
  HeadTimeOffset?: number | null;
  /** 片尾pts。 */
  TailTimeOffset?: number | null;
}

/** 片头片尾结果类型 */
declare interface AiAnalysisTaskHeadTailResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 片头片尾任务输入。 */
  Input?: AiAnalysisTaskHeadTailInput;
  /** 片头片尾任务输出。 */
  Output?: AiAnalysisTaskHeadTailOutput | null;
}

/** 智能精彩片段任务输入类型 */
declare interface AiAnalysisTaskHighlightInput {
  /** 视频智能精彩片段模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能精彩片段结果信息 */
declare interface AiAnalysisTaskHighlightOutput {
  /** 视频智能精彩片段列表。 */
  HighlightSet?: MediaAiAnalysisHighlightItem[];
  /** 精彩片段的存储位置。 */
  OutputStorage?: TaskOutputStorage | null;
}

/** 智能精彩片段结果类型 */
declare interface AiAnalysisTaskHighlightResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能精彩片段任务输入。 */
  Input?: AiAnalysisTaskHighlightInput;
  /** 智能精彩片段任务输出。 */
  Output?: AiAnalysisTaskHighlightOutput | null;
}

/** 智能横转竖任务输入类型 */
declare interface AiAnalysisTaskHorizontalToVerticalInput {
  /** 视频智能横转竖模板 ID */
  Definition?: number | null;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能横转竖结果信息 */
declare interface AiAnalysisTaskHorizontalToVerticalOutput {
  /** 视频智能横转竖列表 */
  Path?: string | null;
  /** 智能横转竖视频的存储位置 */
  OutputStorage?: TaskOutputStorage | null;
  /** 置信度。 */
  Confidence?: number | null;
}

/** 智能横转竖结果类型 */
declare interface AiAnalysisTaskHorizontalToVerticalResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种 */
  Status?: string | null;
  /** 错误码，0：成功，其他值：失败 */
  ErrCode?: number | null;
  /** 错误信息 */
  Message?: string | null;
  /** 智能横转竖任务输入 */
  Input?: AiAnalysisTaskHorizontalToVerticalInput | null;
  /** 智能横转竖任务输出 */
  Output?: AiAnalysisTaskHorizontalToVerticalOutput | null;
}

/** AI 视频智能分析输入参数类型 */
declare interface AiAnalysisTaskInput {
  /** 视频内容分析模板 ID。 */
  Definition: number;
  /** 扩展参数，其值为序列化的 json字符串。注意：此参数为定制需求参数，参考如下：智能擦除智能拆条高光集锦智能横转竖 */
  ExtendedParameter?: string | null;
}

/** 智能成片任务输入类型 */
declare interface AiAnalysisTaskReelInput {
  /** 智能成片模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** AI解说二创结果信息 */
declare interface AiAnalysisTaskReelOutput {
  /** 解说视频路径。 */
  VideoPath?: string;
  /** 解说视频FileId。 */
  VideoFileId?: string;
  /** 解说视频路径列表。注意：当返回一个文件时，VideoPath返回一个文件路径，VideoPaths也会填充同样路径的一个元素。当返回多个文件时，VideoPath返回为空字符串，VideoPaths返回多文件路径列表。 */
  VideoPaths?: string[];
  /** 解说视频FileId列表。注意：当返回一个文件时，VideoFileId返回一个文件FileId，VideoFileIds也会填充同样FileId的一个元素。当返回多个文件时，VideoFileId返回为空字符串，VideoFileIds返回多文件FileId列表。 */
  VideoFileIds?: string[];
  /** 脚本文件路径 */
  ScriptPath?: string;
  /** 脚本文件FileId。 */
  ScriptFileId?: string;
  /** 多个脚本文件路径 */
  ScriptPaths?: string[];
  /** 解说视频存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 输出视频字幕文件 */
  OutputSubtitlePath?: string;
  /** 多个输出视频字幕文件，与输出的VideoPaths对应 */
  OutputSubtitlePaths?: string[];
}

/** AI解说二创结果类型 */
declare interface AiAnalysisTaskReelResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** AI解说二创任务输入。 */
  Input?: AiAnalysisTaskReelInput;
  /** AI解说二创任务输出。 */
  Output?: AiAnalysisTaskReelOutput | null;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string | null;
  /** 任务进度。 */
  Progress?: number | null;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string | null;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string | null;
}

/** 拆条任务输入类型 */
declare interface AiAnalysisTaskSegmentInput {
  /** 拆条任务模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能拆条结果信息 */
declare interface AiAnalysisTaskSegmentOutput {
  /** 智能拆条子片段列表。 */
  SegmentSet?: SegmentRecognitionItem[];
  /** 视频摘要，离线场景用。 */
  Abstract?: string | null;
}

/** 拆条结果类型 */
declare interface AiAnalysisTaskSegmentResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 拆条任务输入。 */
  Input?: AiAnalysisTaskSegmentInput;
  /** 拆条任务输出。 */
  Output?: AiAnalysisTaskSegmentOutput | null;
}

/** 智能标签任务输入类型 */
declare interface AiAnalysisTaskTagInput {
  /** 视频智能标签模板 ID。 */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 智能标签结果信息 */
declare interface AiAnalysisTaskTagOutput {
  /** 视频智能标签列表。 */
  TagSet: MediaAiAnalysisTagItem[];
}

/** 智能标签结果类型 */
declare interface AiAnalysisTaskTagResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能标签任务输入。 */
  Input?: AiAnalysisTaskTagInput;
  /** 智能标签任务输出。 */
  Output?: AiAnalysisTaskTagOutput | null;
}

/** 视频（音频）理解任务输入 */
declare interface AiAnalysisTaskVideoComprehensionInput {
  /** 视频（音频）理解模板ID */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 视频（音频）理解输出内容结果信息 */
declare interface AiAnalysisTaskVideoComprehensionOutput {
  /** 视频（音频）理解内容详情 */
  VideoComprehensionAnalysisResult?: string;
  /** 视频（音频）理解扩展信息 */
  VideoComprehensionExtInfo?: string;
  /** 视频分镜理解结果 */
  VideoComprehensionResultList?: VideoComprehensionResultItem[];
}

/** 视频（音频）理解结果 */
declare interface AiAnalysisTaskVideoComprehensionResult {
  /** 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败 */
  ErrCode?: number;
  /** 错误信息 */
  Message?: string;
  /** 视频（音频）理解输入 */
  Input?: AiAnalysisTaskVideoComprehensionInput;
  /** 视频（音频）理解输出 */
  Output?: AiAnalysisTaskVideoComprehensionOutput | null;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表 */
  ErrCodeExt?: string;
  /** 任务进度 */
  Progress?: number;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string;
  /** 任务执行完毕时间，采用 ISO 日期格式。 */
  FinishTime?: string;
}

/** 视频去重任务输入类型 */
declare interface AiAnalysisTaskVideoRemakeInput {
  /** 视频智能去重模板 ID */
  Definition?: number;
  /** 扩展参数。 */
  ExtendedParameter?: string;
}

/** 视频去重结果信息 */
declare interface AiAnalysisTaskVideoRemakeOutput {
  /** 视频智能去重文件路径 */
  Path?: string;
  /** 智能视频去重的存储位置 */
  OutputStorage?: TaskOutputStorage;
}

/** 视频去重结果数据结构 */
declare interface AiAnalysisTaskVideoRemakeResult {
  /** 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败 */
  ErrCode?: number;
  /** 错误信息 */
  Message?: string;
  /** 去重任务输入 */
  Input?: AiAnalysisTaskVideoRemakeInput;
  /** 去重任务输出 */
  Output?: AiAnalysisTaskVideoRemakeOutput | null;
}

/** 图片处理图层融合配置 */
declare interface AiComposeConfig {
  /** 能力配置开关。ON：开启（默认值）；OFF：关闭。 */
  Switch?: string;
  /** 合成模型。可选值：compose-1.0-lite（默认值，可不传）。 */
  Model?: string;
  /** 画布定义。可省略：省略时取 ZIndex 最小的图层（底层图层）的自然尺寸。 */
  Canvas?: ImageComposeCanvas;
  /** 图层列表，图层的唯一来源。至少 1 层、最多 20 层。 */
  Layers?: ImageComposeLayer[];
}

/** 内容审核结果 */
declare interface AiContentReviewResult {
  /** 任务的类型，可以取的值有：Porn：图片鉴黄Terrorism：图片敏感Political：图片敏感Porn.Asr：Asr 文字鉴黄Porn.Ocr：Ocr 文字鉴黄Political.Asr：Asr 文字敏感Political.Ocr：Ocr 文字敏感Terrorism.Ocr：Ocr 文字敏感Prohibited.Asr：Asr 文字鉴违禁Prohibited.Ocr：Ocr 文字鉴违禁 */
  Type: string;
  /** 采样频率，即对视频每秒截取进行审核的帧数。 */
  SampleRate: number;
  /** 审核的视频时长，单位：秒。 */
  Duration: number;
  /** 视频内容审核智能画面鉴黄任务的查询结果，当任务类型为 Porn 时有效。 */
  PornTask: AiReviewTaskPornResult | null;
  /** 视频内容审核智能画面敏感任务的查询结果，当任务类型为 Terrorism 时有效。 */
  TerrorismTask: AiReviewTaskTerrorismResult | null;
  /** 视频内容审核智能画面敏感任务的查询结果，当任务类型为 Political 时有效。 */
  PoliticalTask: AiReviewTaskPoliticalResult | null;
  /** 视频内容审核 Asr 文字鉴黄任务的查询结果，当任务类型为 Porn.Asr 时有效。 */
  PornAsrTask: AiReviewTaskPornAsrResult | null;
  /** 视频内容审核 Ocr 文字鉴黄任务的查询结果，当任务类型为 Porn.Ocr 时有效。 */
  PornOcrTask: AiReviewTaskPornOcrResult | null;
  /** 视频内容审核 Asr 文字敏感任务的查询结果，当任务类型为 Political.Asr 时有效。 */
  PoliticalAsrTask: AiReviewTaskPoliticalAsrResult | null;
  /** 视频内容审核 Ocr 文字敏感任务的查询结果，当任务类型为 Political.Ocr 时有效。 */
  PoliticalOcrTask: AiReviewTaskPoliticalOcrResult | null;
  /** 视频内容审核 Ocr 文字敏感任务的查询结果，当任务类型为 Terrorism.Ocr 时有效。 */
  TerrorismOcrTask: AiReviewTaskTerrorismOcrResult | null;
  /** 视频内容审核 Asr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Asr 时有效。 */
  ProhibitedAsrTask: AiReviewTaskProhibitedAsrResult | null;
  /** 视频内容审核 Ocr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Ocr 时有效。 */
  ProhibitedOcrTask: AiReviewTaskProhibitedOcrResult | null;
}

/** 智能内容审核任务类型 */
declare interface AiContentReviewTaskInput {
  /** 视频内容审核模板 ID。 */
  Definition: number;
}

/** 智能抠图配置。 */
declare interface AiCutoutConfig {
  /** 能力配置开关，可选值： ON：开启； OFF：关闭。 默认值：ON。 */
  Switch?: string;
  /** 抠图目标类型指定："foreground"（默认）/ "pattern" */
  Type?: string;
  /** 图案抠图配置。仅在Type为pattern时生效。 */
  PatternConfig?: PatternConfig;
  /** 抠图模型选择。枚举值：cutout-1.0-lite： 基础版，速度最快cutout-1.0-flash： 标准版，质量-速度平衡 */
  Model?: string;
}

/** 智能图层拆分配置。 */
declare interface AiDecomposeConfig {
  /** 能力配置开关。枚举值：ON： 开启图层分离功能。OFF： 关闭图层分离功能。默认值：ON */
  Switch?: string;
  /** 预期拆层数量。取值范围：[2, 17] */
  Layers?: number;
  /** 提示词。 */
  Prompt?: string;
  /** 模型名称。枚举值：decompose-1.0-flash： 1.0版本 flash模型 */
  Model?: string;
}

/** Ai自动生成漫剧的输入 */
declare interface AiDramaInput {
  /** ai漫剧剧本参数格式：无入参限制：无 */
  Script: string;
  /** ai漫剧风格枚举值：chinese_ink_wash： 国风水墨fantasy_cyberpunk： 奇幻赛博朋克japanese_anime_2d： 日漫二次元默认值：chinese_ink_wash枚举值：realistic_live_action： 真人写实chinese_ink_wash： 国风水墨fantasy_cyberpunk： 奇幻赛博朋克japanese_anime_2d： 日漫二次元默认值：chinese_ink_wash */
  Style: string;
  /** 宽高比枚举值：16:9： 16:99:16： 9:16默认值：16:9 */
  Ratio: string;
  /** 输出视频分辨率枚举值：720p： 720p1080p： 1080p默认值：720p */
  Resolution: string;
}

/** 智能扩图配置。 */
declare interface AiExpansionConfig {
  /** 能力配置开关，可选值： ON：开启； OFF：关闭。 默认值：ON。 */
  Switch?: string;
  /** 扩图目标比例，需与 Width 或 Height 之一搭配使用，用于推算另一边（Width、Height 都指定时忽略）入参限制：当前支持"1:1" "3:2" "2:3" "3:4" "4:3" "4:5" "5:4" "9:16" "16:9" "21:9" */
  AspectRatio?: string;
  /** 目标宽度，需与 Height 或 AspectRatio 搭配使用。 宽、高中较短的一边不能超过 2048（最大 4096×2048）取值范围：[128, 4096] */
  Width?: number;
  /** 目标高度。需与 Width 或 AspectRatio 搭配使用。 宽、高中较短的一边不能超过 2048（最大 4096×2048）取值范围：[128, 4096] */
  Height?: number;
}

/** 视频裂变输入 */
declare interface AiFissionInput {
  /** 视频裂变参考图url */
  ImageUrls: string[];
  /** 视频裂变商品信息参考文案 */
  Text?: string;
}

/** 分段信息。 */
declare interface AiParagraphInfo {
  /** 分段摘要 */
  Summary?: string | null;
  /** 分段标题 */
  Title?: string;
  /** 分段关键词 */
  Keywords?: string[];
  /** 分段起始时间点，秒 */
  StartTimeOffset?: number | null;
  /** 分段结束时间点，秒 */
  EndTimeOffset?: number | null;
}

/** 智能套图配置 */
declare interface AiPosterSuiteConfig {
  /** 出图模式枚举值：auto： 全自动模式。此模式下支持CustomVariables传入。modify： 修改模式。此模式下需要在AddOnParameter.ExtPrompt字段提供对应描述。此模式下禁止CustomVariables传入。默认值：auto */
  Mode?: string;
  /** 电商平台视觉模板id如需个性化定制视觉模板，请提交工单。 */
  Definition?: number;
  /** 子图配置。 */
  Recipe?: RecipeItem[];
  /** 子图文案语言。枚举值：zh-CN： 简体中文en-US： 美式英语默认值：zh-CN如需支持更多语言输出，请提交工单。 */
  Language?: string;
  /** 子图比例。枚举值：1:1： 1:13:4： 3:44:3： 4:39:16： 9:1616:9： 16:9默认值：1:1 */
  PanelRatio?: string;
  /** 子图分辨率枚举值：720： 7201K： 1K2K： 2K4K： 4K默认值：1K */
  PanelResolution?: string;
  /** 用户自定义变量。 */
  CustomVariables?: CustomVariable[];
  /** 模型名称。枚举值：suite-1.0-flash： suite-1.0-flashsuite-1.0-lite： suite-1.0-lite */
  Model?: string;
}

/** 媒体质检输入参数类型 */
declare interface AiQualityControlTaskInput {
  /** 媒体质检模板 ID 。可以直接使用预设模板，也可以在控制台自定义模板。预设模板如下：- 10：开启所有质检项；- 20：仅开启格式诊断对应质检项；- 30：仅开启无参考打分对应质检项；- 40：仅开启画面质量对应质检项。 */
  Definition?: number | null;
  /** 渠道扩展参数json序列化字符串。 */
  ChannelExtPara?: string | null;
}

/** 智能识别结果。 */
declare interface AiRecognitionResult {
  /** 任务的类型，取值范围：FaceRecognition：人脸识别，AsrWordsRecognition：语音关键词识别，OcrWordsRecognition：文本关键词识别，AsrFullTextRecognition：语音全文识别，OcrFullTextRecognition：文本全文识别。TransTextRecognition：语音翻译。 */
  Type?: string;
  /** 人脸识别结果，当 Type 为 FaceRecognition 时有效。 */
  FaceTask?: AiRecognitionTaskFaceResult | null;
  /** 语音关键词识别结果，当 Type 为 AsrWordsRecognition 时有效。 */
  AsrWordsTask?: AiRecognitionTaskAsrWordsResult | null;
  /** 语音全文识别结果，当 Type 为 AsrFullTextRecognition 时有效。 */
  AsrFullTextTask?: AiRecognitionTaskAsrFullTextResult | null;
  /** 文本关键词识别结果，当 Type 为 OcrWordsRecognition 时有效。 */
  OcrWordsTask?: AiRecognitionTaskOcrWordsResult | null;
  /** 文本全文识别结果，当 Type 为 OcrFullTextRecognition 时有效。 */
  OcrFullTextTask?: AiRecognitionTaskOcrFullTextResult | null;
  /** 翻译结果，当 Type 为TransTextRecognition 时有效。 */
  TransTextTask?: AiRecognitionTaskTransTextResult | null;
  /** 物体识别结果，当Type 为ObjectRecognition 时有效。 */
  ObjectTask?: AiRecognitionTaskObjectResult | null;
}

/** 语音全文识别结果。 */
declare interface AiRecognitionTaskAsrFullTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 语音全文识别任务输入信息。 */
  Input?: AiRecognitionTaskAsrFullTextResultInput;
  /** 语音全文识别任务输出信息。 */
  Output?: AiRecognitionTaskAsrFullTextResultOutput | null;
  /** 任务进度。 */
  Progress?: number | null;
}

/** 语音全文识别的输入。 */
declare interface AiRecognitionTaskAsrFullTextResultInput {
  /** 语音全文识别模板 ID。 */
  Definition?: number;
}

/** 语音全文识别结果。 */
declare interface AiRecognitionTaskAsrFullTextResultOutput {
  /** 语音全文识别片段列表。 */
  SegmentSet?: AiRecognitionTaskAsrFullTextSegmentItem[];
  /** 字幕文件地址。 */
  SubtitlePath?: string;
  /** 字幕文件存储位置。 */
  OutputStorage?: TaskOutputStorage;
}

/** 语音全文识别片段。 */
declare interface AiRecognitionTaskAsrFullTextSegmentItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别文本。 */
  Text?: string;
  /** 字词时间戳信息。 */
  Wordlist?: WordResult[];
}

/** 语音关键词识别结果。 */
declare interface AiRecognitionTaskAsrWordsResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 语音关键词识别任务输入信息。 */
  Input?: AiRecognitionTaskAsrWordsResultInput;
  /** 语音关键词识别任务输出信息。 */
  Output?: AiRecognitionTaskAsrWordsResultOutput | null;
}

/** 语音关键词识别输入。 */
declare interface AiRecognitionTaskAsrWordsResultInput {
  /** 语音关键词识别模板 ID。 */
  Definition?: number;
}

/** 语音关键词识别结果。 */
declare interface AiRecognitionTaskAsrWordsResultItem {
  /** 语音关键词。 */
  Word?: string;
  /** 语音关键词出现的时间片段列表。 */
  SegmentSet?: AiRecognitionTaskAsrWordsSegmentItem[];
}

/** 语音关键词识别输出。 */
declare interface AiRecognitionTaskAsrWordsResultOutput {
  /** 语音关键词识别结果集。 */
  ResultSet: AiRecognitionTaskAsrWordsResultItem[];
}

/** 语音识别片段。 */
declare interface AiRecognitionTaskAsrWordsSegmentItem {
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
}

/** 人脸识别结果。 */
declare interface AiRecognitionTaskFaceResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 人脸识别任务输入信息。 */
  Input?: AiRecognitionTaskFaceResultInput;
  /** 人脸识别任务输出信息。 */
  Output?: AiRecognitionTaskFaceResultOutput | null;
}

/** 人脸识别输入。 */
declare interface AiRecognitionTaskFaceResultInput {
  /** 人脸识别模板 ID。 */
  Definition?: number;
}

/** 人脸识别结果 */
declare interface AiRecognitionTaskFaceResultItem {
  /** 人物唯一标识 ID。 */
  Id?: string;
  /** 人物库类型，表示识别出的人物来自哪个人物库：Default：默认人物库；UserDefine：用户自定义人物库。 */
  Type?: string;
  /** 人物名称。 */
  Name?: string;
  /** 人物出现的片段结果集。 */
  SegmentSet?: AiRecognitionTaskFaceSegmentItem[];
  /** 人物性别：Male：男性；Female：女性。 */
  Gender?: string;
  /** 人物出生日期。 */
  Birthday?: string;
  /** 人物职业或者职务。 */
  Profession?: string;
  /** 人物毕业院校。 */
  SchoolOfGraduation?: string;
  /** 人物简介。 */
  Abstract?: string;
  /** 人物出生地或者籍贯。 */
  PlaceOfBirth?: string;
  /** 人物类型：Politician：官员；Artist：艺人。 */
  PersonType?: string;
  /** 敏感度标注：Normal：正常；Sensitive：敏感。 */
  Remark?: string;
  /** 截图链接 */
  Url?: string;
}

/** 智能人脸识别输出。 */
declare interface AiRecognitionTaskFaceResultOutput {
  /** 智能人脸识别结果集。 */
  ResultSet: AiRecognitionTaskFaceResultItem[];
}

/** 人脸识别结果片段 */
declare interface AiRecognitionTaskFaceSegmentItem {
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
}

/** 视频内容识别输入参数类型 */
declare interface AiRecognitionTaskInput {
  /** 视频智能识别模板 ID 。 */
  Definition: number;
  /** 用户扩展字段，一般场景不用填。 */
  UserExtPara?: string;
}

/** 物体识别结果。 */
declare interface AiRecognitionTaskObjectResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，0：成功，其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 物体识别任务输入信息。 */
  Input?: AiRecognitionTaskObjectResultInput;
  /** 物体识别任务输出信息。 */
  Output?: AiRecognitionTaskObjectResultOutput | null;
}

/** 物体识别任务输入类型。 */
declare interface AiRecognitionTaskObjectResultInput {
  /** 物体识别模板 ID。 */
  Definition?: number;
}

/** 单个物体识别结果。 */
declare interface AiRecognitionTaskObjectResultItem {
  /** 识别的物体名称。 */
  Name?: string;
  /** 物体出现的片段列表。 */
  SegmentSet?: AiRecognitionTaskObjectSeqmentItem[];
}

/** 智能物体识别输出。 */
declare interface AiRecognitionTaskObjectResultOutput {
  /** 智能物体识别结果集。 */
  ResultSet: AiRecognitionTaskObjectResultItem[];
}

/** 物体识别结果片段。 */
declare interface AiRecognitionTaskObjectSeqmentItem {
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
}

/** 文本全文识别结果。 */
declare interface AiRecognitionTaskOcrFullTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 文本全文识别任务输入信息。 */
  Input?: AiRecognitionTaskOcrFullTextResultInput;
  /** 文本全文识别任务输出信息。 */
  Output?: AiRecognitionTaskOcrFullTextResultOutput | null;
}

/** 文本全文识别输入。 */
declare interface AiRecognitionTaskOcrFullTextResultInput {
  /** 文本全文识别模板 ID。 */
  Definition?: number;
}

/** 文本全文识别输出。 */
declare interface AiRecognitionTaskOcrFullTextResultOutput {
  /** 文本全文识别结果集。 */
  SegmentSet: AiRecognitionTaskOcrFullTextSegmentItem[];
}

/** 文本全文识别片段。 */
declare interface AiRecognitionTaskOcrFullTextSegmentItem {
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别片段结果集。 */
  TextSet?: AiRecognitionTaskOcrFullTextSegmentTextItem[];
}

/** 文本全文识别片段。 */
declare interface AiRecognitionTaskOcrFullTextSegmentTextItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
  /** 识别文本。 */
  Text?: string;
}

/** 文本关键识别结果。 */
declare interface AiRecognitionTaskOcrWordsResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 文本关键词识别任务输入信息。 */
  Input?: AiRecognitionTaskOcrWordsResultInput;
  /** 文本关键词识别任务输出信息。 */
  Output?: AiRecognitionTaskOcrWordsResultOutput | null;
}

/** 文本关键词识别输入。 */
declare interface AiRecognitionTaskOcrWordsResultInput {
  /** 文本关键词识别模板 ID。 */
  Definition?: number;
}

/** 文本关键词识别结果。 */
declare interface AiRecognitionTaskOcrWordsResultItem {
  /** 文本关键词。 */
  Word?: string;
  /** 文本关键出现的片段列表。 */
  SegmentSet?: AiRecognitionTaskOcrWordsSegmentItem[];
}

/** 文本关键词识别输出。 */
declare interface AiRecognitionTaskOcrWordsResultOutput {
  /** 文本关键词识别结果集。 */
  ResultSet: AiRecognitionTaskOcrWordsResultItem[];
}

/** 文本识别片段。 */
declare interface AiRecognitionTaskOcrWordsSegmentItem {
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
}

/** 翻译结果。 */
declare interface AiRecognitionTaskTransTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 翻译任务输入信息。 */
  Input?: AiRecognitionTaskTransTextResultInput;
  /** 翻译任务输出信息。 */
  Output?: AiRecognitionTaskTransTextResultOutput | null;
  /** 任务进度。 */
  Progress?: number | null;
}

/** 翻译的输入。 */
declare interface AiRecognitionTaskTransTextResultInput {
  /** 翻译模板 ID。 */
  Definition?: number;
}

/** 翻译结果。 */
declare interface AiRecognitionTaskTransTextResultOutput {
  /** 翻译片段列表。 */
  SegmentSet?: AiRecognitionTaskTransTextSegmentItem[];
  /** 字幕文件地址。 */
  SubtitlePath?: string;
}

/** 翻译片段。 */
declare interface AiRecognitionTaskTransTextSegmentItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别文本。 */
  Text?: string;
  /** 翻译文本。 */
  Trans?: string;
  /** 字词时间戳信息。 */
  Wordlist?: WordResult[];
}

/** 大模型修复 */
declare interface AiRestorationConfig {
  /** 能力配置开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  Switch?: string;
  /** 强度类型枚举值：weak： 弱normal： 中strong： 强默认值：normal */
  Type?: string | null;
}

/** 内容审核 Asr 文字敏感任务输入参数类型 */
declare interface AiReviewPoliticalAsrTaskInput {
  /** 模板 ID。 */
  Definition: number;
}

/** Asr 文字敏感信息 */
declare interface AiReviewPoliticalAsrTaskOutput {
  /** Asr 文字敏感评分，分值为0到100。 */
  Confidence?: number;
  /** Asr 文字敏感结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Asr 文字敏感嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewAsrTextSegmentItem[];
}

/** 内容审核 Ocr 文字敏感任务输入参数类型 */
declare interface AiReviewPoliticalOcrTaskInput {
  /** 模板 ID。 */
  Definition: number;
}

/** Ocr 文字敏感信息 */
declare interface AiReviewPoliticalOcrTaskOutput {
  /** Ocr 文字敏感评分，分值为0到100。 */
  Confidence?: number;
  /** Ocr 文字敏感结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Ocr 文字有敏感嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewOcrTextSegmentItem[];
}

/** 内容审核敏感任务输入参数类型 */
declare interface AiReviewPoliticalTaskInput {
  /** 模板 ID。 */
  Definition: number;
}

/** 涉敏信息 */
declare interface AiReviewPoliticalTaskOutput {
  /** 视频涉敏评分，分值为0到100。 */
  Confidence?: number;
  /** 涉敏结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 视频涉敏结果标签。内容审核模板[画面涉敏任务控制参数](https://cloud.tencent.com/document/api/862/37615)里 LabelSet 参数与此参数取值范围的对应关系：violation_photo：violation_photo：违规图标。其他（即 politician/entertainment/sport/entrepreneur/scholar/celebrity/military）：politician：涉敏人物。 */
  Label?: string;
  /** 有涉敏嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewPoliticalSegmentItem[];
}

/** 内容审核 Asr 文字鉴黄任务输入参数类型 */
declare interface AiReviewPornAsrTaskInput {
  /** 鉴黄模板 ID。 */
  Definition?: number;
}

/** Asr 文字涉黄信息 */
declare interface AiReviewPornAsrTaskOutput {
  /** Asr 文字涉黄评分，分值为0到100。 */
  Confidence?: number;
  /** Asr 文字涉黄结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Asr 文字有涉黄嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewAsrTextSegmentItem[];
}

/** 内容审核 Ocr 文字鉴黄任务输入参数类型 */
declare interface AiReviewPornOcrTaskInput {
  /** 鉴黄模板 ID。 */
  Definition?: number;
}

/** Ocr 文字涉黄信息 */
declare interface AiReviewPornOcrTaskOutput {
  /** Ocr 文字涉黄评分，分值为0到100。 */
  Confidence?: number;
  /** Ocr 文字涉黄结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Ocr 文字有涉黄嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewOcrTextSegmentItem[];
}

/** 内容审核鉴黄任务输入参数类型 */
declare interface AiReviewPornTaskInput {
  /** 鉴黄模板 ID。 */
  Definition: number | null;
}

/** 鉴黄结果信息 */
declare interface AiReviewPornTaskOutput {
  /** 视频鉴黄评分，分值为0到100。 */
  Confidence?: number;
  /** 鉴黄结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 视频鉴黄结果标签，取值范围：porn：色情。sexy：性感。vulgar：低俗。intimacy：亲密行为。 */
  Label?: string;
  /** 有涉黄嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewSegmentItem[];
}

/** 内容审核 Asr 文字鉴违禁任务输入参数类型 */
declare interface AiReviewProhibitedAsrTaskInput {
  /** 鉴违禁模板 ID。 */
  Definition?: number;
}

/** Asr 文字涉违禁信息 */
declare interface AiReviewProhibitedAsrTaskOutput {
  /** Asr 文字涉违禁评分，分值为0到100。 */
  Confidence?: number;
  /** Asr 文字涉违禁结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Asr 文字有涉违禁嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewAsrTextSegmentItem[];
}

/** 内容审核 Ocr 文字鉴违禁任务输入参数类型 */
declare interface AiReviewProhibitedOcrTaskInput {
  /** 鉴违禁模板 ID。 */
  Definition?: number;
}

/** Ocr 文字涉违禁信息 */
declare interface AiReviewProhibitedOcrTaskOutput {
  /** Ocr 文字涉违禁评分，分值为0到100。 */
  Confidence?: number;
  /** Ocr 文字涉违禁结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Ocr 文字有涉违禁嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewOcrTextSegmentItem[];
}

/** 内容审核 Asr 文字敏感任务结果类型 */
declare interface AiReviewTaskPoliticalAsrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Asr 文字敏感任务输入。 */
  Input?: AiReviewPoliticalAsrTaskInput;
  /** 内容审核 Asr 文字敏感任务输出。 */
  Output?: AiReviewPoliticalAsrTaskOutput | null;
}

/** 内容审核 Ocr 文字敏感任务结果类型 */
declare interface AiReviewTaskPoliticalOcrResult {
  /** 任务状态，有 PROCESSING，SUCCESS，FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Ocr 文字敏感任务输入。 */
  Input?: AiReviewPoliticalOcrTaskInput;
  /** 内容审核 Ocr 文字敏感任务输出。 */
  Output?: AiReviewPoliticalOcrTaskOutput | null;
}

/** 内容审核涉敏任务结果类型 */
declare interface AiReviewTaskPoliticalResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核涉敏任务输入。 */
  Input?: AiReviewPoliticalTaskInput;
  /** 内容审核涉敏任务输出。 */
  Output?: AiReviewPoliticalTaskOutput | null;
}

/** 内容审核 Asr 文字鉴黄任务结果类型 */
declare interface AiReviewTaskPornAsrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Asr 文字鉴黄任务输入。 */
  Input?: AiReviewPornAsrTaskInput;
  /** 内容审核 Asr 文字鉴黄任务输出。 */
  Output?: AiReviewPornAsrTaskOutput | null;
}

/** 内容审核 Ocr 文字鉴黄任务结果类型 */
declare interface AiReviewTaskPornOcrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Ocr 文字鉴黄任务输入。 */
  Input?: AiReviewPornOcrTaskInput;
  /** 内容审核 Ocr 文字鉴黄任务输出。 */
  Output?: AiReviewPornOcrTaskOutput | null;
}

/** 内容审核鉴黄任务结果类型 */
declare interface AiReviewTaskPornResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核鉴黄任务输入。 */
  Input?: AiReviewPornTaskInput;
  /** 内容审核鉴黄任务输出。 */
  Output?: AiReviewPornTaskOutput | null;
}

/** 内容审核 Asr 文字鉴任违禁务结果类型 */
declare interface AiReviewTaskProhibitedAsrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Asr 文字鉴违禁任务输入。 */
  Input?: AiReviewProhibitedAsrTaskInput;
  /** 内容审核 Asr 文字鉴违禁任务输出。 */
  Output?: AiReviewProhibitedAsrTaskOutput | null;
}

/** 内容审核 Ocr 文字鉴任违禁务结果类型 */
declare interface AiReviewTaskProhibitedOcrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Ocr 文字鉴违禁任务输入。 */
  Input?: AiReviewProhibitedOcrTaskInput;
  /** 内容审核 Ocr 文字鉴违禁任务输出。 */
  Output?: AiReviewProhibitedOcrTaskOutput | null;
}

/** 内容审核 Ocr 文字敏感任务结果类型 */
declare interface AiReviewTaskTerrorismOcrResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核 Ocr 文字敏感任务输入。 */
  Input?: AiReviewTerrorismOcrTaskInput;
  /** 内容审核 Ocr 文字敏感任务输出。 */
  Output?: AiReviewTerrorismOcrTaskOutput | null;
}

/** 内容审核涉敏任务结果类型 */
declare interface AiReviewTaskTerrorismResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 内容审核涉敏任务输入。 */
  Input?: AiReviewTerrorismTaskInput;
  /** 内容审核涉敏任务输出。 */
  Output?: AiReviewTerrorismTaskOutput | null;
}

/** 内容审核 Ocr 文字敏感任务输入参数类型 */
declare interface AiReviewTerrorismOcrTaskInput {
  /** 模板 ID。 */
  Definition: number;
}

/** Ocr 文字涉敏信息 */
declare interface AiReviewTerrorismOcrTaskOutput {
  /** Ocr 文字涉敏评分，分值为0到100。 */
  Confidence?: number;
  /** Ocr 文字涉敏结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** Ocr 文字有涉敏嫌疑的视频片段列表。 */
  SegmentSet?: MediaContentReviewOcrTextSegmentItem[];
}

/** 内容审核涉敏任务输入参数类型 */
declare interface AiReviewTerrorismTaskInput {
  /** 模板 ID。 */
  Definition: number;
}

/** 涉敏信息 */
declare interface AiReviewTerrorismTaskOutput {
  /** 视频涉敏评分，分值为0到100。 */
  Confidence: number;
  /** 涉敏结果建议，取值范围：pass。review。block。 */
  Suggestion: string;
  /** 视频涉敏结果标签，取值范围：guns：武器枪支。crowd：人群聚集。police：警察部队。bloody：血腥画面。banners：涉敏旗帜。militant：武装分子。explosion：爆炸火灾。terrorists：涉敏人物。scenario：涉敏画面。 */
  Label: string;
  /** 有涉敏嫌疑的视频片段列表。 */
  SegmentSet: MediaContentReviewSegmentItem[];
}

/** AI 样本管理，人脸信息。 */
declare interface AiSampleFaceInfo {
  /** 人脸图片 ID。 */
  FaceId?: string;
  /** 人脸图片地址。 */
  Url?: string;
}

/** AI 样本管理，人脸数据操作。 */
declare interface AiSampleFaceOperation {
  /** 操作类型，可选值：add（添加）、delete（删除）、reset（重置）。重置操作将清空该人物已有人脸数据，并添加 FaceContents 指定人脸数据。 */
  Type: string;
  /** 人脸 ID 集合，当 Type为delete 时，该字段必填。 */
  FaceIds?: string[];
  /** 人脸图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串集合。当 Type为add 或 reset 时，该字段必填；数组长度限制：5 张图片。注意：图片必须是单人像正面人脸较清晰的照片，像素不低于 200*200。 */
  FaceContents?: string[];
}

/** AI 样本管理，处理失败的人脸信息 */
declare interface AiSampleFailFaceInfo {
  /** 对应入参 FaceContents 中错误图片下标，从 0 开始。 */
  Index?: number;
  /** 错误码，取值：0：成功；其他：失败。 */
  ErrCode?: number;
  /** 错误描述。 */
  Message?: string;
}

/** AI 样本管理，人物信息。 */
declare interface AiSamplePerson {
  /** 人物 ID。 */
  PersonId?: string;
  /** 人物名称。 */
  Name?: string;
  /** 人物描述。 */
  Description?: string;
  /** 人脸信息。 */
  FaceInfoSet?: AiSampleFaceInfo[];
  /** 人物标签。 */
  TagSet?: string[];
  /** 应用场景。 */
  UsageSet?: string[];
  /** 创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
}

/** AI 样本管理，标签操作。 */
declare interface AiSampleTagOperation {
  /** 操作类型，可选值：add（添加）、delete（删除）、reset（重置）。 */
  Type: string;
  /** 标签，长度限制：128 个字符。 */
  Tags: string[];
}

/** AI 样本管理，关键词输出信息。 */
declare interface AiSampleWord {
  /** 关键词。 */
  Keyword?: string;
  /** 关键词标签。 */
  TagSet?: string[];
  /** 关键词应用场景。 */
  UsageSet?: string[];
  /** 创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
}

/** AI 样本管理，关键词输入信息。 */
declare interface AiSampleWordInfo {
  /** 关键词，长度限制：20 个字符。 */
  Keyword: string;
  /** 关键词标签数组长度限制：20 个标签；单个标签长度限制：128 个字符。 */
  Tags?: string[];
}

/** 智能分镜拆解配置。 */
declare interface AiStoryboardConfig {
  /** 能力配置开关，可选值： ON：开启； OFF：关闭。 默认值：ON。 */
  Switch?: string;
  /** 指定提取的分镜图的序号，从0开始计数，不填写则返回所有分镜图。 */
  ProcessIndex?: number;
}

/** 虚拟试穿任务配置。 */
declare interface AiTryOnConfig {
  /** 换装模型，取值：tryon-1.0-litetryon-1.0-flashtryon-1.0-pro */
  Model: string;
  /** 换装指令。为空时使用内置指令。 */
  Prompt?: string;
  /** 输出图片分辨率，取值：1K2K4K默认值：1K */
  Resolution?: string;
}

/** Aigc生音频扩展参数。 */
declare interface AigcAudioExtraParam {
  /** 资源id，根据具体需要填写。 */
  ResourceId?: string;
  /** 指定的音频输出格式。 */
  OutputAudioFormat?: string;
}

/** Aigc生音频任务，输出的音频信息。 */
declare interface AigcAudioOutputAudioInfo {
  /** 音频URl。 */
  Url?: string;
  /** 音频时长。 */
  Duration?: number;
}

/** Aigc生音频任务，输出的视频信息。 */
declare interface AigcAudioOutputVideoInfo {
  /** 视频URL。 */
  Url?: string;
  /** 视频时长。 */
  Duration?: number;
}

/** 参考音频信息。 */
declare interface AigcAudioReferenceAudioInfo {
  /** 参考音频URL信息。需外网可访问。 */
  AudioUrl?: string;
  /** 参考类型。 */
  ReferenceType?: string;
}

/** 用于AIGC视频生成的参考视频素材。 */
declare interface AigcAudioReferenceVideoInfo {
  /** 参考视频url。需要外网可访问。 */
  VideoUrl?: string;
}

/** 用于AIGC创作图片时用到的扩展参数信息。 */
declare interface AigcImageExtraParam {
  /** 指定所生成视频的宽高比。不同模型支持的宽高比:Kling 2.1支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。Kling 3.0支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。Kling 3.0-Omni支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。Kling O1支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。Vidu q2支持：16:9、9:16、1:1、3:4、4:3、21:9、2:3、3:2。MJ v7的宽高比需要在 prompt 中进行指定。注：具体模型的宽高比参数，可查看相应模型官网获取更完整描述。 */
  AspectRatio?: string;
  /** 指定图片输出分辨率。支持该参数的模型：支持选择: 720P, 1080P, 2K, 4K。wand-vega-image模型支持的分辨率:1K, 2K, 4K。 */
  Resolution?: string;
  /** 是否添加图标水印。默认不加。1-添加，0-不添加。取值范围：[0, 1]默认值：0 */
  LogoAdd?: number;
  /** 指定图片的输出格式，支持jpeg, png。 */
  OutputFormat?: string;
}

/** 用于AIGC创作的图片信息。 */
declare interface AigcImageInfo {
  /** 用于指导视频生成的图片 URL。该URL需外网可访问。同时允许爬虫拉取。 */
  ImageUrl?: string;
  /** 参考类型。注意：1. 当模型使用Vidu的q2多参考生图时，也可用于指定主体id。2. 当使用GV模型时，可作为参考方式,可选asset(素材)、style(风格)。 */
  ReferenceType?: string;
}

/** Aigc结果文件上传COS时，需传入的信息。需创建并授权MPS_QcsRole角色。 */
declare interface AigcStoreCosParam {
  /** 存储至 COS 的 bucket 桶名称（含 appid 后缀）。需要转存至客户 COS 时必填。示例值：bucket-1250000000。 */
  CosBucketName?: string;
  /** 存储至 COS 的 bucket 区域，需与 bucket 所属区域一致。需要转存至客户 COS 时必填。示例值：ap-guangzhou。 */
  CosBucketRegion?: string;
  /** 存储至 COS 的 bucket 路径前缀，可选。为空时按任务 ID 命名；以 / 结尾时作为目录前缀；否则作为文件名前缀。示例值：my_file。 */
  CosBucketPath?: string;
}

/** Aigc任务详细信息 */
declare interface AigcTaskListItem {
  /** 任务ID */
  TaskId?: string;
  /** 任务类型枚举值：VideoRedraw： 转绘任务AIDrama： AI漫剧任务 */
  TaskType?: string;
  /** 任务状态枚举值：PENDING： 任务等待调度RUNNING： 任务运行中FINISHED： 任务执行成功STOP： 任务被中止FAILED： 任务失败TIMEOUT： 任务超时 */
  TaskStatus?: string;
  /** 任务创建时间 */
  CreateTime?: string;
  /** 任务开始调度时间 */
  ScheduledTime?: string;
  /** 任务结束时间 */
  FinishedTime?: string;
  /** 任务结果Url */
  Urls?: string[];
  /** 任务执行错误码 */
  TaskResultCode?: number;
  /** 任务执行错误信息 */
  TaskResultMsg?: string;
  /** 输出视频的分辨率 */
  Resolution?: string | null;
  /** 输出视频的宽高比 */
  Ratio?: string | null;
  /** 任务请求包 */
  RequestBody?: string | null;
  /** 任务其他信息 */
  TaskInfo?: string | null;
  /** 任务子状态 */
  Stage?: string | null;
}

/** 用于AIGC创作视频时用到的扩展参数信息。 */
declare interface AigcVideoExtraParam {
  /** 生成视频的分辨率，分辨率与选择模型及设置的视频时长相关。 不同模型支持的分辨率选项:Kling 720P(默认)，1080P。Kling 3.0、Kling 3.0-Omni 支持 4K。Hailuo 768P(默认)，1080P。Vidu 540P，720P(默认)，1080P。PixVerse 540P，720P(默认)，1080P。H2 720P，1080P(默认)。注意：除模型可支持的分辨率外，还可以生成 2K、4K分辨率。 */
  Resolution?: string;
  /** 指定所生成视频的宽高比。 不同模型对于此参数的支持：Kling 仅文生视频支持, 16:9(默认值)、9:16、 1:1。Hailuo 暂不支持。Vidu 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、1:1]，其中仅 q2 支持 4:3、3:4。PixVerse 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、1:1、2:3、3:2、21:9]，其中仅 v6、c1 支持 2:3、3:2、21:9。H2 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、4:5、5:4、1:1、21:9、9:21]。注：关于具体模型支持的宽高比例，可查看具体模型官网介绍获取更完整描述。 */
  AspectRatio?: string;
  /** 是否添加图标水印。Hailuo 支持此参数。Kling 支持此参数。Vidu 支持此参数。H2 支持此参数。 */
  LogoAdd?: number;
  /** 为视频生成音频。接受的值包括 true 或 false。 支持此参数的模型：Vidu，仅 q3 系列模型支持该参数，默认 false。PixVerse，默认 false。Kling，默认 false。 */
  EnableAudio?: boolean;
  /** 错峰模型，目前仅支持Vidu模型。错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消。 */
  OffPeak?: boolean;
  /** 是否为生成的视频添加背景音乐。默认：false，可选值 true 、false。注意：部分模型的版本支持。 */
  EnableBgm?: boolean;
}

/** 参考音频信息。 */
declare interface AigcVideoReferenceAudioInfo {
  /** 参考音频URL信息。需外网可访问。 */
  AudioUrl?: string;
}

/** 用于AIGC生视频创作的参考图片信息。 */
declare interface AigcVideoReferenceImageInfo {
  /** 用于指导视频生成的图片 URL。该URL需外网可访问。同时允许爬虫拉取。 */
  ImageUrl?: string;
  /** 参考类型。注意：1. 当使用GV模型时，可作为参考方式,可选asset(素材)、style(风格)。 */
  ReferenceType?: string;
}

/** 参考主体信息。对于Vidu模型：Id -> server_id， 通过主体创建接口获取的主体ID。name -> 主体ID， 后续通过@主体ID方式使用。对于Kling模型:id -> element_id， 主体ID, 通过主体创建接口获取的主体ID。 */
declare interface AigcVideoReferenceSubjectInfo {
  /** 参考主体的 ID。 */
  Id?: string;
  /** 主体名称。 */
  Name?: string;
  /** 主体音色ID。 */
  VoiceId?: string;
  /** 主体图片列表。 */
  ImageUrls?: string[];
  /** 主体视频列表。 */
  VideoUrls?: string[];
}

/** 用于AIGC视频生成的参考视频素材。 */
declare interface AigcVideoReferenceVideoInfo {
  /** 参考视频url。需要外网可访问。可作为特征参考视频，也可作为待编辑视频，默认为待编辑视频；可选择性保留视频原声通过ReferType参数区分参考视频类型：feature为特征参考视频，base为待编辑视频参考视频为待编辑视频时，不能定义视频首尾帧。 */
  VideoUrl?: string;
  /** 通过ReferType参数区分参考视频类型：feature为特征参考视频，base为待编辑视频。 */
  ReferType?: string;
  /** 通过KeepOriginalSound参数选择是否保留视频原声，yes为保留，no为不保留；当前参数对特征参考视频（feature）也生效。 */
  KeepOriginalSound?: string;
}

/** Alias-value配置信息。 */
declare interface AliasValueConf {
  /** Alias。 */
  Alias?: string;
  /** Value。 */
  Value?: string;
}

/** 转动图任务类型。 */
declare interface AnimatedGraphicTaskInput {
  /** 视频转动图模板 ID。 */
  Definition: number;
  /** 动图在视频中的开始时间，单位为秒。 */
  StartTimeOffset: number;
  /** 动图在视频中的结束时间，单位为秒。 */
  EndTimeOffset: number;
  /** 转动图后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 转动图后文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}_animatedGraphic_{definition}.{format}。 */
  OutputObjectPath?: string;
  /** 扩展参数。 */
  ExtInfo?: string;
}

/** 转动图模板详情。 */
declare interface AnimatedGraphicsTemplate {
  /** 转动图模板唯一标识。 */
  Definition?: number;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 转动图模板名称。 */
  Name?: string;
  /** 转动图模板描述。 */
  Comment?: string;
  /** 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 动图格式。 */
  Format?: string;
  /** 帧率。 */
  Fps?: number;
  /** 图片质量。 */
  Quality?: number;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
}

/** 去伪影（毛刺）配置 */
declare interface ArtifactRepairConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：weakstrong默认值：weak。 */
  Type?: string | null;
}

/** 语音全文识别任务控制参数 */
declare interface AsrFullTextConfigureInfo {
  /** 语音全文识别任务开关，可选值：ON：开启智能语音全文识别任务；OFF：关闭智能语音全文识别任务。 */
  Switch: string;
  /** 生成的字幕文件格式，不填或者填空字符串表示不生成字幕文件，可选值：vtt：生成 WebVTT 字幕文件。 */
  SubtitleFormat?: string;
  /** 视频源语言。 */
  SourceLanguage?: string;
}

/** 语音全文识别任务控制参数 */
declare interface AsrFullTextConfigureInfoForUpdate {
  /** 语音全文识别任务开关，可选值：ON：开启智能语音全文识别任务；OFF：关闭智能语音全文识别任务。 */
  Switch?: string;
  /** 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：vtt：生成 WebVTT 字幕文件。 */
  SubtitleFormat?: string;
  /** 视频源语言。 */
  SourceLanguage?: string;
}

/** 智能字幕热词参数 */
declare interface AsrHotWordsConfigure {
  /** 热词开关 */
  Switch?: string | null;
  /** 热词库ID */
  LibraryId?: string | null;
}

/** 热词库查询返回结果集 */
declare interface AsrHotwordsSet {
  /** 热词库 Id */
  HotwordsId?: string | null;
  /** 当前热词库状态，数值表示绑定该热词库的智能字幕模板数量。Status 为 0 ，表示该热词库没有被智能字幕模板引用可以删除；Status 不为 0，表示该热词库不能被删除。 */
  Status?: number | null;
  /** 热词库名称 */
  Name?: string | null;
  /** 热词库中的热词数量 */
  WordCount?: number | null;
  /** 热词文件上传时的文件名 */
  FileName?: string | null;
  /** 热词库创建时间 ISOUTC 时间格式 2006-01-02T15:04:05Z */
  CreateTime?: string | null;
  /** 热词库创建时间 ISOUTC 时间格式 2006-01-02T15:04:05Z */
  UpdateTime?: string | null;
  /** 0：临时热词库1：文件热词库 */
  Type?: number | null;
}

/** 单个热词信息 */
declare interface AsrHotwordsSetItem {
  /** 热词的序号 */
  Id?: number | null;
  /** 热词文本 */
  Text?: string | null;
  /** 词语权重，取值范围 1-10,11,100 */
  Weight?: number | null;
}

/** 语音关键词识别控制参数。 */
declare interface AsrWordsConfigureInfo {
  /** 语音关键词识别任务开关，可选值：ON：开启语音关键词识别任务；OFF：关闭语音关键词识别任务。 */
  Switch: string;
  /** 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
}

/** 语音关键词识别控制参数。 */
declare interface AsrWordsConfigureInfoForUpdate {
  /** 语音关键词识别任务开关，可选值：ON：开启语音关键词识别任务；OFF：关闭语音关键词识别任务。 */
  Switch?: string;
  /** 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
}

/** 线性组装信息查询 */
declare interface AssemblyUsageDetail {
  /** 频道id */
  ChannelID?: string;
  /** 日期 */
  Date?: string;
  /** 查询开始时间 */
  StartTime?: string;
  /** 查询结束时间 */
  EndTime?: string;
  /** 持续时间 */
  Duration?: number;
  /** 频道类型 */
  ChannelTier?: string;
  /** 频道名称 */
  ChannelName?: string;
}

/** 线性组装用量查询响应 */
declare interface AssemblyUsageInfo {
  /** 频道线性组装用量明细 */
  AssemblyUsageDetails?: AssemblyUsageDetail[];
  /** Basic频道类型总时长 */
  SumBasicChannelDuration?: number;
  /** Standard频道类型总时长 */
  SumStandardChannelDuration?: number;
}

/** 音量美化配置 */
declare interface AudioBeautifyConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可多选，可选值：declick：杂音去除deesser：齿音压制默认值：declick。 */
  Types?: string[] | null;
}

/** 音频降噪配置 */
declare interface AudioDenoiseConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
}

/** 音频增强配置 */
declare interface AudioEnhanceConfig {
  /** 音频降噪配置。 */
  Denoise?: AudioDenoiseConfig | null;
  /** 音频分离配置。 */
  Separate?: AudioSeparateConfig | null;
  /** 音量均衡配置。 */
  VolumeBalance?: VolumeBalanceConfig | null;
  /** 音频美化配置。 */
  Beautify?: AudioBeautifyConfig | null;
  /** 音频增强编辑。 */
  AudioEnhanceEdit?: AudioEnhanceEditConfig | null;
  /** 音频超分配置。 */
  AudioSR?: AudioSRConfig | null;
  /** 空间音频配置。 */
  SpatialAudio?: SpatialAudioConfig | null;
}

/** 音频增强编辑 */
declare interface AudioEnhanceEditConfig {
  /** 能力配置开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  Switch?: string;
  /** 音频编辑类型枚举值：restore： 修复开关开启时，必须显式指定枚举值 */
  Type?: string;
}

/** 音频超分配置 */
declare interface AudioSRConfig {
  /** 能力配置开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  Switch?: string;
  /** 音频超分类型枚举值：premium_hd： 臻品高清版premium_master： 臻品母带版默认值：premium_hd */
  Type?: string | null;
  /** 目标采样率枚举值：44100： 44.1kHz48000： 48kHz64000： 64kHz88200： 88.2kHz96000： 96kHz192000： 192kHz默认值：48000其中 192kHz 仅臻品母带版才可以使用 */
  Value?: number;
}

/** 音频分离配置 */
declare interface AudioSeparateConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 场景类型，可选值：normal：人声背景声场景music：演唱伴奏场景默认值：normal。 */
  Type?: string | null;
  /** 输出音轨，可选值：vocal：输出人声background：应用场景为normal时输出背景声，应用场景为music时输出伴奏默认值：vocal。 */
  Track?: string | null;
}

/** 音频流配置参数 */
declare interface AudioTemplateInfo {
  /** 音频流的编码格式。当不需要对音频进行转码时，可选值为：copy。当外层参数 Container 为 mp3 时，可选值为：mp3。当外层参数 Container 为 ogg 或 flac 时，可选值为：flac。当外层参数 Container 为 m4a 时，可选值为：aac；ac3。当外层参数 Container 为 mp4 或 flv 时，可选值为：aac：更适合 mp4；mp3：更适合 flv；mp2。当外层参数 Container 为 hls 时，可选值为：aac；mp3;eac3：自适应转码音轨合并时使用。当外层参数 Container 为 wav时，可选值为：pcm16, pcm24； */
  Codec: string;
  /** 音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。当取值为 0，表示音频码率和原始音频保持一致。注意：如果使用自适应转码音轨合并TrackChannelInfo参数，取值范围：1）、不能填0；2）、Codec为：aac时，取值范围：[26, 256];3）、Codec为：ac3时，取值范围：[26, 640];4)、Codec为：eac3时，取值范围：[26, 6144]，备注：当SampleRate为44100HZ，最大值为：5644，当SampleRate为48000HZ，最大值为：6144， */
  Bitrate: number;
  /** 音频流的采样率，不同编码标准支持的采样率选项不同。填0代表使用源音频的采样率数值。详细参考音频采样率支持范围文档单位：Hz注意：请确保源音频流的采样率在上述选项范围内，否则可能导致转码失败！ */
  SampleRate: number;
  /** 音频通道方式，可选值：0：声道数随源1：单通道2：双通道6：5.1声道当媒体的封装格式是音频格式（mp3）时，声道数不允许设为5.1声道。默认值：2。注意：设置音频声道随源时，如果转码音频编码格式不支持当前声道，转码任务可能会失败。 */
  AudioChannel?: number;
  /** 合并音轨信息。注意：此字段只是自适应转码生效， */
  TrackChannelInfo?: AudioTrackChannelInfo | null;
  /** 音频轨道语言，比如：chi、eng 注意：（1）遵循 ISO 639-2；（2）仅适用于自适应码流模板；（3）值为 source 表示保留源language */
  AudioLanguage?: string;
  /** 音频轨道名称，比如：中文、English 注意：（1）仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符；（2）仅适用于自适应码流模板；（3）值为source表示保留源name */
  AudioName?: string;
  /** 默认音频轨道。为true时指定当前音轨为默认音轨轨道，最多可指定1条默认轨道。 默认值：false */
  DefaultTrack?: boolean;
}

/** 音频流配置参数 */
declare interface AudioTemplateInfoForUpdate {
  /** 音频流的编码格式。当不需要对音频进行转码时，可选值为：copy。当外层参数 Container 为 mp3 时，可选值为：mp3。当外层参数 Container 为 ogg 或 flac 时，可选值为：flac。当外层参数 Container 为 m4a 时，可选值为：aac；ac3。当外层参数 Container 为 mp4 或 flv 时，可选值为：aac：更适合 mp4；mp3：更适合 flv；mp2。当外层参数 Container 为 hls 时，可选值为：aac；mp3。当外层参数 Container 为 wav时，可选值为：pcm16, pcm24； */
  Codec?: string | null;
  /** 音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。 当取值为 0，表示音频码率和原始音频保持一致。 */
  Bitrate?: number | null;
  /** 音频流的采样率，不同编码标准支持的采样率选项不同。填0代表使用源音频的采样率数值。详细参考音频采样率支持范围文档单位：Hz注意：请确保源音频流的采样率在上述选项范围内，否则可能导致转码失败！ */
  SampleRate?: number | null;
  /** 音频通道方式，可选值：0：声道数随源1：单通道2：双通道6：5.1声道当媒体的封装格式是音频格式（mp3）时，声道数不允许设为5.1声道。默认值：2。注意：设置音频声道随源时，如果转码音频编码格式不支持当前声道，转码任务可能会失败。 */
  AudioChannel?: number | null;
  /** 指定输出要保留的音频轨道。默认是全部保留源的。 */
  StreamSelects?: number[] | null;
}

/** 音轨信息 */
declare interface AudioTrackChannelInfo {
  /** 是否开启混音，可选值：0：表示不开启混音1：表示开启混音默认值：0 */
  ChannelsRemix?: number | null;
  /** 合并音轨输入类型，可选值：track：表示使用音轨id；track_channel： 表示使用音轨id和声道id；默认：track。注意：如果原视频是多声道，建议使用track_channel。 */
  SelectType?: string | null;
  /** 音轨信息 */
  InputTrackInfo?: TrackInfo[] | null;
}

/** AWS S3 文件是上传触发器。 */
declare interface AwsS3FileUploadTrigger {
  /** 绑定的 AWS S3 存储桶。 */
  S3Bucket: string;
  /** 绑定的桶所在 AWS 区域，目前支持： us-east-1 eu-west-3 */
  S3Region: string;
  /** 绑定的输入路径目录，必须为绝对路径，即以 `/` 开头和结尾。如`/movie/201907/`，不填代表根目录`/`。 */
  Dir?: string;
  /** 允许触发的文件格式列表，如 ["mp4", "flv", "mov"]。不填代表所有格式的文件都可以触发工作流。 */
  Formats?: string[];
  /** 绑定的 AWS S3 存储桶的秘钥ID。 */
  S3SecretId?: string | null;
  /** 绑定的 AWS S3 存储桶的秘钥Key。 */
  S3SecretKey?: string | null;
  /** 绑定的 AWS S3 存储桶对应的 SQS事件队列。注意：队列和桶需要在同一区域。 */
  AwsSQS?: AwsSQS | null;
}

/** Aws SQS 队列信息 */
declare interface AwsSQS {
  /** SQS 队列区域。 */
  SQSRegion: string | null;
  /** SQS 队列名称。 */
  SQSQueueName: string | null;
  /** 读写SQS的秘钥id。 */
  S3SecretId?: string | null;
  /** 读写SQS的秘钥key。 */
  S3SecretKey?: string | null;
}

/** 智能字幕结果。 */
declare interface BatchSmartSubtitlesResult {
  /** 智能字幕任务输入信息。 */
  Input?: SmartSubtitleTaskResultInput | null;
  /** 智能字幕输出信息 */
  Outputs?: SmartSubtitleTaskBatchOutput[] | null;
}

/** 批量任务子任务结果 */
declare interface BatchSubTaskResult {
  /** 批量任务输入信息 */
  InputInfos?: MediaInputInfo[] | null;
  /** 原始视频的元信息。 */
  Metadatas?: MediaMetaData[] | null;
  /** 智能字幕任务的执行结果 */
  SmartSubtitlesTaskResult?: BatchSmartSubtitlesResult | null;
}

/** 美颜配置 */
declare interface BeautyConfig {
  /** 美颜效果 */
  BeautyEffectItems?: BeautyEffectItemConfig[];
  /** 美颜滤镜 */
  BeautyFilterItems?: BeautyFilterItemConfig[];
  /** 美颜类型枚举值：auto： 智能自动美颜传入美颜参数时，忽略该参数。 */
  Type?: string;
}

/** 美颜效果配置项 */
declare interface BeautyEffectItemConfig {
  /** 类型名称。取值如下：Whiten：美白BlackAlpha1：美黑BlackAlpha2：较强美黑FoundationAlpha2：美白-粉白Clear：清晰度Sharpen：锐化Smooth：磨皮BeautyThinFace：瘦脸NatureFace：自然脸型VFace：V脸EnlargeEye：大眼EyeLighten：亮眼RemoveEyeBags：祛眼袋ThinNose：瘦鼻RemoveLawLine：祛法令纹CheekboneThin：瘦颧骨FaceFeatureLipsLut：口红ToothWhiten：牙齿美白FaceFeatureSoftlight：柔光Makeup：美妆 */
  Type: string;
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 效果强度，值范围：[0, 100]。 */
  Value?: number;
  /** 附加资源路径。 */
  ResourcePath?: string;
  /** 自定义参数。 */
  ExtInfo?: string;
}

/** 美颜滤镜配置项 */
declare interface BeautyFilterItemConfig {
  /** 类型名称。取值如下：Dongjing：东京Qingjiaopian：轻胶片Meiwei：美味 */
  Type: string;
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 效果强度，值范围：[-100, 100]。 */
  Value?: number;
}

/** 盲水印配置 */
declare interface BlindWatermarkConfig {
  /** 增加盲水印 */
  AddBlindWatermark?: AddBlindWatermarkConfig | null;
  /** 提取盲水印 */
  ExtractBlindWatermark?: ExtractBlindWatermarkConfig | null;
  /** 移除盲水印 */
  RemoveBlindWatermark?: RemoveBlindWatermarkConfig | null;
}

/** 嵌入盲水印配置 */
declare interface BlindWatermarkEmbedInfo {
  /** 盲水印文字，经过URL安全的Base64编码的数据。Base64解码之后，少于12Byte将会填充0x00到12Byte，超过12Byte将会截断为12Byte。 */
  EmbedText?: string | null;
}

/** 媒体处理任务中的数字水印参数类型 */
declare interface BlindWatermarkInput {
  /** 数字水印模板ID */
  Definition: number;
}

/** 数字水印模板详情 */
declare interface BlindWatermarkTemplate {
  /** 数字水印模板唯一标识。 */
  Definition?: number;
  /** 数字水印类型，可选值：blind-basic：基础版权数字水印；blind-nagra：NAGRA取证水印； */
  Type?: string;
  /** 数字水印模板名称。 */
  Name?: string;
  /** 数字水印模板文本内容，长度不超过64个字符。 */
  TextContent?: string;
  /** 数字水印模板描述信息。 */
  Comment?: string;
  /** 数字水印模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 数字水印模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 数字水印强度。 default: 默认，高清画质和抗性平衡 stronger:画质清晰，抗性较强 strongest:画质一般，抗性最强 */
  Strength?: string;
}

/** 线性组装频道告警返回信息。 */
declare interface ChannelAlertResp {
  /** Program告警聚合信息。 */
  ProgramAlertCounts?: ProgramAlertCounts[];
  /** Program告警明细信息。 */
  ProgramAlertInfos?: ProgramAlertInfos[];
}

/** 智能分类任务控制参数 */
declare interface ClassificationConfigureInfo {
  /** 智能分类任务开关，可选值：ON：开启智能分类任务；OFF：关闭智能分类任务。 */
  Switch: string;
}

/** 智能分类任务控制参数 */
declare interface ClassificationConfigureInfoForUpdate {
  /** 智能分类任务开关，可选值：ON：开启智能分类任务；OFF：关闭智能分类任务。 */
  Switch?: string;
}

/** 垫片配置。 */
declare interface ClipRangeInfo {
  /** vod类型有效，内容有效起始时间，可选Entire和SpecifyTimeRange。 */
  Type?: string;
  /** 偏移量,Type为SpecifyTimeRange时有效。 */
  Offset?: number;
  /** 开始偏移量,Type为SpecifyTimeRange时有效。 */
  StartOffset?: number;
  /** 结束偏移量,Type为SpecifyTimeRange时有效。 */
  EndOffset?: number;
}

/** 爆款复刻 AIGC 生视频相关参数 */
declare interface CloneViralAIGC {
  /** 视频时长取值范围：[4, 30]指定时取值范围随档位不同：flash 为 4-15, pro 为 4-30。 */
  Duration?: number;
  /** 宽高比。可选 9:16、16:9、3:4、4:3、1:1、21:9、adaptive（自适应参考视频，flash 档不支持）。 */
  AspectRatio?: string;
  /** 分辨率。支持720p（默认）/1080p */
  Resolution?: string;
  /** 模式。可选 pro（专业版）、 flash（高级版，默认） */
  ModelTier?: string;
  /** 深度估计结果是否含音频， 默认不含 */
  DepthWithAudio?: boolean;
}

/** 爆款复刻内容/风格参数 */
declare interface CloneViralContent {
  /** 自定义提示词，对生成视频的要求 */
  UserPrompt?: string;
  /** 生成视频的目标语言，默认不指定，支持zh / en / ja / ko / es / pt / instrumental（纯音乐无口播） */
  Language?: string;
  /** 目标市场，默认不指定。可选north_america / europe / china / japan / korea / sea / brazil */
  Market?: string;
  /** 裂变程度。exact/low/medium/high，默认exact 1:1复刻 */
  FissionLevel?: string;
}

/** 爆款复刻输出COS信息 */
declare interface CloneViralCosInfo {
  /** 区域 */
  Region?: string;
  /** COS桶 */
  Bucket?: string;
  /** 目录。空时默认根目录 */
  Dir?: string;
}

/** 爆款复刻输出配置 */
declare interface CloneViralOutputOption {
  /** 输出类型。默认url枚举值：url： 临时链接，有效期24小时cos： 指定cos桶和路径 */
  Type?: string;
  /** 自定义cos信息 */
  CosInfo?: CloneViralCosInfo;
}

/** 爆款复刻模特形象 */
declare interface CloneViralPersona {
  /** 模特性别。male/female/any */
  Gender?: string;
  /** 年龄段。teenager/youth/middle_aged/senior */
  Age?: string;
  /** 外观特征。caucasian/asian/latino/african/middle_eastern */
  Ethnicity?: string;
  /** 体型。slim / standard / athletic / chubby */
  BodyType?: string;
  /** 人物图片 */
  Images?: string[];
}

/** 爆款复刻产品信息 */
declare interface CloneViralProduct {
  /** 产品图 */
  Images: string[];
  /** 产品名 */
  Name?: string;
  /** 产品描述 */
  Description?: string;
}

/** 动作级补充素材：服饰套装 / 背景 */
declare interface CloneViralReference {
  /** 服饰套装参考图，多套按视频中的分段换装 */
  Outfits?: string[];
  /** 背景/场景参考图 */
  Backgrounds?: string[];
}

/** 色彩增强配置 */
declare interface ColorEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：weaknormalstrong默认值：weak。 */
  Type?: string | null;
}

/** 视频编辑/合成任务 音频元素信息。 */
declare interface ComposeAudioItem {
  /** 元素对应媒体信息。 */
  SourceMedia: ComposeSourceMedia;
  /** 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。 */
  TrackTime?: ComposeTrackTime;
  /** 对音频进行操作，如静音等。 */
  AudioOperations?: ComposeAudioOperation[];
}

/** 视频编辑/合成任务 音频操作。 */
declare interface ComposeAudioOperation {
  /** 音频操作类型，取值有：Volume：音量调节。 */
  Type: string;
  /** 当 Type = Volume 时有效。音量调节参数，取值范围: 0~5。 0 表示静音。小于1 表示降低音量。1 表示不变。大于1表示升高音量。 */
  Volume?: number;
}

/** 视频编辑/合成任务 音频流信息。 */
declare interface ComposeAudioStream {
  /** 音频流的编码方式，可选值：AAC：AAC 编码（默认），用于容器为 mp4。MP3：mp3 编码，用于容器为 mp3。 */
  Codec?: string;
  /** 音频流的采样率，单位：Hz，可选值：16000（默认）320004410048000 */
  SampleRate?: number;
  /** 声道数，可选值：1：单声道 。2：双声道（默认）。 */
  AudioChannel?: number;
  /** 参考码率，单位 kbps，范围：26~10000。如果设置，编码时会尽量按该码率进行编码。如果不设置，服务将根据音频参数自动采用合适的码率。 */
  Bitrate?: number;
}

/** 视频编辑/合成任务画布信息。 */
declare interface ComposeCanvas {
  /** 背景颜色对应的 RGB 参考值，取值格式： #RRGGBB，如 #F0F0F0 。 默认值：#000000（黑色）。 */
  Color?: string;
  /** 画布宽度，即输出视频的宽度，取值范围：0~ 3840，单位：px。 默认值：0，表示和第一个视频宽度一致。 */
  Width?: number;
  /** 画布高度，即输出视频的高度，取值范围：0~ 3840，单位：px。 默认值：0，表示和第一个视频高度一致。 */
  Height?: number;
}

/** 视频编辑/合成任务 空白占位元素信息。 */
declare interface ComposeEmptyItem {
  /** 元素时长，时间支持：以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒。 */
  Duration: string;
}

/** 视频编辑/合成任务 图片元素信息。 */
declare interface ComposeImageItem {
  /** 元素对应媒体信息。 */
  SourceMedia: ComposeSourceMedia;
  /** 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。 */
  TrackTime?: ComposeTrackTime;
  /** 元素中心点距离画布原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布宽度的 10%。当字符串以 px 结尾，表示元素 XPos 单位为像素，如 100px 表示 XPos 为100像素。默认：50%。 */
  XPos?: string;
  /** 元素中心点距离画布原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。当字符串以 px 结尾，表示元素 YPos 单位为像素，如 100px 表示 YPos 为100像素。默认：50%。 */
  YPos?: string;
  /** 视频片段的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。当字符串以 px 结尾，表示元素 Width 单位为像素，如 100px 表示 Width 为100像素。为空（或0） 的场景：当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。当 Width 为空，Height 非空，则 Width 按源素材比例缩放。当 Width 非空，Height 为空，则 Height 按源素材比例缩放。 */
  Width?: string;
  /** 元素的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%。当字符串以 px 结尾，表示元素 Height 单位为像素，如 100px 表示 Height 为100像素。为空（或0） 的场景：当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。当 Width 为空，Height 非空，则 Width 按源素材比例缩放。当 Width 非空，Height 为空，则 Height 按源素材比例缩放。 */
  Height?: string;
  /** 对图像画面进行的操作，如图像旋转等。 */
  ImageOperations?: ComposeImageOperation[];
}

/** 视频编辑/合成任务 视频图像转换操作。 */
declare interface ComposeImageOperation {
  /** 类型，取值有：Rotate：图像旋转。Flip：图像翻转。 */
  Type: string;
  /** 当 Type = Rotate 时有效。图像以中心点为原点进行旋转的角度，取值范围0~360。 */
  RotateAngle?: number;
  /** 当 Type = Flip 时有效。图像翻转动作，取值有： Horizental：水平翻转，即左右镜像。Vertical：垂直翻转，即上下镜像。 */
  FlipType?: string;
}

/** 视频编辑/合成任务 信息。关于 轨道、元素、时间轴 关系示意图：![image](https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/EditMedia-Compose-Track-Item.png) */
declare interface ComposeMediaConfig {
  /** 合成目标视频信息。 */
  TargetInfo?: ComposeTargetInfo;
  /** 合成目标视频的画布信息。 */
  Canvas?: ComposeCanvas;
  /** 全局样式，和轨道 Tracks 配合使用，用于定于样式，如字幕样式。 */
  Styles?: ComposeStyles[];
  /** 用于描述合成视频的轨道列表，包括：视频、音频、图片、文字等元素组成的多个轨道信息。关于轨道和时间：轨道时间轴即为目标视频时间轴。时间轴上相同时间点的不同轨道上的元素会重叠：视频、图片、文字：按轨道顺序进行图像的叠加，轨道顺序靠前的在上面。音频 ：进行混音。注意：同一轨道中各个元素（除字幕元素外）的轨道时间不能重叠。 */
  Tracks?: ComposeMediaTrack[];
}

/** 视频编辑/合成任务 轨道元素信息。 */
declare interface ComposeMediaItem {
  /** 元素类型。取值有：Video：视频元素。Audio：音频元素。Image：图片元素。Transition：转场元素。Subtitle：字幕元素。Empty：空白元素。 */
  Type: string;
  /** 视频元素，当 Type = Video 时有效。 */
  Video?: ComposeVideoItem;
  /** 音频元素，当 Type = Audio 时有效。 */
  Audio?: ComposeAudioItem;
  /** 图片元素，当 Type = Image 时有效。 */
  Image?: ComposeImageItem;
  /** 转场元素，当 Type = Transition 时有效。 */
  Transition?: ComposeTransitionItem;
  /** 字幕元素，当&nbsp;Type = Subtitle 时有效。 */
  Subtitle?: ComposeSubtitleItem;
  /** 空白元素，当 Type = Empty 时有效。用于时间轴的占位。 */
  Empty?: ComposeEmptyItem;
}

/** 视频编辑/合成任务 轨道信息。 */
declare interface ComposeMediaTrack {
  /** 轨道类型，取值有：Video ：视频轨道。视频轨道可由以下元素组成：Video 元素Image 元素Transition 元素Empty 元素Audio ：音频轨道。音频轨道可由以下元素组成：Audio 元素Transition 元素Empty 元素Title：文字轨道。文字轨道可由以下元素组成：Subtitle 元素 */
  Type: string;
  /** 轨道上的元素列表。 */
  Items: ComposeMediaItem[];
}

/** 视频编辑/合成任务 媒体素材源信息。 */
declare interface ComposeSourceMedia {
  /** 媒体对应的素材ID，即 FileInfos 列表中对应素材的 ID。 */
  FileId: string;
  /** 媒体位于素材的起始时间，时间点支持 s、% 两种格式：当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；当字符串以 % 结尾，表示时间点为素材时长的百分比大小，如10%表示时间点为素材第10% 的时刻。默认：0s */
  StartTime?: string;
  /** 媒体位于素材的结束时间，和 StartTime 构成媒体在源素材的时间区间，时间点支持 s、% 两种格式：当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；当字符串以 % 结尾，表示时间点为素材时长的百分比大小，如10%表示时间点为素材第10%的时间。默认：如果对应轨道时长有设置，则默认轨道时长，否则为素材时长，无时长的素材默认为 1 秒。注意：至少需要大于 StartTime 0.02 秒。 */
  EndTime?: string;
}

/** 视频编辑/合成任务 样式信息。 */
declare interface ComposeStyles {
  /** 样式 Id，用于和轨道元素中的样式关联。注意：允许字母、数字、-、_ 组合，最长 32 字符。 */
  Id: string;
  /** 样式类型，取值有：Subtitle：字幕样式。 */
  Type: string;
  /** 字幕样式信息，当 Type = Subtitle 时有效。 */
  Subtitle?: ComposeSubtitleStyle;
}

/** 视频编辑/合成任务 字幕元素信息。 */
declare interface ComposeSubtitleItem {
  /** 字幕样式，Styles 列表中对应的 Subtitle样式的 ID。 */
  StyleId: string;
  /** 字幕文本。注：长文本可能超出画面范围，建议使用 \n 进行换行。 */
  Text: string;
  /** 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。 */
  TrackTime?: ComposeTrackTime;
}

/** 视频编辑/合成任务 字幕样式。 */
declare interface ComposeSubtitleStyle {
  /** 字幕高度。支持 %、px 两种格式：当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。默认为 FontSize 大小。 */
  Height?: string;
  /** 字幕距离下边框距离，支持 %、px 两种格式：当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。默认：0px */
  MarginBottom?: string;
  /** 字体类型，支持：SimHei：黑体（默认）。SimSun：宋体。 */
  FontType?: string;
  /** 字体大小，支持 %、px 两种格式：当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。默认：2% */
  FontSize?: string;
  /** 是否使用粗体，和字体相关，可选值：0：否（默认）。1：是。 */
  FontBold?: number;
  /** 是否使用斜体，和字体相关，可选值：0：否（默认）。1：是。 */
  FontItalic?: number;
  /** 字体颜色，格式：#RRGGBBAA。 默认值：0x000000FF（黑色）。 注意：其中 AA 部分指的是透明度，为可选。 */
  FontColor?: string;
  /** 文字对齐方式：Center：居中（默认）。Left：左对齐。Right：右对齐。 */
  FontAlign?: string;
  /** 用于字幕对齐留白：FontAlign=Left 时，表示距离左边距离。FontAlign=Right时，表示距离右边距离。支持 %、px 两种格式：当字符串以 % 结尾，表示为画布宽度的百分比大小，如 10% 表示为画布宽度的 10%。当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。 */
  FontAlignMargin?: string;
  /** 字体边框宽度，支持 %、px 两种格式：当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。默认： 0，表示不需要边框。 */
  BorderWidth?: string;
  /** 边框颜色，当 BorderWidth 不为 0 时生效，其值格式和 FontColor 一致。 */
  BorderColor?: string;
  /** 文字底色，其值格式和 FontColor 一致。 默认为空， 表示不使用底色。 */
  BottomColor?: string;
}

/** 视频编辑/合成任务 目标视频信息。 */
declare interface ComposeTargetInfo {
  /** 封装容器格式，可选值：mp4：视频文件（默认）。mp3：纯音频文件。 */
  Container?: string;
  /** 是否去除视频数据，可选值：0：保留（默认）。1：去除。 */
  RemoveVideo?: number;
  /** 是否去除音频数据，可选值：0：保留（默认）。1：去除。 */
  RemoveAudio?: number;
  /** 输出视频流信息。 */
  VideoStream?: ComposeVideoStream;
  /** 输出音频流信息。 */
  AudioStream?: ComposeAudioStream;
}

/** 视频编辑/合成任务 对应元素在目标视频轨道上的时间信息。 */
declare interface ComposeTrackTime {
  /** 元素在轨道上的起始时间，时间点支持：以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；注意：不填则默认为前一个元素的结束时间，此时可以通过 ComposeEmptyItem 元素来进行占位，实现轨道起始时间设置。 */
  Start?: string;
  /** 元素时长，时间支持：以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；默认：取对应 ComposeSourceMedia 媒体的有效时长（即 EndTime-StartTime），没有 ComposeSourceMedia 则默认为 1 秒。 */
  Duration?: string;
}

/** 视频编辑/合成任务 转场元素信息。 */
declare interface ComposeTransitionItem {
  /** 元素时长，时间支持：以 s 结尾，表示时间点单位为秒，如 3s 表示时间点为第3秒。默认：1s注意：必须是整数s，否则向下取整。转场 前后必须紧挨着两个不为 Empty 的元素。转场 Duration 必须小于前一个元素的 Duration，同时必须小于后一个元素的 Duration。进行转场处理的两个元素，第二个元素在轨道上的起始时间会自动调整为前一个元素的结束时间减去转场的 Duration。 */
  Duration?: string;
  /** 转场操作列表。默认：淡入淡出。注意：图像转场操作和音频转场操作各自最多支持一个。 */
  Transitions?: ComposeTransitionOperation[];
}

/** 视频编辑/合成任务 元素转场信息。 */
declare interface ComposeTransitionOperation {
  /** 转场类型。图像的转场操作，用于两个视频片段图像间的转场处理：ImageFadeInFadeOut：图像淡入淡出。BowTieHorizontal：水平蝴蝶结。BowTieVertical：垂直蝴蝶结。ButterflyWaveScrawler：晃动。Cannabisleaf：枫叶。Circle：弧形收放。CircleCrop：圆环聚拢。Circleopen：椭圆聚拢。Crosswarp：横向翘曲。Cube：立方体。DoomScreenTransition：幕布。Doorway：门廊。Dreamy：波浪。DreamyZoom：水平聚拢。FilmBurn：火烧云。GlitchMemories：抖动。Heart：心形。InvertedPageCurl：翻页。Luma：腐蚀。Mosaic：九宫格。Pinwheel：风车。PolarFunction：椭圆扩散。PolkaDotsCurtain：弧形扩散。Radial：雷达扫描。RotateScaleFade：上下收放。Squeeze：上下聚拢。Swap：放大切换。Swirl：螺旋。UndulatingBurnOutSwirl：水流蔓延。Windowblinds：百叶窗。WipeDown：向下收起。WipeLeft：向左收起。WipeRight：向右收起。WipeUp：向上收起。ZoomInCircles：水波纹。 音频的转场操作，用于两个音频片段间的转场处理：AudioFadeInFadeOut：声音淡入淡出。 */
  Type: string;
}

/** 视频编辑/合成任务 视频元素信息。 */
declare interface ComposeVideoItem {
  /** 元素对应媒体信息。 */
  SourceMedia: ComposeSourceMedia;
  /** 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。 */
  TrackTime?: ComposeTrackTime;
  /** 元素中心点距离画布原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布宽度的 10%。当字符串以 px 结尾，表示元素 XPos 单位为像素，如 100px 表示 XPos 为100像素。默认：50%。 */
  XPos?: string;
  /** 元素中心点距离画布原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。当字符串以 px 结尾，表示元素 YPos 单位为像素，如 100px 表示 YPos 为100像素。默认：50%。 */
  YPos?: string;
  /** 视频片段的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。当字符串以 px 结尾，表示元素 Width 单位为像素，如 100px 表示 Width 为100像素。为空（或0） 的场景：当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。当 Width 为空，Height 非空，则 Width 按源素材比例缩放。当 Width 非空，Height 为空，则 Height 按源素材比例缩放。 */
  Width?: string;
  /** 元素的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示元素 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%。当字符串以 px 结尾，表示元素 Height 单位为像素，如 100px 表示 Height 为100像素。为空（或0） 的场景：当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。当 Width 为空，Height 非空，则 Width 按源素材比例缩放。当 Width 非空，Height 为空，则 Height 按源素材比例缩放。 */
  Height?: string;
  /** 对图像画面进行的操作，如图像旋转等。 */
  ImageOperations?: ComposeImageOperation[];
  /** 对音频进行操作，如静音等。 */
  AudioOperations?: ComposeAudioOperation[];
}

/** 视频编辑/合成任务 视频流信息。 */
declare interface ComposeVideoStream {
  /** 视频流的编码方式，可选值：H.264：H.264 编码（默认）。 */
  Codec?: string;
  /** 视频帧率，取值范围：[0, 60]，单位：Hz。 默认值：0，表示和第一个视频帧率一致。 */
  Fps?: number;
  /** 参考码率，单位 kbps，范围：50~35000。如果设置，编码时会尽量按该码率进行编码。如果不设置，服务将通过画面复杂度自动采用合适的码率。 */
  Bitrate?: number;
}

/** 参数配置。 */
declare interface ConfigAliasesInfo {
  /** 参数名。 */
  ParamName?: string;
  /** alias-value配置。 */
  AliasValueList?: AliasValueConf[];
}

/** 容器格式诊断结果 */
declare interface ContainerDiagnoseResultItem {
  /** 诊断出的异常类别，取值范围：DecodeParamException：解码参数异常TimeStampException：时间戳异常FrameException： 帧率异常StreamStatusException：流状态异常StreamInfo：流信息异常StreamAbnormalCharacteristics：流特征异常DecodeException：解码异常HLSRequirements：HLS 格式异常 */
  Category?: string | null;
  /** 诊断出的具体异常类型，取值如下：VideoResolutionChanged：视频分辨率变化AudioSampleRateChanged：音频采样率变化AudioChannelsChanged：音频通道数变化ParameterSetsChanged：流参数集信息发生变化DarOrSarInvalid：视频的宽高比异常TimestampFallback：DTS时间戳回退DtsJitter：DTS抖动过大PtsJitter：PTS抖动过大AACDurationDeviation：AAC帧时间戳间隔不合理AudioDroppingFrames：音频丢帧VideoDroppingFrames：视频丢帧AVTimestampInterleave：音视频交织不合理PtsLessThanDts：媒体流的 pts 小于 dtsReceiveFpsJitter：网络接收帧率抖动过大ReceiveFpsTooSmall：网络接收视频帧率过小FpsJitter：通过PTS计算得到的流帧率抖动过大StreamOpenFailed：流打开失败StreamEnd：流结束StreamParseFailed：流解析失败VideoFirstFrameNotIdr：首帧不是IDR帧StreamNALUError：NALU起始码错误TsStreamNoAud：mpegts的H26x流缺失 AUD NALUAudioStreamLack：无音频流VideoStreamLack：无视频流LackAudioRecover：缺失音频流恢复LackVideoRecover：缺失视频流恢复VideoBitrateOutofRange：视频流码率(kbps)超出范围AudioBitrateOutofRange：音频流码率(kbps)超出范围VideoDecodeFailed：视频解码错误AudioDecodeFailed：音频解码错误AudioOutOfPhase：双通道音频相位相反VideoDuplicatedFrame：视频流中存在重复帧AudioDuplicatedFrame：音频流中存在重复帧VideoRotation：视频画面旋转TsMultiPrograms：MPEG2-TS流有多个programMp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求HLSBadM3u8Format：无效的m3u8文件HLSInvalidMasterM3u8：无效的main m3u8文件HLSInvalidMediaM3u8：无效的media m3u8文件HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITYHLSMediaSegmentsStreamNumChange：切片的流数目发生变化HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITYHLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITYTimecodeTrackExist：MP4存在tmcd轨道 */
  Type?: string | null;
  /** 诊断出的异常级别，取值范围：Fatal：影响后续播放和解析，Error： 可能会影响播放，Warning： 可能会有潜在风险，但不一定会影响播放，Notice：比较重要的流信息，Info：一般性的流信息。 */
  SeverityLevel?: string | null;
  /** 警告出现的时间点，形式如 “2022-12-25T13:14:16Z” */
  DateTimeSet?: string[] | null;
  /** 时间戳 */
  TimestampSet?: number[] | null;
}

/** 内容审核模板详情 */
declare interface ContentReviewTemplateItem {
  /** 内容审核模板唯一标识。 */
  Definition?: number;
  /** 内容审核模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 内容审核模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 鉴黄控制参数。 */
  PornConfigure?: PornConfigureInfo | null;
  /** 涉敏控制参数。 */
  TerrorismConfigure?: TerrorismConfigureInfo | null;
  /** 涉敏控制参数。 */
  PoliticalConfigure?: PoliticalConfigureInfo | null;
  /** 违禁控制参数。违禁内容包括：谩骂；涉毒违法。 */
  ProhibitedConfigure?: ProhibitedConfigureInfo | null;
  /** 用户自定义内容审核控制参数。 */
  UserDefineConfigure?: UserDefineConfigureInfo | null;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 模板类型，取值范围：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string | null;
}

/** 绑定到 COS 的输入规则。 */
declare interface CosFileUploadTrigger {
  /** 工作流绑定的 COS Bucket 名，如 TopRankVideo-125xxx88。 */
  Bucket: string;
  /** 工作流绑定的 COS Bucket 所属园区，如 aap-chongqing。 */
  Region: string;
  /** 工作流绑定的输入路径目录，必须为绝对路径，即以 / 开头和结尾。如/movie/201907/，不填代表根目录/。 */
  Dir?: string;
  /** 支持的所有格式如下：视频文件扩展名，支持以下选择，共15种：.mp4、.avi、.mov、.wmv、.flv、.mkv、.mpg、.mpeg、.rm、.rmvb、.asf、.3gp、.webm、.ts、.m4v音频文件扩展名，支持以下选择，共7种：.mp3、.wav、.aac、.flac、.ogg、.m4a、.amr字幕文件扩展名，支持以下选择，共2种：.vtt、.srt*：支持任意文件格式不传或者传空列表：支持系统预设文件格式（视频：.mp4、.ts、.flv、.wmv、.asf、.rm、.rmvb、.mpg、.mpeg、.3gp、.mov、.webm、.mkv、.avi、.m4v，音频：.mp3、.m4a、.flac、.ogg、.wav、.amr、.aac，字幕：.vtt、.srt）注意：如果传入的格式列表中有*则表示为支持任意文件格式。扩展名传入时带不带.都可以，比如 .mp4 或 mp4 均支持。自定义文件扩展名需满足数字、字母字符，长度在[1,64]范围内。 */
  Formats?: string[];
}

/** 媒体处理 COS 对象信息。 */
declare interface CosInputInfo {
  /** 媒体处理对象文件所在的 COS Bucket 名，如 TopRankVideo-125xxx88。 */
  Bucket: string;
  /** 媒体处理对象文件所在的 COS Bucket 所属园区，如 ap-chongqing。 */
  Region: string;
  /** 媒体处理对象文件的输入路径，如`/movie/201907/WildAnimal.mov`。 */
  Object: string;
}

/** 媒体处理 COS 输出对象信息。 */
declare interface CosOutputStorage {
  /** 媒体处理生成的文件输出的目标 Bucket 名，如 TopRankVideo-125xxx88。如果不填，表示继承上层。 */
  Bucket?: string;
  /** 媒体处理生成的文件输出的目标 Bucket 的园区，如 ap-chongqing。如果不填，表示继承上层。 */
  Region?: string;
}

/** 智能封面任务控制参数 */
declare interface CoverConfigureInfo {
  /** 智能封面任务开关，可选值：ON：开启智能封面任务；OFF：关闭智能封面任务。 */
  Switch: string;
}

/** 智能封面任务控制参数 */
declare interface CoverConfigureInfoForUpdate {
  /** 智能封面任务开关，可选值：ON：开启智能封面任务；OFF：关闭智能封面任务。 */
  Switch?: string;
}

/** 生图任务。 */
declare interface CreateImageConfig {
  /** 生图模型枚举值：scene-image-lite： 场景生图 lite 模型 */
  Model: string;
  /** 生图指令 */
  Prompt: string;
  /** 输出图片的分辨率，可取值：1K/2K/4K。默认值：1K */
  Resolution?: string;
  /** 输出图片的宽高比，可取值：1:12:33:23:44:34:55:49:1616:9默认值：1:1 */
  AspectRatio?: string;
  /** 附加参数。 */
  AdditionalParameters?: string;
}

/** 创建输入的配置信息。 */
declare interface CreateInput {
  /** 输入名称，可填大小写、数字和下划线，长度为[1, 32]。 */
  InputName: string;
  /** 输入的协议，可选[SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST]。 */
  Protocol: string;
  /** 输入描述，长度为[0, 255]。 */
  Description?: string;
  /** 输入的IP白名单，格式为CIDR。 */
  AllowIpList?: string[];
  /** 输入的SRT配置信息。 */
  SRTSettings?: CreateInputSRTSettings;
  /** 输入的RTP配置信息。 */
  RTPSettings?: CreateInputRTPSettings;
  /** 输入的主备开关，可选[OPEN|CLOSE]，默认为CLOSE。 */
  FailOver?: string;
  /** 输入的RTMP_PULL配置信息。 */
  RTMPPullSettings?: CreateInputRTMPPullSettings;
  /** 输入的RTSP_PULL配置信息。 */
  RTSPPullSettings?: CreateInputRTSPPullSettings;
  /** 输入的HLS_PULL配置信息。 */
  HLSPullSettings?: CreateInputHLSPullSettings;
  /** 延播平滑吐流配置信息。 */
  ResilientStream?: ResilientStreamConf;
  /** 绑定的输入安全组 ID。 */
  SecurityGroupIds?: string[];
  /** 可用区，非必填，如果开启容灾必须输入两个不同的可用区，否则最多只允许输入一个可用区。 */
  Zones?: string[];
  /** 输入的RIST配置信息。 */
  RISTSettings?: CreateInputRISTSettings;
  /** 输入节点的地区 */
  InputRegion?: string;
  /** 冷热备相关 */
  FailOverOption?: FailOverOption;
}

/** 创建的输入HLS拉流的配置信息。 */
declare interface CreateInputHLSPullSettings {
  /** HLS源站的源站地址，有且只能有一个。 */
  SourceAddresses: HLSPullSourceAddress[];
}

/** 创建的输入RIST的配置信息。 */
declare interface CreateInputRISTSettings {
  /** RIST模式，可选[LISTENER]，默认为LISTENER。 */
  Mode?: string;
  /** RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。 */
  Profile?: string;
  /** RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120 */
  Buffer?: number;
}

/** 创建的输入RTMP拉流的配置信息。 */
declare interface CreateInputRTMPPullSettings {
  /** RTMP源站的源站地址，有且只能有一个。 */
  SourceAddresses: RTMPPullSourceAddress[];
}

/** 创建输入的RTP配置信息。 */
declare interface CreateInputRTPSettings {
  /** 默认为“none”，可选值['none']。 */
  FEC?: string;
  /** 空闲超时时间，默认5000，单位ms，范围为[1000, 10000]。 */
  IdleTimeout?: number;
}

/** 创建的输入RTSP拉流的配置信息。 */
declare interface CreateInputRTSPPullSettings {
  /** RTSP源站的源站地址，有且只能有一个。 */
  SourceAddresses: RTSPPullSourceAddress[];
}

/** 创建的输入SRT的配置信息。 */
declare interface CreateInputSRTSettings {
  /** SRT模式，可选[LISTENER|CALLER]，默认为LISTENER。 */
  Mode?: string;
  /** 流Id，可选大小写字母、数字和特殊字符（.#!:&,=_-），长度为0~512。具体格式可以参考：https://github.com/Haivision/srt/blob/master/docs/features/access-control.md#standard-keys。 */
  StreamId?: string;
  /** 延迟，默认120，单位ms，范围为[0, 3000]。 */
  Latency?: number;
  /** 接收延迟，默认120，单位ms，范围为[0, 3000]。 */
  RecvLatency?: number;
  /** 对端延迟，默认120，单位ms，范围为[0, 3000]。 */
  PeerLatency?: number;
  /** 对端超时时间，默认5000，单位ms，范围为[1000, 10000]。 */
  PeerIdleTimeout?: number;
  /** 解密密钥，默认为空，表示不加密。只可填ascii码值，长度为[10, 79]。 */
  Passphrase?: string;
  /** 密钥长度，默认为0，可选[0|16|24|32]。 */
  PbKeyLen?: number;
  /** SRT对端地址，当Mode为CALLER时必填，且只能填1组。 */
  SourceAddresses?: SRTSourceAddressReq[];
  /** SRT FEC 设置 */
  FEC?: SRTFECSimpleOptions;
}

/** 创建输出的配置信息。 */
declare interface CreateOutputInfo {
  /** 输出的名称。 */
  OutputName: string;
  /** 输出描述。 */
  Description: string;
  /** 输出的转推协议，支持SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST。 */
  Protocol: string;
  /** 输出地区。 */
  OutputRegion: string;
  /** 输出类型：Internet/TencentCSS */
  OutputType?: string;
  /** 输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出 */
  OutputKind?: string;
  /** 输出的SRT的配置。 */
  SRTSettings?: CreateOutputSRTSettings;
  /** 输出的RTMP的配置。 */
  RTMPSettings?: CreateOutputRTMPSettings;
  /** 输出的RTP的配置。 */
  RTPSettings?: CreateOutputInfoRTPSettings;
  /** IP白名单列表，格式为CIDR，如0.0.0.0/0。当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。 */
  AllowIpList?: string[];
  /** 最大拉流并发数，最大4，默认4。 */
  MaxConcurrent?: number;
  /** 绑定的输入安全组 ID。 */
  SecurityGroupIds?: string[];
  /** 可用区，output最多只支持输入一个可用区。 */
  Zones?: string[];
  /** 输出的RIST的配置。 */
  RISTSettings?: CreateOutputRistSettings;
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道。PidSelector 与 TrackSelector 只能存在一个 */
  PidSelector?: PidSelector;
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道。PidSelector 与 TrackSelector 只能存在一个 */
  StreamSelector?: StreamSelector;
  /** 描述当前输出是禁用状态还是启用状态枚举值：ENABLED： 启用DISABLED： 禁用默认值：ENABLED */
  State?: string;
}

/** 创建媒体传输流的输出的RTP配置。 */
declare interface CreateOutputInfoRTPSettings {
  /** 转推的目标地址，可填1~2个。 */
  Destinations: CreateOutputRTPSettingsDestinations[];
  /** 只能填none。 */
  FEC: string;
  /** 空闲超时时间，单位ms。 */
  IdleTimeout: number;
}

/** 创建媒体传输流的输出的RTMP配置。 */
declare interface CreateOutputRTMPSettings {
  /** 转推的目标地址，可填1~2个。 */
  Destinations: CreateOutputRtmpSettingsDestinations[];
  /** RTMP的Chunk大小，范围为[4096, 40960]。 */
  ChunkSize?: number;
}

/** 创建媒体传输流的输出的RTP的目标地址。 */
declare interface CreateOutputRTPSettingsDestinations {
  /** 转推的目标IP。 */
  Ip: string;
  /** 转推的目标端口。 */
  Port: number;
}

/** 创建媒体传输流的输出的RIST配置。 */
declare interface CreateOutputRistSettings {
  /** RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。 */
  Mode?: string;
  /** RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。 */
  Profile?: string;
  /** RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120 */
  Buffer?: number;
}

/** 创建媒体传输流的输出的RTMP的目标地址。 */
declare interface CreateOutputRtmpSettingsDestinations {
  /** 转推的URL，格式如：rtmp://domain/live。 */
  Url: string;
  /** 转推的StreamKey，格式如：stream?key=value。 */
  StreamKey: string;
}

/** 创建媒体传输流的输出的SRT配置。 */
declare interface CreateOutputSRTSettings {
  /** 转推的目标地址，当Mode为CALLER时必填，且只能填1组。 */
  Destinations: CreateOutputSRTSettingsDestinations[];
  /** 转推SRT的流Id，可选大小写字母、数字和特殊字符（.#!:&,=_-），长度为0~512。 */
  StreamId?: string;
  /** 转推SRT的延迟，默认120，单位ms，范围为[0, 3000]。此参数同时设置了发送方和接收方的延迟（recvlatency和peerlatency）为相同的值。建议配置为至少3倍RTT，以确保在网络拥塞时能够有效处理数据包的重传和确认 */
  Latency?: number;
  /** 转推SRT的接收延迟，默认120，单位ms，范围为[0, 3000]。 此参数表示接收方用于缓存数据包的时间长度 */
  RecvLatency?: number;
  /** 转推SRT的对端延迟，默认120，单位ms，范围为[0, 3000]。 此参数由发送方设置，用于告知接收方其期望的延迟缓冲时间 */
  PeerLatency?: number;
  /** 转推SRT的对端空闲超时时间，默认5000，单位ms，范围为[1000, 10000]。 如果连接在设定的超时时间内没有活动，将会被关闭 */
  PeerIdleTimeout?: number;
  /** 转推SRT的加密密钥，默认为空，表示不加密。只可填ascii码值，长度为[10, 79]。 */
  Passphrase?: string;
  /** 转推SRT的密钥长度，默认为0，可选[0|16|24|32]。 */
  PbKeyLen?: number;
  /** SRT模式，可选[LISTENER|CALLER]，默认为CALLER。 */
  Mode?: string;
  /** SRT FEC 设置 */
  FEC?: SRTFECFullOptions;
}

/** 创建媒体传输流的输出SRT的目标地址。 */
declare interface CreateOutputSRTSettingsDestinations {
  /** 输出的IP或域名。 */
  Ip: string;
  /** 输出的端口。 */
  Port: number;
}

/** 商品裂变模特信息 */
declare interface CustomModel {
  /** 性别枚举值：male： 男性female： 女性any： 不限 */
  Gender?: string;
  /** 年龄范围枚举值：teen： 青年young_adult： 成年middle_aged： 中年mature： 成熟 */
  Age?: string;
  /** 外貌枚举值：caucasian： 白人asian： 亚裔latino： 拉丁裔african： 非裔middle_eastern： 中东 */
  Appearance?: string;
  /** 身材枚举值：slim： 苗条standard： 标准athletic： 健壮chubby： 丰满 */
  BodyType?: string;
}

/** 自定义描述变量 */
declare interface CustomVariable {
  /** 用户自定义变量类型。参数格式：PascalCase格式。不能为UserPrompt。默认平台模板未适配自定义内容，如需适配需提交工单。 */
  Type?: string;
  /** 自定义变量描述。 */
  Description?: string;
}

/** Type为DASH时manifest配置使用的字段。 */
declare interface DashManifestInfo {
  /** 每个清单的总持续时间（以秒为单位）。[30, 3600]，类型：整数，默认值60。 */
  Windows?: number;
  /** 播放器在缓冲区中保持的最小缓存时间（以秒为单位）。[2, 60]，类型：整数，默认值30。 */
  MinBufferTime?: number;
  /** 播放器在请求更新清单之前应等待的最短时间（以秒为单位）。[2, 60]，类型：整数，默认值2。 */
  MinUpdatePeriod?: number;
  /** 播放器启播时距离最新直播时间点的时间，是一个回退量（以秒为单位）。[2, 60]，类型：整数，默认值10。 */
  SuggestedPresentationDelay?: number;
}

/** 查询Event的配置信息。 */
declare interface DescribeEvent {
  /** Event的名称。 */
  EventName: string;
  /** Event的Id，唯一标识一个event。 */
  EventId: string;
  /** Event创建时间，格式为yyyy-MM-ddTHH:mm:ssZ。 */
  CreateTime: string;
  /** Event的描述。 */
  Description: string;
  /** Event的状态信息0：未运行1：运行中 */
  Status: number;
  /** Event关联的Flow列表。 */
  AttachedFlowGroup: DescribeFlowId[] | null;
}

/** 查询Flow的配置信息。 */
declare interface DescribeFlow {
  /** 流Id。 */
  FlowId?: string;
  /** 流名称。 */
  FlowName?: string;
  /** 流状态，目前有IDLE/RUNNING。 */
  State?: string;
  /** 最大带宽值。 */
  MaxBandwidth?: number;
  /** 输入组。 */
  InputGroup?: DescribeInput[];
  /** 输出组。 */
  OutputGroup?: DescribeOutput[] | null;
  /** 该Flow关联的媒体传输事件EventId。 */
  EventId?: string;
  /** 媒体传输输入流所属的区域，取值和InputRegion相同。 */
  Region?: string;
  /** 该Flow允许创建的输入协议 */
  AllowedInputProtocols?: string[];
  /** 该Flow允许创建的输出协议 */
  AllowedOutputProtocols?: string[];
}

/** Event管理的Flow列表 */
declare interface DescribeFlowId {
  /** FlowId，唯一标识一个flow。 */
  FlowId: string;
  /** flow所在的区域名称。 */
  Region: string;
}

/** 查询输入的HLS配置信息。 */
declare interface DescribeHLSPullSourceAddress {
  /** HLS源站的Url地址。 */
  Url: string | null;
}

/** 查询输入配置信息。 */
declare interface DescribeInput {
  /** 输入Id。 */
  InputId?: string;
  /** 输入名称。 */
  InputName?: string;
  /** 输入描述。 */
  Description?: string | null;
  /** 输入协议。 */
  Protocol?: string;
  /** 输入地址列表。 */
  InputAddressList?: InputAddress[];
  /** 输入IP白名单列表。 */
  AllowIpList?: string[];
  /** 输入的SRT配置信息。 */
  SRTSettings?: DescribeInputSRTSettings | null;
  /** 输入的RTP配置信息。 */
  RTPSettings?: DescribeInputRTPSettings | null;
  /** 输入的地区。 */
  InputRegion?: string;
  /** 输入的RTMP配置信息。 */
  RTMPSettings?: DescribeInputRTMPSettings;
  /** 输入的主备开关。 */
  FailOver?: string | null;
  /** 输入的RTMP_PULL配置信息。 */
  RTMPPullSettings?: DescribeInputRTMPPullSettings | null;
  /** 输入的RTSP_PULL配置信息。 */
  RTSPPullSettings?: DescribeInputRTSPPullSettings | null;
  /** 输入的HLS_PULL配置信息。 */
  HLSPullSettings?: DescribeInputHLSPullSettings | null;
  /** 延播平滑吐流配置信息。 */
  ResilientStream?: ResilientStreamConf | null;
  /** 绑定的输入安全组 ID。 */
  SecurityGroupIds?: string[] | null;
  /** 可用区配置，开启容灾情况下最多有两个，顺序和pipeline 0、1对应，否则最多只有一个可用区。 */
  Zones?: string[];
  /** 输入的RIST配置信息。 */
  RISTSettings?: DescribeInputRISTSettings | null;
  /** 输入模块配置相关的URL信息，包含提供的推流地址，或者配置的第三方源流地址 */
  StreamUrls?: StreamUrlDetail[];
}

/** 查询输入的HLS配置信息。 */
declare interface DescribeInputHLSPullSettings {
  /** HLS源站地址信息。 */
  SourceAddresses: DescribeHLSPullSourceAddress[];
}

/** 查询输入的RIST配置信息。 */
declare interface DescribeInputRISTSettings {
  /** RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。 */
  Mode?: string;
  /** RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。 */
  Profile?: string;
  /** RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120 */
  Buffer?: number;
}

/** 查询输入的RTMP配置信息。 */
declare interface DescribeInputRTMPPullSettings {
  /** RTMP源站地址信息。 */
  SourceAddresses: DescribeRTMPPullSourceAddress[];
}

/** 查询输入的RTMP配置信息。 */
declare interface DescribeInputRTMPSettings {
  /** RTMP的推流路径。 */
  AppName: string | null;
  /** RTMP的推流StreamKey。RTMP的推流地址拼接规则为：rtmp://Ip:1935/AppName/StreamKey */
  StreamKey: string;
}

/** 查询输入的RTP配置信息。 */
declare interface DescribeInputRTPSettings {
  /** 是否FEC。 */
  FEC: string;
  /** 空闲超时时间。 */
  IdleTimeout: number;
}

/** 查询输入的RTSP配置信息。 */
declare interface DescribeInputRTSPPullSettings {
  /** RTSP源站地址信息。 */
  SourceAddresses: DescribeRTSPPullSourceAddress[];
}

/** 查询输入的SRT配置信息。 */
declare interface DescribeInputSRTSettings {
  /** SRT模式。 */
  Mode?: string | null;
  /** 流Id。 */
  StreamId?: string;
  /** 延迟。 */
  Latency?: number;
  /** 接收延迟。 */
  RecvLatency?: number;
  /** 对端延迟。 */
  PeerLatency?: number;
  /** 对端空闲超时时间。 */
  PeerIdleTimeout?: number;
  /** 解密密钥。 */
  Passphrase?: string;
  /** 密钥长度。 */
  PbKeyLen?: number;
  /** SRT对端地址。 */
  SourceAddresses?: SRTSourceAddressResp[] | null;
  /** FEC 设置 */
  FEC?: SRTFECSimpleOptions;
}

/** 查询输出的配置信息。 */
declare interface DescribeOutput {
  /** 输出Id。 */
  OutputId?: string;
  /** 输出名称。 */
  OutputName?: string;
  /** 输出类型。 */
  OutputType?: string;
  /** 输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出。 */
  OutputKind?: string;
  /** 输出描述。 */
  Description?: string | null;
  /** 输出协议。 */
  Protocol?: string;
  /** 输出的出口地址信息列表。 */
  OutputAddressList?: OutputAddress[];
  /** 输出的地区。 */
  OutputRegion?: string | null;
  /** 输出的SRT配置信息。 */
  SRTSettings?: DescribeOutputSRTSettings | null;
  /** 输出的RTP配置信息。 */
  RTPSettings?: DescribeOutputRTPSettings | null;
  /** 输出的RTMP配置信息。 */
  RTMPSettings?: DescribeOutputRTMPSettings | null;
  /** 输出的RTMP拉流配置信息。 */
  RTMPPullSettings?: DescribeOutputRTMPPullSettings | null;
  /** CIDR白名单列表。当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。 */
  AllowIpList?: string[] | null;
  /** 输出的RTSP拉流配置信息。 */
  RTSPPullSettings?: DescribeOutputRTSPPullSettings | null;
  /** 输出的HLS拉流配置信息。 */
  HLSPullSettings?: DescribeOutputHLSPullSettings | null;
  /** 最大拉流并发数，最大为4，默认4。 */
  MaxConcurrent?: number;
  /** 绑定的安全组 ID。 */
  SecurityGroupIds?: string[] | null;
  /** 可用区，output目前最多只支持一个。 */
  Zones?: string[];
  /** 输出的RIST配置信息。 */
  RISTSettings?: DescribeOutputRISTSettings | null;
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道 */
  PidSelector?: PidSelector;
  /** 输出模块配置，相关的URL，包括提供的拉流地址，或者配置的输出到第三方的转推地址 */
  StreamUrls?: StreamUrlDetail[];
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道 */
  StreamSelector?: StreamSelector;
  /** 启用或者禁用输出枚举值：DISABLED： 禁用ENABLED： 启用 */
  State?: string;
}

/** 查询输出的HLS拉流URL信息。 */
declare interface DescribeOutputHLSPullServerUrl {
  /** HLS拉流地址的Url。 */
  Url: string;
}

/** 查询输出的HLS拉流配置信息。 */
declare interface DescribeOutputHLSPullSettings {
  /** HLS拉流地址列表。 */
  ServerUrls: DescribeOutputHLSPullServerUrl[] | null;
}

/** 查询输出的RIST拉流配置信息。 */
declare interface DescribeOutputRISTSettings {
  /** RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。 */
  Mode?: string;
  /** RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。 */
  Profile?: string;
  /** RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120 */
  Buffer?: number;
  /** 服务器监听地址，RIST模式为LISTENER时使用。 */
  SourceAddresses?: OutputRISTSourceAddressResp[] | null;
}

/** 查询输出的RTMP拉流URL信息。 */
declare interface DescribeOutputRTMPPullServerUrl {
  /** RTMP拉流地址的tcUrl。 */
  TcUrl: string;
  /** RTMP拉流地址的流key。 */
  StreamKey: string;
}

/** 查询输出的RTMP拉流配置信息。 */
declare interface DescribeOutputRTMPPullSettings {
  /** 拉流地址列表。 */
  ServerUrls: DescribeOutputRTMPPullServerUrl[] | null;
}

/** 查询输出的RTMP配置信息。 */
declare interface DescribeOutputRTMPSettings {
  /** 空闲超时时间。 */
  IdleTimeout: number | null;
  /** Chunk大小。 */
  ChunkSize: number | null;
  /** 转推RTMP的目标地址信息列表。 */
  Destinations: RTMPAddressDestination[] | null;
}

/** 查询输出的RTP配置信息。 */
declare interface DescribeOutputRTPSettings {
  /** 转推RTP的目标地址信息列表。 */
  Destinations?: RTPAddressDestination[] | null;
  /** 是否FEC。 */
  FEC?: string | null;
  /** 空闲超时时间。 */
  IdleTimeout?: number | null;
}

/** 查询输出的RTSP拉流URL信息。 */
declare interface DescribeOutputRTSPPullServerUrl {
  /** RTSP拉流地址的Url。 */
  Url: string;
}

/** 查询输出的RTSP拉流配置信息。 */
declare interface DescribeOutputRTSPPullSettings {
  /** RTSP拉流地址列表。 */
  ServerUrls: DescribeOutputRTSPPullServerUrl[] | null;
}

/** 查询输出的SRT配置信息。 */
declare interface DescribeOutputSRTSettings {
  /** 转推的目标的地址信息列表，SRT模式为CALLER时使用。 */
  Destinations?: SRTAddressDestination[] | null;
  /** 流Id。 */
  StreamId?: string | null;
  /** 延迟。 */
  Latency?: number | null;
  /** 接收延迟。 */
  RecvLatency?: number | null;
  /** 对端延迟。 */
  PeerLatency?: number | null;
  /** 对端空闲超时时间。 */
  PeerIdleTimeout?: number | null;
  /** 加密密钥。 */
  Passphrase?: string | null;
  /** 加密密钥长度。 */
  PbKeyLen?: number | null;
  /** SRT模式。 */
  Mode?: string | null;
  /** 服务器监听地址，SRT模式为LISTENER时使用。 */
  SourceAddresses?: OutputSRTSourceAddressResp[] | null;
  /** FEC 配置 */
  FEC?: SRTFECFullOptions;
}

/** 查询输入的RTMP配置信息。 */
declare interface DescribeRTMPPullSourceAddress {
  /** RTMP源站的TcUrl地址。 */
  TcUrl: string | null;
  /** RTMP源站的StreamKey。RTMP源站地址拼接规则为：$TcUrl/$StreamKey。 */
  StreamKey: string;
}

/** 查询输入的RTSP配置信息。 */
declare interface DescribeRTSPPullSourceAddress {
  /** RTSP源站的Url地址。 */
  Url: string | null;
}

/** 诊断结果项。 */
declare interface DiagnoseResult {
  /** 诊断出的异常类别，取值范围：DecodeParamException：解码参数异常TimeStampException：时间戳异常FrameException： 帧率异常StreamStatusException：流状态异常StreamInfo：流信息异常StreamAbnormalCharacteristics：流特征异常DecodeException：解码异常HLSRequirements：HLS 格式异常 */
  Category?: string | null;
  /** 诊断出的具体异常类型，取值如下：VideoResolutionChanged：视频分辨率变化AudioSampleRateChanged：音频采样率变化AudioChannelsChanged：音频通道数变化ParameterSetsChanged：流参数集信息发生变化DarOrSarInvalid：视频的宽高比异常TimestampFallback：DTS时间戳回退DtsJitter：DTS抖动过大PtsJitter：PTS抖动过大AACDurationDeviation：AAC帧时间戳间隔不合理AudioDroppingFrames：音频丢帧VideoDroppingFrames：视频丢帧AVTimestampInterleave：音视频交织不合理PtsLessThanDts：媒体流的 pts 小于 dtsReceiveFpsJitter：网络接收帧率抖动过大ReceiveFpsTooSmall：网络接收视频帧率过小FpsJitter：通过PTS计算得到的流帧率抖动过大StreamOpenFailed：流打开失败StreamEnd：流结束StreamParseFailed：流解析失败VideoFirstFrameNotIdr：首帧不是IDR帧StreamNALUError：NALU起始码错误TsStreamNoAud：mpegts的H26x流缺失 AUD NALUAudioStreamLack：无音频流VideoStreamLack：无视频流LackAudioRecover：缺失音频流恢复LackVideoRecover：缺失视频流恢复VideoBitrateOutofRange：视频流码率(kbps)超出范围AudioBitrateOutofRange：音频流码率(kbps)超出范围VideoDecodeFailed：视频解码错误AudioDecodeFailed：音频解码错误AudioOutOfPhase：双通道音频相位相反VideoDuplicatedFrame：视频流中存在重复帧AudioDuplicatedFrame：音频流中存在重复帧VideoRotation：视频画面旋转TsMultiPrograms：MPEG2-TS流有多个programMp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求HLSBadM3u8Format：无效的m3u8文件HLSInvalidMasterM3u8：无效的main m3u8文件HLSInvalidMediaM3u8：无效的media m3u8文件HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITYHLSMediaSegmentsStreamNumChange：切片的流数目发生变化HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITYHLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITYTimecodeTrackExist：MP4存在tmcd轨道 */
  Type?: string | null;
  /** 诊断出异常开始的PTS时间戳。 */
  Timestamp?: number | null;
  /** 诊断出的异常描述。 */
  Description?: string | null;
  /** 诊断到异常的北京时间，采用 ISO 日期格式。 */
  DateTime?: string | null;
  /** 诊断出的异常级别，取值范围：Fatal：影响后续播放和解析，Error： 可能会影响播放，Warning： 可能会有潜在风险，但不一定会影响播放，Notice：比较重要的流信息，Info：一般性的流信息。 */
  SeverityLevel?: string | null;
}

/** 大模型增强 */
declare interface DiffusionEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认，OFF。 */
  Switch?: string;
  /** 强度类型，可选值：weaknormalstrong默认值：normal。 */
  Type?: string | null;
}

/** 大模型增强-专业版 */
declare interface DiffusionEnhanceV2Config {
  /** 能力配置开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  Switch?: string;
  /** 强度类型枚举值：weak： 弱normal： 中strong： 强 */
  Type?: string | null;
}

/** AIGC 文档生成视频背景图片信息 */
declare interface DocToVideoBackgroundInfo {
  /** 用于生成视频的背景图片 URL。 */
  ImageUrl?: string;
}

/** cos信息，存储用户请求时填写的cos信息，用于存放结果 */
declare interface DocToVideoCosInfo {
  /** cos桶地域 */
  CosBucketRegion?: string;
  /** cos桶名称 */
  CosBucketName?: string;
  /** cos桶路径 */
  CosBucketPath?: string;
}

/** AIGC 文档生成视频输入 */
declare interface DocToVideoInput {
  /** 用于生成视频的文档链接。支持的文档类型：pdf、pptx、docx、png、jpg文档数量限制：3个文档大小限制：10MB文档页数限制：100页 */
  FileUrl: string[];
  /** 用于生成视频的prompt信息。prompt长度限制：2000字符。 */
  Prompt: string;
  /** 文档生成视频模型版本号枚举值：1.0： 1.01.0-lite： 1.0-lite默认值：1.0 */
  ModelVersion?: string;
  /** 文档生成视频模型名称枚举值：WAND： WAND默认值：WAND */
  ModelName?: string;
  /** 生成视频的宽高比。枚举值：16:9： 16:99:16： 9:161:1： 1:1默认值：16:9 */
  Ratio?: string;
  /** 生成视频的语言。枚举值：zh： 中文en： 英文ja： 日语ko： 韩语ru： 俄语fr： 法语es： 西班牙语de： 德语默认值：zh */
  Language?: string;
  /** 生成视频的时长参考。非准确的视频时长，仅供大模型参考生成。取值范围：[15, 1200]单位：秒 */
  ReferenceDuration?: number;
  /** 是否开启AI配音功能。默认值：false */
  EnableTTS?: boolean;
  /** 音色ID。仅开启AI配音功能时有效。 */
  VoiceId?: string;
  /** 是否开启 PPTX 保真复刻模式。开启状态下，会尽可能复刻输入 PPTX 文档的内容，无法完美复刻。暂时无法复刻动画效果，开启状态下，需保证输入文档中至少有一个 PPTX 文档。如果有多个 PPTX 文档，则只会对首个文档进行保真复刻。默认值：false */
  PPTXFidelity?: boolean;
  /** 生成视频的模式。枚举值：stage： 确认后生成模式auto： 端到端直接生成模式 */
  Mode?: string;
  /** 用于生成视频的背景图片信息。仅在 PreserveLayout 为 false 时起作用。 */
  Background?: DocToVideoBackgroundInfo;
  /** 用于生成视频的水印图片信息。仅在 PreserveLayout 为 false 时起作用。 */
  Watermark?: DocToVideoWatermarkInfo;
  /** 是否开启字幕生成。默认值：false */
  EnableCaption?: boolean;
}

/** AIGC 文档生视频任务重新生成的输入信息 */
declare interface DocToVideoRegenerateInput {
  /** 重新生成的范围。枚举值：full： 该阶段全量重新生成（例如：修改整体的场景数量）scenes： 按场景局部重新生成（例如：修改某场景的具体内容） */
  Scope: string;
  /** 重新生成时的提示词。 */
  Prompt: string;
  /** 按页局部重新生成时的目标页 ID 数组。仅 Scope=scenes 时必填。不可重复，单次重新生成最多 5 页。 */
  SceneIds?: string[];
}

/** AIGC 文档生成视频水印图片信息 */
declare interface DocToVideoWatermarkInfo {
  /** 用于生成视频的水印图片 URL。 */
  ImageUrl?: string;
  /** 水印图片位置。枚举值：top-left： 左上角top-right： 右上角bottom-left： 左下角bottom-right： 右下角 */
  Position?: string;
}

/** Drm 加密信息。 */
declare interface DrmInfo {
  /** 加密类型：- simpleaes只能用于HLS，切片格式支持ts和mp4只能使用切片模式，不能使用singlefile模式- fairplay：只能用于HLS，切片格式只能是mp4可以使用切片模式或singlefile模式- widevine：可以用于HLS和DASH，切片格式只能是mp4输出HLS：可以使用切片模式或singlefile模式输出DASH：只能singlefile模式- playready：可以用于HLS和DASH，切片格式只能是mp4输出HLS：可以使用切片模式或singlefile模式输出DASH：只能singlefile模式- widevine+fairplay，playready+fairplay，widevine+playready+fairplay: 只能用于HLS，切片格式只能是mp4 可以使用切片模式或singfile模式- widevine+playready: 可用于HLS、MPEG-DASH，切片格式只能是mp4 HLS格式时，可以使用切片模式或singfile模式 MPEG-DASH时，只能使用singlefile模式 */
  Type: string;
  /** SimpleAes 加密信息。 */
  SimpleAesDrm?: SimpleAesDrm | null;
  /** FairPlay，WideVine，PlayReady 加密信息。 */
  SpekeDrm?: SpekeDrm;
}

/** AI配音外部翻译字幕信息 */
declare interface DstSubtitleInput {
  /** 外部翻译字幕信息。 */
  DstSubtitleInfo?: MediaInputInfo;
}

/** dubbing任务配置 */
declare interface DubbingConfig {
  /** 配音类型，可选值：FullAutoEmotionClone：全自动高情感克隆配音；RoleBasedSmartDubbing：按角色智能配音；SingleVoice：指定单一音色； */
  DubbingMode: string;
  /** 背景音音量，范围0-100默认值：80 */
  BackgroundVolume?: number;
  /** 二次微调开关，可选值：ON: 开启二次微调；OFF: 不开启二次微调；默认值：OFF仅 RoleBasedSmartDubbing 时允许设为 ON */
  SecondaryTuning?: string;
  /** 指定音色仅 SingleVoice 时有效且 Create 必填 */
  VoiceId?: string;
  /** 配音版本，可选值：v1，v2默认值：v2只在（FullAutoEmotionClone：全自动高情感克隆配音）模式下生效 */
  DubbingVersion?: string;
}

/** dubbing任务压制字幕配置 */
declare interface DubbingEmbedSubtitleConfig {
  /** 压制字幕id。 */
  SubtitleEmbedId?: number;
  /** 沿用原字幕位置。默认值：1 */
  UseOriginalPos?: number;
  /** 沿用原字幕字号。默认值：1 */
  UseOriginalSize?: number;
}

/** dubbing任务输出配置 */
declare interface DubbingOutputConfig {
  /** 输出方式枚举值：FinalVideoOnly： 默认，仅成片视频AudioAndSubtitle： 译文音频+译文字幕Custom： 自定义默认值：FinalVideoOnly使用外部字幕时无译文音频+字幕返回 */
  OutputMode?: string;
  /** 输出成片视频开关枚举值：ON： 打开OFF： 关闭默认值：ON仅 Custom 模式生效 */
  OutputFinalVideo?: string;
  /** 输出字幕文件（同时包含原语音字幕、目标语言字幕）开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  OutputSubtitle?: string;
  /** 输出译文配音音频开关枚举值：ON： 开启OFF： 关闭默认值：OFF仅 Custom 模式生效 */
  OutputDstAudio?: string;
  /** 压制字幕配置信息。 */
  EmbedSubtitleConfig?: DubbingEmbedSubtitleConfig;
}

/** dubbing任务翻译配置 */
declare interface DubbingSubtitleConfig {
  /** 字幕来源。枚举值：OCR： OCR文本识别，识别视频画面上的文本。ASR： ASR语音识别，识别视频语音对话。External： 外部字幕文件，提供原文/译文字幕URL。 */
  SubtitleSource?: string;
  /** 使用ASR辅助OCR。枚举值：ON： 开启使用ASR辅助OCR。OFF： 不开启使用ASR辅助OCR。默认值：OFF仅 SubtitleSource=OCR 时允许设为 ON */
  AsrAssistOcr?: string;
  /** 擦除原字幕。枚举值：ON： 擦除原字幕。OFF： 保留原字幕。默认值：OFFSubtitleSource=External 时不允许设为 ON */
  EraseOriginalSubtitle?: string;
  /** 字幕位置信息。 */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig;
}

/** dubbing任务翻译配置 */
declare interface DubbingTranslateConfig {
  /** 源语言。 */
  VideoSrcLanguage: string;
  /** 翻译目标语言。 */
  TranslateDstLanguage: string;
  /** 智能简化译文。枚举值：ON： 开启智能简化译文。OFF： 关闭智能简化译文。默认值：OFF */
  SimplifyTranslation?: string;
}

/** 编辑点播视频文件信息 */
declare interface EditMediaFileInfo {
  /** 视频的输入信息。 */
  InputInfo: MediaInputInfo;
  /** 【剪辑】任务生效，视频剪辑的起始时间偏移，单位：秒。 */
  StartTimeOffset?: number;
  /** 【剪辑】任务生效，视频剪辑的结束时间偏移，单位：秒。 */
  EndTimeOffset?: number;
  /** 【合成】任务必选，用于轨道元素中媒体关联源素材 ID。注意：允许字母、数字、-、_ ，最长 32 字符 */
  Id?: string | null;
}

/** 编辑视频的结果文件输出配置。 */
declare interface EditMediaOutputConfig {
  /** 封装格式，可选值：mp4、hls、mov、flv、avi。默认是 mp4。 */
  Container?: string | null;
  /** 剪辑模式，可选值：normal（默认）：精准编辑fast：快速编辑，处理速度更快但精准度一定程度降低注意：fast只支持单文件，normal默认输出转码格式是h264 */
  Type?: string | null;
}

/** 编辑视频任务信息 */
declare interface EditMediaTask {
  /** 任务 ID。 */
  TaskId?: string;
  /** 任务状态，取值：PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 错误码0：成功；其他值：失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 视频编辑任务的输入。 */
  Input?: EditMediaTaskInput;
  /** 视频编辑任务的输出。 */
  Output?: EditMediaTaskOutput | null;
}

/** 编辑视频任务的输入。 */
declare interface EditMediaTaskInput {
  /** 输入的视频文件信息。 */
  FileInfoSet?: EditMediaFileInfo[];
}

/** 编辑视频任务的输出 */
declare interface EditMediaTaskOutput {
  /** 编辑后文件的目标存储。 */
  OutputStorage: TaskOutputStorage;
  /** 编辑后的视频文件路径。 */
  Path: string;
  /** 编辑后的视频文件元信息。 */
  MetaData?: MediaMetaData | null;
}

/** embedding 接口的输入:Type 数据类型,现在只支持textData 数据内容，当前只支持为文本 */
declare interface EmbeddingData {
  /** 数据类型枚举值：text： 文本 */
  Type: string;
  /** 数据内容，当Type 为text时，为文本字符串 */
  Data: string;
}

/** embedding 的结果 */
declare interface EmbeddingResultItem {
  /** 向量 */
  Result?: number[];
}

/** 音视频增强配置 */
declare interface EnhanceConfig {
  /** 视频增强配置。 */
  VideoEnhance?: VideoEnhanceConfig | null;
  /** 音频增强配置。 */
  AudioEnhance?: AudioEnhanceConfig | null;
}

/** 智能擦除，擦除区域坐标配置。区域由左上角与右下角点的坐标确定。坐标原点为画面左上角，坐标点可使用像素值或百分比单位指定。对自动擦除区域：当单位为%时，坐标范围为[0,1]；当单位为px时，X值范围为 [0，视频画面宽度]，Y值范围为 [0，视频画面高度]对指定擦除区域：当单位为%时，坐标范围为[0,1)；当单位为px时，X值范围为 [0，视频画面宽度]，Y值范围为 [0，视频画面高度] */
declare interface EraseArea {
  /** 区域左上角X坐标。如当Unit取1即使用百分比单位时，0.05表示区域左上角离整个画面左上角的横向距离为画面宽度的5%。 */
  LeftTopX: number;
  /** 区域左上角Y坐标。如当Unit取1即使用百分比单位时，0.1表示区域左上角离整个画面左上角的纵向距离为画面高度的10%。 */
  LeftTopY: number;
  /** 区域右下角X坐标。如当Unit取1即使用百分比单位时，0.75表示区域右下角离整个画面左上角的横向距离为画面宽度的75%。 */
  RightBottomX: number;
  /** 区域右下角Y坐标。如当Unit取1即使用百分比单位时，0.9表示区域右下角离整个画面左上角的纵向距离为画面高度的90%。 */
  RightBottomY: number;
  /** 坐标单位1 百分比2 像素值 */
  Unit: number;
}

/** 智能擦除，指定擦除区域配置。对指定时间段内的指定区域直接进行擦除。当BeginMs和EndMs均取0时对整个视频内的指定区域直接进行擦除。 */
declare interface EraseTimeArea {
  /** 开始时间，单位:毫秒 */
  BeginMs: number;
  /** 结束时间，单位:毫秒 */
  EndMs: number;
  /** 时间段内擦除区域列表 */
  Areas: EraseArea[];
}

/** 视频评测任务的视频来源信息 */
declare interface EvaluationMediaInputInfo {
  /** 对比视频的来源 ID，当评测任务的类型为 BD_RATE 且对比视频来自用户输入时有效；当对比视频来自转码模板时为空 */
  SourceId?: string | null;
  /** 对比视频的输入信息 */
  InputInfo?: MediaInputInfo | null;
}

/** 评测任务输入参数类型 */
declare interface EvaluationTaskInput {
  /** 评测任务类型，可选 NORMAL、BD_RATE */
  TaskType: string;
  /** 评测类型，可选 PSNR、SSIM、VMAF、VMAF_NEG */
  EvaluationTypeSet: string[];
  /** 评测范围类型，可选 ALL（全部时长）、TIME（指定时长范围）、FRAME（指定帧数范围） */
  EvaluationRangeType?: string;
  /** 对比视频信息。 */
  ContrastInfoSet?: MediaInputInfo[] | null;
  /** 对比视频信息。 */
  ContrastMediaSet?: EvaluationMediaInputInfo[];
  /** 对比转码模板信息。 */
  ContrastTemplateSet?: EvaluationTemplateInputInfo[];
  /** 开始评测时间，单位秒，当 EvaluationRangeType 为 TIME 时有效。 */
  StartTime?: number;
  /** 结束评测时间，单位秒，当 EvaluationRangeType 为 TIME 时有效。 */
  EndTime?: number;
  /** 评测开始帧，默认从0开始，当 EvaluationRangeType 为FRAME 时有效。 */
  StartFrameIndex?: number;
  /** 评测结束帧，默认为视频中可以参与评测的最后一帧，当 EvaluationRangeType 为 FRAME 时有效。 */
  EndFrameIndex?: number;
  /** 分辨率对齐模式，默认对齐到低分辨率的视频，可选 ALIGN_HIGH_RESOLUTION、ALIGN_LOW_RESOLUTION */
  ResolutionAlignmentMode?: string;
  /** 指定码率评测，当评测任务类型为 BD_RATE 有效。 */
  BitrateSet?: number[];
  /** 指定 vcrf 评测，当评测任务类型为 BD_RATE 有效。 */
  VCRFSet?: number[];
}

/** 在评测中使用的转码模板的信息 */
declare interface EvaluationTemplateInputInfo {
  /** 转码模板的 ID。 */
  Definition: number | null;
}

/** 条件判断输出 */
declare interface ExecRuleTaskData {
  /** 质检条件判断需要执行的节点索引。 */
  RearDriveIndex?: number[];
}

/** 任务判断条件 */
declare interface ExecRulesTask {
  /** 条件判断信息 */
  Rules?: Rules[] | null;
}

/** 表情识别参数配置 */
declare interface ExpressionConfigInfo {
  /** 表情识别任务开关，可选值：ON：开启；OFF：关闭。 */
  Switch: string;
}

/** 提取盲水印配置 */
declare interface ExtractBlindWatermarkConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string | null;
}

/** 提取视频数字水印任务信息 */
declare interface ExtractBlindWatermarkTask {
  /** 媒体处理任务 ID。 */
  TaskId?: string;
  /** 任务流状态，取值：WAITING：等待中；PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 错误码，0 表示成功，其他值表示失败。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 媒体处理的目标文件信息。 */
  InputInfo?: MediaInputInfo;
  /** 数字水印类型，可选值：blind-basic：基础版权数字水印； blind-ab：ab版权数字水印； */
  Type?: string;
  /** 标记是否检测到水印，如果该参数为true， Result字段将返回水印提取结果，如果该参数为false，Result字段不会返回。 */
  IsDetected?: boolean;
  /** 提取出的数字水印内容，当没有检测到水印时该字段不会返回。 */
  Result?: string;
  /** 提取数字水印配置。 */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig;
}

/** 提取视频转码数字水印任务配置 */
declare interface ExtractBlindWatermarkTaskConfig {
  /** 当提取数字水印类型为blind-abseq时有效，用于指定输入视频的切片时长，单位：毫秒。如果不填默认切片时长为5秒。 */
  SegmentDuration: number | null;
}

/** 人脸识别任务控制参数 */
declare interface FaceConfigureInfo {
  /** 人脸识别任务开关，可选值：ON：开启智能人脸识别任务；OFF：关闭智能人脸识别任务。 */
  Switch: string;
  /** 人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。默认 95 分。取值范围：0 - 100。 */
  Score?: number;
  /** 默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：entertainment：娱乐明星；sport：体育明星；politician：敏感人物。 */
  DefaultLibraryLabelSet?: string[];
  /** 用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。标签个数最多 100 个，每个标签长度最多 16 个字符。 */
  UserDefineLibraryLabelSet?: string[];
  /** 人物库选择，可选值：Default：使用默认人物库；UserDefine：使用用户自定义人物库。All：同时使用默认人物库和用户自定义人物库。默认值：All，使用系统默认人物库及用户自定义人物库。 */
  FaceLibrary?: string;
}

/** 人脸识别任务控制参数 */
declare interface FaceConfigureInfoForUpdate {
  /** 人脸识别任务开关，可选值：ON：开启智能人脸识别任务；OFF：关闭智能人脸识别任务。 */
  Switch?: string;
  /** 人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。取值范围：0-100。 */
  Score?: number;
  /** 默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：entertainment：娱乐明星；sport：体育明星；politician：敏感人物。 */
  DefaultLibraryLabelSet?: string[];
  /** 用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。标签个数最多 100 个，每个标签长度最多 16 个字符。 */
  UserDefineLibraryLabelSet?: string[];
  /** 人物库选择，可选值：Default：使用默认人物库；UserDefine：使用用户自定义人物库。All：同时使用默认人物库和用户自定义人物库。 */
  FaceLibrary?: string;
}

/** 人脸增强配置 */
declare interface FaceEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 强度，取值范围：0.0~1.0。默认：0.0。 */
  Intensity?: number | null;
}

/** type FailOverOption struct { FailOverType string json:"FailOverType" // 新增 冷/热备 COLDSTANDBY、HOTSTANDBY } */
declare interface FailOverOption {
  /** 热备 */
  FailOverType?: string;
}

/** Query 返回的单个产物文件 */
declare interface File3D {
  /** 文件类型枚举值：OBJ： 3D 通用交换格式（Wavefront OBJ）OBJ_ZIP： OBJ 打包 ZIP（内含 obj、mtl 与贴图）GLB： glTF 2.0 二进制FBX： Autodesk FBX，仅 Submit 指定 ResultFormat=FBX 时返回 */
  Type?: string;
  /** 文件下载 URL（临时签名，TTL 一般 24h）。若 Submit 传了 StoreCosParam 或默认转存成功，会改写为转存后的 COS URL。 */
  Url?: string;
  /** 预览图 URL（若有）。OBJ / GLB 主产物会携带；FBX / OBJ_ZIP 不携带。转存后同样会改写为 COS URL。 */
  PreviewImageUrl?: string;
}

/** 商品裂变任务信息 */
declare interface FissionTaskInfo {
  /** 视频输出时长取值范围：[4, 15]单位：秒默认值：15 */
  Duration?: number;
  /** 模型档位枚举值：standard： 标准版flagship： 旗舰版 */
  ModelTier?: string;
  /** 视频画面比例枚举值：9:16： 9:1616:9： 16:91:1： 1:13:4： 3:44:3： 4:3 */
  Ratio?: string;
  /** 输出分辨率枚举值：720p： 720p1080p： 1080p2k： 2k4k： 4k */
  Resolution?: string;
  /** 目标市场枚举值：north_america： 北美europe： 欧洲china： 中国japan： 日本korea： 韩国southeast_asia： 东南亚brazil： 巴西global： 全球other： 其他影响默认出镜模特族裔与本地化风格；未指定 CustomModel 时按市场自动决定人种 */
  Market?: string;
  /** 口播/字幕语言枚举值：english： 英文chinese： 中文japanese： 日语korean： 韩语spanish： 西班牙语portuguese： 葡萄牙语music_only： 纯音乐无口播 */
  Language?: string;
  /** 视频类型枚举值：ugc： UGC种草talk： 产品口播display： 产品展示（纯商品、无人声）unboxing： 开箱分享reaction： 反应展示 */
  VideoType?: string;
  /** 裂变数量取值范围：[0, 1]单位：个 */
  SplitCount?: number;
  /** 定制出镜模特 */
  CustomModel?: CustomModel;
}

/** 流的音频数据。 */
declare interface FlowAudio {
  /** 帧率。 */
  Fps: number;
  /** 码率，单位是bps。 */
  Rate: number;
  /** 音频Pid。 */
  Pid: number;
}

/** 查询Flow的配置信息。 */
declare interface FlowInOutResp {
  /** 流Id。 */
  FlowId?: string;
  /** 流名称。 */
  FlowName?: string;
  /** 该Flow关联的媒体传输事件EventId。 */
  EventId?: string;
  /** 媒体传输输入流所属的区域，取值和InputRegion相同。 */
  FlowRegion?: string;
  /** 当返回是输出类型时非空，output所在Region。 */
  OutputRegion?: string;
  /** EventName。 */
  EventName?: string;
  /** InOutType为Input有效。 */
  InputName?: string;
  /** InOutType为Output有效。 */
  OutputName?: string;
  /** Input或者Output的Id。 */
  InOutId?: string;
  /** 输入/输出类型，可选值：Input：输入Outpu：输出。 */
  InOutType?: string;
}

/** 传输流日志信息。 */
declare interface FlowLogInfo {
  /** 时间戳，单位为秒。 */
  Timestamp: number;
  /** 输入输出类型（input/output）。 */
  Type: string;
  /** 输入或输出Id。 */
  InputOutputId: string;
  /** 协议。 */
  Protocol: string;
  /** 事件代码。 */
  EventCode: string;
  /** 事件信息。 */
  EventMessage: string;
  /** 对端IP。 */
  RemoteIp: string;
  /** 对端端口。 */
  RemotePort: string;
  /** 主备通道，0为主通道，1为备通道。 */
  Pipeline: string;
  /** 输入或输出的名称。 */
  InputOutputName: string;
}

/** 传输流媒体的音频数据。 */
declare interface FlowMediaAudio {
  /** 帧率。 */
  Fps: number;
  /** 码率，单位是bps。 */
  Rate: number;
  /** 音频Pid。 */
  Pid: number;
  /** 标志同一次推流。 */
  SessionId: string;
}

/** 传输流的媒体数据。 */
declare interface FlowMediaInfo {
  /** 时间戳，单位是秒。 */
  Timestamp: number;
  /** 总带宽。 */
  Network: number;
  /** 传输流的视频数据。 */
  Video: FlowMediaVideo[];
  /** 传输流的音频数据。 */
  Audio: FlowMediaAudio[];
  /** 标志同一次推流。 */
  SessionId: string;
  /** 客户端IP。 */
  ClientIp: string;
}

/** 传输流媒体的视频数据。 */
declare interface FlowMediaVideo {
  /** 帧率。 */
  Fps: number;
  /** 码率，单位是bps。 */
  Rate: number;
  /** 视频Pid。 */
  Pid: number;
  /** 标志同一次推流。 */
  SessionId: string;
}

/** 实时流状态查询的通用状态信息。 */
declare interface FlowRealtimeStatusCommon {
  /** 当前连接状态，Connected|Waiting|Idle。 */
  State: string;
  /** 连接模式，Listener|Caller。 */
  Mode: string;
  /** 已连接时长，单位为ms。 */
  ConnectedTime: number;
  /** 实时码率，单位为bps。 */
  Bitrate: number;
  /** 重试次数。 */
  Reconnections: number;
}

/** 流状态实时查询接口的流状态信息 */
declare interface FlowRealtimeStatusItem {
  /** 类型，Input|Output。 */
  Type: string;
  /** 输入Id，如果Type为Input，此字段不为空。 */
  InputId: string;
  /** 输出Id，如果Type为Output，此字段不为空。 */
  OutputId: string;
  /** 流Id。 */
  FlowId: string;
  /** 协议， SRT | RTMP。 */
  Protocol: string;
  /** 共同状态信息。 */
  CommonStatus: FlowRealtimeStatusCommon;
  /** 如果是SRT协议则有此字段。 */
  SRTStatus: FlowRealtimeStatusSRT | null;
  /** 如果是RTMP协议则有此字段。 */
  RTMPStatus: FlowRealtimeStatusRTMP | null;
  /** 服务器IP。 */
  ConnectServerIP: string;
  /** 如果是RTP协议则有此字段。 */
  RTPStatus: FlowRealtimeStatusRTP | null;
}

/** 流状态实时查询接口的RTMP信息。 */
declare interface FlowRealtimeStatusRTMP {
  /** 视频帧率。 */
  VideoFPS: number;
  /** 音频帧率。 */
  AudioFPS: number;
}

/** 流状态实时查询接口的RTP流状态信息 */
declare interface FlowRealtimeStatusRTP {
  /** 传输的包个数 */
  Packets: number;
}

/** 流状态实时查询接口的SRT信息。 */
declare interface FlowRealtimeStatusSRT {
  /** 延迟，单位为ms。 */
  Latency: number;
  /** RTT，单位为ms。 */
  RTT: number;
  /** 实时发包数或者收包数。 */
  Packets: number;
  /** 丢包率。 */
  PacketLossRate: number;
  /** 重传率。 */
  RetransmitRate: number;
  /** 实时丢包数。 */
  DroppedPackets: number;
  /** 是否加密，On|Off。 */
  Encryption: string;
}

/** 传输流的SRT质量数据。 */
declare interface FlowSRTInfo {
  /** 时间戳，单位是秒。 */
  Timestamp: number;
  /** 发送丢包率。 */
  SendPacketLossRate: number;
  /** 发送重传率。 */
  SendRetransmissionRate: number;
  /** 接收丢包率。 */
  RecvPacketLossRate: number;
  /** 接收重传率。 */
  RecvRetransmissionRate: number;
  /** 与对端的RTT时延。 */
  RTT: number;
  /** 标志同一次推流。 */
  SessionId: string;
  /** 发送弃包数。 */
  SendPacketDropNumber: number;
  /** 接收弃包数。 */
  RecvPacketDropNumber: number;
}

/** 流的统计数据。 */
declare interface FlowStatistics {
  /** 会话Id。 */
  SessionId: string;
  /** 对端IP。 */
  ClientIp: string;
  /** 总带宽。 */
  Network: number;
  /** 视频数据。 */
  Video: FlowVideo[];
  /** 音频数据。 */
  Audio: FlowAudio[];
}

/** 流的统计数据列表。 */
declare interface FlowStatisticsArray {
  /** 时间戳。 */
  Timestamp: number;
  /** 每个会话的统计数据。 */
  FlowStatistics: FlowStatistics[];
}

/** 流的视频数据。 */
declare interface FlowVideo {
  /** 帧率。 */
  Fps: number;
  /** 码率，单位是bps。 */
  Rate: number;
  /** 音频Pid。 */
  Pid: number;
}

/** 插帧帧率配置 */
declare interface FrameRateConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 帧率，取值范围：[0, 100]，单位：Hz。默认值 0。注意：对于转码，该参数会覆盖 VideoTemplate 内部的 Fps。 */
  Fps?: number | null;
}

/** 新插帧配置，支持分数帧率 */
declare interface FrameRateWithDenConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 帧率分子，取值范围：非负数，除以分母后小于120，单位：Hz。 默认值 0。 注意：对于转码，该参数会覆盖 VideoTemplate 内部的 Fps。 */
  FpsNum?: number | null;
  /** 帧率分母，取值范围：大于等于1。 默认值 1。 注意：对于转码，该参数会覆盖 VideoTemplate 内部的 FpsDenominator。 */
  FpsDen?: number | null;
}

/** 智能按帧标签任务控制参数 */
declare interface FrameTagConfigureInfo {
  /** 智能按帧标签任务开关，可选值：ON：开启智能按帧标签任务；OFF：关闭智能按帧标签任务。 */
  Switch: string;
}

/** 智能按帧标签任务控制参数 */
declare interface FrameTagConfigureInfoForUpdate {
  /** 智能按帧标签任务开关，可选值：ON：开启智能按帧标签任务；OFF：关闭智能按帧标签任务。 */
  Switch?: string;
}

/** HLS配置参数 */
declare interface HLSConfigureInfo {
  /** 单个 TS 文件时长，单位：秒，取值范围 5-30 秒。不填默认为 30 秒。 */
  ItemDuration?: number | null;
  /** 录制周期，单位：秒，取值范围 10 分钟到 12 小时。不填默认为 10分钟（3600 秒）。 */
  Interval?: number | null;
  /** 续录等待时间，单位：秒。取值范围为60秒-1800秒。不填默认为0（不启用续录）。 */
  ContinueTimeout?: number | null;
}

/** 创建的输入HLS拉流源站配置信息。 */
declare interface HLSPullSourceAddress {
  /** HLS源站的Url地址。 */
  Url: string;
}

/** HDR配置 */
declare interface HdrConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：HDR10HLG默认值：HDR10。注意：video的编码方式需要为h264或h265；注意：视频编码位深为10。 */
  Type?: string | null;
}

/** 片头片尾参数 */
declare interface HeadTailParameter {
  /** 片头列表。 */
  HeadSet?: MediaInputInfo[] | null;
  /** 片尾列表。 */
  TailSet?: MediaInputInfo[] | null;
}

/** 智能精彩集锦片段列表。 */
declare interface HighlightSegmentItem {
  /** 置信度。 */
  Confidence?: number;
  /** 片段起始时间偏移。 */
  StartTimeOffset?: number;
  /** 片段结束时间偏移。 */
  EndTimeOffset?: number;
  /** 片段标签 */
  SegmentTags?: string[] | null;
  /** 直播切片对应直播起始时间点，采用 ISO 日期格式。 */
  BeginTime?: string;
  /** 直播切片对应直播结束时间点，采用 ISO 日期格式。 */
  EndTime?: string;
  /** 集锦标题。 */
  Title?: string;
  /** 集锦概要。 */
  Summary?: string;
}

/** 图片框选区域信息 */
declare interface ImageAreaBoxInfo {
  /** 图片框选区域类型，可选值：logo：图标；text：文字；默认值：logo。 */
  Type?: string | null;
  /** 图片框选区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。注意：该字段最大值为4096。示例值：[101, 85, 111, 95] */
  AreaCoordSet?: number[] | null;
  /** 图片框选区域坐标，[x1, y1, x2, y2]，即左上角坐标、右下角坐标， 当AreaCoordSet未指定时生效。当表示像素时，该字段最大值为4096。- [0.1, 0.1, 0.3, 0.3] : 表示比例 （数值小于1）- [50, 50, 350, 280] : 表示像素 （数值大于等于1） */
  BoundingBox?: number[] | null;
  /** BoundingBox字段单位。设置为0时，按照该字段规则自动选择单位；设置为1时，单位为比例；设置为2时，单位为像素。 */
  BoundingBoxUnitType?: number;
}

/** 图片处理图层融合功能画布参数 */
declare interface ImageComposeCanvas {
  /** 画布宽度，取值范围 [1, 10240]，需与 Height 同时设置。 */
  Width?: number;
  /** 画布高度，取值范围 [1, 10240]，需与 Width 同时设置。 */
  Height?: number;
  /** 画布底色，统一为 8 位十六进制 #RRGGBBAA（含 alpha），原样作为画布底色。缺省 #00000000（全透明）。示例：#FFFFFFFF 不透明白、#FFFFFF80 半透明白。输出格式不支持透明通道时（如 JPEG），透明区域按该底色的 RGB 塌陷；缺省值会得到黑底，需要白底请显式传 #FFFFFFFF。 */
  Background?: string;
}

/** 图片处理图层融合功能图层数据结构 */
declare interface ImageComposeLayer {
  /** 图层堆叠顺序，必填。同一请求内不可重复，数值越大越靠上（建议从 0 开始连续编号）。 */
  ZIndex?: number;
  /** 图层图片来源，必填。支持 URL / COS / AWS-S3 / VOD。 */
  InputInfo?: MediaInputInfo;
  /** 图层在画布中的位置与尺寸，必填。长度为 4 的数组 [X1, Y1, X2, Y2]：左上角 + 右下角坐标，要求 X2 > X1、Y2 > Y1。两种语义（与图片擦除能力的 BoundingBox 对齐）：像素：坐标值，取值范围 [-10240, 10240]，允许为负或超出画布（超出部分被裁掉）；比例：各值 ∈ [-1, 1]，按画布宽高换算（x 乘画布宽、y 乘画布高）。图层会缩放填满该矩形；超出画布的部分一律裁掉，输出尺寸恒等于画布尺寸。 */
  BoundingBox?: number[];
  /** 坐标单位，与图片擦除能力对齐。取值：0：自动判定（不传时的默认值）；1：比例；2：像素。自动判定规则：四个值全部大于 1 按像素解释、全部不大于 1 按比例解释；混合取值会返回InvalidParameter，建议始终显式指定。 */
  BoundingBoxUnitType?: number;
}

/** 图片降噪配置 */
declare interface ImageDenoiseConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：weakstrong默认值：weak。 */
  Type?: string | null;
}

/** 图片编码格式参数 */
declare interface ImageEncodeConfig {
  /** 图片格式，取值范围：JPEG、PNG、BMP、WebP，缺省为原图格式。不支持动画。 */
  Format?: string | null;
  /** 图片的相对质量，取值范围：1 - 100，数值以原图质量为标准，缺省为原图质量。 */
  Quality?: number | null;
}

/** 图片增强参数 */
declare interface ImageEnhanceConfig {
  /** 超分配置。 */
  SuperResolution?: SuperResolutionConfig | null;
  /** 高级超分配置。 */
  AdvancedSuperResolutionConfig?: AdvancedSuperResolutionConfig;
  /** 降噪配置。 */
  Denoise?: ImageDenoiseConfig | null;
  /** 综合增强配置。 */
  ImageQualityEnhance?: ImageQualityEnhanceConfig | null;
  /** 色彩增强配置。 */
  ColorEnhance?: ColorEnhanceConfig | null;
  /** 细节增强配置。 */
  SharpEnhance?: SharpEnhanceConfig | null;
  /** 人脸增强配置。 */
  FaceEnhance?: FaceEnhanceConfig | null;
  /** 低光照增强配置。 */
  LowLightEnhance?: LowLightEnhanceConfig | null;
}

/** 图片擦除参数 */
declare interface ImageEraseConfig {
  /** 图标擦除配置。 */
  ImageEraseLogo?: ImageEraseLogoConfig | null;
  /** 通用图像物体擦除 */
  ImageEraseObject?: ImageEraseObjectConfig | null;
}

/** 图标擦除配置 */
declare interface ImageEraseLogoConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string | null;
  /** 需要擦除的多个框选区域，最多开启16个区域。 */
  ImageAreaBoxes?: ImageAreaBoxInfo[] | null;
  /** 图片框选区域类型，可选值：logo：图标；text：文字；watermark：水印； */
  DetectTypes?: string[] | null;
  /** 水印擦除能力档位，可选值：枚举值：low： 快速擦除档位mid： 擦除效果和速度均衡档位high： 进阶擦除效果档位注意：根据擦除场景复杂度选择对应擦除档位。 */
  EraseStrength?: string;
  /** 擦除图像水印时，选择特定水印类型，可选值：枚举值：corner_watermark： 擦除常规定点水印tiled_watermark： 擦除全图平铺水印auto_detect_type： 自动识别水印类型擦除selected_watermark： 跳过自动擦除，按指定位置进行水印擦除 */
  WatermarkType?: string;
}

/** 图像通用物体擦除配置 */
declare interface ImageEraseObjectConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 涂抹擦除的mask文件输入信息 */
  MaskInfo?: MediaInputInfo;
  /** 不同擦除能力的模型档位，可选值：枚举值：erase-lite： 偏向擦除速度和性价比erase-flash： 偏向擦除效果 */
  Model?: string;
  /** 当需要进行场景化自动擦除，设定需要擦除的对象。 */
  ErasePrompt?: string;
}

/** 图片处理编排输出配置。 */
declare interface ImageProcessOutputConfig {
  /** 输出图片的宽高比。可以配合ImageWidth 和 ImageHeight 使用，规则如下：1. 仅指定 AspectRatio 时，根据原图输入进行自适应调整。2. 指定 AspectRatio 和 ImageWidth 时，ImageHeight 由两者计算得出，反亦是如此。3. 当AspectRatio、ImageWidth、ImageHeight 同时指定的时候，优先使用ImageWidth、ImageHeight。可取值：1:1、3:2、2:3、3:4、4:3、4:5、5:4、9:16、16:9、21:9支持该参数 ScheduleId: 30010(扩图) */
  AspectRatio?: string;
  /** 图片输出高度，单位：像素。 */
  ImageHeight?: number;
  /** 图片输出宽度，单位：像素。 */
  ImageWidth?: number;
  /** 图片输出分辨率，取值：1K/2K/4K。 */
  ImageSize?: string;
  /** 图片输出编码格式，可取值：PNG、JPG、WEBP、HEIF、AVIF。 */
  Format?: string;
  /** 图片质量，对于某些输出格式可用，只有Format 有效的情况下生效，取值范围 0-100。 */
  Quality?: number;
}

/** 图片处理相关提示词。 */
declare interface ImageProcessPrompt {
  /** 图片处理相关的prompt。 */
  Prompt?: string;
  /** prompt 对应的 role。 */
  Role?: string;
}

/** 图片处理结果信息 */
declare interface ImageProcessTaskOutput {
  /** 输出文件的路径。 */
  Path?: string | null;
  /** 输出文件的存储位置。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 输出文件的URL。 */
  SignedUrl?: string;
  /** 图生文任务的处理结果。 */
  Content?: string;
  /** VOD标准版FileId */
  FileId?: string;
}

/** 图片处理任务结果类型 */
declare interface ImageProcessTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string | null;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrMsg?: string;
  /** 错误信息。 */
  Message?: string | null;
  /** 转码任务的输出。 */
  Output?: ImageProcessTaskOutput | null;
  /** 转码进度，取值范围 [0-100] */
  Progress?: number | null;
}

/** 图片质量评估任务。 */
declare interface ImageQualityConfig {
  /** 图片质量评估维度枚举值：Brightness： 亮度评估Contrast： 对比度评估Sharpness： 清晰度评估IQA： 综合质量评估 */
  Attributes: string[];
}

/** 综合增强配置 */
declare interface ImageQualityEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：weaknormalstrong默认值：weak。 */
  Type?: string | null;
}

/** 图片缩放配置 */
declare interface ImageResizeConfig {
  /** 能力配置开关，可选值：ON：开启OFF：关闭默认值：ON。 */
  Switch?: string;
  /** 输出图片模式，可选模式：percent: 指定缩放倍率，可以为小数mfit: 缩放至指定宽高的较大矩形lfit: 缩放至指定宽高的较小矩形fill: 缩放至指定宽高的较大矩形，并居中裁剪指定宽高pad: 缩放至指定宽高的较小矩形，并填充到指定宽高fixed: 缩放至固定宽高，强制缩放默认值：percent。 */
  Mode?: string | null;
  /** 缩放倍率，可以为小数，当Mode为percent时使用。默认值：1.0。取值范围：[0.1，10.0] */
  Percent?: number | null;
  /** 目标图片宽度。取值范围：[1，16384]。注意：此字段在Mode非percent时优先使用。 */
  Width?: number | null;
  /** 目标图片高度。取值范围：[1，16384]。注意：此字段在Mode非percent时优先使用。 */
  Height?: number | null;
  /** 目标图片长边。取值范围：[1，16384]。注意：此字段在Mode非percent且未配置Width和Height时使用。 */
  LongSide?: number | null;
  /** 目标图片短边。取值范围：[1，16384]。注意：此字段在Mode非percent且未配置Width和Height时使用。 */
  ShortSide?: number | null;
}

/** 对视频截雪碧图任务输入参数类型 */
declare interface ImageSpriteTaskInput {
  /** 雪碧图模板 ID。 */
  Definition: number;
  /** 截取雪碧图后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 截取雪碧图后，雪碧图图片文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}_imageSprite_{definition}_{number}.{format}。 */
  OutputObjectPath?: string;
  /** 截取雪碧图后，Web VTT 文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：{inputName}_imageSprite_{definition}.{format}。 */
  WebVttObjectName?: string;
  /** 截取雪碧图后输出路径中的{number}变量的规则。 */
  ObjectNumberFormat?: NumberFormat | null;
  /** 扩展参数。 */
  ExtInfo?: string;
}

/** 雪碧图模板详情 */
declare interface ImageSpriteTemplate {
  /** 雪碧图模板唯一标识。 */
  Definition?: number;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 雪碧图模板名称。 */
  Name?: string;
  /** 雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 采样类型。 */
  SampleType?: string;
  /** 采样间隔。 */
  SampleInterval?: number;
  /** 雪碧图中小图的行数。 */
  RowCount?: number;
  /** 雪碧图中小图的列数。 */
  ColumnCount?: number;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。默认值：black 。 */
  FillType?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 图片格式。 */
  Format?: string;
}

/** 图片处理任务概览。 */
declare interface ImageTaskInfo {
  /** 图片处理任务TaskId。 */
  TaskId?: string;
  /** 任务状态。枚举值：FINISH： 任务结束PROCESSING： 任务处理中 */
  Status?: string;
  /** 输入文件。 */
  Input?: string;
  /** 创建时间。参数格式：YYYY-MM-DDThh:mm:ssZ */
  CreateTime?: string;
  /** 开始处理时间。参数格式：YYYY-MM-DDThh:mm:ssZ */
  BeginProcessTime?: string;
  /** 结束时间。参数格式：YYYY-MM-DDThh:mm:ssZ */
  FinishTime?: string;
  /** 子任务失败标识。 */
  SubTaskHasFailed?: boolean;
}

/** 图片任务输入参数 */
declare interface ImageTaskInput {
  /** 图片编码配置。 */
  EncodeConfig?: ImageEncodeConfig | null;
  /** 图片增强配置。 */
  EnhanceConfig?: ImageEnhanceConfig | null;
  /** 图片擦除配置。 */
  EraseConfig?: ImageEraseConfig | null;
  /** 盲水印配置。 */
  BlindWatermarkConfig?: BlindWatermarkConfig | null;
  /** 美颜配置。 */
  BeautyConfig?: BeautyConfig;
  /** 图片基础转换能力。 */
  TransformConfig?: ImageTransformConfig;
  /** Ai 换装配置。 */
  AiTryOnConfig?: AiTryOnConfig;
  /** Ai套图配置。 */
  AiPosterSuiteConfig?: AiPosterSuiteConfig;
  /** 生图任务配置 */
  CreateImageConfig?: CreateImageConfig;
  /** Ai抠图配置 */
  AiCutoutConfig?: AiCutoutConfig;
  /** Ai扩图配置 */
  AiExpansionConfig?: AiExpansionConfig;
  /** Ai分镜拆解配置 */
  AiStoryboardConfig?: AiStoryboardConfig;
  /** 图片理解配置 */
  UnderstandImageConfig?: UnderstandImageConfig;
  /** 图片质量评估配置 */
  ImageQualityConfig?: ImageQualityConfig;
  /** 图层融合配置。 */
  AiComposeConfig?: AiComposeConfig;
  /** 图层分离配置。 */
  AiDecomposeConfig?: AiDecomposeConfig;
}

/** 图片基础转换能力 */
declare interface ImageTransformConfig {
  /** 图片缩放配置。 */
  ImageResize?: ImageResizeConfig | null;
}

/** 图片水印模板输入参数 */
declare interface ImageWatermarkInput {
  /** 水印图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。支持 jpeg、png 图片格式。 */
  ImageContent: string;
  /** 水印的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。取值范围为[8, 4096]。当宽高都不填或者为0时，默认为 10%。 */
  Width?: string;
  /** 水印的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。取值范围为0或[8, 4096]。默认值：0px，表示 Height 按照原始水印图片的宽高比缩放。 */
  Height?: string;
  /** 水印重复类型。使用场景：水印为动态图像。取值范围：once：动态水印播放完后，不再出现；repeat_last_frame：水印播放完后，停留在最后一帧；repeat：水印循环播放，直到视频结束（默认值）。 */
  RepeatType?: string;
}

/** 图片水印模板输入参数 */
declare interface ImageWatermarkInputForUpdate {
  /** 水印图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。支持 jpeg、png 图片格式。 */
  ImageContent?: string;
  /** 水印的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。取值范围为[8, 4096]。 */
  Width?: string;
  /** 水印的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。取值范围为0或[8, 4096]。 */
  Height?: string;
  /** 水印重复类型。使用场景：水印为动态图像。取值范围：once：动态水印播放完后，不再出现；repeat_last_frame：水印播放完后，停留在最后一帧；repeat：水印循环播放，直到视频结束。 */
  RepeatType?: string;
}

/** 图片水印模板 */
declare interface ImageWatermarkTemplate {
  /** 水印图片地址。 */
  ImageUrl?: string;
  /** 水印的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。 */
  Width?: string;
  /** 水印的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；0px：表示 Height 按照 Width 对视频宽度的比例缩放。 */
  Height?: string;
  /** 水印重复类型。使用场景：水印为动态图像。取值范围：once：动态水印播放完后，不再出现；repeat_last_frame：水印播放完后，停留在最后一帧；repeat：水印循环播放，直到视频结束。 */
  RepeatType?: string;
}

/** 输入地址信息。 */
declare interface InputAddress {
  /** 输入地址的IP。 */
  Ip: string;
  /** 输入地址的端口。 */
  Port: number;
}

/** LLM 大模型检测发现的单条问题 */
declare interface LLMDetectionIssue {
  /** 问题分类标签。 */
  Tag?: string;
  /** 问题描述。 */
  Description?: string;
  /** 该问题的质量得分，范围 [0, 100]。 */
  Score?: number;
  /** 该问题的判断置信度，范围 [0, 100]。 */
  Confidence?: number;
  /** 问题起始时间（毫秒）。 */
  StartTimeMs?: number;
  /** 问题结束时间（毫秒） */
  EndTimeMs?: number;
  /** 附加数据（JSON 格式），如严重程度等补充信息。 */
  ExtraData?: string;
}

/** LLM 大模型检测结果报告 */
declare interface LLMDetectionReport {
  /** 检测结果数量。 */
  ResultCount?: number;
  /** 各检测项结果列表。 */
  ResultSet?: LLMDetectionResultItem[];
}

/** LLM 大模型单个检测项的聚合结果 */
declare interface LLMDetectionResultItem {
  /** 检测分类。枚举值：AIGCQualityCharacteristics： AIGC 质量特征 */
  Category?: string;
  /** 检测分组。枚举值：AIGCAuthenticity： AIGC 真实性，包括人体合理性、物理合理性、跨帧一致性等AIGCTechQuality： AIGC 技术质量，包括画幅、黑边、强行竖屏等 */
  Group?: string;
  /** 检测类型名称。枚举值：BodyPoseCheck： 人体姿态合理性，属于 AIGCAuthenticityBodyDetailCheck： 人体细节合理性，包括手指数、五官对称等，属于 AIGCAuthenticityPhysicRulesCheck： 物理规律合理性，包括透视、光影、重力等，属于 AIGCAuthenticityObjectConsistencyCheck： 跨帧物体一致性，属于 AIGCAuthenticityFormatCheck： 画幅、黑边、强行竖屏等格式问题，属于 AIGCTechQuality */
  Type?: string;
  /** 整体质量得分，范围 [0, 100]，越高越好。 */
  Score?: number;
  /** 判断置信度，范围 [0, 100]，越高表示越确定。 */
  Confidence?: number;
  /** 检测发现的问题列表，无问题时为空。 */
  IssueSet?: LLMDetectionIssue[];
}

/** 线性组装频道信息。 */
declare interface LinearAssemblyChannelInfo {
  /** 线性组装频道名称。 */
  Name?: string;
  /** 定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排。 */
  Tier?: string;
  /** 频道中的source切换的模式，分Linear线性和Loop循环，直播只支持Linear。 */
  PlaybackMode?: string;
  /** 时移配置，vod有效。 */
  TimeShiftConf?: TimeShiftInfo;
  /** 垫片配置。 */
  SlateConf?: SlateInfo;
  /** output信息。 */
  Outputs?: OutputInfo[];
  /** 该channel绑定的program列表。 */
  AttachedPrograms?: string[];
  /** program信息。 */
  ProgramSchedules?: ProgramScheduleInfo[];
  /** Id。 */
  Id?: string;
  /** Region。 */
  Region?: string;
  /** State。 */
  State?: string;
  /** 时移开启开关。 */
  TimeShiftEnable?: boolean;
  /** channel创建时间，unix秒时间戳。 */
  CreateTime?: number;
}

/** 频道线性组装program信息。 */
declare interface LinearAssemblyProgramInfo {
  /** program名称。 */
  Name?: string;
  /** 编排的目标source的类型，分直播和点播。 */
  SourceType?: string;
  /** 关联的source location id。 */
  SourceLocationId?: string;
  /** SourceId，唯一标识一个source。 */
  SourceId?: string;
  /** 关联的直播or点播，source名称，location下全局唯一。 */
  SourceName?: string;
  /** 绑定的channel。 */
  AttachedChannel?: string;
  /** 播放配置。 */
  PlaybackConf?: PlaybackInfo;
  /** AdBreaks。 */
  AdBreaks?: AdBreakInfo[];
  /** Id。 */
  Id?: string;
  /** Region。 */
  Region?: string;
  /** SourceLocation名称。 */
  SourceLocationName?: string;
  /** VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持 */
  VodAcquisitionMethod?: string;
}

/** 直播编排子任务输出 */
declare interface LiveActivityResItem {
  /** 直播录制任务输出 */
  LiveRecordTask?: LiveScheduleLiveRecordTaskResult | null;
  /** 媒体质检任务输出 */
  LiveQualityControlTask?: ScheduleQualityControlTaskResult | null;
}

/** 直播编排任务输出 */
declare interface LiveActivityResult {
  /** 原子任务类型。LiveRecord：直播录制。AiQualityControl：媒体质检。 */
  ActivityType?: string;
  /** 原子任务输出。 */
  LiveActivityResItem?: LiveActivityResItem | null;
}

/** 直播摘要结果信息。 */
declare interface LiveAiAnalysisDescriptionItem {
  /** 分段结果。 */
  Paragraphs?: LiveAiParagraphInfo[] | null;
}

/** 分段信息。 */
declare interface LiveAiParagraphInfo {
  /** 分段摘要 */
  Summary?: string;
  /** 分段标题 */
  Title?: string;
  /** 分段关键词 */
  Keywords?: string[];
  /** 分段起始时间点，秒 */
  StartTimeOffset?: number;
  /** 分段结束时间点，秒 */
  EndTimeOffset?: number;
  /** 直播切片对应直播起始时间点，采用 ISO 日期格式。 */
  BeginTime?: string;
  /** 直播切片对应直播结束时间点，采用 ISO 日期格式。 */
  EndTime?: string;
}

/** 直播录制输出文件信息 */
declare interface LiveRecordFile {
  /** 直播录制文件地址 */
  Url?: string | null;
  /** 直播录制文件大小 */
  Size?: number | null;
  /** 直播录制文件时长 */
  Duration?: number | null;
  /** 直播录制文件开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  StartTime?: string | null;
  /** 直播录制文件结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  EndTime?: string | null;
}

/** 直播录制结果 */
declare interface LiveRecordResult {
  /** 直播录制文件的目标存储。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 直播录制文件列表 */
  FileList?: LiveRecordFile[] | null;
}

/** 直播录制任务输入参数类型 */
declare interface LiveRecordTaskInput {
  /** 直播录制模板 ID。 */
  Definition: number;
  /** 直播录制后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 直播录制后文件的输出路径。 */
  OutputObjectPath?: string | null;
}

/** 直播录制模板详情 */
declare interface LiveRecordTemplate {
  /** 录制模板唯一标识。 */
  Definition?: number;
  /** HLS 配置参数 */
  HLSConfigure?: HLSConfigureInfo;
  /** MP4配置参数 */
  MP4Configure?: MP4ConfigureInfo;
  /** 录制模板名称。 */
  Name?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 模板类型，取值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
  /** 录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。 */
  RecordType?: string;
}

/** 直播编排直播录制任务结果类型 */
declare interface LiveScheduleLiveRecordTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string | null;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number | null;
  /** 错误信息。 */
  Message?: string | null;
  /** 直播录制任务的输入。 */
  Input?: LiveRecordTaskInput | null;
  /** 直播录制任务的输出。 */
  Output?: LiveRecordResult | null;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string | null;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string | null;
}

/** 直播编排任务信息 */
declare interface LiveScheduleTask {
  /** 直播编排任务 ID。 */
  TaskId?: string;
  /** 任务流状态，取值：PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。 */
  ErrCode?: number;
  /** 源异常时返回对应异常Message，否则请使用各个具体任务的 Message。 */
  Message?: string;
  /** 直播流 URL。 */
  Url?: string;
  /** 直播编排任务输出。 */
  LiveActivityResultSet?: LiveActivityResult[] | null;
}

/** 直播智能字幕结果 */
declare interface LiveSmartSubtitleResult {
  /** 识别文本。 */
  Text?: string;
  /** 翻译片段起始的 PTS 时间，单位：秒。 */
  StartPTSTime?: number;
  /** 翻译片段终止的 PTS 时间，单位：秒。 */
  EndPTSTime?: number;
  /** 翻译文本。 */
  Trans?: string;
  /** 翻译开始UTC时间。 */
  StartTime?: string | null;
  /** 翻译结束UTC时间。 */
  EndTime?: string | null;
  /** 稳态标记。 */
  SteadyState?: boolean | null;
  /** websocket与trtc实时翻译的UserId */
  UserId?: string | null;
}

/** 直播智能字幕输入结构体 */
declare interface LiveSmartSubtitlesTaskInput {
  /** 智能字幕模板 ID 。 */
  Definition?: number;
  /** 用户扩展字段，一般场景不用填。 */
  UserExtPara?: string;
}

/** 直播流分析结果 */
declare interface LiveStreamAiAnalysisResultInfo {
  /** 直播分析子任务结果，支持：直播拆条直播高光集锦直播摘要 */
  ResultSet?: LiveStreamAiAnalysisResultItem[] | null;
}

/** 直播流 AI 分析结果 */
declare interface LiveStreamAiAnalysisResultItem {
  /** 结果的类型，取值范围：SegmentRecognition：拆条。Highlight ：集锦。 Description：摘要。 */
  Type?: string;
  /** 拆条结果，当 Type 为SegmentRecognition 时有效。 */
  SegmentResultSet?: SegmentRecognitionItem[] | null;
  /** 集锦结果，当Type 为 Highlight 时有效。 */
  HighlightResultSet?: MediaAiAnalysisHighlightItem[] | null;
  /** 摘要结果，当Type 为 Description 时有效。 */
  DescriptionResult?: LiveAiAnalysisDescriptionItem;
}

/** 直播流媒体质检结果 */
declare interface LiveStreamAiQualityControlResultInfo {
  /** 内容质检结果列表。 */
  QualityControlResults?: QualityControlResult[] | null;
  /** 格式诊断结果列表。 */
  DiagnoseResults?: DiagnoseResult[] | null;
  /** 内容质检结果列表。 */
  QualityControlResultSet?: QualityControlResult[] | null;
  /** 格式诊断结果列表。 */
  DiagnoseResultSet?: DiagnoseResult[] | null;
}

/** 直播流 AI 识别结果 */
declare interface LiveStreamAiRecognitionResultInfo {
  /** 内容识别结果列表。 */
  ResultSet: LiveStreamAiRecognitionResultItem[];
}

/** 直播流 AI 识别结果 */
declare interface LiveStreamAiRecognitionResultItem {
  /** 结果的类型，取值范围：FaceRecognition：人脸识别，AsrWordsRecognition：语音关键词识别，OcrWordsRecognition：文本关键词识别，AsrFullTextRecognition：语音全文识别，OcrFullTextRecognition：文本全文识别。TransTextRecognition：语音翻译。ObjectRecognition：目标检测。TagRecognition：精彩打点。 */
  Type?: string;
  /** 人脸识别结果，当 Type 为FaceRecognition 时有效。 */
  FaceRecognitionResultSet?: LiveStreamFaceRecognitionResult[];
  /** 语音关键词识别结果，当 Type 为AsrWordsRecognition 时有效。 */
  AsrWordsRecognitionResultSet?: LiveStreamAsrWordsRecognitionResult[];
  /** 文本关键词识别结果，当 Type 为OcrWordsRecognition 时有效。 */
  OcrWordsRecognitionResultSet?: LiveStreamOcrWordsRecognitionResult[];
  /** 语音全文识别结果，当 Type 为AsrFullTextRecognition 时有效。 */
  AsrFullTextRecognitionResultSet?: LiveStreamAsrFullTextRecognitionResult[];
  /** 文本全文识别结果，当 Type 为OcrFullTextRecognition 时有效。 */
  OcrFullTextRecognitionResultSet?: LiveStreamOcrFullTextRecognitionResult[];
  /** 翻译结果，当Type 为 TransTextRecognition 时有效。 */
  TransTextRecognitionResultSet?: LiveStreamTransTextRecognitionResult[];
  /** 目标检测结果，当Type为 ObjectRecognition 时有效。 */
  ObjectRecognitionResultSet?: LiveStreamObjectRecognitionResult[];
  /** 打点结果，当Type 为 TagRecognition 时有效。 */
  TagRecognitionResultSet?: LiveStreamTagRecognitionResult[] | null;
}

/** 直播 AI 内容审核图片敏感结果 */
declare interface LiveStreamAiReviewImagePoliticalResult {
  /** 嫌疑片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 嫌疑片段结束的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 嫌疑片段敏感分数。 */
  Confidence?: number;
  /** 嫌疑片段鉴黄结果建议，取值范围：passreviewblock */
  Suggestion?: string;
  /** 视频敏感结果标签，取值范围：politician：敏感人物。violation_photo：违规图标。 */
  Label?: string;
  /** 敏感人物、违规图标名字。 */
  Name?: string;
  /** 敏感人物、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。 */
  AreaCoordSet?: number[];
  /** 嫌疑图片 URL （图片不会永久存储，到达PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 直播 AI 内容审核图片鉴黄结果 */
declare interface LiveStreamAiReviewImagePornResult {
  /** 嫌疑片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 嫌疑片段结束的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 嫌疑片段涉黄分数。 */
  Confidence?: number;
  /** 嫌疑片段鉴黄结果建议，取值范围：passreviewblock */
  Suggestion?: string;
  /** 视频鉴黄结果标签，取值范围：porn：色情。sexy：性感。vulgar：低俗。intimacy：亲密行为。 */
  Label?: string;
  /** 嫌疑图片 URL （图片不会永久存储，到达PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 直播 AI 内容审核图片涉敏结果 */
declare interface LiveStreamAiReviewImageTerrorismResult {
  /** 嫌疑片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 嫌疑片段结束的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 嫌疑片段涉敏分数。 */
  Confidence?: number;
  /** 嫌疑片段涉敏结果建议，取值范围：passreviewblock */
  Suggestion?: string;
  /** 视频涉敏结果标签，取值范围：guns：武器枪支。crowd：人群聚集。police：警察部队。bloody：血腥画面。banners：涉敏旗帜。militant：武装分子。explosion：爆炸火灾。terrorists：涉敏人物。 */
  Label?: string;
  /** 嫌疑图片 URL （图片不会永久存储，到达PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 直播流 AI 审核结果 */
declare interface LiveStreamAiReviewResultInfo {
  /** 内容审核结果列表。 */
  ResultSet: LiveStreamAiReviewResultItem[];
}

/** 直播流 AI 审核结果 */
declare interface LiveStreamAiReviewResultItem {
  /** 审核结果的类型，可以取的值有：ImagePorn：图片鉴黄ImageTerrorism：图片涉敏ImagePolitical：图片涉敏VoicePorn：声音违规 */
  Type?: string;
  /** 图片鉴黄的结果，当 Type 为 ImagePorn 时有效。 */
  ImagePornResultSet?: LiveStreamAiReviewImagePornResult[];
  /** 图片涉敏的结果，当 Type 为 ImageTerrorism 时有效。 */
  ImageTerrorismResultSet?: LiveStreamAiReviewImageTerrorismResult[];
  /** 图片涉敏的结果，当 Type 为 ImagePolitical 时有效。 */
  ImagePoliticalResultSet?: LiveStreamAiReviewImagePoliticalResult[];
  /** 声音违规的结果，当 Type 为 VoicePorn 时有效。 */
  VoicePornResultSet?: LiveStreamAiReviewVoicePornResult[];
}

/** 直播 AI 内容审核声音鉴黄结果 */
declare interface LiveStreamAiReviewVoicePornResult {
  /** 嫌疑片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 嫌疑片段结束的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 嫌疑片段涉黄分数。 */
  Confidence?: number;
  /** 嫌疑片段鉴黄结果建议，取值范围：passreviewblock */
  Suggestion?: string;
  /** 视频鉴黄结果标签，取值范围：sexual_moan：呻吟。 */
  Label?: string;
}

/** 直播智能字幕结果 */
declare interface LiveStreamAiSmartSubtitleResultInfo {
  /** 直播智能字幕任务结果列表。 */
  SmartSubtitleResult?: LiveSmartSubtitleResult[];
}

/** 直播识别 Asr 全文识别 */
declare interface LiveStreamAsrFullTextRecognitionResult {
  /** 识别文本。 */
  Text?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别开始UTC时间。 */
  StartTime?: string | null;
  /** 识别结束UTC时间。 */
  EndTime?: string | null;
  /** 稳态标记。 */
  SteadyState?: boolean | null;
  /** websocket与trtc识别结果的UserId */
  UserId?: string | null;
}

/** 直播 AI Asr 单词识别结果 */
declare interface LiveStreamAsrWordsRecognitionResult {
  /** 语音关键词。 */
  Word?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
}

/** 直播 AI 人脸识别结果 */
declare interface LiveStreamFaceRecognitionResult {
  /** 人物唯一标识 ID。 */
  Id?: string;
  /** 人物名称。 */
  Name?: string;
  /** 人物库类型，表示识别出的人物来自哪个人物库：Default：默认人物库；UserDefine：用户自定义人物库。 */
  Type?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
}

/** 直播 AI 物体识别结果 */
declare interface LiveStreamObjectRecognitionResult {
  /** 识别的物体名称。 */
  Name?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsOffset?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsOffset?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
  /** 截图链接。 */
  Url?: string | null;
}

/** 直播识别 Ocr 全文识别 */
declare interface LiveStreamOcrFullTextRecognitionResult {
  /** 语音文本。 */
  Text?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoordSet?: number[];
}

/** 直播 AI Ocr 单词识别结果 */
declare interface LiveStreamOcrWordsRecognitionResult {
  /** 文本关键词。 */
  Word?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。 */
  AreaCoords?: number[];
}

/** 直播流处理错误信息 */
declare interface LiveStreamProcessErrorInfo {
  /** 错误码：0表示没有错误；非0表示错误，请参考 Message 错误信息。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
}

/** 直播处理任务信息 */
declare interface LiveStreamProcessTask {
  /** 媒体处理任务 ID。 */
  TaskId: string;
  /** 任务流状态，取值：PROCESSING：处理中；FINISH：已完成。 */
  Status: string;
  /** 错误码，0 表示成功，其他值表示失败。 */
  ErrCode: number;
  /** 错误信息。 */
  Message: string;
  /** 直播流 URL。 */
  Url: string;
}

/** 直播流录制结果 */
declare interface LiveStreamRecordResultInfo {
  /** 录制是否结束。0：录制未结束，返回单个文件结果1：录制结束，返回所有录制文件结果 */
  RecordOver?: number | null;
  /** 文件列表 */
  FileResults?: LiveRecordFile[] | null;
}

/** 直播 AI 打点识别结果 */
declare interface LiveStreamTagRecognitionResult {
  /** 打点事件。 */
  Id?: string;
  /** 识别片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 识别片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
}

/** 任务处理的事件通知配置。 */
declare interface LiveStreamTaskNotifyConfig {
  /** 通知类型：TDMQ-CMQ：消息队列"URL"： 指定URL时HTTP回调推送到 NotifyUrl 指定的地址，回调协议http+json，包体内容同[解析直播事件通知接口](https://cloud.tencent.com/document/product/862/39229) 的输出参数 注：不填或为空时不发送回调，如需回调需填写对应类型值。 */
  NotifyType?: string;
  /** HTTP回调地址，NotifyType为URL时必填。 */
  NotifyUrl?: string;
  /** 有 Queue 和 Topic 两种模型。 */
  CmqModel?: string;
  /** TDMQ-CMQ 的园区，如 sh，bj 等。 */
  CmqRegion?: string;
  /** 当模型为 Queue 时有效，表示接收事件通知的 TDMQ-CMQ 的队列名。 */
  QueueName?: string;
  /** 当模型为 Topic 时有效，表示接收事件通知的 TDMQ-CMQ 的主题名。 */
  TopicName?: string;
  /** 用于生成回调签名的 Key。 */
  NotifyKey?: string | null;
}

/** 直播实时翻译结果 */
declare interface LiveStreamTransTextRecognitionResult {
  /** 识别文本。 */
  Text?: string;
  /** 翻译片段起始的 PTS 时间，单位：秒。 */
  StartPtsTime?: number;
  /** 翻译片段终止的 PTS 时间，单位：秒。 */
  EndPtsTime?: number;
  /** 翻译片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 翻译文本。 */
  Trans?: string;
  /** 翻译开始UTC时间。 */
  StartTime?: string | null;
  /** 翻译结束UTC时间。 */
  EndTime?: string | null;
  /** 稳态标记。 */
  SteadyState?: boolean | null;
  /** websocket与trtc实时翻译的UserId */
  UserId?: string | null;
}

/** 低光照增强配置 */
declare interface LowLightEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：normal默认值：normal。 */
  Type?: string | null;
}

/** MP4配置参数 */
declare interface MP4ConfigureInfo {
  /** 录制周期，单位：秒，取值范围 10 分钟到720分钟。默认值：60分钟（3600秒）。 */
  Interval?: number;
}

/** 线性组装频道配置。 */
declare interface ManifestInfo {
  /** 单位秒。 */
  Windows?: number;
  /** 打到output广告标签的格式，可选Date Range、Enhanced SCTE-35和Standard SCTE-35。 */
  AdMarkupType?: string;
}

/** 智能分类结果 */
declare interface MediaAiAnalysisClassificationItem {
  /** 智能分类的类别名称。 */
  Classification?: string;
  /** 智能分类的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
}

/** 智能封面信息 */
declare interface MediaAiAnalysisCoverItem {
  /** 智能封面存储路径。 */
  CoverPath?: string;
  /** 智能封面的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
}

/** 智能描述信息 */
declare interface MediaAiAnalysisDescriptionItem {
  /** 智能描述。 */
  Description?: string;
  /** 智能描述的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
  /** 智能描述标题 */
  Title?: string;
  /** 智能描述关键词 */
  Keywords?: string[];
  /** 分段结果。 */
  Paragraphs?: AiParagraphInfo[] | null;
  /** 摘要思维导图地址 */
  MindMapUrl?: string | null;
  /** 摘要思维导图路径。 */
  MindMapPath?: string;
  /** 视频字幕文件路径。 */
  SubtitlePath?: string;
  /** 摘要文件存储位置。 */
  OutputStorage?: TaskOutputStorage;
}

/** 智能按帧标签结果信息 */
declare interface MediaAiAnalysisFrameTagItem {
  /** 按帧标签名称。 */
  Tag?: string;
  /** 按帧标签名称的分类列表，CategorySet.N 表示第 N+1级分类。比如 Tag 为“塔楼”时，CategorySet 包含两个元素：CategorySet.0 为“场景”，CategorySet.1为 “建筑”，表示按帧标签为“塔楼”，且第1级分类是“场景”，第2级分类是“建筑”。 */
  CategorySet?: string[];
  /** 按帧标签的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
}

/** 按帧标签片段列表 */
declare interface MediaAiAnalysisFrameTagSegmentItem {
  /** 按帧标签起始的偏移时间。 */
  StartTimeOffset?: number;
  /** 按帧标签结束的偏移时间。 */
  EndTimeOffset?: number;
  /** 时间片段内的标签列表。 */
  TagSet?: MediaAiAnalysisFrameTagItem[];
}

/** 智能精彩片段信息 */
declare interface MediaAiAnalysisHighlightItem {
  /** 智能精彩集锦地址。 */
  HighlightPath?: string;
  /** 智能精彩集锦封面地址。 */
  CovImgPath?: string;
  /** 智能精彩集锦的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
  /** 智能精彩集锦持续时间。 */
  Duration?: number;
  /** 智能精彩集锦子片段列表。 */
  SegmentSet?: HighlightSegmentItem[];
  /** 智能精彩集锦地址。 */
  HighlightUrl?: string | null;
  /** 智能精彩集锦封面地址。 */
  CovImgUrl?: string | null;
}

/** 智能标签结果信息 */
declare interface MediaAiAnalysisTagItem {
  /** 标签名称。 */
  Tag?: string;
  /** 标签的可信度，取值范围是 0 到 100。 */
  Confidence?: number;
  /** 根据不同类型决定 */
  SpecialInfo?: string;
}

/** 视频转动图结果信息 */
declare interface MediaAnimatedGraphicsItem {
  /** 转动图文件的存储位置。 */
  Storage?: TaskOutputStorage;
  /** 转动图的文件路径。 */
  Path?: string;
  /** 转动图模板 ID，参见[转动图参数模板](https://cloud.tencent.com/document/product/862/77168))。 */
  Definition?: number;
  /** 动图格式，如 gif。 */
  Container?: string;
  /** 动图的高度，单位：px。 */
  Height?: number;
  /** 动图的宽度，单位：px。 */
  Width?: number;
  /** 动图码率，单位：bps。 */
  Bitrate?: number;
  /** 动图大小，单位：字节。 */
  Size?: number;
  /** 动图的md5值。 */
  Md5?: string;
  /** 动图在视频中的起始时间偏移，单位：秒。 */
  StartTimeOffset?: number;
  /** 动图在视频中的结束时间偏移，单位：秒。 */
  EndTimeOffset?: number;
}

/** 点播文件音频流信息 */
declare interface MediaAudioStreamItem {
  /** 音频流的码率，单位：bps。 */
  Bitrate?: number;
  /** 音频流的采样率，单位：hz。 */
  SamplingRate?: number;
  /** 音频流的编码格式，例如 aac。 */
  Codec?: string;
  /** 音频声道数，例如 2。 */
  Channel?: number | null;
  /** 音频Codecs。 */
  Codecs?: string | null;
  /** 音频响度。 */
  Loudness?: number | null;
}

/** 内容审核 Asr 文字审核嫌疑片段 */
declare interface MediaContentReviewAsrTextSegmentItem {
  /** 嫌疑片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 嫌疑片段结束的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 嫌疑片段置信度。 */
  Confidence?: number;
  /** 嫌疑片段审核结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 嫌疑关键词列表。 */
  KeywordSet?: string[];
}

/** 内容审核 Ocr 文字审核嫌疑片段 */
declare interface MediaContentReviewOcrTextSegmentItem {
  /** 嫌疑片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 嫌疑片段结束的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 嫌疑片段置信度。 */
  Confidence?: number;
  /** 嫌疑片段审核结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 嫌疑关键词列表。 */
  KeywordSet?: string[];
  /** 嫌疑文字出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。 */
  AreaCoordSet?: number[];
  /** 嫌疑图片 URL （图片不会永久存储，到达PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 内容审核涉敏嫌疑片段 */
declare interface MediaContentReviewPoliticalSegmentItem {
  /** 嫌疑片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 嫌疑片段结束的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 嫌疑片段涉敏分数。 */
  Confidence?: number;
  /** 嫌疑片段涉敏结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 涉敏人物、违规图标名字。 */
  Name?: string;
  /** 嫌疑片段涉敏结果标签。内容审核模板[画面涉敏任务控制参数](https://cloud.tencent.com/document/api/862/37615)里 LabelSet 参数与此参数取值范围的对应关系：violation_photo：violation_photo：违规图标。politician：nation_politician：国家领导人；province_politician: 省部级领导人；bureau_politician：厅局级领导人；county_politician：县处级领导人；rural_politician：乡科级领导人；sensitive_politician：涉敏人物；foreign_politician：国外领导人。entertainment：sensitive_entertainment：敏感娱乐人物。sport：sensitive_sport：敏感体育人物。entrepreneur：sensitive_entrepreneur：敏感商业人物。scholar：sensitive_scholar：敏感教育学者。celebrity：sensitive_celebrity：敏感知名人物；historical_celebrity：历史知名人物。military：sensitive_military：敏感军事人物。 */
  Label?: string;
  /** 嫌疑图片 URL （图片不会永久存储，到达 PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 涉敏人物、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。 */
  AreaCoordSet?: number[];
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 内容审核涉黄/涉敏嫌疑片段 */
declare interface MediaContentReviewSegmentItem {
  /** 嫌疑片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 嫌疑片段结束的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 嫌疑片段涉黄分数。 */
  Confidence?: number;
  /** 嫌疑片段鉴黄结果标签。 */
  Label?: string;
  /** 嫌疑片段鉴黄结果建议，取值范围：pass。review。block。 */
  Suggestion?: string;
  /** 嫌疑图片 URL （图片不会永久存储，到达 PicUrlExpireTime 时间点后图片将被删除）。 */
  Url?: string;
  /** 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  PicUrlExpireTime?: string;
}

/** 雪碧图信息 */
declare interface MediaImageSpriteItem {
  /** 雪碧图规格，参见[雪碧图参数模板](https://cloud.tencent.com/document/product/266/33480)。 */
  Definition?: number;
  /** 雪碧图小图的高度。 */
  Height?: number;
  /** 雪碧图小图的宽度。 */
  Width?: number;
  /** 每一张雪碧图大图里小图的数量。 */
  TotalCount?: number;
  /** 每一张雪碧图大图的路径。 */
  ImagePathSet?: string[];
  /** 雪碧图子图位置与时间关系的 WebVtt 文件路径。WebVtt 文件表明了各个雪碧图小图对应的时间点，以及在雪碧大图里的坐标位置，一般被播放器用于实现预览。 */
  WebVttPath?: string;
  /** 雪碧图文件的存储位置。 */
  Storage?: TaskOutputStorage;
}

/** 媒体处理的输入对象信息。 */
declare interface MediaInputInfo {
  /** 输入来源对象的类型，支持： COS：COS源 URL：URL源 AWS-S3：AWS 源，目前只支持转码任务 VOD：点播专业版 */
  Type: string;
  /** 当 Type 为 COS 时有效，则该项为必填，表示媒体处理 COS 对象信息。 */
  CosInputInfo?: CosInputInfo;
  /** 当 Type 为 URL 时有效，则该项为必填，表示媒体处理 URL 对象信息。 */
  UrlInputInfo?: UrlInputInfo | null;
  /** 当 Type 为 AWS-S3 时有效，则该项为必填，表示媒体处理 AWS S3 对象信息。 */
  S3InputInfo?: S3InputInfo | null;
  /** 当 Type 为 VOD 时有效，则该项为必填，表示媒体处理 点播专业版 对象信息。 */
  VODInputInfo?: VODInputInfo | null;
}

/** 点播媒体文件元信息 */
declare interface MediaMetaData {
  /** 上传的媒体文件大小（视频为 HLS 时，大小是 m3u8 和 ts 文件大小的总和），单位：字节。 */
  Size?: number;
  /** 容器类型，例如 m4a，mp4 等。 */
  Container?: string;
  /** 视频流码率平均值与音频流码率平均值之和，单位：bps。 */
  Bitrate?: number;
  /** 视频流高度的最大值，单位：px。 */
  Height?: number;
  /** 视频流宽度的最大值，单位：px。 */
  Width?: number;
  /** 视频时长，单位：秒。 */
  Duration?: number;
  /** 视频拍摄时的选择角度，单位：度。 */
  Rotate?: number;
  /** 视频流信息。 */
  VideoStreamSet?: MediaVideoStreamItem[];
  /** 音频流信息。 */
  AudioStreamSet?: MediaAudioStreamItem[];
  /** 视频时长，单位：秒。 */
  VideoDuration?: number;
  /** 音频时长，单位：秒。 */
  AudioDuration?: number;
}

/** 对视频转自适应码流任务结果类型 */
declare interface MediaProcessTaskAdaptiveDynamicStreamingResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode: number;
  /** 错误信息。 */
  Message: string;
  /** 对视频转自适应码流任务的输入。 */
  Input: AdaptiveDynamicStreamingTaskInput;
  /** 对视频转自适应码流任务的输出。 */
  Output: AdaptiveDynamicStreamingInfoItem | null;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string | null;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string | null;
}

/** 转动图任务结果类型 */
declare interface MediaProcessTaskAnimatedGraphicResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 转动图任务的输入。 */
  Input?: AnimatedGraphicTaskInput;
  /** 转动图任务的输出。 */
  Output?: MediaAnimatedGraphicsItem | null;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string | null;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string | null;
}

/** 对视频截雪碧图任务结果类型 */
declare interface MediaProcessTaskImageSpriteResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 对视频截雪碧图任务的输入。 */
  Input?: ImageSpriteTaskInput;
  /** 对视频截雪碧图任务的输出。 */
  Output?: MediaImageSpriteItem | null;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 媒体处理任务类型 */
declare interface MediaProcessTaskInput {
  /** 视频转码任务列表。 */
  TranscodeTaskSet?: TranscodeTaskInput[];
  /** 视频转动图任务列表。 */
  AnimatedGraphicTaskSet?: AnimatedGraphicTaskInput[];
  /** 对视频按时间点截图任务列表。 */
  SnapshotByTimeOffsetTaskSet?: SnapshotByTimeOffsetTaskInput[];
  /** 对视频采样截图任务列表。 */
  SampleSnapshotTaskSet?: SampleSnapshotTaskInput[];
  /** 对视频截雪碧图任务列表。 */
  ImageSpriteTaskSet?: ImageSpriteTaskInput[];
  /** 转自适应码流任务列表。 */
  AdaptiveDynamicStreamingTaskSet?: AdaptiveDynamicStreamingTaskInput[];
}

/** 任务查询结果类型 */
declare interface MediaProcessTaskResult {
  /** 任务的类型，可以取的值有：Transcode：转码AnimatedGraphics：转动图SnapshotByTimeOffset：时间点截图SampleSnapshot：采样截图ImageSprites：雪碧图CoverBySnapshot：截图做封面AdaptiveDynamicStreaming：自适应码流 */
  Type?: string;
  /** 视频转码任务的查询结果，当任务类型为 Transcode 时有效。 */
  TranscodeTask?: MediaProcessTaskTranscodeResult | null;
  /** 视频转动图任务的查询结果，当任务类型为 AnimatedGraphics 时有效。 */
  AnimatedGraphicTask?: MediaProcessTaskAnimatedGraphicResult | null;
  /** 对视频按时间点截图任务的查询结果，当任务类型为 SnapshotByTimeOffset 时有效。 */
  SnapshotByTimeOffsetTask?: MediaProcessTaskSnapshotByTimeOffsetResult | null;
  /** 对视频采样截图任务的查询结果，当任务类型为 SampleSnapshot 时有效。 */
  SampleSnapshotTask?: MediaProcessTaskSampleSnapshotResult | null;
  /** 对视频截雪碧图任务的查询结果，当任务类型为 ImageSprite 时有效。 */
  ImageSpriteTask?: MediaProcessTaskImageSpriteResult | null;
  /** 转自适应码流任务查询结果，当任务类型为 AdaptiveDynamicStreaming 时有效。 */
  AdaptiveDynamicStreamingTask?: MediaProcessTaskAdaptiveDynamicStreamingResult | null;
}

/** 对视频做采样截图任务结果类型 */
declare interface MediaProcessTaskSampleSnapshotResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 对视频做采样截图任务输入。 */
  Input?: SampleSnapshotTaskInput;
  /** 对视频做采样截图任务输出。 */
  Output?: MediaSampleSnapshotItem | null;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 对视频按指定时间点截图任务结果类型 */
declare interface MediaProcessTaskSnapshotByTimeOffsetResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 对视频按指定时间点截图任务输入。 */
  Input?: SnapshotByTimeOffsetTaskInput;
  /** 对视频按指定时间点截图任务输出。 */
  Output?: MediaSnapshotByTimeOffsetItem | null;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 转码任务结果类型 */
declare interface MediaProcessTaskTranscodeResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 转码任务的输入。 */
  Input?: TranscodeTaskInput;
  /** 转码任务的输出。 */
  Output?: MediaTranscodeItem | null;
  /** 转码进度，取值范围 [0-100] */
  Progress?: number;
}

/** 采样截图信息 */
declare interface MediaSampleSnapshotItem {
  /** 采样截图规格 ID，参见采样截图参数模板。 */
  Definition?: number;
  /** 采样方式，取值范围：Percent：根据百分比间隔采样。Time：根据时间间隔采样。 */
  SampleType?: string;
  /** 采样间隔当 SampleType 为 Percent 时，该值表示多少百分比一张图。当 SampleType 为 Time 时，该值表示多少时间间隔一张图，单位秒， 第一张图均为视频首帧。 */
  Interval?: number;
  /** 截图后文件的存储位置。 */
  Storage?: TaskOutputStorage;
  /** 生成的截图 path 列表。 */
  ImagePathSet?: string[];
  /** 截图如果被打上了水印，被打水印的模板 ID 列表。 */
  WaterMarkDefinition?: number[];
}

/** 点播文件指定时间点截图信息 */
declare interface MediaSnapshotByTimeOffsetItem {
  /** 指定时间点截图规格，参见[指定时间点截图参数模板](https://cloud.tencent.com/document/product/266/33480)。 */
  Definition?: number;
  /** 同一规格的截图信息集合，每个元素代表一张截图。 */
  PicInfoSet?: MediaSnapshotByTimePicInfoItem[];
  /** 指定时间点截图文件的存储位置。 */
  Storage?: TaskOutputStorage;
}

/** 指定时间点截图信息 */
declare interface MediaSnapshotByTimePicInfoItem {
  /** 该张截图对应视频文件中的时间偏移，单位为秒。 */
  TimeOffset?: number;
  /** 该张截图的路径。 */
  Path?: string;
  /** 截图如果被打上了水印，被打水印的模板 ID 列表。 */
  WaterMarkDefinition?: number[];
}

/** 转码信息 */
declare interface MediaTranscodeItem {
  /** 转码后文件的目标存储。 */
  OutputStorage?: TaskOutputStorage;
  /** vod结果Fileld */
  FileId?: string;
  /** 转码后的视频文件路径。 */
  Path?: string;
  /** 转码规格 ID，参见转码参数模板。 */
  Definition?: number;
  /** 视频流码率平均值与音频流码率平均值之和， 单位：bps。 */
  Bitrate?: number;
  /** 视频流高度的最大值，单位：px。 */
  Height?: number;
  /** 视频流宽度的最大值，单位：px。 */
  Width?: number;
  /** 媒体文件总大小（视频为 HLS 时，大小是 m3u8 和 ts 文件大小的总和），单位：字节。 */
  Size?: number;
  /** 视频时长，单位：秒。 */
  Duration?: number;
  /** 容器类型，例如 m4a，mp4 等。 */
  Container?: string;
  /** 视频的 md5 值。 */
  Md5?: string;
  /** 音频流信息。 */
  AudioStreamSet?: MediaAudioStreamItem[];
  /** 视频流信息。 */
  VideoStreamSet?: MediaVideoStreamItem[];
  /** 视频转码使用增强项说明，增强项解释hdr：HDR配置wd_fps：插帧帧率配置video_super_resolution： 超分配置repair：综合增强配置denoise：视频降噪配置color_enhance：色彩增强配置scratch：去划痕配置artifact：去伪影（毛刺）配置sharp：细节增强配置low_light：低光照增强配置face_enhance：人脸增强配置 */
  CallBackExtInfo?: string | null;
  /** MediaTranscodeItem */
  Usage?: MediaUsageItem;
}

/** AIGC用量数据展示 */
declare interface MediaUsageItem {
  /** 输入图片数单位：个数 */
  InputImageCount?: number;
  /** 输入秒数单位：秒 */
  InputSeconds?: number;
  /** 输出秒数单位：秒 */
  OutputSeconds?: number;
  /** 总秒数单位：秒 */
  TotalSeconds?: number;
}

/** 点播文件视频流信息 */
declare interface MediaVideoStreamItem {
  /** 视频流的码率，单位：bps。 */
  Bitrate?: number;
  /** 视频流的高度，单位：px。 */
  Height?: number;
  /** 视频流的宽度，单位：px。 */
  Width?: number;
  /** 视频流的编码格式，例如 h264。 */
  Codec?: string;
  /** 帧率，单位：hz。 */
  Fps?: number;
  /** 色彩空间。 */
  ColorPrimaries?: string | null;
  /** 色彩空间。 */
  ColorSpace?: string | null;
  /** 色彩空间。 */
  ColorTransfer?: string | null;
  /** HDR类型。 */
  HdrType?: string | null;
  /** 视频Codecs。 */
  Codecs?: string | null;
  /** 视频时长。 */
  Duration?: number | null;
  /** 帧率分子部分 */
  FpsNumerator?: number | null;
  /** 帧率分母部分 */
  FpsDenominator?: number | null;
}

/** Metadata。 */
declare interface Metadata {
  /** Key。 */
  Key?: string;
  /** Value。 */
  Value?: string;
}

/** 单条候选回复。 */
declare interface ModelChatCompletionChoice {
  /** 候选回复在候选数组中的索引 */
  Index?: number;
  /** 结束原因 */
  FinishReason?: string;
  /** 模型回复消息体 */
  Message?: ModelChatResponseMessage;
}

/** 模型调用的 token 用量统计。 */
declare interface ModelChatCompletionUsage {
  /** 输入 token 数 */
  PromptTokens?: number | null;
  /** 输出 token 数 */
  CompletionTokens?: number | null;
  /** 总 token 数 */
  TotalTokens?: number | null;
}

/** 消息内容片段。 */
declare interface ModelChatContentPart {
  /** 内容类型枚举值：text： 文本内容input_image： 图片输入input_video： 视频输入input_audio： 音频输入input_file： 文件输入 */
  Type: string;
  /** 文本消息Type=text 时必填 */
  Text?: string;
  /** 图片输入Type=input_image 时必填 */
  InputImage?: ModelChatInputImage;
  /** 视频输入Type=input_video 时必填 */
  InputVideo?: ModelChatInputVideo;
  /** 音频输入Type=input_audio 时必填 */
  InputAudio?: ModelChatInputAudio;
  /** 文件输入Type=input_file 时必填 */
  InputFile?: ModelChatInputFile;
}

/** 多模态理解Base64输入 */
declare interface ModelChatDataInputInfo {
  /** Base64输入 */
  Data: string;
}

/** 音频输入配置。 */
declare interface ModelChatInputAudio {
  /** 媒体文件输入 */
  InputInfo: ModelChatMediaInputInfo;
  /** 音频格式 */
  Format?: string;
}

/** 文件输入配置。 */
declare interface ModelChatInputFile {
  /** 媒体文件输入 */
  InputInfo: ModelChatMediaInputInfo;
  /** 文件名 */
  Filename?: string;
}

/** 图片输入配置。 */
declare interface ModelChatInputImage {
  /** 媒体文件输入 */
  InputInfo: ModelChatMediaInputInfo;
}

/** 视频输入配置。 */
declare interface ModelChatInputVideo {
  /** 媒体文件输入 */
  InputInfo: ModelChatMediaInputInfo;
}

/** 多模态理解媒体文件输入 */
declare interface ModelChatMediaInputInfo {
  /** 输入类型枚举值：URL： Url输入DATA： Base64输入 */
  Type: string;
  /** URL输入配置 */
  UrlInputInfo?: ModelChatUrlInputInfo;
  /** Base64输入配置 */
  DataInputInfo?: ModelChatDataInputInfo;
}

/** 单条对话消息，定义对话中的角色与内容。 */
declare interface ModelChatMessageItem {
  /** 角色枚举值：system： 系统消息user： 用户消息assistant： 模型消息 */
  Role: string;
  /** 输入内容 */
  Content: ModelChatContentPart[];
}

/** 模型回复消息体。 */
declare interface ModelChatResponseMessage {
  /** 角色标识枚举值：assistant： 模型消息user： 用户消息system： 系统消息 */
  Role?: string;
  /** 模型生成的识别文本 */
  Content?: string;
}

/** 多模态理解任务的事件通知配置。 */
declare interface ModelChatTaskNotifyConfig {
  /** 回调 URL */
  NotifyUrl?: string;
}

/** 多模态理解URL输入 */
declare interface ModelChatUrlInputInfo {
  /** Url输入 */
  Url: string;
}

/** 修改 AIGC 文档生视频任务状态输入 */
declare interface ModifyDocToVideoTaskStatusInput {
  /** 修改动作类型。枚举值：confirm： 确认已完成阶段并推进下一阶段regenerate： 重新生成指定阶段 */
  Action: string;
  /** 修改目标阶段。枚举值：STAGE_1：Action=confirm 时：确认大纲、继续生成后续配音、动画效果、字幕；Action=regenerate 时：重新生成大纲。STAGE_2：Action=confirm 时：确认生成的配音、动画效果、字幕，生成最终成片；Action=regenerate 时：重新生成配音、动画效果、字幕。 */
  Stage: string;
  /** 需要进行修改的目标任务 ID。 */
  SourceTaskId: string;
  /** 重新生成参数。仅 Action=regenerate 时必填。 */
  Regenerate?: DocToVideoRegenerateInput;
}

/** 修改输入信息的参数。 */
declare interface ModifyInput {
  /** 输入Id。 */
  InputId: string;
  /** 输入名称。 */
  InputName: string;
  /** 输入描述。 */
  Description: string;
  /** 允许的推流的IP，CIDR格式。 */
  AllowIpList: string[];
  /** SRT的配置信息。 */
  SRTSettings: CreateInputSRTSettings;
  /** RTP的配置信息。 */
  RTPSettings: CreateInputRTPSettings;
  /** 输入的协议，可选[SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST]。	- */
  Protocol?: string;
  /** 输入的主备开关，可选[OPEN|CLOSE]。 */
  FailOver?: string;
  /** RTMP_PULL的配置信息。 */
  RTMPPullSettings?: CreateInputRTMPPullSettings;
  /** RTSP_PULL的配置信息。 */
  RTSPPullSettings?: CreateInputRTSPPullSettings;
  /** HLS_PULL的配置信息。 */
  HLSPullSettings?: CreateInputHLSPullSettings;
  /** 延播平滑吐流配置信息。 */
  ResilientStream?: ResilientStreamConf;
  /** 绑定的输入安全组 ID。 仅支持关联一组安全组。 */
  SecurityGroupIds?: string[];
  /** 可用区，非必填，最多支持输入两个可用区，对于需改接口，只要第二个可用区会参与到资源分配。如果input开启容灾或者涉及RTSP_PULL协议切换时有效(会重新分配地址)。 */
  Zones?: string[];
  /** RIST的配置信息。 */
  RISTSettings?: CreateInputRISTSettings;
  /** 输入节点的地区 */
  InputRegion?: string;
  /** 冷热备相关 */
  FailOverOption?: FailOverOption;
}

/** 修改Output配置。 */
declare interface ModifyOutputInfo {
  /** 需要修改的Output的Id。 */
  OutputId: string;
  /** 输出的名称。 */
  OutputName: string;
  /** 输出的描述。 */
  Description: string;
  /** 输出的转推协议，支持SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST。 */
  Protocol: string;
  /** 输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出。 */
  OutputKind?: string;
  /** 转推SRT的配置。 */
  SRTSettings?: CreateOutputSRTSettings;
  /** 转推RTP的配置。 */
  RTPSettings?: CreateOutputInfoRTPSettings;
  /** 转推RTMP的配置。 */
  RTMPSettings?: CreateOutputRTMPSettings;
  /** IP白名单列表，格式为CIDR，如0.0.0.0/0。当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。 */
  AllowIpList?: string[];
  /** 最大拉流并发数，最大4，默认4。 */
  MaxConcurrent?: number;
  /** 绑定的安全组 ID。 仅支持关联一组安全组。 */
  SecurityGroupIds?: string[];
  /** 可用区 */
  Zones?: string[];
  /** 转推RIST的配置。 */
  RISTSettings?: CreateOutputRistSettings;
  /** 输出类型：Internet/TencentCSS/StreamLive */
  OutputType?: string;
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道 */
  PidSelector?: PidSelector;
  /** 对于含有多个音/视频轨的流，可以指定需要使用的轨道 */
  StreamSelector?: StreamSelector;
  /** 描述当前输出是禁用状态还是启用状态枚举值：ENABLED： 启用DISABLED： 禁用默认值：ENABLED */
  State?: string;
}

/** 媒体处理任务中的马赛克参数类型 */
declare interface MosaicInput {
  /** 原点位置，目前仅支持：TopLeft：表示坐标原点位于视频图像左上角，马赛克原点为图片或文字的左上角。默认值：TopLeft。 */
  CoordinateOrigin?: string;
  /** 马赛克原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示马赛克 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；当字符串以 px 结尾，表示马赛克 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。默认值：0px。 */
  XPos?: string;
  /** 马赛克原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示马赛克 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；当字符串以 px 结尾，表示马赛克 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。默认值：0px。 */
  YPos?: string;
  /** 马赛克的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示马赛克 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；当字符串以 px 结尾，表示马赛克 Width 单位为像素，如 100px 表示 Width 为 100 像素。默认值：10%。 */
  Width?: string;
  /** 马赛克的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示马赛克 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；当字符串以 px 结尾，表示马赛克 Height 单位为像素，如 100px 表示 Height 为 100 像素。默认值：10%。 */
  Height?: string;
  /** 马赛克的起始时间偏移，单位：秒。不填或填0，表示马赛克从画面出现时开始显现。不填或填0，表示马赛克从画面开始就出现；当数值大于0时（假设为 n），表示马赛克从画面开始的第 n 秒出现；当数值小于0时（假设为 -n），表示马赛克从离画面结束 n 秒前开始出现。 */
  StartTimeOffset?: number;
  /** 马赛克的结束时间偏移，单位：秒。不填或填0，表示马赛克持续到画面结束；当数值大于0时（假设为 n），表示马赛克持续到第 n 秒时消失；当数值小于0时（假设为 -n），表示马赛克持续到离画面结束 n 秒前消失。 */
  EndTimeOffset?: number;
}

/** 自定义服务器信息。 */
declare interface NameServer {
  /** 名称。 */
  Name?: string;
  /** 地址。 */
  Url?: string;
}

/** 输出文件名的`{number}`变量的规则。 */
declare interface NumberFormat {
  /** `{number}`变量的起始值，默认为0。 */
  InitialValue?: number;
  /** `{number}`变量的增长步长，默认为1。 */
  Increment?: number;
  /** `{number}`变量的最小长度，不足时补占位符。默认为1。 */
  MinLength?: number;
  /** `{number}`变量的长度不足时，补充的占位符。默认为"0"。 */
  PlaceHolder?: string;
}

/** 文本全文本识别任务控制参数 */
declare interface OcrFullTextConfigureInfo {
  /** 文本全文识别任务开关，可选值：ON：开启智能文本全文识别任务；OFF：关闭智能文本全文识别任务。 */
  Switch: string;
}

/** 文本全文本识别任务控制参数 */
declare interface OcrFullTextConfigureInfoForUpdate {
  /** 文本全文识别任务开关，可选值：ON：开启智能文本全文识别任务；OFF：关闭智能文本全文识别任务。 */
  Switch?: string;
}

/** 文本关键词识别控制参数。 */
declare interface OcrWordsConfigureInfo {
  /** 文本关键词识别任务开关，可选值：ON：开启文本关键词识别任务；OFF：关闭文本关键词识别任务。 */
  Switch: string;
  /** 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
}

/** 文本关键词识别控制参数。 */
declare interface OcrWordsConfigureInfoForUpdate {
  /** 文本关键词识别任务开关，可选值：ON：开启文本关键词识别任务；OFF：关闭文本关键词识别任务。 */
  Switch?: string;
  /** 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
}

/** 输出的出口的地址。 */
declare interface OutputAddress {
  /** 出口IP。 */
  Ip: string;
}

/** 线性组装output信息。 */
declare interface OutputInfo {
  /** HLS DASH。 */
  Type?: string;
  /** output group名称，可以和source的group名称对应关联起来。 */
  GroupName?: string;
  /** channel program调度后输出的文件名。 */
  ManifestName?: string;
  /** Type为HLS时manifest配置使用的字段。 */
  ManifestConf?: ManifestInfo;
  /** 播放地址。 */
  PlaybackURL?: string;
  /** Type为DASH时manifest配置使用的字段。 */
  DashManifestConf?: DashManifestInfo;
}

/** RIST输出的监听地址。 */
declare interface OutputRISTSourceAddressResp {
  /** 监听IP。 */
  Ip?: string | null;
  /** 监听端口。 */
  Port?: number | null;
}

/** 线性组装output信息。 */
declare interface OutputReq {
  /** 输出类型，区分HLS DASH。 */
  Type?: string;
  /** output group名称，可以和source的group名称对应关联起来。 */
  GroupName?: string;
  /** channel program调度后输出的文件名。 */
  ManifestName?: string;
  /** Type为HLS时manifest配置使用的字段。 */
  ManifestConf?: ManifestInfo;
  /** Type为DASH时manifest配置使用的字段。 */
  DashManifestConf?: DashManifestInfo;
}

/** SRT输出的监听地址。 */
declare interface OutputSRTSourceAddressResp {
  /** 监听IP。 */
  Ip: string | null;
  /** 监听端口。 */
  Port: number | null;
}

/** AI配音自定义参数 */
declare interface OverrideAIDubbingParameter {
  /** 翻译配置信息。 */
  TranslateConfig?: DubbingTranslateConfig;
  /** 字幕配置信息。 */
  SubtitleConfig?: DubbingSubtitleConfig;
  /** 配音配置信息。 */
  DubbingConfig?: DubbingConfig;
  /** 输出配置信息。 */
  OutputConfig?: DubbingOutputConfig;
}

/** 智能擦除自定义参数 */
declare interface OverrideEraseParameter {
  /** 擦除类型subtitle 去字幕watermark 去水印privacy 隐私保护 */
  EraseType?: string;
  /** 字幕擦除配置；当EraseType值为：subtitle，此字段为必填参数 */
  EraseSubtitleConfig?: UpdateSmartEraseSubtitleConfig;
  /** 水印擦除配置；当EraseType值为：watermark，此字段为必填参数 */
  EraseWatermarkConfig?: UpdateSmartEraseWatermarkConfig;
  /** 隐私保护配置；当EraseType值为：privacy，此字段为必填参数 */
  ErasePrivacyConfig?: UpdateSmartErasePrivacyConfig;
  /** 擦除压制字幕模板id。 */
  SubtitleEmbedId?: number;
}

/** 自定义转码的规格参数。用于覆盖模板中对应参数值。 */
declare interface OverrideTranscodeParameter {
  /** 封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a。其中，mp3、flac、ogg、m4a 为纯音频文件。 */
  Container?: string;
  /** 是否去除视频数据，取值：0：保留；1：去除。 */
  RemoveVideo?: number;
  /** 是否去除音频数据，取值：0：保留；1：去除。 */
  RemoveAudio?: number;
  /** 视频流配置参数。 */
  VideoTemplate?: VideoTemplateInfoForUpdate;
  /** 音频流配置参数。 */
  AudioTemplate?: AudioTemplateInfoForUpdate;
  /** 极速高清转码参数。 */
  TEHDConfig?: TEHDConfigForUpdate | null;
  /** 字幕流配置参数。 */
  SubtitleTemplate?: SubtitleTemplate;
  /** 外挂音轨参数。 */
  AddonAudioStream?: MediaInputInfo[];
  /** 转码扩展字段。 */
  StdExtInfo?: string;
  /** 要插入的字幕文件。 */
  AddOnSubtitles?: AddOnSubtitle[];
}

/** 印花提取配置。 */
declare interface PatternConfig {
  /** 透明度阈值取值范围：[0, 255]默认值：30 */
  TransparencyThreshold?: number;
  /** 不透明阈值，必须大于TransparencyThreshold取值范围：[0, 255]默认值：127 */
  OpaqueThreshold?: number;
  /** 边缘采样步数，默认5取值范围：[1, 10] */
  EdgeSamplingStep?: number;
  /** 边缘扩展步数，默认5 */
  EdgeExpansionStep?: number;
  /** 边缘融合强度，默认0.5取值范围：[0, 1.0] */
  EdgeBlendingIntensity?: number;
}

/** 对于含有多个音/视频轨的流，可以指定需要使用的轨道 */
declare interface PidSelector {
  /** 对于含有多音轨的流, 可以通过输入PID来指定需要使用的音轨，PID可以输入1到8191之间的正整数。 */
  AudioPID?: number[] | null;
  /** 对于含有多个视频轨的流，可以通过输入PID来指定需要使用的视频轨，PID可以输入1到8191之间的正整数。 */
  VideoPID?: number[] | null;
}

/** program播放配置。 */
declare interface PlaybackInfo {
  /** program持续时间，单位毫秒，直播有效。 */
  Duration?: number;
  /** program启动方式，直播只支持Absolute，点播还支持Relative。 */
  TransitionType?: string;
  /** unix时间戳，Absolute场景下program的开始执行时间。 */
  StartTime?: number;
  /** 和所选program的插入顺序关系，分After和Before。 */
  RelativePosition?: string;
  /** 所选的插入参考program id。 */
  RelativeProgramId?: string;
  /** 垫片配置。 */
  ClipRangeConf?: ClipRangeInfo;
  /** RelativeProgramName。 */
  RelativeProgramName?: string;
}

/** program播放配置请求。 */
declare interface PlaybackInfoReq {
  /** program启动方式，直播只支持Absolute，点播还支持Relative。PlaybackMode类型为Linear的VOD支持Absolute和Relative。PlaybackMode类型为Loop的VOD只支持Relative */
  TransitionType?: string;
  /** unix时间戳，absolute场景下program的开始执行时间。最多大于当前90天（7776000）。 */
  StartTime?: number;
  /** program持续时间，单位毫秒，直播有效。支持600000-86400000。默认600000。 */
  Duration?: number;
  /** 和所选program的插入顺序关系，分After和Before。 */
  RelativePosition?: string;
  /** 所选的插入参考program id。 */
  RelativeProgramId?: string;
  /** 垫片配置。 */
  ClipRangeConf?: ClipRangeInfo;
}

/** 语音涉敏任务控制参数 */
declare interface PoliticalAsrReviewTemplateInfo {
  /** 语音涉敏任务开关，可选值：ON：开启语音涉敏任务；OFF：关闭语音涉敏任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 语音涉敏任务控制参数。 */
declare interface PoliticalAsrReviewTemplateInfoForUpdate {
  /** 语音涉敏任务开关，可选值：ON：开启语音涉敏任务；OFF：关闭语音涉敏任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 涉敏任务控制参数 */
declare interface PoliticalConfigureInfo {
  /** 画面涉敏控制参数。 */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfo;
  /** 语音涉敏控制参数。 */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfo;
  /** 文本涉敏控制参数。 */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfo;
}

/** 涉敏任务控制参数。 */
declare interface PoliticalConfigureInfoForUpdate {
  /** 画面涉敏控制参数。 */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfoForUpdate;
  /** 语音涉敏控制参数。 */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfoForUpdate;
  /** 文本涉敏控制参数。 */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfoForUpdate;
}

/** 画面涉敏任务控制参数 */
declare interface PoliticalImgReviewTemplateInfo {
  /** 画面涉敏任务开关，可选值：ON：开启画面涉敏任务；OFF：关闭画面涉敏任务。 */
  Switch: string;
  /** 画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：violation_photo：违规图标；politician：涉敏人物；entertainment：娱乐人物；sport：体育人物；entrepreneur：商业人物；scholar：教育学者；celebrity：知名人物；military：军事人物。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 画面涉敏任务控制参数。 */
declare interface PoliticalImgReviewTemplateInfoForUpdate {
  /** 画面涉敏任务开关，可选值：ON：开启画面涉敏任务；OFF：关闭画面涉敏任务。 */
  Switch?: string;
  /** 画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：violation_photo：违规图标；politician：涉敏人物；entertainment：娱乐人物；sport：体育人物；entrepreneur：商业人物；scholar：教育学者；celebrity：知名人物；military：军事人物。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本涉敏任务控制参数 */
declare interface PoliticalOcrReviewTemplateInfo {
  /** 文本涉敏任务开关，可选值：ON：开启文本涉敏任务；OFF：关闭文本涉敏任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本涉敏任务控制参数。 */
declare interface PoliticalOcrReviewTemplateInfoForUpdate {
  /** 文本涉敏任务开关，可选值：ON：开启文本涉敏任务；OFF：关闭文本涉敏任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 语音鉴黄任务控制参数 */
declare interface PornAsrReviewTemplateInfo {
  /** 语音鉴黄任务开关，可选值：ON：开启语音鉴黄任务；OFF：关闭语音鉴黄任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 语音鉴黄任务控制参数。 */
declare interface PornAsrReviewTemplateInfoForUpdate {
  /** 语音鉴黄任务开关，可选值：ON：开启语音鉴黄任务；OFF：关闭语音鉴黄任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 鉴黄任务控制参数 */
declare interface PornConfigureInfo {
  /** 画面鉴黄控制参数。 */
  ImgReviewInfo?: PornImgReviewTemplateInfo;
  /** 语音鉴黄控制参数。 */
  AsrReviewInfo?: PornAsrReviewTemplateInfo;
  /** 文本鉴黄控制参数。 */
  OcrReviewInfo?: PornOcrReviewTemplateInfo;
}

/** 鉴黄任务控制参数。 */
declare interface PornConfigureInfoForUpdate {
  /** 画面鉴黄控制参数。 */
  ImgReviewInfo?: PornImgReviewTemplateInfoForUpdate;
  /** 语音鉴黄控制参数。 */
  AsrReviewInfo?: PornAsrReviewTemplateInfoForUpdate;
  /** 文本鉴黄控制参数。 */
  OcrReviewInfo?: PornOcrReviewTemplateInfoForUpdate;
}

/** 画面鉴黄任务控制参数 */
declare interface PornImgReviewTemplateInfo {
  /** 画面鉴黄任务开关，可选值：ON：开启画面鉴黄任务；OFF：关闭画面鉴黄任务。 */
  Switch: string;
  /** 画面鉴黄过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：porn：色情；vulgar：低俗；intimacy：亲密行为；sexy：性感。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 0 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 画面鉴黄任务控制参数。 */
declare interface PornImgReviewTemplateInfoForUpdate {
  /** 画面鉴黄任务开关，可选值：ON：开启画面鉴黄任务；OFF：关闭画面鉴黄任务。 */
  Switch?: string;
  /** 画面鉴黄过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：porn：色情；vulgar：低俗；intimacy：亲密行为；sexy：性感。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本鉴黄任务控制参数 */
declare interface PornOcrReviewTemplateInfo {
  /** 文本鉴黄任务开关，可选值：ON：开启文本鉴黄任务；OFF：关闭文本鉴黄任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本鉴黄任务控制参数。 */
declare interface PornOcrReviewTemplateInfoForUpdate {
  /** 文本鉴黄任务开关，可选值：ON：开启文本鉴黄任务；OFF：关闭文本鉴黄任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 图片处理模板 */
declare interface ProcessImageTemplate {
  /** 图片处理模板唯一标识。 */
  Definition?: number;
  /** 图片处理模板名称。 */
  Name?: string;
  /** 图片处理模板描述信息。 */
  Comment?: string;
  /** 模板类型。 */
  Type?: string;
  /** 图片处理模板配置参数。 */
  ProcessImageConfig?: ImageTaskInput;
  /** 模板创建时间。 */
  CreateTime?: string;
  /** 模板最后修改时间。 */
  UpdateTime?: string;
}

/** 线性组装Program聚合告警信息 */
declare interface ProgramAlertCounts {
  /** Program ID。 */
  ProgramId?: string;
  /** Program名称。 */
  ProgramName?: string;
  /** 告警分类。 */
  Category?: string;
  /** 出现次数 */
  Count?: number;
  /** 更新时间。 */
  LastModifiedTime?: number;
}

/** 线性组装program告警信息详情。 */
declare interface ProgramAlertInfos {
  /** 频道ID。 */
  ChannelId?: string;
  /** 频道名称。 */
  ChannelName?: string;
  /** ProgramName。 */
  ProgramId?: string;
  /** ProgramName。 */
  ProgramName?: string;
  /** 告警事件码。 */
  Code?: number;
  /** 告警分类。 */
  Category?: string;
  /** 告警消息。 */
  Message?: string;
  /** 更新时间。 */
  LastModifiedTime?: number;
}

/** 该channel下面Program的调度信息。 */
declare interface ProgramScheduleInfo {
  /** program名称。 */
  ProgramName?: string;
  /** program id。 */
  ProgramId?: string;
  /** source类型。 */
  SourceType?: string;
  /** source id。 */
  SourceId?: string;
  /** source location的id。 */
  SourceLocationId?: string;
  /** 开始时间戳。 */
  StartTime?: number;
  /** 持续时长。 */
  Duration?: string;
}

/** 语音违禁任务控制参数 */
declare interface ProhibitedAsrReviewTemplateInfo {
  /** 语音违禁任务开关，可选值：ON：开启语音违禁任务；OFF：关闭语音违禁任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 语音违禁任务控制参数 */
declare interface ProhibitedAsrReviewTemplateInfoForUpdate {
  /** 语音违禁任务开关，可选值：ON：开启语音违禁任务；OFF：关闭语音违禁任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 违禁任务控制参数 */
declare interface ProhibitedConfigureInfo {
  /** 语音违禁控制参数。 */
  AsrReviewInfo?: ProhibitedAsrReviewTemplateInfo | null;
  /** 文本违禁控制参数。 */
  OcrReviewInfo?: ProhibitedOcrReviewTemplateInfo | null;
}

/** 违禁任务控制参数 */
declare interface ProhibitedConfigureInfoForUpdate {
  /** 语音违禁控制参数。 */
  AsrReviewInfo?: ProhibitedAsrReviewTemplateInfoForUpdate;
  /** 文本违禁控制参数。 */
  OcrReviewInfo?: ProhibitedOcrReviewTemplateInfoForUpdate;
}

/** 文本违禁任务控制参数 */
declare interface ProhibitedOcrReviewTemplateInfo {
  /** 文本违禁任务开关，可选值：ON：开启文本违禁任务；OFF：关闭文本违禁任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本违禁任务控制参数 */
declare interface ProhibitedOcrReviewTemplateInfoForUpdate {
  /** 文本违禁任务开关，可选值：ON：开启文本违禁任务；OFF：关闭文本违禁任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 剧集项目信息 */
declare interface Project {
  /** 项目id */
  ProjectId?: string;
  /** 项目名称 */
  ProjectName?: string;
  /** 项目描述 */
  Description?: string;
  /** 项目术语库 */
  TermBase?: TermBase[];
  /** 角色列表 */
  Speakers?: Speakers[];
  /** 创建时间（Unix 时间戳） */
  CreatedAt?: number;
  /** 更新时间（Unix 时间戳） */
  UpdatedAt?: number;
}

/** 纯字幕翻译结果 */
declare interface PureSubtitleTransResult {
  /** 任务状态（有以下三种）： - PROCESSING- SUCCESS - FAIL */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息 */
  Message?: string;
  /** 翻译任务输入信息。 */
  Input?: SmartSubtitleTaskResultInput;
  /** 纯字幕翻译输出结果 */
  Output?: PureSubtitleTransResultOutput | null;
  /** 任务进度。 */
  Progress?: number;
}

/** 翻译详细输出结果 */
declare interface PureSubtitleTransResultOutput {
  /** 字幕文件存储位置。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 多语言翻译的结果集合 */
  SubtitleResults?: SubtitleTransResultItem[];
}

/** 媒体质检结果输出。 */
declare interface QualityControlData {
  /** 为true时表示视频无音频轨。 */
  NoAudio?: boolean;
  /** 为true时表示视频无视频轨。 */
  NoVideo?: boolean;
  /** 视频无参考质量评分，百分制。 */
  QualityEvaluationScore?: number;
  /** 视频无参考质量评分，MOS分数。 */
  QualityEvaluationMeanOpinionScore?: number;
  /** 视频美学评分，范围：[0,100]。 */
  AestheticEvaluationScore?: number;
  /** 内容质检检出异常项。 */
  QualityControlResultSet?: QualityControlResult[];
  /** 格式诊断检出异常项。 */
  ContainerDiagnoseResultSet?: ContainerDiagnoseResultItem[];
  /** LLM大模型AIGC质量检测结果。 */
  LLMDetectionReport?: LLMDetectionReport;
}

/** 质检结果项 */
declare interface QualityControlItem {
  /** 置信度，取值范围是 0 到 100。 */
  Confidence?: number | null;
  /** 出现的起始时间戳，秒。 */
  StartTimeOffset?: number;
  /** 出现的结束时间戳，秒。 */
  EndTimeOffset?: number;
  /** 区域坐标(px)，即左上角坐标、右下角坐标。 */
  AreaCoordSet?: number[] | null;
}

/** 质检项配置 */
declare interface QualityControlItemConfig {
  /** 质检项名称。质检项取值如下：LowEvaluation：视频无参考评分（MOS）AudioEvaluation：音频无参考评分（MOS）Mosaic：马赛克检测CrashScreen：花屏检测Blur：模糊检测Jitter：抖动检测Noise：噪点检测QRCode：二维码检测BarCode：条形码检测AppletCode：小程序码检测BlackWhiteEdge：黑白边检测SolidColorScreen：纯色屏检测LowLighting：低光照HighLighting：过曝NoVoice：静音检测LowVoice：低音检测HighVoice：爆音检测AudioNoise：音频噪声检测VideoResolutionChanged：视频分辨率变化AudioSampleRateChanged：音频采样率变化AudioChannelsChanged：音频通道数变化ParameterSetsChanged：流参数集信息发生变化DarOrSarInvalid：视频的宽高比异常TimestampFallback：DTS时间戳回退DtsJitter：DTS抖动过大PtsJitter：PTS抖动过大AACDurationDeviation：AAC帧时间戳间隔不合理AudioDroppingFrames：音频丢帧VideoDroppingFrames：视频丢帧AVTimestampInterleave：音视频交织不合理PtsLessThanDts：媒体流的 pts 小于 dtsReceiveFpsJitter：网络接收帧率抖动过大ReceiveFpsTooSmall：网络接收视频帧率过小FpsJitter：通过PTS计算得到的流帧率抖动过大StreamOpenFailed：流打开失败StreamEnd：流结束StreamParseFailed：流解析失败VideoFirstFrameNotIdr：首帧不是IDR帧StreamNALUError：NALU起始码错误TsStreamNoAud：mpegts的H26x流缺失 AUD NALUAudioStreamLack：无音频流VideoStreamLack：无视频流LackAudioRecover：缺失音频流恢复LackVideoRecover：缺失视频流恢复VideoBitrateOutofRange：视频流码率(kbps)超出范围AudioBitrateOutofRange：音频流码率(kbps)超出范围VideoDecodeFailed：视频解码错误AudioDecodeFailed：音频解码错误AudioOutOfPhase：双通道音频相位相反VideoDuplicatedFrame：视频流中存在重复帧AudioDuplicatedFrame：音频流中存在重复帧VideoRotation：视频画面旋转TsMultiPrograms：MPEG2-TS流有多个programMp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求HLSBadM3u8Format：无效的m3u8文件HLSInvalidMasterM3u8：无效的main m3u8文件HLSInvalidMediaM3u8：无效的media m3u8文件HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITYHLSMediaSegmentsStreamNumChange：切片的流数目发生变化HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITYHLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITYTimecodeTrackExist：MP4存在tmcd轨道 */
  Type: string;
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string | null;
  /** 采样方式，取值范围：- Time：根据时间间隔采样。 */
  Sampling?: string | null;
  /** 采样间隔时间，单位：ms。 */
  IntervalTime?: number | null;
  /** 异常持续时间，单位：ms。 */
  Duration?: number | null;
  /** 检测项对应的阈值，不同检测项对应阈值不同。 */
  Threshold?: string | null;
}

/** 质检异常项。 */
declare interface QualityControlResult {
  /** 异常类型，取值范围：Jitter：抖动，Blur：模糊，LowLighting：低光照，HighLighting：过曝，CrashScreen：花屏，BlackWhiteEdge：黑白边，SolidColorScreen：纯色屏，Noise：噪点，Mosaic：马赛克，QRCode：二维码，AppletCode：小程序码，BarCode：条形码，LowVoice：低音，HighVoice：爆音，NoVoice：静音，LowEvaluation：视频无参考评分（MOS）低于阈值，AudioEvaluation：音频无参考评分（MOS）低于阈值，AudioNoise：音频噪声。 */
  Type?: string;
  /** 质检结果项。 */
  QualityControlItems?: QualityControlItem[];
}

/** 媒体质检检测策略。 */
declare interface QualityControlStrategy {
  /** 策略类型。取值：- TimeSpotCheck */
  StrategyType?: string;
  /** 根据时间的抽检策略。 */
  TimeSpotCheck?: TimeSpotCheck;
}

/** 媒体质检模板详情 */
declare interface QualityControlTemplate {
  /** 媒体质检模板唯一标识。 */
  Definition?: number;
  /** 媒体质检模板名称。 */
  Name?: string | null;
  /** 模板描述信息。 */
  Comment?: string | null;
  /** 模板类型，取值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string | null;
  /** 媒体质检配置参数。 */
  QualityControlItemSet?: QualityControlItemConfig[] | null;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string | null;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string | null;
  /** 媒体质检的抽检策略。 */
  Strategy?: QualityControlStrategy;
}

/** 查询AIGC任务列表过滤条件 */
declare interface QueryTaskFilter {
  /** 任务ID */
  TaskId?: string;
  /** 任务类型枚举值：RedrawVideo： 视频重绘AIDrama： AI漫剧DocGenVideo： 文档生视频FissionVideo： 视频裂变 */
  TaskType?: string;
  /** 任务状态 */
  TaskStatus?: string;
  /** 分辨率 */
  Resolution?: string;
  /** 宽高比 */
  Ratio?: string;
  /** 任务执行模式枚举值：auto： 直接生成phased： 确认后再生成 */
  ExecuteMode?: string;
  /** 裂变任务视频类型过滤: ugc、talk、display、unboxing、reaction枚举值：ugc： UGC种草talk： 产品口播display： 产品展示unboxing： 开箱分享reaction： 反应展示 */
  VideoType?: string;
  /** 模型类型枚举值：standard： 标准版flagship： 高级版 */
  ModelTier?: string;
}

/** RTMP转推的目标地址信息。 */
declare interface RTMPAddressDestination {
  /** 转推RTMP的目标Url，格式如'rtmp://domain/live'。 */
  Url: string;
  /** 转推RTMP的目标StreamKey，格式如'steamid?key=value'。 */
  StreamKey: string;
}

/** 创建的输入RTMP拉流源站配置信息。 */
declare interface RTMPPullSourceAddress {
  /** RTMP源站的TcUrl地址。 */
  TcUrl: string;
  /** RTMP源站的StreamKey信息。 */
  StreamKey: string;
}

/** 转推的RTP目标地址信息。 */
declare interface RTPAddressDestination {
  /** 转推的目标地址的IP。 */
  Ip: string;
  /** 转推的目标地址的端口。 */
  Port: number;
}

/** 创建的输入RTSP拉流源站配置信息。 */
declare interface RTSPPullSourceAddress {
  /** RTSP源站的Url地址。 */
  Url: string;
}

/** AI配音自定义参数 */
declare interface RawAIDubbingParameter {
  /** 翻译配置信息。 */
  TranslateConfig?: DubbingTranslateConfig;
  /** 字幕配置信息。 */
  SubtitleConfig?: DubbingSubtitleConfig;
  /** 配音配置信息。 */
  DubbingConfig?: DubbingConfig;
  /** 输出配置信息。 */
  OutputConfig?: DubbingOutputConfig;
}

/** 图片水印模板输入参数 */
declare interface RawImageWatermarkInput {
  /** 水印图片的输入内容。支持 jpeg、png 图片格式。 */
  ImageContent: MediaInputInfo;
  /** 水印的宽度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。默认值：10%。 */
  Width?: string;
  /** 水印的高度。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。默认值：0px，表示 Height 按照原始水印图片的宽高比缩放。 */
  Height?: string;
  /** 水印重复类型。使用场景：水印为动态图像。取值范围：once：动态水印播放完后，不再出现；repeat_last_frame：水印播放完后，停留在最后一帧；repeat：水印循环播放，直到视频结束（默认值）。 */
  RepeatType?: string;
}

/** 智能擦除自定义参数 */
declare interface RawSmartEraseParameter {
  /** 擦除类型subtitle 去字幕watermark 去水印privacy 隐私保护 */
  EraseType: string;
  /** 字幕擦除配置；当EraseType值为：subtitle，此字段为必填参数 */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig | null;
  /** 水印擦除配置；当EraseType值为：watermark，此字段为必填参数 */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig | null;
  /** 隐私保护配置；当EraseType值为：privacy，此字段为必填参数 */
  ErasePrivacyConfig?: SmartErasePrivacyConfig | null;
  /** 擦除字幕压制模板id。 */
  SubtitleEmbedId?: number;
  /** 压制配置，默认开启1, 把字幕压制回原字幕位置。 */
  UseOriginalPos?: number;
  /** 压制配置，默认开启1, 开启后使用原字幕字号。 */
  UseOriginalSize?: number;
}

/** 自定义智能字幕参数 */
declare interface RawSmartSubtitleParameter {
  /** 智能字幕字幕语言类型0: 源语言1: 翻译语言2: 源语言+翻译语言当TranslateSwitch为OFF时仅支持取0当TranslateSwitch为ON时仅支持取1或2 */
  SubtitleType: number;
  /** 智能字幕视频源语言OCR识别仅支持以下语言：zh_en：中英multi：其他ASR识别和纯字幕翻译当前支持以下语言：auto：自动识别zh：简体中文en：英语ja：日语ko：韩语zh-PY：中英粤zh_medical：中文医疗vi：越南语ms：马来语id：印度尼西亚语fil：菲律宾语th：泰语pt：葡萄牙语tr：土耳其语ar：阿拉伯语es：西班牙语hi：印地语fr：法语de：德语it：意大利语zh_dialect：中文方言zh_en：中英yue：粤语ru：俄语prime_zh：中英方言af-ZA：南非荷兰语（南非）sq-AL：阿尔巴尼亚语（阿尔巴尼亚）am-ET：阿姆哈拉语（埃塞俄比亚）ar-DZ：阿拉伯语（阿尔及利亚）ar-BH：阿拉伯语（巴林）ar-EG：阿拉伯语（埃及）ar-IQ：阿拉伯语（伊拉克）ar-IL：阿拉伯语（以色列）ar-JO：阿拉伯语（约旦）ar-KW：阿拉伯语（科威特）ar-LB：阿拉伯语（黎巴嫩）ar-MR：阿拉伯语（毛里塔尼亚）ar-MA：阿拉伯语（摩洛哥）ar-OM：阿拉伯语（阿曼）ar-QA：阿拉伯语（卡塔尔）ar-SA：阿拉伯语（沙特阿拉伯）ar-PS：阿拉伯语（巴勒斯坦国）ar-SY：阿拉伯语（叙利亚）ar-TN：阿拉伯语（突尼斯）ar-AE：阿拉伯语（阿拉伯联合酋长国）ar-YE：阿拉伯语（也门）hy-AM：亚美尼亚语（亚美尼亚）az-AZ：阿塞拜疆语（阿塞拜疆）eu-ES：巴斯克语（西班牙）bn-BD：孟加拉语（孟加拉）bn-IN：孟加拉语（印度）bs-BA：波斯尼亚语（波斯尼亚和黑塞哥维那）bg-BG：保加利亚语（保加利亚）my-MM：缅甸语（缅甸）ca-ES：加泰罗尼亚语（西班牙）hr-HR：克罗地亚语（克罗地亚）cs-CZ：捷克语（捷克共和国）da-DK：丹麦语（丹麦）nl-BE：荷兰语（比利时）nl-NL：荷兰语（荷兰）en-AU：英语（澳大利亚）en-CA：英语（加拿大）en-GH：英语（加纳）en-HK：英语（中国香港）en-IN：英语（印度）en-IE：英语（爱尔兰）en-KE：英语（肯尼亚）en-NZ：英语（新西兰）en-NG：英语（尼日利亚）en-PK：英语（巴基斯坦）en-PH：英语（菲律宾）en-SG：英语（新加坡）en-ZA：英语（南非）en-TZ：英语（坦桑尼亚）en-GB：英语（英国）en-US：英语（美国）et-EE：爱沙尼亚语（爱沙尼亚）fil-PH：菲律宾语（菲律宾）fi-FI：芬兰语（芬兰）fr-BE：法语（比利时）fr-CA：法语（加拿大）fr-FR：法语（法国）fr-CH：法语（瑞士）gl-ES：加利西亚语（西班牙）ka-GE：格鲁吉亚语（格鲁吉亚）el-GR：希腊语（希腊）gu-IN：古吉拉特语（印度）iw-IL：希伯来语（以色列）hi-IN：印地语（印度）hu-HU：匈牙利语（匈牙利）is-IS：冰岛语（冰岛）id-ID：印度尼西亚语（印度尼西亚）it-IT：意大利语（意大利）it-CH：意大利语（瑞士）ja-JP：日语（日本）jv-ID：爪哇语（印度尼西亚）kn-IN：卡纳达语（印度）kk-KZ：哈萨克语（哈萨克斯坦）km-KH：高棉语（柬埔寨）rw-RW：卢旺达语（卢旺达）ko-KR：韩语（韩国）lo-LA：老挝语（老挝）lv-LV：拉脱维亚语（拉脱维亚）lt-LT：立陶宛语（立陶宛）mk-MK：马其顿语（北马其顿）ms-MY：马来语（马来西亚）ml-IN：马拉雅拉姆语（印度）mr-IN：马拉地语（印度）mn-MN：蒙古语（蒙古）ne-NP：尼泊尔语（尼泊尔）no-NO：博克马尔挪威语（挪威）fa-IR：波斯语（伊朗）pl-PL：波兰语（波兰）pt-BR：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）ro-RO：罗马尼亚语（罗马尼亚）ru-RU：俄语（俄罗斯）sr-RS：塞尔维亚语（塞尔维亚）si-LK：僧伽罗语（斯里兰卡）sk-SK：斯洛伐克语（斯洛伐克）sl-SI：斯洛文尼亚语（斯洛文尼亚）st-ZA：南索托语（南非）es-AR：西班牙语（阿根廷）es-BO：西班牙语（玻利维亚）es-CL：西班牙语（智利）es-CO：西班牙语（哥伦比亚）es-CR：西班牙语（哥斯达黎加）es-DO：西班牙语（多米尼加共和国）es-EC：西班牙语（厄瓜多尔）es-SV：西班牙语（萨尔瓦多）es-GT：西班牙语（危地马拉）es-HN：西班牙语（洪都拉斯）es-MX：西班牙语（墨西哥）es-NI：西班牙语（尼加拉瓜）es-PA：西班牙语（巴拿马）es-PY：西班牙语（巴拉圭）es-PE：西班牙语（秘鲁）es-PR：西班牙语（波多黎各）es-ES：西班牙语（西班牙）es-US：西班牙语（美国）es-UY：西班牙语（乌拉圭）es-VE：西班牙语（委内瑞拉）su-ID：巽他语（印度尼西亚）sw-KE：斯瓦希里语（肯尼亚）sw-TZ：斯瓦希里语（坦桑尼亚）sv-SE：瑞典语（瑞典）ta-IN：泰米尔语（印度）ta-MY：泰米尔语（马来西亚）ta-SG：泰米尔语（新加坡）ta-LK：泰米尔语（斯里兰卡）te-IN：泰卢固语（印度）th-TH：泰语（泰国）ts-ZA：聪加语（南非）tr-TR：土耳其语（土耳其）uk-UA：乌克兰语（乌克兰）ur-IN：乌尔都语（印度）ur-PK：乌尔都语（巴基斯坦）uz-UZ：乌兹别克语（乌兹别克斯坦）ve-ZA：文达语（南非）vi-VN：越南语（越南）xh-ZA：科萨语（南非）zu-ZA：祖鲁语（南非） */
  VideoSrcLanguage: string;
  /** 智能字幕文件格式:ASR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕不填或填空：不生成字幕文件纯字幕翻译处理类型下：original：与源文件一致vtt: WebVTT 格式字幕srt: SRT 格式字幕OCR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕注意：ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；纯字幕翻译和OCR识别翻译方式下，不允许传空或不传OCR类型的任务，在开启压制时，允许不传或传空 */
  SubtitleFormat?: string | null;
  /** 字幕翻译开关ON: 开启翻译OFF: 关闭翻译注意：纯字幕翻译方式下，不传默认是打开的，不允许传空或OFF； */
  TranslateSwitch?: string | null;
  /** 字幕翻译目标语言当TranslateSwitch为ON的时候生效，翻译语言列表：ab：阿布哈兹语ace：亚齐语ach：阿乔利语af：南非荷兰语ak：契维语（阿坎语）am：Amharicar：阿拉伯语as：阿萨姆语ay：艾马拉语az：阿塞拜疆语ba：巴什基尔语ban：巴厘语bbc：巴塔克托巴语bem：Bembabew：Betawibg：保加利亚语bho：博杰普尔语bik：Bikolbm：班巴拉语bn：孟加拉语br：布列塔尼语bs：波斯尼亚语btx：巴塔克卡罗语bts：巴塔克西马隆贡语bua：布里亚特语ca：加泰罗尼亚语ceb：宿务语cgg：Kigachm：草原马里语ckb：库尔德语（索拉尼语）cnh：哈卡钦语co：科西嘉语crh：克里米亚鞑靼语crs：塞舌尔克里奥尔语cs：捷克语cv：楚瓦什语cy：威尔士语da：丹麦语de：德语din：Dinkadoi：多格来语dov：敦贝语dv：第维埃语dz：宗卡语ee：Eweel：希腊语en：英语eo：世界语es：西班牙语et：爱沙尼亚语eu：巴斯克语fa：波斯语ff：富拉语fi：芬兰语fil：菲律宾语（塔加拉语）fj：斐济语fr：法语fr-CA：法语（加拿大）fr-FR：法语（法国）fy：弗里斯兰语ga：爱尔兰语gaa：加 (Ga) 语gd：苏格兰盖尔语gl：加利西亚语gn：瓜拉尼语gom：贡根语gu：古吉拉特语gv：马恩岛语ha：Hausahaw：夏威夷语he：希伯来语hi：印地语hil：希利盖农语hmn：苗语hr：克罗地亚语hrx：洪斯吕克语ht：海地克里奥尔语hu：匈牙利语hy：亚美尼亚语id：印度尼西亚语ig：Igboilo：伊洛果语is：冰岛语it：意大利语iw：希伯来语ja：日语jv：爪哇语ka：格鲁吉亚语kk：哈萨克语km：高棉语kn：卡纳达语ko：韩语kri：Krioku：库尔德语（库尔曼吉语）ktu：吉土巴语ky：吉尔吉斯语la：拉丁语lb：卢森堡语lg：干达语（卢干达语）li：林堡语lij：利古里亚语lmo：伦巴第语ln：林加拉语lo：老挝语lt：立陶宛语ltg：拉特加莱语luo：Luolus：米佐语lv：拉脱维亚语mai：迈蒂利语mak：马卡萨mg：马尔加什语mi：毛利语min：米南语mk：马其顿语ml：马拉雅拉姆语mn：蒙古语mr：马拉地语ms：马来语mt：马耳他语my：缅甸语ne：尼泊尔语new：尼瓦尔语nl：荷兰语no：挪威语nr：恩德贝莱语（南部）nso：北索托语（塞佩蒂语）nus：努尔语ny：齐切瓦语（尼扬贾语）oc：奥克斯坦语om：Oromoor：奥里亚语pa：旁遮普语pag：邦阿西楠语pam：邦板牙语pap：Papiamentopl：波兰语ps：Pashtopt：葡萄牙语pt-BR：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）qu：克丘亚语ro：罗马尼亚语rom：罗姆语rn：Rundiru：俄语rw：卢旺达语sa：梵语scn：西西里语sd：信德语sg：Sangoshn：掸语si：僧伽罗语sk：斯洛伐克语sl：斯洛文尼亚语sm：萨摩亚语sn：修纳语so：索马里语sq：阿尔巴尼亚语sr：塞尔维亚语ss：斯瓦特语st：塞索托语su：巽他语sv：瑞典语sw：斯瓦希里语szl：西里西亚语ta：泰米尔语te：泰卢固语tet：德顿语tg：塔吉克语th：泰语ti：提格里尼亚语tk：土库曼语tn：茨瓦纳语tr：土耳其语ts：聪加语tt：鞑靼语ug：维吾尔语uk：乌克兰语ur：乌尔都语uz：乌兹别克语vi：越南语xh：科萨语yi：意第绪语yo：约鲁巴语yua：尤卡坦玛雅语yue：粤语zh：简体中文zh-TW：中文（繁体）zu：祖鲁语注意：多语言方式，则使用 / 分割，如：en/ja，表示英语和日语。 */
  TranslateDstLanguage?: string | null;
  /** ASR热词库参数 */
  AsrHotWordsConfigure?: AsrHotWordsConfigure | null;
  /** 自定义参数 */
  ExtInfo?: string;
  /** 字幕处理类型：0：ASR识别字幕1：纯字幕翻译2：OCR识别字幕注意：不传的情况下默认类型为 ASR识别字幕 */
  ProcessType?: number;
  /** 字幕OCR提取框选区域配置 */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig | null;
  /** 压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写 */
  SubtitleEmbedId?: number;
  /** 说话人识别模式，可选值：0：表示不开启说话人识别；1：表示开启说话人识别；默认值：0 */
  SpeakerMode?: number;
  /** 说话人识别输出到字幕文件，可选值：0：表示不输出到字幕文件；1：表示输出到vtt字幕文件注意：使用此参数SpeakerMode的值不能为0；默认值：0 */
  SpeakerLabel?: number;
}

/** 自定义转码的规格参数。 */
declare interface RawTranscodeParameter {
  /** 封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a。其中，mp3、flac、ogg、m4a 为纯音频文件。 */
  Container: string;
  /** 是否去除视频数据，取值：0：保留；1：去除。默认值：0。 */
  RemoveVideo?: number;
  /** 是否去除音频数据，取值：0：保留；1：去除。默认值：0。 */
  RemoveAudio?: number;
  /** 视频流配置参数，当 RemoveVideo 为 0，该字段必填。 */
  VideoTemplate?: VideoTemplateInfo;
  /** 音频流配置参数，当 RemoveAudio 为 0，该字段必填。 */
  AudioTemplate?: AudioTemplateInfo;
  /** 极速高清转码参数。 */
  TEHDConfig?: TEHDConfig;
  /** 扩展参数，序列化的 json 字符串。 */
  StdExtInfo?: string;
  /** 音视频增强配置 */
  EnhanceConfig?: EnhanceConfig | null;
  /** 字幕参数 */
  SubtitleTemplate?: SubtitleTemplate | null;
}

/** 自定义水印规格参数。 */
declare interface RawWatermarkParameter {
  /** 水印类型，可选值：image：图片水印。 */
  Type: string;
  /** 原点位置，可选值：TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角。TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。默认值：TopLeft。 */
  CoordinateOrigin?: string;
  /** 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。默认值：0px。 */
  XPos?: string;
  /** 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。默认值：0px。 */
  YPos?: string;
  /** 图片水印模板，当 Type 为 image，该字段必填。当 Type 为 text，该字段无效。 */
  ImageTemplate?: RawImageWatermarkInput;
}

/** 套图图片信息 */
declare interface RecipeItem {
  /** 子图类型枚举值：hero： 商品主图detail： 商品细节图selling： 核心卖点图atmosphere： 场景氛围图angles： 多角度图scene： 使用场景图 */
  Theme?: string;
  /** 对应子图数量。取值范围：[1, 4]单位：张单种子图最多4张，子图总数必须在4-12张范围内。 */
  Num?: number;
}

/** 识别音频单句结果 */
declare interface RecognizeAudioSentence {
  /** 在音频中的起始时间，单位秒 */
  Start?: number;
  /** 在音频中的截止时间，单位秒 */
  End?: number;
  /** 音频识别结果 */
  Text?: string;
  /** 字词时间戳结果 */
  WordsInfo?: WordResult[];
}

/** 地区信息。 */
declare interface RegionInfo {
  /** 地区名称。 */
  Name?: string;
}

/** 移除盲水印配置 */
declare interface RemoveBlindWatermarkConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string | null;
}

/** 延播平滑吐流配置。 */
declare interface ResilientStreamConf {
  /** 是否开启延播平滑吐流，true开启，false不开启，默认不开启。 */
  Enable?: boolean | null;
  /** 延播时间，单位秒，目前支持的范围为10~300秒。 */
  BufferTime?: number | null;
}

/** 规则条件配置。 */
declare interface RuleConditionItem {
  /** 质检项条件对应的Key。 */
  Key?: string;
  /** 条件对应的Value。 */
  Value?: string;
}

/** 任务判断条件 */
declare interface Rules {
  /** 判断条件id */
  Id?: string | null;
  /** 判断条件配置 */
  Conditions?: RuleConditionItem[] | null;
  /** 条件列表的链接符号，取值如下：- &&：逻辑与- ||：逻辑或 */
  Linker?: string;
  /** 满足判断条件执行节点索引； */
  RearDriveIndexs?: number[] | null;
}

/** AWS S3存储输入 */
declare interface S3InputInfo {
  /** S3 bucket。 */
  S3Bucket: string | null;
  /** S3 bucket 对应的区域，目前支持：us-east-1eu-west-3 */
  S3Region: string | null;
  /** S3 bucket 中的媒体资源路径。 */
  S3Object: string | null;
  /** AWS 内网访问 媒体资源的密钥id。 */
  S3SecretId?: string | null;
  /** AWS 内网访问 媒体资源的密钥key。 */
  S3SecretKey?: string | null;
}

/** AWS S3 输出位置 */
declare interface S3OutputStorage {
  /** S3 bucket。 */
  S3Bucket: string | null;
  /** S3 bucket 对应的区域。 */
  S3Region: string | null;
  /** AWS 内网上传 媒体资源的密钥id。 */
  S3SecretId?: string | null;
  /** AWS 内网上传 媒体资源的密钥key。 */
  S3SecretKey?: string | null;
}

/** 转推的目标地址信息。 */
declare interface SRTAddressDestination {
  /** 目标地址的IP。 */
  Ip?: string;
  /** 目标地址的端口。 */
  Port?: number;
}

/** SRT FEC 高级配置 */
declare interface SRTFECFullOptions {
  /** 是否开启 FEC */
  Enable?: boolean;
  /** FEC 数据包 Layout 列数量. 取值范围>0 */
  Cols?: number;
  /** FEC 数据包 Layout 行数量. 取值范围 >=2 或者 <=-2 */
  Rows?: number;
  /** FEC 开启的情况下，ARQ的策略。取值 "always", "onreq", "never" */
  ARQ?: string;
  /** FEC 数据包 Layout 组织形式，取值 "even", "staircase" */
  Layout?: string;
}

/** SRT FEC 设置 */
declare interface SRTFECSimpleOptions {
  /** 是否开启 FEC */
  Enable?: boolean;
}

/** SRT输入源地址。 */
declare interface SRTSourceAddressReq {
  /** 对端IP或域名。 */
  Ip: string;
  /** 对端端口。 */
  Port: number;
}

/** SRT输入源地址。 */
declare interface SRTSourceAddressResp {
  /** 对端IP。 */
  Ip: string | null;
  /** 对端端口。 */
  Port: number | null;
}

/** 广告插入频道配置信息。 */
declare interface SSAIChannelInfo {
  /** 频道ID，全局唯一标识。 */
  ID?: string;
  /** 频道名称。 */
  Name?: string;
  /** 广告源信息。 */
  ContentSource?: string;
  /** 播放地址。兼容旧版本参数，推荐使用HlsPlaybackPrefix或DashPlaybackPrefix */
  PlaybackPrefix?: string;
  /** hls播放地址 */
  HlsPlaybackPrefix?: string;
  /** dash播放地址 */
  DashPlaybackPrefix?: string;
  /** 广告插入SSAI配置信息。 */
  SSAIInfo?: SSAIConf;
  /** 地域信息。 */
  Region?: string;
  /** 用于clickthrough地址 */
  SessionInitPrefix?: string;
}

/** SSAI广告插入配置。 */
declare interface SSAIConf {
  /** 广告决策服务器URL(ADS)。注意：填了AdsUrl会自动代替覆盖AdsUrls[0] */
  AdsUrl?: string;
  /** 广告决策服务器URL数组(ADS) */
  AdsUrls?: string[];
  /** 参数配置。 */
  ConfigAliases?: ConfigAliasesInfo[] | null;
  /** 是否开启广告标记透传。 */
  AdMarkerPassthrough?: boolean;
  /** 如何处理广告中的标记,可选值[1-2]：1:所有SCTE-35类型标记全部处理-all（默认）2:SCTE-35enhanced，解析部分类型。 */
  SCTE35AdType?: number | null;
  /** 默认广告url。 */
  SlateAd?: string;
  /** 未填充的最大时长，单位：秒。 */
  Threshold?: number;
  /** 是否开启mpd location, true对应enable， false对应disable。 */
  DashMPDLocation?: boolean;
  /** 被视作广告的标记类型，可选值[1-8]：Splice insert2.Provider advertisementDistributor advertisementProvider placement opportunityDistributor placement opportunityBreakProvider overlay placement opportunityDistributor overlay placement opportunity。 */
  AdTriggers?: number[] | null;
  /** 被视作广告的分发限制类型，可选值[1-4]：1:None2:Restricted（默认） 3:Unrestricted4.Both */
  DeliveryRestrictions?: number | null;
  /** 源流CDN前缀，需要以http://或者https://开头。 */
  SourceCDNPrefix?: string;
  /** 广告CDN前缀，需要以http://或者https://开头。 */
  AdCDNPrefix?: string;
  /** 预加载广告决策服务地址。注意：填了PreRollAdsUrl会自动代替覆盖PreRollAdsUrls[0] */
  PreRollAdsUrl?: string;
  /** 预加载广告决策服务地址数组 */
  PreRollAdsUrls?: string[];
  /** 预加载广告最大允许时长，0-3600。 */
  PreRollMaxAllowedDuration?: number;
  /** 是否开启多次请求ADS,开启后将优先请求ADS，请求失败后再请求兜底广告 */
  MultiRequest?: boolean;
  /** dash周期类型：SinglePeriod 或 MultiPeriod，默认 MultiPeriod */
  DashOriginManifestType?: string;
  /** 广告为空时是否插入Slate，默认开启(true) */
  SlateOnEmptyVast?: boolean;
  /** SCTE marker duration，默认180，范围0-3600 */
  SCTEMarkerDuration?: number;
  /** 安全组Id */
  SecurityGroupId?: string;
}

/** SSAI用量信息 */
declare interface SSAIUsageInfo {
  /** 广告请求成功次数 */
  AdRequestSuccess?: number;
  /** 广告请求失败次数 */
  AdRequestFail?: number;
  /** 曝光次数 */
  Impression?: number;
  /** 中贴个性化广告填充率 */
  MidFillRate?: number;
  /** 中贴广告标记时间 */
  AdMarkerTime?: number;
  /** 中贴个性化替换时间 */
  ReplacedTime?: number;
  /** 前贴广告替换率 */
  PreReplaceRate?: number;
  /** 前贴广告请求数 */
  PreReqNum?: number;
  /** 前贴广告替换数 */
  PreReplacedNum?: number;
  /** 各广告配置用量详情 */
  UsageDetails?: UsageDetail[] | null;
}

/** 对视频做采样截图任务输入参数类型。 */
declare interface SampleSnapshotTaskInput {
  /** 采样截图模板 ID。 */
  Definition: number;
  /** 水印列表，支持多张图片或文字水印，最大可支持 10 张。 */
  WatermarkSet?: WatermarkInput[];
  /** 采样截图后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 采样截图后图片文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}_sampleSnapshot_{definition}_{number}.{format}。 */
  OutputObjectPath?: string;
  /** 采样截图后输出路径中的{number}变量的规则。 */
  ObjectNumberFormat?: NumberFormat | null;
  /** 扩展参数。 */
  ExtInfo?: string;
}

/** 采样截图模板详情 */
declare interface SampleSnapshotTemplate {
  /** 采样截图模板唯一标识。 */
  Definition?: number;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 采样截图模板名称。 */
  Name?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 图片格式。 */
  Format?: string;
  /** 采样截图类型。 */
  SampleType?: string;
  /** 采样间隔。 */
  SampleInterval?: number;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

/** 编排视频分析任务结果类型 */
declare interface ScheduleAnalysisTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 分析任务的输入。 */
  Input?: AiAnalysisTaskInput;
  /** 分析任务的输出。 */
  Output?: AiAnalysisResult[];
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 媒体质检任务结果类型 */
declare interface ScheduleExecRuleTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误信息。 */
  Message?: string;
  /** 条件判断任务的输入。 */
  Input?: ExecRulesTask;
  /** 条件判断任务的输出。 */
  Output?: ExecRuleTaskData | null;
}

/** 媒体质检任务结果类型 */
declare interface ScheduleQualityControlTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 媒体质检任务的输入。 */
  Input?: AiQualityControlTaskInput;
  /** 媒体质检任务的输出。 */
  Output?: QualityControlData | null;
  /** 任务执行进度。 */
  Progress?: number;
}

/** 编排视频识别任务结果类型 */
declare interface ScheduleRecognitionTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 识别任务的输入。 */
  Input?: AiRecognitionTaskInput;
  /** 识别任务的输出。 */
  Output?: AiRecognitionResult[];
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 编排视频审核任务结果类型 */
declare interface ScheduleReviewTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 审核任务的输入。 */
  Input?: AiContentReviewTaskInput;
  /** 审核任务的输出。 */
  Output?: AiContentReviewResult[] | null;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string | null;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string | null;
}

/** 编排智能字幕任务结果类型 */
declare interface ScheduleSmartSubtitleTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 识别任务的输入。 */
  Input?: SmartSubtitlesTaskInput;
  /** 识别任务的输出。 */
  Output?: SmartSubtitlesResult[];
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
}

/** 编排任务信息 */
declare interface ScheduleTask {
  /** 编排任务 ID。 */
  TaskId?: string;
  /** 任务流状态，取值：PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。 */
  ErrCode?: number;
  /** 源异常时返回对应异常Message，否则请使用各个具体任务的 Message。 */
  Message?: string;
  /** 媒体处理的目标文件信息。 */
  InputInfo?: MediaInputInfo | null;
  /** 原始视频的元信息。 */
  MetaData?: MediaMetaData | null;
  /** 编排任务输出。 */
  ActivityResultSet?: ActivityResult[] | null;
}

/** 编排详情。 */
declare interface SchedulesInfo {
  /** 编排唯一标识。 */
  ScheduleId?: number;
  /** 编排名称。 */
  ScheduleName?: string | null;
  /** 编排类型，可选值： Preset：系统预置编排；Custom：用户自定义编排。 */
  Type?: string | null;
  /** 编排状态，取值范围：Enabled：已启用，Disabled：已禁用。 */
  Status?: string | null;
  /** 编排绑定的触发规则。 */
  Trigger?: WorkflowTrigger | null;
  /** 编排任务列表。 */
  Activities?: Activity[] | null;
  /** 媒体处理的文件输出存储位置。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 媒体处理生成的文件输出的目标目录。 */
  OutputDir?: string | null;
  /** 任务的事件通知配置。 */
  TaskNotifyConfig?: TaskNotifyConfig | null;
  /** 创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string | null;
  /** 最后编辑时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string | null;
  /** 资源ID，对于没有关联资源ID的，用账号主资源ID填充。 */
  ResourceId?: string | null;
}

/** 去划痕配置 */
declare interface ScratchRepairConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 强度，取值范围：0.0~1.0。默认：0.0。 */
  Intensity?: number | null;
}

/** 视频检索的检索结果 */
declare interface SearchTaskResult {
  /** 视频在本次检索中的得分，得分越高和检索值越相似，取值范围[0,1] */
  Score?: number | null;
  /** 检索获得的视频ID */
  VideoId?: string | null;
}

/** 视频检索的检索输入 */
declare interface SearchValueInput {
  /** 检索输入的类型，目前支持：Text：文本检索 */
  SearchValueType: string;
  /** 当SearchValueType为Text时有效且必填，用于检索视频的文本 */
  TextInput?: string | null;
}

/** 安全组信息。 */
declare interface SecurityGroupInfo {
  /** 安全组 ID。 */
  Id?: string;
  /** 安全组名称。 */
  Name?: string;
  /** 白名单列表。 */
  Whitelist?: string[];
  /** 绑定的输入流列表。 */
  OccupiedInputs?: string[] | null;
  /** 安全组地址。 */
  Region?: string;
  /** 绑定的输出流列表。 */
  OccupiedOutputs?: string[] | null;
}

/** SourceLocation垫片配置。 */
declare interface SegmentDeliverInfo {
  /** 默认内容源地址。 */
  DefaultSegmentUrl?: string;
  /** 自定义服务器地址。 */
  NameServers?: NameServer[];
}

/** 智能拆条片段。 */
declare interface SegmentRecognitionItem {
  /** 置信度。 */
  Confidence?: number;
  /** 片段起始时间偏移。 */
  StartTimeOffset?: number;
  /** 片段结束时间偏移。 */
  EndTimeOffset?: number;
  /** 拆条片段URL。 */
  SegmentUrl?: string;
  /** 拆条片段封面。 */
  CovImgUrl?: string;
  /** 分段标题。 */
  Title?: string;
  /** 分段概要。 */
  Summary?: string;
  /** 分段关键词。 */
  Keywords?: string[];
  /** 直播切片对应直播起始时间点，采用 ISO 日期格式。 */
  BeginTime?: string;
  /** 直播切片对应直播结束时间点，采用 ISO 日期格式。 */
  EndTime?: string;
  /** 直播拆条用，音频url。 */
  AudioUrl?: string;
  /** 直播拆条用，音频对应起始时间戳； */
  AudioBeginTime?: number;
  /** 直播拆条用，音频对应结束时间戳。 */
  AudioEndTime?: number;
  /** 直播拆条用，人物位置参考信息用于横转竖。 */
  PersonPositionUrl?: string;
  /** 指定人物ID。 */
  PersonId?: string;
}

/** 切片特殊配置信息。 */
declare interface SegmentSpecificInfo {
  /** 启动分片时长开关，可选值：on：打开off：关闭默认off */
  Switch?: string | null;
  /** 启动时分片时长，单位：秒 */
  FragmentTime?: number | null;
  /** 生效分片数，表示前FragmentEndNum个分片以FragmentTime时长切片，取值>=1 */
  FragmentEndNum?: number | null;
}

/** 字幕OCR提取框选区域配置 */
declare interface SelectingSubtitleAreasConfig {
  /** 自动选择自定义区域。对选定区域，利用AI模型自动检测其中存在的选择目标并提取。 */
  AutoAreas?: EraseArea[];
  /** 示例视频或图片的宽，单位像素值 */
  SampleWidth?: number;
  /** 示例视频或图片的高，单位像素值 */
  SampleHeight?: number;
}

/** 细节增强配置 */
declare interface SharpEnhanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 强度，取值范围：0.0~1.0。默认：0.0。 */
  Intensity?: number | null;
}

/** SimpleAes 加密信息。 */
declare interface SimpleAesDrm {
  /** 请求解密秘钥uri地址。 */
  Uri: string | null;
  /** 加密key(十六进制32字节字符串)。 */
  Key: string | null;
  /** 加密初始化向量(十六进制32字节字符串)。 */
  Vector?: string | null;
}

/** 线性组装频道垫片配置。 */
declare interface SlateInfo {
  /** source location的ID。 */
  SourceLocationId?: string;
  /** 对应的vod垫片内容源名称。 */
  VodSourceName?: string;
}

/** 智能擦除模板隐私保护配置 */
declare interface SmartErasePrivacyConfig {
  /** 隐私保护擦除方式。- blur 模糊- mosaic 马赛克 */
  PrivacyModel: string;
  /** 隐私保护目标，（在API Explorer上使用时无需传入数组，添加相应项并填入对应值即可）。- face 人脸- plate 车牌 */
  PrivacyTargets: string[];
}

/** 智能擦除模板去字幕配置 */
declare interface SmartEraseSubtitleConfig {
  /** 字幕擦除方式。自动擦除：通过AI模型自动识别视频中的字幕文本内容，进行无痕化擦除，生成新的视频。但画面干扰、特殊字幕样式可能会带来一定漏擦误擦问题，可以通过指定区域擦除处理。当使用自动擦除时，若您不指定AutoAreas，将对默认区域（画面中下部）进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。指定区域擦除：若您的字幕位置较固定，建议您直接指定擦除区域，最大程度减少漏擦的情况。当您选择指定区域擦除时，请在CustomAreas中至少传入一个指定区域。auto 自动擦除custom 指定区域擦除 */
  SubtitleEraseMethod: string;
  /** 字幕擦除模型。标准版（推荐）：若您的字幕样式标准，通常建议选择该版本，细节无痕化效果更好。区域版：若您的字幕存在花体、阴影、动效等特殊样式，建议选择区域版，擦除面积更大，但细节效果不如标准版。standard 标准模型area 区域模型 */
  SubtitleModel: string;
  /** 是否开启OCR字幕提取，默认取OFF。当且仅当SubtitleEraseMethod取auto时支持开启OCR字幕提取，开启后将识别自动擦除区域内出现时间最长且最稳定的文字区域为字幕区域，对字幕区域中的文字进行提取和擦除。ON 开启OFF 关闭 */
  OcrSwitch?: string;
  /** 字幕语言，用于指导OCR识别，默认取zh_en；仅当OcrSwitch取"ON"时生效。zh_en 中英文multi 其他其他具体支持识别如下语言：中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语 */
  SubtitleLang?: string;
  /** 字幕文件格式，默认取vtt；仅当OcrSwitch取"ON"时生效。srt srt格式vtt WebVTT格式当填写SubtitleEmbedId时可以取值空字符串，表示不输出字幕文件 */
  SubtitleFormat?: string;
  /** 是否开启字幕翻译，默认取OFF；仅当OcrSwitch取"ON"时生效。ON 开启OFF 关闭 */
  TransSwitch?: string;
  /** 字幕翻译目标语言，默认取en；仅当TransSwitch取"ON"时生效。当前支持以下语言：zh：简体中文en：英语ja：日语ko：韩语fr：法语es：西班牙语it：意大利语de：德语tr：土耳其语ru：俄语pt：葡萄牙语vi：越南语id：印度尼西亚语ms：马来语th：泰语ar：阿拉伯语hi：印地语 */
  TransDstLang?: string;
  /** 自动擦除自定义区域。对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  AutoAreas?: EraseArea[];
  /** 指定擦除自定义区域。对选定区域，在选定时间段内不进行检测识别直接进行擦除。注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  CustomAreas?: EraseTimeArea[];
  /** 字幕压制模板id，只有开启OCR翻译时可以填写 */
  SubtitleEmbedId?: number;
  /** 压制配置，默认开启1, 把字幕压制回原字幕位置。只有开启OCR翻译时可以填写，取0时表示不开启压回原位 */
  UseOriginalPos?: number;
  /** 压制配置，默认开启1, 开启后使用原字幕字号。只有开启OCR翻译时可以填写，取0时表示不使用原字号 */
  UseOriginalSize?: number;
}

/** 智能擦除任务 */
declare interface SmartEraseTaskInput {
  /** 智能擦除模板id。 */
  Definition?: number;
  /** 智能擦除自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能擦除参数。 */
  RawParameter?: RawSmartEraseParameter | null;
  /** 智能擦除自定义参数，当 Definition 不填 0 时有效。 当填写了该结构中的部分擦除参数时，将使用填写的参数覆盖智能擦除模板中的参数。 该参数用于高度定制场景，建议您仅使用 Definition 指定智能擦除参数。 */
  OverrideParameter?: OverrideEraseParameter;
  /** 文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}**注意**：目前不支持`BatchProcessMedia`接口。 */
  OutputObjectPath?: string;
}

/** 智能擦除任务结果 */
declare interface SmartEraseTaskResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误信息。 */
  Message?: string;
  /** 智能擦除输入。 */
  Input?: SmartEraseTaskInput | null;
  /** 智能擦除任务输出。 */
  Output?: AiAnalysisTaskDelLogoOutput | null;
  /** 任务进度。 */
  Progress?: number;
  /** 任务开始执行的时间，采用 ISO 日期格式。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string;
}

/** 智能擦除模板详情 */
declare interface SmartEraseTemplateItem {
  /** 智能擦除模板唯一标识 */
  Definition?: number;
  /** 智能擦除模板名称 */
  Name?: string;
  /** 智能擦除模板描述信息 */
  Comment?: string;
  /** 模板类型，取值范围：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 擦除类型- subtitle 去字幕- watermark 去水印- privacy 隐私保护 */
  EraseType?: string;
  /** 字幕擦除配置 */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig | null;
  /** 水印擦除配置 */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig | null;
  /** 隐私保护配置 */
  ErasePrivacyConfig?: SmartErasePrivacyConfig | null;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 智能擦除预设模板别名 */
  AliasName?: string;
}

/** 智能擦除模板去水印配置 */
declare interface SmartEraseWatermarkConfig {
  /** 水印擦除方式。**自动擦除：**通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。**指定区域擦除：**针对位置较固定的静态水印，建议您直接指定擦除区域。当您选择指定区域擦除时，请至少传入一个指定区域。- auto 自动擦除- custom 指定区域擦除 */
  WatermarkEraseMethod: string;
  /** 水印擦除模型。基础版：效果一般，性价比高，适合动画或背景较干净的视频。高级版：效果更好，适合短剧等现实风格视频。- basic 基础版- advanced 高级版 */
  WatermarkModel: string;
  /** 自动擦除自定义区域。对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。注意，当擦除方式为custom时，此参数将不会生效。修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  AutoAreas?: EraseArea[];
  /** 指定擦除自定义区域。对选定区域，在选定时间段内不进行检测识别直接进行擦除。注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  CustomAreas?: EraseTimeArea[];
}

/** 语音全文识别结果。 */
declare interface SmartSubtitleTaskAsrFullTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 语音全文识别任务输入信息。 */
  Input?: SmartSubtitleTaskResultInput | null;
  /** 语音全文识别任务输出信息。 */
  Output?: SmartSubtitleTaskAsrFullTextResultOutput | null;
  /** 任务进度。 */
  Progress?: number | null;
}

/** 语音全文识别结果。 */
declare interface SmartSubtitleTaskAsrFullTextResultOutput {
  /** 语音全文识别片段列表。 */
  SegmentSet?: SmartSubtitleTaskAsrFullTextSegmentItem[] | null;
  /** 字幕文件路径 */
  Path?: string;
  /** 字幕文件地址。 */
  SubtitlePath?: string;
  /** 识别字幕结果信息。 */
  SubtitleInfo?: SubtitleResult;
  /** 字幕文件存储位置。 */
  OutputStorage?: TaskOutputStorage;
}

/** 语音全文识别片段。 */
declare interface SmartSubtitleTaskAsrFullTextSegmentItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别文本。 */
  Text?: string;
  /** 字词时间戳信息。 */
  Wordlist?: WordResult[] | null;
  /** 说话人ID（如启用说话人识别） */
  SpeakerId?: string;
}

/** 智能字幕输出信息 */
declare interface SmartSubtitleTaskBatchOutput {
  /** 任务进度。 */
  Progress?: number;
  /** 任务状态，有 PROCESSING，SUCCESS，WAITING 和 FAIL 四种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrCodeExt?: string;
  /** 错误信息。 */
  Message?: string;
  /** 翻译任务输出信息。 */
  TransTextTask?: SmartSubtitleTaskTransTextResultOutput | null;
  /** 语音全文识别任务输出信息。 */
  AsrFullTextTask?: SmartSubtitleTaskAsrFullTextResultOutput | null;
}

/** 智能字幕全文识别结果。 */
declare interface SmartSubtitleTaskFullTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 智能字幕任务输入信息。 */
  Input?: SmartSubtitleTaskResultInput | null;
  /** 智能字幕任务输出信息。 */
  Output?: SmartSubtitleTaskTextResultOutput | null;
  /** 任务进度。 */
  Progress?: number | null;
}

/** 智能字幕识别片段。 */
declare interface SmartSubtitleTaskFullTextSegmentItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别文本。 */
  Text?: string;
  /** 翻译文本。 */
  Trans?: string;
  /** 说话人ID */
  SpeakerId?: string;
}

/** 智能字幕翻译的输入。 */
declare interface SmartSubtitleTaskResultInput {
  /** 智能字幕模板 ID。 */
  Definition?: number;
  /** 智能字幕自定义参数，当 Definition 填 0 时有效。该参数用于高度定制场景，建议您优先使用 Definition 指定智能字幕参数。 */
  RawParameter?: RawSmartSubtitleParameter | null;
  /** 扩展参数。 */
  UserExtPara?: string;
}

/** 智能字幕识别结果。 */
declare interface SmartSubtitleTaskTextResultOutput {
  /** 智能字幕识别片段列表。 */
  SegmentSet?: SmartSubtitleTaskFullTextSegmentItem[] | null;
  /** 识别字幕结果 */
  RecognizeSubtitleResult?: SubtitleResult[] | null;
  /** 翻译字幕结果 */
  TransSubtitleResult?: SubtitleResult[] | null;
  /** 字幕文件存储位置 */
  OutputStorage?: TaskOutputStorage | null;
}

/** 翻译结果。 */
declare interface SmartSubtitleTaskTransTextResult {
  /** 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。 */
  Status?: string;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369) 列表。 */
  ErrCodeExt?: string;
  /** 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。 */
  ErrCode?: number;
  /** 错误信息。 */
  Message?: string;
  /** 翻译任务输入信息。 */
  Input?: SmartSubtitleTaskResultInput | null;
  /** 翻译任务输出信息。 */
  Output?: SmartSubtitleTaskTransTextResultOutput | null;
  /** 任务进度。 */
  Progress?: number | null;
}

/** 翻译结果。 */
declare interface SmartSubtitleTaskTransTextResultOutput {
  /** 翻译片段列表。 */
  SegmentSet?: SmartSubtitleTaskTransTextSegmentItem[] | null;
  /** 字幕文件地址。 */
  SubtitlePath?: string;
  /** 智能字幕结果存储信息。 */
  OutputStorage?: TaskOutputStorage;
  /** 字幕文件路径。 */
  Path?: string;
  /** 多语言翻译时返回翻译结果。 */
  SubtitleResults?: SubtitleTransResultItem[];
}

/** 翻译片段。 */
declare interface SmartSubtitleTaskTransTextSegmentItem {
  /** 识别片段置信度。取值：0~100。 */
  Confidence?: number;
  /** 识别片段起始的偏移时间，单位：秒。 */
  StartTimeOffset?: number;
  /** 识别片段终止的偏移时间，单位：秒。 */
  EndTimeOffset?: number;
  /** 识别文本。 */
  Text?: string;
  /** 翻译文本。 */
  Trans?: string;
  /** 字词时间戳信息。 */
  Wordlist?: WordResult[] | null;
  /** 说话人ID（如启用说话人识别） */
  SpeakerId?: string;
}

/** 智能字幕模板详情 */
declare interface SmartSubtitleTemplateItem {
  /** 智能字幕模板唯一标识 */
  Definition?: number;
  /** 智能字幕模板名称 */
  Name?: string | null;
  /** 智能字幕模板描述信息 */
  Comment?: string | null;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string | null;
  /** ASR热词库参数 */
  AsrHotWordsConfigure?: AsrHotWordsConfigure | null;
  /** 模板关联热词库名称 */
  AsrHotWordsLibraryName?: string | null;
  /** 智能字幕视频源语言列表：zh：简体中文yue：中文粵语zh-PY：中英粤zh_medical：中文医疗zh_dialect：中文方言prime_zh：中英方言zh_en：中英en：英语ja：日语ko：韩语fr：法语es：西班牙语it：意大利语de：德语tr：土耳其语ru：俄语pt：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）vi：越南语id：印度尼西亚语ms：马来语th：泰语ar：阿拉伯语hi：印地语fil：菲律宾语auto：自动识别（仅在纯字幕翻译中支持） */
  VideoSrcLanguage?: string;
  /** 智能字幕文件格式vtt: WebVTT 格式srt: SRT格式original：与源字幕文件一致（用于纯字幕翻译模板）不填或填空：不生成字幕文件 */
  SubtitleFormat?: string | null;
  /** 智能字幕字幕语言类型0: 源语言1: 翻译语言2: 源语言+翻译语言当TranslateSwitch为OFF时仅支持取0当TranslateSwitch为ON时仅支持取1或2 */
  SubtitleType?: number;
  /** 字幕翻译开关ON: 开启翻译OFF: 关闭翻译 */
  TranslateSwitch?: string | null;
  /** 字幕翻译目标语言当TranslateSwitch为ON的时候生效zh：简体中文zh-TW：繁体中文en：英语ja：日语ko：韩语fr：法语es：西班牙语it：意大利语de：德语tr：土耳其语ru：俄语pt：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）vi：越南语id：印度尼西亚语ms：马来语th：泰语ar：阿拉伯语hi：印地语fil：菲律宾语注意：多语言方式，则使用 / 分割，如：en/ja，表示英语和日语。 */
  TranslateDstLanguage?: string | null;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
  /** 智能字幕预设模板别名 */
  AliasName?: string | null;
  /** 字幕处理类型：0：ASR识别字幕1：纯字幕翻译2: OCR识别字幕 */
  ProcessType?: number;
  /** 字幕OCR提取框选区域配置信息 */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig | null;
  /** 字幕压制模板id */
  SubtitleEmbedId?: number;
  /** 说话人识别模式，可选值：0：表示不开启说话人识别；1：表示开启说话人识别；默认值：0 */
  SpeakerMode?: number;
  /** 说话人识别输出到字幕文件，可选值：0：表示不输出到字幕文件；1：表示输出到vtt字幕文件注意：使用此参数SpeakerMode的值不能为0；默认值：0 */
  SpeakerLabel?: number;
}

/** 智能字幕结果。 */
declare interface SmartSubtitlesResult {
  /** 任务的类型，取值范围：- AsrFullTextRecognition：语音全文识别- TransTextRecognition：语音翻译- PureSubtitleTrans: 纯字幕翻译- OcrFullTextRecognition：文字提取字幕 */
  Type?: string;
  /** 语音全文识别结果，当 Type 为 AsrFullTextRecognition 时有效。 */
  AsrFullTextTask?: SmartSubtitleTaskAsrFullTextResult | null;
  /** 翻译结果，当 Type 为TransTextRecognition 时有效。 */
  TransTextTask?: SmartSubtitleTaskTransTextResult | null;
  /** 当翻译类型为：PureSubtitleTrans 是返回纯字幕文件翻译结果。 */
  PureSubtitleTransTask?: PureSubtitleTransResult | null;
  /** 文字提取字幕结果，当 Type 为 OcrFullTextRecognition 时有效。 */
  OcrFullTextTask?: SmartSubtitleTaskFullTextResult | null;
}

/** 智能字幕输入结构体 */
declare interface SmartSubtitlesTaskInput {
  /** 智能字幕模板 ID 。 */
  Definition?: number;
  /** 用户扩展字段，一般场景不用填。 */
  UserExtPara?: string;
  /** 智能字幕自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能字幕参数。 */
  RawParameter?: RawSmartSubtitleParameter | null;
  /** 媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。 **注意**：当InputInfo.Type为URL时，该参数是必填项。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 生成字幕文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。相对路径示例:- 文件名_{变量名}.{format}- 文件名.{format}绝对路径示例：- /自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径: `{inputName}_smartsubtitle_{definition}.{format}`。 */
  OutputObjectPath?: string;
}

/** 对视频按指定时间点截图任务输入参数类型 */
declare interface SnapshotByTimeOffsetTaskInput {
  /** 指定时间点截图模板 ID。 */
  Definition: number;
  /** 截图时间点列表，时间点支持 s、% 两种格式：当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；当字符串以 % 结尾，表示时间点为视频时长的百分比大小，如10%表示时间点为视频前第10%的时间。 */
  ExtTimeOffsetSet?: string[];
  /** 截图时间点列表，单位为秒。此参数已不再建议使用，建议您使用 ExtTimeOffsetSet 参数。 */
  TimeOffsetSet?: number[];
  /** 水印列表，支持多张图片或文字水印，最大可支持 10 张。 */
  WatermarkSet?: WatermarkInput[];
  /** 时间点截图后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 时间点截图后图片文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}_snapshotByTimeOffset_{definition}_{number}.{format}。 */
  OutputObjectPath?: string;
  /** 时间点截图后输出路径中的{number}变量的规则。 */
  ObjectNumberFormat?: NumberFormat | null;
  /** 扩展参数。 */
  ExtInfo?: string;
}

/** 时间点截图模板详情 */
declare interface SnapshotByTimeOffsetTemplate {
  /** 时间点截图模板唯一标识。 */
  Definition?: number;
  /** 模板类型，取值范围：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 时间点截图模板名称。 */
  Name?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 图片格式。 */
  Format?: string;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充；white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充；gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

/** 线性组装Location告警信息 */
declare interface SourceAlert {
  /** Source ID。 */
  SourceId?: string;
  /** Source名称。 */
  SourceName?: string;
  /** 告警事件码。 */
  Code?: number;
  /** 告警分类。 */
  Category?: string;
  /** 告警消息。 */
  Message?: string;
  /** 更新时间。 */
  LastModifiedTime?: number;
}

/** 源信息。 */
declare interface SourceInfo {
  /** 名称。 */
  Name?: string;
  /** source类型，区分直播Live和点播Vod。 */
  Type?: string;
  /** 源配置。 */
  PackageConf?: SourcePackageConf[];
  /** ID。 */
  Id?: string;
  /** 创建时间戳。 */
  CreateTime?: number;
  /** 更新时间戳。 */
  UpdateTime?: number;
  /** Region。 */
  Region?: string;
  /** 源标签 */
  SourceTags?: SourceTag[];
}

/** SourceLocation配置信息。 */
declare interface SourceLocationInfo {
  /** ID，唯一标识。 */
  Id?: string;
  /** SourceLocation名称。 */
  Name?: string;
  /** 地域。 */
  Region?: string;
  /** BaseUrl信息。 */
  BaseUrl?: string;
  /** 是否开启补片。 */
  SegmentDeliverEnable?: boolean;
  /** 补片配置。 */
  SegmentDeliverConf?: SegmentDeliverInfo;
  /** 绑定的直播source id列表。 */
  AttachedLiveSources?: string[];
  /** 绑定的点播source id列表。 */
  AttachedVodSources?: string[];
  /** source location创建时间，Unix时间戳。 */
  CreateTime?: number;
  /** source location最近一次修改时间，Unix时间戳。 */
  UpdateTime?: number;
  /** 是否开启package分发分片，默认开启。 */
  SegmentDeliverUsePackageEnable?: boolean;
}

/** 源文件信息。 */
declare interface SourcePackageConf {
  /** group名称，当channel为Linear模式并且选择了vod source的时候，该group 名称和channel output的输出组名称对应。 */
  GroupName?: string;
  /** 类型，区分HLS和DASH，可选值：HLS、DASH。 */
  Type?: string;
  /** 访问路径。 */
  Path?: string;
}

/** type SourceTag struct {	Key string `json:"Key"`	Value string `json:"Value"`} */
declare interface SourceTag {
  /** sourcetag的key，支持1-50位的大写字母、数字、下划线、中划线 */
  Key?: string;
  /** sourcetag的value，支持1-200位的字母、数字下划线、中划线、英文句号、百分号（%） */
  Value?: string;
}

/** 空间音频配置 */
declare interface SpatialAudioConfig {
  /** 能力配置开关枚举值：ON： 开启OFF： 关闭默认值：OFF */
  Switch?: string;
  /** 空间音频类型枚举值：premium_immersive： 臻品全景声默认值：premium_immersive */
  Type?: string | null;
}

/** 角色列表 */
declare interface Speakers {
  /** 角色唯一标识 */
  SpeakerId: string;
  /** 绑定的音色 ID */
  VoiceId: string;
  /** 性别：male / female，默认 male */
  Gender?: string;
  /** 年龄段：child / teenager / youth / middle_aged/ senior，默认 youth */
  AgeGroup?: string;
  /** 角色描述 */
  Description?: string;
  /** 角色人名术语表 */
  NameTerms?: TermBase[];
}

/** 指定规格任务统计数据。 */
declare interface SpecificationDataItem {
  /** 任务规格。 */
  Specification: string;
  /** 统计数据。 */
  Data: TaskStatDataItem[];
}

/** FairPlay，WideVine，PlayReady 等Drm加密方式。 */
declare interface SpekeDrm {
  /** 资源标记，该字段内容为用户自定义；支持1-128个字符的数字、字母、下划线(_)、中划线(-)。该字段对应Speke请求中的cid字段。注：不同DRM厂商对该字段的限制有所区别（如：华曦达不支持该字段带_），具体规则请与DRM厂商进行确认。 */
  ResourceId: string;
  /** DRM厂商访问地址，该字段内容从DRM厂商获取。注: 不同DRM厂商对子流的数量限制不一样，如 PallyCon 限制不能超过5条子流，DRMtoday厂商最多仅支持9条子流加密 */
  KeyServerUrl: string;
  /** 加密初始化向量(十六进制32字节字符串)，该字段内容为用户自定义。 */
  Vector: string;
  /** 加密方式，可选值：cbcs：PlayReady，Widevine，FairPlay，WideVine+FairPlay，Widevine+Playready，Playready+Fairplay，Widevine+Playready+Fairplay支持；cenc：PlayReady，Widevine，Widevine+Playready支持；若不填FairPlay 默认cbcs;PlayReady，Widevine 默认cenc;WideVine+FairPlay，Playready+Fairplay，Widevine+Playready+Fairplay默认cbcs;Widevine+Playready默认cenc; */
  EncryptionMethod?: string;
  /** 子流加密规则，默认 preset0preset0：全部子流使用同一个key加密；preset1：每个子流使用不同的key加密； */
  EncryptionPreset?: string;
}

/** SpliceInsertInfo。 */
declare interface SpliceInsertInfo {
  /** EventID。 */
  EventID?: string;
  /** AvailNum。 */
  AvailNum?: string;
  /** AvailExpected。 */
  AvailExpected?: string;
  /** ProgramID。 */
  ProgramID?: string;
}

/** 媒体传输的地区信息。 */
declare interface StreamLinkRegionInfo {
  /** 媒体直传输的地区信息列表。 */
  Regions: RegionInfo[];
}

/** 选择指定的音轨或者视频输出 */
declare interface StreamSelector {
  /** 选择类型: PID | TRACK */
  SelectorType?: string;
  /** 根据 PID 配置选择器 */
  PidSelector?: PidSelector;
  /** 根据 Track 配置选择器 */
  TrackSelector?: TrackSelector;
}

/** 描述 URL 的完整信息 */
declare interface StreamUrlDetail {
  /** 会描述运营商信息等 */
  Label?: string;
  /** URL */
  Url?: string;
  /** Playback: 拉流播放地址； RelayDestination：转推目的地址；SourceCaptureUrl：回源拉流地址；IngestEndpoint：推流地址 */
  Type?: string;
}

/** 自动探测硬字幕区域中，表示字幕区域坐标的数据结构。同时包含置信度。 */
declare interface SubtitleArea {
  /** 检测到的字幕区域 */
  Area?: EraseArea;
  /** 检测区域的置信度取值范围：[0, 100] */
  Confidence?: number;
}

/** 字幕压制模块背景配置 */
declare interface SubtitleBoardConfig {
  /** 字幕压制模块背景配置开关，0关闭，1开启，默认0 */
  SubtitleBoardConfigSwitch?: number;
  /** 字幕背景底板的x轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[-4096,4096]。- 百分比：N%，N范围：[-100,100]；例如10%表示字幕背景底板x坐标=10%*源视频宽度。默认值：0px。注意：坐标轴原点位于源视频的中轴线底部，字幕底板的基准点在其中轴线底部，参考下图： */
  BoardX?: number;
  /** BoardX单位, 0 像素，1百分比，默认为0，像素 */
  BoardXUnit?: number;
  /** 字幕背景底板的y轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕背景底板y坐标=10%*源视频高度。不传表示不开启字幕背景底板。注意：坐标轴原点位于源视频的中轴线底部，字幕背景底板的基准点在其中轴线底部，参考下图： */
  BoardY?: number;
  /** BoardY单位, 0 像素，1百分比，默认为0，像素 */
  BoardYUnit?: number;
  /** 底板的宽度，正整数。代表像素时，取值范围：[0,4096]。代表百分数时，[0, 100]。开启底板且不填此值时，默认源视频宽像素的90%。 */
  BoardWidth?: number;
  /** 底板的宽度单位，0 像素，1百分比，默认为0，像素 */
  BoardWidthUnit?: number;
  /** 底板的高度，正整数。代表像素时，取值范围：[0,4096]。代表百分数时，[0, 100]。开启底板且不填此值时，默认为源视频高像素的15%。 */
  BoardHeight?: number;
  /** 底板的高度单位，0 像素，1百分比，默认为0，像素 */
  BoardHeightUnit?: number;
  /** 底板颜色。格式：0xRRGGBB，默认值：0x000000（黑色）。 */
  BoardColor?: string;
  /** 字幕背景板透明度，取值范围：[0, 1]0：完全透明1：完全不透明默认值：0.8。 */
  BoardAlpha?: number;
}

/** 字幕压制模块配置 */
declare interface SubtitleEmbedConfig {
  /** 字体类型，支持：hei.ttf：黑体song.ttf：宋体kai.ttf（推荐）或 simkai.ttf：楷体msyh.ttf：微软雅黑msyhbd.ttf：微软雅黑加粗hkjgt.ttf：华康金刚体dhttx.ttf：典黑体特细xqgdzt.ttf：喜鹊古字典体qpcyt.ttf：巧拼超圆体arial.ttf：仅支持英文dinalternate.ttf：DIN Alternate Boldhelveticalt.ttf：Helveticahelveticains.ttf：Helvetica Inserattrajanpro.ttf：TrajanPro-Boldkorean.ttf：韩语japanese.ttf：日语thai.ttf：泰语roboto.ttf：Robotonotosans.ttf：NotoSansnotosansthai.ttf：泰语NotoSansThaisarabun.ttf：泰语Sarabunkanit.ttf：泰语Kanitcharmonman.ttf：泰语Charmonmannotonaskharabic.ttf：阿拉伯语NotoNaskhArabicnotosansdevanagari.ttf：印度语NotoSansDevanagarinotosanstc.ttf：粤语思源黑体NotoSansTCnotosanskr.ttf：韩语NotoSansKRgothica1.ttf：韩语GothicA1nanummyeongjo.ttf：韩语NanumMyeongjonotosansjp.ttf：日语NotoSansJPnotoserifjp.ttf：日语NotoSerifJPshipporimincho.ttf：日语ShipporiMincho默认：hei.ttf 黑体。注意：楷体推荐使用kai.ttf填了FontPath时FontPath优先 */
  FontType?: string;
  /** 自定义字体文件url地址，和CosInputInfo二选一 */
  FontPath?: string;
  /** 自定义字体文件cos地址 */
  CosInputInfo?: CosInputInfo;
  /** 字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：- 像素：Npx，N范围：(0,4096]。- 百分比：N%，N范围：(0,100]；例如10%表示字幕字体大小=10%*源视频高度。不填且字幕文件无设置时，默认源视频高度的5%。 */
  FontSize?: number;
  /** FontSize单位, 0 像素，1百分比，默认为0，像素 */
  FontSizeUnit?: number;
  /** 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。 */
  FontColor?: string;
  /** 文字透明度，取值范围：(0, 1]0：完全透明1：完全不透明默认值：1。 */
  FontAlpha?: number;
  /** 字幕x轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[-4096,4096]。- 百分比：N%，N范围：[-100,100]；例如10%表示字幕x坐标=10%*源视频宽度。默认值：0px。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图： */
  PosX?: number;
  /** PosX单位, 0 像素，1百分比，默认为0，像素 */
  PosXUnit?: number;
  /** 字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%源视频高度。默认值：源视频高度4%。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图： */
  PosY?: number;
  /** PosY单位, 0 像素，1百分比，默认为0，像素 */
  PosYUnit?: number;
  /** 背景配置 */
  SubtitleBoardConfig?: SubtitleBoardConfig;
  /** 排列配置 */
  SubtitleLayoutConfig?: SubtitleLayoutConfig;
  /** 文字描边配置 */
  SubtitleOutlineConfig?: SubtitleOutlineConfig;
  /** 文字阴影配置 */
  SubtitleShadowConfig?: SubtitleShadowConfig;
  /** 源视频尺寸的宽，单位像素值 */
  SampleWidth?: number;
  /** 源视频尺寸的高，单位像素值 */
  SampleHeight?: number;
}

/** 字幕压制模板详情 */
declare interface SubtitleEmbedTemplateItem {
  /** 字幕压制模板唯一标识 */
  Definition?: number;
  /** 字幕压制模板名称 */
  Name?: string | null;
  /** 字幕压制模板描述信息 */
  Comment?: string | null;
  /** 模板类型，取值范围：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string | null;
  /** 删除标记，0 未删除 1 删除 */
  DeleteTag?: number;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 字幕压制模块配置 */
  SubtitleEmbedConfig?: SubtitleEmbedConfig;
  /** 字幕压制模板英文名称 */
  AliasName?: string | null;
}

/** 字幕压制模块字幕排列配置 */
declare interface SubtitleLayoutConfig {
  /** 字幕排列配置开关，0关闭，1开启，默认0 */
  SubtitleLayoutConfigSwitch?: number;
  /** 行间距。正整数。- 代表像素值时， [0, 1000]。- 代表百分数时，[0, 100]。不填默认0。 */
  LineSpacing?: number;
  /** LineSpacing单位，0 像素，1百分比，默认为0，像素 */
  LineSpacingUnit?: number;
  /** 对齐方式，取值：top: 顶部对齐，字幕顶部按位置固定，底部随行数变化。bottom: 底部对齐，字幕底部按位置固定，顶部随行数变化。不填默认底部对齐。 */
  Alignment?: string;
}

/** 字幕压制模块文字描边配置 */
declare interface SubtitleOutlineConfig {
  /** 文字描边配置开关，0关闭，1开启，默认0 */
  SubtitleOutlineConfigSwitch?: number;
  /** 描边宽度，默认单位像素，底层默认值为源视频高度的0.3% */
  OutlineWidth?: number;
  /** 描边宽度单位，0 像素，1百分比，默认为0，像素 */
  OutlineWidthUnit?: number;
  /** 描边颜色。6位16进制RGB。不填默认黑色。 */
  OutlineColor?: string;
  /** 描边透明度。(0，1] 正浮点数。不填默认1，完全不透明 */
  OutlineAlpha?: number;
}

/** 字幕位置信息 */
declare interface SubtitlePosition {
  /** 居中位置时Y的坐标值 */
  CenterY?: number;
}

/** 智能字幕结果 */
declare interface SubtitleResult {
  /** 字幕文件语言 */
  Language?: string;
  /** 处理是否成功 */
  Status?: string;
  /** 字幕文件路径。 */
  Path?: string;
  /** 字幕压制视频路径。 */
  SubtitleEmbedPath?: string;
  /** 字幕文件FileId。 */
  SubtitleFileId?: string;
  /** 字幕压制视频FileId。 */
  SubtitleEmbedFileId?: string;
}

/** 字幕压制模块文字阴影配置 */
declare interface SubtitleShadowConfig {
  /** 文字阴影配置开关，0关闭，1开启，默认0 */
  SubtitleShadowConfigSwitch?: number;
  /** 阴影宽度，默认单位像素，底层默认值为0，无阴影 */
  ShadowWidth?: number;
  /** 阴影宽度单位， 0 像素，1百分比，默认为0，像素 */
  ShadowWidthUnit?: number;
  /** 阴影颜色。6位16进制RGB。不填默认黑色（有设置阴影的情况下） */
  ShadowColor?: string;
  /** 阴影透明度。(0，1] 正浮点数。不填默认1，完全不透明（有设置阴影的情况下） */
  ShadowAlpha?: number;
}

/** 字幕流配置参数。 */
declare interface SubtitleTemplate {
  /** 要压制到视频中的字幕文件地址。 */
  Path?: string | null;
  /** 指定要压制到视频中的字幕轨道，Streamindex的取值从0开始，0表示使用源视频中的第一条字幕轨。如果指定了Path，则优先使用Path。Path 和 StreamIndex 至少指定一个。注意：StreamIndex必须与源文件中的字幕轨索引一致。例如，源文件中的字幕轨为stream#0:3，则StreamIndex应为3，否则可能导致任务处理失败。 */
  StreamIndex?: number | null;
  /** 要压制到视频中的字幕文件的输入信息，目前仅支持存储在COS的字幕文件 */
  SubtitleFileInput?: MediaInputInfo | null;
  /** 压制字幕字体文件的输入信息，目前仅支持url和cos。都填时url优先于cos。填了FontFileInput时FontFileInput优先于FontType */
  FontFileInput?: MediaInputInfo;
  /** 字体类型，支持：hei.ttf：黑体song.ttf：宋体kai.ttf（推荐）或 simkai.ttf：楷体msyh.ttf：微软雅黑msyhbd.ttf：微软雅黑加粗hkjgt.ttf：华康金刚体dhttx.ttf：典黑体特细xqgdzt.ttf：喜鹊古字典体qpcyt.ttf：巧拼超圆体arial.ttf：仅支持英文dinalternate.ttf：DIN Alternate Boldhelveticalt.ttf：Helveticahelveticains.ttf：Helvetica Inserattrajanpro.ttf：TrajanPro-Boldkorean.ttf：韩语japanese.ttf：日语thai.ttf：泰语roboto.ttf：Robotonotosans.ttf：NotoSansnotosansthai.ttf：泰语NotoSansThaisarabun.ttf：泰语Sarabunkanit.ttf：泰语Kanitcharmonman.ttf：泰语Charmonmannotonaskharabic.ttf：阿拉伯语NotoNaskhArabicnotosansdevanagari.ttf：印度语NotoSansDevanagarinotosanstc.ttf：粤语思源黑体NotoSansTCnotosanskr.ttf：韩语NotoSansKRgothica1.ttf：韩语GothicA1nanummyeongjo.ttf：韩语NanumMyeongjonotosansjp.ttf：日语NotoSansJPnotoserifjp.ttf：日语NotoSerifJPshipporimincho.ttf：日语ShipporiMincho默认：hei.ttf 黑体。注意：楷体推荐使用kai.ttf填了FontFileInput时FontFileInput优先 */
  FontType?: string | null;
  /** 字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：- 像素：Npx，N范围：(0,4096]。- 百分比：N%，N范围：(0,100]；例如10%表示字幕字体大小=10%*源视频高度。不填且字幕文件无设置时，默认源视频高度的5%。 */
  FontSize?: string | null;
  /** 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。 */
  FontColor?: string | null;
  /** 文字透明度，取值范围：(0, 1]0：完全透明1：完全不透明默认值：1。 */
  FontAlpha?: number | null;
  /** 字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%源视频高度。默认值：源视频高度4%。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图： */
  YPos?: string | null;
  /** 字幕背景底板的y轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕背景底板y坐标=10%*源视频高度。不传表示不开启字幕背景底板。注意：坐标轴原点位于源视频的中轴线底部，字幕背景底板的基准点在其中轴线底部，参考下图： */
  BoardY?: string | null;
  /** 底板的宽度，正整数。代表像素时，取值范围：[0,4096]。代表百分数时，[0, 100]。开启底板且不填此值时，默认源视频宽像素的90%。 */
  BoardWidth?: number | null;
  /** 底板的高度，正整数。代表像素时，取值范围：[0,4096]。代表百分数时，[0, 100]。开启底板且不填此值时，默认为源视频高像素的15%。 */
  BoardHeight?: number | null;
  /** 底板颜色。格式：0xRRGGBB，默认值：0x000000（黑色）。 */
  BoardColor?: string | null;
  /** 字幕背景板透明度，取值范围：[0, 1]0：完全透明1：完全不透明默认值：0.8。 */
  BoardAlpha?: number | null;
  /** 描边宽度。浮点数。代表像素值时， [0, 1000]。代表百分数时，[0, 100]。不填默认源视频高度的0.3%。 */
  OutlineWidth?: number;
  /** 描边颜色。6位16进制RGB。不填默认黑色。 */
  OutlineColor?: string;
  /** 描边透明度。(0，1] 正浮点数。不填默认1，完全不透明 */
  OutlineAlpha?: number;
  /** 阴影宽度。浮点数。代表像素值时， [0, 1000]。代表百分数时，[0, 100]。不填默认无阴影。 */
  ShadowWidth?: number;
  /** 阴影颜色。6位16进制RGB。不填默认黑色（有设置阴影的情况下） */
  ShadowColor?: string;
  /** 阴影透明度。(0，1] 正浮点数。不填默认1，完全不透明（有设置阴影的情况下） */
  ShadowAlpha?: number;
  /** 行间距。正整数。代表像素值时， [0, 1000]。代表百分数时，[0, 100]。不填默认0。 */
  LineSpacing?: number;
  /** 对齐方式，取值：top: 顶部对齐，字幕顶部按位置固定，底部随行数变化。bottom: 底部对齐，字幕底部按位置固定，顶部随行数变化。不填默认底部对齐。 */
  Alignment?: string;
  /** 默认0。为1时BoardWidth代表百分之几，以视频宽为基准 */
  BoardWidthUnit?: number;
  /** 默认0。为1时BoardHeight代表百分之几，以视频高为基准 */
  BoardHeightUnit?: number;
  /** 默认0。为1时OutlineWidth代表百分之几，以视频高为基准 */
  OutlineWidthUnit?: number;
  /** 默认0。为1时ShadowWidth代表百分之几，以视频高为基准 */
  ShadowWidthUnit?: number;
  /** 默认0。为1时LineSpacing代表百分之几，以视频高为基准 */
  LineSpacingUnit?: number;
}

/** 字幕翻译输出结果 */
declare interface SubtitleTransResultItem {
  /** 翻译标识：SuccessError */
  Status?: string;
  /** 源语言（如"en"） */
  TransSrc?: string;
  /** 目标语言（如"zh"） */
  TransDst?: string;
  /** 字幕文件地址 */
  Path?: string;
  /** 翻译字幕压制视频路径。 */
  SubtitleEmbedPath?: string;
  /** 字幕文件FileId。 */
  SubtitleFileId?: string;
  /** 翻译字幕压制视频FileId */
  SubtitleEmbedFileId?: string;
}

/** 超分配置 */
declare interface SuperResolutionConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：lq：针对低清晰度有较多噪声视频的超分；hq：针对高清晰度视频超分。默认值：lq。 */
  Type?: string | null;
  /** 超分倍数，可选值：2：目前只支持 2 倍超分。默认值：2。 */
  Size?: number | null;
}

/** SVG水印模板输入参数 */
declare interface SvgWatermarkInput {
  /** 水印的宽度，支持 px，%，W%，H%，S%，L% 六种格式：当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素；当填 0px 且 Height 不为 0px 时，表示水印的宽度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的宽度取原始 SVG 图像的宽度；当字符串以 W% 结尾，表示水印 Width 为视频宽度的百分比大小，如 10W% 表示 Width 为视频宽度的 10%；当字符串以 H% 结尾，表示水印 Width 为视频高度的百分比大小，如 10H% 表示 Width 为视频高度的 10%；当字符串以 S% 结尾，表示水印 Width 为视频短边的百分比大小，如 10S% 表示 Width 为视频短边的 10%；当字符串以 L% 结尾，表示水印 Width 为视频长边的百分比大小，如 10L% 表示 Width 为视频长边的 10%；当字符串以 % 结尾时，含义同 W%。默认值为 10W%。 */
  Width?: string;
  /** 水印的高度，支持 px，W%，H%，S%，L% 六种格式：当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；当填 0px 且 Width 不为 0px 时，表示水印的高度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的高度取原始 SVG 图像的高度；当字符串以 W% 结尾，表示水印 Height 为视频宽度的百分比大小，如 10W% 表示 Height 为视频宽度的 10%；当字符串以 H% 结尾，表示水印 Height 为视频高度的百分比大小，如 10H% 表示 Height 为视频高度的 10%；当字符串以 S% 结尾，表示水印 Height 为视频短边的百分比大小，如 10S% 表示 Height 为视频短边的 10%；当字符串以 L% 结尾，表示水印 Height 为视频长边的百分比大小，如 10L% 表示 Height 为视频长边的 10%；当字符串以 % 结尾时，含义同 H%。默认值为 0px。 */
  Height?: string;
}

/** SVG水印模板输入参数 */
declare interface SvgWatermarkInputForUpdate {
  /** 水印的宽度，支持 px，%，W%，H%，S%，L% 六种格式：当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素；当填 0px 且 Height 不为 0px 时，表示水印的宽度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的宽度取原始 SVG 图像的宽度；当字符串以 W% 结尾，表示水印 Width 为视频宽度的百分比大小，如 10W% 表示 Width 为视频宽度的 10%；当字符串以 H% 结尾，表示水印 Width 为视频高度的百分比大小，如 10H% 表示 Width 为视频高度的 10%；当字符串以 S% 结尾，表示水印 Width 为视频短边的百分比大小，如 10S% 表示 Width 为视频短边的 10%；当字符串以 L% 结尾，表示水印 Width 为视频长边的百分比大小，如 10L% 表示 Width 为视频长边的 10%；当字符串以 % 结尾时，含义同 W%。默认值为 10W%。 */
  Width?: string;
  /** 水印的高度，支持 px，%，W%，H%，S%，L% 六种格式：当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；当填 0px 且 Width 不为 0px 时，表示水印的高度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的高度取原始 SVG 图像的高度；当字符串以 W% 结尾，表示水印 Height 为视频宽度的百分比大小，如 10W% 表示 Height 为视频宽度的 10%；当字符串以 H% 结尾，表示水印 Height 为视频高度的百分比大小，如 10H% 表示 Height 为视频高度的 10%；当字符串以 S% 结尾，表示水印 Height 为视频短边的百分比大小，如 10S% 表示 Height 为视频短边的 10%；当字符串以 L% 结尾，表示水印 Height 为视频长边的百分比大小，如 10L% 表示 Height 为视频长边的 10%；当字符串以 % 结尾时，含义同 H%。默认值为 0px。 */
  Height?: string;
}

/** 同步配音输出参数设置 */
declare interface SyncDubbingOutputOption {
  /** 合成结果输出类型枚举值：data： 音频base64编码url： 音频url，有效期24小时 */
  Type?: string;
}

/** 极速高清参数配置。 */
declare interface TEHDConfig {
  /** 极速高清类型，可选值：TEHD-100：极速高清-100（视频极速高清）。TEHD-200：极速高清-200（音频极速高清）。不填代表不启用极速高清。 */
  Type: string;
  /** 视频码率上限，当 Type 指定了极速高清类型时有效。不填或填0表示不设视频码率上限。 */
  MaxVideoBitrate?: number;
}

/** 极速高清参数配置。 */
declare interface TEHDConfigForUpdate {
  /** 极速高清类型，可选值：TEHD-100：极速高清-100（视频极速高清）。TEHD-200：极速高清-200（音频极速高清）。不填代表不修改。 */
  Type?: string | null;
  /** 视频码率上限，不填代表不修改。 */
  MaxVideoBitrate?: number | null;
}

/** 智能标签任务控制参数 */
declare interface TagConfigureInfo {
  /** 智能标签任务开关，可选值：ON：开启智能标签任务；OFF：关闭智能标签任务。 */
  Switch: string;
}

/** 智能标签任务控制参数 */
declare interface TagConfigureInfoForUpdate {
  /** 智能标签任务开关，可选值：ON：开启智能标签任务；OFF：关闭智能标签任务。 */
  Switch?: string;
}

/** 任务的事件通知配置。 */
declare interface TaskNotifyConfig {
  /** 通知类型，可选值：CMQ：已下线，建议切换到TDMQ-CMQTDMQ-CMQ：消息队列URL：指定URL时HTTP回调推送到 NotifyUrl 指定的地址，回调协议http+json，包体内容同解析事件通知接口的输出参数 SCF：不推荐使用，需要在控制台额外配置SCFAWS-SQS：AWS 队列，只适用于 AWS 任务，且要求同区域 注：不填或为空时默认 TDMQ-CMQ，如需采用其他类型需填写对应类型值；如果使用TDMQ-CMQ消息队列，任务回包过大可能会写入队列失败 */
  NotifyType?: string;
  /** 工作流通知的模式，可取值有 Finish 和 Change，不填代表 Finish。 */
  NotifyMode?: string;
  /** HTTP回调地址，NotifyType为URL时必填。 */
  NotifyUrl?: string;
  /** CMQ或TDMQ-CMQ 的模型，有 Queue 和 Topic 两种。 */
  CmqModel?: string;
  /** CMQ或TDMQ-CMQ 的园区，如 sh，bj 等。 */
  CmqRegion?: string;
  /** 当模型为 Topic 时有效，表示接收事件通知的 CMQ 或 TDMQ-CMQ 的主题名。 */
  TopicName?: string;
  /** 当模型为 Queue 时有效，表示接收事件通知的 CMQ 或 TDMQ-CMQ 的队列名。 */
  QueueName?: string;
  /** AWS SQS 回调，NotifyType为 AWS-SQS 时必填。 */
  AwsSQS?: AwsSQS | null;
  /** 用于生成回调签名的key。 */
  NotifyKey?: string;
}

/** 媒体处理输出对象信息。 */
declare interface TaskOutputStorage {
  /** 媒体处理输出对象存储位置的类型，支持：COS：COS存储AWS-S3：AWS 存储，只适用于AWS任务，且要求同区域 VOD：点播存储 */
  Type: string;
  /** 当 Type 为 COS 时有效，则该项为必填，表示媒体处理 COS 输出位置。 */
  CosOutputStorage?: CosOutputStorage | null;
  /** 当 Type 为 AWS-S3 时有效，则该项为必填，表示媒体处理 AWS S3 输出位置。 */
  S3OutputStorage?: S3OutputStorage | null;
  /** 当 Type 为 VOD 时有效，则该项为必填，表示媒体处理点播存储输出位置。 */
  VODOutputStorage?: VODOutputStorage | null;
}

/** 任务概要信息 */
declare interface TaskSimpleInfo {
  /** 任务 ID。 */
  TaskId?: string;
  /** 任务类型，包含： WorkflowTask：工作流处理任务； EditMediaTask：视频编辑任务； LiveProcessTask：直播处理任务。 */
  TaskType?: string;
  /** 任务创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 任务开始执行时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。若任务尚未开始，该字段为：0000-00-00T00:00:00Z。 */
  BeginProcessTime?: string;
  /** 任务结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。若任务尚未完成，该字段为：0000-00-00T00:00:00Z。 */
  FinishTime?: string;
  /** 子任务类型。 */
  SubTaskTypes?: string[];
}

/** 任务统计数据。 */
declare interface TaskStatData {
  /** 任务类型。Transcode: 转码Enhance: 增强AIAnalysis: 智能分析AIRecognition: 智能识别AIReview: 内容审核Snapshot: 截图AnimatedGraphics: 转动图ImageProcess: 图片处理 */
  TaskType?: string;
  /** 任务数统计数据概览。Transcode：用量单位为秒Enhance：用量单位为秒AIAnalysis：用量单位为秒AIRecognition：用量单位为秒AIReview：用量单位为秒Snapshot：用量单位为张AnimatedGraphics: 用量单位为秒ImageProcess: 用量单位为张 */
  Summary?: TaskStatDataItem[];
  /** 不同规格任务统计数据详情。1、转码规格：Audio：纯音频Remuxing：转封装其他转码规格：{TYPE}.{CODEC}.{SPECIFICATION} 其中 TYPE 取值 Standard：普通转码 TESHD-10：视频极速高清 TESHD-20：音频极速高清 TESHD-30：音视频极速高清 TESHD-30-SDK：音视频极速高清SDK按时长计费 TESHD-30-SDKCores：音视频极速高清SDK按核心数计费 Edit：视频编辑 其中 CODEC 取值 H264：H.264 编码 H265：H.265 编码 AV1：AV1 编码 MV-HEVC：MV-HEVC 编码 其中 SPECIFICATION 取值 SD：标清 HD：高清 FHD：全高清 2K：2K 4K：4K例如 TESHD-10.H265.HD 表示 H.265 编码方式高清极速高清转码2、增强规格：视频增强格式：{TYPE}.{CODEC}.{SPECIFICATION}.{FPS}，其中 CODEC 和 SPECIFICATION 同转码，FPS在原子类型时才存在；音频增强格式：{TYPE}。增强TYPE 取值：Enhance：通用增强类型，可能是任意一种原子增强类型原子增强类型 视频原子增强类型取值： Sdr2hdr：SDR2HDR SuperResolution：超分 InsertFrame：插帧 ComprehensiveEnhancement：综合增强 NoiseReduction：视频降噪 ColorEnhancement：色彩增强 RemoveScratches：去划痕 Deburr：去毛刺 DetailEnhancement：细节增强 LightEnhancement：低光照增强 FaceEnhancement：人脸增强 音频原子增强类型取值： AudioNoiseReduction VolumeBalance AudioBeautify AudioSeparation3、截图规格：ImageSprite：雪碧图SampleSnapshot：采样截图SnapshotByTime：时间点截图4、图片处理规格：{TYPE}.{CODEC}.{SPECIFICATION} ImageCompression：图片编码 ImageSuperResolution：图片超分 EnhanceImageColor：图片色彩增强5、智能分析规格：AIAnalysis：分析大类VideoTag：视频标签VideoClassification：视频分类SmartCover：智能封面FrameLabel：帧标签VideoSplit：视频拆条Highlights：精彩集锦OpeningAndEnding：片头片尾6、智能识别规格：AIRecognition：识别大类FaceRecognition：人脸识别TextRecognition：文字识别ObjectRecognition：物体识别VoiceRecognition：语音识别VoiceTranslation：语音翻译7、内容审核、转动图无细分规格。 */
  Details?: SpecificationDataItem[];
}

/** 任务统计数据，包括任务数和用量。 */
declare interface TaskStatDataItem {
  /** 数据所在时间区间的开始时间，使用 ISO 日期格式。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。 */
  Time?: string;
  /** 任务数。 */
  Count?: number;
  /** 任务用量。 */
  Usage?: number;
}

/** 术语表 */
declare interface TermBase {
  /** 术语原语言 */
  Src: string;
  /** 术语目标语言 */
  Dst: string;
  /** 术语源语言，支持："ab": "阿布哈兹语", "ace": "亚齐语", "ach": "阿乔利语", "af": "南非荷兰语", "ak": "契维语（阿坎语）", "am": "Amharic", "ar": "阿拉伯语", "as": "阿萨姆语", "ay": "艾马拉语", "az": "阿塞拜疆语", "ba": "巴什基尔语", "ban": "巴厘语", "bbc": "巴塔克托巴语", "bem": "Bemba", "bew": "Betawi", "bg": "保加利亚语", "bho": "博杰普尔语", "bik": "Bikol", "bm": "班巴拉语", "bn": "孟加拉语", "br": "布列塔尼语", "bs": "波斯尼亚语", "btx": "巴塔克卡罗语", "bts": "巴塔克西马隆贡语", "bua": "布里亚特语", "ca": "加泰罗尼亚语", "ceb": "宿务语", "cgg": "Kiga", "chm": "草原马里语", "ckb": "库尔德语（索拉尼语）", "cnh": "哈卡钦语", "co": "科西嘉语", "crh": "克里米亚鞑靼语", "crs": "塞舌尔克里奥尔语", "cs": "捷克语", "cv": "楚瓦什语", "cy": "威尔士语", "da": "丹麦语", "de": "德语", "din": "Dinka", "doi": "多格来语", "dov": "敦贝语", "dv": "第维埃语", "dz": "宗卡语", "ee": "Ewe", "el": "希腊语", "en": "英语", "eo": "世界语", "es": "西班牙语", "et": "爱沙尼亚语", "eu": "巴斯克语", "fa": "波斯语", "ff": "富拉语", "fi": "芬兰语", "fil": "菲律宾语（塔加拉语）", "fj": "斐济语", "fr": "法语", "fr-CA": "法语（加拿大）", "fr-FR": "法语（法国）", "fy": "弗里斯兰语", "ga": "爱尔兰语", "gaa": "加 (Ga) 语", "gd": "苏格兰盖尔语", "gl": "加利西亚语", "gn": "瓜拉尼语", "gom": "贡根语", "gu": "古吉拉特语", "gv": "马恩岛语", "ha": "Hausa", "haw": "夏威夷语", "he": "希伯来语", "hi": "印地语", "hil": "希利盖农语", "hmn": "苗语", "hr": "克罗地亚语", "hrx": "洪斯吕克语", "ht": "海地克里奥尔语", "hu": "匈牙利语", "hy": "亚美尼亚语", "id": "印度尼西亚语", "ig": "Igbo", "ilo": "伊洛果语", "is": "冰岛语", "it": "意大利语", "iw": "希伯来语", "ja": "日语", "jv": "爪哇语", "jw": "爪哇语", "ka": "格鲁吉亚语", "kk": "哈萨克语", "km": "高棉语", "kn": "卡纳达语", "ko": "韩语", "kri": "Krio", "ku": "库尔德语（库尔曼吉语）", "ktu": "吉土巴语", "ky": "吉尔吉斯语", "la": "拉丁语", "lb": "卢森堡语", "lg": "干达语（卢干达语）", "li": "林堡语", "lij": "利古里亚语", "lmo": "伦巴第语", "ln": "林加拉语", "lo": "老挝语", "lt": "立陶宛语", "ltg": "拉特加莱语", "luo": "Luo", "lus": "米佐语", "lv": "拉脱维亚语", "mai": "迈蒂利语", "mak": "马卡萨", "mg": "马尔加什语", "mi": "毛利语", "min": "米南语", "mk": "马其顿语", "ml": "马拉雅拉姆语", "mn": "蒙古语", "mr": "马拉地语", "ms": "马来语", "mt": "马耳他语", "my": "缅甸语", "ne": "尼泊尔语", "new": "尼泊尔语（尼瓦尔语）", "nl": "荷兰语", "no": "挪威语", "nr": "恩德贝莱语（南部）", "nso": "北索托语（塞佩蒂语）", "nus": "努尔语", "ny": "齐切瓦语（尼扬贾语）", "oc": "奥克斯坦语", "om": "Oromo", "or": "奥里亚语（奥里亚）", "pa": "旁遮普语", "pag": "邦阿西楠语", "pam": "邦板牙语", "pap": "Papiamento", "pl": "波兰语", "ps": "Pashto", "pt": "葡萄牙语", "pt-BR": "葡萄牙语（巴西）", "pt-PT": "葡萄牙语（葡萄牙）", "qu": "克丘亚语", "ro": "罗马尼亚语", "rom": "罗姆语", "rn": "Rundi", "ru": "俄语", "rw": "卢旺达语", "sa": "梵语", "scn": "西西里语", "sd": "信德语", "sg": "Sango", "shn": "掸语", "si": "僧伽罗语", "sk": "斯洛伐克语", "sl": "斯洛文尼亚语", "sm": "萨摩亚语", "sn": "修纳语", "so": "索马里语", "sq": "阿尔巴尼亚语", "sr": "塞尔维亚语", "ss": "斯瓦特语", "st": "塞索托语", "su": "巽他语", "sv": "瑞典语", "sw": "斯瓦希里语", "szl": "西里西亚语", "ta": "泰米尔语", "te": "泰卢固语", "tet": "德顿语", "tg": "塔吉克语", "th": "泰语", "ti": "提格里尼亚语", "tk": "土库曼语", "tl": "菲律宾语（塔加拉语）", "tn": "茨瓦纳语", "tr": "土耳其语", "ts": "聪加语", "tt": "鞑靼语", "ug": "维吾尔语", "uk": "乌克兰语", "ur": "乌尔都语", "uz": "乌兹别克语", "vi": "越南语", "xh": "科萨语", "yi": "意第绪语", "yo": "约鲁巴语", "yua": "尤卡坦玛雅语", "yue": "粤语", "zh": "简体中文", "zh-TW": "中文（繁体）", "zu": "祖鲁语" */
  SrcLanguage?: string;
  /** 术语目标语言，支持："ab": "阿布哈兹语", "ace": "亚齐语", "ach": "阿乔利语", "af": "南非荷兰语", "ak": "契维语（阿坎语）", "am": "Amharic", "ar": "阿拉伯语", "as": "阿萨姆语", "ay": "艾马拉语", "az": "阿塞拜疆语", "ba": "巴什基尔语", "ban": "巴厘语", "bbc": "巴塔克托巴语", "bem": "Bemba", "bew": "Betawi", "bg": "保加利亚语", "bho": "博杰普尔语", "bik": "Bikol", "bm": "班巴拉语", "bn": "孟加拉语", "br": "布列塔尼语", "bs": "波斯尼亚语", "btx": "巴塔克卡罗语", "bts": "巴塔克西马隆贡语", "bua": "布里亚特语", "ca": "加泰罗尼亚语", "ceb": "宿务语", "cgg": "Kiga", "chm": "草原马里语", "ckb": "库尔德语（索拉尼语）", "cnh": "哈卡钦语", "co": "科西嘉语", "crh": "克里米亚鞑靼语", "crs": "塞舌尔克里奥尔语", "cs": "捷克语", "cv": "楚瓦什语", "cy": "威尔士语", "da": "丹麦语", "de": "德语", "din": "Dinka", "doi": "多格来语", "dov": "敦贝语", "dv": "第维埃语", "dz": "宗卡语", "ee": "Ewe", "el": "希腊语", "en": "英语", "eo": "世界语", "es": "西班牙语", "et": "爱沙尼亚语", "eu": "巴斯克语", "fa": "波斯语", "ff": "富拉语", "fi": "芬兰语", "fil": "菲律宾语（塔加拉语）", "fj": "斐济语", "fr": "法语", "fr-CA": "法语（加拿大）", "fr-FR": "法语（法国）", "fy": "弗里斯兰语", "ga": "爱尔兰语", "gaa": "加 (Ga) 语", "gd": "苏格兰盖尔语", "gl": "加利西亚语", "gn": "瓜拉尼语", "gom": "贡根语", "gu": "古吉拉特语", "gv": "马恩岛语", "ha": "Hausa", "haw": "夏威夷语", "he": "希伯来语", "hi": "印地语", "hil": "希利盖农语", "hmn": "苗语", "hr": "克罗地亚语", "hrx": "洪斯吕克语", "ht": "海地克里奥尔语", "hu": "匈牙利语", "hy": "亚美尼亚语", "id": "印度尼西亚语", "ig": "Igbo", "ilo": "伊洛果语", "is": "冰岛语", "it": "意大利语", "iw": "希伯来语", "ja": "日语", "jv": "爪哇语", "jw": "爪哇语", "ka": "格鲁吉亚语", "kk": "哈萨克语", "km": "高棉语", "kn": "卡纳达语", "ko": "韩语", "kri": "Krio", "ku": "库尔德语（库尔曼吉语）", "ktu": "吉土巴语", "ky": "吉尔吉斯语", "la": "拉丁语", "lb": "卢森堡语", "lg": "干达语（卢干达语）", "li": "林堡语", "lij": "利古里亚语", "lmo": "伦巴第语", "ln": "林加拉语", "lo": "老挝语", "lt": "立陶宛语", "ltg": "拉特加莱语", "luo": "Luo", "lus": "米佐语", "lv": "拉脱维亚语", "mai": "迈蒂利语", "mak": "马卡萨", "mg": "马尔加什语", "mi": "毛利语", "min": "米南语", "mk": "马其顿语", "ml": "马拉雅拉姆语", "mn": "蒙古语", "mr": "马拉地语", "ms": "马来语", "mt": "马耳他语", "my": "缅甸语", "ne": "尼泊尔语", "new": "尼泊尔语（尼瓦尔语）", "nl": "荷兰语", "no": "挪威语", "nr": "恩德贝莱语（南部）", "nso": "北索托语（塞佩蒂语）", "nus": "努尔语", "ny": "齐切瓦语（尼扬贾语）", "oc": "奥克斯坦语", "om": "Oromo", "or": "奥里亚语（奥里亚）", "pa": "旁遮普语", "pag": "邦阿西楠语", "pam": "邦板牙语", "pap": "Papiamento", "pl": "波兰语", "ps": "Pashto", "pt": "葡萄牙语", "pt-BR": "葡萄牙语（巴西）", "pt-PT": "葡萄牙语（葡萄牙）", "qu": "克丘亚语", "ro": "罗马尼亚语", "rom": "罗姆语", "rn": "Rundi", "ru": "俄语", "rw": "卢旺达语", "sa": "梵语", "scn": "西西里语", "sd": "信德语", "sg": "Sango", "shn": "掸语", "si": "僧伽罗语", "sk": "斯洛伐克语", "sl": "斯洛文尼亚语", "sm": "萨摩亚语", "sn": "修纳语", "so": "索马里语", "sq": "阿尔巴尼亚语", "sr": "塞尔维亚语", "ss": "斯瓦特语", "st": "塞索托语", "su": "巽他语", "sv": "瑞典语", "sw": "斯瓦希里语", "szl": "西里西亚语", "ta": "泰米尔语", "te": "泰卢固语", "tet": "德顿语", "tg": "塔吉克语", "th": "泰语", "ti": "提格里尼亚语", "tk": "土库曼语", "tl": "菲律宾语（塔加拉语）", "tn": "茨瓦纳语", "tr": "土耳其语", "ts": "聪加语", "tt": "鞑靼语", "ug": "维吾尔语", "uk": "乌克兰语", "ur": "乌尔都语", "uz": "乌兹别克语", "vi": "越南语", "xh": "科萨语", "yi": "意第绪语", "yo": "约鲁巴语", "yua": "尤卡坦玛雅语", "yue": "粤语", "zh": "简体中文", "zh-TW": "中文（繁体）", "zu": "祖鲁语" */
  DstLanguage?: string;
}

/** 涉敏任务控制参数 */
declare interface TerrorismConfigureInfo {
  /** 画面涉敏任务控制参数。 */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfo;
  /** 文本涉敏任务控制参数。 */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfo;
}

/** 涉敏任务控制参数。 */
declare interface TerrorismConfigureInfoForUpdate {
  /** 画面涉敏任务控制参数。 */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfoForUpdate;
  /** 文本涉敏任务控制参数。 */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfoForUpdate;
}

/** 画面涉敏任务控制参数 */
declare interface TerrorismImgReviewTemplateInfo {
  /** 画面涉敏任务开关，可选值：ON：开启画面涉敏任务；OFF：关闭画面涉敏任务。 */
  Switch: string;
  /** 画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：guns：武器枪支；crowd：人群聚集；bloody：血腥画面；police：警察部队；banners：涉敏旗帜；militant：武装分子；explosion：爆炸火灾；terrorists：涉敏人物； */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 80 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 画面涉敏任务控制参数。 */
declare interface TerrorismImgReviewTemplateInfoForUpdate {
  /** 画面涉敏任务开关，可选值：ON：开启画面涉敏任务；OFF：关闭画面涉敏任务。 */
  Switch?: string;
  /** 画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：guns：武器枪支；crowd：人群聚集；bloody：血腥画面；police：警察部队；banners：涉敏旗帜；militant：武装分子；explosion：爆炸火灾；terrorists：涉敏人物； */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本涉敏任务控制参数 */
declare interface TerrorismOcrReviewTemplateInfo {
  /** 文本涉敏任务开关，可选值：ON：开启文本涉敏任务；OFF：关闭文本涉敏任务。 */
  Switch: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文本涉敏任务控制参数 */
declare interface TerrorismOcrReviewTemplateInfoForUpdate {
  /** 文本涉敏任务开关，可选值：ON：开启文本涉敏任务；OFF：关闭文本涉敏任务。 */
  Switch?: string;
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 文字水印模板 */
declare interface TextWatermarkTemplateInput {
  /** 字体类型，目前可以支持两种：simkai.ttf：可以支持中文和英文；arial.ttf：仅支持英文。 */
  FontType: string;
  /** 字体大小，格式：Npx，N 为数值。N的取值范围：[0,1] 和 [8, 4096] */
  FontSize: string;
  /** 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。 */
  FontColor: string;
  /** 文字透明度，取值范围：(0, 1]0：完全透明1：完全不透明默认值：1。 */
  FontAlpha: number;
  /** 文字内容，长度不超过100个字符。 */
  TextContent?: string | null;
}

/** 文字水印模板 */
declare interface TextWatermarkTemplateInputForUpdate {
  /** 字体类型，目前可以支持两种：simkai.ttf：可以支持中文和英文；arial.ttf：仅支持英文。 */
  FontType?: string;
  /** 字体大小，格式：Npx，N 为数值。N的取值范围：[0,1] 和 [8, 4096] */
  FontSize?: string;
  /** 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。 */
  FontColor?: string;
  /** 文字透明度，取值范围：(0, 1]0：完全透明1：完全不透明 */
  FontAlpha?: number;
  /** 文字内容，长度不超过100个字符。 */
  TextContent?: string;
}

/** 线性组装频道时移配置信息。 */
declare interface TimeShiftInfo {
  /** 回看窗口，单位秒。 */
  TimeWindows?: number;
}

/** TimeSignalInfo。 */
declare interface TimeSignalInfo {
  /** EventID。 */
  EventID?: string;
  /** UPIDType。 */
  UPIDType?: string;
  /** UPID。 */
  UPID?: string;
  /** TypeID。 */
  TypeID?: string;
  /** Num。 */
  Num?: string;
  /** Expected。 */
  Expected?: string;
  /** SubsegmentNum。 */
  SubsegmentNum?: string;
  /** SubsegmentsExpected。 */
  SubsegmentsExpected?: string;
}

/** 媒体质检的检测策略。 */
declare interface TimeSpotCheck {
  /** 每次循环检测的时长。取值范围（单位s）：- 最小值：10- 最大值：86400 */
  CheckDuration?: number;
  /** 抽检间隔，表示在一次检测结束后，等待多长时间后，再次检测。取值范围（单位 s）：- 最小值：10- 最大值：3600 */
  CheckInterval?: number;
  /** 片头跳过时长。取值范围（单位 s）：- 最小值：1- 最大值：1800 */
  SkipDuration?: number;
  /** 循环次数。取值范围:- 最小值：0- 最大值：1000取值为 0 或为空时，表示循环至视频结束。 */
  CirclesNumber?: number;
}

/** token 的用量 */
declare interface TokensUsage {
  /** 输入token量 */
  InputTokens?: number;
  /** 输出token量 */
  OutputTokens?: number;
  /** 总token量，一般是输入+输出 */
  TotalTokens?: number;
}

/** 音轨信息 */
declare interface TrackInfo {
  /** 音轨和声道数字，说明：当：SelectType值为track，此值为整数类型，例如：1；当：SelectType值为track_channel，此值为小数类型，例如：1.0；默认值：1.0注意：整数部分代表音轨序号，以小数部分代表声道。音轨序号即为音轨的stream index，支持输入0和正整数。小数部分最多支持2位小数，并且仅支持0-63，但是如果Codec为aac/eac3/ac3时，小数部分仅支持0-15。例如：对于stream index为1的音轨，1.0代表这个音轨的第1个声道，1.1代表这个音轨的第2个声道。 */
  TrackNum?: string | null;
  /** 声道音量大小，说明：当：AudioChannel的值为1时，此数组长度为1，例如：[6]；当：AudioChannel的值为2时，此数组长度为2，例如：[0,6]；当：AudioChannel的值为6时，此数组长度大于2小于16，例如：[-60,0,0,6]。此值数组值取值范围：[-60, 6]，其中-60代表静音、0代表保持原音量，6表示原音量增加一倍，默认值为-60。注意：支持3位小数。 */
  ChannelVolume?: number[] | null;
}

/** 音视频轨道选择 */
declare interface TrackSelector {
  /** 视频轨道序号，从1开始. */
  VideoIndex?: number[];
  /** 音频轨道序号，从1开始. */
  AudioIndex?: number[];
}

/** 转码任务输入参数类型 */
declare interface TranscodeTaskInput {
  /** 视频转码模板 ID。 */
  Definition: number;
  /** 视频转码自定义参数，当 Definition 填 0 时有效。该参数用于高度定制场景，建议您优先使用 Definition 指定转码参数。 */
  RawParameter?: RawTranscodeParameter;
  /** 视频转码自定义参数，当 Definition 不填 0 时有效。当填写了该结构中的部分转码参数时，将使用填写的参数覆盖转码模板中的参数。该参数用于高度定制场景，建议您仅使用 Definition 指定转码参数。 */
  OverrideParameter?: OverrideTranscodeParameter | null;
  /** 水印列表，支持多张图片或文字水印，最大可支持 10 张。 */
  WatermarkSet?: WatermarkInput[];
  /** 数字水印参数。 */
  BlindWatermark?: BlindWatermarkInput | null;
  /** 马赛克列表，最大可支持 10 张。 */
  MosaicSet?: MosaicInput[];
  /** 转码后的视频的起始时间偏移，单位：秒。不填或填0，表示转码后的视频从原始视频的起始位置开始；当数值大于0时（假设为 n），表示转码后的视频从原始视频的第 n 秒位置开始；当数值小于0时（假设为 -n），表示转码后的视频从原始视频结束 n 秒前的位置开始。 */
  StartTimeOffset?: number;
  /** 转码后视频的终止时间偏移，单位：秒。不填或填0，表示转码后的视频持续到原始视频的末尾终止；当数值大于0时（假设为 n），表示转码后的视频持续到原始视频第 n 秒时终止；当数值小于0时（假设为 -n），表示转码后的视频持续到原始视频结束 n 秒前终止。 */
  EndTimeOffset?: number;
  /** 转码后文件的目标存储，不填则继承上层的 OutputStorage 值。 */
  OutputStorage?: TaskOutputStorage | null;
  /** 转码后主文件的输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：`{inputName}_transcode_{definition}.{format}`。 */
  OutputObjectPath?: string;
  /** 转码后分片文件的输出路径（转码 HLS 时 ts 的路径），只能为相对路径。如果不填，则默认为：`{inputName}_transcode_{definition}_{number}.{format}`。 */
  SegmentObjectName?: string;
  /** 转码后输出路径中的`{number}`变量的规则。 */
  ObjectNumberFormat?: NumberFormat | null;
  /** 片头片尾参数。 */
  HeadTailParameter?: HeadTailParameter | null;
}

/** 转码模板详情 */
declare interface TranscodeTemplate {
  /** 转码模板唯一标识。 */
  Definition?: string;
  /** 封装格式，取值：mp4、flv、hls、mp3、flac、ogg。 */
  Container?: string;
  /** 转码模板名称。 */
  Name?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 模板类型，取值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 是否去除视频数据，取值：0：保留；1：去除。 */
  RemoveVideo?: number;
  /** 是否去除音频数据，取值：0：保留；1：去除。 */
  RemoveAudio?: number;
  /** 视频流配置参数，仅当 RemoveVideo 为 0，该字段有效。 */
  VideoTemplate?: VideoTemplateInfo;
  /** 音频流配置参数，仅当 RemoveAudio 为 0，该字段有效 。 */
  AudioTemplate?: AudioTemplateInfo;
  /** 极速高清转码参数。 */
  TEHDConfig?: TEHDConfig | null;
  /** 封装格式过滤条件，可选值：Video：视频格式，可以同时包含视频流和音频流的封装格式；PureAudio：纯音频格式，只能包含音频流的封装格式。 */
  ContainerType?: string;
  /** 模板创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
  /** 音视频增强配置。 */
  EnhanceConfig?: EnhanceConfig | null;
  /** 转码模板别名。 */
  AliasName?: string | null;
}

/** 语音翻译任务控制参数 */
declare interface TranslateConfigureInfo {
  /** 语音翻译任务开关，可选值：ON：开启智能语音翻译任务；OFF：关闭智能语音翻译任务。 */
  Switch: string;
  /** 视频源语言。 */
  SourceLanguage?: string;
  /** 翻译目标语言。 */
  DestinationLanguage?: string;
  /** 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：vtt：生成 WebVTT 字幕文件。 */
  SubtitleFormat?: string | null;
}

/** 语音翻译任务控制参数 */
declare interface TranslateConfigureInfoForUpdate {
  /** 语音翻译任务开关，可选值：ON：开启智能语音翻译任务；OFF：关闭智能语音翻译任务。 */
  Switch?: string;
  /** 视频源语言。 */
  SourceLanguage?: string;
  /** 翻译目标语言。 */
  DestinationLanguage?: string;
  /** 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：vtt：生成 WebVTT 字幕文件。 */
  SubtitleFormat?: string;
}

/** 安全组解绑输入/输出请求信息。 */
declare interface UnattachSecurityGroupInOutInfo {
  /** 该安全组关联的FlowId。 */
  FlowId: string;
  /** 要解绑的输入/输出ID。 */
  InOutId: string;
  /** 输入/输出类型，可选值：Input：输入Output：输出。 */
  InOutType: string;
  /** Flow所在的Region，和input共用。 */
  FlowRegion: string;
}

/** 图片理解任务。 */
declare interface UnderstandImageConfig {
  /** 图片理解模型枚举值：understand-1.0-lite： 轻量理解模型understand-1.0-flash： 质量-速度平衡理解模型understand-1.0-pro： 高质量理解模型 */
  Model: string;
  /** 图片理解指令 */
  Prompt: string;
  /** 图片理解模型参数，类型为 JSON 字符串。 */
  Parameters?: string;
}

/** 智能擦除模板隐私保护配置 */
declare interface UpdateSmartErasePrivacyConfig {
  /** 隐私保护擦除方式。- blur 模糊- mosaic 马赛克 */
  PrivacyModel?: string;
  /** 隐私保护目标，（在API Explorer上使用时无需传入数组，添加相应项并填入对应值即可）。- face 人脸- plate 车牌 */
  PrivacyTargets?: string[];
}

/** 智能擦除模板去字幕配置 */
declare interface UpdateSmartEraseSubtitleConfig {
  /** 字幕擦除方式。**自动擦除：**通过AI模型自动识别视频中的字幕文本内容，进行无痕化擦除，生成新的视频。但画面干扰、特殊字幕样式可能会带来一定漏擦误擦问题，可以通过指定区域擦除处理。当使用自动擦除时，若您不指定AutoAreas，将对默认区域（画面中下部）进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。**指定区域擦除：**若您的字幕位置较固定，建议您直接指定擦除区域，最大程度减少漏擦的情况。当您选择指定区域擦除时，请在CustomAreas中至少传入一个指定区域。- auto 自动擦除- custom 指定区域擦除 */
  SubtitleEraseMethod?: string;
  /** 字幕擦除模型。**标准版（推荐）：**若您的字幕样式标准，通常建议选择该版本，细节无痕化效果更好。**区域版：**若您的字幕存在花体、阴影、动效等特殊样式，建议选择区域版，擦除面积更大，但细节效果不如标准版。- standard 标准模型- area 区域模型 */
  SubtitleModel?: string;
  /** 是否开启OCR字幕提取，默认取OFF。当且仅当SubtitleEraseMethod取auto时支持开启OCR字幕提取，开启后将识别自动擦除区域内出现时间最长且最稳定的文字区域为字幕区域，对字幕区域中的文字进行提取和擦除。- ON 开启- OFF 关闭 */
  OcrSwitch?: string;
  /** 字幕语言，用于指导OCR识别，默认取zh_en；仅当OcrSwitch取"ON"时生效。- zh_en 中英文- multi 其他其他具体支持识别如下语言：中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语 */
  SubtitleLang?: string;
  /** 字幕文件格式，默认取vtt；仅当OcrSwitch取"ON"时生效。- srt srt格式- vtt WebVTT格式 */
  SubtitleFormat?: string;
  /** 是否开启字幕翻译，默认取OFF；仅当OcrSwitch取"ON"时生效。- ON 开启- OFF 关闭 */
  TransSwitch?: string;
  /** 字幕翻译目标语言，默认取en；仅当TransSwitch取"ON"时生效。当前支持以下语言：zh：简体中文en：英语ja：日语ko：韩语fr：法语es：西班牙语it：意大利语de：德语tr：土耳其语ru：俄语pt：葡萄牙语vi：越南语id：印度尼西亚语ms：马来语th：泰语ar：阿拉伯语hi：印地语 */
  TransDstLang?: string;
  /** 自动擦除自定义区域。对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  AutoAreas?: EraseArea[];
  /** 指定擦除自定义区域。对选定区域，在选定时间段内不进行检测识别直接进行擦除。注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。 */
  CustomAreas?: EraseTimeArea[];
}

/** 智能擦除模板去水印配置 */
declare interface UpdateSmartEraseWatermarkConfig {
  /** 水印擦除方式。**自动擦除：**通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。**指定区域擦除：**针对位置较固定的静态水印，建议您直接指定擦除区域。当您选择指定区域擦除时，请至少传入一个指定区域。- auto 自动擦除- custom 指定区域擦除 */
  WatermarkEraseMethod?: string;
  /** 水印擦除模型。基础版：效果一般，性价比高，适合动画或背景较干净的视频。高级版：效果更好，适合短剧等现实风格视频。- basic 基础版- advanced 高级版 */
  WatermarkModel?: string;
  /** 自动擦除自定义区域。对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。注意，当擦除方式为custom时，此参数将不会生效。清除区域请传入[]，不传时将保持模板区域信息不变。 */
  AutoAreas?: EraseArea[];
  /** 指定擦除自定义区域。对选定区域，在选定时间段内不进行检测识别直接进行擦除。注意：清除区域请传入[]，不传时将保持模板区域信息不变。 */
  CustomAreas?: EraseTimeArea[];
}

/** 媒体处理 URL 对象信息。 */
declare interface UrlInputInfo {
  /** 视频的 URL。 */
  Url: string;
}

/** 广告配置及广告类型维度下的SSAI用量详情 */
declare interface UsageDetail {
  /** 广告配置uniq_id */
  UniqId?: string;
  /** 广告配置id */
  ChannelId?: string;
  /** 广告配置名称 */
  ChannelName?: string;
  /** 广告类型 */
  AdType?: string;
  /** 广告请求成功数 */
  AdRequestSuccess?: number;
  /** 广告请求失败数 */
  AdRequestFail?: number;
  /** 广告曝光数 */
  Impression?: number;
  /** 广告开始播放数 */
  Start?: number;
  /** 广告播放到1/4处数 */
  FirstQuarter?: number;
  /** 广告播放到1/2处数 */
  Midpoint?: number;
  /** 广告播放到3/4处数 */
  ThirdQuarter?: number;
  /** 广告播放完成数 */
  Complete?: number;
  /** 中贴广告标记时间 */
  AdMarkerTime?: number;
  /** 中贴个性化替换时间 */
  ReplacedTime?: number;
  /** 中贴个性化广告填充率 */
  MidFillRate?: number;
  /** 前贴广告请求数 */
  PreReqNum?: number;
  /** 前贴广告替换数 */
  PreReplacedNum?: number;
  /** 前贴广告替换率 */
  PreReplaceRate?: number;
  /** 在清单中发现了广告标记次数 */
  ADMarkerFound?: number;
  /** 向ADS请求广告次数 */
  MakeAdsRequest?: number;
  /** 从ADS收到VAST返回次数 */
  VASTResponse?: number;
  /** 成功填充了广告次数 */
  FilledAvail?: number;
  /** 执行广告替换时遇到问题次数 */
  WarningNoAd?: number;
  /** ADS返回超时次数 */
  ErrorAdsTimeout?: number;
  /** ADS 返回了一个空的 VAST 响应次数 */
  EmptyVASTResponse?: number;
  /** ADS 返回了一个空的VMAP 响应次数 */
  EmptyVMAPResponse?: number;
  /** 日期 */
  Date?: string;
  /** 开始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
}

/** 用户自定义语音审核任务控制参数 */
declare interface UserDefineAsrTextReviewTemplateInfo {
  /** 用户自定语音审核任务开关，可选值：ON：开启自定义语音审核任务；OFF：关闭自定义语音审核任务。 */
  Switch: string;
  /** 用户自定义语音过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义语音关键词素材时需要添加对应标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 用户自定义语音审核任务控制参数 */
declare interface UserDefineAsrTextReviewTemplateInfoForUpdate {
  /** 用户自定语音审核任务开关，可选值：ON：开启自定义语音审核任务；OFF：关闭自定义语音审核任务。 */
  Switch?: string;
  /** 用户自定义语音过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义语音关键词素材时需要添加对应标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 用户自定义审核任务控制参数 */
declare interface UserDefineConfigureInfo {
  /** 用户自定义人物审核控制参数。 */
  FaceReviewInfo?: UserDefineFaceReviewTemplateInfo;
  /** 用户自定义语音审核控制参数。 */
  AsrReviewInfo?: UserDefineAsrTextReviewTemplateInfo;
  /** 用户自定义文本审核控制参数。 */
  OcrReviewInfo?: UserDefineOcrTextReviewTemplateInfo;
}

/** 用户自定义审核任务控制参数。 */
declare interface UserDefineConfigureInfoForUpdate {
  /** 用户自定义人物审核控制参数。 */
  FaceReviewInfo: UserDefineFaceReviewTemplateInfoForUpdate;
  /** 用户自定义语音审核控制参数。 */
  AsrReviewInfo: UserDefineAsrTextReviewTemplateInfoForUpdate;
  /** 用户自定义文本审核控制参数。 */
  OcrReviewInfo: UserDefineOcrTextReviewTemplateInfoForUpdate;
}

/** 用户自定义人物审核任务控制参数 */
declare interface UserDefineFaceReviewTemplateInfo {
  /** 用户自定义人物审核任务开关，可选值：ON：开启自定义人物审核任务；OFF：关闭自定义人物审核任务。 */
  Switch: string;
  /** 用户自定义人物过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 用户自定义人物审核任务控制参数。 */
declare interface UserDefineFaceReviewTemplateInfoForUpdate {
  /** 用户自定义人物审核任务开关，可选值：ON：开启自定义人物审核任务；OFF：关闭自定义人物审核任务。 */
  Switch?: string;
  /** 用户自定义人物过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 用户自定义文本审核任务控制参数 */
declare interface UserDefineOcrTextReviewTemplateInfo {
  /** 用户自定义文本审核任务开关，可选值：ON：开启自定义文本审核任务；OFF：关闭自定义文本审核任务。 */
  Switch: string;
  /** 用户自定义文本过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 用户自定义文本审核任务控制参数。 */
declare interface UserDefineOcrTextReviewTemplateInfoForUpdate {
  /** 用户自定义文本审核任务开关，可选值：ON：开启自定义文本审核任务；OFF：关闭自定义文本审核任务。 */
  Switch?: string;
  /** 用户自定义文本过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。标签个数最多 10 个，每个标签长度最多 16 个字符。 */
  LabelSet?: string[];
  /** 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。 */
  BlockConfidence?: number;
  /** 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。 */
  ReviewConfidence?: number;
}

/** 媒体处理 VOD 对象信息。 */
declare interface VODInputInfo {
  /** 媒体处理对象文件所在的 Bucket ID */
  Bucket?: string;
  /** 媒体处理对象文件所在的 Bucket 所属园区 */
  Region?: string;
  /** 媒体处理对象文件的输入路径 */
  Object?: string;
  /** 点播应用Id。 */
  SubAppId?: number;
  /** 是否使用VOD标准版。注意：不填表示使用VOD专业版。枚举值：0： 使用VOD专业版1： 使用VOD标准版，可使用FileId发起任务默认值：0 */
  VodBasic?: number;
  /** VOD标准版FileId */
  FileId?: string;
}

/** 媒体处理 VOD输出对象信息。 */
declare interface VODOutputStorage {
  /** 媒体处理生成的文件输出的目标 Bucket ID */
  Bucket?: string;
  /** 媒体处理生成的文件输出的目标 Bucket 的园区 */
  Region?: string;
  /** 点播应用Id */
  SubAppId?: number;
  /** 任务输出是否使用VOD标准版。注意：不填表示使用VOD专业版。枚举值：0： 不使用VOD标准版1： 使用VOD标准版 */
  VodBasic?: number;
  /** vod区域。注意：对vod区域没有特殊要求的可以不填 */
  AccessRegion?: string;
}

/** 视频分镜理解结果 */
declare interface VideoComprehensionResultItem {
  /** 分镜片段起始时间（单位：秒） */
  StartTime?: number;
  /** 分镜片段结束时间（单位：秒） */
  EndTime?: number;
  /** 分镜片段标题 */
  Title?: string;
  /** 分镜片段信息描述 */
  Description?: string;
  /** 分镜片段关键词 */
  Keywords?: string[];
}

/** 视频检索入库任务的结果 */
declare interface VideoDBEntryTaskResult {
  /** 入库的视频ID */
  VideoId?: string | null;
}

/** 视频降噪配置 */
declare interface VideoDenoiseConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：weakstrong默认值：weak。 */
  Type?: string | null;
}

/** aigc cos信息，存储用户请求时填写的cos信息，存放结果 */
declare interface VideoDramaCosInfo {
  /** cos通地域 */
  CosBucketRegion?: string;
  /** cos桶名称 */
  CosBucketName?: string;
  /** cos桶路径 */
  CosBucketPath?: string;
}

/** 视频增强配置 */
declare interface VideoEnhanceConfig {
  /** 插帧帧率配置（旧）。新用户建议使用FrameRateWithDen配置插帧帧率，支持分数，且效果更好。注意，FrameRate 与FrameRateWithDen 只能二选一，同时配置可能导致任务失败。源帧率大于等于目标帧率时能力不会生效。 */
  FrameRate?: FrameRateConfig | null;
  /** 超分配置。源分辨率高于目标分辨率时不对视频做处理。注意与大模型增强不可同时开启。 */
  SuperResolution?: SuperResolutionConfig | null;
  /** HDR配置。 */
  Hdr?: HdrConfig | null;
  /** 视频降噪配置。注意与大模型增强不可同时开启。 */
  Denoise?: VideoDenoiseConfig | null;
  /** 综合增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项 */
  ImageQualityEnhance?: ImageQualityEnhanceConfig | null;
  /** 色彩增强配置。 */
  ColorEnhance?: ColorEnhanceConfig | null;
  /** 低光照增强配置。 */
  LowLightEnhance?: LowLightEnhanceConfig | null;
  /** 去划痕配置。 */
  ScratchRepair?: ScratchRepairConfig | null;
  /** 去伪影（毛刺）配置。注意大模型、综合增强、去毛刺三项里最多配置一项 */
  ArtifactRepair?: ArtifactRepairConfig | null;
  /** 增强场景配置，可选值：common（通用），通用增强参数，适用于各种视频类型的基础优化参数，提升整体画质。AIGC，整体分辨率提升，利用AI技术提升视频整体分辨率，增强画面清晰度。short_play（短剧 &amp; AI 仿真人剧），增强面部与字幕细节，突出人物面部表情细节和字幕清晰度，提升观剧体验。ai_comic（AI漫剧），增强漫画风格画面细节。short_video（短视频），优化复杂多样的画质问题，针对短视频的复杂场景，优化画质，解决多种视觉问题。game（游戏视频），修复运动模糊，提升细节，重点提升游戏细节清晰度，恢复运动模糊区域，使游戏画面内容更清晰，更丰富。HD_movie_series（超高清影视剧），获得超高清流畅效果，针对广电/OTT超高清视频的诉求，生成4K 60fps HDR的超高清标准视频。支持广电场景格式标准要求。LQ_material（低清素材/老片修复），整体分辨率提升，针对老旧视频由于拍摄年代较久存在的分辨率不足、模糊失真、划痕损伤和色温等问题进行专门优化。lecture（秀场/电商/大会/讲座），美化提升面部效果，针对秀场/电商/大会/讲座等存在人物进行讲解的场景，进行人脸区域、噪声消除、毛刺处理的专门优化。填空字符串代表不使用增强场景 */
  EnhanceSceneType?: string | null;
  /** 大模型增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。 */
  DiffusionEnhance?: DiffusionEnhanceConfig | null;
  /** 新插帧帧率配置，支持分数。注意与FrameRate二选一。源帧率大于等于目标帧率时能力不会生效。 */
  FrameRateWithDen?: FrameRateWithDenConfig | null;
  /** 大模型修复配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。 */
  AiRestoration?: AiRestorationConfig | null;
  /** 大模型增强专业版配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。 */
  DiffusionEnhanceV2?: DiffusionEnhanceV2Config | null;
}

/** aigc cos信息，存储用户请求时填写的cos信息，存放结果 */
declare interface VideoRedrawCosInfo {
  /** cos桶地域 */
  CosBucketRegion?: string;
  /** cos桶名称 */
  CosBucketName?: string;
  /** cos桶路径 */
  CosBucketPath?: string;
}

/** 视频转绘的输入源 */
declare interface VideoRedrawInput {
  /** 输入待转绘的视频URL */
  Url: string;
}

/** Aigc 转绘、替换等任务参数 */
declare interface VideoRedrawTaskInfo {
  /** 转绘视频风格，如动漫、赛博朋克、水墨等默认值：动漫风 */
  Style?: string;
}

/** 视频流配置参数 */
declare interface VideoTemplateInfo {
  /** 视频流的编码格式，可选值：h264：H.264 编码h265：H.265 编码h266：H.266 编码av1：AOMedia Video 1 编码vp8：VP8 编码vp9：VP9 编码mpeg2：MPEG2 编码dnxhd：DNxHD 编码mv-hevc：MV-HEVC 编码注意：av1 编码容器目前只支持 mp4 ，webm，mkv。注意：H.266 编码容器目前只支持 mp4 ，hls，ts，mov。注意：VP8、VP9编码容器目前只支持webm，mkv。注意：MPEG2、dnxhd 编码容器目前只支持mxf。注意：MV-HEVC编码容器目前只支持mp4，hls，mov。其中hls格式只支持mp4分片格式。且要求输入源为全景视频（带多视角）。 */
  Codec: string;
  /** 视频帧率，取值范围：当FpsDenominator的值为空时，范围：[0, 120]，单位：Hz；当FpsDenominator的值不为空时，Fps/FpsDenominator的范围：[0,120]当取值为 0，表示帧率和原始视频保持一致。 */
  Fps: number;
  /** 视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。当取值为 0，表示视频码率和原始视频保持一致。 */
  Bitrate: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。注意：自适应模式时，Width不能小于Height。 */
  ResolutionAdaptive?: string;
  /** 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。注意：Codec为MV-HEVC时可以支持到7680 */
  Width?: number;
  /** 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。注意：Codec为MV-HEVC时可以支持到7680 */
  Height?: number;
  /** 关键帧 I 帧之间的间隔，允许按帧或秒自定义GOP长度，取值范围：0 和 [1, 100000]，当填 0 或不填时，系统将自动设置 gop 长度。 */
  Gop?: number;
  /** Gop数值单位，可选值：frame：表示帧second：表示秒默认值：frame */
  GopUnit?: string | null;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。smarttailor：智能剪裁：智能选取视频画面，来保证画面比例裁剪。默认值：black 。 */
  FillType?: string;
  /** 视频的恒定码率控制因子，取值范围为[0, 51]，不填表示“自动”。如果没有特殊需求，建议不指定该参数。当Mode参数设置为VBR时，如果同时配置了Vcrf值，MPS将在VBR模式下处理视频，同时考虑Vcrf和Bitrate参数的设置，以平衡视频质量、码率、转码效率和文件大小。当Mode参数设置为CRF，Bitrate设置将失效，编码将根据Vcrf值进行。当Mode参数选择ABR或CBR时，无需配置Vcrf值。 */
  Vcrf?: number | null;
  /** 分片平均时长，范围：（0-10]，单位：秒不填表示自动，将根据视频的GOP等特征自动选择合适的分片时长。 */
  HlsTime?: number | null;
  /** hls 分片类型，可选值 ：0：HLS+TS 切片2：HLS+TS byte range7：HLS+MP4 切片5：HLS+MP4 byte range默认值：0注意：该字段用于普通/极速高清转码设置，对自适应码流不生效，如需给自适应码流配置分片类型，可以使用外层字段 */
  SegmentType?: number | null;
  /** 帧率分母部分注意：值必须大于0 */
  FpsDenominator?: number | null;
  /** 3D视频拼接方式，仅mv-hevc，3D视频生效，可选值：side_by_side：原视频内容左右排列布局top_bottom：原视频内容上下排列布局计费将按照切分后的分辨率尺寸上报用量及计费；默认值:side_by_side */
  Stereo3dType?: string | null;
  /** Profile，适用于不同场景。baseline: 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。main: 主流Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。high: 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。default：随原视频自动填充。 仅编码标准选择h264时出现该配置， 支持 baseline/main/high，默认为：default */
  VideoProfile?: string | null;
  /** 编码器级别，默认为自动（""）若编码标准选择H264: 支持以下选项：""，1 , 1.1 , 1.2 , 1.3 , 2 , 2.1 , 2.2 , 3 , 3.1 , 3.2 , 4 , 4.1 , 4.2 , 5 , 5.1若编码标准选择H265: 支持以下选项：""，1 , 2 , 2.1 , 3 , 3.1 , 4 , 4.1 , 5 , 5.1 , 5.2 , 6 , 6.1 , 6.2 , 8.5 */
  VideoLevel?: string | null;
  /** 参考帧之间的B帧数，默认选自动，支持 0 - 16注意：不填表示使用自动 */
  Bframes?: number | null;
  /** 码率控制模式：可选值：VBR（Variable Bit Rate）：动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。ABR（Average Bit Rate）：平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。CBR（Constant Bit Rate）：恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。VCRF（Constant Rate Factor）：恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。默认选择 VBR */
  Mode?: string | null;
  /** 显示高宽比，可选值：[1:1，2:1，default]默认值：default */
  Sar?: string | null;
  /** 自适应I帧决策，开启后，媒体处理将自动识别视频中不同场景之间的过渡点（通常是视觉上显著不同的帧，比如从一个镜头切换到另一个镜头），在这些点自适应插入关键帧（I帧），从而提高视频的随机访问性和编码效率。可选值：0：关闭自适应I帧决策 1：使用自适应I帧决策默认值：0 */
  NoScenecut?: number | null;
  /** 比特位：支持8/10，默认为8 */
  BitDepth?: number | null;
  /** 保持原始时间戳：可选值：0：表示关闭1：表示打开默认是关闭 */
  RawPts?: number | null;
  /** 按比例压缩码率，开启后，将根据比例来调整输出视频的码率。填写压缩率后，系统会根据视频源码率自动计算目标输出码率。压缩率范围0-100不填此值表示不开启，默认不开启 */
  Compress?: number | null;
  /** 启动时分片时长 */
  SegmentSpecificInfo?: SegmentSpecificInfo | null;
  /** 模板是否开启场景化 0：不开启 1：开启 默认值：0	注意：只有此字段值为1时，SceneType和CompressType字段的值才会生效 */
  ScenarioBased?: number | null;
  /** 视频场景化，可选值： normal：通用转码场景：通用转码压缩场景。pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。 默认值：normal注意：要使用此值ScenarioBased的值必须为1，否则此值不生效 */
  SceneType?: string | null;
  /** 转码策略，可选值： ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 默认值：standard_compress 注：若需要在电视上观看视频，不建议使用ultra_compress策略。ultra_compress策略计费标准为极速高清转码 + 音视频增强-去毛刺。注意：要使用此值ScenarioBased的值必须为1，否则此值不生效 */
  CompressType?: string | null;
}

/** 视频流配置参数 */
declare interface VideoTemplateInfoForUpdate {
  /** 视频流的编码格式，可选值：h264：H.264 编码h265：H.265 编码h266：H.266 编码av1：AOMedia Video 1 编码vp8：VP8 编码vp9：VP9 编码mpeg2：MPEG2 编码dnxhd：DNxHD 编码mv-hevc：MV-HEVC 编码注意：av1 编码容器目前只支持 mp4 ，webm，mkv。注意：H.266 编码容器目前只支持 mp4 ，hls，ts，mov。注意：VP8、VP9编码容器目前只支持webm，mkv。注意：MPEG2、dnxhd 编码容器目前只支持mxf。注意：MV-HEVC编码容器目前只支持mp4，hls，mov。其中hls格式只支持mp4分片格式。且要求输入源为全景视频（带多视角）。 */
  Codec?: string | null;
  /** 视频帧率，取值范围：当FpsDenominator的值为空时，范围：[0, 120]，单位：Hz；当FpsDenominator的值不为空时，Fps/FpsDenominator的范围：[0,120]当取值为 0，表示帧率和原始视频保持一致。 */
  Fps?: number | null;
  /** 视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。当取值为 0，表示视频码率和原始视频保持一致。 */
  Bitrate?: number | null;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。注意：自适应模式时，Width不能小于Height。 */
  ResolutionAdaptive?: string | null;
  /** 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。注意：Codec为MV-HEVC时可以支持到7680 */
  Width?: number | null;
  /** 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。注意：Codec为MV-HEVC时可以支持到7680 */
  Height?: number | null;
  /** 关键帧 I 帧之间的间隔，允许按帧或秒自定义GOP长度，取值范围：0 和 [1, 100000]。当填 0 时，系统将自动设置 gop 长度。 */
  Gop?: number | null;
  /** Gop数值单位，可选值： frame：表示帧 second：表示秒默认值：frame */
  GopUnit?: string | null;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。smarttailor：智能剪裁：智能选取视频画面，来保证画面比例裁剪。默认值：black 。 */
  FillType?: string | null;
  /** 视频的恒定码率控制因子，取值范围为[0, 51]，不填表示“自动”。如果没有特殊需求，建议不指定该参数。当Mode参数设置为VBR时，如果同时配置了Vcrf值，MPS将在VBR模式下处理视频，同时考虑Vcrf和Bitrate参数的设置，以平衡视频质量、码率、转码效率和文件大小。当Mode参数设置为CRF，Bitrate设置将失效，编码将根据Vcrf值进行。当Mode参数选择ABR或CBR时，无需配置Vcrf值。注意：需要修改为自动时，填100 */
  Vcrf?: number | null;
  /** 内容自适应编码。可选值：0：不开启1：开启默认值: 0. 当开启该参数时，将会自适应生成多个不同分辨率，不同码率的码流， 其中VideoTemplate的宽和高为多个码流中的最大分辨率，VideoTemplate中的码率为多个码流中的最高码率， VideoTemplate中的vcrf为多个码流中的最高质量。 当不设置分辨率、码率和vcrf时， ContentAdaptStream 参数生成的最高分辨率为视频源的分辨率，视频质量为接近vmaf95分。 若要开启该参数或了解计费细节, 请联系您的腾讯云商务。 */
  ContentAdaptStream?: number | null;
  /** 分片平均时长，取值范围：（0-10]，单位：秒默认值：10注意：只在封装格式HLS时使用 */
  HlsTime?: number | null;
  /** hls 分片类型，可选值：0：HLS+TS 切片2：HLS+TS byte range7：HLS+MP4 切片5：HLS+MP4 byte range默认值：0注意：该字段用于普通/极速高清转码设置，对自适应码流不生效，如需给自适应码流配置分片类型，可以使用外层字段 */
  SegmentType?: number | null;
  /** 帧率分母部分注意：值必须大于0 */
  FpsDenominator?: number | null;
  /** 3D视频拼接方式，仅mv-hevc，3D视频生效，可选值：side_by_side：原视频内容左右排列布局top_bottom：原视频内容上下排列布局计费将按照切分后的分辨率尺寸上报用量及计费；默认值:side_by_side */
  Stereo3dType?: string | null;
  /** Profile，适用于不同场景。 baseline: 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。 main: 主流Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。 high: 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。default：随原视频自动填充仅编码标准选择h264时出现该配置，默认为：default */
  VideoProfile?: string | null;
  /** 编码器级别，默认为自动（""）若编码标准选择H264: 支持以下选项：""，1 , 1.1 , 1.2 , 1.3 , 2 , 2.1 , 2.2 , 3 , 3.1 , 3.2 , 4 , 4.1 , 4.2 , 5 , 5.1 若编码标准选择H265: 支持以下选项：""，1 , 2 , 2.1 , 3 , 3.1 , 4 , 4.1 , 5 , 5.1 , 5.2 , 6 , 6.1 , 6.2 , 8.5 */
  VideoLevel?: string | null;
  /** 最大连续B帧数，默认选自动，支持 0 - 16和-1注意：-1表示修改为自动值 */
  Bframes?: number | null;
  /** 码率控制模式：可选值： VBR（Variable Bit Rate）：动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。 ABR（Average Bit Rate）：平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。 CBR（Constant Bit Rate）：恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。 VCRF（Constant Rate Factor）：恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。 默认选择 VBR */
  Mode?: string | null;
  /** 显示高宽比，可选值：[1:1，2:1，default]默认值：default */
  Sar?: string | null;
  /** 自适应I帧决策，开启后，媒体处理将自动识别视频中不同场景之间的过渡点（通常是视觉上显著不同的帧，比如从一个镜头切换到另一个镜头），在这些点自适应插入关键帧（I帧），从而提高视频的随机访问性和编码效率。可选值： 0：关闭自适应I帧决策 1：使用自适应I帧决策 默认值：0 */
  NoScenecut?: number | null;
  /** 比特位：支持8/10，默认为8 */
  BitDepth?: number | null;
  /** 保持原始时间戳：可选值： 0：表示关闭 1：表示打开 默认是关闭 */
  RawPts?: number | null;
  /** 按比例压缩码率，开启后，将根据比例来调整输出视频的码率。填写压缩率后，系统会根据视频源码率自动计算目标输出码率。压缩率范围0-100，可选值：[0-100]和-1 注意：-1表示修改为自动 */
  Compress?: number | null;
  /** 启动时分片时长 */
  SegmentSpecificInfo?: SegmentSpecificInfo | null;
  /** 模板是否开启场景化 0：不开启 1：开启 默认值：0	注意：只有此字段值为1时，SceneType和CompressType字段的值才会生效 */
  ScenarioBased?: number | null;
  /** 视频场景化，可选值： normal：通用转码场景：通用转码压缩场景 pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。默认值：normal注意：要使用此值ScenarioBased的值必须为1，否则此值不生效 */
  SceneType?: string | null;
  /** 转码策略，可选值： ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 默认值：standard_compress 注：若需要在电视上观看视频，不建议使用ultra_compress策略。ultra_compress策略计费标准为极速高清转码 + 音视频增强-去毛刺。注意：要使用此值ScenarioBased的值必须为1，否则此值不生效 */
  CompressType?: string | null;
}

/** 多视角图生 3D 场景下，MultiViewImages 数组中的单个视角。 */
declare interface ViewImage {
  /** 视角类型枚举值：front： 正视图（必填）back： 背视图left： 左视图right： 右视图top： 顶视图bottom： 底视图left_front： 左前 45 度right_front： 右前 45 度MultiViewImages 数组长度 2 至 8；必须包含 front 视角；除 front 外至少提供 1 个其他视角；同一 ViewType 不允许重复；每项必须提供 ViewImageUrl。 */
  ViewType: string | null;
  /** 图片 URL（http/https）。支持 jpeg / jpg / png / webp，要求分辨率大于 128x128、大小小于 10MB；不支持 Base64。 */
  ViewImageUrl: string | null;
}

/** 音色信息 */
declare interface VoiceInfo {
  /** 音色ID */
  VoiceId?: string;
  /** 音色名 */
  Name?: string;
  /** 音色描述信息 */
  Description?: string;
  /** 音色类别枚举值：system： 系统音色 */
  Category?: string;
  /** 性别枚举值：male： 男female： 女 */
  Gender?: string;
  /** 年龄枚举值：child： 儿童teenager： 少年youth： 青年middle_aged： 中年senior： 老年unknown： 未知 */
  Age?: string;
  /** 支持语种列表如：en */
  Languages?: string[];
  /** 试听音频URL */
  AudioUrl?: string;
  /** 标签列表如：温柔 */
  Labels?: string[];
  /** 推荐场景如：教育 */
  Scenes?: string[];
  /** 音色所属引擎 */
  Engine?: string;
  /** 音色创建时间 */
  CreatedAt?: string;
  /** 音色信息更新时间 */
  UpdatedAt?: string;
}

/** 音色属性 */
declare interface VoiceProfile {
  /** 音色名 */
  Name?: string;
  /** 音色描述 */
  Description?: string;
  /** 性别枚举值：male： 男性female： 女性unknown： 未知 */
  Gender?: string;
  /** 年龄枚举值：child： 儿童teenager： 少年youth： 青年middle_aged： 中年senior： 老年unknown： 未知 */
  Age?: string;
  /** 语言，当前支持：zh 中文 (Chinese)en 英语 (English)ja 日语 (Japanese)de 德语 (German)fr 法语 (French)ko 韩语 (Korean)ru 俄语 (Russian)uk 乌克兰语 (Ukrainian)pt 葡萄牙语 (Portuguese)it 意大利语 (Italian)es 西班牙语 (Spanish)id 印度尼西亚语 (Indonesian)nl 荷兰语 (Dutch)tr 土耳其语 (Turkish)fil 菲律宾语 (Filipino)ms 马来语 (Malay)el 希腊语 (Greek)fi 芬兰语 (Finnish)hr 克罗地亚语 (Croatian)sk 斯洛伐克语 (Slovak)pl 波兰语 (Polish)sv 瑞典语 (Swedish)hi 印地语 (Hindi)bg 保加利亚语 (Bulgarian)ro 罗马尼亚语 (Romanian)ar 阿拉伯语 (Arabic)cs 捷克语 (Czech)da 丹麦语 (Danish)ta 泰米尔语 (Tamil)hun 匈牙利语（Hungarian）vi 越南语（Vietnamese）no 挪威语（Norwegian）yue 粤语（Cantonese）th 泰语（Thai）he 希伯来语（Hebrew）ca 加泰罗尼亚语（Catalan）nn 尼诺斯克语（Nynorsk）af 阿非利卡语（Afrikaans）fa 波斯语（Persian）sl 斯洛文尼亚语（Slovenian） */
  Languages?: string[];
  /** 标签 */
  Labels?: string[];
  /** 使用场景 */
  Scenes?: string[];
}

/** 音色更新字段 */
declare interface VoiceUpdateFields {
  /** 音色名 */
  Name?: string;
  /** 音色描述 */
  Description?: string;
  /** 性别枚举值：male： 男female： 女unknown： 未知 */
  Gender?: string;
  /** 年龄枚举值：child： 儿童teenager： 少年youth： 青年middle_aged： 中年senior： 老年unknown： 未知 */
  Age?: string;
  /** 语言 */
  Languages?: string[];
  /** 标签 */
  Labels?: string[];
  /** 场景 */
  Scenes?: string[];
  /** 试听音频 */
  AudioUrl?: string;
}

/** 音量均衡配置 */
declare interface VolumeBalanceConfig {
  /** 能力配置开关，可选值：ON：开启；OFF：关闭。默认值：ON。 */
  Switch?: string;
  /** 类型，可选值：loudNorm：响度标准化gainControl：减小突变默认值：loudNorm。 */
  Type?: string | null;
}

/** 媒体处理任务中的水印参数类型 */
declare interface WatermarkInput {
  /** 水印模板 ID。 */
  Definition: number;
  /** 水印自定义参数，当 Definition 填 0 时有效。该参数用于高度定制场景，建议您优先使用 Definition 指定水印参数。水印自定义参数不支持截图打水印。 */
  RawParameter?: RawWatermarkParameter;
  /** 文字内容，长度不超过100个字符。仅当水印类型为文字水印时填写。文字水印不支持截图打水印。 */
  TextContent?: string;
  /** SVG 内容。长度不超过 2000000 个字符。仅当水印类型为 SVG 水印时填写。SVG 水印不支持截图打水印。 */
  SvgContent?: string;
  /** 水印的起始时间偏移，单位：秒。不填或填0，表示水印从画面出现时开始显现。不填或填0，表示水印从画面开始就出现；当数值大于0时（假设为 n），表示水印从画面开始的第 n 秒出现；当数值小于0时（假设为 -n），表示水印从离画面结束 n 秒前开始出现。注：只用于视频场景，截图不支持。 */
  StartTimeOffset?: number;
  /** 水印的结束时间偏移，单位：秒。不填或填0，表示水印持续到画面结束；当数值大于0时（假设为 n），表示水印持续到第 n 秒时消失；当数值小于0时（假设为 -n），表示水印持续到离画面结束 n 秒前消失。注：只用于视频场景，截图不支持。 */
  EndTimeOffset?: number;
}

/** 水印模板详情 */
declare interface WatermarkTemplate {
  /** 水印模板唯一标识。 */
  Definition?: number;
  /** 水印类型，取值：image：图片水印；text：文字水印。 */
  Type?: string;
  /** 水印模板名称。 */
  Name?: string;
  /** 模板描述信息。 */
  Comment?: string;
  /** 水印图片原点距离视频图像原点的水平位置。当字符串以 % 结尾，表示水印 Left 为视频宽度指定百分比的位置，如 10% 表示 Left 为视频宽度的 10%；当字符串以 px 结尾，表示水印 Left 为视频宽度指定像素的位置，如 100px 表示 Left 为 100 像素。 */
  XPos?: string;
  /** 水印图片原点距离视频图像原点的垂直位置。当字符串以 % 结尾，表示水印 Top 为视频高度指定百分比的位置，如 10% 表示 Top 为视频高度的 10%；当字符串以 px 结尾，表示水印 Top 为视频高度指定像素的位置，如 100px 表示 Top 为 100 像素。 */
  YPos?: string;
  /** 图片水印模板，仅当 Type 为 image，该字段有效。 */
  ImageTemplate?: ImageWatermarkTemplate | null;
  /** 文字水印模板，仅当 Type 为 text，该字段有效。 */
  TextTemplate?: TextWatermarkTemplateInput | null;
  /** SVG 水印模板，当 Type 为 svg，该字段有效。 */
  SvgTemplate?: SvgWatermarkInput | null;
  /** 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  UpdateTime?: string;
  /** 原点位置，可选值：TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。 */
  CoordinateOrigin?: string;
}

/** 白模输入内容 */
declare interface WhiteModelContent {
  /** 片段类型枚举值：text： 提示词image_url： 参考图片URLblender_url： blender工程文件URL */
  Type?: string;
  /** 文本内容（type="text" 时必填） */
  Text?: string;
  /** URL地址内容 */
  Url?: string;
}

/** 白模用量汇总 */
declare interface WhiteModelUsage {
  /** 上下文输入累计 */
  InputTokens?: number;
  /** 原始输入里命中缓存的部分（input_tokens 的子集） */
  CachedReadTokens?: number;
  /** 新写入缓存的部分（input_tokens 的子集） */
  CacheWriteTokens?: number;
  /** 模型输出累计 */
  OutputTokens?: number;
  /** 总的上下文累计 */
  TotalTokens?: number;
}

/** 字词信息。 */
declare interface WordResult {
  /** 字词文本。 */
  Word?: string;
  /** 字词起始时间戳，单位秒。 */
  Start?: number;
  /** 字词结束时间戳，单位秒。 */
  End?: number;
  /** 翻译文本 */
  Trans?: string;
}

/** 工作流信息详情。 */
declare interface WorkflowInfo {
  /** 工作流 ID。 */
  WorkflowId?: number;
  /** 工作流名称。 */
  WorkflowName?: string;
  /** 工作流状态，取值范围：Enabled：已启用，Disabled：已禁用。 */
  Status?: string;
  /** 工作流绑定的输入规则，当上传视频命中该规则到该对象时即触发工作流。 */
  Trigger?: WorkflowTrigger;
  /** 媒体处理的文件输出存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理类型任务参数。 */
  MediaProcessTask?: MediaProcessTaskInput;
  /** 视频内容审核类型任务参数。 */
  AiContentReviewTask?: AiContentReviewTaskInput | null;
  /** 视频内容分析类型任务参数。 */
  AiAnalysisTask?: AiAnalysisTaskInput | null;
  /** 视频内容识别类型任务参数。 */
  AiRecognitionTask?: AiRecognitionTaskInput | null;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。 */
  TaskPriority?: number;
  /** 媒体处理生成的文件输出的目标目录，如/movie/201907/。 */
  OutputDir?: string;
  /** 工作流创建时间，使用 ISO 日期格式。 */
  CreateTime?: string;
  /** 工作流最后修改时间，使用 ISO 日期格式。 */
  UpdateTime?: string;
}

/** 媒体处理任务信息 */
declare interface WorkflowTask {
  /** 媒体处理任务 ID。 */
  TaskId?: string;
  /** 任务流状态，取值：PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。 */
  ErrCode?: number;
  /** 源异常时返回对应异常Message，否则请使用各个具体任务的 Message。 */
  Message?: string;
  /** 媒体处理的目标文件信息。 */
  InputInfo?: MediaInputInfo | null;
  /** 原始视频的元信息。 */
  MetaData?: MediaMetaData | null;
  /** 媒体处理任务的执行状态与结果。 */
  MediaProcessResultSet?: MediaProcessTaskResult[];
  /** 视频内容审核任务的执行状态与结果。 */
  AiContentReviewResultSet?: AiContentReviewResult[];
  /** 视频内容分析任务的执行状态与结果。 */
  AiAnalysisResultSet?: AiAnalysisResult[];
  /** 视频内容识别任务的执行状态与结果。 */
  AiRecognitionResultSet?: AiRecognitionResult[];
  /** 媒体质检任务的执行状态与结果。 */
  AiQualityControlTaskResult?: ScheduleQualityControlTaskResult | null;
  /** 智能字幕任务的执行结果 */
  SmartSubtitlesTaskResult?: SmartSubtitlesResult[] | null;
  /** 智能擦除任务的执行结果 */
  SmartEraseTaskResult?: SmartEraseTaskResult | null;
  /** AI配音任务的执行结果。 */
  AiDubbingTaskResult?: AIDubbingTaskResult;
}

/** 输入规则，当上传视频命中该规则时，即触发工作流。 */
declare interface WorkflowTrigger {
  /** 触发器的类型，可选值：CosFileUpload：COS触发AwsS3FileUpload：AWS触发，目前只支持转码任务。只有编排支持，工作流不支持。 */
  Type: string;
  /** 当 Type 为 CosFileUpload 时必填且有效，为 COS 触发规则。 */
  CosFileUploadTrigger?: CosFileUploadTrigger | null;
  /** 当 Type 为 AwsS3FileUpload 时必填且有效，为 AWS S3 触发规则。注意：目前AWS的S3、对应触发队列SQS、回调队列SQS的秘钥需要一致。 */
  AwsS3FileUploadTrigger?: AwsS3FileUploadTrigger | null;
}

declare interface ActivateSSAIRequest {
}

declare interface ActivateSSAIResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ActivateStreamPackageRequest {
}

declare interface ActivateStreamPackageResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchDeleteStreamLinkFlowRequest {
  /** EventId。 */
  EventId: string;
  /** Event关联的流Id数组，如果不传默认删除Event下面的所有媒体传输流。 */
  FlowIds?: string[];
}

declare interface BatchDeleteStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchProcessMediaRequest {
  /** 媒体处理的文件输入信息。 */
  InputInfo: MediaInputInfo[];
  /** 媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。注意：当InputInfo.Type为URL时，该参数是必填项，目前只支持COS输出 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理生成的文件输出的目标目录，必选以 / 开头和结尾，如/movie/201907/。如果不填，表示与 InputInfo 中文件所在的目录一致。 */
  OutputDir?: string;
  /** 智能字幕 */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 任务流的优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。 */
  TasksPriority?: number;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
  /** 是否跳过元信息获取，可选值：0：表示不跳过1：表示跳过默认值：0 */
  SkipMateData?: number;
  /** 执行模式，可选值：Parallel: 并发执行Serial: 串行执行注意：默认并发执行。 */
  TaskMode?: string;
}

declare interface BatchProcessMediaResponse {
  /** 任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchStartStreamLinkFlowRequest {
  /** EventId。 */
  EventId: string;
  /** Event关联的流Id数组，如果不传默认启动Event下面的所有媒体传输流。 */
  FlowIds?: string[];
}

declare interface BatchStartStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BatchStopStreamLinkFlowRequest {
  /** EventId。 */
  EventId: string;
  /** 流Id，如果不传默认停止Event下所有的媒体传输流。 */
  FlowIds?: string[];
}

declare interface BatchStopStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ChangeVoiceRequest {
  /** 待转换音频base64编码 */
  AudioData?: string;
  /** 待转换音频Url，AudioData为空时有效 */
  AudioUrl?: string;
  /** 音色ID */
  VoiceId?: string;
  /** 输出相关参数 */
  Output?: SyncDubbingOutputOption;
  /** 扩展参数，json字符串 */
  ExtParam?: string;
}

declare interface ChangeVoiceResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 结果音频的base64编码，默认mp3格式 */
  AudioData?: string;
  /** 结果音频url，有效期24小时 */
  AudioUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CloneViralRequest {
  /** 爆款视频Url */
  VideoUrl: string;
  /** 处理类型枚举值：script ： 脚本级爆款复刻motion： 动作级爆款复刻depth： 深度估计 */
  Mode?: string;
  /** 产品信息。除深度提取外，其他模式必填 */
  Product?: CloneViralProduct;
  /** AIGC生视频相关参数 */
  AIGCParam?: CloneViralAIGC;
  /** 内容/风格相关参数 */
  ContentParam?: CloneViralContent;
  /** 模特形象 */
  Persona?: CloneViralPersona;
  /** 输出相关参数 */
  Output?: CloneViralOutputOption;
  /** 其他参考素材（如背景、服装） */
  Reference?: CloneViralReference;
}

declare interface CloneViralResponse {
  /** 任务状态，失败时返回FAIL */
  Status?: string;
  /** 失败时返回错误信息 */
  Message?: string;
  /** 任务创建成功后，返回的任务ID。 调用查询接口，轮询获取任务进度及生成结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CloneVoiceRequest {
  /** 克隆音频base64编码 */
  AudioData?: string;
  /** 克隆音频Url，AudioData为空时有效 */
  AudioUrl?: string;
  /** 克隆音频语言，默认中文。 当前支持语言同语音合成TextLang */
  AudioLang?: string;
  /** 音色属性。音色查询和匹配使用 */
  VoiceProfile?: VoiceProfile;
  /** 试听文本 */
  Text?: string;
  /** 试听文本语言，不填默认自动检测。当前支持语言同语音合成 */
  TextLang?: string;
  /** 输出相关参数，可以指定输出音频形式等。默认输出音频base64。 */
  Output?: SyncDubbingOutputOption;
  /** 扩展参数，json字符串 */
  ExtParam?: string;
}

declare interface CloneVoiceResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 克隆生成的音色ID */
  VoiceId?: string;
  /** 合成音频的base64编码 */
  AudioData?: string;
  /** 合成音频Url，有效期24小时 */
  AudioUrl?: string;
  /** 扩展信息，json字符串 */
  ExtInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAIAnalysisTemplateRequest {
  /** 视频内容分析模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 视频内容分析模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 智能分类任务控制参数。 */
  ClassificationConfigure?: ClassificationConfigureInfo;
  /** 智能标签任务控制参数。 */
  TagConfigure?: TagConfigureInfo;
  /** 智能封面任务控制参数。 */
  CoverConfigure?: CoverConfigureInfo;
  /** 智能按帧标签任务控制参数。 */
  FrameTagConfigure?: FrameTagConfigureInfo;
}

declare interface CreateAIAnalysisTemplateResponse {
  /** 视频内容分析模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAIRecognitionTemplateRequest {
  /** 视频内容识别模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 视频内容识别模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 人脸识别控制参数。 */
  FaceConfigure?: FaceConfigureInfo;
  /** 文本全文识别控制参数。 */
  OcrFullTextConfigure?: OcrFullTextConfigureInfo;
  /** 文本关键词识别控制参数。 */
  OcrWordsConfigure?: OcrWordsConfigureInfo;
  /** 语音全文识别控制参数。 */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo;
  /** 语音关键词识别控制参数。 */
  AsrWordsConfigure?: AsrWordsConfigureInfo;
  /** 语音翻译控制参数。 */
  TranslateConfigure?: TranslateConfigureInfo;
}

declare interface CreateAIRecognitionTemplateResponse {
  /** 视频内容识别模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAdaptiveDynamicStreamingTemplateRequest {
  /** 自适应转码格式，取值范围：HLS，MPEG-DASH。 */
  Format: string;
  /** 转自适应码流输出子流参数信息，最多输出10路子流。注意：各个子流的帧率必须保持一致；如果不一致，采用第一个子流的帧率作为输出帧率。 */
  StreamInfos: AdaptiveStreamTemplate[];
  /** 模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 是否禁止视频低码率转高码率，取值范围：0：否，1：是。默认为否。 */
  DisableHigherVideoBitrate?: number;
  /** 是否禁止视频分辨率转高分辨率，取值范围：0：否，1：是。默认为否。 */
  DisableHigherVideoResolution?: number;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 是否为纯音频，0表示视频模板，1表示纯音频模板当值为1：1. StreamInfos.N.RemoveVideo=12. StreamInfos.N.RemoveAudio=03. StreamInfos.N.Video.Codec=copy当值为0：1. StreamInfos.N.Video.Codec不能为copy2. StreamInfos.N.Video.Fps不能为null注意：此值只是区分模板类型，任务使用RemoveAudio和RemoveVideo的值 */
  PureAudio?: number;
  /** 分片类型，可选值： ts-segment：HLS+TS 切片 ts-byterange：HLS+TS byte range mp4-segment：HLS+MP4 切片 mp4-byterange：HLS/DASH+MP4 byte range ts-packed-audio：HLS+TS+Packed Audio 切片 mp4-packed-audio：HLS+MP4+Packed Audio 切片 ts-ts-segment：HLS+TS+TS 切片 ts-ts-byterange：HLS+TS+TS byte range mp4-mp4-segment：HLS+MP4+MP4 切片 mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range ts-packed-audio-byterange：HLS+TS+Packed Audio byte range mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-byterange或mp4-mp4-byterange。 */
  SegmentType?: string;
}

declare interface CreateAdaptiveDynamicStreamingTemplateResponse {
  /** 自适应转码模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentRecordTaskRequest {
  /** 直播间URL */
  LiveRoomUrl: string;
  /** 最长录制时长单位：分最长支持720分 */
  MaxDurationMinutes: number;
  /** 文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。 */
  StoreCosParam: AgentStoreCosParam;
  /** 定时录制开始时刻参数格式：2026-07-03T12:10:28.065902+08:00空表示提交后立即开始录制；非空表示从该时刻开始录制 */
  StartTime?: string;
  /** 中断策略枚举值：STOP_ON_INTERRUPT： 直播流中断后立即结束录制CONTINUE_UNTIL_END： 直播流中断时忽略中断，继续录制直到任务结束时间默认值：STOP_ON_INTERRUPT */
  InterruptPolicy?: string;
}

declare interface CreateAgentRecordTaskResponse {
  /** 任务创建成功后，返回的任务ID。调用查询接口，轮询获取任务进度及生成结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAgentWhiteModelTaskRequest {
  /** 模型档位枚举值：PRO： 极致质量FLASH： 均衡主力LITE： 快速草稿 */
  Model: string;
  /** 输入内容片段（至少一项） */
  Content: WhiteModelContent[];
  /** 续写所基于的前一个任务 ID；空表示新建。 */
  PreviousTaskId?: string;
  /** 画面宽高比，形如 "16:9"， “4:3”， “1:1”；可空。 */
  AspectRatio?: string;
}

declare interface CreateAgentWhiteModelTaskResponse {
  /** 任务创建成功后，返回的任务ID。调用查询接口，轮询获取任务进度及生成结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAiDramaTaskRequest {
  /** ai漫剧输入 */
  Input: AiDramaInput;
  /** 用户cos信息 */
  CosInfo?: VideoDramaCosInfo;
}

declare interface CreateAiDramaTaskResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAiFissionTaskRequest {
  /** ai视频裂变输入信息 */
  Input: AiFissionInput;
  /** 用户cos信息 */
  CosInfo?: VideoDramaCosInfo;
  /** ai视频裂变任务信息 */
  TaskInfo?: FissionTaskInfo;
}

declare interface CreateAiFissionTaskResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAigcAudioTaskRequest {
  /** 模型名称。生音乐当前支持的模型: GL、MiniMaxMusic、EL、Mureka。 */
  ModelName?: string;
  /** 指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。模型GL支持的版本号：3.0-clip、3.0-pro。模型MiniMaxMusic支持的版本号：2.0、2.5、2.6， 3.0。模型EL支持的版本号: compose_v2、sound_t2s_v2。模型Mureka支持的版本号: song_8、song_9、song_9.5、instrumental_8、instrumental_9、instrumental_9.5。 */
  ModelVersion?: string;
  /** 指定场景生音频。音乐: music。 */
  SceneType?: string;
  /** 生成音乐的描述。(注：最大支持2000字符)。 */
  Prompt?: string;
  /** 参考视频信息。仅部分模型支持。Kling的视频生音效。EL的视频配背景音乐。 */
  VideoInfos?: AigcAudioReferenceVideoInfo[];
  /** 传入参考音频信息。MiniMaxMusic的翻唱功能使用。比如传入音频生成音乐时需要传入。 */
  AudioInfos?: AigcAudioReferenceAudioInfo[];
  /** 文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。 */
  StoreCosParam?: AigcStoreCosParam;
  /** 用于传入要求的额外参数。 */
  ExtraParameters?: AigcAudioExtraParam;
  /** 用于传入一些模型需要的特殊场景参数，Json格式序列化成字符串。示例MinimaxMusic模型传入歌词时：{"lyric":{"小马在快乐奔跑，花儿在开放"}}MiniMaxMusic生纯音乐参数使用示例: "AdditionalParameters":"{"is_instrumental":true}"。支持的透传参数有: lyrics，is_instrumental，aigc_watermark，sample_rate，bitrate。EL生音乐支持透传的参数有:PromptInfluence，WithTimestamps，CompositionPlan，ForceInstrumental等参数。Mureka模型支持的透传参数有：n: 指定输出音频文件数。非instrumental版本支持：lyrics，gender，reference_id，melody_id。instrumental版本支持：instrumental_id。 */
  AdditionalParameters?: string;
  /** 接口操作者名称。 */
  Operator?: string;
}

declare interface CreateAigcAudioTaskResponse {
  /** 任务创建成功后，返回的任务ID。调用查询接口，轮询获取任务进度及生成结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAigcImageTaskRequest {
  /** 模型名称。当前支持的模型列表：Hunyuan，Qwen，Vidu，Kling，wand-vega-image。 */
  ModelName?: string;
  /** 指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。Hunyuan，可选 [3.5-preview、3.0]。Vidu，可选 [q2]。Kling，可选 [2.1、O1、3.0、3.0-Omni]。Qwen，可选 [0925]。wand-vega-image，可选[1.0-lite, 1.0-flash, 1.0-pro]。 */
  ModelVersion?: string;
  /** 场景化生图使用，仅部分模型支持。枚举值：3d_panorama： 全景图。仅Hunyuan支持。 */
  SceneType?: string;
  /** 生成图片的描述。当未传入参考图片时，此参数必填。 */
  Prompt?: string;
  /** 用于描述您想要阻止模型生成的内容。 注意：部分模型支持。例如：顶部照明、明亮的色彩、人物、动物、多辆汽车、风。 */
  NegativePrompt?: string;
  /** 默认取值为False，模型会严格地遵循指令。如果需要更精细的prompt获得最佳效果，可将此参数设置为True，将自动优化传入的prompt，以提升生成质量。 */
  EnhancePrompt?: boolean;
  /** 用于传入参考的资源图片信息，默认支持传入一张图片。支持多图输入的模型：Kling 2.1，可支持最多 4 张图片输入作为资源图。Kling 3.0-Omni，可支持最多 10 张图片输入作为资源图。Kling O1，可支持最多 10 张图片输入作为资源图。Vidu q2，可支持最多 7 张图片输入作为资源图。Hunyuan 3.5-preview 可最多支持5张参数图，3.0 可支持最多 3 张图片输入作为资源图。wand-vega-image 最多支持10张，每张大小不超过20M。注意：推荐图片小于7M，各模型限制不同。图片格式支持：jpeg, png, webp。 */
  ImageInfos?: AigcImageInfo[];
  /** 指定图片输出张数。目前默认支持输出 1 张。 */
  OutputImageCount?: number;
  /** 用于传入模型要求的额外参数。 */
  ExtraParameters?: AigcImageExtraParam;
  /** 用于传入一些模型需要的特殊场景参数，Json格式序列化成字符串。 Hunyuan 3.0，支持自由设置分辨率宽高，宽、高均在 [512, 2048] 像素范围内，宽高乘积 ≤ 1024x1024 像素。Qwen 0925，支持自由设置分辨率宽高，合法总像素范围 [512x512=261632, 2048x2048=4194304]。Hunyuan 3.5-preivew, 支持多轮编辑，可通过携带previous_task_id的方式来继续编辑图片。示例： {"size":"1024x1024"}， {"previous_task_id":"4-AigcVideo-56349234"}。 */
  AdditionalParameters?: string;
  /** 文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。 */
  StoreCosParam?: AigcStoreCosParam;
  /** 接口操作者名称。 */
  Operator?: string;
}

declare interface CreateAigcImageTaskResponse {
  /** 返回的任务ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAigcVideoTaskRequest {
  /** 模型名称。当前支持的模型列表:Hunyuan，wand-vega-video，Hailuo，Kling，Vidu，PixVerse，Mingmou，H2。 */
  ModelName?: string;
  /** 指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。Hunyuan，可选 [1.5]。wand-vega-video, 可选[1.0-lite]。Hailuo，可选 [02、2.3、2.3-fast、H3、H3-Max]。Kling，可选 [2.5、O1、2.6、3.0、3.0-Omni、3.0-turbo、4.0、4.0-Omni]。Vidu，可选 [q2、q2-pro、q2-turbo、q3-pro、q3-turbo、q3、q3-mix、q4-preview]。PixVerse，可选 [v5.6、v6、c1]。H2，可选 [1.0、1.1]。 */
  ModelVersion?: string;
  /** 指定场景生成视频。注意：仅部分模型支持指定场景。Kling支持：动作控制，motion_control；数字人，avatar_i2v；对口型，lip_sync。Mingmou支持：横转竖，land2port。Vidu支持：特效模板，template_effect。Hunyuan支持: 3d世界模型, 3d_scene；涉及的返回文件非视频。 */
  SceneType?: string;
  /** 生成视频的描述。当未传入图片时，此参数必填。 */
  Prompt?: string;
  /** 用于描述您想要阻止模型生成的内容。注意：部分模型支持。例如：顶部照明、明亮的色彩。人物、动物。多辆汽车、风。 */
  NegativePrompt?: string;
  /** 默认取值为False，模型会严格地遵循指令。如果需要更精细的prompt获得最佳效果，可将此参数设置为True，将自动优化传入的prompt，以提升生成质量。 */
  EnhancePrompt?: boolean;
  /** 用于指导视频生成的图片 URL。该URL需外网可访问。注意：推荐图片大小不超过10M，不同模型大小限制不相同，可查看相应模型官网获取更完整描述。支持的图片格式：jpeg、png。 */
  ImageUrl?: string;
  /** 模型将以此参数传入的图片作为尾帧画面来生成视频。支持此参数的模型：Kling，O1、3.0、3.0-Omni、4.0、4.0-Omni 支持首尾帧。Kling，2.5、2.6 在 Resolution:1080P 的情况下支持首尾帧。Vidu，q2-pro、q2-turbo、q3-pro、q3-turbo 支持首尾帧。PixVerse，v5.6、v6、c1 支持首尾帧。Hailuo，02 支持首尾帧。wand-vega-video，1.0-lite 支持首尾帧。注意：推荐图片大小不超过10M，各模型限制不同。支持的图片格式：jpeg、png。 */
  LastImageUrl?: string;
  /** 包含多张素材资源图片的列表，用于描述模型在生成视频时要使用的资源图片。支持多图输入的模型：Vidu，q2、q2-pro、q3-turbo、q3、q3-mix、q4-preview 支持多图参考生视频。q2、q2-pro、q3-turbo、q3、q3-mix 支持上传 1-7 张图片，可通过 ImageInfos 里面的 ReferenceType 作为主体 id 来传入。q4-preview 支持上传 1-15 张图片。wand-vega-video，1.0-lite支持最多9张参考图。Kling，O1、3.0-Omni、4.0-Omni 支持多图参考生视频。Kling O1、3.0-Omni 支持上传 1-7 张图片。当有参考视频时，支持上传 0-4 张图片。Kling 4.0-Omni 支持最多 10 张图片。PixVerse，v5.6、v6、c1 支持多图参考生视频。支持上传 1-7 张图片，需要通过 ImageInfos 里面的 Text 字段传入图片名称。H2，1.0 支持多图参数生视频。支持上传 1-9 张图片。当有参考视频时，支持上传 0-5 张图片。Hailuo H3、H3-Max 支持上传 1-9 张图片。注意：图片大小不超过10M。支持的图片格式：jpeg、png。 */
  ImageInfos?: AigcVideoReferenceImageInfo[];
  /** 目前仅 Kling O1、Kling 3.0-Omni、Kling 4.0-Omni、Vidu q2-pro、H2 1.0、Hailuo H3、Hailuo H3-Max 支持参考视频信息传入。Kling O1、3.0-Omni 可作为特征参考视频，也可作为待编辑视频，默认为待编辑视频；可选择性保留视频原声。Vidu q2-pro 支持视频参考。H2 1.0 支持视频参考。Kling 4.0-Omni 可作为特征参考视频，也可作为待编辑视频。最多添加 1 段待编辑视频。Hailuo H3、Hailuo H3-Max 支持视频参考。 */
  VideoInfos?: AigcVideoReferenceVideoInfo[];
  /** 部分模型支持参考音频传入，使用URL传入。 */
  AudioInfos?: AigcVideoReferenceAudioInfo[];
  /** 主体信息。 */
  SubjectInfos?: AigcVideoReferenceSubjectInfo[];
  /** 生成视频的时长。注意：Kling，默认：5 秒。O1 支持 3-10 秒。3.0-Omni 支持 3-15 秒，当使用视频参考时只支持 3-10 秒。3.0 支持 3-15 秒。4.0、4.0-Omni 支持 3-30 秒。其他版本支持 5、10 秒。wand-vega-video, 1.0-lite支持：4-15秒。Hailuo 的 std 模式可支持 6、10 秒，其他仅 6 秒。默认：6 秒。Hailuo H3 支持 4-15 秒。Hailuo H3-Max 支持 5-15 秒。Vidu，默认：5 秒。q3-pro、q3-turbo、q3、q3-mix、q4-preview 支持 3-16 秒。q2-pro、q2-turbo、q2 支持 1-10 秒。 PixVerse，默认：5 秒。v5.6 支持 5、8、10 秒。v6、c1 支持 1-15 秒。H2，支持 3-15 秒，默认 ：5 秒。 */
  Duration?: number;
  /** 用于传入要求的额外参数。 */
  ExtraParameters?: AigcVideoExtraParam;
  /** 文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。 */
  StoreCosParam?: AigcStoreCosParam;
  /** 用于传入一些模型需要的特殊场景参数、分镜prompt等，Json格式序列化成字符串。示例：{"camera_control":{"type":"simple"}} */
  AdditionalParameters?: string;
  /** 接口操作者名称。 */
  Operator?: string;
}

declare interface CreateAigcVideoTaskResponse {
  /** 任务创建成功后，返回的任务ID。调用查询接口，轮询获取任务进度及生成结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAnimatedGraphicsTemplateRequest {
  /** 帧率，取值范围：[1, 30]，单位：Hz。 */
  Fps: number;
  /** 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 动图格式，取值为 gif 和 webp。默认为 gif。 */
  Format?: string;
  /** 图片质量，取值范围：[1, 100]，默认值为 75。 */
  Quality?: number;
  /** 转动图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
}

declare interface CreateAnimatedGraphicsTemplateResponse {
  /** 转动图模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateAsrHotwordsRequest {
  /** 0 临时热词 1 文件热词 */
  Type: number;
  /** 热词库名称 */
  Name: string;
  /** 热词库文本，Type为 0 必选 */
  Content?: string;
  /** 热词库文件的 base64 的内容（可携带 data URI），Type 为 1 必选 */
  FileContent?: string;
  /** 上传的文件名 */
  FileName?: string;
}

declare interface CreateAsrHotwordsResponse {
  /** 热词库 id */
  HotwordsId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateBlindWatermarkTemplateRequest {
  /** 数字水印类型，可选值：blind-basic：基础版权数字水印；blind-nagra：NAGRA水印； */
  Type: string;
  /** 数字水印文字内容，长度不超过64个字符，NAGRA水印类型的模板创建后不支持修改文字内容。 */
  TextContent: string;
  /** 数字水印模板名称，支持中文、英文、数字、_、-和. 六种格式，长度限制：64 个字符。 */
  Name?: string;
  /** 数字水印模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 数字水印强度。default: 默认，高清画质和抗性平衡stronger:画质清晰，抗性较强strongest:画质一般，抗性最强 */
  Strength?: string;
}

declare interface CreateBlindWatermarkTemplateResponse {
  /** 数字水印模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateContentReviewTemplateRequest {
  /** 内容审核模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 内容审核模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 鉴黄任务控制参数。 */
  PornConfigure?: PornConfigureInfo;
  /** 涉暴任务控制参数。 */
  TerrorismConfigure?: TerrorismConfigureInfo;
  /** 涉敏任务控制参数。 */
  PoliticalConfigure?: PoliticalConfigureInfo;
  /** 违禁控制参数。违禁内容包括：谩骂；涉毒违法。注意：此参数尚未支持。 */
  ProhibitedConfigure?: ProhibitedConfigureInfo;
  /** 用户自定义内容审核控制参数。 */
  UserDefineConfigure?: UserDefineConfigureInfo;
}

declare interface CreateContentReviewTemplateResponse {
  /** 内容审核模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateDocToVideoTaskRequest {
  /** AIGC文档生成视频的输入信息 */
  Input: DocToVideoInput;
  /** 用户cos信息，用于保存生成结果 */
  CosInfo?: DocToVideoCosInfo;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
}

declare interface CreateDocToVideoTaskResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateImageSpriteTemplateRequest {
  /** 采样类型，取值：Percent：按百分比。Time：按时间间隔。 */
  SampleType: string;
  /** 采样间隔。当 SampleType 为 Percent 时，指定采样间隔的百分比。当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。 */
  SampleInterval: number;
  /** 雪碧图中小图的行数。 */
  RowCount: number;
  /** 雪碧图中小图的列数。 */
  ColumnCount: number;
  /** 雪碧图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。默认值：black 。 */
  FillType?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 图片格式，取值为 jpg、png、webp。默认为 jpg。 */
  Format?: string;
}

declare interface CreateImageSpriteTemplateResponse {
  /** 雪碧图模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateLiveRecordTemplateRequest {
  /** HLS配置参数，和MP4Configure需要二选一必填。 */
  HLSConfigure?: HLSConfigureInfo;
  /** MP4配置参数，和HLSConfigure需要二选一必填。 */
  MP4Configure?: MP4ConfigureInfo;
  /** 录制模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。不填时默认值为video。 */
  RecordType?: string;
}

declare interface CreateLiveRecordTemplateResponse {
  /** 录制模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateMediaEvaluationRequest {
  /** 评测的原文件输入信息。目前输入对象的类型有 COS 和 URL。 */
  InputInfo: MediaInputInfo;
  /** 评测任务参数。 */
  EvaluationTask: EvaluationTaskInput;
  /** 评测的输出文件的目标存储。不填则继承 InputInfo 中的存储位置。目前输出对象存储位置的类型有COS。 */
  OutputStorage?: TaskOutputStorage;
  /** 评测生成文件的输出目录，必选以 / 开头和结尾，如/movie/201907/。 如果不填，表示与 InputInfo 中文件所在的目录一致。 */
  OutputDir?: string;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 任务优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。 */
  TasksPriority?: number;
  /** 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
}

declare interface CreateMediaEvaluationResponse {
  /** 任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateModelChatTaskRequest {
  /** 模型标识 */
  Model: string;
  /** 对话消息数组 */
  Messages?: ModelChatMessageItem[];
  /** 回调通知配置 */
  TaskNotifyConfig?: ModelChatTaskNotifyConfig;
}

declare interface CreateModelChatTaskResponse {
  /** 错误描述 */
  Msg?: string;
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreatePersonSampleRequest {
  /** 素材名称，长度限制：20 个字符。 */
  Name: string;
  /** 素材应用场景，可选值：1. Recognition：用于内容识别，等价于 Recognition.Face。2. Review：用于不适宜内容识别，等价于 Review.Face。3. All：包含以上全部，等价于 1+2。 */
  Usages: string[];
  /** 素材描述，长度限制：1024 个字符。 */
  Description?: string;
  /** 素材图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串，仅支持 jpeg、png 图片格式。数组长度限制：5 张图片。注意：图片必须是单人像五官较清晰的照片，像素不低于 200*200。 */
  FaceContents?: string[];
  /** 素材标签数组长度限制：20 个标签；单个标签长度限制：128 个字符。 */
  Tags?: string[];
}

declare interface CreatePersonSampleResponse {
  /** 素材信息。 */
  Person?: AiSamplePerson;
  /** 处理失败的五官定位信息。 */
  FailFaceInfoSet?: AiSampleFailFaceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProcessImageTemplateRequest {
  /** 图片处理模板。 */
  ProcessImageTemplate: ImageTaskInput;
  /** 图片处理模板名称，长度限制：64个字符。 */
  Name?: string;
  /** 图片处理模板描述信息，长度限制：256个字符。 */
  Comment?: string;
  /** 图片处理模板拓展参数。 */
  StdExtInfo?: string;
}

declare interface CreateProcessImageTemplateResponse {
  /** 图片处理模板唯一标识 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateProjectRequest {
  /** 项目名称 */
  ProjectName: string;
  /** 项目术语表 */
  TermBase?: TermBase[];
  /** 项目描述 */
  Description?: string;
  /** 角色列表 */
  Speakers?: Speakers[];
}

declare interface CreateProjectResponse {
  /** 项目id */
  ProjectId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateQualityControlTemplateRequest {
  /** 媒体质检模板名称，长度限制：64 个字符。 */
  Name: string;
  /** 媒体质检控制参数。 */
  QualityControlItemSet: QualityControlItemConfig[];
  /** 媒体质检模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 录制文件格式。可选值：PNG: PNG图片 */
  RecordFormat?: string;
  /** 媒体质检抽检策略。 */
  Strategy?: QualityControlStrategy;
}

declare interface CreateQualityControlTemplateResponse {
  /** 媒体质检模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSampleSnapshotTemplateRequest {
  /** 采样截图类型，取值：Percent：按百分比。Time：按时间间隔。 */
  SampleType: string;
  /** 采样间隔。当 SampleType 为 Percent 时，指定采样间隔的百分比。当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。 */
  SampleInterval: number;
  /** 采样截图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 图片格式，取值为 jpg、png、webp。默认为 jpg。 */
  Format?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

declare interface CreateSampleSnapshotTemplateResponse {
  /** 采样截图模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateScheduleRequest {
  /** 编排名称，最多128字符。同一个用户该名称唯一。 */
  ScheduleName: string;
  /** 编排绑定的触发规则，当上传视频命中该规则到该对象时即触发编排。 */
  Trigger: WorkflowTrigger;
  /** 编排任务列表。 */
  Activities: Activity[];
  /** 媒体处理的文件输出存储位置。不填则继承 Trigger 中的存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。如/movie/201907/。如果不填，表示与触发文件所在的目录一致。 */
  OutputDir?: string;
  /** 任务的事件通知配置，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
}

declare interface CreateScheduleResponse {
  /** 编排 ID。 */
  ScheduleId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSmartEraseTemplateRequest {
  /** 智能擦除模板名称长度限制：64 个字符。 */
  Name: string;
  /** 擦除类型subtitle 去字幕watermark 去水印privacy 隐私保护 */
  EraseType: string;
  /** 智能擦除模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 字幕擦除配置，EraseType取subtitle时必填且仅此时生效。 */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig;
  /** 水印擦除配置，EraseType取watermark时必填且仅此时生效。 */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig;
  /** 隐私保护配置，EraseType取privacy时必填且仅此时生效。 */
  ErasePrivacyConfig?: SmartErasePrivacyConfig;
}

declare interface CreateSmartEraseTemplateResponse {
  /** 智能擦除模板唯一标识 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSmartSubtitleTemplateRequest {
  /** 智能字幕模板名称长度限制：64 个字符。 */
  Name: string;
  /** 智能字幕视频源语言ASR识别和纯字幕翻译取值参考文档：ASR 识别支持语种下面列举部分常用取值auto：自动识别，zh：简体中文，en：英语，ja：日语，ko：韩语，zh-PY：中英粤，zh_medical：中文医疗，vi：越南语，ms：马来语，id：印度尼西亚语，fil：菲律宾语，th：泰语，pt：葡萄牙语，tr：土耳其语，ar：阿拉伯语，es：西班牙语，hi：印地语，fr：法语，de：德语，it：意大利语，zh_dialect：中文方言，zh_en：中英，yue：粤语，ru：俄语，prime_zh：中英方言OCR 识别仅支持以下取值：zh_en：中英multi：其他不同取值支持的语种参考文档：OCR 识别支持语种 */
  VideoSrcLanguage: string;
  /** 智能字幕字幕语言类型0: 源语言1: 翻译语言2: 源语言+翻译语言当TranslateSwitch为OFF时仅支持取0当TranslateSwitch为ON时仅支持取1或2 */
  SubtitleType: number;
  /** 智能字幕模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 智能字幕文件格式:ASR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕不填或填空：不生成字幕文件纯字幕翻译处理类型下：original：与源文件一致vtt: WebVTT 格式字幕srt: SRT 格式字幕OCR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕注意：ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；纯字幕翻译方式下，不允许传空或不传OCR类型的任务，在开启压制时，允许不传或传空 */
  SubtitleFormat?: string;
  /** ASR热词库参数 */
  AsrHotWordsConfigure?: AsrHotWordsConfigure;
  /** 字幕翻译开关ON: 开启翻译OFF: 关闭翻译注意：纯字幕翻译方式下，不传默认是打开的，不允许传空或OFF； */
  TranslateSwitch?: string;
  /** 字幕翻译目标语言当TranslateSwitch为ON的时候生效，翻译语言列表：ASR 提取翻译参考语种列表：ASR 翻译支持语种OCR 提取翻译参考语种列表：OCR 翻译支持语种注意：多语言方式，则使用 / 分割，如：en/ja，表示英语和日语。部分常用语种示例：ar：阿拉伯语en：英语fr：法语it：意大利语ja：日语ko：韩语ru：俄语th：泰语tr：土耳其语vi：越南语yue：粤语zh：简体中文zh-TW：繁体中文 */
  TranslateDstLanguage?: string;
  /** 字幕处理类型：0：ASR识别字幕1：纯字幕翻译2：OCR识别字幕注意：不传的情况下默认类型为 ASR识别字幕 */
  ProcessType?: number;
  /** 字幕OCR提取框选区域配置 */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig;
  /** 压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写。开启多个翻译语言时，不允许填写。 */
  SubtitleEmbedId?: number;
  /** 说话人识别开关，可选值：0：表示不开启说话人识别；1：表示开启说话人识别；默认不开启说话人识别。 */
  SpeakerMode?: number;
  /** 说话人识别输出到字幕文件，可选值：0：表示不输出到字幕文件；1：表示输出到vtt字幕文件注意：使用此参数SpeakerMode的值不能为0；默认不输出到字幕文件。 */
  SpeakerLabel?: number;
}

declare interface CreateSmartSubtitleTemplateResponse {
  /** 智能字幕模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSnapshotByTimeOffsetTemplateRequest {
  /** 指定时间点截图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 图片格式，取值可以为 jpg、png、webp。默认为 jpg。 */
  Format?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

declare interface CreateSnapshotByTimeOffsetTemplateResponse {
  /** 时间点截图模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamLinkEventRequest {
  /** 事件名称。 */
  EventName: string;
  /** 事件描述。 */
  Description?: string;
}

declare interface CreateStreamLinkEventResponse {
  /** 创建的Event信息。 */
  Info?: DescribeEvent;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamLinkFlowRequest {
  /** 流名称。 */
  FlowName: string;
  /** 最大带宽，单位bps，可选[10000000, 20000000, 50000000]。 */
  MaxBandwidth: number;
  /** 流的输入组。 */
  InputGroup?: CreateInput[];
  /** 该Flow关联的媒体传输事件ID，每个flow只能关联一个Event。 */
  EventId?: string;
  /** 流的输出组。 */
  OutputGroup?: CreateOutputInfo[];
}

declare interface CreateStreamLinkFlowResponse {
  /** 创建的Flow信息。 */
  Info?: DescribeFlow;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamLinkInputRequest {
  /** 媒体传输流ID。 */
  FlowId: string;
  /** 流的输入组。 */
  InputGroup?: CreateInput[];
}

declare interface CreateStreamLinkInputResponse {
  /** 创建的Flow信息。 */
  Info?: DescribeFlow;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamLinkOutputInfoRequest {
  /** 传输流Id。 */
  FlowId: string;
  /** 传输流的Output配置。 */
  Output: CreateOutputInfo;
}

declare interface CreateStreamLinkOutputInfoResponse {
  /** 创建后的Output信息。 */
  Info?: DescribeOutput;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamLinkSecurityGroupRequest {
  /** 安全组名称，限制大小写、数字和下划线，Region下唯一。 */
  Name: string;
  /** 白名单列表，数量限制[1, 10]。 */
  Whitelist: string[];
}

declare interface CreateStreamLinkSecurityGroupResponse {
  /** 安全组 ID。 */
  Id?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamPackageLinearAssemblyChannelRequest {
  /** Channel名称。 */
  Name: string;
  /** 定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排，可选值：Standard、Basic。 */
  Tier?: string;
  /** 频道中的source切换的模式，分Linear线性和Loop循环，Basic只支持Linear，Standard两种都支持。 */
  PlaybackMode?: string;
  /** 时移开启开关，只有Tier为Standard时有效。 */
  TimeShiftEnable?: boolean;
  /** 时移配置，时移开关开启时有效。 */
  TimeShiftConf?: TimeShiftInfo;
  /** 垫片配置，只有PlaybackMode为Linear时有效。 */
  SlateConf?: SlateInfo;
  /** 输出配置。 */
  Outputs?: OutputReq[];
}

declare interface CreateStreamPackageLinearAssemblyChannelResponse {
  /** channel信息。 */
  Info?: LinearAssemblyChannelInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamPackageLinearAssemblyProgramRequest {
  /** Program名称。 */
  Name: string;
  /** 绑定的channel。 */
  AttachedChannel: string;
  /** 编排的目标source的类型，分直播Live和点播VOD。Tier为Basic时只支持VOD，Tier为Standard时支持Live和VOD */
  SourceType?: string;
  /** 关联的source location。 */
  SourceLocationId?: string;
  /** 关联的直播or点播，source名称，location下全局唯一。 */
  SourceName?: string;
  /** PlaybackConf。 */
  PlaybackConf?: PlaybackInfoReq;
  /** AdBreaks，只有source类型为Vod时有效。 */
  AdBreaks?: AdBreakInfo[];
  /** VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持 */
  VodAcquisitionMethod?: string;
}

declare interface CreateStreamPackageLinearAssemblyProgramResponse {
  /** channel信息。 */
  Info?: LinearAssemblyProgramInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamPackageSSAIChannelRequest {
  /** 广告插入配置名称，全局唯一，不能与其他频道重复。 */
  Name: string;
  /** 源流地址前缀 */
  ContentSource: string;
  /** 广告插入配置 */
  SSAIInfo: SSAIConf;
}

declare interface CreateStreamPackageSSAIChannelResponse {
  /** 创建的广告插入配置信息。 */
  Info?: SSAIChannelInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamPackageSourceLocationRequest {
  /** SourceLocation名称。 */
  Name: string;
  /** 基准URL。 */
  BaseUrl: string;
  /** 是否开启补片。 */
  SegmentDeliverEnable?: boolean;
  /** 补片配置。 */
  SegmentDeliverConf?: SegmentDeliverInfo;
  /** 是否开启package分发分片，默认开启。 */
  SegmentDeliverUsePackageEnable?: boolean;
}

declare interface CreateStreamPackageSourceLocationResponse {
  /** SourceLocation信息。 */
  Info?: SourceLocationInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateStreamPackageSourceRequest {
  /** 该source所属的location id，必填且唯一绑定一个location。 */
  AttachedLocation: string;
  /** Source名称，在location下面全局唯一。 */
  Name: string;
  /** 区分直播Live和点播VOD source类型，可选值：Live、VOD。 */
  Type: string;
  /** source具体配置。 */
  PackageConfs?: SourcePackageConf[];
  /** sourcetag标签，ADS可以根据Source Tag信息，返回更精准的广告 */
  SourceTags?: SourceTag[];
}

declare interface CreateStreamPackageSourceResponse {
  /** Source信息。 */
  Info?: SourceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateSubtitleEmbedTemplateRequest {
  /** 字幕压制模板名称长度限制：64 个字符。 */
  Name: string;
  /** 字幕压制模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 字幕压制相关配置 */
  SubtitleEmbedConfig?: SubtitleEmbedConfig;
}

declare interface CreateSubtitleEmbedTemplateResponse {
  /** 字幕压制模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateTranscodeTemplateRequest {
  /** 封装格式，可选值：mp4、flv、hls、ts、webm、mkv、mxf、mov、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。 */
  Container: string;
  /** 转码模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 是否去除视频数据，可选值：0：保留1：去除默认值：0。 */
  RemoveVideo?: number;
  /** 是否去除音频数据，可选值：0：保留1：去除默认值：0。 */
  RemoveAudio?: number;
  /** 视频流配置参数，当 RemoveVideo 为 0，该字段必填。 */
  VideoTemplate?: VideoTemplateInfo;
  /** 音频流配置参数，当 RemoveAudio 为 0，该字段必填。 */
  AudioTemplate?: AudioTemplateInfo;
  /** 极速高清转码参数。 */
  TEHDConfig?: TEHDConfig;
  /** 音视频增强配置。 */
  EnhanceConfig?: EnhanceConfig;
  /** 扩展参数，序列化的 json 字符串。 */
  StdExtInfo?: string;
}

declare interface CreateTranscodeTemplateResponse {
  /** 转码模板唯一标识。 */
  Definition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVideoDatabaseEntryTaskRequest {
  /** 待入库视频信息 */
  InputInfo: MediaInputInfo;
  /** 可选，入库任务完成后向指定的回调地址传递任务结果，目前仅支持URL */
  TaskNotifyConfig?: TaskNotifyConfig;
}

declare interface CreateVideoDatabaseEntryTaskResponse {
  /** 任务ID */
  TaskId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVideoRedrawTaskRequest {
  /** 输入待转绘视频url信息 */
  Input: VideoRedrawInput;
  /** 用户cos信息，用于保存生成结果 */
  CosInfo?: VideoRedrawCosInfo;
  /** ai转绘任务信息 */
  TaskInfo?: VideoRedrawTaskInfo;
}

declare interface CreateVideoRedrawTaskResponse {
  /** 任务id */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateVideoSearchTaskRequest {
  /** 用于检索任务的输入 */
  SearchValueInput: SearchValueInput;
  /** 返回视频的最大数量，取值范围[1,20]，将返回最相近的前Limit条视频,默认为5 */
  Limit?: number;
  /** 可选，用于检索任务完成后向回调方发送检索结果，目前仅支持URL方式 */
  TaskNotifyConfig?: TaskNotifyConfig;
}

declare interface CreateVideoSearchTaskResponse {
  /** 检索任务的Id，用于后续查询任务状态和返回任务结果时标识任务 */
  TaskId?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWatermarkTemplateRequest {
  /** 水印类型，可选值：image：图片水印；text：文字水印；svg：SVG 水印。 */
  Type: string;
  /** 水印模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 原点位置，可选值：TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。默认值：TopLeft。 */
  CoordinateOrigin?: string;
  /** 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。默认值：0px。 */
  XPos?: string;
  /** 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。默认值：0px。 */
  YPos?: string;
  /** 图片水印模板，仅当 Type 为 image，该字段必填且有效。 */
  ImageTemplate?: ImageWatermarkInput;
  /** 文字水印模板，仅当 Type 为 text，该字段必填且有效。 */
  TextTemplate?: TextWatermarkTemplateInput;
  /** SVG 水印模板，仅当 Type 为 svg，该字段必填且有效。 */
  SvgTemplate?: SvgWatermarkInput;
}

declare interface CreateWatermarkTemplateResponse {
  /** 水印模板唯一标识。 */
  Definition?: number;
  /** 水印图片地址，仅当 Type 为 image，该字段有效。 */
  ImageUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWordSamplesRequest {
  /** 关键词应用场景，可选值：1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；2. Recognition.Asr：通过音频识别技术，进行内容识别；3. Review.Ocr：通过光学字符识别技术，进行不适宜内容识别；4. Review.Asr：通过音频识别技术，进行不适宜内容识别；可合并简写为：5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；6. Review：通过光学字符识别技术、音频识别技术，进行不适宜内容识别，等价于 3+4；7. All：通过光学字符识别技术、音频识别技术，进行内容识别、不适宜内容识别，等价于 1+2+3+4。 */
  Usages: string[];
  /** 关键词，数组长度限制：100。 */
  Words: AiSampleWordInfo[];
}

declare interface CreateWordSamplesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CreateWorkflowRequest {
  /** 工作流名称，最多128字符。同一个用户该名称唯一。 */
  WorkflowName: string;
  /** 工作流绑定的触发规则，当上传视频命中该规则到该对象时即触发工作流。 */
  Trigger: WorkflowTrigger;
  /** 媒体处理的文件输出存储位置。不填则继承 Trigger 中的存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。如/movie/201907/。如果不填，表示与触发文件所在的目录一致。 */
  OutputDir?: string;
  /** 媒体处理类型任务参数。 */
  MediaProcessTask?: MediaProcessTaskInput;
  /** 视频内容审核类型任务参数。 */
  AiContentReviewTask?: AiContentReviewTaskInput;
  /** 视频内容分析类型任务参数。 */
  AiAnalysisTask?: AiAnalysisTaskInput;
  /** 视频内容识别类型任务参数。 */
  AiRecognitionTask?: AiRecognitionTaskInput;
  /** 任务的事件通知配置，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 工作流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。 */
  TaskPriority?: number;
}

declare interface CreateWorkflowResponse {
  /** 工作流 ID。 */
  WorkflowId?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAIAnalysisTemplateRequest {
  /** 视频内容分析模板唯一标识。 */
  Definition: number;
}

declare interface DeleteAIAnalysisTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAIRecognitionTemplateRequest {
  /** 视频内容识别模板唯一标识。 */
  Definition: number;
}

declare interface DeleteAIRecognitionTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAdaptiveDynamicStreamingTemplateRequest {
  /** 自适应转码模板唯一标识。 */
  Definition: number;
}

declare interface DeleteAdaptiveDynamicStreamingTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAnimatedGraphicsTemplateRequest {
  /** 转动图模板唯一标识。 */
  Definition: number;
}

declare interface DeleteAnimatedGraphicsTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteAsrHotwordsRequest {
  /** 删除的热词库 id */
  HotwordsId: string;
}

declare interface DeleteAsrHotwordsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteBlindWatermarkTemplateRequest {
  /** 数字水印模板唯一标识。 */
  Definition: number;
}

declare interface DeleteBlindWatermarkTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteContentReviewTemplateRequest {
  /** 内容审核模板唯一标识。 */
  Definition: number;
}

declare interface DeleteContentReviewTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteImageSpriteTemplateRequest {
  /** 雪碧图模板唯一标识。 */
  Definition: number;
}

declare interface DeleteImageSpriteTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteLiveRecordTemplateRequest {
  /** 录制模板唯一标识。 */
  Definition: number;
}

declare interface DeleteLiveRecordTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeletePersonSampleRequest {
  /** 素材 ID。 */
  PersonId: string;
}

declare interface DeletePersonSampleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProcessImageTemplateRequest {
  /** 图片处理模板唯一标识。 */
  Definition?: number;
}

declare interface DeleteProcessImageTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteProjectRequest {
  /** 项目id */
  ProjectId: string;
}

declare interface DeleteProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteQualityControlTemplateRequest {
  /** 媒体质检模板唯一标识。 */
  Definition: number;
}

declare interface DeleteQualityControlTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSampleSnapshotTemplateRequest {
  /** 采样截图模板唯一标识。 */
  Definition: number;
}

declare interface DeleteSampleSnapshotTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteScheduleRequest {
  /** 编排唯一标识。 */
  ScheduleId: number;
}

declare interface DeleteScheduleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSmartEraseTemplateRequest {
  /** 智能擦除模板唯一标识。 */
  Definition: number;
}

declare interface DeleteSmartEraseTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSmartSubtitleTemplateRequest {
  /** 智能字幕模板唯一标识。 */
  Definition: number;
}

declare interface DeleteSmartSubtitleTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSnapshotByTimeOffsetTemplateRequest {
  /** 指定时间点截图模板唯一标识。 */
  Definition: number;
}

declare interface DeleteSnapshotByTimeOffsetTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamLinkEventRequest {
  /** 媒体传输事件Id，删除前需要保证该Event关联的所有Flow都已经删除。 */
  EventId: string;
}

declare interface DeleteStreamLinkEventResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamLinkFlowRequest {
  /** 传输流Id。 */
  FlowId: string;
}

declare interface DeleteStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamLinkOutputRequest {
  /** 流Id。 */
  FlowId: string;
  /** 输出Id。 */
  OutputId: string;
}

declare interface DeleteStreamLinkOutputResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamLinkSecurityGroupRequest {
  /** 安全组 ID。 */
  Id: string;
}

declare interface DeleteStreamLinkSecurityGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageLinearAssemblyChannelRequest {
  /** 频道id。 */
  Id: string;
}

declare interface DeleteStreamPackageLinearAssemblyChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageLinearAssemblyChannelsRequest {
  /** 频道id列表。 */
  Ids: string[];
}

declare interface DeleteStreamPackageLinearAssemblyChannelsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageLinearAssemblyProgramRequest {
  /** Program id。 */
  Id: string;
}

declare interface DeleteStreamPackageLinearAssemblyProgramResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageLinearAssemblyProgramsByChannelRequest {
  /** 频道的ID */
  ChannelID: string;
  /** 需要删除的Id数组 */
  IDs: string[];
}

declare interface DeleteStreamPackageLinearAssemblyProgramsByChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageLinearAssemblyProgramsRequest {
  /** Program id列表。 */
  Ids: string[];
}

declare interface DeleteStreamPackageLinearAssemblyProgramsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageSSAIChannelRequest {
  /** 需要删除的广告插入配置ID。 */
  ID: string;
}

declare interface DeleteStreamPackageSSAIChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageSourceLocationRequest {
  /** SourceLocation Id。 */
  Id: string;
}

declare interface DeleteStreamPackageSourceLocationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteStreamPackageSourceRequest {
  /** Source Id。 */
  Id: string;
}

declare interface DeleteStreamPackageSourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteSubtitleEmbedTemplateRequest {
  /** 字幕压制模板唯一标识。 */
  Definition: number;
}

declare interface DeleteSubtitleEmbedTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteTranscodeTemplateRequest {
  /** 转码模板唯一标识。 */
  Definition: number;
}

declare interface DeleteTranscodeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteVoiceRequest {
  /** 音色Id */
  VoiceId: string;
  /** 扩展参数，json字符串 */
  ExtParam?: string;
}

declare interface DeleteVoiceResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWatermarkTemplateRequest {
  /** 水印模板唯一标识。 */
  Definition: number;
}

declare interface DeleteWatermarkTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWordSamplesRequest {
  /** 关键词，数组长度限制：100 个词。 */
  Keywords: string[];
}

declare interface DeleteWordSamplesResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DeleteWorkflowRequest {
  /** 工作流 ID。 */
  WorkflowId: number;
}

declare interface DeleteWorkflowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIAnalysisTemplatesRequest {
  /** 视频内容分析模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 视频内容分析模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeAIAnalysisTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 视频内容分析模板详情列表。 */
  AIAnalysisTemplateSet?: AIAnalysisTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAIRecognitionTemplatesRequest {
  /** 视频内容识别模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：50。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 视频内容识别模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeAIRecognitionTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 视频内容识别模板详情列表。 */
  AIRecognitionTemplateSet?: AIRecognitionTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAdaptiveDynamicStreamingTemplatesRequest {
  /** 转自适应码流模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 是否为纯音频，0表示视频，1表示纯音频默认值：0 */
  PureAudio?: number;
  /** 自适应转码模板标识过滤条件，长度限制：64 个字符 */
  Name?: string;
}

declare interface DescribeAdaptiveDynamicStreamingTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 转自适应码流模板详情列表。 */
  AdaptiveDynamicStreamingTemplateSet?: AdaptiveDynamicStreamingTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentRecordTaskRequest {
  /** 创建Agent录制任务时，返回的任务ID。 */
  TaskId: string;
}

declare interface DescribeAgentRecordTaskResponse {
  /** 任务当前状态。 枚举值：WAITING： 等待中RUNNING： 执行中SUCCESS： 成功FAILED： 失败 */
  Status?: string;
  /** 当任务状态为 FAILED 时，返回失败信息。 */
  ErrorMessage?: string;
  /** 当任务状态为 SUCCESS 时，返回录制文件Url列表。 */
  RecordUrls?: string[];
  /** 直播状态枚举值：LIVE： 直播中PAUSED： 直播暂停ENDED： 直播结束 */
  LiveStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAgentWhiteModelTaskRequest {
  /** 创建Agent白模任务时，返回的任务ID。 */
  TaskId: string;
}

declare interface DescribeAgentWhiteModelTaskResponse {
  /** 任务当前状态。 枚举值：processing： 执行中success： 成功failed： 失败 */
  Status?: string;
  /** 当任务状态为 FAILED 时，返回失败信息。 */
  ErrorMessage?: string;
  /** 视频产物的 URL 地址 */
  VideoUrl?: string;
  /** Blender 工程产物的 URL 地址。 */
  BlenderUrl?: string;
  /** 简报产物的 URL 地址。 */
  BriefUrl?: string;
  /** 用量汇总；未记账时为空。 */
  Usage?: WhiteModelUsage;
  /** 渲染时长。单位：秒 */
  RenderDuration?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAigcAudioTaskRequest {
  /** 创建AIGC生视频任务时，返回的任务ID。 */
  TaskId: string;
}

declare interface DescribeAigcAudioTaskResponse {
  /** 任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。 */
  Status?: string;
  /** 当任务状态为 FAIL时，返回失败信息。 */
  Message?: string;
  /** 输出的音频信息。 */
  AudioInfos?: AigcAudioOutputAudioInfo[];
  /** 输出的视频信息，仅视频配音等场景会输出。 */
  VideoInfos?: AigcAudioOutputVideoInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAigcImageTaskRequest {
  /** 创建的AIGC生图片任务ID。 */
  TaskId: string;
}

declare interface DescribeAigcImageTaskResponse {
  /** 任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。 */
  Status?: string;
  /** 当任务状态为 DONE时，返回的图片Url列表，图片存储12小时，请尽快取走使用。 */
  ImageUrls?: string[];
  /** 当任务状态为 FAIL时，返回失败信息。 */
  Message?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAigcTaskListRequest {
  /** 开始查询页 */
  PageNum?: number;
  /** 当前页要获取多少数据 */
  PageSize?: number;
  /** 查询过滤条件 */
  QueryTaskFilter?: QueryTaskFilter;
}

declare interface DescribeAigcTaskListResponse {
  /** 当前任务待返回总数 */
  Total?: number;
  /** 开始查询页 */
  PageNum?: number;
  /** 当前页要获取数据条目数 */
  PageSize?: number;
  /** 任务详情数据 */
  Tasks?: AigcTaskListItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAigcTaskStatusRequest {
  /** 任务ID */
  TaskId: string;
}

declare interface DescribeAigcTaskStatusResponse {
  /** 任务ID */
  TaskId?: string;
  /** 任务状态描述枚举值：PENDING： 任务等待调度RUNNING： 任务运行中FINISHED： 任务执行成功STOP： 任务被中止FAILED： 任务失败TIMEOUT： 任务超时 */
  TaskStatus?: string;
  /** 输出url */
  OutputUrl?: string | null;
  /** 任务创建时间 */
  CreateTime?: string;
  /** 任务调度时间 */
  ScheduledTime?: string;
  /** 任务完成时间 */
  FinishedTime?: string;
  /** 任务错误码 */
  TaskResultCode?: number;
  /** 任务返回错误信息 */
  TaskResultMsg?: string;
  /** 请求结构体 */
  RequestBody?: string;
  /** 任务类型 */
  TaskType?: string;
  /** 任务其他信息 */
  TaskInfo?: string | null;
  /** 任务子状态 */
  Stage?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAigcVideoTaskRequest {
  /** 创建AIGC生视频任务时，返回的任务ID。 */
  TaskId: string;
}

declare interface DescribeAigcVideoTaskResponse {
  /** 任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。 */
  Status?: string;
  /** 当任务状态为 DONE时，返回视频Url列表，视频存储12小时，请尽快取走使用。 */
  VideoUrls?: string[];
  /** 输出视频的分辨率。示例：1080*720； */
  Resolution?: string;
  /** 当任务状态为 FAIL时，返回失败信息。 */
  Message?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAnimatedGraphicsTemplatesRequest {
  /** 转动图模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 转动图模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeAnimatedGraphicsTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 转动图模板详情列表。 */
  AnimatedGraphicsTemplateSet?: AnimatedGraphicsTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAsrHotwordsListRequest {
  /** 检索参数，根据热词库 id 查询 */
  HotwordsId?: string;
  /** 检索参数，根据热词库名称查询 */
  Name?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认返回所有热词库 */
  Limit?: number;
  /** 热词排序顺序0：升序（默认）1：降序 */
  OrderType?: number;
  /** 根据某个字段排序，默认使用创建时间，使用非法字段视为默认情况- CreateTime：创建时间排序- UpdateTime：更新时间排序- Name：热词库名称排序- WordCount：热词数量排序- HotwordsId：热词库 id 排序 */
  OrderBy?: string;
  /** 0 临时热词 1 文件热词 */
  Types?: number[];
}

declare interface DescribeAsrHotwordsListResponse {
  /** 总热词库数量 */
  TotalCount?: number;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认返回所有热词库 */
  Limit?: number;
  /** 热词库列表 */
  AsrHotwordsSet?: AsrHotwordsSet[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeAsrHotwordsRequest {
  /** 需要查询的热词库 id**注意：HotwordsId 与 Name 必须选择填写一个，如果同时填写，HotwordsId 优先级高于 Name** */
  HotwordsId?: string;
  /** 热词库名称，**注意：HotwordsId 与 Name 必须选择填写一个，如果同时填写，HotwordsId 优先级高于 Name** */
  Name?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 热词排序字段，目前可选值为- Default：默认文件中的顺序- Weight：权重排序- Lexical：热词文本排序 */
  OrderBy?: string;
  /** 热词排序顺序 0：升序（默认） 1：降序 */
  OrderType?: number;
}

declare interface DescribeAsrHotwordsResponse {
  /** 需要查询的热词库 id */
  HotwordsId?: string;
  /** 当前热词库 id 状态，为 0 表示查询的时刻，没有模板绑定这个热词库，可以删除 */
  Status?: number;
  /** 热词库的名称 */
  Name?: string;
  /** 临时热词库为 0，返回创建时候的字符串文件热词库为 1，返回创建是上传的文件内容 */
  Type?: number;
  /** 热词文件上传时的文件名 */
  FileName?: string;
  /** 查询返回的热词库列表 */
  HotWords?: AsrHotwordsSetItem[];
  /** 热词库文本，根据 Type 区分如果 Type 为 0，是热词库字符串如果 Type 是 1，是热词库文本文件的文件内容 base64 编码 */
  Content?: string;
  /** 当前热词库包含的词语数量 */
  WordCount?: number;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 热词库创建时间 ISOUTC 格式 "2006-01-02T15:04:05Z" */
  CreateTime?: string;
  /** 热词库修改时间 ISOUTC 格式 "2006-01-02T15:04:05Z" */
  UpdateTime?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBatchTaskDetailRequest {
  /** 视频处理任务的任务 ID。 */
  TaskId: string;
}

declare interface DescribeBatchTaskDetailResponse {
  /** 任务类型，目前取值有：BatchTask：视频工作流批量处理任务。 */
  TaskType?: string;
  /** 任务状态，取值：WAITING：等待中；PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 任务的创建时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
  /** 媒体处理任务 ID。 */
  TaskId?: string;
  /** 视频处理任务信息，仅当 TaskType 为 BatchTask，该字段有值。 */
  BatchTaskResult?: BatchSubTaskResult;
  /** 任务的事件通知信息。 */
  TaskNotifyConfig?: TaskNotifyConfig | null;
  /** 任务流的优先级，取值范围为 [-10, 10]。 */
  TasksPriority?: number;
  /** 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。 */
  SessionContext?: string;
  /** 扩展信息字段，仅用于特定场景。 */
  ExtInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeBlindWatermarkTemplatesRequest {
  /** 数字水印模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 数字水印模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
  /** 数字水印类型，可选值：blind-basic：基础版权数字水印；blind-nagra：Nagra取证水印； */
  Type?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数默认值：10；最大值：100。 */
  Limit?: number;
}

declare interface DescribeBlindWatermarkTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 数字水印模板详情列表。 */
  BlindWatermarkTemplateSet?: BlindWatermarkTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeCloneViralTaskRequest {
  /** 创建爆款复刻任务返回的任务ID */
  TaskId: string;
}

declare interface DescribeCloneViralTaskResponse {
  /** 任务状态枚举值：WAIT： 等待中RUN： 执行中FAIL： 任务失败DONE： 任务成功 */
  Status?: string;
  /** 失败时返回错误信息 */
  Message?: string;
  /** 当任务状态为 DONE时，返回视频Url列表，视频存储24小时 */
  VideoUrls?: string[];
  /** 任务请求体 */
  RequestBody?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeContentReviewTemplatesRequest {
  /** 智能审核模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：50。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 智能审核模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeContentReviewTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 内容审核模板详情列表。 */
  ContentReviewTemplateSet?: ContentReviewTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeDesignTaskRequest {
  /** 任务id */
  TaskId: string;
}

declare interface DescribeDesignTaskResponse {
  /** 错误码，成功时返回0，处理中返回100 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 任务状态枚举值：success： 成功fail： 失败processing： 处理中 */
  Status?: string;
  /** 音色id */
  VoiceId?: string | null;
  /** 试听音频Url */
  AudioUrl?: string;
  /** 扩展信息 */
  ExtInfo?: string | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeGroupAttachFlowsByIdRequest {
  /** 媒体传输安全组ID。 */
  Id?: string;
}

declare interface DescribeGroupAttachFlowsByIdResponse {
  /** 安全组反查的Flow信息列表。 */
  Infos?: FlowInOutResp[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeImageSpriteTemplatesRequest {
  /** 雪碧图模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 雪碧图模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeImageSpriteTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 雪碧图模板详情列表。 */
  ImageSpriteTemplateSet?: ImageSpriteTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeImageTaskDetailRequest {
  /** 图片处理任务的任务 ID。 */
  TaskId: string;
}

declare interface DescribeImageTaskDetailResponse {
  /** 任务类型，目前取值有：WorkflowTask：工作流处理任务。 */
  TaskType?: string | null;
  /** 任务状态，取值：WAITING：等待中；PROCESSING：处理中；FINISH：已完成。 */
  Status?: string | null;
  /** 任务失败时的错误码。 */
  ErrCode?: number;
  /** 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。 */
  ErrMsg?: string;
  /** 任务异常Message。 */
  Message?: string;
  /** 图片处理任务的执行状态与结果。 */
  ImageProcessTaskResultSet?: ImageProcessTaskResult[] | null;
  /** 任务的创建时间，采用 ISO 日期格式。 */
  CreateTime?: string | null;
  /** 任务执行完毕的时间，采用 ISO 日期格式。 */
  FinishTime?: string | null;
  /** 模板唯一标识。 */
  Definition?: number;
  /** 任务发起参数。 */
  ImageTask?: ImageTaskInput;
  /** 图片任务输入信息。 */
  InputInfo?: MediaInputInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeImageTasksRequest {
  /** 任务状态过滤条件。 */
  Status: string;
  /** 返回记录条数。 */
  Limit?: number;
  /** 翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。 */
  ScrollToken?: string;
  /** 任务开始时间。参数格式：YYYY-MM-DDThh:mm:ssZ */
  StartTime?: string;
  /** 任务结束时间。参数格式：YYYY-MM-DDThh:mm:ssZ */
  EndTime?: string;
  /** 筛选子任务状态。 */
  SubTaskHasFailed?: boolean;
}

declare interface DescribeImageTasksResponse {
  /** 符合过滤条件的记录总数。单位：条 */
  TotalCount?: number;
  /** 翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空字符串，说明已无更多数据。 */
  ScrollToken?: string;
  /** 图片任务概要列表。 */
  TaskSet?: ImageTaskInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeLiveRecordTemplatesRequest {
  /** 录制模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 录制模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeLiveRecordTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 录制模板详情列表。 */
  LiveRecordTemplateSet?: LiveRecordTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMDPMPSUserInfoRequest {
}

declare interface DescribeMDPMPSUserInfoResponse {
  /** 用户状态，取值为： InvalidMpsUser：未开通mps；Normal：正常 ； Closed：下线； Arrearage：欠费停服 */
  Status?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMediaMetaDataRequest {
  /** 需要获取元信息的文件输入信息。 */
  InputInfo: MediaInputInfo;
  /** 指定为slow时，增加接口超时时间枚举值：slow： 增加接口超时时间 */
  Mode?: string;
}

declare interface DescribeMediaMetaDataResponse {
  /** 媒体元信息。 */
  MetaData?: MediaMetaData;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeModelChatTaskRequest {
  /** 任务ID */
  TaskId: string;
}

declare interface DescribeModelChatTaskResponse {
  /** 任务ID */
  TaskId?: string;
  /** 响应生成时间 */
  Created?: number;
  /** 错误描述 */
  Msg?: string;
  /** 响应 ID */
  Id?: string;
  /** 响应对象类型标识 */
  Object?: string;
  /** 模型名称 */
  Model?: string;
  /** 候选回复数组 */
  Choices?: ModelChatCompletionChoice[];
  /** token 用量统计 */
  Usage?: ModelChatCompletionUsage;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribePersonSamplesRequest {
  /** 拉取的素材类型，可选值：UserDefine：用户自定义素材库；Default：系统默认素材库。默认值：UserDefine，拉取用户自定义素材库素材。说明：如果是拉取系统默认素材库，只能使用素材名字或者素材 ID + 素材名字的方式进行拉取，且人脸图片只返回一张。 */
  Type?: string;
  /** 素材 ID，数组长度限制：100。 */
  PersonIds?: string[];
  /** 素材名称，数组长度限制：20。 */
  Names?: string[];
  /** 素材标签，数组长度限制：20。 */
  Tags?: string[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：100，最大值：100。 */
  Limit?: number;
}

declare interface DescribePersonSamplesResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 素材信息。 */
  PersonSet?: AiSamplePerson[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeProcessImageTemplatesRequest {
  /** 图片处理模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数 默认值：10；最大值：100。 */
  Limit?: number;
  /** 图片处理模板标识过滤条件。 */
  Name?: string;
  /** 排序方式，OrderBy设置后才有效，可选值： 0：升序 1：降序 默认 0。 */
  OrderType?: number;
  /** 排序字段，可选值： Definition：模板唯一标识； 默认值：创建时间。 */
  OrderBy?: string;
  /** 模板类型过滤条件，可选值： Preset：系统预置模板； Custom：用户自定义模板。 */
  Type?: string;
}

declare interface DescribeProcessImageTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 图片处理模板详情列表。 */
  ProcessImageTemplateSet?: ProcessImageTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQualityControlTemplatesRequest {
  /** 媒体质检模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数默认值：10；最大值：100。 */
  Limit?: number;
  /** "Preset"：预设，Custom":自定义模板 */
  Type?: string;
  /** 媒体质检模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeQualityControlTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 媒体质检模板详情列表。 */
  QualityControlTemplateSet?: QualityControlTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSSAIActivateStateRequest {
}

declare interface DescribeSSAIActivateStateResponse {
  /** SSAI开通状态，0表示正常开通，-1表示未开通 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSampleSnapshotTemplatesRequest {
  /** 采样截图模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 采样截图模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeSampleSnapshotTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 采样截图模板详情列表。 */
  SampleSnapshotTemplateSet?: SampleSnapshotTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSchedulesRequest {
  /** 编排 ID 过滤条件，数组长度限制：100。 */
  ScheduleIds?: number[];
  /** 编排触发类型，可选值：CosFileUpload： 腾讯云 COS 文件上传触发AwsS3FileUpload：Aws S3 文件上传触发。不填或者为空表示全部。 */
  TriggerType?: string;
  /** 状态，取值范围：Enabled：已启用，Disabled：已禁用。不填此参数，则不区编排状态。 */
  Status?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
}

declare interface DescribeSchedulesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 编排信息数组。 */
  ScheduleInfoSet?: SchedulesInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSmartEraseTemplatesRequest {
  /** 智能擦除模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 智能擦除模板擦除类型过滤条件。subtitle 去字幕watermark 去水印privacy 隐私保护 */
  EraseType?: string;
  /** 智能擦除模板名过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeSmartEraseTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 智能擦除模板详情列表。 */
  SmartEraseTemplateSet?: SmartEraseTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSmartSubtitleTemplatesRequest {
  /** 智能字幕模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：* Preset：系统预置模板；* Custom：用户自定义模板。 */
  Type?: string;
  /** 智能字幕模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
  /** 字幕处理类型：- 0：ASR识别字幕- 1：纯字幕翻译 */
  ProcessType?: number;
}

declare interface DescribeSmartSubtitleTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 智能字幕模板详情列表。 */
  SmartSubtitleTemplateSet?: SmartSubtitleTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSnapshotByTimeOffsetTemplatesRequest {
  /** 指定时间点截图模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 指定时间点截图模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeSnapshotByTimeOffsetTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 指定时间点截图模板详情列表。 */
  SnapshotByTimeOffsetTemplateSet?: SnapshotByTimeOffsetTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkActivateStateRequest {
}

declare interface DescribeStreamLinkActivateStateResponse {
  /** 用户已激活为0，否则为非0。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkEventAttachedFlowsRequest {
  /** EventId。 */
  EventId: string;
  /** 当前页数，默认1。 */
  PageNum?: number;
  /** 每页大小，默认1000。 */
  PageSize?: number;
}

declare interface DescribeStreamLinkEventAttachedFlowsResponse {
  /** 流的配置信息列表。 */
  Infos?: DescribeFlow[];
  /** 总数量。 */
  TotalNum?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkEventRequest {
  /** 媒体传输事件ID。 */
  EventId: string;
}

declare interface DescribeStreamLinkEventResponse {
  /** 媒体传输事件的配置信息。 */
  Info: DescribeEvent;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkEventsRequest {
  /** 当前页数，默认1。 */
  PageNum?: number;
  /** 每页大小，默认10。 */
  PageSize?: number;
}

declare interface DescribeStreamLinkEventsResponse {
  /** 媒体传输事件的配置信息列表。 */
  Infos?: DescribeEvent[];
  /** 当前页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowLogsRequest {
  /** 传输流Id。 */
  FlowId: string;
  /** 统计的开始时间，默认为前一小时，最多支持查询近7天。UTC时间，如'2020-01-01T12:00:00Z'。 */
  StartTime: string;
  /** 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。UTC时间，如'2020-01-01T12:00:00Z'。 */
  EndTime: string;
  /** 输入或输出类型，可选[input|output]。 */
  Type: string[];
  /** 主通道或备通道，可选[0|1]。 */
  Pipeline: string[];
  /** 每页大小，默认100，范围为[1, 1000]。 */
  PageSize: number;
  /** 按Timestamp升序或降序排序，默认降序，可选[desc|asc]。 */
  SortType?: string;
  /** 页码，默认1，范围为[1, 1000]。 */
  PageNum?: number;
}

declare interface DescribeStreamLinkFlowLogsResponse {
  /** 日志信息列表。 */
  Infos?: FlowLogInfo[];
  /** 当前页码。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowMediaStatisticsRequest {
  /** 传输流ID。 */
  FlowId: string;
  /** 输入或输出类型，可选[input|output]。 */
  Type: string;
  /** 输入或输出Id。 */
  InputOutputId: string;
  /** 主通道或备通道，可选[0|1]。 */
  Pipeline: string;
  /** 查询间隔，可选[5s|1min|5min|15min]。 */
  Period: string;
  /** 统计的开始时间，默认为前一小时，最多支持查询近7天。UTC时间，如'2020-01-01T12:00:00Z'。 */
  StartTime: string;
  /** 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。UTC时间，如'2020-01-01T12:00:00Z'。 */
  EndTime: string;
  /** 对端客户端或者服务端的IP地址 */
  RemoteIp?: string;
}

declare interface DescribeStreamLinkFlowMediaStatisticsResponse {
  /** 传输流的媒体数据列表。 */
  Infos?: FlowMediaInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowRealtimeStatusRequest {
  /** 流ID。 */
  FlowId: string;
  /** 输入id数组，如果输入输出数组都为空，则代表全量查询。 */
  InputIds?: string[];
  /** 输出id数组，如果输入输出数组都为空，则代表全量查询。 */
  OutputIds?: string[];
}

declare interface DescribeStreamLinkFlowRealtimeStatusResponse {
  /** 查询时间，单位s。 */
  Timestamp?: number;
  /** 实时数据信息列表。 */
  Datas?: FlowRealtimeStatusItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowRequest {
  /** 流Id。 */
  FlowId: string;
}

declare interface DescribeStreamLinkFlowResponse {
  /** 流的配置信息。 */
  Info?: DescribeFlow;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowSRTStatisticsRequest {
  /** 传输流ID。 */
  FlowId: string;
  /** 输入或输出类型，可选[input|output]。 */
  Type: string;
  /** 输入或输出Id。 */
  InputOutputId: string;
  /** 主通道或备通道，可选[0|1]。 */
  Pipeline: string;
  /** 统计的开始时间，默认为前一小时，最多支持查询近7天。UTC时间，如'2020-01-01T12:00:00Z'。 */
  StartTime: string;
  /** 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。UTC时间，如'2020-01-01T12:00:00Z'。 */
  EndTime: string;
  /** 查询间隔，可选[5s|1min|5min|15min]。 */
  Period: string;
  /** 对端客户端或者服务端的IP地址 */
  RemoteIp?: string;
}

declare interface DescribeStreamLinkFlowSRTStatisticsResponse {
  /** 传输流的SRT质量数据列表。 */
  Infos?: FlowSRTInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowStatisticsRequest {
  /** 传输流ID。 */
  FlowId: string;
  /** 输入或输出类型，可选[input|output]。 */
  Type: string;
  /** 输入或输出Id。 */
  InputOutputId: string;
  /** 主通道或备通道，可选[0|1]。 */
  Pipeline: string;
  /** 查询间隔，可选[5s|1min|5min|15min]。 */
  Period: string;
  /** 统计的开始时间，默认为前一小时，最多支持查询近7天。UTC时间，如'2020-01-01T12:00:00Z'。 */
  StartTime: string;
  /** 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。UTC时间，如'2020-01-01T12:00:00Z'。 */
  EndTime: string;
  /** 对端客户端或者服务端的IP地址 */
  RemoteIp?: string;
}

declare interface DescribeStreamLinkFlowStatisticsResponse {
  /** 传输流的媒体数据列表。 */
  Infos?: FlowStatisticsArray[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkFlowsRequest {
  /** 当前页数，默认1。 */
  PageNum?: number;
  /** 每页大小，默认10。 */
  PageSize?: number;
}

declare interface DescribeStreamLinkFlowsResponse {
  /** 流的配置信息列表。 */
  Infos?: DescribeFlow[];
  /** 当前页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkRegionsRequest {
}

declare interface DescribeStreamLinkRegionsResponse {
  /** 媒体传输地区信息。 */
  Info?: StreamLinkRegionInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamLinkSecurityGroupsRequest {
}

declare interface DescribeStreamLinkSecurityGroupsResponse {
  /** 安全组信息列表。 */
  Infos?: SecurityGroupInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageActivateStateRequest {
}

declare interface DescribeStreamPackageActivateStateResponse {
  /** 用户已激活为0，否则为非0。 */
  Status?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyChannelAlertsRequest {
  /** 频道ID。 */
  ChannelId: string;
  /** 查询开始时间，Unix时间戳，支持最近七天的查询。 */
  StartTime?: number;
  /** 查询结束时间，Unix时间戳，支持最近七天的查询。 */
  EndTime?: number;
}

declare interface DescribeStreamPackageLinearAssemblyChannelAlertsResponse {
  /** 频道告警信息。 */
  Infos?: ChannelAlertResp;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyChannelRequest {
  /** 频道id。 */
  Id: string;
}

declare interface DescribeStreamPackageLinearAssemblyChannelResponse {
  /** Channel信息。 */
  Info?: LinearAssemblyChannelInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyChannelsRequest {
  /** 页数，取值范围为[1, 1000]。 */
  PageNum?: number;
  /** 每页大小，取值范围为[1, 1000]。 */
  PageSize?: number;
}

declare interface DescribeStreamPackageLinearAssemblyChannelsResponse {
  /** Channel列表。 */
  Infos?: LinearAssemblyChannelInfo[] | null;
  /** 页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyProgramRequest {
  /** program id。 */
  Id: string;
}

declare interface DescribeStreamPackageLinearAssemblyProgramResponse {
  /** Program信息。 */
  Info?: LinearAssemblyProgramInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyProgramSchedulesRequest {
  /** 查询某个Channel下面的所有Program。 */
  ChannelId: string;
  /** 窗口时长信息，单位秒。最大7776000s */
  TimeWindow?: number;
  /** 页数，取值范围为[1, 10000]。 */
  PageNum?: number;
  /** 每页大小，取值范围为[1, 1000]。 */
  PageSize?: number;
}

declare interface DescribeStreamPackageLinearAssemblyProgramSchedulesResponse {
  /** Program的调度列表。 */
  Infos?: LinearAssemblyProgramInfo[] | null;
  /** 页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyProgramsRequest {
  /** 页数，取值范围为[1, 1000]。 */
  PageNum?: number;
  /** 每页大小，取值范围为[1, 10000]。 */
  PageSize?: number;
  /** 查询某个Channel下面的所有Program。 */
  ChannelId?: string;
  /** 按Name过滤，模糊匹配 */
  Name?: string;
}

declare interface DescribeStreamPackageLinearAssemblyProgramsResponse {
  /** Program列表。 */
  Infos?: LinearAssemblyProgramInfo[] | null;
  /** 页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageLinearAssemblyUsageRequest {
  /** 查询开始时间 */
  StartTime?: string;
  /** 查询结束时间 */
  EndTime?: string;
  /** 维度，可选值：summary对应false；detail 对应true */
  Dimension?: boolean;
  /** 要查询的频道ID列表 */
  ChannelIds?: string[];
  /** 要查询的频道类型，可选Basic/Standard；若为空，默认查询所有类型 */
  ChannelTiers?: string[];
}

declare interface DescribeStreamPackageLinearAssemblyUsageResponse {
  /** 线性组装用量详情 */
  Info?: AssemblyUsageInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSSAIChannelRequest {
  /** 广告插入配置ID。 */
  ID: string;
}

declare interface DescribeStreamPackageSSAIChannelResponse {
  /** 广告插入配置信息。 */
  Info?: SSAIChannelInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSSAIChannelsRequest {
  /** 页码，默认1。 */
  PageNum?: number;
  /** 每页大小，默认10。 */
  PageSize?: number;
}

declare interface DescribeStreamPackageSSAIChannelsResponse {
  /** 广告插入配置信息。 */
  Infos?: SSAIChannelInfo[];
  /** 页码。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总条目数。 */
  TotalNum?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSSAIUsageRequest {
  /** 起始时间 */
  StartTime?: string;
  /** 结束时间 */
  EndTime?: string;
  /** 需要查询的channel_id */
  ChannelIds?: string[];
  /** 需要查询的广告类型。可选Pre-roll/Mid-roll/VOD；若为空，默认查询所有类型 */
  Types?: string[];
  /** 维度，可选值：summary对应false；detail 对应true */
  Dimension?: boolean;
}

declare interface DescribeStreamPackageSSAIUsageResponse {
  /** SSAI用量信息 */
  Info?: SSAIUsageInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSourceAlertsRequest {
  /** Source ID。 */
  SourceId: string;
  /** 查询开始时间，Unix时间戳，支持最近七天的查询。 */
  StartTime?: number;
  /** 查询结束时间，Unix时间戳，支持最近七天的查询。 */
  EndTime?: number;
}

declare interface DescribeStreamPackageSourceAlertsResponse {
  /** Source告警信息。 */
  Infos?: SourceAlert[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSourceLocationRequest {
  /** SourceLocation Id。 */
  Id: string;
}

declare interface DescribeStreamPackageSourceLocationResponse {
  /** SourceLocation信息。 */
  Info?: SourceLocationInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSourceLocationsRequest {
  /** 页数，取值范围为[1, 1000]。 */
  PageNum?: number;
  /** 每页大小，取值范围为[1, 1000]。 */
  PageSize?: number;
}

declare interface DescribeStreamPackageSourceLocationsResponse {
  /** SourceLocation列表。 */
  Infos?: SourceLocationInfo[] | null;
  /** 页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSourceRequest {
  /** Source Id。 */
  Id: string;
}

declare interface DescribeStreamPackageSourceResponse {
  /** Source信息。 */
  Info?: SourceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeStreamPackageSourcesRequest {
  /** 页数，取值范围为[1, 1000]。 */
  PageNum?: number;
  /** 每页大小，取值范围为[1, 1000]。 */
  PageSize?: number;
  /** Location Id，查询该location下面所有source。 */
  LocationId?: string;
  /** Source的类型，分直播Live和点播VOD。 */
  Type?: string;
}

declare interface DescribeStreamPackageSourcesResponse {
  /** Source列表。 */
  Infos?: SourceInfo[] | null;
  /** 页数。 */
  PageNum?: number;
  /** 每页大小。 */
  PageSize?: number;
  /** 总数量。 */
  TotalNum?: number;
  /** 总页数。 */
  TotalPage?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeSubtitleEmbedTemplatesRequest {
  /** 智能字幕模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型过滤条件，不填则返回所有，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 字幕压制模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeSubtitleEmbedTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 字幕压制模板详情列表。 */
  SubtitleEmbedTemplateSet?: SubtitleEmbedTemplateItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTaskDetailRequest {
  /** 视频处理任务的任务 ID。 */
  TaskId: string;
}

declare interface DescribeTaskDetailResponse {
  /** 任务类型，目前取值有：WorkflowTask：视频工作流处理任务。EditMediaTask：视频编辑任务。LiveStreamProcessTask：直播流处理任务。ScheduleTask：编排处理任务。EvaluationTask：评测任务。 */
  TaskType?: string;
  /** 任务状态，取值：WAITING：等待中；PROCESSING：处理中；FINISH：已完成。 */
  Status?: string;
  /** 任务的创建时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  CreateTime?: string;
  /** 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  BeginProcessTime?: string;
  /** 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710)。 */
  FinishTime?: string;
  /** 视频编辑任务信息，仅当 TaskType 为 EditMediaTask，该字段有值。 */
  EditMediaTask?: EditMediaTask | null;
  /** 视频处理任务信息，仅当 TaskType 为 WorkflowTask，该字段有值。 */
  WorkflowTask?: WorkflowTask | null;
  /** 直播流处理任务信息，仅当 TaskType 为 LiveStreamProcessTask，该字段有值。 */
  LiveStreamProcessTask?: LiveStreamProcessTask | null;
  /** 提取数字水印任务信息，仅当 TaskType 为 ExtractBlindWatermark，该字段有值。 */
  ExtractBlindWatermarkTask?: ExtractBlindWatermarkTask;
  /** 任务的事件通知信息。 */
  TaskNotifyConfig?: TaskNotifyConfig | null;
  /** 任务流的优先级，取值范围为 [-10, 10]。 */
  TasksPriority?: number;
  /** 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。 */
  SessionContext?: string;
  /** 扩展信息字段，仅用于特定场景。 */
  ExtInfo?: string;
  /** 编排处理任务信息，仅当 TaskType 为 ScheduleTask，该字段有值。 */
  ScheduleTask?: ScheduleTask | null;
  /** 直播编排处理任务信息，仅当 TaskType 为 LiveScheduleTask，该字段有值。 */
  LiveScheduleTask?: LiveScheduleTask | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTasksRequest {
  /** 任务状态过滤条件，可选值：- WAITING（等待中）- PROCESSING（处理中）- FINISH（已完成）。 */
  Status: string;
  /** 任务结束时子任务是否有失败。如果不传则忽略。false: 过滤子任务没有失败的任务；true: 过滤子任务有失败的任务。 */
  SubTaskHasFailed?: boolean;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。 */
  ScrollToken?: string;
  /** 查询任务开始时间 */
  StartTime?: string;
  /** 查询任务结束时间。 */
  EndTime?: string;
}

declare interface DescribeTasksResponse {
  /** 任务概要列表。 */
  TaskSet?: TaskSimpleInfo[];
  /** 翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空字符串，说明已无更多数据。 */
  ScrollToken?: string;
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTextToSpeechAsyncTaskRequest {
  /** 任务ID */
  TaskId: string;
}

declare interface DescribeTextToSpeechAsyncTaskResponse {
  /** 错误码，成功时返回0，处理中返回100 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 任务状态枚举值：success： 成功fail： 失败processing： 处理中 */
  Status?: string;
  /** 合成音频url */
  AudioUrl?: string;
  /** 使用的音色ID */
  VoiceId?: string;
  /** 扩展信息 */
  ExtInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeTranscodeTemplatesRequest {
  /** 转码模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 模板类型过滤条件，可选值：Preset：系统预置模板；Custom：用户自定义模板。 */
  Type?: string;
  /** 封装格式过滤条件，可选值：Video：视频格式，可以同时包含视频流和音频流的封装格式板；PureAudio：纯音频格式，只能包含音频流的封装格式。 */
  ContainerType?: string;
  /** （建议使用TranscodeType代替）极速高清过滤条件，用于过滤普通转码或极速高清转码模板，可选值：Common：普通转码模板；TEHD：极速高清模板。 */
  TEHDType?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
  /** 模板类型（替换旧版本 TEHDType），可选值：Common：普通转码模板；TEHD：视频极速高清，老的类型（建议使用 TEHD-100） 。TEHD-100：视频极速高清TEHD-200：音频极速高清Enhance：音视频增强模板。默认空，不限制类型。 */
  TranscodeType?: string;
  /** 转码模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
  /** 视频场景化，可选值： normal：通用转码场景：通用转码压缩场景。 pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。 no_config：未配置。 */
  SceneType?: string;
  /** 转码策略，可选值： ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 no_config：未配置。 */
  CompressType?: string;
  /** 增强场景配置，可选值：common（通用），通用增强参数，适用于各种视频类型的基础优化参数，提升整体画质。AIGC，整体分辨率提升，利用AI技术提升视频整体分辨率，增强画面清晰度。short_play（短剧），增强面部与字幕细节，突出人物面部表情细节和字幕清晰度，提升观剧体验。short_video（短视频），优化复杂多样的画质问题，针对短视频的复杂场景，优化画质，解决多种视觉问题。game（游戏视频），修复运动模糊，提升细节，重点提升游戏细节清晰度，恢复运动模糊区域，使游戏画面内容更清晰，更丰富。HD_movie_series（超高清影视剧），获得超高清流畅效果，针对广电/OTT超高清视频的诉求，生成4K 60fps HDR的超高清标准视频。支持广电场景格式标准要求。LQ_material（低清素材/老片修复），整体分辨率提升，针对老旧视频由于拍摄年代较久存在的分辨率不足、模糊失真、划痕损伤和色温等问题进行专门优化。lecture（秀场/电商/大会/讲座），美化提升面部效果，针对秀场/电商/大会/讲座等存在人物进行讲解的场景，进行人脸区域、噪声消除、毛刺处理的专门优化。 */
  EnhanceSceneType?: string;
  /** 增强转码类型，可选值：Common（普通转码）TEHD-100（极速高清视频转码）TEHD-200（极速高清音频转码） */
  EnhanceTranscodeType?: string;
  /** 增强类型，可选值：VideoEnhance（仅视频增强）AudioEnhance（仅音频增强）VideoAudioEnhance（视频音频增强都含） */
  EnhanceType?: string;
}

declare interface DescribeTranscodeTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 转码模板详情列表。 */
  TranscodeTemplateSet?: TranscodeTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeUsageDataRequest {
  /** 起始日期。使用 ISO 日期格式。 */
  StartTime: string;
  /** 结束日期，需大于等于起始日期。使用ISO 日期格式。参数格式：2019-07-16T06:21:28Z */
  EndTime: string;
  /** 查询媒体处理任务类型，默认查询转码。Transcode：转码Enhance：增强AIAnalysis：智能分析AIRecognition：智能识别AIReview：内容审核Snapshot：截图AnimatedGraphics：转动图AiQualityControl：质检Evaluation：视频评测ImageProcess: 图片处理AddBlindWatermark: 添加基础版权数字水印AddNagraWatermark: 添加NAGRA数字水印ExtractBlindWatermark: 提取基础版权数字水印AIGCVideo: AIGC视频生成AIGCImage: AIGC图片生成 */
  Types?: string[];
  /** 媒体处理园区，默认返回 ap-guangzhou 园区。ap-guangzhou：广州ap-hongkong：中国香港ap-taipei：中国台北ap-singapore：新加坡ap-mumbai：印度ap-jakarta：雅加达ap-seoul：首尔ap-bangkok：泰国ap-tokyo：日本na-siliconvalley：美国硅谷na-ashburn：弗吉尼亚na-toronto：多伦多sa-saopaulo：圣保罗eu-frankfurt：法兰克福eu-moscow：俄罗斯aws：AWS */
  ProcessRegions?: string[];
}

declare interface DescribeUsageDataResponse {
  /** 媒体处理统计数据概览，展示所查询任务的概览以及详细数据。 */
  Data?: TaskStatData[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVideoDatabaseEntryTaskDetailRequest {
  /** 待查询的任务Id */
  TaskId: string;
}

declare interface DescribeVideoDatabaseEntryTaskDetailResponse {
  /** 查询的任务Id */
  TaskId?: string | null;
  /** 查询的任务的状态，可能为WAITING、PROCESSING、FAIL、SUCCESS。 */
  Status?: string | null;
  /** 查询的任务的结果 */
  VideoDBEntryTaskResults?: VideoDBEntryTaskResult[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVideoSearchTaskDetailRequest {
  /** 待查询的任务Id */
  TaskId: string;
}

declare interface DescribeVideoSearchTaskDetailResponse {
  /** 查询的任务Id */
  TaskId?: string | null;
  /** 查询的任务的状态，可能为WAITING、PROCESSING、FAIL、SUCCESS。 */
  Status?: string | null;
  /** 查询的任务的结果 */
  SearchTaskResults?: SearchTaskResult[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeVoicesRequest {
  /** 音色ID */
  VoiceId?: string;
  /** 音色类别枚举值：system： 系统音色clone： 克隆音色design： 设计音色all： 所有音色（默认） */
  VoiceType?: string;
  /** 音色名 */
  VoiceName?: string;
  /** 音色描述 */
  Description?: string;
  /** 性别枚举值：male： 男female： 女unknown： 未知 */
  Gender?: string;
  /** 年龄枚举值：child： 儿童teenager： 少年youth： 青年middle_aged： 中年senior： 老年unknown： 未知 */
  Age?: string;
  /** 语言 */
  Languages?: string[];
  /** 标签 */
  Labels?: string[];
  /** 场景 */
  Scenes?: string[];
  /** 分页查询页码。从1开始，默认1 */
  PageNum?: number;
  /** 页大小。不填默认返回所有符合条件数据 */
  PageSize?: number;
  /** 扩展参数，json字符串其他筛选条件voiceName String 音色名，模糊匹配labels Array of String 标签，匹配包含这些标签的音色 */
  ExtParam?: string;
}

declare interface DescribeVoicesResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 符合查询条件的音色总数 */
  TotalCount?: number;
  /** 可用音色列表 */
  Voices?: VoiceInfo[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWatermarkTemplatesRequest {
  /** 水印模板唯一标识过滤条件，数组长度限制：100。 */
  Definitions?: number[];
  /** 水印类型过滤条件，可选值：image：图片水印；text：文字水印。 */
  Type?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数默认值：10；最大值：100。 */
  Limit?: number;
  /** 水印模板标识过滤条件，长度限制：64 个字符。 */
  Name?: string;
}

declare interface DescribeWatermarkTemplatesResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 水印模板详情列表。 */
  WatermarkTemplateSet?: WatermarkTemplate[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWordSamplesRequest {
  /** 关键词过滤条件，数组长度限制：100 个词。 */
  Keywords?: string[];
  /** 关键词应用场景过滤条件，可选值：1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；2. Recognition.Asr：通过音频识别技术，进行内容识别；3. Review.Ocr：通过光学字符识别技术，进行不适宜内容的识别；4. Review.Asr：通过音频识别技术，进行不适宜内容的识别；可合并简写为：5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；6. Review：通过光学字符识别技术、音频识别技术，进行不适宜内容的识别，等价于 3+4；可多选，元素间关系为 or，即关键词的应用场景包含该字段集合中任意元素的记录，均符合该条件。 */
  Usages?: string[];
  /** 标签过滤条件，数组长度限制：20 个词。 */
  Tags?: string[];
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：100，最大值：100。 */
  Limit?: number;
}

declare interface DescribeWordSamplesResponse {
  /** 符合条件的记录总数。 */
  TotalCount?: number;
  /** 关键词信息。 */
  WordSet?: AiSampleWord[] | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeWorkflowsRequest {
  /** 工作流 ID 过滤条件，数组长度限制：100。 */
  WorkflowIds?: number[];
  /** 工作流状态，取值范围：Enabled：已启用，Disabled：已禁用。不填此参数，则不区分工作流状态。 */
  Status?: string;
  /** 分页偏移量，默认值：0。 */
  Offset?: number;
  /** 返回记录条数，默认值：10，最大值：100。 */
  Limit?: number;
}

declare interface DescribeWorkflowsResponse {
  /** 符合过滤条件的记录总数。 */
  TotalCount?: number;
  /** 工作流信息数组。 */
  WorkflowInfoSet?: WorkflowInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DesignVoiceAsyncRequest {
  /** 音色描述 */
  Prompt: string;
  /** 音色属性 */
  VoiceProfile?: VoiceProfile;
  /** 试听音频文本。长度不超过500 */
  Text?: string;
  /** 扩展参数，json字符串 */
  ExtParam?: string;
}

declare interface DesignVoiceAsyncResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 任务id，查询任务时使用 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetectVideoSubtitleAreaRequest {
  /** 输入信息，当前仅支持 URL、COS */
  InputInfo: MediaInputInfo;
  /** 视频的语言，如果明确知道视频的语言可以填写，提高识别准确率。枚举值：zh_en： 中英en： 英语ja： 日语ko： 韩语 */
  VideoLanguage?: string;
  /** 扩展参数，默认不填 */
  UserExtPara?: string;
}

declare interface DetectVideoSubtitleAreaResponse {
  /** 视频宽度单位：px */
  Width?: number;
  /** 视频高度单位：px */
  Height?: number;
  /** 识别到的字幕框，识别不到结果为空 */
  Result?: SubtitleArea[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DetectVideoWatermarkRequest {
  /** 输入信息，当前仅支持 URL、COS */
  InputInfo: MediaInputInfo;
  /** 扩展参数，默认不填 */
  UserExtPara?: string;
}

declare interface DetectVideoWatermarkResponse {
  /** 是否存在水印的置信度取值范围：[0, 100] */
  Confidence?: number;
  /** 视频中是否存在水印 */
  HasWatermark?: boolean;
  /** 关于水印的一些描述性说明 */
  Description?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableScheduleRequest {
  /** 编排唯一标识。 */
  ScheduleId: number;
}

declare interface DisableScheduleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisableWorkflowRequest {
  /** 工作流 ID。 */
  WorkflowId: number;
}

declare interface DisableWorkflowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DisassociateSecurityGroupRequest {
  /** 媒体传输安全组ID。 */
  Id?: string;
  /** 要解绑的输入输出信息列表。 */
  UnattachInOutInfos?: UnattachSecurityGroupInOutInfo[];
}

declare interface DisassociateSecurityGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EditMediaRequest {
  /** 输入的视频文件信息。 */
  FileInfos: EditMediaFileInfo[];
  /** 媒体处理输出文件的目标存储。 */
  OutputStorage: TaskOutputStorage;
  /** 媒体处理输出文件的目标路径。注意：对于复杂合成任务，路径中的文件名只可为数字、字母、-、_ 的组合，最长 64 个字符。 */
  OutputObjectPath: string;
  /** 【剪辑】任务生成的文件配置。 */
  OutputConfig?: EditMediaOutputConfig;
  /** 【合成】任务配置。注意：当其不为空时，认为是合成任务，否则按剪辑任务处理。 */
  ComposeConfig?: ComposeMediaConfig;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 任务优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。 */
  TasksPriority?: number;
  /** 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
  /** 资源ID，需要保证对应资源是开启状态。默认为帐号主资源ID。 */
  ResourceId?: string;
}

declare interface EditMediaResponse {
  /** 编辑视频的任务 ID，可以通过该 ID 查询编辑任务的状态。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EmbeddingDataRequest {
  /** embedding 的模型，现在只支持 text_embedding_v1枚举值：text_embedding_v1： 文本embedding的模型，可以填写Prompt */
  Model: string;
  /** embedding的输入 */
  Files: EmbeddingData[];
  /** embedding 的输入prompt */
  Prompt?: string;
}

declare interface EmbeddingDataResponse {
  /** embedding 的结果 */
  Data?: EmbeddingResultItem[];
  /** embedding 的 token 用量 */
  Usage?: TokensUsage;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableScheduleRequest {
  /** 编排唯一标识。 */
  ScheduleId: number;
}

declare interface EnableScheduleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnableWorkflowRequest {
  /** 工作流 ID。 */
  WorkflowId: number;
}

declare interface EnableWorkflowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExecuteFunctionRequest {
  /** 调用后端接口名称。 */
  FunctionName: string;
  /** 接口参数，具体参数格式调用时与后端协调。 */
  FunctionArg: string;
}

declare interface ExecuteFunctionResponse {
  /** 处理结果打包后的字符串，具体与后台一同协调。 */
  Result?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExtractBlindWatermarkRequest {
  /** 数字水印类型，可选值：blind-basic：基础版权数字水印；blind-abseq：ab序列版权数字水印；blind-vega：vega数字水印； */
  Type: string;
  /** 媒体处理的文件输入信息。 */
  InputInfo: MediaInputInfo;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 提取数字水印任务配置 */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
}

declare interface ExtractBlindWatermarkResponse {
  /** 任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ManageTaskRequest {
  /** 操作类型，取值范围：Abort：终止任务。使用说明：若 [任务类型](/document/product/862/37614) 为直播流处理任务（LiveStreamProcessTask），支持终止 [任务状态](/document/product/862/37614) 为等待中（WAITING）或处理中（PROCESSING）的任务；否则，对于其他 [任务类型](/document/product/862/37614)，只支持终止 [任务状态](/document/product/862/37614) 为等待中（WAITING）的任务。 */
  OperationType: string;
  /** 视频处理的任务 ID。 */
  TaskId: string;
}

declare interface ManageTaskResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAIAnalysisTemplateRequest {
  /** 视频内容分析模板唯一标识。 */
  Definition: number;
  /** 视频内容分析模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 视频内容分析模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 智能分类任务控制参数。 */
  ClassificationConfigure?: ClassificationConfigureInfoForUpdate;
  /** 智能标签任务控制参数。 */
  TagConfigure?: TagConfigureInfoForUpdate;
  /** 智能封面任务控制参数。 */
  CoverConfigure?: CoverConfigureInfoForUpdate;
  /** 智能按帧标签任务控制参数。 */
  FrameTagConfigure?: FrameTagConfigureInfoForUpdate;
}

declare interface ModifyAIAnalysisTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAIRecognitionTemplateRequest {
  /** 视频内容识别模板唯一标识。 */
  Definition: number;
  /** 视频内容识别模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 视频内容识别模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 人脸识别控制参数。 */
  FaceConfigure?: FaceConfigureInfoForUpdate;
  /** 文本全文识别控制参数。 */
  OcrFullTextConfigure?: OcrFullTextConfigureInfoForUpdate;
  /** 文本关键词识别控制参数。 */
  OcrWordsConfigure?: OcrWordsConfigureInfoForUpdate;
  /** 语音全文识别控制参数。 */
  AsrFullTextConfigure?: AsrFullTextConfigureInfoForUpdate;
  /** 语音关键词识别控制参数。 */
  AsrWordsConfigure?: AsrWordsConfigureInfoForUpdate;
  /** 语音翻译控制参数。 */
  TranslateConfigure?: TranslateConfigureInfoForUpdate;
}

declare interface ModifyAIRecognitionTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAdaptiveDynamicStreamingTemplateRequest {
  /** 转自适应码流模板唯一标识。 */
  Definition: number;
  /** 模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 转自适应码流格式，取值范围：HLS，MPEG-DASH。 */
  Format?: string;
  /** 是否禁止视频低码率转高码率，取值范围：0：否，1：是。 */
  DisableHigherVideoBitrate?: number;
  /** 是否禁止视频分辨率转高分辨率，取值范围：0：否，1：是。 */
  DisableHigherVideoResolution?: number;
  /** 转自适应码流输入流参数信息，最多输入10路流。注意：1、各个流的帧率必须保持一致；如果不一致，采用第一个流的帧率作为输出帧率。2、修改子流信息时需要全量修改添加所有字段值，否则没填字段会使用默认值。 */
  StreamInfos?: AdaptiveStreamTemplate[];
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 是否为纯音频，0表示视频模板，1表示纯音频模板当值为1：1. StreamInfos.N.RemoveVideo=12. StreamInfos.N.RemoveAudio=03. StreamInfos.N.Video.Codec=copy当值为0：1. StreamInfos.N.Video.Codec不能为copy2. StreamInfos.N.Video.Fps不能为null注意：此值只是区分模板类型，任务使用RemoveAudio和RemoveVideo的值 */
  PureAudio?: number;
  /** 分片类型，可选值： ts-segment：HLS+TS 切片 ts-byterange：HLS+TS byte range mp4-segment：HLS+MP4 切片 mp4-byterange：HLS/DASH+MP4 byte range ts-packed-audio：HLS+TS+Packed Audio 切片 mp4-packed-audio：HLS+MP4+Packed Audio 切片 ts-ts-segment：HLS+TS+TS 切片 ts-ts-byterange：HLS+TS+TS byte range mp4-mp4-segment：HLS+MP4+MP4 切片 mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range ts-packed-audio-byterange：HLS+TS+Packed Audio byte range mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-byterange或mp4-mp4-byterange。 */
  SegmentType?: string;
}

declare interface ModifyAdaptiveDynamicStreamingTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAnimatedGraphicsTemplateRequest {
  /** 转动图模板唯一标识。 */
  Definition: number;
  /** 转动图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 动图格式，取值为 gif 和 webp。 */
  Format?: string;
  /** 帧率，取值范围：[1, 30]，单位：Hz。 */
  Fps?: number;
  /** 图片质量，取值范围：[1, 100]，默认值为 75。 */
  Quality?: number;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
}

declare interface ModifyAnimatedGraphicsTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyAsrHotwordsRequest {
  /** 热词库 id 如果热词库是临时热词：Name 和 Content 至少填一个 如果热词库是文件热词：Name、FileContent 和 FileName 至少填一个 */
  HotwordsId: string;
  /** 热词库名称 */
  Name?: string;
  /** 热词库文本 */
  Content?: string;
  /** 热词库文件的 base64 的内容，Type 为 1 必选 */
  FileContent?: string;
  /** 热词文件上传时的文件名 */
  FileName?: string;
}

declare interface ModifyAsrHotwordsResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyBlindWatermarkTemplateRequest {
  /** 数字水印模板唯一标识。 */
  Definition: number;
  /** 数字水印模板名称，支持 中文、英文、数字、_、-和. 六种格式，长度限制：64 个字符。 */
  Name?: string;
  /** 数字水印模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 数字水印文字内容，长度不超过64个字符，NAGRA水印类型的模板不支持修改文字内容。 */
  TextContent?: string;
  /** 数字水印强度。 default: 默认，高清画质和抗性平衡 stronger:画质清晰，抗性较强 strongest:画质一般，抗性最强 */
  Strength?: string;
}

declare interface ModifyBlindWatermarkTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyContentReviewTemplateRequest {
  /** 内容审核模板唯一标识。 */
  Definition: number;
  /** 内容审核模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 内容审核模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 令人反感的信息的控制参数。 */
  PornConfigure?: PornConfigureInfoForUpdate;
  /** 令人不安全的信息的控制参数。 */
  TerrorismConfigure?: TerrorismConfigureInfoForUpdate;
  /** 令人不适宜的控制参数。 */
  PoliticalConfigure?: PoliticalConfigureInfoForUpdate;
  /** 违禁控制参数。违禁内容包括：谩骂；涉毒违法。注意：此参数尚未支持。 */
  ProhibitedConfigure?: ProhibitedConfigureInfoForUpdate;
  /** 用户自定义内容审核控制参数。 */
  UserDefineConfigure?: UserDefineConfigureInfoForUpdate;
}

declare interface ModifyContentReviewTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyDocToVideoTaskStatusRequest {
  /** 修改AIGC文档生视频任务状态的输入 */
  Input: ModifyDocToVideoTaskStatusInput;
}

declare interface ModifyDocToVideoTaskStatusResponse {
  /** 任务ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyImageSpriteTemplateRequest {
  /** 雪碧图模板唯一标识。 */
  Definition: number;
  /** 雪碧图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 采样类型，取值：Percent：按百分比。Time：按时间间隔。 */
  SampleType?: string;
  /** 采样间隔。当 SampleType 为 Percent 时，指定采样间隔的百分比。当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。 */
  SampleInterval?: number;
  /** 雪碧图中小图的行数。 */
  RowCount?: number;
  /** 雪碧图中小图的列数。 */
  ColumnCount?: number;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。默认值：black 。 */
  FillType?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 图片格式，取值可以为 jpg、png、webp。 */
  Format?: string;
}

declare interface ModifyImageSpriteTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyLiveRecordTemplateRequest {
  /** 录制模板唯一标识。 */
  Definition: number;
  /** HLS配置参数，和MP4Configure需要二选一必填。 */
  HLSConfigure?: HLSConfigureInfo;
  /** MP4配置参数，和HLSConfigure需要二选一必填。 */
  MP4Configure?: MP4ConfigureInfo;
  /** 录制模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。 */
  RecordType?: string;
}

declare interface ModifyLiveRecordTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyPersonSampleRequest {
  /** 素材 ID。 */
  PersonId: string;
  /** 名称，长度限制：128 个字符。 */
  Name?: string;
  /** 描述，长度限制：1024 个字符。 */
  Description?: string;
  /** 素材应用场景，可选值：1. Recognition：用于内容识别，等价于 Recognition.Face。2. Review：用于不适宜的内容识别，等价于 Review.Face。3. All：用于内容识别、不适宜的内容识别，等价于 1+2。 */
  Usages?: string[];
  /** 五官操作信息。 */
  FaceOperationInfo?: AiSampleFaceOperation;
  /** 标签操作信息。 */
  TagOperationInfo?: AiSampleTagOperation;
}

declare interface ModifyPersonSampleResponse {
  /** 素材信息。 */
  Person?: AiSamplePerson;
  /** 处理失败的五官信息。 */
  FailFaceInfoSet?: AiSampleFailFaceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyProcessImageTemplateRequest {
  /** 图片处理模板唯一标识。 */
  Definition: number;
  /** 图片处理模板名称，长度限制：64个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制256个字符。 */
  Comment?: string;
  /** 图片处理模板参数。 */
  ProcessImageTemplate?: ImageTaskInput;
}

declare interface ModifyProcessImageTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyQualityControlTemplateRequest {
  /** 媒体质检模板唯一标识。 */
  Definition: number;
  /** 媒体质检模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 媒体质检配置参数。 */
  QualityControlItemSet?: QualityControlItemConfig[];
  /** 录制文件格式。可选值：PNG: PNG图片 */
  RecordFormat?: string;
  /** 媒体质检抽检策略。 */
  Strategy?: QualityControlStrategy;
}

declare interface ModifyQualityControlTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySampleSnapshotTemplateRequest {
  /** 采样截图模板唯一标识。 */
  Definition: number;
  /** 采样截图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 采样截图类型，取值：Percent：按百分比。Time：按时间间隔。 */
  SampleType?: string;
  /** 采样间隔。当 SampleType 为 Percent 时，指定采样间隔的百分比。当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。 */
  SampleInterval?: number;
  /** 图片格式，取值为 jpg、png、webp。 */
  Format?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

declare interface ModifySampleSnapshotTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyScheduleRequest {
  /** 编排唯一标识。 */
  ScheduleId: number;
  /** 编排名称。 */
  ScheduleName?: string;
  /** 编排绑定的触发规则。 */
  Trigger?: WorkflowTrigger;
  /** 编排任务列表。注意：内部不允许部分更新，如果需要更新需全量提交编排任务列表。 */
  Activities?: Activity[];
  /** 媒体处理的文件输出存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。注意：如果设置为空，则表示取消老配置的OutputDir值。 */
  OutputDir?: string;
  /** 任务的事件通知配置。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 资源ID，需要保证对应资源是开启状态。 */
  ResourceId?: string;
}

declare interface ModifyScheduleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySmartEraseTemplateRequest {
  /** 智能擦除模板唯一标识 */
  Definition: number;
  /** 智能擦除模板名称长度限制：64 个字符。 */
  Name?: string;
  /** 智能擦除模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 擦除类型subtitle 去字幕watermark 去水印privacy 隐私保护 */
  EraseType?: string;
  /** 字幕擦除配置，EraseType取subtitle或者EraseType不填，对应模板原EraseType为subtitle时生效。 */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig;
  /** 水印擦除配置，EraseType取watermark或者EraseType不填，对应模板原EraseType为watermark时生效。 */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig;
  /** 隐私保护配置，EraseType取privacy或者EraseType不填，对应模板原EraseType为privacy时生效。 */
  ErasePrivacyConfig?: SmartErasePrivacyConfig;
}

declare interface ModifySmartEraseTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySmartSubtitleTemplateRequest {
  /** 智能字幕模板唯一标识 */
  Definition: number;
  /** 字幕翻译开关ON: 开启翻译OFF: 关闭翻译注意：纯字幕翻译方式下，不传默认是打开的，不允许传空或OFF； */
  TranslateSwitch?: string;
  /** 智能字幕模板名称长度限制：64 个字符。 */
  Name?: string;
  /** 智能字幕模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 智能字幕视频源语言OCR识别仅支持以下语言：zh_en：中英multi：其他ASR识别和纯字幕翻译当前支持以下语言：auto：自动识别zh：简体中文en：英语ja：日语ko：韩语zh-PY：中英粤zh_medical：中文医疗vi：越南语ms：马来语id：印度尼西亚语fil：菲律宾语th：泰语pt：葡萄牙语tr：土耳其语ar：阿拉伯语es：西班牙语hi：印地语fr：法语de：德语it：意大利语zh_dialect：中文方言zh_en：中英yue：粤语ru：俄语prime_zh：中英方言af-ZA：南非荷兰语（南非）sq-AL：阿尔巴尼亚语（阿尔巴尼亚）am-ET：阿姆哈拉语（埃塞俄比亚）ar-DZ：阿拉伯语（阿尔及利亚）ar-BH：阿拉伯语（巴林）ar-EG：阿拉伯语（埃及）ar-IQ：阿拉伯语（伊拉克）ar-IL：阿拉伯语（以色列）ar-JO：阿拉伯语（约旦）ar-KW：阿拉伯语（科威特）ar-LB：阿拉伯语（黎巴嫩）ar-MR：阿拉伯语（毛里塔尼亚）ar-MA：阿拉伯语（摩洛哥）ar-OM：阿拉伯语（阿曼）ar-QA：阿拉伯语（卡塔尔）ar-SA：阿拉伯语（沙特阿拉伯）ar-PS：阿拉伯语（巴勒斯坦国）ar-SY：阿拉伯语（叙利亚）ar-TN：阿拉伯语（突尼斯）ar-AE：阿拉伯语（阿拉伯联合酋长国）ar-YE：阿拉伯语（也门）hy-AM：亚美尼亚语（亚美尼亚）az-AZ：阿塞拜疆语（阿塞拜疆）eu-ES：巴斯克语（西班牙）bn-BD：孟加拉语（孟加拉）bn-IN：孟加拉语（印度）bs-BA：波斯尼亚语（波斯尼亚和黑塞哥维那）bg-BG：保加利亚语（保加利亚）my-MM：缅甸语（缅甸）ca-ES：加泰罗尼亚语（西班牙）hr-HR：克罗地亚语（克罗地亚）cs-CZ：捷克语（捷克共和国）da-DK：丹麦语（丹麦）nl-BE：荷兰语（比利时）nl-NL：荷兰语（荷兰）en-AU：英语（澳大利亚）en-CA：英语（加拿大）en-GH：英语（加纳）en-HK：英语（中国香港）en-IN：英语（印度）en-IE：英语（爱尔兰）en-KE：英语（肯尼亚）en-NZ：英语（新西兰）en-NG：英语（尼日利亚）en-PK：英语（巴基斯坦）en-PH：英语（菲律宾）en-SG：英语（新加坡）en-ZA：英语（南非）en-TZ：英语（坦桑尼亚）en-GB：英语（英国）en-US：英语（美国）et-EE：爱沙尼亚语（爱沙尼亚）fil-PH：菲律宾语（菲律宾）fi-FI：芬兰语（芬兰）fr-BE：法语（比利时）fr-CA：法语（加拿大）fr-FR：法语（法国）fr-CH：法语（瑞士）gl-ES：加利西亚语（西班牙）ka-GE：格鲁吉亚语（格鲁吉亚）el-GR：希腊语（希腊）gu-IN：古吉拉特语（印度）iw-IL：希伯来语（以色列）hi-IN：印地语（印度）hu-HU：匈牙利语（匈牙利）is-IS：冰岛语（冰岛）id-ID：印度尼西亚语（印度尼西亚）it-IT：意大利语（意大利）it-CH：意大利语（瑞士）ja-JP：日语（日本）jv-ID：爪哇语（印度尼西亚）kn-IN：卡纳达语（印度）kk-KZ：哈萨克语（哈萨克斯坦）km-KH：高棉语（柬埔寨）rw-RW：卢旺达语（卢旺达）ko-KR：韩语（韩国）lo-LA：老挝语（老挝）lv-LV：拉脱维亚语（拉脱维亚）lt-LT：立陶宛语（立陶宛）mk-MK：马其顿语（北马其顿）ms-MY：马来语（马来西亚）ml-IN：马拉雅拉姆语（印度）mr-IN：马拉地语（印度）mn-MN：蒙古语（蒙古）ne-NP：尼泊尔语（尼泊尔）no-NO：博克马尔挪威语（挪威）fa-IR：波斯语（伊朗）pl-PL：波兰语（波兰）pt-BR：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）ro-RO：罗马尼亚语（罗马尼亚）ru-RU：俄语（俄罗斯）sr-RS：塞尔维亚语（塞尔维亚）si-LK：僧伽罗语（斯里兰卡）sk-SK：斯洛伐克语（斯洛伐克）sl-SI：斯洛文尼亚语（斯洛文尼亚）st-ZA：南索托语（南非）es-AR：西班牙语（阿根廷）es-BO：西班牙语（玻利维亚）es-CL：西班牙语（智利）es-CO：西班牙语（哥伦比亚）es-CR：西班牙语（哥斯达黎加）es-DO：西班牙语（多米尼加共和国）es-EC：西班牙语（厄瓜多尔）es-SV：西班牙语（萨尔瓦多）es-GT：西班牙语（危地马拉）es-HN：西班牙语（洪都拉斯）es-MX：西班牙语（墨西哥）es-NI：西班牙语（尼加拉瓜）es-PA：西班牙语（巴拿马）es-PY：西班牙语（巴拉圭）es-PE：西班牙语（秘鲁）es-PR：西班牙语（波多黎各）es-ES：西班牙语（西班牙）es-US：西班牙语（美国）es-UY：西班牙语（乌拉圭）es-VE：西班牙语（委内瑞拉）su-ID：巽他语（印度尼西亚）sw-KE：斯瓦希里语（肯尼亚）sw-TZ：斯瓦希里语（坦桑尼亚）sv-SE：瑞典语（瑞典）ta-IN：泰米尔语（印度）ta-MY：泰米尔语（马来西亚）ta-SG：泰米尔语（新加坡）ta-LK：泰米尔语（斯里兰卡）te-IN：泰卢固语（印度）th-TH：泰语（泰国）ts-ZA：聪加语（南非）tr-TR：土耳其语（土耳其）uk-UA：乌克兰语（乌克兰）ur-IN：乌尔都语（印度）ur-PK：乌尔都语（巴基斯坦）uz-UZ：乌兹别克语（乌兹别克斯坦）ve-ZA：文达语（南非）vi-VN：越南语（越南）xh-ZA：科萨语（南非）zu-ZA：祖鲁语（南非） */
  VideoSrcLanguage?: string;
  /** 智能字幕文件格式:ASR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕不填或填空：不生成字幕文件纯字幕翻译处理类型下：original：与源文件一致vtt: WebVTT 格式字幕srt: SRT 格式字幕OCR识别翻译处理类型下：vtt: WebVTT 格式字幕srt: SRT 格式字幕注意：ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；纯字幕翻译方式下，不允许传空或不传OCR类型的任务，在开启压制时，允许不传或传空 */
  SubtitleFormat?: string;
  /** 智能字幕字幕语言类型0: 源语言1: 翻译语言2: 源语言+翻译语言当TranslateSwitch为OFF时仅支持取0当TranslateSwitch为ON时仅支持取1或2 */
  SubtitleType?: number;
  /** ASR热词库参数 */
  AsrHotWordsConfigure?: AsrHotWordsConfigure;
  /** 字幕翻译目标语言当TranslateSwitch为ON的时候生效，翻译语言列表：ab：阿布哈兹语ace：亚齐语ach：阿乔利语af：南非荷兰语ak：契维语（阿坎语）am：Amharicar：阿拉伯语as：阿萨姆语ay：艾马拉语az：阿塞拜疆语ba：巴什基尔语ban：巴厘语bbc：巴塔克托巴语bem：Bembabew：Betawibg：保加利亚语bho：博杰普尔语bik：Bikolbm：班巴拉语bn：孟加拉语br：布列塔尼语bs：波斯尼亚语btx：巴塔克卡罗语bts：巴塔克西马隆贡语bua：布里亚特语ca：加泰罗尼亚语ceb：宿务语cgg：Kigachm：草原马里语ckb：库尔德语（索拉尼语）cnh：哈卡钦语co：科西嘉语crh：克里米亚鞑靼语crs：塞舌尔克里奥尔语cs：捷克语cv：楚瓦什语cy：威尔士语da：丹麦语de：德语din：Dinkadoi：多格来语dov：敦贝语dv：第维埃语dz：宗卡语ee：Eweel：希腊语en：英语eo：世界语es：西班牙语et：爱沙尼亚语eu：巴斯克语fa：波斯语ff：富拉语fi：芬兰语fil：菲律宾语（塔加拉语）fj：斐济语fr：法语fr-CA：法语（加拿大）fr-FR：法语（法国）fy：弗里斯兰语ga：爱尔兰语gaa：加 (Ga) 语gd：苏格兰盖尔语gl：加利西亚语gn：瓜拉尼语gom：贡根语gu：古吉拉特语gv：马恩岛语ha：Hausahaw：夏威夷语he：希伯来语hi：印地语hil：希利盖农语hmn：苗语hr：克罗地亚语hrx：洪斯吕克语ht：海地克里奥尔语hu：匈牙利语hy：亚美尼亚语id：印度尼西亚语ig：Igboilo：伊洛果语is：冰岛语it：意大利语iw：希伯来语ja：日语jv：爪哇语ka：格鲁吉亚语kk：哈萨克语km：高棉语kn：卡纳达语ko：韩语kri：Krioku：库尔德语（库尔曼吉语）ktu：吉土巴语ky：吉尔吉斯语la：拉丁语lb：卢森堡语lg：干达语（卢干达语）li：林堡语lij：利古里亚语lmo：伦巴第语ln：林加拉语lo：老挝语lt：立陶宛语ltg：拉特加莱语luo：Luolus：米佐语lv：拉脱维亚语mai：迈蒂利语mak：马卡萨mg：马尔加什语mi：毛利语min：米南语mk：马其顿语ml：马拉雅拉姆语mn：蒙古语mr：马拉地语ms：马来语mt：马耳他语my：缅甸语ne：尼泊尔语new：尼瓦尔语nl：荷兰语no：挪威语nr：恩德贝莱语（南部）nso：北索托语（塞佩蒂语）nus：努尔语ny：齐切瓦语（尼扬贾语）oc：奥克斯坦语om：Oromoor：奥里亚语pa：旁遮普语pag：邦阿西楠语pam：邦板牙语pap：Papiamentopl：波兰语ps：Pashtopt：葡萄牙语pt-BR：葡萄牙语（巴西）pt-PT：葡萄牙语（葡萄牙）qu：克丘亚语ro：罗马尼亚语rom：罗姆语rn：Rundiru：俄语rw：卢旺达语sa：梵语scn：西西里语sd：信德语sg：Sangoshn：掸语si：僧伽罗语sk：斯洛伐克语sl：斯洛文尼亚语sm：萨摩亚语sn：修纳语so：索马里语sq：阿尔巴尼亚语sr：塞尔维亚语ss：斯瓦特语st：塞索托语su：巽他语sv：瑞典语sw：斯瓦希里语szl：西里西亚语ta：泰米尔语te：泰卢固语tet：德顿语tg：塔吉克语th：泰语ti：提格里尼亚语tk：土库曼语tn：茨瓦纳语tr：土耳其语ts：聪加语tt：鞑靼语ug：维吾尔语uk：乌克兰语ur：乌尔都语uz：乌兹别克语vi：越南语xh：科萨语yi：意第绪语yo：约鲁巴语yua：尤卡坦玛雅语yue：粤语zh：简体中文zh-TW：中文（繁体）zu：祖鲁语注意：多语言方式，则使用 / 分割，如：en/ja，表示英语和日语。 */
  TranslateDstLanguage?: string;
  /** 字幕处理类型：0：ASR识别字幕1：纯字幕翻译2：OCR识别字幕注意：不传的情况下，默认是ASR方式 */
  ProcessType?: number;
  /** 字幕OCR提取框选区域配置 */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig;
  /** 压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写。开启多个翻译语言时，不允许填写。 */
  SubtitleEmbedId?: number;
  /** 说话人识别开关，可选值：0：表示不开启说话人识别；1：表示开启说话人识别。 */
  SpeakerMode?: number;
  /** 说话人识别输出到字幕文件，可选值：0：表示不输出到字幕文件；1：表示输出到vtt字幕文件注意：使用此参数SpeakerMode的值不能为0。 */
  SpeakerLabel?: number;
}

declare interface ModifySmartSubtitleTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySnapshotByTimeOffsetTemplateRequest {
  /** 指定时间点截图模板唯一标识。 */
  Definition: number;
  /** 指定时间点截图模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Width?: number;
  /** 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。当 Width、Height 均为 0，则分辨率同源；当 Width 为 0，Height 非 0，则 Width 按比例缩放；当 Width 非 0，Height 为 0，则 Height 按比例缩放；当 Width、Height 均非 0，则分辨率按用户指定。默认值：0。 */
  Height?: number;
  /** 分辨率自适应，可选值：open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。默认值：open。 */
  ResolutionAdaptive?: string;
  /** 图片格式，取值可以为 jpg、png、webp。 */
  Format?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式： stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。默认值：black 。 */
  FillType?: string;
}

declare interface ModifySnapshotByTimeOffsetTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamLinkEventRequest {
  /** 媒体传输事件Event Id。 */
  EventId: string;
  /** 需要修改的事件名称。 */
  EventName: string;
  /** Event的描述信息。 */
  Description?: string;
}

declare interface ModifyStreamLinkEventResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamLinkFlowRequest {
  /** 流Id。 */
  FlowId: string;
  /** 需要修改的流名称。 */
  FlowName: string;
}

declare interface ModifyStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamLinkInputRequest {
  /** 流Id。 */
  FlowId: string;
  /** 需要修改的Input信息。 */
  Input: ModifyInput;
}

declare interface ModifyStreamLinkInputResponse {
  /** 修改后的Input信息。 */
  Info?: DescribeInput;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamLinkOutputInfoRequest {
  /** 流Id。 */
  FlowId: string;
  /** 需要修改的Output配置。 */
  Output: ModifyOutputInfo;
}

declare interface ModifyStreamLinkOutputInfoResponse {
  /** 修改后的Output配置。 */
  Info?: DescribeOutput;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamLinkSecurityGroupRequest {
  /** 安全组Id。 */
  Id: string;
  /** 安全组名称，限制大小写、数字和下划线，长度[1, 32]，Region下唯一。 */
  Name?: string;
  /** 白名单列表，最多10个。 */
  Whitelist?: string[];
}

declare interface ModifyStreamLinkSecurityGroupResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamPackageLinearAssemblyChannelRequest {
  /** Channel Id。 */
  Id: string;
  /** 修改后的名称。 */
  Name?: string;
  /** 定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排。 */
  Tier?: string;
  /** 频道中的source切换的模式，分Linear线性和Loop循环，直播只支持Linear。 */
  PlaybackMode?: string;
  /** 时移开启开关。 */
  TimeShiftEnable?: boolean;
  /** 时移配置。 */
  TimeShiftConf?: TimeShiftInfo;
  /** 垫片配置。 */
  SlateConf?: SlateInfo;
  /** 输出配置。 */
  Outputs?: OutputInfo[];
}

declare interface ModifyStreamPackageLinearAssemblyChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamPackageLinearAssemblyProgramRequest {
  /** Program Id。 */
  Id: string;
  /** 修改后的名称。 */
  Name?: string;
  /** 编排的目标source的类型，分直播和点播。Tier为Basic时只支持VOD，Tier为Standard时支持Live和VOD */
  SourceType?: string;
  /** 关联的source location。 */
  SourceLocationId?: string;
  /** 关联的直播or点播，source名称，location下全局唯一。 */
  SourceName?: string;
  /** PlaybackConf。 */
  PlaybackConf?: PlaybackInfoReq;
  /** AdBreaks。 */
  AdBreaks?: AdBreakInfo[];
  /** VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持 */
  VodAcquisitionMethod?: string;
}

declare interface ModifyStreamPackageLinearAssemblyProgramResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamPackageSSAIChannelRequest {
  /** 广告插入配置名称，全局唯一，不能与其他频道重复。 */
  Name: string;
  /** 通配广告源地址。 */
  ContentSource: string;
  /** 广告插入配置信息。 */
  SSAIInfo: SSAIConf;
  /** 广告插入配置ID。 */
  ID: string;
}

declare interface ModifyStreamPackageSSAIChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamPackageSourceLocationRequest {
  /** SourceLocation Id。 */
  Id: string;
  /** 修改后的名称。 */
  Name?: string;
  /** 基准URL。 */
  BaseUrl?: string;
  /** 是否开启补片。 */
  SegmentDeliverEnable?: boolean;
  /** 补片配置。 */
  SegmentDeliverConf?: SegmentDeliverInfo;
  /** 是否开启package分发分片，默认开启。 */
  SegmentDeliverUsePackageEnable?: boolean;
}

declare interface ModifyStreamPackageSourceLocationResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyStreamPackageSourceRequest {
  /** Source Id。 */
  Id: string;
  /** 修改后的名称。 */
  Name?: string;
  /** 区分直播Live和点播VOD source类型。 */
  Type?: string;
  /** source配置。 */
  PackageConfs?: SourcePackageConf[];
  /** ADS可以根据Source Tag信息，返回更精准的广告。 */
  SourceTags?: SourceTag[];
}

declare interface ModifyStreamPackageSourceResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifySubtitleEmbedTemplateRequest {
  /** 字幕压制模板唯一标识 */
  Definition: number;
  /** 字幕压制名称长度限制：64 个字符。 */
  Name?: string;
  /** 字幕压制模板描述信息长度限制：256 个字符。 */
  Comment?: string;
  /** 字幕压制相关配置 */
  SubtitleEmbedConfig?: SubtitleEmbedConfig;
}

declare interface ModifySubtitleEmbedTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyTranscodeTemplateRequest {
  /** 转码模板唯一标识。 */
  Definition: number;
  /** 封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。 */
  Container?: string;
  /** 转码模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 是否去除视频数据，可选值：0：保留1：去除 */
  RemoveVideo?: number;
  /** 是否去除音频数据，可选值：0：保留1：去除 */
  RemoveAudio?: number;
  /** 视频流配置参数。 */
  VideoTemplate?: VideoTemplateInfoForUpdate;
  /** 音频流配置参数。 */
  AudioTemplate?: AudioTemplateInfoForUpdate;
  /** 极速高清转码参数。 */
  TEHDConfig?: TEHDConfigForUpdate;
  /** 音视频增强参数。 */
  EnhanceConfig?: EnhanceConfig;
}

declare interface ModifyTranscodeTemplateResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWatermarkTemplateRequest {
  /** 水印模板唯一标识。 */
  Definition: number;
  /** 水印模板名称，长度限制：64 个字符。 */
  Name?: string;
  /** 模板描述信息，长度限制：256 个字符。 */
  Comment?: string;
  /** 原点位置，可选值：TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。 */
  CoordinateOrigin?: string;
  /** 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。 */
  XPos?: string;
  /** 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。 */
  YPos?: string;
  /** 图片水印模板，该字段仅对图片水印模板有效。 */
  ImageTemplate?: ImageWatermarkInputForUpdate;
  /** 文字水印模板，该字段仅对文字水印模板有效。 */
  TextTemplate?: TextWatermarkTemplateInputForUpdate;
  /** SVG水印模板，当 Type 为 svg，该字段必填。当 Type 为 image 或 text，该字段无效。 */
  SvgTemplate?: SvgWatermarkInputForUpdate;
}

declare interface ModifyWatermarkTemplateResponse {
  /** 图片水印地址，仅当 ImageTemplate.ImageContent 非空，该字段有效。 */
  ImageUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ModifyWordSampleRequest {
  /** 关键词，长度限制：128 个字符。 */
  Keyword: string;
  /** 关键词应用场景，可选值：1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；2. Recognition.Asr：通过音频识别技术，进行内容识别；3. Review.Ocr：通过光学字符识别技术，进行不适宜的内容识别；4. Review.Asr：通过音频识别技术，进行不适宜的音频识别；可合并简写为：5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；6. Review：通过光学字符识别技术、音频识别技术，进行不适宜的内容识别，等价于 3+4；7. All：包含以上全部，等价于 1+2+3+4。 */
  Usages?: string[];
  /** 标签操作信息。 */
  TagOperationInfo?: AiSampleTagOperation;
}

declare interface ModifyWordSampleResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ParseLiveStreamProcessNotificationRequest {
  /** 从 CMQ 获取到的直播流事件通知内容。 */
  Content: string;
}

declare interface ParseLiveStreamProcessNotificationResponse {
  /** 直播流处理结果类型，包含：AiReviewResult：内容审核结果；AiRecognitionResult：内容识别结果；LiveRecordResult：直播录制结果；AiQualityControlResult：媒体质检结果；AiAnalysisResult：内容分析结果；AiSmartSubtitleResult：智能字幕结果；ProcessEof：直播流处理结束。 */
  NotificationType?: string;
  /** 视频处理任务 ID。 */
  TaskId?: string;
  /** 直播流处理错误信息，当 NotificationType 为 ProcessEof 时有效。 */
  ProcessEofInfo?: LiveStreamProcessErrorInfo | null;
  /** 内容审核结果，当 NotificationType 为 AiReviewResult 时有效。 */
  AiReviewResultInfo?: LiveStreamAiReviewResultInfo | null;
  /** 内容识别结果，当 NotificationType 为 AiRecognitionResult 时有效。 */
  AiRecognitionResultInfo?: LiveStreamAiRecognitionResultInfo | null;
  /** 内容分析结果，当 NotificationType 为 AiAnalysisResult 时有效。 */
  AiAnalysisResultInfo?: LiveStreamAiAnalysisResultInfo | null;
  /** 媒体质检结果，当 NotificationType 为 AiQualityControlResult 时有效。 */
  AiQualityControlResultInfo?: LiveStreamAiQualityControlResultInfo | null;
  /** 直播录制结果，当 NotificationType 为 LiveRecordResult 时有效。 */
  LiveRecordResultInfo?: LiveStreamRecordResultInfo | null;
  /** 智能字幕结果，当 NotificationType 为 AiSmartSubtitleResult 时有效。 */
  AiSmartSubtitleResultInfo?: LiveStreamAiSmartSubtitleResultInfo;
  /** 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。 */
  SessionContext?: string;
  /** - 过期时间，事件通知签名过期 UNIX 时间戳。 - 来自媒体处理的消息通知默认过期时间是10分钟，如果一条消息通知中的 Timestamp 值所指定的时间已经过期，则可以判定这条通知无效，进而可以防止网络重放攻击。 - Timestamp 的格式为十进制 UNIX 时间戳，即从1970年01月01日（UTC/GMT 的午夜）开始所经过的秒数。 */
  Timestamp?: number;
  /** 事件通知安全签名 Sign = MD5（Timestamp + NotifyKey）。说明：媒体处理把Timestamp 和 TaskNotifyConfig 里面的NotifyKey 进行字符串拼接后通过 MD5 计算得出 Sign 值，并将其放在通知消息里，您的后台服务器在收到通知消息后可以根据同样的算法确认 Sign 是否正确，进而确认消息是否确实来自媒体处理后台。 */
  Sign?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ParseNotificationRequest {
  /** 从 CMQ 获取到的事件通知内容。 */
  Content: string;
}

declare interface ParseNotificationResponse {
  /** 支持事件类型，目前取值有：WorkflowTask：视频工作流处理任务。EditMediaTask：视频编辑任务。ScheduleTask：编排任务。 */
  EventType?: string;
  /** 视频处理任务信息，仅当 EventType 为 WorkflowTask，该字段有值。 */
  WorkflowTaskEvent?: WorkflowTask | null;
  /** 视频编辑任务信息，仅当 EventType 为 EditMediaTask，该字段有值。 */
  EditMediaTaskEvent?: EditMediaTask | null;
  /** 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。 */
  SessionContext?: string;
  /** 编排任务信息，仅当 EventType 为 ScheduleTask，该字段有值。 */
  ScheduleTaskEvent?: ScheduleTask | null;
  /** - 过期时间，事件通知签名过期 UNIX 时间戳。- 来自媒体处理的消息通知默认过期时间是10分钟，如果一条消息通知中的 Timestamp 值所指定的时间已经过期，则可以判定这条通知无效，进而可以防止网络重放攻击。- Timestamp 的格式为十进制 UNIX 时间戳，即从1970年01月01日（UTC/GMT 的午夜）开始所经过的秒数。 */
  Timestamp?: number;
  /** 事件通知安全签名 Sign = MD5（Timestamp + NotifyKey）。说明：媒体处理把Timestamp 和 TaskNotifyConfig 里面的NotifyKey 进行字符串拼接后通过 MD5 计算得出 Sign 值，并将其放在通知消息里，您的后台服务器在收到通知消息后可以根据同样的算法确认 Sign 是否正确，进而确认消息是否确实来自媒体处理后台。 */
  Sign?: string;
  /** 批量处理任务信息，仅当 EventType 为 BatchTask，该字段有值。 */
  BatchTaskEvent?: BatchSubTaskResult | null;
  /** 数字水印提取任务信息，仅当 EventType 为 ExtractBlindWatermark，该字段有值。 */
  ExtractBlindWatermarkTask?: ExtractBlindWatermarkTask | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ProcessImageRequest {
  /** 图片处理的文件输入信息。 */
  InputInfo?: MediaInputInfo;
  /** 图片处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 图片处理生成的文件输出的路径。如果不填表示与 InputInfo 中文件所在的目录一致。如果是目录，如/image/201907/，表示继承原文件名输出到该目录。 */
  OutputDir?: string;
  /** 输出路径，可以为相对路径或者绝对路径。若需定义输出路径，路径需以.{format}结尾。变量名请参考 文件名变量说明。相对路径示例：文件名_{变量名}.{format}文件名.{format}绝对路径示例：/自定义路径/文件名_{变量名}.{format}如果不填，则默认为相对路径：{inputName}.{format}。 */
  OutputPath?: string;
  /** 图片处理模板唯一标识。图片模板功能内测中，如需使用请提交工单申请。 */
  Definition?: number;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
  /** 图片处理参数。 */
  ImageTask?: ImageTaskInput;
  /** 图片处理编排场景 ID。30000：文字水印擦除30010：图片扩展30100：换装场景30030：印花提取30040：图片修复 */
  ScheduleId?: number;
  /** 图片处理附加参数。 */
  AddOnParameter?: AddOnParameter;
  /** 任务的事件通知信息，不填代表不获取事件通知。当前仅支持 URL 形式回调。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 图片处理拓展参数。 */
  StdExtInfo?: string;
}

declare interface ProcessImageResponse {
  /** 任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ProcessLiveStreamRequest {
  /** 直播流 URL（必须是直播流地址，支持 rtmp，hls 和 flv, trtc,webrtc,srt等）。trtc地址如下： trtc://trtc.rtc.qq.com/mps/<roomid>?sdkappid=<sdkappid>&amp;userid=<userid>&amp;usersig=<usersig><roomid> 为trtc的房间号id<sdkappid> 为trtc的sdk app id<userid> 为服务进入房间的用户id,可以区分谁是机器人<usersig> 为trtc 用户的签名webrtc 支持LEB的直播流，地址获取请参考srt支持地址请参考 */
  Url: string;
  /** 任务的事件通知信息，用于指定直播流处理的结果。 */
  TaskNotifyConfig: LiveStreamTaskNotifyConfig;
  /** 直播流处理输出文件的目标存储。如处理有文件输出，该参数为必填项。 */
  OutputStorage?: TaskOutputStorage;
  /** 直播流处理生成的文件输出的目标目录，如/movie/201909/，如果不填为 / 目录。 */
  OutputDir?: string;
  /** 视频内容审核类型任务参数。 */
  AiContentReviewTask?: AiContentReviewTaskInput;
  /** 视频内容识别类型任务参数。 */
  AiRecognitionTask?: AiRecognitionTaskInput;
  /** 视频内容分析类型任务参数。 */
  AiAnalysisTask?: AiAnalysisTaskInput;
  /** 媒体质检类型任务参数。 */
  AiQualityControlTask?: AiQualityControlTaskInput;
  /** 智能字幕任务参数。 */
  SmartSubtitlesTask?: LiveSmartSubtitlesTaskInput;
  /** 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
  /** 直播编排ID。注意1：对于OutputStorage、OutputDir参数：当服务编排中子任务节点配置了OutputStorage、OutputDir时，该子任务节点中配置的输出作为子任务的输出。当服务编排中子任务节点没有配置OutputStorage、OutputDir时，若对直播流发起处理（ProcessLiveStream）有输出，将覆盖原有编排的默认输出。注意2：对于TaskNotifyConfig参数，若创建任务接口（ProcessLiveStream）有设置，将覆盖原有编排的默认回调。 */
  ScheduleId?: number;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
}

declare interface ProcessLiveStreamResponse {
  /** 任务 ID */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ProcessMediaRequest {
  /** 媒体处理的文件输入信息。 */
  InputInfo: MediaInputInfo;
  /** 媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。注意：当InputInfo.Type为URL时，该参数是必填项 */
  OutputStorage?: TaskOutputStorage;
  /** 媒体处理生成的文件输出的目标目录，必选以 / 开头和结尾，如/movie/201907/。如果不填，表示与 InputInfo 中文件所在的目录一致。 */
  OutputDir?: string;
  /** 编排ID。注意1：对于OutputStorage、OutputDir参数：当服务编排中子任务节点配置了OutputStorage、OutputDir时，该子任务节点中配置的输出作为子任务的输出。当服务编排中子任务节点没有配置OutputStorage、OutputDir时，若创建任务接口（ProcessMedia）有指定输出，将覆盖原有编排的默认输出。即输出设置的优先级：编排子任务节点 > 任务接口指定 > 对应编排内的配置 注意2：对于TaskNotifyConfig参数，若创建任务接口（ProcessMedia）有设置，将覆盖原有编排的默认回调。注意3：编排的 Trigger 只是用来自动化触发场景，在手动发起的请求中已经配置的 Trigger 无意义。 */
  ScheduleId?: number;
  /** 媒体处理类型任务参数。 */
  MediaProcessTask?: MediaProcessTaskInput;
  /** 视频内容审核类型任务参数。 */
  AiContentReviewTask?: AiContentReviewTaskInput;
  /** 视频内容分析类型任务参数。 */
  AiAnalysisTask?: AiAnalysisTaskInput;
  /** 视频内容识别类型任务参数。 */
  AiRecognitionTask?: AiRecognitionTaskInput;
  /** 媒体质检类型任务参数。 */
  AiQualityControlTask?: AiQualityControlTaskInput;
  /** 智能字幕 */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput;
  /** 智能擦除类型任务参数 */
  SmartEraseTask?: SmartEraseTaskInput;
  /** AI配音类型任务参数 */
  AIDubbingTask?: AIDubbingTaskInput;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 任务流的优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。 */
  TasksPriority?: number;
  /** 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不传该参数或者参数为空字符串则本次请求不做去重操作。 */
  SessionId?: string;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
  /** 任务类型，默认Online Online：实时任务 Offline：闲时任务，不保证实效性，默认3天内处理完 */
  TaskType?: string;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
  /** 媒体编排任务组注意：填写此参数ScheduleId字段将失效，Activities优先级大于ScheduleId */
  Activities?: Activity[];
  /** 是否跳过元信息获取，可选值：0：表示不跳过1：表示跳过默认值：0 */
  SkipMateData?: number;
}

declare interface ProcessMediaResponse {
  /** 任务 ID。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryHunyuan3DTaskRequest {
  /** 任务 ID（SubmitHunyuan3DTask 返回的 TaskId）。必填；为空时返回 ResourceNotFound.TaskId。 */
  TaskId?: string;
}

declare interface QueryHunyuan3DTaskResponse {
  /** 任务状态枚举值：WAIT： 已排队，等待执行RUN： 正在执行DONE： 已成功完成，ResultFile3Ds 有值FAIL： 已失败，ErrorCode / ErrorMessage 有值 */
  Status?: string;
  /** 任务进度百分比，范围 0 至 100。WAIT 排队阶段可能不返回；RUN 为当前进度；DONE 固定为 100；FAIL 时可能为 0。 */
  Progress?: number;
  /** 仅 Status=FAIL 时有值，字符串错误码（如 InternalError.ModelInference）。任务执行失败使用平铺 ErrorCode / ErrorMessage，不使用 Response.Error。 */
  ErrorCode?: string;
  /** 仅 Status=FAIL 时有值，详细失败文案。 */
  ErrorMessage?: string;
  /** 仅 Status=DONE 时有值，产物文件列表。可能包含 GLB、OBJ、OBJ_ZIP；Submit 指定 ResultFormat=FBX 时额外包含 FBX；纯几何模型通常只返回 GLB。传了 StoreCosParam 时 URL 会改写为转存后的 COS URL。 */
  ResultFile3Ds?: File3D[];
  /** 任务 ID（与 SubmitHunyuan3DTask 返回的 TaskId 一致）。 */
  TaskId?: string;
  /** 任务类型枚举值：text_to_3d： 文生3Dimage_to_3d： 图生3Dmultiview_to_3d： 多视图生3Dmesh_to_texture： 网格生纹理mesh_to_geometry： 网格生几何按 Submit 输入推导，优先级 MeshUrl > MultiViewImages > ImageUrl > Prompt：MeshUrl 对应 mesh_to_texture / mesh_to_geometry，MultiViewImages 对应 multiview_to_3d，ImageUrl 对应 image_to_3d，Prompt 对应 text_to_3d。 */
  TaskType?: string;
  /** 文生场景下输入的 Prompt；非文生场景不返回。 */
  Prompt?: string;
  /** 单图场景下输入的图片 URL（ImageUrl）；非单图场景不返回。 */
  RefImage?: string;
  /** 多视角场景下输入的图片列表（结构同 Submit 的 MultiViewImages）；非多视角场景不返回。 */
  MultiViewImages?: ViewImage[];
  /** 任务创建时间，UTC RFC3339 格式（如 2026-09-15T03:56:40Z）。 */
  CreateTime?: string;
  /** 任务更新时间，UTC RFC3339 格式（如 2026-09-15T04:00:14Z）。 */
  UpdateTime?: string;
  /** 提交任务的目标面数回显；未传时按 500000 回显。 */
  FaceCount?: number;
  /** 实际生效的生成类型（未传时为 Normal；传了 MeshUrl 时强制为 Texture）。枚举值：Normal： 生成完整 3D 资产（几何 + 纹理）Geometry： 只生成几何体（无纹理，输出速度更快）Texture： 只生成纹理（需要传 MeshUrl） */
  GenerateType?: string;
  /** 仅任务处于本地排队且尚未下发时返回；数值越小越靠前，0 表示队首、即将被调度。未返回表示任务已下发或位置未知（可稍后重试查询）。 */
  QueuePosition?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryProjectRequest {
  /** 项目id */
  ProjectId?: string;
  /** 项目名称 */
  ProjectName?: string;
  /** 页码，从 1 开始，默认 1 */
  Page?: number;
  /** 每页数量，默认 20 */
  PageSize?: number;
}

declare interface QueryProjectResponse {
  /** 符合条件的总数量 */
  Total?: number;
  /** 项目数据 */
  Data?: Project[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeAudioRequest {
  /** base64编码的音频数据 */
  AudioData: string;
  /** 识别目标语言，为空默认 auto 自动识别语种。注：如果自动识别语种识别效果不佳，可以指定语种提高准确率当前支持语言：auto: 自动识别zh: 简体中文en: 英语ja: 日语ko: 韩语vi: 越南语ms: 马来语id: 印度尼西亚语fil: 菲律宾语th: 泰语pt: 葡萄牙语tr: 土耳其语ar: 阿拉伯语es: 西班牙语hi: 印地语fr: 法语de: 德语it: 意大利语yue: 粤语ru: 俄语af: 南非荷兰语sq: 阿尔巴尼亚语am: 阿姆哈拉语hy: 亚美尼亚语az: 阿塞拜疆语eu: 巴斯克语bn: 孟加拉语bs: 波斯尼亚语bg: 保加利亚语my: 缅甸语ca: 加泰罗尼亚语hr: 克罗地亚语cs: 捷克语da: 丹麦语nl: 荷兰语et: 爱沙尼亚语fi: 芬兰语gl: 加利西亚语ka: 格鲁吉亚语el: 希腊语gu: 古吉拉特语iw: 希伯来语hu: 匈牙利语is: 冰岛语jv: 爪哇语kn: 卡纳达语kk: 哈萨克语km: 高棉语rw: 卢旺达语lo: 老挝语lv: 拉脱维亚语lt: 立陶宛语mk: 马其顿语ml: 马拉雅拉姆语mr: 马拉地语mn: 蒙古语ne: 尼泊尔语no: 博克马尔挪威语fa: 波斯语pl: 波兰语ro: 罗马尼亚语sr: 塞尔维亚语si: 僧伽罗语sk: 斯洛伐克语sl: 斯洛文尼亚语st: 南索托语su: 巽他语sw: 斯瓦希里语sv: 瑞典语ta: 泰米尔语te: 泰卢固语ts: 聪加语uk: 乌克兰语ur: 乌尔都语uz: 乌兹别克语ve: 文达语xh: 科萨语zu: 祖鲁语 */
  Source?: string;
  /** 音频数据格式，默认为 pcm支持的格式：pcm (16000 采样率的单声道 16 位采样 pcm 数据)ogg-opus (16000 / 24000 / 48000 采样率的单声道 opus 编码的 ogg 数据) */
  AudioFormat?: string;
  /** 音频的采样率支持的采样率：pcm 16000ogg-opus 16000 / 24000 / 48000 */
  SampleRate?: number;
  /** 扩展参数，默认不填，特殊需求使用 */
  UserExtPara?: string;
}

declare interface RecognizeAudioResponse {
  /** 整段音频的识别结果 */
  Text?: string;
  /** 音频长度，单位秒 */
  AudioLength?: number;
  /** 分句的识别结果 */
  Sentence?: RecognizeAudioSentence[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeMediaForZhiXueRequest {
  /** 输入媒体文件存储信息。 */
  InputInfo: MediaInputInfo;
  /** 表情识别参数配置。默认开启。 */
  ExpressionConfig?: ExpressionConfigInfo;
  /** 动作识别参数配置。默认开启。 */
  ActionConfig?: ActionConfigInfo;
}

declare interface RecognizeMediaForZhiXueResponse {
  /** 任务 ID，可以通过该 ID 查询任务状态和结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResetWorkflowRequest {
  /** 工作流 ID。 */
  WorkflowId: number;
  /** 工作流名称，最多128字符。同一个用户该名称唯一。 */
  WorkflowName: string;
  /** 工作流绑定的触发规则，当上传视频命中该规则到该对象时即触发工作流。 */
  Trigger: WorkflowTrigger;
  /** 视频处理的文件输出配置。不填则继承 Trigger 中的存储位置。 */
  OutputStorage?: TaskOutputStorage;
  /** 视频处理生成的文件输出的目标目录，必须以 / 开头和结尾，如/movie/201907/。如果不填，表示与触发文件所在的目录一致，即{inputDir}。 */
  OutputDir?: string;
  /** 视频处理类型任务参数。 */
  MediaProcessTask?: MediaProcessTaskInput;
  /** 视频内容审核类型任务参数。 */
  AiContentReviewTask?: AiContentReviewTaskInput;
  /** 视频内容分析类型任务参数。 */
  AiAnalysisTask?: AiAnalysisTaskInput;
  /** 视频内容识别类型任务参数。 */
  AiRecognitionTask?: AiRecognitionTaskInput;
  /** 工作流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。 */
  TaskPriority?: number;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
}

declare interface ResetWorkflowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartStreamLinkFlowRequest {
  /** 流Id。 */
  FlowId: string;
}

declare interface StartStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StartStreamPackageLinearAssemblyChannelRequest {
  /** Channel ID。 */
  Id: string;
}

declare interface StartStreamPackageLinearAssemblyChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopStreamLinkFlowRequest {
  /** 流Id。 */
  FlowId: string;
}

declare interface StopStreamLinkFlowResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface StopStreamPackageLinearAssemblyChannelRequest {
  /** Channel ID。 */
  Id: string;
}

declare interface StopStreamPackageLinearAssemblyChannelResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitHunyuan3DTaskRequest {
  /** 指定模型版本号，决定按意图路由到的下游模型。未传时默认 3.1。枚举值：3.1： 混元 v3.1 系列（兼容旧请求）3.6： 混元 v3.6 旗舰版，支持 1000 至 2000000 面，纹理支持 2k/4k/8k（默认 4k）3.6-flash： 混元 v3.6 极速版，支持 1000 至 2000000 面，纹理支持 2k/4k（默认 2k），生成速度约为旗舰版 1/3兼容带 v 前缀的写法（如 v3.6-flash）。 */
  ModelVersion?: string;
  /** 文生 3D 的提示词。输入维度为 Prompt 时必填，适用于 text2gen（GenerateType 为 Normal 或未传）与 text2geometry（GenerateType=Geometry）场景；建议单次聚焦单一主体。 */
  Prompt?: string;
  /** 图生 3D 的参考图片 URL（http/https）。适用于 image2gen / image2geometry，以及配合 MeshUrl 的 image2texture（图生纹理）。支持 jpeg / jpg / png / webp，要求分辨率大于 128x128、大小小于 10MB。不支持 Base64；与 Prompt 同时传入时按 ImageUrl 处理，与 MultiViewImages 同时传入时以 MultiViewImages 为准。 */
  ImageUrl?: string;
  /** 多视角图生 3D 的视角图片数组。适用于 views2gen / views2geometry / views2texture。数量要求 2 至 8 张，必须包含 front 视角，且除 front 外至少提供 1 个其他视角；同一 ViewType 不允许重复；每项必须提供 ViewImageUrl。图片要求同 ImageUrl：jpeg / jpg / png / webp，分辨率大于 128x128，大小小于 10MB。与 ImageUrl 同时传入时以 MultiViewImages 为准。 */
  MultiViewImages?: ViewImage[];
  /** 生成类型，默认 Normal。与输入维度组合路由到下游模型：Normal： 生成完整 3D 资产（几何 + 纹理）；Prompt 对应 text2gen，ImageUrl 对应 image2gen，MultiViewImages 对应 views2genGeometry： 只生成几何体（无纹理）；Prompt 对应 text2geometry，ImageUrl 对应 image2geometry，MultiViewImages 对应 views2geometryTexture： 只生成纹理，需同时提供 MeshUrl；ImageUrl 对应 image2texture，MultiViewImages 对应 views2texture传了 MeshUrl 时最终生效值强制为 Texture。网关仅校验该字段枚举，传入 Normal / Geometry / Texture 之外的值返回 InvalidParameter.InvalidGenerateType。 */
  GenerateType?: string;
  /** 已有 3D 模型的 URL，仅支持 .glb / .obj 后缀；其他后缀不会下发。传了 MeshUrl 后最终生效 GenerateType 强制为 Texture，并需同时提供 ImageUrl（路由到 image2texture）或 MultiViewImages（路由到 views2texture）。 */
  MeshUrl?: string;
  /** 是否输出 PBR 材质（基于物理的渲染）。默认 false。适用于 Normal（gen）与 Texture 场景；Geometry 场景不涉及纹理。 */
  EnablePBR?: boolean;
  /** 生成的目标面数（建议值）。仅 Normal / Geometry 场景生效，Texture 场景忽略。配合 FaceStrictMode=true 可按目标面数强制生成。取值范围与默认值随 ModelVersion 不同：3.1： 取值范围 [3000, 1500000]，默认 5000003.6 / 3.6-flash： 取值范围 [1000, 2000000]，默认 2000000Query 回显该字段时，未传按 500000 回显。 */
  FaceCount?: number;
  /** 是否保留已有模型的 UV 展开。默认 false。仅 Texture 场景（配合 MeshUrl，image2texture / views2texture）支持。 */
  KeepUV?: boolean;
  /** 除默认返回的 OBJ / GLB 外附加输出的格式。当前仅支持 FBX（映射下游 enable_fbx_url=true），其他值不会下发。仅 Normal（gen）模型支持；Geometry / Texture 场景不生效。 */
  ResultFormat?: string;
  /** 随机种子，取值范围 [1, 4294967295]；传 0 或不传时随机。适用于 Normal / Geometry 场景；Texture 场景不生效。 */
  Seed?: number;
  /** 文生 3D 的纹理风格，默认空串（不带风格）。可选值：qinghuaci、china_style、sculpture、cartoon、cyberpunk。仅文生场景（text2gen / text2geometry）生效。 */
  Style?: string;
  /** 是否按 FaceCount 强制生成面数：true 严格按目标面数生成，false 由模型按几何误差调整面数。默认 false。适用于 3.6 / 3.6-flash 的 Normal（gen）与 Geometry 场景；3.1 与 Texture 场景不生效。 */
  FaceStrictMode?: boolean;
  /** 纹理贴图偏好：true 优先减少接缝，false 优先保留细节。默认 false。适用于 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景；Geometry 场景不生效。 */
  SeamLess?: boolean;
  /** 纹理贴图分辨率。可选值：2k、4k、8k。3.6： 支持 2k / 4k / 8k，默认 4k3.6-flash： 支持 2k / 4k，默认 2k（不支持 8k）仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。 */
  TexRes?: string;
  /** 纹理贴图格式。可选值：png、jpeg、jpg、webp。默认 jpeg。仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。 */
  TexFmt?: string;
  /** 是否将输入图中的光照效果烘焙到贴图：true 保留原图光影，false 去除光照生成固有色贴图。默认 false。仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。 */
  BakeLighting?: boolean;
  /** AO（环境光遮蔽）强度，取值范围 [0, 1]，默认 0。支持范围：3.6 为 views2gen（Normal）与 views2texture；3.6-flash 为 text2gen / image2gen / views2gen（Normal）与 image2texture / views2texture。Geometry 及其他模型不生效。 */
  AoStrength?: number;
  /** 是否额外输出 RMA 贴图。默认 false。仅 3.6 / 3.6-flash 的 image2texture / views2texture 支持；其他模型不生效。 */
  AddRma?: boolean;
  /** 业务自定义水印内容，生成在图片右下角。去除换行与空格后最多 16 个字符。支持 3.6 / 3.6-flash 的 gen（Normal）、text2geometry 及 image2texture / views2texture；image2geometry / views2geometry 不支持。 */
  Footnote?: string;
  /** 客户自有 COS 存储桶转存参数。传入后 Query 返回的模型文件与预览图 URL 会转存到指定桶并改写为桶内 URL；不传则使用服务端默认桶转存。需提前创建并授权对应角色。 */
  StoreCosParam?: AigcStoreCosParam;
}

declare interface SubmitHunyuan3DTaskResponse {
  /** 任务 ID，用于调用 QueryHunyuan3DTask 查询任务结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SyncDubbingRequest {
  /** 合成文本，语音合成时必填，文本长度不超过2000字符 */
  Text?: string;
  /** 文本语言，不填默认中文。当前支持语言：zh 中文 (Chinese)en 英语 (English)ja 日语 (Japanese)de 德语 (German)fr 法语 (French)ko 韩语 (Korean)ru 俄语 (Russian)uk 乌克兰语 (Ukrainian)pt 葡萄牙语 (Portuguese)it 意大利语 (Italian)es 西班牙语 (Spanish)id 印度尼西亚语 (Indonesian)nl 荷兰语 (Dutch)tr 土耳其语 (Turkish)fil 菲律宾语 (Filipino)ms 马来语 (Malay)el 希腊语 (Greek)fi 芬兰语 (Finnish)hr 克罗地亚语 (Croatian)sk 斯洛伐克语 (Slovak)pl 波兰语 (Polish)sv 瑞典语 (Swedish)hi 印地语 (Hindi)bg 保加利亚语 (Bulgarian)ro 罗马尼亚语 (Romanian)ar 阿拉伯语 (Arabic)cs 捷克语 (Czech)da 丹麦语 (Danish)ta 泰米尔语 (Tamil)hun 匈牙利语（Hungarian）vi 越南语（Vietnamese）no 挪威语（Norwegian）yue 粤语（Cantonese）th 泰语（Thai）he 希伯来语（Hebrew）ca 加泰罗尼亚语（Catalan）nn 尼诺斯克语（Nynorsk）af 阿非利卡语（Afrikaans）fa 波斯语（Persian）sl 斯洛文尼亚语（Slovenian） */
  TextLang?: string;
  /** 音色Id，指定音色合成时填写，支持系统音色和克隆音色。 */
  VoiceId?: string;
  /** 克隆音频base64编码。 */
  AudioData?: string;
  /** 克隆音频Url，AudioData为空时有效 */
  AudioUrl?: string;
  /** 克隆音频语言，默认中文。当前支持语言同TextLang */
  AudioLang?: string;
  /** 音色属性 */
  VoiceProfile?: VoiceProfile;
  /** 输出相关参数可以指定输出形式等。默认输出音频base64。 */
  Output?: SyncDubbingOutputOption;
  /** 资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。 */
  ResourceId?: string;
  /** 扩展参数，json字符串synExt Object 语音合成扩展参数 duration Float 合成音频时长（单位秒），默认不控制时长。示例：5.2 sampleRate Integer 合成音频采样率，默认16000，支持[8000,16000,22050,24000,32000,44100] pitch Integer 音调，默认0原音色输出，取值[-12, 12]cloneExt Object 音色克隆扩展参数 timeRanges Float[][] 指定克隆音频时间范围（单位秒），默认取音频前20s。示例：[[5.2, 10], [45, 59.8]] */
  ExtParam?: string;
}

declare interface SyncDubbingResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 合成音频的base64编码，wav格式。 */
  AudioData?: string | null;
  /** 合成音频url，有效期24小时 */
  AudioUrl?: string;
  /** 克隆的音色Id。 */
  VoiceId?: string | null;
  /** 扩展信息，json字符串duration: 结果音频时长，单位秒 */
  ExtInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TextToSpeechAsyncRequest {
  /** 语音合成文本 */
  Text: string;
  /** 音色ID */
  VoiceId: string;
  /** 文本语言，不填时默认自动探测 */
  TextLang?: string;
  /** 扩展参数，json字符串synExt Object 语音合成扩展参数 duration Float 合成音频时长，单位秒，示例：5.2 sampleRate Integer 合成音频采样率，默认16000，支持[8000,16000,22050,32000,44100] pitch Integer 音调，默认0原音色输出，取值[-12, 12]transExt Object 翻译扩展参数 transInfo Object transDst String 目标语言，如en transRequirement String 翻译要求 */
  ExtParam?: string;
}

declare interface TextToSpeechAsyncResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 任务ID，使用该ID查询结果 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TextToSpeechRequest {
  /** 语音合成文本 */
  Text: string;
  /** 音色ID */
  VoiceId: string;
  /** 文本语言。不填默认自动识别当前支持语言：zh 中文 (Chinese)en 英语 (English)ja 日语 (Japanese)de 德语 (German)fr 法语 (French)ko 韩语 (Korean)ru 俄语 (Russian)uk 乌克兰语 (Ukrainian)pt 葡萄牙语 (Portuguese)it 意大利语 (Italian)es 西班牙语 (Spanish)id 印度尼西亚语 (Indonesian)nl 荷兰语 (Dutch)tr 土耳其语 (Turkish)fil 菲律宾语 (Filipino)ms 马来语 (Malay)el 希腊语 (Greek)fi 芬兰语 (Finnish)hr 克罗地亚语 (Croatian)sk 斯洛伐克语 (Slovak)pl 波兰语 (Polish)sv 瑞典语 (Swedish)hi 印地语 (Hindi)bg 保加利亚语 (Bulgarian)ro 罗马尼亚语 (Romanian)ar 阿拉伯语 (Arabic)cs 捷克语 (Czech)da 丹麦语 (Danish)ta 泰米尔语 (Tamil)hun 匈牙利语（Hungarian）vi 越南语（Vietnamese）no 挪威语（Norwegian）yue 粤语（Cantonese）th 泰语（Thai）he 希伯来语（Hebrew）ca 加泰罗尼亚语（Catalan）nn 尼诺斯克语（Nynorsk）af 阿非利卡语（Afrikaans）fa 波斯语（Persian）sl 斯洛文尼亚语（Slovenian） */
  TextLang?: string;
  /** 输出相关参数 */
  Output?: SyncDubbingOutputOption;
  /** 扩展参数，json字符串synExt Object 语音合成扩展参数 duration Float 合成音频时长（单位秒），默认不控制时长。示例：5.2 format String 输出音频格式，默认wav，支持wav、mp3 sampleRate Integer 合成音频采样率，默认16000，支持[8000,16000,22050,24000,32000,44100] */
  ExtParam?: string;
}

declare interface TextToSpeechResponse {
  /** 错误码，成功时返回0 */
  ErrorCode?: number;
  /** 错误信息，成功时返回success */
  Msg?: string;
  /** 合成音频的base64编码，默认wav格式 */
  AudioData?: string;
  /** 合成音频url，有效期24小时 */
  AudioUrl?: string;
  /** 扩展信息，json字符串 duration: 结果音频时长，单位秒 */
  ExtInfo?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TextTranslationRequest {
  /** 待翻译的文本，文本统一使用utf-8格式编码，非utf-8格式编码字符会翻译失败，请传入有效文本，html标记等非常规翻译文本可能会翻译失败。单次请求的文本长度需要低于2000字符。 */
  SourceText: string;
  /** 源语言，支持： "auto": "自动识别（识别为一种语言）", "ab": "阿布哈兹语", "ace": "亚齐语", "ach": "阿乔利语", "af": "南非荷兰语", "ak": "契维语（阿坎语）", "am": "Amharic", "ar": "阿拉伯语", "as": "阿萨姆语", "ay": "艾马拉语", "az": "阿塞拜疆语", "ba": "巴什基尔语", "ban": "巴厘语", "bbc": "巴塔克托巴语", "bem": "Bemba", "bew": "Betawi", "bg": "保加利亚语", "bho": "博杰普尔语", "bik": "Bikol", "bm": "班巴拉语", "bn": "孟加拉语", "br": "布列塔尼语", "bs": "波斯尼亚语", "btx": "巴塔克卡罗语", "bts": "巴塔克西马隆贡语", "bua": "布里亚特语", "ca": "加泰罗尼亚语", "ceb": "宿务语", "cgg": "Kiga", "chm": "草原马里语", "ckb": "库尔德语（索拉尼语）", "cnh": "哈卡钦语", "co": "科西嘉语", "crh": "克里米亚鞑靼语", "crs": "塞舌尔克里奥尔语", "cs": "捷克语", "cv": "楚瓦什语", "cy": "威尔士语", "da": "丹麦语", "de": "德语", "din": "Dinka", "doi": "多格来语", "dov": "敦贝语", "dv": "第维埃语", "dz": "宗卡语", "ee": "Ewe", "el": "希腊语", "en": "英语", "eo": "世界语", "es": "西班牙语", "et": "爱沙尼亚语", "eu": "巴斯克语", "fa": "波斯语", "ff": "富拉语", "fi": "芬兰语", "fil": "菲律宾语（塔加拉语）", "fj": "斐济语", "fr": "法语", "fr-CA": "法语（加拿大）", "fr-FR": "法语（法国）", "fy": "弗里斯兰语", "ga": "爱尔兰语", "gaa": "加 (Ga) 语", "gd": "苏格兰盖尔语", "gl": "加利西亚语", "gn": "瓜拉尼语", "gom": "贡根语", "gu": "古吉拉特语", "gv": "马恩岛语", "ha": "Hausa", "haw": "夏威夷语", "he": "希伯来语", "hi": "印地语", "hil": "希利盖农语", "hmn": "苗语", "hr": "克罗地亚语", "hrx": "洪斯吕克语", "ht": "海地克里奥尔语", "hu": "匈牙利语", "hy": "亚美尼亚语", "id": "印度尼西亚语", "ig": "Igbo", "ilo": "伊洛果语", "is": "冰岛语", "it": "意大利语", "iw": "希伯来语", "ja": "日语", "jv": "爪哇语", "jw": "爪哇语", "ka": "格鲁吉亚语", "kk": "哈萨克语", "km": "高棉语", "kn": "卡纳达语", "ko": "韩语", "kri": "Krio", "ku": "库尔德语（库尔曼吉语）", "ktu": "吉土巴语", "ky": "吉尔吉斯语", "la": "拉丁语", "lb": "卢森堡语", "lg": "干达语（卢干达语）", "li": "林堡语", "lij": "利古里亚语", "lmo": "伦巴第语", "ln": "林加拉语", "lo": "老挝语", "lt": "立陶宛语", "ltg": "拉特加莱语", "luo": "Luo", "lus": "米佐语", "lv": "拉脱维亚语", "mai": "迈蒂利语", "mak": "马卡萨", "mg": "马尔加什语", "mi": "毛利语", "min": "米南语", "mk": "马其顿语", "ml": "马拉雅拉姆语", "mn": "蒙古语", "mr": "马拉地语", "ms": "马来语", "mt": "马耳他语", "my": "缅甸语", "ne": "尼泊尔语", "new": "尼泊尔语（尼瓦尔语）", "nl": "荷兰语", "no": "挪威语", "nr": "恩德贝莱语（南部）", "nso": "北索托语（塞佩蒂语）", "nus": "努尔语", "ny": "齐切瓦语（尼扬贾语）", "oc": "奥克斯坦语", "om": "Oromo", "or": "奥里亚语（奥里亚）", "pa": "旁遮普语", "pag": "邦阿西楠语", "pam": "邦板牙语", "pap": "Papiamento", "pl": "波兰语", "ps": "Pashto", "pt": "葡萄牙语", "pt-BR": "葡萄牙语（巴西）", "pt-PT": "葡萄牙语（葡萄牙）", "qu": "克丘亚语", "ro": "罗马尼亚语", "rom": "罗姆语", "rn": "Rundi", "ru": "俄语", "rw": "卢旺达语", "sa": "梵语", "scn": "西西里语", "sd": "信德语", "sg": "Sango", "shn": "掸语", "si": "僧伽罗语", "sk": "斯洛伐克语", "sl": "斯洛文尼亚语", "sm": "萨摩亚语", "sn": "修纳语", "so": "索马里语", "sq": "阿尔巴尼亚语", "sr": "塞尔维亚语", "ss": "斯瓦特语", "st": "塞索托语", "su": "巽他语", "sv": "瑞典语", "sw": "斯瓦希里语", "szl": "西里西亚语", "ta": "泰米尔语", "te": "泰卢固语", "tet": "德顿语", "tg": "塔吉克语", "th": "泰语", "ti": "提格里尼亚语", "tk": "土库曼语", "tl": "菲律宾语（塔加拉语）", "tn": "茨瓦纳语", "tr": "土耳其语", "ts": "聪加语", "tt": "鞑靼语", "ug": "维吾尔语", "uk": "乌克兰语", "ur": "乌尔都语", "uz": "乌兹别克语", "vi": "越南语", "xh": "科萨语", "yi": "意第绪语", "yo": "约鲁巴语", "yua": "尤卡坦玛雅语", "yue": "粤语", "zh": "简体中文", "zh-TW": "中文（繁体）", "zu": "祖鲁语" */
  Source: string;
  /** 目标语言，支持： "ab": "阿布哈兹语", "ace": "亚齐语", "ach": "阿乔利语", "af": "南非荷兰语", "ak": "契维语（阿坎语）", "am": "Amharic", "ar": "阿拉伯语", "as": "阿萨姆语", "ay": "艾马拉语", "az": "阿塞拜疆语", "ba": "巴什基尔语", "ban": "巴厘语", "bbc": "巴塔克托巴语", "bem": "Bemba", "bew": "Betawi", "bg": "保加利亚语", "bho": "博杰普尔语", "bik": "Bikol", "bm": "班巴拉语", "bn": "孟加拉语", "br": "布列塔尼语", "bs": "波斯尼亚语", "btx": "巴塔克卡罗语", "bts": "巴塔克西马隆贡语", "bua": "布里亚特语", "ca": "加泰罗尼亚语", "ceb": "宿务语", "cgg": "Kiga", "chm": "草原马里语", "ckb": "库尔德语（索拉尼语）", "cnh": "哈卡钦语", "co": "科西嘉语", "crh": "克里米亚鞑靼语", "crs": "塞舌尔克里奥尔语", "cs": "捷克语", "cv": "楚瓦什语", "cy": "威尔士语", "da": "丹麦语", "de": "德语", "din": "Dinka", "doi": "多格来语", "dov": "敦贝语", "dv": "第维埃语", "dz": "宗卡语", "ee": "Ewe", "el": "希腊语", "en": "英语", "eo": "世界语", "es": "西班牙语", "et": "爱沙尼亚语", "eu": "巴斯克语", "fa": "波斯语", "ff": "富拉语", "fi": "芬兰语", "fil": "菲律宾语（塔加拉语）", "fj": "斐济语", "fr": "法语", "fr-CA": "法语（加拿大）", "fr-FR": "法语（法国）", "fy": "弗里斯兰语", "ga": "爱尔兰语", "gaa": "加 (Ga) 语", "gd": "苏格兰盖尔语", "gl": "加利西亚语", "gn": "瓜拉尼语", "gom": "贡根语", "gu": "古吉拉特语", "gv": "马恩岛语", "ha": "Hausa", "haw": "夏威夷语", "he": "希伯来语", "hi": "印地语", "hil": "希利盖农语", "hmn": "苗语", "hr": "克罗地亚语", "hrx": "洪斯吕克语", "ht": "海地克里奥尔语", "hu": "匈牙利语", "hy": "亚美尼亚语", "id": "印度尼西亚语", "ig": "Igbo", "ilo": "伊洛果语", "is": "冰岛语", "it": "意大利语", "iw": "希伯来语", "ja": "日语", "jv": "爪哇语", "jw": "爪哇语", "ka": "格鲁吉亚语", "kk": "哈萨克语", "km": "高棉语", "kn": "卡纳达语", "ko": "韩语", "kri": "Krio", "ku": "库尔德语（库尔曼吉语）", "ktu": "吉土巴语", "ky": "吉尔吉斯语", "la": "拉丁语", "lb": "卢森堡语", "lg": "干达语（卢干达语）", "li": "林堡语", "lij": "利古里亚语", "lmo": "伦巴第语", "ln": "林加拉语", "lo": "老挝语", "lt": "立陶宛语", "ltg": "拉特加莱语", "luo": "Luo", "lus": "米佐语", "lv": "拉脱维亚语", "mai": "迈蒂利语", "mak": "马卡萨", "mg": "马尔加什语", "mi": "毛利语", "min": "米南语", "mk": "马其顿语", "ml": "马拉雅拉姆语", "mn": "蒙古语", "mr": "马拉地语", "ms": "马来语", "mt": "马耳他语", "my": "缅甸语", "ne": "尼泊尔语", "new": "尼泊尔语（尼瓦尔语）", "nl": "荷兰语", "no": "挪威语", "nr": "恩德贝莱语（南部）", "nso": "北索托语（塞佩蒂语）", "nus": "努尔语", "ny": "齐切瓦语（尼扬贾语）", "oc": "奥克斯坦语", "om": "Oromo", "or": "奥里亚语（奥里亚）", "pa": "旁遮普语", "pag": "邦阿西楠语", "pam": "邦板牙语", "pap": "Papiamento", "pl": "波兰语", "ps": "Pashto", "pt": "葡萄牙语", "pt-BR": "葡萄牙语（巴西）", "pt-PT": "葡萄牙语（葡萄牙）", "qu": "克丘亚语", "ro": "罗马尼亚语", "rom": "罗姆语", "rn": "Rundi", "ru": "俄语", "rw": "卢旺达语", "sa": "梵语", "scn": "西西里语", "sd": "信德语", "sg": "Sango", "shn": "掸语", "si": "僧伽罗语", "sk": "斯洛伐克语", "sl": "斯洛文尼亚语", "sm": "萨摩亚语", "sn": "修纳语", "so": "索马里语", "sq": "阿尔巴尼亚语", "sr": "塞尔维亚语", "ss": "斯瓦特语", "st": "塞索托语", "su": "巽他语", "sv": "瑞典语", "sw": "斯瓦希里语", "szl": "西里西亚语", "ta": "泰米尔语", "te": "泰卢固语", "tet": "德顿语", "tg": "塔吉克语", "th": "泰语", "ti": "提格里尼亚语", "tk": "土库曼语", "tl": "菲律宾语（塔加拉语）", "tn": "茨瓦纳语", "tr": "土耳其语", "ts": "聪加语", "tt": "鞑靼语", "ug": "维吾尔语", "uk": "乌克兰语", "ur": "乌尔都语", "uz": "乌兹别克语", "vi": "越南语", "xh": "科萨语", "yi": "意第绪语", "yo": "约鲁巴语", "yua": "尤卡坦玛雅语", "yue": "粤语", "zh": "简体中文", "zh-TW": "中文（繁体）", "zu": "祖鲁语" */
  Target: string;
  /** 用户拓展参数 */
  UserExtPara?: string;
}

declare interface TextTranslationResponse {
  /** 翻译后的文本 */
  TargetText?: string;
  /** 源语言，详见入参Source */
  Source?: string;
  /** 目标语言，详见入参Target */
  Target?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateProjectRequest {
  /** 项目id */
  ProjectId: string;
  /** 项目名称 */
  ProjectName?: string;
  /** 项目术语表 */
  TermBase?: TermBase[];
  /** 项目描述 */
  Description?: string;
  /** 角色列表 */
  Speakers?: Speakers[];
}

declare interface UpdateProjectResponse {
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface UpdateVoiceRequest {
  /** 音色Id */
  VoiceId: string;
  /** 更新音色字段 */
  VoiceFields: VoiceUpdateFields;
  /** 扩展参数，json字符串 */
  ExtParam?: string;
}

declare interface UpdateVoiceResponse {
  /** 错误码，正确时返回0 */
  ErrorCode?: number;
  /** 错误信息，正确时返回success */
  Msg?: string;
  /** 更新后的音色信息 */
  Voice?: VoiceInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface WithdrawsWatermarkRequest {
  /** 输入媒体文件存储信息。 */
  InputInfo: MediaInputInfo;
  /** 任务的事件通知信息，不填代表不获取事件通知。 */
  TaskNotifyConfig?: TaskNotifyConfig;
  /** 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。 */
  SessionContext?: string;
}

declare interface WithdrawsWatermarkResponse {
  /** 任务 ID，可以通过该 ID 查询任务状态和结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Mps 媒体处理} */
declare interface Mps {
  (): Versions;
  /** 开通SSAI {@link ActivateSSAIRequest} {@link ActivateSSAIResponse} */
  ActivateSSAI(data?: ActivateSSAIRequest, config?: AxiosRequestConfig): AxiosPromise<ActivateSSAIResponse>;
  /** 创建媒体封装用户 {@link ActivateStreamPackageRequest} {@link ActivateStreamPackageResponse} */
  ActivateStreamPackage(data?: ActivateStreamPackageRequest, config?: AxiosRequestConfig): AxiosPromise<ActivateStreamPackageResponse>;
  /** 批量删除媒体传输流 {@link BatchDeleteStreamLinkFlowRequest} {@link BatchDeleteStreamLinkFlowResponse} */
  BatchDeleteStreamLinkFlow(data: BatchDeleteStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<BatchDeleteStreamLinkFlowResponse>;
  /** 批量输入发起媒体处理 {@link BatchProcessMediaRequest} {@link BatchProcessMediaResponse} */
  BatchProcessMedia(data: BatchProcessMediaRequest, config?: AxiosRequestConfig): AxiosPromise<BatchProcessMediaResponse>;
  /** 批量开启媒体传输流 {@link BatchStartStreamLinkFlowRequest} {@link BatchStartStreamLinkFlowResponse} */
  BatchStartStreamLinkFlow(data: BatchStartStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<BatchStartStreamLinkFlowResponse>;
  /** 批量停止媒体传输流 {@link BatchStopStreamLinkFlowRequest} {@link BatchStopStreamLinkFlowResponse} */
  BatchStopStreamLinkFlow(data: BatchStopStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<BatchStopStreamLinkFlowResponse>;
  /** 同步音色转换 {@link ChangeVoiceRequest} {@link ChangeVoiceResponse} */
  ChangeVoice(data?: ChangeVoiceRequest, config?: AxiosRequestConfig): AxiosPromise<ChangeVoiceResponse>;
  /** 爆款复刻 {@link CloneViralRequest} {@link CloneViralResponse} */
  CloneViral(data: CloneViralRequest, config?: AxiosRequestConfig): AxiosPromise<CloneViralResponse>;
  /** 音色克隆 {@link CloneVoiceRequest} {@link CloneVoiceResponse} */
  CloneVoice(data?: CloneVoiceRequest, config?: AxiosRequestConfig): AxiosPromise<CloneVoiceResponse>;
  /** 创建内容分析模板 {@link CreateAIAnalysisTemplateRequest} {@link CreateAIAnalysisTemplateResponse} */
  CreateAIAnalysisTemplate(data?: CreateAIAnalysisTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIAnalysisTemplateResponse>;
  /** 创建内容识别模板 {@link CreateAIRecognitionTemplateRequest} {@link CreateAIRecognitionTemplateResponse} */
  CreateAIRecognitionTemplate(data?: CreateAIRecognitionTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAIRecognitionTemplateResponse>;
  /** 创建转自适应码流模板 {@link CreateAdaptiveDynamicStreamingTemplateRequest} {@link CreateAdaptiveDynamicStreamingTemplateResponse} */
  CreateAdaptiveDynamicStreamingTemplate(data: CreateAdaptiveDynamicStreamingTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAdaptiveDynamicStreamingTemplateResponse>;
  /** 创建Agent录制任务 {@link CreateAgentRecordTaskRequest} {@link CreateAgentRecordTaskResponse} */
  CreateAgentRecordTask(data: CreateAgentRecordTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentRecordTaskResponse>;
  /** 创建Agent白模任务 {@link CreateAgentWhiteModelTaskRequest} {@link CreateAgentWhiteModelTaskResponse} */
  CreateAgentWhiteModelTask(data: CreateAgentWhiteModelTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAgentWhiteModelTaskResponse>;
  /** 创建AI漫剧任务 {@link CreateAiDramaTaskRequest} {@link CreateAiDramaTaskResponse} */
  CreateAiDramaTask(data: CreateAiDramaTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAiDramaTaskResponse>;
  /** 创建AI视频裂变任务 {@link CreateAiFissionTaskRequest} {@link CreateAiFissionTaskResponse} */
  CreateAiFissionTask(data: CreateAiFissionTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAiFissionTaskResponse>;
  /** 创建AIGC生音频任务 {@link CreateAigcAudioTaskRequest} {@link CreateAigcAudioTaskResponse} */
  CreateAigcAudioTask(data?: CreateAigcAudioTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAigcAudioTaskResponse>;
  /** 创建AIGC生图片任务 {@link CreateAigcImageTaskRequest} {@link CreateAigcImageTaskResponse} */
  CreateAigcImageTask(data?: CreateAigcImageTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAigcImageTaskResponse>;
  /** 创建AIGC生视频任务 {@link CreateAigcVideoTaskRequest} {@link CreateAigcVideoTaskResponse} */
  CreateAigcVideoTask(data?: CreateAigcVideoTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAigcVideoTaskResponse>;
  /** 创建转动图模板 {@link CreateAnimatedGraphicsTemplateRequest} {@link CreateAnimatedGraphicsTemplateResponse} */
  CreateAnimatedGraphicsTemplate(data: CreateAnimatedGraphicsTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAnimatedGraphicsTemplateResponse>;
  /** 创建智能字幕热词库 {@link CreateAsrHotwordsRequest} {@link CreateAsrHotwordsResponse} */
  CreateAsrHotwords(data: CreateAsrHotwordsRequest, config?: AxiosRequestConfig): AxiosPromise<CreateAsrHotwordsResponse>;
  /** 创建数字水印模板 {@link CreateBlindWatermarkTemplateRequest} {@link CreateBlindWatermarkTemplateResponse} */
  CreateBlindWatermarkTemplate(data: CreateBlindWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateBlindWatermarkTemplateResponse>;
  /** 创建内容审核模板 {@link CreateContentReviewTemplateRequest} {@link CreateContentReviewTemplateResponse} */
  CreateContentReviewTemplate(data?: CreateContentReviewTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateContentReviewTemplateResponse>;
  /** 创建AIGC文档生视频任务 {@link CreateDocToVideoTaskRequest} {@link CreateDocToVideoTaskResponse} */
  CreateDocToVideoTask(data: CreateDocToVideoTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateDocToVideoTaskResponse>;
  /** 创建雪碧图模板 {@link CreateImageSpriteTemplateRequest} {@link CreateImageSpriteTemplateResponse} */
  CreateImageSpriteTemplate(data: CreateImageSpriteTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateImageSpriteTemplateResponse>;
  /** 创建直播录制模板 {@link CreateLiveRecordTemplateRequest} {@link CreateLiveRecordTemplateResponse} */
  CreateLiveRecordTemplate(data?: CreateLiveRecordTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateLiveRecordTemplateResponse>;
  /** 创建媒体评测 {@link CreateMediaEvaluationRequest} {@link CreateMediaEvaluationResponse} */
  CreateMediaEvaluation(data: CreateMediaEvaluationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateMediaEvaluationResponse>;
  /** 创建多模态理解任务 {@link CreateModelChatTaskRequest} {@link CreateModelChatTaskResponse} */
  CreateModelChatTask(data: CreateModelChatTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateModelChatTaskResponse>;
  /** 创建素材样本 {@link CreatePersonSampleRequest} {@link CreatePersonSampleResponse} */
  CreatePersonSample(data: CreatePersonSampleRequest, config?: AxiosRequestConfig): AxiosPromise<CreatePersonSampleResponse>;
  /** 创建图片处理模板 {@link CreateProcessImageTemplateRequest} {@link CreateProcessImageTemplateResponse} */
  CreateProcessImageTemplate(data: CreateProcessImageTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProcessImageTemplateResponse>;
  /** 剧集项目创建 {@link CreateProjectRequest} {@link CreateProjectResponse} */
  CreateProject(data: CreateProjectRequest, config?: AxiosRequestConfig): AxiosPromise<CreateProjectResponse>;
  /** 创建媒体质检模板 {@link CreateQualityControlTemplateRequest} {@link CreateQualityControlTemplateResponse} */
  CreateQualityControlTemplate(data: CreateQualityControlTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateQualityControlTemplateResponse>;
  /** 创建采样截图模板 {@link CreateSampleSnapshotTemplateRequest} {@link CreateSampleSnapshotTemplateResponse} */
  CreateSampleSnapshotTemplate(data: CreateSampleSnapshotTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSampleSnapshotTemplateResponse>;
  /** 创建编排 {@link CreateScheduleRequest} {@link CreateScheduleResponse} */
  CreateSchedule(data: CreateScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<CreateScheduleResponse>;
  /** 创建智能擦除模板 {@link CreateSmartEraseTemplateRequest} {@link CreateSmartEraseTemplateResponse} */
  CreateSmartEraseTemplate(data: CreateSmartEraseTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSmartEraseTemplateResponse>;
  /** 创建智能字幕模板 {@link CreateSmartSubtitleTemplateRequest} {@link CreateSmartSubtitleTemplateResponse} */
  CreateSmartSubtitleTemplate(data: CreateSmartSubtitleTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSmartSubtitleTemplateResponse>;
  /** 创建指定时间点截图模板 {@link CreateSnapshotByTimeOffsetTemplateRequest} {@link CreateSnapshotByTimeOffsetTemplateResponse} */
  CreateSnapshotByTimeOffsetTemplate(data?: CreateSnapshotByTimeOffsetTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSnapshotByTimeOffsetTemplateResponse>;
  /** 创建媒体传输事件 {@link CreateStreamLinkEventRequest} {@link CreateStreamLinkEventResponse} */
  CreateStreamLinkEvent(data: CreateStreamLinkEventRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamLinkEventResponse>;
  /** 创建媒体传输流 {@link CreateStreamLinkFlowRequest} {@link CreateStreamLinkFlowResponse} */
  CreateStreamLinkFlow(data: CreateStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamLinkFlowResponse>;
  /** 创建媒体传输输入 {@link CreateStreamLinkInputRequest} {@link CreateStreamLinkInputResponse} */
  CreateStreamLinkInput(data: CreateStreamLinkInputRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamLinkInputResponse>;
  /** 创建媒体传输的输出信息 {@link CreateStreamLinkOutputInfoRequest} {@link CreateStreamLinkOutputInfoResponse} */
  CreateStreamLinkOutputInfo(data: CreateStreamLinkOutputInfoRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamLinkOutputInfoResponse>;
  /** 创建安全组 {@link CreateStreamLinkSecurityGroupRequest} {@link CreateStreamLinkSecurityGroupResponse} */
  CreateStreamLinkSecurityGroup(data: CreateStreamLinkSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamLinkSecurityGroupResponse>;
  /** 创建线性组装频道 {@link CreateStreamPackageLinearAssemblyChannelRequest} {@link CreateStreamPackageLinearAssemblyChannelResponse} */
  CreateStreamPackageLinearAssemblyChannel(data: CreateStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamPackageLinearAssemblyChannelResponse>;
  /** 创建线性组装Program {@link CreateStreamPackageLinearAssemblyProgramRequest} {@link CreateStreamPackageLinearAssemblyProgramResponse} */
  CreateStreamPackageLinearAssemblyProgram(data: CreateStreamPackageLinearAssemblyProgramRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamPackageLinearAssemblyProgramResponse>;
  /** 创建SSAI广告插入配置 {@link CreateStreamPackageSSAIChannelRequest} {@link CreateStreamPackageSSAIChannelResponse} */
  CreateStreamPackageSSAIChannel(data: CreateStreamPackageSSAIChannelRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamPackageSSAIChannelResponse>;
  /** 创建线性组装Source {@link CreateStreamPackageSourceRequest} {@link CreateStreamPackageSourceResponse} */
  CreateStreamPackageSource(data: CreateStreamPackageSourceRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamPackageSourceResponse>;
  /** 创建线性组装SourceLocation {@link CreateStreamPackageSourceLocationRequest} {@link CreateStreamPackageSourceLocationResponse} */
  CreateStreamPackageSourceLocation(data: CreateStreamPackageSourceLocationRequest, config?: AxiosRequestConfig): AxiosPromise<CreateStreamPackageSourceLocationResponse>;
  /** 创建字幕压制模板 {@link CreateSubtitleEmbedTemplateRequest} {@link CreateSubtitleEmbedTemplateResponse} */
  CreateSubtitleEmbedTemplate(data: CreateSubtitleEmbedTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateSubtitleEmbedTemplateResponse>;
  /** 创建转码模板 {@link CreateTranscodeTemplateRequest} {@link CreateTranscodeTemplateResponse} */
  CreateTranscodeTemplate(data: CreateTranscodeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateTranscodeTemplateResponse>;
  /** 创建视频检索的入库任务 {@link CreateVideoDatabaseEntryTaskRequest} {@link CreateVideoDatabaseEntryTaskResponse} */
  CreateVideoDatabaseEntryTask(data: CreateVideoDatabaseEntryTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVideoDatabaseEntryTaskResponse>;
  /** 创建AIGC视频转绘任务 {@link CreateVideoRedrawTaskRequest} {@link CreateVideoRedrawTaskResponse} */
  CreateVideoRedrawTask(data: CreateVideoRedrawTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVideoRedrawTaskResponse>;
  /** 创建视频检索任务 {@link CreateVideoSearchTaskRequest} {@link CreateVideoSearchTaskResponse} */
  CreateVideoSearchTask(data: CreateVideoSearchTaskRequest, config?: AxiosRequestConfig): AxiosPromise<CreateVideoSearchTaskResponse>;
  /** 创建水印模板 {@link CreateWatermarkTemplateRequest} {@link CreateWatermarkTemplateResponse} */
  CreateWatermarkTemplate(data: CreateWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWatermarkTemplateResponse>;
  /** 创建关键词样本 {@link CreateWordSamplesRequest} {@link CreateWordSamplesResponse} */
  CreateWordSamples(data: CreateWordSamplesRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWordSamplesResponse>;
  /** 创建工作流 {@link CreateWorkflowRequest} {@link CreateWorkflowResponse} */
  CreateWorkflow(data: CreateWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<CreateWorkflowResponse>;
  /** 删除内容分析模板 {@link DeleteAIAnalysisTemplateRequest} {@link DeleteAIAnalysisTemplateResponse} */
  DeleteAIAnalysisTemplate(data: DeleteAIAnalysisTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIAnalysisTemplateResponse>;
  /** 删除内容识别模板 {@link DeleteAIRecognitionTemplateRequest} {@link DeleteAIRecognitionTemplateResponse} */
  DeleteAIRecognitionTemplate(data: DeleteAIRecognitionTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAIRecognitionTemplateResponse>;
  /** 删除转自适应码流模板 {@link DeleteAdaptiveDynamicStreamingTemplateRequest} {@link DeleteAdaptiveDynamicStreamingTemplateResponse} */
  DeleteAdaptiveDynamicStreamingTemplate(data: DeleteAdaptiveDynamicStreamingTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAdaptiveDynamicStreamingTemplateResponse>;
  /** 删除转动图模板 {@link DeleteAnimatedGraphicsTemplateRequest} {@link DeleteAnimatedGraphicsTemplateResponse} */
  DeleteAnimatedGraphicsTemplate(data: DeleteAnimatedGraphicsTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAnimatedGraphicsTemplateResponse>;
  /** 删除智能字幕热词库 {@link DeleteAsrHotwordsRequest} {@link DeleteAsrHotwordsResponse} */
  DeleteAsrHotwords(data: DeleteAsrHotwordsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteAsrHotwordsResponse>;
  /** 删除数字水印模板 {@link DeleteBlindWatermarkTemplateRequest} {@link DeleteBlindWatermarkTemplateResponse} */
  DeleteBlindWatermarkTemplate(data: DeleteBlindWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteBlindWatermarkTemplateResponse>;
  /** 删除内容审核模板 {@link DeleteContentReviewTemplateRequest} {@link DeleteContentReviewTemplateResponse} */
  DeleteContentReviewTemplate(data: DeleteContentReviewTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteContentReviewTemplateResponse>;
  /** 删除雪碧图模板 {@link DeleteImageSpriteTemplateRequest} {@link DeleteImageSpriteTemplateResponse} */
  DeleteImageSpriteTemplate(data: DeleteImageSpriteTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteImageSpriteTemplateResponse>;
  /** 删除直播录制模板 {@link DeleteLiveRecordTemplateRequest} {@link DeleteLiveRecordTemplateResponse} */
  DeleteLiveRecordTemplate(data: DeleteLiveRecordTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteLiveRecordTemplateResponse>;
  /** 删除素材样本 {@link DeletePersonSampleRequest} {@link DeletePersonSampleResponse} */
  DeletePersonSample(data: DeletePersonSampleRequest, config?: AxiosRequestConfig): AxiosPromise<DeletePersonSampleResponse>;
  /** 删除图片处理模板 {@link DeleteProcessImageTemplateRequest} {@link DeleteProcessImageTemplateResponse} */
  DeleteProcessImageTemplate(data?: DeleteProcessImageTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProcessImageTemplateResponse>;
  /** 剧集项目删除 {@link DeleteProjectRequest} {@link DeleteProjectResponse} */
  DeleteProject(data: DeleteProjectRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteProjectResponse>;
  /** 删除媒体质检模板 {@link DeleteQualityControlTemplateRequest} {@link DeleteQualityControlTemplateResponse} */
  DeleteQualityControlTemplate(data: DeleteQualityControlTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteQualityControlTemplateResponse>;
  /** 删除采样截图模板 {@link DeleteSampleSnapshotTemplateRequest} {@link DeleteSampleSnapshotTemplateResponse} */
  DeleteSampleSnapshotTemplate(data: DeleteSampleSnapshotTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSampleSnapshotTemplateResponse>;
  /** 删除编排 {@link DeleteScheduleRequest} {@link DeleteScheduleResponse} */
  DeleteSchedule(data: DeleteScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteScheduleResponse>;
  /** 删除智能擦除模板 {@link DeleteSmartEraseTemplateRequest} {@link DeleteSmartEraseTemplateResponse} */
  DeleteSmartEraseTemplate(data: DeleteSmartEraseTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSmartEraseTemplateResponse>;
  /** 删除智能字幕模板 {@link DeleteSmartSubtitleTemplateRequest} {@link DeleteSmartSubtitleTemplateResponse} */
  DeleteSmartSubtitleTemplate(data: DeleteSmartSubtitleTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSmartSubtitleTemplateResponse>;
  /** 删除指定时间点截图模板 {@link DeleteSnapshotByTimeOffsetTemplateRequest} {@link DeleteSnapshotByTimeOffsetTemplateResponse} */
  DeleteSnapshotByTimeOffsetTemplate(data: DeleteSnapshotByTimeOffsetTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSnapshotByTimeOffsetTemplateResponse>;
  /** 删除媒体传输事件 {@link DeleteStreamLinkEventRequest} {@link DeleteStreamLinkEventResponse} */
  DeleteStreamLinkEvent(data: DeleteStreamLinkEventRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamLinkEventResponse>;
  /** 删除媒体传输流 {@link DeleteStreamLinkFlowRequest} {@link DeleteStreamLinkFlowResponse} */
  DeleteStreamLinkFlow(data: DeleteStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamLinkFlowResponse>;
  /** 删除媒体传输输出 {@link DeleteStreamLinkOutputRequest} {@link DeleteStreamLinkOutputResponse} */
  DeleteStreamLinkOutput(data: DeleteStreamLinkOutputRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamLinkOutputResponse>;
  /** 删除安全组 {@link DeleteStreamLinkSecurityGroupRequest} {@link DeleteStreamLinkSecurityGroupResponse} */
  DeleteStreamLinkSecurityGroup(data: DeleteStreamLinkSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamLinkSecurityGroupResponse>;
  /** 删除线性组装Channel {@link DeleteStreamPackageLinearAssemblyChannelRequest} {@link DeleteStreamPackageLinearAssemblyChannelResponse} */
  DeleteStreamPackageLinearAssemblyChannel(data: DeleteStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageLinearAssemblyChannelResponse>;
  /** 批量删除线性组装Channel {@link DeleteStreamPackageLinearAssemblyChannelsRequest} {@link DeleteStreamPackageLinearAssemblyChannelsResponse} */
  DeleteStreamPackageLinearAssemblyChannels(data: DeleteStreamPackageLinearAssemblyChannelsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageLinearAssemblyChannelsResponse>;
  /** 删除线性组装Program {@link DeleteStreamPackageLinearAssemblyProgramRequest} {@link DeleteStreamPackageLinearAssemblyProgramResponse} */
  DeleteStreamPackageLinearAssemblyProgram(data: DeleteStreamPackageLinearAssemblyProgramRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageLinearAssemblyProgramResponse>;
  /** 批量删除线性组装Program {@link DeleteStreamPackageLinearAssemblyProgramsRequest} {@link DeleteStreamPackageLinearAssemblyProgramsResponse} */
  DeleteStreamPackageLinearAssemblyPrograms(data: DeleteStreamPackageLinearAssemblyProgramsRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageLinearAssemblyProgramsResponse>;
  /** 批量删除同一Channel的线性组装Programs {@link DeleteStreamPackageLinearAssemblyProgramsByChannelRequest} {@link DeleteStreamPackageLinearAssemblyProgramsByChannelResponse} */
  DeleteStreamPackageLinearAssemblyProgramsByChannel(data: DeleteStreamPackageLinearAssemblyProgramsByChannelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageLinearAssemblyProgramsByChannelResponse>;
  /** 删除广告插入配置 {@link DeleteStreamPackageSSAIChannelRequest} {@link DeleteStreamPackageSSAIChannelResponse} */
  DeleteStreamPackageSSAIChannel(data: DeleteStreamPackageSSAIChannelRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageSSAIChannelResponse>;
  /** 删除线性组装Source {@link DeleteStreamPackageSourceRequest} {@link DeleteStreamPackageSourceResponse} */
  DeleteStreamPackageSource(data: DeleteStreamPackageSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageSourceResponse>;
  /** 删除线性组装SourceLocation {@link DeleteStreamPackageSourceLocationRequest} {@link DeleteStreamPackageSourceLocationResponse} */
  DeleteStreamPackageSourceLocation(data: DeleteStreamPackageSourceLocationRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteStreamPackageSourceLocationResponse>;
  /** 删除字幕压制模板 {@link DeleteSubtitleEmbedTemplateRequest} {@link DeleteSubtitleEmbedTemplateResponse} */
  DeleteSubtitleEmbedTemplate(data: DeleteSubtitleEmbedTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteSubtitleEmbedTemplateResponse>;
  /** 删除转码模板 {@link DeleteTranscodeTemplateRequest} {@link DeleteTranscodeTemplateResponse} */
  DeleteTranscodeTemplate(data: DeleteTranscodeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteTranscodeTemplateResponse>;
  /** 删除音色 {@link DeleteVoiceRequest} {@link DeleteVoiceResponse} */
  DeleteVoice(data: DeleteVoiceRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteVoiceResponse>;
  /** 删除水印模板 {@link DeleteWatermarkTemplateRequest} {@link DeleteWatermarkTemplateResponse} */
  DeleteWatermarkTemplate(data: DeleteWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWatermarkTemplateResponse>;
  /** 删除关键词样本 {@link DeleteWordSamplesRequest} {@link DeleteWordSamplesResponse} */
  DeleteWordSamples(data: DeleteWordSamplesRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWordSamplesResponse>;
  /** 删除工作流 {@link DeleteWorkflowRequest} {@link DeleteWorkflowResponse} */
  DeleteWorkflow(data: DeleteWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<DeleteWorkflowResponse>;
  /** 获取内容分析模板列表 {@link DescribeAIAnalysisTemplatesRequest} {@link DescribeAIAnalysisTemplatesResponse} */
  DescribeAIAnalysisTemplates(data?: DescribeAIAnalysisTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIAnalysisTemplatesResponse>;
  /** 获取内容识别模板列表 {@link DescribeAIRecognitionTemplatesRequest} {@link DescribeAIRecognitionTemplatesResponse} */
  DescribeAIRecognitionTemplates(data?: DescribeAIRecognitionTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAIRecognitionTemplatesResponse>;
  /** 获取转自适应码流模板列表 {@link DescribeAdaptiveDynamicStreamingTemplatesRequest} {@link DescribeAdaptiveDynamicStreamingTemplatesResponse} */
  DescribeAdaptiveDynamicStreamingTemplates(data?: DescribeAdaptiveDynamicStreamingTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAdaptiveDynamicStreamingTemplatesResponse>;
  /** 查询Agent录制任务 {@link DescribeAgentRecordTaskRequest} {@link DescribeAgentRecordTaskResponse} */
  DescribeAgentRecordTask(data: DescribeAgentRecordTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentRecordTaskResponse>;
  /** 查询Agent白模任务 {@link DescribeAgentWhiteModelTaskRequest} {@link DescribeAgentWhiteModelTaskResponse} */
  DescribeAgentWhiteModelTask(data: DescribeAgentWhiteModelTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAgentWhiteModelTaskResponse>;
  /** 查询AIGC生音频任务 {@link DescribeAigcAudioTaskRequest} {@link DescribeAigcAudioTaskResponse} */
  DescribeAigcAudioTask(data: DescribeAigcAudioTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAigcAudioTaskResponse>;
  /** 查询AIGC生图片任务 {@link DescribeAigcImageTaskRequest} {@link DescribeAigcImageTaskResponse} */
  DescribeAigcImageTask(data: DescribeAigcImageTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAigcImageTaskResponse>;
  /** 查询AIGC任务列表详情 {@link DescribeAigcTaskListRequest} {@link DescribeAigcTaskListResponse} */
  DescribeAigcTaskList(data?: DescribeAigcTaskListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAigcTaskListResponse>;
  /** 查询AIGC场景任务接口 {@link DescribeAigcTaskStatusRequest} {@link DescribeAigcTaskStatusResponse} */
  DescribeAigcTaskStatus(data: DescribeAigcTaskStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAigcTaskStatusResponse>;
  /** 查询AIGC生视频任务 {@link DescribeAigcVideoTaskRequest} {@link DescribeAigcVideoTaskResponse} */
  DescribeAigcVideoTask(data: DescribeAigcVideoTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAigcVideoTaskResponse>;
  /** 获取转动图模板列表 {@link DescribeAnimatedGraphicsTemplatesRequest} {@link DescribeAnimatedGraphicsTemplatesResponse} */
  DescribeAnimatedGraphicsTemplates(data?: DescribeAnimatedGraphicsTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAnimatedGraphicsTemplatesResponse>;
  /** 查询智能字幕热词库详情 {@link DescribeAsrHotwordsRequest} {@link DescribeAsrHotwordsResponse} */
  DescribeAsrHotwords(data?: DescribeAsrHotwordsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAsrHotwordsResponse>;
  /** 查询智能字幕热词库列表 {@link DescribeAsrHotwordsListRequest} {@link DescribeAsrHotwordsListResponse} */
  DescribeAsrHotwordsList(data?: DescribeAsrHotwordsListRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeAsrHotwordsListResponse>;
  /** 查询多输入任务详情 {@link DescribeBatchTaskDetailRequest} {@link DescribeBatchTaskDetailResponse} */
  DescribeBatchTaskDetail(data: DescribeBatchTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBatchTaskDetailResponse>;
  /** 获取数字水印模板列表 {@link DescribeBlindWatermarkTemplatesRequest} {@link DescribeBlindWatermarkTemplatesResponse} */
  DescribeBlindWatermarkTemplates(data?: DescribeBlindWatermarkTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeBlindWatermarkTemplatesResponse>;
  /** 查询爆款复刻任务结果 {@link DescribeCloneViralTaskRequest} {@link DescribeCloneViralTaskResponse} */
  DescribeCloneViralTask(data: DescribeCloneViralTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeCloneViralTaskResponse>;
  /** 获取智能审核模板列表 {@link DescribeContentReviewTemplatesRequest} {@link DescribeContentReviewTemplatesResponse} */
  DescribeContentReviewTemplates(data?: DescribeContentReviewTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeContentReviewTemplatesResponse>;
  /** 查询音色设计任务结果 {@link DescribeDesignTaskRequest} {@link DescribeDesignTaskResponse} */
  DescribeDesignTask(data: DescribeDesignTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeDesignTaskResponse>;
  /** 反查媒体传输安全组绑定的Flow信息 {@link DescribeGroupAttachFlowsByIdRequest} {@link DescribeGroupAttachFlowsByIdResponse} */
  DescribeGroupAttachFlowsById(data?: DescribeGroupAttachFlowsByIdRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeGroupAttachFlowsByIdResponse>;
  /** 获取雪碧图模板列表 {@link DescribeImageSpriteTemplatesRequest} {@link DescribeImageSpriteTemplatesResponse} */
  DescribeImageSpriteTemplates(data?: DescribeImageSpriteTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeImageSpriteTemplatesResponse>;
  /** 查询图片处理任务详情 {@link DescribeImageTaskDetailRequest} {@link DescribeImageTaskDetailResponse} */
  DescribeImageTaskDetail(data: DescribeImageTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeImageTaskDetailResponse>;
  /** 查询图片任务列表 {@link DescribeImageTasksRequest} {@link DescribeImageTasksResponse} */
  DescribeImageTasks(data: DescribeImageTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeImageTasksResponse>;
  /** 获取直播录制模板 {@link DescribeLiveRecordTemplatesRequest} {@link DescribeLiveRecordTemplatesResponse} */
  DescribeLiveRecordTemplates(data?: DescribeLiveRecordTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeLiveRecordTemplatesResponse>;
  /** 查询mdp用户开通mps信息 {@link DescribeMDPMPSUserInfoRequest} {@link DescribeMDPMPSUserInfoResponse} */
  DescribeMDPMPSUserInfo(data?: DescribeMDPMPSUserInfoRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMDPMPSUserInfoResponse>;
  /** 获取媒体元信息 {@link DescribeMediaMetaDataRequest} {@link DescribeMediaMetaDataResponse} */
  DescribeMediaMetaData(data: DescribeMediaMetaDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMediaMetaDataResponse>;
  /** 查询多模态理解任务 {@link DescribeModelChatTaskRequest} {@link DescribeModelChatTaskResponse} */
  DescribeModelChatTask(data: DescribeModelChatTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeModelChatTaskResponse>;
  /** 获取素材样本列表 {@link DescribePersonSamplesRequest} {@link DescribePersonSamplesResponse} */
  DescribePersonSamples(data?: DescribePersonSamplesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribePersonSamplesResponse>;
  /** 查询图片处理模板列表 {@link DescribeProcessImageTemplatesRequest} {@link DescribeProcessImageTemplatesResponse} */
  DescribeProcessImageTemplates(data?: DescribeProcessImageTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeProcessImageTemplatesResponse>;
  /** 获取媒体质检模板列表 {@link DescribeQualityControlTemplatesRequest} {@link DescribeQualityControlTemplatesResponse} */
  DescribeQualityControlTemplates(data?: DescribeQualityControlTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQualityControlTemplatesResponse>;
  /** 查询SSAI开通状态 {@link DescribeSSAIActivateStateRequest} {@link DescribeSSAIActivateStateResponse} */
  DescribeSSAIActivateState(data?: DescribeSSAIActivateStateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSSAIActivateStateResponse>;
  /** 获取采样截图模板列表 {@link DescribeSampleSnapshotTemplatesRequest} {@link DescribeSampleSnapshotTemplatesResponse} */
  DescribeSampleSnapshotTemplates(data?: DescribeSampleSnapshotTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSampleSnapshotTemplatesResponse>;
  /** 查询编排 {@link DescribeSchedulesRequest} {@link DescribeSchedulesResponse} */
  DescribeSchedules(data?: DescribeSchedulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSchedulesResponse>;
  /** 获取智能擦除模板列表 {@link DescribeSmartEraseTemplatesRequest} {@link DescribeSmartEraseTemplatesResponse} */
  DescribeSmartEraseTemplates(data?: DescribeSmartEraseTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSmartEraseTemplatesResponse>;
  /** 获取智能字幕模板列表 {@link DescribeSmartSubtitleTemplatesRequest} {@link DescribeSmartSubtitleTemplatesResponse} */
  DescribeSmartSubtitleTemplates(data?: DescribeSmartSubtitleTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSmartSubtitleTemplatesResponse>;
  /** 获取指定时间点截图模板列表 {@link DescribeSnapshotByTimeOffsetTemplatesRequest} {@link DescribeSnapshotByTimeOffsetTemplatesResponse} */
  DescribeSnapshotByTimeOffsetTemplates(data?: DescribeSnapshotByTimeOffsetTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSnapshotByTimeOffsetTemplatesResponse>;
  /** 查询媒体传输开通状态 {@link DescribeStreamLinkActivateStateRequest} {@link DescribeStreamLinkActivateStateResponse} */
  DescribeStreamLinkActivateState(data?: DescribeStreamLinkActivateStateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkActivateStateResponse>;
  /** 查询媒体传输事件 {@link DescribeStreamLinkEventRequest} {@link DescribeStreamLinkEventResponse} */
  DescribeStreamLinkEvent(data: DescribeStreamLinkEventRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkEventResponse>;
  /** 查询媒体传输事件关联的所有媒体输入流的配置信息 {@link DescribeStreamLinkEventAttachedFlowsRequest} {@link DescribeStreamLinkEventAttachedFlowsResponse} */
  DescribeStreamLinkEventAttachedFlows(data: DescribeStreamLinkEventAttachedFlowsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkEventAttachedFlowsResponse>;
  /** 批量查询媒体传输事件 {@link DescribeStreamLinkEventsRequest} {@link DescribeStreamLinkEventsResponse} */
  DescribeStreamLinkEvents(data?: DescribeStreamLinkEventsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkEventsResponse>;
  /** 查询媒体输入流 {@link DescribeStreamLinkFlowRequest} {@link DescribeStreamLinkFlowResponse} */
  DescribeStreamLinkFlow(data: DescribeStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowResponse>;
  /** 查询传输流的日志 {@link DescribeStreamLinkFlowLogsRequest} {@link DescribeStreamLinkFlowLogsResponse} */
  DescribeStreamLinkFlowLogs(data: DescribeStreamLinkFlowLogsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowLogsResponse>;
  /** 查询媒体质量数据 {@link DescribeStreamLinkFlowMediaStatisticsRequest} {@link DescribeStreamLinkFlowMediaStatisticsResponse} */
  DescribeStreamLinkFlowMediaStatistics(data: DescribeStreamLinkFlowMediaStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowMediaStatisticsResponse>;
  /** 查询流实时状态接口 {@link DescribeStreamLinkFlowRealtimeStatusRequest} {@link DescribeStreamLinkFlowRealtimeStatusResponse} */
  DescribeStreamLinkFlowRealtimeStatus(data: DescribeStreamLinkFlowRealtimeStatusRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowRealtimeStatusResponse>;
  /** 查询SRT数据信息 {@link DescribeStreamLinkFlowSRTStatisticsRequest} {@link DescribeStreamLinkFlowSRTStatisticsResponse} */
  DescribeStreamLinkFlowSRTStatistics(data: DescribeStreamLinkFlowSRTStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowSRTStatisticsResponse>;
  /** 查询流的媒体质量数据 {@link DescribeStreamLinkFlowStatisticsRequest} {@link DescribeStreamLinkFlowStatisticsResponse} */
  DescribeStreamLinkFlowStatistics(data: DescribeStreamLinkFlowStatisticsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowStatisticsResponse>;
  /** 批量查询媒体输入流 {@link DescribeStreamLinkFlowsRequest} {@link DescribeStreamLinkFlowsResponse} */
  DescribeStreamLinkFlows(data?: DescribeStreamLinkFlowsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkFlowsResponse>;
  /** 查询媒体传输地区 {@link DescribeStreamLinkRegionsRequest} {@link DescribeStreamLinkRegionsResponse} */
  DescribeStreamLinkRegions(data?: DescribeStreamLinkRegionsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkRegionsResponse>;
  /** 批量查询安全组信息 {@link DescribeStreamLinkSecurityGroupsRequest} {@link DescribeStreamLinkSecurityGroupsResponse} */
  DescribeStreamLinkSecurityGroups(data?: DescribeStreamLinkSecurityGroupsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamLinkSecurityGroupsResponse>;
  /** 查询媒体封装用户开通情况 {@link DescribeStreamPackageActivateStateRequest} {@link DescribeStreamPackageActivateStateResponse} */
  DescribeStreamPackageActivateState(data?: DescribeStreamPackageActivateStateRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageActivateStateResponse>;
  /** 查询线性组装Channel信息 {@link DescribeStreamPackageLinearAssemblyChannelRequest} {@link DescribeStreamPackageLinearAssemblyChannelResponse} */
  DescribeStreamPackageLinearAssemblyChannel(data: DescribeStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyChannelResponse>;
  /** 查询线性组装频道告警信息 {@link DescribeStreamPackageLinearAssemblyChannelAlertsRequest} {@link DescribeStreamPackageLinearAssemblyChannelAlertsResponse} */
  DescribeStreamPackageLinearAssemblyChannelAlerts(data: DescribeStreamPackageLinearAssemblyChannelAlertsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyChannelAlertsResponse>;
  /** 查询线性组装Channel信息列表 {@link DescribeStreamPackageLinearAssemblyChannelsRequest} {@link DescribeStreamPackageLinearAssemblyChannelsResponse} */
  DescribeStreamPackageLinearAssemblyChannels(data?: DescribeStreamPackageLinearAssemblyChannelsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyChannelsResponse>;
  /** 查询线性组装Program信息 {@link DescribeStreamPackageLinearAssemblyProgramRequest} {@link DescribeStreamPackageLinearAssemblyProgramResponse} */
  DescribeStreamPackageLinearAssemblyProgram(data: DescribeStreamPackageLinearAssemblyProgramRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyProgramResponse>;
  /** 查询线性组装Programl组装调度信息列表 {@link DescribeStreamPackageLinearAssemblyProgramSchedulesRequest} {@link DescribeStreamPackageLinearAssemblyProgramSchedulesResponse} */
  DescribeStreamPackageLinearAssemblyProgramSchedules(data: DescribeStreamPackageLinearAssemblyProgramSchedulesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyProgramSchedulesResponse>;
  /** 查询线性组装Programl信息列表 {@link DescribeStreamPackageLinearAssemblyProgramsRequest} {@link DescribeStreamPackageLinearAssemblyProgramsResponse} */
  DescribeStreamPackageLinearAssemblyPrograms(data?: DescribeStreamPackageLinearAssemblyProgramsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyProgramsResponse>;
  /** 查询线性组装频道用量信息 {@link DescribeStreamPackageLinearAssemblyUsageRequest} {@link DescribeStreamPackageLinearAssemblyUsageResponse} */
  DescribeStreamPackageLinearAssemblyUsage(data?: DescribeStreamPackageLinearAssemblyUsageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageLinearAssemblyUsageResponse>;
  /** 查询广告插入配置 {@link DescribeStreamPackageSSAIChannelRequest} {@link DescribeStreamPackageSSAIChannelResponse} */
  DescribeStreamPackageSSAIChannel(data: DescribeStreamPackageSSAIChannelRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSSAIChannelResponse>;
  /** 批量查询广告插入配置 {@link DescribeStreamPackageSSAIChannelsRequest} {@link DescribeStreamPackageSSAIChannelsResponse} */
  DescribeStreamPackageSSAIChannels(data?: DescribeStreamPackageSSAIChannelsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSSAIChannelsResponse>;
  /** 查询SSAI用量信息 {@link DescribeStreamPackageSSAIUsageRequest} {@link DescribeStreamPackageSSAIUsageResponse} */
  DescribeStreamPackageSSAIUsage(data?: DescribeStreamPackageSSAIUsageRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSSAIUsageResponse>;
  /** 查询线性组装Source信息 {@link DescribeStreamPackageSourceRequest} {@link DescribeStreamPackageSourceResponse} */
  DescribeStreamPackageSource(data: DescribeStreamPackageSourceRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSourceResponse>;
  /** 查询线性组装Source告警信息 {@link DescribeStreamPackageSourceAlertsRequest} {@link DescribeStreamPackageSourceAlertsResponse} */
  DescribeStreamPackageSourceAlerts(data: DescribeStreamPackageSourceAlertsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSourceAlertsResponse>;
  /** 查询线性组装SourceLocation信息 {@link DescribeStreamPackageSourceLocationRequest} {@link DescribeStreamPackageSourceLocationResponse} */
  DescribeStreamPackageSourceLocation(data: DescribeStreamPackageSourceLocationRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSourceLocationResponse>;
  /** 查询线性组装SourceLocation信息列表 {@link DescribeStreamPackageSourceLocationsRequest} {@link DescribeStreamPackageSourceLocationsResponse} */
  DescribeStreamPackageSourceLocations(data?: DescribeStreamPackageSourceLocationsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSourceLocationsResponse>;
  /** 查询线性组装Source信息列表 {@link DescribeStreamPackageSourcesRequest} {@link DescribeStreamPackageSourcesResponse} */
  DescribeStreamPackageSources(data?: DescribeStreamPackageSourcesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeStreamPackageSourcesResponse>;
  /** 获取字幕压制模板列表 {@link DescribeSubtitleEmbedTemplatesRequest} {@link DescribeSubtitleEmbedTemplatesResponse} */
  DescribeSubtitleEmbedTemplates(data?: DescribeSubtitleEmbedTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeSubtitleEmbedTemplatesResponse>;
  /** 查询任务详情 {@link DescribeTaskDetailRequest} {@link DescribeTaskDetailResponse} */
  DescribeTaskDetail(data: DescribeTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTaskDetailResponse>;
  /** 获取任务列表 {@link DescribeTasksRequest} {@link DescribeTasksResponse} */
  DescribeTasks(data: DescribeTasksRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTasksResponse>;
  /** 查询语音合成任务结果 {@link DescribeTextToSpeechAsyncTaskRequest} {@link DescribeTextToSpeechAsyncTaskResponse} */
  DescribeTextToSpeechAsyncTask(data: DescribeTextToSpeechAsyncTaskRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTextToSpeechAsyncTaskResponse>;
  /** 获取转码模板列表 {@link DescribeTranscodeTemplatesRequest} {@link DescribeTranscodeTemplatesResponse} */
  DescribeTranscodeTemplates(data?: DescribeTranscodeTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeTranscodeTemplatesResponse>;
  /** 查询用量信息 {@link DescribeUsageDataRequest} {@link DescribeUsageDataResponse} */
  DescribeUsageData(data: DescribeUsageDataRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeUsageDataResponse>;
  /** 查询视频入库任务详情 {@link DescribeVideoDatabaseEntryTaskDetailRequest} {@link DescribeVideoDatabaseEntryTaskDetailResponse} */
  DescribeVideoDatabaseEntryTaskDetail(data: DescribeVideoDatabaseEntryTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVideoDatabaseEntryTaskDetailResponse>;
  /** 查询视频检索任务详情 {@link DescribeVideoSearchTaskDetailRequest} {@link DescribeVideoSearchTaskDetailResponse} */
  DescribeVideoSearchTaskDetail(data: DescribeVideoSearchTaskDetailRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVideoSearchTaskDetailResponse>;
  /** 查询可用音色 {@link DescribeVoicesRequest} {@link DescribeVoicesResponse} */
  DescribeVoices(data?: DescribeVoicesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeVoicesResponse>;
  /** 获取水印模板列表 {@link DescribeWatermarkTemplatesRequest} {@link DescribeWatermarkTemplatesResponse} */
  DescribeWatermarkTemplates(data?: DescribeWatermarkTemplatesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWatermarkTemplatesResponse>;
  /** 获取关键词样本列表 {@link DescribeWordSamplesRequest} {@link DescribeWordSamplesResponse} */
  DescribeWordSamples(data?: DescribeWordSamplesRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWordSamplesResponse>;
  /** 获取工作流列表 {@link DescribeWorkflowsRequest} {@link DescribeWorkflowsResponse} */
  DescribeWorkflows(data?: DescribeWorkflowsRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeWorkflowsResponse>;
  /** 异步音色设计 {@link DesignVoiceAsyncRequest} {@link DesignVoiceAsyncResponse} */
  DesignVoiceAsync(data: DesignVoiceAsyncRequest, config?: AxiosRequestConfig): AxiosPromise<DesignVoiceAsyncResponse>;
  /** 探测视频字幕区域 {@link DetectVideoSubtitleAreaRequest} {@link DetectVideoSubtitleAreaResponse} */
  DetectVideoSubtitleArea(data: DetectVideoSubtitleAreaRequest, config?: AxiosRequestConfig): AxiosPromise<DetectVideoSubtitleAreaResponse>;
  /** 探测视频水印 {@link DetectVideoWatermarkRequest} {@link DetectVideoWatermarkResponse} */
  DetectVideoWatermark(data: DetectVideoWatermarkRequest, config?: AxiosRequestConfig): AxiosPromise<DetectVideoWatermarkResponse>;
  /** 禁用编排 {@link DisableScheduleRequest} {@link DisableScheduleResponse} */
  DisableSchedule(data: DisableScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<DisableScheduleResponse>;
  /** 禁用工作流 {@link DisableWorkflowRequest} {@link DisableWorkflowResponse} */
  DisableWorkflow(data: DisableWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<DisableWorkflowResponse>;
  /** 批量解绑安全组 {@link DisassociateSecurityGroupRequest} {@link DisassociateSecurityGroupResponse} */
  DisassociateSecurityGroup(data?: DisassociateSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<DisassociateSecurityGroupResponse>;
  /** 编辑视频 {@link EditMediaRequest} {@link EditMediaResponse} */
  EditMedia(data: EditMediaRequest, config?: AxiosRequestConfig): AxiosPromise<EditMediaResponse>;
  /** embedding 数据 {@link EmbeddingDataRequest} {@link EmbeddingDataResponse} */
  EmbeddingData(data: EmbeddingDataRequest, config?: AxiosRequestConfig): AxiosPromise<EmbeddingDataResponse>;
  /** 启用编排 {@link EnableScheduleRequest} {@link EnableScheduleResponse} */
  EnableSchedule(data: EnableScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<EnableScheduleResponse>;
  /** 启用工作流 {@link EnableWorkflowRequest} {@link EnableWorkflowResponse} */
  EnableWorkflow(data: EnableWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<EnableWorkflowResponse>;
  /** 执行定制 API {@link ExecuteFunctionRequest} {@link ExecuteFunctionResponse} */
  ExecuteFunction(data: ExecuteFunctionRequest, config?: AxiosRequestConfig): AxiosPromise<ExecuteFunctionResponse>;
  /** 提取视频数字水印 {@link ExtractBlindWatermarkRequest} {@link ExtractBlindWatermarkResponse} */
  ExtractBlindWatermark(data: ExtractBlindWatermarkRequest, config?: AxiosRequestConfig): AxiosPromise<ExtractBlindWatermarkResponse>;
  /** 任务管理 {@link ManageTaskRequest} {@link ManageTaskResponse} */
  ManageTask(data: ManageTaskRequest, config?: AxiosRequestConfig): AxiosPromise<ManageTaskResponse>;
  /** 修改内容分析模板 {@link ModifyAIAnalysisTemplateRequest} {@link ModifyAIAnalysisTemplateResponse} */
  ModifyAIAnalysisTemplate(data: ModifyAIAnalysisTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIAnalysisTemplateResponse>;
  /** 修改内容识别模板 {@link ModifyAIRecognitionTemplateRequest} {@link ModifyAIRecognitionTemplateResponse} */
  ModifyAIRecognitionTemplate(data: ModifyAIRecognitionTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAIRecognitionTemplateResponse>;
  /** 修改转自适应码流模板 {@link ModifyAdaptiveDynamicStreamingTemplateRequest} {@link ModifyAdaptiveDynamicStreamingTemplateResponse} */
  ModifyAdaptiveDynamicStreamingTemplate(data: ModifyAdaptiveDynamicStreamingTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAdaptiveDynamicStreamingTemplateResponse>;
  /** 修改转动图模板 {@link ModifyAnimatedGraphicsTemplateRequest} {@link ModifyAnimatedGraphicsTemplateResponse} */
  ModifyAnimatedGraphicsTemplate(data: ModifyAnimatedGraphicsTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAnimatedGraphicsTemplateResponse>;
  /** 修改智能字幕热词库 {@link ModifyAsrHotwordsRequest} {@link ModifyAsrHotwordsResponse} */
  ModifyAsrHotwords(data: ModifyAsrHotwordsRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyAsrHotwordsResponse>;
  /** 修改数字水印模板 {@link ModifyBlindWatermarkTemplateRequest} {@link ModifyBlindWatermarkTemplateResponse} */
  ModifyBlindWatermarkTemplate(data: ModifyBlindWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyBlindWatermarkTemplateResponse>;
  /** 修改内容审核模板 {@link ModifyContentReviewTemplateRequest} {@link ModifyContentReviewTemplateResponse} */
  ModifyContentReviewTemplate(data: ModifyContentReviewTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyContentReviewTemplateResponse>;
  /** 修改AIGC文档生视频任务状态 {@link ModifyDocToVideoTaskStatusRequest} {@link ModifyDocToVideoTaskStatusResponse} */
  ModifyDocToVideoTaskStatus(data: ModifyDocToVideoTaskStatusRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyDocToVideoTaskStatusResponse>;
  /** 修改雪碧图模板 {@link ModifyImageSpriteTemplateRequest} {@link ModifyImageSpriteTemplateResponse} */
  ModifyImageSpriteTemplate(data: ModifyImageSpriteTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyImageSpriteTemplateResponse>;
  /** 修改直播录制模板 {@link ModifyLiveRecordTemplateRequest} {@link ModifyLiveRecordTemplateResponse} */
  ModifyLiveRecordTemplate(data: ModifyLiveRecordTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyLiveRecordTemplateResponse>;
  /** 修改素材样本 {@link ModifyPersonSampleRequest} {@link ModifyPersonSampleResponse} */
  ModifyPersonSample(data: ModifyPersonSampleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyPersonSampleResponse>;
  /** 修改图片处理模板 {@link ModifyProcessImageTemplateRequest} {@link ModifyProcessImageTemplateResponse} */
  ModifyProcessImageTemplate(data: ModifyProcessImageTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyProcessImageTemplateResponse>;
  /** 修改媒体质检模板 {@link ModifyQualityControlTemplateRequest} {@link ModifyQualityControlTemplateResponse} */
  ModifyQualityControlTemplate(data: ModifyQualityControlTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyQualityControlTemplateResponse>;
  /** 修改采样截图模板 {@link ModifySampleSnapshotTemplateRequest} {@link ModifySampleSnapshotTemplateResponse} */
  ModifySampleSnapshotTemplate(data: ModifySampleSnapshotTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySampleSnapshotTemplateResponse>;
  /** 修改编排 {@link ModifyScheduleRequest} {@link ModifyScheduleResponse} */
  ModifySchedule(data: ModifyScheduleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyScheduleResponse>;
  /** 修改智能擦除模板 {@link ModifySmartEraseTemplateRequest} {@link ModifySmartEraseTemplateResponse} */
  ModifySmartEraseTemplate(data: ModifySmartEraseTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySmartEraseTemplateResponse>;
  /** 修改智能字幕模板 {@link ModifySmartSubtitleTemplateRequest} {@link ModifySmartSubtitleTemplateResponse} */
  ModifySmartSubtitleTemplate(data: ModifySmartSubtitleTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySmartSubtitleTemplateResponse>;
  /** 修改指定时间点截图模板 {@link ModifySnapshotByTimeOffsetTemplateRequest} {@link ModifySnapshotByTimeOffsetTemplateResponse} */
  ModifySnapshotByTimeOffsetTemplate(data: ModifySnapshotByTimeOffsetTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySnapshotByTimeOffsetTemplateResponse>;
  /** 修改媒体传输事件 {@link ModifyStreamLinkEventRequest} {@link ModifyStreamLinkEventResponse} */
  ModifyStreamLinkEvent(data: ModifyStreamLinkEventRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamLinkEventResponse>;
  /** 修改媒体传输 Flow 信息 {@link ModifyStreamLinkFlowRequest} {@link ModifyStreamLinkFlowResponse} */
  ModifyStreamLinkFlow(data: ModifyStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamLinkFlowResponse>;
  /** 修改媒体传输输入 {@link ModifyStreamLinkInputRequest} {@link ModifyStreamLinkInputResponse} */
  ModifyStreamLinkInput(data: ModifyStreamLinkInputRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamLinkInputResponse>;
  /** 修改媒体传输的输出信息 {@link ModifyStreamLinkOutputInfoRequest} {@link ModifyStreamLinkOutputInfoResponse} */
  ModifyStreamLinkOutputInfo(data: ModifyStreamLinkOutputInfoRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamLinkOutputInfoResponse>;
  /** 更新安全组 {@link ModifyStreamLinkSecurityGroupRequest} {@link ModifyStreamLinkSecurityGroupResponse} */
  ModifyStreamLinkSecurityGroup(data: ModifyStreamLinkSecurityGroupRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamLinkSecurityGroupResponse>;
  /** 修改线性组装Channel配置 {@link ModifyStreamPackageLinearAssemblyChannelRequest} {@link ModifyStreamPackageLinearAssemblyChannelResponse} */
  ModifyStreamPackageLinearAssemblyChannel(data: ModifyStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamPackageLinearAssemblyChannelResponse>;
  /** 修改线性组装Program配置 {@link ModifyStreamPackageLinearAssemblyProgramRequest} {@link ModifyStreamPackageLinearAssemblyProgramResponse} */
  ModifyStreamPackageLinearAssemblyProgram(data: ModifyStreamPackageLinearAssemblyProgramRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamPackageLinearAssemblyProgramResponse>;
  /** 修改广告插入配置 {@link ModifyStreamPackageSSAIChannelRequest} {@link ModifyStreamPackageSSAIChannelResponse} */
  ModifyStreamPackageSSAIChannel(data: ModifyStreamPackageSSAIChannelRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamPackageSSAIChannelResponse>;
  /** 修改线性组装Source配置 {@link ModifyStreamPackageSourceRequest} {@link ModifyStreamPackageSourceResponse} */
  ModifyStreamPackageSource(data: ModifyStreamPackageSourceRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamPackageSourceResponse>;
  /** 修改线性组装SourceLocation配置 {@link ModifyStreamPackageSourceLocationRequest} {@link ModifyStreamPackageSourceLocationResponse} */
  ModifyStreamPackageSourceLocation(data: ModifyStreamPackageSourceLocationRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyStreamPackageSourceLocationResponse>;
  /** 修改字幕压制模板 {@link ModifySubtitleEmbedTemplateRequest} {@link ModifySubtitleEmbedTemplateResponse} */
  ModifySubtitleEmbedTemplate(data: ModifySubtitleEmbedTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifySubtitleEmbedTemplateResponse>;
  /** 修改转码模板 {@link ModifyTranscodeTemplateRequest} {@link ModifyTranscodeTemplateResponse} */
  ModifyTranscodeTemplate(data: ModifyTranscodeTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyTranscodeTemplateResponse>;
  /** 修改水印模板 {@link ModifyWatermarkTemplateRequest} {@link ModifyWatermarkTemplateResponse} */
  ModifyWatermarkTemplate(data: ModifyWatermarkTemplateRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWatermarkTemplateResponse>;
  /** 修改关键词样本 {@link ModifyWordSampleRequest} {@link ModifyWordSampleResponse} */
  ModifyWordSample(data: ModifyWordSampleRequest, config?: AxiosRequestConfig): AxiosPromise<ModifyWordSampleResponse>;
  /** 解析直播流处理结果 {@link ParseLiveStreamProcessNotificationRequest} {@link ParseLiveStreamProcessNotificationResponse} */
  ParseLiveStreamProcessNotification(data: ParseLiveStreamProcessNotificationRequest, config?: AxiosRequestConfig): AxiosPromise<ParseLiveStreamProcessNotificationResponse>;
  /** 解析事件通知 {@link ParseNotificationRequest} {@link ParseNotificationResponse} */
  ParseNotification(data: ParseNotificationRequest, config?: AxiosRequestConfig): AxiosPromise<ParseNotificationResponse>;
  /** 发起图片处理 {@link ProcessImageRequest} {@link ProcessImageResponse} */
  ProcessImage(data?: ProcessImageRequest, config?: AxiosRequestConfig): AxiosPromise<ProcessImageResponse>;
  /** 对直播流发起处理 {@link ProcessLiveStreamRequest} {@link ProcessLiveStreamResponse} */
  ProcessLiveStream(data: ProcessLiveStreamRequest, config?: AxiosRequestConfig): AxiosPromise<ProcessLiveStreamResponse>;
  /** 发起媒体处理 {@link ProcessMediaRequest} {@link ProcessMediaResponse} */
  ProcessMedia(data: ProcessMediaRequest, config?: AxiosRequestConfig): AxiosPromise<ProcessMediaResponse>;
  /** 查询混元3D任务结果 {@link QueryHunyuan3DTaskRequest} {@link QueryHunyuan3DTaskResponse} */
  QueryHunyuan3DTask(data?: QueryHunyuan3DTaskRequest, config?: AxiosRequestConfig): AxiosPromise<QueryHunyuan3DTaskResponse>;
  /** 剧集项目查询 {@link QueryProjectRequest} {@link QueryProjectResponse} */
  QueryProject(data?: QueryProjectRequest, config?: AxiosRequestConfig): AxiosPromise<QueryProjectResponse>;
  /** 识别音频 {@link RecognizeAudioRequest} {@link RecognizeAudioResponse} */
  RecognizeAudio(data: RecognizeAudioRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeAudioResponse>;
  /** 智学智能媒体识别 {@link RecognizeMediaForZhiXueRequest} {@link RecognizeMediaForZhiXueResponse} */
  RecognizeMediaForZhiXue(data: RecognizeMediaForZhiXueRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeMediaForZhiXueResponse>;
  /** 重设工作流 {@link ResetWorkflowRequest} {@link ResetWorkflowResponse} */
  ResetWorkflow(data: ResetWorkflowRequest, config?: AxiosRequestConfig): AxiosPromise<ResetWorkflowResponse>;
  /** 开启媒体传输流 {@link StartStreamLinkFlowRequest} {@link StartStreamLinkFlowResponse} */
  StartStreamLinkFlow(data: StartStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<StartStreamLinkFlowResponse>;
  /** 启动线性组装频道 {@link StartStreamPackageLinearAssemblyChannelRequest} {@link StartStreamPackageLinearAssemblyChannelResponse} */
  StartStreamPackageLinearAssemblyChannel(data: StartStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<StartStreamPackageLinearAssemblyChannelResponse>;
  /** 停止媒体传输流 {@link StopStreamLinkFlowRequest} {@link StopStreamLinkFlowResponse} */
  StopStreamLinkFlow(data: StopStreamLinkFlowRequest, config?: AxiosRequestConfig): AxiosPromise<StopStreamLinkFlowResponse>;
  /** 停止线性组装频道 {@link StopStreamPackageLinearAssemblyChannelRequest} {@link StopStreamPackageLinearAssemblyChannelResponse} */
  StopStreamPackageLinearAssemblyChannel(data: StopStreamPackageLinearAssemblyChannelRequest, config?: AxiosRequestConfig): AxiosPromise<StopStreamPackageLinearAssemblyChannelResponse>;
  /** 提交混元3D任务 {@link SubmitHunyuan3DTaskRequest} {@link SubmitHunyuan3DTaskResponse} */
  SubmitHunyuan3DTask(data?: SubmitHunyuan3DTaskRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitHunyuan3DTaskResponse>;
  /** 同步配音 {@link SyncDubbingRequest} {@link SyncDubbingResponse} */
  SyncDubbing(data?: SyncDubbingRequest, config?: AxiosRequestConfig): AxiosPromise<SyncDubbingResponse>;
  /** 同步语音合成 {@link TextToSpeechRequest} {@link TextToSpeechResponse} */
  TextToSpeech(data: TextToSpeechRequest, config?: AxiosRequestConfig): AxiosPromise<TextToSpeechResponse>;
  /** 异步语音合成 {@link TextToSpeechAsyncRequest} {@link TextToSpeechAsyncResponse} */
  TextToSpeechAsync(data: TextToSpeechAsyncRequest, config?: AxiosRequestConfig): AxiosPromise<TextToSpeechAsyncResponse>;
  /** 文本翻译 {@link TextTranslationRequest} {@link TextTranslationResponse} */
  TextTranslation(data: TextTranslationRequest, config?: AxiosRequestConfig): AxiosPromise<TextTranslationResponse>;
  /** 剧集项目更新 {@link UpdateProjectRequest} {@link UpdateProjectResponse} */
  UpdateProject(data: UpdateProjectRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateProjectResponse>;
  /** 更新音色信息 {@link UpdateVoiceRequest} {@link UpdateVoiceResponse} */
  UpdateVoice(data: UpdateVoiceRequest, config?: AxiosRequestConfig): AxiosPromise<UpdateVoiceResponse>;
  /** 提取盲水印 {@link WithdrawsWatermarkRequest} {@link WithdrawsWatermarkResponse} */
  WithdrawsWatermark(data: WithdrawsWatermarkRequest, config?: AxiosRequestConfig): AxiosPromise<WithdrawsWatermarkResponse>;
}

export declare type Versions = ["2019-06-12"];

export default Mps;
