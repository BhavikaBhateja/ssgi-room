// src/types/realism-effects.d.ts
declare module "realism-effects" {
  import * as THREE from "three";
  import { Effect, Pass } from "postprocessing";

  export class VelocityDepthNormalPass extends Pass {
    constructor(scene: THREE.Scene, camera: THREE.Camera);
  }

  export interface SSGIOptions {
    distance?: number;
    thickness?: number;
    denoiseIterations?: number;
    denoiseDiffuse?: number;
    denoiseSpecular?: number;
    radius?: number;
    phi?: number;
    lumaPhi?: number;
    depthPhi?: number;
    normalPhi?: number;
    roughnessPhi?: number;
    specularPhi?: number;
    envBlur?: number;
  }

  export class SSGIEffect extends Effect {
    constructor(
      scene: THREE.Scene,
      camera: THREE.Camera,
      velocityDepthNormalPass: VelocityDepthNormalPass,
      options?: SSGIOptions
    );
  }
}
