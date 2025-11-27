// app/page.tsx (Next.jsのApp Routerの場合)
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function GLBModel() {
  const gltf = useGLTF("/テスト.glb");
  return <primitive object={gltf.scene} scale={0.2} position={[0, -1.5, 0]} />;
}

export default function Model() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      padding: "20px",
      backgroundColor: "#f0f0f0"
    }}>
      <div style={{
        width: "800px",
        height: "600px",
        border: "3px solid #333",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
      }}>
        <Canvas 
          camera={{ position: [0, 1, 5], fov: 50 }}
          gl={{ 
            preserveDrawingBuffer: true,
            powerPreference: "high-performance",
            antialias: true
          }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <directionalLight position={[-5, -5, -5]} intensity={0.5} />
          <GLBModel />
          <OrbitControls 
            target={[0, -1, 0]}
            enableDamping={true}
            dampingFactor={0.05}
          />
        </Canvas>
      </div>
    </div>
  );
}