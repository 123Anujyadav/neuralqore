"use client";

import { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from "react";
import AbstractVisual from "./AbstractVisual";

function hasWebGL(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return !!gl;
  } catch (e) {
    return false;
  }
}

class SplineErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Spline component error caught by boundary:", error);
    this.props.onError();
  }
  componentDidUpdate(prevProps: any) {
    if (prevProps.children !== this.props.children && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) return <AbstractVisual />;
    return this.props.children;
  }
}

export default function HeroSplineVisual() {
  const [splineReady, setSplineReady] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [webGLAvailable, setWebGLAvailable] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [SplineComponent, setSplineComponent] = useState<any>(null);
  const initRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768 || window.matchMedia("(max-width: 767px)").matches;
    setIsMobile(mobile);
    const available = hasWebGL();
    setWebGLAvailable(available);

    if (reduced || mobile || !available) {
      setSplineFailed(true);
      setAttempted(true);
      initRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (initRef.current) return;
    const reduced = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
    if (attempted || !webGLAvailable || reduced || isMobile || splineReady || splineFailed) return;
    initRef.current = true;
    setAttempted(true);

    const timer = setTimeout(() => {
      import("@splinetool/react-spline")
        .then((mod) => {
          const Component = (mod as any).default || (mod as any).Spline || mod;
          if (Component && typeof Component === "function") {
            setSplineComponent(() => Component);
            setSplineReady(true);
          } else {
            setSplineFailed(true);
          }
        })
        .catch((e) => {
          console.error("Spline import failed:", e);
          setSplineFailed(true);
        });
    }, 150);
    return () => clearTimeout(timer);
  }, [attempted, webGLAvailable, isMobile, splineReady, splineFailed]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !webGLAvailable || splineFailed || isMobile) return;
    const handleMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const x = (e.clientX - centerX) / centerX;
      const y = (e.clientY - centerY) / centerY;
      setMousePos({ x: x * -10, y: y * -10 });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [webGLAvailable, splineFailed, isMobile]);

  const reduced = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  if (reduced || isMobile || !webGLAvailable || splineFailed) {
    return <AbstractVisual />;
  }

  if (!splineReady || !SplineComponent) {
    return <AbstractVisual />;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden z-0">
      <SplineErrorBoundary onError={() => setSplineFailed(true)}>
        <div
          className="w-full h-full transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${ -mousePos.x }px, ${ -mousePos.y }px) scale(1.02)`,
          }}
        >
          <SplineComponent
            scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
            onLoad={() => {}}
            onError={() => setSplineFailed(true)}
          />
        </div>
      </SplineErrorBoundary>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(6,6,10,0.92) 0%, transparent 30%, transparent 65%, rgba(6,6,10,0.92) 100%), linear-gradient(to bottom, rgba(6,6,10,0.5) 0%, transparent 50%, rgba(6,6,10,0.7) 100%)",
        }}
      />
    </div>
  );
}