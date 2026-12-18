import { occasionDesigns, occasionDesign, eventIds } from "./occasions";
import { filmIds, newFilmIds, papers } from "./stories";
import { setIds, sets } from "./sets";
import { newTemplates } from "./collection";
import {
  galleryPhotos,
  portraitDesigns,
  type PortraitDesign,
} from "./portraits";
export const base = (
  import.meta.env?.BASE_URL ||
  process.env.BASE_PATH ||
  "/"
).replace(/\/?$/, "/");
export type T = (mr: string, en: string) => string;
export const categories = [
  [
    "wedding",
    "लग्नपत्रिका",
    "Wedding",
    "शुभविवाह",
    "आदित्य",
    "यांचा शुभविवाह",
    "तरी आपण सहकुटुंब सहपरिवार उपस्थित राहून\nवधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
    "विवाहस्थळ",
  ],
  [
    "engagement",
    "साखरपुडा",
    "Engagement",
    "साखरपुडा",
    "आदित्य",
    "यांचा साखरपुडा",
    "दोन मनांच्या या गोड सोहळ्यात सहभागी होऊन उभयतांना आशीर्वाद द्यावेत.",
    "समारंभाचे ठिकाण",
  ],
  [
    "haldi",
    "हळद समारंभ",
    "Haldi",
    "हळदीचा सोहळा",
    "आदित्य",
    "यांचा हळदीचा कार्यक्रम",
    "हळदीचा रंग आणि मैत्रीचा संग! हळद लावायला आणि आनंदात रंगायला नक्की या.",
    "हळदीचे ठिकाण",
  ],
  [
    "reception",
    "स्वागत समारंभ",
    "Reception",
    "स्वागत समारंभ",
    "आदित्य",
    "यांचा विवाहानिमित्त स्वागत समारंभ",
    "नवदांपत्याला आशीर्वाद देण्यासाठी व स्नेहभोजनासाठी आपण सहकुटुंब यावे.",
    "स्वागतस्थळ",
  ],
  [
    "haldi-kunku",
    "हळदीकुंकू",
    "Haldi Kunku",
    "हळदीकुंकू",
    "सौ. सुनीता पाटील",
    "यांच्या घरी हळदीकुंकवाचा कार्यक्रम",
    "तिळगूळ घ्या, गोड गोड बोला! हळदीकुंकवाला आणि वाण स्वीकारायला अवश्य या.",
    "पत्ता",
  ],
  [
    "housewarming",
    "गृहप्रवेश",
    "Housewarming",
    "वास्तुशांती व गृहप्रवेश",
    "आनंदवन",
    "या आमच्या नव्या वास्तूचा गृहप्रवेश",
    "आमच्या नव्या घराला तुमच्या पावलांचा शुभस्पर्श लाभावा, ही मनापासून इच्छा. पूजेसाठी व प्रसादासाठी अवश्य या.",
    "नव्या घराचा पत्ता",
  ],
  [
    "naming",
    "बारसे",
    "Naming ceremony",
    "नामकरण सोहळा",
    "आमचं छोटंसं बाळ",
    "आमच्या चिमुकल्याचा नामकरण सोहळा",
    "बाळाचे नाव कानात सांगायला आणि त्याला प्रेमाने आशीर्वाद द्यायला नक्की या.",
    "सोहळ्याचे ठिकाण",
  ],
  [
    "birthday",
    "वाढदिवस",
    "Birthday",
    "वाढदिवस",
    "आर्या",
    "हिचा वाढदिवस",
    "केक, गाणी आणि भरपूर मजा! आमचा आनंद द्विगुणित करण्यासाठी नक्की या.",
    "ठिकाण",
  ],
  [
    "munj",
    "मुंज",
    "Thread ceremony",
    "मौंजीबंधन",
    "चि. अथर्व",
    "याचा उपनयन संस्कार",
    "बटूला शुभाशीर्वाद देण्यासाठी आपण सहपरिवार उपस्थित राहावे, ही नम्र विनंती.",
    "मुंजीचे ठिकाण",
  ],
  [
    "baby-shower",
    "डोहाळे जेवण",
    "Baby shower",
    "डोहाळे जेवण",
    "सौ. आरती",
    "यांचे डोहाळे जेवण",
    "आई होण्याच्या गोड चाहुलीचा हा आनंद वाटून घ्यायला व ओटी भरायला अवश्य या.",
    "कार्यक्रमाचे ठिकाण",
  ],
];
const illustrated = [
  [
    "मराठमोळी जोडी",
    "Maharashtrian couple",
    "#ffe6bf",
    "#842116",
    "#a32110",
    "SerifDev",
    0.106,
    0.419,
    0.72,
    1,
  ],
  [
    "शाही विवाह",
    "Royal wedding",
    "#780017",
    "#ffe4a0",
    "#ffda75",
    "Tiro",
    0.185,
    0.32,
    0.71,
    2,
  ],
  [
    "फुलांचा साज",
    "Peony garden",
    "#ffe3cd",
    "#872938",
    "#a62d50",
    "Tiro",
    0.26,
    0.315,
    0.54,
    3,
  ],
  [
    "हिरवा मोर",
    "Emerald peacocks",
    "#004a47",
    "#fff0be",
    "#ffda72",
    "SerifDev",
    0.146,
    0.38,
    0.69,
    2,
  ],
  [
    "पारंपरिक मराठमोळी",
    "Traditional ivory",
    "#fff4d8",
    "#741d20",
    "#a42215",
    "SerifDev",
    0.1,
    0.316,
    0.73,
    1,
  ],
  [
    "शुभमंगल",
    "Marigold mandap",
    "#ffcb52",
    "#72210c",
    "#8c1d0d",
    "SerifDev",
    0.21,
    0.19,
    0.48,
    1,
  ],
  [
    "राजेशाही निळा",
    "Midnight palace",
    "#0c2452",
    "#ffebba",
    "#f8cb7d",
    "SerifDev",
    0.24,
    0.324,
    0.612,
    2,
  ],
  [
    "पैठणी",
    "Paithani silk",
    "#811750",
    "#ffedc4",
    "#ffe38c",
    "Tiro",
    0.104,
    0.37,
    0.7,
    2,
  ],
  [
    "आधुनिक",
    "Modern botanical",
    "#fff8ef",
    "#2b462b",
    "#586330",
    "SerifDev",
    0.14,
    0.2,
    0.64,
    4,
  ],
  [
    "गुलाबी विवाह",
    "Rose arch",
    "#ffcbca",
    "#762038",
    "#9c1238",
    "SerifDev",
    0.194,
    0.205,
    0.52,
    3,
  ],
  [
    "गणपती बाप्पा",
    "Ganesha",
    "#ff9b65",
    "#631607",
    "#861700",
    "Tiro",
    0.16,
    0.456,
    0.76,
    1,
  ],
  [
    "फोटो लग्नपत्रिका",
    "Wisteria portrait",
    "#daedfc",
    "#223865",
    "#35317d",
    "SerifDev",
    0.195,
    0.19,
    0.69,
    4,
  ],
].map(([mr, en, bg, ink, accent, font, top, bottom, width, group], id) => ({
  id,
  mr: String(mr),
  en: String(en),
  bg: String(bg),
  ink: String(ink),
  accent: String(accent),
  font: String(font),
  top: +top,
  bottom: +bottom,
  width: +width,
  group: +group,
  portrait: undefined as PortraitDesign | undefined,
}));
export const templates = [
  ...illustrated,
  ...portraitDesigns.map((portrait, index) => ({
    id: illustrated.length + index,
    ...portrait,
    portrait,
    top: 0.095,
    bottom: 0.095,
    width: 0.805,
    group: 5,
  })),
  ...newTemplates,
  ...occasionDesigns,
];
export function designsFor(cat: number) {
  return eventIds[cat].map((id) => templates[id]);
}
const familySamples = [
  [
    "मकर संक्रांतीनिमित्त",
    "16:00",
    "आमचे निवासस्थान",
    "तिळगूळ घ्या, गोड गोड बोला! वाण घ्यायला आणि मनसोक्त गप्पा मारायला नक्की या.",
  ],
  [
    "सौ. स्नेहा व श्री. निखिल पाटील",
    "09:30",
    "",
    "आमच्या नव्या घरी वास्तुशांतीच्या पूजेला आणि स्नेहभोजनाला सहकुटुंब या.",
  ],
  [
    "आई-बाबा · स्वरा व निखिल",
    "11:00",
    "आनंद सभागृह",
    "नाव कानात सांगायचंय, गोड गुपित उलगडायचंय! आमच्या बाळाच्या बारशाला नक्की या.",
  ],
  [
    "वय ५ वर्षे",
    "17:00",
    "इंद्रधनुष्य हॉल",
    "खेळ, गाणी आणि केक! हा आनंदाचा दिवस साजरा करायला नक्की या.",
  ],
  [
    "सुपुत्र · सौ. स्नेहा व श्री. निखिल पाटील",
    "09:15",
    "श्री गणेश सभागृह",
    "बटूला शुभाशीर्वाद देण्यासाठी आपण सहकुटुंब उपस्थित राहावे.",
  ],
  [
    "पाटील परिवार",
    "16:30",
    "मोगरा सभागृह",
    "चिमुकल्या पाहुण्याच्या आगमनाची चाहूल लागली आहे. आनंद वाटून घ्यायला अवश्य या.",
  ],
] as const;
function familyDetails(cat: number, id: number) {
  const [description, time, place, message] = familySamples[cat - 4];
  return {
    detail: id === 91 ? "५० वर्षांचा सोनेरी प्रवास" : description,
    time,
    period: period(time),
    place,
    address: cat === 5 ? "प्लॉट १२, आनंदनगर, कोथरूड, पुणे" : "कोथरूड, पुणे",
    message:
      id === 91
        ? "आपल्या सहवासाने हा खास दिवस आणखी सुंदर होईल. स्नेहभोजनासाठी अवश्य या."
        : message,
    open: "",
    ganesh: cat === 8 && !occasionDesign(id),
    intro: "",
    together: "",
    ending: "",
    from: "",
    family: "",
    placeTitle: cat === 5 ? "नवीन पत्ता" : "",
    compact: true,
  };
}
export const sizes = [
  ["उभी", "Portrait", 1080, 1620],
  ["WhatsApp", "WhatsApp", 1080, 1350],
  ["Instagram Story", "Instagram Story", 1080, 1920],
  ["चौरस", "Square", 1080, 1080],
  ["A5 छपाई", "A5 print", 1748, 2480],
] as const;
export const wording = [
  ["पारंपरिक", "Traditional", "सस्नेह निमंत्रण", categories[0][6]],
  [
    "आधुनिक",
    "Modern",
    "आमच्या नव्या प्रवासाची सुरुवात",
    "आमच्या आयुष्यातील या खास दिवसाचा आनंद तुमच्यासोबत साजरा करायचा आहे. नक्की या!",
  ],
  [
    "साधे आणि सुंदर",
    "Simple",
    "आग्रहाचे आमंत्रण",
    "आमच्या विवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहावे.",
  ],
  [
    "काव्यात्मक",
    "Poetic",
    "रेशीमगाठी",
    "दोन मने, एक स्वप्न, जुळले रेशीमधागे,\nतुमच्या स्नेहाच्या साक्षीने पाऊल पडेल पुढे.",
  ],
  [
    "WhatsApp निमंत्रण",
    "WhatsApp message",
    "लग्नाला यायचं हं!",
    "मित्रमैत्रिणींनो, आमचं लग्न ठरलं! ही पत्रिकाच आमचं प्रेमाचं आमंत्रण समजा. सहकुटुंब नक्की या.",
  ],
];
export const periods = ["सकाळी", "दुपारी", "संध्याकाळी", "रात्री"];
export const period = (time: string) => {
  const h = Number(time.slice(0, 2));
  return periods[h < 5 || h >= 20 ? 3 : h < 12 ? 0 : h < 16 ? 1 : 2];
};
export const digits = (value: string, western: boolean) =>
  value.replace(/[०-९0-9]/g, (c) =>
    String.fromCharCode(
      (c.charCodeAt(0) >= 2406 ? c.charCodeAt(0) - 2406 : +c) +
        (western ? 48 : 2406),
    ),
  );
export function dateText(day: string) {
  if (!day) return "";
  const date = new Date(day + "T12:00:00");
  if (isNaN(+date)) return "";
  return (
    new Intl.DateTimeFormat("mr-IN", { weekday: "long" }).format(date) +
    ", दिनांक " +
    new Intl.DateTimeFormat("mr-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  );
}
export function timeText(time: string, p = period(time)) {
  if (!time) return "";
  const [hr, min] = time.split(":").map(Number);
  return (
    p + " " + (hr % 12 || 12) + (min ? " वाजून " + min + " मिनिटांनी" : " वाजता")
  );
}
export type Photo = { url: string; x: number; y: number; zoom: number };
export type Extra = {
  name: string;
  date: string;
  time: string;
  place: string;
  photo?: Photo;
};
export function sample(cat = 0, id = eventIds[cat][0]) {
  const theme =
    cat === 0
      ? sets.findIndex(([card, video]) => id === card || id === video)
      : -1;
  const occasion = theme === 1 ? 1 : theme === 2 ? 2 : theme === 5 ? 3 : cat;
  const c = categories[occasion],
    pair = cat < 4,
    simple =
      !!occasionDesign(id) ||
      !!papers[id] ||
      setIds.includes(id) ||
      !!templates[id].portrait ||
      [36, 37, 38, 42, 43, 46, 49].includes(id);
  return {
    cat,
    id,
    cover: false,
    open: "॥ श्री गणेशाय नमः ॥",
    ganesh: true,
    ganeshImage: "",
    verse: "",
    heading: c[3],
    intro: "सस्नेह निमंत्रण",
    groom: c[4],
    gprefix: pair ? "चि." : "",
    gm: pair ? "सौ. सुनीता" : "",
    gf: pair ? "श्री. राजेंद्र" : "",
    gs: pair ? "पाटील" : "",
    gv: "",
    gmore: pair ? "यांचे सुपुत्र" : "",
    coverJoin: "व",
    join: "आणि",
    bride: pair ? "सायली" : "",
    bprefix: pair ? "चि. सौ. कां." : "",
    bm: pair ? "सौ. वैशाली" : "",
    bf: pair ? "श्री. संजय" : "",
    bs: pair ? "देशमुख" : "",
    bv: "",
    bmore: pair ? "यांची सुकन्या" : "",
    detail: "",
    together: c[5],
    date: "2027-02-14",
    time: "12:35",
    period: periods[1],
    when: "",
    ending: "संपन्न होणार आहे.",
    placeTitle: c[7],
    place: cat === 5 ? "आनंदवन, कोथरूड" : "श्री मंगल कार्यालय",
    address: "पुणे, महाराष्ट्र",
    map: "",
    qr: false,
    events: [] as Extra[],
    from: "आपले नम्र",
    host: "",
    family: pair ? "समस्त पाटील व देशमुख परिवार" : "समस्त पाटील परिवार",
    phone: "",
    message: c[6],
    request: "",
    closing: "",
    showSamples: true,
    filmPhotos: {} as Record<string, Photo>,
    photos: {} as Record<string, Photo>,
    color: "",
    bg: "",
    font: "",
    scale: 1,
    leading: 1,
    decor: true,
    western: false,
    size: 0,
    hide: [] as string[],
    style: 0,
    paper: "",
    wash: 0.7,
    accent: "",
    compact: false,
    shifts: {} as Record<string, [number, number]>,
    guest: "",
    product: "",
    ...(id >= 18 ? { ganesh: false, open: "" } : {}),
    ...(id === 21 && cat === 0
      ? { heading: "मंगल परिणय", together: "यांचा मंगल परिणय", open: "नमो बुद्धाय" }
      : {}),
    ...(id === 22 && cat === 0
      ? {
          heading: "निकाह",
          together: "यांचा निकाह",
          intro: "सप्रेम आमंत्रण",
          message: "या आनंदाच्या प्रसंगी आपण सहकुटुंब उपस्थित राहावे, ही विनंती.",
        }
      : {}),
    ...(id === 23 && cat === 0
      ? { place: "सेंट मेरी चर्च", heading: "विवाह सोहळा" }
      : {}),
    ...(id === 24 && cat === 0 ? { heading: "आनंदवार्ता" } : {}),
    ...(simple
      ? {
          ganesh: id === 12,
          open: id === 12 ? "॥ श्री गणेशाय नमः ॥" : "",
          intro: "",
          join: "व",
          gprefix: "",
          gm: "",
          gf: "",
          gs: "",
          gmore: "",
          bprefix: "",
          bm: "",
          bf: "",
          bs: "",
          bmore: "",
          together: "",
          ending: "",
          placeTitle: "",
          message:
            occasion === 0
              ? "आपण सहकुटुंब उपस्थित राहून आम्हाला आशीर्वाद द्यावेत."
              : c[6],
          from: "",
          style: cat === 0 ? 2 : 0,
        }
      : {}),
    ...(cat === 0 && filmIds.includes(id)
      ? {
          ganesh: true,
          open: "॥ श्री गणेशाय नमः ॥",
          intro: "सस्नेह निमंत्रण",
          events: [
            {
              name: "हळद समारंभ",
              date: "2027-02-13",
              time: "09:00",
              place: "पाटील निवास, पुणे",
            },
            {
              name: "मेहंदी",
              date: "2027-02-13",
              time: "15:00",
              place: "पाटील निवास, पुणे",
            },
            {
              name: "संगीत संध्या",
              date: "2027-02-13",
              time: "19:00",
              place: "श्री मंगल कार्यालय, पुणे",
            },
            {
              name: "स्वागत समारंभ",
              date: "2027-02-14",
              time: "19:00",
              place: "श्री मंगल कार्यालय, पुणे",
            },
          ],
          compact: true,
        }
      : {}),
    ...(cat === 0 && [74, 75, 76].includes(id)
      ? {
          heading: ["हळद समारंभ", "मेहंदी सोहळा", "संगीत संध्या"][id - 74],
          message: "तुमच्या उपस्थितीने आमचा आनंद द्विगुणित होईल. नक्की या!",
        }
      : {}),
    ...(theme === 3
      ? {
          heading: "मेहंदी सोहळा",
          message: "मेहंदीच्या रंगात रंगायला आणि आमचा आनंद द्विगुणित करायला नक्की या!",
        }
      : {}),
    ...(cat >= 4 ? familyDetails(cat, id) : {}),
    ...(cat > 0 && cat < 4
      ? {
          time: cat === 3 ? "19:00" : cat === 2 ? "10:00" : "11:30",
          period: cat === 3 ? "संध्याकाळी" : "सकाळी",
          message:
            cat === 3
              ? "नवदांपत्याला आशीर्वाद देण्यासाठी स्वागत समारंभ व स्नेहभोजनाला अवश्य या."
              : c[6],
        }
      : {}),
    ...(theme === 4
      ? {
          heading: "संगीत संध्या",
          message: "गाणी, नृत्य आणि गप्पांनी रंगणाऱ्या या मैफलीत आपले सहर्ष स्वागत आहे.",
        }
      : {}),
  };
}
export type Data = ReturnType<typeof sample>;
// Keep preview-only images out of the draft, batch renders and downloads.
export function samplePhotosFor(d: Data): Data["photos"] | undefined {
  if (d.product || d.cat >= 4 || Object.keys(d.photos).length) return;
  if (templates[d.id].portrait || newFilmIds.includes(d.id))
    return galleryPhotos(base);
  if (d.id === 37 || d.id === 38)
    return {
      couple: {
        url:
          base + "samples/" + (d.id === 38 ? "backdrop" : "couple") + ".webp",
        zoom: 1,
        x: 0.5,
        y: 0.5,
      },
    };
}
export const validMap = (link: string) => {
  try {
    const u = new URL(link);
    return (
      u.protocol === "https:" &&
      [
        "maps.app.goo.gl",
        "goo.gl",
        "google.com",
        "www.google.com",
        "maps.google.com",
        "www.google.co.in",
        "maps.google.co.in",
      ].includes(u.hostname)
    );
  } catch {
    return false;
  }
};
