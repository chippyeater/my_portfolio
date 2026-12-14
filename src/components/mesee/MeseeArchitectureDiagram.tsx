import { ArrowDown, ArrowUp, CornerDownRight, User } from "lucide-react";

export function MeseeArchitectureDiagram() {
  return (
    <div
      className="rounded-[26px] bg-white border border-[#4D77E8]/15 p-5 sm:p-7 shadow-[0_18px_46px_-26px_rgba(77,119,232,0.2)] space-y-6"
      role="region"
      aria-label="Mesee 产品机制图：从信息理解与组织到任务推进的两层五项能力及持续反馈循环"
    >
      {/* Top User Anchor Strip showing direct bidirectional interaction with Information Organization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Layer 1: 信息理解与组织 */}
        <div className="lg:col-span-9 rounded-[22px] bg-[#F5F8FF] border border-[#4D77E8]/20 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-mono font-bold text-[#4D77E8] tracking-wider">
                LAYER 01
              </span>
              <h4 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
                信息理解与组织
              </h4>
            </div>
            <span className="text-xs text-[#646978]">
              积累个人记忆结构，既直接服务用户，也为 Agent 判断提供依据
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
            <div className="rounded-2xl bg-white border border-[#4D77E8]/18 p-3.5 flex flex-col justify-between gap-1.5">
              <span className="text-[11px] font-mono text-[#4D77E8] font-semibold">
                01
              </span>
              <div>
                <h5 className="text-sm font-bold text-[#292B35]">信息捕捉</h5>
                <p className="text-xs text-[#5E6270] leading-relaxed mt-1">
                  降低跨应用信息记录成本。
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#4D77E8]/28 p-3.5 flex flex-col justify-between gap-1.5 shadow-[0_6px_18px_-12px_rgba(77,119,232,0.28)]">
              <span className="text-[11px] font-mono text-[#4D77E8] font-semibold">
                02 · 核心结构
              </span>
              <div>
                <h5 className="text-sm font-bold text-[#292B35]">
                  语义理解与关联组织
                </h5>
                <p className="text-xs text-[#5E6270] leading-relaxed mt-1">
                  理解信息内容，建立事项之间的关系。
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#4D77E8]/22 p-3.5 flex flex-col justify-between gap-1.5">
              <span className="text-[11px] font-mono text-[#4D77E8] font-semibold">
                03 · 直接呈现
              </span>
              <div>
                <h5 className="text-sm font-bold text-[#292B35]">
                  信息呈现与检索
                </h5>
                <p className="text-xs text-[#5E6270] leading-relaxed mt-1">
                  帮助用户理解当前安排、找回历史信息。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Value Loop to User (shows 信息呈现与检索 directly serves user, not merely a stepping stone) */}
        <div className="lg:col-span-3 rounded-[22px] bg-[#EEF4FF]/70 border border-[#4D77E8]/22 p-4 sm:p-5 flex flex-col justify-center gap-2.5">
          <div className="flex items-center gap-2 text-[#4D77E8]">
            <User size={16} aria-hidden="true" />
            <span className="text-xs font-semibold">用户直接价值</span>
          </div>
          <p className="text-xs text-[#4B4F5C] leading-relaxed">
            用户无需等待任务触发，可直接通过<strong className="text-[#292B35] font-semibold">信息呈现与检索</strong>浏览日程关联、查找过往资料与脉络。
          </p>
        </div>
      </div>

      {/* Bidirectional Flow Connectors between Layer 1 and Layer 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-2 sm:px-6 text-xs">
        <div className="flex items-center gap-2.5 rounded-xl bg-[#F5F8FF] border border-[#4D77E8]/15 px-3.5 py-2.5 text-[#37487E]">
          <ArrowDown size={15} className="text-[#4D77E8] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">依据输入：</strong>
            信息组织为 Agent 识别时机与准备行动提供上下文依据
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl bg-[#F7F5FF] border border-[#8B79DA]/20 px-3.5 py-2.5 text-[#493D7A]">
          <ArrowUp size={15} className="text-[#6E56CF] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">持续反馈：</strong>
            新的信息、用户决策与行动结果回流并更新原有记录
          </span>
        </div>
      </div>

      {/* Layer 2: 任务推进 */}
      <div className="rounded-[22px] bg-[#F7F5FF] border border-[#8B79DA]/22 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono font-bold text-[#6E56CF] tracking-wider">
              LAYER 02
            </span>
            <h4 className="text-base sm:text-lg font-editorial-cn font-bold text-[#292B35]">
              任务推进
            </h4>
          </div>
          <span className="text-xs text-[#646978]">
            在恰当时机重新唤回上下文，并在授权范围内协助推进
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
          <div className="rounded-2xl bg-white border border-[#8B79DA]/22 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#6E56CF] font-semibold">
                04
              </span>
              <span className="text-[11px] text-[#737786]">条件判断与注意力控制</span>
            </div>
            <h5 className="text-sm sm:text-[15px] font-bold text-[#292B35]">
              情境化唤回
            </h5>
            <p className="text-xs text-[#5E6270] leading-relaxed">
              在条件适合时重新呈现相关信息与任务。
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#8B79DA]/22 p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#6E56CF] font-semibold">
                05
              </span>
              <span className="text-[11px] text-[#737786]">能力边界与用户授权</span>
            </div>
            <h5 className="text-sm sm:text-[15px] font-bold text-[#292B35]">
              行动辅助
            </h5>
            <p className="text-xs text-[#5E6270] leading-relaxed">
              在能力和授权范围内协助用户处理事务。
            </p>
          </div>
        </div>
      </div>

      {/* Concise Mechanism Summary */}
      <div className="flex items-start gap-2 pt-1 text-xs sm:text-[13px] text-[#5E6270] leading-relaxed">
        <CornerDownRight size={14} className="text-[#4D77E8] mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          信息组织为 Agent 的判断与行动提供依据，新的信息和行动结果又不断更新原有记录，形成持续循环。
        </p>
      </div>
    </div>
  );
}
