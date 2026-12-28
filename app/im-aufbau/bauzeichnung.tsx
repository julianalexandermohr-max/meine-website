"use client";

import { useEffect, useRef } from "react";
import {
  AGENCY,
  JAM,
  UNTERLAENGE,
  VERSALHOEHE,
  WORTABSTAND,
  type Wort,
} from "./umrisse";

const FARBE = "11,31,77";

type Punkt = {
  /** Platz in der Ruhelage */
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  auf: boolean;
};

type Buchstabe = {
  konturen: Punkt[][];
  alle: Punkt[];
  links: number;
  rechts: number;
  oben: number;
  unten: number;
  /** Füllstand und Sichtbarkeit der Punkte, je 0 bis 1 */
  voll: number;
  punkte: number;
};

type Stelle = { x: number; y: number };

const weich = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

const xWerte = (wort: Wort) => wort.flat(2).map(([x]) => x);
const linkerRand = (wort: Wort) => Math.min(...xWerte(wort));
const breite = (wort: Wort) => Math.max(...xWerte(wort)) - linkerRand(wort);

function umriss({ konturen }: Buchstabe) {
  const pfad = new Path2D();
  for (const k of konturen) {
    pfad.moveTo(k[0].x, k[0].y);
    for (let i = 1; i <= k.length; i++) {
      const a = k[i % k.length];
      if (a.auf) {
        pfad.lineTo(a.x, a.y);
      } else {
        const b = k[(i + 1) % k.length];
        const ziel = k[(i + 2) % k.length];
        pfad.bezierCurveTo(a.x, a.y, b.x, b.y, ziel.x, ziel.y);
        i += 2;
      }
    }
    pfad.closePath();
  }
  return pfad;
}

/** Startet die Zeichnung und gibt eine Funktion zurück, die alles wieder abbaut. */
function starten(
  canvas: HTMLCanvasElement,
  c: CanvasRenderingContext2D,
  zusatz: HTMLElement,
) {
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const abbruch = new AbortController();
  let W = 0;
  let H = 0;
  let buchstaben: Buchstabe[] = [];
  let linien: number[] = [];
  let start: number | null = null;
  let anfrage = 0;
  let zeiger: Stelle | null = null;
  let griff: (Stelle & { b: Buchstabe }) | null = null;

  function aufbauen() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rand = Math.max(20, W * 0.045);
    const platz = W - 2 * rand;
    const jam = breite(JAM);
    const agency = breite(AGENCY);
    let teile: { wort: Wort; s: number; x: number; y: number }[];
    if (W > H * 1.05) {
      const s = platz / (jam + WORTABSTAND + agency);
      const y = H * 0.5 + VERSALHOEHE * s * 0.5;
      teile = [
        { wort: JAM, s, x: rand, y },
        { wort: AGENCY, s, x: rand + (jam + WORTABSTAND) * s, y },
      ];
    } else {
      // Hochformat: beide Worte gleich breit untereinander
      const s1 = platz / jam;
      const s2 = platz / agency;
      const abstand = Math.max(28, VERSALHOEHE * s2 * 0.42);
      const hoehe =
        VERSALHOEHE * s1 + abstand + (VERSALHOEHE + UNTERLAENGE) * s2 + 60;
      const y = Math.max(24, (H - hoehe) / 2) + VERSALHOEHE * s1;
      teile = [
        { wort: JAM, s: s1, x: rand, y },
        { wort: AGENCY, s: s2, x: rand, y: y + abstand + VERSALHOEHE * s2 },
      ];
    }

    linien = [...new Set(teile.flatMap(({ s, y }) => [y, y - VERSALHOEHE * s]))];
    buchstaben = teile.flatMap(({ wort, s, x, y }) => {
      const versatz = linkerRand(wort);
      return wort.map((roh) => {
        const konturen = roh.map((kontur) =>
          kontur.map(([px, py, auf]): Punkt => {
            const hx = x + (px - versatz) * s;
            const hy = y - py * s;
            return { hx, hy, x: hx, y: hy, vx: 0, vy: 0, auf: auf === 1 };
          }),
        );
        const alle = konturen.flat();
        return {
          konturen,
          alle,
          links: Math.min(...alle.map((p) => p.hx)),
          rechts: Math.max(...alle.map((p) => p.hx)),
          oben: Math.min(...alle.map((p) => p.hy)),
          unten: Math.max(...alle.map((p) => p.hy)),
          voll: 0,
          punkte: 0,
        };
      });
    });

    const letzter = buchstaben[buchstaben.length - 1];
    zusatz.style.right = `${W - letzter.rechts}px`;
    zusatz.style.top = `${letzter.unten + Math.max(22, H * 0.035)}px`;
    zusatz.style.visibility = "visible";
  }

  const unterZeiger = (b: Buchstabe) =>
    zeiger !== null &&
    zeiger.x > b.links - 8 &&
    zeiger.x < b.rechts + 8 &&
    zeiger.y > b.oben - 24 &&
    zeiger.y < b.unten + 24;

  function punkteZeichnen(b: Buchstabe) {
    const breiteB = b.rechts - b.links;
    c.globalAlpha = b.punkte;
    c.fillStyle = `rgb(${FARBE})`;
    c.strokeStyle = `rgba(${FARBE},.55)`;
    c.lineWidth = 1;
    const r = Math.min(2.5, Math.max(1.5, breiteB / 45));
    for (const k of b.konturen) {
      k.forEach((q, j) => {
        if (q.auf) return;
        const vorher = k[(j - 1 + k.length) % k.length];
        const anker = vorher.auf ? vorher : k[(j + 1) % k.length];
        c.beginPath();
        c.moveTo(anker.x, anker.y);
        c.lineTo(q.x, q.y);
        c.stroke();
        c.beginPath();
        c.arc(q.x, q.y, r, 0, 7);
        c.fill();
      });
    }
    c.fillStyle = "#fff";
    c.strokeStyle = `rgb(${FARBE})`;
    c.lineWidth = 1.5;
    const g = Math.min(3.5, Math.max(2, breiteB / 28)) * b.punkte;
    for (const q of b.alle) {
      if (!q.auf) continue;
      c.beginPath();
      c.rect(q.x - g, q.y - g, 2 * g, 2 * g);
      c.fill();
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  /** Punkte federn an ihren Platz zurück, gezogene folgen dem Zeiger. */
  function federn(b: Buchstabe, radius: number) {
    let bewegt = false;
    for (const p of b.alle) {
      let zx = p.hx;
      let zy = p.hy;
      if (griff?.b === b && zeiger) {
        const abstand = (p.hx - griff.x) ** 2 + (p.hy - griff.y) ** 2;
        const g = Math.exp(-abstand / (radius * radius * 0.35));
        zx += (zeiger.x - griff.x) * g;
        zy += (zeiger.y - griff.y) * g;
      }
      if (ruhig) {
        p.x = zx;
        p.y = zy;
        continue;
      }
      p.vx = (p.vx + (zx - p.x) * 0.16) * 0.8;
      p.vy = (p.vy + (zy - p.y) * 0.16) * 0.8;
      p.x += p.vx;
      p.y += p.vy;
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02) bewegt = true;
    }
    return bewegt;
  }

  function annaehern(b: Buchstabe, feld: "voll" | "punkte", ziel: number) {
    const vorher = b[feld];
    b[feld] += (ziel - vorher) * (ruhig ? 1 : 0.13);
    if (Math.abs(ziel - b[feld]) < 0.002) b[feld] = ziel;
    return b[feld] !== vorher;
  }

  function bild(jetzt: number) {
    anfrage = 0;
    start ??= jetzt;
    const t = ruhig ? 99 : (jetzt - start) / 1000;
    const radius = Math.max(70, Math.min(W, H) * 0.2);
    let bewegt = t < 3.2;
    c.clearRect(0, 0, W, H);

    // Hilfslinien
    c.strokeStyle = `rgba(${FARBE},.16)`;
    c.lineWidth = 1;
    linien.forEach((y, i) => {
      c.beginPath();
      c.moveTo(0, Math.round(y) + 0.5);
      c.lineTo(W * weich((t - i * 0.12) / 0.9), Math.round(y) + 0.5);
      c.stroke();
    });

    buchstaben.forEach((b, i) => {
      const offen = b === griff?.b || unterZeiger(b);
      if (federn(b, radius)) bewegt = true;
      if (annaehern(b, "voll", offen || t < 1.5 + i * 0.11 ? 0 : 1)) bewegt = true;
      if (annaehern(b, "punkte", offen && t > 0.9 ? 1 : 0)) bewegt = true;

      const pfad = umriss(b);
      if (b.voll > 0) {
        const ys = b.alle.map((q) => q.y);
        const unten = Math.max(...ys);
        const h = (unten - Math.min(...ys) + 4) * b.voll;
        c.save();
        c.beginPath();
        c.rect(0, unten + 2 - h, W, h);
        c.clip();
        c.fillStyle = `rgb(${FARBE})`;
        c.fill(pfad);
        c.restore();
      }

      const gezeichnet = weich((t - 0.3 - i * 0.09) / 1.2);
      if (gezeichnet > 0) {
        const laenge = (b.rechts - b.links + b.unten - b.oben) * 3.2;
        c.strokeStyle = `rgb(${FARBE})`;
        c.lineWidth = 1.5;
        c.lineJoin = "round";
        c.setLineDash(gezeichnet < 1 ? [laenge * gezeichnet, laenge] : []);
        c.stroke(pfad);
        c.setLineDash([]);
      }
      if (b.punkte > 0.01) punkteZeichnen(b);
    });

    if (bewegt || griff) weiter();
  }

  function weiter() {
    if (!anfrage) anfrage = requestAnimationFrame(bild);
  }

  function loslassen(e: PointerEvent) {
    griff = null;
    if (e.pointerType !== "mouse") zeiger = null;
    weiter();
  }

  const { signal } = abbruch;
  addEventListener(
    "pointermove",
    (e) => {
      zeiger = { x: e.clientX, y: e.clientY };
      weiter();
    },
    { signal },
  );
  addEventListener(
    "pointerdown",
    (e) => {
      zeiger = { x: e.clientX, y: e.clientY };
      const b = buchstaben.find(unterZeiger);
      if (b) griff = { b, ...zeiger };
      weiter();
    },
    { signal },
  );
  addEventListener("pointerup", loslassen, { signal });
  addEventListener("pointercancel", loslassen, { signal });
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      if (!griff) zeiger = null;
      weiter();
    },
    { signal },
  );
  addEventListener(
    "resize",
    () => {
      griff = null;
      aufbauen();
      weiter();
    },
    { signal },
  );

  aufbauen();
  weiter();
  return () => {
    abbruch.abort();
    cancelAnimationFrame(anfrage);
  };
}

/**
 * „JAM Agency“ zeichnet sich wie eine Konstruktionszeichnung auf und füllt sich.
 * Mit Maus oder Finger lassen sich die Buchstaben verformen.
 */
export function Bauzeichnung({ zusatz }: { zusatz: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!canvas.current || !c || !text.current) return;
    return starten(canvas.current, c, text.current);
  }, []);

  return (
    <>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 size-full cursor-crosshair touch-none"
      />
      <p
        ref={text}
        className="pointer-events-none invisible absolute text-[clamp(16px,1.7vw,26px)] leading-none whitespace-nowrap"
      >
        {zusatz}
      </p>
    </>
  );
}
