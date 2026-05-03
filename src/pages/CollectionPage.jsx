import { ReactLenis } from 'lenis/react'
import { CustomCursor } from '../components/ui/CustomCursor'
import { Navbar } from '../components/ui/Navbar'
import { AuthModal } from '../components/ui/AuthModal'
import { CartDrawer } from '../components/ui/CartDrawer'
import { useStore } from '../store/useStore'

export function CollectionPage() {
  const { variants, addToCart } = useStore()

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <div className="grain-overlay" />
      <CustomCursor />
      <Navbar />
      <AuthModal />
      <CartDrawer />
      
      <main className="relative z-10 w-full min-h-screen pt-40 px-[5%] md:px-[10%]">
        <h1 className="font-outfit text-6xl md:text-8xl font-black mb-4 tracking-tighter">THE COLLECTION</h1>
        <div className="w-24 h-[2px] bg-[#FF4500] mb-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-20">
          {variants.map((variant, idx) => (
            <div key={idx} className="group relative border border-white/10 bg-white/5 p-8 flex flex-col items-center">
              <div 
                className="w-full aspect-square mb-8 rounded-full flex items-center justify-center relative overflow-hidden bg-black/50"
              >
                {/* Fallback color circle for the 3D model instead to keep it performant for multipage */}
                <div 
                  className="w-3/4 h-3/4 rounded-full transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: variant.color }} 
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent" />
              </div>
              
              <h3 className="font-outfit text-2xl font-bold mb-2 tracking-tight group-hover:text-[#FF4500] transition-colors">{variant.name}</h3>
              <p className="font-inter text-sm text-white/40 mb-6 text-center h-10">Limited edition drop.</p>
              
              <div className="w-full flex justify-between items-center mt-auto">
                <span className="font-mono text-xl font-bold">$180</span>
                <button 
                  data-cursor="ADD"
                  onClick={() => addToCart({ index: idx, name: variant.name })}
                  className="px-6 py-2 border border-white/20 font-outfit text-[10px] tracking-widest hover:bg-white hover:text-black transition-colors"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </ReactLenis>
  )
}
