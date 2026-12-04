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
const publicAudio={
  24:'https://audiomack.com/agirishakir/song/suuratu-noor',
  67:'https://audiomack.com/agirishakir/song/12670194',
};
const list=raw.split('\n').map((line,i)=>{
 const n=i+1,[en,ar]=line.split('|'),num=String(n).padStart(3,'0');return{n,num,en,ar,
 key:[en,ar,...(aliases[n]||'').split(' ')].map(fold)};
});
let selected=null,expanded=false;const matches=()=>{const key=fold(search.value);return key?list.filter(v=>/^\d+$/.test(key)?v.n===Number(key):v.key.some(w=>w.includes(key))):list};
function select(v,button){
 selected=v.n;
 tracks.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 q('player-title').textContent=v.num+' / '+v.en;
 const available = publicAudio[v.n], publicLink=q('public-version');
 publicLink.hidden=!available;
 if(available) publicLink.href=available;
 player.hidden=false;
 q('player-status').textContent=available
  ? 'Audio from the complete recording is not yet available here. A public recitation is available separately.'
  : 'Audio from the complete recording is not yet available here.';
}
function render(){
 const filtering=Boolean(fold(search.value)),filtered=matches(),show=expanded||filtering?filtered:filtered.slice(0,6);
 tracks.replaceChildren();
 all.hidden=filtering;
 q('clear-search').hidden=search.value.length===0;
 all.firstChild.textContent=expanded?'Show fewer sūrahs ':'Show all 114 sūrahs ';
 all.querySelector('use').setAttribute('href',expanded?'#icon-up':'#icon-down');
 all.setAttribute('aria-expanded',String(expanded));
 all.setAttribute('aria-controls','tracks');
 q('count').textContent=filtering?filtered.length+' of 114':show.length+' of 114';
 q('noresults').hidden=filtered.length!==0;
 for(const v of show){
   const item=document.createElement('li');const button=document.createElement('button');
   button.className='track';button.type='button';button.dataset.surah=String(v.n);button.setAttribute('aria-pressed',String(selected===v.n));
   for(const [c,t] of [['n',v.num],['en',v.en],['ar',v.ar],['chev','']]){
     const span=document.createElement('span');span.className=c;span.textContent=t;
     if(c==='ar'){span.lang='ar';span.dir='rtl';}
     if(c==='chev'){span.setAttribute('aria-hidden','true');span.innerHTML='<svg class="icon" aria-hidden="true"><use href="#icon-down"/></svg>';}
     button.append(span);
   }
   button.addEventListener('click',()=>select(v,button));item.append(button);tracks.append(item);
 }
}
search.addEventListener('input',render);
q('clear-search').addEventListener('click',()=>{search.value='';render();search.focus();});
all.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded){search.scrollIntoView({block:'center'});all.focus({preventScroll:true});}});
function closePlayer() {
 player.hidden=true;
 const button=tracks.querySelector('[data-surah="'+selected+'"]');
 selected=null;
 if(button){button.setAttribute('aria-pressed','false');button.focus({preventScroll:true});}
 else{search.focus({preventScroll:true});}
}
q('closeplayer').addEventListener('click',closePlayer);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!player.hidden&&(player.contains(document.activeElement)||tracks.contains(document.activeElement)))closePlayer();
});
const playerPanel=q('public-player'), embedHost=q('public-embed'), embedTitle=q('public-player-title');
const embedButtons=[...document.querySelectorAll('[data-audio]')];
let activeEmbedButton=null,embedTimer;
const embedState=q('embed-state'),retryEmbed=q('retry-embed');
function closeEmbed(){
 if(playerPanel.hidden)return;
 clearTimeout(embedTimer);embedHost.replaceChildren();embedHost.setAttribute('aria-busy','false');playerPanel.hidden=true;
 if(activeEmbedButton){activeEmbedButton.setAttribute('aria-expanded','false');activeEmbedButton.focus({preventScroll:true});}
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
   embedState.textContent='Use the player below, or open the recording directly on Audiomack.';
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
q('public-player-close').addEventListener('click',closeEmbed);
retryEmbed.addEventListener('click',()=>{if(activeEmbedButton)openEmbed(activeEmbedButton,true);});
playerPanel.addEventListener('keydown',event=>{if(event.key==='Escape')closeEmbed();});
const shared=q('shared'), manualLink=q('copy-fallback'),manualWrap=q('copy-fallback-wrap');
function shareableUrl() {
 if(!['http:','https:'].includes(location.protocol)){shared.textContent='Open the hosted website to share this page.';return null;}
 const url=new URL(location.href);
 url.hash='';url.search='';
 return url.href;
}
async function copyShare(url) {
 try{
  await navigator.clipboard.writeText(url);
  manualWrap.hidden=true;
  shared.textContent='Page link copied.';
 }catch{
  manualLink.value=url;
  manualWrap.hidden=false;
  manualLink.focus();manualLink.select();
  shared.textContent='Could not copy automatically. Copy the page link above.';
 }
}
q('copy').addEventListener('click',()=>{const url=shareableUrl();if(url)copyShare(url);});
q('share').addEventListener('click',async()=>{
 const url=shareableUrl();
 if(!url)return;
 if(navigator.share){
  const button=q('share');
  button.disabled=true;
  try{await navigator.share({title:document.title,url});shared.textContent='Share action completed.';return;}
  catch(error){if(error.name==='AbortError')return;}
  finally{button.disabled=false;}
 }
 await copyShare(url);
});
render();
})();
