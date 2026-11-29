import { Component, Suspense, lazy, useCallback, useEffect, useState, type ReactNode } from "react";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override componentDidCatch() {
    this.props.onError();
  }

  override render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function HeroCanvasWrapper() {
  const [mounted, setMounted] = useState(false);
  const [webglOk, setWebglOk] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const hasWebGL = supportsWebGL();
    setWebglOk(hasWebGL);
    if (!hasWebGL) {
      setSceneReady(true);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    setMounted(true);

    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scene-ready={sceneReady ? "true" : undefined}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85 transition-opacity duration-700"
    >
      {mounted && webglOk && (
        <CanvasErrorBoundary onError={handleReady}>
          <Suspense fallback={null}>
            <HeroScene3D reducedMotion={reducedMotion} onReady={handleReady} />
          </Suspense>
        </CanvasErrorBoundary>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/85 via-background/35 to-transparent rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/55 to-transparent" />
    </div>
  );
}