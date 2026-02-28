"use client";
import { useRef, useEffect, useState } from "react";
import { Renderer, Program, Triangle, Mesh } from "ogl";
import "./LightRays.css";

const hexToRgb = (hex) => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255]
    : [1, 1, 1];
};

const getAnchorAndDir = (origin, w, h) => {
  const outside = 0.15;
  const map = {
    "top-left": { anchor: [0, -outside * h], dir: [0, 1] },
    "top-right": { anchor: [w, -outside * h], dir: [0, 1] },
    "top-center": { anchor: [0.5 * w, -outside * h], dir: [0, 1] },
    left: { anchor: [-outside * w, 0.5 * h], dir: [1, 0] },
    right: { anchor: [(1 + outside) * w, 0.5 * h], dir: [-1, 0] },
    "bottom-left": { anchor: [0, (1 + outside) * h], dir: [0, -1] },
    "bottom-center": { anchor: [0.5 * w, (1 + outside) * h], dir: [0, -1] },
    "bottom-right": { anchor: [w, (1 + outside) * h], dir: [0, -1] },
  };
  return map[origin] || map["top-center"];
};

const VERT = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAG = `precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 rayPos;
uniform vec2 rayDir;
uniform vec3 raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform float pulsating;
uniform float fadeDistance;
uniform float saturation;
uniform vec2 mousePos;
uniform float mouseInfluence;
uniform float noiseAmount;
uniform float distortion;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float rayStrength(vec2 src, vec2 dir, vec2 coord, float seedA, float seedB, float spd) {
  vec2 toCoord = coord - src;
  vec2 n = normalize(toCoord);
  float cosA = dot(n, dir);
  float distortA = cosA + distortion * sin(iTime * 1.8 + length(toCoord) * 0.008) * 0.25;
  float spread = pow(max(distortA, 0.0), 1.0 / max(lightSpread, 0.001));
  float dist = length(toCoord);
  float maxDist = iResolution.x * rayLength;
  float lenFall = clamp((maxDist - dist) / maxDist, 0.0, 1.0);
  float fadeFall = clamp((iResolution.x * fadeDistance - dist) / (iResolution.x * fadeDistance), 0.4, 1.0);
  float pulse = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * spd * 2.5)) : 1.0;
  float base = clamp(
    (0.45 + 0.15 * sin(distortA * seedA + iTime * spd)) +
    (0.3 + 0.2 * cos(-distortA * seedB + iTime * spd)),
    0.0, 1.0
  );
  return base * lenFall * fadeFall * spread * pulse;
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, iResolution.y - gl_FragCoord.y);
  vec2 fDir = rayDir;
  if (mouseInfluence > 0.0) {
    vec2 mPos = mousePos * iResolution.xy;
    vec2 mDir = normalize(mPos - rayPos);
    fDir = normalize(mix(rayDir, mDir, mouseInfluence));
  }

  vec4 r1 = vec4(1.0) * rayStrength(rayPos, fDir, coord, 36.22, 21.11, 1.5 * raysSpeed);
  vec4 r2 = vec4(1.0) * rayStrength(rayPos, fDir, coord, 22.40, 18.02, 1.1 * raysSpeed);
  vec4 r3 = vec4(1.0) * rayStrength(rayPos, fDir, coord, 15.83, 29.47, 0.8 * raysSpeed);

  vec4 col = r1 * 0.45 + r2 * 0.35 + r3 * 0.15;

  if (noiseAmount > 0.0) {
    float n = smoothNoise(coord * 0.008 + iTime * 0.08);
    col.rgb *= (1.0 - noiseAmount * 0.5 + noiseAmount * n);
  }

  float brightness = 1.0 - (coord.y / iResolution.y);
  col.x *= 0.12 + brightness * 0.85;
  col.y *= 0.32 + brightness * 0.65;
  col.z *= 0.55 + brightness * 0.45;

  if (saturation != 1.0) {
    float gray = dot(col.rgb, vec3(0.299, 0.587, 0.114));
    col.rgb = mix(vec3(gray), col.rgb, saturation);
  }
  col.rgb *= raysColor;

  gl_FragColor = col;
}`;

export default function LightRays({
  raysOrigin = "top-center",
  raysColor = "#ffffff",
  raysSpeed = 1,
  lightSpread = 1,
  rayLength = 2,
  pulsating = false,
  fadeDistance = 1.0,
  saturation = 1.0,
  followMouse = true,
  mouseInfluence = 0.1,
  noiseAmount = 0.0,
  distortion = 0.0,
  className = "",
}) {
  const containerRef = useRef(null);
  const uniformsRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const smoothMouseRef = useRef({ x: 0.5, y: 0.5 });
  const animationIdRef = useRef(null);
  const cleanupRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection observer — only render when visible
  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      ([e]) => setIsVisible(e.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // Main WebGL setup
  useEffect(() => {
    if (!isVisible || !containerRef.current) return;
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }

    const init = async () => {
      if (!containerRef.current) return;
      await new Promise((r) => setTimeout(r, 16));
      if (!containerRef.current) return;

      // Lower DPR on mobile for performance
      const isMobile = window.innerWidth < 768;
      const maxDpr = isMobile ? 1 : Math.min(window.devicePixelRatio, 2);

      let renderer;
      try {
        renderer = new Renderer({ dpr: maxDpr, alpha: true });
      } catch {
        console.warn("WebGL not supported");
        return;
      }

      rendererRef.current = renderer;
      const gl = renderer.gl;
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";

      while (containerRef.current?.firstChild) {
        containerRef.current.removeChild(containerRef.current.firstChild);
      }
      containerRef.current.appendChild(gl.canvas);

      const uniforms = {
        iTime: { value: 0 },
        iResolution: { value: [1, 1] },
        rayPos: { value: [0, 0] },
        rayDir: { value: [0, 1] },
        raysColor: { value: hexToRgb(raysColor) },
        raysSpeed: { value: raysSpeed },
        lightSpread: { value: lightSpread },
        rayLength: { value: rayLength },
        pulsating: { value: pulsating ? 1.0 : 0.0 },
        fadeDistance: { value: fadeDistance },
        saturation: { value: saturation },
        mousePos: { value: [0.5, 0.5] },
        mouseInfluence: { value: isMobile ? 0 : mouseInfluence },
        noiseAmount: { value: noiseAmount },
        distortion: { value: distortion },
      };
      uniformsRef.current = uniforms;

      const geometry = new Triangle(gl);
      const program = new Program(gl, { vertex: VERT, fragment: FRAG, uniforms });
      const mesh = new Mesh(gl, { geometry, program });
      meshRef.current = mesh;

      const updateSize = () => {
        if (!containerRef.current || !renderer) return;
        const { clientWidth: cw, clientHeight: ch } = containerRef.current;
        renderer.setSize(cw, ch);
        const dpr = renderer.dpr;
        uniforms.iResolution.value = [cw * dpr, ch * dpr];
        const { anchor, dir } = getAnchorAndDir(raysOrigin, cw * dpr, ch * dpr);
        uniforms.rayPos.value = anchor;
        uniforms.rayDir.value = dir;
      };

      const loop = (t) => {
        if (!rendererRef.current || !uniformsRef.current || !meshRef.current) return;
        uniforms.iTime.value = t * 0.001;

        if (followMouse && mouseInfluence > 0 && !isMobile) {
          const s = 0.92;
          smoothMouseRef.current.x = smoothMouseRef.current.x * s + mouseRef.current.x * (1 - s);
          smoothMouseRef.current.y = smoothMouseRef.current.y * s + mouseRef.current.y * (1 - s);
          uniforms.mousePos.value = [smoothMouseRef.current.x, smoothMouseRef.current.y];
        }

        try {
          renderer.render({ scene: mesh });
          animationIdRef.current = requestAnimationFrame(loop);
        } catch {
          console.warn("WebGL render error");
        }
      };

      // Handle context loss gracefully
      gl.canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
      });

      window.addEventListener("resize", updateSize);
      updateSize();
      animationIdRef.current = requestAnimationFrame(loop);

      cleanupRef.current = () => {
        if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
        window.removeEventListener("resize", updateSize);
        try {
          const ext = gl.getExtension("WEBGL_lose_context");
          if (ext) ext.loseContext();
          if (gl.canvas?.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
        } catch {}
        rendererRef.current = null;
        uniformsRef.current = null;
        meshRef.current = null;
      };
    };

    init();
    return () => {
      if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null; }
    };
  }, [isVisible, raysOrigin, raysColor, raysSpeed, lightSpread, rayLength, pulsating, fadeDistance, saturation, followMouse, mouseInfluence, noiseAmount, distortion]);

  // Live uniform updates
  useEffect(() => {
    if (!uniformsRef.current) return;
    const u = uniformsRef.current;
    u.raysColor.value = hexToRgb(raysColor);
    u.raysSpeed.value = raysSpeed;
    u.lightSpread.value = lightSpread;
    u.rayLength.value = rayLength;
    u.pulsating.value = pulsating ? 1.0 : 0.0;
    u.fadeDistance.value = fadeDistance;
    u.saturation.value = saturation;
    u.noiseAmount.value = noiseAmount;
    u.distortion.value = distortion;
  }, [raysColor, raysSpeed, lightSpread, rayLength, pulsating, fadeDistance, saturation, noiseAmount, distortion]);

  // Mouse + touch tracking
  useEffect(() => {
    if (!followMouse) return;
    const onMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      mouseRef.current = {
        x: (cx - rect.left) / rect.width,
        y: (cy - rect.top) / rect.height,
      };
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, [followMouse]);

  return <div ref={containerRef} className={`light-rays-container ${className}`.trim()} />;
}