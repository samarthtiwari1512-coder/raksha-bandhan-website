import React, { useRef, useMemo } from 'react'
import * as THREE from 'three'

/**
 * TraditionalRakhi — Clean 3D Rakhi model.
 * Gold base disc, crimson petals, pearl ring, center gem, exactly 2 thread tails.
 */
export default function TraditionalRakhi({ scale = 1 }) {
  return (
    <group scale={scale}>
      {/* Gold Base Disc */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 48]} />
        <meshStandardMaterial color="#D4A843" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Outer Petal Ring — 8 Saffron */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 8
        const x = Math.cos(angle) * 0.35
        const z = Math.sin(angle) * 0.35
        return (
          <mesh key={`op-${i}`} position={[x, 0.025, z]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[0.18, 0.03, 0.09]} />
            <meshStandardMaterial color="#FF9933" metalness={0.2} roughness={0.5} />
          </mesh>
        )
      })}

      {/* Inner Petal Ring — 6 Crimson */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 6 + Math.PI / 6
        const x = Math.cos(angle) * 0.2
        const z = Math.sin(angle) * 0.2
        return (
          <mesh key={`ip-${i}`} position={[x, 0.03, z]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[0.12, 0.025, 0.06]} />
            <meshStandardMaterial color="#DC143C" metalness={0.15} roughness={0.5} />
          </mesh>
        )
      })}

      {/* Pearl Ring — 10 pearls */}
      {Array.from({ length: 10 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 10
        const x = Math.cos(angle) * 0.28
        const z = Math.sin(angle) * 0.28
        return (
          <mesh key={`pearl-${i}`} position={[x, 0.04, z]}>
            <sphereGeometry args={[0.022, 16, 16]} />
            <meshStandardMaterial color="#FEFCE8" metalness={0.1} roughness={0.3} />
          </mesh>
        )
      })}

      {/* Center Ruby Gem */}
      <mesh position={[0, 0.04, 0]}>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial color="#DC143C" metalness={0.4} roughness={0.2} emissive="#8B0000" emissiveIntensity={0.15} />
      </mesh>

      {/* Gold bezel around center */}
      <mesh position={[0, 0.035, 0]}>
        <torusGeometry args={[0.09, 0.01, 16, 32]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Thread Tail — Left */}
      <mesh position={[-0.7, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.01, 0.4, 8]} />
        <meshStandardMaterial color="#D4A843" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* Thread Tail — Right */}
      <mesh position={[0.7, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.01, 0.015, 0.4, 8]} />
        <meshStandardMaterial color="#D4A843" metalness={0.3} roughness={0.5} />
      </mesh>
    </group>
  )
}
