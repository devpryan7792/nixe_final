import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '../../store/useStore'

export function ScrollRotate() {
  const sectionRef = useRef(null)
  const { rotationY, cameraPos } = useStore()

  useGSAP(() => {
    // 1. Seamless Handover: Sync rotationY to current value on enter
    const syncRotation = () => {
      // We don't want a jump, so we just let the lerp in SneakerModel 
      // handle the transition to the new 0-point.
    }

    // Drive rotationY with "Lazy" scrub for weight
    gsap.to(rotationY, {
      current: rotationY.current + Math.PI * 2, // Rotate relative to current pos
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom', // Start syncing early
        end: '+=300%',
        pin: true,
        scrub: 3, // Increased for "Elastic" feel
        onEnter: syncRotation
      }
    })

    // Camera Macro Choreography (Tamed to keep shoe in focus)
    const camTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        scrub: 1,
      }
    })

    // Keep Y closer to 0 so it doesn't go into the header
    camTl.to(cameraPos.current, { x: 2, y: -0.2, z: 5.5 }, 0.5) // Side/Heel view
         .to(cameraPos.current, { x: -2, y: 0.2, z: 5.5 }, 1.5)  // Toe view
         .to(cameraPos.current, { x: 0, y: 0, z: 8 }, 2.5)   // Back to default

    // Labels animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        scrub: 1,
      }
    })

    tl.to('.label-1', { opacity: 1, x: 0, duration: 1 }, 0.5)
      .to('.label-1', { opacity: 0, x: -50, duration: 1 }, 1.5)
      .to('.label-2', { opacity: 1, x: 0, duration: 1 }, 1.5)
      .to('.label-2', { opacity: 0, x: 50, duration: 1 }, 2.5)
      .to('.label-3', { opacity: 1, x: 0, duration: 1 }, 2.5)
      .to('.label-3', { opacity: 0, x: -50, duration: 1 }, 3.5)

  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-black pointer-events-none">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4vw_4vw]" />
      
      {/* Subtle Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      {/* Decorative Corner Crosshairs */}
      <div className="absolute inset-8 border border-white/[0.05] pointer-events-none z-0 hidden md:block">
        <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/50" />
        <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/50" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/50" />
        <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/50" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0 overflow-hidden mix-blend-overlay leading-none">
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee-reverse {
            animation: marquee 50s linear infinite reverse;
          }
        `}</style>
        
        <div className="flex w-max animate-marquee mb-8">
          <div className="flex shrink-0 px-4">
            <h2 className="text-[15vw] md:text-[20vw] font-bebas text-white/[0.04] tracking-tighter mix-blend-screen leading-none">CHICAGO 1985 • HIGH OG • </h2>
          </div>
          <div className="flex shrink-0 px-4">
            <h2 className="text-[15vw] md:text-[20vw] font-bebas text-white/[0.04] tracking-tighter mix-blend-screen leading-none">CHICAGO 1985 • HIGH OG • </h2>
          </div>
        </div>

        <div className="flex w-max animate-marquee-reverse">
          <div className="flex shrink-0 px-4">
            <h2 className="text-[15vw] md:text-[20vw] font-bebas text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.05)] tracking-tighter mix-blend-screen leading-none">THE ICON • THE LEGEND • </h2>
          </div>
          <div className="flex shrink-0 px-4">
            <h2 className="text-[15vw] md:text-[20vw] font-bebas text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.05)] tracking-tighter mix-blend-screen leading-none">THE ICON • THE LEGEND • </h2>
          </div>
        </div>
      </div>

      {/* Callouts */}
      <div className="absolute inset-0 pointer-events-none z-10 w-full max-w-7xl mx-auto">
        {/* Label 1 */}
        <div className="label-1 opacity-0 -translate-x-10 absolute top-[55%] left-[5%] md:left-[10%] flex items-center gap-4">
          <div className="relative w-8 md:w-32 h-px bg-white/40">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <div className="flex flex-col">
            <div className="font-mono text-xs md:text-sm tracking-widest bg-black/60 px-4 py-2 border border-white/10 backdrop-blur-md text-white uppercase">
              Air-Sole Unit
            </div>
            <div className="font-mono text-[10px] text-white/50 mt-1 pl-1">001 // CUSHIONING SYSTEM</div>
          </div>
        </div>

        {/* Label 2 */}
        <div className="label-2 opacity-0 translate-x-10 absolute top-[35%] right-[5%] md:right-[10%] flex items-center gap-4 flex-row-reverse">
          <div className="relative w-8 md:w-32 h-px bg-white/40">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <div className="flex flex-col items-end">
            <div className="font-mono text-xs md:text-sm tracking-widest bg-black/60 px-4 py-2 border border-white/10 backdrop-blur-md text-white uppercase">
              Perforated Toe Box
            </div>
            <div className="font-mono text-[10px] text-white/50 mt-1 pr-1">002 // VENTILATION ARRAY</div>
          </div>
        </div>

        {/* Label 3 */}
        <div className="label-3 opacity-0 -translate-x-10 absolute top-[25%] left-[5%] md:left-[10%] flex items-center gap-4">
          <div className="relative w-8 md:w-32 h-px bg-white/40">
             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <div className="flex flex-col">
            <div className="font-mono text-xs md:text-sm tracking-widest bg-black/60 px-4 py-2 border border-white/10 backdrop-blur-md text-white uppercase">
              Full-Grain Leather
            </div>
            <div className="font-mono text-[10px] text-white/50 mt-1 pl-1">003 // PREMIUM MATERIAL</div>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical lines on sides */}
      <div className="absolute top-0 bottom-0 left-8 w-px bg-white/[0.03] hidden md:block" />
      <div className="absolute top-0 bottom-0 right-8 w-px bg-white/[0.03] hidden md:block" />
    </section>
  )
}
