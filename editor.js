const $=s=>document.querySelector(s), labels=[...document.querySelectorAll('[data-en]')];
labels.forEach(el=>el.dataset.tr=el.textContent);
let lang='tr', expanded=false,category=0,slide=0;
const t=s=>s.split('|')[lang==='en'?1:0]||s.split('|')[0];
const categories=['Tümü|All','Hikâye|Stories','Reklam|Commercial','Eğitim ve anlatım|Education & explainers','Deneysel|Experimental'];
const projects=[
['Bir Ömür',1,'00:39','Bir yüzükle başlayan hikâyeyi, bir çiftin hayatından kısa anlarla anlattım.|A ring sets the story in motion. Short glimpses of a couple’s life carry it forward.'],
['Chef',2,'00:26','Hazırlıktan servise uzanan mutfak sahnesini farklı açılardan ürettim ve kurguladım.|I generated and edited multiple angles of a kitchen sequence from prep to service.'],
['Choose Your Character',4,'00:27','Tek bir hareketi farklı tarihî karakterlere aktarıp oyun menüsü gibi kurguladım.|I mapped one performance onto historical characters and edited it as a game selection screen.'],
['Yönetmenlik 101|Directing 101',3,'00:39','Eğitmenin anlatımını kamera hareketlerini gösteren örnek planlar ve ekran yazılarıyla eşleştirdim.|I cut between the instructor, on-screen notes and examples of camera movement.'],
['Galaxy Klip|Galaxy Music Video',4,'02:55','Müzik klibinde performans planlarını renk ve silüet geçişleriyle birleştirdim.|I intercut performance footage with shifts in colour and silhouette.'],
['Genie 3',3,'00:56','Sunucuyu farklı ortamlara taşıyan sahnelerle ürünün kullanım örneklerini bir araya getirdim.|I combined product demonstrations with scenes of the presenter in different environments.'],
['Golden Shoes',2,'00:26','Koşu sahneleriyle ayakkabının detaylarını aynı ritimde kurguladım.|I matched the rhythm of running shots to close-ups of the shoe.'],
['Keep Going',1,'00:55','Bir kâğıt uçağı İstanbul Boğazı’ndan Kapadokya’ya takip eden planları hareketin yönünü koruyarak birleştirdim.|I followed a paper plane from the Bosphorus to Cappadocia, matching its movement across cuts.'],
['Kelle Paça',2,'00:32','Gece çekimi estetiğini mutfaktaki yakın planlarla birleştirdim.|I paired neon-lit night scenes with close-ups from the kitchen.'],
['Maziler Güzeldi',1,'00:26','2002 Dünya Kupası heyecanını evlerden İstanbul sokaklarına taşıyan sahneler ürettim.|I recreated the excitement of the 2002 World Cup in homes and on the streets of Istanbul.'],
['Mevsim Geçişi|Changing Seasons',1,'00:54','Göç eden kuşların hareketiyle karlı dağlardan İstanbul’a uzanan geçişler tasarladım.|I used the movement of migrating birds to connect snowy mountains with Istanbul.'],
['Motion Control',4,'00:33','Referans hareketi farklı sahnelerdeki karakterlerle yan yana gösterdim.|I paired reference movements with the resulting character performances.'],
['Operasyon Kılçık',1,'00:51','İstanbul’da geçen animasyonda kedinin bakışlarını, martıları ve kovalamacayı komedi ritminde kurguladım.|I timed the cat’s reactions, the seagulls and the chase for a short comedy set in Istanbul.'],
['Pomelli',3,'01:05','Ürün anlatımını arayüz görüntüleri ve üretilmiş karakter sahneleriyle destekledim.|I combined the walkthrough with interface inserts and generated character scenes.'],
['Sokak Lezzetleri|Street Food',2,'00:44','Farklı şehirlerdeki yemek sahnelerini kısa bir lezzet turu olarak kurguladım.|I assembled food scenes from different cities into a short culinary tour.'],
['Tırrex',1,'00:53','Kendini martı sanan bir ejderhayı İstanbul sokaklarına yerleştirdim. Haber röportajlarını fantastik sahnelerle birleştirdim.|I brought a dragon that thinks it’s a seagull to Istanbul, cutting between street interviews and fantasy scenes.'],
['Yemek Videosu Nasıl Yapıldı?|Making the Food Film',3,'01:27','AI ile yemek videosu üretimini ekran kayıtları, anlatım ve bitmiş planlarla adım adım gösterdim.|I used screen captures, narration and finished shots to explain how I made the AI food film.'],
['Yoga',2,'00:29','Gün batımında geçen yoga serisini geniş planlar ve hareket detaylarıyla kurguladım.|I cut between wide views and close-ups of a sunset yoga routine.']];
const jobs=[
['Tokur Opus','Tokur Opus’ta ödüllü belgesel ve reklam yönetmeni Anıl Tokur’la çalıştım. Uçurtmanın Peşinde filmiyle En İyi Belgesel Yönetmeni ödülünü kazanan Tokur’la birlikte üretirken, plan seçimi ve kurgu ritmiyle bir sahnenin duygusunu güçlendirmeyi öğrendim.\n\nRiot reklam filmi ve YouTube yılbaşı videolarında set amirliği yaptım. Tokur Opus için hikâyeler geliştirdim, yapay zekâyla görüntüler ürettim ve videoları kurguladım.|At Tokur Opus, I worked with documentary and commercial director Anıl Tokur, who won Best Documentary Director for Uçurtmanın Peşinde. Working together taught me how shot selection and the rhythm of an edit can heighten the emotion of a scene.\n\nI managed the set for a Riot commercial and New Year videos for YouTube. For Tokur Opus, I developed stories, generated AI visuals and edited the videos.'],
['Volgen AI','Freelance olarak yapay zekâyla video ürettim. Anıl Tokur’un yönettiği JETEX İGA Genel Havacılık Terminali açılış filminde, görüntü üretimi için prompt mühendisi olarak çalıştım.|I produced AI videos as a freelancer. I also worked as the AI prompt engineer on the launch film for the JETEX İGA General Aviation Terminal at Istanbul Airport, directed by Anıl Tokur.'],
['Practischooly','Platformdaki tüm eğitim videolarının kurgusunu yaptım. Eğitmen anlatımı, uygulama görüntüleri ve ekran kayıtlarını bir araya getirdim. Platformun geliştirilmesinde de görev alıyorum.|I edited every training video on the platform, combining instructor footage, demonstrations and screen recordings. I also help develop the platform.'],
['Genetiks Global','Uzmanların genetik testlerden spor genetiğine uzanan konuları anlattığı altı YouTube videosunu kurguladım.|I edited six YouTube videos in which specialists explain topics ranging from genetic testing to sports genetics.'],
['Eğitim ve dil|Education and languages','Afyon Kocatepe Üniversitesi, Maliye. 2011’de başladım, son sınıfta ayrıldım. Video ve AI üretimini çevrim içi eğitimler ve kendi projelerimle öğrendim. İngilizce okuma ve yazma seviyem iyi, konuşmam orta düzeyde.|I studied Public Finance at Afyon Kocatepe University from 2011 and left in my final year without a degree. I learned video and AI production through online courses and personal projects. Native Turkish, good written English and intermediate spoken English.']];
const slides=[15, 7, 6, 9, 5, 13, 5, 1, 8, 14, 12, 17, 10, 0, 7, 15, 7],starts=[0, 2.0, 4.0, 7.0, 8.0, 9.5, 12.5, 14.0, 16.0, 18.0, 20.0, 24.0, 25.0, 26.0, 28.0, 30.0, 32.0],order=[10,12,0,3,15,7,5,16,2,11,1,9,8,6,13,4,14,17];
const scene=$('#scene'),motion=$('#motion');
let wantsMotion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function activeSlide(time){return starts.reduce((n,start,i)=>time>=start?i:n,0)}
function hero(time=scene.currentTime){
 slide=activeSlide(typeof time==="number"?time:scene.currentTime);
 $('#current').textContent=t(projects[slides[slide]][0])+' ↗';
 updateClock(scene.currentTime);
 motion.textContent=scene.paused?'▶':'Ⅱ';
 motion.setAttribute('aria-label',scene.paused?t('Videoyu oynat|Play background video'):t('Videoyu duraklat|Pause background video'));
}
function resumeScene(){if(wantsMotion && !$('dialog').open)scene.play().catch(hero)}
if(!wantsMotion){scene.autoplay=false;scene.pause()}
scene.onplay=scene.onpause=scene.onseeked=hero;
if(scene.requestVideoFrameCallback){
 function syncTitle(_,frame){updateClock(frame.mediaTime);if(activeSlide(frame.mediaTime)!==slide)hero(frame.mediaTime);scene.requestVideoFrameCallback(syncTitle)}
 scene.requestVideoFrameCallback(syncTitle);
}else scene.ontimeupdate=()=>{updateClock(scene.currentTime);if(activeSlide(scene.currentTime)!==slide)hero()};
motion.onclick=()=>{wantsMotion=scene.paused;if(wantsMotion)resumeScene();else scene.pause()};
$('#prev').onclick=()=>{scene.currentTime=starts[(slide+slides.length-1)%slides.length]};
$('#next').onclick=()=>{scene.currentTime=starts[(slide+1)%slides.length]};
const dialog=$('dialog'),player=$('dialog video');
function play(id){
const reel=id==='reel',p=projects[id];dialog.classList.toggle('portrait',!reel&&![1,7,12,14,15,17].includes(id));
$('dialog h3').textContent=reel?'Mustafa Bülbül — Showreel':t(p[0]);
$('dialog p').textContent=reel?t('13 projeden 38 saniyelik seçki. AI video üretimi ve kurgu Mustafa Bülbül.|38 seconds from 13 projects. AI video production and editing by Mustafa Bülbül.'):t(p[3])+'  '+t('Katkım · |My role · ')+t(credits[id]);
scene.pause();$('#short').pause();player.src='media/'+id+'.mp4'+(reel?'?v=5':'');dialog.showModal();player.play().catch(()=>{})}
$('#reel').onclick=()=>play('reel');$('#current').onclick=()=>play(slides[slide]);$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};dialog.onclose=()=>{player.removeAttribute('src');player.load();resumeScene();previewState()};
const credits=[
'Görsel hikâye ve AI üretimi|Visual storytelling and AI production',
'Ürün çekimi tasarımı ve kurgu|Product shot design and editing',
'Hareket aktarımı ve karakter tasarımı|Motion transfer and character design',
'Eğitim kurgusu ve ara görüntüler|Training edit and cutaways',
'Klip kurgusu ve renk geçişleri|Music video editing and colour transitions',
'Dijital sunucu ve ürün anlatımı|Digital presenter and product demo',
'Ürün detayları ve ritmik kurgu|Product detail and rhythmic editing',
'AI sahne üretimi ve hareket eşleme|AI generation and match cuts',
'Yemek görselleştirme ve kurgu|Food visuals and editing',
'Dönem tasarımı ve hikâye kurgusu|Period visuals and story editing',
'Görsel geçişler ve AI animasyon|Visual transitions and AI animation',
'Hareket aktarımı ve karşılaştırmalı kurgu|Motion transfer and split-screen editing',
'Karakter animasyonu ve komedi kurgusu|Character animation and comedy editing',
'AI sunucu ve arayüz kurgusu|AI presenter and screen inserts',
'AI görüntü üretimi ve montaj|AI visuals and montage',
'Haber kurgusu ve fantastik sahneler|News editing and fantasy scenes',
'Ekran kaydı ve eğitim kurgusu|Screencast and tutorial editing',
'Hareket devamlılığı ve kurgu|Motion continuity and editing'];
function gallery(){
$('#workTitle').textContent=expanded?t('Tüm işler|All work'):t('Seçili işler|Selected work');
$('#all').textContent=expanded?t('Seçili işler|Highlights'):t('Tüm işler (18)|All work (18)');
$('#filters').replaceChildren();categories.forEach((name,i)=>{let b=document.createElement('button');b.textContent=t(name);b.className=i===category&&expanded?'active':'';b.setAttribute('aria-pressed',i===category&&expanded);b.onclick=()=>{expanded=true;category=i;gallery()};$('#filters').append(b)});
$('#grid').replaceChildren();(expanded?order:order.slice(0,6)).filter(i=>!category||projects[i][1]===category).forEach(i=>{
let [title,c,d]=projects[i],b=document.createElement('button');b.className='card'+([7,14,15].includes(i)?' wide':'');
b.style.setProperty('--ix',Math.min(5,$('#grid').children.length));b.innerHTML='<div class="frame"><img loading="lazy" src="media/'+i+'.jpg" alt=""><i></i><time>'+d+'</time></div><h3>'+t(title)+'</h3><small>'+t(credits[i])+'</small>';b.onclick=()=>{b.onmouseleave();play(i)};
b.onmouseenter=()=>{if(!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
let v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=true;v.src='media/'+i+'.mp4#t=2';b.firstChild.append(v);v.play().catch(()=>v.remove())};
b.onmouseleave=()=>b.querySelector('video')?.remove();$('#grid').append(b)})}
$('#all').onclick=()=>{expanded=!expanded;category=0;gallery()};
function render(l){lang=l;document.documentElement.lang=l;document.title='Mustafa Bülbül — '+t('Video Kurgu ve AI Prodüksiyon|Video Editing and AI Production');labels.forEach(el=>el.textContent=el.dataset[l]);for(let k of ['tr','en'])$('#'+k).setAttribute('aria-pressed',k===l);
document.querySelectorAll('.download').forEach(el=>el.href='Mustafa-Bulbul-'+l.toUpperCase()+'.pdf');
renderProfile();
$('#seek').setAttribute('aria-label',t('Showreel zaman çizgisi|Showreel timeline'));
$('#menu').setAttribute('aria-label',t('Menü|Menu'));
for(let [key,label] of [['prev','Önceki sahne|Previous scene'],['next','Sonraki sahne|Next scene'],['close','Kapat|Close']])$('#'+key).setAttribute('aria-label',t(label));hero();gallery()}
const examples=[
 [12,'Hikâye ve görsel anlatım|Story and visual direction',"Bir fikri filme dönüştürürken önce son kareden geriye hangi duygunun kalmasını istediğimi düşünürüm. Hikâyeyi o duygunun etrafında kurar, senaryoyu sahne sahne görselleştiririm. Bazen bir bakışın nerede kesileceği, bazen de bir sessizliğin ne kadar süreceği bütün anlatımı değiştirir. İlk taslaktan son kurguya kadar bu küçük kararlarla filme ritmini veririm.|When I turn an idea into a film, I start with the feeling I want to linger after the final frame. I build the story around that feeling and visualise the script scene by scene. Sometimes the whole story turns on when to cut away from a glance or how long to hold a silence. From the first draft to the final edit, those choices give the film its rhythm."],
 [7,'AI video prodüksiyonu|AI video production',"Kamerayı nereye koyacağımı düşünmeden önce filmin dünyasını tasarlarım. Karakterlerin görünüşünü, mekânın dokusunu ve ışığın yönünü belirleyip yapay zekâyla görsel referanslar üretirim. Bu görselleri hareketlendirirken karakterin bir planda başladığı harekete diğerinde nasıl devam edeceğini de hesaba katarım. Böylece ayrı ayrı ürettiğim sahneler kurguda aynı dünyanın parçaları gibi görünür.|Before I decide where to put the camera, I design the world of the film. I use AI to create visual references for the characters, the textures of a location and the direction of the light. As I animate each shot, I plan how a movement will carry into the next. That continuity helps scenes I generate separately feel like they belong to the same world."],
 [5,'Avatar ve ses klonlama|Avatars and voice cloning',"Bir dijital sunucunun inandırıcılığı, cümle arasında aldığı nefeste ya da bir kelimeyi vurgularken yüzünde beliren ifadede saklı. Karakteri ve sesi klonladıktan sonra konuşmanın temposu, vurguları ve durakları üzerinde çalışırım. Dudak hareketlerini, mimikleri ve jestleri sesle eşleştirirken anlatıcının kendine özgü ifade biçimini korumaya özen gösteririm.|A digital presenter can feel convincing because of a breath between phrases or a change of expression on a particular word. Once I’ve cloned the presenter’s likeness and voice, I shape the pace, emphasis and pauses in their delivery. I match lip movements, expressions and gestures to the voice while preserving the speaker’s individual mannerisms."],
 [3,'Gerçek çekim ve eğitim kurgusu|Live action and training videos',"Kurguya ham görüntüleri izleyip konuşmacının en doğal ve en anlaşılır olduğu anları seçerek başlarım. Tekrarları ayıklarken anlatıma kişilik katan duraksamaları ve tepkileri korurum. Eğitim videolarında izleyicinin hangi noktada bir örneğe ihtiyaç duyacağını düşünür, ara görüntüleri, ekran kayıtlarını ve açıklayıcı yazıları konuşmanın akışına göre yerleştiririm.|I start by reviewing the footage for moments when the speaker sounds natural and gets the point across clearly. I trim repetition while keeping the pauses and reactions that give the delivery its character. In training videos, I anticipate where viewers will need an example and time cutaways, screen recordings and on-screen notes to the explanation."],
 [1,'Reklam ve ürün filmleri|Commercials and product films',"Bir ürün filmine başlarken izleyicinin üründe ilk neyi fark etmesini istediğimi belirlerim. Kimi zaman bir yüzeyin ışığı yakalayışı, kimi zaman ürünün birinin elinde nasıl hareket ettiği filmin çıkış noktası olur. Yakın planlarla bu ayrıntıyı öne çıkarır, daha geniş kadrajlarla ürünü günlük hayatın içinde gösteririm. Müziğin ve seslerin ritmiyle de izleyicinin dikkatini o ayrıntıya geri taşırım.|I begin a product film by deciding what I want viewers to notice first. It might be the way a surface catches the light or how the product moves in someone’s hand. I use close-ups to bring out that detail and wider shots to show the product in everyday use. The rhythm of music and sound draws the viewer back to that first impression."],
];
const toolGroups=[
 ['Kurgu ve son işlemler|Editing and finishing','Ana aracım Premiere Pro. CapCut ve Topaz Video’yu orta, Lightroom’u orta üstü düzeyde kullanıyorum. After Effects, Photoshop, renk ve ses düzenleme bilgim temel düzeyde.|Premiere Pro is my primary editor. I use CapCut and Topaz Video at an intermediate level and Lightroom at an upper-intermediate level. I have basic skills in After Effects, Photoshop, colour and sound.'],
 ['Görüntü ve ses üretimi|Image, video and voice','Görselleri Nano Banana ile tasarlıyor, Seedance, Kling ve Veo ile hareketlendiriyorum. Avatar ve ses üretiminde HeyGen ve ElevenLabs kullanıyorum.|I design stills in Nano Banana and animate them with Seedance, Kling and Veo. I use HeyGen and ElevenLabs for avatars and voices.'],
 ['Otomasyon ve yazılım|Automation and software','n8n ile tekrarlayan işleri otomatikleştiriyorum. ChatGPT ve Claude desteğiyle web siteleri, uygulamalar ve SaaS ürünleri geliştiriyorum.|I automate recurring work with n8n and develop websites, apps and SaaS products with ChatGPT and Claude.']
];
const roles=['Video editörü ve set amiri|Video editor and set manager','Freelance AI video üreticisi ve prompt mühendisi|Freelance AI producer and prompt engineer','Kurucu ortak ve video editörü, 2022’den beri|Co-founder and video editor since 2022','Video editörü · YouTube|Video editor · YouTube',''];
let selected=0,visible=false;
const monitor=$('.monitor'),compact=matchMedia('(max-width:900px)');
function positionMonitor(){const host=compact.matches?document.querySelectorAll('.unit')[selected]:$('.studio');if(host && monitor.parentElement!==host)host.append(monitor)}
compact.addEventListener('change',positionMonitor);
const short=$('#short'),seek=$('#seek');
const cutFrames=[36,12,24,24,12,12,24,12,12,24,24,12,12,12,24,12,12,12,24,12,24,12,24,24,24,12,12,36,12,24,12,12,24,24,24,24,24,12,12,24,12,12,24,120];
const colors=['#aa91ec','#749cdb','#7bcaee','#dd9ed7'];
let offset=0;
cutFrames.forEach((length,index)=>{
 const el=document.createElement('span');
 el.style.flex=length+' 1 0';
 el.style.setProperty('--frame',index);
 el.style.setProperty('--clip',colors[activeSlide(offset/24)%colors.length]);
 offset+=length;
 $('.cuts').append(el);
});
for(let second=0;second<38;second+=2){
 const label=document.createElement('span');
 label.style.left=second/38*100+'%';
 label.textContent='00:'+String(second).padStart(2,'0');
 $('.ruler').append(label);
}
let scrubbing=false;
function updateClock(seconds){
 if(!Number.isFinite(seconds))return;
 const frames=Math.floor(seconds*24+.0001);
 $('#clock').textContent='00:'+String(Math.floor(frames/24)).padStart(2,'0')+':'+String(frames%24).padStart(2,'0');
 $('#needle').style.left=Math.min(99.96,seconds/38*100)+'%';if(!scrubbing)seek.value=seconds;
}
seek.onpointerdown=()=>{scrubbing=true;scene.pause()};
function releaseSeek(){if(scrubbing){scrubbing=false;resumeScene()}}
window.addEventListener('pointerup',releaseSeek);
window.addEventListener('pointercancel',releaseSeek);
seek.oninput=()=>{scene.currentTime=Number(seek.value);hero()};
function previewState(){
 if(visible&&!dialog.open&&!matchMedia('(prefers-reduced-motion:reduce)').matches)short.play().catch(()=>{});
 else short.pause()
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;previewState()},{rootMargin:'120px'}).observe(short);
const previewChapters=[[[0, 12], [11, 0], [16, 12], [27, 9], [32, 0], [37, 12]], [[0, 7], [11, 10], [16, 15], [25, 10], [30, 7], [40, 15], [45, 7]], [[0, 5], [3, 13], [11, 15], [15, 13], [19, 5], [22, 13], [24, 15], [27, 13], [34, 5], [37, 13]], [[0, 3], [6, 16], [18, 3], [23, 5], [29, 11], [35, 16]], [[0, 1], [16, 6], [32, 8], [37, 14], [51, 17], [61, 1]]];
function currentPreview(time=short.currentTime){
 const marks=previewChapters[selected];
 return marks.reduce((id,[start,next])=>time>=start?next:id,marks[0][1]);
}
function labelPreview(time){
 const id=currentPreview(time),title=t(projects[id][0]);
 if($('#sampletitle').textContent!==title)$('#sampletitle').textContent=title;
 $('#sample').setAttribute('aria-label',t('İzle |Watch ')+title);
}
short.addEventListener('timeupdate',()=>labelPreview(short.currentTime));
short.addEventListener('seeked',()=>labelPreview(short.currentTime));
$('#sample').onclick=$('#watch').onclick=()=>play(currentPreview());
function selectSkill(index){
 selected=index;positionMonitor();
 document.querySelectorAll('.skillhead').forEach((el,i)=>{el.setAttribute('aria-expanded',i===index);el.nextElementSibling.hidden=i!==index});
 if(short.dataset.id!==String(index)){
  short.dataset.id=index;
  short.poster='media/preview'+index+'.jpg?v=9';
  short.src='media/studio'+index+'.mp4?v=9';
  labelPreview(0);previewState()
 }else labelPreview(short.currentTime);
}
function renderProfile(){
 $('.studio').append(monitor);$('#disciplines').innerHTML=examples.map(([id,name,description],i)=>'<div class="unit"><button class="skillhead" aria-controls="desc'+i+'">'+t(name)+'</button><p id="desc'+i+'">'+t(description)+'</p></div>').join('');
 document.querySelectorAll('.skillhead').forEach((el,i)=>el.onclick=()=>{selectSkill(i);if(compact.matches)el.scrollIntoView({block:'nearest'})});selectSkill(selected);
 $('#tools').innerHTML=toolGroups.map(([h,p])=>'<article><h3>'+t(h)+'</h3><p>'+t(p)+'</p></article>').join('');
 $('#jobs').innerHTML=jobs.map(([h,p],i)=>'<article><div><h3>'+t(h)+'</h3><span>'+t(roles[i])+'</span></div><div><p>'+t(p).replaceAll('\n\n','</p><p style="margin-top:1em">')+'</p>'+(i===0?'<a href="https://www.instagram.com/tokuropus/" target="_blank" rel="noopener">@tokuropus ↗</a>':i===1?'<a href="https://www.youtube.com/watch?v=oAcXxwxb2PA" target="_blank" rel="noopener">'+t('Açılış filmini izle ↗|Watch the launch film ↗')+'</a>':i===2||i===3?'<a href="#voice">'+t('Referansları gör ↑|See references ↑')+'</a>':'')+'</div></article>').join('');
}
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('#en').onclick=()=>render('en');$('#tr').onclick=()=>render('tr');render('tr');
