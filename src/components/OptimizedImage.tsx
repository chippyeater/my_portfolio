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
import {
  PUBLIC_IMAGE_MANIFEST,
  SRC_IMAGE_MANIFEST,
  type PublicImageMeta,
  type SrcImageProgressiveMeta,
} from "../lib/imageManifest";
import {
  beginPreviewLoad,
  endPreviewLoad,
  enqueueHighResUpgrade,
  isSaveDataMode,
  isSlowNetwork,
  loadedFullSrcCache,
  loadedPreviewSrcCache,
  reportImageTiming,
} from "../lib/imageLoading";

export type PlaceholderTone = "light" | "dark" | "warm" | "blue" | "transparent";

type ProgressiveStage = "lqip" | "preview" | "full";

const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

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
  /** Optional low-resolution preview URL shown first before upgrading to full resolution */
  lowResPlaceholder?: string;
  /** Optional fallback image URL if primary fails before rendering fallback card */
  fallbackSrc?: string;
  /** Optional explicit CSS aspect-ratio for error fallback box (e.g. "16 / 9") */
  aspectRatio?: string;
  /** Optional text shown inside fallback box if image fails */
  fallbackLabel?: string;
  /** Disable subtle fade-in transition on image load */
  disableLoadFade?: boolean;
  /** Enable progressive LQIP -> low-res preview -> full-res loading (default: true) */
  progressive?: boolean;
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

const SRC_MANIFEST_STEMS = Object.keys(SRC_IMAGE_MANIFEST).sort(
  (a, b) => b.length - a.length
);

function findManifestMeta(src: string): {
  publicMeta?: PublicImageMeta;
  srcMeta?: SrcImageProgressiveMeta;
} {
  if (!src || src.startsWith("data:") || /\.svg(\?|#|$)/i.test(src)) {
    return {};
  }

  const clean = src.split("?")[0].split("#")[0];
  const idx = clean.indexOf("assets/");
  if (idx !== -1) {
    const key = clean.slice(idx);
    if (PUBLIC_IMAGE_MANIFEST[key]) {
      return { publicMeta: PUBLIC_IMAGE_MANIFEST[key] };
    }
    try {
      const decoded = decodeURIComponent(key);
      if (PUBLIC_IMAGE_MANIFEST[decoded]) {
        return { publicMeta: PUBLIC_IMAGE_MANIFEST[decoded] };
      }
    } catch {
      // Ignore malformed URI sequences
    }
  }

  const fileName = clean.split("/").pop() ?? "";
  if (fileName) {
    const matchedStem = SRC_MANIFEST_STEMS.find(
      (stem) => fileName.startsWith(`${stem}.`) || fileName.startsWith(`${stem}-`)
    );
    if (matchedStem) {
      return { srcMeta: SRC_IMAGE_MANIFEST[matchedStem] };
    }
  }

  return {};
}

function getCacheKey(src: string, sizes: string | undefined): string {
  return `${src}::${sizes ?? ""}`;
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
  progressive = true,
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
  const [isInView, setIsInView] = useState(priority);

  // Sync activeSrc when src prop changes (e.g. tab switchers)
  useEffect(() => {
    setActiveSrc(src);
    setTriedFallback(false);
    setHasError(false);
  }, [src]);

  const { publicMeta, srcMeta } = useMemo(() => {
    if (triedFallback) return {};
    return findManifestMeta(activeSrc);
  }, [activeSrc, triedFallback]);

  const resolvedWidth = width ?? publicMeta?.width ?? srcMeta?.width;
  const resolvedHeight = height ?? publicMeta?.height ?? srcMeta?.height;

  const computedWebpSrcSet = useMemo(() => {
    if (triedFallback) return undefined;
    if (webpSrcSet) return webpSrcSet;
    if (webpSrc) return webpSrc;
    if (!publicMeta || publicMeta.variants.length === 0) return undefined;

    // On explicit Save-Data or 2G networks, cap non-priority images to <= 960w
    // while keeping full resolution for priority/lightbox views.
    let variants = publicMeta.variants;
    if (!priority && isSaveDataMode() && variants.length > 1) {
      const capped = variants.filter((v) => v.width <= 960);
      variants = capped.length > 0 ? capped : [variants[0]];
    }

    return variants
      .map((v) => `${publicAssetUrl(v.path)} ${v.width}w`)
      .join(", ");
  }, [publicMeta, triedFallback, webpSrc, webpSrcSet, priority]);

  const resolvedSizes =
    sizes ?? (computedWebpSrcSet ? "(max-width: 768px) 94vw, 1200px" : undefined);

  const lqipDataUri = !triedFallback && progressive ? (publicMeta?.lqip ?? srcMeta?.lqip) : undefined;

  const previewUrl = useMemo(() => {
    if (triedFallback || !progressive) return undefined;
    const candidate =
      lowResPlaceholder ??
      (publicMeta?.preview ? publicAssetUrl(publicMeta.preview) : undefined) ??
      (srcMeta?.preview ? publicAssetUrl(srcMeta.preview) : undefined);
    if (!candidate || candidate === activeSrc) return undefined;
    return candidate;
  }, [triedFallback, progressive, lowResPlaceholder, publicMeta, srcMeta, activeSrc]);

  const canProgressivelyLoad = Boolean(
    progressive &&
      !triedFallback &&
      (lqipDataUri || previewUrl) &&
      activeSrc &&
      !activeSrc.startsWith("data:") &&
      !/\.svg(\?|#|$)/i.test(activeSrc)
  );

  const cacheKey = getCacheKey(activeSrc, resolvedSizes);

  const computeInitialStage = (): ProgressiveStage => {
    if (!canProgressivelyLoad) return "full";
    if (loadedFullSrcCache.has(cacheKey) || loadedFullSrcCache.has(activeSrc)) {
      return "full";
    }
    if (previewUrl && loadedPreviewSrcCache.has(previewUrl)) {
      return "preview";
    }
    return "lqip";
  };

  const [stage, setStage] = useState<ProgressiveStage>(computeInitialStage);
  const [isLoaded, setIsLoaded] = useState<boolean>(
    () => priority || disableLoadFade || computeInitialStage() === "full"
  );
  const [shouldFade, setShouldFade] = useState(false);

  // Reset stage when activeSrc or progressive sources change
  useLayoutEffect(() => {
    const nextStage = computeInitialStage();
    setStage(nextStage);

    if (nextStage === "full") {
      if (priority || disableLoadFade || loadedFullSrcCache.has(cacheKey)) {
        setIsLoaded(true);
        setShouldFade(false);
        return;
      }
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0) {
        loadedFullSrcCache.add(cacheKey);
        setIsLoaded(true);
        setShouldFade(false);
      } else {
        setIsLoaded(false);
        setShouldFade(true);
      }
    } else {
      // LQIP / preview stages display immediately (never invisible blank box)
      setIsLoaded(Boolean(lqipDataUri || nextStage === "preview"));
      setShouldFade(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSrc, cacheKey, canProgressivelyLoad, previewUrl, lqipDataUri, priority, disableLoadFade]);

  // Observe proximity to viewport before fetching progressive preview/full images
  useEffect(() => {
    if (priority || !canProgressivelyLoad || stage === "full") {
      setIsInView(true);
      return;
    }
    if (isInView) return;
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }
    const el = imgRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "360px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [priority, canProgressivelyLoad, stage, isInView, activeSrc]);

  // Run 2-stage progressive preload: low-res preview first -> queued full-res upgrade
  useEffect(() => {
    if (!canProgressivelyLoad || !isInView || stage === "full" || hasError) return;

    let cancelled = false;
    let cancelQueuedUpgrade: (() => void) | null = null;
    let activeLoader: HTMLImageElement | null = null;
    let previewTracked = false;

    const releasePreview = () => {
      if (previewTracked) {
        previewTracked = false;
        endPreviewLoad();
      }
    };

    const promoteToFull = () => {
      if (cancelled) return;
      loadedFullSrcCache.add(cacheKey);
      loadedFullSrcCache.add(activeSrc);
      setStage("full");
      setIsLoaded(true);
      setShouldFade(false);
    };

    const startFullLoad = (done: () => void) => {
      if (cancelled) {
        done();
        return;
      }

      const loadCandidate = (useWebpSet: boolean) => {
        const loader = new Image();
        activeLoader = loader;
        loader.decoding = "async";
        if (typeof referrerPolicy === "string") {
          loader.referrerPolicy = referrerPolicy;
        }
        if ("fetchPriority" in loader) {
          (loader as HTMLImageElement & { fetchPriority: string }).fetchPriority =
            priority ? "high" : isSlowNetwork() ? "low" : "auto";
        }

        const startedAt = typeof performance !== "undefined" ? performance.now() : 0;

        const finishSuccess = () => {
          if (startedAt > 0) {
            reportImageTiming(performance.now() - startedAt, "full");
          }
          const decodePromise =
            typeof loader.decode === "function"
              ? loader.decode().catch(() => undefined)
              : Promise.resolve();
          decodePromise.then(() => {
            done();
            promoteToFull();
          });
        };

        loader.onload = finishSuccess;
        loader.onerror = () => {
          if (cancelled) {
            done();
            return;
          }
          if (useWebpSet && computedWebpSrcSet) {
            // Browser rejected WebP srcSet or variant missing; retry original src
            loadCandidate(false);
            return;
          }
          done();
          // Hand off to normal <img> element so fallbackSrc / error card logic handles it
          setStage("full");
        };

        if (useWebpSet && computedWebpSrcSet) {
          if (resolvedSizes) loader.sizes = resolvedSizes;
          loader.srcset = computedWebpSrcSet;
        }
        loader.src = activeSrc;

        if (loader.complete && loader.naturalWidth > 0) {
          loader.onload = null;
          loader.onerror = null;
          done();
          promoteToFull();
        }
      };

      loadCandidate(Boolean(computedWebpSrcSet));
    };

    const scheduleFullUpgrade = () => {
      if (cancelled) return;
      cancelQueuedUpgrade = enqueueHighResUpgrade(priority, startFullLoad);
    };

    if (previewUrl && stage === "lqip") {
      if (loadedPreviewSrcCache.has(previewUrl)) {
        setStage("preview");
        setIsLoaded(true);
      } else {
        const pLoader = new Image();
        activeLoader = pLoader;
        pLoader.decoding = "async";
        if (typeof referrerPolicy === "string") {
          pLoader.referrerPolicy = referrerPolicy;
        }
        if ("fetchPriority" in pLoader) {
          (pLoader as HTMLImageElement & { fetchPriority: string }).fetchPriority =
            priority ? "high" : "auto";
        }

        const startedAt = typeof performance !== "undefined" ? performance.now() : 0;
        previewTracked = true;
        beginPreviewLoad();

        const promotePreview = () => {
          if (cancelled) return;
          loadedPreviewSrcCache.add(previewUrl);
          setStage("preview");
          setIsLoaded(true);
        };

        pLoader.onload = () => {
          releasePreview();
          if (startedAt > 0) {
            reportImageTiming(performance.now() - startedAt, "preview");
          }
          const decodePromise =
            typeof pLoader.decode === "function"
              ? pLoader.decode().catch(() => undefined)
              : Promise.resolve();
          decodePromise.then(promotePreview);
        };

        pLoader.onerror = () => {
          releasePreview();
          if (!cancelled) {
            scheduleFullUpgrade();
          }
        };

        pLoader.src = previewUrl;

        if (pLoader.complete && pLoader.naturalWidth > 0) {
          pLoader.onload = null;
          pLoader.onerror = null;
          releasePreview();
          promotePreview();
        }
      }
    } else {
      scheduleFullUpgrade();
    }

    return () => {
      cancelled = true;
      releasePreview();
      if (cancelQueuedUpgrade) cancelQueuedUpgrade();
      if (activeLoader) {
        activeLoader.onload = null;
        activeLoader.onerror = null;
      }
    };
  }, [
    canProgressivelyLoad,
    isInView,
    stage,
    hasError,
    previewUrl,
    activeSrc,
    cacheKey,
    computedWebpSrcSet,
    resolvedSizes,
    priority,
    referrerPolicy,
  ]);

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

  const isProgressivePlaceholder = canProgressivelyLoad && stage !== "full";
  const renderedSrc =
    isProgressivePlaceholder && stage === "preview" && previewUrl
      ? previewUrl
      : isProgressivePlaceholder && lqipDataUri
        ? lqipDataUri
        : isProgressivePlaceholder
          ? TRANSPARENT_PIXEL
          : activeSrc;

  const placeholderBgClass =
    !isLoaded || (isProgressivePlaceholder && !lqipDataUri && stage === "lqip")
      ? PLACEHOLDER_BG[placeholderTone]
      : "";

  const progressiveBlurClass =
    isProgressivePlaceholder && stage === "lqip" && lqipDataUri && !disableLoadFade
      ? "blur-[6px]"
      : isProgressivePlaceholder && stage === "lqip" && lqipDataUri && disableLoadFade
        ? "blur-[4px]"
        : "";

  const opacityClass = isProgressivePlaceholder
    ? "opacity-100"
    : priority || disableLoadFade || !shouldFade
      ? ""
      : isLoaded
        ? "opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none"
        : "opacity-0";

  return (
    <picture className="contents">
      {!isProgressivePlaceholder && computedWebpSrcSet && (
        <source type="image/webp" srcSet={computedWebpSrcSet} sizes={resolvedSizes} />
      )}
      <img
        ref={imgRef}
        src={renderedSrc}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={priority || isProgressivePlaceholder ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        referrerPolicy={referrerPolicy}
        style={style}
        onLoad={(e) => {
          if (!isProgressivePlaceholder) {
            loadedFullSrcCache.add(cacheKey);
            loadedFullSrcCache.add(activeSrc);
            setIsLoaded(true);
            onLoad?.(e);
          }
        }}
        onError={(e) => {
          if (isProgressivePlaceholder) {
            setStage("full");
            return;
          }
          if (fallbackSrc && !triedFallback && activeSrc !== fallbackSrc) {
            setTriedFallback(true);
            setActiveSrc(fallbackSrc);
            return;
          }
          setHasError(true);
          onError?.(e);
        }}
        className={`${placeholderBgClass} ${progressiveBlurClass} ${opacityClass} ${className}`.trim()}
        {...rest}
      />
    </picture>
  );
}
