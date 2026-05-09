export const menuCategories = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'grills', ar: 'مشويات', en: 'Grills' },
  { id: 'oriental', ar: 'أكل شرقي', en: 'Oriental Food' },
  { id: 'seafood', ar: 'مأكولات بحرية', en: 'Seafood' },
  { id: 'desserts', ar: 'حلويات', en: 'Desserts' },
];

export const menuItems = [
  {
    id: 1,
    categoryId: 'grills',
    arName: 'مشاوي مشكلة فاخرة',
    enName: 'Premium Mixed Grill',
    arDesc: 'تشكيلة من الكباب والكفتة والشيش طاووق مع الأرز البسمتي والمكسرات',
    enDesc: 'Selection of kebab, kofta, and shish tawook with basmati rice and nuts',
    price: 450,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    popular: true,
    spicy: false,
  },
  {
    id: 2,
    categoryId: 'oriental',
    arName: 'طاجن بامية باللحم الضاني',
    enName: 'Okra Tagine with Lamb',
    arDesc: 'بامية طازجة مطبوخة في صلصة الطماطم مع قطع اللحم الضاني الطرية',
    enDesc: 'Fresh okra cooked in tomato sauce with tender lamb pieces',
    price: 320,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    popular: false,
    spicy: false,
  },
  {
    id: 3,
    categoryId: 'seafood',
    arName: 'فواكه البحر المقلية',
    enName: 'Fried Seafood Mix',
    arDesc: 'جمبري، كاليماري، وفيليه سمك مقلي مقرمش يقدم مع صوص التارتار',
    enDesc: 'Crispy fried shrimp, calamari, and fish fillet served with tartar sauce',
    price: 550,
    image: 'https://images.unsplash.com/photo-1599084942895-8854ae97a06a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    popular: true,
    spicy: false,
  },
  {
    id: 4,
    categoryId: 'grills',
    arName: 'كباب حلة',
    enName: 'Kebab Halla',
    arDesc: 'قطع اللحم البقري المطهوة ببطء مع البصل المكرمل والتوابل',
    enDesc: 'Slow-cooked beef pieces with caramelized onions and spices',
    price: 380,
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    popular: false,
    spicy: true,
  },
  {
    id: 5,
    categoryId: 'desserts',
    arName: 'أم علي بالمكسرات',
    enName: 'Om Ali with Nuts',
    arDesc: 'حلوى شرقية تقليدية مع رقائق العجين، الحليب، مكسرات، وقشطة',
    enDesc: 'Traditional oriental dessert with pastry flakes, milk, nuts, and cream',
    price: 150,
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    popular: true,
    spicy: false,
  }
];

export const reviews = [
  {
    id: 1,
    name: 'أحمد محمود',
    date: 'منذ يومين',
    text: 'أفضل مطعم أكلت فيه في القاهرة، المشويات ممتازة والخدمة راقية جداً.',
    rating: 5
  },
  {
    id: 2,
    name: 'سارة خالد',
    date: 'منذ أسبوع',
    text: 'المكان ديكوره رائع، والأكل وصل سخن وطعمه تحفة، الطواجن عندهم حكاية!',
    rating: 5
  },
  {
    id: 3,
    name: 'Omar Tarek',
    date: '3 weeks ago',
    text: 'An amazing dining experience. The ambiance is incredibly luxurious and the food is top-notch.',
    rating: 5
  }
];
