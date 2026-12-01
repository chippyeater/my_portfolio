import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type Key,
} from "react";
import { ImageOff } from "lucide-react";
import { publicAssetUrl } from "../lib/assets";
import { PUBLIC_IMAGE_MANIFEST, type PublicImageMeta } from "../lib/imageManifest";

export type PlaceholderTone = "light" | "dark" | "warm" | "blue" | "transparent";

export interface OptimizedImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "loading" | "decoding"> {
  key?: Key;
  src: string;
  alt: string;
  /** Above-the-fold critical visuals: eager load + fetchPriority="high" + no fade delay */
  priority?: boolean;
  /** Responsive sizes attribute for WebP <source> */
  sizes?: string;
  /** Optional explicit WebP source or srcSet (useful for Vite ES-imported images) */
  webpSrc?: string;
  webpSrcSet?: string;
  /** Lightweight theme-matched background color before image loads & on error */
  placeholderTone?: PlaceholderTone;
  /** Optional low-resolution preview URL used as lightweight background while loading */
  lowResPlaceholder?: string;
  /** Optional fallback image URL if primary fails before rendering fallback card */
  fallbackSrc?: string;
  /** Optional explicit CSS aspect-ratio for error fallback box (e.g. "16 / 9") */
  aspectRatio?: string;
  /** Optional text shown inside fallback box if image fails */
  fallbackLabel?: string;
  /** Disable subtle fade-in transition on image load */
  disableLoadFade?: boolean;
}

const PLACEHOLDER_BG: Record<PlaceholderTone, string> = {
  light: "bg-[#f1f5f9]",
  dark: "bg-[#121720]",
  warm: "bg-[#f3ecd8]",
  blue: "bg-[#eef4ff]",
  transparent: "",
};

const FALLBACK_SURFACE: Record<PlaceholderTone, string> = {
  light: "bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]",
  dark: "bg-[#141920] text-[#A0AAB4] border-white/15",
  warm: "bg-[#f3ecd8] text-[#593E31] border-[#3B2014]/15",
  blue: "bg-[#EEF4FF] text-[#4B4F5C] border-[#4D77E8]/20",
  transparent: "bg-black/5 text-current/70 border-current/15",
};

function findManifestMeta(src: string): PublicImageMeta | undefined {
  if (!src) return undefined;
  const idx = src.indexOf("assets/");
  if (idx === -1) return undefined;
  const key = src.slice(idx).split("?")[0];
  return PUBLIC_IMAGE_MANIFEST[key];
}

export function OptimizedImage({
  src,
  alt,
  priority = false,
  sizes,
  webpSrc,
  webpSrcSet,
  placeholderTone = "transparent",
  lowResPlaceholder,
  fallbackSrc,
  aspectRatio,
  fallbackLabel,
  disableLoadFade = false,
  className = "",
  width,
  height,
  style,
  onLoad,
  onError,
  referrerPolicy = "no-referrer",
  ...rest
}: OptimizedImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [activeSrc, setActiveSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority || disableLoadFade);
  const [shouldFade, setShouldFade] = useState(false);

  // Sync activeSrc when src prop changes (e.g. tab switchers)
  useEffect(() => {
    setActiveSrc(src);
    setTriedFallback(false);
    setHasError(false);
    if (priority || disableLoadFade) {
      setIsLoaded(true);
      setShouldFade(false);
    }
  }, [src, priority, disableLoadFade]);

  useLayoutEffect(() => {
    if (priority || disableLoadFade) {
      setIsLoaded(true);
      setShouldFade(false);
      return;
    }
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
      setShouldFade(false);
    } else {
      setIsLoaded(false);
      setShouldFade(true);
    }
  }, [activeSrc, priority, disableLoadFade]);

  const meta = useMemo(() => {
    if (triedFallback) return undefined;
    return findManifestMeta(activeSrc);
  }, [activeSrc, triedFallback]);

  const resolvedWidth = width ?? meta?.width;
  const resolvedHeight = height ?? meta?.height;

  const computedWebpSrcSet = useMemo(() => {
    if (triedFallback) return undefined;
    if (webpSrcSet) return webpSrcSet;
    if (webpSrc) return webpSrc;
    if (!meta || meta.variants.length === 0) return undefined;
    return meta.variants
      .map((v) => `${publicAssetUrl(v.path)} ${v.width}w`)
      .join(", ");
  }, [meta, triedFallback, webpSrc, webpSrcSet]);

  const resolvedSizes =
    sizes ?? (computedWebpSrcSet ? "(max-width: 768px) 94vw, 1200px" : undefined);

  const resolvedAspectRatio =
    aspectRatio ??
    (resolvedWidth && resolvedHeight ? `${resolvedWidth} / ${resolvedHeight}` : "16 / 9");

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ aspectRatio: resolvedAspectRatio, ...style }}
        className={`w-full rounded-lg border flex flex-col items-center justify-center gap-2 p-4 text-center ${FALLBACK_SURFACE[placeholderTone]} ${className}`}
      >
        <ImageOff size={18} className="opacity-65 shrink-0" aria-hidden="true" />
        <span className="text-xs leading-snug max-w-[32ch] opacity-85">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const placeholderBgClass = !isLoaded ? PLACEHOLDER_BG[placeholderTone] : "";
  const opacityClass =
    priority || disableLoadFade || !shouldFade
      ? ""
      : isLoaded
        ? "opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none"
        : "opacity-0";

  const mergedStyle =
    !isLoaded && lowResPlaceholder
      ? {
          backgroundImage: `url(${lowResPlaceholder})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          ...style,
        }
      : style;

  return (
    <picture className="contents">
      {computedWebpSrcSet && (
        <source type="image/webp" srcSet={computedWebpSrcSet} sizes={resolvedSizes} />
      )}
      <img
        ref={imgRef}
        src={activeSrc}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        referrerPolicy={referrerPolicy}
        style={mergedStyle}
        onLoad={(e) => {
          setIsLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (fallbackSrc && !triedFallback && activeSrc !== fallbackSrc) {
            setTriedFallback(true);
            setActiveSrc(fallbackSrc);
            return;
          }
          setHasError(true);
          onError?.(e);
        }}
        className={`${placeholderBgClass} ${opacityClass} ${className}`.trim()}
        {...rest}
      />
    </picture>
  );
}
