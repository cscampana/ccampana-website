import type { Locale } from "./i18n";

export type Phase = "ballot" | "vote" | "day" | "canvass";

export type TimelineNode = {
  id: string;
  offset: number;
  date: string;
  phase: Phase;
  featured?: boolean;
  public: { en: string; pt: string };
  aid: { en: string; pt: string };
};

/** Nevada County, CA · General Election 2026-11-03 · public calendar + NDA-safe aid */
export const timelineNodes: TimelineNode[] = [
  {
    id: "e-120",
    offset: -120,
    date: "2026-07-06",
    phase: "ballot",
    public: {
      en: "A planning checkpoint 120 days before Election Day.",
      pt: "Janela de aviso de eleição / travamento do calendário para jurisdições (prática da CA).",
    },
    aid: {
      en: "I checked ViBE’s setup against the published calendar and flagged gaps to review before candidate filing.",
      pt: "Prontidão pré-ciclo: validar a configuração da ViBE contra o calendário publicado; expor lacunas de requisitos antes da abertura do filing.",
    },
  },
  {
    id: "e-113",
    offset: -113,
    date: "2026-07-13",
    phase: "ballot",
    public: {
      en: "Regular candidate filing opens in Nevada County and runs through August 7.",
      pt: "Nevada County: abre o período de Declaration of Candidacy e nomination (até E-88 / 7 de ago).",
    },
    aid: {
      en: "I clarified requirements for candidate filing and petition workflows with county staff and engineering.",
      pt: "Suporte de domínio em candidatos / petitions; esclarecer critérios de aceite para casos-limite com o condado e a engenharia.",
    },
  },
  {
    id: "e-88",
    offset: -88,
    date: "2026-08-07",
    phase: "ballot",
    public: {
      en: "Regular candidate filing closes. The county’s candidate calendar also lists this deadline for optional statements of qualifications and applicable Form 700 filings.",
      pt: "Fechamento do filing regular de nomination/candidatura; prazos de SOQ e Form 700 (handbook do condado).",
    },
    aid: {
      en: "I reviewed end-of-filing scenarios against what county staff needed to do.",
      pt: "Estabilizar fluxos de fim de filing; manter casos de uso alinhados ao que os municípios realmente protocolaram.",
    },
  },
  {
    id: "e-87",
    offset: -87,
    date: "2026-08-08",
    phase: "ballot",
    public: {
      en: "Where the incumbent fails to file and qualify, the county’s nomination extension runs through August 12.",
      pt: "Janela de extensão de nomination (se o incumbente não protocolar) até 12 de ago.",
    },
    aid: {
      en: "I reviewed how the software should handle a filing extension.",
      pt: "Plantão para ramos raros de extensão; manter AC precisos para fluxos incomuns.",
    },
  },
  {
    id: "e-82",
    offset: -82,
    date: "2026-08-13",
    phase: "ballot",
    public: {
      en: "A randomized alphabet draw sets the order of candidates’ names on the ballot.",
      pt: "Sorteio do alfabeto para ordem dos nomes na cédula (SOS CA / condado).",
    },
    aid: {
      en: "I provided support on ballot order and candidate display as needed.",
      pt: "Apoiar prontidão de ordem na cédula / exibição de candidatos conforme necessário.",
    },
  },
  {
    id: "e-57",
    offset: -57,
    date: "2026-09-07",
    phase: "ballot",
    public: {
      en: "The write-in filing period opens and runs through October 20.",
      pt: "Início do período de write-in candidates (até E-14 / 20 de out).",
    },
    aid: {
      en: "I checked the write-in candidate workflow and updated notes for the ballot and candidate modules.",
      pt: "Checagens do fluxo write-in; manter notas de SME atualizadas para módulos de cédula e candidatos.",
    },
  },
  {
    id: "e-45",
    offset: -45,
    date: "2026-09-19",
    phase: "ballot",
    public: {
      en: "Deadline to send ballots and materials to eligible military and overseas voters who requested them by this date.",
      pt: "Cédulas militares e no exterior devem ser enviadas (MOVE Act / SOS CA).",
    },
    aid: {
      en: "I helped review ballot-material readiness and triage issues with overseas ballot packets.",
      pt: "Prontidão de materiais de votação; priorizar problemas que bloquearariam pacotes no exterior.",
    },
  },
  {
    id: "e-40",
    offset: -40,
    date: "2026-09-24",
    phase: "ballot",
    public: {
      en: "The voter information guide mailing window opens. The county candidate calendar also lists the first pre-election campaign statement deadline.",
      pt: "Envio dos Voter Information Guides estadual e do condado; 1ª prestação pré-eleitoral.",
    },
    aid: {
      en: "I checked the software’s readiness against the county’s mailing schedule.",
      pt: "Conferir prontidão do EMS com marcos de guia/correio; remover impedimentos para a equipe do condado.",
    },
  },
  {
    id: "e-29",
    offset: -29,
    date: "2026-10-05",
    phase: "vote",
    public: {
      en: "Counties begin mailing vote-by-mail ballots by this date, and early voting starts.",
      pt: "Envio de cédulas VBM a todos os eleitores ativos; early voting / drop boxes; processamento VBM pode começar (sem resultados até 20h no Dia da Eleição).",
    },
    aid: {
      en: "I supported ballot issuance and vote-by-mail processing, including questions about signatures and return envelopes.",
      pt: "Suporte a emissão de cédulas e processamento VBM; estabilizar requisitos de assinatura/envelope sem expor detalhes internos.",
    },
  },
  {
    id: "e-15",
    offset: -15,
    date: "2026-10-19",
    phase: "vote",
    public: {
      en: "Regular voter registration closes.",
      pt: "Prazo estadual de registro de eleitores para esta eleição.",
    },
    aid: {
      en: "I helped prepare the registration workflows for the switch to same-day registration.",
      pt: "Prontidão para o corte de registro; preparar o pico de Conditional Voter Registration.",
    },
  },
  {
    id: "e-14",
    offset: -14,
    date: "2026-10-20",
    phase: "vote",
    public: {
      en: "Same-day registration begins. Eligible voters can register conditionally and cast a provisional ballot through Election Day.",
      pt: "Inicia o período de Conditional Voter Registration (registrar + votar provisoriamente até o Dia da Eleição).",
    },
    aid: {
      en: "I helped staff work through less common cases involving provisional ballots and conditional voter registration.",
      pt: "Usar profundidade de SME em cédulas provisionais e CVR; ajudar a interpretar casos-limite para não travar vote centers.",
    },
  },
  {
    id: "e-10",
    offset: -10,
    date: "2026-10-24",
    phase: "vote",
    public: {
      en: "Nevada County’s 11-day vote centers open.",
      pt: "Abrem os vote centers de 11 dias (Voter’s Choice Act).",
    },
    aid: {
      en: "I helped triage questions and issues as vote center staff began using ViBE for in-person voting.",
      pt: "Triagem intensificada com vote centers no EMS ao vivo; limpar impedimentos SCRUM rápido.",
    },
  },
  {
    id: "e-7",
    offset: -7,
    date: "2026-10-27",
    phase: "vote",
    public: {
      en: "The county’s scheduled ballot mailing period ends.",
      pt: "Último dia para o envio oficial de cédulas VBM / reposição.",
    },
    aid: {
      en: "I supported replacement ballot requests and questions about when mail ballots could still be issued.",
      pt: "Apoiar cédulas de reposição e correio tardio; manter fluxos para não deixar eleitor para trás.",
    },
  },
  {
    id: "e-3",
    offset: -3,
    date: "2026-10-31",
    phase: "vote",
    public: {
      en: "Nevada County’s four-day vote centers open.",
      pt: "Abrem os vote centers de 4 dias.",
    },
    aid: {
      en: "I helped prioritize issues by severity and documented decisions before Election Day.",
      pt: "Postura de sala de guerra pré–Dia da Eleição: priorizar severidade, documentar decisões, manter AC afiados.",
    },
  },
  {
    id: "e-0",
    offset: 0,
    date: "2026-11-03",
    phase: "day",
    featured: true,
    public: {
      en: "Vote centers are open from 7 a.m. to 8 p.m. Results reporting begins at 8 p.m.",
      pt: "Dia da Eleição — vote centers 7h–20h; relatório semifinal começa às 20h.",
    },
    aid: {
      en: "I provided Election Day support to county staff and coordinated urgent software issues with engineering.",
      pt: "Suporte crítico no Dia da Eleição — ajuda de BSA em tempo real dentro da Provista Software Corp. para manter a operação do condado desimpedida (detalhes operacionais confidenciais).",
    },
  },
  {
    id: "e+2",
    offset: 2,
    date: "2026-11-05",
    phase: "canvass",
    public: {
      en: "Nevada County’s scheduled canvass period begins. This is when the county verifies and completes the official count.",
      pt: "Inicia o canvass oficial (até E+30 / 3 de dez): verificação provisional/CVR, cures de assinatura, tally manual de 1%.",
    },
    aid: {
      en: "I supported ViBE workflows for provisional ballots, same-day registration, and the canvass.",
      pt: "Suporte pós-dia em fluxos provisional/CVR e canvass; mesmos domínios de SME, ritmo mais calmo.",
    },
  },
  {
    id: "e+7",
    offset: 7,
    date: "2026-11-10",
    phase: "canvass",
    public: {
      en: "Last day for counties to receive mailed ballots postmarked on or before Election Day.",
      pt: "Último dia para receber cédulas VBM com carimbo até o Dia da Eleição.",
    },
    aid: {
      en: "I supported questions about processing ballots received after Election Day.",
      pt: "Suporte à entrada de correio tardio; manter regras alinhadas aos prazos do SOS.",
    },
  },
  {
    id: "certified",
    offset: 22,
    date: "2026-11-25",
    phase: "canvass",
    public: {
      en: "Nevada County certifies its election results.",
      pt: "Nevada County certifica resultados (notícia do condado). Prazo legal do canvass segue 3 de dez.",
    },
    aid: {
      en: "I was available for software closeout questions and used the cycle to identify requirements worth clarifying.",
      pt: "Suporte de encerramento conforme necessário; capturar lições para RTM/AC do próximo ciclo sem números confidenciais.",
    },
  },
  {
    id: "e+30",
    offset: 30,
    date: "2026-12-03",
    phase: "canvass",
    public: {
      en: "State deadline for county elections officials to certify their results.",
      pt: "Último dia legal para o condado concluir o canvass e certificar.",
    },
    aid: {
      en: "I carried lessons from the election into requirements for the next cycle.",
      pt: "Transformar retrospectiva do ciclo em requisitos mais limpos para o próximo calendário eleitoral.",
    },
  },
];

export function formatOffset(offset: number): string {
  if (offset === 0) return "E-0";
  if (offset > 0) return `E+${offset}`;
  return `E${offset}`;
}

export function formatDisplayDate(iso: string, locale: Locale): string {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const featuredIndex = timelineNodes.findIndex((n) => n.featured);
