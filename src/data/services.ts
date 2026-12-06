import { ServiceItem } from '../types/content';

export const services: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    pillar: 'Build',
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Web Development',
    summary:
      'Production-grade web applications and company websites engineered for speed, semantic accessibility, clean architecture, and low operational fragility.',
    introduction:
      'A public-facing website or web application is often the first technical system a customer, partner, or attacker touches. We build clean, fast, maintainable web software with disciplined markup, strict input boundaries, and deliberate typography.',
    problemStatement:
      'Too many modern websites ship bloated dependency trees, fragile third-party scripts, inconsistent form validation, and sluggish layouts that erode user trust before a conversation even begins.',
    capabilities: [
      'Custom React, TypeScript, and modern full-stack web architecture',
      'Responsive editorial and product interfaces without template bloat',
      'Structured CMS-ready content modeling and clean routing',
      'Defensive form handling, input sanitization, and safe API boundaries',
      'Technical SEO architecture, semantic HTML, and WCAG accessibility',
      'Performance optimization and clean deployment configuration',
    ],
    useCases: [
      'Early-stage startups launching a credible product presence',
      'B2B service firms replacing slow, template-heavy marketing sites',
      'Product teams rebuilding fragile frontends with clean TypeScript',
      'Agencies needing an engineering partner for complex web interfaces',
    ],
    workflow: [
      {
        step: '01',
        title: 'Architecture & Information Design',
        description:
          'Define content models, routes, user journeys, and technical boundaries before writing interface code.',
      },
      {
        step: '02',
        title: 'Component & System Engineering',
        description:
          'Implement modular TypeScript components, responsive layouts, and accessible interactive states.',
      },
      {
        step: '03',
        title: 'Validation, Performance & Security Hygiene',
        description:
          'Verify form validation, HTTP security headers, asset loading, and cross-device rendering.',
      },
      {
        step: '04',
        title: 'Handover & Documentation',
        description:
          'Deliver clean source repositories, deployment notes, and structured data ready for future CMS integration.',
      },
    ],
    deliverables: [
      'Production TypeScript & React codebase',
      'Responsive layouts verified across desktop, tablet, and mobile',
      'Structured content schema ready for headless CMS connection',
      'Technical SEO setup (metadata, OpenGraph, sitemap, robots)',
      'Deployment & security header checklist',
    ],
    tooling: ['TypeScript', 'React', 'Next.js / Vite', 'Tailwind CSS', 'Node.js', 'REST / GraphQL'],
    faqs: [
      {
        question: 'Do you build custom designs or modify pre-built templates?',
        answer:
          'Everything is engineered from scratch to match your brand, content structure, and performance requirements without third-party theme bloat.',
      },
      {
        question: 'Can the site connect to a headless CMS later?',
        answer:
          'Yes. We separate data structures cleanly from presentation components so you can plug in Sanity, Contentful, Supabase, or Strapi without rewriting the UI.',
      },
    ],
  },
  {
    id: 'website-testing',
    number: '02',
    pillar: 'Test',
    slug: 'website-testing',
    title: 'Website Testing & QA',
    shortTitle: 'Website QA',
    summary:
      'Structured functional, cross-browser, responsive, and edge-case quality assurance designed to surface real user-breaking defects before release.',
    introduction:
      'Automated smoke checks confirm whether a page renders, not whether a real customer can complete a workflow under imperfect conditions. We perform thorough manual and structured QA across core user journeys, edge states, and viewports.',
    problemStatement:
      'Rushed releases often leave broken form states, layout collapses on mid-width screens, keyboard traps, silent validation failures, and race conditions in production.',
    capabilities: [
      'End-to-end user flow verification across critical journeys',
      'Cross-browser and responsive viewport testing (desktop, tablet, mobile)',
      'Form validation, boundary input, and error-recovery testing',
      'Accessibility inspection (keyboard navigation, focus order, semantic landmarks)',
      'Regression testing ahead of major product launches',
      'Detailed defect reproduction with screen captures and step-by-step logs',
    ],
    useCases: [
      'SaaS teams preparing for a major release or redesign',
      'Software agencies needing an independent QA pass before client handover',
      'Ecommerce or booking platforms experiencing unexplained drop-offs',
      'Founders seeking objective verification of outsourced development work',
    ],
    workflow: [
      {
        step: '01',
        title: 'Test Plan & Critical Path Mapping',
        description:
          'Identify core workflows, supported browsers/devices, and high-risk interactive components.',
      },
      {
        step: '02',
        title: 'Exploratory & Edge-Case Execution',
        description:
          'Test beyond happy paths using unexpected inputs, interrupted sessions, and varied viewport constraints.',
      },
      {
        step: '03',
        title: 'Defect Triage & Reproduction',
        description:
          'Isolate root triggers, capture clear reproduction steps, and classify severity by user impact.',
      },
      {
        step: '04',
        title: 'Fix Verification',
        description:
          'Re-test resolved tickets to confirm fixes hold without introducing adjacent regressions.',
      },
    ],
    deliverables: [
      'Structured QA findings register ordered by user impact',
      'Exact reproduction steps, environment details, and visual evidence',
      'Accessibility and responsive layout observations',
      'Post-fix regression verification summary',
    ],
    tooling: ['Browser DevTools', 'Playwright', 'Accessibility Inspectors', 'Network Proxies'],
    faqs: [
      {
        question: 'Can you test an existing live or staging website?',
        answer:
          'Yes. We regularly work against staging environments or live production sites under agreed non-destructive testing boundaries.',
      },
      {
        question: 'How do you report issues to our developers?',
        answer:
          'Issues are documented clearly with environment context, exact reproduction steps, expected vs. actual behavior, and severity classification.',
      },
    ],
  },
  {
    id: 'api-testing',
    number: '03',
    pillar: 'Test',
    slug: 'api-testing',
    title: 'API Testing',
    shortTitle: 'API Testing',
    summary:
      'Deep inspection of REST and web APIs covering contract fidelity, malformed payloads, state transitions, rate controls, and authorization boundaries.',
    introduction:
      'Modern web and mobile applications rely on APIs to enforce business rules, manage sessions, and handle sensitive records. When UI controls are bypassed, the API is your actual product boundary.',
    problemStatement:
      'APIs frequently pass standard integration tests while still failing on malformed types, missing object-level authorization checks, inconsistent error leaks, or unexpected state sequences.',
    capabilities: [
      'Endpoint contract, status code, and schema validation testing',
      'Negative testing with malformed payloads, boundary values, and unexpected types',
      'Authentication token lifecycle and session handling inspection',
      'Object-level and role-based authorization boundary checks',
      'Pagination, filtering, and rate-limiting behavior analysis',
      'Error handling review to prevent stack trace or internal metadata exposure',
    ],
    useCases: [
      'Backend teams shipping new B2B or partner-facing REST APIs',
      'SaaS applications with multi-role accounts and tenant boundaries',
      'Mobile-backed APIs requiring independent verification outside the app UI',
      'Pre-release audits of authentication, checkout, or webhook endpoints',
    ],
    workflow: [
      {
        step: '01',
        title: 'Specification & Endpoint Inventory',
        description:
          'Review OpenAPI specs, collections, authentication schemes, and role matrices.',
      },
      {
        step: '02',
        title: 'Functional & Boundary Probing',
        description:
          'Verify expected behavior alongside edge-case inputs, missing fields, and invalid state transitions.',
      },
      {
        step: '03',
        title: 'Access & Logic Verification',
        description:
          'Inspect horizontal and vertical access boundaries across test accounts within authorized scope.',
      },
      {
        step: '04',
        title: 'Engineering Report & Retest',
        description:
          'Deliver reproducible HTTP request/response examples and verify remediations after deployment.',
      },
    ],
    deliverables: [
      'Endpoint coverage summary and behavioral matrix',
      'Reproducible HTTP request and response evidence for every finding',
      'Prioritized remediation guidance for contract and authorization gaps',
      'Verification pass after engineering updates',
    ],
    tooling: ['Burp Suite', 'Postman / Insomnia', 'curl', 'Wireshark', 'OpenAPI'],
    faqs: [
      {
        question: 'What do you need to begin API testing?',
        answer:
          'Typically a staging base URL, API documentation or collection (such as OpenAPI/Postman), test user credentials for relevant roles, and written authorization.',
      },
      {
        question: 'Do you test both functional behavior and security boundaries?',
        answer:
          'Yes. Reliable API testing looks at both schema correctness and whether authorization, rate limits, and business state rules hold under manipulation.',
      },
    ],
  },
  {
    id: 'web-application-security',
    number: '04',
    pillar: 'Secure',
    slug: 'web-application-security',
    title: 'Web Application Security',
    shortTitle: 'App Security',
    summary:
      'Authorized, manual-first security assessments focused on uncovering practical weaknesses in authentication, access control, business logic, and configuration.',
    introduction:
      'Automated vulnerability scanners are noisy and blind to business context. Hexawall Security performs focused, human-led security testing to find real flaws in how your application handles trust, identity, input, and state.',
    problemStatement:
      'Organizations often receive dozens of low-value automated warnings while critical authorization bypasses, chained logic flaws, or misconfigured endpoints go unnoticed.',
    capabilities: [
      'Attack surface enumeration and entry-point mapping',
      'Authentication, password reset, MFA, and session security analysis',
      'Broken access control and privilege escalation testing',
      'Injection, XSS, CSRF, and parser boundary inspection',
      'Business logic abuse and multi-step workflow testing',
      'Security header, CORS, cookie, and server configuration review',
    ],
    useCases: [
      'SaaS companies preparing for enterprise customer security reviews',
      'Startups validating application security prior to public launch',
      'Businesses introducing sensitive workflows like billing or file handling',
      'Engineering teams needing an independent external perspective on trust boundaries',
    ],
    workflow: [
      {
        step: '01',
        title: 'Scoping & Written Authorization',
        description:
          'Define target domains, exclusions, testing windows, and obtain explicit signed authorization.',
      },
      {
        step: '02',
        title: 'Reconnaissance & Threat Mapping',
        description:
          'Map routes, roles, API endpoints, client-side trust assumptions, and sensitive workflows.',
      },
      {
        step: '03',
        title: 'Manual Testing & Exploitation Verification',
        description:
          'Test hypotheses carefully without reckless disruption, validating real impact rather than theoretical noise.',
      },
      {
        step: '04',
        title: 'Clear Reporting & Remediation Support',
        description:
          'Present executive context alongside developer-ready remediation steps and conduct fix verification.',
      },
    ],
    deliverables: [
      'Clear executive summary without inflated severity inflation',
      'Technical vulnerability write-ups with step-by-step reproduction',
      'Practical architectural remediation recommendations',
      'Complimentary verification retest for remediated findings',
    ],
    tooling: ['Burp Suite', 'Nmap', 'Gobuster', 'Wireshark', 'ADB', 'Apktool', 'Frida'],
    faqs: [
      {
        question: 'Do you require written authorization before security testing?',
        answer:
          'Always. Security testing is performed strictly with explicit written authorization from the system owner and within an agreed scope.',
      },
      {
        question: 'What does a Hexawall security report contain?',
        answer:
          'Plain-language executive context, clear risk framing, exact reproduction steps, affected endpoints, and concrete engineering remediation advice.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
