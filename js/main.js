(function(){
  const C = CONFIG, F = C.gender === "female";
  C.portrait = C.portrait || window.PORTRAIT || "";
  const $ = id => document.getElementById(id);
  // [مذكر/مؤنث] داخل النصوص
  const g = s => s.replace(/\[([^\/\]]*)\/([^\]]*)\]/g, (_,m,f) => F ? f : m);
  const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const store = {
    get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
    set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  };
  function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),1800)}

  /* ---------- أسماء السور [الاسم، مكية/مدنية، عدد الآيات] ---------- */
  const SURAHS = [["الفاتحة","م",7],["البقرة","د",286],["آل عمران","د",200],["النساء","د",176],["المائدة","د",120],["الأنعام","م",165],["الأعراف","م",206],["الأنفال","د",75],["التوبة","د",129],["يونس","م",109],["هود","م",123],["يوسف","م",111],["الرعد","د",43],["إبراهيم","م",52],["الحجر","م",99],["النحل","م",128],["الإسراء","م",111],["الكهف","م",110],["مريم","م",98],["طه","م",135],["الأنبياء","م",112],["الحج","د",78],["المؤمنون","م",118],["النور","د",64],["الفرقان","م",77],["الشعراء","م",227],["النمل","م",93],["القصص","م",88],["العنكبوت","م",69],["الروم","م",60],["لقمان","م",34],["السجدة","م",30],["الأحزاب","د",73],["سبأ","م",54],["فاطر","م",45],["يس","م",83],["الصافات","م",182],["ص","م",88],["الزمر","م",75],["غافر","م",85],["فصلت","م",54],["الشورى","م",53],["الزخرف","م",89],["الدخان","م",59],["الجاثية","م",37],["الأحقاف","م",35],["محمد","د",38],["الفتح","د",29],["الحجرات","د",18],["ق","م",45],["الذاريات","م",60],["الطور","م",49],["النجم","م",62],["القمر","م",55],["الرحمن","د",78],["الواقعة","م",96],["الحديد","د",29],["المجادلة","د",22],["الحشر","د",24],["الممتحنة","د",13],["الصف","د",14],["الجمعة","د",11],["المنافقون","د",11],["التغابن","د",18],["الطلاق","د",12],["التحريم","د",12],["الملك","م",30],["القلم","م",52],["الحاقة","م",52],["المعارج","م",44],["نوح","م",28],["الجن","م",28],["المزمل","م",20],["المدثر","م",56],["القيامة","م",40],["الإنسان","د",31],["المرسلات","م",50],["النبأ","م",40],["النازعات","م",46],["عبس","م",42],["التكوير","م",29],["الانفطار","م",19],["المطففين","م",36],["الانشقاق","م",25],["البروج","م",22],["الطارق","م",17],["الأعلى","م",19],["الغاشية","م",26],["الفجر","م",30],["البلد","م",20],["الشمس","م",15],["الليل","م",21],["الضحى","م",11],["الشرح","م",8],["التين","م",8],["العلق","م",19],["القدر","م",5],["البينة","د",8],["الزلزلة","د",8],["العاديات","م",11],["القارعة","م",11],["التكاثر","م",8],["العصر","م",3],["الهمزة","م",9],["الفيل","م",5],["قريش","م",4],["الماعون","م",7],["الكوثر","م",3],["الكافرون","م",6],["النصر","د",3],["المسد","م",5],["الإخلاص","م",4],["الفلق","م",5],["الناس","م",6]];
  const sName = n => "سورة " + SURAHS[n-1][0];

  /* ---------- بيانات أساسية ---------- */
  document.title = "في ذكرى " + C.name;
  const person = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  $("name").textContent = C.name;
  $("topName").textContent = C.name;
  $("born").textContent = C.born;
  $("died").textContent = C.died;
  $("pre").textContent = g("المغفور [له/لها] بإذن الله");
  $("portrait").innerHTML = C.portrait ? `<img src="${C.portrait}" alt="">` : `<div class="ph">${person}</div>`;
  $("miniPic").innerHTML = C.portrait ? `<img src="${C.portrait}" alt="">` : person.replace(/34/g,"18");
  $("sayNote").textContent = g("واجعل ثوابه في ميزان [حسناته/حسناتها]");
  $("footNote").textContent = g("لا [تنسوه/تنسوها] من صالح دعائكم");
  $("duasIntro").textContent = g("«استغفروا لأخيكم وسلوا له التثبيت، فإنه الآن يُسأل» — رواه أبو داود. اختر دعاءً وادعُ [له/لها] به، واضغط «آمين» بعدها.");

  /* ---------- التسبيح ---------- */
  const counts = store.get("counts",{});
  const showCount = () => $("count").textContent = ar(counts[$("sayPick").value]||0);
  $("sayPick").onchange = () => { $("sayText").textContent = $("sayPick").value; showCount(); };
  $("counter").onclick = () => { const k=$("sayPick").value; counts[k]=(counts[k]||0)+1; store.set("counts",counts); showCount(); try{navigator.vibrate&&navigator.vibrate(12)}catch(e){} };
  showCount();

  /* =====================================================
     الأدعية  —  [مذكر/مؤنث]  و  {NAME} = الاسم في الدعاء
     ===================================================== */
  const CATS = [
    {id:"sunnah", title:"من السنة النبوية", items:[
      {t:"اللهم اغفر [له/لها] وارحم[ه/ها]، وعاف[ه/ها] واعفُ [عنه/عنها]، وأكرم نُزُل[ه/ها]، ووسّع مُدخل[ه/ها]، واغسل[ه/ها] بالماء والثلج والبرد، ونقّ[ه/ها] من الخطايا كما نقّيت الثوب الأبيض من الدنس، وأبدل[ه/ها] دارًا خيرًا من دار[ه/ها]، وأهلًا خيرًا من أهل[ه/ها]، وأدخل[ه/ها] الجنة، وأعذ[ه/ها] من عذاب القبر ومن عذاب النار.", s:"رواه مسلم"},
      {t:"اللهم إن {NAME} في ذمتك وحبل جوارك، فقِ[ه/ها] من فتنة القبر وعذاب النار، وأنت أهل الوفاء والحق، فاغفر [له/لها] وارحم[ه/ها]، إنك أنت الغفور الرحيم.", s:"رواه أبو داود وابن ماجه"},
      {t:"اللهم [عبدك وابن أمتك احتاج/أمتك وبنت أمتك احتاجت] إلى رحمتك، وأنت غنيٌّ عن [عذابه/عذابها]، إن [كان محسنًا/كانت محسنة] فزد في [حسناته/حسناتها]، وإن [كان مسيئًا/كانت مسيئة] فتجاوز [عنه/عنها].", s:"رواه الحاكم"},
      {t:"اللهم اغفر لحيّنا وميّتنا، وشاهدنا وغائبنا، وصغيرنا وكبيرنا، وذكرنا وأنثانا. اللهم من أحييته منا فأحيه على الإسلام، ومن توفيته منا فتوفه على الإيمان. اللهم لا تحرمنا [أجره/أجرها]، ولا تضلّنا [بعده/بعدها].", s:"رواه أبو داود والترمذي وابن ماجه"},
      {t:"اللهم اغفر [له/لها]، وارفع [درجته/درجتها] في المهديين، واخلُف[ه/ها] في [عقبه/عقبها] في الغابرين، واغفر لنا [وله/ولها] يا رب العالمين، وافسح [له/لها] في [قبره/قبرها]، ونوّر [له/لها] فيه.", s:"رواه مسلم — دعاء النبي ﷺ لأبي سلمة"},
      {t:"اللهم ثبّت[ه/ها] عند السؤال، ولقّن[ه/ها] حجت[ه/ها]، وثبّت[ه/ها] بالقول الثابت في الحياة الدنيا وفي الآخرة.", s:"«سلوا له التثبيت فإنه الآن يُسأل» — رواه أبو داود"},
      {t:"السلام عليكم أهل الديار من المؤمنين والمسلمين، ويرحم الله المستقدمين منا والمستأخرين، وإنا إن شاء الله بكم للاحقون، أسأل الله لنا ولكم العافية.", s:"رواه مسلم — عند زيارة القبور"},
    ]},
    {id:"quran", title:"من القرآن الكريم", q:true, items:[
      {t:"رَبَّنَا ٱغۡفِرۡ لَنَا وَلِإِخۡوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلۡإِيمَٰنِ وَلَا تَجۡعَلۡ فِي قُلُوبِنَا غِلّٗا لِّلَّذِينَ ءَامَنُواْ رَبَّنَآ إِنَّكَ رَءُوفٞ رَّحِيمٌ", s:"سورة الحشر ١٠"},
      {t:"رَبَّنَا ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِلۡمُؤۡمِنِينَ يَوۡمَ يَقُومُ ٱلۡحِسَابُ", s:"سورة إبراهيم ٤١"},
      {t:"رَّبِّ ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِمَن دَخَلَ بَيۡتِيَ مُؤۡمِنٗا وَلِلۡمُؤۡمِنِينَ وَٱلۡمُؤۡمِنَٰتِ", s:"سورة نوح ٢٨"},
      {t:"رَّبِّ ٱرۡحَمۡهُمَا كَمَا رَبَّيَانِي صَغِيرٗا", s:"سورة الإسراء ٢٤ — للوالدين"},
      {t:"رَبَّنَا وَسِعۡتَ كُلَّ شَيۡءٖ رَّحۡمَةٗ وَعِلۡمٗا فَٱغۡفِرۡ لِلَّذِينَ تَابُواْ وَٱتَّبَعُواْ سَبِيلَكَ وَقِهِمۡ عَذَابَ ٱلۡجَحِيمِ", s:"سورة غافر ٧"},
      {t:"رَبَّنَا وَأَدۡخِلۡهُمۡ جَنَّـٰتِ عَدۡنٍ ٱلَّتِي وَعَدتَّهُمۡ وَمَن صَلَحَ مِنۡ ءَابَآئِهِمۡ وَأَزۡوَٰجِهِمۡ وَذُرِّيَّـٰتِهِمۡۚ إِنَّكَ أَنتَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ", s:"سورة غافر ٨"},
      {t:"رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا", s:"سورة البقرة ٢٨٦"},
    ]},
    {id:"mercy", title:"الرحمة والمغفرة", items:[
      {t:"اللهم ارحم[ه/ها] رحمةً واسعة، واغفر [له/لها] مغفرةً تامة، وتجاوز عن [سيئاته/سيئاتها]، وتقبّل [حسناته/حسناتها]، وضاعفها [له/لها] أضعافًا كثيرة.", s:"دعاء"},
      {t:"اللهم [إنه نزل/إنها نزلت] بك وأنت خير منزولٍ به، [وأصبح فقيرًا/وأصبحت فقيرة] إلى رحمتك وأنت غنيٌّ عن [عذابه/عذابها]، فارحم[ه/ها] برحمتك يا أرحم الراحمين.", s:"دعاء"},
      {t:"اللهم يمّن كتاب[ه/ها]، ويسّر حساب[ه/ها]، وثقّل بالحسنات ميزان[ه/ها]، وثبّت على الصراط [قدميه/قدميها].", s:"دعاء"},
      {t:"اللهم اجعل[ه/ها] في بطن القبر [مطمئنًا/مطمئنة]، وعند قيام الأشهاد [آمنًا/آمنة]، وبجود رضوانك [واثقًا/واثقة]، وإلى أعلى درجاتك [سابقًا/سابقة].", s:"دعاء"},
      {t:"اللهم إن [كان صائمًا/كانت صائمة] فأدخل[ه/ها] الجنة من باب الريان، وإن [كان مصليًا/كانت مصلية] فاجعل صلات[ه/ها] نورًا [له/لها]، واجعل القرآن [له/لها] شفيعًا.", s:"دعاء"},
      {t:"اللهم أبدل[ه/ها] بالدار دارًا خيرًا، وبالأهل أهلًا خيرًا، واجعل ما قدّم [له/لها] من عمل صالح في ميزان [حسناته/حسناتها].", s:"دعاء"},
    ]},
    {id:"grave", title:"أدعية القبر", items:[
      {t:"اللهم اجعل [قبره/قبرها] روضةً من رياض الجنة، ولا تجعله حفرةً من حفر النار.", s:"دعاء"},
      {t:"اللهم افسح [له/لها] في [قبره/قبرها] مدّ [بصره/بصرها]، وافرش [قبره/قبرها] من فراش الجنة، وافتح [له/لها] بابًا إلى الجنة.", s:"دعاء"},
      {t:"اللهم آنس [وحشته/وحشتها]، وارحم [غربته/غربتها]، ونوّر [قبره/قبرها]، وجافِ الأرض عن [جنبيه/جنبيها].", s:"دعاء"},
      {t:"اللهم انقل[ه/ها] من ضيق اللحود ومراتع الدود إلى جناتك جنات الخلود.", s:"دعاء"},
      {t:"اللهم قِ[ه/ها] فتنة القبر وعذابه، واجعل [قبره/قبرها] نورًا وسرورًا [له/لها] إلى يوم يبعثون.", s:"دعاء"},
    ]},
    {id:"jannah", title:"الجنة والدرجات", items:[
      {t:"اللهم اجعل[ه/ها] من أهل الفردوس الأعلى، مع النبيين والصديقين والشهداء والصالحين، وحسن أولئك رفيقًا.", s:"دعاء"},
      {t:"اللهم ارفع [درجته/درجتها] في عليين، واجعل [منزله/منزلها] في جنات النعيم.", s:"دعاء"},
      {t:"اللهم اسقِ[ه/ها] من حوض نبيك محمد ﷺ شربةً هنيئةً لا [يظمأ/تظمأ] بعدها أبدًا.", s:"دعاء"},
      {t:"اللهم اجمعنا [به/بها] في جنات النعيم، على سرر متقابلين، من غير حساب ولا سابقة عذاب.", s:"دعاء"},
    ]},
    {id:"family", title:"لأهل المتوفى", items:[
      {t:"إنا لله وإنا إليه راجعون، اللهم أْجُرني في مصيبتي، واخلُف لي خيرًا منها.", s:"رواه مسلم"},
      {t:"إن لله ما أخذ، وله ما أعطى، وكل شيء عنده بأجلٍ مسمى، فلتصبر ولتحتسب.", s:"متفق عليه"},
      {t:"اللهم أفرغ علينا صبرًا، واربط على قلوبنا، واجعل حزننا [عليه/عليها] أجرًا لنا ورحمةً [له/لها].", s:"دعاء"},
    ]},
  ];
  // تجهيز النصوص
  let total = 0;
  CATS.forEach(c => c.items.forEach((d,i) => { d.id = c.id + "-" + i; d.text = c.q ? d.t : g(d.t).replace("{NAME}", C.fullNameForDua); d.q = !!c.q; total++; }));
  $("doorDuas").textContent = g(`${ar(total)} دعاءً من القرآن والسنة، [ادعُ له/ادعُ لها] ولو بواحد`);

  const prayed = new Set(store.get("prayedV2",[]));
  let activeCat = "all";
  const strip = s => s.replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");

  const catsEl = $("cats");
  [{id:"all",title:"الكل"}].concat(CATS).forEach(c=>{
    const b=document.createElement("button");b.type="button";b.className="chip"+(c.id==="all"?" on":"");
    b.textContent=c.title;b.dataset.c=c.id;
    b.onclick=()=>{activeCat=c.id;catsEl.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b));renderDuas();};
    catsEl.appendChild(b);
  });
  $("duaSearch").addEventListener("input",renderDuas);

  function updateProgress(){
    $("prayedTxt").textContent = `دعوتَ بـ ${ar(prayed.size)} من ${ar(total)}`;
    $("prayedBar").style.width = (prayed.size/total*100)+"%";
  }
  function renderDuas(){
    const q = strip($("duaSearch").value.trim());
    const box = $("duaList"); box.innerHTML = "";
    let shown = 0;
    CATS.forEach(c=>{
      if(activeCat!=="all" && activeCat!==c.id) return;
      const items = c.items.filter(d => !q || strip(d.text).includes(q));
      if(!items.length) return;
      const h=document.createElement("h3");h.className="cat-title";h.innerHTML=`<span></span>`;
      h.prepend(c.title);h.querySelector("span").textContent=ar(items.length)+" أدعية";
      box.appendChild(h);
      const list=document.createElement("div");list.className="duas";
      items.forEach(d=>{
        shown++;
        const el=document.createElement("article");el.className="dua"+(d.q?" q":"");
        const done=prayed.has(d.id);
        el.innerHTML=`<p></p><div class="meta"><span class="src"></span><div class="actions">
          <button class="chip amen ${done?'done':''}" type="button">${done?'دعوتُ ✓':'آمين'}</button>
          <button class="chip copy" type="button">نسخ</button></div></div>`;
        el.querySelector("p").textContent = d.q ? "﴿ "+d.text+" ﴾" : d.text;
        el.querySelector(".src").textContent=d.s;
        el.querySelector(".amen").onclick=e=>{prayed.add(d.id);store.set("prayedV2",[...prayed]);e.target.classList.add("done");e.target.textContent="دعوتُ ✓";updateProgress();};
        el.querySelector(".copy").onclick=()=>{
          const p=el.querySelector("p");
          const sel=()=>{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);toast("النص محدد، انسخه")};
          if(navigator.clipboard) navigator.clipboard.writeText(p.textContent).then(()=>toast("تم نسخ الدعاء")).catch(sel); else sel();
        };
        list.appendChild(el);
      });
      box.appendChild(list);
    });
    if(!shown) box.innerHTML='<p class="empty">لا يوجد دعاء بهذه الكلمات</p>';
    updateProgress();
  }
  renderDuas();

  /* =====================================================
     المصحف
     ===================================================== */
  let quranReady = null;
  function loadQuran(){
    if(window.QURAN) return Promise.resolve();
    if(quranReady) return quranReady;
    quranReady = new Promise((res,rej)=>{
      const s=document.createElement("script");s.src="js/quran-data.js";s.onload=res;
      s.onerror=()=>{quranReady=null;rej()};document.head.appendChild(s);
    });
    return quranReady;
  }
  let sFilter="all";
  function renderGrid(){
    const q=strip($("sSearch").value.trim());
    const grid=$("surahGrid");grid.innerHTML="";
    SURAHS.forEach(([nm,t,v],i)=>{
      const n=i+1;
      if(sFilter!=="all"&&t!==sFilter) return;
      if(q && !strip(nm).includes(q) && String(n)!==q.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))) return;
      const a=document.createElement("a");a.className="s-card"+"";a.href="#mushaf-"+n;
      a.innerHTML=`<span class="num">${ar(n)}</span><span class="info"><span class="nm"></span><small>${t==="م"?"مكية":"مدنية"} · ${ar(v)} آية</small></span>`;
      a.querySelector(".nm").textContent=nm;
      grid.appendChild(a);
    });
    if(!grid.children.length) grid.innerHTML='<p class="empty">لا توجد سورة بهذا الاسم</p>';
  }
  $("sSearch").addEventListener("input",renderGrid);
  document.querySelectorAll(".filters .chip").forEach(b=>b.onclick=()=>{sFilter=b.dataset.f;document.querySelectorAll(".filters .chip").forEach(x=>x.classList.toggle("on",x===b));renderGrid();});
  SURAHS.forEach(([nm],i)=>{const o=document.createElement("option");o.value=i+1;o.textContent=ar(i+1)+" — "+nm;$("sSelect").appendChild(o);});
  $("sSelect").onchange=()=>location.hash="mushaf-"+$("sSelect").value;

  let qsize = store.get("qsize", innerWidth < 560 ? 24 : 28);
  const applySize=()=>document.documentElement.style.setProperty("--qsize",qsize+"px");
  applySize();
  $("zIn").onclick=()=>{qsize=Math.min(46,qsize+2);store.set("qsize",qsize);applySize();};
  $("zOut").onclick=()=>{qsize=Math.max(18,qsize-2);store.set("qsize",qsize);applySize();};

  let readingN = 1;
  function showContinue(){
    const last=store.get("lastSurah",0);
    $("continueBox").hidden=!last;
    if(last){$("continueName").textContent=sName(last);$("continueBtn").href="#mushaf-"+last;}
  }
  function openSurah(n){
    readingN=n;store.set("lastSurah",n);
    $("sSelect").value=n;
    const [nm,t,v]=SURAHS[n-1];
    $("prevS").hidden=n===1;$("nextS").hidden=n===114;
    if(n>1){$("prevS").href="#mushaf-"+(n-1);$("prevS").textContent="‹ "+sName(n-1);}
    if(n<114){$("nextS").href="#mushaf-"+(n+1);$("nextS").textContent=sName(n+1)+" ›";}
    const page=$("mushafPage");
    page.innerHTML='<div class="loading">جارٍ تحميل المصحف…</div>';
    loadQuran().then(()=>{
      if(readingN!==n) return;
      const s=window.QURAN[n-1];
      const head=`<div class="s-head"><span>${t==="م"?"مكية":"مدنية"}</span><h2></h2><span>آياتها ${ar(v)}</span></div>`;
      const bsm=(n!==1&&n!==9)?'<div class="bsm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':"";
      page.innerHTML=head+bsm+'<p class="q-text"></p>';
      page.querySelector("h2").textContent="سورة "+nm;
      const frag=document.createDocumentFragment();
      s.v.forEach((txt,i)=>{
        frag.appendChild(document.createTextNode(txt+" "));
        const m=document.createElement("span");m.className="vn";m.textContent="﴿"+ar(i+1)+"﴾";
        frag.appendChild(m);frag.appendChild(document.createTextNode(" "));
      });
      page.querySelector(".q-text").appendChild(frag);
    }).catch(()=>{page.innerHTML='<div class="loading" style="color:var(--page-ink)">تعذّر تحميل ملف المصحف. أعد تحميل الصفحة.</div>';});
  }

  /* =====================================================
     التنقل بين الصفحات
     ===================================================== */
  const views=["home","duas","mushaf"];
  function route(){
    const h=location.hash.slice(1)||"home";
    const m=h.match(/^mushaf-(\d{1,3})$/);
    const v=m?"mushaf":(views.includes(h)?h:"home");
    views.forEach(x=>$("v-"+x).hidden=x!==v);
    document.querySelectorAll(".tabs a").forEach(a=>{ if(a.dataset.v===v) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
    if(v==="mushaf"){
      const n=m?Math.min(114,Math.max(1,+m[1])):0;
      $("mIndex").hidden=!!n;$("mReader").hidden=!n;
      if(n) openSurah(n); else {showContinue();renderGrid();loadQuran().catch(()=>{});}
    }
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",route);

  /* =====================================================
     مشغل القرآن
     ===================================================== */
  const audio=$("audio"), player=$("player");
  let queue=C.surahs.slice(), idx=0, srcTry=0, failures=0;
  // ثلاثة مصادر للتلاوة: لو واحد وقع يجرب اللي بعده
  const SOURCES=[
    n=>C.reciter.server+pad(n)+".mp3",
    n=>`https://cdn.islamic.network/quran/audio-surah/128/${C.reciter.alt}/${n}.mp3`,
    n=>`https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${pad(n)}.mp3`,
  ];
  const curSurah=()=>queue[idx];
  $("reciterName").textContent="بصوت "+C.reciter.name;
  const pad=n=>String(n).padStart(3,"0");
  function load(i){
    idx=(i+queue.length)%queue.length;srcTry=0;
    audio.src=SOURCES[0](queue[idx]);
    $("surahName").textContent=sName(queue[idx]);
    $("progress").style.width="0";
  }
  audio.addEventListener("error",()=>{
    if(!audio.getAttribute("src")) return;
    if(srcTry<SOURCES.length-1){srcTry++;audio.src=SOURCES[srcTry](queue[idx]);audio.play().catch(()=>{});}
    else if(++failures<4){load(idx+1);audio.play().catch(()=>{});}
    else {$("surahName").textContent="تعذّر تحميل التلاوة، تأكد من الاتصال";setPlaying(false);}
  });
  audio.addEventListener("playing",()=>{failures=0;$("surahName").textContent=sName(queue[idx]);});
  audio.addEventListener("waiting",()=>{$("surahName").textContent="جارٍ تحميل التلاوة…";});
  audio.addEventListener("ended",()=>{load(idx+1);audio.play().catch(()=>{});});
  audio.addEventListener("timeupdate",()=>{if(audio.duration)$("progress").style.width=(audio.currentTime/audio.duration*100)+"%";});
  audio.addEventListener("play",()=>setPlaying(true));
  audio.addEventListener("pause",()=>setPlaying(false));
  function setPlaying(on){
    player.classList.toggle("paused",!on);
    $("icoPlay").hidden=on;$("icoPause").hidden=!on;
    $("playBtn").setAttribute("aria-label",on?"إيقاف مؤقت":"تشغيل");
  }
  $("playBtn").onclick=()=>audio.paused?audio.play().catch(()=>{}):audio.pause();
  load(0);
  route();

  /* ---------- الدخول + محاولة التشغيل التلقائي ---------- */
  const gate=$("gate");
  $("enterBtn").onclick=()=>{gate.classList.add("hide");audio.play().catch(()=>{});};
  audio.play().then(()=>gate.classList.add("hide")).catch(()=>{});
})();
