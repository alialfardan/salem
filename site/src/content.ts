export const LANGUAGES = ['en', 'ar', 'am'] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', ar: 'العربية', am: 'አማርኛ' };

export const CONTACT = {
  phones: ['+251932200964', '+251953157324'],
  whatsapp: '+251932200964',
  telegram: 'canaan09',
  email: 'salemcanaan1003@gmail.com',
};

export const BANK = {
  accountName: 'Salem Canaan Charity Organization (SCCO)',
  accountNumber: '1000668629974',
  swift: 'CBETETAA',
  telebirr: '+251932200964',
};

/**
 * Real photos only. Put the file in public/photos/ and add a line here, e.g.
 * { src: 'photos/sewing-class.jpg', alt: { en: '…', ar: '…', am: '…' } }
 * The photo section stays hidden while this list is empty.
 */
export const PHOTOS: { src: string; alt: Record<Language, string> }[] = [];

const en = {
  name: 'Salem Canaan Charity Organization',
  title: 'Salem Canaan Charity Organization | From Street To Strength',
  skip: 'Skip to content',
  nav: { programs: 'Programs', about: 'About us', contact: 'Contact', language: 'Language' },
  donate: 'Donate',
  hero: {
    motto: 'From street to strength',
    text: 'We help mothers in Addis Ababa leave street begging behind, while their children are safe, cared for and in school.',
    programs: 'See our programs',
    registered: 'Registered Ethiopian charity, No. 7455',
  },
  impact: {
    before: 'With the local authorities in Bole Bulbula, we have identified a first group of',
    mothers: '150 mothers',
    and: 'and ',
    children: '318 children',
    after: 'and helped',
    school: '38 children',
    end: 'get access to school.',
  },
  focus: {
    title: 'Who we work with',
    text: 'SCCO currently prioritizes mothers raising children alone and mothers who depend on begging, together with their children. We combine childcare, education, skills development, employment opportunities and livelihood support.',
    belief: 'Lasting change comes from creating opportunities, not only from temporary assistance.',
  },
  programs: {
    title: 'Five programs, one way out of poverty',
    items: {
      childcare: {
        title: 'Childcare and protection',
        text: 'Safe, nurturing care for young children while their mothers pursue work and livelihood opportunities.',
      },
      education: {
        title: 'Education support',
        text: 'Helping vulnerable school-age children to access, return to and remain in education.',
      },
      economic: {
        title: 'Women’s economic empowerment',
        text: 'Vocational and life-skills training that connects women with employment and income-generating opportunities.',
      },
      protection: {
        title: 'Women’s protection',
        text: 'Supporting vulnerable women and contributing to the prevention of violence against women.',
      },
      community: {
        title: 'Youth and community support',
        text: 'Pathways toward greater independence and dignity for vulnerable youth, older people and persons with disabilities.',
      },
    },
  },
  about: {
    title: 'About us',
    intro:
      'We are an indigenous, board-led Ethiopian charity. We work in Bole Bulbula, Woreda 12, Addis Ababa, in collaboration with the local Women and Children Affairs Office.',
    visionTitle: 'Our vision',
    vision:
      'A society where every child is protected, every mother has the opportunity to become self-reliant, and no family is forced to depend on begging for survival.',
    missionTitle: 'Our mission',
    mission:
      'To protect vulnerable children, empower women, strengthen families, and create sustainable pathways from poverty and street begging toward self-reliance and dignity.',
    futureTitle: 'Our future',
    future:
      'We aim to expand our programs across Addis Ababa and, over time, throughout Ethiopia and Africa.',
    valuesTitle: 'What guides us',
    values: {
      trust: { title: 'Trust', text: 'Transparent, reliable and lasting relationships with our community, local authorities and partners.' },
      faith: { title: 'Faith', text: 'Believing in a brighter tomorrow and working to turn hope into self-reliance.' },
      love: { title: 'Love', text: 'Meeting every mother, child and family with empathy and respect for their dignity.' },
    },
  },
  photos: { title: 'Our work in photos' },
  give: {
    title: 'Support a mother and her children',
    text: 'Donations fund childcare, school materials, vocational training and nutritional support. Send your donation by bank transfer or Telebirr.',
    bankTitle: 'Bank transfer',
    bank: 'Bank',
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountName: 'Account name',
    accountNumber: 'Account number',
    swift: 'SWIFT code (from outside Ethiopia)',
    telebirrTitle: 'Telebirr',
    telebirrNumber: 'Phone number',
    copy: 'Copy',
    copied: 'Copied',
    after: 'After your transfer, send us a message so we can confirm it and thank you.',
    tell: 'Message us on WhatsApp',
    tellMessage: 'Hello, I have sent a donation to Salem Canaan Charity Organization.',
    safety: 'We never ask for your card number or passwords.',
  },
  contact: {
    title: 'Contact us',
    text: 'Donors, volunteers, institutions and organizations are all welcome. Write to us to work together or to visit our center in Addis Ababa.',
    address: 'Address',
    addressValue: 'Bole Bulbula, Woreda 12, Addis Ababa, Ethiopia',
    phone: 'Phone',
    telegram: 'Telegram',
    email: 'Email',
    hours: 'Working hours',
    hoursValue: 'Monday to Saturday, 8:30 AM to 5:30 PM (East Africa Time)',
    nameLabel: 'Your name',
    messageLabel: 'Your message',
    whatsapp: 'Send on WhatsApp',
    emailSend: 'Send by email',
    hint: 'Your message opens in WhatsApp or your email app, ready to send.',
    missing: 'Write your message first.',
    subject: 'Message from the website',
  },
  footer: { rights: 'All rights reserved.' },
};

export type Content = typeof en;

const ar: Content = {
  name: 'منظمة سالم كنعان الخيرية',
  title: 'منظمة سالم كنعان الخيرية | من الشارع إلى القوة والتمكين',
  skip: 'انتقل إلى المحتوى',
  nav: { programs: 'برامجنا', about: 'من نحن', contact: 'اتصل بنا', language: 'اللغة' },
  donate: 'تبرع',
  hero: {
    motto: 'من الشارع إلى القوة والتمكين',
    text: 'نساعد الأمهات في أديس أبابا على ترك التسول في الشوارع، بينما يحظى أطفالهن بالأمان والرعاية والتعليم.',
    programs: 'تعرّف على برامجنا',
    registered: 'منظمة خيرية إثيوبية مسجلة برقم 7455',
  },
  impact: {
    before: 'بالتعاون مع السلطات المحلية في بولي بلبلا، حددنا مجموعة أولى تضم',
    mothers: '150 أمًا',
    and: 'و',
    children: '318 طفلًا،',
    after: 'وساعدنا',
    school: '38 طفلًا',
    end: 'على الوصول إلى التعليم.',
  },
  focus: {
    title: 'مع من نعمل',
    text: 'نعطي الأولوية حاليًا للأمهات اللاتي يربين أطفالهن بمفردهن والأمهات اللاتي يعتمدن على التسول، مع أطفالهن. ونجمع بين رعاية الأطفال والتعليم وتنمية المهارات وفرص العمل ودعم سبل العيش.',
    belief: 'التغيير المستدام ينبع من خلق الفرص، وليس من المساعدات المؤقتة وحدها.',
  },
  programs: {
    title: 'خمسة برامج وطريق واحد للخروج من الفقر',
    items: {
      childcare: {
        title: 'رعاية الأطفال وحمايتهم',
        text: 'رعاية آمنة وحانية للأطفال الصغار أثناء سعي أمهاتهم إلى العمل وتأمين سبل العيش الكريمة.',
      },
      education: {
        title: 'دعم التعليم',
        text: 'مساعدة الأطفال في سن الدراسة على الالتحاق بالتعليم والعودة إليه والاستمرار فيه.',
      },
      economic: {
        title: 'التمكين الاقتصادي للمرأة',
        text: 'تدريب مهني ومهارات حياتية تربط النساء بفرص العمل والأنشطة المدرة للدخل.',
      },
      protection: {
        title: 'حماية المرأة',
        text: 'دعم النساء الأكثر ضعفًا والمساهمة في الوقاية من العنف ضد المرأة.',
      },
      community: {
        title: 'دعم الشباب والمجتمع',
        text: 'مسارات نحو استقلالية وكرامة أكبر للشباب وكبار السن وذوي الإعاقة.',
      },
    },
  },
  about: {
    title: 'من نحن',
    intro:
      'نحن منظمة خيرية إثيوبية أهلية يقودها مجلس إدارة. نعمل في بولي بلبلا، ووريدا 12، أديس أبابا، بالتعاون مع مكتب شؤون المرأة والطفل المحلي.',
    visionTitle: 'رؤيتنا',
    vision:
      'مجتمع يتمتع فيه كل طفل بالحماية، وتتاح فيه لكل أم فرصة الاعتماد على الذات، ولا تضطر فيه أي أسرة إلى التسول من أجل البقاء.',
    missionTitle: 'رسالتنا',
    mission:
      'حماية الأطفال المعرضين للخطر، وتمكين المرأة، وتقوية الأسر، وخلق مسارات مستدامة من الفقر والتسول في الشوارع نحو الاعتماد على الذات والكرامة.',
    futureTitle: 'مستقبلنا',
    future: 'نهدف إلى توسيع برامجنا في جميع أنحاء أديس أبابا، ثم مع مرور الوقت في إثيوبيا وإفريقيا.',
    valuesTitle: 'ما نسترشد به',
    values: {
      trust: { title: 'الثقة', text: 'علاقات شفافة وموثوقة ودائمة مع مجتمعنا والسلطات المحلية والشركاء.' },
      faith: { title: 'الإيمان', text: 'الإيمان بغد أفضل والعمل على تحويل الأمل إلى اعتماد على الذات.' },
      love: { title: 'المحبة', text: 'التعامل مع كل أم وطفل وأسرة برحمة تصون كرامتهم.' },
    },
  },
  photos: { title: 'عملنا بالصور' },
  give: {
    title: 'ادعم أمًا وأطفالها',
    text: 'تموّل التبرعات رعاية الأطفال والمستلزمات المدرسية والتدريب المهني والدعم الغذائي. أرسل تبرعك بتحويل بنكي أو عبر تيليبير.',
    bankTitle: 'تحويل بنكي',
    bank: 'البنك',
    bankName: 'البنك التجاري الإثيوبي (CBE)',
    accountName: 'اسم الحساب',
    accountNumber: 'رقم الحساب',
    swift: 'رمز سويفت (من خارج إثيوبيا)',
    telebirrTitle: 'تيليبير (Telebirr)',
    telebirrNumber: 'رقم الهاتف',
    copy: 'نسخ',
    copied: 'تم النسخ',
    after: 'بعد التحويل، أرسل لنا رسالة لنؤكد وصوله ونشكرك.',
    tell: 'راسلنا على واتساب',
    tellMessage: 'مرحبًا، أرسلت تبرعًا إلى منظمة سالم كنعان الخيرية.',
    safety: 'لا نطلب منك أبدًا رقم بطاقتك أو كلمات المرور.',
  },
  contact: {
    title: 'اتصل بنا',
    text: 'نرحب بالمتبرعين والمتطوعين والمؤسسات والمنظمات. راسلنا للتعاون أو لزيارة مركزنا في أديس أبابا.',
    address: 'العنوان',
    addressValue: 'بولي بلبلا، ووريدا 12، أديس أبابا، إثيوبيا',
    phone: 'الهاتف',
    telegram: 'تيليجرام',
    email: 'البريد الإلكتروني',
    hours: 'ساعات العمل',
    hoursValue: 'من الإثنين إلى السبت، 8:30 صباحًا إلى 5:30 مساءً (توقيت شرق إفريقيا)',
    nameLabel: 'اسمك',
    messageLabel: 'رسالتك',
    whatsapp: 'أرسل عبر واتساب',
    emailSend: 'أرسل بالبريد',
    hint: 'تُفتح رسالتك في واتساب أو تطبيق البريد جاهزة للإرسال.',
    missing: 'اكتب رسالتك أولًا.',
    subject: 'رسالة من الموقع',
  },
  footer: { rights: 'جميع الحقوق محفوظة.' },
};

const am: Content = {
  name: 'የሳሌም ከነዓን የበጎ አድራጎት ድርጅት',
  title: 'የሳሌም ከነዓን የበጎ አድራጎት ድርጅት | ከጎዳና ወደ ጥንካሬ',
  skip: 'ወደ ይዘቱ ይሂዱ',
  nav: { programs: 'ፕሮግራሞቻችን', about: 'ስለ እኛ', contact: 'ያግኙን', language: 'ቋንቋ' },
  donate: 'ይለግሱ',
  hero: {
    motto: 'ከጎዳና ወደ ጥንካሬ',
    text: 'በአዲስ አበባ የሚገኙ እናቶች ከጎዳና ልመና እንዲወጡ እንረዳለን፤ ልጆቻቸውም ጥበቃ፣ እንክብካቤ እና ትምህርት ያገኛሉ።',
    programs: 'ፕሮግራሞቻችንን ይመልከቱ',
    registered: 'የተመዘገበ የኢትዮጵያ የበጎ አድራጎት ድርጅት፣ ቁጥር 7455',
  },
  impact: {
    before: 'በቦሌ ቡልቡላ ከአካባቢው አስተዳደር ጋር በመተባበር የመጀመሪያ ተረጂዎችን ለይተናል፦',
    mothers: '150 እናቶች',
    and: 'እና ',
    children: '318 ህፃናት።',
    after: 'እስካሁን',
    school: '38 ህፃናት',
    end: 'የትምህርት እድል እንዲያገኙ ረድተናል።',
  },
  focus: {
    title: 'ከማን ጋር እንሰራለን',
    text: 'በአሁኑ ወቅት ብቻቸውን ልጆቻቸውን የሚያሳድጉ እናቶችን እና በልመና የሚተዳደሩ እናቶችን ከልጆቻቸው ጋር ቅድሚያ ሰጥተን እንደግፋለን። የህፃናት እንክብካቤን፣ ትምህርትን፣ የክህሎት ስልጠናን፣ የስራ እድሎችን እና የገቢ ማስገኛ ድጋፎችን እናጣምራለን።',
    belief: 'ዘላቂ ለውጥ የሚመጣው ጊዜያዊ እርዳታ በመስጠት ብቻ ሳይሆን እድሎችን በመፍጠር ነው።',
  },
  programs: {
    title: 'አምስት ፕሮግራሞች፣ ከድህነት መውጫ አንድ መንገድ',
    items: {
      childcare: {
        title: 'የህፃናት እንክብካቤ እና ጥበቃ',
        text: 'እናቶች የስራ እና የገቢ ማስገኛ እድሎችን በሚከታተሉበት ወቅት ለልጆቻቸው ደህንነቱ የተጠበቀ እንክብካቤ መስጠት።',
      },
      education: {
        title: 'የትምህርት ድጋፍ',
        text: 'የትምህርት እድሜ ላይ የደረሱ ተጋላጭ ህፃናት ትምህርታቸውን እንዲጀምሩ፣ እንዲቀጥሉ እና እንዳያቋርጡ መደገፍ።',
      },
      economic: {
        title: 'የሴቶች ኢኮኖሚያዊ ማብቃት',
        text: 'የሙያ እና የህይወት ክህሎት ስልጠናዎችን በመስጠት ሴቶችን ከስራ እና ገቢ ማስገኛ እድሎች ጋር ማገናኘት።',
      },
      protection: {
        title: 'የሴቶች ጥበቃ',
        text: 'ተጋላጭ የሆኑ ሴቶችን መደገፍ እና በሴቶች ላይ የሚደርሱ ጥቃቶችን ለመከላከል የበኩላችንን ድርሻ መወጣት።',
      },
      community: {
        title: 'የወጣቶች እና የማህበረሰብ ድጋፍ',
        text: 'ተጋላጭ ወጣቶችን፣ አረጋውያንን እና አካል ጉዳተኞችን ራሳቸውን ችለው በክብር እንዲኖሩ መደገፍ።',
      },
    },
  },
  about: {
    title: 'ስለ እኛ',
    intro:
      'በቦርድ የሚመራ የኢትዮጵያ ሀገር በቀል የበጎ አድራጎት ድርጅት ነን። በአዲስ አበባ ቦሌ ቡልቡላ ወረዳ 12 ከአካባቢው የሴቶችና ህፃናት ጉዳይ ጽህፈት ቤት ጋር በመተባበር እንሰራለን።',
    visionTitle: 'ራዕያችን',
    vision:
      'እያንዳንዱ ህፃን የተጠበቀበት፣ እያንዳንዷ እናት ራሷን የምትችልበት እና ማንም ቤተሰብ በልመና ላይ የማይመሰረትበት ማህበረሰብ ማየት።',
    missionTitle: 'ተልዕኳችን',
    mission:
      'ተጋላጭ ህፃናትን መጠበቅ፣ ሴቶችን ማብቃት፣ ቤተሰቦችን ማጠናከር እና ከድህነትና ከጎዳና ልመና ወደ ራስን መቻልና ክብር የሚያሸጋግሩ ዘላቂ መንገዶችን መፍጠር።',
    futureTitle: 'የወደፊት እቅዳችን',
    future: 'ፕሮግራሞቻችንን በመላው አዲስ አበባ፣ በሂደትም በመላው ኢትዮጵያ እና አፍሪካ ለማስፋፋት ዓላማ አለን።',
    valuesTitle: 'መሰረታዊ እሴቶቻችን',
    values: {
      trust: { title: 'ታማኝነት', text: 'ከማህበረሰቡ፣ ከአካባቢው አስተዳደር እና ከአጋሮቻችን ጋር ግልጽ እና አስተማማኝ ግንኙነት መፍጠር።' },
      faith: { title: 'እምነት', text: 'የተሻለ ቀን እንደሚመጣ በማመን ተስፋን ወደ ራስን መቻል መለወጥ።' },
      love: { title: 'ፍቅር', text: 'እያንዳንዱን እናት፣ ህፃን እና ቤተሰብ በርህራሄ እና በሰብዓዊ ክብር ማገልገል።' },
    },
  },
  photos: { title: 'ስራችን በፎቶ' },
  give: {
    title: 'እናትን እና ልጆቿን ይደግፉ',
    text: 'ልገሳዎ ለህፃናት እንክብካቤ፣ ለትምህርት ቁሳቁሶች፣ ለሙያ ስልጠና እና ለምግብ ድጋፍ ይውላል። ልገሳዎን በባንክ ወይም በቴሌብር ይላኩ።',
    bankTitle: 'የባንክ ዝውውር',
    bank: 'ባንክ',
    bankName: 'የኢትዮጵያ ንግድ ባንክ (CBE)',
    accountName: 'የሂሳብ ስም',
    accountNumber: 'የሂሳብ ቁጥር',
    swift: 'የስዊፍት ኮድ (ከኢትዮጵያ ውጭ ለሚላክ)',
    telebirrTitle: 'ቴሌብር',
    telebirrNumber: 'ስልክ ቁጥር',
    copy: 'ቅዳ',
    copied: 'ተቀድቷል',
    after: 'ገንዘቡን ከላኩ በኋላ መድረሱን እንድናረጋግጥ እና እንድናመሰግንዎ መልእክት ይላኩልን።',
    tell: 'በዋትስአፕ ይጻፉልን',
    tellMessage: 'ሰላም፣ ለሳሌም ከነዓን የበጎ አድራጎት ድርጅት ልገሳ ልኬያለሁ።',
    safety: 'የካርድ ቁጥርዎን ወይም የይለፍ ቃልዎን በፍጹም አንጠይቅም።',
  },
  contact: {
    title: 'ያግኙን',
    text: 'ለጋሾችን፣ በጎ ፈቃደኞችን፣ ተቋማትን እና ድርጅቶችን በደስታ እንቀበላለን። አብረውን ለመስራት ወይም በአዲስ አበባ የሚገኘውን ማዕከላችንን ለመጎብኘት ይጻፉልን።',
    address: 'አድራሻ',
    addressValue: 'ቦሌ ቡልቡላ፣ ወረዳ 12፣ አዲስ አበባ፣ ኢትዮጵያ',
    phone: 'ስልክ',
    telegram: 'ቴሌግራም',
    email: 'ኢሜይል',
    hours: 'የስራ ሰዓት',
    hoursValue: 'ከሰኞ እስከ ቅዳሜ፣ ከጠዋቱ 2:30 እስከ ከሰዓት 11:30 (የኢትዮጵያ ሰዓት)',
    nameLabel: 'ስምዎ',
    messageLabel: 'መልእክትዎ',
    whatsapp: 'በዋትስአፕ ላክ',
    emailSend: 'በኢሜይል ላክ',
    hint: 'መልእክትዎ ለመላክ ተዘጋጅቶ በዋትስአፕ ወይም በኢሜይል መተግበሪያዎ ይከፈታል።',
    missing: 'መጀመሪያ መልእክትዎን ይጻፉ።',
    subject: 'ከድረ-ገጹ የተላከ መልእክት',
  },
  footer: { rights: 'መብቱ በህግ የተጠበቀ ነው።' },
};

export const content: Record<Language, Content> = { en, ar, am };
