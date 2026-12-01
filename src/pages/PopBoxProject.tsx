import { publicAssetUrl } from "../lib/assets";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  Cpu,
  Database,
  ExternalLink,
  Film,
  GitBranch,
  Globe,
  Layers,
  Maximize2,
  MessageCircle,
  Mic,
  Minus,
  Newspaper,
  ScanFace,
  Sparkles,
  StickyNote,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  ProjectNavItem,
  ProjectStickyNav,
  PROJECT_NAV_THEMES,
} from "../components/ProjectStickyNav";
import { OptimizedImage } from "../components/OptimizedImage";
import { Reveal } from "../components/Reveal";

const POPBOX_NAV_ITEMS: ProjectNavItem[] = [
  { id: "insights", label: "01 用户洞察" },
  { id: "positioning", label: "02 产品定位" },
  { id: "architecture", label: "03 产品架构" },
  { id: "interaction", label: "04 核心交互" },
  { id: "iteration", label: "05 设计迭代" },
  { id: "implementation", label: "06 技术实现" },
  { id: "reflection", label: "07 产品反思" },
];

/**
 * PopBox 素材路径集中配置（复用现有路径，不修改资源位置）
 */
const POPBOX_MEDIA = {
  // 已接入的正式素材
  physicalPrototype: publicAssetUrl("assets/aistudio/popbox____b906b97a.png"),
  playGuidePoster: publicAssetUrl("assets/aistudio/_______36ae5e3d.png"),
  dailyFront: publicAssetUrl("assets/aistudio/__1_670abe8a.png"),
  dailyBack: publicAssetUrl("assets/aistudio/__2_b826fb1b.png"),
  promoVideoUrl: publicAssetUrl("assets/aistudio/_____72fe4e3c.mp4"),
  coreS3InteractionVideoUrl: publicAssetUrl("assets/aistudio/_____32fa5109.mp4"),
  webNotesShot: publicAssetUrl("assets/aistudio/image_5b68c5fa.png"),
  webGalleryShot: publicAssetUrl("assets/aistudio/image_00331e1f.png"),
  interactionFlowShot: publicAssetUrl("assets/aistudio/______84b28fb7.png"),

  // 可选补充素材位（未接入实拍或完整截图时不在页面渲染空占位框）
  webProfileShot: "" as string,
};

const INTERACTION_STEPS = [
  {
    step: "01",
    title: "激活角色",
    summary: "将玩偶放上舞台，加载对应的角色身份与人设。",
    accentBg: "bg-[#ffe600]",
    cardTint: "bg-[#ffe600]/15",
  },
  {
    step: "02",
    title: "选择互动方式",
    summary: "选择日常群聊或限时辩论。",
    accentBg: "bg-[#67e8f9]",
    cardTint: "bg-[#67e8f9]/15",
  },
  {
    step: "03",
    title: "听取角色观点",
    summary: "通过语音提出问题，听取不同角色基于自身性格的回应。",
    accentBg: "bg-[#c084fc]",
    cardTint: "bg-[#c084fc]/15",
  },
  {
    step: "04",
    title: "为认同的观点投票",
    summary: "通过实体按键爆灯，实时反馈支持倾向。",
    accentBg: "bg-[#ccff00]",
    cardTint: "bg-[#ccff00]/20",
  },
  {
    step: "05",
    title: "获得新的视角",
    summary: "辩论结束后查看投票结果，回顾不同角色的观点。",
    accentBg: "bg-[#fb7185]",
    cardTint: "bg-[#fb7185]/15",
  },
] as const;

const STEP5_FIREWORKS = [
  {
    id: "fw-top-right",
    positionClass: "-top-4 -right-4",
    ringColor: "border-[#fb7185]",
    delayOffset: 0,
    rays: [
      { tx: "0px", ty: "-42px", rot: "-90deg", color: "bg-[#ffe600]", len: "w-3.5" },
      { tx: "32px", ty: "-30px", rot: "-43deg", color: "bg-[#fb7185]", len: "w-3.5" },
      { tx: "44px", ty: "0px", rot: "0deg", color: "bg-[#67e8f9]", len: "w-3.5" },
      { tx: "30px", ty: "30px", rot: "45deg", color: "bg-[#c084fc]", len: "w-3" },
      { tx: "0px", ty: "40px", rot: "90deg", color: "bg-[#ccff00]", len: "w-3" },
      { tx: "-30px", ty: "28px", rot: "137deg", color: "bg-[#ffe600]", len: "w-3" },
      { tx: "-42px", ty: "-2px", rot: "180deg", color: "bg-[#fb7185]", len: "w-3.5" },
      { tx: "-30px", ty: "-32px", rot: "-133deg", color: "bg-[#67e8f9]", len: "w-3" },
    ],
    stars: [
      { tx: "20px", ty: "-38px", color: "text-[#ffe600]" },
      { tx: "38px", ty: "-14px", color: "text-[#fb7185]" },
      { tx: "-22px", ty: "-34px", color: "text-[#c084fc]" },
      { tx: "22px", ty: "24px", color: "text-[#67e8f9]" },
    ],
  },
  {
    id: "fw-top-left",
    positionClass: "-top-3 left-6",
    ringColor: "border-[#ffe600]",
    delayOffset: 0.38,
    rays: [
      { tx: "0px", ty: "-34px", rot: "-90deg", color: "bg-[#67e8f9]", len: "w-3" },
      { tx: "26px", ty: "-24px", rot: "-42deg", color: "bg-[#ffe600]", len: "w-3" },
      { tx: "34px", ty: "4px", rot: "6deg", color: "bg-[#fb7185]", len: "w-3" },
      { tx: "22px", ty: "24px", rot: "48deg", color: "bg-[#c084fc]", len: "w-2.5" },
      { tx: "-24px", ty: "22px", rot: "138deg", color: "bg-[#ccff00]", len: "w-2.5" },
      { tx: "-34px", ty: "-2px", rot: "180deg", color: "bg-[#ffe600]", len: "w-3" },
      { tx: "-24px", ty: "-26px", rot: "-132deg", color: "bg-[#fb7185]", len: "w-3" },
    ],
    stars: [
      { tx: "16px", ty: "-32px", color: "text-[#fb7185]" },
      { tx: "-28px", ty: "-18px", color: "text-[#ffe600]" },
      { tx: "28px", ty: "14px", color: "text-[#67e8f9]" },
    ],
  },
  {
    id: "fw-bottom-right",
    positionClass: "-bottom-4 right-10",
    ringColor: "border-[#67e8f9]",
    delayOffset: 0.74,
    rays: [
      { tx: "0px", ty: "-32px", rot: "-90deg", color: "bg-[#c084fc]", len: "w-3" },
      { tx: "26px", ty: "-22px", rot: "-40deg", color: "bg-[#ffe600]", len: "w-3" },
      { tx: "34px", ty: "2px", rot: "3deg", color: "bg-[#67e8f9]", len: "w-3" },
      { tx: "24px", ty: "26px", rot: "47deg", color: "bg-[#fb7185]", len: "w-3" },
      { tx: "-22px", ty: "26px", rot: "130deg", color: "bg-[#ffe600]", len: "w-3" },
      { tx: "-34px", ty: "0px", rot: "180deg", color: "bg-[#ccff00]", len: "w-3" },
      { tx: "-22px", ty: "-24px", rot: "-132deg", color: "bg-[#fb7185]", len: "w-2.5" },
    ],
    stars: [
      { tx: "32px", ty: "-12px", color: "text-[#ffe600]" },
      { tx: "14px", ty: "32px", color: "text-[#fb7185]" },
      { tx: "-26px", ty: "16px", color: "text-[#67e8f9]" },
    ],
  },
] as const;

export function PopBoxProject() {
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);
  const [flowBranch, setFlowBranch] = useState<"chat" | "debate">("debate");
  const [isFlowZoomed, setIsFlowZoomed] = useState(false);

  useEffect(() => {
    if (isStepPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % INTERACTION_STEPS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isStepPaused]);

  useEffect(() => {
    if (!isFlowZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFlowZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFlowZoomed]);

  const hasFlowShot = Boolean(POPBOX_MEDIA.interactionFlowShot);

  return (
    <div className="w-full bg-[#f8f6f0] text-[#161719] min-h-screen selection:bg-[#ffe600] selection:text-[#161719] relative overflow-x-clip flex flex-col">
      {/* Subtle Neo-Brutalist Halftone Dot Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.35] z-0"
        style={{
          backgroundImage: "radial-gradient(#161719 0.75px, transparent 0.75px)",
          backgroundSize: "18px 18px",
        }}
      />

      <ProjectStickyNav
        backTo="/#work-popbox"
        items={POPBOX_NAV_ITEMS}
        theme={PROJECT_NAV_THEMES.popbox}
      />

      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 pt-8 sm:pt-12 pb-16 sm:pb-20">

        {/* ═════════════════════════════════════════════════════════════
            HERO: PopBox · 实体潮玩与数字交互融合的角色互动体验设计 + 概念宣传片
           ═════════════════════════════════════════════════════════════ */}
        <section className="mb-16 sm:mb-20">
          {/* Top Editorial Title Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span className="px-3 py-1 bg-[#ffe600] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-[10px] sm:text-[11px] font-bold tracking-wide rotate-[-1.5deg] max-w-full">
                  玩具的平行宇宙
                </span>
                <span className="px-2.5 py-1 bg-[#c084fc] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-[10px] sm:text-[11px] font-bold text-[#161719] rotate-[1deg]">
                  实体交互 + AI
                </span>
              </div>

              <div className="text-lg sm:text-xl font-display font-black tracking-tight text-[#161719]">
                PopBox
              </div>

              <h1 className="text-3xl sm:text-5xl font-editorial-cn font-black tracking-tight text-[#161719] leading-[1.18] break-words text-balance">
                实体潮玩与数字交互融合的角色互动体验设计
              </h1>

              <p className="text-sm sm:text-base text-[#3a3d45] max-w-2xl leading-relaxed">
                让实体收藏品成为能够回应用户、积累共同记忆的陪伴角色。通过实体互动舞台、角色化语音对话与网页端生活记录，探索从静态收藏到双向陪伴的体验。
              </p>
            </div>

            <div className="lg:col-span-4 border-l-2 border-[#161719] pl-5 space-y-2.5 text-xs">
              <div>
                <span className="text-[#5e626b] text-[11px] block">时间</span>
                <span className="font-bold">2026.5-2026.6</span>
              </div>
              <div>
                <span className="text-[#5e626b] text-[11px] block">个人工作</span>
                <span className="font-semibold leading-relaxed block">
                  整体交互方案 · Web 前端 · CoreS3 单角色语音 API
                </span>
              </div>
              <div>
                <span className="text-[#5e626b] text-[11px] block">原型形态</span>
                <span className="font-semibold">实体舞台装置 + M5Stack CoreS3 + 网页端</span>
              </div>
            </div>
          </div>

          {/* Hybrid Hero Visual Stage */}
          <div className="relative rounded-3xl border-2 border-[#161719] bg-[#f3ecd8]/85 shadow-[8px_8px_0px_#161719] p-4 sm:p-6 lg:p-7 overflow-visible mb-8 sm:mb-10">
            <div className="absolute inset-0 rounded-[22px] overflow-hidden pointer-events-none">
              <div
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(22,23,25,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,23,25,0.07) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div
                className="absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-40"
                style={{
                  background: "radial-gradient(circle, #ffe600 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute -bottom-16 -left-10 w-64 h-64 rounded-full opacity-30"
                style={{
                  background: "radial-gradient(circle, #67e8f9 0%, transparent 70%)",
                }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* LEFT (5/12): Play Guide Poster (Replacing Concept Stage Render) */}
              <div className="lg:col-span-5 relative z-10">
                <div className="max-w-[360px] mx-auto rounded-2xl border-2 border-[#161719] bg-[#161719] text-white shadow-[6px_6px_0px_#ffe600] p-3 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 bg-[#ffe600] text-[#161719] text-[10px] font-bold rounded-sm">
                      玩法指引海报
                    </span>
                    <span className="text-[10px] font-mono text-white/75">
                      舞台指引
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-white/20 bg-black">
                    <OptimizedImage
                      src={POPBOX_MEDIA.playGuidePoster}
                      alt="PopBox 玩法指引海报"
                      priority
                      disableLoadFade
                      placeholderTone="dark"
                      sizes="(max-width: 1024px) 84vw, 340px"
                      className="w-full max-h-[450px] object-contain mx-auto block"
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT (7/12): Direct 3D Breakout Physical Prototype */}
              <div className="lg:col-span-7 relative z-20 flex flex-col justify-between overflow-visible">
                <div className="relative flex items-center justify-center overflow-visible">
                  <OptimizedImage
                    src={POPBOX_MEDIA.physicalPrototype}
                    alt="PopBox 真实实体装置原型（Physical Prototype）"
                    priority
                    disableLoadFade
                    placeholderTone="transparent"
                    sizes="(max-width: 1024px) 96vw, 620px"
                    className="relative z-20 w-[100%] lg:w-[106%] max-w-none h-auto max-h-[340px] lg:max-h-[410px] -mt-2 lg:-mt-10 lg:-mb-2 object-contain drop-shadow-[0_28px_36px_rgba(22,23,25,0.34)] pointer-events-none select-none"
                  />
                </div>

                <div className="mt-3 pt-3 border-t border-dashed border-[#161719]/25 space-y-2 pr-0 sm:pr-20">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 bg-[#67e8f9] border border-[#161719] text-[10px] font-bold">
                      实物原型
                    </span>
                    <span className="px-2 py-0.5 bg-[#ffe600] border border-[#161719] text-[10px] font-bold">
                      林黛玉 · P1
                    </span>
                    <span className="px-2 py-0.5 bg-[#c084fc] border border-[#161719] text-[10px] font-bold">
                      孙悟空 · P2
                    </span>
                  </div>
                  <p className="text-xs text-[#3a3d45] leading-snug">
                    实体舞台原型实拍（含 M5Stack CoreS3 与实体按键）
                  </p>
                </div>
              </div>
            </div>

            {/* Circular Neo-Brutalist Seal */}
            <div className="hidden sm:flex absolute -bottom-5 -right-4 z-30 w-20 h-20 rounded-full bg-[#ffe600] border-2 border-[#161719] shadow-[4px_4px_0px_#161719] items-center justify-center text-center p-2 text-[10px] font-sans font-black tracking-tight leading-[1.3] rotate-[8deg] pointer-events-none select-none">
              <span>
                玩具的
                <br />
                平行宇宙
              </span>
            </div>
          </div>

          {/* Concept Promo Video moved below Hero */}
          {POPBOX_MEDIA.promoVideoUrl && (
            <Reveal className="rounded-3xl border-2 border-[#161719] bg-[#161719] text-white p-4 sm:p-6 shadow-[8px_8px_0px_#ffe600]">
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#ffe600] text-[#161719] text-[10px] font-bold rounded-sm">
                    <Film size={12} /> 概念宣传片
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    让实体玩偶在桌面舞台上回应对话与生活抉择
                  </span>
                </div>
                <span className="px-2.5 py-0.5 bg-white/10 border border-white/20 text-[10px] font-mono text-stone-300 rounded-sm">
                  AI 概念演绎
                </span>
              </div>

              <video
                src={POPBOX_MEDIA.promoVideoUrl}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video rounded-2xl border border-white/20 bg-black"
              />
            </Reveal>
          )}
        </section>

        {/* ═════════════════════════════════════════════════════════════
            01 · 用户洞察 / User Insights
           ═════════════════════════════════════════════════════════════ */}
        <section id="insights" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] space-y-14 scroll-mt-20">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#ffe600] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              01 · 用户洞察 / User Insights
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              部分用户的快乐止于拆盒，而另一些用户已在主动延伸收藏体验
            </h2>
          </div>

          {/* ── 1. 消费动机 / Desk Research ─────────────────────────────── */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                1. 消费动机 / Desk Research
              </h3>
              <span className="text-[11px] font-mono text-[#5e626b]">
                补充研究 · 行业调研数据
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed max-w-3xl">
              潮玩消费并不只有一种动机。有人享受拆盒的惊喜，有人喜欢角色的造型与收藏过程，也有人将玩偶视为情感寄托与生活陪伴。
            </p>

            {/* Two Separate Research Studies with Distinct Visual Treatments */}
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Study A: iResearch Bar Charts (8 cols) */}
              <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#161719] flex flex-col justify-between gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Chart 1: IP 潮玩消费者的玩法偏好 */}
                  <div className="space-y-3.5">
                    <div className="text-xs font-mono font-black px-2 py-0.5 bg-[#67e8f9] border border-[#161719] inline-block">
                      IP 潮玩消费者的玩法偏好
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: "展示与收藏", pct: 53.8, color: "bg-[#ffe600]" },
                        { label: "随身携带出行", pct: 31.3, color: "bg-[#67e8f9]" },
                        { label: "改娃与养娃", pct: 28.0, color: "bg-[#c084fc]" },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2 text-xs font-bold text-[#161719]">
                            <span>{row.label}</span>
                            <span className="font-mono text-sm font-black tabular-nums">
                              {row.pct.toFixed(1)}%
                            </span>
                          </div>
                          <div className="h-3.5 w-full rounded-full bg-[#f8f6f0] border-2 border-[#161719] overflow-hidden">
                            <div
                              className={`h-full ${row.color} border-r-2 border-[#161719]`}
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chart 2: 消费者对未来产品的期待 */}
                  <div className="space-y-3.5 md:border-l-2 md:border-dashed md:border-[#161719]/20 md:pl-6">
                    <div className="text-xs font-mono font-black px-2 py-0.5 bg-[#c084fc] border border-[#161719] inline-block">
                      消费者对未来产品的期待
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: "IP 故事深化", pct: 32.6, color: "bg-[#ccff00]" },
                        { label: "更强的科技互动", pct: 27.1, color: "bg-[#ffe600]" },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2 text-xs font-bold text-[#161719]">
                            <span>{row.label}</span>
                            <span className="font-mono text-sm font-black tabular-nums">
                              {row.pct.toFixed(1)}%
                            </span>
                          </div>
                          <div className="h-3.5 w-full rounded-full bg-[#f8f6f0] border-2 border-[#161719] overflow-hidden">
                            <div
                              className={`h-full ${row.color} border-r-2 border-[#161719]`}
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Source A Footnote & Sample Scope Disclaimer */}
                <div className="pt-3.5 border-t border-dashed border-[#161719]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#5e626b]">
                  <span>
                    数据来源（补充研究）：艾瑞咨询《2025 年 IP 潮玩经济研究报告》，N=1500，2025 年 7 月调研，第 27、29 页（样本覆盖多种 IP 潮玩品类，非盲盒手办专属数据）。
                  </span>
                  <a
                    href="https://report.iresearch.cn/report/202509/4754.shtml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-bold text-[#161719] hover:underline shrink-0"
                  >
                    <span>查看报告</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* Study B: Big Number Callout for Cotton Doll Players (4 cols) */}
              <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-[#ffe600] border-2 border-[#161719] shadow-[6px_6px_0px_#161719] flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="inline-block px-2 py-0.5 bg-[#161719] text-[#ffe600] text-[10px] font-mono font-bold rounded-sm">
                    独立调查样本 · 棉花娃娃品类
                  </span>
                  <div className="font-display font-black text-5xl sm:text-6xl tracking-tight text-[#161719] tabular-nums leading-none pt-1">
                    58%
                  </div>
                  <p className="text-sm sm:text-base font-editorial-cn font-bold text-[#161719] leading-relaxed">
                    的棉花娃娃受访玩家将情感寄托视为消费原因之一。
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-[#161719]/30 space-y-1.5 text-[11px] text-[#161719]/85">
                  <div>
                    数据来源（补充研究）：微店《2021 棉花娃娃玩家洞察报告》，人民网转述。
                  </div>
                  <a
                    href="https://health.people.com.cn/n1/2022/0128/c14739-32342096.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-bold text-[#161719] underline underline-offset-2"
                  >
                    <span>来源链接</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Desk Research Conclusion */}
            <div className="pl-4 border-l-4 border-[#161719] py-1 space-y-1.5">
              <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                拆盒带来的即时满足与收藏后的持续情绪价值并不相同
              </h4>
              <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed">
                部分用户满足于收藏和观赏，另一些用户则期待更丰富的角色故事、生活陪伴与互动体验。
              </p>
            </div>
          </div>

          {/* ── 2. 用户行为观察 / Social Media Observation ─────────────── */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                2. 用户行为观察 / Social Media Observation
              </h3>
              <span className="text-[11px] font-mono text-[#5e626b]">
                补充研究 · 小红书公开帖文与评论（探索性用户行为观察）
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed max-w-3xl">
              通过小红书公开帖子与评论，观察用户在购买后如何与实体角色相处。
            </p>

            {/* 4 Editorial Rows: Sticky-Note Verbatim Quotes + Prominent Discovery Headings (no harsh divider lines) */}
            <Reveal className="space-y-4">
              {/* 发现 01 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/80 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 flex flex-wrap gap-3">
                  <blockquote className="px-3.5 py-2.5 bg-[#ffe600]/45 border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[-1deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “除了刚刚的开心没了。”
                  </blockquote>
                  <blockquote className="px-3.5 py-2.5 bg-white border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[0.8deg] text-xs sm:text-sm font-bold text-[#161719] leading-relaxed">
                    “觉得拆盲盒那一瞬间很爽，可是也就那一瞬间，如果没出喜欢的拆完就是无尽的后悔。”
                  </blockquote>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#ffe600] border border-[#161719] text-[11px] font-mono font-black text-[#161719] shrink-0">
                      发现 01
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                      部分用户的快乐集中于拆盒瞬间，购买后的体验难以持续
                    </h4>
                  </div>
                  <p className="text-sm text-[#3a3d45] leading-relaxed">
                    部分消费者认为拆盒带来的短暂快乐不足以匹配消费成本。对于仍然喜爱并愿意保留的角色，如何延长购买后的体验价值，是值得探索的问题。
                  </p>
                </div>
              </div>

              {/* 发现 02 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/80 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 flex flex-wrap gap-3">
                  <blockquote className="px-3.5 py-2.5 bg-[#67e8f9]/30 border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[0.8deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “摆着提供情绪价值已经够了。”
                  </blockquote>
                  <blockquote className="px-3.5 py-2.5 bg-white border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[-1.2deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “变成微缩造景。”
                  </blockquote>
                  <blockquote className="px-3.5 py-2.5 bg-[#ffe600]/35 border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[0.5deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “现在开始琢磨怎么让它们融入生活了。”
                  </blockquote>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#67e8f9] border border-[#161719] text-[11px] font-mono font-black text-[#161719] shrink-0">
                      发现 02
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                      观赏本身具有价值，部分用户也在主动创造新的展示方式
                    </h4>
                  </div>
                  <p className="text-sm text-[#3a3d45] leading-relaxed">
                    用户通过微缩造景、夜灯、挂件和手工改造，将喜欢的角色融入日常生活空间。展示与装饰本身也是收藏体验的一部分。
                  </p>
                </div>
              </div>

              {/* 发现 03 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/80 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 flex flex-wrap gap-3">
                  <blockquote className="px-3.5 py-2.5 bg-[#ccff00]/45 border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[-0.8deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “一起去公园晒太阳。”
                  </blockquote>
                  <blockquote className="px-3.5 py-2.5 bg-white border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[1deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “没拍照搭子的时候拍她。”
                  </blockquote>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#ccff00] border border-[#161719] text-[11px] font-mono font-black text-[#161719] shrink-0">
                      发现 03
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                      部分用户将玩偶带入真实生活，创造共同经历
                    </h4>
                  </div>
                  <p className="text-sm text-[#3a3d45] leading-relaxed">
                    用户将玩偶作为出游、拍照和日常生活中的陪伴对象，形成了围绕实体角色记录生活的行为。
                  </p>
                </div>
              </div>

              {/* 发现 04 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/80 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 flex flex-wrap gap-3">
                  <blockquote className="px-3.5 py-2.5 bg-[#c084fc]/25 border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[0.7deg] text-xs sm:text-sm font-bold text-[#161719] leading-relaxed">
                    “有的小棉只居家办公，有的小棉只出外勤，各司其棉，棉棉有序。”
                  </blockquote>
                  <blockquote className="px-3.5 py-2.5 bg-white border-2 border-[#161719] shadow-[3px_3px_0px_#161719] rotate-[-0.9deg] text-xs sm:text-sm font-bold text-[#161719]">
                    “没出门的小棉就这样结伴自己在家玩吧。”
                  </blockquote>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#c084fc] border border-[#161719] text-[11px] font-mono font-black text-[#161719] shrink-0">
                      发现 04
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                      部分用户已经在想象角色的独立生活与关系
                    </h4>
                  </div>
                  <p className="text-sm text-[#3a3d45] leading-relaxed">
                    部分用户会为不同玩偶分配日常活动，想象角色在自己不在场时的生活，以及角色之间的关系。
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="text-[11px] font-mono text-[#5e626b]">
              来源说明：以上原话摘自小红书公开帖文与评论，作为探索性用户行为观察（未虚构用户身份与社交平台截图）。
            </div>
          </div>

          {/* ── 3. 竞品分析 / Competitive Analysis ───────────────────── */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                3. 竞品分析 / Competitive Analysis
              </h3>
              <span className="text-[11px] font-mono text-[#5e626b]">
                补充研究 · 同类与替代产品对照
              </span>
            </div>

            <p className="text-base sm:text-lg font-editorial-cn font-bold text-[#161719] leading-relaxed max-w-4xl">
              已有产品能够让玩偶开口说话，但它们与用户原有收藏体验的结合方式并不相同。
            </p>

            {/* Compact Responsive Comparison Table */}
            <Reveal className="rounded-2xl border-2 border-[#161719] bg-white shadow-[6px_6px_0px_#161719] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#161719] text-white text-xs font-mono">
                      <th className="py-3.5 px-4 font-bold w-[22%]">产品</th>
                      <th className="py-3.5 px-4 font-bold w-[28%]">产品定位与核心机制</th>
                      <th className="py-3.5 px-4 font-bold w-[25%]">与原有收藏体验的关系</th>
                      <th className="py-3.5 px-4 font-bold w-[25%]">产品启发</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-dashed divide-[#161719]/20 text-xs sm:text-[13px] text-[#3a3d45]">
                    {[
                      {
                        name: "Buddyo",
                        type: "直接竞品",
                        url: "https://buddyo.co/",
                        badgeBg: "bg-[#ffe600]",
                        mechanism: "通用智能底座，支持角色人格、语音对话、记忆与多角色交流",
                        collection: "保留已有手办，通过底座提供交互能力与物理反馈",
                        insight: "探索共同生活记忆、主题场景与用户参与",
                      },
                      {
                        name: "BubblePal",
                        type: "核心竞品",
                        url: "https://www.haivivi.cn/product/bubblepal",
                        badgeBg: "bg-[#67e8f9]",
                        mechanism: "便携式 AI 挂件，支持角色自定义、语音交流、记忆与故事共创",
                        collection: "附加在已有玩偶上，降低随身互动成本",
                        insight: "探索收藏展示、空间造景与 AI 互动的融合",
                      },
                      {
                        name: "Fuzozo 芙崽",
                        type: "间接竞品",
                        url: "https://fuzozo.net/",
                        badgeBg: "bg-[#c084fc]",
                        mechanism: "原生 AI 陪伴玩具，通过触摸、语音、记忆与角色日记建立关系",
                        collection: "用户需要购买并培养新的 AI 角色",
                        insight: "借鉴角色视角叙事、成长与物理反馈",
                      },
                      {
                        name: "Character.AI",
                        type: "数字替代方案",
                        url: "https://character.ai/",
                        badgeBg: "bg-[#f8f6f0]",
                        mechanism: "自定义角色、角色扮演、多角色群聊与互动叙事",
                        collection: "主要在数字空间建立角色关系",
                        insight: "将数字角色交流拓展为可参与的实体互动",
                      },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 1 ? "bg-[#f8f6f0]/75" : "bg-white"}>
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1.5">
                            <a
                              href={row.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-display font-black text-sm text-[#161719] hover:underline"
                            >
                              <span>{row.name}</span>
                              <ExternalLink size={11} className="text-[#5e626b]" />
                            </a>
                            <div>
                              <span className={`inline-block px-2 py-0.5 border border-[#161719] text-[10px] font-bold text-[#161719] ${row.badgeBg}`}>
                                {row.type}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 align-top leading-relaxed">{row.mechanism}</td>
                        <td className="py-4 px-4 align-top leading-relaxed">{row.collection}</td>
                        <td className="py-4 px-4 align-top font-medium text-[#161719] leading-relaxed">
                          {row.insight}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-2.5 bg-[#f8f6f0] border-t-2 border-dashed border-[#161719]/20 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-[#5e626b]">
                <span>竞品参考链接（补充研究）：</span>
                <a href="https://buddyo.co/" target="_blank" rel="noopener noreferrer" className="text-[#161719] hover:underline">
                  Buddyo ↗
                </a>
                <a href="https://www.haivivi.cn/product/bubblepal" target="_blank" rel="noopener noreferrer" className="text-[#161719] hover:underline">
                  BubblePal ↗
                </a>
                <a href="https://fuzozo.net/" target="_blank" rel="noopener noreferrer" className="text-[#161719] hover:underline">
                  Fuzozo ↗
                </a>
                <a href="https://character.ai/" target="_blank" rel="noopener noreferrer" className="text-[#161719] hover:underline">
                  Character.AI ↗
                </a>
              </div>
            </Reveal>

            {/* Form-Factor Trade-off: 便携式 AI 挂件 vs. 主题桌面装置 */}
            <Reveal className="p-5 sm:p-6 rounded-2xl bg-[#f3ecd8]/70 border-2 border-[#161719] space-y-5">
              <div className="space-y-2 max-w-4xl">
                <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719]">
                  产品形态的取舍：为什么选择桌面装置？
                </h4>
                <p className="text-sm text-[#3a3d45] leading-relaxed">
                  便携式挂件能够降低随身互动的成本，而主题桌面装置则可以将收藏展示、空间造景与 AI 互动结合。即使没有正在进行的对话，装置也可以作为角色的展示空间存在。生命舱探索角色的日常生活空间，辩论舞台则探索角色的社交互动空间。
                </p>
              </div>

              {/* Neutral Side-by-Side Trade-off Schematic */}
              <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-stretch">
                <div className="md:col-span-5 p-4 rounded-xl bg-white border-2 border-[#161719] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial-cn font-black text-sm text-[#161719]">
                      便携式 AI 挂件
                    </span>
                    <span className="px-2 py-0.5 bg-[#67e8f9]/40 border border-[#161719] text-[10px] font-bold">
                      随身出行取向
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#44474f] leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#67e8f9]/60 border border-[#161719] flex items-center justify-center shrink-0 text-[#161719]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>附着在玩偶外部，适配随身携带场景</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#67e8f9]/60 border border-[#161719] flex items-center justify-center shrink-0 text-[#161719]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>降低出门触发语音对话的门槛</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#f8f6f0] border border-[#161719] flex items-center justify-center shrink-0 text-[#5e626b]">
                        <Minus size={11} strokeWidth={3} />
                      </span>
                      <span>侧重即时便携，不承担桌面陈列造景功能</span>
                    </li>
                  </ul>
                </div>

                <div className="md:col-span-1 flex items-center justify-center font-mono text-xs font-black text-[#161719]">
                  VS
                </div>

                <div className="md:col-span-5 p-4 rounded-xl bg-[#ffe600]/30 border-2 border-[#161719] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial-cn font-black text-sm text-[#161719]">
                      主题桌面装置（PopBox 选择）
                    </span>
                    <span className="px-2 py-0.5 bg-[#ffe600] border border-[#161719] text-[10px] font-bold">
                      空间展示 + 互动
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#161719]/90 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#ffe600] border border-[#161719] flex items-center justify-center shrink-0 text-[#161719]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>将收藏陈列、微缩造景与 AI 互动融为一体</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#ffe600] border border-[#161719] flex items-center justify-center shrink-0 text-[#161719]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>不对话时，仍作为角色的日常展示空间存在</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#ffe600] border border-[#161719] flex items-center justify-center shrink-0 text-[#161719]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>生命舱（日常空间）与辩论舞台（社交空间）双形态探索</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── 4. 产品机会 / Opportunity ────────────────────────────── */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                4. 产品机会 / Opportunity
              </h3>
              <span className="text-[11px] font-mono text-[#5e626b]">
                用户行为 → 体验机会 → 设计方案
              </span>
            </div>

            <p className="text-base sm:text-xl font-editorial-cn font-black text-[#161719] leading-relaxed max-w-4xl">
              将短暂的消费快乐延伸为持续的互动体验，从单向情感寄托走向双向陪伴。
            </p>

            {/* Clear 3-Column Relationship Diagram */}
            <Reveal className="rounded-2xl border-2 border-[#161719] bg-white shadow-[6px_6px_0px_#161719] p-4 sm:p-6 space-y-3">
              {/* Column Headers (Desktop) */}
              <div className="hidden md:grid md:grid-cols-12 gap-3 pb-2.5 border-b-2 border-dashed border-[#161719]/20 text-[11px] font-mono font-black text-[#5e626b]">
                <div className="col-span-4">用户行为与问题</div>
                <div className="col-span-4 pl-6">体验机会</div>
                <div className="col-span-4 pl-6">设计方案</div>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    behavior: "拆盒后快乐消退、互动不足",
                    opportunity: "创造购买后的持续体验",
                    solution: "角色对话与多角色玩法",
                  },
                  {
                    behavior: "陈列、布置与微缩造景",
                    opportunity: "让展示空间兼具互动价值",
                    solution: "主题桌面装置",
                  },
                  {
                    behavior: "携带玩偶出游、拍照",
                    opportunity: "将生活记录转化为共同经历",
                    solution: "照片墙与角色记忆",
                  },
                  {
                    behavior: "想象角色独立生活及彼此关系",
                    opportunity: "让角色主动贡献交流内容",
                    solution: "小纸条、角色故事与 PopBox Daily",
                  },
                  {
                    behavior: "收藏多个不同角色",
                    opportunity: "丰富角色间的关系与用户参与方式",
                    solution: "跨 IP 对话、实体辩论与投票",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.behavior}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 items-center p-3 md:p-0 rounded-xl md:rounded-none bg-[#f8f6f0] md:bg-transparent border md:border-0 border-[#161719]/20"
                  >
                    {/* Col 1: 用户行为与问题 */}
                    <div className="md:col-span-4 p-2.5 rounded-lg bg-[#f8f6f0] border border-[#161719]/35 text-xs sm:text-[13px] text-[#3a3d45] font-medium flex items-center gap-2">
                      <span className="font-mono text-[10px] font-black text-[#5e626b] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item.behavior}</span>
                    </div>

                    {/* Col 2: 体验机会 */}
                    <div className="md:col-span-4 flex items-center gap-2">
                      <ArrowRight size={14} className="hidden md:block shrink-0 text-[#161719]" />
                      <div className="flex-1 p-2.5 rounded-lg bg-[#67e8f9]/25 border border-[#161719] text-xs sm:text-[13px] font-bold text-[#161719]">
                        <span className="md:hidden text-[10px] font-mono text-[#5e626b] block mb-0.5">
                          体验机会
                        </span>
                        {item.opportunity}
                      </div>
                    </div>

                    {/* Col 3: 设计方案 */}
                    <div className="md:col-span-4 flex items-center gap-2">
                      <ArrowRight size={14} className="hidden md:block shrink-0 text-[#161719]" />
                      <div className="flex-1 p-2.5 rounded-lg bg-[#ffe600]/45 border-2 border-[#161719] text-xs sm:text-[13px] font-black text-[#161719]">
                        <span className="md:hidden text-[10px] font-mono text-[#5e626b] block mb-0.5">
                          设计方案
                        </span>
                        {item.solution}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Target Users Callout */}
            <Reveal className="p-5 sm:p-6 rounded-2xl bg-[#161719] text-white border-2 border-[#161719] shadow-[6px_6px_0px_#ffe600] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <span className="inline-block w-fit px-3 py-1 bg-[#ffe600] text-[#161719] font-mono text-xs font-black rounded-sm shrink-0">
                目标用户
              </span>
              <p className="text-sm sm:text-base font-editorial-cn font-bold text-white leading-relaxed flex-1">
                已拥有实体角色收藏品，对角色具有情感投入，并愿意围绕角色创造生活体验的用户。
              </p>
            </Reveal>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            02 · 产品定位 / Product Positioning (Clean Brand-Forward Editorial Typography)
           ═════════════════════════════════════════════════════════════ */}
        <section id="positioning" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] scroll-mt-20">
          <div className="mb-8 space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#c084fc] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              02 · 产品定位 / Product Positioning
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight max-w-4xl">
              让实体收藏品成为能够回应用户、积累共同记忆的陪伴角色
            </h2>
          </div>

          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch py-6 border-y-2 border-dashed border-[#161719]/20">
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              {/* Paragraph 1: Product Definition */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono font-black text-[#5e626b]">
                  产品定义 · WHO &amp; WHAT
                </div>
                <p className="text-sm sm:text-base text-[#3a3d45] leading-[1.85]">
                  PopBox 是一款融合
                  <mark className="bg-[#ffe600]/75 px-1.5 py-0.5 mx-1 rounded-xs font-black text-[#161719]">
                    实体潮玩与 AI 角色
                  </mark>
                  的互动体验原型，面向
                  <mark className="bg-[#67e8f9]/45 px-1.5 py-0.5 mx-1 rounded-xs font-bold text-[#161719]">
                    已拥有实体收藏品、对角色具有情感投入并愿意创造生活体验
                  </mark>
                  的用户，让他们与喜爱的角色
                  <strong className="font-black text-[#161719] underline decoration-2 decoration-[#ffe600] underline-offset-4 mx-0.5">
                    交流、分享生活
                  </strong>
                  ，并在不同角色的
                  <strong className="font-black text-[#161719] underline decoration-2 decoration-[#c084fc] underline-offset-4 mx-0.5">
                    世界观碰撞
                  </strong>
                  中获得娱乐体验。
                </p>
              </div>

              {/* Paragraph 2: Core Design Vision (Visually Distinct Callout) */}
              <div className="p-4 sm:p-5 rounded-r-2xl bg-white border-l-4 border-[#c084fc] border-y border-r border-[#161719]/15 space-y-1.5">
                <div className="text-[11px] font-mono font-black text-[#7e22ce]">
                  核心愿景 · 关系建立
                </div>
                <p className="text-base sm:text-[17px] font-editorial-cn font-bold text-[#161719] leading-[1.75]">
                  让角色不仅保留
                  <mark className="bg-[#ffe600]/65 px-1.5 py-0.5 mx-1 rounded-xs font-black text-[#161719]">
                    原本的性格与世界观
                  </mark>
                  ，还能拥有
                  <mark className="bg-[#c084fc]/35 px-1.5 py-0.5 mx-1 rounded-xs font-black text-[#161719]">
                    自己的故事与生活经历
                  </mark>
                  ，与用户逐步积累一段
                  <strong className="underline decoration-2 decoration-[#161719] underline-offset-4 font-black mx-0.5">
                    属于彼此的关系
                  </strong>
                  。
                </p>
              </div>
            </div>

            {/* Right: 收藏 × 互动 × 陪伴 */}
            <div className="lg:col-span-5 lg:border-l-2 lg:border-dashed lg:border-[#161719]/25 lg:pl-8 pt-6 lg:pt-0 border-t-2 lg:border-t-0 border-dashed border-[#161719]/20 flex flex-col justify-between gap-4">
              <div className="inline-flex w-fit items-center px-3 py-1 bg-[#161719] text-[#ffe600] text-xs sm:text-sm font-editorial-cn font-black rounded-sm">
                收藏 × 互动 × 陪伴
              </div>

              <div className="divide-y-2 divide-dashed divide-[#161719]/20">
                <div className="pb-3.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#ffe600] border border-[#161719] shrink-0" />
                    <span className="font-editorial-cn font-black text-sm sm:text-base text-[#161719]">
                      收藏 · Collect
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pl-4.5">
                    保留实体潮玩的观赏、陈列与造景价值。
                  </p>
                </div>

                <div className="py-3.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#67e8f9] border border-[#161719] shrink-0" />
                    <span className="font-editorial-cn font-black text-sm sm:text-base text-[#161719]">
                      互动 · Interact
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pl-4.5">
                    让喜欢的角色能够回应用户，并与其他角色交流。
                  </p>
                </div>

                <div className="pt-3.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#c084fc] border border-[#161719] shrink-0" />
                    <span className="font-editorial-cn font-black text-sm sm:text-base text-[#161719]">
                      陪伴 · Bond
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pl-4.5">
                    通过共同经历与记忆积累，探索持续的情感联系。
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            03 · 产品架构 / Product Architecture
           ═════════════════════════════════════════════════════════════ */}
        <section id="architecture" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] scroll-mt-20">
          <div className="mb-8 space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#67e8f9] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              03 · 产品架构 / Product Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              以角色为中心，连接实体互动与远程陪伴
            </h2>
            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed">
              角色的身份、人格和记忆围绕玩偶组织，而不是绑定于某一台硬件。用户与角色相处时，可以通过桌面设备进行实体互动；离开家时，则通过网页端延续联系。
            </p>
          </div>

          {/* Hub-and-Spoke Neo-Brutalist Product Architecture Diagram */}
          <Reveal className="rounded-3xl border-2 border-[#161719] bg-white shadow-[8px_8px_0px_#161719] p-5 sm:p-8 space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-dashed border-[#161719]/20">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#161719] text-[#ffe600] text-[11px] font-mono font-bold rounded-sm">
                  产品形态规划
                </span>
                <span className="text-xs font-bold text-[#161719]">
                  角色中心架构与平行交互载体
                </span>
              </div>
              <span className="text-[11px] text-[#5e626b]">
                生命舱与辩论舞台为两种独立硬件形态，非先后流程
              </span>
            </div>

            {/* Central Character Core Hub */}
            <div className="max-w-xl mx-auto p-5 sm:p-6 rounded-2xl bg-[#ffe600] border-[3px] border-[#161719] shadow-[6px_6px_0px_#161719] text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#161719] text-[#ccff00] text-[10px] font-mono font-bold rounded-sm">
                <Sparkles size={11} /> CORE IDENTITY
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-black text-[#161719]">
                实体玩偶 × AI 角色
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-1 bg-white border-2 border-[#161719] rounded-md">身份</span>
                <span className="px-2.5 py-1 bg-white border-2 border-[#161719] rounded-md">人格</span>
                <span className="px-2.5 py-1 bg-white border-2 border-[#161719] rounded-md">故事</span>
                <span className="px-2.5 py-1 bg-white border-2 border-[#161719] rounded-md">记忆</span>
              </div>
            </div>

            {/* Parallel Branch Connector */}
            <div className="hidden md:block max-w-4xl mx-auto px-12" aria-hidden="true">
              <div className="w-[2px] h-5 bg-[#161719] mx-auto" />
              <div className="grid grid-cols-3">
                <div className="border-t-2 border-l-2 border-[#161719] h-5 rounded-tl-xl ml-[50%]" />
                <div className="border-t-2 border-[#161719] h-5 relative">
                  <div className="w-[2px] h-5 bg-[#161719] mx-auto" />
                </div>
                <div className="border-t-2 border-r-2 border-[#161719] h-5 rounded-tr-xl mr-[50%]" />
              </div>
            </div>

            {/* Three Parallel Interaction Carriers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Carrier 1: 生命舱 */}
              <div className="p-5 rounded-2xl bg-[#f8f6f0] border-2 border-dashed border-[#161719] flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-white border border-[#161719] text-[10px] font-bold">
                      初始设计概念
                    </span>
                    <span className="text-[10px] font-mono text-[#5e626b]">硬件形态 A</span>
                  </div>
                  <h4 className="text-lg font-editorial-cn font-black text-[#161719]">
                    生命舱 · 日常陪伴
                  </h4>
                  <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed">
                    将玩偶放入生命舱，通过「刷脸入住」激活角色身份，与桌面上的角色进行语音交流。
                  </p>
                </div>
                <div className="pt-2.5 border-t border-dashed border-[#161719]/20 text-[11px] font-mono text-[#5e626b]">
                  桌面日常语音互动
                </div>
              </div>

              {/* Carrier 2: 辩论舞台 */}
              <div className="p-5 rounded-2xl bg-[#ffe600]/25 border-2 border-[#161719] shadow-[4px_4px_0px_#161719] flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#161719] text-[#ccff00] text-[10px] font-bold">
                      最终实体原型
                    </span>
                    <span className="text-[10px] font-mono text-[#161719] font-bold">硬件形态 B</span>
                  </div>
                  <h4 className="text-lg font-editorial-cn font-black text-[#161719]">
                    辩论舞台 · 即时娱乐
                  </h4>
                  <p className="text-xs sm:text-sm text-[#161719]/90 leading-relaxed">
                    让两个来自不同世界观的角色同台对话、表达观点，用户通过实体按键参与投票。
                  </p>
                </div>
                <div className="pt-2.5 border-t border-dashed border-[#161719]/25 text-[11px] font-mono text-[#161719] font-semibold">
                  双角色舞台 + 实体投票按钮
                </div>
              </div>

              {/* Carrier 3: Web */}
              <div className="p-5 rounded-2xl bg-[#67e8f9]/20 border-2 border-[#161719] shadow-[4px_4px_0px_#161719] flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#67e8f9] border border-[#161719] text-[10px] font-bold">
                      网页交互原型
                    </span>
                    <span className="text-[10px] font-mono text-[#161719] font-bold">软件载体</span>
                  </div>
                  <h4 className="text-lg font-editorial-cn font-black text-[#161719]">
                    Web · 远程陪伴
                  </h4>
                  <p className="text-xs sm:text-sm text-[#161719]/90 leading-relaxed">
                    以角色为中心组织照片墙、小纸条与角色故事，让用户在外出或工作时也能与角色保持联系。
                  </p>
                </div>
                <div className="pt-2.5 border-t border-dashed border-[#161719]/25 text-[11px] font-mono text-[#161719] font-semibold">
                  照片墙 · 小纸条 · 角色故事
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            04 · 核心交互 / Interaction Design
           ═════════════════════════════════════════════════════════════ */}
        <section id="interaction" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] space-y-12 scroll-mt-20">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#c084fc] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              04 · 核心交互 / Interaction Design
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              让用户与角色相互分享各自的生活
            </h2>
            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed">
              陪伴不只发生在实时对话中。用户有自己的生活，角色也拥有属于自己的平行世界。我们围绕生活分享、共同记忆和远程联系设计了三种交互方式。
            </p>
          </div>

          {/* 01 出行照片墙 (Text Left, Screenshot Right) */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-black text-[#161719] pb-1 border-b-[3px] border-[#ffe600]">
                <Camera size={13} className="text-[#5e626b]" />
                <span>模块 01 · 出行照片墙</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-black text-[#161719]">
                让纪念照片成为共同记忆
              </h3>
              <p className="text-sm text-[#3a3d45] leading-relaxed">
                玩偶爱好者已经有带角色出游、拍照打卡的习惯。用户可以将照片上传至对应角色的照片墙，记录日期和地点，并收到角色基于自身性格与世界观生成的感想。照片内容同时被转换为角色能够在后续对话中使用的记忆。
              </p>

              {/* Interaction Flow Strip */}
              <div className="pt-3 border-t-2 border-dashed border-[#161719]/20 space-y-2">
                <div className="text-[11px] font-mono font-bold text-[#5e626b]">
                  交互流程
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#161719]">
                  <span className="px-2 py-1 rounded bg-white border border-[#161719]">出门拍照</span>
                  <ArrowRight size={12} className="shrink-0" />
                  <span className="px-2 py-1 rounded bg-white border border-[#161719]">上传照片</span>
                  <ArrowRight size={12} className="shrink-0" />
                  <span className="px-2 py-1 rounded bg-[#ffe600] border border-[#161719]">获得角色感想</span>
                  <ArrowRight size={12} className="shrink-0" />
                  <span className="px-2 py-1 rounded bg-white border border-[#161719]">积累共同记忆</span>
                  <ArrowRight size={12} className="shrink-0" />
                  <span className="px-2 py-1 rounded bg-[#67e8f9] border border-[#161719]">后续对话中自然提及</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-3 sm:p-4 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#161719]">
                <div className="rounded-xl overflow-hidden border border-[#161719] bg-[#f8f6f0]">
                  <OptimizedImage
                    src={POPBOX_MEDIA.webGalleryShot}
                    alt="Web 端出行照片墙界面截图"
                    placeholderTone="warm"
                    sizes="(max-width: 1024px) 92vw, 600px"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs font-bold text-[#161719]">
                  <span>Web 端原型截图 · 出行照片墙</span>
                  <span className="text-[11px] font-mono text-[#5e626b]">独立前端开发</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 02 小纸条 (Screenshot Left, Text Right — Staggered) */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t-2 border-dashed border-[#161719]/20">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="p-3 sm:p-4 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#67e8f9]">
                <div className="rounded-xl overflow-hidden border border-[#161719] bg-[#f8f6f0]">
                  <OptimizedImage
                    src={POPBOX_MEDIA.webNotesShot}
                    alt="Web 端小纸条留言板界面截图"
                    placeholderTone="warm"
                    sizes="(max-width: 1024px) 92vw, 600px"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs font-bold text-[#161719]">
                  <span>Web 端原型截图 · 小纸条留言板</span>
                  <span className="text-[11px] font-mono text-[#5e626b]">独立前端开发</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-black text-[#161719] pb-1 border-b-[3px] border-[#67e8f9]">
                <StickyNote size={13} className="text-[#5e626b]" />
                <span>模块 02 · 小纸条</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial-cn font-black text-[#161719]">
                不在彼此身边时，也能保持联系
              </h3>
              <p className="text-sm text-[#3a3d45] leading-relaxed">
                桌面装置通常留在家中，用户外出后仍可以在网页上给角色留下小纸条并收到回应。留言板以轻量、异步的交流方式承载远程陪伴，让角色拥有自己的生活节奏。
              </p>
            </div>
          </Reveal>

          {/* 03 角色日常故事 + 概念探索 PopBox Daily */}
          <div className="pt-8 border-t-2 border-dashed border-[#161719]/20 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-black text-[#161719] pb-1 border-b-[3px] border-[#c084fc]">
                  <Newspaper size={13} className="text-[#5e626b]" />
                  <span>模块 03 · 角色日常故事</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-editorial-cn font-black text-[#161719]">
                  让角色拥有自己的生活
                </h3>
                <p className="text-sm text-[#3a3d45] leading-relaxed">
                  如果角色只有固定的人格设定，却没有新的经历，那么它与用户的交流仍然容易停留在角色扮演。通过角色自己的日常故事，用户可以进一步了解角色，并获得新的交流话题。
                </p>
              </div>

              <div className="lg:col-span-6 p-5 rounded-2xl bg-[#ffe600]/25 border-2 border-[#161719] space-y-2">
                <div className="text-xs font-mono font-black text-[#161719]">
                  概念探索 · PopBox Daily 平行日报
                </div>
                <p className="text-sm text-[#161719]/90 leading-relaxed">
                  来自不同时代与世界观的角色可以在平行世界里相遇、串门、争论。角色的出游见闻、跨 IP 故事与今日记忆物，可以汇集成一份专属日报寄回给收藏者。
                </p>
              </div>
            </div>

            {/* Dark Editorial Spread: PopBox Daily Front & Back */}
            <Reveal className="relative p-4 sm:p-6 rounded-3xl bg-[#161719]/85 backdrop-blur-md text-white border-2 border-[#161719] shadow-[8px_8px_0px_#c084fc] overflow-hidden">
              <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#c084fc]/15 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-12 w-56 h-56 rounded-full bg-[#ffe600]/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-dashed border-white/20">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#ccff00] text-[#161719] text-[10px] font-bold rounded-sm">
                    概念玩法
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white">
                    PopBox Daily 正反面概念报纸
                  </span>
                </div>
                <span className="px-2.5 py-0.5 bg-white/10 border border-white/20 text-[10px] font-mono text-stone-200 rounded-sm">
                  AI 概念示意图
                </span>
              </div>

              <div className="relative z-10 max-w-2xl mx-auto grid grid-cols-2 gap-3 sm:gap-6 items-start">
                {/* Front Page */}
                <div className="space-y-2.5 p-2.5 sm:p-3.5 rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15">
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className="px-2 py-0.5 bg-[#ffe600] text-[#161719] font-bold rounded-sm">
                      正面
                    </span>
                  </div>
                  <div className="w-fit mx-auto rounded-lg overflow-hidden border border-white/25 bg-white/10">
                    <OptimizedImage
                      src={POPBOX_MEDIA.dailyFront}
                      alt="PopBox Daily 正面玩法概念图"
                      placeholderTone="dark"
                      sizes="(max-width: 640px) 46vw, 320px"
                      className="w-auto max-h-[240px] sm:max-h-[340px] object-contain mx-auto block"
                    />
                  </div>
                  <p className="text-[11px] text-stone-200 leading-relaxed">
                    正面示意：齐妃、杜尚与 Zsiga 闯入白色展厅围绕《泉》展开争论，以头版形式呈现跨 IP 出游事件。
                  </p>
                </div>

                {/* Back Page */}
                <div className="space-y-2.5 p-2.5 sm:p-3.5 rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15">
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className="px-2 py-0.5 bg-[#67e8f9] text-[#161719] font-bold rounded-sm">
                      反面
                    </span>
                  </div>
                  <div className="w-fit mx-auto rounded-lg overflow-hidden border border-white/25 bg-white/10">
                    <OptimizedImage
                      src={POPBOX_MEDIA.dailyBack}
                      alt="PopBox Daily 反面故事续页概念图"
                      placeholderTone="dark"
                      sizes="(max-width: 640px) 46vw, 320px"
                      className="w-auto max-h-[240px] sm:max-h-[340px] object-contain mx-auto block"
                    />
                  </div>
                  <p className="text-[11px] text-stone-200 leading-relaxed">
                    反面示意：记录对话续篇、今日记忆物与角色互评短评，探讨“玩具平行日常”的叙事呈现方式。
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            05 · 设计迭代 / Design Iteration
           ═════════════════════════════════════════════════════════════ */}
        <section id="iteration" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] space-y-10 scroll-mt-20">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#161719] text-[#ccff00] border-2 border-[#161719] shadow-[3px_3px_0px_#ccff00] text-xs font-mono font-black">
              05 · 设计迭代 / Design Iteration
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              从长期陪伴出发，探索能够即时感知的互动价值
            </h2>
          </div>

          {/* V1 -> 迭代依据 -> V2 Progression */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* V1 */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white border-2 border-dashed border-[#161719] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 bg-[#f8f6f0] border border-[#161719] text-xs font-mono font-black">
                  V1 · 生命舱
                </span>
                <p className="text-sm text-[#3a3d45] leading-relaxed">
                  让静态玩偶获得身份与日常陪伴能力。通过「刷脸入住」将玩偶与 AI 角色关联，尝试建立物理世界与角色世界之间的连接。
                </p>
              </div>
              <div className="pt-3 border-t border-dashed border-[#161719]/20 text-[11px] font-mono text-[#5e626b]">
                初始方案 · 长期陪伴起点
              </div>
            </div>

            {/* 迭代依据 */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#161719] text-white border-2 border-[#161719] shadow-[5px_5px_0px_#ffe600] space-y-3.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-[#ffe600] text-[#161719] text-xs font-mono font-black rounded-sm">
                <ArrowRight size={12} /> 迭代依据
              </div>
              <ul className="space-y-3 text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                <li>
                  <strong className="text-[#ffe600] block mb-0.5">物理反馈</strong>
                  评审指出，初始方案中用户主要在与发声设备交流，玩偶自身的物理反馈有限。
                </li>
                <li>
                  <strong className="text-[#67e8f9] block mb-0.5">即时价值</strong>
                  日常陪伴需要时间积累，首次体验难以直接感知长期价值。
                </li>
                <li>
                  <strong className="text-[#c084fc] block mb-0.5">原型发现</strong>
                  在前期多人群聊中，不同世界观的角色产生了有趣的观点冲突。
                </li>
              </ul>
            </div>

            {/* V2 */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#ffe600]/25 border-2 border-[#161719] shadow-[5px_5px_0px_#161719] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 bg-[#161719] text-[#ccff00] text-xs font-mono font-black rounded-sm">
                  V2 · 辩论舞台
                </span>
                <p className="text-sm text-[#161719] leading-relaxed">
                  团队将角色之间的观点碰撞发展成可立即参与的辩论体验，并引入实体投票按钮，增强用户的物理参与感。
                </p>
                <p className="text-xs sm:text-sm text-[#3a3d45] leading-relaxed">
                  当来自不同世界的角色面对同一个问题，它们会从各自的性格、经历与价值观出发给出不同观点。用户不仅可以听见喜爱的角色表达意见，也可以通过实体按键支持更有共鸣的发言。
                </p>
              </div>
              <div className="pt-3 border-t border-dashed border-[#161719]/25 text-[11px] font-mono text-[#161719] font-bold">
                最终实体原型 · 即时互动价值
              </div>
            </div>
          </Reveal>

          {/* Side-by-Side Equal-Height Media: Real Interaction Video & CoreS3 UI Flow */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {POPBOX_MEDIA.coreS3InteractionVideoUrl && (
              <div className="h-full p-4 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#161719] flex flex-col justify-between gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-[28px]">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold">
                    <Cpu size={14} /> 实体交互录像
                  </span>
                  <span className="px-2 py-0.5 bg-[#ccff00] border border-[#161719] text-[10px] font-mono font-bold">
                    实拍录像
                  </span>
                </div>
                <video
                  src={POPBOX_MEDIA.coreS3InteractionVideoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video rounded-xl border-2 border-[#161719] bg-black"
                />
                <p className="text-[11px] text-[#5e626b] leading-relaxed min-h-[34px]">
                  实拍物理舞台互动、M5Stack CoreS3 语音对话与实体按键爆灯联动过程。
                </p>
              </div>
            )}

            {hasFlowShot && (
              <div className="h-full p-4 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#161719] flex flex-col justify-between gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-[28px]">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold">
                    <GitBranch size={14} /> M5Stack CoreS3 实体端 UI 交互图
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFlowZoomed(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#f8f6f0] hover:bg-[#ffe600] border border-[#161719] text-[10px] font-bold transition-colors cursor-pointer"
                  >
                    <Maximize2 size={11} />
                    <span>查看大图</span>
                  </button>
                </div>
                <div
                  onClick={() => setIsFlowZoomed(true)}
                  className="w-full aspect-video rounded-xl overflow-hidden border-2 border-[#161719] bg-[#fff8e8] cursor-zoom-in group flex items-center justify-center p-2"
                >
                  <OptimizedImage
                    src={POPBOX_MEDIA.interactionFlowShot}
                    alt="M5Stack CoreS3 实体端 UI 交互图"
                    placeholderTone="warm"
                    sizes="(max-width: 1024px) 92vw, 520px"
                    className="w-full h-full object-contain block transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>
                <p className="text-[11px] text-[#5e626b] leading-relaxed min-h-[34px]">
                  展示 M5Stack CoreS3 屏幕上的角色激活、日常群聊与限时辩论 UI 界面流转，点击图片可放大查看细节。
                </p>
              </div>
            )}
          </Reveal>

          {/* 实体端交互流程：五步动态交互演示模块（完整保留动画、分支、状态与烟花效果） */}
          <Reveal className="overflow-visible">
          <aside
            onMouseEnter={() => setIsStepPaused(true)}
            onMouseLeave={() => setIsStepPaused(false)}
            className="p-4 sm:p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[6px_6px_0px_#161719] overflow-visible"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-5 border-b-2 border-dashed border-[#161719]/20">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#ffe600] border border-[#161719] text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#161719] animate-ping" />
                  <span>步骤演示</span>
                </div>
                <h3 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719]">
                  实体端交互流程
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#161719] text-[#ccff00] font-mono text-xs font-black tabular-nums shrink-0">
                {String(activeStep + 1).padStart(2, "0")} / 05
              </span>
            </div>

            <div className="flex flex-col lg:flex-row items-stretch gap-3.5 lg:gap-0 overflow-visible">
              {/* Step 01 */}
              {(() => {
                const item = INTERACTION_STEPS[0];
                const isActive = activeStep === 0;
                const isPassed = activeStep > 0;
                return (
                  <div className="lg:w-[19%] shrink-0 flex items-center">
                    <div
                      onClick={() => {
                        setActiveStep(0);
                        setIsStepPaused(true);
                      }}
                      onMouseEnter={() => {
                        setActiveStep(0);
                        setIsStepPaused(true);
                      }}
                      className={`w-full p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        isActive
                          ? `border-[#161719] ${item.cardTint} shadow-[4px_4px_0px_#161719] -translate-y-0.5`
                          : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className={`w-8 h-8 rounded-lg border-2 border-[#161719] flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive
                              ? `${item.accentBg} shadow-[2px_2px_0px_#161719] -rotate-3`
                              : isPassed
                              ? "bg-[#161719] text-[#ccff00]"
                              : "bg-white text-[#161719]"
                          }`}
                        >
                          <ScanFace size={15} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded bg-[#161719] text-white tabular-nums inline-block">
                            Step{Number(item.step)}
                          </span>
                          <div className="text-xs sm:text-[13px] font-editorial-cn font-black text-[#161719] truncate mt-0.5">
                            {item.title}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#44474f] leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-dashed border-[#161719]/15 flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#161719] font-bold transition-colors ${isActive ? "bg-[#ffe600]" : "bg-white"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full bg-[#16a34a] ${isActive ? "animate-pulse" : ""}`} />
                          P1 林黛玉
                        </span>
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#161719] font-bold transition-colors ${isActive ? "bg-[#c084fc]" : "bg-white"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full bg-[#0284c7] ${isActive ? "animate-pulse" : ""}`} />
                          P2 孙悟空
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Horizontal Connector 01 -> 02 */}
              <div className="hidden lg:flex w-6 shrink-0 items-center justify-center pointer-events-none" aria-hidden="true">
                <div className={`w-full h-[2px] relative transition-colors duration-300 ${activeStep >= 1 ? "bg-[#161719]" : "bg-[#161719]/20"}`}>
                  <span className={`absolute -right-0.5 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 rotate-45 transition-colors duration-300 ${activeStep >= 1 ? "border-[#161719]" : "border-[#161719]/20"}`} />
                </div>
              </div>

              {/* Step 02 (Branch Hub) */}
              {(() => {
                const item = INTERACTION_STEPS[1];
                const isActive = activeStep === 1;
                const isPassed = activeStep > 1;
                const effectiveBranch =
                  activeStep === 2
                    ? "chat"
                    : activeStep >= 3
                    ? "debate"
                    : flowBranch;
                return (
                  <div className="lg:w-[22%] shrink-0 flex items-center">
                    <div
                      onClick={() => {
                        setActiveStep(1);
                        setIsStepPaused(true);
                      }}
                      onMouseEnter={() => {
                        setActiveStep(1);
                        setIsStepPaused(true);
                      }}
                      className={`w-full p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        isActive
                          ? `border-[#161719] ${item.cardTint} shadow-[4px_4px_0px_#161719] -translate-y-0.5`
                          : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className={`w-8 h-8 rounded-lg border-2 border-[#161719] flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive
                              ? `${item.accentBg} shadow-[2px_2px_0px_#161719] -rotate-3`
                              : isPassed
                              ? "bg-[#161719] text-[#ccff00]"
                              : "bg-white text-[#161719]"
                          }`}
                        >
                          <GitBranch size={15} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded bg-[#161719] text-white tabular-nums inline-block">
                            Step{Number(item.step)}
                          </span>
                          <div className="text-xs sm:text-[13px] font-editorial-cn font-black text-[#161719] truncate mt-0.5">
                            {item.title}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#44474f] leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-dashed border-[#161719]/15 flex flex-wrap items-center gap-1.5 text-[10px]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFlowBranch("chat");
                            setActiveStep(2);
                            setIsStepPaused(true);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[#161719] font-bold transition-all cursor-pointer ${
                            effectiveBranch === "chat"
                              ? "bg-[#67e8f9] text-[#161719] shadow-[2px_2px_0px_#161719]"
                              : "bg-white text-[#5e626b] hover:text-[#161719]"
                          }`}
                        >
                          <MessageCircle size={10} />
                          <span>日常群聊</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFlowBranch("debate");
                            setActiveStep(3);
                            setIsStepPaused(true);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[#161719] font-bold transition-all cursor-pointer ${
                            effectiveBranch === "debate"
                              ? "bg-[#ffe600] text-[#161719] shadow-[2px_2px_0px_#161719]"
                              : "bg-white text-[#5e626b] hover:text-[#161719]"
                          }`}
                        >
                          <Zap size={10} />
                          <span>限时辩论</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Horizontal Fork Split Connector */}
              <div className="hidden lg:flex w-8 shrink-0 items-center pointer-events-none" aria-hidden="true">
                <div className={`w-3 h-[2px] transition-colors duration-300 ${activeStep >= 2 ? "bg-[#161719]" : "bg-[#161719]/20"}`} />
                <div className="flex-1 h-[54%] flex flex-col">
                  <div
                    className={`flex-1 border-l-2 border-t-2 rounded-tl-lg transition-colors duration-300 ${
                      activeStep === 2 ? "border-[#161719]" : "border-[#161719]/20"
                    }`}
                  />
                  <div
                    className={`flex-1 border-l-2 border-b-2 rounded-bl-lg transition-colors duration-300 ${
                      activeStep >= 3 ? "border-[#161719]" : "border-[#161719]/20"
                    }`}
                  />
                </div>
              </div>

              {/* Right Side: Two Unboxed Parallel Horizontal Mode Lanes */}
              <div className="flex-1 min-w-0 flex flex-col gap-5 overflow-visible">
                {/* Lane A: 群聊互动模式 */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#67e8f9] border border-[#161719] text-[10px] font-bold text-[#161719] shrink-0">
                      <MessageCircle size={10} />
                      <span>日常群聊模式</span>
                    </span>
                    <div className="flex-1 border-t border-dashed border-[#161719]/20" />
                    <span className="text-[10px] font-mono text-[#5e626b] shrink-0">自由对话</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-0">
                    {/* Step 03 */}
                    {(() => {
                      const item = INTERACTION_STEPS[2];
                      const isActive = activeStep === 2;
                      return (
                        <div
                          onClick={() => {
                            setFlowBranch("chat");
                            setActiveStep(2);
                            setIsStepPaused(true);
                          }}
                          onMouseEnter={() => {
                            setFlowBranch("chat");
                            setActiveStep(2);
                            setIsStepPaused(true);
                          }}
                          className={`flex-1 min-w-0 p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                            isActive
                              ? `border-[#161719] ${item.cardTint} shadow-[4px_4px_0px_#161719] -translate-y-0.5`
                              : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <div
                                className={`w-7 h-7 rounded-lg border-2 border-[#161719] flex items-center justify-center shrink-0 transition-all duration-300 ${
                                  isActive
                                    ? `${item.accentBg} shadow-[2px_2px_0px_#161719] -rotate-3`
                                    : "bg-white text-[#161719]"
                                }`}
                              >
                                <Mic size={14} />
                              </div>
                              <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded bg-[#161719] text-white tabular-nums shrink-0">
                                Step{Number(item.step)}
                              </span>
                              <span className="text-xs sm:text-[13px] font-editorial-cn font-black text-[#161719] truncate">
                                {item.title}
                              </span>
                            </div>

                            <p className="text-[11px] text-[#44474f] leading-relaxed">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-2.5 pt-2 border-t border-dashed border-[#161719]/15 flex items-center justify-between gap-2">
                            <div className="flex items-end gap-1 h-4 px-1.5 py-0.5 rounded bg-[#161719]">
                              {[0.5, 0.9, 0.65, 1, 0.45].map((h, barIdx) => (
                                <span
                                  key={barIdx}
                                  className="w-1 rounded-full bg-[#c084fc] origin-bottom"
                                  style={{
                                    height: `${Math.round(h * 11)}px`,
                                    animation: isActive
                                      ? `popbox-eq 0.75s ease-in-out ${barIdx * 0.12}s infinite`
                                      : "none",
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-[10px] text-[#5e626b]">
                              语音输入 → 性格化回应
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Arrow 03 -> Simulated Chat Scenario */}
                    <div className="hidden sm:flex w-6 shrink-0 items-center justify-center pointer-events-none" aria-hidden="true">
                      <div className={`w-full h-[2px] relative transition-colors duration-300 ${activeStep === 2 ? "bg-[#161719]" : "bg-[#161719]/20"}`}>
                        <span className={`absolute -right-0.5 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 rotate-45 transition-colors duration-300 ${activeStep === 2 ? "border-[#161719]" : "border-[#161719]/20"}`} />
                      </div>
                    </div>

                    {/* Simulated Casual Banter Card */}
                    <div
                      onClick={() => {
                        setFlowBranch("chat");
                        setActiveStep(2);
                        setIsStepPaused(true);
                      }}
                      onMouseEnter={() => {
                        setFlowBranch("chat");
                        setActiveStep(2);
                        setIsStepPaused(true);
                      }}
                      className={`flex-1 min-w-0 p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                        activeStep === 2
                          ? "border-[#161719] bg-[#67e8f9]/15 shadow-[4px_4px_0px_#161719] -translate-y-0.5"
                          : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-[#161719] text-[#161719] shrink-0 whitespace-nowrap">
                          示例
                        </span>
                        <span className="text-[11px] font-medium text-[#3a3d45] leading-snug">
                          你：“好困，还点夜宵吗…”
                        </span>
                      </div>

                      <div className="space-y-1.5 text-[11px] leading-snug">
                        <div className="px-2 py-1.5 rounded-lg bg-[#ffe600]/35 border border-[#161719]/35 text-[#161719]">
                          <span className="font-bold mr-1">林黛玉：</span>
                          <span>“这会子吃可不积食？不如早些歇着，省得明早又叹气。”</span>
                        </div>
                        <div className="px-2 py-1.5 rounded-lg bg-[#67e8f9]/30 border border-[#161719]/35 text-[#161719]">
                          <span className="font-bold mr-1">孙悟空：</span>
                          <span>“管他呢！先整口热的垫垫肚子，天塌下来明天再扛！”</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lane B: 限时辩论模式 */}
                <div className="space-y-2 overflow-visible">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#ffe600] border border-[#161719] text-[10px] font-bold text-[#161719] shrink-0">
                      <Zap size={10} />
                      <span>限时辩论模式</span>
                    </span>
                    <div className="flex-1 border-t border-dashed border-[#161719]/20" />
                    <span className="text-[10px] font-mono text-[#5e626b] shrink-0">投票与视角</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-0 overflow-visible">
                    {/* Step 04 */}
                    {(() => {
                      const item = INTERACTION_STEPS[3];
                      const isActive = activeStep === 3;
                      const isPassed = activeStep > 3;
                      return (
                        <div
                          onClick={() => {
                            setFlowBranch("debate");
                            setActiveStep(3);
                            setIsStepPaused(true);
                          }}
                          onMouseEnter={() => {
                            setFlowBranch("debate");
                            setActiveStep(3);
                            setIsStepPaused(true);
                          }}
                          className={`flex-1 min-w-0 p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                            isActive
                              ? `border-[#161719] ${item.cardTint} shadow-[4px_4px_0px_#161719] -translate-y-0.5`
                              : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <div
                                className={`w-7 h-7 rounded-lg border-2 border-[#161719] flex items-center justify-center shrink-0 transition-all duration-300 ${
                                  isActive
                                    ? `${item.accentBg} shadow-[2px_2px_0px_#161719] -rotate-3`
                                    : isPassed
                                    ? "bg-[#161719] text-[#ccff00]"
                                    : "bg-white text-[#161719]"
                                }`}
                              >
                                <Zap size={14} />
                              </div>
                              <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded bg-[#161719] text-white tabular-nums shrink-0">
                                Step{Number(item.step)}
                              </span>
                              <span className="text-xs sm:text-[13px] font-editorial-cn font-black text-[#161719] truncate">
                                {item.title}
                              </span>
                            </div>

                            <p className="text-[11px] text-[#44474f] leading-relaxed">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-2.5 pt-2 border-t border-dashed border-[#161719]/15 space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-bold text-[#161719]">
                              <span>P1 林黛玉支持率</span>
                              <span>P2 孙悟空支持率</span>
                            </div>
                            <div className="h-2.5 w-full rounded-full border border-[#161719] bg-white overflow-hidden flex">
                              <div
                                className="h-full bg-[#ffe600] transition-all duration-700 ease-out"
                                style={{ width: isActive ? "62%" : "50%" }}
                              />
                              <div
                                className="h-full bg-[#67e8f9] transition-all duration-700 ease-out"
                                style={{ width: isActive ? "38%" : "50%" }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Arrow 04 -> 05 */}
                    <div className="hidden sm:flex w-6 shrink-0 items-center justify-center pointer-events-none" aria-hidden="true">
                      <div className={`w-full h-[2px] relative transition-colors duration-300 ${activeStep >= 4 ? "bg-[#161719]" : "bg-[#161719]/20"}`}>
                        <span className={`absolute -right-0.5 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 rotate-45 transition-colors duration-300 ${activeStep >= 4 ? "border-[#161719]" : "border-[#161719]/20"}`} />
                      </div>
                    </div>

                    {/* Step 05 (Overflowing Multi-Burst Fireworks when Active) */}
                    {(() => {
                      const item = INTERACTION_STEPS[4];
                      const isActive = activeStep === 4;
                      return (
                        <div
                          onClick={() => {
                            setFlowBranch("debate");
                            setActiveStep(4);
                            setIsStepPaused(true);
                          }}
                          onMouseEnter={() => {
                            setFlowBranch("debate");
                            setActiveStep(4);
                            setIsStepPaused(true);
                          }}
                          className={`relative overflow-visible flex-1 min-w-0 p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                            isActive
                              ? `border-[#161719] ${item.cardTint} shadow-[4px_4px_0px_#161719] -translate-y-0.5`
                              : "border-[#161719]/15 bg-[#f8f6f0]/65 hover:border-[#161719]/50"
                          }`}
                        >
                          {isActive && (
                            <div className="absolute inset-0 pointer-events-none overflow-visible z-30" aria-hidden="true">
                              {STEP5_FIREWORKS.map((fw) => (
                                <div key={fw.id} className={`absolute ${fw.positionClass} w-0 h-0`}>
                                  <span
                                    className={`popbox-firework-core absolute w-9 h-9 rounded-full border-2 ${fw.ringColor}`}
                                    style={{
                                      animation: `popbox-firework-core 1.55s ease-out ${fw.delayOffset}s infinite`,
                                    }}
                                  />
                                  {fw.rays.map((ray, rayIdx) => (
                                    <span
                                      key={`ray-${rayIdx}`}
                                      className={`popbox-firework-spark absolute h-[2.5px] rounded-full ${ray.len} ${ray.color}`}
                                      style={{
                                        ["--tx" as string]: ray.tx,
                                        ["--ty" as string]: ray.ty,
                                        ["--rot" as string]: ray.rot,
                                        animation: `popbox-firework-spark 1.55s cubic-bezier(0.16, 1, 0.3, 1) ${fw.delayOffset}s infinite`,
                                      }}
                                    />
                                  ))}
                                  {fw.stars.map((star, starIdx) => (
                                    <span
                                      key={`star-${starIdx}`}
                                      className={`popbox-firework-star absolute text-[11px] font-black leading-none select-none ${star.color}`}
                                      style={{
                                        ["--tx" as string]: star.tx,
                                        ["--ty" as string]: star.ty,
                                        animation: `popbox-firework-star 1.55s ease-out ${fw.delayOffset + 0.08}s infinite`,
                                      }}
                                    >
                                      ✦
                                    </span>
                                  ))}
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-1.5">
                              <div
                                className={`w-7 h-7 rounded-lg border-2 border-[#161719] flex items-center justify-center shrink-0 transition-all duration-300 ${
                                  isActive
                                    ? `${item.accentBg} shadow-[2px_2px_0px_#161719] -rotate-3`
                                    : "bg-white text-[#161719]"
                                }`}
                              >
                                <Trophy size={14} />
                              </div>
                              <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded bg-[#161719] text-white tabular-nums shrink-0">
                                Step{Number(item.step)}
                              </span>
                              <span className="text-xs sm:text-[13px] font-editorial-cn font-black text-[#161719] truncate">
                                {item.title}
                              </span>
                            </div>

                            <p className="text-[11px] text-[#44474f] leading-relaxed">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </aside>
          </Reveal>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            06 · 技术实现 / Implementation + 个人贡献 / My Role
           ═════════════════════════════════════════════════════════════ */}
        <section id="implementation" className="mb-16 sm:mb-20 pt-10 border-t-2 border-[#161719] space-y-12 scroll-mt-20">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#67e8f9] border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              06 · 技术实现 / Implementation
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              通过角色识别、人格设定与记忆机制实现 AI 互动
            </h2>
            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed">
              系统以角色 ID 为索引，组织角色档案、对话历史与照片记忆，为不同交互场景提供相应的角色上下文。
            </p>
          </div>

          {/* Two Core Technical Explanations */}
          <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#161719] space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#ffe600] border-2 border-[#161719] flex items-center justify-center shrink-0">
                  <ScanFace size={16} />
                </span>
                <h3 className="text-lg font-editorial-cn font-black text-[#161719]">
                  角色识别与人格激活
                </h3>
              </div>
              <p className="text-sm text-[#44474f] leading-relaxed">
                使用 Qwen VL 识别玩偶并匹配本地角色库；未命中时通过联网搜索补全角色背景、性格和世界观，构建角色档案。单角色语音互动通过 M5Stack CoreS3 与后端 API 完成。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#67e8f9] space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#67e8f9] border-2 border-[#161719] flex items-center justify-center shrink-0">
                  <Database size={16} />
                </span>
                <h3 className="text-lg font-editorial-cn font-black text-[#161719]">
                  角色记忆与回应生成
                </h3>
              </div>
              <p className="text-sm text-[#44474f] leading-relaxed">
                对话历史与照片记忆按角色分别保存。照片经多模态模型提取客观描述、角色感想与感受标签；单角色对话时将角色档案、近期对话和近期照片记忆共同注入模型上下文。
              </p>
            </div>
          </Reveal>

          {/* Concise System Mechanism Diagram */}
          <Reveal className="rounded-3xl border-2 border-[#161719] bg-[#161719] text-white p-5 sm:p-7 shadow-[8px_8px_0px_#ffe600] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-white/20">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#ccff00] text-[#161719] text-[10px] font-mono font-black rounded-sm">
                  系统机制图
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  基于角色 ID 索引的多路径上下文注入机制
                </span>
              </div>
              <span className="text-[11px] font-mono text-stone-300">
                Character-Indexed Context
              </span>
            </div>

            {/* Two Data Paths */}
            <div className="space-y-3">
              {/* Path 1 */}
              <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] font-mono font-bold text-[#ffe600] shrink-0">
                  路径 01｜识别建档
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
                  <span className="px-2.5 py-1 rounded bg-white/10 border border-white/20">
                    玩偶图像
                  </span>
                  <ArrowRight size={14} className="text-[#ffe600]" />
                  <span className="px-2.5 py-1 rounded bg-[#ffe600] text-[#161719]">
                    Qwen VL
                  </span>
                  <ArrowRight size={14} className="text-[#ffe600]" />
                  <span className="px-2.5 py-1 rounded bg-white/10 border border-white/20">
                    角色库匹配 / 档案构建
                  </span>
                </div>
              </div>

              {/* Path 2 */}
              <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] font-mono font-bold text-[#67e8f9] shrink-0">
                  路径 02｜照片记忆
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
                  <span className="px-2.5 py-1 rounded bg-white/10 border border-white/20">
                    用户照片
                  </span>
                  <ArrowRight size={14} className="text-[#67e8f9]" />
                  <span className="px-2.5 py-1 rounded bg-[#67e8f9] text-[#161719]">
                    多模态理解
                  </span>
                  <ArrowRight size={14} className="text-[#67e8f9]" />
                  <span className="px-2.5 py-1 rounded bg-white/10 border border-white/20">
                    角色专属照片记忆
                  </span>
                </div>
              </div>
            </div>

            {/* Context Usage Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-dashed border-white/20">
              <div className="p-4 rounded-xl bg-[#ccff00]/10 border border-[#ccff00]/40 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#ccff00]">
                  <Layers size={13} /> 单角色对话上下文
                </div>
                <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
                  角色档案、最近 10 轮对话、最近 5 条照片记忆共同进入单角色对话上下文。
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#c084fc]/10 border border-[#c084fc]/40 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#c084fc]">
                  <Globe size={13} /> 辩论模式独立上下文
                </div>
                <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
                  辩论模式独立使用角色档案及当前辩论历史，不连接照片记忆。
                </p>
              </div>
            </div>
          </Reveal>

          {/* 个人贡献 / My Role (No collaboration prompt box) */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                个人贡献 / My Role
              </h3>
              <span className="text-xs font-mono text-[#5e626b]">
                Design · Frontend · Hardware Voice
              </span>
            </div>

            <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#161719] space-y-2.5">
                <div className="text-xs font-mono font-black px-2 py-0.5 bg-[#ffe600] border border-[#161719] inline-block">
                  Product & Interaction｜产品与交互设计
                </div>
                <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pt-1">
                  参与产品定位、功能取舍与整体交互流程设计；提出照片墙、小纸条和跨 IP 故事构想，梳理实体装置与网页端的体验衔接。
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#161719] space-y-2.5">
                <div className="text-xs font-mono font-black px-2 py-0.5 bg-[#67e8f9] border border-[#161719] inline-block">
                  Web Development｜网页交互原型
                </div>
                <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pt-1">
                  独立完成 Web 前端开发，实现角色照片墙、小纸条及预设小故事页面，并参与界面优化。
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#161719] space-y-2.5">
                <div className="text-xs font-mono font-black px-2 py-0.5 bg-[#c084fc] border border-[#161719] inline-block">
                  Hardware & Voice AI｜硬件语音交互
                </div>
                <p className="text-xs sm:text-sm text-[#44474f] leading-relaxed pt-1">
                  使用 PlatformIO 与 VS Code，在 M5Stack CoreS3 上完成单角色语音对话的基础 API 接入与联调。
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            07 · 产品反思 / Reflection (Restrained Editorial Typography)
           ═════════════════════════════════════════════════════════════ */}
        <section id="reflection" className="pt-10 border-t-2 border-[#161719] space-y-10 scroll-mt-20">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white border-2 border-[#161719] shadow-[3px_3px_0px_#161719] text-xs font-mono font-black">
              07 · 产品反思 / Reflection
            </span>
            <h2 className="text-2xl sm:text-4xl font-editorial-cn font-black text-[#161719] leading-tight">
              如何避免 PopBox 成为另一个落灰的收藏品？
            </h2>
            <p className="text-sm sm:text-base text-[#3a3d45] leading-relaxed">
              PopBox 希望延长潮玩的互动体验，而真正决定产品价值的，是新鲜感过去后用户是否仍然愿意与角色相处。
            </p>
          </div>

          {/* Three Open Product Validation Questions (Clean Editorial Ledger, No Fake Charts) */}
          <Reveal className="grid grid-cols-1 md:grid-cols-3 border-y-2 border-dashed border-[#161719]/20 divide-y md:divide-y-0 md:divide-x divide-dashed divide-[#161719]/20">
            <article className="py-6 md:px-6 first:md:pl-0 space-y-2.5">
              <div className="font-mono text-xs font-black text-[#161719] flex items-center gap-2">
                <span className="px-1.5 py-0.5 bg-[#ffe600] border border-[#161719]">01</span>
                <span>目标用户</span>
              </div>
              <p className="text-sm text-[#3a3d45] leading-relaxed">
                盲盒收藏者与携带玩偶出游的用户存在不同的消费与互动动机。下一步需要比较两类人群的需求，确定谁更愿意为角色陪伴付费。
              </p>
            </article>

            <article className="py-6 md:px-6 space-y-2.5">
              <div className="font-mono text-xs font-black text-[#161719] flex items-center gap-2">
                <span className="px-1.5 py-0.5 bg-[#67e8f9] border border-[#161719]">02</span>
                <span>持续价值</span>
              </div>
              <p className="text-sm text-[#3a3d45] leading-relaxed">
                通过居家原型测试观察周留存、有效互动天数、主动上传照片与分享行为，了解用户持续使用或停止使用的原因。
              </p>
            </article>

            <article className="py-6 md:px-6 last:md:pr-0 space-y-2.5">
              <div className="font-mono text-xs font-black text-[#161719] flex items-center gap-2">
                <span className="px-1.5 py-0.5 bg-[#c084fc] border border-[#161719]">03</span>
                <span>商业价值</span>
              </div>
              <p className="text-sm text-[#3a3d45] leading-relaxed">
                在真实体验后结合明确的硬件配置与价格验证购买意愿，并评估不同使用频率下的积分与订阅方案。
              </p>
            </article>
          </Reveal>

          {/* 后续设计方向 / What's Next */}
          <div className="pt-2 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-dashed border-[#161719]/20">
              <h3 className="text-lg sm:text-xl font-editorial-cn font-black text-[#161719]">
                后续设计方向 / What's Next
              </h3>
              <span className="text-[11px] font-mono text-[#5e626b]">
                Embodied · Modular · Long-Term Memory
              </span>
            </div>

            <Reveal className="space-y-4">
              {[
                {
                  num: "01",
                  title: "从语音对话到具身交互",
                  badgeBg: "bg-[#ffe600]",
                  body: "当前原型主要通过语音与实体按键实现互动，用户仍容易感受到自己是在与发声设备交流。未来将探索触摸感知、轻微转向和非语言反馈，使角色能够回应用户的自然动作，在不依赖主动对话的情况下提供陪伴体验。",
                },
                {
                  num: "02",
                  title: "从固定舞台到模块化收藏装置",
                  badgeBg: "bg-[#67e8f9]",
                  body: "将双角色舞台拆分为轻量、可独立使用的智能底座，并提供开放式 DIY 造景组件，保留用户自主布置收藏空间的乐趣。多个底座通过物理拼接建立多角色互动场景，让用户能够从单角色陪伴逐步扩展至角色群聊与辩论体验，降低初次购买与后续扩展的门槛。",
                },
                {
                  num: "03",
                  title: "从近期记忆到长期关系积累",
                  badgeBg: "bg-[#c084fc]",
                  body: "建立分层记忆机制，分别管理角色档案、用户关系、共同生活经历与角色自身故事。借鉴 Generative Agents 和 Mem0 的记忆检索机制，根据相关性、重要性、时间及参与角色召回历史信息，并支持跨场景记忆共享、用户记忆修正与多角色共同经历记录，使角色能够在长期互动中维持人格与关系的连续性。",
                },
              ].map((dir) => (
                <div
                  key={dir.num}
                  className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-[#161719] shadow-[5px_5px_0px_#161719] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
                >
                  <div className="md:col-span-4 flex items-center gap-2.5">
                    <span className={`px-2 py-0.5 ${dir.badgeBg} border border-[#161719] font-mono text-xs font-black text-[#161719] shrink-0`}>
                      {dir.num}
                    </span>
                    <h4 className="text-base sm:text-lg font-editorial-cn font-black text-[#161719] leading-snug">
                      {dir.title}
                    </h4>
                  </div>
                  <p className="md:col-span-8 text-sm text-[#3a3d45] leading-relaxed">
                    {dir.body}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          POPBOX FOOTER
         ═════════════════════════════════════════════════════════════ */}
      <footer className="w-full mt-auto bg-[#ffe600] border-t-[6px] border-[#161719] relative z-10 overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-14 px-5 sm:px-8 lg:px-12">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(#161719 2.5px, transparent 2.5px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-block px-5 py-1.5 bg-[#161719] text-[#ffe600] font-bold tracking-widest rounded-full border-[3px] border-[#161719] shadow-[4px_4px_0px_#ffffff] mb-7 -rotate-2 text-xs sm:text-sm">
            PopBox · 玩具的平行宇宙
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-editorial-cn font-black tracking-tight text-[#161719] leading-[1.15] mb-10">
            故事到这里，还没完。
          </h2>

          <div className="mb-12">
            <Link
              to="/#work-popbox"
              className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full bg-[#161719] text-white hover:bg-white hover:text-[#161719] font-black text-base sm:text-lg border-[3px] border-[#161719] shadow-[6px_6px_0px_#06b6d4] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#06b6d4] transition-all active:scale-95"
            >
              <span>← 返回作品列表</span>
            </Link>
          </div>

          <div className="w-full pt-6 border-t-2 border-[#161719]/25 text-center text-xs font-mono font-bold tracking-wider text-[#161719]">
            POPBOX · 2026
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for CoreS3 UI Interaction Diagram */}
      {isFlowZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#161719]/90 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="M5Stack CoreS3 实体端 UI 交互图大图预览"
          onClick={() => setIsFlowZoomed(false)}
        >
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 bg-[#67e8f9] text-[#161719] border border-[#161719] text-[10px] font-bold rounded-sm">
                CoreS3 屏幕 UI
              </span>
              <span className="text-sm sm:text-base font-bold">M5Stack CoreS3 实体端 UI 交互图</span>
            </div>
            <button
              type="button"
              onClick={() => setIsFlowZoomed(false)}
              aria-label="关闭大图预览"
              className="w-10 h-10 rounded-full bg-white text-[#161719] border-2 border-[#161719] shadow-[3px_3px_0px_#ffe600] hover:bg-[#ffe600] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto flex-1 min-h-0 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-full max-w-full rounded-2xl overflow-hidden border-[3px] border-[#161719] bg-[#fff8e8] shadow-[10px_10px_0px_#ffe600]">
              <OptimizedImage
                src={POPBOX_MEDIA.interactionFlowShot}
                alt="M5Stack CoreS3 实体端 UI 交互图"
                priority
                disableLoadFade
                placeholderTone="warm"
                sizes="(max-width: 1024px) 95vw, 1100px"
                className="max-h-[80vh] w-auto object-contain block"
              />
            </div>
          </div>

          <div className="h-2" />
        </div>
      )}
    </div>
  );
}
