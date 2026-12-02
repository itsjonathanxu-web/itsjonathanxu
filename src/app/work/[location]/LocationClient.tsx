"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { getTravelLocationBySlug, travelLocations } from "@/lib/data";
import { useLightbox } from "@/components/Lightbox";
import { useIsMobile } from "@/lib/useIsMobile";

const smoothSpring = { stiffness: 60, damping: 20, mass: 0.8 };

// ============================================
// SCROLL REVEAL
// ============================================

function ScrollReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.55"],
  });
  const opacity = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), smoothSpring);
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [50, 0]), smoothSpring);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

// ============================================
// GALLERY IMAGE WITH SCROLL REVEAL
// ============================================

function GalleryImage({ src, alt, index }: { src: string; alt: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.6"],
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const scale = useSpring(rawScale, smoothSpring);
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useSpring(rawOpacity, smoothSpring);
  const { open } = useLightbox();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    open(src, alt, { x: rect.left, y: rect.top, width: rect.width, height: rect.height });
  };

  return (
    <motion.div ref={ref} style={{ scale, opacity }} className="mb-4 break-inside-avoid">
      <div className="group relative cursor-zoom-in overflow-hidden rounded-xl" onClick={handleClick}>
        <Image
          src={src}
          alt={alt}
          width={800}
          height={600}
          className="h-auto w-full object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading={index < 3 ? "eager" : "lazy"}
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.03), transparent, rgba(100,140,255,0.02))",
          }}
        />
      </div>
    </motion.div>
  );
}

// ============================================
// JAPAN GALLERY - Custom layouts per area
// ============================================

// Simple scroll-reveal image (no orientation detection needed)
function JapanImg({ src, alt, index, className, onHorizontalDetected }: { src: string; alt: string; index: number; className?: string; onHorizontalDetected?: (isH: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.6"],
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const scale = useSpring(rawScale, smoothSpring);
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useSpring(rawOpacity, smoothSpring);
  const { open } = useLightbox();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    open(src, alt, { x: rect.left, y: rect.top, width: rect.width, height: rect.height });
  };

  return (
    <motion.div ref={ref} style={{ scale, opacity }} className={className}>
      <div className="group relative h-full cursor-zoom-in overflow-hidden rounded-xl" onClick={handleClick}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="h-full w-full object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          loading={index < 3 ? "eager" : "lazy"}
          onLoad={onHorizontalDetected ? (e) => {
            const img = e.currentTarget;
            onHorizontalDetected(img.naturalWidth > img.naturalHeight);
          } : undefined}
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.03), transparent, rgba(100,140,255,0.02))",
          }}
        />
      </div>
    </motion.div>
  );
}


// Render images in explicit rows with specified column counts
// `aspect` overrides the default landscape row crop (needed for portrait photo rows)
function RowGallery({ images, rows, locationTitle, areaName }: { images: string[]; rows: { imgs: number[]; cols: number; aspect?: string }[]; locationTitle: string; areaName: string }) {
  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, rowIdx) => {
        const gridCols = row.cols === 1 ? "md:grid-cols-1" : row.cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
        const isMultiCol = row.cols > 1;
        const aspectClass = row.aspect ?? (row.cols === 2 ? "md:[aspect-ratio:6/2]" : row.cols === 3 ? "md:[aspect-ratio:9/2]" : "");
        return (
          <div key={rowIdx} className={`grid grid-cols-1 gap-4 ${gridCols} ${aspectClass}`}>
            {row.imgs.map((imgIdx) => {
              const img = images[imgIdx];
              if (!img) return null;
              return (
                <JapanImg
                  key={img}
                  src={img}
                  alt={`${locationTitle} - ${areaName} ${imgIdx + 1}`}
                  index={imgIdx}
                  className="h-full"
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// Osaka special layout: image 1 full width, then image 4 left spanning 2 rows, images 2+3 stacked right
function OsakaGallery({ images, locationTitle }: { images: string[]; locationTitle: string }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Image 1: horizontal full width */}
      <JapanImg
        src={images[0]}
        alt={`${locationTitle} - Osaka 1`}
        index={0}
      />
      {/* Image 4 left (2 rows), Images 2+3 stacked right */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2" style={{ minHeight: "600px" }}>
        <JapanImg
          src={images[3]}
          alt={`${locationTitle} - Osaka 4`}
          index={3}
          className="h-full"
        />
        <div className="flex flex-col gap-4">
          <div className="relative flex-1 overflow-hidden rounded-xl">
            <JapanImg
              src={images[1]}
              alt={`${locationTitle} - Osaka 2`}
              index={1}
              className="h-full"
            />
          </div>
          <div className="relative flex-1 overflow-hidden rounded-xl">
            <JapanImg
              src={images[2]}
              alt={`${locationTitle} - Osaka 3`}
              index={2}
              className="h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Kyoto: [1,2], [3,4], [5,6,7], [8,9]
const KYOTO_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [4, 5, 6], cols: 3 },
  { imgs: [7, 8], cols: 2 },
];
// Tokyo: 1,2 | 5 | 6,7,8 | 9 | 10
const TOKYO_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2], cols: 1 },
  { imgs: [3, 4, 5], cols: 3 },
  { imgs: [6], cols: 1 },
  { imgs: [7], cols: 1 },
];
// Nara: 1 full, 2+3, 4
const NARA_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0], cols: 1 },
  { imgs: [1, 2], cols: 2 },
  { imgs: [3], cols: 1 },
];

// Malaysia: 1 full width, 2+3+4 on 3-grid, then new rows
const MALAYSIA_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0], cols: 1 },
  { imgs: [1, 2, 3], cols: 3 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6, 7], cols: 2 },
  { imgs: [8, 9, 10], cols: 3 },
];
// Singapore
// Rakkojae: three rows of 3 portraits, at a 4:5-per-photo ratio so nothing gets cropped to landscape
const RAKKOJAE_ROWS: { imgs: number[]; cols: number; aspect?: string }[] = [
  { imgs: [0, 1, 2], cols: 3, aspect: "md:[aspect-ratio:12/5]" },
  { imgs: [3, 4, 5], cols: 3, aspect: "md:[aspect-ratio:12/5]" },
  { imgs: [6, 7, 8], cols: 3, aspect: "md:[aspect-ratio:12/5]" },
];
// Rakkojae film: with no video set, the poster frame holds its place
const RAKKOJAE_FILM: string | null = "/featured/rakkojae-full.mp4";
const RAKKOJAE_FILM_POSTER = "/work/travel-destination/rakkojae/film/00-57-07.jpg";
// Named by film timecode, in film order
const RAKKOJAE_FRAMES = [
  "00-35-15", "00-37-23", "00-42-04", "00-45-01", "00-46-01", "00-48-05", "00-51-20", "00-55-01", "00-57-07", "00-59-12",
  "01-00-00", "01-03-16", "01-06-08", "01-08-23", "01-10-06", "01-13-15", "01-15-21", "01-18-03", "01-19-10", "01-20-09", "01-22-15",
].map((t) => `/work/travel-destination/rakkojae/film/${t}.jpg`);
// Hanok Stay: portraits grouped together, the two landscapes (12, 17) share a row
const RAKKOJAE_STAY_ROWS: { imgs: number[]; cols: number; aspect?: string }[] = [
  { imgs: [0, 2, 3], cols: 3, aspect: "md:[aspect-ratio:12/5]" },
  { imgs: [1, 6], cols: 2, aspect: "md:[aspect-ratio:11/4]" },
  { imgs: [4, 5], cols: 2, aspect: "md:[aspect-ratio:8/5]" },
];
const SINGAPORE_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0], cols: 1 },
  { imgs: [1], cols: 1 },
  { imgs: [2], cols: 1 },
  { imgs: [3, 4], cols: 2 },
  { imgs: [5], cols: 1 },
  { imgs: [6], cols: 1 },
  { imgs: [7, 8, 9], cols: 3 },
  { imgs: [10, 11], cols: 2 },
];
// Chile: all 2-col rows (desktop)
const CHILE_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6, 7], cols: 2 },
  { imgs: [8, 9], cols: 2 },
  { imgs: [10, 11], cols: 2 },
];
// Chile: mobile rows — skip index 4 (6.jpg used as hero), 1.jpg shown separately above
const CHILE_ROWS_MOBILE: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [5, 6], cols: 2 },
  { imgs: [7, 8], cols: 2 },
  { imgs: [9, 10], cols: 2 },
  { imgs: [11], cols: 1 },
];
// Death Valley: all 2-col rows
const DEATH_VALLEY_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6, 7], cols: 2 },
  { imgs: [8, 9], cols: 2 },
  { imgs: [10, 11], cols: 2 },
  { imgs: [12, 13], cols: 2 },
];
// UK - London: 3-col rows
const UK_LONDON_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3, 4], cols: 3 },
  { imgs: [5, 6, 7], cols: 3 },
];
// UK - Seven Sisters: mixed
const UK_SEVEN_SISTERS_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0], cols: 1 },
  { imgs: [1, 2], cols: 2 },
  { imgs: [3], cols: 1 },
  { imgs: [4, 5], cols: 2 },
];
// USA - Chicago
const USA_CHICAGO_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2], cols: 1 },
  { imgs: [3], cols: 1 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6], cols: 1 },
  { imgs: [7, 8, 9], cols: 3 },
  { imgs: [10, 11, 12], cols: 3 },
  { imgs: [13, 14], cols: 2 },
];
// USA - Detroit
const USA_DETROIT_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0], cols: 1 },
  { imgs: [1, 2, 3], cols: 3 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6, 7, 8], cols: 3 },
];
// USA - Boston
const USA_BOSTON_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1, 2], cols: 3 },
  { imgs: [3, 4, 5], cols: 3 },
];
// UK - Oxford: 2-col rows
const UK_OXFORD_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [4, 5], cols: 2 },
  { imgs: [6, 7], cols: 2 },
];
// UK - Northern Ireland: 2-col rows
const UK_NORTHERN_IRELAND_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1], cols: 2 },
  { imgs: [2, 3], cols: 2 },
  { imgs: [4, 5], cols: 2 },
];
// USA - Gardiner Museum: 3-col, full, full, 2-col, full
const USA_GARDINER_ROWS: { imgs: number[]; cols: number }[] = [
  { imgs: [0, 1, 2], cols: 3 },
  { imgs: [3], cols: 1 },
  { imgs: [4], cols: 1 },
  { imgs: [5, 6], cols: 2 },
  { imgs: [7], cols: 1 },
];

// ============================================
// MAIN PAGE
// ============================================

export default function LocationClient() {
  const params = useParams();
  const slug = params.location as string;
  const location = getTravelLocationBySlug(slug);
  const isMobile = useIsMobile();

  if (!location) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <h1 className="font-display text-2xl font-extrabold text-white">Location not found</h1>
          <Link
            href="/work"
            className="font-display mt-4 inline-block text-[12px] font-bold tracking-[0.15em] text-white/40 uppercase transition-colors hover:text-white"
          >
            &larr; Back to Work
          </Link>
        </div>
      </section>
    );
  }

  const hasHeroBg = slug === "japan" || slug === "malaysia" || slug === "chile" || slug === "death-valley" || slug === "united-kingdom" || slug === "united-states" || slug === "rakkojae";
  const otherLocations = travelLocations.filter((l) => l.slug !== slug).slice(0, 3);

  return (
    <>
      {/* ===== HERO -Big Location Title ===== */}
      {/* ===== HERO with optional background image ===== */}
      {(() => {
        const heroImage = slug === "japan"
          ? "/work/travel-destination/japan/tokyo/4.jpg"
          : slug === "malaysia"
            ? "/work/travel-destination/malaysia/1.jpg"
            : slug === "chile"
              ? (isMobile ? "/work/travel-destination/chile/6.jpg" : "/work/travel-destination/chile/1.jpg")
              : slug === "death-valley"
                ? "/work/travel-destination/death-valley/1.jpg"
                : slug === "united-kingdom"
                  ? "/work/travel-destination/united-kingdom/london/0.jpg"
                  : slug === "united-states"
                    ? "/work/travel-destination/united-states/chicago/1.jpg"
                    : slug === "rakkojae"
                      ? "/work/travel-destination/rakkojae/hero.jpg"
                      : null;
        return (
          <section className="relative bg-black" style={hasHeroBg ? { paddingTop: 0, marginBottom: "-30vh" } : undefined}>
            {heroImage && (
              <>
                <div className="absolute inset-0" style={{ bottom: "-30vh" }}>
                  <Image
                    src={heroImage}
                    alt={`${location.title} hero`}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    quality={100}
                    unoptimized
                    priority
                  />
                </div>
                <div className="absolute inset-0" style={{ bottom: "-30vh", background: "rgba(0,0,0,0.4)" }} />
                <div className="absolute inset-x-0" style={{ bottom: "-30vh", height: "60%", background: "linear-gradient(to bottom, transparent 0%, black 100%)" }} />
              </>
            )}

            <div className={`relative z-10 mx-auto max-w-[1400px] px-6 md:px-20 ${hasHeroBg ? "flex flex-col justify-end pb-[45vh] pt-24 md:pt-32" : "pt-32 md:pt-44 pb-6 md:pb-10"}`}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Link
                  href="/work"
                  className={`font-display mb-8 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-300 ${hasHeroBg ? "text-white/50 hover:text-white/80" : "text-white/30 hover:text-white/70"}`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  Work
                </Link>
              </motion.div>

              {/* Rakkojae: the client's mark sits above the title */}
              {slug === "rakkojae" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.85, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-8 w-[clamp(150px,18vw,260px)] md:mb-10"
                >
                  <Image
                    src="/work/travel-destination/rakkojae/logo.png"
                    alt="Rakkojae Hanok Hotels"
                    width={1600}
                    height={564}
                    sizes="260px"
                    className="h-auto w-full"
                    priority
                  />
                </motion.div>
              )}

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 0.9, y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(48px,12vw,160px)] font-extrabold leading-[0.85] tracking-[-0.05em] text-white/90"
              >
                {location.title.toUpperCase()}
              </motion.h1>

              {hasHeroBg && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="font-albertian mt-10 md:mt-14 max-w-xl text-[clamp(15px,1.8vw,20px)] leading-[1.6] font-medium text-white/60"
                >
                  {location.description}
                </motion.p>
              )}
            </div>
          </section>
        );
      })()}

      {/* ===== VIDEO EMBED (Chile only) ===== */}
      {slug === "chile" && (
        <section className="relative z-10 pb-0 pt-16 md:pt-24">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-xl w-full mx-auto mb-4">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/ToDxYCKV2xk?rel=0&modestbranding=1&controls=1&showinfo=0&iv_load_policy=3&color=white"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ===== HORIZONTAL FILM + FRAMES FROM FILM (Rakkojae only) ===== */}
      {slug === "rakkojae" && (
        <section className="relative z-10 pb-20 pt-16 md:pb-32 md:pt-24">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <ScrollReveal>
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                {RAKKOJAE_FILM ? (
                  <video
                    src={RAKKOJAE_FILM}
                    poster={RAKKOJAE_FILM_POSTER}
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image src={RAKKOJAE_FILM_POSTER} alt="Rakkojae film" fill sizes="(max-width: 1400px) 100vw, 1240px" className="object-cover" />
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal className="mb-10 mt-20 md:mb-14 md:mt-32">
              <div className="flex items-center gap-6">
                <h2 className="font-display text-[clamp(24px,4vw,48px)] font-extrabold tracking-[-0.03em] text-white/80">
                  Frames from Film
                </h2>
                <div className="h-[1.4px] flex-1 bg-white/45" />
              </div>
            </ScrollReveal>
            {/* Smaller than the photos below: two across on phones, three on desktop */}
            <div className="grid grid-cols-2 gap-x-3 md:grid-cols-3 md:gap-x-4">
              {RAKKOJAE_FRAMES.map((src, i) => (
                <GalleryImage key={src} src={src} alt={`Rakkojae film frame ${i + 1}`} index={i + 10} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== SCROLL DESCRIPTION (skip for locations with hero bg) ===== */}
      {!hasHeroBg && (
        <section className="bg-black py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <ScrollReveal>
              <p className="font-albertian max-w-2xl text-[clamp(18px,2.5vw,28px)] leading-[1.5] font-medium text-white/50">
                {location.description}
              </p>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ===== FILMS: title, two-line story, video, then its frames ===== */}
      {location.films?.map((film) => (
        <section key={film.title} className="bg-black pb-20 md:pb-32">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <ScrollReveal className="mb-8 md:mb-10">
              <div className="flex items-center gap-6">
                <h2 className="font-display text-[clamp(24px,4vw,48px)] font-extrabold tracking-[-0.03em] text-white/80">
                  {film.title}
                </h2>
                <div className="h-[1.4px] flex-1 bg-white/45" />
              </div>
              <p className="font-albertian mt-6 max-w-2xl text-[clamp(15px,1.6vw,18px)] leading-[1.7] text-white/50">
                {film.description}
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <div className="relative mx-auto w-full overflow-hidden rounded-xl bg-black md:w-[80%]" style={{ aspectRatio: film.aspect }}>
                <video src={film.video} poster={film.poster} className="h-full w-full object-cover" controls playsInline preload="metadata" />
              </div>
            </ScrollReveal>

            <ScrollReveal className="mb-8 mt-16 md:mb-10 md:mt-24">
              <p className="font-display text-[11px] font-bold tracking-[0.3em] text-white/40 uppercase">Frames from Film</p>
            </ScrollReveal>
            <div className="grid grid-cols-2 gap-x-3 md:grid-cols-3 md:gap-x-4">
              {film.frames.map((src, i) => (
                <GalleryImage key={src} src={src} alt={`${film.title} film frame ${i + 1}`} index={i + 10} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ===== AREAS WITH HEADERS + PHOTO GALLERIES ===== */}
      {location.areas.map((area, areaIndex) => (
        <section key={area.name} className={`pb-20 md:pb-32 relative ${areaIndex === 0 && hasHeroBg ? "z-10" : "bg-black"}`}>
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            {/* Area Header -only show if more than 1 area */}
            {(location.areas.length > 1 || !!location.films?.length) && (
              <ScrollReveal className="mb-10 md:mb-14">
                <div className="flex items-center gap-6">
                  <h2 className="font-display text-[clamp(24px,4vw,48px)] font-extrabold tracking-[-0.03em] text-white/80">
                    {area.name}
                  </h2>
                  <div className="h-[1.4px] flex-1 bg-white/45" />
                </div>
              </ScrollReveal>
            )}

            {/* Gallery - custom layouts for Japan/Malaysia, masonry for others */}
            {slug === "japan" ? (
              area.name === "Osaka" ? (
                <OsakaGallery images={area.images} locationTitle={location.title} />
              ) : area.name === "Kyoto" ? (
                <RowGallery images={area.images} rows={KYOTO_ROWS} locationTitle={location.title} areaName={area.name} />
              ) : area.name === "Tokyo" ? (
                <RowGallery images={area.images} rows={TOKYO_ROWS} locationTitle={location.title} areaName={area.name} />
              ) : area.name === "Nara" ? (
                <RowGallery images={area.images} rows={NARA_ROWS} locationTitle={location.title} areaName={area.name} />
              ) : null
            ) : slug === "rakkojae" ? (
              <RowGallery images={area.images} rows={area.name === "Hanok Stay" ? RAKKOJAE_STAY_ROWS : RAKKOJAE_ROWS} locationTitle={location.title} areaName={area.name} />
            ) : slug === "singapore" ? (
              <RowGallery images={area.images} rows={SINGAPORE_ROWS} locationTitle={location.title} areaName={area.name} />
            ) : slug === "malaysia" ? (
              <RowGallery images={area.images} rows={MALAYSIA_ROWS} locationTitle={location.title} areaName={area.name} />
            ) : slug === "chile" ? (
              <>
                {isMobile && (
                  <GalleryImage src="/work/travel-destination/chile/1.jpg" alt="Chile 1" index={0} />
                )}
                <RowGallery images={area.images} rows={isMobile ? CHILE_ROWS_MOBILE : CHILE_ROWS} locationTitle={location.title} areaName={area.name} />
              </>
            ) : slug === "death-valley" ? (
              <RowGallery images={area.images} rows={DEATH_VALLEY_ROWS} locationTitle={location.title} areaName={area.name} />
            ) : slug === "united-kingdom" ? (
              <RowGallery
                images={area.images}
                rows={
                  area.name === "London" ? UK_LONDON_ROWS
                    : area.name === "Seven Sisters" ? UK_SEVEN_SISTERS_ROWS
                    : area.name === "Oxford" ? UK_OXFORD_ROWS
                    : UK_NORTHERN_IRELAND_ROWS
                }
                locationTitle={location.title}
                areaName={area.name}
              />
            ) : slug === "united-states" ? (
              <RowGallery
                images={area.images}
                rows={
                  area.name === "Chicago" ? USA_CHICAGO_ROWS
                    : area.name === "Detroit" ? USA_DETROIT_ROWS
                    : area.name === "Gardiner Museum" ? USA_GARDINER_ROWS
                    : USA_BOSTON_ROWS
                }
                locationTitle={location.title}
                areaName={area.name}
              />
            ) : (
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {area.images.map((img, i) => (
                  <GalleryImage
                    key={img}
                    src={img}
                    alt={`${location.title} - ${area.name} ${i + 1}`}
                    index={areaIndex === 0 ? i : i + 10}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* ===== OTHER LOCATIONS ===== */}
      {otherLocations.length > 0 && (
        <section className="bg-black py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <ScrollReveal>
              <p className="font-display mb-8 text-[11px] font-bold tracking-[0.3em] text-white/25 uppercase">
                More Destinations
              </p>
            </ScrollReveal>
            <div className="grid gap-5 md:grid-cols-3">
              {otherLocations.map((loc) => (
                <ScrollReveal key={loc.slug}>
                  <Link
                    href={`/work/${loc.slug}`}
                    className="group relative block aspect-[16/10] overflow-hidden rounded-xl"
                  >
                    <Image
                      src={loc.coverImage}
                      alt={loc.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                    <div className="absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/55" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="font-display text-[clamp(16px,1.5vw,22px)] font-extrabold tracking-wide text-white">
                        {loc.title}
                      </h3>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
