import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { measuredMetrics } from '../components/UIComponents';

// A label on the left, the text on the right: one reading column, easy to scan.
const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <section className="grid md:grid-cols-[12rem_1fr] gap-x-12 gap-y-3 py-10 border-t border-ink/15">
    <h2 className="text-sm font-medium uppercase tracking-wider text-muted pt-1">{label}</h2>
    <div className="text-lg leading-relaxed max-w-2xl">{children}</div>
  </section>
);

const Paragraphs: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-4">
    {text.split('\n').filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
  </div>
);

const CaseDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex(p => p.slug === slug);
  const project = PROJECTS[index];

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-28">
        <h1 className="text-4xl tracking-display mb-6">Case não encontrado</h1>
        <Link to="/cases" className="btn btn-solid">Ver a lista de cases</Link>
      </div>
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const metrics = measuredMetrics(project.metrics);
  const s = project.strategic || {};

  return (
    <article className="max-w-6xl mx-auto px-6 md:px-10">
      <header className="pt-12 md:pt-16 pb-14" data-enter>
        <Link to="/cases" className="inline-flex items-center gap-2 text-muted group">
          <ArrowLeft size={16} aria-hidden className="transition-transform group-hover:-translate-x-0.5" />
          <span className="draw">Todos os cases</span>
        </Link>
        <p className="mt-10 text-muted">
          {[project.category, project.role, project.timeline].filter(Boolean).join(' · ')}
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl tracking-hero max-w-4xl leading-[1.05]">{project.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted max-w-2xl">{project.shortDescription}</p>
      </header>

      {metrics.length > 0 && (
        <section aria-label="Resultados medidos" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pb-14">
          {metrics.map(m => (
            <div key={m.label}>
              <p className="text-5xl tracking-hero tabular-nums">{m.value}</p>
              <p className="mt-3 font-medium">{m.label}</p>
              <p className="mt-1 text-muted leading-relaxed">{m.description}</p>
            </div>
          ))}
        </section>
      )}

      <Row label="Contexto"><Paragraphs text={project.context} /></Row>
      <Row label="Problema"><Paragraphs text={project.problem} /></Row>
      {project.solution && <Row label="Solução"><Paragraphs text={project.solution} /></Row>}
      {s.decision && <Row label="Decisão"><p>{s.decision}</p></Row>}
      {s.risk && <Row label="Risco assumido"><p>{s.risk}</p></Row>}
      {s.tradeoff && <Row label="Custo da decisão"><p>{s.tradeoff}</p></Row>}
      {project.execution && <Row label="Execução"><Paragraphs text={project.execution} /></Row>}
      {project.results.length > 0 && (
        <Row label="Resultados">
          <ul className="list-disc pl-5 space-y-2 marker:text-muted">
            {project.results.map(r => <li key={r}>{r}</li>)}
          </ul>
        </Row>
      )}
      {project.lessonsLearned && project.lessonsLearned.length > 0 && (
        <Row label="O que aprendi">
          <ul className="list-disc pl-5 space-y-2 marker:text-muted">
            {project.lessonsLearned.map(l => <li key={l}>{l}</li>)}
          </ul>
        </Row>
      )}
      {project.techStack.length > 0 && (
        <Row label="Ferramentas e métodos"><p>{project.techStack.join(', ')}</p></Row>
      )}

      {next && next.slug !== project.slug && (
        <Link
          to={`/cases/${next.slug}`}
          className="lift group block border-t border-ink/15 mt-4 mb-20 py-10 px-3 -mx-3 rounded-[10px]"
        >
          <span className="text-muted">Próximo case</span>
          <span className="mt-2 flex items-center justify-between gap-6 text-2xl md:text-3xl tracking-display">
            <span className="draw">{next.title}</span>
            <ArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      )}
    </article>
  );
};

export default CaseDetail;
