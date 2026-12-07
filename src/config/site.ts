export const SITE_CONFIG = {
  brandName: 'Alfredo’s Software',
  ownerName: 'Alfredo Santos',
  siteUrl: 'https://alfredobsantos.github.io',
  githubUrl: 'https://github.com/AlfredoBsantos',
  autoriaGameRepoUrl: 'https://github.com/AlfredoBsantos/AutoriaGame',
  // Configurável para dev local (ex: VITE_AUTORIA_GAME_URL=http://localhost:8080/) ou produção (/AutoriaGame/)
  autoriaGameEmbedUrl:
    (import.meta.env.VITE_AUTORIA_GAME_URL as string | undefined) || '/AutoriaGame/',
  autoriaGamePublicUrl: 'https://alfredobsantos.github.io/AutoriaGame/',
  legal: {
    darkAgentBotHome: 'https://alfredobsantos.github.io/darkagentbot-legal/',
    darkAgentBotTerms: 'https://alfredobsantos.github.io/darkagentbot-legal/terms.html',
    darkAgentBotPrivacy: 'https://alfredobsantos.github.io/darkagentbot-legal/privacy.html',
    darkAgentBotRepo: 'https://github.com/AlfredoBsantos/darkagentbot-legal',
  },
  // Preencher via variáveis de ambiente (VITE_LINKEDIN_URL, VITE_CONTACT_EMAIL, VITE_RESUME_URL) quando confirmados por Alfredo
  social: {
    linkedinUrl: (import.meta.env.VITE_LINKEDIN_URL as string | undefined) || '',
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
    resumeUrl: (import.meta.env.VITE_RESUME_URL as string | undefined) || '',
  },
} as const;
