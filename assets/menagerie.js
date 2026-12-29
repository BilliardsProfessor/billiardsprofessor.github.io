const cards=[...document.querySelectorAll('.collection')];
function setFlipped(card,flipped,focus=false){
 const front=card.querySelector('.front'),back=card.querySelector('.back');
 if(card.classList.contains('flipped')===flipped)return;
 card.classList.toggle('flipped',flipped);
 front.setAttribute('aria-expanded',String(flipped));
 front.inert=flipped;back.inert=!flipped;
 if(focus)(flipped?(back.matches('a')?back:back.querySelector('button')):front).focus({preventScroll:true});
}
for(const card of cards){
 card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')setFlipped(card,true);});
 card.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&!card.contains(document.activeElement))setFlipped(card,false);});
 card.addEventListener('click',event=>{
  if(event.target.closest('.front')){for(const other of cards)if(other!==card)setFlipped(other,false);setFlipped(card,true,event.detail===0);}
  else if(event.target.closest('.return'))setFlipped(card,false,event.detail===0);
 });
 card.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();setFlipped(card,false,true);}});
 card.addEventListener('focusout',event=>{if(!card.contains(event.relatedTarget)&&!card.matches(':hover'))setFlipped(card,false);});
}
document.addEventListener('pointerdown',event=>{for(const card of cards)if(!card.contains(event.target))setFlipped(card,false);});
