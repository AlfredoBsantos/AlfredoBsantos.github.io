import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const FIREFLIES = [
  { kind: 'yellow', left: '14%', top: '78%', size: 24, dur: '6.8s', delay: '0s' },
  { kind: 'green', left: '26%', top: '84%', size: 20, dur: '7.6s', delay: '1.1s' },
  { kind: 'yellow', left: '66%', top: '81%', size: 22, dur: '8.1s', delay: '0.5s' },
  { kind: 'green', left: '78%', top: '73%', size: 18, dur: '6.5s', delay: '2.0s' },
  { kind: 'yellow', left: '85%', top: '85%', size: 24, dur: '7.3s', delay: '1.6s' },
  { kind: 'green', left: '19%', top: '68%', size: 16, dur: '8.8s', delay: '2.5s' },
];

/**
 * CHECKPOINT A — Mundo Vertical Contínuo Puro (sem painéis grandes de interface).
 * Permite validar a composição full-bleed, proporções, continuidade espacial e
 * identificar exatamente onde entram os 3 assets pendentes (sky-background-clean,
 * sky-to-surface e surface-to-underground) antes de adicionar Taskbar, janelas e apps.
 */
export function WorldPureCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const skyRef = useRef<HTMLElement>(null);
  const rootsRef = useRef<HTMLElement>(null);

  const { scrollYProgress: skyScroll } = useScroll({
    target: skyRef,
    offset: ['start start', 'end start'],
  });
  const { scrollYProgress: rootsScroll } = useScroll({
    target: rootsRef,
    offset: ['start end', 'end start'],
  });

  const cloudFarY = useTransform(skyScroll, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['0%', '12%']);
  const cloudNearY = useTransform(skyScroll, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['0%', '-22%']);
  const natRootsY = useTransform(rootsScroll, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-8%', '10%']);
  const techRootsY = useTransform(rootsScroll, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['8%', '-10%']);

  return (
    <div className="w-full overflow-x-clip bg-[#070B14]">
      {/* 1. SKY ISLANDS — Full-bleed widescreen, 100% da arte visível */}
      <section
        id="inicio"
        ref={skyRef}
        aria-label="Sky Islands"
        className="relative w-full overflow-hidden bg-[#4EA5DC]"
      >
        <div className="relative aspect-[16/9] w-full min-h-[70vh] max-h-[100vh]">
          <img
            src="/assets/world/sky/sky-background.webp"
            alt="Ilhas flutuantes com Alfredo Santos e os três mascotes"
            width={1024}
            height={576}
            fetchPriority="high"
            className="block h-full w-full object-cover object-[22%_center] md:object-center"
          />

          {/* Independent multi-plane clouds (no avatar duplication) */}
          <m.img
            src="/assets/world/sky/cloud-02.png"
            alt=""
            aria-hidden="true"
            width={436}
            height={170}
            style={{ y: cloudFarY }}
            className="animate-cloud-slow pointer-events-none absolute top-[6%] left-[36%] w-[20%] opacity-85"
          />
          <m.img
            src="/assets/world/sky/cloud-05.png"
            alt=""
            aria-hidden="true"
            width={195}
            height={86}
            style={{ y: cloudNearY }}
            className="animate-cloud-reverse pointer-events-none absolute top-[14%] right-[4%] w-[14%] opacity-90"
          />
          <m.img
            src="/assets/world/sky/cloud-04.png"
            alt=""
            aria-hidden="true"
            width={656}
            height={208}
            style={{ y: cloudNearY }}
            className="animate-cloud-slow pointer-events-none absolute -bottom-[8%] right-[-4%] w-[36%] opacity-95"
          />
        </div>
      </section>

      {/* 2. TRANSIÇÃO SKY -> SURFACE (Aguardando sky-to-surface.webp oficial; costurada com nuvens & raízes oficiais) */}
      <section
        id="transicao-ceu"
        aria-label="Descida das ilhas para a superfície"
        className="relative -mt-8 h-48 w-full overflow-hidden bg-gradient-to-b from-[#6AB9E4] via-[#6AB7E5] to-[#54A9E9] sm:h-64"
      >
        <div className="pointer-events-none absolute inset-x-0 -top-6 z-[2] flex justify-around">
          <img
            src="/assets/world/roots/natural-root-01.png"
            alt=""
            loading="lazy"
            width={213}
            height={235}
            className="h-36 w-auto opacity-95 sm:h-48"
          />
          <img
            src="/assets/world/roots/hanging-vine-01.png"
            alt=""
            loading="lazy"
            width={64}
            height={206}
            className="h-40 w-auto opacity-90 sm:h-52"
          />
          <img
            src="/assets/world/roots/natural-root-02.png"
            alt=""
            loading="lazy"
            width={88}
            height={221}
            className="h-36 w-auto opacity-95 sm:h-48"
          />
        </div>
        <img
          src="/assets/world/sky/cloud-01.png"
          alt=""
          loading="lazy"
          width={594}
          height={353}
          className="animate-cloud-slow pointer-events-none absolute -bottom-10 -left-10 z-[3] w-64 opacity-95 sm:w-[420px]"
        />
        <img
          src="/assets/world/sky/cloud-03.png"
          alt=""
          loading="lazy"
          width={479}
          height={216}
          className="animate-cloud-reverse pointer-events-none absolute top-4 -right-8 z-[3] w-56 opacity-95 sm:w-96"
        />
      </section>

      {/* 3. THE SURFACE — CRT GAME STATION FULL-BLEED (ZERO card bege, ZERO gradientes laterais!) */}
      <section
        id="jogo"
        aria-label="Superfície terrestre com monitor CRT antigo"
        className="relative w-full overflow-hidden bg-[#54A9E9]"
      >
        <div className="relative aspect-[4/3] w-full max-h-[108vh]">
          <img
            src="/assets/world/surface/crt-scene.webp"
            alt="Monitor CRT antigo integrado ao gramado diurno com vegetação e flores"
            loading="lazy"
            width={1024}
            height={768}
            className="block h-full w-full object-cover object-center"
          />
          <img
            src="/assets/world/surface/crt-foreground.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={1024}
            height={768}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center"
          />
          {FIREFLIES.map((ff, i) => (
            <img
              key={i}
              src={
                ff.kind === 'yellow'
                  ? '/assets/world/surface/firefly-yellow.png'
                  : '/assets/world/surface/firefly-green.png'
              }
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={
                {
                  left: ff.left,
                  top: ff.top,
                  width: `${ff.size}px`,
                  ['--ff-dur' as string]: ff.dur,
                  ['--ff-delay' as string]: ff.delay,
                } as React.CSSProperties
              }
              className="animate-firefly pointer-events-none absolute z-30 mix-blend-screen"
            />
          ))}
        </div>
      </section>

      {/* 4. THE ROOTS — TRANSIÇÃO AMBIENTAL PURA (ZERO cards de texto! Aguardando surface-to-underground.webp oficial) */}
      <section
        id="raizes"
        ref={rootsRef}
        aria-label="Transição subterrânea de raízes naturais para raízes tecnológicas"
        className="relative -mt-6 min-h-[75vh] w-full overflow-hidden bg-gradient-to-b from-[#3B592A] via-[#261D16] via-35% via-[#121C27] via-70% to-[#0B1220]"
      >
        {/* Top natural roots */}
        <m.div
          style={{ y: natRootsY }}
          className="pointer-events-none flex w-full items-start justify-between px-2 pt-2 sm:px-8"
        >
          <img
            src="/assets/world/roots/natural-root-01.png"
            alt=""
            loading="lazy"
            width={213}
            height={235}
            className="h-48 w-auto sm:h-72"
          />
          <img
            src="/assets/world/roots/hanging-vine-01.png"
            alt=""
            loading="lazy"
            width={64}
            height={206}
            className="h-44 w-auto sm:h-64"
          />
          <img
            src="/assets/world/roots/natural-root-02.png"
            alt=""
            loading="lazy"
            width={88}
            height={221}
            className="h-48 w-auto sm:h-68"
          />
          <img
            src="/assets/world/roots/natural-root-03.png"
            alt=""
            loading="lazy"
            width={78}
            height={207}
            className="hidden h-48 w-auto sm:block sm:h-68"
          />
        </m.div>

        {/* Bottom techno roots intertwined with glowing cyan/violet cables */}
        <m.div
          style={{ y: techRootsY }}
          className="animate-neon-pulse pointer-events-none mt-8 flex w-full items-end justify-around px-2 pb-4 sm:mt-16"
        >
          <img
            src="/assets/world/underground/techno-root-01.png"
            alt=""
            loading="lazy"
            width={219}
            height={239}
            className="h-52 w-auto sm:h-72"
          />
          <img
            src="/assets/world/underground/techno-root-02.png"
            alt=""
            loading="lazy"
            width={110}
            height={227}
            className="h-48 w-auto sm:h-64"
          />
          <img
            src="/assets/world/underground/techno-root-03.png"
            alt=""
            loading="lazy"
            width={198}
            height={227}
            className="h-52 w-auto sm:h-72"
          />
        </m.div>
      </section>

      {/* 5. UNDERGROUND CYBERPUNK CITY — FULL-BLEED CONTEMPLÁVEL (ZERO aplicações abertas permanentemente!) */}
      <section
        id="cidade"
        aria-label="Cidade Cyberpunk Subterrânea"
        className="relative -mt-4 w-full overflow-hidden bg-[#070B14]"
      >
        <div className="relative aspect-[16/9] w-full min-h-[70vh] max-h-[100vh]">
          <img
            src="/assets/world/underground/cyberpunk-city.webp"
            alt="Cidade cyberpunk subterrânea com letreiros ML LAB, LOGSCOPE e PROJETOS"
            loading="lazy"
            width={1024}
            height={576}
            className="block h-full w-full object-cover object-center"
          />
        </div>
      </section>
    </div>
  );
}
