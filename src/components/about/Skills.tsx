import { useState, type ComponentType } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { tinyTick } from '../../lib/sounds';
import {
  SiC,
  SiClaude,
  SiCloudflare,
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiNetlify,
  SiSupabase,
} from 'react-icons/si';

// Import SVG icons from the components/svgs folder
import BrandCursorIcon from '../svgs/BrandCursorIcon';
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

const NetlifyIcon = ({ className }: { className?: string }) => (
  <SiNetlify className={`text-[#00C7B7] ${className || ''}`} />
);

const CloudflareIcon = ({ className }: { className?: string }) => (
  <SiCloudflare className={`text-[#F38020] ${className || ''}`} />
);

const SupabaseIcon = ({ className }: { className?: string }) => (
  <SiSupabase className={`text-[#3ECF8E] ${className || ''}`} />
);

const FastAPIIcon = ({ className }: { className?: string }) => (
  <SiFastapi className={`text-[#009688] ${className || ''}`} />
);

const DockerIcon = ({ className }: { className?: string }) => (
  <SiDocker className={`text-[#2496ED] ${className || ''}`} />
);

const FigmaIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 38 57"
    aria-hidden="true"
    className={className}
  >
    <path fill="#1ABCFE" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" />
    <path fill="#0ACF83" d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" />
    <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
    <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
    <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
  </svg>
);

const ClaudeIcon = ({ className }: { className?: string }) => (
  <SiClaude className={`text-[#D97757] ${className || ''}`} />
);

const MotionIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="2 2 20 20"
    aria-hidden="true"
    className={`text-[#D9B600] dark:text-[#FFF312] ${className || ''}`}
  >
    <path d="M5.33 2h13.33v6.67h-6.67zm0 6.67H12l6.67 6.67H12v6.67l-6.67-6.67z" />
  </svg>
);

const MCPIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="2 2 20 20"
    aria-hidden="true"
    className={`text-foreground ${className || ''}`}
  >
    <path d="M19.97 11.84c.66-.66 1.02-1.53 1.02-2.46s-.36-1.8-1.02-2.46l-.04-.04a3.45 3.45 0 0 0-2.46-1.02c-.17 0-.34.03-.51.05.02-.17.05-.33.05-.51 0-.93-.36-1.8-1.02-2.46s-1.53-1.02-2.46-1.02-1.8.36-2.46 1.02L3.2 10.81a.694.694 0 0 0 .98.98l7.87-7.87c.39-.39.92-.61 1.47-.61A2.08 2.08 0 0 1 15.6 5.4c0 .56-.22 1.08-.61 1.48l-5.86 5.86-.08.08c-.27.27-.27.71 0 .98.14.14.31.2.49.2s.36-.07.49-.2l5.94-5.94a2.09 2.09 0 0 1 2.95 0l.04.04c.39.39.61.92.61 1.47s-.22 1.08-.61 1.48l-7.11 7.11c-.63.63-.63 1.66 0 2.29l1.46 1.46c.14.14.31.2.49.2s.36-.07.49-.2c.27-.27.27-.71 0-.98l-1.46-1.46a.235.235 0 0 1 0-.33l7.11-7.11Z" />
    <path d="M17.96 9.83a.694.694 0 0 0-.98-.98l-5.82 5.82c-.81.81-2.14.81-2.95 0s-.81-2.14 0-2.95l5.82-5.82a.694.694 0 0 0-.98-.98l-5.82 5.82a3.476 3.476 0 0 0 0 4.92c.68.68 1.57 1.02 2.46 1.02s1.78-.34 2.46-1.02l5.82-5.82Z" />
  </svg>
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
      { name: 'Motion', icon: MotionIcon, href: 'https://motion.dev/' },
    ],
  },
  {
    number: '03',
    label: 'Backend & DB',
    items: [
      { name: 'Bun', icon: Bun, href: 'https://bun.sh/' },
      { name: 'FastAPI', icon: FastAPIIcon, href: 'https://fastapi.tiangolo.com/' },
      { name: 'MySQL', icon: MySQL, href: 'https://www.mysql.com/' },
      { name: 'Supabase', icon: SupabaseIcon, href: 'https://supabase.com/' },
    ],
  },
  {
    number: '04',
    label: 'Cloud & Infra',
    items: [
      { name: 'Vercel', icon: Vercel, href: 'https://vercel.com/' },
      { name: 'Netlify', icon: NetlifyIcon, href: 'https://www.netlify.com/' },
      { name: 'Cloudflare', icon: CloudflareIcon, href: 'https://www.cloudflare.com/' },
      { name: 'Docker', icon: DockerIcon, href: 'https://www.docker.com/' },
    ],
  },
  {
    number: '05',
    label: 'Dev Tools',
    items: [
      { name: 'Git', icon: GitIcon, href: 'https://git-scm.com/' },
      { name: 'GitHub', icon: GithubIcon, href: 'https://github.com/' },
      { name: 'VS Code', icon: VisualStudioCode, href: 'https://code.visualstudio.com/' },
      { name: 'Figma', icon: FigmaIcon, href: 'https://www.figma.com/' },
    ],
  },
  {
    number: '06',
    label: 'AI',
    items: [
      { name: 'Cursor', icon: BrandCursorIcon, href: 'https://www.cursor.com/' },
      { name: 'Claude', icon: ClaudeIcon, href: 'https://claude.ai/' },
      { name: 'MCP', icon: MCPIcon, href: 'https://modelcontextprotocol.io/' },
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
      <IconComponent className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:scale-105" />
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
            <IconComponent className="w-5 h-5 transition-transform duration-150 group-hover:scale-105" />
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
