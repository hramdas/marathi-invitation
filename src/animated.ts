import { occasionEffects } from "./occasions";
import { filmIds } from "./stories";
import { sets } from "./sets";
// Template IDs are stored in browser drafts. Append new designs after these.
export const animated = [
  [
    "rose-shower",
    "गुलाबपुष्पांची वृष्टी",
    "Rose shower",
    3,
    "#fff3ec",
    "#592839",
    "#a02348",
    "गुलाबी फुलांच्या महिरपीतून अलगद झरणाऱ्या पाकळ्यांसह लग्नपत्रिका बनवा. वर-वधूंची नावे आणि लग्नाची वेळ मध्यभागी दिसतील.",
    "Rose petals drift past a blush floral arch. Add both names and the muhurta, then save your invitation as a video.",
  ],
  [
    "diya-glow",
    "दीपज्योत",
    "Diya glow",
    1,
    "#35152f",
    "#fff0cf",
    "#ffcc75",
    "जांभळ्या पार्श्वभूमीवर तेवणाऱ्या पणत्या आणि सोनरी रांगोळी. संध्याकाळच्या सोहळ्याची वेळ आणि ठिकाण जोडा.",
    "Flickering lamps and gold rangoli frame a plum invitation. Add the evening ceremony time and venue.",
  ],
  [
    "fort-fireworks",
    "गडावरची रोषणाई",
    "Fort fireworks",
    2,
    "#0c2540",
    "#fff5da",
    "#ffcd84",
    "गडाच्या तटबंदीवर रंगीबेरंगी आतषबाजी. स्वागत समारंभासाठी वेळ आणि पत्ता लिहून व्हिडिओ जतन करा.",
    "Fireworks bloom above a hill fort at night. Set the reception time and address, then download a Marathi video invitation.",
  ],
  [
    "marigold-portraits",
    "झेंडूची बरसात",
    "Marigold portraits",
    5,
    "#fffae6",
    "#244435",
    "#a14312",
    "झेंडूचे तोरण आणि भिरभिरणारी फुले यांच्यामध्ये वधू-वरांचे फोटो जोडा. व्हिडिओ जतन करण्यापूर्वी दोन्ही फोटो तपासा.",
    "Marigolds spin beneath mango-leaf torans. Upload both portraits and check the crop before saving the video.",
  ],
] as const;
export const weddingAnimatedIds = [
  ...animated.map((_, i) => 52 + i),
  ...filmIds,
  ...sets.map(([, video]) => video),
];
export const animatedIds = [
  ...weddingAnimatedIds,
  ...Object.keys(occasionEffects).map(Number),
];
export const animatedSlug = "animated-marathi-lagna-patrika";
