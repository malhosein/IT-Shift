/* All instructional text originates in Arabic; English is the default locale. */
const english = {
  "مختبر المهارات التقنية":"Technical skills lab",
  "وضع التدريب":"Training mode",
  "إعادة ضبط التقدم":"Reset progress",
  "فني الدعم التقني":"IT support technician",
  "مساحة العمل":"Workspace",
  "لوحة المهام":"Mission dashboard",
  "تقدمي":"My progress",
  "المختبرات":"Labs",
  "بيئة محاكاة آمنة":"Safe simulation environment",
  "لا تتصل بأجهزة حقيقية":"No real devices are connected",
  "توصيل جهاز بالمكتب":"Connect an office workstation",
  "مبتدئ":"Beginner",
  "متوسط":"Intermediate",
  "دقائق":"min",
  "وصّل منفذ المكتب الصحيح بالسويتش، ثم تحقق من اتصال الشبكة.":"Patch the correct office port to the switch, then verify network connectivity.",
  "جهاز المحاسبة في مكتب B-03 لا يتصل بالشبكة. منفذ الجدار مرتبط بالـ Patch Panel رقم B03. المطلوب استخدام منفذ السويتش Gi0/4 المخصص للمحاسبة.":"The accounting workstation in office B-03 has no network access. Its wall jack maps to patch panel port B03. The designated accounting switch port is Gi0/4 (access VLAN 20). Connect the two ports, then test the link and gateway reachability.",
  "اختر منفذ B03":"Select patch panel port B03",
  "اختر Gi0/4":"Select switch port Gi0/4",
  "تحقق من الاتصال":"Verify network connectivity",
  "حل مشكلة الإنترنت":"Troubleshoot name resolution",
  "استخدم موجه الأوامر لعزل سبب عدم فتح المواقع وإصلاحه.":"Use the Windows command prompt to isolate and resolve a name-resolution issue.",
  "الموظف يستطيع الوصول إلى عناوين IP، لكن أسماء المواقع لا تعمل. شخّص المشكلة خطوة بخطوة من موجه أوامر Windows.":"The employee can reach IP addresses, but cannot open websites by name. In this simulated scenario, the DNS server has recovered, but the workstation still holds a stale negative DNS cache entry. Diagnose the issue using an elevated Windows command prompt.",
  "افحص إعدادات IP":"Inspect IP configuration",
  "اختبر الوصول إلى عنوان IP":"Test IP reachability",
  "اختبر تحليل الأسماء":"Test hostname resolution",
  "امسح DNS cache":"Flush the local DNS resolver cache",
  "أعد اختبار اسم الموقع":"Retest the hostname",
  "ترقية ذاكرة الحاسب":"Upgrade workstation memory",
  "اختر قطعة الذاكرة المتوافقة وثبّتها في المنفذ الصحيح ثم شغّل الجهاز.":"Select a compatible memory module, install it in the correct slot, and verify the upgrade.",
  "جهاز مكتبي يستخدم لوحة DDR4 ويحتوي على 8GB في A2. المطلوب رفع الذاكرة إلى 16GB باستخدام شريحة متوافقة وتوزيع Dual Channel حسب دليل اللوحة: A2 + B2.":"A desktop has a DDR4 motherboard with one 8 GB module in slot A2. Upgrade it to 16 GB using a compatible matching DDR4 8 GB module. The motherboard manual specifies A2 + B2 for dual-channel operation. Shut down, disconnect power, and use ESD precautions before handling components.",
  "أوقف تشغيل الجهاز وافصل الكهرباء":"Shut down, unplug and use ESD precautions",
  "اختر ذاكرة متوافقة":"Select compatible memory",
  "ركّبها في B2":"Install it in slot B2",
  "شغّل الجهاز وتحقق":"Reconnect power, boot and verify",
  "صيد رسالة التصيّد":"Identify a phishing email",
  "افحص المرسل والرابط ومحتوى الرسالة، ثم اتخذ الإجراء الآمن.":"Inspect the sender, link destination, and message content, then choose a safe response.",
  "وصلت رسالة تدّعي أنها من فريق الخدمات الرقمية. افحص عناصر الرسالة وحدّد مؤشرات التصيّد، ثم اتخذ الإجراء الصحيح. الرسالة والنطاقات خيالية للتدريب.":"An email claims to come from the digital services team. Inspect the message, identify phishing indicators, and choose the appropriate response. All addresses and domains are fictional and used only for training.",
  "افحص عنوان المرسل":"Inspect the sender address",
  "افحص وجهة الرابط":"Inspect the link destination",
  "حدّد علامة الاستعجال":"Identify the urgency tactic",
  "اتخذ الإجراء المناسب":"Choose the appropriate action",
  "جاهز تبدأ مناوبتك؟":"Ready to start your shift?",
  "ادخل المختبر، استلم تذكرة الدعم الفني، وحل المشكلات بنفسك. من الكيابل إلى الأوامر وأمن المعلومات.":"Enter the lab, take a support ticket, and solve real-world-inspired problems. From network cabling to command-line troubleshooting and security.",
  "ابدأ المهمة التالية":"Start next mission",
  "إجمالي النقاط":"Total XP",
  "مهام مكتملة":"Missions completed",
  "التقدم":"Progress",
  "مختبر المهام":"Mission lab",
  "اختر تذكرة واختبر مهاراتك العملية.":"Choose a ticket and put your practical skills to the test.",
  "مكتملة":"Completed",
  "إعادة التدريب":"Practice again",
  "ابدأ المهمة":"Start mission",
  "سجل تقدمك":"Your progress",
  "النتائج محفوظة على هذا المتصفح فقط.":"Your results are saved in this browser only.",
  "أفضل نتيجة: ":"Best score: ",
  "لم تُستكمل بعد":"Not completed yet",
  "ابدأ بتنفيذ المطلوب في مساحة العمل.":"Start with the first task in the workspace.",
  "عودة إلى لوحة المهام":"Back to mission dashboard",
  "المهمة المطلوبة":"Ticket details",
  "تلميح":"Hint",
  "المكتب B-03 مرتبط بمنفذ B03 في الصف العلوي.":"Office B-03 maps to port B03 on the top panel.",
  "المنفذ المطلوب Gi0/4.":"The required switch port is Gi0/4.",
  "اضغط Test Link لفحص الاتصال.":"Select Verify connection to test link status and gateway reachability.",
  "استخدم ipconfig /all.":"Use ipconfig /all.",
  "استخدم ping 8.8.8.8.":"Use ping 8.8.8.8.",
  "استخدم ping portal.example.test.":"Use ping portal.example.test.",
  "استخدم ipconfig /flushdns.":"Use ipconfig /flushdns.",
  "استخدم nslookup portal.example.test.":"Use nslookup portal.example.test.",
  "استخدم ipconfig /displaydns.":"Use ipconfig /displaydns.",
  "اختبر سجل DNS مباشرة":"Query the DNS record directly",
  "افحص ذاكرة DNS المحلية":"Inspect the local DNS cache",
  "تعذّر تحليل الاسم محليًا. اختبر سجل DNS بالاتصال بالخادم مباشرة.":"Local hostname resolution failed. Query the DNS server directly.",
  "أعاد خادم DNS عنوان IP الصحيح. افحص ذاكرة محلّل DNS المحلية بحثًا عن نتيجة سلبية.":"The DNS server returned the correct IP address. Inspect the local DNS resolver cache for a negative entry.",
  "أعد ping portal.example.test.":"Run ping portal.example.test again.",
  "اضغط فصل الكهرباء قبل لمس المكونات.":"Shut down, unplug power, and take electrostatic discharge (ESD) precautions before touching components.",
  "DDR4 8GB بنفس مواصفات الذاكرة الموجودة.":"Choose a compatible DDR4 8 GB module matching the existing module's specifications.",
  "B2 هو المنفذ الرابع.":"B2 is the fourth slot in this simulated motherboard.",
  "شغّل الجهاز للتحقق من 16GB.":"Reconnect power and boot to verify 16 GB.",
  "انقر عنوان المرسل لتمييز النطاق المريب.":"Select the sender address to identify the suspicious domain.",
  "افحص الرابط بدل فتحه.":"Inspect the link destination without opening it.",
  "انقر فقرة الضغط الزمني.":"Select the sentence imposing a time limit.",
  "أبلغ فريق الأمن ولا تفتح الرابط.":"Report the message to security. Do not open the link.",
  "تم تحديد منفذ الجدار B03. اختر منفذ السويتش.":"Patch panel port B03 selected. Choose the switch port.",
  "تم توصيل الكيبل. مؤشر Link مضاء، اختبر الاتصال.":"The patch cable is connected and the link indicator is on. Verify connectivity.",
  "التوصيل جاهز. اختبر الرابط.":"The connection is ready. Run the connectivity test.",
  "المنفذ غير مطابق للتذكرة. راجع رقم المنفذ المطلوب.":"This port does not match the ticket. Check the required port number.",
  "تم استعادة الاتصال بنجاح.":"The simulated link and gateway test passed; connectivity to the local gateway is restored.",
  "لا يوجد اتصال مكتمل. وصّل طرفي الكيبل أولاً.":"The connection is incomplete. Connect both ends of the patch cable first.",
  "عنوان IP والبوابة وDNS موجودة. اختبر الوصول إلى IP.":"The IP address, gateway, and DNS server are configured. Test IP reachability.",
  "الوصول إلى IP ناجح. اختبر تحويل اسم الموقع.":"The IP reachability test passed. Test hostname resolution.",
  "في هذه المحاكاة ظهرت نتيجة سلبية مخزنة مؤقتاً. امسح DNS cache.":"The simulated host has a stale negative DNS cache entry. Flush the local DNS resolver cache.",
  "تم مسح الذاكرة المؤقتة. أعد الاختبار.":"The DNS resolver cache has been cleared. Retest the hostname.",
  "تم تحليل اسم الموقع بنجاح واستعادة الوصول في المحاكاة.":"Hostname resolution and connectivity are restored in the simulation.",
  "أمر موجه الأوامر":"Command prompt input",
  "الأمر ليس الأنسب للخطوة الحالية. راجع التذكرة أو اطلب تلميحًا.":"That command is not the expected next step in this lab. Review the ticket or request a hint.",
  "فصل الكهرباء":"Shut down & make safe",
  "تشغيل وفحص":"Boot & verify",
  "تم إيقاف الجهاز وفصل الكهرباء. اختر الذاكرة المتوافقة.":"The workstation is shut down, unplugged, and safe to handle with ESD precautions. Choose compatible memory.",
  "الكهرباء مفصولة بالفعل.":"Power is already disconnected.",
  "افصل الكهرباء أولًا":"Shut down and disconnect power first.",
  "اخترت القطعة بالفعل":"You have already selected the module.",
  "ممتاز: DDR4 8GB. اختر منفذ B2 حسب دليل اللوحة.":"Correct: compatible DDR4 8 GB. Select slot B2 as specified by the manual.",
  "هذه القطعة غير مطابقة لنوع الذاكرة أو السعة المطلوبة.":"This module does not match the required memory type or capacity.",
  "نفّذ الخطوات بالترتيب أولاً.":"Complete the preceding steps first.",
  "تم تركيب القطعة في B2. أعد توصيل الكهرباء وشغّل الجهاز للفحص.":"The module is installed in B2. Reconnect power, boot and verify.",
  "دليل اللوحة يوصي بـ A2 + B2. اختر B2.":"The motherboard manual specifies A2 + B2. Choose B2.",
  "POST ناجح — 16GB DDR4 • Dual Channel — اكتملت الترقية.":"POST passed — 16 GB DDR4 in dual-channel mode. Upgrade complete.",
  "لم يكتمل التركيب الآمن بعد.":"The safe installation sequence is not complete yet.",
  "إعادة توجيه للزملاء":"Forward to coworkers",
  "فتح الرابط":"Open link",
  "الإبلاغ عن تصيّد":"Report phishing",
  "عنوان المرسل لا يطابق نطاق الشركة. افحص الرابط.":"The sender domain does not match the expected company domain. Inspect the link destination.",
  "الرابط يتجه إلى نطاق غير تابع للشركة. ابحث عن الضغط الزمني.":"The link leads to an unrelated domain. Look for the urgency tactic.",
  "الاستعجال والتهديد بالإيقاف مؤشر تصيّد. اتخذ القرار الآمن.":"Urgency and threatened account suspension are phishing indicators. Choose the safe response.",
  "اكتمل الفحص. اتخذ القرار.":"Inspection complete. Choose your response.",
  "افحص العنصر المطلوب أولًا.":"Inspect the requested element first.",
  "أكمل فحص المؤشرات أولًا.":"Finish examining the indicators first.",
  "تم الإبلاغ عن رسالة التصيّد ضمن المحاكاة دون فتح الرابط.":"The phishing email was reported safely in the simulation without opening the link.",
  "قد يؤدي ذلك إلى انتشار التصيّد أو تعريض الحساب للخطر. أبلغ فريق الأمن.":"That could spread the phishing email or expose an account. Report it to security instead.",
  "تمت المهمة بنجاح!":"Mission accomplished!",
  "نتيجة XP":"XP earned",
  "الوقت":"Time",
  "أخطاء":"Errors",
  "النقاط المضافة إلى تقدمك: ":"XP added to your progress: ",
  "(تُحتسب أفضل نتيجة لكل مهمة).":"(best score per mission).",
  "تمت إضافة ":"Added ",
  " نقطة إلى تقدمك (أفضل نتيجة لكل مهمة).":" XP to your progress (best result per mission).",
  "المهمة التالية":"Next mission",
  "إعادة المحاولة":"Retry mission",
  "هل تريد حذف التقدم والنقاط المحفوظة؟":"Reset all saved progress and XP?",
  "تمت إعادة ضبط التقدم.":"Progress reset."
};
/* Arabic wording refinements, kept separate from the English translation keys. */
const arabicRefinements = {
  "توصيل جهاز بالمكتب":"توصيل جهاز مكتبي بالشبكة",
  "وصّل منفذ المكتب الصحيح بالسويتش، ثم تحقق من اتصال الشبكة.":"وصّل المنفذ الصحيح في لوحة التوصيل بمبدّل الشبكة، ثم تحقّق من الاتصال.",
  "جهاز المحاسبة في مكتب B-03 لا يتصل بالشبكة. منفذ الجدار مرتبط بالـ Patch Panel رقم B03. المطلوب استخدام منفذ السويتش Gi0/4 المخصص للمحاسبة.":"جهاز المحاسبة في المكتب B-03 غير متصل بالشبكة. يرتبط المقبس الجداري بمنفذ B03 في لوحة التوصيل (Patch Panel). وصّله بمنفذ المبدّل Gi0/4 المخصّص لقسم المحاسبة ضمن شبكة VLAN 20، ثم اختبر الرابط وإمكانية الوصول إلى البوابة.",
  "اختر منفذ B03":"اختر منفذ B03 في لوحة التوصيل",
  "اختر Gi0/4":"اختر منفذ Gi0/4 في المبدّل",
  "حل مشكلة الإنترنت":"استكشاف مشكلة تحليل الأسماء وإصلاحها",
  "استخدم موجه الأوامر لعزل سبب عدم فتح المواقع وإصلاحه.":"استخدم موجّه أوامر Windows لتحديد سبب تعذّر تحليل أسماء المواقع وإصلاحه.",
  "الموظف يستطيع الوصول إلى عناوين IP، لكن أسماء المواقع لا تعمل. شخّص المشكلة خطوة بخطوة من موجه أوامر Windows.":"يستطيع الموظف الوصول إلى عناوين IP، لكن لا يستطيع فتح المواقع باستخدام أسمائها. في هذه المحاكاة، تعافى خادم DNS، لكن نتيجة سلبية قديمة ما زالت محفوظة في ذاكرة محلّل DNS المحلية. شخّص المشكلة عبر موجّه أوامر Windows بصلاحيات المسؤول.",
  "افحص إعدادات IP":"افحص إعدادات IP",
  "امسح DNS cache":"امسح ذاكرة التخزين المؤقت لمحلّل DNS",
  "أعد اختبار اسم الموقع":"أعد اختبار تحليل اسم المضيف",
  "اختر قطعة الذاكرة المتوافقة وثبّتها في المنفذ الصحيح ثم شغّل الجهاز.":"اختر وحدة الذاكرة المتوافقة، وثبّتها في الشقّ الصحيح، ثم تحقّق من نجاح الترقية.",
  "جهاز مكتبي يستخدم لوحة DDR4 ويحتوي على 8GB في A2. المطلوب رفع الذاكرة إلى 16GB باستخدام شريحة متوافقة وتوزيع Dual Channel حسب دليل اللوحة: A2 + B2.":"يحتوي حاسب مكتبي بلوحة أم تدعم DDR4 على وحدة ذاكرة بسعة 8 GB في الشقّ A2. ارفع السعة إلى 16 GB بوحدة DDR4 متوافقة ومطابقة للمواصفات. يحدد دليل اللوحة استخدام A2 وB2 لتشغيل القناتين (Dual Channel). أوقف التشغيل وافصل الطاقة واتخذ احتياطات الكهرباء الساكنة قبل لمس المكونات.",
  "أوقف تشغيل الجهاز وافصل الكهرباء":"أوقف التشغيل وافصل الطاقة واتخذ احتياطات الكهرباء الساكنة",
  "ركّبها في B2":"ثبّتها في الشقّ B2",
  "شغّل الجهاز وتحقق":"أعد توصيل الطاقة وشغّل الجهاز وتحقّق",
  "صيد رسالة التصيّد":"اكتشاف رسالة تصيّد احتيالي",
  "حدّد علامة الاستعجال":"حدّد أسلوب الضغط الزمني",
  "جاهز تبدأ مناوبتك؟":"هل أنت جاهز لبدء مناوبتك؟",
  "ادخل المختبر، استلم تذكرة الدعم الفني، وحل المشكلات بنفسك. من الكيابل إلى الأوامر وأمن المعلومات.":"ادخل المختبر، واستلم تذكرة دعم فني، وحلّ مشكلات مستوحاة من الواقع، من توصيل الشبكات إلى استكشاف الأعطال وأمن المعلومات.",
  "مهام مكتملة":"المهام المكتملة",
  "النتائج محفوظة على هذا المتصفح فقط.":"تُحفظ النتائج في هذا المتصفح فقط.",
  "اضغط Test Link لفحص الاتصال.":"اضغط «التحقّق من الاتصال» لاختبار الرابط وإمكانية الوصول إلى البوابة.",
  "اضغط فصل الكهرباء قبل لمس المكونات.":"أوقف التشغيل وافصل الطاقة واتخذ احتياطات التفريغ الكهروستاتيكي (ESD) قبل لمس المكونات.",
  "DDR4 8GB بنفس مواصفات الذاكرة الموجودة.":"اختر وحدة DDR4 بسعة 8 GB مطابقة لمواصفات الوحدة الموجودة.",
  "B2 هو المنفذ الرابع.":"الشقّ B2 هو الشقّ الرابع في هذه اللوحة الافتراضية.",
  "شغّل الجهاز للتحقق من 16GB.":"أعد توصيل الطاقة وشغّل الجهاز للتحقّق من سعة 16 GB.",
  "تم تحديد منفذ الجدار B03. اختر منفذ السويتش.":"تم تحديد منفذ لوحة التوصيل B03. اختر منفذ المبدّل.",
  "تم توصيل الكيبل. مؤشر Link مضاء، اختبر الاتصال.":"تم توصيل كابل الشبكة وأضاء مؤشر الرابط. تحقّق من الاتصال.",
  "التوصيل جاهز. اختبر الرابط.":"التوصيل جاهز. اختبر الاتصال.",
  "تم استعادة الاتصال بنجاح.":"نجح اختبار الرابط والوصول إلى البوابة الافتراضية في المحاكاة، واستُعيد الاتصال بها.",
  "لا يوجد اتصال مكتمل. وصّل طرفي الكيبل أولاً.":"لم يكتمل الاتصال. وصّل طرفي كابل الشبكة أولًا.",
  "عنوان IP والبوابة وDNS موجودة. اختبر الوصول إلى IP.":"تم ضبط عنوان IP والبوابة الافتراضية وخادم DNS. اختبر إمكانية الوصول إلى عنوان IP.",
  "الوصول إلى IP ناجح. اختبر تحويل اسم الموقع.":"نجح اختبار الوصول إلى عنوان IP. اختبر تحليل اسم المضيف.",
  "في هذه المحاكاة ظهرت نتيجة سلبية مخزنة مؤقتاً. امسح DNS cache.":"تحتفظ الذاكرة المحلية بنتيجة سلبية قديمة لتحليل الاسم في هذه المحاكاة. امسح ذاكرة محلّل DNS المؤقتة.",
  "تم مسح الذاكرة المؤقتة. أعد الاختبار.":"مُسحت ذاكرة محلّل DNS المؤقتة. أعد الاختبار.",
  "تم تحليل اسم الموقع بنجاح واستعادة الوصول في المحاكاة.":"نجح تحليل اسم المضيف واستُعيد الاتصال في المحاكاة.",
  "أمر موجه الأوامر":"إدخال أمر في موجّه الأوامر",
  "الأمر ليس الأنسب للخطوة الحالية. راجع التذكرة أو اطلب تلميحًا.":"هذا الأمر ليس الخطوة المتوقعة في هذا المختبر. راجع التذكرة أو اطلب تلميحًا.",
  "فصل الكهرباء":"إيقاف التشغيل وتأمين الجهاز",
  "تشغيل وفحص":"تشغيل الجهاز والتحقّق",
  "تم إيقاف الجهاز وفصل الكهرباء. اختر الذاكرة المتوافقة.":"أُوقف تشغيل الجهاز وفُصلت الطاقة مع اتخاذ احتياطات الكهرباء الساكنة. اختر وحدة الذاكرة المتوافقة.",
  "الكهرباء مفصولة بالفعل.":"الطاقة مفصولة بالفعل.",
  "افصل الكهرباء أولًا":"أوقف التشغيل وافصل الطاقة أولًا.",
  "ممتاز: DDR4 8GB. اختر منفذ B2 حسب دليل اللوحة.":"صحيح: وحدة DDR4 بسعة 8 GB. اختر الشقّ B2 وفق دليل اللوحة.",
  "هذه القطعة غير مطابقة لنوع الذاكرة أو السعة المطلوبة.":"هذه الوحدة لا تطابق نوع الذاكرة أو السعة المطلوبة.",
  "تم تركيب القطعة في B2. أعد توصيل الكهرباء وشغّل الجهاز للفحص.":"ثُبّتت وحدة الذاكرة في الشقّ B2. أعد توصيل الطاقة وشغّل الجهاز للتحقّق.",
  "دليل اللوحة يوصي بـ A2 + B2. اختر B2.":"يحدد دليل اللوحة استخدام A2 وB2 معًا. اختر B2.",
  "POST ناجح — 16GB DDR4 • Dual Channel — اكتملت الترقية.":"نجح الاختبار الذاتي عند الإقلاع (POST) — ذاكرة DDR4 بسعة 16 GB في وضع القناتين — اكتملت الترقية.",
  "الاستعجال والتهديد بالإيقاف مؤشر تصيّد. اتخذ القرار الآمن.":"الضغط الزمني والتهديد بتعليق الحساب من مؤشرات التصيّد. اختر الإجراء الآمن.",
  "تمت المهمة بنجاح!":"اكتملت المهمة بنجاح!",
  "أخطاء":"الأخطاء",
  "نتيجة XP":"النقاط المكتسبة"
};
const arEnglish = {
 "START YOUR SHIFT":"ابدأ مناوبتك",
 "Junior Technician":"فني مبتدئ",
 "Network Operations":"عمليات الشبكات",
 "Service Desk":"مكتب الدعم الفني",
 "Hardware Lab":"مختبر الأجهزة",
 "Security Awareness":"التوعية الأمنية",
 "SWITCH / PATCH PANEL":"مبدّل الشبكة / لوحة التوصيل",
 "WINDOWS / CLI":"موجّه أوامر Windows",
 "WORKSTATION / DDR4":"حاسب مكتبي / DDR4",
 "EMAIL / SECURITY":"البريد الإلكتروني / الأمن",
 "● SYSTEM READY":"● النظام جاهز",
 "SERVICE TICKET":"تذكرة الدعم الفني",
 "TICKET RESOLVED":"تم حل التذكرة",
 "PATCH PANEL • FLOOR 02":"لوحة التوصيل • الطابق الثاني",
 "ACCESS SWITCH":"مبدّل الوصول",
 "Select the wall-port mapping":"اختر منفذ لوحة التوصيل المرتبط بالمقبس الجداري",
 "Verify connection":"التحقّق من الاتصال",
 "Run":"تنفيذ",
 "Type a command...":"اكتب أمرًا...",
 "ATX / DDR4 MOTHERBOARD":"لوحة أم ATX / DDR4",
 "● POWER ON":"● الطاقة متصلة",
 "● POWER DISCONNECTED":"● الطاقة مفصولة",
 "Action required: Account suspension":"إجراء مطلوب: تعليق الحساب",
 "From:":"من:",
 "Dear employee, your corporate mailbox requires verification.":"عزيزي الموظف، يلزم التحقّق من صندوق بريدك المؤسسي.",
 "Your account will be suspended in 15 minutes unless you act now.":"سيُعلّق حسابك خلال 15 دقيقة ما لم تتخذ إجراءً فورًا.",
 "Inspect link:":"افحص وجهة الرابط:",
 "Verify my account (disabled)":"التحقّق من حسابي (معطّل في المحاكاة)",
 "Expected corporate domain:":"النطاق المؤسسي المعتمد:",
 "IT Service Desk":"مكتب الدعم الفني",
 "Account verification":"التحقّق من الحساب",
 "⚠ UNVERIFIED SENDER":"⚠ مرسل غير موثوق"
};
let locale='en'; try { if(localStorage.getItem('itshift-language')==='ar') locale='ar'; } catch {}
const translations=[...Object.entries(english)].sort((a,b)=>b[0].length-a[0].length);
const refinements=[...Object.entries(arabicRefinements)].sort((a,b)=>b[0].length-a[0].length);
function replacePhrases(text,pairs){
  // Single pass over original text prevents fragments of a longer translation
  // from being altered again by shorter keys.
  let result='', at=0;
  while(at<text.length){
    const match=pairs.find(([from])=>text.startsWith(from,at));
    if(match){result+=match[1];at+=match[0].length}else{result+=text[at++];}
  }
  return result;
}
function translateText(s){
  if(locale==='en'){
    return replacePhrases(s,translations).replace(/(\d+)\s*ث(?=\s*$)/g,'$1 s');
  }
  let value=replacePhrases(s,refinements);
  // Translate headings/captions and fictional email text, not actual CLI output.
  const trimmed=value.trim();
  if(Object.hasOwn(arEnglish,trimmed))return value.replace(trimmed,arEnglish[trimmed]);
  if(trimmed.includes('Account verification') && trimmed.includes('✉'))return value.replace('Account verification','التحقّق من الحساب');
  if(trimmed.startsWith('Inspect link:') || trimmed.startsWith('Expected corporate domain:') || trimmed.startsWith('SIMULATION /')){
    return value.replace('Inspect link:','افحص وجهة الرابط:').replace('Expected corporate domain:','النطاق المؤسسي المعتمد:').replace('SIMULATION /','محاكاة /');
  }
  if(trimmed.startsWith('INC-')||trimmed.startsWith('REQ-')||trimmed.startsWith('SEC-')){
    for(const key of ['Network Operations','Service Desk','Hardware Lab','Security Awareness'])value=value.replace(key,arEnglish[key]);
  }
  return value;
}
const originalNodes=new WeakMap(),originalAttributes=new WeakMap();
function localize(){
  document.documentElement.lang=locale;
  document.documentElement.dir=locale==='ar'?'rtl':'ltr';
  document.title=locale==='ar'?'IT Shift | مختبر الدعم الفني':'IT Shift | IT Support Lab';
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode()){
    if(node.parentElement?.closest('script,style,#languageToggle,#terminal'))continue;
    if(!originalNodes.has(node))originalNodes.set(node,node.nodeValue);
    const translated=translateText(originalNodes.get(node));
    if(node.nodeValue!==translated)node.nodeValue=translated;
  }
  document.querySelectorAll('[title],[aria-label],[placeholder]').forEach(el=>{
    if(el.id==='languageToggle')return;
    let map=originalAttributes.get(el);
    if(!map){map={};for(const attr of ['title','aria-label','placeholder'])if(el.hasAttribute(attr))map[attr]=el.getAttribute(attr);originalAttributes.set(el,map);}
    for(const [attr,value] of Object.entries(map))el.setAttribute(attr,translateText(value));
  });
  const button=document.getElementById('languageToggle');
  button.textContent=locale==='en'?'العربية':'English';
  button.setAttribute('aria-label',locale==='en'?'Switch to Arabic':'التبديل إلى الإنجليزية');
  button.setAttribute('title',locale==='en'?'Switch to Arabic':'التبديل إلى الإنجليزية');
  button.setAttribute('lang',locale==='en'?'ar':'en');
}
document.getElementById('languageToggle').addEventListener('click',()=>{
  locale=locale==='en'?'ar':'en';
  try{localStorage.setItem('itshift-language',locale)}catch{}
  localize();
});
