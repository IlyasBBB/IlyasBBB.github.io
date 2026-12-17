import type { Lang, RouteKey } from './site';

type Work = { key: RouteKey; name: string; where: string; big: string; bigLabel: string; facts: string[]; line: string; source: string };
type Situation = { problem: string; answer: string; proof: RouteKey; proofLabel: string };
type Also = { name: string; when: string; text: string; img?: 'forum'; link?: { href: string; label: string } };

export const home: Record<Lang, {
  title: string; description: string; role: string; h1: string; sub: string;
  pills: string[]; ctaWork: string; ctaCv: string;
  workTitle: string; readCase: string; works: Work[];
  situationsTitle: string; situationsIntro: string; situations: Situation[];
  alsoTitle: string; also: Also[];
  contactTitle: string; contactText: string;
}> = {
  fr: {
    title: 'Ilyas Ben Alla, chef de projet SI et data, stage de fin d’études 2027',
    description: "Élève-ingénieur à Centrale Casablanca. Tests automatisés et pilotage d'ERP chez CFL Cargo, applications et agent IA vérifiables. Disponible pour un stage de 5 à 6 mois dès le 8 mars 2027.",
    role: 'Élève-ingénieur, Centrale Casablanca, promotion 2027',
    h1: "Un outil n'est fini que le jour où les gens s'en servent.",
    sub: "Je fais le lien entre ceux qui demandent un outil et ceux qui le construisent. Je recueille le besoin, je le fais livrer et je vérifie qu'il est adopté. Quand il le faut, j'écris le code moi-même, avec de l'IA si elle aide et si je peux contrôler ce qu'elle produit.",
    pills: ['Stage de 5 à 6 mois', 'à partir du 8 mars 2027', 'au Maroc'],
    ctaWork: 'Voir mes travaux',
    ctaCv: 'Télécharger mon CV',
    workTitle: 'Trois travaux',
    readCase: "Lire l'étude de cas",
    works: [
      { key: 'cfl', name: 'CFL Cargo', where: 'ERP de fret ferroviaire, Luxembourg', big: '−65 %', bigLabel: 'de temps de test',
        facts: ['8 mois de stage', '2 rôles'],
        line: "Tests de non-régression automatisés, puis pilotage fonctionnel d'un module, du besoin jusqu'à la mise en production.",
        source: 'Ma mesure : environ 2 h à la main, autour de 40 min une fois automatisée.' },
      { key: 'projex', name: 'ProjeX', where: 'Digital Factory de Cosumar', big: '6', bigLabel: "personnes de l'équipe s'en servaient",
        facts: ['2 versions écartées avant la bonne', '32 tests ajoutés deux ans après'],
        line: 'Une application de suivi des tickets, construite avec ses utilisateurs, puis reprise pour la rendre solide.',
        source: 'Source : README du dépôt et rapport de stage.' },
      { key: 'investmind', name: 'InvestMind', where: "Agent IA d'aide à la décision", big: '8 sur 8', bigLabel: 'analyses sans chiffre ni citation inventés',
        facts: ['2 000 projets réels de la Banque mondiale', 'environ 2 minutes par analyse, sans carte graphique'],
        line: 'Une demande écrite en français devient un classement chiffré, avec ses sources.',
        source: "Source : README du dépôt et rapport d'évaluation de l'agent." },
    ],
    situationsTitle: "Ce qu'on peut me confier",
    situationsIntro: "Six situations que j'ai déjà rencontrées, et ce que j'y ai fait.",
    situations: [
      { problem: '« Chaque nouvelle version casse quelque chose qu’on découvre trop tard. »', answer: "J'ai automatisé les tests de non-régression d'un ERP sans avoir accès à son code. Une campagne prend 65 % de temps en moins.", proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '« Le besoin change à chaque réunion et les développeurs ne savent plus quoi livrer. »', answer: 'Chaque semaine, en comité de projet, je présentais aux développeurs les tâches prioritaires et le besoin derrière chacune, et on tranchait ensemble ce qui pouvait attendre.', proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '« Le suivi du projet est éparpillé, personne n’a la même liste. »', answer: "J'ai lancé et mené le passage de tout le suivi de Microsoft Planner à Jira, qui est devenu l'outil de l'équipe.", proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '« L’outil est en production, mais les utilisateurs font comme avant. »', answer: 'Présentations aux utilisateurs clés à la mise en production, visites sur le terrain, puis réponse directe à leurs demandes d’assistance.', proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '« Notre appli interne marche, mais personne n’ose y toucher. »', answer: "J'ai repris une application deux ans après l'avoir écrite : failles d'accès corrigées, règles déplacées côté serveur, 32 tests, intégration continue.", proof: 'projex', proofLabel: 'ProjeX' },
      { problem: '« On veut de l’IA, à condition qu’elle n’invente rien. »', answer: "Mon agent refuse toute citation qu'il ne retrouve pas mot pour mot dans ses sources, et le code vérifie chaque chiffre qu'il écrit.", proof: 'investmind', proofLabel: 'InvestMind' },
    ],
    alsoTitle: 'Aussi',
    also: [
      { name: 'Site du Forum ECC Entreprises', when: '2024 – 2025', img: 'forum', text: "Le site du forum entreprises de l'école, dont j'étais responsable : espace étudiant avec dépôt de CV et demandes d'entretien, CVthèque pour les entreprises, back-office. Plus de 100 étudiants inscrits. PHP, MySQL.", link: { href: 'https://forum.centrale-casablanca.net', label: 'forum.centrale-casablanca.net' } },
      { name: 'Dataset Analyzer', when: 'mai 2025', text: "Une API REST écrite pour le test technique d'une candidature : on envoie un CSV, on récupère des statistiques, un export Excel et un rapport PDF de graphiques. Reprise en 2026 : 6 bugs corrigés, 14 tests. FastAPI, pandas.", link: { href: 'https://github.com/IlyasBBB/fastapi-dataset-analyzer', label: 'Voir le code' } },
      { name: 'Gestion des déchets, avec LafargeHolcim Maroc', when: 'sept. 2024 – janv. 2025', text: 'Une filière de collecte et de valorisation dimensionnée pour la région Casablanca-Settat, à partir de 1,48 million de tonnes de déchets par an, chiffrée à 668 MDH d’investissement, avec une plateforme web (QR codes sur les conteneurs, points pour les citoyens, capteurs IoT) et sa maquette fonctionnelle.' },
      { name: 'Tatouage invisible d’images', when: '2025', text: 'Reproduire une méthode publiée de tatouage numérique (Alomoush et al., 2023), puis la rendre plus robuste avec un code correcteur d’erreurs, une triple répétition et un entrelacement. Évaluée sur 100 images et 4 attaques (compression JPEG, bruit gaussien, bruit sel et poivre, rotation). Python, OpenCV.' },
    ],
    contactTitle: 'On en parle ?',
    contactText: "Je cherche un stage de fin d'études de 5 à 6 mois, à partir du 8 mars 2027, au Maroc.",
  },
  en: {
    title: 'Ilyas Ben Alla, IT project and data, final-year internship 2027',
    description: 'Engineering student at École Centrale Casablanca. Test automation and ERP project work at CFL Cargo, plus apps and an AI agent whose output can be checked. Available for a 5 to 6-month internship from 8 March 2027.',
    role: 'Engineering student, École Centrale Casablanca, class of 2027',
    h1: "A tool isn't finished until people use it.",
    sub: "I work between the people who ask for a tool and the people who build it. I gather the need, get it delivered and check that it's adopted. When it helps, I write the code myself, with AI if it saves time and I can check what it produces.",
    pills: ['5 to 6-month internship', 'from 8 March 2027', 'in Morocco'],
    ctaWork: 'See my work',
    ctaCv: 'Download my CV',
    workTitle: 'Three pieces of work',
    readCase: 'Read the case study',
    works: [
      { key: 'cfl', name: 'CFL Cargo', where: 'Rail freight ERP, Luxembourg', big: '−65%', bigLabel: 'testing time',
        facts: ['8-month internship', '2 roles'],
        line: 'Automated regression tests, then functional lead on one module, from the first requirement to go-live.',
        source: 'My measurement: about 2 hours by hand, around 40 minutes once automated.' },
      { key: 'projex', name: 'ProjeX', where: "Cosumar's Digital Factory", big: '6', bigLabel: 'people on the team used it',
        facts: ['2 versions scrapped before the right one', '32 tests added two years later'],
        line: 'A ticket-tracking app built with its users, then reworked to make it hold up.',
        source: 'Source: repository README and internship report.' },
      { key: 'investmind', name: 'InvestMind', where: 'AI agent for investment decisions', big: '8 of 8', bigLabel: 'analyses with no invented figure or quote',
        facts: ['2,000 real World Bank projects', 'about 2 minutes per analysis, no GPU'],
        line: 'A request written in plain French becomes a ranked shortlist, with its sources.',
        source: 'Source: repository README and the agent evaluation report.' },
    ],
    situationsTitle: 'What you can hand me',
    situationsIntro: "Six situations I've already dealt with, and what I did.",
    situations: [
      { problem: '“Every new release breaks something we only find out about later.”', answer: 'I automated the regression tests of an ERP without access to its code. A test run now takes 65% less time.', proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '“The requirements change at every meeting and the developers no longer know what to deliver.”', answer: 'Every week, at the project committee, I took the developers through the priority tasks and the need behind each one, and we decided together what could wait.', proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '“Project tracking is scattered and nobody has the same list.”', answer: "I started and led the move of all project tracking from Microsoft Planner to Jira, which became the team's tool.", proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '“The tool is live, but people still work the old way.”', answer: 'Demos for key users at go-live, visits to people in the field, then answering their support requests directly.', proof: 'cfl', proofLabel: 'CFL Cargo' },
      { problem: '“Our internal app works, but nobody dares touch it.”', answer: 'I went back to an app two years after writing it: access flaws fixed, rules moved to the server, 32 tests, continuous integration.', proof: 'projex', proofLabel: 'ProjeX' },
      { problem: '“We want AI, as long as it doesn’t make things up.”', answer: "My agent rejects any quote it can't find word for word in its sources, and the code checks every figure it writes.", proof: 'investmind', proofLabel: 'InvestMind' },
    ],
    alsoTitle: 'Also',
    also: [
      { name: 'ECC Business Forum website', when: '2024–2025', img: 'forum', text: "The site for the school's careers forum, which I was responsible for: a student area for uploading CVs and requesting interviews, a CV library for companies, and a back office. More than 100 students registered. PHP, MySQL.", link: { href: 'https://forum.centrale-casablanca.net', label: 'forum.centrale-casablanca.net' } },
      { name: 'Dataset Analyzer', when: 'May 2025', text: 'A REST API written as the technical test for an internship application: send a CSV file and get back descriptive statistics, an Excel export and a PDF report of charts. Reworked in 2026: 6 bugs fixed, 14 tests. FastAPI, pandas.', link: { href: 'https://github.com/IlyasBBB/fastapi-dataset-analyzer', label: 'See the code' } },
      { name: 'Waste management, with LafargeHolcim Morocco', when: 'Sept. 2024 – Jan. 2025', text: 'A collection and recovery system sized for the Casablanca-Settat region, based on 1.48 million tonnes of waste a year and costed at MAD 668 million of investment, with a web platform (QR codes on bins, points for residents, IoT sensors) and a working mock-up.' },
      { name: 'Invisible image watermarking', when: '2025', text: 'Reproducing a published digital watermarking method (Alomoush et al., 2023), then making it more robust with error-correcting codes, triple repetition and interleaving. Tested on 100 images against 4 attacks (JPEG compression, Gaussian noise, salt-and-pepper noise, rotation). Python, OpenCV.' },
    ],
    contactTitle: 'Shall we talk?',
    contactText: "I'm looking for a 5 to 6-month final-year internship starting on 8 March 2027, in Morocco.",
  },
};
