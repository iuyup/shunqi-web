/**
 * 上汽大通中山顺骐 — 全站统一配置文件
 */
export const siteConfig = {
  // === 已核实基础品牌信息 ===
  name: '上汽大通中山顺骐',
  brand4AName: '上汽大通中山顺骐',
  fullName: '上汽大通中山顺骐汽车服务有限公司',
  englishName: 'SAIC MAXUS · Zhongshan Shunqi',
  sloganLeft: '诚信铸就品质',
  sloganRight: '质量赢得市场',
  sloganFull: '诚信铸就品质 · 质量赢得市场',
  positioning: '专注上汽大通车型销售与新能源/燃油汽车专业维保',
  facilityArea: '1200 m²',
  facilityDesc: '乔迁新址，占地面积逾 1200 m²，配备独立办公接待区、多工位专业维修车间与新能源三电检测专席',

  // === 核心专家与行业权威背书（源自官方名片） ===
  founderName: '童江林',
  founderTitles: ['总经理', '高级维修技师'],
  associationTitle: '中山市汽车维修协会专家组成员',

  // === 新址定位与地图导航 ===
  city: '广东省中山市',
  addressShort: '中山市 · 小榄快线与昌观路交叉口',
  addressDetail: '广东省中山市小榄快线与昌观路交叉口（中山西与小榄南收费站交界处）',
  amapSearchQuery: '中山市小榄快线与昌观路交叉口上汽大通中山顺骐',
  baiduMapSearchQuery: '中山市小榄快线与昌观路交叉口顺骐汽车',

  // === 已核实官方联系方式（133 为主宣传热线，保留 138 备用热线） ===
  salesPhone: '133 2698 6336',
  salesPhoneHref: '13326986336',
  secondaryPhone: '138 2272 1327',
  secondaryPhoneHref: '13822721327',
  servicePhone: '0760-85229123',
  servicePhoneHref: '076085229123',
  email: 'zssq4a@163.com',

  // === 可选补充项（后续有需要直接填入即可生效） ===
  businessHours: '',    // 例如：'周一至周日 08:30 - 18:30'
  wechatId: '',         // 微信号（可选）
  wechatQrImage: '',    // 微信二维码图片路径，如 '/images/wechat-qr.png'
  promoVideoUrl: '',    // 门店宣传视频路径，如 '/videos/shunqi-intro.mp4'
  icpNumber: '',        // 备案完成后填入，如 '粤ICP备XXXXXXXX号'

  // === 官方参考信息 ===
  maxusOfficialHotline: '400-081-2011',

  // === 顶部主导航 ===
  navItems: [
    { label: '首页', href: '/' },
    { label: '关于顺骐', href: '/about' },
    { label: '车型与服务', href: '/products' },
    { label: '资讯动态', href: '/news' },
    { label: '联系我们', href: '/contact' },
  ],
} as const;
