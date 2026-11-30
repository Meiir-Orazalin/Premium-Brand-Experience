"use client";
import { useEffect, useRef, useState } from "react";
import {
  Map as MapLibre,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./discovery.module.scss";
export interface Pin {
  slug: string;
  label: string;
  point: [number, number];
}
interface Props {
  mapStrings: Record<string, string>;
  partial: string;
  pins: Pin[];
  selected: string;
  onSelect: (slug: string) => void;
  failure: string;
  label: string;
}
export default function BranchMap({
  pins,
  mapStrings,
  partial,
  selected,
  onSelect,
  failure,
  label,
}: Props) {
  const host = useRef<HTMLDivElement>(null),
    mapRef = useRef<MapLibre | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const [failed, setFailed] = useState(false);
  const [incomplete, setIncomplete] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const container = host.current;
    if (!container) return;
    setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
    let map: MapLibre | undefined;
    const frame = requestAnimationFrame(() => {
      try {
        map = new MapLibre({
          container,
          locale: mapStrings,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: [67, 48],
          zoom: 3,
          attributionControl: { compact: false },
          scrollZoom: false,
        });
        mapRef.current = map;
        map.addControl(new NavigationControl({ showCompass: false }));
        map.once("load", () => setReady(true));
        map.on("error", (e) => {
          if (
            !map?.getStyle()?.layers?.length ||
            e.error.message.includes("WebGL")
          )
            setFailed(true);
          else setIncomplete(true);
        });
      } catch {
        setFailed(true);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      map?.remove();
      mapRef.current = null;
    };
  }, [mapStrings]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const markers = pins.map((pin) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = styles.marker;
      button.textContent = "●";
      button.setAttribute("aria-label", pin.label);
      buttons.current.set(pin.slug, button);
      button.onclick = () => onSelect(pin.slug);
      return new Marker({ element: button }).setLngLat(pin.point).addTo(map);
    });
    const elements = buttons.current;
    return () => {
      markers.forEach((m) => m.remove());
      elements.clear();
    };
  }, [pins, onSelect, ready]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    buttons.current.forEach((b, slug) =>
      b.setAttribute("aria-pressed", String(slug === selected)),
    );
    const active = pins.find((p) => p.slug === selected);
    if (active) map.jumpTo({ center: active.point, zoom: 14 });
  }, [pins, selected, ready]);
  return (
    <>
      <div
        ref={host}
        role="region"
        aria-label={label}
        className={styles.map}
        hidden={failed}
        data-loaded={ready}
      />
      {incomplete && !failed && <p role="status">{partial}</p>}
      {failed && <p role="status">{failure}</p>}
    </>
  );
}
