import { type MouseEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export interface ProjectNavItem {
  id: string;
  label: string;
}

export interface ProjectNavTheme {
  bar: string;
  backLink: string;
  divider: string;
  itemIdle: string;
  itemActive: string;
  activeIndicator: string;
}

export const PROJECT_NAV_THEMES = {
  popbox: {
    bar: "bg-[#f8f6f0]/92 border-[#161719]/15",
    backLink: "text-[#5e626b] hover:text-[#161719]",
    divider: "bg-[#161719]/15",
    itemIdle: "text-[#5e626b] hover:text-[#161719] hover:bg-[#161719]/[0.05]",
    itemActive: "text-[#161719] bg-[#ffe600]/75 font-semibold",
    activeIndicator: "bg-[#161719]",
  },
  logicweaver: {
    bar: "bg-[#090C11]/92 border-white/12",
    backLink: "text-[#A0AAB4] hover:text-[#EDF0F2]",
    divider: "bg-white/15",
    itemIdle: "text-[#94A0AC] hover:text-[#EDF0F2] hover:bg-white/[0.06]",
    itemActive: "text-[#A8D56C] bg-[#A8D56C]/12 font-semibold",
    activeIndicator: "bg-[#A8D56C]",
  },
  lifelog: {
    bar: "bg-white/92 border-[#e2e8f0]",
    backLink: "text-[#475569] hover:text-[#0284c7]",
    divider: "bg-[#e2e8f0]",
    itemIdle: "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]",
    itemActive: "text-[#0284c7] bg-[#f0f9ff] font-semibold",
    activeIndicator: "bg-[#0284c7]",
  },
  mesee: {
    bar: "bg-white/88 border-[#292B35]/[0.08]",
    backLink: "text-[#737786] hover:text-[#292B35]",
    divider: "bg-[#292B35]/12",
    itemIdle: "text-[#737786] hover:text-[#292B35] hover:bg-[#4D77E8]/[0.06]",
    itemActive: "text-[#4D77E8] bg-[#4D77E8]/10 font-semibold",
    activeIndicator: "bg-[#4D77E8]",
  },
  resonance: {
    bar: "bg-[#F7F4EC]/92 border-[#3B2014]/12",
    backLink: "text-[#6B4E3D] hover:text-[#D33A2C]",
    divider: "bg-[#3B2014]/15",
    itemIdle: "text-[#7C5E4D] hover:text-[#3B2014] hover:bg-[#3B2014]/[0.05]",
    itemActive: "text-[#D33A2C] bg-[#D33A2C]/[0.08] font-semibold",
    activeIndicator: "bg-[#D33A2C]",
  },
  thesis: {
    bar: "bg-[#F6F6F3]/92 border-[#111111]/12",
    backLink: "text-[#525252] hover:text-[#111111]",
    divider: "bg-[#111111]/15",
    itemIdle: "text-[#525252] hover:text-[#111111] hover:bg-[#111111]/[0.05]",
    itemActive: "text-[#111111] bg-[#FF7A00]/20 font-semibold",
    activeIndicator: "bg-[#FF7A00]",
  },
} satisfies Record<string, ProjectNavTheme>;

interface ProjectStickyNavProps {
  backTo: string;
  items: ProjectNavItem[];
  theme: ProjectNavTheme;
  maxWidthClass?: string;
}

const STICKY_SCROLL_OFFSET = 72; // 56px header + 16px visual clearance
const SCROLL_SPY_TRIGGER_Y = 128;
const TOP_HOVER_REVEAL_PX = 72;
const TOP_HOVER_RELEASE_PX = 92;

export function ProjectStickyNav({
  backTo,
  items,
  theme,
  maxWidthClass = "max-w-6xl",
}: ProjectStickyNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isScrollHidden, setIsScrollHidden] = useState(false);
  const [isMouseNearTop, setIsMouseNearTop] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lockSpyUntilRef = useRef<number>(0);
  const lockAutoHideUntilRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 48) {
        setIsScrollHidden(false);
        lastScrollYRef.current = currentY;
      } else if (Date.now() < lockAutoHideUntilRef.current) {
        setIsScrollHidden(false);
        lastScrollYRef.current = currentY;
      } else {
        if (delta > 6 && currentY > 72) {
          setIsScrollHidden(true);
        } else if (delta < -4) {
          setIsScrollHidden(false);
        }
        if (Math.abs(delta) >= 2) {
          lastScrollYRef.current = currentY;
        }
      }

      if (Date.now() < lockSpyUntilRef.current) return;
      if (items.length === 0) return;

      const doc = document.documentElement;
      const isAtBottom = window.innerHeight + currentY >= doc.scrollHeight - 16;

      if (isAtBottom) {
        const lastExisting = [...items]
          .reverse()
          .find((item) => document.getElementById(item.id));
        if (lastExisting) {
          setActiveId(lastExisting.id);
          return;
        }
      }

      let currentId: string | null = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= SCROLL_SPY_TRIGGER_Y) {
          currentId = item.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      if (event.clientY <= TOP_HOVER_REVEAL_PX) {
        setIsMouseNearTop(true);
      } else if (event.clientY > TOP_HOVER_RELEASE_PX) {
        setIsMouseNearTop(false);
      }
    };

    const handleMouseLeave = (event: globalThis.MouseEvent) => {
      if (event.clientY > TOP_HOVER_RELEASE_PX) {
        setIsMouseNearTop(false);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [items]);

  useEffect(() => {
    if (!activeId) return;
    const navEl = navRef.current;
    const activeEl = itemRefs.current[activeId];
    if (!navEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    const padding = 16;

    if (itemRect.left < navRect.left + padding || itemRect.right > navRect.right - padding) {
      const targetLeft =
        activeEl.offsetLeft - navEl.clientWidth / 2 + activeEl.clientWidth / 2;
      navEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - STICKY_SCROLL_OFFSET
    );

    lockSpyUntilRef.current = Date.now() + 650;
    lockAutoHideUntilRef.current = Date.now() + 750;
    setIsScrollHidden(false);
    setActiveId(id);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const isNavVisible = !isScrollHidden || isMouseNearTop || isFocusWithin;

  return (
    <header
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      className={`sticky top-0 z-40 w-full h-14 border-b backdrop-blur-md transition-[transform,opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        theme.bar
      } ${
        isNavVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`${maxWidthClass} mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-3 sm:gap-6`}
      >
        <Link
          to={backTo}
          className={`inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${theme.backLink}`}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>返回作品列表</span>
        </Link>

        <span
          className={`h-4 w-px shrink-0 md:hidden ${theme.divider}`}
          aria-hidden="true"
        />

        <nav
          ref={navRef}
          aria-label="页面章节导览"
          className="relative flex-1 min-w-0 py-1.5 flex items-center justify-start md:justify-end gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex items-center px-2.5 py-1.5 rounded-md text-xs leading-none whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? theme.itemActive : theme.itemIdle
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] rounded-full ${theme.activeIndicator}`}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
