

// import React, { Suspense, useRef, useEffect } from "react";
// import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
// import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
// import * as THREE from "three";
// import {
//   EffectComposer,
//   SSAO,
//   Bloom,
//   ToneMapping,
//   Vignette,
// } from "@react-three/postprocessing";
// import { BlendFunction } from "postprocessing";
// import { NormalPass as NormalPassImpl } from "postprocessing";
// extend({ NormalPass: NormalPassImpl });

// function NormalPassComponent() {
//   const { scene, camera } = useThree();
//   const passRef = useRef<NormalPassImpl | null>(null);


//   useEffect(() => {
//     const pass = new NormalPassImpl(scene, camera);
//     passRef.current = pass;
//   }, [scene, camera]);

//   return passRef.current ? (
//     <primitive object={passRef.current} attachArray="passes" />
//   ) : null;
// }

// const ROOM_URL = "/room.glb";
// const HDR_URL = "/sky.hdr";

// function Scene() {
//   const { scene } = useGLTF(ROOM_URL);
//   scene.traverse((child) => {
//     if ((child as THREE.Mesh).isMesh) {
//       const mesh = child as THREE.Mesh;
//       mesh.castShadow = true;
//       mesh.receiveShadow = true;
//     }
//   });
//   return <primitive object={scene} scale={1} />;
// }

// function SunLight() {
//   const lightRef = useRef<THREE.DirectionalLight>(null!);
//   const helperRef = useRef<THREE.DirectionalLightHelper | null>(null);

//   useEffect(() => {
//     if (lightRef.current) {
//       helperRef.current = new THREE.DirectionalLightHelper(
//         lightRef.current,
//         1,
//         0xffff00
//       );
//       lightRef.current.add(helperRef.current);
//     }

//     return () => {
//       if (helperRef.current) {
//         helperRef.current.dispose();
//       }
//     };
//   }, []);

//   useFrame(() => {
//     if (helperRef.current) helperRef.current.update();
//   });

//   return (
//     <>
//       <directionalLight
//         ref={lightRef}
//         position={[8, 0.8, -0.35]}
//         intensity={125} // 🔥 Lower intensity for a moody look
//         color={"#FF8C00"}
//         castShadow
//          shadow-mapSize-width={8192}   // ⬆ ultra-detailed shadows
//   shadow-mapSize-height={8192}
//   shadow-bias={-0.0001}         // lower bias = tighter contact shadows
//   shadow-radius={0.5}
//       />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <Canvas
//       shadows
//       camera={{ position: [-0.8, 2.5, 4], fov: 75 }}
//       dpr={[1, 1]}
//       onCreated={({ gl }) => {
//         gl.toneMapping = THREE.ACESFilmicToneMapping;
//         gl.toneMappingExposure = 0.08; // ✨ Slightly darker for cinematic tone
//         gl.shadowMap.enabled = true;
//         gl.shadowMap.type = THREE.PCFSoftShadowMap;
//       }}
//       style={{ width: "100%", height: "100vh" }}
//     >
//       {/* Soft neutral background */}
//       <color attach="background" args={["#bcbcbc"]} />

//       <Suspense fallback={null}>
//         {/* HDR Environment for reflections */}
//         <Environment files={HDR_URL} background blur={0.3} />

//         <Scene />
//         <SunLight />

//         {/* 🎬 Post Processing Pipeline */}
//      <EffectComposer>
//   {/* Required normal pass for SSAO */}
//       <NormalPassComponent />

//   {/* Ambient occlusion for realism */}
//   <SSAO
   
//     samples={200}
//     radius={0.1}
//     intensity={0.4}
//     luminanceInfluence={0.5}
//   />

//   {/* Subtle bloom for sunlight & reflections */}
//   <Bloom
//     intensity={0.45}
//     luminanceThreshold={0.8}
//     luminanceSmoothing={0.2}
//   />

//   {/* Cinematic tone mapping */}
//   <ToneMapping
//     adaptive
//     resolution={2048}
//     middleGrey={20}
//     maxLuminance={30}
//     averageLuminance={25}
//     adaptationRate={2}
//   />

//   {/* Vignette for soft edges */}
//   <Vignette
//     offset={0.45}
//     darkness={0.45}
//     eskil={false}
//     blendFunction={BlendFunction.NORMAL}
//   />
// </EffectComposer>


//         <OrbitControls enableDamping makeDefault />
//       </Suspense>
//     </Canvas>
//   );
// }

// import React, { Suspense, useRef, useEffect } from "react";
// import { Canvas, useFrame, useThree } from "@react-three/fiber";
// import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
// import * as THREE from "three/webgpu";
// import { WebGPURenderer } from "three/webgpu";
// import {
//   toneMapping,
// } from "three/tsl";
// import {
//   pass,
//   mrt,
//   output,
//   transformedNormalView,
//   metalness,
//   blendColor,
//   depth,
//   emissive,
// } from "three/tsl";
// import { bloom } from "three/addons/tsl/display/BloomNode.js";
// import { ssr } from "three/addons/tsl/display/SSRNode.js";
// import { smaa } from "three/addons/tsl/display/SMAANode.js";

// const ROOM_URL = "/room.glb";
// const HDR_URL = "/sky.hdr";

// function Scene() {
//   const { scene } = useGLTF(ROOM_URL);
//   scene.traverse((child) => {
//   if ((child as THREE.Mesh).isMesh) {
//     const mesh = child as THREE.Mesh;
//     mesh.castShadow = true;
//     mesh.receiveShadow = true;

//     const material = mesh.material as THREE.MeshStandardMaterial;
//     if (material.isMeshStandardMaterial) {
//       material.roughness = 0.4;
//       material.metalness = 0.2;
//     }
//   }
// });

//   return <primitive object={scene} scale={1} />;
// }

// function SunLight() {
//   const lightRef = useRef<THREE.DirectionalLight>(null!);

//   useEffect(() => {
//     if (lightRef.current) {
//       const cam = lightRef.current.shadow.camera;
//       cam.left = -4;
//       cam.right = 4;
//       cam.top = 4;
//       cam.bottom = -4;
//       cam.near = 0.5;
//       cam.far = 15;
//       cam.updateProjectionMatrix();
//     }
//   }, []);

//   return (
//     <directionalLight
//       ref={lightRef}
//       position={[8, 3, -3]}
//       intensity={120}
//       color={"#fff0e0"}
//       castShadow
//       shadow-mapSize-width={8192}
//       shadow-mapSize-height={8192}
//       shadow-bias={-0.0003}
//     />
//   );
// }

// export default function App() {
//   return (
//     <Canvas
//       camera={{ position: [0, 2.5, 4], fov: 65 }}
//       gl={(canvas) => new WebGPURenderer({ canvas, antialias: true })}
//       style={{ width: "100%", height: "100vh" }}
//       onCreated={({ gl }) => {
//         const renderer = gl;
//         renderer.toneMappingNode = toneMapping({ exposure: 1.2 });
//         renderer.outputColorSpace = colorSpace.SRGBColorSpace;

//         renderer.outputNode = ssr({ intensity: 0.8, distance: 2.5 })
//           .add(ssgi({ intensity: 0.6 }))
//           .add(bloom({ intensity: 0.25 }))
//           .add(vignette({ offset: 0.4, darkness: 0.4 }));
//       }}
//     >
//       <color attach="background" args={["#cfcfcf"]} />
//       <Suspense fallback={null}>
//         <Environment files={HDR_URL} background blur={0.4} />
//         <SunLight />
//         <Scene />

//         <OrbitControls enableDamping makeDefault />
//       </Suspense>
//     </Canvas>
//   );
// }



// import React, { Suspense, useRef, useEffect, useState } from "react";
// import { Canvas, extend, useThree, useFrame } from "@react-three/fiber";
// import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
// import * as THREE from "three/webgpu";
// import {
//   pass,
//   mrt,
//   output,
//   transformedNormalView,
//   metalness,
//   emissive,
//   blendColor,
// } from "three/tsl";
// import { bloom } from "three/addons/tsl/display/BloomNode.js";
// import { ssr } from "three/addons/tsl/display/SSRNode.js";
// import { smaa } from "three/addons/tsl/display/SMAANode.js";

// // --------------------- WebGPU PostProcessing ---------------------
// function WebGPUPostProcessing({ strength = 1.5, radius = 0.25 }) {
//   const { gl: renderer, scene, camera, size } = useThree();
//   const postRef = useRef(null as THREE.PostProcessing | null);

//   useEffect(() => {
//     if (!renderer || !scene || !camera) return;

//     // 1️⃣ Scene Pass
//     const scenePass = pass(scene, camera, {
//       minFilter: THREE.LinearFilter,
//       magFilter: THREE.LinearFilter,
//     });

//     // 2️⃣ Multi Render Targets (MRT)
//     scenePass.setMRT(
//       mrt({
//         output,
//         normal: transformedNormalView,
//         metalness,
//         emissive,
//       })
//     );

//     // 3️⃣ Texture Nodes
//     const colorNode = scenePass.getTextureNode("output");
//     const normalNode = scenePass.getTextureNode("normal");
//     const depthNode = scenePass.getTextureNode("depth");
//     const metalNode = scenePass.getTextureNode("metalness");
//     const emissiveNode = scenePass.getTextureNode("emissive");

//     // 4️⃣ SSR (Screen Space Reflections)
//     const ssrPass = ssr(colorNode, depthNode, normalNode, metalNode, camera);
//     ssrPass.resolutionScale = 0.65;
//     ssrPass.maxDistance.value = 0.65;
//     ssrPass.opacity.value = 0.85;
//     ssrPass.thickness.value = 0.015;

//     // 5️⃣ Bloom
//     const bloomPass = bloom(emissiveNode, strength, radius, 0.6);

//     // 6️⃣ Combine passes with SMAA anti-aliasing
//     const outputNode = smaa(blendColor(colorNode.add(bloomPass), ssrPass));

//     // 7️⃣ PostProcessing Pipeline
//     const post = new THREE.PostProcessing(renderer);
//     post.outputNode = outputNode;
//     postRef.current = post;

//     // Handle resize
//     if (postRef.current.setSize) {
//       postRef.current.setSize(size.width, size.height);
//       postRef.current.needsUpdate = true;
//     }

//     return () => {
//       postRef.current = null;
//     };
//   }, [renderer, scene, camera, size, strength, radius]);

//   useFrame(({ gl }) => {
//     if (postRef.current) {
//       gl.clear();
//       postRef.current.render();
//     }
//   }, 1);

//   return null;
// }

// // --------------------- Scene and Lighting ---------------------
// const ROOM_URL = "/room.glb";
// const HDR_URL = "/sky.hdr";

// function Scene() {
//   const { scene } = useGLTF(ROOM_URL);
//   scene.traverse((child) => {
//     if (child.isMesh) {
//       child.castShadow = true;
//       child.receiveShadow = true;
//     }
//   });
//   return <primitive object={scene} scale={1} />;
// }

// function SunLight() {
//   const lightRef = useRef();
//   useEffect(() => {
//     if (lightRef.current) {
//       const helper = new THREE.DirectionalLightHelper(lightRef.current, 1, 0xffff00);
//       lightRef.current.add(helper);
//     }
//   }, []);

//   return (
//     <directionalLight
//       ref={lightRef}
//       position={[8, 0.8, -0.35]}
//       intensity={125}
//       color={"#FF8C00"}
//       castShadow
//       shadow-mapSize-width={8192}
//       shadow-mapSize-height={8192}
//       shadow-bias={-0.0001}
//       shadow-radius={0.5}
//     />
//   );
// }

// // --------------------- Canvas with WebGPU ---------------------
// export default function App() {
//   const rendererRef = useRef();
//   const [frameloop, setFrameloop] = useState("never");

//   return (
//     <Canvas
//       shadows
//       camera={{ position: [-0.8, 2.5, 4], fov: 75 }}
//       style={{ width: "100%", height: "100vh" }}
//       frameloop={frameloop}
//       gl={(canvas) => {
//         const renderer = new THREE.WebGPURenderer({
//           canvas,
//           antialias: true,
//           powerPreference: "high-performance",
//         });
//         renderer.init().then(() => setFrameloop("always"));
//         renderer.toneMappingNode = THREE.toneMapping({ exposure: 1.1 });
//         renderer.outputColorSpace = THREE.SRGBColorSpace;
//         rendererRef.current = renderer;
//         return renderer;
//       }}
//     >
//       <color attach="background" args={["#bcbcbc"]} />
//       <Suspense fallback={null}>
//         <Environment files={HDR_URL} background blur={0.2} />
//         <SunLight />
//         <Scene />
//         <WebGPUPostProcessing strength={0.25} radius={0.15} />
//         <OrbitControls enableDamping makeDefault />
//       </Suspense>
//     </Canvas>
//   );
// }




import React, { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three/webgpu";
import {
  pass,
  mrt,
  output,
  transformedNormalView,
  normalView,
  metalness,
  emissive,
  blendColor,
} from "three/tsl";
import { ssr } from "three/addons/tsl/display/SSRNode.js";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import { smaa } from "three/addons/tsl/display/SMAANode.js";
import { ssgi } from "three/addons/tsl/display/SSGINode.js";

function WebGPUPostProcessing() {
const { gl, scene, camera } = useThree();
  const renderer = gl as unknown as THREE.WebGPURenderer;
  const postProcessingRef = useRef<THREE.PostProcessing | null>(null);

  useEffect(() => {
    if (!renderer || !scene || !camera) return;

    const scenePass = pass(scene, camera,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,});
  
    scenePass.setMRT(
      mrt({
        output,
        normal: normalView,
        metalness,
        emissive,
      })
    );

    const color = scenePass.getTextureNode("output");
    const normal = scenePass.getTextureNode("normal");
    const depth = scenePass.getTextureNode("depth");
    const metal = scenePass.getTextureNode("metalness");
    const emissiveTex = scenePass.getTextureNode("emissive");

    const ssrPass = ssr(color, depth, normal, metal);
    ssrPass.opacity.value = 0.6;
    ssrPass.thickness.value = 0.015;
    ssrPass.resolutionScale=0.65;
    ssrPass.maxDistance.value=0.65;
   

    const bloomPass = bloom(emissiveTex, 0.3, 0.1, 0.2);
    const outputNode = smaa(blendColor(color.add(bloomPass), ssrPass));

    

    const post = new THREE.PostProcessing(renderer);
    post.outputNode = outputNode;
    postProcessingRef.current = post;

    return () => {
      postProcessingRef.current = null;
    };
  }, [renderer, scene, camera]);

   useFrame(({ gl }) => {
    if (postProcessingRef.current) {
      gl.clear();
      postProcessingRef.current.render();
    }
  }, 1);

  return null;
}

function Scene() {
  const { scene } = useGLTF("/room.glb");
  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return <primitive object={scene} position={[0,-1,-2]} />;
}

function SunLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null!);
  return (
   <directionalLight
        position={[40, 5, -2]}
        intensity={6}
        castShadow
        color={"#FF8C00"}
        shadow-mapSize={[8192, 8192]}
        shadow-camera-near={2}
        shadow-camera-far={100}
        shadow-camera-top={3}
        shadow-camera-right={3}
        shadow-camera-bottom={-3}
        shadow-camera-left={-3}
        shadow-bias={-0.002}
      

      />
  );
}

export default function App() {
  const [frameloop, setFrameloop] =
    useState<"always" | "never" | "demand">("never");
  const canvasRef = useRef<HTMLCanvasElement>(null);
const rendererRef = useRef<THREE.WebGPURenderer | null>(null);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <Canvas
        ref={canvasRef}
        dpr={1,1.5}
        camera={{ position: [18.6,-0,6,0],
          near:0.1,
          far:50,
           fov:45,
           }}
           shadows="variance"
        frameloop={frameloop}
        style={{ width: "100%", height: "100%" }} // ✅ makes the canvas fill parent div

       gl={() => {
  const renderer = new THREE.WebGPURenderer({
    canvas: canvasRef.current!,
   powerPreference:"high-performance",
    antialias:true,
    alpha:false,
    stencil:false,
  });

  renderer.init().then(() => {
    setFrameloop("always");
    // renderer.toneMapping = THREE.ACESFilmicToneMapping; // 4
    renderer.toneMappingExposure = 1; // ✅ move inside .then()
   renderer.shadowMap.enabled = true;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;

//     renderer.shadowMap.enabled=true;
  });

  return renderer;
}}

      >
        <color attach="background" args={["#bcbcbc"]} />
        <Suspense fallback={null}>
          <Environment files="/sky.hdr" background={true} environmentIntensity={0.1} />
          <Scene />
          <SunLight />
          <WebGPUPostProcessing />
        <OrbitControls
        // target={[2, -0.6, 0]}
        // zoomSpeed={0.8}
        screenSpacePanning={false}
        dampingFactor={0.08}
        maxPolarAngle={Math.PI / 1.75}
        minPolarAngle={Math.PI / 2.7}
        maxDistance={2.4}
        minDistance={1}
        minZoom={0.5}
        maxZoom={1}
      />
        </Suspense>
      </Canvas>
    </div>
  );
}

