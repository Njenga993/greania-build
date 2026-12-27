import { FaBolt, FaGraduationCap, FaRoad, FaTint, FaWarehouse } from 'react-icons/fa';
import turkana from '../assets/photos/turkana.webp';
import kakuma from '../assets/photos/kakuma.webp';
import makueni from '../assets/photos/makueni.webp';
import stoneHouse from '../assets/photos/stone-house.webp';
import church from '../assets/photos/church.webp';

// A service shows its photo, or its icon when there is no real photo yet.
// The slug is the link target: /services#mud-house-construction
export const serviceGroups = [
  {
    title: 'Buildings',
    services: [
      {
        slug: 'mud-house-construction',
        image: turkana,
        title: 'Mud house construction',
        description: 'Affordable homes built with local soil and traditional techniques. Thick earth walls stay cool in the day and warm at night.',
        highlights: ['Local materials', 'Comfortable indoor temperature', 'Traditional methods'],
      },
      {
        slug: 'seedbank-development',
        image: kakuma,
        title: 'Seed bank development',
        description: 'Storage buildings that keep indigenous seed cool, dry and safe from pests, with room to train farmers.',
        highlights: ['Climate control', 'Pest management', 'Training space'],
      },
      {
        slug: 'natural-building',
        image: makueni,
        title: 'Natural building',
        description: 'Community spaces built with bamboo, earth and locally sourced timber.',
        highlights: ['Bamboo construction', 'Earth building', 'Natural ventilation'],
      },
      {
        slug: 'stone-houses',
        image: stoneHouse,
        title: 'Stone houses',
        description: 'Family homes in cut stone block, finished with plaster, paint, steel windows and lighting.',
        highlights: ['Stone block walls', 'Steel windows', 'Full finishing'],
      },
    ],
  },
  {
    title: 'Community infrastructure',
    layout: 'four',
    services: [
      {
        slug: 'community-storage',
        Icon: FaWarehouse,
        title: 'Community storage',
        description: 'Stores for farm produce, built to cut post-harvest losses.',
        highlights: ['Climate control', 'Loading bays', 'Security features'],
      },
      {
        slug: 'water-harvesting-systems',
        Icon: FaTint,
        title: 'Water harvesting systems',
        description: 'Rainwater collection and storage for homes and communities where water is scarce.',
        highlights: ['Rainwater collection', 'Filtration', 'Storage tanks'],
      },
      {
        slug: 'rural-electrification',
        Icon: FaBolt,
        title: 'Rural electrification',
        description: 'Electrical systems for homes and facilities in remote areas.',
        highlights: ['Solar installations', 'Grid connections', 'Community training'],
      },
      {
        slug: 'small-scale-infrastructure',
        Icon: FaRoad,
        title: 'Small-scale infrastructure',
        description: 'Footbridges, pathways and public spaces that connect communities.',
        highlights: ['Footbridges', 'Community centers', 'Public spaces'],
      },
    ],
  },
  {
    title: 'Renovation and training',
    layout: 'pair',
    services: [
      {
        slug: 'sacred-space-renovation',
        image: church,
        title: 'Sacred space renovation',
        description: 'Renovation and interior design for churches and other places of worship.',
        highlights: ['Acoustics', 'Accessible design', 'Custom woodwork'],
      },
      {
        slug: 'skills-training',
        Icon: FaGraduationCap,
        title: 'Skills training',
        description: 'Hands-on construction training that leaves practical building skills in the community.',
        highlights: ['Apprenticeships', 'Tool provision', 'Certification'],
      },
    ],
  },
];

export const servicesData = serviceGroups.flatMap((group) => group.services);

export const processSteps = [
  { title: 'Free consultation', text: 'We visit the site and talk through what you need, your budget and your goals.' },
  { title: 'Planning and design', text: 'You get a design, a quote and a timeline to approve before work starts.' },
  { title: 'Construction', text: 'Our team builds, supervises the site, and sends you photos and progress reports.' },
  { title: 'Handover', text: 'We hand over the finished building and show you how to look after it.' },
];

export const faqs = [
  { q: 'How long does a project take?', a: 'Renovations usually take 2 to 6 weeks, new homes 3 to 12 months, and commercial buildings 6 to 24 months. You get a timeline for your own project at the consultation.' },
  { q: 'How do I get a quote?', a: 'Send the quote form, call or message us on WhatsApp. The first consultation is free.' },
  { q: 'Can you work within my budget?', a: 'Tell us your budget at the start and we will plan the design and materials around it.' },
  { q: 'Will I get updates during construction?', a: 'Yes. We send regular photos and progress reports until handover.' },
  { q: 'Where do you work?', a: 'Our office is in Gilgil, Nakuru County. We build in Nakuru, Nairobi, Kiambu, Kajiado and Machakos, and take on projects across Kenya.' },
];
