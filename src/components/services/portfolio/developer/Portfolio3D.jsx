// components/services/portfolio/developer/Portfolio3D.jsx
import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float, ContactShadows, useGLTF, Preload } from "@react-three/drei";
import { motion } from "framer-motion";

// ✅ Load model directly from public/models/
const MODEL_PATH = "/models/avatar.glb";

function DevAvatar({ url = MODEL_PATH, scale = 1 }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} rotation={[0, Math.PI / 6, 0]} />;
}

function FallbackKnot() {
  const ref = useRef();
  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.5;
    ref.current.rotation.x += d * 0.15;
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1, 0.35, 240, 32]} />
      <meshStandardMaterial metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

export default function Portfolio3D() {
  const badge = "px-3 py-1 rounded-full text-sm border border-white/20 bg-white/5 backdrop-blur";

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_80%_-20%,#3b82f630,transparent),radial-gradient(800px_400px_at_-10%_10%,#a855f730,transparent),#0b0b12] text-white">

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-black/30 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-black tracking-tight text-xl">Dev3D<span className="text-blue-400">.io</span></a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#projects" className="hover:text-blue-300">Projects</a>
            <a href="#skills" className="hover:text-blue-300">Skills</a>
            <a href="#experience" className="hover:text-blue-300">Experience</a>
            <a href="#testimonials" className="hover:text-blue-300">Testimonials</a>
            <a href="#contact" className="hover:text-blue-300">Contact</a>
          </nav>
          <a href="#contact" className="hidden md:inline-block px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700">
            Hire Me
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
          <div className="flex gap-2 flex-wrap">
            <span className={badge}>Full-Stack Engineer</span>
            <span className={badge}>React • Node • Cloud</span>
            <span className={badge}>Open to Work</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Building elegant apps with <span className="text-blue-400">3D</span>, performance,<br className="hidden md:block" />
            and delightful UX.
          </h1>
          <p className="text-white/70 md:text-lg max-w-xl">
            I craft scalable frontends in React/TypeScript, backends in Node, and sprinkle in real-time 3D when it truly elevates the story.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10">
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* 3D MODEL */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative h-[480px] rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
          <Canvas camera={{ position: [0, 1.2, 3.6], fov: 42 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <Suspense fallback={<FallbackKnot />}>
              <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.7}>
                <DevAvatar url={MODEL_PATH} scale={1.4} />
              </Float>
              <Environment preset="city" />
              <Preload all />
            </Suspense>
            <ContactShadows position={[0, -1.2, 0]} opacity={0.35} blur={1.6} scale={8} far={3} />
            <OrbitControls enablePan={false} minDistance={2.2} maxDistance={6} />
          </Canvas>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
          <div>
            <div className="font-bold">Dev3D.io</div>
            <div className="text-white/60 text-sm">© {new Date().getFullYear()} All rights reserved.</div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <a href="#projects" className="hover:text-blue-300">Projects</a>
            <a href="#skills" className="hover:text-blue-300">Skills</a>
            <a href="#experience" className="hover:text-blue-300">Experience</a>
            <a href="#testimonials" className="hover:text-blue-300">Testimonials</a>
            <a href="#contact" className="hover:text-blue-300">Contact</a>
          </div>
          <div className="text-sm text-white/60">
            Built with React • Tailwind • R3F
          </div>
        </div>
      </footer>
    </div>
  );
}

<DevAvatar url={MODEL_PATH} scale={1.4} />

// preload
useGLTF.preload(MODEL_PATH);