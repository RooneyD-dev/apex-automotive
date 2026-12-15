import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import './glb-viewer.css'

/**
 * GLB viewer — only imported when a licensed model URL is configured.
 * Keeping it isolated means the three.js bundle is never loaded for the
 * static fallback, and a real model can be dropped in without touching
 * the rest of the site.
 */
function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

export default function GLBViewer({ modelUrl }: { modelUrl: string }) {
  return (
    <Canvas className="glb-viewer" camera={{ position: [4.5, 1.6, 4.5], fov: 35 }} dpr={[1, 2]} shadows>
      <Suspense fallback={null}>
        <Model url={modelUrl} />
      </Suspense>
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 5]} intensity={2.4} castShadow />
      <directionalLight position={[-6, 4, -4]} intensity={1.1} />
      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={12}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        makeDefault
      />
    </Canvas>
  )
}
