import { type KeyboardEvent, useState } from "react";
import { Bot, User, UserCheck } from "lucide-react";

interface JourneyNode {
  index: string;
  title: string;
  capabilities: string[];
  summary: string;
  userActivity: string;
  agentHelp: string;
  userParticipation: string;
}

const JOURNEY_NODES: JourneyNode[] = [
  {
    index: "01",
    title: "上午学习",
    capabilities: ["信息捕捉", "语义理解与关联组织"],
    summary:
      "用户浏览并收藏学习资料，Agent 协助记录内容及其所属项目，为后续检索和复用建立关联。",
    userActivity: "在手机上阅读课程资料与行业文章，遇到有价值的内容希望暂存备用。",
    agentHelp:
      "在用户随手捕捉内容时识别其所属课程或项目主题，建立与既有资料的语义关联。",
    userParticipation: "无需切换应用新建文件夹，按需记录即可供后续查找与复用。",
  },
  {
    index: "02",
    title: "处理日常事务",
    capabilities: ["信息捕捉"],
    summary:
      "用户从聊天中接收新的待办，Agent 提取任务要素，用户确认后纳入日程。",
    userActivity: "在聊天对话中收到朋友或同学发来的临时事务安排。",
    agentHelp:
      "从对话上下文中提取任务事项、时间与地点要素，生成轻量待确认建议卡片。",
    userParticipation: "检查识别结果并微调细节，确认后纳入后续日程管理。",
  },
  {
    index: "03",
    title: "准备打印简历",
    capabilities: ["行动辅助", "情境化唤回"],
    summary:
      "结合次日面试安排，Agent 发现打印需求，协助查找简历并准备发送内容。",
    userActivity: "临近求职面试，需要提前确认最新简历版本并联系打印店。",
    agentHelp:
      "结合次日面试安排识别打印需求，请求授权后查找最新简历文件并拟好发送给打印店的消息。",
    userParticipation: "明确授权范围，在准备就绪后核对文件与文案并完成最终发送。",
  },
  {
    index: "04",
    title: "准备课程汇报",
    capabilities: ["情境化唤回", "信息呈现与检索"],
    summary:
      "收到此前等待的访谈材料后，Agent 根据任务依赖关系，唤回相关事项及处理资料。",
    userActivity: "此前因等待同学发来访谈记录而被搁置的课程汇报，现具备继续推进的条件。",
    agentHelp:
      "监测到外部依赖条件满足后唤回任务，并将群聊源文件、任务要求与整理建议一并聚合呈现。",
    userParticipation: "直接沿着恢复后的完整上下文继续推进分析与汇报准备。",
  },
  {
    index: "05",
    title: "准备面试",
    capabilities: ["情境化唤回"],
    summary:
      "用户专注于当前任务，Agent 根据事项紧迫性与用户偏好，调整其他提醒的时机。",
    userActivity: "沉浸式准备次日面试内容，不希望被非紧急消息频繁打断注意力。",
    agentHelp:
      "识别当前专注状态与事项紧迫性差异，对无需立即处理的事务降级或延后触达。",
    userParticipation: "在预设边界内保持专注，重要截止前再通过更高强度提示接收通知。",
  },
  {
    index: "06",
    title: "收尾与安排",
    capabilities: ["信息呈现与检索", "语义理解与关联组织"],
    summary:
      "用户查看当日任务进度，了解未完成事项对后续安排的影响，选择采纳 Agent 的调整建议。",
    userActivity: "结束白天学习与面试准备后，查看当天任务完成情况并规划明日安排。",
    agentHelp:
      "在智能日程中标出跨天任务关联及衍生影响，汇总待调整日程供集中审阅。",
    userParticipation: "预览每项日程变更，逐项勾选并统一应用，保留日程最终决定权。",
  },
  {
    index: "07",
    title: "晚间回顾",
    capabilities: ["信息呈现与检索", "语义理解与关联组织"],
    summary:
      "用户通过记忆回溯查找相关事项、资料与处理记录，理解一天中不同任务之间的联系。",
    userActivity: "晚间回顾一天所做的访谈整理、资料收集与项目推进，准备后续复盘。",
    agentHelp:
      "通过关联气泡网络组织相关人物、任务与资料线索，支持按关键词和脉络追溯。",
    userParticipation: "按需展开不同节点详情，自主理解事项发展过程与经验联系。",
  },
];

export function MeseeInteractiveJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const selectNode = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(JOURNEY_NODES.length - 1, nextIdx));
    if (clamped !== activeIndex) {
      setDirection(clamped > activeIndex ? "forward" : "backward");
      setActiveIndex(clamped);
    }
  };

  const current = JOURNEY_NODES[activeIndex];
  const progressPercent = ((activeIndex + 1) / JOURNEY_NODES.length) * 100;

  const handleStepKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectNode((idx + 1) % JOURNEY_NODES.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectNode((idx - 1 + JOURNEY_NODES.length) % JOURNEY_NODES.length);
    }
  };

  return (
    <div className="rounded-[26px] bg-white border border-[#292B35]/[0.08] p-4 sm:p-6 shadow-[0_16px_42px_-26px_rgba(41,43,53,0.14)] space-y-5">
      {/* Progress Hairline + Ordered 7-node timeline selector */}
      <div className="space-y-3">
        <div className="h-1 w-full rounded-full bg-[#EEF2FA] overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4D77E8] to-[#6E56CF] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div
          role="tablist"
          aria-label="典型一日用户旅程七个情境节点"
          className="flex lg:grid lg:grid-cols-7 gap-2 overflow-x-auto pb-1.5 lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {JOURNEY_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={node.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`journey-panel-${node.index}`}
                id={`journey-tab-${node.index}`}
                onClick={() => selectNode(idx)}
                onKeyDown={(e) => handleStepKeyDown(e, idx)}
                className={`min-w-[116px] lg:min-w-0 text-left rounded-2xl px-3 py-2.5 border transition-all duration-200 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D77E8] ${
                  isActive
                    ? "bg-gradient-to-br from-[#4D77E8] to-[#6E56CF] border-transparent text-white shadow-[0_10px_24px_-12px_rgba(77,119,232,0.65)]"
                    : "bg-[#F7F9FE] border-[#4D77E8]/12 text-[#4B4F5C] hover:border-[#4D77E8]/35 hover:bg-[#EEF4FF]/70"
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className={isActive ? "text-white/85 font-semibold" : "text-[#4D77E8] font-semibold"}>
                    {node.index}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-white" : "bg-[#4D77E8]/35"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-semibold leading-snug whitespace-nowrap">
                  {node.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Node Detail Panel with Directional Motion */}
      <div
        key={current.index}
        id={`journey-panel-${current.index}`}
        role="tabpanel"
        aria-labelledby={`journey-tab-${current.index}`}
        className={`rounded-2xl bg-[#F8FAFF] border border-[#4D77E8]/14 p-5 sm:p-6 space-y-5 ${
          direction === "forward" ? "mesee-journey-forward" : "mesee-journey-backward"
        }`}
      >
        {/* Node Header + Involved Product Capabilities */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#292B35]/[0.08]">
          <div className="flex items-baseline gap-2.5">
            <span className="text-lg sm:text-xl font-mono font-bold text-[#4D77E8]">
              {current.index}
            </span>
            <h3 className="text-lg sm:text-xl font-editorial-cn font-bold text-[#292B35]">
              {current.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6E56CF] font-medium">
            <span className="text-[#737786] font-normal">涉及能力：</span>
            {current.capabilities.map((cap, capIdx) => (
              <span key={cap} className="inline-flex items-center gap-2">
                <span>{cap}</span>
                {capIdx < current.capabilities.length - 1 && (
                  <span className="text-[#292B35]/20" aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-[#292B35] font-medium leading-relaxed">
          {current.summary}
        </p>

        {/* Three Distinct Cards with Visual Roles & Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 items-stretch">
          {/* 1. 用户活动 (Neutral Context Card) */}
          <div className="rounded-2xl bg-white border border-[#292B35]/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#F2F4F8] text-[#4B4F5C] flex items-center justify-center shrink-0">
                <User size={15} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-[#292B35]">
                用户活动
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
              {current.userActivity}
            </p>
          </div>

          {/* 2. Agent 提供的帮助 (Signature Blue Elevated Card) */}
          <div className="rounded-2xl bg-gradient-to-br from-[#EEF4FF] via-[#F5F8FF] to-white border border-[#4D77E8]/30 p-4 shadow-[0_10px_24px_-18px_rgba(77,119,232,0.38)] space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#4D77E8] text-white flex items-center justify-center shrink-0">
                <Bot size={15} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-[#2345A3]">
                Agent 提供的帮助
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#292B35] leading-relaxed">
              {current.agentHelp}
            </p>
          </div>

          {/* 3. 用户参与方式 (Lavender Control-Boundary Card) */}
          <div className="rounded-2xl bg-gradient-to-br from-[#F4F1FF] via-[#FAF9FF] to-white border border-[#8B79DA]/28 p-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#6E56CF]/15 text-[#6E56CF] flex items-center justify-center shrink-0">
                <UserCheck size={15} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-[#4C39A6]">
                用户参与方式
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#4B4F5C] leading-relaxed">
              {current.userParticipation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
