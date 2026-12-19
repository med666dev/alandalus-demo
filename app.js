/* Clinique Dentaire Al Andalus — interactions du site de démonstration.
   - Bascule français / arabe (tout le texte, y compris le sens de lecture)
   - Formulaire de rendez-vous qui ouvre WhatsApp, pré-rempli
   - Assistant de réception : réponses écrites à l'avance, français et darija.
     Aucun modèle, aucune clé, aucune latence : il répond toujours. */

(function () {
  'use strict';

  var PHONE = '06 96 75 09 66';
  var TEL = 'tel:+212696750966';
  var WA_NUMBER = '212696750966';
  var WA = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Bonjour, je souhaite un rendez-vous à la clinique dentaire.');

  /* ------------------------------------------------------------------ */
  /* Traductions                                                         */
  /* ------------------------------------------------------------------ */
  var I18N = {
    fr: {
      'skip': 'Aller au contenu',
      'demo.bar': 'Aperçu non officiel — cette page est une proposition de site. Ce n’est pas le site de la clinique.',
      'demo.close': 'Masquer cet avertissement',
      'brand.name': 'Clinique Dentaire Al Andalus',
      'brand.sub': 'Dr Biyad Mohammed Chouaib · El Jadida',
      'nav.services': 'Soins', 'nav.how': 'Déroulement', 'nav.reviews': 'Avis', 'nav.faq': 'FAQ', 'nav.contact': 'Accès',
      'cta.book': 'Prendre rendez-vous', 'cta.bookShort': 'Rendez-vous', 'cta.call': 'Appeler le 06 96 75 09 66', 'cta.whatsapp': 'WhatsApp', 'cta.callShort': 'Appeler',
      'hero.eyebrow': 'Cabinet dentaire · El Jadida, Av. Ben Badis',
      'hero.h1a': 'Des soins dentaires',
      'hero.h1b': 'simples, propres et sans stress.',
      'hero.lede': 'Soins courants, esthétique du sourire et urgences dentaires, sur rendez-vous, à El Jadida. Vous appelez, vous avez une réponse, vous êtes reçu.',
      'trust.reviews': 'sur Google · 99 avis', 'trust.place': 'Av. Ben Badis, El Jadida', 'trust.fast': 'Réponse rapide par téléphone',

      'urgent.title': 'Urgence dentaire',
      'urgent.text': 'Douleur forte, dent cassée, saignement ou gonflement : n’attendez pas. Appelez la clinique, on vous dit tout de suite quoi faire et quand venir. En attendant : évitez le chaud, le sucre et le froid, et ne percez pas un abcès vous-même.',

      'services.eyebrow': 'Soins', 'services.title': 'Ce que nous soignons',
      'services.sub': 'Du contrôle de routine à l’implant, chaque soin commence par une explication claire et un devis avant de commencer.',
      'svc.care.t': 'Soins courants',
      'svc.care.d': 'Caries, plombages, dents cassées : on répare vite et proprement, avec une anesthésie faite pour que ça ne fasse pas mal.',
      'svc.scale.t': 'Détartrage',
      'svc.scale.d': 'Nettoyage complet du tartre et de la plaque, pour des gencives saines et une haleine fraîche. À refaire une à deux fois par an.',
      'svc.white.t': 'Blanchiment',
      'svc.white.d': 'Un sourire plus clair, sans abîmer l’émail : la teinte de départ est évaluée avant, et le résultat est expliqué honnêtement.',
      'svc.implant.t': 'Implants',
      'svc.implant.d': 'Remplacer une dent manquante par une dent fixe, avec un bilan et un devis détaillé avant toute intervention.',
      'svc.ortho.t': 'Orthodontie',
      'svc.ortho.d': 'Alignement des dents chez l’enfant et l’adulte : l’appareil est choisi après examen, en fonction du cas et du budget.',
      'svc.emerg.t': 'Urgences dentaires',
      'svc.emerg.d': 'Douleur forte, dent cassée, saignement ou abcès : appelez directement, on vous dit tout de suite quoi faire.',

      'how.eyebrow': 'Comment ça se passe', 'how.title': 'Trois étapes, pas de complication',
      'how.s1.t': 'Vous appelez', 'how.s1.d': 'Un appel au 06 96 75 09 66, ou un message WhatsApp si c’est plus simple pour vous.',
      'how.s2.t': 'On vous donne un créneau', 'how.s2.d': 'La clinique vous propose un jour et une heure, et vous dit ce qu’il faut prévoir.',
      'how.s3.t': 'Vous venez', 'how.s3.d': 'Examen, explication claire du soin à faire, puis devis avant de commencer.',

      'why.eyebrow': 'La clinique', 'why.title': 'Pourquoi les patients recommandent Al Andalus',
      'why.sub': 'La clinique ne communique pas encore en ligne. Ce sont ses patients qui parlent pour elle.',
      'why.1.t': '5,0 sur Google, 99 avis', 'why.1.d': 'Une note parfaite sur près d’une centaine d’avis, ce qui est rare pour un cabinet dentaire.',
      'why.2.t': 'À El Jadida, Av. Ben Badis', 'why.2.d': 'Un emplacement simple à trouver et à expliquer à un proche, en plein El Jadida.',
      'why.3.t': 'On répond, et vite', 'why.3.d': 'Un appel suffit pour avoir une réponse claire : disponibilité, déroulé du soin, ordre de prix.',
      'why.count': '99 avis Google',
      'why.quote': 'La note et le nombre d’avis de la fiche Google de la clinique. Aucun avis n’est cité ni modifié ici.',
      'why.note': 'Source : fiche Google publique de la clinique.',

      'form.eyebrow': 'Rendez-vous', 'form.title': 'Demander un rendez-vous',
      'form.sub': 'Remplissez ces champs : le message s’ouvre dans WhatsApp, prêt à envoyer. La clinique confirme le créneau par téléphone ou par message.',
      'form.alt': 'Vous préférez parler à quelqu’un ? Appelez le 06 96 75 09 66.',
      'form.name': 'Nom et prénom', 'form.name.ph': 'Votre nom',
      'form.phone': 'Téléphone', 'form.phone.ph': '06 …',
      'form.day': 'Jour souhaité', 'form.day.ph': 'Ex. mardi ou 24/12',
      'form.time': 'Heure souhaitée', 'form.time.ph': 'Ex. matin, 15h',
      'form.reason': 'Motif',
      'form.reason.choose': 'Choisir…', 'form.reason.check': 'Consultation / contrôle', 'form.reason.scale': 'Détartrage',
      'form.reason.care': 'Carie / soin', 'form.reason.white': 'Blanchiment', 'form.reason.implant': 'Implant',
      'form.reason.ortho': 'Orthodontie', 'form.reason.emerg': 'Urgence / douleur',
      'form.send': 'Envoyer sur WhatsApp',
      'form.note': 'Aucune donnée n’est stockée sur ce site : le message part directement dans WhatsApp.',
      'form.error': 'Ajoutez au moins votre nom et votre téléphone.',

      'faq.eyebrow': 'FAQ', 'faq.title': 'Les questions que l’on nous pose',
      'faq.q1': 'J’ai très mal, est-ce une urgence ?',
      'faq.a1': 'Une douleur forte, une dent cassée, un saignement ou un gonflement sont des urgences : appelez la clinique au 06 96 75 09 66 sans attendre. En attendant le rendez-vous, évitez le chaud, le froid et le sucre, et ne percez pas un abcès vous-même.',
      'faq.q2': 'Comment se passe un premier rendez-vous ?',
      'faq.a2': 'Le premier rendez-vous sert d’abord à examiner et à expliquer ce qu’il y a à faire, puis à donner un devis avant de commencer. Pour la liste exacte des documents à apporter, demandez-le à la clinique par téléphone.',
      'faq.q3': 'Travaillez-vous avec les mutuelles ?',
      'faq.a3': 'Les remboursements dépendent de votre contrat et de votre organisme. Demandez à la clinique, au téléphone, si elle travaille avec le vôtre et quelles pièces il faut fournir : c’est la réponse la plus fiable.',
      'faq.q4': 'Le blanchiment abîme-t-il les dents ?',
      'faq.a4': 'Un blanchiment encadré par un dentiste n’abîme pas l’émail : la teinte de départ est évaluée, la technique est choisie selon votre cas, et le résultat réel est expliqué avant de commencer. Les tarifs sont à demander à la clinique.',
      'faq.q5': 'Un implant, ça se passe comment ?',
      'faq.a5': 'Un implant remplace une dent manquante par une dent fixe. Il faut d’abord un examen et un bilan, puis un devis détaillé avant toute intervention. La durée du traitement et le tarif dépendent du cas : ils se discutent au rendez-vous.',
      'faq.q6': 'J’ai peur du dentiste, est-ce un problème ?',
      'faq.a6': 'C’est très courant, et ce n’est pas un problème. Dites-le à la clinique quand vous prenez rendez-vous, pour que le rendez-vous soit organisé en conséquence : on avance à votre rythme, et vous pouvez demander une pause à tout moment.',
      'faq.q7': 'Comment payer la consultation ?',
      'faq.a7': 'Les moyens de paiement acceptés et le montant de la consultation sont à confirmer directement avec la clinique au 06 96 75 09 66 : demandez-le au moment du rendez-vous, vous aurez le montant exact avant de venir.',
      'faq.q8': 'Et pour un enfant ?',
      'faq.a8': 'Précisez l’âge de l’enfant quand vous appelez : la clinique vous dira comment le rendez-vous est organisé et combien de temps prévoir.',

      'info.eyebrow': 'Accès & contact', 'info.title': 'Venir, appeler, écrire',
      'info.addr.t': 'Adresse', 'info.addr.d': 'Lot Garden City, villa 6 — 6 Av. Ben Badis, El Jadida 24000', 'info.addr.n': 'Quartier Ibn Badiss, El Jadida.',
      'info.tel.t': 'Téléphone', 'info.tel.n': 'Appels et WhatsApp.', 'info.tel.lang': 'Consultations en français.',
      'info.dir.gmaps': 'Itinéraire Google Maps', 'info.dir.waze': 'Waze',
      'info.hours.t': 'Horaires', 'info.hours.l1': 'Lun – Ven : 10h – 19h', 'info.hours.l2': 'Sam : 10h – 16h', 'info.hours.l3': 'Dim : fermé',
      'info.hours.rdv': 'Consultations sur rendez-vous.',
      'info.hours.n': 'Horaires indicatifs, relevés dans des annuaires publics — confirmez par téléphone.',
      'info.cta.t': 'Prendre rendez-vous', 'info.cta.n': 'Le plus rapide : un appel. Sinon, un message WhatsApp avec votre disponibilité.',
      'info.note': 'Note pour la clinique : l’adresse et les horaires viennent d’annuaires publics et sont à confirmer par la clinique. Le téléphone, la note Google et la localisation viennent de la fiche Google publique.',

      'final.title': 'Une dent qui fait mal n’attend pas.', 'final.sub': 'Appelez la clinique, on vous répond.',
      'foot.line': 'Dr Biyad Mohammed Chouaib · 6 Av. Ben Badis, El Jadida · 06 96 75 09 66',
      'foot.demo': 'Démo — site proposé, non officiel.',

      'chat.fab': 'Une question ?', 'chat.title': 'Assistant — Clinique Dentaire Al Andalus', 'chat.sub': 'Dr Biyad Mohammed Chouaib · réponses automatiques · démo',
      'chat.ph': 'Écrivez votre question…', 'chat.foot': 'Pour un rendez-vous :'
    },

    ar: {
      'skip': 'الانتقال إلى المحتوى',
      'demo.bar': 'معاينة غير رسمية — هذه الصفحة اقتراح موقع، وليست الموقع الرسمي للعيادة.',
      'demo.close': 'إخفاء هذا التنبيه',
      'brand.name': 'عيادة الأندلس لطب الأسنان',
      'brand.sub': 'د. بياض محمد شعيب · الجديدة',
      'nav.services': 'العلاجات', 'nav.how': 'كيف تسير الأمور', 'nav.reviews': 'التقييمات', 'nav.faq': 'أسئلة شائعة', 'nav.contact': 'الوصول',
      'cta.book': 'احجز موعداً', 'cta.bookShort': 'موعد', 'cta.call': 'اتصل على 06 96 75 09 66', 'cta.whatsapp': 'واتساب', 'cta.callShort': 'اتصل',
      'hero.eyebrow': 'عيادة أسنان · الجديدة، شارع بن باديس',
      'hero.h1a': 'علاج أسنان',
      'hero.h1b': 'بسيط، نظيف، وبلا توتر.',
      'hero.lede': 'علاجات عادية، تجميل الابتسامة وطوارئ الأسنان، بموعد مسبق، في الجديدة. تتصل، تحصل على جواب، وتُستقبل.',
      'trust.reviews': '99 تقييماً على غوغل', 'trust.place': 'شارع بن باديس، الجديدة', 'trust.fast': 'جواب سريع عبر الهاتف',

      'urgent.title': 'طوارئ الأسنان',
      'urgent.text': 'ألم قوي، سن مكسور، نزيف أو انتفاخ: لا تنتظر. اتصل بالعيادة، ونقول لك فوراً ما يجب فعله ومتى تأتي. في انتظار الموعد: تجنّب الساخن والسكريات والبارد، ولا تفتح الخرّاج بنفسك.',

      'services.eyebrow': 'العلاجات', 'services.title': 'ما نعالجه',
      'services.sub': 'من الفحص الدوري إلى الزرع، كل علاج يبدأ بشرح واضح وتقدير للثمن قبل البدء.',
      'svc.care.t': 'علاجات عادية',
      'svc.care.d': 'التسوس، الحشو، الأسنان المكسورة: نصلح بسرعة ونظافة، مع تخدير مريح.',
      'svc.scale.t': 'إزالة الجير',
      'svc.scale.d': 'تنظيف كامل للجير واللويحة، للثة سليمة ونفس منعش. يُنصح به مرة أو مرتين في السنة.',
      'svc.white.t': 'تبييض الأسنان',
      'svc.white.d': 'ابتسامة أفتح دون إتلاف المينا: نقيّم اللون قبل، ونشرح النتيجة بصدق.',
      'svc.implant.t': 'زرع الأسنان',
      'svc.implant.d': 'تعويض سن مفقود بسن ثابت، مع فحص وتقدير مفصل للثمن قبل أي تدخل.',
      'svc.ortho.t': 'تقويم الأسنان',
      'svc.ortho.d': 'ترتيب الأسنان عند الأطفال والكبار: يُختار الجهاز بعد الفحص، حسب الحالة والميزانية.',
      'svc.emerg.t': 'طوارئ الأسنان',
      'svc.emerg.d': 'ألم قوي، سن مكسور، نزيف أو خرّاج: اتصل مباشرة، ونقول لك فوراً ما يجب فعله.',

      'how.eyebrow': 'كيف تسير الأمور', 'how.title': 'ثلاث خطوات، بلا تعقيد',
      'how.s1.t': 'تتصل', 'how.s1.d': 'مكالمة على 06 96 75 09 66، أو رسالة واتساب إن كان أسهل لك.',
      'how.s2.t': 'نعطيك موعداً', 'how.s2.d': 'تقترح العيادة يوماً وساعة، وتخبرك بما يجب تحضيره.',
      'how.s3.t': 'تحضر', 'how.s3.d': 'فحص، شرح واضح للعلاج، ثم تقدير للثمن قبل البدء.',

      'why.eyebrow': 'العيادة', 'why.title': 'لماذا يوصي المرضى بعيادة الأندلس',
      'why.sub': 'العيادة لا تتواصل بعد عبر الإنترنت. مرضاؤها هم من يتحدثون عنها.',
      'why.1.t': '5,0 على غوغل، 99 تقييماً', 'why.1.d': 'علامة كاملة على قرابة مئة تقييم، وهذا نادر في عيادات الأسنان.',
      'why.2.t': 'في الجديدة، شارع بن باديس', 'why.2.d': 'مكان سهل الوصول وسهل الشرح لأي شخص، في قلب الجديدة.',
      'why.3.t': 'نجيب، وبسرعة', 'why.3.d': 'مكالمة واحدة تكفي لجواب واضح: التوفر، سير العلاج، وتقدير الثمن.',
      'why.count': '99 تقييماً على غوغل',
      'why.quote': 'العلامة وعدد التقييمات من صفحة العيادة على Google. لا يُقتبس أي تقييم ولا يُعدّل هنا.',
      'why.note': 'المصدر: صفحة العيادة العامة على غوغل.',

      'form.eyebrow': 'الموعد', 'form.title': 'طلب موعد',
      'form.sub': 'املأ هذه الخانات: تُفتح الرسالة في واتساب جاهزة للإرسال. تؤكد العيادة الموعد بالهاتف أو برسالة.',
      'form.alt': 'تفضل التحدث مع شخص؟ اتصل على 06 96 75 09 66.',
      'form.name': 'الاسم الكامل', 'form.name.ph': 'اسمك',
      'form.phone': 'الهاتف', 'form.phone.ph': '06 …',
      'form.day': 'اليوم المناسب', 'form.day.ph': 'مثال: الثلاثاء أو 24/12',
      'form.time': 'الساعة المناسبة', 'form.time.ph': 'مثال: صباحاً، 15:00',
      'form.reason': 'سبب الزيارة',
      'form.reason.choose': 'اختر…', 'form.reason.check': 'فحص / مراقبة', 'form.reason.scale': 'إزالة الجير',
      'form.reason.care': 'تسوس / علاج', 'form.reason.white': 'تبييض', 'form.reason.implant': 'زرع سن',
      'form.reason.ortho': 'تقويم', 'form.reason.emerg': 'طوارئ / ألم',
      'form.send': 'إرسال عبر واتساب',
      'form.note': 'لا تُحفظ أي بيانات في هذا الموقع: الرسالة تذهب مباشرة إلى واتساب.',
      'form.error': 'أضف على الأقل اسمك وهاتفك.',

      'faq.eyebrow': 'أسئلة شائعة', 'faq.title': 'الأسئلة التي تُطرح علينا',
      'faq.q1': 'عندي ألم قوي، هل هي حالة طوارئ؟',
      'faq.a1': 'الألم القوي، السن المكسور، النزيف أو الانتفاخ حالات طوارئ: اتصل بالعيادة على 06 96 75 09 66 دون انتظار. في انتظار الموعد، تجنّب الساخن والبارد والسكريات، ولا تفتح الخرّاج بنفسك.',
      'faq.q2': 'كيف يسير الموعد الأول؟',
      'faq.a2': 'الموعد الأول مخصص للفحص وشرح ما يجب فعله، ثم تقدير الثمن قبل البدء. أما الوثائق المطلوبة بالضبط، فاسأل العيادة هاتفياً.',
      'faq.q3': 'هل تتعاملون مع التأمين الصحي؟',
      'faq.a3': 'التعويض يتوقف على عقدك وصندوقك. اسأل العيادة هاتفياً إن كانت تتعامل مع صندوقك وما الوثائق المطلوبة: هذا هو الجواب الأدق.',
      'faq.q4': 'هل التبييض يُتلف الأسنان؟',
      'faq.a4': 'التبييض بإشراف طبيب أسنان لا يُتلف المينا: يُقيّم اللون قبل، وتُختار الطريقة حسب حالتك، وتُشرح النتيجة الحقيقية قبل البدء. الأسعار تُطلب من العيادة.',
      'faq.q5': 'كيف يتم زرع السن؟',
      'faq.a5': 'الزرع يعوّض سناً مفقوداً بسن ثابت. يحتاج أولاً فحصاً وتقييماً، ثم تقديراً مفصلاً للثمن قبل أي تدخل. المدة والثمن يختلفان حسب الحالة ويُناقشان في الموعد.',
      'faq.q6': 'أخاف من طبيب الأسنان، هل هذا مشكل؟',
      'faq.a6': 'هذا شائع جداً وليس مشكلاً. قل ذلك للعيادة عند حجز الموعد حتى يُنظَّم الموعد على ذلك: نتقدم بالسرعة التي تناسبك، ويمكنك طلب توقف في أي لحظة.',
      'faq.q7': 'كيف أدفع ثمن الاستشارة؟',
      'faq.a7': 'وسائل الدفع المقبولة وثمن الاستشارة يُؤكَّدان مباشرة مع العيادة على 06 96 75 09 66: اطلبهما عند الموعد لتعرف المبلغ بالضبط قبل الحضور.',
      'faq.q8': 'وماذا عن الأطفال؟',
      'faq.a8': 'اذكر سن الطفل عند الاتصال: ستخبرك العيادة كيف يُنظَّم الموعد وكم من الوقت يجب تخصيصه.',

      'info.eyebrow': 'الوصول والتواصل', 'info.title': 'الحضور، الاتصال، المراسلة',
      'info.addr.t': 'العنوان', 'info.addr.d': 'لوت غاردن سيتي، فيلا 6 — شارع بن باديس، الجديدة 24000', 'info.addr.n': 'حي ابن باديس، الجديدة.',
      'info.tel.t': 'الهاتف', 'info.tel.n': 'مكالمات وواتساب.', 'info.tel.lang': 'الاستشارات بالفرنسية.',
      'info.dir.gmaps': 'الاتجاهات على Google Maps', 'info.dir.waze': 'Waze',
      'info.hours.t': 'أوقات العمل', 'info.hours.l1': 'الاثنين – الجمعة: ⁦10:00 – 19:00⁩', 'info.hours.l2': 'السبت: ⁦10:00 – 16:00⁩', 'info.hours.l3': 'الأحد: مغلق',
      'info.hours.rdv': 'الاستشارات بموعد مسبق.',
      'info.hours.n': 'الأوقات إرشادية من أدلة عامة — أكّدوا بالهاتف.',
      'info.cta.t': 'احجز موعداً', 'info.cta.n': 'الأسرع: مكالمة. أو رسالة واتساب مع الوقت المناسب لك.',
      'info.note': 'ملاحظة للعيادة: العنوان وأوقات العمل من أدلة عامة ويجب تأكيدهما من العيادة. الهاتف والتقييم والموقع من صفحة العيادة العامة على Google.',

      'final.title': 'سن يؤلم لا ينتظر.', 'final.sub': 'اتصل بالعيادة، سنجيبك.',
      'foot.line': 'الدكتور بياض محمد شعيب · شارع بن باديس، الجديدة · ⁦06 96 75 09 66⁩',
      'foot.demo': 'نموذج — موقع مقترح، غير رسمي.',

      'chat.fab': 'سؤال؟', 'chat.title': 'المساعد — عيادة الأندلس لطب الأسنان', 'chat.sub': 'د. بياض محمد شعيب · أجوبة تلقائية · نموذج',
      'chat.ph': 'اكتب سؤالك…', 'chat.foot': 'لحجز موعد:'
    }
  };

  /* ------------------------------------------------------------------ */
  /* Langue                                                              */
  /* ------------------------------------------------------------------ */
  var lang = 'fr';

  function applyLang(next) {
    lang = next === 'ar' ? 'ar' : 'fr';
    var dict = I18N[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    updateOpenState(lang);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) nodes[i].textContent = dict[key];
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phs.length; j++) {
      var k = phs[j].getAttribute('data-i18n-ph');
      if (dict[k]) phs[j].setAttribute('placeholder', dict[k]);
    }
    var arias = document.querySelectorAll('[data-i18n-label]');
    for (var a = 0; a < arias.length; a++) {
      var ak = arias[a].getAttribute('data-i18n-label');
      if (dict[ak]) arias[a].setAttribute('aria-label', dict[ak]);
    }
    var labels = document.querySelectorAll('[data-lang-label]');
    for (var l = 0; l < labels.length; l++) {
      labels[l].classList.toggle('is-on', labels[l].getAttribute('data-lang-label') === lang);
    }
    try { localStorage.setItem('alandalus_lang', lang); } catch (e) {}

    if (chatStarted) {
      resetChat();
    }
  }

  var demoBar = document.getElementById('demoBar');
  var demoBarClose = document.getElementById('demoBarClose');
  if (demoBar && demoBarClose) {
    demoBarClose.addEventListener('click', function () {
      document.documentElement.setAttribute('data-demo', 'off');
      try { localStorage.setItem('alandalus_demo_bar', 'off'); } catch (e) {}
    });
  }

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(lang === 'fr' ? 'ar' : 'fr');
    });
  }

  /* ------------------------------------------------------------------ */
  /* Formulaire de rendez-vous -> WhatsApp                               */
  /* ------------------------------------------------------------------ */
  var rdvForm = document.getElementById('rdvForm');
  var formError = document.getElementById('formError');

  if (rdvForm) {
    rdvForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('f-name').value || '').trim();
      var phone = (document.getElementById('f-phone').value || '').trim();
      var day = (document.getElementById('f-day').value || '').trim();
      var time = (document.getElementById('f-time').value || '').trim();
      var reasonSel = document.getElementById('f-reason');
      var reason = reasonSel && reasonSel.selectedIndex > 0 ? reasonSel.options[reasonSel.selectedIndex].text : '';

      if (!name || !phone) {
        if (formError) formError.hidden = false;
        (!name ? document.getElementById('f-name') : document.getElementById('f-phone')).focus();
        return;
      }
      if (formError) formError.hidden = true;

      var lines;
      if (lang === 'ar') {
        lines = [
          'طلب موعد — عيادة الأسنان الأندلس',
          'الاسم: ' + name,
          'الهاتف: ' + phone,
          day ? 'اليوم المناسب: ' + day : '',
          time ? 'الساعة المناسبة: ' + time : '',
          reason ? 'سبب الزيارة: ' + reason : ''
        ];
      } else {
        lines = [
          'Demande de rendez-vous — Clinique Dentaire Al Andalus',
          'Nom : ' + name,
          'Téléphone : ' + phone,
          day ? 'Jour souhaité : ' + day : '',
          time ? 'Heure souhaitée : ' + time : '',
          reason ? 'Motif : ' + reason : ''
        ];
      }
      var text = lines.filter(Boolean).join('\n');
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  /* ------------------------------------------------------------------ */
  /* Assistant                                                           */
  /* ------------------------------------------------------------------ */
  var CALL = '<a href="' + TEL + '">' + PHONE + '</a>';
  var WA_LINK = '<a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>';
  var MAX_ANSWERS = 5;

  var FR = {
    greeting: 'Bonjour et bienvenue. Je peux vous renseigner sur les soins, les tarifs, les horaires, les urgences ou la prise de rendez-vous. Que souhaitez-vous savoir ?',
    rdv: 'Pour un rendez-vous, le plus simple est d’appeler la clinique au ' + CALL + '. Vous pouvez aussi écrire sur ' + WA_LINK + ' en indiquant le jour qui vous arrange. Les créneaux sont donnés par téléphone.',
    tarif: 'Le prix dépend du soin : un détartrage, une carie et un implant n’ont pas le même tarif. La clinique vous donne un prix précis au téléphone avant le rendez-vous, et un devis avant de commencer. Appelez le ' + CALL + '.',
    horaires: 'La clinique est ouverte du lundi au vendredi de 10h à 19h et le samedi de 10h à 16h ; fermée le dimanche. Les consultations se font sur rendez-vous : appelez le ' + CALL + '. Ces horaires viennent d’annuaires publics, mieux vaut confirmer par téléphone.',
    urgence: 'Si vous avez mal, si une dent est cassée ou si ça saigne : appelez tout de suite le ' + CALL + '. Ne laissez pas passer une douleur forte ou un gonflement. En attendant, évitez le chaud et le sucre.',
    adresse: 'La clinique est au 6, avenue Ben Badis (Lot Garden City, villa 6), à El Jadida. Elle ouvre du lundi au vendredi de 10h à 19h et le samedi de 10h à 16h. Le plus simple est de nous appeler au ' + CALL + ' et on vous explique comment venir.',
    soins: 'La clinique fait les soins courants (caries, plombages), le détartrage, le blanchiment, les implants, l’orthodontie et les urgences dentaires. Dites-moi lequel vous intéresse.',
    detartrage: 'Le détartrage enlève le tartre et la plaque, pour des gencives saines. C’est un soin rapide, conseillé une à deux fois par an. Pour un rendez-vous : ' + CALL + '.',
    blanchiment: 'Le blanchiment éclaircit la teinte des dents sans abîmer l’émail. La teinte de départ est évaluée avant, et le résultat est expliqué honnêtement. Appelez le ' + CALL + '.',
    implant: 'Un implant remplace une dent manquante par une dent fixe. Il faut un bilan et un devis avant de commencer : appelez le ' + CALL + ' pour en parler.',
    orthodontie: 'L’orthodontie aligne les dents chez l’enfant comme chez l’adulte. L’appareil est choisi après examen, selon le cas et le budget. Rendez-vous au ' + CALL + '.',
    carie: 'Une carie se soigne vite : on nettoie et on rebouche, sous anesthésie. Plus vous attendez, plus le soin devient important. Appelez le ' + CALL + '.',
    mutuelle: 'Les remboursements dépendent de votre contrat. Demandez à la clinique au ' + CALL + ' si elle travaille avec votre mutuelle et quelles pièces prévoir.',
    peur: 'C’est très courant. Dites-le à la clinique quand vous appelez : le rendez-vous sera organisé pour avancer à votre rythme. Appelez le ' + CALL + '.',
    enfant: 'Pour un enfant, précisez son âge au ' + CALL + ' : la clinique vous dira comment le rendez-vous est organisé et combien de temps prévoir.',
    paiement: 'Les moyens de paiement et le montant de la consultation se confirment avec la clinique au ' + CALL + ' : demandez-le avant de venir.',
    merci: 'Avec plaisir. Pour un rendez-vous, appelez le ' + CALL + ' ou écrivez sur ' + WA_LINK + '.',
    fallback: 'Je peux vous aider sur les soins, les tarifs, les horaires, les urgences et les rendez-vous. Pour une question précise, le mieux est d’appeler la clinique au ' + CALL + '.'
  };

  var AR = {
    greeting: 'السلام عليكم، مرحباً بك. يمكنني إخبارك عن العلاجات، الأسعار، أوقات العمل، الطوارئ أو حجز الموعد. ما الذي تريد معرفته؟',
    rdv: 'لحجز موعد، الأسهل هو الاتصال بالعيادة على ' + CALL + '. يمكنك أيضاً الكتابة على ' + WA_LINK + ' مع ذكر اليوم المناسب لك. المواعيد تُعطى هاتفياً.',
    tarif: 'الثمن يختلف حسب العلاج: إزالة الجير، التسوس والزرع ليسوا بنفس الثمن. العيادة تعطيك ثمناً دقيقاً هاتفياً قبل الموعد، وتقديراً قبل البدء. اتصل على ' + CALL + '.',
    horaires: 'العيادة مفتوحة من الاثنين إلى الجمعة من 10:00 إلى 19:00، والسبت من 10:00 إلى 16:00، ومغلقة الأحد. الاستشارات بموعد مسبق: اتصل على ' + CALL + '. هذه الأوقات من أدلة عامة، الأفضل تأكيدها هاتفياً.',
    urgence: 'إذا كان لديك ألم قوي، سن مكسور أو نزيف: اتصل فوراً على ' + CALL + '. لا تنتظر مع ألم قوي أو انتفاخ. في انتظار ذلك، تجنّب الساخن والسكريات.',
    adresse: 'العيادة في شارع بن باديس، لوت غاردن سيتي فيلا 6، الجديدة. مفتوحة من الاثنين إلى الجمعة من 10:00 إلى 19:00 والسبت من 10:00 إلى 16:00. الأسهل أن تتصل على ' + CALL + ' ونشرح لك كيف تصل.',
    soins: 'تقدّم العيادة العلاجات العادية (التسوس، الحشو)، إزالة الجير، التبييض، الزرع، التقويم وطوارئ الأسنان. قل لي ما يهمك.',
    detartrage: 'إزالة الجير تُنظّف الأسنان من الجير واللويحة، للثة سليمة. علاج سريع، يُنصح به مرة أو مرتين في السنة. للموعد: ' + CALL + '.',
    blanchiment: 'التبييض يفتّح لون الأسنان دون إتلاف المينا. يُقيّم اللون قبل، وتُشرح النتيجة بصدق. اتصل على ' + CALL + '.',
    implant: 'الزرع يعوّض سناً مفقوداً بسن ثابت. يحتاج فحصاً وتقديراً قبل البدء: اتصل على ' + CALL + ' للحديث في الأمر.',
    orthodontie: 'التقويم يرتّب الأسنان عند الأطفال والكبار. يُختار الجهاز بعد الفحص حسب الحالة والميزانية. الموعد على ' + CALL + '.',
    carie: 'التسوس يُعالج بسرعة: تنظيف وحشو، مع تخدير. كلما انتظرت أكثر كبر العلاج. اتصل على ' + CALL + '.',
    mutuelle: 'التعويض يتوقف على عقدك. اسأل العيادة على ' + CALL + ' إن كانت تتعامل مع صندوقك وما الوثائق المطلوبة.',
    peur: 'هذا شائع جداً. قل ذلك للعيادة عند الاتصال: سيُنظَّم الموعد لتتقدم بالسرعة التي تناسبك. اتصل على ' + CALL + '.',
    enfant: 'بالنسبة للطفل، اذكر سنه على ' + CALL + ': ستخبرك العيادة كيف يُنظَّم الموعد وكم من الوقت يُخصَّص.',
    paiement: 'وسائل الدفع وثمن الاستشارة يُؤكَّدان مع العيادة على ' + CALL + ': اطلبهما قبل الحضور.',
    merci: 'بكل سرور. للموعد: اتصل على ' + CALL + ' أو اكتب على ' + WA_LINK + '.',
    fallback: 'أستطيع مساعدتك في العلاجات، الأسعار، أوقات العمل، الطوارئ والمواعيد. لسؤال دقيق، الأفضل الاتصال بالعيادة على ' + CALL + '.'
  };

  var DARIJA_WORDS = ['salam','slm','bghit','bghina','ch7al','chhal','ch7l','fin','fina','wa9tach','waqtach','wach','wesh','3andkom','3andek','kifach','kifash','mzyan','mzyana','dlam','senna','snan','tobib','maw3id','maw3ed','3iyada','3ilaaj','s3ar','sa3ar','taman','dyal','dial','chno','chnou','labas','safi','mrhba','marhba','3afak','afak','bzf','bezzaf','khassni','khassna','wakha','zwina','m9awda'];

  function isDarija(text) {
    var t = String(text).toLowerCase();
    if (/[\u0600-\u06FF]/.test(text)) return true;
    for (var i = 0; i < DARIJA_WORDS.length; i++) {
      if (new RegExp('(^|[^a-z0-9])' + DARIJA_WORDS[i] + '([^a-z0-9]|$)').test(t)) return true;
    }
    return false;
  }

  function normalize(text) {
    return String(text).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s\u0600-\u06FF]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function intentOf(text) {
    var t = normalize(text);
    function has() {
      for (var i = 0; i < arguments.length; i++) {
        if (t.indexOf(arguments[i]) !== -1) return true;
      }
      return false;
    }
    if (has('urgence','urgent','douleur','dlam','kaywja3','kaywje3','saigne','casse','abces','gonfle','الم','وجع','طوارئ','نزيف')) return 'urgence';
    if (has('rendez','rdv','maw3id','maw3ed','reserv','disponibilite','dispo','موعد','حجز')) return 'rdv';
    if (has('tarif','prix','combien','cout','coute','ch7al','chhal','taman','s3ar','devis','ثمن','سعر','بشحال','كم')) return 'tarif';
    if (has('horaire','heure','ouvert','ferme','wa9t','waqt','ouverture','وقت','ساعات')) return 'horaires';
    if (has('adresse','adr','situe','localis','fin ','carte','plan','lot gare','ben badis','ابن باديس','عنوان','فين')) return 'adresse';
    if (has('detartrage','tartre','nettoyage','جير')) return 'detartrage';
    if (has('blanchiment','blanchir','byed','teinte','تبييض')) return 'blanchiment';
    if (has('implant','زرع')) return 'implant';
    if (has('orthodont','appareil','bagues','aligne','تقويم')) return 'orthodontie';
    if (has('carie','plomb','obturation','تسوس','حشو')) return 'carie';
    if (has('mutuelle','assurance','rembours','تأمين','تعويض')) return 'mutuelle';
    if (has('peur','angoisse','stress','خوف','خائف')) return 'peur';
    if (has('enfant','enfants','bebe','طفل','اطفال','أطفال')) return 'enfant';
    if (has('paiement','payer','carte','especes','دفع','نقدا')) return 'paiement';
    if (has('soin','soins','traitement','propose','faites','specialit','علاج')) return 'soins';
    if (has('merci','chokran','choukran','au revoir','bye','شكرا')) return 'merci';
    /* une salutation seule n'est reconnue qu'en dernier : « salam, bghit maw3id »
       doit répondre sur le rendez-vous, pas par un bonjour */
    if (has('bonjour','bonsoir','salam','salut','hello','sbah','labas','cc','مرحبا','سلام')) return 'greeting';
    return 'fallback';
  }

  var log = document.getElementById('chatLog');
  var chips = document.getElementById('chatChips');
  var form = document.getElementById('chatForm');
  var input = document.getElementById('chatInput');
  var fab = document.getElementById('chatFab');
  var panel = document.getElementById('chatPanel');
  var closeBtn = document.getElementById('chatClose');

  var answers = 0;
  var chatStarted = false;

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function add(role, html) {
    var el = document.createElement('div');
    el.className = 'msg ' + role;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }

  function answerFor(text) {
    /* arabe (caractères arabes) -> réponses en arabe ; darija en lettres latines -> réponses en français */
    var pack = (lang === 'ar' || /[\u0600-\u06FF]/.test(text)) ? AR : FR;
    var key = intentOf(text);
    return pack[key] || pack.fallback;
  }

  function quickList() {
    if (lang === 'ar') {
      return [
        { label: 'حجز موعد', text: 'أريد حجز موعد' },
        { label: 'الثمن', text: 'بشحال إزالة الجير؟' },
        { label: 'أوقات العمل', text: 'ما هي أوقات العمل؟' },
        { label: 'طوارئ', text: 'عندي ألم قوي، هل هي حالة طوارئ؟' },
        { label: 'العلاجات', text: 'ما هي العلاجات التي تقدمونها؟' }
      ];
    }
    return [
      { label: 'Prendre rendez-vous', text: 'Je voudrais un rendez-vous' },
      { label: 'Tarifs', text: 'Combien coûte un détartrage ?' },
      { label: 'Horaires', text: 'Quels sont vos horaires ?' },
      { label: 'Urgence', text: 'J’ai mal aux dents, c’est urgent' },
      { label: 'Bghit maw3id', text: 'Salam, bghit maw3id' }
    ];
  }

  function renderChips() {
    chips.innerHTML = '';
    quickList().forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = q.label;
      b.addEventListener('click', function () { send(q.text); });
      chips.appendChild(b);
    });
  }

  function lockForm() {
    if (!input || !form) return;
    input.disabled = true;
    input.placeholder = PHONE;
    var btn = form.querySelector('button');
    if (btn) btn.disabled = true;
    chips.innerHTML = '';
  }

  function unlockForm() {
    if (!input || !form) return;
    input.disabled = false;
    input.placeholder = I18N[lang]['chat.ph'];
    var btn = form.querySelector('button');
    if (btn) btn.disabled = false;
  }

  function resetChat() {
    log.innerHTML = '';
    answers = 0;
    unlockForm();
    add('bot', (lang === 'ar' ? AR : FR).greeting);
    renderChips();
  }

  function send(text) {
    var clean = String(text || '').trim();
    if (!clean || !log) return;

    add('user', escapeHtml(clean));

    if (answers >= MAX_ANSWERS) {
      add('bot', lang === 'ar'
        ? 'أعطيتك الأساسي. للمزيد، الأفضل الاتصال بالعيادة على ' + CALL + ' أو الكتابة على ' + WA_LINK + '.'
        : 'Je vous ai donné l’essentiel. Pour aller plus loin, le mieux est d’appeler la clinique au ' + CALL + ' ou d’écrire sur ' + WA_LINK + '.');
      lockForm();
      return;
    }

    answers += 1;
    setTimeout(function () {
      add('bot', answerFor(clean));
      if (answers >= MAX_ANSWERS) lockForm();
    }, 240);
  }

  if (fab && panel && closeBtn && form && input) {
    fab.addEventListener('click', function () {
      panel.setAttribute('aria-hidden', 'false');
      fab.setAttribute('aria-expanded', 'true');
      fab.classList.add('is-hidden');
      if (!chatStarted) { chatStarted = true; resetChat(); }
      setTimeout(function () { input.focus(); }, 220);
    });
    closeBtn.addEventListener('click', function () {
      panel.setAttribute('aria-hidden', 'true');
      fab.setAttribute('aria-expanded', 'false');
      fab.classList.remove('is-hidden');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      send(input.value);
      input.value = '';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Ouvert / fermé — horaires publiés (annuaires), heure d'El Jadida     */
  /* ------------------------------------------------------------------ */
  var OPEN_HOURS = {1:[[600,1140]],2:[[600,1140]],3:[[600,1140]],4:[[600,1140]],5:[[600,1140]],6:[[600,960]]};

  function updateOpenState(l) {
    var el = document.getElementById('openState');
    if (!el) return;
    var parts = null;
    try {
      parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Africa/Casablanca', weekday:'short', hour:'2-digit', minute:'2-digit', hour12:false}).formatToParts(new Date());
    } catch (e) { parts = null; }
    if (!parts) { el.style.display = 'none'; return; }

    var wdMap = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    var wd = 0, hh = 0, mi = 0;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].type === 'weekday' && wdMap[parts[i].value] !== undefined) wd = wdMap[parts[i].value];
      if (parts[i].type === 'hour') hh = parseInt(parts[i].value, 10) % 24;
      if (parts[i].type === 'minute') mi = parseInt(parts[i].value, 10);
    }
    var mins = hh * 60 + mi;

    function fr(m) { var h = Math.floor(m / 60), r = m % 60; return r ? h + 'h' + (r < 10 ? '0' + r : r) : h + 'h'; }
    function ar(m) { var h = Math.floor(m / 60), r = m % 60; return (h < 10 ? '0' + h : h) + ':' + (r < 10 ? '0' + r : r); }
    var days = l === 'ar'
      ? ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']
      : ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];

    var today = OPEN_HOURS[wd] || [], isOpen = false, closeAt = 0;
    for (var k = 0; k < today.length; k++) {
      if (mins >= today[k][0] && mins < today[k][1]) { isOpen = true; closeAt = today[k][1]; }
    }

    var text;
    if (isOpen) {
      el.className = 'open-state is-open';
      text = l === 'ar' ? 'مفتوح الآن — حتى ' + '\u2066' + ar(closeAt) + '\u2069' : 'Ouvert maintenant — jusqu’à ' + fr(closeAt);
    } else {
      var found = false, nd = 0, startAt = 0;
      for (var d = 0; d < 8 && !found; d++) {
        var day = (wd + d) % 7, iv = OPEN_HOURS[day] || [];
        for (var j = 0; j < iv.length; j++) {
          if (d > 0 || iv[j][0] > mins) { startAt = iv[j][0]; nd = d; found = true; break; }
        }
      }
      if (!found) { el.style.display = 'none'; return; }
      var openDay = (wd + nd) % 7;
      el.className = 'open-state is-closed';
      if (l === 'ar') {
        var t = '\u2066' + ar(startAt) + '\u2069';
        text = nd === 0 ? 'مغلق — يفتح على ' + t
             : nd === 1 ? 'مغلق — يفتح غداً على ' + t
             : 'مغلق — يفتح ' + days[openDay] + ' على ' + t;
      } else {
        text = nd === 0 ? 'Fermé — rouvre à ' + fr(startAt)
             : nd === 1 ? 'Fermé — ouvre demain à ' + fr(startAt)
             : 'Fermé — ouvre ' + days[openDay] + ' à ' + fr(startAt);
      }
    }
    el.textContent = text;
    el.style.display = '';
    el.setAttribute('title', l === 'ar' ? 'حسب أوقات العمل المنشورة (إرشادية)' : 'Selon les horaires publiés (indicatifs)');
  }

  /* ------------------------------------------------------------------ */
  /* Démarrage                                                           */
  /* ------------------------------------------------------------------ */
  var saved = 'fr';
  try { saved = localStorage.getItem('alandalus_lang') || 'fr'; } catch (e) {}
  applyLang(saved);
})();
