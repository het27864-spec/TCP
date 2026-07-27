import midnightSari from '@/assets/images/midnight_sari.jpg';
import kurtiFloral from '@/assets/images/kurti_floral.jpg';
import nightwear from '@/assets/images/nightwear.jpg';
import pants from '@/assets/images/pants.jpg';
import rubySari from '@/assets/images/ruby_sari.jpg';

export interface Product {
  id: string;
  name: string;
  category: 'Saris' | 'Kurtis' | 'Nightwear' | 'Pants';
  price: number;
  images: [string, string]; // Primary and hover image
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Midnight Silk Embroidered Sari',
    category: 'Saris',
    price: 249.00,
    images: [
      midnightSari,
      midnightSari
    ],
    description: 'A luxurious midnight blue silk sari featuring intricate silver embroidery. Perfect for evening galas and weddings.',
    fabric: 'Pure Silk',
    sizes: ['Free Size'],
    colors: ['Midnight Blue', 'Deep Maroon'],
    isBestseller: true
  },
  {
    id: '2',
    name: 'Ivory Chiffon Kurti Set',
    category: 'Kurtis',
    price: 129.00,
    images: [
      kurtiFloral,
      kurtiFloral
    ],
    description: 'Breathable chiffon kurti in soft ivory with champagne gold detailing. Includes matching pants.',
    fabric: 'Chiffon',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Rose Gold'],
    isBestseller: true
  },
  {
    id: '3',
    name: 'Rose Gold Satin Sleepwear',
    category: 'Nightwear',
    price: 89.00,
    images: [
      nightwear,
      nightwear
    ],
    description: 'Slip into luxury with our pure satin sleepwear set. Designed for ultimate comfort and elegance.',
    fabric: 'Premium Satin',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Rose Gold', 'Champagne'],
    isBestseller: false
  },
  {
    id: '4',
    name: 'Tailored Wide-Leg Pants',
    category: 'Pants',
    price: 75.00,
    images: [
      pants,
      pants
    ],
    description: 'Chic and comfortable wide-leg pants crafted from breathable linen blend. Perfect for both office and casual wear.',
    fabric: 'Linen Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Ivory'],
    isBestseller: true
  },
  {
    id: '5',
    name: 'Ruby Velvet Banarasi Sari',
    category: 'Saris',
    price: 350.00,
    images: [
      rubySari,
      rubySari
    ],
    description: 'A majestic ruby red sari with traditional banarasi zari work. The ultimate bridal or festive wear.',
    fabric: 'Velvet & Silk',
    sizes: ['Free Size'],
    colors: ['Ruby Red'],
    isBestseller: false
  },
  {
    id: '6',
    name: 'Floral Anarkali Suit',
    category: 'Kurtis',
    price: 95.00,
    images: [
      kurtiFloral,
      kurtiFloral
    ],
    description: 'An elegant anarkali style kurti featuring intricate floral prints in beige and green, paired with mustard pants and a matching dupatta.',
    fabric: 'Cotton Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige/Green'],
    isBestseller: false
  }
];
