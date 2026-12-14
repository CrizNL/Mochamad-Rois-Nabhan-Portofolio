import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DoomSpatialStage } from './DoomSpatialStage';

const CAMERA_PRESETS = {
  sovereign: {
    posDesktop: [0, 0.55, 8.6],
    posMobile: [0, 0.7, 10.6],
    lookDesktop: [1.35, 0.05, 0],
    lookMobile: [0, -0.1, 0],
  },
  arcane: {
    posDesktop: [2.2, -0.55, 6.4],
    posMobile: [0.8, -0.4, 8.4],
    lookDesktop: [2.15, 0.15, -0.3],
    lookMobile: [0, 0.1, -0.3],
  },
  tactical: {
    posDesktop: [-2.4, 2.85, 8.9],
    posMobile: [-1.1, 2.5, 10.8],
    lookDesktop: [1.2, -0.35, -0.6],
    lookMobile: [0, -0.35, -0.6],
  },
};

// Custom GLSL Shader: Swirling Latverian Emerald Arcane Energy Portal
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

    // Concentric arcane rings + swirling mystic plasma
    float ring1 = smoothstep(0.03, 0.0, abs(r - 0.86));
    float ring2 = smoothstep(0.025, 0.0, abs(r - 0.62));
    float ring3 = smoothstep(0.02, 0.0, abs(r - 0.36));

    // Segmented rune ticks along outer & middle rings
    float runeOuter = step(0.35, sin(angle * 18.0 + uTime * 0.9)) * ring1;
    float runeMid = step(0.25, sin(angle * 12.0 - uTime * 1.25)) * ring2;

    // Swirling emerald plasma core
    float swirl = 0.5 + 0.5 * sin(angle * 4.0 - r * 9.0 + uTime * 1.8);
    float core = exp(-r * 3.1) * (0.65 + 0.35 * swirl);

    // Soft radial pulse wave
    float wave = smoothstep(0.14, 0.0, abs(r - fract(uTime * 0.22)));

    vec3 emerald = vec3(0.03, 0.36, 0.25);
    vec3 cyan = vec3(0.08, 0.50, 0.45);
    vec3 gold = vec3(0.62, 0.44, 0.08);

    vec3 col = emerald * core * 0.95;
    col += cyan * (ring2 * 0.38 + ring3 * 0.45 + wave * 0.20);
    col += emerald * (runeOuter * 0.55 + ring1 * 0.16);
    col += gold * runeMid * 0.35;

    float edgeFade = smoothstep(1.0, 0.62, r);
    float alpha = clamp((core * 0.55 + ring1 * 0.35 + ring2 * 0.40 + ring3 * 0.42 + wave * 0.18) * edgeFade * uIntensity, 0.0, 0.58);

    gl_FragColor = vec4(col, alpha);
  }
`;

// Custom GLSL Shader: 3D Architectural Perspective Holo-Floor Grid with Arcane Pulse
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
    vec2 coord = vWorldPos.xz * 0.75;
    coord.y -= uTime * 0.35;

    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float dist = length(vWorldPos.xz - vec2(1.4, -1.0));
    float pulse = smoothstep(1.2, 0.0, abs(dist - mod(uTime * 2.4, 16.0)));
    float fade = smoothstep(15.5, 1.8, dist);

    vec3 baseCol = vec3(0.03, 0.34, 0.24);
    vec3 pulseCol = vec3(0.10, 0.56, 0.48);

    vec3 col = mix(baseCol, pulseCol, pulse * 0.55);
    float alpha = line * (0.14 + pulse * 0.24) * fade;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * DoomThreeChamber
 * Real-time WebGL Three.js r187 Spatial 3D Doctor Doom Citadel Chamber:
 * - RoomEnvironment IBL + ACESFilmicToneMapping + PBR brushed titanium & gold materials
 * - Custom GLSL Arcane Portal Shader + Perspective 3D Energy Floor Grid
 * - InstancedMesh (160 floating hex data shards + 16 obsidian monolith pillars)
 * - THREE.Timer + MathUtils.damp + ResizeObserver + IntersectionObserver + full GPU disposal
 * - Automatic graceful fallback to 2D canvas DoomSpatialStage if WebGL is unavailable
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

    // Color & Tone Mapping Discipline (Dark Moody Obsidian ACES Filmic)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.76;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x040708, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040708, 0.068);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0.55, 8.6);

    // Restrained Studio Metallic IBL (keeps gunmetal dark & eye-friendly)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.36;
    roomEnv.dispose();

    // Moody Dark Latverian 3-Point Lighting
    const keyLight = new THREE.DirectionalLight(0x6ee7b7, 1.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x059669, 1.85);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0xd97706, 1.4, 15, 1.8);
    goldLight.position.set(3.2, 2.1, 2.8);
    scene.add(goldLight);

    // Track disposable GPU resources cleanly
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

    // Dark Moody PBR Materials: Smoked Gunmetal Titanium, Deep Latverian Emerald, Antique Gold, Obsidian
    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.92,
        roughness: 0.28,
      })
    );
    const darkSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.88,
        roughness: 0.34,
      })
    );
    const emeraldArmorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x064e3b,
        emissive: 0x022c22,
        emissiveIntensity: 0.32,
        metalness: 0.8,
        roughness: 0.3,
      })
    );
    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb45309,
        emissive: 0x271002,
        emissiveIntensity: 0.2,
        metalness: 0.92,
        roughness: 0.24,
      })
    );
    const cyanGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        emissive: 0x0d9488,
        emissiveIntensity: 0.95,
        metalness: 0.25,
        roughness: 0.22,
      })
    );
    const obsidianMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x060b0b,
        emissive: 0x02120e,
        emissiveIntensity: 0.18,
        metalness: 0.65,
        roughness: 0.42,
      })
    );

    // --- 1. CENTERPIECE: LATVERIAN ARCANE GYROSCOPE & 3D DOOM RELIC ---
    const citadelPivot = new THREE.Group();
    citadelPivot.position.set(2.35, 0.15, -0.8);
    scene.add(citadelPivot);

    // Swirling GLSL Arcane Portal Disc
    const portalMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ARCANE_VERTEX,
        fragmentShader: ARCANE_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.48 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    const portalMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.6, 5.6)), portalMat);
    portalMesh.position.z = -0.55;
    citadelPivot.add(portalMesh);

    // Outer Titanium Ring + 12 Gold Clasp Studs
    const outerRingGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.35, 0.055, 16, 72)), titaniumMat);
    outerRingGroup.add(outerRing);
    const studGeo = trackGeo(new THREE.OctahedronGeometry(0.085, 0));
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      const stud = new THREE.Mesh(studGeo, i % 3 === 0 ? goldMat : cyanGlowMat);
      stud.position.set(Math.cos(a) * 2.35, Math.sin(a) * 2.35, 0);
      outerRingGroup.add(stud);
    }
    citadelPivot.add(outerRingGroup);

    // Middle Emerald Armored Ring
    const midRingGroup = new THREE.Group();
    const midRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.88, 0.07, 14, 64)), emeraldArmorMat);
    const midTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.88, 0.018, 10, 64)), cyanGlowMat);
    midTrim.position.z = 0.06;
    midRingGroup.add(midRing, midTrim);
    citadelPivot.add(midRingGroup);

    // Inner Gold Precision Armillary Ring
    const innerRingGroup = new THREE.Group();
    const innerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.42, 0.036, 12, 56)), goldMat);
    innerRingGroup.add(innerRing);
    citadelPivot.add(innerRingGroup);

    // Sculpted 3D Metallic Doctor Doom Iron Core Relic (Hex Shield + Visor Slits + Faceted Crystal)
    const relicGroup = new THREE.Group();
    const coreCrystal = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.54, 0)), titaniumMat);
    coreCrystal.scale.set(0.82, 1.18, 0.72);
    relicGroup.add(coreCrystal);

    // Armored Hooded Frame Halo (Hexagonal Bezel)
    const hoodBezel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.86, 0.09, 8, 6)), emeraldArmorMat);
    hoodBezel.rotation.z = Math.PI / 6;
    relicGroup.add(hoodBezel);

    // Twin Glowing Emerald/Cyan Optic Visor Bars
    const eyeGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.065, 0.08));
    const leftEye = new THREE.Mesh(eyeGeo, cyanGlowMat);
    leftEye.position.set(-0.18, 0.12, 0.38);
    leftEye.rotation.z = -0.18;
    const rightEye = new THREE.Mesh(eyeGeo, cyanGlowMat);
    rightEye.position.set(0.18, 0.12, 0.38);
    rightEye.rotation.z = 0.18;
    relicGroup.add(leftEye, rightEye);

    // Iconic Metallic Vertical Mouth Grille Bars
    const grilleGeo = trackGeo(new THREE.BoxGeometry(0.035, 0.22, 0.06));
    for (let g = -2; g <= 2; g += 1) {
      const slat = new THREE.Mesh(grilleGeo, darkSteelMat);
      slat.position.set(g * 0.068, -0.16, 0.36);
      relicGroup.add(slat);
    }
    citadelPivot.add(relicGroup);

    // --- 2. 3D PERSPECTIVE HOLO-FLOOR GRID ---
    const floorMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: FLOOR_VERTEX,
        fragmentShader: FLOOR_FRAGMENT,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
      })
    );
    const floorMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(36, 36)), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.45;
    scene.add(floorMesh);

    // --- 3. INSTANCED ARCHITECTURAL OBSIDIAN MONOLITH PILLARS (1 Draw Call) ---
    const pillarCount = 16;
    const pillarGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.38, 1, 6));
    const pillarMesh = new THREE.InstancedMesh(pillarGeo, obsidianMat, pillarCount);
    const dummy = new THREE.Object3D();
    const rand = (seed) => {
      const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return v - Math.floor(v);
    };

    for (let i = 0; i < pillarCount; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (4.4 + rand(i + 11) * 5.2);
      const z = -2.2 - rand(i + 29) * 9.5;
      const h = 1.6 + rand(i + 47) * 4.2;
      dummy.position.set(x, -2.45 + h * 0.5, z);
      dummy.rotation.set(0, rand(i + 61) * Math.PI, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      pillarMesh.setMatrixAt(i, dummy.matrix);
    }
    pillarMesh.instanceMatrix.needsUpdate = true;
    scene.add(pillarMesh);

    // --- 4. INSTANCED FLOATING HEX DATA SHARDS & EMERALD EMBERS (1 Draw Call) ---
    const shardCount = 150;
    const shardGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.028, 6));
    const shardMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        emissive: 0x065f46,
        emissiveIntensity: 0.28,
        metalness: 0.85,
        roughness: 0.28,
      })
    );
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const shardMeta = [];
    const colorEmerald = new THREE.Color(0x065f46);
    const colorCyan = new THREE.Color(0x0f766e);
    const colorGold = new THREE.Color(0x92400e);

    for (let i = 0; i < shardCount; i += 1) {
      const data = {
        x: (rand(i + 101) - 0.5) * 16,
        y: (rand(i + 201) - 0.5) * 7.5,
        z: -6.5 + rand(i + 301) * 10.5,
        speedY: 0.14 + rand(i + 401) * 0.28,
        rotSpeed: (rand(i + 501) - 0.5) * 1.4,
        scale: 0.45 + rand(i + 601) * 1.15,
        phase: rand(i + 701) * Math.PI * 2,
      };
      shardMeta.push(data);
      shardMesh.setColorAt(i, i % 9 === 0 ? colorGold : i % 2 === 0 ? colorCyan : colorEmerald);
    }
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    scene.add(shardMesh);

    // Responsive Framing (Desktop vs Portrait Mobile — Zero Clipping!)
    let isDesktop = true;
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      isDesktop = rect.width >= 1024;
      camera.aspect = rect.width / rect.height;
      // Widen vertical FOV slightly on tall mobile screens so 3D armillary stays framed
      camera.fov = isDesktop ? 42 : 52;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      citadelPivot.position.set(isDesktop ? 2.35 : 0, isDesktop ? 0.1 : -0.55, isDesktop ? -0.8 : -1.8);
      const s = isDesktop ? 1.0 : 0.78;
      citadelPivot.scale.set(s, s, s);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    // Motion & Visibility Controls (r187 THREE.Timer + IntersectionObserver + prefers-reduced-motion)
    const timer = new THREE.Timer();
    timer.connect(document);

    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = motionMedia.matches;
    const onMotionChange = () => {
      reduceMotion = motionMedia.matches;
    };
    motionMedia.addEventListener('change', onMotionChange);

    // Pre-allocated scratch vectors (zero per-frame allocations)
    const currentLook = new THREE.Vector3(1.35, 0.05, 0);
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

      // Smooth pointer & scroll input
      const m = mouseRef?.current || { x: 0, y: 0 };
      const scrollRatio = scrollRef?.current || 0;
      smoothMouse.x = THREE.MathUtils.damp(smoothMouse.x, reduceMotion ? 0 : m.x, 4.5, dt);
      smoothMouse.y = THREE.MathUtils.damp(smoothMouse.y, reduceMotion ? 0 : m.y, 4.5, dt);

      // Camera Preset + Parallax + Scroll-Driven Spatial Glide
      const activePreset = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.sovereign;
      const basePos = isDesktop ? activePreset.posDesktop : activePreset.posMobile;
      const baseLook = isDesktop ? activePreset.lookDesktop : activePreset.lookMobile;

      targetPos.set(
        basePos[0] + smoothMouse.x * 0.75,
        basePos[1] - smoothMouse.y * 0.45 - scrollRatio * 1.15,
        basePos[2] - scrollRatio * 1.4
      );
      targetLook.set(
        baseLook[0] + smoothMouse.x * 0.25,
        baseLook[1] - smoothMouse.y * 0.18 - scrollRatio * 0.65,
        baseLook[2]
      );

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, 4.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, 4.2, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, 4.2, dt);

      currentLook.x = THREE.MathUtils.damp(currentLook.x, targetLook.x, 4.8, dt);
      currentLook.y = THREE.MathUtils.damp(currentLook.y, targetLook.y, 4.8, dt);
      currentLook.z = THREE.MathUtils.damp(currentLook.z, targetLook.z, 4.8, dt);
      camera.lookAt(currentLook);

      // Update GLSL Shaders
      portalMat.uniforms.uTime.value = elapsed;
      floorMat.uniforms.uTime.value = elapsed;

      // Rotate Metallic Gyroscope Rings & Sculpted Doom Relic
      outerRingGroup.rotation.x = 0.55 + elapsed * 0.22 + smoothMouse.y * 0.25;
      outerRingGroup.rotation.y = elapsed * 0.3 + smoothMouse.x * 0.35;

      midRingGroup.rotation.x = -0.75 - elapsed * 0.34;
      midRingGroup.rotation.y = 0.4 + elapsed * 0.24;

      innerRingGroup.rotation.y = -elapsed * 0.52;
      innerRingGroup.rotation.z = elapsed * 0.38;

      relicGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.45 + smoothMouse.x * 0.45;
      relicGroup.rotation.x = Math.cos(elapsed * 0.55) * 0.14 + smoothMouse.y * 0.25;
      relicGroup.position.y = Math.sin(elapsed * 1.4) * 0.12;

      // Orbit Gold Light for Live Metallic Specular Glints
      goldLight.position.x = citadelPivot.position.x + Math.cos(elapsed * 0.85) * 2.6;
      goldLight.position.y = 1.6 + Math.sin(elapsed * 1.1) * 0.85;
      goldLight.position.z = 2.4 + Math.sin(elapsed * 0.85) * 1.2;

      // Update Instanced Floating Hex Shards
      for (let i = 0; i < shardCount; i += 1) {
        const s = shardMeta[i];
        if (!reduceMotion) {
          s.y += s.speedY * dt;
          if (s.y > 4.2) s.y = -3.2;
        }
        dummy.position.set(
          s.x + Math.sin(elapsed * 0.5 + s.phase) * 0.15,
          s.y,
          s.z
        );
        dummy.rotation.set(
          elapsed * s.rotSpeed + s.phase,
          elapsed * s.rotSpeed * 0.7,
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

    // Pre-compile shaders to avoid first-frame stutter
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
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#050809]"
    >
      {/* Deep Obsidian Radial & Left-Side Reading Veil for Eye-Friendly Dark Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050809]/92 via-[#050809]/60 to-[#050809]/25 z-10" />
      <div className="absolute -top-24 right-[-10%] w-[520px] h-[440px] rounded-full bg-emerald-950/35 blur-[140px] z-10" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
    </div>
  );
}
