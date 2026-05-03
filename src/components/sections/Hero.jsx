import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useStore } from '../../store/useStore'

export function Hero() {
  const containerRef = useRef(null)
  const { cameraPos, shoeY } = useStore()

  useGSAP(() => {
    const tl = gsap.timeline()

    // Reset camera and shoe
    gsap.to(cameraPos.current, { x: 0, y: 0, z: 8, duration: 2, ease: 'expo.inOut' })
    gsap.to(shoeY, { current: -0.5, duration: 2, ease: 'expo.inOut' })

    // Ultra-premium Character Reveal
    tl.fromTo('.hero-char', {
      y: 100,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: 'power3.out',
    }, 0.8)
    
    // Line & Secondary Text
    tl.fromTo('.hero-line', {
      scaleX: 0,
      transformOrigin: 'left'
    }, {
      scaleX: 1,
      duration: 1.5,
      ease: 'expo.out'
    }, 1)
    
    tl.fromTo('.hero-fade', {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
      stagger: 0.15
    }, 1.2)

    // Parallax for background
    gsap.to('.hero-bg-text', {
      y: '-20%',
      scale: 1.05,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    })
  }, { scope: containerRef })

  const text1 = "AIR".split("")
  const text2 = "FORCE".split("")

  return (
    <section ref={containerRef} className="relative w-full h-screen flex items-center px-[5%] md:px-[10%] overflow-hidden pointer-events-none">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60 z-0 pointer-events-none" />
      <div className="absolute right-0 top-1/4 w-[40vw] h-[40vw] bg-[#FF4500]/5 rounded-full blur-[120px] z-0 pointer-events-none mix-blend-screen" />

      {/* Background Number */}
      <div className="hero-bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-outfit font-black leading-none text-white/[0.02] select-none pointer-events-none">
        AF1
      </div>

      <div className="w-full md:w-1/2 flex flex-col items-start z-10 pointer-events-none">
        <div className="overflow-hidden mb-8">
          <p className="hero-fade font-mono text-[10px] tracking-[0.5em] text-[#FF4500] uppercase opacity-80">ICONIC HERITAGE // 2025</p>
        </div>
        
        <div className="leading-[0.8] mb-10 perspective-[1000px] flex flex-col items-start">
          <div className="flex overflow-hidden">
            {text1.map((char, i) => <h1 key={`w1-${i}`} className="hero-char font-outfit text-[14vw] md:text-[10vw] font-black inline-block text-white drop-shadow-2xl">{char}</h1>)}
          </div>
          <div className="flex overflow-hidden">
            {text2.map((char, i) => <h1 key={`w2-${i}`} className="hero-char font-outfit text-[14vw] md:text-[10vw] font-black inline-block text-transparent [-webkit-text-stroke:2px_white] drop-shadow-2xl">{char}</h1>)}
          </div>
        </div>

        <div className="hero-line w-32 h-[2px] bg-gradient-to-r from-[#FF4500] to-transparent mb-10" />
        
        <div className="pointer-events-auto">
          <div className="overflow-hidden mb-3">
            <h3 className="hero-fade text-2xl md:text-3xl font-bold tracking-tighter text-white/90">NIKE AIR FORCE 1</h3>
          </div>
          <div className="overflow-hidden mb-10">
            <p className="hero-fade text-white/40 max-w-sm leading-relaxed font-inter text-sm font-medium">
              The legendary silhouette, reimagined for the next generation of creators. Performance meets unparalleled style.
            </p>
          </div>
          
          <div className="overflow-hidden">
            <a 
              href="#explore" 
              data-cursor="EXPLORE"
              className="hero-fade group flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] text-white hover:text-[#FF4500] transition-colors duration-300"
            >
              <span>DISCOVER THE DETAILS</span>
              <div className="w-8 h-px bg-white/20 group-hover:bg-[#FF4500] group-hover:w-12 transition-all duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
