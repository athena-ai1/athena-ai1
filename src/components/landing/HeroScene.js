'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import * as THREE from 'three';

/*
 * Reference image analysis:
 * — Large elliptical cylinder of vertical bars, viewed from above at ~30° tilt
 * — Bars are grouped in distinct color bands (cyan, green, yellow, red, purple)
 * — Multiple concentric rings of bars at different radii
 * — Thin concentric elliptical arc lines at the base (like orbital tracks)
 * — Bars glow / emit light — additive blending
 * — Slow rotation
 * — Very dense — hundreds of bars
 */

// ─── Color palette matching the reference image ──────────────────────────
const COLOR_BANDS = [
    { start: 0.00, end: 0.12, color: '#00FFFF' },  // Cyan
    { start: 0.12, end: 0.20, color: '#00FF88' },  // Green-cyan
    { start: 0.20, end: 0.30, color: '#22CC44' },  // Green
    { start: 0.30, end: 0.38, color: '#88DD00' },  // Yellow-green
    { start: 0.38, end: 0.48, color: '#FFCC00' },  // Gold
    { start: 0.48, end: 0.55, color: '#FF8800' },  // Orange
    { start: 0.55, end: 0.65, color: '#FF2222' },  // Red
    { start: 0.65, end: 0.72, color: '#FF0066' },  // Hot pink
    { start: 0.72, end: 0.82, color: '#CC00FF' },  // Purple
    { start: 0.82, end: 0.90, color: '#6633FF' },  // Indigo
    { start: 0.90, end: 1.00, color: '#2266FF' },  // Blue
];

function getBarColor(normalizedPos) {
    for (const band of COLOR_BANDS) {
        if (normalizedPos >= band.start && normalizedPos < band.end) {
            return band.color;
        }
    }
    return '#FFFFFF';
}

// ─── Main data cylinder — the hero element ───────────────────────────────
function DataCylinder({ barCount = 360, radius = 4.0, minH = 0.3, maxH = 3.5, rotSpeed = 0.04 }) {
    const groupRef = useRef();
    const meshRefs = useRef([]);

    const bars = useMemo(() => {
        const arr = [];
        for (let i = 0; i < barCount; i++) {
            const t = i / barCount; // 0..1 normalized position
            const angle = t * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;

            // Height varies with noise-like pattern for organic look
            const h = minH + (
                Math.sin(i * 0.3) * 0.3 +
                Math.sin(i * 0.7) * 0.25 +
                Math.cos(i * 0.13) * 0.2 +
                0.5
            ) * (maxH - minH);

            arr.push({ x, z, angle, height: h, t, color: getBarColor(t) });
        }
        return arr;
    }, [barCount, radius, minH, maxH]);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += rotSpeed * 0.006;
        }
        const time = state.clock.elapsedTime;
        meshRefs.current.forEach((mesh, i) => {
            if (!mesh) return;
            const bar = bars[i];
            // Gentle breathing wave
            const wave = Math.sin(time * 0.5 + i * 0.03) * 0.15 + 1;
            mesh.scale.y = wave;
            // Subtle opacity pulse
            mesh.material.opacity = 0.55 + Math.sin(time * 0.8 + i * 0.05) * 0.2;
        });
    });

    return (
        <group ref={groupRef}>
            {bars.map((bar, i) => (
                <mesh
                    key={i}
                    ref={el => (meshRefs.current[i] = el)}
                    position={[bar.x, bar.height * 0.5, bar.z]}
                    rotation={[0, bar.angle, 0]}
                >
                    <boxGeometry args={[0.035, bar.height, 0.015]} />
                    <meshBasicMaterial
                        color={bar.color}
                        transparent
                        opacity={0.65}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>
            ))}
        </group>
    );
}

// ─── Second ring — slightly inside, counter-rotating ─────────────────────
function InnerRing({ barCount = 240, radius = 2.8, minH = 0.2, maxH = 2.0, rotSpeed = -0.03 }) {
    const groupRef = useRef();
    const meshRefs = useRef([]);

    const bars = useMemo(() => {
        const arr = [];
        for (let i = 0; i < barCount; i++) {
            const t = i / barCount;
            const angle = t * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const h = minH + (
                Math.sin(i * 0.4 + 1.5) * 0.3 +
                Math.cos(i * 0.2) * 0.25 +
                0.4
            ) * (maxH - minH);

            // Offset color band to create visual depth
            const shifted = (t + 0.3) % 1;
            arr.push({ x, z, angle, height: h, t, color: getBarColor(shifted) });
        }
        return arr;
    }, [barCount, radius, minH, maxH]);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += rotSpeed * 0.006;
        }
        const time = state.clock.elapsedTime;
        meshRefs.current.forEach((mesh, i) => {
            if (!mesh) return;
            const wave = Math.sin(time * 0.6 + i * 0.04 + 2) * 0.12 + 1;
            mesh.scale.y = wave;
            mesh.material.opacity = 0.4 + Math.sin(time * 0.7 + i * 0.06) * 0.15;
        });
    });

    return (
        <group ref={groupRef}>
            {bars.map((bar, i) => (
                <mesh
                    key={i}
                    ref={el => (meshRefs.current[i] = el)}
                    position={[bar.x, bar.height * 0.5, bar.z]}
                    rotation={[0, bar.angle, 0]}
                >
                    <boxGeometry args={[0.025, bar.height, 0.01]} />
                    <meshBasicMaterial
                        color={bar.color}
                        transparent
                        opacity={0.45}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>
            ))}
        </group>
    );
}

// ─── Third innermost ring — sparse accents ───────────────────────────────
function CoreRing({ barCount = 100, radius = 1.6, minH = 0.1, maxH = 1.0, rotSpeed = 0.05 }) {
    const groupRef = useRef();
    const meshRefs = useRef([]);

    const bars = useMemo(() => {
        const arr = [];
        for (let i = 0; i < barCount; i++) {
            const t = i / barCount;
            const angle = t * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const h = minH + Math.random() * (maxH - minH);
            const shifted = (t + 0.6) % 1;
            arr.push({ x, z, angle, height: h, color: getBarColor(shifted) });
        }
        return arr;
    }, [barCount, radius, minH, maxH]);

    useFrame(() => {
        if (groupRef.current) groupRef.current.rotation.y += rotSpeed * 0.006;
    });

    return (
        <group ref={groupRef}>
            {bars.map((bar, i) => (
                <mesh
                    key={i}
                    ref={el => (meshRefs.current[i] = el)}
                    position={[bar.x, bar.height * 0.5, bar.z]}
                    rotation={[0, bar.angle, 0]}
                >
                    <boxGeometry args={[0.02, bar.height, 0.008]} />
                    <meshBasicMaterial
                        color={bar.color}
                        transparent
                        opacity={0.35}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>
            ))}
        </group>
    );
}

// ─── Concentric arc tracks at the base ───────────────────────────────────
function OrbitalTracks({ ringCount = 8, maxRadius = 6 }) {
    const groupRef = useRef();

    useFrame(() => {
        if (groupRef.current) groupRef.current.rotation.y += 0.0005;
    });

    const rings = useMemo(() => {
        return Array.from({ length: ringCount }).map((_, i) => {
            const r = 1.5 + (i / ringCount) * (maxRadius - 1.5);
            const opacity = 0.03 + (i / ringCount) * 0.04;
            return { radius: r, opacity };
        });
    }, [ringCount, maxRadius]);

    return (
        <group ref={groupRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
            {rings.map((ring, i) => (
                <mesh key={i}>
                    <ringGeometry args={[ring.radius - 0.012, ring.radius, 128]} />
                    <meshBasicMaterial
                        color="#FFFFFF"
                        transparent
                        opacity={ring.opacity}
                        side={THREE.DoubleSide}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>
            ))}

            {/* Radial spoke lines */}
            {Array.from({ length: 36 }).map((_, i) => {
                const angle = (i / 36) * Math.PI * 2;
                const points = [
                    new THREE.Vector3(Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0),
                    new THREE.Vector3(Math.cos(angle) * maxRadius, Math.sin(angle) * maxRadius, 0),
                ];
                const geo = new THREE.BufferGeometry().setFromPoints(points);
                return (
                    <lineSegments key={`spoke-${i}`} geometry={geo}>
                        <lineBasicMaterial color="#FFFFFF" transparent opacity={0.015} />
                    </lineSegments>
                );
            })}
        </group>
    );
}

// ─── Glowing dots scattered around the rings ─────────────────────────────
function GlowDots({ count = 60 }) {
    const groupRef = useRef();

    const dots = useMemo(() => {
        return Array.from({ length: count }).map(() => {
            const angle = Math.random() * Math.PI * 2;
            const r = 1.5 + Math.random() * 4.5;
            return {
                x: Math.cos(angle) * r,
                z: Math.sin(angle) * r,
                y: (Math.random() - 0.5) * 0.4,
                color: getBarColor(Math.random()),
                size: 0.02 + Math.random() * 0.03,
            };
        });
    }, [count]);

    useFrame((state) => {
        if (groupRef.current) groupRef.current.rotation.y += 0.001;
    });

    return (
        <group ref={groupRef}>
            {dots.map((dot, i) => (
                <mesh key={i} position={[dot.x, dot.y, dot.z]}>
                    <sphereGeometry args={[dot.size, 8, 8]} />
                    <meshBasicMaterial
                        color={dot.color}
                        transparent
                        opacity={0.6}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </mesh>
            ))}
        </group>
    );
}

// ─── Ambient particle field — depth & atmosphere ─────────────────────────
function AmbientParticles({ count = 600 }) {
    const pointsRef = useRef();

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = 0.5 + Math.random() * 8;
            const y = (Math.random() - 0.5) * 6;
            pos[i * 3] = Math.cos(angle) * r;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = Math.sin(angle) * r;
        }
        return pos;
    }, [count]);

    useFrame(() => {
        if (pointsRef.current) pointsRef.current.rotation.y += 0.0003;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.015}
                color="#FFFFFF"
                transparent
                opacity={0.15}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}

// ─── Main scene ──────────────────────────────────────────────────────────
export default function HeroScene() {
    return (
        <div className="absolute inset-0" style={{ zIndex: 0 }}>
            <Canvas
                camera={{ position: [0, 4.5, 7.5], fov: 42, near: 0.1, far: 50 }}
                gl={{
                    alpha: true,
                    antialias: true,
                    toneMapping: THREE.NoToneMapping,
                }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
                onCreated={({ camera }) => {
                    camera.lookAt(0, 0.5, 0);
                }}
            >
                {/* Main group — tilted to match the elliptical perspective in the reference */}
                <group rotation={[0.1, 0, 0]} position={[0, -0.5, 0]}>

                    {/* Outer data cylinder — 360 bars, the hero element */}
                    <DataCylinder barCount={360} radius={4.0} minH={0.3} maxH={3.5} rotSpeed={0.04} />

                    {/* Middle ring — 240 bars, counter-rotating */}
                    <InnerRing barCount={240} radius={2.8} minH={0.2} maxH={2.0} rotSpeed={-0.03} />

                    {/* Core ring — 100 accent bars */}
                    <CoreRing barCount={100} radius={1.6} minH={0.1} maxH={1.0} rotSpeed={0.05} />

                    {/* Base orbital track lines */}
                    <OrbitalTracks ringCount={10} maxRadius={6.5} />

                    {/* Glowing dots on the base plane */}
                    <GlowDots count={80} />

                    {/* Atmospheric particles */}
                    <AmbientParticles count={600} />
                </group>
            </Canvas>
        </div>
    );
}
