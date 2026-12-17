export type Lang = 'fr' | 'en';

export const contact = {
  email: 'ilyas.benalla@centrale-casablanca.ma',
  phone: '+212 698 511 285',
  phoneHref: 'tel:+212698511285',
  linkedin: 'https://www.linkedin.com/in/ilyas-ben-alla-b795911a5',
  github: 'https://github.com/IlyasBBB',
};

/** Page equivalents across languages, used by the FR/EN switch and hreflang. */
export const routes = {
  home: { fr: '/', en: '/en/' },
  cfl: { fr: '/travaux/cfl-cargo/', en: '/en/work/cfl-cargo/' },
  projex: { fr: '/travaux/projex/', en: '/en/work/projex/' },
  investmind: { fr: '/travaux/investmind/', en: '/en/work/investmind/' },
  ai: { fr: '/ia/', en: '/en/ai/' },
  about: { fr: '/a-propos/', en: '/en/about/' },
} as const;
export type RouteKey = keyof typeof routes;

/** URL of any work page (case study or project) in a given language. */
export const workUrl = (page: string, lang: Lang) => (lang === 'fr' ? `/travaux/${page}/` : `/en/work/${page}/`);

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    nav: { work: 'Travaux', ai: "L'IA et moi", about: 'À propos', cv: 'CV', other: 'EN', otherLabel: 'English version' },
    cv: '/cv/CV_Ilyas_BEN_ALLA_FR.pdf',
    availability: "Stage de fin d'études de 5 à 6 mois, à partir du 8 mars 2027, au Maroc.",
    footerCv: 'CV en PDF',
    write: "M'écrire",
  },
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', ai: 'AI and me', about: 'About', cv: 'CV', other: 'FR', otherLabel: 'Version française' },
    cv: '/cv/CV_Ilyas_BEN_ALLA_EN.pdf',
    availability: 'A 5 to 6-month final-year internship from 8 March 2027, in Morocco.',
    footerCv: 'CV as a PDF',
    write: 'Email me',
  },
} as const;
