// All website text lives here so it is easy to update in one place.
// Values in [square brackets] are placeholders to be replaced with official info.

export const town = {
  name: 'Masantol',
  officialName: 'Balen ning Masantol',
  province: 'Pampanga',
  motto: 'Kayabe Kabang Bie',
  classification: '2nd-class municipality',
  founded: 1878,
  reinstated: 1907,
  barangays: 26,
  areaKm2: 48.25,
  population: 57990,
  populationYear: 2020,
}

export const quickFacts = [
  { label: 'Founded', value: '1878' },
  { label: 'Barangays', value: '26' },
  { label: 'Land area', value: '48.25 km²' },
  { label: 'Residents (2020)', value: '57,990' },
]

export const taglines = [
  'Masantol: Seafood Capital ng Pampanga!',
  'Taste the Bounty of the River and the Bay — Visit Masantol!',
  'Kayabe Kabang Bie — Sulong Masantol kasama si Mayor Dan Guintu!',
]

export const mayor = {
  name: 'Danilo S. Guintu',
  title: 'Municipal Mayor',
  nickname: 'Mayor Dan Guintu',
  vision:
    'His dream is for Masantol to become one of the most developed municipalities in Pampanga.',
  achievements: [
    {
      title: 'Drug Cleared Municipality',
      text: 'All 26 punong barangays received Drug Cleared Certificates, and Masantol received the Drug Cleared marker for the whole municipality.',
    },
    {
      title: '“Hanging” classrooms for flood-prone schools',
      text: 'He is pushing to build elevated classrooms in flood-prone schools and has asked DepEd Secretary Sonny Angara to fund them.',
    },
    {
      title: 'Healthcare as the next priority',
      text: 'After focusing on infrastructure, the administration turned its priority to healthcare for every Masantoleño.',
    },
    {
      title: '₱600-million bridge to the community hospital',
      text: 'A planned bridge will make the community hospital easier to reach for residents on the left bank of the Pampanga River.',
    },
  ],
  awards: {
    title: 'Gintu ning Balen Awards',
    text: 'The administration runs the Gintu ning Balen Awards, which honor outstanding Masantoleños for their contributions to the town.',
  },
}

export const seafood = {
  intro:
    'Mayor Guintu has said Masantol is recognized as having the highest seafood supply not only in Pampanga but in all of Central Luzon.',
  products: [
    {
      name: 'Sugpo',
      english: 'Prawns',
      text: 'Masantol prawns draw buyers from outside the town and are also exported.',
    },
    {
      name: 'Alimango',
      english: 'Mud crabs',
      text: 'Prized mud crabs that bring in buyers from other towns and are shipped out as exports.',
    },
    {
      name: 'Tabang Talangka',
      english: 'Aligue',
      text: 'Made from fermented crab meat, it is one of Masantol’s best-known export products.',
    },
  ],
}

export const festivals = [
  {
    id: 'seafood-festival',
    name: 'Masantol Seafood Festival',
    when: 'Every May 1',
    text: 'Started by Mayor Guintu in 2014 to show off the town’s seafood. It is held every May 1 and also marks the town’s founding anniversary.',
  },
  {
    id: 'palapat-festival',
    name: 'Palapat Festival',
    when: 'Annual celebration',
    text: 'Promotes products made from palapat (apple mangrove). The plant grows naturally along the Pampanga River coast in Masantol and protects the community from water surges.',
  },
]

export const attractions = [
  {
    name: 'Pampanga River Cruise',
    status: 'Planned',
    text: 'A river cruise on the Pampanga River is being planned so visitors can see the town from the water.',
  },
  {
    name: 'Birdwatching',
    status: 'Every summer',
    text: 'In summer, migratory birds gather along the harbors where the Pampanga River meets Manila Bay.',
  },
]

export const contact = {
  office: 'Municipal Hall of Masantol',
  address: '[Add barangay / street], Masantol, Pampanga, Philippines',
  hours: '[Confirm office hours, e.g. Monday to Friday, 8:00 AM – 5:00 PM]',
  hotline: '[Add official hotline]',
  email: '[Add official email]',
  facebookUrl: '', // e.g. 'https://www.facebook.com/...' — leave empty until confirmed
  mapUrl:
    'https://www.google.com/maps?q=Masantol+Municipal+Hall,+Masantol,+Pampanga&output=embed',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/government', label: 'Government' },
  { to: '/seafood', label: 'Seafood' },
  { to: '/festivals', label: 'Festivals & Tourism' },
  { to: '/contact', label: 'Contact' },
]
