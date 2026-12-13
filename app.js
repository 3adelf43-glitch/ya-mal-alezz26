{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^(https:\/\/drive\.google\.com\/|blob:|banner\.jpg$)/.test(u||'')?u:'';
const KINDS=['رسالة شكر','رسم','قصيدة وخاطرة','صورة','بطاقة تهنئة','أخرى'];
const GRADES=['الأول المتوسط','الثاني المتوسط','الثالث المتوسط','الأول الثانوي','الثاني الثانوي','الثالث الثانوي'];
const PH0=["على حدودنا رجالٌ لا ينامون، لننام نحن آمنين.","يا مال العز.. أنتم العز وأنتم الفخر.","دعواتنا تسبقكم إلى كل ثغر تقفون عليه، حفظكم الله.","شكرًا لمن جعل أمن الوطن أغلى من راحته.","سلامٌ على قلوبٍ تركت دفء البيوت لتحرس وطنًا بأكمله.","أنتم السدّ المنيع بعد الله، وأنتم الوعد الصادق."].map((t,i)=>({id:'d'+i,text:t,by:'منصة يا مال العز'}));
const CBT='تقديرًا لجهودها المتميزة وإسهامها في منصة «يا مال العز» تكريمًا لجنودنا البواسل، سائلين الله لها دوام التوفيق والسداد.';
const CB='على مشاركتها المتميزة في منصة «يا مال العز» تكريمًا لجنودنا البواسل، سائلين الله لها دوام التميز والتوفيق.';
const LIVE=/^https:\/\/script\.google\.com\//.test(API);
let posts=[],phrases=[],tmpPh=[],tmpPosts=[],loaded=false,failed=false,filter='الكل',q='',files=[],pi=0,busy=false;
let cert={to:'s',name:'',grade:GRADES[0],subj:'',body:CB};
const ic={shield:'<path d="M21 4 6 9v9c0 9 6.4 16.6 15 19 8.6-2.4 15-10 15-19V9z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="m14 21 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',moon:'<path d="M28 6a15 15 0 1 0 8 25A13 13 0 0 1 28 6z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="31" cy="15" r="1.8" fill="currentColor"/>',home:'<path d="M6 20 21 7l15 13M10 17v18h22V17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M21 31s-6-3.6-6-7.4a3.3 3.3 0 0 1 6-1.8 3.3 3.3 0 0 1 6 1.8c0 3.8-6 7.4-6 7.4z" fill="currentColor"/>',star:'<path d="m21 5 4.8 10 11 1.4-8 7.6 2 10.9L21 29.6 11.2 35l2-10.9-8-7.6 11-1.4z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>'};
const SAC=[['shield','حماية الحدود','يقفون على الثغور ليلًا ونهارًا، يحرسون حدود الوطن لنعيش في أمن وطمأنينة.'],['moon','سهر الليالي','حين ننام في بيوتنا آمنين، هناك عيون ساهرة لا يغمض لها جفن من أجلنا.'],['home','البعد عن الأهل','تركوا دفء البيوت وأحضان الأمهات والأبناء، وجعلوا الوطن كله بيتهم.'],['star','الشهداء الأبرار','قدّموا أرواحهم فداءً للدين ثم المليك والوطن، فبقيت ذكراهم نورًا وفخرًا لا يُنسى.']];
function render(){
$('#app').innerHTML=`<header class="top"><img src="${SITE.banner}" alt="صورة رأس المنصة: يا مال العز، تحية لجنودنا البواسل"></header>
<div class="id"><div class="w"><div><h1>${esc(SITE.school)}</h1><div style="opacity:.9;margin-top:6px">منصة «يا مال العز» تكريمًا لجنودنا البواسل</div><div class="ppl"><span><b>المعلمة</b>${esc(SITE.teacher)}</span><span><b>مديرة المدرسة</b>${esc(SITE.principal)}</span></div></div>
<div class="stats"><div><strong id="n1">0</strong><small>مشاركة</small></div><div><strong id="n2">0</strong><small>طالبة مشاركة</small></div><div><strong id="n3">0</strong><small>عبارة وفاء</small></div></div></div></div>
<nav><div class="w"><a href="#sac">تضحياتهم</a><a href="#phr">عبارات لهم</a><a href="#posts">مشاركات الطالبات</a><a href="#add">أضيفي مشاركتك</a><a href="#cert">شهادة شكر</a></div></nav>
${LIVE?'':'<div class="ro">لم يُربط مخزن المشاركات بعد: الصقي رابط تطبيق الويب في أعلى ملف index.html (انظري دليل التشغيل).</div>'}
<section id="sac"><div class="w"><h2>تضحيات جنودنا البواسل</h2><p class="lead">على الجبهات رجالٌ صدقوا ما عاهدوا الله عليه؛ قدّموا راحتهم وأوقاتهم وأرواحهم ليبقى هذا الوطن شامخًا آمنًا. هذه المنصة تحية وفاء منّا لهم.</p>
<div class="sac">${SAC.map(s=>`<div><svg viewBox="0 0 42 42" aria-hidden="true">${ic[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}</div></div></section>
<section id="phr"><div class="w"><h2>عبارات لجنودنا</h2><p class="lead">كلمات شكر ودعاء نرسلها إلى من يقف على الحدود حاميًا لهذه البلاد.</p>
<div class="big"><q id="bq"></q><small id="bb"></small></div>
<div class="pg" id="pg"></div>
<form class="addp" id="pf"><div><label for="pt">أضيفي عبارة</label><input id="pt" maxlength="200" placeholder="اكتبي عبارة وفاء لجنودنا" required></div><div><label for="pn">الاسم</label><input id="pn" maxlength="60" placeholder="اسم الطالبة"></div><input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="p">إرسال العبارة</button></form>
<p class="chint" style="margin-top:8px">تظهر عبارتك للجميع بعد اعتمادها من المعلمة.</p></div></section>
<section id="posts"><div class="w"><h2>مشاركات الطالبات</h2><p class="lead">رسائل ورسومات وقصائد طالباتنا المبدعات. اضغطي على أي مشاركة لعرضها كاملة.</p>
<div class="tb"><input id="q" type="search" placeholder="ابحثي باسم الطالبة أو العنوان" aria-label="بحث">${['الكل',...KINDS].map(k=>`<button class="chip" data-a="f" data-k="${esc(k)}" aria-pressed="${k===filter}">${esc(k)}</button>`).join('')}</div>
<div id="gal"></div></div></section>
<section id="add"><div class="w"><h2>أضيفي مشاركتك</h2><p class="lead">أرفقي صورة الرسمة أو البطاقة أو ملف PDF، أو اكتبي رسالتك مباشرة.</p>
<div class="nopost"><b>بعد الإرسال:</b> تظهر مشاركتك لكِ فورًا، وتظهر للجميع بعد اعتماد المعلمة، وتُجهَّز شهادة الشكر باسمك لتحفظيها وتطبعيها.</div>
<form class="f" id="sf"><div><label for="sn">اسم الطالبة</label><input id="sn" required maxlength="60"></div>
<div><label for="sg">الصف</label><select id="sg">${GRADES.map(g=>`<option>${g}</option>`).join('')}</select></div>
<div><label for="sk">نوع المشاركة</label><select id="sk">${KINDS.map(g=>`<option>${g}</option>`).join('')}</select></div>
<div><label for="st">عنوان المشاركة</label><input id="st" maxlength="80" placeholder="مثال: رسالة إلى جندي على الحد"></div>
<div class="full"><label for="sx">نص المشاركة</label><textarea id="sx" maxlength="3000" placeholder="اكتبي الرسالة أو القصيدة هنا (اختياري إن أرفقتِ صورة)"></textarea></div>
<div class="full"><label>المرفقات (حتى 4 ملفات)</label><div class="drop" id="drop" tabindex="0" role="button">اسحبي الصور أو ملفات PDF هنا، أو اضغطي للاختيار</div><input type="file" id="fi" accept="image/*,application/pdf" multiple hidden><div class="thumbs" id="th"></div></div>
<input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="full row"><button class="p" id="sb">إرسال المشاركة</button></div></form></div></section>
<section id="cert" style="background:var(--soft)"><div class="w"><h2>شهادة شكر وتقدير</h2><p class="lead">اختاري لمن الشهادة واكتبي الاسم لتظهر فورًا، ثم احفظيها أو اطبعيها.</p>
<div class="cert"><form id="cf"><div><label>الشهادة مقدّمة إلى</label><div class="cbtn" role="group"><button type="button" class="chip" data-a="cto" data-k="s" aria-pressed="true">طالبة</button><button type="button" class="chip" data-a="cto" data-k="t" aria-pressed="false">معلمة</button></div></div>
<div><label for="cn" id="cnl">اسم الطالبة</label><input id="cn" maxlength="50" placeholder="اكتبي اسم الطالبة"></div>
<div id="cgw"><label for="cg">الصف</label><select id="cg">${GRADES.map(g=>`<option>${g}</option>`).join('')}</select></div>
<div id="csw" hidden><label for="cs">المادة أو التخصص (اختياري)</label><input id="cs" maxlength="40" placeholder="مثال: اللغة العربية"></div>
<div><label for="cb">نص الشكر</label><textarea id="cb" maxlength="260">${esc(CB)}</textarea></div>
<div class="cbtn"><button type="button" class="p" data-a="cprint">طباعة الشهادة</button><button type="button" data-a="cpng">حفظ صورة</button><button type="button" data-a="cpdf">حفظ PDF</button></div></form>
<div class="cprev"><img id="cimg" alt="معاينة شهادة الشكر"></div></div></div></section>
<footer><div class="w"><div><b>${esc(SITE.school)}</b><br>منصة «يا مال العز» — شكرًا لمن يقف على الجبهات حاميًا لهذه البلاد</div><div>المعلمة: <b>${esc(SITE.teacher)}</b><br>مديرة المدرسة: <b>${esc(SITE.principal)}</b></div></div></footer>
<div id="ov"></div>`;
ph();gal();quote();drawCert();
}
const allPh=()=>[...tmpPh,...phrases,...PH0];
function ph(){$('#n3').textContent=phrases.length+PH0.length;$('#pg').innerHTML=allPh().map(p=>`<div class="pc">${p.tmp?'<span class="tag tmp">عبارتك — بانتظار الاعتماد</span>':''}<p>${esc(p.text)}</p><small>${esc(p.by)}</small></div>`).join('')}
function quote(){const e=$('#bq');const L=allPh();if(!e||!L.length)return;const p=L[pi%L.length];e.textContent=p.text;$('#bb').textContent=p.by}
setInterval(()=>{pi++;quote()},6000);
function gal(){const g=$('#gal');if(!g)return;
$('#n1').textContent=posts.length;$('#n2').textContent=new Set(posts.map(p=>p.name.trim())).size;
document.querySelectorAll('[data-a=f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===filter));
const list=[...tmpPosts,...posts].filter(p=>(filter==='الكل'||p.kind===filter)&&(!q||(p.name+' '+p.title+' '+p.text+' '+p.grade).includes(q))).sort((a,b)=>(b.tmp?2:b.star?1:0)-(a.tmp?2:a.star?1:0)||b.ts-a.ts);
if(!loaded&&!tmpPosts.length){g.innerHTML=`<div class="empty"><strong>${!LIVE?'المعرض غير مربوط بعد':failed?'تعذّر تحميل المشاركات':'جارٍ تحميل المشاركات…'}</strong>${failed?'تحققي من الاتصال ثم حدّثي الصفحة.':''}</div>`;return}
g.innerHTML=list.length?`<div class="gal">${list.map(card).join('')}</div>`:`<div class="empty"><strong>${posts.length?'لا توجد نتائج مطابقة':'بانتظار أولى المشاركات'}</strong>${posts.length?'جرّبي كلمة بحث أو تصنيفًا آخر.':'كوني أول من يشارك من النموذج بالأسفل.'}</div>`}
function card(p){const im=p.media.find(m=>m.type.startsWith('image/'));
return `<button class="post" data-a="open" data-id="${esc(p.id)}"><div class="m">${im?`<img src="${esc(safe(im.url))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<div class="t">${esc((p.text||p.title).slice(0,90))}${p.text.length>90?'…':''}</div>`}</div><div class="b">${p.tmp?'<span class="tag tmp">مشاركتك — بانتظار الاعتماد</span>':''}<span class="tag ${p.star?'star':''}">${p.star?'مشاركة مميزة · ':''}${esc(p.kind)}</span><h3>${esc(p.title||p.kind)}</h3><small>${esc(p.name)} · ${esc(p.grade)}</small></div></button>`}
function toast(t,ms=2800){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',ms)}
function open(html){const o=$('#ov');o.innerHTML='<div class="dlg" role="dialog" aria-modal="true">'+html+'</div>';o.classList.add('on');const b=o.querySelector('button');b&&b.focus()}
function close(){$('#ov').classList.remove('on')}
function view(id){const p=[...tmpPosts,...posts].find(x=>x.id===id);if(!p)return;
open(`<div class="row"><span class="tag ${p.star?'star':''}">${p.star?'مشاركة مميزة · ':''}${esc(p.kind)}</span><button class="sp" data-a="close">إغلاق</button></div><h2 style="font-size:30px">${esc(p.title||p.kind)}</h2><small style="color:var(--mute)">${esc(p.name)} · ${esc(p.grade)} · ${new Date(p.ts).toLocaleDateString('ar-SA')}</small>
${p.media.map(m=>m.type.startsWith('image/')?`<img src="${esc(safe(m.big||m.url))}" alt="مرفق ${esc(p.name)}" referrerpolicy="no-referrer">`:`<a href="${esc(safe(m.url))}" target="_blank" rel="noopener">فتح الملف المرفق (PDF)</a>`).join('')}
${p.text?`<div class="txt">${esc(p.text)}</div>`:''}<div class="row"><button class="p" data-a="mkcert" data-id="${esc(p.id)}">شهادة شكر لهذه الطالبة</button></div>`)}
/* ---------- الاتصال بالمخزن ---------- */
const gid=s=>/^[\w-]{10,}$/.test(s||'')?s:'';
function norm(x){const media=(Array.isArray(x.media)?x.media:[]).map(m=>{const id=gid(m&&m.id),type=String(m&&m.type||'');if(!id)return null;return type.startsWith('image/')?{type,url:'https://drive.google.com/thumbnail?id='+id+'&sz=w800',big:'https://drive.google.com/thumbnail?id='+id+'&sz=w1600'}:{type,url:'https://drive.google.com/file/d/'+id+'/view'}}).filter(Boolean);
return {id:String(x.id||''),name:String(x.name||''),grade:String(x.grade||''),kind:String(x.kind||''),title:String(x.title||''),text:String(x.text||''),star:x.star===true,ts:+new Date(x.ts)||0,media}}
async function load(){if(!LIVE)return;const c=new AbortController();const t=setTimeout(()=>c.abort(),15000);
try{const r=await fetch(API+'?action=list',{signal:c.signal});const d=await r.json();if(!d.ok)throw 0;posts=(d.posts||[]).map(norm);phrases=(d.phrases||[]).map(p=>({id:String(p.id),text:String(p.text||''),by:String(p.by||'')})).filter(p=>p.text);loaded=true}catch(e){failed=true}clearTimeout(t);ph();gal()}
async function send(body){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});const d=await r.json();if(!d.ok)throw new Error(d.error||'err');return d}
/* ---------- المرفقات ---------- */
const toData=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=j;f.readAsDataURL(b)});
async function shrink(f){if(!f.type.startsWith('image/')||f.type==='image/gif')return f;try{const b=await createImageBitmap(f);const s=Math.min(1,1600/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.82))}catch(e){return f}}
function thumbs(){const t=$('#th');if(!t)return;t.innerHTML=files.map((f,i)=>`<div>${f.type.startsWith('image/')?`<img src="${f.prev}" alt="">`:esc(f.name)}<button type="button" data-a="rmf" data-i="${i}" aria-label="إزالة">×</button></div>`).join('')}
function addFiles(list){for(const f of list){if(!/^image\/|application\/pdf/.test(f.type))continue;if(files.length>=4){toast('الحد 4 ملفات للمشاركة');break}f.prev=URL.createObjectURL(f);files.push(f)}thumbs()}
/* ---------- الشهادة ---------- */
const CW=2000,CH=1414;let bimg=null,ctimer=null;
function bannerImg(){return new Promise(r=>{if(bimg)return r(bimg);const i=new Image();i.onload=()=>{bimg=i;r(i)};i.onerror=()=>r(null);i.src=SITE.banner})}
function wrap(x,t,w){const out=[];let line='';for(const word of t.split(/\s+/)){const tr=line?line+' '+word:word;if(x.measureText(tr).width>w&&line){out.push(line);line=word}else line=tr}if(line)out.push(line);return out}
async function paint(){const c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
try{await Promise.all(['700 90px "Reem Kufi"','600 40px "IBM Plex Sans Arabic"','400 40px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f)))}catch(e){}
const T='#1d5e58',SD='#b39a6c',K='"Reem Kufi","IBM Plex Sans Arabic",sans-serif',P='"IBM Plex Sans Arabic",Tahoma,sans-serif';
x.fillStyle='#fdfcf8';x.fillRect(0,0,CW,CH);x.fillStyle=T;x.fillRect(0,0,CW,34);x.fillRect(0,CH-34,CW,34);x.fillRect(0,0,34,CH);x.fillRect(CW-34,0,34,CH);
x.strokeStyle=SD;x.lineWidth=4;x.strokeRect(60,60,CW-120,CH-120);x.lineWidth=1.5;x.strokeRect(74,74,CW-148,CH-148);
const b=await bannerImg();let y=100;
if(b){const w=980,h=Math.round(w*b.height/b.width);x.save();x.beginPath();x.roundRect?x.roundRect((CW-w)/2,y,w,h,22):x.rect((CW-w)/2,y,w,h);x.clip();x.drawImage(b,(CW-w)/2,y,w,h);x.restore();y+=h}else y+=300;
x.direction='rtl';x.textAlign='center';
x.fillStyle=T;x.font='700 104px '+K;x.fillText('شهادة شكر وتقدير',CW/2,y+125);
x.fillStyle='#2b3735';x.font='400 42px '+P;x.fillText('تتقدم '+SITE.school+' بخالص الشكر والتقدير '+(cert.to==='s'?'للطالبة':'للمعلمة'),CW/2,y+205);
x.fillStyle=SD;x.font='700 92px '+K;x.fillText(cert.name||(cert.to==='s'?'اسم الطالبة':'اسم المعلمة'),CW/2,y+320);
x.fillStyle='#55625f';x.font='600 38px '+P;const sub=cert.to==='s'?'الصف '+cert.grade:(cert.subj?'معلمة '+cert.subj:'');if(sub)x.fillText(sub,CW/2,y+380);
x.fillStyle='#2b3735';x.font='400 42px '+P;wrap(x,cert.body||'',1500).slice(0,3).forEach((l,i)=>x.fillText(l,CW/2,y+465+i*64));
const sy=CH-210;[[CW-430,'المعلمة',SITE.teacher],[430,'مديرة المدرسة',SITE.principal]].forEach(([cx,l,n])=>{x.fillStyle=T;x.font='600 36px '+P;x.fillText(l,cx,sy);x.fillStyle='#2b3735';x.font='700 44px '+K;x.fillText(n,cx,sy+66);x.strokeStyle=SD;x.lineWidth=2;x.beginPath();x.moveTo(cx-190,sy+110);x.lineTo(cx+190,sy+110);x.stroke()});
x.fillStyle='#55625f';x.font='400 32px '+P;let d='';try{d=new Date().toLocaleDateString('ar-SA',{year:'numeric',month:'long',day:'numeric'})}catch(e){d=new Date().toLocaleDateString()}x.fillText(d,CW/2,sy+66);
return c}
function drawCert(){clearTimeout(ctimer);ctimer=setTimeout(async()=>{const c=await paint();try{$('#cimg').src=c.toDataURL('image/jpeg',.9)}catch(e){}},120)}
function cfile(ext){return 'شهادة شكر - '+(cert.name||'طالبة').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()+'.'+ext}
function dl(blob,name){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
let pdfP=null;function loadPdf(){return pdfP||(pdfP=new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=r;s.onerror=()=>{pdfP=null;j()};document.head.appendChild(s)}))}
async function certOut(kind){if(!cert.name.trim()){toast(cert.to==='s'?'اكتبي اسم الطالبة أولًا':'اكتبي اسم المعلمة أولًا');$('#cn').focus();return}
const c=await paint();
try{if(kind==='print'){$('#print').innerHTML='<img alt="" src="'+c.toDataURL('image/jpeg',.95)+'">';setTimeout(()=>window.print(),150)}
else if(kind==='png'){dl(await new Promise(r=>c.toBlob(r,'image/png')),cfile('png'))}
else{await loadPdf();const pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'px',format:[CW,CH],hotfixes:['px_scaling']});pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,CW,CH);dl(pdf.output('blob'),cfile('pdf'))}}catch(e){toast('تعذّر تجهيز الملف، أعيدي المحاولة',4000)}}
function setTo(k){cert.to=k;if(cert.body===CB||cert.body===CBT)cert.body=k==='s'?CB:CBT;document.querySelectorAll('[data-a=cto]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#cgw').hidden=k!=='s';$('#csw').hidden=k!=='t';$('#cnl').textContent=k==='s'?'اسم الطالبة':'اسم المعلمة المكرَّمة';$('#cn').placeholder=k==='s'?'اكتبي اسم الطالبة':'اكتبي اسم المعلمة';$('#cb').value=cert.body;drawCert()}
function certFor(name,grade){setTo('s');cert.name=name;if(GRADES.includes(grade))cert.grade=grade;$('#cn').value=cert.name;$('#cg').value=cert.grade;drawCert()}
/* ---------- الأحداث ---------- */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t){if(e.target.id==='ov')close();if(e.target.id==='drop')$('#fi').click();return}const a=t.dataset.a,id=t.dataset.id;
if(a==='f'){filter=t.dataset.k;gal()}else if(a==='open')view(id);else if(a==='close')close();
else if(a==='rmf'){files.splice(+t.dataset.i,1);thumbs()}
else if(a==='cto'){if(t.dataset.k!==cert.to)setTo(t.dataset.k)}
else if(a==='cprint')certOut('print');else if(a==='cpng')certOut('png');else if(a==='cpdf')certOut('pdf');
else if(a==='mkcert'){const p=[...tmpPosts,...posts].find(x=>x.id===id);if(p){close();certFor(p.name,p.grade);$('#cert').scrollIntoView()}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if((e.key==='Enter'||e.key===' ')&&e.target.id==='drop'){e.preventDefault();$('#fi').click()}});
document.addEventListener('input',e=>{const id=e.target.id;if(id==='q'){q=e.target.value.trim();gal()}const mp={cn:'name',cb:'body',cs:'subj'};if(mp[id]){cert[mp[id]]=e.target.value;drawCert()}});
document.addEventListener('change',e=>{if(e.target.id==='fi'){addFiles(e.target.files);e.target.value=''}if(e.target.id==='cg'){cert.grade=e.target.value;drawCert()}});
document.addEventListener('dragover',e=>{const d=e.target.closest&&e.target.closest('#drop');if(d){e.preventDefault();d.classList.add('on')}});
document.addEventListener('dragleave',e=>{const d=e.target.closest&&e.target.closest('#drop');d&&d.classList.remove('on')});
document.addEventListener('drop',e=>{const d=e.target.closest&&e.target.closest('#drop');if(d){e.preventDefault();d.classList.remove('on');addFiles(e.dataTransfer.files)}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;if(busy)return;
if(f.website&&f.website.value)return;
if(!LIVE){toast('المنصة غير مربوطة بمخزن المشاركات بعد',4000);return}
if(f.id==='pf'){const text=$('#pt').value.trim(),by=$('#pn').value.trim();if(!text)return;busy=true;toast('جارٍ الإرسال…',30000);
try{await send({action:'phrase',text,by});tmpPh.unshift({id:uid(),text,by:by||'طالبة من المدرسة',tmp:true});f.reset();pi=0;ph();quote();if(by&&!cert.name)certFor(by,cert.grade);toast('وصلت عبارتك، وتظهر للجميع بعد اعتمادها',4000)}catch(er){toast('تعذّر الإرسال، أعيدي المحاولة',4000)}busy=false}
else if(f.id==='sf'){const text=$('#sx').value.trim();if(!text&&!files.length){toast('اكتبي نص المشاركة أو أرفقي ملفًا');return}
const b=$('#sb');busy=true;b.disabled=true;toast('جارٍ إرسال المشاركة…',90000);
try{const up=[];for(const x of files){const s=await shrink(x);if(s.size>8e6)throw new Error('big');up.push({name:x.name,type:s.type||x.type,data:(await toData(s)).split(',')[1]})}
const item={name:$('#sn').value.trim(),grade:$('#sg').value,kind:$('#sk').value,title:$('#st').value.trim(),text};
await send({action:'post',...item,files:up});
tmpPosts.unshift({...item,id:uid(),ts:Date.now(),star:false,tmp:true,media:files.map(x=>({type:x.type,url:x.prev,big:x.prev}))});
files=[];thumbs();f.reset();filter='الكل';q='';$('#q').value='';gal();certFor(item.name,item.grade);
toast('وصلت مشاركتك، وهذه شهادتك جاهزة للحفظ والطباعة',5000);$('#cert').scrollIntoView()}
catch(er){toast(String(er.message)==='big'?'أحد الملفات كبير جدًا':'تعذّر الإرسال، تحققي من الاتصال وأعيدي المحاولة',5000)}
b.disabled=false;busy=false}});
render();load();

}
