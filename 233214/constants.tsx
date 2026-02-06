
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'sushi', name: 'Sushi', icon: 'set_meal', count: 24 },
  { id: 'ramen', name: 'Ramen', icon: 'ramen_dining', count: 18 },
  { id: 'burgers', name: 'Burgers', icon: 'lunch_dining', count: 32 },
  { id: 'noodles', name: 'Noodles', icon: 'dinner_dining', count: 15 },
  { id: 'desserts', name: 'Desserts', icon: 'icecream', count: 10 },
  { id: 'sides', name: 'Sides', icon: 'local_bar', count: 12 },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dragon Roll',
    description: 'Shrimp tempura, cucumber, avocado, unagi sauce, and toasted sesame seeds.',
    price: 16.50,
    oldPrice: 19.99,
    rating: 4.9,
    calories: 420,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkarxe8nGCEO3gtQ2fGfw2crEp99tjXs58I2czkymJNwJLvAa5urP_EVNCmbc0a6RvGbmMP259761I2QvmtzZERQicUYKQWzQNyr_xUZq0Ww0MhVv-zK3EHnnD0TOCM2JcPdOcxLjyYxIryu1KH21IbLGmkLnOa-6Nresm7AQUCh6zz6K3eHxYoaJPblcFsArZzu6emQa3yXmmjbyB7kq2xwtTsowLQso2XsYpQrvDrS12XIocyirYimVhSGQVBKgZR25P0ytOScZK',
    category: 'sushi',
    isChefChoice: true
  },
  {
    id: '2',
    name: 'Spicy Miso Ramen',
    description: 'Rich pork broth, miso paste, spicy chili oil, bamboo shoots, and soft egg.',
    price: 14.95,
    oldPrice: 18.00,
    rating: 4.7,
    calories: 680,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVZ2cyQeH5WH2p4wYSz14SZgVXRVaZWxOOFUT69RFSTF5-uUhFS13gd5pn2skeDJykIox1ymGSrv7WZ2boambgByCc3ZvGxjF5v9qfhzQnSOig1k_2LhMIhozBgfROqL_4_MYrdNaDNsu8b8bN_j9j8OX94Ec9pc7h-WbWDGLhirzgE8uCfy-qyf0NXlfv_eNTAeWif7JvIRMf8zsomXI_cvXqTLZRG3zl9ZG3AyZ9N78FUpIoXpqT3S11XnE7dxyusFYS3zge7inm',
    category: 'ramen',
    isSpicy: true
  },
  {
    id: '3',
    name: 'Ultimate Cheese Burger',
    description: 'Angus beef, aged cheddar, lettuce, tomato, and house secret sauce on brioche.',
    price: 12.50,
    oldPrice: 15.00,
    rating: 4.8,
    calories: 850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJIEmIIMM3uAWWq91DVaFy1aP2TZFCk-5jRpEdTdxT0BwkBRjPASPK4r9UhcGxlZDBNHdJ9oRiZa5T5AT9KSWYqYB3VxI_8Ps5GQjrmIo5GyPrnewq7_lsN5U2VtuOexWdkEXCiUf-XBlJq85g6oCwrTt7_08Veo7AR-2FbtWRgmrzqNeerpaduOWndkXUlX_0Hh8t2r_ApLukr_I9aRDHC0zUnkV_MBRE0LfqYqQyhBTwxJt968H8KmlJVZxvzAkEp4ltPy0PfswA',
    category: 'burgers'
  },
  {
    id: '4',
    name: 'Premium Sashimi',
    description: 'Assorted fresh slices of tuna, salmon, and hamachi served with wasabi.',
    price: 24.00,
    rating: 4.9,
    calories: 280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2Gxp-cvl16OVpKLCUjPii16LGZvhVl5oume--UY9mdhwsUF_aI-CceOVXvhOWlThEUOurnt1dV1w4qnDUsytcnyOu9pEDfLg58w2k8jlcne7NE4891PRg20onT0dR5alJ6DQv3fywywie1j3ubIS8M8GKfsSdeZ_XyqjyohHnHagW-rQj1gxJz8iHEzD8Sk_BfVdkDLjL-oeVpJj6xV4fPWC2XFDnlVIMdVR0FiQ03fBczYmETrVJhPBUXbaTk12Wl6cNDgnF0VmC',
    category: 'sushi'
  },
  {
    id: '5',
    name: 'Mixed Berry Blast',
    description: 'Refreshing blend of blueberries, strawberries, and almond milk.',
    price: 6.50,
    rating: 4.6,
    calories: 190,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0bNwarXI0av45crElYVh7gLSB4hhVyU5E8kQXctQzR8o6TTKwbyqK88_2-U8HSkomuocAM4AINgYeCFkc4pYVViKhcxJXlhDocqyAhQS2qdhyI0NiIccpw1uzZgJYmxKaG5beRIlr_dULpS4GU1ygMYNgIBIHkDPZNM74xnYFPkioCqwfHEs1XHVGQOEUP4YIhYjAHliA-xLDph9ZRBDiUpwqcoBjIy7PAamcX-k-kVLyFLADDpZnkumK6cJtpX2W3j-xq0X-1Zhw',
    category: 'desserts',
    isVegetarian: true
  },
  {
    id: '6',
    name: 'Smoked BBQ Ribs',
    description: 'Slow-smoked baby back ribs with honey bourbon BBQ sauce and slaw.',
    price: 19.99,
    rating: 4.8,
    calories: 1100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT-uxsbpIvjpjRpGWksUCW7J3Lt6WR7DMiWOtQ-lyQYaQk4b_9xP7JqN08JfPeVsZlrYBGedTlwvzpOPLK_OKOJtC1BUvMsBoFM49RuQy6SlbV9bK6G0h3uowMaxwO5MUFthBS6Zs5HUFG84UDZi-5K9zb3cBpkggogy49OULnzWGTlxQsRQ8lzuuE94r82eA1aLT98N12l6NSdjaOSF4pG-ypWfUQZQY9s8vmDEE0OR9RF-n9-oUdfzNsx16g8WMLCR4D4nrpKXck',
    category: 'sides'
  },
  {
    id: '7',
    name: 'Tantanmen Ramen',
    description: 'Creamy spicy broth with minced pork and bok choy.',
    price: 16.00,
    oldPrice: 22.00,
    rating: 5.0,
    calories: 720,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3ZSAvMN-uOTX4PxE6X3ZZsamAa3GHhurgYpjxIg-CHPFz9npW29hj9rg3mAAiUvPtakETmSNpjJ3HSOErHYUJ2AUgjKqMa82HdoOHZQ3QKYgGo1uTuuA0NxBZnhK4B8fLjKmXj6IdD8aWOaT-UVMKSmH891tIhc3bWvXOkAMWmwjM6zvbx4GsXLtfkaVXOSmg1l5BtNp0RI6lsuzYkN9O0hi64DxcISinnBun5H2-zA6S5tlfpo18v6wFKG-g8_jfOUINQ3QWVcuu',
    category: 'ramen',
    isSpicy: true
  },
  {
    id: '8',
    name: 'Spaghetti Carbonara',
    description: 'Traditional Italian pasta with pancetta, egg, and Pecorino Romano.',
    price: 18.00,
    oldPrice: 24.00,
    rating: 4.7,
    calories: 610,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR36K_AbcANkrlZHATmUuOrzlZwBtUbqywRY80sKOMwOpRRFwETw8x3Fu_M3ZTvNStszL3oihVGzn68VbQpulPLReWc2KxCX2aZbNYcq3C8rrO53yM5aLYlyHWv-NaGTzdk3AGphUKgwSfpJDdCm9CqlLMWZ0umRHQ2n19KcqCQ2JaJ1YTHOoDWxotJsTDOUJ4EHp456hLUvuNLmaB-CU4EAQ09BOSKW8aNYu8th-3wzOVE-b8DxvNm9d7QFXGF1jLkn4dN-rpPDtY',
    category: 'noodles'
  }
];
