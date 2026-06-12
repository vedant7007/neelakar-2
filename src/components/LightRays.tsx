"use client";

import { useRef, useEffect, useState } from "react";

type RaysOrigin = "top-center" | "top-left" | "top-right" | "right" | "left" | "bottom-center" | "bottom-right" | "bottom-left";

interface LightRaysProps {
  raysOrigin?: RaysOrigin;
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  pulsating?: boolean;
  fadeDistance?: number;
  saturation?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  noiseAmount?: number;
  distortion?: number;
  className?: string;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [1, 1, 1];
};

const getAnchorAndDir = (origin: RaysOrigin, w: number, h: number) => {
  const outside = 0.2;
  switch (origin) {
    case "top-left": return { anchor: [0, -outside * h] as [number, number], dir: [0, 1] as [number, number] };
    case "top-right": return { anchor: [w, -outside * h] as [number, number], dir: [0, 1] as [number, number] };
    case "left": return { anchor: [-outside * w, 0.5 * h] as [number, number], dir: [1, 0] as [number, number] };
    case "right": return { anchor: [(1 + outside) * w, 0.5 * h] as [number, number], dir: [-1, 0] as [number, number] };
    case "bottom-left": return { anchor: [0, (1 + outside) * h] as [number, number], dir: [0, -1] as [number, number] };
    case "bottom-center": return { anchor: [0.5 * w, (1 + outside) * h] as [number, number], dir: [0, -1] as [number, number] };
    case "bottom-right": return { anchor: [w, (1 + outside) * h] as [number, number], dir: [0, -1] as [number, number] };
    default: return { anchor: [0.5 * w, -outside * h] as [number, number], dir: [0, 1] as [number, number] };
  }
};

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
}: LightRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0].isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    let animId: number | null = null;
    let renderer: any = null;
    const mousePos = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };

    const init = async () => {
      if (!containerRef.current) return;

      const { Renderer, Program, Triangle, Mesh } = await import("ogl");

      if (!containerRef.current) return;

      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: true });
      const gl = renderer.gl;
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";

      while (containerRef.current.firstChild) containerRef.current.removeChild(containerRef.current.firstChild);
      containerRef.current.appendChild(gl.canvas);

      const vert = `attribute vec2 position;varying vec2 vUv;void main(){vUv=position*0.5+0.5;gl_Position=vec4(position,0.0,1.0);}`;

      const frag = `precision highp float;
uniform float iTime;uniform vec2 iResolution;uniform vec2 rayPos;uniform vec2 rayDir;
uniform vec3 raysColor;uniform float raysSpeed;uniform float lightSpread;uniform float rayLength;
uniform float pulsating;uniform float fadeDistance;uniform float saturation;
uniform vec2 mousePos;uniform float mouseInfluence;uniform float noiseAmount;uniform float distortion;
varying vec2 vUv;
float noise(vec2 st){return fract(sin(dot(st.xy,vec2(12.9898,78.233)))*43758.5453123);}
float rayStr(vec2 src,vec2 dir,vec2 coord,float sA,float sB,float spd){
vec2 s2c=coord-src;vec2 dn=normalize(s2c);float ca=dot(dn,dir);
float da=ca+distortion*sin(iTime*2.0+length(s2c)*0.01)*0.2;
float sf=pow(max(da,0.0),1.0/max(lightSpread,0.001));
float dist=length(s2c);float md=iResolution.x*rayLength;
float lf=clamp((md-dist)/md,0.0,1.0);
float ff=clamp((iResolution.x*fadeDistance-dist)/(iResolution.x*fadeDistance),0.5,1.0);
float p=pulsating>0.5?(0.8+0.2*sin(iTime*spd*3.0)):1.0;
float bs=clamp((0.45+0.15*sin(da*sA+iTime*spd))+(0.3+0.2*cos(-da*sB+iTime*spd)),0.0,1.0);
return bs*lf*ff*sf*p;}
void main(){vec2 coord=vec2(gl_FragCoord.x,iResolution.y-gl_FragCoord.y);
vec2 fd=rayDir;if(mouseInfluence>0.0){vec2 mp=mousePos*iResolution.xy;
vec2 md=normalize(mp-rayPos);fd=normalize(mix(rayDir,md,mouseInfluence));}
vec4 r1=vec4(1.0)*rayStr(rayPos,fd,coord,36.2214,21.11349,1.5*raysSpeed);
vec4 r2=vec4(1.0)*rayStr(rayPos,fd,coord,22.3991,18.0234,1.1*raysSpeed);
gl_FragColor=r1*0.5+r2*0.4;
if(noiseAmount>0.0){float n=noise(coord*0.01+iTime*0.1);gl_FragColor.rgb*=(1.0-noiseAmount+noiseAmount*n);}
float b=1.0-(coord.y/iResolution.y);
gl_FragColor.x*=0.1+b*0.8;gl_FragColor.y*=0.3+b*0.6;gl_FragColor.z*=0.5+b*0.5;
if(saturation!=1.0){float g=dot(gl_FragColor.rgb,vec3(0.299,0.587,0.114));
gl_FragColor.rgb=mix(vec3(g),gl_FragColor.rgb,saturation);}
gl_FragColor.rgb*=raysColor;}`;

      const uniforms: Record<string, { value: any }> = {
        iTime: { value: 0 }, iResolution: { value: [1, 1] },
        rayPos: { value: [0, 0] }, rayDir: { value: [0, 1] },
        raysColor: { value: hexToRgb(raysColor) }, raysSpeed: { value: raysSpeed },
        lightSpread: { value: lightSpread }, rayLength: { value: rayLength },
        pulsating: { value: pulsating ? 1.0 : 0.0 }, fadeDistance: { value: fadeDistance },
        saturation: { value: saturation }, mousePos: { value: [0.5, 0.5] },
        mouseInfluence: { value: mouseInfluence }, noiseAmount: { value: noiseAmount },
        distortion: { value: distortion },
      };

      const geometry = new Triangle(gl);
      const program = new Program(gl, { vertex: vert, fragment: frag, uniforms });
      const mesh = new Mesh(gl, { geometry, program });

      const resize = () => {
        if (!containerRef.current || !renderer) return;
        const { clientWidth: wCSS, clientHeight: hCSS } = containerRef.current;
        renderer.setSize(wCSS, hCSS);
        const dpr = renderer.dpr;
        const w = wCSS * dpr, h = hCSS * dpr;
        uniforms.iResolution.value = [w, h];
        const { anchor, dir } = getAnchorAndDir(raysOrigin, w, h);
        uniforms.rayPos.value = anchor;
        uniforms.rayDir.value = dir;
      };

      const loop = (t: number) => {
        uniforms.iTime.value = t * 0.001;
        if (followMouse && mouseInfluence > 0) {
          smoothMouse.x = smoothMouse.x * 0.92 + mousePos.x * 0.08;
          smoothMouse.y = smoothMouse.y * 0.92 + mousePos.y * 0.08;
          uniforms.mousePos.value = [smoothMouse.x, smoothMouse.y];
        }
        try { renderer.render({ scene: mesh }); } catch { return; }
        animId = requestAnimationFrame(loop);
      };

      const onMouse = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        mousePos.x = (e.clientX - rect.left) / rect.width;
        mousePos.y = (e.clientY - rect.top) / rect.height;
      };

      window.addEventListener("resize", resize);
      if (followMouse) window.addEventListener("mousemove", onMouse);
      resize();
      animId = requestAnimationFrame(loop);

      return () => {
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener("resize", resize);
        if (followMouse) window.removeEventListener("mousemove", onMouse);
        try {
          const ext = renderer?.gl?.getExtension("WEBGL_lose_context");
          if (ext) ext.loseContext();
          if (renderer?.gl?.canvas?.parentNode) renderer.gl.canvas.parentNode.removeChild(renderer.gl.canvas);
        } catch {}
      };
    };

    let cleanup: (() => void) | undefined;
    init().then((c) => { cleanup = c; });

    return () => { if (cleanup) cleanup(); };
  }, [isVisible, raysOrigin, raysColor, raysSpeed, lightSpread, rayLength, pulsating, fadeDistance, saturation, followMouse, mouseInfluence, noiseAmount, distortion]);

  return <div ref={containerRef} className={`w-full h-full pointer-events-none overflow-hidden ${className}`} />;
}
