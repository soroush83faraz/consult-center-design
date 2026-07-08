import { CLINIC } from "../constants";

/** Public contact + identity info. Extends the shared CLINIC constant. */
export const clinicInfo = {
  name: CLINIC.name,
  fullName: CLINIC.fullName,
  tagline: CLINIC.tagline,
  phone: CLINIC.phone,
  whatsapp: "۰۹۱۲ ۸۸۴ ۵۲ ۱۰",
  email: "info@aram-clinic.ir",
  address: CLINIC.address,
  hours: [
    { days: "شنبه تا چهارشنبه", time: "۸:۰۰ تا ۲۰:۰۰" },
    { days: "پنجشنبه", time: "۹:۰۰ تا ۱۴:۰۰" },
    { days: "جمعه", time: "تعطیل" },
  ],
  socials: [
    { label: "اینستاگرام", handle: "aram.clinic", icon: "instagram" },
    { label: "تلگرام", handle: "aram_clinic", icon: "send" },
    { label: "لینکدین", handle: "aram-clinic", icon: "linkedin" },
  ],
};

/** Headline numbers for the quiet stats band. */
export const clinicStats = [
  { id: "years", value: 12, suffix: "سال", label: "سابقه فعالیت" },
  { id: "consultants", value: 18, suffix: "نفر", label: "مشاور متخصص" },
  { id: "sessions", value: 24, suffix: "هزار+", label: "جلسه برگزارشده" },
  { id: "satisfaction", value: 96, suffix: "٪", label: "رضایت مراجعین" },
];
