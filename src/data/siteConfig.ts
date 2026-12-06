export const siteConfig = {
  brandName: 'HEXAWALL SECURITY',
  shortName: 'HEXAWALL',
  tagline: 'BUILD. TEST. SECURE.',
  availability: 'Available for select projects',
  location: 'Remote / Worldwide',
  disciplines: 'Web / API / Security',
  established: 'Est. 2026',
  targetMarkets: ['USA', 'UK', 'UAE', 'Europe', 'International / Remote'],
  contactEmail: 'hex4wall@gmail.com',
  social: {
    linkedin: 'https://www.linkedin.com',
    github: 'https://github.com',
  },
  navLinks: [
    { label: 'Services', to: '/services' },
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Insights', to: '/insights' },
  ],
  footerLinks: {
    studio: [
      { label: 'Services', to: '/services' },
      { label: 'Work', to: '/work' },
      { label: 'About', to: '/about' },
      { label: 'Team', to: '/team' },
      { label: 'Insights', to: '/insights' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', to: '/contact' },
    ],
    legal: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Engagement', to: '/terms' },
    ],
  },
  copyright: '© 2026 Hexawall Security. All rights reserved.',
  principles: [
    {
      number: '01',
      title: 'Clarity',
      description:
        'No unnecessary technical language. No unclear scope. No mystery around what is being built, tested, or delivered.',
    },
    {
      number: '02',
      title: 'Precision',
      description:
        'Testing should produce useful findings and reproducible steps, not a pile of meaningless automated alerts.',
    },
    {
      number: '03',
      title: 'Security',
      description:
        'Security should be integrated into the product lifecycle from architecture to release rather than treated as decoration.',
    },
    {
      number: '04',
      title: 'Communication',
      description:
        'Clients should understand what was found, why it matters operationally, and exactly what to do next.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Discover',
      summary: 'Context, system boundaries, and real constraints.',
      description:
        'We examine what the application does, how users interact with it, where sensitive state lives, and what failure would actually cost your business.',
    },
    {
      number: '02',
      title: 'Define',
      summary: 'Written scope, authorization, and test boundaries.',
      description:
        'Every engagement begins with explicit scope, technical requirements, environment access rules, and signed authorization where security testing applies.',
    },
    {
      number: '03',
      title: 'Build / Test',
      summary: 'Focused engineering and manual adversarial review.',
      description:
        'Whether developing a resilient web product or inspecting an existing API and interface, work happens methodically against real user flows and edge cases.',
    },
    {
      number: '04',
      title: 'Report',
      summary: 'Reproducible evidence and prioritized remediation.',
      description:
        'Findings are documented in plain engineering language with reproduction steps, architectural context, and practical fixes—never raw scanner dumps.',
    },
    {
      number: '05',
      title: 'Improve',
      summary: 'Verification re-testing and durable hardening.',
      description:
        'After fixes are shipped, we verify patches and help teams close root causes so the same class of issue does not return in the next release.',
    },
  ],
  securityFocusAreas: [
    'Attack surface mapping',
    'Authentication flows',
    'Authorization & role boundaries',
    'Input validation & parsing',
    'API exposure & object access',
    'Environment & server configuration',
    'Business logic edge cases',
    'Security headers & transport policy',
    'Session & access control',
  ],
  technicalCapabilities: [
    'Web Application Security',
    'API Testing',
    'Network Security',
    'Authentication & Authorization',
    'Security Assessment',
    'Manual Testing',
    'Vulnerability Analysis',
    'Security Reporting',
  ],
  tooling: [
    'Nmap',
    'Burp Suite',
    'Metasploit',
    'Wireshark',
    'Gobuster',
    'ADB',
    'Apktool',
    'Frida',
  ],
};
