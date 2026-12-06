import { ArticleItem } from '../types/content';

export const articles: ArticleItem[] = [
  {
    id: 'boundaries-failure',
    number: '01',
    title: 'How Modern Web Applications Fail at the Boundaries',
    slug: 'how-modern-web-applications-fail-at-the-boundaries',
    authorId: 'jishnu-t',
    publishedAt: '2026-11-18',
    category: 'CYBERSECURITY',
    readingTime: '6 min read',
    readingMinutes: 6,
    featured: true,
    coverCaption: 'Boundary model: client validation, transport layer, and server authorization.',
    excerpt:
      'Most web application failures do not happen inside core algorithms. They happen at the seams—where a frontend assumption meets an API, or an authenticated session crosses a role boundary.',
    tags: ['Authentication', 'Authorization', 'Architecture', 'AppSec'],
    relatedSlugs: [
      'testing-apis-beyond-the-happy-path',
      'building-better-validation-into-web-applications',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'When teams review an application for reliability or security, attention naturally gravitates toward visible interfaces or cryptographic primitives. Yet in practical assessments, the defects that matter most rarely involve broken encryption. They live at the boundaries between components.',
      },
      {
        type: 'heading',
        id: 'client-trust-illusion',
        text: '1. The Client Trust Illusion',
      },
      {
        type: 'paragraph',
        text: 'Modern single-page applications handle routing, role-based UI hiding, and form validation directly in the browser. While this improves responsiveness, it often creates a subtle architectural blind spot: teams begin treating UI state as an enforcement layer.',
      },
      {
        type: 'paragraph',
        text: 'Hiding an administrative button or disabling a form input prevents accidental misuse by ordinary visitors, not intentional requests crafted outside the interface. Every client-side constraint must be mirrored—and independently enforced—by the server handling the request.',
      },
      {
        type: 'quote',
        text: 'A boundary that exists only in the browser is a user-experience preference, never a security control.',
      },
      {
        type: 'heading',
        id: 'authorization-drift',
        text: '2. Authorization Drift Across Endpoints',
      },
      {
        type: 'paragraph',
        text: 'Authentication confirms who a caller is; authorization determines what that caller is permitted to touch. As applications grow, authentication middleware is commonly applied globally while resource-level ownership checks remain scattered inside individual handlers.',
      },
      {
        type: 'code',
        language: 'typescript',
        filename: 'authorization-boundary.ts',
        code: `// Fragile: verifies identity only, trusts user-supplied resource ID
app.get('/api/invoices/:invoiceId', requireAuth, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.invoiceId);
  return res.json(invoice);
});

// Explicit boundary: scopes lookup to the authenticated tenant/account
app.get('/api/invoices/:invoiceId', requireAuth, async (req, res) => {
  const invoice = await db.invoices.findFirst({
    id: req.params.invoiceId,
    organizationId: req.user.organizationId,
  });

  if (!invoice) {
    return res.status(404).json({ error: 'Invoice not found' });
  }
  return res.json(invoice);
});`,
      },
      {
        type: 'heading',
        id: 'state-transition-assumptions',
        text: '3. Implicit State Transitions',
      },
      {
        type: 'paragraph',
        text: 'Multi-step flows—such as onboarding, verification, or checkout—frequently rely on the browser navigating from Step A to Step B to Step C in sequence. When endpoints accept Step C directly without verifying that Step B actually completed on the server, workflow integrity breaks down.',
      },
      {
        type: 'list',
        items: [
          'Verify state prerequisites inside the server handler before committing mutations.',
          'Audit secondary endpoints (exports, previews, webhooks) with the same rigor as primary CRUD routes.',
          'Treat unexpected HTTP methods and content types as first-class test cases during QA.',
        ],
      },
      {
        type: 'callout',
        title: 'Practical Takeaway',
        text: 'Before shipping a new feature, list every trust boundary the request crosses—browser, proxy, API gateway, database query—and verify which layer actually enforces each rule.',
      },
    ],
  },
  {
    id: 'testing-apis-beyond-happy-path',
    number: '02',
    title: 'Testing APIs Beyond the Happy Path',
    slug: 'testing-apis-beyond-the-happy-path',
    authorId: 'jishnu-t',
    publishedAt: '2026-11-12',
    category: 'API TESTING',
    readingTime: '5 min read',
    readingMinutes: 5,
    featured: false,
    coverCaption: 'Systematic API verification contrasts expected contracts against edge-case inputs.',
    excerpt:
      'Passing integration suites prove an API works when clients behave politely. Real testing asks what happens when payloads are malformed, replayed, or sent out of order.',
    tags: ['API Testing', 'QA', 'Contracts', 'Edge Cases'],
    relatedSlugs: [
      'how-modern-web-applications-fail-at-the-boundaries',
      'why-qa-and-security-belong-together',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Most API documentation describes the happy path: send the right JSON structure with a valid bearer token and receive a predictable 200 response. Automated contract tests usually follow that exact script. Production traffic rarely does.',
      },
      {
        type: 'heading',
        id: 'type-coercion-and-boundaries',
        text: '1. Malformed Types and Unexpected Shapes',
      },
      {
        type: 'paragraph',
        text: 'When an endpoint expects a string or integer, what happens if a caller sends an array, null, an empty object, or a negative number? Without strict schema parsing at the entry point, loosely typed backends can produce unhandled 500 errors or unexpected query behavior.',
      },
      {
        type: 'code',
        language: 'json',
        filename: 'boundary-payloads.json',
        code: `{
  "valid_expectation": { "quantity": 2, "email": "user@example.com" },
  "negative_probes": [
    { "quantity": -1, "email": "user@example.com" },
    { "quantity": "2", "email": ["user@example.com"] },
    { "quantity": 999999999999, "email": "" }
  ]
}`,
      },
      {
        type: 'heading',
        id: 'error-responses-matter',
        text: '2. Inspecting Error Consistency',
      },
      {
        type: 'paragraph',
        text: 'Error responses reveal a great deal about backend hygiene. Returning full stack traces, SQL syntax fragments, or file system paths leaks internal implementation details. Conversely, returning vague 200 OK responses for failed actions breaks client reliability.',
      },
      {
        type: 'list',
        items: [
          'Check whether missing or invalid fields return clear 400/422 validation errors rather than 500s.',
          'Verify pagination limits so a caller cannot request ten million records with ?limit=10000000.',
          'Confirm rate limiting applies consistently across login, reset, and search endpoints.',
        ],
      },
      {
        type: 'heading',
        id: 'idempotency-and-concurrency',
        text: '3. Retries and Duplicate Requests',
      },
      {
        type: 'paragraph',
        text: 'Mobile clients and flaky networks retry requests automatically. Sending the same POST request twice concurrently is one of the simplest ways to uncover missing idempotency keys and race conditions in state updates.',
      },
    ],
  },
  {
    id: 'building-validation-web-apps',
    number: '03',
    title: 'Building Better Validation Into Web Applications',
    slug: 'building-better-validation-into-web-applications',
    authorId: 'jishnu-t',
    publishedAt: '2026-11-05',
    category: 'WEB DEVELOPMENT',
    readingTime: '5 min read',
    readingMinutes: 5,
    featured: false,
    coverCaption: 'Schema-driven validation keeps client feedback helpful while preserving server authority.',
    excerpt:
      'Good validation serves two masters: it gives real users calm, specific feedback in the interface while protecting backend state from malformed or hostile input.',
    tags: ['Web Development', 'TypeScript', 'Validation', 'UX'],
    relatedSlugs: [
      'testing-apis-beyond-the-happy-path',
      'how-modern-web-applications-fail-at-the-boundaries',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Form validation is frequently treated as an afterthought—a few required attributes added near the end of a sprint. In practice, validation sits at the intersection of user experience, data integrity, and application security.',
      },
      {
        type: 'heading',
        id: 'explicit-schemas',
        text: '1. Validate Shape Before Logic',
      },
      {
        type: 'paragraph',
        text: 'Before business logic inspects a payload, an explicit schema should verify field presence, types, maximum lengths, and allowed value ranges. Whitelisting expected fields prevents unexpected properties from drifting into database updates.',
      },
      {
        type: 'heading',
        id: 'helpful-error-copy',
        text: '2. Design Error States With Respect',
      },
      {
        type: 'paragraph',
        text: 'From a usability perspective, generic "Invalid input" banners force users to guess what went wrong. Tie validation feedback directly to the field that needs attention, preserve valid inputs on failure, and ensure screen readers announce errors via ARIA attributes.',
      },
      {
        type: 'quote',
        text: 'Strict validation on the server and clear error recovery in the UI are not competing goals—they are two halves of reliable software.',
      },
      {
        type: 'list',
        items: [
          'Trim and normalize whitespace predictably rather than rejecting valid copy-pasted inputs.',
          'Set sensible maximum lengths on every text field, including optional comments and URLs.',
          'Disable duplicate form submissions while an async request is already in flight.',
        ],
      },
    ],
  },
  {
    id: 'qa-and-security-together',
    number: '04',
    title: 'Why QA and Security Testing Belong in the Same Conversation',
    slug: 'why-qa-and-security-belong-together',
    authorId: 'jishnu-t',
    publishedAt: '2026-10-28',
    category: 'WEB TESTING',
    readingTime: '4 min read',
    readingMinutes: 4,
    featured: false,
    coverCaption: 'Shared overlap between functional quality assurance and application security.',
    excerpt:
      'Quality assurance asks whether a product works as intended. Security testing asks how it behaves when someone intentionally breaks the rules. Separating them completely leaves blind spots.',
    tags: ['QA', 'Web Testing', 'Process', 'Engineering'],
    relatedSlugs: [
      'testing-apis-beyond-the-happy-path',
      'building-better-validation-into-web-applications',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'In many organizations, QA engineers check layout and user flows while security teams arrive weeks later with an entirely separate checklist. Yet a surprising number of security incidents begin as ordinary functional edge cases that nobody tested.',
      },
      {
        type: 'heading',
        id: 'shared-failure-modes',
        text: '1. Where QA Defects Become Security Gaps',
      },
      {
        type: 'paragraph',
        text: 'Consider a password reset button without rate limiting or a loading-state guard, a file upload widget that validates extensions only in the browser, or an error boundary that renders raw server messages into the DOM. Each of these is simultaneously a quality defect and a security concern.',
      },
      {
        type: 'heading',
        id: 'practical-coordination',
        text: '2. Integrating Both Perspectives Early',
      },
      {
        type: 'paragraph',
        text: 'Bringing a testing and security mindset into design and development saves teams from expensive late-stage rewrites. When developers, testers, and security practitioners share the same vocabulary, fixes address root architecture instead of patching symptoms.',
      },
    ],
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((article) => article.slug === slug);
}

export const articleCategories = [
  'ALL',
  'WEB TESTING',
  'API TESTING',
  'CYBERSECURITY',
  'WEB DEVELOPMENT',
  'ENGINEERING',
  'COMPANY NEWS',
] as const;
