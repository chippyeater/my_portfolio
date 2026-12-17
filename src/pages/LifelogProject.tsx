import { publicAssetUrl } from "../lib/assets";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Home,
  ListOrdered,
  Maximize2,
  ScanSearch,
  SlidersHorizontal,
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

const LIFELOG_NAV_ITEMS: ProjectNavItem[] = [
  { id: "opportunities", label: "01 需求与机会" },
  { id: "workflow", label: "02 方案与流程" },
  { id: "interaction", label: "03 双端实现" },
  { id: "pipeline", label: "04 AI 与质控" },
  { id: "future", label: "05 改进方向" },
];

import lifelogOverviewImg from "../assets/images/lifelog/lifelog_overview_diagram.webp";
import lifelogOverview960 from "../assets/images/opt/lifelog_overview_diagram-960w.webp";
import lifelogOverview1800 from "../assets/images/opt/lifelog_overview_diagram-1800w.webp";

import unityStage1SelectImg from "../assets/images/lifelog/unity_stage1_theme_select.webp";
import unityStage1HintImg from "../assets/images/lifelog/unity_stage1_theme_hint.webp";
import unityStage1CorrectImg from "../assets/images/lifelog/unity_stage1_theme_correct.webp";
import unityStage2ActionImg from "../assets/images/lifelog/unity_stage2_episode_action.webp";
import unityStage2ToggleImg from "../assets/images/lifelog/unity_stage2_episode_toggle.webp";
import unityStage2HintImg from "../assets/images/lifelog/unity_stage2_episode_hint.webp";
import unityStage3InitImg from "../assets/images/lifelog/unity_stage3_sequence_init.webp";
import unityStage3ProgressImg from "../assets/images/lifelog/unity_stage3_sequence_progress.webp";
import unityStage4SelectImg from "../assets/images/lifelog/unity_stage4_item_select.webp";
import unityStage4ConfirmImg from "../assets/images/lifelog/unity_stage4_item_confirm.webp";

import unityStage1SelectThumb from "../assets/images/opt/unity_stage1_theme_select-560w.webp";
import unityStage1HintThumb from "../assets/images/opt/unity_stage1_theme_hint-560w.webp";
import unityStage1CorrectThumb from "../assets/images/opt/unity_stage1_theme_correct-560w.webp";
import unityStage2ActionThumb from "../assets/images/opt/unity_stage2_episode_action-560w.webp";
import unityStage2ToggleThumb from "../assets/images/opt/unity_stage2_episode_toggle-560w.webp";
import unityStage2HintThumb from "../assets/images/opt/unity_stage2_episode_hint-560w.webp";
import unityStage3InitThumb from "../assets/images/opt/unity_stage3_sequence_init-560w.webp";
import unityStage3ProgressThumb from "../assets/images/opt/unity_stage3_sequence_progress-560w.webp";
import unityStage4SelectThumb from "../assets/images/opt/unity_stage4_item_select-560w.webp";
import unityStage4ConfirmThumb from "../assets/images/opt/unity_stage4_item_confirm-560w.webp";

import doctorTaskSetupImg from "../assets/images/lifelog/doctor_web_task_setup.png";
import doctorTaskSetup800 from "../assets/images/opt/doctor_web_task_setup-800w.webp";
import doctorTaskSetup1440 from "../assets/images/opt/doctor_web_task_setup-1440w.webp";

import doctorProcessingImg from "../assets/images/lifelog/doctor_web_processing_materials.png";
import doctorProcessing800 from "../assets/images/opt/doctor_web_processing_materials-800w.webp";
import doctorProcessing1434 from "../assets/images/opt/doctor_web_processing_materials-1434w.webp";

import doctorProcessingEntityImg from "../assets/images/lifelog/doctor_web_processing_entity.png";
import doctorProcessingEntity800 from "../assets/images/opt/doctor_web_processing_entity-800w.webp";
import doctorProcessingEntity1440 from "../assets/images/opt/doctor_web_processing_entity-1440w.webp";

import doctorRecallReportImg from "../assets/images/lifelog/doctor_web_recall_report.png";
import doctorRecallReport800 from "../assets/images/opt/doctor_web_recall_report-800w.webp";
import doctorRecallReport1430 from "../assets/images/opt/doctor_web_recall_report-1430w.webp";

const LIFELOG_OVERVIEW_WEBP_SET = `${lifelogOverview960} 960w, ${lifelogOverview1800} 1800w`;
const DOCTOR_TASK_SETUP_WEBP_SET = `${doctorTaskSetup800} 800w, ${doctorTaskSetup1440} 1440w`;
const DOCTOR_PROCESSING_WEBP_SET = `${doctorProcessing800} 800w, ${doctorProcessing1434} 1434w`;
const DOCTOR_ENTITY_WEBP_SET = `${doctorProcessingEntity800} 800w, ${doctorProcessingEntity1440} 1440w`;
const DOCTOR_REPORT_WEBP_SET = `${doctorRecallReport800} 800w, ${doctorRecallReport1430} 1430w`;

const FLOW_MEDIA = {
  wearableCameraPhoto: publicAssetUrl("assets/aistudio/_____15871326.png"),
  frame3m30s: publicAssetUrl("assets/aistudio/11_3_p48_-_frame_at_3m30s_65523404.jpg"),
  frame3m35s: publicAssetUrl("assets/aistudio/11_3_p48_-_frame_at_3m35s_d81795ca.jpg"),
  frame3m47s: publicAssetUrl("assets/aistudio/11_3_p48_-_frame_at_3m47s_c6063ed7.jpg"),
  unityPromptExample: publicAssetUrl("assets/aistudio/Unity________baa266f9.png"),
  patientTabletPhoto: publicAssetUrl("assets/aistudio/______51474a8f.png"),
};

interface UnityScreenItem {
  id: string;
  stageId: string;
  stageLabel: string;
  shortTitle: string;
  description: string;
  image: string;
  thumbImage: string;
  alt: string;
}

const UNITY_STAGES = [
  {
    id: "theme",
    step: "01",
    label: "活动主题",
    interaction: "从候选活动中选择自己经历过的活动",
    goal: "激活整体活动记忆，建立后续回忆框架",
  },
  {
    id: "episode",
    step: "02",
    label: "子事件主题",
    interaction: "从候选项中选择该活动中实际发生过的子事件",
    goal: "回忆活动中的关键子事件，逐步建立完整的活动脉络",
  },
  {
    id: "sequence",
    step: "03",
    label: "子事件排序",
    interaction: "基于给定子事件卡片进行顺序选择",
    goal: "重构同一活动内各子事件的时间关系",
  },
  {
    id: "item",
    step: "04",
    label: "交互实体",
    interaction: "从候选项中选择实际交互过的物品或对应的实体信息",
    goal: "强化对具体交互实体及其细节的记忆",
  },
] as const;

const UNITY_SCREENS: UnityScreenItem[] = [
  {
    id: "stage1-select",
    stageId: "theme",
    stageLabel: "01 · 活动主题",
    shortTitle: "今日活动选择",
    description: "呈现「午餐 / 逛超市 / 散步」候选项，以时间段提问引导选出实际经历的整体活动。",
    image: unityStage1SelectImg,
    thumbImage: unityStage1SelectThumb,
    alt: "Unity 用户端第一关：今日活动主题选择界面",
  },
  {
    id: "stage1-hint",
    stageId: "theme",
    stageLabel: "01 · 活动主题",
    shortTitle: "拼图线索提示",
    description: "触发提示后以拼图遮罩局部揭示超市货架实拍画面，提供温和的整体活动唤醒线索。",
    image: unityStage1HintImg,
    thumbImage: unityStage1HintThumb,
    alt: "Unity 用户端第一关提示：活动场景拼图局部线索",
  },
  {
    id: "stage1-correct",
    stageId: "theme",
    stageLabel: "01 · 活动主题",
    shortTitle: "主题确认反馈",
    description: "选出「逛超市」后弹出鼓励反馈与活动描述摘要，顺利进入后续子事件回忆阶段。",
    image: unityStage1CorrectImg,
    thumbImage: unityStage1CorrectThumb,
    alt: "Unity 用户端第一关选对界面：逛超市反馈确认",
  },
  {
    id: "stage2-action",
    stageId: "episode",
    stageLabel: "02 · 子事件主题",
    shortTitle: "子事件场景判断",
    description: "展示实拍照片并展开二选一交互（「结账 / 进入超市」），定位实际发生的关键子事件。",
    image: unityStage2ActionImg,
    thumbImage: unityStage2ActionThumb,
    alt: "Unity 用户端第二关：实拍照片子事件二选一界面",
  },
  {
    id: "stage2-toggle",
    stageId: "episode",
    stageLabel: "02 · 子事件主题",
    shortTitle: "风格化图像与实拍切换",
    description: "基于合意难度先展示删去细节的风格化图片，避免直接给出答案，引导主动回忆后切回实拍。",
    image: unityStage2ToggleImg,
    thumbImage: unityStage2ToggleThumb,
    alt: "Unity 用户端第二关：风格化处理图像与实拍照片切换界面",
  },
  {
    id: "stage2-hint",
    stageId: "episode",
    stageLabel: "02 · 子事件主题",
    shortTitle: "细节线索弹窗",
    description: "展示「挑选饮料」货架实拍图与文字线索，辅助用户辨识该子事件中的关键动作与环境。",
    image: unityStage2HintImg,
    thumbImage: unityStage2HintThumb,
    alt: "Unity 用户端第二关提示：挑选饮料细节弹窗",
  },
  {
    id: "stage3-sort-init",
    stageId: "sequence",
    stageLabel: "03 · 子事件排序",
    shortTitle: "子事件时间轴排序",
    description: "汇总超市内 4 个关键子事件卡片，引导通过顺序选择重构各子事件的时间关系。",
    image: unityStage3InitImg,
    thumbImage: unityStage3InitThumb,
    alt: "Unity 用户端第三关：子事件时间线排序初始界面",
  },
  {
    id: "stage3-sort-progress",
    stageId: "sequence",
    stageLabel: "03 · 子事件排序",
    shortTitle: "序列进度与得分",
    description: "实时记录已选定的子事件序列（进入超市 → 挑选果蔬）并给予星星反馈激励。",
    image: unityStage3ProgressImg,
    thumbImage: unityStage3ProgressThumb,
    alt: "Unity 用户端第三关选对界面：子事件排序进度 2/4",
  },
  {
    id: "stage4-entity",
    stageId: "item",
    stageLabel: "04 · 交互实体",
    shortTitle: "交互实体辨识",
    description: "聚焦「挑选水果和蔬菜」子事件，从候选实体卡片中选出实际交互过的购买物品。",
    image: unityStage4SelectImg,
    thumbImage: unityStage4SelectThumb,
    alt: "Unity 用户端第四关：挑选水果和蔬菜交互实体选择界面",
  },
  {
    id: "stage4-confirm",
    stageId: "item",
    stageLabel: "04 · 交互实体",
    shortTitle: "目标实体选中",
    description: "确认选中交互实体「茄子」计入该子事件清单，同步累计星星积分并保留「？」提示。",
    image: unityStage4ConfirmImg,
    thumbImage: unityStage4ConfirmThumb,
    alt: "Unity 用户端第四关选对界面：选中茄子交互实体确认",
  },
];

interface AnnotationRect {
  left: string;
  top: string;
  width: string;
  height: string;
  showBadge?: boolean;
}

interface ScreenAnnotationItem {
  number: string;
  title: string;
  description: string;
  boxes: AnnotationRect[];
}

const TASK_SETUP_ANNOTATIONS: ScreenAnnotationItem[] = [
  {
    number: "1",
    title: "患者编号及活动信息表单｜任务关联",
    description: "以患者与单次活动为管理单位，将生成材料和后续训练表现对应起来。",
    boxes: [{ left: "21%", top: "13.5%", width: "36.5%", height: "27%", showBadge: true }],
  },
  {
    number: "2",
    title: "时间、地点、采购清单及混淆选项数量｜参数分层",
    description:
      "区分活动上下文、实验任务信息和训练参数，将专业人员需要配置的内容集中到同一任务表单。",
    boxes: [
      { left: "21.5%", top: "41.5%", width: "35.5%", height: "20%", showBadge: true },
      { left: "60%", top: "35.5%", width: "35.5%", height: "26%", showBadge: true },
    ],
  },
  {
    number: "3",
    title: "视频上传及提交操作｜统一任务入口",
    description: "将视频输入与任务配置合并，提交后进入材料生成流程。",
    boxes: [{ left: "21%", top: "67%", width: "74.5%", height: "31.5%", showBadge: true }],
  },
];

const TASK_SETUP_CONFIG_ROWS = [
  { config: "患者编号", usage: "将训练任务与表现记录关联至相应患者" },
  { config: "时间、地点", usage: "向 VLM 提供活动背景信息" },
  {
    config: "采购清单",
    usage: "组织购物实验任务；与视觉识别输入分离，让模型依据真实画面识别交互物品",
  },
  { config: "混淆选项数量", usage: "控制训练中生成的干扰选项数量" },
  { config: "视频上传", usage: "提供个性化回忆材料的来源" },
] as const;

const PROCESSING_OVERVIEW_ANNOTATIONS: ScreenAnnotationItem[] = [
  {
    number: "1",
    title: "AI 处理进度及 Unity 就绪状态｜异步任务状态可见",
    description: "让工作人员了解处理进展及何时可以启动患者端训练，支持安排下一阶段工作。",
    boxes: [{ left: "21%", top: "14%", width: "74.5%", height: "13%", showBadge: true }],
  },
  {
    number: "2",
    title: "活动概览、事件时间段与关键帧｜分层组织 AI 输出",
    description: "按活动—事件组织生成材料，先浏览整体内容，再定位具体事件。",
    boxes: [
      { left: "21%", top: "31%", width: "74.5%", height: "53.5%", showBadge: true },
      { left: "21%", top: "88%", width: "74.5%", height: "11%", showBadge: false },
    ],
  },
];

const PROCESSING_ENTITY_ANNOTATIONS: ScreenAnnotationItem[] = [
  {
    number: "1",
    title: "交互实体、对应关键帧、视觉及行为标签｜结果与来源关联",
    description: "将生成的结构化实体信息与真实画面对应，便于工作人员理解和检查材料。",
    boxes: [
      { left: "29.5%", top: "43.5%", width: "15.2%", height: "35.5%", showBadge: true },
      { left: "45.8%", top: "43.5%", width: "45.2%", height: "19.5%", showBadge: false },
    ],
  },
  {
    number: "2",
    title: "实体细节问题及选项｜基于实体生成的回忆材料",
    description:
      "AI 材料生成工作流在提取并核验每个交互实体后，进一步为其生成对应的「实体细节问题」及干扰选项，共同构成患者端第四关可直接使用的回忆材料。",
    boxes: [{ left: "45.8%", top: "64.5%", width: "45.2%", height: "14.5%", showBadge: true }],
  },
];

const RECALL_REPORT_ANNOTATIONS: ScreenAnnotationItem[] = [
  {
    number: "1",
    title: "得分、错误次数、提示请求及耗时｜表现概览",
    description: "从正确性、辅助需求和完成效率等角度呈现单次训练表现。",
    boxes: [
      { left: "84%", top: "16%", width: "11%", height: "9%", showBadge: false },
      { left: "20.5%", top: "34.5%", width: "75.5%", height: "14.5%", showBadge: true },
    ],
  },
  {
    number: "2",
    title: "详细交互日志｜从概览下钻到过程",
    description: "根据具体答题、错误和提示记录定位患者的回忆困难，为专业人员回顾训练提供信息。",
    boxes: [{ left: "22.5%", top: "78.5%", width: "71%", height: "14%", showBadge: true }],
  },
];

const COLLABORATION_FLOW = [
  {
    step: "01",
    stage: "训练准备",
    role: "康复师／实验员",
    task: "配置本次活动与训练任务",
    tone: "blue" as const,
  },
  {
    step: "02",
    stage: "生活记录",
    role: "患者",
    task: "记录实际发生的活动",
    tone: "slate" as const,
  },
  {
    step: "03",
    stage: "材料生成",
    role: "AI",
    task: "提取事件、核验实体、生成问题与线索",
    tone: "blue" as const,
  },
  {
    step: "04",
    stage: "回忆训练",
    role: "患者",
    task: "完成渐进式回忆任务",
    tone: "green" as const,
  },
  {
    step: "05",
    stage: "表现回顾",
    role: "康复师／实验员",
    task: "了解答题结果、提示使用和交互过程",
    tone: "blue" as const,
  },
];

const AI_PIPELINE_STEPS = [
  "第一人称音视频及活动上下文",
  "全局视频理解",
  "候选事件与实体",
  "交互帧提取与实体身份核验",
  "事件仲裁与结构修正",
  "生成问题及回忆线索",
  "Unity 训练任务与 Web 材料展示",
];

const FUTURE_DIRECTIONS = [
  {
    step: "01",
    title: "材料质量与成本",
    description: "探索专用视觉识别、OCR 与检索组合，提高回忆材料生成质量并优化处理时延与成本。",
    icon: ScanSearch,
    spanClass: "md:col-span-2",
  },
  {
    step: "02",
    title: "医生端工作流",
    description: "增加回忆材料核验与修正功能，完善专业人员的任务管理流程。",
    icon: ClipboardCheck,
    spanClass: "md:col-span-2",
  },
  {
    step: "03",
    title: "自适应渐进式引导",
    description: "根据个体差异、答题历史及提示效果调整线索强度和节奏。",
    icon: SlidersHorizontal,
    spanClass: "md:col-span-2",
  },
  {
    step: "04",
    title: "事件排序难度分级",
    description: "从两事件先后判断、部分补全逐步扩展到完整序列重构。",
    icon: ListOrdered,
    spanClass: "md:col-span-3",
  },
  {
    step: "05",
    title: "居家应用",
    description: "探索家属协助记录、患者在家训练的持续使用流程。",
    icon: Home,
    spanClass: "md:col-span-3",
  },
] as const;

interface ZoomedMediaState {
  title: string;
  subtitle: string;
  image: string;
  webpSrcSet?: string;
  alt: string;
}

interface AnnotatedScreenshotProps {
  image: string;
  webpSrcSet?: string;
  sizes?: string;
  alt: string;
  annotations: ScreenAnnotationItem[];
  activeIndex: number | null;
  onZoom: () => void;
}

function AnnotatedScreenshot({
  image,
  webpSrcSet,
  sizes,
  alt,
  annotations,
  activeIndex,
  onZoom,
}: AnnotatedScreenshotProps) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-[#cbd5e1] bg-white shadow-xs">
      <OptimizedImage
        src={image}
        webpSrcSet={webpSrcSet}
        sizes={sizes ?? "(max-width: 1024px) 94vw, 640px"}
        alt={alt}
        placeholderTone="light"
        onClick={onZoom}
        className="w-full h-auto block cursor-zoom-in"
      />
      {annotations.map((ann, idx) => {
        const isHighlighted = activeIndex === idx;
        return ann.boxes.map((box, bIdx) => (
          <div
            key={`${ann.number}-${bIdx}`}
            style={{
              left: box.left,
              top: box.top,
              width: box.width,
              height: box.height,
            }}
            className={`absolute rounded-lg pointer-events-none transition-all duration-150 ${
              isHighlighted
                ? "border-2 border-[#0284c7] bg-[#0284c7]/10 shadow-[0_0_0_2px_rgba(255,255,255,0.85)] z-20"
                : "border-[1.5px] border-[#0284c7]/80 bg-[#0284c7]/[0.04] z-10"
            }`}
          >
            {box.showBadge !== false && (
              <span
                className={`absolute -top-2.5 -left-2.5 w-5 h-5 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shadow-sm ring-2 ring-white transition-transform ${
                  isHighlighted
                    ? "bg-[#0f172a] text-white scale-110"
                    : "bg-[#0284c7] text-white"
                }`}
              >
                {ann.number}
              </span>
            )}
          </div>
        ));
      })}
    </div>
  );
}

export function LifelogProject() {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomedMedia, setZoomedMedia] = useState<ZoomedMediaState | null>(null);

  const [hoveredTaskAnn, setHoveredTaskAnn] = useState<number | null>(null);
  const [hoveredOverviewAnn, setHoveredOverviewAnn] = useState<number | null>(null);
  const [hoveredEntityAnn, setHoveredEntityAnn] = useState<number | null>(null);
  const [hoveredReportAnn, setHoveredReportAnn] = useState<number | null>(null);

  const activeScreen = UNITY_SCREENS[activeScreenIndex];

  useEffect(() => {
    if (!isLightboxOpen && !zoomedMedia) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
        setZoomedMedia(null);
      } else if (isLightboxOpen && event.key === "ArrowLeft") {
        setActiveScreenIndex((prev) => (prev - 1 + UNITY_SCREENS.length) % UNITY_SCREENS.length);
      } else if (isLightboxOpen && event.key === "ArrowRight") {
        setActiveScreenIndex((prev) => (prev + 1) % UNITY_SCREENS.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, zoomedMedia]);

  const handleStageSelect = (stageId: string) => {
    const firstIndex = UNITY_SCREENS.findIndex((item) => item.stageId === stageId);
    if (firstIndex !== -1) {
      setActiveScreenIndex(firstIndex);
    }
  };

  const handlePrev = () => {
    setActiveScreenIndex((prev) => (prev - 1 + UNITY_SCREENS.length) % UNITY_SCREENS.length);
  };

  const handleNext = () => {
    setActiveScreenIndex((prev) => (prev + 1) % UNITY_SCREENS.length);
  };

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#0284c7] selection:text-white overflow-x-clip flex flex-col">
      {/* Top Sticky Anchor Navigation */}
      <ProjectStickyNav
        backTo="/#work-lifelog"
        items={LIFELOG_NAV_ITEMS}
        theme={PROJECT_NAV_THEMES.lifelog}
      />

      <main className="flex-1 w-full">
        {/* Hero｜产品概述 */}
        <section className="w-full bg-white border-b border-[#e2e8f0]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0284c7] mb-2.5 tracking-wide">
                <span className="font-display font-bold text-[#0f172a]">Lifelog</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">·</span>
                <span>团队研究项目 · 2025.11–2026.8</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-editorial-cn font-bold tracking-tight text-[#0f172a] leading-[1.2] mb-4 text-balance">
                基于第一人称生活影像的情景记忆训练系统
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl mb-7">
                将患者亲身经历的生活视频，通过 AI 自动转化为个性化回忆训练任务，促进自主记忆检索与记忆巩固，并帮助康复师了解患者的回忆表现。
              </p>
            </div>

            {/* Personal Contribution Strip */}
            <div className="pt-5 border-t border-[#e2e8f0] flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
              <div className="text-xs font-semibold text-[#0284c7] tracking-wide shrink-0">
                个人贡献
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: "医生端工作流与信息架构", dot: "bg-[#0284c7]" },
                  { label: "患者端 Unity 原型实现", dot: "bg-[#16a34a]" },
                  { label: "AI 材料生成流程开发与调试", dot: "bg-[#0284c7]" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="px-3.5 py-2 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] inline-flex items-center gap-2 text-xs font-medium text-[#0f172a]"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${item.dot} shrink-0`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Preserved Soy Milk Case System Flow Diagram directly below Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10">
          <Reveal as="figure" className="bg-white rounded-2xl border border-[#e2e8f0] p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-2.5">
            {/* Diagram Title */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-2.5 border-b border-[#e2e8f0]">
              <h3 className="text-base sm:text-lg font-editorial-cn font-bold text-[#0f172a] leading-snug">
                从非结构化生活记录到结构化回忆训练
              </h3>
              <div className="text-[11px] text-[#64748b] font-medium flex flex-wrap items-center gap-y-0.5">
                <span>生活记录</span>
                <span aria-hidden="true" className="mx-1 text-[#cbd5e1]">→</span>
                <span className="text-[#0284c7]">结构化理解</span>
                <span aria-hidden="true" className="mx-1 text-[#cbd5e1]">→</span>
                <span className="text-[#16a34a]">回忆训练</span>
                <span aria-hidden="true" className="mx-1 text-[#cbd5e1]">→</span>
                <span>表现回顾</span>
              </div>
            </div>

            {/* Top 3-Column Horizontal Flow (Compact Single-Screen Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_16px_minmax(0,1.26fr)_16px_minmax(0,1.08fr)] gap-3 lg:gap-x-1.5 items-stretch">
              {/* ── Stage 01 · 生活记录 ── */}
              <div className="rounded-xl bg-[#f8fafc] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1 pb-2 border-b border-[#e2e8f0]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#0f172a] text-white font-mono text-[10px] font-bold leading-none tabular-nums">
                      01
                    </span>
                    <h4 className="text-base font-editorial-cn font-bold text-[#0f172a] tracking-tight">
                      生活记录
                    </h4>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    记录患者亲历的真实活动。
                  </p>
                </div>

                {/* Wearable Camera Photo */}
                <div className="bg-white/95 rounded-lg p-2 grid grid-cols-[108px_1fr] gap-2.5 items-center">
                  <div className="rounded overflow-hidden bg-[#f1f5f9] aspect-[4/3]">
                    <OptimizedImage
                      src={FLOW_MEDIA.wearableCameraPhoto}
                      alt="患者佩戴第一视角相机实拍"
                      priority
                      disableLoadFade
                      placeholderTone="light"
                      sizes="120px"
                      onClick={() =>
                        setZoomedMedia({
                          title: "01 生活记录 · 患者佩戴第一视角相机",
                          subtitle: "从非结构化生活记录到结构化回忆训练",
                          image: FLOW_MEDIA.wearableCameraPhoto,
                          alt: "患者佩戴第一视角相机实拍",
                        })
                      }
                      className="w-full h-full object-contain block cursor-zoom-in"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-medium text-[#0f172a]">
                      第一视角设备采集
                    </div>
                    <p className="text-[11px] text-[#64748b] leading-snug">
                      胸前佩戴第一视角相机记录日常活动画面
                    </p>
                  </div>
                </div>

                {/* 3 Chronological Video Frames (Horizontal Strip) */}
                <div className="pt-2 border-t border-[#e2e8f0] space-y-1.5">
                  <div className="text-[11px] font-medium text-[#475569]">
                    按时间顺序提取视频帧
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      {
                        time: "03:30",
                        src: FLOW_MEDIA.frame3m30s,
                        alt: "03:30 第一视角画面：伸手前往冷柜上层拿取饮品",
                      },
                      {
                        time: "03:35",
                        src: FLOW_MEDIA.frame3m35s,
                        alt: "03:35 第一视角画面：从冷柜中拿取豆奶",
                      },
                      {
                        time: "03:47",
                        src: FLOW_MEDIA.frame3m47s,
                        alt: "03:47 第一视角画面：手持并展示棕色豆奶包装",
                      },
                    ].map((frame) => (
                      <div key={frame.time} className="space-y-1">
                        <div className="rounded overflow-hidden bg-black aspect-video">
                          <OptimizedImage
                            src={frame.src}
                            alt={frame.alt}
                            priority
                            disableLoadFade
                            placeholderTone="dark"
                            sizes="120px"
                            onClick={() =>
                              setZoomedMedia({
                                title: `01 生活记录 · 视频帧 ${frame.time}`,
                                subtitle: "第一视角视频时间序列",
                                image: frame.src,
                                alt: frame.alt,
                              })
                            }
                            className="w-full h-full object-contain block cursor-zoom-in"
                          />
                        </div>
                        <div className="text-[10px] font-mono text-[#475569] tabular-nums text-center">
                          {frame.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Arrow 01 -> 02 */}
              <div className="flex items-center justify-center text-[#94a3b8]" aria-hidden="true">
                <ArrowRight size={15} className="hidden lg:block shrink-0" />
                <ArrowDown size={15} className="lg:hidden shrink-0" />
              </div>

              {/* ── Stage 02 · 结构化理解 (Wider Highlighted Center Stage) ── */}
              <div className="rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1 pb-2 border-b border-[#bae6fd]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#0284c7] text-white font-mono text-[10px] font-bold leading-none tabular-nums">
                      02
                    </span>
                    <h4 className="text-base font-editorial-cn font-bold text-[#0f172a] tracking-tight">
                      结构化理解
                    </h4>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    提取与回忆训练相关的活动、事件及实体。
                  </p>
                </div>

                {/* 3-Level Structured Hierarchy */}
                <div className="flex-1 flex flex-col justify-between gap-2">
                  {/* Level 1: 活动主题 */}
                  <div className="bg-white/95 rounded-lg px-3 py-2 space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-[#0284c7]">
                        活动主题
                      </span>
                      <span className="text-[10px] text-[#64748b]">
                        对应整体活动回忆
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#0f172a]">
                      逛便利店
                    </div>
                  </div>

                  {/* Level 2: 事件 */}
                  <div className="bg-white/95 rounded-lg px-3 py-2 space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-[#0284c7]">
                        事件
                      </span>
                      <span className="text-[10px] text-[#64748b]">
                        对应活动情节与顺序回忆
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#0f172a]">
                      挑选冷藏饮品
                      <span className="ml-1 font-mono text-[11px] font-normal text-[#475569] tabular-nums">
                        （03:44—05:24）
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] leading-snug">
                      查看冷柜饮品，拿取并展示商品。
                    </p>
                  </div>

                  {/* Level 3: 交互实体 */}
                  <div className="bg-white rounded-lg border border-[#7dd3fc] px-3 py-2 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-[#0284c7]">
                        交互实体 · 豆奶
                      </span>
                      <span className="text-[10px] text-[#0369a1] font-medium">
                        实体与视觉细节回忆材料
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_118px] gap-2.5 items-center pt-1 border-t border-[#e2e8f0]">
                      <dl className="space-y-1 text-[11px] leading-snug">
                        <div>
                          <dt className="text-[#64748b] inline">视觉特征：</dt>
                          <dd className="text-[#0f172a] font-medium inline">长方体纸盒、品牌文字清晰</dd>
                        </div>
                        <div>
                          <dt className="text-[#64748b] inline">交互行为：</dt>
                          <dd className="text-[#0f172a] font-medium inline">从冷柜拿取、手持展示</dd>
                        </div>
                      </dl>

                      <div className="space-y-0.5">
                        <div className="rounded overflow-hidden bg-black aspect-video">
                          <OptimizedImage
                            src={FLOW_MEDIA.frame3m47s}
                            alt="实体与视觉细节回忆材料：03:47 手持棕色豆奶盒关键帧"
                            priority
                            disableLoadFade
                            placeholderTone="dark"
                            sizes="130px"
                            onClick={() =>
                              setZoomedMedia({
                                title: "02 结构化理解 · 豆奶视觉细节对应视频帧（03:47）",
                                subtitle: "交互实体：豆奶 · 长方体纸盒、品牌文字清晰",
                                image: FLOW_MEDIA.frame3m47s,
                                alt: "实体与视觉细节回忆材料：03:47 手持棕色豆奶盒关键帧",
                              })
                            }
                            className="w-full h-full object-contain block cursor-zoom-in"
                          />
                        </div>
                        <div className="text-[10px] font-mono tabular-nums text-[#0284c7] text-right">
                          03:47
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow 02 -> 03 */}
              <div className="flex items-center justify-center text-[#0284c7]" aria-hidden="true">
                <ArrowRight size={15} className="hidden lg:block shrink-0" />
                <ArrowDown size={15} className="lg:hidden shrink-0" />
              </div>

              {/* ── Stage 03 · 回忆训练 ── */}
              <div className="rounded-xl bg-[#f0fdf4] p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1 pb-2 border-b border-[#bbf7d0]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#16a34a] text-white font-mono text-[10px] font-bold leading-none tabular-nums">
                      03
                    </span>
                    <h4 className="text-base font-editorial-cn font-bold text-[#0f172a] tracking-tight">
                      回忆训练
                    </h4>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    将结构化材料转化为可执行的训练任务。
                  </p>
                </div>

                {/* Generated Recall Question */}
                <div className="bg-white/95 rounded-lg p-2.5 space-y-2">
                  <div className="text-[11px] font-semibold tracking-wide text-[#16a34a]">
                    第四关 · 细节回忆题目示例
                  </div>
                  <p className="text-xs font-semibold text-[#0f172a] leading-snug">
                    你当时看到的这盒豆奶，包装是什么颜色？
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                    <div className="px-2 py-1 rounded bg-[#f0fdf4] border border-[#86efac] flex items-center gap-1 text-[#166534] font-medium">
                      <Check size={11} strokeWidth={2.5} aria-hidden="true" className="shrink-0" />
                      <span>正确选项：棕色</span>
                    </div>
                    <div className="px-2 py-1 rounded bg-[#f8fafc] text-[#475569] flex items-center">
                      <span>混淆选项：白色</span>
                    </div>
                  </div>
                </div>

                {/* Unity Patient UI & Tablet Photo Side-by-Side */}
                <div className="pt-2 border-t border-[#dcfce7] grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <div className="rounded overflow-hidden bg-white aspect-[4/3]">
                      <OptimizedImage
                        src={FLOW_MEDIA.unityPromptExample}
                        alt="患者端训练界面示例：我的今日活动回忆任务"
                        priority
                        disableLoadFade
                        placeholderTone="light"
                        sizes="160px"
                        onClick={() =>
                          setZoomedMedia({
                            title: "03 回忆训练 · 患者端训练界面示例",
                            subtitle: "基于生活经历生成的渐进式回忆任务界面",
                            image: FLOW_MEDIA.unityPromptExample,
                            alt: "患者端训练界面示例：我的今日活动回忆任务",
                          })
                        }
                        className="w-full h-full object-contain block cursor-zoom-in"
                      />
                    </div>
                    <div className="text-[10px] text-[#475569] leading-tight">
                      患者端训练界面示例
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="rounded overflow-hidden bg-white aspect-[4/3]">
                      <OptimizedImage
                        src={FLOW_MEDIA.patientTabletPhoto}
                        alt="患者使用平板进行回忆训练实拍"
                        priority
                        disableLoadFade
                        placeholderTone="light"
                        sizes="160px"
                        onClick={() =>
                          setZoomedMedia({
                            title: "03 回忆训练 · 患者使用平板训练实拍",
                            subtitle: "平板端交互回忆训练现场",
                            image: FLOW_MEDIA.patientTabletPhoto,
                            alt: "患者使用平板进行回忆训练实拍",
                          })
                        }
                        className="w-full h-full object-contain block cursor-zoom-in"
                      />
                    </div>
                    <div className="text-[10px] text-[#475569] leading-tight">
                      患者使用平板进行训练
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Downward Flow Connector: 03 回忆训练 -> 04 表现回顾 */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748b]" aria-hidden="true">
              <ArrowDown size={13} className="text-[#94a3b8] shrink-0" />
              <span>训练完成后，患者端表现数据回传至医生端</span>
            </div>

            {/* ── Bottom Band: Stage 04 · 表现回顾 ── */}
            <div className="rounded-xl bg-[#f8fafc] p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-2 border-b border-[#e2e8f0]">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#0f172a] text-white font-mono text-[10px] font-bold leading-none tabular-nums">
                    04
                  </span>
                  <h4 className="text-base font-editorial-cn font-bold text-[#0f172a] tracking-tight">
                    表现回顾
                  </h4>
                </div>
                <p className="text-[11px] text-[#475569]">
                  训练完成后，患者端将训练表现回传至医生端，为康复师提供回忆表现评估依据。
                </p>
              </div>

              {/* Structured Metrics & Interaction Log (Compact Horizontal Row) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
                <div className="lg:col-span-5 bg-white/95 rounded-lg p-2.5 flex flex-col justify-between gap-2">
                  <div className="text-[11px] font-semibold tracking-wide text-[#0284c7]">
                    核心评估指标
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 flex-1">
                    {[
                      { label: "任务得分", value: "85", unit: "分" },
                      { label: "错误次数", value: "1", unit: "次" },
                      { label: "提示请求次数", value: "1", unit: "次" },
                      { label: "答题耗时", value: "42", unit: "秒" },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded bg-[#f8fafc] px-2.5 py-2 flex flex-col justify-between"
                      >
                        <div className="text-[11px] font-normal text-[#64748b] whitespace-nowrap">
                          {metric.label}
                        </div>
                        <div className="flex items-baseline gap-0.5 mt-1">
                          <span className="text-xl sm:text-2xl font-mono font-bold text-[#0f172a] leading-none tabular-nums tracking-tight">
                            {metric.value}
                          </span>
                          <span className="text-[11px] font-sans font-medium text-[#64748b]">
                            {metric.unit}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white/95 rounded-lg p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-wide text-[#0284c7]">
                      详细交互记录
                    </span>
                    <span className="text-[10px] font-normal text-[#7c8b9f]">
                      按回忆任务节点记录
                    </span>
                  </div>
                  <div className="divide-y divide-[#f1f5f9]">
                    <div className="py-1.5 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5">
                        <span className="text-xs font-bold text-[#0f172a]">活动主题 · 逛便利店</span>
                        <span className="text-[11px] font-normal text-[#7c8b9f]">耗时 11s · 未请求提示</span>
                      </div>
                      <span className="text-[11px] font-mono font-medium text-[#16a34a] tabular-nums shrink-0">
                        一次通过
                      </span>
                    </div>
                    <div className="py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5">
                        <span className="text-xs font-bold text-[#0f172a]">事件节点 · 挑选冷藏饮品</span>
                        <span className="text-[11px] font-normal text-[#7c8b9f]">查看提示帧后确认顺序</span>
                      </div>
                      <span className="text-[11px] font-mono font-medium text-[#0284c7] tabular-nums shrink-0">
                        提示 1 次
                      </span>
                    </div>
                    <div className="py-1.5 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5">
                        <span className="text-xs font-bold text-[#0f172a]">实体细节 · 豆奶包装颜色</span>
                        <span className="text-[11px] font-normal text-[#7c8b9f]">耗时 14s · 回答正确</span>
                      </div>
                      <span className="text-[11px] font-mono font-medium text-[#16a34a] tabular-nums shrink-0">
                        选择「棕色」
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Summary */}
            <figcaption className="pt-2 border-t border-[#e2e8f0] text-xs text-[#334155] leading-snug">
              根据回忆任务需要筛选、组织生活信息，并生成与真实经历相关的训练问题。
            </figcaption>
          </Reveal>
        </section>

        {/* Main Case Study Content */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-14 space-y-14">
          {/* 01 · 用户需求与产品机会 */}
          <section id="opportunities" className="space-y-6 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#e2e8f0]">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#0284c7] mb-1.5">
                  <span className="font-mono font-semibold tabular-nums">01</span>
                  <span aria-hidden="true" className="text-[#cbd5e1]">/</span>
                  <span>用户需求与产品机会</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold tracking-tight text-[#0f172a]">
                  让日常生活成为持续的记忆训练材料
                </h2>
              </div>
              <div className="text-xs text-[#64748b] sm:whitespace-nowrap shrink-0">
                来源：前期文献研究与用户访谈
              </div>
            </div>

            {/* Region 1: 目标用户与现有干预方式（左右双栏连续区域） */}
            <Reveal className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e2e8f0]">
              {/* Left: Scannable Target Audience & Significance */}
              <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#e0f2fe]/80 text-[#0369a1] text-[11px] font-semibold tracking-wide">
                      目标用户
                    </span>
                    <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#0f172a] leading-snug">
                      情景记忆障碍人群
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[#334155]">
                      重点关注中老年用户的早期记忆干预需求。
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2.5 border-t border-[#f1f5f9] text-xs sm:text-[13px] leading-relaxed text-[#475569]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-1.5 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-[#0f172a]">障碍表现：</span>
                        难以回忆近期亲身经历的事件，例如去了哪里、做过什么、事情如何发生。
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-1.5 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-[#0f172a]">生活影响：</span>
                        日常独立生活能力和社会交往受到影响。
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-1.5 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-[#0f172a]">人群选择依据：</span>
                        情景记忆容易受到老化影响，其损害也是阿尔茨海默病的早期核心症状之一。
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#e2e8f0] space-y-1.5">
                  <h4 className="text-sm font-semibold text-[#0f172a]">
                    记忆训练的意义
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                    如同身体康复需要反复练习动作，记忆训练通过持续的检索练习促进记忆巩固，以维持记忆功能、延缓记忆衰退为长期干预目标。
                  </p>
                </div>
              </div>

              {/* Right: Existing Interventions Comparison */}
              <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#0f172a]">
                    现有干预方式
                  </h3>
                  <div className="border-t border-b border-[#e2e8f0] overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                      <thead>
                        <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                          <th className="py-2.5 px-3 font-medium text-[#64748b] w-20 sm:w-24">对比维度</th>
                          <th className="py-2.5 px-3 font-semibold text-[#475569]">标准化记忆训练</th>
                          <th className="py-2.5 px-3 font-semibold text-[#0284c7] bg-[#f0f9ff]/60">
                            生活化记忆干预
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f1f5f9] text-[#334155]">
                        <tr>
                          <th scope="row" className="py-2.5 px-3 font-medium text-[#64748b] align-top">
                            材料来源
                          </th>
                          <td className="py-2.5 px-3 align-top">预设的词语、图片等标准化材料</td>
                          <td className="py-2.5 px-3 align-top bg-[#f0f9ff]/30 font-medium text-[#0f172a]">
                            患者亲身经历的日常活动
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-2.5 px-3 font-medium text-[#64748b] align-top">
                            任务示例
                          </th>
                          <td className="py-2.5 px-3 align-top">记住一组词语，随后回忆其中的内容</td>
                          <td className="py-2.5 px-3 align-top bg-[#f0f9ff]/30 text-[#0f172a]">
                            回忆今天上午去超市时买过什么、经历了哪些事情
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-2.5 px-3 font-medium text-[#64748b] align-top">
                            方式特点
                          </th>
                          <td className="py-2.5 px-3 align-top">材料统一，便于控制任务难度与评估</td>
                          <td className="py-2.5 px-3 align-top bg-[#f0f9ff]/30 text-[#0f172a]">
                            具有个人关联性，贴近日常生活中的记忆需求
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="border-l-2 border-[#0284c7] bg-[#f0f9ff]/60 px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-[#0f172a] leading-relaxed">
                  生活化干预利用真实经历中的场景、行为和物品作为回忆线索，使日常生活本身成为认知干预的材料。
                </div>
              </div>
            </Reveal>

            {/* Region 2: 连续推导链（用户洞察 → 核心痛点 → 产品机会 → 设计方向 → 理论依据） */}
            <Reveal delayMs={60} className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              {/* Sub-region A: 用户洞察（标题与访谈规模同区 + 三角色横向矩阵） */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-3 border-b border-[#e2e8f0]">
                  <h3 className="text-base sm:text-lg font-editorial-cn font-bold text-[#0f172a]">
                    用户洞察
                  </h3>
                  <div className="text-xs font-medium text-[#0284c7]">
                    半结构化访谈 · 5 位康复师 · 6 位情景记忆障碍老年人及其家属（60–75 岁）
                  </div>
                </div>

                {/* Desktop: Shared Left Row-Header Matrix (NN/g Comparison Pattern) */}
                <div className="hidden md:block border border-[#e2e8f0] rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse table-fixed">
                    <colgroup>
                      <col className="w-28" />
                      <col />
                      <col />
                      <col />
                    </colgroup>
                    <thead>
                      <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                        <th className="py-3 px-4 text-[11px] font-medium text-[#64748b] border-r border-[#e2e8f0] whitespace-nowrap">
                          对比维度
                        </th>
                        {[
                          { role: "患者", roleTone: "text-[#15803d]", dotTone: "bg-[#16a34a]" },
                          { role: "家属", roleTone: "text-[#0f172a]", dotTone: "bg-[#64748b]" },
                          { role: "康复师", roleTone: "text-[#0284c7]", dotTone: "bg-[#0284c7]" },
                        ].map((col, idx) => (
                          <th
                            key={col.role}
                            className={`py-3 px-4 text-sm font-bold ${col.roleTone} ${
                              idx < 2 ? "border-r border-[#e2e8f0]" : ""
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${col.dotTone}`} aria-hidden="true" />
                              <span>{col.role}</span>
                            </span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0] text-[13px] leading-relaxed">
                      <tr>
                        <th
                          scope="row"
                          className="py-3.5 px-4 text-xs font-semibold text-[#475569] bg-[#f8fafc]/70 border-r border-[#e2e8f0] align-top whitespace-nowrap"
                        >
                          实际困难
                        </th>
                        <td className="py-3.5 px-4 text-[#475569] border-r border-[#e2e8f0] align-top">
                          近期经历容易遗忘，主动记录难以长期坚持
                        </td>
                        <td className="py-3.5 px-4 text-[#475569] border-r border-[#e2e8f0] align-top">
                          日常需要提醒患者记录、协助回忆
                        </td>
                        <td className="py-3.5 px-4 text-[#475569] align-top">
                          主要依靠日常对话与提问进行回忆引导，表现评估较粗略
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="py-3.5 px-4 text-xs font-semibold text-[#0369a1] bg-[#f0f9ff]/60 border-r border-[#e2e8f0] align-top whitespace-nowrap"
                        >
                          用户需求
                        </th>
                        <td className="py-3.5 px-4 font-semibold text-[#0f172a] bg-[#f0f9ff]/20 border-r border-[#e2e8f0] align-top">
                          便捷获得回忆材料，并在适当提示下自主回忆
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#0f172a] bg-[#f0f9ff]/20 border-r border-[#e2e8f0] align-top">
                          降低重复提醒与辅助负担
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#0f172a] bg-[#f0f9ff]/20 align-top">
                          结构化引导流程与细粒度表现记录
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Mobile: Stacked Role Cards */}
                <div className="md:hidden divide-y divide-[#e2e8f0] border border-[#e2e8f0] rounded-xl overflow-hidden bg-[#f8fafc]/40">
                  {[
                    {
                      role: "患者",
                      roleTone: "text-[#15803d]",
                      dotTone: "bg-[#16a34a]",
                      difficulty: "近期经历容易遗忘，主动记录难以长期坚持",
                      need: "便捷获得回忆材料，并在适当提示下自主回忆",
                    },
                    {
                      role: "家属",
                      roleTone: "text-[#0f172a]",
                      dotTone: "bg-[#64748b]",
                      difficulty: "日常需要提醒患者记录、协助回忆",
                      need: "降低重复提醒与辅助负担",
                    },
                    {
                      role: "康复师",
                      roleTone: "text-[#0284c7]",
                      dotTone: "bg-[#0284c7]",
                      difficulty: "主要依靠日常对话与提问进行回忆引导，表现评估较粗略",
                      need: "结构化引导流程与细粒度表现记录",
                    },
                  ].map((item) => (
                    <div key={item.role} className="p-4 space-y-3">
                      <div className="pb-2 border-b border-[#e2e8f0] flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${item.dotTone}`} aria-hidden="true" />
                        <h4 className={`text-sm font-bold ${item.roleTone}`}>
                          {item.role}
                        </h4>
                      </div>
                      <dl className="space-y-2 text-xs leading-relaxed">
                        <div className="space-y-0.5">
                          <dt className="text-[11px] font-semibold text-[#64748b]">实际困难</dt>
                          <dd className="text-[#475569]">{item.difficulty}</dd>
                        </div>
                        <div className="space-y-0.5">
                          <dt className="text-[11px] font-semibold text-[#0369a1]">用户需求</dt>
                          <dd className="text-[#0f172a] font-semibold">{item.need}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-region B: 核心痛点（左右双栏与下方设计方向直接纵向对应） */}
              <div className="border-t border-[#e2e8f0] bg-[#f8fafc]/70 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e2e8f0]">
                <div className="px-5 sm:px-6 py-4 space-y-1.5">
                  <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#f1f5f9] border border-[#e2e8f0] font-mono text-[10px] font-semibold tracking-wide text-[#475569]">
                    核心痛点 01
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                    <span className="font-semibold text-[#0f172a]">材料获取与组织：</span>
                    每位患者每天的经历都不同，个性化回忆材料需要持续采集、筛选与整理。
                  </p>
                </div>

                <div className="px-5 sm:px-6 py-4 space-y-1.5">
                  <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#f1f5f9] border border-[#e2e8f0] font-mono text-[10px] font-semibold tracking-wide text-[#475569]">
                    核心痛点 02
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                    <span className="font-semibold text-[#0f172a]">回忆过程引导：</span>
                    患者难以独立开展深入回忆，需要适时、适度的提问与线索支持。
                  </p>
                </div>
              </div>

              {/* Sub-region C: 产品机会（承上启下中心问题高亮带） */}
              <div className="border-t border-b border-[#bae6fd] bg-[#f0f9ff] px-5 sm:px-6 py-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0284c7]">
                  <ArrowDown size={13} aria-hidden="true" />
                  <span>产品机会</span>
                </div>
                <h3 className="text-base sm:text-xl font-editorial-cn font-bold text-[#0f172a] leading-snug">
                  如何将患者不断变化的日常生活经历，转化为可持续开展的个性化情景记忆干预？
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  利用多模态 AI 自动构建个性化回忆材料，并通过渐进式回忆引导促进患者的自主记忆检索与记忆巩固。
                </p>
              </div>

              {/* Sub-region D: 两条设计方向（Desktop 共用左侧行表头矩阵；Mobile 自动退化为单列堆叠） */}
              <div className="hidden md:block">
                <table className="w-full text-left border-collapse table-fixed">
                  <colgroup>
                    <col className="w-28" />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]/80">
                      <th className="py-3.5 px-5 text-[11px] font-medium text-[#64748b] border-r border-[#e2e8f0] whitespace-nowrap">
                        设计维度
                      </th>
                      <th className="py-3.5 px-5 border-r border-[#e2e8f0]">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm sm:text-base font-semibold text-[#0284c7]">
                            自动生成个性化材料
                          </span>
                          <span className="text-[11px] font-mono font-normal text-[#94a3b8] tabular-nums">
                            对应方向 01
                          </span>
                        </div>
                      </th>
                      <th className="py-3.5 px-5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm sm:text-base font-semibold text-[#16a34a]">
                            渐进式主动回忆引导
                          </span>
                          <span className="text-[11px] font-mono font-normal text-[#94a3b8] tabular-nums">
                            对应方向 02
                          </span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0] text-[13px] leading-relaxed">
                    <tr>
                      <th
                        scope="row"
                        className="py-3.5 px-5 text-xs font-semibold text-[#475569] bg-[#f8fafc]/50 border-r border-[#e2e8f0] align-top whitespace-nowrap"
                      >
                        设计目标
                      </th>
                      <td className="py-3.5 px-5 font-medium text-[#0f172a] border-r border-[#e2e8f0] align-top">
                        将日常生活记录转化为可用的回忆训练材料
                      </td>
                      <td className="py-3.5 px-5 font-medium text-[#0f172a] align-top">
                        支持患者从整体活动逐步回忆具体细节
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="py-3.5 px-5 text-xs font-semibold text-[#475569] bg-[#f8fafc]/50 border-r border-[#e2e8f0] align-top whitespace-nowrap"
                      >
                        设计策略
                      </th>
                      <td className="py-3.5 px-5 text-[#334155] border-r border-[#e2e8f0] align-top">
                        自动提取活动、事件、交互实体与线索，并生成回忆任务
                      </td>
                      <td className="py-3.5 px-5 text-[#334155] align-top">
                        从整体活动到事件情节、顺序与物品细节组织任务，按需逐级增强提示
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="py-3.5 px-5 text-xs font-semibold text-[#475569] bg-[#f8fafc]/50 border-r border-[#e2e8f0] align-top whitespace-nowrap"
                      >
                        预期价值
                      </th>
                      <td className="py-3.5 px-5 text-[#334155] border-r border-[#e2e8f0] align-top">
                        降低个性化训练材料的准备门槛
                      </td>
                      <td className="py-3.5 px-5 text-[#334155] align-top space-y-3">
                        <p>支持自主记忆检索与记忆巩固，并为专业人员提供回忆表现记录</p>
                        <div className="border-l-2 border-[#16a34a] bg-[#f0fdf4]/70 px-3 py-2 text-xs leading-relaxed space-y-0.5">
                          <div className="font-semibold text-[#15803d]">
                            理论依据｜事件分割理论（Event Segmentation Theory）
                          </div>
                          <p className="text-[#334155]">
                            人会将连续经历组织为具有层级关系的事件单元，因此回忆引导采用从整体到细节的渐进式结构。
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile: Stacked Design Directions */}
              <div className="md:hidden divide-y divide-[#e2e8f0]">
                {[
                  {
                    step: "对应方向 01",
                    title: "自动生成个性化材料",
                    badge: "text-[#0284c7]",
                    goal: "将日常生活记录转化为可用的回忆训练材料",
                    strategy: "自动提取活动、事件、交互实体与线索，并生成回忆任务",
                    value: "降低个性化训练材料的准备门槛",
                    theory: null,
                  },
                  {
                    step: "对应方向 02",
                    title: "渐进式主动回忆引导",
                    badge: "text-[#16a34a]",
                    goal: "支持患者从整体活动逐步回忆具体细节",
                    strategy: "从整体活动到事件情节、顺序与物品细节组织任务，按需逐级增强提示",
                    value: "支持自主记忆检索与记忆巩固，并为专业人员提供回忆表现记录",
                    theory: {
                      heading: "理论依据｜事件分割理论（Event Segmentation Theory）",
                      body: "人会将连续经历组织为具有层级关系的事件单元，因此回忆引导采用从整体到细节的渐进式结构。",
                    },
                  },
                ].map((dir) => (
                  <div key={dir.title} className="p-5 flex flex-col gap-3.5">
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#f1f5f9]">
                      <h4 className={`text-sm font-semibold ${dir.badge}`}>
                        {dir.title}
                      </h4>
                      <span className="text-[11px] font-mono text-[#94a3b8] tabular-nums">
                        {dir.step}
                      </span>
                    </div>
                    <dl className="space-y-2 text-xs leading-relaxed">
                      <div className="space-y-0.5">
                        <dt className="text-[11px] font-semibold text-[#64748b]">设计目标</dt>
                        <dd className="text-[#0f172a] font-medium">{dir.goal}</dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="text-[11px] font-semibold text-[#64748b]">设计策略</dt>
                        <dd className="text-[#334155]">{dir.strategy}</dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="text-[11px] font-semibold text-[#64748b]">预期价值</dt>
                        <dd className="text-[#334155]">{dir.value}</dd>
                      </div>
                    </dl>
                    {dir.theory && (
                      <div className="border-l-2 border-[#16a34a] bg-[#f0fdf4]/70 px-3 py-2 text-xs leading-relaxed space-y-0.5">
                        <div className="font-semibold text-[#15803d]">
                          {dir.theory.heading}
                        </div>
                        <p className="text-[#334155]">{dir.theory.body}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* 02 · 产品方案与协作流程 */}
          <section id="workflow" className="pt-12 border-t border-[#e2e8f0] space-y-5 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#0284c7] mb-1.5">
                  <span className="font-mono font-semibold tabular-nums">02</span>
                  <span aria-hidden="true" className="text-[#cbd5e1]">/</span>
                  <span>产品方案与协作流程</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold tracking-tight text-[#0f172a]">
                  从生活记录到个性化回忆训练
                </h2>
              </div>
              <div className="text-xs text-[#64748b]">
                训练准备 · 角色分工 · 结果回传闭环
              </div>
            </div>

            <Reveal className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              {/* Connected 5-Stage Horizontal Flow */}
              <div className="grid grid-cols-1 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#e2e8f0]">
                {COLLABORATION_FLOW.map((item, idx) => {
                  const styleMap = {
                    blue: {
                      topBg: "bg-[#f0f9ff]/60",
                      badge: "bg-[#0284c7] text-white",
                      roleBadge: "bg-[#e0f2fe]/80 border-[#bae6fd] text-[#0369a1]",
                    },
                    green: {
                      topBg: "bg-[#f0fdf4]/70",
                      badge: "bg-[#16a34a] text-white",
                      roleBadge: "bg-[#dcfce7]/80 border-[#bbf7d0] text-[#15803d]",
                    },
                    slate: {
                      topBg: "bg-[#f8fafc]",
                      badge: "bg-[#0f172a] text-white",
                      roleBadge: "bg-[#f1f5f9] border-[#cbd5e1] text-[#334155]",
                    },
                  }[item.tone];

                  return (
                    <div key={item.step} className="relative flex flex-col justify-between">
                      <div className={`px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between gap-2 ${styleMap.topBg}`}>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded font-mono text-[10px] font-bold leading-none tabular-nums ${styleMap.badge}`}
                          >
                            {item.step}
                          </span>
                          <h3 className="text-sm font-semibold text-[#0f172a]">
                            {item.stage}
                          </h3>
                        </div>
                        {idx < COLLABORATION_FLOW.length - 1 && (
                          <ArrowRight size={13} className="hidden lg:block text-[#94a3b8] shrink-0" aria-hidden="true" />
                        )}
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-[4px] border text-[11px] font-semibold ${styleMap.roleBadge}`}
                          >
                            {item.role}
                          </span>
                        </div>

                        <p className="text-[13px] font-medium text-[#0f172a] leading-relaxed">
                          {item.task}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Integrated Feedback Loop Strip */}
              <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#475569]">
                <ArrowLeft size={13} className="text-[#0284c7] shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-[#0f172a]">训练回传闭环：</span>
                  康复师／实验员完成「训练准备」配置，患者经「生活记录」与「回忆训练」后，答题结果与提示交互记录自动回传至「表现回顾」。
                </span>
              </div>
            </Reveal>
          </section>

          {/* 03 · 双端交互设计与实现 */}
          <section id="interaction" className="pt-12 border-t border-[#e2e8f0] space-y-8 scroll-mt-20">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#0284c7] mb-1.5">
                <span className="font-mono font-semibold tabular-nums">03</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">/</span>
                <span>双端交互设计与实现</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold tracking-tight text-[#0f172a]">
                贯通任务准备、训练与回顾
              </h2>
            </div>

            {/* Subsystem A: 医生端 Web */}
            <Reveal className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <div className="bg-[#f0f9ff] border-b border-[#bae6fd]/80 px-5 sm:px-6 py-5 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#0f172a]">
                  医生端 Web｜围绕训练任务组织管理流程
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-4xl">
                  患者端训练依赖每次活动对应的个性化材料。为了将任务准备、AI 处理和训练结果连接起来，我提出并实现了医生端 Web 管理平台，让专业人员能够通过统一的操作界面配置任务、查看生成材料并回顾训练表现。
                </p>
                <div className="border-l-2 border-[#0284c7] pl-3 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                  <span className="font-semibold text-[#0284c7]">设计策略：</span>
                  以训练任务为中心组织信息，将复杂的后端处理转化为连续的管理流程；通过进度、概览和详情展示材料状态与训练记录。
                </div>
              </div>

              <div className="divide-y divide-[#e2e8f0]">
                {/* Stage 01: 任务配置与视频上传 */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#0284c7] tabular-nums">
                        01
                      </span>
                      <h4 className="text-base sm:text-lg font-semibold text-[#0f172a]">
                        任务配置与视频上传
                      </h4>
                    </div>
                    <p className="text-xs text-[#64748b]">
                      将参与者信息、活动上下文、训练参数与视频输入组织在任务表单中。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7">
                      <AnnotatedScreenshot
                        image={doctorTaskSetupImg}
                        webpSrcSet={DOCTOR_TASK_SETUP_WEBP_SET}
                        alt="Lifelog 医生端 Web：任务配置与视频上传界面"
                        annotations={TASK_SETUP_ANNOTATIONS}
                        activeIndex={hoveredTaskAnn}
                        onZoom={() =>
                          setZoomedMedia({
                            title: "01 任务配置与视频上传",
                            subtitle: "医生端 Web 管理平台",
                            image: doctorTaskSetupImg,
                            webpSrcSet: DOCTOR_TASK_SETUP_WEBP_SET,
                            alt: "Lifelog 医生端 Web：任务配置与视频上传界面",
                          })
                        }
                      />
                    </div>

                    <div className="lg:col-span-5 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0]">
                      {TASK_SETUP_ANNOTATIONS.map((item, idx) => (
                        <div
                          key={item.number}
                          onMouseEnter={() => setHoveredTaskAnn(idx)}
                          onMouseLeave={() => setHoveredTaskAnn(null)}
                          className={`py-3.5 px-2 transition-colors ${
                            hoveredTaskAnn === idx ? "bg-[#f0f9ff]/60" : ""
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#0284c7] text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <div className="space-y-1">
                              <div className="text-xs sm:text-[13px] font-semibold text-[#0f172a]">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#475569] leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Full-width compact configuration table aligned underneath */}
                  <div className="rounded-xl border border-[#e2e8f0] overflow-x-auto bg-[#f8fafc]/40">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[#64748b]">
                          <th className="py-2 px-3.5 font-medium w-28 sm:w-36">配置</th>
                          <th className="py-2 px-3.5 font-medium">用途</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f1f5f9] bg-white">
                        {TASK_SETUP_CONFIG_ROWS.map((row) => (
                          <tr key={row.config}>
                            <th
                              scope="row"
                              className="py-2 px-3.5 font-medium text-[#0f172a] align-top whitespace-nowrap"
                            >
                              {row.config}
                            </th>
                            <td className="py-2 px-3.5 text-[#475569] leading-snug align-top">
                              {row.usage}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Stage 02: 任务处理与材料生成 */}
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#0284c7] tabular-nums">
                        02
                      </span>
                      <h4 className="text-base sm:text-lg font-semibold text-[#0f172a]">
                        任务处理与材料生成
                      </h4>
                    </div>
                    <p className="text-xs text-[#64748b]">
                      展示 AI 处理进度、Unity 就绪状态、活动概览、关键帧、交互实体及生成问题。
                    </p>
                  </div>

                  {/* Screenshot 1: Processing & Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7">
                      <AnnotatedScreenshot
                        image={doctorProcessingImg}
                        webpSrcSet={DOCTOR_PROCESSING_WEBP_SET}
                        alt="Lifelog 医生端 Web：任务处理进度与活动概览界面"
                        annotations={PROCESSING_OVERVIEW_ANNOTATIONS}
                        activeIndex={hoveredOverviewAnn}
                        onZoom={() =>
                          setZoomedMedia({
                            title: "02 任务处理与材料生成 · 处理状态与活动概览",
                            subtitle: "医生端 Web 管理平台",
                            image: doctorProcessingImg,
                            webpSrcSet: DOCTOR_PROCESSING_WEBP_SET,
                            alt: "Lifelog 医生端 Web：任务处理进度与活动概览界面",
                          })
                        }
                      />
                    </div>

                    <div className="lg:col-span-5 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0]">
                      {PROCESSING_OVERVIEW_ANNOTATIONS.map((item, idx) => (
                        <div
                          key={item.number}
                          onMouseEnter={() => setHoveredOverviewAnn(idx)}
                          onMouseLeave={() => setHoveredOverviewAnn(null)}
                          className={`py-3.5 px-2 transition-colors ${
                            hoveredOverviewAnn === idx ? "bg-[#f0f9ff]/60" : ""
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#0284c7] text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <div className="space-y-1">
                              <div className="text-xs sm:text-[13px] font-semibold text-[#0f172a]">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#475569] leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Screenshot 2: Entity & Generated Question */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-5 border-t border-dashed border-[#e2e8f0]">
                    <div className="lg:col-span-7">
                      <AnnotatedScreenshot
                        image={doctorProcessingEntityImg}
                        webpSrcSet={DOCTOR_ENTITY_WEBP_SET}
                        alt="Lifelog 医生端 Web：交互实体追踪与生成问题明细"
                        annotations={PROCESSING_ENTITY_ANNOTATIONS}
                        activeIndex={hoveredEntityAnn}
                        onZoom={() =>
                          setZoomedMedia({
                            title: "02 任务处理与材料生成 · 交互实体与生成问题",
                            subtitle: "医生端 Web 管理平台",
                            image: doctorProcessingEntityImg,
                            webpSrcSet: DOCTOR_ENTITY_WEBP_SET,
                            alt: "Lifelog 医生端 Web：交互实体追踪与生成问题明细",
                          })
                        }
                      />
                    </div>

                    <div className="lg:col-span-5 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0]">
                      {PROCESSING_ENTITY_ANNOTATIONS.map((item, idx) => (
                        <div
                          key={item.number}
                          onMouseEnter={() => setHoveredEntityAnn(idx)}
                          onMouseLeave={() => setHoveredEntityAnn(null)}
                          className={`py-3.5 px-2 transition-colors ${
                            hoveredEntityAnn === idx ? "bg-[#f0f9ff]/60" : ""
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#0284c7] text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <div className="space-y-1">
                              <div className="text-xs sm:text-[13px] font-semibold text-[#0f172a]">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#475569] leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stage 03: 回忆表现报告 */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#0284c7] tabular-nums">
                        03
                      </span>
                      <h4 className="text-base sm:text-lg font-semibold text-[#0f172a]">
                        回忆表现报告
                      </h4>
                    </div>
                    <p className="text-xs text-[#64748b]">
                      汇总分数、错误、提示请求和耗时，并提供交互日志以回顾具体困难。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7">
                      <AnnotatedScreenshot
                        image={doctorRecallReportImg}
                        webpSrcSet={DOCTOR_REPORT_WEBP_SET}
                        alt="Lifelog 医生端 Web：用户回忆表现报告界面"
                        annotations={RECALL_REPORT_ANNOTATIONS}
                        activeIndex={hoveredReportAnn}
                        onZoom={() =>
                          setZoomedMedia({
                            title: "03 回忆表现报告",
                            subtitle: "医生端 Web 管理平台",
                            image: doctorRecallReportImg,
                            webpSrcSet: DOCTOR_REPORT_WEBP_SET,
                            alt: "Lifelog 医生端 Web：用户回忆表现报告界面",
                          })
                        }
                      />
                    </div>

                    <div className="lg:col-span-5 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0]">
                      {RECALL_REPORT_ANNOTATIONS.map((item, idx) => (
                        <div
                          key={item.number}
                          onMouseEnter={() => setHoveredReportAnn(idx)}
                          onMouseLeave={() => setHoveredReportAnn(null)}
                          className={`py-3.5 px-2 transition-colors ${
                            hoveredReportAnn === idx ? "bg-[#f0f9ff]/60" : ""
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#0284c7] text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <div className="space-y-1">
                              <div className="text-xs sm:text-[13px] font-semibold text-[#0f172a]">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#475569] leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Subsystem B: 患者端 Unity */}
            <Reveal className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <div className="bg-[#f0fdf4] border-b border-[#bbf7d0]/80 px-5 sm:px-6 py-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#0f172a]">
                    患者端 Unity｜从整体活动到具体细节的渐进式回忆
                  </h3>
                  <div className="text-xs text-[#15803d] font-mono tabular-nums">
                    {String(activeScreenIndex + 1).padStart(2, "0")} / {String(UNITY_SCREENS.length).padStart(2, "0")}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-4xl">
                  将一次生活经历拆解为整体活动、子事件及具体交互实体，组织为四类回忆任务。结合 AI 对话引导与渐进式线索提示，帮助患者从整体到细节逐步开展自主回忆。
                </p>
              </div>

              {/* Unified 4-Stage Interactive Selector Matrix */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e2e8f0] border-b border-[#e2e8f0] bg-[#f8fafc]"
                role="tablist"
                aria-label="回忆阶段切换"
              >
                {UNITY_STAGES.map((stage) => {
                  const isStageActive = activeScreen.stageId === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isStageActive}
                      onClick={() => handleStageSelect(stage.id)}
                      className={`text-left p-4 transition-colors cursor-pointer flex flex-col justify-between gap-3 border-b-2 ${
                        isStageActive
                          ? "bg-white border-b-[#16a34a]"
                          : "bg-[#f8fafc]/70 border-b-transparent hover:bg-white/80"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#e2e8f0]/80">
                        <span className="text-sm font-semibold text-[#0f172a]">
                          <span
                            className={`font-mono text-xs mr-1.5 tabular-nums ${
                              isStageActive ? "text-[#16a34a]" : "text-[#64748b]"
                            }`}
                          >
                            {stage.step}
                          </span>
                          {stage.label}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs leading-relaxed flex-1">
                        <div>
                          <span className="font-semibold text-[#334155]">交互设计：</span>
                          <span className="text-[#475569]">{stage.interaction}</span>
                        </div>
                        <div>
                          <span
                            className={`font-semibold ${
                              isStageActive ? "text-[#15803d]" : "text-[#334155]"
                            }`}
                          >
                            设计目标：
                          </span>
                          <span className="text-[#0f172a] font-medium">{stage.goal}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Showcase Workspace (All 10 Screens Preserved) */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Main High-Resolution Stage Preview */}
                  <div className="lg:col-span-8">
                    <div className="rounded-xl overflow-hidden border border-[#e2e8f0] bg-[#f8fafc]">
                      <OptimizedImage
                        src={activeScreen.image}
                        alt={activeScreen.alt}
                        disableLoadFade
                        placeholderTone="light"
                        sizes="(max-width: 1024px) 94vw, 720px"
                        onClick={() => setIsLightboxOpen(true)}
                        className="w-full aspect-[3/2] object-contain block cursor-zoom-in"
                      />
                    </div>
                  </div>

                  {/* Right Detail & Navigation Panel */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-5 lg:py-2">
                    <div>
                      <div className="text-xs font-mono font-semibold text-[#16a34a] mb-2">
                        {activeScreen.stageLabel}
                      </div>
                      <h4 className="text-lg sm:text-xl font-semibold text-[#0f172a] mb-2.5">
                        {activeScreen.shortTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {activeScreen.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e2e8f0] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="上一张界面截图"
                          className="w-9 h-9 rounded-lg border border-[#e2e8f0] bg-white hover:bg-[#f8fafc] hover:border-[#cbd5e1] text-[#334155] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="下一张界面截图"
                          className="w-9 h-9 rounded-lg border border-[#e2e8f0] bg-white hover:bg-[#f8fafc] hover:border-[#cbd5e1] text-[#334155] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsLightboxOpen(true)}
                        aria-label="放大查看当前界面截图"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f0fdf4] hover:border-[#86efac] hover:text-[#15803d] text-[#334155] text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Maximize2 size={13} />
                        <span>大图预览</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* All 10 Screens Filmstrip */}
                <div className="pt-5 border-t border-[#e2e8f0]">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {UNITY_SCREENS.map((item, idx) => {
                      const isSelected = idx === activeScreenIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveScreenIndex(idx)}
                          className={`text-left rounded-lg border overflow-hidden transition-all cursor-pointer bg-white ${
                            isSelected
                              ? "border-[#16a34a] ring-2 ring-[#16a34a]/20 bg-[#f0fdf4]"
                              : "border-[#e2e8f0] hover:border-[#94a3b8]"
                          }`}
                        >
                          <div className="aspect-[3/2] bg-[#f8fafc] overflow-hidden border-b border-[#e2e8f0]/70">
                            <OptimizedImage
                              src={item.thumbImage}
                              alt={item.shortTitle}
                              placeholderTone="light"
                              sizes="(max-width: 640px) 46vw, 220px"
                              className="w-full h-full object-cover block"
                            />
                          </div>
                          <div className="px-2.5 py-1.5 flex items-center justify-between gap-1.5">
                            <span
                              className={`text-[11px] truncate font-medium ${
                                isSelected ? "text-[#15803d]" : "text-[#334155]"
                              }`}
                            >
                              {item.shortTitle}
                            </span>
                            <span className="font-mono text-[10px] text-[#94a3b8] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Parallel Cross-Task Design Mechanisms */}
              <div className="border-t border-[#e2e8f0] bg-[#f8fafc]/50">
                <div className="px-5 sm:px-6 py-3.5 bg-[#f0fdf4]/65 border-b border-[#bbf7d0]/70 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1 h-4 rounded-full bg-[#16a34a] shrink-0" aria-hidden="true" />
                    <h4 className="text-base sm:text-lg font-editorial-cn font-bold text-[#0f172a]">
                      跨任务设计机制
                    </h4>
                  </div>
                  <span className="text-xs font-medium text-[#15803d]">
                    贯穿四类回忆任务的辅助支持与交互原则
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e2e8f0] text-xs sm:text-[13px] leading-relaxed text-[#475569] bg-white">
                  <div className="px-5 sm:px-6 py-4 space-y-1.5">
                    <div className="text-sm font-semibold text-[#15803d]">渐进式线索提示</div>
                    <p>
                      在患者遇到回忆困难时，按需提供逐渐具体的语言、图像及第一人称视频等线索，支持患者在提示下进行自主记忆检索。
                    </p>
                  </div>
                  <div className="px-5 sm:px-6 py-4 space-y-1.5">
                    <div className="text-sm font-semibold text-[#0f172a]">适老化交互</div>
                    <p>
                      以简单的选择式操作为主，结合清晰的操作指引与即时反馈，降低交互过程中的认知负荷。
                    </p>
                  </div>
                </div>
              </div>

              {/* My Work Attribution Strip */}
              <div className="border-t border-[#e2e8f0] bg-white px-5 sm:px-6 py-3.5 text-xs leading-relaxed text-[#475569]">
                <span className="font-semibold text-[#0f172a]">我的工作：</span>
                实现 Unity 交互界面与关卡逻辑，将 AI 生成的回忆材料转化为可执行的交互任务。
              </div>
            </Reveal>
          </section>

          {/* 04 · AI 材料生成与质量控制 */}
          <section id="pipeline" className="pt-12 border-t border-[#e2e8f0] space-y-5 scroll-mt-20">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#0284c7] mb-1.5">
                <span className="font-mono font-semibold tabular-nums">04</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">/</span>
                <span>AI 材料生成与质量控制</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold tracking-tight text-[#0f172a]">
                从整体理解到细节核验
              </h2>
            </div>

            <Reveal className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-4xl">
                  真实生活视频包含短时物品交互、遮挡与模糊，实体识别的错误可能影响下游回忆问题。系统在全局理解的基础上增加局部视觉核验与事件结构修正，并使用 VLM 与阿里云图搜图支持实体身份核验。
                </p>

                {/* Flat Connected System Flow Band */}
                <div className="border-t border-[#f1f5f9] pt-3.5 space-y-2">
                  <div className="text-[11px] font-semibold text-[#0284c7]">系统流程</div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {AI_PIPELINE_STEPS.map((step, index) => (
                      <div key={step} className="inline-flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-1 rounded-md border font-medium ${
                            index === 3 || index === 4
                              ? "bg-[#f0f9ff] border-[#7dd3fc] text-[#0369a1]"
                              : "bg-[#f8fafc] border-[#e2e8f0] text-[#0f172a]"
                          }`}
                        >
                          {step}
                        </span>
                        {index < AI_PIPELINE_STEPS.length - 1 && (
                          <ArrowRight size={13} className="text-[#94a3b8] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* System Overview Diagram directly inside unified container */}
              <div className="border-t border-[#e2e8f0] bg-[#f8fafc]/40 p-4 sm:p-5">
                <OptimizedImage
                  src={lifelogOverviewImg}
                  webpSrcSet={LIFELOG_OVERVIEW_WEBP_SET}
                  sizes="(max-width: 1024px) 94vw, 1080px"
                  alt="Lifelog 记忆材料提取技术路线与系统交互结构图"
                  placeholderTone="light"
                  onClick={() =>
                    setZoomedMedia({
                      title: "AI 材料生成与质量控制 · 系统数据流与回忆材料结构",
                      subtitle: "04 · 从整体理解到细节核验",
                      image: lifelogOverviewImg,
                      webpSrcSet: LIFELOG_OVERVIEW_WEBP_SET,
                      alt: "Lifelog 记忆材料提取技术路线与系统交互结构图",
                    })
                  }
                  className="w-full h-auto rounded-lg object-contain block cursor-zoom-in"
                />
              </div>
            </Reveal>
          </section>

          {/* 05 · 后续改进方向 */}
          <section id="future" className="pt-12 border-t border-[#e2e8f0] space-y-5 scroll-mt-20">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#16a34a] mb-1.5">
                <span className="font-mono font-semibold tabular-nums">05</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">/</span>
                <span>后续改进方向</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold tracking-tight text-[#0f172a]">
                提升材料质量与训练体验
              </h2>
            </div>

            <Reveal className="rounded-2xl border border-[#e2e8f0] overflow-hidden bg-[#e2e8f0] grid grid-cols-1 md:grid-cols-6 gap-px shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              {FUTURE_DIRECTIONS.map((item) => {
                const DirectionIcon = item.icon;
                return (
                  <article
                    key={item.step}
                    className={`${item.spanClass} bg-white p-5 flex flex-col gap-2.5`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0284c7] tabular-nums">
                        {item.step}
                      </span>
                      <DirectionIcon size={15} className="text-[#64748b] shrink-0" aria-hidden="true" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-semibold text-[#0f172a] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </Reveal>
          </section>
        </div>
      </main>

      {/* Clean ToB Footer */}
      <footer className="mt-auto w-full bg-white border-t border-[#e2e8f0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#64748b]">
            <span className="font-display font-bold text-[#0f172a]">Lifelog</span>
            <span aria-hidden="true" className="text-[#cbd5e1]">·</span>
            <span>基于第一人称生活影像的情景记忆训练系统</span>
          </div>

          <Link
            to="/#work-lifelog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-[#0284c7] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={14} />
            <span>返回精选作品列表</span>
          </Link>
        </div>
      </footer>

      {/* Lightbox Modal for Unity Screens */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0f172a]/90 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Unity 交互界面大图预览"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Top Bar */}
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="text-xs font-mono text-[#86efac] mb-0.5">
                {activeScreen.stageLabel} · {String(activeScreenIndex + 1).padStart(2, "0")} / {String(UNITY_SCREENS.length).padStart(2, "0")}
              </div>
              <div className="text-sm sm:text-base font-semibold truncate">
                {activeScreen.shortTitle}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="关闭大图预览"
              className="w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative max-w-6xl w-full mx-auto flex-1 min-h-0 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="上一张"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer mr-4 shrink-0"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="max-h-full max-w-full rounded-xl overflow-hidden bg-white shadow-2xl">
              <OptimizedImage
                src={activeScreen.image}
                alt={activeScreen.alt}
                priority
                disableLoadFade
                placeholderTone="light"
                sizes="(max-width: 1024px) 95vw, 1100px"
                className="max-h-[75vh] w-auto object-contain block"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="下一张"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer ml-4 shrink-0"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Bottom Caption */}
          <div
            className="max-w-3xl w-full mx-auto text-center text-xs sm:text-sm text-[#e2e8f0]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeScreen.description}
          </div>
        </div>
      )}

      {/* Lightbox Modal for Flow, Doctor Web & System Overview */}
      {zoomedMedia && (
        <div
          className="fixed inset-0 z-50 bg-[#0f172a]/90 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedMedia.title}
          onClick={() => setZoomedMedia(null)}
        >
          <div
            className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="text-xs font-mono text-[#7dd3fc] mb-0.5">
                {zoomedMedia.subtitle}
              </div>
              <div className="text-sm sm:text-base font-semibold truncate">
                {zoomedMedia.title}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setZoomedMedia(null)}
              aria-label="关闭大图预览"
              className="w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-auto"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto flex-1 min-h-0 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-full max-w-full rounded-xl overflow-hidden bg-white shadow-2xl">
              <OptimizedImage
                src={zoomedMedia.image}
                webpSrcSet={zoomedMedia.webpSrcSet}
                alt={zoomedMedia.alt}
                priority
                disableLoadFade
                placeholderTone="light"
                sizes="(max-width: 1024px) 95vw, 1100px"
                className="max-h-[80vh] w-auto object-contain block"
              />
            </div>
          </div>

          <div className="h-4" />
        </div>
      )}
    </div>
  );
}
