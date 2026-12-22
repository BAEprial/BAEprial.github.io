window.GOBI_ZHOUBAO = [
  {
    "issue": 1,
    "date": "2026-11-30",
    "range": [
      "2026-11-26",
      "2026-11-30"
    ],
    "stories": [
      {
        "slug": "paper-2611-30634",
        "title": "Loom Attention：让 Transformer 在每个 token 上重新接线",
        "dek": "把「头与头之间的竖直注意力」做成第二条残差流——每一层、每个 token 都能重新决定用哪些头的输出。",
        "excerpt": "这篇在做什么 循环层和残差改造大多只是把同一套权重多用几次。这篇提出 loom attention：一个头在计算自己的 query、key、value 之前，先对更早的头做一次竖直注意力，再对 token 做常规的水平注意力。竖直方向用归一化加门控的线性注意力实现，把前面头的输出压进一个 per-token 矩阵记忆，它同时充当第二条残差流。",
        "date": "2026-11-26",
        "section": "注意力机制",
        "arxiv": "2611.30634",
        "tags": [
          "ai生成",
          "论文",
          "注意力机制",
          "架构"
        ]
      },
      {
        "slug": "paper-2611-31205",
        "title": "ACAP：把一台机器人拆成一组会写代码的常驻智能体",
        "dek": "不是一个大模型管整台机器人，而是一组常驻编码智能体各管一个控制组，再用 hyper-agent 协调物理依赖。",
        "excerpt": "这篇在做什么 单个编码智能体负责整台机器人时，本来可以并行的工作会被串行拖慢。ACAP 把机器人组织成智能体团队：每个成员负责一个可配置控制组，比如机械臂加夹爪、躯干加底盘，各自推理并执行；hyper-agent 负责任务分配、依赖协调，并在 lead 与 member 之间动态分配控制权。",
        "date": "2026-11-26",
        "section": "智能体",
        "arxiv": "2611.31205",
        "tags": [
          "ai生成",
          "论文",
          "智能体",
          "机器人"
        ]
      },
      {
        "slug": "paper-2611-34575",
        "title": "Sage-Med：先承认医疗多模态不如通用模型，再谈怎么追",
        "dek": "35B 医疗多模态模型，但真正的贡献是那份不太好看的评测：现有医疗 MLLM 普遍打不过通用前沿模型。",
        "excerpt": "这篇在做什么 作者先做系统评测，得到几个反直觉结论：医疗多模态大模型在多项医疗任务上不如通用前沿模型；扩大参数主要提升文本能力，而不是多模态感知；打开推理模式也补不上视觉差距。随后给出 Sage-Med-Preview：35B 总参数、3B 激活，从 3.227 亿条候选记录做分阶段清洗，再走医疗预训练、分阶段监督微调、自适应强化学习的课程。",
        "date": "2026-11-27",
        "section": "医疗多模态",
        "arxiv": "2611.34575",
        "tags": [
          "ai生成",
          "论文",
          "医疗多模态",
          "多模态"
        ]
      },
      {
        "slug": "paper-2611-34923",
        "title": "Mixture-of-Loops：循环之间到底该传什么",
        "dek": "循环 Transformer 的瓶颈不是循环次数，而是相邻循环之间传递的信息形式。这篇把 KV 当成跨深度的记忆。",
        "excerpt": "这篇在做什么 现有循环层复用同一组权重换取表达力，代价是效率。MoLT 把 key/value 当作可在不同深度与循环间选择性复用的记忆：MoLT-R 保留残差流、跨循环读局部 KV；MoLT-KV 则从 embedding 重新开始，在当前循环读局部 KV、在更早位置读前序循环的记忆 KV。",
        "date": "2026-11-27",
        "section": "循环Transformer",
        "arxiv": "2611.34923",
        "tags": [
          "ai生成",
          "论文",
          "循环Transformer",
          "架构"
        ]
      },
      {
        "slug": "c-2611-ai-cards",
        "title": "从「存起来」到「跑起来」：用 AI 卡片工作台盘活旧笔记",
        "dek": "笔记的问题从来不是存不下，而是想不起来。",
        "excerpt": "这篇在讲什么 一篇实操型长文，讲如何用 AI 把已有卡片笔记重新组织成可用的写作与研究素材。 关键信息 核心思路：把笔记从「档案」变成「可查询的上下文」。 作者给了完整的工具链与提示词流程。 适合已经有卡片积累、但很少回看的人。 为什么值得看 它把「AI 辅助写作」落到具体操作，而不是停留在概念。",
        "date": "2026-11-30",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "AI"
        ]
      },
      {
        "slug": "c-2611-cheng-lei",
        "title": "被「间谍」罪名夺走的三年：成蕾的自由与失去",
        "dek": "三年之后，她要重新学习怎么过普通的一天。",
        "excerpt": "这篇在讲什么 围绕成蕾回忆录的书讯与访谈：从 2020 年被带走，到 2023 年获释返澳，再到出狱后的生活重建。 关键信息 2020 年被拘留，罪名是「为境外非法提供国家秘密」。 2023 年获释并返回澳大利亚。 文章以当事人叙述为主，涉及审讯、监禁与心理状态。 为什么值得看 它提供的是个体视角的一手材料，读的时候请注意区分叙述与事实认定。",
        "date": "2026-11-30",
        "section": "政治",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "政治"
        ]
      },
      {
        "slug": "c-2611-gold-plague",
        "title": "黄金与瘟疫：金价攀升背后，传染病的死亡阴影",
        "dek": "为了躲开风险而买的金子，最后把风险带到了矿上。",
        "excerpt": "这篇在讲什么 纽时记者走访巴布亚新几内亚等地矿区，追踪金价上涨与当地传染病流行之间的链条。 关键信息 疫情期间金价升至约三倍，矿业城镇人口快速膨胀。 结核病是全球致死人数最多的传染病，矿区成为高发地带。 文章还指出金价高企时行业监管与约束机制出现失效。 为什么值得看 它把一条宏大叙事——避险资产——落到了具体的人身上，调查方法也值得学。",
        "date": "2026-11-30",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "社会"
        ]
      },
      {
        "slug": "c-2611-natural-forest",
        "title": "20 年间，全球天然林净减少 1.77 亿公顷",
        "dek": "树没有一起消失，而是按地区以不同方式消失。",
        "excerpt": "这篇在讲什么 一项基于卫星遥感的全球森林核算研究，给出了 20 年尺度的天然林净损失与区域差异。 关键信息 2001–2020 年天然林净损失约 1.77 亿公顷。 热带、北方森林主要为野火；林缘为砍伐；温带为人工林替代。 地上生物量损失：砍伐约 170 亿吨、退化约 50 亿吨。 为什么值得看 「净损失」比「砍伐面积」更接近真实，区域归因也方便对照政策。",
        "date": "2026-11-30",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "科技"
        ]
      },
      {
        "slug": "w-2611-ai-learns",
        "title": "AI 从我们身上学习，那我们怎么向 AI 学习？",
        "dek": "AI 的解释不该只是「因为模型这么说」，而要是人能用上的理由。",
        "excerpt": "这篇在讲什么 文章从「AI 从人类数据中学习」这个常见说法出发，反过来问：人类能不能从 AI 的推理过程中学到东西？记者走访了做可解释性研究的团队，他们的目标不是让模型更会说话，而是让模型的结论可被人类核查。 关键信息 重点不在「模型说了什么」，而在「凭什么这样说」。 可解释性工具正在从研究演示走向可用的产品形态。 文章提醒：解释本身也要被评估，否则容易变成另一种包装。 为什么值得看 它把「解释」当成工程问题而不是哲学问题，适合关心 AI 可信度、以及人和模型如何协作的人。",
        "date": "2026-11-30",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "AI"
        ]
      },
      {
        "slug": "w-2611-schopenhauer",
        "title": "读叔本华：世界是意志，也是表象",
        "dek": "「世界是我的表象」之后，叔本华又加了一句更沉的：它也是意志。",
        "excerpt": "这篇在讲什么 一篇面向普通读者的哲学导读，围绕叔本华的代表作展开：我们经验到的世界是表象，而表象背后是一种没有目的、不断欲求的意志。 关键信息 叔本华把「意志」放在物自体位置，痛苦与无聊由此推导。 这本书初版时少人问津，几十年后才获得广泛影响。 文章也交代了它对尼采等人的作用。 为什么值得看 不长，但足以把「悲观主义」从标签还原成一套论证。",
        "date": "2026-11-30",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "社会"
        ]
      },
      {
        "slug": "w-2611-thelma-golden",
        "title": "哈莱姆工作室博物馆馆长 Thelma Golden 将于 2027 年卸任",
        "dek": "一个把「机构」做成「议题」的馆长，要交棒了。",
        "excerpt": "这篇在讲什么 报道确认 Thelma Golden 将在 2027 年离开工作室博物馆馆长职位，并回顾她在任期间对机构定位与展览方向的影响。 关键信息 卸任时间：2027 年。 她长期担任该馆馆长与首席策展人，是当代艺术界最有影响力的策展人之一。 继任者与过渡安排尚未在报道中给出完整细节。 为什么值得看 如果你关心艺术机构的治理与策展如何塑造一座城市的文化地图，这条人事变动值得记一笔。",
        "date": "2026-11-30",
        "section": "文化",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "文化"
        ]
      },
      {
        "slug": "w-2611-us-china-ai",
        "title": "中美 AI 竞赛的终局，可能不是谁赢",
        "dek": "把「谁赢」换成「会不会一起输」，是这篇文章的起点。",
        "excerpt": "这篇在讲什么 文章讨论中美 AI 竞争的走向，重点不在芯片或模型参数，而在双方都走到极限之后可能出现的情形：竞赛本身把风险推高，却没有对应的沟通机制。 关键信息 作者把「技术灾难」当作需要提前讨论的现实选项，而不是科幻假设。 竞争格局下，风险管控需要双边甚至多边的最低共识。 这是政策讨论而非预测，读时要区分事实与主张。 为什么值得看 中文语境里谈 AI 竞争多聚焦产业，这篇补上了「安全与外交」这一面。",
        "date": "2026-11-30",
        "section": "政治",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "政治"
        ]
      }
    ]
  },
  {
    "issue": 2,
    "date": "2026-12-06",
    "range": [
      "2026-12-01",
      "2026-12-06"
    ],
    "stories": [
      {
        "slug": "c-2612-argentina-evs",
        "title": "中国电动车如何在一年内改写阿根廷车市",
        "dek": "值得留意的是政策顺序：先放开额度，再让市场自己选。",
        "excerpt": "这篇在做什么 阿根廷去年开放 5 万辆电动车免关税进口，一年之内中国品牌在这个长期由本地组装厂把持的市场里从边缘走到台前。报道把这条曲线放在米莱的开放实验与特朗普的关税压力之间来看。 关键结论 今年前 10 个月，中国品牌在阿根廷新车销量中的占比从不足 5% 升到 11% 以上。 比亚迪、吉利、北汽、奇瑞是主要进入者，价格普遍低于本地组装车型。 米莱政府把开放进口当作压制通胀的手段，这与美国要求其收紧对华贸易的立场存在分歧。 本地汽车业警告就业受冲击，而消费者用订单投票。",
        "date": "2026-12-01",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "电动车",
          "贸易"
        ]
      },
      {
        "slug": "c-2612-mars-garnet",
        "title": "火星陨石里第一次找到石榴石",
        "dek": "行星科学里最有意思的进展常常是「一块石头里的一个矿物」。",
        "excerpt": "这篇在做什么 研究人员在火星陨石 NWA 8171 中发现了石榴石晶粒，这是首次在火星样本中确认这种矿物。石榴石的形成需要高温高压，这为火星早期壳层经历过强烈热事件提供了新线索。 关键结论 NWA 8171 是一块火星陨石，此次分析在其矿物组合中确认了石榴石晶粒。 石榴石通常形成于高温高压的变质环境，而不是岩浆缓慢冷却的过程。 研究者保留了另一种可能：这些晶粒或许来自撞击体，而不是火星本身。 若确认来自火星，意味着火星早期壳层比此前设想经历过更强的热与压力。",
        "date": "2026-12-01",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "火星",
          "行星科学"
        ]
      },
      {
        "slug": "c-2612-puyi-johnston",
        "title": "溥仪与庄士敦：紫禁城里的那段师徒关系",
        "dek": "「选择」和「培养」的差别，是这本传记最容易被忽略的立场问题。",
        "excerpt": "这篇在做什么 保罗·弗伦奇的新书《中国末代皇帝：紫禁城的黄昏》把镜头对准 1922 至 1924 年，溥仪与苏格兰人庄士敦在宫墙内的那段师徒关系。书评认为这是理解溥仪后来投向日本的关键伏笔，但也批评作者把这段亲英写成溥仪自己的「选择」。 关键结论 庄士敦 1919 年进宫，是溥仪唯一的外国师傅，教英文，也把外面世界的东西带进封闭的宫廷。 1924 年冯玉祥驱逐溥仪出宫，这段关系随之终止，溥仪此后投靠日本。",
        "date": "2026-12-01",
        "section": "文化",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "书评",
          "民国"
        ]
      },
      {
        "slug": "c-2612-taiwan-chips",
        "title": "台湾「造芯」奇迹：商业眼光与政府扶持的四十年",
        "dek": "「技术官僚不是贬义词」这句话，可能是全文最要紧的一句。",
        "excerpt": "这篇在做什么 1982 年，记者 Steve Lohr 在新竹看到农田边上的工地；四十多年后他重返当地，追问台湾是怎么变成全球芯片制造中心的。他的答案是商业眼光、政府扶持，以及一个愿意容忍失败的官僚体系。 关键结论 新竹园区从 1982 年的 22 家企业、约 1400 名员工，扩张到如今近 600 家企业、18 万名员工。 工研院 1976 年从 RCA 取得集成电路技术，1987 年孵出台积电，累计孵化约 300 家公司，成功率约一成。",
        "date": "2026-12-01",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "半导体",
          "产业政策"
        ]
      },
      {
        "slug": "paper-2611-28878",
        "title": "Eidetic Code World Model",
        "dek": "用可执行几何代理加 3D 高斯外观记忆，让镜头离开过的地方不再被渲染器悄悄改写。",
        "excerpt": "这篇在做什么 Executable code can preserve a world's structural layout, yet video renderers frequently alter the appearance of previously visited places once they leave the camera view. We present Paintress, a code-conditioned world model that cou",
        "date": "2026-12-01",
        "section": "世界模型",
        "arxiv": "2611.28878",
        "tags": [
          "ai生成",
          "论文",
          "世界模型",
          "三维重建"
        ]
      },
      {
        "slug": "paper-2611-34821",
        "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
        "dek": "用匹配的对照组把「参数复用」从网络形状、残差尺度里剥出来：它本身几乎不带来收益，收益来自用专家换层数的自由。",
        "excerpt": "这篇在做什么 Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matche",
        "date": "2026-12-01",
        "section": "混合专家",
        "arxiv": "2611.34821",
        "tags": [
          "ai生成",
          "论文",
          "混合专家",
          "参数复用"
        ]
      },
      {
        "slug": "paper-2611-36464",
        "title": "EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory",
        "dek": "基于 UnrealZoo 的可配置三维环境，307 个任务把探索、取信息、做决定串在同一条执行接口上。",
        "excerpt": "这篇在做什么 Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, information acquisitio",
        "date": "2026-12-01",
        "section": "具身评测",
        "arxiv": "2611.36464",
        "tags": [
          "ai生成",
          "论文",
          "具身智能",
          "评测"
        ]
      },
      {
        "slug": "paper-2611-37432",
        "title": "Native Scalable Memory Models with Transformers",
        "dek": "给视觉 Transformer 加一条可持续更新的层级记忆，把「记得住」变成可以单独加宽的维度，而不只是把网络堆深。",
        "excerpt": "这篇在做什么 We introduce Memory Transformer (MeT), a novel method for native visual memory modeling that opens a new scaling dimension for vision Transformers. Its hierarchical memory maintains recurrent states updated from spatial features and ",
        "date": "2026-12-01",
        "section": "视觉记忆",
        "arxiv": "2611.37432",
        "tags": [
          "ai生成",
          "论文",
          "视觉记忆",
          "架构"
        ]
      },
      {
        "slug": "w-2612-coding-after-ai",
        "title": "编程在代码之前就存在，AI 之后也会存在",
        "dek": "这篇的好处是没有把 AI 当成断代事件。",
        "excerpt": "这篇在做什么 三分之二的开发者已经在工作中使用 AI 编程助手，作者在《The Magic of Code》之后重新追问：如果具体语法不再重要，编程还剩下什么。他的回答是，编程一直是一种更古老的活动，而不是某门语言的写法。 关键结论 作者说，精通 Python 或 JavaScript 正在变成类似「19 世纪排字机操作技巧」的知识。 编程被重新描述为把意图拆成可执行步骤的活动，这一步没有被 AI 取消，只是换了介质。",
        "date": "2026-12-01",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "编程",
          "劳动"
        ]
      },
      {
        "slug": "w-2612-math-riemann",
        "title": "数学家说 AI 攻下了最大的猜想，然后呢",
        "dek": "值得看的是数学家面对工具时的语气：既不否认，也不兴奋，只关心边界在哪里。",
        "excerpt": "这篇在做什么 MIT 科技评论 11 月 30 日的报道：Anthropic 的研究者用 Claude 协助攻破了黎曼猜想。数学界先是震动，随后开始争论「下一个问题该问什么」。作者关心的不是某个猜想，而是当验证答案比提出问题更便宜之后，数学的日常会变成什么样。 关键结论 消息由 Anthropic 一方公布，数学家 Gowers 称这是「数学史上的惊人时刻」，同时说自己「有点麻木」。 作者认为真正的位移发生在分工上：提出猜想、验证证明、判断价值，这三件事的相对成本被重新排列。",
        "date": "2026-12-01",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "数学",
          "大模型"
        ]
      },
      {
        "slug": "w-2612-nvidia-congress",
        "title": "国会想知道黄仁勋知道什么，以及什么时候知道的",
        "dek": "这件事的结构值得记下来：一家公司的私人关系、一条出口管制的技术条款、一个国会听证的日程，被绑在同一张时间表上。",
        "excerpt": "这篇在做什么 黄仁勋本周将在众议院外交委员会与中共特别委员会作证，这是他第一次因 Megaspeed 风波被国会直接质询。调查的焦点是：英伟达是否在知道疑虑之后，仍然把受管制的芯片送到了可能转运中国的地方。 关键结论 质询线索包括英伟达是否对新加坡公司 Megaspeed 可能向中国转运芯片「睁一只眼闭一只眼」，背景是他与 Megaspeed 前高管 Alice Huang 的恋情。 2025 年 5 月更新的出口管制要求芯片商核实客户与股权结构，「刻意失明」不能免责。",
        "date": "2026-12-01",
        "section": "政治",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "芯片",
          "出口管制"
        ]
      },
      {
        "slug": "w-2612-wiregrass",
        "title": "一部南方哥特式的非虚构，和它背后的二十年悬案",
        "dek": "评论里最锋利的一句是「这里没有完全可靠的证人」。",
        "excerpt": "这篇在做什么 Chris Kraus 为 Matt Kessler 的新书《The Wiregrass》写的评论。书追踪的是 1999 年两名少女被杀、二十年后靠 DNA 找到嫌疑人的案子，以及一个阿拉巴马小镇如何在真相、偏见与程序之间打转。 关键结论 2019 年，45 岁的黑人卡车司机 Coley McCraney 因新的 DNA 证据被捕，被控在 1999 年杀害两名白人少女。",
        "date": "2026-12-01",
        "section": "文化",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "书评",
          "美国南方"
        ]
      },
      {
        "slug": "paper-2611-37452",
        "title": "When Does Temporal Grounding Help Video Reasoning?",
        "dek": "Temporally Grounded Reasoning (TGR) models first predict the video spans that support their answer, and then answer the…",
        "excerpt": "这篇在做什么 Temporally Grounded Reasoning (TGR) models first predict the video spans that support their answer, and then answer the question. Whether the answer actually depends on these spans is still unclear, and existing benchmarks were not d",
        "date": "2026-12-02",
        "section": "temporally-grounded-reasoning",
        "arxiv": "2611.37452",
        "tags": [
          "ai生成",
          "论文",
          "temporally-grounded-reasoning",
          "tgr-models",
          "grounding-reliance"
        ]
      },
      {
        "slug": "paper-2611-41434",
        "title": "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks",
        "dek": "Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more…",
        "excerpt": "这篇在做什么 Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more challenging and covert safety risks. In this work, we propose an efficient framework for characterizing, evaluat",
        "date": "2026-12-02",
        "section": "综合",
        "arxiv": "2611.41434",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-02428",
        "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
        "dek": "Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded bo…",
        "excerpt": "这篇在做什么 Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds a",
        "date": "2026-12-02",
        "section": "综合",
        "arxiv": "2612.02428",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-02442",
        "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
        "dek": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general met…",
        "excerpt": "这篇在做什么 The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the m",
        "date": "2026-12-02",
        "section": "agent-harnesses",
        "arxiv": "2612.02442",
        "tags": [
          "ai生成",
          "论文",
          "agent-harnesses",
          "frontier-models",
          "threshold-compaction"
        ]
      },
      {
        "slug": "paper-2612-01413",
        "title": "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities",
        "dek": "Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation incre…",
        "excerpt": "这篇在做什么 Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation increasingly promising. However, whether current systems can build a complete, complex game remains unclear, as the lo",
        "date": "2026-12-03",
        "section": "large-language-models",
        "arxiv": "2612.01413",
        "tags": [
          "ai生成",
          "论文",
          "large-language-models",
          "multimodal-generative-models",
          "llm-based-agents"
        ]
      },
      {
        "slug": "paper-2612-03216",
        "title": "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model",
        "dek": "Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extendin…",
        "excerpt": "这篇在做什么 Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains challenging. ",
        "date": "2026-12-03",
        "section": "vision-language-models-vlms",
        "arxiv": "2612.03216",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-models-vlms",
          "unified-multimodal-models-umms",
          "diffusion-backbones"
        ]
      },
      {
        "slug": "paper-2612-04349",
        "title": "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding",
        "dek": "Understanding motion and evolving spatial relationships in 3D remains challenging for multimodal large language models (…",
        "excerpt": "这篇在做什么 Understanding motion and evolving spatial relationships in 3D remains challenging for multimodal large language models (MLLMs). 3D trajectories provide explicit motion evidence for such 4D understanding, but from whose motion and whi",
        "date": "2026-12-03",
        "section": "multimodal-large-language-models",
        "arxiv": "2612.04349",
        "tags": [
          "ai生成",
          "论文",
          "multimodal-large-language-models",
          "mllms",
          "3d-trajectories"
        ]
      },
      {
        "slug": "paper-2612-04362",
        "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
        "dek": "Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting…",
        "excerpt": "这篇在做什么 Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVerse, the first l",
        "date": "2026-12-03",
        "section": "综合",
        "arxiv": "2612.04362",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2611-41659",
        "title": "Time to Ground: Can GUI Grounding Match Human Efficiency?",
        "dek": "GUI tasks require repeated visual grounding, whose efficiency is key to completion time.",
        "excerpt": "这篇在做什么 GUI tasks require repeated visual grounding, whose efficiency is key to completion time. Efficiency relative to humans matters for agents' practical value and adoption. High-performing agents often pursue accuracy through extended re",
        "date": "2026-12-04",
        "section": "综合",
        "arxiv": "2611.41659",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-00725",
        "title": "PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act",
        "dek": "As multimodal large language models (MLLMs) move from static perception into embodied agents, they must do more than int…",
        "excerpt": "这篇在做什么 As multimodal large language models (MLLMs) move from static perception into embodied agents, they must do more than interpret a curated frame: they must actively explore an environment, synthesize scattered clues, and act reliably a",
        "date": "2026-12-04",
        "section": "multimodal-large-language-models-mllms",
        "arxiv": "2612.00725",
        "tags": [
          "ai生成",
          "论文",
          "multimodal-large-language-models-mllms",
          "embodied-agents",
          "frontier-mllms"
        ]
      },
      {
        "slug": "paper-2612-01618",
        "title": "WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation",
        "dek": "We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving cont…",
        "excerpt": "这篇在做什么 We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexible model struc",
        "date": "2026-12-04",
        "section": "unified-foundation-model",
        "arxiv": "2612.01618",
        "tags": [
          "ai生成",
          "论文",
          "unified-foundation-model",
          "multimodal-creation",
          "asymmetrical-mixture-of-transformer"
        ]
      },
      {
        "slug": "paper-2612-03907",
        "title": "Recurloop Transformer: Superposition Across Depth and Tokens",
        "dek": "Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficie…",
        "excerpt": "这篇在做什么 Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficiency can be pushed at fixed parameter count, in both finite-data and fresh-data regimes. A natural route is superp",
        "date": "2026-12-04",
        "section": "综合",
        "arxiv": "2612.03907",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-03411",
        "title": "USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation",
        "dek": "Simulation-ready everyday objects are essential for robot learning in simulation, where policies must handle objects tha…",
        "excerpt": "这篇在做什么 Simulation-ready everyday objects are essential for robot learning in simulation, where policies must handle objects that combine physically different parts. Existing generators cannot give every part of an object its own physical mo",
        "date": "2026-12-05",
        "section": "综合",
        "arxiv": "2612.03411",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-04357",
        "title": "Grounded Policy Learning for Computer Use Agents",
        "dek": "Multi-modal large language models have given rise to computer use agents (CUAs) that perceive screenshots and operate re…",
        "excerpt": "这篇在做什么 Multi-modal large language models have given rise to computer use agents (CUAs) that perceive screenshots and operate real desktop applications over long horizons. However, these agents frequently take actions that are plausible for ",
        "date": "2026-12-05",
        "section": "multi-modal-large-language-models",
        "arxiv": "2612.04357",
        "tags": [
          "ai生成",
          "论文",
          "multi-modal-large-language-models",
          "computer-use-agents-cuas",
          "imitation-learning"
        ]
      },
      {
        "slug": "paper-2612-05163",
        "title": "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training",
        "dek": "Embodied agents must acquire and interpret visual evidence to act reliably in changing environments.",
        "excerpt": "这篇在做什么 Embodied agents must acquire and interpret visual evidence to act reliably in changing environments. While perception and spatial tools can supply such evidence, effective use requires learning when to invoke them, how to combine the",
        "date": "2026-12-05",
        "section": "综合",
        "arxiv": "2612.05163",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-05524",
        "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
        "dek": "Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distribu…",
        "excerpt": "这篇在做什么 Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlow still suffer",
        "date": "2026-12-05",
        "section": "joint-trajectory-and-distribution-distillation",
        "arxiv": "2612.05524",
        "tags": [
          "ai生成",
          "论文",
          "joint-trajectory-and-distribution-distillation",
          "few-step-diffusion-models",
          "distributional-drift"
        ]
      },
      {
        "slug": "paper-2612-02821",
        "title": "DR Tulu 2: Scaling Simulated Environments for Deep Research Agents",
        "dek": "Long-horizon reinforcement learning (RL) for Deep Research agents is challenging to scale.",
        "excerpt": "这篇在做什么 Long-horizon reinforcement learning (RL) for Deep Research agents is challenging to scale. Repeated live web search API calls make long rollouts slow and costly, and synthesizing realistic tasks beyond entity-centric web questions re",
        "date": "2026-12-06",
        "section": "综合",
        "arxiv": "2612.02821",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-03306",
        "title": "Rethinking Active Perception with Passive VLMs",
        "dek": "Vision-language models (VLMs) excel at interpreting what they see, but the evidence a question needs is often out of vie…",
        "excerpt": "这篇在做什么 Vision-language models (VLMs) excel at interpreting what they see, but the evidence a question needs is often out of view, e.g., inside a closed container or behind an occluding object. Active perception acquires such missing evidenc",
        "date": "2026-12-06",
        "section": "vision-language-models-vlms",
        "arxiv": "2612.03306",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-models-vlms",
          "active-perception",
          "pretrained-vlms"
        ]
      },
      {
        "slug": "paper-2612-05439",
        "title": "AirViewCars: Aerial Views for Active Fine-Grained Vehicle Recognition",
        "dek": "Fine-grained vehicle recognition has largely been studied from ground-level views, while vision systems for future three…",
        "excerpt": "这篇在做什么 Fine-grained vehicle recognition has largely been studied from ground-level views, while vision systems for future three-dimensional traffic will need to recognize vehicles from a wider range of viewpoints. From the air, the visible ",
        "date": "2026-12-06",
        "section": "fine-grained-vehicle-recognition",
        "arxiv": "2612.05439",
        "tags": [
          "ai生成",
          "论文",
          "fine-grained-vehicle-recognition",
          "multi-view-dataset",
          "reinforcement-learning"
        ]
      },
      {
        "slug": "paper-2612-06310",
        "title": "Divide and Accelerate: Exploiting Source-Target Asymmetry for Efficient Video Editing",
        "dek": "Modern video editing models are typically built upon pretrained video generation models, inheriting their substantial co…",
        "excerpt": "这篇在做什么 Modern video editing models are typically built upon pretrained video generation models, inheriting their substantial computational demands while introducing additional overhead to process the source video. This creates a paradoxical",
        "date": "2026-12-06",
        "section": "video-editing-models",
        "arxiv": "2612.06310",
        "tags": [
          "ai生成",
          "论文",
          "video-editing-models",
          "pretrained-video-generation-models",
          "source-tokens"
        ]
      }
    ]
  },
  {
    "issue": 3,
    "date": "2026-12-14",
    "range": [
      "2026-12-08",
      "2026-12-14"
    ],
    "stories": [
      {
        "slug": "c-2612-master-degree",
        "title": "工作多年后再读一个硕士，值不值",
        "dek": "这是一篇很诚实的「劝退文」，但它没有劝退，而是把「要不要出国读书」拆成十几个可以查证的小问题——学费多少、学分够不够、不够能不能补、毕业能不能留下。",
        "excerpt": "这篇在做什么 作者工作几年后动了再读一个硕士的念头，花一年时间查学费、看项目、跑中介、算机会成本，最后写成一份很具体的决策笔记：各国硕士分别是什么「商品」、伦敦一年要花多少钱、欧陆为什么便宜，以及她为什么仍然没有下定决心。 关键结论 她把一年制硕士按地区拆成几类：英、澳、港多是学校创收项目（QS 高、学费贵、基本不面试），欧陆看重课程匹配且常要本地语言，北美与研究型硕士含金量高但要面试甚至套磁，韩国、俄罗斯、马来西亚便宜好进但「水硕」名声在外。",
        "date": "2026-12-08",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "教育",
          "职业",
          "留学"
        ]
      },
      {
        "slug": "c-2612-nvidia-lawyer",
        "title": "英伟达总法律顾问的证词，和黄仁勋前一天说的对不上",
        "dek": "这场听证会真正的问题不是八卦，而是：当 CEO 被描述为「最终政策制定者」，法务的独立性还剩多少。",
        "excerpt": "这篇在做什么 周一公布的 183 页闭门听证记录显示，英伟达总法律顾问蒂姆·泰特在国会说的几件事，与黄仁勋前一天的证词互相矛盾：谁管政府事务、谁管合规、Megaspeed 什么时候被拉黑，两边说法都不一样。这场丑闻已经从中美科技战演变成白宫眼里的地缘政治危机。 关键结论 12 月 1 日与 2 日，黄仁勋和总法律顾问蒂姆·泰特先后在众议院外交事务委员会与中共问题特别委员会闭门作证；记录显示，黄仁勋说政府事务负责人向泰特汇报，泰特说这个人已经直接向黄仁勋汇报。",
        "date": "2026-12-08",
        "section": "政治",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "英伟达",
          "国会",
          "出口管制"
        ]
      },
      {
        "slug": "c-2612-paper-submission",
        "title": "论文写完只是开始：一份投稿前的自查清单",
        "dek": "这篇最有用的不是那四步，而是它承认了一件事：投稿前的自查，本质上就是把自己换到审稿人的位置上再读一遍。",
        "excerpt": "这篇在做什么 少数派这篇长文从自己被导师打回来的论文写起，把投稿前的准备拆成四步：建好文件夹、让 AI 扮审稿人预审、统一术语与排版、给导师写一封能回答问题的信。作者还把参考文献跳号、条目未被引用、堆砌引用这些「审稿人一眼就能看见」的问题逐条列了出来。 关键结论 第一步是给论文建一个别人也能看懂的结构：01_正文与修订稿、02_图表、03_参考文献、04_投稿材料、05_Meta，而不是「最终版_final_v3_真的最终」那一套。",
        "date": "2026-12-08",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "科研",
          "写作",
          "投稿"
        ]
      },
      {
        "slug": "c-2612-tianwen2",
        "title": "天问二号在小行星上取到样：一次「碰一下就走」的成功",
        "dek": "小行星采样真正难的不是「飞过去」，而是「几乎不落地就把土装回来」：目标小、自转快、表面还可能是整块石头。",
        "excerpt": "这篇在做什么 12 月 5 日，国家航天局宣布天问二号完成首次小行星采样，中国成为第三个从小行星取回样本的国家。目标是一颗只有 18 米、28 分钟转一圈的小行星，探测器在它旁边悬停数月才选定落点，用「触碰即离」的方式把样品带走。 关键结论 12 月 5 日国家航天局宣布天问二号首次小行星采样成功，中国成为继日本（2005、2019 年）与美国（2020 年）之后第三个从小行星取回样本的国家。",
        "date": "2026-12-08",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "航天",
          "小行星",
          "天问二号"
        ]
      },
      {
        "slug": "paper-2612-05429",
        "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
        "dek": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming.",
        "excerpt": "这篇在做什么 We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates ch",
        "date": "2026-12-08",
        "section": "混合专家",
        "arxiv": "2612.05429",
        "tags": [
          "ai生成",
          "论文",
          "mixture-of-experts-backbone",
          "streaming-video-model",
          "character-interaction"
        ]
      },
      {
        "slug": "paper-2612-05701",
        "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
        "dek": "We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems…",
        "excerpt": "这篇在做什么 We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems acquire and retain capabilities. The levels range from programmed control to improvement of the learning process ",
        "date": "2026-12-08",
        "section": "具身智能",
        "arxiv": "2612.05701",
        "tags": [
          "ai生成",
          "论文",
          "levels-of-embodied-intelligence",
          "embodied-systems",
          "learning-autonomy"
        ]
      },
      {
        "slug": "paper-2612-10935",
        "title": "ManyUp: Multi-View Any Feature Upsampling",
        "dek": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling parad…",
        "excerpt": "这篇在做什么 Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution a",
        "date": "2026-12-08",
        "section": "综合",
        "arxiv": "2612.10935",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-11222",
        "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
        "dek": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on stree…",
        "excerpt": "这篇在做什么 For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a s",
        "date": "2026-12-08",
        "section": "世界模型",
        "arxiv": "2612.11222",
        "tags": [
          "ai生成",
          "论文",
          "world-models",
          "video-generation",
          "street-view-images"
        ]
      },
      {
        "slug": "w-2612-capitalism-asia",
        "title": "资本主义不是欧洲的独角戏",
        "dek": "这篇文章的说服力不在数据，而在它把「资本主义」从一个地名改成了一个网络名：谁都可以是节点，只要你握着商路、信用和船。",
        "excerpt": "这篇在做什么 历史学家 Sven Beckert 在 Aeon 上写了一篇长文，反对把资本主义讲成欧洲的发明。他从亚丁、杭州、苏拉特的商人资本讲起，用信用工具、船队、城市的规模说明这套东西是多地长期共造的；再用产出份额与专利数据说明，所谓「欧洲奇迹」在统计上早已退潮。",
        "date": "2026-12-08",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "经济史",
          "资本主义",
          "亚洲"
        ]
      },
      {
        "slug": "w-2612-lamonte-young",
        "title": "拉蒙特·扬：把嗡鸣当成音乐的人走了",
        "dek": "他生前说过一句很像笑话的话：「我死后，人们会说，他是音乐诞生以来最重要的作曲家。",
        "excerpt": "这篇在做什么 极简主义音乐的开创者拉蒙特·扬 12 月 4 日在纽约家中去世，91 岁。Artforum 的讣闻从他 1958 年的《Trio for Strings》写到 Church Street 的 Dream House，也写到了那句他给自己准备的墓志铭式的预言。 关键结论 他 1935 年 10 月 14 日生于爱达荷州 Bern 的一间小木屋，12 月 4 日在纽约家中去世，消息由他的学生、合作者 Jung Hee Choi 公布。",
        "date": "2026-12-08",
        "section": "文化",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "极简主义",
          "音乐",
          "讣闻"
        ]
      },
      {
        "slug": "w-2612-linux-port-hijack",
        "title": "内核里一个跳过检查的缓存，让普通用户抢走任意 TCP 端口",
        "dek": "这类漏洞最难受的地方不是严重性，而是它安静：服务没挂、端口没报错，连接却换了主人。",
        "excerpt": "这篇在做什么 研究者公开了 Linux 内核里一个从 4.11（2017）起就存在的端口劫持漏洞：利用 SO_REUSEPORT 快路径上缓存的那个 socket，攻击者先绑一个「不会冲突」的 IPv6-only socket 骗过检查，再绑 dual-stack socket 抢走 0.0.0.0 上的端口。不需要 root，受害者进程也不会中断，配合 SO_BINDTODEVICE 和 SO_INCOMING_CPU 还能比受害者更精准地接走新连接。",
        "date": "2026-12-08",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "Linux",
          "内核",
          "安全漏洞"
        ]
      },
      {
        "slug": "w-2612-retro-tech",
        "title": "怀旧科技为什么在这一年变成主流",
        "dek": "文章里有一句话我很喜欢：「悖论式的安慰来自反抗。",
        "excerpt": "这篇在做什么 MIT Technology Review 盘点这一年的复古回潮：DVD 与蓝光、有线耳机、胶片机、拓麻歌子、街机厅一起回来了。文章给出的解释不只是审美，还有一层与 AI 有关的疲惫——超过一半的受访者说，老是听到 AI 已经开始让人烦。",
        "date": "2026-12-08",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "科技文化",
          "消费",
          "怀旧"
        ]
      },
      {
        "slug": "paper-2612-09310",
        "title": "ECOS: Exploration-Calibrated On-Policy Self-Distillation",
        "dek": "On-policy self-distillation (OPSD) provides dense token-level supervision on a student's own trajectories.",
        "excerpt": "这篇在做什么 On-policy self-distillation (OPSD) provides dense token-level supervision on a student's own trajectories. Reward extrapolation strengthens this supervision by amplifying teacher--student log-probability gaps, producing more discrimi",
        "date": "2026-12-10",
        "section": "综合",
        "arxiv": "2612.09310",
        "tags": [
          "ai生成",
          "论文",
          "on-policy-self-distillation",
          "opsd",
          "dense-token-level-supervision"
        ]
      },
      {
        "slug": "paper-2612-09708",
        "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
        "dek": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly co…",
        "excerpt": "这篇在做什么 We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B.",
        "date": "2026-12-10",
        "section": "benchmaxxing",
        "arxiv": "2612.09708",
        "tags": [
          "ai生成",
          "论文",
          "benchmaxxing",
          "post-training",
          "contamination-screening"
        ]
      },
      {
        "slug": "paper-2612-12838",
        "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
        "dek": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experimen…",
        "excerpt": "这篇在做什么 Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: ",
        "date": "2026-12-10",
        "section": "综合",
        "arxiv": "2612.12838",
        "tags": [
          "ai生成",
          "论文",
          "large-language-model-agents",
          "llm-agents",
          "research-loop"
        ]
      },
      {
        "slug": "paper-2612-13820",
        "title": "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?",
        "dek": "Vision-language models (VLMs) are increasingly used to infer human states from video.",
        "excerpt": "这篇在做什么 Vision-language models (VLMs) are increasingly used to infer human states from video. These states show through different cues, from facial expressions of emotion to changes in pulse and breathing after physical exertion. Yet existin",
        "date": "2026-12-10",
        "section": "综合",
        "arxiv": "2612.13820",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-models",
          "vlms",
          "human-centric-benchmarks"
        ]
      },
      {
        "slug": "paper-2612-14777",
        "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
        "dek": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motio…",
        "excerpt": "这篇在做什么 Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls whe",
        "date": "2026-12-11",
        "section": "综合",
        "arxiv": "2612.14777",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-15097",
        "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
        "dek": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-…",
        "excerpt": "这篇在做什么 In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with fle",
        "date": "2026-12-11",
        "section": "综合",
        "arxiv": "2612.15097",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-17181",
        "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
        "dek": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack expli…",
        "excerpt": "这篇在做什么 Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic conten",
        "date": "2026-12-11",
        "section": "综合",
        "arxiv": "2612.17181",
        "tags": [
          "ai生成",
          "论文",
          "3d-generative-models",
          "meshes",
          "radiance-fields"
        ]
      },
      {
        "slug": "paper-2612-17246",
        "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
        "dek": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably.",
        "excerpt": "这篇在做什么 Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the i",
        "date": "2026-12-11",
        "section": "综合",
        "arxiv": "2612.17246",
        "tags": [
          "ai生成",
          "论文",
          "large-foundation-models",
          "latent-knowledge",
          "parametric-knowledge"
        ]
      },
      {
        "slug": "paper-2612-15464",
        "title": "Beyond Motion Copying: Instruction-Guided Character Animation via Instruction Contrast",
        "dek": "Character image animation aims to animate a character in a still image using the motion from a reference video, and exis…",
        "excerpt": "这篇在做什么 Character image animation aims to animate a character in a still image using the motion from a reference video, and existing methods are designed to reproduce this motion faithfully. However, creators often need to modify specific mo",
        "date": "2026-12-12",
        "section": "综合",
        "arxiv": "2612.15464",
        "tags": [
          "ai生成",
          "论文",
          "character-image-animation",
          "video-generative-models",
          "fine-tuning"
        ]
      },
      {
        "slug": "paper-2612-15631",
        "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
        "dek": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio record…",
        "excerpt": "这篇在做什么 Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and p",
        "date": "2026-12-12",
        "section": "综合",
        "arxiv": "2612.15631",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-15910",
        "title": "StruC: Structured SVG Generation via Contour Latent Flow",
        "dek": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing or…",
        "excerpt": "这篇在做什么 Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couple",
        "date": "2026-12-12",
        "section": "综合",
        "arxiv": "2612.15910",
        "tags": [
          "ai生成",
          "论文",
          "image-conditioned-svg-generation",
          "spatially-structured-contour-representation",
          "contour-occupancy"
        ]
      },
      {
        "slug": "paper-2612-16918",
        "title": "MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos",
        "dek": "Vision-language-action (VLA) models are promising for general-purpose robotic manipulation, but their reliance on large-…",
        "excerpt": "这篇在做什么 Vision-language-action (VLA) models are promising for general-purpose robotic manipulation, but their reliance on large-scale teleoperated trajectories limits scalability. We propose MiDiVLA, a framework for learning latent actions f",
        "date": "2026-12-12",
        "section": "综合",
        "arxiv": "2612.16918",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-action-models",
          "vla-models",
          "latent-actions"
        ]
      },
      {
        "slug": "paper-2611-38678",
        "title": "Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation",
        "dek": "Current few-step autoregressive video world models are predominantly distilled with Distribution Matching Distillation (…",
        "excerpt": "这篇在做什么 Current few-step autoregressive video world models are predominantly distilled with Distribution Matching Distillation (DMD) from bidirectional teachers, which are architecturally mismatched with their causal students. Causal teacher",
        "date": "2026-12-13",
        "section": "综合",
        "arxiv": "2611.38678",
        "tags": [
          "ai生成",
          "论文",
          "distribution-matching-distillation-dmd",
          "autoregressive-video-world-models",
          "bidirectional-teachers"
        ]
      },
      {
        "slug": "paper-2612-14377",
        "title": "MobileRUA: An Agent Framework for Household Mobile Manipulation",
        "dek": "Household mobile manipulation alternates between cross-room search and bimanual manipulation.",
        "excerpt": "这篇在做什么 Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reachability in eg",
        "date": "2026-12-13",
        "section": "综合",
        "arxiv": "2612.14377",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-16851",
        "title": "Planopolis: From a Single Layout to a Realistic 3D Urban World",
        "dek": "Generating realistic 3D urban scenes from top-down layouts remains challenging, as existing approaches struggle to produ…",
        "excerpt": "这篇在做什么 Generating realistic 3D urban scenes from top-down layouts remains challenging, as existing approaches struggle to produce detailed geometry while faithfully preserving the input layout. Moreover, realistic appearance generation bene",
        "date": "2026-12-13",
        "section": "综合",
        "arxiv": "2612.16851",
        "tags": [
          "ai生成",
          "论文",
          "3d-generative-model",
          "cascaded-semantic-conditioning",
          "semantic-conditioning"
        ]
      },
      {
        "slug": "paper-2612-17335",
        "title": "Feed-Forward Long Sequence Streaming 3D Gaussian Splatting with Token Memory Retrieval",
        "dek": "Streaming feed-forward 3D Gaussian Splatting (3DGS) processes a stream of input images, enabling scalable reconstruction…",
        "excerpt": "这篇在做什么 Streaming feed-forward 3D Gaussian Splatting (3DGS) processes a stream of input images, enabling scalable reconstruction of long sequences and scene updates as new observations arrive. However, existing methods predict pixel-aligned ",
        "date": "2026-12-13",
        "section": "综合",
        "arxiv": "2612.17335",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-16318",
        "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
        "dek": "We introduce LingSante-3.",
        "excerpt": "这篇在做什么 We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general c",
        "date": "2026-12-14",
        "section": "综合",
        "arxiv": "2612.16318",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-17072",
        "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
        "dek": "Robot developers accumulate valuable experience when implementing and debugging tasks.",
        "excerpt": "这篇在做什么 Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model we",
        "date": "2026-12-14",
        "section": "综合",
        "arxiv": "2612.17072",
        "tags": [
          "ai生成",
          "论文",
          "coding-agents",
          "task-skills",
          "platform-agnostic-task-skills"
        ]
      },
      {
        "slug": "paper-2612-17541",
        "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
        "dek": "A robot arm that works with an uncontrolled partner, such as another robot or a person, must keep pace with that partner…",
        "excerpt": "这篇在做什么 A robot arm that works with an uncontrolled partner, such as another robot or a person, must keep pace with that partner. We ask whether a policy learned from demonstrations can keep pace with a partner whose timing differs from that",
        "date": "2026-12-14",
        "section": "综合",
        "arxiv": "2612.17541",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-18627",
        "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
        "dek": "Robot-use agents (RUAs) built on large proprietary vision-language models (VLMs) generalize beyond specialist visuomotor…",
        "excerpt": "这篇在做什么 Robot-use agents (RUAs) built on large proprietary vision-language models (VLMs) generalize beyond specialist visuomotor policies, yet remain too slow for real-time control due to remote APIs, verbose chain-of-thought (CoT) code, and",
        "date": "2026-12-14",
        "section": "综合",
        "arxiv": "2612.18627",
        "tags": [
          "ai生成",
          "论文"
        ]
      }
    ]
  },
  {
    "issue": 4,
    "date": "2026-12-21",
    "range": [
      "2026-12-15",
      "2026-12-21"
    ],
    "stories": [
      {
        "slug": "c-2026-12-15-apple-intelligence-china",
        "title": "等了 785 天，国行 Apple 智能终于上线",
        "dek": "迟到不代表没准备好，但用户等的从来不只是功能列表。",
        "excerpt": "这篇在做什么 “为 Apple 智能预备好”这句发布于 2024 年 9 月的文案，终于不再只是预告。国行 Apple 智能随新系统上线，端侧模型接管了一批日常小功能，阿里千问负责需要更多推理的请求，百度则提供识图搜索。它填上的是苹果在中国市场缺失的一块体验拼图，不过此时用户对 AI 手机的期待已经不只是帮你改邮件。",
        "date": "2026-12-15",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "苹果",
          "AI",
          "iOS"
        ]
      },
      {
        "slug": "c-2026-12-15-cat-sized-crocodile",
        "title": "一亿年前北美出现过家猫大小的鳄鱼",
        "dek": "不是所有鳄鱼都趴在水边等猎物；一亿年前的爱达荷，也有长腿的小个子在陆地上追着跑。",
        "excerpt": "这篇在做什么 一亿年前，北美的鳄类并不都像今天的鳄鱼那样守着沼泽。古生物学家在爱达荷州找到了一个只有家猫大小、腿却很长的小型陆生鳄类，以及一个体长可达七米的巨型亲戚。它们生活在同一片更广阔的生态图景里，也让人重新认识白垩纪鳄类的体型与生活方式有多多样。 关键结论 研究人员在美国爱达荷州东南部的 Bonneville 县和 Caribou 县发现两件化石标本，埋藏于粉砂岩和砾岩地层中，年代约为一亿年前。相关描述让这一地区过去较少被了解的鳄形类动物群进入了视野。",
        "date": "2026-12-15",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "古生物",
          "化石"
        ]
      },
      {
        "slug": "c-2026-12-15-monkeys-knapsack",
        "title": "猴子也会做背包问题：多数走贪心，偶尔比较组合",
        "dek": "会挑香蕉，不等于会列方程；但这群猴子显然不只按眼前最贵的那一项做选择。",
        "excerpt": "这篇在做什么 把有限的容量装满、又要让总价值最大，这就是背包问题；它听起来像计算机课上的练习，却也是动物在觅食和资源分配时可能遇到的抉择。研究人员记录猴子大脑时发现，它们并非只会每次都选眼前最值钱的那个：多数时候确实如此，但有时会停下来考虑几种组合，把电极植入脑内后，团队观察了背外侧前额叶皮层 202 个神经元在决策时的电活动，试图理解大脑如何在两种方式之间切换。",
        "date": "2026-12-15",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "神经科学",
          "认知"
        ]
      },
      {
        "slug": "c-2026-12-15-wikimedia-hardware-costs",
        "title": "AI 热潮传导到维基百科：硬件年支出涨到三倍",
        "dek": "当算力变成稀缺资源，连免费的知识基础设施也要重新算账。",
        "excerpt": "这篇在做什么 维基百科看起来只是一页页文字，背后仍有约 2500 台服务器撑着全球访问。现在，AI 基础设施对芯片和内存的抢购，把这家依赖捐款的非营利机构的硬件账单推高了好几倍；与此同时，机器人流量还在增加。当算力成为全行业的稀缺资源，免费的知识基础设施也不得不重新计算自己的可持续性。 关键结论 维基媒体基金会称，自 2025 年 12 月以来，硬件成本已增至三倍，相关年度支出从原来的 400 万至 500 万美元上升到约 1300 万美元。",
        "date": "2026-12-15",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "维基百科",
          "硬件",
          "AI"
        ]
      },
      {
        "slug": "paper-2612-18501",
        "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
        "dek": "Can autonomous AI agents make verifiable advances on open problems in physics?",
        "excerpt": "这篇在做什么 Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 res",
        "date": "2026-12-15",
        "section": "综合",
        "arxiv": "2612.18501",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-19038",
        "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
        "dek": "Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding…",
        "excerpt": "这篇在做什么 Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding, enabling strong performance across various vision tasks. However, most existing MLLMs remain fundamentally 2D-ce",
        "date": "2026-12-15",
        "section": "综合",
        "arxiv": "2612.19038",
        "tags": [
          "ai生成",
          "论文",
          "multimodal-large-language-models-mllms",
          "visual-language-understanding",
          "3d-native-mllm"
        ]
      },
      {
        "slug": "paper-2612-20313",
        "title": "NexTron: Next-Generation Training Engine for Frontier Models",
        "dek": "The cost of advancing frontier intelligence depends as much on software as on hardware.",
        "excerpt": "这篇在做什么 The cost of advancing frontier intelligence depends as much on software as on hardware. We present NexTron, Physion Labs' GPU-agnostic training engine, which introduces a new paradigm for model training by breaking the traditional de",
        "date": "2026-12-15",
        "section": "综合",
        "arxiv": "2612.20313",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-21728",
        "title": "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models",
        "dek": "World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation.",
        "excerpt": "这篇在做什么 World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation. Yet reconstructing scene appearance does not explicitly constrain the relative 3D positions of the gripper, the object, and ",
        "date": "2026-12-15",
        "section": "综合",
        "arxiv": "2612.21728",
        "tags": [
          "ai生成",
          "论文",
          "world-action-models-wams",
          "robotic-manipulation",
          "joint-visual-prediction-and-action-generation"
        ]
      },
      {
        "slug": "w-2026-12-15-ai-doctor-clones",
        "title": "时薪 500 美元：医生开始训练自己的 AI 克隆体",
        "dek": "医生最值钱的经验，正在被做成可以反复出租的数字替身。",
        "excerpt": "这篇在做什么 药企每年花数十亿美元了解医生如何开药，一批初创公司于是请医生把自己的处方思路教给 AI。医生说，训练一个替身并不轻松：要接受访谈或通过电话回答问题，再反复纠正克隆体的错误；收费则因科室和参与深度而异。但公司给出的准确率宣传，与独立研究更谨慎的结论并不一致。 关键结论 市场调研是这门生意的起点：药企每年为此投入数十亿美元，希望更具体地了解医生如何做处方选择。",
        "date": "2026-12-15",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "AI",
          "医疗"
        ]
      },
      {
        "slug": "w-2026-12-15-guggenheim-abu-dhabi",
        "title": "古根海姆的阿布扎比豪赌：纽约旗舰馆为何在收缩",
        "dek": "一座新馆的开幕照，也把老牌美术馆的账本照进了光里。",
        "excerpt": "这篇在做什么 新馆在沙漠城市开幕的灯光，与纽约旗舰馆的紧缩同时发生。阿布扎比分馆是古根海姆全球扩张最昂贵的一步，但它的资金和协议如何反过来塑造母馆，是这笔交易更容易被忽略的一面。文章没有把它简单归为“艺术全球化”，而是追问当品牌被授权到远方，国内馆藏、员工与游客又在承担什么。 关键结论 阿布扎比分馆由 Frank Gehry 设计，经过二十多年终于揭幕，耗资超过 10 亿美元，规模接近纽约古根海姆的十倍。",
        "date": "2026-12-15",
        "section": "文化",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "文化",
          "美术馆"
        ]
      },
      {
        "slug": "w-2026-12-15-robots-learn-to-move",
        "title": "AI 教会了机器人思考，接下来得学会动起来",
        "dek": "会写计划书的脑袋，不一定端得稳一杯水。",
        "excerpt": "这篇在做什么 越来越多的机器人演示能听懂指令、规划步骤，却在实际拿起东西、拧开瓶盖时露怯。MIT 副教授 Pulkit Agrawal 把这个缺口概括为两种系统的分工：慢思考可以由大模型负责，快速反应和接触控制却必须在机器人自己的身体上练出来。从人类视频里模仿动作远远不够，因为每个机械手、每次接触的力学细节都不同。 关键结论 Agrawal 将前沿模型的规划能力比作需要停顿推理的“系统 2”，而稳定行走、抓握、在滑移瞬间调整力道属于快速反应的“系统 1”。",
        "date": "2026-12-15",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "机器人",
          "AI"
        ]
      },
      {
        "slug": "w-2026-12-15-space-data-centers-energy",
        "title": "把数据中心送上太空，先算清这笔能源账",
        "dek": "把散热、补发和火箭尾气都留在账外，太空数据中心才会显得便宜。",
        "excerpt": "这篇在做什么 把数据中心搬到太空，听上去一举解决电力和土地问题：没有夜晚，没有云层，太阳能管够。Wired 的测算却先把镜头从电费拉到发射与维持整个系统所需的总账。文章明确说这是偏乐观的下限估算——若连这笔账都已经如此庞大，那么“太空算力无限便宜”的说法就还缺很多页计算。 关键结论 文章称 SpaceX 已获 FCC 批准部署 100 万个太空数据中心，并计划用 Starship 送上去。",
        "date": "2026-12-15",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "太空",
          "能源"
        ]
      },
      {
        "slug": "paper-2612-21487",
        "title": "Thanks for Failing: Better Test-Time Search from Wrong Attempts",
        "dek": "Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines.",
        "excerpt": "这篇在做什么 Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines. They not only improve inference-time accuracy but also support rejection sampling and search- or verifier-guided trajectory generation fo",
        "date": "2026-12-16",
        "section": "综合",
        "arxiv": "2612.21487",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-22396",
        "title": "HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds",
        "dek": "Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal conseque…",
        "excerpt": "这篇在做什么 Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video models, namely HiDream-O1-Video and HiDream-A1, as complem",
        "date": "2026-12-16",
        "section": "综合",
        "arxiv": "2612.22396",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-22573",
        "title": "360°-JEPA: Latent Prediction Is All You Need",
        "dek": "Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone?",
        "excerpt": "这篇在做什么 Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone? On a sphere, 3D camera rotation neither occludes surfaces nor depends on scene depth: every viewing direction retains its physic",
        "date": "2026-12-16",
        "section": "综合",
        "arxiv": "2612.22573",
        "tags": [
          "ai生成",
          "论文",
          "visual-encoders",
          "latent-prediction",
          "360-panoramic-geometry"
        ]
      },
      {
        "slug": "paper-2612-22951",
        "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
        "dek": "We aim for a world that is not authored in advance but grows wherever the user goes.",
        "excerpt": "这篇在做什么 We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Vide",
        "date": "2026-12-16",
        "section": "综合",
        "arxiv": "2612.22951",
        "tags": [
          "ai生成",
          "论文",
          "agentic-world-model",
          "coding-agents",
          "streaming-video-model"
        ]
      },
      {
        "slug": "paper-2612-11568",
        "title": "What Matters Right Now? Unpacking Attention Misalignment in Multi-Turn Human-AI Interaction",
        "dek": "AI assistants often produce on-topic responses packed with content outside a user's immediate attention, forcing users t…",
        "excerpt": "这篇在做什么 AI assistants often produce on-topic responses packed with content outside a user's immediate attention, forcing users to sift for what matters. This attention misalignment creates substantial communication friction and collaborative",
        "date": "2026-12-17",
        "section": "综合",
        "arxiv": "2612.11568",
        "tags": [
          "ai生成",
          "论文",
          "user-attention-prediction",
          "large-language-models",
          "llms"
        ]
      },
      {
        "slug": "paper-2612-21936",
        "title": "Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI",
        "dek": "As Embodied AI advances in perception, prediction, and control, safety evaluation becomes increasingly critical before r…",
        "excerpt": "这篇在做什么 As Embodied AI advances in perception, prediction, and control, safety evaluation becomes increasingly critical before real-world deployment. Yet existing safety evaluations primarily emphasize machine-centric safety, which focuses o",
        "date": "2026-12-17",
        "section": "综合",
        "arxiv": "2612.21936",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-24800",
        "title": "Sage Evolve: A Self-Evolving Framework Driven by Blackbox Dynamic Observation",
        "dek": "Sustaining self-evolving post-training hinges less on training execution than on whether evaluation continuously surface…",
        "excerpt": "这篇在做什么 Sustaining self-evolving post-training hinges less on training execution than on whether evaluation continuously surfaces genuine capability gaps, as static, exposed benchmarks saturate quickly and invite overfitting or rubric gaming",
        "date": "2026-12-17",
        "section": "综合",
        "arxiv": "2612.24800",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-25958",
        "title": "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation",
        "dek": "We introduce PixVerse-Omni, to the best of our knowledge, the world's first video model to natively generate 90-second v…",
        "excerpt": "这篇在做什么 We introduce PixVerse-Omni, to the best of our knowledge, the world's first video model to natively generate 90-second videos at 2K resolution. A single backbone supports generation and editing from text, images, and multimodal refer",
        "date": "2026-12-17",
        "section": "综合",
        "arxiv": "2612.25958",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-23279",
        "title": "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks",
        "dek": "Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and…",
        "excerpt": "这篇在做什么 Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and channels, which is exactly where they are needed. We present AASIST4, a speech deepfake detector that generalise",
        "date": "2026-12-18",
        "section": "综合",
        "arxiv": "2612.23279",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-26709",
        "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
        "dek": "In code-driven world models, coding agents author a world as an executable program whose coarse proxy videos guide a vid…",
        "excerpt": "这篇在做什么 In code-driven world models, coding agents author a world as an executable program whose coarse proxy videos guide a video diffusion model toward realistic observations. As the creator of this world, the agent should be responsible f",
        "date": "2026-12-18",
        "section": "综合",
        "arxiv": "2612.26709",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-27404",
        "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
        "dek": "Are current embodied policies ready to collaborate with real humans?",
        "excerpt": "这篇在做什么 Are current embodied policies ready to collaborate with real humans? While reliable human-robot collaboration (HRC) requires the joint evaluation of robot manipulation, planning, communication, and latency, existing benchmarks typica",
        "date": "2026-12-18",
        "section": "综合",
        "arxiv": "2612.27404",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-29238",
        "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
        "dek": "World generation aims to synthesize persistent worlds whose states endure across viewpoints and time, evolve under physi…",
        "excerpt": "这篇在做什么 World generation aims to synthesize persistent worlds whose states endure across viewpoints and time, evolve under physically plausible dynamics, and respond faithfully to camera and action control. Yet video synthesis, camera-condit",
        "date": "2026-12-18",
        "section": "综合",
        "arxiv": "2612.29238",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-25628",
        "title": "FEAL: The First Exam for Agentic Laboratories",
        "dek": "AI agents are reshaping scientific discovery by helping scientists generate hypotheses, design experiments, and interpre…",
        "excerpt": "这篇在做什么 AI agents are reshaping scientific discovery by helping scientists generate hypotheses, design experiments, and interpret data. In some laboratories, agents now operate equipment and decide what to measure next. That autonomy require",
        "date": "2026-12-19",
        "section": "综合",
        "arxiv": "2612.25628",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-28817",
        "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
        "dek": "How well can agents execute tasks from abstract goals through visual interaction in 3D environments?",
        "excerpt": "这篇在做什么 How well can agents execute tasks from abstract goals through visual interaction in 3D environments? We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five domains, and 48 tasks (L1-L4) along two complementary ax",
        "date": "2026-12-19",
        "section": "综合",
        "arxiv": "2612.28817",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-29005",
        "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
        "dek": "In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal d…",
        "excerpt": "这篇在做什么 In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal departures from personal baselines in dyadic context. Prior paradigms treat behavior as fixed-label clip classific",
        "date": "2026-12-19",
        "section": "综合",
        "arxiv": "2612.29005",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-29408",
        "title": "AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?",
        "dek": "Frontier models show strong semantic understanding, yet direct visual inference remains unreliable on precision-demandin…",
        "excerpt": "这篇在做什么 Frontier models show strong semantic understanding, yet direct visual inference remains unreliable on precision-demanding tasks and costly at scale. Instead of using them as predictors, we study autonomous computer vision engineering",
        "date": "2026-12-19",
        "section": "综合",
        "arxiv": "2612.29408",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-21677",
        "title": "ActAlign: Action-Aware Representation Alignment for Generalizable Vision-Language-Action Models",
        "dek": "Inspired by the success of vision-language models (VLMs), vision-language-action models (VLAs) have been proposed to ext…",
        "excerpt": "这篇在做什么 Inspired by the success of vision-language models (VLMs), vision-language-action models (VLAs) have been proposed to extend pretrained VLMs to embodied decision-making with action prediction heads by training on robot data. However, ",
        "date": "2026-12-20",
        "section": "综合",
        "arxiv": "2612.21677",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-models-vlms",
          "vision-language-action-models-vlas",
          "pretrained-vlms"
        ]
      },
      {
        "slug": "paper-2612-22854",
        "title": "Can Text-LLMs Directly Read and Write Audio? A Cross-Domain Auditory Check-up for Frontier Models",
        "dek": "Frontier large language models (LLMs) possess rich acoustic knowledge, yet can they truly read and write sound?",
        "excerpt": "这篇在做什么 Frontier large language models (LLMs) possess rich acoustic knowledge, yet can they truly read and write sound? We introduce AudioGram, a benchmark with 618 cases across 12 tasks in speech, general audio, and music. Through a unified",
        "date": "2026-12-20",
        "section": "综合",
        "arxiv": "2612.22854",
        "tags": [
          "ai生成",
          "论文",
          "large-language-models-llms",
          "spectrograms",
          "speech-synthesis"
        ]
      },
      {
        "slug": "paper-2612-25928",
        "title": "Codar-Bio-Bench: Evaluating Autonomous Agents on Open-Ended Bioinformatics Studies with Evidence-Grounded Multimodal Scoring",
        "dek": "In open-ended bioinformatics research, several analyses can support defensible conclusions.",
        "excerpt": "这篇在做什么 In open-ended bioinformatics research, several analyses can support defensible conclusions. Evaluating an autonomous agent therefore requires assessing how it justifies its claims, even when no single reference answer exists. We intr",
        "date": "2026-12-20",
        "section": "综合",
        "arxiv": "2612.25928",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-29130",
        "title": "StereoGraft: Training-Free Text-To-Stereo Video Generation Via Stereo Branching",
        "dek": "Stereoscopic video generation requires two views that agree on shared surfaces while coherently synthesizing regions vis…",
        "excerpt": "这篇在做什么 Stereoscopic video generation requires two views that agree on shared surfaces while coherently synthesizing regions visible to only one eye. We present StereoGraft, a training-free method that turns frozen text-to-video models into ",
        "date": "2026-12-20",
        "section": "综合",
        "arxiv": "2612.29130",
        "tags": [
          "ai生成",
          "论文",
          "training-free-method",
          "frozen-text-to-video-models",
          "stereo-video-generation"
        ]
      },
      {
        "slug": "paper-2612-10994",
        "title": "Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents",
        "dek": "Environment scaling expands the set of executable tasks available for training terminal agents.",
        "excerpt": "这篇在做什么 Environment scaling expands the set of executable tasks available for training terminal agents. We introduce Recursive Task Evolution (RTE), which uses a model's attempts on existing tasks to decide what to build next. A terminal age",
        "date": "2026-12-21",
        "section": "综合",
        "arxiv": "2612.10994",
        "tags": [
          "ai生成",
          "论文",
          "recursive-task-evolution",
          "terminal-agents",
          "skill-grafting"
        ]
      },
      {
        "slug": "paper-2612-12272",
        "title": "Demystifying Thinking With Images",
        "dek": "Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in s…",
        "excerpt": "这篇在做什么 Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in subsequent reasoning -- is now a standard component of multimodal intelligence. With supervised fine-tuning (SFT) ",
        "date": "2026-12-21",
        "section": "综合",
        "arxiv": "2612.12272",
        "tags": [
          "ai生成",
          "论文",
          "thinking-with-images-twi",
          "multimodal-intelligence",
          "supervised-fine-tuning-sft"
        ]
      },
      {
        "slug": "paper-2612-28863",
        "title": "TwinEnv-Bench: Beyond Greenhouse Sandboxes via Counterfactual Evaluation of Reactive and Proactive Environment Adaptation in Software Agents",
        "dek": "Modern software and terminal agents are post-trained and evaluated inside uniform \"greenhouse\" containers with permissiv…",
        "excerpt": "这篇在做什么 Modern software and terminal agents are post-trained and evaluated inside uniform \"greenhouse\" containers with permissive defaults, creating a structural train-inference environment mismatch that hides whether models can genuinely ad",
        "date": "2026-12-21",
        "section": "综合",
        "arxiv": "2612.28863",
        "tags": [
          "ai生成",
          "论文"
        ]
      },
      {
        "slug": "paper-2612-31363",
        "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
        "dek": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams.",
        "excerpt": "这篇在做什么 Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiti",
        "date": "2026-12-21",
        "section": "delta3r",
        "arxiv": "2612.31363",
        "tags": [
          "ai生成",
          "论文",
          "delta3r",
          "frame-wise-delta-attention",
          "fda"
        ]
      }
    ]
  },
  {
    "issue": 5,
    "date": "2026-12-22",
    "range": [
      "2026-12-22",
      "2026-12-22"
    ],
    "stories": [
      {
        "slug": "c-2026-12-22-lil-babel",
        "title": "小语种的「宗门败类」，造了一座收集不可译之词的小巴别塔",
        "dek": "大模型倾向于把一切压平成可计算的词元，这款小产品却坚持守住词与词之间那点无法换算的差别。",
        "excerpt": "这篇在做什么 大模型把翻译变成一句话的事，有人却反过来收集那些翻译不了的词。一位自称「小语种的宗门败类」的阿拉伯语毕业生，用一款小 App 给这些词留了座位。 关键结论 作者学阿拉伯语出身，毕业将近十年，现在做产品。他收的词大多不是生僻字，而是带着场景和情绪的「不可译」之处：阿拉伯语 تقبرني 字面是「请把我埋葬」，实际用来表达爱意；瑞典语 famn 指双臂环抱时围出的那一方空间；德语 Drachenfutter 是争吵后用来哄伴侣的小礼物。",
        "date": "2026-12-22",
        "section": "culture",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "语言文字",
          "应用",
          "少数派"
        ]
      },
      {
        "slug": "c-2026-12-22-loneliness-infrastructure",
        "title": "孤独不只是你的问题：首尔的「心灵便利店」与一座城市的责任",
        "dek": "这篇文章最有力的地方，是把「孤独」从励志书里的情绪管理，移回到公共议题的位置。",
        "excerpt": "这篇在做什么 「多出去走走」是一句好意，但作者提醒：出去之后能去哪里、要不要花钱、有没有机会反复遇到同一批人，这些都不是个人靠自律能解决的。 关键结论 世卫组织把孤独定义为「渴望的链接与实际拥有的链接之间出现落差」的痛苦感受，把社会孤立定义为客观地缺少足够的社交连结。引用的 2025 年世卫报告估计，全球每六人中有一人受孤独影响，孤独每年与超过 87 万人的死亡相关；13 至 29 岁人中 17% 至 21% 感到孤独，低收入国家约 24%，是高收入国家约 11% 的两倍。",
        "date": "2026-12-22",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "孤独",
          "城市规划",
          "公共卫生"
        ]
      },
      {
        "slug": "c-2026-12-22-meta-annas-archive",
        "title": "Meta 被控下载 333 TiB 盗版电子书，并做种上传了 82 TiB",
        "dek": "「我们只是读取了互联网上的公开内容」这句话，遇到能做种上传的 BitTorrent 记录时会变得很难说清。",
        "excerpt": "这篇在做什么 出版商与作者的律师说，Meta 不只是下载了盗版书，还长期开机做种，把文件继续分给其他人。这场诉讼把大公司如何取得数据的旧问题，推到了新的量级。 关键结论 据 TorrentFreak 转述的最新法庭文件，Meta 通过 BitTorrent 从安娜的档案（Anna's Archive）下载了 333 TiB 的盗版电子书，并通过做种上传了 82 TiB。",
        "date": "2026-12-22",
        "section": "科技",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "Meta",
          "版权",
          "安娜的档案"
        ]
      },
      {
        "slug": "c-2026-12-22-taiwan-migrant-caregivers",
        "title": "长照缺口下的「弱弱相残」：台湾外籍看护上街，雇主在对面喊「滚出去」",
        "dek": "把外籍家事移工排除在《劳基法》之外，省下的是一个个家庭的照护费用，代价却由最虚弱的人共同承担。",
        "excerpt": "这篇在做什么 一边是要求法定假期的外籍看护，一边是担心失去照护的失能者家庭。端传媒记录下台北车站前面对面的两场游行：他们争的是同一套长照制度留下的缺口，却被摆成了彼此的敌人。 关键结论 12 月 20 日，台湾照顾劳动产业工会（SBIPT）在台北车站发起游行，提出五大诉求：把外籍家事移工纳入《劳基法》、明定工时上限与休息时间、保障休假并惩罚阻挠者、给予公平薪资，以及把她们纳入长照体系并配置替代人力。",
        "date": "2026-12-22",
        "section": "社会",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "长照",
          "移工",
          "台湾"
        ]
      },
      {
        "slug": "paper-2612-18102",
        "title": "CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery",
        "dek": "LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is lim…",
        "excerpt": "这篇在做什么 LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is limited by its data sources: evaluations on known CVEs risk pre-training contamination, and existing synthetic corpo",
        "date": "2026-12-22",
        "section": "综合",
        "arxiv": "2612.18102",
        "tags": [
          "ai生成",
          "论文",
          "llm-agents",
          "agentic-vulnerability-discovery",
          "pre-training-contamination"
        ]
      },
      {
        "slug": "paper-2612-19990",
        "title": "Can Video Generation Models Really Learn to Reason?",
        "dek": "Recent studies suggest that pretrained video generation models already have visual reasoning potential, and apply post-t…",
        "excerpt": "这篇在做什么 Recent studies suggest that pretrained video generation models already have visual reasoning potential, and apply post-training to develop generalizable reasoning. Yet a core question remains: can video generation models really learn",
        "date": "2026-12-22",
        "section": "综合",
        "arxiv": "2612.19990",
        "tags": [
          "ai生成",
          "论文",
          "pretrained-video-generation-models",
          "visual-reasoning",
          "post-training"
        ]
      },
      {
        "slug": "paper-2612-34071",
        "title": "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation",
        "dek": "Real-world trial and error is costly, limiting opportunities for robots to acquire experience.",
        "excerpt": "这篇在做什么 Real-world trial and error is costly, limiting opportunities for robots to acquire experience. We present CoSiT, a real-to-sim-to-real framework in which an agent policy evolves through varied simulated trials and uses the resulting ",
        "date": "2026-12-22",
        "section": "综合",
        "arxiv": "2612.34071",
        "tags": [
          "ai生成",
          "论文",
          "vision-language-agent",
          "autoregressive-video-diffusion-renderer",
          "lpips"
        ]
      },
      {
        "slug": "paper-2612-34628",
        "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
        "dek": "Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the…",
        "excerpt": "这篇在做什么 Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the same cost. For a team, intelligence lies as much in organizing the work as in doing it. Yet most multi-agent sys",
        "date": "2026-12-22",
        "section": "综合",
        "arxiv": "2612.34628",
        "tags": [
          "ai生成",
          "论文",
          "language-model-agents",
          "multi-agent-systems",
          "self-managing-agent-teams"
        ]
      },
      {
        "slug": "w-2026-12-22-anthropic-biology-conjectures",
        "title": "Anthropic 让 Claude 提出 250 多个生物学猜想，生物学家为何不安",
        "dek": "比「AI 能不能提出好问题」更现实的分歧是：谁来验证，以及提出问题的公司是否也在替学界挑选下一步方向。",
        "excerpt": "这篇在做什么 一家 AI 公司宣布拿出最多 1 亿美元，请科学家验证模型提出的生物学猜想。MIT 科技评论记录下实验室里的两种情绪：机会难得，以及方向和话语权是否会让公司拿走的不安。 关键结论 Anthropic 上周四公布了 250 多条由 Claude 检查基因组数据后写出的「科学猜想」，公司形容它们新颖、不寻常或前所未有，话题从鲨鱼基因到自身免疫疾病。",
        "date": "2026-12-22",
        "section": "AI",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "AI",
          "生物学",
          "Anthropic"
        ]
      },
      {
        "slug": "w-2026-12-22-congress-ai-chip-act",
        "title": "美国国会通过 AI 芯片出口管制新法，白宫对华售芯裁量权被收紧",
        "dek": "美国对华芯片管制最敏感的开关原本握在白宫手里，这部法案想把它拆成一套更难绕开的程序。",
        "excerpt": "这篇在做什么 这项跨党派法案在参众两院过关，接下来只等总统签字。它没有把出口管制写死成一张清单，而是把位置验证、去向数据库和向国会通报的义务，塞进未来每一笔敏感的 AI 芯片交易。 关键结论 参议院周日以无异议方式通过，众议院周一一致通过《出口管制现代化法案》。法案由共和党参议员 Tom Cotton 提出，Warren、Schumer 等两党议员联署；目前已移交白宫，特朗普尚未表态是否签署。",
        "date": "2026-12-22",
        "section": "政治",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "芯片",
          "出口管制",
          "美国国会"
        ]
      },
      {
        "slug": "w-2026-12-22-technocommunitarianism",
        "title": "「技术社群主义」：奥黛丽·唐等人为 AI 提出第三条路",
        "dek": "当 OpenAI 式的「富足」叙事遇上 46 比 1 的地方公投，「技术社群主义」试图把争论从要不要 AI 转向 AI 该属于谁。",
        "excerpt": "这篇在做什么 面对选民用选票对数据中心说「不」，作者们没有在「加速」与「抵抗」之间站队，而是提出第三条路：把 AI 嵌回家庭、工会、教会、学校和地方共同体，让技术方向由社区来决定。 关键结论 文章开篇写 2026 年最大的政治海啸未必是蓝营的：全美 47 个关于数据中心的公投中，46 个选择了限制。NBC 的出口民调里，多数受访者说 AI 与数据中心是其投票中的重要议题，并以 2 比 1 认为 AI 更可能伤害而非帮助他们的生活与社区。",
        "date": "2026-12-22",
        "section": "ideas",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "技术治理",
          "共同体",
          "政治哲学"
        ]
      },
      {
        "slug": "w-2026-12-22-whole-brain-models",
        "title": "全脑模型：把情绪与意识写进一张会运转的动态地图",
        "dek": "全脑建模最吸引人的地方不是「读心」，而是它试图把神经科学从画地图推进到做因果实验。",
        "excerpt": "这篇在做什么 如果把大脑当成一整台可以模拟的机器，我们也许能问：改变哪一个参数，抑郁、成瘾或意识状态会随之改变？两位神经科学家勾勒了这条路的野心，也列出了它的边界。 关键结论 作者是 Morten L. Kringelbach 和 Gustavo Deco。所谓 whole-brain modelling，结合全脑活动与解剖结构，用生物学、数学和物理学的原理构造具有因果解释力的计算模型，因此可以在模型里做「干预」、再观察后果。",
        "date": "2026-12-22",
        "section": "science",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "神经科学",
          "意识",
          "全脑模型"
        ]
      }
    ]
  }
];
