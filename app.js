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

const q=s=>document.getElementById(s), tracks=q('tracks'), search=q('search'), all=q('all');
const domain='https://audiomack.com/agirishakir';
const audioSlugs={
  1:'suratu-l-fatihi',18:'19084592',24:'suuratu-noor',25:'suratul-furqoon',36:'suratu-yasin',
  58:'surat-al-mujadilah',59:'suratu-l-hashr',60:'suratu-l-mumtahina',61:'suratu-as-saf',
  62:'suratu-l-jumah',63:'suratu-l-munafiqoon',64:'suratu-tagabun',65:'surah-at-tolaq',
  66:'suratu-ttahrim',67:'12670194'
};
const publicAudio=Object.fromEntries(Object.entries(audioSlugs).map(([n,slug])=>[n,domain+'/song/'+slug]));
const list=raw.split('\n').map((line,i)=>{
 const n=i+1,[en,ar]=line.split('|'),num=String(n).padStart(3,'0');
 return {n,num,en,ar,key:[en,ar,...(aliases[n]||'').split(' ')].map(fold)};
});
function icon(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use=document.createElementNS('http://www.w3.org/2000/svg','use');
  svg.setAttribute('class','icon');svg.setAttribute('aria-hidden','true');
  use.setAttribute('href','#icon-'+name);svg.append(use);return svg;
}
function element(tag,className,text){
 const el=document.createElement(tag);
 if(className)el.className=className;
 if(text)el.textContent=text;
 return el;
}
const slides=[...document.querySelectorAll('.hero-slide')];
const slideNames=['Ma’adubatul Qur’an','The sūrah index','About the recording'];
let slideIndex=0;
function showSlide(i){
 slideIndex=(i+slides.length)%slides.length;
 slides.forEach((slide,n)=>slide.hidden=n!==slideIndex);
 q('slide-status').textContent=slideNames[slideIndex]+' · '+(slideIndex+1)+' of '+slides.length;
}
// Keep the slideshow quiet while its controls or links are being used.
const hero=document.querySelector('.hero');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let autoTimer,userNavigated=false,inView=true,touchStart;
function scheduleSlide(){
 window.clearTimeout(autoTimer);
 const running=slides.length>1&&!motion.matches&&!userNavigated&&inView&&!document.hidden;
 q('slide-status').setAttribute('aria-live',running?'off':'polite');
 if(running)autoTimer=window.setTimeout(()=>{
  showSlide(slideIndex+1);
  scheduleSlide();
 },7000);
}
function moveSlide(step){
 userNavigated=true;
 scheduleSlide();
 showSlide(slideIndex+step);
}
hero.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault();
  moveSlide(event.key==='ArrowLeft'?-1:1);
 }
});
hero.addEventListener('touchstart',event=>{
 const t=event.touches[0];
 touchStart=event.touches.length===1?[t.clientX,t.clientY]:null;
},{passive:true});
hero.addEventListener('touchend',event=>{
 if(!touchStart)return;
 const t=event.changedTouches[0];
 const dx=t.clientX-touchStart[0],dy=t.clientY-touchStart[1];
 touchStart=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)moveSlide(dx<0?1:-1);
},{passive:true});
hero.addEventListener('touchcancel',()=>{touchStart=null;},{passive:true});
hero.addEventListener('focusin',()=>{userNavigated=true;scheduleSlide();});
document.addEventListener('visibilitychange',scheduleSlide);
motion.addEventListener?.('change',scheduleSlide);
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting&&entry.intersectionRatio>=.25;
  scheduleSlide();
 },{threshold:.25});
 observer.observe(hero);
}
document.querySelector('.hero-controls').hidden=false;
scheduleSlide();

const featured=q('featured-tracks');
const featuredNumbers=new Set([...featured.querySelectorAll('[data-audio]')].map(el=>Number(el.dataset.audio)));
const additional=[];
for(const v of list.filter(v=>publicAudio[v.n]&&!featuredNumbers.has(v.n))){
 const row=document.createElement('li');
 const play=element('button','recording-play icon-button');
 play.type='button';play.dataset.audio=v.n;play.setAttribute('aria-label','Open '+v.en+' audio player');
 play.setAttribute('aria-expanded','false');play.setAttribute('aria-controls','public-player');play.append(icon('play'));
 const name=element('div','recording-name');name.append(element('h3','',v.en),element('p','','Sūrah '+v.n));
 const arabic=element('span','recording-arabic arabic',v.ar);arabic.lang='ar';arabic.dir='rtl';
 const link=element('a','recording-external text-link');link.href=publicAudio[v.n];link.setAttribute('aria-label','Open '+v.en+' on Audiomack');link.append(icon('out'));
 row.append(play,name,arabic,link);row.hidden=true;featured.append(row);additional.push(row);
}
const allRecordings=q('all-recordings');
let moreRecordings=false;
function updateRecordings(){
 additional.forEach(li=>li.hidden=!moreRecordings);
 allRecordings.setAttribute('aria-expanded',String(moreRecordings));
 allRecordings.firstChild.textContent=moreRecordings?'Show fewer recitations ':'Show all '+Object.keys(publicAudio).length+' recitations ';
 allRecordings.querySelector('use').setAttribute('href',moreRecordings?'#icon-up':'#icon-down');
 allRecordings.hidden=additional.length===0;
}
allRecordings.addEventListener('click',()=>{
 moreRecordings=!moreRecordings;
 if(!moreRecordings&&activeEmbedButton&&additional.some(li=>li.contains(activeEmbedButton))){
  closeEmbed(false);
  allRecordings.focus();
 }
 updateRecordings();
});

let expanded=false;
const matches=()=>{const key=fold(search.value);return key?list.filter(v=>/^\d+$/.test(key)?v.n===Number(key):v.key.some(w=>w.includes(key))):list};
function render(){
 const filtering=Boolean(fold(search.value)), filtered=matches(), shown=expanded||filtering?filtered:filtered.slice(0,8);
 tracks.replaceChildren();
 all.hidden=filtering; q('clear-search').hidden=search.value.length===0;
 all.firstChild.textContent=expanded?'Show fewer sūrahs ':'Show all 114 sūrahs ';
 all.querySelector('use').setAttribute('href',expanded?'#icon-up':'#icon-down');
 all.setAttribute('aria-expanded',String(expanded));
 q('count').textContent=shown.length+' of 114';q('noresults').hidden=filtered.length!==0;
 for(const v of shown){
  const item=document.createElement('li');item.className='track';
  const arabic=element('span','ar arabic',v.ar);arabic.lang='ar';arabic.dir='rtl';
  item.append(element('span','n',v.num),element('span','en',v.en),arabic);
  if(publicAudio[v.n]){
   const link=element('a','track-link');link.href=publicAudio[v.n];
   link.setAttribute('aria-label','Listen to '+v.en+' on Audiomack');link.append(icon('out'));item.append(link);
  }
  tracks.append(item);
 }
}
search.addEventListener('input',render);
q('clear-search').addEventListener('click',()=>{search.value='';render();search.focus();});
all.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded){search.scrollIntoView({block:'center'});all.focus({preventScroll:true});}});
const playerPanel=q('public-player'), embedHost=q('public-embed'), embedTitle=q('public-player-title');
const embedButtons=[...document.querySelectorAll('[data-audio]')];
let activeEmbedButton=null,embedTimer;
const embedState=q('embed-state'),retryEmbed=q('retry-embed');
function closeEmbed(restoreFocus=true){
 if(playerPanel.hidden)return;
 clearTimeout(embedTimer);embedHost.replaceChildren();embedHost.setAttribute('aria-busy','false');playerPanel.hidden=true;
 if(activeEmbedButton){activeEmbedButton.setAttribute('aria-expanded','false');if(restoreFocus)activeEmbedButton.focus({preventScroll:true});}
 activeEmbedButton=null;
}
function openEmbed(button,retry=false){
 if(button===activeEmbedButton&&!retry){closeEmbed();return;}
 clearTimeout(embedTimer);
 const n=Number(button.dataset.audio),name=list[n-1]?.en,trackUrl=publicAudio[n];
 if(!name||!trackUrl)return;
 const embedUrl=new URL(trackUrl);
 embedUrl.pathname='/embed'+embedUrl.pathname;
 const frame=document.createElement('iframe');
 frame.title=name+' · Audiomack player';
 frame.src=embedUrl.href;
 frame.allow='encrypted-media';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 embedTitle.textContent=name+' on Audiomack';
 q('public-fallback').href=trackUrl;
 embedButtons.forEach(b=>b.setAttribute('aria-expanded',String(b===button)));
 activeEmbedButton=button;
 embedState.textContent='Loading the Audiomack player…';
 embedHost.setAttribute('aria-busy','true');
 retryEmbed.hidden=true;
 const delayed=()=>{
   if(!embedHost.contains(frame))return;
   embedHost.setAttribute('aria-busy','false');
   embedState.textContent='The player did not respond. Try again or open the recording directly on Audiomack.';
   retryEmbed.hidden=false;
 };
 frame.addEventListener('load',()=>{
   if(!embedHost.contains(frame))return;
   clearTimeout(embedTimer);
   embedHost.setAttribute('aria-busy','false');
   embedState.textContent='';
   retryEmbed.hidden=true;
 },{once:true});
 frame.addEventListener('error',()=>{clearTimeout(embedTimer);delayed();},{once:true});
 embedHost.replaceChildren(frame);
 embedTimer=setTimeout(delayed,9000);
 playerPanel.hidden=false;
 embedTitle.focus({preventScroll:true});
 playerPanel.scrollIntoView({block:'nearest'});
}
embedButtons.forEach(button=>button.addEventListener('click',()=>openEmbed(button)));
q('public-player-close').addEventListener('click',()=>closeEmbed());
retryEmbed.addEventListener('click',()=>{if(activeEmbedButton)openEmbed(activeEmbedButton,true);});
playerPanel.addEventListener('keydown',event=>{if(event.key==='Escape')closeEmbed();});
updateRecordings();
render();
})();
