# Portafolio Física I — Completo (13 Simulaciones Únicas + Ficha ¿Qué aprendí?)

Aplicación web desarrollada en **React + Vite + Tailwind CSS + KaTeX** que consolida los 13 temas obligatorios del curso de Física I aplicados a Ingeniería del Software, más una ficha independiente de cierre personal.

## Novedades en esta versión
1. **13 simulaciones interactivas distintas (una por tema):**
   - Tema 1: Señal continua SI vs. lectura cuantizada con ruido.
   - Tema 2: Comparación en tiempo real entre cinemática analítica y método de Euler explícito.
   - Tema 3: Tiro parabólico con vectores ortogonales $V_x$ y $V_y$.
   - Tema 4: Estación rotatoria con vector de aceleración centrípeta $a_c$.
   - Tema 5: Volante háptico Direct Drive ($\tau = I\alpha - b\omega$).
   - Tema 6: Bloque acelerado con barra dinámica de Trabajo $W = \Delta K$.
   - Tema 7: Pista parabólica con barras en vivo de Energía Cinética ($K$), Potencial ($U$) y Total ($E$).
   - Tema 8: Colisiones 1D con coeficiente de restitución $e$ y relación de masas.
   - Tema 9: Órbita elíptica de Kepler con barrido radial variable.
   - Tema 10: Sistema masa-resorte horizontal + gráfica de amortiguamiento $x(t)$.
   - Tema 11: Péndulo simple comparando aproximación lineal frente a solución exacta no lineal.
   - Tema 12: Superposición de dos ondas mecánicas (interferencia / batimiento).
   - Tema 13: Tubo de Venturi con flujo de partículas acelerando en la garganta (Bernoulli).
2. **Ficha separada "¿Qué aprendí?" y archivo dedicado para editarla:**
   - Aparece como una ficha independiente en el menú lateral (`CIERRE · ¿QUÉ APRENDÍ?`).
   - Todo su contenido editable está aislado en **`src/data/queAprendi.js`**.

## Cómo editar la sección "¿Qué aprendí?"
Abre **`src/data/queAprendi.js`** y edita los campos `titulo` y `contenido` dentro de `QUE_APRENDI_ITEMS`.

## Ejecución local
```bash
npm install
npm run dev
```
