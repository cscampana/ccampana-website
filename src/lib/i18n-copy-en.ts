import { sources } from "./sources";

export const en = {
  meta: {
    home: {
      title: "Caike Campana | Business Systems Analyst",
      description:
        "Business Systems Analyst based in Las Vegas, NV, USA. At Provista, I write requirements and support testing for ViBE election software.",
    },
    caseStudy: {
      title: "Nevada and Humboldt Counties · 2026 General Election | Caike Campana",
      description:
        "How I supported Nevada and Humboldt Counties, California, as a ViBE point of contact through the November 3, 2026 General Election.",
    },
    resume: {
      title: "Caike Campana | Business Systems Analyst Résumé",
      description:
        "Résumé for Caike Campana, a Business Systems Analyst with experience in software requirements, user acceptance testing, and election operations.",
    },
  },
  nav: {
    brand: "Caike Campana",
    story: "My story",
    caseStudy: "Case study",
    resume: "Résumé",
    contact: "Contact",
    skip: "Skip to content",
  },
  footer: {
    rights: "Caike Campana",
    domain: "ccampana.dev",
  },
  hero: {
    eyebrow: "Business Systems Analyst",
    headline: "Hi, I’m Caike Campana.",
    location: "Based in Las Vegas, NV, USA",
    lead: "I turn policy and day-to-day workflows into software requirements that engineers can build and testers can verify.",
    support:
      "At Provista, I helped prepare ViBE election software for California certification. I now work in parallel with election staff in Nevada and Humboldt Counties to clarify what the system should do, test changes, and coordinate urgent issues with engineering.",
    primaryCta: "Read the election case study",
    secondaryCta: "View my résumé",
    portraitAlt: "Caike Campana smiling, with a city skyline behind him",
    portraitChip: "English and Portuguese",
    viewTimeline: "Explore the election timeline",
    proof: [
      {
        value: "Since June 2022",
        label: "Business Systems Analyst at Provista",
      },
      {
        value: "October 2024",
        label: "Helped ViBE earn California certification",
      },
      {
        value: "54,485",
        label: "Ballots cast in Nevada County, California’s November 2026 election, per ",
        linkText: "county results",
        href: sources.countyCertification,
      },
    ],
  },
  selectedWork: {
    title: "Selected work",
    items: [
      {
        tag: "Election operations · 2026",
        title: "Supporting Nevada and Humboldt Counties’ General Election",
        summary:
          "I was a point of contact for both counties on Election Day and worked with engineering on urgent software issues while vote centers were open.",
        href: "/en/work/nevada-county-2026/",
      },
      {
        tag: "Requirements and testing · 2024",
        title: "Supporting ViBE’s California certification",
        summary:
          "I helped link requirements to test cases and supported user acceptance testing with Nevada County and the state.",
        href: "/en/#vibe-certification",
      },
    ],
    sampleLink: "See an example of my requirements work",
    sampleHref: "/en/work/nevada-county-2026/#requirements-sample",
  },
  fit: {
    title: "How I can help",
    items: [
      {
        title: "Election workflows",
        body: "I work with county staff on voter registration, petitions, candidate filing, ballot issuance, and vote center operations.",
      },
      {
        title: "Requirements and testing",
        body: "I write acceptance criteria, link requirements to test cases, and work with users during acceptance testing. I used that approach on ViBE’s California certification.",
      },
      {
        title: "Working with users",
        body: "When someone reports an issue, I ask them to walk me through what they were doing. That gives engineering a concrete example to investigate and gives QA a scenario to test.",
      },
      {
        title: "Data analysis",
        body: "I use SQL to investigate data discrepancies and check whether a fix produced the expected results. I studied mathematics and computer science at UC San Diego.",
      },
      {
        title: "Delivery and issue triage",
        body: "I coordinated a Scrum team during ViBE’s California certification work with Nevada County. During election cycles, I work with engineering to prioritize urgent issues and keep county staff updated.",
      },
      {
        title: "English and Portuguese",
        body: "My first tech job was on a bilingual service desk. I still draw on that experience when I explain a technical issue to a client or write up what engineering needs to fix.",
      },
    ],
    skillsLabel: "Skills and tools",
    skills: [
      "Requirements traceability",
      "Acceptance criteria",
      "Use cases",
      "User acceptance testing (UAT)",
      "State certification support",
      "Scrum",
      "SQL",
      "Azure DevOps",
      "Python",
      "Tableau",
      "Prompt engineering",
      "Claude",
      "Everything Claude Code (ECC) agent framework",
      "Election operations",
      "IT service management",
      "ITIL v3 (2011)",
      "English and Portuguese",
    ],
  },
  journey: {
    title: "From São Paulo to election software",
    items: [
      {
        when: "São Paulo",
        title: "My first Java course",
        body: "After high school, a Java course got me back into computers and made me curious about working in tech.",
      },
      {
        when: "2014",
        title: "IBM service desk",
        body: "I supported users in English and Portuguese and built an internal tool to help colleagues find employee information.",
      },
      {
        when: "2015",
        title: "Hewlett Packard Enterprise",
        body: "I supported Itaú BBA, shipped a Java tool for temporary-password requests, and earned my ITIL certification.",
      },
      {
        when: "San Diego",
        title: "Finding a path to college",
        body: "An English-language exchange program brought me to San Diego. I learned I could start at a community college and transfer to a university.",
      },
      {
        when: "2017–2020",
        title: "San Diego Mesa College",
        body: "I earned an associate degree in applied mathematics, graduated with High Honors, and made the Dean’s List.",
      },
      {
        when: "2020–2022",
        title: "UC San Diego",
        body: "I earned a bachelor’s degree in mathematics and computer science, joined the Latinx Leadership Program, and worked on startup projects.",
      },
      {
        when: "2022–present",
        title: "Provista · Nevada and Humboldt Counties",
        body: "I joined Provista as a Business Systems Analyst in June 2022, supported the requirements and testing work behind ViBE’s October 2024 California certification, and now work with election staff and vote centers in Nevada and Humboldt Counties on requirements, testing, and urgent-issue coordination.",
      },
    ],
  },
  chapters: {
    brazil: "Brazil",
    ucsd: "San Diego",
    provista: "Provista",
    nevada: "Nevada County",
    about: "About",
    contact: "Contact",
  },
  brazil: {
    title: "Getting started in tech in São Paulo",
    paragraphs: [
      "I grew up in São Paulo. After high school, a Java course reminded me how much I liked working with computers. My first tech job was at IBM’s service desk, where I helped users in English and Portuguese. Answering the same questions more than once gave me ideas for small tools that could save the next person a call.",
      "At Hewlett Packard Enterprise, I supported Itaú BBA and put a Java tool into production to make temporary-password requests easier to handle. My manager also sent me to ITIL training. I still use what I learned there when I investigate why a support issue keeps coming back.",
    ],
    cards: [
      {
        title: "IBM · Service Desk Analyst · 2014–2015",
        body: "Supported multiple client accounts in English and Portuguese and built an internal employee lookup tool.",
      },
      {
        title: "Hewlett Packard Enterprise · Service Desk Analyst · 2015",
        body: "Provided technical support for Itaú BBA and shipped a Java tool that shortened downtime tied to temporary passwords.",
      },
    ],
  },
  ucsd: {
    title: "Studying math and computer science in San Diego",
    paragraphs: [
      "I came to San Diego on an English-language exchange program with EF. While I was there, I learned how community college transfers worked and put together a plan to study in the U.S.",
      "I studied applied mathematics at San Diego Mesa College and transferred to UC San Diego, where I earned my bachelor’s degree in mathematics and computer science. Studying in my second language taught me to listen carefully and write more plainly. Both habits come in handy when I’m working through a requirement with a county user.",
      "Outside class, I interned at Startup San Diego and led a team during a RunBuggy innovation sprint at The Basement, UC San Diego’s startup program.",
    ],
    cards: [
      {
        title: "San Diego Mesa College · A.A. in Applied Mathematics · 2017–2020",
        body: "Graduated with High Honors and made the Dean’s List.",
      },
      {
        title: "UC San Diego · B.S. in Mathematics and Computer Science · 2020–2022",
        body: "Participated in the Latinx Leadership Program.",
      },
      {
        title: "RunBuggy · Innovation Sprint at UC San Diego · 2022",
        body: "Led a team exploring how machine learning could improve fuel efficiency and reduce emissions in vehicle transport.",
      },
      {
        title: "Startup San Diego · Programs Intern · 2021–2022",
        body: "Interviewed entrepreneurs, reviewed event data, and used both to write a program playbook that I presented to the board.",
      },
    ],
    caption: "Geisel Library · UC San Diego, Class of 2022",
  },
  provista: {
    title: "From state certification to county support at Provista",
    paragraphs: [
      "I joined Provista in June 2022 as a Business Systems Analyst on ViBE, its election management platform. I work with county users and engineers to turn election rules and day-to-day workflows into requirements, acceptance criteria, and tests.",
      "I supported ViBE’s California certification through requirements and user acceptance testing. Today I’m a point of contact for election officials and vote center staff in Nevada and Humboldt Counties, California.",
    ],
    cards: [
      {
        title: "County support and issue triage",
        body: "I walk through workflows with county staff, document what went wrong, and coordinate with engineering when an issue needs a fix. In 2025 and 2026, I was the elections point of contact for critical issues.",
      },
      {
        title: "User acceptance testing",
        body: "I helped translate certification requirements into acceptance criteria that could be tested with Nevada County and the California Secretary of State.",
      },
      {
        title: "Requirements and test coverage",
        body: "I worked with a traceability matrix covering more than 1,000 requirements and wrote use cases and acceptance criteria that engineering and QA could work from.",
      },
      {
        title: "Petitions, candidate filing, and ballots",
        body: "I help define and test how ViBE handles petitions, candidate filing, mail ballots, provisional ballots, and same-day registration.",
      },
      {
        title: "AI-assisted delivery with Claude and ECC",
        body: "Led the team’s transition to the Everything Claude Code (ECC) agent framework, moving ViBE’s SDLC from manual documentation to AI-assisted delivery and noticeably speeding up development turnaround. I build and refine Intent.md and Spec.md files with Claude to automate acceptance criteria, test requirements, and testing, reviewing each round against business and county requirements.",
      },
    ],
    certification: {
      title: "ViBE’s California certification",
      intro:
        "ViBE connects with VoteCal, California’s statewide voter registration system. The Secretary of State certified ViBE for that use in October 2024. Nevada County sponsored the application and took part in user acceptance testing.",
      cards: [
        {
          title: "What California required",
          body: "California requires certification for the parts of a county election management system that connect to VoteCal.",
        },
        {
          title: "What had to be tested",
          body: "Testing had to cover how ViBE exchanged data with VoteCal and how county staff used the system. Nevada County and state staff participated in user acceptance testing.",
        },
        {
          title: "My role",
          body: "I coordinated the Scrum team during certification work with Nevada County, helped link requirements to test cases, and supported user acceptance testing with county and state staff.",
        },
        {
          title: "Certification on October 17, 2024",
          body: "The California Secretary of State certified ViBE for use by California counties with VoteCal and announced the approval in its October 31 advisory.",
        },
        {
          title: "How I write requirements",
          body: "I describe what the system should do in a way a county user can confirm, an engineer can build, and a tester can verify.",
        },
      ],
      sourcesLabel: "Public records",
      sources: [
        {
          label: "California Secretary of State certification memo (PDF)",
          href: sources.sosMemo,
        },
        {
          label: "October 2024 advisories to county elections officials",
          href: sources.sosAdvisoriesOct2024,
        },
        {
          label: "California election management system certification rule",
          href: sources.certificationRule,
        },
        {
          label: "Nevada County contract approval",
          href: sources.nevadaContract,
        },
        {
          label: "Certified voting technologies used by counties",
          href: sources.votingTechIndex,
        },
        {
          label: "California county voting technology list · Nov 2026 (PDF)",
          href: sources.votingTechList,
        },
        {
          label: "Provista ViBE product page",
          href: sources.provistaVibe,
        },
      ],
    },
    counties: {
      title: "Counties I support",
      items: [
        {
          name: "Nevada County, California",
          note: "The Board of Supervisors approved ViBE in February 2025. Nevada’s first election on ViBE was the November 4, 2025 special election. I supported county staff through that cycle, the June 2026 primary, and the November 2026 general election.",
          linkLabel: "Nevada County contract approval",
          href: sources.nevadaContract,
        },
        {
          name: "Humboldt County, California",
          note: "The Board of Supervisors approved ViBE in March 2026. I supported county election officials and vote center staff in parallel with Nevada County for the November 2026 general election, when the state listed Humboldt on ProVista.",
          linkLabel: "Humboldt County contract approval",
          href: sources.humboldtContract,
        },
        {
          name: "Merced County, California",
          note: "I also support the county’s implementation of ViBE.",
          linkLabel: "",
          href: "",
        },
      ],
      photoCaption: "Miami · 2021",
    },
  },
  nevada: {
    title: "Supporting Nevada and Humboldt Counties’ 2026 General Election",
    paragraphs: [
      "On November 3, 2026, I supported Nevada and Humboldt Counties, California, as a Provista point of contact for ViBE. In the months before Election Day, I checked software setup against published calendars and worked through requirements with election staff and engineers. When the vote centers were open, I helped triage issues and coordinate the technical response for both counties.",
      "The Nevada County timeline below shows that county’s election milestones and the software work they called for. The parallel county timeline above places Humboldt’s General Election start beside Nevada’s longer ViBE run.",
    ],
    role: "Business Systems Analyst · Provista Software Corporation · ViBE",
    cta: "Read the full case study",
  },
  results: {
    title: "Certified results",
    body: "Nevada County certified its results on November 25, 2026. The county reported 54,485 ballots cast and 71% turnout among 76,687 registered voters. The total included 48,725 vote-by-mail ballots, 5,333 in-person ballots, and 427 conditional or provisional ballots.",
    linkLabel: "Nevada County certification announcement",
    href: sources.countyCertification,
    humboldtBody:
      "Humboldt County’s official cumulative results for the same November 3, 2026 General Election report 54,808 ballots cast and 63.34% turnout among 86,533 registered voters. The Board accepted the certified canvass in December 2026.",
    humboldtLinkLabel: "Humboldt final cumulative results (PDF)",
    humboldtHref: sources.humboldtFinalCumulative,
    priorLead:
      "In Nevada County’s prior two elections on ViBE, the county reported ",
    priorFirst: "51,723 ballots in the November 2025 special election",
    priorFirstHref: sources.special2025,
    priorJoin: " and ",
    priorSecond: "43,469 in the June 2026 primary",
    priorSecondHref: sources.primary2026,
    priorEnd: ".",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I grew up in São Paulo, Brazil, and now live in Las Vegas, Nevada. I started out on a bilingual service desk, and I still like the part of the job where someone shows me what happens on their screen. It’s usually the fastest way to understand what needs to change.",
      "Studying in the U.S. took a fair amount of figuring things out as I went. One thing I’d like to do is help other Brazilians find their own way to study abroad. I’m looking for teams where I can keep turning messy operational work into requirements and tests that hold up when the deadline is fixed.",
    ],
    principlesTitle: "How I work",
    principles: [
      {
        lead: "See the workflow firsthand.",
        body: "I ask users to show me where they get stuck and what they were trying to do.",
      },
      {
        lead: "Make the expected behavior testable.",
        body: "I write acceptance criteria that give engineering and QA a concrete way to check the change.",
      },
      {
        lead: "Use the language people use at work.",
        body: "I keep county terminology where it carries meaning and explain technical details in plain English or Portuguese.",
      },
      {
        lead: "Plan from the deadline.",
        body: "I work backward from release dates and statutory deadlines to decide what needs an early test and which issues need a response first.",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    body: "I’d like to hear about Business Systems Analyst and Product Owner roles, especially on teams building software for complex operations. If you’re hiring, send me a note about the role and what your team is working on. I’m happy to talk in English or Portuguese.",
    email: "Email me",
    linkedin: "Connect on LinkedIn",
    resume: "View my résumé",
    photoCaption: "Las Vegas · 2025",
  },
  parallelCounties: {
    title: "Two counties, one stretch of calendar",
    intro:
      "Nevada County had already run ViBE through two statewide elections before November 2026. Humboldt County’s Board approved ViBE in March 2026 and first appeared on ProVista for the November 3 General Election. I was a point of contact for vote centers and election officials in both counties during that cycle.",
    nevada: {
      name: "Nevada County",
      summary:
        "On ViBE since the November 4, 2025 special election. Three statewide elections in twelve months.",
      milestones: [
        {
          date: "Feb 25, 2025",
          title: "Board approved ViBE",
          body: "Nevada County’s Board of Supervisors approved the Provista ViBE contract, replacing a legacy election management system.",
          linkLabel: "Nevada County contract approval",
          href: sources.nevadaContract,
        },
        {
          date: "Nov 4, 2025",
          title: "First election on ViBE",
          stat: "51,723 ballots",
          body: "Statewide special election. The county certified 51,723 ballots cast (66.32% of 77,986 registered). The state listed Provista ViBE as Nevada’s electronic pollbook for that election.",
          linkLabel: "County certification announcement",
          href: sources.special2025,
        },
        {
          date: "Jun 2, 2026",
          title: "Statewide primary on ViBE",
          stat: "43,469 ballots",
          body: "Nevada County reported 43,469 ballots cast in the June 2026 primary and certified results on June 25.",
          linkLabel: "County primary results",
          href: sources.primary2026,
        },
        {
          date: "Nov 3, 2026",
          title: "General Election",
          stat: "54,485 ballots",
          body: "Nevada County certified 54,485 ballots cast and 71% turnout among 76,687 registered voters on November 25, ahead of the December 3 deadline. I supported county staff in parallel with Humboldt County.",
          linkLabel: "County certification announcement",
          href: sources.countyCertification,
        },
      ],
    },
    humboldt: {
      name: "Humboldt County",
      summary:
        "Board approved ViBE in March 2026. Humboldt’s first publicly listed ProVista election was the November 3, 2026 General Election.",
      milestones: [
        {
          date: "Mar 24, 2026",
          title: "Board approved ViBE",
          body: "Humboldt County’s Board of Supervisors approved the Provista ViBE agreement, beginning the move from DFM and Associates. This is preparation, not a go-live claim.",
          linkLabel: "Humboldt County contract approval",
          href: sources.humboldtContract,
        },
        {
          date: "Nov 3, 2026",
          title: "General Election on ProVista",
          stat: "54,808 ballots",
          body: "For the November 3, 2026 general election, the state listed Humboldt County’s election management system as ProVista. Official cumulative results report 54,808 ballots cast (63.34% of 86,533 registered). I was a point of contact for vote centers and election officials alongside Nevada County.",
          linkLabel: "Final cumulative results (PDF)",
          href: sources.humboldtFinalCumulative,
        },
      ],
    },
    sourcesLabel: "Public sources",
    sources: [
      { label: "Nevada County contract approval", href: sources.nevadaContract },
      { label: "Humboldt County contract approval", href: sources.humboldtContract },
      { label: "Voting technologies list · Nov 4, 2025 special (PDF)", href: sources.votingTechList2025 },
      { label: "Voting technologies list · Jun 2, 2026 primary (PDF)", href: sources.votingTechListPrimary2026 },
      { label: "Voting technologies list · Nov 3, 2026 general (PDF)", href: sources.votingTechList },
      { label: "Humboldt Nov 2026 general election page", href: sources.humboldtGeneral2026 },
      { label: "Humboldt final cumulative results (PDF)", href: sources.humboldtFinalCumulative },
      { label: "Humboldt certificate of results (PDF)", href: sources.humboldtCertificateOfResults },
      { label: "Humboldt Nov 2026 general certification agenda", href: sources.humboldtGeneralCert },
      { label: "Provista ViBE product page", href: sources.provistaVibe },
    ],
  },
  timeline: {
    heading: "2026 election timeline",
    phases: {
      ballot: "Candidates and ballots",
      vote: "Voting",
      day: "Election Day",
      canvass: "Canvass",
    },
    scrubberHint:
      "Choose a phase, drag the timeline slider, or press Play. With the timeline focused, use the arrow keys to move, Home or End to jump, and Space to play or pause.",
    sliderLabel: "Election timeline position",
    phasesLabel: "Timeline phases",
    prevLabel: "Previous milestone",
    nextLabel: "Next milestone",
    play: "Play",
    pause: "Pause",
    publicLabel: "Election milestone",
    aidLabel: "My role",
    textToggle: "Read the full timeline as text",
  },
  caseStudy: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "Supporting Nevada and Humboldt Counties’ 2026 General Election",
    role: "Business Systems Analyst · Provista Software Corporation · ViBE",
    note: "This case study uses public election milestones and describes my work at a high level. Client operations are confidential.",
    lead: "I helped Nevada and Humboldt Counties, California, prepare for the November 3, 2026 General Election and was a point of contact for both counties’ election staff on Election Day.",
    glanceTitle: "Project at a glance",
    glance: [
      {
        term: "Project",
        detail: "November 3, 2026 General Election — Nevada and Humboldt Counties, California",
      },
      {
        term: "My role",
        detail: "Business Systems Analyst at Provista and a point of contact for ViBE in both counties",
      },
      {
        term: "Who I worked with",
        detail: "Election officials and vote center staff in Nevada and Humboldt Counties, plus Provista engineers",
      },
      {
        term: "Main constraint",
        detail: "A fixed election date with filing, registration, and voting deadlines leading up to it",
      },
      {
        term: "My work",
        detail: "Reviewed ViBE setup against public calendars, flagged requirement gaps, and coordinated urgent software issues for both counties",
      },
      {
        term: "County outcomes",
        detail: "Nevada County certified 54,485 ballots; Humboldt County’s official count reports 54,808 ballots cast",
      },
    ],
    sampleLink: "View the requirements sample",
    timelineLink: "Jump to the election timeline",
    beatsTitle: "How I supported the election",
    beats: [
      {
        title: "Two counties on the same Election Day",
        body: "Nevada County was already on its third statewide ViBE election in twelve months. Humboldt County’s Board had approved ViBE in March 2026, and the November General Election was its first publicly listed ProVista cycle. I was a point of contact for vote centers and election officials in both counties.",
      },
      {
        title: "What staff needed from the software",
        body: "As Election Day approached, staff were issuing ballots, processing mail returns, and helping voters register and vote in person. A problem with any of those workflows could interrupt work at a vote center or in the elections office.",
      },
      {
        title: "My role before and during Election Day",
        body: "Before filing opened, I reviewed ViBE’s setup against published calendars and flagged gaps in the requirements. During voting, I took questions from county officials and vote center staff in Nevada and Humboldt Counties, clarified what the software should do, and coordinated urgent issues with engineering.",
      },
      {
        title: "Nevada County certified its results on November 25",
        body: "Nevada County reported 54,485 ballots cast and certified its results ahead of the December 3 county certification deadline. Humboldt County’s official cumulative results report 54,808 ballots cast for the same statewide election.",
      },
      {
        title: "How I decide what to check first",
        body: "I start with the next statutory deadline and the task staff need to complete by then. Before candidate filing opened, that meant checking ViBE’s setup against the calendar and flagging gaps. Questions from county staff during the election help me decide which scenarios to test earlier next time.",
      },
    ],
    sample: {
      title: "Example requirement and acceptance criteria",
      intro: "This fictional example shows how I turn a support issue into a requirement and test cases.",
      scenarioLabel: "Scenario",
      scenario:
        "A staff member submits an intake form. When the save takes longer than expected, they click Submit again because they can’t tell whether the first click worked.",
      requirementLabel: "Requirement",
      requirement:
        "Show that the form is saving and record a single submission for that attempt, even if the user clicks Submit several times or retries after a delay.",
      criteriaLabel: "Acceptance criteria",
      criteria: [
        {
          scenario: "Save in progress",
          expected:
            "Show “Saving…” and prevent additional submissions from the same form. Announce the status to assistive technology.",
        },
        {
          scenario: "Save confirmed",
          expected:
            "Show a confirmation with the submission reference. Repeated clicks create a single record.",
        },
        {
          scenario: "Save fails before anything is recorded",
          expected:
            "Keep the entered values, show the failure, and let the user retry.",
        },
        {
          scenario: "The result is uncertain after a timeout",
          expected:
            "A retry checks the original attempt. If it already saved, show that confirmation. If it failed, the user can complete the submission without creating a duplicate.",
        },
      ],
      whyLabel: "Why I’d test it this way",
      why: "I’d test both a confirmed failure and a timeout. Both can look the same to the person clicking Submit. After a timeout, the system has to check whether the original attempt saved before it lets the person try again.",
    },
    sourcesLabel: "Sources",
    sources: [
      { label: "Nevada County candidate handbook (PDF)", href: sources.candidateHandbook },
      { label: "California general election calendar", href: sources.generalElectionCalendar },
      { label: "Voting technologies list · Nov 3, 2026 general (PDF)", href: sources.votingTechList },
      { label: "Humboldt County contract approval", href: sources.humboldtContract },
      { label: "Humboldt final cumulative results (PDF)", href: sources.humboldtFinalCumulative },
      { label: "Humboldt Nov 2026 general certification agenda", href: sources.humboldtGeneralCert },
      { label: "Provista ViBE product page", href: sources.provistaVibe },
    ],
    resumeLink: "View my résumé",
  },
  resume: {
    back: "Back to portfolio",
    print: "Print or save as PDF",
    note: "Choose “Save as PDF” in your browser’s print dialog to download the résumé.",
    name: "Caike Campana",
    role: "Business Systems Analyst",
    location: "Las Vegas, NV, USA",
    languages: "English and Portuguese",
    summaryTitle: "Summary",
    summary:
      "Business Systems Analyst at Provista with experience in software requirements, user acceptance testing, and production support for California county elections. Supported ViBE’s California certification and works in parallel with election officials in Nevada and Humboldt Counties and with engineers to define workflows, test changes, and resolve issues under fixed deadlines.",
    experienceTitle: "Experience",
    experience: [
      {
        period: "June 2022–Present",
        role: "Business Systems Analyst",
        org: "Provista Software Corporation",
        bullets: [
          "Coordinated a Scrum team during ViBE’s October 2024 California certification effort and supported user acceptance testing with Nevada County and the California Secretary of State.",
          "Worked with a traceability matrix covering more than 1,000 requirements. Linked requirements to test cases and wrote acceptance criteria and use cases for engineering and QA.",
          "Serve as a point of contact for vote center staff and election officials in Nevada and Humboldt Counties. Coordinated urgent software issues with engineering during both counties’ November 2026 General Election.",
          "Define and test workflows for petitions, candidate filing, and ballots, including provisional ballots and conditional voter registration.",
          "Support Merced County’s implementation of ViBE.",
          "Led the team’s transition to the Everything Claude Code (ECC) agent framework, moving ViBE’s SDLC from manual documentation to AI-assisted delivery and noticeably speeding up development turnaround.",
          "Build and refine Intent.md and Spec.md files with Claude to automate acceptance criteria, test requirements, and testing, reviewing each round against business and county requirements.",
        ],
        tags: [
          "Requirements traceability",
          "User acceptance testing",
          "Scrum",
          "Azure DevOps",
          "SQL",
          "Claude",
          "ECC agent framework",
        ],
      },
      {
        period: "2021–2022",
        role: "Programs Intern",
        org: "Startup San Diego",
        bullets: [
          "Interviewed entrepreneurs, analyzed event data, and presented a program playbook based on the findings to the board.",
        ],
        tags: ["Program operations", "Data analysis", "Asana"],
      },
      {
        period: "2022",
        role: "Innovation Sprint Participant",
        org: "RunBuggy at UC San Diego’s The Basement",
        bullets: [
          "Led a team exploring how machine learning could improve fuel efficiency and reduce emissions in vehicle transport.",
        ],
        tags: ["Python", "Tableau", "Machine learning"],
      },
      {
        period: "2015",
        role: "Service Desk Analyst",
        org: "Hewlett Packard Enterprise",
        bullets: [
          "Provided technical support for Itaú BBA and shipped a Java tool that shortened downtime tied to temporary passwords.",
        ],
        tags: ["Java", "Technical support"],
      },
      {
        period: "2014–2015",
        role: "Service Desk Analyst",
        org: "IBM",
        bullets: [
          "Supported multiple client accounts in English and Portuguese and built an internal employee lookup tool.",
        ],
        tags: ["Java", "Bilingual support"],
      },
    ],
    educationTitle: "Education and certification",
    education: [
      {
        period: "2020–2022",
        school: "UC San Diego",
        detail: "B.S. in Mathematics and Computer Science · Latinx Leadership Program",
      },
      {
        period: "2017–2020",
        school: "San Diego Mesa College",
        detail: "A.A. in Applied Mathematics · High Honors · Dean’s List",
      },
      {
        period: "2011 edition",
        school: "ITIL",
        detail: "ITIL v3 (2011) certification",
      },
    ],
    selectedWorkTitle: "Selected work",
    selectedWorkHeading: "Nevada and Humboldt Counties · 2026 General Election",
    selectedWorkHref: "/en/work/nevada-county-2026/",
    selectedWorkBody:
      "A case study and interactive timeline showing how I supported both counties as a ViBE point of contact through the 2026 General Election.",
    sampleLink: "View the requirements sample",
    sampleHref: "/en/work/nevada-county-2026/#requirements-sample",
  },
};

export type EnCopy = typeof en;
