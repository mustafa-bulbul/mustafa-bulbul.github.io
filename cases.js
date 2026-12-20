const caseData=[
[7,'Hareket eşleme ve AI görüntü üretimi|Matching movement and AI generation','Bir uçak, üç ayrı dünya|One plane across three worlds','Boğaz’dan Kapadokya’ya, oradan lale tarlalarına geçerken izleyicinin gözü hep kâğıt uçakta. Mekân değişse bile uçuşun kesintisiz hissedilmesi için planları uçağın kadrajdaki konumuna ve hareket yönüne göre birleştirdim.|The setting changes from the Bosphorus to Cappadocia and then to tulip fields. I matched the paper plane’s position and direction across cuts so the viewer could follow a single flight.',[[2,'Boğaz’da ilk takip|Following the plane'],[14,'Balonların arasına geçiş|Between the balloons'],[32,'Lalelerin üzerinde hız|Speed over the tulips']]],
[12,'Karakter animasyonu ve kurgu|Character animation and editing','Şakanın zamanlaması|Timing the punchline','Önce kedinin neye baktığını gösterdim. Martılar kadraja girdiğinde tempoyu yükselttim. Sonra hamburgerin arkasından görünen iki göze zaman bıraktım. Kedinin niyetini tek kelime söylemeden anlatan bu üç anı izleyebilirsin.|I established what the cat was watching, picked up the pace when the gulls arrived, then held on the eyes peeking over the table. Three moments tell us what the cat is after without a line of dialogue.',[[5,'Hedefi gören kedi|The cat takes aim'],[17,'Martılar ve kargaşa|Chaos with the gulls'],[35,'Masanın ardındaki bakış|A glance over the table']]],
[15,'AI sahne üretimi ve haber kurgusu|AI scene production and news editing','İstanbul’da bir ejderha|A dragon in Istanbul','Kendini martı sanan bir ejderhanın hikâyesini sokak haberi gibi kurguladım. Fantastik görüntülerin arasına röportajlar yerleştirerek İstanbul’da olağanüstü bir günü gündelik bir olay gibi anlattım.|I edited the story of a dragon that thinks it’s a seagull as a local news report. Cutting from fantasy shots to street interviews makes the extraordinary feel like an ordinary day in Istanbul.',[[5,'Galata’da ilk karşılaşma|First sighting in Galata'],[20,'Sokak röportajı|Street interview'],[29,'Vapurda yakın temas|A close encounter on the ferry']]],
[3,'Gerçek çekim ve eğitim kurgusu|Live action and educational editing','Sözden örneğe geçiş|From explanation to example','Eğitmenin kamera hareketlerini anlattığı bölümlerde, kavramı duyduğumuz anda bir film örneğine geçtim. Ekran yazılarını ve hareketin yönünü birlikte kullanarak yatay ve dikey kamera hareketleri arasındaki farkı görünür kıldım.|I timed film excerpts to the instructor’s explanation of camera movement. On-screen labels paired with the direction of movement show the difference between a pan and a tilt.',[[10,'Eğitmenin anlatımı|Instructor introduction'],[20,'Yatay kamera hareketi|Panning example'],[31,'Dikey kamera hareketi|Tilting example']]]
];
const viewer=$('#caseFilm');let selectedFilm=0;
function markChapter(){
 const list=caseData[selectedFilm][4];
 const at=list.reduce((n,[sec],i)=>viewer.currentTime>=sec?i:n,-1);
 document.querySelectorAll('.chapter').forEach((button,i)=>button.setAttribute('aria-current',i===at));
}
function showCase(n){
 const [id,role,title,body,list]=caseData[n];selectedFilm=n;
 if(viewer.dataset.id!==String(id)){viewer.dataset.id=id;viewer.poster='media/'+(id===3?'3':'hero'+id)+'.jpg';viewer.muted=true;viewer.src='media/'+id+'.mp4';casePlayback()}
 $('.caseBody').classList.toggle('vertical',id===3);
 $('.filmSelect').replaceChildren();
 caseData.forEach(([i],index)=>{const b=document.createElement('button');b.textContent=t(projects[i][0]);b.setAttribute('aria-pressed',index===n);b.onclick=()=>{showCase(index);$('.filmSelect').children[index].focus({preventScroll:true})};$('.filmSelect').append(b)});
 $('.caseInfo').innerHTML='<p class="role">'+t(role)+'</p><h3>'+t(title)+'</h3><p>'+t(body)+'</p>';
 list.forEach(([sec,label],i)=>{const b=document.createElement('button');b.className='chapter';b.innerHTML='<img alt="" src="concept/'+id+'-'+i+'.jpg"><time>00:'+String(sec).padStart(2,'0')+'</time>'+t(label);b.onclick=()=>{viewer.currentTime=sec;viewer.play().catch(()=>{})};$('.caseInfo').append(b)});
 const full=document.createElement('button');full.className='full';full.textContent=t('Filmi baştan izle ↗|Watch from the start ↗');full.onclick=()=>{viewer.pause();play(id)};$('.caseInfo').append(full);markChapter();
}
viewer.ontimeupdate=markChapter;
let caseInView=false;
function casePlayback(){
 if(!caseInView||dialog.open||document.hidden){viewer.pause();return}
 if(viewer.muted)viewer.play().catch(()=>{})
}
new IntersectionObserver(([entry])=>{
 caseInView=entry.isIntersecting&&entry.intersectionRatio>=.18;
 casePlayback()
},{threshold:[0,.18]}).observe(viewer);
dialog.addEventListener('close',casePlayback);
document.addEventListener('visibilitychange',casePlayback);

document.addEventListener('play',event=>{if(event.target!==viewer&&!event.target.muted)viewer.pause()},true);
for(const l of ['en','tr'])$('#'+l).addEventListener('click',()=>showCase(selectedFilm));
showCase(0);
