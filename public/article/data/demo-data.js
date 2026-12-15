/* Original demo content (Arabic-first). No copied text from any website. */
(function(){
'use strict';
window.DEMO_CATEGORIES = [
  {id:'embedded', name:'الأنظمة المدمجة', name_en:'Embedded Systems', icon:'🔌'},
  {id:'pcb', name:'تصميم الدوائر المطبوعة', name_en:'PCB Design', icon:'🧩'},
  {id:'ai', name:'الذكاء الاصطناعي', name_en:'Artificial Intelligence', icon:'🤖'},
  {id:'web', name:'تطوير الويب', name_en:'Web Development', icon:'🌐'}
];
window.DEMO_RESOURCES = [
  {
    slug:'rc-lc-filter-guide', title:'مرشحات RC ودائرة الرنين LC: من المعادلات إلى التردد الحقيقي', title_en:'RC Filters and LC Resonance: From Equations to Real Frequencies',
    description:'كيف تحسب تردد القطع لمرشح RC وزمنه الثابت، وكيف تتحقق منه رقميًا قبل بناء الدائرة، مع مثال محلول خطوة بخطوة.',
    description_en:'How to calculate the cutoff frequency and time constant of an RC filter and verify it numerically before building the circuit, with a worked example.',
    type:'GUIDE', category:'embedded', platform:'Electronics', tags:['RC','LC','تردد القطع','cutoff','filters'],
    date:'2026-12-12', author:'Mohamed Tarek Abdelhady', readingTime:6, views:128, copies:14, downloads:0, published:true, featured:true,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/rc-filter-lc-resonance-calculator.html',
    blocks:[
      {t:'h', text:'الفكرة الأساسية'},
      {t:'p', text:'مرشح RC من الدرجة الأولى يمرر الترددات المنخفضة ويوهّن الأعلى منها (Low-Pass)، أو العكس في حالة High-Pass. أهم رقمين في أي مرشح من هذا النوع هما تردد القطع والزمن الثابت.'},
      {t:'list', items:['تردد القطع: fc = 1 / (2πRC) — وعنده تكون الإشارة الخارجة −3dB تقريبًا (70.7%) من الداخلة.', 'الزمن الثابت: τ = RC — وهو الزمن الذي يستغرقه المكثف ليصل إلى نحو 63% من جهده النهائي.', 'مثال: R = 1kΩ و C = 1µF يعطيان fc = 159.15Hz و τ = 1ms.']},
      {t:'h', text:'رنين LC'},
      {t:'p', text:'عندما تتساوى مفاعلتا الملف والمكثف يحدث الرنين وتكون العلاقة fr = 1 / (2π√LC). عند الرنين تتلاشى المفاعلتان في الظاهر، وهذا أساس دوائر ضبط الراديو والفلاتر الانتقائية.'},
      {t:'tip', title:'انتبه للوحدات', text:'أشهر خطأ عملي هو خلط µF مع F أو mH مع H؛ جرّب دائمًا حسابًا يدويًا سريعًا للتحقق من مرتبة الناتج قبل بناء الدائرة.'},
      {t:'p', text:'يمكنك تجربة المثال أعلاه مباشرة باستخدام حاسبة RC Filter & LC Resonance على الموقع، ثم تغيير قيمة المكثف إلى 100nF لتلاحظ كيف يتضاعف تردد القطع عشر مرات.'}
    ],
    prompts:[
      {id:'prompt-rc-explain', title:'اشرح مرشح RC بمثال رقمي', description:'برومبت تعليمي لشرح حسابات المرشح بمثال محلول', tags:['تعليم','RC'], models:['GPT','Claude'],
       content:'اشرح لي مرشح RC منخفض التمرير بمثال رقمي كامل: اختر R = 1kΩ و C = 1µF، احسب تردد القطع والزمن الثابت خطوة بخطوة، ثم اشرح باختصار ماذا يحدث للإشارة عند تردد أعلى بعشر مرات من تردد القطع. استخدم وحدات قياس واضحة في كل خطوة.'}
    ],
    files:[]
  },
  {
    slug:'led-resistor-tutorial', title:'مقاومة الـLED: الحد الأدنى النظري والقيمة القياسية', title_en:'The LED Resistor: Theoretical Minimum and Standard Value',
    description:'شرح عملي لاختيار مقاومة تحديد التيار للديود المضيء: المعادلة، هامش الأمان، ولماذا نختار أقرب قيمة قياسية أكبر.',
    description_en:'A practical guide to choosing the current-limiting resistor for an LED: the equation, safety margin, and why we pick the next higher standard value.',
    type:'TUTORIAL', category:'embedded', platform:'Electronics', tags:['LED','Ohm','مقاومة','resistor'],
    date:'2026-12-10', author:'Mohamed Tarek Abdelhady', readingTime:5, views:96, copies:9, downloads:0, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/resistor-for-led.html',
    blocks:[
      {t:'h', text:'المعادلة'},
      {t:'p', text:'المقاومة على التوالي مع الـLED تحدد التيار المار فيه، وتُحسب من قانون أوم: R = (جهد التغذية − جهد الـLED الأمامي) ÷ تيار الـLED. الوحدات: الجهد بالفولت والتيار بالأمبير يعطيان المقاومة بالأوم.'},
      {t:'list', items:['مثال: تغذية 12V وLED أحمر جهده 2V ويعمل عند 20mA ← R = (12 − 2) / 0.02 = 500Ω.', 'نختار بعد ذلك أقرب قيمة قياسية أكبر من الناتج لزيادة الأمان.', 'نقدر الدائرة المناسبة للمقاومة: P = V × I، ونختار قدرة أعلى من الناتج بهامش.']},
      {t:'tip', title:'هامش أمان', text:'إذا لم تكن متأكدًا من تيار الـLED الأقصى في الDatasheet، اعمل عند تيار أقل من الحد الأقصى؛ الفرق في اللمعان صغير مقابل عمر أطول بكثير.'}
    ],
    prompts:[],
    files:[]
  },
  {
    slug:'transformer-turns-workflow', title:'سير عمل حساب لفات المحول واختيار قطر السلك', title_en:'Workflow: Calculating Transformer Turns and Wire Gauge',
    description:'خطوات عملية لحساب نسبة اللفات وعدد لفات الابتدائي والثانوي اعتمادًا على مساحة القلب والتردد وكثافة الفيض، ثم اختيار مقاس السلك بهامش أمان 20%.',
    description_en:'Practical steps to calculate the turns ratio and primary/secondary turns from core area, frequency and flux density, then choose wire gauge with a 20% safety margin.',
    type:'WORKFLOW', category:'embedded', platform:'Electronics', tags:['transformer','محول','wire gauge','turns'],
    date:'2026-12-08', author:'Mohamed Tarek Abdelhady', readingTime:7, views:74, copies:6, downloads:0, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/transformer-turns-calculator.html',
    blocks:[
      {t:'h', text:'الخطوات'},
      {t:'list', items:['احسب لفات الابتدائي: N = Vin / (4.44 × f × Bmax × A) مع توحيد الوحدات.', 'احسب نسبة اللفات من جهود الدخل والخرج، ثم لفات الثانوي منها.', 'احسب تيار الابتدائي من معادلة حفظ القدرة التقريبية: Iin ≈ (Vout × Iout) / Vin.', 'اختر مقاس سلك يتحمل تيارًا لا يقل عن 1.2 مرة من تيار كل ملف، وتأكد أن القطر المناسب يقابل التيار الفعلي لا تيارًا أكبر بكثير.']},
      {t:'warning', title:'خطأ شائع', text:'المقاس الثابت مهما تغيّر التيار علامة على خطأ في ترتيب جدول المقاسات؛ السلك يجب أن يكبر كلما زاد التيار.'},
      {t:'p', text:'جرّب الأرقام نفسها في حاسبة Transformer Turns على الموقع وتحقق أن مقاس السلك يتغير بتغير التيار الابتدائي والثانوي.'}
    ],
    prompts:[
      {id:'prompt-transformer-check', title:'راجع حسابات محول', description:'برومبت للتحقق من حساب اللفات ومقاس السلك', tags:['تحقق','محول'], models:['GPT','Claude'],
       content:'راجع حساب المحول التالي خطوة بخطوة وحدد أي خطأ في الوحدات أو التقريب: جهد الدخل، جهد الخرج، التردد، مساحة القلب، كثافة الفيض القصوى، وتيار الخرج. ثم احسب لفات الابتدائي والثانوي واقترح مقاس سلك لكل ملف بهامش أمان 20% مع ذكر تيار كل مقاس.'}
    ],
    files:[]
  },
  {
    slug:'pcb-design-checklist', title:'قائمة مراجعة تصميم PCB قبل الإنتاج', title_en:'PCB Design Checklist Before Fabrication',
    description:'قائمة فحص عملية من أربعة محاور — المخطط، التوزيع، التوجيه، والتصدير — ملخصة في ملف نصي قابل للتحميل بجانب كل خطوة.',
    description_en:'A practical four-stage PCB review checklist — schematic, placement, routing and export — also available as a downloadable text file.',
    type:'DOWNLOAD', category:'pcb', platform:'PCB', tags:['PCB','DRC','Gerber','checklist'],
    date:'2026-12-05', author:'Mohamed Tarek Abdelhady', readingTime:4, views:112, copies:5, downloads:23, published:true, featured:true,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/pcb-trace-width-calculator.html',
    blocks:[
      {t:'h', text:'قبل إرسال الملفات للمصنع'},
      {t:'list', items:['المخطط: لا شبكات عائمة، ومكثفات فك اقتران قريبة من كل IC، وقيم كل مكون موثقة.', 'التوزيع: فصل بين الحساسات والمكونات الساخنة، ومسارات التيار العالي قصيرة وواسعة.', 'التوجيه: عرض مسار مناسب للتيار، ولا زوايا 90 درجة، وأرضي صلب قدر الإمكان.', 'التصدير: DRC نظيف، وSilk Screen واضح، وGerber بوحدات mm مع التحقق من الحواف والثقوب.']}
    ],
    prompts:[],
    files:[
      {name:'pcb-design-checklist.txt', type:'TXT', size:'1.7 KB', path:'assets/files/pcb-design-checklist.txt'}
    ]
  },
  {
    slug:'arduino-sensor-workflow', title:'سير عمل قراءة حساس مع Arduino من التوصيل إلى البيانات المنطقية', title_en:'Workflow: Reading an Arduino Sensor from Wiring to Trustworthy Data',
    description:'طريقة منظمة لقراءة أي حساس رقمي أو تناظري: التوصيل الآمن، قراءة أولية متكررة، فحص نطاق القيم، ثم حفظ المتوسطات بدل القراءة الواحدة.',
    description_en:'A structured method for reading any digital or analog sensor: safe wiring, repeated raw reads, range checking, then averaging instead of trusting a single sample.',
    type:'WORKFLOW', category:'embedded', platform:'Arduino', tags:['Arduino','sensors','debugging'],
    date:'2026-12-02', author:'Mohamed Tarek Abdelhady', readingTime:6, views:88, copies:11, downloads:0, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/arduino-timer-ctc-calculator.html',
    blocks:[
      {t:'h', text:'الخطوات العملية'},
      {t:'list', items:['وصّل الجهد والأرضي أولًا وتأكد من جهد الحساس نفسه قبل أي إشارة.', 'اقرأ القيم الخام واطبعها على Serial Monitor لدقائق — التذبذب الكبير أو الثبوت التام علامة مشكلة توصيل لا مشكلة كود.', 'تحقق أن القيم داخل النطاق المتوقع من الDatasheet.', 'خذ متوسط عدة قراءات أو وسيطها بدل الاعتماد على قراءة واحدة.']},
      {t:'tip', title:'قاعدة سريعة', text:'إذا كانت القراءة ثابتة تمامًا على قيمة قصوى أو صفرية، راجع التوصيل والجهد قبل تغيير أي سطر في الكود.'}
    ],
    prompts:[
      {id:'prompt-serial-debug', title:'تحليل قراءات Serial Monitor', description:'برومبت لتحليل مخرجات قراءة حساس وتحديد سبب الشذوذ', tags:['Arduino','تصحيح أخطاء'], models:['GPT','Claude'],
       content:'سأعطيك مخرجات Serial Monitor من قراءة حساس متصلة بـ Arduino وسأصف التوصيل والجهد المستخدم. حلل القيم: هل النطاق منطقي؟ ما سبب أي ثبات أو قفزات؟ اقترح خطوات فحص مرتبة من الأبسط إلى الأعقد قبل تعديل الكود.'}
    ],
    files:[]
  },
  {
    slug:'prompt-engineering-system', title:'منظومة كتابة برومبت هندسي يعطي إجابات قابلة للتحقق', title_en:'A Prompt System for Verifiable Engineering Answers',
    description:'منظومة من خمس خطوات لصياغة برومبت تقني: الهدف، السياق الرقمي، القيود، صيغة المخرجات، وطلب التحقق الذاتي من الناتج.',
    description_en:'A five-step system for writing technical prompts: goal, numeric context, constraints, output format, and asking the model to self-verify its result.',
    type:'SYSTEM', category:'ai', platform:'AI', tags:['prompting','workflow','AI'],
    date:'2026-11-28', author:'Mohamed Tarek Abdelhady', readingTime:6, views:143, copies:19, downloads:0, published:true, featured:true,
    website:'',
    blocks:[
      {t:'h', text:'الخطوات الخمس'},
      {t:'list', items:['الهدف: جملة واحدة واضحة لما تريد الحصول عليه.', 'السياق الرقمي: كل الأرقام والوحدات اللازمة داخل البرومبت نفسه.', 'القيود: ما يجب تجنبه صراحة (مثلاً: لا تخترع قيم مكونات غير موجودة).', 'صيغة المخرجات: جدول أو خطوات أو كود — حددها مسبقًا.', 'التحقق الذاتي: اطلب إعادة حساب النتيجة النهائية بطريقة مختلفة للتأكد.']},
      {t:'h', text:'برومبتان جاهزان للنسخ'},
      {t:'prompt', promptId:'prompt-datasheet-extract'},
      {t:'prompt', promptId:'prompt-code-review'}
    ],
    prompts:[
      {id:'prompt-datasheet-extract', title:'استخراج مواصفات من Datasheet', description:'يحوّل ورقة بيانات طويلة إلى جدول مواصفات مختصر', tags:['Datasheet','استخراج'], models:['GPT','Claude'],
       content:'من ورقة البيانات التالية استخرج جدولًا مختصرًا بأهم المواصفات: جهد التغذية، التيارات القصوى، درجات الحرارة، والقيود الزمنية المهمة. إذا لم توجد معلومة فاكتب (غير مذكور) بدل التخمين. إليك النص: [الصق النص هنا]'},
      {id:'prompt-code-review', title:'مراجعة كود مدمج', description:'مراجعة منظمة لكود Arduino أو C مدمج', tags:['مراجعة كود','C'], models:['GPT','Claude'],
       content:'راجع الكود التالي مراجعة مدمجة منظمة: 1) أخطاء ستسبب سلوكًا خاطئًا فعليًا، 2) حالات حدية (overflow, تقسيم على صفر، قيم خارج النطاق)، 3) تحسينات وضوح فقط. اذكر رقم السطر لكل نقطة، ولا تعيد كتابة الكود كاملًا إلا عند الحاجة. الكود: [الصق الكود هنا]'}
    ],
    files:[]
  },
  {
    slug:'firmware-debugging-system', title:'منظومة تصحيح أخطاء البرمجيات المدمجة من الأعراض إلى السبب', title_en:'Embedded Firmware Debugging: From Symptom to Root Cause',
    description:'منهجية ثابتة لتصحيح أخطاء الأنظمة المدمجة: تصنيف العرَض، عزل الطبقة المسؤولة، قراءة حالة واحدة مضبوطة، ثم تغيير متغير واحد في كل مرة.',
    description_en:'A repeatable embedded debugging method: classify the symptom, isolate the responsible layer, capture one controlled state, then change a single variable at a time.',
    type:'SYSTEM', category:'embedded', platform:'Embedded C', tags:['firmware','debugging','embedded'],
    date:'2026-11-24', author:'Mohamed Tarek Abdelhady', readingTime:7, views:67, copies:8, downloads:0, published:true, featured:false,
    website:'',
    blocks:[
      {t:'h', text:'المنهجية'},
      {t:'list', items:['صنّف العرَض بدقة: هل هو توقف كامل، سلوك متقطع، أم قيمة خاطئة ثابتة؟', 'اعزل الطبقة: أعد إنتاج المشكلة بأصغر كود ممكن بلا أي طرفيات إضافية.', 'غيّر متغيرًا واحدًا في كل مرة وسجّل النتيجة — التغيير المتعدد يخفي السبب.', 'تحقق من الأساسيات: الجهد، الترددات، والتايمرات قبل الشك في المنطق.']}
    ],
    prompts:[
      {id:'prompt-firmware-debug', title:'تحليل عرَض برمجي مدمج', description:'برومبت منظم لتحليل أعراض الأعطال المدمجة', tags:['تصحيح أخطاء','firmware'], models:['GPT','Claude'],
       content:'لدي عطل في نظام مدمج. سأصف: العرَض بدقة، المكونات المستخدمة، وما جربته حتى الآن. رتب فرضياتك من الأرجح للأقل احتمالًا، واقترح تجربة واحدة فاصلة لكل فرضية (تغيير متغير واحد) مع النتيجة المتوقعة إن صحت الفرضية.'}
    ],
    files:[]
  },
  {
    slug:'ai-prompt-library', title:'مكتبة برومبتات هندسية جاهزة للنسخ', title_en:'Copy-Ready Engineering Prompt Library',
    description:'برومبتات قصيرة جاهزة للنسخ المباشر في مجالات: تبسيط المفاهيم، تلخيص أوراق البيانات، مراجعة PCB، وكتابة التوثيق التقني.',
    description_en:'Short copy-ready prompts for explaining concepts, summarizing datasheets, reviewing PCBs, and writing technical documentation.',
    type:'PROMPT', category:'ai', platform:'AI', tags:['prompts','برومبتات','AI'],
    date:'2026-11-20', author:'Mohamed Tarek Abdelhady', readingTime:3, views:171, copies:42, downloads:0, published:true, featured:false,
    website:'',
    blocks:[
      {t:'p', text:'كل برومبت في هذه الصفحة مصمم ليُنسخ كما هو ثم تُستبدل الأجزاء بين القوسين [ ] ببياناتك. اضغط زر النسخ على أي برومبت لنسخ محتواه مباشرة.'},
      {t:'prompt', promptId:'prompt-explain-simply'},
      {t:'prompt', promptId:'prompt-datasheet-summary'},
      {t:'prompt', promptId:'prompt-pcb-review'},
      {t:'prompt', promptId:'prompt-tech-writing'}
    ],
    prompts:[
      {id:'prompt-explain-simply', title:'اشرح ببساطة مع مثال', description:'شرح أي مفهوم تقني بأسلوب مبسط ومثال رقمي', tags:['تعليم'], models:['GPT','Claude'],
       content:'اشرح [اسم المفهوم التقني] لشخص لديه خلفية أساسية في الإلكترونيات: ابدأ بتعريف من سطر واحد، ثم مثال رقمي محلول خطوة بخطوة، ثم استخدام عملي واحد، وأخيرًا خطأ شائع يجب تجنبه.'},
      {id:'prompt-datasheet-summary', title:'لخّص ورقة بيانات في جدول', description:'تحويل Datasheet طويل إلى جدول مواصفات', tags:['Datasheet'], models:['GPT','Claude'],
       content:'لخّص ورقة البيانات التالية في جدول: المواصفة | القيمة | ملاحظات. ركّز على: جهد التغذية، حدود التيار، الترددات، درجات الحرارة، ومتطلبات المكونات الخارجية. لا تخمن أي قيمة غير مذكورة. النص: [الصق النص]'},
      {id:'prompt-pcb-review', title:'مراجعة تصميم PCB', description:'قائمة فحص مراجعة قبل إرسال اللوحة للمصنع', tags:['PCB','مراجعة'], models:['GPT','Claude'],
       content:'بصفتك خبير تصميم دوائر مطبوعة، راجع وصف اللوحة التالي وحدد المخاطر مرتبة حسب الأهمية: سلامة التغذية والأرضي، مسارات التيار العالي، الفصل بين التناظري والرقمي، وDFM قبل الإنتاج. اللوحة: [صف اللوحة أو الصق المواصفات]'},
      {id:'prompt-tech-writing', title:'حوّل ملاحظات إلى توثيق تقني', description:'تحويل ملاحظات مبعثرة إلى وثيقة منظمة', tags:['كتابة','توثيق'], models:['GPT','Claude'],
       content:'حوّل الملاحظات التالية إلى توثيق تقني منظم بالعناوين: نظرة عامة، التوصيلات، خطوات التشغيل، استكشاف الأخطاء. حافظ على كل المعلومة دون إضافة أو حذف، واجعل كل خطوة قابلة للتنفيذ مباشرة. الملاحظات: [الصق الملاحظات]'}
    ],
    files:[]
  },
  {
    slug:'electronics-formulas-sheet', title:'ورقة معادلات الإلكترونيات السريعة', title_en:'Quick Electronics Formulas Sheet',
    description:'ملف نصي واحد يجمع أهم معادلات الإلكترونيات العملية: قانون أوم، مرشح RC، رنين LC، مقاومة الـLED، ولعبات المحولات — بأمثلة رقمية.',
    description_en:'One text file collecting the most useful practical electronics equations: Ohm law, RC filter, LC resonance, LED resistor and transformer turns, with numeric examples.',
    type:'DOWNLOAD', category:'embedded', platform:'Electronics', tags:['formulas','معادلات','reference'],
    date:'2026-11-15', author:'Mohamed Tarek Abdelhady', readingTime:3, views:93, copies:4, downloads:31, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/electrical-calculation.html',
    blocks:[
      {t:'p', text:'الملف المرفق يجمع المعادلات الأكثر استخدامًا يوميًا مع مثال رقمي لكل منها، وهو نفس المحتوى الموجود في حاسبات الموقع بأسلوب نصي سريع للرجوع إليه دون اتصال.'}
    ],
    prompts:[],
    files:[
      {name:'electronics-formulas.txt', type:'TXT', size:'938 B', path:'assets/files/electronics-formulas.txt'}
    ]
  },
  {
    slug:'engineering-calculators-toolkit', title:'الحاسبات الهندسية أونلاين', title_en:'Online Engineering Calculators',
    description:'أدوات حساب أونلاين للدوائر الإلكترونية والكهربائية: قانون أوم، المقاومات، المرشحات، ملفات المحولات، البطارية والطاقة الشمسية، وغيرها.',
    description_en:'Online calculators for electronic and electrical circuits: Ohm law, resistors, filters, transformer turns, battery and solar sizing, and more.',
    type:'TOOL', category:'web', platform:'Web Tool', tags:['calculators','حاسبات','electronics'],
    date:'2026-11-10', author:'Mohamed Tarek Abdelhady', readingTime:2, views:205, copies:0, downloads:0, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/tools.html',
    blocks:[
      {t:'p', text:'صفحة الأدوات تجمع عشرات الحاسبات المتخصصة في مكان واحد: إلكترونيات تناظرية ورقمية، قدرة وطاقة، واتصالات. ابحث باسم الأداة أو تصفح حسب المجال.'}
    ],
    prompts:[],
    files:[]
  },
  {
    slug:'ai-sites-list', title:'قائمة مواقع وأدوات الذكاء الاصطناعي', title_en:'Curated AI Sites and Tools List',
    description:'قائمة منتقاة من مواقع الذكاء الاصطناعي المفيدة للمهندس والمطور: نماذج محادثة، أدوات كتابة وكود، وتوليد صور ووسائط.',
    description_en:'A curated list of AI websites useful for engineers and developers: chat models, writing and coding tools, and image/media generation.',
    type:'TOOL', category:'ai', platform:'Web Tool', tags:['AI','tools','أدوات'],
    date:'2026-11-05', author:'Mohamed Tarek Abdelhady', readingTime:2, views:158, copies:0, downloads:0, published:true, featured:false,
    website:'https://mohamed-tarek-abdelhady.vercel.app/sites/ai-sites-list.html',
    blocks:[
      {t:'p', text:'القائمة مجمعة ومرتبة حسب نوع الاستخدام لتوفير وقت البحث والتجربة، مع روابط مباشرة لكل أداة.'}
    ],
    prompts:[],
    files:[]
  }
];
window.DEMO_SETTINGS = {siteName:'M.T.A. Lab', siteNameAr:'M.T.A. Lab', tagline:'Articles • AI • Prompts • Knowledge', taglineAr:'مقالات تقنية • أدوات الذكاء الاصطناعي • برومبتات • المعرفة', taglineEn:'A personal collection of technical articles, AI tools, prompts, engineering workflows and practical knowledge.'};
})();
