/**
 * Illustrative content for the prototype. Nothing here is official guidance:
 * department names come from staging, the service text is sample wording.
 */

import type { Lang } from "@/lib/i18n"

export type TopicId = "passport" | "birth" | "nic" | "business"

export type TopicContent = {
  answer: string
  facts: [string, string][]
  steps: string[]
  where: string
  docs: string
}

export type Topic = {
  id: TopicId
  /** Department that owns the service, when it is in the directory. */
  department?: string
  source: { title: string; excerpt: string } & Partial<
    Record<Lang, { title: string }>
  >
  en: TopicContent
  si?: TopicContent
}

export const TOPICS: Record<TopicId, Topic> = {
  passport: {
    id: "passport",
    department: "immigration-and-emigration",
    source: {
      title: "Passport Application Guide",
      excerpt:
        "Illustrative excerpt. Applicants renewing a passport complete Form K and present it in person with the current passport and supporting documents.",
    },
    en: {
      answer:
        "To renew your passport, fill in Form K and submit it in person with your current passport and supporting documents.",
      facts: [
        ["Form", "Form K"],
        ["Where", "In person, Department of Immigration and Emigration"],
      ],
      steps: [
        "Fill in Form K.",
        "Gather your current passport and supporting documents.",
        "Submit them in person.",
      ],
      where:
        "Submit Form K in person at the Department of Immigration and Emigration. Check the department page for office locations before you travel.",
      docs: "You need the completed Form K, your current passport and the supporting documents listed in the guide.",
    },
    si: {
      answer:
        "ඔබේ ගමන් බලපත්‍රය අලුත් කිරීමට K පෝරමය පුරවා, දැනට ඇති ගමන් බලපත්‍රය සහ අවශ්‍ය ලේඛන සමඟ පෞද්ගලිකව පැමිණ භාර දෙන්න.",
      facts: [
        ["පෝරමය", "K පෝරමය"],
        ["ස්ථානය", "පෞද්ගලිකව, ආගමන හා විගමන දෙපාර්තමේන්තුව"],
      ],
      steps: [
        "K පෝරමය පුරවන්න.",
        "දැනට ඇති ගමන් බලපත්‍රය සහ අවශ්‍ය ලේඛන සූදානම් කර ගන්න.",
        "ඒවා පෞද්ගලිකව පැමිණ භාර දෙන්න.",
      ],
      where:
        "K පෝරමය ආගමන හා විගමන දෙපාර්තමේන්තුවට පෞද්ගලිකව පැමිණ භාර දෙන්න. යාමට පෙර කාර්යාල පිහිටි ස්ථාන දෙපාර්තමේන්තු පිටුවෙන් බලන්න.",
      docs: "සම්පූර්ණ කළ K පෝරමය, දැනට ඇති ගමන් බලපත්‍රය සහ මාර්ගෝපදේශයේ සඳහන් අවශ්‍ය ලේඛන ඔබට අවශ්‍ය වේ.",
    },
  },
  birth: {
    id: "birth",
    source: {
      title: "Birth Certificate Copies Guide",
      excerpt:
        "Illustrative excerpt. Certified copies are issued by the divisional secretariat where the birth was registered.",
    },
    en: {
      answer:
        "To get a copy of a birth certificate, apply to the divisional secretariat where the birth was registered, giving the details of the registration.",
      facts: [["Where", "Divisional secretariat where the birth was registered"]],
      steps: [
        "Note the name, date and place of birth as registered.",
        "Fill in the application for a certified copy.",
        "Submit it at the divisional secretariat.",
      ],
      where:
        "Submit the application at the divisional secretariat where the birth was registered.",
      docs: "You need the completed application and the registration details: name, date and place of birth.",
    },
  },
  nic: {
    id: "nic",
    department: "registration-of-persons",
    source: {
      title: "National Identity Card Application Guide",
      excerpt:
        "Illustrative excerpt. First-time applicants submit the certified application through the Grama Niladhari.",
    },
    en: {
      answer:
        "To apply for a new National Identity Card, fill in the application form, have it certified by your Grama Niladhari and submit it with your birth certificate and photographs.",
      facts: [
        ["Who certifies", "Your Grama Niladhari"],
        ["Where", "Through your divisional secretariat"],
      ],
      steps: [
        "Fill in the application form.",
        "Have it certified by your Grama Niladhari.",
        "Submit it with your birth certificate and photographs.",
      ],
      where:
        "Hand the certified application to your Grama Niladhari, who sends it on through the divisional secretariat.",
      docs: "You need the certified application form, your birth certificate and photographs that meet the stated size.",
    },
  },
  business: {
    id: "business",
    source: {
      title: "Business Registration Guide",
      excerpt:
        "Illustrative excerpt. Registration starts with choosing the business type and reserving the name.",
    },
    en: {
      answer:
        "To register a business, choose the business type, reserve the name and submit the registration forms with the required documents.",
      facts: [["First step", "Choose the business type and reserve the name"]],
      steps: [
        "Choose the business type.",
        "Reserve the business name.",
        "Submit the registration forms with the required documents.",
      ],
      where: "Submit the registration forms to the office named in the guide for your business type.",
      docs: "You need the registration forms for your business type and identity documents for each owner.",
    },
  },
}

export type Department = {
  id: string
  name: string
  summary: string
  services: { title: string; summary: string; topic?: TopicId }[]
}

export const DEPARTMENTS: Department[] = [
  {
    id: "registration-of-persons",
    name: "Department for Registration of Persons",
    summary: "Issues and replaces National Identity Cards.",
    services: [
      {
        title: "Apply for a new National Identity Card",
        summary: "For citizens applying for the first time.",
        topic: "nic",
      },
      {
        title: "Replace a lost National Identity Card",
        summary: "What to do when a card is lost or damaged.",
      },
    ],
  },
  {
    id: "government-information",
    name: "Department of Government Information",
    summary: "Publishes official government news and notices.",
    services: [
      {
        title: "Media accreditation",
        summary: "How journalists apply for accreditation.",
      },
    ],
  },
  {
    id: "health",
    name: "Department of Health",
    summary: "Public health services and hospital information.",
    services: [
      {
        title: "Find a government hospital",
        summary: "Hospitals and clinics by district.",
      },
    ],
  },
  {
    id: "immigration-and-emigration",
    name: "Department of Immigration and Emigration",
    summary: "Passports, visas and citizenship services.",
    services: [
      {
        title: "Renew a passport",
        summary: "Forms, documents and where to submit them.",
        topic: "passport",
      },
      {
        title: "Apply for a first passport",
        summary: "For citizens who have never held a passport.",
      },
    ],
  },
  {
    id: "railways",
    name: "Department of Railways",
    summary: "Train timetables, tickets and season passes.",
    services: [
      { title: "Train timetables", summary: "Routes and departure times." },
      { title: "Season tickets", summary: "Who can apply and how." },
    ],
  },
  {
    id: "inland-revenue",
    name: "Inland Revenue Department (IRD)",
    summary: "Taxpayer registration and tax returns.",
    services: [
      {
        title: "Register as a taxpayer",
        summary: "Getting a Taxpayer Identification Number.",
      },
    ],
  },
  {
    id: "mahaweli-authority",
    name: "Mahaweli Authority of Sri Lanka",
    summary: "Land and water services in Mahaweli areas.",
    services: [
      { title: "Land permits", summary: "Permits for Mahaweli settlement land." },
    ],
  },
  {
    id: "ministry-of-defense",
    name: "Ministry of Defense",
    summary: "Clearances and services for the public.",
    services: [
      {
        title: "Security clearance",
        summary: "Who needs a clearance and how to request one.",
      },
    ],
  },
  {
    id: "sri-lanka-navy",
    name: "Sri Lanka Navy",
    summary: "Recruitment and public notices.",
    services: [{ title: "Recruitment", summary: "Open intakes and requirements." }],
  },
]

export function getDepartment(id: string) {
  return DEPARTMENTS.find((d) => d.id === id)
}
