"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 v_uv;
  void main() { v_uv = uv; gl_Position = vec4(position, 1.0); }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_mouse;

  vec2 hash2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return -1.0 + 2.0 * fract(sin(p) * 43758.5453123); }
  float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(dot(hash2(i + vec2(0,0)), f - vec2(0,0)), dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
               mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)), dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p) { float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; } return v; }

  void main() {
    vec2 uv = v_uv;
    vec2 p = uv * vec2(u_res.x / u_res.y, 1.0);
    float t = u_time * 0.05;

    // silk flow distortion
    vec2 flow = vec2(fbm(p * 1.4 + vec2(t, 0.0)), fbm(p * 1.4 - vec2(0.0, t * 0.7)));
    float fold = sin((p.y * 4.5 + flow.x * 2.0) * 1.6 + t * 0.3) * 0.5 + 0.5;
    float zari = pow(1.0 - abs(fold - 0.5) * 2.0, 14.0);

    // colour weave: ivory, blush, wine, saffron
    vec3 ivory = vec3(0.99, 0.94, 0.90);
    vec3 blush = vec3(0.96, 0.78, 0.72);
    vec3 wine = vec3(0.43, 0.11, 0.18);
    vec3 saffron = vec3(0.89, 0.42, 0.17);
    vec3 zariCol = vec3(0.82, 0.62, 0.30);

    vec3 col = mix(ivory, blush, fold);
    col = mix(col, wine, smoothstep(0.55, 0.95, fold) * 0.55);
    col = mix(col, saffron, flow.y * 0.18 + 0.05);
    col = mix(col, zariCol, zari * 0.85);

    float md = length(uv - u_mouse) * 1.4;
    col += vec3(0.10, 0.06, 0.02) * smoothstep(0.55, 0.0, md);

    float vig = smoothstep(1.4, 0.4, length(uv - 0.5));
    col *= 0.55 + 0.45 * vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size, mouse } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_res: { value: new THREE.Vector2(size.width, size.height) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    u.u_time.value = state.clock.getElapsedTime();
    u.u_res.value.set(size.width, size.height);
    u.u_mouse.value.lerp(new THREE.Vector2(mouse.x * 0.5 + 0.5, mouse.y * 0.5 + 0.5), 0.05);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  );
}

export function SilkFlowBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 opacity-55 pointer-events-none">
      <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <SilkPlane />
      </Canvas>
    </div>
  );
}
