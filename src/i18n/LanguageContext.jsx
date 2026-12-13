import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Children, cloneElement, isValidElement } from "react";

const LanguageContext = createContext(null);

const mr = {
  Home: "मुख्यपृष्ठ",
  "About Us": "आमच्याविषयी",
  Deposits: "ठेवी",
  Loans: "कर्जे",
  "Branches & Locate Us": "शाखा व पत्ता शोधा",
  "News, Downloads & Careers": "बातम्या, डाउनलोड व करिअर",
  "Customer Service": "ग्राहक सेवा",
  "Financial & Legal Information": "आर्थिक व कायदेशीर माहिती",
  "Admin Office:": "प्रशासकीय कार्यालय:",
  "Reg No: MUM/WN/RSR/CR/8998/2003-2004":
    "नोंदणी क्र.: MUM/WN/RSR/CR/8998/2003-2004",
  "Staff Login": "कर्मचारी लॉगिन",
  "Enquire Now": "आता चौकशी करा",
  "Contact / Enquiry": "संपर्क / चौकशी",
  "स्थापना : २५ जुलै २००३": "स्थापना : २५ जुलै २००३",
  "Quick Links": "महत्त्वाचे दुवे",
  "Financial & Legal": "आर्थिक व कायदेशीर",
  "Privacy & policies": "गोपनीयता व धोरणे",
  Disclosures: "प्रकटीकरणे",
  "Registered cooperative credit society · Mumbai":
    "नोंदणीकृत सहकारी पतसंस्था · मुंबई",
  "Serving our community with trusted cooperative financial services since 2003.":
    "२००३ पासून विश्वासार्ह सहकारी आर्थिक सेवांद्वारे समाजाची सेवा.",
  "Important Alerts": "महत्त्वाच्या सूचना",
  "All notices": "सर्व सूचना",
  "Explore deposit schemes": "ठेव योजना पहा",
  "Discover our loans": "कर्ज पर्याय पहा",
  "Your trusted partner for ": "आपल्या आर्थिक प्रगतीचा विश्वासू सहकारी — ",
  "financial growth.": "आर्थिक विकास.",
  "Trusted cooperative service since 2003":
    "२००३ पासून विश्वासार्ह सहकारी सेवा",
  "Attractive deposit options and flexible loan services, backed by transparent management and courteous local support.":
    "पारदर्शक व्यवस्थापन आणि नम्र ग्राहक सेवेसह आकर्षक ठेव पर्याय व लवचिक कर्ज सुविधा.",
  "Community first, since 2003": "२००३ पासून समाजसेवा प्रथम",
  "Here for your financial journey": "आपल्या आर्थिक प्रवासात सदैव सोबत",
  Established: "स्थापना",
  "Local branches": "स्थानिक शाखा",
  "Rooted in community": "समाजाशी जोडलेले",
  "Growing together": "एकत्रित प्रगती",
  "Save with confidence": "विश्वासाने बचत करा",
  "Featured schemes": "विशेष ठेव योजना",
  "Thoughtful savings options to support the goals that matter to you.":
    "आपल्या महत्त्वाच्या उद्दिष्टांसाठी विचारपूर्वक बचत पर्याय.",
  "View all deposits": "सर्व ठेवी पहा",
  "Learn more": "अधिक जाणून घ्या",
  Featured: "विशेष",
  "Special scheme": "विशेष योजना",
  "Flexible saving": "लवचिक बचत",
  "Dip Lakshmi Deposit": "दीपलक्ष्मी ठेव योजना",
  "Jay Jawan Silver Jubilee": "जय जवान रौप्य महोत्सवी ठेव",
  "Monthly Deposit Scheme": "मासिक ठेव योजना",
  "A special term deposit designed to help your savings grow.":
    "आपली बचत वाढवण्यासाठी तयार केलेली विशेष मुदत ठेव.",
  "A celebratory savings option for a secure financial future.":
    "सुरक्षित आर्थिक भविष्यासाठी विशेष बचत पर्याय.",
  "Build a steady savings habit with convenient monthly deposits.":
    "सोयीस्कर मासिक ठेवींमधून नियमित बचतीची सवय लावा.",
  "Plan your savings": "बचतीचे नियोजन करा",
  "Interest that helps your savings grow.": "आपली बचत वाढवणारे व्याज.",
  "Compare indicative term deposit rates. Contact a branch to confirm current rates, eligibility and scheme conditions.":
    "मुदत ठेवींचे सूचक व्याजदर पहा. सध्याचे दर, पात्रता व अटींसाठी शाखेशी संपर्क साधा.",
  "Explore deposit options": "ठेव पर्याय पहा",
  "Rates shown are sample placeholders for this frontend preview.":
    "येथे दाखवलेले दर केवळ नमुना आहेत.",
  "TERM DEPOSITS": "मुदत ठेवी",
  "Interest rate highlights": "व्याजदर ठळक माहिती",
  Term: "मुदत",
  General: "सर्वसाधारण",
  "Senior citizens": "ज्येष्ठ नागरिक",
  "Indicative rates": "सूचक दर",
  "Rate details": "दरांची माहिती",
  "How we can help": "आम्ही कशी मदत करू",
  "Financial services, made local.": "स्थानिक आर्थिक सेवा, आपल्यासाठी.",
  "Practical services with a personal touch at every step.":
    "प्रत्येक टप्प्यावर जिव्हाळ्याची आणि उपयुक्त सेवा.",
  "All services": "सर्व सेवा",
  "Savings Accounts": "बचत खाती",
  "Everyday banking with friendly, local service.":
    "जिव्हाळ्याच्या स्थानिक सेवेसह दैनंदिन बँकिंग.",
  "Deposit Schemes": "ठेव योजना",
  "Choose a savings plan that fits your goals.":
    "आपल्या उद्दिष्टांना अनुरूप बचत योजना निवडा.",
  "Loan Assistance": "कर्ज सहाय्य",
  "Explore financing for personal and business needs.":
    "वैयक्तिक व व्यावसायिक गरजांसाठी वित्त पर्याय पहा.",
  "Customer Support": "ग्राहक सहाय्य",
  "Get help from our customer service team.":
    "आमच्या ग्राहक सेवा पथकाकडून मदत मिळवा.",
  "Stay informed": "माहिती जाणून घ्या",
  "News & announcements": "बातम्या व घोषणा",
  "Updates and helpful information from your society.":
    "संस्थेतील अद्यतने व उपयुक्त माहिती.",
  "See all updates": "सर्व अद्यतने पहा",
  "Customer notice": "ग्राहक सूचना",
  "Visit your nearest branch for account and KYC assistance.":
    "खाते व KYC सहाय्यासाठी जवळच्या शाखेला भेट द्या.",
  "Customer information": "ग्राहक माहिती",
  Deposits: "ठेवी",
  "Ask us about current fixed and recurring deposit options.":
    "सध्याच्या मुदत व आवर्ती ठेव पर्यायांसाठी चौकशी करा.",
  Schemes: "योजना",
  Careers: "करिअर",
  "Career opportunities and application notices will be posted here.":
    "करिअर संधी व अर्जाच्या सूचना येथे प्रसिद्ध केल्या जातील.",
  "Coming soon": "लवकरच",
  "Find your nearest branch.": "आपल्या जवळची शाखा शोधा.",
  "Closer to your community": "आपल्या समाजाच्या जवळ",
  "Our team is ready to welcome you at one of our 11 branches.":
    "आमच्या ११ शाखांपैकी एका शाखेत आपले स्वागत करण्यास आम्ही तयार आहोत.",
  "Explore branches": "शाखा पहा",
  "Our society · Mumbai": "आपली संस्था · मुंबई",
  "Cooperation is how": "सहकारातूनच",
  "we move forward.": "आपली प्रगती.",
  "Built on trust, shared responsibility and a belief in the strength of our community.":
    "विश्वास, सामूहिक जबाबदारी आणि समाजाच्या सामर्थ्यावर आधारित.",
  "Discover our story": "आमचा प्रवास जाणून घ्या",
  "Our story": "आमचा इतिहास",
  "A local idea with a lasting purpose.": "स्थानिक संकल्पना, चिरंतन ध्येय.",
  "Our history is shaped by the members and communities who have grown alongside the society.":
    "संस्थेसोबत प्रगती केलेल्या सभासद आणि समाजाने आमचा इतिहास घडवला आहे.",
  "What guides us": "आमचे मार्गदर्शक तत्त्व",
  "Purpose in every partnership.": "प्रत्येक सहकार्यात ध्येय.",
  "The principles behind how we serve our members and community.":
    "सभासद व समाजसेवेची आमची तत्त्वे.",
  "Our vision": "आमचे ध्येयदर्शन",
  "Our mission": "आमचे उद्दिष्ट",
  "Our values": "आमची मूल्ये",
  "Progress through cooperation": "सहकारातून प्रगती",
  "Service with integrity": "प्रामाणिक सेवाभाव",
  "People at the centre": "सभासद केंद्रस्थानी",
  Governance: "प्रशासन",
  "Board of Directors": "संचालक मंडळ",
  "Leadership representation supports accountability and cooperative direction.":
    "नेतृत्वामुळे उत्तरदायित्व आणि सहकारी दिशा दृढ होते.",
  "Sample profiles for preview": "नमुना परिचय",
  "BOARD OF DIRECTORS": "संचालक मंडळ",
  MANAGEMENT: "व्यवस्थापन",
  "Director Name 01": "संचालकाचे नाव ०१",
  "Director Name 02": "संचालकाचे नाव ०२",
  "Director Name 03": "संचालकाचे नाव ०३",
  "Director Name 04": "संचालकाचे नाव ०४",
  "Director Name 05": "संचालकाचे नाव ०५",
  "Director Name 06": "संचालकाचे नाव ०६",
  Chairperson: "अध्यक्षा",
  "Vice Chairperson": "उपाध्यक्ष",
  Director: "संचालक",
  "Names and portraits shown here are mock placeholders. Replace them with approved current director details before publication.":
    "येथील नावे व छायाचित्रे नमुना आहेत. प्रसिद्धीपूर्वी मंजूर अद्ययावत माहिती द्या.",
  "Day-to-day leadership": "दैनंदिन नेतृत्व",
  "Management team": "व्यवस्थापन पथक",
  "The team that coordinates member service and society operations.":
    "सभासद सेवा व संस्थेचे कामकाज समन्वयित करणारे पथक.",
  "Management Name 01": "व्यवस्थापकाचे नाव ०१",
  "Management Name 02": "व्यवस्थापकाचे नाव ०२",
  "Management Name 03": "व्यवस्थापकाचे नाव ०३",
  "Chief Executive Officer": "मुख्य कार्यकारी अधिकारी",
  "General Manager": "महाव्यवस्थापक",
  "Operations Manager": "कामकाज व्यवस्थापक",
  "Our journey so far": "आजवरचा प्रवास",
  "Milestones that matter.": "महत्त्वाचे टप्पे.",
  "Highlights that reflect our cooperative purpose and community roots.":
    "सहकारी ध्येय व समाजाशी असलेले नाते दर्शवणारे ठळक टप्पे.",
  "Year established": "स्थापना वर्ष",
  "Branch network": "शाखा जाळे",
  "Years of service": "सेवेची वर्षे",
  "Cooperative purpose": "सहकारी ध्येय",
  "Awards & recognition": "पुरस्कार व गौरव",
  "Replace with approved award names and years, if applicable.":
    "लागू असल्यास मंजूर पुरस्कारांची नावे व वर्षे भरा.",
  "The society today": "आजची संस्था",
  "At a glance": "एका दृष्टिक्षेपात",
  "A quick look at our institutional profile.": "संस्थेची थोडक्यात ओळख.",
  "Explore our branches": "आमच्या शाखा पहा",
  Branches: "शाखा",
  "Community roots": "समाजाशी नाते",
  "Society type": "संस्थेचा प्रकार",
  "Save steadily · grow confidently": "नियमित बचत · निश्चित प्रगती",
  "Make room for": "नव्या स्वप्नांना",
  "what’s next.": "संधी द्या.",
  "From everyday accounts to long-term deposits, find a savings option for your plans.":
    "दैनंदिन खात्यांपासून दीर्घकालीन ठेवींपर्यंत, आपल्या योजनांसाठी बचत पर्याय निवडा.",
  "Compare deposit plans": "ठेव योजनांची तुलना",
  "Savings accounts": "बचत खाती",
  "Fixed deposits": "मुदत ठेवी",
  "Recurring deposits": "आवर्ती ठेवी",
  "Built around your goals": "आपल्या उद्दिष्टांसाठी",
  "Everyday accounts": "दैनंदिन खाती",
  "Start with the right account.": "योग्य खात्याने सुरुवात करा.",
  "Choose a convenient account type for your personal or business banking.":
    "वैयक्तिक किंवा व्यावसायिक व्यवहारांसाठी सोयीचे खाते निवडा.",
  "Savings Account": "बचत खाते",
  "Current Account": "चालू खाते",
  "Everyday banking": "दैनंदिन बँकिंग",
  "For business needs": "व्यवसायासाठी",
  "Minimum balance": "किमान शिल्लक",
  "As per account variant": "खात्याच्या प्रकारानुसार",
  "Suitable for members and eligible customers":
    "सभासद व पात्र ग्राहकांसाठी योग्य",
  "Convenient access to your savings": "बचतीपर्यंत सोयीस्कर प्रवेश",
  "Passbook and account servicing through branches":
    "शाखांमधून पासबुक व खाते सेवा",
  "Designed for eligible business customers":
    "पात्र व्यावसायिक ग्राहकांसाठी तयार",
  "Supports frequent account transactions": "वारंवार व्यवहारांसाठी उपयुक्त",
  "Local branch support for account servicing":
    "खाते सेवेसाठी स्थानिक शाखा सहाय्य",
  "Ask about this account": "या खात्याबद्दल चौकशी करा",
  "Term & special deposits": "मुदत व विशेष ठेवी",
  "Save towards your milestones.": "आपल्या ध्येयांसाठी बचत करा.",
  "Explore a term deposit, build a monthly habit or ask about current special schemes.":
    "मुदत ठेव निवडा, मासिक बचतीची सवय लावा किंवा विशेष योजनांची माहिती घ्या.",
  "Lump sum saving": "एकरकमी बचत",
  "Save regularly": "नियमित बचत",
  "Featured plans": "विशेष योजना",
  "View details": "तपशील पहा",
  "SELECTED DEPOSIT": "निवडलेली ठेव",
  "Flexible terms": "लवचिक मुदती",
  "Payout options": "परतावा पर्याय",
  "Renewal available": "नूतनीकरणाची सुविधा",
  "Monthly installments": "मासिक हप्ते",
  "Goal oriented": "ध्येयाधारित",
  "Fixed term": "निश्चित मुदत",
  "Scheme-specific terms": "योजनानुसार अटी",
  "Limited period may apply": "मर्यादित कालावधी लागू शकतो",
  "Ask at branch": "शाखेत चौकशी करा",
  "Get product details": "योजनेचा तपशील मिळवा",
  "Plan your deposit": "ठेवीचे नियोजन करा",
  "Information before you open.": "खाते उघडण्यापूर्वीची माहिती.",
  "Review common requirements and indicative product information.":
    "सामान्य आवश्यकता व सूचक उत्पादन माहिती पहा.",
  Eligibility: "पात्रता",
  Documents: "कागदपत्रे",
  "Interest rates": "व्याजदर",
  Charges: "शुल्क",
  FAQs: "वारंवार विचारले जाणारे प्रश्न",
  "Who can apply": "कोण अर्ज करू शकते",
  "Simple, transparent requirements.": "सोप्या व पारदर्शक अटी.",
  "Eligibility depends on the selected account or deposit product and its current terms.":
    "पात्रता निवडलेल्या खाते किंवा ठेव उत्पादनाच्या सध्याच्या अटींवर अवलंबून असते.",
  "Bring these to your branch.": "ही कागदपत्रे शाखेत आणा.",
  "Additional information may be requested based on your account type.":
    "खात्याच्या प्रकारानुसार अधिक माहिती मागितली जाऊ शकते.",
  "TERM DEPOSITS": "मुदत ठेवी",
  "Indicative interest rate schedule": "सूचक व्याजदर सूची",
  "Preview data": "नमुना माहिती",
  "Deposit term": "ठेव मुदत",
  "Rates shown are mock values. Confirm the approved rate sheet with the society before booking.":
    "दाखवलेले दर नमुना आहेत. ठेव करण्यापूर्वी मंजूर दरपत्रक तपासा.",
  "SERVICE SCHEDULE": "सेवा शुल्क सूची",
  "Indicative charges": "सूचक शुल्क",
  Charge: "शुल्क",
  "Amount / basis": "रक्कम / आधार",
  Notes: "टीप",
  "Any applicable statutory deductions follow prevailing rules. Confirm the society’s current schedule.":
    "लागू वैधानिक कपात प्रचलित नियमांनुसार असेल. संस्थेची सध्याची सूची तपासा.",
  "QUICK ANSWERS": "थोडक्यात उत्तरे",
  "Frequently asked questions": "वारंवार विचारले जाणारे प्रश्न",
  "Personal support at your branch": "आपल्या शाखेत वैयक्तिक सहाय्य",
  "Let’s plan your next step.": "पुढील टप्प्याचे नियोजन करूया.",
  "Ask our team about account opening, current rates and deposit terms.":
    "खाते उघडणे, सध्याचे दर आणि ठेव अटींबद्दल आमच्या पथकाशी बोला.",
  "Find a branch": "शाखा शोधा",
  "Borrow with clarity": "स्पष्ट माहितीसह कर्ज घ्या",
  "Loans that move": "प्रगतीला साथ देणारी",
  "life forward.": "कर्ज सुविधा.",
  "Explore flexible finance for your home, business, vehicle and personal needs, supported by a local team.":
    "घर, व्यवसाय, वाहन व वैयक्तिक गरजांसाठी स्थानिक पथकाच्या सहाय्याने लवचिक वित्त सुविधा पहा.",
  "Calculate your EMI": "EMI मोजा",
  "Clear information": "स्पष्ट माहिती",
  "Repayment options": "परतफेड पर्याय",
  "Branch assistance": "शाखा सहाय्य",
  "Find a suitable option": "योग्य पर्याय निवडा",
  "Loan products": "कर्ज उत्पादने",
  "Explore our retail, business and member loan categories.":
    "वैयक्तिक, व्यावसायिक व सभासद कर्ज पर्याय पहा.",
  "All loans": "सर्व कर्जे",
  Retail: "वैयक्तिक",
  Business: "व्यवसाय",
  Member: "सभासद",
  "Personal Loan": "वैयक्तिक कर्ज",
  "Gold Loan": "सोनेतारण कर्ज",
  "Vehicle Loan": "वाहन कर्ज",
  "Home & Property Loan": "गृह व मालमत्ता कर्ज",
  "Business Loan": "व्यवसाय कर्ज",
  "Member Loan": "सभासद कर्ज",
  "View details": "तपशील पहा",
  "Indicative rate": "सूचक व्याजदर",
  "Loan amount": "कर्ज रक्कम",
  Repayment: "परतफेड",
  "Ask a branch": "शाखेत चौकशी करा",
  "Plan your repayments": "परतफेडीचे नियोजन करा",
  "EMI calculator": "EMI कॅल्क्युलेटर",
  "Adjust the details to see an estimated monthly repayment.":
    "अंदाजे मासिक हप्ता पाहण्यासाठी तपशील बदला.",
  "Quick estimate": "जलद अंदाज",
  Principal: "मूळ रक्कम",
  "Annual rate": "वार्षिक व्याजदर",
  "Repayment period": "परतफेड कालावधी",
  Months: "महिने",
  Years: "वर्षे",
  "ESTIMATED MONTHLY EMI": "अंदाजे मासिक EMI",
  interest: "व्याज",
  "Total interest": "एकूण व्याज",
  "Total payment": "एकूण परतफेड",
  "This estimate uses a monthly reducing balance formula. Actual EMI, rate, fees and repayment schedule depend on the approved loan terms.":
    "हा अंदाज मासिक घटत्या शिल्लक पद्धतीने आहे. प्रत्यक्ष EMI, दर, शुल्क व वेळापत्रक मंजूर कर्ज अटींनुसार ठरेल.",
  "Before you apply": "अर्ज करण्यापूर्वी",
  "Know what to expect.": "काय अपेक्षित आहे ते जाणून घ्या.",
  "Review the essentials before speaking with a loan officer.":
    "कर्ज अधिकाऱ्याशी बोलण्यापूर्वी आवश्यक माहिती पहा.",
  "01 · ELIGIBILITY": "०१ · पात्रता",
  "Who can apply": "कोण अर्ज करू शकते",
  "02 · DOCUMENTS": "०२ · कागदपत्रे",
  "What to prepare": "काय तयार ठेवावे",
  "Identity & KYC": "ओळख व KYC",
  "Income & repayment": "उत्पन्न व परतफेड",
  "Collateral & purpose": "तारण व कर्जाचा उद्देश",
  "Understand the costs": "खर्च समजून घ्या",
  "Rates & charges": "दर व शुल्क",
  "Indicative mock schedules for this frontend preview.":
    "या नमुन्यासाठी सूचक माहिती.",
  INTEREST: "व्याज",
  "Indicative interest rates": "सूचक व्याजदर",
  "Loan product": "कर्ज उत्पादन",
  "Rate range": "दर मर्यादा",
  Basis: "आधार",
  "FEES & OTHER COSTS": "शुल्क व इतर खर्च",
  "Applicable charges": "लागू शुल्क",
  "Indicative amount": "सूचक रक्कम",
  "Rates, fees and conditions are sample values. The society’s approved schedule and your signed loan documents govern.":
    "दर, शुल्क व अटी नमुना आहेत. संस्थेची मंजूर सूची व स्वाक्षरी केलेली कागदपत्रे लागू होतील.",
  "Helpful answers": "उपयुक्त उत्तरे",
  "Need more help? Our team can walk you through your options.":
    "अधिक मदत हवी आहे? आमचे पथक पर्याय समजावून सांगेल.",
  "Talk to customer service": "ग्राहक सेवेशी बोला",
  "A local team is ready to help": "स्थानिक पथक मदतीसाठी तयार",
  "Let’s find the right way forward.": "योग्य मार्ग शोधूया.",
  "Talk with a branch representative about eligibility and current terms.":
    "पात्रता व सध्याच्या अटींबद्दल शाखा प्रतिनिधीशी बोला.",
  "Here in your community": "आपल्या समाजात, आपल्या जवळ",
  "Local service.": "स्थानिक सेवा.",
  "Close to home.": "घराच्या जवळ.",
  "Find the branch that works for you. Our team is ready to help with your account, deposits and loan enquiries.":
    "आपल्यासाठी योग्य शाखा शोधा. खाते, ठेवी व कर्ज चौकशीसाठी आमचे पथक मदतीसाठी तयार आहे.",
  "Administrative Head Office": "प्रशासकीय मुख्य कार्यालय",
  "9 branch locations": "९ शाखा",
  "Local phone support": "स्थानिक दूरध्वनी सहाय्य",
  "Visit us": "आम्हाला भेटा",
  "Our central team can direct you to the right service and branch contact.":
    "आमचे मुख्य पथक योग्य सेवा व शाखेशी संपर्क साधण्यास मदत करेल.",
  "HEAD OFFICE": "मुख्य कार्यालय",
  "Get directions": "दिशा पहा",
  "Address, email and operating hours are mock placeholders. Confirm before visiting.":
    "पत्ता, ईमेल व वेळ नमुना आहेत. भेटीपूर्वी खात्री करा.",
  "Our branch network": "आमचे शाखा जाळे",
  "Find your nearest branch.": "आपल्या जवळची शाखा शोधा.",
  "Search by name or area, then open directions for a location.":
    "नाव किंवा परिसराने शोधा आणि दिशा पहा.",
  branches: "शाखा",
  "Search branches or areas": "शाखा किंवा परिसर शोधा",
  "All areas": "सर्व परिसर",
  Showing: "दाखवत आहोत",
  of: "पैकी",
  "IFSC placeholder": "IFSC नमुना",
  "Get directions": "दिशा पहा",
  "No branches match that search.": "या शोधाशी जुळणारी शाखा नाही.",
  "Try another branch name or area.":
    "दुसरे शाखेचे नाव किंवा परिसर वापरून पहा.",
  LOCATOR: "शाखा शोध",
  "Branch map": "शाखा नकाशा",
  "MAP PREVIEW": "नकाशा नमुना",
  MUMBAI: "मुंबई",
  THANE: "ठाणे",
  "Western suburbs": "पश्चिम उपनगरे",
  Central: "मध्य विभाग",
  "SELECTED BRANCH": "निवडलेली शाखा",
  "Choose a branch": "शाखा निवडा",
  "Select a pin or branch card to view its location.":
    "स्थान पाहण्यासाठी पिन किंवा शाखा निवडा.",
  "Illustrative locator preview, not a live map. Choose “Get directions” to open Google Maps.":
    "हा नकाशा नमुना आहे. Google Maps उघडण्यासाठी “दिशा पहा” निवडा.",
  "Society bulletin": "संस्थेच्या बातम्या",
  "Updates, resources": "अद्यतने, साधने",
  " & opportunities.": " व संधी.",
  "Find the latest society notices, useful documents and career information in one place.":
    "संस्थेच्या सूचना, उपयुक्त कागदपत्रे व करिअर माहिती एका ठिकाणी पहा.",
  "News & Updates": "बातम्या व अद्यतने",
  Downloads: "डाउनलोड",
  "From the society": "संस्थेकडून",
  "Document library": "कागदपत्र संग्रह",
  "Browse sample circulars, forms and policy documents.":
    "नमुना परिपत्रके, अर्ज व धोरणे पहा.",
  "Notices, scheme information, holidays and community events.":
    "सूचना, योजना माहिती, सुट्ट्या व सामाजिक कार्यक्रम.",
  items: "नोंदी",
  "All updates": "सर्व अद्यतने",
  Notices: "सूचना",
  "Scheme Updates": "योजना अद्यतने",
  Holidays: "सुट्ट्या",
  Events: "कार्यक्रम",
  "HOLIDAY CALENDAR": "सुट्टी दिनदर्शिका",
  "Branch holiday schedule": "शाखा सुट्टी वेळापत्रक",
  Date: "दिनांक",
  Holiday: "सुट्टी",
  "Branch status": "शाखेची स्थिती",
  Closed: "बंद",
  "As notified": "सूचनेनुसार",
  "Additional regional holidays": "अतिरिक्त प्रादेशिक सुट्ट्या",
  "Check branch notice": "शाखेची सूचना पहा",
  "Holiday dates are illustrative. Check the latest notice from your local branch.":
    "सुट्टीच्या तारखा नमुना आहेत. शाखेची अद्ययावत सूचना तपासा.",
  "No updates in this category yet.": "या विभागात अद्याप अद्यतने नाहीत.",
  Circulars: "परिपत्रके",
  Forms: "अर्ज",
  Policies: "धोरणे",
  Preview: "पूर्वावलोकन",
  Download: "डाउनलोड",
  "Mock repository. Download actions create a sample text file; these are not official society forms or circulars.":
    "नमुना संग्रह. डाउनलोड केल्यावर नमुना मजकूर फाइल मिळेल; ही अधिकृत कागदपत्रे नाहीत.",
  "DOCUMENT PREVIEW": "कागदपत्र पूर्वावलोकन",
  "Download mock file": "नमुना फाइल डाउनलोड करा",
  "MOCK PREVIEW · NOT AN OFFICIAL DOCUMENT": "नमुना · अधिकृत कागदपत्र नाही",
  "Join our team": "आमच्या पथकात सामील व्हा",
  "Open vacancies": "रिक्त पदे",
  "Explore sample roles. Confirm live openings before applying.":
    "नमुना पदे पहा. अर्जापूर्वी सध्याच्या संधी तपासा.",
  "preview roles": "नमुना पदे",
  "Full time": "पूर्णवेळ",
  Location: "ठिकाण",
  Qualification: "शैक्षणिक पात्रता",
  Experience: "अनुभव",
  "Apply / View Details": "अर्ज / तपशील पहा",
  "KEEP INFORMED": "माहिती मिळवा",
  "Recruitment updates": "भरती अद्यतने",
  "CAREER OPPORTUNITY": "करिअर संधी",
  "This is a sample vacancy for preview. Verify current openings and application instructions with the society.":
    "हे पद नमुन्यासाठी आहे. सध्याच्या जागा व अर्ज सूचना संस्थेकडून तपासा.",
  "Contact a branch": "शाखेशी संपर्क साधा",
  "Application guidance": "अर्ज मार्गदर्शन",
  "Submit your application through the official society channel.":
    "अधिकृत संस्थात्मक माध्यमातून अर्ज सादर करा.",
  "This mock website does not transmit applications or collect candidate information.":
    "हा नमुना अर्ज पाठवत नाही किंवा उमेदवाराची माहिती घेत नाही.",
  "Selection process": "निवड प्रक्रिया",
  "Shortlisting and interviews depend on the published notice.":
    "छाननी व मुलाखती प्रसिद्ध सूचनेनुसार होतील.",
  "Have a question?": "प्रश्न आहे?",
  "Our team is here to help.": "आमचे पथक मदतीसाठी आहे.",
  "Contact your nearest branch for current notices, official documents and recruitment information.":
    "अद्ययावत सूचना, अधिकृत कागदपत्रे व भरती माहितीसाठी जवळच्या शाखेशी संपर्क साधा.",
  "We’re here to help": "आम्ही मदतीसाठी आहोत",
  "Good service starts": "चांगल्या सेवेची सुरुवात",
  "with a conversation.": "संवादातून होते.",
  "Find helpful answers, send a general enquiry or learn how to raise a service concern.":
    "उत्तरे शोधा, सामान्य चौकशी पाठवा किंवा सेवा समस्येसाठी पुढील संपर्क जाणून घ्या.",
  "Send an enquiry": "चौकशी पाठवा",
  "Helpful answers": "उपयुक्त उत्तरे",
  "Frequently asked questions": "वारंवार विचारले जाणारे प्रश्न",
  "Search common questions or choose a topic to narrow the list.":
    "सामान्य प्रश्न शोधा किंवा विषय निवडा.",
  "All topics": "सर्व विषय",
  "Digital / General": "डिजिटल / सामान्य",
  answers: "उत्तरे",
  "Search a question": "प्रश्न शोधा",
  "No matching questions. Try a different search or topic.":
    "जुळणारा प्रश्न नाही. दुसरा शोध किंवा विषय वापरून पहा.",
  "General enquiry": "सामान्य चौकशी",
  "How can we help you?": "आम्ही आपली कशी मदत करू?",
  "Share a general question and we’ll show an on-screen confirmation. This preview does not send or store your message.":
    "आपला प्रश्न पाठवल्यावर स्क्रीनवर पुष्टी दिसेल. हा नमुना संदेश पाठवत किंवा साठवत नाही.",
  "CALL ADMIN OFFICE": "प्रशासकीय कार्यालयाला फोन करा",
  "Find branch contact details": "शाखेचा संपर्क तपशील पहा",
  "Send us an enquiry": "आम्हाला चौकशी पाठवा",
  "Fields marked * are required.": "* असलेली माहिती आवश्यक आहे.",
  "Enquiry received for this preview.": "नमुना चौकशी नोंदली.",
  "No message was sent. Please contact the society directly for assistance.":
    "संदेश पाठवलेला नाही. मदतीसाठी संस्थेशी थेट संपर्क साधा.",
  "Full name *": "पूर्ण नाव *",
  "Your name": "आपले नाव",
  "Email address *": "ईमेल पत्ता *",
  "Phone number *": "दूरध्वनी क्रमांक *",
  "Your contact number": "आपला संपर्क क्रमांक",
  "Branch / Topic *": "शाखा / विषय *",
  "Select a branch or topic": "शाखा किंवा विषय निवडा",
  Topics: "विषय",
  Branches: "शाखा",
  "Message *": "संदेश *",
  "How can we assist you?": "आम्ही कशी मदत करू?",
  "Please don’t include account passwords or PINs.":
    "खात्याचा पासवर्ड किंवा PIN लिहू नका.",
  "Submit enquiry": "चौकशी पाठवा",
  "Service support": "सेवा सहाय्य",
  "Grievance escalation path": "तक्रार निवारण संपर्क पद्धती",
  "If your concern needs further attention, follow these contact levels.":
    "आपल्या समस्येस अधिक मदत हवी असल्यास पुढील संपर्क स्तर वापरा.",
  "FIRST CONTACT": "पहिला संपर्क",
  "NEXT LEVEL": "पुढील स्तर",
  "FURTHER SUPPORT": "अधिक सहाय्य",
  "Suggested response target: 3 working days":
    "सुचवलेली प्रतिसाद मुदत: ३ कामकाजाचे दिवस",
  "Suggested response target: 7 working days":
    "सुचवलेली प्रतिसाद मुदत: ७ कामकाजाचे दिवस",
  "Timelines depend on the applicable external process":
    "कालमर्यादा लागू बाह्य प्रक्रियेवर अवलंबून",
  "Contact your servicing branch": "आपल्या सेवा शाखेशी संपर्क साधा",
  "Administrative Head Office": "प्रशासकीय मुख्य कार्यालय",
  "Use the current official regulator / authority directory":
    "सध्याची अधिकृत नियामक / प्राधिकरण निर्देशिका पहा",
  "Refer to current official listing": "सध्याची अधिकृत यादी पहा",
  "branch.manager@bajiraopatil.example": "branch.manager@bajiraopatil.example",
  "nodal.officer@bajiraopatil.example": "nodal.officer@bajiraopatil.example",
  "Contact details and response targets above are illustrative placeholders, not an approved service commitment. Verify the current grievance policy and official contact information before publication.":
    "वरील संपर्क व प्रतिसाद मुदती नमुना आहेत, अधिकृत सेवा हमी नाहीत. प्रसिद्धीपूर्वी मंजूर धोरण व अधिकृत संपर्क तपासा.",
  "Transparency & trust": "पारदर्शकता व विश्वास",
  "Financial & legal": "आर्थिक व कायदेशीर",
  "information.": "माहिती.",
  "Find reports, disclosures, policies and guidance about the society and this website.":
    "संस्थेचे अहवाल, प्रकटीकरणे, धोरणे व संकेतस्थळ मार्गदर्शन पहा.",
  "Information centre": "माहिती केंद्र",
  "Explore our documents & policies.": "कागदपत्रे व धोरणे पहा.",
  "Choose a topic to view its information.": "माहिती पाहण्यासाठी विषय निवडा.",
  "Annual Reports": "वार्षिक अहवाल",
  "Financial Disclosures": "आर्थिक प्रकटीकरणे",
  "Privacy Policy": "गोपनीयता धोरण",
  "Privacy & Security": "गोपनीयता व सुरक्षा",
  "Terms of Use": "वापराच्या अटी",
  "Terms of Use & Accessibility": "वापराच्या अटी व प्रवेशयोग्यता",
  Accessibility: "प्रवेशयोग्यता",
  "Security Awareness": "सुरक्षा जागरूकता",
  "Information we collect": "आम्ही गोळा करीत असलेली माहिती",
  "How information is used": "माहितीचा वापर",
  "Protecting member information": "सभासदांच्या माहितीचे संरक्षण",
  "Your requests": "आपल्या विनंत्या",
  "Keep credentials private": "गोपनीय तपशील सुरक्षित ठेवा",
  "Check unexpected messages": "अनपेक्षित संदेश तपासा",
  "Monitor account activity": "खात्याच्या व्यवहारांवर लक्ष ठेवा",
  "Report concerns promptly": "समस्या त्वरित कळवा",
  "General information": "सामान्य माहिती",
  "Product terms": "उत्पादनाच्या अटी",
  "Protect your details": "आपली माहिती सुरक्षित ठेवा",
  "External services": "बाह्य सेवा",
  "Keyboard access": "कीबोर्डद्वारे वापर",
  "Clear labels": "स्पष्ट लेबले",
  "Request another format": "माहितीचे अन्य स्वरूप मागवा",
  "Share feedback": "अभिप्राय द्या",
  "Privacy and security guidance": "गोपनीयता व सुरक्षा मार्गदर्शन",
  Disclaimers: "अस्वीकृती",
  "REPORT ARCHIVE": "अहवाल संग्रह",
  "Annual reports": "वार्षिक अहवाल",
  "Browse year-wise report cards from the society.":
    "संस्थेचे वर्षनिहाय अहवाल पहा.",
  "Annual report": "वार्षिक अहवाल",
  "Mock report": "नमुना अहवाल",
  "Mock download": "नमुना डाउनलोड",
  "Report cards are sample entries. Downloads create text preview files, not official reports.":
    "अहवाल नमुना आहेत. डाउनलोडमध्ये मजकूर नमुना मिळतो, अधिकृत अहवाल नाही.",
  "MEMBER INFORMATION": "सभासद माहिती",
  "Financial disclosures": "आर्थिक प्रकटीकरणे",
  "Key financial statements and regulatory information.":
    "महत्त्वाची आर्थिक विवरणे व नियामक माहिती.",
  "Annual statement": "वार्षिक विवरण",
  "Regulatory disclosure": "नियामक प्रकटीकरण",
  "Current schedule": "सध्याची सूची",
  "Balance Sheet": "ताळेबंद",
  "Income & Expenditure": "उत्पन्न व खर्च",
  "Audit & Governance": "लेखापरीक्षण व प्रशासन",
  "Interest Rate & Service Schedule": "व्याजदर व सेवा शुल्क सूची",
  "Audited statement of assets and liabilities for the reporting year.":
    "अहवाल वर्षातील मालमत्ता व दायित्वांचे लेखापरीक्षित विवरण.",
  "Summary of income and expenditure for the reporting year.":
    "अहवाल वर्षातील उत्पन्न व खर्चाचा सारांश.",
  "Audit, governance and statutory information for members.":
    "सभासदांसाठी लेखापरीक्षण, प्रशासन व वैधानिक माहिती.",
  "Approved rates, applicable charges and service terms.":
    "मंजूर दर, लागू शुल्क व सेवा अटी.",
  "Information hub": "माहिती केंद्र",
  "Audited figures, statutory filings and current regulatory disclosures should be published only from verified society records.":
    "लेखापरीक्षित आकडे, वैधानिक नोंदी व नियामक प्रकटीकरणे पडताळलेल्या संस्थात्मक नोंदींवरूनच प्रसिद्ध करा.",
  "SOCIETY INFORMATION": "संस्थेची माहिती",
  "Important information": "महत्त्वाची माहिती",
  "Safe banking reminders": "सुरक्षित बँकिंगच्या सूचना",
  "Keep your credentials private.": "आपले गुप्त तपशील सुरक्षित ठेवा.",
  "The society will never need your PIN or one-time passcode to help with a query.":
    "चौकशीस मदत करण्यासाठी संस्थेला आपला PIN किंवा OTP कधीही आवश्यक नसतो.",
  "Send accessibility feedback": "प्रवेशयोग्यतेबद्दल अभिप्राय द्या",
  "All reports, rates, financial information and policy text in this frontend preview are mock content unless explicitly verified and approved by the society.":
    "या नमुन्यातील अहवाल, दर, आर्थिक माहिती व धोरण मजकूर संस्थेने तपासून मंजूर करेपर्यंत नमुना समजावा.",
  "Coming soon": "लवकरच",
  "We’re preparing this section.": "हा विभाग तयार होत आहे.",
  "Learn more about our cooperative society and the services we provide to our community.":
    "आमच्या सहकारी संस्थेबद्दल व समाजासाठीच्या सेवांबद्दल जाणून घ्या.",
  "In the meantime, our team can help you with information about":
    "तोपर्यंत या विषयाबद्दल आमचे पथक मदत करू शकते:",
  "Contact customer service": "ग्राहक सेवेशी संपर्क साधा",
  "Page not found": "पृष्ठ सापडले नाही",
};

Object.assign(mr, {
  "A cooperative vision begins": "सहकाराचा संकल्प सुरू",
  "Bajirao Patil Nagari Sahakari Pat-Sanstha was established to bring accessible, member-focused financial services to the community.":
    "समाजाला सुलभ आणि सभासदकेंद्रित आर्थिक सेवा देण्यासाठी बाजीराव पाटील नागरी सहकारी पतसंस्थेची स्थापना झाली.",
  "Local service, lasting relationships": "स्थानिक सेवा, विश्वासाचे नाते",
  "The society has continued to serve members through savings, deposits and lending support rooted in cooperative values.":
    "सहकारी मूल्यांच्या आधारावर बचत, ठेवी व कर्ज सहाय्याद्वारे संस्था सभासदांची सेवा करत आहे.",
  "A community partner in Mumbai": "मुंबईतील समाजाचा सहकारी",
  "With a local branch network and a commitment to courteous service, the society remains focused on the financial wellbeing of its members.":
    "स्थानिक शाखा जाळे व नम्र सेवेसह संस्था सभासदांच्या आर्थिक कल्याणासाठी कटिबद्ध आहे.",
  "To be a trusted community institution that helps members build financial confidence and shared prosperity.":
    "सभासदांना आर्थिक आत्मविश्वास व सामूहिक समृद्धी मिळवून देणारी विश्वासार्ह समाजाभिमुख संस्था बनणे.",
  "To provide accessible, transparent and dependable financial services with respect for every member.":
    "प्रत्येक सभासदाचा आदर राखून सुलभ, पारदर्शक व विश्वासार्ह आर्थिक सेवा देणे.",
  "We value trust, mutual support, responsibility and a strong connection to the communities we serve.":
    "विश्वास, परस्पर सहकार्य, जबाबदारी आणि समाजाशी दृढ नाते ही आमची मूल्ये आहेत.",
  "A cooperative institution built around members.":
    "सभासदकेंद्रित सहकारी संस्था.",
  "Local access across the society’s service area.":
    "संस्थेच्या सेवाक्षेत्रात स्थानिक सुविधा.",
  "Serving the community since 2003.": "२००३ पासून समाजाची सेवा.",
  "Financial services guided by community values.":
    "समाजमूल्यांवर आधारित आर्थिक सेवा.",
  "An account for regular savings and day-to-day transactions, with account services available through the society’s branches.":
    "नियमित बचत व दैनंदिन व्यवहारांसाठी खाते; संस्थेच्या शाखांमधून खाते सेवा उपलब्ध.",
  "A practical account option for eligible traders, businesses and institutions that need regular transaction support.":
    "नियमित व्यवहारांची गरज असलेल्या पात्र व्यापारी, व्यवसाय व संस्थांसाठी उपयुक्त खाते.",
  "Place a lump sum for a selected term and earn interest according to the chosen payout option and approved rate schedule.":
    "निवडलेल्या मुदतीसाठी एकरकमी ठेव करा आणि परतावा पर्याय व मंजूर दरसूचीनुसार व्याज मिळवा.",
  "Build savings through regular monthly installments over an agreed period, subject to product terms.":
    "उत्पादनाच्या अटींनुसार ठराविक कालावधीत नियमित मासिक हप्त्यांनी बचत करा.",
  "Ask the branch about current special offers, including schemes such as Dip Lakshmi, Jay Jawan and monthly savings plans.":
    "दीपलक्ष्मी, जय जवान व मासिक बचत यांसारख्या सध्याच्या विशेष योजनांसाठी शाखेत चौकशी करा.",
  "Individuals who meet the society’s account opening and membership requirements.":
    "संस्थेच्या खाते उघडण्याच्या व सभासदत्वाच्या अटी पूर्ण करणाऱ्या व्यक्ती.",
  "Joint account holders, minors through a guardian, and eligible entities where permitted by product rules.":
    "उत्पादनाच्या नियमानुसार संयुक्त खातेधारक, पालकामार्फत अल्पवयीन आणि पात्र संस्था.",
  "Applicants must complete KYC checks and provide current identity and address information.":
    "अर्जदारांनी KYC पूर्ण करून अद्ययावत ओळख व पत्त्याची माहिती द्यावी.",
  "Deposit amount, account operation and nomination must meet the selected product terms.":
    "ठेव रक्कम, खाते व्यवहार व नामनिर्देशन निवडलेल्या उत्पादनाच्या अटींनुसार असावे.",
  "PAN card or accepted Form 60 declaration, where applicable.":
    "PAN कार्ड किंवा लागू असल्यास मान्य Form 60 घोषणा.",
  "Aadhaar or another accepted identity and address proof.":
    "आधार किंवा अन्य मान्य ओळख व पत्ता पुरावा.",
  "Recent photographs and completed account opening form.":
    "अलीकडील छायाचित्रे व पूर्ण भरलेला खाते अर्ज.",
  "Entity registration, authorisation and beneficial ownership details for eligible organisations.":
    "पात्र संस्थांसाठी नोंदणी, अधिकृतता व लाभधारक मालकी तपशील.",
  "Minor’s age proof and guardian KYC for minor accounts.":
    "अल्पवयीन खात्यासाठी वयाचा पुरावा व पालकांचे KYC.",
  "Individuals and other eligible applicants may apply, subject to the product rules, membership requirements and satisfactory KYC.":
    "उत्पादन नियम, सभासदत्वाच्या अटी व KYC पूर्ण करणाऱ्या व्यक्ती व इतर पात्र अर्जदार अर्ज करू शकतात.",
  "Joint and minor accounts may be available under applicable account rules. Visit a branch to confirm permitted operating instructions and guardian requirements.":
    "लागू खाते नियमांनुसार संयुक्त व अल्पवयीन खाती उपलब्ध असू शकतात. व्यवहार सूचना व पालकांच्या अटींसाठी शाखेत खात्री करा.",
  "Premature closure is subject to the deposit terms and may change the interest payable. Request a current closure calculation from your branch.":
    "मुदतपूर्व बंद करण्यावर ठेव अटी लागू होतात आणि देय व्याज बदलू शकते. शाखेकडून सध्याची गणना मागवा.",
  "Rates depend on product, deposit term and applicable customer category. The branch will provide the current approved rate sheet before booking.":
    "दर उत्पादन, ठेव मुदत व ग्राहक वर्गावर अवलंबून असतात. ठेव करण्यापूर्वी शाखा मंजूर दरपत्रक देईल.",
  "No. This page uses illustrative mock data for frontend development. Please confirm approved rates and charges directly with the society.":
    "नाही. या पृष्ठावरील माहिती नमुना आहे. मंजूर दर व शुल्क संस्थेकडून तपासा.",
  "Support for planned personal and family expenses.":
    "वैयक्तिक व कौटुंबिक नियोजित खर्चासाठी सहाय्य.",
  "A secured loan against eligible gold ornaments.":
    "पात्र सोन्याच्या दागिन्यांवर तारण कर्ज.",
  "Financing support for a new or used vehicle.":
    "नवीन किंवा वापरलेल्या वाहनासाठी आर्थिक सहाय्य.",
  "Finance for home purchase, construction or improvement.":
    "घर खरेदी, बांधकाम किंवा सुधारणेसाठी वित्त सहाय्य.",
  "Working capital and growth support for local businesses.":
    "स्थानिक व्यवसायांसाठी खेळते भांडवल व विकास सहाय्य.",
  "Credit facilities for eligible society members.":
    "पात्र संस्थासभासदांसाठी कर्ज सुविधा.",
  "For eligible members with a regular repayment capacity. The final amount, security and repayment schedule are assessed by the society.":
    "नियमित परतफेड क्षमता असलेल्या पात्र सभासदांसाठी. अंतिम रक्कम, तारण व परतफेड वेळापत्रक संस्थेच्या मूल्यांकनानुसार ठरेल.",
  "Gold ornaments are evaluated at the branch. The amount depends on purity, weight, valuation limits and society policy.":
    "शाखेत सोन्याच्या दागिन्यांचे मूल्यांकन केले जाते. रक्कम शुद्धता, वजन, मूल्यांकन मर्यादा व संस्थेच्या धोरणावर ठरते.",
  "Available for eligible members purchasing a vehicle, with margin and hypothecation requirements determined during application.":
    "वाहन खरेदी करणाऱ्या पात्र सभासदांसाठी; मार्जिन व हायपोथिकेशनच्या अटी अर्जावेळी ठरतील.",
  "Property documents and legal valuation are required. Approval depends on income, repayment capacity and clear title.":
    "मालमत्तेची कागदपत्रे व कायदेशीर मूल्यांकन आवश्यक. मंजुरी उत्पन्न, परतफेड क्षमता व स्पष्ट मालकी हक्कावर अवलंबून.",
  "Business vintage, cash flows and supporting financial records are reviewed. Collateral or a guarantor may be required.":
    "व्यवसायाचा कालावधी, रोकड प्रवाह व आर्थिक नोंदी तपासल्या जातात. तारण किंवा जामीनदार आवश्यक असू शकतो.",
  "Membership standing, share contribution, repayment history and guarantor requirements are considered.":
    "सभासदत्व स्थिती, भागभांडवल, परतफेड इतिहास व जामीनदाराच्या अटी विचारात घेतल्या जातात.",
  "Applicant is an eligible member or meets the membership requirements of the society.":
    "अर्जदार पात्र सभासद असावा किंवा संस्थेच्या सभासदत्वाच्या अटी पूर्ण कराव्यात.",
  "Valid identity, address and PAN details are available for all applicants and guarantors.":
    "सर्व अर्जदार व जामीनदारांची वैध ओळख, पत्ता व PAN तपशील उपलब्ध असावेत.",
  "Applicant demonstrates a regular, verifiable source of income and repayment capacity.":
    "अर्जदाराकडे नियमित, पडताळता येण्याजोगे उत्पन्न व परतफेड क्षमता असावी.",
  "Existing loan obligations and repayment history meet the society’s assessment criteria.":
    "सध्याची कर्ज देणी व परतफेड इतिहास संस्थेच्या मूल्यांकन निकषांनुसार असावा.",
  "Required margin, guarantor and collateral conditions can be met for the selected product.":
    "निवडलेल्या कर्जासाठी आवश्यक मार्जिन, जामीनदार व तारणाच्या अटी पूर्ण करता याव्यात.",
  "Recent salary slips or income evidence":
    "अलीकडील वेतन पावत्या किंवा उत्पन्नाचा पुरावा",
  "Bank statements for the requested period": "मागितलेल्या कालावधीचे बँक विवरण",
  "IT returns or financial statements, if applicable":
    "लागू असल्यास आयकर विवरण किंवा आर्थिक विवरण",
  "Existing loan and repayment details": "सध्याच्या कर्ज व परतफेडीचा तपशील",
  "Property title and supporting papers for property loans":
    "मालमत्ता कर्जासाठी मालकी हक्क व पूरक कागदपत्रे",
  "Vehicle quotation / registration details for vehicle loans":
    "वाहन कर्जासाठी वाहन कोटेशन / नोंदणी तपशील",
  "Gold ornaments for branch valuation on gold loans":
    "सोनेतारण कर्जासाठी शाखेतील मूल्यांकनाकरिता सोन्याचे दागिने",
  "Business records, quotations or guarantor documents, as requested":
    "मागणीनुसार व्यवसाय नोंदी, कोटेशन किंवा जामीनदाराची कागदपत्रे.",
  "Who can apply for a loan?": "कर्जासाठी कोण अर्ज करू शकतो?",
  "Members in good standing may apply, subject to product eligibility, repayment capacity, documentation and the society’s current lending policy.":
    "उत्पादन पात्रता, परतफेड क्षमता, कागदपत्रे व संस्थेच्या कर्ज धोरणानुसार पात्र सभासद अर्ज करू शकतात.",
  "How much can I borrow?": "मला किती कर्ज मिळू शकते?",
  "The eligible amount depends on the loan product, income, existing obligations, collateral valuation and applicable society limits. The branch confirms the amount after reviewing your application.":
    "पात्र रक्कम कर्ज उत्पादन, उत्पन्न, सध्याची देणी, तारण मूल्यांकन व संस्थेच्या मर्यादांवर ठरते. अर्ज तपासल्यानंतर शाखा रक्कम कळवेल.",
  "How long does approval take?": "मंजुरीस किती वेळ लागतो?",
  "Timing varies by product and by how quickly complete documents, verification, valuation and any legal review are available.":
    "उत्पादन, संपूर्ण कागदपत्रे, पडताळणी, मूल्यांकन व कायदेशीर तपासणीच्या वेळेनुसार कालावधी बदलतो.",
  "Can I repay a loan early?": "मी कर्जाची मुदतपूर्व परतफेड करू शकतो का?",
  "Prepayment may be available under the product terms. Ask the branch for a written payoff amount and any applicable charges before making an early repayment.":
    "उत्पादनाच्या अटींनुसार मुदतपूर्व परतफेड शक्य असू शकते. परतफेडीपूर्वी लेखी बाकी रक्कम व लागू शुल्क शाखेकडून घ्या.",
  "Are these rates and charges final?": "हे दर व शुल्क अंतिम आहेत का?",
  "No. Figures shown here are illustrative mock data for the frontend. Contact the society for current approved rates, charges and eligibility terms.":
    "नाही. ही आकडेवारी नमुना आहे. सध्याचे मंजूर दर, शुल्क व पात्रता अटी संस्थेकडून तपासा.",
  "Andheri Branch": "अंधेरी शाखा",
  "Borivali Branch": "बोरिवली शाखा",
  "Dahisar Branch": "दहिसर शाखा",
  "Malad Branch": "मालाड शाखा",
  "Kandivali Branch": "कांदिवली शाखा",
  "Thane Branch": "ठाणे शाखा",
  "Bhiwandi Branch": "भिवंडी शाखा",
  "Vasai Branch": "वसई शाखा",
  "Navi Mumbai Branch": "नवी मुंबई शाखा",
  "Western Suburbs": "पश्चिम उपनगरे",
  "Thane & Central": "ठाणे व मध्य विभाग",
  "Extended Mumbai": "विस्तारित मुंबई",
  "Monday–Saturday · 10:00 AM–5:00 PM": "सोमवार–शनिवार · सकाळी १० ते सायं. ५",
  "Mon–Sat · 10:00 AM–5:00 PM": "सोम–शनि · सकाळी १० ते सायं. ५",
  "IFSC placeholder": "IFSC नमुना",
  "No branches match that search.": "या शोधाशी जुळणारी शाखा नाही.",
  "Try another branch name or area.":
    "दुसरे शाखेचे नाव किंवा परिसर वापरून पहा.",
  MUMBAI: "मुंबई",
  THANE: "ठाणे",
  "Western suburbs": "पश्चिम उपनगरे",
  Central: "मध्य विभाग",
  "SELECTED BRANCH": "निवडलेली शाखा",
  "Choose a branch": "शाखा निवडा",
  "Select a pin or branch card to view its location.":
    "स्थान पाहण्यासाठी पिन किंवा शाखा निवडा.",
  "Illustrative locator preview, not a live map. Choose “Get directions” to open Google Maps.":
    "हा नकाशा नमुना आहे. Google Maps उघडण्यासाठी दिशा पहा निवडा.",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed deposit options":
    "सध्याच्या मुदत ठेव पर्यायांसाठी चौकशी करा",
  "Speak to a branch representative for current deposit terms, rates and payout choices.":
    "ठेव अटी, दर व परतावा पर्यायांसाठी शाखा प्रतिनिधीशी बोला.",
  "Member service desk": "सभासद सेवा कक्ष",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Branch working hours": "शाखेचे कामकाजाचे तास",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "Account Opening Form": "खाते उघडण्याचा अर्ज",
  "KYC Document Checklist": "KYC कागदपत्रांची यादी",
  "Term Deposit Information Circular": "मुदत ठेवीचे माहिती परिपत्रक",
  "Customer Service Policy": "ग्राहक सेवा धोरण",
  "Privacy & Data Use Notice": "गोपनीयता व माहिती वापर सूचना",
  "Loan Enquiry Form": "कर्ज चौकशी अर्ज",
  "Sample account opening form listing the information normally requested during onboarding.":
    "खाते सुरू करताना सामान्यतः मागितली जाणारी माहिती असलेला नमुना अर्ज.",
  "A mock checklist of common identity, address and tax documents.":
    "ओळख, पत्ता व कर कागदपत्रांची नमुना यादी.",
  "Placeholder circular for deposit terms. Confirm current product terms with a branch.":
    "ठेव अटींसाठी नमुना परिपत्रक. सध्याच्या अटी शाखेत तपासा.",
  "Placeholder policy document for service standards and customer support.":
    "सेवा मानके व ग्राहक सहाय्यासाठी नमुना धोरण.",
  "Placeholder privacy notice. Replace with the society’s approved current policy.":
    "नमुना गोपनीयता सूचना. संस्थेचे मंजूर अद्ययावत धोरण वापरा.",
  "Mock loan enquiry form for frontend preview only.":
    "केवळ नमुन्यासाठी कर्ज चौकशी अर्ज.",
  "Branch Assistant": "शाखा सहाय्यक",
  "Accounts Officer": "लेखा अधिकारी",
  "Mumbai · Multiple branches": "मुंबई · विविध शाखा",
  "Administrative Head Office · Mumbai": "प्रशासकीय मुख्य कार्यालय · मुंबई",
  "Graduate; commerce background preferred": "पदवीधर; वाणिज्य शाखेस प्राधान्य",
  "B.Com; accounting qualification preferred":
    "बी.कॉम.; लेखा पात्रतेस प्राधान्य",
  "0–2 years": "०–२ वर्षे",
  "2+ years": "२+ वर्षे",
  "Support daily branch operations, member enquiries, account servicing and document processing. Strong communication skills and attention to detail are preferred.":
    "दैनंदिन शाखा कामकाज, सभासद चौकशी, खाते सेवा व कागदपत्र प्रक्रियेस सहाय्य. संवादकौशल्य व बारकाव्यांकडे लक्ष देण्यास प्राधान्य.",
  "Assist with accounting records, reconciliations, reporting and internal coordination. Familiarity with cooperative finance is an advantage.":
    "लेखा नोंदी, ताळमेळ, अहवाल व अंतर्गत समन्वयात सहाय्य. सहकारी वित्ताचा अनुभव फायदेशीर.",
  "Current openings are sample listings for preview.":
    "सध्याच्या जागा नमुना यादी आहेत.",
  "Please confirm live vacancies and application dates with the society before applying.":
    "अर्ज करण्यापूर्वी सध्याची रिक्त पदे व अर्ज तारखा संस्थेकडून तपासा.",
  "How do I open a savings account?": "बचत खाते कसे उघडावे?",
  "Visit a branch with your completed account opening form and current KYC documents. The team can confirm account options, operating instructions and any minimum balance terms.":
    "पूर्ण खाते अर्ज व अद्ययावत KYC कागदपत्रांसह शाखेत भेट द्या. खाते पर्याय, व्यवहार सूचना व किमान शिल्लक अटी पथकाकडून समजून घ्या.",
  "How can I update my contact details?": "संपर्क तपशील कसे अद्ययावत करावेत?",
  "Request an update at your servicing branch and bring the identity documents required to verify your account.":
    "सेवा शाखेत बदलाची विनंती करा आणि खाते पडताळणीसाठी आवश्यक ओळखपत्रे आणा.",
  "How do I request a statement or passbook update?":
    "खाते विवरण किंवा पासबुक अद्ययावत कसे मागवावे?",
  "Contact or visit your branch with your account details. Service availability and any applicable charges depend on the account schedule.":
    "खात्याच्या तपशीलांसह शाखेशी संपर्क साधा किंवा भेट द्या. सेवा उपलब्धता व शुल्क खाते नियमांनुसार असतील.",
  "Where can I check current deposit rates?": "सध्याचे ठेव दर कुठे तपासावेत?",
  "Ask your nearest branch for the current approved rate sheet. Rates can depend on the deposit term and customer category.":
    "सध्याचे मंजूर दरपत्रक जवळच्या शाखेत मागा. दर ठेव मुदत व ग्राहक वर्गानुसार बदलू शकतात.",
  "Can a fixed deposit be closed before maturity?":
    "मुदतपूर्व ठेव बंद करता येते का?",
  "Premature closure is subject to product terms and may change the interest payable. Ask the branch for a closure calculation before proceeding.":
    "मुदतपूर्व बंद करण्यास उत्पादनाच्या अटी लागू असून व्याज बदलू शकते. पुढे जाण्यापूर्वी शाखेतून गणना घ्या.",
  "Can I add a nominee to my deposit?":
    "ठेवीस नामनिर्देशित व्यक्ती जोडता येते का?",
  "Nomination may be available for eligible deposit accounts. Request the applicable nomination form at your servicing branch.":
    "पात्र ठेव खात्यांसाठी नामनिर्देशन उपलब्ध असू शकते. शाखेत संबंधित अर्ज मागा.",
  "How do I apply for a loan?": "कर्जासाठी अर्ज कसा करावा?",
  "Start by discussing the relevant loan product with a branch representative. They can explain current eligibility, documents, rates and charges.":
    "शाखा प्रतिनिधीशी योग्य कर्ज उत्पादनाबद्दल चर्चा करा. ते पात्रता, कागदपत्रे, दर व शुल्क समजावतील.",
  "What documents are needed for a loan application?":
    "कर्ज अर्जासाठी कोणती कागदपत्रे लागतात?",
  "Common requirements include KYC, income and repayment information. Secured loans may need collateral or property papers; exact requirements vary by product.":
    "सामान्यतः KYC, उत्पन्न व परतफेड माहिती लागते. तारण कर्जासाठी तारण किंवा मालमत्ता कागदपत्रे लागू शकतात.",
  "What should I do if I notice an unfamiliar transaction?":
    "अनोळखी व्यवहार दिसल्यास काय करावे?",
  "Contact your branch or the society using a trusted contact number as soon as possible. Do not share your PIN, password or one-time passcode.":
    "विश्वासार्ह संपर्क क्रमांकावरून त्वरित शाखेशी संपर्क साधा. PIN, पासवर्ड किंवा OTP कोणालाही सांगू नका.",
  "Information may be collected when you contact the society or request a service.":
    "आपण संस्थेशी संपर्क साधता किंवा सेवा मागता तेव्हा माहिती गोळा केली जाऊ शकते.",
  "Personal information should be used only for the stated service, legal, security and operational purposes.":
    "वैयक्तिक माहिती घोषित सेवा, कायदेशीर, सुरक्षा व कार्यकारी कारणांसाठीच वापरावी.",
  "Access to member information should be limited to authorised people and handled with appropriate safeguards.":
    "सभासद माहितीचा प्रवेश अधिकृत व्यक्तींपुरताच मर्यादित व योग्य सुरक्षेसह असावा.",
  "You may contact the society to ask how information is used or to request an update, subject to verification and applicable requirements.":
    "माहितीचा वापर कसा होतो हे विचारण्यासाठी किंवा दुरुस्ती मागण्यासाठी पडताळणी व लागू अटींसह संस्थेशी संपर्क साधू शकता.",
  "Website information is provided for general guidance and may be updated.":
    "संकेतस्थळावरील माहिती सामान्य मार्गदर्शनासाठी असून अद्ययावत केली जाऊ शकते.",
  "Product eligibility, rates, charges and services are governed by current official schedules and signed documents.":
    "उत्पादन पात्रता, दर, शुल्क व सेवा सध्याच्या अधिकृत सूची व स्वाक्षरी केलेल्या कागदपत्रांनुसार असतील.",
  "Do not use the website to submit sensitive credentials or confidential account information.":
    "संवेदनशील गुप्त तपशील किंवा गोपनीय खाते माहिती पाठवण्यासाठी संकेतस्थळ वापरू नका.",
  "Third-party links are provided for convenience; their content and services are controlled by those providers.":
    "सोयीसाठी तृतीय-पक्ष दुवे दिले आहेत; त्यांची सामग्री व सेवा संबंधित प्रदात्यांच्या नियंत्रणात असतात.",
  "Use the keyboard to move between links, fields and interactive controls.":
    "दुवे, फॉर्म व परस्परसंवादी नियंत्रणांदरम्यान जाण्यासाठी कीबोर्ड वापरा.",
  "Labels and instructions are provided for form fields and navigation.":
    "फॉर्म व नेव्हिगेशनसाठी लेबले व सूचना दिल्या आहेत.",
  "If you need information in another format or need assistance using the site, contact a branch.":
    "माहिती दुसऱ्या स्वरूपात हवी असल्यास किंवा संकेतस्थळ वापरण्यास मदत हवी असल्यास शाखेशी संपर्क साधा.",
  "Accessibility feedback can be shared through the customer service page.":
    "प्रवेशयोग्यतेबद्दल ग्राहक सेवा पृष्ठावर अभिप्राय देता येतो.",
  "Never share your PIN, password, card security code or one-time passcode with anyone.":
    "आपला PIN, पासवर्ड, कार्ड सुरक्षा कोड किंवा OTP कोणाशीही शेअर करू नका.",
  "Do not follow payment or account links from unexpected messages; contact your branch using a known number.":
    "अनपेक्षित संदेशातील पैसे किंवा खात्याच्या दुव्यांवर क्लिक करू नका; परिचित क्रमांकावर शाखेशी बोला.",
  "Review account activity and promptly report transactions you do not recognise.":
    "खात्यातील व्यवहार तपासा आणि अनोळखी व्यवहारांची त्वरित माहिती द्या.",
  "The society will not ask you to disclose secret credentials to process a refund or verify a payment.":
    "परतावा प्रक्रिया किंवा पैसे पडताळणीसाठी संस्था गुप्त तपशील विचारणार नाही.",
  "Rates, fees, branch details, reports, contacts and notices shown in this preview may be fictional or outdated.":
    "या नमुन्यातील दर, शुल्क, शाखा, अहवाल, संपर्क व सूचना काल्पनिक किंवा जुन्या असू शकतात.",
  "No account opening, payment, loan application or other transaction is submitted by this demo.":
    "या नमुन्यातून खाते उघडणे, पेमेंट, कर्ज अर्ज किंवा अन्य व्यवहार सादर होत नाही.",
  "Always confirm current product details and official documents directly with the society.":
    "सध्याचे उत्पादन तपशील व अधिकृत कागदपत्रे संस्थेकडून थेट तपासा.",
  "Nothing on this page is financial, tax or legal advice.":
    "या पृष्ठावरील कोणतीही माहिती आर्थिक, कर किंवा कायदेशीर सल्ला नाही.",
  "Switch language to English": "भाषा इंग्रजी करा",
  "Digital / General": "डिजिटल / सामान्य",
  "IFSC placeholder": "IFSC नमुना",
  "The society today": "आजची संस्था",
  "What guides us": "आमचे मार्गदर्शक तत्त्व",
  "Day-to-day leadership": "दैनंदिन नेतृत्व",
  "Our journey so far": "आजवरचा प्रवास",
  "Our branch network": "आमचे शाखा जाळे",
  "Service support": "सेवा सहाय्य",
  "Helpful answers": "उपयुक्त उत्तरे",
  Finance: "वित्त",
  Month: "महिना",
  months: "महिने",
  years: "वर्षे",
  "See all updates": "सर्व अद्यतने पहा",
});

Object.assign(mr, {
  "BAJIRAO PATIL NAGARI SAHAKARI PAT-SANSTHA":
    "बाजीराव पाटील नागरी सहकारी पतसंस्था मर्यादित",
  "Bajirao Patil Nagari Sahakari": "बाजीराव पाटील नागरी सहकारी",
  "Bajirao Patil Society": "बाजीराव पाटील संस्था",
  "Pat-Sanstha Maryadit": "पतसंस्था मर्यादित",
  "₹5 crore": "₹५ कोटी",
  "Branch information": "शाखेची माहिती",
});

Object.assign(mr, {
  "Your trusted partner for": "आर्थिक प्रगतीसाठी आपला विश्वासू सहकारी",
  "a conversation.": "संवादातून होते.",
  Accounts: "खाती",
  "Admin Office": "प्रशासकीय कार्यालय",
  "Documents checklist": "कागदपत्रांची यादी",
  "Eligibility & rates": "पात्रता व व्याजदर",
  "Explore accounts": "खाते पर्याय पहा",
  "Explore loan products": "कर्ज उत्पादने पहा",
  "Explore our documents & policies.": "कागदपत्रे व धोरणे पहा.",
  "FEES & OTHER COSTS": "शुल्क व इतर खर्च",
  "Finance with a human touch": "जिव्हाळ्याची आर्थिक सेवा",
  "Financial & Legal": "आर्थिक व कायदेशीर",
  "Financial & legal": "आर्थिक व कायदेशीर",
  "Interest rate": "व्याजदर",
  "Loan tenure": "कर्ज मुदत",
  "Local support": "स्थानिक सहाय्य",
  "Member focused": "सभासदकेंद्रित",
  "Member information": "सभासद माहिती",
  "Our history": "आमचा इतिहास",
  "Serving our community": "समाजाची सेवा",
  "Term & special deposits": "मुदत व विशेष ठेवी",
  "Transparency & trust": "पारदर्शकता व विश्वास",
  "Your local financial partner": "आपला स्थानिक आर्थिक सहकारी",
  "opportunities.": "संधी.",
  "product types": "उत्पादन प्रकार",
  with: "सह",
  TODAY: "आज",
  "EST. 2003": "स्थापना २००३",
  "% p.a.": "% वार्षिक",
  "Eligibility & rates": "पात्रता व व्याजदर",
  "Annual Report 2022–23": "वार्षिक अहवाल २०२२–२३",
  "Annual Report 2023–24": "वार्षिक अहवाल २०२३–२४",
  "Annual Report 2024–25": "वार्षिक अहवाल २०२४–२५",
  "181 days–1 year": "१८१ दिवस–१ वर्ष",
  "1–2 years": "१–२ वर्षे",
  "46–90 days": "४६–९० दिवस",
  "91–180 days": "९१–१८० दिवस",
  "Account service / non-maintenance charges":
    "खाते सेवा / किमान शिल्लक न ठेवल्याचे शुल्क",
  "Applicable instruments and state duties": "लागू दस्तऐवज व राज्य शुल्क",
  "Application / processing fee": "अर्ज / प्रक्रिया शुल्क",
  "Are the rates and charges shown here current?":
    "येथे दाखवलेले दर व शुल्क सध्याचे आहेत का?",
  "As per approved product schedule": "मंजूर उत्पादन शुल्कसूचीनुसार",
  "As per approved schedule": "मंजूर शुल्कसूचीनुसार",
  "As per loan agreement": "कर्ज करारानुसार",
  "As per prevailing tax rules": "प्रचलित कर नियमांनुसार",
  "As per product terms": "उत्पादनाच्या अटींनुसार",
  "As per service schedule": "सेवा शुल्कसूचीनुसार",
  "Ask the branch for the current payoff amount and any applicable prepayment terms before making an early repayment.":
    "मुदतपूर्व परतफेडीआधी सध्याची बाकी रक्कम व लागू अटी शाखेकडून घ्या.",
  "At actuals": "प्रत्यक्ष खर्चानुसार",
  "Calculated on overdue amounts where applicable":
    "लागू असल्यास थकबाकीवर गणना",
  "Can I close a fixed deposit before maturity?":
    "मुदतपूर्व ठेव बंद करता येते का?",
  "Can I open a joint or minor account?":
    "संयुक्त किंवा अल्पवयीन खाते उघडता येते का?",
  "Can I repay my loan early?": "कर्जाची मुदतपूर्व परतफेड करता येते का?",
  "Confirm applicable minimum balance rules at account opening":
    "खाते उघडताना लागू किमान शिल्लक अटी तपासा",
  "Confirm applicable terms before repayment": "परतफेडीपूर्वी लागू अटी तपासा",
  "Deposit schemes": "ठेव योजना",
  "Documentation / stamp duty": "कागदपत्र / मुद्रांक शुल्क",
  "Duplicate passbook / statement": "दुबार पासबुक / विवरण",
  "For secured property or other collateral": "मालमत्ता किंवा इतर तारणासाठी",
  "Foreclosure / prepayment": "कर्जबंद / मुदतपूर्व परतफेड",
  "How are the interest rates determined?": "व्याजदर कसे ठरवले जातात?",
  "Late payment / overdue charges": "विलंबित देयक / थकबाकी शुल्क",
  "May affect the interest payable": "देय व्याजावर परिणाम होऊ शकतो",
  "PAN and applicable tax declarations may be required":
    "PAN व लागू कर घोषणा आवश्यक असू शकतात",
  "Per annum, based on member eligibility": "वार्षिक, सभासद पात्रतेनुसार",
  "Premature term deposit closure": "मुदतपूर्व मुदत ठेव बंद करणे",
  "Recruitment notice": "भरती सूचना",
  "Request through your servicing branch": "आपल्या सेवा शाखेतून विनंती करा",
  "Savings account": "बचत खाते",
  "Service information": "सेवा माहिती",
  "TDS on interest": "व्याजावरील TDS",
  "Up to 1.00% of sanctioned amount": "मंजूर रकमेच्या १% पर्यंत",
  "Valuation / legal opinion": "मूल्यांकन / कायदेशीर मत",
  "Who can open a deposit account?": "ठेव खाते कोण उघडू शकते?",
  "Andheri East Mumbai": "अंधेरी पूर्व, मुंबई",
  "Borivali West Mumbai": "बोरिवली पश्चिम, मुंबई",
  "Dahisar East Mumbai": "दहिसर पूर्व, मुंबई",
  "Kandivali East Mumbai": "कांदिवली पूर्व, मुंबई",
  "Malad West Mumbai": "मालाड पश्चिम, मुंबई",
  "Market Road Bhiwandi": "मार्केट रोड, भिवंडी",
  "Naupada Thane West": "नौपाडा, ठाणे पश्चिम",
  "Sector 8 Vashi Navi Mumbai": "सेक्टर ८, वाशी, नवी मुंबई",
  "Vasai West Maharashtra": "वसई पश्चिम, महाराष्ट्र",
  "Ground Floor, Sai Residency, Borivali West, Mumbai, Maharashtra 4000XX":
    "तळमजला, साई रेसिडेन्सी, बोरिवली पश्चिम, मुंबई, महाराष्ट्र ४०००XX",
  "Shop 1, Sector 8 Market, Vashi, Navi Mumbai, Maharashtra 4007XX":
    "दुकान १, सेक्टर ८ मार्केट, वाशी, नवी मुंबई, महाराष्ट्र ४००७XX",
  "Shop 2, Shree Plaza, Andheri East, Mumbai, Maharashtra 4000XX":
    "दुकान २, श्री प्लाझा, अंधेरी पूर्व, मुंबई, महाराष्ट्र ४०००XX",
  "Shop 3, Ganesh Tower, Naupada, Thane West, Maharashtra 4006XX":
    "दुकान ३, गणेश टॉवर, नौपाडा, ठाणे पश्चिम, महाराष्ट्र ४००६XX",
  "Shop 5, Shanti Complex, Dahisar East, Mumbai, Maharashtra 4000XX":
    "दुकान ५, शांती कॉम्प्लेक्स, दहिसर पूर्व, मुंबई, महाराष्ट्र ४०००XX",
  "Shop 6, Station View, Vasai West, Maharashtra 4012XX":
    "दुकान ६, स्टेशन व्ह्यू, वसई पश्चिम, महाराष्ट्र ४०१२XX",
  "Shop 7, Aashirwad Arcade, Kandivali East, Mumbai, Maharashtra 4000XX":
    "दुकान ७, आशीर्वाद आर्केड, कांदिवली पूर्व, मुंबई, महाराष्ट्र ४०००XX",
  "Shop No. 4, Bajirao Patil Nagar, S.V. Road, Mumbai, Maharashtra 4000XX":
    "दुकान क्र. ४, बाजीराव पाटील नगर, एस.व्ही. रोड, मुंबई, महाराष्ट्र ४०००XX",
  "Unit 1, Patil Market, Malad West, Mumbai, Maharashtra 4000XX":
    "युनिट १, पाटील मार्केट, मालाड पश्चिम, मुंबई, महाराष्ट्र ४०००XX",
  "Unit 2, Market Road, Bhiwandi, Maharashtra 4213XX":
    "युनिट २, मार्केट रोड, भिवंडी, महाराष्ट्र ४२१३XX",
  "PDF · 1.9 MB": "PDF · १.९ MB",
  "PDF · 174 KB": "PDF · १७४ KB",
  "PDF · 186 KB": "PDF · १८६ KB",
  "PDF · 2.1 MB": "PDF · २.१ MB",
  "PDF · 2.4 MB": "PDF · २.४ MB",
  "PDF · 201 KB": "PDF · २०१ KB",
  "PDF · 305 KB": "PDF · ३०५ KB",
  "August 15": "१५ ऑगस्ट",
  "January 26": "२६ जानेवारी",
  "May 1": "१ मे",
  "October 2": "२ ऑक्टोबर",
  Employment: "नोकरीचा प्रकार",
  Other: "इतर",
});

Object.assign(mr, {
  "Suitable for members and eligible customers":
    "सभासद व पात्र ग्राहकांसाठी योग्य",
  "Designed for eligible business customers": "पात्र व्यावसायिक ग्राहकांसाठी",
  "Supports frequent account transactions":
    "वारंवार खाते व्यवहारांसाठी उपयुक्त",
  "Local branch support for account servicing":
    "खाते सेवेसाठी स्थानिक शाखेचे सहाय्य",
  "Convenient access to your savings": "आपल्या बचतीपर्यंत सोयीस्कर प्रवेश",
  "Passbook and account servicing through branches":
    "शाखांमधून पासबुक व खाते सेवा",
  "Current Account": "चालू खाते",
  "Savings Account": "बचत खाते",
  "Minimum balance": "किमान शिल्लक",
  "As per account variant": "खात्याच्या प्रकारानुसार",
  "Recent salary slips or income evidence":
    "अलीकडील वेतन पावत्या किंवा उत्पन्नाचा पुरावा",
  "Bank statements for the requested period": "मागितलेल्या कालावधीचे बँक विवरण",
  "IT returns or financial statements, if applicable":
    "लागू असल्यास आयकर विवरण किंवा आर्थिक विवरण",
  "Existing loan and repayment details": "सध्याच्या कर्ज व परतफेडीचा तपशील",
  "Property title and supporting papers for property loans":
    "मालमत्ता कर्जासाठी मालकी हक्क व पूरक कागदपत्रे",
  "Vehicle quotation / registration details for vehicle loans":
    "वाहन कर्जासाठी वाहन कोटेशन / नोंदणी तपशील",
  "Gold ornaments for branch valuation on gold loans":
    "सोनेतारण कर्जासाठी शाखेतील मूल्यांकनाकरिता सोन्याचे दागिने",
  "Business records, quotations or guarantor documents, as requested":
    "मागणीनुसार व्यवसाय नोंदी, कोटेशन किंवा जामीनदाराची कागदपत्रे",
  "PAN card": "PAN कार्ड",
  "Aadhaar or other accepted photo identity":
    "आधार किंवा अन्य मान्य छायाचित्र ओळखपत्र",
  "Address proof and recent photographs": "पत्ता पुरावा व अलीकडील छायाचित्रे",
  "Membership or share details, where applicable":
    "लागू असल्यास सभासदत्व किंवा भाग तपशील",
  "Indicative 12% p.a.": "सूचक १२% वार्षिक",
  "Indicative 10% p.a.": "सूचक १०% वार्षिक",
  "Indicative 11% p.a.": "सूचक ११% वार्षिक",
  "Indicative 10.5% p.a.": "सूचक १०.५% वार्षिक",
  "Indicative 12.5% p.a.": "सूचक १२.५% वार्षिक",
  "Indicative 11.5% p.a.": "सूचक ११.५% वार्षिक",
  "Subject to eligibility": "पात्रतेच्या अधीन",
  "Flexible repayment": "लवचिक परतफेड",
  "Based on assessed value": "मूल्यांकनानुसार",
  "Short or medium term": "अल्प किंवा मध्यम मुदत",
  "Based on vehicle & eligibility": "वाहन व पात्रतेनुसार",
  "As per repayment plan": "परतफेड योजनेनुसार",
  "Based on property & eligibility": "मालमत्ता व पात्रतेनुसार",
  "Longer term options": "दीर्घ मुदतीचे पर्याय",
  "Based on business assessment": "व्यवसाय मूल्यांकनानुसार",
  "Structured installments": "नियोजित हप्ते",
  "As per membership & policy": "सभासदत्व व धोरणानुसार",
  "Director Name 01": "संचालकाचे नाव ०१",
  "Director Name 02": "संचालकाचे नाव ०२",
  "Director Name 03": "संचालकाचे नाव ०३",
  "Director Name 04": "संचालकाचे नाव ०४",
  "Director Name 05": "संचालकाचे नाव ०५",
  "Director Name 06": "संचालकाचे नाव ०६",
  "Management Name 01": "व्यवस्थापकाचे नाव ०१",
  "Management Name 02": "व्यवस्थापकाचे नाव ०२",
  "Management Name 03": "व्यवस्थापकाचे नाव ०३",
  Chairperson: "अध्यक्षा",
  "Vice Chairperson": "उपाध्यक्ष",
  Director: "संचालक",
  "Chief Executive Officer": "मुख्य कार्यकारी अधिकारी",
  "General Manager": "महाव्यवस्थापक",
  "Operations Manager": "कामकाज व्यवस्थापक",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed and recurring deposit options.":
    "सध्याच्या मुदत व आवर्ती ठेव पर्यायांसाठी चौकशी करा.",
  "Speak to a branch representative for current deposit terms, rates and payout choices.":
    "ठेव अटी, दर व परतावा पर्यायांसाठी शाखा प्रतिनिधीशी बोला.",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Ask us about current fixed deposit options":
    "सध्याच्या मुदत ठेव पर्यायांसाठी चौकशी करा",
  "Member service desk": "सभासद सेवा कक्ष",
  "Branch working hours": "शाखेचे कामकाजाचे तास",
  "Current openings are sample listings for preview.":
    "सध्याच्या जागा नमुना यादी आहेत.",
  "Please confirm live vacancies and application dates with the society before applying.":
    "अर्ज करण्यापूर्वी सध्याची रिक्त पदे व अर्ज तारखा संस्थेकडून तपासा.",
  "Submit your application through the official society channel.":
    "अधिकृत संस्थात्मक माध्यमातून अर्ज सादर करा.",
  "This mock website does not transmit applications or collect candidate information.":
    "हा नमुना अर्ज पाठवत नाही किंवा उमेदवाराची माहिती घेत नाही.",
  "Shortlisting and interviews depend on the published notice.":
    "छाननी व मुलाखती प्रसिद्ध सूचनेनुसार होतील.",
  "The society will share verified requirements and timelines for each position.":
    "प्रत्येक पदाच्या पडताळलेल्या अटी व वेळापत्रक संस्था कळवेल.",
  "The society respects the privacy of its members and visitors.":
    "संस्था सभासद व संकेतस्थळ वापरकर्त्यांच्या गोपनीयतेचा आदर करते.",
  "This sample policy describes the principles a published policy should explain; it is not a substitute for the society’s approved policy.":
    "प्रसिद्ध धोरणात असावीत अशी तत्त्वे या नमुन्यात आहेत; हे संस्थेच्या मंजूर धोरणाचा पर्याय नाही.",
  "This sample terms describe general use of this informational website. The society’s approved legal terms should replace this draft before publication.":
    "या नमुना अटी माहितीपर संकेतस्थळाच्या सामान्य वापरासाठी आहेत. प्रसिद्धीपूर्वी संस्थेच्या मंजूर कायदेशीर अटी द्याव्यात.",
  "We aim to make information on this website understandable and usable for as many people as possible.":
    "संकेतस्थळावरील माहिती शक्य तितक्या लोकांना समजण्यास व वापरण्यास सुलभ करण्याचा आमचा प्रयत्न आहे.",
  "Protect your accounts by using trusted contact channels and keeping security credentials private.":
    "विश्वासार्ह संपर्क माध्यमे वापरून आणि सुरक्षा तपशील गोपनीय ठेवून खाते सुरक्षित ठेवा.",
  "This website is a frontend demonstration populated with mock information and is not an official source for current financial or regulatory terms.":
    "हे नमुना संकेतस्थळ असून त्यातील माहिती काल्पनिक आहे; सध्याच्या आर्थिक किंवा नियामक अटींसाठी हा अधिकृत स्रोत नाही.",
});

Object.assign(mr, {
  "Important: Please contact your nearest branch for current deposit rates and scheme terms.":
    "महत्त्वाचे: सध्याचे ठेव दर व योजनेच्या अटींसाठी जवळच्या शाखेशी संपर्क साधा.",
  "Customer care: 9271204673 / 9271204675":
    "ग्राहक सेवा: ९२७१२०४६७३ / ९२७१२०४६७५",
  "A special term deposit designed to help your savings grow.":
    "आपली बचत वाढवण्यासाठी तयार केलेली विशेष मुदत ठेव.",
  "A celebratory savings option for a secure financial future.":
    "सुरक्षित आर्थिक भविष्यासाठी विशेष बचत पर्याय.",
  "Build a steady savings habit with convenient monthly deposits.":
    "सोयीस्कर मासिक ठेवींमधून नियमित बचतीची सवय लावा.",
  "46 to 90 days": "४६ ते ९० दिवस",
  "91 to 180 days": "९१ ते १८० दिवस",
  "181 days to 1 year": "१८१ दिवस ते १ वर्ष",
  "1 to 2 years": "१ ते २ वर्षे",
  "Above 2 years": "२ वर्षांपेक्षा अधिक",
  "Contact branch": "शाखेशी संपर्क साधा",
  "Subject to eligibility": "पात्रतेच्या अधीन",
  "Flexible repayment": "लवचिक परतफेड",
  "Based on assessed value": "मूल्यांकनानुसार",
  "Short or medium term": "अल्प किंवा मध्यम मुदत",
  "Based on vehicle & eligibility": "वाहन व पात्रतेनुसार",
  "As per repayment plan": "परतफेड योजनेनुसार",
  "Based on property & eligibility": "मालमत्ता व पात्रतेनुसार",
  "Longer term options": "दीर्घ मुदतीचे पर्याय",
  "Based on business assessment": "व्यवसाय मूल्यांकनानुसार",
  "Structured installments": "नियोजित हप्ते",
  "As per membership & policy": "सभासदत्व व धोरणानुसार",
  "As approved": "मंजुरीनुसार",
  "Per annum, reducing / as approved":
    "वार्षिक, घटत्या शिल्लकीनुसार / मंजुरीनुसार",
  "Per annum, subject to tenure": "वार्षिक, मुदतीनुसार",
  "Per annum, subject to vehicle type": "वार्षिक, वाहन प्रकारानुसार",
  "Per annum, based on repayment capacity": "वार्षिक, परतफेड क्षमतेनुसार",
  "Per annum, based on assessment": "वार्षिक, मूल्यांकनानुसार",
  "Based on income & eligibility": "उत्पन्न व पात्रतेनुसार",
  "Based on membership & policy": "सभासदत्व व धोरणानुसार",
  Retail: "वैयक्तिक",
  Business: "व्यवसाय",
  Member: "सभासद",
  General: "सर्वसाधारण",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed deposit options":
    "सध्याच्या मुदत ठेव पर्यायांसाठी चौकशी करा",
  "Speak to a branch representative for current deposit terms, rates and payout choices.":
    "ठेव अटी, दर व परतावा पर्यायांसाठी शाखा प्रतिनिधीशी बोला.",
  "Member service desk": "सभासद सेवा कक्ष",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Branch working hours": "शाखेचे कामकाजाचे तास",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Customer information": "ग्राहक माहिती",
  "Branch services": "शाखा सेवा",
  "Customer notice": "ग्राहक सूचना",
  "Deposit update": "ठेव अद्यतन",
  Community: "समाज",
  "Member support": "सभासद सहाय्य",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed deposit options":
    "सध्याच्या मुदत ठेव पर्यायांसाठी चौकशी करा.",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "Branch holiday schedule": "शाखा सुट्टी वेळापत्रक",
  "Holiday dates are illustrative. Check the latest notice from your local branch.":
    "सुट्टीच्या तारखा नमुना आहेत. शाखेची अद्ययावत सूचना तपासा.",
  "Please confirm live vacancies and application dates with the society before applying.":
    "अर्ज करण्यापूर्वी सध्याची रिक्त पदे व अर्ज तारखा संस्थेकडून तपासा.",
  "Submit your application through the official society channel.":
    "अधिकृत संस्थात्मक माध्यमातून अर्ज सादर करा.",
  "Shortlisting and interviews depend on the published notice.":
    "छाननी व मुलाखती प्रसिद्ध सूचनेनुसार होतील.",
  "How can I reach the society?": "संस्थेशी संपर्क कसा साधावा?",
  "Call the administrative office at 9271204673 or 9271204675, or contact your nearest branch.":
    "प्रशासकीय कार्यालयाशी ९२७१२०४६७३ किंवा ९२७१२०४६७५ वर संपर्क साधा किंवा जवळच्या शाखेशी बोला.",
  "Does this website accept payments or applications?":
    "या संकेतस्थळावर पेमेंट किंवा अर्ज करता येतात का?",
  "No. This frontend preview is informational only. Contact the society through its verified channels for account services and official applications.":
    "नाही. हा नमुना केवळ माहितीसाठी आहे. खाते सेवा व अधिकृत अर्जांसाठी पडताळलेल्या माध्यमातून संस्थेशी संपर्क साधा.",
  "Audited statement of assets and liabilities for the reporting year.":
    "अहवाल वर्षातील मालमत्ता व दायित्वांचे लेखापरीक्षित विवरण.",
  "Summary of income and expenditure for the reporting year.":
    "अहवाल वर्षातील उत्पन्न व खर्चाचा सारांश.",
  "Audit, governance and statutory information for members.":
    "सभासदांसाठी लेखापरीक्षण, प्रशासन व वैधानिक माहिती.",
  "Approved rates, applicable charges and service terms.":
    "मंजूर दर, लागू शुल्क व सेवा अटी.",
  "Draft content for frontend preview. Have the society review and approve its official policy text before launch.":
    "नमुना मजकूर. संकेतस्थळ सुरू करण्यापूर्वी संस्थेकडून अधिकृत धोरण तपासून मंजूर करून घ्या.",
  "Your society bulletin": "आपल्या संस्थेच्या बातम्या",
  "Explore our branches": "आमच्या शाखा पहा",
  "Maharashtra Day": "महाराष्ट्र दिन",
  "Independence Day": "स्वातंत्र्यदिन",
  "Republic Day": "प्रजासत्ताक दिन",
  "Gandhi Jayanti": "गांधी जयंती",
  "Check branch notice": "शाखेची सूचना तपासा",
  "As notified": "सूचनेनुसार",
  Today: "आज",
  Mumbai: "मुंबई",
  "Mumbai · Multiple branches": "मुंबई · विविध शाखा",
  "Administrative Head Office · Mumbai": "प्रशासकीय मुख्य कार्यालय · मुंबई",
});

Object.assign(mr, {
  Today: "आज",
  Mumbai: "मुंबई",
  "Fixed Deposit (FD)": "मुदत ठेव (FD)",
  "Recurring Deposit (RD)": "आवर्ती ठेव (RD)",
  "Special Deposit Schemes": "विशेष ठेव योजना",
  "Lump sum saving": "एकरकमी बचत",
  "Save regularly": "नियमित बचत",
  "Featured plans": "विशेष योजना",
  "Scheme-specific terms": "योजनानुसार अटी",
  "Limited period may apply": "मर्यादित कालावधी लागू शकतो",
  "Ask at branch": "शाखेत चौकशी करा",
  "Payout options": "परतावा पर्याय",
  "Renewal available": "नूतनीकरणाची सुविधा",
  "Monthly installments": "मासिक हप्ते",
  "Goal oriented": "ध्येयाधारित",
  "Fixed term": "निश्चित मुदत",
  "Flexible terms": "लवचिक मुदती",
  "Deposit term": "ठेव मुदत",
  "Branch account services": "शाखा खाते सेवा",
  "As per account variant": "खात्याच्या प्रकारानुसार",
  "Visit your nearest branch for account and KYC assistance.":
    "खाते व KYC सहाय्यासाठी जवळच्या शाखेला भेट द्या.",
  "Ask us about current fixed and recurring deposit options.":
    "सध्याच्या मुदत व आवर्ती ठेव पर्यायांसाठी चौकशी करा.",
  "Updates and helpful information from your society.":
    "संस्थेतील अद्यतने व उपयुक्त माहिती.",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Speak to a branch representative for current deposit terms, rates and payout choices.":
    "ठेव अटी, दर व परतावा पर्यायांसाठी शाखा प्रतिनिधीशी बोला.",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "The eligible amount depends on the loan product, income, existing obligations, collateral valuation and applicable society limits. The branch confirms the amount after reviewing your application.":
    "पात्र रक्कम कर्ज उत्पादन, उत्पन्न, सध्याची देणी, तारण मूल्यांकन व संस्थेच्या मर्यादांवर ठरते. अर्ज तपासल्यानंतर शाखा रक्कम कळवेल.",
  "Timing varies by product and by how quickly complete documents, verification, valuation and any legal review are available.":
    "उत्पादन, संपूर्ण कागदपत्रे, पडताळणी, मूल्यांकन व कायदेशीर तपासणीच्या वेळेनुसार कालावधी बदलतो.",
  "Prepayment may be available under the product terms. Ask the branch for a written payoff amount and any applicable charges before making an early repayment.":
    "उत्पादनाच्या अटींनुसार मुदतपूर्व परतफेड शक्य असू शकते. परतफेडीपूर्वी लेखी बाकी रक्कम व लागू शुल्क शाखेकडून घ्या.",
  "A customer information notice": "ग्राहक माहितीसाठी सूचना",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "Branch working hours": "शाखेचे कामकाजाचे तास",
  "Branch services": "शाखा सेवा",
  "Member support": "सभासद सहाय्य",
  "Customer information": "ग्राहक माहिती",
  "Deposit update": "ठेव अद्यतन",
  "Updated for preview": "नमुन्यासाठी अद्ययावत",
  "Sample circular": "नमुना परिपत्रक",
  "Sample policy": "नमुना धोरण",
  "Current schedule": "सध्याची सूची",
  "PDF · 248 KB": "PDF · २४८ KB",
  "PDF · 112 KB": "PDF · ११२ KB",
  "How can I reach the society?": "संस्थेशी संपर्क कसा साधावा?",
  "Call the administrative office at 9271204673 or 9271204675, or contact your nearest branch.":
    "प्रशासकीय कार्यालयाशी ९२७१२०४६७३ किंवा ९२७१२०४६७५ वर संपर्क साधा किंवा जवळच्या शाखेशी बोला.",
  "Does this website accept payments or applications?":
    "या संकेतस्थळावर पेमेंट किंवा अर्ज करता येतात का?",
  "No. This frontend preview is informational only. Contact the society through its verified channels for account services and official applications.":
    "नाही. हा नमुना केवळ माहितीसाठी आहे. खाते सेवा व अधिकृत अर्जांसाठी पडताळलेल्या माध्यमातून संस्थेशी संपर्क साधा.",
  "We respect the privacy of members and visitors. This sample policy describes the principles a published policy should explain; it is not a substitute for the society’s approved policy.":
    "आम्ही सभासद व संकेतस्थळ वापरकर्त्यांच्या गोपनीयतेचा आदर करतो. प्रसिद्ध धोरणात असावीत अशी तत्त्वे या नमुन्यात आहेत; हे संस्थेच्या मंजूर धोरणाचा पर्याय नाही.",
  "These sample terms describe general use of this informational website. The society’s approved legal terms should replace this draft before publication.":
    "या नमुना अटी माहितीपर संकेतस्थळाच्या सामान्य वापरासाठी आहेत. प्रसिद्धीपूर्वी संस्थेच्या मंजूर कायदेशीर अटी द्याव्यात.",
  "We aim to make information on this website understandable and usable for as many people as possible.":
    "संकेतस्थळावरील माहिती शक्य तितक्या लोकांना समजण्यास व वापरण्यास सुलभ करण्याचा आमचा प्रयत्न आहे.",
  "Protect your accounts by using trusted contact channels and keeping security credentials private.":
    "विश्वासार्ह संपर्क माध्यमे वापरून आणि सुरक्षा तपशील गोपनीय ठेवून खाते सुरक्षित ठेवा.",
  "This website is a frontend demonstration populated with mock information and is not an official source for current financial or regulatory terms.":
    "हे नमुना संकेतस्थळ असून त्यातील माहिती काल्पनिक आहे; सध्याच्या आर्थिक किंवा नियामक अटींसाठी हा अधिकृत स्रोत नाही.",
  "Pan card": "PAN कार्ड",
  "Aadhaar or other accepted photo identity":
    "आधार किंवा अन्य मान्य छायाचित्र ओळखपत्र",
  "Address proof and recent photographs": "पत्ता पुरावा व अलीकडील छायाचित्रे",
  "Membership or share details, where applicable":
    "लागू असल्यास सभासदत्व किंवा भाग तपशील",
  "PAN card or accepted Form 60 declaration, where applicable.":
    "PAN कार्ड किंवा लागू असल्यास मान्य Form 60 घोषणा.",
  "Aadhaar or another accepted identity and address proof.":
    "आधार किंवा अन्य मान्य ओळख व पत्ता पुरावा.",
  "Recent photographs and completed account opening form.":
    "अलीकडील छायाचित्रे व पूर्ण भरलेला खाते अर्ज.",
  "Entity registration, authorisation and beneficial ownership details for eligible organisations.":
    "पात्र संस्थांसाठी नोंदणी, अधिकृतता व लाभधारक मालकी तपशील.",
  "Minor’s age proof and guardian KYC for minor accounts.":
    "अल्पवयीन खात्यासाठी वयाचा पुरावा व पालकांचे KYC.",
  "Financial & Legal": "आर्थिक व कायदेशीर",
  "Privacy & policies": "गोपनीयता व धोरणे",
  "Registered cooperative credit society · Mumbai":
    "नोंदणीकृत सहकारी पतसंस्था · मुंबई",
  "Serving our community with trusted cooperative financial services since 2003.":
    "२००३ पासून विश्वासार्ह सहकारी आर्थिक सेवांद्वारे समाजाची सेवा.",
  "Quick Links": "महत्त्वाचे दुवे",
  Home: "मुख्यपृष्ठ",
});

Object.assign(mr, {
  "Our story is shaped by the members and communities who have grown alongside the society.":
    "संस्थेसोबत प्रगती केलेल्या सभासद आणि समाजाने आमचा इतिहास घडवला आहे.",
  "The principles behind how we serve our members and community.":
    "सभासद व समाजसेवेची आमची तत्त्वे.",
  "Progress through cooperation": "सहकारातून प्रगती",
  "Service with integrity": "प्रामाणिक सेवाभाव",
  "People at the centre": "सभासद केंद्रस्थानी",
  "The team that coordinates member service and society operations.":
    "सभासद सेवा व संस्थेचे कामकाज समन्वयित करणारे पथक.",
  "Highlights that reflect our cooperative purpose and community roots.":
    "सहकारी ध्येय व समाजाशी असलेले नाते दर्शवणारे ठळक टप्पे.",
  "Add verified record": "मंजूर नोंद जोडा",
  "Member first": "सभासद प्रथम",
  "Replace with approved award names and years, if applicable.":
    "लागू असल्यास मंजूर पुरस्कारांची नावे व वर्षे भरा.",
  "Joint account holders, minors through a guardian, and eligible entities where permitted by product rules.":
    "उत्पादनाच्या नियमानुसार संयुक्त खातेधारक, पालकामार्फत अल्पवयीन आणि पात्र संस्था.",
  "Applicants must complete KYC checks and provide current identity and address information.":
    "अर्जदारांनी KYC पूर्ण करून अद्ययावत ओळख व पत्त्याची माहिती द्यावी.",
  "Deposit amount, account operation and nomination must meet the selected product terms.":
    "ठेव रक्कम, खाते व्यवहार व नामनिर्देशन निवडलेल्या उत्पादनाच्या अटींनुसार असावे.",
  "How can I update my contact details?": "संपर्क तपशील कसे अद्ययावत करावेत?",
  "Request an update at your servicing branch and bring the identity documents required to verify your account.":
    "सेवा शाखेत बदलाची विनंती करा आणि खाते पडताळणीसाठी आवश्यक ओळखपत्रे आणा.",
  "How do I request a statement or passbook update?":
    "खाते विवरण किंवा पासबुक अद्ययावत कसे मागवावे?",
  "Contact or visit your branch with your account details. Service availability and any applicable charges depend on the account schedule.":
    "खात्याच्या तपशीलांसह शाखेशी संपर्क साधा किंवा भेट द्या. सेवा उपलब्धता व शुल्क खाते नियमांनुसार असतील.",
  "Can I add a nominee to my deposit?":
    "ठेवीस नामनिर्देशित व्यक्ती जोडता येते का?",
  "Nomination may be available for eligible deposit accounts. Request the applicable nomination form at your servicing branch.":
    "पात्र ठेव खात्यांसाठी नामनिर्देशन उपलब्ध असू शकते. शाखेत संबंधित अर्ज मागा.",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed deposit options":
    "सध्याच्या मुदत ठेव पर्यायांसाठी चौकशी करा",
  "Speak to a branch representative for current deposit terms, rates and payout choices.":
    "ठेव अटी, दर व परतावा पर्यायांसाठी शाखा प्रतिनिधीशी बोला.",
  "Member service desk": "सभासद सेवा कक्ष",
  "Visit the head office or a nearby branch for help understanding society services.":
    "संस्थेच्या सेवांची माहिती घेण्यासाठी मुख्य कार्यालय किंवा जवळच्या शाखेला भेट द्या.",
  "Branch working hours": "शाखेचे कामकाजाचे तास",
  "Please check your local branch listing for service hours and holiday exceptions.":
    "सेवेचे तास व सुट्टीच्या बदलांसाठी स्थानिक शाखेची माहिती तपासा.",
  "The latest society notices, useful documents and career information in one place.":
    "संस्थेच्या सूचना, उपयुक्त कागदपत्रे व करिअर माहिती एका ठिकाणी पहा.",
  "A customer information notice": "ग्राहक माहितीसाठी सूचना",
  Community: "समाज",
  "Branch services": "शाखा सेवा",
  "Deposit update": "ठेव अद्यतन",
  "Member support": "सभासद सहाय्य",
  "Customer information": "ग्राहक माहिती",
  Deposits: "ठेवी",
  Schemes: "योजना",
  "Coming soon": "लवकरच",
  "Updated for preview": "नमुन्यासाठी अद्ययावत",
  "Sample circular": "नमुना परिपत्रक",
  "Sample policy": "नमुना धोरण",
  "Current schedule": "सध्याची सूची",
  "Privacy Policy": "गोपनीयता धोरण",
  "We respect the privacy of members and visitors. This sample policy describes the principles a published policy should explain; it is not a substitute for the society’s approved policy.":
    "आम्ही सभासद व संकेतस्थळ वापरकर्त्यांच्या गोपनीयतेचा आदर करतो. प्रसिद्ध धोरणात असावीत अशी तत्त्वे या नमुन्यात आहेत; हे संस्थेच्या मंजूर धोरणाचा पर्याय नाही.",
  "These sample terms describe general use of this informational website. The society’s approved legal terms should replace this draft before publication.":
    "या नमुना अटी माहितीपर संकेतस्थळाच्या सामान्य वापरासाठी आहेत. प्रसिद्धीपूर्वी संस्थेच्या मंजूर कायदेशीर अटी द्याव्यात.",
  "This sample policy describes the principles a published policy should explain; it is not a substitute for the society’s approved policy.":
    "प्रसिद्ध धोरणात असावीत अशी तत्त्वे या नमुन्यात आहेत; हे संस्थेच्या मंजूर धोरणाचा पर्याय नाही.",
  "We aim to make information on this website understandable and usable for as many people as possible.":
    "संकेतस्थळावरील माहिती शक्य तितक्या लोकांना समजण्यास व वापरण्यास सुलभ करण्याचा आमचा प्रयत्न आहे.",
  "Protect your accounts by using trusted contact channels and keeping security credentials private.":
    "विश्वासार्ह संपर्क माध्यमे वापरून आणि सुरक्षा तपशील गोपनीय ठेवून खाते सुरक्षित ठेवा.",
  "This website is a frontend demonstration populated with mock information and is not an official source for current financial or regulatory terms.":
    "हे नमुना संकेतस्थळ असून त्यातील माहिती काल्पनिक आहे; सध्याच्या आर्थिक किंवा नियामक अटींसाठी हा अधिकृत स्रोत नाही.",
  "Current deposit options": "सध्याचे ठेव पर्याय",
  "Account services": "खाते सेवा",
  "Community first": "समाज प्रथम",
  "Switch language to English": "भाषा इंग्रजी करा",
  Start: "सुरुवात",
  "Learn more": "अधिक जाणून घ्या",
});

Object.assign(mr, {
  "Close dialog": "संवाद बंद करा",
  "Open navigation menu": "नेव्हिगेशन मेनू उघडा",
  "Close navigation": "नेव्हिगेशन बंद करा",
  "Bajirao Patil Society home": "बाजीराव पाटील संस्थेचे मुख्यपृष्ठ",
  "Bajirao Patil Society emblem": "बाजीराव पाटील संस्थेचे चिन्ह",
  "Society founder": "संस्थापक",
  "Filter news updates": "बातम्या फिल्टर करा",
  "Filter documents": "कागदपत्रे फिल्टर करा",
  "News and resources": "बातम्या व साधने",
  "Main navigation": "मुख्य नेव्हिगेशन",
  "Mobile navigation": "मोबाइल नेव्हिगेशन",
  "Financial and legal topics": "आर्थिक व कायदेशीर विषय",
  "Deposit information": "ठेव माहिती",
  "Filter loan products": "कर्ज उत्पादने फिल्टर करा",
  "Who can apply for a loan?": "कर्जासाठी कोण अर्ज करू शकतो?",
  "How much can I borrow?": "मला किती कर्ज मिळू शकते?",
  "How long does approval take?": "मंजुरीस किती वेळ लागतो?",
  "Can I repay a loan early?": "मी कर्जाची मुदतपूर्व परतफेड करू शकतो का?",
  "Are these rates and charges final?": "हे दर व शुल्क अंतिम आहेत का?",
  "Rates, fees and conditions are sample values. The society’s approved schedule and your signed loan documents govern.":
    "दर, शुल्क व अटी नमुना आहेत. संस्थेची मंजूर सूची व स्वाक्षरी केलेली कागदपत्रे लागू होतील.",
  "Rates shown are sample placeholders for this frontend preview.":
    "येथे दाखवलेले दर केवळ नमुना आहेत.",
  "Annual rate": "वार्षिक व्याजदर",
  "Total payment": "एकूण परतफेड",
  "Gold Loan": "सोनेतारण कर्ज",
  "Fixed Deposit (FD)": "मुदत ठेव (FD)",
  "Recurring Deposit (RD)": "आवर्ती ठेव (RD)",
  "Special Deposit Schemes": "विशेष ठेव योजना",
  "How can I reach the society?": "संस्थेशी संपर्क कसा साधावा?",
  "Call the administrative office at 9271204673 or 9271204675, or contact your nearest branch.":
    "प्रशासकीय कार्यालयाशी ९२७१२०४६७३ किंवा ९२७१२०४६७५ वर संपर्क साधा किंवा जवळच्या शाखेशी बोला.",
  "Does this website accept payments or applications?":
    "या संकेतस्थळावर पेमेंट किंवा अर्ज करता येतात का?",
  "No. This frontend preview is informational only. Contact the society through its verified channels for account services and official applications.":
    "नाही. हा नमुना केवळ माहितीसाठी आहे. खाते सेवा व अधिकृत अर्जांसाठी पडताळलेल्या माध्यमातून संस्थेशी संपर्क साधा.",
  "Branch Manager": "शाखा व्यवस्थापक",
  "Head Office Nodal Officer": "मुख्य कार्यालय नोडल अधिकारी",
  "Designated External Authority": "नियुक्त बाह्य प्राधिकरण",
  "First point of contact for account, deposit, loan and branch service questions.":
    "खाते, ठेव, कर्ज व शाखा सेवेसाठी प्रथम संपर्क.",
  "Escalate if the branch response does not resolve your concern.":
    "शाखेच्या उत्तराने प्रश्न सुटला नाही तर येथे संपर्क साधा.",
  "If the matter remains unresolved, follow the applicable official grievance process for your concern.":
    "प्रश्न न सुटल्यास लागू अधिकृत निवारण प्रक्रिया वापरा.",
  "Suggested response target: 3 working days":
    "सुचवलेली प्रतिसाद मुदत: ३ कामकाजाचे दिवस",
  "Suggested response target: 7 working days":
    "सुचवलेली प्रतिसाद मुदत: ७ कामकाजाचे दिवस",
  "Timelines depend on the applicable external process":
    "कालमर्यादा लागू बाह्य प्रक्रियेवर अवलंबून",
  "Contact your servicing branch": "आपल्या सेवा शाखेशी संपर्क साधा",
  "Administrative Head Office": "प्रशासकीय मुख्य कार्यालय",
  "Use the current official regulator / authority directory":
    "सध्याची अधिकृत नियामक / प्राधिकरण निर्देशिका पहा",
  "Refer to current official listing": "सध्याची अधिकृत यादी पहा",
  "Suggested response target: 3 working days":
    "सुचवलेली प्रतिसाद मुदत: ३ कामकाजाचे दिवस",
  "Suggested response target: 7 working days":
    "सुचवलेली प्रतिसाद मुदत: ७ कामकाजाचे दिवस",
  "Account and KYC assistance available at your branch":
    "शाखेत खाते व KYC सहाय्य उपलब्ध",
  "Members can visit their servicing branch for account updates, KYC guidance and general assistance.":
    "खाते अद्ययावत करणे, KYC मार्गदर्शन व सामान्य सहाय्यासाठी सभासद शाखेत भेट देऊ शकतात.",
  "Ask us about current fixed and recurring deposit options.":
    "सध्याच्या मुदत व आवर्ती ठेव पर्यायांसाठी चौकशी करा.",
  "Visit your nearest branch for account and KYC assistance.":
    "खाते व KYC सहाय्यासाठी जवळच्या शाखेला भेट द्या.",
  "Updates and helpful information from your society.":
    "संस्थेतील अद्यतने व उपयुक्त माहिती.",
  "News & announcements": "बातम्या व घोषणा",
  "Customer information": "ग्राहक माहिती",
  "Current openings are sample listings for preview.":
    "सध्याच्या जागा नमुना यादी आहेत.",
  "This is a sample vacancy for preview. Verify current openings and application instructions with the society.":
    "हे पद नमुन्यासाठी आहे. सध्याच्या जागा व अर्ज सूचना संस्थेकडून तपासा.",
  "No documents in this category yet.": "या विभागात अद्याप कागदपत्रे नाहीत.",
  "No updates in this category yet.": "या विभागात अद्याप अद्यतने नाहीत.",
  "The society respects the privacy of its members and visitors.":
    "संस्था सभासद व संकेतस्थळ वापरकर्त्यांच्या गोपनीयतेचा आदर करते.",
  "This sample policy describes the principles a published policy should explain; it is not a substitute for the society’s approved policy.":
    "प्रसिद्ध धोरणात असावीत अशी तत्त्वे या नमुन्यात आहेत; हे संस्थेच्या मंजूर धोरणाचा पर्याय नाही.",
  "This sample terms describe general use of this informational website. The society’s approved legal terms should replace this draft before publication.":
    "या नमुना अटी माहितीपर संकेतस्थळाच्या सामान्य वापरासाठी आहेत. प्रसिद्धीपूर्वी संस्थेच्या मंजूर कायदेशीर अटी द्याव्यात.",
  "We aim to make information on this website understandable and usable for as many people as possible.":
    "संकेतस्थळावरील माहिती शक्य तितक्या लोकांना समजण्यास व वापरण्यास सुलभ करण्याचा आमचा प्रयत्न आहे.",
  "Protect your accounts by using trusted contact channels and keeping security credentials private.":
    "विश्वासार्ह संपर्क माध्यमे वापरून आणि सुरक्षा तपशील गोपनीय ठेवून खाते सुरक्षित ठेवा.",
  "This website is a frontend demonstration populated with mock information and is not an official source for current financial or regulatory terms.":
    "हे नमुना संकेतस्थळ असून त्यातील माहिती काल्पनिक आहे; सध्याच्या आर्थिक किंवा नियामक अटींसाठी हा अधिकृत स्रोत नाही.",
  "Understanding cooperative banking": "सहकारी बँकिंग समजून घ्या",
  "Administrative Head Office · Mumbai": "प्रशासकीय मुख्य कार्यालय · मुंबई",
  "Member-focused": "सभासदकेंद्रित",
  "Interest rate highlights": "व्याजदर ठळक माहिती",
  "Indicative amount": "सूचक रक्कम",
  "Suggested response target: 3 working days":
    "सुचवलेली प्रतिसाद मुदत: ३ कामकाजाचे दिवस",
  "Suggested response target: 7 working days":
    "सुचवलेली प्रतिसाद मुदत: ७ कामकाजाचे दिवस",
  "Enquiry received for this preview.": "नमुना चौकशी नोंदली.",
  "No message was sent. Please contact the society directly for assistance.":
    "संदेश पाठवलेला नाही. मदतीसाठी संस्थेशी थेट संपर्क साधा.",
  "Everyday banking with friendly, local service.":
    "जिव्हाळ्याच्या स्थानिक सेवेसह दैनंदिन बँकिंग.",
  "Choose a savings plan that fits your goals.":
    "आपल्या उद्दिष्टांना अनुरूप बचत योजना निवडा.",
  "Explore financing for personal and business needs.":
    "वैयक्तिक व व्यावसायिक गरजांसाठी वित्त पर्याय पहा.",
  "Get help from our customer service team.":
    "आमच्या ग्राहक सेवा पथकाकडून मदत मिळवा.",
});

export function translate(value, language) {
  if (language !== "mr" || typeof value !== "string") return value;
  const clean = value.trim();
  const translated = mr[clean];
  if (!translated) return value;
  return `${value.slice(0, value.indexOf(clean))}${translated}${value.slice(value.indexOf(clean) + clean.length)}`;
}

function translateNode(node, language) {
  if (typeof node === "string") return translate(node, language);
  if (!isValidElement(node)) return node;
  const props = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children")
      props.children = Children.map(value, (child) =>
        translateNode(child, language),
      );
    else if (
      ["aria-label", "placeholder", "title", "alt", "label"].includes(key) &&
      typeof value === "string"
    )
      props[key] = translate(value, language);
    else props[key] = value;
  }
  return cloneElement(node, props);
}

export function TranslateTree({ children }) {
  const { language } = useLanguage();
  return translateNode(children, language);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("bp-language") === "en" ? "en" : "mr";
    } catch {
      return "mr";
    }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "mr"
        ? "बाजीराव पाटील नागरी सहकारी पतसंस्था मर्या., मुंबई"
        : "Bajirao Patil Nagari Sahakari Pat-Sanstha Maryadit, Mumbai";
    try {
      localStorage.setItem("bp-language", language);
    } catch {}
  }, [language]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () =>
        setLanguage((current) => (current === "mr" ? "en" : "mr")),
    }),
    [language],
  );
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
