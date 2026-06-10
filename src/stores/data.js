// ========== 恒源建材 全局响应式数据 Store ==========
// 前后台共享数据源，组件直接 import { store } 读写

import { reactive } from 'vue'

export const store = reactive({
  // ==================== 产品分类 ====================
  categories: [
    { id: 1, name: '水泥', icon: 'fa-solid fa-leaf', sort: 1 },
    { id: 2, name: '砖瓦砌块', icon: 'fa-solid fa-cubes', sort: 2 },
    { id: 3, name: '防水材料', icon: 'fa-solid fa-shield-halved', sort: 3 },
    { id: 4, name: '瓷砖与陶瓷', icon: 'fa-solid fa-grip', sort: 4 },
    { id: 5, name: '涂料与油漆', icon: 'fa-solid fa-paint-roller', sort: 5 },
    { id: 6, name: '地板与吊顶', icon: 'fa-solid fa-border-all', sort: 6 },
    { id: 7, name: '玻璃与门窗', icon: 'fa-solid fa-door-open', sort: 7 },
    { id: 8, name: '保温隔热', icon: 'fa-solid fa-temperature-low', sort: 8 },
    { id: 9, name: '水电与管材', icon: 'fa-solid fa-faucet-drip', sort: 9 },
    { id: 10, name: '胶粘与五金', icon: 'fa-solid fa-screwdriver-wrench', sort: 10 },
    { id: 11, name: '工具与耗材', icon: 'fa-solid fa-toolbox', sort: 11 },
    { id: 12, name: '功能辅料', icon: 'fa-solid fa-wrench', sort: 12 }
  ],

  // ==================== 产品数据 ====================
  products: [
    // ---- 水泥 (categoryId: 1) ----
    { id: 1, categoryId: 1, name: '塔牌P.O 42.5R水泥', icon: 'fa-solid fa-leaf', image: 'https://images.unsplash.com/photo-1518709766631-a6a7c48f0a08?w=400&h=300&fit=crop', description: '塔牌普通硅酸盐水泥，早期强度高，凝结时间适中，适用于各类建筑工程及预制构件。', specs: '品牌：塔牌 | 强度等级：42.5R | 初凝：≥45min | 终凝：≤600min', features: '早期强度高、抗冻性好、与外加剂相容性佳', status: true },
    { id: 2, categoryId: 1, name: '罗浮山P.O 52.5水泥', icon: 'fa-solid fa-mountain', image: '', description: '罗浮山品牌高强度水泥，适用于高层建筑、桥梁、隧道等重点工程，品质稳定可靠。', specs: '品牌：罗浮山 | 强度等级：52.5 | 比表面积：≥300㎡/kg', features: '高强度、低碱含量、耐久性优异', status: true },
    { id: 3, categoryId: 1, name: '白水泥P.W 32.5', icon: 'fa-solid fa-droplet', image: '', description: '优质白色硅酸盐水泥，白度高、色泽均匀，用于装饰工程、水磨石、人造石等。', specs: '品牌：恒源 | 白度：≥87% | 强度等级：32.5', features: '白度高、色泽稳定、施工性好', status: true },

    // ---- 砖瓦砌块 (categoryId: 2) ----
    { id: 4, categoryId: 2, name: '轻质加气砖', icon: 'fa-solid fa-cubes', image: '', description: '蒸压加气混凝土砌块，重量轻、保温隔热性能好，是新型墙体材料的首选。', specs: '规格：600×200×100mm | 密度：500-700kg/m³ | 抗压：≥3.5MPa', features: '轻质高强、保温隔音、防火不燃', status: true },
    { id: 5, categoryId: 2, name: '烧结红砖', icon: 'fa-solid fa-square', image: '', description: '优质黏土烧结红砖，外形规整、色泽均匀，适用于各类建筑墙体砌筑。', specs: '规格：240×115×53mm | 抗压强度：MU10-MU20 | 吸水率：≤20%', features: '强度高、耐久性好、价格实惠', status: true },
    { id: 6, categoryId: 2, name: '生态透水砖', icon: 'fa-solid fa-cubes', image: '', description: '生态环保透水砖，透水率达国标2倍以上，适用于海绵城市、人行道、广场建设。', specs: '规格：200×100×60mm | 透水率：≥2.0×10⁻²cm/s | 抗压：≥50MPa', features: '透水性好、抗压防滑、色彩多样', status: true },
    { id: 7, categoryId: 2, name: '琉璃瓦', icon: 'fa-solid fa-house', image: '', description: '传统琉璃瓦，釉面光滑、色泽艳丽，适用于中式建筑、园林景观屋顶装饰。', specs: '规格：300×240mm | 吸水率：≤6% | 抗弯强度：≥1300N', features: '釉面光亮、耐久不褪色、古建首选', status: true },

    // ---- 防水材料 (categoryId: 3) ----
    { id: 8, categoryId: 3, name: '德高K11防水涂料', icon: 'fa-solid fa-shield', image: '', description: '德高品牌K11通用型防水涂料，双组分水泥基防水，粘结力强、施工方便。', specs: '品牌：德高 | 规格：18kg/桶 | 配比：粉:液=3:1', features: '粘结力强、耐水性好、绿色环保', status: true },
    { id: 9, categoryId: 3, name: '东方雨虹JS防水涂料', icon: 'fa-solid fa-shield-halved', image: '', description: '东方雨虹聚合物水泥防水涂料，弹性好、抗裂性强，适用于屋面、卫生间防水。', specs: '品牌：东方雨虹 | 规格：20kg/桶 | 拉伸强度：≥1.8MPa', features: '弹性优异、抗裂防渗、施工便捷', status: true },
    { id: 10, categoryId: 3, name: '科顺SBS防水卷材', icon: 'fa-solid fa-scroll', image: '', description: '科顺SBS改性沥青防水卷材，耐高温不流淌、低温不脆裂，适用于屋面及地下防水。', specs: '品牌：科顺 | 厚度：3mm/4mm | 幅宽：1m', features: '耐高低温、抗老化、使用寿命长', status: true },
    { id: 11, categoryId: 3, name: '堵漏王', icon: 'fa-solid fa-plug', image: '', description: '快干型堵漏材料，3-5分钟终凝，适用于地下室、隧道、水池等快速堵漏止水。', specs: '规格：1kg/袋 | 初凝：3-5min | 抗压：≥20MPa', features: '快凝快硬、带水施工、堵漏神器', status: true },

    // ---- 瓷砖与陶瓷 (categoryId: 4) ----
    { id: 12, categoryId: 4, name: '玻化地砖 800×800', icon: 'fa-solid fa-grip', image: '', description: '全瓷玻化砖，吸水率低于0.5%，硬度高、耐磨耐污，适用客餐厅地面铺设。', specs: '规格：800×800mm | 吸水率：≤0.5% | 莫氏硬度：≥6', features: '超低吸水、高耐磨、色泽持久', status: true },
    { id: 13, categoryId: 4, name: '釉面内墙砖 300×600', icon: 'fa-solid fa-grip-lines', image: '', description: '高级釉面内墙砖，釉面细腻光滑、图案丰富，适用于厨房卫生间墙面装饰。', specs: '规格：300×600mm | 吸水率：10%-20% | 厚度：9mm', features: '釉面细腻、图案丰富、易清洁', status: true },
    { id: 14, categoryId: 4, name: '马赛克拼花砖', icon: 'fa-solid fa-table-cells', image: '', description: '玻璃马赛克拼花，色彩丰富、立体感强，适用于背景墙、泳池、艺术装饰。', specs: '规格：300×300mm/联 | 材质：玻璃/陶瓷 | 缝隙：2mm', features: '色彩绚丽、防水防潮、艺术感强', status: true },

    // ---- 涂料与油漆 (categoryId: 5) ----
    { id: 15, categoryId: 5, name: '多乐士净味乳胶漆', icon: 'fa-solid fa-paint-roller', image: '', description: '多乐士净味系列内墙乳胶漆，采用净味技术，遮盖力强、耐擦洗，即刷即住。', specs: '品牌：多乐士 | 规格：18L | 理论用量：12-14㎡/L | 光泽：哑光', features: '净味环保、高遮盖力、耐擦洗', status: true },
    { id: 16, categoryId: 5, name: '立邦水性木器漆', icon: 'fa-solid fa-paintbrush', image: '', description: '立邦水性木器漆，以水为稀释剂、无毒无味，用于木门、家具上色保护。', specs: '品牌：立邦 | 规格：2.5kg | 干燥时间：表干≤30min', features: '水性环保、漆膜饱满、耐黄变', status: true },
    { id: 17, categoryId: 5, name: '三棵树外墙弹性漆', icon: 'fa-solid fa-building', image: '', description: '三棵树弹性外墙漆，具有优异的弹性和耐候性，可覆盖细微裂纹，保护外墙美观。', specs: '品牌：三棵树 | 规格：25kg | 延伸率：≥200%', features: '弹性抗裂、超耐候、自洁防污', status: true },

    // ---- 地板与吊顶 (categoryId: 6) ----
    { id: 18, categoryId: 6, name: '实木复合地板', icon: 'fa-solid fa-border-all', image: '', description: '多层实木复合地板，稳定性好、不易变形，脚感舒适，适用于卧室、客厅。', specs: '规格：1210×165×15mm | 树种：橡木 | 耐磨转数：≥4000转', features: '稳定性好、脚感舒适、铺装便捷', status: true },
    { id: 19, categoryId: 6, name: 'PVC扣板吊顶', icon: 'fa-solid fa-grip', image: '', description: 'PVC塑料扣板，防水防潮、轻便易装，适用于厨房、卫生间、阳台吊顶装修。', specs: '规格：3000×200mm | 厚度：7mm | 花色：10色可选', features: '防水防潮、轻便耐用、经济实惠', status: true },
    { id: 20, categoryId: 6, name: '纸面石膏板', icon: 'fa-solid fa-square', image: '', description: '普通纸面石膏板，平整度高、裁切方便，用于室内隔墙及吊顶造型施工。', specs: '规格：2400×1200×9.5mm | 耐火等级：B1级', features: '平整度高、施工便捷、性价比高', status: true },

    // ---- 玻璃与门窗 (categoryId: 7) ----
    { id: 21, categoryId: 7, name: '浮法白玻 5mm', icon: 'fa-solid fa-window-maximize', image: '', description: '优质浮法白玻，透光率高、表面平整无波筋，用于门窗、幕墙、家具玻璃。', specs: '厚度：5mm | 透光率：≥89% | 规格：可定制裁切', features: '透光率高、平整度好、裁切精准', status: true },
    { id: 22, categoryId: 7, name: '甲级防盗门', icon: 'fa-solid fa-door-closed', image: '', description: '甲级防盗安全门，钢质门框+蜂窝填充，C级锁具，提供最高级别安全保障。', specs: '尺寸：2050×960mm | 防盗等级：甲级 | 锁具：C级', features: '甲级防护、静音开合、美观大气', status: true },
    { id: 23, categoryId: 7, name: '塑钢推拉窗', icon: 'fa-solid fa-window-restore', image: '', description: '海螺型材塑钢推拉窗，隔热隔音效果好，配中空钢化玻璃，适用住宅及办公。', specs: '型材：海螺60系列 | 玻璃：5+12A+5中空 | 开启方式：推拉', features: '隔热隔音、耐候防腐、推拉顺滑', status: true },

    // ---- 保温隔热 (categoryId: 8) ----
    { id: 24, categoryId: 8, name: 'XPS挤塑保温板', icon: 'fa-solid fa-temperature-low', image: '', description: 'XPS挤塑聚苯乙烯保温板，导热系数低、抗压强度高，用于屋面、墙面、地面保温。', specs: '厚度：20-100mm | 导热：≤0.030W/(m·K) | 抗压：≥200kPa', features: '导热系数低、高抗压、不吸水', status: true },
    { id: 25, categoryId: 8, name: '岩棉防火隔音板', icon: 'fa-solid fa-ear-listen', image: '', description: 'A级防火岩棉板，兼具保温和吸音降噪功能，适用于建筑外墙保温和室内隔墙。', specs: '密度：60-150kg/m³ | 防火等级：A级 | 厚度：50/75/100mm', features: 'A级防火、吸音降噪、憎水防潮', status: true },

    // ---- 水电与管材 (categoryId: 9) ----
    { id: 26, categoryId: 9, name: '联塑PPR冷热水管', icon: 'fa-solid ' + 'fa-faucet-drip', image: '', description: '联塑品牌PPR管材管件，采用进口原料，卫生无毒，耐高温耐压，管用50年。', specs: '品牌：联塑 | 规格：DN20-DN110 | 耐温：-10℃~95℃ | 耐压：2.5MPa', features: '卫生无毒、耐腐蚀、保温节能、管用50年', status: true },
    { id: 27, categoryId: 9, name: '铜芯电线电缆 BV2.5', icon: 'fa-solid fa-bolt', image: '', description: '国标铜芯聚氯乙烯绝缘电线，导电性好、绝缘可靠，广泛用于家庭和工程布线。', specs: '型号：BV | 规格：2.5mm² | 芯数：单芯 | 电压：450/750V', features: '纯铜导体、绝缘可靠、阻燃耐热', status: true },
    { id: 28, categoryId: 9, name: '公牛墙壁开关插座', icon: 'fa-solid fa-plug', image: '', description: '公牛品牌86型开关插座，安全耐用、手感好，适用于家庭及办公场所电路终端。', specs: '品牌：公牛 | 额定电流：10A/16A | 孔数：五孔/三孔 | 颜色：白色/金色', features: '安全阻燃、插拔顺畅、时尚美观', status: true },
    { id: 29, categoryId: 9, name: '铜芯截止阀 DN15', icon: 'fa-solid fa-valve-open', image: '', description: '全铜镀镍截止阀，密封性好、开关灵活，适用于家庭冷热水管路控制。', specs: '规格：DN15/DN20 | 材质：全铜 | 连接：螺纹 | 压力：1.6MPa', features: '全铜材质、密封可靠、经久耐用', status: true },

    // ---- 胶粘与五金 (categoryId: 10) ----
    { id: 30, categoryId: 10, name: '雨虹瓷砖胶C1型', icon: 'fa-solid fa-glue', image: '', description: '东方雨虹C1型瓷砖胶，粘结力强、薄贴省料，替代传统水泥砂浆贴砖。', specs: '品牌：雨虹 | 规格：20kg/袋 | 粘结强度：≥0.5MPa', features: '粘结力强、薄贴省料、施工方便', status: true },
    { id: 31, categoryId: 10, name: '中性玻璃胶', icon: 'fa-solid fa-droplet', image: '', description: '中性硅酮密封胶，无腐蚀性、弹性好，用于门窗框、踢脚线、台面收边密封。', specs: '规格：300ml/支 | 固化时间：24h | 颜色：透明/白色/黑色', features: '中性无腐蚀、弹性好、粘接力强', status: true },
    { id: 32, categoryId: 10, name: '不锈钢螺丝套装', icon: 'fa-solid fa-gear', image: '', description: '304不锈钢自攻螺丝套装，防锈耐腐蚀，含多种规格M3-M8，满足日常安装需求。', specs: '材质：304不锈钢 | 规格：M3-M8混合 | 数量：200颗/盒', features: '不锈钢防锈、规格齐全、坚固耐用', status: true },
    { id: 33, categoryId: 10, name: '九牧龙头花洒套装', icon: 'fa-solid fa-shower', image: '', description: '九牧品牌浴室龙头花洒套装，全铜主体、空气注入技术，节水又舒适。', specs: '品牌：九牧 | 材质：全铜 | 花洒：三档出水 | 安装：挂墙式', features: '全铜主体、空气增压、节水舒适', status: true },

    // ---- 工具与耗材 (categoryId: 11) ----
    { id: 34, categoryId: 11, name: '滚筒刷 9寸', icon: 'fa-solid fa-paintbrush', image: '', description: '9寸短毛滚筒刷，不掉毛、吸漆均匀，适用于乳胶漆大面积滚涂施工。', specs: '规格：9寸 | 毛长：5mm短毛 | 杆径：8mm通用', features: '不掉毛、出漆均匀、握感舒适', status: true },
    { id: 35, categoryId: 11, name: '美工刀片 18mm', icon: 'fa-solid fa-cutter', image: '', description: 'SK5高碳钢美工刀片，锋利耐用，适配18mm美工刀，一盒10片经济装。', specs: '规格：18mm | 材质：SK5高碳钢 | 数量：10片/盒', features: '锋利耐用、折断方便、通用适配', status: true },
    { id: 36, categoryId: 11, name: '耐碱网格布', icon: 'fa-solid fa-grip', image: '', description: '玻璃纤维耐碱网格布，增强墙体抗裂性能，用于内外墙保温及批灰防开裂。', specs: '规格：1m×50m卷 | 克重：160g/㎡ | 网孔：4×4mm', features: '耐碱抗腐、增强抗裂、施工方便', status: true },

    // ---- 功能辅料 (categoryId: 12) ----
    { id: 37, categoryId: 12, name: '墙角线 PVC', icon: 'fa-solid fa-grip-lines-vertical', image: '', description: 'PVC自粘墙角线，柔韧可弯曲，覆盖墙角缝隙、美化墙角转角，一贴即用。', specs: '规格：3cm×5m卷 | 材质：PVC软胶 | 颜色：白/黑/灰/木纹', features: '自粘免钉、柔韧可弯、即贴即用', status: true },
    { id: 38, categoryId: 12, name: '毛刷 4寸', icon: 'fa-solid fa-broom', image: '', description: '4寸猪鬃毛刷，不掉毛、弹性好，适用于涂料、油漆、胶水的手工涂刷。', specs: '规格：4寸 | 刷毛：猪鬃 | 手柄：实木', features: '猪鬃刷毛、弹性好、不掉毛', status: true },
    { id: 39, categoryId: 12, name: '界面剂/墙固', icon: 'fa-solid fa-wand-magic-sparkles', image: '', description: '墙面界面处理剂，封固基层、防止起砂空鼓，增强腻子与基层的粘结力。', specs: '规格：18kg/桶 | 颜色：黄色 | 理论用量：0.15kg/㎡', features: '封固基层、防起砂空鼓、增强粘结', status: true }
  ],

  // ==================== 企业信息 ====================
  enterpriseInfo: {
    intro:
      '恒源建材成立于2005年，是一家集研发、生产、销售于一体的综合性绿色建材高新技术企业。公司秉承"品质为本，诚信经营"的理念，致力于为客户提供优质的建材产品和专业的解决方案。经过近二十年发展，公司已建立5大生产基地，产品覆盖水泥、钢材、管材、保温材料、砖瓦、涂料等多个品类，服务客户超过5000家，市场覆盖全国36个主要城市。',
    mission: '为客户提供优质、环保、安全的建材产品，助力建筑行业可持续发展。',
    // 董事长寄语（用于关于页右侧大引用）
    quote: '爱无疆，行之，方使爱得以永续，生生不息。',
    chairman: { name: '张志远', title: '创始人 / 董事长' },
    stats: {
      projects: 2000,
      patents: 20,
      factories: 5,
      clients: 5000,
      carbonReduction: 120000,
      coverageCities: 36
    }
  },

  // ==================== 留言数据 ====================
  messages: [],

  // ==================== 新闻动态 ====================
  news: [
    {
      id: 1,
      title: '恒源建材荣获2025年度绿色建材创新企业奖',
      summary: '在中国建筑材料联合会主办的年度评选中，恒源建材凭借卓越的环保技术创新能力荣获"绿色建材创新企业"称号。',
      content: '近日，由中国建筑材料联合会主办的"2025年度绿色建材创新企业"评选结果揭晓，恒源建材凭借其在环保建材领域的持续创新投入和突出技术成果，从全国500余家参评企业中脱颖而出，荣获这一殊荣。评审专家对恒源建材在低碳水泥、生态透水砖等领域的技术突破给予了高度评价。',
      date: '2025-12-20',
      status: true
    },
    {
      id: 2,
      title: '公司第五大生产基地在成都正式投产',
      summary: '恒源建材位于成都的第五大生产基地正式投产，年产能达50万吨，进一步强化西南地区市场覆盖能力。',
      content: '经过18个月的建设筹备，恒源建材成都生产基地于近日正式投产。该基地占地面积15万平方米，引进国际先进的智能化生产线，主要生产绿色水泥、环保涂料及保温材料，设计年产能50万吨。该基地的投产将大幅缩短西南地区客户的供货周期，降低物流成本。',
      date: '2025-10-15',
      status: true
    },
    {
      id: 3,
      title: '恒源建材与南京工业大学签署产学研合作协议',
      summary: '双方将在新型环保建材研发、人才培养等领域展开深度合作，共建省级工程技术研究中心。',
      content: '恒源建材与南京工业大学在南京签署了为期五年的产学研战略合作协议。根据协议，双方将共建"绿色建筑材料工程技术研究中心"，聚焦低碳水泥、固废资源化利用、智能建材等前沿方向。同时，恒源建材将为南工大学生提供实习实践基地和奖学金计划。',
      date: '2025-07-08',
      status: true
    },
    {
      id: 4,
      title: '公司通过ISO 50001能源管理体系认证',
      summary: '继ISO 9001和ISO 14001之后，恒源建材再获ISO 50001认证，实现质量-环境-能源三大管理体系全覆盖。',
      content: '经过为期6个月的体系建设与试运行，恒源建材顺利通过ISO 50001:2018能源管理体系认证审核。这标志着公司在能源管理方面达到了国际先进水平，实现了质量管理、环境管理、能源管理三大体系的有机融合，为公司的绿色可持续发展提供了坚实的体系保障。',
      date: '2025-04-22',
      status: true
    }
  ],

  // ==================== 首页轮播图 ====================
  banners: [
    {
      id: 1,
      title: '绿色建材 · 品质筑家',
      subtitle: '集研发、生产、销售于一体的综合性绿色建材高新技术企业',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&h=600&fit=crop',
      gradientFrom: '#1f5a36',
      gradientTo: '#3d9a6a',
      icon: 'fa-solid fa-leaf',
      status: true
    },
    {
      id: 2,
      title: '五大生产基地 · 全国快速配送',
      subtitle: '48小时智慧供应链体系，覆盖36个主要城市',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=600&fit=crop',
      gradientFrom: '#1a3a5c',
      gradientTo: '#2c7a4d',
      icon: 'fa-solid fa-truck-fast',
      status: true
    },
    {
      id: 3,
      title: '20+技术专利 · 持续创新',
      subtitle: '省级研发中心，为客户提供前沿建材解决方案',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&h=600&fit=crop',
      gradientFrom: '#2c7a4d',
      gradientTo: '#67c23a',
      icon: 'fa-solid fa-flask',
      status: false
    }
  ],

  // ==================== 团队成员 ====================
  teamMembers: [
    { id: 1, name: '张志远', title: '创始人 / 董事长', desc: '建材行业30年经验，高级工程师，曾主持多项国家重点工程建设。', icon: 'fa-solid fa-user-tie', status: true },
    { id: 2, name: '李建国', title: '总经理', desc: 'MBA硕士，20年企业运营管理经验，推动公司完成数字化转型。', icon: 'fa-solid fa-user-tie', status: true },
    { id: 3, name: '王明辉', title: '技术总监', desc: '材料学博士，省级技术研发中心负责人，拥有12项个人技术专利。', icon: 'fa-solid fa-flask', status: true },
    { id: 4, name: '陈丽华', title: '市场总监', desc: '深耕建材市场营销15年，成功开拓华东、华南、西南三大区域市场。', icon: 'fa-solid fa-chart-line', status: true },
    { id: 5, name: '赵文博', title: '生产总监', desc: '注册安全工程师，推行精益生产管理，生产效率提升40%。', icon: 'fa-solid fa-industry', status: true },
    { id: 6, name: '刘思雨', title: '客户服务总监', desc: '10年客户关系管理经验，建立"7x24小时+终身技术支持"服务体系。', icon: 'fa-solid fa-headset', status: true }
  ],

  // ==================== 发展里程碑 ====================
  milestones: [
    { year: '2005', title: '扬帆起航', desc: '恒源建材在江苏南京正式成立，首条水泥生产线投产。' },
    { year: '2010', title: '规模扩张', desc: '设立第二生产基地，产品线拓展至钢材和管材领域，年营收突破2亿元。' },
    { year: '2014', title: '技术创新', desc: '成立企业技术中心，获得首项国家发明专利，被评为"江苏省高新技术企业"。' },
    { year: '2017', title: '全国布局', desc: '五大生产基地全面建成，销售网络覆盖全国36个主要城市，服务客户超3000家。' },
    { year: '2021', title: '绿色转型', desc: '全面启动"绿色建材2025"战略，通过ISO 14001环境管理体系认证，年碳减排达12万吨。' },
    { year: '2025', title: '行业领军', desc: '荣获"绿色建材创新企业"称号，与南京工业大学共建省级工程技术研究中心。' }
  ],

  // ==================== 资质认证 ====================
  certifications: [
    { id: 1, name: 'ISO 9001质量管理体系', icon: 'fa-solid fa-certificate', code: 'ISO9001-2024-0886', desc: '国际标准化组织质量管理体系认证，覆盖全部产品线。' },
    { id: 2, name: 'ISO 14001环境管理体系', icon: 'fa-solid fa-seedling', code: 'ISO14001-2024-0521', desc: '环境管理国际标准认证，践行绿色生产承诺。' },
    { id: 3, name: 'ISO 50001能源管理体系', icon: 'fa-solid fa-bolt', code: 'ISO50001-2025-0312', desc: '能源管理国际标准认证，实现节能降耗目标。' },
    { id: 4, name: '中国绿色建材产品认证', icon: 'fa-solid fa-shield-halved', code: 'GBMC-2025-A0189', desc: '国家市场监督管理总局认证，三星级绿色建材标识。' }
  ],

  // ==================== 合作伙伴 ====================
  partners: [
    { id: 1, name: '中国建筑集团', icon: 'fa-solid fa-building' },
    { id: 2, name: '万科地产', icon: 'fa-solid fa-building' },
    { id: 3, name: '绿地控股', icon: 'fa-solid fa-city' },
    { id: 4, name: '华润置地', icon: 'fa-solid fa-building' },
    { id: 5, name: '碧桂园集团', icon: 'fa-solid fa-city' },
    { id: 6, name: '中铁建设', icon: 'fa-solid fa-train-subway' }
  ],

  // ==================== 网站配置 ====================
  settings: {
    siteTitle: '恒源建材',
    slogan: '绿色建材·品质筑家',
    contactAddress: '江苏省南京市江宁区恒源大道88号恒源建材产业园',
    contactPhone: '13923630499',
    contactEmail: 'info@hengyuan-jc.com',
    workingHours: '周一至周五 8:30 - 17:30',
    // 加载页配置
    loadingTitle: '恒源建材',
    loadingSubtitle: 'HENGYUAN BUILDING MATERIALS',
    loadingTagline: '绿色建材 · 品质筑家',
    loadingIcon: 'fa-solid fa-industry',
    loadingBgColor1: '#0d2818',
    loadingBgColor2: '#2c7a4d'
  }
})

// 留言 ID 计数器
let messageIdCounter = 1

export function getNextMessageId() {
  return messageIdCounter++
}

// ==================== API 数据加载 ====================
// 优先从后端接口拉数据，失败则保留 mock 数据
import * as api from '@/api/index.js'

// 标记是否已启用 API 模式
let apiEnabled = false

export function isApiMode() {
  return apiEnabled
}

export async function loadFromApi() {
  try {
    // 并行加载所有前台数据
    const [products, categories, banners, news, enterprise, settings, team] =
      await Promise.all([
        api.getFrontProducts(),
        api.getFrontCategories(),
        api.getFrontBanners(),
        api.getFrontNews(),
        api.getFrontEnterpriseInfo(),
        api.getFrontSettings(),
        api.getFrontTeamMembers()
      ])

    // 更新 store（保留字段映射：后端的 status 是 Integer，前端的 status 是 boolean）
    if (products?.length) {
      store.products.splice(0, store.products.length)
      products.forEach(p => {
        store.products.push({
          ...p,
          categoryId: p.categoryId,
          status: p.status === 1 // 1→true, 0→false
        })
      })
    }
    if (categories?.length) {
      store.categories.splice(0, store.categories.length)
      categories.forEach(c => store.categories.push(c))
    }
    if (banners?.length) {
      store.banners.splice(0, store.banners.length)
      banners.forEach(b => store.banners.push({ ...b, status: b.status === 1 }))
    }
    if (news?.length) {
      store.news.splice(0, store.news.length)
      news.forEach(n => store.news.push({ ...n, status: n.status === 1 }))
    }
    if (enterprise) {
      enterprise.stats = {
        projects: enterprise.projects || 0,
        patents: enterprise.patents || 0,
        factories: enterprise.factories || 0,
        clients: enterprise.clients || 0,
        carbonReduction: enterprise.carbonReduction || 0,
        coverageCities: enterprise.coverageCities || 0
      }
      Object.assign(store.enterpriseInfo, enterprise)
    }
    if (settings) {
      Object.assign(store.settings, settings)
    }
    if (team?.length) {
      store.teamMembers.splice(0, store.teamMembers.length)
      team.forEach(m => store.teamMembers.push({
        ...m,
        desc: m.description,
        status: m.status === 1
      }))
    }

    apiEnabled = true
    console.log('API 数据加载成功')
  } catch (e) {
    console.warn('API 连接失败，使用本地 mock 数据:', e.message)
  }
}

export async function loadAdminData() {
  try {
    const [products, categories, banners, news, messages, team, enterprise, settings] =
      await Promise.all([
        api.getProducts(),
        api.getCategories(),
        api.getBanners(),
        api.getNews(),
        api.getMessages(),
        api.getTeamMembers(),
        api.getEnterpriseInfo(),
        api.getSettings()
      ])

    if (products?.length) {
      store.products.splice(0, store.products.length)
      products.forEach(p => store.products.push({ ...p, status: p.status === 1 }))
    }
    if (categories?.length) {
      store.categories.splice(0, store.categories.length)
      categories.forEach(c => store.categories.push(c))
    }
    if (banners?.length) {
      store.banners.splice(0, store.banners.length)
      banners.forEach(b => store.banners.push({ ...b, status: b.status === 1 }))
    }
    if (news?.length) {
      store.news.splice(0, store.news.length)
      news.forEach(n => store.news.push({ ...n, status: n.status === 1 }))
    }
    if (messages?.length) {
      store.messages.splice(0, store.messages.length)
      messages.forEach(m => store.messages.push({ ...m, read: m.readed === 1 }))
    }
    if (team?.length) {
      store.teamMembers.splice(0, store.teamMembers.length)
      team.forEach(m => store.teamMembers.push({ ...m, desc: m.description, status: m.status === 1 }))
    }
    if (enterprise) {
      enterprise.stats = {
        projects: enterprise.projects || 0,
        patents: enterprise.patents || 0,
        factories: enterprise.factories || 0,
        clients: enterprise.clients || 0,
        carbonReduction: enterprise.carbonReduction || 0,
        coverageCities: enterprise.coverageCities || 0
      }
      Object.assign(store.enterpriseInfo, enterprise)
    }
    if (settings) Object.assign(store.settings, settings)

    apiEnabled = true
    console.log('Admin API 数据加载成功')
  } catch (e) {
    console.warn('Admin API 连接失败，使用本地数据:', e.message)
  }
}

// 导出 API 函数供组件直接调用（用于提交/保存操作）
export { api }
