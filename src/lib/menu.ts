export type L = { en: string; ar: string };
export type Item = { name: L; desc?: L; kcal: string };
export type Group = { prices: [keyof typeof sizes, number][]; items: Item[] };
export type Section = { title: L; note?: L; groups: Group[] };

export const sizes = {
  regular: { en: "Regular", ar: "عادي" },
  large: { en: "Large", ar: "كبير" },
  liter: { en: "1L", ar: "١ لتر" },
  small: { en: "Small", ar: "صغير" },
  single: { en: "Single", ar: "سكوب" },
  double: { en: "Double", ar: "سكوبين" },
  each: { en: "", ar: "" },
} satisfies Record<string, L>;

const i = (en: string, ar: string, kcal: string, de?: string, da?: string): Item =>
  de ? { name: { en, ar }, desc: { en: de, ar: da ?? de }, kcal } : { name: { en, ar }, kcal };

export const menu: Section[] = [
  {
    title: { en: "Juice Mixes", ar: "خلطات العصير" },
    groups: [
      { prices: [["regular", 14], ["large", 18], ["liter", 29]], items: [
        i("Guvella", "جوفيلا", "405 / 525 / 1235", "mango, avocado, blackberry, strawberry blend & ice cream", "مانجو، أفوكادو، توت أسود، فراولة وآيس كريم"),
        i("Awar Qalb", "عوار قلب", "310 / 395 / 930", "strawberry, mango & ice cream", "فراولة، مانجو وآيس كريم"),
        i("Glow Up", "جلو أب", "195 / 275 / 645", "beetroot, orange, carrot & apple", "شمندر، برتقال، جزر وتفاح"),
        i("Isfahani", "أصفهاني", "270 / 380 / 900", "mango & banana mix", "مانجو وموز"),
        i("Brazilian Lemonade", "ليمونادة برازيلية", "290 / 365 / 860", "lime & ice cream mix", "ليمون وآيس كريم"),
        i("Kiwi Lemonade", "ليمونادة كيوي", "140 / 200 / 470", "lime & kiwi", "ليمون وكيوي"),
        i("Strawberry Lemonade", "ليمونادة فراولة", "115 / 170 / 400", "a blend of lime & strawberry", "ليمون وفراولة"),
      ]},
      { prices: [["regular", 15], ["large", 19], ["liter", 31]], items: [
        i("Copacabana", "كوباكابانا", "330 / 470 / 1105", "pineapple, coconut & orange", "أناناس، جوز هند وبرتقال"),
        i("Supercado", "سوبركادو", "270 / 380 / 895", "avocado, honey & nuts", "أفوكادو، عسل ومكسرات"),
        i("Mauritius", "موريشيوس", "315 / 445 / 1045", "layers of avocado, blackberry & mango", "طبقات أفوكادو، توت أسود ومانجو"),
        i("Lavender", "لافندر", "420 / 545 / 1280", "avocado, blackberry & ice cream blend", "أفوكادو، توت أسود وآيس كريم"),
      ]},
      { prices: [["regular", 16], ["large", 20]], items: [
        i("Midnight Berry", "ميدنايت بيري", "290 / 365", "blackberry blend with ice cream", "توت أسود مع آيس كريم"),
        i("Golden Blend", "الخلطة الذهبية", "455 / 620", "mango, avocado, nuts & ice cream", "مانجو، أفوكادو، مكسرات وآيس كريم"),
        i("Mango Bay", "مانجو باي", "340 / 450", "mango chunks with mango ice cream", "قطع مانجو مع آيس كريم مانجو"),
      ]},
    ],
  },
  {
    title: { en: "Mojito", ar: "موهيتو" },
    groups: [{ prices: [["regular", 15], ["large", 19]], items: [
      i("Passion Fruit Mojito", "موهيتو باشن فروت", "200 / 290", "passion fruit, lime, mint & soda", "باشن فروت، ليمون، نعناع وصودا"),
      i("Mixed Berries Mojito", "موهيتو توت مشكل", "185 / 270", "mixed berries, lime, mint & soda", "توت مشكل، ليمون، نعناع وصودا"),
      i("Strawberry Mojito", "موهيتو فراولة", "175 / 255", "strawberry, lime, mint & soda", "فراولة، ليمون، نعناع وصودا"),
    ]}],
  },
  {
    title: { en: "Fruit Salads", ar: "سلطات الفواكه" },
    groups: [
      { prices: [["each", 16]], items: [
        i("Tropical Fruit Salad", "سلطة فواكه استوائية", "125", "mango, pineapple, kiwi, strawberry & orange", "مانجو، أناناس، كيوي، فراولة وبرتقال"),
        i("Classic Fruit Salad", "سلطة فواكه كلاسيك", "150", "apple, banana, strawberry, orange, grapes, mango, pineapple & pomegranate", "تفاح، موز، فراولة، برتقال، عنب، مانجو، أناناس ورمان"),
      ]},
      { prices: [["each", 18]], items: [
        i("Apple Cinnamon Salad", "سلطة تفاح وقرفة", "325", "apple, cinnamon, walnuts, raisins & sweetened condensed milk", "تفاح، قرفة، جوز، زبيب وحليب مكثف"),
        i("Granola Salad", "سلطة جرانولا", "300", "granola, greek yogurt, mango, strawberry, pineapple & kiwi", "جرانولا، زبادي يوناني، مانجو، فراولة، أناناس وكيوي"),
      ]},
      { prices: [["each", 21]], items: [i("Guvella Salad", "سلطة جوفيلا", "315", "ice cream, fruit & juice", "آيس كريم، فواكه وعصير")] },
    ],
  },
  {
    title: { en: "Hibiscus & Iced Tea", ar: "كركديه وشاي مثلج" },
    groups: [{ prices: [["regular", 14], ["large", 17]], items: [
      i("Hibiscus", "كركديه", "45 / 65"), i("Lemon Iced Tea", "شاي مثلج بالليمون", "75 / 115"),
      i("Peach Iced Tea", "شاي مثلج بالخوخ", "100 / 150"), i("Blueberry Iced Tea", "شاي مثلج بالتوت الأزرق", "100 / 150"),
      i("Mango Iced Tea", "شاي مثلج بالمانجو", "105 / 155"),
    ]}],
  },
  {
    title: { en: "Milk Shakes", ar: "ميلك شيك" },
    groups: [{ prices: [["regular", 16], ["large", 20]], items: [
      i("Oreo", "أوريو", "485 / 650"), i("Nutella", "نوتيلا", "480 / 650"), i("Snickers", "سنيكرز", "465 / 630"),
      i("Mango", "مانجو", "410 / 545"), i("KitKat", "كيت كات", "475 / 640"), i("Strawberry", "فراولة", "365 / 490"),
    ]}],
  },
  {
    title: { en: "Protein Shakes", ar: "بروتين شيك" },
    note: { en: "Large cup · single or double scoop", ar: "كوب كبير · سكوب أو سكوبين" },
    groups: [{ prices: [["single", 25], ["double", 31]], items: [
      i("Guvella Protein Shake", "بروتين شيك جوفيلا", "650 / 770", "protein scoop, granola, avocado, milk & honey", "بروتين، جرانولا، أفوكادو، حليب وعسل"),
      i("Fuel Up Protein Shake", "بروتين فيول أب", "585 / 700", "protein scoop, peanut butter & banana", "بروتين، زبدة فول سوداني وموز"),
    ]}],
  },
  {
    title: { en: "Ice Cream", ar: "آيس كريم" },
    groups: [{ prices: [["small", 15], ["large", 23]], items: [i("Based on today's selection", "حسب نكهات اليوم", "")] }],
  },
  {
    title: { en: "Gathering Boxes", ar: "بوكسات التجمعات" },
    note: { en: "10 bottles · extra bottle SAR 9", ar: "١٠ عبوات · العبوة الإضافية ٩ ر.س" },
    groups: [
      { prices: [["each", 80]], items: [i("Fresh Juice · Slush", "عصير طازج · سلاش", "135 / 70 per bottle")] },
      { prices: [["each", 90]], items: [i("Mixed", "مشكل", "150 per bottle")] },
      { prices: [["each", 95]], items: [i("Juice Mixes", "خلطات العصير", "235 per bottle")] },
    ],
  },
];

export const hours: { day: L; time: L }[] = ([
  ["Saturday", "السبت"], ["Sunday", "الأحد"], ["Monday", "الاثنين"], ["Tuesday", "الثلاثاء"],
  ["Wednesday", "الأربعاء"], ["Thursday", "الخميس"], ["Friday", "الجمعة"],
] satisfies [string, string][]).map(([en, ar]) => ({
  day: { en, ar },
  time: en === "Friday" ? { en: "1 PM – 12 AM", ar: "١ ظهرًا – ١٢ منتصف الليل" } : { en: "9 AM – 12 AM", ar: "٩ صباحًا – ١٢ منتصف الليل" },
}));

export const PHONE = "0577918740";
export const INSTAGRAM = "https://instagram.com/guvella.sa";
export const compactHours: { day: L; time: L }[] = [
  { day: { en: "Sat–Thu", ar: "السبت–الخميس" }, time: { en: "9AM–12AM", ar: "٩ صباحًا–١٢ منتصف الليل" } },
  { day: { en: "Friday", ar: "الجمعة" }, time: { en: "1PM – 12AM", ar: "١ ظهرًا – ١٢ منتصف الليل" } },
];
