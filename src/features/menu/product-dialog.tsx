"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { Product } from "@/lib/content/editorial";
import type { Locale } from "@/i18n/locales";
import { coverTransform, photoFlight } from "@/motion/photo-flight";
import { drinkFraming } from "./drink-framing";
import { priceLabel } from "./catalog";
import styles from "./product-dialog.module.scss";

interface Selection {
  product: Product;
  source: HTMLImageElement;
  trigger: HTMLElement;
}

export function ProductDialog({
  selection,
  locale,
  labels,
  onClose,
}: {
  selection: Selection;
  locale: Locale;
  labels: { close: string; available: string; unavailable: string };
  onClose: () => void;
}) {
  const title = useId();
  const description = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const requestClose = useRef<() => void>(null);
  const { product, source, trigger } = selection;
  const url = source.currentSrc;
  const [detailReady, setDetailReady] = useState(false);
  const focus = drinkFraming(product.image);

  useLayoutEffect(() => {
    const node = dialog.current!;
    const scrim = node.querySelector<HTMLElement>("[data-drink-scrim]")!;
    const sheet = node.querySelector<HTMLElement>("[data-drink-sheet]")!;
    const figure = node.querySelector<HTMLElement>("[data-drink-photo]")!;
    const copy = node.querySelector<HTMLElement>("[data-drink-copy]")!;
    const detail = node.querySelector<HTMLImageElement>(
      "[data-drink-detail] img",
    )!;
    const flight = node.querySelector<HTMLElement>("[data-drink-flight]")!;
    const image = flight.querySelector("img");
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let tracks: Animation[] = [];
    let closing = false;
    let opening = false;

    function clear() {
      tracks.forEach((track) => track.cancel());
      tracks = [];
      flight.hidden = true;
      opening = false;
    }

    function finishClose() {
      clear();
      node.close();
      trigger.focus({ preventScroll: true });
      onClose();
    }

    function animate(entering: boolean) {
      if (preference.matches || !node.animate) {
        if (!entering) finishClose();
        return;
      }

      opening = entering;
      const duration = 820;
      const timing: KeyframeAnimationOptions = {
        duration,
        easing: "cubic-bezier(0.32, 0.72, 0.22, 1)",
        fill: "both",
      };
      const from = source.getBoundingClientRect();
      const to = figure.getBoundingClientRect();
      const sharper = !entering && detail.complete && detail.naturalWidth;
      const bitmap = sharper ? detail : source;
      const width = bitmap.naturalWidth;
      const height = bitmap.naturalHeight;
      const canFly =
        image &&
        width &&
        height &&
        from.bottom > 0 &&
        from.top < innerHeight &&
        to.bottom > 0 &&
        to.top < innerHeight;

      function track(element: HTMLElement, keyframes: Keyframe[]) {
        const frames = entering
          ? keyframes
          : keyframes
              .slice()
              .reverse()
              .map((frame) =>
                frame.offset == null
                  ? frame
                  : { ...frame, offset: 1 - frame.offset },
              );
        tracks.push(element.animate(frames, timing));
      }
      track(scrim, [{ opacity: 0 }, { opacity: 1 }]);
      track(sheet, [
        { opacity: 0 },
        { opacity: 1, offset: 0.7 },
        { opacity: 1 },
      ]);
      track(copy, [
        { opacity: 0, transform: "translateY(18px)" },
        { opacity: 0.15, transform: "translateY(12px)", offset: 0.32 },
        { opacity: 1, transform: "translateY(0)" },
      ]);
      if (canFly) {
        const keyframes = photoFlight(from, to, width, height);
        if (sharper) image.src = detail.currentSrc;
        image.style.width = `${width}px`;
        image.style.height = `${height}px`;
        flight.hidden = false;
        const arrival = 0.58;
        const [startMask, endMask] = keyframes.mask;
        const [start, neutral] = keyframes.travel;
        track(flight, [startMask, { ...endMask, offset: arrival }, endMask]);
        track(image, [
          start,
          { ...neutral, offset: arrival },
          { transform: coverTransform(to, width, height, 0.5, focus) },
        ]);
        track(figure, [
          { opacity: 0 },
          { opacity: 0, offset: 0.82 },
          { opacity: 1 },
        ]);
      }
      tracks[0].onfinish = entering ? clear : finishClose;
    }

    requestClose.current = () => {
      if (closing) return;
      closing = true;
      if (opening) {
        tracks[0].onfinish = finishClose;
        tracks.forEach((track) => track.reverse());
      } else {
        animate(false);
      }
    };

    function settle() {
      if (closing) finishClose();
      else clear();
    }
    node.showModal();
    animate(true);
    window.addEventListener("resize", settle);
    preference.addEventListener("change", settle);
    return () => {
      requestClose.current = null;
      window.removeEventListener("resize", settle);
      preference.removeEventListener("change", settle);
      clear();
      if (node.open) node.close();
    };
  }, [focus, onClose, source, trigger]);

  const price = priceLabel(product.priceKzt, locale);
  return (
    <dialog
      className={styles.dialog}
      ref={dialog}
      aria-labelledby={title}
      aria-describedby={description}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose.current?.();
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose.current?.();
      }}
    >
      <div data-drink-scrim className={styles.scrim} aria-hidden="true" />
      <div data-drink-sheet className={styles.sheet}>
        <button
          type="button"
          className={styles.close}
          aria-label={labels.close}
          onClick={() => requestClose.current?.()}
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className={styles.sheetBody}>
          <figure data-drink-photo className={styles.photo}>
            <div
              data-drink-detail
              className={styles.detail}
              style={{
                backgroundImage: url
                  ? `url(${JSON.stringify(url)})`
                  : undefined,
                transform: `scale(${focus.zoom})`,
                transformOrigin: `${focus.x * 100}% ${focus.y * 100}%`,
              }}
            >
              <Image
                src={product.image}
                alt=""
                fill
                sizes="(max-width: 720px) 180vw, (max-width: 1360px) 110vw, 1320px"
                loading="eager"
                data-ready={detailReady || undefined}
                onLoad={() => setDetailReady(true)}
              />
            </div>
          </figure>
          <div data-drink-copy className={styles.copy}>
            <h2 id={title}>{product.title[locale]}</h2>
            <p id={description}>{product.body[locale]}</p>
            {price && <p>{price}</p>}
            {product.available !== undefined && (
              <p>{product.available ? labels.available : labels.unavailable}</p>
            )}
          </div>
        </div>
      </div>
      <div
        data-drink-flight
        className={styles.flight}
        hidden
        aria-hidden="true"
      >
        {url && (
          <Image src={url} unoptimized alt="" width={1000} height={750} />
        )}
      </div>
    </dialog>
  );
}
