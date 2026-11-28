"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { hexToRgb, luminance, rgbToCmyk } from "@/lib/color";
import type { Color, SetMeta } from "@/lib/sets";

type Labels = {
  title: string;
  tagline: string;
  setName: string;
  source: string;
  count: string;
  copy: string;
  copied: string;
  language: string;
  palette: string;
  approx: string;
};
type NavItem = { id: string; href: string; active: boolean };

type Props = {
  colors: Color[];
  meta: SetMeta;
  labels: Labels;
  sets: (NavItem & { short: string; name: string })[];
  langs: (NavItem & { label: string })[];
};

// 选中的颜色记在 URL hash 里，方便分享；切换语言时也跟着带过去
const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const readHash = () => window.location.hash.slice(1);
const noHash = () => "";

const RING = 2 * Math.PI * 22;

function Ring({ label, value }: { label: string; value: number }) {
  return (
    <div className="dial">
      <span className="dial-label">{label}</span>
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle className="dial-track" cx="26" cy="26" r="22" />
        <circle
          className="dial-arc"
          cx="26"
          cy="26"
          r="22"
          strokeDasharray={`${(value / 100) * RING} ${RING}`}
        />
      </svg>
      <span className="dial-value">{value}</span>
    </div>
  );
}

export default function Palette({ colors, meta, labels, sets, langs }: Props) {
  const hash = useSyncExternalStore(subscribeHash, readHash, noHash);
  const initial = useMemo(
    () => Math.max(0, colors.findIndex((c) => c.name === meta.initial)),
    [colors, meta.initial],
  );
  const found = colors.findIndex((c) => c.n === hash);
  const index = found >= 0 ? found : initial;
  const color = colors[index];

  const rgb = hexToRgb(color.hex);
  const cmyk = color.cmyk ?? rgbToCmyk(rgb);
  const ink = luminance(rgb) > 0.3 ? "#211c1a" : "#ffffff";

  const [copied, setCopied] = useState(false);
  const listRef = useRef<HTMLElement>(null);

  const select = (i: number) => {
    const next = colors[(i + colors.length) % colors.length];
    window.history.replaceState(null, "", `#${next.n}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  // 方向键切换上一个 / 下一个
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") select(index + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") select(index - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // 选中项保持在列表可视范围内；手机浏览器的状态栏跟着换色
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
    let tag = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "theme-color";
      document.head.appendChild(tag);
    }
    tag.content = color.hex;
  }, [color.hex, color.n]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // 剪贴板不可用时什么都不做，色值本身就显示在页面上
    }
  };

  // 桌面端放在色名下面，手机端放在数值一栏里
  const hexButton = (className: string) => (
    <button type="button" className={className} onClick={copy} title={labels.copy}>
      {color.hex}
      <span className="hex-hint" aria-live="polite">
        {copied ? labels.copied : ""}
      </span>
    </button>
  );

  const suffix = found >= 0 ? `#${hash}` : "";

  return (
    <div
      className="stage"
      data-vertical={meta.vertical}
      style={{ "--bg": color.hex, "--ink": ink } as CSSProperties}
    >
      <header className="rail">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <h1 className="brand-name">{labels.title}</h1>
          <p className="brand-tagline">{labels.tagline}</p>
        </div>

        <nav className="sets" aria-label={labels.palette}>
          {sets.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              className="set"
              aria-current={s.active ? "page" : undefined}
              title={s.name}
            >
              <span className="set-short">{s.short}</span>
              <span className="set-name">{s.name}</span>
            </Link>
          ))}
        </nav>

        <nav className="langs" aria-label={labels.language}>
          {langs.map((l) => (
            <Link
              key={l.id}
              href={`${l.href}${suffix}`}
              className="lang"
              aria-current={l.active ? "true" : undefined}
              hrefLang={l.id}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="detail">
        <div className="values">
          <div className="dials" title={color.cmyk ? undefined : labels.approx}>
            {["C", "M", "Y", "K"].map((k, i) => (
              <Ring key={k} label={k} value={cmyk[i]} />
            ))}
          </div>
          <dl className="rgb">
            {["R", "G", "B"].map((k, i) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{rgb[i]}</dd>
              </div>
            ))}
          </dl>
          {hexButton("hex hex-narrow")}
        </div>

        <div className="identity">
          <p className="index">
            {color.n}
            <span> / {String(colors.length).padStart(3, "0")}</span>
          </p>
          <h2 className="name" lang={meta.lang}>
            {color.name}
          </h2>
          <div className="meta">
            <p className="sub">{color.sub}</p>
            {color.alt && (
              <p className="alt" lang={meta.lang}>
                {color.alt}
              </p>
            )}
            {color.local && <p className="local">{color.local}</p>}
            {hexButton("hex hex-wide")}
          </div>
        </div>

        <footer className="about">
          {color.note && (
            <p className="note" lang={color.noteLang}>
              {color.note}
            </p>
          )}
          <p className="source">
            {labels.setName} · {labels.count}
            <br />
            {labels.source}
          </p>
        </footer>
      </main>

      <nav className="list" ref={listRef} aria-label={labels.setName}>
        <ol>
          {colors.map((c, i) => (
            <li key={c.n}>
              <button
                type="button"
                className="chip"
                aria-current={i === index ? "true" : undefined}
                aria-label={`${c.name} ${c.hex}`}
                title={c.local}
                onClick={() => select(i)}
              >
                <span className="chip-bar" style={{ background: c.hex }} />
                <span className="chip-no">{c.n}</span>
                <span className="chip-body">
                  <span className="chip-name" lang={meta.lang}>
                    {c.name}
                  </span>
                  <span className="chip-sub">
                    {meta.vertical ? c.sub : c.hex}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
