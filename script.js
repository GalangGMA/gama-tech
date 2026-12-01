/* =====================================================
   GAMA — data-driven portfolio
   All page content is loaded from data/content.json
   ===================================================== */

const header=document.querySelector('.site-header');
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const modal=document.querySelector('.case-modal');
const themeToggle=document.querySelector('.theme-toggle');
const languageToggle=document.querySelector('.language-toggle');
const skipLink=document.querySelector('.skip-link');
const $=(s,ctx=document)=>ctx.querySelector(s);
const $$=(s,ctx=document)=>Array.from(ctx.querySelectorAll(s));

const state={data:null,lang:'en'};
try{if(localStorage.getItem('gama-language')==='id')state.lang='id'}catch{}

/* ---------- Theme ---------- */
let savedTheme=null;
try{savedTheme=localStorage.getItem('gama-theme')}catch{}
document.documentElement.dataset.theme=savedTheme==='light'?'light':'dark';

const syncThemeColor=()=>{const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=document.documentElement.dataset.theme==='dark'?'#0b0c0a':'#f4f2ec'};
function syncThemeToggle(){
  const dark=document.documentElement.dataset.theme==='dark';
  themeToggle.setAttribute('aria-pressed',String(dark));
  themeToggle.firstElementChild.textContent=dark?'☀':'☾';
  themeToggle.setAttribute('aria-label',state.lang==='id'?(dark?'Ganti ke tema terang':'Ganti ke tema gelap'):(dark?'Switch to light theme':'Switch to dark theme'));
}
syncThemeToggle();syncThemeColor();
themeToggle.addEventListener('click',()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  try{localStorage.setItem('gama-theme',dark?'dark':'light')}catch{}
  syncThemeColor();syncThemeToggle();
});

/* ---------- Helpers ---------- */
const pick=value=>value&&typeof value==='object'?(value[state.lang]??value.en??''):(value??'');
const plainText=html=>{const div=document.createElement('div');div.innerHTML=html;return (div.textContent||'').trim()};
const kicker=k=>`<div class="section-kicker"><span>${k.index} / ${pick(k.label)}</span><span class="rule"></span><span>${pick(k.note)}</span></div>`;

/* ---------- Render: brand & navigation ---------- */
function renderBrand(){
  const {brand}=state.data;
  const mark=document.querySelector('.site-header .wordmark');
  if(mark){
    const img=mark.querySelector('.wordmark-logo');if(img)img.src=brand.tile;
    const text=mark.querySelector('.wordmark-text');if(text)text.innerHTML=`${brand.name}<span class="wordmark-dot">.</span>`;
  }
  const icon=document.querySelector('link[rel="icon"]');if(icon)icon.href=brand.favicon;
  const apple=document.querySelector('link[rel="apple-touch-icon"]');if(apple)apple.href=brand.favicon;
}

function renderNav(){
  const {links,cta}=state.data.nav;
  const headerLinks=links.filter(link=>link.href!=='#contact');
  nav.innerHTML=headerLinks.map(link=>`<a href="${link.href}">${pick(link.label)}</a>`).join('')+
    `<a class="nav-cta" href="${cta.href}">${pick(cta.label)} <span aria-hidden="true">↗</span></a>`;
}

/* ---------- Render: hero ---------- */
function renderHero(){
  const h=state.data.hero;
  const stats=h.stats.map(stat=>{
    if(stat.value!==undefined){
      return `<span><b>${stat.value}<span>${stat.suffix||''}</span></b><small>${pick(stat.label)}</small></span>`;
    }
    return `<span class="meta-divider"></span><span><b class="location-mark">${stat.icon||''}</b><small>${pick(stat.label)}</small></span>`;
  }).join('');
  const chips=(h.art.chips||[]).map((chip,index)=>`<div class="art-chip ${index===0?'chip-a':'chip-b'}"><i></i> ${pick(chip)}</div>`).join('');
  $('#hero').innerHTML=`
    <div class="hero-copy">
      <div class="availability"><span class="status-dot"></span> ${pick(h.status)}</div>
      <h1>${pick(h.title)}</h1>
      <p class="hero-lede">${pick(h.lede)}</p>
      <div class="hero-actions">
        <a class="button button-dark" href="${h.primary.href}">${pick(h.primary.label)} <span aria-hidden="true">↘</span></a>
        <a class="text-link" href="${h.secondary.href}">${pick(h.secondary.label)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="hero-meta">${stats}</div>
    </div>
    <div class="hero-art" role="img" aria-label="Abstract architectural line illustration">
      <div class="art-glow"></div>
      <div class="art-index">${h.art.index} <span>${h.art.indexNote}</span></div>
      <div class="art-grid"></div>
      <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-orbit orbit-three"></div>
      <div class="art-core"><img class="art-logo" src="${state.data.brand.mark}" alt=""></div>
      <div class="art-line line-one"></div><div class="art-line line-two"></div>
      ${chips}
      <div class="art-caption">${h.art.caption}</div><div class="art-cross cross-a">+</div><div class="art-cross cross-b">+</div>
      <div class="art-coordinate">${h.art.coordinate}</div>
      <div class="art-scan"></div>
    </div>
    <div class="scroll-cue"><span></span> ${pick(h.scroll)}</div>`;
}

/* ---------- Render: marquee & intro ---------- */
function renderMarquee(){
  const sequence=state.data.marquee.map(word=>`<span>${pick(word)}</span><i>✦</i>`).join('');
  $('#marquee').innerHTML=`<div class="marquee-track">${sequence}${sequence}</div>`;
}

function renderIntro(){
  const intro=state.data.intro;
  $('#intro').innerHTML=`<span class="eyebrow">${pick(intro.eyebrow)}</span><p>${pick(intro.statement)}</p><span class="intro-side">${pick(intro.side)}</span>`;
}

/* ---------- Render: about ---------- */
function renderAbout(){
  const a=state.data.about;
  $('#about').innerHTML=`
    ${kicker(a.kicker)}
    <div class="about-grid">
      <div>
        <h2>${pick(a.title)}</h2>
        <div class="about-stamp"><img class="stamp-logo" src="${state.data.brand.mark}" alt=""><small>${pick(a.stamp)}</small></div>
      </div>
      <div class="about-copy">
        <p class="lead">${pick(a.lead)}</p>
        ${a.paragraphs.map(p=>`<p>${pick(p)}</p>`).join('')}
        <div class="principles">
          ${a.principles.map((p,index)=>`<div><span>0${index+1}</span><b>${pick(p.title)}</b><small>${pick(p.text)}</small></div>`).join('')}
        </div>
      </div>
    </div>`;
}

/* ---------- Render: expertise ---------- */
function renderExpertise(){
  const e=state.data.expertise;
  $('#expertise').innerHTML=`
    <div class="section-wrap">
      ${kicker(e.kicker)}
      <div class="section-heading-row"><h2>${pick(e.title)}</h2><p>${pick(e.intro)}</p></div>
      <div class="expertise-grid">
        ${e.services.map((service,index)=>`
          <article class="service">
            <span class="service-number">0${index+1}</span>
            <span class="service-icon">${service.icon||''}</span>
            <h3>${pick(service.title)}</h3>
            <p>${pick(service.text)}</p>
            <div class="service-tags">${pick(service.tags)}</div>
          </article>`).join('')}
      </div>
    </div>`;
}

/* ---------- Render: projects ---------- */
function projectVisual(project){
  const visual=project.visual||{};
  const label=`<span class="visual-label">${pick(visual.label)}</span>`;
  switch(visual.type){
    case 'dashboard':
      return `<div class="visual-top"><span>${pick(visual.topLeft)}</span><span>${pick(visual.topRight)}</span></div>
        <div class="dashboard">
          <aside><b>◈</b><i></i><i></i><i></i><i></i></aside>
          <div class="dash-main">
            <div class="dash-title"></div>
            <div class="dash-stats"><i></i><i></i><i></i></div>
            <div class="dash-chart">${'<span></span>'.repeat(8)}</div>
            <div class="dash-table"><i></i><i></i><i></i></div>
          </div>
        </div>${label}`;
    case 'map':
      return `<div class="map-grid"></div>
        <svg viewBox="0 0 500 300" aria-hidden="true"><path d="M45 225 96 50 210 66 240 25 395 72 455 210 340 255 260 217 180 268Z"/><path d="m96 50 84 218m30-202 50 151m135-145-55 183M45 225l195-8m100 38 55-183"/></svg>
        <span class="map-pin">◎</span>${label}`;
    case 'saas':
      return `<div class="saas-window">
          <div class="window-bar"><i></i><i></i><i></i><span>${pick(visual.bar)}</span></div>
          <div class="saas-content"><div class="saas-aside"></div><div><b>${pick(visual.greeting)}</b><i></i><div class="saas-blocks"><span></span><span></span><span></span></div><div class="saas-line"></div></div></div>
        </div>${label}`;
    case 'pos':
      return `<div class="pos-terminal"><div class="pos-screen"><div class="pos-header"></div><div class="pos-products"><i></i><i></i><i></i><i></i></div><div class="pos-total"></div></div><div class="pos-base"></div></div><div class="pos-receipt"></div>${label}`;
    case 'data':
      return `<div class="data-orbit orbit-a"></div><div class="data-orbit orbit-b"></div><div class="data-core">DATA<br><small>PIPELINE</small></div><div class="data-node node-a">01</div><div class="data-node node-b">02</div><div class="data-node node-c">03</div>${label}`;
    default:
      return label;
  }
}

function projectCard(project){
  const layout=project.layout==='large'?' project-large':project.layout==='wide'?' project-wide':'';
  const title=pick(project.title);
  const titleText=plainText(title);
  const openLabel=state.lang==='id'?`Lihat detail: ${titleText}`:`View ${titleText} details`;
  return `<article class="project-card${layout}">
    <button class="project-open" data-project="${project.id}" aria-label="${openLabel.replace(/"/g,'&quot;')}">
      <div class="project-visual visual-${project.visual?project.visual.type:'default'}">${projectVisual(project)}</div>
      <div class="project-info">
        <div><span class="project-category">${pick(project.category)}</span><h3>${title}</h3></div>
        <span class="project-arrow">↗</span>
        <p>${pick(project.text)}</p>
        <div class="tech-list">${(project.tech||[]).map(tech=>`<span>${tech}</span>`).join('')}</div>
      </div>
    </button>
  </article>`;
}

function renderProjects(){
  const p=state.data.projects;
  $('#projects').innerHTML=`
    ${kicker(p.kicker)}
    <div class="section-heading-row"><h2>${pick(p.title)}</h2><p>${pick(p.intro)}</p></div>
    <div class="project-grid">${p.items.map(projectCard).join('')}</div>
    <p class="placeholder-note"><span>${pick(p.noteLabel)}</span> ${pick(p.note)}</p>`;
}

/* ---------- Render: tools ---------- */
function renderTools(){
  const t=state.data.tools;
  $('#tools').innerHTML=`
    ${kicker(t.kicker)}
    <div class="tools-head"><h2>${pick(t.title)}</h2><p>${pick(t.intro)}</p></div>
    <div class="stack-grid">
      ${t.groups.map(group=>`<div class="stack-group"><h3>${pick(group.title)}</h3><div>${group.items.map(item=>`<span>${item}</span>`).join('')}</div></div>`).join('')}
    </div>
    <p class="stack-note">${pick(t.note)}</p>`;
}

/* ---------- Render: experience ---------- */
function renderExperience(){
  const e=state.data.experience;
  $('#experience').innerHTML=`
    ${kicker(e.kicker)}
    <div class="experience-layout">
      <div>
        <h2>${pick(e.title)}</h2>
        <p class="experience-intro">${pick(e.intro)}</p>
        <div class="experience-years"><strong>${e.years.value}<span>${e.years.suffix||''}</span></strong><small>${pick(e.years.label)}</small></div>
      </div>
      <div class="experience-list">
        ${e.items.map(item=>`<article><span>${pick(item.index)}</span><div><h3>${pick(item.title)}</h3><p>${pick(item.text)}</p></div></article>`).join('')}
        <p class="placeholder-note"><span>${pick(e.noteLabel)}</span> ${pick(e.note)}</p>
      </div>
    </div>`;
}

/* ---------- Render: process ---------- */
function renderProcess(){
  const p=state.data.process;
  $('#process-inner').innerHTML=`
    ${kicker(p.kicker)}
    <div class="section-heading-row"><h2>${pick(p.title)}</h2><p>${pick(p.intro)}</p></div>
    <div class="process-grid">
      ${p.steps.map((step,index)=>`<article><span class="process-index">0${index+1}</span><div class="process-symbol">${step.icon||''}</div><h3>${pick(step.title)}</h3><p>${pick(step.text)}</p><span class="process-caption">${pick(step.caption)}</span></article>`).join('')}
    </div>`;
}

/* ---------- Render: contact & footer ---------- */
function renderContact(){
  const c=state.data.contact;
  const items=c.items.map(item=>item.href
    ?`<a class="contact-item" href="${item.href}"><span>${pick(item.label)}</span><b>${pick(item.value)}</b><i>↗</i></a>`
    :`<div class="contact-item"><span>${pick(item.label)}</span><b>${pick(item.value)}</b><i>—</i></div>`).join('');
  $('#contact-inner').innerHTML=`
    ${kicker(c.kicker)}
    <div class="contact-content">
      <div>
        <div class="availability"><span class="status-dot"></span> ${pick(c.status)}</div>
        <h2>${pick(c.title)}</h2>
        <p>${pick(c.intro)}</p>
        <a class="button button-lime" href="${c.cta.href}">${pick(c.cta.label)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="contact-details">
        <span class="eyebrow">${pick(c.directLine)}</span>
        ${items}
        <p class="placeholder-note"><span>${pick(c.noteLabel)}</span> ${pick(c.note)}</p>
      </div>
    </div>`;
}

function renderFooter(){
  const {brand,footer}=state.data;
  const year=new Date().getFullYear();
  $('#footer').innerHTML=`
    <div class="section-wrap footer-main">
      <div>
        <a class="wordmark" href="#top"><img class="wordmark-logo" src="${brand.tile}" alt="" width="42" height="42"><span class="wordmark-text">${brand.name}<span class="wordmark-dot">.</span></span></a>
        <p>${pick(footer.intro)}</p>
      </div>
      <div class="footer-nav">${state.data.nav.links.map(link=>`<a href="${link.href}">${pick(link.label)}</a>`).join('')}</div>
      <a class="back-top" href="#top">${pick(footer.backTop)} <span>↑</span></a>
    </div>
    <div class="section-wrap footer-bottom"><span>© <span id="year">${year}</span> ${brand.name}. ${pick(footer.rights)}</span><span>${pick(footer.made)} <i>✳</i></span></div>`;
}

function renderModalLabels(){
  const m=state.data.projects.modal;
  $('#modal-type-label').innerHTML=pick(m.type);
  $('#modal-tech-label').innerHTML=pick(m.technology);
  $('#modal-details-label').innerHTML=pick(m.details);
  $('#modal-placeholder').innerHTML=pick(m.placeholder);
}

/* ---------- Render everything ---------- */
function renderAll(){
  renderBrand();
  renderNav();
  renderHero();
  renderMarquee();
  renderIntro();
  renderAbout();
  renderExpertise();
  renderProjects();
  renderTools();
  renderExperience();
  renderProcess();
  renderContact();
  renderFooter();
  renderModalLabels();
  setupReveal();
  setupNavSpy();
}

/* ---------- Meta + UI language ---------- */
function applyUi(){
  const {meta}=state.data;
  document.documentElement.lang=state.lang;
  document.title=pick(meta.title);
  const description=pick(meta.description);
  const descriptionMeta=$('meta[name="description"]');if(descriptionMeta)descriptionMeta.content=description;
  const ogTitle=$('meta[property="og:title"]');if(ogTitle)ogTitle.content=document.title;
  const ogDescription=$('meta[property="og:description"]');if(ogDescription)ogDescription.content=description;
  languageToggle.textContent=state.lang==='en'?'ID':'EN';
  languageToggle.setAttribute('aria-label',state.lang==='en'?'Ganti bahasa ke Bahasa Indonesia':'Switch language to English');
  languageToggle.title=state.lang==='en'?'Change language':'Ganti bahasa';
  skipLink.textContent=state.lang==='id'?'Lewati ke konten':'Skip to content';
  const wordmark=$('.site-header .wordmark');if(wordmark)wordmark.setAttribute('aria-label',state.lang==='id'?'Gama, beranda':'Gama, home');
  const modalClose=$('.modal-close');if(modalClose)modalClose.setAttribute('aria-label',state.lang==='id'?'Tutup detail proyek':'Close project details');
  const open=menuToggle.getAttribute('aria-expanded')==='true';
  menuToggle.setAttribute('aria-label',open?(state.lang==='id'?'Tutup menu':'Close menu'):(state.lang==='id'?'Buka menu':'Open menu'));
  syncThemeToggle();
}

/* ---------- Reveal & navigation spy ---------- */
let revealObserver=null;
function setupReveal(){
  if(revealObserver)revealObserver.disconnect();
  const targets=$$('.section-kicker,.about-grid,.service,.project-card,.tools-head,.stack-group,.experience-layout,.process-grid article,.contact-content');
  targets.forEach(element=>element.classList.add('reveal'));
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}
    }),{threshold:.12});
    targets.forEach(element=>revealObserver.observe(element));
  }else targets.forEach(element=>element.classList.add('visible'));
}

let spyObserver=null;
function setupNavSpy(){
  if(spyObserver)spyObserver.disconnect();
  const navLinks=$$('.nav>a:not(.nav-cta)');
  if(!('IntersectionObserver' in window)||!navLinks.length)return;
  const sectionMap=new Map();
  navLinks.forEach(link=>{const section=document.querySelector(link.getAttribute('href'));if(section)sectionMap.set(section,link)});
  spyObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){const link=sectionMap.get(entry.target);if(link)navLinks.forEach(item=>item.classList.toggle('active',item===link))}
  }),{rootMargin:'-46% 0px -50% 0px',threshold:0});
  sectionMap.forEach((link,section)=>spyObserver.observe(section));
}

/* ---------- Modal ---------- */
function openProject(id){
  const project=state.data.projects.items.find(item=>item.id===id);
  if(!project)return;
  $('#modal-category').innerHTML=pick(project.category);
  $('#modal-title').innerHTML=pick(project.title);
  $('#modal-description').innerHTML=pick(project.detail);
  $('#modal-type').innerHTML=pick(project.type);
  $('#modal-tech').textContent=(project.tech||[]).join(' · ');
  modal.showModal();
}

/* ---------- Static interactions ---------- */
function closeMenu(){
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label',state.lang==='id'?'Buka menu':'Open menu');
}

function bindStatic(){
  menuToggle.addEventListener('click',()=>{
    const open=menuToggle.getAttribute('aria-expanded')!=='true';
    menuToggle.setAttribute('aria-expanded',String(open));
    menuToggle.setAttribute('aria-label',open?(state.lang==='id'?'Tutup menu':'Close menu'):(state.lang==='id'?'Buka menu':'Open menu'));
    nav.classList.toggle('open',open);
  });
  nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});

  document.getElementById('projects').addEventListener('click',event=>{
    const button=event.target.closest('.project-open');
    if(button)openProject(button.dataset.project);
  });

  document.getElementById('expertise').addEventListener('pointermove',event=>{
    const card=event.target.closest('.service');
    if(!card)return;
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--mx',`${event.clientX-rect.left}px`);
    card.style.setProperty('--my',`${event.clientY-rect.top}px`);
  },{passive:true});

  document.querySelector('.modal-close').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});

  languageToggle.addEventListener('click',()=>{
    state.lang=state.lang==='en'?'id':'en';
    try{localStorage.setItem('gama-language',state.lang)}catch{}
    renderAll();
    applyUi();
  });

  const progressBar=$('.scroll-progress span');
  const updateProgress=()=>{
    const root=document.documentElement;
    const max=root.scrollHeight-root.clientHeight;
    progressBar.style.width=(max>0?(root.scrollTop/max)*100:0)+'%';
    header.classList.toggle('scrolled',window.scrollY>8);
  };
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress);
  updateProgress();

  const glow=$('.cursor-glow');
  if(glow&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    let targetX=window.innerWidth/2,targetY=window.innerHeight/2,currentX=targetX,currentY=targetY;
    window.addEventListener('pointermove',event=>{targetX=event.clientX;targetY=event.clientY;glow.classList.add('on')},{passive:true});
    document.addEventListener('pointerleave',()=>glow.classList.remove('on'));
    const renderGlow=()=>{currentX+=(targetX-currentX)*.12;currentY+=(targetY-currentY)*.12;glow.style.transform=`translate3d(${currentX}px,${currentY}px,0)`;requestAnimationFrame(renderGlow)};
    renderGlow();
  }
}

/* ---------- Boot ---------- */
function showDataError(error){
  const box=document.getElementById('data-error');
  if(box)box.hidden=false;
  console.error('Gama: content could not be loaded.',error);
}

async function loadContent(){
  const response=await fetch('data/content.json',{cache:'no-store'});
  if(!response.ok)throw new Error(`HTTP ${response.status}`);
  return response.json();
}

let started=false;
function startSite(data){
  state.data=data;
  const box=document.getElementById('data-error');
  if(box)box.hidden=true;
  if(!started){started=true;bindStatic();}
  renderAll();
  applyUi();
}

const fileInput=document.getElementById('data-file');
if(fileInput)fileInput.addEventListener('change',()=>{
  const file=fileInput.files&&fileInput.files[0];
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{startSite(JSON.parse(String(reader.result)))}
    catch(error){showDataError(error)}
  };
  reader.readAsText(file);
});

loadContent().then(startSite).catch(showDataError);
