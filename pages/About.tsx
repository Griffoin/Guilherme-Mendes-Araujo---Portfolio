import React from 'react';
import { Section } from '../components/UIComponents';
import { PROFILE } from '../constants';

const SKILLS = [
  'Liderança de equipes de suporte e de campo',
  'Gestão de incidentes críticos e de fornecedores',
  'Indicadores de operação: SLA, TMA, MTTR, backlog, aging, reincidência',
  'Processos com ITIL e COBIT, ciclo PDCA',
  'Infraestrutura: servidores Windows, virtualização, redes e firewall',
];

const TOOLS = 'Windows Server, VMware vSphere, Hyper-V, Veeam, Zabbix, Nagios, Prometheus, pfSense, FortiGate e MikroTik.';

const Row: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="grid md:grid-cols-[16rem_1fr] gap-x-12 gap-y-4 py-12 border-t border-ink/15">
    <h2 className="text-2xl tracking-display">{title}</h2>
    <div className="text-lg leading-relaxed max-w-2xl">{children}</div>
  </div>
);

const About: React.FC = () => (
  <Section>
    <div className="max-w-3xl mb-16" data-enter>
      <h1 className="text-5xl md:text-6xl tracking-hero">Sobre o Guilherme</h1>
      <p className="mt-8 text-xl leading-relaxed">{PROFILE.bio}</p>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Já respondi pelo software de gestão e pelo suporte de mais de 230 CNPJs de postos de combustível: suporte
        remoto, instalação, implantação e treinamento, às vezes executados por mim, normalmente pela equipe.
      </p>
    </div>

    <Row title="Competências">
      <ul className="list-disc pl-5 space-y-2 marker:text-muted">
        {SKILLS.map(s => <li key={s}>{s}</li>)}
      </ul>
    </Row>

    <Row title="Ferramentas que já operei">
      <p>{TOOLS}</p>
    </Row>

    <Row title="Formação">
      <ul className="space-y-4">
        <li>
          Tecnologia em Redes de Computadores
          <span className="block text-muted">UNINOVE, concluído em 2025</span>
        </li>
        <li>
          Pós-graduação em Arquitetura e Projetos de Cloud Computing
          <span className="block text-muted">Em andamento</span>
        </li>
        <li>
          Pós-graduação em Governança em TI
          <span className="block text-muted">Em andamento</span>
        </li>
      </ul>
    </Row>

    <Row title="Idiomas">
      <p>Português nativo. Inglês técnico, para leitura e trabalho com documentação. Espanhol básico, para leitura.</p>
    </Row>
  </Section>
);

export default About;
