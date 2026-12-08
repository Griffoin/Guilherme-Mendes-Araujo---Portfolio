import React from 'react';
import { Link } from 'react-router-dom';
import { Section, CaseRow } from '../components/UIComponents';
import { PROJECTS, PROFILE } from '../constants';

const PRACTICES = [
  {
    title: 'Indicadores antes de opinião',
    text: 'Acompanho SLA, TMA, MTTR, backlog, aging e reincidência. Foi cruzando volume, backlog e reincidência que encontrei os gargalos de uma operação: poucos clientes e poucas categorias de equipamento concentravam as ocorrências.',
  },
  {
    title: 'Processo no lugar do improviso',
    text: 'Fluxos de acionamento e escalonamento escritos, para que o time resolva sem depender de uma pessoa. Aplico as práticas de ITIL na rotina da operação.',
  },
  {
    title: 'Equipe com autonomia',
    text: 'Papéis claros entre supervisor, líder técnico e analistas, conversas individuais e plano de desenvolvimento para cada pessoa.',
  },
];

const Home: React.FC = () => (
  <>
    {/* Hero: alone on the first screen */}
    <section className="min-h-[calc(100svh-4rem)] flex items-center">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 w-full" data-enter>
        <p className="text-muted mb-6">{PROFILE.fullName} · São Paulo</p>
        <h1 className="text-[2.6rem] leading-[1.05] md:text-7xl md:leading-[1.02] tracking-hero max-w-5xl">
          Supervisor de TI para operações de suporte e infraestrutura
        </h1>
        <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl text-muted">
          Mais de 10 anos em infraestrutura, redes e gestão de equipes de suporte. Já respondi pelo suporte de mais de
          230 CNPJs e reduzi em 60% as visitas improdutivas de uma operação de campo.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href={`mailto:${PROFILE.email}`} className="btn btn-solid">Enviar um e-mail</a>
          <Link to="/cases" className="btn btn-line">Ler os cases</Link>
        </div>
      </div>
    </section>

    {/* Cases with measured results */}
    <Section className="border-t border-ink/15">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl tracking-display">Cases com resultado medido</h2>
          <p className="mt-4 text-lg text-muted leading-relaxed">
            Contexto, decisão e resultado de cada projeto, com o número que mudou.
          </p>
        </div>
        <Link to="/cases" className="draw self-start md:self-auto">Ver os {PROJECTS.length} cases</Link>
      </div>
      <ul>
        {PROJECTS.slice(0, 4).map(p => <CaseRow key={p.id} project={p} />)}
      </ul>
    </Section>

    {/* How the operation is run */}
    <Section className="bg-surface">
      <h2 className="text-4xl md:text-5xl tracking-display max-w-3xl">Como conduzo uma operação de suporte</h2>
      <div className="mt-14 grid gap-12 md:grid-cols-3">
        {PRACTICES.map(p => (
          <div key={p.title}>
            <h3 className="text-xl tracking-display font-medium">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </Section>

    {/* Close */}
    <section className="on-plum bg-plum text-plum-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <h2 className="text-4xl md:text-6xl tracking-hero max-w-4xl">
          Contato para vagas de liderança em infraestrutura e operações
        </h2>
        <p className="mt-6 text-lg text-plum-muted">{PROFILE.email}</p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href={`mailto:${PROFILE.email}`} className="btn btn-solid">Enviar um e-mail</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-line">Abrir o LinkedIn</a>
        </div>
      </div>
    </section>
  </>
);

export default Home;
