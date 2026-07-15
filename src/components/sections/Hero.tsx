"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronRight, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Layer 1 & 2: Background & Volumetric Environment
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);

  // PROLOGUE STAGE: Full-Screen Black Curtain & Red Nitro High-Speed Pass (Ato 0)
  const prologueOverlayRef = useRef<HTMLDivElement>(null);
  const prologueNeonGlowRef = useRef<HTMLDivElement>(null);
  const sidePassWrapperRef = useRef<HTMLDivElement>(null);
  const turboFlameRef = useRef<HTMLDivElement>(null);
  const nitroSparksRef = useRef<HTMLDivElement>(null);
  const airWarpStreakRef = useRef<HTMLDivElement>(null);

  // STAGE 3: Final 3/4 Hero Car Object & Physics
  const carObjectWrapperRef = useRef<HTMLDivElement>(null);
  const carSuspensionRef = useRef<HTMLDivElement>(null);
  const carShadowRef = useRef<HTMLDivElement>(null);
  const underglowRef = useRef<HTMLDivElement>(null);
  const frontWheelRef = useRef<HTMLDivElement>(null);
  const rearWheelRef = useRef<HTMLDivElement>(null);
  const bodySheenRef = useRef<HTMLDivElement>(null);
  const brakeDiscGlowRef = useRef<HTMLDivElement>(null);
  const headlightBeamRef = useRef<HTMLDivElement>(null);

  // HUD & Telemetry
  const ecuLineRef = useRef<HTMLDivElement>(null);
  const hudContainerRef = useRef<HTMLDivElement>(null);
  const redlineAlertRef = useRef<HTMLDivElement>(null);
  const foregroundParticlesRef = useRef<HTMLDivElement>(null);

  // Typography
  const titleAlemRef = useRef<HTMLSpanElement>(null);
  const titleRedlineRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const primaryBtnRef = useRef<HTMLDivElement>(null);
  const secondaryBtnRef = useRef<HTMLDivElement>(null);

  const [rpmDisplay, setRpmDisplay] = useState(0);

  useEffect(() => {
    if (!containerRef.current || !carObjectWrapperRef.current) return;

    // --- SETUP FULL MULTI-ANGLE CINEMATIC PROLOGUE (0.0s) ---
    gsap.set(prologueOverlayRef.current, { opacity: 1 });
    gsap.set(prologueNeonGlowRef.current, { opacity: 0, scale: 0.8 });

    gsap.set(bgLayerRef.current, { scale: 1.1, opacity: 0 });
    gsap.set(ambientLightRef.current, { opacity: 0 });
    gsap.set(foregroundParticlesRef.current, { opacity: 0 });

    // ATO 0: Side Pass Car waiting far left (-140%)
    gsap.set(sidePassWrapperRef.current, {
      x: "-140vw",
      y: 20,
      scale: 1.25,
      opacity: 1,
    });
    gsap.set(turboFlameRef.current, { scaleX: 0, opacity: 0 });
    gsap.set(nitroSparksRef.current, { scaleX: 0, opacity: 0 });
    gsap.set(airWarpStreakRef.current, { scaleX: 0, opacity: 0 });

    // ATO 3: Final 3/4 Hero Car hidden initially
    gsap.set(carObjectWrapperRef.current, {
      x: 450,
      y: -5,
      scale: 1.12,
      opacity: 0,
      rotationY: -12,
    });

    gsap.set(carShadowRef.current, { scaleX: 0.5, opacity: 0 });
    gsap.set(underglowRef.current, { opacity: 0, scale: 0.5 });
    gsap.set(brakeDiscGlowRef.current, { opacity: 0 });
    gsap.set(headlightBeamRef.current, { opacity: 0 });
    gsap.set(bodySheenRef.current, { x: "-150%", opacity: 0 });

    // HUD & Interface hidden
    gsap.set(ecuLineRef.current, { scaleX: 0, opacity: 0, transformOrigin: "left center" });
    gsap.set(hudContainerRef.current, { opacity: 0, scale: 0.95 });
    gsap.set(redlineAlertRef.current, { opacity: 0, scale: 0.85 });

    gsap.set(
      [
        titleAlemRef.current,
        subtitleRef.current,
        primaryBtnRef.current,
        secondaryBtnRef.current,
      ],
      { opacity: 0, y: 35 }
    );
    gsap.set(titleRedlineRef.current, {
      opacity: 0,
      scale: 1.3,
      filter: "blur(12px)",
    });

    const masterTl = gsap.timeline();

    // =========================================================================
    // ATO 0 (0.0s -> 2.6s): FULL PITCH BLACK SCREEN + RED NEON + NITRO CAR PASS
    // =========================================================================
    masterTl
      // Red Neon Background wakes up inside pure black screen
      .to(prologueNeonGlowRef.current, {
        opacity: 0.85,
        scale: 1.15,
        duration: 1.1,
        ease: "power2.out",
      }, 0.1)
      // Air warp streak ignites across screen
      .to(airWarpStreakRef.current, {
        scaleX: 1,
        opacity: 0.9,
        duration: 0.5,
        ease: "power2.inOut",
      }, 0.25)
      // Side profile car glides across full screen slower over 2.2s
      .to(sidePassWrapperRef.current, {
        x: "145vw",
        duration: 2.2,
        ease: "power1.inOut",
      }, 0.35)
      // Red Nitro Plasma & Afterburner Trail blasting out rear exhaust
      .to(turboFlameRef.current, {
        scaleX: 2.8,
        opacity: 1,
        duration: 0.85,
      }, 0.45)
      .to(nitroSparksRef.current, {
        scaleX: 1.8,
        opacity: 1,
        duration: 0.75,
      }, 0.5)
      // Screen rumble as car passes center
      .to(containerRef.current, {
        x: -8,
        y: 5,
        duration: 0.08,
        yoyo: true,
        repeat: 3,
      }, 1.35)
      // ONLY AFTER car has completely disappeared off the right edge (2.6s), open curtain to reveal website!
      .to(prologueOverlayRef.current, {
        opacity: 0,
        duration: 0.95,
        ease: "power2.inOut",
      }, 2.6);

    // =========================================================================
    // ATO 1 (3.0s -> 5.1s): ECU AWAKENING & TENSION BUILD TO REDLINE
    // =========================================================================
    masterTl
      .to(bgLayerRef.current, {
        opacity: 0.45,
        scale: 1.05,
        duration: 1.5,
        ease: "power2.out",
      }, 3.0)
      .to(ambientLightRef.current, {
        opacity: 0.35,
        duration: 1.5,
      }, 3.1)
      // ECU Red Laser Sweep
      .to(ecuLineRef.current, {
        scaleX: 1,
        opacity: 0.95,
        duration: 1.0,
        ease: "power3.inOut",
      }, 3.1)
      .to(ecuLineRef.current, { opacity: 0, duration: 0.3 }, 4.1)
      // HUD Telemetry fades in
      .to(hudContainerRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
      }, 3.3)
      // RPM Tachometer climb: 2000 -> 7200 RPM
      .to(
        { rpm: 2000 },
        {
          rpm: 7200,
          duration: 1.3,
          ease: "power2.in",
          onUpdate: function () {
            setRpmDisplay(Math.round(this.targets()[0].rpm));
          },
        },
        3.8
      )
      .to(redlineAlertRef.current, {
        opacity: 1,
        scale: 1.05,
        duration: 0.25,
        ease: "back.out(1.5)",
      }, 4.6)
      .to(hudContainerRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.45,
      }, 6.1);

    // =========================================================================
    // ATO 3 (6.2s -> 7.5s): HUGE 3/4 HERO CAR STANCE & BRAKE DIVE PHYSICS
    // =========================================================================
    masterTl
      .to(carObjectWrapperRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 0.85,
        ease: "power3.out",
      }, 6.2)
      // Brake Dive Suspension compression
      .to(carSuspensionRef.current, {
        rotationX: 8,
        y: 10,
        duration: 0.35,
        ease: "power2.out",
      }, 6.7)
      // Dynamic Shadow Weight Transfer
      .to(carShadowRef.current, {
        scaleX: 1.1,
        opacity: 0.9,
        duration: 0.35,
      }, 6.7)
      // Rebound settle
      .to(carSuspensionRef.current, {
        rotationX: -2,
        y: -3,
        duration: 0.25,
        ease: "power2.inOut",
      }, 7.05)
      .to(carSuspensionRef.current, {
        rotationX: 0,
        y: 0,
        duration: 0.2,
        ease: "sine.out",
      }, 7.3)
      // Specular Light Sweep across metallic paint
      .fromTo(
        bodySheenRef.current,
        { x: "-150%", opacity: 0 },
        { x: "50%", opacity: 1, duration: 0.45, ease: "power2.out" },
        6.8
      )
      .to(
        bodySheenRef.current,
        { x: "250%", opacity: 0, duration: 0.35, ease: "power2.in" },
        7.25
      )
      // Thermal brake disc & headlights glow
      .to(brakeDiscGlowRef.current, {
        opacity: 0.9,
        duration: 0.3,
      }, 6.8)
      .to(brakeDiscGlowRef.current, {
        opacity: 0.4,
        duration: 0.5,
      }, 7.1)
      .to(headlightBeamRef.current, {
        opacity: 0.75,
        duration: 0.4,
      }, 6.85)
      .to(underglowRef.current, {
        opacity: 0.8,
        scale: 1.05,
        duration: 0.4,
      }, 6.85)
      .to(bgLayerRef.current, {
        opacity: 0.75,
        duration: 1.5,
      }, 6.8)
      .to(foregroundParticlesRef.current, {
        opacity: 0.25,
        duration: 1.0,
      }, 6.9);

    // =========================================================================
    // ATO 4 (6.5s -> 7.8s): CHOREOGRAPHED CONTEMPLATIVE TYPOGRAPHY REVEAL
    // =========================================================================
    masterTl
      .to(titleAlemRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      }, 6.5)
      .to(titleRedlineRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "back.out(1.6)",
      }, 6.75)
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      }, 7.05)
      .to(primaryBtnRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      }, 7.3)
      .to(secondaryBtnRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      }, 6.95);

    // --- INTERACTIVE 3D PARALLAX ACCORDING TO USER MOUSE ---
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !carSuspensionRef.current || !bgLayerRef.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPos = (clientX / innerWidth - 0.5) * 2;
      const yPos = (clientY / innerHeight - 0.5) * 2;

      gsap.to(bgLayerRef.current, {
        x: -xPos * 8,
        y: -yPos * 5,
        ease: "power2.out",
        duration: 1.2,
      });

      gsap.to(carSuspensionRef.current, {
        x: xPos * 20,
        y: yPos * 12,
        rotationY: xPos * 6,
        rotationX: -yPos * 4,
        ease: "power2.out",
        duration: 0.7,
      });

      gsap.to([carShadowRef.current, underglowRef.current], {
        x: xPos * 18,
        y: yPos * 8,
        ease: "power2.out",
        duration: 0.7,
      });

      gsap.to(foregroundParticlesRef.current, {
        x: xPos * 35,
        y: yPos * 25,
        ease: "power2.out",
        duration: 0.9,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 perspective-1000 bg-bg-900"
    >
      {/* ==================== LAYER 1: PIT LANE & CITY NIGHT BACKGROUND ==================== */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Motorsport Pit Lane Night Background"
          fill
          className="object-cover opacity-60 filter brightness-75 contrast-125"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-900 via-bg-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-900 via-transparent to-bg-900/80" />
      </div>

      {/* ==================== LAYER 2: VOLUMETRIC RED LIGHTING ==================== */}
      <div
        ref={ambientLightRef}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(224,16,32,0.25)_0%,transparent_70%)] blur-3xl z-1 pointer-events-none"
      />

      {/* ==================== FULL-SCREEN PITCH BLACK PROLOGUE OVERLAY (ATO 0) ==================== */}
      <div
        ref={prologueOverlayRef}
        className="fixed inset-0 z-50 bg-[#030303] pointer-events-none overflow-hidden flex items-center justify-center"
      >
        {/* Deep Pulsing Red Neon Background Glow Waking Up in Black Screen */}
        <div
          ref={prologueNeonGlowRef}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,16,32,0.65)_0%,transparent_68%)] blur-3xl opacity-0"
        />

        {/* High Speed Side Pass Car & Intense Red Nitro Trails inside Black Prologue */}
        <div
          ref={sidePassWrapperRef}
          className="absolute top-1/2 left-0 -translate-x-[160vw] -translate-y-1/2 w-[95vw] max-w-[1400px] aspect-[21/9] mix-blend-screen opacity-0"
        >
          <Image
            src="/images/hero-car-side.jpg"
            alt="Lancer Evolution Side High Speed Pass"
            fill
            className="object-contain"
            priority
          />
          {/* Intense Red Nitro Plasma Afterburner Stream */}
          <div
            ref={turboFlameRef}
            className="absolute top-[52%] -left-72 w-[480px] h-14 bg-gradient-to-l from-red-glow via-red-primary to-transparent blur-md rounded-full origin-right"
          />
          {/* Red Neon Nitro Spark Streaks */}
          <div
            ref={nitroSparksRef}
            className="absolute top-[50%] -left-96 w-[600px] h-3 bg-gradient-to-l from-white via-[#FF1A2E] to-transparent blur-sm rounded-full origin-right"
          />
        </div>

        <div
          ref={airWarpStreakRef}
          className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-glow to-transparent blur-sm pointer-events-none"
        />
      </div>

      {/* ==================== LAYER 3: ECU CALIBRATION LASER SWEEP ==================== */}
      <div
        ref={ecuLineRef}
        className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-glow to-transparent shadow-[0_0_30px_#FF2233] z-50 pointer-events-none"
      />

      {/* ==================== HUD & TACHOMETER ==================== */}
      <div
        ref={hudContainerRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-40 pointer-events-none select-none"
      >
        <div className="glass-card px-8 py-6 rounded-2xl border border-red-primary/40 bg-bg-900/90 backdrop-blur-xl flex flex-col items-center gap-3 shadow-[0_0_60px_rgba(224,16,32,0.4)]">
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-text-mid">
            <span className="flex items-center gap-1.5 text-red-primary font-bold">
              <Cpu className="w-4 h-4 animate-pulse" /> ECU CALIBRATING
            </span>
            <span>•</span>
            <span>STAGE 2 REMAP</span>
            <span>•</span>
            <span>BOOST: 2.2 BAR</span>
          </div>

          <div className="flex items-baseline gap-2 font-mono font-bold text-white mt-1">
            <span className="text-5xl md:text-6xl tabular-nums tracking-tighter">
              {rpmDisplay}
            </span>
            <span className="text-red-primary text-xl tracking-wider uppercase">RPM</span>
          </div>

          <div
            ref={redlineAlertRef}
            className="px-3.5 py-1.5 rounded bg-red-primary text-white font-mono font-bold text-xs tracking-[0.25em] uppercase shadow-[0_0_25px_#E01020]"
          >
            ! MAX REDLINE UNLEASHED !
          </div>
        </div>
      </div>

      {/* ==================== FOREGROUND PARTICLES ==================== */}
      <div
        ref={foregroundParticlesRef}
        className="absolute inset-0 z-30 pointer-events-none bg-[radial-gradient(#E01020_1.5px,transparent_1.5px)] [background-size:64px_64px] opacity-20"
      />

      {/* Ground Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-bg-900 to-transparent z-10" />

      {/* ==================== MAIN HERO LAYOUT ==================== */}
      <div className="container mx-auto px-6 relative z-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content — Typography (In front of car z-40) */}
        <div className="flex flex-col items-start gap-8 relative z-40 pointer-events-auto">
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-[clamp(48px,8vw,120px)] leading-[0.9] text-white">
            <span ref={titleAlemRef} className="inline-block mr-3">
              ALÉM DO
            </span>{" "}
            <span
              ref={titleRedlineRef}
              className="inline-block text-red-primary drop-shadow-[0_0_40px_rgba(224,16,32,0.7)]"
            >
              REDLINE
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-text-mid max-w-lg leading-relaxed"
          >
            Desbloqueie a potência oculta do seu motor com precisão cirúrgica.
            Calibração de ECU personalizada no nosso dinamômetro.
          </p>

          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <div ref={primaryBtnRef} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto group">
                AGENDAR REMAP
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div ref={secondaryBtnRef} className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full sm:w-auto group">
                VER GANHOS
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Area — Multi-Angle Car Choreography (Behind Text z-20) */}
        <div className="relative w-full aspect-square md:aspect-video lg:aspect-square flex justify-center items-center z-20 pointer-events-none">
          {/* LAYER 4: INDEPENDENT DYNAMIC SHADOW PLANE */}
          <div
            ref={carShadowRef}
            className="absolute -bottom-2 w-[110%] h-20 bg-black/90 rounded-full blur-xl z-5 pointer-events-none"
          />

          {/* LAYER 5: INDEPENDENT NEON RED UNDERGLOW PLANE */}
          <div
            ref={underglowRef}
            className="absolute -bottom-4 w-[115%] h-36 bg-[radial-gradient(ellipse_at_center,rgba(255,34,51,0.75)_0%,transparent_75%)] blur-2xl z-6 pointer-events-none"
          />

          {/* HEADLIGHT BEAM PROJECTION */}
          <div
            ref={headlightBeamRef}
            className="absolute top-1/3 -left-16 w-80 h-36 bg-gradient-to-r from-white/15 via-red-glow/10 to-transparent blur-2xl rounded-full z-7 pointer-events-none transform -rotate-12"
          />

          {/* LAYER 6: HUGE FINAL 3/4 HERO CAR OBJECT LAYER (Ato 3) */}
          <div ref={carObjectWrapperRef} className="relative z-10 w-[145%] lg:w-[160%] left-[8%] lg:left-[18%] opacity-0">
            <div
              ref={carSuspensionRef}
              className="relative transform-gpu"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative w-full pb-[62%]">
                <Image
                  src="/images/hero-car-object.png"
                  alt="Revline Performance Isolated Lancer Evolution Object"
                  fill
                  unoptimized
                  className="object-contain select-none pointer-events-none"
                  priority
                />

                {/* INDEPENDENT ROTATING WHEEL GLOWS */}
                <div
                  ref={frontWheelRef}
                  className="absolute bottom-[22%] left-[64%] w-[16%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] pointer-events-none"
                />
                <div
                  ref={rearWheelRef}
                  className="absolute bottom-[25%] left-[21%] w-[16%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] pointer-events-none"
                />

                {/* METALLIC SPECULAR LIGHT SWEEP REFLECTION */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]">
                  <div
                    ref={bodySheenRef}
                    className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent transform -skew-x-12"
                  />
                </div>

                {/* THERMAL BRAKE DISC GLOW ON FRONT WHEEL */}
                <div
                  ref={brakeDiscGlowRef}
                  className="absolute bottom-[24%] left-[65%] w-[12%] aspect-square bg-red-glow/60 rounded-full blur-md pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
