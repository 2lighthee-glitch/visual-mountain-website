(() => {
  const section=document.getElementById('project-pdf');
  if(!section)return;
  const main=section.querySelector('.pdf-main-image'),counter=section.querySelector('.pdf-counter'),prev=section.querySelector('.pdf-prev'),next=section.querySelector('.pdf-next'),list=section.querySelector('.pdf-thumbnails');
  const count=55; let current=1;
  function select(page){current=page;main.src=`assets/coca-cola-presentation/page-${String(page).padStart(2,'0')}.webp?v=3`;main.alt=`AI 광고 제작 기획서 ${page}페이지`;counter.textContent=`${page} / ${count}`;prev.disabled=page===1;next.disabled=page===count;[...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===page)));}
  for(let page=1;page<=count;page++){const button=document.createElement('button');button.type='button';button.className='pdf-thumbnail';button.setAttribute('aria-label',`${page}페이지 보기`);const img=document.createElement('img');img.src=`assets/coca-cola-presentation/page-${String(page).padStart(2,'0')}-thumb.webp?v=3`;img.alt='';img.loading='lazy';button.append(img,document.createTextNode(String(page)));button.onclick=()=>select(page);list.append(button);}
  prev.onclick=()=>select(Math.max(1,current-1));next.onclick=()=>select(Math.min(count,current+1));
  window.addEventListener('project-open',event=>{section.hidden=event.detail!=='Everyday, Extraordinary';if(!section.hidden){select(1);list.scrollTop=0;list.scrollLeft=0;}});
  select(1);
})();
