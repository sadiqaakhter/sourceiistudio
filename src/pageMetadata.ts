import { BOOK_PROJECTS, AUTHOR_GUIDE_PATH } from './projectContent';
import { PUBLISHED_BOOKS } from './searchContent';
export const SITE_URL = 'https://sourceiistudio.com';

export const PAGES: Record<string, { title: string; heading: string; description: string; summary: string }> = {
  '/': {
    title: "Children's Book Illustrator Sadiqa Akhter | Source II Studio",
    heading: "Children's Book Illustration",
    description: "Hire Sadiqa Akhter, children’s book illustrator and designer at Source II Studio, for picture book art, character design, covers, and Amazon KDP layouts.",
    summary: "Source II Studio is founded by children's book illustrator Sadiqa Akhter. We help authors and publishers worldwide bring picture books to life with expressive characters, story illustrations, book covers, and publishing layouts.",
  },
  '/services': {
    title: "Children’s Book Design & Illustration | Source II Studio",
    heading: 'Children’s Book Design & Illustration Services',
    description: "Children’s book design and illustration by Source II Studio: picture book artwork, character design, cover design and Amazon KDP formatting for authors.",
    summary: 'Children’s book illustration, character design, book cover design, and Amazon KDP formatting for authors and publishers. Explore creative support from your first sketch to your finished book.',
  },
  '/portfolio': {
    title: "Children's Book Illustration Portfolio | Source II Studio",
    heading: "Children's Book Illustration Portfolio",
    description: "Explore children’s book illustration, watercolor artwork, character design, and published picture books in Sadiqa Akhter’s Source II Studio portfolio.",
    summary: 'Browse our illustration portfolio and creative case studies, or download the studio portfolio to review our artwork.',
  },
  '/about': {
    title: 'About Sadiqa Akhter & the Founders | Source II Studio',
    heading: 'About Source II Studio',
    description: "Meet Sadiqa Akhter, children's book illustrator and founder of Source II Studio, and the team behind our illustration and publishing work.",
    summary: "Source II Studio is founded by children's book illustrator Sadiqa Akhter. Our team supports authors and publishers with character design, picture-book illustrations, covers, and publishing layouts.",
  },
  '/ai-automation': {
    title: 'AI Automation & UGC Video Ads | Source II Studio',
    heading: 'AI Automation',
    description: 'Explore WhatsApp order workflows, CRM follow-ups, voice agents, and short-form UGC ad samples from Source II Studio.',
    summary: 'AI automation for repetitive business tasks and short-form UGC videos for product campaigns.',
  },
  '/coloring-books': {
    title: 'Printable Coloring Books & PDF Downloads | Source II Studio',
    heading: 'Coloring Books',
    description: 'Browse Talewhims printable coloring books in PDF format. Preview sample pages and explore designs to print and color at home.',
    summary: 'Browse printable PDF coloring books by Sadiqa Akhter and preview sample pages.',
  },
  '/ugc-ads': {
    title: 'UGC Video Ads & Product Video Production | Source II Studio',
    heading: 'UGC Video Ads',
    description: 'Explore UGC-style video ads, product demonstrations and short-form video production for brands, e-commerce and social media.',
    summary: 'Discover creator-style video advertising for TikTok, Instagram Reels, YouTube Shorts and paid social campaigns.',
  },
  '/contact': {
    title: "Contact a Children's Book Illustrator | Source II Studio",
    heading: 'Discuss Your Book Project',
    description: 'Hire a children’s book illustrator for your next story. Request a quote from Source II Studio for picture book artwork, character design, covers, and KDP formatting.',
    summary: 'Tell us about your story, intended age group, illustration style, page count, and timeline. Email hello@sourceiistudio.com to discuss your project.',
  },
  ...Object.fromEntries(BOOK_PROJECTS.map(book => [book.path, { title: `${book.title} | Illustration by Sadiqa Akhter`, heading: book.title, description: `Explore ${book.title}: cover illustration by Sadiqa Akhter, character and composition notes, and related children’s book design services.`, summary: `Selected published book cover. Illustrator: Sadiqa Akhter.${book.author ? ` Author: ${book.author}.` : ''}` }])),
  [AUTHOR_GUIDE_PATH]: { title: 'How to Hire a Children’s Book Illustrator | Source II Studio', heading: 'How to Hire a Children’s Book Illustrator', description: 'Learn what to send a children’s book illustrator, what affects your quote, and how to agree on revisions, artwork rights, and final files.', summary: 'Practical advice from Source II Studio to help you prepare your story, choose an illustration style, and discuss your project scope.' },
};

export const STUDIO_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#studio`,
      name: 'Source II Studio',
      url: `${SITE_URL}/`,
      description: PAGES['/'].summary,
      email: 'hello@sourceiistudio.com',
      founder: { '@id': `${SITE_URL}/#sadiqa-akhter` },
      sameAs: [
        'https://www.behance.net/thesadiqaakhter',
        'https://www.linkedin.com/company/sourceiistudio',
        'https://www.instagram.com/sourceiistudio/',
      ],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#sadiqa-akhter`,
      name: 'Sadiqa Akhter',
      jobTitle: "Children's Book Illustrator and Creative Director",
      url: 'https://www.sadiqaakhter.com/',
      worksFor: { '@id': `${SITE_URL}/#studio` },
      sameAs: [
        'https://www.behance.net/thesadiqaakhter',
        'https://www.fiverr.com/sadi86',
        'https://www.amazon.com/author/sadiqaakhter',
      ],
    },
  ],
};


export function getPageSchema(path: string) {
  const page = PAGES[path as keyof typeof PAGES];
  if (!page) return null;
  const url = `${SITE_URL}${path === '/' ? '/' : `${path}/`}`;
  const extra: object[] = [];
  if (path !== '/') extra.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: page.heading, item: url },
  ] });
  if (path === '/portfolio') extra.push(...PUBLISHED_BOOKS.map((book, index) => ({
    '@type': 'Book', '@id': `${url}#book-${index + 1}`, name: book.title,
    image: `${SITE_URL}${book.image}`, illustrator: { '@id': `${SITE_URL}/#sadiqa-akhter` },
    ...(book.author ? { author: { '@type': 'Person', name: book.author } } : {}),
  })));
  return { ...STUDIO_SCHEMA, '@graph': [...STUDIO_SCHEMA['@graph'], {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: page.title,
    description: page.description, about: { '@id': `${SITE_URL}/#studio` },
    ...(path !== '/' ? { breadcrumb: { '@id': `${url}#breadcrumbs` } } : {}),
  }, ...extra] };
}
