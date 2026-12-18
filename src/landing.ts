import { occasionDesign, occasionDesigns } from "./occasions";
import { filmIds, filmSlug } from "./stories";
import { setIds, setsSlug } from "./sets";
import { weddingAnimatedIds, animatedIds, animatedSlug } from "./animated";
import { maharashtraIds } from "./maharashtra";
import { collection } from "./collection";
import { templates, categories, type Data } from "./data";

type Copy = [string, string];
export interface Landing {
  slug: string;
  title: Copy;
  intro: Copy;
  tip: Copy;
  action: Copy;
  designs: number[];
  preset: Partial<Data>;
  example: string;
}

export const pages: Landing[] = [
  {
    slug: "marathi-wedding-invitation-card",
    title: ["मराठी लग्नपत्रिकेचे नमुने", "Marathi wedding invitation cards"],
    intro: [
      "पैठणीचा काठ, फुलांची नक्षी की वधू-वरांचे फोटो? एकाच लग्नासाठी वेगवेगळे नमुने पाहा आणि तुमच्या आवडीची पत्रिका तयार करा.",
      "Compare Paithani borders, flowers and portraits for the same ceremony. Pick a design and add both families’ names in Marathi.",
    ],
    tip: [
      "दोन्ही कुटुंबांना एकच पत्रिका पाठवायची असल्यास निमंत्रक म्हणून दोन्ही आडनावे लिहा. स्वागत समारंभ वेगळ्या दिवशी असेल तर त्याची नोंद इतर कार्यक्रमांमध्ये करा.",
      "For a joint invitation, sign off with both families’ surnames. Add the reception as a separate event if it falls on another day.",
    ],
    action: ["लग्नपत्रिका तयार करा", "Make my card"],
    designs: [7, 2, 13, 0, 4, 6],
    preset: { family: "समस्त पाटील व देशमुख परिवार" },
    example:
      "आदित्य आणि सायली यांच्या शुभविवाहाचा आनंद आपल्यासोबत साजरा करण्यासाठी आम्ही दोन्ही कुटुंबे आपल्याला सहर्ष आमंत्रित करीत आहोत.",
  },
  {
    slug: "photo-lagna-patrika",
    title: [
      "फोटोसह मराठी लग्नपत्रिका",
      "Marathi wedding invitations with photos",
    ],
    intro: [
      "वर आणि वधूचे स्वतंत्र फोटो जोडा किंवा दोघांचा एकत्र फोटो निवडा. गोल, चौकोनी व कमानीच्या चौकटीत फोटो कसे दिसतात ते पाहा.",
      "Choose separate bride and groom portraits or one couple photo. Try circles, arches and square frames, then adjust each crop.",
    ],
    tip: [
      "दोघांचे चेहरे साधारण एकाच उंचीवर दिसतील असे फोटो सरकवा. फेटा किंवा मुंडावळ्या कापल्या गेल्यास आकार कमी करा. नमुन्यातील फोटो तुमच्या पत्रिकेत येणार नाहीत.",
      "Line up the eyes in both portraits. Zoom out if the frame crops the turban or mundavalya. The fictional portraits are for previews only.",
    ],
    action: ["वधू-वरांचे फोटो जोडा", "Add your photos"],
    designs: [13, 56, 67, 61, 62, 50, 51, 55, 12, 37, 38, 14, 15, 16, 17, 11],
    preset: {},
    example:
      "आमच्या आयुष्यातील या सुंदर क्षणाचे साक्षीदार व्हायला आणि आम्हाला आशीर्वाद द्यायला नक्की या!",
  },
  {
    slug: "simple-lagna-patrika",
    title: [
      "साधी आणि सुंदर मराठी लग्नपत्रिका",
      "Simple Marathi wedding invitations",
    ],
    intro: [
      "कमी शब्दांत लग्नाचे आमंत्रण द्या. वधू-वरांची नावे, मुहूर्त आणि स्थळ सहज वाचता येईल अशी सुटसुटीत पत्रिका निवडा.",
      "Keep the couple’s names, time and venue easy to find. Start with a short message and a light border, with photos optional.",
    ],
    tip: [
      "संपूर्ण पत्ता एका ओळीत बसत नसेल तर सभागृहाचे नाव वेगळे ठेवा. रस्ता, परिसर व शहर पत्त्याच्या रकान्यात लिहा. दिशांसाठी नकाशाची लिंक जोडा.",
      "Keep the hall name on its own line. Use the address field for the street, neighbourhood and city. Add a map link for directions.",
    ],
    action: ["साधी पत्रिका बनवा", "Start a simple card"],
    designs: [8, 15, 12, 17, 13],
    preset: {
      style: 2,
      intro: "",
      open: "",
      ganesh: false,
      gm: "",
      gf: "",
      gs: "",
      gmore: "",
      bm: "",
      bf: "",
      bs: "",
      bmore: "",
      gprefix: "",
      bprefix: "",
      join: "व",
      together: "",
      ending: "",
      from: "",
    },
    example: "आमच्या लग्नाला आपण सहकुटुंब यावे, हीच मनापासून इच्छा.",
  },
  {
    slug: "traditional-marathi-lagna-patrika",
    title: ["पारंपरिक मराठी लग्नपत्रिका", "Traditional Marathi lagna patrika"],
    intro: [
      "श्रीगणेश वंदना, वधू-वरांची ओळख, शुभमुहूर्त आणि कुटुंबीयांचे आग्रहाचे निमंत्रण असलेली पत्रिका तयार करा.",
      "Begin with a Ganesh invocation, introduce both families and add the muhurta. Choose an ivory, marigold or Paithani design.",
    ],
    tip: [
      "आपल्या घरच्या पद्धतीनुसार उपपदे आणि कुलदैवताचे नाव बदला. श्लोकानंतर कुटुंबीयांची नावे दिल्यास शेवटी फक्त निमंत्रक कुटुंबाचे नाव लिहिता येते.",
      "Adapt the honorifics and invocation to your family’s custom. If both sets of parents appear above the muhurta, a family sign-off is enough at the end.",
    ],
    action: ["पारंपरिक नमुना वापरा", "Use traditional wording"],
    designs: [4, 40, 41, 47, 49, 0, 5, 10, 7],
    preset: {
      verse: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
      intro: "सप्रेम नमस्कार विनंती विशेष",
    },
    example:
      "तरी या मंगलप्रसंगी आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही आग्रहाची विनंती.",
  },
  {
    slug: "marathi-wedding-invitation-pdf",
    title: [
      "छपाईसाठी मराठी लग्नपत्रिका PDF",
      "Printable Marathi wedding invitation PDF",
    ],
    intro: [
      "A5 आकारात लग्नपत्रिका तयार करा. हळद, विवाह व स्वागत समारंभाचे तपशील एकाच PDF मध्ये डाउनलोड करा.",
      "Start at A5 print size. Include the haldi, wedding and reception in one downloadable PDF, even when the details span several pages.",
    ],
    tip: [
      "डाउनलोड करण्याआधी प्रत्येक पानावरची नावे व तारीख तपासा. A5 कागदावर १००% आकारात एक प्रत छापून अक्षरे आणि कडा तपासा. फोनसाठी याच पत्रिकेचा फोटोही जतन करता येतो.",
      "Check each page before downloading. Print one proof on A5 paper at actual size and check the borders and legibility. You can also save an image for phones.",
    ],
    action: ["A5 पत्रिका तयार करा", "Create an A5 card"],
    designs: [71, 72, 73, 74, 75, 76, 1, 4, 3, 8, 2],
    preset: { size: 4 },
    example:
      "विवाह सोहळ्यानंतर स्नेहभोजनाचे आयोजन केले आहे. आपण सर्वांनी भोजनाचा आस्वाद घ्यावा.",
  },
  {
    slug: "marathi-wedding-invitation-whatsapp",
    title: [
      "WhatsApp साठी मराठी लग्नपत्रिका",
      "Marathi wedding cards for WhatsApp",
    ],
    intro: [
      "WhatsApp साठी १०८० × १३५० आकारात मराठी लग्नपत्रिका बनवा. फोटोसोबत पाठवण्यासाठी निमंत्रणाचा मजकूरही कॉपी करा.",
      "Make a 1080 × 1350 Marathi card for WhatsApp. Save the image and copy a short invitation to send alongside it.",
    ],
    tip: [
      "फोनवर पत्रिका उघडून नावे आणि वेळ स्पष्ट दिसत असल्याची खात्री करा. पाहुण्यांना थेट मार्ग पाहता यावा यासाठी नकाशाची लिंक चॅटमध्ये स्वतंत्रपणे पाठवा.",
      "Check the time and names on a phone without zooming. Send the map link separately in chat so guests can tap it. If sharing is unavailable, attach the saved image.",
    ],
    action: ["WhatsApp पत्रिका बनवा", "Create a WhatsApp card"],
    designs: [16, 9, 8, 13, 12],
    preset: { size: 1, style: 4, intro: "लग्नाला यायचं हं!" },
    example:
      "आमचं लग्न ठरलंय! हा आनंद तुमच्याशिवाय अपुरा आहे. हीच आमची प्रेमाची पत्रिका समजून नक्की या.",
  },
  {
    slug: "lagna-patrika-format-in-marathi",
    title: [
      "मराठी लग्नपत्रिकेचा मायना व मांडणी",
      "Wedding invitation format in Marathi",
    ],
    intro: [
      "पत्रिकेत काय लिहावे आणि कोणत्या क्रमाने लिहावे हे उदाहरणासह पाहा. तयार नमुन्यात नावे, तारीख आणि पत्ता बदलून तुमची पत्रिका बनवा.",
      "Follow a complete Marathi invitation format from the opening line to the hosts’ names. Replace the sample details with your own.",
    ],
    tip: [
      "१. देवतास्मरण व शीर्षक\n२. वधू-वरांची व त्यांच्या आईवडिलांची नावे\n३. विवाहाचा वार, तारीख व मुहूर्त\n४. विवाहस्थळ व संपूर्ण पत्ता\n५. इतर कार्यक्रम, निमंत्रण आणि निमंत्रकांची नावे",
      "1. Invocation and heading\n2. Couple’s names and parents\n3. Day, date and muhurta\n4. Venue and full address\n5. Other events, invitation and hosts",
    ],
    action: ["हा नमुना संपादित करा", "Edit this format"],
    designs: [0, 4, 5, 9],
    preset: { intro: "सस्नेह निमंत्रण", from: "आपले स्नेहांकित" },
    example:
      "या शुभप्रसंगी आपण सहपरिवार उपस्थित राहून सोहळ्याची शोभा वाढवावी व नवदांपत्यास आशीर्वाद द्यावेत.",
  },
  {
    slug: "marathi-wedding-invitation-message",
    title: [
      "मराठी लग्न निमंत्रण संदेश बनवा",
      "Marathi wedding invitation message generator",
    ],
    intro: [
      "पाहुण्यांसाठी वैयक्तिक संदेश तयार करा. नावे, तारीख, मुहूर्त, पत्ता व नकाशाची लिंक भरून मजकूर WhatsApp साठी कॉपी करा.",
      "Write a personal Marathi WhatsApp invite. Add names, date, time, venue and a map link, then copy the finished message.",
    ],
    tip: [
      "मित्रांसाठी आपुलकीचा तर ज्येष्ठांसाठी आदराचा मायना निवडा. शेअर करण्यापूर्वी नमुन्यातील पत्ता बदला.",
      "Choose a friendly note for friends or a formal greeting for elders. Replace the sample address before sharing.",
    ],
    action: ["संदेश तयार करा", "Personalise a message"],
    designs: [36, 18, 8],
    preset: { size: 1, style: 4 },
    example:
      "आयुष्याच्या नव्या प्रवासाची सुरुवात तुमच्या सोबतीने व्हावी, म्हणून हे खास आमंत्रण. नक्की या!",
  },
  {
    slug: "save-the-date-marathi",
    title: ["लग्नाची तारीख राखून ठेवा", "Marathi save the date maker"],
    intro: [
      "लग्नाचे ठिकाण ठरायचे आहे? फक्त दोघांची नावे आणि लग्नाची तारीख असलेले पहिले आमंत्रण पाठवा.",
      "Announce your date even before the hall is booked. Use your names, date and a personal note on a phone-sized card.",
    ],
    tip: [
      "स्थळ ठरल्यावर याच मसुद्यातून पूर्ण लग्नपत्रिका तयार करता येईल.",
      "Save a draft and switch to the full invitation once the venue is confirmed.",
    ],
    action: ["तारीख जाहीर करा", "Make a save the date"],
    designs: [32, 18, 2, 13],
    preset: {
      product: "save",
      size: 1,
      heading: "हा दिवस आमच्यासाठी राखून ठेवा",
      place: "",
      address: "",
    },
    example: "सविस्तर निमंत्रण लवकरच पाठवू. तोपर्यंत ही तारीख नक्की लक्षात ठेवा!",
  },
  {
    slug: "marathi-wedding-monogram",
    title: ["वधू-वरांच्या आद्याक्षरांचा मोनोग्राम", "Marathi wedding monogram maker"],
    intro: [
      "दोघांच्या नावांतील पहिले अक्षर आणि लग्नाची तारीख वापरून चौकोनी चिन्ह तयार करा.",
      "Turn the first Marathi letter of each name and the date into a square wedding monogram for favours and profile pictures.",
    ],
    tip: [
      "उपपदे न लिहिता फक्त नावे भरा. जोडाक्षर कसे दिसते ते पूर्वावलोकनात तपासा.",
      "Use first names without titles. Check conjuncts in the preview before saving your initials.",
    ],
    action: ["आद्याक्षरे जोडा", "Add initials"],
    designs: [33, 18, 30, 39],
    preset: { product: "monogram", heading: "शुभविवाह", size: 3 },
    example: "",
  },
  {
    slug: "marathi-wedding-banner",
    title: ["लग्नाचे स्वागत बॅनर", "Marathi wedding welcome banner"],
    intro: [
      "स्वागतासाठी वधू-वरांची नावे आणि सभागृहाचा पत्ता असलेले आडवे बॅनर बनवा.",
      "Make a 1920 × 1080 welcome banner with the couple’s names and hall address for a landscape display.",
    ],
    tip: [
      "दूरून वाचता येण्यासाठी पत्ता छोटा ठेवा. सभागृहातील स्क्रीनवर पूर्ण चित्र दिसत आहे का ते तपासा.",
      "Keep the venue line short and check the margins on the hall display before guests arrive.",
    ],
    action: ["बॅनर तयार करा", "Design a banner"],
    designs: [20, 23, 33, 19],
    preset: { product: "banner", heading: "सुस्वागतम्" },
    example: "आमच्या विवाह सोहळ्यात आपले मनःपूर्वक स्वागत!",
  },
  {
    slug: "marathi-wedding-countdown",
    title: ["लग्नाला किती दिवस बाकी?", "Marathi wedding countdown poster"],
    intro: [
      "लग्नाची तारीख निवडा. आजपासून किती दिवस उरले हे आपोआप मोजून स्टोरीसाठी पोस्टर तयार करा.",
      "Select your wedding date and calculate the days left from today. Save a Marathi countdown poster in story format.",
    ],
    tip: [
      "दिवस तुमच्या उपकरणाच्या तारखेनुसार मोजले जातात. रोज नवीन फोटो डाउनलोड करा.",
      "The number uses your device’s local date. Export a fresh poster each day to update the count.",
    ],
    action: ["दिवस मोजा", "Start the countdown"],
    designs: [27, 36, 32],
    preset: {
      product: "countdown",
      size: 2,
      heading: "लग्नाची चाहूल",
      place: "",
      address: "",
    },
    example: "आता ओढ आपल्या भेटीची!",
  },
  {
    slug: "marathi-wedding-thank-you-card",
    title: ["लग्नानंतरचे आभार पत्र", "Marathi wedding thank you cards"],
    intro: [
      "विवाहाला उपस्थित राहिलेल्या पाहुण्यांसाठी फोटो आणि आभाराचा संदेश असलेले कार्ड तयार करा.",
      "Thank your guests with a couple photo and a Marathi message. Personalise your note for family, friends or hosts.",
    ],
    tip: [
      "खास आठवण किंवा त्यांनी केलेल्या मदतीचा उल्लेख केल्यास संदेश अधिक वैयक्तिक होतो.",
      "Mention a favourite moment or a specific way your guests helped make the day special.",
    ],
    action: ["आभार माना", "Write a thank you"],
    designs: [39, 37, 14, 32],
    preset: { product: "thanks", size: 3, heading: "मनःपूर्वक आभार" },
    example:
      "तुमच्या उपस्थितीने आणि प्रेमळ शुभेच्छांनी आमचा विवाहसोहळा अविस्मरणीय झाला. तुमचे प्रेम सदैव असेच राहो!",
  },
  {
    slug: "personalized-marathi-invitations",
    title: [
      "पाहुण्यांच्या नावासह लग्नपत्रिका",
      "Personalised Marathi guest invitations",
    ],
    intro: [
      "प्रत्येक पाहुण्याच्या नावाने वेगळी पत्रिका बनवा. CSV किंवा Excel यादी वाचा आणि सर्व फोटो ZIP मध्ये घ्या.",
      "Personalise one card per guest. Import a CSV or Excel (.xlsx) file on your device and save a ZIP of the invitations.",
    ],
    tip: [
      "पहिल्या स्तंभात एका ओळीत एक नाव ठेवा. नावे तपासा आणि एक नमुना पाहून मगच सगळ्या पत्रिका तयार करा.",
      "Put one name per row in the first column. Review the list and preview one guest’s card before exporting.",
    ],
    action: ["पत्रिका तयार करा", "Set up guest invitations"],
    designs: [18, 0, 4, 25],
    preset: {},
    example: "आपण सहपरिवार उपस्थित राहून नवदांपत्यास आशीर्वाद द्यावेत.",
  },
  {
    slug: "marathi-wedding-invitation-kit",
    title: ["एका मसुद्यातून संपूर्ण लग्न संच", "Marathi wedding invitation set"],
    intro: [
      "माहिती एकदाच भरा आणि त्याच नावांनी डिजिटल पत्रिका, PDF, स्टोरी, संदेश व पोस्टर तयार करा.",
      "Enter the details once and make matching invitations, a print PDF, a story, a message and a countdown poster.",
    ],
    tip: [
      "माहिती भरल्यावर संच तयार करा. फोटो नसल्यास कोणतीही काल्पनिक व्यक्ती तुमच्या पत्रिकेत दिसणार नाही.",
      "Add your own photos before generating the set. Gallery sample portraits are excluded from exports.",
    ],
    action: ["लग्न संच तयार करा", "Make the set"],
    designs: [25, 7, 4, 0],
    preset: {},
    example: "या मंगलप्रसंगी आपली उपस्थिती आम्हाला मोलाची आहे.",
  },
  {
    slug: setsSlug,
    title: [
      "मराठी लग्नपत्रिका आणि व्हिडिओ संच",
      "Marathi wedding card and video sets",
    ],
    intro: [
      "साखरपुडा, हळद, मेहंदी, संगीत, लग्न आणि स्वागत समारंभासाठी पत्रिका व व्हिडिओच्या सहा जोड्या पाहा. नावे आणि फोटो एकदाच भरा.",
      "Choose a card and video pair for engagement, haldi, mehendi, sangeet, wedding or reception. Enter names and add photos once for both designs.",
    ],
    tip: [
      "डिझाइन निवडल्यावर ‘पत्रिका’ किंवा ‘व्हिडिओ’ दाबा. नाव, फोटो आणि तारीख तशीच राहतील. कार्यक्रमानुसार शीर्षक आणि मजकूर बदला.",
      "Select Image or Video in the editor to switch between paired designs. Your wording, dates and photos carry over. Edit the heading for your celebration.",
    ],
    action: ["संच तयार करा", "Create a matching set"],
    designs: setIds,
    preset: {},
    example: "आमच्या आनंदात सहभागी होण्यासाठी आपण सहकुटुंब अवश्य यावे.",
  },
  {
    slug: filmSlug,
    title: [
      "मराठी लग्नपत्रिका व्हिडिओ बनवा",
      "Marathi wedding invitation video maker",
    ],
    intro: [
      "लग्नपत्रिकेचा व्हिडिओ बनवण्यासाठी पैठणी, कोकण किंवा लग्नवार्ता यांसारखे डिझाइन निवडा. प्रत्येक सोहळ्याचे फोटो जोडा आणि संगीतासह MP4 जतन करा.",
      "Make a Marathi wedding invitation video with a Konkan postcard, newspaper or photo album. Add ceremony photos and download an MP4 with music.",
    ],
    tip: [
      "‘इतर कार्यक्रम’ मध्ये प्रत्येक सोहळ्याची वेळ व ठिकाण भरा. नको असलेले कार्यक्रम काढा, चित्रफीत पाहा आणि MP4 डाउनलोड करा.",
      "Edit dates and venues under Other events. Remove ceremonies you do not need, review each scene, then save the MP4 with or without music.",
    ],
    action: ["चित्रफीत बनवा", "Make a wedding film"],
    designs: filmIds,
    preset: {},
    example: "आपण सहकुटुंब उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत.",
  },
  {
    slug: animatedSlug,
    title: ["अ‍ॅनिमेटेड मराठी लग्नपत्रिका", "Animated Marathi wedding invitations"],
    intro: [
      "गुलाबाच्या पाकळ्या, मोरपैठणी, फुलपाखरे किंवा आकाशकंदील निवडा. नावे, फोटो आणि विवाहाचा मुहूर्त घालून लग्नपत्रिकेचा व्हिडिओ मोफत बनवा.",
      "Animate your Marathi wedding invitation with petals, peacocks or glowing lamps. Add names and dates, then download the animation as an MP4 or GIF.",
    ],
    tip: [
      "डिझाइन उघडून अ‍ॅनिमेशन पाहा. WhatsApp वर पाठवण्यासाठी डाउनलोडमध्ये MP4 निवडा. छपाईसाठी PDF वापरा.",
      "Open a design to preview the animation. Choose MP4 under Download for WhatsApp, or use PDF for printing.",
    ],
    action: ["व्हिडिओ बनवा", "Create video invitation"],
    designs: weddingAnimatedIds,
    preset: {},
    example: "या आनंदाच्या क्षणी आपली उपस्थिती आणि शुभाशीर्वाद लाभावेत, ही नम्र विनंती.",
  },
  {
    slug: "maharashtrian-lagna-patrika",
    title: [
      "महाराष्ट्रीय लग्नपत्रिका डिझाइन्स",
      "Maharashtrian wedding invitation designs",
    ],
    intro: [
      "पैठणीचा मोर, पुणेरी पगडी, कोकणचा किनारा की वाड्याची महिरप? तुमच्या आवडीचा नमुना निवडा आणि त्यावर लग्नाचा मजकूर लिहा.",
      "Choose Paithani peacocks, a carved wada, a Konkan seascape or a Puneri pagdi for your Marathi wedding invitation.",
    ],
    tip: [
      "फोटोसाठी कोल्हापुरी साज किंवा खणाचा काठ निवडा. दोन्ही कुटुंबांचा सविस्तर परिचय द्यायचा असल्यास पेशवाई वाडा किंवा मोरपंखी पैठणी वापरा.",
      "For paired portraits, try Kolhapuri saaj or Khan weave. Choose Peshwai wada or Paithani peacocks for a longer invitation from both families.",
    ],
    action: ["लग्नपत्रिका बनवा", "Create my invitation"],
    designs: maharashtraIds,
    preset: {},
    example:
      "या मंगलप्रसंगी आपण सहकुटुंब येऊन वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
  },
];

// Keep URLs independent of the display names and the order of the gallery.
const designs: [string, string, string][] = [
  [
    "marathi-couple",
    "वधू-वरांच्या चित्रासोबत दोन्ही कुटुंबांची नावे आणि विवाहाचा मुहूर्त लिहा.",
    "Pair the illustrated couple with both families’ names and the wedding muhurta.",
  ],
  [
    "royal-wedding",
    "गडद लाल पार्श्वभूमीवर सोनेरी अक्षरे खुलतात. छपाईपूर्वी रंगीत प्रत तपासा.",
    "Gold lettering stands out on deep red. Check a colour proof before printing.",
  ],
  [
    "peony-garden",
    "फुलांच्या नक्षीत नावे ठळक दिसण्यासाठी सुरुवातीचा मजकूर छोटा ठेवा.",
    "Keep the opening short so the names stand out against the peony border.",
  ],
  [
    "emerald-peacocks",
    "मोरांच्या हिरव्या नक्षीला सोनेरी गणेशचिन्ह आणि हलक्या रंगाची अक्षरे शोभतात.",
    "Pair emerald peacocks with a gold Ganesh emblem and light lettering.",
  ],
  [
    "traditional-ivory",
    "हस्तिदंती पार्श्वभूमीवर मंगल श्लोक आणि कुटुंबीयांची ओळख एकत्र मांडा.",
    "Use the ivory background for a blessing and a formal introduction to both families.",
  ],
  [
    "marigold-mandap",
    "झेंडूच्या तोरणाखाली विवाहाची वेळ लिहा. हळदीचा कार्यक्रम स्वतंत्रपणे जोडा.",
    "Set the muhurta under marigold garlands and list the haldi as a separate event.",
  ],
  [
    "midnight-palace",
    "गडद निळ्या नक्षीवर फिकट अक्षरे ठेवा. रात्रीच्या स्वागत समारंभाची वेळही जोडा.",
    "Use pale lettering on midnight blue and include the evening reception time.",
  ],
  [
    "paithani",
    "पैठणीच्या काठाने सजलेल्या पत्रिकेत कुलदैवताचे नाव आणि दोन्ही घराण्यांची नावे जोडा.",
    "Personalise the Paithani border design with a family invocation and both surnames.",
  ],
  [
    "botanical",
    "हिरव्या पानांच्या चौकटीत थोडक्यात आमंत्रण लिहा आणि स्थळाचा पत्ता स्पष्ट ठेवा.",
    "Use the leafy frame for a short invitation with an easy-to-read venue address.",
  ],
  [
    "rose-arch",
    "गुलाबी कमानीत काव्यात्मक आमंत्रण लिहा. एका छोट्या चारोळीसाठी जागा ठेवा.",
    "Try a poetic message beneath the rose arch and leave space for a short verse.",
  ],
  [
    "ganesha",
    "गणेशाच्या चित्राखाली घरच्या पद्धतीचा श्लोक लिहा. चिन्हाची पुनरावृत्ती टाळण्यासाठी दुसरे चिन्ह बंद करू शकता.",
    "Add your preferred verse beneath Ganesha. Switch off the optional emblem to avoid repetition.",
  ],
  [
    "wisteria",
    "जांभळ्या फुलांच्या नक्षीसोबत जोडप्याचा एकत्र फोटो निवडा. दोन्ही चेहरे मध्यभागी ठेवा.",
    "Centre a shared portrait beneath the wisteria so both faces remain in the crop.",
  ],
  [
    "ivory-circles",
    "सोनेरी वर्तुळांमध्ये दोघांचे जवळून घेतलेले फोटो ठेवा. चेहऱ्यांचा आकार सारखा दिसेल असा ठेवा.",
    "Use close-up portraits in the two gold circles and match the size of the faces.",
  ],
  [
    "sage-arches",
    "हिरव्या कमानींसाठी उभे फोटो निवडा. डोक्याच्या वर थोडी जागा सोडा.",
    "Choose upright portraits for the sage arches and leave space above each head.",
  ],
  [
    "blush-keepsakes",
    "गुलाबी चौकटींसाठी प्रकाश सारखा असलेले दोन फोटो निवडा. खालील मजकूर थोडक्यात ठेवा.",
    "Match the lighting in both keepsake frames and keep the closing message brief.",
  ],
  [
    "blue-diptych",
    "निळ्या चौकोनी चौकटींमध्ये खांद्यापर्यंतचे फोटो वापरा. पार्श्वभूमी साधी ठेवा.",
    "Try head-and-shoulder photos on plain backgrounds for the blue square frames.",
  ],
  [
    "silk-pearls",
    "एकमेकांवर येणाऱ्या गोल चौकटींसाठी दोघांचे चेहरे थोडे बाहेरच्या बाजूला सरकवा.",
    "Move each face slightly away from the overlapping edges of the pearl frames.",
  ],
  [
    "lavender-petals",
    "पाकळ्यांच्या चौकटीत चेहरा मध्यभागी ठेवा. काठावरचे दागिने दिसतात का ते तपासा.",
    "Centre each face in the lavender petals and check jewellery near the edges.",
  ],
];
for (const [slug, , , , , , , mr, en] of collection)
  designs.push([slug, mr, en]);
for (const card of occasionDesigns)
  designs.push([card.slug, card.tip, card.english]);
// The gallery names describe the artwork. The page title also identifies
// the invitation guests will receive.
const occasionNames: Record<string, Copy> = {
  "sakharpuda-rings": ["साखरपुडा", "engagement"],
  "diamond-orbit": ["साखरपुडा", "engagement"],
  "halad-paat": ["हळद", "haldi"],
  "chafa-butterflies": ["हळद", "haldi"],
  "haldi-portrait": ["हळद", "haldi"],
  "mehendi-koyari": ["मेहंदी", "mehendi"],
  "mehendi-chakra": ["मेहंदी", "mehendi"],
  "jasmine-swing": ["मेहंदी", "mehendi"],
  "dholki-sangeet": ["संगीत", "sangeet"],
  "kandil-sangeet": ["संगीत", "sangeet"],
  "violet-dance": ["संगीत", "sangeet"],
  "lotus-sarovar": ["स्वागत समारंभ", "reception"],
  "lotus-moon": ["स्वागत समारंभ", "reception"],
  "fort-fireworks": ["स्वागत समारंभ", "reception"],
};

export const templatePages = templates.map(({ id, mr, en }) => {
  const [slug, introMr, introEn] = designs[id];
  // Designs made for another occasion (birthday, housewarming…) carry its
  // category; the rest are wedding designs, some for a pre-wedding event.
  const cat = occasionDesign(id)?.cat ?? 0;
  const occasion: Copy | undefined = cat
    ? [categories[cat][1], categories[cat][2].toLowerCase()]
    : occasionNames[slug];
  const video = animatedIds.includes(id);
  const kindMr = occasion
    ? occasion[0] + (video ? " निमंत्रण व्हिडिओ" : " निमंत्रणपत्रिका")
    : video
      ? "मराठी लग्नपत्रिका व्हिडिओ"
      : "मराठी लग्नपत्रिका";
  const eventEn = occasion?.[1] ?? "wedding";
  const kindEn =
    (en.toLowerCase().includes(eventEn) ? "" : eventEn + " ") +
    (video ? "video invitation" : "invitation");
  const title: Copy = [
    slug === "wisteria"
      ? "जांभळ्या फुलांची मराठी फोटो लग्नपत्रिका"
      : mr.replace(/ चित्रफीत$/, "") + " · " + kindMr,
    en.replace(/ film$/, "") + " · Marathi " + kindEn,
  ];
  return {
    slug: "templates/" + slug,
    title,
    intro: [introMr, introEn] as Copy,
    id,
    // Legacy redirects send the page to this occasion's gallery.
    event: cat ? categories[cat][0] : eventEn,
    cat,
  };
});

export function overrides(page?: Landing): Partial<Data> {
  return page ? { ...page.preset, message: page.example } : {};
}
