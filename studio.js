(()=>{
const ids=["0ov627sXRgk","iIISs96ze9k","sxiWQVgQYMg","j9DQ88FQq1c","SkjY7hjuDmg","2l4KGwIsveI"],topics=[
'Kapsamlı genomik profilleme|Comprehensive genomic profiling',
'IVF tedavisinde genetik testler ve PGT|Genetic testing in IVF and PGT',
'Preimplantasyon genetik tanı ve PGT-M|Preimplantation genetic testing and PGT-M',
'Genetik danışma ve genetik hastalıklar|Genetic counselling and genetic conditions',
'Çocukluk çağı genetik hastalıklarında test seçimi|Choosing genetic tests in childhood',
'Spor genetiği ve nutrigenetik|Sports genetics and nutrigenetics'];
const prompts=[
[7,'Kapadokya’da gün doğumu. Kamera beyaz kâğıt uçağı arkadan takip eder. Uçak sıcak hava balonlarının arasından süzülürken ufuk çizgisini sabit tut.|Sunrise in Cappadocia. Track a white paper plane from behind. Keep the horizon steady as it glides between hot air balloons.','Takip planı / Doğal ışık|Tracking shot / Natural light'],
[12,'Kiremit çatıda turuncu bir kedi. Meraklı bakışını takip et. Arka plandaki İstanbul silüetini yumuşak tut, patilerini hareket için hazırla.|A ginger cat on a tiled roof. Follow its curious gaze. Keep the Istanbul skyline soft as the cat gets ready to spring.','Karakter / Animasyon|Character / Animation'],
[15,'Boğaz’ın üzerinde bir ejderha vapura yaklaşır. Kamera su seviyesinden kanat hareketini izler. Öğle güneşi ve dalgaların yansıması kadrajda kalsın.|A dragon approaches a ferry on the Bosphorus. Follow the wings from water level. Keep midday sunlight and reflections in frame.','Geniş plan / Fantastik|Wide shot / Fantasy']];
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),shot=$('#shot'),lab=$('#lab'),scan=$('#scan'),sound=$('#sound').getContext('2d');
let pick=0,shown=false,stop=reduced.matches,timer=0;
function sync(){
 const v=viewer.currentTime||0, ratio=v/(viewer.duration||1)*100;
 $('#position').textContent=[0,Math.floor(v/60),Math.floor(v)%60,Math.floor(v%1*24)].map(x=>String(x).padStart(2,'0')).join(':');
 scan.value=ratio;$('#cursor').style.left=ratio+'%';scan.setAttribute('aria-valuetext',$('#position').textContent);
}
function timeline(){
 const id=viewer.dataset.id;$('#frames').style.backgroundImage='url(edit-'+id+'.jpg)';
 sound.clearRect(0,0,1600,72);sound.fillStyle='#8aebca';
 signals[id].forEach((a,i)=>{const y=Math.max(1,a*.34);sound.fillRect(i*2,36-y,1.7,y*2)});
 const d=viewer.duration||0;
 $('#numbers').innerHTML=Array.from({length:Math.ceil(d/5)},(_,i)=>'<span style="left:'+500*i/d+'%">00:'+String(i*5).padStart(2,'0')+'</span>').join('');
 sync()
}
scan.oninput=()=>{if(viewer.duration)viewer.currentTime=Number(scan.value)*viewer.duration/100};
viewer.addEventListener('loadedmetadata',timeline);
viewer.addEventListener('timeupdate',sync);viewer.addEventListener('seeked',sync);
if(viewer.readyState)timeline();
function playback(){
 if(shown&&!stop&&!dialog.open)shot.play().catch(()=>{});else shot.pause();
 $('#hold').textContent=stop?'▶':'Ⅱ';$('#hold').setAttribute('aria-label',stop?t('Planı oynat|Play shot'):t('Planı duraklat|Pause shot'))
}
function describe(){
 clearInterval(timer);const [id,p,d]=prompts[pick],txt=t(p);
 $('#shotname').textContent=projects[id][0];$('#direction').textContent=t(d);
 const line=$('#script');line.textContent=txt;line.setAttribute('aria-label',txt);
 if(shown&&!stop&&!reduced.matches){let k=0;line.textContent='';timer=setInterval(()=>{k+=4;line.textContent=txt.slice(0,k);if(k>=txt.length)clearInterval(timer)},28)}
}
function choose(i){
 pick=i;const [id]=prompts[i];
 if(shot.dataset.id!==String(id)){shot.dataset.id=id;shot.poster='media/hero'+id+'.jpg';shot.src='shot-'+id+'.mp4';shot.preload='metadata'}
 Array.from($('#looks').children).forEach((el,j)=>el.setAttribute('aria-pressed',i===j));describe();playback()
}
prompts.forEach(([id],i)=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" alt="" src="media/hero'+id+'.jpg"><span>'+projects[id][0]+'</span>';b.onclick=()=>choose(i);$('#looks').append(b)});
$('#hold').onclick=()=>{stop=!stop;playback();if(stop)describe()};
$('#viewshot').onclick=()=>play(prompts[pick][0]);
$('#course').onclick=()=>play(3);
dialog.addEventListener('close',playback);player.addEventListener('play',playback);
new IntersectionObserver(([e])=>{shown=e.isIntersecting&&e.intersectionRatio>=.45;if(shown)choose(pick);else playback()},{threshold:.45}).observe(lab);
new IntersectionObserver(([e])=>{if(!e.isIntersecting)scene.pause();else resumeScene()}).observe($('#home'));
function language(){
 scan.setAttribute('aria-label',t('Sekansı ileri veya geri sar|Sequence playhead'));
 const help=document.createElement('p');
 help.className='genHelp';help.textContent=t('Videoyu YouTube’da açmak için başlığa tıkla.|Select a title to watch the video on YouTube.');
 $('#genlist').replaceChildren(help);
 ids.forEach((id,i)=>{const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+id;a.target='_blank';a.rel='noopener';a.innerHTML='<time>0'+(i+1)+'</time><span>'+t(topics[i])+'</span><b>▶ '+t('İzle|Watch')+' ↗</b>';
 a.onfocus=a.onmouseenter=()=>{const img=$('.genpic img');img.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';$('#genlist').querySelectorAll('a').forEach(x=>x.classList.toggle('over',x===a))};$('#genlist').append(a)});
 describe();playback()
}
$('.genpic img').onerror=()=>$('.genpic').hidden=true;
for(const l of ['en','tr'])$('#'+l).addEventListener('click',language);language();
const m=matchMedia('(min-width:901px)');
let ticking=false;
function move(){
 ticking=false;if(reduced.matches||!m.matches){lab.style.removeProperty('--pan');return}
 let y=lab.getBoundingClientRect();if(y.top<innerHeight&&y.bottom>0)lab.style.setProperty('--pan',((innerHeight/2-y.top-y.height/2)*.11)+'px')
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(move)}},{passive:true});addEventListener('resize',move);move()
})();
for(const id of ['rows','tiles'])$('#'+id).onclick=()=>{
 $('#grid').classList.toggle('listed',id==='rows');
 for(const mode of ['rows','tiles'])$('#'+mode).setAttribute('aria-pressed',mode===id)
};
