/** Services offered by the clinic. `icon` is a key resolved to a lucide
 *  component in the ServiceCard, so this stays a plain API-shaped payload. */
export interface Service {
  id: string;
  title: string;
  blurb: string;
  icon: string;
  tag?: string;
}

export const services: Service[] = [
  {
    id: "individual",
    title: "مشاوره فردی",
    blurb:
      "گفت‌وگویی خصوصی برای شناخت بهتر خود، مدیریت هیجان‌ها و برداشتن قدم‌های تازه، با ریتمی که خودتان تعیین می‌کنید.",
    icon: "user-round",
  },
  {
    id: "couple",
    title: "زوج‌درمانی",
    blurb:
      "فضایی امن برای گفت‌وگوی صادقانه؛ جایی که هر دو شنیده می‌شوید و از چرخه‌های تکراری فاصله می‌گیرید.",
    icon: "heart-handshake",
  },
  {
    id: "family",
    title: "مشاوره خانواده",
    blurb:
      "همراهی خانواده‌ها برای عبور از تنش‌ها، درک تفاوت‌ها و ساختن ارتباطی آرام‌تر در خانه.",
    icon: "users-round",
  },
  {
    id: "anxiety",
    title: "اضطراب و استرس",
    blurb:
      "شناخت ریشه نگرانی‌ها و تمرین مهارت‌هایی که در لحظه‌های سخت به آرام‌تر شدن کمک می‌کنند.",
    icon: "wind",
  },
  {
    id: "teen",
    title: "مشاوره نوجوان",
    blurb:
      "فضایی بی‌قضاوت برای نوجوانان تا احساس‌ها و دغدغه‌هایشان را راحت‌تر بیان کنند و شنیده شوند.",
    icon: "sprout",
  },
  {
    id: "grief",
    title: "سوگ و بحران",
    blurb:
      "همراهی صبورانه در روزهای فقدان و بحران؛ برای پذیرش تدریجی و بازیافتن آرامش.",
    icon: "life-buoy",
  },
  {
    id: "online",
    title: "جلسات آنلاین",
    blurb:
      "دسترسی به همان کیفیت مشاوره، از هر جای ایران و جهان، با حفظ کامل محرمانگی.",
    icon: "video",
  },
  {
    id: "assessment",
    title: "ارزیابی اولیه و برنامه درمانی",
    blurb:
      "یک جلسه برای شنیدن دقیق شرایط شما و طراحی مسیری روشن و متناسب با نیازتان.",
    icon: "clipboard-list",
  },
];
