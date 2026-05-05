import React, { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Southern Branch: Loaded from GLTF model ─── */
function PalaceModel() {
    const { scene } = useGLTF('/3D/museum/museum.gltf')
    const clonedScene = useMemo(() => {
        const clone = scene.clone(true)
        clone.traverse((child) => {
            if (child.isMesh && child.material) {
                child.material = child.material.clone()
            }
        })
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const targetScale = 4 / maxDim
        clone.scale.setScalar(targetScale)
        clone.position.sub(center.multiplyScalar(targetScale))
        return clone
    }, [scene])

    return <primitive object={clonedScene} />
}

function PalaceFallback({ color = '#c8876b' }) {
    return (
        <group position={[0, 0, 0]}>
            <mesh position={[0, 0.8, 0]}>
                <boxGeometry args={[4, 1.6, 2.5]} />
                <meshStandardMaterial color="#8B7355" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 2, 0]}>
                <boxGeometry args={[5, 0.15, 3.2]} />
                <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 2.3, 0]}>
                <boxGeometry args={[3.5, 0.8, 2]} />
                <meshStandardMaterial color="#7a634a" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 3, 0]}>
                <boxGeometry args={[4.2, 0.15, 2.7]} />
                <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            </mesh>
        </group>
    )
}

function PalaceBuilding({ color = '#c8876b' }) {
    const group = useRef()
    useFrame((state) => {
        group.current.rotation.y = state.clock.elapsedTime * 0.15
    })

    return (
        <group ref={group} position={[0, 0.5, 0]}>
            <Suspense fallback={<PalaceFallback color={color} />}>
                <PalaceModel />
            </Suspense>
        </group>
    )
}

/* ─── Yunlin Puppet Museum: Loaded from GLTF model ─── */
function PuppetModel({ color = '#c0392b' }) {
    const { scene } = useGLTF('/3D/museum 2_all/musuem 2.gltf')
    const clonedScene = useMemo(() => {
        const clone = scene.clone(true)
        clone.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true
                child.receiveShadow = true
            }
        })
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const targetScale = 4 / maxDim
        clone.scale.setScalar(targetScale)
        clone.position.sub(center.multiplyScalar(targetScale))
        return clone
    }, [scene])

    return <primitive object={clonedScene} />
}

function PuppetBuilding({ color = '#c0392b' }) {
    const group = useRef()
    useFrame((state) => {
        group.current.rotation.y = state.clock.elapsedTime * 0.15
    })

    return (
        <group ref={group} position={[0, 0.5, 0]}>
            <Suspense fallback={null}>
                <PuppetModel color={color} />
            </Suspense>
        </group>
    )
}

/* ─── Chimei: Neoclassical Palace ─── */
function ChimeiBuilding({ color = '#a78bfa' }) {
    const group = useRef()
    useFrame((state) => {
        group.current.rotation.y = state.clock.elapsedTime * 0.15
    })

    return (
        <group ref={group} position={[0, -1.5, 0]}>
            {/* Main Building */}
            <mesh position={[0, 1.2, 0]}>
                <boxGeometry args={[5, 2.4, 2.5]} />
                <meshStandardMaterial color="#f5f0e8" roughness={0.5} metalness={0.1} />
            </mesh>
            {/* Central Dome */}
            <mesh position={[0, 3, 0]}>
                <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#e8e0d0" roughness={0.3} metalness={0.3} />
            </mesh>
            {/* Dome Ring */}
            <mesh position={[0, 2.4, 0]}>
                <cylinderGeometry args={[1.3, 1.3, 0.15, 24]} />
                <meshStandardMaterial color={color} roughness={0.2} metalness={0.5} />
            </mesh>
            {/* Corinthian Columns */}
            {[-2, -1.2, -0.4, 0.4, 1.2, 2].map((x, i) => (
                <group key={i}>
                    <mesh position={[x, 1.2, 1.35]}>
                        <cylinderGeometry args={[0.1, 0.12, 2.4, 12]} />
                        <meshStandardMaterial color="#f0ece0" roughness={0.4} metalness={0.2} />
                    </mesh>
                    {/* Column capital */}
                    <mesh position={[x, 2.45, 1.35]}>
                        <boxGeometry args={[0.3, 0.12, 0.3]} />
                        <meshStandardMaterial color={color} roughness={0.2} metalness={0.5} />
                    </mesh>
                </group>
            ))}
            {/* Pediment (triangle) */}
            <mesh position={[0, 2.7, 1.3]}>
                <coneGeometry args={[2.5, 0.5, 4]} />
                <meshStandardMaterial color="#e8e0d0" roughness={0.4} metalness={0.2} />
            </mesh>
            {/* Side Wings */}
            {[-3.2, 3.2].map((x, i) => (
                <mesh key={i} position={[x, 0.8, 0]}>
                    <boxGeometry args={[1.5, 1.6, 2]} />
                    <meshStandardMaterial color="#ece5d5" roughness={0.5} metalness={0.1} />
                </mesh>
            ))}
            {/* Steps */}
            {[0, 0.15, 0.3].map((y, i) => (
                <mesh key={i} position={[0, y - 0.2, 2 + i * 0.3]}>
                    <boxGeometry args={[4 + i * 0.4, 0.15, 0.3]} />
                    <meshStandardMaterial color="#d5cfc0" roughness={0.6} metalness={0.1} />
                </mesh>
            ))}
            {/* Base Platform */}
            <mesh position={[0, -0.15, 0]}>
                <boxGeometry args={[7, 0.3, 4]} />
                <meshStandardMaterial color="#ccc5b5" roughness={0.7} metalness={0.1} />
            </mesh>
        </group>
    )
}

/* ─── Main Export ─── */
export default function MuseumBuilding({ museumId, color }) {
    switch (museumId) {
        case 'southern-palace':
            return <PalaceBuilding color={color} />
        case 'yunlin-puppet':
            return <PuppetBuilding color={color} />
        case 'chimei':
            return <ChimeiBuilding color={color} />
        default:
            return <PalaceBuilding color={color} />
    }
}
