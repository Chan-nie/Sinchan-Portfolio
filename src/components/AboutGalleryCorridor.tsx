"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

interface AboutChapter {
  id: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  year: string;
  imageSrc: string;
  story: string;
  highlights: string[];
}

const CHAPTERS: AboutChapter[] = [
  {
    id: "ch-01",
    chapterLabel: "CHAPTER 01",
    title: "6th Grade · Where It Started",
    subtitle: "TYNKER · FIRST SPARK",
    year: "6th Grade",
    imageSrc: "/about/tynker.jpg",
    story:
      "My first taste of coding was through Tynker in 6th grade. I honestly had no idea where it would lead, but making little things and watching them actually work was pretty cool. That was probably the moment I realized I really liked creating things with technology.",
    highlights: ["Tynker visual logic", "First interactive toys & mini-games"],
  },
  {
    id: "ch-02",
    chapterLabel: "CHAPTER 02",
    title: "School Years · Getting Curious",
    subtitle: "KHAN ACADEMY · EXPERIMENTS",
    year: "School Years",
    imageSrc: "/about/KA.jpg",
    story:
      "From Tynker, I slowly found my way to Khan Academy and other little coding experiments. I wasn't exactly following some master plan to become a CSE student 😭, I was just curious and kept wanting to learn what I could make next.",
    highlights: ["Khan Academy coding sketches", "Curiosity-driven building"],
  },
  {
    id: "ch-03",
    chapterLabel: "CHAPTER 03",
    title: "2024 · Making It Official",
    subtitle: "B.TECH CSE · MAHE DUBAI",
    year: "2024",
    imageSrc: "/about/mahe-dxb.jpg",
    story:
      "Then came B.Tech CSE at MAHE Dubai. This was when coding went from something I did because I enjoyed it to something I actually started taking seriously. Somewhere between assignments, projects and way too much debugging, I started figuring out what I actually enjoy building.",
    highlights: ["B.Tech CSE at MAHE Dubai", "Systems, web & hands-on debugging"],
  },
  {
    id: "ch-04",
    chapterLabel: "CHAPTER 04",
    title: "2025 · More Than Just Coding",
    subtitle: "GDG MAHE DUBAI · COMMUNITY & WORKSHOPS",
    year: "2025",
    imageSrc: "/about/workshop-gdg.jpeg",
    story:
      "Joining GDG MAHE Dubai introduced me to a whole new side of tech. From writing content to helping with events and co-leading a Git & GitHub workshop, I got to learn, create and work with some really cool people along the way.",
    highlights: ["Co-led Git & GitHub workshop", "Event support & community writing"],
  },
  {
    id: "ch-05",
    chapterLabel: "CHAPTER 05",
    title: "2026 · Taking Things Further",
    subtitle: "FLYRANK · FRONT-END AI ENGINEERING",
    year: "2026",
    imageSrc: "/about/dashboard.jpg",
    story:
      "I recently got to step into my first real AI + frontend internship at FlyRank. It was a chance to take everything I'd been learning and put it to work, while figuring out what kind of developer I actually want to become. Still exploring, still learning, still building and that's probably my favourite part.",
    highlights: ["Front-end AI Engineering intern", "Capstones, shipping & iteration"],
  },
  {
    id: "ch-07",
    chapterLabel: "CHAPTER 07",
    title: "Hackathons & Research",
    subtitle: "ICNGCT 2026 · COMPETITIVE BUILD & STUDY",
    year: "2026",
    imageSrc: "/about/Sinchan Suvarna.png",
    story:
      "From presenting empirical research on Generative AI in higher education at ICNGCT 2026 to late-night hackathons and competitive programming runs like IEEEXtreme 2.0, building under constraints sharpens how fast I test ideas and collaborate.",
    highlights: ["ICNGCT 2026 paper on GenAI in higher ed", "Hackathons & IEEEXtreme 2.0"],
  },
];

const R = 18;
const RIN = 12.2;
const H = 6.2;
const PW = 1.36;
const PH = (PW * 763) / 567;
const PY = 1.95;
const STEP = (Math.PI * 2) / 36;

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

interface WallSlot {
  key: string;
  chapterIndex: number;
  angle: number;
  isOuter: boolean;
  focusPose: Pose;
  mesh: THREE.Mesh;
}

function makeVerticalGradient(stops: [number, string][]) {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  stops.forEach(([pos, col]) => grad.addColorStop(pos, col));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorGradient() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  const innerPx = (512 * RIN) / R;
  const grad = ctx.createRadialGradient(512, 512, innerPx, 512, 512, 512);
  grad.addColorStop(0, "#151936");
  grad.addColorStop(0.55, "#090b18");
  grad.addColorStop(1, "#120e24");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture(innerRgba: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.35, innerRgba);
  grad.addColorStop(1, "rgba(7,8,18,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStarfieldPoints(count = 420) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#f4f2ff"),
    new THREE.Color("#a8c7fa"),
    new THREE.Color("#e8b4b8"),
  ];

  for (let i = 0; i < count; i++) {
    const radius = RIN + 0.4 + Math.random() * (R - RIN - 0.8);
    const theta = Math.random() * Math.PI * 2;
    const y = 0.25 + Math.random() * (H - 0.5);

    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * radius;

    const col = palette[i % palette.length];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.065,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  });

  return new THREE.Points(geo, mat);
}

function makeLabelTexture(ch: AboutChapter) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 260;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 640, 260);
  ctx.fillStyle = "#f4f2ff";
  ctx.font = '500 52px "Newsreader", Georgia, serif';
  ctx.fillText(ch.title.slice(0, 24), 28, 82);
  ctx.font = 'italic 400 44px "Newsreader", Georgia, serif';
  ctx.fillStyle = "#a8c7fa";
  ctx.fillText(ch.subtitle, 28, 146);
  ctx.font = '400 28px "DM Mono", ui-monospace, monospace';
  ctx.fillStyle = "#e8b4b8";
  ctx.fillText(`${ch.chapterLabel} · ${ch.year}`, 28, 212);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapAngleNear(target: number, reference: number) {
  let diff = target - reference;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return reference + diff;
}

export default function AboutGalleryCorridor() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const flyerRef = useRef<HTMLDivElement | null>(null);

  const [viewMode, setViewMode] = useState<"gallery" | "list">("gallery");
  const [selectedChapter, setSelectedChapter] = useState<AboutChapter | null>(null);
  const [pageVisible, setPageVisible] = useState(false);
  const [detailsShown, setDetailsShown] = useState(false);
  const [focusedLabel, setFocusedLabel] = useState<string | null>(null);
  const [isSmall, setIsSmall] = useState(false);
  const [inView, setInView] = useState(false);

  const isSmallRef = useRef(false);
  const inViewRef = useRef(false);
  const viewModeRef = useRef<"gallery" | "list">("gallery");
  const selectedRef = useRef<AboutChapter | null>(null);

  const walkOffset = useMemo(() => {
    if (typeof window === "undefined") return 0.14;
    const portraitSmall =
      window.innerWidth <= 819 ||
      (window.matchMedia("(orientation: portrait)").matches && window.innerWidth <= 1100);
    return portraitSmall ? 0.14 + 0.9 * STEP : 0.14;
  }, []);

  const getWalkPose = (th: number, small: boolean): Pose => ({
    th,
    r: small ? 15.4 : 15.6,
    yaw: small ? -0.42 : -0.3,
    y: small ? 1.9 : 1.92,
    pitch: small ? -0.1 : -0.12,
  });

  const simRef = useRef({
    targetTh: 0.14,
    currentTh: 0.14,
    dragging: false,
    dragMoved: false,
    pointerDownPos: { x: 0, y: 0 },
    pointerDownTh: 0.14,
    activeFocus: null as WallSlot | null,
    glide: null as {
      from: Pose;
      to: Pose;
      elapsed: number;
      duration: number;
      onDone?: () => void;
    } | null,
    slots: [] as WallSlot[],
    camera: null as THREE.PerspectiveCamera | null,
  });

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    selectedRef.current = selectedChapter;
  }, [selectedChapter]);

  useEffect(() => {
    const mq = window.matchMedia(
      "(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)"
    );
    const updateSmall = () => {
      setIsSmall(mq.matches);
      isSmallRef.current = mq.matches;
    };
    updateSmall();
    mq.addEventListener("change", updateSmall);

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setInView(visible);
        inViewRef.current = visible;
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);

    return () => {
      mq.removeEventListener("change", updateSmall);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070812");
    scene.fog = new THREE.FogExp2("#070812", 0.032);

    const w = mount.clientWidth || window.innerWidth;
    const h = mount.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(w < h ? 70 : 56, w / h, 0.05, 100);
    simRef.current.camera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xa8c7fa, 0x241638, 1.35));
    scene.add(new THREE.AmbientLight(0x1b2144, 0.7));

    const stars = makeStarfieldPoints(420);
    scene.add(stars);

    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeVerticalGradient([
          [0, "#121026"],
          [0.25, "#0b0e21"],
          [0.7, "#0d1129"],
          [1, "#19122b"],
        ]),
        side: THREE.BackSide,
      })
    );
    outerWall.position.y = H / 2;
    scene.add(outerWall);

    const innerPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeVerticalGradient([
          [0, "#161129"],
          [0.35, "#0d122b"],
          [0.8, "#090c1c"],
          [1, "#19132e"],
        ]),
        side: THREE.FrontSide,
      })
    );
    innerPillar.position.y = H / 2;
    scene.add(innerPillar);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ map: makeFloorGradient() })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const ceiling = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ color: "#060710", side: THREE.BackSide })
    );
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = H;
    scene.add(ceiling);

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const haloTex = makeGlowTexture("rgba(168,199,250,0.22)");
    const shadowTex = makeGlowTexture("rgba(232,180,184,0.16)");
    const labelTexList = CHAPTERS.map((ch) => makeLabelTexture(ch));
    const slots: WallSlot[] = [];

    const buildPrintGroup = (
      ch: AboutChapter,
      chapterIndex: number,
      angle: number,
      isOuter: boolean
    ) => {
      const group = new THREE.Group();
      const radius = isOuter ? R - 0.02 : RIN + 0.02;
      group.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      if (isOuter) {
        group.lookAt(0, 0, 0);
      } else {
        group.lookAt(group.position.x * 2, 0, group.position.z * 2);
      }

      const halo = new THREE.Mesh(
        new THREE.PlaneGeometry(PW * 2.1, PH * 1.75),
        new THREE.MeshBasicMaterial({
          map: haloTex,
          transparent: true,
          depthWrite: false,
          fog: true,
        })
      );
      halo.position.set(0, PY + 0.05, 0.005);
      group.add(halo);

      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(PW * 1.25, PH * 1.18),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          fog: true,
        })
      );
      shadow.position.set(0.05, PY - 0.06, 0.01);
      group.add(shadow);

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06),
        new THREE.MeshBasicMaterial({ color: "#b5676d" })
      );
      frame.position.set(0, PY, 0.045);
      group.add(frame);

      const tex = loader.load(ch.imageSrc);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;

      const printMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(PW, PH),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      printMesh.position.set(0, PY, 0.077);
      group.add(printMesh);

      const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640),
        new THREE.MeshBasicMaterial({
          map: labelTexList[chapterIndex],
          transparent: true,
          depthWrite: false,
        })
      );
      labelMesh.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
      group.add(labelMesh);

      scene.add(group);

      const small = isSmallRef.current;
      const focusPose: Pose = isOuter
        ? {
            th: angle,
            r: R - (small ? 5.2 : 4.26),
            yaw: Math.PI / 2,
            y: PY - (small ? 1.05 : 0.52),
            pitch: 0,
          }
        : {
            th: angle,
            r: RIN + (small ? 5.2 : 4.26),
            yaw: -Math.PI / 2,
            y: PY - (small ? 1.05 : 0.52),
            pitch: 0,
          };

      const slot: WallSlot = {
        key: `${isOuter ? "o" : "i"}-${angle.toFixed(4)}`,
        chapterIndex,
        angle,
        isOuter,
        focusPose,
        mesh: printMesh,
      };
      printMesh.userData.slot = slot;
      slots.push(slot);
    };

    for (let s = 0; s < 36; s++) {
      buildPrintGroup(
        CHAPTERS[s % CHAPTERS.length],
        s % CHAPTERS.length,
        (s * Math.PI * 2) / 36,
        true
      );
    }
    for (let k = 0; k < 24; k++) {
      const idx = (k + 4) % CHAPTERS.length;
      buildPrintGroup(CHAPTERS[idx], idx, ((k + 0.5) * Math.PI * 2) / 24, false);
    }
    simRef.current.slots = slots;

    const applyPose = (p: Pose) => {
      camera.position.set(Math.cos(p.th) * p.r, p.y, Math.sin(p.th) * p.r);
      const tx = -Math.sin(p.th);
      const tz = Math.cos(p.th);
      const nx = Math.cos(p.th);
      const nz = Math.sin(p.th);
      const dx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx;
      const dz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
      camera.lookAt(
        camera.position.x + dx,
        camera.position.y + p.pitch,
        camera.position.z + dz
      );
    };

    const startTh = walkOffset;
    simRef.current.targetTh = startTh;
    simRef.current.currentTh = startTh;
    applyPose(getWalkPose(startTh, isSmallRef.current));

    const onResize = () => {
      if (!mount) return;
      const nw = mount.clientWidth || window.innerWidth;
      const nh = mount.clientHeight || window.innerHeight;
      camera.fov = nw < nh ? 70 : 56;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let prev = performance.now();
    const renderLoop = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const sim = simRef.current;

      stars.rotation.y += dt * 0.018;

      if (sim.glide) {
        sim.glide.elapsed += dt;
        const rawT = Math.min(1, sim.glide.elapsed / sim.glide.duration);
        const eTh = 1 - Math.pow(1 - rawT, 4);
        const eYaw = 1 - Math.pow(1 - rawT, 2);
        const eRest = 1 - Math.pow(1 - rawT, 3);

        const pose: Pose = {
          th: sim.glide.from.th + (sim.glide.to.th - sim.glide.from.th) * eTh,
          yaw: sim.glide.from.yaw + (sim.glide.to.yaw - sim.glide.from.yaw) * eYaw,
          r: sim.glide.from.r + (sim.glide.to.r - sim.glide.from.r) * eRest,
          y: sim.glide.from.y + (sim.glide.to.y - sim.glide.from.y) * eRest,
          pitch:
            sim.glide.from.pitch + (sim.glide.to.pitch - sim.glide.from.pitch) * eRest,
        };
        sim.currentTh = pose.th;
        applyPose(pose);

        if (rawT >= 1) {
          const done = sim.glide.onDone;
          sim.glide = null;
          if (done) done();
        }
      } else if (!sim.activeFocus) {
        sim.currentTh += (sim.targetTh - sim.currentTh) * (1 - Math.exp(-dt / 0.36));
        applyPose(getWalkPose(sim.currentTh, isSmallRef.current));
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(renderLoop);
    };
    raf = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [walkOffset]);

  const startGlideToSlot = (slot: WallSlot) => {
    const sim = simRef.current;
    const cam = sim.camera;
    if (!cam) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrappedTh = wrapAngleNear(slot.focusPose.th, sim.currentTh);
    const targetPose: Pose = { ...slot.focusPose, th: wrappedTh };
    const fromPose: Pose = {
      th: sim.currentTh,
      r: Math.hypot(cam.position.x, cam.position.z),
      yaw: sim.activeFocus
        ? sim.activeFocus.focusPose.yaw
        : isSmallRef.current
        ? -0.42
        : -0.3,
      y: cam.position.y,
      pitch: sim.activeFocus ? 0 : isSmallRef.current ? -0.1 : -0.12,
    };

    sim.activeFocus = slot;
    setFocusedLabel(CHAPTERS[slot.chapterIndex].title);

    if (reduced) {
      sim.currentTh = targetPose.th;
      sim.targetTh = targetPose.th + walkOffset;
      return;
    }

    sim.glide = {
      from: fromPose,
      to: targetPose,
      elapsed: 0,
      duration: 0.95,
    };
  };

  const stepBackToWalk = () => {
    const sim = simRef.current;
    const cam = sim.camera;
    if (!cam || !sim.activeFocus) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nextWalkTh = sim.currentTh + walkOffset;
    sim.targetTh = nextWalkTh;

    if (reduced) {
      sim.activeFocus = null;
      setFocusedLabel(null);
      sim.currentTh = nextWalkTh;
      return;
    }

    const fromPose: Pose = {
      th: sim.currentTh,
      r: Math.hypot(cam.position.x, cam.position.z),
      yaw: sim.activeFocus.focusPose.yaw,
      y: cam.position.y,
      pitch: 0,
    };
    const toPose = getWalkPose(nextWalkTh, isSmallRef.current);

    sim.glide = {
      from: fromPose,
      to: toPose,
      elapsed: 0,
      duration: 0.95,
      onDone: () => {
        sim.activeFocus = null;
        setFocusedLabel(null);
      },
    };
  };

  const openChapterWithFlyer = (ch: AboutChapter, sourceEl?: HTMLElement | null) => {
    setSelectedChapter(ch);
    setPageVisible(true);
    setDetailsShown(false);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDetailsShown(true);
      return;
    }

    requestAnimationFrame(() => {
      const flyer = flyerRef.current;
      const rect = sourceEl?.getBoundingClientRect();
      if (flyer && rect) {
        flyer.style.left = `${rect.left}px`;
        flyer.style.top = `${rect.top}px`;
        flyer.style.width = `${rect.width}px`;
        flyer.style.height = `${rect.height}px`;
        flyer.style.opacity = "1";

        const destX = isSmallRef.current
          ? Math.max(20, (window.innerWidth - 320) / 2)
          : window.innerWidth * 0.14;
        const destY = isSmallRef.current ? 84 : 110;
        const destW = 320;

        const anim = flyer.animate(
          [
            { transform: "translate3d(0,0,0) scale(1)", opacity: 1 },
            {
              transform: `translate3d(${destX - rect.left}px, ${destY - rect.top}px, 0) scale(${
                destW / Math.max(1, rect.width)
              })`,
              opacity: 0.95,
            },
          ],
          {
            duration: 300,
            easing: "cubic-bezier(.25,.75,.25,1)",
            fill: "forwards",
          }
        );
        anim.onfinish = () => {
          flyer.style.opacity = "0";
        };
      }

      window.setTimeout(() => {
        setDetailsShown(true);
      }, 1000);
    });
  };

  const closeChapterPage = () => {
    setPageVisible(false);
    setDetailsShown(false);
    window.setTimeout(() => {
      setSelectedChapter(null);
      const sim = simRef.current;
      const nearestOuter = sim.slots
        .filter((s) => s.isOuter)
        .reduce((best, cur) =>
          Math.abs(wrapAngleNear(cur.angle, sim.currentTh) - sim.currentTh) <
          Math.abs(wrapAngleNear(best.angle, sim.currentTh) - sim.currentTh)
            ? cur
            : best
        );
      if (nearestOuter) {
        startGlideToSlot(nearestOuter);
      }
    }, 300);
  };

  const stepSlot = (dir: 1 | -1) => {
    if (simRef.current.activeFocus) {
      stepBackToWalk();
      return;
    }
    const sim = simRef.current;
    sim.targetTh =
      (Math.round((sim.targetTh - walkOffset) / STEP) - dir) * STEP + walkOffset;
  };

  const handleRayClick = (clientX: number, clientY: number, el: HTMLDivElement) => {
    const cam = simRef.current.camera;
    if (!cam) return;

    const rect = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, cam);

    const targets = simRef.current.slots.map((s) => s.mesh);
    const hits = raycaster.intersectObjects(targets, false);

    if (hits.length > 0) {
      const hitSlot = hits[0].object.userData.slot as WallSlot | undefined;
      if (!hitSlot) return;
      if (simRef.current.activeFocus && simRef.current.activeFocus.key === hitSlot.key) {
        openChapterWithFlyer(CHAPTERS[hitSlot.chapterIndex]);
      } else {
        startGlideToSlot(hitSlot);
      }
    } else if (simRef.current.activeFocus) {
      stepBackToWalk();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!inViewRef.current) return;
      if (e.key === "Escape") {
        if (selectedRef.current) closeChapterPage();
        else if (simRef.current.activeFocus) stepBackToWalk();
      }
      if (selectedRef.current || viewModeRef.current === "list") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepSlot(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepSlot(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const isOverlayOpen = viewMode === "list" || Boolean(selectedChapter);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Story Gallery"
      className="relative h-screen w-full overflow-hidden bg-[#070812] text-[#f4f2ff] select-none"
      style={{ fontFamily: '"Newsreader", Georgia, serif' }}
    >
      {/* Top Bar */}
      <header
        className={`absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 transition-colors duration-300 md:px-8 ${
          isOverlayOpen
            ? "border-b border-[#f4f2ff]/15 bg-[#0a0c1a]/95 backdrop-blur-md"
            : "bg-transparent"
        } ${isSmall ? "h-[52px]" : "h-[60px]"}`}
      >
        <div className="flex items-center gap-6">
          {!isSmall && (
            <nav className="flex items-center gap-5 text-[13.5px] text-[#f4f2ff]">
              <button
                type="button"
                onClick={() => {
                  setViewMode("gallery");
                  if (selectedChapter) closeChapterPage();
                }}
                className="min-h-[24px] opacity-80 transition hover:text-[#a8c7fa] hover:opacity-100"
              >
                Corridor
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className="min-h-[24px] opacity-80 transition hover:text-[#a8c7fa] hover:opacity-100"
              >
                Chapters
              </button>
              <a
                href="#projects"
                className="min-h-[24px] opacity-80 transition hover:text-[#a8c7fa] hover:opacity-100"
              >
                Archive
              </a>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span
            className="hidden rounded-full border border-[#a8c7fa]/30 bg-[#0d1129]/70 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-[#a8c7fa] sm:inline-block"
            style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
          >
            COSMIC ARCHIVE · 2020–2026
          </span>
        </div>
      </header>

      {/* 3D WebGL Gallery Stage */}
      <div
        ref={canvasMountRef}
        onWheel={(e) => {
          if (!inView || isOverlayOpen) return;
          e.preventDefault();
          if (simRef.current.activeFocus) {
            stepBackToWalk();
            return;
          }
          const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
          simRef.current.targetTh -= delta * 0.0016;
        }}
        onPointerDown={(e) => {
          if (isOverlayOpen) return;
          const sim = simRef.current;
          sim.dragging = true;
          sim.dragMoved = false;
          sim.pointerDownPos = { x: e.clientX, y: e.clientY };
          sim.pointerDownTh = sim.targetTh;
        }}
        onPointerMove={(e) => {
          const sim = simRef.current;
          if (!sim.dragging || isOverlayOpen) return;
          const dx = e.clientX - sim.pointerDownPos.x;
          const dy = e.clientY - sim.pointerDownPos.y;
          if (Math.hypot(dx, dy) > 6) {
            sim.dragMoved = true;
            if (sim.activeFocus) {
              stepBackToWalk();
              return;
            }
            const factor = isSmallRef.current ? 0.0042 : 0.0022;
            const move = Math.abs(dx) > Math.abs(dy) ? dx : dy;
            sim.targetTh = sim.pointerDownTh + move * factor;
          }
        }}
        onPointerUp={(e) => {
          const sim = simRef.current;
          if (!sim.dragging) return;
          const wasClick = !sim.dragMoved;
          sim.dragging = false;
          if (wasClick && !isOverlayOpen) {
            handleRayClick(e.clientX, e.clientY, e.currentTarget);
          }
        }}
        className={`absolute inset-0 z-10 cursor-grab active:cursor-grabbing ${
          inView ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
        style={{ touchAction: isSmall ? "pan-y" : "none" }}
      />

      {/* Gallery HUD */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
          isOverlayOpen || !inView ? "invisible opacity-0" : "visible opacity-100"
        }`}
      >
        {/* Bottom-right stack: Cosmic Glass Hint Card + Gallery/List Toggle */}
        <div
          className={`absolute flex flex-col items-end gap-2.5 ${
            isSmall ? "bottom-7 right-4" : "bottom-7 right-7"
          }`}
          style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
        >
          <div className="rounded-2xl border border-[#a8c7fa]/20 bg-[#0d1129]/75 px-4 py-2 text-right text-[11px] uppercase leading-[1.6] tracking-[0.12em] text-[#f4f2ff]/90 shadow-[0_12px_34px_-10px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/10 backdrop-blur-xl">
            {focusedLabel ? (
              <>
                <div>Click the frame to read chapter</div>
                <div>Esc or click away to step back</div>
              </>
            ) : (
              <>
                <div>Scroll or drag to orbit corridor</div>
                <div>Click a frame to zoom in</div>
              </>
            )}
          </div>

          <div className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-[#a8c7fa]/30 bg-[#0d1129]/85 p-0.5 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              className={`min-h-[24px] rounded-full px-3.5 text-[11px] tracking-[0.12em] transition ${
                viewMode === "gallery"
                  ? "bg-[#a8c7fa] text-[#070812] font-medium"
                  : "text-[#f4f2ff]/80 hover:text-[#f4f2ff]"
              }`}
            >
              GALLERY
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`min-h-[24px] rounded-full px-3.5 text-[11px] tracking-[0.12em] transition ${
                viewMode === "list"
                  ? "bg-[#a8c7fa] text-[#070812] font-medium"
                  : "text-[#f4f2ff]/80 hover:text-[#f4f2ff]"
              }`}
            >
              LIST
            </button>
          </div>
        </div>

        {/* Bottom-left Caption */}
        <div className="absolute bottom-7 left-6 z-20 flex flex-wrap items-end gap-6">
          <div>
            <div
              className="mb-2.5 inline-flex items-center rounded-full border border-[#e8b4b8]/25 bg-[#0d1129]/75 px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-[#e8b4b8] shadow-[0_10px_28px_-8px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/10 backdrop-blur-xl"
              style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
            >
              {focusedLabel ? `FOCUSED · ${focusedLabel}` : "ORBITING THE ARCHIVE"}
            </div>
            <h2
              className="origin-bottom-left scale-x-[0.88] text-[clamp(44px,9vw,136px)] font-semibold uppercase leading-[0.84] tracking-[0.005em] text-[#a8c7fa]"
              style={{ fontFamily: '"Oswald", "Arial Narrow", sans-serif' }}
            >
              MY STORY
            </h2>
          </div>
        </div>
      </div>

      {/* List View */}
      {viewMode === "list" && !selectedChapter && (
        <div className="absolute inset-0 z-20 overflow-y-auto bg-[#070812] px-6 pb-20 pt-[104px] text-[#f4f2ff] md:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex items-center justify-between">
              <h2
                className="text-[36px] font-semibold uppercase tracking-[0.02em] text-[#a8c7fa]"
                style={{ fontFamily: '"Oswald", "Arial Narrow", sans-serif' }}
              >
                MY STORY — ALL CHAPTERS
              </h2>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                className="rounded-full border border-[#a8c7fa]/40 bg-[#0d1129] px-4 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#f4f2ff] transition hover:border-[#a8c7fa] hover:text-[#a8c7fa]"
                style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
              >
                BACK TO CORRIDOR
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={(e) => openChapterWithFlyer(ch, e.currentTarget)}
                  className="group text-left"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#f4f2ff]/15 bg-[#0d1129] p-2 shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[#a8c7fa]/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ch.imageSrc}
                      alt={ch.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 text-[15px] font-medium text-[#f4f2ff]">{ch.title}</div>
                  <div className="text-[13px] italic text-[#a8c7fa]">{ch.subtitle}</div>
                  <div
                    className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#e8b4b8]"
                    style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
                  >
                    {ch.chapterLabel} · {ch.year}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Flying Image Transition Element */}
      <div
        ref={flyerRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-50 overflow-hidden border border-[#a8c7fa]/30 bg-[#0d1129] opacity-0 shadow-2xl"
      >
        {selectedChapter && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={selectedChapter.imageSrc}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Chapter Detail Overlay */}
      {selectedChapter && (
        <div
          className={`absolute inset-0 z-30 overflow-y-auto bg-[#070812] pb-16 pt-24 text-[#f4f2ff] transition-opacity duration-300 ${
            pageVisible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[360px_1fr] md:px-12">
            <div className="md:sticky md:top-24 md:self-start">
              <button
                type="button"
                onClick={closeChapterPage}
                className="mb-4 text-[11px] uppercase tracking-[0.12em] text-[#a8c7fa] hover:underline"
                style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
              >
                ← BACK TO GALLERY
              </button>

              <div
                className="aspect-[3/4.08] w-full max-w-[360px] overflow-hidden border border-[#a8c7fa]/25 bg-[#0d1129]"
                style={{
                  boxShadow: "0 0 0 10px #0d1129, 0 16px 40px rgba(0,0,0,0.7)",
                }}
              >
                <img
                  src={selectedChapter.imageSrc}
                  alt={selectedChapter.title}
                  className={`h-full w-full object-cover transition-opacity duration-200 ${
                    detailsShown ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>

            <div
              className={`flex flex-col gap-5 transition-opacity duration-150 ${
                detailsShown ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[#e8b4b8]"
                style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
              >
                {selectedChapter.chapterLabel} · {selectedChapter.year}
              </div>

              <h2
                className="text-[38px] font-semibold uppercase leading-none text-[#a8c7fa] md:text-[46px]"
                style={{ fontFamily: '"Oswald", "Arial Narrow", sans-serif' }}
              >
                {selectedChapter.title}
              </h2>

              <div className="text-[19px] italic text-[#f4f2ff]/75">
                {selectedChapter.subtitle}
              </div>

              <p className="max-w-xl text-[16px] leading-[1.65] text-[#f4f2ff]/90">
                {selectedChapter.story}
              </p>

              <div className="mt-2 flex flex-wrap gap-2.5">
                {selectedChapter.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-[#a8c7fa]/30 bg-[#121736] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.08em] text-[#f4f2ff]"
                    style={{ fontFamily: '"DM Mono", ui-monospace, monospace' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}