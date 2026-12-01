import { SuburbRegion } from '../types';

export const PERTH_SERVICE_AREAS: SuburbRegion[] = [
  {
    region: 'Western Suburbs & Coastal',
    description: 'High-exposure coastal homes, glass balustrades, and architectural residences.',
    suburbs: [
      { name: 'Cottesloe', postcode: '6011' },
      { name: 'City Beach', postcode: '6015' },
      { name: 'Floreat', postcode: '6014' },
      { name: 'Claremont', postcode: '6010' },
      { name: 'Nedlands', postcode: '6009' },
      { name: 'Dalkeith', postcode: '6009' },
      { name: 'Subiaco', postcode: '6008' },
      { name: 'Mosman Park', postcode: '6012' },
    ],
  },
  {
    region: 'Northern Suburbs',
    description: 'Family homes, solar panel arrays, and coastal residential corridors.',
    suburbs: [
      { name: 'Scarborough', postcode: '6019' },
      { name: 'Trigg', postcode: '6029' },
      { name: 'Karrinyup', postcode: '6018' },
      { name: 'Hillarys', postcode: '6025' },
      { name: 'Duncraig', postcode: '6023' },
      { name: 'Joondalup', postcode: '6027' },
      { name: 'Mount Lawley', postcode: '6050' },
      { name: 'Innaloo', postcode: '6018' },
    ],
  },
  {
    region: 'Inner Perth & Commercial',
    description: 'Commercial premises, multi-storey offices, and inner-city residences.',
    suburbs: [
      { name: 'Perth CBD', postcode: '6000' },
      { name: 'West Perth', postcode: '6005' },
      { name: 'East Perth', postcode: '6004' },
      { name: 'South Perth', postcode: '6151' },
      { name: 'Como', postcode: '6152' },
      { name: 'Victoria Park', postcode: '6100' },
      { name: 'Leederville', postcode: '6007' },
      { name: 'Northbridge', postcode: '6003' },
    ],
  },
  {
    region: 'Southern & Foothills',
    description: 'Riverfront residences, driveways, gutter maintenance, and commercial sites.',
    suburbs: [
      { name: 'Applecross', postcode: '6153' },
      { name: 'Mount Pleasant', postcode: '6153' },
      { name: 'Melville', postcode: '6156' },
      { name: 'Fremantle', postcode: '6160' },
      { name: 'Attadale', postcode: '6156' },
      { name: 'Willetton', postcode: '6155' },
      { name: 'Canning Vale', postcode: '6155' },
      { name: 'Kalamunda', postcode: '6076' },
    ],
  },
];

export const ALL_PERTH_SUBURBS = PERTH_SERVICE_AREAS.flatMap((group) =>
  group.suburbs.map((suburb) => ({ ...suburb, region: group.region })),
);
