import { FaqItem } from '../types/content';

export const faqItems: FaqItem[] = [
  {
    id: 'services-provided',
    category: 'Services',
    question: 'What services does Hexawall provide?',
    answer:
      'Hexawall Security focuses on four core disciplines: Website Development, Website Testing & QA, API Testing, and authorized Web Application Security assessments.',
  },
  {
    id: 'international-clients',
    category: 'Engagement',
    question: 'Do you work with international clients?',
    answer:
      'Yes. Hexawall operates remotely and works with startups, product teams, SMBs, and software agencies across the USA, UK, UAE, Europe, and other international regions.',
  },
  {
    id: 'test-existing-website',
    category: 'Testing & Security',
    question: 'Can you test an existing website?',
    answer:
      'Yes. We can evaluate staging or production websites for functional bugs, responsive layout issues, form/validation edge cases, accessibility barriers, and—with explicit authorization—application security weaknesses.',
  },
  {
    id: 'test-apis',
    category: 'Testing & Security',
    question: 'Can you test APIs?',
    answer:
      'Yes. We inspect REST and web APIs for contract accuracy, boundary and malformed payload handling, error leakage, rate limiting, authentication lifecycle issues, and role/object authorization checks.',
  },
  {
    id: 'build-new-website',
    category: 'Services',
    question: 'Can you build a new website?',
    answer:
      'Yes. We design and engineer custom, fast, accessible websites and web applications using modern TypeScript and React architectures—built cleanly without generic template bloat.',
  },
  {
    id: 'typical-project',
    category: 'Engagement',
    question: 'How does a typical project work?',
    answer:
      'Every engagement follows a clear sequence: Discover (context and goals), Define (written scope and timeline), Build or Test (focused execution), Report or Review (clear findings and deliverables), and Improve (re-testing or post-launch refinement).',
  },
  {
    id: 'testing-duration',
    category: 'Engagement',
    question: 'How long does testing take?',
    answer:
      'Duration depends on application size, number of user roles, and endpoint complexity. Focused website QA or targeted API reviews often take several days to two weeks, while broader application assessments are scoped clearly before work begins.',
  },
  {
    id: 'security-report-contents',
    category: 'Testing & Security',
    question: 'What does a security report contain?',
    answer:
      'You receive an executive summary written in plain language, prioritized findings framed by real risk, exact step-by-step reproduction instructions with HTTP/request evidence, and actionable engineering remediation notes.',
  },
  {
    id: 'software-agencies',
    category: 'Engagement',
    question: 'Can you work with software agencies?',
    answer:
      'Yes. We partner directly with software and digital agencies as an independent technical QA, API testing, or pre-launch security review partner before client handoff.',
  },
  {
    id: 'authorization-requirement',
    category: 'Testing & Security',
    question: 'Do you require authorization before security testing?',
    answer:
      'Always. Security testing is performed strictly with explicit written authorization from the system owner and strictly within the agreed technical scope and testing window.',
  },
];
