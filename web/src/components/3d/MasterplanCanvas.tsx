"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { zones, type ZoneId } from "@/data/dakdoa-masterplan";

function Controls() {
  const { camera, gl, invalidate } = useThree();
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 18;
    controls.maxPolarAngle = Math.PI / 2.15;
    const render = () => invalidate();
    controls.addEventListener("change", render);
    controls.update();
    return () => { controls.removeEventListener("change", render); controls.dispose(); document.body.style.cursor = ""; };
  }, [camera, gl, invalidate]);
  return null;
}

export default function MasterplanCanvas({ selected, onSelect }: { selected: ZoneId; onSelect: (id: ZoneId) => void }) {
  return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [9, 10, 11], fov: 36 }} fallback={<p>Thiết bị không hỗ trợ đồ họa 3D. Vui lòng dùng danh sách phân khu bên dưới.</p>}>
    <ambientLight intensity={1.7} />
    <directionalLight position={[5, 10, 5]} intensity={2} />
    <mesh position={[0, -0.25, 0]}><boxGeometry args={[9, 0.5, 8]} /><meshStandardMaterial color="#dcebe1" /></mesh>
    {zones.map((zone) => <mesh key={zone.id} position={zone.position} onClick={(event) => { event.stopPropagation(); onSelect(zone.id); }} onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = "pointer"; onSelect(zone.id); }} onPointerOut={() => { document.body.style.cursor = ""; }}>
      <boxGeometry args={zone.size} />
      <meshStandardMaterial color={selected === zone.id ? "#e8f7af" : zone.color} />
    </mesh>)}
    <Controls />
  </Canvas>;
}
