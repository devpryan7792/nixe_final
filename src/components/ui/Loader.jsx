import { useProgress } from '@react-three/drei'
import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { useStore } from '../../store/useStore'

export function Loader() {
  const { progress } = useProgress()
  const { hasLoaded, setHasLoaded } = useStore()
  const [hidden, setHidden] = useState(hasLoaded)
  const [displayProgress, setDisplayProgress] = useState(hasLoaded ? 100 : 0)
  
  const hasStartedAnimation = useRef(false)
  const counterRef = useRef({ val: 0 })

  useEffect(() => {
    // Skip if already loaded
    if (hasLoaded) return;

    // Only run this once, animate to 100 over a fixed period
    if (!hasStartedAnimation.current) {
      hasStartedAnimation.current = true
      
      gsap.to(counterRef.current, {
        val: 100,
        duration: 2.5,
        ease: 'power3.inOut',
        onUpdate: () => {
          setDisplayProgress(Math.round(counterRef.current.val))
        },
        onComplete: () => {
          // Wait for actual model to load if it hasn't somehow
          const checkLoaded = setInterval(() => {
            if (useProgress.getState().progress === 100) {
              clearInterval(checkLoaded)
              hideLoader()
            }
          }, 100)
        }
      })
    }
  }, []) // Empty dependency array, trigger on mount

  const hideLoader = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true)
        setHasLoaded(true)
      }
    })

    tl.to('.loader-counter', { 
      y: -100, 
      opacity: 0, 
      duration: 0.6, 
      ease: 'power4.in',
      delay: 0.2
    })
    .to('.loader-bg-text', {
      scale: 1.5,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.inOut'
    }, "<")
    .to('.loader-top', {
      yPercent: -100,
      duration: 0.8,
      ease: 'power3.inOut'
    }, "-=0.2")
    .to('.loader-bottom', {
      yPercent: 100,
      duration: 0.8,
      ease: 'power3.inOut'
    }, "<")
  }

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[1000] pointer-events-none flex flex-col font-outfit">
      {/* Background Text that scales up and out */}
      <div className="loader-bg-text absolute inset-0 flex items-center justify-center z-50">
        <h1 className="text-[30vw] font-black text-white/5 tracking-tighter leading-none select-none">
          AF1
        </h1>
      </div>

      {/* Top Half Panel */}
      <div className="loader-top relative w-full h-1/2 bg-[#050505] flex items-end justify-center overflow-hidden z-40 border-b border-white/[0.02]">
        <div className="loader-counter absolute bottom-[-5vw] translate-y-1/2 flex items-baseline">
          <span className="text-[12vw] font-black text-[#FF4500] leading-none tracking-tighter mix-blend-screen">
            {displayProgress}
          </span>
          <span className="text-[4vw] font-bold text-white/50 ml-2">%</span>
        </div>
      </div>

      {/* Bottom Half Panel */}
      <div className="loader-bottom relative w-full h-1/2 bg-[#050505] flex items-start justify-center overflow-hidden z-40 border-t border-white/[0.02]">
        <div className="absolute top-10 flex flex-col items-center">
          <div className="w-px h-12 bg-gradient-to-b from-[#FF4500] to-transparent mb-4" />
          <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Initializing Asset Vault
          </p>
        </div>
      </div>
    </div>
  )
}
