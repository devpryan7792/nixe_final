import { ReactLenis } from 'lenis/react'
import { CustomCursor } from '../components/ui/CustomCursor'
import { Navbar } from '../components/ui/Navbar'
import { AuthModal } from '../components/ui/AuthModal'
import { CartDrawer } from '../components/ui/CartDrawer'

export function LegacyPage() {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <div className="grain-overlay" />
      <CustomCursor />
      <Navbar />
      <AuthModal />
      <CartDrawer />
      
      <main className="relative z-10 w-full min-h-screen pt-40 px-[5%] md:px-[10%] pb-20">
        <p className="font-mono text-[10px] tracking-[0.4em] text-[#FF4500] mb-4 uppercase">1982 to Infinity</p>
        <h1 className="font-outfit text-5xl md:text-8xl font-black tracking-tighter leading-none mb-12">THE LEGACY OF<br />AIR FORCE 1</h1>
        
        <div className="max-w-3xl font-inter text-lg text-white/70 leading-relaxed font-medium">
          <p className="mb-6">
            Introduced in 1982, the Air Force 1 was the first basketball shoe to feature Nike Air. It revolutionized the game, but its true impact was felt off the court.
          </p>
          <p className="mb-6">
            From the hardwood to the blacktop to the core of hip-hop culture, the AF1 became a global icon. Today, it stands as a canvas for self-expression, a symbol of resilience, and an undeniable piece of modern history.
          </p>
          <div className="aspect-video w-full border border-white/20 mt-12 flex items-center justify-center bg-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000" />
            <h2 className="relative z-10 font-outfit text-4xl font-black tracking-tighter mix-blend-overlay">HISTORY IN THE MAKING</h2>
          </div>
        </div>
      </main>
    </ReactLenis>
  )
}
