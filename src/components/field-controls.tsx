import { Download, RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  BACKGROUNDS,
  BACKGROUND_IDS,
  COUNT_MAX,
  COUNT_MIN,
  EFFECTS,
  EFFECT_IDS,
  FORCE_MAX,
  FORCE_MIN,
  NEON_IDS,
  PALETTES,
  SOFT_IDS,
  SWIRL_MAX,
  SWIRL_MIN,
  formatCount,
  type BackgroundId,
  type ColorId,
  type EffectId,
  type FieldSettings,
} from "@/lib/field-presets";

type Props = {
  settings: FieldSettings;
  open: boolean;
  onToggle: () => void;
  onChange: (patch: Partial<FieldSettings>) => void;
  onReset: () => void;
  onCapture: () => void;
  capturing: boolean;
};

export function FieldControls({ settings, open, onToggle, onChange, onReset, onCapture, capturing }: Props) {
  return (
    <>
      <button type="button" className="controls-toggle" onClick={onToggle} aria-expanded={open}>
        <SlidersHorizontal aria-hidden="true" />
        <span>{open ? "Ocultar" : "Controles"}</span>
      </button>

      <aside className={open ? "dock" : "dock is-closed"} aria-hidden={!open}>
        <header className="dock-head">
          <div>
            <p className="eyebrow">Campo</p>
            <h1>Estela</h1>
          </div>
          <p className="count" aria-hidden="true">
            {formatCount(settings.count)}
          </p>
        </header>
        <p className="lede">El neón cambia poco a poco. Pulsa para un impulso.</p>

        <fieldset className="choice">
          <legend>Color</legend>
          <div className="chips" role="radiogroup" aria-label="Colores neón">
            {NEON_IDS.map((id) => (
              <ColorChip
                key={id}
                name={PALETTES[id].name}
                pip={id === "ciclo" ? undefined : PALETTES[id].pip}
                cycle={id === "ciclo"}
                on={settings.palette === id}
                onClick={() => onChange({ palette: id satisfies ColorId })}
              />
            ))}
            <label className={settings.palette === "custom" ? "swatch is-on custom" : "swatch custom"}>
              <span className="sr-only">Color propio</span>
              <input
                type="color"
                value={settings.customInk ?? "#3ef0ff"}
                aria-label="Color propio"
                onChange={(e) =>
                  onChange({
                    palette: "custom",
                    customInk: e.target.value.toLowerCase(),
                  })
                }
              />
            </label>
          </div>
          <div className="chips" role="radiogroup" aria-label="Otros tonos">
            {SOFT_IDS.map((id) => (
              <ColorChip
                key={id}
                name={PALETTES[id].name}
                pip={PALETTES[id].pip}
                on={settings.palette === id}
                onClick={() => onChange({ palette: id })}
              />
            ))}
          </div>
          <Slider
            label="Cambio"
            min={0}
            max={1}
            step={0.01}
            value={settings.shift}
            display={settings.shift === 0 ? "Quieto" : `${Math.round(settings.shift * 100)}%`}
            onChange={(shift) => onChange({ shift })}
          />
        </fieldset>

        <fieldset className="choice">
          <legend>Efecto</legend>
          <div className="chips" role="radiogroup" aria-label="Efecto">
            {EFFECT_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={settings.effect === id}
                className={settings.effect === id ? "chip is-on" : "chip"}
                onClick={() => onChange({ effect: id satisfies EffectId })}
              >
                {EFFECTS[id].name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="sliders">
          <Slider
            label="Cantidad"
            min={COUNT_MIN}
            max={COUNT_MAX}
            step={20}
            value={settings.count}
            display={formatCount(settings.count)}
            onChange={(count) => onChange({ count })}
          />
          <Slider
            label="Fuerza"
            min={FORCE_MIN}
            max={FORCE_MAX}
            step={0.01}
            value={settings.force}
            display={settings.force.toFixed(2)}
            onChange={(force) => onChange({ force })}
          />
          <Slider
            label="Giro"
            min={SWIRL_MIN}
            max={SWIRL_MAX}
            step={0.01}
            value={settings.swirl}
            display={settings.swirl.toFixed(2)}
            onChange={(swirl) => onChange({ swirl })}
          />
          <Slider
            label="Estela"
            min={0}
            max={1}
            step={0.01}
            value={settings.trail}
            display={`${Math.round(settings.trail * 100)}%`}
            onChange={(trail) => onChange({ trail })}
          />
        </div>

        <fieldset className="choice">
          <legend>Fondo</legend>
          <div className="swatches" role="radiogroup" aria-label="Color de fondo">
            {BACKGROUND_IDS.map((id) => {
              const preset = BACKGROUNDS[id];
              const on = settings.background === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={preset.name}
                  className={on ? "swatch is-on" : "swatch"}
                  onClick={() => onChange({ background: id satisfies BackgroundId })}
                >
                  <span className="swatch-dot" style={{ backgroundColor: preset.color }} />
                </button>
              );
            })}
            <label className={settings.background === "custom" ? "swatch is-on custom" : "swatch custom"}>
              <span className="sr-only">Color personalizado</span>
              <input
                type="color"
                value={settings.customBackground ?? "#07080a"}
                aria-label="Color de fondo personalizado"
                onChange={(e) =>
                  onChange({
                    background: "custom",
                    customBackground: e.target.value.toLowerCase(),
                  })
                }
              />
            </label>
          </div>
        </fieldset>

        <div className="actions">
          <button type="button" className="btn btn-ghost" onClick={onReset}>
            <RotateCcw aria-hidden="true" />
            Reiniciar
          </button>
          <button type="button" className="btn btn-primary" onClick={onCapture} disabled={capturing}>
            <Download aria-hidden="true" />
            {capturing ? "Guardando" : "Captura"}
          </button>
        </div>
        <p className="hint">Flechas para mover el foco · espacio para pulsar · R reinicia · C captura</p>
      </aside>
    </>
  );
}

function ColorChip({
  name,
  pip,
  cycle,
  on,
  onClick,
}: {
  name: string;
  pip?: string;
  cycle?: boolean;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" role="radio" aria-checked={on} className={on ? "chip is-on" : "chip"} onClick={onClick}>
      <span className={cycle ? "pip pip-ciclo" : "pip"} style={pip ? { backgroundColor: pip } : undefined} />
      {name}
    </button>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  display,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="slider">
      <span className="slider-top">
        <span>{label}</span>
        <span className="slider-value">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
