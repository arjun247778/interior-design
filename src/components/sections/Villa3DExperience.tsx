"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Move3d,
  Palette,
  RotateCcw,
} from "lucide-react";
import {
  buildArchitecturalVilla,
  type BuiltVilla,
  type FinishPalette,
} from "@/components/three/buildVilla";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface RoomStop {
  id: string;
  number: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  materials: string[];
  progress: number;
  ctaLabel: string;
  ctaHref: string;
}

const ROOM_STOPS: RoomStop[] = [
  {
    id: "approach",
    number: "01",
    label: "Approach",
    eyebrow: "Real-Time 3D Walkthrough · Live WebGL",
    title: "Spaces Shaped With Quiet Permanence",
    description:
      "Scroll slowly to fly into our real-time 3D architectural villa — watch the walnut pivot door open, glide through every room, or toggle 360° Free Explore.",
    materials: ["Live 3D WebGL", "Scroll Camera", "Interactive Finishes"],
    progress: 0,
    ctaLabel: "Book a Free Consultation",
    ctaHref: "/#contact",
  },
  {
    id: "threshold",
    number: "02",
    label: "Pivot Door",
    eyebrow: "Chapter 02 · Grand Threshold",
    title: "Entering Through The Walnut Portal",
    description:
      "The oversized American walnut pivot door swings open automatically as you approach, revealing warm limestone sconces and recessed cove light.",
    materials: ["Fluted Walnut", "Brushed Brass", "Bronze Glazing"],
    progress: 0.2,
    ctaLabel: "Explore Services",
    ctaHref: "/#services",
  },
  {
    id: "living",
    number: "03",
    label: "Living Salon",
    eyebrow: "Chapter 03 · Main Salon",
    title: "The Warm Bouclé Living Room",
    description:
      "Low-slung curved bouclé seating, monolithic travertine coffee table, floating brass ring chandelier, and bespoke impasto canvas artwork.",
    materials: ["Woven Bouclé", "Limewash Plaster", "Honed Travertine"],
    progress: 0.42,
    ctaLabel: "View Belgravia Salon",
    ctaHref: "/projects/belgravia-limestone-salon",
  },
  {
    id: "kitchen",
    number: "04",
    label: "Kitchen",
    eyebrow: "Chapter 04 · Culinary Core",
    title: "Calacatta Island & Fluted Walnut",
    description:
      "A monolithic veined marble waterfall island with warm under-counter LED glow, suspended brass pendants, and full-height walnut joinery.",
    materials: ["Calacatta Marble", "LED Toe-Kick", "American Walnut"],
    progress: 0.64,
    ctaLabel: "View Kitchen Project",
    ctaHref: "/projects/marylebone-travertine-kitchen",
  },
  {
    id: "portal",
    number: "05",
    label: "Garden Glass",
    eyebrow: "Chapter 05 · Indoor-Outdoor Axis",
    title: "Parting Bronze Sliding Doors",
    description:
      "Floor-to-ceiling bronze glass doors slide effortlessly apart as you glide toward the evening garden terrace and olive grove.",
    materials: ["Bronze Sliders", "Continuous Stone", "Sheer Linen"],
    progress: 0.82,
    ctaLabel: "See Before & After",
    ctaHref: "/#transformation",
  },
  {
    id: "poolside",
    number: "06",
    label: "Pool Terrace",
    eyebrow: "Chapter 06 · Twilight Sanctuary",
    title: "From Threshold To Reflecting Pool",
    description:
      "Mirror-still animated water, warm stone benches, and illuminated olive trees complete the turnkey residence — drag in 360° mode to look around.",
    materials: ["Mirror Pool", "Olive Grove", "Dusk Lighting"],
    progress: 1,
    ctaLabel: "Book a Free Consultation",
    ctaHref: "/#contact",
  },
];

const PALETTES: { id: FinishPalette; label: string; swatch: string }[] = [
  { id: "travertine", label: "Warm Travertine", swatch: "#D8CCBA" },
  { id: "walnut", label: "Smoked Walnut", swatch: "#6E4B32" },
  { id: "alabaster", label: "Alabaster Minimal", swatch: "#F5F3EF" },
];

export function Villa3DExperience() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [webglReady, setWebglReady] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [activeStop, setActiveStop] = useState(0);
  const [depthMeters, setDepthMeters] = useState(0);
  const [exploreMode, setExploreMode] = useState(false);
  const [palette, setPalette] = useState<FinishPalette>("travertine");

  // Mutable refs read inside 60fps requestAnimationFrame loop without re-renders
  const progressRef = useRef(0);
  const exploreRef = useRef(false);
  const villaRef = useRef<BuiltVilla | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    progressRef.current = clamped;
    setDepthMeters(Math.round(clamped * 44));

    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < ROOM_STOPS.length; i++) {
      const d = Math.abs(ROOM_STOPS[i].progress - clamped);
      if (d < bestDist) {
        bestDist = d;
        nearest = i;
      }
    }
    setActiveStop(nearest);
  });

  // Sync palette switches live into the Three.js materials
  useEffect(() => {
    villaRef.current?.applyPalette(palette);
  }, [palette]);

  // Sync Explore 360° mode toggle into OrbitControls
  useEffect(() => {
    exploreRef.current = exploreMode;
    const controls = controlsRef.current;
    const camera = cameraRef.current;
    if (!controls || !camera) return;

    if (exploreMode) {
      // Place orbit target gently ahead of the camera so rotation feels natural inside the room
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      controls.target.copy(camera.position).addScaledVector(forward, 5.2);
      controls.enabled = true;
      controls.update();
    } else {
      controls.enabled = false;
    }
  }, [exploreMode]);

  // Main Three.js Engine Setup
  useEffect(() => {
    if (prefersReduced || !canvasHostRef.current) return;
    const host = canvasHostRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.appendChild(renderer.domElement);

    const villa = buildArchitecturalVilla();
    villaRef.current = villa;
    villa.applyPalette("travertine");

    const camera = new THREE.PerspectiveCamera(
      52,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.15,
      140
    );
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.maxDistance = 28;
    controls.minDistance = 1.2;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.enabled = false;
    controlsRef.current = controls;

    // Continuous 3D Camera Position & LookAt Curves (guaranteed wall-free clearances!)
    const posCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 1.95, 16.8), // Exterior approach
        new THREE.Vector3(0, 1.85, 9.6), // Approaching pivot door
        new THREE.Vector3(-0.3, 1.82, 3.6), // Inside warm foyer
        new THREE.Vector3(1.6, 1.82, -1.8), // Living salon curving past sofa
        new THREE.Vector3(-1.35, 1.78, -8.2), // Open-plan facing Calacatta kitchen island
        new THREE.Vector3(0.15, 1.8, -12.6), // Threshold of sliding glass patio doors
        new THREE.Vector3(2.8, 2.35, -19.2), // Twilight poolside courtyard sanctuary
      ],
      false,
      "catmullrom",
      0.45
    );

    const lookCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 1.85, 2.0), // Looking straight into open doorway
        new THREE.Vector3(0, 1.8, 0.0), // Looking through foyer
        new THREE.Vector3(-1.8, 1.75, -2.5), // Glancing at sofa & abstract art
        new THREE.Vector3(1.2, 1.55, -8.8), // Panning toward glowing marble island
        new THREE.Vector3(1.6, 1.4, -12.0), // Looking across island to garden glass
        new THREE.Vector3(0.0, 1.2, -19.5), // Looking straight out over reflecting pool
        new THREE.Vector3(-0.5, 1.6, -9.0), // Turning warmly back toward glowing villa facade
      ],
      false,
      "catmullrom",
      0.45
    );

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    const currentPos = posCurve.getPoint(0);
    const currentLook = lookCurve.getPoint(0);
    camera.position.copy(currentPos);
    camera.lookAt(currentLook);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const waterPosAttr = villa.waterMesh.geometry.attributes
      .position as THREE.BufferAttribute;
    const baseArr = villa.waterBasePositions;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = progressRef.current;

      // Animate Grand Pivot Front Door swinging open smoothly as camera nears (z = +6)
      const doorOpen = THREE.MathUtils.clamp((p - 0.02) / 0.2, 0, 1);
      const doorEased = 1 - Math.pow(1 - doorOpen, 3);
      villa.pivotDoor.rotation.y = doorEased * 1.42;

      // Animate Rear Bronze Sliding Glass Patio Doors parting wide open (z = -13.2)
      const slideOpen = THREE.MathUtils.clamp((p - 0.58) / 0.24, 0, 1);
      const slideEased = 1 - Math.pow(1 - slideOpen, 3);
      villa.slidingDoorLeft.position.x = -1.0 - slideEased * 2.1;
      villa.slidingDoorRight.position.x = 1.0 + slideEased * 2.1;

      // Subtle organic breeze ripples on the twilight reflecting pool
      for (let i = 0; i < waterPosAttr.count; i++) {
        const bx = baseArr[i * 3];
        const bz = baseArr[i * 3 + 2];
        const wave =
          Math.sin(bx * 1.1 + t * 1.2) * 0.018 +
          Math.cos(bz * 0.9 + t * 0.95) * 0.014;
        waterPosAttr.setY(i, wave);
      }
      waterPosAttr.needsUpdate = true;

      // Subtle sway on brass pendant lights
      villa.pendantGroup.rotation.z = Math.sin(t * 0.7) * 0.004;

      if (exploreRef.current) {
        controls.update();
      } else {
        // Silky rail camera follow + subtle mouse parallax head-turn
        posCurve.getPointAt(p, desiredPos);
        lookCurve.getPointAt(p, desiredLook);

        desiredPos.x += mouseRef.current.x * 0.22;
        desiredPos.y -= mouseRef.current.y * 0.1;
        desiredLook.x += mouseRef.current.x * 0.55;
        desiredLook.y -= mouseRef.current.y * 0.28;

        currentPos.lerp(desiredPos, 0.085);
        currentLook.lerp(desiredLook, 0.085);

        camera.position.copy(currentPos);
        camera.lookAt(currentLook);
      }

      renderer.render(villa.scene, camera);
    };

    animate();
    setWebglReady(true);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      villa.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      villaRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, [prefersReduced]);

  const jumpToStop = (idx: number) => {
    setExploreMode(false);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + scrollable * ROOM_STOPS[idx].progress,
      behavior: "smooth",
    });
  };

  // Fallback for reduced motion or browsers without WebGL
  if (prefersReduced || webglError || !webglReady) {
    return (
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-dark text-on-dark">
        <Image
          src="/images/seq-01-exterior.jpg"
          alt="Luxury architectural twilight villa entrance"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/35 to-dark/50" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
          <span className="eyebrow-label text-gold-soft">Atelier Solène</span>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-light sm:text-7xl">
            Spaces Shaped With Quiet Permanence
          </h1>
          <div className="mt-8">
            <MagneticButton href="/#contact" variant="gold">
              Book a Free Consultation
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  const currentStop = ROOM_STOPS[activeStop];

  return (
    <section
      ref={containerRef}
      id="walkthrough"
      aria-label="Interactive 3D architectural villa walkthrough"
      className="relative h-[620vh] w-full bg-dark"
    >
      {/* Sticky Full-Screen 3D WebGL Viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-dark">
        {/* Live Three.js Canvas Host */}
        <div
          ref={canvasHostRef}
          className={`absolute inset-0 h-full w-full ${
            exploreMode ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        />

        {/* Soft Editorial Edge Vignettes (keep center 3D scene bright & clear) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0D0C0A]/75 via-transparent to-[#0D0C0A]/50"
        />

        {/* Top Gold Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[2px] bg-white/10"
        >
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
            className="h-full w-full bg-gold"
          />
        </div>

        {/* Top-Right 3D Controls Bar (Explore 360° + Finish Palette Switcher) */}
        <div className="absolute right-5 top-24 z-30 flex flex-wrap items-center justify-end gap-2.5 sm:right-8 lg:right-12">
          {/* Live Finish Palette Switcher */}
          <div className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#141311]/70 px-3 py-1.5 backdrop-blur-md sm:flex">
            <Palette
              className="mr-1 h-3.5 w-3.5 text-gold-soft"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {PALETTES.map((item) => {
              const selected = palette === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPalette(item.id)}
                  title={`Switch 3D material palette to ${item.label}`}
                  aria-pressed={selected}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-all ${
                    selected
                      ? "bg-gold/90 text-dark"
                      : "text-on-dark/75 hover:text-on-dark"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.swatch }}
                    className="h-2.5 w-2.5 rounded-full border border-black/25"
                  />
                  <span className="hidden lg:inline">{item.label.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Toggle 360° Free Orbit Mode */}
          <button
            type="button"
            onClick={() => setExploreMode((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] backdrop-blur-md transition-all ${
              exploreMode
                ? "border-gold bg-gold text-dark shadow-lg"
                : "border-gold/50 bg-[#141311]/72 text-gold-soft hover:border-gold hover:bg-gold/20"
            }`}
          >
            {exploreMode ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Resume Scroll Tour</span>
              </>
            ) : (
              <>
                <Move3d className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Explore 360°</span>
              </>
            )}
          </button>
        </div>

        {/* Free Explore Hint Badge */}
        <AnimatePresence>
          {exploreMode && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pointer-events-none absolute left-1/2 top-24 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-gold/40 bg-[#141311]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-soft backdrop-blur-md md:flex"
            >
              <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Drag to look around &middot; Scroll to zoom</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right-Side Interactive Room Rail */}
        <nav
          aria-label="3D walkthrough rooms"
          className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex lg:right-10"
        >
          {ROOM_STOPS.map((stop, idx) => {
            const isActive = idx === activeStop;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => jumpToStop(idx)}
                aria-label={`Fly camera to ${stop.label}`}
                className="group flex cursor-pointer items-center gap-3 text-right"
              >
                <span
                  className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 text-gold-soft opacity-100"
                      : "translate-x-1 text-on-dark/65 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {stop.number} {stop.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(184,149,88,0.85)]"
                      : "h-1.5 w-1.5 bg-white/45 group-hover:bg-gold-soft"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Synchronized Editorial Story Card */}
        {!exploreMode && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-7xl px-6 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStop.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                className="pointer-events-auto"
              >
                {activeStop === 0 ? (
                  <div className="max-w-2xl">
                    <span className="eyebrow-label text-gold-soft">
                      {currentStop.eyebrow}
                    </span>
                    <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5.25rem)] font-light leading-[0.98] tracking-[-0.02em] text-on-dark drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
                      {currentStop.title}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:text-base">
                      {currentStop.description}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <MagneticButton href={currentStop.ctaHref} variant="gold">
                        {currentStop.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </MagneticButton>
                      <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-on-dark/90">
                        <span>Scroll to fly inside</span>
                        <motion.span
                          animate={{ y: [0, 5, 0] }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold-soft/50 bg-dark/45 backdrop-blur-sm"
                        >
                          <ArrowDown
                            className="h-3.5 w-3.5 text-gold-soft"
                            strokeWidth={1.5}
                          />
                        </motion.span>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-md rounded-2xl border border-gold/30 bg-[#141311]/72 p-6 text-on-dark shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:max-w-lg sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow-label text-gold-soft">
                        {currentStop.eyebrow}
                      </span>
                      <span className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-on-dark/65">
                        {currentStop.number} / 0{ROOM_STOPS.length}
                      </span>
                    </div>
                    <h2 className="mt-3.5 font-serif text-3xl font-light leading-tight text-on-dark sm:text-4xl">
                      {currentStop.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-on-dark/85">
                      {currentStop.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentStop.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-soft"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/12 pt-4">
                      {activeStop === ROOM_STOPS.length - 1 ? (
                        <>
                          <MagneticButton
                            href={currentStop.ctaHref}
                            variant="gold"
                            className="px-5 py-2.5 text-[11px]"
                          >
                            {currentStop.ctaLabel}
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                          </MagneticButton>
                          <a
                            href="#stats"
                            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-on-dark/85 hover:text-gold-soft"
                          >
                            Continue Below
                            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </a>
                        </>
                      ) : (
                        <Link
                          href={currentStop.ctaHref}
                          className="group inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-on-dark hover:text-gold-soft"
                        >
                          {currentStop.ctaLabel}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.5}
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Live 3D Depth Readout */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute bottom-6 right-6 z-30 hidden items-center gap-3 rounded-full border border-white/15 bg-[#141311]/72 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-on-dark/90 backdrop-blur-md sm:flex lg:bottom-8 lg:right-10"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          <span className="tabular-nums text-gold-soft">
            {String(depthMeters).padStart(2, "0")}m
          </span>
          <span className="text-white/30">|</span>
          <span>{currentStop.label}</span>
        </div>
      </div>
    </section>
  );
}
