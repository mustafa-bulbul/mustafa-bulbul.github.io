(()=>{
 if(!window.gsap || !window.ScrollTrigger) return;
 gsap.registerPlugin(ScrollTrigger);
 const el=(tag,cls,parent)=>{
   const node=document.createElement(tag);
   node.className=cls;node.setAttribute('aria-hidden','true');parent.append(node);return node
 };
 const scrub=$('.scrub'),process=$('#process'),tags=$('.tags'),bits=[];
 tags.prepend(el('b','fx',tags));tags.firstChild.textContent='FX';
 el('b','sfx',tags).textContent='SFX';
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const lanes=[
   ['f',['LUT','MASK','GLOW','FX','BLUR','LUT','ZOOM','FX','RGB','MASK']],
   ['v',series(20,i=>i%4===1?'JPG':'▶ '+String(i+1).padStart(2,'0'))],
   ['a',series(10,i=>i%2?'MIX':'WAV')],
   ['s',series(8,i=>'SFX '+(i+1))]
 ];
 function wave(canvas,values,color){
   const ctx=canvas.getContext('2d');
   canvas.width=values.length*3;canvas.height=100;
   ctx.fillStyle=color;
   values.forEach((v,i)=>ctx.fillRect(3*i,50-v*.48,2,Math.max(2,v*.96)))
 }
 for(const [type,names] of lanes){
   const row=el('div','pieceRow',scrub);
   names.forEach((name,i)=>{
     const bit=el('div','bit '+type,row);
     if(type==='s'||type==='a')el('canvas','',bit);
     el('span','',bit).textContent=name;
     bits.push({bit,type,i})
   })
 }
 function loadFrames(){
   const id=viewer.dataset.id, samples=signals[id];
   if(!samples)return;
   bits.forEach(({bit,type,i})=>{
     if(type==='v')bit.style.backgroundImage='url(edit-'+id+'.jpg)',bit.style.backgroundPosition=i*100/19+'% center';
     if(type==='a'||type==='s'){
       const count=bit.parentNode.childElementCount;
       const a=samples.slice(Math.floor(samples.length*i/count),Math.floor(samples.length*(i+1)/count));
       wave(bit.firstChild,type==='a'?a:a.filter((_,j)=>j%3===0).map((v,j)=>v*Math.exp(-j/38)),type==='a'?'#8aebca':'#ffae88')
     }
   })
 }
 new MutationObserver(loadFrames).observe(viewer,{attributes:true,attributeFilter:['data-id']});
 loadFrames();process.classList.add('assembling');
 const ink=el('canvas','audioInk',$('#voice'));$('#voice').prepend(ink);
 wave(ink,signals[3].filter((_,i)=>i%2===0),'#367d70');
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
   // First two coordinates are the entry edge, next two the spread, then rotation and delay.
   const paths=bits.map((o,j)=>{
     const k=(j*19+7)%48, r=Math.floor(k/6), c=k%6;
     const x=(c+.5+.19*Math.sin(j*21))/6,y=(r+.5+.23*Math.cos(j*13))/8;
     const edge=j%4;
     return [edge===0?-.17:edge===1?1.17:x,edge===2?-.12:edge===3?1.12:y,
       x,y,Math.sin(j*7.5+1)*22,.155*((j*13)%47)/46]
   });
   const clamp=gsap.utils.clamp(0,1),smooth=x=>x*x*(3-2*x);
   function measure(){
     bits.forEach(o=>{
       const b=o.bit;
       o.x=b.parentElement.getBoundingClientRect().left+b.offsetLeft+b.offsetWidth/2;
       o.y=b.parentElement.offsetTop+b.offsetHeight/2;
       o.scale=Math.min(2.6,Math.min(128,innerWidth*.118)/b.offsetWidth)
     })
   }
   function draw(p){
     const top=scrub.getBoundingClientRect().top;
     const intensity=smooth(clamp(p/.32))*smooth(clamp((1-p)/.42));
     $('#home').style.setProperty('--veil',intensity*.84);
     process.style.setProperty('--head',1-intensity*.85);
     process.classList.toggle('flying',p>0&&p<1);
     bits.forEach(({bit,x,y,scale},j)=>{
       const [sx,sy,mx,my,angle,lag]=paths[j];
       const u=clamp((p-lag)/.84),a=1-(1-clamp(u/.43))**2,b=smooth(clamp((u-.43)/.57));
       const dx=((sx+(mx-sx)*a)*innerWidth-x)*(1-b);
       const dy=((sy+(my-sy)*a)*innerHeight-top-y)*(1-b);
       bit.style.transform=u===1?'none':'translate3d('+dx+'px,'+dy+'px,0) rotate('+angle*(1-b)*(1.6-.6*a)+'deg) scale('+(scale+(1-scale)*b)+','+(1+((bit.classList.contains('v')?.92:.83)-1)*(1-b))+')';
       bit.style.opacity=clamp(u*5);
     });
   }
   measure();
   const assembly=ScrollTrigger.create({trigger:process,start:'top bottom',endTrigger:scrub,end:'bottom 52%',
     onRefresh:self=>{measure();draw(self.progress)},onUpdate:self=>draw(self.progress)});
   draw(assembly.progress);
   const extras=[];
   function layer(cls,parent){
     const node=el('div',cls,$(parent));extras.push(node);return node
   }
   const track=(trigger,start='top 88%',end='top 20%')=>({trigger,start,end,scrub:.32,invalidateOnRefresh:true});
   function reveal(target,from,to,trigger=target,start,end){
     return gsap.fromTo(target,from,{...to,ease:'none',scrollTrigger:track(trigger,start,end)})
   }
   reveal('.caseScreen',{clipPath:'inset(39% 10% round 10px)'},{clipPath:'inset(0% 0% round 2px)'},'.caseScreen','top 94%','top 37%');
   // The prompt types automatically. Only scrolling (or the shortcut) develops the shot.
   const lab=$('#lab'),stage=$('.labStage');
   stage.classList.add('sequencing');
   const veil=layer('develop','#lab');
   for(let i=0;i<16;i++)el('div','pixel',veil);
   const panel=document.createElement('div');
   panel.className='generator';extras.push(panel);$('.labbase').before(panel);
   panel.innerHTML='<button type="button" class="generate"><span class="genStatus"><b><span class="phase">Generating</span><span class="ellipsis">...</span></b><output aria-hidden="true">0%</output></span><span class="genTrack"><span></span></span><span class="cue"><span class="scrollIcon" aria-hidden="true">↓</span><span></span></span></button>';
   const btn=panel.firstChild,readout=btn.querySelector('output'),fill=btn.querySelector('.genTrack span');
   function hint(){
     btn.querySelector('.cue span:last-child').textContent=t('Sahneyi oluşturmak için aşağı kaydır|Scroll down to generate the shot');
     btn.setAttribute('aria-label',t('Kaydır veya tıklayarak sahneyi göster|Scroll or click to reveal the shot'))
   }
   hint();
   const promptLine=$('#script'),phase=btn.querySelector('.phase');
   function status(){
     const typing=promptLine.textContent.length<(promptLine.getAttribute('aria-label')||'').length;
     phase.textContent=typing?t('Komut yazılıyor|Writing prompt'):'Generating'
   }
   const words=new MutationObserver(events=>{if(events.some(e=>e.type==='attributes'))hint();status()});
   words.observe(promptLine,{childList:true,attributes:true,attributeFilter:['aria-label']});status();
   const model={p:0};
   function render(){
     const x=clamp(model.p/.93);
     for(let i=0;i<veil.children.length;i++){
       const a=clamp((x-.32*(.5+.5*Math.sin(i*4.3)))/.68);
       veil.children[i].style.transform='scaleY('+(1-smooth(a))+')'
     }
     fill.style.transform='scaleX('+x+')';
     readout.textContent=Math.floor(x*100)+'%';
     btn.style.opacity=1-clamp((model.p-.9)/.065);
     btn.style.visibility=model.p>=.965?'hidden':'visible';
     veil.style.visibility=x===1?'hidden':'visible';
   }
   const generation=gsap.to(model,{p:1,ease:'none',onUpdate:render,scrollTrigger:track(stage,
     'top top',()=>'+='+(stage.offsetHeight-lab.offsetHeight+Math.max(0,lab.offsetHeight-innerHeight)))});
   btn.onclick=()=>window.scrollTo({top:generation.scrollTrigger.end+1,behavior:'smooth'});
   render();
   reveal('#looks button',{rotationY:55,scale:.78,y:32},{rotationY:0,scale:1,y:0,stagger:.17},stage,'top 48%','top -12%');
   // Storyboard frames arrive in sequence, then the middle frame opens into playback.
   const board=layer('storyboard','#sample');
   const plans=series(3,i=>{
     const card=el('div','plan',board);
     const image=el('img','',card);image.alt='';
     el('small','',card).textContent='0'+(i+1);
     return card
   });
   let inView=false,story;
   function buildBoard(){
     story?.kill();
     plans.forEach((card,i)=>card.firstChild.src='stock-plan'+short.dataset.id+'-'+i+'.jpg');
     story=gsap.timeline({paused:true})
       .set(board,{autoAlpha:1})
       .fromTo(plans,{xPercent:i=>(i-1)*64,yPercent:65,rotation:i=>(i-1)*19,opacity:0},
         {xPercent:0,yPercent:0,rotation:i=>(i-1)*5,opacity:1,ease:'power3.out',duration:.52,stagger:.14})
       .to([plans[0],plans[2]],{xPercent:i=>i?120:-120,opacity:0,duration:.42},1.24)
       .to(plans[1],{scale:3.55,duration:.62,ease:'power2.inOut'},1.24)
       .to(board,{autoAlpha:0,duration:.38},1.59);
     if(inView)story.play()
   }
   buildBoard();
   const skillChange=new MutationObserver(buildBoard);
   skillChange.observe(short,{attributes:true,attributeFilter:['data-id']});
   const boardView=new IntersectionObserver(([entry])=>{
     if(entry.intersectionRatio>=.56&&!inView){inView=true;story.restart()}
     else if(!entry.isIntersecting){inView=false;story.pause(0)}
   },{threshold:[0,.56]});
   boardView.observe($('#sample'));
   reveal('#disciplines',{xPercent:-9},{xPercent:0},'#disciplines','top 90%','top 32%');
   // Contact sheet, using the actual covers. Two reels run in opposite directions.
   const reel=layer('reelWall','#work');$('#work').prepend(reel);
   const widths=[568, 180, 568, 568, 576, 180, 180, 568, 568, 180, 568, 568, 180, 568, 180, 568, 568, 568, 576, 180, 568, 568, 576, 180, 568, 180, 576, 568, 180, 568, 568, 568];
   [0,16].forEach((offset,i)=>{
     const strip=el('div','stock',reel);
     for(let k=0;k<16;k++){
       const pic=el('img','',strip);pic.width=widths[offset+k];pic.height=320;pic.style.aspectRatio=widths[offset+k]+'/320';pic.src='stock-'+(offset+k)+'.jpg?v=5';pic.alt='';pic.loading='lazy'
     }
     const shift=()=>Math.min(-3,100*(reel.clientWidth/strip.offsetWidth-1));
     reveal(strip,{xPercent:()=>i?shift():0},{xPercent:()=>i?0:shift()},reel,'top bottom','bottom top');
   });
   function cards(){
     return gsap.context(()=>{
       if(!$('#grid').classList.contains('listed')){
         [...document.querySelectorAll('#grid .frame')].forEach((card,i)=>{
           reveal(card,{y:22,rotation:(i%2?1:-1)*9,scale:.36},{y:0,rotation:0,scale:1},card.parentNode,'top 74%','top 17%')
         })
       }
     })
   }
   let row=cards();
   const observer=new MutationObserver(()=>{row.revert();row=cards()});
   observer.observe($('#grid'),{childList:true,attributes:true,attributeFilter:['class']});
   const audio=layer('dub','#voice');$('#voice').prepend(audio);audio.append(ink);
   const copy=el('canvas','',audio);copy.width=ink.width;copy.height=ink.height;copy.getContext('2d').drawImage(ink,0,0);
   const needle=el('i','',audio);
   const dub=gsap.timeline({scrollTrigger:track(audio,'top 85%','bottom 14%')});
   dub.fromTo(copy,{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'none'},0)
     .fromTo(needle,{left:'0%'},{left:'100%',duration:1,ease:'none'},0);
   reveal('#course',{xPercent:16,scale:.9},{xPercent:0,scale:1},'#course','top 91%','center 52%');
   // Focus pull through the viewfinder, with an expanding sharp lens over the original.
   const portrait=$('.portraitPic'),mount=document.createElement('div');
   mount.className='portraitMount';portrait.before(mount);mount.append(portrait);
   const focus=layer('lens','.portraitMount'),finder=layer('finder','.portraitMount');
   focus.style.backgroundImage='url("'+portrait.src+'")';
   finder.innerHTML='<span class="rec">● REC</span><span class="tc"></span><div class="reticle"></div><div class="scaleMarks"></div><span class="af">AF</span>';
   const tc=finder.querySelector('.tc'),af=finder.querySelector('.af');
   const clock={frame:0};
   const photo=gsap.timeline({scrollTrigger:track(mount,'top 86%','center 33%')});
   photo.fromTo(portrait,{filter:'grayscale(1) blur(6px)',scale:1.12},{filter:'grayscale(0) blur(0px)',scale:1,duration:.92},0)
     .fromTo(focus,{clipPath:'circle(7% at 30% 58%)'},{clipPath:'circle(20% at 50% 38%)',duration:.48},0)
     .to(focus,{clipPath:'circle(89% at 50% 38%)',duration:.44},.48)
     .fromTo('.reticle',{left:'30%',top:'58%',scale:1.5},{left:'50%',top:'38%',scale:1,duration:.48},0)
     .to(clock,{frame:47,duration:1,ease:'none',onUpdate:()=>{
       const f=Math.round(clock.frame);tc.textContent='00:00:0'+Math.floor(f/24)+':'+String(f%24).padStart(2,'0');
       finder.classList.toggle('locked',f>=22);af.textContent=f>=22?'AF ✓':'AF'
     }},0)
     .to(finder,{opacity:0,duration:.22},.78).to(focus,{opacity:0,duration:.1},.9);
   reveal('#jobs',{'--played':0},{'--played':1},'#jobs','top 51%','bottom 46%');
   const marker=layer('careerMarker','#jobs');
   const relocate=()=>{if(!marker.isConnected)$('#jobs').append(marker)};
   const changes=new MutationObserver(relocate);changes.observe($('#jobs'),{childList:true});
   const shutter=layer('shutter','#contact');
   for(let i=0;i<16;i++)el('i','',shutter);
   gsap.fromTo(shutter.children,{scaleY:1},{scaleY:0,stagger:{each:.05,from:'center'},duration:.68,ease:'power1.inOut',scrollTrigger:track('#contact','top 94%','clamp(bottom 100%)')});
   const size=new ResizeObserver(()=>{lab.style.setProperty('--labheight',lab.offsetHeight+'px');ScrollTrigger.refresh()});size.observe($('main'));size.observe(lab);
   return ()=>{
     boardView.disconnect();skillChange.disconnect();story.kill();size.disconnect();observer.disconnect();changes.disconnect();words.disconnect();row.revert();
     stage.classList.remove('sequencing');
     $('#voice').prepend(ink);mount.replaceWith(portrait);extras.forEach(node=>node.remove());
     process.classList.remove('flying');$('#home').style.removeProperty('--veil');process.style.removeProperty('--head');
     bits.forEach(({bit})=>{bit.style.removeProperty('transform');bit.style.removeProperty('opacity')})
   }
 });
})();
