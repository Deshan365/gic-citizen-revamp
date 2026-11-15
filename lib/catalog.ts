/**
 * The browse side's content: topics, service guides, source documents and
 * departments. Illustrative only. Department names, units and the railway
 * forms come from staging; every other title, date and summary is sample
 * wording for the prototype, not official guidance.
 */

import type { Intent } from "@/lib/assistant"
import type { TopicId as ChatTopic } from "@/lib/content"
import type { Lang } from "@/lib/i18n"

/** Text in up to three languages; English is always there. */
export type Tri = { en: string; si?: string; ta?: string }

export function pick(text: Tri, lang: Lang): { text: string; lang: Lang } {
  const own = text[lang]
  return own ? { text: own, lang } : { text: text.en, lang: "en" }
}

export const DOC_TYPES = ["form", "guide", "notice", "faq", "act", "report"] as const
export type DocType = (typeof DOC_TYPES)[number]

export type TopicKey =
  | "identity"
  | "travel"
  | "business"
  | "transport"
  | "health"
  | "land"
  | "work"
  | "permits"

export type Topic = {
  id: TopicKey
  title: Tri
  /** The need, in the citizen's own words. */
  need: Tri
}

export type Unit = { id: string; name: string }

export type Department = {
  id: string
  name: Tri
  /** Names people also use, for the A to Z filter and search. */
  aka?: string[]
  summary: string
  units: Unit[]
  site: string
  phone: string
  address: string
  /** Public counter hours (sample). */
  hours: string
}

export type Service = {
  id: string
  title: Tri
  summary: Tri
  topic: TopicKey
  department: string
  /** Who it is for, one line. */
  audience: string
  steps: string[]
  /** What to bring; a document id links to that document. */
  needs: { text: string; doc?: string }[]
  where: string
  /** How people apply: online, in person or either. */
  apply: "online" | "in-person" | "both"
  /** Sample estimate, shown as such. */
  time: string
  fee: { text: string; doc?: string }
  /** When GIC last checked the guide with the department. */
  checked: string
  docs: string[]
  popular?: boolean
  /** Hands the chat a question it has a sample answer for. */
  intent?: Intent
  chatTopic?: ChatTopic
}

export type Version = { lang: Lang; title: string; pages?: number }

export type Doc = {
  id: string
  type: DocType
  department: string
  unit: string
  topics: TopicKey[]
  versions: Version[]
  summary: string
  points: string[]
  format: "PDF" | "Web page"
  /** Original file or page on the department's own site. */
  path: string
  published: string
  updated?: string
}

export const TOPICS: Topic[] = [
  {
    id: "identity",
    title: { en: "Identity and civil records", si: "හැඳුනුම්පත් සහ සිවිල් වාර්තා", ta: "அடையாளம் மற்றும் சிவில் பதிவுகள்" },
    need: { en: "I need an ID card or a certificate", si: "මට හැඳුනුම්පතක් හෝ සහතිකයක් අවශ්‍යයි", ta: "எனக்கு அடையாள அட்டை அல்லது சான்றிதழ் தேவை" },
  },
  {
    id: "travel",
    title: { en: "Passports and travel", si: "ගමන් බලපත්‍ර සහ සංචාර", ta: "கடவுச்சீட்டுகள் மற்றும் பயணம்" },
    need: { en: "I am travelling abroad or visiting Sri Lanka", si: "මම විදේශ ගත වෙනවා හෝ ශ්‍රී ලංකාවට පැමිණෙනවා", ta: "நான் வெளிநாடு பயணிக்கிறேன் அல்லது இலங்கைக்கு வருகிறேன்" },
  },
  {
    id: "business",
    title: { en: "Tax and business", si: "බදු සහ ව්‍යාපාර", ta: "வரி மற்றும் வணிகம்" },
    need: { en: "I am starting or running a business", si: "මම ව්‍යාපාරයක් අරඹනවා හෝ පවත්වාගෙන යනවා", ta: "நான் ஒரு வணிகத்தைத் தொடங்குகிறேன் அல்லது நடத்துகிறேன்" },
  },
  {
    id: "transport",
    title: { en: "Trains and driving", si: "දුම්රිය සහ රිය පැදවීම", ta: "ரயில்கள் மற்றும் வாகனம் ஓட்டுதல்" },
    need: { en: "I am getting around Sri Lanka", si: "මම ශ්‍රී ලංකාව තුළ ගමන් කරනවා", ta: "நான் இலங்கைக்குள் பயணிக்கிறேன்" },
  },
  {
    id: "health",
    title: { en: "Health", si: "සෞඛ්‍යය", ta: "சுகாதாரம்" },
    need: { en: "I need medical care", si: "මට වෛද්‍ය ප්‍රතිකාර අවශ්‍යයි", ta: "எனக்கு மருத்துவ சிகிச்சை தேவை" },
  },
  {
    id: "land",
    title: { en: "Land and housing", si: "ඉඩම් සහ නිවාස", ta: "காணி மற்றும் வீடமைப்பு" },
    need: { en: "I need land to live on or farm", si: "මට පදිංචියට හෝ වගාවට ඉඩමක් අවශ්‍යයි", ta: "எனக்கு வசிக்க அல்லது விவசாயம் செய்ய காணி தேவை" },
  },
  {
    id: "work",
    title: { en: "Jobs in public service", si: "රාජ්‍ය සේවයේ රැකියා", ta: "அரச சேவையில் வேலைகள்" },
    need: { en: "I want to join the public service", si: "මට රාජ්‍ය සේවයට බැඳීමට අවශ්‍යයි", ta: "நான் அரச சேவையில் சேர விரும்புகிறேன்" },
  },
  {
    id: "permits",
    title: { en: "Permits and clearances", si: "අවසරපත් සහ නිෂ්කාශන", ta: "அனுமதிகள் மற்றும் அனுமதிச் சான்றுகள்" },
    need: { en: "I need permission to film, report or work on a site", si: "මට රූගත කිරීමට, වාර්තා කිරීමට හෝ ස්ථානයක වැඩ කිරීමට අවසරය අවශ්‍යයි", ta: "படமாக்க, அறிக்கையிட அல்லது ஒரு இடத்தில் பணியாற்ற எனக்கு அனுமதி தேவை" },
  },
]

export const DEPARTMENTS: Department[] = [
  {
    id: "registration-of-persons",
    name: { en: "Department for Registration of Persons", si: "පුද්ගලයින් ලියාපදිංචි කිරීමේ දෙපාර්තමේන්තුව", ta: "ஆட்பதிவுத் திணைக்களம்" },
    aka: ["DRP", "NIC office", "Registration of Persons"],
    summary: "Issues and replaces National Identity Cards.",
    units: [{ id: "nic", name: "National Identity Card Division" }],
    site: "drp.gov.lk",
    phone: "011 236 9020",
    address: "10th Floor, Suhurupaya, Battaramulla",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "registrar-general",
    name: { en: "Registrar General's Department", si: "රෙජිස්ට්‍රාර් ජනරාල් දෙපාර්තමේන්තුව", ta: "பதிவாளர் நாயகம் திணைக்களம்" },
    aka: ["RGD", "Registrar General", "births", "marriages", "deaths"],
    summary: "Registers births, marriages and deaths and issues certified copies.",
    units: [
      { id: "civil", name: "Civil Registration" },
      { id: "archives", name: "Records and Archives" },
    ],
    site: "rgd.gov.lk",
    phone: "011 288 9518",
    address: "234/A3, Denzil Kobbekaduwa Mawatha, Battaramulla",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "immigration-and-emigration",
    name: { en: "Department of Immigration and Emigration", si: "ආගමන හා විගමන දෙපාර්තමේන්තුව", ta: "குடிவரவு மற்றும் குடியகல்வுத் திணைக்களம்" },
    aka: ["Immigration", "passport office"],
    summary: "Passports, visas and citizenship services.",
    units: [
      { id: "passports", name: "Passport Division" },
      { id: "visas", name: "Visa Division" },
      { id: "citizenship", name: "Citizenship Division" },
    ],
    site: "immigration.gov.lk",
    phone: "011 532 9000",
    address: "Suhurupaya, Sri Subhuthipura Road, Battaramulla",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "inland-revenue",
    name: { en: "Inland Revenue Department (IRD)", si: "දේශීය ආදායම් දෙපාර්තමේන්තුව", ta: "உள்நாட்டு இறைவரித் திணைக்களம்" },
    aka: ["IRD", "tax office"],
    summary: "Taxpayer registration, tax returns and tax guidance.",
    units: [
      { id: "registration", name: "Taxpayer Registration" },
      { id: "policy", name: "Policy and Guidance" },
    ],
    site: "ird.gov.lk",
    phone: "1944",
    address: "Sir Chittampalam A. Gardiner Mawatha, Colombo 2",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "registrar-of-companies",
    name: { en: "Department of the Registrar of Companies", si: "සමාගම් රෙජිස්ට්‍රාර් දෙපාර්තමේන්තුව", ta: "கம்பனிகள் பதிவாளர் திணைக்களம்" },
    aka: ["ROC", "eROC", "Companies"],
    summary: "Registers companies and keeps the public register.",
    units: [{ id: "registration", name: "Company Registration" }],
    site: "drc.gov.lk",
    phone: "011 268 9208",
    address: "400 D. R. Wijewardena Mawatha, Colombo 10",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "railways",
    name: { en: "Department of Railways", si: "දුම්රිය දෙපාර්තමේන්තුව", ta: "புகையிரதத் திணைக்களம்" },
    aka: ["SLR", "Sri Lanka Railways"],
    summary: "Train services, tickets, season passes and railway permits.",
    units: [
      { id: "motive-power", name: "Chief Engineer, Motive Power" },
      { id: "way-works", name: "Chief Engineer, Way and Works" },
      { id: "commercial", name: "Commercial Division" },
    ],
    site: "railway.gov.lk",
    phone: "1971",
    address: "Olcott Mawatha, Colombo 10",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "motor-traffic",
    name: { en: "Department of Motor Traffic", si: "මෝටර් රථ ප්‍රවාහන දෙපාර්තමේන්තුව", ta: "மோட்டார் போக்குவரத்துத் திணைக்களம்" },
    aka: ["DMT", "Motor Traffic", "RMV"],
    summary: "Driving licences and vehicle registration.",
    units: [{ id: "licences", name: "Driving Licences" }],
    site: "dmt.gov.lk",
    phone: "011 203 3333",
    address: "341 Elvitigala Mawatha, Colombo 5",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "health",
    name: { en: "Department of Health", si: "සෞඛ්‍ය දෙපාර්තමේන්තුව", ta: "சுகாதாரத் திணைக்களம்" },
    aka: ["Ministry of Health"],
    summary: "Public hospitals, clinics and health notices.",
    units: [{ id: "services", name: "Health Services" }],
    site: "health.gov.lk",
    phone: "1390",
    address: "385 Ven. Baddegama Wimalawansa Thero Mawatha, Colombo 10",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "mahaweli-authority",
    name: { en: "Mahaweli Authority of Sri Lanka", si: "ශ්‍රී ලංකා මහවැලි අධිකාරිය", ta: "இலங்கை மகாவலி அதிகாரசபை" },
    aka: ["Mahaweli"],
    summary: "Land and water services in Mahaweli areas.",
    units: [{ id: "lands", name: "Land Administration" }],
    site: "mahaweli.gov.lk",
    phone: "011 268 7952",
    address: "500 T. B. Jayah Mawatha, Colombo 10",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "ministry-of-defense",
    name: { en: "Ministry of Defence", si: "ආරක්ෂක අමාත්‍යාංශය", ta: "பாதுகாப்பு அமைச்சு" },
    aka: ["MOD", "Defence"],
    summary: "Security clearances and public services.",
    units: [{ id: "clearances", name: "Security Clearance Unit" }],
    site: "defence.lk",
    phone: "011 243 0860",
    address: "15/5 Baladaksha Mawatha, Colombo 3",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "sri-lanka-navy",
    name: { en: "Sri Lanka Navy", si: "ශ්‍රී ලංකා නාවික හමුදාව", ta: "இலங்கை கடற்படை" },
    aka: ["Navy"],
    summary: "Recruitment and public notices.",
    units: [{ id: "recruitment", name: "Recruitment" }],
    site: "navy.lk",
    phone: "011 244 5368",
    address: "Naval Headquarters, Colombo 1",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
  {
    id: "government-information",
    name: { en: "Department of Government Information", si: "රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව", ta: "அரசாங்க தகவல் திணைக்களம்" },
    aka: ["DGI", "Government Information"],
    summary: "Official news, notices and media accreditation.",
    units: [{ id: "media", name: "Media Relations" }],
    site: "dgi.gov.lk",
    phone: "011 251 5759",
    address: "163 Kirulapone Mawatha, Colombo 5",
    hours: "Monday to Friday, 8.30 am to 4.15 pm",
  },
]

const ALL: Lang[] = ["en", "si", "ta"]
const v = (titles: Partial<Record<Lang, string>>, pages?: number): Version[] =>
  ALL.filter((l) => titles[l]).map((l) => ({ lang: l, title: titles[l] as string, pages }))

export const DOCS: Doc[] = [
  /* Identity and civil records */
  {
    id: "nic-application-form",
    type: "form",
    department: "registration-of-persons",
    unit: "nic",
    topics: ["identity"],
    versions: v({ en: "National Identity Card application form", si: "ජාතික හැඳුනුම්පත් අයදුම්පත", ta: "தேசிய அடையாள அட்டை விண்ணப்பப் படிவம்" }, 2),
    summary: "The form for a first National Identity Card, certified by the Grama Niladhari of your division.",
    points: ["For citizens aged 15 and over", "Certified by your Grama Niladhari", "Bring your birth certificate and photographs that meet the photo standard"],
    format: "PDF",
    path: "/forms/nic-application.pdf",
    published: "2025-03-12",
    updated: "2026-01-08",
  },
  {
    id: "nic-lost-guide",
    type: "guide",
    department: "registration-of-persons",
    unit: "nic",
    topics: ["identity"],
    versions: v({ en: "Replacing a lost or damaged NIC", si: "නැති වූ හෝ හානි වූ හැඳුනුම්පතක් වෙනුවට", ta: "தொலைந்த அல்லது சேதமடைந்த அடையாள அட்டையை மாற்றுதல்" }),
    summary: "What to do when your card is lost, stolen or damaged, including the police report you need first.",
    points: ["Report a lost card to the police first", "Apply through your Grama Niladhari", "A copy of the police report goes with the form"],
    format: "Web page",
    path: "/services/replace-nic",
    published: "2025-06-02",
  },
  {
    id: "nic-faq",
    type: "faq",
    department: "registration-of-persons",
    unit: "nic",
    topics: ["identity"],
    versions: v({ en: "NIC questions and answers", si: "ජාතික හැඳුනුම්පත පිළිබඳ ප්‍රශ්න සහ පිළිතුරු" }),
    summary: "Common questions about first cards, corrections and collection times.",
    points: ["How long a first card takes", "Correcting a name or date of birth", "Collecting a card for someone else"],
    format: "Web page",
    path: "/faq",
    published: "2025-09-18",
  },
  {
    id: "enic-notice",
    type: "notice",
    department: "registration-of-persons",
    unit: "nic",
    topics: ["identity"],
    versions: v({ en: "Notice on the electronic National Identity Card", si: "විද්‍යුත් ජාතික හැඳුනුම්පත පිළිබඳ දැන්වීම", ta: "இலத்திரனியல் தேசிய அடையாள அட்டை பற்றிய அறிவித்தல்" }, 1),
    summary: "Existing cards stay valid while the electronic card is introduced in stages.",
    points: ["Your current card stays valid", "Districts move to the new card in stages", "No action needed until you are told"],
    format: "PDF",
    path: "/notices/enic.pdf",
    published: "2026-10-01",
  },
  {
    id: "birth-copy-form",
    type: "form",
    department: "registrar-general",
    unit: "civil",
    topics: ["identity"],
    versions: v({ en: "Application for a certified copy of a birth certificate", si: "උප්පැන්න සහතිකයක සහතික කළ පිටපතක් සඳහා අයදුම්පත", ta: "பிறப்புச் சான்றிதழின் சான்றளிக்கப்பட்ட பிரதிக்கான விண்ணப்பம்" }, 1),
    summary: "Apply to the divisional secretariat where the birth was registered.",
    points: ["Give the registration number if you have it", "Apply at the divisional secretariat of registration", "Copies can be posted to you"],
    format: "PDF",
    path: "/forms/birth-copy.pdf",
    published: "2024-11-20",
  },
  {
    id: "late-birth-registration",
    type: "guide",
    department: "registrar-general",
    unit: "civil",
    topics: ["identity"],
    versions: v({ en: "Late registration of a birth", si: "උප්පැන්නයක් ප්‍රමාද වී ලියාපදිංචි කිරීම" }),
    summary: "How to register a birth after the usual three-month period.",
    points: ["Needs supporting evidence of the birth", "Handled by the district registrar", "Takes longer than a normal registration"],
    format: "Web page",
    path: "/civil/late-birth",
    published: "2025-02-14",
  },
  {
    id: "death-registration-guide",
    type: "guide",
    department: "registrar-general",
    unit: "civil",
    topics: ["identity"],
    versions: v({ en: "Registering a death", si: "මරණයක් ලියාපදිංචි කිරීම", ta: "மரணத்தைப் பதிவு செய்தல்" }),
    summary: "Who registers a death, where and which documents to bring.",
    points: ["Register with the registrar of the division", "Bring the medical certificate of cause of death", "A family member or witness can register"],
    format: "Web page",
    path: "/civil/death",
    published: "2025-04-03",
  },
  {
    id: "marriage-copy-guide",
    type: "guide",
    department: "registrar-general",
    unit: "archives",
    topics: ["identity"],
    versions: v({ en: "Certified copies of marriage certificates" }),
    summary: "Getting a certified copy of a marriage certificate for use in Sri Lanka or abroad.",
    points: ["Apply where the marriage was registered", "Copies for use abroad may need attestation"],
    format: "Web page",
    path: "/civil/marriage-copies",
    published: "2025-07-22",
  },
  /* Passports and travel */
  {
    id: "passport-form-k",
    type: "form",
    department: "immigration-and-emigration",
    unit: "passports",
    topics: ["travel"],
    versions: v({ en: "Form K: Application for a passport", si: "K පෝරමය: ගමන් බලපත්‍රයක් සඳහා අයදුම්පත", ta: "K படிவம்: கடவுச்சீட்டுக்கான விண்ணப்பம்" }, 4),
    summary: "The application form for a new or renewed passport, submitted in person.",
    points: ["One form for first passports and renewals", "Submitted in person with your current passport", "Photographs are taken at the office"],
    format: "PDF",
    path: "/forms/form-k.pdf",
    published: "2025-01-10",
    updated: "2026-08-04",
  },
  {
    id: "passport-guide",
    type: "guide",
    department: "immigration-and-emigration",
    unit: "passports",
    topics: ["travel"],
    versions: v({ en: "Passport Application Guide", si: "ගමන් බලපත්‍ර අයදුම් මාර්ගෝපදේශය", ta: "கடவுச்சீட்டு விண்ணப்ப வழிகாட்டி" }),
    summary: "Who can apply, which form to use and what to bring for a first passport or a renewal.",
    points: ["Form K for every application", "Supporting documents depend on your case", "One-day and normal service types"],
    format: "Web page",
    path: "/passports/guide",
    published: "2025-01-10",
    updated: "2026-08-04",
  },
  {
    id: "passport-service-types",
    type: "notice",
    department: "immigration-and-emigration",
    unit: "passports",
    topics: ["travel"],
    versions: v({ en: "Passport service types and fees", si: "ගමන් බලපත්‍ර සේවා වර්ග සහ ගාස්තු" }, 1),
    summary: "The service types offered and the fee for each, as published by the department.",
    points: ["Normal and one-day service", "Fees are set by the department and can change"],
    format: "PDF",
    path: "/notices/passport-fees.pdf",
    published: "2026-04-01",
  },
  {
    id: "eta-guide",
    type: "guide",
    department: "immigration-and-emigration",
    unit: "visas",
    topics: ["travel"],
    versions: v({ en: "Electronic Travel Authorisation for visitors" }),
    summary: "How visitors apply for an ETA before travelling to Sri Lanka.",
    points: ["Apply online before you travel", "Valid for a short visit", "Some countries are exempt from the fee"],
    format: "Web page",
    path: "/visas/eta",
    published: "2025-05-15",
  },
  {
    id: "dual-citizenship-form",
    type: "form",
    department: "immigration-and-emigration",
    unit: "citizenship",
    topics: ["travel"],
    versions: v({ en: "Dual citizenship application", si: "ද්විත්ව පුරවැසිභාවය සඳහා අයදුම්පත" }, 6),
    summary: "For Sri Lankans who hold or plan to hold another citizenship.",
    points: ["Submitted with proof of your Sri Lankan citizenship", "Processed by the Citizenship Division"],
    format: "PDF",
    path: "/forms/dual-citizenship.pdf",
    published: "2024-09-30",
  },
  /* Tax and business */
  {
    id: "tin-guide",
    type: "guide",
    department: "inland-revenue",
    unit: "registration",
    topics: ["business"],
    versions: v({ en: "Registering for a Taxpayer Identification Number", si: "බදු ගෙවන්නාගේ හඳුනාගැනීමේ අංකය සඳහා ලියාපදිංචි වීම", ta: "வரி செலுத்துவோர் அடையாள எண்ணுக்குப் பதிவு செய்தல்" }),
    summary: "Who needs a TIN, how to register and what you get afterwards.",
    points: ["Individuals and businesses that must register", "Register online or at a regional office", "Your TIN is used for every tax matter"],
    format: "Web page",
    path: "/taxpayer/tin",
    published: "2025-03-01",
    updated: "2026-02-11",
  },
  {
    id: "tax-faq",
    type: "faq",
    department: "inland-revenue",
    unit: "policy",
    topics: ["business"],
    versions: v({ en: "Tax questions and answers", si: "බදු පිළිබඳ නිතර අසන ප්‍රශ්න", ta: "வரி பற்றிய கேள்விகளும் பதில்களும்" }, 3),
    summary: "Plain answers on what tax is, what a TIN is and who pays income tax.",
    points: ["What a TIN is and who needs one", "When individuals pay income tax", "How to register"],
    format: "PDF",
    path: "/faq/tax-faq.pdf",
    published: "2026-11-03",
  },
  {
    id: "income-tax-guide",
    type: "guide",
    department: "inland-revenue",
    unit: "policy",
    topics: ["business"],
    versions: v({ en: "Personal income tax guide 2026/27" }, 24),
    summary: "Rates, reliefs and deadlines for individuals for the year of assessment.",
    points: ["Tax-free allowance and rates", "Return deadlines", "Reliefs you can claim"],
    format: "PDF",
    path: "/guides/pit-2026-27.pdf",
    published: "2026-04-01",
  },
  {
    id: "apit-notice",
    type: "notice",
    department: "inland-revenue",
    unit: "policy",
    topics: ["business"],
    versions: v({ en: "Notice on Advance Personal Income Tax rates", si: "අත්තිකාරම් පුද්ගල ආදායම් බදු අනුපාත පිළිබඳ දැන්වීම", ta: "முற்கூட்டிய தனிநபர் வருமான வரி வீதங்கள் பற்றிய அறிவித்தல்" }, 2),
    summary: "Employers apply the published APIT tables from the date in the notice.",
    points: ["For employers deducting tax from pay", "Applies from the date in the notice"],
    format: "PDF",
    path: "/notices/apit.pdf",
    published: "2026-03-20",
  },
  {
    id: "ird-annual-report",
    type: "report",
    department: "inland-revenue",
    unit: "policy",
    topics: ["business"],
    versions: v({ en: "Annual performance report 2025" }, 140),
    summary: "The department's performance and revenue collection for 2025.",
    points: ["Revenue by tax type", "Service and compliance figures"],
    format: "PDF",
    path: "/reports/annual-2025.pdf",
    published: "2026-06-30",
  },
  {
    id: "company-registration-guide",
    type: "guide",
    department: "registrar-of-companies",
    unit: "registration",
    topics: ["business"],
    versions: v({ en: "Registering a company", si: "සමාගමක් ලියාපදිංචි කිරීම" }),
    summary: "Name approval, the registration forms and online registration.",
    points: ["Reserve the company name first", "Register online through eROC", "Directors and secretary details are needed"],
    format: "Web page",
    path: "/registration/companies",
    published: "2025-08-12",
  },
  {
    id: "form-1-company",
    type: "form",
    department: "registrar-of-companies",
    unit: "registration",
    topics: ["business"],
    versions: v({ en: "Form 1: Application for registration of a company" }, 5),
    summary: "The registration form for a private or public company.",
    points: ["One form per company", "Signed by every director"],
    format: "PDF",
    path: "/forms/form-1.pdf",
    published: "2024-12-05",
  },
  {
    id: "companies-act",
    type: "act",
    department: "registrar-of-companies",
    unit: "registration",
    topics: ["business"],
    versions: v({ en: "Companies Act, No. 7 of 2007", si: "2007 අංක 7 දරන සමාගම් පනත", ta: "2007 ஆம் ஆண்டின் 7 ஆம் இலக்க கம்பனிகள் சட்டம்" }, 210),
    summary: "The law that governs how companies are formed and run.",
    points: ["Formation and registration", "Duties of directors"],
    format: "PDF",
    path: "/acts/companies-act-2007.pdf",
    published: "2007-05-03",
  },
  /* Trains and driving */
  {
    id: "railway-form-2-8",
    type: "form",
    department: "railways",
    unit: "commercial",
    topics: ["transport", "permits"],
    versions: v({ en: "Form 2.8: Photographing or filming at railway premises and trains", si: "ආකෘතිය 2.8: දුම්රිය පරිශ්‍රයේ සහ දුම්රිය මැදිරි තුළ ඡායාරූප ගැනීම හෝ රූගත කිරීම", ta: "படிவம் 2.8: புகையிரத வளாகத்திலும் புகையிரதங்களிலும் புகைப்படம் எடுத்தல் அல்லது படமாக்குதல்" }, 2),
    summary: "Permission to photograph or film at stations and on trains.",
    points: ["Apply before the date of filming", "Charges depend on the location and time"],
    format: "PDF",
    path: "/web/images/pdf/2.8.pdf",
    published: "2025-12-15",
  },
  {
    id: "railway-form-2-7",
    type: "form",
    department: "railways",
    unit: "commercial",
    topics: ["transport", "permits"],
    versions: v({ en: "Form 2.7: Displaying advertisements within the railway network", si: "ආකෘතිය 2.7: දුම්රිය ජාලය තුළ දැන්වීම් ප්‍රදර්ශනය කිරීම", ta: "படிவம் 2.7: புகையிரத வலையமைப்பிற்குள் விளம்பரங்களைக் காட்சிப்படுத்துதல்" }, 2),
    summary: "Permission to place advertisements at stations or on trains.",
    points: ["For businesses and agencies", "Approved by the Commercial Division"],
    format: "PDF",
    path: "/web/images/commercial_notices/ad_app_eng.pdf",
    published: "2025-12-15",
  },
  {
    id: "railway-form-2-10",
    type: "form",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Form 2.10: Certificate of the value of goods sent by train" }, 1),
    summary: "Asks the department to certify the value of goods handed over for transport.",
    points: ["For goods already handed over", "Keep your consignment note"],
    format: "PDF",
    path: "/web/images/pdf/form_2.10_english.pdf",
    published: "2025-12-15",
  },
  {
    id: "railway-form-2-12",
    type: "form",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Form 2.12: Special identity card for season ticket holders" }, 1),
    summary: "The identity card ordinary and zone season ticket holders carry with their ticket.",
    points: ["For ordinary and zone season tickets", "Needs a recent photograph"],
    format: "PDF",
    path: "/web/images/pdf/special_identity_card.pdf",
    published: "2025-12-15",
  },
  {
    id: "railway-form-2-11",
    type: "form",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Form 2.11: Special folder for concessionary season tickets" }, 1),
    summary: "The photo folder for concessionary and zone season ticket holders.",
    points: ["For concessionary season tickets", "Certified by your school or employer"],
    format: "PDF",
    path: "/web/images/pdf/special_folder.pdf",
    published: "2025-12-15",
  },
  {
    id: "railway-faq",
    type: "faq",
    department: "railways",
    unit: "motive-power",
    topics: ["transport"],
    versions: v({ en: "Sri Lanka Railways questions and answers", si: "ශ්‍රී ලංකා දුම්රිය සේවය පිළිබඳ නිතර අසන ප්‍රශ්න" }),
    summary: "Seat reservations, season tickets, luggage and timetables.",
    points: ["Reserve seats up to 30 days ahead", "Reserve online, by phone or at main stations"],
    format: "Web page",
    path: "/faq",
    published: "2026-10-29",
  },
  {
    id: "railway-commercial-notices",
    type: "notice",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Commercial notices" }),
    summary: "Current notices on fares, concessions and commercial services.",
    points: ["Fare changes", "Concession updates"],
    format: "Web page",
    path: "/commercial-notices",
    published: "2026-09-10",
  },
  {
    id: "railway-procurement",
    type: "notice",
    department: "railways",
    unit: "way-works",
    topics: ["transport"],
    versions: v({ en: "Procurement notices" }),
    summary: "Open tenders and procurement notices from the department.",
    points: ["Open tenders and closing dates"],
    format: "Web page",
    path: "/procurement",
    published: "2026-10-20",
  },
  {
    id: "railways-ordinance",
    type: "act",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Railways Ordinance", si: "දුම්රිය ආඥාපනත", ta: "புகையிரத கட்டளைச் சட்டம்" }, 38),
    summary: "The law that governs the railway, its staff and passengers.",
    points: ["Passenger conduct and offences", "Powers of railway officers"],
    format: "PDF",
    path: "/acts/railways-ordinance.pdf",
    published: "1902-01-01",
  },
  {
    id: "railway-annual-report",
    type: "report",
    department: "railways",
    unit: "commercial",
    topics: ["transport"],
    versions: v({ en: "Annual report 2025" }, 96),
    summary: "Passenger numbers, punctuality and finances for 2025.",
    points: ["Passenger and freight figures", "Punctuality by line"],
    format: "PDF",
    path: "/reports/annual-2025.pdf",
    published: "2026-07-15",
  },
  {
    id: "driving-licence-guide",
    type: "guide",
    department: "motor-traffic",
    unit: "licences",
    topics: ["transport"],
    versions: v({ en: "Getting a driving licence", si: "රියදුරු බලපත්‍රයක් ලබා ගැනීම", ta: "சாரதி அனுமதிப்பத்திரம் பெறுதல்" }),
    summary: "The medical, the written test, the practical test and the licence.",
    points: ["Medical certificate from the NTMI first", "Written test, then a learner permit", "Practical test after the learner period"],
    format: "Web page",
    path: "/licences/new",
    published: "2025-10-06",
  },
  /* Health */
  {
    id: "hospitals-by-district",
    type: "guide",
    department: "health",
    unit: "services",
    topics: ["health"],
    versions: v({ en: "Government hospitals by district", si: "දිස්ත්‍රික්ක අනුව රජයේ රෝහල්", ta: "மாவட்ட ரீதியாக அரசாங்க வைத்தியசாலைகள்" }, 12),
    summary: "Every government hospital with its district, type and phone number.",
    points: ["Teaching, base and divisional hospitals", "Phone numbers for each"],
    format: "PDF",
    path: "/hospitals/by-district.pdf",
    published: "2026-02-01",
  },
  {
    id: "clinic-notice",
    type: "notice",
    department: "health",
    unit: "services",
    topics: ["health"],
    versions: v({ en: "Notice on clinic hours during public holidays", si: "රජයේ නිවාඩු දිනවල සායන වේලාවන් පිළිබඳ දැන්වීම" }, 1),
    summary: "Clinic hours change on public holidays; emergency units stay open.",
    points: ["Emergency units stay open", "Check your clinic card for the next date"],
    format: "PDF",
    path: "/notices/holiday-clinics.pdf",
    published: "2026-11-01",
  },
  /* Land and housing */
  {
    id: "land-permit-guide",
    type: "guide",
    department: "mahaweli-authority",
    unit: "lands",
    topics: ["land"],
    versions: v({ en: "Applying for a Mahaweli land permit", si: "මහවැලි ඉඩම් බලපත්‍රයක් සඳහා අයදුම් කිරීම" }),
    summary: "Who can apply for settlement land and how permits become grants.",
    points: ["For settlers in Mahaweli areas", "Apply through the block office", "Permits can later become grants"],
    format: "Web page",
    path: "/lands/permits",
    published: "2025-05-28",
  },
  {
    id: "land-permit-form",
    type: "form",
    department: "mahaweli-authority",
    unit: "lands",
    topics: ["land"],
    versions: v({ en: "Land permit application", si: "ඉඩම් බලපත්‍ර අයදුම්පත", ta: "காணி அனுமதிப்பத்திர விண்ணப்பம்" }, 3),
    summary: "The application for a permit to occupy Mahaweli land.",
    points: ["One application per household", "Certified by the block manager"],
    format: "PDF",
    path: "/forms/land-permit.pdf",
    published: "2025-05-28",
  },
  /* Work */
  {
    id: "navy-recruitment-2026",
    type: "notice",
    department: "sri-lanka-navy",
    unit: "recruitment",
    topics: ["work"],
    versions: v({ en: "Recruitment notice: sailors intake 2026", si: "බඳවා ගැනීමේ දැන්වීම: නාවිකයින් 2026", ta: "ஆட்சேர்ப்பு அறிவித்தல்: மாலுமிகள் 2026" }, 2),
    summary: "Who can apply, the age limits and the closing date for this intake.",
    points: ["Age and education requirements", "Closing date in the notice", "Apply online"],
    format: "PDF",
    path: "/recruitment/sailors-2026.pdf",
    published: "2026-10-15",
  },
  /* Permits, clearances and media */
  {
    id: "security-clearance-guide",
    type: "guide",
    department: "ministry-of-defense",
    unit: "clearances",
    topics: ["permits"],
    versions: v({ en: "Requesting a security clearance" }),
    summary: "Who needs a clearance, how to request one and how long it takes.",
    points: ["Usually requested by an employer or organiser", "Allow several weeks"],
    format: "Web page",
    path: "/services/clearance",
    published: "2025-11-11",
  },
  {
    id: "media-accreditation-form",
    type: "form",
    department: "government-information",
    unit: "media",
    topics: ["permits"],
    versions: v({ en: "Media accreditation application", si: "මාධ්‍ය අනුමැතිය සඳහා අයදුම්පත", ta: "ஊடக அங்கீகார விண்ணப்பம்" }, 2),
    summary: "For journalists who cover government events and briefings.",
    points: ["Letter from your editor", "Renewed every year"],
    format: "PDF",
    path: "/forms/media-accreditation.pdf",
    published: "2026-01-02",
  },
]

export const SERVICES: Service[] = [
  {
    id: "apply-for-nic",
    title: { en: "Apply for a National Identity Card", si: "ජාතික හැඳුනුම්පතක් සඳහා අයදුම් කරන්න", ta: "தேசிய அடையாள அட்டைக்கு விண்ணப்பிக்கவும்" },
    summary: { en: "Your first NIC, from age 15.", si: "වයස 15 සිට ඔබේ පළමු හැඳුනුම්පත.", ta: "15 வயதிலிருந்து உங்கள் முதல் அடையாள அட்டை." },
    topic: "identity",
    department: "registration-of-persons",
    audience: "Citizens aged 15 and over applying for the first time.",
    steps: ["Fill in the NIC application form.", "Have it certified by the Grama Niladhari of your division.", "Submit it with your birth certificate and photographs.", "Collect your card when you are told it is ready."],
    needs: [{ text: "NIC application form", doc: "nic-application-form" }, { text: "Your birth certificate" }, { text: "Photographs that meet the photo standard" }],
    where: "Through your Grama Niladhari, or at the department's head office.",
    apply: "in-person",
    time: "About 2 weeks",
    fee: { text: "No fee for a first card" },
    checked: "2026-10-12",
    docs: ["nic-application-form", "nic-faq", "enic-notice"],
    popular: true,
    intent: "nic",
    chatTopic: "nic",
  },
  {
    id: "replace-nic",
    title: { en: "Replace a lost or damaged NIC", si: "නැති වූ හෝ හානි වූ හැඳුනුම්පතක් වෙනුවට ලබා ගන්න", ta: "தொலைந்த அல்லது சேதமடைந்த அடையாள அட்டையை மாற்றவும்" },
    summary: { en: "Report it, then apply for a replacement.", si: "එය වාර්තා කර, නව එකක් සඳහා අයදුම් කරන්න.", ta: "முறைப்பாடு செய்து, புதியதற்கு விண்ணப்பிக்கவும்." },
    topic: "identity",
    department: "registration-of-persons",
    audience: "Anyone whose card is lost, stolen or damaged.",
    steps: ["Report a lost or stolen card to the police.", "Fill in the application form.", "Submit it with the police report through your Grama Niladhari."],
    needs: [{ text: "Police report for a lost card" }, { text: "NIC application form", doc: "nic-application-form" }],
    where: "Through your Grama Niladhari.",
    apply: "in-person",
    time: "About 2 weeks",
    fee: { text: "Rs. 500 for a replacement", doc: "nic-lost-guide" },
    checked: "2026-10-12",
    docs: ["nic-lost-guide", "nic-application-form"],
  },
  {
    id: "birth-certificate-copy",
    title: { en: "Get a copy of a birth certificate", si: "උප්පැන්න සහතිකයක පිටපතක් ලබා ගන්න", ta: "பிறப்புச் சான்றிதழின் பிரதியைப் பெறவும்" },
    summary: { en: "A certified copy from where the birth was registered.", si: "උප්පැන්නය ලියාපදිංචි කළ තැනින් සහතික කළ පිටපතක්.", ta: "பிறப்பு பதிவு செய்யப்பட்ட இடத்திலிருந்து சான்றளிக்கப்பட்ட பிரதி." },
    topic: "identity",
    department: "registrar-general",
    audience: "Anyone who needs a certified copy for an application.",
    steps: ["Fill in the application for a certified copy.", "Submit it at the divisional secretariat where the birth was registered.", "Collect the copy or have it posted."],
    needs: [{ text: "Application for a certified copy", doc: "birth-copy-form" }, { text: "Registration details, if you have them" }],
    where: "The divisional secretariat where the birth was registered.",
    apply: "both",
    time: "Same day to 1 week",
    fee: { text: "Rs. 100 per copy", doc: "birth-copy-form" },
    checked: "2026-09-30",
    docs: ["birth-copy-form", "late-birth-registration"],
    popular: true,
    intent: "birth",
    chatTopic: "birth",
  },
  {
    id: "register-a-death",
    title: { en: "Register a death", si: "මරණයක් ලියාපදිංචි කරන්න", ta: "மரணத்தைப் பதிவு செய்யவும்" },
    summary: { en: "Who registers, where and what to bring.", si: "ලියාපදිංචි කරන්නේ කවුද, කොහේද, රැගෙන යා යුත්තේ මොනවාද.", ta: "யார் பதிவு செய்வது, எங்கே, எதைக் கொண்டு வருவது." },
    topic: "identity",
    department: "registrar-general",
    audience: "Family members or witnesses.",
    steps: ["Get the medical certificate of cause of death.", "Go to the registrar of the division where the death happened.", "Register the death and ask for certified copies."],
    needs: [{ text: "Medical certificate of cause of death" }, { text: "The NIC of the person who died" }],
    where: "The registrar of the division where the death happened.",
    apply: "in-person",
    time: "Same day",
    fee: { text: "No fee to register" },
    checked: "2026-09-30",
    docs: ["death-registration-guide"],
  },
  {
    id: "renew-passport",
    title: { en: "Renew a passport", si: "ගමන් බලපත්‍රය අලුත් කරන්න", ta: "கடவுச்சீட்டைப் புதுப்பிக்கவும்" },
    summary: { en: "Form K, in person, with your current passport.", si: "K පෝරමය, ඔබේ වත්මන් ගමන් බලපත්‍රය සමඟ පෞද්ගලිකව.", ta: "K படிவம், உங்கள் தற்போதைய கடவுச்சீட்டுடன் நேரில்." },
    topic: "travel",
    department: "immigration-and-emigration",
    audience: "Citizens whose passport has expired or is about to.",
    steps: ["Fill in Form K.", "Gather your current passport and supporting documents.", "Submit them in person at the department."],
    needs: [{ text: "Form K", doc: "passport-form-k" }, { text: "Your current passport" }, { text: "Your National Identity Card" }, { text: "Your birth certificate, if your name has changed" }, { text: "A marriage certificate, if you are changing your surname" }],
    where: "In person at the Department of Immigration and Emigration or a regional office.",
    apply: "in-person",
    time: "1 day to 2 weeks, by service type",
    fee: { text: "Normal: Rs. 10,000\nOne day: Rs. 20,000", doc: "passport-service-types" },
    checked: "2026-11-02",
    docs: ["passport-form-k", "passport-guide", "passport-service-types"],
    popular: true,
    intent: "passport",
    chatTopic: "passport",
  },
  {
    id: "first-passport",
    title: { en: "Apply for a first passport", si: "පළමු ගමන් බලපත්‍රය සඳහා අයදුම් කරන්න", ta: "முதல் கடவுச்சீட்டுக்கு விண்ணப்பிக்கவும்" },
    summary: { en: "For citizens who have never held a passport.", si: "කිසි දිනෙක ගමන් බලපත්‍රයක් නොතිබූ පුරවැසියන් සඳහා.", ta: "ஒருபோதும் கடவுச்சீட்டு வைத்திருக்காத குடிமக்களுக்கு." },
    topic: "travel",
    department: "immigration-and-emigration",
    audience: "Citizens who have never held a Sri Lankan passport.",
    steps: ["Fill in Form K.", "Gather your NIC and birth certificate.", "Submit them in person; your photograph is taken there."],
    needs: [{ text: "Form K", doc: "passport-form-k" }, { text: "Your NIC" }, { text: "Your birth certificate" }],
    where: "In person at the Department of Immigration and Emigration.",
    apply: "in-person",
    time: "1 day to 2 weeks, by service type",
    fee: { text: "Normal: Rs. 10,000\nOne day: Rs. 20,000", doc: "passport-service-types" },
    checked: "2026-11-02",
    docs: ["passport-form-k", "passport-guide"],
  },
  {
    id: "visitor-eta",
    title: { en: "Visit Sri Lanka with an ETA", si: "ETA සමඟ ශ්‍රී ලංකාවට පැමිණෙන්න", ta: "ETA உடன் இலங்கைக்கு வருகை தரவும்" },
    summary: { en: "For visitors, before they travel.", si: "අමුත්තන් සඳහා, ගමනට පෙර.", ta: "பார்வையாளர்களுக்கு, பயணத்திற்கு முன்." },
    topic: "travel",
    department: "immigration-and-emigration",
    audience: "Foreign visitors on a short visit.",
    steps: ["Apply online before you travel.", "Pay the fee, unless your country is exempt.", "Carry the approval when you travel."],
    needs: [{ text: "A valid passport" }, { text: "Your travel dates" }],
    where: "Online.",
    apply: "online",
    time: "Usually within 2 days",
    fee: { text: "From US$ 50\nFree for some countries", doc: "eta-guide" },
    checked: "2026-08-18",
    docs: ["eta-guide"],
  },
  {
    id: "register-for-tin",
    title: { en: "Register for a Taxpayer Identification Number", si: "TIN අංකයක් සඳහා ලියාපදිංචි වන්න", ta: "TIN எண்ணுக்குப் பதிவு செய்யவும்" },
    summary: { en: "Needed for every tax matter.", si: "සෑම බදු කටයුත්තකටම අවශ්‍යයි.", ta: "ஒவ்வொரு வரி விடயத்திற்கும் தேவை." },
    topic: "business",
    department: "inland-revenue",
    audience: "Individuals and businesses that must register for tax.",
    steps: ["Check whether you need to register.", "Register online or at a regional office.", "Keep your TIN for every tax matter."],
    needs: [{ text: "Your NIC or business registration" }, { text: "Your contact details" }],
    where: "Online or at an IRD regional office.",
    apply: "both",
    time: "Online the same day",
    fee: { text: "No fee" },
    checked: "2026-10-05",
    docs: ["tin-guide", "tax-faq"],
    popular: true,
  },
  {
    id: "register-a-company",
    title: { en: "Register a company", si: "සමාගමක් ලියාපදිංචි කරන්න", ta: "கம்பனியைப் பதிவு செய்யவும்" },
    summary: { en: "Name approval, then online registration.", si: "නම අනුමත කර, පසුව මාර්ගගත ලියාපදිංචිය.", ta: "பெயர் அனுமதி, பின்னர் இணையவழிப் பதிவு." },
    topic: "business",
    department: "registrar-of-companies",
    audience: "Anyone starting a private or public company.",
    steps: ["Reserve the company name.", "Complete Form 1 and the director consents.", "Register online and pay the fee."],
    needs: [{ text: "Form 1", doc: "form-1-company" }, { text: "Details of the directors and secretary" }],
    where: "Online, or at the department in Colombo.",
    apply: "online",
    time: "About 3 working days",
    fee: { text: "From Rs. 3,000 for a private company", doc: "company-registration-guide" },
    checked: "2026-09-12",
    docs: ["company-registration-guide", "form-1-company", "companies-act"],
    popular: true,
    intent: "business",
    chatTopic: "business",
  },
  {
    id: "pay-income-tax",
    title: { en: "Pay personal income tax", si: "පුද්ගල ආදායම් බදු ගෙවන්න", ta: "தனிநபர் வருமான வரி செலுத்தவும்" },
    summary: { en: "Rates, reliefs and deadlines.", si: "අනුපාත, සහන සහ අවසන් දින.", ta: "வீதங்கள், நிவாரணங்கள் மற்றும் காலக்கெடுக்கள்." },
    topic: "business",
    department: "inland-revenue",
    audience: "Individuals whose taxable income is over the threshold.",
    steps: ["Check the rates and reliefs for the year.", "File your return by the deadline.", "Pay what you owe."],
    needs: [{ text: "Your TIN" }, { text: "Your income and relief details" }],
    where: "Online through the IRD portal.",
    apply: "online",
    time: "By the return deadline",
    fee: { text: "Depends on your income", doc: "income-tax-guide" },
    checked: "2026-10-05",
    docs: ["income-tax-guide", "apit-notice", "tax-faq"],
  },
  {
    id: "season-ticket",
    title: { en: "Get a railway season ticket", si: "දුම්රිය වාර ප්‍රවේශපත්‍රයක් ලබා ගන්න", ta: "புகையிரத பருவச்சீட்டு பெறவும்" },
    summary: { en: "Ordinary, zone and concessionary tickets.", si: "සාමාන්‍ය, කලාප සහ සහනදායී වාර ප්‍රවේශපත්‍ර.", ta: "சாதாரண, வலய மற்றும் சலுகைப் பருவச்சீட்டுகள்." },
    topic: "transport",
    department: "railways",
    audience: "Regular passengers, students and eligible workers.",
    steps: ["Choose the ticket type for your journey.", "Fill in the identity card or folder form.", "Buy the ticket at your station."],
    needs: [{ text: "Form 2.12 for ordinary and zone tickets", doc: "railway-form-2-12" }, { text: "Form 2.11 for concessionary tickets", doc: "railway-form-2-11" }, { text: "A recent photograph" }],
    where: "At your nearest railway station.",
    apply: "in-person",
    time: "Same day at the station",
    fee: { text: "By distance; see the fare notice", doc: "railway-commercial-notices" },
    checked: "2026-10-29",
    docs: ["railway-form-2-12", "railway-form-2-11", "railway-faq"],
    popular: true,
  },
  {
    id: "film-at-railway",
    title: { en: "Film or photograph at a railway station", si: "දුම්රිය ස්ථානයක රූගත කිරීම හෝ ඡායාරූප ගැනීම", ta: "புகையிரத நிலையத்தில் படமாக்குதல் அல்லது புகைப்படம் எடுத்தல்" },
    summary: { en: "Permission before you film.", si: "රූගත කිරීමට පෙර අවසරය.", ta: "படமாக்குவதற்கு முன் அனுமதி." },
    topic: "permits",
    department: "railways",
    audience: "Film crews, photographers and event organisers.",
    steps: ["Fill in Form 2.8.", "Send it to the Commercial Division before the date.", "Pay the charge when approved."],
    needs: [{ text: "Form 2.8", doc: "railway-form-2-8" }, { text: "Dates, locations and crew size" }],
    where: "The Commercial Division, Department of Railways.",
    apply: "in-person",
    time: "Apply at least 2 weeks ahead",
    fee: { text: "From Rs. 5,000 a day", doc: "railway-form-2-8" },
    checked: "2026-10-29",
    docs: ["railway-form-2-8"],
  },
  {
    id: "driving-licence",
    title: { en: "Get a driving licence", si: "රියදුරු බලපත්‍රයක් ලබා ගන්න", ta: "சாரதி அனுமதிப்பத்திரம் பெறவும்" },
    summary: { en: "Medical, tests, then the licence.", si: "වෛද්‍ය පරීක්ෂණය, පරීක්ෂණ, පසුව බලපත්‍රය.", ta: "மருத்துவப் பரிசோதனை, தேர்வுகள், பின்னர் அனுமதிப்பத்திரம்." },
    topic: "transport",
    department: "motor-traffic",
    audience: "Anyone aged 18 or over learning to drive.",
    steps: ["Get a medical certificate from the NTMI.", "Pass the written test to get a learner permit.", "Pass the practical test after the learner period."],
    needs: [{ text: "Medical certificate" }, { text: "Your NIC" }],
    where: "The Department of Motor Traffic, Werahera or a district office.",
    apply: "in-person",
    time: "About 3 months with the learner period",
    fee: { text: "About Rs. 6,000 in all", doc: "driving-licence-guide" },
    checked: "2026-07-21",
    docs: ["driving-licence-guide"],
    popular: true,
  },
  {
    id: "find-a-hospital",
    title: { en: "Find a government hospital", si: "රජයේ රෝහලක් සොයන්න", ta: "அரசாங்க வைத்தியசாலையைக் கண்டறியவும்" },
    summary: { en: "Hospitals and clinics by district.", si: "දිස්ත්‍රික්ක අනුව රෝහල් සහ සායන.", ta: "மாவட்ட ரீதியாக வைத்தியசாலைகளும் சிகிச்சை நிலையங்களும்." },
    topic: "health",
    department: "health",
    audience: "Anyone looking for public care near them.",
    steps: ["Open the list of hospitals by district.", "Call ahead for clinic days.", "In an emergency, go to the nearest emergency unit."],
    needs: [{ text: "Your clinic card, if you have one" }],
    where: "Any government hospital.",
    apply: "in-person",
    time: "Open every day; emergency units 24 hours",
    fee: { text: "Free at government hospitals" },
    checked: "2026-11-01",
    docs: ["hospitals-by-district", "clinic-notice"],
  },
  {
    id: "mahaweli-land-permit",
    title: { en: "Apply for a Mahaweli land permit", si: "මහවැලි ඉඩම් බලපත්‍රයක් සඳහා අයදුම් කරන්න", ta: "மகாவலி காணி அனுமதிப்பத்திரத்திற்கு விண்ணப்பிக்கவும்" },
    summary: { en: "Settlement land in Mahaweli areas.", si: "මහවැලි ප්‍රදේශවල පදිංචි ඉඩම්.", ta: "மகாவலி பிரதேசங்களில் குடியேற்றக் காணி." },
    topic: "land",
    department: "mahaweli-authority",
    audience: "Settlers and families in Mahaweli areas.",
    steps: ["Fill in the land permit application.", "Have it certified by the block manager.", "Submit it at the block office."],
    needs: [{ text: "Land permit application", doc: "land-permit-form" }, { text: "Your NIC" }],
    where: "Your Mahaweli block office.",
    apply: "in-person",
    time: "Several months",
    fee: { text: "No application fee" },
    checked: "2026-06-14",
    docs: ["land-permit-guide", "land-permit-form"],
  },
  {
    id: "join-the-navy",
    title: { en: "Join the Sri Lanka Navy", si: "ශ්‍රී ලංකා නාවික හමුදාවට බැඳෙන්න", ta: "இலங்கை கடற்படையில் சேரவும்" },
    summary: { en: "Open intakes and requirements.", si: "විවෘත බඳවා ගැනීම් සහ අවශ්‍යතා.", ta: "திறந்த ஆட்சேர்ப்புகளும் தேவைகளும்." },
    topic: "work",
    department: "sri-lanka-navy",
    audience: "Citizens who meet the age and education requirements.",
    steps: ["Read the current recruitment notice.", "Apply online before the closing date.", "Attend the selection tests when called."],
    needs: [{ text: "Recruitment notice", doc: "navy-recruitment-2026" }, { text: "Your NIC and certificates" }],
    where: "Online.",
    apply: "online",
    time: "Until the closing date in the notice",
    fee: { text: "No fee to apply" },
    checked: "2026-10-15",
    docs: ["navy-recruitment-2026"],
  },
  {
    id: "security-clearance",
    title: { en: "Request a security clearance", si: "ආරක්ෂක නිෂ්කාශනයක් ඉල්ලන්න", ta: "பாதுகாப்பு அனுமதிச் சான்று கோரவும்" },
    summary: { en: "Who needs one and how long it takes.", si: "එය අවශ්‍ය කාටද, කොපමණ කාලයක් ගතවේද.", ta: "யாருக்குத் தேவை, எவ்வளவு காலம் எடுக்கும்." },
    topic: "permits",
    department: "ministry-of-defense",
    audience: "Employers, organisers and applicants who are asked for one.",
    steps: ["Check that a clearance is needed.", "Submit the request with the required details.", "Wait for the reply; allow several weeks."],
    needs: [{ text: "Details of the person or event" }],
    where: "The Security Clearance Unit, Ministry of Defense.",
    apply: "in-person",
    time: "Several weeks",
    fee: { text: "No fee" },
    checked: "2026-08-03",
    docs: ["security-clearance-guide"],
  },
  {
    id: "media-accreditation",
    title: { en: "Get media accreditation", si: "මාධ්‍ය අනුමැතිය ලබා ගන්න", ta: "ஊடக அங்கீகாரம் பெறவும்" },
    summary: { en: "For journalists covering government.", si: "රජයේ කටයුතු වාර්තා කරන මාධ්‍යවේදීන් සඳහා.", ta: "அரசாங்க நிகழ்வுகளை அறிக்கையிடும் ஊடகவியலாளர்களுக்கு." },
    topic: "permits",
    department: "government-information",
    audience: "Journalists who cover government events.",
    steps: ["Fill in the accreditation application.", "Attach a letter from your editor.", "Collect your card when approved."],
    needs: [{ text: "Accreditation application", doc: "media-accreditation-form" }, { text: "Letter from your editor" }],
    where: "Department of Government Information, Colombo.",
    apply: "in-person",
    time: "About 1 week",
    fee: { text: "No fee" },
    checked: "2026-01-02",
    docs: ["media-accreditation-form"],
  },
  {
    id: "dual-citizenship",
    title: { en: "Apply for dual citizenship", si: "ද්විත්ව පුරවැසිභාවය සඳහා අයදුම් කරන්න", ta: "இரட்டைக் குடியுரிமைக்கு விண்ணப்பிக்கவும்" },
    summary: { en: "Keep Sri Lankan citizenship with another.", si: "වෙනත් පුරවැසිභාවයක් සමඟ ශ්‍රී ලාංකික පුරවැසිභාවය තබා ගන්න.", ta: "மற்றொன்றுடன் இலங்கைக் குடியுரிமையை வைத்திருங்கள்." },
    topic: "travel",
    department: "immigration-and-emigration",
    audience: "Sri Lankans who hold or will hold another citizenship.",
    steps: ["Fill in the dual citizenship application.", "Attach proof of your Sri Lankan and other citizenship.", "Submit it to the Citizenship Division and pay the fee."],
    needs: [{ text: "Dual citizenship application", doc: "dual-citizenship-form" }, { text: "Your Sri Lankan birth certificate" }, { text: "Your foreign passport" }],
    where: "Citizenship Division, Department of Immigration and Emigration, or a Sri Lankan mission abroad.",
    apply: "both",
    time: "About 3 months",
    fee: { text: "Rs. 300,000 for the applicant" },
    checked: "2026-09-02",
    docs: ["dual-citizenship-form"],
  },
  {
    id: "marriage-certificate-copy",
    title: { en: "Get a copy of a marriage certificate", si: "විවාහ සහතිකයක පිටපතක් ලබා ගන්න", ta: "திருமணச் சான்றிதழின் பிரதியைப் பெறவும்" },
    summary: { en: "For use in Sri Lanka or abroad.", si: "ශ්‍රී ලංකාවේ හෝ විදේශයක භාවිතයට.", ta: "இலங்கையில் அல்லது வெளிநாட்டில் பயன்படுத்த." },
    topic: "identity",
    department: "registrar-general",
    audience: "Either spouse, or anyone with the registration details.",
    steps: ["Find where the marriage was registered.", "Apply for a certified copy there or online.", "Have it attested if you need it abroad."],
    needs: [{ text: "Names of both spouses and the date of marriage" }, { text: "Your NIC" }],
    where: "The divisional secretariat where the marriage was registered.",
    apply: "both",
    time: "Same day to 1 week",
    fee: { text: "Rs. 100 per copy" },
    checked: "2026-09-30",
    docs: ["marriage-copy-guide"],
  },
  {
    id: "advertise-on-railway",
    title: { en: "Advertise on the railway", si: "දුම්රිය ජාලයේ දැන්වීම් පළ කරන්න", ta: "புகையிரதத்தில் விளம்பரம் செய்யவும்" },
    summary: { en: "Posters and displays at stations and on trains.", si: "දුම්රිය ස්ථානවල සහ දුම්රියවල පෝස්ටර් සහ ප්‍රදර්ශන.", ta: "நிலையங்களிலும் புகையிரதங்களிலும் சுவரொட்டிகளும் காட்சிகளும்." },
    topic: "permits",
    department: "railways",
    audience: "Businesses and agencies.",
    steps: ["Fill in Form 2.7 with the sites and dates.", "Send it to the Commercial Division.", "Pay the charge and install once approved."],
    needs: [{ text: "Form 2.7", doc: "railway-form-2-7" }, { text: "A proof of the advertisement" }],
    where: "Commercial Division, Department of Railways.",
    apply: "in-person",
    time: "About 2 weeks",
    fee: { text: "By site and duration", doc: "railway-commercial-notices" },
    checked: "2026-10-29",
    docs: ["railway-form-2-7", "railway-commercial-notices"],
  },
  {
    id: "send-goods-by-train",
    title: { en: "Send goods by train", si: "දුම්රියෙන් භාණ්ඩ යවන්න", ta: "புகையிரதம் மூலம் பொருட்களை அனுப்பவும்" },
    summary: { en: "Parcels and freight, and a value certificate.", si: "පාර්සල් සහ භාණ්ඩ, සහ වටිනාකම් සහතිකයක්.", ta: "பொதிகளும் சரக்குகளும், பெறுமதிச் சான்றிதழும்." },
    topic: "transport",
    department: "railways",
    audience: "Anyone sending parcels or freight.",
    steps: ["Take the goods to the goods shed at the station.", "Get a consignment note.", "Ask for a value certificate with Form 2.10 if you need one."],
    needs: [{ text: "The goods, packed and labelled" }, { text: "Form 2.10 for a value certificate", doc: "railway-form-2-10" }],
    where: "The goods shed at a main station.",
    apply: "in-person",
    time: "Same day",
    fee: { text: "By weight and distance", doc: "railway-commercial-notices" },
    checked: "2026-10-29",
    docs: ["railway-form-2-10", "railway-commercial-notices"],
  },
]

/* Lookups */

export const getTopic = (id: string) => TOPICS.find((t) => t.id === id)
export const getService = (id: string) => SERVICES.find((s) => s.id === id)
export const getDoc = (id: string) => DOCS.find((d) => d.id === id)
export const getDepartment = (id: string) => DEPARTMENTS.find((d) => d.id === id)

export const servicesIn = (topic: TopicKey) => SERVICES.filter((s) => s.topic === topic)
export const docsIn = (topic: TopicKey) => DOCS.filter((d) => d.topics.includes(topic))
export const servicesUsing = (doc: string) => SERVICES.filter((s) => s.docs.includes(doc))
export const servicesOf = (department: string) => SERVICES.filter((s) => s.department === department)
export const docsOf = (department: string) => DOCS.filter((d) => d.department === department)

/** The title of a document in the reader's language, or English. */
export function docTitle(doc: Doc, lang: Lang): { text: string; lang: Lang } {
  const own = doc.versions.find((x) => x.lang === lang) ?? doc.versions[0]
  return { text: own.title, lang: own.lang }
}

export function sourceUrl(doc: Doc) {
  return `https://www.${getDepartment(doc.department)?.site}${doc.path}`
}

/* Search: every word must appear somewhere in the item's text. */

export type Hit =
  | { kind: "topic"; item: Topic }
  | { kind: "service"; item: Service }
  | { kind: "document"; item: Doc }
  | { kind: "department"; item: Department }

const flat = (t: Tri) => [t.en, t.si, t.ta].filter(Boolean).join(" ")

function haystack(hit: Hit) {
  switch (hit.kind) {
    case "topic":
      return [flat(hit.item.title), flat(hit.item.need), ...servicesIn(hit.item.id).map((s) => flat(s.title))].join(" ")
    case "service":
      return [flat(hit.item.title), flat(hit.item.summary), hit.item.audience, ...hit.item.steps, flat(getTopic(hit.item.topic)!.title)].join(" ")
    case "document":
      return [...hit.item.versions.map((x) => x.title), hit.item.summary, ...hit.item.points, flat(getDepartment(hit.item.department)!.name)].join(" ")
    case "department":
      return [flat(hit.item.name), ...(hit.item.aka ?? []), hit.item.summary, ...hit.item.units.map((u) => u.name)].join(" ")
  }
}

/* Question words are dropped, so "how do I renew my passport" finds "passport". */
const STOP = new Set("how do does i my me a an the to of for and or in on at is can get what where which who when with need want please".split(" "))

/** A plain stem, so "passports" finds "passport" and "licences" finds "licence". */
const stem = (w: string) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w)

export function searchWords(query: string) {
  return query
    .toLowerCase()
    .split(/[\s,.?!]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem)
}

export function search(query: string): Hit[] {
  const words = searchWords(query)
  if (!words.length) return []
  const all: Hit[] = [
    ...TOPICS.map((item) => ({ kind: "topic" as const, item })),
    ...SERVICES.map((item) => ({ kind: "service" as const, item })),
    ...DOCS.map((item) => ({ kind: "document" as const, item })),
    ...DEPARTMENTS.map((item) => ({ kind: "department" as const, item })),
  ]
  const titleOf = (hit: Hit) =>
    hit.kind === "document" ? hit.item.versions.map((x) => x.title).join(" ") : flat(hit.kind === "department" ? hit.item.name : hit.item.title)
  /* A service whose title has every word is the best answer; then documents
     titled that way; then everything else in the order of the tabs. */
  /* Kind first (services, topics, documents, departments), then title matches. */
  const weight: Record<Hit["kind"], number> = { service: 30, topic: 20, document: 10, department: 0 }
  const score = (hit: Hit) => {
    const title = titleOf(hit).toLowerCase()
    return weight[hit.kind] + (words.every((w) => title.includes(w)) ? 5 : 0)
  }
  return all
    .filter((hit) => {
      const text = haystack(hit).toLowerCase()
      return words.every((w) => text.includes(w))
    })
    .map((hit, i) => ({ hit, i, score: score(hit) }))
    .sort((a, z) => z.score - a.score || a.i - z.i)
    .map(({ hit }) => hit)
}

/** The word a department is filed under: "Department of Railways" under R. */
export function sortName(d: Department) {
  return d.name.en
    .replace(/^(The )?(Department|Ministry) (of|for) (the )?/, "")
    .replace(/^Sri Lanka /, "")
    .replace(/ (Department|Authority)( \(.*\))?( of Sri Lanka)?$/, "")
    .replace(/'s Department$/, "")
}
