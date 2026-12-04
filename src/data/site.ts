// Site-wide settings. Most everyday edits (numbers, links, roles) happen here.

export const site = {
  name: '1 Thing Against Racism',
  description:
    '1 Thing, a non-profit dedicated to combating Anti-Asian Hate, was founded by Li Ma, a Technical Lead Manager at Google.',
  url: 'https://www.1thing.org',
  email: 'info@1thing.org',
  donateUrl: 'https://www.zeffy.com/en-US/donation-form/db8063f1-309d-4df7-a1a1-1a60c28fec49',
  googleAnalyticsId: 'G-0GVEVQC6V3',
  // Where the contact, newsletter and volunteer forms are sent.
  // Create a free form at https://formspree.io and paste its URL here,
  // e.g. 'https://formspree.io/f/abcdwxyz'. Empty = forms show a "not connected" note.
  formEndpoint: '',
  copyrightYear: 2025,
};

export const nav = [
  { label: 'Our Projects', href: '/#our-projects' },
  { label: 'About 1 Thing', href: '/#about-1-thing' },
  { label: 'Take Actions', href: '/#take-actions' },
  { label: 'Join Us', href: '/#join-us' },
  { label: 'Contact Us', href: '/#contact-us' },
];

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/1-thing-org', icon: 'linkedin' },
  { label: 'Facebook', href: 'https://www.facebook.com/people/One-Thing-Org/100081311228444/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/1thingorg/', icon: 'instagram' },
  { label: 'Email', href: 'mailto:info@1thing.org', icon: 'mail' },
] as const;

export const impact = {
  fundsDistributed: '$72,494',
  volunteers: '100+',
  victimsSupported: '19',
  incidentsDocumented: '900+',
  // Shown on the Victim Support Fund page
  victimsHelpedFundPage: '15 Victims',
};

export const openRoles = [
  { title: 'Social Media Coordinator', description: 'Help us spread the word and engage with our community online.' },
  { title: 'Event Organizer', description: 'Plan and execute impactful events that bring people together.' },
  { title: 'Content Writer', description: 'Share our stories and inspire action through powerful words.' },
];

// Mobile app store links. Leave a link empty ('') to hide that button.
export const apps = {
  tracker: {
    appStore: 'https://apps.apple.com/us/app/anti-asian-hate-crime-tracker/id6504161404',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.onething.hatecrimetracker',
  },
  together: {
    // iOS app (Apple ID 6605920560) isn't public on the App Store yet; add
    // 'https://apps.apple.com/app/id6605920560' here once it is released.
    appStore: '',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.onething.together',
  },
};
