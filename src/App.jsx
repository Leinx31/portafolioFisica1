import React, { useState } from 'react';
import { BlockMath } from 'react-katex';
import { BookOpen, Cpu, Layers, CheckCircle2, UserCheck, FileCode2 } from 'lucide-react';
import { TOPICS } from './data/topics';
import InteractiveSim from './components/InteractiveSim';

export default function App() {
  const [selectedAvance, setSelectedAvance] = useState('all');
  const [activeTopicId, setActiveTopicId] = useState(1);

  const filteredTopics = selectedAvance === 'all'
    ? TOPICS
    : TOPICS.filter((t) => t.avance === Number(selectedAvance));

  const currentTopic = TOPICS.find((t) => t.id === activeTopicId) || filteredTopics[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header sobrio */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
              Universidad CENFOTEC — Física I
            </p>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Portafolio Acumulativo de Física Aplicada al Software
            </h1>
          </div>

          <nav className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Todos (13 + Cierre)' },
              { id: '1', label: 'Avance 1 (1–5)' },
              { id: '2', label: 'Avance 2 (6–9)' },
              { id: '3', label: 'Entrega Final (10–13 + Cierre)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedAvance(tab.id);
                  const first = tab.id === 'all'
                    ? TOPICS[0]
                    : TOPICS.find((t) => t.avance === Number(tab.id));
                  if (first) setActiveTopicId(first.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                  selectedAvance === tab.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto w-full px-4 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar de Temas y Cierre */}
        <aside className="lg:col-span-4 space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 px-1 mb-2">
            Índice de Contenidos ({filteredTopics.length})
          </div>
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setActiveTopicId(topic.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                currentTopic?.id === topic.id
                  ? topic.isReflection
                    ? 'bg-amber-50/70 border-amber-600 shadow-sm'
                    : 'bg-white border-slate-900 shadow-sm'
                  : topic.isReflection
                    ? 'bg-amber-50/30 border-amber-200 hover:bg-amber-50/70'
                    : 'bg-white/60 border-slate-200 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-1">
                <span className={topic.isReflection ? 'text-amber-800 font-semibold' : ''}>
                  {topic.isReflection ? 'CIERRE · ¿QUÉ APRENDÍ?' : `TEMA ${String(topic.id).padStart(2, '0')}`}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded ${
                    topic.isReflection
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {topic.isReflection ? 'Opinión' : `Avance ${topic.avance}`}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900 leading-snug">
                {topic.title}
              </div>
            </button>
          ))}
        </aside>

        {/* Panel de Detalle */}
        <section className="lg:col-span-8">
          {currentTopic && (
            <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-sm">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    {currentTopic.isReflection ? (
                      <>
                        <UserCheck className="w-3.5 h-3.5 text-amber-700" />
                        <span className="text-amber-800">AVANCE 3 · CIERRE DEL PORTAFOLIO</span>
                      </>
                    ) : (
                      <>
                        <Layers className="w-3.5 h-3.5" />
                        <span>AVANCE {currentTopic.avance} · MÓDULO {currentTopic.id} DE 13</span>
                      </>
                    )}
                  </div>

                  {currentTopic.isReflection && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      OPINIÓN PERSONAL
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold text-slate-900">{currentTopic.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{currentTopic.subtitle}</p>
              </div>

              {currentTopic.isReflection ? (
                <div className="space-y-5">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentTopic.introduccion}
                  </p>

                  <div className="grid grid-cols-1 gap-4">
                    {currentTopic.reflections.map((ref, idx) => (
                      <div
                        key={ref.id}
                        className="p-5 rounded-lg bg-amber-50/50 border border-amber-200 space-y-2"
                      >
                        <div className="text-xs font-mono text-amber-800">
                          REFLEXIÓN {String(idx + 1).padStart(2, '0')} · OPINIÓN PERSONAL
                        </div>
                        <h3 className="text-base font-semibold text-slate-900">
                          {ref.titulo}
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {ref.contenido}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
                    <FileCode2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span>
                      Para editar el texto de esta sección, abre el archivo{' '}
                      <code className="font-mono text-slate-900 bg-slate-200/70 px-1 py-0.5 rounded">
                        src/data/queAprendi.js
                      </code>{' '}
                      y modifica directamente los campos <code className="font-mono">titulo</code> y{' '}
                      <code className="font-mono">contenido</code>.
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Ecuación Fundamental */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                      Formulación Matemática
                    </div>
                    <BlockMath math={currentTopic.equation} />
                  </div>

                  {/* Fundamento Teórico */}
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-slate-500" />
                      Fundamento Físico
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentTopic.theory}
                    </p>
                  </div>

                  {/* Aplicación en Ingeniería del Software */}
                  <div className="space-y-2 bg-slate-50 border-l-4 border-slate-800 p-4 rounded-r-lg">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-slate-700" />
                      Aplicación en Ingeniería del Software
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentTopic.softwareApplication}
                    </p>
                  </div>

                  {/* Simulador Interactivo único por tema */}
                  <InteractiveSim
                    simType={currentTopic.simType}
                    p1Label={currentTopic.p1Label}
                    p2Label={currentTopic.p2Label}
                  />
                </>
              )}
            </article>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 mt-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <span>Luis Ángel Sánchez Badilla · Portafolio Física I</span>
          <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" /> 13 módulos con simulación única + ficha ¿Qué aprendí?
          </span>
        </div>
      </footer>
    </div>
  );
}
