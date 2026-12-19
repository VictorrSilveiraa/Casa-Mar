import type { Content } from "../types";

/**
 * Privacy Policy and Terms of Use in English (19/12/2026), translated from lib/legal.ts: same sections, same facts.
 * Brazilian statutes keep their Portuguese names with an English gloss the first time they appear.
 */
export const enLegal: Content["legal"] = {
  overline: "Legal information",
  updated: "Last updated",
  toc: "On this page",
  summary: "In short",
  related: "See also",
  identity: {
    label: "Identification and contact",
    name: "Name",
    document: "Tax ID (CNPJ)",
    address: "Address",
    phone: "Phone and WhatsApp",
    whatsapp: "Chat on WhatsApp",
    email: "Email",
    instagram: "Instagram",
  },
};

export const enPrivacyPage: Content["privacyPage"] = {
  metadata: {
    title: "Privacy Policy | Casa Praiamar, Acaraú, Brazil",
    description: "How Casa Praiamar handles personal data on its website and in WhatsApp, phone and Instagram conversations, in line with Brazil's General Data Protection Law (LGPD).",
    imageAlt: "A woven lounge chair on the lawn facing the sea, with coconut palms and kites in the sky",
  },
  title: "Privacy Policy",
  lead: "How we handle information about the people who visit this website and talk to our team, openly and in line with Brazil's General Personal Data Protection Law (Lei 13.709/2018, the LGPD).",
  summary: [
    "The website uses no cookies, no audience analytics and no advertising.",
    "We do not sell, rent or give away personal data.",
    "What you send us on WhatsApp, by phone or on Instagram is used to answer you and arrange your stay.",
    "You may ask to access, correct or delete your data at any time.",
  ],
  sections: [
    {
      id: "controlador",
      title: "Who is responsible for your data",
      body: [
        "This Privacy Policy explains how Casa Praiamar, a beach house for stays on Arpoeiras Beach in Acaraú, Ceará, Brazil, handles personal data on this website, in all of its languages, and in the contact channels it lists.",
        "Under the LGPD, Casa Praiamar is the controller of this data, meaning the party that decides why and how it is processed. Its identification details are below.",
      ],
    },
    {
      id: "abrangencia",
      title: "Who this policy applies to",
      body: [
        "It applies to everyone who visits the website and to anyone who contacts Casa Praiamar through the channels it lists: WhatsApp, phone and Instagram.",
        "It does not apply to third-party websites and apps that can be opened from the website, such as Google Maps, Waze, WhatsApp and Instagram. Those services have their own policies, which we encourage you to read.",
      ],
    },
    {
      id: "dados",
      title: "What data we process",
      body: [
        "We process only what is needed for the website to work and to assist you:",
        {
          items: [
            { term: "Browsing data.", text: "When you visit the website, the hosting server automatically records technical information such as your IP address, the date and time of the visit, the page requested, your browser and your operating system." },
            { term: "Route search on the map.", text: "If you type a starting point into the location map, that text and the coordinates of the place you choose are sent to our server and to a mapping service to calculate the route to the house. We do not store this information or link it to you." },
            { term: "Data you send us.", text: "When you talk to our team, we receive whatever you choose to share, such as your name, phone number, username, preferred dates, number of guests and the content of your messages." },
            { term: "Stay data.", text: "If a stay is arranged, we may ask for the information needed to formalize the booking and meet legal obligations, such as the full name and an identity document of each guest." },
          ],
        },
        "The website has no forms, sign-up, login area or online payment. We do not ask for sensitive personal data, such as health, religion, racial origin or biometrics, and we ask you not to send it.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and similar technologies",
      body: [
        "The website uses no cookies, first- or third-party, and stores nothing in your browser's storage. It also uses no audience analytics, social media pixels or ads.",
        "The fonts, photos and other files are served by the website itself. The only third-party resource loaded while you browse is the location map, explained under \"Who we share data with\".",
        "If we ever start using cookies that are not strictly necessary, this policy will be updated first, and we will ask for your consent where the law requires it.",
      ],
    },
    {
      id: "finalidades",
      title: "Why we use data and on what legal basis",
      body: [
        "Each use relies on a legal basis set out in article 7 of the LGPD:",
        {
          items: [
            { term: "Running the website securely:", text: "delivering pages, preventing abuse and attacks, and fixing errors. Legal bases: legitimate interest (art. 7, IX) and compliance with a legal obligation (art. 7, II)." },
            { term: "Calculating the route to the house:", text: "answering the search you made on the map. Legal basis: legitimate interest, for the visitor's own benefit (art. 7, IX)." },
            { term: "Answering your message:", text: "answering questions, sharing dates and terms and preparing a proposal for your stay. Legal basis: steps prior to a contract, at your request (art. 7, V)." },
            { term: "Formalizing and providing the stay:", text: "confirming the booking, welcoming guests and providing the agreed services. Legal bases: performance of a contract (art. 7, V) and compliance with a legal or regulatory obligation (art. 7, II)." },
            { term: "Keeping records and defending rights:", text: "keeping tax documents, contracts and access logs for the periods required by law and using them, if needed, in legal proceedings. Legal bases: compliance with a legal obligation (art. 7, II) and the regular exercise of rights (art. 7, VI)." },
          ],
        },
        "We do not use your data for automated decisions, profiling or advertising. If we ever wish to send you news, we will only do so with your consent, which you may withdraw at any time.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Who we share data with",
      body: [
        "We do not sell, rent or give away personal data. It only passes through third parties when needed for the purposes above, and always as little as possible:",
        {
          items: [
            { term: "Website hosting:", text: "Vercel Inc., which runs the servers and delivery network of the website and records browsing data." },
            { term: "Location map:", text: "OpenFreeMap, which delivers the map images directly to your browser and therefore receives your IP address; and Geoapify, which calculates the route from the starting point you type. Geoapify receives that request from our server, not from your browser." },
            { term: "Contact channels:", text: "WhatsApp and Instagram, from Meta Platforms, and your phone carrier, when you choose to reach us through them. Use of these services follows their own terms and policies." },
            { term: "External links:", text: "Google Maps, Waze, Instagram and the house's Google profile only receive your data when you click their links and open those services." },
            { term: "Authorities:", text: "public bodies and the courts, when required by law or court order, or to defend Casa Praiamar's rights." },
          ],
        },
      ],
    },
    {
      id: "transferencia",
      title: "International transfers",
      body: [
        "Some of these providers keep servers outside Brazil, for example in the United States and the European Union. In those cases, the transfer takes place under article 33 of the LGPD, with providers that offer data protection safeguards compatible with Brazilian law.",
      ],
    },
    {
      id: "retencao",
      title: "How long we keep data",
      body: [
        {
          items: [
            { term: "Website access logs:", text: "for the period set by the hosting provider's policy and, where the law requires it, for at least six months, as set out in Brazil's Internet Civil Framework (Lei 12.965/2014, art. 15)." },
            { term: "Route search:", text: "not stored by Casa Praiamar; the request is used only to answer the search." },
            { term: "Contact conversations:", text: "for as long as needed to handle your request and follow up on the stay. You may ask for deletion at any time." },
            { term: "Stay data and tax documents:", text: "for the periods required by civil, tax and consumer protection law." },
          ],
        },
        "When the period ends, the data is deleted or anonymized, unless the law allows it to be kept (art. 16 of the LGPD).",
      ],
    },
    {
      id: "seguranca",
      title: "How we protect data",
      body: [
        "The website is served only over an encrypted connection (HTTPS). Access keys to external services are kept on the server, out of the browser's reach, and access to the contact channels is restricted to the team in charge.",
        "No system is entirely immune to failure. If a security incident occurs that may bring significant risk or harm to data subjects, we will notify the people affected and Brazil's National Data Protection Authority (ANPD), as required by article 48 of the LGPD.",
      ],
    },
    {
      id: "direitos",
      title: "Your rights",
      body: [
        "The LGPD (art. 18) gives you, at any time and free of charge, the right to:",
        {
          items: [
            "confirmation that we process your data and access to it;",
            "correction of incomplete, inaccurate or outdated data;",
            "anonymization, blocking or deletion of unnecessary or excessive data, or data processed in breach of the law;",
            "portability of your data to another provider, upon express request;",
            "deletion of data processed with your consent;",
            "information about who we share your data with;",
            "information about the option of not giving consent and its consequences;",
            "withdrawal of consent;",
            "objection to processing carried out in breach of the law;",
            "review of decisions made solely by automated means (we do not use them, but the right remains yours);",
            "a complaint to the National Data Protection Authority (ANPD).",
          ],
        },
        "If you live outside Brazil, we also handle requests based on the data protection laws of your country, such as the European Union's General Data Protection Regulation (GDPR), to the extent they apply.",
      ],
    },
    {
      id: "exercer",
      title: "How to exercise your rights",
      body: [
        "Send your request through the channels listed under \"Contact\". To protect you, we may ask for information confirming your identity before acting on it.",
        "We answer right away, in simplified form, whenever possible. If you ask for a full statement, it will be sent within 15 days, as set out in article 19 of the LGPD. If we cannot meet your request, we will explain why.",
        "You may also file a complaint with the ANPD at gov.br/anpd.",
      ],
    },
    {
      id: "menores",
      title: "Children and teenagers",
      body: [
        "The website is intended for adults, and inquiries and bookings must be made by people aged 18 or over. Data about children and teenagers staying with their parents or guardians will only be processed when needed for the stay or required by law, always in their best interest, as set out in article 14 of the LGPD.",
      ],
    },
    {
      id: "alteracoes",
      title: "Changes to this policy",
      body: [
        "This policy may be updated to reflect changes to the website, the services or the law. The date of the last update is always shown at the top of this page, and significant changes will be highlighted on the website.",
      ],
    },
    {
      id: "contato",
      title: "Contact",
      body: [
        "Questions, requests and complaints about privacy and data protection can be sent to Casa Praiamar through the channels below, which are also the channel for data subjects provided for in article 41 of the LGPD.",
      ],
    },
  ],
  related: { label: "Terms of Use", href: "/termos-de-uso" },
};

export const enTermsPage: Content["termsPage"] = {
  metadata: {
    title: "Terms of Use | Casa Praiamar, Acaraú, Brazil",
    description: "Terms of use of the Casa Praiamar website, on Arpoeiras Beach in Acaraú, Ceará: stay inquiries, official channels, intellectual property, liability and governing law.",
    imageAlt: "Lounge chairs on the lawn in front of the Casa Praiamar façade",
  },
  title: "Terms of Use",
  lead: "The rules for using this website and the information published on it. By browsing, you confirm that you have read and agree to these terms.",
  summary: [
    "The website presents Casa Praiamar and does not take bookings: every stay is arranged directly with our team.",
    "Dates, rates and terms are only valid once confirmed in writing by our team.",
    "Texts, photos and the brand belong to Casa Praiamar and may not be used without permission.",
    "Your consumer rights remain fully protected.",
  ],
  sections: [
    {
      id: "aceitacao",
      title: "Acceptance of the terms",
      body: [
        "These Terms of Use govern access to and use of the Casa Praiamar website, in all of its languages. By accessing or using the website, you agree to these terms and to the Privacy Policy, which forms part of them. If you do not agree, please do not use the website.",
        "The website is run by Casa Praiamar, identified under \"Contact\" at the end of this page.",
      ],
    },
    {
      id: "site",
      title: "What the website is",
      body: [
        "The website presents Casa Praiamar, a beach house for group stays on Arpoeiras Beach in Acaraú, Ceará, Brazil. It brings together information about the house, the suites, the spaces and the location, and offers shortcuts to talk to our team.",
        "The website is not a booking platform: it does not show availability, calculate prices, take payments or confirm stays.",
      ],
    },
    {
      id: "estadia",
      title: "Stay inquiries and bookings",
      body: [
        {
          items: [
            "The booking buttons open a WhatsApp conversation with our team. Sending a message is an inquiry and does not guarantee dates or terms.",
            "Availability, rates, payment methods, house rules, check-in and check-out times and cancellation terms are provided by our team and are only valid once confirmed in writing, in the conversation or in a separate contract.",
            "If the information on the website differs from the terms confirmed for your stay, the confirmed terms prevail.",
            "The house accommodates up to 24 guests, in 6 suites.",
            "Food, drinks and personal toiletries are not included in the stay.",
          ],
        },
      ],
    },
    {
      id: "canais",
      title: "Official channels and fraud prevention",
      body: [
        "Casa Praiamar only arranges stays through the official channels listed on this website: the phone and WhatsApp number, the Instagram profile and the address casapraiamar.com.br.",
        "Be wary of offers made through other numbers, profiles, ads or websites using the name of the house. If in doubt, check with our team through the official channels before making any payment. Casa Praiamar is not responsible for arrangements made outside these channels.",
      ],
    },
    {
      id: "informacoes",
      title: "Information, photos and website operation",
      body: [
        "We work to keep the information accurate and up to date. The photos are of the house itself and show the spaces as they are, but the decor, furniture, vegetation and sea and weather conditions may vary over time and with the seasons.",
        "Distances, routes and travel times shown on the map are estimates from third-party services and may not reflect actual road conditions.",
        "The website may be unavailable due to maintenance, technical failures or reasons beyond our control, and its content may change at any time.",
      ],
    },
    {
      id: "uso",
      title: "Permitted use and prohibited conduct",
      body: [
        "You may freely browse, read and share links to the website for personal use. You may not:",
        {
          items: [
            "use the website for illegal or fraudulent purposes, or in ways that infringe the rights of others;",
            "attempt to access restricted areas, the servers or the service keys of the website, or interfere with its operation, including through malicious software, attacks or excessive automated requests;",
            "impersonate Casa Praiamar or its team, or use the name, brand or photos of the house to offer stays, sell packages or collect payments;",
            "copy, reproduce or redistribute the website's content for commercial purposes, such as listings on other accommodation platforms, without written permission.",
          ],
        },
      ],
    },
    {
      id: "propriedade",
      title: "Intellectual property",
      body: [
        "The Casa Praiamar name and brand, logo, symbol, texts, photographs, graphic design and structure of the website belong to Casa Praiamar or are used with the permission of their owners, and are protected by Brazilian copyright law (Lei 9.610/1998) and industrial property law (Lei 9.279/1996).",
        "These terms do not transfer or license any of these rights to you. To use any content from the website, ask for permission through the channels under \"Contact\". Short quotations, with credit and a link to the original page, are welcome.",
        "Third-party names and brands mentioned on the website, such as WhatsApp, Instagram, Google Maps and Waze, belong to their respective owners.",
      ],
    },
    {
      id: "terceiros",
      title: "Third-party links and services",
      body: [
        "The website includes links to and features from third-party services, such as WhatsApp, Instagram, Google Maps, Waze, the house's Google profile and the location map. These services have their own terms and policies, and Casa Praiamar does not control and is not responsible for their content, availability or handling of data.",
      ],
    },
    {
      id: "responsabilidade",
      title: "Limitation of liability",
      body: [
        "To the extent permitted by law, Casa Praiamar is not liable for:",
        {
          items: [
            "interruptions, slowness or errors on the website caused by technical failures, maintenance, internet providers or events beyond our control;",
            "damage caused by malicious software obtained from third-party websites accessed through the website;",
            "decisions made solely on the basis of the information on the website, without confirmation from our team;",
            "offers, charges or content from people, profiles or websites that misuse the Casa Praiamar name.",
          ],
        },
        "Nothing in these terms limits the rights granted to consumers by Brazil's Consumer Protection Code (Lei 8.078/1990), or excludes Casa Praiamar's liability where the law does not allow it to be limited.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacy",
      body: [
        "The handling of personal data on the website and in our conversations is described in the Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      id: "alteracoes",
      title: "Changes to the terms",
      body: [
        "We may update these terms to reflect changes to the website, the services or the law. The version in force is always the one published on this page, with the date of the last update at the top. Continuing to use the website after a change means you agree to the new version.",
        "Stays already confirmed follow the terms agreed at the time of confirmation.",
      ],
    },
    {
      id: "gerais",
      title: "General provisions",
      body: [
        {
          items: [
            "If any provision of these terms is held invalid, the remaining provisions stay in effect.",
            "Failure to enforce any provision does not mean waiving it.",
            "These terms and the Privacy Policy are available in Portuguese, English, Spanish and French. In case of any discrepancy between the versions, the Portuguese version prevails.",
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Governing law and jurisdiction",
      body: [
        "These terms are governed by the laws of the Federative Republic of Brazil, in particular the Consumer Protection Code (Lei 8.078/1990), the Internet Civil Framework (Lei 12.965/2014) and the General Data Protection Law (Lei 13.709/2018).",
        "Before going to court, we ask that you talk to our team: most issues are resolved with a conversation. Failing an agreement, the courts of the district of Acaraú, Ceará, Brazil, shall have jurisdiction, without prejudice to the consumer's right to bring proceedings in the courts of their place of residence.",
      ],
    },
    {
      id: "contato",
      title: "Contact",
      body: [
        "Questions about these terms can be sent to Casa Praiamar through the channels below.",
      ],
    },
  ],
  related: { label: "Privacy Policy", href: "/politica-de-privacidade" },
};
