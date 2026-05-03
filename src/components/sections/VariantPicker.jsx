import { useRef, useState } from 'react'
import { useStore } from '../../store/useStore'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function VariantPicker() {
  const { variants, activeVariant, setVariant, cameraPos, shoeY, addToCart } = useStore()
  const activeObj = variants[activeVariant]
  const containerRef = useRef(null)

  useGSAP(() => {
    // Center camera and shoe when this section is reached
    gsap.to(cameraPos.current, {
      x: 0,
      y: 0,
      z: 8,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'top center',
        scrub: 1,
      }
    })

    gsap.to(shoeY, {
      current: -0.5,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'top center',
        scrub: 1,
      }
    })
  }, { scope: containerRef })

  const handleVariantChange = (index) => {
    if (index === activeVariant) return
    
    // Animate text out and in with stagger and more complex motion
    const tl = gsap.timeline()
    
    tl.to('.variant-anim', {
      y: -40,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.4,
      stagger: 0.05,
      ease: 'power3.in'
    })
    .call(() => setVariant(index))
    .fromTo('.variant-anim', 
      { y: 40, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, stagger: 0.1, ease: 'expo.out' }
    )
  }

  return (
    <section id="custom-section" ref={containerRef} className="relative w-full h-screen flex items-center px-[5%] md:px-[10%] overflow-hidden pointer-events-none">
      {/* Background large text matching variant */}
      <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-outfit font-black text-white/[0.02] mix-blend-overlay tracking-tighter leading-none pointer-events-none select-none transition-all duration-1000">
        {activeObj.name.split(' ')[0]}
      </h2>

      {/* Left Text */}
      <div className="w-1/2 z-10 pointer-events-none">
        <div className="overflow-hidden mb-6">
          <p className="font-mono text-[10px] tracking-[0.4em] text-[#FF4500] uppercase variant-anim">CUSTOMIZATION HUB</p>
        </div>
        <div className="w-16 h-[2px] bg-white/10 mb-10 variant-anim origin-left" />
        
        <div>
          <div className="overflow-hidden mb-6">
            <h2 className="variant-anim font-outfit text-6xl md:text-8xl font-black tracking-tighter leading-none text-white drop-shadow-2xl">
              {activeObj.name}
            </h2>
          </div>
          <div className="overflow-hidden mb-10">
            <p className="variant-anim font-inter text-white/40 italic text-lg max-w-sm leading-relaxed">
              {activeVariant === 0 && '"A bold statement for the midnight urban explorer."'}
              {activeVariant === 1 && '"Timeless purity that defines a generation."'}
              {activeVariant === 2 && '"Ignite the pavement with crimson intensity."'}
            </p>
          </div>
          <div className="overflow-hidden mb-12">
            <div className="variant-anim flex items-center gap-8">
              <span className="font-outfit text-3xl font-bold tracking-tight text-[#FF4500]">$180.00</span>
              <div className="w-px h-8 bg-white/10" />
              <span className="font-mono text-[10px] tracking-widest uppercase text-white/40">INSTOCK // LIMITED EDITION</span>
            </div>
          </div>
          
          <div className="overflow-hidden">
            <button 
              onClick={() => addToCart({ index: activeVariant, name: activeObj.name })}
              data-cursor="ADD"
              className="variant-anim px-10 py-5 bg-white text-black font-outfit font-black text-xs tracking-[0.3em] hover:bg-[#FF4500] hover:text-white transition-all duration-500 pointer-events-auto cursor-pointer rounded-sm shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_10px_40px_rgba(255,69,0,0.4)]"
            >
              ADD TO COLLECTION
            </button>
          </div>
        </div>
      </div>

      {/* Right Swatches */}
      <div className="absolute right-[5%] md:right-[10%] top-1/2 -translate-y-1/2 flex flex-col gap-8 z-10">
        <div className="h-full w-px bg-white/10 absolute left-5 top-0 -z-10" />
        {variants.map((v, i) => (
          <div 
            key={v.name}
            onClick={() => handleVariantChange(i)}
            data-cursor="SELECT"
            className="swatch flex items-center gap-8 cursor-pointer group pointer-events-auto"
          >
            <div className="relative flex items-center justify-center">
              <div 
                className={`w-10 h-10 rounded-full border border-white/20 transition-all duration-500 bg-[#050505] flex items-center justify-center ${activeVariant === i ? 'scale-125 border-white' : 'group-hover:border-white/50'}`}
              >
                <div 
                  className={`rounded-full transition-all duration-500 ${activeVariant === i ? 'w-4 h-4' : 'w-6 h-6 group-hover:scale-90'}`}
                  style={{ backgroundColor: v.color, boxShadow: activeVariant === i ? `0 0 20px ${v.color}` : 'none' }}
                />
              </div>
            </div>
            <span className={`font-mono text-[10px] tracking-[0.3em] uppercase transition-all duration-300 ${activeVariant === i ? 'text-white translate-x-3 font-bold' : 'text-white/30 group-hover:text-white/70 group-hover:translate-x-1'}`}>
              {v.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
