import { Language } from '../types';

export interface Translations {
  orgName: string;
  motto: string;
  tagline: string;
  charitySub: string;
  regNumber: string;
  locationFocus: string;
  nav: {
    home: string;
    aboutUs: string;
    activities: string;
    donations: string;
    gallery: string;
    contactUs: string;
    adminPanel: string;
    donateNow: string;
  };
  hero: {
    heading: string;
    subheading: string;
    mottoBanner: string;
    taglineBanner: string;
    donateButton: string;
    discoverPrograms: string;
    photoGallery: string;
    statMothers: string;
    statChildren: string;
    statEducation: string;
    statTransparency: string;
  };
  welcome: {
    title: string;
    intro: string;
    coreValuesHeading: string;
    values: {
      trustTitle: string;
      trustDesc: string;
      faithTitle: string;
      faithDesc: string;
      loveTitle: string;
      loveDesc: string;
    };
  };
  activities: {
    heading: string;
    subheading: string;
    viewAll: string;
    learnMore: string;
    supportThis: string;
    currentFocusTitle: string;
    currentFocusDesc: string;
    philosophyTitle: string;
    philosophyDesc: string;
    items: {
      childcareTitle: string;
      childcareDesc: string;
      educationTitle: string;
      educationDesc: string;
      economicEmpowermentTitle: string;
      economicEmpowermentDesc: string;
      womenProtectionTitle: string;
      womenProtectionDesc: string;
      youthCommunityTitle: string;
      youthCommunityDesc: string;
      // backward compatibility
      foodAidTitle: string;
      foodAidDesc: string;
      maternalTitle: string;
      maternalDesc: string;
      childWelfareTitle: string;
      childWelfareDesc: string;
    };
  };
  about: {
    headerTitle: string;
    intro: string;
    regNotice: string;
    visionTitle: string;
    visionDesc: string;
    missionTitle: string;
    missionDesc: string;
    currentFocusTitle: string;
    currentFocusDesc: string;
    philosophyTitle: string;
    philosophyDesc: string;
    impactTitle: string;
    impactDesc: string;
    impactMothers: string;
    impactChildren: string;
    impactEducation: string;
    impactNote: string;
    futureTitle: string;
    futureDesc: string;
    workWithUsTitle: string;
    workWithUsDesc: string;
    workWithUsCall: string;
    coreValuesTitle: string;
    locationNote: string;
  };
  donations: {
    headerTitle: string;
    intro: string;
    waysToHelpTitle: string;
    monetaryTitle: string;
    monetaryDesc: string;
    sponsorTitle: string;
    sponsorDesc: string;
    volunteerTitle: string;
    volunteerDesc: string;
    secureDonationTitle: string;
    frequency: {
      oneTime: string;
      monthly: string;
    };
    customAmount: string;
    paymentMethods: {
      card: string;
      telebirr: string;
      paypal: string;
      bank: string;
    };
    cardNumber: string;
    expiry: string;
    cvc: string;
    nameOnCard: string;
    email: string;
    phone: string;
    dedicationOptional: string;
    anonymousCheckbox: string;
    submitDonation: string;
    processing: string;
    successMessage: string;
    receiptTitle: string;
    downloadReceipt: string;
    printReceipt: string;
    close: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterChildcare: string;
    filterEducation: string;
    filterWomen: string;
    filterYouth: string;
    filterCommunity: string;
    attachPhotoBtn: string;
    modalTitle: string;
    photoTitleInput: string;
    categoryInput: string;
    descInput: string;
    chooseFile: string;
    dragDropText: string;
    uploadSubmit: string;
    cancel: string;
    emptyText: string;
    // legacy support
    filterFood?: string;
    filterMaternal?: string;
  };
  contact: {
    headerTitle: string;
    intro: string;
    addressTitle: string;
    addressVal: string;
    phoneTitle: string;
    phoneVal: string;
    phoneVal2: string;
    whatsappTitle: string;
    whatsappVal: string;
    telegramTitle: string;
    telegramVal: string;
    hoursTitle: string;
    hoursVal: string;
    emailTitle: string;
    emailVal: string;
    websiteTitle: string;
    websiteVal: string;
    followUsTitle: string;
    closingNote: string;
    form: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      purpose: string;
      purposeGeneral: string;
      purposeVolunteer: string;
      purposePartnership: string;
      purposeDonation: string;
      message: string;
      sendBtn: string;
      successMsg: string;
    };
  };
  admin: {
    dashboardTitle: string;
    portalSubtitle: string;
    totalRaised: string;
    totalDonors: string;
    recentDonations: string;
    messagesReceived: string;
    exportCsv: string;
    donorName: string;
    amount: string;
    method: string;
    date: string;
    status: string;
    actions: string;
    galleryManage: string;
    delete: string;
  };
  footer: {
    rights: string;
    taxExempt: string;
    quickLinks: string;
    ethiopiaOffice: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    orgName: "SALEM CANAAN CHARITY ORGANIZATION (SCCO)",
    motto: "“From Street To Strength!”",
    tagline: "Empowering Mothers. Protecting Children. Building Dignified Futures.",
    charitySub: "INDIGENOUS, BOARD-LED ETHIOPIAN CHARITABLE ORGANIZATION • REG. NO. 7455",
    regNumber: "Legally registered in Ethiopia under Registration No. 7455",
    locationFocus: "Bole Bulbula, Woreda 12, Addis Ababa, in collaboration with the local Women and Children Affairs Office",
    nav: {
      home: "Home",
      aboutUs: "About Us",
      activities: "Our Programs",
      donations: "Donations",
      gallery: "Photo Gallery",
      contactUs: "Contact Us",
      adminPanel: "Admin Panel",
      donateNow: "Donate Now",
    },
    hero: {
      heading: "SALEM CANAAN CHARITY ORGANIZATION (SCCO)",
      subheading: "Salem Canaan Charity Organization (SCCO) is an indigenous, board-led Ethiopian charitable organization dedicated to protecting vulnerable children, empowering women, and supporting individuals and families affected by poverty and social vulnerability.",
      mottoBanner: "“From Street To Strength!”",
      taglineBanner: "Empowering Mothers. Protecting Children. Building Dignified Futures.",
      donateButton: "Donate Now",
      discoverPrograms: "Discover Our 5 Programs",
      photoGallery: "View Impact Photos",
      statMothers: "150 Mothers Identified",
      statChildren: "318 Children Protected",
      statEducation: "38 Children in Education",
      statTransparency: "Reg. No. 7455 • Direct Field Impact",
    },
    welcome: {
      title: "Welcome to Salem Canaan Charity Organization (SCCO)",
      intro: "SCCO is legally registered in Ethiopia under Registration No. 7455. Our current work focuses on vulnerable mothers and children in Bole Bulbula, Woreda 12, Addis Ababa, in collaboration with the local Women and Children Affairs Office.",
      coreValuesHeading: "Our Core Pillars Guide Everything We Do",
      values: {
        trustTitle: "Trust",
        trustDesc: "Building transparent, reliable, and lasting relationships with our community, local government authorities, and generous partners.",
        faithTitle: "Faith",
        faithDesc: "Believing in a brighter tomorrow and working tirelessly to turn hope into sustainable self-reliance and strength.",
        loveTitle: "Love",
        loveDesc: "Approaching every mother, child, and family with profound empathy, compassion, and unwavering human dignity.",
      },
    },
    activities: {
      heading: "Our Programs",
      subheading: "Creating sustainable pathways from poverty and street begging toward self-reliance and dignity.",
      viewAll: "Explore All 5 Programs",
      learnMore: "Learn More",
      supportThis: "Support This Program",
      currentFocusTitle: "Our Current Focus",
      currentFocusDesc: "SCCO currently prioritizes mothers raising children alone and mothers who depend on begging, together with their children. We work to address the challenges that keep families trapped in poverty by combining childcare, education, skills development, employment opportunities, and livelihood support.",
      philosophyTitle: "From Assistance to Empowerment",
      philosophyDesc: "We believe sustainable change comes from creating opportunities—not only providing temporary assistance.",
      items: {
        childcareTitle: "Childcare & Protection",
        childcareDesc: "Providing safe and nurturing care for vulnerable young children while their mothers pursue work and livelihood opportunities.",
        educationTitle: "Education Support",
        educationDesc: "Supporting vulnerable school-age children to access, return to, and remain in education.",
        economicEmpowermentTitle: "Women’s Economic Empowerment",
        economicEmpowermentDesc: "Providing vocational and life-skills training and connecting women with employment and income-generating opportunities.",
        womenProtectionTitle: "Women’s Protection",
        womenProtectionDesc: "Supporting vulnerable women and contributing to the prevention of violence against women.",
        youthCommunityTitle: "Youth & Community Support",
        youthCommunityDesc: "Supporting vulnerable youth, older people, and persons with disabilities through pathways toward greater independence and dignity.",
        // legacy aliases
        foodAidTitle: "Childcare & Protection",
        foodAidDesc: "Providing safe and nurturing care for vulnerable young children while their mothers pursue work and livelihood opportunities.",
        maternalTitle: "Women’s Economic Empowerment & Protection",
        maternalDesc: "Providing vocational and life-skills training and connecting women with employment and income-generating opportunities.",
        childWelfareTitle: "Education Support & Youth Care",
        childWelfareDesc: "Supporting vulnerable school-age children to access, return to, and remain in education.",
      },
    },
    about: {
      headerTitle: "About Salem Canaan Charity Organization (SCCO)",
      intro: "Salem Canaan Charity Organization (SCCO) is an indigenous, board-led Ethiopian charitable organization dedicated to protecting vulnerable children, empowering women, and supporting individuals and families affected by poverty and social vulnerability.",
      regNotice: "SCCO is legally registered in Ethiopia under Registration No. 7455. Our current work focuses on vulnerable mothers and children in Bole Bulbula, Woreda 12, Addis Ababa, in collaboration with the local Women and Children Affairs Office.",
      visionTitle: "Our Vision",
      visionDesc: "A society where every child is protected, every mother has the opportunity to become self-reliant, and no family is forced to depend on begging for survival.",
      missionTitle: "Our Mission",
      missionDesc: "To protect vulnerable children, empower women, strengthen families, and create sustainable pathways from poverty and street begging toward self-reliance and dignity.",
      currentFocusTitle: "Our Current Focus",
      currentFocusDesc: "SCCO currently prioritizes mothers raising children alone and mothers who depend on begging, together with their children. We work to address the challenges that keep families trapped in poverty by combining childcare, education, skills development, employment opportunities, and livelihood support.",
      philosophyTitle: "From Assistance to Empowerment",
      philosophyDesc: "We believe sustainable change comes from creating opportunities—not only providing temporary assistance.",
      impactTitle: "Our Impact",
      impactDesc: "Through collaboration with local authorities, SCCO has identified an initial group of:",
      impactMothers: "150 Mothers",
      impactChildren: "318 Children",
      impactEducation: "38 Children Supported to Access Education",
      impactNote: "Our impact will continue to grow as we expand our programs and partnerships.",
      futureTitle: "Our Future",
      futureDesc: "SCCO aims to expand its programs across Addis Ababa and, over time, throughout Ethiopia and Africa. Our long-term goal is to help vulnerable mothers build sustainable livelihoods, protect children from the hardships of street life, and contribute to reducing and ultimately ending the cycle of poverty and street begging.",
      workWithUsTitle: "Work With Us",
      workWithUsDesc: "Sustainable change requires partnership. We welcome collaboration with government institutions, NGOs, international organizations, foundations, businesses, development partners, donors, volunteers, and individuals who share our commitment to protecting children and empowering vulnerable families.",
      workWithUsCall: "Protect a Child. Empower a Mother. Transform a Family.",
      coreValuesTitle: "Our Guiding Values: Trust • Faith • Love",
      locationNote: "Headquartered in Addis Ababa, Ethiopia (Bole Bulbula, Woreda 12), working directly with grassroots families in need.",
    },
    donations: {
      headerTitle: "Support Our Cause & Make a Difference",
      intro: "Your support creates direct, sustainable pathways from street begging to self-reliance. Help us protect children, equip mothers with livelihood skills, and transform families in Bole Bulbula, Addis Ababa.",
      waysToHelpTitle: "Ways to Help",
      monetaryTitle: "Direct Financial Support",
      monetaryDesc: "Contributions fund daycare facilities, educational kits, vocational training materials, and nutritional support for mothers and children.",
      sponsorTitle: "Sponsor a Mother & Child",
      sponsorDesc: "Continuous sponsorship provides a child with education and allows their mother to undergo vocational training until financial independence.",
      volunteerTitle: "Spread the Word & Volunteer",
      volunteerDesc: "Partner with us as an educator, mentor, community advocate, or development partner to broaden our reach.",
      secureDonationTitle: "Secure Electronic Donation Portal",
      frequency: {
        oneTime: "One-Time Donation",
        monthly: "Monthly Support",
      },
      customAmount: "Custom Amount",
      paymentMethods: {
        card: "Credit / Debit Card",
        telebirr: "Telebirr / CBE Birr (Ethiopia)",
        paypal: "PayPal",
        bank: "Bank Wire Transfer",
      },
      cardNumber: "Card Number",
      expiry: "MM / YY",
      cvc: "CVC / CVV",
      nameOnCard: "Cardholder Full Name",
      email: "Donor Email Address",
      phone: "Phone Number",
      dedicationOptional: "Dedicate donation in honor or memory of someone (optional)",
      anonymousCheckbox: "Keep my contribution anonymous on public reports",
      submitDonation: "Complete Secure Donation",
      processing: "Processing Securely...",
      successMessage: "Thank you for your generous heart! Your donation directly empowers mothers and children in Addis Ababa.",
      receiptTitle: "Official Donation Certificate & Tax Receipt",
      downloadReceipt: "Download Receipt",
      printReceipt: "Print Official Certificate",
      close: "Close",
    },
    gallery: {
      title: "Our Photo Gallery",
      subtitle: "Glimpses of real-life field work, maternal training, childcare, and transformation in Bole Bulbula, Addis Ababa.",
      filterAll: "All Impact Photos",
      filterChildcare: "Childcare & Protection",
      filterEducation: "Education Support",
      filterWomen: "Women Empowerment",
      filterYouth: "Youth & Community",
      filterCommunity: "Community Impact",
      attachPhotoBtn: "Upload New Photo",
      modalTitle: "Add Photo to Gallery",
      photoTitleInput: "Photo Title",
      categoryInput: "Program Category",
      descInput: "Description & Impact Context",
      chooseFile: "Choose File from Device",
      dragDropText: "or drag and drop your photo here (JPG, PNG)",
      uploadSubmit: "Add to Official Gallery",
      cancel: "Cancel",
      emptyText: "No photos in this category yet.",
      filterFood: "Childcare & Food",
      filterMaternal: "Women Empowerment",
    },
    contact: {
      headerTitle: "Contact Salem Canaan Charity Organization",
      intro: "We welcome partnerships with individuals, institutions, and organizations worldwide. Reach out to collaborate or visit our field center in Addis Ababa.",
      addressTitle: "Location & Office",
      addressVal: "Addis Ababa, Ethiopia – Bole Bulbula, Woreda 12",
      phoneTitle: "Phone Numbers",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "WhatsApp Direct",
      whatsappVal: "+251932200964",
      telegramTitle: "Telegram Channel",
      telegramVal: "@canaan09",
      hoursTitle: "Working Hours",
      hoursVal: "Mon – Sat: 8:30 AM – 5:30 PM (East Africa Time)",
      emailTitle: "Official Email",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "Official Website",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "Follow Our Work",
      closingNote: "“From Street To Strength!” Protect a Child. Empower a Mother. Transform a Family.",
      form: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        subject: "Subject",
        purpose: "Purpose of Inquiry",
        purposeGeneral: "General Inquiry",
        purposeVolunteer: "Volunteer & Field Collaboration",
        purposePartnership: "Institutional / NGO Partnership",
        purposeDonation: "Donations & Program Sponsorship",
        message: "Your Message",
        sendBtn: "Send Message",
        successMsg: "Your message has been sent successfully. Our team in Bole Bulbula, Addis Ababa will respond shortly.",
      },
    },
    admin: {
      dashboardTitle: "Admin Management Portal",
      portalSubtitle: "Manage photo gallery, review inquiries, and monitor donor support.",
      totalRaised: "Total Funds Raised",
      totalDonors: "Total Donors",
      recentDonations: "Recent Donations Ledger",
      messagesReceived: "Inquiries & Volunteer Requests",
      exportCsv: "Export to CSV",
      donorName: "Donor Name",
      amount: "Amount",
      method: "Payment Method",
      date: "Date",
      status: "Status",
      actions: "Actions",
      galleryManage: "Manage Gallery Photos",
      delete: "Delete",
    },
    footer: {
      rights: "Salem Canaan Charity Organization (SCCO). All rights reserved.",
      taxExempt: "Indigenous Ethiopian Charitable Organization • Legally Registered No. 7455.",
      quickLinks: "Quick Navigation",
      ethiopiaOffice: "Addis Ababa, Ethiopia – Bole Bulbula, Woreda 12",
    },
  },
  ar: {
    orgName: "منظمة سالم كنعان الخيرية (SCCO)",
    motto: "«من الشارع إلى القوة والتمكين!»",
    tagline: "تمكين الأمهات. حماية الأطفال. بناء مستقبل كريم.",
    charitySub: "منظمة خيرية إثيوبية أهلية بقيادة مجلس إدارة • رقم التسجيل 7455",
    regNumber: "مسجلة رسمياً وقانونياً في إثيوبيا تحت رقم التسجيل: 7455",
    locationFocus: "بولي بلبلا، ووريدا 12، أديس أبابا، بالتعاون مع مكتب شؤون المرأة والطفل المحلي",
    nav: {
      home: "الرئيسية",
      aboutUs: "من نحن",
      activities: "برامجنا الخمسة",
      donations: "التبرعات",
      gallery: "معرض الصور",
      contactUs: "اتصل بنا",
      adminPanel: "لوحة التحكم",
      donateNow: "تبرع الآن",
    },
    hero: {
      heading: "منظمة سالم كنعان الخيرية (SCCO)",
      subheading: "منظمة خيرية إثيوبية أهلية بقيادة مجلس إدارة، مكرسة لحماية الأطفال المعرضين للخطر، وتمكين المرأة، ودعم الأفراد والأسر المتأثرة بالفقر والهشاشة الاجتماعية في أديس أبابا.",
      mottoBanner: "«من الشارع إلى القوة والتمكين!»",
      taglineBanner: "تمكين الأمهات. حماية الأطفال. بناء مستقبل كريم.",
      donateButton: "تبرع الآن بأمان",
      discoverPrograms: "استكشف برامجنا الـ 5",
      photoGallery: "شاهد صور الأثر الميداني",
      statMothers: "150 أماً تم تحديدهن",
      statChildren: "318 طفلاً تحت الرعاية",
      statEducation: "38 طفلاً مدعوماً للتعليم",
      statTransparency: "ترخيص رسمي 7455 • أثر مباشر 100%",
    },
    welcome: {
      title: "مرحباً بكم في منظمة سالم كنعان الخيرية (SCCO)",
      intro: "مسجلة قانونياً في إثيوبيا تحت رقم التسجيل 7455. يركز عملنا الميداني الحالي على الأمهات والأطفال الأكثر هشاشة في بولي بلبلا، ووريدا 12، أديس أبابا، بالتعاون الوثيق مع مكتب شؤون المرأة والطفل المحلي.",
      coreValuesHeading: "ركائزنا الأساسية: الثقة • الإيمان • المحبة",
      values: {
        trustTitle: "الثقة (Trust)",
        trustDesc: "بناء علاقات شفافة وموثوقة ودائمة مع مجتمعنا والسلطات والشركاء المانحين.",
        faithTitle: "الإيمان (Faith)",
        faithDesc: "الإيمان الراسخ بغد أفضل والعمل الدؤوب لتحويل الأمل إلى اكتفاء ذاتي وقوة حقيقية.",
        loveTitle: "المحبة (Love)",
        loveDesc: "التعامل مع كل أم وطفل وأسرة برحمة عميقة وإنسانية تصون الكرامة.",
      },
    },
    activities: {
      heading: "برامجنا ومشاريعنا",
      subheading: "خلق مسارات مستدامة تنقل الأسر من الفقر والتسول إلى الاعتماد على الذات والكرامة الإنسانية.",
      viewAll: "عرض كافة البرامج الخمسة",
      learnMore: "معرفة المزيد",
      supportThis: "ادعم هذا البرنامج",
      currentFocusTitle: "تركيزنا الحالي",
      currentFocusDesc: "تعطي المنظمة الأولوية حالياً للأمهات اللاتي يربين أطفالهن بمفردهن والأمهات اللاتي يعتمدن على التسول مع أطفالهن. نعمل على معالجة التحديات التي تبقي الأسر محاصرة في الفقر من خلال الدمج بين رعاية الأطفال، والتعليم، وتنمية المهارات، وفرص العمل، ودعم سبل العيش.",
      philosophyTitle: "من المساعدة إلى التمكين",
      philosophyDesc: "نؤمن بأن التغيير المستدام ينبع من خلق الفرص الحقيقية—وليس فقط بتقديم المساعدات المؤقتة.",
      items: {
        childcareTitle: "رعاية الأطفال وحمايتهم",
        childcareDesc: "توفير رعاية آمنة ومغذية للأطفال الصغار أثناء سعي أمهاتهم للعمل وتأمين سبل العيش الكريمة.",
        educationTitle: "دعم التعليم",
        educationDesc: "دعم الأطفال في سن الدراسة للوصول إلى مقاعد التعليم والعودة إليها والاستمرار فيها.",
        economicEmpowermentTitle: "التمكين الاقتصادي للمرأة",
        economicEmpowermentDesc: "تقديم التدريب المهني والمهارات الحياتية وربط النساء بفرص العمل والأنشطة المدرة للدخل المستدام.",
        womenProtectionTitle: "حماية المرأة",
        womenProtectionDesc: "دعم النساء الأكثر ضعفاً والمساهمة الفاعلة في الوقاية من العنف الموجه ضد المرأة.",
        youthCommunityTitle: "دعم الشباب والمجتمع",
        youthCommunityDesc: "دعم الشباب والمسنين وذوي الإعاقة من خلال مسارات تؤدي إلى استقلالية وكرامة أكبر.",
        // legacy aliases
        foodAidTitle: "رعاية الأطفال وحمايتهم",
        foodAidDesc: "توفير رعاية آمنة ومغذية للأطفال الصغار أثناء سعي أمهاتهم للعمل.",
        maternalTitle: "التمكين الاقتصادي للمرأة",
        maternalDesc: "تقديم التدريب المهني وربط النساء بفرص العمل والأنشطة المدرة للدخل.",
        childWelfareTitle: "دعم التعليم ورعاية الطفل",
        childWelfareDesc: "دعم الأطفال في سن الدراسة للوصول إلى التعليم والاستمرار فيه.",
      },
    },
    about: {
      headerTitle: "عن منظمة سالم كنعان الخيرية (SCCO)",
      intro: "منظمة سالم كنعان الخيرية (SCCO) هي منظمة خيرية إثيوبية أهلية، يقودها مجلس إدارة، مكرسة لحماية الأطفال المعرضين للخطر، وتمكين المرأة، ودعم الأفراد والأسر المتأثرة بالفقر والهشاشة الاجتماعية.",
      regNotice: "مسجلة قانونياً في إثيوبيا تحت رقم التسجيل 7455. يركز عملنا الحالي على الأمهات والأطفال الأكثر ضعفاً في بولي بلبلا، ووريدا 12، أديس أبابا، بالتعاون الوثيق مع مكتب شؤون المرأة والطفل المحلي.",
      visionTitle: "رؤيتنا",
      visionDesc: "مجتمع يتمتع فيه كل طفل بالحماية، وتتاح فيه لكل أم فرصة الاعتماد على الذات، ولا تضطر فيه أي أسرة للاعتماد على التسول من أجل البقاء.",
      missionTitle: "رسالتنا",
      missionDesc: "حماية الأطفال المعرضين للخطر، وتمكين المرأة، وتقوية الروابط الأسرية، وخلق مسارات مستدامة تنقل من الفقر وتسول الشوارع نحو الاعتماد على الذات والكرامة.",
      currentFocusTitle: "تركيزنا الحالي",
      currentFocusDesc: "تعطي المنظمة الأولوية حالياً للأمهات اللاتي يربين أطفالهن بمفردهن والأمهات اللاتي يعتمدن على التسول، مع أطفالهن. نعمل على معالجة التحديات التي تبقي الأسر محاصرة في الفقر من خلال الدمج بين رعاية الأطفال، والتعليم، وتنمية المهارات، وفرص التوظيف، ودعم سبل العيش.",
      philosophyTitle: "من المساعدة إلى التمكين",
      philosophyDesc: "نؤمن بأن التغيير المستدام ينبع من خلق الفرص الحقيقية—وليس فقط تقديم المساعدات المؤقتة.",
      impactTitle: "أثرنا على أرض الواقع",
      impactDesc: "من خلال التعاون مع السلطات المحلية، قامت المنظمة بتحديد مجموعة أولية مكونة من:",
      impactMothers: "150 أماً",
      impactChildren: "318 طفلاً",
      impactEducation: "38 طفلاً تم دعمهم للوصول إلى التعليم",
      impactNote: "سيستمر أثرنا الإنساني في النمو مع توسع برامجنا وشراكاتنا.",
      futureTitle: "مستقبلنا وتطلعاتنا",
      futureDesc: "تهدف المنظمة إلى توسيع برامجها في جميع أنحاء أديس أبابا، ومع مرور الوقت، في كافة أرجاء إثيوبيا وقارة إفريقيا. هدفنا طويل الأمد هو مساعدة الأمهات على بناء سبل عيش مستدامة، وحماية الأطفال من قسوة حياة الشوارع، والمساهمة الفاعلة في الحد من حلقة الفقر والتسول وإنهائها تماماً.",
      workWithUsTitle: "اعمل معنا وكن شريكاً في التغيير",
      workWithUsDesc: "يتطلب التغيير المستدام شراكة حقيقية. نرحب بالتعاون مع المؤسسات الحكومية، والمنظمات غير الحكومية، والمنظمات الدولية، والشركات، وشركاء التنمية، والمانحين، والمتطوعين، والأفراد الذين يشاركوننا الالتزام بحماية الأطفال وتمكين الأسر الهشة.",
      workWithUsCall: "احمِ طفلاً. مكّن أماً. غيّر مصير أسرة.",
      coreValuesTitle: "قيمنا الجوهرية: الثقة • الإيمان • المحبة",
      locationNote: "المقر الميداني: أديس أبابا، إثيوبيا – بولي بلبلا، ووريدا 12، نعمل مباشرة مع الأسر على الأرض.",
    },
    donations: {
      headerTitle: "ادعم قضيتنا واصنع فارقاً حقيقياً",
      intro: "تبرعك يفتح مساراً مستداماً من التسول إلى القوة والاكتفاء الذاتي. ساعدنا على حماية الأطفال وتمكين الأمهات وتأهيل الأسر في بولي بلبلا، أديس أبابا.",
      waysToHelpTitle: "طرق المساهمة والمساعدة",
      monetaryTitle: "التبرعات المالية المباشرة",
      monetaryDesc: "تُخصص المساهمات لتمويل مراكز رعاية الأطفال، وحقائب التعليم، ومعدات التدريب المهني، والمواد الغذائية للأسر.",
      sponsorTitle: "كفالة أم وطفلها",
      sponsorDesc: "الكفالة المستمرة تضمن للطفل استمرار تعليمه وتتيح لأمه التدريب المهني حتى تصل إلى الاستقلال المالي والكرامة.",
      volunteerTitle: "نشر الرسالة والتطوع",
      volunteerDesc: "تطوع بخبراتك أو انشر رسالتنا لتوسيع مظلة الدعم والوصول إلى المزيد من الأسر المحتاجة.",
      secureDonationTitle: "بوابة التبرع الإلكتروني الآمن",
      frequency: {
        oneTime: "تبرع لمرة واحدة",
        monthly: "دعم شهري مستمر",
      },
      customAmount: "مبلغ مخصص",
      paymentMethods: {
        card: "البطاقة الائتمانية / فيزا / ماستركارد",
        telebirr: "تيليبير / بنك إثيوبيا التجاري",
        paypal: "باي بال PayPal",
        bank: "تحويل بنكي مباشر",
      },
      cardNumber: "رقم البطاقة",
      expiry: "الشهر / السنة",
      cvc: "رمز الأمان CVC",
      nameOnCard: "الاسم على البطاقة",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      dedicationOptional: "إهداء التبرع أو صدقة جارية عن شخص عزيز (اختياري)",
      anonymousCheckbox: "أرغب في أن يكون تبرعي مجهول الهوية",
      submitDonation: "إتمام التبرع الآمن الآن",
      processing: "جارٍ معالجة التبرع بأمان...",
      successMessage: "شكراً لك من صميم القلب! تبرعك يغير حياة الأمهات والأطفال في أديس أبابا مباشرة.",
      receiptTitle: "سند التبرع الرسمي وشهادة المساهمة",
      downloadReceipt: "تحميل السند (PDF)",
      printReceipt: "طباعة الشهادة الرسمية",
      close: "إغلاق",
    },
    gallery: {
      title: "معرض الصور والأثر الميداني",
      subtitle: "لمحات حية من التدريب المهني، ورعاية الأطفال، وتوزيع الدعم في بولي بلبلا، أديس أبابا.",
      filterAll: "كافة الصور",
      filterChildcare: "رعاية الأطفال",
      filterEducation: "دعم التعليم",
      filterWomen: "تمكين المرأة",
      filterYouth: "الشباب والمجتمع",
      filterCommunity: "الأثر الميداني",
      attachPhotoBtn: "إضافة صورة جديدة",
      modalTitle: "إضافة صورة لمعرض المنظمة",
      photoTitleInput: "عنوان الصورة",
      categoryInput: "تصنيف البرنامج",
      descInput: "الوصف وسياق الأثر",
      chooseFile: "اختيار صورة من الجهاز",
      dragDropText: "أو اسحب وأفلت ملف الصورة هنا (JPG, PNG)",
      uploadSubmit: "حفظ في المعرض الرسمي",
      cancel: "إلغاء",
      emptyText: "لا توجد صور في هذا التصنيف حالياً.",
      filterFood: "رعاية الأطفال والغذاء",
      filterMaternal: "تمكين المرأة",
    },
    contact: {
      headerTitle: "اتصل بمنظمة سالم كنعان الخيرية (SCCO)",
      intro: "نرحب بالشراكات مع المؤسسات والمنظمات والأفراد في كل أنحاء العالم. تواصل معنا للتعاون أو لزيارة مركزنا الميداني في أديس أبابا.",
      addressTitle: "العنوان والمقر الميداني",
      addressVal: "أديس أبابا، إثيوبيا – بولي بلبلا، ووريدا 12",
      phoneTitle: "أرقام الهاتف المباشرة",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "واتساب المباشر",
      whatsappVal: "+251932200964",
      telegramTitle: "قناة تيليجرام",
      telegramVal: "@canaan09",
      hoursTitle: "ساعات العمل",
      hoursVal: "الإثنين – السبت: 8:30 صباحاً – 5:30 مساءً (توقيت شرق إفريقيا)",
      emailTitle: "البريد الإلكتروني الرسمي",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "الموقع الإلكتروني الرسمي",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "تابعونا على شبكات التواصل",
      closingNote: "«من الشارع إلى القوة والتمكين!» احمِ طفلاً. مكّن أماً. غيّر مصير أسرة.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        subject: "الموضوع",
        purpose: "الغرض من التواصل",
        purposeGeneral: "استفسار عام",
        purposeVolunteer: "التطوع والتعاون الميداني",
        purposePartnership: "شراكة مؤسسية أو غير ربحية",
        purposeDonation: "استفسار عن التبرع وكفالة البرامج",
        message: "رسالتك",
        sendBtn: "إرسال الرسالة",
        successMsg: "تم إرسال رسالتك بنجاح. سيتواصل معك فريقنا في بولي بلبلا، أديس أبابا قريباً.",
      },
    },
    admin: {
      dashboardTitle: "بوابة الإدارة والمتابعة",
      portalSubtitle: "إدارة معرض الصور، ومراجعة الرسائل الواردة، ومتابعة سجلات التبرعات.",
      totalRaised: "إجمالي التبرعات المحصلة",
      totalDonors: "إجمالي المتبرعين",
      recentDonations: "سجل التبرعات الحديثة",
      messagesReceived: "الرسائل والاستفسارات الواردة",
      exportCsv: "تصدير إلى ملف CSV",
      donorName: "اسم المتبرع",
      amount: "المبلغ",
      method: "طريقة الدفع",
      date: "التاريخ",
      status: "الحالة",
      actions: "الإجراءات",
      galleryManage: "إدارة صور المعرض",
      delete: "حذف",
    },
    footer: {
      rights: "منظمة سالم كنعان الخيرية (SCCO). جميع الحقوق محفوظة.",
      taxExempt: "منظمة خيرية إثيوبية أهلية مسجلة رسمياً تحت رقم 7455.",
      quickLinks: "روابط سريعة",
      ethiopiaOffice: "أديس أبابا، إثيوبيا – بولي بلبلا، ووريدا 12",
    },
  },
  am: {
    orgName: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO)",
    motto: "“ከጎዳና ወደ ጥንካሬ!”",
    tagline: "እናቶችን ማብቃት። ህፃናትን መጠበቅ። ክብር ያለው የወደፊት ህይወት መገንባት።",
    charitySub: "በቦርድ የሚመራ የኢትዮጵያ ሀገር በቀል የበጎ አድራጎት ድርጅት • የምዝገባ ቁጥር 7455",
    regNumber: "በኢትዮጵያ በህጋዊ መንገድ የተመዘገበ • የምዝገባ ቁጥር 7455",
    locationFocus: "አዲስ አበባ፣ ቦሌ ቡልቡላ፣ ወረዳ 12 (ከአካባቢው ሴቶችና ህፃናት መምሪያ ጋር በመተባበር)",
    nav: {
      home: "ዋና ገጽ",
      aboutUs: "ስለ እኛ",
      activities: "5ቱ ፕሮግራሞቻችን",
      donations: "የልገሳ ድጋፍ",
      gallery: "የፎቶ ማህደር",
      contactUs: "ያግኙን",
      adminPanel: "የአስተዳዳሪ ክፍል",
      donateNow: "አሁኑኑ ይለግሱ",
    },
    hero: {
      heading: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO)",
      subheading: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO) ተጋላጭ የሆኑ ህፃናትን ለመጠበቅ፣ ሴቶችን ለማብቃት እና በድህነት የተጎዱ ግለሰቦችንና ቤተሰቦችን ለመደገፍ ቆርጦ የተነሳ በቦርድ የሚመራ የኢትዮጵያ የበጎ አድራጎት ድርጅት ነው።",
      mottoBanner: "“ከጎዳና ወደ ጥንካሬ!”",
      taglineBanner: "እናቶችን ማብቃት። ህፃናትን መጠበቅ። ክብር ያለው የወደፊት ህይወት መገንባት።",
      donateButton: "አሁኑኑ ይለግሱ",
      discoverPrograms: "5ቱን ፕሮግራሞቻችንን ይመልከቱ",
      photoGallery: "የስራዎቻችንን ፎቶዎች ይመልከቱ",
      statMothers: "150 እናቶች ተለይተዋል",
      statChildren: "318 ህፃናት በጥበቃ ስር",
      statEducation: "38 ህፃናት ወደ ትምህርት ገብተዋል",
      statTransparency: "ምዝገባ ቁጥር 7455 • 100% ቀጥተኛ ተፅዕኖ",
    },
    welcome: {
      title: "እንኳን ወደ ሳሌም ከነዓን የበጎ አድራጎት ድርጅት በደህና መጡ",
      intro: "SCCO በኢትዮጵያ በህጋዊ መንገድ በምዝገባ ቁጥር 7455 የተመዘገበ ሲሆን፣ አሁን ላይ በአዲስ አበባ ቦሌ ቡልቡላ ወረዳ 12 ከአካባቢው ሴቶችና ህፃናት ጉዳይ ጽህፈት ቤት ጋር በመተባበር ተጋላጭ በሆኑ እናቶችና ህፃናት ላይ በትኩረት እየሰራ ይገኛል።",
      coreValuesHeading: "መሰረታዊ እሴቶቻችን፡ እምነት • ተስፋ • ፍቅር",
      values: {
        trustTitle: "እምነት እና ታማኝነት",
        trustDesc: "ከማህበረሰቡ፣ ከመንግስት አካላት እና ከለጋሾቻችን ጋር ግልጽ እና አስተማማኝ ግንኙነት መፍጠር።",
        faithTitle: "ተስፋ እና ፅናት",
        faithDesc: "የተሻለ ብሩህ ቀን እንደሚመጣ በማመን ተስፋን ወደ ዘላቂ ራስን መቻልና ጥንካሬ መለወጥ።",
        loveTitle: "እውነተኛ ፍቅር",
        loveDesc: "እያንዳንዱን እናት፣ ህፃን እና ቤተሰብ በሙሉ ሰብዓዊ አክብሮት፣ ርህራሄና ቅንነት ማገልገል።",
      },
    },
    activities: {
      heading: "ዋና ዋና ፕሮግራሞቻችን",
      subheading: "ከድህነትና ከጎዳና ልመና ወደ ራስን መቻልና ክብር የሚያሸጋግሩ ዘላቂ መንገዶችን መፍጠር።",
      viewAll: "ሁሉንም 5 ፕሮግራሞች ይመልከቱ",
      learnMore: "ተጨማሪ ያንብቡ",
      supportThis: "ይህንን ፕሮግራም ይደግፉ",
      currentFocusTitle: "የአሁኑ ትኩረታችን",
      currentFocusDesc: "ድርጅታችን በአሁኑ ወቅት ብቻቸውን ልጆቻቸውን የሚያሳድጉ እናቶችን እና በልመና የሚተዳደሩ እናቶችን ከልጆቻቸው ጋር ቅድሚያ ሰጥቶ ይደግፋል። የህፃናት እንክብካቤን፣ ትምህርትን፣ የክህሎት ስልጠናን፣ የስራ እድሎችን እና የገቢ ማስገኛ ድጋፎችን በማጣመር ቤተሰቦችን ከድህነት ለማውጣት እንሰራለን።",
      philosophyTitle: "ከጊዜያዊ እርዳታ ወደ ዘላቂ ማብቃት",
      philosophyDesc: "ዘላቂ ለውጥ የሚመጣው ጊዜያዊ እርዳታ በመስጠት ብቻ ሳይሆን እውነተኛ እድሎችን በመፍጠር እንደሆነ እናምናለን።",
      items: {
        childcareTitle: "የህፃናት እንክብካቤ እና ጥበቃ",
        childcareDesc: "እናቶች የስራ እና የገቢ ማስገኛ እድሎችን በሚከታተሉበት ወቅት ለህፃናት ልጆቻቸው ደህንነቱ የተጠበቀ እንክብካቤ መስጠት።",
        educationTitle: "የትምህርት ድጋፍ",
        educationDesc: "የትምህርት እድሜ ላይ የደረሱ ተጋላጭ ህፃናት ትምህርታቸውን እንዲጀምሩ፣ እንዲቀጥሉ እና እንዳያቋርጡ መደገፍ።",
        economicEmpowermentTitle: "የሴቶች ኢኮኖሚያዊ ማብቃት",
        economicEmpowermentDesc: "የሙያ እና የህይወት ክህሎት ስልጠናዎችን በመስጠት ሴቶችን ከስራ እና ገቢ ማስገኛ እድሎች ጋር ማገናኘት።",
        womenProtectionTitle: "የሴቶች ጥበቃ",
        womenProtectionDesc: "ተጋላጭ የሆኑ ሴቶችን መደገፍ እና በሴቶች ላይ የሚደርሱ ጥቃቶችን ለመከላከል የበኩሉን ድርሻ መወጣት።",
        youthCommunityTitle: "የወጣቶች እና የማህበረሰብ ድጋፍ",
        youthCommunityDesc: "ተጋላጭ ወጣቶችን፣ አረጋውያንን እና አካል ጉዳተኞችን ራሳቸውን ችለው በክብር እንዲኖሩ መደገፍ።",
        foodAidTitle: "የህፃናት እንክብካቤ እና ጥበቃ",
        foodAidDesc: "እናቶች ስራ በሚሰሩበት ጊዜ ለህፃናት አስተማማኝ እንክብካቤ እና የተመጣጠነ ምግብ ማቅረብ።",
        maternalTitle: "የሴቶች ኢኮኖሚያዊ ማብቃት",
        maternalDesc: "የሙያ ስልጠና በመስጠት እናቶችን ከገቢ ማስገኛ ስራዎች ጋር ማስተሳሰር።",
        childWelfareTitle: "የትምህርት እና የህፃናት ጥበቃ",
        childWelfareDesc: "ህፃናት ትምህርታቸውን በደስታ እንዲቀጥሉ የትምህርት ቤት ቁሳቁሶችን ማሟላት።",
      },
    },
    about: {
      headerTitle: "ስለ ሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO)",
      intro: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO) ተጋላጭ የሆኑ ህፃናትን ለመጠበቅ፣ ሴቶችን ለማብቃት እና በድህነት የተጎዱ ግለሰቦችንና ቤተሰቦችን ለመደገፍ የተቋቋመ በቦርድ የሚመራ የኢትዮጵያ የበጎ አድራጎት ድርጅት ነው።",
      regNotice: "SCCO በኢትዮጵያ በህጋዊ መንገድ በምዝገባ ቁጥር 7455 የተመዘገበ ነው። ስራችን በአሁኑ ወቅት በአዲስ አበባ ቦሌ ቡልቡላ ወረዳ 12 ከአካባቢው ሴቶችና ህፃናት መምሪያ ጋር በመተባበር ይከናወናል።",
      visionTitle: "ራዕያችን",
      visionDesc: "እያንዳንዱ ህፃን የተጠበቀበት፣ እያንዳንዷ እናት ራሷን የምትችልበት እና ማንም ቤተሰብ በልመና ላይ እንዳይመሰረት የተደረገበት ማህበረሰብ ማየት።",
      missionTitle: "ተልዕኳችን",
      missionDesc: "ተጋላጭ ህፃናትን መጠበቅ፣ ሴቶችን ማብቃት፣ ቤተሰቦችን ማጠናከር እና ከድህነትና ከጎዳና ልመና ወደ ራስን መቻልና ክብር የሚያሸጋግሩ ዘላቂ መንገዶችን መፍጠር።",
      currentFocusTitle: "የአሁኑ ትኩረታችን",
      currentFocusDesc: "ብቻቸውን ልጆቻቸውን የሚያሳድጉ እናቶችን እና በልመና የሚተዳደሩ እናቶችን ከልጆቻቸው ጋር ቅድሚያ በመስጠት የህፃናት ማቆያ፣ ትምህርት፣ ስልጠና እና የስራ እድሎችን እናመቻቻለን።",
      philosophyTitle: "ከጊዜያዊ እርዳታ ወደ ዘላቂ ማብቃት",
      philosophyDesc: "ዘላቂ ለውጥ የሚመጣው ጊዜያዊ ድጋፍ ከመስጠት ባለፈ እውነተኛ እድሎችን በማመቻቸት ነው።",
      impactTitle: "የእስካሁኑ ተጨባጭ ተፅዕኖ",
      impactDesc: "ከአካባቢው አስተዳደር ጋር በመተባበር ድርጅቱ የመጀመሪያዎቹን ተረጂዎች ለይቷል፡",
      impactMothers: "150 እናቶች",
      impactChildren: "318 ህፃናት",
      impactEducation: "38 ህፃናት የትምህርት እድል አግኝተዋል",
      impactNote: "ስራችን እና አጋርነታችን እየሰፋ በሄደ ቁጥር የተደጋፊዎች ቁጥር እያደገ ይቀጥላል።",
      futureTitle: "የወደፊት እቅዳችን",
      futureDesc: "ድርጅቱ ፕሮግራሞቹን በመላው አዲስ አበባ፣ በሂደትም በመላው ኢትዮጵያ እና አፍሪካ ለማስፋፋት ያለመ ነው። ዋናው አላማችን እናቶች ዘላቂ ኑሮ እንዲገነቡ መርዳት፣ ህፃናትን ከመከራ መጠበቅ እና የልመናን አዙሪት ለአንዴና ለመጨረሻ ጊዜ ማስቆም ነው።",
      workWithUsTitle: "አብረውን ይስሩ",
      workWithUsDesc: "ዘላቂ ለውጥ አጋርነትን ይጠይቃል። ከመንግስት፣ ከአለም አቀፍ ድርጅቶች፣ ከለጋሾች፣ ከበጎ ፈቃደኞች እና ህፃናትንና እናቶችን ለመርዳት ቁርጠኛ ከሆኑ ግለሰቦች ጋር በጋራ ለመስራት ዝግጁ ነን።",
      workWithUsCall: "ህፃንን ይጠብቁ። እናትን ያብቁ። ቤተሰብን ይለውጡ።",
      coreValuesTitle: "መርሆዎቻችን፡ እምነት • ተስፋ • ፍቅር",
      locationNote: "አድራሻ፡ አዲስ አበባ፣ ኢትዮጵያ – ቦሌ ቡልቡላ፣ ወረዳ 12።",
    },
    donations: {
      headerTitle: "ስራችንን ይደግፉ እና ህይወትን ይለውጡ",
      intro: "ልገሳዎ ህፃናትን ከጎዳና በመታደግ እናቶችን በሙያ አብቅቶ ራሳቸውን እንዲችሉ ያደርጋል።",
      waysToHelpTitle: "የመርጃ መንገዶች",
      monetaryTitle: "ቀጥታ የገንዘብ ድጋፍ",
      monetaryDesc: "ለህፃናት ማቆያ፣ ለትምህርት ቁሳቁሶች እና ለእናቶች የሙያ ስልጠና የሚውል የገንዘብ ድጋፍ ያድርጉ።",
      sponsorTitle: "እናትን ወይም ህፃንን መደገፍ",
      sponsorDesc: "ቋሚ ወርሃዊ ድጋፍ በማድረግ የአንድን ህፃን ትምህርት እና የእናቱን ስልጠና ይደግፉ።",
      volunteerTitle: "በበጎ ፈቃደኝነት መሳተፍ",
      volunteerDesc: "ሙያዎትን እና ጊዜዎትን በማካፈል በስልጠና እና በእርዳታ ስራዎቻችን አብረውን ያገልግሉ።",
      secureDonationTitle: "አስተማማኝ የኤሌክትሮኒክስ ልገሳ",
      frequency: {
        oneTime: "የአንድ ጊዜ ልገሳ",
        monthly: "ወርሃዊ ቋሚ ድጋፍ",
      },
      customAmount: "የሚፈልጉትን የገንዘብ መጠን ያስገቡ",
      paymentMethods: {
        card: "ክሬዲት / ዴቢት ካርድ",
        telebirr: "ቴሌብር / ሲቢኢ ብር (Telebirr / CBE Birr)",
        paypal: "ፔይፓል (PayPal)",
        bank: "የኢትዮጵያ ንግድ ባንክ (CBE)",
      },
      cardNumber: "የካርድ ቁጥር",
      expiry: "የሚያበቃበት ቀን",
      cvc: "ሲቪሲ ኮድ",
      nameOnCard: "የካርዱ ባለቤት ስም",
      email: "የኢሜይል አድራሻ",
      phone: "ስልክ ቁጥር",
      dedicationOptional: "ልገሳውን በሌላ ሰው ስም ለማድረግ (አማራጭ)",
      anonymousCheckbox: "ስሜ በይፋ እንዳይጠቀስ",
      submitDonation: "ልገሳውን አጠናቅቅ",
      processing: "በማከናወን ላይ...",
      successMessage: "ከልብ እናመሰግናለን! ድጋፍዎ እናቶችንና ህፃናትን በቀጥታ ያግዛል።",
      receiptTitle: "ኦፊሴላዊ የልገሳ ደረሰኝ",
      downloadReceipt: "ደረሰኝ አውርድ",
      printReceipt: "ደረሰኝ አትም",
      close: "ዝጋ",
    },
    gallery: {
      title: "የሜዳ ላይ ስራዎች የፎቶ ማህደር",
      subtitle: "በቦሌ ቡልቡላ አዲስ አበባ የሚከናወኑትን የስልጠና፣ የህፃናት እንክብካቤ እና ድጋፍ ስራዎች በፎቶ ይመልከቱ።",
      filterAll: "ሁሉም ፎቶዎች",
      filterChildcare: "የህፃናት እንክብካቤ",
      filterEducation: "የትምህርት ድጋፍ",
      filterWomen: "የእናቶች ማብቃት",
      filterYouth: "የወጣቶች ድጋፍ",
      filterCommunity: "የማህበረሰብ አገልግሎት",
      attachPhotoBtn: "አዲስ ፎቶ ጨምር",
      modalTitle: "አዲስ ፎቶ ይስቀሉ",
      photoTitleInput: "የፎቶው ርዕስ",
      categoryInput: "የፕሮግራም ምድብ",
      descInput: "የፎቶው ማብራሪያ",
      chooseFile: "ፎቶ ይምረጡ",
      dragDropText: "ወደዚህ ይጎትቱ ወይም ይምረጡ",
      uploadSubmit: "ወደ ማህደሩ አስገባ",
      cancel: "ይቅር",
      emptyText: "በዚህ ምድብ የተመዘገበ ፎቶ የለም።",
      filterFood: "የህፃናት እንክብካቤ",
      filterMaternal: "የሴቶች ማብቃት",
    },
    contact: {
      headerTitle: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅትን ያግኙ",
      intro: "ከድርጅቶች፣ ማህበራት እና ግለሰቦች ጋር በትብብር ለመስራት በደስታ እንቀበላለን። ቢሮአችንን ይጎብኙ ወይም በቀጥታ ይደውሉልን።",
      addressTitle: "አድራሻ እና ቢሮ",
      addressVal: "አዲስ አበባ፣ ኢትዮጵያ – ቦሌ ቡልቡላ፣ ወረዳ 12",
      phoneTitle: "ስልክ ቁጥሮች",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "ቀጥታ ዋትስአፕ",
      whatsappVal: "+251932200964",
      telegramTitle: "ቴሌግራም ቻናል",
      telegramVal: "@canaan09",
      hoursTitle: "የስራ ሰዓት",
      hoursVal: "ከሰኞ – ቅዳሜ: ከጠዋቱ 2:30 – ከሰዓት 11:30",
      emailTitle: "ኢሜይል",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "ድረ-ገጽ",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "በማህበራዊ ሚዲያ ይከታተሉን",
      closingNote: "“ከጎዳና ወደ ጥንካሬ!” ህፃንን ይጠብቁ። እናትን ያብቁ። ቤተሰብን ይለውጡ።",
      form: {
        name: "ሙሉ ስም",
        email: "ኢሜይል",
        phone: "ስልክ ቁጥር",
        subject: "ርዕስ",
        purpose: "የመልእክቱ ዓላማ",
        purposeGeneral: "አጠቃላይ ጥያቄ",
        purposeVolunteer: "የበጎ ፈቃደኝነት",
        purposePartnership: "ተቋማዊ አጋርነት",
        purposeDonation: "የልገሳ ድጋፍ",
        message: "መልእክት",
        sendBtn: "መልእክቱን ላክ",
        successMsg: "መልእክትዎ ደርሷል። ቡድናችን በቅርቡ ምላሽ ይሰጣል።",
      },
    },
    admin: {
      dashboardTitle: "የአስተዳዳሪ የመቆጣጠሪያ ዳሽቦርድ",
      portalSubtitle: "የልገሳዎች፣ የፎቶዎች እና የመልእክቶች አስተዳደር",
      totalRaised: "አጠቃላይ የተሰበሰበ ልገሳ",
      totalDonors: "አጠቃላይ ለጋሾች",
      recentDonations: "የቅርብ ጊዜ ልገሳዎች",
      messagesReceived: "የደረሱ መልእክቶች",
      exportCsv: "ወደ CSV አውርድ",
      donorName: "የለጋሽ ስም",
      amount: "የገንዘብ መጠን",
      method: "የክፍያ መንገድ",
      date: "ቀን",
      status: "ሁኔታ",
      actions: "እርምጃዎች",
      galleryManage: "የፎቶ ማህደር አስተዳደር",
      delete: "ሰርዝ",
    },
    footer: {
      rights: "የሳሌም ከነዓን የበጎ አድራጎት ድርጅት (SCCO)። መብቱ በህግ የተጠበቀ ነው።",
      taxExempt: "በኢትዮጵያ በህግ የተመዘገበ ሀገር በቀል የበጎ አድራጎት ድርጅት • ምዝገባ ቁጥር 7455።",
      quickLinks: "ፈጣን ማገናኛዎች",
      ethiopiaOffice: "አዲስ አበባ፣ ኢትዮጵያ – ቦሌ ቡልቡላ፣ ወረዳ 12",
    },
  },
  es: {
    orgName: "ORGANIZACIÓN BENÉFICA SALEM CANAAN (SCCO)",
    motto: "“¡De la Calle a la Fortaleza!”",
    tagline: "Empoderando Madres. Protegiendo Niños. Construyendo Futuros Dignos.",
    charitySub: "ORGANIZACIÓN BENÉFICA INDÍGENA ETÍOPE • REG. N.º 7455",
    regNumber: "Registrada legalmente en Etiopía bajo el Registro N.º 7455",
    locationFocus: "Bole Bulbula, Woreda 12, Adís Abeba, en colaboración con la Oficina de Asuntos de la Mujer y la Infancia",
    nav: {
      home: "Inicio",
      aboutUs: "Sobre Nosotros",
      activities: "Nuestros 5 Programas",
      donations: "Donaciones",
      gallery: "Galería de Fotos",
      contactUs: "Contacto",
      adminPanel: "Panel Admin",
      donateNow: "Donar Ahora",
    },
    hero: {
      heading: "ORGANIZACIÓN BENÉFICA SALEM CANAAN (SCCO)",
      subheading: "SCCO es una organización benéfica etíope autóctona dedicada a proteger a los niños vulnerables, empoderar a las mujeres y apoyar a las familias afectadas por la pobreza y la exclusión social.",
      mottoBanner: "“¡De la Calle a la Fortaleza!”",
      taglineBanner: "Empoderando Madres. Protegiendo Niños. Construyendo Futuros Dignos.",
      donateButton: "Donar Ahora",
      discoverPrograms: "Descubrir Nuestros 5 Programas",
      photoGallery: "Ver Fotos de Impacto",
      statMothers: "150 Madres Identificadas",
      statChildren: "318 Niños Protegidos",
      statEducation: "38 Niños en la Escuela",
      statTransparency: "Reg. 7455 • 100% Impacto Directo",
    },
    welcome: {
      title: "Bienvenidos a Salem Canaan Charity Organization (SCCO)",
      intro: "SCCO está legalmente registrada en Etiopía bajo el N.º 7455. Nuestro trabajo actual se centra en madres y niños en Bole Bulbula, Woreda 12, Adís Abeba.",
      coreValuesHeading: "Nuestros Pilares: Confianza • Fe • Amor",
      values: {
        trustTitle: "Confianza",
        trustDesc: "Relaciones transparentes con nuestra comunidad y donantes.",
        faithTitle: "Fe",
        faithDesc: "Transformando la esperanza en autosuficiencia tangible.",
        loveTitle: "Amor",
        loveDesc: "Tratando a cada persona con profunda empatía y dignidad humana.",
      },
    },
    activities: {
      heading: "Nuestros Programas",
      subheading: "Creando caminos sostenibles desde la pobreza hacia la dignidad y la autosuficiencia.",
      viewAll: "Ver los 5 Programas",
      learnMore: "Saber Más",
      supportThis: "Apoyar este Programa",
      currentFocusTitle: "Nuestro Enfoque Actual",
      currentFocusDesc: "Priorizamos a madres que crían solas a sus hijos y a madres que dependen de la mendicidad, combinando cuidado infantil, educación, formación profesional y apoyo a medios de vida.",
      philosophyTitle: "De la Asistencia al Empoderamiento",
      philosophyDesc: "Creemos que el cambio sostenible surge de generar oportunidades reales, no solo de ayuda temporal.",
      items: {
        childcareTitle: "Cuidado y Protección Infantil",
        childcareDesc: "Cuidado seguro para niños pequeños mientras sus madres trabajan y buscan sustento.",
        educationTitle: "Apoyo Educativo",
        educationDesc: "Apoyo para que niños en edad escolar accedan y permanezcan en la educación.",
        economicEmpowermentTitle: "Empoderamiento Económico de la Mujer",
        economicEmpowermentDesc: "Capacitación vocacional y conexión con empleo y actividades generadoras de ingresos.",
        womenProtectionTitle: "Protección de la Mujer",
        womenProtectionDesc: "Apoyo a mujeres vulnerables y prevención activa de la violencia de género.",
        youthCommunityTitle: "Apoyo a Jóvenes y Comunidad",
        youthCommunityDesc: "Caminos de independencia para jóvenes, adultos mayores y personas con discapacidad.",
        foodAidTitle: "Cuidado y Protección Infantil",
        foodAidDesc: "Cuidado infantil y nutrición esencial para madres que trabajan.",
        maternalTitle: "Empoderamiento Económico",
        maternalDesc: "Capacitación vocacional y fomento de microemprendimientos para madres.",
        childWelfareTitle: "Apoyo Educativo Infantil",
        childWelfareDesc: "Matrículas, libros y uniformes para niños vulnerables.",
      },
    },
    about: {
      headerTitle: "Sobre Salem Canaan Charity Organization (SCCO)",
      intro: "Salem Canaan Charity Organization (SCCO) es una organización benéfica etíope autóctona que protege a niños y empodera a mujeres vulnerables en Adís Abeba.",
      regNotice: "Registrada en Etiopía bajo el Registro N.º 7455. Trabajamos en Bole Bulbula, Woreda 12, Adís Abeba.",
      visionTitle: "Nuestra Visión",
      visionDesc: "Una sociedad donde cada niño esté protegido, cada madre sea autosuficiente y ninguna familia dependa de la mendicidad.",
      missionTitle: "Nuestra Misión",
      missionDesc: "Proteger niños vulnerables, empoderar mujeres, fortalecer familias y abrir caminos sostenibles hacia la dignidad.",
      currentFocusTitle: "Nuestro Enfoque Actual",
      currentFocusDesc: "Priorizamos a madres solteras y madres en situación de mendicidad, combinando guardería, educación y trabajo.",
      philosophyTitle: "De la Asistencia al Empoderamiento",
      philosophyDesc: "El cambio duradero proviene de oportunidades reales de sustento, no de asistencia temporal.",
      impactTitle: "Nuestro Impacto",
      impactDesc: "En colaboración con las autoridades locales, SCCO ha identificado un grupo inicial de:",
      impactMothers: "150 Madres",
      impactChildren: "318 Niños",
      impactEducation: "38 Niños Escolarizados",
      impactNote: "Nuestro impacto seguirá creciendo con nuevas alianzas y programas.",
      futureTitle: "Nuestro Futuro",
      futureDesc: "Aspiramos a expandir programas en Adís Abeba, Etiopía y África para romper el ciclo de la pobreza y la mendicidad.",
      workWithUsTitle: "Trabaja con Nosotros",
      workWithUsDesc: "El cambio sostenible requiere alianzas con ONGs, gobiernos, donantes y voluntarios.",
      workWithUsCall: "Protege a un Niño. Empodera a una Madre. Transforma a una Familia.",
      coreValuesTitle: "Valores: Confianza • Fe • Amor",
      locationNote: "Sede en Adís Abeba, Etiopía – Bole Bulbula, Woreda 12.",
    },
    donations: {
      headerTitle: "Apoya Nuestra Causa y Marca la Diferencia",
      intro: "Tu donación crea caminos sostenibles desde la mendicidad hacia la autosuficiencia en Adís Abeba.",
      waysToHelpTitle: "Formas de Ayudar",
      monetaryTitle: "Donaciones Monetarias",
      monetaryDesc: "Financian guarderías, kits escolares y talleres de formación vocacional.",
      sponsorTitle: "Apadrinar Madre e Hijo",
      sponsorDesc: "Asegura educación continua para el niño y capacitación laboral para la madre.",
      volunteerTitle: "Voluntariado y Difusión",
      volunteerDesc: "Aporta tu talento o comparte nuestra labor con tu comunidad.",
      secureDonationTitle: "Pasarela Segura de Donación",
      frequency: {
        oneTime: "Donación Única",
        monthly: "Aporte Mensual",
      },
      customAmount: "Monto Personalizado",
      paymentMethods: {
        card: "Tarjeta de Crédito / Débito",
        telebirr: "Telebirr / CBE Birr",
        paypal: "PayPal",
        bank: "Transferencia Bancaria",
      },
      cardNumber: "Número de Tarjeta",
      expiry: "MM / AA",
      cvc: "CVC",
      nameOnCard: "Nombre en la Tarjeta",
      email: "Correo Electrónico",
      phone: "Teléfono",
      dedicationOptional: "Dedicar donación en honor o memoria (opcional)",
      anonymousCheckbox: "Donar de forma anónima",
      submitDonation: "Completar Donación Segura",
      processing: "Procesando...",
      successMessage: "¡Muchas gracias! Tu generosidad empodera a madres y niños en Adís Abeba.",
      receiptTitle: "Certificado Oficial de Donación",
      downloadReceipt: "Descargar Recibo",
      printReceipt: "Imprimir Certificado",
      close: "Cerrar",
    },
    gallery: {
      title: "Nuestra Galería de Fotos",
      subtitle: "Miradas de esperanza, trabajo de campo y transformación en Bole Bulbula, Adís Abeba.",
      filterAll: "Todas las Fotos",
      filterChildcare: "Cuidado Infantil",
      filterEducation: "Educación",
      filterWomen: "Empoderamiento Femenino",
      filterYouth: "Jóvenes y Comunidad",
      filterCommunity: "Impacto Comunitario",
      attachPhotoBtn: "Subir Nueva Foto",
      modalTitle: "Añadir Foto a la Galería",
      photoTitleInput: "Título de la Foto",
      categoryInput: "Categoría del Programa",
      descInput: "Descripción y Contexto",
      chooseFile: "Seleccionar Archivo",
      dragDropText: "o arrastra tu imagen aquí",
      uploadSubmit: "Guardar en la Galería",
      cancel: "Cancelar",
      emptyText: "Aún no hay fotos en esta categoría.",
      filterFood: "Cuidado y Alimentos",
      filterMaternal: "Empoderamiento Femenino",
    },
    contact: {
      headerTitle: "Contacto con Salem Canaan Charity Organization (SCCO)",
      intro: "Damos la bienvenida a colaboraciones y alianzas de todo el mundo. Contáctanos o visítanos en Adís Abeba.",
      addressTitle: "Ubicación y Oficina",
      addressVal: "Adís Abeba, Etiopía – Bole Bulbula, Woreda 12",
      phoneTitle: "Teléfonos de Contacto",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "WhatsApp Directo",
      whatsappVal: "+251932200964",
      telegramTitle: "Canal de Telegram",
      telegramVal: "@canaan09",
      hoursTitle: "Horario de Atención",
      hoursVal: "Lunes a Sábado: 8:30 AM – 5:30 PM (Hora África Oriental)",
      emailTitle: "Correo Oficial",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "Sitio Web Oficial",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "Síguenos en Redes",
      closingNote: "“¡De la Calle a la Fortaleza!” Protege a un Niño. Empodera a una Madre. Transforma a una Familia.",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        phone: "Teléfono",
        subject: "Asunto",
        purpose: "Propósito de la Consulta",
        purposeGeneral: "Consulta General",
        purposeVolunteer: "Voluntariado",
        purposePartnership: "Alianza Institucional",
        purposeDonation: "Donaciones y Patrocinios",
        message: "Tu Mensaje",
        sendBtn: "Enviar Mensaje",
        successMsg: "Tu mensaje fue enviado con éxito. Responderemos a la brevedad.",
      },
    },
    admin: {
      dashboardTitle: "Portal Administrativo",
      portalSubtitle: "Supervisión de donaciones, galería y mensajes.",
      totalRaised: "Fondos Totales",
      totalDonors: "Total Donantes",
      recentDonations: "Libro de Donaciones",
      messagesReceived: "Mensajes Recibidos",
      exportCsv: "Exportar a CSV",
      donorName: "Nombre",
      amount: "Monto",
      method: "Método",
      date: "Fecha",
      status: "Estado",
      actions: "Acciones",
      galleryManage: "Gestionar Fotos",
      delete: "Eliminar",
    },
    footer: {
      rights: "Organización Benéfica Salem Canaan (SCCO). Todos los derechos reservados.",
      taxExempt: "Organización Benéfica Etíope Registrada Legalmente N.º 7455.",
      quickLinks: "Navegación Rápida",
      ethiopiaOffice: "Adís Abeba, Etiopía – Bole Bulbula, Woreda 12",
    },
  },
  de: {
    orgName: "SALEM CANAAN CHARITY ORGANIZATION (SCCO)",
    motto: "„Von der Straße zur Stärke!“",
    tagline: "Mütter stärken. Kinder schützen. Würdevolle Zukunft gestalten.",
    charitySub: "ÄTHIOPISCHE GEMEINNÜTZIGE ORGANISATION • REG. NR. 7455",
    regNumber: "Gesetzlich registriert in Äthiopien unter der Reg.-Nr. 7455",
    locationFocus: "Bole Bulbula, Woreda 12, Addis Abeba, in Zusammenarbeit mit dem Büro für Frauen- und Kinderangelegenheiten",
    nav: {
      home: "Startseite",
      aboutUs: "Über Uns",
      activities: "Unsere 5 Programme",
      donations: "Spenden",
      gallery: "Fotogalerie",
      contactUs: "Kontakt",
      adminPanel: "Admin-Bereich",
      donateNow: "Jetzt Spenden",
    },
    hero: {
      heading: "SALEM CANAAN CHARITY ORGANIZATION (SCCO)",
      subheading: "SCCO ist eine äthiopische gemeinnützige Hilfsorganisation, die schutzbedürftige Kinder schützt, Frauen stärkt und Familien in Armut in Addis Abeba hilft.",
      mottoBanner: "„Von der Straße zur Stärke!“",
      taglineBanner: "Mütter stärken. Kinder schützen. Würdevolle Zukunft gestalten.",
      donateButton: "Jetzt Spenden",
      discoverPrograms: "Unsere 5 Programme",
      photoGallery: "Fotogalerie ansehen",
      statMothers: "150 Mütter erfasst",
      statChildren: "318 Kinder betreut",
      statEducation: "38 Kinder gefördert",
      statTransparency: "Reg. 7455 • 100% Direkte Hilfe",
    },
    welcome: {
      title: "Willkommen bei Salem Canaan Charity Organization (SCCO)",
      intro: "SCCO ist unter der Reg.-Nr. 7455 registriert und hilft vor allem in Bole Bulbula, Woreda 12, Addis Abeba.",
      coreValuesHeading: "Grundwerte: Vertrauen • Glaube • Liebe",
      values: {
        trustTitle: "Vertrauen",
        trustDesc: "Transparenz und Verlässlichkeit für alle Partner und Spender.",
        faithTitle: "Glaube",
        faithDesc: "Hoffnung in messbare Eigenständigkeit und Stärke verwandeln.",
        loveTitle: "Liebe",
        loveDesc: "Mitgefühl, Herzlichkeit und unantastbare Menschenwürde.",
      },
    },
    activities: {
      heading: "Unsere Programme",
      subheading: "Nachhaltige Wege aus der Bettelei zu Eigenständigkeit und Würde.",
      viewAll: "Alle 5 Programme ansehen",
      learnMore: "Mehr Erfahren",
      supportThis: "Programm Fördern",
      currentFocusTitle: "Unser aktueller Fokus",
      currentFocusDesc: "Wir unterstützen alleinerziehende Mütter und bettelnde Mütter mit ihren Kindern durch Kinderbetreuung, Bildung, berufliche Qualifizierung und Existenzsicherung.",
      philosophyTitle: "Von der Nothilfe zur Ermächtigung",
      philosophyDesc: "Nachhaltiger Wandel entsteht durch echte Chancen, nicht nur durch kurzfristige Hilfen.",
      items: {
        childcareTitle: "Kinderbetreuung & Kinderschutz",
        childcareDesc: "Sichere Betreuung für Kleinkinder, während Mütter arbeiten können.",
        educationTitle: "Bildungsförderung",
        educationDesc: "Unterstützung schulpflichtiger Kinder beim Zugang zu Bildung.",
        economicEmpowermentTitle: "Wirtschaftliche Stärkung von Frauen",
        economicEmpowermentDesc: "Berufsausbildung und Vermittlung in Einkommensmöglichkeiten.",
        womenProtectionTitle: "Schutz von Frauen",
        womenProtectionDesc: "Beistand für vulnerable Frauen und Prävention von Gewalt.",
        youthCommunityTitle: "Jugend- & Gemeinschaftshilfe",
        youthCommunityDesc: "Unterstützung für Jugendliche, Senioren und Menschen mit Behinderung.",
        foodAidTitle: "Kinderbetreuung & Schutz",
        foodAidDesc: "Sichere Obhut und Nahrung für Kinder arbeitender Mütter.",
        maternalTitle: "Frauenförderung",
        maternalDesc: "Berufsausbildung und Startförderung für Mütter.",
        childWelfareTitle: "Bildungshilfe",
        childWelfareDesc: "Schulmaterial und Betreuung für bedürftige Kinder.",
      },
    },
    about: {
      headerTitle: "Über Salem Canaan Charity Organization (SCCO)",
      intro: "Salem Canaan Charity Organization (SCCO) ist eine äthiopische gemeinnützige Hilfsorganisation, die schutzbedürftige Kinder schützt und Frauen stärkt.",
      regNotice: "Gesetzlich registriert unter Reg.-Nr. 7455 in Bole Bulbula, Addis Abeba.",
      visionTitle: "Unsere Vision",
      visionDesc: "Eine Gesellschaft, in der jedes Kind geschützt ist und keine Familie auf das Betteln angewiesen ist.",
      missionTitle: "Unsere Mission",
      missionDesc: "Schutz für Kinder, Stärkung von Frauen und nachhaltige Wege in die Würde.",
      currentFocusTitle: "Unser Fokus",
      currentFocusDesc: "Alleinerziehende Mütter und bettelnde Familien erhalten umfassende Betreuung.",
      philosophyTitle: "Nachhaltige Hilfe",
      philosophyDesc: "Chancen statt nur kurzfristige Nothilfe schaffen.",
      impactTitle: "Unser Erreichter Impact",
      impactDesc: "In Kooperation mit lokalen Behörden betreut SCCO eine erste Gruppe von:",
      impactMothers: "150 Mütter",
      impactChildren: "318 Kinder",
      impactEducation: "38 Kinder beim Schulbesuch",
      impactNote: "Unsere Reichweite wächst kontinuierlich durch neue Partnerschaften.",
      futureTitle: "Unsere Zukunft",
      futureDesc: "Ausweitung in ganz Addis Abeba, Äthiopien und Afrika zur Beendigung des Bettelns.",
      workWithUsTitle: "Arbeiten Sie mit uns",
      workWithUsDesc: "Partnerschaften mit Regierungen, NGOs, Spendern und Freiwilligen sind herzlich willkommen.",
      workWithUsCall: "Schütze ein Kind. Stärke eine Mutter. Verändere eine Familie.",
      coreValuesTitle: "Werte: Vertrauen • Glaube • Liebe",
      locationNote: "Bole Bulbula, Woreda 12, Addis Abeba, Äthiopien.",
    },
    donations: {
      headerTitle: "Spenden & Zukunft Schenken",
      intro: "Ihre Spende schafft direkte Wege aus der Straßenbettelei in die Selbstständigkeit.",
      waysToHelpTitle: "Wie Sie Helfen Können",
      monetaryTitle: "Direkte Geldspende",
      monetaryDesc: "Finanzierung von Tagesstätten, Schulmaterial und Ausbildungsplätzen.",
      sponsorTitle: "Patenschaft Mutter & Kind",
      sponsorDesc: "Begleitet ein Kind in der Schule und eine Mutter in die Selbstständigkeit.",
      volunteerTitle: "Freiwilligendienst",
      volunteerDesc: "Bringen Sie Ihre Fähigkeiten und Ihr Netzwerk ein.",
      secureDonationTitle: "Sicheres Spendenportal",
      frequency: {
        oneTime: "Einmalige Spende",
        monthly: "Monatlicher Beitrag",
      },
      customAmount: "Freier Betrag",
      paymentMethods: {
        card: "Kreditkarte",
        telebirr: "Telebirr / CBE Birr",
        paypal: "PayPal",
        bank: "Banküberweisung",
      },
      cardNumber: "Kartennummer",
      expiry: "MM / JJ",
      cvc: "CVC",
      nameOnCard: "Name auf Karte",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      dedicationOptional: "Widmung (optional)",
      anonymousCheckbox: "Anonym bleiben",
      submitDonation: "Spende Sicher Abschließen",
      processing: "Wird verarbeitet...",
      successMessage: "Herzlichen Dank! Ihre Spende hilft direkt vor Ort in Addis Abeba.",
      receiptTitle: "Offizielle Spendenquittung",
      downloadReceipt: "Herunterladen",
      printReceipt: "Drucken",
      close: "Schließen",
    },
    gallery: {
      title: "Unsere Fotogalerie",
      subtitle: "Einblicke in die Arbeit vor Ort in Bole Bulbula, Addis Abeba.",
      filterAll: "Alle Fotos",
      filterChildcare: "Kinderbetreuung",
      filterEducation: "Bildung",
      filterWomen: "Frauenförderung",
      filterYouth: "Jugend & Soziales",
      filterCommunity: "Gemeinschaft",
      attachPhotoBtn: "Neues Foto hochladen",
      modalTitle: "Foto hinzufügen",
      photoTitleInput: "Titel des Fotos",
      categoryInput: "Kategorie",
      descInput: "Beschreibung",
      chooseFile: "Datei auswählen",
      dragDropText: "oder hierhin ziehen",
      uploadSubmit: "In Galerie speichern",
      cancel: "Abbrechen",
      emptyText: "Noch keine Fotos in dieser Kategorie.",
      filterFood: "Kinder & Betreuung",
      filterMaternal: "Frauenförderung",
    },
    contact: {
      headerTitle: "Kontakt zu SCCO",
      intro: "Wir freuen uns über Kooperationen und Besuche in unserem Projektzentrum.",
      addressTitle: "Standort & Büro",
      addressVal: "Addis Abeba, Äthiopien – Bole Bulbula, Woreda 12",
      phoneTitle: "Telefonnummern",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "Direktes WhatsApp",
      whatsappVal: "+251932200964",
      telegramTitle: "Telegram-Kanal",
      telegramVal: "@canaan09",
      hoursTitle: "Öffnungszeiten",
      hoursVal: "Mo – Sa: 8:30 – 17:30 Uhr (Ostafrikanische Zeit)",
      emailTitle: "Offizielle E-Mail",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "Offizielle Webseite",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "Folgen Sie uns",
      closingNote: "„Von der Straße zur Stärke!“ Schütze ein Kind. Stärke eine Mutter. Verändere eine Familie.",
      form: {
        name: "Name",
        email: "E-Mail",
        phone: "Telefon",
        subject: "Betreff",
        purpose: "Anliegen",
        purposeGeneral: "Allgemeine Anfrage",
        purposeVolunteer: "Freiwilligenarbeit",
        purposePartnership: "Partnerschaft",
        purposeDonation: "Spende & Förderung",
        message: "Nachricht",
        sendBtn: "Absenden",
        successMsg: "Vielen Dank! Ihre Nachricht wurde gesendet.",
      },
    },
    admin: {
      dashboardTitle: "Verwaltungsportal",
      portalSubtitle: "Fotogalerie, Spenden und Nachrichten verwalten.",
      totalRaised: "Spendenaufkommen",
      totalDonors: "Spender",
      recentDonations: "Spendenbuch",
      messagesReceived: "Nachrichten",
      exportCsv: "CSV-Export",
      donorName: "Spendername",
      amount: "Betrag",
      method: "Zahlungsart",
      date: "Datum",
      status: "Status",
      actions: "Aktionen",
      galleryManage: "Galerie verwalten",
      delete: "Löschen",
    },
    footer: {
      rights: "Salem Canaan Charity Organization (SCCO). Alle Rechte vorbehalten.",
      taxExempt: "Staatlich anerkannte Hilfsorganisation in Äthiopien • Reg. 7455.",
      quickLinks: "Navigation",
      ethiopiaOffice: "Addis Abeba, Äthiopien – Bole Bulbula, Woreda 12",
    },
  },
  hi: {
    orgName: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO)",
    motto: "“सड़क से आत्मनिर्भरता और सामर्थ्य की ओर!”",
    tagline: "माताओं का सशक्तिकरण। बच्चों की सुरक्षा। सम्मानजनक भविष्य का निर्माण।",
    charitySub: "इथियोपियाई गैर-लाभकारी धर्मार्थ संगठन • पंजीकरण संख्या 7455",
    regNumber: "इथियोपिया में पंजीकरण संख्या 7455 के तहत कानूनी रूप से पंजीकृत",
    locationFocus: "बोले बुलबुला, वोरेडा 12, अदीस अबाबा (महिला एवं बाल कल्याण कार्यालय के सहयोग से)",
    nav: {
      home: "होम",
      aboutUs: "हमारे बारे में",
      activities: "हमारे 5 कार्यक्रम",
      donations: "दान करें",
      gallery: "फोटो गैलरी",
      contactUs: "संपर्क करें",
      adminPanel: "व्यवस्थापक पोर्टल",
      donateNow: "अभी दान करें",
    },
    hero: {
      heading: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO)",
      subheading: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO) एक इथियोपियाई धर्मार्थ संस्था है जो अदीस अबाबा में कमजोर बच्चों की सुरक्षा, माताओं के सशक्तिकरण और गरीबी उन्मूलन के लिए समर्पित है।",
      mottoBanner: "“सड़क से आत्मनिर्भरता और सामर्थ्य की ओर!”",
      taglineBanner: "माताओं का सशक्तिकरण। बच्चों की सुरक्षा। सम्मानजनक भविष्य का निर्माण।",
      donateButton: "अभी सुरक्षित दान करें",
      discoverPrograms: "हमारे 5 प्रमुख कार्यक्रम",
      photoGallery: "प्रभाव की तस्वीरें देखें",
      statMothers: "150 चिन्हित माताएं",
      statChildren: "318 सुरक्षित बच्चे",
      statEducation: "38 स्कूली बच्चे",
      statTransparency: "पंजीकरण 7455 • 100% प्रत्यक्ष प्रभाव",
    },
    welcome: {
      title: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO) में आपका स्वागत है",
      intro: "SCCO इथियोपिया में पंजीकरण संख्या 7455 के तहत पंजीकृत है और बोले बुलबुला, वोरेडा 12, अदीस अबाबा में सक्रिय रूप से कार्यरत है।",
      coreValuesHeading: "हमारे मूल सिद्धांत: विश्वास • आस्था • प्रेम",
      values: {
        trustTitle: "विश्वास",
        trustDesc: "समुदाय और दानदाताओं के साथ पारदर्शी और स्थायी संबंध।",
        faithTitle: "आस्था",
        faithDesc: "आशा को स्थायी आत्मनिर्भरता और स्वाभिमान में बदलना।",
        loveTitle: "प्रेम",
        loveDesc: "प्रत्येक व्यक्ति के साथ गहरी करुणा और मानवीय गरिमा के साथ व्यवहार।",
      },
    },
    activities: {
      heading: "हमारे कार्यक्रम",
      subheading: "गरीबी और भिक्षावृत्ति से मुक्ति दिलाकर आत्मनिर्भरता का मार्ग तैयार करना।",
      viewAll: "सभी 5 कार्यक्रम देखें",
      learnMore: "अधिक जानें",
      supportThis: "इस कार्यक्रम का समर्थन करें",
      currentFocusTitle: "हमारा वर्तमान फोकस",
      currentFocusDesc: "हम एकल माताओं और भिक्षावृत्ति पर निर्भर माताओं व उनके बच्चों को बाल देखभाल, शिक्षा, व्यावसायिक प्रशिक्षण और आजीविका सहायता प्रदान करते हैं।",
      philosophyTitle: "राहत से सशक्तिकरण की ओर",
      philosophyDesc: "हमारा मानना है कि स्थायी बदलाव केवल अस्थायी सहायता से नहीं बल्कि वास्तविक अवसर प्रदान करने से आता है।",
      items: {
        childcareTitle: "बाल देखभाल और सुरक्षा",
        childcareDesc: "माताओं के काम पर जाने के दौरान बच्चों को सुरक्षित व पौष्टिक देखभाल।",
        educationTitle: "शिक्षा सहायता",
        educationDesc: "बच्चों को स्कूल जाने, पढ़ाई जारी रखने और भविष्य संवारने में सहायता।",
        economicEmpowermentTitle: "महिला आर्थिक सशक्तिकरण",
        economicEmpowermentDesc: "व्यावसायिक प्रशिक्षण और स्वरोजगार के अवसरों से महिलाओं को जोड़ना।",
        womenProtectionTitle: "महिला सुरक्षा",
        womenProtectionDesc: "कमजोर महिलाओं की सुरक्षा और हिंसा की रोकथाम।",
        youthCommunityTitle: "युवा एवं समुदाय कल्याण",
        youthCommunityDesc: "युवाओं, बुजुर्गों और दिव्यांगों के लिए स्वावलंबन के मार्ग।",
        foodAidTitle: "बाल देखभाल एवं पोषण",
        foodAidDesc: "कामकाजी माताओं के बच्चों के लिए सुरक्षित पोषण।",
        maternalTitle: "महिला सशक्तिकरण",
        maternalDesc: "व्यावसायिक कौशल और आजीविका के साधन।",
        childWelfareTitle: "बाल शिक्षा सहायता",
        childWelfareDesc: "किताबें, पोशाक और स्कूल की फीस का समर्थन।",
      },
    },
    about: {
      headerTitle: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO) के बारे में",
      intro: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO) बच्चों की सुरक्षा और महिलाओं के सशक्तिकरण के लिए समर्पित एक संस्था है।",
      regNotice: "पंजीकरण संख्या 7455 के तहत बोले बुलबुला, वोरेडा 12, अदीस अबाबा में संचालित।",
      visionTitle: "हमारा दृष्टिकोण",
      visionDesc: "एक ऐसा समाज जहाँ हर बच्चा सुरक्षित हो और किसी परिवार को भिक्षावृत्ति पर निर्भर न रहना पड़े।",
      missionTitle: "हमारा मिशन",
      missionDesc: "बच्चों की रक्षा करना, महिलाओं को सक्षम बनाना और परिवारों को स्वावलंबी बनाना।",
      currentFocusTitle: "वर्तमान फोकस",
      currentFocusDesc: "एकल माताओं और सड़कों पर रहने वाले परिवारों को स्थायी अवसर प्रदान करना।",
      philosophyTitle: "स्थायी परिवर्तन",
      philosophyDesc: "अस्थायी सहायता से परे वास्तविक आजीविका के अवसर पैदा करना।",
      impactTitle: "हमारा प्रभाव",
      impactDesc: "स्थानीय अधिकारियों के सहयोग से SCCO ने प्राथमिक समूह को चिन्हित किया है:",
      impactMothers: "150 माताएं",
      impactChildren: "318 बच्चे",
      impactEducation: "38 बच्चे स्कूली शिक्षा में",
      impactNote: "साझेदारी बढ़ने के साथ हमारा प्रभाव भी निरंतर बढ़ता रहेगा।",
      futureTitle: "हमारा भविष्य",
      futureDesc: "अदीस अबाबा, इथियोपिया और अफ्रीका भर में कार्यक्रमों का विस्तार कर भिक्षावृत्ति को समाप्त करना।",
      workWithUsTitle: "हमारे साथ जुड़ें",
      workWithUsDesc: "सरकारों, गैर-सरकारी संगठनों, दानदाताओं और स्वयंसेवकों का स्वागत है।",
      workWithUsCall: "एक बच्चे की रक्षा करें। एक माँ को सक्षम बनाएं। एक परिवार का भविष्य संवारें।",
      coreValuesTitle: "मूल्य: विश्वास • आस्था • प्रेम",
      locationNote: "मुख्यालय: बोले बुलबुला, वोरेडा 12, अदीस अबाबा, इथियोपिया।",
    },
    donations: {
      headerTitle: "सहयोग करें और जीवन बदलें",
      intro: "आपका दान सड़कों से स्वावलंबन तक की राह बनाता है।",
      waysToHelpTitle: "मदद के तरीके",
      monetaryTitle: "वित्तीय दान",
      monetaryDesc: "डेकेयर, शिक्षा किट और प्रशिक्षण सामग्री के लिए आवश्यक धनराशि।",
      sponsorTitle: "माँ और बच्चे को प्रायोजित करें",
      sponsorDesc: "बच्चे की निरंतर शिक्षा और माँ के कौशल प्रशिक्षण को सुनिश्चित करें।",
      volunteerTitle: "स्वयंसेवा और जागरूकता",
      volunteerDesc: "अपना समय और कौशल साझा कर हमारे मिशन को आगे बढ़ाएं।",
      secureDonationTitle: "सुरक्षित दान पोर्टल",
      frequency: {
        oneTime: "एकमुश्त दान",
        monthly: "मासिक सहयोग",
      },
      customAmount: "इच्छित राशि",
      paymentMethods: {
        card: "क्रेडिट / डेबिट कार्ड",
        telebirr: "Telebirr / CBE Birr",
        paypal: "PayPal",
        bank: "बैंक ट्रांसफर",
      },
      cardNumber: "कार्ड नंबर",
      expiry: "महीना / वर्ष",
      cvc: "CVC",
      nameOnCard: "कार्ड पर नाम",
      email: "ईमेल",
      phone: "फ़ोन नंबर",
      dedicationOptional: "समर्पण (वैकल्पिक)",
      anonymousCheckbox: "गुमनाम दान करें",
      submitDonation: "सुरक्षित दान करें",
      processing: "प्रक्रिया जारी है...",
      successMessage: "हार्दिक धन्यवाद! आपका सहयोग सीधे अदीस अबाबा में माताओं और बच्चों तक पहुंचता है।",
      receiptTitle: "आधिकारिक दान प्रमाणपत्र",
      downloadReceipt: "डाउनलोड करें",
      printReceipt: "प्रिंट करें",
      close: "बंद करें",
    },
    gallery: {
      title: "हमारी फोटो गैलरी",
      subtitle: "बोले बुलबुला, अदीस अबाबा में जमीनी कार्यों और सशक्तिकरण की तस्वीरें।",
      filterAll: "सभी तस्वीरें",
      filterChildcare: "बाल देखभाल",
      filterEducation: "शिक्षा",
      filterWomen: "महिला सशक्तिकरण",
      filterYouth: "युवा एवं समाज",
      filterCommunity: "सामुदायिक प्रभाव",
      attachPhotoBtn: "नई फोटो जोड़ें",
      modalTitle: "गैलरी में फोटो जोड़ें",
      photoTitleInput: "फोटो शीर्षक",
      categoryInput: "श्रेणी",
      descInput: "विवरण",
      chooseFile: "फ़ाइल चुनें",
      dragDropText: "यहाँ ड्रैग करें",
      uploadSubmit: "गैलरी में सहेजें",
      cancel: "रद्द करें",
      emptyText: "इस श्रेणी में अभी कोई फोटो नहीं है।",
      filterFood: "बाल पोषण",
      filterMaternal: "महिला सशक्तिकरण",
    },
    contact: {
      headerTitle: "SCCO से संपर्क करें",
      intro: "हम दुनिया भर के सहयोगियों और दानदाताओं का स्वागत करते हैं।",
      addressTitle: "स्थान एवं कार्यालय",
      addressVal: "अदीस अबाबा, इथियोपिया – बोले बुलबुला, वोरेडा 12",
      phoneTitle: "फ़ोन नंबर",
      phoneVal: "+251932200964",
      phoneVal2: "+251953157324",
      whatsappTitle: "सीधा व्हाट्सएप",
      whatsappVal: "+251932200964",
      telegramTitle: "टेलीग्राम चैनल",
      telegramVal: "@canaan09",
      hoursTitle: "कार्य समय",
      hoursVal: "सोम – शनि: 8:30 AM – 5:30 PM (पूर्वी अफ्रीका समय)",
      emailTitle: "आधिकारिक ईमेल",
      emailVal: "salemcanaan1003@gmail.com",
      websiteTitle: "आधिकारिक वेबसाइट",
      websiteVal: "https://salem-canaan-charity.ai.studio/",
      followUsTitle: "सोशल मीडिया पर फॉलो करें",
      closingNote: "“सड़क से सामर्थ्य की ओर!” एक बच्चे की रक्षा करें। एक माँ को सक्षम बनाएं। एक परिवार का भविष्य संवारें।",
      form: {
        name: "पूरा नाम",
        email: "ईमेल",
        phone: "फ़ोन",
        subject: "विषय",
        purpose: "उद्देश्य",
        purposeGeneral: "सामान्य पूछताछ",
        purposeVolunteer: "स्वयंसेवा",
        purposePartnership: "संस्थागत साझेदारी",
        purposeDonation: "दान एवं प्रायोजन",
        message: "संदेश",
        sendBtn: "संदेश भेजें",
        successMsg: "संदेश सफलतापूर्वक भेजा गया। हमारी टीम शीघ्र संपर्क करेगी।",
      },
    },
    admin: {
      dashboardTitle: "व्यवस्थापक पोर्टल",
      portalSubtitle: "दान, गैलरी और संदेशों का प्रबंधन।",
      totalRaised: "कुल सहयोग राशि",
      totalDonors: "कुल दानदाता",
      recentDonations: "दान बहीखाता",
      messagesReceived: "प्राप्त संदेश",
      exportCsv: "CSV डाउनलोड करें",
      donorName: "दाता का नाम",
      amount: "राशि",
      method: "भुगतान विधि",
      date: "दिनांक",
      status: "स्थिति",
      actions: "कार्रवाई",
      galleryManage: "गैलरी प्रबंधन",
      delete: "हटाएं",
    },
    footer: {
      rights: "सलेम कनान चैरिटी ऑर्गनाइजेशन (SCCO)। सर्वाधिकार सुरक्षित।",
      taxExempt: "इथियोपिया में पंजीकृत गैर-लाभकारी संस्था • पंजीकरण संख्या 7455।",
      quickLinks: "त्वरित लिंक",
      ethiopiaOffice: "अदीस अबाबा, इथियोपिया – बोले बुलबुला, वोरेडा 12",
    },
  },
};
