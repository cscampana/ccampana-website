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
      en: "Notice-of-election / calendar lock-in window for jurisdictions (CA practice).",
      pt: "Janela de aviso de eleição / travamento do calendário para jurisdições (prática da CA).",
    },
    aid: {
      en: "Pre-cycle readiness: validate ViBE configuration against the published calendar; surface requirement gaps before filing opens.",
      pt: "Prontidão pré-ciclo: validar a configuração da ViBE contra o calendário publicado; expor lacunas de requisitos antes da abertura do filing.",
    },
  },
  {
    id: "e-113",
    offset: -113,
    date: "2026-07-13",
    phase: "ballot",
    public: {
      en: "Nevada County: Declaration of Candidacy & nomination filing opens (through E-88 / Aug 7).",
      pt: "Nevada County: abre o período de Declaration of Candidacy e nomination (até E-88 / 7 de ago).",
    },
    aid: {
      en: "Domain support on candidates / petitions paths; clarify acceptance criteria for filing edge cases with county + engineering.",
      pt: "Suporte de domínio em candidatos / petitions; esclarecer critérios de aceite para casos-limite com o condado e a engenharia.",
    },
  },
  {
    id: "e-88",
    offset: -88,
    date: "2026-08-07",
    phase: "ballot",
    public: {
      en: "Close of regular nomination / candidacy filing; SOQ and Form 700 deadlines (Nevada County handbook).",
      pt: "Fechamento do filing regular de nomination/candidatura; prazos de SOQ e Form 700 (handbook do condado).",
    },
    aid: {
      en: "Stabilize end-of-filing workflows; keep use cases aligned with what counties actually filed.",
      pt: "Estabilizar fluxos de fim de filing; manter casos de uso alinhados ao que os municípios realmente protocolaram.",
    },
  },
  {
    id: "e-87",
    offset: -87,
    date: "2026-08-08",
    phase: "ballot",
    public: {
      en: "Nomination extension window (if incumbent fails to file) through Aug 12.",
      pt: "Janela de extensão de nomination (se o incumbente não protocolar) até 12 de ago.",
    },
    aid: {
      en: "Standby for rare extension-path branches; keep AC accurate for uncommon flows.",
      pt: "Plantão para ramos raros de extensão; manter AC precisos para fluxos incomuns.",
    },
  },
  {
    id: "e-82",
    offset: -82,
    date: "2026-08-13",
    phase: "ballot",
    public: {
      en: "Random alphabet draw for ballot name order (CA SOS / county).",
      pt: "Sorteio do alfabeto para ordem dos nomes na cédula (SOS CA / condado).",
    },
    aid: {
      en: "Support ballot-order / candidate-display readiness as needed.",
      pt: "Apoiar prontidão de ordem na cédula / exibição de candidatos conforme necessário.",
    },
  },
  {
    id: "e-57",
    offset: -57,
    date: "2026-09-07",
    phase: "ballot",
    public: {
      en: "Write-in candidate filing period begins (through E-14 / Oct 20).",
      pt: "Início do período de write-in candidates (até E-14 / 20 de out).",
    },
    aid: {
      en: "Write-in path checks; keep SME notes current for ballot & candidate modules.",
      pt: "Checagens do fluxo write-in; manter notas de SME atualizadas para módulos de cédula e candidatos.",
    },
  },
  {
    id: "e-45",
    offset: -45,
    date: "2026-09-19",
    phase: "ballot",
    public: {
      en: "Military & overseas ballots must be transmitted (MOVE Act / CA SOS).",
      pt: "Cédulas militares e no exterior devem ser enviadas (MOVE Act / SOS CA).",
    },
    aid: {
      en: "Balloting-materials readiness; triage issues that would block overseas packet workflows.",
      pt: "Prontidão de materiais de votação; priorizar problemas que bloquearariam pacotes no exterior.",
    },
  },
  {
    id: "e-40",
    offset: -40,
    date: "2026-09-24",
    phase: "ballot",
    public: {
      en: "State & County Voter Information Guides mailing; 1st pre-election campaign statements.",
      pt: "Envio dos Voter Information Guides estadual e do condado; 1ª prestação pré-eleitoral.",
    },
    aid: {
      en: "Cross-check EMS readiness against guide/mail milestones; clear impediments for county staff.",
      pt: "Conferir prontidão do EMS com marcos de guia/correio; remover impedimentos para a equipe do condado.",
    },
  },
  {
    id: "e-29",
    offset: -29,
    date: "2026-10-05",
    phase: "vote",
    public: {
      en: "VBM ballots mail to all active voters; early voting / drop boxes; VBM processing may begin (no results until 8pm Election Day).",
      pt: "Envio de cédulas VBM a todos os eleitores ativos; early voting / drop boxes; processamento VBM pode começar (sem resultados até 20h no Dia da Eleição).",
    },
    aid: {
      en: "Ballot issuance & VBM processing support; stabilize requirements around signature/envelope flows without exposing internals.",
      pt: "Suporte a emissão de cédulas e processamento VBM; estabilizar requisitos de assinatura/envelope sem expor detalhes internos.",
    },
  },
  {
    id: "e-15",
    offset: -15,
    date: "2026-10-19",
    phase: "vote",
    public: {
      en: "State voter registration deadline for this election.",
      pt: "Prazo estadual de registro de eleitores para esta eleição.",
    },
    aid: {
      en: "Registration-cutoff readiness; prepare for surge into Conditional Voter Registration.",
      pt: "Prontidão para o corte de registro; preparar o pico de Conditional Voter Registration.",
    },
  },
  {
    id: "e-14",
    offset: -14,
    date: "2026-10-20",
    phase: "vote",
    public: {
      en: "Conditional Voter Registration period begins (register + vote provisionally through Election Day).",
      pt: "Inicia o período de Conditional Voter Registration (registrar + votar provisoriamente até o Dia da Eleição).",
    },
    aid: {
      en: "Lean on SME depth in provisional & CVR ballots; help interpret edge cases so vote centers stay unblocked.",
      pt: "Usar profundidade de SME em cédulas provisionais e CVR; ajudar a interpretar casos-limite para não travar vote centers.",
    },
  },
  {
    id: "e-10",
    offset: -10,
    date: "2026-10-24",
    phase: "vote",
    public: {
      en: "11-day vote centers open (Voter’s Choice Act).",
      pt: "Abrem os vote centers de 11 dias (Voter’s Choice Act).",
    },
    aid: {
      en: "Heightened triage as vote centers hit live EMS; clear SCRUM impediments fast.",
      pt: "Triagem intensificada com vote centers no EMS ao vivo; limpar impedimentos SCRUM rápido.",
    },
  },
  {
    id: "e-7",
    offset: -7,
    date: "2026-10-27",
    phase: "vote",
    public: {
      en: "Last day for officials to mail VBM / replacement ballots.",
      pt: "Último dia para o envio oficial de cédulas VBM / reposição.",
    },
    aid: {
      en: "Support replacement-ballot and late-mail paths; keep “no voter left behind” workflows sharp.",
      pt: "Apoiar cédulas de reposição e correio tardio; manter fluxos para não deixar eleitor para trás.",
    },
  },
  {
    id: "e-3",
    offset: -3,
    date: "2026-10-31",
    phase: "vote",
    public: {
      en: "4-day vote centers open.",
      pt: "Abrem os vote centers de 4 dias.",
    },
    aid: {
      en: "Pre–Election Day war-room posture: prioritize severity, document decisions, keep AC crisp.",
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
      en: "Election Day — vote centers 7am–8pm; semifinal reporting begins at 8pm.",
      pt: "Dia da Eleição — vote centers 7h–20h; relatório semifinal começa às 20h.",
    },
    aid: {
      en: "Critical Election Day support — real-time BSA aid within Provista Software Corp. so county operations stay unblocked (operational details confidential).",
      pt: "Suporte crítico no Dia da Eleição — ajuda de BSA em tempo real dentro da Provista Software Corp. para manter a operação do condado desimpedida (detalhes operacionais confidenciais).",
    },
  },
  {
    id: "e+2",
    offset: 2,
    date: "2026-11-05",
    phase: "canvass",
    public: {
      en: "Official canvass period begins (through E+30 / Dec 3): provisional/CVR verification, signature cures, 1% manual tally.",
      pt: "Inicia o canvass oficial (até E+30 / 3 de dez): verificação provisional/CVR, cures de assinatura, tally manual de 1%.",
    },
    aid: {
      en: "Post-day support on provisional/CVR and canvass-related workflows; same SME domains, calmer tempo.",
      pt: "Suporte pós-dia em fluxos provisional/CVR e canvass; mesmos domínios de SME, ritmo mais calmo.",
    },
  },
  {
    id: "e+7",
    offset: 7,
    date: "2026-11-10",
    phase: "canvass",
    public: {
      en: "Last day to receive VBM ballots postmarked by Election Day.",
      pt: "Último dia para receber cédulas VBM com carimbo até o Dia da Eleição.",
    },
    aid: {
      en: "Late-mail intake support; keep process rules consistent with SOS deadlines.",
      pt: "Suporte à entrada de correio tardio; manter regras alinhadas aos prazos do SOS.",
    },
  },
  {
    id: "certified",
    offset: 22,
    date: "2026-11-25",
    phase: "canvass",
    public: {
      en: "Nevada County certifies results (county newsflash). Statutory canvass deadline remains Dec 3.",
      pt: "Nevada County certifica resultados (notícia do condado). Prazo legal do canvass segue 3 de dez.",
    },
    aid: {
      en: "Close-out support as needed; capture lessons for the next cycle’s RTM/AC without confidential numbers.",
      pt: "Suporte de encerramento conforme necessário; capturar lições para RTM/AC do próximo ciclo sem números confidenciais.",
    },
  },
  {
    id: "e+30",
    offset: 30,
    date: "2026-12-03",
    phase: "canvass",
    public: {
      en: "Statutory last day for county elections officials to complete the canvass and certify.",
      pt: "Último dia legal para o condado concluir o canvass e certificar.",
    },
    aid: {
      en: "Cycle retrospectives into cleaner requirements for the next election calendar.",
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
