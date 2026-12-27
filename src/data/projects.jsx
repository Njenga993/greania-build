import { FaBolt, FaSolarPanel, FaTint, FaWarehouse } from 'react-icons/fa';
import turkana from '../assets/photos/turkana.webp';
import kakuma from '../assets/photos/kakuma.webp';
import makueni from '../assets/photos/makueni.webp';
import gotOsimbo from '../assets/photos/got-osimbo.webp';
import church from '../assets/photos/church.webp';

// Projects with a real site photo. Add a photo to src/assets/photos,
// import it above, and move a project up from otherProjects.
export const projectsData = [
  {
    slug: 'got-osimbo-seed-bank',
    title: 'Got Osimbo Community Seed Bank',
    type: 'Seed bank',
    image: gotOsimbo,
    alt: 'Earth-plastered seed bank with a blue door and its name formed in raised letters on the wall',
    description: 'A community seed bank with earth-plastered walls and a deep roof overhang. The name is worked into the wall itself.',
    features: [],
  },
  {
    slug: 'mud-houses-initiative',
    title: 'Mud houses initiative',
    type: 'Turkana County',
    image: turkana,
    alt: 'Smooth earth-plastered building with a low roof among trees',
    description: 'Ten mud houses for local families, built from local materials with traditional techniques.',
    features: ['10 family homes', 'Local materials', 'Water harvesting'],
  },
  {
    slug: 'seedbank-project',
    title: 'Turkana seed bank',
    type: 'Turkana County',
    image: kakuma,
    alt: 'Earth-walled building with a covered porch, green shutters and water cans outside',
    description: 'A community seed bank that preserves indigenous seed and supports food security.',
    features: ['Climate-controlled storage', 'Training space', 'Local seed varieties'],
  },
  {
    slug: 'natural-structures',
    title: 'Community building',
    type: 'Makueni County',
    image: makueni,
    alt: 'Red earth-block walls under a new timber roof while builders work on site',
    description: 'Community spaces built with natural materials, photographed with the walls up and the roof going on.',
    features: ['Natural materials', 'Natural ventilation', 'Rainwater collection'],
  },
  {
    slug: 'local-church-interior',
    title: 'Church interior',
    type: 'Interior renovation',
    image: church,
    alt: 'Church stage with red carpeted steps, timber wall panels and strip lighting',
    description: 'Interior renovation and design for a local church.',
    features: ['Custom woodwork', 'Improved acoustics', 'Accessible design'],
  },
];

export const otherProjects = [
  { Icon: FaSolarPanel, title: 'Eco-center, Embu', description: 'A community center built with natural methods and powered by solar.' },
  { Icon: FaBolt, title: 'Rural electrification', description: 'Solar installations and wiring for 50 homes, with training for the community.' },
  { Icon: FaWarehouse, title: 'Community storage facility', description: 'A produce store with climate control, pest management and loading bays.' },
  { Icon: FaTint, title: 'Water harvesting systems', description: 'Rainwater collection, filtration and storage tanks for communities short of water.' },
];
