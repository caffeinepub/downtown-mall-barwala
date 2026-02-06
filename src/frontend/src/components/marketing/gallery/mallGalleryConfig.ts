import { getGeneratedAssetUrl } from '@/utils/generatedAssets';

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  images: GalleryImage[];
}

export const mallGalleryConfig: GalleryCategory[] = [
  {
    id: 'main-entry',
    title: 'Main Entry',
    images: [
      {
        src: getGeneratedAssetUrl('0f897776-78c7-4837-8369-fa90114a1e91.jpeg'),
        alt: 'Downtown Mall main entry with elegant architecture',
      },
      {
        src: getGeneratedAssetUrl('2c08b2e0-7190-4cce-99ef-38862b9ecafc.jpeg'),
        alt: 'Main entry facade with brand storefronts',
      },
      {
        src: getGeneratedAssetUrl('2c81f45f-59d5-4d2b-8d7a-67af596dcb99.jpeg'),
        alt: 'Main entry exterior view with parking',
      },
      {
        src: getGeneratedAssetUrl('33e941b0-bc52-4740-a433-4ae20a0c86f4.jpeg'),
        alt: 'Main entry front elevation',
      },
    ],
  },
  {
    id: 'walkthrough',
    title: 'Walkthrough',
    images: [
      {
        src: getGeneratedAssetUrl('37ddc8fc-4eba-4e3f-b30b-102fc1cbfd79.jpeg'),
        alt: 'Interior walkthrough with seating areas',
      },
      {
        src: getGeneratedAssetUrl('4fe41102-4a4b-4a14-8963-178daf2cf71f.jpeg'),
        alt: 'Walkthrough corridor with retail shops',
      },
      {
        src: getGeneratedAssetUrl('50b32760-6979-4417-a71e-84b11b7ec45e.jpeg'),
        alt: 'Walkthrough area with modern design',
      },
      {
        src: getGeneratedAssetUrl('5cc9854c-8a4f-441a-ae02-75309f8296cb.jpeg'),
        alt: 'Walkthrough pathway with landscaping',
      },
    ],
  },
  {
    id: 'parking',
    title: 'Parking',
    images: [
      {
        src: getGeneratedAssetUrl('7e000958-7d64-400c-a13f-a2c5e5858c6c.jpeg'),
        alt: 'Parking area with mall entrance view',
      },
      {
        src: getGeneratedAssetUrl('810665a9-8058-428d-bebb-e95a01727b00.jpeg'),
        alt: 'Parking facility with covered seating',
      },
      {
        src: getGeneratedAssetUrl('8e83b9f3-f268-412f-97fb-a7e803cd32f1.jpeg'),
        alt: 'Parking area with landscaping',
      },
      {
        src: getGeneratedAssetUrl('IMG_8664.jpeg'),
        alt: 'Parking entrance with signage',
      },
    ],
  },
  {
    id: 'cafes',
    title: 'Cafes',
    images: [
      {
        src: getGeneratedAssetUrl('IMG_8665.jpeg'),
        alt: 'Cafe area with outdoor seating',
      },
      {
        src: getGeneratedAssetUrl('b15fe505-f842-4cb0-ad64-eba920addfbe.jpeg'),
        alt: 'Cafe storefronts with brand signage',
      },
      {
        src: getGeneratedAssetUrl('b76c6f68-6d2b-4888-b207-428f7dcba5be.jpeg'),
        alt: 'Cafe dining area with modern design',
      },
    ],
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    images: [
      {
        src: getGeneratedAssetUrl('c98837d3-b47d-48ba-bf3d-fc11fdae344a.jpeg'),
        alt: 'Restaurant area with seating arrangements',
      },
      {
        src: getGeneratedAssetUrl('e0b57426-1868-43db-85f7-f48e6a947391.jpeg'),
        alt: 'Restaurant exterior with brand signage',
      },
    ],
  },
];
