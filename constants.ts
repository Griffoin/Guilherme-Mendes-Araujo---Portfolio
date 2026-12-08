import { Project } from './types';
import { casesData } from './cases';

export const NAV_ITEMS = [
  { label: 'Cases', path: '/cases' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export const PROFILE = {
  name: "Guilherme Araújo",
  fullName: "Guilherme Mendes Araújo",
  title: "Supervisor de TI",
  bio: "Supervisor de TI com mais de 10 anos em infraestrutura, operações, redes, segurança da informação e gestão de equipes de suporte.",
  location: "São Paulo, Brasil",
  email: "guilherme.m.araujo@hotmail.com",
  linkedin: "https://www.linkedin.com/in/araujomguilherme/",
  github: "https://github.com/Griffoin"
};

export const PROJECTS: Project[] = casesData;
