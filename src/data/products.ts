import { Product, Category, Testimonial } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: "all",
    name: "All Collections",
    nameFr: "Toutes les Collections",
    nameAr: "كل التشكيلات"
  },
  {
    id: "shirts",
    name: "SHIRTS & T-SHIRTS",
    nameFr: "CHEMISES & T-SHIRTS",
    nameAr: "تيشرتات وقمصان"
  },
  {
    id: "ensembles",
    name: "SETS",
    nameFr: "ENSEMBLES",
    nameAr: "أطقم كاملة"
  },
  {
    id: "shoes",
    name: "SHOES",
    nameFr: "CHAUSSURES",
    nameAr: "أحذية"
  },
  {
    id: "pants",
    name: "PANTS",
    nameFr: "PANTALONS",
    nameAr: "سراويل"
  },
  {
    id: "luggage",
    name: "LUGGAGE",
    nameFr: "BAGAGES",
    nameAr: "حقائب سفر"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "basket-on-cloud",
    name: "On Cloud Sneakers",
    frenchName: "Baskets On Cloud",
    arabicName: "حذاء رياضي أون كلاود",
    description: "High-performance On Cloud sneakers offering ultimate comfort and lightweight feel for everyday wear.",
    arabicDescription: "حذاء رياضي أون كلاود عالي الأداء يوفر راحة فائقة وشعوراً بالخفة للاستخدام اليومي.",
    price: 8500,
    category: "shoes",
    images: [
      "/products/Basket On cloud.png"
    ],
    colors: [
      { "name": "White/Yellow", "frenchName": "Blanc/Jaune", "arabicName": "أبيض وأصفر", "value": "#FFFACD" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    rating: 4.8,
    reviewsCount: 24,
    details: [
      "Lightweight CloudTec® sole",
      "Breathable mesh upper",
      "Speed-lacing system"
    ],
    arabicDetails: [
      "نعل كلاودتيك خفيف الوزن",
      "جزء علوي شبكي يسمح بمرور الهواء",
      "نظام أربطة سريع"
    ],
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: "valise",
    name: "Travel Suitcase",
    frenchName: "Valise de Voyage",
    arabicName: "حقيبة سفر",
    description: "Durable and spacious travel suitcase with smooth-rolling wheels and a secure locking system.",
    arabicDescription: "حقيبة سفر متينة وواسعة بعجلات سلسة ونظام قفل آمن.",
    price: 14500,
    category: "luggage",
    images: [
      "/products/Valise (1).png",
      "/products/Valise (2).png"
    ],
    colors: [
      { "name": "Black", "frenchName": "Noir", "arabicName": "أسود", "value": "#111111" },
      { "name": "Champagne", "frenchName": "Champagne", "arabicName": "شامبين", "value": "#F7E7CE" }
    ],
    sizes: ["Medium", "Large"],
    rating: 4.7,
    reviewsCount: 15,
    details: [
      "Hard-shell polycarbonate",
      "360-degree spinner wheels",
      "TSA-approved lock"
    ],
    arabicDetails: [
      "هيكل صلب من البولي كربونات",
      "عجلات دوارة 360 درجة",
      "قفل معتمد من إدارة أمن النقل"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "shoe-classique",
    name: "Classic Suede Loafers",
    frenchName: "Chaussures Classiques en Daim",
    arabicName: "حذاء كلاسيكي من الشامواه",
    description: "Elegant classic suede loafers suitable for formal and semi-formal occasions.",
    arabicDescription: "حذاء كلاسيكي أنيق من الشامواه مناسب للمناسبات الرسمية وشبه الرسمية.",
    price: 6200,
    category: "shoes",
    images: [
      "/products/shoe classique (1).png",
      "/products/shoe classique (2).png"
    ],
    colors: [
      { "name": "Black", "frenchName": "Noir", "arabicName": "أسود", "value": "#000000" },
      { "name": "Brown", "frenchName": "Marron", "arabicName": "بني", "value": "#8B4513" }
    ],
    sizes: ["39", "40", "41", "42", "43"],
    rating: 4.6,
    reviewsCount: 18,
    details: [
      "Premium suede leather",
      "Cushioned insole",
      "Slip-on style"
    ],
    arabicDetails: [
      "جلد شامواه ممتاز",
      "نعل داخلي مبطن",
      "سهل الارتداء"
    ],
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: "ensemble-summer",
    name: "Summer Casual Set",
    frenchName: "Ensemble d'Été",
    arabicName: "طقم صيفي كاجوال",
    description: "Comfortable two-piece summer set perfect for warm weather and casual outings.",
    arabicDescription: "طقم صيفي مريح من قطعتين مثالي للطقس الدافئ والنزهات غير الرسمية.",
    price: 4800,
    category: "ensembles",
    images: [
      "/products/ensemble for summer.png"
    ],
    colors: [
      { "name": "Khaki", "frenchName": "Kaki", "arabicName": "كاكي", "value": "#C3B091" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.5,
    reviewsCount: 12,
    details: [
      "Breathable cotton blend",
      "Short-sleeve shirt",
      "Matching shorts"
    ],
    arabicDetails: [
      "مزيج قطني يسمح بمرور الهواء",
      "قميص بأكمام قصيرة",
      "شورت مطابق"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "basket-oncloud-model-2",
    name: "On Cloud Model 2",
    frenchName: "Baskets On Cloud Modèle 2",
    arabicName: "حذاء أون كلاود موديل 2",
    description: "Second generation On Cloud sneakers with enhanced cushioning and a sleek design.",
    arabicDescription: "الجيل الثاني من أحذية أون كلاود مع بطانة محسنة وتصميم أنيق.",
    price: 8900,
    category: "shoes",
    images: [
      "/products/Basket oncloud model 2.png"
    ],
    colors: [
      { "name": "Cream/Black", "frenchName": "Crème/Noir", "arabicName": "كريمي وأسود", "value": "#FFFDD0" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    rating: 4.9,
    reviewsCount: 35,
    details: [
      "Upgraded CloudTec® elements",
      "Reinforced heel cap",
      "Seamless taped upper"
    ],
    arabicDetails: [
      "عناصر كلاودتيك مطورة",
      "غطاء كعب مقوى",
      "جزء علوي بدون خياطة"
    ],
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: "pantalon-linen",
    name: "Classic Linen Pants",
    frenchName: "Pantalon en Lin Classique",
    arabicName: "سروال كتان كلاسيكي",
    description: "Light and breezy linen pants tailored for a comfortable and relaxed fit.",
    arabicDescription: "سروال من الكتان الخفيف والمريح بقصة مناسبة للاسترخاء.",
    price: 4500,
    category: "pants",
    images: [
      "/products/pantalon linen.png"
    ],
    colors: [
      { "name": "Beige", "frenchName": "Beige", "arabicName": "بيج", "value": "#F5F5DC" }
    ],
    sizes: ["30", "32", "34", "36", "38"],
    rating: 4.7,
    reviewsCount: 19,
    details: [
      "100% Linen",
      "Drawstring waist",
      "Straight leg cut"
    ],
    arabicDetails: [
      "كتان 100%",
      "خصر برباط",
      "قصة ساق مستقيمة"
    ],
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: "shirt-linen",
    name: "Linen Long Sleeve Shirt",
    frenchName: "Chemise en Lin Manches Longues",
    arabicName: "قميص كتان بأكمام طويلة",
    description: "Elegant long-sleeve linen shirt perfect for casual or smart-casual wear.",
    arabicDescription: "قميص كتان أنيق بأكمام طويلة مثالي للارتداء الكاجوال أو شبه الرسمي.",
    price: 3800,
    category: "shirts",
    images: [
      "/products/shirt linen.png"
    ],
    colors: [
      { "name": "Mustard Yellow", "frenchName": "Jaune Moutarde", "arabicName": "أصفر خردلي", "value": "#FFDB58" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.6,
    reviewsCount: 14,
    details: [
      "Premium Linen fabric",
      "Button-down collar",
      "Regular fit"
    ],
    arabicDetails: [
      "قماش كتان ممتاز",
      "ياقة بأزرار",
      "قصة عادية"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "t-shirt-oncloud",
    name: "On Cloud Signature T-Shirt",
    frenchName: "T-Shirt On Cloud Signature",
    arabicName: "تيشرت أون كلاود المميز",
    description: "Soft and breathable cotton t-shirt featuring the minimalist On Cloud logo.",
    arabicDescription: "تيشرت قطني ناعم يسمح بمرور الهواء يتميز بشعار أون كلاود البسيط.",
    price: 2500,
    category: "shirts",
    images: [
      "/products/t-shirt oncloud (1).png",
      "/products/t-shirt oncloud (2).png"
    ],
    colors: [
      { "name": "White", "frenchName": "Blanc", "arabicName": "أبيض", "value": "#FFFFFF" },
      { "name": "Grey", "frenchName": "Gris", "arabicName": "رمادي", "value": "#808080" }
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewsCount: 21,
    details: [
      "100% Organic Cotton",
      "Crew neck",
      "Small chest logo"
    ],
    arabicDetails: [
      "قطن عضوي 100%",
      "ياقة دائرية",
      "شعار صغير على الصدر"
    ],
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: "ensemble-summer-model-2",
    name: "Summer Set Model 2",
    frenchName: "Ensemble d'Été Modèle 2",
    arabicName: "طقم صيفي موديل 2",
    description: "Modern streetwear-inspired summer set with a printed t-shirt and crossbody bag.",
    arabicDescription: "طقم صيفي عصري مستوحى من أزياء الشارع مع تيشرت مطبوع وحقيبة كروس.",
    price: 5200,
    category: "ensembles",
    images: [
      "/products/ensemble for summer model 2.png"
    ],
    colors: [
      { "name": "Black", "frenchName": "Noir", "arabicName": "أسود", "value": "#111111" }
    ],
    sizes: ["M", "L", "XL"],
    rating: 4.4,
    reviewsCount: 8,
    details: [
      "Graphic printed tee",
      "Relaxed fit shorts",
      "Includes matching accessory"
    ],
    arabicDetails: [
      "تيشرت بطبعة جرافيك",
      "شورت بقصة مريحة",
      "يتضمن إكسسوار مطابق"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "basket-oncloud-model-3",
    name: "On Cloud Model 3",
    frenchName: "Baskets On Cloud Modèle 3",
    arabicName: "حذاء أون كلاود موديل 3",
    description: "The latest edition of the On Cloud series featuring maximum support and an urban look.",
    arabicDescription: "أحدث إصدار من سلسلة أون كلاود يتميز بأقصى درجات الدعم ومظهر عصري.",
    price: 9500,
    category: "shoes",
    images: [
      "/products/basket oncloud model 3.png"
    ],
    colors: [
      { "name": "Grey", "frenchName": "Gris", "arabicName": "رمادي", "value": "#A9A9A9" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    rating: 5.0,
    reviewsCount: 11,
    details: [
      "Maximum CloudTec® cushioning",
      "Reflective details",
      "Durable rubber outsole"
    ],
    arabicDetails: [
      "أقصى درجات توسيد كلاودتيك",
      "تفاصيل عاكسة للضوء",
      "نعل خارجي مطاطي متين"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "shirt-model-2",
    name: "Casual Cotton Shirt",
    frenchName: "Chemise Casual en Coton",
    arabicName: "قميص قطني كاجوال",
    description: "A versatile cotton shirt for a smart-casual wardrobe, comfortable for all-day wear.",
    arabicDescription: "قميص قطني متعدد الاستخدامات لخزانة ملابس شبه رسمية، مريح للارتداء طوال اليوم.",
    price: 3200,
    category: "shirts",
    images: [
      "/products/shirt model 2.png"
    ],
    colors: [
      { "name": "Olive Green", "frenchName": "Vert Olive", "arabicName": "أخضر زيتي", "value": "#556B2F" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.5,
    reviewsCount: 9,
    details: [
      "Soft cotton blend",
      "Classic collar",
      "Button cuffs"
    ],
    arabicDetails: [
      "مزيج قطن ناعم",
      "ياقة كلاسيكية",
      "أساور بأزرار"
    ],
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: "pantalon-linen-model-2",
    name: "Linen Pants Model 2",
    frenchName: "Pantalon en Lin Modèle 2",
    arabicName: "سروال كتان موديل 2",
    description: "Tailored linen trousers available in multiple everyday colors for an effortlessly chic look.",
    arabicDescription: "سروال كتان مفصل متوفر بعدة ألوان يومية لإطلالة أنيقة وبسيطة.",
    price: 4600,
    category: "pants",
    images: [
      "/products/pantalon linen model 2 (1).png",
      "/products/pantalon linen model 2 (2).png",
      "/products/pantalon linen model 2 (3).png",
      "/products/pantalon linen model 2 (4).png"
    ],
    colors: [
      { "name": "White", "frenchName": "Blanc", "arabicName": "أبيض", "value": "#FFFFFF" },
      { "name": "Grey", "frenchName": "Gris", "arabicName": "رمادي", "value": "#808080" },
      { "name": "Navy Blue", "frenchName": "Bleu Marine", "arabicName": "أزرق داكن", "value": "#000080" },
      { "name": "Light Blue", "frenchName": "Bleu Clair", "arabicName": "أزرق فاتح", "value": "#ADD8E6" }
    ],
    sizes: ["30", "32", "34", "36", "38"],
    rating: 4.8,
    reviewsCount: 26,
    details: [
      "High-quality linen",
      "Side pockets",
      "Button and zip closure"
    ],
    arabicDetails: [
      "كتان عالي الجودة",
      "جيوب جانبية",
      "إغلاق بزر وسحاب"
    ],
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: "shirt-linen-model-2",
    name: "Linen Shirt Model 2",
    frenchName: "Chemise en Lin Modèle 2",
    arabicName: "قميص كتان موديل 2",
    description: "A breezy brick-red linen shirt that stands out for summer evening outings.",
    arabicDescription: "قميص كتان أحمر طوبي مريح يبرز في النزهات الصيفية المسائية.",
    price: 3900,
    category: "shirts",
    images: [
      "/products/shirt linen model 2.png"
    ],
    colors: [
      { "name": "Brick Red", "frenchName": "Rouge Brique", "arabicName": "أحمر طوبي", "value": "#CB4154" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.7,
    reviewsCount: 13,
    details: [
      "Lightweight fabric",
      "Relaxed fit",
      "Garment dyed"
    ],
    arabicDetails: [
      "قماش خفيف الوزن",
      "قصة مريحة",
      "مصبوغ كقطعة واحدة"
    ],
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: "t-shirt-model-3",
    name: "Premium Basic T-Shirt",
    frenchName: "T-Shirt Basique Premium",
    arabicName: "تيشرت أساسي فاخر",
    description: "Essential basic t-shirts in multiple neutral colors made from high-thread-count cotton.",
    arabicDescription: "تيشرتات أساسية بألوان محايدة متعددة مصنوعة من قطن عالي الجودة.",
    price: 2200,
    category: "shirts",
    images: [
      "/products/t-shirt model 3 (1).png",
      "/products/t-shirt model 3 (2).png",
      "/products/t-shirt model 3 (3).png",
      "/products/t-shirt model 3 (4).png"
    ],
    colors: [
      { "name": "Plum", "frenchName": "Prune", "arabicName": "برقوقي", "value": "#8E4585" },
      { "name": "Teal", "frenchName": "Sarcelle", "arabicName": "أزرق مخضر", "value": "#008080" },
      { "name": "Black", "frenchName": "Noir", "arabicName": "أسود", "value": "#111111" },
      { "name": "Dark Grey", "frenchName": "Gris Foncé", "arabicName": "رمادي داكن", "value": "#A9A9A9" }
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewsCount: 42,
    details: [
      "Combed cotton",
      "Durable stitching",
      "Slim fit"
    ],
    arabicDetails: [
      "قطن ممشط",
      "خياطة متينة",
      "قصة ضيقة"
    ],
    isBestSeller: true,
    isNewArrival: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-01",
    name: "Yacine Benmansour",
    location: "Dely Brahim, Alger",
    comment: "Franchement, la qualité du tissu des baskets On Cloud est incroyable. On sent directement la différence. Torres c'est vraiment la référence du prêt-à-porter de luxe à Alger.",
    rating: 5,
    date: "Il y a 3 jours"
  },
  {
    id: "test-02",
    name: "Amine Belkacem",
    location: "Hydra, Alger",
    comment: "J'ai commandé la valise et un ensemble d'été. Les finitions sont parfaites, très solide. Le paiement s'est fait à la livraison à Oran en moins de 48 heures. Je recommande !",
    rating: 5,
    date: "Il y a 1 semaine"
  },
  {
    id: "test-03",
    name: "Mourad Meziane",
    location: "Constantine",
    comment: "Excellent service client, ils m'ont appelé au téléphone juste après ma commande pour confirmer l'adresse de livraison à Constantine. Les chaussures classiques en daim sont magnifiques.",
    rating: 5,
    date: "Il y a 2 semaines"
  },
  {
    id: "test-04",
    name: "Sofiane Larbi",
    location: "Sétif",
    comment: "Le pantalon en lin et le t-shirt basique premium sont d'une douceur exceptionnelle. Parfait pour les journées chaudes en Algérie. Je recommande Torres Luxury !",
    rating: 5,
    date: "Il y a 3 semaines"
  }
];
