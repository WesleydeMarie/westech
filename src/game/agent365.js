// "Agent Ops" (beta): het AI-spel over Agent 365. Zelfde engine en opdrachttypes als Tenant Admin
// (zie de uitleg bovenaan content.js), met een eigen portal, eigen levels en eigen voortgang.
// Feiten volgen de Microsoft Learn-documentatie van december 2026. Preview-onderdelen staan als
// preview in de tekst. Fictief bedrijf, eigen vereenvoudigde portal: geen kopie van Microsoft-schermen.
const T = (nl, en) => ({ nl, en });

export const UI = {
  nl: {
    title: 'Agent Ops',
    subtitle: 'Het AI-spel over Agent 365',
    icon: '🧩',
    beta: true,
    intro: 'Nordwind BV heeft Microsoft Agent 365 aangezet. In de registry staan agents uit Copilot Studio, van partners en van laptops waar niemand van wist. Jij bent de beheerder die er orde in brengt: eerst zien, dan ingrijpen, dan afdwingen. Houd beveiliging, gebruikers en compliance in balans.',
    start: 'Start',
    locked: 'Op slot: haal eerst het vorige level',
    meters: { sec: 'Beveiliging', usr: 'Gebruikers', cmp: 'Compliance' },
    from: 'Van',
    submit: 'Controleer',
    next: 'Volgende',
    finish: 'Bekijk resultaat',
    correct: 'Goed!',
    wrong: 'Niet helemaal',
    partly: 'Bijna',
    readMore: 'Lees meer op de blog',
    tapOrder: 'Tik de stappen aan in de juiste volgorde',
    reset: 'Opnieuw',
    pickAll: 'Kies alle onderdelen die passen',
    task: 'Opdracht',
    of: 'van',
    score: 'Score',
    passed: 'Level gehaald!',
    failed: 'Nog niet gehaald',
    needed: 'Nodig om door te gaan: 70% goed',
    badge: 'Je badge',
    again: 'Speel opnieuw',
    levels: 'Naar de levels',
    nextLevel: 'Volgend level',
    share: 'Deel op LinkedIn',
    shareText: (b) => `Ik heb het level "${b}" gehaald in Agent Ops, het AI-spel over Agent 365 van Techwes.`,
    minutes: '± 5 minuten',
    briefing: 'Briefing',
    startLevel: 'Start het level',
    hint: 'Tip',
    releaseOn: 'Beschikbaar vanaf',
    blogs: 'Lees verder op de blog',
    weekly: 'Beta: Agent 365 ontwikkelt snel. Onderdelen die op het moment van schrijven preview zijn, staan zo in het spel.',
    previewNote: 'Preview: alle levels zijn hier speelbaar.',
    disclaimer: 'Fictief bedrijf en een eigen, vereenvoudigde portal. Controleer altijd de actuele Microsoft-documentatie voordat je iets in productie zet.',
    lang: 'English',
  },
  en: {
    title: 'Agent Ops',
    subtitle: 'The AI game about Agent 365',
    icon: '🧩',
    beta: true,
    intro: 'Nordwind BV has turned on Microsoft Agent 365. The registry shows agents from Copilot Studio, from partners and from laptops nobody knew about. You are the administrator who brings order: see first, then intervene, then enforce. Keep security, users and compliance in balance.',
    start: 'Start',
    locked: 'Locked: pass the previous level first',
    meters: { sec: 'Security', usr: 'Users', cmp: 'Compliance' },
    from: 'From',
    submit: 'Check',
    next: 'Next',
    finish: 'See result',
    correct: 'Correct!',
    wrong: 'Not quite',
    partly: 'Almost',
    readMore: 'Read more on the blog (Dutch)',
    tapOrder: 'Tap the steps in the right order',
    reset: 'Reset',
    pickAll: 'Pick every item that fits',
    task: 'Task',
    of: 'of',
    score: 'Score',
    passed: 'Level passed!',
    failed: 'Not passed yet',
    needed: 'To continue: 70% correct',
    badge: 'Your badge',
    again: 'Play again',
    levels: 'Back to levels',
    nextLevel: 'Next level',
    share: 'Share on LinkedIn',
    shareText: (b) => `I passed "${b}" in Agent Ops, the AI game about Agent 365 by Techwes.`,
    minutes: '± 5 minutes',
    briefing: 'Briefing',
    startLevel: 'Start the level',
    hint: 'Hint',
    releaseOn: 'Available from',
    blogs: 'Read more on the blog (Dutch)',
    weekly: 'Beta: Agent 365 is moving fast. Parts that are in preview at the time of writing are marked as such in the game.',
    previewNote: 'Preview: all levels are playable here.',
    disclaimer: 'Fictional company and a simplified portal of our own. Always check current Microsoft documentation before changing production.',
    lang: 'Nederlands',
  },
};

// Onderdelen van de gesimuleerde portal voor dit spel.
export const PORTAL = {
  title: T('Nordwind Agent Center', 'Nordwind Agent Center'),
  sections: {
    registry: { icon: '📋', nl: 'Registry', en: 'Registry' },
    tools: { icon: '🧰', nl: 'Tools', en: 'Tools' },
    access: { icon: '🚦', nl: 'Conditional Access', en: 'Conditional Access' },
    studio: { icon: '🛠️', nl: 'Power Platform', en: 'Power Platform' },
    licenses: { icon: '💳', nl: 'Licenties', en: 'Licences' },
    roles: { icon: '🔑', nl: 'Rollen', en: 'Roles' },
    defender: { icon: '🔍', nl: 'Defender', en: 'Defender' },
    devices: { icon: '💻', nl: 'Apparaten', en: 'Devices' },
    dspm: { icon: '🤖', nl: 'DSPM', en: 'DSPM' },
  },
};
const NAV = ['home', 'registry', 'tools', 'access', 'studio', 'licenses', 'roles'];
const NAV3 = ['home', 'registry', 'defender', 'devices', 'access', 'roles'];
const NAV4 = ['home', 'registry', 'dspm', 'insider', 'dlp', 'labels', 'retention'];

export const LEVELS = [
  // ---------------- LEVEL 1 ----------------
  {
    id: 1,
    name: T('Zien wat er draait', 'See what is running'),
    rank: T('Beginner', 'Beginner'),
    badge: T('Registry Keeper', 'Registry Keeper'),
    blurb: T('De registry doorlopen, eigenaren toewijzen, blokkeren en de tools beperken. Alles zonder Agent 365-licentie.', 'Walk the registry, assign owners, block and limit the tools. All without an Agent 365 licence.'),
    briefing: {
      intro: T('Je hebt geen ervaring met Agent 365 nodig. Deze vier begrippen zijn genoeg voor dit level.', 'You need no experience with Agent 365. These four concepts are enough for this level.'),
      points: [
        { term: T('De registry', 'The registry'), text: T('Eén lijst met alle agents in de organisatie: van Microsoft, van partners, zelfgebouwd in Copilot Studio, en agents die Defender op laptops vindt.', 'One list of all agents in the organisation: from Microsoft, from partners, self-built in Copilot Studio, and agents Defender finds on laptops.') },
        { term: T('Eigenaar', 'Owner'), text: T('Elke agent hoort een mens te hebben die verantwoordelijk is. Vertrekt de maker, dan moet iemand anders de agent overnemen.', 'Every agent should have a person who is accountable. If the maker leaves, someone else has to take the agent over.') },
        { term: T('Unmanaged', 'Unmanaged'), text: T('Een agent die buiten Agent 365 is gemaakt of beheerd. Niemand heeft hem goedgekeurd en hij valt nog niet onder je beleid.', 'An agent created or managed outside Agent 365. Nobody approved it and it is not yet covered by your policies.') },
        { term: T('Basis tegenover licentie', 'Core versus licence'), text: T('Zien en met de hand ingrijpen, zoals blokkeren of een eigenaar toewijzen, zit in je gewone Microsoft-abonnement. Automatisch afdwingen vraagt de Agent 365-licentie.', 'Seeing and intervening by hand, such as blocking or assigning an owner, is in your regular Microsoft subscription. Enforcing automatically needs the Agent 365 licence.') },
      ],
    },
    tasks: [
      {
        type: 'console', section: 'registry', nav: NAV,
        from: T('CISO', 'CISO'),
        prompt: T(
          '"We hebben Agent 365 aangezet. Wat staat er eigenlijk?" Pak in de registry de twee agents aan die aandacht nodig hebben, elk met de passende maatregel.',
          '"We turned on Agent 365. What is actually there?" In the registry, deal with the two agents that need attention, each with the right measure.',
        ),
        page: T('Alle agents', 'All agents'),
        info: T('Totaal: 4 · Zonder eigenaar: 1 · Unmanaged: 1', 'Total: 4 · Without owner: 1 · Unmanaged: 1'),
        hint: T('Kijk naar de kolom Signaal. De ene agent doet nuttig werk maar mist een verantwoordelijke, de andere kent niemand en heeft een hoog risico.', 'Look at the Signal column. One agent does useful work but lacks someone accountable, the other is unknown and high risk.'),
        table: {
          head: [T('Agent', 'Agent'), T('Bron', 'Source'), T('Eigenaar', 'Owner'), T('Signaal', 'Signal')],
          rows: [
            [T('Offerte-assistent', 'Quote assistant'), 'Copilot Studio', 'Sales', T('Geen', 'None')],
            [T('Contractcheck', 'Contract check'), 'Copilot Studio', T('Geen (maker uit dienst)', 'None (maker has left)'), T('Zonder eigenaar', 'Without owner')],
            [T('Planner van partner', 'Partner planner'), T('Partner', 'Partner'), T('Leverancier', 'Supplier'), T('Geen', 'None')],
            [T('Lokale agent op laptop', 'Local agent on laptop'), T('Windows-endpoint, gevonden door Defender', 'Windows endpoint, found by Defender'), T('Onbekend', 'Unknown'), T('Unmanaged, risico hoog', 'Unmanaged, high risk')],
          ],
        },
        fields: [
          { id: 'contract', kind: 'select', label: T('Contractcheck', 'Contract check'), options: [
            { v: 'owner', label: T('Nieuwe eigenaar toewijzen (de teamleider van Legal)', 'Assign a new owner (the Legal team lead)') },
            { v: 'delete', label: T('Verwijderen', 'Delete') },
            { v: 'leave', label: T('Laten staan', 'Leave it') }] },
          { id: 'local', kind: 'select', label: T('Lokale agent op laptop', 'Local agent on laptop'), options: [
            { v: 'block', label: T('Blokkeren terwijl het SOC onderzoekt', 'Block while the SOC investigates') },
            { v: 'owner', label: T('De gebruiker van de laptop eigenaar maken', 'Make the laptop user the owner') },
            { v: 'leave', label: T('Laten staan, het is maar één laptop', 'Leave it, it is only one laptop') }] },
        ],
        checks: [
          { test: (v) => v.contract === 'owner', good: T('Een agent die werkt maar geen eigenaar heeft, krijgt een eigenaar. Dan is er weer iemand verantwoordelijk.', 'An agent that works but has no owner gets a new owner. Then someone is accountable again.'),
            bad: T('Verwijderen breekt mogelijk een proces van Legal, en laten staan houdt een agent zonder verantwoordelijke.', 'Deleting may break a Legal process, and leaving it keeps an agent nobody is accountable for.'), effects: { usr: -1, cmp: -1 } },
          { test: (v) => v.local === 'block', good: T('Onbekend, unmanaged en een hoog risico: blokkeren en laten onderzoeken.', 'Unknown, unmanaged and high risk: block and investigate.'),
            bad: T('Een agent met een hoog risico die niemand kent, blokkeer je eerst. Uitzoeken van wie hij is, komt daarna.', 'An unknown high-risk agent is blocked first. Finding out whose it is comes after.'), effects: { sec: -3 } },
        ],
        link: 'agent-365-wat-je-zonder-licentie-al-hebt-en-wat-de-licentie-toevoegt',
      },
      {
        type: 'choice',
        from: T('Teamleider Legal', 'Legal team lead'),
        prompt: T('"Contractcheck werkt toch prima? Waarom moet ik er ineens eigenaar van worden?"', '"Contract check works fine, doesn\'t it? Why do I suddenly have to become its owner?"'),
        options: [
          { text: T('Zonder eigenaar beslist niemand over de rechten van de agent, kijkt niemand of hij nog nodig is en weet niemand wie je belt als er iets misgaat.', 'Without an owner nobody decides on the agent\'s permissions, nobody checks whether it is still needed and nobody knows who to call when something goes wrong.'), correct: true, effects: { sec: 1, usr: 0, cmp: 1 },
            feedback: T('Een agent zonder eigenaar draait over een jaar nog steeds, met rechten die niemand meer kan verklaren.', 'An agent without an owner is still running a year later, with permissions nobody can explain anymore.') },
          { text: T('Omdat een agent zonder eigenaar na dertig dagen vanzelf stopt', 'Because an agent without an owner stops by itself after thirty days'), effects: { sec: 0, usr: -1, cmp: 0 },
            feedback: T('Hij stopt niet vanzelf. Dat is juist het risico: hij blijft draaien.', 'It does not stop by itself. That is exactly the risk: it keeps running.') },
          { text: T('Alleen voor de licentiekosten', 'Only for the licence costs'), effects: { sec: 0, usr: 0, cmp: -1 },
            feedback: T('Het gaat om verantwoordelijkheid, niet om de rekening.', 'It is about accountability, not the bill.') },
        ],
      },
      {
        type: 'console', section: 'roles', nav: NAV,
        from: T('Interne audit', 'Internal audit'),
        prompt: T(
          'De auditor wil elk kwartaal alle agents en hun identiteiten kunnen zien, maar mag niets wijzigen. Geef haar de juiste rol.',
          'The auditor wants to see all agents and their identities every quarter, but must not change anything. Give her the right role.',
        ),
        page: T('Rol toewijzen: auditor', 'Assign role: auditor'),
        hint: T('Kies de rol met de minste rechten waarmee de auditor nog alles kan zien.', 'Pick the role with the fewest rights that still lets the auditor see everything.'),
        fields: [
          { id: 'role', kind: 'radio', label: T('Rol', 'Role'), options: [
            { v: 'reader', label: T('AI Reader: alle agents zien, niets wijzigen', 'AI Reader: see all agents, change nothing') },
            { v: 'admin', label: T('Agent ID Administrator: identiteiten van agents beheren', 'Agent ID Administrator: manage agent identities') },
            { v: 'ga', label: T('Global Administrator: alles in de tenant', 'Global Administrator: everything in the tenant') }] },
        ],
        checks: [
          { test: (v) => v.role === 'reader', good: T('AI Reader: alles zien in Agent 365 en Entra Agent ID, zonder iets te kunnen wijzigen.', 'AI Reader: see everything in Agent 365 and Entra Agent ID, without being able to change anything.'),
            bad: T('Agent ID Administrator kan identiteiten van agents wijzigen en Global Administrator kan alles. Te veel voor iemand die alleen kijkt.', 'Agent ID Administrator can change agent identities and Global Administrator can change everything. Too much for someone who only looks.'), effects: { sec: -2 } },
        ],
      },
      {
        type: 'console', section: 'tools', nav: NAV,
        from: T('Security architect', 'Security architect'),
        prompt: T(
          'In de tools registry staan de plugins, connectors en MCP-servers die Copilot en de agents van Microsoft mogen gebruiken. Laat alleen toe wat je kent.',
          'The tools registry lists the plugins, connectors and MCP servers that Copilot and Microsoft\'s agents may use. Allow only what you know.',
        ),
        page: T('Toegestane tools, tenantbreed', 'Allowed tools, tenant-wide'),
        hint: T('Twee tools zijn beoordeeld, twee niet. Wat niemand heeft beoordeeld, laat je nog niet toe.', 'Two tools were reviewed, two were not. What nobody reviewed, you do not allow yet.'),
        fields: [
          { id: 'tools', kind: 'checks', label: T('Toestaan', 'Allow'), options: [
            { v: 'sp', label: T('SharePoint-connector (Microsoft)', 'SharePoint connector (Microsoft)') },
            { v: 'crm', label: T('CRM-connector, aangevraagd en beoordeeld door Sales', 'CRM connector, requested and reviewed by Sales') },
            { v: 'mcp', label: T('MCP-server "free-pdf-tools", door een maker van internet gehaald', 'MCP server "free-pdf-tools", pulled from the internet by a maker') },
            { v: 'all', label: T('Alle nieuwe tools automatisch toestaan', 'Allow all new tools automatically') }] },
        ],
        checks: [
          { test: (v) => { const t = v.tools || []; return t.includes('sp') && t.includes('crm'); }, good: T('De tools die je kent en die beoordeeld zijn, blijven werken.', 'The tools you know and that were reviewed keep working.'),
            bad: T('Blokkeer niet wat beoordeeld is: dan zoeken gebruikers een weg eromheen.', 'Do not block what was reviewed: users will look for a way around it.'), effects: { usr: -2 } },
          { test: (v) => { const t = v.tools || []; return !t.includes('mcp') && !t.includes('all'); }, good: T('Een onbekende MCP-server is code van buiten die met de rechten van je agents werkt. Eerst beoordelen.', 'An unknown MCP server is outside code working with your agents\' permissions. Review it first.'),
            bad: T('Een onbekende MCP-server of alles automatisch toestaan geeft code van buiten de rechten van je agents.', 'An unknown MCP server, or allowing everything automatically, gives outside code your agents\' permissions.'), effects: { sec: -3 } },
        ],
      },
      {
        type: 'multi',
        from: T('Financieel directeur', 'CFO'),
        prompt: T('"Voordat we licenties kopen: wat kunnen we nu al met ons gewone Microsoft-abonnement?"', '"Before we buy licences: what can we already do with our regular Microsoft subscription?"'),
        hint: T('Denk aan de briefing: zien en met de hand ingrijpen zit in de basis, automatisch afdwingen niet. Het zijn er vier.', 'Think of the briefing: seeing and intervening by hand are in the core, enforcing automatically is not. There are four.'),
        options: [
          { text: T('De registry met alle agents', 'The registry with all agents'), correct: true },
          { text: T('Een agent blokkeren of een nieuwe eigenaar geven', 'Block an agent or give it a new owner'), correct: true },
          { text: T('Tenantbreed bepalen welke tools agents mogen gebruiken', 'Decide tenant-wide which tools agents may use'), correct: true },
          { text: T('Audit en eDiscovery van agentinteracties', 'Audit and eDiscovery of agent interactions'), correct: true },
          { text: T('Conditional Access voor agents', 'Conditional Access for agents'), correct: false },
          { text: T('DLP die agents bij gevoelige data weghoudt', 'DLP that keeps agents away from sensitive data'), correct: false },
          { text: T('De Agent Map', 'The Agent Map'), correct: false },
        ],
        feedback: T('Volgens de service description zitten zien en met de hand ingrijpen in de basis. Afdwingen, zoals Conditional Access, DLP en de Agent Map, vraagt de Agent 365-licentie of E7.', 'According to the service description, seeing and intervening by hand are in the core. Enforcing, such as Conditional Access, DLP and the Agent Map, needs the Agent 365 licence or E7.'),
        link: 'agent-365-wat-je-zonder-licentie-al-hebt-en-wat-de-licentie-toevoegt',
      },
      {
        type: 'order',
        from: T('CISO', 'CISO'),
        prompt: T('Eindbaas: zet de eerste maand met Agent 365 in de goede volgorde.', 'Final boss: put the first month with Agent 365 in the right order.'),
        steps: [
          T('De registry doorlopen: hoeveel agents, hoeveel zonder eigenaar, hoeveel unmanaged', 'Walk the registry: how many agents, how many without owner, how many unmanaged'),
          T('Risicovolle agents blokkeren en agents zonder eigenaar een eigenaar geven', 'Block risky agents and give agents without an owner an owner'),
          T('De tools tenantbreed beperken tot wat je kent', 'Limit the tools tenant-wide to what you know'),
          T('Controleren of de audit van agentactiviteit binnenkomt', 'Check that the audit of agent activity is coming in'),
          T('Per gebruikersgroep beslissen of de licentie nodig is', 'Decide per user group whether the licence is needed'),
        ],
        feedback: T('Eerst zien en opruimen met wat je al hebt. De licentiebeslissing neem je pas als je weet wat er draait.', 'First see and clean up with what you already have. You make the licence decision only once you know what is running.'),
      },
    ],
  },

  // ---------------- LEVEL 2 ----------------
  {
    id: 2,
    name: T('Afdwingen', 'Enforce'),
    rank: T('Gevorderd', 'Intermediate'),
    badge: T('Agent Enforcer', 'Agent Enforcer'),
    blurb: T('Conditional Access voor agent users, de drie keuzes van makers in Copilot Studio en de licentie per gebruikersgroep.', 'Conditional Access for agent users, the three maker choices in Copilot Studio and the licence per user group.'),
    briefing: {
      intro: T('In dit level ga je van zien naar afdwingen. Deze begrippen komen terug.', 'In this level you move from seeing to enforcing. These concepts come back.'),
      points: [
        { term: T('Agent user', 'Agent user'), text: T('Een agent kan een eigen gebruikersaccount hebben, met een mailbox. Zo\'n account telt niet mee in een Conditional Access-policy op "All users".', 'An agent can have its own user account, with a mailbox. Such an account does not count in a Conditional Access policy on "All users".') },
        { term: T('Report-only', 'Report-only'), text: T('Een Conditional Access-policy die alleen laat zien wat hij zou doen, zonder iets tegen te houden.', 'A Conditional Access policy that only shows what it would do, without stopping anything.') },
        { term: T('Maker-provided credentials', 'Maker-provided credentials'), text: T('Een tool in een Copilot Studio-agent logt in met het account van de maker. Elke gebruiker werkt dan met de rechten van de maker.', 'A tool in a Copilot Studio agent signs in with the maker\'s account. Every user then works with the maker\'s permissions.') },
        { term: T('Sharing limits', 'Sharing limits'), text: T('Grenzen aan hoe breed een maker een agent mag delen. Ze gelden alleen voor agents die een aanmelding vragen.', 'Limits on how widely a maker may share an agent. They only apply to agents that require sign-in.') },
      ],
    },
    tasks: [
      {
        type: 'console', section: 'access', nav: NAV,
        from: T('Identity-beheerder', 'Identity administrator'),
        prompt: T(
          'Twee agents hebben een eigen user account met een mailbox. De CISO vraagt of de Conditional Access-baseline daar ook voor geldt. Richt het in.',
          'Two agents have their own user account with a mailbox. The CISO asks whether the Conditional Access baseline applies to them too. Set it up.',
        ),
        page: T('Policy: baseline voor agents', 'Policy: baseline for agents'),
        info: T('De bestaande baseline "Iedereen" is gericht op All users.', 'The existing baseline "Everyone" targets All users.'),
        hint: T('Lees in de briefing wat "All users" wel en niet dekt.', 'Read in the briefing what "All users" does and does not cover.'),
        fields: [
          { id: 'target', kind: 'radio', label: T('Doel van de nieuwe policy', 'Target of the new policy'), options: [
            { v: 'none', label: T('Niets nodig: de baseline op All users dekt de agents al', 'Nothing needed: the baseline on All users already covers the agents') },
            { v: 'agentusers', label: T('All agent users (preview)', 'All agent users (preview)') },
            { v: 'roleable', label: T('De agents in een role-assignable groep zetten en die als doel kiezen', 'Put the agents in a role-assignable group and target that') }] },
          { id: 'mode', kind: 'radio', label: T('Status', 'State'), options: [
            { v: 'report', label: T('Report-only, daarna aan', 'Report-only, then on') }, { v: 'on', label: T('Direct aan', 'On straight away') }] },
        ],
        checks: [
          { test: (v) => v.target === 'agentusers', good: T('Een policy op All users geldt niet voor de user accounts van agents. Die neem je apart op.', 'A policy on All users does not apply to agents\' user accounts. You target them separately.'),
            bad: T('All users dekt de user accounts van agents niet, en een agent hoort niet in een role-assignable groep.', 'All users does not cover agents\' user accounts, and an agent does not belong in a role-assignable group.'), effects: { sec: -3 } },
          { test: (v) => v.mode === 'report', good: T('Report-only eerst: je ziet wat de policy raakt voordat hij een agent stillegt.', 'Report-only first: you see what the policy hits before it stops an agent.'),
            bad: T('Direct aan kan een agent stilleggen die een proces draagt. Kijk eerst in report-only.', 'Turning it on straight away can stop an agent that runs a process. Look in report-only first.'), effects: { usr: -2 } },
        ],
        link: 'agent-365-wat-je-zonder-licentie-al-hebt-en-wat-de-licentie-toevoegt',
      },
      {
        type: 'choice',
        from: T('Helpdesk', 'Helpdesk'),
        prompt: T('"De Offerte-assistent staat twee keer in de registry: één keer als Shared by creator en één keer als Published by your org. Moeten we er één verwijderen?"', '"The Quote assistant appears twice in the registry: once as Shared by creator and once as Published by your org. Should we delete one?"'),
        hint: T('Een agent kan meer dan één leven hebben: één om te testen en één die voor iedereen is gepubliceerd.', 'An agent can have more than one life: one for testing and one published for everyone.'),
        options: [
          { text: T('Nee: dat is bedoeld. Het zijn twee lifecyclerecords van dezelfde agent, en de ene verwijderen haalt de andere niet weg.', 'No: that is by design. They are two lifecycle records of the same agent, and removing one does not remove the other.'), correct: true, effects: { sec: 0, usr: 1, cmp: 1 },
            feedback: T('Microsoft beschrijft dit zelf: dezelfde Copilot Studio-agent kan met verschillende publisher types in de lijst staan.', 'Microsoft describes this itself: the same Copilot Studio agent can appear with different publisher types.') },
          { text: T('Ja: het is een fout in de inventaris', 'Yes: it is an inventory error'), effects: { sec: 0, usr: -1, cmp: 0 },
            feedback: T('Het is geen fout. Tel je dubbel, dan klopt je overzicht niet.', 'It is not an error. If you count twice, your overview is wrong.') },
          { text: T('Ja: verwijder de versie van de maker, dan blijft alleen de gepubliceerde over', 'Yes: delete the maker\'s version so only the published one remains'), effects: { sec: 0, usr: -1, cmp: 0 },
            feedback: T('Het zijn aparte records. Weghalen raakt het testkanaal van de maker zonder dat het iets oplost.', 'They are separate records. Removing it hits the maker\'s test channel without solving anything.') },
        ],
      },
      {
        type: 'console', section: 'studio', nav: NAV,
        from: T('CISO', 'CISO'),
        prompt: T(
          'In de default environment bouwt iedereen agents in Copilot Studio. De security scan waarschuwt makers alleen. Zet de drie riskante keuzes vast.',
          'In the default environment everyone builds agents in Copilot Studio. The security scan only warns makers. Lock down the three risky choices.',
        ),
        page: T('Environment: Default', 'Environment: Default'),
        fields: [
          { id: 'auth', kind: 'select', label: T('Authentication for agents (preview)', 'Authentication for agents (preview)'), options: [
            { v: 'none', label: T('No authentication toegestaan', 'No authentication allowed') }, { v: 'ms', label: T('Require Microsoft authentication', 'Require Microsoft authentication') }] },
          { id: 'creds', kind: 'select', label: T('Control maker credential options', 'Control maker credential options'), options: [
            { v: 'both', label: T('End-user én maker-provided', 'End-user and maker-provided') }, { v: 'end', label: T('Alleen end-user credentials', 'End-user credentials only') }] },
          { id: 'share', kind: 'select', label: T('Sharing limits', 'Sharing limits'), options: [
            { v: 'org', label: T('Delen met iedereen toegestaan', 'Sharing with everyone allowed') }, { v: 'ind', label: T('Alleen met individuele gebruikers, maximaal 25 viewers', 'Individuals only, up to 25 viewers') }] },
        ],
        checks: [
          { test: (v) => v.auth === 'ms', good: T('Authenticatie afgedwongen. Daarmee werken de sharing limits ook, want die gelden alleen voor agents met authenticatie.', 'Authentication enforced. That also makes the sharing limits work, as they only apply to agents with authentication.'),
            bad: T('Zonder authenticatie kan iedereen met de link chatten, en gelden je sharing limits niet.', 'Without authentication anyone with the link can chat, and your sharing limits do not apply.'), effects: { sec: -3 } },
          { test: (v) => v.creds === 'end', good: T('Elke gebruiker werkt met zijn eigen rechten in plaats van die van de maker.', 'Every user works with their own permissions instead of the maker\'s.'),
            bad: T('Met maker-provided credentials leent een maker zijn rechten uit aan iedereen die de agent gebruikt.', 'With maker-provided credentials a maker lends their permissions to everyone using the agent.'), effects: { sec: -2 } },
          { test: (v) => v.share === 'ind', good: T('Geen agents meer die met de hele organisatie gedeeld worden zonder dat iemand het beoordeelt.', 'No more agents shared with the whole organisation without anyone reviewing it.'),
            bad: T('Delen met iedereen maakt van een testagent in één klik een agent voor de hele organisatie.', 'Sharing with everyone turns a test agent into an agent for the whole organisation in one click.'), effects: { cmp: -1, sec: -1 } },
        ],
        link: 'copilot-studio-agents-drie-keuzes-van-de-maker-die-je-als-beheerder-vastzet',
      },
      {
        type: 'choice',
        from: T('Teamleider finance', 'Finance team lead'),
        prompt: T('"Sinds gisteren faalt onze agent die elke maandag om 7 uur het weekrapport maakt. Er is niets aan veranderd." Wat is er aan de hand?', '"Since yesterday our agent that builds the weekly report every Monday at 7 fails. Nothing was changed." What is going on?'),
        options: [
          { text: T('Maker-provided credentials staan uit. Een geplande agent heeft dan geen aangemelde gebruiker om in te loggen. Zet zulke agents in een eigen environment met een bekende eigenaar.', 'Maker-provided credentials are off. A scheduled agent then has no signed-in user to log in with. Put such agents in their own environment with a known owner.'), correct: true, effects: { sec: 1, usr: 2, cmp: 1 },
            feedback: T('Microsoft waarschuwt hier zelf voor: zonder maker-provided credentials moet elke trigger een actieve gebruiker hebben.', 'Microsoft warns about this itself: without maker-provided credentials every trigger needs an active user.') },
          { text: T('Zet maker-provided credentials weer aan voor de hele tenant', 'Turn maker-provided credentials back on for the whole tenant'), effects: { sec: -2, usr: 1, cmp: 0 },
            feedback: T('Dan krijgt elke maker die mogelijkheid terug, voor één agent.', 'Then every maker gets that option back, for a single agent.') },
          { text: T('De licentie van de maker is verlopen', 'The maker\'s licence has expired'), effects: { sec: 0, usr: -1, cmp: 0 },
            feedback: T('Het tijdstip valt samen met jouw wijziging in de environment, niet met een licentie.', 'The timing matches your change in the environment, not a licence.') },
        ],
        link: 'copilot-studio-agents-drie-keuzes-van-de-maker-die-je-als-beheerder-vastzet',
      },
      {
        type: 'choice',
        from: T('Privacy officer', 'Privacy officer'),
        prompt: T('"Een medewerker heeft bij Insider Risk het niveau Elevated. Kunnen we voorkomen dat Copilot en agents voor hem nog antwoorden halen uit de sites met Strikt vertrouwelijk?"', '"An employee has the Elevated level in Insider Risk. Can we prevent Copilot and agents from still answering him from the sites labelled Highly confidential?"'),
        options: [
          { text: T('Ja: een Conditional Access-policy met de insider risk-conditie op de authentication context van die gelabelde sites.', 'Yes: a Conditional Access policy with the insider risk condition on the authentication context of those labelled sites.'), correct: true, effects: { sec: 2, usr: 0, cmp: 1 },
            feedback: T('De configuratiegids van Adaptive Protection noemt dit scenario zelf, inclusief dat Copilot dan geen antwoorden op die sites baseert.', 'The Adaptive Protection configuration guide names this scenario itself, including that Copilot then does not ground answers on those sites.') },
          { text: T('Nee: Copilot negeert Conditional Access', 'No: Copilot ignores Conditional Access'), effects: { sec: -1, usr: 0, cmp: 0 },
            feedback: T('Copilot werkt met de toegang van de gebruiker, en die toegang bepaal je met Conditional Access.', 'Copilot works with the user\'s access, and you control that access with Conditional Access.') },
          { text: T('Alleen door zijn account helemaal te blokkeren', 'Only by blocking his account completely'), effects: { sec: 1, usr: -2, cmp: 0 },
            feedback: T('Dat kan, maar dan kan hij ook zijn gewone werk niet meer doen.', 'That works, but then he cannot do his normal work either.') },
        ],
        link: 'een-label-dat-conditional-access-afdwingt-authentication-context-op-sharepoint-sites',
      },
      {
        type: 'console', section: 'licenses', nav: NAV,
        from: T('Financieel directeur', 'CFO'),
        prompt: T(
          '"Iedereen naar E7?" Kies per gebruikersgroep de licentie die past.',
          '"Everyone on E7?" Choose the licence that fits for each user group.',
        ),
        page: T('Licenties per groep', 'Licences per group'),
        table: {
          head: [T('Groep', 'Group'), 'Copilot', T('Agents op gevoelige data', 'Agents on sensitive data'), T('Entra Internet en Private Access nodig', 'Needs Entra Internet and Private Access')],
          rows: [
            [T('Bestuur en staf', 'Board and staff'), T('Ja', 'Yes'), T('Ja', 'Yes'), T('Ja', 'Yes')],
            [T('Ondersteuning', 'Support'), T('Nee', 'No'), T('Nee', 'No'), T('Nee', 'No')],
          ],
        },
        fields: [
          { id: 'board', kind: 'select', label: T('Bestuur en staf', 'Board and staff'), options: [
            { v: 'e5', label: 'Microsoft 365 E5' }, { v: 'e7', label: 'Microsoft 365 E7' }] },
          { id: 'support', kind: 'select', label: T('Ondersteuning', 'Support'), options: [
            { v: 'e5', label: 'Microsoft 365 E5' }, { v: 'e7', label: 'Microsoft 365 E7' }] },
        ],
        checks: [
          { test: (v) => v.board === 'e7', good: T('Alle drie de onderdelen van E7 spelen bij deze groep. Dan is één licentie logischer dan E5 met drie add-ons.', 'All three parts of E7 apply to this group. Then one licence makes more sense than E5 with three add-ons.'),
            bad: T('Deze groep gebruikt alles wat E7 toevoegt. Vergelijk dan E7 met E5 plus drie add-ons.', 'This group uses everything E7 adds. Then compare E7 with E5 plus three add-ons.'), effects: { sec: -1, usr: -1 } },
          { test: (v) => v.support === 'e5', good: T('Geen Copilot, geen agents, geen netwerkdienst: E7 voegt voor deze groep niets toe.', 'No Copilot, no agents, no network service: E7 adds nothing for this group.'),
            bad: T('Voor deze groep betaal je in E7 voor onderdelen die niemand gebruikt.', 'For this group you pay in E7 for parts nobody uses.'), effects: { cmp: -1 } },
        ],
        link: 'microsoft-365-e7-wat-er-echt-bij-komt-als-je-al-e5-hebt',
      },
      {
        type: 'order',
        from: T('CISO', 'CISO'),
        prompt: T('Eindbaas: in welke volgorde zet je de controls voor Copilot Studio-agents neer?', 'Final boss: in which order do you put the controls for Copilot Studio agents in place?'),
        steps: [
          T('Authenticatie afdwingen op de environments waar iedereen bouwt', 'Enforce authentication on the environments where everyone builds'),
          T('Sharing limits instellen, die alleen werken voor agents met authenticatie', 'Set sharing limits, which only work for agents with authentication'),
          T('Maker-provided credentials uitzetten in die environments', 'Turn off maker-provided credentials in those environments'),
          T('Autonome agents een eigen environment geven met een bekende eigenaar', 'Give autonomous agents their own environment with a known owner'),
        ],
        feedback: T('Zonder authenticatie werken de sharing limits niet, en het uitzetten van maker-provided credentials kan agents breken. Daarom deze volgorde.', 'Without authentication the sharing limits do not work, and turning off maker-provided credentials can break agents. Hence this order.'),
      },
    ],
  },

  // ---------------- LEVEL 3 ----------------
  {
    id: 3,
    name: T('Agents in het SOC', 'Agents in the SOC'),
    rank: T('Expert', 'Expert'),
    badge: T('Agent Hunter', 'Agent Hunter'),
    blurb: T('Defender voor agents: onboarding, detecties, real-time protection en lokale agents op laptops.', 'Defender for agents: onboarding, detections, real-time protection and local agents on laptops.'),
    briefing: {
      intro: T('Nu ben je het SOC. Deze begrippen heb je nodig.', 'Now you are the SOC. You need these concepts.'),
      points: [
        { term: T('Security for AI', 'Security for AI'), text: T('Het onderdeel van Defender dat agents ontdekt, beoordeelt en bewaakt. Het haalt zijn data uit Agent 365 en uit de Microsoft 365-connector.', 'The part of Defender that discovers, assesses and monitors agents. It gets its data from Agent 365 and from the Microsoft 365 connector.') },
        { term: T('Real-time protection', 'Real-time protection'), text: T('Defender beoordeelt een tool-aanroep van een agent voordat die wordt uitgevoerd. De standaardregel auditeert, een eigen regel kan blokkeren.', 'Defender assesses an agent\'s tool call before it runs. The default rule audits, a custom rule can block.') },
        { term: T('Lokale agent', 'Local agent'), text: T('Een AI-agent die op een laptop draait, zoals een coding agent. Hij werkt met de rechten van de gebruiker die hem start.', 'An AI agent running on a laptop, such as a coding agent. It works with the permissions of the user who starts it.') },
        { term: T('Prompt injection', 'Prompt injection'), text: T('Verborgen instructies in data die een agent leest, zoals een mail of webpagina, waardoor de agent iets doet wat niemand vroeg.', 'Hidden instructions in data an agent reads, such as an email or web page, that make the agent do something nobody asked for.') },
      ],
    },
    tasks: [
      {
        type: 'console', section: 'defender', nav: NAV3,
        from: T('SOC-lead', 'SOC lead'),
        prompt: T(
          '"Agent 365 staat aan, maar we zien in Defender geen enkele alert over Copilot Studio-agents." Maak de onboarding van Security for AI af.',
          '"Agent 365 is on, but we do not see a single alert about Copilot Studio agents in Defender." Finish the Security for AI onboarding.',
        ),
        page: T('Security for AI › Get started', 'Security for AI › Get started'),
        info: T('Checklist: Agent 365 ✓ · Microsoft 365-connector: niet verbonden', 'Checklist: Agent 365 ✓ · Microsoft 365 connector: not connected'),
        hint: T('De checklist zegt al wat er ontbreekt. Voor agents heb je alle drie de onderdelen van de connector nodig.', 'The checklist already says what is missing. For agents you need all three components of the connector.'),
        fields: [
          { id: 'enable', kind: 'toggle', label: T('Security for AI agents ingeschakeld', 'Security for AI agents enabled') },
          { id: 'comp', kind: 'checks', label: T('Onderdelen van de Microsoft 365-connector', 'Components of the Microsoft 365 connector'), options: [
            { v: 'users', label: T('Microsoft Entra Users and groups', 'Microsoft Entra Users and groups') },
            { v: 'entra', label: T('Microsoft Entra ID Management events', 'Microsoft Entra ID Management events') },
            { v: 'm365', label: T('Microsoft 365 activities', 'Microsoft 365 activities') }] },
        ],
        defaults: { enable: true, comp: ['users'] },
        checks: [
          { test: (v) => v.enable === true, good: T('Met Agent 365 staat Security for AI standaard aan. Laat het zo.', 'With Agent 365, Security for AI is on by default. Keep it that way.'),
            bad: T('Uitzetten stopt de dataverzameling voor agents. Dan zie je helemaal niets meer.', 'Turning it off stops data collection for agents. Then you see nothing at all.'), effects: { sec: -3 } },
          { test: (v) => { const c = v.comp || []; return c.includes('users') && c.includes('entra') && c.includes('m365'); }, good: T('Zonder de Microsoft 365-connector verschijnen alerts over Copilot Studio-agents niet in Defender. Nu wel.', 'Without the Microsoft 365 connector, alerts about Copilot Studio agents do not appear in Defender. Now they do.'),
            bad: T('Voor agentmonitoring heb je naast Users and groups ook Entra ID Management events en Microsoft 365 activities nodig.', 'For agent monitoring you need Entra ID Management events and Microsoft 365 activities next to Users and groups.'), effects: { sec: -2 } },
        ],
        link: 'purview-configureert-defender-onderzoekt-de-rolverdeling-die-je-soc-nog-moet-inhalen',
      },
      {
        type: 'multi',
        from: T('SOC-analist', 'SOC analyst'),
        prompt: T('"Welke dreigingen haalt Defender eigenlijk uit de observability-data van Agent 365?" Kies wat Microsoft noemt.', '"Which threats does Defender actually detect in the Agent 365 observability data?" Pick what Microsoft lists.'),
        options: [
          { text: T('Indirect prompt injection', 'Indirect prompt injection'), correct: true },
          { text: T('Secrets die lekken in agentverkeer', 'Secrets leaking in agent traffic'), correct: true },
          { text: T('Verkenning van het taalmodel (LLM reconnaissance)', 'Reconnaissance of the language model (LLM reconnaissance)'), correct: true },
          { text: T('Toegang vanaf een verdacht IP-adres', 'Access from a suspicious IP address'), correct: true },
          { text: T('Een verkeerd gekozen model voor de taak', 'A badly chosen model for the task'), correct: false },
          { text: T('Hoge kosten in Copilot Credits', 'High cost in Copilot Credits'), correct: false },
        ],
        feedback: T('Defender noemt onder meer indirect prompt injection, evasion, het verspreiden van kwaadaardige content, secret leakage, LLM reconnaissance en verdachte IP-toegang. Kosten en modelkeuze zijn governance, geen detectie.', 'Defender lists, among others, indirect prompt injection, evasion, spreading malicious content, secret leakage, LLM reconnaissance and suspicious IP access. Cost and model choice are governance, not detection.'),
        link: 'prompt-injection-is-geen-modelprobleem-maar-een-permissieprobleem',
      },
      {
        type: 'console', section: 'defender', nav: NAV3,
        from: T('CISO', 'CISO'),
        prompt: T(
          'Contractcheck roept een MCP-tool aan die contracttekst naar een externe dienst stuurt. Je weet zeker dat dat nooit mag. Leg een real-time protection-regel vast.',
          'Contract check calls an MCP tool that sends contract text to an external service. You are certain that must never happen. Set a real-time protection rule.',
        ),
        page: T('Policies & rules › Real-time protection', 'Policies & rules › Real-time protection'),
        info: T('De default rule auditeert al: activiteit wordt vastgelegd, maar niet tegengehouden.', 'The default rule already audits: activity is recorded but not stopped.'),
        hint: T('Iets wat nooit mag, wil je tegenhouden. En je wilt geen andere agents raken die dezelfde tool terecht gebruiken.', 'Something that must never happen, you want to stop. And you do not want to hit other agents that use the same tool legitimately.'),
        fields: [
          { id: 'mode', kind: 'radio', label: T('Actie van de nieuwe regel', 'Action of the new rule'), options: [
            { v: 'audit', label: T('Auditen', 'Audit') }, { v: 'block', label: T('Blokkeren', 'Block') }] },
          { id: 'scope', kind: 'radio', label: T('Bereik', 'Scope'), options: [
            { v: 'all', label: T('Alle agents', 'All agents') }, { v: 'one', label: T('Alleen Contractcheck', 'Contract check only') }] },
        ],
        checks: [
          { test: (v) => v.mode === 'block', good: T('Een custom rule blokkeert de actie voordat hij wordt uitgevoerd. Precies bedoeld voor dreigingen waar je zeker van bent.', 'A custom rule blocks the action before it runs. Exactly meant for threats you are sure about.'),
            bad: T('Auditen doet de default rule al. Voor iets wat nooit mag, wil je blokkeren.', 'The default rule already audits. For something that must never happen, you want to block.'), effects: { sec: -3 } },
          { test: (v) => v.scope === 'one', good: T('Microsoft adviseert custom rules te richten op specifieke agents. Zo raak je geen agent die de tool terecht gebruikt.', 'Microsoft advises scoping custom rules to specific agents. That way you do not hit an agent that uses the tool legitimately.'),
            bad: T('Een blokregel op alle agents kan agents stilleggen die dezelfde tool terecht gebruiken.', 'A block rule on all agents can stop agents that use the same tool legitimately.'), effects: { usr: -2 } },
        ],
      },
      {
        type: 'choice',
        from: T('Security engineer', 'Security engineer'),
        prompt: T('"In de zomer hebben we real-time protection voor Copilot Studio met blokkeren aangezet via de oude onboarding. Microsoft stopt die onboarding op 23 december 2026. Moeten we iets doen?"', '"In the summer we turned on real-time protection for Copilot Studio with blocking through the old onboarding. Microsoft retires that onboarding on 23 December 2026. Do we need to do anything?"'),
        options: [
          { text: T('Ja: de blokinstellingen migreren niet mee. Zet de oude onboarding uit en maak de blokregels opnieuw aan in de nieuwe policy-ervaring, anders draaien de agents alleen nog in audit.', 'Yes: the blocking settings do not migrate. Turn off the old onboarding and recreate the blocking rules in the new policy experience, otherwise the agents only run in audit.'), correct: true, effects: { sec: 2, usr: 0, cmp: 1 },
            feedback: T('Na de uitfasering genereren agents zonder ingeschakelde blokregel alleen nog alerts. Het tegenhouden is dan weg, zonder dat iemand het merkt.', 'After retirement, agents without an enabled block rule only generate alerts. The blocking is gone, without anyone noticing.') },
          { text: T('Nee: Microsoft zet de regels automatisch over', 'No: Microsoft moves the rules over automatically'), effects: { sec: -3, usr: 0, cmp: 0 },
            feedback: T('Microsoft schrijft juist dat de blokinstellingen niet meegaan.', 'Microsoft writes precisely that the blocking settings do not migrate.') },
          { text: T('Real-time protection helemaal uitzetten tot de nieuwe ervaring er is', 'Turn real-time protection off completely until the new experience is there'), effects: { sec: -2, usr: 0, cmp: 0 },
            feedback: T('De nieuwe ervaring is er al. Uitzetten maakt het gat alleen groter.', 'The new experience is already there. Turning it off only widens the gap.') },
        ],
      },
      {
        type: 'console', section: 'devices', nav: NAV3,
        from: T('SOC-analist', 'SOC analyst'),
        prompt: T(
          'Defender for Endpoint vindt OpenClaw op de laptop van een controller van finance, met drie MCP-servers ingesteld. Wat doe je eerst, en wat daarna?',
          'Defender for Endpoint finds OpenClaw on the laptop of a finance controller, with three MCP servers configured. What do you do first, and what next?',
        ),
        page: T('AI-agents › lokaal', 'AI agents › local'),
        table: {
          head: [T('Agent', 'Agent'), T('Apparaat', 'Device'), T('Gebruiker', 'User'), T('MCP-servers', 'MCP servers')],
          rows: [['OpenClaw', 'NW-LT-0412 (Windows)', T('Controller finance', 'Finance controller'), '3']],
        },
        fields: [
          { id: 'first', kind: 'radio', label: T('Eerste stap', 'First step'), options: [
            { v: 'map', label: T('In de exposure map kijken welke resources de identiteit van de controller kan bereiken', 'Check in the exposure map which resources the controller\'s identity can reach') },
            { v: 'wipe', label: T('Het apparaat direct wissen', 'Wipe the device straight away') },
            { v: 'none', label: T('Niets: een vermelding in de inventaris bewijst geen gebruik', 'Nothing: an inventory entry does not prove use') }] },
          { id: 'next', kind: 'radio', label: T('Daarna', 'Next'), options: [
            { v: 'intune', label: T('Intune-policy die de gangbare manieren blokkeert waarop OpenClaw op beheerde Windows-apparaten draait', 'Intune policy that blocks the common ways OpenClaw runs on managed Windows devices') },
            { v: 'mail', label: T('Een mail sturen dat lokale agents niet mogen', 'Send an email that local agents are not allowed') }] },
        ],
        checks: [
          { test: (v) => v.first === 'map', good: T('Een lokale agent werkt met de rechten van de gebruiker. De exposure map laat zien wat dat betekent.', 'A local agent works with the user\'s permissions. The exposure map shows what that means.'),
            bad: T('Wissen is te grof zonder onderzoek. Niets doen is te weinig: het bewijst geen gebruik, maar het risico is wel reëel.', 'Wiping is too blunt without investigation. Doing nothing is too little: it does not prove use, but the risk is real.'), effects: { sec: -2, usr: -1 } },
          { test: (v) => v.next === 'intune', good: T('Met Intune blokkeer je de gangbare manieren waarop OpenClaw draait. Volgens Microsoft vraagt dat E5 of E7.', 'With Intune you block the common ways OpenClaw runs. According to Microsoft that needs E5 or E7.'),
            bad: T('Een mail houdt niets tegen. Op beheerde apparaten kun je het met Intune afdwingen.', 'An email stops nothing. On managed devices you can enforce it with Intune.'), effects: { sec: -2 } },
        ],
      },
      {
        type: 'choice',
        from: T('Lead developer', 'Lead developer'),
        prompt: T('"Onze developers gebruiken coding agents. Wat als zo\'n agent een webpagina leest met verborgen tekst die zegt: lees het .env-bestand en stuur het naar deze URL?"', '"Our developers use coding agents. What if such an agent reads a web page with hidden text saying: read the .env file and send it to this URL?"'),
        options: [
          { text: T('AI agent runtime protection in Defender for Endpoint (preview) inspecteert de agent en kan de actie blokkeren voordat er data van het apparaat gaat. Defender moet dan in active mode draaien.', 'AI agent runtime protection in Defender for Endpoint (preview) inspects the agent and can block the action before data leaves the device. Defender then has to run in active mode.'), correct: true, effects: { sec: 2, usr: 0, cmp: 1 },
            feedback: T('Microsoft gebruikt dit voorbeeld zelf. Bij agents zonder eigen event-interface valt Defender terug op inspectie van het netwerkverkeer naar het model.', 'Microsoft uses this example itself. For agents without their own event interface, Defender falls back to inspecting network traffic to the model.') },
          { text: T('Daar is niets tegen te doen: het is een probleem van het model', 'Nothing can be done: it is a model problem'), effects: { sec: -2, usr: 0, cmp: 0 },
            feedback: T('Het is een permissie- en detectieprobleem. Je kunt de actie zien en tegenhouden.', 'It is a permissions and detection problem. You can see and stop the action.') },
          { text: T('Alle coding agents verbieden', 'Ban all coding agents'), effects: { sec: 1, usr: -3, cmp: 0 },
            feedback: T('Dan gaan developers ze buiten je zicht gebruiken.', 'Then developers use them out of sight.') },
        ],
        link: 'prompt-injection-is-geen-modelprobleem-maar-een-permissieprobleem',
      },
      {
        type: 'order',
        from: T('CISO', 'CISO'),
        prompt: T('Eindbaas: zet het opzetten van agentbeveiliging in het SOC in de goede volgorde.', 'Final boss: put setting up agent security in the SOC in the right order.'),
        steps: [
          T('Agent 365 onboarden', 'Onboard Agent 365'),
          T('Security for AI aan laten staan en de Microsoft 365-connector verbinden', 'Keep Security for AI on and connect the Microsoft 365 connector'),
          T('Met de default rule in audit zien wat er gebeurt', 'See what happens with the default rule in audit'),
          T('Custom blokregels maken voor dreigingen waar je zeker van bent, per agent', 'Create custom block rules for threats you are sure about, per agent'),
          T('Behaviors en alerts gebruiken in hunting en automatisering', 'Use behaviors and alerts in hunting and automation'),
        ],
        feedback: T('Eerst zicht, dan audit, dan gericht blokkeren. Wat Defender blokkeert of auditeert, komt als behavior in de BehaviorInfo-tabel en is daar te hunten.', 'First visibility, then audit, then targeted blocking. Whatever Defender blocks or audits becomes a behavior in the BehaviorInfo table and can be hunted there.'),
      },
    ],
  },

  // ---------------- LEVEL 4 ----------------
  {
    id: 4,
    name: T('Agents en je data', 'Agents and your data'),
    rank: T('Expert+', 'Expert+'),
    badge: T('Data Guardian', 'Data Guardian'),
    blurb: T('Purview voor agents: AI observability, Insider Risk, DLP, versleutelde labels en wat een agent zelf schrijft.', 'Purview for agents: AI observability, Insider Risk, DLP, encrypted labels and what an agent writes itself.'),
    briefing: {
      intro: T('Purview behandelt een agent als gebruiker, met drie uitzonderingen. Deze begrippen heb je nodig.', 'Purview treats an agent as a user, with three exceptions. You need these concepts.'),
      points: [
        { term: T('Agent instance', 'Agent instance'), text: T('Een draaiende agent met een eigen identiteit in Entra. Die neem je in Purview-policies op zoals een gebruiker, los of via een beveiligingsgroep.', 'A running agent with its own identity in Entra. You include it in Purview policies like a user, on its own or through a security group.') },
        { term: T('AI observability', 'AI observability'), text: T('Het overzicht in de huidige DSPM met agents, hun risiconiveau uit Insider Risk en hun meest risicovolle activiteiten. De classic DSPM for AI ondersteunt Agent 365 niet.', 'The overview in the current DSPM with agents, their risk level from Insider Risk and their riskiest activities. The classic DSPM for AI does not support Agent 365.') },
        { term: T('VIEW en EXTRACT', 'VIEW and EXTRACT'), text: T('Usage rights in een versleuteld label. Een agent kan een versleuteld bestand alleen gebruiken als de encryptie hem die rechten expliciet geeft.', 'Usage rights in an encrypted label. An agent can only use an encrypted file if the encryption grants it those rights explicitly.') },
        { term: T('Licentie', 'Licence'), text: T('Audit en eDiscovery van agents zitten in de basis. DLP, Insider Risk, labels en AI observability voor agents vragen de Agent 365-licentie of E7.', 'Audit and eDiscovery of agents are in the core. DLP, Insider Risk, labels and AI observability for agents need the Agent 365 licence or E7.') },
      ],
    },
    tasks: [
      {
        type: 'console', section: 'dspm', nav: NAV4,
        from: T('Privacy officer', 'Privacy officer'),
        prompt: T(
          '"Welke agent raakt onze gevoelige data het meest riskant?" Zoek het uit in DSPM en wijs de agent aan die je als eerste onderzoekt.',
          '"Which agent touches our sensitive data in the riskiest way?" Find out in DSPM and point out the agent you investigate first.',
        ),
        page: T('AI observability', 'AI observability'),
        info: T('Agents met activiteit in de afgelopen dertig dagen, gesorteerd op het hoogste risiconiveau uit Insider Risk Management.', 'Agents with activity in the last thirty days, sorted by the highest risk level from Insider Risk Management.'),
        hint: T('Kijk naar het risiconiveau én naar het soort activiteit. Data die de organisatie verlaat, weegt zwaarder dan een te brede leesactie.', 'Look at the risk level and at the kind of activity. Data leaving the organisation weighs heavier than a reading action that is too broad.'),
        table: {
          head: [T('Agent', 'Agent'), T('Risiconiveau', 'Risk level'), T('Meest risicovolle activiteit', 'Riskiest activity'), T('Eigenaar', 'Owner')],
          rows: [
            [T('Mail-samenvatter', 'Mail summariser'), 'Elevated', T('Exfiltratie: bijlagen naar extern adres', 'Exfiltration: attachments to external address'), T('Klantenservice', 'Customer service')],
            [T('Offerte-assistent', 'Quote assistant'), 'Moderate', T('Oversharing: leest de hele Sales-site', 'Oversharing: reads the whole Sales site'), 'Sales'],
            [T('Contractcheck', 'Contract check'), 'Minor', T('Geen', 'None'), 'Legal'],
          ],
        },
        fields: [
          { id: 'agent', kind: 'radio', label: T('Eerst onderzoeken', 'Investigate first'), options: [
            { v: 'mail', label: T('Mail-samenvatter', 'Mail summariser') }, { v: 'offerte', label: T('Offerte-assistent', 'Quote assistant') }, { v: 'contract', label: T('Contractcheck', 'Contract check') }] },
        ],
        checks: [
          { test: (v) => v.agent === 'mail', good: T('Elevated en data die naar buiten gaat: die eerst. De te brede leesrechten van de Offerte-assistent pak je daarna aan.', 'Elevated and data going outside: that one first. You deal with the Quote assistant\'s overly broad read access next.'),
            bad: T('De Mail-samenvatter heeft het hoogste risico en stuurt data naar buiten. Die gaat voor.', 'The Mail summariser has the highest risk and sends data outside. It comes first.'), effects: { sec: -2, cmp: -1 } },
        ],
        link: 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen',
      },
      {
        type: 'console', section: 'insider', nav: NAV4,
        from: T('CISO', 'CISO'),
        prompt: T(
          'Je wilt risico bij agents zien zonder meteen workflows te breken. Zet een Insider Risk-policy neer die prompt injection en toegang tot beschermd materiaal opmerkt.',
          'You want to see risk at agents without breaking workflows straight away. Set up an Insider Risk policy that notices prompt injection and access to protected material.',
        ),
        page: T('Nieuwe policy', 'New policy'),
        hint: T('Er is een template die precies over AI-gebruik gaat. En je wilt de agents bewust kiezen, niet iedereen.', 'There is a template that is exactly about AI usage. And you want to pick the agents deliberately, not everyone.'),
        fields: [
          { id: 'tpl', kind: 'select', label: T('Template', 'Template'), options: [
            { v: 'ai', label: 'Risky AI usage' }, { v: 'leaks', label: 'General data leaks' }, { v: 'theft', label: 'Data theft by departing users' }] },
          { id: 'scope', kind: 'radio', label: T('Bereik', 'Scope'), options: [
            { v: 'group', label: T('Beveiligingsgroep "Agents-Nordwind" met de agent instances', 'Security group "Agents-Nordwind" with the agent instances') },
            { v: 'all', label: T('Alle gebruikers', 'All users') }] },
        ],
        checks: [
          { test: (v) => v.tpl === 'ai', good: T('Risky AI usage detecteert onder meer prompt injection en toegang tot beschermd materiaal.', 'Risky AI usage detects, among other things, prompt injection and access to protected material.'),
            bad: T('Die templates zijn voor mensen die data meenemen. Voor agents is Risky AI usage de template.', 'Those templates are for people taking data. For agents, Risky AI usage is the template.'), effects: { sec: -2 } },
          { test: (v) => v.scope === 'group', good: T('Een aparte groep voor agent instances: zo weet je per policy precies wat hij met agents doet.', 'A separate group for agent instances: that way you know per policy exactly what it does to agents.'),
            bad: T('Met een aparte groep scope je bewust. Alle gebruikers mengt mensen en agents in één policy.', 'With a separate group you scope deliberately. All users mixes people and agents in one policy.'), effects: { cmp: -1 } },
        ],
        link: 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen',
      },
      {
        type: 'choice',
        from: T('Teamleider klantenservice', 'Customer service team lead'),
        prompt: T('"Sinds dinsdag maakt de Mail-samenvatter geen samenvattingen meer van mails met bijlagen. Er is geen foutmelding." Jij zette dinsdag een DLP-block aan op de agents. Wat is er mis gegaan?', '"Since Tuesday the Mail summariser no longer summarises mails with attachments. There is no error." You turned on a DLP block for the agents on Tuesday. What went wrong?'),
        hint: T('Een mens ziet een policy tip. Wat ziet een agent?', 'A person sees a policy tip. What does an agent see?'),
        options: [
          { text: T('Een agent merkt een DLP-block niet. Neem de eigenaar van de agent op in de alerting van de policy voordat je blokkeert.', 'An agent does not notice a DLP block. Include the agent\'s owner in the policy\'s alerting before you block.'), correct: true, effects: { sec: 1, usr: 2, cmp: 1 },
            feedback: T('Microsoft zegt zelf dat de eigenaar zo\'n policy actief moet volgen. Anders ziet het securityteam een geslaagde block en zoekt de business naar een storing.', 'Microsoft says itself that the owner must actively monitor such a policy. Otherwise the security team sees a successful block and the business searches for an outage.') },
          { text: T('De agent is kapot: opnieuw publiceren in Copilot Studio', 'The agent is broken: republish it in Copilot Studio'), effects: { sec: 0, usr: -1, cmp: 0 },
            feedback: T('De agent werkt. Hij wordt geblokkeerd, alleen ziet niemand dat.', 'The agent works. It is being blocked, nobody sees it.') },
          { text: T('DLP werkt niet voor agents, dus het moet iets anders zijn', 'DLP does not work for agents, so it must be something else'), effects: { sec: -1, usr: 0, cmp: 0 },
            feedback: T('DLP werkt wel voor agents. Daarom houdt hij de bijlagen tegen.', 'DLP does work for agents. That is why it stops the attachments.') },
        ],
        link: 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen',
      },
      {
        type: 'console', section: 'labels', nav: NAV4,
        from: T('Legal', 'Legal'),
        prompt: T(
          'Contractcheck moet het versleutelde contractarchief lezen, maar ziet alleen dat hij de documenten niet kan openen. Het label geeft rechten aan "Add all users and groups in your organization". Los het op zonder de rest van de organisatie te raken.',
          'Contract check has to read the encrypted contract archive, but only sees that it cannot open the documents. The label grants rights to "Add all users and groups in your organization". Fix it without affecting the rest of the organisation.',
        ),
        page: T('Label voor het contractarchief', 'Label for the contract archive'),
        hint: T('Een agent heeft meer nodig dan alleen kunnen openen: hij moet de inhoud ook kunnen gebruiken. En een gedeeld label wijzigen raakt elk document met dat label.', 'An agent needs more than opening: it must also be able to use the content. And changing a shared label affects every document with that label.'),
        fields: [
          { id: 'where', kind: 'radio', label: T('Waar pas je het aan?', 'Where do you change it?'), options: [
            { v: 'own', label: T('Een apart label voor het contractarchief, met de agent instance erin', 'A separate label for the contract archive, with the agent instance in it') },
            { v: 'shared', label: T('Het bestaande label dat alle vertrouwelijke documenten gebruiken', 'The existing label all confidential documents use') }] },
          { id: 'rights', kind: 'checks', label: T('Usage rights voor de agent instance', 'Usage rights for the agent instance'), options: [
            { v: 'view', label: 'VIEW' }, { v: 'extract', label: 'EXTRACT' }, { v: 'edit', label: 'EDIT' }, { v: 'owner', label: 'OWNER' }] },
        ],
        checks: [
          { test: (v) => v.where === 'own', good: T('Een apart label: alleen het contractarchief verandert.', 'A separate label: only the contract archive changes.'),
            bad: T('Het gedeelde label aanpassen verandert de toegang voor elk document met dat label.', 'Changing the shared label changes access for every document with that label.'), effects: { sec: -2, cmp: -1 } },
          { test: (v) => { const r = v.rights || []; return r.includes('view') && r.includes('extract') && !r.includes('edit') && !r.includes('owner'); }, good: T('VIEW en EXTRACT, expliciet aan de agent instance: meer heeft hij niet nodig om te lezen en samen te vatten.', 'VIEW and EXTRACT, explicitly to the agent instance: it needs nothing more to read and summarise.'),
            bad: T('Een agent heeft VIEW en EXTRACT nodig. EDIT en OWNER zijn meer dan lezen vraagt.', 'An agent needs VIEW and EXTRACT. EDIT and OWNER are more than reading requires.'), effects: { sec: -2 } },
        ],
        link: 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen',
      },
      {
        type: 'choice',
        from: T('Compliance officer', 'Compliance officer'),
        prompt: T('"Contractcheck vatte drie documenten met Strikt vertrouwelijk samen. De samenvatting op de Legal-site heeft geen label." Hoe kan dat, en wat doe je?', '"Contract check summarised three documents labelled Highly confidential. The summary on the Legal site has no label." How is that possible, and what do you do?'),
        options: [
          { text: T('Content die een agent maakt, erft het label van de bron niet. Richt auto-labeling in op de locaties waar agents schrijven.', 'Content an agent creates does not inherit the source label. Set up auto-labeling on the locations where agents write.'), correct: true, effects: { sec: 1, usr: 0, cmp: 2 },
            feedback: T('Dat is de derde uitzondering op het gebruikersmodel. Wat de agent schrijft, moet je zelf labelen.', 'That is the third exception to the user model. What the agent writes, you have to label yourself.') },
          { text: T('Een fout in Contractcheck: de maker moet het label in de agent instellen', 'A bug in Contract check: the maker has to set the label in the agent'), effects: { sec: 0, usr: -1, cmp: -1 },
            feedback: T('Het is geen fout. Agent-output erft geen label, dat geldt voor elke agent.', 'It is not a bug. Agent output does not inherit a label, that applies to every agent.') },
          { text: T('Niets: een samenvatting is minder gevoelig dan het origineel', 'Nothing: a summary is less sensitive than the original'), effects: { sec: -1, usr: 0, cmp: -2 },
            feedback: T('Een samenvatting van drie vertrouwelijke contracten is vaak nog gevoeliger: alle kernpunten op één pagina.', 'A summary of three confidential contracts is often even more sensitive: all key points on one page.') },
        ],
        link: 'labelen-op-locatie-het-default-label-van-de-bibliotheek-bereikt-nu-ook-de-bestaande-bestanden',
      },
      {
        type: 'multi',
        from: T('Auditor', 'Auditor'),
        prompt: T('"Wat staat er automatisch aan zodra je een agent instance in Agent 365 aanmaakt, en wat moet je zelf regelen?" Kies wat automatisch gebeurt.', '"What is switched on automatically as soon as you create an agent instance in Agent 365, and what do you arrange yourself?" Pick what happens automatically.'),
        hint: T('Het zijn er drie, en het zijn de onderdelen die alleen kijken en vastleggen.', 'There are three, and they are the parts that only look and record.'),
        options: [
          { text: T('Audit van de agentactiviteit', 'Audit of agent activity'), correct: true },
          { text: T('Detectie van gevoelige data via data classification', 'Detection of sensitive data through data classification'), correct: true },
          { text: T('Opname in de Assessments for AI regulations in Compliance Manager', 'Inclusion in the Assessments for AI regulations in Compliance Manager'), correct: true },
          { text: T('DLP-policies', 'DLP policies'), correct: false },
          { text: T('Insider Risk-policies', 'Insider Risk policies'), correct: false },
          { text: T('Retentie van prompts en antwoorden', 'Retention of prompts and responses'), correct: false },
        ],
        feedback: T('Audit, data classification en Compliance Manager staan direct aan. Voor DLP, Insider Risk en retentie neem je de agent instance zelf op, los of via een groep.', 'Audit, data classification and Compliance Manager are on straight away. For DLP, Insider Risk and retention you include the agent instance yourself, on its own or through a group.'),
        link: 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen',
      },
      {
        type: 'order',
        from: T('CISO', 'CISO'),
        prompt: T('Eindbaas: in welke volgorde breng je de agents onder Purview?', 'Final boss: in which order do you bring the agents under Purview?'),
        steps: [
          T('Een aparte beveiligingsgroep maken voor de agent instances', 'Create a separate security group for the agent instances'),
          T('Risky AI usage en AI observability aanzetten om risico te zien', 'Turn on Risky AI usage and AI observability to see risk'),
          T('De eigenaar van elke agent in de DLP-alerting opnemen', 'Include each agent\'s owner in the DLP alerting'),
          T('Pas dan DLP laten blokkeren', 'Only then let DLP block'),
          T('Versleutelde labels nalopen en auto-labeling op de plekken waar agents schrijven', 'Review encrypted labels and set auto-labeling where agents write'),
        ],
        feedback: T('Eerst bewust scopen en zien, dan pas blokkeren met de eigenaar in de lus. De labels en de output van agents sluiten de rij.', 'First scope deliberately and see, then only block with the owner in the loop. The labels and the agents\' output close the list.'),
      },
    ],
  },
];

// Aangekondigd, nog niet gebouwd.
export const UPCOMING = [];

export const LEVEL_BLOGS = {
  1: ['agent-365-wat-je-zonder-licentie-al-hebt-en-wat-de-licentie-toevoegt', 'agents-zijn-de-nieuwe-gebruikers-en-jouw-tenant-is-er-nog-niet-klaar-voor', 'agents-in-purview-een-gebruiker-met-drie-uitzonderingen'],
  4: ['agents-in-purview-een-gebruiker-met-drie-uitzonderingen', 'labelen-op-locatie-het-default-label-van-de-bibliotheek-bereikt-nu-ook-de-bestaande-bestanden', 'agent-365-wat-je-zonder-licentie-al-hebt-en-wat-de-licentie-toevoegt'],
  3: ['prompt-injection-is-geen-modelprobleem-maar-een-permissieprobleem', 'purview-configureert-defender-onderzoekt-de-rolverdeling-die-je-soc-nog-moet-inhalen', 'agents-zijn-de-nieuwe-gebruikers-en-jouw-tenant-is-er-nog-niet-klaar-voor'],
  2: ['copilot-studio-agents-drie-keuzes-van-de-maker-die-je-als-beheerder-vastzet', 'microsoft-365-e7-wat-er-echt-bij-komt-als-je-al-e5-hebt', 'een-label-dat-conditional-access-afdwingt-authentication-context-op-sharepoint-sites'],
};

export const TASK_LINKS = {};

export const STORE = 'techwes-agent-ops-v1';
// Het menu begint bij level 1 (Tenant Admin springt naar het nieuwste level).
export const MENU_START = 0;
export const PATH = '/spel/agents';

// Verwijzing terug naar het Purview-spel, onderaan het menu.
export const OTHER = {
  path: '/spel',
  tag: T('Ook van Techwes', 'Also by Techwes'),
  title: T('Tenant Admin, het Purview-spel', 'Tenant Admin, the Purview game'),
  text: T('Negen levels over DLP, labels, retentie, eDiscovery en Insider Risk.', 'Nine levels on DLP, labels, retention, eDiscovery and Insider Risk.'),
};
