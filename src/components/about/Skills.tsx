import { useState, type ComponentType } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { tinyTick } from '../../lib/sounds';
import { SiC, SiCplusplus, SiGit, SiGithub } from 'react-icons/si';

// Import SVG icons from the components/svgs folder
import { Python } from '../svgs/Python';
import Html from '../svgs/Html';
import CSS from '../svgs/CSS';
import JavaScript from '../svgs/JavaScript';
import NextJs from '../svgs/NextJs';
import Bun from '../svgs/Bun';
import { MySQL } from '../svgs/MySQL';
import { VisualStudioCode } from '../svgs/VisualStudioCode';
import Vercel from '../svgs/Vercel';

// Icon wrappers for languages/tools from react-icons
const CIcon = ({ className }: { className?: string }) => (
  <SiC className={`text-[#659AD2] ${className || ''}`} />
);

const CppIcon = ({ className }: { className?: string }) => (
  <SiCplusplus className={`text-[#00599C] ${className || ''}`} />
);

const GitIcon = ({ className }: { className?: string }) => (
  <SiGit className={`text-[#F05032] ${className || ''}`} />
);

const GithubIcon = ({ className }: { className?: string }) => (
  <SiGithub className={`text-foreground ${className || ''}`} />
);

type TechIcon = ComponentType<{ className?: string }>;

interface TechItem {
  name: string;
  icon: TechIcon;
  href: string;
}

interface TechCategory {
  number: string;
  label: string;
  items: TechItem[];
}

const TECH_CATEGORIES: TechCategory[] = [
  {
    number: '01',
    label: 'Languages',
    items: [
      { name: 'C', icon: CIcon, href: 'https://en.cppreference.com/w/c' },
      { name: 'C++', icon: CppIcon, href: 'https://isocpp.org/' },
      { name: 'Python', icon: Python, href: 'https://www.python.org/' },
      { name: 'HTML', icon: Html, href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { name: 'CSS', icon: CSS, href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { name: 'JavaScript', icon: JavaScript, href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    ],
  },
  {
    number: '02',
    label: 'Frontend',
    items: [
      { name: 'Next.js', icon: NextJs, href: 'https://nextjs.org/' },
    ],
  },
  {
    number: '03',
    label: 'Backend & DB',
    items: [
      { name: 'Bun', icon: Bun, href: 'https://bun.sh/' },
      { name: 'MySQL', icon: MySQL, href: 'https://www.mysql.com/' },
    ],
  },
  {
    number: '04',
    label: 'Cloud & Infra',
    items: [
      { name: 'Vercel', icon: Vercel, href: 'https://vercel.com/' },
    ],
  },
  {
    number: '05',
    label: 'Dev Tools',
    items: [
      { name: 'Git', icon: GitIcon, href: 'https://git-scm.com/' },
      { name: 'GitHub', icon: GithubIcon, href: 'https://github.com/' },
      { name: 'VS Code', icon: VisualStudioCode, href: 'https://code.visualstudio.com/' },
    ],
  },
];

const TechPill = ({ tech }: { tech: TechItem }) => {
  const IconComponent = tech.icon;
  return (
    <a
      href={tech.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => tinyTick()}
      className="group inline-flex items-center gap-2 rounded-full bg-[#ebebed] dark:bg-[#262626] px-3 py-[5px] font-['Geist_Mono'] text-[12.5px] sm:text-[13px] leading-[1.2] tracking-[-0.01em] text-neutral-900 dark:text-[#e5e5e5] transition-colors duration-150 hover:bg-[#e0e0e4] dark:hover:bg-[#323234] hover:text-black dark:hover:text-white cursor-pointer select-none"
    >
      <IconComponent className="w-3.5 h-3.5 shrink-0 text-neutral-800 dark:text-[#f0f0f0] group-hover:text-black dark:group-hover:text-white transition-colors" />
      <span>{tech.name}</span>
    </a>
  );
};

const TechTile = ({ tech }: { tech: TechItem }) => {
  const IconComponent = tech.icon;
  return (
    <Tooltip>
      <TooltipTrigger>
        <a
          href={tech.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tech.name}
          onMouseEnter={() => tinyTick()}
          className="group block w-[46px] h-[46px] sm:w-[48px] sm:h-[48px] rounded-[11px] p-[4px] border border-black/10 dark:border-white/[0.08] bg-black/[0.02] dark:bg-[#121213] transition-colors duration-150 hover:border-black/25 dark:hover:border-white/20 cursor-pointer select-none"
        >
          <span className="w-full h-full rounded-[7px] border border-black/[0.08] dark:border-white/[0.07] bg-white dark:bg-[#1a1a1c] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-150 group-hover:bg-neutral-50 dark:group-hover:bg-[#232326]">
            <IconComponent className="w-5 h-5 text-neutral-800 dark:text-[#ececec] group-hover:text-black dark:group-hover:text-white transition-transform duration-150 group-hover:scale-105" />
          </span>
        </a>
      </TooltipTrigger>
      <TooltipContent side="top">
        <span className="font-['Geist_Mono'] font-normal">{tech.name}</span>
      </TooltipContent>
    </Tooltip>
  );
};

const Skills = () => {
  const [view, setView] = useState<'list' | 'grid'>('list');

  return (
    <section id="skills" className="pt-8 pb-8 bg-background">
      <div className="max-w-[690px] mx-auto w-full px-6">
        <ScrollReveal className="mb-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-['Instrument_Serif'] italic font-normal text-3xl sm:text-[34px] text-foreground tracking-tight leading-none">
                tech stack.
              </h2>
              <p className="mt-2 text-sm text-muted-foreground font-hanken">
                My everyday toolkit for designing, building, and shipping for the web.
              </p>
            </div>

            <div
              role="group"
              aria-label="Tech stack view mode"
              className="inline-flex items-center gap-0.5 rounded-lg border border-black/10 dark:border-white/[0.1] bg-black/[0.03] dark:bg-white/[0.04] p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setView('list')}
                onMouseEnter={() => tinyTick()}
                aria-label="List view"
                aria-pressed={view === 'list'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  view === 'list'
                    ? 'bg-background text-foreground shadow-xs border border-black/10 dark:border-white/10'
                    : 'text-muted-foreground hover:text-foreground border border-transparent'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView('grid')}
                onMouseEnter={() => tinyTick()}
                aria-label="Grid view"
                aria-pressed={view === 'grid'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  view === 'grid'
                    ? 'bg-background text-foreground shadow-xs border border-black/10 dark:border-white/10'
                    : 'text-muted-foreground hover:text-foreground border border-transparent'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {view === 'list' ? (
          <div className="divide-y divide-black/10 dark:divide-white/[0.08]">
            {TECH_CATEGORIES.map((category, idx) => (
              <ScrollReveal key={category.number} delay={idx * 0.04}>
                <div className="py-5 first:pt-2 last:pb-2 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                  <div className="sm:w-40 md:w-44 shrink-0 flex items-baseline gap-2.5 sm:pt-1">
                    <span className="font-['Geist_Mono'] text-xs text-muted-foreground/65 tabular-nums">
                      {category.number}
                    </span>
                    <span className="text-[13.5px] font-hanken text-muted-foreground">
                      {category.label}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-wrap gap-1.5">
                    {category.items.map((tech) => (
                      <TechPill key={tech.name} tech={tech} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="space-y-8 pt-2">
            {TECH_CATEGORIES.map((category, idx) => (
              <ScrollReveal key={category.number} delay={idx * 0.04}>
                <div>
                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-['Geist_Mono'] text-xs text-muted-foreground/65 tabular-nums">
                      {category.number}
                    </span>
                    <span className="text-[13.5px] font-hanken text-muted-foreground">
                      {category.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <TechTile key={tech.name} tech={tech} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
