import { publicAssetUrl } from "../lib/assets";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  FileText,
  GitBranch,
  Layers,
  RotateCcw,
  SplitSquareHorizontal,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  ProjectNavItem,
  ProjectStickyNav,
  PROJECT_NAV_THEMES,
} from "../components/ProjectStickyNav";
import { OptimizedImage } from "../components/OptimizedImage";
import { Reveal } from "../components/Reveal";

const LOGICWEAVER_NAV_ITEMS: ProjectNavItem[] = [
  { id: "user-problem", label: "01 用户场景" },
  { id: "competitive", label: "02 竞品分析" },
  { id: "concept", label: "03 信息架构" },
  { id: "interaction", label: "04 交互设计" },
  { id: "mvp", label: "05 MVP 范围" },
  { id: "prototype", label: "06 原型迭代" },
  { id: "role", label: "07 个人贡献" },
  { id: "next", label: "08 后续探索" },
];

/**
 * LogicWeaver 设计素材路径配置
 */
const LOGICWEAVER_MEDIA = {
  heroWorkspace: publicAssetUrl("assets/aistudio/____60210af4.png"),
  infoUnitDetail: publicAssetUrl("assets/aistudio/Level3_4ed93913.png"),
  semanticZoomLevels: {
    1: publicAssetUrl("assets/aistudio/Level1_699e1cde.png"),
    2: publicAssetUrl("assets/aistudio/Level2_7c1a893d.png"),
    3: publicAssetUrl("assets/aistudio/Level3_4ed93913.png"),
  } as Record<ZoomLevel, string>,
  reasoningViews: {
    timeline: publicAssetUrl("assets/aistudio/______6779f478.png"),
    conflict: publicAssetUrl("assets/aistudio/_____8e17fbbe.png"),
    hypothesis: publicAssetUrl("assets/aistudio/_____aa619a0d.png"),
  },
  prototypeWorkspace: publicAssetUrl(
    "assets/aistudio/workspace-agent-investigation_a12f57df.jpeg"
  ),
  langfuseTrace: publicAssetUrl("assets/aistudio/image_0ba4fd56.png"),
};

const RENTAL_CASE_PAIRS = [
  {
    material: "租赁合同",
    question: "押金退还与租赁关系的约定是什么？",
    accent: "text-[#A8D56C]",
  },
  {
    material: "双方陈述、沟通记录",
    question: "双方分别如何解释空置与损失？",
    accent: "text-[#EDF0F2]",
  },
  {
    material: "接租、入住及另签合同的记录",
    question: "这些事件分别何时发生，是否支持当前判断？",
    accent: "text-[#A79AF4]",
  },
  {
    material: "损失相关材料",
    question: "是否存在可支持损失主张的证据？",
    accent: "text-[#E5A85F]",
  },
] as const;

const USER_PROBLEMS = [
  {
    num: "01",
    title: "01｜工作空间分散",
    body: "文书、法条检索与证据对比分布在不同工具中，频繁切换打断分析思路。",
    designNeed: "对应需求：统一工作空间",
    accent: "text-[#A8D56C]",
    quote: null,
  },
  {
    num: "02",
    title: "02｜跨材料关联与核验成本高",
    body: "需要从大量材料中发现关联线索，并逐项核验陈述与客观材料之间的一致性。",
    designNeed: "对应需求：AI 检索与关联",
    accent: "text-[#A79AF4]",
    quote: {
      speaker: "访谈原声 · 小张（实习律师）",
      text: "“我希望 AI 能帮我找证据之间的矛盾或者按照一定规则整理材料，因为有时候当事人提供的证据非常多，会有几百页甚至上千页的情况，这时候人力去对是非常吃力的。”",
    },
  },
  {
    num: "03",
    title: "03｜AI 分析过于笼统",
    body: "通用 AI 的概括性回答难以满足具体事实与证据关系的分析需求，输出缺乏出处与依据。",
    designNeed: "对应需求：可追溯和可修改的论证结构",
    accent: "text-[#E5A85F]",
    quote: {
      speaker: "访谈原声 · 实务调研",
      text: "“很多时候 AI 对我要找的案件情况没有完全理解，它给我找的都是非常笼统的总结，并不能体现出法院的裁判逻辑。”",
    },
  },
] as const;

const REASONING_HABITS = [
  {
    index: "01",
    title: "从高确定性信息出发构建推理",
    detail: "优先锚定合同、流水、客观时间点等确定事实，再逐步向外扩展推断。",
    implication: "→ 需要独立、可定位来源的结构化信息单元",
    tone: "text-[#A8D56C]",
  },
  {
    index: "02",
    title: "以图结构组织多分支关联",
    detail: "围绕多方陈述、争点与反证并行推进，适配网状关联和局部推翻。",
    implication: "→ 需要非线性的关系画布，而非单向文本流",
    tone: "text-[#A79AF4]",
  },
  {
    index: "03",
    title: "推理路径保持可回溯与可修改",
    detail: "新证据出现或事实被推翻时，能够回退步骤并追溯每个判断的依据。",
    implication: "→ 需要显式记录推导依据、状态与人工修订权",
    tone: "text-[#E5A85F]",
  },
  {
    index: "04",
    title: "法律条文与事实的层级化呈现",
    detail: "将请求权基础、法条适用条件与具体证据材料分层对应查看。",
    implication: "→ 需要按任务尺度逐层展开的卡片信息密度",
    tone: "text-[#EDF0F2]",
  },
] as const;

const JOURNEY_STAGES = [
  {
    step: "01",
    title: "案情理解",
    highlighted: false,
    detail: "",
  },
  {
    step: "02",
    title: "证据收集与筛选",
    highlighted: false,
    detail: "",
  },
  {
    step: "03",
    title: "证据结构化整理",
    highlighted: true,
    detail: "将分散材料转化为可管理、可引用的信息，建立事实与证据的对应关系。",
  },
  {
    step: "04",
    title: "推理构建",
    highlighted: true,
    detail: "围绕具体争点提出假设，组织支持、反对及关联材料。",
  },
  {
    step: "05",
    title: "反向检验",
    highlighted: true,
    detail: "检查论证漏洞、识别证据缺口，并根据新发现修正已有判断。",
  },
  {
    step: "06",
    title: "证据与诉讼材料产出",
    highlighted: false,
    detail: "",
  },
] as const;

const COMPETITIVE_MATRIX = [
  {
    name: "Casefleet",
    url: "https://www.casefleet.com/",
    category: "法律业务竞品",
    positioning: "法律案件事实管理",
    organization: "案件事实、时间、人物、争点",
    aiCapability: "文档分析、候选事实提取",
    takeaway: "结构化事实及证据核验",
  },
  {
    name: "iCourt Alpha",
    url: "https://www.icourt.cc/",
    category: "法律业务竞品",
    positioning: "法律实务工作平台",
    organization: "标签化证据、案件大事记、关系图",
    aiCapability: "AlphaGPT 案情分析、类案与法条检索",
    takeaway: "国内法律业务中的证据整理和交付",
  },
  {
    name: "Heptabase",
    url: "https://heptabase.com/",
    category: "交互参考",
    positioning: "可视化知识管理",
    organization: "自由画布、知识卡片、分组和连线",
    aiCapability: "知识理解、总结、问答",
    takeaway: "信息单元与非线性组织",
  },
  {
    name: "Miro",
    url: "https://miro.com/",
    category: "交互参考",
    positioning: "团队协作白板",
    organization: "自由画布、多种可编辑对象",
    aiCapability: "画布内容分析、视觉布局理解与生成",
    takeaway: "视觉上下文理解及画布内 AI 协作",
  },
] as const;

const INFO_MODEL_OBJECTS = [
  {
    id: "material",
    name: "案件材料",
    definition: "原始合同、沟通记录、流水及陈述，为信息提供出处",
    tone: "text-[#EDF0F2]",
  },
  {
    id: "infounit",
    name: "InfoUnit",
    definition: "基于案件主题的最小可独立操作、引用的信息单位",
    tone: "text-[#A8D56C]",
  },
  {
    id: "relation",
    name: "Relation",
    definition: "表达信息之间的支持、冲突、时序及关联关系",
    tone: "text-[#A8D56C]",
  },
  {
    id: "issue",
    name: "Issue",
    definition: "组织当前调查目标及相关信息",
    tone: "text-[#EDF0F2]",
  },
  {
    id: "hypothesis",
    name: "Hypothesis",
    definition: "保存需要检验的命题",
    tone: "text-[#A79AF4]",
  },
  {
    id: "gap",
    name: "Evidence Gap",
    definition: "标记仍需取得的关键材料或核验条件",
    tone: "text-[#E5A85F]",
  },
] as const;

interface IaNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  tone: "green" | "purple" | "amber" | "neutral";
  roleNote: string;
}

const IA_NODES: IaNodeSpec[] = [
  {
    id: "material",
    label: "案件材料",
    sublabel: "原始合同 · 沟通记录 · 流水 · 陈述",
    tone: "neutral",
    roleNote: "原始合同、沟通记录、流水及陈述，为信息提供出处与原文位置定位。",
  },
  {
    id: "infounit",
    label: "InfoUnit / 信息单元",
    sublabel: "基于案件主题的最小可独立操作、引用的信息单位",
    tone: "green",
    roleNote: "保留原文溯源定位；当事人的主张本身也可以作为有来源的信息记录，再结合证据核验。",
  },
  {
    id: "relation",
    label: "Relation / 信息关系",
    sublabel: "支持 · 冲突 · 时序 · 关联",
    tone: "green",
    roleNote: "表达信息之间的支持、冲突、时序及关联关系，在画布与三种推理视图间共享同步。",
  },
  {
    id: "issue",
    label: "Issue / 争议问题",
    sublabel: "组织当前调查目标及相关信息",
    tone: "neutral",
    roleNote: "锚定当前调查目标，组织相关 InfoUnit、待检验命题与证据缺口。",
  },
  {
    id: "hypothesis",
    label: "Hypothesis / 待验证假设",
    sublabel: "保存需要检验的命题",
    tone: "purple",
    roleNote: "保存需要检验的命题，其是否成立须结合支持、反证与缺失材料进行核验。",
  },
  {
    id: "gap",
    label: "Evidence Gap / 证据缺口",
    sublabel: "标记仍需取得的关键材料或核验条件",
    tone: "amber",
    roleNote: "标记当前论证链中仍需取得的关键材料或核验条件，指引下一步调查。",
  },
];

const WORKSPACE_ANNOTATIONS = [
  {
    num: "01",
    area: "顶部导航区",
    description: "切换当前调查的争议问题，并查看当前调查状态。",
    posClass: "left-[56%] top-[4.2%]",
    lineClass: "right-full top-1/2 -translate-y-1/2 w-4 sm:w-6 h-px",
  },
  {
    num: "02",
    area: "案件材料区",
    description: "搜索、浏览和上传案件原始材料，为信息提取与证据核验提供来源。",
    posClass: "left-[9%] top-[73.5%]",
    lineClass: "bottom-full left-1/2 -translate-x-1/2 w-px h-3 sm:h-4",
  },
  {
    num: "03",
    area: "自由推理画布",
    description: "在同一空间中组织 InfoUnit、信息关系与待验证判断，查看案件事实之间的联系及 AI 调查结果。",
    posClass: "left-[61%] top-[27%]",
    lineClass: "right-full top-1/2 -translate-y-1/2 w-4 sm:w-6 h-px",
  },
  {
    num: "04",
    area: "信息节点详情卡",
    description: "查看单条信息的结构化字段、案件角色、陈述类型及原文引文，支持定位来源并核验。",
    posClass: "left-[49.5%] top-[74%]",
    lineClass: "right-full top-1/2 -translate-y-1/2 w-3 sm:w-5 h-px",
  },
  {
    num: "05",
    area: "右侧详情与 Agent 调查面板",
    description: "在对象详情与 Agent 调查之间切换；查看对象信息、调查结论、证据缺口、假设状态、工具调用及变更记录，并可撤销本轮更新。",
    posClass: "left-[73.5%] top-[18%]",
    lineClass: "left-full top-1/2 -translate-y-1/2 w-3 sm:w-5 h-px",
  },
] as const;

const COLLAB_WORKFLOW_STAGES = [
  {
    stage: "01 输入材料",
    userTask: "导入案件文档与记录",
    aiSupport: "接收原始材料",
    tone: "text-[#EDF0F2]",
  },
  {
    stage: "02 整理信息",
    userTask: "阅读、筛选、核对并在画布组织信息",
    aiSupport: "提取 InfoUnit、建立来源定位及候选关系",
    tone: "text-[#A8D56C]",
  },
  {
    stage: "03 推进分析",
    userTask: "围绕争议问题提出调查目标",
    aiSupport: "检索证据，提出候选关联、冲突及证据缺口",
    tone: "text-[#A79AF4]",
  },
  {
    stage: "04 检查与修正",
    userTask: "查看论证依据，修改信息、关系或判断",
    aiSupport: "将调查结果写入工作区，保留来源与变更记录",
    tone: "text-[#E5A85F]",
  },
  {
    stage: "05 继续调查",
    userTask: "基于当前分析提出下一轮问题",
    aiSupport: "读取更新后的工作区继续分析",
    tone: "text-[#A8D56C]",
  },
] as const;

type ZoomLevel = 1 | 2 | 3;
type ReasoningViewId = "timeline" | "conflict" | "hypothesis";
type ConflictStatus = "pending" | "staged" | "rejected" | "confirmed";
type HypothesisCandidateStatus = "proposed" | "accepted" | "revised";

export function LogicWeaverProject() {
  const [selectedIaId, setSelectedIaId] = useState<string>("infounit");
  const [activeAnnotationNum, setActiveAnnotationNum] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>(2);
  const [activeView, setActiveView] = useState<ReasoningViewId>("timeline");
  const [conflictStatus, setConflictStatus] = useState<ConflictStatus>("pending");
  const [wipePercent, setWipePercent] = useState<number>(54);
  const [hypothesisCandidateStatus, setHypothesisCandidateStatus] =
    useState<HypothesisCandidateStatus>("proposed");
  const interactionRef = useRef<HTMLElement | null>(null);
  const [shouldPrefetchInteraction, setShouldPrefetchInteraction] = useState(false);
  const [prototypeImgFailed, setPrototypeImgFailed] = useState(false);

  useEffect(() => {
    const el = interactionRef.current;
    if (!el || shouldPrefetchInteraction) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldPrefetchInteraction(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 700) {
      setShouldPrefetchInteraction(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPrefetchInteraction(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldPrefetchInteraction]);

  const selectedIaNode = IA_NODES.find((item) => item.id === selectedIaId) || IA_NODES[1];

  return (
    <div className="w-full min-h-screen lw-grid-canvas text-[#EDF0F2] selection:bg-[#A8D56C] selection:text-[#090C11] relative overflow-x-clip flex flex-col">
      {/* Top Sticky Anchor Navigation */}
      <ProjectStickyNav
        backTo="/#work-logicweaver"
        items={LOGICWEAVER_NAV_ITEMS}
        theme={PROJECT_NAV_THEMES.logicweaver}
      />

      <main className="flex-1 w-full">
        {/* ═════════════════════════════════════════════════════════════
            00 ｜ HERO：产品概述
           ═════════════════════════════════════════════════════════════ */}
        <section className="w-full relative">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 62% 52% at 72% 35%, rgba(226, 232, 240, 0.055) 0%, transparent 72%)",
            }}
          />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 relative z-10 lw-enter">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Typography & Core Narrative */}
              <div className="lg:col-span-5 space-y-6">
                <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                  LogicWeaver · 人机协同推理工作台
                </div>

                <div className="space-y-2.5">
                  <div className="text-lg sm:text-xl font-display font-bold tracking-tight text-[#A0AAB4]">
                    LogicWeaver
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-editorial-cn font-bold tracking-tight text-[#EDF0F2] leading-[1.18] text-balance">
                    法律案件 AI 推理辅助工作台
                  </h1>
                </div>

                <p className="text-base sm:text-[17px] text-[#EDF0F2]/90 leading-[1.75] max-w-xl font-normal">
                  帮助法律实务人员从大量案件材料中提取、组织和核验证据，并与 AI 在同一自由画布中持续推进推理。让案件中的事实关系、当前判断及待解决的问题<span className="text-[#A8D56C] font-medium">可见、可追溯、可修正</span>。
                </p>

                <div className="pt-4 border-t border-white/12 space-y-2 text-xs">
                  <div className="text-[#A0AAB4] font-mono">
                    团队项目 · 交互设计 · AI Agent · 2026.3—2026.4
                  </div>
                  <div className="text-[#EDF0F2]/85 leading-relaxed">
                    <span className="text-[#A8D56C] font-medium">个人贡献：</span>
                    团队产品定位与交互方案；个人原型搭建及 Agent 工作流迭代。
                  </div>
                </div>
              </div>

              {/* Right Column: High-fidelity Workspace Design Frame */}
              <div className="lg:col-span-7">
                <figure className="space-y-3">
                  <div className="rounded-2xl lw-silver-frame lw-silver-shimmer overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#0B0E14]/90 border-b border-white/12 flex items-center justify-between gap-3 text-[11px] font-mono text-[#A0AAB4]">
                      <span className="truncate text-[#EDF0F2]">
                        LogicWeaver 工作台主界面
                      </span>
                      <span className="text-[#D4DAE2] whitespace-nowrap shrink-0">
                        界面设计
                      </span>
                    </div>

                    <div className="bg-[#090C11]">
                      <OptimizedImage
                        src={LOGICWEAVER_MEDIA.heroWorkspace}
                        alt="LogicWeaver · 高保真工作台界面设计"
                        priority
                        disableLoadFade
                        placeholderTone="dark"
                        sizes="(max-width: 1024px) 94vw, 660px"
                        className="w-full h-auto block object-contain"
                      />
                    </div>
                  </div>

                  <figcaption className="text-xs text-[#A0AAB4] flex items-center justify-between gap-3 px-1">
                    <span>LogicWeaver 高保真工作台界面设计</span>
                    <span className="text-[#D4DAE2]">界面设计</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
          <div className="lw-silver-divider w-full" />
        </section>

        {/* Main Content Sections Container */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-14 sm:space-y-16">
          {/* ═════════════════════════════════════════════════════════════
              01 ｜ 用户场景与需求
             ═════════════════════════════════════════════════════════════ */}
          <section id="user-problem" className="space-y-14 scroll-mt-20">
            {/* 开场：用户面对的工作 */}
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                01 / USER & PROBLEM
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                用户场景与需求
              </h2>
              <p className="text-base sm:text-[17px] text-[#EDF0F2]/90 leading-[1.75]">
                法律实务人员需要阅读合同、聊天记录、流水及当事人陈述，从中找出与争议相关的信息，再交叉核对证据、建立论证并寻找可能的反证。随着新材料出现，原有判断还需要不断调整。
              </p>
            </div>

            {/* 典型案例：租赁押金争议｜案例示意 */}
            <Reveal className="space-y-5 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#A8D56C]">
                    典型案例 · 案例示意
                  </div>
                  <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#EDF0F2]">
                    租赁押金争议｜案例示意
                  </h3>
                </div>
                <span className="text-xs text-[#A0AAB4]">
                  材料与待核查问题对应关系
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                <div className="lg:col-span-5 pl-4 border-l-2 border-[#A8D56C]/60 space-y-2.5">
                  <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                    一位实习律师正在整理租赁纠纷材料。租客要求退还押金，并认为房东没有实际损失；另一方则主张存在房屋空置及相关损失。材料中还涉及寻找接租者、接租者入住和另签合同等信息。
                  </p>
                  <div className="text-[11px] font-mono text-[#A0AAB4]">
                    案例示意：仅呈现材料梳理结构，不含具体金额、日期或法律结论
                  </div>
                </div>

                <div className="lg:col-span-7 border-y border-white/12 divide-y divide-white/10">
                  {RENTAL_CASE_PAIRS.map((row) => (
                    <div
                      key={row.material}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className={`sm:col-span-5 text-xs sm:text-[13px] font-medium ${row.accent}`}>
                        {row.material}
                      </div>
                      <div className="sm:col-span-7 text-xs sm:text-[13px] text-[#EDF0F2]/88 leading-relaxed">
                        {row.question}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 目标用户画像 */}
            <Reveal className="space-y-5 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/12">
                <h3 className="text-base sm:text-lg font-display font-semibold text-[#EDF0F2]">
                  目标用户
                </h3>
                <span className="text-xs text-[#A0AAB4]">
                  参与复杂案件材料整理与分析的法律实务人员
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 lg:divide-x divide-white/10 pb-6 border-b border-white/12">
                <div className="lg:col-span-5 lg:pr-8 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg lw-silver-frame-subtle flex items-center justify-center shrink-0">
                    <span className="font-editorial-cn font-bold text-base text-[#EDF0F2]">
                      张
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="text-lg font-semibold text-[#EDF0F2]">
                        小张
                      </span>
                      <span className="text-xs font-mono text-[#A8D56C]">
                        典型角色 · 实习律师
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                      高频处理百页级案卷材料整理、证据核对与争点梳理任务。
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pl-8 space-y-4">
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-[#A8D56C]">
                      核心用户群体
                    </div>
                    <div className="text-base font-semibold text-[#EDF0F2]">
                      律师、实习律师与法律研究员
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs sm:text-[13px]">
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-[#A0AAB4]">任务目标</div>
                      <p className="text-[#EDF0F2]/85 leading-relaxed">
                        从多源、碎片化且具对抗性的材料中梳理事实关系，形成可核验的论证链。
                      </p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-[#A0AAB4]">材料特征</div>
                      <p className="text-[#EDF0F2]/85 leading-relaxed">
                        跨媒介、多来源混合输入（合同、笔录、聊天记录、转账流水及现场照片）。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 三类痛点与对应需求（真实访谈原声紧邻对应痛点） */}
            <Reveal className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base sm:text-lg font-display font-semibold text-[#EDF0F2]">
                  核心痛点与对应产品需求
                </h3>
                <span className="text-xs text-[#A0AAB4]">
                  痛点 → 访谈原声 → 产品需求
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/10">
                {USER_PROBLEMS.map((item) => (
                  <article
                    key={item.num}
                    className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className={`font-mono text-xs font-semibold ${item.accent}`}>
                        {item.title}
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#A0AAB4] leading-relaxed">
                        {item.body}
                      </p>
                      {item.quote && (
                        <blockquote className="pl-3.5 border-l-2 border-white/25 space-y-1 py-0.5">
                          <div className="text-[11px] font-mono text-[#D4DAE2]">
                            {item.quote.speaker}
                          </div>
                          <p className="text-xs text-[#EDF0F2]/85 leading-relaxed">
                            {item.quote.text}
                          </p>
                        </blockquote>
                      )}
                    </div>
                    <div className="pt-3 border-t border-white/10 text-xs font-medium text-[#EDF0F2]">
                      {item.designNeed}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            {/* 用户的推理行为与习惯 */}
            <Reveal className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/12">
                <h3 className="text-base sm:text-lg font-display font-semibold text-[#EDF0F2]">
                  用户的推理行为分析
                </h3>
                <span className="text-xs text-[#A0AAB4]">
                  决定信息结构与画布形态的关键依据
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {REASONING_HABITS.map((habit) => (
                  <div
                    key={habit.index}
                    className="pt-3 border-t border-white/15 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className={`text-[11px] font-mono font-semibold ${habit.tone}`}>
                        行为特征 {habit.index}
                      </div>
                      <h4 className="text-sm font-semibold text-[#EDF0F2] leading-snug">
                        {habit.title}
                      </h4>
                      <p className="text-xs text-[#A0AAB4] leading-relaxed">
                        {habit.detail}
                      </p>
                    </div>
                    <div className="text-[11px] text-[#D4DAE2]/90 leading-relaxed pt-2 border-t border-white/8">
                      {habit.implication}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* 六阶段用户旅程（突出第 3–5 阶段） */}
            <Reveal className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/12">
                <h3 className="text-lg sm:text-xl font-display font-semibold text-[#EDF0F2]">
                  六阶段用户旅程
                </h3>
                <span className="text-xs text-[#A0AAB4]">
                  重点聚焦第 3–5 阶段
                </span>
              </div>

              <div className="relative pt-2">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-4 right-4 top-[22px] h-px bg-white/12 z-0"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative z-10">
                  {JOURNEY_STAGES.map((stage, index) => (
                    <div
                      key={stage.step}
                      className={`rounded-xl p-4 flex flex-col gap-2.5 transition-colors ${
                        stage.highlighted
                          ? "lw-inverted-frame"
                          : "bg-[#0D1117]/80 border border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            stage.highlighted ? "text-[#134222] font-bold" : "text-[#8E99A6]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        {index < JOURNEY_STAGES.length - 1 && (
                          <ArrowRight
                            size={12}
                            className={`lg:hidden ${
                              stage.highlighted ? "text-[#134222]" : "text-white/20"
                            }`}
                          />
                        )}
                      </div>

                      <div
                        className={`text-sm font-semibold leading-snug ${
                          stage.highlighted ? "text-[#090C11]" : "text-[#9AA5B2]"
                        }`}
                      >
                        {stage.title}
                      </div>

                      {stage.detail && (
                        <p className="text-xs text-[#1D2530] leading-relaxed pt-2 border-t border-[#090C11]/15">
                          {stage.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Requirements Summary Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/12">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-[#A8D56C] tabular-nums mt-0.5">
                    01
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#EDF0F2]">统一工作空间</div>
                    <p className="text-xs text-[#A0AAB4] leading-relaxed">
                      整合原始材料、事实关系与论证判断，减少跨工具切换。
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-[#A79AF4] tabular-nums mt-0.5">
                    02
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#EDF0F2]">AI 检索与关联</div>
                    <p className="text-xs text-[#A0AAB4] leading-relaxed">
                      辅助从多源材料中提取信息并发现支持、冲突与证据缺口。
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-[#E5A85F] tabular-nums mt-0.5">
                    03
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#EDF0F2]">可追溯和可修改的论证结构</div>
                    <p className="text-xs text-[#A0AAB4] leading-relaxed">
                      保留原文定位与来源依据，允许用户直接编辑与撤销更新。
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              02 ｜ 竞品分析与产品机会
             ═════════════════════════════════════════════════════════════ */}
          <section id="competitive" className="space-y-12 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                02 / COMPETITIVE ANALYSIS
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                竞品分析与产品机会
              </h2>
              <div className="inline-block font-mono text-xs text-[#E5A85F]">
                补充竞品对照｜依据截至 2026 年 4 月 30 日的公开产品能力
              </div>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                为进一步定位 LogicWeaver 的产品空间，以下对照两类参考对象：前两者（Casefleet、iCourt Alpha）为<span className="text-[#A8D56C] font-medium">法律业务竞品</span>，关注法律实务中的事实管理与证据交付；后两者（Heptabase、Miro）为<span className="text-[#A79AF4] font-medium">交互参考</span>，关注自由画布上的非线性信息组织与 AI 上下文协作。
              </p>
            </div>

            {/* 四产品横向对照矩阵（移动端支持横向滚动） */}
            <Reveal className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#A0AAB4] pb-2 border-b border-white/12">
                <span>四产品横向对照矩阵</span>
                <span>法律业务竞品（01–02） · 交互参考（03–04）</span>
              </div>

              <div className="overflow-x-auto lw-silver-frame rounded-2xl bg-[#0B0E14]/90">
                <table className="w-full min-w-[760px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-[11px] font-mono text-[#A0AAB4] bg-[#111620]">
                      <th className="py-3.5 px-4 font-semibold w-[160px]">产品</th>
                      <th className="py-3.5 px-4 font-semibold w-[140px]">定位</th>
                      <th className="py-3.5 px-4 font-semibold w-[200px]">信息组织</th>
                      <th className="py-3.5 px-4 font-semibold w-[220px]">AI 能力</th>
                      <th className="py-3.5 px-4 font-semibold">主要设计启发</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs sm:text-[13px]">
                    {COMPETITIVE_MATRIX.map((item) => {
                      const isLegal = item.category === "法律业务竞品";
                      return (
                        <tr
                          key={item.name}
                          className="hover:bg-white/[0.03] transition-colors align-top"
                        >
                          <td className="py-4 px-4 space-y-1.5">
                            <div className="flex items-center gap-2">
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#EDF0F2] hover:text-[#A8D56C] transition-colors"
                              >
                                <span>{item.name}</span>
                                <ExternalLink size={12} className="opacity-70" />
                              </a>
                            </div>
                            <div
                              className={`text-[10px] font-mono ${
                                isLegal ? "text-[#A8D56C]" : "text-[#A79AF4]"
                              }`}
                            >
                              {item.category}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-[#EDF0F2]/90 leading-relaxed">
                            {item.positioning}
                          </td>
                          <td className="py-4 px-4 text-[#A0AAB4] leading-relaxed">
                            {item.organization}
                          </td>
                          <td className="py-4 px-4 text-[#A0AAB4] leading-relaxed">
                            {item.aiCapability}
                          </td>
                          <td className="py-4 px-4 text-[#EDF0F2] font-medium leading-relaxed">
                            {item.takeaway}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* 产品机会 */}
            <Reveal delayMs={60} className="lw-inverted-frame lw-inverted-shimmer rounded-2xl px-6 sm:px-8 py-6 space-y-2.5">
              <div className="text-xs font-semibold text-[#134222]">
                产品机会
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-bold text-[#090C11] leading-snug">
                让画布成为人机共同推理的空间。
              </h3>
              <p className="text-sm sm:text-[15px] text-[#1D2530] leading-relaxed pt-1">
                用户通过自然语言、选择、排列和关联表达分析意图；AI 将检索结果、证据关系和待验证判断转化为可追溯、可编辑的信息结构。
              </p>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              03 ｜ 产品结构与信息架构
             ═════════════════════════════════════════════════════════════ */}
          <section id="concept" className="space-y-12 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                03 / CONCEPT & INFORMATION ARCHITECTURE
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                将案件材料转化为可操作、可追溯的推理对象
              </h2>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                原始材料经拆解形成 <span className="text-[#A8D56C] font-medium">InfoUnit</span>，保留来源定位；通过 <span className="text-[#A8D56C] font-medium">Relation</span> 建立事实关联，再围绕 <span className="text-[#EDF0F2] font-medium">Issue</span> 组织 <span className="text-[#A79AF4] font-medium">Hypothesis</span> 与 <span className="text-[#E5A85F] font-medium">Evidence Gap</span>。
              </p>
            </div>

            {/* 统一 6 对象定义矩阵 */}
            <Reveal className="border-y border-white/12 divide-y divide-white/10">
              {INFO_MODEL_OBJECTS.map((obj) => (
                <div
                  key={obj.id}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className={`sm:col-span-3 font-mono text-xs sm:text-sm font-semibold ${obj.tone}`}>
                    {obj.name}
                  </div>
                  <div className="sm:col-span-9 text-xs sm:text-sm text-[#EDF0F2]/88 leading-relaxed">
                    {obj.definition}
                  </div>
                </div>
              ))}
            </Reveal>

            {/* InfoUnit 信息模型交互图 + 信息节点详情图 */}
            <Reveal delayMs={60} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 8 cols: Interactive Information Architecture Diagram */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/12 text-xs font-mono">
                  <span className="text-[#EDF0F2]">信息架构关系图</span>
                  <span className="text-[#A0AAB4]">点击任意对象查看语义定位</span>
                </div>

                <div className="rounded-2xl lw-silver-frame lw-grid-sub p-4 sm:p-6 space-y-5">
                  {/* Tier 1: 案件材料 -> InfoUnit -> Relation */}
                  <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                    <button
                      type="button"
                      onClick={() => setSelectedIaId("material")}
                      className={`sm:col-span-3 text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selectedIaId === "material"
                          ? "bg-[#1D242D] border-[#EDF0F2]"
                          : "bg-[#0B0E14]/90 border-white/12 hover:border-white/30"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#EDF0F2]">
                        案件材料
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-1">
                        合同 · 记录 · 流水 · 陈述
                      </div>
                    </button>

                    <div className="hidden sm:flex sm:col-span-1 justify-center text-[#A8D56C]">
                      <ArrowRight size={15} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedIaId("infounit")}
                      className={`sm:col-span-3 text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selectedIaId === "infounit"
                          ? "bg-[#1D242D] border-[#A8D56C]"
                          : "bg-[#0B0E14]/90 border-[#A8D56C]/35 hover:border-[#A8D56C]"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#A8D56C]">
                        InfoUnit
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-1">
                        最小可独立引用信息单位
                      </div>
                    </button>

                    <div className="hidden sm:flex sm:col-span-1 justify-center text-[#A8D56C]">
                      <ArrowRight size={15} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedIaId("relation")}
                      className={`sm:col-span-3 text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selectedIaId === "relation"
                          ? "bg-[#1D242D] border-[#A8D56C]"
                          : "bg-[#0B0E14]/90 border-[#A8D56C]/35 hover:border-[#A8D56C]"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#A8D56C]">
                        Relation
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-1">
                        支持 · 冲突 · 时序 · 关联
                      </div>
                    </button>
                  </div>

                  {/* Connector Line downward */}
                  <div className="flex items-center justify-center">
                    <div className="h-5 w-px bg-white/18" />
                  </div>

                  {/* Tier 2: Issue Anchor */}
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setSelectedIaId("issue")}
                      className={`w-full sm:w-3/4 p-3.5 rounded-xl border text-center transition-colors cursor-pointer ${
                        selectedIaId === "issue"
                          ? "bg-[#1D242D] border-[#EDF0F2]"
                          : "bg-[#0B0E14]/90 border-white/15 hover:border-white/35"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#EDF0F2]">
                        Issue / 争议问题
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-0.5">
                        组织当前调查目标及相关信息
                      </div>
                    </button>
                  </div>

                  {/* Tier 3: Hypothesis & Evidence Gap */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedIaId("hypothesis")}
                      className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selectedIaId === "hypothesis"
                          ? "bg-[#1D242D] border-[#A79AF4]"
                          : "bg-[#0B0E14]/90 border-[#A79AF4]/35 hover:border-[#A79AF4]"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#A79AF4]">
                        Hypothesis
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-1">
                        保存需要检验的命题
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedIaId("gap")}
                      className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selectedIaId === "gap"
                          ? "bg-[#1D242D] border-[#E5A85F]"
                          : "bg-[#0B0E14]/90 border-[#E5A85F]/35 hover:border-[#E5A85F]"
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold text-[#E5A85F]">
                        Evidence Gap
                      </div>
                      <div className="text-[11px] text-[#A0AAB4] mt-1">
                        标记仍需取得的关键材料或核验条件
                      </div>
                    </button>
                  </div>

                  {/* Selected Node Inspector Strip */}
                  <div className="pt-3.5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-semibold shrink-0 ${
                        selectedIaNode.tone === "green"
                          ? "text-[#A8D56C]"
                          : selectedIaNode.tone === "purple"
                            ? "text-[#A79AF4]"
                            : selectedIaNode.tone === "amber"
                              ? "text-[#E5A85F]"
                              : "text-[#EDF0F2]"
                      }`}
                    >
                      {selectedIaNode.label}
                    </span>
                    <span className="text-[#A0AAB4] leading-relaxed">
                      {selectedIaNode.roleNote}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right 4 cols: InfoUnit Card Detail + 信息与推论的区别 */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-white/12">
                    <span className="text-[#A8D56C]">InfoUnit 节点详情</span>
                    <span className="text-[#A0AAB4]">设计稿</span>
                  </div>
                  <div className="rounded-xl lw-silver-frame-subtle p-3.5 flex items-center justify-center bg-[#1B222B]">
                    <OptimizedImage
                      src={LOGICWEAVER_MEDIA.infoUnitDetail}
                      alt="信息单元卡片来源与状态区分设计细节"
                      placeholderTone="dark"
                      sizes="(max-width: 1024px) 88vw, 340px"
                      className="w-full max-h-[240px] object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#A0AAB4] leading-relaxed">
                    保留结构化字段、案件角色、陈述类型及原文引文定位，使单条信息可独立引用与核验。
                  </p>
                </div>

                <div className="lw-inverted-frame rounded-xl p-5 space-y-2">
                  <div className="text-base sm:text-lg font-editorial-cn font-bold text-[#090C11]">
                    区分信息记录与推论判断
                  </div>
                  <p className="text-sm text-[#1D2530] leading-relaxed">
                    当事人的主张本身可以作为有来源的信息记录，其是否成立需要结合证据核验。
                  </p>
                </div>
              </div>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              04 ｜ 交互设计
             ═════════════════════════════════════════════════════════════ */}
          <section id="interaction" ref={interactionRef} className="space-y-14 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                04 / INTERACTION DESIGN
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                让界面适应用户当前的推理任务
              </h2>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                围绕主工作台空间布局与五阶段人机协同流程，交互设计依次解决「如何浏览不同密度的信息」「如何按任务主动切换推理视图」以及「如何核验、修正与撤销 AI 更新」。
              </p>
            </div>

            {/* 第一部分：主工作台｜功能区域标注 */}
            <Reveal className="space-y-6 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#A8D56C]">
                    第一部分 · 主工作台｜功能区域标注
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#EDF0F2]">
                    工作台结构与五区职责分工
                  </h3>
                </div>
                <span className="text-xs text-[#A0AAB4]">
                  基于高保真主界面设计稿标注（点击编号或列表可联动高亮）
                </span>
              </div>

              <div className="rounded-2xl lw-silver-frame overflow-hidden bg-[#090C11]">
                <div className="px-4 py-2.5 bg-[#0B0E14] border-b border-white/12 flex items-center justify-between text-[11px] font-mono text-[#A0AAB4]">
                  <span className="text-[#EDF0F2]">主工作台功能区域标注（01—05）</span>
                  <span>界面设计</span>
                </div>
                <div className="relative select-none">
                  <OptimizedImage
                    src={LOGICWEAVER_MEDIA.heroWorkspace}
                    alt="LogicWeaver 主工作台功能区域标注图"
                    placeholderTone="dark"
                    sizes="(max-width: 1024px) 94vw, 1120px"
                    className="w-full h-auto block object-contain"
                  />

                  {/* 5 Callout Pins + Leader Lines */}
                  {WORKSPACE_ANNOTATIONS.map((pin) => {
                    const isActive = activeAnnotationNum === pin.num;
                    return (
                      <button
                        key={pin.num}
                        type="button"
                        onClick={() =>
                          setActiveAnnotationNum((prev) =>
                            prev === pin.num ? null : pin.num
                          )
                        }
                        onMouseEnter={() => setActiveAnnotationNum(pin.num)}
                        onMouseLeave={() => setActiveAnnotationNum(null)}
                        aria-label={`标注 ${pin.num}：${pin.area}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group ${pin.posClass}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute bg-[#A8D56C]/85 pointer-events-none transition-opacity ${pin.lineClass} ${
                            isActive ? "opacity-100" : "opacity-80"
                          }`}
                        />
                        <span
                          className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-mono text-[10px] sm:text-[11px] font-bold tabular-nums transition-all shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${
                            isActive
                              ? "bg-[#A8D56C] text-[#090C11] scale-110 ring-2 ring-white"
                              : "bg-[#090C11]/95 text-[#A8D56C] border border-[#A8D56C] group-hover:bg-[#A8D56C] group-hover:text-[#090C11]"
                          }`}
                        >
                          {pin.num}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5-row Annotation Specification Table */}
              <div className="border-y border-white/12 divide-y divide-white/10">
                {WORKSPACE_ANNOTATIONS.map((item) => {
                  const isActive = activeAnnotationNum === item.num;
                  return (
                    <div
                      key={item.num}
                      onMouseEnter={() => setActiveAnnotationNum(item.num)}
                      onMouseLeave={() => setActiveAnnotationNum(null)}
                      className={`py-3.5 px-2 -mx-2 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline transition-colors ${
                        isActive ? "bg-white/[0.04]" : ""
                      }`}
                    >
                      <div className="sm:col-span-4 flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#A8D56C]/15 border border-[#A8D56C]/50 font-mono text-[11px] font-bold text-[#A8D56C] shrink-0">
                          {item.num}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#EDF0F2]">
                          {item.area}
                        </span>
                      </div>
                      <div className="sm:col-span-8 text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                        {item.description}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* 第二部分：人机协同工作流 */}
            <Reveal className="space-y-5 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#A79AF4]">
                    第二部分 · 人机协同工作流
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#EDF0F2]">
                    五阶段人机协作闭环
                  </h3>
                </div>
                <span className="text-xs text-[#A0AAB4]">
                  材料输入 → 整理信息 → 推进分析 → 检查修正 → 继续调查
                </span>
              </div>

              <div className="overflow-x-auto lw-silver-frame-subtle rounded-2xl bg-[#0B0E14]/90">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-[11px] font-mono text-[#A0AAB4] bg-[#111620]">
                      <th className="py-3 px-4 font-semibold w-[160px]">阶段</th>
                      <th className="py-3 px-4 font-semibold w-[42%]">用户任务</th>
                      <th className="py-3 px-4 font-semibold">AI 支持</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs sm:text-[13px]">
                    {COLLAB_WORKFLOW_STAGES.map((row) => (
                      <tr key={row.stage} className="align-top">
                        <td className={`py-3.5 px-4 font-mono font-semibold ${row.tone}`}>
                          {row.stage}
                        </td>
                        <td className="py-3.5 px-4 text-[#EDF0F2]/90 leading-relaxed">
                          {row.userTask}
                        </td>
                        <td className="py-3.5 px-4 text-[#A0AAB4] leading-relaxed">
                          {row.aiSupport}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* 第三部分：02 整理信息｜自由画布与语义缩放 */}
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-white/12">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A8D56C]">
                  <Layers size={14} />
                  <span>第三部分 · 02 整理信息｜自由画布与语义缩放</span>
                </div>
                <h3 className="text-xl font-display font-bold text-[#EDF0F2]">
                  在整体关系与具体证据之间无缝切换
                </h3>
                <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                  同一画布上的 InfoUnit 节点随缩放层级展示不同密度的内容：缩小时收敛为轻量标签以观察全局关系，放大时逐层展开类型摘要、结构化字段与原文引文，避免在大规模材料中同时铺开全部细节造成信息过载。
                </p>

                {/* Level Switcher */}
                <div className="pt-2 space-y-4">
                  <div className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl lw-silver-frame-subtle">
                    {([
                      { level: 1 as ZoomLevel, label: "Level 1" },
                      { level: 2 as ZoomLevel, label: "Level 2" },
                      { level: 3 as ZoomLevel, label: "Level 3" },
                    ]).map((item) => (
                      <button
                        key={item.level}
                        type="button"
                        onClick={() => setZoomLevel(item.level)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                          zoomLevel === item.level
                            ? "bg-[#DCE2EC] text-[#090C11] font-semibold shadow-sm"
                            : "text-[#A0AAB4] hover:text-[#EDF0F2] font-medium"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Active Level Spec Note */}
                  <div className="pl-3.5 border-l-2 border-white/25 space-y-1">
                    <div className="text-[11px] font-mono text-[#D4DAE2]">
                      {zoomLevel === 1 && "Level 1 · 整体关系"}
                      {zoomLevel === 2 && "Level 2 · 节点类型与核心摘要"}
                      {zoomLevel === 3 && "Level 3 · 字段详情与原文来源"}
                    </div>
                    <p className="text-xs text-[#A0AAB4] leading-relaxed">
                      {zoomLevel === 1 &&
                        "轻量节点标签，帮助用户在全局尺度下快速观察事实之间的关联脉络。"}
                      {zoomLevel === 2 &&
                        "展示节点类型与核心摘要，支持在工作区中直接阅读和组织信息。"}
                      {zoomLevel === 3 &&
                        "展开具体字段、案件角色及原文引文，方便逐条核验信息来源。"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 7 cols: Active Level High-Fidelity View + Quick Level Thumbnails */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="rounded-2xl overflow-hidden lw-silver-frame bg-[#1E242E] p-4 sm:p-6 flex items-center justify-center min-h-[260px]">
                  <OptimizedImage
                    src={LOGICWEAVER_MEDIA.semanticZoomLevels[zoomLevel]}
                    alt={`信息节点 Level ${zoomLevel} 三级语义缩放视图`}
                    priority={shouldPrefetchInteraction}
                    disableLoadFade
                    placeholderTone="dark"
                    sizes="(max-width: 640px) 88vw, 500px"
                    className={
                      zoomLevel === 1
                        ? "w-full max-w-[320px] sm:max-w-[350px] max-h-[210px] mx-auto object-contain block"
                        : zoomLevel === 2
                          ? "w-full max-w-[380px] sm:max-w-[420px] max-h-[240px] mx-auto object-contain block"
                          : "w-full max-w-[460px] sm:max-w-[500px] max-h-[330px] mx-auto object-contain block"
                    }
                  />
                </div>
                {shouldPrefetchInteraction && (
                  <div className="hidden" aria-hidden="true">
                    {([1, 2, 3] as ZoomLevel[])
                      .filter((lvl) => lvl !== zoomLevel)
                      .map((lvl) => (
                        <OptimizedImage
                          key={`preload-zoom-${lvl}`}
                          src={LOGICWEAVER_MEDIA.semanticZoomLevels[lvl]}
                          alt=""
                          priority
                          disableLoadFade
                          sizes="(max-width: 640px) 88vw, 500px"
                        />
                      ))}
                  </div>
                )}

                {/* Quick 3-Level Thumb Strip (Clean Minimal Divider Tabs) */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {([1, 2, 3] as ZoomLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setZoomLevel(lvl)}
                      className={`pb-2.5 pt-1.5 border-b-2 text-left transition-all cursor-pointer ${
                        zoomLevel === lvl
                          ? "border-white/75 opacity-100"
                          : "border-white/10 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <div className="h-14 rounded-lg bg-[#1E242E] overflow-hidden flex items-center justify-center p-1 mb-1.5">
                        <OptimizedImage
                          src={LOGICWEAVER_MEDIA.semanticZoomLevels[lvl]}
                          alt={`Level 0${lvl} 缩略图`}
                          placeholderTone="dark"
                          sizes="140px"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="text-[10px] font-mono text-[#EDF0F2] truncate">
                        层级 0{lvl} ·{" "}
                        {lvl === 1 ? "整体关系" : lvl === 2 ? "聚焦摘要" : "细节引文"}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="text-[11px] text-[#A0AAB4] flex items-center justify-between">
                  <span>信息节点三级语义缩放设计稿（含常规态与灰置态）</span>
                  <span>语义缩放设计</span>
                </div>
              </div>
            </Reveal>

            {/* 第四部分：03 推进分析｜三种推理视图 */}
            <Reveal className="space-y-5 pt-6 border-t border-white/12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#A79AF4]">
                    第四部分 · 03 推进分析｜三种推理视图
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#EDF0F2]">
                    自由画布中的三种任务视图（用户主动切换）
                  </h3>
                </div>

                {/* View Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="推理视图切换"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-xl lw-silver-frame-subtle"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeView === "timeline"}
                    onClick={() => setActiveView("timeline")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      activeView === "timeline"
                        ? "bg-[#DCE2EC] text-[#090C11] font-semibold shadow-sm"
                        : "text-[#A0AAB4] hover:text-[#EDF0F2] font-medium"
                    }`}
                  >
                    <Clock size={13} className={activeView === "timeline" ? "text-[#134222]" : ""} />
                    <span>01｜Timeline</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeView === "conflict"}
                    onClick={() => setActiveView("conflict")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      activeView === "conflict"
                        ? "bg-[#DCE2EC] text-[#090C11] font-semibold shadow-sm"
                        : "text-[#A0AAB4] hover:text-[#EDF0F2] font-medium"
                    }`}
                  >
                    <SplitSquareHorizontal size={13} className={activeView === "conflict" ? "text-[#6B3507]" : ""} />
                    <span>02｜Conflict</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeView === "hypothesis"}
                    onClick={() => setActiveView("hypothesis")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      activeView === "hypothesis"
                        ? "bg-[#DCE2EC] text-[#090C11] font-semibold shadow-sm"
                        : "text-[#A0AAB4] hover:text-[#EDF0F2] font-medium"
                    }`}
                  >
                    <GitBranch size={13} className={activeView === "hypothesis" ? "text-[#31237A]" : ""} />
                    <span>03｜Hypothesis</span>
                  </button>
                </div>
              </div>

              {/* Shared Underlying Structure Explanation */}
              <p className="text-sm sm:text-[15px] text-[#EDF0F2]/88 leading-relaxed">
                用户根据当前调查任务切换不同推理视图。三种视图共享同一套案件信息结构：<span className="text-[#A8D56C] font-medium">InfoUnit</span> 承载事实信息，<span className="text-[#A8D56C] font-medium">Relation</span> 表达信息之间的联系，<span className="text-[#A79AF4] font-medium">Hypothesis</span> 记录待验证判断。切换视图时，画布按所选视图重新组织这些信息的呈现；用户在视图中确认、驳回或修正的关系与判断，会更新共享信息结构，并同步反映在自由画布对应的节点、连线与状态中。
              </p>

              {/* Clear Boundary Notice: High-Fidelity Design vs MVP Scope */}
              <div className="pl-4 border-l-2 border-[#E5A85F]/75 py-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px]">
                <span className="font-mono text-[11px] font-semibold text-[#E5A85F]">
                  方案与 MVP 边界
                </span>
                <span className="text-[#EDF0F2]/90">
                  三种视图属于已完成的高保真交互设计；动态生成、自动布局及自动选择视图尚未进入当前 MVP。
                </span>
              </div>

              {/* Main View Showcase Area (Single Clean Silver Frame, No Inner Double Box) */}
              <div className="lw-silver-frame rounded-2xl overflow-hidden">
                {(activeView === "timeline" || shouldPrefetchInteraction) && (
                  <div
                    aria-hidden={activeView !== "timeline"}
                    className={activeView === "timeline" ? "grid grid-cols-1 lg:grid-cols-12" : "hidden"}
                  >
                    <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/12 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="font-mono text-xs text-[#D4DAE2]">
                          01｜Timeline · 时间—事件链
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                          按时间组织相关事件、证据与来源，帮助用户核对事件顺序、时间重叠与空窗。
                        </p>
                      </div>
                      <div className="pt-4 border-t border-white/10 space-y-1.5">
                        <div className="text-[11px] font-mono text-[#A0AAB4]">适用任务</div>
                        <p className="text-xs sm:text-sm text-[#EDF0F2] leading-relaxed">
                          还原案件经过，检查不同陈述中的时间信息是否一致。
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 bg-[#090C11] lw-grid-sub flex flex-col justify-center">
                      {LOGICWEAVER_MEDIA.reasoningViews.timeline ? (
                        <OptimizedImage
                          src={LOGICWEAVER_MEDIA.reasoningViews.timeline}
                          alt="Timeline 时间—事件链视图设计稿"
                          priority={shouldPrefetchInteraction}
                          disableLoadFade
                          placeholderTone="dark"
                          sizes="(max-width: 1024px) 94vw, 720px"
                          className="w-full h-auto object-contain block"
                        />
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#A0AAB4]">
                            <span>简洁结构示意</span>
                            <span>Timeline 视图结构示意</span>
                          </div>

                          {/* Clean Minimal Schematic for Timeline */}
                          <div className="my-auto py-4 space-y-5">
                            <div className="relative flex items-center justify-between border-b border-[#3A444F] pb-3 text-[11px] font-mono text-[#A0AAB4]">
                              <span>时间标尺 axis</span>
                              <span className="text-[#E5A85F]">时间空窗 / 重叠检测区间</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                              <div className="p-3.5 rounded-xl bg-[#141920] border border-[#A8D56C]/40 space-y-1.5">
                                <div className="text-[11px] font-mono text-[#A8D56C]">事件节点 A</div>
                                <div className="text-xs text-[#EDF0F2]">关联来源文档锚点</div>
                              </div>
                              <div className="p-3.5 rounded-xl bg-[#141920] border border-dashed border-[#E5A85F]/50 space-y-1.5">
                                <div className="text-[11px] font-mono text-[#E5A85F]">时间空窗段</div>
                                <div className="text-xs text-[#A0AAB4]">提示缺失时间记录</div>
                              </div>
                              <div className="p-3.5 rounded-xl bg-[#141920] border border-[#A8D56C]/40 space-y-1.5">
                                <div className="text-[11px] font-mono text-[#A8D56C]">事件节点 B</div>
                                <div className="text-xs text-[#EDF0F2]">对照交叉陈述时间</div>
                              </div>
                            </div>
                          </div>

                          <div className="text-[11px] font-mono text-[#A0AAB4]/80">
                            呈现视图交互定义与时间轴关系结构
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {(activeView === "conflict" || shouldPrefetchInteraction) && (
                  <div
                    aria-hidden={activeView !== "conflict"}
                    className={activeView === "conflict" ? "grid grid-cols-1 lg:grid-cols-12" : "hidden"}
                  >
                    <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/12 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="font-mono text-xs text-[#E5A85F]">
                          02｜Conflict · 冲突对比
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                          并列呈现围绕同一争点的两份材料，突出文本差异；对于适合视觉比较的材料，也探索图像重叠擦拭。
                        </p>
                        <p className="text-sm text-[#A0AAB4] leading-relaxed">
                          AI 提供候选冲突，用户通过<span className="text-[#E5A85F] font-medium">暂存、驳回或确认</span>决定其状态。
                        </p>
                      </div>
                      <div className="pt-4 border-t border-white/10 space-y-1.5">
                        <div className="text-[11px] font-mono text-[#E5A85F]">适用任务</div>
                        <p className="text-xs sm:text-sm text-[#EDF0F2] leading-relaxed">
                          比较不同证词与材料中的矛盾，检查冲突是否真实成立。
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 bg-[#090C11] lw-grid-sub flex flex-col justify-center">
                      {LOGICWEAVER_MEDIA.reasoningViews.conflict ? (
                        <OptimizedImage
                          src={LOGICWEAVER_MEDIA.reasoningViews.conflict}
                          alt="Conflict 冲突对比高保真设计"
                          priority={shouldPrefetchInteraction}
                          disableLoadFade
                          placeholderTone="dark"
                          sizes="(max-width: 1024px) 94vw, 720px"
                          className="w-full h-auto object-contain block rounded-lg"
                        />
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-[#E5A85F]">
                              CONFLICT VIEW · 交互结构与状态机制示意
                            </span>
                            <span className="text-[#A0AAB4]">
                              可接入 Conflict 高保真设计图
                            </span>
                          </div>

                          {/* Interactive Comparison Demo */}
                          <div className="space-y-4">
                            {/* Dual-source parallel diff */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                              <div className="p-4 rounded-xl bg-[#141920] border border-[#3A444F] space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-mono">
                                  <span className="text-[#EDF0F2]">材料来源 A</span>
                                  <span className="text-[#E5A85F]">文本差异高亮</span>
                                </div>
                                <div className="text-xs text-[#A0AAB4] leading-relaxed">
                                  围绕同一争点并列展示出处 A 的关键条款或陈述段落，差异词段以橙色边线标出。
                                </div>
                              </div>
                              <div className="p-4 rounded-xl bg-[#141920] border border-[#E5A85F]/45 space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-mono">
                                  <span className="text-[#EDF0F2]">材料来源 B</span>
                                  <span className="text-[#E5A85F]">冲突对照</span>
                                </div>
                                <div className="text-xs text-[#A0AAB4] leading-relaxed">
                                  对照出处 B 的表述或时间/金额数值差异，辅助用户直接判断矛盾焦点。
                                </div>
                              </div>
                            </div>

                            {/* Interactive Image Wipe Exploration */}
                            <div className="p-4 rounded-xl bg-[#141920] border border-[#3A444F] space-y-2.5">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                                <span className="text-[#EDF0F2]">
                                  图像重叠擦拭对比探索（扫描件 / 票据图像）
                                </span>
                                <span className="text-[#E5A85F] tabular-nums">
                                  擦拭分界 {wipePercent}%
                                </span>
                              </div>
                              <div className="relative h-14 rounded-lg overflow-hidden border border-[#3A444F] bg-[#090C11] select-none">
                                <div className="absolute inset-0 flex items-center justify-end pr-4 text-[11px] font-mono text-[#A0AAB4]">
                                  材料图像 B · 印章 / 签字图层
                                </div>
                                <div
                                  className="absolute inset-y-0 left-0 bg-[#1D242D] border-r-2 border-[#E5A85F] flex items-center pl-4 overflow-hidden"
                                  style={{ width: `${wipePercent}%` }}
                                >
                                  <span className="text-[11px] font-mono text-[#EDF0F2] whitespace-nowrap">
                                    材料图像 A · 原始扫描层
                                  </span>
                                </div>
                              </div>
                              <input
                                type="range"
                                min={15}
                                max={85}
                                value={wipePercent}
                                onChange={(e) => setWipePercent(Number(e.target.value))}
                                aria-label="调整图像重叠擦拭对比位置"
                                className="w-full accent-[#E5A85F] cursor-pointer"
                              />
                            </div>

                            {/* Interactive Conflict Candidate Decision State */}
                            <div className="p-4 rounded-xl bg-[#141920] border border-[#E5A85F]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="text-xs">
                                <span className="font-mono text-[#E5A85F] mr-2">
                                  候选冲突状态：
                                </span>
                                <span className="text-[#EDF0F2] font-medium">
                                  {conflictStatus === "pending" && "待处理（AI 推荐候选冲突）"}
                                  {conflictStatus === "staged" && "已暂存（保留待进一步核查）"}
                                  {conflictStatus === "rejected" && "已驳回（确认不构成实质冲突）"}
                                  {conflictStatus === "confirmed" && "已确认（写入案件冲突结构）"}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setConflictStatus("staged")}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    conflictStatus === "staged"
                                      ? "bg-[#E5A85F]/20 text-[#E5A85F] border-[#E5A85F]"
                                      : "bg-[#090C11] text-[#A0AAB4] border-[#3A444F] hover:text-[#EDF0F2]"
                                  }`}
                                >
                                  暂存
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConflictStatus("rejected")}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    conflictStatus === "rejected"
                                      ? "bg-[#1D242D] text-[#EDF0F2] border-[#A0AAB4]"
                                      : "bg-[#090C11] text-[#A0AAB4] border-[#3A444F] hover:text-[#EDF0F2]"
                                  }`}
                                >
                                  <X size={12} />
                                  <span>驳回</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConflictStatus("confirmed")}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    conflictStatus === "confirmed"
                                      ? "bg-[#A8D56C]/20 text-[#A8D56C] border-[#A8D56C]"
                                      : "bg-[#090C11] text-[#A0AAB4] border-[#3A444F] hover:text-[#EDF0F2]"
                                  }`}
                                >
                                  <Check size={12} />
                                  <span>确认</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {(activeView === "hypothesis" || shouldPrefetchInteraction) && (
                  <div
                    aria-hidden={activeView !== "hypothesis"}
                    className={activeView === "hypothesis" ? "grid grid-cols-1 lg:grid-cols-12" : "hidden"}
                  >
                    <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/12 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="font-mono text-xs text-[#A79AF4]">
                          03｜Hypothesis · 假设—证据
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                          以可检验的命题为中心，连接支持材料、反对材料和待确认关系，明确哪些判断已有依据、哪些仍需补证。
                        </p>
                        <p className="text-sm text-[#A0AAB4] leading-relaxed">
                          AI 可以推荐候选关联，用户<span className="text-[#A79AF4] font-medium">保留确认与修正权</span>。
                        </p>
                      </div>
                      <div className="pt-4 border-t border-white/10 space-y-1.5">
                        <div className="text-[11px] font-mono text-[#A79AF4]">适用任务</div>
                        <p className="text-xs sm:text-sm text-[#EDF0F2] leading-relaxed">
                          建立论证、检查反证，并识别尚未解决的证据缺口。
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 bg-[#090C11] lw-grid-sub flex flex-col justify-center">
                      {LOGICWEAVER_MEDIA.reasoningViews.hypothesis ? (
                        <OptimizedImage
                          src={LOGICWEAVER_MEDIA.reasoningViews.hypothesis}
                          alt="Hypothesis 假设—证据视图高保真设计"
                          priority={shouldPrefetchInteraction}
                          disableLoadFade
                          placeholderTone="dark"
                          sizes="(max-width: 1024px) 94vw, 720px"
                          className="w-full h-auto object-contain block"
                        />
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-[#A79AF4]">
                              HYPOTHESIS VIEW · 支持 / 反驳 / 待确认关系结构
                            </span>
                            <span className="text-[#A0AAB4]">
                              可接入 Hypothesis 高保真设计图
                            </span>
                          </div>

                          <div className="space-y-4">
                            {/* Center Proposition */}
                            <div className="p-4 rounded-xl bg-[#1D242D] border border-[#A79AF4]/65 text-center space-y-1">
                              <div className="text-[11px] font-mono text-[#A79AF4]">
                                可检验命题 · HYPOTHESIS
                              </div>
                              <div className="text-sm font-semibold text-[#EDF0F2]">
                                围绕核心主张组织多向证据检验关系
                              </div>
                            </div>

                            {/* Three Relation Semantics */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                              {/* Green Support */}
                              <div className="p-4 rounded-xl bg-[#141920] border border-[#A8D56C]/55 space-y-2">
                                <div className="text-[11px] font-mono text-[#A8D56C]">
                                  ─── 支持关系
                                </div>
                                <div className="text-xs font-medium text-[#EDF0F2]">
                                  支持材料（绿色实线）
                                </div>
                                <p className="text-[11px] text-[#A0AAB4] leading-relaxed">
                                  已核实来源的 InfoUnit 直接支撑命题成立。
                                </p>
                              </div>

                              {/* Orange/Red Refute */}
                              <div className="p-4 rounded-xl bg-[#141920] border border-[#E5A85F]/55 space-y-2">
                                <div className="text-[11px] font-mono text-[#E5A85F]">
                                  ─── 反驳关系
                                </div>
                                <div className="text-xs font-medium text-[#EDF0F2]">
                                  反对材料（橙红警告）
                                </div>
                                <p className="text-[11px] text-[#A0AAB4] leading-relaxed">
                                  指向相反事实或削弱前提的反证线索。
                                </p>
                              </div>

                              {/* Translucent Pending */}
                              <div className="p-4 rounded-xl bg-[#141920]/55 border border-dashed border-[#A79AF4]/50 space-y-2 opacity-85">
                                <div className="text-[11px] font-mono text-[#A79AF4]">
                                  - - - 待确认关系
                                </div>
                                <div className="text-xs font-medium text-[#EDF0F2]">
                                  半透明候选关联
                                </div>
                                <p className="text-[11px] text-[#A0AAB4] leading-relaxed">
                                  AI 推荐或缺少必要补证，等待用户确认与修正。
                                </p>
                              </div>
                            </div>

                            {/* Interactive Confirm / Revise Control */}
                            <div className="p-4 rounded-xl bg-[#141920] border border-[#3A444F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="text-xs">
                                <span className="font-mono text-[#A79AF4] mr-2">
                                  AI 候选关联状态：
                                </span>
                                <span className="text-[#EDF0F2]">
                                  {hypothesisCandidateStatus === "proposed" &&
                                    "半透明待确认状态（等待用户检视）"}
                                  {hypothesisCandidateStatus === "accepted" &&
                                    "已确认为有效证据关联（转为实线）"}
                                  {hypothesisCandidateStatus === "revised" &&
                                    "已由用户手动修正关联方向与角色"}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setHypothesisCandidateStatus("accepted")}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    hypothesisCandidateStatus === "accepted"
                                      ? "bg-[#A8D56C]/20 text-[#A8D56C] border-[#A8D56C]"
                                      : "bg-[#090C11] text-[#A0AAB4] border-[#3A444F] hover:text-[#EDF0F2]"
                                  }`}
                                >
                                  确认关联
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setHypothesisCandidateStatus("revised")}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    hypothesisCandidateStatus === "revised"
                                      ? "bg-[#A79AF4]/20 text-[#A79AF4] border-[#A79AF4]"
                                      : "bg-[#090C11] text-[#A0AAB4] border-[#3A444F] hover:text-[#EDF0F2]"
                                  }`}
                                >
                                  <RotateCcw size={12} />
                                  <span>修正关系</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Concise Summary */}
              <p className="text-xs text-[#A0AAB4] leading-relaxed">
                Timeline（时间排序、重叠与空窗核查）、Conflict（并列陈述比较与候选冲突暂存/驳回/确认）与 Hypothesis（围绕命题组织支持/反对/待确认关系并人工核验修正）均共享同一底层 InfoUnit、Relation 与 Hypothesis 结构，修改同步回写自由画布。
              </p>
            </Reveal>

            {/* 第五部分：04 检查与修正 */}
            <Reveal className="space-y-6 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#E5A85F]">
                    第五部分 · 04 检查与修正
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#EDF0F2]">
                    基于真实工作区核验来源、修改关系与整批撤销
                  </h3>
                </div>
                <span className="text-xs text-[#A0AAB4]">
                  真实运行原型展示
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#EDF0F2]/90 leading-relaxed">
                    Agent 完成一轮调查后会将结果统一写入工作区。用户无需在写入前逐条点击确认，而是直接在工作区中开展三项核验与修正动作：
                  </p>
                  <div className="border-y border-white/12 divide-y divide-white/10 text-xs sm:text-[13px]">
                    <div className="py-3.5 space-y-1">
                      <div className="font-mono text-xs font-semibold text-[#A8D56C]">
                        01｜检查 AI 判断与定位原文
                      </div>
                      <p className="text-[#A0AAB4] leading-relaxed">
                        在右侧「调查变更记录」点击「查看变更依据」，或在画布点击节点展开「来源引文」，直接对照原始材料条款与发言人信息进行核对。
                      </p>
                    </div>
                    <div className="py-3.5 space-y-1">
                      <div className="font-mono text-xs font-semibold text-[#A79AF4]">
                        02｜直接修改信息与关系
                      </div>
                      <p className="text-[#A0AAB4] leading-relaxed">
                        在画布或「对象详情」面板中直接编辑、删除或补充 InfoUnit、Relation 与 Hypothesis 状态，修正后的结构成为下一轮调查的上下文。
                      </p>
                    </div>
                    <div className="py-3.5 space-y-1">
                      <div className="font-mono text-xs font-semibold text-[#E5A85F]">
                        03｜整批撤销本轮更新
                      </div>
                      <p className="text-[#A0AAB4] leading-relaxed">
                        每轮调查作为一次原子变更记录在案，可点击撤销整批回退本轮写入的全部对象与状态更新。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-2.5">
                  <div className="rounded-2xl lw-silver-frame overflow-hidden bg-[#090C11]">
                    <div className="px-3.5 py-2 bg-[#0B0E14] border-b border-white/12 flex items-center justify-between text-[11px] font-mono text-[#A0AAB4]">
                      <span className="text-[#EDF0F2]">原型工作区 · 来源引文与变更记录</span>
                      <span className="text-[#D4DAE2]">MVP 运行原型</span>
                    </div>
                    {LOGICWEAVER_MEDIA.prototypeWorkspace && !prototypeImgFailed ? (
                      <OptimizedImage
                        src={LOGICWEAVER_MEDIA.prototypeWorkspace}
                        alt="LogicWeaver 运行原型中的来源引文核验、画布编辑与调查变更记录"
                        width={2538}
                        height={1311}
                        aspectRatio="2538 / 1311"
                        placeholderTone="dark"
                        sizes="(max-width: 1024px) 94vw, 640px"
                        className="w-full h-auto object-contain block"
                        onError={() => setPrototypeImgFailed(true)}
                      />
                    ) : (
                      <div className="p-6 text-xs text-[#A0AAB4]">
                        工作区来源核验与变更记录截图
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#A0AAB4] leading-relaxed">
                    真实原型中，中央节点展开「来源引文」定位合同原文片段，右侧「调查变更记录」展示统一写入结果、查看变更依据及撤销入口。
                  </p>
                </div>
              </div>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              05 ｜ MVP 范围
             ═════════════════════════════════════════════════════════════ */}
          <section id="mvp" className="space-y-12 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                05 / MVP SCOPE & TRADE-OFF
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                优先实现证据组织与调查闭环
              </h2>
              <div className="space-y-4 text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                <p>
                  第 04 节展示的三种推理视图属于已完成的高保真交互设计；但动态视图生成、自动布局及自动选择视图尚未进入当前 MVP。
                </p>
                <p>
                  产品取舍的核心在于：<span className="text-[#A8D56C] font-medium">先让用户能够核验、修改和撤回 AI 的判断</span>，确保底层信息结构、证据溯源与工作区状态变更可靠，再扩展更丰富的生成式界面和主动协作能力。
                </p>
              </div>
            </div>

            {/* 当前 MVP vs 后续开发 */}
            <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left: 当前 MVP */}
              <div className="lw-inverted-frame rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="space-y-1 pb-3.5 border-b border-[#090C11]/15">
                  <div className="text-xs tracking-wider text-[#134222] font-bold">
                    当前 MVP
                  </div>
                  <h3 className="text-lg font-semibold text-[#090C11]">
                    已跑通的基础证据与调查闭环
                  </h3>
                </div>

                <ul className="space-y-3 text-sm sm:text-[15px] text-[#090C11] font-medium">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#134222] font-bold mt-1 tabular-nums">01</span>
                    <span>材料上传与结构化提取</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#134222] font-bold mt-1 tabular-nums">02</span>
                    <span>InfoUnit 与 Relation 管理</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#134222] font-bold mt-1 tabular-nums">03</span>
                    <span>Issue、Hypothesis 与 Evidence Gap</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#134222] font-bold mt-1 tabular-nums">04</span>
                    <span>Agent 调查与结构化结果写入</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#134222] font-bold mt-1 tabular-nums">05</span>
                    <span>证据溯源、人工修正与原子撤销</span>
                  </li>
                </ul>
              </div>

              {/* Right: 后续开发 */}
              <div className="rounded-2xl bg-[#0D1117]/80 border border-white/10 p-6 sm:p-8 space-y-5">
                <div className="space-y-1 pb-3.5 border-b border-white/10">
                  <div className="text-xs tracking-wider text-[#8B95A5] font-semibold">
                    后续开发
                  </div>
                  <h3 className="text-lg font-semibold text-[#A0AAB4]">
                    尚未进入当前 MVP 的延展能力
                  </h3>
                </div>

                <ul className="space-y-3 text-sm sm:text-[15px] text-[#8B95A5]">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#A0AAB4]/60 mt-1 tabular-nums">—</span>
                    <span>Timeline、Conflict、Hypothesis 动态视图生成</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#A0AAB4]/60 mt-1 tabular-nums">—</span>
                    <span>根据推理目标自动选择视图与布局</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#A0AAB4]/60 mt-1 tabular-nums">—</span>
                    <span>动态视图持久化与同步</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#A0AAB4]/60 mt-1 tabular-nums">—</span>
                    <span>画布操作意图感知与低打扰主动介入</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#A0AAB4]/60 mt-1 tabular-nums">—</span>
                    <span>法律适用映射与结构化交付</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Design Decision Summary */}
            <Reveal delayMs={70} className="lw-silver-frame lw-silver-shimmer rounded-2xl px-6 sm:px-8 py-6 text-center">
              <p className="text-lg sm:text-xl font-editorial-cn font-semibold text-[#EDF0F2] leading-relaxed">
                先让用户能够<span className="text-[#A8D56C]">核验、修改和撤回 AI 的判断</span>，再扩展更复杂的生成式界面和主动协作能力。
              </p>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              06 ｜ 原型迭代
             ═════════════════════════════════════════════════════════════ */}
          <section id="prototype" className="space-y-12 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                06 / PROTOTYPE & ITERATION
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                统一写入、原子撤销与工作流迭代
              </h2>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                可运行原型聚焦验证底层信息结构与 Agent 调查工作流。Agent 完成检索与结构化提案后，直接作为一次原子变更统一写入工作区，再由用户检查来源、手动修正或整批撤销。
              </p>
            </div>

            {/* 5-Step Actual Agent Workflow Strip */}
            <Reveal className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pb-2 border-b border-white/12">
                <span className="text-[#EDF0F2]">MVP 原型 Agent 工作流 · 五步闭环</span>
                <span className="text-[#A0AAB4]">调查完成后统一写入 · 支持整批原子撤销</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-white/12 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
                <div className="py-5 lg:px-4 first:lg:pl-0 space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#EDF0F2]">
                    01｜提出调查目标
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                    用户围绕当前 Issue 提出需要核查的调查目标。
                  </p>
                </div>
                <div className="py-5 lg:px-4 space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#A8D56C]">
                    02｜检索并读取证据
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                    Agent 检索相关 InfoUnit，并调用工具读取原始证据。
                  </p>
                </div>
                <div className="py-5 lg:px-4 space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#A79AF4]">
                    03｜形成结构化提案
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                    归纳分析结果，形成关系、假设状态及证据缺口更新。
                  </p>
                </div>
                <div className="py-5 lg:px-4 space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#E5A85F]">
                    04｜统一原子写入
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                    调查完成后统一写入工作区，作为一次原子变更记录。
                  </p>
                </div>
                <div className="py-5 lg:px-4 last:lg:pr-0 space-y-2">
                  <div className="font-mono text-xs font-semibold text-[#A8D56C]">
                    05｜核验、修改或撤销
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#A0AAB4] leading-relaxed">
                    用户检查结果与来源依据，可手动修正或整批撤销。
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 产品迭代案例：从逐项审批到统一写入与原子撤销 */}
            <Reveal className="lw-inverted-frame rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#6B3507]">
                  <RotateCcw size={13} />
                  <span>产品迭代案例</span>
                </div>
                <h3 className="text-xl font-editorial-cn font-bold text-[#090C11] leading-snug">
                  从逐项审批到统一写入与原子撤销
                </h3>
              </div>
              <div className="lg:col-span-8 space-y-3 text-sm text-[#1D2530] leading-relaxed">
                <p>
                  初始方案要求用户逐项审批 Agent 提出的变更。连续调查中，重复审批增加了操作成本。由于调查结果写入的是可编辑、可撤销的内部工作区，因此将交互调整为调查完成后统一写入，并提供整批原子撤销。
                </p>
                <div className="pt-2.5 border-t border-[#090C11]/15 text-xs sm:text-[13px]">
                  <span className="font-bold text-[#134222] mr-1.5">设计目标：</span>
                  减少重复确认，让用户把注意力集中在证据核验与关键判断上，同时保留对 AI 结果的控制权。
                </div>
              </div>
            </Reveal>

            {/* Large Workspace Interaction + Langfuse Trace */}
            <Reveal delayMs={60} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 cols: Workspace & Agent Investigation Interaction */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs pb-2 border-b border-white/12">
                  <span className="text-[#EDF0F2]">工作区与 Agent 调查交互实录</span>
                  <span className="text-[#D4DAE2]">
                    {LOGICWEAVER_MEDIA.prototypeWorkspace && !prototypeImgFailed
                      ? "MVP 运行原型"
                      : "原型示意"}
                  </span>
                </div>

                <div className="rounded-2xl lw-silver-frame overflow-hidden">
                  {LOGICWEAVER_MEDIA.prototypeWorkspace && !prototypeImgFailed ? (
                    <a
                      href={LOGICWEAVER_MEDIA.prototypeWorkspace}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="查看工作区与 Agent 调查交互完整截图（新窗口）"
                      className="block bg-[#090C11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A8D56C] focus-visible:-outline-offset-2"
                    >
                      <OptimizedImage
                        src={LOGICWEAVER_MEDIA.prototypeWorkspace}
                        alt="LogicWeaver 运行原型：案件材料、证据画布与 Agent 调查统一写入及撤销记录"
                        width={2538}
                        height={1311}
                        aspectRatio="2538 / 1311"
                        placeholderTone="dark"
                        sizes="(max-width: 1024px) 94vw, 640px"
                        className="w-full h-auto object-contain block"
                        onError={() => setPrototypeImgFailed(true)}
                      />
                    </a>
                  ) : (
                    <div className="min-h-[260px] bg-[#090C11] lw-grid-sub p-6 flex flex-col justify-center gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-5 gap-4 sm:gap-0">
                        <div className="sm:pr-5 space-y-2">
                          <div className="text-xs font-medium text-[#A8D56C]">
                            画布中的结构化结果
                          </div>
                          <p className="text-xs text-[#A0AAB4] leading-relaxed">
                            展示信息单元、待验证假设与证据缺口在调查工作区中的组织方式。
                          </p>
                        </div>
                        <div className="pt-4 sm:pt-0 sm:pl-5 space-y-2">
                          <div className="text-xs font-medium text-[#A79AF4]">
                            统一写入与整批撤销
                          </div>
                          <p className="text-xs text-[#A0AAB4] leading-relaxed">
                            调查结果完成后统一写入工作区，支持核验来源、手动编辑与原子撤销。
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-xs text-[#A0AAB4] leading-relaxed">
                  上图为当前可运行原型实录：左侧管理原始材料与搜索，中央画布展示 InfoUnit、规则条款及来源引文，右侧呈现 Agent 调查变更记录——明确提示「已统一写入内部推理对象」，并支持查看变更依据、编辑、删除或撤销本轮更新（点击图片可新窗口查看大图）。
                </p>
              </div>

              {/* Right 5 cols: Observing Agent Behavior + Langfuse Trace */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2.5">
                  <h3 className="text-lg font-display font-semibold text-[#EDF0F2]">
                    基于 Langfuse Trace 调试与迭代工作流
                  </h3>
                  <p className="text-sm text-[#A0AAB4] leading-relaxed">
                    结合 Langfuse Trace 与本地运行记录追踪每轮调查的执行轨迹，重点排查三类问题：
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#EDF0F2]/85 leading-relaxed pl-3 border-l-2 border-[#A79AF4]/50">
                    <li>
                      <span className="text-[#A8D56C] font-medium">工具调用：</span>检索参数、无效或重复读取。
                    </li>
                    <li>
                      <span className="text-[#E5A85F] font-medium">提案质量：</span>原文依据、字段格式与 Issue 范围。
                    </li>
                    <li>
                      <span className="text-[#A79AF4] font-medium">状态更新：</span>用户修改或撤销后，工作区与后端状态的一致性。
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl lw-silver-frame overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#0B0E14] border-b border-white/12 flex items-center justify-between text-[11px] text-[#A0AAB4]">
                    <span className="font-mono">Langfuse Trace</span>
                    <span className="text-[#D4DAE2]">调用链与上下文观测</span>
                  </div>

                  {LOGICWEAVER_MEDIA.langfuseTrace ? (
                    <div className="bg-[#0B0E14] p-2 flex items-center justify-center">
                      <div className="relative w-full rounded overflow-hidden">
                        <OptimizedImage
                          src={LOGICWEAVER_MEDIA.langfuseTrace}
                          alt="Langfuse Trace 运行记录截图（Investigation Agent 调用链与工作上下文）"
                          placeholderTone="dark"
                          sizes="(max-width: 1024px) 92vw, 440px"
                          className="w-full h-auto object-contain block"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#090C11]/15 pointer-events-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 flex flex-col items-center justify-center text-center gap-2 min-h-[175px]">
                      <FileText size={20} className="text-[#A0AAB4]/60" />
                      <div className="text-xs font-medium text-[#EDF0F2]">
                        Langfuse 运行轨迹记录
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              07 ｜ 个人贡献
             ═════════════════════════════════════════════════════════════ */}
          <section id="role" className="space-y-10 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                07 / MY ROLE
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                团队协作与个人贡献边界
              </h2>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                前期产品构思、信息架构与三种推理视图方案由团队协作完成；进入原型阶段后，我主要负责前端工作区原型搭建、Agent 工作流实现与运行调试。
              </p>
            </div>

            {/* Dual Column Structural Breakdown */}
            <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Collaborative Design */}
              <div className="rounded-2xl bg-[#0D1117]/80 border border-white/10 p-6 sm:p-8 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs tracking-wider text-[#A8D56C] font-semibold">
                    前期研究与设计 · 团队协作
                  </div>
                  <h3 className="text-xl font-editorial-cn font-semibold text-[#EDF0F2]">
                    产品定位、推理视图与信息结构
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#A0AAB4] leading-relaxed">
                  与团队共同明确产品定位，构思三种推理视图，定义 InfoUnit 等信息结构及信息单元的多级视觉层级。
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-[#A0AAB4]">
                  <span className="text-[#EDF0F2]">产品定位</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#A8D56C]">InfoUnit 信息结构</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#A79AF4]">三种推理视图构思</span>
                </div>
              </div>

              {/* Prototyping & Iteration */}
              <div className="lw-inverted-frame rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs tracking-wider text-[#31237A] font-bold">
                    后期原型实现与迭代 · 个人主要负责
                  </div>
                  <h3 className="text-xl font-editorial-cn font-semibold text-[#090C11]">
                    前端原型、Agent 工作流与运行调试
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#1D2530] leading-relaxed">
                  通过 Vibe Coding 推进 React / Vite 工作区原型及前后端联调，搭建 Agent 调查与提案流程，接入 Langfuse 并持续排查工具调用、结果写入与交互状态问题。
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-[#2D3745]">
                  <span className="text-[#090C11] font-semibold">React / Vite 原型</span>
                  <span className="text-[#090C11]/25">/</span>
                  <span className="text-[#31237A] font-semibold">Agent 工作流搭建</span>
                  <span className="text-[#090C11]/25">/</span>
                  <span className="text-[#6B3507] font-semibold">Langfuse 运行调试</span>
                </div>
              </div>
            </Reveal>
          </section>

          <div className="lw-silver-divider w-full" />

          {/* ═════════════════════════════════════════════════════════════
              08 ｜ 后续探索
             ═════════════════════════════════════════════════════════════ */}
          <section id="next" className="space-y-12 scroll-mt-20">
            <div className="max-w-3xl space-y-4">
              <div className="font-mono text-xs tracking-wider text-[#A8D56C]">
                08 / WHAT'S NEXT
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial-cn font-bold text-[#EDF0F2] leading-tight">
                后续探索方向
              </h2>
              <div className="text-xs font-mono text-[#E5A85F]">
                后续规划｜以下三个方向均未在当前原型中实现，属于下一阶段研究与设计计划
              </div>
              <p className="text-base sm:text-[17px] text-[#A0AAB4] leading-[1.75]">
                在当前可追溯的证据组织与原子调查闭环之上，下一步重点探索 Agent 如何理解用户在画布操作中的思考转向、以低打扰方式介入协同，并将画布分析延伸至法律交付环节。
              </p>
            </div>

            {/* Three future directions */}
            <Reveal className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="py-6 md:px-6 first:md:pl-0 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#A8D56C]">01｜意图感知与转向跟随（后续规划）</div>
                <h3 className="text-base font-editorial-cn font-semibold text-[#EDF0F2]">
                  理解画布操作中的隐含意图
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A0AAB4] leading-relaxed">
                  结合节点聚焦、拖拽、关系修改和争点切换理解用户的隐含调查意图。
                </p>
              </div>
              <div className="py-6 md:px-6 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#A79AF4]">02｜低打扰交互（后续规划）</div>
                <h3 className="text-base font-editorial-cn font-semibold text-[#EDF0F2]">
                  位置相关的轻量线索呈现
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A0AAB4] leading-relaxed">
                  借鉴代码自动补全，在相关位置呈现候选关系、待核验问题和下一步线索，用户按需采纳。
                </p>
              </div>
              <div className="py-6 md:px-6 last:md:pr-0 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#E5A85F]">03｜工作流延伸（后续规划）</div>
                <h3 className="text-base font-editorial-cn font-semibold text-[#EDF0F2]">
                  延伸至法律适用与交付
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A0AAB4] leading-relaxed">
                  探索法律适用映射、结构化证据清单和可复核的材料导出。
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-2 border-b border-white/12">
                <span className="text-[#EDF0F2]">成果导出的现状与后续规划</span>
                <span className="text-[#A0AAB4]">已实现能力 vs 后续规划</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 border-b border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/10 pb-6">
                <div className="py-3 md:pr-6 space-y-2">
                  <div className="text-xs font-mono text-[#A8D56C]">当前原型已实现｜离线 ZIP 归档</div>
                  <p className="text-sm text-[#A0AAB4] leading-relaxed">
                    当前原型已支持离线 ZIP 归档，包含六章节 HTML、manifest 清单及原始文件。
                  </p>
                </div>
                <div className="py-3 md:pl-6 space-y-2">
                  <div className="text-xs font-mono text-[#E5A85F]">后续规划｜法律适用映射与结构化导出</div>
                  <p className="text-sm text-[#A0AAB4] leading-relaxed">
                    法律适用映射、结构化证据清单及可复核材料导出属于后续规划，尚未进入当前原型。
                  </p>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      {/* Editorial Precision Footer */}
      <footer className="w-full bg-[#090C11] border-t border-white/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="text-lg font-display font-bold text-[#EDF0F2]">
              LogicWeaver
            </div>
            <div className="text-xs sm:text-sm text-[#A0AAB4]">
              让推理过程保持可见、可追溯、可修正。
            </div>
          </div>

          <Link
            to="/#work-logicweaver"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg lw-silver-frame-subtle hover:border-white/35 text-xs font-medium text-[#EDF0F2] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={14} />
            <span>返回作品列表</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
