export type ItemCategory = 'v80' | 'dana-v1' | 'service';

export interface CatalogItem {
  slug: string;
  category: ItemCategory;
  categoryLabel: string;
  name: string;
  subtitle: string;
  priceText: string;
  priceNote: string;
  badge: string;
  image: string;
  summary: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  details: string[];
}

export const catalogCategories: { id: 'all' | ItemCategory; label: string }[] = [
  { id: 'all', label: '全部项目' },
  { id: 'v80', label: '上汽大通 新途 V80' },
  { id: 'dana-v1', label: '上汽大通 大拿 V1' },
  { id: 'service', label: '专业维修与三电保养' },
];

export const catalogItems: CatalogItem[] = [
  {
    slug: 'maxus-v80-city-cargo',
    category: 'v80',
    categoryLabel: '新途 V80',
    name: '新途 V80 短轴中顶城配版',
    subtitle: '上汽π 2.0T 柴油动力 · 城配物流全能宽体轻客',
    priceText: '官方指导价 11万级起',
    priceNote: '门店现车政策与落地报价请到店或来电核实',
    badge: '主销燃油轻客',
    image: '/images/catalog-v80.jpg',
    summary: '专为高频率城市配送与中小企业通勤打造，短轴灵活易停，搭载成熟节油的上汽π 2.0T 柴油涡轮增压发动机，满载爬坡依旧轻松。',
    highlights: [
      '“上汽π” 2.0T 高压共轨柴油发动机，低扭强劲、省油耐用',
      '前置前驱宽体承载车身，雨雪湿滑路面抓地更稳',
      '短轴中顶灵巧车身（车长约 4.9m 级），穿梭老城区更自如',
      '可选 6MT / 6AMT 变速箱与多座位灵活布局',
    ],
    specs: [
      { label: '动力系统', value: '上汽π 2.0T 涡轮增压柴油发动机' },
      { label: '变速箱', value: '6MT 手动 / 6AMT 自动可选' },
      { label: '驱动形式', value: '前置前驱（FF）' },
      { label: '车长参考', value: '约 4.9 米级（短轴中顶）' },
      { label: '制动安全', value: '四轮盘式制动 + ABS / EBD / BAS' },
      { label: '适用场景', value: '城配货运、工程抢修、商旅通勤' },
    ],
    details: [
      '新途 V80 系列长期稳居宽体轻客热门行列，车厢方正率高，叉车与人工装卸效率出众。',
      '上汽大通中山顺骐提供 V80 选配咨询、现车看车及全生命周期柴油发动机精修与常规保养服务。',
    ],
  },
  {
    slug: 'maxus-v80-long-high',
    category: 'v80',
    categoryLabel: '新途 V80',
    name: '新途 V80 长轴高顶大空间版',
    subtitle: '至高 7.9 m³ 巨量货厢 · 干线物流与房车改装优选底盘',
    priceText: '官方指导价 11–16 万区间',
    priceNote: '支持短/长轴、中/高顶及座椅布局 C2B 定制选配',
    badge: '大空间爆款',
    image: '/images/catalog-v80.jpg',
    summary: '5.7 米级宽大车体与高顶站立空间，兼顾大宗快运、冷链/专用车改装及旅行家 V80 宿营车底盘拓展。',
    highlights: [
      '厢体内部容积至高可达 7.8–7.9 m³，单趟装载效率拉满',
      '5.7m 级长轴高顶结构，车内可直立走动，装卸不弯腰',
      '支持 5/6/7 座至多座客运与物流盲窗/明窗定制',
      '底盘承载可靠，亦是行业热门宿营/房车改装基底',
    ],
    specs: [
      { label: '车身尺寸参考', value: '车长约 5.7m / 宽约 1.99m / 高约 2.2–2.5m' },
      { label: '最大货厢容积', value: '至高约 7.8–7.9 m³' },
      { label: '发动机', value: '上汽π 2.0T 柴油涡轮增压' },
      { label: '变速箱选择', value: '6MT / 6AMT / 特定版型 9AT' },
      { label: '座舱舒适', value: 'MPV 化中控布局、可选多功能方向盘与中控屏' },
      { label: '原厂质保参考', value: '整车 3 年或 6 万公里（以随车手册为准）' },
    ],
    details: [
      '针对中山及珠三角五金灯饰、家具家电、专业配送车队，长轴高顶版可显著降低单趟运输成本。',
      '门店同步承接车队批量保养、正时部件周期检查与柴油后处理系统专项维护。',
    ],
  },
  {
    slug: 'maxus-dana-v1-ev-cargo',
    category: 'dana-v1',
    categoryLabel: '大拿 V1',
    name: '大拿 V1 短轴低顶纯电货运版',
    subtitle: '520mm 超低货台 · 2C 快充 20 分钟 · 轻松进 2 米地库',
    priceText: '官方指导价 8.88 万起',
    priceNote: '绿牌不限行，具体电池包版本与金融方案请咨询门店',
    badge: '新能源热销',
    image: '/images/catalog-dana-v1.jpg',
    summary: '新一代纯电城配轻客标杆，1.96m 低车高与 5.75m 极小转弯半径，地库窄巷穿梭自如；宁德时代电池加持，补能快、运营成本极低。',
    highlights: [
      '520mm 超低地板 + 270° 对开尾门 + 侧滑门，搬货极其省力',
      '车高约 1.96m、转弯半径约 5.75m，轻松出入限高 2m 地下车库',
      '宁德时代电池加持，CLTC 续航覆盖 320–350 km',
      '支持 2C 液冷快充（20%–80% 仅约 20 分钟）及 V2L 对外放电',
    ],
    specs: [
      { label: '车身尺寸', value: '约 4800 × 1870 × 1960 mm（轴距 3100 mm）' },
      { label: '驱动电机', value: '高效永磁同步电机（主流 90 kW 起）' },
      { label: '动力电池', value: '宁德时代电池（42 / 50 / 62 kWh 多版本可选）' },
      { label: 'CLTC 续航', value: '320 – 350 km（视配置版本）' },
      { label: '快充效率', value: '2C 快充，20% 充至 80% 约 20 分钟' },
      { label: '特色亮点', value: '520mm 低货台、270° 尾门、高强钢占比超 70%、V2L 外放电' },
    ],
    details: [
      '纯电驱动免去机油、火花塞等传统发动机保养开支，每公里电费远低于燃油车型，特别适合高频同城配送与商超补货。',
      '上汽大通中山顺骐具备专业新能源三电维修与检测能力，买车修车一站托底，运营无后顾之忧。',
    ],
  },
  {
    slug: 'maxus-dana-v1-multi',
    category: 'dana-v1',
    categoryLabel: '大拿 V1',
    name: '大拿 V1 长轴 / 多功能乘用版',
    subtitle: '宜商宜家多座灵活空间 · 纯电大空间新体验',
    priceText: '官方指导价 8.88–17.43 万区间',
    priceNote: '提供 5/6/7/8/9 座多组合与长轴高顶大空间方案',
    badge: '宜商宜家',
    image: '/images/catalog-dana-v1.jpg',
    summary: '打破传统物流车边界，提供多排座椅灵活组合与宽绰装载能力，兼顾载人通勤、家庭出行、移动摆摊与商业接驳。',
    highlights: [
      '支持 2/3 座纯货运与 5/6/7/8/9 座多功能乘用灵活选择',
      '7 英寸液晶仪表 + 新一代车联网 + 倒车影像与胎压监测',
      '一体式高强钢车身激光焊接，主被动安全可靠',
      '支持 V2L 对外放电，户外作业、露营照明、移动摊位即插即用',
    ],
    specs: [
      { label: '座椅布局', value: '5 座 / 6 座 / 7–9 座多功能组合可选' },
      { label: '动力形式', value: '纯电动（另有长轴高功率版本可达 120 kW+）' },
      { label: '安全结构', value: '一体式高强钢车身（占比 > 70%）+ 激光焊接' },
      { label: '智能配置', value: '7 英寸仪表、车联网、蓝牙、倒车影像、胎压监测' },
      { label: '温控管理', value: '电池液冷液热系统，适应高温酷暑工况' },
      { label: '对外放电', value: '支持 V2L 移动外放电功能' },
    ],
    details: [
      '针对广东夏季高温多雨气候，大拿 V1 配备电池智能液冷温控系统，有效保障高出勤率与电池长寿命。',
      '欢迎预约到中山小榄快线与昌观路交叉口顺骐展厅实地体验车内空间与低货台装卸便利度。',
    ],
  },
  {
    slug: 'service-ev-sandian',
    category: 'service',
    categoryLabel: '三电维保',
    name: '新能源汽车维修 & 三电深度检修',
    subtitle: '电池 · 电机 · 电控系统专业诊断、维修与安全体检',
    priceText: '透明工时 · 检测后报价',
    priceNote: '支持上汽大通大拿 V1 及主流新能源商用/乘用车型',
    badge: '核心优势业务',
    image: '/images/workshop-ev-v2.svg',
    summary: '上汽大通中山顺骐核心专长领域。依托 1200 m² 现代化车间与专业高压绝缘检测设备，专攻新能源电池均衡维护、电机控制器故障排查及充电系统精修。',
    highlights: [
      '动力电池 SOH 健康度评估、压差均衡与液冷管路渗漏检测',
      '高压配电盒（PDU）、车载充电机（OBC）、DC/DC 故障精修',
      '驱动电机与电控系统故障码深度诊断，避免盲目更换总成',
      '严格高压绝缘防护流程，专业持证技师规范作业',
    ],
    specs: [
      { label: '重点服务', value: '新能源汽车维修、新能源三电（电池/电机/电控）维修' },
      { label: '适配车型', value: '上汽大通大拿 V1 / EV 系列及各类新能源车辆' },
      { label: '车间规模', value: '占地面积逾 1200 m²，设独立新能源检修工位' },
      { label: '服务标准', value: '先检测定位故障 -> 明码报价 -> 客户确认施工' },
    ],
    details: [
      '面对新能源商用车高频营运带来的电池衰减、慢充/快充异常、绝缘报警等痛点，顺骐团队具备原厂级排查思路与实战经验。',
      '相比只换不修的高昂费用，我们坚持精准定位故障单元，为车主和物流车队切实降本增效。',
    ],
  },
  {
    slug: 'service-v80-maintenance',
    category: 'service',
    categoryLabel: '常规维保',
    name: '上汽大通柴油精修 & 综合保养服务',
    subtitle: '常规大小保养 · 柴油高压共轨精修 · 底盘制动与钣喷维护',
    priceText: '明码标价 · 配件可溯源',
    priceNote: '支持个人车主与企业车队签约维保',
    badge: '原厂级标准',
    image: '/images/workshop-ev-v2.svg',
    summary: '针对新途 V80 及全系燃油汽车提供一站式常规保养、柴油机油三滤更换、DPF 颗粒捕捉器养护、正时系统周期检查及底盘制动整备。',
    highlights: [
      '严选合规机油与原厂规格滤清器，保护“上汽π” 2.0T 柴油机核心性能',
      '柴油高压共轨喷油嘴、涡轮增压及 DPF 后处理专项清积碳维护',
      '四轮定位、刹车片/刹车油、悬架底盘全面安全点检',
      '车队批量维保优先排工位，最大限度压缩商用车停运时间',
    ],
    specs: [
      { label: '常规保养周期参考', value: '首保 3000–5000 km，常规建议 7500 km 周期检查' },
      { label: '核心项目', value: '机油三滤、正时部件检查、空调/制动/冷却液更换' },
      { label: '特色专修', value: '商用柴油发动机精修、DPF 再生与排气管路维护' },
      { label: '服务承诺', value: '诚信铸就品质 · 质量赢得市场' },
    ],
    details: [
      '商用车停一天就是一天成本。上汽大通中山顺骐位于小榄快线与昌观路交叉口（中山西与小榄南收费站交界处），交通极其便利，下高速即达，随到随检。',
    ],
  },
];
