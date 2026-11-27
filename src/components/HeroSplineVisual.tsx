"use client";

import { useState, useEffect, useSyncExternalStore, Component, ComponentType, ErrorInfo, ReactNode } from "react";
import AbstractVisual from "./AbstractVisual";

const emptySubscribe = () => () => {};

function getHeroSplineCapable(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.innerWidth < 768 || window.matchMedia("(max-width: 767px)").matches;
  if (reduced || mobile) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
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
  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error("Spline component error caught by boundary:", error);
    this.props.onError();
  }
  componentDidUpdate(prevProps: { children: ReactNode }) {
    if (prevProps.children !== this.props.children && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) return <AbstractVisual />;
    return this.props.children;
  }
}

type SplineProps = {
  scene: string;
  onLoad?: () => void;
  onError?: () => void;
};

export default function HeroSplineVisual() {
  const [splineFailed, setSplineFailed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [SplineComponent, setSplineComponent] = useState<ComponentType<SplineProps> | null>(null);
  const capable = useSyncExternalStore(emptySubscribe, getHeroSplineCapable, () => false);

  useEffect(() => {
    if (!capable || splineFailed || SplineComponent) return;
    let active = true;
    const timer = setTimeout(() => {
      import("@splinetool/react-spline")
        .then((mod) => {
          if (!active) return;
          const Loaded = (mod.default ?? mod) as unknown as ComponentType<SplineProps>;
          if (typeof Loaded === "function") {
            setSplineComponent(() => Loaded);
          } else {
            setSplineFailed(true);
          }
        })
        .catch((e) => {
          console.error("Spline import failed:", e);
          if (active) setSplineFailed(true);
        });
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [capable, splineFailed, SplineComponent]);

  useEffect(() => {
    if (!capable || splineFailed) return;
    const handleMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const x = (e.clientX - centerX) / centerX;
      const y = (e.clientY - centerY) / centerY;
      setMousePos({ x: x * -10, y: y * -10 });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [capable, splineFailed]);

  if (!capable || splineFailed || !SplineComponent) {
    return <AbstractVisual />;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden z-0">
      <SplineErrorBoundary onError={() => setSplineFailed(true)}>
        <div
          className="w-full h-full transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${-mousePos.x}px, ${-mousePos.y}px) scale(1.02)`,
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
            "linear-gradient(to right, rgba(6,19,34,0.92) 0%, transparent 30%, transparent 65%, rgba(6,19,34,0.92) 100%), linear-gradient(to bottom, rgba(6,19,34,0.5) 0%, transparent 50%, rgba(6,19,34,0.7) 100%)",
        }}
      />
    </div>
  );
}
