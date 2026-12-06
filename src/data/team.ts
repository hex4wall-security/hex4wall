import { TeamMember } from '../types/content';

export const teamMembers: TeamMember[] = [
  {
    id: 'jishnu-t',
    slug: 'jishnu-t',
    name: 'Jishnu T',
    role: 'Partner · Cybersecurity Practitioner',
    department: 'Equal Partner',
    biography:
      'Independent practitioner focused on web development, structured QA, API testing, and practical web application security.',
    extendedBio:
      'Jishnu co-leads Hexawall Security to bridge the gap between building digital products and scrutinizing how they fail. Rather than treating development, quality assurance, and application security as disconnected handoffs, his work brings engineering clarity and methodical manual testing into a single practice for remote teams worldwide.',
    skills: [
      'Website Development',
      'Website Testing & QA',
      'API Testing',
      'Web Application Security',
      'Vulnerability Analysis',
      'Security Reporting',
    ],
    strengths: [
      'Manual-first application & API security analysis',
      'Bridging engineering architecture with QA verification',
      'Clear, non-alarmist remediation reporting',
    ],
    tools: ['Burp Suite', 'Nmap', 'Wireshark', 'Gobuster', 'TypeScript', 'React'],
    location: 'Remote / Worldwide',
    links: {
      email: 'mailto:hex4wall@gmail.com',
      linkedin: 'https://www.linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    id: 'sourav-ts',
    slug: 'sourav-ts',
    name: 'Sourav TS',
    role: 'Partner · Assistant Surveyor & Jr. Naval Architect',
    department: 'Equal Partner',
    biography:
      'Naval Architecture and Ocean Engineering graduate with over one year of experience in marine classification, vessel survey support, stability calculations, and regulatory compliance documentation.',
    extendedBio:
      'As an equal partner at Hexawall Security, Sourav brings disciplined engineering analysis, technical verification, and standards-based compliance experience. His professional background spans GHS stability assessments, MOSES modelling and load-out analysis for Tension Leg Platform (TLP) transport operations, Bureau Veritas (BV) structural strength reporting, and multi-party coordination with Classification Societies, Flag Administrations, and technical stakeholders.',
    skills: [
      'Hydrostatics & Intact Stability',
      'Offshore & TLP Load-Out Analysis',
      'Structural Strength Calculations',
      'Class & Statutory Compliance (IMO, MARPOL, BV)',
      'Technical Documentation & Manuals',
      'Engineering Verification & Reporting',
    ],
    strengths: [
      'Precision technical calculations & weight estimation',
      'Regulatory documentation & inspection readiness',
      'Stakeholder liaison across classification bodies & clients',
    ],
    tools: ['GHS', 'MOSES', 'NAPA', 'AutoCAD', 'Rhino 3D', 'ProjeCAD', 'Microsoft Excel'],
    location: 'Kerala, India · Remote',
    experience: [
      {
        role: 'Assistant Surveyor / Jr. Naval Architect',
        organization: 'Capital Ship Solutions',
        location: 'Cochin, India',
        period: 'Aug 2025 – Present',
        highlights: [
          'Supported third-party inspection of a Coast Guard passenger ferry and annual barge survey in line with class and statutory requirements.',
          'Developed MOSES models for a Tension Leg Platform (TLP) transport vessel and executed load-out analyses for 16 TLPs across high-tide and low-tide conditions.',
          'Performed EEXI/EEDI efficiency calculations for product tankers, CII assessments across multiple vessel classes, and tonnage and tank capacity calculations.',
          'Prepared Structural Bulwark strength reports to BV rules, preliminary stability booklets, crane/towing stability addenda in GHS, and SMPEP / Procedures & Arrangement manuals.',
          'Coordinated directly with Classification Societies, Flag Administrations, and clients on compliance, certification, and towing-plan approvals.',
        ],
      },
      {
        role: 'Engineering Intern',
        organization: 'Cochin Shipyard Limited',
        location: 'Cochin, India',
        period: 'Jun 2024 – Jul 2024',
        highlights: [
          'Applied vessel loading conditions in NAPA software referencing approved stability loading manuals.',
          'Developed wind-profile curves in AutoCAD to support wind resistance and vessel performance evaluation.',
        ],
      },
    ],
    selectedProjects: [
      {
        title: 'Preliminary Design of Crude Oil Tanker — 45,000 DWT',
        context: 'B.Tech Naval Architecture & Ocean Engineering Final Year Project · Indian Maritime University',
        highlights: [
          'Executed main dimensioning via regression analysis and parent-ship data, generating CAD hull form and lines plans.',
          'Estimated hydrostatics and intact stability in compliance with IMO standards.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.Tech, Naval Architecture and Ocean Engineering',
        institution: 'Indian Maritime University, Visakhapatnam',
        detail: 'CGPA: 8.21 / 10',
      },
    ],
    certifications: [
      {
        title: 'Mandatory Refresher Training & Performance Enhancement Program',
        issuer: 'Capital Register of Shipping (CRS Class)',
        date: 'Nov 2025',
      },
    ],
    languages: ['English', 'Malayalam', 'Hindi'],
    links: {
      email: 'mailto:tssourav244@gmail.com',
      linkedin: 'https://www.linkedin.com/in/souravts',
    },
  },
];

export function getTeamMemberById(id: string): TeamMember | undefined {
  return teamMembers.find((member) => member.id === id);
}

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}
