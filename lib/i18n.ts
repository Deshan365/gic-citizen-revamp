/**
 * Interface strings in English, Sinhala and Tamil.
 * The Sinhala and Tamil strings are drafts and need a native-speaker review
 * before anything here is treated as final wording.
 */

export const LANGS = ["en", "si", "ta"] as const
export type Lang = (typeof LANGS)[number]

export const LANG_LABEL: Record<Lang, string> = {
  en: "English",
  si: "සිංහල",
  ta: "தமிழ்",
}

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value)
}

const en = {
  site: {
    name: "Government Information Center",
    short: "GIC",
    country: "Sri Lanka",
    skip: "Skip to main content",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    language: "Language",
    mainNav: "Main",
    beta: "Beta",
  },
  nav: {
    home: "Home",
    departments: "Departments",
    about: "About",
    chat: "Ask the assistant",
  },
  home: {
    greeting: "Welcome",
    sub: "Clear answers on government services, from official sources.",
  },
  composer: {
    label: "Your question",
    placeholder: "Type your question",
    send: "Send",
    stop: "Stop answer",
    privacy: "Remove personal information before sending.",
    limit: "Up to 1,000 characters. One question at a time works best.",
    left: (n: number) => `${n} characters left`,
    example: (q: string) => `Try “${q}”`,
  },
  chat: {
    title: "GIC Assistant",
    ai: "AI",
    newChat: "New chat",
    newChatTitle: "Start a new chat?",
    newChatBody:
      "This clears the current conversation. Copy anything you want to keep first.",
    keep: "Keep chatting",
    startNew: "Start new chat",
    open1:
      "I can explain how government services work: what you need, where to go and the steps.",
    open2:
      "I can't check your personal case status, give legal advice or decide if you are eligible.",
    starters: "Starter questions",
    followUps: "Follow-up questions",
    rephrases: "Ask another way",
    examples: "Questions I can answer",
    notFound:
      "I couldn't find an answer to that. It isn't in the approved government content yet, so I won't guess.",
    notFoundFee:
      "I couldn't find the fee. It isn't in the approved government content yet, so I won't guess.",
    tryAnother: "Try asking another way, using one of the questions below.",
    offTopic:
      "I can only help with Sri Lankan government services. Here are two questions I can answer.",
    clarify: "Which certificate do you mean?",
    continue: "Continue",
    help: "Talk to a person: call",
    allDepartments: "Browse all departments",
    searching: "Searching government documents",
    searched: "Searched government documents",
    writing: "Writing your answer",
    yourPrivacy: "Your privacy",
    howItWorks: "How it works",
    privacyBody: [
      "Don't put your name, NIC number, phone number, passwords or other personal details in a question. The assistant doesn't need them, and the question box warns you when it spots them.",
      "Answers come from published government information, not from your records.",
      "In this preview, your questions and feedback stay in this browser and are not sent anywhere.",
    ],
    howBody: [
      "Each answer comes from approved government documents and links to its source. If the answer isn't there, it says so instead of guessing.",
      "Check fees, dates and opening hours with the department before you go.",
    ],
    feedback: {
      good: "Good answer",
      bad: "Bad answer",
      thanks: "Thank you",
      helps: "Your feedback helps us improve",
      more: "Share more feedback",
      helpful: "What was helpful?",
      wrong: "What went wrong?",
      details: "Add details",
      submit: "Submit",
      sending: "Sending…",
      sent: "Thanks. Your feedback was sent.",
      close: "Close",
    },
    copy: "Copy answer",
    copied: "Copied",
    print: "Print",
    viewSource: "View source",
    englishOnly: "English only",
    newTab: "(opens in a new tab)",
    topic: "Topic",
    sample: "Sample answer, shown in English in this prototype.",
    you: "You asked",
    assistant: "GIC Assistant answered",
    conversation: "Conversation",
    scrollEnd: "Scroll to latest message",
  },
  intents: {
    passport: "How do I renew my passport?",
    birth: "How do I get a birth certificate?",
    business: "How do I register a business?",
    nic: "How do I apply for a new NIC?",
    fee: "How much does it cost?",
    where: "Where do I submit the form?",
    docs: "Which documents do I need?",
    certBirth: "Birth certificate",
    certMarriage: "Marriage certificate",
    certDeath: "Death certificate",
  },
  departments: {
    h1: "Government Services and Departments",
    sub: "Browse departments or ask the assistant about a service.",
    searchLabel: "Find a department by name",
    count: (n: number) => (n === 1 ? "1 service" : `${n} services`),
    shown: (n: number) =>
      n === 1 ? "1 department shown" : `${n} departments shown`,
    none: "No department matches that name. Check the spelling or ask the assistant.",
    services: "Services",
    askHeading: "Ask a question about this page",
    askPlaceholder: "For example, which form do I need?",
    askThis: "Ask about this service",
    englishContent: "Department content is shown in English in this prototype.",
  },
  about: {
    h1: "About GIC",
    sub: "Government Information Centre. Your trusted gateway to government services and information.",
    missionTitle: "Our mission",
    mission:
      "To provide accessible, reliable and comprehensive government information and services to all citizens, with transparency and efficient service delivery across all government agencies.",
    visionTitle: "Our vision",
    vision:
      "A digital-first government platform that gives citizens instant access to services, information and support from anywhere, at any time.",
    valuesTitle: "Core values",
    values: [
      ["Citizen-centric", "Services designed with citizens in mind"],
      ["Fast and efficient", "Quick access to government services"],
      ["Transparent", "Open and accountable governance"],
      ["Reliable", "Information you can reach at any hour"],
    ] as [string, string][],
  },
  footer: {
    quick: "Quick links",
    legal: "Legal",
    accessibility: "Accessibility",
    privacy: "Privacy policy",
    contact: "Contact us",
    hotline: "Government Information Center hotline",
    address: "Presidential Secretariat, Galle Face Center Road, Colombo 1, Sri Lanka.",
    rights: "© 2026 Government of Sri Lanka. All rights reserved.",
  },
}

export type Dict = typeof en

const si: Dict = {
  site: {
    name: "රජයේ තොරතුරු මධ්‍යස්ථානය",
    short: "GIC",
    country: "ශ්‍රී ලංකාව",
    skip: "ප්‍රධාන අන්තර්ගතයට යන්න",
    toDark: "අඳුරු තේමාවට මාරු වන්න",
    toLight: "ආලෝක තේමාවට මාරු වන්න",
    language: "භාෂාව",
    mainNav: "ප්‍රධාන",
    beta: "බීටා",
  },
  nav: {
    home: "මුල් පිටුව",
    departments: "දෙපාර්තමේන්තු",
    about: "අප ගැන",
    chat: "සහායකයාගෙන් අසන්න",
  },
  home: {
    greeting: "ආයුබෝවන්",
    sub: "රජයේ සේවා පිළිබඳ පැහැදිලි පිළිතුරු, නිල මූලාශ්‍රවලින්.",
  },
  composer: {
    label: "ඔබේ ප්‍රශ්නය",
    placeholder: "ඔබේ ප්‍රශ්නය ටයිප් කරන්න",
    send: "යවන්න",
    stop: "පිළිතුර නවත්වන්න",
    privacy: "යැවීමට පෙර පෞද්ගලික තොරතුරු ඉවත් කරන්න.",
    limit: "අකුරු 1,000 දක්වා. වරකට එක් ප්‍රශ්නයක් ඇසීම වඩාත් සුදුසුය.",
    left: (n) => `තව අකුරු ${n}ක් ඉතිරිව ඇත`,
    example: (q) => `උදා: “${q}”`,
  },
  chat: {
    title: "GIC සහායක",
    ai: "AI",
    newChat: "නව සංවාදයක්",
    newChatTitle: "නව සංවාදයක් ආරම්භ කරන්නද?",
    newChatBody:
      "මෙයින් දැනට ඇති සංවාදය මැකී යයි. තබා ගත යුතු දේ පළමුව පිටපත් කර ගන්න.",
    keep: "සංවාදය දිගටම කරන්න",
    startNew: "නව සංවාදයක් අරඹන්න",
    open1:
      "රජයේ සේවා ක්‍රියා කරන ආකාරය මට පැහැදිලි කළ හැක: ඔබට අවශ්‍ය දේ, යා යුතු ස්ථානය සහ පියවර.",
    open2:
      "ඔබේ පෞද්ගලික ගොනුවේ තත්ත්වය පරීක්ෂා කිරීමට, නීති උපදෙස් දීමට හෝ ඔබ සුදුසුකම් ලබන්නේදැයි තීරණය කිරීමට මට නොහැක.",
    starters: "ආරම්භක ප්‍රශ්න",
    followUps: "ඊළඟ ප්‍රශ්න",
    rephrases: "වෙනත් ආකාරයකින් අසන්න",
    examples: "මට පිළිතුරු දිය හැකි ප්‍රශ්න",
    notFound:
      "එයට පිළිතුරක් මට සොයා ගත නොහැකි විය. එය තවම අනුමත රජයේ අන්තර්ගතයේ නැති නිසා මම අනුමාන නොකරමි.",
    notFoundFee:
      "ගාස්තුව මට සොයා ගත නොහැකි විය. එය තවම අනුමත රජයේ අන්තර්ගතයේ නැති නිසා මම අනුමාන නොකරමි.",
    tryAnother: "පහත ප්‍රශ්නවලින් එකක් භාවිත කර වෙනත් ආකාරයකින් අසා බලන්න.",
    offTopic:
      "මට උදව් කළ හැක්කේ ශ්‍රී ලංකා රජයේ සේවා ගැන පමණි. මට පිළිතුරු දිය හැකි ප්‍රශ්න දෙකක් මෙන්න.",
    clarify: "ඔබ අදහස් කරන්නේ කුමන සහතිකයද?",
    continue: "ඉදිරියට",
    help: "පුද්ගලයෙකු සමඟ කතා කරන්න: අමතන්න",
    allDepartments: "සියලු දෙපාර්තමේන්තු බලන්න",
    searching: "රජයේ ලේඛන සොයමින්",
    searched: "රජයේ ලේඛන සෙවීම අවසන්",
    writing: "ඔබේ පිළිතුර ලියමින්",
    yourPrivacy: "ඔබේ රහස්‍යතාව",
    howItWorks: "මෙය ක්‍රියා කරන ආකාරය",
    privacyBody: [
      "ඔබේ නම, ජා.හැ.අ. අංකය, දුරකථන අංකය, මුරපද හෝ වෙනත් පුද්ගලික තොරතුරු ප්‍රශ්නයකට ඇතුළත් නොකරන්න. සහායකයාට ඒවා අවශ්‍ය නැති අතර, ඒවා හඳුනාගත් විට ප්‍රශ්න පෙට්ටිය ඔබට අනතුරු අඟවයි.",
      "පිළිතුරු ලැබෙන්නේ ප්‍රකාශිත රජයේ තොරතුරුවලින් මිස ඔබේ වාර්තාවලින් නොවේ.",
      "මෙම පෙරදසුනේදී ඔබේ ප්‍රශ්න සහ ප්‍රතිචාර මෙම බ්‍රවුසරයේ පමණක් පවතින අතර කොතැනකටවත් යවනු නොලැබේ.",
    ],
    howBody: [
      "සෑම පිළිතුරක්ම අනුමත රජයේ ලේඛනවලින් ලැබෙන අතර එහි මූලාශ්‍රයට සබැඳියක් ඇත. පිළිතුර එහි නොමැති නම්, අනුමාන කරනවා වෙනුවට එය එසේ පවසයි.",
      "යාමට පෙර ගාස්තු, දින සහ විවෘත වේලාවන් අදාළ දෙපාර්තමේන්තුවෙන් තහවුරු කරගන්න.",
    ],
    feedback: {
      good: "හොඳ පිළිතුරක්",
      bad: "නරක පිළිතුරක්",
      thanks: "ස්තූතියි",
      helps: "ඔබේ අදහස් අපට දියුණු වීමට උපකාරී වේ",
      more: "තවත් අදහස් බෙදාගන්න",
      helpful: "උපකාරී වූයේ කුමක්ද?",
      wrong: "වැරදුණේ කුමක්ද?",
      details: "විස්තර එක් කරන්න",
      submit: "යවන්න",
      sending: "යවමින්…",
      sent: "ස්තූතියි. ඔබේ අදහස් යවන ලදී.",
      close: "වසන්න",
    },
    copy: "පිළිතුර පිටපත් කරන්න",
    copied: "පිටපත් විය",
    print: "මුද්‍රණය",
    viewSource: "මූලාශ්‍රය බලන්න",
    englishOnly: "ඉංග්‍රීසියෙන් පමණි",
    newTab: "(නව පටිත්තක විවෘත වේ)",
    topic: "මාතෘකාව",
    sample: "ආදර්ශ පිළිතුර. මෙම මූලාකෘතියේ ඉංග්‍රීසියෙන් පෙන්වයි.",
    you: "ඔබ ඇසුවේ",
    assistant: "GIC සහායකයාගේ පිළිතුර",
    conversation: "සංවාදය",
    scrollEnd: "අලුත්ම පණිවිඩයට යන්න",
  },
  intents: {
    passport: "මගේ ගමන් බලපත්‍රය අලුත් කරන්නේ කෙසේද?",
    birth: "උප්පැන්න සහතිකයක් ලබා ගන්නේ කෙසේද?",
    business: "ව්‍යාපාරයක් ලියාපදිංචි කරන්නේ කෙසේද?",
    nic: "නව ජාතික හැඳුනුම්පතකට අයදුම් කරන්නේ කෙසේද?",
    fee: "එයට කොපමණ මුදලක් වැය වේද?",
    where: "පෝරමය භාර දෙන්නේ කොහේද?",
    docs: "මට අවශ්‍ය ලේඛන මොනවාද?",
    certBirth: "උප්පැන්න සහතිකය",
    certMarriage: "විවාහ සහතිකය",
    certDeath: "මරණ සහතිකය",
  },
  departments: {
    h1: "රජයේ සේවා සහ දෙපාර්තමේන්තු",
    sub: "දෙපාර්තමේන්තු බලන්න, නැතහොත් සේවාවක් ගැන සහායකයාගෙන් අසන්න.",
    searchLabel: "නම අනුව දෙපාර්තමේන්තුවක් සොයන්න",
    count: (n) => `සේවා ${n}`,
    shown: (n) => `දෙපාර්තමේන්තු ${n}ක් පෙන්වයි`,
    none: "එම නමට ගැළපෙන දෙපාර්තමේන්තුවක් නැත. අක්ෂර වින්‍යාසය පරීක්ෂා කරන්න, නැතහොත් සහායකයාගෙන් අසන්න.",
    services: "සේවා",
    askHeading: "මෙම පිටුව ගැන ප්‍රශ්නයක් අසන්න",
    askPlaceholder: "උදාහරණයක් ලෙස, මට අවශ්‍ය පෝරමය කුමක්ද?",
    askThis: "මෙම සේවාව ගැන අසන්න",
    englishContent: "මෙම මූලාකෘතියේ දෙපාර්තමේන්තු අන්තර්ගතය ඉංග්‍රීසියෙන් පෙන්වයි.",
  },
  about: {
    h1: "GIC ගැන",
    sub: "රජයේ තොරතුරු මධ්‍යස්ථානය. රජයේ සේවා සහ තොරතුරු සඳහා ඔබේ විශ්වාසනීය දොරටුව.",
    missionTitle: "අපගේ මෙහෙවර",
    mission:
      "සියලු රජයේ ආයතන හරහා විනිවිදභාවයෙන් සහ කාර්යක්ෂමව, සියලු පුරවැසියන්ට ළඟා විය හැකි, විශ්වාසනීය සහ සවිස්තරාත්මක රජයේ තොරතුරු සහ සේවා ලබා දීම.",
    visionTitle: "අපගේ දැක්ම",
    vision:
      "ඕනෑම තැනක සිට, ඕනෑම වේලාවක සේවා, තොරතුරු සහ සහාය වෙත පුරවැසියන්ට ක්ෂණික ප්‍රවේශය ලබා දෙන ඩිජිටල් රජයේ වේදිකාවක්.",
    valuesTitle: "මූලික වටිනාකම්",
    values: [
      ["පුරවැසියා කේන්ද්‍ර කරගත්", "පුරවැසියන් ගැන සිතා සැලසුම් කළ සේවා"],
      ["වේගවත් සහ කාර්යක්ෂම", "රජයේ සේවා වෙත ඉක්මන් ප්‍රවේශය"],
      ["විනිවිද පෙනෙන", "විවෘත සහ වගවීමක් ඇති පාලනය"],
      ["විශ්වාසනීය", "ඕනෑම වේලාවක ලබා ගත හැකි තොරතුරු"],
    ],
  },
  footer: {
    quick: "ඉක්මන් සබැඳි",
    legal: "නීතිමය",
    accessibility: "ප්‍රවේශ්‍යතාව",
    privacy: "රහස්‍යතා ප්‍රතිපත්තිය",
    contact: "අප අමතන්න",
    hotline: "රජයේ තොරතුරු මධ්‍යස්ථානයේ ක්ෂණික ඇමතුම් අංකය",
    address: "ජනාධිපති ලේකම් කාර්යාලය, ගාලු මුවදොර මධ්‍යම පාර, කොළඹ 1, ශ්‍රී ලංකාව.",
    rights: "© 2026 ශ්‍රී ලංකා රජය. සියලු හිමිකම් ඇවිරිණි.",
  },
}

const ta: Dict = {
  site: {
    name: "அரசாங்க தகவல் மையம்",
    short: "GIC",
    country: "இலங்கை",
    skip: "முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்",
    toDark: "இருண்ட தோற்றத்திற்கு மாற்றவும்",
    toLight: "ஒளி தோற்றத்திற்கு மாற்றவும்",
    language: "மொழி",
    mainNav: "முதன்மை",
    beta: "பீட்டா",
  },
  nav: {
    home: "முகப்பு",
    departments: "திணைக்களங்கள்",
    about: "எம்மைப் பற்றி",
    chat: "உதவியாளரிடம் கேளுங்கள்",
  },
  home: {
    greeting: "வணக்கம்",
    sub: "அரசாங்க சேவைகள் பற்றிய தெளிவான பதில்கள், உத்தியோகபூர்வ மூலங்களிலிருந்து.",
  },
  composer: {
    label: "உங்கள் கேள்வி",
    placeholder: "உங்கள் கேள்வியைத் தட்டச்சு செய்யவும்",
    send: "அனுப்பு",
    stop: "பதிலை நிறுத்து",
    privacy: "அனுப்புவதற்கு முன் தனிப்பட்ட தகவல்களை நீக்கவும்.",
    limit: "1,000 எழுத்துகள் வரை. ஒரு நேரத்தில் ஒரு கேள்வி கேட்பது சிறந்தது.",
    left: (n) => `இன்னும் ${n} எழுத்துகள் உள்ளன`,
    example: (q) => `எ.கா: “${q}”`,
  },
  chat: {
    title: "GIC உதவியாளர்",
    ai: "AI",
    newChat: "புதிய உரையாடல்",
    newChatTitle: "புதிய உரையாடலைத் தொடங்கவா?",
    newChatBody:
      "இது தற்போதைய உரையாடலை அழிக்கும். வைத்திருக்க வேண்டியதை முதலில் நகலெடுக்கவும்.",
    keep: "உரையாடலைத் தொடரவும்",
    startNew: "புதிய உரையாடலைத் தொடங்கு",
    open1:
      "அரசாங்க சேவைகள் எவ்வாறு செயல்படுகின்றன என்பதை என்னால் விளக்க முடியும்: உங்களுக்குத் தேவையானவை, செல்ல வேண்டிய இடம் மற்றும் படிகள்.",
    open2:
      "உங்கள் தனிப்பட்ட விண்ணப்ப நிலையைச் சரிபார்க்கவோ, சட்ட ஆலோசனை வழங்கவோ, நீங்கள் தகுதியானவரா என்று முடிவு செய்யவோ என்னால் முடியாது.",
    starters: "தொடக்கக் கேள்விகள்",
    followUps: "தொடர் கேள்விகள்",
    rephrases: "வேறு விதமாகக் கேளுங்கள்",
    examples: "என்னால் பதிலளிக்கக்கூடிய கேள்விகள்",
    notFound:
      "அதற்கான பதிலை என்னால் கண்டுபிடிக்க முடியவில்லை. அது அங்கீகரிக்கப்பட்ட அரசாங்க உள்ளடக்கத்தில் இன்னும் இல்லை, எனவே நான் ஊகிக்க மாட்டேன்.",
    notFoundFee:
      "கட்டணத்தை என்னால் கண்டுபிடிக்க முடியவில்லை. அது அங்கீகரிக்கப்பட்ட அரசாங்க உள்ளடக்கத்தில் இன்னும் இல்லை, எனவே நான் ஊகிக்க மாட்டேன்.",
    tryAnother: "கீழே உள்ள கேள்விகளில் ஒன்றைப் பயன்படுத்தி வேறு விதமாகக் கேட்டுப் பாருங்கள்.",
    offTopic:
      "இலங்கை அரசாங்க சேவைகள் பற்றி மட்டுமே என்னால் உதவ முடியும். என்னால் பதிலளிக்கக்கூடிய இரண்டு கேள்விகள் இதோ.",
    clarify: "நீங்கள் எந்தச் சான்றிதழைக் குறிப்பிடுகிறீர்கள்?",
    continue: "தொடரவும்",
    help: "ஒருவருடன் பேச அழைக்கவும்:",
    allDepartments: "அனைத்து திணைக்களங்களையும் பார்க்கவும்",
    searching: "அரசாங்க ஆவணங்களைத் தேடுகிறது",
    searched: "அரசாங்க ஆவணங்கள் தேடப்பட்டன",
    writing: "உங்கள் பதிலை எழுதுகிறது",
    yourPrivacy: "உங்கள் தனியுரிமை",
    howItWorks: "இது எவ்வாறு செயல்படுகிறது",
    privacyBody: [
      "உங்கள் பெயர், தேசிய அடையாள அட்டை எண், தொலைபேசி எண், கடவுச்சொற்கள் அல்லது பிற தனிப்பட்ட விவரங்களைக் கேள்வியில் சேர்க்க வேண்டாம். உதவியாளருக்கு அவை தேவையில்லை; அவற்றைக் கண்டால் கேள்விப் பெட்டி உங்களை எச்சரிக்கும்.",
      "பதில்கள் வெளியிடப்பட்ட அரசாங்கத் தகவல்களிலிருந்து வருகின்றன, உங்கள் பதிவுகளிலிருந்து அல்ல.",
      "இந்த முன்னோட்டத்தில், உங்கள் கேள்விகளும் கருத்துகளும் இந்த உலாவியில் மட்டுமே இருக்கும், எங்கும் அனுப்பப்படாது.",
    ],
    howBody: [
      "ஒவ்வொரு பதிலும் அங்கீகரிக்கப்பட்ட அரசாங்க ஆவணங்களிலிருந்து வருகிறது, அதன் மூலத்திற்கான இணைப்புடன். பதில் அங்கு இல்லையென்றால், ஊகிக்காமல் அதையே சொல்லும்.",
      "செல்வதற்கு முன் கட்டணங்கள், தேதிகள் மற்றும் திறக்கும் நேரங்களைத் துறையிடம் உறுதிப்படுத்துங்கள்.",
    ],
    feedback: {
      good: "நல்ல பதில்",
      bad: "மோசமான பதில்",
      thanks: "நன்றி",
      helps: "உங்கள் கருத்து எங்களை மேம்படுத்த உதவுகிறது",
      more: "மேலும் கருத்துப் பகிரவும்",
      helpful: "எது உதவியாக இருந்தது?",
      wrong: "என்ன தவறு நடந்தது?",
      details: "விவரங்களைச் சேர்க்கவும்",
      submit: "அனுப்பு",
      sending: "அனுப்புகிறது…",
      sent: "நன்றி. உங்கள் கருத்து அனுப்பப்பட்டது.",
      close: "மூடு",
    },
    copy: "பதிலை நகலெடு",
    copied: "நகலெடுக்கப்பட்டது",
    print: "அச்சிடு",
    viewSource: "மூலத்தைப் பார்க்கவும்",
    englishOnly: "ஆங்கிலத்தில் மட்டும்",
    newTab: "(புதிய தாவலில் திறக்கும்)",
    topic: "தலைப்பு",
    sample: "மாதிரிப் பதில். இந்த முன்மாதிரியில் ஆங்கிலத்தில் காட்டப்படுகிறது.",
    you: "நீங்கள் கேட்டது",
    assistant: "GIC உதவியாளரின் பதில்",
    conversation: "உரையாடல்",
    scrollEnd: "சமீபத்திய செய்திக்குச் செல்லவும்",
  },
  intents: {
    passport: "எனது கடவுச்சீட்டை எவ்வாறு புதுப்பிப்பது?",
    birth: "பிறப்புச் சான்றிதழை எவ்வாறு பெறுவது?",
    business: "வணிகத்தை எவ்வாறு பதிவு செய்வது?",
    nic: "புதிய தேசிய அடையாள அட்டைக்கு எவ்வாறு விண்ணப்பிப்பது?",
    fee: "இதற்கு எவ்வளவு செலவாகும்?",
    where: "படிவத்தை எங்கே சமர்ப்பிப்பது?",
    docs: "எனக்கு என்ன ஆவணங்கள் தேவை?",
    certBirth: "பிறப்புச் சான்றிதழ்",
    certMarriage: "திருமணச் சான்றிதழ்",
    certDeath: "இறப்புச் சான்றிதழ்",
  },
  departments: {
    h1: "அரசாங்க சேவைகள் மற்றும் திணைக்களங்கள்",
    sub: "திணைக்களங்களைப் பார்க்கவும், அல்லது ஒரு சேவை பற்றி உதவியாளரிடம் கேளுங்கள்.",
    searchLabel: "பெயரால் திணைக்களத்தைத் தேடுங்கள்",
    count: (n) => `${n} சேவைகள்`,
    shown: (n) => `${n} திணைக்களங்கள் காட்டப்படுகின்றன`,
    none: "அந்தப் பெயருடன் பொருந்தும் திணைக்களம் இல்லை. எழுத்துப்பிழையைச் சரிபார்க்கவும், அல்லது உதவியாளரிடம் கேளுங்கள்.",
    services: "சேவைகள்",
    askHeading: "இந்தப் பக்கம் பற்றி ஒரு கேள்வி கேளுங்கள்",
    askPlaceholder: "உதாரணமாக, எனக்கு எந்தப் படிவம் தேவை?",
    askThis: "இந்தச் சேவை பற்றிக் கேளுங்கள்",
    englishContent: "இந்த முன்மாதிரியில் திணைக்கள உள்ளடக்கம் ஆங்கிலத்தில் காட்டப்படுகிறது.",
  },
  about: {
    h1: "GIC பற்றி",
    sub: "அரசாங்க தகவல் மையம். அரசாங்க சேவைகள் மற்றும் தகவல்களுக்கான உங்கள் நம்பகமான நுழைவாயில்.",
    missionTitle: "எமது பணி",
    mission:
      "அனைத்து அரசாங்க நிறுவனங்களிலும் வெளிப்படைத்தன்மையுடனும் திறமையான சேவையுடனும், அனைத்து குடிமக்களுக்கும் அணுகக்கூடிய, நம்பகமான மற்றும் விரிவான அரசாங்க தகவல்களையும் சேவைகளையும் வழங்குதல்.",
    visionTitle: "எமது நோக்கு",
    vision:
      "எங்கிருந்தும், எந்த நேரத்திலும் சேவைகள், தகவல்கள் மற்றும் உதவியை குடிமக்கள் உடனடியாகப் பெறக்கூடிய டிஜிட்டல் அரசாங்கத் தளம்.",
    valuesTitle: "அடிப்படை விழுமியங்கள்",
    values: [
      ["குடிமக்களை மையமாகக் கொண்டது", "குடிமக்களை மனதில் கொண்டு வடிவமைக்கப்பட்ட சேவைகள்"],
      ["விரைவானது மற்றும் திறமையானது", "அரசாங்க சேவைகளுக்கு விரைவான அணுகல்"],
      ["வெளிப்படையானது", "திறந்த மற்றும் பொறுப்புக்கூறும் ஆட்சி"],
      ["நம்பகமானது", "எந்த நேரத்திலும் பெறக்கூடிய தகவல்"],
    ],
  },
  footer: {
    quick: "விரைவு இணைப்புகள்",
    legal: "சட்டம்",
    accessibility: "அணுகல்தன்மை",
    privacy: "தனியுரிமைக் கொள்கை",
    contact: "எம்மைத் தொடர்பு கொள்ள",
    hotline: "அரசாங்க தகவல் மைய அவசர அழைப்பு இலக்கம்",
    address: "ஜனாதிபதி செயலகம், காலி முகத்திடல் மத்திய வீதி, கொழும்பு 1, இலங்கை.",
    rights: "© 2026 இலங்கை அரசாங்கம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  },
}

const DICTS: Record<Lang, Dict> = { en, si, ta }

export function getDict(lang: Lang): Dict {
  return DICTS[lang]
}

/** Ask 14: a unique title per page and per language. */
export function pageTitle(lang: Lang, page: string): string {
  return `${page} | ${DICTS[lang].site.name}`
}
