import React from 'react';
import { Section, CaseRow } from '../components/UIComponents';
import { PROJECTS } from '../constants';

const CasesList: React.FC = () => (
  <Section>
    <div className="max-w-3xl mb-14" data-enter>
      <h1 className="text-5xl md:text-6xl tracking-hero">Cases de operações e infraestrutura</h1>
      <p className="mt-6 text-lg text-muted leading-relaxed">
        {PROJECTS.length} projetos com o contexto, a decisão tomada, o risco assumido e o resultado.
      </p>
    </div>
    <ul>
      {PROJECTS.map(p => <CaseRow key={p.id} project={p} />)}
    </ul>
  </Section>
);

export default CasesList;
