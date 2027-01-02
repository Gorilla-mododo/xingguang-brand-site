/* ==========================================================================
   猩光闪闪 / 刘骏（Paul Liu）个人品牌总站 — 数据配置文件
   内容口径：2026-11-29 由 Muse 按 Paul 确认的真实信息修订
   （作品、业务、联系方式均以此版为准；后续更新只改本文件即可）。
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    brandName: "猩光闪闪",
    brandEn: "XINGGUANG STUDIO",
    ownerCn: "刘骏",
    ownerEn: "Paul Liu",
    startYear: 2002,
    tagline: "动画编剧 / 导演 · AIGC 创作者 · 独立游戏制作人",
    heroTitleLine1: "二十年叙事积淀",
    heroTitleLine2: "在游戏、影像与 AIGC 之间点亮猩光",
    heroDesc:
      "2002 年入行，深耕动画编剧与导演领域 20 余年。现以「无锡猩光闪闪信息科技有限公司」为运营主体，统筹独立游戏厂牌「猩光游戏」、影视/动画与 AIGC 视听创作，以及面向发行商与内容方的剧本医生 / IP 顾问服务。",
    company: {
      name: "无锡猩光闪闪信息科技有限公司",
      legalRep: "刘骏",
      invoiceNote: "支持对公签约 · 可开具增值税发票",
      location: "中国 · 无锡 / 面向全国及海外远程协作",
    },
    contact: {
      phone: "", // Paul 2026-11-29 要求：网站不公开手机号，联系走邮箱 / 微信 / 询盘表单
      email: "15304767@qq.com",
      wechatId: "mododo163",
      wechatNote: "添加时请备注「合作方向 + 机构/称呼」",
    },
    portfolioLinks: [
      { label: "新片场 · 影视作品集", platform: "新片场", url: "https://www.xinpianchang.com/u16124584", badge: "VIDEO" },
      { label: "YouTube · AI Gorilla's Virtual Theater", platform: "YouTube", url: "https://www.youtube.com/@windletter9527", badge: "VIDEO" },
      { label: "Bilibili · 猩光游戏品牌宣传片《按下开始》", platform: "Bilibili", url: "https://www.bilibili.com/video/BV1iuyMz5EhA/", badge: "VIDEO" },
      { label: "Steam · 《装甲奇兵》商店页", platform: "Steam", url: "https://store.steampowered.com/app/5472470/", badge: "GAME" },
      { label: "itch.io · 《装甲奇兵》", platform: "itch.io", url: "https://xingguanggames.itch.io/armored-raiders", badge: "GAME" },
      { label: "Gumroad · 《装甲奇兵》", platform: "Gumroad", url: "https://xingguanggames.gumroad.com/l/prpuni", badge: "GAME" },
      { label: "TapTap · 《勇者与史莱姆》", platform: "TapTap", url: "https://www.taptap.cn/app/1103725", badge: "MOBILE" },
    ],
  },

  /* ------------------------------------------------------------------------
     动画作品集（B 站专区）：点击进入 watch.html 放映页选集播放
     episodes 的 bvid 从 B 站视频链接里取（BV 号）
     ------------------------------------------------------------------------ */
  animations: [
    {
      id: "anime-war-of-the-galaxy",
      title: "《星河之战》WAR OF THE GALAXY",
      category: "原创 AI 动画短片",
      role: "导演",
      year: "2027",
      poster: "assets/posters/yt-warofgalaxy.jpg",
      summary:
        "8 分钟 3D 科幻短片。面包师林麦被一则高薪广告招去矿星「清理害虫」，到了才发现所谓的害虫是铺天盖地的虫群；他和矿工老铁一起，在虫潮里杀出一条生路。",
      episodes: [
        { title: "正片", yt: "y3jMJZEnq2c", duration: "08:02" },
      ],
    },
    {
      id: "anime-lone-avenger",
      title: "《复仇者没有联盟》THE LONE AVENGER",
      category: "原创 AI 动画短片",
      role: "导演",
      year: "2026",
      poster: "assets/posters/yt-loneavenger.jpg",
      summary:
        "9 分钟赛博武士复仇短片。战国雪夜，白鹭家最后的武士苍真被夺去右臂与家传苍瞳玉，醒来已在 2077 年的霓虹地下城——接上军用义肢、把剑术练进齿轮与液压，再提着高频刃穿回过去，登上天守阁复仇。全程由 Higgsfield Anime Studio 制作。",
      episodes: [
        { title: "正片", yt: "dvZB4pvdYzg", duration: "09:57" },
      ],
    },
    {
      id: "anime-cat-guardian",
      title: "《猫是人类的守护神》",
      category: "原创 AI 动画短片",
      role: "导演",
      year: "2026",
      poster: "assets/posters/bili-catguardian.jpg",
      summary:
        "8 分钟 AI 动画短片。她以为一直是自己在照顾猫，其实猫才是那个默默守护她的人。参加可灵 Kling 4.5 Preview 动画创作大赛。",
      episodes: [
        { title: "正片", bvid: "BV1EsUpzNEbB", duration: "08:41" },
      ],
    },
    {
      id: "anime-xiangliu",
      title: "《相柳九梦》",
      category: "原创奇幻动作动画",
      role: "导演",
      year: "2026",
      poster: "assets/posters/yt-xiangliu.jpg",
      summary:
        "原创奇幻动作动画，取材上古神话九头蛇相柳：九头各做一梦，猎人须先入梦破梦，才能斩下那颗头。第一梦《焚金》：陈野在京都金阁寺被白脸怪物追猎，与数千年前的猎人隔空联手。原创主题歌《一声入水》。九梦系列，陆续更新。",
      episodes: [
        { title: "第一梦《焚金》", yt: "UuwSCdQ1ky8", duration: "05:57" },
      ],
    },
    {
      id: "anime-shadowcat",
      title: "《影子猫》动画",
      category: "原创漫画 IP · 动画剧集",
      role: "原创作者",
      year: "2026",
      poster: "assets/posters/bili-shadowcat.jpg",
      summary:
        "原创漫画 IP《影子猫》（累计点击 20 亿+）动画版。那吉背着午饭出村，一路上麻烦不断。为爱发电制作中，做完一集发一集。（版权已售出，本站仅作作者履历展示。）",
      episodes: [
        { title: "第 1 集《那吉出村》", bvid: "BV1kcU5zUEvK", duration: "13:13" },
        { title: "第 2 集《小岛和仙人》", bvid: "BV13MSGzFEf6", duration: "12:53" },
        { title: "第 3 集《初到船村》", bvid: "BV1YqmNzuEzN", duration: "12:59" },
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     业务一：独立游戏厂牌「猩光游戏」
     platforms 支持: "steam" | "taptap" | "wechat"
     ------------------------------------------------------------------------ */
  games: [
    {
      id: "game-00",
      title: "猩光游戏 · 品牌宣传片《按下开始》",
      subtitle: "XINGGUANG GAMES SHOWREEL — PRESS START",
      genre: "厂牌作品集锦",
      status: "2026 品牌宣传片 · 3 分钟实机集锦",
      year: "2026",
      accent: "linear-gradient(135deg, #0b1020 0%, #27356e 52%, #f5a623 100%)",
      coverTag: "SHOWREEL",
      pitch:
        "3 分钟一口气看完猩光游戏全部作品：互动影游《唐人街第一红棍》、俯视角装甲射击《装甲奇兵》、仙侠当铺经营《玄天宝阁》，以及微信小游戏《小机器人送外卖》《勇者与史莱姆》。全实机画面集锦，点开直接播放。",
      highlights: ["五款作品集锦", "全实机画面", "Steam / 微信小游戏"],
      platforms: ["steam"],
      links: {},
      trailerType: "iframe", // 品牌宣传片（YouTube 版，Paul 2026-12-13 发布）
      trailerUrl: "https://www.youtube.com/embed/dWD2pUj9t5g",
      trailerLabel: "品牌宣传片 03:00",
    },
    {
      id: "game-01",
      title: "唐人街第一红棍",
      subtitle: "FIRST ENFORCER OF CHINATOWN",
      genre: "FMV 互动影游 / 电影级互动叙事",
      status: "制作中 · 2027 年一季度交付 · 寻发行合作",
      year: "2027",
      accent: "linear-gradient(135deg, #140b06 0%, #4a1f0e 52%, #f5a623 100%)",
      coverTag: "STEAM / 互动视频平台",
      pitch:
        "1930 年代旧金山唐人街，电影级写实 FMV 互动影游。双主角（阿龙 / 梅）双命运线交错推进，限时抉择、近身搏杀 QTE 与地盘博弈共同决定人物生死与唐人街格局。序章试玩 Demo 收尾中，全本 14 章已在引擎中搭建。",
      highlights: ["100+ 分支节点", "9 个结局", "单周目 9–12 小时"],
      platforms: ["steam"],
      links: {
        steam: "https://store.steampowered.com/app/5764340/", // 主游戏商店页（Paul 2026-12-16 建页）
        steamDemo: "https://store.steampowered.com/app/5764510/", // Demo 商店页（Paul 2026-12-16 建页）
      },
      trailerType: "iframe", // 红棍预告（YouTube 版，Paul 2026-12-03 指定替换原 Drive 链接）
      trailerUrl: "https://www.youtube.com/embed/wTFOFZMy1OU",
      trailerLabel: "预告片 01:00",
      poster: "assets/posters/honggun.jpg",
    },
    {
      id: "game-02",
      title: "装甲奇兵",
      subtitle: "ARMORED RAIDERS",
      genre: "俯视角装甲射击",
      status: "2027 年 1 月 7 日发售 · Steam / TapTap",
      year: "2027",
      accent: "linear-gradient(135deg, #0a1410 0%, #1d4033 52%, #d8b25a 100%)",
      coverTag: "PC / STEAM",
      pitch:
        "驾驶装甲战车突入敌阵的俯视角硬派射击。九大关卡完整战役，武器改装与编队协同构筑战场节奏，¥18 / $4.99 买断制。",
      highlights: ["九大关卡全战役", "装甲改装与编队协同", "买断制 ¥18 / $4.99"],
      platforms: ["steam"],
      links: {
        steam: "https://store.steampowered.com/app/5472470/",
      },
      qrImage: "assets/qr-steam-armored.png",
      qrLabel: "扫码打开 Steam 商店页",
      poster: "assets/posters/steam-armored.jpg",
      trailerType: "hls", // Steam 商店宣传片（Akamai HLS 流，经 hls.js 播放）
      trailerUrl: "https://video.akamai.steamstatic.com/store_trailers/5472470/379774034/114cf1c2c7d023cc346b9131437f6ae2e24181b6/1792633057/hls_264_master.m3u8",
      trailerLabel: "Steam 宣传片",
    },
    {
      id: "game-03",
      title: "玄天宝阁",
      subtitle: "CELESTIAL PAWNSHOP",
      genre: "仙侠当铺经营模拟",
      status: "2027 年 2 月 24 日 Steam 抢先体验",
      year: "2027",
      accent: "linear-gradient(135deg, #101426 0%, #2c3a6e 52%, #7fd4ff 100%)",
      coverTag: "PC / STEAM EA",
      pitch:
        "在仙侠世界开一间当铺：收货、鉴宝、典当、赎回，在修士与凡人的欲望之间经营生意与人脉，宝阁的命运由每一笔交易改写。",
      highlights: ["鉴宝经营玩法", "仙侠市井群像", "多线人物因果"],
      platforms: ["steam"],
      links: {
        steam: "https://store.steampowered.com/app/5496900/",
      },
      qrImage: "assets/qr-steam-pawnshop.png",
      qrLabel: "扫码打开 Steam 商店页",
      poster: "assets/posters/steam-pawnshop.jpg",
      trailerType: "hls", // Steam 商店宣传片（Akamai HLS 流，经 hls.js 播放）
      trailerUrl: "https://video.akamai.steamstatic.com/store_trailers/5496900/502305303/133c4daa0c3b9b3d6c87ef2873ad731a8b60eaea/1792937323/hls_264_master.m3u8",
      trailerLabel: "Steam 宣传片",
    },
    {
      id: "game-04",
      title: "小机器人送外卖",
      subtitle: "DELIVERY BOT",
      genre: "休闲小游戏",
      status: "微信小游戏已上线 · 即点即玩",
      year: "2026",
      accent: "linear-gradient(135deg, #062520 0%, #0d6e5b 50%, #00f0ff 100%)",
      coverTag: "WECHAT MINIGAME",
      poster: "assets/posters/delivery-bot.jpg",
      pitch:
        "操控小机器人穿行城市街巷，把外卖准时送到每一位顾客手中。轻量、爽快、碎片时间随时来一单。",
      highlights: ["即点即玩零门槛", "碎片时间友好", "微信搜索直达"],
      platforms: ["wechat"],
      links: {
        wechatName: "小机器人送外卖",
        wechatTip: "打开微信 → 搜索小游戏「小机器人送外卖」即可直接开玩",
        qrImage: "assets/minicode-delivery-bot.jpg", // 官方小程序码（Paul 2026-11-29 提供）
      },
    },
    {
      id: "game-05",
      title: "勇者与史莱姆",
      subtitle: "HERO & THE SLIMES",
      genre: "轻量冒险 RPG",
      status: "微信小游戏已上线 · 即点即玩",
      year: "2026",
      accent: "linear-gradient(135deg, #1b0b33 0%, #581c87 52%, #ff2a85 100%)",
      coverTag: "WECHAT / TAPTAP",
      poster: "assets/posters/slimes.jpg",
      pitch:
        "勇者与史莱姆的轻快冒险：单人轻量 RPG，海外网页版《Hero & the Slimes》同步推进中。",
      highlights: ["单人轻量 RPG", "微信 / TapTap 双端", "海外网页版同步推进"],
      platforms: ["wechat", "taptap"],
      links: {
        wechatName: "勇者与史莱姆",
        wechatTip: "打开微信 → 搜索小游戏「勇者与史莱姆」或扫下方小程序码即可直接开玩",
        taptap: "https://www.taptap.cn/app/1103725",
        qrImage: "assets/minicode-slimes.png", // 官方小程序码（Paul 2026-11-29 提供）
      },
      qrImage: "assets/qr-taptap-slimes.png",
      qrLabel: "扫码打开 TapTap 页面",
    },
  ],

  /* ------------------------------------------------------------------------
     业务二：影视 / 动画 / AIGC 作品
     videoType 支持:
       - "demo"   : 使用内置的影院级 Canvas 实时演示预告片（替换真实片源前的占位预览）
       - "mp4"    : 直链 MP4 视频（填写 videoUrl）
       - "iframe" : B站 / 腾讯 / YouTube 等嵌入链接（填写 videoUrl）
     ------------------------------------------------------------------------ */
  films: [
    {
      id: "film-00",
      title: "新春贺岁短片",
      category: "AIGC 短片 · 新春贺岁",
      role: "导演",
      year: "新春贺岁",
      duration: "短片",
      featured: true,
      accent: "linear-gradient(135deg, #26060a 0%, #7a1420 52%, #ffb84d 100%)",
      summary:
        "刘骏制作的 AIGC 新春贺岁短片，发布于 YouTube 频道「AI Gorilla's Virtual Theater」，点开即可在本站直接播放。",
      tags: ["AIGC 短片", "新春贺岁", "YouTube 已发布"],
      videoType: "iframe",
      videoUrl: "https://www.youtube.com/embed/TTGBnDUEGZ0", // 新春贺岁短片（Paul 2026-11-29 指定，替换无片源的玉见梁辰鱼2卡片）
      poster: "assets/posters/yt-spring.jpg",
    },
    {
      id: "film-01b",
      title: "《大中华美食记》",
      category: "红果自制漫剧 · 美食题材",
      role: "独立制作",
      year: "已上线",
      duration: "红果平台",
      featured: false,
      accent: "linear-gradient(135deg, #1c0d02 0%, #6e3410 55%, #ffb84d 100%)",
      summary:
        "红果平台自制漫剧，美食题材。由刘骏一人独立完成编剧与制作全流程，现已在红果上线。",
      tags: ["红果自制漫剧", "独立制作", "已上线"],
      videoType: "iframe",
      videoUrl: "https://www.youtube.com/embed/qbhejAM57I8", // 《大中华美食记第10集》YouTube 版（Paul 2026-11-29 指定）
      poster: "assets/posters/yt-food.jpg",
    },
    {
      id: "film-01c",
      title: "《无间修者》",
      category: "红果自制漫剧 · 修仙题材",
      role: "独立制作",
      year: "已上线",
      duration: "红果平台",
      featured: false,
      accent: "linear-gradient(135deg, #0a0f1e 0%, #274156 55%, #8ad0ff 100%)",
      summary:
        "红果平台自制漫剧，修仙题材。由刘骏一人独立完成编剧与制作全流程，现已在红果上线。",
      tags: ["红果自制漫剧", "独立制作", "已上线"],
      videoType: "iframe",
      videoUrl: "https://www.youtube.com/embed/J-absJt8rAE", // 《无间修者第1集》YouTube 版（Paul 2026-11-29 指定）
      poster: "assets/posters/yt-wujian.jpg",
    },
    {
      id: "film-02",
      title: "院线与长篇动画代表作",
      category: "院线动画电影 / 长篇动画系列",
      role: "主笔编剧 / 策划",
      year: "代表作",
      duration: "长篇",
      featured: false,
      accent: "linear-gradient(135deg, #1f1024 0%, #7a1c4b 55%, #ff6b4a 100%)",
      summary:
        "院线动画电影《潜艇总动员之时光宝盒》（主笔编剧/策划，票房约 3500 万元）；三丽鸥动画剧集（编剧）。长篇叙事结构与商业节奏的成熟把控，是咨询业务的方法论来源。",
      tags: ["院线票房约 3500 万", "三丽鸥 / 阿里巴巴", "主笔编剧 / 策划"],
      videoType: "iframe",
      videoUrl: "https://player.bilibili.com/player.html?bvid=BV1xK4y1H7Gr&page=1", // 《潜艇总动员之时光宝盒》终极预告 B站嵌入（Paul 2026-11-29 提供）
      poster: "assets/posters/bili-submarine.jpg",
    },
    {
      id: "film-02b",
      title: "《我是缤果》",
      category: "动画剧集",
      role: "编剧和导演",
      year: "动画剧集",
      duration: "前 10 集",
      featured: false,
      accent: "linear-gradient(135deg, #241203 0%, #8a4b12 52%, #ffd23e 100%)",
      summary:
        "动画剧集《我是缤果》，刘骏担任编剧和导演。点开可在本站直接播放 B站版前 10 集。",
      tags: ["动画剧集", "编剧和导演", "B站可看"],
      videoType: "iframe",
      videoUrl: "https://player.bilibili.com/player.html?bvid=BV1Qx411C7CX&page=1", // 《我是缤果》前10集 B站嵌入（Paul 2026-11-29 提供）
      poster: "assets/posters/bili-bingo.jpg",
    },
    {
      id: "film-03",
      title: "《影子猫》动画专栏",
      category: "原创漫画 IP · 动画专栏",
      role: "原创作者",
      year: "漫画 IP",
      duration: "第 1 集已上线 · 连载中",
      featured: false,
      accent: "linear-gradient(135deg, #061c24 0%, #0f4c5c 52%, #00ffad 100%)",
      summary:
        "原创漫画 IP，累计点击 20 亿+。《影子猫》动画第 1 集《那吉出村》已上线（YouTube / B站同步），为爱发电，努力周更，点开可在本站直接播放正片；3 分钟动画短片《影子猫 动画化》亦已发布。（版权已售出，本站仅作作者履历展示。）",
      tags: ["原创 IP", "20 亿+ 点击", "第 1 集已上线"],
      videoType: "iframe",
      videoUrl: "https://www.youtube.com/embed/ZmjDDy5BMt0", // 《影子猫》动画第 1 集《那吉出村》YouTube 正片（2026-12-19 上线）
      links: {
        bilibili: "https://www.bilibili.com/video/BV1kcU5zUEvK/", // 《影子猫》第 1 集 B 站版（Paul 2026-12-19 发布，2026-12-20 提供链接）
      },
      poster: "assets/posters/bili-shadowcat.jpg",
    },
    {
      id: "film-05",
      title: "YouTube 频道「AI Gorilla's Virtual Theater」",
      category: "自媒体频道 · AI 短视频",
      role: "主理人",
      year: "持续更新",
      duration: "订阅已超 5 万",
      featured: false,
      accent: "linear-gradient(135deg, #160f04 0%, #5a3a08 55%, #f5a623 100%)",
      summary:
        "以 AI 小猫短视频与 AI 动画为主要内容的 YouTube 频道，订阅已超 5 万，是猩光闪闪 AIGC 短视频产能与海外受众运营的持续试验场。频道链接见页脚外链矩阵。",
      tags: ["AI 小猫短视频", "AI 动画", "海外受众运营"],
      videoType: "iframe",
      videoUrl: "https://www.youtube.com/embed/c45-6xVOSXI", // YouTube 频道展示片（Paul 2026-12-03 指定）
      poster: "assets/posters/yt-channel.jpg",
    },
  ],

  /* ------------------------------------------------------------------------
     业务三：编剧与 IP 咨询服务
     ------------------------------------------------------------------------ */
  services: [
    {
      code: "01 · SCRIPT DOCTOR",
      title: "剧本医生",
      badge: "高频热门",
      desc: "针对结构松散、人物扁平、节奏拖沓或商业钩子不足的动画 / 影视 / 游戏剧本，给出可落地的诊断与修改路径，先看问题再谈改法。",
      suitableFor: "动画电影、番剧、微短剧、叙事类游戏的编剧与制片团队",
      deliverables: [
        "全剧结构与情绪曲线诊断报告",
        "人物弧光与核心冲突调整建议",
        "关键场次精修示范 + 线上复盘沟通",
      ],
      cycle: "3 个工作日起（按体量评估）",
      inquiryType: "剧本医生",
    },
    {
      code: "02 · IP CONSULTING",
      title: "IP 顾问",
      badge: "深度定制",
      desc: "原创 IP 孵化与既有 IP 改编开发的路径顾问：世界观与人物体系搭建、跨媒介（动画 / 游戏 / 衍生）延展规划与立项叙事把关。",
      suitableFor: "内容平台、IP 孵化方、游戏与影视立项团队",
      deliverables: [
        "IP 定位与世界观框架建议",
        "主角团人设与关系结构梳理",
        "开发路径与阶段里程碑规划",
      ],
      cycle: "按项目阶段评估",
      inquiryType: "IP 顾问",
    },
    {
      code: "03 · AIGC FEASIBILITY",
      title: "AI 可制作性评估",
      badge: "前沿赋能",
      desc: "在立项阶段先回答一个问题：这个剧本/项目用 AIGC 管线到底能不能做、做成什么样、成本与风险在哪。避免开工后才发现镜头不可生成。",
      suitableFor: "拟采用 AIGC 制作的微短剧、动画与影游项目方",
      deliverables: [
        "逐场可制作性分级（可做 / 需改 / 不可做）",
        "高风险镜头替代方案建议",
        "管线与工具选型建议",
      ],
      cycle: "3 个工作日起（按体量评估）",
      inquiryType: "AI 可制作性评估",
    },
    {
      code: "04 · COMPLIANCE PRE-CHECK",
      title: "合规预审",
      badge: "立项必备",
      desc: "微短剧与互动影游的内容合规风险预检：题材红线、备案路径与平台审核口径，在送审之前先把雷排掉。",
      suitableFor: "微短剧出品方、互动影游开发与发行团队",
      deliverables: [
        "题材与内容风险点清单",
        "备案路径与材料建议",
        "高风险情节修改方向",
      ],
      cycle: "2 个工作日起（按体量评估）",
      inquiryType: "合规预审",
    },
    {
      code: "05 · MONTHLY ADVISOR",
      title: "月度顾问",
      badge: "长期陪跑",
      desc: "项目周期内的持续顾问：关键节点审稿、版本评审与方向把关，适合正在开发中、需要一双资深眼睛长期在场的团队。",
      suitableFor: "长周期开发中的动画、游戏与短剧项目组",
      deliverables: [
        "关键节点版本评审与书面意见",
        "剧本 / 分镜阶段性把关",
        "线上会议随叫随议（约定频次）",
      ],
      cycle: "按月合作",
      inquiryType: "月度顾问",
    },
    {
      code: "06 · AIGC PRODUCTION",
      title: "AIGC 内容承制",
      badge: "成例可查",
      desc: "AI 微短剧、AI 动画短片与互动影游的定制开发与承制：以电影工业流程组织 AIGC 生产，从剧本、分镜、生成到成片交付。以《玉见梁辰鱼2之昆剧起源》《唐人街第一红棍》为成例。",
      suitableFor: "平台方、品牌方与内容出品方",
      deliverables: [
        "剧本与分镜脚本",
        "角色 / 场景一致性视觉管线",
        "成片交付与平台送审配合",
      ],
      cycle: "按项目体量定制",
      inquiryType: "AIGC 内容承制",
    },
  ],

  /* ------------------------------------------------------------------------
     20 年从业履历时间轴
     ------------------------------------------------------------------------ */
  milestones: [
    {
      period: "2002",
      title: "入行动画行业",
      desc: "2002 年正式投身动画行业，从编剧与导演基本功做起，深度参与多部电视动画与原创项目的编剧、分镜及导演工作，建立完整的视听叙事与工业化制片体系。",
    },
    {
      period: "创业期",
      title: "创办 ACG 工作室，后被飞鱼科技收购",
      desc: "创办 ACG 动画工作室并主导其内容开发，工作室后被飞鱼科技收购，完成从创作者到创业者的第一次完整闭环。",
    },
    {
      period: "代表作",
      title: "《影子猫》20 亿点击 · 院线动画主笔",
      desc: "原创漫画 IP《影子猫》累计点击 20 亿+；担任院线动画电影《潜艇总动员之时光宝盒》主笔编剧/策划（票房约 3500 万元），并为三丽鸥动画剧集担任编剧与《我是缤果》动画剧集担任编剧和导演。",
    },
    {
      period: "2026 — NOW",
      title: "AI 微短剧播出 · 独立创作三线并行",
      desc: "执导的 12 集 AI 仿真人微短剧《玉见梁辰鱼2之昆剧起源》于 2026 年在红果、江苏卫视及各大平台播出。现以无锡猩光闪闪信息科技有限公司为运营主体，独立游戏（猩光游戏）、AIGC 影像与剧本/IP 咨询三线并行，YouTube 频道订阅已超 5 万。",
    },
  ],
};
