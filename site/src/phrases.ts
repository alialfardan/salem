import { createContext, useContext } from 'react';
import type { Language } from './config.ts';

const ORDER = ['am', 'ar', 'es', 'de', 'hi'] as const;

/** Short texts of the original site that existed only in English: [Amharic, Arabic, Spanish, German, Hindi]. */
export const PHRASES: Record<string, [string, string, string, string, string]> = {
  // Shared
  'Addis Ababa, Ethiopia': ['አዲስ አበባ፣ ኢትዮጵያ', 'أديس أبابا، إثيوبيا', 'Adís Abeba, Etiopía', 'Addis Abeba, Äthiopien', 'अदीस अबाबा, इथियोपिया'],
  'Bole Bulbula Woreda 12': ['ቦሌ ቡልቡላ ወረዳ 12', 'بولي بلبلا، ووريدا 12', 'Bole Bulbula, Woreda 12', 'Bole Bulbula, Woreda 12', 'बोले बुलबुला, वोरेडा 12'],
  'Bole Bulbula, Woreda 12 • Addis Ababa, Ethiopia': ['ቦሌ ቡልቡላ፣ ወረዳ 12 • አዲስ አበባ፣ ኢትዮጵያ', 'بولي بلبلا، ووريدا 12 • أديس أبابا، إثيوبيا', 'Bole Bulbula, Woreda 12 • Adís Abeba, Etiopía', 'Bole Bulbula, Woreda 12 • Addis Abeba, Äthiopien', 'बोले बुलबुला, वोरेडा 12 • अदीस अबाबा, इथियोपिया'],
  'Illustrative photos.': ['ፎቶዎቹ ለማሳያ ብቻ ናቸው።', 'الصور توضيحية.', 'Fotos ilustrativas.', 'Symbolbilder.', 'चित्र केवल उदाहरण के लिए हैं।'],
  'Support Salem Canaan': ['ሳሌም ከነዓንን ይደግፉ', 'ادعم سالم كنعان', 'Apoye a Salem Canaan', 'Salem Canaan unterstützen', 'सलेम कनान का सहयोग करें'],
  Donate: ['ይለግሱ', 'تبرع', 'Donar', 'Spenden', 'दान करें'],
  'Salem Canaan Charity Organization Emblem': ['የሳሌም ከነዓን የበጎ አድራጎት ድርጅት አርማ', 'شعار منظمة سالم كنعان الخيرية', 'Emblema de Salem Canaan Charity Organization', 'Emblem der Salem Canaan Charity Organization', 'सलेम कनान चैरिटी ऑर्गनाइजेशन का प्रतीक चिह्न'],

  // Menu
  'Select Language': ['ቋንቋ ይምረጡ', 'اختر اللغة', 'Seleccione el idioma', 'Sprache auswählen', 'भाषा चुनें'],
  'Toggle Navigation Menu': ['ማውጫውን ክፈት ወይም ዝጋ', 'فتح القائمة أو إغلاقها', 'Abrir o cerrar el menú', 'Menü öffnen oder schließen', 'मेनू खोलें या बंद करें'],

  // Home
  'BOLE BULBULA, WOREDA 12 • ADDIS ABABA, ETHIOPIA • REG. NO. 7455': ['ቦሌ ቡልቡላ፣ ወረዳ 12 • አዲስ አበባ፣ ኢትዮጵያ • የምዝገባ ቁጥር 7455', 'بولي بلبلا، ووريدا 12 • أديس أبابا، إثيوبيا • رقم التسجيل 7455', 'BOLE BULBULA, WOREDA 12 • ADÍS ABEBA, ETIOPÍA • N.º DE REGISTRO 7455', 'BOLE BULBULA, WOREDA 12 • ADDIS ABEBA, ÄTHIOPIEN • REG.-NR. 7455', 'बोले बुलबुला, वोरेडा 12 • अदीस अबाबा, इथियोपिया • पंजीकरण संख्या 7455'],
  TRUST: ['ታማኝነት', 'الثقة', 'CONFIANZA', 'VERTRAUEN', 'विश्वास'],
  FAITH: ['እምነት', 'الإيمان', 'FE', 'GLAUBE', 'आस्था'],
  LOVE: ['ፍቅር', 'المحبة', 'AMOR', 'LIEBE', 'प्रेम'],
  'Reg. 7455': ['ምዝገባ 7455', 'تسجيل 7455', 'Reg. 7455', 'Reg. 7455', 'पंजी. 7455'],
  'Addis Ababa Grassroots Mission': ['በአዲስ አበባ ማህበረሰብ ውስጥ ያለን ተልዕኮ', 'رسالة ميدانية في أديس أبابا', 'Misión comunitaria en Adís Abeba', 'Basisarbeit in Addis Abeba', 'अदीस अबाबा में ज़मीनी मिशन'],
  Transparency: ['ግልጽነት', 'الشفافية', 'Transparencia', 'Transparenz', 'पारदर्शिता'],
  'Hope & Vision': ['ተስፋ እና ራዕይ', 'الأمل والرؤية', 'Esperanza y visión', 'Hoffnung und Vision', 'आशा और दृष्टि'],
  Compassion: ['ርህራሄ', 'الرحمة', 'Compasión', 'Mitgefühl', 'करुणा'],
  '5 Pillars of Impact • Addis Ababa': ['5 የለውጥ ምሰሶዎች • አዲስ አበባ', '5 ركائز للأثر • أديس أبابا', '5 pilares de impacto • Adís Abeba', '5 Säulen der Wirkung • Addis Abeba', 'प्रभाव के 5 स्तंभ • अदीस अबाबा'],
  'Nurturing & Safety': ['እንክብካቤ እና ደህንነት', 'الرعاية والأمان', 'Cuidado y seguridad', 'Fürsorge und Sicherheit', 'देखभाल और सुरक्षा'],
  'School Access & Retention': ['ትምህርት መጀመር እና መቀጠል', 'الالتحاق بالمدرسة والاستمرار فيها', 'Acceso y permanencia escolar', 'Schulzugang und Schulverbleib', 'स्कूल में प्रवेश और निरंतरता'],
  'Vocational & Livelihood': ['ሙያ እና መተዳደሪያ', 'المهنة وسبل العيش', 'Oficio y medios de vida', 'Beruf und Lebensunterhalt', 'कौशल और आजीविका'],
  'Dignity & Prevention': ['ክብር እና መከላከል', 'الكرامة والوقاية', 'Dignidad y prevención', 'Würde und Prävention', 'गरिमा और रोकथाम'],
  'Independence & Inclusion': ['ራስን መቻል እና አካታችነት', 'الاستقلال والشمول', 'Independencia e inclusión', 'Selbstständigkeit und Teilhabe', 'आत्मनिर्भरता और समावेश'],

  'Latest Activities': ['የቅርብ ጊዜ ስራዎቻችን', 'آخر الأنشطة', 'Actividades recientes', 'Neueste Aktivitäten', 'हाल की गतिविधियाँ'],

  // About
  'Official Government Registration': ['ይፋዊ የመንግስት ምዝገባ', 'تسجيل حكومي رسمي', 'Registro oficial del Gobierno', 'Offizielle staatliche Registrierung', 'आधिकारिक सरकारी पंजीकरण'],
  'Targeted Community Support in Bole Bulbula': ['በቦሌ ቡልቡላ ትኩረት ያደረገ የማህበረሰብ ድጋፍ', 'دعم موجّه للمجتمع في بولي بلبلا', 'Apoyo comunitario específico en Bole Bulbula', 'Gezielte Hilfe für die Gemeinschaft in Bole Bulbula', 'बोले बुलबुला में लक्षित सामुदायिक सहायता'],
  'Mothers raising children alone': ['ልጆቻቸውን ብቻቸውን የሚያሳድጉ እናቶች', 'أمهات يربين أطفالهن بمفردهن', 'Madres que crían solas a sus hijos', 'Alleinerziehende Mütter', 'अकेले बच्चों का पालन करने वाली माताएँ'],
  'Mothers dependent on begging': ['በልመና የሚተዳደሩ እናቶች', 'أمهات يعتمدن على التسول', 'Madres que dependen de la mendicidad', 'Mütter, die vom Betteln leben', 'भिक्षावृत्ति पर निर्भर माताएँ'],
  'Childcare & schooling integration': ['የህፃናት እንክብካቤን ከትምህርት ጋር ማቀናጀት', 'الجمع بين رعاية الأطفال والتعليم', 'Cuidado infantil y escolarización', 'Kinderbetreuung und Schulbildung', 'बाल देखभाल और स्कूली शिक्षा का मेल'],
  'Vocational & livelihood support': ['የሙያ እና የመተዳደሪያ ድጋፍ', 'دعم مهني ودعم لسبل العيش', 'Apoyo profesional y de medios de vida', 'Hilfe für Beruf und Lebensunterhalt', 'व्यावसायिक और आजीविका सहायता'],
  'Sustainable pathways created through education, market-linked skills, and continuous support.': ['በትምህርት፣ ከገበያ ጋር በተያያዙ ክህሎቶች እና በቀጣይ ድጋፍ የሚፈጠሩ ዘላቂ መንገዶች።', 'مسارات مستدامة يصنعها التعليم والمهارات المرتبطة بالسوق والدعم المستمر.', 'Caminos sostenibles creados con educación, habilidades útiles para el mercado y apoyo continuo.', 'Nachhaltige Wege durch Bildung, marktnahe Fähigkeiten und dauerhafte Begleitung.', 'शिक्षा, बाज़ार से जुड़े कौशल और निरंतर सहयोग से बने स्थायी रास्ते।'],
  'Field Verification & Results': ['የመስክ ማረጋገጫ እና ውጤቶች', 'التحقق الميداني والنتائج', 'Verificación en el terreno y resultados', 'Prüfung vor Ort und Ergebnisse', 'क्षेत्रीय सत्यापन और परिणाम'],
  'Mothers identified in collaboration with local authorities for livelihood pathways.': ['ከአካባቢው ባለስልጣናት ጋር በመተባበር ለመተዳደሪያ ድጋፍ የተለዩ እናቶች።', 'أمهات تم تحديدهن بالتعاون مع السلطات المحلية لمسارات كسب العيش.', 'Madres identificadas con las autoridades locales para acceder a medios de vida.', 'Mütter, die gemeinsam mit den örtlichen Behörden für die Existenzförderung ermittelt wurden.', 'स्थानीय अधिकारियों के सहयोग से आजीविका सहायता के लिए चिन्हित माताएँ।'],
  'Children protected from street hardships with nurturing daycare and safe environments.': ['በመልካም የቀን እንክብካቤ እና ደህንነቱ በተጠበቀ አካባቢ ከጎዳና ችግር የተጠበቁ ህፃናት።', 'أطفال محميون من قسوة الشارع عبر رعاية نهارية حانية وبيئة آمنة.', 'Niños protegidos de la dureza de la calle con guardería y entornos seguros.', 'Kinder, die durch liebevolle Tagesbetreuung und sichere Orte vor der Not der Straße geschützt sind.', 'स्नेहपूर्ण दिवस देखभाल और सुरक्षित वातावरण से सड़क की कठिनाइयों से बचाए गए बच्चे।'],
  'Vulnerable children actively supported to enter, attend, and remain in formal schooling.': ['መደበኛ ትምህርት እንዲጀምሩ፣ እንዲከታተሉ እና እንዲቀጥሉ የሚደገፉ ተጋላጭ ህፃናት።', 'أطفال معرضون للخطر ندعمهم للالتحاق بالتعليم النظامي والانتظام والاستمرار فيه.', 'Niños vulnerables apoyados para ingresar, asistir y permanecer en la escuela.', 'Gefährdete Kinder, die dabei unterstützt werden, eine Schule zu beginnen, zu besuchen und dort zu bleiben.', 'कमज़ोर बच्चे जिन्हें औपचारिक स्कूल में प्रवेश, उपस्थिति और निरंतरता के लिए सहायता मिलती है।'],
  'Addis Ababa • Nationwide Ethiopia • Across Africa': ['አዲስ አበባ • መላው ኢትዮጵያ • መላው አፍሪካ', 'أديس أبابا • كل إثيوبيا • أنحاء أفريقيا', 'Adís Abeba • Toda Etiopía • Toda África', 'Addis Abeba • ganz Äthiopien • ganz Afrika', 'अदीस अबाबा • पूरा इथियोपिया • पूरा अफ़्रीका'],
  'Guiding Principles': ['መመሪያ መርሆዎች', 'المبادئ التي توجهنا', 'Principios que nos guían', 'Unsere Leitprinzipien', 'मार्गदर्शक सिद्धांत'],

  // Programs
  'Official Program Portfolio • Reg. No. 7455': ['ይፋዊ የፕሮግራሞች ዝርዝር • የምዝገባ ቁጥር 7455', 'البرامج الرسمية • رقم التسجيل 7455', 'Programas oficiales • N.º de registro 7455', 'Offizielle Programme • Reg.-Nr. 7455', 'आधिकारिक कार्यक्रम • पंजीकरण संख्या 7455'],
  'Safe & Nurturing Care': ['ደህንነቱ የተጠበቀ እና መልካም እንክብካቤ', 'رعاية آمنة وحانية', 'Cuidado seguro y afectuoso', 'Sichere und liebevolle Betreuung', 'सुरक्षित और स्नेहपूर्ण देखभाल'],
  'Bole Bulbula Daycare Hub, Addis Ababa': ['የቦሌ ቡልቡላ የህፃናት ቀን መዋያ፣ አዲስ አበባ', 'مركز الرعاية النهارية في بولي بلبلا، أديس أبابا', 'Centro de día de Bole Bulbula, Adís Abeba', 'Tagesstätte Bole Bulbula, Addis Abeba', 'बोले बुलबुला दिवस देखभाल केंद्र, अदीस अबाबा'],
  'Community Centers & Partner Public Schools': ['የማህበረሰብ ማዕከላት እና አጋር የመንግስት ትምህርት ቤቶች', 'المراكز المجتمعية والمدارس الحكومية الشريكة', 'Centros comunitarios y escuelas públicas asociadas', 'Gemeindezentren und öffentliche Partnerschulen', 'सामुदायिक केंद्र और सहयोगी सरकारी स्कूल'],
  'Vocational & Financial Independence': ['የሙያ እና የገንዘብ ነፃነት', 'الاستقلال المهني والمالي', 'Independencia profesional y económica', 'Berufliche und finanzielle Unabhängigkeit', 'व्यावसायिक और आर्थिक स्वतंत्रता'],
  'SCCO Women Livelihood Center': ['የSCCO የሴቶች መተዳደሪያ ማዕከል', 'مركز سبل العيش للنساء التابع للمنظمة', 'Centro de medios de vida para mujeres de SCCO', 'SCCO-Zentrum zur Existenzförderung von Frauen', 'SCCO महिला आजीविका केंद्र'],
  'Dignity & Violence Prevention': ['ክብር እና ጥቃትን መከላከል', 'الكرامة والوقاية من العنف', 'Dignidad y prevención de la violencia', 'Würde und Gewaltprävention', 'गरिमा और हिंसा की रोकथाम'],
  'Community Independence & Support': ['የማህበረሰብ ራስን መቻል እና ድጋፍ', 'استقلال المجتمع ودعمه', 'Independencia y apoyo comunitario', 'Selbstständigkeit und Hilfe in der Gemeinschaft', 'सामुदायिक आत्मनिर्भरता और सहायता'],
  'Addis Ababa Field Operations': ['የአዲስ አበባ የመስክ ስራዎች', 'العمل الميداني في أديس أبابا', 'Trabajo de campo en Adís Abeba', 'Arbeit vor Ort in Addis Abeba', 'अदीस अबाबा में क्षेत्रीय कार्य'],

  // Donations
  'Make a Direct Impact in Addis Ababa': ['በአዲስ አበባ ቀጥተኛ ለውጥ ያምጡ', 'اصنع أثراً مباشراً في أديس أبابا', 'Genere un impacto directo en Adís Abeba', 'Direkt in Addis Abeba helfen', 'अदीस अबाबा में सीधा बदलाव लाएँ'],
  'Immediate Relief': ['አስቸኳይ እርዳታ', 'إغاثة عاجلة', 'Ayuda inmediata', 'Soforthilfe', 'तत्काल राहत'],
  'Make a Direct Contribution': ['ቀጥታ ይለግሱ', 'تبرع مباشرة', 'Hacer una donación directa', 'Direkt spenden', 'सीधा योगदान करें'],
  'Continuous Stability': ['ዘላቂ መረጋጋት', 'استقرار مستمر', 'Estabilidad continua', 'Dauerhafte Stabilität', 'निरंतर स्थिरता'],
  'Browse Families & Children': ['ቤተሰቦችን እና ህፃናትን ይመልከቱ', 'تعرّف على احتياجات الأسر والأطفال', 'Ver familias y niños', 'Familien und Kinder ansehen', 'परिवारों और बच्चों को देखें'],
  'Advocacy & Community': ['ድምፅ መሆን እና ማህበረሰብ', 'المناصرة والمجتمع', 'Promoción y comunidad', 'Engagement und Gemeinschaft', 'जागरूकता और समुदाय'],
  'Volunteer & Share Our Story': ['በጎ ፈቃደኛ ይሁኑ፣ ታሪካችንን ያጋሩ', 'تطوّع وانشر قصتنا', 'Sea voluntario y comparta nuestra historia', 'Mithelfen und unsere Geschichte teilen', 'स्वयंसेवक बनें और हमारी कहानी साझा करें'],
  'Safe • Transparent': ['ደህንነቱ የተጠበቀ • ግልጽ', 'آمن • شفاف', 'Seguro • Transparente', 'Sicher • Transparent', 'सुरक्षित • पारदर्शी'],
  'Give Hope Today': ['ዛሬ ተስፋ ይስጡ', 'امنح الأمل اليوم', 'Dé esperanza hoy', 'Schenken Sie heute Hoffnung', 'आज ही आशा दें'],
  'Your gift supports nutritious meals, shelter assistance, and schooling in Addis Ababa.': ['ስጦታዎ በአዲስ አበባ ለተመጣጠነ ምግብ፣ ለመጠለያ ድጋፍ እና ለትምህርት ይውላል።', 'يدعم عطاؤك الوجبات المغذية والمساعدة في السكن والتعليم في أديس أبابا.', 'Su donación apoya comidas nutritivas, ayuda de vivienda y educación en Adís Abeba.', 'Ihre Spende unterstützt nahrhafte Mahlzeiten, Hilfe bei der Unterkunft und Schulbildung in Addis Abeba.', 'आपका दान अदीस अबाबा में पौष्टिक भोजन, आश्रय सहायता और शिक्षा में मदद करता है।'],
  'Open Donation Portal': ['የልገሳ ገጹን ይክፈቱ', 'افتح نافذة التبرع', 'Abrir la página de donación', 'Spendenfenster öffnen', 'दान पृष्ठ खोलें'],
  'By bank transfer or Telebirr': ['በባንክ ዝውውር ወይም በቴሌብር', 'بالتحويل البنكي أو تيليبير', 'Por transferencia bancaria o Telebirr', 'Per Banküberweisung oder Telebirr', 'बैंक ट्रांसफ़र या टेलीबिर से'],
  'Direct Sponsorship Program': ['ቀጥተኛ የድጋፍ ፕሮግራም', 'برنامج الكفالة المباشرة', 'Programa de apadrinamiento directo', 'Direktes Patenschaftsprogramm', 'प्रत्यक्ष प्रायोजन कार्यक्रम'],
  'Sponsor a Vulnerable Child or Mother': ['ተጋላጭ ህፃን ወይም እናት ይደግፉ', 'اكفل طفلاً أو أماً بحاجة إلى الدعم', 'Apadrine a un niño o una madre vulnerable', 'Patenschaft für ein Kind oder eine Mutter in Not', 'किसी ज़रूरतमंद बच्चे या माँ को प्रायोजित करें'],
  'Continuous monthly sponsorship brings permanent stability, food security, and education.': ['ቀጣይነት ያለው ወርሃዊ ድጋፍ ዘላቂ መረጋጋትን፣ የምግብ ዋስትናን እና ትምህርትን ያመጣል።', 'الكفالة الشهرية المستمرة تحقق استقراراً دائماً وأمناً غذائياً وتعليماً.', 'El apadrinamiento mensual continuo aporta estabilidad, seguridad alimentaria y educación.', 'Eine dauerhafte monatliche Patenschaft schafft Stabilität, sichere Ernährung und Bildung.', 'निरंतर मासिक प्रायोजन स्थायी स्थिरता, खाद्य सुरक्षा और शिक्षा लाता है।'],
  'These cards show typical needs, not named people.': ['እነዚህ ካርዶች የተለመዱ ፍላጎቶችን እንጂ የተወሰኑ ሰዎችን አያሳዩም።', 'تعرض هذه البطاقات احتياجات معتادة، لا أشخاصاً بعينهم.', 'Estas tarjetas muestran necesidades habituales, no personas concretas.', 'Diese Karten zeigen typische Bedürfnisse, keine bestimmten Personen.', 'ये कार्ड सामान्य ज़रूरतें दिखाते हैं, किसी विशेष व्यक्ति को नहीं।'],
  'Monthly Goal': ['ወርሃዊ ግብ', 'الهدف الشهري', 'Meta mensual', 'Monatsziel', 'मासिक लक्ष्य'],
  '/ month': ['/ በወር', '/ شهرياً', '/ mes', '/ Monat', '/ माह'],
  'Urgent Need': ['አስቸኳይ', 'حاجة عاجلة', 'Urgente', 'Dringend', 'तत्काल ज़रूरत'],
  'See the monthly needs': ['ወርሃዊ ፍላጎቶችን ይመልከቱ', 'اطّلع على الاحتياجات الشهرية', 'Ver las necesidades mensuales', 'Monatlichen Bedarf ansehen', 'मासिक ज़रूरतें देखें'],
  'Crucial Monthly Needs:': ['ዋና ዋና ወርሃዊ ፍላጎቶች፦', 'أهم الاحتياجات الشهرية:', 'Necesidades mensuales esenciales:', 'Wichtigster Bedarf pro Monat:', 'मुख्य मासिक ज़रूरतें:'],
  family: ['ቤተሰብ', 'أسرة', 'familia', 'Familie', 'परिवार'],
  child: ['ህፃን', 'طفل', 'niño', 'Kind', 'बच्चा'],
  mother: ['እናት', 'أم', 'madre', 'Mutter', 'माँ'],
  'A Mother & Her Children': ['እናት እና ልጆቿ', 'أم وأطفالها', 'Una madre y sus hijos', 'Eine Mutter und ihre Kinder', 'एक माँ और उसके बच्चे'],
  'A single mother who has lost her daily income and strives to keep her children nourished and attending primary school.': ['የዕለት ገቢዋን ያጣች እና ልጆቿን ለመመገብ እና በአንደኛ ደረጃ ትምህርት ቤት ለማቆየት የምትጥር ብቸኛ እናት።', 'أم وحيدة فقدت دخلها اليومي وتسعى لإطعام أطفالها وإبقائهم في المدرسة الابتدائية.', 'Una madre sola que perdió su ingreso diario y lucha por alimentar a sus hijos y mantenerlos en la escuela primaria.', 'Eine alleinerziehende Mutter ohne tägliches Einkommen, die alles tut, damit ihre Kinder satt werden und zur Grundschule gehen.', 'एक अकेली माँ जिसकी दैनिक आय छिन गई है और जो बच्चों को भोजन और प्राथमिक शिक्षा देने के लिए संघर्ष कर रही है।'],
  'Monthly Food Ration': ['ወርሃዊ የምግብ ራሽን', 'حصة غذائية شهرية', 'Ración mensual de alimentos', 'Monatliche Lebensmittelration', 'मासिक राशन'],
  'School Uniforms & Books': ['የትምህርት ቤት ዩኒፎርም እና መጻሕፍት', 'زي مدرسي وكتب', 'Uniformes y libros escolares', 'Schuluniformen und Bücher', 'स्कूल की वर्दी और किताबें'],
  'Safe Rent Subsidy': ['የቤት ኪራይ ድጋፍ', 'مساعدة في إيجار سكن آمن', 'Ayuda para un alquiler seguro', 'Mietzuschuss für sicheres Wohnen', 'सुरक्षित किराया सहायता'],
  'Sponsor a Family': ['ቤተሰብ ይደግፉ', 'اكفل أسرة', 'Apadrinar una familia', 'Patenschaft für eine Familie', 'एक परिवार को प्रायोजित करें'],
  'A Child in School': ['በትምህርት ላይ ያለ ህፃን', 'طفل في المدرسة', 'Un niño en la escuela', 'Ein Schulkind', 'स्कूल में एक बच्चा'],
  'A school-age child whose family struggles to afford required school books and nutritious daily meals.': ['ቤተሰቡ አስፈላጊ የትምህርት መጻሕፍትን እና የተመጣጠነ የዕለት ምግብ ለማሟላት የሚቸገር ለትምህርት የደረሰ ህፃን።', 'طفل في سن المدرسة تكافح أسرته لتوفير الكتب المدرسية والوجبات اليومية المغذية.', 'Un niño en edad escolar cuya familia apenas puede pagar los libros y las comidas nutritivas diarias.', 'Ein Kind im Schulalter, dessen Familie sich Schulbücher und nahrhafte Mahlzeiten kaum leisten kann.', 'स्कूल जाने की उम्र का बच्चा, जिसका परिवार किताबों और पौष्टिक दैनिक भोजन का खर्च मुश्किल से उठा पाता है।'],
  'Tuition & Learning Kit': ['የትምህርት ክፍያ እና መማሪያ ቁሳቁስ', 'الرسوم الدراسية وحقيبة التعلم', 'Matrícula y material escolar', 'Schulgeld und Lernmaterial', 'फ़ीस और शिक्षण सामग्री'],
  'Daily Balanced Meal': ['የተመጣጠነ የዕለት ምግብ', 'وجبة يومية متوازنة', 'Comida diaria equilibrada', 'Täglich eine ausgewogene Mahlzeit', 'रोज़ संतुलित भोजन'],
  'Preventive Healthcare Checkups': ['የመከላከያ የጤና ምርመራ', 'فحوص صحية وقائية', 'Revisiones médicas preventivas', 'Vorsorgeuntersuchungen', 'निवारक स्वास्थ्य जाँच'],
  'Sponsor a Child': ['ህፃን ይደግፉ', 'اكفل طفلاً', 'Apadrinar a un niño', 'Patenschaft für ein Kind', 'एक बच्चे को प्रायोजित करें'],
  'A Mother Starting Work (Artisan Sewing Micro-Grant)': ['ስራ የምትጀምር እናት (አነስተኛ የልብስ ስፌት ድጋፍ)', 'أم تبدأ عملها (منحة صغيرة للخياطة)', 'Una madre que empieza a trabajar (microayuda de costura)', 'Eine Mutter beginnt zu arbeiten (Kleinförderung fürs Nähen)', 'काम शुरू करती एक माँ (सिलाई हेतु छोटा अनुदान)'],
  'A manual sewing machine and raw cotton let a trained mother earn a sustainable income.': ['የእጅ ስፌት መኪና እና ጥጥ የሰለጠነች እናት ዘላቂ ገቢ እንድታገኝ ያስችላታል።', 'ماكينة خياطة يدوية وقطن خام يتيحان لأم مدرَّبة أن تكسب دخلاً مستداماً.', 'Una máquina de coser manual y algodón permiten a una madre formada obtener un ingreso sostenible.', 'Mit einer Handnähmaschine und Baumwolle kann eine ausgebildete Mutter dauerhaft Geld verdienen.', 'एक हाथ से चलने वाली सिलाई मशीन और कपास से प्रशिक्षित माँ स्थायी आय कमा सकती है।'],
  'Sewing Equipment Grant': ['የልብስ ስፌት መሳሪያ ድጋፍ', 'منحة معدات الخياطة', 'Ayuda para equipo de costura', 'Zuschuss für Nähausrüstung', 'सिलाई उपकरण अनुदान'],
  'Fabric Supply': ['የጨርቅ አቅርቦት', 'توفير الأقمشة', 'Suministro de telas', 'Stoffe', 'कपड़े की आपूर्ति'],
  'Micro-Enterprise Mentorship': ['የአነስተኛ ንግድ ምክር', 'إرشاد للمشاريع الصغيرة', 'Asesoría para microempresas', 'Begleitung für Kleinunternehmen', 'लघु उद्यम मार्गदर्शन'],
  'Sponsor a Mother': ['እናት ይደግፉ', 'اكفل أماً', 'Apadrinar a una madre', 'Patenschaft für eine Mutter', 'एक माँ को प्रायोजित करें'],
  'Official Bank Wire & Telebirr Credentials': ['ይፋዊ የባንክ እና የቴሌብር መረጃ', 'بيانات الحساب البنكي وتيليبير الرسمية', 'Datos oficiales del banco y de Telebirr', 'Offizielle Bank- und Telebirr-Daten', 'आधिकारिक बैंक और टेलीबिर विवरण'],
  'Direct bank accounts for wire transfers and large donations in Ethiopia.': ['በኢትዮጵያ ለባንክ ዝውውር እና ለትልቅ ልገሳ የሚያገለግሉ ቀጥተኛ ሂሳቦች።', 'حسابات مباشرة للتحويلات البنكية والتبرعات الكبيرة في إثيوبيا.', 'Cuentas directas para transferencias y donaciones grandes en Etiopía.', 'Direkte Konten für Überweisungen und größere Spenden in Äthiopien.', 'इथियोपिया में बैंक ट्रांसफ़र और बड़े दान के लिए सीधे खाते।'],
  'Commercial Bank of Ethiopia (CBE)': ['የኢትዮጵያ ንግድ ባንክ (CBE)', 'البنك التجاري الإثيوبي (CBE)', 'Banco Comercial de Etiopía (CBE)', 'Commercial Bank of Ethiopia (CBE)', 'कमर्शियल बैंक ऑफ़ इथियोपिया (CBE)'],
  'Donate Account': ['የልገሳ ሂሳብ', 'حساب التبرع', 'Cuenta de donación', 'Spendenkonto', 'दान खाता'],
  Branch: ['ቅርንጫፍ', 'الفرع', 'Sucursal', 'Filiale', 'शाखा'],
  'SWIFT Code': ['የSWIFT ኮድ', 'رمز SWIFT', 'Código SWIFT', 'SWIFT-Code', 'SWIFT कोड'],
  'Bole Bulbula Woreda 12 Branch, Addis Ababa': ['ቦሌ ቡልቡላ ወረዳ 12 ቅርንጫፍ፣ አዲስ አበባ', 'فرع بولي بلبلا ووريدا 12، أديس أبابا', 'Sucursal Bole Bulbula Woreda 12, Adís Abeba', 'Filiale Bole Bulbula Woreda 12, Addis Abeba', 'बोले बुलबुला वोरेडा 12 शाखा, अदीस अबाबा'],
  'Ethiopian Mobile Payment (Telebirr)': ['የሞባይል ክፍያ (ቴሌብር)', 'الدفع الإثيوبي بالجوال (تيليبير)', 'Pago móvil etíope (Telebirr)', 'Mobiles Bezahlen in Äthiopien (Telebirr)', 'इथियोपियाई मोबाइल भुगतान (टेलीबिर)'],
  'Official Phone': ['ይፋዊ ስልክ', 'الهاتف الرسمي', 'Teléfono oficial', 'Offizielle Telefonnummer', 'आधिकारिक फ़ोन'],
  'CBE Birr Account': ['የCBE ብር ሂሳብ', 'حساب CBE Birr', 'Cuenta CBE Birr', 'CBE-Birr-Konto', 'CBE Birr खाता'],
  'After your transfer, send us a message so we can confirm it.': ['ከላኩ በኋላ እንድናረጋግጥ መልእክት ይላኩልን።', 'بعد التحويل أرسل لنا رسالة لنؤكد وصوله.', 'Después de la transferencia, envíenos un mensaje para confirmarla.', 'Schreiben Sie uns nach der Überweisung, damit wir sie bestätigen können.', 'ट्रांसफ़र के बाद हमें संदेश भेजें ताकि हम उसकी पुष्टि कर सकें।'],

  // Donation window
  'Select Currency': ['ገንዘብ ይምረጡ', 'اختر العملة', 'Seleccione la moneda', 'Währung wählen', 'मुद्रा चुनें'],
  'Choose Donation Amount': ['የልገሳ መጠን ይምረጡ', 'اختر مبلغ التبرع', 'Elija el importe', 'Spendenbetrag wählen', 'दान राशि चुनें'],
  'Allocate Donation To': ['ልገሳው የሚውልበት', 'خصّص التبرع لـ', 'Destinar la donación a', 'Spende verwenden für', 'दान किसके लिए'],
  'Payment Method': ['የክፍያ መንገድ', 'طريقة الدفع', 'Forma de pago', 'Zahlungsart', 'भुगतान का तरीका'],
  'Bank Transfer': ['የባንክ ዝውውር', 'تحويل بنكي', 'Transferencia bancaria', 'Banküberweisung', 'बैंक ट्रांसफ़र'],
  Sponsorship: ['ድጋፍ', 'كفالة', 'Apadrinamiento', 'Patenschaft', 'प्रायोजन'],
  'Where Needed Most (Highest Priority in Addis Ababa)': ['በጣም በሚያስፈልግበት (በአዲስ አበባ ቅድሚያ የሚሰጠው)', 'حيث تشتد الحاجة (الأولوية القصوى في أديس أبابا)', 'Donde más se necesite (máxima prioridad en Adís Abeba)', 'Wo es am nötigsten ist (höchste Priorität in Addis Abeba)', 'जहाँ सबसे अधिक ज़रूरत हो (अदीस अबाबा में सर्वोच्च प्राथमिकता)'],
  '01. Childcare & Protection (Safe Daycare for Working Mothers)': ['01. የህፃናት እንክብካቤ እና ጥበቃ (ለሚሰሩ እናቶች የቀን መዋያ)', '01. رعاية الأطفال وحمايتهم (حضانة آمنة للأمهات العاملات)', '01. Cuidado y protección infantil (guardería segura para madres que trabajan)', '01. Kinderbetreuung und Kinderschutz (sichere Betreuung für arbeitende Mütter)', '01. बाल देखभाल और सुरक्षा (कामकाजी माताओं के लिए सुरक्षित दिवस देखभाल)'],
  '02. Education Support (Books, Uniforms, Fees & Tutoring)': ['02. የትምህርት ድጋፍ (መጻሕፍት፣ ዩኒፎርም፣ ክፍያ እና ማጠናከሪያ)', '02. دعم التعليم (كتب وزي ورسوم ودروس تقوية)', '02. Apoyo educativo (libros, uniformes, matrícula y refuerzo)', '02. Bildungsförderung (Bücher, Uniformen, Schulgeld und Nachhilfe)', '02. शिक्षा सहायता (किताबें, वर्दी, फ़ीस और ट्यूशन)'],
  '03. Women’s Economic Empowerment (Vocational & Micro-Grants)': ['03. የሴቶች ኢኮኖሚያዊ ማብቃት (ሙያ እና አነስተኛ የገንዘብ ድጋፍ)', '03. التمكين الاقتصادي للمرأة (تدريب مهني ومنح صغيرة)', '03. Empoderamiento económico de la mujer (formación y microayudas)', '03. Wirtschaftliche Stärkung von Frauen (Ausbildung und Kleinförderung)', '03. महिला आर्थिक सशक्तिकरण (प्रशिक्षण और छोटे अनुदान)'],
  '04. Women’s Protection (Safety & Gender Dignity Support)': ['04. የሴቶች ጥበቃ (ደህንነት እና ክብር)', '04. حماية المرأة (الأمان وصون الكرامة)', '04. Protección de la mujer (seguridad y dignidad)', '04. Schutz von Frauen (Sicherheit und Würde)', '04. महिला सुरक्षा (सुरक्षा और गरिमा)'],
  '05. Youth & Community Support (Elders & Disability Support)': ['05. የወጣቶች እና የማህበረሰብ ድጋፍ (ለአረጋውያን እና ለአካል ጉዳተኞች)', '05. دعم الشباب والمجتمع (كبار السن وذوو الإعاقة)', '05. Apoyo a jóvenes y comunidad (mayores y personas con discapacidad)', '05. Jugend- und Gemeinschaftshilfe (ältere Menschen und Menschen mit Behinderung)', '05. युवा एवं समुदाय सहायता (बुज़ुर्ग और दिव्यांग)'],
  'Emergency Food Relief (Direct Nutrition Packages)': ['አስቸኳይ የምግብ እርዳታ (የምግብ ጥቅሎች)', 'إغاثة غذائية عاجلة (طرود غذائية مباشرة)', 'Ayuda alimentaria de emergencia (paquetes de alimentos)', 'Lebensmittelnothilfe (direkte Lebensmittelpakete)', 'आपातकालीन खाद्य राहत (सीधे पोषण पैकेट)'],

  // Gallery
  'Community Gathering & Fellowship': ['የማህበረሰብ ስብሰባ እና አንድነት', 'لقاء المجتمع وتآلفه', 'Encuentro y convivencia comunitaria', 'Treffen und Gemeinschaft', 'सामुदायिक मिलन और भाईचारा'],
  'Mothers, elders, and families coming together in unity and mutual support.': ['እናቶች፣ አረጋውያን እና ቤተሰቦች በአንድነት እና በመደጋገፍ ሲሰባሰቡ።', 'أمهات وكبار سن وأسر يجتمعون على الوحدة والتكافل.', 'Madres, mayores y familias que se reúnen en unidad y apoyo mutuo.', 'Mütter, ältere Menschen und Familien kommen zusammen und helfen einander.', 'माताएँ, बुज़ुर्ग और परिवार एकता और आपसी सहयोग में साथ आते हैं।'],
  'Emergency Food Aid Distribution': ['አስቸኳይ የምግብ እርዳታ ማከፋፈል', 'توزيع مساعدات غذائية عاجلة', 'Reparto de ayuda alimentaria de emergencia', 'Verteilung von Lebensmittelnothilfe', 'आपातकालीन खाद्य सहायता वितरण'],
  'Essential flour, grains, cooking oil, and nutritious food packages for vulnerable households.': ['ለተጋላጭ ቤተሰቦች ዱቄት፣ እህል፣ ዘይት እና የተመጣጠነ የምግብ ጥቅል።', 'دقيق وحبوب وزيت طعام وطرود مغذية للأسر المحتاجة.', 'Harina, cereales, aceite y paquetes nutritivos para hogares vulnerables.', 'Mehl, Getreide, Speiseöl und nahrhafte Pakete für bedürftige Haushalte.', 'ज़रूरतमंद परिवारों के लिए आटा, अनाज, तेल और पौष्टिक खाद्य पैकेट।'],
  'Maternal Craft & Sewing Workshop': ['የእናቶች የእደ ጥበብ እና የስፌት ስልጠና', 'ورشة الخياطة والحرف للأمهات', 'Taller de costura y artesanía para madres', 'Näh- und Handwerkskurs für Mütter', 'माताओं के लिए सिलाई और शिल्प कार्यशाला'],
  'Artisan tailoring and small enterprise training to help mothers achieve economic independence.': ['እናቶች በኢኮኖሚ ራሳቸውን እንዲችሉ የልብስ ስፌት እና የአነስተኛ ንግድ ስልጠና።', 'تدريب على الخياطة والمشاريع الصغيرة لمساعدة الأمهات على الاستقلال الاقتصادي.', 'Formación en confección y pequeños negocios para la independencia económica de las madres.', 'Schneidern und Grundlagen für Kleinunternehmen, damit Mütter wirtschaftlich unabhängig werden.', 'माताओं को आर्थिक रूप से आत्मनिर्भर बनाने के लिए सिलाई और छोटे व्यवसाय का प्रशिक्षण।'],
  'Children Learning with Hope': ['በተስፋ የሚማሩ ህፃናት', 'أطفال يتعلمون بأمل', 'Niños que aprenden con esperanza', 'Kinder lernen voller Hoffnung', 'आशा के साथ सीखते बच्चे'],
  'School books, tutoring, and emotional support in a safe educational environment.': ['በደህና የትምህርት አካባቢ መጻሕፍት፣ ማጠናከሪያ ትምህርት እና የስሜት ድጋፍ።', 'كتب مدرسية ودروس تقوية ودعم نفسي في بيئة تعليمية آمنة.', 'Libros, refuerzo escolar y apoyo emocional en un entorno educativo seguro.', 'Schulbücher, Nachhilfe und seelische Unterstützung an einem sicheren Lernort.', 'सुरक्षित शैक्षिक वातावरण में किताबें, ट्यूशन और भावनात्मक सहयोग।'],
  'Agricultural Community Sustenance': ['የማህበረሰብ ግብርና', 'الزراعة لإعالة المجتمع', 'Agricultura para el sustento comunitario', 'Landwirtschaft für die Gemeinschaft', 'समुदाय के लिए खेती'],
  'Urban farming and cooperative gardens to sustain families.': ['ቤተሰቦችን ለመደገፍ የከተማ ግብርና እና የጋራ የአትክልት ስፍራዎች።', 'زراعة حضرية وحدائق تعاونية لإعالة الأسر.', 'Agricultura urbana y huertos cooperativos para sostener a las familias.', 'Stadtgärten und Gemeinschaftsbeete, die Familien versorgen.', 'परिवारों के भरण-पोषण के लिए शहरी खेती और सहकारी बगीचे।'],
  'Warm Meal Sharing for Children': ['ለህፃናት ትኩስ ምግብ ማካፈል', 'وجبات دافئة للأطفال', 'Comidas calientes para niños', 'Warme Mahlzeiten für Kinder', 'बच्चों के लिए गर्म भोजन'],
  'Hot, balanced meals that nourish both body and mind.': ['አካልን እና አእምሮን የሚገነቡ ትኩስ እና የተመጣጠኑ ምግቦች።', 'وجبات ساخنة متوازنة تغذي الجسد والعقل.', 'Comidas calientes y equilibradas que nutren cuerpo y mente.', 'Warme, ausgewogene Mahlzeiten, die Körper und Geist stärken.', 'गर्म और संतुलित भोजन जो शरीर और मन दोनों को पोषण देता है।'],
  'Mothers Health & Guidance Circle': ['የእናቶች የጤና እና የምክር ቡድን', 'حلقة صحة الأمهات وإرشادهن', 'Círculo de salud y orientación para madres', 'Gesundheits- und Beratungskreis für Mütter', 'माताओं का स्वास्थ्य और मार्गदर्शन समूह'],
  'Maternal nutrition and wellbeing support circles.': ['ለእናቶች የአመጋገብ እና የደህንነት ድጋፍ ቡድኖች።', 'حلقات دعم لتغذية الأمهات وعافيتهن.', 'Círculos de apoyo a la nutrición y el bienestar materno.', 'Gesprächskreise zu Ernährung und Wohlbefinden von Müttern.', 'माताओं के पोषण और कल्याण के लिए सहायता समूह।'],
  'Joy & Early Childhood Development': ['ደስታ እና የልጅነት ዕድገት', 'الفرح وتنمية الطفولة المبكرة', 'Alegría y desarrollo de la primera infancia', 'Freude und frühkindliche Entwicklung', 'आनंद और प्रारंभिक बाल विकास'],
  'Fostering creativity, emotional health, and joy among younger children.': ['በትንንሽ ልጆች ውስጥ ፈጠራን፣ የስሜት ጤንነትን እና ደስታን ማሳደግ።', 'تنمية الإبداع والصحة النفسية والفرح لدى الأطفال الصغار.', 'Fomentar la creatividad, la salud emocional y la alegría en los más pequeños.', 'Wir fördern Kreativität, seelische Gesundheit und Freude bei jüngeren Kindern.', 'छोटे बच्चों में रचनात्मकता, भावनात्मक स्वास्थ्य और आनंद को बढ़ावा देना।'],

  // Contact
  'Connect with our Addis Ababa Team': ['ከአዲስ አበባ ቡድናችን ጋር ይገናኙ', 'تواصل مع فريقنا في أديس أبابا', 'Contacte con nuestro equipo en Adís Abeba', 'Kontakt zu unserem Team in Addis Abeba', 'हमारी अदीस अबाबा टीम से जुड़ें'],
  'Reg. No. 7455 • In collaboration with local Women and Children Affairs Office': ['የምዝገባ ቁጥር 7455 • ከአካባቢው የሴቶችና ህፃናት ጉዳይ ጽህፈት ቤት ጋር በመተባበር', 'رقم التسجيل 7455 • بالتعاون مع المكتب المحلي لشؤون المرأة والطفل', 'N.º de registro 7455 • En colaboración con la oficina local de Mujeres y Niños', 'Reg.-Nr. 7455 • In Zusammenarbeit mit dem örtlichen Amt für Frauen und Kinder', 'पंजीकरण संख्या 7455 • स्थानीय महिला एवं बाल कार्यालय के सहयोग से'],
  'Voice calls & direct assistance': ['የስልክ ጥሪ እና ቀጥተኛ እገዛ', 'مكالمات صوتية ومساعدة مباشرة', 'Llamadas y atención directa', 'Anrufe und direkte Hilfe', 'फ़ोन कॉल और सीधी सहायता'],
  'Click to chat directly with our outreach team': ['ከቡድናችን ጋር በቀጥታ ለመወያየት ይጫኑ', 'اضغط للمحادثة مباشرة مع فريقنا', 'Pulse para chatear con nuestro equipo', 'Klicken Sie, um direkt mit unserem Team zu chatten', 'हमारी टीम से सीधे चैट करने के लिए क्लिक करें'],
  'Join for updates, announcements, and direct inquiries': ['ለአዳዲስ መረጃዎች፣ ማስታወቂያዎች እና ጥያቄዎች ይቀላቀሉ', 'انضم لمتابعة الأخبار والإعلانات وطرح الأسئلة', 'Únase para recibir novedades, anuncios y hacer consultas', 'Für Neuigkeiten, Ankündigungen und direkte Fragen', 'अपडेट, घोषणाओं और सीधे सवालों के लिए जुड़ें'],
  'Direct humanitarian support & institutional partnerships': ['ቀጥተኛ የሰብአዊ ድጋፍ እና የተቋማት አጋርነት', 'الدعم الإنساني المباشر والشراكات المؤسسية', 'Ayuda humanitaria directa y alianzas institucionales', 'Direkte humanitäre Hilfe und institutionelle Partnerschaften', 'सीधी मानवीय सहायता और संस्थागत साझेदारी'],
  'Send Us a Message': ['መልእክት ይላኩልን', 'أرسل لنا رسالة', 'Envíenos un mensaje', 'Schreiben Sie uns', 'हमें संदेश भेजें'],
  'Fill out the form below to reach our team in Bole Bulbula, Addis Ababa.': ['በአዲስ አበባ ቦሌ ቡልቡላ ያለውን ቡድናችንን ለማግኘት ከዚህ በታች ያለውን ቅጽ ይሙሉ።', 'املأ النموذج أدناه للتواصل مع فريقنا في بولي بلبلا، أديس أبابا.', 'Rellene el formulario para contactar con nuestro equipo en Bole Bulbula, Adís Abeba.', 'Über dieses Formular erreichen Sie unser Team in Bole Bulbula, Addis Abeba.', 'बोले बुलबुला, अदीस अबाबा में हमारी टीम से संपर्क के लिए नीचे दिया फ़ॉर्म भरें।'],
  'e.g. Rachel Adams': ['ለምሳሌ፦ ሰላም አበበ', 'مثال: سارة أحمد', 'p. ej., María García', 'z. B. Anna Müller', 'जैसे: अनीता शर्मा'],
  'e.g. Partnership Proposal / Volunteer': ['ለምሳሌ፦ የአጋርነት ሀሳብ / በጎ ፈቃደኝነት', 'مثال: اقتراح شراكة / تطوع', 'p. ej., propuesta de colaboración / voluntariado', 'z. B. Partnerschaft / Ehrenamt', 'जैसे: साझेदारी प्रस्ताव / स्वयंसेवा'],
  'How can we collaborate or assist you?': ['እንዴት ልንተባበር ወይም ልንረዳዎ እንችላለን?', 'كيف يمكننا التعاون معك أو مساعدتك؟', '¿Cómo podemos colaborar o ayudarle?', 'Wie können wir zusammenarbeiten oder Ihnen helfen?', 'हम कैसे सहयोग या सहायता कर सकते हैं?'],
};

/** Gives an English phrase in the chosen language. A text without a translation stays as it is. */
export function translatePhrase(lang: Language, text: string): string {
  return lang === 'en' ? text : PHRASES[text]?.[ORDER.indexOf(lang)] ?? text;
}

export const LanguageContext = createContext<Language>('en');

export function useSay(): (text: string) => string {
  const lang = useContext(LanguageContext);
  return (text) => translatePhrase(lang, text);
}
