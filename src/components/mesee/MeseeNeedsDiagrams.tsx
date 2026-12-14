export function MeseeNeedsDiagrams() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      {/* 1. 信息理解与组织 */}
      <article className="rounded-[24px] bg-white border border-[#4D77E8]/15 p-5 sm:p-6 shadow-[0_12px_32px_-22px_rgba(77,119,232,0.16)] flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg font-editorial-cn font-bold text-[#292B35]">
              信息理解与组织
            </h3>
            <span className="text-[11px] font-mono text-[#4D77E8]">NEED 01</span>
          </div>

          {/* 概念示意图：多源分散信息汇聚并建立关联 */}
          <div
            aria-label="信息分散在聊天、网页、收藏与文件等应用中，需要跨应用组织与建立关联的示意图"
            className="rounded-2xl bg-[#F6F8FF] border border-[#4D77E8]/12 p-4"
          >
            <svg
              viewBox="0 0 440 152"
              className="w-full h-auto"
              role="img"
              aria-hidden="true"
            >
              {/* Source nodes on left */}
              {[
                { y: 12, label: "聊天对话" },
                { y: 46, label: "网页文章" },
                { y: 80, label: "零散收藏" },
                { y: 114, label: "传输文件" },
              ].map((src) => (
                <g key={src.label}>
                  <rect
                    x="10"
                    y={src.y}
                    width="82"
                    height="25"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="rgba(77,119,232,0.28)"
                  />
                  <text
                    x="51"
                    y={src.y + 16}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#4B4F5C"
                    fontWeight="500"
                  >
                    {src.label}
                  </text>
                  <path
                    d={`M 94 ${src.y + 12.5} C 134 ${src.y + 12.5}, 134 76, 170 76`}
                    fill="none"
                    stroke="rgba(77,119,232,0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                </g>
              ))}

              {/* Central semantic hub */}
              <rect
                x="172"
                y="47"
                width="116"
                height="58"
                rx="14"
                fill="#EEF4FF"
                stroke="#4D77E8"
                strokeWidth="1.5"
              />
              <text
                x="230"
                y="72"
                textAnchor="middle"
                fontSize="11.5"
                fill="#292B35"
                fontWeight="700"
              >
                语义关联
              </text>
              <text
                x="230"
                y="90"
                textAnchor="middle"
                fontSize="10"
                fill="#4D77E8"
              >
                人物 · 事项 · 资料
              </text>

              {/* Output links on right */}
              <path
                d="M 290 66 L 324 42"
                fill="none"
                stroke="#4D77E8"
                strokeWidth="1.5"
              />
              <path
                d="M 290 86 L 324 108"
                fill="none"
                stroke="#6E56CF"
                strokeWidth="1.5"
              />

              <rect
                x="326"
                y="24"
                width="104"
                height="36"
                rx="9"
                fill="#FFFFFF"
                stroke="rgba(77,119,232,0.3)"
              />
              <text
                x="378"
                y="46"
                textAnchor="middle"
                fontSize="11"
                fill="#292B35"
                fontWeight="600"
              >
                任务关系网络
              </text>

              <rect
                x="326"
                y="90"
                width="104"
                height="36"
                rx="9"
                fill="#FFFFFF"
                stroke="rgba(110,86,207,0.3)"
              />
              <text
                x="378"
                y="112"
                textAnchor="middle"
                fontSize="11"
                fill="#292B35"
                fontWeight="600"
              >
                历史检索复用
              </text>
            </svg>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-[#4B4F5C] leading-relaxed border-t border-[#292B35]/[0.07] pt-4">
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4D77E8] shrink-0" aria-hidden="true" />
            <span>降低跨应用信息捕捉与整理成本。</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4D77E8] shrink-0" aria-hidden="true" />
            <span>建立信息、任务及其相关事项之间的联系。</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4D77E8] shrink-0" aria-hidden="true" />
            <span>支持历史信息的检索与复用。</span>
          </li>
        </ul>
      </article>

      {/* 2. 任务推进 */}
      <article className="rounded-[24px] bg-white border border-[#8B79DA]/18 p-5 sm:p-6 shadow-[0_12px_32px_-22px_rgba(139,121,218,0.16)] flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg font-editorial-cn font-bold text-[#292B35]">
              任务推进
            </h3>
            <span className="text-[11px] font-mono text-[#6E56CF]">NEED 02</span>
          </div>

          {/* 概念示意图：任务经历暂停、等待条件满足、恢复处理等状态变化 */}
          <div
            aria-label="任务经历创建、中断暂停、等待外部条件满足并恢复推进的状态变化示意图"
            className="rounded-2xl bg-[#F8F6FF] border border-[#8B79DA]/15 p-4"
          >
            <svg
              viewBox="0 0 440 152"
              className="w-full h-auto"
              role="img"
              aria-hidden="true"
            >
              {/* Top timeline spine */}
              <rect
                x="12"
                y="24"
                width="76"
                height="32"
                rx="9"
                fill="#FFFFFF"
                stroke="rgba(110,86,207,0.3)"
              />
              <text x="50" y="44" textAnchor="middle" fontSize="11" fill="#292B35" fontWeight="600">
                接收待办
              </text>

              <path d="M 90 40 L 114 40" stroke="#8B79DA" strokeWidth="1.5" />
              <polygon points="114,37 120,40 114,43" fill="#8B79DA" />

              <rect
                x="122"
                y="24"
                width="84"
                height="32"
                rx="9"
                fill="#FFFFFF"
                stroke="rgba(110,86,207,0.35)"
                strokeDasharray="4 2"
              />
              <text x="164" y="44" textAnchor="middle" fontSize="11" fill="#5B5F6D" fontWeight="500">
                中断 / 暂停
              </text>

              {/* Drop down to waiting condition */}
              <path d="M 164 56 L 164 93 L 186 93" fill="none" stroke="#8B79DA" strokeWidth="1.5" />
              <polygon points="186,90 192,93 186,96" fill="#8B79DA" />

              {/* Wider container so subtitle never overflows */}
              <rect
                x="194"
                y="72"
                width="148"
                height="42"
                rx="11"
                fill="#F1EDFF"
                stroke="#6E56CF"
                strokeWidth="1.5"
              />
              <text x="268" y="89" textAnchor="middle" fontSize="11" fill="#292B35" fontWeight="700">
                外部条件满足
              </text>
              <text x="268" y="105" textAnchor="middle" fontSize="9.5" fill="#6E56CF">
                回复到达 · 时间/场景契合
              </text>

              {/* Resume to continuation */}
              <path d="M 342 93 L 368 93 L 368 62" fill="none" stroke="#4D77E8" strokeWidth="1.5" />
              <polygon points="365,62 368,56 371,62" fill="#4D77E8" />

              <rect
                x="306"
                y="20"
                width="122"
                height="34"
                rx="9"
                fill="#EEF4FF"
                stroke="#4D77E8"
                strokeWidth="1.5"
              />
              <text x="367" y="41" textAnchor="middle" fontSize="11" fill="#292B35" fontWeight="700">
                恢复上下文并处理
              </text>

              {/* Bottom caption inside diagram */}
              <text x="12" y="138" fontSize="10" fill="#737786">
                任务并非静态条目，状态与条件变化需要被持续维护
              </text>
            </svg>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-[#4B4F5C] leading-relaxed border-t border-[#292B35]/[0.07] pt-4">
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6E56CF] shrink-0" aria-hidden="true" />
            <span>理解任务状态及实际推进条件。</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6E56CF] shrink-0" aria-hidden="true" />
            <span>在适当情境下恢复任务与相关上下文。</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6E56CF] shrink-0" aria-hidden="true" />
            <span>减少后续行动与协调成本。</span>
          </li>
        </ul>
      </article>
    </div>
  );
}
