import { period, type T, type Data, validMap } from "./data";
const words: Record<string, string> = {
  shri: "श्री",
  shree: "श्री",
  sau: "सौ",
  chi: "चि",
  smt: "श्रीमती",
  sow: "सौ",
  kumari: "कुमारी",
  rajesh: "राजेश",
  ramdas: "रामदास",
  kumar: "कुमार",
  swati: "स्वाती",
  priya: "प्रिया",
  priyanka: "प्रियांका",
  pratik: "प्रतीक",
  shubham: "शुभम",
  ramesh: "रमेश",
  suresh: "सुरेश",
  sneha: "स्नेहा",
  pooja: "पूजा",
  rahul: "राहुल",
  rohit: "रोहित",
  aditya: "आदित्य",
  sayali: "सायली",
  sayli: "सायली",
  sanjay: "संजय",
  sanket: "संकेत",
  vaishali: "वैशाली",
  amit: "अमित",
  anita: "अनिता",
  sunita: "सुनीता",
  patil: "पाटील",
  pawar: "पवार",
  shinde: "शिंदे",
  jadhav: "जाधव",
  kulkarni: "कुलकर्णी",
  deshmukh: "देशमुख",
  more: "मोरे",
  joshi: "जोशी",
  mane: "माने",
  kadam: "कदम",
  salunkhe: "साळुंखे",
  gaikwad: "गायकवाड",
  chavan: "चव्हाण",
  pune: "पुणे",
  mumbai: "मुंबई",
  nashik: "नाशिक",
  thane: "ठाणे",
  nagpur: "नागपूर",
  latur: "लातूर",
  kolhapur: "कोल्हापूर",
  satara: "सातारा",
  sangli: "सांगली",
  solapur: "सोलापूर",
  maharashtra: "महाराष्ट्र",
  ganesh: "गणेश",
  ganeshay: "गणेशाय",
  namah: "नमः",
  namaskar: "नमस्कार",
  shubh: "शुभ",
  vivah: "विवाह",
  shubhvivah: "शुभविवाह",
  shubhavivah: "शुभविवाह",
  lagna: "लग्न",
  lagn: "लग्न",
  lagnapatrika: "लग्नपत्रिका",
  patrika: "पत्रिका",
  marathi: "मराठी",
  mangal: "मंगल",
  karyalay: "कार्यालय",
  karyalaya: "कार्यालय",
  sabhagruh: "सभागृह",
  ani: "आणि",
  aamchya: "आमच्या",
  amchya: "आमच्या",
  lagnaala: "लग्नाला",
  lagnala: "लग्नाला",
  aaple: "आपले",
  aapan: "आपण",
  sarvani: "सर्वांनी",
  sahakutumb: "सहकुटुंब",
  sahkutumb: "सहकुटुंब",
  avashya: "अवश्य",
  nakki: "नक्की",
  ya: "या",
  nimantran: "निमंत्रण",
  nimantrak: "निमंत्रक",
  sasneh: "सस्नेह",
  parivar: "परिवार",
  swagat: "स्वागत",
  hardik: "हार्दिक",
  premane: "प्रेमाने",
  shubhechha: "शुभेच्छा",
};
const consonants: Record<string, string> = {
  ksh: "क्ष",
  dny: "ज्ञ",
  chh: "छ",
  shr: "श्र",
  kh: "ख",
  gh: "घ",
  ch: "च",
  jh: "झ",
  th: "थ",
  dh: "ध",
  ph: "फ",
  bh: "भ",
  sh: "श",
  rr: "र",
  tt: "ट",
  dd: "ड",
  ll: "ळ",
  nn: "ण",
  tr: "त्र",
  gy: "ज्ञ",
  k: "क",
  c: "क",
  q: "क",
  g: "ग",
  j: "ज",
  z: "झ",
  t: "त",
  d: "द",
  n: "न",
  p: "प",
  b: "ब",
  m: "म",
  y: "य",
  r: "र",
  l: "ल",
  v: "व",
  w: "व",
  s: "स",
  h: "ह",
  f: "फ",
  x: "क्ष",
};
const vowels: Record<string, [string, string]> = {
  aa: ["आ", "ा"],
  ai: ["ऐ", "ै"],
  au: ["औ", "ौ"],
  ee: ["ई", "ी"],
  ii: ["ई", "ी"],
  oo: ["ऊ", "ू"],
  uu: ["ऊ", "ू"],
  a: ["अ", ""],
  i: ["इ", "ि"],
  u: ["उ", "ु"],
  e: ["ए", "े"],
  o: ["ओ", "ो"],
};
export function phonetic(input: string) {
  return input.replace(/[a-z]+/gi, (word) => {
    let s = word.toLowerCase();
    if (Object.hasOwn(words, s)) return words[s];
    let out = "",
      last = false;
    while (s) {
      const part =
        [s.slice(0, 3), s.slice(0, 2), s[0]].find(
          (p) => consonants[p] || vowels[p],
        ) || s[0];
      if (vowels[part]) {
        out += vowels[part][last ? 1 : 0];
        last = false;
      } else {
        out += (last ? "्" : "") + (consonants[part] || part);
        last = true;
      }
      s = s.slice(part.length);
    }
    return out;
  });
}
export function today(now = new Date()) {
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}
export function remaining(date: string, now = today()) {
  return (Date.parse(date) - Date.parse(now)) / 86400000;
}
const valid = (date: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  Number.isFinite(Date.parse(date)) &&
  new Date(date).toISOString().slice(0, 10) === date;
export function audit(d: Data, t: T) {
  const warnings: string[] = [];
  if (
    (!d.hide.includes("groom") && !d.groom.trim()) ||
    (d.cat < 4 && !d.hide.includes("bride") && !d.bride.trim())
  )
    warnings.push(t("नाव भरा.", "Enter the missing name."));
  if (d.product !== "thanks" && !d.hide.includes("date")) {
    if (!d.when.trim() || d.cover || d.product) {
      if (!valid(d.date)) warnings.push(t("तारीख तपासा.", "Check the date."));
      else if (remaining(d.date) < 0)
        warnings.push(
          t("निवडलेली तारीख उलटून गेली आहे.", "The selected date has passed."),
        );
      if (!d.product && !d.cover && (!d.time || d.period !== period(d.time)))
        warnings.push(
          t("वेळ व दिवसाचा भाग तपासा.", "Check the time and time of day."),
        );
    }
    if (!d.product && !d.place.trim() && !d.address.trim())
      warnings.push(t("ठिकाण भरा.", "Enter the venue."));
    if (!d.product && !d.cover && (d.qr || d.map) && !validMap(d.map))
      warnings.push(t("नकाशाची लिंक तपासा.", "Check the map link."));
  }
  if (!d.product && !d.cover && !d.hide.includes("events"))
    d.events.forEach((e, i) => {
      if (
        !e.name.trim() ||
        !valid(e.date) ||
        remaining(e.date) < 0 ||
        !e.place.trim() ||
        !e.time
      )
        warnings.push(t("कार्यक्रम तपासा", "Check event") + " " + (i + 1));
    });
  if ([37, 38].includes(d.id) && !d.photos.couple && d.cat < 4)
    warnings.push(t("जोडप्याचा फोटो निवडा.", "Choose a couple photo."));
  return warnings;
}
