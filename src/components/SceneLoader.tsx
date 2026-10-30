"use client";

import { Component, type ReactNode, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

// three.js gira solo nel browser: niente SSR per il canvas.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** Senza WebGL (browser vecchi, GPU bloccata) la card resta comunque in piedi. */
let webglSupport: boolean | undefined;
function hasWebGL() {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

const noop = () => () => {};

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SceneLoader() {
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  if (!webgl) return null;

  return (
    <div className="fixed inset-0 animate-fade-in">
      <SceneBoundary>
        <Scene />
      </SceneBoundary>
    </div>
  );
}
