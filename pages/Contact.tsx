import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../components/UIComponents';
import { PROFILE } from '../constants';

const CHANNELS = [
  { label: 'E-mail', value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
  { label: 'LinkedIn', value: 'linkedin.com/in/araujomguilherme', href: PROFILE.linkedin, external: true },
  { label: 'GitHub', value: 'github.com/Griffoin', href: PROFILE.github, external: true },
];

const Contact: React.FC = () => (
  <Section>
    <div className="max-w-3xl mb-14" data-enter>
      <h1 className="text-5xl md:text-6xl tracking-hero">Contato</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted">
        Busco posições de liderança em infraestrutura e operações de TI. Moro em São Paulo.
      </p>
    </div>
    <ul>
      {CHANNELS.map(c => (
        <li key={c.label} className="border-t border-ink/20 last:border-b">
          <a
            href={c.href}
            {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="lift group grid grid-cols-[6rem_1fr_auto] md:grid-cols-[10rem_1fr_auto] items-center gap-6 py-7 px-3 -mx-3 rounded-[10px]"
          >
            <span className="text-muted">{c.label}</span>
            <span className="text-lg md:text-2xl tracking-display break-all"><span className="draw">{c.value}</span></span>
            <ArrowUpRight aria-hidden size={22} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default Contact;
