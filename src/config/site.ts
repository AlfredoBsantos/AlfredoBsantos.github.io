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
  mlLab: {
    repoUrl: 'https://github.com/AlfredoBsantos/alfredo-ml-lab',
    // Configurável via VITE_ML_LAB_URL (ex: https://alfredo-ml-lab.streamlit.app)
    appBaseUrl:
      (import.meta.env.VITE_ML_LAB_URL as string | undefined) ||
      'https://alfredo-ml-lab.streamlit.app',
    embedQuery: '?embed=true&embed_options=dark_theme',
    repos: {
      phase1: 'https://github.com/AlfredoBsantos/arbitragem-kafka-ia',
      phase2: 'https://github.com/AlfredoBsantos/sniper-bot-ecosystem',
      phase3to6: 'https://github.com/AlfredoBsantos/Projeto_Final_ML',
      iris: 'https://github.com/AlfredoBsantos/iris-streamlit-deploy-1',
      housing: 'https://github.com/AlfredoBsantos/Questao2_Housing',
    },
  },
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
