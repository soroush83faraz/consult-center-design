/** Public testimonials. Privacy-first: initials/first name only, no clinical
 *  detail. Shaped like a future `GET /reviews` response. */
export interface Review {
  id: string;
  initials: string;
  displayName: string;
  rating: number; // 1–5
  category: string;
  text: string;
  date: string; // display Jalali
  mode?: "in-person" | "online";
}

export const reviews: Review[] = [
  {
    id: "r1",
    initials: "س. م",
    displayName: "سارا م.",
    rating: 5,
    category: "مشاوره فردی",
    text: "از اولین جلسه حس کردم با خیال راحت می‌توانم حرف بزنم. فضای کلینیک آرام است و مشاورم واقعاً با حوصله گوش می‌داد.",
    date: "خرداد ۱۴۰۵",
    mode: "in-person",
  },
  {
    id: "r2",
    initials: "ا. ر",
    displayName: "امیر ر.",
    rating: 5,
    category: "جلسات آنلاین",
    text: "به‌خاطر دوری راه، جلسات آنلاین را انتخاب کردم و هیچ فرقی با حضوری نداشت. هماهنگی زمان‌ها هم خیلی راحت بود.",
    date: "اردیبهشت ۱۴۰۵",
    mode: "online",
  },
  {
    id: "r3",
    initials: "ن. ک",
    displayName: "نیلوفر ک.",
    rating: 4,
    category: "اضطراب و استرس",
    text: "تمرین‌هایی که در جلسه‌ها یاد گرفتم کمکم کرد قبل از جلسات کاری آرام‌تر باشم. قدم‌به‌قدم پیش رفتیم و همین برایم مهم بود.",
    date: "اردیبهشت ۱۴۰۵",
  },
  {
    id: "r4",
    initials: "م. و ه",
    displayName: "مهدی و هستی",
    rating: 5,
    category: "زوج‌درمانی",
    text: "یاد گرفتیم به‌جای بحث، حرف همدیگر را بشنویم. فضای جلسه‌ها کاملاً بی‌طرف و محترمانه بود.",
    date: "فروردین ۱۴۰۵",
    mode: "in-person",
  },
  {
    id: "r5",
    initials: "ز. ف",
    displayName: "زهرا ف.",
    rating: 5,
    category: "سوگ و بحران",
    text: "در سخت‌ترین روزها کنارم بودند و هیچ‌وقت حس نکردم عجله‌ای هست. با احترام و صبر همراهی‌ام کردند.",
    date: "خرداد ۱۴۰۵",
  },
  {
    id: "r6",
    initials: "ک. ب",
    displayName: "کیان ب.",
    rating: 4,
    category: "مشاوره نوجوان",
    text: "برای پسرم مراجعه کردیم و از تغییر رفتارش در خانه راضی هستیم. با او مثل یک آدم بزرگ و محترم رفتار کردند.",
    date: "اردیبهشت ۱۴۰۵",
  },
];

export const reviewCategories = [
  "مشاوره فردی",
  "زوج‌درمانی",
  "مشاوره خانواده",
  "اضطراب و استرس",
  "مشاوره نوجوان",
  "سوگ و بحران",
  "جلسات آنلاین",
];
