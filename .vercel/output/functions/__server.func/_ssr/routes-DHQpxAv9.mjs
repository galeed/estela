import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Download, n as SlidersHorizontal, r as RotateCcw } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DHQpxAv9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NEON_IDS = [
	"cian",
	"magenta",
	"lima",
	"violeta",
	"ambar",
	"ciclo"
];
var SOFT_IDS = [
	"hielo",
	"brasa",
	"musgo",
	"espectro",
	"tinta"
];
var PALETTE_IDS = [...NEON_IDS, ...SOFT_IDS];
var EFFECT_IDS = [
	"filamento",
	"pulso",
	"chispa",
	"eco",
	"puntos"
];
var EFFECTS = {
	filamento: { name: "Filamento" },
	pulso: { name: "Pulso" },
	chispa: { name: "Chispa" },
	eco: { name: "Eco" },
	puntos: { name: "Puntos" }
};
var BACKGROUND_IDS = [
	"vacio",
	"grafito",
	"pizarra",
	"niebla",
	"papel"
];
var PALETTES = {
	cian: {
		id: "cian",
		name: "Cian",
		h0: 168,
		h1: 198,
		wrap: false,
		s: 100,
		l: 64,
		lDark: 34,
		pip: "#3ef0ff"
	},
	magenta: {
		id: "magenta",
		name: "Magenta",
		h0: 304,
		h1: 336,
		wrap: false,
		s: 100,
		l: 64,
		lDark: 36,
		pip: "#ff3dce"
	},
	lima: {
		id: "lima",
		name: "Lima",
		h0: 78,
		h1: 108,
		wrap: false,
		s: 100,
		l: 60,
		lDark: 32,
		pip: "#c6ff3a"
	},
	violeta: {
		id: "violeta",
		name: "Violeta",
		h0: 258,
		h1: 292,
		wrap: false,
		s: 100,
		l: 66,
		lDark: 38,
		pip: "#b06bff"
	},
	ambar: {
		id: "ambar",
		name: "Ámbar",
		h0: 24,
		h1: 52,
		wrap: false,
		s: 100,
		l: 60,
		lDark: 34,
		pip: "#ffb020"
	},
	ciclo: {
		id: "ciclo",
		name: "Ciclo",
		h0: 0,
		h1: 336,
		wrap: false,
		s: 100,
		l: 64,
		lDark: 36,
		pip: "#3ef0ff"
	},
	hielo: {
		id: "hielo",
		name: "Hielo",
		h0: 186,
		h1: 226,
		wrap: false,
		s: 58,
		l: 72,
		lDark: 32,
		pip: "#9fd4e4"
	},
	brasa: {
		id: "brasa",
		name: "Brasa",
		h0: 352,
		h1: 28,
		wrap: true,
		s: 74,
		l: 64,
		lDark: 34,
		pip: "#e36a45"
	},
	musgo: {
		id: "musgo",
		name: "Musgo",
		h0: 136,
		h1: 176,
		wrap: false,
		s: 42,
		l: 62,
		lDark: 28,
		pip: "#7dae86"
	},
	espectro: {
		id: "espectro",
		name: "Espectro",
		h0: 0,
		h1: 336,
		wrap: false,
		s: 68,
		l: 64,
		lDark: 32,
		pip: "#d7b4ff"
	},
	tinta: {
		id: "tinta",
		name: "Tinta",
		h0: 214,
		h1: 248,
		wrap: false,
		s: 12,
		l: 84,
		lDark: 22,
		pip: "#c5c8ce"
	}
};
var BACKGROUNDS = {
	vacio: {
		id: "vacio",
		name: "Vacío",
		color: "#07080a",
		light: false
	},
	grafito: {
		id: "grafito",
		name: "Grafito",
		color: "#14171c",
		light: false
	},
	pizarra: {
		id: "pizarra",
		name: "Pizarra",
		color: "#1a2330",
		light: false
	},
	niebla: {
		id: "niebla",
		name: "Niebla",
		color: "#d5dde4",
		light: true
	},
	papel: {
		id: "papel",
		name: "Papel",
		color: "#f3efe6",
		light: true
	}
};
var DEFAULT_SETTINGS = {
	count: 1600,
	force: 1.2,
	swirl: 1,
	trail: .68,
	palette: "cian",
	shift: .42,
	effect: "filamento",
	customInk: "#3ef0ff",
	background: "vacio",
	customBackground: null
};
var COUNT_MAX = 4200;
var FORCE_MIN = .15;
var FORCE_MAX = 2.6;
var SWIRL_MAX = 1.8;
var HEX = /^#[0-9a-fA-F]{6}$/;
function isHex(value) {
	return typeof value === "string" && HEX.test(value);
}
function clampNum(value, min, max, fallback) {
	const n = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(max, Math.max(min, n));
}
function isPalette(value) {
	return value === "custom" || typeof value === "string" && PALETTE_IDS.includes(value);
}
function isEffect(value) {
	return typeof value === "string" && EFFECT_IDS.includes(value);
}
function isBackground(value) {
	return value === "custom" || typeof value === "string" && BACKGROUND_IDS.includes(value);
}
function sanitizeSettings(input) {
	if (!input || typeof input !== "object") return DEFAULT_SETTINGS;
	const o = input;
	return {
		count: Math.round(clampNum(o.count, 80, COUNT_MAX, DEFAULT_SETTINGS.count)),
		force: clampNum(o.force, FORCE_MIN, FORCE_MAX, DEFAULT_SETTINGS.force),
		swirl: clampNum(o.swirl, 0, SWIRL_MAX, DEFAULT_SETTINGS.swirl),
		trail: clampNum(o.trail, 0, 1, DEFAULT_SETTINGS.trail),
		palette: isPalette(o.palette) ? o.palette : DEFAULT_SETTINGS.palette,
		shift: clampNum(o.shift, 0, 1, DEFAULT_SETTINGS.shift),
		effect: isEffect(o.effect) ? o.effect : DEFAULT_SETTINGS.effect,
		customInk: isHex(o.customInk) ? o.customInk.toLowerCase() : DEFAULT_SETTINGS.customInk,
		background: isBackground(o.background) ? o.background : DEFAULT_SETTINGS.background,
		customBackground: isHex(o.customBackground) ? o.customBackground.toLowerCase() : null
	};
}
function relativeLuminance(hex) {
	const n = Number.parseInt(hex.slice(1), 16);
	const r = n >> 16 & 255;
	const g = n >> 8 & 255;
	const b = n & 255;
	return (.2126 * r + .7152 * g + .0722 * b) / 255;
}
function hexToHue(hex) {
	const n = Number.parseInt(hex.slice(1), 16);
	const r = (n >> 16 & 255) / 255;
	const g = (n >> 8 & 255) / 255;
	const b = (n & 255) / 255;
	const max = Math.max(r, g, b);
	const d = max - Math.min(r, g, b);
	if (d === 0) return 188;
	let h = 0;
	if (max === r) h = (g - b) / d % 6;
	else if (max === g) h = (b - r) / d + 2;
	else h = (r - g) / d + 4;
	return (h * 60 % 360 + 360) % 360;
}
function resolveField(settings, reducedMotion) {
	let background = BACKGROUNDS.vacio.color;
	let light = false;
	if (settings.background === "custom" && settings.customBackground) {
		background = settings.customBackground;
		light = relativeLuminance(background) > .62;
	} else if (settings.background !== "custom") {
		const preset = BACKGROUNDS[settings.background];
		background = preset.color;
		light = preset.light;
	}
	const keep = (reducedMotion ? .8 : .76) + settings.trail * (reducedMotion ? .08 : .2);
	const base = settings.palette === "custom" ? null : PALETTES[settings.palette];
	const hue = hexToHue(settings.customInk ?? "#3ef0ff");
	const custom = base === null;
	return {
		count: settings.count,
		force: reducedMotion ? settings.force * .75 : settings.force,
		swirl: reducedMotion ? settings.swirl * .55 : settings.swirl,
		keep: Math.min(.972, keep),
		palette: settings.palette,
		effect: settings.effect,
		shift: reducedMotion ? settings.shift * .35 : settings.shift,
		hue0: custom ? (hue - 16 + 360) % 360 : base.h0,
		hue1: custom ? (hue + 16) % 360 : base.h1,
		hueWrap: custom ? true : base.wrap,
		sat: custom ? 100 : base.s,
		lit: custom ? 64 : base.l,
		litDark: custom ? 34 : base.lDark,
		background,
		light
	};
}
function hueAt(h0, h1, wrap, u) {
	return ((h0 + (wrap ? (h1 - h0 + 360) % 360 : h1 - h0) * u) % 360 + 360) % 360;
}
var STORAGE_KEY = "estela.settings.v2";
function formatCount(n) {
	return new Intl.NumberFormat("es-MX").format(Math.round(n));
}
function FieldControls({ settings, open, onToggle, onChange, onReset, onCapture, capturing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "controls-toggle",
		onClick: onToggle,
		"aria-expanded": open,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: open ? "Ocultar" : "Controles" })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: open ? "dock" : "dock is-closed",
		"aria-hidden": !open,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "dock-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Campo"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Estela" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "count",
					"aria-hidden": "true",
					children: formatCount(settings.count)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede",
				children: "El neón cambia poco a poco. Pulsa para un impulso."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "choice",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Color" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chips",
						role: "radiogroup",
						"aria-label": "Colores neón",
						children: [NEON_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorChip, {
							name: PALETTES[id].name,
							pip: id === "ciclo" ? void 0 : PALETTES[id].pip,
							cycle: id === "ciclo",
							on: settings.palette === id,
							onClick: () => onChange({ palette: id })
						}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: settings.palette === "custom" ? "swatch is-on custom" : "swatch custom",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Color propio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "color",
								value: settings.customInk ?? "#3ef0ff",
								"aria-label": "Color propio",
								onChange: (e) => onChange({
									palette: "custom",
									customInk: e.target.value.toLowerCase()
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chips",
						role: "radiogroup",
						"aria-label": "Otros tonos",
						children: SOFT_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorChip, {
							name: PALETTES[id].name,
							pip: PALETTES[id].pip,
							on: settings.palette === id,
							onClick: () => onChange({ palette: id })
						}, id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Cambio",
						min: 0,
						max: 1,
						step: .01,
						value: settings.shift,
						display: settings.shift === 0 ? "Quieto" : `${Math.round(settings.shift * 100)}%`,
						onChange: (shift) => onChange({ shift })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "choice",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Efecto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chips",
					role: "radiogroup",
					"aria-label": "Efecto",
					children: EFFECT_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "radio",
						"aria-checked": settings.effect === id,
						className: settings.effect === id ? "chip is-on" : "chip",
						onClick: () => onChange({ effect: id }),
						children: EFFECTS[id].name
					}, id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sliders",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Cantidad",
						min: 80,
						max: COUNT_MAX,
						step: 20,
						value: settings.count,
						display: formatCount(settings.count),
						onChange: (count) => onChange({ count })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Fuerza",
						min: FORCE_MIN,
						max: FORCE_MAX,
						step: .01,
						value: settings.force,
						display: settings.force.toFixed(2),
						onChange: (force) => onChange({ force })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Giro",
						min: 0,
						max: SWIRL_MAX,
						step: .01,
						value: settings.swirl,
						display: settings.swirl.toFixed(2),
						onChange: (swirl) => onChange({ swirl })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Estela",
						min: 0,
						max: 1,
						step: .01,
						value: settings.trail,
						display: `${Math.round(settings.trail * 100)}%`,
						onChange: (trail) => onChange({ trail })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "choice",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Fondo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "swatches",
					role: "radiogroup",
					"aria-label": "Color de fondo",
					children: [BACKGROUND_IDS.map((id) => {
						const preset = BACKGROUNDS[id];
						const on = settings.background === id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "radio",
							"aria-checked": on,
							"aria-label": preset.name,
							className: on ? "swatch is-on" : "swatch",
							onClick: () => onChange({ background: id }),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "swatch-dot",
								style: { backgroundColor: preset.color }
							})
						}, id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: settings.background === "custom" ? "swatch is-on custom" : "swatch custom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Color personalizado"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "color",
							value: settings.customBackground ?? "#07080a",
							"aria-label": "Color de fondo personalizado",
							onChange: (e) => onChange({
								background: "custom",
								customBackground: e.target.value.toLowerCase()
							})
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: onReset,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { "aria-hidden": "true" }), "Reiniciar"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: onCapture,
					disabled: capturing,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { "aria-hidden": "true" }), capturing ? "Guardando" : "Captura"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint",
				children: "Flechas para mover el foco · espacio para pulsar · R reinicia · C captura"
			})
		]
	})] });
}
function ColorChip({ name, pip, cycle, on, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "radio",
		"aria-checked": on,
		className: on ? "chip is-on" : "chip",
		onClick,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cycle ? "pip pip-ciclo" : "pip",
			style: pip ? { backgroundColor: pip } : void 0
		}), name]
	});
}
function Slider({ label, min, max, step, value, display, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "slider",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "slider-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "slider-value",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			step,
			value,
			"aria-valuemin": min,
			"aria-valuemax": max,
			"aria-valuenow": value,
			"aria-valuetext": display,
			onChange: (e) => onChange(Number(e.target.value))
		})]
	});
}
var MAX = 4200;
var BUCKETS = 36;
var HISTORY = 22;
function clamp(n, min, max) {
	return Math.max(min, Math.min(max, n));
}
function createFieldEngine(canvas, getField) {
	const gl = canvas.getContext("2d", {
		alpha: false,
		desynchronized: true
	});
	if (!gl) return {
		reset: () => void 0,
		capture: async () => null,
		stop: () => void 0
	};
	const ctx = gl;
	const x = new Float32Array(MAX);
	const y = new Float32Array(MAX);
	const px = new Float32Array(MAX);
	const py = new Float32Array(MAX);
	const vx = new Float32Array(MAX);
	const vy = new Float32Array(MAX);
	const seed = new Float32Array(MAX);
	const skip = new Uint8Array(MAX);
	const colorOf = new Uint8Array(MAX);
	const colors = new Array(BUCKETS);
	const hx = new Float32Array(HISTORY);
	const hy = new Float32Array(HISTORY);
	const pointer = {
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		t: 0,
		inside: false,
		held: false,
		seen: false,
		hist: 0
	};
	const rings = Array.from({ length: 6 }, () => ({
		x: 0,
		y: 0,
		age: 0,
		hue: 200,
		active: false
	}));
	let cssW = 1;
	let cssH = 1;
	let alive = 0;
	let time = 0;
	let last = 0;
	let raf = 0;
	let stopped = false;
	let colorKey = "";
	let bgPainted = "";
	let glowHue = 200;
	let reduced = false;
	let needsResize = true;
	const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
	reduced = mq.matches;
	const onMotion = () => {
		reduced = mq.matches;
	};
	mq.addEventListener("change", onMotion);
	function spawn(i) {
		x[i] = Math.random() * cssW;
		y[i] = Math.random() * cssH;
		px[i] = x[i];
		py[i] = y[i];
		vx[i] = (Math.random() - .5) * 30;
		vy[i] = (Math.random() - .5) * 30;
		seed[i] = Math.random();
		skip[i] = 1;
	}
	function ensureCount(n) {
		const target = clamp(n | 0, 0, MAX);
		if (target > alive) for (let i = alive; i < target; i++) spawn(i);
		alive = target;
	}
	function paintSolid(color) {
		ctx.setTransform(canvas.width / cssW, 0, 0, canvas.height / cssH, 0, 0);
		ctx.globalCompositeOperation = "source-over";
		ctx.globalAlpha = 1;
		ctx.fillStyle = color;
		ctx.fillRect(0, 0, cssW, cssH);
		bgPainted = color;
	}
	function resize() {
		const rect = canvas.getBoundingClientRect();
		const nextW = Math.max(1, rect.width);
		const nextH = Math.max(1, rect.height);
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const bw = Math.max(1, Math.round(nextW * dpr));
		const bh = Math.max(1, Math.round(nextH * dpr));
		const sizeChanged = canvas.width !== bw || canvas.height !== bh;
		cssW = nextW;
		cssH = nextH;
		if (!sizeChanged) return;
		canvas.width = bw;
		canvas.height = bh;
		const field = getField();
		paintSolid(field.background);
		if (alive === 0) ensureCount(field.count);
	}
	function hueOffset(field) {
		return (time * field.shift * 16 % 360 + 360) % 360;
	}
	function rebuildColors(field) {
		const off = Math.round(hueOffset(field));
		const key = `${field.palette}:${field.light ? 1 : 0}:${field.hue0}:${field.hue1}:${field.sat}:${off}`;
		if (key === colorKey) return;
		colorKey = key;
		for (let i = 0; i < BUCKETS; i++) {
			const u = i / 35;
			const h = (hueAt(field.hue0, field.hue1, field.hueWrap, u) + off) % 360;
			const l = field.light ? field.litDark : field.lit;
			const s = field.light ? Math.min(field.sat, field.sat > 80 ? 72 : 48) : field.sat;
			colors[i] = `hsl(${h.toFixed(1)} ${s}% ${l}%)`;
		}
		glowHue = (hueAt(field.hue0, field.hue1, field.hueWrap, .45) + off) % 360;
	}
	function impulse(atX, atY) {
		const reach = 280;
		for (let i = 0; i < alive; i++) {
			const dx = x[i] - atX;
			const dy = y[i] - atY;
			const dist = Math.hypot(dx, dy);
			if (dist < 8 || dist > reach) continue;
			const k = (1 - dist / reach) * (reduced ? 280 : 640);
			vx[i] += dx / dist * k;
			vy[i] += dy / dist * k;
		}
		const field = getField();
		for (const ring of rings) {
			if (ring.active) continue;
			ring.active = true;
			ring.x = atX;
			ring.y = atY;
			ring.age = 0;
			ring.hue = hueAt(field.hue0, field.hue1, field.hueWrap, Math.random());
			break;
		}
	}
	function reset() {
		alive = 0;
		pointer.hist = 0;
		pointer.vx = 0;
		pointer.vy = 0;
		for (const ring of rings) ring.active = false;
		const field = getField();
		resize();
		paintSolid(field.background);
		ensureCount(field.count);
	}
	function pushHistory(px0, py0) {
		const i = pointer.hist % HISTORY;
		hx[i] = px0;
		hy[i] = py0;
		pointer.hist += 1;
	}
	function setFromEvent(e) {
		const rect = canvas.getBoundingClientRect();
		const nx = e.clientX - rect.left;
		const ny = e.clientY - rect.top;
		const now = performance.now();
		if (!pointer.seen) {
			pointer.vx = 0;
			pointer.vy = 0;
			pointer.seen = true;
		} else {
			const dt = Math.max(.008, (now - pointer.t) / 1e3);
			let pvx = (nx - pointer.x) / dt;
			let pvy = (ny - pointer.y) / dt;
			const sp = Math.hypot(pvx, pvy);
			const cap = 3200;
			if (sp > cap) {
				pvx *= cap / sp;
				pvy *= cap / sp;
			}
			pointer.vx = pvx;
			pointer.vy = pvy;
		}
		pointer.x = nx;
		pointer.y = ny;
		pointer.t = now;
		pointer.inside = true;
		pushHistory(nx, ny);
	}
	function onPointerDown(e) {
		if (e.button !== 0 && e.pointerType === "mouse") return;
		canvas.setPointerCapture(e.pointerId);
		setFromEvent(e);
		pointer.held = true;
		impulse(pointer.x, pointer.y);
	}
	function onPointerMove(e) {
		setFromEvent(e);
	}
	function onPointerUp(e) {
		pointer.held = false;
		if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
	}
	function onPointerLeave() {
		if (pointer.held) return;
		pointer.inside = false;
	}
	function onKeyDown(e) {
		const target = e.target;
		if (target instanceof HTMLElement) {
			const tag = target.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || target.isContentEditable) return;
		}
		const step = e.shiftKey ? 72 : 28;
		let used = false;
		if (!pointer.inside && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ")) {
			pointer.x = cssW * .5;
			pointer.y = cssH * .5;
			pointer.inside = true;
			pointer.seen = true;
		}
		if (e.key === "ArrowLeft") {
			pointer.x -= step;
			used = true;
		} else if (e.key === "ArrowRight") {
			pointer.x += step;
			used = true;
		} else if (e.key === "ArrowUp") {
			pointer.y -= step;
			used = true;
		} else if (e.key === "ArrowDown") {
			pointer.y += step;
			used = true;
		} else if (e.key === " ") {
			impulse(pointer.x, pointer.y);
			used = true;
		}
		if (!used) return;
		e.preventDefault();
		pointer.x = clamp(pointer.x, 0, cssW);
		pointer.y = clamp(pointer.y, 0, cssH);
		pointer.vx = 0;
		pointer.vy = 0;
		pushHistory(pointer.x, pointer.y);
	}
	canvas.addEventListener("pointerdown", onPointerDown);
	canvas.addEventListener("pointermove", onPointerMove);
	canvas.addEventListener("pointerup", onPointerUp);
	canvas.addEventListener("pointercancel", onPointerUp);
	canvas.addEventListener("pointerleave", onPointerLeave);
	window.addEventListener("keydown", onKeyDown);
	function step(dt, field) {
		const n = alive;
		const align = Math.min(1, (reduced ? 3.2 : 5.5 + field.force * 11) * dt);
		const active = pointer.inside;
		const orbit = active ? pointer.held ? 26 + field.swirl * 18 : 64 + field.swirl * 120 : 0;
		const tang = field.swirl * (pointer.held ? 420 : 280) * (reduced ? .45 : 1);
		const radialGain = 1.35 + field.force * 1.7;
		for (let i = 0; i < n; i++) {
			let dvx = 0;
			let dvy = 0;
			let ang = 0;
			if (active) {
				const dx = pointer.x - x[i];
				const dy = pointer.y - y[i];
				const dist = Math.hypot(dx, dy) || 1e-4;
				const inv = 1 / dist;
				let radial = (dist - orbit) * radialGain;
				radial = clamp(radial, -480, 620);
				const tx = -dy * inv;
				const ty = dx * inv;
				const fall = 260 / (dist + 260);
				dvx = dx * inv * radial + tx * tang;
				dvy = dy * inv * radial + ty * tang;
				dvx += pointer.vx * .62 * fall;
				dvy += pointer.vy * .62 * fall;
				ang = Math.atan2(dy, dx);
			} else {
				const rx = x[i] - cssW * .5;
				const ry = y[i] - cssH * .5;
				ang = Math.sin(x[i] * .004 + time * .45) * Math.PI + Math.cos(y[i] * .0035 - time * .3) * Math.PI;
				const drift = reduced ? 18 : 42;
				dvx = -ry * .18 + Math.cos(ang) * drift;
				dvy = rx * .18 + Math.sin(ang) * drift;
			}
			const j = reduced ? 4 : 14;
			dvx += Math.sin(time * 1.6 + seed[i] * 12.3) * j;
			dvy += Math.cos(time * 1.25 + seed[i] * 9.7) * j;
			vx[i] += (dvx - vx[i]) * align;
			vy[i] += (dvy - vy[i]) * align;
			const sp = Math.hypot(vx[i], vy[i]);
			const maxV = reduced ? 420 : 980;
			if (sp > maxV) {
				const s = maxV / sp;
				vx[i] *= s;
				vy[i] *= s;
			}
			x[i] += vx[i] * dt;
			y[i] += vy[i] * dt;
			if (x[i] < 0 || x[i] > cssW || y[i] < 0 || y[i] > cssH) {
				x[i] = (x[i] % cssW + cssW) % cssW;
				y[i] = (y[i] % cssH + cssH) % cssH;
				skip[i] = 1;
			}
			const u = seed[i] * .22 + (ang / (Math.PI * 2) + .5) * .62 + sp * 25e-5;
			const frac = u - Math.floor(u);
			colorOf[i] = Math.min(35, frac * BUCKETS | 0);
		}
	}
	function drawParticles(field) {
		const baseAlpha = field.light ? .78 : clamp(.58 * Math.sqrt(900 / Math.max(alive, 1)), .2, .66);
		const pulse = .62 + .38 * (.5 + .5 * Math.sin(time * 2.4));
		const effect = field.effect;
		let alpha = baseAlpha;
		let width = field.light ? 1.35 : 1.45;
		let mode = "line";
		if (effect === "pulso") {
			alpha = baseAlpha * (.55 + pulse);
			width *= .7 + pulse;
		} else if (effect === "chispa") {
			alpha = Math.min(.92, baseAlpha * 1.35);
			width = field.light ? 1.15 : 1.2;
			mode = "spark";
		} else if (effect === "puntos") {
			alpha = Math.min(.9, baseAlpha * 1.2);
			mode = "dot";
		}
		const passes = effect === "eco" ? 2 : 1;
		ctx.globalCompositeOperation = field.light ? "source-over" : "lighter";
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		for (let pass = 0; pass < passes; pass++) {
			const ox = pass === 0 ? 0 : Math.cos(time * 1.4) * 3.2;
			const oy = pass === 0 ? 0 : Math.sin(time * 1.1) * 3.2;
			const bucketOffset = pass === 0 ? 0 : 8;
			ctx.globalAlpha = pass === 0 ? alpha : alpha * .55;
			ctx.lineWidth = pass === 0 ? width : width * .85;
			for (let b = 0; b < BUCKETS; b++) {
				let any = false;
				ctx.beginPath();
				const style = colors[(b + bucketOffset) % BUCKETS] ?? "#d5dde6";
				for (let i = 0; i < alive; i++) {
					if (colorOf[i] !== b || skip[i]) continue;
					const dx = x[i] - px[i];
					const dy = y[i] - py[i];
					const mag = Math.hypot(dx, dy) || 1;
					if (mode === "dot") {
						const r = 1.15 + Math.min(mag, 8) * .04;
						ctx.moveTo(x[i] + ox + r, y[i] + oy);
						ctx.arc(x[i] + ox, y[i] + oy, r, 0, Math.PI * 2);
					} else if (mode === "spark") {
						const len = Math.min(Math.max(mag, .8), 3.2);
						ctx.moveTo(x[i] - dx / mag * len + ox, y[i] - dy / mag * len + oy);
						ctx.lineTo(x[i] + ox, y[i] + oy);
					} else {
						ctx.moveTo(px[i] + ox, py[i] + oy);
						if (mag < .35) ctx.lineTo(x[i] + .7 + ox, y[i] + oy);
						else ctx.lineTo(x[i] + dx / mag * .85 + ox, y[i] + dy / mag * .85 + oy);
					}
					any = true;
				}
				if (!any) continue;
				if (mode === "dot") {
					ctx.fillStyle = style;
					ctx.fill();
				} else {
					ctx.strokeStyle = style;
					ctx.stroke();
				}
			}
		}
		for (let i = 0; i < alive; i++) {
			px[i] = x[i];
			py[i] = y[i];
			skip[i] = 0;
		}
	}
	function drawPointer(field, dt) {
		ctx.globalCompositeOperation = field.light ? "source-over" : "lighter";
		const count = Math.min(pointer.hist, HISTORY);
		if (pointer.inside && count > 1) {
			ctx.beginPath();
			for (let k = 0; k < count; k++) {
				const safe = ((pointer.hist - count + k) % HISTORY + HISTORY) % HISTORY;
				if (k === 0) ctx.moveTo(hx[safe], hy[safe]);
				else ctx.lineTo(hx[safe], hy[safe]);
			}
			ctx.strokeStyle = field.light ? "rgba(24,28,32,0.55)" : `hsla(${glowHue} 70% 82% / 0.75)`;
			ctx.lineWidth = 1.6;
			ctx.globalAlpha = .7;
			ctx.stroke();
		}
		for (const ring of rings) {
			if (!ring.active) continue;
			ring.age += dt;
			const life = ring.age / .62;
			if (life >= 1) {
				ring.active = false;
				continue;
			}
			ctx.beginPath();
			ctx.arc(ring.x, ring.y, 10 + life * 240, 0, Math.PI * 2);
			ctx.strokeStyle = field.light ? `hsla(${ring.hue} 40% 24% / ${1 - life})` : `hsla(${ring.hue} 70% 76% / ${1 - life})`;
			ctx.lineWidth = 1.4;
			ctx.globalAlpha = .9;
			ctx.stroke();
		}
		if (!pointer.inside) {
			ctx.globalAlpha = 1;
			return;
		}
		ctx.globalAlpha = field.light ? .9 : .85;
		ctx.beginPath();
		ctx.arc(pointer.x, pointer.y, pointer.held ? 5 : 7, 0, Math.PI * 2);
		ctx.strokeStyle = field.light ? "rgba(20,24,28,0.8)" : `hsla(${glowHue} 40% 96% / 0.9)`;
		ctx.lineWidth = 1.25;
		ctx.stroke();
		ctx.globalAlpha = 1;
		ctx.globalCompositeOperation = "source-over";
	}
	function frame(now) {
		if (stopped) return;
		const dt = last === 0 ? .016 : Math.min(.033, (now - last) / 1e3);
		last = now;
		time += dt;
		if (needsResize) {
			needsResize = false;
			resize();
		}
		const field = getField();
		ensureCount(field.count);
		rebuildColors(field);
		if (bgPainted !== field.background) paintSolid(field.background);
		pointer.vx *= Math.exp(-7 * dt);
		pointer.vy *= Math.exp(-7 * dt);
		const fade = 1 - Math.pow(field.keep, dt * 60);
		ctx.setTransform(canvas.width / cssW, 0, 0, canvas.height / cssH, 0, 0);
		ctx.globalCompositeOperation = "source-over";
		ctx.globalAlpha = 1;
		ctx.fillStyle = hexToRgba(field.background, fade);
		ctx.fillRect(0, 0, cssW, cssH);
		step(dt, field);
		drawParticles(field);
		drawPointer(field, dt);
		raf = requestAnimationFrame(frame);
	}
	const observer = new ResizeObserver(() => {
		needsResize = true;
	});
	observer.observe(canvas);
	resize();
	needsResize = false;
	const initial = getField();
	rebuildColors(initial);
	paintSolid(initial.background);
	ensureCount(initial.count);
	raf = requestAnimationFrame(frame);
	return {
		reset,
		capture: () => new Promise((resolve) => {
			canvas.toBlob((blob) => resolve(blob), "image/png");
		}),
		stop: () => {
			stopped = true;
			cancelAnimationFrame(raf);
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", onPointerUp);
			canvas.removeEventListener("pointercancel", onPointerUp);
			canvas.removeEventListener("pointerleave", onPointerLeave);
			window.removeEventListener("keydown", onKeyDown);
			mq.removeEventListener("change", onMotion);
			observer.disconnect();
		}
	};
}
function hexToRgba(hex, alpha) {
	const n = Number.parseInt(hex.slice(1), 16);
	return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${alpha})`;
}
function ParticleField({ field, engineRef }) {
	const canvasRef = (0, import_react.useRef)(null);
	const fieldRef = (0, import_react.useRef)(field);
	fieldRef.current = field;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const engine = createFieldEngine(canvas, () => fieldRef.current);
		engineRef.current = engine;
		return () => {
			engine.stop();
			if (engineRef.current === engine) engineRef.current = null;
		};
	}, [engineRef]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "field-canvas",
		"aria-label": "Campo de partículas. Mueve el puntero para que giren hacia él. Pulsa para un impulso."
	});
}
function Home() {
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_SETTINGS);
	const [open, setOpen] = (0, import_react.useState)(true);
	const [flash, setFlash] = (0, import_react.useState)(false);
	const [capturing, setCapturing] = (0, import_react.useState)(false);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const engineRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) setSettings(sanitizeSettings(JSON.parse(raw)));
		} catch {}
		setHydrated(true);
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const onChange = () => setReduced(mq.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	}, [settings, hydrated]);
	const field = (0, import_react.useMemo)(() => resolveField(settings, reduced), [settings, reduced]);
	const patch = (0, import_react.useCallback)((next) => {
		setSettings((prev) => ({
			...prev,
			...next
		}));
	}, []);
	const reset = (0, import_react.useCallback)(() => {
		engineRef.current?.reset();
	}, []);
	const capture = (0, import_react.useCallback)(async () => {
		const engine = engineRef.current;
		if (!engine || capturing) return;
		setCapturing(true);
		try {
			const blob = await engine.capture();
			if (!blob) return;
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			const now = /* @__PURE__ */ new Date();
			const p = (n) => String(n).padStart(2, "0");
			a.href = url;
			a.download = `estela-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}-${p(now.getHours())}${p(now.getMinutes())}${p(now.getSeconds())}.png`;
			a.click();
			URL.revokeObjectURL(url);
			setFlash(true);
			window.setTimeout(() => setFlash(false), 220);
		} finally {
			setCapturing(false);
		}
	}, [capturing]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const target = e.target;
			if (target instanceof HTMLElement) {
				const tag = target.tagName;
				if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) return;
			}
			if (e.key === "r" || e.key === "R") {
				e.preventDefault();
				reset();
			} else if (e.key === "c" || e.key === "C") {
				e.preventDefault();
				capture();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [capture, reset]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "viewport",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, {
				field,
				engineRef
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: flash ? "shutter is-on" : "shutter",
				"aria-hidden": "true"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldControls, {
			settings,
			open,
			onToggle: () => setOpen((v) => !v),
			onChange: patch,
			onReset: reset,
			onCapture: () => void capture(),
			capturing
		})]
	});
}
//#endregion
export { Home as component };
