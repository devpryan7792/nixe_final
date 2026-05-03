import { ContactShadows } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function SceneLights() {
  const keyLightRef = useRef()
  const rimLightRef = useRef()
  const { variants, activeVariant } = useStore()
  
  const activeColor = variants[activeVariant].color

  useFrame((state) => {
    if (keyLightRef.current) {
      // Dynamic key light follows mouse but subtly
      keyLightRef.current.position.x = THREE.MathUtils.lerp(keyLightRef.current.position.x, state.pointer.x * 5 + 5, 0.05)
      keyLightRef.current.position.y = THREE.MathUtils.lerp(keyLightRef.current.position.y, state.pointer.y * 5 + 8, 0.05)
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} color="#050510" />
      
      {/* Cinematic Key Light */}
      <spotLight 
        ref={keyLightRef} 
        position={[8, 12, 10]} 
        intensity={100} 
        distance={60} 
        angle={0.4} 
        penumbra={0.8} 
        castShadow
        color="#ffffff"
      />

      {/* Dynamic Dramatic Rim Light connected to variant */}
      <spotLight 
        ref={rimLightRef}
        position={[-12, 8, -12]} 
        intensity={200} 
        distance={40}
        angle={0.6}
        penumbra={1}
        color={activeColor} 
      />
      
      {/* Neutral Fill Light */}
      <rectAreaLight 
        position={[0, -2, 5]} 
        width={10} 
        height={10} 
        intensity={2} 
        color="#ffffff" 
      />
      
      {/* Cool background bounce */}
      <pointLight 
        position={[0, 10, -10]} 
        intensity={50} 
        color="#4A5568" 
      />
      
      <ContactShadows 
        position={[0, -1.4, 0]} 
        opacity={0.8} 
        scale={20} 
        blur={2.5} 
        far={4}
        resolution={512}
        color="#000000"
      />
    </>
  )
}
