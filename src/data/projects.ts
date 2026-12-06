import { ProjectItem } from '../types/content';

export const projects: ProjectItem[] = [
  {
    id: 'hexawall-studio-architecture',
    slug: 'hexawall-studio-architecture',
    name: 'Hexawall Editorial Web Platform',
    classification: 'Internal Studio Build',
    category: 'DEVELOPMENT',
    categories: ['WEB', 'DEVELOPMENT'],
    services: ['Website Development', 'Technical SEO', 'Accessibility QA'],
    year: '2026',
    shortDescription:
      'Design and engineering of an editorial, CMS-ready TypeScript web platform built without template frameworks or third-party tracker bloat.',
    overview:
      'Built as Hexawall Security’s own digital presence, this project demonstrates how disciplined typography, modular data architecture, and minimal client JavaScript combine into a fast, maintainable web application.',
    challenge:
      'Create a digital studio platform that communicates technical credibility through structure and restraint rather than dark-mode clichés, heavy animation libraries, or rigid template cards.',
    approach:
      'Designed an asymmetric 12-column editorial grid paired with a strongly typed local content layer ready for seamless transition to headless CMS backends such as Sanity or Contentful.',
    scope: [
      'Information architecture and editorial layout system',
      'TypeScript content schema and dynamic routing',
      'Accessible interactive accordions, search, and form validation',
      'Semantic HTML, structured JSON-LD data, and metadata management',
    ],
    technologies: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'Vite'],
    testingMethodology: [
      'Keyboard-only navigation verification across menus, filters, and accordions',
      'Cross-breakpoint layout auditing from 360px mobile to 1440px desktop',
      'Form validation boundary checks and reduced-motion verification',
    ],
    outcome:
      'Delivered as a zero-bloat, fast-loading web architecture serving as the live studio publication and project showcase.',
    lessons: [
      'Separating content schemas early prevents UI rework when integrating external CMS APIs.',
      'Typography and hairline grids carry visual hierarchy better than nested card containers.',
    ],
    relatedSlugs: ['api-boundary-verification-framework', 'web-release-qa-protocol'],
    isReferenceStudy: true,
  },
  {
    id: 'api-boundary-verification-framework',
    slug: 'api-boundary-verification-framework',
    name: 'API Boundary & Authorization Checklist',
    classification: 'Testing Methodology Study',
    category: 'API',
    categories: ['API', 'SECURITY'],
    services: ['API Testing', 'Web Application Security'],
    year: '2026',
    shortDescription:
      'A structured manual verification blueprint for auditing REST APIs beyond schema validation, focusing on role isolation and state integrity.',
    overview:
      'An internal testing methodology developed to standardize how Hexawall inspects REST endpoints for subtle contract gaps, object-level authorization defects, and malformed input handling.',
    challenge:
      'Standard API test suites confirm expected responses for valid requests, leaving multi-role object access, unexpected HTTP verbs, and state-skipping transitions untested.',
    approach:
      'Structured a repeatable four-stage inspection sequence mapping every endpoint against identity context, payload tolerances, error leakage, and rate boundaries.',
    scope: [
      'Endpoint and authentication token inventory',
      'Role-to-endpoint matrix construction',
      'Boundary payload and type coercion checks',
      'Consistent developer-ready HTTP evidence formatting',
    ],
    technologies: ['Burp Suite', 'OpenAPI', 'REST / JSON', 'curl', 'Wireshark'],
    testingMethodology: [
      'Cross-account identifier substitution testing on resource endpoints',
      'Content-Type mismatch and nested JSON boundary validation',
      'Error payload inspection for internal stack or database leaks',
    ],
    outcome:
      'Provides a consistent, transparent assessment structure used across Hexawall API testing engagements.',
    lessons: [
      'Authorization checks must be verified per endpoint and per HTTP method rather than assumed at the router level.',
      'Clear request/response reproduction artifacts drastically reduce developer triage time.',
    ],
    relatedSlugs: ['web-app-surface-assessment-model', 'web-release-qa-protocol'],
    isReferenceStudy: true,
  },
  {
    id: 'web-release-qa-protocol',
    slug: 'web-release-qa-protocol',
    name: 'Pre-Release Web QA Protocol',
    classification: 'Testing Methodology Study',
    category: 'WEB',
    categories: ['WEB', 'DEVELOPMENT'],
    services: ['Website Testing & QA'],
    year: '2026',
    shortDescription:
      'A practical pre-launch verification framework for startups and agencies covering interactive states, forms, edge inputs, and responsive stability.',
    overview:
      'Designed for product teams shipping under tight schedules, this protocol establishes a clear checklist of non-obvious UI, state, and accessibility regressions that automated unit tests miss.',
    challenge:
      'Teams frequently discover broken mobile drawers, clipped typography, double-submit race conditions, or silent API failures only after customers report them.',
    approach:
      'Combined structured exploratory sessions with boundary-value testing across forms, routing edge cases, and assistive keyboard flows.',
    scope: [
      'Responsive viewport integrity checks across major breakpoints',
      'Form validation, double-submission, and network error handling',
      'Client routing, 404 handling, and empty/loading state verification',
      'Keyboard focus management and contrast compliance',
    ],
    technologies: ['Browser DevTools', 'Playwright', 'WCAG AA Guidelines', 'HTTP Proxies'],
    testingMethodology: [
      'Throttled network simulation to observe loading and retry states',
      'Boundary string, whitespace, and special-character form submission tests',
      'Keyboard-only tab traversal across interactive dialogs and accordions',
    ],
    outcome:
      'Forms the baseline QA checklist applied during Hexawall Website Testing engagements.',
    lessons: [
      'Empty states and error recovery paths are where most rushed frontend implementations break.',
      'Testing on real narrow viewports exposes horizontal overflow issues invisible in desktop dev tools.',
    ],
    relatedSlugs: ['hexawall-studio-architecture', 'api-boundary-verification-framework'],
    isReferenceStudy: true,
  },
  {
    id: 'web-app-surface-assessment-model',
    slug: 'web-app-surface-assessment-model',
    name: 'Practical Web Application Security Model',
    classification: 'Security Methodology Study',
    category: 'SECURITY',
    categories: ['SECURITY', 'WEB', 'API'],
    services: ['Web Application Security'],
    year: '2026',
    shortDescription:
      'An authorized manual assessment structure prioritizing business-critical trust boundaries, authentication mechanics, and actionable remediation.',
    overview:
      'Built to counter noisy automated scan reports, this assessment model organizes manual security review around real architectural risk rather than alert volume.',
    challenge:
      'Founders and engineering leads often struggle to separate genuine exploitability from generic scanner warnings that waste sprint capacity.',
    approach:
      'Framed testing around explicit threat modeling of authentication, session storage, access control, configuration, and multi-step business logic.',
    scope: [
      'Attack surface discovery and entry-point cataloging',
      'Authentication, session lifecycle, and recovery flow review',
      'Server configuration, CORS, and security header evaluation',
      'Plain-language remediation reporting and verification retest',
    ],
    technologies: ['Burp Suite', 'Nmap', 'Gobuster', 'HTTP/TLS Analysis'],
    testingMethodology: [
      'Manual inspection of state-changing requests and anti-CSRF protections',
      'Cookie flag, CORS origin reflection, and transport header verification',
      'Workflow step-order manipulation against multi-step actions',
    ],
    outcome:
      'Guides every authorized Web Application Security review delivered by Hexawall Security.',
    lessons: [
      'Context-aware manual testing catches logic and access issues that automated scanners cannot reason about.',
      'Actionable remediation notes matter just as much as finding the issue itself.',
    ],
    relatedSlugs: ['api-boundary-verification-framework', 'hexawall-studio-architecture'],
    isReferenceStudy: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
