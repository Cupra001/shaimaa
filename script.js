const SECRET = '612195';

const POETIC_MESSAGE =
    'يا شيماء، وجودك في حياتي هو الضوء الذي يهوّن كل صعب، وضحكتك هي أجمل ما أتمناه كل يوم. سأبقى دائماً بجانبك، أحبك اليوم وغداً وكل العمر 💖';

const WHISPERS = [
    'أنتِ أجمل صدفة وأغلى نعمة في حياتي ✨',
    'كل تفاصيلك الصغيرة تسعد قلبي دون أن تشعري 🌸',
    'في كل دعوة أرفعها للسماء، اسمكِ دائماً في أولها 🤲💖',
    'المسافات لا تغير شيئاً ما دمتِ تسكنين قلبي 🦋',
    'وجودك يجعل أبسط أيامي مليئة بالأمل والفرح 🌹',
    'أعدك أن أبقى سندك وفرحتك مهما مرت الأيام 🌟'
];

/* ================= بيانات 40 لغة عالمية للقلب ================= */
const LOVE_LANGUAGES = [
    { text: "أحبك", lang: "العربية" },
    { text: "I Love You", lang: "الإنجليزية" },
    { text: "Je t'aime", lang: "الفرنسية" },
    { text: "Te amo", lang: "الإسبانية" },
    { text: "Ti amo", lang: "الإيطالية" },
    { text: "Ich liebe dich", lang: "الألمانية" },
    { text: "Seni seviyorum", lang: "التركية" },
    { text: "愛してる", lang: "اليابانية" },
    { text: "사랑해", lang: "الكورية" },
    { text: "我爱你", lang: "الصينية" },
    { text: "Я люблю тебя", lang: "الروسية" },
    { text: "Eu te amo", lang: "البرتغالية" },
    { text: "मैं तुमसे प्यार करता हूँ", lang: "الهندية" },
    { text: "Σ' αγαπώ", lang: "اليونانية" },
    { text: "Ik hou van jou", lang: "الهولندية" },
    { text: "Jag älskar dig", lang: "السويدية" },
    { text: "Jeg elsker deg", lang: "النرويجية" },
    { text: "Jeg elsker dig", lang: "الدنماركية" },
    { text: "Minä rakastan sinua", lang: "الفنلندية" },
    { text: "Kocham cię", lang: "البولندية" },
    { text: "Miluji tě", lang: "التشيكية" },
    { text: "Szeretlek", lang: "المجرية" },
    { text: "Te iubesc", lang: "الرومانية" },
    { text: "Я тебе кохаю", lang: "الأوكرانية" },
    { text: "دوستت دارم", lang: "الفارسية" },
    { text: "میں تم سے پیار کرتا ہوں", lang: "الأردية" },
    { text: "Aku cinta kamu", lang: "الإندونيسية" },
    { text: "Saya cinta padamu", lang: "الملايوية" },
    { text: "ฉันรักคุณ", lang: "التايلاندية" },
    { text: "Anh yêu em", lang: "الفيتنامية" },
    { text: "Mahal kita", lang: "الفلبينية" },
    { text: "Nakupenda", lang: "السواحيلية" },
    { text: "Tá grá agam duit", lang: "الأيرلندية" },
    { text: "T'estimo", lang: "الكتالونية" },
    { text: "Volim te", lang: "الكرواتية" },
    { text: "Волим те", lang: "الصربية" },
    { text: "Обичам те", lang: "البلغارية" },
    { text: "Ég elska þig", lang: "الأيسلندية" },
    { text: "Aloha wau iā ʻoe", lang: "الهاوائية" },
    { text: "მიყვარხარ", lang: "الجورجية" }
];

/* ================= 100 سؤال إسلامي عام للمسابقة ================= */
const ISLAMIC_QUESTIONS = [
    { q: "ما هو أول ركن من أركان الإسلام الخمسة؟", options: ["الشهادتان", "إقام الصلاة", "إيتاء الزكاة", "صوم رمضان"], answer: 0, hint: "هو مفتاح الدخول في الإسلام والنطق بالتوحيد." },
    { q: "كم عدد سور القرآن الكريم؟", options: ["110 سور", "114 سورة", "120 سورة", "104 سور"], answer: 1, hint: "تبدأ بسورة الفاتحة وتنتهي بسورة الناس." },
    { q: "ما هي أطول سورة في القرآن الكريم؟", options: ["سورة البقرة", "سورة آل عمران", "سورة النساء", "سورة الأعراف"], answer: 0, hint: "تقع في بداية المصحف بعد الفاتحة وتضم آية الكرسي." },
    { q: "ما هي أقصر سورة في القرآن الكريم؟", options: ["سورة الإخلاص", "سورة العصر", "سورة الكوثر", "سورة النصر"], answer: 2, hint: "تتكون من ثلاث آيات قصيرة وتذكر نهراً في الجنة." },
    { q: "ما هي السورة التي تُسمى «قلب القرآن»؟", options: ["سورة الملك", "سورة يس", "سورة الرحمن", "سورة الكهف"], answer: 1, hint: "سورة مكية افتُتحت بحرفين مقطعين هما (يس)." },
    { q: "ما هي السورة التي تعدل ثلث القرآن في الأجر؟", options: ["سورة الإخلاص", "سورة الفلق", "سورة الكافرون", "سورة الفاتحة"], answer: 0, hint: "تبدأ بـ (قل هو الله أحد)." },
    { q: "في أي شهر أُنزل القرآن الكريم؟", options: ["شهر شعبان", "شهر رجب", "شهر رمضان", "شهر محرم"], answer: 2, hint: "هو شهر الصيام المبارك." },
    { q: "ما هي الليلة التي هي خير من ألف شهر؟", options: ["ليلة الإسراء", "ليلة القدر", "ليلة النصف من شعبان", "ليلة الجمعة"], answer: 1, hint: "تُتحرّى في العشر الأواخر من رمضان." },
    { q: "كم عدد أجزاء القرآن الكريم؟", options: ["30 جزءاً", "25 جزءاً", "40 جزءاً", "60 جزءاً"], answer: 0, hint: "يساوي عدد أيام الشهر الكامل." },
    { q: "ما هي السورة التي لا تبدأ بالبسملة؟", options: ["سورة الأنفال", "سورة الحج", "سورة الفتح", "سورة التوبة"], answer: 3, hint: "تُعرف أيضاً بسورة براءة." },
    { q: "ما هي السورة التي ذُكرت فيها البسملة مرتين؟", options: ["سورة الكهف", "سورة النمل", "سورة يوسف", "سورة القصص"], answer: 1, hint: "وردت الثانية في رسالة النبي سليمان إلى ملكة سبأ." },
    { q: "ما هي السورة التي تُسمى «عروس القرآن»؟", options: ["سورة الرحمن", "سورة الواقعة", "سورة المزمل", "سورة الملك"], answer: 0, hint: "تتكرر فيها آية (فبأي آلاء ربكما تكذبان)." },
    { q: "كم عدد الصلوات المفروضة في اليوم والليلة؟", options: ["4 صلوات", "5 صلوات", "6 صلوات", "3 صلوات"], answer: 1, hint: "فُرضت ليلة الإسراء والمعراج." },
    { q: "كم عدد ركعات صلاة الفجر المفروضة؟", options: ["ركعتان", "3 ركعات", "4 ركعات", "ركعة واحدة"], answer: 0, hint: "هي أقصر الصلوات المفروضة عدداً في الركعات." },
    { q: "كم عدد ركعات صلاة المغرب المفروضة؟", options: ["ركعتان", "4 ركعات", "3 ركعات", "5 ركعات"], answer: 2, hint: "تُصلى بعد غروب الشمس مباشرة وعددها وتر." },
    { q: "ما هي الصلاة الوسطى كما رجّح جمهور العلماء؟", options: ["صلاة الفجر", "صلاة العصر", "صلاة الظهر", "صلاة العشاء"], answer: 1, hint: "تقع بين الظهر والمغرب." },
    { q: "كم عدد أركان الإيمان؟", options: ["5 أركان", "7 أركان", "6 أركان", "4 أركان"], answer: 2, hint: "أولها الإيمان بالله وآخرها الإيمان بالقدر خيره وشره." },
    { q: "ما هو اسم والدة النبي محمد ﷺ؟", options: ["آمنة بنت وهب", "حليمة السعدية", "فاطمة بنت أسد", "خديجة بنت خويلد"], answer: 0, hint: "توفيت بالأبواء وعمر النبي ﷺ ست سنوات." },
    { q: "ما هو اسم والد النبي محمد ﷺ؟", options: ["عبد المطلب", "عبد الله بن عبد المطلب", "أبو طالب", "حمزة"], answer: 1, hint: "توفي قبل مولد النبي ﷺ." },
    { q: "في أي مدينة وُلد النبي محمد ﷺ؟", options: ["مكة المكرمة", "المدينة المنورة", "الطائف", "القدس"], answer: 0, hint: "فيها الكعبة المشرفة." },
    { q: "ما هو الغار الذي كان يتعبد فيه النبي ﷺ قبل البعثة؟", options: ["غار ثور", "غار أحد", "غار حراء", "غار الصفا"], answer: 2, hint: "يقع في جبل النور بمكة وفيه نزل الوحي لأول مرة." },
    { q: "من هي أول من آمن بالنبي ﷺ من النساء؟", options: ["خديجة بنت خويلد رضي الله عنها", "عائشة رضي الله عنها", "فاطمة رضي الله عنها", "سمية رضي الله عنها"], answer: 0, hint: "هي زوجة النبي ﷺ الأولى وأم أولاده." },
    { q: "من هو أول من آمن بالنبي ﷺ من الرجال؟", options: ["عمر بن الخطاب", "أبو بكر الصديق", "عثمان بن عفان", "زيد بن حارثة"], answer: 1, hint: "هو رفيق النبي ﷺ في الهجرة وصاحبه في الغار." },
    { q: "من هو أول من آمن بالنبي ﷺ من الصبيان؟", options: ["الحسن بن علي", "أسامة بن زيد", "علي بن أبي طالب", "عبد الله بن عباس"], answer: 2, hint: "هو ابن عم النبي ﷺ وزوج ابنته فاطمة." },
    { q: "من هو أول مؤذن في الإسلام؟", options: ["بلال بن رباح رضي الله عنه", "عبد الله بن أم مكتوم", "أبو محذورة", "سعد القرظ"], answer: 0, hint: "صحابي حبشي اشتهر بصوته الندي وصبره على التعذيب." },
    { q: "من هو الصحابي الملقب بـ «الفاروق»؟", options: ["أبو بكر الصديق", "عمر بن الخطاب", "علي بن أبي طالب", "أبو عبيدة بن الجراح"], answer: 1, hint: "ثاني الخلفاء الراشدين وفرّق الله به بين الحق والباطل." },
    { q: "من هو الصحابي الملقب بـ «ذي النورين»؟", options: ["طلحة بن عبيد الله", "الزبير بن العوام", "عثمان بن عفان", "سعد بن أبي وقاص"], answer: 2, hint: "تزوج ابنتي النبي ﷺ رقية ثم أم كلثوم رضي الله عنهما." },
    { q: "من هو الصحابي الملقب بـ «سيف الله المسلول»؟", options: ["خالد بن الوليد", "عمرو بن العاص", "أبو دجانة", "المثنى بن حارثة"], answer: 0, hint: "قائد عسكري لم يُهزم في معركة قط." },
    { q: "من هو النبي الذي ابتلعه الحوت ثم نجّاه الله؟", options: ["أيوب عليه السلام", "يونس عليه السلام", "زكريا عليه السلام", "إلياس عليه السلام"], answer: 1, hint: "دعا في الظلمات: (لا إله إلا أنت سبحانك إني كنت من الظالمين)." },
    { q: "من هو النبي الذي ألان الله له الحديد؟", options: ["داود عليه السلام", "سليمان عليه السلام", "هود عليه السلام", "صالح عليه السلام"], answer: 0, hint: "كان يصنع الدروع بيده وأوتي الزبور." },
    { q: "من هو النبي الذي سخّر الله له الرياح والجن والطير؟", options: ["موسى عليه السلام", "يوسف عليه السلام", "سليمان عليه السلام", "إسحاق عليه السلام"], answer: 2, hint: "فهم لغة النمل وملك ملكاً عظيماً." },
    { q: "من هو النبي الذي أُلقي في النار فجعلها الله برداً وسلاماً؟", options: ["إسماعيل عليه السلام", "إبراهيم عليه السلام", "لوط عليه السلام", "شعيب عليه السلام"], answer: 1, hint: "حطّم الأصنام وبنى الكعبة مع ابنه إسماعيل." },
    { q: "من هو النبي الذي بنى السفينة بأمر الله؟", options: ["نوح عليه السلام", "آدم عليه السلام", "إدريس عليه السلام", "هود عليه السلام"], answer: 0, hint: "دعا قومه ألف سنة إلا خمسين عاماً قبل الطوفان." },
    { q: "من هو النبي الذي انشق له البحر بعصاه؟", options: ["هارون عليه السلام", "يوشع عليه السلام", "موسى عليه السلام", "عيسى عليه السلام"], answer: 2, hint: "أرسله الله إلى فرعون وأنزل عليه التوراة." },
    { q: "من هو النبي الذي كان يبرئ الأكمه والأبرص بإذن الله؟", options: ["يحيى عليه السلام", "عيسى عليه السلام", "إسماعيل عليه السلام", "يعقوب عليه السلام"], answer: 1, hint: "ابن مريم عليها السلام وأوتي الإنجيل." },
    { q: "من هو النبي الذي اشتهر بجماله وتفسير الرؤى؟", options: ["يوسف عليه السلام", "بنيامين", "إسحاق عليه السلام", "هارون عليه السلام"], answer: 0, hint: "ألقاه إخوته في البئر ثم أصبح عزيز مصر." },
    { q: "من هو النبي الملقب بـ «خليل الله»؟", options: ["موسى عليه السلام", "نوح عليه السلام", "إبراهيم عليه السلام", "سليمان عليه السلام"], answer: 2, hint: "أبو الأنبياء عليه السلام." },
    { q: "من هو النبي الملقب بـ «كليم الله»؟", options: ["إبراهيم عليه السلام", "موسى عليه السلام", "عيسى عليه السلام", "داود عليه السلام"], answer: 1, hint: "كلّمه الله تكليماً عند جبل الطور." },
    { q: "من هو خاتم الأنبياء والمرسلين؟", options: ["محمد ﷺ", "عيسى عليه السلام", "موسى عليه السلام", "إبراهيم عليه السلام"], answer: 0, hint: "لا نبي بعده ﷺ." },
    { q: "من هو الملك الموكل بالوحي إلى الأنبياء؟", options: ["جبريل عليه السلام", "ميكائيل عليه السلام", "إسرافيل عليه السلام", "رضوان عليه السلام"], answer: 0, hint: "يُلقب بالروح الأمين." },
    { q: "من هو الملك الموكل بالنفخ في الصور؟", options: ["ميكائيل عليه السلام", "جبريل عليه السلام", "إسرافيل عليه السلام", "مالك عليه السلام"], answer: 2, hint: "ينفخ في الصور إيذاناً بقيام الساعة." },
    { q: "ما هي أول قبلة للمسلمين قبل الكعبة المشرفة؟", options: ["مسجد قباء", "المسجد الأقصى", "المسجد النبوي", "مسجد القبلتين"], answer: 1, hint: "يقع في مدينة القدس الشريف." },
    { q: "في أي مدينة يقع المسجد النبوي الشريف؟", options: ["المدينة المنورة", "مكة المكرمة", "الطائف", "تبوك"], answer: 0, hint: "هاجر إليها النبي ﷺ وبنى فيها مسجده." },
    { q: "ما هو الاسم القديم للمدينة المنورة قبل الهجرة؟", options: ["بكة", "طيبة", "يثرب", "العلا"], answer: 2, hint: "غيّر النبي ﷺ اسمها بعد أن هاجر إليها." },
    { q: "ما هو الجبل الذي يقف عليه الحجاج في الركن الأعظم للحج؟", options: ["جبل النور", "جبل عرفة", "جبل أحد", "جبل ثور"], answer: 1, hint: "قال النبي ﷺ: (الحج عرفة)." },
    { q: "كم عدد أشواط الطواف حول الكعبة المشرفة؟", options: ["7 أشواط", "5 أشواط", "3 أشواط", "9 أشواط"], answer: 0, hint: "يبدأ وينتهي عند الحجر الأسود." },
    { q: "كم عدد أشواط السعي بين الصفا والمروة؟", options: ["5 أشواط", "7 أشواط", "6 أشواط", "8 أشواط"], answer: 1, hint: "يبدأ بالصفا وينتهي بالمروة." },
    { q: "ما اسم البئر المباركة الموجودة في المسجد الحرام؟", options: ["بئر زمزم", "بئر أريس", "بئر رومة", "بئر بضاعة"], answer: 0, hint: "نبع ماؤها للسيدة هاجر وابنها إسماعيل عليهما السلام." },
    { q: "في أي شهر هجري يكون موسم الحج؟", options: ["رمضان", "شوال", "ذو الحجة", "ذو القعدة"], answer: 2, hint: "هو الشهر الثاني عشر والأخير في السنة الهجرية." },
    { q: "في أي يوم من ذي الحجة يوافق عيد الأضحى المبارك؟", options: ["التاسع", "العاشر", "الحادي عشر", "الثامن"], answer: 1, hint: "يأتي مباشرة بعد يوم عرفة." },
    { q: "في أي يوم يوافق عيد الفطر المبارك؟", options: ["الأول من شوال", "الثلاثون من رمضان", "العاشر من شوال", "الأول من ذي القعدة"], answer: 0, hint: "يأتي مباشرة بعد انتهاء شهر رمضان." },
    { q: "ما هو أول شهر في التقويم الهجري؟", options: ["صفر", "رمضان", "محرم", "رجب"], answer: 2, hint: "أحد الأشهر الحرم ويقع فيه يوم عاشوراء." },
    { q: "ما هو الشهر الهجري الذي يلي شهر رمضان مباشرة؟", options: ["شعبان", "شوال", "ذو القعدة", "رجب"], answer: 1, hint: "يُستحب فيه صيام ستة أيام بعد العيد." },
    { q: "كم عدد أشهر السنة الهجرية؟", options: ["12 شهراً", "10 أشهر", "11 شهراً", "13 شهراً"], answer: 0, hint: "قال تعالى: (إن عدة الشهور عند الله اثنا عشر شهراً)." },
    { q: "ما هي الأشهر الحرم الأربعة في الإسلام؟", options: ["رمضان وشوال وشعبان ورجب", "ذو القعدة وذو الحجة ومحرم ورجب", "محرم وصفر وربيع الأول ورجب", "شوال وذو القعدة وذو الحجة وصفر"], answer: 1, hint: "ثلاثة متتالية في نهاية العام وبدايته وواحد منفرد." },
    { q: "ماذا نقول عند البدء في الأكل أو الشرب؟", options: ["بسم الله", "الحمد لله", "سبحان الله", "أستغفر الله"], answer: 0, hint: "التسمية قبل الطعام سنة نبوية." },
    { q: "ماذا نقول عند الانتهاء من الأكل أو الشرب؟", options: ["سبحان الله", "الحمد لله", "الله أكبر", "ما شاء الله"], answer: 1, hint: "شكر الله على نعمته بعد الشبع." },
    { q: "ماذا نقول عند العطاس؟", options: ["يرحمك الله", "أستغفر الله", "الحمد لله", "سبحان الله"], answer: 2, hint: "نحمد الله على نعمة العافية بعد العطسة." },
    { q: "ماذا نرد على من عطس وقال الحمد لله؟", options: ["يرحمك الله", "بارك الله فيك", "هنيئاً لك", "عافاك الله"], answer: 0, hint: "دعاء له بالرحمة، فيرد: يهديكم الله ويصلح بالكم." },
    { q: "ماذا نقول عند رؤية شيء يعجبنا حتى لا نصيبه بالعين؟", options: ["إن شاء الله", "ما شاء الله لا قوة إلا بالله", "إنا لله وإنا إليه راجعون", "لا حول ولا قوة إلا بالله"], answer: 1, hint: "تعبير عن التبرك ورد الفضل لله." },
    { q: "ماذا نقول عند العزم على فعل شيء في المستقبل؟", options: ["إن شاء الله", "ما شاء الله", "الحمد لله", "سبحان الله"], answer: 0, hint: "تعليق الأمر بمشيئة الله تعالى." },
    { q: "ماذا نقول عند المصيبة أو سماع خبر وفاة؟", options: ["لا حول ولا قوة إلا بالله", "أستغفر الله العظيم", "إنا لله وإنا إليه راجعون", "حسبي الله ونعم الوكيل"], answer: 2, hint: "دعاء الاسترجاع الوارد في سورة البقرة." },
    { q: "ما هو الدعاء الذي يقال عند دخول المسجد؟", options: ["اللهم إني أسألك من فضلك", "اللهم افتح لي أبواب رحمتك", "اللهم بارك لنا في رزقنا", "سبحانك اللهم وبحمدك"], answer: 1, hint: "ندخل المسجد بالرجل اليمنى ونسأل الله الرحمة." },
    { q: "ما هو الدعاء الذي يقال عند الخروج من المسجد؟", options: ["اللهم إني أسألك من فضلك", "اللهم افتح لي أبواب رحمتك", "اللهم اغفر لي ذنوبي", "ربنا آتنا في الدنيا حسنة"], answer: 0, hint: "نخرج بالرجل اليسرى ونسأل الله من فضله ورزقه." },
    { q: "ما هو الركن الثالث من أركان الإسلام؟", options: ["إقام الصلاة", "صوم رمضان", "إيتاء الزكاة", "حج البيت"], answer: 2, hint: "تُخرج من المال المستوفي للنصاب وتُعطى للفقراء." },
    { q: "ما هو الركن الرابع من أركان الإسلام؟", options: ["إيتاء الزكاة", "صوم رمضان", "الشهادتان", "حج البيت"], answer: 1, hint: "الإمساك عن المفطرات من الفجر إلى المغرب في الشهر المبارك." },
    { q: "ما هو الركن الخامس من أركان الإسلام؟", options: ["حج البيت لمن استطاع إليه سبيلاً", "صوم رمضان", "إيتاء الزكاة", "إقام الصلاة"], answer: 0, hint: "يجب مرة واحدة في العمر على القادر المستطيع." },
    { q: "كم مرة ذُكر اسم النبي «محمد» ﷺ صراحةً في القرآن الكريم؟", options: ["مرتين", "4 مرات", "7 مرات", "10 مرات"], answer: 1, hint: "في سور: آل عمران، والأحزاب، ومحمد، والفتح." },
    { q: "ما هي أطول آية في القرآن الكريم؟", options: ["آية الدَّين", "آية الكرسي", "آية المواريث", "آية الحجاب"], answer: 0, hint: "تقع في أواخر سورة البقرة وتنظم توثيق الديون." },
    { q: "ما هي أعظم آية في القرآن الكريم؟", options: ["آية النور", "آخر آية في البقرة", "آية الكرسي", "أول آية في الفاتحة"], answer: 2, hint: "تبدأ بـ (الله لا إله إلا هو الحي القيوم)." },
    { q: "في أي سورة تقع آية الكرسي؟", options: ["سورة آل عمران", "سورة البقرة", "سورة النساء", "سورة المائدة"], answer: 1, hint: "رقم الآية 255 في أطول سورة." },
    { q: "كم عدد آيات سورة الفاتحة؟", options: ["7 آيات", "6 آيات", "8 آيات", "5 آيات"], answer: 0, hint: "تُسمى السبع المثاني." },
    { q: "ما هي السورة التي تُسمى «أم الكتاب»؟", options: ["سورة البقرة", "سورة الفاتحة", "سورة الإخلاص", "سورة يس"], answer: 1, hint: "نقرؤها في كل ركعة من صلاتنا." },
    { q: "من هو الصحابي الذي رافق النبي ﷺ في غار ثور أثناء الهجرة؟", options: ["أبو بكر الصديق رضي الله عنه", "عمر بن الخطاب رضي الله عنه", "علي بن أبي طالب رضي الله عنه", "بلال بن رباح رضي الله عنه"], answer: 0, hint: "قال له النبي ﷺ: (لا تحزن إن الله معنا)." },
    { q: "من هو الصحابي الذي نام في فراش النبي ﷺ ليلة الهجرة؟", options: ["زيد بن حارثة", "أبو بكر الصديق", "علي بن أبي طالب", "عبد الله بن مسعود"], answer: 2, hint: "فدى النبي ﷺ بنفسه وردّ الأمانات لأهلها." },
    { q: "ما اسم ناقة النبي محمد ﷺ؟", options: ["البراق", "القصواء", "الدلدل", "اليعفور"], answer: 1, hint: "بركت في موضع المسجد النبوي عند وصوله المدينة." },
    { q: "من هو عم النبي ﷺ الذي لُقّب بـ «أسد الله»؟", options: ["حمزة بن عبد المطلب", "العباس بن عبد المطلب", "أبو طالب", "الحارث بن عبد المطلب"], answer: 0, hint: "استشهد في غزوة أحد رضي الله عنه." },
    { q: "من هي ابنة النبي ﷺ التي لُقّبت بـ «سيدة نساء أهل الجنة»؟", options: ["زينب رضي الله عنها", "فاطمة الزهراء رضي الله عنها", "رقية رضي الله عنها", "أم كلثوم رضي الله عنها"], answer: 1, hint: "أم الحسن والحسين رضي الله عنهم." },
    { q: "من هما سبطا النبي ﷺ وريحانتاه من الدنيا؟", options: ["الحسن والحسين رضي الله عنهما", "عبد الله والقاسم", "أسامة وزيد", "معاذ ومعوذ"], answer: 0, hint: "ابنا علي وفاطمة رضي الله عنهم." },
    { q: "من هو الصحابي الذي أشار بحفر الخندق في غزوة الأحزاب؟", options: ["أبو أيوب الأنصاري", "سعد بن معاذ", "سلمان الفارسي", "حذيفة بن اليمان"], answer: 2, hint: "صحابي جليل أصله من بلاد فارس." },
    { q: "ما هي أول غزوة كبرى فاصلة بين المسلمين والمشركين؟", options: ["غزوة أحد", "غزوة بدر الكبرى", "غزوة تبوك", "غزوة حنين"], answer: 1, hint: "وقعت في السابع عشر من رمضان ونصر الله فيها المؤمنين." },
    { q: "في أي سنة هجرية وقعت غزوة بدر الكبرى؟", options: ["السنة الثانية للهجرة", "السنة الأولى للهجرة", "السنة الرابعة للهجرة", "السنة السادسة للهجرة"], answer: 0, hint: "بعد عامين من هجرة النبي ﷺ إلى المدينة." },
    { q: "في أي سنة هجرية تم فتح مكة المكرمة؟", options: ["السنة الخامسة للهجرة", "السنة السابعة للهجرة", "السنة الثامنة للهجرة", "السنة العاشرة للهجرة"], answer: 2, hint: "دخلها المسلمون في شهر رمضان وكُسرت الأصنام." },
    { q: "ما اسم الصدقة الواجبة في نهاية رمضان قبل صلاة العيد؟", options: ["زكاة المال", "زكاة الفطر", "الصدقة الجارية", "الكفارة"], answer: 1, hint: "تُخرج طعاماً للفقراء طهرة للصائم." },
    { q: "كم عدد مواضع السجود (سجدة التلاوة) في القرآن عند الجمهور؟", options: ["15 سجدة", "10 سجدات", "20 سجدة", "12 سجدة"], answer: 0, hint: "أولها في آخر سورة الأعراف وآخرها في سورة العلق." },
    { q: "ما هي الصلاة التي تُصلى عند انقطاع المطر لطلب الغيث؟", options: ["صلاة الكسوف", "صلاة التهجد", "صلاة الاستسقاء", "صلاة الاستخارة"], answer: 2, hint: "يخرج الناس فيها متضرعين لله ليُنزل المطر." },
    { q: "ما هي الصلاة التي تُصلى عند ذهاب ضوء الشمس أو القمر؟", options: ["صلاة الضحى", "صلاة الكسوف والخسوف", "صلاة التراويح", "صلاة الوتر"], answer: 1, hint: "تُصلى بركوعين في كل ركعة." },
    { q: "ما هو الوضوء البديل بالتراب الطاهر عند فقدان الماء أو المرض؟", options: ["التيمم", "المسح", "الغسل", "الاستنجاء"], answer: 0, hint: "رخصة ربانية بضرب الكفين على الصعيد الطيب ومسح الوجه واليدين." },
    { q: "ما هو اسم الملك خازن الجنة؟", options: ["مالك عليه السلام", "رضوان عليه السلام", "إسرافيل عليه السلام", "جبريل عليه السلام"], answer: 1, hint: "اسمه مشتق من الرضا والنعيم." },
    { q: "ما هو اسم الملك خازن النار؟", options: ["رضوان عليه السلام", "ميكائيل عليه السلام", "مالك عليه السلام", "منكر عليه السلام"], answer: 2, hint: "ورد اسمه في سورة الزخرف: (ونادوا يا مالك)." },
    { q: "ما اسم الشجرة التي تنبت في أصل الجحيم؟", options: ["شجرة الزقوم", "سدرة المنتهى", "شجرة طوبى", "شجرة الخلد"], answer: 0, hint: "طعام أهل النار والعياذ بالله." },
    { q: "ما اسم النهر الذي أعطاه الله لنبيه محمد ﷺ في الجنة؟", options: ["نهر سلسبيل", "نهر الكوثر", "نهر تسنيم", "نهر الفرات"], answer: 1, hint: "سُمّيت باسمه أقصر سورة في القرآن." },
    { q: "ما هي السورة التي تتحدث عن قصة أصحاب الفيل؟", options: ["سورة الفيل", "سورة قريش", "سورة الهمزة", "سورة العاديات"], answer: 0, hint: "تبدأ بـ (ألم تر كيف فعل ربك بأصحاب الفيل)." },
    { q: "ما هي السورة التي سُمّيت باسم امرأة صالحة في القرآن؟", options: ["سورة بلقيس", "سورة آسية", "سورة مريم", "سورة هاجر"], answer: 2, hint: "والدة نبي الله عيسى عليه السلام." },
    { q: "من هو النبي الذي ضُرب به المثل في الصبر على المرض والبلاء؟", options: ["يونس عليه السلام", "أيوب عليه السلام", "شعيب عليه السلام", "لوط عليه السلام"], answer: 1, hint: "كشف الله ضره وآتاه أهله ومثلهم معهم." },
    { q: "من هو النبي الذي تكلم في المهد وهو طفل رضيع؟", options: ["عيسى عليه السلام", "يحيى عليه السلام", "موسى عليه السلام", "إسماعيل عليه السلام"], answer: 0, hint: "قال: (إني عبد الله آتاني الكتاب وجعلني نبياً)." },
    { q: "من هو النبي الذي كان يعمل نجاراً؟", options: ["داود عليه السلام", "إدريس عليه السلام", "زكريا عليه السلام", "صالح عليه السلام"], answer: 2, hint: "والد النبي يحيى عليه السلام." },
    { q: "ما هي المهنة المشتركة التي عمل بها جميع الأنبياء؟", options: ["الحدادة", "رعي الغنم", "الخياطة", "النجارة"], answer: 1, hint: "تُعلّم الصبر والرحمة وحسن القيادة." },
    { q: "ما هي تحية الإسلام المباركة بين المسلمين؟", options: ["السلام عليكم ورحمة الله وبركاته", "صباح الخير", "أهلاً وسهلاً", "مرحباً بكم"], answer: 0, hint: "إفشاؤها سبب للمحبة ودخول الجنة." },
    { q: "ما هو أجر من قرأ حرفاً واحداً من كتاب الله كما أخبر النبي ﷺ؟", options: ["حسنة واحدة فقط", "حسنة والحسنة بعشر أمثالها", "حسنتان", "خمس حسنات"], answer: 1, hint: "قال ﷺ: (لا أقول ألم حرف، ولكن ألف حرف ولام حرف وميم حرف)." }
];

/* ================= إعدادات المسارات الثلاثة للقلب ================= */
const HEART_LAYERS = [
    { count: 18, scale: 1.0, speedFactor: 1.0, direction: 1 },
    { count: 13, scale: 0.74, speedFactor: 0.85, direction: -1 },
    { count: 9, scale: 0.50, speedFactor: 0.72, direction: 1 }
];

const RAINBOW_PALETTE = [
    "#ff8fab",
    "#ffb3c6",
    "#ffd6a5",
    "#fdffb6",
    "#caffbf",
    "#9bf6ff",
    "#a0c4ff",
    "#bdb2ff",
    "#ffc6ff"
];

/* ================= عناصر الصفحة ================= */
const gate = document.getElementById('gate');
const inputWrap = document.getElementById('inputWrap');
const overlay = document.getElementById('overlay');
const flightAssembly = document.getElementById('flightAssembly');
const input = document.getElementById('codeInput');
const togglePassBtn = document.getElementById('togglePass');
const unlockBtn = document.getElementById('unlockBtn');
const openGameFromGateBtn = document.getElementById('openGameFromGateBtn');
const openGameFromLetterBtn = document.getElementById('openGameFromLetterBtn');
const closeBtn = document.getElementById('closeBtn');
const muteBtn = document.getElementById('muteBtn');
const equalizer = document.getElementById('equalizer');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const audioControlWrap = document.getElementById('audioControlWrap');
const errorEl = document.getElementById('error');
const hintEl = document.getElementById('hint');
const song = document.getElementById('song');
const heartsRain = document.getElementById('heartsRain');
const rosesField = document.getElementById('rosesField');
const particlesContainer = document.getElementById('particles');
const scatterContainer = document.getElementById('scatterSparkleContainer');
const typewriterEl = document.getElementById('typewriterText');
const whisperTextEl = document.getElementById('whisperText');
const whisperBtn = document.getElementById('whisperBtn');

/* --- عناصر التأثيرات الإضافية --- */
const ambientCanvas = document.getElementById('ambientCanvas');
const ambientCtx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
const shootingStarsContainer = document.getElementById('shootingStars');
const toggleAmbientEffects = document.getElementById('toggleAmbientEffects');

/* --- عناصر قلب اللغات المدمج والإعدادات --- */
const openHeartBtn = document.getElementById('openHeartBtn');
const backToLetterBtn = document.getElementById('backToLetterBtn');
const heartView = document.getElementById('heartView');
const heartStageCard = document.getElementById('heartStageCard');
const wordsLayer = document.getElementById('wordsLayer');
const heartGuides = document.getElementById('heartGuides');
const centerCard = document.getElementById('centerCard');
const centerPhrase = document.getElementById('centerPhrase');
const centerLang = document.getElementById('centerLang');
const sparkleCanvas = document.getElementById('sparkleCanvas');
const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;

const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const togglePlayBtn = document.getElementById('togglePlayBtn');
const speedRange = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');
const toggleRosesRain = document.getElementById('toggleRosesRain');
const resetSettingsBtn = document.getElementById('resetSettingsBtn');

/* --- عناصر لعبة المسابقة الإسلامية --- */
const gameView = document.getElementById('gameView');
const quizCounter = document.getElementById('quizCounter');
const quizScore = document.getElementById('quizScore');
const quizStreak = document.getElementById('quizStreak');
const quizTimerWrap = document.getElementById('quizTimerWrap');
const timerRingProgress = document.getElementById('timerRingProgress');
const quizTimerText = document.getElementById('quizTimerText');
const quizProgressFill = document.getElementById('quizProgressFill');
const quizBanner = document.getElementById('quizBanner');
const quizPlayArea = document.getElementById('quizPlayArea');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptionsGrid = document.getElementById('quizOptionsGrid');
const lifelinesPhase = document.getElementById('lifelinesPhase');
const lifeline5050 = document.getElementById('lifeline5050');
const lifelineFreeze = document.getElementById('lifelineFreeze');
const lifelineHint = document.getElementById('lifelineHint');
const status5050 = document.getElementById('status5050');
const statusFreeze = document.getElementById('statusFreeze');
const statusHint = document.getElementById('statusHint');
const quizResultArea = document.getElementById('quizResultArea');
const resultTitle = document.getElementById('resultTitle');
const resultSubtitle = document.getElementById('resultSubtitle');
const finalScoreVal = document.getElementById('finalScoreVal');
const finalCorrectVal = document.getElementById('finalCorrectVal');
const highScoreVal = document.getElementById('highScoreVal');
const restartQuizBtn = document.getElementById('restartQuizBtn');

const isSmallScreen = () => window.matchMedia('(max-width: 767px)').matches;
const isCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches;
const isAppleMobile = () =>
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let rainTimer = null;
let scatterTimer = null;
let shootingStarTimer = null;
let resizeTimeout = null;
let typeTimer = null;
let wrongAttempts = 0;
let whisperIndex = 0;
let lastSavedVolume = 0.85;
let rosesRainEnabled = true;
let ambientEffectsEnabled = true;
let letterUnlocked = false;
let gameOpenedFromGate = false;

/* ================= محرك الأضواء المتلألئة والشهب ================= */
const ambientOrbs = [];
let ambientAnimId = null;

function initAmbientCanvas() {
    if (!ambientCanvas || !ambientCtx) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    ambientCanvas.width = width;
    ambientCanvas.height = height;

    ambientOrbs.length = 0;
    const count = isSmallScreen() ? 22 : 42;
    const colors = [
        'rgba(255, 224, 130, ',
        'rgba(255, 158, 195, ',
        'rgba(255, 245, 250, ',
        'rgba(216, 180, 254, '
    ];

    for (let i = 0; i < count; i++) {
        ambientOrbs.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2.4 + 0.8,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -(Math.random() * 0.35 + 0.1),
            alpha: Math.random() * 0.55 + 0.2,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.02 + 0.008,
            color: colors[i % colors.length]
        });
    }
}

function renderAmbientCanvas() {
    if (!ambientCanvas || !ambientCtx) return;
    if (!ambientEffectsEnabled) {
        ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
        ambientAnimId = null;
        return;
    }

    ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    for (const orb of ambientOrbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.phase += orb.speed;

        if (orb.y < -12) {
            orb.y = ambientCanvas.height + 12;
            orb.x = Math.random() * ambientCanvas.width;
        }
        if (orb.x < -12) orb.x = ambientCanvas.width + 12;
        if (orb.x > ambientCanvas.width + 12) orb.x = -12;

        const a = orb.alpha * (0.5 + 0.5 * Math.sin(orb.phase));
        ambientCtx.beginPath();
        ambientCtx.fillStyle = `${orb.color}${a.toFixed(3)})`;
        ambientCtx.shadowColor = `${orb.color}0.8)`;
        ambientCtx.shadowBlur = 8;
        ambientCtx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ambientCtx.fill();
    }

    ambientAnimId = requestAnimationFrame(renderAmbientCanvas);
}

function startAmbientEffects() {
    initAmbientCanvas();
    if (!ambientAnimId && ambientEffectsEnabled) {
        ambientAnimId = requestAnimationFrame(renderAmbientCanvas);
    }
    startShootingStars();
}

function spawnShootingStar() {
    if (!shootingStarsContainer || !ambientEffectsEnabled || document.hidden) return;
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = `${randomBetween(35, 96).toFixed(1)}%`;
    star.style.top = `${randomBetween(4, 38).toFixed(1)}%`;
    shootingStarsContainer.appendChild(star);
    setTimeout(() => star.remove(), 1450);
}

function startShootingStars() {
    if (shootingStarTimer) clearInterval(shootingStarTimer);
    shootingStarTimer = setInterval(() => {
        if (ambientEffectsEnabled) {
            spawnShootingStar();
        }
    }, 4800);
}

startAmbientEffects();

/* ================= حالة قلب اللغات ================= */
const heartState = {
    isPlaying: true,
    speed: 1.0,
    slowFactor: 1.0,
    targetSlowFactor: 1.0,
    orientation: 'horizontal',
    theme: 'theme-red',
    font: 'font-ruqaa',
    baseRadius: 11,
    centerYOffset: 0,
    activeIndex: 0
};

let heartAnimId = null;
let lastHeartTime = performance.now();

const HEART_SAMPLES = 1200;
const heartLookup = [];

function rawHeartPoint(t) {
    const sinT = Math.sin(t);
    const x = 16 * sinT * sinT * sinT;
    const y = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
    );
    return { x, y };
}

function buildHeartLookup() {
    heartLookup.length = 0;
    let totalLength = 0;
    let prev = rawHeartPoint(0);
    heartLookup.push({ x: prev.x, y: prev.y, len: 0 });

    for (let i = 1; i <= HEART_SAMPLES; i++) {
        const t = (i / HEART_SAMPLES) * Math.PI * 2;
        const curr = rawHeartPoint(t);
        const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        totalLength += dist;
        heartLookup.push({ x: curr.x, y: curr.y, len: totalLength });
        prev = curr;
    }

    for (const pt of heartLookup) {
        pt.u = pt.len / totalLength;
    }
}

function getHeartPointAt(u) {
    const normalized = ((u % 1) + 1) % 1;
    let low = 0;
    let high = heartLookup.length - 1;

    while (low < high) {
        const mid = (low + high) >> 1;
        if (heartLookup[mid].u < normalized) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }

    const curr = heartLookup[low];
    const prev = heartLookup[Math.max(0, low - 1)];
    const span = curr.u - prev.u || 1;
    const ratio = (normalized - prev.u) / span;

    const x = prev.x + (curr.x - prev.x) * ratio;
    const y = prev.y + (curr.y - prev.y) * ratio;

    const next = heartLookup[(low + 3) % heartLookup.length];
    const back = heartLookup[(low - 3 + heartLookup.length) % heartLookup.length];
    let angle = Math.atan2(next.y - back.y, next.x - back.x);

    if (angle > Math.PI / 2) angle -= Math.PI;
    if (angle < -Math.PI / 2) angle += Math.PI;

    return { x, y, angle };
}

const wordItems = [];
const ambientStars = [];
const burstParticles = [];

function createHeartWords() {
    if (!wordsLayer) return;
    wordsLayer.innerHTML = '';
    wordItems.length = 0;

    let cursor = 0;

    HEART_LAYERS.forEach((layer, layerIndex) => {
        for (let i = 0; i < layer.count && cursor < LOVE_LANGUAGES.length; i++) {
            const entry = LOVE_LANGUAGES[cursor];
            const el = document.createElement('span');
            el.className = 'love-word';
            el.dataset.layer = String(layerIndex);
            el.textContent = entry.text;
            el.title = `${entry.text} — ${entry.lang}`;

            const item = {
                index: cursor,
                el,
                entry,
                layerIndex,
                scale: layer.scale,
                speedFactor: layer.speedFactor,
                direction: layer.direction,
                progress: i / layer.count
            };

            const activateWord = (e) => {
                e.stopPropagation();
                selectHeartWord(item);
                if (heartStageCard) {
                    const cardRect = heartStageCard.getBoundingClientRect();
                    const wordRect = el.getBoundingClientRect();
                    spawnHeartBurst(
                        wordRect.left - cardRect.left + wordRect.width / 2,
                        wordRect.top - cardRect.top + wordRect.height / 2,
                        14
                    );
                }
                if (e.type === 'mouseenter') {
                    heartState.targetSlowFactor = 0.25;
                }
            };

            el.addEventListener('mouseenter', activateWord);
            el.addEventListener('mouseleave', () => {
                heartState.targetSlowFactor = 1.0;
            });
            el.addEventListener('click', activateWord);

            wordsLayer.appendChild(el);
            wordItems.push(item);
            cursor++;
        }
    });

    applyHeartWordColors();
    if (wordItems.length > 0) {
        selectHeartWord(wordItems[0]);
    }
}

function selectHeartWord(item) {
    wordItems.forEach((w) => w.el.classList.remove('is-active'));
    item.el.classList.add('is-active');
    heartState.activeIndex = item.index;

    if (centerPhrase) centerPhrase.textContent = item.entry.text;
    if (centerLang) centerLang.textContent = item.entry.lang;

    if (centerCard) {
        centerCard.classList.remove('pop');
        void centerCard.offsetWidth;
        centerCard.classList.add('pop');
    }
}

function applyHeartWordColors() {
    wordItems.forEach((item, idx) => {
        if (heartState.theme === 'theme-rainbow') {
            item.el.style.setProperty(
                '--word-color',
                RAINBOW_PALETTE[idx % RAINBOW_PALETTE.length]
            );
        } else {
            const shade =
                item.layerIndex === 0
                    ? 'var(--heart-accent-3)'
                    : item.layerIndex === 1
                        ? 'var(--heart-accent-2)'
                        : 'var(--heart-accent-1)';
            item.el.style.setProperty('--word-color', shade);
        }
    });
}

function initHeartAmbientStars(width, height) {
    ambientStars.length = 0;
    const count = 55;
    for (let i = 0; i < count; i++) {
        ambientStars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.7 + 0.5,
            alpha: Math.random() * 0.65 + 0.15,
            twinkleSpeed: Math.random() * 0.02 + 0.008,
            phase: Math.random() * Math.PI * 2,
            vy: -(Math.random() * 0.25 + 0.08)
        });
    }
}

function spawnHeartBurst(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = Math.random() * 2.4 + 0.9;
        burstParticles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            decay: Math.random() * 0.025 + 0.018,
            size: Math.random() * 2.6 + 1.2
        });
    }
}

function drawHeartGuides(width, height) {
    if (!heartGuides) return;
    heartGuides.setAttribute('viewBox', `0 0 ${width} ${height}`);
    heartGuides.innerHTML = '';

    const cx = width / 2;
    const cy = height / 2 + heartState.centerYOffset;

    HEART_LAYERS.forEach((layer) => {
        const points = [];
        const steps = 140;

        for (let i = 0; i <= steps; i++) {
            const pt = getHeartPointAt(i / steps);
            const px = cx + pt.x * heartState.baseRadius * layer.scale;
            const py = cy + pt.y * heartState.baseRadius * layer.scale;
            points.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', points.join(' ') + ' Z');
        path.setAttribute('class', 'heart-guide-path');
        heartGuides.appendChild(path);
    });
}

function updateHeartLayout() {
    if (!heartStageCard || !sparkleCanvas) return;
    const width = heartStageCard.clientWidth;
    const height = heartStageCard.clientHeight;
    if (width === 0 || height === 0) return;

    sparkleCanvas.width = width;
    sparkleCanvas.height = height;

    const minSide = Math.min(width, height);
    heartState.baseRadius = Math.max(8.2, Math.min(minSide / 38, 16.5));
    heartState.centerYOffset = height * 0.025;

    initHeartAmbientStars(width, height);
    drawHeartGuides(width, height);
}

function renderHeartParticles() {
    if (!sparkleCtx || !sparkleCanvas || !heartStageCard) return;
    sparkleCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

    const accentColor = getComputedStyle(heartStageCard)
        .getPropertyValue('--heart-accent-2')
        .trim();

    for (const s of ambientStars) {
        s.phase += s.twinkleSpeed;
        s.y += s.vy;
        if (s.y < -10) {
            s.y = sparkleCanvas.height + 10;
            s.x = Math.random() * sparkleCanvas.width;
        }

        const currentAlpha = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        sparkleCtx.beginPath();
        sparkleCtx.fillStyle = `rgba(255, 240, 246, ${currentAlpha.toFixed(3)})`;
        sparkleCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sparkleCtx.fill();
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= p.decay;

        if (p.life <= 0) {
            burstParticles.splice(i, 1);
            continue;
        }

        sparkleCtx.save();
        sparkleCtx.globalAlpha = p.life;
        sparkleCtx.fillStyle = accentColor || '#ff8fa3';
        sparkleCtx.shadowColor = accentColor || '#ff4d79';
        sparkleCtx.shadowBlur = 10;
        sparkleCtx.beginPath();
        sparkleCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        sparkleCtx.fill();
        sparkleCtx.restore();
    }
}

function animateHeart(now) {
    if (!heartView || heartView.hidden) {
        heartAnimId = null;
        return;
    }

    const dt = Math.min((now - lastHeartTime) / 1000, 0.05);
    lastHeartTime = now;

    heartState.slowFactor += (heartState.targetSlowFactor - heartState.slowFactor) * 0.1;
    const baseStep = 0.028 * heartState.speed * heartState.slowFactor * dt;

    for (const item of wordItems) {
        if (heartState.isPlaying) {
            item.progress =
                (item.progress + baseStep * item.speedFactor * item.direction + 1) % 1;
        }

        const pt = getHeartPointAt(item.progress);
        const x = pt.x * heartState.baseRadius * item.scale;
        const y = pt.y * heartState.baseRadius * item.scale + heartState.centerYOffset;

        const rotation =
            heartState.orientation === 'tangent' ? `${pt.angle.toFixed(4)}rad` : '0rad';

        item.el.style.transform =
            `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation})`;
    }

    renderHeartParticles();
    heartAnimId = requestAnimationFrame(animateHeart);
}

function startHeartAnimation() {
    stopHeartAnimation();
    updateHeartLayout();
    lastHeartTime = performance.now();
    heartAnimId = requestAnimationFrame(animateHeart);
}

function stopHeartAnimation() {
    if (heartAnimId) {
        cancelAnimationFrame(heartAnimId);
        heartAnimId = null;
    }
}

function openHeartView() {
    closeSettings();
    stopQuizTimer();
    if (flightAssembly) flightAssembly.hidden = true;
    if (gameView) gameView.hidden = true;
    if (heartView) heartView.hidden = false;
    if (backToLetterBtn) {
        backToLetterBtn.textContent = 'العودة للرسالة 💌';
        backToLetterBtn.hidden = false;
    }

    requestAnimationFrame(() => {
        startHeartAnimation();
    });
}

function closeSubViewsToLetter() {
    closeSettings();
    stopHeartAnimation();
    stopQuizTimer();
    if (heartView) heartView.hidden = true;
    if (gameView) gameView.hidden = true;
    if (backToLetterBtn) backToLetterBtn.hidden = true;
    if (flightAssembly) flightAssembly.hidden = false;
}

buildHeartLookup();
createHeartWords();

/* ================= محرك لعبة المسابقة الإسلامية (100 سؤال) ================= */
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 20; // 125.66
const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د'];

const quizState = {
    deck: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    timeLeft: 20,
    timerId: null,
    timerFrozen: false,
    answered: false,
    lifelinesReplenishedAt50: false,
    lifelines: {
        fiftyFifty: true,
        freezeTime: true,
        smartHint: true
    }
};

function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function buildRandomQuizDeck() {
    const shuffledQuestions = shuffleArray(ISLAMIC_QUESTIONS);
    return shuffledQuestions.map((item) => {
        const indexedOptions = item.options.map((text, idx) => ({
            text,
            isCorrect: idx === item.answer
        }));
        const shuffledOptions = shuffleArray(indexedOptions);
        return {
            q: item.q,
            options: shuffledOptions,
            hint: item.hint
        };
    });
}

function showQuizBanner(message) {
    if (!quizBanner) return;
    quizBanner.textContent = message;
    quizBanner.hidden = false;
}

function hideQuizBanner() {
    if (!quizBanner) return;
    quizBanner.hidden = true;
    quizBanner.textContent = '';
}

function updateLifelinesUI() {
    const isSecondHalf = quizState.currentIndex >= 49; // السؤال 50 فما فوق (index 49 = سؤال 50)
    if (lifelinesPhase) {
        lifelinesPhase.textContent = isSecondHalf
            ? 'المرحلة الثانية (50 - 100) ✨'
            : 'المرحلة الأولى (1 - 49)';
    }

    if (lifeline5050 && status5050) {
        const avail = quizState.lifelines.fiftyFifty;
        lifeline5050.disabled = !avail || quizState.answered;
        lifeline5050.classList.toggle('used', !avail);
        status5050.textContent = avail ? 'متاحة' : 'مُستخدمة';
    }

    if (lifelineFreeze && statusFreeze) {
        const avail = quizState.lifelines.freezeTime;
        lifelineFreeze.disabled = !avail || quizState.answered || quizState.timerFrozen;
        lifelineFreeze.classList.toggle('used', !avail);
        statusFreeze.textContent = avail ? 'متاحة' : 'مُستخدمة';
    }

    if (lifelineHint && statusHint) {
        const avail = quizState.lifelines.smartHint;
        lifelineHint.disabled = !avail || quizState.answered;
        lifelineHint.classList.toggle('used', !avail);
        statusHint.textContent = avail ? 'متاحة' : 'مُستخدمة';
    }
}

function updateTimerVisuals() {
    if (quizTimerText) {
        quizTimerText.textContent = quizState.timerFrozen ? '⏸️' : String(quizState.timeLeft);
    }

    if (timerRingProgress) {
        const ratio = Math.max(0, quizState.timeLeft / 20);
        const offset = TIMER_CIRCUMFERENCE * (1 - ratio);
        timerRingProgress.style.strokeDashoffset = offset.toFixed(2);
    }

    if (quizTimerWrap) {
        quizTimerWrap.classList.remove('warning', 'danger', 'frozen');
        if (quizState.timerFrozen) {
            quizTimerWrap.classList.add('frozen');
        } else if (quizState.timeLeft <= 5) {
            quizTimerWrap.classList.add('danger');
        } else if (quizState.timeLeft <= 10) {
            quizTimerWrap.classList.add('warning');
        }
    }
}

function stopQuizTimer() {
    if (quizState.timerId) {
        clearInterval(quizState.timerId);
        quizState.timerId = null;
    }
}

function startQuizTimer() {
    stopQuizTimer();
    quizState.timeLeft = 20;
    quizState.timerFrozen = false;
    updateTimerVisuals();

    quizState.timerId = setInterval(() => {
        if (quizState.answered || quizState.timerFrozen) return;
        if (!gameView || gameView.hidden) {
            stopQuizTimer();
            return;
        }

        quizState.timeLeft--;
        updateTimerVisuals();

        if (quizState.timeLeft <= 0) {
            stopQuizTimer();
            handleQuizAnswer(-1); // انتهاء الوقت
        }
    }, 1000);
}

function startNewQuizGame() {
    stopQuizTimer();
    quizState.deck = buildRandomQuizDeck();
    quizState.currentIndex = 0;
    quizState.score = 0;
    quizState.correctCount = 0;
    quizState.streak = 0;
    quizState.answered = false;
    quizState.timerFrozen = false;
    quizState.lifelinesReplenishedAt50 = false;
    quizState.lifelines = {
        fiftyFifty: true,
        freezeTime: true,
        smartHint: true
    };

    if (quizResultArea) quizResultArea.hidden = true;
    if (quizPlayArea) quizPlayArea.hidden = false;
    hideQuizBanner();
    renderCurrentQuizQuestion();
}

function renderCurrentQuizQuestion() {
    const total = quizState.deck.length;
    if (quizState.currentIndex >= total) {
        finishQuizGame();
        return;
    }

    // عند الوصول للسؤال 50 (index === 49) يتم تجديد جميع المساعدات مرة أخرى!
    if (quizState.currentIndex === 49 && !quizState.lifelinesReplenishedAt50) {
        quizState.lifelinesReplenishedAt50 = true;
        quizState.lifelines = {
            fiftyFifty: true,
            freezeTime: true,
            smartHint: true
        };
        showQuizBanner('🎉 ما شاء الله! وصلتِ إلى السؤال 50 — تم تجديد جميع وسائل المساعدة مرة أخرى ✨');
        spawnClickHearts(window.innerWidth / 2, window.innerHeight / 2, 12);
    } else {
        hideQuizBanner();
    }

    quizState.answered = false;
    const currentItem = quizState.deck[quizState.currentIndex];
    const qNumber = quizState.currentIndex + 1;

    if (quizCounter) quizCounter.textContent = `السؤال ${qNumber} / ${total}`;
    if (quizScore) quizScore.textContent = `النقاط: ${quizState.score} ⭐`;
    if (quizStreak) quizStreak.textContent = `🔥 ${quizState.streak}`;
    if (quizProgressFill) {
        quizProgressFill.style.width = `${((qNumber / total) * 100).toFixed(1)}%`;
    }

    if (quizQuestionText) {
        quizQuestionText.textContent = currentItem.q;
    }

    if (quizOptionsGrid) {
        quizOptionsGrid.innerHTML = '';
        currentItem.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-option-btn';
            btn.dataset.index = String(idx);

            const letterSpan = document.createElement('span');
            letterSpan.className = 'option-letter';
            letterSpan.textContent = OPTION_LETTERS[idx];

            const textSpan = document.createElement('span');
            textSpan.className = 'option-text';
            textSpan.textContent = opt.text;

            btn.appendChild(letterSpan);
            btn.appendChild(textSpan);

            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                handleQuizAnswer(idx, e);
            });

            quizOptionsGrid.appendChild(btn);
        });
    }

    updateLifelinesUI();
    startQuizTimer();
}

function handleQuizAnswer(selectedIdx, eventObj) {
    if (quizState.answered) return;
    quizState.answered = true;
    stopQuizTimer();

    const currentItem = quizState.deck[quizState.currentIndex];
    const optionButtons = quizOptionsGrid
        ? Array.from(quizOptionsGrid.querySelectorAll('.quiz-option-btn'))
        : [];

    optionButtons.forEach((btn) => {
        btn.disabled = true;
    });

    const correctIdx = currentItem.options.findIndex((o) => o.isCorrect);
    const isCorrect = selectedIdx === correctIdx;

    if (optionButtons[correctIdx]) {
        optionButtons[correctIdx].classList.add('correct');
    }

    if (isCorrect) {
        quizState.correctCount++;
        quizState.streak++;
        const speedBonus = quizState.timerFrozen ? 25 : quizState.timeLeft * 5;
        const earned = 100 + speedBonus;
        quizState.score += earned;

        if (quizScore) quizScore.textContent = `النقاط: ${quizScore ? quizState.score : 0} ⭐`;
        if (quizStreak) quizStreak.textContent = `🔥 ${quizState.streak}`;
        showQuizBanner(`✅ أحسنتِ! إجابة صحيحة (+${earned} نقطة) 🌟`);

        if (eventObj && eventObj.clientX) {
            spawnClickHearts(eventObj.clientX, eventObj.clientY, 8);
        }
    } else {
        quizState.streak = 0;
        if (quizStreak) quizStreak.textContent = '🔥 0';

        if (selectedIdx >= 0 && optionButtons[selectedIdx]) {
            optionButtons[selectedIdx].classList.add('wrong');
            showQuizBanner(`❌ إجابة غير صحيحة — الإجابة الصحيحة هي: ${currentItem.options[correctIdx].text}`);
        } else {
            showQuizBanner(`⏰ انتهى الوقت! الإجابة الصحيحة هي: ${currentItem.options[correctIdx].text}`);
        }
    }

    updateLifelinesUI();

    setTimeout(() => {
        if (!gameView || gameView.hidden) return;
        quizState.currentIndex++;
        renderCurrentQuizQuestion();
    }, 1550);
}

function finishQuizGame() {
    stopQuizTimer();
    hideQuizBanner();

    let savedHigh = 0;
    try {
        savedHigh = parseInt(localStorage.getItem('shaimaa_islamic_quiz_high') || '0', 10) || 0;
        if (quizState.score > savedHigh) {
            savedHigh = quizState.score;
            localStorage.setItem('shaimaa_islamic_quiz_high', String(savedHigh));
        }
    } catch (_) {
        savedHigh = quizState.score;
    }

    if (finalScoreVal) finalScoreVal.textContent = `${quizState.score} ⭐`;
    if (finalCorrectVal) finalCorrectVal.textContent = `${quizState.correctCount} / ${quizState.deck.length}`;
    if (highScoreVal) highScoreVal.textContent = `${savedHigh} ⭐`;

    if (resultTitle && resultSubtitle) {
        if (quizState.correctCount >= 80) {
            resultTitle.textContent = 'ما شاء الله! نتيجة مبهرة ومتميزة 🏆';
            resultSubtitle.textContent = 'ثقافة إسلامية رائعة، بارك الله في علمكِ وزادكِ توفيقاً 🌸';
        } else if (quizState.correctCount >= 50) {
            resultTitle.textContent = 'أحسنتِ! أداء جميل ومبارك ✨';
            resultSubtitle.textContent = 'معلومات قيّمة وجهد رائع، جربي جولة جديدة لرفع نقاطكِ 💖';
        } else {
            resultTitle.textContent = 'جولة ممتعة ومفيدة 🌷';
            resultSubtitle.textContent = 'كل سؤال معلومة جديدة تزيد رصيدكِ، أعيدي المحاولة بترتيب عشوائي جديد 🌟';
        }
    }

    if (quizPlayArea) quizPlayArea.hidden = true;
    if (quizResultArea) quizResultArea.hidden = false;
    spawnJoyBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
}

/* --- ربط أزرار وسائل المساعدة --- */
if (lifeline5050) {
    lifeline5050.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!quizState.lifelines.fiftyFifty || quizState.answered) return;

        const currentItem = quizState.deck[quizState.currentIndex];
        const wrongIndices = currentItem.options
            .map((opt, idx) => (!opt.isCorrect ? idx : -1))
            .filter((idx) => idx !== -1);

        const toEliminate = shuffleArray(wrongIndices).slice(0, 2);
        const optionButtons = quizOptionsGrid
            ? Array.from(quizOptionsGrid.querySelectorAll('.quiz-option-btn'))
            : [];

        toEliminate.forEach((idx) => {
            if (optionButtons[idx]) {
                optionButtons[idx].classList.add('eliminated');
                optionButtons[idx].disabled = true;
            }
        });

        quizState.lifelines.fiftyFifty = false;
        showQuizBanner('✂️ تم حذف إجابتين خاطئتين! اختاري من الإجابتين المتبقيتين ✨');
        updateLifelinesUI();
    });
}

if (lifelineFreeze) {
    lifelineFreeze.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!quizState.lifelines.freezeTime || quizState.answered || quizState.timerFrozen) return;

        quizState.lifelines.freezeTime = false;
        quizState.timerFrozen = true;
        updateTimerVisuals();
        showQuizBanner('⏸️ تم إيقاف عدّاد الوقت لهذا السؤال! خذي وقتكِ في التفكير 🌿');
        updateLifelinesUI();
    });
}

if (lifelineHint) {
    lifelineHint.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!quizState.lifelines.smartHint || quizState.answered) return;

        const currentItem = quizState.deck[quizState.currentIndex];
        quizState.lifelines.smartHint = false;
        showQuizBanner(`💡 تلميح: ${currentItem.hint}`);
        updateLifelinesUI();
    });
}

if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startNewQuizGame();
    });
}

function openQuizGame(fromGate = false) {
    closeSettings();
    stopHeartAnimation();
    gameOpenedFromGate = fromGate;

    if (fromGate) {
        if (gate) gate.hidden = true;
        if (overlay) overlay.hidden = false;
        if (flightAssembly) flightAssembly.hidden = true;
        if (heartView) heartView.hidden = true;
        if (gameView) gameView.hidden = false;
        if (backToLetterBtn) backToLetterBtn.hidden = true;
        if (closeBtn) closeBtn.textContent = 'العودة للرئيسية 🏠';
        if (rosesRainEnabled) startHeartsRain();
    } else {
        if (flightAssembly) flightAssembly.hidden = true;
        if (heartView) heartView.hidden = true;
        if (gameView) gameView.hidden = false;
        if (backToLetterBtn) {
            backToLetterBtn.textContent = 'العودة للرسالة 💌';
            backToLetterBtn.hidden = false;
        }
        if (closeBtn) closeBtn.textContent = 'إغلاق الرسالة 🌸';
    }

    startNewQuizGame();
}

/* ================= فتح وإغلاق لوحة الإعدادات ================= */
function closeSettings() {
    if (!settingsPanel || !settingsBtn) return;
    settingsPanel.hidden = true;
    settingsBtn.classList.remove('active');
    settingsBtn.setAttribute('aria-expanded', 'false');
}

function openSettings() {
    if (!settingsPanel || !settingsBtn) return;
    settingsPanel.hidden = false;
    settingsBtn.classList.add('active');
    settingsBtn.setAttribute('aria-expanded', 'true');
}

function toggleSettings(e) {
    if (e) e.stopPropagation();
    if (!settingsPanel) return;
    if (settingsPanel.hidden) {
        openSettings();
    } else {
        closeSettings();
    }
}

/* ================= ربط أحداث القلب واللعبة والإعدادات ================= */
if (openHeartBtn) {
    openHeartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        spawnClickHearts(e.clientX, e.clientY, 8);
        openHeartView();
    });
}

if (openGameFromLetterBtn) {
    openGameFromLetterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        spawnClickHearts(e.clientX, e.clientY, 8);
        openQuizGame(false);
    });
}

if (openGameFromGateBtn) {
    openGameFromGateBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        spawnClickHearts(e.clientX, e.clientY, 8);
        openQuizGame(true);
    });
}

if (backToLetterBtn) {
    backToLetterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSubViewsToLetter();
    });
}

if (settingsBtn) {
    settingsBtn.addEventListener('click', toggleSettings);
}

if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSettings();
    });
}

if (settingsPanel) {
    ['click', 'pointerdown', 'touchstart', 'touchmove'].forEach((evt) => {
        settingsPanel.addEventListener(evt, (e) => {
            e.stopPropagation();
        }, { passive: true });
    });
}

if (togglePlayBtn) {
    togglePlayBtn.addEventListener('click', () => {
        heartState.isPlaying = !heartState.isPlaying;
        togglePlayBtn.textContent = heartState.isPlaying ? 'إيقاف مؤقت' : 'تشغيل الحركة';
    });
}

if (speedRange) {
    speedRange.addEventListener('input', () => {
        heartState.speed = parseFloat(speedRange.value);
        if (speedValue) speedValue.textContent = `${heartState.speed.toFixed(1)}x`;
    });
}

document.querySelectorAll('.chip-grid').forEach((group) => {
    const controlType = group.dataset.control;

    group.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;

        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');

        const val = btn.dataset.value;

        if (controlType === 'font' && heartStageCard) {
            heartStageCard.classList.remove('font-ruqaa', 'font-amiri', 'font-modern');
            heartStageCard.classList.add(val);
            heartState.font = val;
        } else if (controlType === 'theme' && heartStageCard) {
            heartStageCard.classList.remove(
                'theme-red',
                'theme-pink',
                'theme-gold',
                'theme-rainbow'
            );
            heartStageCard.classList.add(val);
            heartState.theme = val;
            applyHeartWordColors();
        } else if (controlType === 'orientation') {
            heartState.orientation = val;
        }
    });
});

if (toggleRosesRain) {
    toggleRosesRain.addEventListener('change', (e) => {
        rosesRainEnabled = e.target.checked;
        if (rosesRainEnabled && overlay && !overlay.hidden) {
            startHeartsRain();
        } else {
            stopHeartsRain();
        }
    });
}

if (toggleAmbientEffects) {
    toggleAmbientEffects.addEventListener('change', (e) => {
        ambientEffectsEnabled = e.target.checked;
        if (ambientEffectsEnabled) {
            startAmbientEffects();
        } else if (ambientCanvas && ambientCtx) {
            ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
        }
    });
}

if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
        heartState.isPlaying = true;
        heartState.speed = 1.0;
        heartState.orientation = 'horizontal';
        heartState.theme = 'theme-red';
        heartState.font = 'font-ruqaa';
        rosesRainEnabled = true;
        ambientEffectsEnabled = true;

        if (togglePlayBtn) togglePlayBtn.textContent = 'إيقاف مؤقت';
        if (speedRange) speedRange.value = '1';
        if (speedValue) speedValue.textContent = '1.0x';
        if (toggleRosesRain) toggleRosesRain.checked = true;
        if (toggleAmbientEffects) toggleAmbientEffects.checked = true;

        startAmbientEffects();

        if (heartStageCard) {
            heartStageCard.classList.remove(
                'font-ruqaa',
                'font-amiri',
                'font-modern',
                'theme-red',
                'theme-pink',
                'theme-gold',
                'theme-rainbow'
            );
            heartStageCard.classList.add('font-ruqaa', 'theme-red');
        }

        document.querySelectorAll('.chip-grid').forEach((group) => {
            const type = group.dataset.control;
            const defaultVal =
                type === 'font'
                    ? 'font-ruqaa'
                    : type === 'theme'
                        ? 'theme-red'
                        : 'horizontal';
            group.querySelectorAll('.chip').forEach((c) => {
                c.classList.toggle('active', c.dataset.value === defaultVal);
            });
        });

        applyHeartWordColors();
        if (overlay && !overlay.hidden) {
            startHeartsRain();
        }
    });
}

/* ================= معالج الصوت المخصص لدعم الآيفون والآيباد والكمبيوتر ================= */
let audioCtx = null;
let gainNode = null;
let sourceNode = null;

function initAppleAudioGain() {
    if (!song || !isAppleMobile() || gainNode) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        audioCtx = new AudioCtx();
        sourceNode = audioCtx.createMediaElementSource(song);
        gainNode = audioCtx.createGain();
        gainNode.gain.value = song.muted ? 0 : lastSavedVolume;
        sourceNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);
    } catch (_) {
        gainNode = null;
    }
}

function applyVolume(rawVal) {
    const val = Math.max(0, Math.min(1, Number.isFinite(rawVal) ? rawVal : 0.85));
    const percent = Math.round(val * 100);

    if (val > 0) {
        lastSavedVolume = val;
    }

    if (volumeSlider) {
        volumeSlider.value = String(val);
        volumeSlider.style.setProperty('--vol-percent', `${percent}%`);
    }

    if (volumeValue) {
        volumeValue.textContent = `${percent}%`;
    }

    if (song) {
        try {
            song.volume = val;
        } catch (_) { }

        if (isAppleMobile()) {
            initAppleAudioGain();
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => { });
            }
            if (gainNode && audioCtx) {
                gainNode.gain.setTargetAtTime(val, audioCtx.currentTime, 0.015);
            }
        }

        if (val === 0) {
            song.muted = true;
            if (muteBtn) muteBtn.textContent = '🔇';
        } else {
            song.muted = false;
            if (muteBtn) muteBtn.textContent = '🔊';
        }
    }

    updateEqualizer();
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

/* ================= الورود الطائرة في الخلفية ================= */
function initFloatingRoses() {
    if (!rosesField) return;
    rosesField.innerHTML = '';

    const mobile = isSmallScreen();
    const count = mobile ? 10 : 16;

    for (let i = 0; i < count; i++) {
        const rose = document.createElement('div');
        rose.className = 'real-rose rose-float';

        const size = mobile
            ? randomBetween(62, 92).toFixed(0)
            : randomBetween(82, 128).toFixed(0);
        const dur = randomBetween(9, 15.5).toFixed(2);
        const delay = (-randomBetween(0, 14)).toFixed(2);
        const sway = randomBetween(-65, 65).toFixed(1);
        const rotStart = randomBetween(-35, 35).toFixed(0);
        const scale = randomBetween(0.95, 1.25).toFixed(2);
        const maxOp = randomBetween(0.86, 0.98).toFixed(2);

        rose.style.left = `${randomBetween(2, 90).toFixed(1)}%`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--dur', `${dur}s`);
        rose.style.setProperty('--delay', `${delay}s`);
        rose.style.setProperty('--sway', `${sway}px`);
        rose.style.setProperty('--rotStart', `${rotStart}deg`);
        rose.style.setProperty('--scale', scale);
        rose.style.setProperty('--maxOp', maxOp);

        rosesField.appendChild(rose);
    }
}

initFloatingRoses();

/* ================= تأثير الميل ثلاثي الأبعاد للبطاقة على الكمبيوتر ================= */
if (gate && !isCoarsePointer()) {
    gate.addEventListener('mousemove', (e) => {
        const rect = gate.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gate.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    });

    gate.addEventListener('mouseleave', () => {
        gate.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}

/* ================= انفجار الورود عند الفتح ================= */
function spawnJoyBurst(originX, originY, count = 22) {
    const mobile = isSmallScreen();
    const actualCount = mobile ? Math.min(count, 14) : count;

    for (let i = 0; i < actualCount; i++) {
        const rose = document.createElement('div');
        rose.className = 'real-rose rose-burst';

        const angle = (Math.PI * 2 * i) / actualCount + randomBetween(-0.25, 0.25);
        const dist = randomBetween(85, mobile ? 150 : 210);
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 25;
        const rot = randomBetween(-220, 220).toFixed(0);
        const dur = randomBetween(0.95, 1.45).toFixed(2);
        const size = mobile
            ? randomBetween(56, 82).toFixed(0)
            : randomBetween(72, 108).toFixed(0);
        const endScale = randomBetween(1.05, 1.45).toFixed(2);

        rose.style.left = `${(originX - Number(size) / 2).toFixed(1)}px`;
        rose.style.top = `${(originY - Number(size) / 2).toFixed(1)}px`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--tx', `${tx.toFixed(1)}px`);
        rose.style.setProperty('--ty', `${ty.toFixed(1)}px`);
        rose.style.setProperty('--rot', `${rot}deg`);
        rose.style.setProperty('--dur', `${dur}s`);
        rose.style.setProperty('--endScale', endScale);

        document.body.appendChild(rose);
        setTimeout(() => rose.remove(), parseFloat(dur) * 1000 + 100);
    }
}

/* ================= تطاير قلوب صغيرة عند النقر أو اللمس ================= */
function spawnClickHearts(x, y, count = 6) {
    const symbols = ['💖', '✨', '🌸', '💕'];
    for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'click-heart';
        el.textContent = symbols[i % symbols.length];
        el.style.left = `${x - 9}px`;
        el.style.top = `${y - 9}px`;
        el.style.setProperty('--cx', `${randomBetween(-65, 65).toFixed(1)}px`);
        el.style.setProperty('--cy', `${randomBetween(-85, -20).toFixed(1)}px`);
        el.style.setProperty('--crot', `${randomBetween(-45, 45).toFixed(0)}deg`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 980);
    }
}

/* ================= احتفال عند النقر المزدوج في أي مكان ================= */
window.addEventListener('dblclick', (e) => {
    if (e.target && e.target.closest && e.target.closest('button, input, a, .quiz-stage-card')) return;
    spawnClickHearts(e.clientX, e.clientY, 12);
    spawnShootingStar();
});

/* ================= تأثير الآلة الكاتبة للرسالة ================= */
function startTypewriter() {
    if (!typewriterEl) return;
    clearInterval(typeTimer);
    typewriterEl.textContent = '';
    let i = 0;
    typeTimer = setInterval(() => {
        if (i < POETIC_MESSAGE.length) {
            typewriterEl.textContent += POETIC_MESSAGE.charAt(i);
            i++;
        } else {
            clearInterval(typeTimer);
        }
    }, 38);
}

/* ================= تحديث مؤشر نبض الموسيقى ================= */
function updateEqualizer() {
    if (!equalizer || !song) return;
    const currentVol = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;
    const isPlaying = !song.paused && !song.muted && currentVol > 0;
    equalizer.classList.toggle('playing', isPlaying);
}

if (song) {
    song.addEventListener('play', updateEqualizer);
    song.addEventListener('pause', updateEqualizer);
}

/* ================= التحقق من كلمة السر ================= */
function tryUnlock() {
    if (!input || !errorEl || !gate || !overlay) return;

    if (input.value.trim() === SECRET) {
        errorEl.textContent = '';
        wrongAttempts = 0;
        letterUnlocked = true;
        gameOpenedFromGate = false;
        if (hintEl) hintEl.hidden = true;

        if (unlockBtn) {
            const rect = unlockBtn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 || window.innerWidth / 2;
            const cy = rect.top + rect.height / 2 || window.innerHeight / 2;
            spawnJoyBurst(cx, cy, 22);
        }

        closeSubViewsToLetter();
        if (closeBtn) closeBtn.textContent = 'إغلاق الرسالة 🌸';

        gate.hidden = true;
        overlay.hidden = false;
        if (rosesRainEnabled) {
            startHeartsRain();
        }
        startTypewriter();

        if (song) {
            const initialVol = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;
            applyVolume(initialVol);
            song.currentTime = 0;
            const playPromise = song.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(updateEqualizer).catch(() => updateEqualizer());
            }
        }
    } else {
        wrongAttempts++;
        errorEl.textContent = 'كلمة السر غير صحيحة 🌸 حاولي مرة أخرى بحب';
        if (wrongAttempts >= 2 && hintEl) {
            hintEl.hidden = false;
        }

        const targetShake = inputWrap || errorEl;
        targetShake.classList.remove('shake');
        void targetShake.offsetWidth;
        targetShake.classList.add('shake');

        input.value = '';
        input.focus();
    }
}

/* ================= زر الهمسات المتجددة ================= */
if (whisperBtn && whisperTextEl) {
    whisperBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whisperTextEl.classList.add('fade-out');
        spawnClickHearts(e.clientX, e.clientY, 7);

        setTimeout(() => {
            whisperIndex = (whisperIndex + 1) % WHISPERS.length;
            whisperTextEl.textContent = WHISPERS[whisperIndex];
            whisperTextEl.classList.remove('fade-out');
        }, 220);
    });
}

/* ================= النقر في شاشة الرسالة لتطاير القلوب وإغلاق الإعدادات ================= */
if (overlay) {
    overlay.addEventListener('click', (e) => {
        if (settingsPanel && !settingsPanel.hidden && !e.target.closest('#settingsPanel, #settingsBtn')) {
            closeSettings();
        }
        if (e.target.closest('button, a, input, .audio-control-wrap, .settings-panel, #heartStageCard, #quizStageCard')) return;
        spawnClickHearts(e.clientX, e.clientY, 5);
    });
}

if (togglePassBtn && input) {
    togglePassBtn.addEventListener('click', () => {
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        togglePassBtn.textContent = isPass ? '🙈' : '👁️';
    });
}

if (unlockBtn) {
    unlockBtn.addEventListener('click', tryUnlock);
}

if (input) {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') tryUnlock();
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        closeSubViewsToLetter();
        letterUnlocked = false;
        gameOpenedFromGate = false;
        if (overlay) overlay.hidden = true;
        if (gate) gate.hidden = false;
        if (input) {
            input.value = '';
            input.type = 'password';
        }
        if (togglePassBtn) togglePassBtn.textContent = '👁️';
        if (song) {
            song.pause();
            updateEqualizer();
        }
        clearInterval(typeTimer);
        stopHeartsRain();
    });
}

/* ================= منع تداخل لمس شريط الصوت مع التمرير أو القلوب ================= */
if (audioControlWrap) {
    ['pointerdown', 'touchstart', 'touchmove'].forEach((evt) => {
        audioControlWrap.addEventListener(evt, (e) => {
            e.stopPropagation();
        }, { passive: true });
    });
}

if (muteBtn && song) {
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentVal = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;

        if (song.muted || currentVal === 0) {
            const restoreVol = lastSavedVolume > 0 ? lastSavedVolume : 0.75;
            applyVolume(restoreVol);
        } else {
            song.muted = true;
            muteBtn.textContent = '🔇';
            if (volumeSlider) {
                volumeSlider.value = '0';
                volumeSlider.style.setProperty('--vol-percent', '0%');
            }
            if (volumeValue) {
                volumeValue.textContent = '0%';
            }
            if (gainNode && audioCtx) {
                gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.015);
            }
            updateEqualizer();
        }
    });
}

if (volumeSlider && song) {
    const handleSliderChange = (e) => {
        e.stopPropagation();
        applyVolume(parseFloat(e.target.value));
    };

    volumeSlider.addEventListener('input', handleSliderChange);
    volumeSlider.addEventListener('change', handleSliderChange);
}

/* ================= شرر لامع حول اسم شيماء ================= */
if (scatterContainer) {
    scatterTimer = setInterval(() => {
        if (!gate || gate.hidden) return;

        const spark = document.createElement('div');
        spark.className = 'scatter-sparkle';

        const rx = randomBetween(-75, 75).toFixed(1);
        const ry = randomBetween(-28, 28).toFixed(1);

        spark.style.left = `calc(50% + ${rx}px)`;
        spark.style.top = `calc(50% + ${ry}px)`;

        const size = randomBetween(7, 19).toFixed(0);
        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;

        const startX = randomBetween(-11, 11).toFixed(0);
        const startY = randomBetween(-11, 11).toFixed(0);
        const endX = (parseFloat(startX) + randomBetween(-28, 28)).toFixed(0);
        const endY = (parseFloat(startY) + randomBetween(-28, 28) - 18).toFixed(0);

        spark.style.setProperty('--sx1', `${startX}px`);
        spark.style.setProperty('--sy1', `${startY}px`);
        spark.style.setProperty('--sx2', `${endX}px`);
        spark.style.setProperty('--sy2', `${endY}px`);

        const duration = randomBetween(0.75, 1.5).toFixed(2);
        spark.style.animationDuration = `${duration}s`;

        scatterContainer.appendChild(spark);
        setTimeout(() => spark.remove(), parseFloat(duration) * 1000 + 60);
    }, isSmallScreen() ? 150 : 95);
}

/* ================= شرر يتبع مؤشر الماوس أو لمس الشاشة ================= */
let lastMoveTime = 0;
window.addEventListener('pointermove', (e) => {
    if (e.target && e.target.closest && e.target.closest('.audio-control-wrap, .settings-panel')) return;
    const now = performance.now();
    const minInterval = e.pointerType === 'touch' ? 95 : 55;
    if (now - lastMoveTime < minInterval) return;
    lastMoveTime = now;
    createSparkleParticle(e.clientX, e.clientY);
}, { passive: true });

function createSparkleParticle(x, y) {
    const spark = document.createElement('div');
    spark.className = 'mouse-sparkle';

    const size = randomBetween(8, 22).toFixed(0);
    const moveX = randomBetween(-23, 23).toFixed(0);
    const moveY = (randomBetween(-23, 23) - 16).toFixed(0);
    const duration = randomBetween(0.45, 1.05).toFixed(2);

    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.left = `${(x - Number(size) / 2).toFixed(1)}px`;
    spark.style.top = `${(y - Number(size) / 2).toFixed(1)}px`;
    spark.style.setProperty('--mx', `${moveX}px`);
    spark.style.setProperty('--my', `${moveY}px`);
    spark.style.animationDuration = `${duration}s`;

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), parseFloat(duration) * 1000 + 60);
}

/* ================= تساقط الورد فوق الرسالة ================= */
function startHeartsRain() {
    stopHeartsRain();
    if (!heartsRain || !rosesRainEnabled) return;

    const mobile = isSmallScreen();
    const intervalMs = mobile ? 520 : 360;

    rainTimer = setInterval(() => {
        if (!heartsRain || (overlay && overlay.hidden) || !rosesRainEnabled) return;

        const rose = document.createElement('div');
        rose.className = 'real-rose rose-fall';

        const size = mobile
            ? randomBetween(64, 96).toFixed(0)
            : randomBetween(86, 132).toFixed(0);
        const dur = randomBetween(5.2, 8.5).toFixed(2);
        const sway = randomBetween(-55, 55).toFixed(1);

        rose.style.left = `${randomBetween(1, 89).toFixed(1)}%`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--sway', `${sway}px`);
        rose.style.animationDuration = `${dur}s`;

        heartsRain.appendChild(rose);
        setTimeout(() => rose.remove(), parseFloat(dur) * 1000 + 120);
    }, intervalMs);
}

function stopHeartsRain() {
    if (rainTimer) clearInterval(rainTimer);
    rainTimer = null;
    if (heartsRain) heartsRain.innerHTML = '';
}

/* ================= جزيئات الخلفية ================= */
if (particlesContainer) {
    const SPARKLES = ['✨', '💖', '🦋'];
    const totalParticles = isSmallScreen() ? 8 : 14;

    for (let i = 0; i < totalParticles; i++) {
        const span = document.createElement('span');
        span.className = 'particle';
        span.textContent = SPARKLES[i % SPARKLES.length];
        span.style.left = `${randomBetween(3, 97).toFixed(1)}%`;
        span.style.fontSize = `${randomBetween(14, 24).toFixed(0)}px`;
        span.style.animationDuration = `${randomBetween(10, 18).toFixed(1)}s`;
        span.style.animationDelay = `${(-randomBetween(0, 12)).toFixed(1)}s`;
        particlesContainer.appendChild(span);
    }
}

window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        initFloatingRoses();
        if (ambientEffectsEnabled) {
            initAmbientCanvas();
        }
        if (heartView && !heartView.hidden) {
            updateHeartLayout();
        }
    }, 200);
});