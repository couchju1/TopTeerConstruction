import { business, contact, location } from './config';

const towns = location.serviceTowns.filter((t) => t !== location.city);
const townList = `${towns.slice(0, -1).join(', ')} and ${towns[towns.length - 1]}`;

export const homeCopy = {
  title: `Remodeling Contractor in ${location.city}, ${location.region} | ${business.name}`,
  description: `Kitchens, bathrooms, basements, additions and decks around Sioux Falls. ${business.owner} bids the job and builds it. Free estimates.`,
  stamp: `Based in ${location.city}, ${location.region}`,
  sub: `Kitchens, baths, basements, additions and decks in ${location.city}, Sioux Falls and the towns around them. You deal with me from the first walk-through to the last screw.`,
  primaryCta: 'Get a free estimate',
  heroAlt: 'Brown plank deck with black-framed railing and a stone outdoor fireplace, looking out over grass and water',
  proof: [
    'Free estimates',
    `Callbacks ${contact.callbackPromise}`,
    `The guy who bids it builds it`,
  ] as [string, string, string],
  servicesLabel: 'Our services',
  servicesHeading: 'Remodels, additions, decks and more',
  beforeAfterHeading: 'One job, start to finish',
  processLabel: 'How a job goes',
  processHeading: 'One person, start to finish',
  steps: [
    {
      title: 'Walk-through',
      body: 'I come out, look at the space and listen to what you want.',
    },
    {
      title: 'Written bid',
      body: 'You get a written price that spells out what is and is not included.',
    },
    {
      title: 'The build',
      body: 'I run the job myself and keep you posted on what is happening each day.',
    },
    {
      title: 'Final walk',
      body: 'We walk it together and I fix anything you are not happy with before I call it done.',
    },
  ],
  introLabel: 'Who you hire',
  introHeading: `Hi, I'm ${business.owner}.`,
  introBody: `I started ${business.name} so the person who bids your job is the person who builds it. No salesman, no hand-off to a crew you never met.`,
  introAlt: `${business.owner} ${business.ownerLastName} of ${business.name}, smiling, in a white company polo`,
  introLink: 'More about me',
  areaLabel: 'Service area',
  areaHeading: 'Where I work',
  areaLink: 'See every town I work in',
  areaBody: `I work within about ${location.radiusMiles} miles of ${location.city}: ${townList}. A little farther out? Call and ask.`,
};
