import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function InteractiveSim({ simType, p1Label, p2Label }) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(true);
  const [param1, setParam1] = useState(45);
  const [param2, setParam2] = useState(25);
  const timeRef = useRef(0);

  useEffect(() => {
    timeRef.current = 0;
  }, [simType]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const render = () => {
      if (running) {
        timeRef.current += 0.025;
      }
      const t = timeRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);

      // Cuadrícula de referencia
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      ctx.font = '11px monospace';

      switch (simType) {
        case 'dimensional': {
          // 1. Mediciones: Comparación señal continua SI vs señal cuantizada con ruido
          const scale = 10 + param1 * 0.6;
          const noiseAmp = (param2 - 10) * 0.45;
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let x = 20; x < w - 20; x += 4) {
            const y = h / 2 - scale * Math.sin((x - 20) * 0.02 + t);
            if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Muestreo discreto
          ctx.fillStyle = '#0f172a';
          for (let x = 20; x < w - 20; x += 22) {
            const exactY = h / 2 - scale * Math.sin((x - 20) * 0.02 + t);
            const jitter = Math.sin(x * 13.7 + Math.floor(t * 4)) * noiseAmp;
            const quantY = Math.round((exactY + jitter) / 8) * 8;
            ctx.fillRect(x - 3, quantY - 3, 6, 6);
          }
          ctx.fillText('Línea: Valor exacto SI | Puntos: Lectura sensor cuantizada', 16, 18);
          break;
        }

        case 'kinematics1d': {
          // 2. Cinemática 1D: Carril superior (Analítico) vs Carril inferior (Euler discreto)
          const a = 15 + param1 * 0.7;
          const dtStep = Math.max(0.05, param2 * 0.015);
          const cycleT = t % 4.2;

          // Carril 1: Analítico
          const xExact = 40 + 0.5 * a * cycleT * cycleT * 1.4;
          const clampedExact = Math.min(xExact, w - 50);

          // Carril 2: Integración Euler con paso grueso
          const steps = Math.floor(cycleT / dtStep);
          let xEuler = 40;
          let vEuler = 0;
          for (let i = 0; i < steps; i++) {
            xEuler += vEuler * dtStep * 1.4;
            vEuler += a * dtStep;
          }
          const clampedEuler = Math.min(xEuler, w - 50);

          ctx.strokeStyle = '#cbd5e1';
          ctx.beginPath(); ctx.moveTo(30, 75); ctx.lineTo(w - 30, 75); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(30, 145); ctx.lineTo(w - 30, 145); ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.fillRect(clampedExact - 10, 63, 20, 20);
          ctx.fillText('Exacto: x(t) = ½at²', 30, 50);

          ctx.fillStyle = '#475569';
          ctx.fillRect(clampedEuler - 10, 133, 20, 20);
          ctx.fillText(`Euler explícito (dt=${dtStep.toFixed(2)}s) — deriva numérica`, 30, 120);
          break;
        }

        case 'projectile': {
          // 3. Tiro parabólico 2D con vectores de velocidad Vx y Vy
          const angle = (param1 * Math.PI) / 180;
          const v0 = param2 * 2.1;
          const g = 9.81;
          const totalT = (2 * v0 * Math.sin(angle)) / g || 2;
          const curT = t % (totalT + 0.4);

          ctx.beginPath();
          ctx.strokeStyle = '#94a3b8';
          ctx.setLineDash([4, 4]);
          for (let st = 0; st <= totalT; st += 0.05) {
            const px = 40 + v0 * Math.cos(angle) * st * 2.4;
            const py = h - 25 - (v0 * Math.sin(angle) * st - 0.5 * g * st * st) * 2.4;
            if (st === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          const activeT = Math.min(curT, totalT);
          const cx = 40 + v0 * Math.cos(angle) * activeT * 2.4;
          const cy = h - 25 - (v0 * Math.sin(angle) * activeT - 0.5 * g * activeT * activeT) * 2.4;
          const vx = v0 * Math.cos(angle) * 0.7;
          const vy = (v0 * Math.sin(angle) - g * activeT) * 0.7;

          // Vectores Vx y Vy
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + vx, cy); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - vy); ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillText('Componentes ortogonales Vx (cte) y Vy(t)', 16, 18);
          break;
        }

        case 'circular': {
          // 4. Movimiento Circular Uniforme y Gravedad Artificial
          const cx = w / 2;
          const cy = h / 2 + 6;
          const r = 42 + param1 * 0.65;
          const omega = param2 * 0.08;
          const angle = t * omega;

          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

          // Radios estructurales de estación rotatoria
          for (let i = 0; i < 4; i++) {
            const a = angle + (i * Math.PI) / 2;
            ctx.strokeStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
            ctx.stroke();
          }

          const ox = cx + r * Math.cos(angle);
          const oy = cy + r * Math.sin(angle);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();

          // Vector aceleración centrípeta hacia el centro
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox - (ox - cx) * 0.45, oy - (oy - cy) * 0.45);
          ctx.stroke();
          ctx.fillText(`ac = ω²r = ${(omega * omega * (r / 20)).toFixed(2)} m/s²`, 16, 18);
          break;
        }

        case 'haptic': {
          // 5. Volante Direct Drive (Torque vs Fricción/Amortiguación)
          const cx = w / 2;
          const cy = h / 2 + 8;
          const radius = 64;
          const torque = (param1 - 45) * 0.08;
          const damping = param2 * 0.03;
          const theta = Math.sin(t * 2.2) * (1.4 / (1 + damping)) + torque;

          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();

          // Radios del volante
          ctx.lineWidth = 4;
          [-0.3, Math.PI + 0.3, Math.PI / 2].forEach((offset) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + radius * Math.cos(theta + offset), cy + radius * Math.sin(theta + offset));
            ctx.stroke();
          });

          // Marca superior del aro
          const mx = cx + radius * Math.cos(theta - Math.PI / 2);
          const my = cy + radius * Math.sin(theta - Math.PI / 2);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillText('Rotor Háptico Direct Drive: τ = Iα - bω', 16, 18);
          break;
        }

        case 'work_energy': {
          // 6. Trabajo y Energía Cinética (Bloque acelerado por fuerza F sobre distancia d)
          const force = param1;
          const mass = Math.max(10, param2);
          const acc = force / mass;
          const cycleT = t % 3.5;
          const dist = Math.min(w - 130, 0.5 * acc * cycleT * cycleT * 28);
          const v = acc * cycleT;
          const kEnergy = 0.5 * mass * v * v;

          ctx.strokeStyle = '#64748b';
          ctx.beginPath(); ctx.moveTo(30, 145); ctx.lineTo(w - 30, 145); ctx.stroke();

          const bx = 40 + dist;
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(bx, 113, 32, 32);

          // Flecha de fuerza F
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(bx + 32, 129); ctx.lineTo(bx + 32 + force * 0.7, 129); ctx.stroke();

          // Barra de Trabajo W = ΔK
          const barW = Math.min(w - 80, kEnergy * 0.35);
          ctx.fillStyle = '#334155';
          ctx.fillRect(30, 42, barW, 16);
          ctx.fillStyle = '#0f172a';
          ctx.fillText(`Trabajo W = F·Δx = ΔK (${kEnergy.toFixed(1)} J)`, 30, 32);
          break;
        }

        case 'conservation': {
          // 7. Conservación de la Energía (Pista parabólica con barras K, U y E_total)
          const h0 = 30 + param1 * 0.8;
          const lossRate = (param2 - 10) * 0.002;
          const decay = Math.exp(-lossRate * t * 12);
          const phase = Math.cos(t * 2.2);
          const normX = phase * decay;
          const normY = normX * normX;

          const px = w * 0.35 + normX * 110;
          const py = 165 - normY * h0;

          // Rampa parabólica
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let rx = -115; rx <= 115; rx += 5) {
            const ry = 165 - ((rx / 110) ** 2) * h0;
            if (rx === -115) ctx.moveTo(w * 0.35 + rx, ry);
            else ctx.lineTo(w * 0.35 + rx, ry);
          }
          ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(px, py - 6, 7, 0, Math.PI * 2); ctx.fill();

          // Barras de energía a la derecha
          const eTotal = h0 * decay;
          const uPot = normY * h0;
          const kCin = Math.max(0, eTotal - uPot);

          const baseBar = 175;
          ctx.fillStyle = '#1e293b'; ctx.fillRect(w - 135, baseBar - kCin, 22, kCin);
          ctx.fillStyle = '#64748b'; ctx.fillRect(w - 100, baseBar - uPot, 22, uPot);
          ctx.fillStyle = '#0f172a'; ctx.fillRect(w - 65, baseBar - eTotal, 22, eTotal);
          ctx.fillText('K    U    E', w - 133, 192);
          break;
        }

        case 'collisions': {
          // 8. Colisiones 1D con coeficiente de restitución e y relación de masas
          const e = (param1 - 10) / 70; // 0 a 1
          const m2Ratio = 0.5 + (param2 - 10) / 25;
          const cycle = t % 4;
          const impactT = 1.6;
          const cx = w / 2;

          let x1, x2;
          const u1 = 75;
          const u2 = -45;
          if (cycle < impactT) {
            x1 = cx - (impactT - cycle) * u1 - 24;
            x2 = cx - (impactT - cycle) * u2;
          } else {
            const dtAfter = cycle - impactT;
            const v1 = (u1 + m2Ratio * u2 + m2Ratio * e * (u2 - u1)) / (1 + m2Ratio);
            const v2 = (u1 + m2Ratio * u2 + e * (u1 - u2)) / (1 + m2Ratio);
            x1 = cx + dtAfter * v1 - 24;
            x2 = cx + dtAfter * v2;
          }

          const size2 = 24 + m2Ratio * 8;
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(x1, h / 2 - 12, 24, 24);
          ctx.fillStyle = '#475569';
          ctx.fillRect(x2, h / 2 - size2 / 2, size2, size2);
          ctx.fillStyle = '#0f172a';
          ctx.fillText(`Restitución e = ${e.toFixed(2)} | Masa m₂ = ${m2Ratio.toFixed(1)}·m₁`, 16, 18);
          break;
        }

        case 'gravity': {
          // 9. Órbita Elíptica de Kepler (Foco + Barrido orbital)
          const ecc = Math.min(0.65, (param1 - 10) / 110);
          const a = 65 + param2 * 0.7;
          const b = a * Math.sqrt(1 - ecc * ecc);
          const c = a * ecc;
          const cx = w / 2;
          const cy = h / 2 + 6;
          const focusX = cx - c;

          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Cuerpo central en el foco
          ctx.fillStyle = '#1e293b';
          ctx.beginPath(); ctx.arc(focusX, cy, 11, 0, Math.PI * 2); ctx.fill();

          // Satélite con velocidad variable según distancia (2da Ley de Kepler)
          const E = t * 1.4 + ecc * Math.sin(t * 1.4);
          const sx = cx + a * Math.cos(E);
          const sy = cy + b * Math.sin(E);

          ctx.strokeStyle = '#cbd5e1';
          ctx.beginPath(); ctx.moveTo(focusX, cy); ctx.lineTo(sx, sy); ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillText(`Órbita Kepleriana — Excentricidad e = ${ecc.toFixed(2)}`, 16, 18);
          break;
        }

        case 'shm': {
          // 10. Movimiento Armónico Simple: Masa-Resorte horizontal + traza temporal
          const k = param1 * 0.35;
          const zeta = (param2 - 10) * 0.015;
          const omega0 = Math.sqrt(k);
          const amp = 75 * Math.exp(-zeta * omega0 * (t % 8));
          const xDisp = amp * Math.cos(omega0 * (t % 8));

          const wallX = 45;
          const eqX = 185;
          const massX = eqX + xDisp;
          const yCenter = h / 2;

          // Pared y resorte en zigzag
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(wallX, yCenter - 35); ctx.lineTo(wallX, yCenter + 35); ctx.stroke();

          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(wallX, yCenter);
          const coils = 12;
          for (let i = 1; i < coils; i++) {
            const cxCoil = wallX + ((massX - wallX) * i) / coils;
            const cyCoil = yCenter + (i % 2 === 0 ? -12 : 12);
            ctx.lineTo(cxCoil, cyCoil);
          }
          ctx.lineTo(massX, yCenter);
          ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.fillRect(massX, yCenter - 16, 32, 32);

          // Gráfica x(t) a la derecha
          ctx.strokeStyle = '#475569';
          ctx.beginPath();
          for (let gx = 0; gx < 220; gx += 3) {
            const gt = gx * 0.035;
            const gy = yCenter - 45 * Math.exp(-zeta * omega0 * gt) * Math.cos(omega0 * gt);
            if (gx === 0) ctx.moveTo(310 + gx, gy); else ctx.lineTo(310 + gx, gy);
          }
          ctx.stroke();
          ctx.fillText(`Oscilador amortiguado (ζ = ${zeta.toFixed(2)})`, 16, 18);
          break;
        }

        case 'pendulum': {
          // 11. Péndulo Simple: Comparación lineal (sin θ ≈ θ) vs no lineal
          const pivotX = w / 2;
          const pivotY = 26;
          const len = 85 + param2 * 1.2;
          const theta0 = (param1 * Math.PI) / 180;
          const omega0 = Math.sqrt(9.81 / (len / 70));

          // Período exacto aproximado por serie: T = T0 * (1 + θ0²/16)
          const nonLinearFactor = 1 + (theta0 * theta0) / 16;
          const thetaLinear = theta0 * Math.cos(omega0 * t * 1.6);
          const thetaExact = theta0 * Math.cos((omega0 / nonLinearFactor) * t * 1.6);

          // Fantasma lineal
          const linX = pivotX + len * Math.sin(thetaLinear);
          const linY = pivotY + len * Math.cos(thetaLinear);
          ctx.strokeStyle = '#cbd5e1';
          ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(linX, linY); ctx.stroke();
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath(); ctx.arc(linX, linY, 8, 0, Math.PI * 2); ctx.fill();

          // Péndulo real no lineal
          const bobX = pivotX + len * Math.sin(thetaExact);
          const bobY = pivotY + len * Math.cos(thetaExact);
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(bobX, bobY); ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(bobX, bobY, 10, 0, Math.PI * 2); ctx.fill();

          const errPct = ((nonLinearFactor - 1) * 100).toFixed(2);
          ctx.fillText(`Gris: Lineal (θ pequeño) | Negro: Exacto | Desviación T: +${errPct}%`, 16, 18);
          break;
        }

        case 'waves': {
          // 12. Ondas Mecánicas: Superposición de dos frecuencias (batimiento acústico)
          const f1 = 0.035;
          const f2 = 0.02 + param1 * 0.0005;
          const amp = 14 + param2 * 0.35;

          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 20; x < w - 20; x += 2) {
            const y1 = amp * Math.sin(x * f1 - t * 3);
            const y2 = amp * Math.sin(x * f2 - t * 3.4);
            const y = h / 2 + 6 + (y1 + y2) * 0.65;
            if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.fillText('Superposición de ondas y(x,t) = y₁ + y₂ (Interferencia / Batimiento)', 16, 18);
          break;
        }

        case 'fluids':
        default: {
          // 13. Mecánica de Fluidos: Tubo de Venturi (Continuidad A1·v1 = A2·v2)
          const constriction = (param1 - 10) * 0.45;
          const flowSpeed = 1.5 + param2 * 0.06;

          const topWall = (x) => {
            const neck = Math.exp(-Math.pow((x - w / 2) / 95, 2));
            return 42 + constriction * neck;
          };
          const botWall = (x) => h - topWall(x) + 12;

          // Paredes del conducto Venturi
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 20; x <= w - 20; x += 4) {
            if (x === 20) ctx.moveTo(x, topWall(x)); else ctx.lineTo(x, topWall(x));
          }
          ctx.stroke();

          ctx.beginPath();
          for (let x = 20; x <= w - 20; x += 4) {
            if (x === 20) ctx.moveTo(x, botWall(x)); else ctx.lineTo(x, botWall(x));
          }
          ctx.stroke();

          // Partículas de fluido acelerando en la garganta
          ctx.fillStyle = '#0f172a';
          for (let i = 0; i < 18; i++) {
            const rawX = ((i * 31 + t * 55 * flowSpeed) % (w - 50)) + 25;
            const neckFactor = 1 + (constriction / 35) * Math.exp(-Math.pow((rawX - w / 2) / 95, 2));
            const lane = ((i % 3) - 1) * (26 / neckFactor);
            const py = (topWall(rawX) + botWall(rawX)) / 2 + lane;
            ctx.beginPath(); ctx.arc(rawX, py, 3.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillText('Efecto Venturi: Mayor velocidad en garganta → Menor presión (Bernoulli)', 16, 18);
          break;
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [running, param1, param2, simType]);

  return (
    <div className="border border-slate-200 rounded-lg bg-white p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
          Simulación Interactiva en Tiempo Real
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setRunning(!running)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-slate-300 rounded hover:bg-slate-100 text-slate-700"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={() => { timeRef.current = 0; }}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-slate-300 rounded hover:bg-slate-100 text-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={560}
        height={215}
        className="w-full h-52 border border-slate-200 rounded bg-slate-50"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-xs text-slate-600">
        <label className="flex flex-col gap-1">
          <span>{p1Label || 'Parámetro 1'}: <strong>{param1}</strong></span>
          <input
            type="range"
            min="10"
            max="80"
            value={param1}
            onChange={(e) => setParam1(Number(e.target.value))}
            className="accent-slate-800"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span>{p2Label || 'Parámetro 2'}: <strong>{param2}</strong></span>
          <input
            type="range"
            min="10"
            max="60"
            value={param2}
            onChange={(e) => setParam2(Number(e.target.value))}
            className="accent-slate-800"
          />
        </label>
      </div>
    </div>
  );
}
