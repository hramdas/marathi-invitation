// Keep the maker as the complete wedding catalogue. Guides link to the
// editor with a short list chosen for the amount and style of wording.
export const guideDesigns: Record<string, number[]> = {
  wedding: [0, 1, 2, 4, 40, 41, 47, 49, 7],
  "lagna-patrika-majkur": [0, 4, 5, 9],
  "lagna-patrika-mayna": [4, 40, 41],
  "lagna-patrika-charolya": [7, 2, 13],
  "mangal-shlok": [40, 47, 49],
  "whatsapp-lagna-nimantran": [16, 9, 8],
  "digital-patrika": [56, 62, 68, 69],
  privacy: [],
};

type Answer = [string, string, string, string];
export const questions: Record<string, Answer> = {
  wedding: [
    "दोन्ही घरची नावे कशी मांडावीत?",
    "वधू आणि वर यांच्या नावाखाली आपापल्या आईवडिलांची नावे आणि गाव लिहा. शेवटी ‘समस्त देशमुख व पाटील परिवार’ अशी संयुक्त सही देता येते.",
    "How do we include both families?",
    "List each set of parents and hometown under their child’s name. Close with both family names so guests know who is hosting.",
  ],
  "lagna-patrika-majkur": [
    "दोन कार्यक्रम असतील तर वेळ कशी लिहावी?",
    "‘हळद · शुक्रवारी सायं. ५’ आणि ‘विवाह · शनिवारी सकाळी ११’ अशा स्वतंत्र ओळी द्या. ठिकाण बदलत असेल तर दोन्ही पत्ते लिहा.",
    "How should I list two events?",
    "Give each event its own day and time. Add a separate address if the haldi and wedding venues differ.",
  ],
  "lagna-patrika-mayna": [
    "मायना कुठे लिहावा?",
    "देववंदनेनंतर आणि वधूवरांच्या नावांपूर्वी ‘सप्रेम नमस्कार विनंती विशेष’ अशी सुरुवात करा. पुढील ओळीत निमंत्रणाचा हेतू लिहा.",
    "Where does the salutation go?",
    "Place the greeting after the invocation and above the couple’s names, followed by a short invitation.",
  ],
  "lagna-patrika-charolya": [
    "चारोळीसाठी जागा कशी ठेवावी?",
    "चारही ओळी एकत्र ठेवा. ओळ दुमडली तर शब्द कमी करा. मुहूर्तासाठीची जागा मोकळी ठेवा.",
    "How do I lay out a four-line verse?",
    "Keep the four lines together. Shorten any line that wraps so the ceremony time remains prominent.",
  ],
  "mangal-shlok": [
    "श्लोक छापण्यापूर्वी काय तपासावे?",
    "मूळ प्रतीशी जोडाक्षरे, अनुस्वार आणि दंड जुळवून पाहा. श्लोकाखाली नावांपूर्वी एक ओळ रिकामी सोडा.",
    "How do I proofread the invocation?",
    "Compare conjunct letters and verse punctuation with your source. Separate the invocation from the names with a blank line.",
  ],
  "whatsapp-lagna-nimantran": [
    "WhatsApp वर पत्ता कसा पाठवावा?",
    "पत्रिकेच्या फोटोसोबत मजकुरात मंगल कार्यालयाचे नाव आणि नकाशाची लिंक पाठवा. लिंक उघडून प्रवेशद्वार तपासा.",
    "Where should I put the map link?",
    "Send the venue name and a tested map link in the chat alongside the image so guests can tap it.",
  ],
  "digital-patrika": [
    "मोबाइलवर पत्रिका कशी तपासावी?",
    "दुसऱ्या फोनवर पत्रिका उघडा. झूम न करता नावे, वेळ आणि पत्ता वाचता येतात का ते पाहा.",
    "How do I test a digital invite?",
    "Open it on another phone and check that the names, time and address are legible without zooming.",
  ],
  "save-the-date-marathi": [
    "कार्यालय ठरले नसेल तर काय लिहावे?",
    "‘आदिती आणि सारंग यांच्या लग्नासाठी १२ फेब्रुवारी २०२७ हा दिवस राखून ठेवा. पुणे • सविस्तर पत्रिका लवकरच.’ इतका संदेश पुरेसा आहे.",
    "Can we announce the date before booking the venue?",
    "Include both names, the confirmed date and the city if known. Say that a full invitation will follow.",
  ],
  "marathi-wedding-invitation-video": [
    "व्हिडिओतील तारीख सहज वाचता येते का ते कसे तपासावे?",
    "आवाज बंद करून व्हिडिओ एकदा पाहा. तारीख वाचून होण्याआधी दृश्य बदलत असेल तर त्या भागातील मजकूर कमी करा.",
    "Will the date be clear in a video?",
    "Watch once on mute. If the scene changes before you can read the date, shorten the surrounding text.",
  ],
  "marathi-wedding-invitation-pdf": [
    "छपाईसाठी नमुना कसा तपासावा?",
    "एकच प्रत मूळ आकारात छापा. कडेची नक्षी कापली जात नाही आणि मराठी जोडाक्षरे नीट दिसतात याची खात्री करा.",
    "How do we proof a print run?",
    "Print one copy at actual size. Check the edges and Marathi letterforms before ordering more.",
  ],
  "photo-lagna-patrika": [
    "फोटोतील चेहरे कापले जात असतील तर?",
    "दोन्ही बाजूंना थोडी जागा असलेला मूळ फोटो वापरा. गोल चौकटीत कपाळ आणि हनुवटी दिसतात का ते पाहा.",
    "How can I prevent cropping faces?",
    "Use an original photo with space on both sides. Check the forehead and chin inside a circular frame.",
  ],
  "marathi-wedding-countdown": [
    "उरलेले दिवस कसे मोजावेत?",
    "पोस्ट पाठवण्याच्या तारखेपासून लग्नाच्या तारखेपर्यंतचे दिवस मोजा. १५ तारखेला लग्न असेल तर १२ तारखेला ‘आणखी ३ दिवस’ लिहा.",
    "Which date starts the countdown?",
    "Count from the day you share the card. For a wedding on the 15th, a post on the 12th should say three days to go.",
  ],
  "marathi-wedding-invitation-card": [
    "नमुने निवडताना काय तुलना करावी?",
    "एकाच नावांची आणि पत्त्याची प्रत दोन नक्षींमध्ये उघडा. अक्षरे नक्षीवर जात नसलेली मांडणी निवडा.",
    "How can we compare two layouts?",
    "Preview both with the same names and full address. Choose the layout that keeps the lettering clear of the border.",
  ],
  "simple-lagna-patrika": [
    "अगदी छोट्या पत्रिकेत काय असावे?",
    "जोडीची नावे, विवाहाचा वार, तारीख, वेळ आणि ठिकाण द्या. शेवटी निमंत्रकाचे नाव एका ओळीत लिहा.",
    "What belongs on a minimal card?",
    "Keep both names, day, date, time and venue. Reserve the last line for the host.",
  ],
  "traditional-marathi-lagna-patrika": [
    "मूळ गाव आणि सध्याचा पत्ता कसे वेगळे दाखवावे?",
    "कुटुंबाच्या ओळखीत ‘मूळ गाव’ लिहा. मंगल कार्यालयाचा पत्ता ‘विवाहस्थळ’ या स्वतंत्र शीर्षकाखाली द्या.",
    "How do we distinguish a hometown from the venue?",
    "Put the ancestral village in the family introduction. Give the venue its own heading and complete address.",
  ],
  "marathi-wedding-invitation-whatsapp": [
    "गटात पाठवण्यापूर्वी कोणती चाचणी करावी?",
    "प्रथम स्वतःला फोटो पाठवा. चॅटमध्ये दिसणाऱ्या छोट्या प्रतिमेत जोडीची नावे आणि दिवस दिसतात का ते पाहा.",
    "How can I check the WhatsApp thumbnail?",
    "Send yourself the image first. Check that both names and the date remain visible in the chat preview.",
  ],
  "lagna-patrika-format-in-marathi": [
    "वेळ कुठे लिहावी?",
    "मुख्य मुहूर्त नावांनंतर स्वतंत्र ओळीत ठेवा. भोजनाची वेळ खाली वेगळी द्या.",
    "Where does the ceremony time go?",
    "Put the muhurat on a separate line after the couple’s names. List the meal time below it.",
  ],
  "marathi-wedding-invitation-message": [
    "मित्रांसाठी शेवटची ओळ कशी लिहावी?",
    "‘आपल्या गप्पांशिवाय आमच्या लग्नाची मजा अपुरीच राहील. नक्की ये!’ असा वैयक्तिक निरोप लिहा.",
    "How can I close a message to a friend?",
    "Mention something you enjoy together. For example, ‘It won’t feel like our wedding without your stories. See you there!’",
  ],
  "marathi-wedding-monogram": [
    "दोघांचे पहिले अक्षर सारखे असल्यास?",
    "एका नावाची सुरुवातीची दोन अक्षरे घ्या किंवा चिन्हाखाली दोघांची पूर्ण नावे लिहा.",
    "What if we share an initial?",
    "Use the first two letters of one name or add both full names below the mark.",
  ],
  "marathi-wedding-banner": [
    "प्रवेशद्वाराच्या फलकावर काय लिहावे?",
    "‘सायली आणि आदित्य यांच्या विवाहसोहळ्यात आपले स्वागत आहे’ एवढा मजकूर आणि आवश्यक असल्यास सभागृह क्रमांक द्या.",
    "What belongs on the entrance sign?",
    "Welcome guests with the couple’s names. Include the hall number if several weddings share the venue.",
  ],
  "marathi-wedding-thank-you-card": [
    "उपस्थित राहू न शकलेल्या पाहुण्यांसाठी काय लिहावे?",
    "‘दूरूनही तुमच्या शुभेच्छा आमच्यापर्यंत पोहोचल्या. तुमच्या प्रेमाबद्दल आम्ही दोघे आभारी आहोत.’",
    "How can we thank guests who could not travel?",
    "Try ‘Your warm wishes reached us from afar. We’re both grateful for your love.’",
  ],
  "personalized-marathi-invitations": [
    "एकाच घरातील सर्वांना कसे बोलवावे?",
    "आडनावासोबत ‘सहकुटुंब’ लिहा. प्रत पाठवताना संबोधन आणि चॅटमधील नाव पुन्हा जुळवून घ्या.",
    "How do I invite a whole household?",
    "Use the family name and invite everyone together. Match each greeting to the recipient before sending.",
  ],
  "marathi-wedding-invitation-kit": [
    "सगळ्या पत्रिकांमध्ये एकसारखे काय ठेवावे?",
    "दोन्ही नावांचे स्पेलिंग, रंग आणि दिनांक लिहिण्याची पद्धत सारखी ठेवा. प्रत्येक सोहळ्याची वेळ स्वतंत्रपणे तपासा.",
    "How can we keep the set consistent?",
    "Use the same spelling, palette and date format throughout. Proofread each ceremony time separately.",
  ],
  "marathi-wedding-card-video-sets": [
    "फोटो आणि व्हिडिओ दोन्ही कधी पाठवावेत?",
    "पहिल्यांदा व्हिडिओ पाठवा. तारीख आणि पत्ता पुन्हा पाहता यावा म्हणून त्याच चॅटमध्ये स्थिर पत्रिकाही द्या.",
    "When should I send both formats?",
    "Send the video as the introduction and the matching card for guests to check the address without replaying it.",
  ],
  "animated-marathi-lagna-patrika": [
    "हलत्या नक्षीसोबत अक्षरे कशी ठळक ठेवावीत?",
    "नक्षीच्या आत मध्यभागी लहान ओळी ठेवा. संपूर्ण हालचाल एकदा पाहून अक्षरांवर फुले येत नाहीत याची खात्री करा.",
    "How can I keep moving decorations clear of text?",
    "Keep short lines in the centre and watch one full cycle to check that the flowers stay clear of the names.",
  ],
  "maharashtrian-lagna-patrika": [
    "घरच्या परंपरेचा उल्लेख कुठे करावा?",
    "कुलदैवताचे स्मरण सुरुवातीला आणि घरच्या खास विधीचे नाव व वेळ इतर कार्यक्रमांच्या यादीत द्या.",
    "Where can we mention a family custom?",
    "Place a family invocation at the top and give a special ritual its own time in the events list.",
  ],
};
