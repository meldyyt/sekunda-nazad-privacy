'use strict';
const printButton=document.querySelector('.print');
printButton.hidden=false;
printButton.addEventListener('click',()=>window.print());
const mobile=document.querySelector('.mobile-nav');
const links=Array.from(document.querySelectorAll('.toc nav a'));
const sections=Array.from(document.querySelectorAll('article section'));
const select=()=>{
  let index=0;
  for(let i=0;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=125)index=i;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)index=sections.length-1;
  for(const link of links){
    if(link.hash==='#'+sections[index].id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
};
mobile.addEventListener('click',event=>{if(event.target.closest('a'))mobile.open=false;});
let ticking=false;
function scan(){
  if(!ticking){
    ticking=true;
    requestAnimationFrame(()=>{ticking=false;select();});
  }
}
addEventListener('scroll',scan,{passive:true});
addEventListener('resize',scan);
addEventListener('load',scan);
select();
