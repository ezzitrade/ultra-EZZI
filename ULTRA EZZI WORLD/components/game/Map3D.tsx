"use client"

import { useEffect, useRef, useState } from 'react'
import * as BABYLON from 'babylonjs'
import 'babylonjs-loaders'
import { useGameStore } from '@/lib/store'

export default function Map3D() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [fps, setFps] = useState(0)
    const { game, setSelectedBuilding } = useGameStore()

    useEffect(() => {
        if (!canvasRef.current) return

        const engine = new BABYLON.Engine(canvasRef.current, true)
        const scene = new BABYLON.Scene(engine)

        // Optimization
        scene.blockMaterialDirtyMechanism = true
        scene.autoClear = false // If you have a skybox
        scene.autoClearDepthAndStencil = false

        // Camera
        const camera = new BABYLON.ArcRotateCamera(
            "camera",
            -Math.PI / 2,
            Math.PI / 2.5,
            150,
            BABYLON.Vector3.Zero(),
            scene
        )
        camera.attachControl(canvasRef.current, true)
        camera.lowerRadiusLimit = 50
        camera.upperRadiusLimit = 300
        camera.wheelPrecision = 50

        // Lighting
        const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene)
        light.intensity = 0.7

        // Cyberpunk Post-processing
        const pipeline = new BABYLON.DefaultRenderingPipeline(
            "pipeline", // The name of the pipeline
            true, // Do you want the pipeline to use HDR texture?
            scene, // The scene instance
            [camera] // The list of cameras to be attached to
        );
        pipeline.bloomEnabled = true;
        pipeline.bloomThreshold = 0.8;
        pipeline.bloomWeight = 0.3;
        pipeline.bloomKernel = 64;
        pipeline.bloomScale = 0.5;

        // Create Ground based on Realm
        const ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 500, height: 500 }, scene)
        const groundMat = new BABYLON.StandardMaterial("groundMat", scene)

        // Realm Colors
        switch (game.activeRealm) {
            case 'Forest': groundMat.diffuseColor = BABYLON.Color3.FromHexString("#2d5a27"); break;
            case 'Desert': groundMat.diffuseColor = BABYLON.Color3.FromHexString("#e6c229"); break;
            case 'Ice': groundMat.diffuseColor = BABYLON.Color3.FromHexString("#a0d8ef"); break;
            case 'Volcano': groundMat.diffuseColor = BABYLON.Color3.FromHexString("#5a1a1a"); break;
            case 'Mystical': groundMat.diffuseColor = BABYLON.Color3.FromHexString("#4b0082"); break;
        }
        ground.material = groundMat

        // Building Instances Logic
        // We'll create a base mesh and then instance it 1000 times
        const createBuildings = () => {
            const box = BABYLON.MeshBuilder.CreateBox("box", { size: 4 }, scene)
            box.isVisible = false
            const boxMat = new BABYLON.StandardMaterial("boxMat", scene)
            boxMat.emissiveColor = BABYLON.Color3.FromHexString("#A855F7")
            box.material = boxMat

            for (let i = 0; i < 1000; i++) {
                const instance = box.createInstance("box" + i)
                const x = (Math.random() - 0.5) * 400
                const z = (Math.random() - 0.5) * 400
                instance.position.x = x
                instance.position.z = z
                instance.position.y = 2 // Half height

                // Random height scaling
                instance.scaling.y = Math.random() * 5 + 1

                // Metadata for interaction
                instance.metadata = {
                    id: `building-${i}`,
                    type: 'Residential',
                    price: Math.floor(Math.random() * 1000)
                }
            }
        }

        createBuildings()

        // Interaction
        scene.onPointerDown = (evt, pickResult) => {
            if (pickResult.hit && pickResult.pickedMesh && pickResult.pickedMesh.metadata) {
                setSelectedBuilding(pickResult.pickedMesh.metadata.id)
                // Highlight effect (simplified)
                // In a real app, use HighlightLayer
            } else {
                setSelectedBuilding(null)
            }
        }

        engine.runRenderLoop(() => {
            scene.render()
            setFps(engine.getFps())
        })

        const handleResize = () => {
            engine.resize()
        }

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            engine.dispose()
        }
    }, [game.activeRealm, setSelectedBuilding])

    return (
        <div className="relative w-full h-screen">
            <canvas ref={canvasRef} className="w-full h-full outline-none" />
            <div className="absolute top-20 right-4 bg-black/50 p-2 rounded text-white font-mono text-xs">
                FPS: {fps.toFixed(0)}
            </div>
        </div>
    )
}
