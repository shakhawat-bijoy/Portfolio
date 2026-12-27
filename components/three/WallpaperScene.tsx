"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-screen 3D version of Shakhawat's PC wallpaper, fixed behind the
 * original portfolio layout.
 *
 * The wallpaper itself is a relief-displaced plane: a custom shader
 * pushes bright areas (the magic circle, flames) toward the camera and
 * dark areas back, so the image has real depth that shifts with the
 * pointer and scroll. The written magic circle stays exactly as
 * painted in the wallpaper -- it does not rotate, and no synthetic
 * rings are drawn on top. Around it: a cloaked-figure foreground
 * layer with float/sway, rising ember particles in a 3D volume,
 * floating rock debris at several depths, and a scroll-driven camera
 * that dollies in as the page scrolls.
 *
 * Performance / safety: DPR capped, pauses when the tab is hidden,
 * one static frame under prefers-reduced-motion, pointer-events none,
 * full dispose on unmount, CSS wallpaper fallback underneath.
 */
export default function WallpaperScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const scene = new THREE.Scene();
    // No fog: nothing may dim or tint the wallpaper.

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    // Faithful colour: no tone mapping, sRGB output. The wallpaper
    // texture is sampled pass-through (see loadTexture), so what is
    // drawn is exactly the source image's brightness.
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    // ---- Wallpaper relief plane -------------------------------------
    const wallpaperUniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uShade: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uDepth: { value: 1.35 },
      uGlow: { value: 1 },
    };
    const wallpaperMaterial = track(
      new THREE.ShaderMaterial({
        uniforms: wallpaperUniforms,
        vertexShader: /* glsl */ `
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform vec2 uPointer;
          uniform float uDepth;
          varying vec2 vUv;
          varying float vRelief;
          void main() {
            vUv = uv;
            vec3 tex = texture2D(uTexture, uv).rgb;
            float lum = dot(tex, vec3(0.299, 0.587, 0.114));
            // Bright magic circle / flames rise toward the camera,
            // dark clouds sink back: the wallpaper becomes a relief.
            float relief = pow(lum, 1.4) * uDepth;
            // Gentle living ripple across the surface.
            relief += sin(uv.x * 14.0 + uTime * 0.7) *
                      cos(uv.y * 11.0 - uTime * 0.5) * 0.05;
            // Pointer bulge: surface swells toward the cursor.
            float d = distance(uv, uPointer * 0.5 + 0.5);
            relief += smoothstep(0.45, 0.0, d) * 0.35;
            vRelief = relief;
            vec3 pos = position;
            pos.z += relief;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTexture;
          varying vec2 vUv;
          void main() {
            // Brightness exactly like the source image: pure
            // pass-through, no multiplier, shade, glow or relief
            // shading. Depth comes from geometry/parallax only.
            vec3 tex = texture2D(uTexture, vUv).rgb;
            gl_FragColor = vec4(tex, 1.0);
          }
        `,
      }),
    );
    const wallpaper = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1, 1, 128, 72)),
      wallpaperMaterial,
    );
    wallpaper.position.z = -4;
    world.add(wallpaper);

    // Second, larger copy far behind for depth at the edges, at the
    // same faithful brightness (pass-through shader, opacity 1).
    const backdropMaterial = track(
      new THREE.ShaderMaterial({
        uniforms: { uTexture: wallpaperUniforms.uTexture },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTexture;
          varying vec2 vUv;
          void main() {
            gl_FragColor = vec4(texture2D(uTexture, vUv).rgb, 1.0);
          }
        `,
      }),
    );
    const backdrop = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1, 1)),
      backdropMaterial,
    );
    backdrop.position.z = -9;
    world.add(backdrop);

    // ---- Dr. Strange figure foreground layer -------------------------
    // A second copy of the wallpaper, masked to an ellipse around the
    // cloaked figure, placed closer to the camera. It parallaxes more
    // than the background and gently floats/sways, so the figure sits
    // in front of the magic circle with clear depth separation.
    const figureUniforms = {
      uTexture: wallpaperUniforms.uTexture,
      uShade: wallpaperUniforms.uShade,
      uGlow: wallpaperUniforms.uGlow,
    };
    const figureMaterial = track(
      new THREE.ShaderMaterial({
        uniforms: figureUniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTexture;
          varying vec2 vUv;
          void main() {
            // Elliptical soft mask centred on the cloaked figure
            // (centre-bottom of the wallpaper).
            vec2 c = vec2(0.495, 0.29);
            vec2 r = vec2(0.185, 0.34);
            float d = length((vUv - c) / r);
            float alpha = smoothstep(1.0, 0.85, d);
            if (alpha < 0.003) discard;
            vec3 tex = texture2D(uTexture, vUv).rgb;
            // Same faithful brightness as the background layer.
            gl_FragColor = vec4(tex, alpha);
          }
        `,
      }),
    );
    const figure = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1, 1)),
      figureMaterial,
    );
    figure.position.z = -0.6;
    world.add(figure);

    const loadTexture = (url: string, onFail?: () => void) => {
      new THREE.TextureLoader().load(
        url,
        (texture) => {
          // Pass-through sampling: keep the file's sRGB values
          // untouched so the shader draws the image at its exact
          // original brightness (no linear decode without re-encode).
          texture.colorSpace = THREE.NoColorSpace;
          track(texture);
          wallpaperUniforms.uTexture.value = texture;
          if (reducedMotion) renderFrame(0);
        },
        undefined,
        () => onFail?.(),
      );
    };
    loadTexture("/wallpaper.webp", () => loadTexture("/wallpaper.jpg"));

    // ---- Ember particles in a 3D volume ------------------------------
    const EMBERS = 520;
    const emberPositions = new Float32Array(EMBERS * 3);
    const emberSpeeds = new Float32Array(EMBERS);
    for (let i = 0; i < EMBERS; i++) {
      emberPositions[i * 3] = (Math.random() - 0.5) * 18;
      emberPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      emberPositions[i * 3 + 2] = -5 + Math.random() * 8;
      emberSpeeds[i] = 0.25 + Math.random() * 0.85;
    }
    const emberGeometry = track(new THREE.BufferGeometry());
    emberGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(emberPositions, 3),
    );
    const embers = new THREE.Points(
      emberGeometry,
      track(
        new THREE.PointsMaterial({
          color: 0xffa94d,
          size: 0.055,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          sizeAttenuation: true,
        }),
      ),
    );
    world.add(embers);

    // ---- Floating rocks at several depths ----------------------------
    const rockMaterial = track(
      new THREE.MeshStandardMaterial({
        color: 0x2a0d08,
        roughness: 0.95,
        metalness: 0.05,
        flatShading: true,
        emissive: 0x3d0f02,
        emissiveIntensity: 0.55,
      }),
    );
    const rocks: THREE.Mesh[] = [];
    for (let i = 0; i < 26; i++) {
      const size = 0.09 + Math.random() * 0.42;
      const rock = new THREE.Mesh(
        track(new THREE.IcosahedronGeometry(size, 0)),
        rockMaterial,
      );
      rock.position.set(
        (Math.random() - 0.5) * 17,
        (Math.random() - 0.5) * 10,
        -4.5 + Math.random() * 7.5,
      );
      rock.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      );
      rock.userData = {
        spinX: (Math.random() - 0.5) * 0.5,
        spinY: (Math.random() - 0.5) * 0.5,
        bobPhase: Math.random() * Math.PI * 2,
        baseY: rock.position.y,
      };
      rocks.push(rock);
      world.add(rock);
    }

    const emberLight = new THREE.PointLight(0xff6a00, 60, 30);
    emberLight.position.set(0, 0.5, 2.5);
    world.add(emberLight);
    world.add(new THREE.AmbientLight(0x40160a, 1.4));

    // ---- Layout / interaction -----------------------------------------
    const fitWallpaper = () => {
      const aspect = window.innerWidth / window.innerHeight;
      const imageAspect = 1672 / 941;
      // Cover-fit the relief plane at z=-4 with overscan for parallax.
      const distance = camera.position.z - wallpaper.position.z;
      const visibleHeight =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance;
      const visibleWidth = visibleHeight * aspect;
      let w = visibleWidth * 1.22;
      let h = w / imageAspect;
      if (h < visibleHeight * 1.22) {
        h = visibleHeight * 1.22;
        w = h * imageAspect;
      }
      wallpaper.scale.set(w, h, 1);
      backdrop.scale.set(w * 1.9, h * 1.9, 1);
      // Figure layer shares wallpaper framing, scaled for its depth.
      const figureDistance = camera.position.z - figure.position.z;
      const figureScale = figureDistance / distance;
      figure.scale.set(w * figureScale, h * figureScale, 1);
    };
    fitWallpaper();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      fitWallpaper();
      if (reducedMotion) renderFrame(0);
    };
    window.addEventListener("resize", onResize);

    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const clock = new THREE.Clock();
    let raf = 0;
    let running = true;

    function renderFrame(elapsed: number) {
      const progress = scrollProgress();
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // Camera orbits gently with the pointer and dollies in as the
      // page scrolls.
      camera.position.x = pointer.x * 0.85;
      camera.position.y = -pointer.y * 0.5 - progress * 1.9;
      camera.position.z = 11 - progress * 2.6;
      camera.lookAt(0, 0.35 - progress * 1.2, -2);

      wallpaperUniforms.uTime.value = elapsed;
      wallpaperUniforms.uPointer.value.set(pointer.x, -pointer.y);
      // No scroll darkening: wallpaper brightness stays exactly
      // like the source image at every scroll position.
      wallpaperUniforms.uShade.value = 1;
      // Firelight flicker: layered sines read as organic flame noise.
      const flicker =
        1 +
        Math.sin(elapsed * 7.3) * 0.045 +
        Math.sin(elapsed * 13.7 + 1.7) * 0.035 +
        Math.sin(elapsed * 2.9 + 0.6) * 0.05;
      wallpaperUniforms.uGlow.value = flicker;
      wallpaper.rotation.y = pointer.x * 0.045;
      wallpaper.rotation.x = -pointer.y * 0.03;
      backdrop.position.x = -pointer.x * 0.6;
      backdrop.position.y = pointer.y * 0.4;

      // Figure floats/breathes in front of the magic circle, sways
      // like a cape, and parallaxes opposite the background.
      figure.position.x = pointer.x * 0.28;
      figure.position.y =
        Math.sin(elapsed * 0.8) * 0.09 - progress * 0.55;
      figure.rotation.z = Math.sin(elapsed * 0.45) * 0.012;
      figure.rotation.y = pointer.x * 0.06;

      const positions = emberGeometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < EMBERS; i++) {
        positions[i * 3 + 1] += emberSpeeds[i] * 0.016;
        positions[i * 3] += Math.sin(elapsed * 0.8 + i) * 0.0016;
        if (positions[i * 3 + 1] > 5.8) positions[i * 3 + 1] = -5.8;
      }
      emberGeometry.attributes.position.needsUpdate = true;

      rocks.forEach((rock) => {
        rock.rotation.x += rock.userData.spinX * 0.016;
        rock.rotation.y += rock.userData.spinY * 0.016;
        rock.position.y =
          rock.userData.baseY +
          Math.sin(elapsed * 0.55 + rock.userData.bobPhase) * 0.22;
      });

      // Scene light shares the shader flicker; rocks catch the same
      // firelight so the whole scene breathes together.
      emberLight.intensity = 58 * flicker;
      rockMaterial.emissiveIntensity = 0.45 + (flicker - 0.87) * 0.9;
      renderer.render(scene, camera);
    }

    const loop = () => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      renderFrame(clock.getElapsedTime());
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reducedMotion) {
        running = true;
        clock.getDelta();
        loop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      renderFrame(0);
    } else {
      loop();
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        backgroundColor: "#721e11",
        backgroundImage: "url('/wallpaper.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}
