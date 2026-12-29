/// <reference types="node" />

import { AxiosPromise, AxiosRequestConfig } from "axios";

/** 广告文字识别结果 */
declare interface AdvertiseTextDetection {
  /** 识别出的文本行内容 */
  DetectedText?: string;
  /** 置信度 0 ~100 */
  Confidence?: number;
  /** 文本行坐标，以四个顶点坐标表示 */
  Polygon?: Coord[];
  /** 此字段为扩展字段。GeneralBasicOcr接口返回段落信息Parag，包含ParagNo。 */
  AdvancedInfo?: string;
}

/** 航空运输电子客票行程单信息 */
declare interface AirTicketInfo {
  /** 旅客姓名 */
  PassengerName?: string;
  /** 有效身份证件号码 */
  ValidIdNumber?: string;
  /** 签注 */
  Endorsement?: string;
  /** GP单号 */
  NumberOfGPOrder?: string;
  /** 发票号码 */
  ElectronicInvoiceAirTransportReceiptNumber?: string;
  /** 机票详细信息元组 */
  DetailInformationOfAirTicketTuple?: DetailInformationOfAirTicketTupleList[];
  /** 票价 */
  Fare?: string;
  /** 燃油附加费 */
  FuelSurcharge?: string;
  /** 增值税税率 */
  VatRate?: string;
  /** 增值税税额 */
  VatTaxAmount?: string;
  /** 民航发展基金 */
  CivilAviationDevelopmentFund?: string;
  /** 其他税费 */
  OtherTaxes?: string;
  /** 合计 */
  TotalAmount?: string;
  /** 电子客票号码 */
  ElectronicTicketNum?: string;
  /** 验证码 */
  VerificationCode?: string;
  /** 提示信息 */
  PromptInformation?: string;
  /** 保险费 */
  Insurance?: string;
  /** 销售网点代号 */
  AgentCode?: string;
  /** 填开单位 */
  IssueParty?: string;
  /** 填开时间 */
  IssueDate?: string;
  /** 开具状态 */
  IssuingStatus?: string;
  /** 国内国际标识 */
  MarkingOfDomesticOrInternational?: string;
  /** 购买方名称 */
  NameOfPurchaser?: string;
  /** 销售方名称 */
  NameOfSeller?: string;
  /** 统一社会信用代码 */
  UnifiedSocialCreditCodeOfPurchaser?: string;
}

/** 机票行程单 */
declare interface AirTransport {
  /** 发票名称 */
  Title?: string;
  /** 电子客票号码 */
  Number?: string;
  /** 校验码 */
  CheckCode?: string;
  /** 印刷序号 */
  SerialNumber?: string;
  /** 开票日期 */
  Date?: string;
  /** 销售单位代号 */
  AgentCode?: string;
  /** 销售单位代号第一行 */
  AgentCodeFirst?: string;
  /** 销售单位代号第二行 */
  AgentCodeSecond?: string;
  /** 姓名 */
  UserName?: string;
  /** 身份证号 */
  UserID?: string;
  /** 填开单位 */
  Issuer?: string;
  /** 票价 */
  Fare?: string;
  /** 合计税额 */
  Tax?: string;
  /** 燃油附加费 */
  FuelSurcharge?: string;
  /** 民航发展基金 */
  AirDevelopmentFund?: string;
  /** 保险费 */
  Insurance?: string;
  /** 合计金额（小写） */
  Total?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 国内国际标签 */
  DomesticInternationalTag?: string;
  /** 客票生效日期 */
  DateStart?: string;
  /** 有效截止日期 */
  DateEnd?: string;
  /** 签注 */
  Endorsement?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 条目 */
  FlightItems?: FlightItem[];
  /** 提示信息 */
  PromptInformation?: string;
  /** 统一社会信用代码/纳税人识别号 */
  BuyerTaxID?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 发票号码 */
  ReceiptNumber?: string;
  /** 开票状态 */
  InvoiceStatus?: string;
  /** 增值税税率 */
  TaxRate?: string;
  /** 增值税税额 */
  TaxAmount?: string;
}

/** 试题识别结果-答案元素内容 */
declare interface AnswerElement {
  /** 答案是否正确 */
  IsCorrect?: boolean;
  /** 【批改 API 专属特性】当ModelType= yuanbao_correction_model，该字段返回空。通过ResultList. AnswerAnalysis返回题目维度答案解析当ModelType= youtu_correction_model，返回答案维度答案解析 */
  AnswerAnalysis?: string;
  /** 返回正确答案内容。为提升速度算式批改场景默认不输出正确答案 */
  RightAnswer?: string;
}

/** 单题所有答案区域批改信息 */
declare interface AnswerInfo {
  /** 手写答案内容，比如选择题的手写的选项、填空题的手写内容 */
  HandwriteInfo?: string;
  /** 答案是否正确 */
  IsCorrect?: boolean;
  /** 答案分析结果 */
  AnswerAnalysis?: string;
  /** 答案区域的4个角点坐标, 是个长度为8的数组[0,1,2,3,4,5,6,7](0,1) 左上角坐标(2,3) 右上角坐标(4,5) 右下角坐标(6,7) 左下角坐标 */
  HandwriteInfoPositions?: number[] | null;
  /** 返回正确答案内容QuestionConfigMap配置了（“TrueAnswer”：1）才生效返回 */
  RightAnswer?: string;
  /** 返回题目的知识点内容QuestionConfigMap配置了（“KnowledgePoints”：1）才生效返回 */
  KnowledgePoints?: string[] | null;
}

/** 银行回单 */
declare interface BankSlip {
  /** 银行回单信息 */
  BankSlipInfos?: BankSlipInfo[] | null;
  /** 银行回单信息常用字段 */
  CommonBankSlipInfos?: BankSlipInfo[];
}

/** 银行回单识别出的字段 */
declare interface BankSlipInfo {
  /** 识别出的字段名称(关键字)，支持以下字段：付款开户行、收款开户行、付款账号、收款账号、回单类型、回单编号、币种、流水号、凭证号码、交易机构、交易金额、手续费、日期等字段信息。 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段Name对应的字符串结果。 */
  Value?: string;
  /** 文本行在旋转纠正之后的图像中的像素坐标。 */
  Rect?: Rect;
}

/** 汽车票 */
declare interface BusInvoice {
  /** 发票名称 */
  Title?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 发票号码 */
  Number?: string;
  /** 发票代码 */
  Code?: string;
  /** 开票日期 */
  Date?: string;
  /** 乘车时间 */
  TimeGetOn?: string;
  /** 乘车日期 */
  DateGetOn?: string;
  /** 出发车站 */
  StationGetOn?: string;
  /** 到达车站 */
  StationGetOff?: string;
  /** 票价 */
  Total?: string;
  /** 姓名 */
  UserName?: string;
  /** 消费类型 */
  Kind?: string;
  /** 身份证号 */
  UserID?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 乘车地点 */
  PlaceGetOn?: string;
  /** 检票口 */
  GateNumber?: string;
  /** 客票类型 */
  TicketType?: string;
  /** 车型 */
  VehicleType?: string;
  /** 座位号 */
  SeatNumber?: string;
  /** 车次 */
  TrainNumber?: string;
}

/** 名片识别结果 */
declare interface BusinessCardInfo {
  /** 识别出的字段名称（关键字，可能重复，比如多个手机），能识别的字段名为：姓名、英文姓名、英文地址、公司、英文公司、职位、英文职位、部门、英文部门、手机、电话、传真、社交账号、QQ、MSN、微信、微博、邮箱、邮编、网址、公司账号、其他。 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果。 */
  Value?: string;
  /** 文本行在旋转纠正之后的图像中的像素坐标，表示为（左上角x, 左上角y，宽width，高height） */
  ItemCoord?: ItemCoord;
}

/** 非营业执照的营业类证件识别结果，将以结构化形式呈现。 */
declare interface BusinessCertificateInfo {
  /** 识别出的名称 */
  Name?: string;
  /** 识别出的字段名称对应的值 */
  Value?: string;
  /** 坐标 */
  Rect?: Rect;
}

/** 候选字符集(包含候选字Character以及置信度Confidence) */
declare interface CandWord {
  /** 候选字符集的单词信息（包括单词Character和单词置信度confidence） */
  CandWords: Words[];
}

/** 购车发票识别结果 */
declare interface CarInvoiceInfo {
  /** 识别出的字段名称(关键字)，支持以下字段：发票代码、 机打代码、 发票号码、 发动机号码、 合格证号、 机打号码、 价税合计(小写)、 销货单位名称、 身份证号码/组织机构代码、 购买方名称、 销售方纳税人识别号、 购买方纳税人识别号、主管税务机关、 主管税务机关代码、 开票日期、 不含税价(小写)、 吨位、增值税税率或征收率、 车辆识别代号/车架号码、 增值税税额、 厂牌型号、 省、 市、 发票消费类型、 销售方电话、 销售方账号、 产地、 进口证明书号、 车辆类型、 机器编号、备注、开票人、限乘人数、商检单号、销售方地址、销售方开户银行、价税合计、发票类型。 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果。 */
  Value?: string;
  /** 字段在旋转纠正之后的图像中的像素坐标。 */
  Rect?: Rect;
  /** 字段在原图中的四点坐标。 */
  Polygon?: Polygon | null;
}

/** 卡证告警信息返回 */
declare interface CardWarnInfo {
  /** 证件边缘是否完整0：正常1：边缘不完整 */
  BorderCheck?: number;
  /** 证件是否被遮挡0：正常1：有遮挡 */
  OcclusionCheck?: number;
  /** 是否复印0:正常1:复印件 */
  CopyCheck?: number;
  /** 是否屏幕翻拍0:正常1:翻拍 */
  ReshootCheck?: number;
  /** 证件是否有PS0：正常1：有PS */
  PSCheck?: number;
  /** 是否模糊：0:正常1:模糊 */
  BlurCheck?: number;
  /** 模糊分数， 范围：0.0-1.0，分数越高越模糊，建议阈值为0.5 */
  BlurScore?: number;
  /** 是否电子身份证0：否1：是电子身份证 */
  ElectronCheck?: number;
  /** 是否存在反光枚举值：0： 正常1： 反光默认值：0 */
  ReflectCheck?: number;
}

/** 单元格识别结果 */
declare interface CellContent {
  /** 段落编号 */
  ParagNo?: number | null;
  /** 字体大小 */
  WordSize?: number | null;
}

/** 单条推理结果 */
declare interface Choice {
  /** 结果序号，从 0 开始。 */
  Index?: number;
  /** 结束原因，正常完成时为 stop。 */
  FinishReason?: string;
  /** 完整结果消息，同步模式返回。Content 字段为 OCRContent 的 JSON 字符串，客户端需要再做一次 JSON 反序列化。 */
  Message?: ChoiceMessage;
}

/** 推理结果消息 */
declare interface ChoiceMessage {
  /** 固定为 assistant。 */
  Role?: string;
  /** OCRContent 的 JSON 字符串。顶层字段 type 为 general / structured / parsing / deepthink 之一，对应填充 lines / fields / document / answer 字段。详见响应参数示例。 */
  Content?: string;
}

/** 卡证智能分类结果 */
declare interface ClassifyDetectInfo {
  /** 分类名称，包括：身份证、护照、名片、银行卡、行驶证、驾驶证、港澳台通行证、户口本、港澳台来往内地通行证、港澳台居住证、不动产证、营业执照 */
  Name?: string;
  /** 分类类型 */
  Type?: string | null;
  /** 位置坐标 */
  Rect?: Rect;
}

/** 支持模版的单个属性配置 */
declare interface ConfigAdvanced {
  /** 模版的单个属性配置 */
  Scene?: string;
}

/** 卡证字段信息返回值 */
declare interface ContentInfo {
  /** 字段内容 */
  Content?: string;
  /** 结果置信度 */
  Confidence?: number;
  /** 字段是否不完整（value内容）0 字段正常1 字段不完整 */
  IsInComplete?: number;
  /** 字段反光（value内容）0 字段正常1 字段有反光 */
  IsReflect?: number;
  /** 字段是否不完整（key内容）0 字段正常1 字段不完整 */
  IsKeyInComplete?: number;
  /** 字段反光（key内容）0 字段正常1 字段有反光 */
  IsKeyReflect?: number;
}

/** 坐标 */
declare interface Coord {
  /** 横坐标。 */
  X?: number;
  /** 纵坐标。 */
  Y?: number;
}

/** 坐标数组 */
declare interface CoordList {
  /** 左上角坐标。 */
  TopLeft?: Coord;
  /** 右上角坐标。 */
  TopRight?: Coord;
  /** 左下角坐标。 */
  BottomLeft?: Coord;
  /** 右下角坐标。 */
  BottomRight?: Coord;
}

/** 海关进/出口货物报关单 */
declare interface CustomsDeclaration {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字) */
  Content?: OtherInvoiceItem[];
}

/** 海关缴款书 */
declare interface CustomsPaymentReceipt {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字)，支持以下字段： 税号 、纳税人识别号 、纳税人名称 、金额合计大写 、金额合计小写 、填发日期 、税务机关 、填票人。 示例值：纳税人识别号 */
  Content?: OtherInvoiceItem[];
  /** 海关缴款书常用字段 */
  CommonContent?: OtherInvoiceItem[];
}

/** 机票详细信息元组 */
declare interface DetailInformationOfAirTicketTupleList {
  /** 出发站（自） */
  DepartureStation?: string;
  /** 目的地（至） */
  DestinationStation?: string;
  /** 航班 */
  FlightSegment?: string;
  /** 航班 */
  Carrier?: string;
  /** 航班号 */
  Flight?: string;
  /** 座位等级 */
  SeatClass?: string;
  /** 日期 */
  CarrierDate?: string;
  /** 时间 */
  DepartureTime?: string;
  /** 客票级别/客票类别 */
  FareBasis?: string;
  /** 客票生效日期 */
  EffectiveDate?: string;
  /** 有效截止日期 */
  ExpirationDate?: string;
  /** 免费行李 */
  FreeBaggageAllowance?: string;
}

/** 单字在原图中的坐标，以四个顶点坐标表示，以左上角为起点，顺时针返回。 */
declare interface DetectedWordCoordPoint {
  /** 单字在原图中的坐标，以四个顶点坐标表示，以左上角为起点，顺时针返回。 */
  WordCoordinate: Coord[];
}

/** 识别出来的单字信息包括单字（包括单字Character和单字置信度confidence） */
declare interface DetectedWords {
  /** 置信度 0 ~100。 */
  Confidence?: number;
  /** 候选字Character。 */
  Character?: string;
}

/** 全电发票（航空运输电子客票行程单） */
declare interface ElectronicAirTransport {
  /** 发票代码 */
  Code?: string | null;
  /** 发票号码 */
  Number?: string | null;
  /** 开票日期 */
  Date?: string | null;
  /** 金额 */
  Amount?: string | null;
  /** 校验码 */
  CheckCode?: string | null;
  /** 价税合计 */
  Total?: string | null;
  /** 抵扣标志 */
  DeductionMark?: string | null;
  /** 发票状态代码，0正常 1 未更新 2作废 3已红冲 */
  StateCode?: string | null;
  /** 购方识别号 */
  BuyerTaxCode?: string | null;
  /** 购方名称 */
  BuyerName?: string | null;
  /** 合计税额 */
  Tax?: string | null;
  /** 国内国际标识 */
  DomesticInternationalMark?: string | null;
  /** 旅客姓名 */
  PassengerName?: string | null;
  /** 有效身份证件号码 */
  PassengerNo?: string | null;
  /** 电子客票号码 */
  ElectronicNumber?: string | null;
  /** 全电发票（航空运输电子客票行程单）详细信息 */
  ElectronicAirTransportDetails?: ElectronicAirTransportDetail[] | null;
  /** 票价 */
  Fare?: string;
  /** 燃油附加费 */
  FuelSurcharge?: string;
  /** 增值税税额 */
  TaxAmount?: string;
  /** 民航发展基金 */
  DevelopmentFund?: string;
}

/** 全电发票（航空运输电子客票行程单）详细信息 */
declare interface ElectronicAirTransportDetail {
  /** 航段序号 */
  FlightSegment?: string | null;
  /** 始发站 */
  StationGetOn?: string | null;
  /** 目的站 */
  StationGetOff?: string | null;
  /** 承运人 */
  Carrier?: string | null;
  /** 航班号 */
  FlightNumber?: string | null;
  /** 座位等级 */
  SeatLevel?: string | null;
  /** 承运日期 */
  FlightDate?: string | null;
  /** 起飞时间 */
  DepartureTime?: string | null;
  /** 客票级别/客票类别 */
  FareBasis?: string | null;
}

/** 电子发票（机票行程单） */
declare interface ElectronicFlightTicketFull {
  /** 旅客姓名 */
  UserName?: string;
  /** 有效身份证件号码 */
  UserID?: string;
  /** 签注 */
  Endorsement?: string;
  /** GP单号 */
  GPOrder?: string;
  /** 发票号码 */
  Number?: string;
  /** 票价 */
  Fare?: string;
  /** 燃油附加费 */
  FuelSurcharge?: string;
  /** 增值税税率 */
  TaxRate?: string;
  /** 增值税税额 */
  Tax?: string;
  /** 民航发展基金 */
  DevelopmentFund?: string;
  /** 其他税费 */
  OtherTax?: string;
  /** 合计 */
  Total?: string;
  /** 电子客票号码 */
  ElectronicTicketNum?: string;
  /** 验证码 */
  VerificationCode?: string;
  /** 提示信息 */
  PromptInformation?: string;
  /** 保险费 */
  Insurance?: string;
  /** 填开单位 */
  Issuer?: string;
  /** 填开时间 */
  Date?: string;
  /** 国内国际标识 */
  DomesticInternationalTag?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 统一社会信用代码 */
  BuyerTaxID?: string;
  /** 机票详细信息元组 */
  FlightItems?: FlightItemInfo[];
  /** 机票开具状态 */
  InvoiceStatus?: string;
}

/** 其他发票 */
declare interface ElectronicTollSummary {
  /** 发票名称 */
  Title?: string;
  /** 金额 */
  Total?: string;
  /** 列表 */
  Items?: ElectronicTollSummaryItem[];
  /** 表格 */
  TableItems?: ElectronicTollSummaryList[];
  /** 发票日期 */
  Date?: string;
}

/** ElectronicTollSummaryItem */
declare interface ElectronicTollSummaryItem {
  /** 票面key值 */
  Name?: string;
  /** 票面value值 */
  Value?: string;
  /** 字段所在行，下标从0开始，非行字段或未能识别行号的返回-1 */
  Row?: number;
}

/** 其他票Table */
declare interface ElectronicTollSummaryList {
  /** 列表 */
  Items?: ElectronicTollSummaryItem[];
}

/** 全电发票（铁路电子客票） */
declare interface ElectronicTrainTicket {
  /** 购方名称 */
  BuyerName?: string | null;
  /** 购方识别号 */
  BuyerTaxCode?: string | null;
  /** 发票号码 */
  Number?: string | null;
  /** 开票日期 */
  Date?: string | null;
  /** 价税合计（中文大写） */
  TotalCN?: string | null;
  /** 税额 */
  Tax?: string | null;
  /** 业务类型，0：退票，1:售票 */
  ServiceType?: string | null;
  /** 出发时间 */
  TimeGetOn?: string | null;
  /** 车次 */
  TrainNumber?: string | null;
  /** 发票代码 */
  Code?: string | null;
  /** 席别 */
  SeatType?: string | null;
  /** 乘车日期 */
  DateGetOn?: string | null;
  /** 车厢 */
  TrainCabin?: string | null;
  /** 出发站 */
  StationGetOn?: string | null;
  /** 电子客票号 */
  ElectronicNumber?: string | null;
  /** 姓名 */
  PassengerName?: string | null;
  /** 证件号 */
  PassengerNo?: string | null;
  /** 金额 */
  Amount?: string | null;
  /** 到达站 */
  StationGetOff?: string | null;
  /** 税率 */
  TaxRate?: string | null;
  /** 席位 */
  Seat?: string | null;
  /** 价税合计 */
  Total?: string | null;
  /** 校验码 */
  CheckCode?: string | null;
  /** 发票状态代码，0正常 1 未更新 2作废 3已红冲 */
  StateCode?: string | null;
  /** 发票类型 */
  Type?: string | null;
  /** 空调特征 */
  AirConditionerFeature?: string | null;
  /** 票种，不替代 VatInvoice.Type。 */
  TicketType?: string | null;
  /** 原始税率 */
  OriginalTaxRate?: string | null;
  /** 全电发票号码，映射源字段 qdfphm。 */
  FullElectronicNumber?: string;
}

/** 电子发票（火车票） */
declare interface ElectronicTrainTicketFull {
  /** 电子发票类型 */
  TypeOfVoucher?: string;
  /** 电子客票号 */
  ElectronicTicketNum?: string;
  /** 开票日期 */
  Date?: string;
  /** 始发站 */
  StationGetOn?: string;
  /** 到达站 */
  StationGetOff?: string;
  /** 火车号 */
  TrainNumber?: string;
  /** 乘车日期 */
  DateGetOn?: string;
  /** 始发时间 */
  TimeGetOn?: string;
  /** 座位类型 */
  Seat?: string;
  /** 座位号 */
  SeatNumber?: string;
  /** 票价 */
  Fare?: string;
  /** 发票号码 */
  Number?: string;
  /** 身份证号 */
  UserID?: string;
  /** 乘车人姓名 */
  UserName?: string;
  /** 金额 */
  Total?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  Tax?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 统一社会信用代码 */
  BuyerTaxID?: string;
  /** 原发票号码 */
  OriginalNumber?: string;
  /** 标识信息 */
  IDInfo?: string;
}

/** 试题识别结果-元素内容 */
declare interface Element {
  /** 元素内容，当type为figure时该字段内容为图片的位置 */
  Text?: string;
  /** 元素坐标 */
  Coord?: Polygon;
  /** 元素group类型，包括multiple-choice(选择题)、fill-in-the-blank(填空题)、problem-solving(解答题)、arithmetic(算术题) */
  GroupType?: string;
  /** 结果列表 */
  ResultList?: ResultList[] | null;
  /** 元素索引 */
  Index?: number;
  /** 元素所在页单位：页默认值：1 */
  PageIndex?: number;
  /** 批改时答案的额外数据 */
  AnswerElement?: AnswerElement;
}

/** 文本向量化结果 */
declare interface EmbeddingObject {
  /** 输入文本在 Inputs 列表中的索引，从 0 开始。 */
  Index?: number;
  /** 向量化结果，维度由所选模型决定。 */
  Embedding?: number[];
}

/** 敏感数据加密 */
declare interface Encryption {
  /** 有加密需求的用户，接入传入kms的CiphertextBlob（Base64编码），关于数据加密可查阅[敏感数据加密指引](https://cloud.tencent.com/document/product/866/106048)文档。 */
  CiphertextBlob: string | null;
  /** 有加密需求的用户，传入CBC加密的初始向量（客户自定义字符串，长度16字符，Base64编码）。 */
  Iv: string | null;
  /** 加密使用的算法（支持'AES-256-CBC'、'SM4-GCM'），不传默认为'AES-256-CBC' */
  Algorithm?: string | null;
  /** SM4-GCM算法生成的消息摘要（校验消息完整性时使用） */
  TagList?: string[] | null;
  /** 在使用加密服务时，指定要被加密的字段。本接口默认为EncryptedBody */
  EncryptList?: string[] | null;
}

/** 企业证照单个字段的内容 */
declare interface EnterpriseLicenseInfo {
  /** 识别出的字段名称（关键字），不同证件类型可能不同，证件类型包含企业登记证书、许可证书、企业执照、三证合一类证书；支持以下字段：统一社会信用代码、法定代表人、公司名称、公司地址、注册资金、企业类型、经营范围、成立日期、有效期、开办资金、经费来源、举办单位等； */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段Name对应的字符串结果。 */
  Value?: string;
}

/** 用于展示抽取出的信息 */
declare interface FieldsInfo {
  /** 用户自定义的提取字段名。 */
  KeyName?: string;
  /** 用户自定义的提取字段名的提示词。 */
  KeyPrompt?: string;
  /** 出参字段对应的值。 */
  KeyValue?: string;
  /** 出参类型。注：与入参对应同个值。 */
  KeyType?: number;
  /** 文本行坐标，以四个顶点坐标表示。注：仅当入参EnableCoord不为null时生效，默认是false。 */
  Polygon?: CoordList;
  /** 嵌套FieldsInfo结构，仅当KeyType=1时有效。 */
  SubItems?: SubItemGroup[];
}

/** 财务票据查验返回结果 */
declare interface FinancialBill {
  /** 票据代码 */
  Code?: string | null;
  /** 票据号码 */
  Number?: string | null;
  /** 缴款人纳税识别号 */
  BuyerTaxID?: string | null;
  /** 校验码 */
  CheckCode?: string | null;
  /** 缴款人 */
  Buyer?: string | null;
  /** 开票日期 */
  Date?: string | null;
  /** 收款单位 */
  SellerCompany?: string | null;
  /** 复核人 */
  Reviewer?: string | null;
  /** 收款人 */
  Seller?: string | null;
  /** 票据名称 */
  Title?: string | null;
  /** 金额合计 */
  Total?: string | null;
  /** 金额合计中文大写 */
  TotalCn?: string | null;
  /** 冲红 */
  RushRedStateCode?: string | null;
  /** 冲红日期 */
  RushRedDate?: string | null;
  /** 冲红时间 */
  RushRedTime?: string | null;
  /** 冲红原因 */
  RushRedReason?: string | null;
  /** 项目明细 */
  FinancialBillItems?: FinancialBillItem[] | null;
  /** 项目清单 */
  FinancialBillItemDetails?: FinancialBillItemDetails[] | null;
}

/** 财务票据查验返回结果-项目明细 */
declare interface FinancialBillItem {
  /** 项目编号 */
  ItemID?: string | null;
  /** 项目名称 */
  Name?: string | null;
  /** 单位 */
  Unit?: string | null;
  /** 数量 */
  Quantity?: string | null;
  /** 规格标准 */
  Standard?: string | null;
  /** 金额 */
  Total?: string | null;
  /** 项目序号 */
  SerialNumber?: string | null;
  /** 备注 */
  Remark?: string | null;
}

/** 财务票据查验返回结果-项目清单 */
declare interface FinancialBillItemDetails {
  /** 项目编号 */
  ItemID?: string | null;
  /** 项目名称 */
  Name?: string | null;
  /** 单位 */
  Unit?: string | null;
  /** 数量 */
  Quantity?: string | null;
  /** 规格标准 */
  Standard?: string | null;
  /** 金额 */
  Total?: string | null;
  /** 项目序号 */
  SerialNumber?: string | null;
  /** 备注 */
  Remark?: string | null;
}

/** 机票行程卡条目 */
declare interface FlightItem {
  /** 出发航站楼 */
  TerminalGetOn?: string;
  /** 到达航站楼 */
  TerminalGetOff?: string;
  /** 承运人 */
  Carrier?: string;
  /** 航班号 */
  FlightNumber?: string;
  /** 座位等级 */
  Seat?: string;
  /** 乘机日期 */
  DateGetOn?: string;
  /** 乘机时间 */
  TimeGetOn?: string;
  /** 出发站 */
  StationGetOn?: string;
  /** 到达站 */
  StationGetOff?: string;
  /** 免费行李 */
  Allow?: string;
  /** 客票级别/客票类别 */
  FareBasis?: string;
}

/** 机票详细信息元组 */
declare interface FlightItemInfo {
  /** 出发站 */
  TerminalGetOn?: string;
  /** 到达站 */
  TerminalGetOff?: string;
  /** 承运人 */
  Carrier?: string;
  /** 航班号 */
  FlightNumber?: string;
  /** 座位等级 */
  Seat?: string;
  /** 乘机日期 */
  DateGetOn?: string;
  /** 乘机时间 */
  TimeGetOn?: string;
  /** 客票级别/客票类别 */
  FareBasis?: string;
  /** 免费行李额 */
  Allow?: string;
  /** 客票生效日期 */
  DateStart?: string;
  /** 有效截止日期 */
  DateEnd?: string;
}

/** 通用卡证鉴伪告警信息 */
declare interface GeneralCardWarnInfo {
  /** 是否存在该告警 */
  IsWarn?: boolean;
  /** 风险程度 */
  RiskConfidence?: number;
  /** 告警位置四点坐标 */
  Polygon?: Polygon[];
}

/** 通用机打发票条目 */
declare interface GeneralMachineItem {
  /** 项目名称 */
  Name?: string;
  /** 规格型号 */
  Specification?: string;
  /** 单位 */
  Unit?: string;
  /** 数量 */
  Quantity?: string;
  /** 单价 */
  Price?: string;
  /** 金额 */
  Total?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  Tax?: string;
}

/** 组在图中的序号 */
declare interface GroupInfo {
  /** 每一行的元素 */
  Groups?: LineInfo[];
}

/** 身份证配置信息 */
declare interface IDCardConfig {
  /** 复印件告警，默认为false */
  CopyWarn?: boolean;
  /** 边框和框内遮挡告警，默认为false */
  BorderCheckWarn?: boolean;
  /** 翻拍告警，默认为false */
  ReshootWarn?: boolean;
  /** 疑似存在PS痕迹告警，默认为false */
  DetectPsWarn?: boolean;
  /** 临时身份证告警，默认为false */
  TempIdWarn?: boolean;
  /** 身份证有效日期不合法告警，默认为false */
  InvalidDateWarn?: boolean;
  /** 是否开启反光检测，默认为false */
  ReflectWarn?: boolean;
  /** 是否开启头像剪切 */
  CropPortrait?: boolean;
}

/** 身份证信息返回 */
declare interface IDCardInfo {
  /** 姓名（人像面） */
  Name?: ContentInfo;
  /** 性别（人像面） */
  Sex?: ContentInfo;
  /** 民族（人像面） */
  Nation?: ContentInfo;
  /** 出生日期（人像面） */
  Birth?: ContentInfo;
  /** 地址（人像面） */
  Address?: ContentInfo;
  /** 公民身份号码（人像面） */
  IdNum?: ContentInfo;
  /** 发证机关（国徽面） */
  Authority?: ContentInfo;
  /** 证件有效期（国徽面） */
  ValidDate?: ContentInfo;
  /** WarnInfos，告警信息 */
  WarnInfos?: CardWarnInfo;
  /** IdCard，裁剪后身份证照片的base64编码，请求 EnableCropImage 时返回； */
  CardImage?: ContentInfo;
  /** Portrait，身份证头像照片的base64编码，请求 EnablePortrait 时返回； */
  PortraitImage?: ContentInfo;
}

/** 身份证ocr信息结果 */
declare interface IDCardInfoResult {
  /** 警告代码 */
  WarnCodes?: number[] | null;
  /** 地址（人像面） */
  Address?: string | null;
  /** 发证机关（国徽面） */
  Authority?: string | null;
  /** 出生日期（人像面） */
  Birth?: string | null;
  /** 身份证号（人像面） */
  IdNum?: string | null;
  /** 名字（人像面） */
  Name?: string | null;
  /** 民族（人像面） */
  Nation?: string | null;
  /** 性别（人像面） */
  Sex?: string | null;
  /** 证件有效期（国徽面） */
  ValidDate?: string | null;
  /** 请求的id */
  RequestId?: string | null;
  /** 错误码 */
  ErrorCode?: string | null;
  /** 错误信息 */
  ErrorMessage?: string | null;
  /** 原图地址 */
  ImageUrl?: string;
  /** 身份证头像照片的地址（人像面） */
  PortraitUrl?: string;
  /** 整型错误码 */
  IntErrorCode?: number;
}

/** IDCardResult */
declare interface IDCardResult {
  /** 正面结果 */
  Front?: IDCardInfoResult | null;
  /** 反面结果 */
  Back?: IDCardInfoResult | null;
}

/** 头像位置坐标 */
declare interface ImageCoordinates {
  /** 头像左上角横坐标 */
  X?: number | null;
  /** 头像左上角纵坐标 */
  Y?: number | null;
  /** 头像框宽度单位：px */
  Width?: number | null;
  /** 头像框高度单位：px */
  Height?: number | null;
}

/** 图片分辨率信息 */
declare interface ImageSize {
  /** 图片的宽，单位像素 */
  Width?: number | null;
  /** 图片的高，单位像素 */
  Height?: number | null;
}

/** 用于统计token数 */
declare interface InputTokensDetailsObject {
  /** 文本输入消耗的 token 数。 */
  TextTokens?: number;
  /** 图片输入消耗的 token 数。 */
  ImageTokens?: number;
  /** 视频输入消耗的 token 数。 */
  VideoTokens?: number;
}

/** 票据检测结果 */
declare interface InvoiceDetectInfo {
  /** 识别出的图片在混贴票据图片中的旋转角度。 */
  Angle?: number;
  /** 识别出的图片所属的票据类型。-1：未知类型0：出租车发票1：定额发票2：火车票3：增值税发票4：客运限额发票5：机票行程单6：酒店账单7：完税证明8：通用机打发票9：汽车票10：轮船票11：增值税发票（卷票 ）12：购车发票13：过路过桥费发票14：购物小票 */
  Type?: number;
  /** 识别出的图片在混贴票据图片中的位置信息。与Angel结合可以得出原图位置，组成RotatedRect((X+0.5\*Width,Y+0.5\*Height), (Width, Height), Angle)，详情可参考OpenCV文档。 */
  Rect?: Rect;
  /** 入参 ReturnImage 为 True 时返回 Base64 编码后的图片。 */
  Image?: string | null;
}

/** 混贴票据单张发票识别信息 */
declare interface InvoiceItem {
  /** 识别结果。OK：表示识别成功；FailedOperation.UnsupportedInvoice：表示不支持识别；FailedOperation.UnKnowError：表示识别失败；其它错误码见各个票据接口的定义。 */
  Code?: string;
  /** 识别出的图片所属的票据类型。-1：未知类型0：出租车发票1：定额发票2：火车票3：增值税发票5：机票行程单8：通用机打发票9：汽车票10：轮船票11：增值税发票（卷票）12：购车发票13：过路过桥费发票15：非税发票16：全电发票17：医疗发票18：完税凭证19：海关缴款书20：银行回单 */
  Type?: number;
  /** 该发票在原图片中的四点坐标。 */
  Polygon?: Polygon;
  /** 识别出切图后各图片的旋转角度。 */
  Angle?: number;
  /** 识别到的内容。 */
  SingleInvoiceInfos?: SingleInvoiceItem;
  /** 发票处于识别图片或PDF文件中的页码，默认从1开始。 */
  Page?: number;
  /** 发票详细类型，详见票据识别（高级版）接口文档说明中 SubType 返回值说明 */
  SubType?: string;
  /** 发票类型描述，详见票据识别（高级版）接口文档说明中 TypeDescription 返回值说明 */
  TypeDescription?: string;
  /** 切割单图文件，Base64编码后的切图后的图片文件，开启 EnableCutImage 后进行返回 */
  CutImage?: string;
  /** 发票详细类型描述，详见上方 SubType 返回值说明 */
  SubTypeDescription?: string;
  /** 该发票中所有字段坐标信息。包括字段英文名称、字段值所在位置四点坐标、字段所属行号，具体内容请点击左侧链接。字段在原始图的坐标可以根据Polygon转换得出。 */
  ItemPolygon?: ItemPolygonInfo[];
  /** 二维码数据。 */
  QRCode?: string;
  /** 印章信息 */
  InvoiceSealInfo?: InvoiceSealInfo;
}

/** 印章信息 */
declare interface InvoiceSealInfo {
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: string;
  /** 是否有监制印章（0：没有，1：有） */
  SupervisionSealMark?: string;
  /** 公司印章信息 */
  CompanySealMarkInfo?: string[];
  /** 监制印章信息 */
  SupervisionSealMarkInfo?: string[];
}

/** 文本行在旋转纠正之后的图像中的像素坐标，表示为（左上角x, 左上角y，宽width，高height） */
declare interface ItemCoord {
  /** 左上角x。 */
  X: number;
  /** 左上角y。 */
  Y: number;
  /** 宽width。单位：px */
  Width: number;
  /** 高height。单位：px */
  Height: number;
}

/** 文档智能元素组 */
declare interface ItemInfo {
  /** key信息组 */
  Key?: Key | null;
  /** Value信息组 */
  Value?: Value | null;
  /** 返回这个字段是否比对审核通过默认值：false */
  AuditResult?: boolean;
}

/** 自定义抽取需要的字段名称、字段类型、字段提示词。 */
declare interface ItemNames {
  /** 自定义抽取功能需返回的字段名称。 */
  KeyName?: string;
  /** 默认 0；0表示kv对 1表示 表格字段。 */
  KeyType?: number;
  /** 抽取字段的描述内容。 */
  KeyPrompt?: string;
  /** 自定义字段对应期望的值内容（这个一般需要对字段审核比对才需要输入）。 */
  KeyExpectedValue?: string;
  /** 自定义字段审核比对的规则prompt。比如keyname是姓名，KeyExpectedValue 张三，KeyAuditPrompt设置为“字符需要完全匹配则审核返回正确”/“字符匹配90%就审核返回正确” */
  KeyAuditPrompt?: string;
}

/** 发票字段坐标信息。包括字段英文名称、字段值所在位置的四点坐标、字段所属行号，具体内容请点击左侧链接。 */
declare interface ItemPolygonInfo {
  /** 发票的英文字段名称（如Title） */
  Key?: string;
  /** 字段值所在位置的四点坐标 */
  Polygon?: Polygon;
  /** 字段属于第几行，用于相同字段的排版，如发票明细表格项目，普通字段使用默认值为-1，表示无列排版。 */
  Row?: number;
}

/** key信息组 */
declare interface Key {
  /** 自动识别的字段名称 */
  AutoName?: string;
  /** 定义的字段名称（传key的名称） */
  ConfigName?: string | null;
}

/** 全部车牌信息 */
declare interface LicensePlateInfo {
  /** 识别出的车牌号码。 */
  Number?: string;
  /** 置信度，0 - 100 之间。 */
  Confidence?: number;
  /** 文本行在原图片中的像素坐标框。 */
  Rect?: Rect;
  /** 识别出的车牌颜色，目前支持颜色包括 “白”、“黑”、“蓝”、“绿“、“黄”、“黄绿”、“临牌”、“喷漆”、“其它”。 */
  Color?: string;
  /** 车牌类别， 如： 标准实体车牌、非标准实体车牌、临牌、喷漆车牌 */
  LicensePlateCategory?: string;
}

/** 按行输出，行序号 */
declare interface LineInfo {
  /** 每行的一个元素 */
  Lines?: ItemInfo[];
}

/** 用于展示结构化提取出的结果与输入给模型的提示词和模型的输出 */
declare interface ListInfo {
  /** 推理任务的完整提示词。注：仅当QueryType=1/2/3时有效，否则返回为null。 */
  QueryInfo?: string;
  /** 根据QueryType对应任务的返回内容。注：仅当QueryType=1/2/3时有效，其他情况为null。 */
  Answer?: string;
  /** 结构化提取结果。注：仅当QueryType=4时有效，否则返回null。 */
  ExtractFields?: FieldsInfo[];
  /** 检测到的文本信息，包括内容、坐标以及旋转纠正后的坐标等，具体内容请参见 TextDetection。注：仅当QueryType=0时TextDetections不为空，否则返回null。 */
  TextDetections?: TextDetection[];
}

/** 通用机打发票 */
declare interface MachinePrintedInvoice {
  /** 发票名称 */
  Title?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 时间 */
  Time?: string;
  /** 校验码 */
  CheckCode?: string;
  /** 密码区 */
  Ciphertext?: string;
  /** 种类 */
  Category?: string;
  /** 税前金额 */
  PretaxAmount?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 合计税额 */
  Tax?: string;
  /** 行业分类 */
  IndustryClass?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 销售方纳税人识别号 */
  SellerTaxID?: string;
  /** 销售方地址电话 */
  SellerAddrTel?: string;
  /** 销售方银行账号 */
  SellerBankAccount?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方纳税人识别号 */
  BuyerTaxID?: string;
  /** 购买方地址电话 */
  BuyerAddrTel?: string;
  /** 购买方银行账号 */
  BuyerBankAccount?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 是否为浙江/广东通用机打发票（0：没有，1：有） */
  ElectronicMark?: number;
  /** 开票人 */
  Issuer?: string;
  /** 收款人 */
  Receiptor?: string;
  /** 复核人 */
  Reviewer?: string;
  /** 备注 */
  Remark?: string;
  /** 经办人支付信息 */
  PaymentInfo?: string;
  /** 经办人取票用户 */
  TicketPickupUser?: string;
  /** 经办人商户号 */
  MerchantNumber?: string;
  /** 经办人订单号 */
  OrderNumber?: string;
  /** 条目 */
  GeneralMachineItems?: GeneralMachineItem[];
}

/** 港澳台来往内地通行证背面字段信息 */
declare interface MainlandTravelPermitBackInfos {
  /** String	证件类别， 如：台湾居民来往大陆通行证、港澳居民来往内地通行证。 */
  Type?: string | null;
  /** 卡证背面的中文姓名 */
  Name?: string | null;
  /** 卡证背面的身份证号码 */
  IDNumber?: string | null;
  /** 历史通行证号码 */
  HistoryNumber?: string | null;
}

/** 作文批改建议 */
declare interface MarkEssaySuggestions {
  /** 作文批改序号 */
  ID?: number;
  /** 批改类型：主要包括：词汇、语句 */
  Type?: string;
  /** 子类型，基于Type返回二级类型词汇： 错别字、使用拼音、词语误用、词语冗余、词汇贫乏、多字/漏字语句：语法硬伤、逻辑问题、表达不佳、标点误用、优美句子 */
  SubType?: string;
  /** 原文内容 */
  Origin?: string;
  /** 批改后的内容 */
  Replace?: string;
  /** 点评内容 */
  Message?: string;
  /** array[][]二维数组，原文内容可能存在跨行的句子，会有多组坐标返回切图区域的4个角点坐标, 是个长度为8的数组[0,1,2,3,4,5,6,7](0,1) 左上角坐标(2,3) 右上角坐标(4,5) 右下角坐标(6,7) 左下角坐标 */
  Positions?: Positions[];
}

/** 整张试卷所有题目批改信息 */
declare interface MarkInfo {
  /** 题目的题干信息 */
  MarkItemTitle?: string;
  /** 批改答案列表（每个小题存在多个答案，比如多个填空区域答案，循序按照从左到右，从上到下排列） */
  AnswerInfos?: AnswerInfo[];
  /** 嵌套题目结构（如果有多层嵌套则会返回子题信息，如果没有嵌套题目则返回空） */
  MarkInfos?: MarkInfo[];
  /** 题干坐标单位：px */
  QuestionPositions?: number[];
  /** 题干插图坐标列表，每个元素包含一张插图的4个角点坐标 */
  QuestionImagePositions?: Positions[];
  /** 题目级正确答案（步骤批改时使用，包含完整解题步骤） */
  RightAnswer?: string;
  /** 学科（如语文、数学、英语） */
  Subject?: string;
  /** 题型（如选择题、填空题、计算题、应用题、判断题、作文题） */
  QuestionType?: string;
}

/** 医疗票据信息 */
declare interface MedicalInvoice {
  /** 发票名称 */
  Title?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 开票日期 */
  Date?: string;
  /** 校验码 */
  CheckCode?: string;
  /** 发票属地 */
  Place?: string;
  /** 复核人 */
  Reviewer?: string;
}

/** 医疗发票识别结果 */
declare interface MedicalInvoiceInfo {
  /** 医疗发票识别结果条目 */
  MedicalInvoiceItems: MedicalInvoiceItem[];
}

/** 医疗发票识别结果 */
declare interface MedicalInvoiceItem {
  /** 识别出的字段名称分类name票据基本信息发票名称票据代码票据号码电子票据代码电子票据号码交款人统一社会信用代码校验码交款人开票日期收款单位复核人收款人业务流水号门诊号就诊日期医疗机构类型医保类型医保编号性别医保统筹基金支付其他支付个人账户支付个人现金支付个人自付个人自费病历号住院号住院科别住院时间预缴金额补缴金额退费金额发票属地发票类型总金额总金额大写总金额小写收费大项大项名称大项金额收费细项项目名称数量单位金额备注票据其他信息入院时间出院时间住院天数自付二自付一起付金额超封顶金额自费本次医保范围内金额累计医保内范围金额门诊大额支付残军补助支付年度门诊大额累计支付单位补充险[原公疗]支付社会保障卡号姓名交易流水号本次支付后个人账户余额基金支付现金支付复核自负结算方式医保统筹/公医记账其他个人支付金额欠费退休补充支付医院类型退款补收附加支付分类自负其它预交款个人缴费 */
  Name: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果 */
  Content: string;
  /** 识别出的文本行四点坐标 */
  Vertex: Polygon | null;
  /** 识别出的文本行在旋转纠正之后的图像中的像素坐标 */
  Coord: Rect | null;
}

/** 对话消息 */
declare interface Message {
  /** 角色，支持：system、user、assistant。- system：系统提示词；- user：用户提示词+图片输入；- assistant：预留给未来多轮对话，当前请求中会被忽略。 */
  Role?: string;
  /** 纯文本内容。与 Contents 二选一；若同时传递，Contents 优先。 */
  Content?: string | null;
  /** 多模态内容数组，支持文本+图片组合。与 Content 二选一；若同时传递，Contents 优先。推荐使用。 */
  Contents?: MessageContent[] | null;
}

/** 多模态消息元素 */
declare interface MessageContent {
  /** 元素类型，支持：text、image_url。 */
  Type?: string;
  /** 文本内容，当 Type=text 时必填。 */
  Text?: string | null;
  /** 图片引用，当 Type=image_url 时必填。 */
  ImageUrl?: MessageImageUrl | null;
}

/** 图片引用 */
declare interface MessageImageUrl {
  /** 图片 URL 或 Base64 Data URI。- HTTP(S) URL：如 https://host/path/image.jpg，不允许内网地址；- Base64 Data URI：如 data:image/png;base64,iVBORw0KGgo...；- 支持格式：PNG、JPG、JPEG、BMP、WEBP、TIFF；- 文件大小：≤ 10 MB；- 单边分辨率：20 ~ 10000 px；- 单次请求图片数：≤ 1 张。 */
  Url?: string;
}

/** 混贴票据单张发票识别信息 */
declare interface MixedInvoiceItem {
  /** 识别结果。OK：表示识别成功；FailedOperation.UnsupportedInvioce：表示不支持识别；FailedOperation.UnKnowError：表示识别失败；其它错误码见各个票据接口的定义。 */
  Code?: string;
  /** 识别出的图片所属的票据类型。-1：未知类型0：出租车发票1：定额发票2：火车票3：增值税发票5：机票行程单8：通用机打发票9：汽车票10：轮船票11：增值税发票（卷票）12：购车发票13：过路过桥费发票15：非税发票16：全电发票 */
  Type?: number;
  /** 识别出的图片在混贴票据图片中的位置信息。与Angel结合可以得出原图位置，组成RotatedRect((X+0.5\*Width,Y+0.5\*Height), (Width, Height), Angle)，详情可参考OpenCV文档。 */
  Rect?: Rect;
  /** 识别出的图片在混贴票据图片中的旋转角度。 */
  Angle?: number;
  /** 识别到的内容。 */
  SingleInvoiceInfos?: SingleInvoiceInfo[];
  /** 发票处于识别图片或PDF文件中的页教，默认从1开始。 */
  Page?: number;
}

/** 机动车销售统一发票 */
declare interface MotorVehicleSaleInvoice {
  /** 发票名称 */
  Title?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 税前金额 */
  PretaxAmount?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 销售方单位代码 */
  SellerTaxID?: string;
  /** 销售方电话 */
  SellerTel?: string;
  /** 销售方地址 */
  SellerAddress?: string;
  /** 销售方开户行 */
  SellerBank?: string;
  /** 销售方银行账号 */
  SellerBankAccount?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方纳税人识别号 */
  BuyerTaxID?: string;
  /** 购买方身份证号码/组织机构代码 */
  BuyerID?: string;
  /** 主管税务机关 */
  TaxAuthorities?: string;
  /** 主管税务机关代码 */
  TaxAuthoritiesCode?: string;
  /** 车辆识别代码 */
  VIN?: string;
  /** 厂牌型号 */
  VehicleModel?: string;
  /** 发动机号码 */
  VehicleEngineCode?: string;
  /** 合格证号 */
  CertificateNumber?: string;
  /** 商检单号 */
  InspectionNumber?: string;
  /** 机器编号 */
  MachineID?: string;
  /** 车辆类型 */
  VehicleType?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 合计税额 */
  Tax?: string;
  /** 税率 */
  TaxRate?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 吨位 */
  Tonnage?: string;
  /** 备注 */
  Remark?: string;
  /** 发票联次 */
  FormType?: string;
  /** 发票联名 */
  FormName?: string;
  /** 开票人 */
  Issuer?: string;
  /** 进口证明书号 */
  TaxNum?: string;
  /** 完税凭证号码 */
  TaxPayNum?: string;
  /** 税控码 */
  TaxCode?: string;
  /** 限乘人数 */
  MaxPeopleNum?: string;
  /** 产地 */
  Origin?: string;
  /** 机打发票代码 */
  MachineCode?: string;
  /** 机打发票号码 */
  MachineNumber?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
}

/** 非税收入 */
declare interface NonTaxIncomeBill {
  /** 发票名称 */
  Title?: string;
  /** 发票号码 */
  Number?: string;
  /** 发票代码 */
  Code?: string;
  /** 校验码 */
  CheckCode?: string;
  /** 开票日期 */
  Date?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 交款人名称 */
  Buyer?: string;
  /** 交款人纳税人识别号 */
  BuyerTaxID?: string;
  /** 收款人名称 */
  Seller?: string;
  /** 收款单位名称 */
  SellerCompany?: string;
  /** 备注 */
  Remark?: string;
  /** 币种 */
  CurrencyCode?: string;
  /** 复核人 */
  Reviewer?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 其他信息 */
  OtherInfo?: string;
  /** 缴款码 */
  PaymentCode?: string;
  /** 执收单位编码 */
  ReceiveUnitCode?: string;
  /** 执收单位名称 */
  Receiver?: string;
  /** 经办人 */
  Operator?: string;
  /** 付款人账号 */
  PayerAccount?: string;
  /** 付款人开户银行 */
  PayerBank?: string;
  /** 收款人账号 */
  ReceiverAccount?: string;
  /** 收款人开户银行 */
  ReceiverBank?: string;
  /** 条目 */
  NonTaxItems?: NonTaxItem[];
  /** 票据名称 */
  BillName?: string;
}

/** 非税收入条目 */
declare interface NonTaxItem {
  /** 项目编码 */
  ItemID?: string;
  /** 项目名称 */
  Name?: string;
  /** 单位 */
  Unit?: string;
  /** 数量 */
  Quantity?: string;
  /** 标准 */
  Standard?: string;
  /** 金额 */
  Total?: string;
}

/** ocr结果信息 */
declare interface OCRResult {
  /** 身份证结果 */
  IDCardResult?: IDCardResult | null;
}

/** 网约车行程单 */
declare interface OnlineTaxiItinerary {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称 */
  Content?: OnlineTaxiItineraryInfo[];
}

/** 网约车行程单识别结果 */
declare interface OnlineTaxiItineraryInfo {
  /** 识别出的字段名称(关键字)，支持以下字段：发票代码、 机打代码、 发票号码、 发动机号码、 合格证号、 机打号码、 价税合计(小写)、 销货单位名称、 身份证号码/组织机构代码、 购买方名称、 销售方纳税人识别号、 购买方纳税人识别号、主管税务机关、 主管税务机关代码、 开票日期、 不含税价(小写)、 吨位、增值税税率或征收率、 车辆识别代号/车架号码、 增值税税额、 厂牌型号、 省、 市、 发票消费类型、 销售方电话、 销售方账号、 产地、 进口证明书号、 车辆类型、 机器编号、备注、开票人、限乘人数、商检单号、销售方地址、销售方开户银行、价税合计、发票类型。 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果。 */
  Value?: string;
  /** 字段所在行，下标从0开始，非行字段或未能识别行号的返回-1 */
  Row?: number;
}

/** 其他发票 */
declare interface OtherInvoice {
  /** 发票名称 */
  Title?: string;
  /** 金额 */
  Total?: string;
  /** 列表 */
  OtherInvoiceListItems?: OtherInvoiceItem[];
  /** 表格 */
  OtherInvoiceTableItems?: OtherInvoiceList[];
  /** 发票日期 */
  Date?: string;
}

/** OtherInvoiceItem */
declare interface OtherInvoiceItem {
  /** 票面key值 */
  Name?: string;
  /** 票面value值 */
  Value?: string;
}

/** 其他票Table */
declare interface OtherInvoiceList {
  /** 列表 */
  OtherInvoiceItemList?: OtherInvoiceItem[];
}

/** 海外发票 */
declare interface OverseasInvoice {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字) */
  Content?: OtherInvoiceItem[];
}

/** 通行费发票信息 */
declare interface PassInvoiceInfo {
  /** 通行费车牌号；数电通行费源字段 cph 写入该字段。 */
  NumberPlate?: string;
  /** 通行费类型；数电通行费源字段 cllx 写入该字 */
  Type?: string;
  /** 通行日期起 */
  PassDateBegin?: string;
  /** 通行日期止 */
  PassDateEnd?: string;
  /** 税收分类编码 */
  TaxClassifyCode?: string;
}

/** 信息区证件内容 */
declare interface PassportRecognizeInfos {
  /** 证件类型（护照信息页识别结果） */
  Type?: string;
  /** 发行国家（护照信息页识别结果） */
  IssuingCountry?: string;
  /** 护照号码（护照信息页识别结果） */
  PassportID?: string;
  /** 姓（护照信息页识别结果） */
  Surname?: string;
  /** 名（护照信息页识别结果） */
  GivenName?: string;
  /** 姓名（护照信息页识别结果） */
  Name?: string;
  /** 国籍信息（护照信息页识别结果） */
  Nationality?: string;
  /** 出生日期（护照信息页识别结果） */
  DateOfBirth?: string;
  /** 性别（护照信息页识别结果） */
  Sex?: string;
  /** 发行日期（护照信息页识别结果） */
  DateOfIssuance?: string;
  /** 截止日期（护照信息页识别结果） */
  DateOfExpiration?: string;
  /** 持证人签名（护照信息页识别结果）仅中国大陆护照支持返回此字段，港澳台及境外护照不支持 */
  Signature?: string;
  /** 签发地点（护照信息页识别结果）仅中国大陆护照支持返回此字段，港澳台及境外护照不支持 */
  IssuePlace?: string;
  /** 签发机关（护照信息页识别结果）仅中国大陆护照支持返回此字段，港澳台及境外护照不支持 */
  IssuingAuthority?: string;
  /** 出生地（护照信息页识别结果） */
  BirthPlace?: string;
}

/** 外国人永久居留证信息返回 */
declare interface PermanentResidencePermitInfo {
  /** 姓名（人像面） */
  Name?: ContentInfo;
  /** 性别（人像面） */
  Sex?: ContentInfo;
  /** 民族（人像面） */
  Nation?: ContentInfo;
  /** 出生日期（人像面） */
  Birth?: ContentInfo;
  /** 地址（人像面） */
  Address?: ContentInfo;
  /** 公民身份号码（人像面） */
  IdNum?: ContentInfo;
  /** 发证机关（国徽面） */
  Authority?: ContentInfo;
  /** 证件有效期（国徽面） */
  ValidDate?: ContentInfo;
  /** WarnInfos，告警信息 */
  WarnInfos?: CardWarnInfo;
  /** IdCard，裁剪后身份证照片的base64编码，请求 EnableCropImage 时返回； */
  CardImage?: ContentInfo;
  /** Portrait，身份证头像照片的base64编码，请求 EnablePortrait 时返回； */
  PortraitImage?: ContentInfo;
  /** 持证人持有号码，外国人永久居留证 返回该字段 */
  HolderNum?: ContentInfo;
  /** 国籍，外国人永久居留证 返回该字段 */
  Nationality?: ContentInfo;
  /** 英文名示例值：Ming Li */
  EnName?: ContentInfo;
}

/** 文本的坐标，以四个顶点坐标表示注意：此字段可能返回 null，表示取不到有效值 */
declare interface Polygon {
  /** 左上顶点坐标 */
  LeftTop?: Coord;
  /** 右上顶点坐标 */
  RightTop?: Coord;
  /** 右下顶点坐标 */
  RightBottom?: Coord;
  /** 左下顶点坐标 */
  LeftBottom?: Coord;
}

/** 头像照片和坐标 */
declare interface PortraitImageInfo {
  /** 头像 */
  PortraitImage?: string | null;
  /** 头像坐标 */
  ImageCoordinates?: ImageCoordinates | null;
}

/** 这是OCR在高精度识别下返回的坐标值，采用的是由一个数组表示4个顶点的坐标构成，如[0,1,2,3,4,5,6,7]- (0,1) 左上角坐标- (2,3) 右上角坐标- (4,5) 右下角坐标- (6,7) 左下角坐标 */
declare interface Positions {
  /** 这是OCR在高精度识别下返回的坐标值，采用的是由一个数组表示4个顶点的坐标构成，如[0,1,2,3,4,5,6,7]- (0,1) 左上角坐标- (2,3) 右上角坐标- (4,5) 右下角坐标- (6,7) 左下角坐标 */
  Position?: number[];
}

/** 图片大小 */
declare interface QrcodeImgSize {
  /** 宽 */
  Wide?: number;
  /** 高 */
  High?: number;
}

/** 二维码/条形码坐标信息 */
declare interface QrcodePositionObj {
  /** 左上顶点坐标（如果是条形码，X和Y都为-1） */
  LeftTop: Coord;
  /** 右上顶点坐标（如果是条形码，X和Y都为-1） */
  RightTop: Coord;
  /** 右下顶点坐标（如果是条形码，X和Y都为-1） */
  RightBottom: Coord;
  /** 左下顶点坐标（如果是条形码，X和Y都为-1） */
  LeftBottom: Coord;
}

/** 二维码/条形码识别结果信息 */
declare interface QrcodeResultsInfo {
  /** 类型包括二维码：QR_CODE一维码：EAN-13、EAN-8、EAN-2、UPC-A、UPC-E、CODE-39、CODE-93、CODE-128 PDF：PDF_417DataMatrix：DATA_MATRIX小程序码：WX_CODE */
  TypeName?: string;
  /** 二维码/条形码包含的地址 */
  Url?: string;
  /** 二维码/条形码坐标 */
  Position?: QrcodePositionObj;
}

/** 题目信息输出配置 */
declare interface QuestionConfig {
  /** 是否输出每道题的知识点。默认为 false。 */
  KnowledgePoints?: boolean;
  /** 是否输出每道题的正确答案。默认为 false。 */
  TrueAnswer?: boolean;
  /** 是否启用步骤级批改。默认为 false。 */
  StepCorrection?: boolean;
  /** 是否输出子题题干与子题插图坐标。默认为 false。 */
  OutputSubQuestionsAndCoords?: boolean;
  /** 是否关闭答案解析输出。默认为 false。 */
  DisableAnswerAnalysis?: boolean;
  /** 是否启用坐标精调。默认为 false。 */
  UseCoordAssist?: boolean;
}

/** 试题识别结果 */
declare interface QuestionInfo {
  /** 旋转角度 */
  Angle?: number;
  /** 预处理后图片高度单位：px */
  Height?: number;
  /** 预处理后图片宽度单位：px */
  Width?: number;
  /** 文档元素 */
  ResultList?: ResultList[] | null;
  /** 输入图片高度单位：px */
  OrgHeight?: number;
  /** 输入图片宽度单位：px */
  OrgWidth?: number;
  /** 废弃字段 */
  ImageBase64?: string;
  /** 预处理后的图片URL,如果开启了图像切边矫正，后续的坐标都是基于当前图片返回的坐标 */
  ReturnImageUrl?: string;
  /** 【批改 API 专属特性】图片类型预判别（常规作业 / 非作业图片 / 无作答痕迹），仅 ModelType = yuanbao_correction_model 且快速模式下生效。其他模型类型不支持该能力。 */
  ClassName?: string;
  /** 文档所在页 */
  PageIndex?: number;
  /** 【批改 API 专属特性】单张试卷维度的个人信息，json结构字符串返回当AssistMarkType=3时，会返回 "{"nameIndex": "待批改学生文件序号1"}" 作为多个学生答题卡批改的文件序号标识当AssistMarkType!=3时，会根据开关PaperStudentInfo抽取学生相关信息返回 */
  ExamineeInfo?: string;
}

/** 定额发票 */
declare interface QuotaInvoice {
  /** 发票名称 */
  Title?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
}

/** 铁路电子客票信息 */
declare interface RailwayTicketInfo {
  /** 电子发票类型 */
  TypeOfVoucher?: string;
  /** 电子客票号 */
  ElectronicTicketNum?: string;
  /** 开票日期 */
  DateOfIssue?: string;
  /** 售票或退票类型 */
  TypeOfBusiness?: string;
  /** 始发站 */
  DepartureStation?: string;
  /** 始发站英文 */
  PhonicsOfDepartureStation?: string;
  /** 到达站 */
  DestinationStation?: string;
  /** 到达站英文 */
  PhonicsOfDestinationStation?: string;
  /** 火车号 */
  TrainNumber?: string;
  /** 火车出发日期 */
  TravelDate?: string;
  /** 始发时间 */
  DepartureTime?: string;
  /** 空调特点 */
  AirConditioningCharacteristics?: string;
  /** 座位类型 */
  SeatLevel?: string;
  /** 火车第几车 */
  Carriage?: string;
  /** 座位号 */
  Seat?: string;
  /** 票价 */
  Fare?: string;
  /** 发票号码 */
  ElectronicInvoiceRailwayETicketNumber?: string;
  /** 身份证号 */
  IdNumber?: string;
  /** 姓名 */
  Name?: string;
  /** 金额 */
  TotalAmountExcludingTax?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  TaxAmount?: string;
  /** 购买方名称 */
  NameOfPurchaser?: string;
  /** 统一社会信用代码 */
  UnifiedSocialCreditCodeOfPurchaser?: string;
  /** 原发票号码 */
  NumberOfOriginalInvoice?: string;
}

/** 推理输出配置 */
declare interface ReasoningConfig {
  /** 推理输出模式。可选值：enum（枚举值输出）、string（自由文本输出）。enum：VLM 必须从 EnumValues 中选择一个值输出，适用于二值判断或分类决策。string：VLM 输出自由文本，适用于需要自然语言解释的场景。 */
  OutputMode?: string;
  /** 枚举值集合，仅在 OutputMode=enum 时生效，设置后VLM推理结果必须精确命中此集合中的某个值，否则会返回“输出偏离枚举值”，Prompt中的指令应与枚举值匹配。 */
  EnumValues?: string[];
  /** 文本输出最大长度，仅在 OutputMode=string 时生效。取值范围：[1, 500] */
  MaxLength?: number;
  /** 是否在推理时向 VLM 传入原图进行多模态理解，不传入时默认为true。true：VLM 同时接收原图和渲染后的 Prompt，具备多模态理解能力，可直接"看"图片内容进行推理。false：不传入原图，仅以渲染后的 Prompt（含变量注入值）进行纯文本推理，适用于推理逻辑完全基于结构化出参字段（如水印文字、置信度比较等）的场景。建议：当 ReasoningPrompt 中未涉及"观察图片"、"分析图片"等多模态指令，推理规则完全基于 ${变量名} 引用的文字结果时，可设为 false 以获得更低的延迟。 */
  EnableImageInput?: boolean;
}

/** VLM 推理结果 */
declare interface ReasoningResult {
  /** 实际使用的推理输出模式：enum 或 string。 */
  OutputMode?: string;
  /** 枚举模式下的推理结果值。当 OutputMode=enum 时返回，取值对应请求中配置的 EnumValues。 */
  EnumValue?: string;
  /** 文本模式下的推理结果值。当 OutputMode=string 时返回，以文本形式描述推理结论。 */
  TextValue?: string;
  /** VLM 原始输出文本（未经过结构化校验）。该字段仅用于调试，生产环境可忽略。 */
  RawOutput?: string;
  /** 变量替换后的用户 Prompt 文本。该字段仅用于调试，生产环境可忽略。 */
  RenderedPrompt?: string;
}

/** 解析失败的页码 */
declare interface ReconstructDocumentFailedPage {
  /** 解析失败页码。 */
  PageNumber?: number;
}

/** 矩形坐标 */
declare interface Rect {
  /** 左上角x */
  X?: number;
  /** 左上角y */
  Y?: number;
  /** 宽度单位：px */
  Width?: number;
  /** 高度单位：px */
  Height?: number;
}

/** 红字发票信息 */
declare interface RedLetterInvoiceItem {
  /** 红字发票代码 */
  Code?: string | null;
  /** 红字发票号码 */
  Number?: string | null;
  /** 红字开票日期 */
  Date?: string | null;
  /** 红字发票状态 */
  State?: string | null;
}

/** 反光点覆盖区域详情结果 */
declare interface ReflectDetailInfo {
  /** NationalEmblem 国徽位置Portrait 人像照片位置RecognitionField 识别字段位置Others 其他位置 */
  Position?: string;
}

/** 请求 id 信息 */
declare interface RequestIdInfo {
  /** 请求 api 的 requestid */
  ApiRequestId?: string;
  /** 请求 api 的错误码 */
  ApiErrorCode?: string;
  /** 告警码 */
  WarnCodes?: number[];
}

/** 重排序结果 */
declare interface RerankResult {
  /** 文档在输入 Docs 列表中的索引，从 0 开始，用于回溯原文档。 */
  Index?: number;
  /** 文档与查询内容的相关性得分，数值越大越相关。 */
  Score?: number;
}

/** 港澳台居住证信息返回 */
declare interface ResidencePermitInfo {
  /** 姓名（人像面） */
  Name?: ContentInfo;
  /** 性别（人像面） */
  Sex?: ContentInfo;
  /** 民族（人像面） */
  Nation?: ContentInfo;
  /** 出生日期（人像面） */
  Birth?: ContentInfo;
  /** 地址（人像面） */
  Address?: ContentInfo;
  /** 公民身份号码（人像面） */
  IdNum?: ContentInfo;
  /** 发证机关（国徽面） */
  Authority?: ContentInfo;
  /** 证件有效期（国徽面） */
  ValidDate?: ContentInfo;
  /** WarnInfos，告警信息 */
  WarnInfos?: CardWarnInfo;
  /** IdCard，裁剪后身份证照片的base64编码，请求 EnableCropImage 时返回； */
  CardImage?: ContentInfo;
  /** Portrait，身份证头像照片的base64编码，请求 EnablePortrait 时返回； */
  PortraitImage?: ContentInfo;
  /** 通行证号码，港澳台居住证国徽面 返回该字段 */
  PassNum?: ContentInfo;
  /** 签发次数，港澳台居住证国徽面 返回该字段 */
  IssueNum?: ContentInfo;
}

/** 结果列表 */
declare interface ResultList {
  /** 题干 */
  Question?: Element[] | null;
  /** 选项 */
  Option?: Element[] | null;
  /** 插图 */
  Figure?: Element[] | null;
  /** 表格 */
  Table?: Element[] | null;
  /** 答案 */
  Answer?: Element[] | null;
  /** 解析 */
  Parse?: Element[];
  /** 整题的坐标，多页单题跨页/单页单题跨栏场景下，存在一道题有多个坐标 */
  Coord?: Polygon[] | null;
  /** 单题跨栏/跨页场景下：配合CoordPageIndex一起使用，支持多坐标显示在不同页，按顺序对齐默认值：[] */
  CoordPageIndex?: number[];
  /** 【批改 API 专属特性】返回步骤批改场景下的正确答案内容 */
  RightAnswer?: string;
  /** 学科（如语文、数学、英语） */
  Subject?: string;
  /** 返回题目的知识点内容 */
  KnowledgePoints?: string[];
  /** 【批改 API 专属特性】当ModelType= yuanbao_correction_model 且快速模式下，通过该字段返回题目维度的答案解析其他批改配置参数情况，该字段返回空，通过AnswerElement. AnswerAnalysis返回答案维度答案解析 */
  AnswerAnalysis?: string;
  /** 年级：小学/初中/高中 */
  Grade?: string;
  /** 【批改 API专属特性】返回题目维度的批改置信度（0-100）值越高表示答案准确度越高备注：仅有ModelType=youtu_correction_model模型且非快速模式支持返回。 */
  Confidence?: number;
}

/** 销货清单 */
declare interface SaleInventory {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字) */
  Content?: OtherInvoiceItem[];
}

/** 用于风险提示和表示不同场景下的风险程度 */
declare interface SceneWarnInfo {
  /** 是否存在该提示 */
  IsWarn?: boolean;
  /** 风险程度（0-1） */
  RiskConfidence?: number;
  /** 提示位置四点坐标，仅部分提示类型支持返回提示位置坐标 */
  Polygon?: Polygon[];
}

/** 描述用户提供的出参结构的模板 */
declare interface SchemaList {
  /** 自定义需提取的字段名称。注：若需提取多个字段，可定义多个KeyName。 */
  KeyName?: string;
  /** 字段类型。枚举值：0： 表示KeyName为简单字段（如姓名、性别等）。1： 表示KeyName为数组对象（如工作经历、教育经历列表）。 */
  KeyType?: number;
  /** 补充提取字段的描述。 */
  KeyPrompt?: string;
  /** 嵌套SchemaList结构，最多支持嵌套三层。注：仅当KeyType=1时生效。 */
  SubItems?: SchemaList[];
}

/** 印章信息 */
declare interface SealInfo {
  /** 印章主体内容 */
  SealBody: string;
  /** 印章坐标 */
  Location: Rect;
  /** 印章其它文本内容 */
  OtherTexts: string[];
  /** 印章类型，表示为:圆形印章：0椭圆形印章：1方形印章：2菱形印章：3三角形印章：4 */
  SealShape: string;
}

/** 轮船票 */
declare interface ShippingInvoice {
  /** 发票名称 */
  Title?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 姓名 */
  UserName?: string;
  /** 日期 */
  Date?: string;
  /** 时间 */
  Time?: string;
  /** 出发车站 */
  StationGetOn?: string;
  /** 到达车站 */
  StationGetOff?: string;
  /** 票价 */
  Total?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 币种 */
  CurrencyCode?: string;
}

/** 购物小票 */
declare interface ShoppingReceipt {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字) */
  Content?: OtherInvoiceItem[];
}

/** 混贴票据中单张发票的内容 */
declare interface SingleInvoiceInfo {
  /** 识别出的字段名称 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果。 */
  Value?: string;
  /** 字段属于第几行，用于相同字段的排版，如发票明细表格项目，普通字段使用默认值为-1，表示无列排版。 */
  Row?: number;
}

/** 混贴票据中单张发票的内容 */
declare interface SingleInvoiceItem {
  /** 增值税专用发票 */
  VatSpecialInvoice?: VatInvoiceInfo | null;
  /** 增值税普通发票 */
  VatCommonInvoice?: VatInvoiceInfo | null;
  /** 增值税电子普通发票 */
  VatElectronicCommonInvoice?: VatInvoiceInfo | null;
  /** 增值税电子专用发票 */
  VatElectronicSpecialInvoice?: VatInvoiceInfo | null;
  /** 区块链电子发票 */
  VatElectronicInvoiceBlockchain?: VatInvoiceInfo | null;
  /** 增值税电子普通发票(通行费) */
  VatElectronicInvoiceToll?: VatInvoiceInfo | null;
  /** 电子发票(专用发票) */
  VatElectronicSpecialInvoiceFull?: VatElectronicInfo | null;
  /** 电子发票(普通发票) */
  VatElectronicInvoiceFull?: VatElectronicInfo | null;
  /** 通用机打发票 */
  MachinePrintedInvoice?: MachinePrintedInvoice | null;
  /** 汽车票 */
  BusInvoice?: BusInvoice | null;
  /** 轮船票 */
  ShippingInvoice?: ShippingInvoice | null;
  /** 过路过桥费发票 */
  TollInvoice?: TollInvoice | null;
  /** 其他发票 */
  OtherInvoice?: OtherInvoice | null;
  /** 机动车销售统一发票 */
  MotorVehicleSaleInvoice?: MotorVehicleSaleInvoice | null;
  /** 二手车销售统一发票 */
  UsedCarPurchaseInvoice?: UsedCarPurchaseInvoice | null;
  /** 增值税普通发票(卷票) */
  VatInvoiceRoll?: VatInvoiceRoll | null;
  /** 出租车发票 */
  TaxiTicket?: TaxiTicket | null;
  /** 定额发票 */
  QuotaInvoice?: QuotaInvoice | null;
  /** 机票行程单 */
  AirTransport?: AirTransport | null;
  /** 非税收入通用票据 */
  NonTaxIncomeGeneralBill?: NonTaxIncomeBill | null;
  /** 非税收入一般缴款书(电子) */
  NonTaxIncomeElectronicBill?: NonTaxIncomeBill | null;
  /** 火车票 */
  TrainTicket?: TrainTicket | null;
  /** 医疗门诊收费票据（电子） */
  MedicalOutpatientInvoice?: MedicalInvoice | null;
  /** 医疗住院收费票据（电子） */
  MedicalHospitalizedInvoice?: MedicalInvoice | null;
  /** 增值税销货清单 */
  VatSalesList?: VatInvoiceInfo | null;
  /** 电子发票（火车票） */
  ElectronicTrainTicketFull?: ElectronicTrainTicketFull | null;
  /** 电子发票（机票行程单） */
  ElectronicFlightTicketFull?: ElectronicFlightTicketFull | null;
  /** 完税凭证 */
  TaxPayment?: TaxPayment | null;
  /** 海关缴款 */
  CustomsPaymentReceipt?: CustomsPaymentReceipt | null;
  /** 银行回单 */
  BankSlip?: BankSlip | null;
  /** 网约车行程单 */
  OnlineTaxiItinerary?: OnlineTaxiItinerary | null;
  /** 海关进/出口货物报关单 */
  CustomsDeclaration?: CustomsDeclaration | null;
  /** 海外发票 */
  OverseasInvoice?: OverseasInvoice | null;
  /** 购物小票 */
  ShoppingReceipt?: ShoppingReceipt | null;
  /** 销货清单 */
  SaleInventory?: SaleInventory | null;
  /** 机动车销售统一发票（电子） */
  MotorVehicleSaleInvoiceElectronic?: MotorVehicleSaleInvoice | null;
  /** 二手车销售统一发票（电子） */
  UsedCarPurchaseInvoiceElectronic?: UsedCarPurchaseInvoice | null;
  /** 通行费电子票据汇总单 */
  ElectronicTollSummary?: ElectronicTollSummary | null;
}

/** 门头照识别结果 */
declare interface StoreInfo {
  /** 识别出的字段名称(关键字)，如商店名称 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段Name对应的字符串结果。 */
  Value?: string;
  /** 文本行在旋转纠正之后的图像中的像素坐标 */
  Rect?: Rect;
}

/** 文档智能识别 */
declare interface StructuralItem {
  /** 识别出的字段名称(关键字)。 */
  Name?: string;
  /** 识别出的字段名称对应的值。 */
  Value?: string;
  /** 置信度 0 ~100。 */
  Confidence?: number;
  /** 文本行在旋转纠正之后的图像中的像素坐标。 */
  ItemCoord?: ItemCoord;
  /** 字段所在行号，下标从0开始，非行字段或未能识别行号的该值返回-1。 */
  Row?: number;
}

/** 用于分层展示抽取出的信息 */
declare interface SubItemGroup {
  /** 子结构嵌套FieldsInfo结构 */
  Groups?: FieldsInfo[];
}

/** 单元格数据 */
declare interface TableCell {
  /** 单元格左上角的列索引 */
  ColTl?: number;
  /** 单元格左上角的行索引 */
  RowTl?: number;
  /** 单元格右下角的列索引 */
  ColBr?: number;
  /** 单元格右下角的行索引 */
  RowBr?: number;
  /** 单元格内识别出的字符串文本，若文本存在多行，以换行符"\n"隔开 */
  Text?: string;
  /** 单元格类型 */
  Type?: string;
  /** 单元格置信度 */
  Confidence?: number;
  /** 单元格在图像中的四点坐标 */
  Polygon?: Coord[];
  /** 此字段为扩展字段 */
  AdvancedInfo?: string | null;
  /** 单元格文本属性 */
  Contents?: CellContent[];
}

/** 单元格数据 */
declare interface TableCellInfo {
  /** 单元格左上角的列索引 */
  ColTl: number;
  /** 单元格左上角的行索引 */
  RowTl: number;
  /** 单元格右下角的列索引 */
  ColBr: number;
  /** 单元格右下角的行索引 */
  RowBr: number;
  /** 单元格内识别出的字符串文本，若文本存在多行，以换行符"\n"隔开 */
  Text: string;
  /** 单元格类型 */
  Type: string;
  /** 单元格置信度 */
  Confidence: number;
  /** 单元格在图像中的四点坐标 */
  Polygon: Coord[];
}

/** 表格内容检测 */
declare interface TableDetectInfo {
  /** 单元格内容 */
  Cells?: TableCell[] | null;
  /** 表格标题 */
  Titles?: TableTitle[] | null;
  /** 图像中的文本块类型，0 为非表格文本，1 为有线表格，2 为无线表格（接口暂不支持日文无线表格识别，若传入日文无线表格，返回0） */
  Type?: number | null;
  /** 表格主体四个顶点坐标（依次为左上角，右上角，右下角，左下角） */
  TableCoordPoint?: Coord[] | null;
}

/** 表格内容检测 */
declare interface TableInfo {
  /** 单元格内容 */
  Cells?: TableCellInfo[] | null;
  /** 图像中的文本块类型：0为非表格文本、1为有线表格、2为无线表格，有线表格：在表格内部，有横线/竖线纵跨整个表格的宽/高；无线表格：在表格内部，无横线/竖线纵跨整个表格的宽/高。 */
  Type?: number | null;
  /** 表格主体四个顶点坐标（依次为左上角，右上角，右下角，左下角） */
  TableCoordPoint?: Coord[] | null;
}

/** 表格标题 */
declare interface TableTitle {
  /** 表格名称 */
  Text?: string | null;
}

/** 完税凭证 */
declare interface TaxPayment {
  /** 发票名称 */
  Title?: string;
  /** 识别出的字段名称(关键字)，支持以下字段：税号 、纳税人识别号 、纳税人名称 、金额合计大写 、金额合计小写 、填发日期 、税务机关 、填票人。示例值：纳税人识别号 */
  Content?: OtherInvoiceItem[];
  /** 表格。 */
  TableItems?: OtherInvoiceList[];
}

/** 出租车发票 */
declare interface TaxiTicket {
  /** 发票名称 */
  Title?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 上车时间 */
  TimeGetOn?: string;
  /** 下车时间 */
  TimeGetOff?: string;
  /** 单价 */
  Price?: string;
  /** 里程 */
  Mileage?: string;
  /** 总金额 */
  Total?: string;
  /** 发票所在地 */
  Place?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 车牌号 */
  LicensePlate?: string;
  /** 燃油附加费 */
  FuelFee?: string;
  /** 预约叫车服务费 */
  BookingCallFee?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
}

/** 临时身份证信息返回 */
declare interface TemporaryIDCardInfo {
  /** 姓名（人像面） */
  Name?: ContentInfo;
  /** 性别（人像面） */
  Sex?: ContentInfo;
  /** 民族（人像面） */
  Nation?: ContentInfo;
  /** 出生日期（人像面） */
  Birth?: ContentInfo;
  /** 地址（人像面） */
  Address?: ContentInfo;
  /** 公民身份号码（人像面） */
  IdNum?: ContentInfo;
  /** 发证机关（国徽面） */
  Authority?: ContentInfo;
  /** 证件有效期（国徽面） */
  ValidDate?: ContentInfo;
  /** WarnInfos，告警信息 */
  WarnInfos?: CardWarnInfo;
  /** IdCard，裁剪后身份证照片的base64编码，请求 EnableCropImage 时返回； */
  CardImage?: ContentInfo;
  /** Portrait，身份证头像照片的base64编码，请求 EnablePortrait 时返回； */
  PortraitImage?: ContentInfo;
}

/** 算式识别结果 */
declare interface TextArithmetic {
  /** 识别出的文本行内容 */
  DetectedText?: string;
  /** 算式运算结果，true-正确 false-错误或非法参数 */
  Result?: boolean;
  /** 保留字段，暂不支持 */
  Confidence?: number;
  /** 原图文本行坐标，以四个顶点坐标表示（保留字段，暂不支持） */
  Polygon?: Coord[] | null;
  /** 保留字段，暂不支持 */
  AdvancedInfo?: string;
  /** 文本行旋转纠正之后在图像中的像素坐标，表示为（左上角x, 左上角y，宽width，高height） */
  ItemCoord?: ItemCoord;
  /** 算式题型编号：‘1’: 加减乘除四则‘2’: 加减乘除已知结果求运算因子‘3’: 判断大小‘4’: 约等于估算‘5’: 带余数除法‘6’: 分数四则运算‘7’: 单位换算‘8’: 竖式加减法‘9’: 竖式乘除法‘10’: 脱式计算‘11’: 解方程 */
  ExpressionType?: string;
  /** 错题推荐答案，算式运算结果正确返回为""，算式运算结果错误返回推荐答案 (注：暂不支持多个关系运算符（如`1<10<7`）、无关系运算符（如frac(1,2)+frac(2,3)）、单位换算（如1元=100角）错题的推荐答案返回) */
  Answer?: string;
}

/** 文字识别结果 */
declare interface TextDetection {
  /** 识别出的文本行内容。 */
  DetectedText?: string;
  /** 置信度 0 ~100。 */
  Confidence?: number;
  /** 文本行坐标，以四个顶点坐标表示。 */
  Polygon?: Coord[] | null;
  /** 此字段为扩展字段。GeneralBasicOcr接口返回段落信息Parag，包含ParagNo。 */
  AdvancedInfo?: string;
  /** 文本行在旋转纠正之后的图像中的像素坐标，表示为（左上角x, 左上角y，宽width，高height）。 */
  ItemPolygon?: ItemCoord;
  /** 识别出来的单字信息包括单字（包括单字Character和单字置信度confidence）， 支持识别的接口：GeneralBasicOCR、GeneralAccurateOCR。 */
  Words?: DetectedWords[];
  /** 单字在原图中的四点坐标， 支持识别的接口：GeneralBasicOCR、GeneralAccurateOCR。 */
  WordCoordPoint?: DetectedWordCoordPoint[];
  /** 语种信息。注：仅ConfigID配置为MulOCR时支持。zh:中文; en:英文; tha:泰语; may:印尼语; jap:日语; kor:韩语; spa:西班牙语; fre:法语; ger:德语; por:葡萄牙语; vie:越南语; may:马来语; rus:俄语; ita:意大利语; hol:荷兰语; swe:瑞典语; fin:芬兰语; nor:挪威语; hun:匈牙利语; ara:阿拉伯语; hi:印地语。 */
  Language?: string;
}

/** 英文识别结果 */
declare interface TextDetectionEn {
  /** 识别出的文本行内容。 */
  DetectedText?: string;
  /** 置信度 0 ~100。 */
  Confidence?: number;
  /** 文本行在原图中的四点坐标。 */
  Polygon?: Coord[] | null;
  /** 此字段为扩展字段。目前EnglishOCR接口返回内容为空。 */
  AdvancedInfo?: string;
  /** 英文单词在原图中的四点坐标。 */
  WordCoordPoint?: WordCoordPoint[];
  /** 候选字符集(包含候选字Character以及置信度Confidence)。 */
  CandWord?: CandWord[];
  /** 识别出来的单词信息（包括单词Character和单词置信度confidence） */
  Words?: Words[];
}

/** 公式识别结果 */
declare interface TextFormulaInfo {
  /** 识别出的文本行内容 */
  DetectedText?: string;
  /** 识别出的文本行内容坐标 */
  Coord?: Polygon;
}

/** 文字识别结果 */
declare interface TextGeneralHandwriting {
  /** 识别出的文本行内容 */
  DetectedText?: string;
  /** 置信度 0 - 100 */
  Confidence?: number;
  /** 文本行坐标，以四个顶点坐标表示 */
  Polygon?: Coord[];
  /** 此字段为扩展字段。能返回文本行的段落信息，例如：{\"Parag\":{\"ParagNo\":2}}，其中ParagNo为段落行，从1开始。 */
  AdvancedInfo?: string;
  /** 字的坐标数组，以四个顶点坐标表示 */
  WordPolygon?: Polygon[] | null;
}

/** 表格识别结果 */
declare interface TextTable {
  /** 单元格左上角的列索引 */
  ColTl?: number;
  /** 单元格左上角的行索引 */
  RowTl?: number;
  /** 单元格右下角的列索引 */
  ColBr?: number;
  /** 单元格右下角的行索引 */
  RowBr?: number;
  /** 单元格文字 */
  Text?: string;
  /** 单元格类型，包含body（表格主体）、header（表头）、footer（表尾）三种 */
  Type?: string;
  /** 置信度 0 ~100 */
  Confidence?: number;
  /** 文本行坐标，以四个顶点坐标表示 */
  Polygon?: Coord[];
  /** 此字段为扩展字段 */
  AdvancedInfo?: string;
}

/** 拖拉机行驶证副页正面的识别结果 */
declare interface TextTractorVehicleBack {
  /** 号牌号码 */
  PlateNo?: string | null;
  /** 准乘人数 */
  AllowNum?: string | null;
  /** 联合收割机质量 */
  CombineHarvesterQuality?: string | null;
  /** 拖拉机最小使用质量 */
  TractorMinUsageWeight?: string | null;
  /** 拖拉机最大允许载质量 */
  TractorMaxAllowLoadCapacity?: string | null;
  /** 外廓尺寸 */
  ExternalSize?: string | null;
  /** 检验记录 */
  Record?: string | null;
  /** 类型 */
  VehicleType?: string | null;
  /** 住址 */
  Address?: string | null;
}

/** 增值税发票识别结果 */
declare interface TextVatInvoice {
  /** 识别出的字段名称（关键字）。支持以下字段的识别：发票代码、 发票号码、 打印发票代码、 打印发票号码、 开票日期、 购买方识别号、 小写金额、 价税合计(大写)、 销售方识别号、 校验码、 购买方名称、 销售方名称、 税额、 复核、 联次名称、 备注、 联次、 密码区、 开票人、 收款人、 （货物或应税劳务、服务名称）、省、 市、 服务类型、 通行费标志、 是否代开、 是否收购、 合计金额、 是否有公司印章、 发票消费类型、 车船税、 机器编号、 成品油标志、 税率、 合计税额、 （购买方地址、电话）、 （销售方地址、电话）、 单价、 金额、 销售方开户行及账号、 购买方开户行及账号、 规格型号、 发票名称、 单位、 数量、 校验码备选、 校验码后六位备选、发票号码备选、车牌号、类型、通行日期起、通行日期止、发票类型。 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段Name对应的字符串结果。 */
  Value?: string;
  /** 字段在原图中的中的四点坐标。 */
  Polygon?: Polygon | null;
}

/** 行驶证副页正面的识别结果 */
declare interface TextVehicleBack {
  /** 号牌号码 */
  PlateNo?: string | null;
  /** 档案编号 */
  FileNo?: string | null;
  /** 核定人数 */
  AllowNum?: string | null;
  /** 总质量 */
  TotalMass?: string | null;
  /** 整备质量 */
  CurbWeight?: string | null;
  /** 核定载质量 */
  LoadQuality?: string | null;
  /** 外廓尺寸 */
  ExternalSize?: string | null;
  /** 备注 */
  Marks?: string | null;
  /** 检验记录 */
  Record?: string | null;
  /** 准牵引总质量 */
  TotalQuasiMass?: string | null;
  /** 副页编码 */
  SubPageCode?: string | null;
  /** 燃料种类 */
  FuelType?: string | null;
  /** 住址 */
  AddressElectronic?: string;
  /** 发证机关 */
  IssueAuthorityElectronic?: string;
  /** 车身颜色 */
  CarBodyColor?: string;
}

/** 行驶证主页正面的识别结果 */
declare interface TextVehicleFront {
  /** 号牌号码 */
  PlateNo?: string | null;
  /** 车辆类型 */
  VehicleType?: string | null;
  /** 所有人 */
  Owner?: string | null;
  /** 住址 */
  Address?: string | null;
  /** 使用性质 */
  UseCharacter?: string | null;
  /** 品牌型号 */
  Model?: string | null;
  /** 车辆识别代号 */
  Vin?: string | null;
  /** 发动机号码 */
  EngineNo?: string | null;
  /** 注册日期 */
  RegisterDate?: string | null;
  /** 发证日期 */
  IssueDate?: string | null;
  /** 印章 */
  Seal?: string | null;
  /** 状态，该字段仅支持电子行驶证返回 */
  StateElectronic?: string;
  /** 检验有效期，该字段仅支持电子行驶证返回 */
  InspectionValidityTimeElectronic?: string;
  /** 生成时间，该字段仅支持电子行驶证返回 */
  GenerationTimeElectronic?: string;
}

/** 运单识别结果 */
declare interface TextWaybill {
  /** 收件人姓名 */
  RecName?: WaybillObj;
  /** 收件人手机号 */
  RecNum?: WaybillObj;
  /** 收件人地址 */
  RecAddr?: WaybillObj;
  /** 寄件人姓名 */
  SenderName?: WaybillObj;
  /** 寄件人手机号 */
  SenderNum?: WaybillObj;
  /** 寄件人地址 */
  SenderAddr?: WaybillObj;
  /** 运单号, 当同时存在 母 / 子 运单号时， 该字段为子运单号 */
  WaybillNum?: WaybillObj;
  /** 母运单号， 当不存在母运单号时， 该字段为不存在 */
  MainWaybillNum?: WaybillObj;
}

/** 过路过桥费发票 */
declare interface TollInvoice {
  /** 发票名称 */
  Title?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 日期 */
  Date?: string;
  /** 时间 */
  Time?: string;
  /** 入口 */
  Entrance?: string;
  /** 出口 */
  Exit?: string;
  /** 高速标志（0：没有，1：有） */
  HighwayMark?: number;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
}

/** 火车票 */
declare interface TrainTicket {
  /** 发票名称 */
  Title?: string;
  /** 发票号码 */
  Number?: string;
  /** 乘车日期 */
  DateGetOn?: string;
  /** 乘车时间 */
  TimeGetOn?: string;
  /** 乘车人姓名 */
  Name?: string;
  /** 出发车站 */
  StationGetOn?: string;
  /** 到达车站 */
  StationGetOff?: string;
  /** 座位类型 */
  Seat?: string;
  /** 总金额 */
  Total?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 序列号 */
  SerialNumber?: string;
  /** 身份证号 */
  UserID?: string;
  /** 检票口 */
  GateNumber?: string;
  /** 车次 */
  TrainNumber?: string;
  /** 手续费 */
  HandlingFee?: string;
  /** 原票价 */
  OriginalFare?: string;
  /** 大写金额 */
  TotalCn?: string;
  /** 座位号 */
  SeatNumber?: string;
  /** 取票地址 */
  PickUpAddress?: string;
  /** 是否始发改签 */
  TicketChange?: string;
  /** 加收票价 */
  AdditionalFare?: string;
  /** 收据号码 */
  ReceiptNumber?: string;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 是否仅供报销使用（0：没有，1：有） */
  ReimburseOnlyMark?: number;
  /** 是否有退票费标识（0：没有，1：有） */
  RefundMark?: number;
  /** 是否有改签费标识（0：没有，1：有） */
  TicketChangeMark?: number;
}

/** Token 使用统计 */
declare interface Usage {
  /** 输入 Token 数，包含文本 Token 与图像视觉 Token。 */
  PromptTokens?: number;
  /** 输出 Token 数，按 OCR 结果 JSON 字符串计算。 */
  CompletionTokens?: number;
  /** 总 Token 数 = PromptTokens + CompletionTokens，作为计费口径。 */
  TotalTokens?: number;
}

/** 二手车销售统一发票 */
declare interface UsedCarPurchaseInvoice {
  /** 发票名称 */
  Title?: string;
  /** 是否存在二维码（0：没有，1：有） */
  QRCodeMark?: number;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 销货单位名称 */
  Seller?: string;
  /** 销售方电话 */
  SellerTel?: string;
  /** 销售方单位代码/个人身份证号 */
  SellerTaxID?: string;
  /** 销售方地址 */
  SellerAddress?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方单位代码/个人身份证号 */
  BuyerID?: string;
  /** 购买方地址 */
  BuyerAddress?: string;
  /** 购买方电话 */
  BuyerTel?: string;
  /** 二手车市场 */
  CompanyName?: string;
  /** 二手车市场纳税人识别号 */
  CompanyTaxID?: string;
  /** 二手车市场开户银行和账号 */
  CompanyBankAccount?: string;
  /** 二手车市场电话 */
  CompanyTel?: string;
  /** 二手车市场地址 */
  CompanyAddress?: string;
  /** 转入地车辆管理所名称 */
  TransferAdministrationName?: string;
  /** 车牌号 */
  LicensePlate?: string;
  /** 登记证号 */
  RegistrationNumber?: string;
  /** 车辆识别代码 */
  VIN?: string;
  /** 厂牌型号 */
  VehicleModel?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 车辆类型 */
  VehicleType?: string;
  /** 备注 */
  Remark?: string;
  /** 发票联次 */
  FormType?: string;
  /** 发票联名 */
  FormName?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 经营拍卖单位 */
  AuctionOrgName?: string;
  /** 经营拍卖单位地址 */
  AuctionOrgAddress?: string;
  /** 经营拍卖单位纳税人识别号 */
  AuctionOrgTaxID?: string;
  /** 经营拍卖单位开户银行账号 */
  AuctionOrgBankAccount?: string;
  /** 经营拍卖单位电话 */
  AuctionOrgPhone?: string;
  /** 开票人 */
  Issuer?: string;
  /** 税控码 */
  TaxCode?: string;
  /** 机器编号 */
  MachineSerialNumber?: string;
  /** 机打发票代码 */
  MachineCode?: string;
  /** 机打发票号码 */
  MachineNumber?: string;
}

/** 二手车销售统一发票信息 */
declare interface UsedVehicleInvoiceInfo {
  /** 所属税局 */
  TaxBureau?: string;
  /** 买方单位/个人 */
  Buyer?: string;
  /** 买方单位代码/身份证号码 */
  BuyerNo?: string;
  /** 买方单位/个人地址 */
  BuyerAddress?: string;
  /** 买方单位电话 */
  BuyerTel?: string;
  /** 卖方单位/个人 */
  Seller?: string;
  /** 卖方单位代码/身份证号码 */
  SellerNo?: string;
  /** 卖方单位/个人地址 */
  SellerAddress?: string;
  /** 卖方单位电话 */
  SellerTel?: string;
  /** 车牌照号 */
  VehicleLicenseNo?: string;
  /** 登记证号 */
  RegisterNo?: string;
  /** 车架号/车辆识别代码 */
  VehicleIdentifyNo?: string;
  /** 转入地车辆管理所名称 */
  ManagementOffice?: string;
  /** 车价合计 */
  VehicleTotalPrice?: string;
  /** 经营、拍卖单位 */
  Auctioneer?: string;
  /** 经营、拍卖单位地址 */
  AuctioneerAddress?: string;
  /** 经营、拍卖单位纳税人识别号 */
  AuctioneerTaxpayerNum?: string;
  /** 经营、拍卖单位开户银行、账号 */
  AuctioneerBankAccount?: string;
  /** 经营、拍卖单位电话 */
  AuctioneerTel?: string;
  /** 二手车市场 */
  Market?: string;
  /** 二手车市场纳税人识别号 */
  MarketTaxpayerNum?: string;
  /** 二手车市场地址 */
  MarketAddress?: string;
  /** 二手车市场开户银行账号 */
  MarketBankAccount?: string;
  /** 二手车市场电话 */
  MarketTel?: string;
  /** 车价合计中文大写 */
  VehicleTotalPriceCN?: string | null;
  /** 发票风险等级 */
  InvoiceRiskLevel?: string | null;
  /** 车辆类型 */
  CarType?: string | null;
  /** 厂牌型号 */
  PlateModel?: string | null;
  /** 作废人 */
  AbandonerName?: string | null;
  /** 作废日期 */
  AbandonDate?: string | null;
  /** 开票方类型：1 经营单位，2 拍卖单位，03 二手车市场。 */
  IssuerType?: string | null;
  /** 开票方纳税人识别号 */
  IssuerTaxCode?: string | null;
  /** 自行编码 */
  CustomCode?: string | null;
  /** 商品编码 */
  TaxClassifyCode?: string;
  /** 零税率标识：空：非零税率，0：出口零税，1：免税，2：不征税，3 普通零税率 */
  ZeroTaxRateMark?: string;
}

/** value信息组 */
declare interface Value {
  /** 自动识别的字段内容 */
  AutoContent?: string;
  /** 四点坐标 */
  Coord?: Polygon | null;
  /** 页数 */
  PageIndex?: string | null;
}

/** 电子发票返回值 */
declare interface VatElectronicInfo {
  /** 发票名称 */
  Title?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 税前金额 */
  PretaxAmount?: string;
  /** 合计税额 */
  Tax?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 销售方纳税人识别号 */
  SellerTaxID?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方纳税人识别号 */
  BuyerTaxID?: string;
  /** 开票人 */
  Issuer?: string;
  /** 备注 */
  Remark?: string;
  /** 小计金额 */
  SubTotal?: string;
  /** 小计税额 */
  SubTax?: string;
  /** 电子发票详细条目信息 */
  VatElectronicItems?: VatElectronicItemInfo[];
  /** 业务类型标志 */
  ServiceTypeLabel?: string;
  /** 价税合计(大写)前符号 */
  TotalCnMark?: string;
  /** 价税合计(小写)前字样 */
  TotalMark?: string;
  /** 合计金额前字样 */
  PretaxAmountMark?: string;
  /** 合计税额前字样 */
  TaxMark?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 全电类型的多页pdf票据中，支持输出票面页码：当前第几页，一共第几页。 */
  InvoicePageIndex?: string;
}

/** 电子发票详细条目信息 */
declare interface VatElectronicItemInfo {
  /** 项目名称 */
  Name?: string;
  /** 数量 */
  Quantity?: string;
  /** 规格型号 */
  Specification?: string;
  /** 单价 */
  Price?: string;
  /** 金额 */
  Total?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  Tax?: string;
  /** 单位 */
  Unit?: string;
  /** 运输工具类型 */
  VehicleType?: string;
  /** 运输工具牌号 */
  VehicleBrand?: string;
  /** 起始地 */
  DeparturePlace?: string;
  /** 到达地 */
  ArrivalPlace?: string;
  /** 运输货物名称，仅货物运输服务发票返回 */
  TransportItemsName?: string;
  /** 建筑服务发生地，仅建筑发票返回 */
  PlaceOfBuildingService?: string;
  /** 建筑项目名称，仅建筑发票返回 */
  BuildingName?: string;
  /** 产权证书/不动产权证号，仅不动产经营租赁服务发票返回 */
  EstateNumber?: string;
  /** 面积单位，仅不动产经营租赁服务发票返回 */
  AreaUnit?: string;
  /** 出行人，仅旅客运输服务发票返回 */
  Traveler?: string;
  /** 有效身份证件号，仅旅客运输服务发票返回 */
  TravelerID?: string;
  /** 出行日期，仅旅客运输服务发票返回 */
  TravelDate?: string;
  /** 等级，仅旅客运输服务发票返回 */
  TravelLevel?: string;
  /** 通行日期起 */
  DateStart?: string;
  /** 通行日期止 */
  DateEnd?: string;
  /** 车架号 */
  VinNo?: string;
}

/** 增值税发票、购车发票、全电发票的基础要素字段信息。 */
declare interface VatInvoice {
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 开票日期 */
  Date?: string;
  /** 购方抬头通用机打发票类型时不返回 */
  BuyerName?: string;
  /** 购方税号通用机打发票类型时不返回 */
  BuyerTaxCode?: string;
  /** 购方地址电话通用机打发票类型做不返回 */
  BuyerAddressPhone?: string;
  /** 购方银行账号通用机打发票类型时不返回 */
  BuyerBankAccount?: string;
  /** 销方名称 */
  SellerName?: string;
  /** 销方税号 */
  SellerTaxCode?: string;
  /** 销方地址电话 */
  SellerAddressPhone?: string;
  /** 销方银行账号 */
  SellerBankAccount?: string;
  /** 备注 */
  Remark?: string;
  /** 机器编码 */
  MachineNo?: string;
  /** 票种类型01：增值税专用发票，02：货运运输业增值税专用发票，03：机动车销售统一发票，04：增值税普通发票，08：增值税电子专用发票（含全电，全电仅新版接口支持），09：全电发票，0901：全电纸质发票(增值税专用发票)，0903：全电纸质(机动车销售统一发票)，0904：全电纸质发票(增值税普通发票)，0910：电子发票(普通发票)，0915：全电纸质(二手车销售统一发票)，0920：电子发票(增值税专用发票)，0930：电子发票(机动车销售统一发票)，0940：电子发票(二手车销售统一发票)，10：增值税电子普通发票（含全电，全电仅新版接口支持），11：增值税普通发票（卷式），14：增值税电子（通行费）发票，15：二手车销售统一发票，32：深圳区块链发票，61：电子发票（航空运输电子客票行程单），8208：电子发票(通行费发票)，83：电子发票(铁路电子客票)，100：区块链发票，101：财政票据，102：通用电子发票，103：车辆通行费 */
  Type?: string;
  /** 具体的全电发票类型：01: 全电专用发票；02：全电普通发票；03：全电火车票；04：全电机票行程单 */
  ElectronicType?: string;
  /** 检验码 */
  CheckCode?: string;
  /** 是否作废（红冲）是否作废（红冲）Y：已作废，N：未作废，H：红冲，HP：部分红冲，HF：全额红冲 */
  IsAbandoned?: string;
  /** 是否有销货清单Y: 有清单 N：无清单卷票无 */
  HasSellerList?: string;
  /** 销货清单标题 */
  SellerListTitle?: string;
  /** 销货清单税额 */
  SellerListTax?: string;
  /** 不含税金额 */
  AmountWithoutTax?: string;
  /** 税额 */
  TaxAmount?: string;
  /** 含税金额 */
  AmountWithTax?: string;
  /** 项目明细 */
  Items?: VatInvoiceItem[];
  /** 所属税局 */
  TaxBureau?: string;
  /** 通行费标志:Y、是;N、否 */
  TrafficFreeFlag?: string;
  /** 是否为红票 */
  RedLetterInvoiceMark?: boolean | null;
  /** 开具类型标识（0: 委托代开，1：自开，2：代开，3：代办退税 */
  IssuingTypeMark?: number | null;
  /** 代开销售方名称 */
  SellerAgentName?: string;
  /** 代开销售方税号 */
  SellerAgentTaxID?: string;
  /** 地区代码 */
  RegionCode?: string | null;
  /** 复核人 */
  ReviewerName?: string | null;
  /** 开票人 */
  IssuerName?: string | null;
  /** 收款人 */
  PayeeName?: string | null;
  /** 开票机号 */
  MachineCode?: string | null;
  /** 税控码/密码区 */
  TaxControlCode?: string | null;
  /** 价税合计（中文大写） */
  AmountWithTaxCN?: string | null;
  /** 税率 */
  TaxRate?: string | null;
  /** 特殊票种代码 */
  SpecialTicketCode?: string | null;
  /** 红字发票信息列表 */
  RedLetterInvoices?: RedLetterInvoiceItem[] | null;
  /** 全电类型 */
  FullElectronicType?: string | null;
  /** OFD版式文件下载链接 */
  OfdUrl?: string | null;
  /** PDF版式文件下载链接 */
  PdfUrl?: string | null;
  /** 原发票代码，对应蓝字发票代码。 */
  OriginalCode?: string;
  /** 原发票号码，对应蓝字发票号码。 */
  OriginalNumber?: string;
}

/** 发票商品 */
declare interface VatInvoiceGoodsInfo {
  /** 项目名称 */
  Item: string;
  /** 规格型号 */
  Specification: string;
  /** 单位 */
  MeasurementDimension: string;
  /** 价格 */
  Price: string;
  /** 数量 */
  Quantity: string;
  /** 金额 */
  Amount: string;
  /** 税率(如6%、免税) */
  TaxScheme: string;
  /** 税额 */
  TaxAmount: string;
}

/** 增值税发票返回值 */
declare interface VatInvoiceInfo {
  /** 校验码 */
  CheckCode?: string;
  /** 发票联次 */
  FormType?: string;
  /** 车船税 */
  TravelTax?: string;
  /** 购买方地址电话 */
  BuyerAddrTel?: string;
  /** 购买方银行账号 */
  BuyerBankAccount?: string;
  /** 公司印章内容 */
  CompanySealContent?: string;
  /** 税务局章内容 */
  TaxSealContent?: string;
  /** 服务类型 */
  ServiceName?: string;
  /** 市 */
  City?: string;
  /** 是否存在二维码（0：没有，1：有） */
  QRCodeMark?: number;
  /** 是否有代开标记（0：没有，1：有） */
  AgentMark?: number;
  /** 是否有通行费标记（0：没有，1：有） */
  TransitMark?: number;
  /** 是否有成品油标记（0：没有，1：有） */
  OilMark?: number;
  /** 发票名称 */
  Title?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 机打发票号码 */
  NumberConfirm?: string;
  /** 开票日期 */
  Date?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 税前金额 */
  PretaxAmount?: string;
  /** 合计税额 */
  Tax?: string;
  /** 机器编号 */
  MachineCode?: string;
  /** 密码区 */
  Ciphertext?: string;
  /** 备注 */
  Remark?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 销售方纳税人识别号 */
  SellerTaxID?: string;
  /** 销售方地址电话 */
  SellerAddrTel?: string;
  /** 销售方银行账号 */
  SellerBankAccount?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方纳税人识别号 */
  BuyerTaxID?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 开票人 */
  Issuer?: string;
  /** 复核人 */
  Reviewer?: string;
  /** 省 */
  Province?: string;
  /** 增值税发票项目信息 */
  VatInvoiceItemInfos?: VatInvoiceItemInfo[];
  /** 机打发票代码 */
  CodeConfirm?: string;
  /** 收款人 */
  Receiptor?: string;
  /** 是否有全电纸质票（0：没有，1：有） */
  ElectronicFullMark?: number;
  /** 全电号码 */
  ElectronicFullNumber?: string;
  /** 发票联名 */
  FormName?: string;
  /** 是否有区块链标记（0：没有，1：有） */
  BlockChainMark?: number;
  /** 是否有收购标记（0：没有，1：有） */
  AcquisitionMark?: number;
  /** 小计金额 */
  SubTotal?: string;
  /** 小计税额 */
  SubTax?: string;
}

/** 增值税发票项目明细 */
declare interface VatInvoiceItem {
  /** 行号 */
  LineNo?: string;
  /** 名称 */
  Name?: string;
  /** 规格 */
  Spec?: string;
  /** 单位 */
  Unit?: string;
  /** 数量 */
  Quantity?: string;
  /** 单价 */
  UnitPrice?: string;
  /** 不含税金额 */
  AmountWithoutTax?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  TaxAmount?: string;
  /** 税收分类编码 */
  TaxClassifyCode?: string;
  /** 运输工具类型 */
  VehicleType?: string;
  /** 运输工具牌号 */
  VehicleBrand?: string;
  /** 起始地 */
  DeparturePlace?: string;
  /** 到达地 */
  ArrivalPlace?: string;
  /** 运输货物名称 */
  TransportItemsName?: string;
  /** 建筑服务发生地 */
  ConstructionPlace?: string;
  /** 建筑项目名称 */
  ConstructionName?: string;
  /** 原始税率 */
  OriginalTaxRate?: string | null;
  /** 原始税额 */
  OriginalTaxAmount?: string | null;
  /** 零税率标识 */
  ZeroTaxRateMark?: string | null;
  /** 含税单价 */
  TaxIncludedUnitPrice?: string | null;
  /** 含税金额 */
  TaxIncludedAmount?: number | null;
}

/** 增值税发票项目信息 */
declare interface VatInvoiceItemInfo {
  /** 项目名称 */
  Name?: string;
  /** 规格型号 */
  Specification?: string;
  /** 单位 */
  Unit?: string;
  /** 数量 */
  Quantity?: string;
  /** 单价 */
  Price?: string;
  /** 金额 */
  Total?: string;
  /** 税率 */
  TaxRate?: string;
  /** 税额 */
  Tax?: string;
  /** 通行日期起 */
  DateStart?: string;
  /** 通行日期止 */
  DateEnd?: string;
  /** 车牌号 */
  LicensePlate?: string;
  /** 车辆类型 */
  VehicleType?: string;
  /** 序号 */
  SerialNumber?: string;
}

/** 增值税普通发票(卷票) */
declare interface VatInvoiceRoll {
  /** 发票名称 */
  Title?: string;
  /** 发票代码 */
  Code?: string;
  /** 发票号码 */
  Number?: string;
  /** 机打发票号码 */
  NumberConfirm?: string;
  /** 开票日期 */
  Date?: string;
  /** 校验码 */
  CheckCode?: string;
  /** 销售方名称 */
  Seller?: string;
  /** 销售方纳税人识别号 */
  SellerTaxID?: string;
  /** 购买方名称 */
  Buyer?: string;
  /** 购买方纳税人识别号 */
  BuyerTaxID?: string;
  /** 种类 */
  Category?: string;
  /** 价税合计（小写） */
  Total?: string;
  /** 价税合计（大写） */
  TotalCn?: string;
  /** 发票消费类型 */
  Kind?: string;
  /** 省 */
  Province?: string;
  /** 市 */
  City?: string;
  /** 是否有公司印章（0：没有，1：有） */
  CompanySealMark?: number;
  /** 是否存在二维码（1：有，0：无） */
  QRCodeMark?: number;
  /** 服务类型 */
  ServiceName?: string;
  /** 公司印章内容 */
  CompanySealContent?: string;
  /** 税务局章内容 */
  TaxSealContent?: string;
  /** 条目 */
  VatRollItems?: VatRollItem[];
}

/** 发票人员信息 */
declare interface VatInvoiceUserInfo {
  /** 名称 */
  Name: string;
  /** 纳税人识别号 */
  TaxId: string;
  /** 地 址、电 话 */
  AddrTel: string;
  /** 开户行及账号 */
  FinancialAccount: string;
}

/** 增值税普通发票（卷票）条目 */
declare interface VatRollItem {
  /** 项目名称 */
  Name?: string;
  /** 数量 */
  Quantity?: string;
  /** 单价 */
  Price?: string;
  /** 金额 */
  Total?: string;
}

/** 机动车销售统一发票信息 */
declare interface VehicleInvoiceInfo {
  /** 车辆类型 */
  CarType?: string;
  /** 厂牌型号 */
  PlateModel?: string;
  /** 产地 */
  ProduceAddress?: string;
  /** 合格证号 */
  CertificateNo?: string;
  /** 进口证明书号 */
  ImportNo?: string;
  /** LSVCA2NP9HN0xxxxx */
  VinNo?: string;
  /** 完税证书号 */
  PayTaxesNo?: string;
  /** 吨位 */
  Tonnage?: string;
  /** 限乘人数 */
  LimitCount?: string;
  /** 发动机号码 */
  EngineNo?: string;
  /** 商检单号 */
  BizCheckFormNo?: string;
  /** 主管税务机关代码 */
  TaxtationOrgCode?: string;
  /** 主管税务机关名称 */
  TaxtationOrgName?: string;
  /** 税率 */
  MotorTaxRate?: string;
  /** 银行账号 */
  MotorBankName?: string;
  /** 开户行 */
  MotorBankAccount?: string;
  /** 销售地址 */
  SellerAddress?: string;
  /** 销售电话 */
  SellerTel?: string;
  /** 购方身份证 */
  BuyerNo?: string;
}

/** 机动车登记证书识别结果 */
declare interface VehicleRegCertInfo {
  /** 识别出的字段名称(关键字)，支持以下字段：【注册登记信息栏/摘要信息栏、转移登记摘要信息栏】车辆型号、车辆识别代号/车架号、发动机号、制造厂名称、轴距、轮胎数、总质量、外廓尺寸、轴数、车辆出厂日期、发证日期、使用性质、车辆获得方式、车辆类型、国产/进口、燃料种类、车身颜色、发动机型号、车辆品牌、编号、转向形式、机动车所有人1、身份证明名称1、号码1、登记机关1、登记日期1机动车所有人2、身份证明名称2、号码2、登记机关2、登记日期2机动车所有人3、身份证明名称3、号码3、登记机关3、登记日期3机动车所有人4、身份证明名称4、号码4、登记机关4、登记日期4机动车所有人5、身份证明名称5、号码5、登记机关5、登记日期5机动车所有人6、身份证明名称6、号码6、登记机关6、登记日期6机动车所有人7、身份证明名称7、号码7、登记机关7、登记日期7【登记栏】机动车登记证书编号、标题（目前支持转让登记、抵押登记、解除抵押）[标题：转让登记]姓名/名称、身份证明名称/号码、获得方式、机动车登记编号、转让登记日期[标题：抵押登记]抵押权人姓名/名称、身份证明名称/号码、抵押登记日期[标题：解除抵押]解除抵押日期 */
  Name?: string;
  /** 识别出的字段名称对应的值，也就是字段name对应的字符串结果。 */
  Value?: string;
}

/** 运单识别对象 */
declare interface WaybillObj {
  /** 识别出的文本行内容 */
  Text?: string;
}

/** 英文OCR识别出的单词在原图中的四点坐标数组 */
declare interface WordCoordPoint {
  /** 英文OCR识别出的每个单词在原图中的四点坐标。 */
  WordCoordinate: Coord[];
}

/** 还原文本信息 */
declare interface WordItem {
  /** 文本块内容 */
  DetectedText?: string;
  /** 四点坐标 */
  Coord?: Polygon;
  /** 描述性信息 */
  AdvancedInfo?: string;
  /** 单词的四点坐标 */
  WordCoord?: WordPolygon[];
}

/** 单词坐标信息 */
declare interface WordPolygon {
  /** 文本块内容 */
  DetectedText?: string;
  /** 四点坐标 */
  Coord?: Polygon;
}

/** 识别出来的单词信息包括单词（包括单词Character和单词置信度confidence） */
declare interface Words {
  /** 置信度 0 ~100 */
  Confidence?: number;
  /** 候选字Character */
  Character?: string;
}

declare interface AdvertiseOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface AdvertiseOCRResponse {
  /** 检测到的文本信息，包括文本行内容、置信度、文本行坐标以及文本行旋转纠正后的坐标，具体内容请点击左侧链接。 */
  TextDetections?: AdvertiseTextDetection[];
  /** 图片分辨率信息，单位 px */
  ImageSize?: ImageSize;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ArithmeticOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 用于选择是否支持横屏拍摄。打开则支持横屏拍摄图片角度判断，角度信息在返回参数的angle中，默认值为true */
  SupportHorizontalImage?: boolean;
  /** 是否拒绝非速算图，打开则拒绝非速算图(注：非速算图是指风景人物等明显不是速算图片的图片)，默认值为false */
  RejectNonArithmeticPic?: boolean;
  /** 是否展开耦合算式中的竖式计算，默认值为false */
  EnableDispRelatedVertical?: boolean;
  /** 是否展示竖式算式的中间结果和格式控制字符，默认值为false */
  EnableDispMidResult?: boolean;
  /** 是否开启pdf识别，默认值为true */
  EnablePdfRecognize?: boolean;
  /** pdf页码，从0开始，默认为0 */
  PdfPageIndex?: number;
}

declare interface ArithmeticOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TextDetections?: TextArithmetic[];
  /** 图片横屏的角度(90度或270度) */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface AuditMaterialAgentRequest {
  /** 资料审核Agent类型，不同类型包含不同的输入、输出参数，提供不同的审核能力。枚举值：StorePicAudit： 商户照片审核 */
  AgentType: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M。 */
  ImageBase64?: string;
  /** 商户照片分类是否输出具体场景标签。注：开启后耗时会增加。 支持该入参的资料审核Agent类型：StorePicAudit */
  NeedSceneType?: boolean;
  /** 商户名称信息，辅助判断具体场景标签。注：仅SceneType配置为true时支持。 支持该出参的资料审核Agent类型：StorePicAudit */
  StoreInfoHint?: string;
  /** 水印提示排除类型，选择出参“水印提示”排除掉的水印类型，不传的话即代表任意水印都会提示。PhoneCam：手机相机水印WatermarkCam：水印相机水印 */
  IgnoreWatermarkCategories?: string[];
}

declare interface AuditMaterialAgentResponse {
  /** 商户照片类型 支持该出参的资料审核Agent类型：StorePicAudit */
  StoreLabel?: string[];
  /** 商户照片分类具体场景标签，输出3个最匹配的场景， 注：仅SceneType配置为true时支持。 支持该出参的资料审核Agent类型：StorePicAudit */
  SceneType?: string;
  /** 商户门头名称 支持该出参的资料审核Agent类型：StorePicAudit */
  StoreInfo?: StoreInfo[];
  /** 图片旋转角度（角度制），文本的水平方向为0°，顺时针为正，逆时针为负 支持该出参的资料审核Agent类型：StorePicAudit */
  Angle?: number;
  /** 区域篡改提示 */
  Tamper?: SceneWarnInfo;
  /** AIGC合成提示 */
  Synthesis?: SceneWarnInfo;
  /** 屏幕翻拍提示 */
  RemakeScreen?: SceneWarnInfo;
  /** 截图提示 */
  Screenshot?: SceneWarnInfo;
  /** 文字水印提示 */
  TextWatermark?: SceneWarnInfo;
  /** 水印内容，当未检测到文字水印时不返回，返回多组水印时以 | 分隔。 */
  WatermarkContent?: string;
  /** 模板图片提示 */
  Template?: SceneWarnInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BankCardOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 是否返回预处理（精确剪裁对齐）后的银行卡图片数据，默认false。 */
  RetBorderCutImage?: boolean;
  /** 是否返回卡号的切图图片数据，默认false。 */
  RetCardNoImage?: boolean;
  /** 复印件检测开关，如果输入的图片是银行卡复印件图片则返回告警，默认false。 */
  EnableCopyCheck?: boolean;
  /** 翻拍检测开关，如果输入的图片是银行卡翻拍图片则返回告警，默认false。 */
  EnableReshootCheck?: boolean;
  /** 边框遮挡检测开关，如果输入的图片是银行卡边框被遮挡则返回告警，默认false。 */
  EnableBorderCheck?: boolean;
  /** 是否返回图片质量分数（图片质量分数是评价一个图片的模糊程度的标准），默认false。 */
  EnableQualityValue?: boolean;
}

declare interface BankCardOCRResponse {
  /** 卡号 */
  CardNo?: string;
  /** 银行信息 */
  BankInfo?: string;
  /** 有效期，格式如：07/2023 */
  ValidDate?: string;
  /** 卡类型 */
  CardType?: string;
  /** 卡名字 */
  CardName?: string;
  /** 切片图片数据 */
  BorderCutImage?: string | null;
  /** 卡号图片数据 */
  CardNoImage?: string | null;
  /** WarningCode 告警码列表和释义：-9110:银行卡日期无效; -9111:银行卡边框不完整; -9112:银行卡图片反光;-9113:银行卡复印件;-9114:银行卡翻拍件（告警码可以同时存在多个） */
  WarningCode?: number[] | null;
  /** 图片质量分数，请求EnableQualityValue时返回（取值范围：0-100，分数越低越模糊，建议阈值≥50）。 */
  QualityValue?: number | null;
  /** 卡类别， 如： 标准实体银行卡、电子银行卡信息截图 */
  CardCategory?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BankSlipOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface BankSlipOCRResponse {
  /** 银行回单识别结果，具体内容请点击左侧链接。 */
  BankSlipInfos?: BankSlipInfo[];
  /** 图片旋转角度（角度制），文本的水平方向为0°，顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BizLicenseOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否返回告警码，默认为false */
  EnableCopyWarn?: boolean;
  /** 是否返回自动拼接的有效期，默认为true */
  EnablePeriodComplete?: boolean;
  /** 是否支持营业类证件识别（包括营业执照和非营业执照的其他证件），默认为false */
  EnableBusinessCertificate?: boolean;
}

declare interface BizLicenseOCRResponse {
  /** 统一社会信用代码（三合一之前为注册号） */
  RegNum?: string;
  /** 公司名称 */
  Name?: string;
  /** 注册资本 */
  Capital?: string;
  /** 法定代表人 */
  Person?: string;
  /** 地址 */
  Address?: string;
  /** 经营范围 */
  Business?: string;
  /** 主体类型 */
  Type?: string;
  /** 营业期限 */
  Period?: string;
  /** 组成形式 */
  ComposingForm?: string;
  /** 成立日期 */
  SetDate?: string;
  /** Code 告警码列表和释义：-9102 黑白复印件告警-9104 翻拍件告警-9108 经营范围识别异常告警（由于文字过小、模糊、反光、遮挡或明显倾斜等情况导致未能正常识别） */
  RecognizeWarnCode?: number[];
  /** 告警码说明：WARN_COPY_CARD 黑白复印件告警WARN_RESHOOT_CARD翻拍件告警WARN_EARLY_STOP 经营范围识别异常告警 */
  RecognizeWarnMsg?: string[];
  /** 是否为副本。1为是，-1为不是。 */
  IsDuplication?: number;
  /** 登记日期 */
  RegistrationDate?: string;
  /** 图片旋转角度(角度制)，文本的水平方向为0度；顺时针为正，角度范围是0-360度 */
  Angle?: number;
  /** 是否有国徽。false为没有，true为有。 */
  NationalEmblem?: boolean;
  /** 是否有二维码。false为没有，true为有。 */
  QRCode?: boolean;
  /** 是否有印章。false为没有，true为有。 */
  Seal?: boolean;
  /** 标题 */
  Title?: string;
  /** 编号 */
  SerialNumber?: string;
  /** 登记机关 */
  RegistrationAuthority?: string;
  /** 是否是电子营业执照。false为没有，true为有。 */
  Electronic?: boolean;
  /** 非营业执照的营业类证件识别结果，将以结构化形式呈现。 */
  BusinessCertificate?: BusinessCertificateInfo[];
  /** 重要提示字段 */
  Important?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface BusinessCardOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 可选字段，根据需要选择是否请求对应字段。目前支持的字段为：RetImageType-“PROPROCESS” 图像预处理，string 类型。图像预处理功能为，检测图片倾斜的角度，将原本倾斜的图片围绕中心点转正，最终输出一张正的名片抠图。SDK 设置方式参考：Config = Json.stringify({"RetImageType":"PROPROCESS"})API 3.0 Explorer 设置方式参考：Config = {"RetImageType":"PROPROCESS"} */
  Config?: string;
}

declare interface BusinessCardOCRResponse {
  /** 名片识别结果，具体内容请点击左侧链接。 */
  BusinessCardInfos?: BusinessCardInfo[];
  /** 返回图像预处理后的图片，图像预处理未开启时返回内容为空。 */
  RetImageBase64?: string;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CarInvoiceOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface CarInvoiceOCRResponse {
  /** 购车发票识别结果，具体内容请点击左侧链接。 */
  CarInvoiceInfos?: CarInvoiceInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ChatMultimodalOCRRequest {
  /** 模型名称，当前仅支持 youtu-vl-ocr。 */
  Model: string;
  /** 对话消息数组。至少包含一条 Role=user 的消息，且 user 消息中必须包含一张图片（通过 Contents 中 Type=image_url 的元素传入）。 */
  Messages: Message[];
  /** 是否以流式 SSE 返回。- false（默认）：同步返回 JSON；- true：返回 text/event-stream 流，服务端每 15 秒发送一次心跳帧，核心计算完成后一次性下发结果帧与终止帧。当 OCR 整链路耗时可能超过云网关同步超时（30 秒）时建议开启。 */
  Stream?: boolean;
  /** 采样温度，可选，默认 0。 */
  Temperature?: number;
  /** 最大输出 Token 数，可选，默认 4096。 */
  MaxTokens?: number;
}

declare interface ChatMultimodalOCRResponse {
  /** 响应生成时间，Unix 秒级时间戳。 */
  Created?: number;
  /** 响应 ID，与 RequestId 一致。 */
  Id?: string;
  /** 实际使用的模型名称。 */
  Model?: string;
  /** 推理结果列表。当前固定返回 1 条。 */
  Choices?: Choice[];
  /** Token 使用统计，用于计费对账。 */
  Usage?: Usage;
  /** 唯一请求 ID，每次请求都会返回。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。 */
  RequestId?: string;
}

declare interface ClassifyDetectOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 可以指定要识别的票证类型,指定后不出现在此列表的票证将不返回类型。不指定时默认返回所有支持类别票证的识别信息。以下是当前支持的类型：IDCardFront: 身份证正面识别IDCardBack: 身份证背面识别Passport: 护照BusinessCard: 名片识别BankCard: 银行卡识别VehicleLicenseFront: 行驶证主页识别VehicleLicenseBack: 行驶证副页识别DriverLicenseFront: 驾驶证主页识别DriverLicenseBack: 驾驶证副页识别PermitFront: 港澳台通行证正面ResidenceBooklet: 户口本资料页MainlandPermitFront: 港澳台来往内地通行证正面HmtResidentPermitFront: 港澳台居住证正面HmtResidentPermitBack: 港澳台居住证背面EstateCert: 不动产证BizLicense: 营业执照ForeignPermanentResidentFront: 外国人永居证正面识别ForeignPermanentResidentBack: 外国人永居证背面识别RoadTransportQualificationCert: 道路运输从业资格证识别RoadTransportPermit: 道路运输证识别BirthCert 出生证明MarriageCert 结婚证 */
  DiscernType?: string[];
}

declare interface ClassifyDetectOCRResponse {
  /** 智能卡证分类结果。当图片类型不支持分类识别或者识别出的类型不在请求参数DiscernType指定的范围内时，返回结果中的Type字段将为空字符串，Name字段将返回"其它" */
  ClassifyDetectInfos?: ClassifyDetectInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ClassifyStoreNameRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否输出具体场景标签。注：开启后耗时会增加。 */
  SceneType?: boolean;
  /** 输入商户名称，辅助判断具体场景标签。注：仅SceneType配置为true时支持。 */
  StoreInfo?: string;
}

declare interface ClassifyStoreNameResponse {
  /** 门头照标签 */
  StoreLabel?: string[];
  /** 具体场景标签，输出3个最匹配的场景， 注：仅SceneType配置为true时支持。 */
  SceneType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface CropEnhanceImageOCRRequest {
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，默认值为1。 */
  PdfPageNumber?: number;
  /** 0表示关闭切边1表示开启切边，默认为1 */
  Crop?: number;
  /** 0表示关闭弯曲矫正1表示开启弯曲矫正，默认为1 */
  Deskew?: number;
  /** 0表示返回处理后的图和坐标，默认为01表示只返回坐标，不返回图片 */
  OnlyPosition?: number;
  /** 默认-1-1 不处理增强1 增亮2 增强并锐化3 黑白4 灰度5 去阴影增强6 点阵图 */
  EnhanceType?: number;
  /** 0表示不矫正图像方向，默认为0 1表示矫正图像方向 */
  AdjustOrientation?: number;
}

declare interface CropEnhanceImageOCRResponse {
  /** 处理后图的宽 */
  CroppedWidth?: number;
  /** 处理后图的高 */
  CroppedHeight?: number;
  /** 图像处理后的jpg图片，base64格式该字段后续不返回内容，请使用CroppedImageUrl */
  CroppedImage?: string;
  /** 图像处理后的jpg图片参数格式：url格式 */
  CroppedImageUrl?: string;
  /** 切图区域的4个角点坐标, 是个长度为8的数组[0,1,2,3,4,5,6,7](0,1) 左上角坐标(2,3) 右上角坐标(4,5) 右下角坐标(6,7) 左下角坐标 */
  Position?: number[];
  /** 图像角度，AdjustOrientation =1时生效, 返回值如下 -1: 失败 0、90、180、270 */
  Angle?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeExtractDocAgentJobRequest {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
}

declare interface DescribeExtractDocAgentJobResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 配置结构化文本信息。AgentType为0按照这个结构返回 */
  StructuralList?: GroupInfo[];
  /** 任务执行错误码。当任务状态不为 FAIL 时，该值为""。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 FAIL 时，该值为""。 */
  ErrorMessage?: string;
  /** 任务状态。WAIT：等待中，RUN：执行中，FAIL：任务失败，DONE：任务成功 */
  JobStatus?: string;
  /** 思考过程 */
  ThoughtContent?: string;
  /** 定制的json结构字符串，主要用于快速定制输出的agent输出结构。推荐用于POC场景 */
  AgentResultJson?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMarkEssayAgentJobRequest {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
}

declare interface DescribeMarkEssayAgentJobResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 配置结构化文本信息。 */
  SentenceSuggests?: MarkEssaySuggestions[];
  /** 任务执行错误码。当任务状态不为 FAIL 时，该值为""。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 FAIL 时，该值为""。 */
  ErrorMessage?: string;
  /** 任务状态。WAIT：等待中，RUN：执行中，FAIL：任务失败，DONE：任务成功 */
  JobStatus?: string;
  /** 支持题目结构化、批改场景的结构。AgentType为1、2都按照这个结构返回 */
  QuestionInfo?: QuestionInfo[];
  /** 定制的json结构字符串，主要用于快速定制输出的agent输出结构。推荐用于POC场景 */
  AgentResultJson?: string;
  /** 扩展字段 */
  ThoughtContent?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeMultimodalDocParseJobRequest {
  /** 解析任务ID。由创建任务接口返回。 */
  TaskId: string;
}

declare interface DescribeMultimodalDocParseJobResponse {
  /** 任务状态。取值：Created：已创建，等待处理Processing：处理中Success：成功Failed：失败Unknown：未知 */
  Status?: string;
  /** 任务执行错误码。当任务状态不为 Failed 时，该值为“”。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 Failed 时，该值为“”。 */
  ErrorMessage?: string;
  /** 结果的临时下载地址。文件类型为 zip 压缩包，下载链接有效期 30 分钟。压缩包内包含 .md、.json 以及 images 文件夹。仅当任务状态为 Success 时返回该字段。 */
  ResultUrl?: string;
  /** 解析失败的页码列表。仅当任务状态为 Success 时返回该字段。 */
  FailedPages?: ReconstructDocumentFailedPage[];
  /** 解析成功页数。 */
  SuccessPageNum?: number;
  /** 解析失败页数。 */
  FailPageNum?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQuestionMarkAgentJobRequest {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
}

declare interface DescribeQuestionMarkAgentJobResponse {
  /** 任务执行错误码。当任务状态不为 FAIL 时，该值为""。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 FAIL 时，该值为""。 */
  ErrorMessage?: string;
  /** 任务状态。WAIT：等待中，RUN：执行中，FAIL：任务失败，DONE：任务成功 */
  JobStatus?: string;
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 试题批改信息 （该字段后续废弃，使用QuestionInfo兼容多页批改场景） */
  MarkInfos?: MarkInfo[];
  /** 试题批改信息。 */
  QuestionInfo?: QuestionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DescribeQuestionSplitJobRequest {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
}

declare interface DescribeQuestionSplitJobResponse {
  /** 切题详情 */
  QuestionInfo?: QuestionInfo[];
  /** 任务执行错误码。当任务状态不为 FAIL 时，该值为""。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 FAIL 时，该值为""。 */
  ErrorMessage?: string;
  /** 任务状态。枚举值：WAIT： 等待中RUN： 执行中FAIL： 任务失败DONE： 任务成功 */
  JobStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface DriverLicenseOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** FRONT 为驾驶证主页正面（有红色印章的一面），BACK 为驾驶证副页正面（有档案编号的一面）。DOUBLE 支持自动识别驾驶证正副页单面，和正副双面同框识别默认值为：FRONT。 */
  CardSide?: string;
}

declare interface DriverLicenseOCRResponse {
  /** 驾驶证正页姓名 */
  Name?: string;
  /** 性别 */
  Sex?: string;
  /** 国籍 */
  Nationality?: string;
  /** 住址 */
  Address?: string;
  /** 出生日期（YYYY-MM-DD） */
  DateOfBirth?: string;
  /** 初次领证日期（YYYY-MM-DD） */
  DateOfFirstIssue?: string;
  /** 准驾车型 */
  Class?: string;
  /** 有效期开始时间（YYYY-MM-DD） */
  StartDate?: string;
  /** 有效期截止时间（新版驾驶证返回 YYYY-MM-DD，老版驾驶证返回有效期限 X年；若驾驶证有效期为长期，则返回"长期"） */
  EndDate?: string;
  /** 驾驶证正页证号 */
  CardCode?: string;
  /** 档案编号 */
  ArchivesCode?: string;
  /** 记录 */
  Record?: string;
  /** Code 告警码列表和释义：-9102 复印件告警-9103 翻拍件告警-9104 反光告警-9105 模糊告警-9106 边框不完整告警注：告警码可以同时存在多个 */
  RecognizeWarnCode?: number[];
  /** 告警码说明：WARN_DRIVER_LICENSE_COPY_CARD 复印件告警WARN_DRIVER_LICENSE_SCREENED_CARD 翻拍件告警WARN_DRIVER_LICENSE_REFLECTION 反光告警WARN_DRIVER_LICENSE_BLUR 模糊告警WARN_DRIVER_LICENSE_BORDER_INCOMPLETE 边框不完整告警注：告警信息可以同时存在多个 */
  RecognizeWarnMsg?: string[];
  /** 发证单位 */
  IssuingAuthority?: string;
  /** 状态（仅电子驾驶证支持返回该字段） */
  State?: string;
  /** 累积记分（仅电子驾驶证支持返回该字段） */
  CumulativeScore?: string;
  /** 当前时间（仅电子驾驶证支持返回该字段） */
  CurrentTime?: string;
  /** 生成时间（仅电子驾驶证支持返回该字段） */
  GenerateTime?: string;
  /** 驾驶证副页姓名 */
  BackPageName?: string;
  /** 驾驶证副页证号 */
  BackPageCardCode?: string;
  /** 驾驶证类型电子驾驶证：Electronic普通驾驶证：Normal */
  DriverLicenseType?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnglishOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。像素须介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。像素须介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 单词四点坐标开关，开启可返回图片中单词的四点坐标。该参数默认值为false。 */
  EnableCoordPoint?: boolean;
  /** 候选字开关，开启可返回识别时多个可能的候选字（每个候选字对应其置信度）。该参数默认值为false。 */
  EnableCandWord?: boolean;
  /** 预处理开关，功能是检测图片倾斜的角度，将原本倾斜的图片矫正。该参数默认值为true。 */
  Preprocess?: boolean;
}

declare interface EnglishOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TextDetections?: TextDetectionEn[];
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angel?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EnterpriseLicenseOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface EnterpriseLicenseOCRResponse {
  /** 企业证照识别结果，具体内容请点击左侧链接。 */
  EnterpriseLicenseInfos?: EnterpriseLicenseInfo[];
  /** 图片旋转角度（角度制），文本的水平方向为0°，顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EraseHandwrittenImageOCRRequest {
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，默认值为1。 */
  PdfPageNumber?: number;
  /** 0表示关闭切边，默认为01表示开启切边 */
  Crop?: number;
  /** 0表示关闭弯曲矫正，默认为01表示开启弯曲矫正 */
  Deskew?: number;
  /** 0表示关闭增强锐化，默认为01表示开启增强锐化 */
  Sharpen?: number;
  /** 0表示返回黑白图像1表示返回彩色图像，默认为1 */
  Grayscale?: number;
}

declare interface EraseHandwrittenImageOCRResponse {
  /** 图像处理后的jpg图片，base64格式 */
  Image?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface EstateCertOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface EstateCertOCRResponse {
  /** 权利人 */
  Obligee?: string;
  /** 共有情况 */
  Ownership?: string;
  /** 坐落 */
  Location?: string;
  /** 不动产单元号 */
  Unit?: string;
  /** 权利类型 */
  Type?: string;
  /** 权利性质 */
  Property?: string;
  /** 用途 */
  Usage?: string;
  /** 面积 */
  Area?: string;
  /** 使用期限 */
  Term?: string;
  /** 权利其他状况，多行会用换行符\n连接。 */
  Other?: string;
  /** 图片旋转角度 */
  Angle?: number;
  /** 不动产权号 */
  Number?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExtractDocAgentRequest {
  /** 图片/PDF的 Base64 值。 要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。 图片支持的像素范围：需介于20-10000px之间。 图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。 要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。 图片支持的像素范围：需介于20-10000px之间。 图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 自定义抽取需要的字段名称、字段类型、字段提示词。 */
  ItemNames?: ItemNames[];
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF时有效。 */
  PdfPageNumber?: number;
  /** 是否需要返回坐标默认值：false */
  EnableCoord?: boolean;
  /** 是否需要开启审核逻辑(支持对字段配置比对内容和比对的语意规则)默认值：false */
  EnableAudit?: boolean;
}

declare interface ExtractDocAgentResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 配置结构化文本信息。 */
  StructuralList?: GroupInfo[];
  /** 任务执行错误码。当任务状态不为 FAIL 时，该值为""。 */
  ErrorCode?: string;
  /** 任务执行错误信息。当任务状态不为 FAIL 时，该值为""。 */
  ErrorMessage?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExtractDocBasicRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 自定义结构化功能需返回的字段名称，例：若客户只想返回姓名、性别两个字段的识别结果，则输入ItemNames=["姓名","性别"] */
  ItemNames?: string[];
  /** 是否开启全文字段识别 */
  ReturnFullText?: boolean;
  /** 配置id支持：General -- 通用场景GeneralNoDate -- 无后处理日期格式模版OnlineTaxiItinerary -- 网约车行程单RideHailingDriverLicense -- 网约车驾驶证RideHailingTransportLicense -- 网约车运输证WayBill -- 快递运单AccountOpeningPermit -- 银行开户许可证InvoiceEng -- 国际发票模板Coin --钱币识别模板OnboardingDocuments -- 入职材料识别PropertyOwnershipCertificate -- 房产证识别RealEstateCertificate --不动产权证识别HouseEncumbranceCertificate -- 他权证识别CarInsurance -- 车险保单MultiRealEstateCertificate -- 房产证、不动产证、产权证等材料合一模板 */
  ConfigId?: string;
  /** 是否打开印章识别 */
  EnableSealRecognize?: boolean;
}

declare interface ExtractDocBasicResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负 */
  Angle?: number;
  /** 配置结构化文本信息 */
  StructuralList?: GroupInfo[];
  /** 还原文本信息 */
  WordList?: WordItem[];
  /** 全部印章信息 */
  SealInfos?: SealInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ExtractDocMultiRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别。 */
  PdfPageNumber?: number;
  /** 自定义结构化功能需返回的字段名称，例：若客户想新增返回姓名、性别两个字段的识别结果，则输入ItemNames=["姓名","性别"] */
  ItemNames?: string[];
  /** true：仅输出自定义字段false：输出默认字段+自定义字段默认true */
  ItemNamesShowMode?: boolean;
  /** 是否开启全文字段识别 */
  ReturnFullText?: boolean;
  /** 配置id支持：General -- 通用场景InvoiceEng -- 国际invoice模板WayBillEng --海运订单模板CustomsDeclaration -- 进出口报关单WeightNote -- 磅单MedicalMeter -- 血压仪表识别BillOfLading -- 海运提单EntrustmentBook -- 海运托书Statement -- 对账单识别模板BookingConfirmation -- 配舱通知书识别模板AirWayBill -- 航空运单识别模板Table -- 表格模板SteelLabel -- 实物标签识别模板CarInsurance -- 车辆保险单识别模板MultiRealEstateCertificate -- 房产材料识别模板MultiRealEstateMaterial -- 房产证明识别模板HongKongUtilityBill -- 中国香港水电煤单识别模板OverseasCheques -- 海外支票RegistrationCertificate -- 备案证u200bGridPhoto -- 电网系统照片u200bSignaturePage -- 签署页u200bSalesDeliveryNote -- 销售发货单 */
  ConfigId?: string;
  /** 是否开启全文字段坐标值的识别 */
  EnableCoord?: boolean;
  /** 是否开启父子key识别，默认是 */
  OutputParentKey?: boolean;
  /** 模板的单个属性配置 */
  ConfigAdvanced?: ConfigAdvanced;
  /** cn时，添加的key为中文en时，添加的key为英语 */
  OutputLanguage?: string;
  /** 自定义抽取需要的字段名称、字段类型、字段提示词 */
  NewItemNames?: ItemNames[];
  /** 文档抽取（多模态）识别服务所用的算法模型版本-目前入参支持“1.0”和“2.0“两个输入。2026年7月20日开始，默认为“2.0”，之前使用过本接口的账号若未填写本参数默认为“1.0”。2026年7月20日后开通服务的账号仅支持输入“2.0”。不同算法模型版本对应的文档抽取识别算法不同，新版本的整体效果会优于旧版本，建议使用“2.0”版本。示例值：2.0 */
  MultiModelVersion?: string;
}

declare interface ExtractDocMultiResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负 */
  Angle?: number;
  /** 配置结构化文本信息 */
  StructuralList?: GroupInfo[];
  /** 还原文本信息 */
  WordList?: WordItem[];
  /** 样本识别字段数 */
  TokenNum?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GeneralAccurateOCRRequest {
  /** 图片/PDF的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否返回单字信息，默认值为false，注：仅ConfigID配置为OCR时支持。 */
  IsWords?: boolean;
  /** 是否开启原图切图检测功能，开启后可提升“整图面积大，但单字符占比面积小”（例如：试卷）场景下的识别效果，默认关，注：仅ConfigID配置为OCR时支持。 */
  EnableDetectSplit?: boolean;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 文本检测开关，默认为true。设置为false可直接进行单行识别，适用于仅包含正向单行文本的图片场景。 */
  EnableDetectText?: boolean;
  /** 配置ID支持： OCR -- 通用场景 MulOCR--多语种场景，默认值为OCR */
  ConfigID?: string;
  /** 需要识别的文字类型，默认识别全部类型的文字。 0：自动识别全部类型文字 1：仅识别手写体文字 2：仅识别印刷体文字当config id=OCR 且 iswords 是false 时 才生效 */
  WordsType?: string;
}

declare interface GeneralAccurateOCRResponse {
  /** 检测到的文本信息，包括文本行内容、置信度、文本行坐标以及文本行旋转纠正后的坐标，具体内容请点击左侧链接。 */
  TextDetections?: TextDetection[];
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angel?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GeneralBasicOCRRequest {
  /** 图片/PDF的 Base64 值。要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 保留字段。 */
  Scene?: string;
  /** 识别语言类型。支持自动识别语言类型，同时支持自选语言种类，默认中英文混合(zh)，各种语言均支持与英文混合的文字识别。可选值：zh：中英混合zh_rare：支持英文、数字、中文生僻字、繁体字，特殊符号等auto：自动mix：多语言混排场景中,自动识别混合语言的文本jap：日语kor：韩语spa：西班牙语fre：法语ger：德语por：葡萄牙语vie：越语may：马来语rus：俄语ita：意大利语hol：荷兰语swe：瑞典语fin：芬兰语dan：丹麦语nor：挪威语hun：匈牙利语tha：泰语hi：印地语ara：阿拉伯语 */
  LanguageType?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否返回单字信息，默认关 */
  IsWords?: boolean;
}

declare interface GeneralBasicOCRResponse {
  /** 检测到的文本信息，包括文本行内容、置信度、文本行坐标以及文本行旋转纠正后的坐标，具体内容请点击左侧链接。 */
  TextDetections?: TextDetection[];
  /** 检测到的语言类型，目前支持的语言类型参考入参LanguageType说明。 */
  Language?: string;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angel?: number;
  /** 图片为PDF时，返回PDF的总页数，默认为0 */
  PdfPageSize?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GeneralEfficientOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 7M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 7M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface GeneralEfficientOCRResponse {
  /** 检测到的文本信息，包括文本行内容、置信度、文本行坐标以及文本行旋转纠正后的坐标，具体内容请点击左侧链接。 */
  TextDetections?: TextDetection[];
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angel?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GeneralFastOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface GeneralFastOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TextDetections: TextDetection[];
  /** 检测到的语言，目前支持的语种范围为：简体中文、繁体中文、英文、日文、韩文。未来将陆续新增对更多语种的支持。返回结果含义为：zh - 中英混合，jap - 日文，kor - 韩文。 */
  Language: string;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负 */
  Angel: number;
  /** 图片为PDF时，返回PDF的总页数，默认为0 */
  PdfPageSize: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GeneralHandwritingOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 场景字段，默认不用填写。可选值:only_hw 表示只输出手写体识别结果，过滤印刷体。 */
  Scene?: string;
  /** 是否开启单字的四点定位坐标输出，默认值为false。 */
  EnableWordPolygon?: boolean;
  /** 文本检测开关，默认值为true。设置为false表示直接进行单行识别，可适用于识别单行手写体签名场景。 */
  EnableDetectText?: boolean;
}

declare interface GeneralHandwritingOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TextDetections?: TextGeneralHandwriting[];
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angel?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateTextEmbeddingRequest {
  /** 选择生成向量的模型（不同模型计费单价不同）。取值：0：text-embedding-flash1：text-embedding */
  Model: string;
  /** 输入文本列表。单次最多 7 条，单条不超过 2000 字符。 */
  Inputs: string[];
  /** 文本向量化类型。取值：query：查询文本，用于检索场景的查询侧document：文档文本，用于检索场景的文档侧默认值：document */
  TextType?: string;
  /** 自定义任务指令词，用于指定向量化任务。最大 2000 字符。不传时按 TextType 使用系统默认指令词。 */
  Instruction?: string;
}

declare interface GenerateTextEmbeddingResponse {
  /** 向量化结果列表。顺序与输入 Inputs 列表一一对应。 */
  Data?: EmbeddingObject[];
  /** 输入 Token 数。 */
  InputTokens?: number;
  /** 总 Token 数。 */
  TotalTokens?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GenerateVLEmbeddingRequest {
  /** 选择生成向量的模型。取值：0：vl-embedding-4b1：vl-embedding-8b2：vl-embedding-flash */
  Model: string;
  /** 内容类型标识。取值：1：文本2：图像 URL3：视频 URL4：图文混合 */
  Type: string;
  /** 文本内容。仅当 Type 为 1 或 4 时必填，单条文本不超过 2000 字符。 */
  Text?: string;
  /** 图像地址，支持公网 http/https 链接或 base64 内容。仅当 Type 为 2 或 4 时必填。 */
  ImageUrl?: string;
  /** 视频地址，支持公网 http/https 链接或 base64 内容。仅当 Type 为 3 时必填。 */
  VideoUrl?: string;
  /** 检索场景，未传入该参数时将自动匹配。取值：0：自动匹配1：图搜图（找同款、相似图），仅 Type 为 2 或 4 时可用2：图文搜图（图 + 问题），仅 Type 为 4 时可用3：文搜图（纯文本搜图），仅 Type 为 1 或 4 时可用4：文搜视频（纯文本搜视频），仅 Type 为 1 或 4 时可用5：图搜视频、图文搜视频，仅 Type 为 2 或 4 时可用 */
  SearchMode?: string;
}

declare interface GenerateVLEmbeddingResponse {
  /** 向量化结果列表。单条图文混合输入可能返回多个向量。 */
  Data?: EmbeddingObject[];
  /** 输入 Token 数，多模态场景含图像、视频折算的 Token。 */
  InputTokens?: number;
  /** 总 Token 数。 */
  TotalTokens?: number;
  /** 输入 token 用量明细，按输入模态拆分，某模态无输入时对应字段为 0。 */
  InputTokensDetails?: InputTokensDetailsObject;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetOCRResultRequest {
  /** token值 */
  OCRToken: string;
}

declare interface GetOCRResultResponse {
  /** ocr业务类型 */
  Type?: string;
  /** ocr结果 */
  OCRResult?: OCRResult;
  /** requestid 信息 */
  RequestIdInfos?: RequestIdInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface GetOCRTokenRequest {
  /** 业务类型，如身份证识别为IDCardOCR */
  Type: string;
  /** 身份证配置信息 */
  IDCardConfig?: IDCardConfig;
}

declare interface GetOCRTokenResponse {
  /** token值 */
  OCRToken?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface HKIDCardOCRRequest {
  /** 是否返回人像照片。 */
  ReturnHeadImage?: boolean;
  /** 是否鉴伪。 */
  DetectFake?: boolean;
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface HKIDCardOCRResponse {
  /** 中文姓名 */
  CnName?: string;
  /** 英文姓名 */
  EnName?: string;
  /** 中文姓名对应电码 */
  TelexCode?: string;
  /** 性别 ：“男M”或“女F” */
  Sex?: string;
  /** 出生日期 */
  Birthday?: string;
  /** 永久性居民身份证。0：非永久；1：永久；-1：未知。 */
  Permanent?: number;
  /** 身份证号码 */
  IdNum?: string;
  /** 证件符号，出生日期下的符号，例如"***AZ" */
  Symbol?: string;
  /** 首次签发日期 */
  FirstIssueDate?: string;
  /** 最近领用日期 */
  CurrentIssueDate?: string;
  /** 真假判断。0：无法判断（图像模糊、不完整、反光、过暗等导致无法判断）；1：假；2：真。 */
  FakeDetectResult?: number | null;
  /** Base64编码的证件左侧人像大图 */
  HeadImage?: string | null;
  /** Base64编码的证件右侧人像小图 */
  SmallHeadImage?: string | null;
  /** 该字段已废弃， 将固定返回空数组，不建议使用。 */
  WarningCode?: number[];
  /** 该字段仅对国际站请求起作用，国内站该字段将固定返回空数组。国际站告警码如下： 告警码-9101 证件边框不完整告警-9102 证件复印件告警-9103 证件翻拍告警-9104 证件PS告警-9107 证件反光告警-9108 证件模糊告警-9109 告警能力未开通 */
  WarnCardInfos?: number[];
  /** 证件透明视窗内的文本信息 */
  WindowEmbeddedText?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface HandwritingEssayOCRRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为前3页。 */
  PdfPageNumber?: number;
  /** 配置id支持：ArticleRecognize -- 手写中文作文模板ArticleRecognizeEng -- 手写英文作文模板默认：ArticleRecognize */
  ConfigId?: string;
  /** 模板的单个属性配置 */
  Scene?: string;
}

declare interface HandwritingEssayOCRResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负 */
  Angle?: number;
  /** 还原文本信息 */
  WordList?: WordItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface IDCardOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** FRONT：身份证有照片的一面（人像面），BACK：身份证有国徽的一面（国徽面），该参数如果不填，将为您自动判断身份证正反面。 */
  CardSide?: string;
  /** 以下可选字段均为bool 类型，默认false：CropIdCard，身份证照片裁剪（去掉证件外多余的边缘、自动矫正拍摄角度）CropPortrait，人像照片裁剪（自动抠取身份证头像区域）CopyWarn，复印件告警BorderCheckWarn，边框不完整和框内遮挡告警ReshootWarn，屏幕翻拍告警DetectPsWarn，疑似存在PS痕迹告警（CardWarnType参数为 Advanced时同时开启电子身份证、水印告警）TempIdWarn，临时身份证告警InvalidDateWarn，身份证有效日期不合法告警Quality，图片质量分数（评价图片的模糊程度）MultiCardDetect，是否开启正反面同框识别（仅支持二代身份证正反页同框识别或临时身份证正反页同框识别）ReflectWarn，是否开启反光检测KeyCheck，是否开启字段名称（Key）的完整性及反光检测ValueCheck，是否开启字段值（Value）的完整性及反光检测SDK 设置方式参考：Config = Json.stringify({"CropIdCard":true,"CropPortrait":true})API 3.0 Explorer 设置方式参考：Config = {"CropIdCard":true,"CropPortrait":true} */
  Config?: string;
  /** 默认值为true，打开识别结果纠正开关。开关开启后，身份证号、出生日期、性别，三个字段会进行矫正补齐，统一结果输出；若关闭此开关，以上三个字段不会进行矫正补齐，保持原始识别结果输出，若原图出现篡改情况，这三个字段的识别结果可能会不统一。 */
  EnableRecognitionRectify?: boolean;
  /** 默认值为false。此开关需要在反光检测开关开启下才会生效（即此开关生效的前提是config入参里的"ReflectWarn":true），若EnableReflectDetail设置为true，则会返回反光点覆盖区域详情。反光点覆盖区域详情分为四部分：人像照片位置、国徽位置、识别字段位置、其他位置。一个反光点允许覆盖多个区域，且一张图片可能存在多个反光点。 */
  EnableReflectDetail?: boolean;
  /** 用于控制是否开启日期校验，默认值为true，打开会进行日期校验。 */
  EnableDateVerify?: boolean;
  /** 告警类型枚举值：Basic： 使用基础卡证告警能力（含基础PS告警）Advanced： 开启进阶PS告警能力，PS告警效果更佳但需要更长耗时默认值：Basic */
  CardWarnType?: string;
}

declare interface IDCardOCRResponse {
  /** 姓名（人像面） */
  Name?: string;
  /** 性别（人像面） */
  Sex?: string;
  /** 民族（人像面） */
  Nation?: string;
  /** 出生日期（人像面） */
  Birth?: string;
  /** 地址（人像面） */
  Address?: string;
  /** 身份证号（人像面） */
  IdNum?: string;
  /** 发证机关（国徽面） */
  Authority?: string;
  /** 证件有效期（国徽面） */
  ValidDate?: string;
  /** 扩展信息，不请求则不返回，具体输入参考示例3和示例4。IdCard，裁剪后身份证照片的base64编码，请求 Config.CropIdCard 时返回；Portrait，身份证头像照片的base64编码，请求 Config.CropPortrait 时返回；Quality，图片质量分数，请求 Config.Quality 时返回（取值范围：0 ~ 100，分数越低越模糊，建议阈值≥50）;BorderCodeValue，身份证边框不完整告警阈值分数，请求 Config.BorderCheckWarn时返回（取值范围：0 ~ 100，分数越低边框遮挡可能性越低，建议阈值≤50）;IsKeyValid， 字段名称（Key）的聚合检测结果，请求 Config.KeyCheck 时返回，所有字段名称均完整且无反光时返回true，否则返回false；IsValueValid，字段值（Value）的聚合检测结果，请求 Config.ValueCheck 时返回，所有字段值均完整且无反光时返回true，否则返回false；WarnInfos，告警信息，Code 告警码列表和释义：-9109 身份证有效日期不合法告警，-9101 身份证边框不完整告警，-9102 身份证复印件告警（黑白及彩色复印件）,-9108 身份证复印件告警（仅黑白复印件），-9103 身份证翻拍告警，-9105 身份证框内遮挡告警，-9104 临时身份证告警，-9106 身份证疑似存在PS痕迹告警，-9107 身份证反光告警，-9110 电子身份证告警（仅CardWarnType参数为Advanced时），-9111 水印告警 */
  AdvancedInfo?: string;
  /** 反光点覆盖区域详情结果，具体内容请点击左侧链接 */
  ReflectDetailInfos?: ReflectDetailInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ImageEnhancementRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 默认为空，ReturnImage的取值以及含义如下：“preprocess”: 返回预处理后的图片数据“origin”：返回原图片数据" ":不返回图片数据 */
  ReturnImage?: string;
  /** 默认值为1，指定图像增强方法：1：切边增强2：弯曲矫正202：黑白模式204：提亮模式205：灰度模式207：省墨模式208：文字锐化（适合非彩色图片）300:自动增强（自动从301～304选择任务类型）301：去摩尔纹302：去除阴影303：去除模糊 304：去除过曝 */
  TaskType?: number;
}

declare interface ImageEnhancementResponse {
  /** 图片数据标识：“origin”：原图“preprocess”:预处理后的图 */
  ImageTag?: string;
  /** 图片数据，返回预处理后图像或原图像base64字符 */
  Image?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface LicensePlateOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface LicensePlateOCRResponse {
  /** 识别出的车牌号码。 */
  Number?: string;
  /** 置信度，0 - 100 之间。 */
  Confidence?: number;
  /** 文本行在原图片中的像素坐标框。 */
  Rect?: Rect;
  /** 识别出的车牌颜色，目前支持颜色包括 “白”、“黑”、“蓝”、“绿”、“黄”、“黄绿”、“临牌”、“喷漆”、“其它”。 */
  Color?: string;
  /** 全部车牌信息。 */
  LicensePlateInfos?: LicensePlateInfo[];
  /** 车牌类别， 如： 标准实体车牌、非标准实体车牌、临牌，喷漆车牌 示例值：实体车牌 */
  LicensePlateCategory?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MLIDCardOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。 */
  ImageBase64?: string;
  /** 卡证背面图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  BackImageBase64?: string;
  /** 图片的 Url 地址。( 中国地区之外不支持这个字段 )支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 卡证背面图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  BackImageUrl?: string;
  /** 是否返回图片，默认false */
  RetImage?: boolean;
}

declare interface MLIDCardOCRResponse {
  /** 身份证号 */
  ID?: string;
  /** 姓名 */
  Name?: string;
  /** 地址 */
  Address?: string;
  /** 性别 */
  Sex?: string;
  /** 该字段已废弃， 将固定返回空数组，不建议使用。 */
  Warn?: number[];
  /** 证件图片 */
  Image?: string;
  /** 该字段已废弃， 将固定返回"1"，不建议使用。 */
  AdvancedInfo?: string;
  /** 证件类型MyKad 身份证MyPR 永居证MyTentera 军官证MyKAS 临时身份证POLIS 警察证IKAD 劳工证MyKid 儿童卡 */
  Type?: string;
  /** 出生日期（目前该字段仅支持IKAD劳工证、MyKad 身份证） */
  Birthday?: string;
  /** 马来身份证背面号码 */
  MyKadNumber?: string;
  /** 告警码-9101 证件边框不完整告警-9102 证件复印件告警-9103 证件翻拍告警-9104 证件PS告警-9107 证件反光告警-9108 证件模糊告警-9109 告警能力未开通 */
  WarnCardInfos?: number[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MLIDPassportOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。建议卡片部分占据图片2/3以上。 */
  ImageBase64?: string;
  /** 是否返回图片，默认false */
  RetImage?: boolean;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
}

declare interface MLIDPassportOCRResponse {
  /** 护照ID（机读码区的解析结果） */
  ID?: string;
  /** 姓名（机读码区的解析结果） */
  Name?: string;
  /** 出生日期（机读码区的解析结果） */
  DateOfBirth?: string;
  /** 性别（F女，M男）（机读码区的解析结果） */
  Sex?: string;
  /** 有效期（机读码区的解析结果） */
  DateOfExpiration?: string;
  /** 发行国（机读码区的解析结果） */
  IssuingCountry?: string;
  /** 国家地区代码（机读码区的解析结果） */
  Nationality?: string;
  /** 该字段已废弃， 将固定返回空数组，不建议使用。 */
  Warn?: number[];
  /** 证件中的人像图片base64 */
  Image?: string;
  /** 该字段已废弃， 将固定返回"1"，不建议使用。 */
  AdvancedInfo?: string;
  /** 最下方第一行 MRZ Code 序列 */
  CodeSet?: string;
  /** 最下方第二行 MRZ Code 序列 */
  CodeCrc?: string;
  /** 姓（机读码区的解析结果） */
  Surname?: string | null;
  /** 名（机读码区的解析结果） */
  GivenName?: string | null;
  /** 类型（机读码区的解析结果） */
  Type?: string;
  /** 信息区证件内容 */
  PassportRecognizeInfos?: PassportRecognizeInfos;
  /** 该字段仅对国际站请求起作用，国内站该字段将固定返回空数组。国际站告警码如下： 告警码-9101 证件边框不完整告警-9102 证件复印件告警-9103 证件翻拍告警-9104 证件PS告警-9107 证件反光告警-9108 证件模糊告警-9109 告警能力未开通 */
  WarnCardInfos?: number[];
  /** 输入图片中的卡证数量（仅请求曼谷地域[ap-bangkok]返回） */
  CardCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MainlandPermitOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否返回头像。默认不返回。 */
  RetProfile?: boolean;
  /** 图片正反面FRONT：正面BACK：反面 （仅支持来往内地通行证反面识别，不支持港澳台通行证反面识别）默认为FRONT */
  CardSide?: string;
}

declare interface MainlandPermitOCRResponse {
  /** 中文姓名 */
  Name?: string;
  /** 英文姓名 */
  EnglishName?: string;
  /** 性别 */
  Sex?: string;
  /** 出生日期 */
  Birthday?: string;
  /** 签发机关 */
  IssueAuthority?: string;
  /** 有效期限 */
  ValidDate?: string;
  /** 证件号 */
  Number?: string;
  /** 签发地点 */
  IssueAddress?: string;
  /** 签发次数 */
  IssueNumber?: string;
  /** 证件类别， 如：台湾居民来往大陆通行证、港澳居民来往内地通行证、往来港澳通行证。 */
  Type?: string;
  /** RetProfile为True时返回头像字段， Base64编码 */
  Profile?: string;
  /** 国籍 */
  Nationality?: string;
  /** 背面字段信息 */
  MainlandTravelPermitBackInfos?: MainlandTravelPermitBackInfos;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MixedInvoiceDetectRequest {
  /** 是否需要返回裁剪后的图片。 */
  ReturnImage: boolean;
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface MixedInvoiceDetectResponse {
  /** 检测出的票据类型列表，具体内容请点击左侧链接。 */
  InvoiceDetectInfos?: InvoiceDetectInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MixedInvoiceOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的票据类型列表，为空或不填表示识别全部类型。0：出租车发票1：定额发票2：火车票3：增值税发票5：机票行程单8：通用机打发票9：汽车票10：轮船票11：增值税发票（卷票 ）12：购车发票13：过路过桥费发票15：非税发票16：全电发票-----------------------1：其他发票,（只传入此类型时，图片均采用其他票类型进行识别） */
  Types?: number[];
  /** 是否识别其他类型发票，默认为YesYes：识别其他类型发票No：不识别其他类型发票 */
  ReturnOther?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启PDF多页识别，默认值为false，开启后可同时支持多页PDF的识别返回，仅支持返回文件前30页。开启后IsPDF和PdfPageNumber入参不进行控制。 */
  ReturnMultiplePage?: boolean;
}

declare interface MixedInvoiceOCRResponse {
  /** 混贴票据识别结果，具体内容请点击左侧链接。 */
  MixedInvoiceItems?: MixedInvoiceItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface MultimodalDocParseRequest {
  /** 文件的 Url 地址，支持FileType参数对应的文件格式及大小。文件下载时间不超过3秒。文件存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议文件存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  FileUrl: string;
  /** 支持解析的文件类型。1：PDF 文档；2：Word 文档（.doc / .docx）；3：PPT 演示文稿（.ppt / .pptx）；4：Excel 表格（.xls / .xlsx）；5：Markdown 文档（.md）；6：纯文本文件（.txt）；7：图片文件（.png / .jpg / .jpeg 等）；8：WPS 文档；支持的文件大小：PDF/WORD/PPT支持150M且300页以内、EXCEL支持10M以内、TXT支持10M以内、图片文件支持30M以内。默认值：1 */
  FileType: number;
  /** 输出格式。1：json格式2：markdown格式3：xml格式9：json+markdown+xml格式默认值：9 */
  ResultType?: number;
  /** 是否支持子图解析。仅输入格式为 Markdown 时生效，且子图需使用 Markdown 图片语法传入。默认值：false */
  EnableSubImg?: boolean;
  /** 需要识别的页码范围，单次调用最多支持300页。参数格式：1-10 */
  PageRange?: string;
  /** 任务类型枚举值：0： 文档解析1： 图片OCR识别2： 切片文字识别3： 切片表格识别4： 切片代码识别默认值：0 */
  TaskType?: number;
  /** 是否输出单元格坐标。开启后，耗时会稍有增加。默认值：false */
  EnableTableCellCoord?: boolean;
}

declare interface MultimodalDocParseResponse {
  /** 结果的临时下载地址。文件类型为zip压缩包，下载链接有效期30分钟。压缩包内包含*.md、*.json以及images文件夹。 */
  ResultUrl?: string;
  /** 解析失败的页码列表。 */
  FailedPages?: ReconstructDocumentFailedPage[];
  /** 解析成功页数。 */
  SuccessPageNum?: number;
  /** 解析失败页数。 */
  FailPageNum?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PassportOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 默认填写CN支持中国大陆地区护照。 */
  Type?: string;
  /** 是否返回头像和位置坐标 */
  CropPortrait?: boolean;
}

declare interface PassportOCRResponse {
  /** 国家码 */
  Country?: string;
  /** 护照号 */
  PassportNo?: string;
  /** 性别 */
  Sex?: string;
  /** 国籍 */
  Nationality?: string;
  /** 出生日期 */
  BirthDate?: string;
  /** 出生地点 */
  BirthPlace?: string;
  /** 签发日期 */
  IssueDate?: string;
  /** 签发地点 */
  IssuePlace?: string;
  /** 有效期 */
  ExpiryDate?: string;
  /** 持证人签名 */
  Signature?: string;
  /** 最下方第一行 MRZ Code 序列 */
  CodeSet?: string;
  /** 最下方第二行 MRZ Code 序列 */
  CodeCrc?: string;
  /** 姓名 */
  Name?: string;
  /** 姓 */
  FamilyName?: string;
  /** 名 */
  FirstName?: string;
  /** 头像和坐标信息 */
  PortraitImageInfo?: PortraitImageInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface PermitOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否返回头像照片，默认为 false */
  CropPortrait?: boolean;
}

declare interface PermitOCRResponse {
  /** 姓名 */
  Name?: string;
  /** 英文姓名 */
  EnglishName?: string;
  /** 证件号 */
  Number?: string;
  /** 性别 */
  Sex?: string;
  /** 有效期限 */
  ValidDate?: string;
  /** 签发机关 */
  IssueAuthority?: string;
  /** 签发地点 */
  IssueAddress?: string;
  /** 出生日期 */
  Birthday?: string;
  /** 头像照片的base64 */
  PortraitImage?: string;
  /** 返回类型 */
  Type?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QrcodeOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，支持PNG、JPG、JPEG、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，支持PNG、JPG、JPEG、PDF格式。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
}

declare interface QrcodeOCRResponse {
  /** 二维码/条形码识别结果信息，具体内容请点击左侧链接。 */
  CodeResults?: QrcodeResultsInfo[];
  /** 图片大小，具体内容请点击左侧链接。 */
  ImgSize?: QrcodeImgSize;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QueryEnterpriseBasicInfoRequest {
  /** 统一社会信用代码。CreditCode、EntName 必须提供一个，如果都提供，只使用 CreditCode。 */
  CreditCode?: string;
  /** 企业名称。CreditCode、EntName 必须提供一个，如果都提供，只使用 CreditCode。 */
  EntName?: string;
}

declare interface QueryEnterpriseBasicInfoResponse {
  /** 请求状态。枚举值：0：成功，计费；1：系统异常，不计费；2：查询无结果，不计费。 */
  StatusCode?: number;
  /** 统一社会信用代码。 */
  CreditCode?: string;
  /** 企业名称。 */
  EntName?: string;
  /** 主体类型。 */
  Type?: string;
  /** 法人代表。 */
  LrName?: string;
  /** 注册资本。 */
  Capital?: string;
  /** 企业登记住所或注册地址。 */
  Address?: string;
  /** 经营范围。 */
  Business?: string;
  /** 登记机关。 */
  RegistrationAuthority?: string;
  /** 经营状态（标准化），枚举值：1：开业（在营）；2：迁出；3：注销；4：吊销；5：撤销；6：停业；7：撤销登记；0：其他；/：无法查询。 */
  OperatingStatus?: string;
  /** 经营状态（原始值）。 */
  RawOperatingStatus?: string;
  /** 成立日期。 */
  SetDate?: string;
  /** 营业期限：一般包括营业开始时间和结束时间参数格式：yyyy-MM-dd/yyyy-MM-dd无固定期限的格式为：yyyy-MM-dd/部分企业历史数据可能为空，将返回：/无法查询，将返回：/ */
  OperatingPeriod?: string;
  /** 核准日期。 */
  ApprovalDate?: string;
  /** 所在省份。 */
  Province?: string;
  /** 所在省份的行政区划代码。 */
  ProvinceCode?: string;
  /** 所在城市。 */
  City?: string;
  /** 所在城市的行政区划代码。 */
  CityCode?: string;
  /** 所在区县。 */
  District?: string;
  /** 所在区县的行政区划代码。 */
  DistrictCode?: string;
  /** 注册资本币种。 */
  CapitalCurrency?: string;
  /** 组织机构代码。 */
  OrganizationCode?: string;
  /** 企业英文名称。 */
  EnglishName?: string;
  /** 企业曾用名列表。 */
  FormerNames?: string[];
  /** 原注册号。 */
  OriginalRegNum?: string;
  /** 实收资本。 */
  PaidInCapital?: string;
  /** 吊销日期。 */
  RevokeDate?: string;
  /** 吊销原因。 */
  RevokeReason?: string;
  /** 注销日期。 */
  CancellationDate?: string;
  /** 注销原因。 */
  CancellationReason?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QuestionAnswerAgentRequest {
  /** 图片的 Base64 值，不包含 data: 前缀，解码后不超过 20MB。支持 PNG、JPG、JPEG、BMP、GIF、WEBP、HEIC、HEIF、TIFF 格式。ImageBase64 与 ImageUrl 至少需传入其一，都传入时以 ImageBase64 为准。 */
  ImageBase64?: string;
  /** 图片的 URL 地址，最大长度 2048 字符，图片下载时间不超过 3 秒。支持格式同 ImageBase64。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 是否开启切边增强（含弯曲矫正与方向矫正）。默认为 true。关闭时不返回 ImagePreprocess 事件；开启后增强失败会自动使用原图继续处理，不影响结果返回。 */
  EnableCropEnhance?: boolean;
  /** 是否补齐题干与作答应答原文。默认为 false。开启后会在 Complete 事件中补齐 Question 与 Answer 的文本内容，并额外返回 Struct 阶段的 Progress 事件，处理耗时相应增加。 */
  EnableQuestionText?: boolean;
  /** 题目信息输出配置。当前版本暂不生效，可省略。 */
  QuestionConfigMap?: QuestionConfig;
}

declare interface QuestionAnswerAgentResponse {
  /** 事件类型枚举值：Progress： 处理ImagePreprocess： 图像切边增强QuestionMarking： 试题批改 */
  EventType?: string;
  /** 从 0 递增，用于判断丢帧 / 乱序枚举值：1： 事件处理顺序12： 事件处理顺序2 */
  EventIndex?: string;
  /** 标记当前处理的子阶段枚举值：ImagePreprocess： 图像切题增强Grading： 试题批改 */
  Stage?: string;
  /** 任务状态枚举值：Start： 开始Complete： 完成End： 结束 */
  Status?: string;
  /** 耗时(ms)枚举值：852： 耗时852ms */
  DurationMs?: string;
  /** 图片/PDF的 Url 地址。枚举值：https://ocr-demo-1254418846.cos.ap-guangzhou.myqcloud.com/general/GeneralAccurateOCR/GeneralAccurateOCR1.jpg： 图片/PDF的 Url 地址 */
  ImageUrl?: string;
  /** 方法名称枚举值：CropEnhance： 图像切边增强 */
  Method?: string;
  /** 预处理后图片宽度 */
  Width?: string;
  /** 预处理后图片高度 */
  Height?: string;
  /** 输入图片宽度 */
  OrgWidth?: string;
  /** 输入图片高度 */
  OrgHeight?: string;
  /** 旋转角度 */
  Angle?: string;
  /** 是否成功执行枚举值：true： 成功 */
  Succeeded?: string;
  /** 切题详情 */
  QuestionInfo?: QuestionInfo;
  /** 时间戳（毫秒，UTC）枚举值：1796283137005： 北京时间（UTC+8）：2026‑11‑02 11:32:17 */
  Timestamp?: string;
  /** 唯一请求 ID，每次请求都会返回。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。 */
  RequestId?: string;
}

declare interface QuestionOCRRequest {
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启切边增强和弯曲矫正,默认为false不开启 */
  EnableImageCrop?: boolean;
}

declare interface QuestionOCRResponse {
  /** 检测到的文本信息 */
  QuestionInfo?: QuestionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QuestionSplitLayoutOCRRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启切边增强和弯曲矫正,默认为false不开启,已经更新多模态大模型版本，效果强劲 */
  EnableImageCrop?: boolean;
  /** false: 使用当前默认模型返回结构化信息更全面，但检测精度一般true: 使用多模态推理模型，速度更快精度更高，但只返回题目最外层边框默认true */
  UseNewModel?: boolean;
}

declare interface QuestionSplitLayoutOCRResponse {
  /** 检测到的文本信息 */
  QuestionInfo?: QuestionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface QuestionSplitOCRRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启切边增强和弯曲矫正【更新大模型版图像切边矫正，效果强劲】,默认为false不开启 */
  EnableImageCrop?: boolean;
  /** 是否只返回检测框，默认false */
  EnableOnlyDetectBorder?: boolean;
  /** 模型选择，默认truetrue: 使用hunyuan多模态推理模型，推理效果更强（题目框选、手写答案坐标定位能力更优，但不返回题目选项和题目类型信息）false: 使用youtu模型(结构化信息更全面，但手写答案坐标精度一般) */
  UseNewModel?: boolean;
  /** 是否开启单题跨栏检测，默认falsetrue:开启，跨栏检测耗时更长（+10s）false:关闭 */
  AllowCrossColumn?: boolean;
}

declare interface QuestionSplitOCRResponse {
  /** 检测到的文本信息 */
  QuestionInfo?: QuestionInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeAgentRequest {
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片/PDF的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 需识别的PDF页码。仅支持PDF单页识别，当上传文件为PDF时有效。默认值：1 */
  PdfPageNumber?: number;
  /** 模型选择。枚举值：0： 推理模型。1： 识别、推理模型。默认值：0 */
  SelectModel?: number;
  /** 任务类型。枚举值：0： 全文识别。识别且输出全文内容。1： 判断。判断输入图的内容是否为Query中的内容，返回结果为是或否。如Query:"增值税发票"，该任务类型下，将判断输入图是否为增值税发票，返回"是"或"否"。2： 分类。判断输入图属于Query中具体哪个分类项。如Query:["营业执照","合同","票据"]，在该任务类型下，将判断输入图是否属于"营业执照"、"合同"、"票据"，返回"营业执照"/"合同"/"票据"或"均不符合"。3： 总结提炼。总结输入图与Query相关的内容。如Query:"工作经历"，在该任务类型下，将输出输入图中和"工作经历"相关的内容，或"无相关内容"。4： 信息提取。按照自定义字段提取Key-Value，且支持多层级提取，详见入参SchemaItems说明。入参可参考下面的接口示例QueryType=4场景默认值：0 */
  QueryType?: number;
  /** 自定义提取字段的结构，详见SchemaList结构。仅当QueryType=4时生效。注：.N表示数组型参数。 */
  SchemaItems?: SchemaList[];
  /** 推理任务的提示词。与QueryType搭配使用，具体说明见QueryType描述。1）仅当QueryType=1/2/3时生效，且QueryType=1/3时，长度必须为1；2）QueryType=2，Query长度必须符合2≤x≤5。注：.N表示数组型参数。 */
  Query?: string[];
  /** 是否需要返回坐标。默认值：false注：仅对QueryType=4时生效，且坐标位置为 Response.ExtractFields.Polygon。 */
  EnableCoord?: boolean;
}

declare interface RecognizeAgentResponse {
  /** 返回内容。详见ListInfo。 */
  Response?: ListInfo[];
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeEncryptedIDCardOCRRequest {
  /** 请求体被加密后的密文（Base64编码），本接口只支持加密传输 */
  EncryptedBody: string;
  /** 敏感数据加密信息。对传入信息有加密需求的用户可使用此参数，详情请点击左侧链接。 */
  Encryption: Encryption;
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** FRONT：身份证有照片的一面（人像面），BACK：身份证有国徽的一面（国徽面），该参数如果不填，将为您自动判断身份证正反面。 */
  CardSide?: string;
  /** 以下可选字段均为bool 类型，默认false：CropIdCard，身份证照片裁剪（去掉证件外多余的边缘、自动矫正拍摄角度）CropPortrait，人像照片裁剪（自动抠取身份证头像区域）CopyWarn，复印件告警BorderCheckWarn，边框不完整和框内遮挡告警ReshootWarn，屏幕翻拍告警DetectPsWarn，疑似存在PS痕迹告警（CardWarnType参数为 Advanced时同时开启电子身份证、水印告警）TempIdWarn，临时身份证告警InvalidDateWarn，身份证有效日期不合法告警Quality，图片质量分数（评价图片的模糊程度）MultiCardDetect，是否开启正反面同框识别（仅支持二代身份证正反页同框识别或临时身份证正反页同框识别）ReflectWarn，是否开启反光检测SDK 设置方式参考：Config = Json.stringify({"CropIdCard":true,"CropPortrait":true})API 3.0 Explorer 设置方式参考：Config = {"CropIdCard":true,"CropPortrait":true} */
  Config?: string;
  /** 默认值为true，打开识别结果纠正开关。开关开启后，身份证号、出生日期、性别，三个字段会进行矫正补齐，统一结果输出；若关闭此开关，以上三个字段不会进行矫正补齐，保持原始识别结果输出，若原图出现篡改情况，这三个字段的识别结果可能会不统一。 */
  EnableRecognitionRectify?: boolean;
  /** 默认值为false。此开关需要在反光检测开关开启下才会生效（即此开关生效的前提是config入参里的"ReflectWarn":true），若EnableReflectDetail设置为true，则会返回反光点覆盖区域详情。反光点覆盖区域详情分为四部分：人像照片位置、国徽位置、识别字段位置、其他位置。一个反光点允许覆盖多个区域，且一张图片可能存在多个反光点。 */
  EnableReflectDetail?: boolean;
  /** Basic：使用基础卡证告警能力（含基础PS告警）； Advanced：开启进阶PS告警能力，PS告警效果更佳但需要更长耗时；建议测试对比后选用，默认值为 Basic */
  CardWarnType?: string;
}

declare interface RecognizeEncryptedIDCardOCRResponse {
  /** 姓名（人像面） */
  Name?: string;
  /** 性别（人像面） */
  Sex?: string;
  /** 民族（人像面） */
  Nation?: string;
  /** 出生日期（人像面） */
  Birth?: string;
  /** 地址（人像面） */
  Address?: string;
  /** 身份证号（人像面） */
  IdNum?: string;
  /** 发证机关（国徽面） */
  Authority?: string;
  /** 证件有效期（国徽面） */
  ValidDate?: string;
  /** 扩展信息，不请求则不返回，具体输入参考示例3和示例4。IdCard，裁剪后身份证照片的base64编码，请求 Config.CropIdCard 时返回；Portrait，身份证头像照片的base64编码，请求 Config.CropPortrait 时返回；Quality，图片质量分数，请求 Config.Quality 时返回（取值范围：0 ~ 100，分数越低越模糊，建议阈值≥50）;BorderCodeValue，身份证边框不完整告警阈值分数，请求 Config.BorderCheckWarn时返回（取值范围：0 ~ 100，分数越低边框遮挡可能性越低，建议阈值≤50）;WarnInfos，告警信息，Code 告警码列表和释义：-9100 身份证有效日期不合法告警，-9101 身份证边框不完整告警，-9102 身份证复印件告警（黑白及彩色复印件）,-9108 身份证复印件告警（仅黑白复印件），-9103 身份证翻拍告警，-9105 身份证框内遮挡告警，-9104 临时身份证告警，-9106 身份证疑似存在PS痕迹告警，-9107 身份证反光告警，-9110 电子身份证告警，-9111 水印告警（仅CardWarnType参数为Advanced时）， */
  AdvancedInfo?: string;
  /** 反光点覆盖区域详情结果，具体内容请点击左侧链接 */
  ReflectDetailInfos?: ReflectDetailInfo[];
  /** 加密后的数据（Base64编码） */
  EncryptedBody?: string;
  /** 敏感数据加密信息 */
  Encryption?: Encryption;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeFormulaOCRRequest {
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface RecognizeFormulaOCRResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负 */
  Angle?: number;
  /** 检测到的文本信息 */
  FormulaInfoList?: TextFormulaInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeGeneralCardWarnRequest {
  /** 图片链接 */
  ImageUrl?: string;
  /** 图片base64 */
  ImageBase64?: string;
  /** 卡证类型参数，选填，不填则默认为General，枚举值：（如输入图片的卡证类型明确，建议填入，可降低请求耗时）General：系统自动分类/其他类型IDCard：身份证Passport：护照BankCard：银行卡VehicleLicense：行驶证DriverLicense：驾驶证BizLicense：营业执照HmtResidentPermit：港澳台居住证ForeignPermanentResident：外国人永居证MainlandPermit：港澳台来往内地通行证SocialSecurityCard：社保卡 */
  CardType?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface RecognizeGeneralCardWarnResponse {
  /** 卡证类型参数，枚举值：（如入参CardType未填或填入General，返回自动分类的卡证类型，未能分类的其他类型返回General；如入参CardType填入General以外的值，则不进行自动分类、返回相同的值）General：其他类型IDCard：身份证Passport：护照BankCard：银行卡VehicleLicense：行驶证DriverLicense：驾驶证BizLicense：营业执照HmtResidentPermit：港澳台居住证ForeignPermanentResident：外国人永居证MainlandPermit：港澳台来往内地通行证SocialSecurityCard：社保卡 */
  CardType?: string;
  /** 模糊信息 */
  Blur?: GeneralCardWarnInfo;
  /** 边框不完整信息 */
  BorderIncomplete?: GeneralCardWarnInfo;
  /** 复印件信息 */
  Copy?: GeneralCardWarnInfo;
  /** ps篡改信息 */
  Ps?: GeneralCardWarnInfo;
  /** 反光信息 */
  Reflection?: GeneralCardWarnInfo;
  /** 翻拍件信息 */
  Reprint?: GeneralCardWarnInfo;
  /** 是否截图 */
  Screenshot?: GeneralCardWarnInfo;
  /** 是否遮挡 */
  Cover?: GeneralCardWarnInfo;
  /** 是否重叠 */
  Overlap?: GeneralCardWarnInfo;
  /** 是否水印 */
  Watermark?: GeneralCardWarnInfo;
  /** 是否电子证照（目前仅支持电子身份证、电子营业执照识别、电子行驶证、电子驾驶证） */
  Electron?: GeneralCardWarnInfo;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeGeneralInvoiceRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：单边介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：单边介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的票据类型列表，为空或不填表示识别全部类型。当传入单个类型时，图片均采用该票类型进行处理。暂不支持多个参数进行局部控制。0：出租车发票1：定额发票2：火车票3：增值税发票5：机票行程单8：通用机打发票9：汽车票10：轮船票11：增值税发票（卷票 ）12：购车发票13：过路过桥费发票15：非税发票16：全电发票17：医疗发票18：完税凭证19：海关缴款书20：银行回单21：网约车行程单22：海关进/出口货物报关单23：海外发票24：购物小票25：销货清单-1：其他发票 */
  Types?: number[];
  /** 是否开启其他票识别，默认值为true，开启后可支持其他发票的智能识别。 */
  EnableOther?: boolean;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  EnablePdf?: boolean;
  /** 需要识别的PDF页面的对应页码，传入时仅支持PDF单页识别，当上传文件为PDF且EnablePdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启PDF多页识别，默认值为false，开启后可同时支持多页PDF的识别返回，仅支持返回文件前30页。开启后EnablePdf和PdfPageNumber入参不进行控制。 */
  EnableMultiplePage?: boolean;
  /** 是否返回切割图片base64，默认值为false。 */
  EnableCutImage?: boolean;
  /** 是否打开字段坐标返回。默认为false。 */
  EnableItemPolygon?: boolean;
  /** 是否开启二维码识别。 */
  EnableQRCode?: boolean;
  /** 是否开启印章识别，默认为false */
  EnableSeal?: boolean;
}

declare interface RecognizeGeneralInvoiceResponse {
  /** 混贴票据识别结果，具体内容请点击左侧链接。 */
  MixedInvoiceItems?: InvoiceItem[];
  /** PDF文件总页码 */
  TotalPDFCount?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeMedicalInvoiceOCRRequest {
  /** 图片的Base64 值。支持的文件格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载文件经Base64编码后不超过 10M。文件下载时间不超过 3 秒。输入参数 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的Url 地址。支持的文件格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载文件经 Base64 编码后不超过 10M。文件下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否需要返回识别出的文本行在原图上的四点坐标，默认不返回 */
  ReturnVertex?: boolean;
  /** 是否需要返回识别出的文本行在旋转纠正之后的图像中的四点坐标，默认不返回 */
  ReturnCoord?: boolean;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface RecognizeMedicalInvoiceOCRResponse {
  /** 识别出的字段信息 */
  MedicalInvoiceInfos?: MedicalInvoiceInfo[];
  /** 图片旋转角度（角度制），文本的水平方向为0°，顺时针为正，逆时针为负。 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeStoreNameRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface RecognizeStoreNameResponse {
  /** 门头照名称 */
  StoreInfo?: StoreInfo[];
  /** 图片旋转角度（角度制），文本的水平方向为0°，顺时针为正，逆时针为负 */
  Angle?: number;
  /** 门头照标签 */
  StoreLabel?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeTableAccurateOCRRequest {
  /** 图片/PDF的 Base64 值。要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，且长宽比小于3（短边分辨率大于600, 长边分辨率小于等于短边分辨率的三倍）。支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片/PDF经Base64编码后不超过 10M，分辨率建议600*800以上，且长宽比小于3（短边分辨率大于600, 长边分辨率小于等于短边分辨率的三倍）。支持PNG、JPG、JPEG、BMP、PDF格式。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否使用新模型枚举值：false： 使用当前默认模型，耗时短且支持坐标返回true： 使用新模型，复杂表格识别效果更好，耗时稍长默认值：false */
  UseNewModel?: boolean;
  /** 是否输出单元格坐标。注：仅当UseNewModel=true时支持。默认值：false */
  EnableTableCellCoord?: boolean;
}

declare interface RecognizeTableAccurateOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TableDetections?: TableInfo[] | null;
  /** Base64 编码后的 Excel 数据。 */
  Data?: string;
  /** 图片为PDF时，返回PDF的总页数，默认为0 */
  PdfPageSize?: number | null;
  /** 图片旋转角度（角度制），文本的水平方向为0°。 */
  Angle?: number | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeTableOCRRequest {
  /** 图片/PDF的 Base64 值。要求图片/PDF经Base64编码后不超过 7M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片/PDF经Base64编码后不超过 7M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 语言，zh：中英文（默认）jap：日文 */
  TableLanguage?: string;
}

declare interface RecognizeTableOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TableDetections?: TableDetectInfo[];
  /** Base64 编码后的 Excel 数据。 */
  Data?: string;
  /** 图片为PDF时，返回PDF的总页数，默认为0 */
  PdfPageSize?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°，统一以逆时针方向旋转，逆时针为负，角度范围为-360°至0°。 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeThaiIDCardOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 卡证背面图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  BackImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 卡证背面图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  BackImageUrl?: string;
  /** 图片开关。默认为false，不返回泰国身份证头像照片的base64编码。设置为true时，返回旋转矫正后的泰国身份证头像照片的base64编码 */
  CropPortrait?: boolean;
}

declare interface RecognizeThaiIDCardOCRResponse {
  /** 身份证号码 */
  ID?: string;
  /** 泰文姓名 */
  ThaiName?: string;
  /** 英文姓名 */
  EnFirstName?: string;
  /** 英文姓名 */
  EnLastName?: string;
  /** 泰文签发日期 */
  IssueDate?: string;
  /** 泰文到期日期 */
  ExpirationDate?: string;
  /** 英文签发日期 */
  EnIssueDate?: string;
  /** 英文到期日期 */
  EnExpirationDate?: string;
  /** 泰文出生日期 */
  Birthday?: string;
  /** 英文出生日期 */
  EnBirthday?: string;
  /** 宗教信仰 */
  Religion?: string;
  /** 序列号 */
  SerialNumber?: string;
  /** 地址 */
  Address?: string;
  /** 背面号码 */
  LaserID?: string;
  /** 证件人像照片抠取 */
  PortraitImage?: string;
  /** 告警码-9101 证件边框不完整告警-9102 证件复印件告警-9103 证件翻拍告警-9104 证件PS告警-9107 证件反光告警-9108 证件模糊告警-9109 告警能力未开通 */
  WarnCardInfos?: number[];
  /** 该字段已废弃， 将固定返回"1"，不建议使用。 */
  AdvancedInfo?: string;
  /** 卡证正面图片中，证件主体的数量（仅请求曼谷地域[ap-bangkok]返回） */
  CardCount?: number;
  /** 泰文姓名 */
  ThaiFirstName?: string;
  /** 泰文姓名 */
  ThaiLastName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RecognizeValidIDCardOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 0 自动，自动判断输入证件的类型1 身份证人像面，指定输入证件类型为二代身份证人像面2 身份证国徽面，指定输入证件类型为二代身份证国徽面3 身份证人像国徽面，指定输入证件类型为二代身份证人像面或者国徽面4 临时身份证人像面，指定输入证件类型为临时身份证人像面5 临时身份证国徽面，指定输入证件类型为临时身份证国徽面6 临时身份证人像国徽面，指定输入证件类型为临时身份证人像面或者国徽面7 港澳台居住证人像面，指定输入证件类型为港澳台居住证人像面8 港澳台居住证国徽面，指定输入证件类型为港澳台居住证国徽面9 港澳台居住证人像国徽面，指定输入证件类型为港澳台居住证人像面或者国徽面10 外国人永久居留身份证人像面，指定输入证件类型为外国人永久居留证人像面11 外国人永久居留身份证国徽面，指定输入证件类型为外国人永久居留证国徽面12 外国人永久居留身份证人像国徽面，指定输入证件类型为外国人永久居留证人像或者国徽面该参数如果不填，将为您自动判断卡证类型。 */
  CardType?: number;
  /** 默认值为false，打开返回证件头像切图。 */
  EnablePortrait?: boolean;
  /** 默认值为false，打开返回证件主体切图。 */
  EnableCropImage?: boolean;
  /** 默认值为false，打开返回边缘完整性判断。 */
  EnableBorderCheck?: boolean;
  /** 默认值为false，打开返回证件是否被遮挡。 */
  EnableOcclusionCheck?: boolean;
  /** 默认值为false，打开返回证件是否存在复印。 */
  EnableCopyCheck?: boolean;
  /** 默认值为false，打开返回证件是否存在屏幕翻拍。 */
  EnableReshootCheck?: boolean;
  /** 默认值为false，打开返回是否存在反光。 */
  EnableReflectCheck?: boolean;
  /** 默认值为false，打开返回证件是否存在PS。类型为：临时、港澳台居住证、外国人居住证失效 */
  EnablePSCheck?: boolean;
  /** 默认值为false，打开返回字段级反光和字段级完整性告警。类型为：临时、港澳台居住证、外国人居住证失效 */
  EnableWordCheck?: boolean;
  /** 默认值为false，打开返回证件是否模糊。 */
  EnableQualityCheck?: boolean;
  /** 默认值为false，打开返回是否存在电子身份证判断。 */
  EnableElectronCheck?: boolean;
}

declare interface RecognizeValidIDCardOCRResponse {
  /** 卡证类型身份证人像面身份证国徽面临时身份证人像面临时身份证人像面港澳台居住证人像面港澳台居住证国徽面外国人永久居留证人像面外国人永久居留证国徽面 */
  Type?: string;
  /** 身份证信息 */
  IDCardInfo?: IDCardInfo | null;
  /** 临时身份证信息 */
  TemporaryIDCardInfo?: TemporaryIDCardInfo | null;
  /** 港澳台居住证信息 */
  ResidencePermitInfo?: ResidencePermitInfo | null;
  /** 外国人永久居留证信息 */
  PermanentResidencePermitInfo?: PermanentResidencePermitInfo | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface ResidenceBookletOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface ResidenceBookletOCRResponse {
  /** 户号 */
  HouseholdNumber?: string;
  /** 姓名 */
  Name?: string;
  /** 性别 */
  Sex?: string;
  /** 出生地 */
  BirthPlace?: string;
  /** 民族 */
  Nation?: string;
  /** 籍贯 */
  NativePlace?: string;
  /** 出生日期 */
  BirthDate?: string;
  /** 公民身份证件编号 */
  IdCardNumber?: string;
  /** 文化程度 */
  EducationDegree?: string;
  /** 服务处所 */
  ServicePlace?: string;
  /** 户别 */
  Household?: string;
  /** 住址 */
  Address?: string;
  /** 承办人签章文字 */
  Signature?: string;
  /** 签发日期 */
  IssueDate?: string;
  /** 户主页编号 */
  HomePageNumber?: string;
  /** 户主姓名 */
  HouseholderName?: string;
  /** 户主或与户主关系 */
  Relationship?: string;
  /** 本市（县）其他住址 */
  OtherAddresses?: string;
  /** 宗教信仰 */
  ReligiousBelief?: string;
  /** 身高 */
  Height?: string;
  /** 血型 */
  BloodType?: string;
  /** 婚姻状况 */
  MaritalStatus?: string;
  /** 兵役状况 */
  VeteranStatus?: string;
  /** 职业 */
  Profession?: string;
  /** 何时由何地迁来本市(县) */
  MoveToCityInformation?: string;
  /** 何时由何地迁来本址 */
  MoveToSiteInformation?: string;
  /** 登记日期 */
  RegistrationDate?: string;
  /** 曾用名 */
  FormerName?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RideHailingDriverLicenseOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500\*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
}

declare interface RideHailingDriverLicenseOCRResponse {
  /** 姓名 */
  Name?: string;
  /** 证号，对应网约车驾驶证字段：证号/从业资格证号/驾驶员证号/身份证号 */
  LicenseNumber?: string;
  /** 有效起始日期 */
  StartDate?: string;
  /** 有效期截止时间，对应网约车驾驶证字段：有效期至/营运期限止 */
  EndDate?: string;
  /** 初始发证日期，对应网约车驾驶证字段：初始领证日期/发证日期 */
  ReleaseDate?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RideHailingTransportLicenseOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500\*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
}

declare interface RideHailingTransportLicenseOCRResponse {
  /** 交运管许可字号。 */
  OperationLicenseNumber?: string;
  /** 车辆所有人，对应网约车运输证字段：车辆所有人/车主名称/业户名称。 */
  VehicleOwner?: string;
  /** 车牌号码，对应网约车运输证字段：车牌号码/车辆号牌。 */
  VehicleNumber?: string;
  /** 有效起始日期。 */
  StartDate?: string;
  /** 有效期截止时间，对应网约车运输证字段：有效期至/营运期限止。 */
  EndDate?: string;
  /** 初始发证日期，对应网约车运输证字段：初始领证日期/发证日期。 */
  ReleaseDate?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface RunRerankRequest {
  /** 选择模型。0：Rerank-2b1：Rerank-0.6b */
  Model: string;
  /** 查询内容。用于匹配的query，即用户检索意图。 */
  Query: string;
  /** 文档内容列表。 */
  Docs: string[];
}

declare interface RunRerankResponse {
  /** 重排序后的结果列表，按相关性得分从高到低排列。 */
  Results?: RerankResult[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SealOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  EnablePdf?: boolean;
  /** 需要识别的PDF页面的对应页码，传入时仅支持PDF单页识别，当上传文件为PDF且EnablePdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface SealOCRResponse {
  /** 印章内容 */
  SealBody?: string;
  /** 印章坐标 */
  Location?: Rect;
  /** 其它文本内容 */
  OtherTexts?: string[];
  /** 全部印章信息 */
  SealInfos?: SealInfo[];
  /** 印章类型，表示为：圆形印章：0椭圆形印章：1方形印章：2菱形印章：3三角形印章：4 */
  SealShape?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SmartStructuralOCRRequest {
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 自定义结构化功能需返回的字段名称，例：若客户只想返回姓名、性别两个字段的识别结果，则输入ItemNames=["姓名","性别"] */
  ItemNames?: string[];
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
  /** 是否开启全文字段识别，默认值为false，开启后可返回全文字段识别结果。 */
  ReturnFullText?: boolean;
}

declare interface SmartStructuralOCRResponse {
  /** 图片旋转角度(角度制)，文本的水平方向为 0；顺时针为正，逆时针为负 */
  Angle?: number;
  /** 识别信息 */
  StructuralItems?: StructuralItem[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitExtractDocAgentJobRequest {
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为前5页。 */
  PdfPageNumber?: number;
  /** 自定义抽取需要的字段名称、字段类型、字段提示词。 */
  ItemNames?: ItemNames[];
  /** 是否需要返回坐标，默认false。 */
  EnableCoord?: boolean;
  /** 起始页 */
  FileStartPageNumber?: number;
  /** 结束页 */
  FileEndPageNumber?: number;
  /** model_hunyuan:选择混元底座视觉大模型精调抽取任务 model_youtu：选择优图底座多模态大模型精调抽取任务 */
  ModelConfig?: string;
  /** agent支持的类型枚举,不同类型输出结果不一样，默认为00:表示标准抽取Agent1:表示合同协议分类+抽取+审核Agent */
  AgentType?: number;
  /** 输出配置扩展，当key对应为1表示开启配置开关。 */
  QuestionConfigMap?: string;
}

declare interface SubmitExtractDocAgentJobResponse {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitMarkEssayAgentJobRequest {
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 示例值：/9j/4AAQSkZJRg.....s97n//2Q== */
  ImageBase64List?: string[];
  /** 图片/PDF的 Url 地址。要求图片url不超过100M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 示例值：https://ocr-demo-1254418846.cos.ap-guangzhou.myqcloud.com/general/GeneralAccurateOCR/GeneralAccurateOCR1.jpg */
  ImageUrlList?: string[];
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，默认值为1。 示例值：1 */
  PdfPageNumber?: number;
  /** 批改信息输出配置，当key对应为1表示开启配置开关。 当key为StructureAndContent value为1 表示SentenceSuggest返回篇章结构和内容信息，默认只返回词汇、语句 */
  QuestionConfigMap?: string;
  /** agent支持的类型枚举,不同类型输出结果不一样，默认为00:表示中英文作文批改Agent1:表示教辅试卷题库拆录Agent(支持拆录含解析与答案的教辅（解析、答案可与正文分置首尾，或与试题混排）、多页成套标准答案试卷及带有手写批注痕迹的试题)2:表示教辅试卷题库拆录Agent(带坐标版)，在AgentType=1基础上支持返回每页图片、题目坐标、插图坐标、选择题选项拆分3:表示答题卡批改Agent，urlList第1张默认为标准答案答题卡，第2到第n张为学生待批改答题卡，n最大50。批改返回每道题答案判断结果 */
  AgentType?: number;
  /** 需要识别的页码范围（目前只有AgentType=1支持），单次调用最多支持100页。 参数格式：1-10 示例值：1-2 */
  PageRange?: string;
}

declare interface SubmitMarkEssayAgentJobResponse {
  /** 任务唯一ID。由服务端生成。 示例值：1334797167793684480 */
  JobIds?: string[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitMultimodalDocParseJobRequest {
  /** 支持解析的文件类型。取值：1：PDF 文档2：Word 文档（.doc/.docx）3：PPT 演示文稿（.ppt/.pptx）4：Excel 表格（.xls/.xlsx）5：Markdown 文档（.md）6：纯文本文件（.txt）7：图片文件（.png/.jpg/.jpeg 等）8：WPS 文档支持的文件大小：PDF/WORD/PPT 支持 500M 且 300 页。 */
  FileType: number;
  /** 文件的 Url 地址，支持 FileType 参数对应的文件格式及大小。文件下载时间不超过 30 秒。文件存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议文件存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  FileUrl?: string;
  /** 文件的 Base64 值。支持 FileType 参数对应的文件格式，支持的文件大小不超过 8M。文件下载时间不超过 30 秒。文件的 FileUrl、FileBase64 必须提供一个，如果都提供，只使用 FileUrl。 */
  FileBase64?: string;
  /** 输出格式。1：json格式2：markdown格式3：xml格式9：json+markdown+xml格式 */
  ResultType?: number;
  /** 是否支持子图解析。仅输入格式为 Markdown 时生效，且子图需使用 Markdown 图片语法传入。默认值：false */
  EnableSubImg?: boolean;
  /** 文档的起始页码。用来指定识别的起始页码，识别的页码包含当前值，不填时默认从文档第一页开始解析。本参数与 FileEndPageNumber 可分开填写，也可只填其中一个。 */
  FileStartPageNumber?: number;
  /** 文档的结束页码。用来指定识别的结束页码，识别的页码包含当前值，不填时默认解析到文档最后一页。本参数与 FileStartPageNumber 可分开填写，也可只填其中一个。 */
  FileEndPageNumber?: number;
  /** 任务类型，默认为 0。取值：0：默认1：Free OCR2：OCR3：表格识别4：代码识别 */
  TaskType?: number;
  /** 是否输出单元格坐标。开启后，耗时会稍有增加。默认值：false */
  EnableTableCellCoord?: boolean;
  /** Markdown文件中图片返回的形式。仅当ResultType=2或9时生效。0:markdown中图片以链接+文本内容返回。1:markdown中图片以链接形式返回。2:markdown中图片以图片中提取的文本内容返回。默认值：0 */
  MarkdownImageResponseType?: number;
}

declare interface SubmitMultimodalDocParseJobResponse {
  /** 任务唯一 ID。30天内可以通过DescribeMultimodalDocParseJob接口查询TaskId对应的处理结果。 */
  TaskId?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitQuestionMarkAgentJobRequest {
  /** 图片/PDF的 Base64 值。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 不传则默认识别整个PDF，如果识别单页则输入指定页码 */
  PdfPageNumber?: number;
  /** 表示整张试卷批改需要先切题，默认为false */
  BoolSingleQuestion?: boolean;
  /** 默认false 表示关闭深度思考 true 表示打开深度思考，更深层次推理分析，速度更慢 */
  EnableDeepThink?: boolean;
  /** 题目信息输出配置（默认快速模式只输出题目外层题目边框坐标、批改答案、手写答案坐标、答案分析、正确答案）当key为QuickGradingEnabled value为false表示关闭快速模式（速度会变慢），新增输出手写作答、题干、插图坐标、知识点；当key为StepCorrection value为true表示启用步骤级批改（速度会变慢）；当key为PaperStudentInfo value为true表示需要返回单张试卷维度的个人信息（比如姓名、学号、班级信息）；备注：可通过ModelType切换模型体验不同模型的快速模式，速度都是8s左右，效果各有优劣 */
  QuestionConfigMap?: string;
  /** 【废弃字段】 */
  ReferenceAnswer?: string;
  /** 批量base64图片入口，每个base64参考单独ImageBase64参数规则。当AssistMarkType为2时，用于提供题目相关的辅助批改图片信息.ImageBase64List.N/ImageUrlList.N来输入含正确解析试卷，最多1张当AssistMarkType为0时，ImageBase64List.N/ImageUrlList.N图片会执行多图同时批改逻辑（解决单题跨页场景） */
  ImageBase64List?: string[];
  /** 批量ImageUrl图片入口，每个ImageUrl参考单独ImageUrl参数规则。当AssistMarkType为2时，用于提供题目相关的辅助批改图片信息.ImageBase64List.N/ImageUrlList.N 来输入含正确解析试卷，最多1张当AssistMarkType为1时，ImageBase64List.N/ImageUrlList.N图片会执行多图同时批改逻辑（解决单题跨页场景） */
  ImageUrlList?: string[];
  /** 辅助批改类型，默认0枚举值：0： 无辅助批改，直接模型批改1： 单题文本辅助批改，配合AnswerAssistMap使用2： 整页辅助批改，待批改试卷使用ImageUrl/ImageBase64，答案部分使用ImageBase64List.N/ImageUrlList.N3： 答题卡批改模式。支持「答题卡 + 参考试卷（含答案/不含答案）」与「待批改试卷 + 标准答案试卷」多种组合。其中 ImageUrl / ImageBase64 传入参考试卷（支持多页），ImageBase64List.N / ImageUrlList.N 传入答题卡（最多 50 份，每份支持多页）。该模式当前仅支持按题计费，后续将支持按页计费（按答题卡与参考试卷总页数结算）。 */
  AssistMarkType?: number;
  /** 单题辅助批改文本内容列表，当AssistMarkType为1时生效，用于提供题目相关的辅助文本信息。当key为ReferenceAnswer，value可以输入单题的辅助答案文本。当key为QuestionAuxStem，value可以输入单题的辅助题干。 */
  AnswerAssistMap?: string;
  /** 是否开启切边、弯曲矫正、方向矫正，开启则批改之前先做图片前处理，图片url地址返回在查询接口的QuestionInfo-> ReturnImageUrl中,默认为false不开启 */
  EnableImageCrop?: boolean;
  /** 批改模型选择，默认：yuanbao_correction_model枚举值：yuanbao_correction_model： 快速批改模型平均耗时8s。针对单题跨栏、多栏（≥2栏）排版及子题数超过 30 道的复杂算式场景，耗时约为快速批改模式的 2 倍+。youtu_correction_model： 深度批改模型平均耗时12-30s。全场景支持，精度更高，并且支持题目级置信度返回。 */
  ModelType?: string;
}

declare interface SubmitQuestionMarkAgentJobResponse {
  /** 任务唯一ID。由服务端生成. */
  JobId?: string;
  /** 【废弃字段】 */
  QuestionInfo?: QuestionInfo[];
  /** 【废弃字段】 */
  QuestionCount?: string;
  /** 【废弃字段】 */
  OriginalImageUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface SubmitQuestionSplitJobRequest {
  /** 批量ImageUrl图片入口。要求Base64不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。入参限制：要求pdf只能有一个url或base64 */
  ImageUrlList?: string[];
  /** 批量base64图片入口。要求图片经Base64编码后不超过10M，分辨率建议600*800以上，支持PNG、JPG、JPEG、BMP、PDF格式。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。入参限制：要求pdf只能有一个url或base64 */
  ImageBase64List?: string[];
  /** 选择切题模型枚举值：youtu_crop： 轻量化切题模型，运算速度更快，适合常规切题默认值：youtu_crop */
  ModelType?: string;
  /** 是否开启切边、弯曲矫正、方向矫正，开启则批改之前先做图片前处理，图片url地址返回在查询接口的QuestionInfo-> ReturnImageUr中l,默认为false不开启 */
  EnableImageCrop?: boolean;
}

declare interface SubmitQuestionSplitJobResponse {
  /** 任务唯一ID。由服务端生成。 */
  JobId?: string;
  /** PDF 转完之后的图片压缩包列表地址。 */
  ImageZipUrl?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TableOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 3M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 3M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface TableOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接 */
  TextDetections?: TextTable[];
  /** Base64 编码后的 Excel 数据。 */
  Data?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TextDetectRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface TextDetectResponse {
  /** 图片中是否包含文字。 */
  HasText?: boolean;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface TrainTicketOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface TrainTicketOCRResponse {
  /** 编号 */
  TicketNum?: string;
  /** 出发站 */
  StartStation?: string;
  /** 到达站 */
  DestinationStation?: string;
  /** 出发时间 */
  Date?: string;
  /** 车次 */
  TrainNum?: string;
  /** 座位号 */
  Seat?: string;
  /** 姓名 */
  Name?: string;
  /** 票价 */
  Price?: string;
  /** 席别 */
  SeatCategory?: string;
  /** 身份证号 */
  ID?: string;
  /** 发票消费类型：交通 */
  InvoiceType?: string;
  /** 序列号 */
  SerialNumber?: string;
  /** 加收票价 */
  AdditionalCost?: string;
  /** 手续费 */
  HandlingFee?: string;
  /** 大写金额（票面有大写金额该字段才有值） */
  LegalAmount?: string;
  /** 售票站 */
  TicketStation?: string;
  /** 原票价（一般有手续费的才有原始票价字段） */
  OriginalPrice?: string;
  /** 发票类型：火车票、火车票补票、火车票退票凭证 */
  InvoiceStyle?: string;
  /** 收据号码 */
  ReceiptNumber?: string;
  /** 仅供报销使用：1为是，0为否 */
  IsReceipt?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VatInvoiceOCRRequest {
  /** 图片/PDF的 Base64 值。支持的文件格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片/PDF大小：所下载文件经Base64编码后不超过 10M。文件下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。输入参数 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片/PDF的 Url 地址。支持的文件格式：PNG、JPG、JPEG、PDF，暂不支持 GIF 格式。支持的图片/PDF大小：所下载文件经 Base64 编码后不超过 10M。文件下载时间不超过 3 秒。支持的图片像素：需介于20-10000px之间。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 是否开启PDF识别，默认值为false，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface VatInvoiceOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  VatInvoiceInfos?: TextVatInvoice[];
  /** 明细条目。VatInvoiceInfos中关于明细项的具体条目。 */
  Items?: VatInvoiceItem[];
  /** 默认值为0。如果图片为PDF时，返回PDF的总页数。 */
  PdfPageSize?: number;
  /** 图片旋转角度（角度制），文本的水平方向为0°；顺时针为正，逆时针为负。点击查看如何纠正倾斜文本 */
  Angle?: number;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VatInvoiceVerifyNewRequest {
  /** 发票号码，8位、20位（全电票） */
  InvoiceNo: string;
  /** 开票日期（不支持当天发票查询，支持五年以内开具的发票），格式：“YYYY-MM-DD”，如：2019-12-20。 */
  InvoiceDate: string;
  /** 发票代码（10或12 位），全电发票为空。查验超过5次后当日无法再查。 */
  InvoiceCode?: string;
  /** 票种类型 01:增值税专用发票， 02:货运运输业增值税专用发 票， 03:机动车销售统一发票， 04:增值税普通发票， 08:增值税电子专用发票(含全电)， 10:增值税电子普通发票(含全电)， 11:增值税普通发票(卷式)， 14:增值税电子(通行费)发 票， 15:二手车销售统一发票，16:财务发票， 32:深圳区块链发票(云南区块链因业务调整现已下线)。 */
  InvoiceKind?: string;
  /** 校验码后 6 位，增值税普通发票、增值税电子普通发票、增值税普通发票(卷式)、增值税电子普通发票(通行费)、全电纸质发票（增值税普通发票）、财政票据时必填;区块链为 5 位 */
  CheckCode?: string;
  /** 不含税金额，增值税专用发票、增值税电子专用发票、机动车销售统一发票、二手车销售统一发票、区块链发票、财政发票时必填; 全电发票为价税合计(含税金额) */
  Amount?: string;
  /** 地区编码，通用机打电子发票时必填。广东:4400，浙江:3300 */
  RegionCode?: string;
  /** 销方税号，通用机打电子发票必填，区块链发票时必填 */
  SellerTaxCode?: string;
  /** 是否开启通用机打电子发票，默认为关闭。 */
  EnableCommonElectronic?: boolean;
  /** 是否允许查验当日发票，默认值为false。请注意，发票从开具到录入税局需要一定的时间来更新和验证发票信息，打开后仅支持查验已成功录入到税局中的当日发票。 */
  EnableTodayInvoice?: boolean;
}

declare interface VatInvoiceVerifyNewResponse {
  /** 增值税发票、购车发票、全电发票的基础要素字段信息。 */
  Invoice?: VatInvoice;
  /** 机动车销售统一发票详细字段信息。 */
  VehicleInvoiceInfo?: VehicleInvoiceInfo;
  /** 二手车销售统一发票详细字段信息。 */
  UsedVehicleInvoiceInfo?: UsedVehicleInvoiceInfo;
  /** 通行费发票详细字段信息。 */
  PassInvoiceInfoList?: PassInvoiceInfo[];
  /** 全电发票（铁路电子客票）详细字段信息。 */
  ElectronicTrainTicket?: ElectronicTrainTicket;
  /** 全电发票（航空运输电子客票行程单）详细字段信息。 */
  ElectronicAirTransport?: ElectronicAirTransport;
  /** 财政发票详细字段信息 */
  FinancialBill?: FinancialBill;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VehicleLicenseOCRRequest {
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 7M，分辨率建议500*800以上，支持PNG、JPG、JPEG、BMP格式。建议卡片部分占据图片2/3以上。图片下载时间不超过 3 秒。建议图片存储于腾讯云，可保障更高的下载速度和稳定性。 */
  ImageUrl?: string;
  /** FRONT 为行驶证主页正面（有红色印章的一面），BACK 为行驶证副页正面（有号码号牌的一面），DOUBLE 为行驶证主页正面和副页正面。默认值为：FRONT。 */
  CardSide?: string;
  /** FRONT为行驶证主页正面（有红色印章的一面），BACK 为拖拉机行驶证副页正面识别 */
  TractorCardSide?: string;
}

declare interface VehicleLicenseOCRResponse {
  /** 行驶证主页正面的识别结果，CardSide 为 FRONT。 */
  FrontInfo?: TextVehicleFront | null;
  /** 行驶证副页正面的识别结果，CardSide 为 BACK。 */
  BackInfo?: TextVehicleBack | null;
  /** Code 告警码列表和释义：-9102 复印件告警-9103 翻拍件告警-9104 反光告警-9105 模糊告警-9106 边框不完整告警注：告警码可以同时存在多个 */
  RecognizeWarnCode?: number[];
  /** 告警码说明：WARN_DRIVER_LICENSE_COPY_CARD 复印件告警WARN_DRIVER_LICENSE_SCREENED_CARD 翻拍件告警WARN_DRIVER_LICENSE_REFLECTION 反光告警WARN_DRIVER_LICENSE_BLUR 模糊告警WARN_DRIVER_LICENSE_BORDER_INCOMPLETE 边框不完整告警注：告警信息可以同时存在多个 */
  RecognizeWarnMsg?: string[];
  /** 行驶证类型 电子行驶证：Electronic 普通行驶证：Normal */
  VehicleLicenseType?: string;
  /** 拖拉机行驶证副页正面的识别结果，CardSide 为 BACK。 */
  TractorBackInfo?: TextTractorVehicleBack | null;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VehicleRegCertOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 7M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 7M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface VehicleRegCertOCRResponse {
  /** 机动车登记证书识别结果，具体内容请点击左侧链接。 */
  VehicleRegCertInfos?: VehicleRegCertInfo[];
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyBizLicenseEnterprise3Request {
  /** 统一社会信用代码 */
  CreditCode: string;
  /** 企业名称 */
  EntName: string;
  /** 法人代表 */
  LrName?: string;
  /** 核验类型 枚举值：ENT_2META： 企业名称 、统一社会信用代码ENT_3META： 企业名称 、统一社会信用代码 、法人代表名称 */
  VerifyType?: string;
}

declare interface VerifyBizLicenseEnterprise3Response {
  /** 0 成功，计费1 系统异常，不计费2 查询无结果，不计费 */
  StatusCode?: number;
  /** 验证结果1：三要素完全匹配0：三要素不完全匹配仅StatusCode为0时返回 */
  VerifyResult?: number;
  /** 企业状态枚举值：1： 开业（在营）/ 在营2： 迁出 / 非在营3： 注销4： 吊销5： 撤销6： 停业7： 撤销登记0： 其他/： 无法查询企业状态 当VerifyType参数为ENT_2META时，可返回： 0-7, / 当VerifyType参数为ENT_3META时，可返回 1，2 */
  OperatingStatus?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyBizLicenseEnterprise4Request {
  /** 统一社会信用代码 */
  CreditCode?: string;
  /** 企业名称 */
  EntName?: string;
  /** 法人代表 */
  LrName?: string;
  /** 注册登记证件号码 */
  IdNum?: string;
  /** 请求体被加密后的密文（Base64 编码）。支持将 CreditCode、EntName、LrName、IdNum 中任意一个、多个或全部字段组成 JSON 后整包加密。启用加密时，本参数与 Encryption 均必填；已加密字段在外层传 ""，其余字段在外层传明文。不加密时无需传入。 示例值：/9j/cpA8uWgtLjDSY.....HmPx1Lt1A== */
  EncryptedBody?: string;
  /** 敏感数据加密信息，具体结构见左侧链接。对四要素中任意一个、多个或全部字段进行加密时，本参数与 EncryptedBody 均必填；不加密时无需传入。 */
  Encryption?: Encryption;
}

declare interface VerifyBizLicenseEnterprise4Response {
  /** 请求状态枚举值：0： 成功，计费1： 系统异常，不计费 */
  StatusCode?: number;
  /** 验证结果1：四要素完全匹配0：四要素不完全匹配仅StatusCode为0时返回 */
  VerifyResult?: number;
  /** 统一社会信用代码是否一致仅StatusCode为0时返回 */
  IsCreditCodeConsistent?: boolean;
  /** 企业名称是否一致仅StatusCode为0时返回 */
  IsEntNameConsistent?: boolean;
  /** 法人代表是否一致仅StatusCode为0时返回，企业名称与统一社会信用代码均未查得时，固定返回false */
  IsLrNameConsistent?: boolean;
  /** 注册登记证件号码是否一致仅StatusCode为0时返回，企业名称与统一社会信用代码均未查得时，固定返回false */
  IsIdNumConsistent?: boolean;
  /** 经营状态枚举值：1： 开业（在营）2： 迁出3： 注销4： 吊销5： 撤销6： 停业7： 撤销登记0： 其他/： 无法查询 */
  OperatingStatus?: string;
  /** 营业期限：一般包括营业开始时间和结束时间参数格式：yyyy-MM-dd/yyyy-MM-dd无固定期限的格式为：yyyy-MM-dd/部分企业历史数据可能为空，将返回：/无法查询，将返回：/ */
  OperatingPeriod?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyGeneralCardWarnRequest {
  /** 卡证类型参数，仅支持传入下列指定值，请按实际情况选择对应卡证类型，目前支持以下类型：身份证件0101 身份证0102 护照经营证照0201 营业执照权属登记0301 行驶证资格许可0401 驾驶证 */
  CardType: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M。 */
  ImageBase64?: string;
  /** 推理 Prompt 模板，默认使用 VLM 对图片进行理解推理，同时支持使用 ${变量名} 进行推理。传入该参数即开启推理流程。入参限制：长度限制：1–3000 字符 */
  ReasoningPrompt?: string;
  /** 推理输出配置。当 ReasoningPrompt 传入时建议同步传入，未传入时使用默认配置（OutputMode=enum, EnumValues=["true","false"], EnableImageInput=true）。 */
  ReasoningConfig?: ReasoningConfig;
  /** 水印提示排除类型，选择出参“水印提示”排除掉的水印类型，不传的话即代表任意水印都会提示。 PhoneCam：手机相机水印 WatermarkCam：水印相机水印 */
  IgnoreWatermarkCategories?: string[];
}

declare interface VerifyGeneralCardWarnResponse {
  /** 区域篡改提示 */
  Tamper?: GeneralCardWarnInfo;
  /** AIGC合成提示 */
  Synthesis?: GeneralCardWarnInfo;
  /** 模板图片提示 */
  Template?: GeneralCardWarnInfo;
  /** 屏幕翻拍提示 */
  RemakeScreen?: GeneralCardWarnInfo;
  /** 截图提示 */
  Screenshot?: GeneralCardWarnInfo;
  /** 模糊提示 */
  Blur?: GeneralCardWarnInfo;
  /** 边框不完整提示 */
  BorderIncomplete?: GeneralCardWarnInfo;
  /** 复印件提示 */
  Copy?: GeneralCardWarnInfo;
  /** 反光提示 */
  Reflection?: GeneralCardWarnInfo;
  /** 遮挡提示 */
  Cover?: GeneralCardWarnInfo;
  /** 重叠提示 */
  Overlap?: GeneralCardWarnInfo;
  /** 电子证照提示（目前仅支持电子身份证、电子营业执照识别） */
  Electron?: GeneralCardWarnInfo;
  /** 文字水印提示 */
  TextWatermark?: GeneralCardWarnInfo;
  /** 水印内容，当未检测到文字水印时不返回，返回多组水印时以 | 分隔。 */
  WatermarkContent?: string;
  /** VLM 推理结果。仅当请求中传入 ReasoningPrompt 时返回，否则不返回此字段。 */
  ReasoningResult?: ReasoningResult;
  /** 是否关键字段被篡改（用于排除卡证背景等非字段区域篡改），目前支持的卡证类型：行驶证、驾驶证。枚举值：是否暂不支持 */
  IsKeyFieldTamper?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyOfdVatInvoiceOCRRequest {
  /** OFD文件的 Url 地址。 */
  OfdFileUrl?: string;
  /** OFD文件的 Base64 值。OfdFileUrl 和 OfdFileBase64 必传其一，若两者都传，只使用OfdFileUrl。 */
  OfdFileBase64?: string;
  /** 需要识别的OFD发票页面的对应页码，默认值为1。 示例值：1 */
  OfdPageNumber?: number;
}

declare interface VerifyOfdVatInvoiceOCRResponse {
  /** 发票类型026:增值税电子普通发票028:增值税电子专用发票010:电子发票（普通发票）020:电子发票（增值税专用发票）030:电子发票（铁路电子客票）040:电子发票（航空运输电子客票行程单） */
  Type?: string;
  /** 发票代码 */
  InvoiceCode?: string;
  /** 发票号码 */
  InvoiceNumber?: string;
  /** 开票日期 */
  IssueDate?: string;
  /** 验证码 */
  InvoiceCheckCode?: string;
  /** 机器编号 */
  MachineNumber?: string;
  /** 密码区 */
  TaxControlCode?: string;
  /** 购买方 */
  Buyer?: VatInvoiceUserInfo;
  /** 销售方 */
  Seller?: VatInvoiceUserInfo;
  /** 价税合计 */
  TaxInclusiveTotalAmount?: string;
  /** 开票人 */
  InvoiceClerk?: string;
  /** 收款人 */
  Payee?: string;
  /** 复核人 */
  Checker?: string;
  /** 税额 */
  TaxTotalAmount?: string;
  /** 不含税金额 */
  TaxExclusiveTotalAmount?: string;
  /** 备注 */
  Note?: string;
  /** 货物或服务清单 */
  GoodsInfos?: VatInvoiceGoodsInfo[];
  /** 航空运输电子客票行程单信息 */
  AirTicketInfo?: AirTicketInfo;
  /** 铁路电子客票 */
  RailwayTicketInfo?: RailwayTicketInfo;
  /** 发票标题 */
  InvoiceTitle?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VerifyScenePhotoRequest {
  /** 场景类型参数，如果场景无法细分请选用该大类的第一个子类，目前支持以下类型：经营场所照0101 门头照0102 店内照0103 流动经营照 车牌业务照0201 车牌 */
  Scene: string;
  /** 鉴伪模式，目前支持以下模式，对应支持不同的入参、出参，默认值为Image。Image：图像鉴伪模式，根据图像分析输出告警提示，支持自定义推理，支持区域篡改提示、AIGC合成提示、屏幕翻拍提示、截图提示、文字水印提示、水印内容、模板图片提示、VLM 推理结果。每次调用按1次调用计费。Video：视频鉴伪模式，根据视频分析输出告警提示，不支持自定义推理，支持屏幕翻拍提示。每次调用按1次调用计费。Hybrid：混合鉴伪模式，综合图像、视频分析输出告警提示，支持自定义推理，支持区域篡改提示、AIGC合成提示、屏幕翻拍提示、截图提示、文字水印提示、水印内容、模板图片提示、VLM 推理结果。每次调用按2次调用计费。 */
  Mode?: string;
  /** 视频的 Url 地址。格式支持：mp4、avi、mov、mkv、webm，要求视频不超过 100M。建议视频时长不小于1s。 */
  VideoUrl?: string;
  /** 图片的 Url 地址。要求图片经Base64编码后不超过 10M。 */
  ImageUrl?: string;
  /** 图片的 Base64 值。要求图片经Base64编码后不超过 10M。 */
  ImageBase64?: string;
  /** 推理 Prompt 模板，默认使用 VLM 对图片进行理解推理，同时支持使用 ${变量名} 进行推理。传入该参数即开启推理流程。入参限制：长度限制：1–3000 字符 */
  ReasoningPrompt?: string;
  /** 推理输出配置。当 ReasoningPrompt 传入时建议同步传入，未传入时使用默认配置（OutputMode=enum, EnumValues=["true","false"], EnableImageInput=true）。 */
  ReasoningConfig?: ReasoningConfig;
  /** 水印提示排除类型，选择出参“水印提示”排除掉的水印类型，不传的话即代表任意水印都会提示。PhoneCam：手机相机水印WatermarkCam：水印相机水印 */
  IgnoreWatermarkCategories?: string[];
}

declare interface VerifyScenePhotoResponse {
  /** 区域篡改提示 */
  Tamper?: SceneWarnInfo;
  /** AIGC合成提示 */
  Synthesis?: SceneWarnInfo;
  /** 屏幕翻拍提示 */
  RemakeScreen?: SceneWarnInfo;
  /** 截图提示 */
  Screenshot?: SceneWarnInfo;
  /** 文字水印提示 */
  TextWatermark?: SceneWarnInfo;
  /** 水印内容，当未检测到文字水印时不返回，返回多组水印时以 | 分隔。 */
  WatermarkContent?: string;
  /** 模板图片提示 */
  Template?: SceneWarnInfo;
  /** VLM 推理结果。仅当请求中传入 ReasoningPrompt 时返回，否则不返回此字段。 */
  ReasoningResult?: ReasoningResult;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface VinOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
}

declare interface VinOCRResponse {
  /** 检测到的车辆 VIN 码。 */
  Vin?: string;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

declare interface WaybillOCRRequest {
  /** 图片的 Base64 值。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经Base64编码后不超过 10M。图片下载时间不超过 3 秒。图片的 ImageUrl、ImageBase64 必须提供一个，如果都提供，只使用 ImageUrl。 */
  ImageBase64?: string;
  /** 图片的 Url 地址。支持的图片格式：PNG、JPG、JPEG，暂不支持 GIF 格式。支持的图片大小：所下载图片经 Base64 编码后不超过 10M。图片下载时间不超过 3 秒。图片存储于腾讯云的 Url 可保障更高的下载速度和稳定性，建议图片存储于腾讯云。非腾讯云存储的 Url 速度和稳定性可能受一定影响。 */
  ImageUrl?: string;
  /** 预检测开关，当待识别运单占整个输入图像的比例较小时，建议打开预检测开关。默认值为false。 */
  EnablePreDetect?: boolean;
  /** 是否开启PDF识别，默认值为true，开启后可同时支持图片和PDF的识别。 */
  IsPdf?: boolean;
  /** 需要识别的PDF页面的对应页码，仅支持PDF单页识别，当上传文件为PDF且IsPdf参数值为true时有效，默认值为1。 */
  PdfPageNumber?: number;
}

declare interface WaybillOCRResponse {
  /** 检测到的文本信息，具体内容请点击左侧链接。 */
  TextDetections?: TextWaybill;
  /** 唯一请求 ID，每次请求都会返回。 */
  RequestId?: string;
}

/** {@link Ocr 文字识别} */
declare interface Ocr {
  (): Versions;
  /** 广告文字识别 {@link AdvertiseOCRRequest} {@link AdvertiseOCRResponse} */
  AdvertiseOCR(data?: AdvertiseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<AdvertiseOCRResponse>;
  /** 算式识别 {@link ArithmeticOCRRequest} {@link ArithmeticOCRResponse} */
  ArithmeticOCR(data?: ArithmeticOCRRequest, config?: AxiosRequestConfig): AxiosPromise<ArithmeticOCRResponse>;
  /** 多模态材料核验Agent {@link AuditMaterialAgentRequest} {@link AuditMaterialAgentResponse} */
  AuditMaterialAgent(data: AuditMaterialAgentRequest, config?: AxiosRequestConfig): AxiosPromise<AuditMaterialAgentResponse>;
  /** 银行卡识别 {@link BankCardOCRRequest} {@link BankCardOCRResponse} */
  BankCardOCR(data?: BankCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<BankCardOCRResponse>;
  /** 银行回单识别 {@link BankSlipOCRRequest} {@link BankSlipOCRResponse} */
  BankSlipOCR(data?: BankSlipOCRRequest, config?: AxiosRequestConfig): AxiosPromise<BankSlipOCRResponse>;
  /** 营业执照识别 {@link BizLicenseOCRRequest} {@link BizLicenseOCRResponse} */
  BizLicenseOCR(data?: BizLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<BizLicenseOCRResponse>;
  /** 名片识别 {@link BusinessCardOCRRequest} {@link BusinessCardOCRResponse} */
  BusinessCardOCR(data?: BusinessCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<BusinessCardOCRResponse>;
  /** 购车发票识别 {@link CarInvoiceOCRRequest} {@link CarInvoiceOCRResponse} */
  CarInvoiceOCR(data?: CarInvoiceOCRRequest, config?: AxiosRequestConfig): AxiosPromise<CarInvoiceOCRResponse>;
  /** 多模态 OCR {@link ChatMultimodalOCRRequest} {@link ChatMultimodalOCRResponse} */
  ChatMultimodalOCR(data: ChatMultimodalOCRRequest, config?: AxiosRequestConfig): AxiosPromise<ChatMultimodalOCRResponse>;
  /** 智能卡证分类 {@link ClassifyDetectOCRRequest} {@link ClassifyDetectOCRResponse} */
  ClassifyDetectOCR(data?: ClassifyDetectOCRRequest, config?: AxiosRequestConfig): AxiosPromise<ClassifyDetectOCRResponse>;
  /** 商户照片分类 {@link ClassifyStoreNameRequest} {@link ClassifyStoreNameResponse} */
  ClassifyStoreName(data?: ClassifyStoreNameRequest, config?: AxiosRequestConfig): AxiosPromise<ClassifyStoreNameResponse>;
  /** 图像切边增强 {@link CropEnhanceImageOCRRequest} {@link CropEnhanceImageOCRResponse} */
  CropEnhanceImageOCR(data?: CropEnhanceImageOCRRequest, config?: AxiosRequestConfig): AxiosPromise<CropEnhanceImageOCRResponse>;
  /** 异步文档抽取Agent(查询任务) {@link DescribeExtractDocAgentJobRequest} {@link DescribeExtractDocAgentJobResponse} */
  DescribeExtractDocAgentJob(data?: DescribeExtractDocAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeExtractDocAgentJobResponse>;
  /** 教育SuperAgent（查询任务） {@link DescribeMarkEssayAgentJobRequest} {@link DescribeMarkEssayAgentJobResponse} */
  DescribeMarkEssayAgentJob(data?: DescribeMarkEssayAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMarkEssayAgentJobResponse>;
  /** 异步多模态文档解析（查询任务） {@link DescribeMultimodalDocParseJobRequest} {@link DescribeMultimodalDocParseJobResponse} */
  DescribeMultimodalDocParseJob(data: DescribeMultimodalDocParseJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeMultimodalDocParseJobResponse>;
  /** 试题批改Agent（查询任务） {@link DescribeQuestionMarkAgentJobRequest} {@link DescribeQuestionMarkAgentJobResponse} */
  DescribeQuestionMarkAgentJob(data?: DescribeQuestionMarkAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQuestionMarkAgentJobResponse>;
  /** 异步试卷切题（查询任务） {@link DescribeQuestionSplitJobRequest} {@link DescribeQuestionSplitJobResponse} */
  DescribeQuestionSplitJob(data?: DescribeQuestionSplitJobRequest, config?: AxiosRequestConfig): AxiosPromise<DescribeQuestionSplitJobResponse>;
  /** 驾驶证识别 {@link DriverLicenseOCRRequest} {@link DriverLicenseOCRResponse} */
  DriverLicenseOCR(data?: DriverLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<DriverLicenseOCRResponse>;
  /** 英文识别 {@link EnglishOCRRequest} {@link EnglishOCRResponse} */
  EnglishOCR(data?: EnglishOCRRequest, config?: AxiosRequestConfig): AxiosPromise<EnglishOCRResponse>;
  /** 企业证照识别 {@link EnterpriseLicenseOCRRequest} {@link EnterpriseLicenseOCRResponse} */
  EnterpriseLicenseOCR(data?: EnterpriseLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<EnterpriseLicenseOCRResponse>;
  /** 试卷手写擦除 {@link EraseHandwrittenImageOCRRequest} {@link EraseHandwrittenImageOCRResponse} */
  EraseHandwrittenImageOCR(data?: EraseHandwrittenImageOCRRequest, config?: AxiosRequestConfig): AxiosPromise<EraseHandwrittenImageOCRResponse>;
  /** 不动产权证识别 {@link EstateCertOCRRequest} {@link EstateCertOCRResponse} */
  EstateCertOCR(data?: EstateCertOCRRequest, config?: AxiosRequestConfig): AxiosPromise<EstateCertOCRResponse>;
  /** 实时文档抽取Agent {@link ExtractDocAgentRequest} {@link ExtractDocAgentResponse} */
  ExtractDocAgent(data?: ExtractDocAgentRequest, config?: AxiosRequestConfig): AxiosPromise<ExtractDocAgentResponse>;
  /** 文档抽取（基础版） {@link ExtractDocBasicRequest} {@link ExtractDocBasicResponse} */
  ExtractDocBasic(data?: ExtractDocBasicRequest, config?: AxiosRequestConfig): AxiosPromise<ExtractDocBasicResponse>;
  /** 文档抽取（多模态版） {@link ExtractDocMultiRequest} {@link ExtractDocMultiResponse} */
  ExtractDocMulti(data?: ExtractDocMultiRequest, config?: AxiosRequestConfig): AxiosPromise<ExtractDocMultiResponse>;
  /** 通用文字识别（高精度版） {@link GeneralAccurateOCRRequest} {@link GeneralAccurateOCRResponse} */
  GeneralAccurateOCR(data?: GeneralAccurateOCRRequest, config?: AxiosRequestConfig): AxiosPromise<GeneralAccurateOCRResponse>;
  /** 通用印刷体识别 {@link GeneralBasicOCRRequest} {@link GeneralBasicOCRResponse} */
  GeneralBasicOCR(data?: GeneralBasicOCRRequest, config?: AxiosRequestConfig): AxiosPromise<GeneralBasicOCRResponse>;
  /** 通用印刷体识别（精简版） {@link GeneralEfficientOCRRequest} {@link GeneralEfficientOCRResponse} */
  GeneralEfficientOCR(data?: GeneralEfficientOCRRequest, config?: AxiosRequestConfig): AxiosPromise<GeneralEfficientOCRResponse>;
  /** 通用印刷体识别（高速版） {@link GeneralFastOCRRequest} {@link GeneralFastOCRResponse} */
  GeneralFastOCR(data?: GeneralFastOCRRequest, config?: AxiosRequestConfig): AxiosPromise<GeneralFastOCRResponse>;
  /** 通用手写体识别 {@link GeneralHandwritingOCRRequest} {@link GeneralHandwritingOCRResponse} */
  GeneralHandwritingOCR(data?: GeneralHandwritingOCRRequest, config?: AxiosRequestConfig): AxiosPromise<GeneralHandwritingOCRResponse>;
  /** 文本向量 {@link GenerateTextEmbeddingRequest} {@link GenerateTextEmbeddingResponse} */
  GenerateTextEmbedding(data: GenerateTextEmbeddingRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateTextEmbeddingResponse>;
  /** 多模态向量 {@link GenerateVLEmbeddingRequest} {@link GenerateVLEmbeddingResponse} */
  GenerateVLEmbedding(data: GenerateVLEmbeddingRequest, config?: AxiosRequestConfig): AxiosPromise<GenerateVLEmbeddingResponse>;
  /** 获取OCR识别结果 {@link GetOCRResultRequest} {@link GetOCRResultResponse} */
  GetOCRResult(data: GetOCRResultRequest, config?: AxiosRequestConfig): AxiosPromise<GetOCRResultResponse>;
  /** 获取OCR Token {@link GetOCRTokenRequest} {@link GetOCRTokenResponse} */
  GetOCRToken(data: GetOCRTokenRequest, config?: AxiosRequestConfig): AxiosPromise<GetOCRTokenResponse>;
  /** 中国香港身份证识别 {@link HKIDCardOCRRequest} {@link HKIDCardOCRResponse} */
  HKIDCardOCR(data?: HKIDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<HKIDCardOCRResponse>;
  /** 中英文手写作文识别 {@link HandwritingEssayOCRRequest} {@link HandwritingEssayOCRResponse} */
  HandwritingEssayOCR(data?: HandwritingEssayOCRRequest, config?: AxiosRequestConfig): AxiosPromise<HandwritingEssayOCRResponse>;
  /** 身份证识别 {@link IDCardOCRRequest} {@link IDCardOCRResponse} */
  IDCardOCR(data?: IDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<IDCardOCRResponse>;
  /** @deprecated 文本图像增强 {@link ImageEnhancementRequest} {@link ImageEnhancementResponse} */
  ImageEnhancement(data?: ImageEnhancementRequest, config?: AxiosRequestConfig): AxiosPromise<ImageEnhancementResponse>;
  /** 车牌识别 {@link LicensePlateOCRRequest} {@link LicensePlateOCRResponse} */
  LicensePlateOCR(data?: LicensePlateOCRRequest, config?: AxiosRequestConfig): AxiosPromise<LicensePlateOCRResponse>;
  /** 马来西亚身份证识别 {@link MLIDCardOCRRequest} {@link MLIDCardOCRResponse} */
  MLIDCardOCR(data?: MLIDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<MLIDCardOCRResponse>;
  /** 护照识别（多国多地区护照） {@link MLIDPassportOCRRequest} {@link MLIDPassportOCRResponse} */
  MLIDPassportOCR(data?: MLIDPassportOCRRequest, config?: AxiosRequestConfig): AxiosPromise<MLIDPassportOCRResponse>;
  /** 港澳台通行证及来往内地通行证识别 {@link MainlandPermitOCRRequest} {@link MainlandPermitOCRResponse} */
  MainlandPermitOCR(data?: MainlandPermitOCRRequest, config?: AxiosRequestConfig): AxiosPromise<MainlandPermitOCRResponse>;
  /** 混贴票据分类 {@link MixedInvoiceDetectRequest} {@link MixedInvoiceDetectResponse} */
  MixedInvoiceDetect(data: MixedInvoiceDetectRequest, config?: AxiosRequestConfig): AxiosPromise<MixedInvoiceDetectResponse>;
  /** 混贴票据识别 {@link MixedInvoiceOCRRequest} {@link MixedInvoiceOCRResponse} */
  MixedInvoiceOCR(data?: MixedInvoiceOCRRequest, config?: AxiosRequestConfig): AxiosPromise<MixedInvoiceOCRResponse>;
  /** 多模态文档解析 {@link MultimodalDocParseRequest} {@link MultimodalDocParseResponse} */
  MultimodalDocParse(data: MultimodalDocParseRequest, config?: AxiosRequestConfig): AxiosPromise<MultimodalDocParseResponse>;
  /** 护照识别（中国大陆地区护照） {@link PassportOCRRequest} {@link PassportOCRResponse} */
  PassportOCR(data?: PassportOCRRequest, config?: AxiosRequestConfig): AxiosPromise<PassportOCRResponse>;
  /** 港澳台通行证识别 {@link PermitOCRRequest} {@link PermitOCRResponse} */
  PermitOCR(data?: PermitOCRRequest, config?: AxiosRequestConfig): AxiosPromise<PermitOCRResponse>;
  /** 二维码和条形码识别 {@link QrcodeOCRRequest} {@link QrcodeOCRResponse} */
  QrcodeOCR(data?: QrcodeOCRRequest, config?: AxiosRequestConfig): AxiosPromise<QrcodeOCRResponse>;
  /** 营业执照核验（企业基本信息） {@link QueryEnterpriseBasicInfoRequest} {@link QueryEnterpriseBasicInfoResponse} */
  QueryEnterpriseBasicInfo(data?: QueryEnterpriseBasicInfoRequest, config?: AxiosRequestConfig): AxiosPromise<QueryEnterpriseBasicInfoResponse>;
  /** 拍照答疑Agent {@link QuestionAnswerAgentRequest} {@link QuestionAnswerAgentResponse} */
  QuestionAnswerAgent(data?: QuestionAnswerAgentRequest, config?: AxiosRequestConfig): AxiosPromise<QuestionAnswerAgentResponse>;
  /** 试题识别 {@link QuestionOCRRequest} {@link QuestionOCRResponse} */
  QuestionOCR(data?: QuestionOCRRequest, config?: AxiosRequestConfig): AxiosPromise<QuestionOCRResponse>;
  /** 试卷切题（仅检测） {@link QuestionSplitLayoutOCRRequest} {@link QuestionSplitLayoutOCRResponse} */
  QuestionSplitLayoutOCR(data?: QuestionSplitLayoutOCRRequest, config?: AxiosRequestConfig): AxiosPromise<QuestionSplitLayoutOCRResponse>;
  /** 试卷切题 {@link QuestionSplitOCRRequest} {@link QuestionSplitOCRResponse} */
  QuestionSplitOCR(data?: QuestionSplitOCRRequest, config?: AxiosRequestConfig): AxiosPromise<QuestionSplitOCRResponse>;
  /** 通用文字识别Agent {@link RecognizeAgentRequest} {@link RecognizeAgentResponse} */
  RecognizeAgent(data?: RecognizeAgentRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeAgentResponse>;
  /** 身份证识别（安全加密版） {@link RecognizeEncryptedIDCardOCRRequest} {@link RecognizeEncryptedIDCardOCRResponse} */
  RecognizeEncryptedIDCardOCR(data: RecognizeEncryptedIDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeEncryptedIDCardOCRResponse>;
  /** @deprecated 公式识别 {@link RecognizeFormulaOCRRequest} {@link RecognizeFormulaOCRResponse} */
  RecognizeFormulaOCR(data?: RecognizeFormulaOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeFormulaOCRResponse>;
  /** 通用卡证鉴伪 {@link RecognizeGeneralCardWarnRequest} {@link RecognizeGeneralCardWarnResponse} */
  RecognizeGeneralCardWarn(data?: RecognizeGeneralCardWarnRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeGeneralCardWarnResponse>;
  /** 通用票据识别（高级版） {@link RecognizeGeneralInvoiceRequest} {@link RecognizeGeneralInvoiceResponse} */
  RecognizeGeneralInvoice(data?: RecognizeGeneralInvoiceRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeGeneralInvoiceResponse>;
  /** 医疗票据识别 {@link RecognizeMedicalInvoiceOCRRequest} {@link RecognizeMedicalInvoiceOCRResponse} */
  RecognizeMedicalInvoiceOCR(data?: RecognizeMedicalInvoiceOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeMedicalInvoiceOCRResponse>;
  /** 商户门头照识别 {@link RecognizeStoreNameRequest} {@link RecognizeStoreNameResponse} */
  RecognizeStoreName(data?: RecognizeStoreNameRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeStoreNameResponse>;
  /** 表格识别（V3） {@link RecognizeTableAccurateOCRRequest} {@link RecognizeTableAccurateOCRResponse} */
  RecognizeTableAccurateOCR(data?: RecognizeTableAccurateOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeTableAccurateOCRResponse>;
  /** 表格识别（V2) {@link RecognizeTableOCRRequest} {@link RecognizeTableOCRResponse} */
  RecognizeTableOCR(data?: RecognizeTableOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeTableOCRResponse>;
  /** 泰国身份证识别 {@link RecognizeThaiIDCardOCRRequest} {@link RecognizeThaiIDCardOCRResponse} */
  RecognizeThaiIDCardOCR(data?: RecognizeThaiIDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeThaiIDCardOCRResponse>;
  /** 有效身份证件识别（鉴伪版） {@link RecognizeValidIDCardOCRRequest} {@link RecognizeValidIDCardOCRResponse} */
  RecognizeValidIDCardOCR(data?: RecognizeValidIDCardOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RecognizeValidIDCardOCRResponse>;
  /** 户口本识别 {@link ResidenceBookletOCRRequest} {@link ResidenceBookletOCRResponse} */
  ResidenceBookletOCR(data?: ResidenceBookletOCRRequest, config?: AxiosRequestConfig): AxiosPromise<ResidenceBookletOCRResponse>;
  /** 网约车驾驶证识别 {@link RideHailingDriverLicenseOCRRequest} {@link RideHailingDriverLicenseOCRResponse} */
  RideHailingDriverLicenseOCR(data?: RideHailingDriverLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RideHailingDriverLicenseOCRResponse>;
  /** 网约车运输证识别 {@link RideHailingTransportLicenseOCRRequest} {@link RideHailingTransportLicenseOCRResponse} */
  RideHailingTransportLicenseOCR(data?: RideHailingTransportLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<RideHailingTransportLicenseOCRResponse>;
  /** 重排序 {@link RunRerankRequest} {@link RunRerankResponse} */
  RunRerank(data: RunRerankRequest, config?: AxiosRequestConfig): AxiosPromise<RunRerankResponse>;
  /** 印章识别 {@link SealOCRRequest} {@link SealOCRResponse} */
  SealOCR(data?: SealOCRRequest, config?: AxiosRequestConfig): AxiosPromise<SealOCRResponse>;
  /** 智能结构化识别 {@link SmartStructuralOCRRequest} {@link SmartStructuralOCRResponse} */
  SmartStructuralOCR(data?: SmartStructuralOCRRequest, config?: AxiosRequestConfig): AxiosPromise<SmartStructuralOCRResponse>;
  /** 异步文档抽取Agent(创建任务) {@link SubmitExtractDocAgentJobRequest} {@link SubmitExtractDocAgentJobResponse} */
  SubmitExtractDocAgentJob(data?: SubmitExtractDocAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitExtractDocAgentJobResponse>;
  /** 教育SuperAgent（提交任务） {@link SubmitMarkEssayAgentJobRequest} {@link SubmitMarkEssayAgentJobResponse} */
  SubmitMarkEssayAgentJob(data?: SubmitMarkEssayAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitMarkEssayAgentJobResponse>;
  /** 异步多模态文档解析（创建任务） {@link SubmitMultimodalDocParseJobRequest} {@link SubmitMultimodalDocParseJobResponse} */
  SubmitMultimodalDocParseJob(data: SubmitMultimodalDocParseJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitMultimodalDocParseJobResponse>;
  /** 试题批改Agent（提交任务） {@link SubmitQuestionMarkAgentJobRequest} {@link SubmitQuestionMarkAgentJobResponse} */
  SubmitQuestionMarkAgentJob(data?: SubmitQuestionMarkAgentJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitQuestionMarkAgentJobResponse>;
  /** 异步试卷切题（提交任务） {@link SubmitQuestionSplitJobRequest} {@link SubmitQuestionSplitJobResponse} */
  SubmitQuestionSplitJob(data?: SubmitQuestionSplitJobRequest, config?: AxiosRequestConfig): AxiosPromise<SubmitQuestionSplitJobResponse>;
  /** 表格识别（V1) {@link TableOCRRequest} {@link TableOCRResponse} */
  TableOCR(data?: TableOCRRequest, config?: AxiosRequestConfig): AxiosPromise<TableOCRResponse>;
  /** 快速文本检测 {@link TextDetectRequest} {@link TextDetectResponse} */
  TextDetect(data?: TextDetectRequest, config?: AxiosRequestConfig): AxiosPromise<TextDetectResponse>;
  /** 火车票识别 {@link TrainTicketOCRRequest} {@link TrainTicketOCRResponse} */
  TrainTicketOCR(data?: TrainTicketOCRRequest, config?: AxiosRequestConfig): AxiosPromise<TrainTicketOCRResponse>;
  /** 增值税发票识别 {@link VatInvoiceOCRRequest} {@link VatInvoiceOCRResponse} */
  VatInvoiceOCR(data?: VatInvoiceOCRRequest, config?: AxiosRequestConfig): AxiosPromise<VatInvoiceOCRResponse>;
  /** 增值税发票核验（新版） {@link VatInvoiceVerifyNewRequest} {@link VatInvoiceVerifyNewResponse} */
  VatInvoiceVerifyNew(data: VatInvoiceVerifyNewRequest, config?: AxiosRequestConfig): AxiosPromise<VatInvoiceVerifyNewResponse>;
  /** 行驶证识别 {@link VehicleLicenseOCRRequest} {@link VehicleLicenseOCRResponse} */
  VehicleLicenseOCR(data?: VehicleLicenseOCRRequest, config?: AxiosRequestConfig): AxiosPromise<VehicleLicenseOCRResponse>;
  /** 机动车登记证书识别 {@link VehicleRegCertOCRRequest} {@link VehicleRegCertOCRResponse} */
  VehicleRegCertOCR(data?: VehicleRegCertOCRRequest, config?: AxiosRequestConfig): AxiosPromise<VehicleRegCertOCRResponse>;
  /** 营业执照核验（企业二或三要素） {@link VerifyBizLicenseEnterprise3Request} {@link VerifyBizLicenseEnterprise3Response} */
  VerifyBizLicenseEnterprise3(data: VerifyBizLicenseEnterprise3Request, config?: AxiosRequestConfig): AxiosPromise<VerifyBizLicenseEnterprise3Response>;
  /** 营业执照核验（企业四要素） {@link VerifyBizLicenseEnterprise4Request} {@link VerifyBizLicenseEnterprise4Response} */
  VerifyBizLicenseEnterprise4(data?: VerifyBizLicenseEnterprise4Request, config?: AxiosRequestConfig): AxiosPromise<VerifyBizLicenseEnterprise4Response>;
  /** 卡证鉴伪（大模型版） {@link VerifyGeneralCardWarnRequest} {@link VerifyGeneralCardWarnResponse} */
  VerifyGeneralCardWarn(data: VerifyGeneralCardWarnRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyGeneralCardWarnResponse>;
  /** OFD发票识别 {@link VerifyOfdVatInvoiceOCRRequest} {@link VerifyOfdVatInvoiceOCRResponse} */
  VerifyOfdVatInvoiceOCR(data?: VerifyOfdVatInvoiceOCRRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyOfdVatInvoiceOCRResponse>;
  /** 场景鉴伪（大模型版） {@link VerifyScenePhotoRequest} {@link VerifyScenePhotoResponse} */
  VerifyScenePhoto(data: VerifyScenePhotoRequest, config?: AxiosRequestConfig): AxiosPromise<VerifyScenePhotoResponse>;
  /** 车辆VIN码识别 {@link VinOCRRequest} {@link VinOCRResponse} */
  VinOCR(data?: VinOCRRequest, config?: AxiosRequestConfig): AxiosPromise<VinOCRResponse>;
  /** 运单识别 {@link WaybillOCRRequest} {@link WaybillOCRResponse} */
  WaybillOCR(data?: WaybillOCRRequest, config?: AxiosRequestConfig): AxiosPromise<WaybillOCRResponse>;
}

export declare type Versions = ["2018-11-19"];

export default Ocr;
