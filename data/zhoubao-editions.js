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
        "section": "中文热点",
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
        "section": "中文热点",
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
        "section": "中文热点",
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
        "section": "中文热点",
        "arxiv": "",
        "tags": [
          "ai生成",
          "中文热点",
          "科技"
        ]
      },
      {
        "slug": "paper-2611-24578",
        "title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization",
        "dek": "摘要（arXiv 原文） Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward the model itself. However, existing RSI still faces key challenges, including harness-bound gains that stay outs",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.24578",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐",
          "论文/recursive-self-improvement",
          "论文/recursive-harness-internalization",
          "论文/basersi"
        ]
      },
      {
        "slug": "paper-2611-32172",
        "title": "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?",
        "dek": "摘要（arXiv 原文） MediaStormBench is a multimodal benchmark for real-world film and television production, with each subset d…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） MediaStormBench is a multimodal benchmark for real-world film and television production, with each subset drawn from MediaStorm's day-to-day work. We release its first subset, MediaStormBench-CameraLog (CameraLogBench), ",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.32172",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐"
        ]
      },
      {
        "slug": "paper-2611-34043",
        "title": "WISER-RL: A Wake-Sleep Learning Mechanism for Robot Reinforcement Learning from One Demonstration",
        "dek": "摘要（arXiv 原文） A robot learning from one human demonstration may rarely succeed on its own, leaving reinforcement learning…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） A robot learning from one human demonstration may rarely succeed on its own, leaving reinforcement learning (RL) with little reward feedback. We introduce WISER-RL ({W}ake--sleep policy improvement loop, {I}mitation, and",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.34043",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐"
        ]
      },
      {
        "slug": "paper-2611-34703",
        "title": "Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning",
        "dek": "摘要（arXiv 原文） Mixed-task reinforcement learning (MixRL) directly trains a unified policy across domains to continually ex…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） Mixed-task reinforcement learning (MixRL) directly trains a unified policy across domains to continually expand agent capabilities without training separate specialists or requiring an extra distillation stage. Despite i",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.34703",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐",
          "论文/mixed-task-reinforcement-learning",
          "论文/mixrl",
          "论文/unified-policy"
        ]
      },
      {
        "slug": "paper-2611-35081",
        "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
        "dek": "摘要（arXiv 原文） World-action models promise to turn predictive scene representations directly into driving decisions.",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） World-action models promise to turn predictive scene representations directly into driving decisions. Deploying these models on real vehicles requires processing multi-camera context and long-horizon dynamics within the ",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.35081",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐"
        ]
      },
      {
        "slug": "paper-2611-36088",
        "title": "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
        "dek": "摘要（arXiv 原文） Short-term visual quality and action following offer limited evidence of whether an interactive world model…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） Short-term visual quality and action following offer limited evidence of whether an interactive world model remains reliable during extended use. We introduce LongWM-Bench, a benchmark of 300 tasks with target rollout du",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.36088",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐",
          "论文/interactive-world-models",
          "论文/longwm-bench",
          "论文/target-rollout-durations"
        ]
      },
      {
        "slug": "paper-2611-36826",
        "title": "More Informed Teachers, Less Reliable Supervision: An Empirical Analysis of Privileged On-Policy Distillation for Retrieval-Augmented Generation",
        "dek": "摘要（arXiv 原文） On-policy distillation (OPD) trains a student by asking a teacher to score the student's own generated resp…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） On-policy distillation (OPD) trains a student by asking a teacher to score the student's own generated response. Privileged OPD additionally gives the teacher gold answers or supporting evidence, with the natural expecta",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.36826",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐",
          "论文/on-policy-distillation",
          "论文/privileged-opd",
          "论文/supervised-fine-tuning"
        ]
      },
      {
        "slug": "paper-2611-37375",
        "title": "LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model",
        "dek": "摘要（arXiv 原文） A visual agent acts on what it sees, and needs to observe at each step to make fast and scene-grounded deci…",
        "excerpt": "这篇在做什么 摘要（arXiv 原文） A visual agent acts on what it sees, and needs to observe at each step to make fast and scene-grounded decisions. However, existing System-1 decision models risk disrupting visual-semantic representations through reused ",
        "date": "2026-11-30",
        "section": "论文/每日推荐",
        "arxiv": "2611.37375",
        "tags": [
          "ai生成",
          "论文",
          "论文/每日推荐",
          "论文/open-vocabulary-multimodal-system-1-decision-models",
          "论文/probability-distribution-over-natural-language-options",
          "论文/single-forward-pass"
        ]
      },
      {
        "slug": "w-2611-ai-learns",
        "title": "AI 从我们身上学习，那我们怎么向 AI 学习？",
        "dek": "AI 的解释不该只是「因为模型这么说」，而要是人能用上的理由。",
        "excerpt": "这篇在讲什么 文章从「AI 从人类数据中学习」这个常见说法出发，反过来问：人类能不能从 AI 的推理过程中学到东西？记者走访了做可解释性研究的团队，他们的目标不是让模型更会说话，而是让模型的结论可被人类核查。 关键信息 重点不在「模型说了什么」，而在「凭什么这样说」。 可解释性工具正在从研究演示走向可用的产品形态。 文章提醒：解释本身也要被评估，否则容易变成另一种包装。 为什么值得看 它把「解释」当成工程问题而不是哲学问题，适合关心 AI 可信度、以及人和模型如何协作的人。",
        "date": "2026-11-30",
        "section": "外网热点",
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
        "section": "外网热点",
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
        "section": "外网热点",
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
        "section": "外网热点",
        "arxiv": "",
        "tags": [
          "ai生成",
          "外网热点",
          "政治"
        ]
      }
    ]
  }
];
