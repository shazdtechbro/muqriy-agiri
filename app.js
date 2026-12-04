(()=>{'use strict';
const raw=`Al-Fātiḥah|الفاتحة
Al-Baqarah|البقرة
Āl ʿImrān|آل عمران
An-Nisāʾ|النساء
Al-Māʾidah|المائدة
Al-Anʿām|الأنعام
Al-Aʿrāf|الأعراف
Al-Anfāl|الأنفال
At-Tawbah|التوبة
Yūnus|يونس
Hūd|هود
Yūsuf|يوسف
Ar-Raʿd|الرعد
Ibrāhīm|إبراهيم
Al-Ḥijr|الحجر
An-Naḥl|النحل
Al-Isrāʾ|الإسراء
Al-Kahf|الكهف
Maryam|مريم
Ṭā-Hā|طه
Al-Anbiyāʾ|الأنبياء
Al-Ḥajj|الحج
Al-Muʾminūn|المؤمنون
An-Nūr|النور
Al-Furqān|الفرقان
Ash-Shuʿarāʾ|الشعراء
An-Naml|النمل
Al-Qaṣaṣ|القصص
Al-ʿAnkabūt|العنكبوت
Ar-Rūm|الروم
Luqmān|لقمان
As-Sajdah|السجدة
Al-Aḥzāb|الأحزاب
Sabaʾ|سبأ
Fāṭir|فاطر
Yā-Sīn|يس
Aṣ-Ṣāffāt|الصافات
Ṣād|ص
Az-Zumar|الزمر
Ghāfir|غافر
Fuṣṣilat|فصلت
Ash-Shūrā|الشورى
Az-Zukhruf|الزخرف
Ad-Dukhān|الدخان
Al-Jāthiyah|الجاثية
Al-Aḥqāf|الأحقاف
Muḥammad|محمد
Al-Fatḥ|الفتح
Al-Ḥujurāt|الحجرات
Qāf|ق
Adh-Dhāriyāt|الذاريات
Aṭ-Ṭūr|الطور
An-Najm|النجم
Al-Qamar|القمر
Ar-Raḥmān|الرحمن
Al-Wāqiʿah|الواقعة
Al-Ḥadīd|الحديد
Al-Mujādilah|المجادلة
Al-Ḥashr|الحشر
Al-Mumtaḥanah|الممتحنة
Aṣ-Ṣaff|الصف
Al-Jumuʿah|الجمعة
Al-Munāfiqūn|المنافقون
At-Taghābun|التغابن
Aṭ-Ṭalāq|الطلاق
At-Taḥrīm|التحريم
Al-Mulk|الملك
Al-Qalam|القلم
Al-Ḥāqqah|الحاقة
Al-Maʿārij|المعارج
Nūḥ|نوح
Al-Jinn|الجن
Al-Muzzammil|المزمل
Al-Muddaththir|المدثر
Al-Qiyāmah|القيامة
Al-Insān|الإنسان
Al-Mursalāt|المرسلات
An-Nabaʾ|النبأ
An-Nāziʿāt|النازعات
ʿAbasa|عبس
At-Takwīr|التكوير
Al-Infiṭār|الانفطار
Al-Muṭaffifīn|المطففين
Al-Inshiqāq|الانشقاق
Al-Burūj|البروج
Aṭ-Ṭāriq|الطارق
Al-Aʿlā|الأعلى
Al-Ghāshiyah|الغاشية
Al-Fajr|الفجر
Al-Balad|البلد
Ash-Shams|الشمس
Al-Layl|الليل
Aḍ-Ḍuḥā|الضحى
Ash-Sharḥ|الشرح
At-Tīn|التين
Al-ʿAlaq|العلق
Al-Qadr|القدر
Al-Bayyinah|البينة
Az-Zalzalah|الزلزلة
Al-ʿĀdiyāt|العاديات
Al-Qāriʿah|القارعة
At-Takāthur|التكاثر
Al-ʿAṣr|العصر
Al-Humazah|الهمزة
Al-Fīl|الفيل
Quraysh|قريش
Al-Māʿūn|الماعون
Al-Kawthar|الكوثر
Al-Kāfirūn|الكافرون
An-Naṣr|النصر
Al-Masad|المسد
Al-Ikhlāṣ|الإخلاص
Al-Falaq|الفلق
An-Nās|الناس`;
const fold=s=>s.normalize('NFKD').replace(/[\p{M}ʾʿ’'\s-]/gu,'').toLowerCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const aliases={1:'fatiha fatihah alfatihah',3:'al imran ali imran',17:'bani israel',36:'yasin yaseen',55:'rahman rehman ar rahman',67:'mulk',94:'inshirah',111:'lahab al-lahab tabbat'};
const q=s=>document.getElementById(s), tracks=q('tracks'), all=q('all'), search=q('search'), player=q('player');
const list=raw.split('\n').map((line,i)=>{
 const n=i+1,[en,ar]=line.split('|'),num=String(n).padStart(3,'0');return{n,num,en,ar,
 key:[en,ar,...(aliases[n]||'').split(' ')].map(fold)};
});
let selected=null,expanded=false;const matches=()=>{const key=fold(search.value);return key?list.filter(v=>/^\d+$/.test(key)?v.n===Number(key):v.key.some(w=>w.includes(key))):list};
function select(v,button){
 selected=v.n;
 tracks.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 q('player-title').textContent=v.num+' / '+v.en;
 player.hidden=false;
}
function render(){
 const filtering=Boolean(fold(search.value)),filtered=matches(),show=expanded||filtering?filtered:filtered.slice(0,6);
 tracks.replaceChildren();
 all.hidden=filtering;
 all.firstChild.textContent=expanded?'Show fewer sūrahs ':'Show all 114 sūrahs ';
 all.querySelector('svg').style.transform=expanded?'rotate(180deg)':'';
 all.setAttribute('aria-expanded',String(expanded));
 all.setAttribute('aria-controls','tracks');
 q('count').textContent=filtering?filtered.length+' of 114':show.length+' of 114';
 q('noresults').hidden=filtered.length!==0;
 for(const v of show){
   const item=document.createElement('li');const button=document.createElement('button');
   button.className='track';button.type='button';button.dataset.surah=String(v.n);button.setAttribute('aria-pressed',String(selected===v.n));
   for(const [c,t] of [['n',v.num],['en',v.en],['ar',v.ar],['chev','↗']]){
     const span=document.createElement('span');span.className=c;span.textContent=t;
     if(c==='ar'){span.lang='ar';span.dir='rtl';}
     if(c==='chev'){span.setAttribute('aria-hidden','true');span.innerHTML='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M4 12 12 4M5 4h7v7"/></svg>';}
     button.append(span);
   }
   button.addEventListener('click',()=>select(v,button));item.append(button);tracks.append(item);
 }
}
search.addEventListener('input',render);
all.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded){search.scrollIntoView({block:'center'});all.focus({preventScroll:true});}});
q('closeplayer').addEventListener('click',()=>{player.hidden=true;const button=tracks.querySelector('[data-surah="'+selected+'"]');selected=null;if(button){button.setAttribute('aria-pressed','false');button.focus({preventScroll:true});}else{search.focus({preventScroll:true});}});
q('copy').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash='';try{
 await navigator.clipboard.writeText(url.href);
 q('shared').textContent='Archive link copied.';
 }catch{q('shared').textContent='Copy the link from your browser’s address bar.';}
});
render();
})();
