"use client";
import { SceneVideo } from "./scene-video";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EditorialLink } from "@/components/ui/editorial-link";
import styles from "./hero.module.scss";
export interface Scene {
  name: string;
  line1: string;
  line2: string;
  image: string;
  portrait?: string;
  video?: { mobile: string; desktop: string };
  href: string;
  action: string;
}
interface Props {
  scenes: Scene[];
  culture: string;
  caption: string;
  play: string;
  pause: string;
  controls: string;
  children: ReactNode;
}
export function Hero({
  scenes,
  culture,
  caption,
  play,
  pause,
  controls,
  children,
}: Props) {
  const [{ index, previous, turn }, setScene] = useState({
    index: 0,
    previous: null as number | null,
    turn: 0,
  });
  const [loaded, markLoaded] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const [failed, markFailed] = useState<string[]>([]);
  const [failedPortraits, markPortraitFailed] = useState<string[]>([]);

  const playback = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLElement>(null);
  const scene = scenes[index];
  const direction =
    previous !== null && index < previous ? "backward" : "forward";
  const revealing =
    turn !== 0 &&
    (loaded.includes(scene.image) || failed.includes(scene.image));
  const copyIndex = previous !== null && !revealing ? previous : index;
  const copy = scenes[copyIndex];
  function select(next: number) {
    setScene((current) => {
      if (current.index === next) return current;
      const visible =
        loaded.includes(scenes[current.index].image) ||
        current.previous === null
          ? current.index
          : current.previous;
      return {
        index: next,
        previous: visible === next ? null : visible,
        turn: current.turn + 1,
      };
    });
  }
  useEffect(() => {
    if (!revealing || previous === null) return;
    const timer = setTimeout(() => {
      setScene((current) =>
        current.turn === turn ? { ...current, previous: null } : current,
      );
    }, 1100);
    return () => clearTimeout(timer);
  }, [previous, revealing, turn]);
  useEffect(() => {
    if (!playing || !root.current) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bounds = root.current.getBoundingClientRect();
    let visible = bounds.bottom > 0 && bounds.top < window.innerHeight,
      timer: ReturnType<typeof setInterval> | undefined;
    function sync() {
      clearInterval(timer);
      if (visible && !document.hidden)
        timer = setInterval(
          () =>
            setScene((current) => ({
              index: (current.index + 1) % scenes.length,
              previous: current.index,
              turn: current.turn + 1,
            })),
          9000,
        );
    }
    function preference() {
      if (media.matches) setPlaying(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      sync();
    });
    sync();
    observer.observe(root.current);
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      media.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [playing, scenes.length]);
  return (
    <section
      onFocusCapture={(event) => {
        if (event.target !== playback.current) setPlaying(false);
      }}
      ref={root}
      className={styles.cover}
      aria-label={culture}
      data-home-cover
      data-direction={direction}
      data-scene-changing={
        revealing && previous !== null && !failed.includes(scene.image)
          ? ""
          : undefined
      }
    >
      <div className={styles.backdrop} data-home-backdrop aria-hidden="true">
        {(previous === null ? [index] : [previous, index]).map((layer) => {
          const { image: photo, portrait } = scenes[layer];
          const current = layer === index;
          const unavailable = failed.includes(photo);
          const usablePortrait =
            portrait && !failedPortraits.includes(portrait);
          if (unavailable && !usablePortrait) return null;
          function photoReady() {
            markLoaded((prior) =>
              prior.includes(photo) ? prior : [...prior, photo],
            );
            markFailed((prior) =>
              prior.includes(photo)
                ? prior.filter((image) => image !== photo)
                : prior,
            );
          }
          return (
            <picture
              className={styles.poster}
              key={layer}
              onLoadCapture={(event) => {
                // Next's Image onLoad memoizes img.src while a picture can change currentSrc.
                if (
                  event.target instanceof HTMLImageElement &&
                  event.target.naturalWidth > 0
                )
                  photoReady();
              }}
              data-scene-layer={current ? "current" : "previous"}
              data-reveal={
                current && revealing && previous !== null ? "" : undefined
              }
              data-unavailable={unavailable ? "" : undefined}
              data-pending={current && turn > 0 && !revealing ? "" : undefined}
            >
              {usablePortrait && (
                <source
                  media="(max-width: 720px)"
                  srcSet={portrait}
                  type="image/avif"
                />
              )}
              <Image
                fill
                sizes="100vw"
                loading="eager"
                decoding={turn === 0 ? "sync" : "async"}
                fetchPriority={turn === 0 ? "high" : "auto"}
                src={photo}
                alt=""
                className={styles.photo}
                onLoad={(event) => {
                  if (event.currentTarget.naturalWidth > 0) photoReady();
                }}
                onError={(event) => {
                  const source = event.currentTarget.currentSrc;
                  if (portrait && source.endsWith(portrait)) {
                    markPortraitFailed((prior) => [...prior, portrait]);
                  } else {
                    markFailed((prior) => [...prior, photo]);
                  }
                }}
              />
            </picture>
          );
        })}
        {playing && scene.video && (
          <SceneVideo key={scene.video.desktop} {...scene.video} />
        )}
        <div className={styles.shade} />
        <div key={turn} className={styles.sceneEdge} aria-hidden="true" />
      </div>
      <div className={styles.endShade} data-home-end-shade aria-hidden="true" />
      <div className={styles.gate} aria-hidden="true" />
      {children}
      <div className={styles.copy}>
        <p className={styles.kicker}>
          <i aria-hidden="true" />
          {culture}
        </p>
        <div
          key={copyIndex}
          className={styles.sceneText}
          data-enter={revealing && previous !== null ? "" : undefined}
        >
          <h1>
            <span>{copy.line1}</span> <em>{copy.line2}</em>
          </h1>
          <EditorialLink href={copy.href}>{copy.action}</EditorialLink>
        </div>
      </div>
      <div className={styles.dock}>
        <div className={styles.progress}>
          <button
            type="button"
            ref={playback}
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? pause : play}
            className={styles.play}
          >
            {playing ? "Ⅱ" : "▷"}
          </button>
          <span>
            0{index + 1} / 0{scenes.length}
          </span>
        </div>
        <div role="group" aria-label={controls} className={styles.cards}>
          {scenes.map((item, i) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={i === index}
              onClick={() => {
                select(i);
                setPlaying(false);
              }}
            >
              <Image
                src={item.image}
                alt=""
                width={76}
                height={50}
                sizes="76px"
              />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <small>{caption}</small>
      </div>
    </section>
  );
}
