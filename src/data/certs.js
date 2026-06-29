/**
 * THE COLLECTION
 * ------------------------------------------------------------
 * Single source of truth for the cert vault.
 * When you earn a new cert: flip `earned` to true, fill in the
 * date, and the counter + card state update automatically.
 */
export const certs = [
  {
    id: 'CISM',
    type: 'certification',
    name: 'Certified Information Security Manager',
    issuer: 'ISACA',
    earned: false,
    date: null,
    note: 'Security management, risk governance, and incident response.',
  },
  {
    id: 'CISA',
    type: 'certification',
    name: 'Certified Information Systems Auditor',
    issuer: 'ISACA',
    earned: false,
    date: null,
    note: 'IS audit, control, and assurance.',
  },
  {
    id: 'CRISC',
    type: 'certification',
    name: 'Certified in Risk and Information Systems Control',
    issuer: 'ISACA',
    earned: false,
    date: null,
    note: 'Enterprise IT risk management.',
  },
  {
    id: 'GCC',
    type: 'certificate',
    name: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    earned: true,
    date: '2023',
    note: 'Foundations of security operations, networks, Linux, SQL, SIEM tooling.',
    credlyUrl: 'https://www.credly.com/badges/b3737de6-0859-408d-b7a8-2e46d5ff59ba/linked_in_profile',
  },
]

export const contacts = [
  {
    label: 'Email',
    value: 'armandangelo.barrios@gmail.com',
    href: 'mailto:armandangelo.barrios@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: '/in/armandbarrios/',
    href: 'https://www.linkedin.com/in/armandbarrios/',
  },
]
