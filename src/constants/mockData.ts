import type { Product, Category, Review, Coupon } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-brownies',
    name: 'Brownies',
    description: 'Fudgy, dense, and rich chocolate squares topped with gourmet ingredients.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-bento-cakes',
    name: 'Bento Cakes',
    description: 'Miniature luxury lunchbox cakes, perfect for intimate celebrations.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-glass-cakes',
    name: 'Glass Cakes',
    description: 'Decadent layered desserts beautifully served in crystal-clear glass jars.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-cupcakes',
    name: 'Cupcakes',
    description: 'Fluffy sponge bases topped with swirls of handcrafted buttercream.',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-donuts',
    name: 'Donuts',
    description: 'Artisanal yeast-raised ring pastries glazed to perfection.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-cookies',
    name: 'Cookies',
    description: 'Soft-baked, chewy cookies loaded with premium chocolate chunks.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-cold-coffees',
    name: 'Cold Coffees',
    description: 'Crafted espresso shots poured over ice and premium flavored syrups.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'cat-drinks',
    name: 'Signature Drinks',
    description: 'Chilled creamy milkshakes, fresh fruit smoothies, and iced chocolates.',
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&q=80&w=600',
  },
];

export const PRODUCTS: Product[] = [
  // Cakes (General category, subcategorized under Bento Cakes or special order items)
  {
    id: 'p-chocolate-cake',
    name: 'Belgian Chocolate Cake',
    description: 'Rich layers of dark chocolate sponge enveloped in silky Belgian chocolate ganache.',
    price: 24.99,
    rating: 4.9,
    category: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Belgian Cocoa', 'Heavy Cream', 'Organic Flour', 'Butter', 'Madagascar Vanilla'],
    nutritionalInfo: { calories: 340, fat: '18g', carbs: '42g', protein: '4g' }
  },
  {
    id: 'p-vanilla-cake',
    name: 'Classic Madagascar Vanilla Cake',
    description: 'Light, moist sponge layers infused with pure Madagascar vanilla bean buttercream.',
    price: 21.99,
    rating: 4.7,
    category: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Madagascar Vanilla Bean', 'Flour', 'Sugars', 'Cage-free Eggs', 'Buttercream'],
    nutritionalInfo: { calories: 290, fat: '12g', carbs: '38g', protein: '3g' }
  },
  {
    id: 'p-red-velvet',
    name: 'Royal Red Velvet Cake',
    description: 'Crimson cocoa sponge cake layers paired beautifully with rich vanilla cream cheese frosting.',
    price: 26.99,
    rating: 4.8,
    category: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Premium Cocoa', 'Cream Cheese', 'Organic Buttermilk', 'Vanilla Extract'],
    nutritionalInfo: { calories: 310, fat: '15g', carbs: '40g', protein: '4g' }
  },
  
  // Bento Cakes
  {
    id: 'p-bento-birthday',
    name: 'Birthday Bento Cake',
    description: 'Perfect miniature cake with colorful sprinkles and a hand-piped "Happy Birthday" greeting.',
    price: 14.99,
    rating: 4.9,
    category: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Vanilla Sponge', 'Sprinkles', 'Buttercream Frosting', 'Strawberry Jam Filling'],
    nutritionalInfo: { calories: 220, fat: '10g', carbs: '30g', protein: '2g' }
  },
  {
    id: 'p-bento-custom',
    name: 'Customized Bento Cake',
    description: 'Create your own design. Choose colors and custom text to surprise your loved ones.',
    price: 16.99,
    rating: 4.8,
    category: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Customized Sponge', 'Cream Filling', 'Premium Buttercream Fondant'],
    nutritionalInfo: { calories: 240, fat: '11g', carbs: '32g', protein: '2g' }
  },

  // Brownies
  {
    id: 'p-fudge-brownie',
    name: 'Classic Fudge Brownies',
    description: 'Extremely rich and chewy chocolate brownies with a crispy, crinkly top crust.',
    price: 4.99,
    rating: 4.8,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Dark Chocolate Blocks', 'Unsalted Butter', 'Brown Sugar', 'Dutch Cocoa Powder'],
    nutritionalInfo: { calories: 180, fat: '9g', carbs: '22g', protein: '2g' }
  },
  {
    id: 'p-walnut-brownie',
    name: 'Caramel Walnut Brownies',
    description: 'Rich fudge brownie loaded with toasted walnuts and drizzled with signature salted caramel.',
    price: 5.49,
    rating: 4.6,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Fudge Base', 'California Walnuts', 'Handmade Salted Caramel', 'Sea Salt'],
    nutritionalInfo: { calories: 210, fat: '12g', carbs: '24g', protein: '3g' }
  },
  {
    id: 'p-nutella-brownie',
    name: 'Stuffed Nutella Brownie',
    description: 'Thick chocolate brownie filled with a generous, gooey layer of hazelnut Nutella spread.',
    price: 5.99,
    rating: 4.9,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1624353335555-44bb32670f5e?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Gourmet Chocolate', 'Nutella Hazelnut Spread', 'Sea Salt', 'Farm Eggs'],
    nutritionalInfo: { calories: 230, fat: '14g', carbs: '26g', protein: '3g' }
  },

  // Glass Cakes
  {
    id: 'p-glass-lotus',
    name: 'Lotus Biscoff Glass Cake',
    description: 'Layers of Lotus Biscoff cookie spread, crushed biscuits, and airy whipped white chocolate cream.',
    price: 6.99,
    rating: 4.9,
    category: 'Glass Cakes',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Lotus Biscoff Crumbs', 'Biscoff Paste', 'Sweet Cream Cheese', 'Vanilla Sponge'],
    nutritionalInfo: { calories: 380, fat: '20g', carbs: '45g', protein: '4g' }
  },
  {
    id: 'p-glass-oreo',
    name: 'Cookies & Cream Oreo Glass Cake',
    description: 'Alternating layers of crushed Oreo biscuits and smooth cookies-and-cream cheesecake mousse.',
    price: 6.49,
    rating: 4.7,
    category: 'Glass Cakes',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Oreo Cookie Crust', 'Cheesecake Mousse', 'Dark Chocolate Drizzle'],
    nutritionalInfo: { calories: 350, fat: '17g', carbs: '41g', protein: '3g' }
  },
  {
    id: 'p-glass-chocolate',
    name: 'Triple Chocolate Glass Cake',
    description: 'A decadent combination of dark chocolate, milk chocolate, and white chocolate mousse layers.',
    price: 6.79,
    rating: 4.8,
    category: 'Glass Cakes',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Dark Chocolate Mousse', 'Milk Chocolate Creme', 'White Chocolate Foam', 'Cocoa Dust'],
    nutritionalInfo: { calories: 360, fat: '19g', carbs: '40g', protein: '4g' }
  },

  // Cupcakes
  {
    id: 'p-cupcake-chocolate',
    name: 'Belgian Chocolate Cupcake',
    description: 'Fluffy chocolate sponge topped with a rich swirl of dark chocolate fudge icing.',
    price: 3.49,
    rating: 4.8,
    category: 'Cupcakes',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Cocoa Powder', 'Buttercream Fudge', 'Chocolate Shavings', 'Fresh Milk'],
    nutritionalInfo: { calories: 150, fat: '7g', carbs: '18g', protein: '2g' }
  },
  {
    id: 'p-cupcake-vanilla',
    name: 'French Vanilla Cupcake',
    description: 'Light golden sponge cupcake topped with classic whipped vanilla bean buttercream.',
    price: 3.29,
    rating: 4.6,
    category: 'Cupcakes',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=600',
    ingredients: ['French Vanilla Extract', 'Flour', 'Butter', 'Organic Sugar'],
    nutritionalInfo: { calories: 140, fat: '6g', carbs: '17g', protein: '1.5g' }
  },
  {
    id: 'p-cupcake-strawberry',
    name: 'Strawberry Velvet Cupcake',
    description: 'Fresh strawberry-infused sponge topped with strawberry cream cheese frosting.',
    price: 3.59,
    rating: 4.7,
    category: 'Cupcakes',
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Organic Strawberries', 'Cream Cheese', 'Beet Extract (Color)', 'Whipped Cream'],
    nutritionalInfo: { calories: 155, fat: '7g', carbs: '19g', protein: '2g' }
  },

  // Donuts
  {
    id: 'p-donut-chocolate',
    name: 'Fudge Glazed Chocolate Donut',
    description: 'Soft yeast-raised donut topped with rich dark chocolate fudge glaze and gold sprinkles.',
    price: 2.99,
    rating: 4.7,
    category: 'Donuts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Yeast Dough', 'Dark Chocolate Glaze', 'Edible Gold Sprinkles'],
    nutritionalInfo: { calories: 210, fat: '9g', carbs: '28g', protein: '3g' }
  },
  {
    id: 'p-donut-glazed',
    name: 'Classic Honey-Glazed Donut',
    description: 'Extremely soft, pillowy donut dipped in a sweet, shell-hardened honey glaze.',
    price: 2.49,
    rating: 4.5,
    category: 'Donuts',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Fluffy Yeast Base', 'Honey', 'Powdered Sugar', 'Butter'],
    nutritionalInfo: { calories: 180, fat: '7g', carbs: '25g', protein: '2g' }
  },
  {
    id: 'p-donut-filled',
    name: 'Custard Filled Boston Donut',
    description: 'Donut stuffed with creamy vanilla custard, topped with a smooth layer of chocolate ganache.',
    price: 3.29,
    rating: 4.8,
    category: 'Donuts',
    image: 'https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Yeast Dough', 'Vanilla Custard', 'Chocolate Ganache Wrapper'],
    nutritionalInfo: { calories: 240, fat: '10g', carbs: '31g', protein: '4g' }
  },

  // Cookies
  {
    id: 'p-cookie-chip',
    name: 'Classic Chocolate Chip Cookie',
    description: 'Thick, soft-baked cookie with crispy edges, gooey center, loaded with chocolate chips.',
    price: 2.49,
    rating: 4.8,
    category: 'Cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Semi-sweet Chocolate Chips', 'Brown Sugar', 'Butter', 'Sea Salt Flakes'],
    nutritionalInfo: { calories: 130, fat: '6g', carbs: '17g', protein: '1.5g' }
  },
  {
    id: 'p-cookie-double',
    name: 'Double Chocolate Walnut Cookie',
    description: 'Rich dark chocolate dough cookie loaded with dark chocolate chunks and toasted walnuts.',
    price: 2.79,
    rating: 4.7,
    category: 'Cookies',
    image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Cocoa Dough', 'Dark Chocolate Chunks', 'Walnuts', 'Sea Salt'],
    nutritionalInfo: { calories: 150, fat: '8g', carbs: '18g', protein: '2g' }
  },
  {
    id: 'p-cookie-butter',
    name: 'Golden Salted Butter Cookies',
    description: 'Melt-in-your-mouth shortbread butter cookies with a subtle hint of sea salt.',
    price: 2.29,
    rating: 4.6,
    category: 'Cookies',
    image: 'https://images.unsplash.com/photo-1558961309-dbdf0f6534ef?auto=format&fit=crop&q=80&w=600',
    ingredients: ['European Cultured Butter', 'Refined Flour', 'Granulated Sugar', 'Fleur de Sel'],
    nutritionalInfo: { calories: 110, fat: '5g', carbs: '14g', protein: '1g' }
  },

  // Cold Coffees
  {
    id: 'p-coffee-latte',
    name: 'Artisan Iced Latte',
    description: 'Freshly pulled double shot of organic espresso mixed with chilled milk over crystal ice.',
    price: 4.99,
    rating: 4.7,
    category: 'Cold Coffees',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Arabica Espresso', 'Whole Milk', 'Filtered Ice'],
    nutritionalInfo: { calories: 90, fat: '3g', carbs: '8g', protein: '4g' }
  },
  {
    id: 'p-coffee-caramel',
    name: 'Caramel Macchiato Latte',
    description: 'Chilled latte layered with rich caramel sauce and finished with vanilla bean syrup.',
    price: 5.49,
    rating: 4.8,
    category: 'Cold Coffees',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Espresso', 'Caramel Drizzle', 'Vanilla Syrup', 'Chilled Milk'],
    nutritionalInfo: { calories: 180, fat: '5g', carbs: '28g', protein: '3g' }
  },
  {
    id: 'p-coffee-frappe',
    name: 'Double Mocha Frappe',
    description: 'Blended cold espresso with rich chocolate sauce, milk, ice, topped with fresh whipped cream.',
    price: 5.99,
    rating: 4.9,
    category: 'Cold Coffees',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    ingredients: ['Espresso Blend', 'Dark Chocolate Sauce', 'Whipped Cream', 'Cocoa Powder dusting'],
    nutritionalInfo: { calories: 280, fat: '12g', carbs: '38g', protein: '4g' }
  },

  // Drinks (Signature Drinks)
  {
    id: 'p-drink-strawberry',
    name: 'Creamy Strawberry Shake',
    description: 'Blended gourmet strawberry gelato, fresh strawberry compote, and whole milk.',
    price: 4.99,
    rating: 4.8,
    category: 'Signature Drinks',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Strawberry Gelato', 'Fresh Strawberries', 'Whole Milk', 'Whip Cream'],
    nutritionalInfo: { calories: 250, fat: '9g', carbs: '34g', protein: '4g' }
  },
  {
    id: 'p-drink-mango',
    name: 'Alphonso Mango Smoothie',
    description: 'Thick, refreshing smoothie made with sweet Alphonso mango pulp, yogurt, and honey.',
    price: 5.29,
    rating: 4.7,
    category: 'Signature Drinks',
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Alphonso Mango Pulp', 'Greek Yogurt', 'Pure Honey', 'Chilled Water'],
    nutritionalInfo: { calories: 190, fat: '2g', carbs: '39g', protein: '3g' }
  },
  {
    id: 'p-drink-chocolate',
    name: 'Gourmet Iced Chocolate',
    description: 'Chilled premium dark chocolate milk served with a scoop of Madagascar vanilla gelato.',
    price: 4.79,
    rating: 4.8,
    category: 'Signature Drinks',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=600',
    ingredients: ['Premium Cocoa Blend', 'Cold Milk', 'Vanilla Gelato Scoop', 'Chocolate Grating'],
    nutritionalInfo: { calories: 220, fat: '8g', carbs: '32g', protein: '4g' }
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Sophia Laurent',
    rating: 5,
    comment: 'The Belgian Chocolate Cake is an absolute masterpiece! Incredibly moist and rich. CakeTown is my go-to for celebrations.',
    date: 'June 15, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80',
  },
  {
    id: 'rev-2',
    userName: 'Oliver Bennett',
    rating: 5,
    comment: 'Their Lotus Glass Cake is otherworldly. The presentation is premium and the texture balance is perfect. 10/10 recommended!',
    date: 'June 10, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80',
  },
  {
    id: 'rev-3',
    userName: 'Elena Rostova',
    rating: 5,
    comment: 'Fudge brownies are exactly how they should be: fudgy, sticky, and crumbly on top. Shipping is fast, and everything arrives fresh.',
    date: 'June 08, 2026',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80',
  },
];

export const COUPONS: Coupon[] = [
  { code: 'SWEETTREAT', discountType: 'percentage', value: 10, minSpend: 15 },
  { code: 'GOLDENCAKE', discountType: 'percentage', value: 15, minSpend: 40 },
  { code: 'CAKETOWN5', discountType: 'fixed', value: 5, minSpend: 25 },
];
