import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DoomSpatialStage } from './DoomSpatialStage';

const CAMERA_PRESETS = {
  sovereign: {
    posDesktop: [0, 0.45, 9.2],
    posMobile: [0, 0.55, 11.0],
    lookDesktop: [1.4, 0.0, 0],
    lookMobile: [0, -0.1, 0],
  },
  arcane: {
    posDesktop: [1.4, -0.25, 7.6],
    posMobile: [0.5, -0.2, 9.4],
    lookDesktop: [1.9, 0.1, -0.4],
    lookMobile: [0, 0.05, -0.4],
  },
  tactical: {
    posDesktop: [-1.5, 1.85, 9.6],
    posMobile: [-0.7, 1.65, 11.2],
    lookDesktop: [1.1, -0.2, -0.5],
    lookMobile: [0, -0.25, -0.5],
  },
};

// Subtle Atmospheric Latverian Halo Shader (restrained, calm ambient depth)
const ARCANE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ARCANE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float angle = atan(p.y, p.x);

    // Whisper-thin concentric hairline rings
    float ringOuter = smoothstep(0.014, 0.0, abs(r - 0.84));
    float ringInner = smoothstep(0.012, 0.0, abs(r - 0.56));
    float subtleTick = step(0.55, sin(angle * 12.0 + uTime * 0.25)) * ringOuter;

    // Calm atmospheric radial mist
    float mist = exp(-r * 2.8) * (0.85 + 0.15 * sin(uTime * 0.6));

    vec3 emerald = vec3(0.063, 0.62, 0.45);
    vec3 cyan = vec3(0.235, 0.82, 0.75);

    vec3 col = emerald * mist + cyan * (ringInner * 0.45 + subtleTick * 0.35);
    float edgeFade = smoothstep(1.0, 0.55, r);
    float alpha = clamp((mist * 0.55 + ringOuter * 0.22 + ringInner * 0.28) * edgeFade * uIntensity, 0.0, 0.45);

    gl_FragColor = vec4(col, alpha);
  }
`;

// Calm Architectural 3D Perspective Floor Grid (low opacity, no harsh pulsing wave)
const FLOOR_VERTEX = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FLOOR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;

  void main() {
    vec2 coord = vWorldPos.xz * 0.55;
    coord.y -= uTime * 0.10;

    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float dist = length(vWorldPos.xz - vec2(1.4, -1.0));
    float fade = smoothstep(14.0, 2.2, dist);

    vec3 baseCol = vec3(0.08, 0.65, 0.52);
    float alpha = line * 0.11 * fade;
    if (alpha < 0.006) discard;

    gl_FragColor = vec4(baseCol, alpha);
  }
`;

/**
 * DoomThreeChamber
 * Restrained, high-craft WebGL Three.js r187 Spatial 3D Doctor Doom Backdrop:
 * - RoomEnvironment IBL + ACESFilmicToneMapping + satin brushed-titanium hairline rings
 * - Subtle atmospheric emerald halo & calm architectural perspective grid
 * - Minimal instanced dust specks (42 instances) + 6 distant obsidian horizon silhouettes
 * - Full GPU disposal, IntersectionObserver auto-pause, prefers-reduced-motion support
 */
export default function DoomThreeChamber({
  mouseRef,
  scrollRef,
  preset = 'sovereign',
  onReady,
}) {
  const containerRef = useRef(null);
  const presetRef = useRef(preset);
  const onReadyRef = useRef(onReady);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return undefined;
    }

    const glContext = renderer.getContext();
    if (!glContext) {
      renderer.dispose();
      queueMicrotask(() => setWebglFailed(true));
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x060b0c, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060c0c, 0.055);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 55);
    camera.position.set(0, 0.45, 9.2);

    // Subtle Studio IBL Reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Soft Architectural Lighting (no harsh neon blowouts)
    const keyLight = new THREE.DirectionalLight(0xcffafe, 1.35);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10b981, 1.45);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0xfbbf24, 1.0, 14, 1.8);
    goldLight.position.set(3.0, 1.8, 2.5);
    scene.add(goldLight);

    const geometries = [];
    const materials = [];
    const trackGeo = (g) => {
      geometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      materials.push(m);
      return m;
    };

    const satinTitaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.88,
        roughness: 0.34,
        transparent: true,
        opacity: 0.55,
      })
    );
    const emeraldRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0d6e4e,
        emissive: 0x064e3b,
        emissiveIntensity: 0.35,
        metalness: 0.82,
        roughness: 0.32,
        transparent: true,
        opacity: 0.65,
      })
    );
    const goldAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd97706,
        metalness: 0.9,
        roughness: 0.28,
        transparent: true,
        opacity: 0.55,
      })
    );
    const obsidianMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x081111,
        emissive: 0x02120e,
        emissiveIntensity: 0.2,
        metalness: 0.55,
        roughness: 0.45,
      })
    );

    // --- 1. SUBTLE ARCHITECTURAL ARMILLARY HALO BEHIND PORTRAIT ---
    const citadelPivot = new THREE.Group();
    citadelPivot.position.set(2.45, 0.1, -1.6);
    scene.add(citadelPivot);

    // Whisper-soft atmospheric emerald halo
    const portalMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ARCANE_VERTEX,
        fragmentShader: ARCANE_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.36 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    const portalMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.2, 5.2)), portalMat);
    portalMesh.position.z = -0.8;
    citadelPivot.add(portalMesh);

    // Two Ultra-Thin Precision Metallic Rings (calm slow orbital motion)
    const outerRingGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.45, 0.018, 12, 84)), satinTitaniumMat);
    outerRingGroup.add(outerRing);
    const studGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const stud = new THREE.Mesh(studGeo, i % 2 === 0 ? goldAccentMat : emeraldRingMat);
      stud.position.set(Math.cos(a) * 2.45, Math.sin(a) * 2.45, 0);
      outerRingGroup.add(stud);
    }
    citadelPivot.add(outerRingGroup);

    const innerRingGroup = new THREE.Group();
    const innerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.92, 0.015, 12, 72)), emeraldRingMat);
    innerRingGroup.add(innerRing);
    citadelPivot.add(innerRingGroup);

    // --- 2. CALM 3D PERSPECTIVE HORIZON FLOOR ---
    const floorMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: FLOOR_VERTEX,
        fragmentShader: FLOOR_FRAGMENT,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
      })
    );
    const floorMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(34, 34)), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.55;
    scene.add(floorMesh);

    // --- 3. 6 DISTANT ARCHITECTURAL OBSIDIAN SILHOUETTES (Deep Horizon Framing) ---
    const pillarCount = 6;
    const pillarGeo = trackGeo(new THREE.CylinderGeometry(0.3, 0.36, 1, 6));
    const pillarMesh = new THREE.InstancedMesh(pillarGeo, obsidianMat, pillarCount);
    const dummy = new THREE.Object3D();
    const rand = (seed) => {
      const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return v - Math.floor(v);
    };

    for (let i = 0; i < pillarCount; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (5.8 + rand(i + 11) * 3.8);
      const z = -6.5 - rand(i + 29) * 5.0;
      const h = 2.0 + rand(i + 47) * 3.2;
      dummy.position.set(x, -2.55 + h * 0.5, z);
      dummy.rotation.set(0, rand(i + 61) * Math.PI, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      pillarMesh.setMatrixAt(i, dummy.matrix);
    }
    pillarMesh.instanceMatrix.needsUpdate = true;
    scene.add(pillarMesh);

    // --- 4. 42 SUBTLE FLOATING ATMOSPHERIC HEX SPECKS (1 Draw Call) ---
    const shardCount = 42;
    const shardGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.018, 6));
    const shardMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x10b981,
        emissiveIntensity: 0.25,
        metalness: 0.8,
        roughness: 0.3,
        transparent: true,
        opacity: 0.55,
      })
    );
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const shardMeta = [];
    const colorEmerald = new THREE.Color(0x10b981);
    const colorCyan = new THREE.Color(0x3cddc7);
    const colorGold = new THREE.Color(0xd97706);

    for (let i = 0; i < shardCount; i += 1) {
      const data = {
        x: (rand(i + 101) - 0.5) * 14,
        y: (rand(i + 201) - 0.5) * 6.5,
        z: -6.0 + rand(i + 301) * 8.5,
        speedY: 0.05 + rand(i + 401) * 0.1,
        rotSpeed: (rand(i + 501) - 0.5) * 0.45,
        scale: 0.35 + rand(i + 601) * 0.55,
        phase: rand(i + 701) * Math.PI * 2,
      };
      shardMeta.push(data);
      shardMesh.setColorAt(i, i % 8 === 0 ? colorGold : i % 2 === 0 ? colorCyan : colorEmerald);
    }
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    scene.add(shardMesh);

    let isDesktop = true;
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      isDesktop = rect.width >= 1024;
      camera.aspect = rect.width / rect.height;
      camera.fov = isDesktop ? 40 : 50;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      citadelPivot.position.set(isDesktop ? 2.45 : 0, isDesktop ? 0.1 : -0.5, isDesktop ? -1.6 : -2.4);
      const s = isDesktop ? 1.0 : 0.78;
      citadelPivot.scale.set(s, s, s);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    const timer = new THREE.Timer();
    timer.connect(document);

    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = motionMedia.matches;
    const onMotionChange = () => {
      reduceMotion = motionMedia.matches;
    };
    motionMedia.addEventListener('change', onMotionChange);

    const currentLook = new THREE.Vector3(1.4, 0, 0);
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const smoothMouse = { x: 0, y: 0 };
    let elapsed = 0;

    const renderFrame = () => {
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.1);
      if (!reduceMotion) {
        elapsed += dt;
      }

      const m = mouseRef?.current || { x: 0, y: 0 };
      const scrollRatio = scrollRef?.current || 0;
      smoothMouse.x = THREE.MathUtils.damp(smoothMouse.x, reduceMotion ? 0 : m.x, 3.5, dt);
      smoothMouse.y = THREE.MathUtils.damp(smoothMouse.y, reduceMotion ? 0 : m.y, 3.5, dt);

      const activePreset = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.sovereign;
      const basePos = isDesktop ? activePreset.posDesktop : activePreset.posMobile;
      const baseLook = isDesktop ? activePreset.lookDesktop : activePreset.lookMobile;

      targetPos.set(
        basePos[0] + smoothMouse.x * 0.35,
        basePos[1] - smoothMouse.y * 0.2 - scrollRatio * 0.75,
        basePos[2] - scrollRatio * 0.85
      );
      targetLook.set(
        baseLook[0] + smoothMouse.x * 0.12,
        baseLook[1] - smoothMouse.y * 0.08 - scrollRatio * 0.4,
        baseLook[2]
      );

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, 3.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, 3.5, dt);

      currentLook.x = THREE.MathUtils.damp(currentLook.x, targetLook.x, 4.0, dt);
      currentLook.y = THREE.MathUtils.damp(currentLook.y, targetLook.y, 4.0, dt);
      currentLook.z = THREE.MathUtils.damp(currentLook.z, targetLook.z, 4.0, dt);
      camera.lookAt(currentLook);

      portalMat.uniforms.uTime.value = elapsed;
      floorMat.uniforms.uTime.value = elapsed;

      // Calm, slow sculptural drift
      outerRingGroup.rotation.x = 0.55 + elapsed * 0.06 + smoothMouse.y * 0.12;
      outerRingGroup.rotation.y = elapsed * 0.09 + smoothMouse.x * 0.16;

      innerRingGroup.rotation.x = -0.68 - elapsed * 0.09;
      innerRingGroup.rotation.y = 0.35 + elapsed * 0.07;

      goldLight.position.x = citadelPivot.position.x + Math.cos(elapsed * 0.3) * 2.2;
      goldLight.position.y = 1.5 + Math.sin(elapsed * 0.35) * 0.5;

      for (let i = 0; i < shardCount; i += 1) {
        const s = shardMeta[i];
        if (!reduceMotion) {
          s.y += s.speedY * dt;
          if (s.y > 3.6) s.y = -3.0;
        }
        dummy.position.set(
          s.x + Math.sin(elapsed * 0.25 + s.phase) * 0.1,
          s.y,
          s.z
        );
        dummy.rotation.set(
          elapsed * s.rotSpeed + s.phase,
          elapsed * s.rotSpeed * 0.6,
          s.phase
        );
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        shardMesh.setMatrixAt(i, dummy.matrix);
      }
      shardMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      renderer.setAnimationLoop(visible ? renderFrame : null);
    });
    io.observe(container);

    let disposed = false;
    renderer
      .compileAsync(scene, camera)
      .then(() => {
        if (disposed) return;
        if (visible) renderer.setAnimationLoop(renderFrame);
        if (onReadyRef.current) onReadyRef.current();
      })
      .catch(() => {
        if (disposed) return;
        if (visible) renderer.setAnimationLoop(renderFrame);
      });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      io.disconnect();
      resizeObserver.disconnect();
      motionMedia.removeEventListener('change', onMotionChange);
      timer.dispose();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseRef, scrollRef]);

  if (webglFailed) {
    return <DoomSpatialStage mouseRef={mouseRef} />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none opacity-75"
    >
      <div className="absolute -top-24 right-[-10%] w-[520px] h-[440px] rounded-full bg-emerald-500/8 blur-[140px]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/75 to-transparent z-10" />
    </div>
  );
}
