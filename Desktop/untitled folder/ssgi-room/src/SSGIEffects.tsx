import { useThree, useFrame } from "@react-three/fiber";
import { EffectComposer, RenderPass, EffectPass } from "postprocessing";
import { useEffect, useRef } from "react";
import { SSGIEffect, VelocityDepthNormalPass } from "realism-effects";

export function SSGIEffects() {
  const { gl, scene, camera, size } = useThree();
  const composer = useRef<EffectComposer>(null);

  useEffect(() => {
    const composerInstance = new EffectComposer(gl);
    composerInstance.setSize(size.width, size.height);

    const renderPass = new RenderPass(scene, camera);
    const velocityDepthNormalPass = new VelocityDepthNormalPass(scene, camera);
    const ssgi = new SSGIEffect(scene, camera, velocityDepthNormalPass, {
      distance: 10,
      thickness: 5,
      denoiseIterations: 1,
    });

    composerInstance.addPass(renderPass);
    composerInstance.addPass(velocityDepthNormalPass);
    composerInstance.addPass(new EffectPass(camera, ssgi));
    composer.current = composerInstance;

    return () => composerInstance.dispose();
  }, [gl, scene, camera, size]);

  useFrame((_state, delta) => {
    composer.current?.render(delta);
  });

  return null;
}
