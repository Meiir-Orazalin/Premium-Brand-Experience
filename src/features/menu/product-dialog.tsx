"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef } from "react";
import type { Product } from "@/lib/content/editorial";
import type { Locale } from "@/i18n/locales";
import { photoFlight } from "@/motion/photo-flight";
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
  const url = source.currentSrc || product.image;

  useLayoutEffect(() => {
    const node = dialog.current!;
    const scrim = node.querySelector<HTMLElement>("[data-drink-scrim]")!;
    const sheet = node.querySelector<HTMLElement>("[data-drink-sheet]")!;
    const figure = node.querySelector<HTMLElement>("[data-drink-photo]")!;
    const copy = node.querySelector<HTMLElement>("[data-drink-copy]")!;
    const flight = node.querySelector<HTMLElement>("[data-drink-flight]")!;
    const image = flight.firstElementChild as HTMLImageElement;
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
      const duration = 640;
      const timing: KeyframeAnimationOptions = {
        duration,
        easing: "cubic-bezier(0.32, 0.72, 0.22, 1)",
        fill: "both",
      };
      const from = source.getBoundingClientRect();
      const to = figure.getBoundingClientRect();
      const width = source.naturalWidth;
      const height = source.naturalHeight;
      const canFly =
        width &&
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
        image.style.width = `${width}px`;
        image.style.height = `${height}px`;
        flight.hidden = false;
        track(flight, keyframes.mask);
        track(image, keyframes.travel);
        // Keep the real image under the moving copy for the final crossfade.
        tracks.push(
          figure.animate(
            entering
              ? [{ opacity: 0 }, { opacity: 0, offset: 0.62 }, { opacity: 1 }]
              : [{ opacity: 1 }, { opacity: 0, offset: 0.32 }, { opacity: 0 }],
            timing,
          ),
        );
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
  }, [onClose, source, trigger]);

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
            <Image src={url} unoptimized alt="" width={1000} height={750} />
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
        <Image src={url} unoptimized alt="" width={1000} height={750} />
      </div>
    </dialog>
  );
}
