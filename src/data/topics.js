import { QUE_APRENDI_META, QUE_APRENDI_ITEMS } from './queAprendi';

export const TOPICS = [
  // AVANCE 1: Temas 1 - 5
  {
    id: 1,
    avance: 1,
    title: "Mediciones, Unidades y Análisis Dimensional",
    subtitle: "Precisión numérica, punto flotante y consistencia dimensional en motores físicos",
    equation: "\\Delta x = v_0 t + \\frac{1}{2} a t^2 \\implies [L] = [L T^{-1}][T] + [L T^{-2}][T^2]",
    theory: "En sistemas computacionales y simulaciones físicas, la consistencia dimensional evita fallos catastróficos en telemetría y motores gráficos. El uso estricto del Sistema Internacional (SI) junto con el control de propagación de errores en punto flotante (IEEE 754) garantiza estabilidad numérica.",
    softwareApplication: "Validación de tipos físicos (Type-Safe Units) y sanitización de entradas de sensores en sistemas embebidos o telemetría.",
    simType: "dimensional",
    p1Label: "Conversión / Escala SI (m → mm)",
    p2Label: "Ruido de cuantización (%)"
  },
  {
    id: 2,
    avance: 1,
    title: "Cinemática en Una Dimensión",
    subtitle: "Integración numérica Euler vs. Verlet en desplazamiento rectilíneo",
    equation: "v(t) = v_0 + a t, \\quad x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2",
    theory: "El movimiento rectilíneo uniformemente acelerado (MRUA) modela transiciones de interfaz, curvas de aceleración (easing) y perfiles de velocidad de actuadores lineales. En tiempo discreto (dt), el método de Euler explícito acumula error de truncamiento frente a integradores simplécticos como Velocity Verlet.",
    softwareApplication: "Interpolación de animaciones UI basadas en física (spring/decay) y control de trayectoria de motores paso a paso.",
    simType: "kinematics1d",
    p1Label: "Aceleración constante a (m/s²)",
    p2Label: "Paso discreto dt (ms)"
  },
  {
    id: 3,
    avance: 1,
    title: "Vectores y Cinemática en Dos Dimensiones",
    subtitle: "Descomposición ortogonal y simulación de tiro parabólico",
    equation: "\\vec{r}(t) = (x_0 + v_0 \\cos\\theta \\, t)\\hat{i} + \\left(y_0 + v_0 \\sin\\theta \\, t - \\frac{1}{2}g t^2\\right)\\hat{j}",
    theory: "La independencia de los ejes ortogonales permite desacoplar el movimiento horizontal uniforme del vertical acelerado por la gravedad. El cálculo vectorial mediante productos punto y cruz sustenta la detección de colisiones (AABB / SAT) y el cálculo de normales de superficie.",
    softwareApplication: "Balística en videojuegos 2D/3D, raycasting y proyección de trayectorias predictivas en tiempo real.",
    simType: "projectile",
    p1Label: "Ángulo de lanzamiento θ (°)",
    p2Label: "Velocidad inicial v₀ (m/s)"
  },
  {
    id: 4,
    avance: 1,
    title: "Movimiento Circular Uniforme y Gravedad Artificial",
    subtitle: "Aceleración centrípeta en estaciones rotatorias y dinámica vehicular",
    equation: "a_c = \\frac{v^2}{r} = \\omega^2 r, \\quad g_{\\text{ef}} = \\omega^2 r",
    theory: "Un cuerpo en trayectoria circular experimenta una aceleración dirigida continuamente hacia el centro de curvatura debido al cambio en la dirección del vector velocidad. En hábitats espaciales rotatorios, la fuerza normal de la pared interna simula la gravedad terrestre.",
    softwareApplication: "Cálculo de transferencia de carga lateral en simuladores de conducción (telemetría Force Feedback) y cámaras orbitales.",
    simType: "circular",
    p1Label: "Radio de giro r (m)",
    p2Label: "Velocidad angular ω (rad/s)"
  },
  {
    id: 5,
    avance: 1,
    title: "Leyes de Newton y Sistemas Hápticos (Force Feedback)",
    subtitle: "Dinámica de cuerpo rígido, fricción y respuesta de torque",
    equation: "\\sum \\vec{F} = m \\vec{a}, \\quad \\tau = I \\alpha - b \\omega - \\tau_{\\text{fric}}",
    theory: "Las tres leyes de Newton gobiernan la respuesta dinámica ante fuerzas externas y de contacto. En sistemas hápticos Direct Drive, el lazo de control traduce fuerzas virtuales de contacto y fricción de neumáticos en corriente eléctrica aplicada al rotor en milisegundos.",
    softwareApplication: "Motores de física rígida (Box2D, Rapier) y bucles de control PID para retroalimentación de fuerza en periféricos.",
    simType: "haptic",
    p1Label: "Torque aplicado τ (N·m)",
    p2Label: "Coeficiente de fricción / amortiguación"
  },
  // AVANCE 2: Temas 6 - 9
  {
    id: 6,
    avance: 2,
    title: "Trabajo y Energía Cinética",
    subtitle: "Teorema trabajo-energía y disipación computacional",
    equation: "W_{\\text{neto}} = \\int \\vec{F} \\cdot d\\vec{r} = \\Delta K = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2",
    theory: "El enfoque escalar del trabajo y la energía simplifica el análisis de sistemas donde las fuerzas varían con la posición, evitando el cálculo vectorial directo de aceleraciones instantáneas.",
    softwareApplication: "Cálculo de energía de impacto para deformación de mallas, daño estructural en simulaciones y optimización de consumo energético en drones.",
    simType: "work_energy",
    p1Label: "Fuerza aplicada F (N)",
    p2Label: "Masa del bloque m (kg)"
  },
  {
    id: 7,
    avance: 2,
    title: "Energía Potencial y Conservación de la Energía",
    subtitle: "Sistemas conservativos vs. amortiguamiento numérico",
    equation: "E_{\\text{mec}} = K + U_g + U_e = \\text{cte} \\quad (W_{\\text{nc}} = 0)",
    theory: "En ausencia de fuerzas no conservativas, la energía mecánica total permanece invariante. En simulación numérica, monitorear la deriva de la energía total sirve como métrica directa de estabilidad del paso de integración.",
    softwareApplication: "Auditoría de estabilidad en motores físicos y modelado de sistemas elásticos (resortes, suspensiones).",
    simType: "conservation",
    p1Label: "Altura inicial h₀ (m)",
    p2Label: "Pérdida no conservativa (%)"
  },
  {
    id: 8,
    avance: 2,
    title: "Cantidad de Movimiento Lineal y Colisiones",
    subtitle: "Conservación del momento e impulsos de resolución",
    equation: "\\vec{p} = m\\vec{v}, \\quad \\vec{J} = \\Delta \\vec{p} = \\int \\vec{F}\\,dt, \\quad e = -\\frac{v_{2f} - v_{1f}}{v_{2i} - v_{1i}}",
    theory: "Durante colisiones breves, las fuerzas internas dominan y el momento lineal total del sistema aislado se conserva. El coeficiente de restitución (e) parametriza desde choques perfectamente inelásticos (e=0) hasta elásticos (e=1).",
    softwareApplication: "Resolvers de colisiones basados en impulsos (Sequential Impulse Solver) utilizados en motores físicos modernos.",
    simType: "collisions",
    p1Label: "Coeficiente de restitución e (%)",
    p2Label: "Relación de masas m₂ / m₁"
  },
  {
    id: 9,
    avance: 2,
    title: "Gravitación Universal y Mecánica Orbital",
    subtitle: "Ley de gravitación de Newton, velocidad de escape y órbitas",
    equation: "F_g = G \\frac{m_1 m_2}{r^2}, \\quad v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}, \\quad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}",
    theory: "La interacción gravitatoria de inverso del cuadrado rige tanto el movimiento planetario como el despliegue de constelaciones satelitales. Las leyes de Kepler emergen directamente de la conservación del momento angular y la energía.",
    softwareApplication: "Simulación de cuerpos N (N-body), propagadores orbitales SGP4 y mecánicas de navegación espacial.",
    simType: "gravity",
    p1Label: "Excentricidad orbital e",
    p2Label: "Semieje mayor a (UA escalado)"
  },
  // ENTREGA FINAL: Temas 10 - 13
  {
    id: 10,
    avance: 3,
    title: "Movimiento Armónico Simple (MAS)",
    subtitle: "Osciladores lineales, frecuencia natural y amortiguamiento",
    equation: "\\frac{d^2 x}{dt^2} + 2\\zeta\\omega_0 \\frac{dx}{dt} + \\omega_0^2 x = 0, \\quad \\omega_0 = \\sqrt{\\frac{k}{m}}",
    theory: "Todo sistema cerca de un punto de equilibrio estable se comporta aproximadamente como un oscilador armónico. El factor de amortiguamiento zeta determina si el sistema es subamortiguado, críticamente amortiguado o sobreamortiguado.",
    softwareApplication: "Filtros pasa-bajos digitales, suavizado de cámaras (damped springs) y síntesis de audio procedural.",
    simType: "shm",
    p1Label: "Constante del resorte k (N/m)",
    p2Label: "Factor de amortiguamiento ζ"
  },
  {
    id: 11,
    avance: 3,
    title: "Péndulo Simple y Desviación de Amplitud",
    subtitle: "Aproximación de ángulos pequeños vs. solución exacta no lineal",
    equation: "\\ddot{\\theta} + \\frac{g}{L}\\sin\\theta = 0 \\approx \\ddot{\\theta} + \\frac{g}{L}\\theta = 0 \\implies T_0 = 2\\pi\\sqrt{\\frac{L}{g}}",
    theory: "La linealización sin(theta) ≈ theta es válida con error menor al 1% para amplitudes inferiores a 15 grados. Para ángulos mayores, el período real crece según una integral elíptica completa de primera especie.",
    softwareApplication: "Validación experimental de modelos lineales frente a integradores no lineales y calibración de sensores inerciales (IMU).",
    simType: "pendulum",
    p1Label: "Amplitud inicial θ₀ (°)",
    p2Label: "Longitud de cuerda L (cm)"
  },
  {
    id: 12,
    avance: 3,
    title: "Ondas Mecánicas y Acústica Computacional",
    subtitle: "Propagación de ondas, superposición y efecto Doppler",
    equation: "y(x,t) = A \\sin(kx - \\omega t + \\phi), \\quad v = \\lambda f = \\sqrt{\\frac{T}{\\mu}}",
    theory: "Las ondas transportan energía y momento sin transporte neto de materia. El principio de superposición permite descomponer señales complejas en sumas de armónicos mediante la Transformada Rápida de Fourier (FFT).",
    softwareApplication: "Procesamiento digital de señales (DSP), audio espacial 3D (HRTF) y simulación de superficies de agua.",
    simType: "waves",
    p1Label: "Frecuencia segunda onda f₂ (Hz)",
    p2Label: "Amplitud de superposición A"
  },
  {
    id: 13,
    avance: 3,
    title: "Mecánica de Fluidos: Hidrostática y Dinámica",
    subtitle: "Principio de Arquímedes, continuidad y ecuación de Bernoulli",
    equation: "P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g y_2, \\quad A_1 v_1 = A_2 v_2",
    theory: "En fluidos incompresibles y no viscosos, la conservación de la masa (continuidad) y de la energía (Bernoulli) explican la sustentación aerodinámica, el efecto Venturi y la flotabilidad hidrostática.",
    softwareApplication: "Cálculo de carga aerodinámica (downforce) en telemetría vehicular, flotabilidad en tiempo real y dinámicas de partículas (SPH).",
    simType: "fluids",
    p1Label: "Estrechamiento Venturi (%)",
    p2Label: "Caudal de entrada Q"
  },
  // FICHA 14: CIERRE SEPARADO (Editado desde src/data/queAprendi.js)
  {
    id: 14,
    avance: 3,
    isReflection: true,
    title: QUE_APRENDI_META.tituloModulo,
    subtitle: QUE_APRENDI_META.subtituloModulo,
    introduccion: QUE_APRENDI_META.introduccion,
    reflections: QUE_APRENDI_ITEMS
  }
];
