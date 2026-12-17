import { publicAssetUrl } from "../lib/assets";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, Expand, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ProjectNavItem,
  ProjectStickyNav,
  PROJECT_NAV_THEMES,
} from "../components/ProjectStickyNav";
import { OptimizedImage } from "../components/OptimizedImage";
import { Reveal } from "../components/Reveal";
import { MeseeNeedsDiagrams } from "../components/mesee/MeseeNeedsDiagrams";
import { MeseeArchitectureDiagram } from "../components/mesee/MeseeArchitectureDiagram";
import { MeseeInteractiveJourney } from "../components/mesee/MeseeInteractiveJourney";

const MESEE_NAV_ITEMS: ProjectNavItem[] = [
  { id: "insights", label: "01 需求洞察" },
  { id: "definition", label: "02 产品定义" },
  { id: "journey", label: "03 用户旅程" },
  { id: "core-design", label: "04 核心设计" },
  { id: "reflection", label: "05 贡献与反思" },
];

const MESEE_MEDIA = {
  showcaseBoard: publicAssetUrl("assets/mesee/mesee_showcase_board.png"),
  capture: {
    taskAddDrag: publicAssetUrl("assets/aistudio/mesee-task-add_961fc000.png"),
    taskDetectModal: publicAssetUrl("assets/aistudio/mesee-task-detect_40230906.png"),
    taskEditDetail: publicAssetUrl("assets/aistudio/mesee-task-edit_321ac8b1.png"),
  },
  schedule: {
    board: publicAssetUrl("assets/aistudio/mesee-memory-board_f28ead62.png"),
    recallGraph: publicAssetUrl("assets/aistudio/mesee-memory-recall_43292464.png"),
  },
  execution: {
    contextWidget: publicAssetUrl("assets/aistudio/mesee-context-widget_6dd7f665.png"),
    contextActionDetail: publicAssetUrl("assets/aistudio/mesee-context-action_6bbfc11c.png"),
    timedLockScreen: publicAssetUrl("assets/aistudio/mesee-timed-reminder1_70e24df0.png"),
    timedUnlockBanner: publicAssetUrl("assets/aistudio/mesee-timed-reminder2_ec2b2714.png"),
    timedAgentCall: publicAssetUrl("assets/aistudio/mesee-timed-reminder-call_5c3b4986.png"),
    delegatedLockNotice: publicAssetUrl("assets/aistudio/mesee-delegated-task1_974469e7.png"),
    delegatedAuthorize: publicAssetUrl("assets/aistudio/mesee-delegated-task2_2626944b.png"),
    delegatedDraftWindow: publicAssetUrl("assets/aistudio/mesee-delegated-task3_bb277c15.png"),
    delegatedFeedback: publicAssetUrl("assets/aistudio/mesee-delegated-task4_42a17f98.png"),
  },
};

interface ZoomTarget {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  deepBackdrop?: boolean;
}

interface ScreenFrameProps {
  src: string;
  alt: string;
  label?: string;
  title: string;
  caption?: string;
  tone?: "blue" | "lavender" | "soft" | "deep";
  imageHeightClass?: string;
  onZoom: (target: ZoomTarget) => void;
  zoomSubtitle?: string;
}

function ScreenFrame({
  src,
  alt,
  label,
  title,
  caption,
  tone = "blue",
  imageHeightClass = "h-[200px] sm:h-[220px]",
  onZoom,
  zoomSubtitle,
}: ScreenFrameProps) {
  const isDeep = tone === "deep";
  const surfaceBg = isDeep
    ? "from-[#546ED5] via-[#6569D1] to-[#7D6CD8] border-[#4D77E8]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
    : tone === "lavender"
      ? "from-[#F1EDFF]/75 via-white to-[#EEF4FF]/55 border-[#8B79DA]/20"
      : tone === "soft"
        ? "from-[#F5F8FF] via-white to-[#EEF4FF]/65 border-[#4D77E8]/15"
        : "from-[#EEF4FF]/75 via-white to-[#F1EDFF]/50 border-[#4D77E8]/20";

  return (
    <div className="flex flex-col h-full">
      <button
        type="button"
        onClick={() =>
          onZoom({
            src,
            alt,
            title,
            subtitle: zoomSubtitle,
            deepBackdrop: isDeep,
          })
        }
        className={`group relative w-full rounded-[20px] bg-gradient-to-br ${surfaceBg} border p-2.5 sm:p-3 flex items-center justify-center overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(77,119,232,0.32)] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D77E8]`}
        aria-label={`放大查看 ${title}`}
      >
        <OptimizedImage
          src={src}
          alt={alt}
          placeholderTone={isDeep ? "dark" : "blue"}
          sizes="(max-width: 640px) 46vw, 280px"
          className={`w-auto max-w-full ${imageHeightClass} object-contain mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
        />
        <span className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-medium text-[#292B35] border border-[#292B35]/10 shadow-xs">
          <Expand size={10} className="text-[#4D77E8]" />
          <span>放大</span>
        </span>
      </button>

      <div className="mt-2.5 px-1 space-y-1">
        {label && (
          <p className="text-[11px] font-mono tracking-wider text-[#4D77E8] font-semibold">
            {label}
          </p>
        )}
        <h4 className="text-sm font-semibold text-[#292B35] leading-snug">
          {title}
        </h4>
        {caption && (
          <p className="text-xs text-[#6B7080] leading-relaxed">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

const SCHEDULE_ANNOTATIONS = [
  {
    num: "01",
    title: "今日与明日任务",
    desc: "以时间为轴横向对照「今日」与「明天」待办，集中掌握当前进度与后续安排。",
    pinStyle: { top: "14.5%", left: "10%" },
  },
  {
    num: "02",
    title: "任务之间的衍生关系",
    desc: "通过连线标示任务依赖与时间变更影响（如「整理访谈记录」衍生「发送访谈记录」、「AAA 汇报准备」跨天调整）。",
    pinStyle: { top: "45.5%", left: "56.5%" },
  },
  {
    num: "03",
    title: "Agent 提出的调整建议",
    desc: "底部汇总由上下文推导出的「衍生日程」「修改任务时间」与「添加明日事项」建议。",
    pinStyle: { top: "77%", left: "8%" },
  },
  {
    num: "04",
    title: "选择并统一应用建议",
    desc: "用户可预览变更、逐项勾选采纳范围，再通过底部确认操作一次性应用所选调整。",
    pinStyle: { top: "89.5%", left: "61%" },
  },
];

export function MeseeProject() {
  const [zoomTarget, setZoomTarget] = useState<ZoomTarget | null>(null);
  const [activeSchedulePin, setActiveSchedulePin] = useState<string>("01");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!zoomTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomTarget(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomTarget]);

  return (
    <div className="w-full min-h-screen flex flex-col mesee-surface text-[#292B35] selection:bg-[#4D77E8]/20 selection:text-[#292B35] overflow-x-clip">
      {/* Top Sticky Anchor Navigation */}
      <ProjectStickyNav
        backTo="/#work-mesee"
        maxWidthClass="max-w-5xl"
        items={MESEE_NAV_ITEMS}
        theme={PROJECT_NAV_THEMES.mesee}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
        {/* ==================== HERO｜项目概览 ==================== */}
        <section className="py-8 sm:py-10 mesee-enter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="mesee-float w-9 h-9 rounded-[12px] bg-gradient-to-br from-[#6C93FF] via-[#597FF2] to-[#9887EA] shadow-[0_8px_18px_-6px_rgba(77,119,232,0.5),inset_0_2px_5px_rgba(255,255,255,0.45)] flex items-center justify-center gap-1.5 shrink-0"
                >
                  <span className="mesee-blink w-1 h-2.5 rounded-full bg-white/95" />
                  <span className="mesee-blink w-1 h-2.5 rounded-full bg-white/95" />
                </div>
                <span className="text-lg font-display-title font-bold tracking-tight text-[#292B35]">
                  Mesee
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-editorial-cn font-bold tracking-tight text-[#292B35] leading-[1.18]">
                Mesee｜跨 App 的个人记忆 Agent
              </h1>

              <p className="text-base sm:text-[17px] text-[#4B4F5C] leading-[1.78] font-normal">
                个人信息分散在不同应用中，日常任务也常因中断或条件变化而搁置。Mesee 探索手机系统级 Agent 如何持续组织个人信息、适时主动唤回并协助行动，减少用户的信息查找与事务管理负担。
              </p>

              <div className="pt-4 border-t border-[#292B35]/[0.08]">
                <p className="text-xs sm:text-[13px] text-[#5E6270] leading-relaxed">
                  华为合作课程项目 · 团队项目 · AI 产品与交互设计 · 概念设计 · 2025.09—11
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-gradient-to-br from-[#EEF4FF] via-white to-[#F1EDFF] p-3 sm:p-4 border border-[#4D77E8]/15 shadow-[0_24px_60px_-24px_rgba(77,119,232,0.28)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_28px_68px_-22px_rgba(77,119,232,0.34)]">
                <button
                  type="button"
                  onClick={() =>
                    setZoomTarget({
                      src: MESEE_MEDIA.showcaseBoard,
                      alt: "Mesee 跨 App 个人记忆 Agent 高保真展板：呈现信息捕捉、智能日程、记忆回溯与情境化任务推进",
                      title: "Mesee 高保真设计展板",
                      subtitle: "Hero · 核心方案概览",
                    })
                  }
                  className="group relative block w-full rounded-[18px] overflow-hidden bg-[#EEF4FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D77E8] cursor-zoom-in"
                  aria-label="放大查看 Mesee 高保真设计展板"
                >
                  <OptimizedImage
                    src={MESEE_MEDIA.showcaseBoard}
                    alt="Mesee 跨 App 个人记忆 Agent 高保真展板：呈现信息捕捉、智能日程、记忆回溯与情境化任务推进"
                    priority
                    disableLoadFade
                    placeholderTone="blue"
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="w-full h-auto max-h-[320px] sm:max-h-[350px] object-contain mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-medium text-[#292B35] border border-[#292B35]/10 shadow-xs transition-transform group-hover:translate-y-[-1px]">
                    <Expand size={12} className="text-[#4D77E8]" />
                    <span>查看展板高清细节</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 01｜需求洞察 ==================== */}
        <section id="insights" className="py-10 sm:py-14 border-t border-[#292B35]/[0.08] scroll-mt-20">
          <div className="max-w-3xl mb-8 space-y-3">
            <p className="text-xs font-mono tracking-[0.14em] text-[#4D77E8] uppercase">
              01 / USER INSIGHTS
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-editorial-cn font-bold text-[#292B35] leading-snug">
              记录下来，为什么还不够？
            </h2>
            <p className="text-sm sm:text-[16px] text-[#4B4F5C] leading-[1.78]">
              我们关注日常通过多个 App 获取、收藏和处理信息，并需要跨时间、跨情境管理个人事务的移动端用户。
            </p>
          </div>

          <div className="space-y-8">
            {/* 视觉区域 1：紧凑的调研总结表 */}
            <Reveal className="rounded-[24px] bg-white border border-[#292B35]/[0.08] shadow-[0_14px_36px_-24px_rgba(41,43,53,0.12)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#F6F8FF] border-b border-[#4D77E8]/12 text-xs font-semibold text-[#4D77E8]">
                      <th className="py-3.5 px-5 w-[130px] whitespace-nowrap">调研维度</th>
                      <th className="py-3.5 px-5">核心发现</th>
                      <th className="py-3.5 px-5 w-[38%]">调研依据</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#292B35]/[0.07] text-sm leading-relaxed">
                    <tr className="align-top">
                      <td className="py-4 px-5 font-semibold text-[#292B35] whitespace-nowrap">
                        用户访谈
                      </td>
                      <td className="py-4 px-5 text-[#4B4F5C]">
                        <strong className="text-[#292B35] font-semibold">
                          记录成本高、收藏难以复用、任务跟进依赖人工维护。
                        </strong>{" "}
                        用户甚至通过将消息重新标记为未读来提醒自己处理。
                      </td>
                      <td className="py-4 px-5 text-xs sm:text-[13px] text-[#5E6270]">
                        收藏与信息整理、待办与任务委托、日常信息回顾等访谈记录
                      </td>
                    </tr>

                    <tr className="align-top">
                      <td className="py-4 px-5 font-semibold text-[#292B35] whitespace-nowrap">
                        竞品调研
                      </td>
                      <td className="py-4 px-5 text-[#4B4F5C]">
                        <strong className="text-[#292B35] font-semibold">
                          个人记忆产品正从信息记录与检索走向情境理解和主动行动。
                        </strong>{" "}
                        如何减少用户持续管理个人事务的负担，仍有进一步探索的空间。
                      </td>
                      <td className="py-4 px-5 text-xs sm:text-[13px] text-[#5E6270]">
                        小布记忆 · 超级小爱 · 小艺记忆 · Rewind AI · Readwise · 滴答清单 · Today · Gemini Intelligence
                      </td>
                    </tr>

                    <tr className="align-top">
                      <td className="py-4 px-5 font-semibold text-[#292B35] whitespace-nowrap">
                        文献研究
                      </td>
                      <td className="py-4 px-5 text-[#4B4F5C]">
                        <strong className="text-[#292B35] font-semibold">
                          任务未完成不只是因为遗忘。
                        </strong>{" "}
                        外部条件、优先级变化和任务中断都会影响任务推进，移动端的上下文恢复也存在额外成本。
                      </td>
                      <td className="py-4 px-5 text-xs sm:text-[13px] text-[#5E6270]">
                        <div className="flex flex-col gap-1.5">
                          <a
                            href="https://doi.org/10.1186/s41235-026-00737-7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline w-fit"
                          >
                            <span>Haas et al., 2026</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                          <a
                            href="https://doi.org/10.1016/j.im.2024.104069"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline w-fit"
                          >
                            <span>Fink et al., 2025</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                          <a
                            href="https://doi.org/10.1177/20501579251377010"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline w-fit"
                          >
                            <span>Van Gaeveren et al., 2026</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* 视觉区域 2：两组核心需求的可视化表达 */}
            <Reveal className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  核心需求拆解
                </h3>
                <span className="text-xs text-[#6B7080]">
                  从信息分散与任务状态变化中提炼两类能力诉求
                </span>
              </div>
              <MeseeNeedsDiagrams />
            </Reveal>

            {/* 设计重点 */}
            <Reveal className="rounded-[22px] bg-gradient-to-r from-[#EEF4FF] via-[#F5F3FF] to-[#EEF4FF] border border-[#4D77E8]/20 px-6 py-5 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <span className="text-xs font-mono tracking-[0.12em] text-[#4D77E8] font-semibold uppercase shrink-0">
                设计重点
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-sm sm:text-[15px] leading-relaxed">
                <span className="inline-flex items-center gap-1.5 text-[#5E6270]">
                  <span className="text-xs text-[#737786]">从</span>
                  <span className="rounded-lg bg-white/60 border border-[#292B35]/[0.08] px-2.5 py-1 text-[#4B4F5C]">
                    个人信息的记录与检索
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4D77E8]">
                  <span>延伸至</span>
                  <span className="font-mono font-bold" aria-hidden="true">→</span>
                </span>
                <strong className="rounded-xl bg-white border border-[#4D77E8]/25 px-3.5 py-1.5 font-bold text-[#292B35] shadow-[0_6px_18px_-12px_rgba(77,119,232,0.32)]">
                  Agent 对个人事务的持续理解与主动参与
                </strong>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 02｜产品定义 ==================== */}
        <section id="definition" className="py-10 sm:py-14 border-t border-[#292B35]/[0.08] scroll-mt-20">
          <div className="max-w-3xl mb-8 space-y-3">
            <p className="text-xs font-mono tracking-[0.14em] text-[#4D77E8] uppercase">
              02 / PRODUCT DEFINITION
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-editorial-cn font-bold text-[#292B35] leading-snug">
              从记忆管理走向主动协作
            </h2>
          </div>

          <div className="space-y-10">
            {/* 方向取舍 */}
            <Reveal className="space-y-4">
              <div className="max-w-3xl space-y-1.5">
                <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  方向取舍：增强人的记忆，还是让 AI 帮人记着？
                </h3>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-relaxed">
                  在前期探索中，我们考虑了 AI 参与个人记忆管理的两种方向。
                </p>
              </div>

              <div className="rounded-[22px] bg-white border border-[#292B35]/[0.08] shadow-[0_12px_32px_-22px_rgba(41,43,53,0.12)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[540px]">
                    <thead>
                      <tr className="border-b border-[#292B35]/[0.08] text-xs sm:text-sm">
                        <th className="py-3.5 px-5 w-[130px] text-[#737786] font-medium bg-[#FAFAFC]">
                          比较维度
                        </th>
                        <th className="py-3.5 px-5 font-semibold text-[#5E6270] bg-[#FAFAFC]">
                          增强用户自身记忆
                        </th>
                        <th className="py-3.5 px-5 font-bold text-[#292B35] bg-[#EEF4FF] border-l border-[#4D77E8]/20">
                          <span className="inline-flex items-center gap-2">
                            <span>由 AI 管理个人记忆</span>
                            <Check size={14} className="text-[#4D77E8]" aria-hidden="true" />
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#292B35]/[0.07] text-sm leading-relaxed">
                      <tr>
                        <td className="py-3.5 px-5 text-xs font-semibold text-[#5E6270] bg-[#FAFAFC]/60">
                          解决方式
                        </td>
                        <td className="py-3.5 px-5 text-[#4B4F5C]">
                          问答、回顾、记忆训练
                        </td>
                        <td className="py-3.5 px-5 text-[#292B35] font-medium bg-[#F6F9FF] border-l border-[#4D77E8]/15">
                          信息组织、检索、情境化唤回
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-5 text-xs font-semibold text-[#5E6270] bg-[#FAFAFC]/60">
                          关键考量
                        </td>
                        <td className="py-3.5 px-5 text-[#4B4F5C]">
                          不同内容需要不同的训练方法
                        </td>
                        <td className="py-3.5 px-5 text-[#292B35] font-medium bg-[#F6F9FF] border-l border-[#4D77E8]/15">
                          可以覆盖多种信息类型与日常事务
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-5 text-xs font-semibold text-[#5E6270] bg-[#FAFAFC]/60">
                          方向选择
                        </td>
                        <td className="py-3.5 px-5 text-[#737786]">
                          保留为未来探索
                        </td>
                        <td className="py-3.5 px-5 font-bold text-[#4D77E8] bg-[#EEF4FF]/80 border-l border-[#4D77E8]/15">
                          本次设计重点
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-relaxed max-w-3xl">
                我们选择第二种方向，将重点放在个人信息的持续积累、组织和使用上，使同一套产品机制能够服务于不同的生活与工作情境。
              </p>
            </Reveal>

            {/* 为什么需要 Agent？ + 核心产品假设 */}
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 space-y-3 flex flex-col justify-center">
                <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  为什么需要 Agent？
                </h3>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.8]">
                  保存、搜索和提醒工具已经能够帮助用户管理信息，但用户仍然需要自己维护信息之间的联系、跟踪任务进度，并判断什么时候继续处理。
                </p>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.8]">
                  Agent 的机会在于承担其中一部分工作：
                  <strong className="text-[#292B35] font-semibold">
                    持续理解个人事务的变化，并主动发现能够提供帮助的时机。
                  </strong>
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full rounded-[22px] bg-gradient-to-br from-[#EEF4FF] via-white to-[#F2EEFF] border border-[#4D77E8]/25 p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(77,119,232,0.22)] flex flex-col justify-between gap-3">
                  <span className="text-xs font-mono tracking-[0.12em] text-[#4D77E8] font-semibold uppercase">
                    核心产品假设
                  </span>
                  <p className="text-base sm:text-[17px] font-editorial-cn font-semibold text-[#292B35] leading-[1.7]">
                    具备同等信息与执行能力时，Agent 的主动参与能够为用户创造比响应式助手更大的价值，且收益足以抵消打扰、监督和纠错等新增成本。
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 产品机制：两层五项能力与持续循环 */}
            <Reveal className="space-y-4">
              <div className="max-w-3xl space-y-1.5">
                <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  产品机制：从理解信息到推进任务
                </h3>
                <p className="text-sm text-[#4B4F5C] leading-relaxed">
                  围绕「信息理解与组织」和「任务推进」两层结构，划分五项相互协作的产品能力。
                </p>
              </div>

              <MeseeArchitectureDiagram />
            </Reveal>
          </div>
        </section>

        {/* ==================== 03｜用户旅程 ==================== */}
        <section id="journey" className="py-10 sm:py-14 border-t border-[#292B35]/[0.08] scroll-mt-20">
          <div className="max-w-3xl mb-8 space-y-3">
            <p className="text-xs font-mono tracking-[0.14em] text-[#4D77E8] uppercase">
              03 / USER JOURNEY
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-editorial-cn font-bold text-[#292B35] leading-snug">
              Agent 如何参与用户的一天？
            </h2>
            <p className="text-sm sm:text-[16px] text-[#4B4F5C] leading-[1.78]">
              以一位正在准备求职与课程汇报的研究生为例，探索 Mesee 如何在不同生活情境中提供连续的帮助。
            </p>
          </div>

          <Reveal>
            <MeseeInteractiveJourney />
          </Reveal>
        </section>

        {/* ==================== 04｜核心设计 ==================== */}
        <section id="core-design" className="py-10 sm:py-14 border-t border-[#292B35]/[0.08] scroll-mt-20">
          <div className="max-w-3xl mb-10 space-y-3">
            <p className="text-xs font-mono tracking-[0.14em] text-[#4D77E8] uppercase">
              04 / CORE DESIGN
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-editorial-cn font-bold text-[#292B35] leading-snug">
              核心设计：双层能力与关键决策
            </h2>
            <p className="text-sm sm:text-[16px] text-[#4B4F5C] leading-[1.75]">
              按照「信息理解与组织」与「任务推进」两层产品能力展开，呈现每一环节的用户问题、界面方案及面向真实落地的控制考量。
            </p>
          </div>

          {/* ────────── 第一层｜信息理解与组织 ────────── */}
          <div className="space-y-12">
            <div className="flex items-center gap-3 pb-3 border-b border-[#4D77E8]/20">
              <span className="text-xs font-mono font-bold text-[#4D77E8] tracking-wider uppercase">
                第一层
              </span>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-bold text-[#292B35]">
                信息理解与组织
              </h3>
            </div>

            {/* 信息捕捉：以图片为主，双入口汇聚至确认 */}
            <Reveal className="space-y-5">
              <div className="max-w-3xl space-y-2.5">
                <h4 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  信息捕捉：降低记录成本，保留用户控制
                </h4>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.78]">
                  当需要保留的信息出现在其他应用中，用户不必离开当前页面、打开待办工具并重新填写内容。我们设计了两种互补的信息捕捉方式，兼顾{" "}
                  <strong className="text-[#292B35] font-semibold">
                    用户的主动控制
                  </strong>{" "}
                  和{" "}
                  <strong className="text-[#292B35] font-semibold">
                    Agent 的识别能力
                  </strong>
                  。
                </p>
              </div>

              <div className="rounded-[24px] bg-white border border-[#292B35]/[0.08] p-4 sm:p-6 shadow-[0_14px_36px_-24px_rgba(77,119,232,0.16)] space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Two complementary inputs (left 7 cols) */}
                  <div className="lg:col-span-7 rounded-2xl bg-[#F7F9FE] border border-[#4D77E8]/14 p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs font-medium text-[#4D77E8] px-1">
                      <span>两种互补捕捉入口</span>
                      <span className="text-[11px] text-[#6B7080]">按场景任一触发</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                      <ScreenFrame
                        src={MESEE_MEDIA.capture.taskAddDrag}
                        alt="用户在当前聊天界面长按气泡并拖入底部 Mesee 完成主动捕捉"
                        label="入口 A · 主动捕捉"
                        title="长按拖拽交给 Mesee"
                        caption="长按并拖拽当前内容，不打断原有浏览或对话即可完成信息保留。"
                        tone="blue"
                        imageHeightClass="h-[195px] sm:h-[215px]"
                        onZoom={setZoomTarget}
                        zoomSubtitle="信息捕捉 · 主动捕捉"
                      />
                      <ScreenFrame
                        src={MESEE_MEDIA.capture.taskDetectModal}
                        alt="Agent 自动从对话上下文中提取任务、时间与地点，生成待确认建议卡片"
                        label="入口 B · Agent 辅助识别"
                        title="对话识别生成建议卡片"
                        caption="从对话中提取任务、时间、地点等信息，生成轻量待确认建议卡片。"
                        tone="lavender"
                        imageHeightClass="h-[195px] sm:h-[215px]"
                        onZoom={setZoomTarget}
                        zoomSubtitle="信息捕捉 · Agent 辅助识别"
                      />
                    </div>
                  </div>

                  {/* Converges into Confirmation & Edit (right 5 cols) */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#F8F6FF] border border-[#8B79DA]/20 p-3.5 sm:p-4 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-xs font-medium text-[#6E56CF] px-1">
                      <span>汇入统一确认环节</span>
                      <span className="text-[11px] text-[#6B7080]">保留决定权</span>
                    </div>
                    <ScreenFrame
                      src={MESEE_MEDIA.capture.taskEditDetail}
                      alt="用户在确认卡片中修改任务日期、时间与具体内容细节"
                      label="确认与修正"
                      title="补充或修改识别结果"
                      caption="无论来自主动捕捉还是 Agent 识别，均由用户补充或修正细节，确保记录符合实际需求。"
                      tone="deep"
                      imageHeightClass="h-[195px] sm:h-[215px]"
                      onZoom={setZoomTarget}
                      zoomSubtitle="信息捕捉 · 确认与修正"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 智能日程：紧凑单屏构图（左侧窄屏 + 右侧标注） */}
            <Reveal className="space-y-3.5">
              <div className="max-w-3xl space-y-1.5">
                <h4 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  智能日程：让任务之间的影响可见
                </h4>
                <p className="text-sm text-[#4B4F5C] leading-[1.7]">
                  一项任务的完成、延期或变更往往会影响其他事项。智能日程以时间为主线，同时呈现任务状态、推进条件及前后关系；当 Agent 提出日程调整时，用户可以{" "}
                  <strong className="text-[#292B35] font-semibold">
                    预览变更、逐项选择、统一应用
                  </strong>
                  ，在降低安排成本的同时保留决定权。
                </p>
              </div>

              <div className="rounded-[24px] bg-white border border-[#4D77E8]/15 p-4 sm:p-5 shadow-[0_16px_42px_-26px_rgba(77,119,232,0.2)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                  {/* Narrower Left Screen */}
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="relative w-full max-w-[232px] rounded-[22px] bg-gradient-to-br from-[#EEF4FF] via-white to-[#F1EDFF] border border-[#4D77E8]/18 p-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setZoomTarget({
                            src: MESEE_MEDIA.schedule.board,
                            alt: "Mesee 智能日程高保真界面：展示今日与明日任务对照、跨任务衍生关系连线以及底部的日程调整建议与批量应用操作区",
                            title: "智能日程 · 时间线、任务关系与批量确认",
                            subtitle: "智能日程",
                          })
                        }
                        className="group relative block w-full rounded-[14px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D77E8] cursor-zoom-in"
                        aria-label="放大查看智能日程界面"
                      >
                        <OptimizedImage
                          src={MESEE_MEDIA.schedule.board}
                          alt="Mesee 智能日程高保真界面：展示今日与明日任务对照、跨任务衍生关系连线以及底部的日程调整建议与批量应用操作区"
                          placeholderTone="blue"
                          sizes="(max-width: 1024px) 70vw, 240px"
                          className="w-full h-auto max-h-[385px] object-contain mx-auto"
                        />
                        <span className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-medium text-[#292B35] border border-[#292B35]/10 shadow-xs">
                          <Expand size={10} className="text-[#4D77E8]" />
                          <span>放大</span>
                        </span>
                      </button>

                      {/* Clean interactive index pins over key regions */}
                      {SCHEDULE_ANNOTATIONS.map((item) => {
                        const isActive = activeSchedulePin === item.num;
                        return (
                          <button
                            key={item.num}
                            type="button"
                            onClick={() => setActiveSchedulePin(item.num)}
                            style={item.pinStyle}
                            aria-label={`标注 ${item.num}：${item.title}`}
                            aria-pressed={isActive}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-[10px] font-mono font-bold border-2 border-white shadow-md transition-transform duration-150 cursor-pointer flex items-center justify-center ${
                              isActive
                                ? "bg-[#4D77E8] text-white scale-115 ring-4 ring-[#4D77E8]/25"
                                : "bg-[#292B35]/90 text-white hover:bg-[#4D77E8] hover:scale-105"
                            }`}
                          >
                            {item.num}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Wider Right Annotations */}
                  <div className="lg:col-span-8 space-y-2">
                    <div className="text-xs font-mono text-[#4D77E8] font-semibold pb-0.5">
                      界面关键区域标注
                    </div>
                    {SCHEDULE_ANNOTATIONS.map((item) => {
                      const isActive = activeSchedulePin === item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => setActiveSchedulePin(item.num)}
                          className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-colors duration-200 cursor-pointer ${
                            isActive
                              ? "bg-[#F4F7FF] border-[#4D77E8]/40"
                              : "bg-white border-[#292B35]/[0.07] hover:border-[#4D77E8]/25"
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center shrink-0 ${
                                isActive
                                  ? "bg-[#4D77E8] text-white"
                                  : "bg-[#EEF4FF] text-[#4D77E8]"
                              }`}
                            >
                              {item.num}
                            </span>
                            <div className="space-y-0.5">
                              <h5 className="text-[13px] font-bold text-[#292B35] leading-snug">
                                {item.title}
                              </h5>
                              <p className="text-xs text-[#4B4F5C] leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 记忆回溯：紧凑单屏构图（左侧窄屏 + 右侧结构要点） */}
            <Reveal className="space-y-3.5">
              <div className="max-w-3xl space-y-1.5">
                <h4 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  记忆回溯：从找回信息到理解关系
                </h4>
                <p className="text-sm text-[#4B4F5C] leading-[1.7]">
                  用户有时需要的不只是一份文件或一条消息，而是了解某件事情如何发展、涉及哪些资料，以及它与其他事项的联系。传统搜索列表适合定位具体内容，而{" "}
                  <strong className="text-[#292B35] font-semibold">
                    关联式呈现能够支持用户探索更复杂的信息关系。
                  </strong>
                </p>
              </div>

              <div className="rounded-[24px] bg-white border border-[#8B79DA]/18 p-4 sm:p-5 shadow-[0_14px_36px_-24px_rgba(139,121,218,0.18)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                  {/* Narrower Single Main Interface */}
                  <div className="lg:col-span-4">
                    <ScreenFrame
                      src={MESEE_MEDIA.schedule.recallGraph}
                      alt="Mesee 记忆回溯高保真界面：以访谈记录为中心展示关联人物、资料与事项气泡网络，支持关键词与自然语言检索"
                      label="主体界面 · 关联式检索"
                      title="记忆回溯界面"
                      caption="围绕检索目标组织关联气泡网络与关键词检索。"
                      tone="lavender"
                      imageHeightClass="h-[250px] sm:h-[290px] lg:h-[310px]"
                      onZoom={setZoomTarget}
                      zoomSubtitle="记忆回溯 · 关联式检索"
                    />
                  </div>

                  {/* Wider Right Design Principles */}
                  <div className="lg:col-span-8 space-y-3">
                    <div className="divide-y divide-[#292B35]/[0.08] border-y border-[#292B35]/[0.08]">
                      <div className="py-2.5 space-y-1">
                        <h5 className="text-[13px] sm:text-sm font-bold text-[#292B35]">
                          整体概览，按需展开
                        </h5>
                        <p className="text-xs text-[#4B4F5C] leading-relaxed">
                          围绕检索目标生成关联气泡图，展示相关人物、任务、项目和资料。用户可以逐步查看详情，在有限的手机屏幕上平衡信息复杂度与探索深度。
                        </p>
                      </div>

                      <div className="py-2.5 space-y-1">
                        <h5 className="text-[13px] sm:text-sm font-bold text-[#292B35]">
                          保留事项的发展过程
                        </h5>
                        <p className="text-xs text-[#4B4F5C] leading-relaxed">
                          通过任务状态、活动记录及前后关系，帮助用户追踪事项的发展过程，发现过去经验与当前问题之间的联系，并进行自主反思。
                        </p>
                      </div>

                      <div className="py-2.5 space-y-1">
                        <h5 className="text-[13px] sm:text-sm font-bold text-[#292B35]">
                          让信息有据可查
                        </h5>
                        <p className="text-xs text-[#4B4F5C] leading-relaxed">
                          保留记录来源及关联依据，区分已有事实与 Agent 的推断，使用户能够核验信息并纠正错误关联。
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-gradient-to-r from-[#4D77E8] to-[#6E56CF] text-white px-4 py-3 shadow-[0_12px_26px_-16px_rgba(77,119,232,0.55)]">
                      <p className="text-xs sm:text-sm font-editorial-cn font-semibold leading-relaxed">
                        设计的目标是让 Agent 帮助用户组织思考所需的信息，而将最终的理解与判断留给用户。
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B7080]">
                      <span>设计参考：</span>
                      <a
                        href="https://arxiv.org/abs/2305.11473"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                      >
                        <span>Graphologue, UIST 2023</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                      <a
                        href="https://personalinformatics.ianli.com/lab/model"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                      >
                        <span>A Stage-Based Model of Personal Informatics Systems, CHI 2010</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ────────── 第二层｜任务推进 ────────── */}
          <div className="space-y-12 mt-14 pt-10 border-t border-[#292B35]/[0.08]">
            <div className="flex items-center gap-3 pb-3 border-b border-[#8B79DA]/25">
              <span className="text-xs font-mono font-bold text-[#6E56CF] tracking-wider uppercase">
                第二层
              </span>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-bold text-[#292B35]">
                任务推进
              </h3>
            </div>

            {/* 情境化唤回：主动帮助，也要尊重用户的注意力 */}
            <Reveal className="space-y-6">
              <div className="max-w-3xl space-y-3">
                <h4 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  情境化唤回：主动帮助，也要尊重用户的注意力
                </h4>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.78]">
                  假设用户正在等待同学发送访谈材料。相比设置一个固定时间的提醒，Agent 可以在收到材料后重新唤回任务，并准备好相关上下文。但此时用户可能正在参加会议。
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#292B35] leading-relaxed">
                  任务已经可以继续，不代表用户适合立即被打扰。
                </p>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.78]">
                  因此，我们将任务推进条件与触达时机分别考虑。Agent 综合时间、位置、外部事件、当前活动及用户偏好，选择适当的帮助方式。
                </p>
              </div>

              {/* 两个独立的判断 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F5F8FF] border border-[#4D77E8]/20 p-4 space-y-1">
                  <span className="text-[11px] font-mono font-bold text-[#4D77E8]">
                    判断 01 · 推进条件
                  </span>
                  <div className="text-sm sm:text-[15px] font-bold text-[#292B35]">
                    任务是否已经满足推进条件
                  </div>
                  <p className="text-xs text-[#5E6270] leading-relaxed">
                    例如等待的访谈文件已收到、抵达目标地点或进入预置时间窗口。
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F5FF] border border-[#8B79DA]/22 p-4 space-y-1">
                  <span className="text-[11px] font-mono font-bold text-[#6E56CF]">
                    判断 02 · 注意力时机
                  </span>
                  <div className="text-sm sm:text-[15px] font-bold text-[#292B35]">
                    当前是否值得占用用户的注意力
                  </div>
                  <p className="text-xs text-[#5E6270] leading-relaxed">
                    综合当前活动、事项紧迫性与用户设定的边界，决定使用低、中或高强度触达。
                  </p>
                </div>
              </div>

              {/* 第一组：外部条件满足后恢复任务 + 低强度桌面组件 */}
              <div className="rounded-[24px] bg-white border border-[#4D77E8]/15 p-4 sm:p-6 shadow-[0_14px_36px_-24px_rgba(77,119,232,0.16)] space-y-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-semibold text-[#4D77E8]">
                    条件触发恢复与低强度触达
                  </span>
                  <h5 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
                    外部条件满足后恢复任务与上下文
                  </h5>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.contextWidget}
                    alt="Mesee 桌面组件：命中「收到小刘的回复后」条件并支持滑动进入处理"
                    label="情境触发 · 低强度｜桌面组件"
                    title="多尺寸桌面组件：命中条件后静默呈现"
                    caption="兼顾「情境触发」与「低强度触达」：预设条件成立时在桌面呈现值得关注但无需立即打断的事项，供用户主动查看与滑动进入。"
                    tone="blue"
                    imageHeightClass="h-[220px] sm:h-[250px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="情境化唤回 · 桌面组件（情境触发与低强度触达）"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.contextActionDetail}
                    alt="Mesee 任务恢复详情页：聚合微信群收到的访谈文件、任务说明与 AI 分步处理建议"
                    label="上下文恢复"
                    title="聚合源文件与后续处理建议"
                    caption="用户进入后直接呈现关联的群聊文件、原始任务要求与处理建议，减少切回聊天记录重新查找的上下文恢复成本。"
                    tone="lavender"
                    imageHeightClass="h-[220px] sm:h-[250px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="情境化唤回 · 上下文恢复详情"
                  />
                </div>
              </div>

              {/* 第二组：中强度与高强度触达分级 */}
              <div className="rounded-[24px] bg-white border border-[#292B35]/[0.08] p-4 sm:p-6 shadow-[0_14px_36px_-24px_rgba(41,43,53,0.12)] space-y-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-semibold text-[#6E56CF]">
                    注意力分级触达
                  </span>
                  <h5 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
                    根据紧迫性与情境选择触达强度
                  </h5>
                  <p className="text-xs sm:text-sm text-[#4B4F5C] leading-relaxed">
                    除上方展示的「低强度｜桌面组件」外，当事项需要更即时关注时，依次升级为锁屏/解锁提示或强提醒。
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.timedLockScreen}
                    alt="中强度提醒一：锁屏节点通知卡片提示例会时间与地点"
                    label="中强度｜锁屏通知"
                    title="锁屏轻提示"
                    caption="在需要关注时以锁屏通知呈现核心信息，避免过度占用屏幕。"
                    tone="soft"
                    imageHeightClass="h-[205px] sm:h-[220px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="情境化唤回 · 中强度（锁屏通知）"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.timedUnlockBanner}
                    alt="中强度提醒二：解锁时弹出即时行动横幅与前往按钮"
                    label="中强度｜解锁弹窗"
                    title="解锁行动入口"
                    caption="用户亮屏解锁时提供任务信息与直接进入处理的快捷入口。"
                    tone="blue"
                    imageHeightClass="h-[205px] sm:h-[220px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="情境化唤回 · 中强度（解锁弹窗）"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.timedAgentCall}
                    alt="高强度提醒：结合位置估算步行时间发起模拟来电提醒，并提供忽略、查看与延后选项"
                    label="高强度｜模拟来电"
                    title="临近损失时的强提醒"
                    caption="仅在延迟可能造成明显损失、且用户允许强提醒的情况下使用。"
                    tone="lavender"
                    imageHeightClass="h-[205px] sm:h-[220px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="情境化唤回 · 高强度（模拟来电）"
                  />
                </div>
              </div>

              {/* 用户定义主动帮助边界 */}
              <div className="rounded-[22px] bg-[#F7F9FE] border border-[#4D77E8]/18 p-5 sm:p-6 space-y-3">
                <h5 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
                  让用户定义主动帮助的边界
                </h5>
                <p className="text-sm text-[#4B4F5C] leading-[1.8]">
                  用户可以设置主动介入范围、免打扰时段与最高提醒强度，也可以在收到提醒时直接调整此类事项的触达方式。对于错误提醒，提供便捷的拒绝、延后与纠正机制；对于未能及时触达的事项，通过待处理入口保留主动查看的机会。
                </p>
                <p className="text-sm text-[#292B35] font-medium leading-relaxed">
                  我们希望 Agent 在用户设定的范围内逐渐适应个人偏好，而不是替用户决定什么事情值得关注。
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B7080]">
                  <span>设计参考：</span>
                  <a
                    href="https://doi.org/10.1145/2858036.2858566"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                  >
                    <span>My Phone and Me, CHI 2016</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="https://doi.org/10.1145/3290605.3300233"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                  >
                    <span>Guidelines for Human-AI Interaction, CHI 2019</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* 行动辅助：让用户负责判断，让 Agent 承担操作 */}
            <Reveal className="space-y-6">
              <div className="max-w-3xl space-y-2.5">
                <h4 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
                  行动辅助：让用户负责判断，让 Agent 承担操作
                </h4>
                <p className="text-sm sm:text-[15px] text-[#4B4F5C] leading-[1.78]">
                  提醒用户还有事情要做，并不意味着真正减少了用户的事务处理成本。以面试前打印简历为例，Agent 可以根据日程发现代办机会，查找相关文件与联系人，并准备发送内容。
                </p>
              </div>

              {/* 四步连续界面流程 */}
              <div className="rounded-[24px] bg-white border border-[#8B79DA]/18 p-4 sm:p-6 shadow-[0_14px_36px_-24px_rgba(139,121,218,0.16)]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.delegatedLockNotice}
                    alt="第一步：Agent 结合次日面试安排，提出打印简历的潜在代办机会"
                    label="01 发现代办机会"
                    title="识别打印需求"
                    caption="结合次日面试安排，识别潜在的简历打印需求。"
                    tone="soft"
                    imageHeightClass="h-[190px] sm:h-[205px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="行动辅助 · 01 发现代办机会"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.delegatedAuthorize}
                    alt="第二步：明确说明拟代办事项及操作范围，由用户点击决定是否授权"
                    label="02 请求用户授权"
                    title="确认授权范围"
                    caption="明确拟代办事项及操作范围，由用户决定是否接受。"
                    tone="lavender"
                    imageHeightClass="h-[190px] sm:h-[205px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="行动辅助 · 02 请求用户授权"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.delegatedDraftWindow}
                    alt="第三步：匹配最新简历文件与打印店聊天窗口，预填待发送消息"
                    label="03 查找资料与准备内容"
                    title="准备文件与发送草稿"
                    caption="匹配简历文件和打印店联系人，生成待发送消息。"
                    tone="blue"
                    imageHeightClass="h-[190px] sm:h-[205px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="行动辅助 · 03 查找资料与准备内容"
                  />
                  <ScreenFrame
                    src={MESEE_MEDIA.execution.delegatedFeedback}
                    alt="第四步：通知消息已编辑完成，交由用户检查内容并完成最终发送"
                    label="04 交付确认"
                    title="由用户检查并确认发送"
                    caption="呈现准备结果，由用户检查并完成最终的发送确认操作。"
                    tone="soft"
                    imageHeightClass="h-[190px] sm:h-[205px]"
                    onZoom={setZoomTarget}
                    zoomSubtitle="行动辅助 · 04 交付确认"
                  />
                </div>
              </div>

              {/* 如何设计可靠的任务委托？ */}
              <div className="rounded-[24px] bg-[#F8F6FF] border border-[#8B79DA]/20 p-5 sm:p-6 space-y-4">
                <h5 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
                  如何设计可靠的任务委托？
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-white border border-[#292B35]/[0.07] p-4 space-y-1.5">
                    <h6 className="text-sm font-bold text-[#292B35]">
                      先确认能力，再提出代办。
                    </h6>
                    <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                      Agent 需要判断信息、工具与执行条件是否充分，避免向用户承诺无法完成的任务。
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#292B35]/[0.07] p-4 space-y-1.5">
                    <h6 className="text-sm font-bold text-[#292B35]">
                      根据行动后果分配控制权。
                    </h6>
                    <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                      低风险且已授权的操作可以自主完成；涉及隐私披露、社交关系或其他重要影响的操作，应提供可编辑的行动预览，由用户作出决定。
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#292B35]/[0.07] p-4 space-y-1.5">
                    <h6 className="text-sm font-bold text-[#292B35]">
                      确认之后，继续执行。
                    </h6>
                    <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                      Agent 应在授权范围内尽可能完成后续操作，并通过执行记录、暂停、取消及错误恢复机制保障用户控制权。
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4B4F5C] leading-relaxed">
                  用户也可以根据自己的使用习惯，在{" "}
                  <strong className="text-[#292B35] font-semibold">
                    仅建议、协助执行和自主代办
                  </strong>{" "}
                  之间调整 Agent 的自主性。
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B7080]">
                  <span>设计参考：</span>
                  <a
                    href="https://doi.org/10.1145/3701716.3717526"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                  >
                    <span>Agent-Initiated Interaction in Phone UI Automation, 2025</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="https://arxiv.org/abs/2506.12469"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4D77E8] hover:underline"
                  >
                    <span>Levels of Autonomy for AI Agents, 2025</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 05｜个人贡献与设计反思 ==================== */}
        <section id="reflection" className="pt-12 sm:pt-14 border-t border-[#292B35]/[0.08] scroll-mt-20">
          <div className="max-w-3xl mb-8 space-y-3">
            <p className="text-xs font-mono tracking-[0.14em] text-[#4D77E8] uppercase">
              05 / CONTRIBUTION &amp; REFLECTION
            </p>
            <h2 className="text-2xl sm:text-3xl font-editorial-cn font-bold text-[#292B35] leading-snug">
              个人贡献与设计反思
            </h2>
          </div>

          <div className="space-y-8">
            {/* Top band: 个人贡献 in balanced 3-column horizontal grid */}
            <Reveal className="rounded-[22px] bg-white border border-[#292B35]/[0.08] p-5 sm:p-6 shadow-[0_12px_32px_-22px_rgba(41,43,53,0.1)] space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B35]/[0.07]">
                <h3 className="text-base font-editorial-cn font-bold text-[#292B35]">
                  个人贡献
                </h3>
                <span className="text-[11px] font-mono text-[#4D77E8] uppercase tracking-wider">
                  ROLE &amp; CONTRIBUTION
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x divide-[#292B35]/[0.07]">
                <div className="md:pr-6 space-y-1.5">
                  <div className="text-sm font-bold text-[#292B35]">产品定义</div>
                  <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                    参与前期需求分析、产品方向讨论及设计策略制定。
                  </p>
                </div>
                <div className="md:px-6 space-y-1.5">
                  <div className="text-sm font-bold text-[#292B35]">信息架构</div>
                  <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                    共同梳理个人信息、任务关系与产品能力之间的联系。
                  </p>
                </div>
                <div className="md:pl-6 space-y-1.5">
                  <div className="text-sm font-bold text-[#292B35]">交互设计</div>
                  <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
                    参与关键交互流程、低保真及高保真方案的设计与完善。
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Bottom row: 设计反思 in symmetric 2-column grid */}
            <Reveal className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-editorial-cn font-bold text-[#292B35]">
                  设计反思
                </h3>
                <span className="text-[11px] font-mono text-[#6E56CF] uppercase tracking-wider">
                  DESIGN REFLECTION
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                <article className="rounded-[22px] bg-[#F7F9FE] border border-[#4D77E8]/18 p-5 sm:p-6 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-mono font-semibold text-[#4D77E8]">
                      01 · 交互效率与容错
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35] leading-snug">
                      减少操作步骤，不一定意味着降低使用成本
                    </h4>
                    <p className="text-sm text-[#4B4F5C] leading-[1.82]">
                      长按拖拽缩短了信息捕捉路径，却可能与手机原有的复制、转发等操作产生冲突；智能日程的批量确认减少了重复操作，但按钮含义、执行反馈及撤销机制仍需完善。交互效率不仅取决于操作步骤，还取决于用户能否轻松发现功能、理解操作结果并从错误中恢复。
                    </p>
                  </div>
                </article>

                <article className="rounded-[22px] bg-[#F8F6FF] border border-[#8B79DA]/20 p-5 sm:p-6 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-mono font-semibold text-[#6E56CF]">
                      02 · 主动性价值判断
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35] leading-snug">
                      Agent 的主动性需要通过实际用户价值来衡量
                    </h4>
                    <p className="text-sm text-[#4B4F5C] leading-[1.82]">
                      评判主动式 Agent 的价值，关键不在于功能数量或自动化程度，而在于它是否真正降低了用户管理日常事务的心理与时间负担。同样的任务若完全依赖响应式工具，虽然没有打扰风险，却把信息梳理、进度跟进和上下文切换的开销留给了人；主动式介入只有当省下的梳理与推进成本，明显高于新增的确认、监督与纠错代价时，才真正为用户创造净价值。
                    </p>
                  </div>
                </article>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="mt-auto w-full bg-white/85 backdrop-blur-md border-t border-[#4D77E8]/12">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-7 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#737786]">
            <span className="font-display-title font-bold text-[#292B35]">Mesee</span>
            <span aria-hidden="true" className="text-[#4D77E8]/40">·</span>
            <span>华为合作课程项目 · 2025.09—11</span>
          </div>

          <Link
            to="/#work-mesee"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#292B35]/12 hover:border-[#4D77E8] hover:shadow-[0_8px_20px_-10px_rgba(77,119,232,0.35)] text-xs sm:text-sm font-medium text-[#292B35] hover:text-[#4D77E8] transition-all whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={14} />
            <span>返回精选作品列表</span>
          </Link>
        </div>
      </footer>

      {/* Lightbox Modal for Inspecting High-res Mesee Board & Individual Screens */}
      {zoomTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomTarget.title}
          onClick={() => setZoomTarget(null)}
          className="fixed inset-0 z-50 bg-[#292B35]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-3xl bg-[#EEF4FF] p-4 sm:p-6 shadow-2xl border border-white/50 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-4 pr-12">
              <div className="min-w-0">
                {zoomTarget.subtitle && (
                  <p className="text-[11px] font-mono text-[#4D77E8] mb-0.5 truncate">
                    {zoomTarget.subtitle}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-semibold text-[#292B35] truncate">
                  {zoomTarget.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomTarget(null)}
                aria-label="关闭大图预览"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#292B35] hover:text-[#4D77E8] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className={`rounded-2xl p-3 sm:p-4 flex items-center justify-center ${
                zoomTarget.deepBackdrop
                  ? "bg-gradient-to-br from-[#546ED5] via-[#6569D1] to-[#7D6CD8]"
                  : "bg-white/90"
              }`}
            >
              <OptimizedImage
                src={zoomTarget.src}
                alt={zoomTarget.alt}
                priority
                disableLoadFade
                placeholderTone={zoomTarget.deepBackdrop ? "dark" : "blue"}
                sizes="(max-width: 1024px) 95vw, 1100px"
                className="w-auto max-w-full max-h-[80vh] h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
