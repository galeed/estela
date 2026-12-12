import { useEffect, useRef, type MutableRefObject } from "react";
import { createFieldEngine, type FieldEngineApi } from "@/lib/field-engine";
import type { ResolvedField } from "@/lib/field-presets";

type Props = {
  field: ResolvedField;
  engineRef: MutableRefObject<FieldEngineApi | null>;
};

export function ParticleField({ field, engineRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef(field);
  fieldRef.current = field;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = createFieldEngine(canvas, () => fieldRef.current);
    engineRef.current = engine;
    return () => {
      engine.stop();
      if (engineRef.current === engine) engineRef.current = null;
    };
  }, [engineRef]);

  return (
    <canvas
      ref={canvasRef}
      className="field-canvas"
      aria-label="Campo de partículas. Mueve el puntero para que giren hacia él. Pulsa para un impulso."
    />
  );
}
