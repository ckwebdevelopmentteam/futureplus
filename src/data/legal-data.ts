export interface LegalSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocumentData {
  slug: "terms" | "privacy" | "refund";
  badge: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  introParagraphs: string[];
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<
  "terms" | "privacy" | "refund",
  LegalDocumentData
> = {
  terms: {
    slug: "terms",
    badge: "Legal · Daskalos Virtual Academy Pvt. Ltd.",
    title: "Terms & Conditions",
    seoTitle: "Terms & Conditions | Future+ Foundery",
    seoDescription:
      "Terms & Conditions governing use of Future+ Foundery live online foundation courses and website operated by Daskalos Virtual Academy Pvt. Ltd.",
    introParagraphs: [
      "These Terms & Conditions (“Terms”) of (a) use of our website www.futureplusfoundery.com (“Website”), our live online classes and foundation courses (“Classes”) or any products or services in connection with the Classes/Website (“Services”) or (b) any modes of registration or enrolment are between Daskalos Virtual Academy Pvt. Ltd. (“Company/We/Us/Our”) and its users (“User/You/Your”).",
      "These Terms constitute an electronic record in accordance with the provisions of the Information Technology Act, 2000 and the Information Technology (Intermediaries guidelines) Rules, 2011 thereunder, as amended from time to time.",
      "Please read the Terms and the privacy policy of the Company (“Privacy Policy”) with respect to registration with us, the use of the Classes, Website, Services and products carefully before using the Classes, Website, Services or products. In the event of any discrepancy between the Terms and any other policies with respect to the Classes or Website or Services or products, the provisions of the Terms shall prevail.",
      "Your use/access/browsing of the Classes or Website or the Services or products or registration (with or without payment/with or without subscription) through any means shall signify Your acceptance of the Terms and Your agreement to be legally bound by the same. If You do not agree with the Terms or the Privacy Policy, please do not use the Classes or Website or avail the Services or products. Any access to our Services/Classes/products through registrations/subscription is non transferable.",
    ],
    sections: [
      {
        heading: "Enrolment & Proprietary Rights",
        paragraphs: [
          "Once you have enrolled in a Future+ Foundery foundation course, the live classes of that course will be conducted as per the schedule shared with you at the time of enrolment.",
          "All information, content, material, trademarks, services marks, trade names, and trade secrets including but not limited to the software, text, images, graphics, video, script and audio, contained in the Classes, Website, Services and products are proprietary property of the Company (“Proprietary Information”). No Proprietary Information may be copied, downloaded, reproduced, modified, republished, uploaded, posted, transmitted or distributed in any way without obtaining prior written permission from the Company.",
          "Certain contents on the Website may belong to third parties and have been reproduced after taking prior consent from said party; all rights relating to such content remain with such third party.",
        ],
      },
      {
        heading: "Personal & Non-Commercial Use Restrictions",
        paragraphs: [
          "Your use of our products, Website, Classes and Services is solely for Your personal and non-commercial use. Any use other than for personal purposes is prohibited and subject to the following restrictions:",
        ],
        bullets: [
          "You may not decompile, reverse engineer, or disassemble the contents of the Classes, Website, Services or products, or modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information or software obtained from them.",
          "You will not use this Classes, Website, or any product or Service for commercial purposes of any kind, solicit others (including solicitations for contributions or donations), or use them in any way that is unlawful or harms the Company or any other person or entity.",
        ],
      },
      {
        heading: "Prohibited User Activities",
        paragraphs: [
          "No User shall be permitted to perform any of the following prohibited activities while availing our Services:",
        ],
        bullets: [
          "Making available any content that is misleading, unlawful, harmful, threatening, abusive, tortious, defamatory, libelous, vulgar, obscene, child-pornographic, lewd, lascivious, profane, invasive of another’s privacy, hateful, or racially, ethnically or otherwise objectionable.",
          "Stalking, intimidating and/or harassing another and/or inciting others to commit violence, or transmitting material encouraging a criminal offence.",
          "Interfering with any other person’s use or enjoyment of the Classes/Website/Services, or uploading material protected by intellectual property without permission.",
          "Impersonating any person or entity, uploading viruses, trojan horses, worms or harmful routines, or disrupting servers, security or networks connected to the Classes/Website.",
          "Using deep-links, page-scrape, robots, spiders or automated processes to monitor, copy or circumvent the navigational structure of the Website or Services.",
          "Using the Services in violation of applicable laws, regulations or these Terms.",
        ],
      },
      {
        heading: "Submitted Material & Website Accuracy",
        paragraphs: [
          "By submitting content on or through the Services (your “Material”), you grant us a worldwide, non-exclusive, royalty-free license (with the right to sublicense) to use, copy, reproduce, process, adapt, modify, publish, transmit, display and distribute such Material in accordance with these Terms.",
          "Every effort has been made to offer current, correct, and clearly expressed information. Nevertheless, inadvertent errors may occur, and the Company disclaims responsibility for errors or inaccuracies and reserves the right to modify or withdraw contents at any time without notice.",
          "The Classes are developed to supplement structured curriculum education and explore fields of interest. Subscription to the Classes or usage of our Services does not in any manner guarantee admission to educational institutions, passing of exams, or specific marks.",
        ],
      },
      {
        heading: "Communication Consent, Eligibility & Technical Requirements",
        paragraphs: [
          "Upon registration through any means (including free demo sessions or Future+ Scanning), the Company may contact You via SMS, telephone call, WhatsApp or email regarding schedules, educational updates and demonstrations.",
          "Our live classes require a compatible device (computer, laptop, tablet or mobile phone) and a stable internet connection, which remain the User’s responsibility. You are responsible for maintaining the confidentiality of your account details.",
          "Persons competent to contract under the Indian Contract Act, 1872 are eligible to register. Where a minor (under 18 years) utilizes the Classes, it is deemed that consent of the parent or legal guardian has been obtained.",
        ],
      },
      {
        heading: "Indemnity, Liability & Governing Law",
        paragraphs: [
          "You agree to defend, indemnify and hold harmless Daskalos Virtual Academy Pvt. Ltd., its officers, directors, employees and agents against claims, damages, losses or liabilities arising from Your violation of these Terms or third-party rights.",
          "In no event shall the Company be liable for special, incidental, indirect, consequential or punitive damages. While technical glitches may temporarily affect online classes, Daskalos Virtual Academy Private Limited shall endeavor to reinstate Classes within seven (7) days of issue confirmation.",
          "DISCLAIMER: THIS WEBSITE, THE APPLICATION AND THE SERVICES ARE PROVIDED ON AN “AS IS” BASIS WITHOUT WARRANTY OF ANY KIND.",
          "The Terms shall be governed by and construed in accordance with the laws of India and subject to the exclusive jurisdiction of the competent courts located in Bengaluru (Bangalore).",
        ],
      },
      {
        heading: "General Provisions & Customer Care",
        bullets: [
          "Notice: All notices to the Company should be sent to info@futureplusfoundery.com.",
          "Entire Agreement, Severability & Waiver: These Terms together with the Privacy Policy and Refund Policy constitute the entire agreement between You and the Company.",
          "Relationship: Participation in the Classes does not create any employment, agency, partnership or franchise relationship.",
          "Feedback: Feedback provided by Users may be used freely without compensation or confidentiality obligation.",
          "Customer Care: For any support issues, contact us at info@futureplusfoundery.com or +91 9249186939.",
          "Loan or EMI Customers: The Company is not liable for disputes between financial partners and customers.",
        ],
      },
      {
        heading: "Customer Data Cancellation Policy",
        bullets: [
          "Data Removal Request: Users may request deletion of their personal data by writing to info@futureplusfoundery.com or calling +91 9249186939.",
          "Data Removal Process: Once processed, personal information associated with the account will be permanently deleted from our system.",
          "Re-Registration & Finality: Data removal is permanent and cannot be reversed; rejoining requires fresh registration.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    badge: "Legal · Data Protection & Privacy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | Future+ Foundery",
    seoDescription:
      "Privacy Policy for Future+ Foundery (Daskalos Virtual Academy Private Limited) explaining collection, usage, security and consent of user information.",
    introParagraphs: [
      "We value your trust. In order to honour that trust, Future+ Foundery adheres to ethical standards in gathering, using, and safeguarding any information you provide.",
      "Daskalos Virtual Academy Private Limited (operating under the brand name Future+ Foundery), is a company incorporated in India for imparting foundation courses for school goers. This privacy policy governs your use of Future+ Foundery’s live online classes and foundation courses (“Classes”), www.futureplusfoundery.com (“Website”) and associated services.",
      "Please read this Privacy Policy carefully along with our Terms & Conditions before using the Website or Services. If you do not agree with the terms of this Policy, do not use the Website, Classes or avail any of our Services.",
    ],
    sections: [
      {
        heading: "User Provided Information",
        paragraphs: [
          "When you register or enquire with us, you generally provide (a) your name, age, email address, phone number and your ward’s educational interests, class and school; (b) transaction-related information when you make payments or respond to offers; (c) information you share when contacting us for support; and (d) information shared while attending Classes.",
          "Under the Information Technology (Reasonable security practices and procedures and sensitive personal data or information) Rules, 2011, Personal Information, Sensitive Personal Information and Associated Information are collectively referred to as “Information”. You may withdraw consent in writing at any time, in which case we reserve the right not to continue providing Services.",
        ],
      },
      {
        heading: "Automatically Collected & Log Information",
        paragraphs: [
          "We may automatically collect technical details including device type, IP address, operating system, browser type, language, access times and usage behaviour across the Website and Classes. Third-party payment processors handle payment credentials securely without retaining identifiable data for unrelated purposes.",
          "We also use cookies to remember preferences and understand aggregate user trends. You can configure your browser to refuse cookies, though some Website features may not function fully.",
        ],
      },
      {
        heading: "Use of Your Personal Information",
        paragraphs: [
          "We use collected Information to administer Classes, personalize learning experiences, analyse aggregated usage trends, send essential notices, and improve our educational offerings. We do not sell, trade or rent your Information to any third party without express authorization.",
          "We may disclose Information only when:",
        ],
        bullets: [
          "Required by law, subpoena or similar legal process;",
          "Necessary to enforce our Terms or investigate potential violations;",
          "Necessary in good faith to protect rights, user safety, public safety or address security/fraud issues;",
          "Shared with trusted service providers working strictly on our behalf under confidentiality obligations;",
          "Provided with the deemed consent of a minor’s parent or legal guardian during registration.",
        ],
      },
      {
        heading: "Access, Security & Retention",
        paragraphs: [
          "You may review and update inaccurate profile details or contact us for corrections. We employ physical, electronic, and procedural safeguards restricting Information access solely to authorized personnel.",
          "User data is generally retained while an account remains active and for an academic year afterward, or as required by applicable Indian law and business requirements.",
        ],
      },
      {
        heading: "Links, Alerts & Public Forums",
        paragraphs: [
          "Our Website may contain links to external sites whose privacy practices we do not control. We may send alerts via email, SMS or phone call regarding sessions and relevant educational offerings. Information posted voluntarily in public forums or comments is public at your own discretion.",
        ],
      },
      {
        heading: "Changes, Consent & Grievance Contact",
        paragraphs: [
          "We may update this Privacy Policy periodically as our platform evolves. By registering with us, you expressly consent to the collection, storage and processing of your information in India in accordance with Indian data protection laws.",
          "Our Grievance Officer will address concerns promptly. Reach out to us on info@futureplusfoundery.com or call +91 9249186939.",
        ],
      },
    ],
  },
  refund: {
    slug: "refund",
    badge: "Legal · Enrolment & Billing",
    title: "Cancellation & Refund Policy",
    seoTitle: "Cancellation & Refund Policy | Future+ Foundery",
    seoDescription:
      "Cancellation, course switching and refund terms for Future+ Foundery live online foundation courses.",
    introParagraphs: [
      "Future+ Foundery conducts live online classes only. Please review our transparent cancellation, refund, and course change terms below before completing enrolment.",
    ],
    sections: [
      {
        heading: "Cancellation Policy",
        paragraphs: [
          "Future+ Foundery conducts live online classes only. A customer who does not wish to continue can stop attending the classes at any time. Cancellation of an enrolment with a refund is possible only as given in the Refund Policy below.",
        ],
      },
      {
        heading: "Refund Policy",
        paragraphs: [
          "Future+ Foundery refunds the amount if the student cannot attend the live classes due to our technical issue. The refund request has to be made at info@futureplusfoundery.com with your email ID and registered mobile number or by calling us on +91 9249186939. Refunds shall be made to your bank account within 10 working days.",
          "Customers can check the course details and attend a demo class before enrolling, so we won’t encourage any refund after the enrolment.",
          "Refund is possible only if the classes delivered do not match the course details or demo provided. A customer can request to cancel the enrolment within 48 hours after the payment. No refund is given after 48 hours of payment. The cancel request must be made at info@futureplusfoundery.com with your registered name, email ID and phone number used for payment or by calling us on +91 9249186939.",
        ],
      },
      {
        heading: "Course or Class Changes",
        paragraphs: [
          "If the enrolled course or class needs to be changed, the customer can request the required course and we will provide the change within seven (7) working days. No refund is possible if they are not interested to continue. Please write to info@futureplusfoundery.com or call +91 9249186939 with your registered name, email ID and phone number used for payment.",
        ],
      },
    ],
  },
};
