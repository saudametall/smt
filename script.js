(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const pages = [...document.querySelectorAll('[data-page]')];
  const nav = document.querySelector('#navigation');
  const menu = document.querySelector('.menu-toggle');
  const main = document.querySelector('#main');
  const links = [...nav.querySelectorAll('a')];
  let active = null;
  const closeMenu = () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  function render(initial = false) {
    const id = location.hash.slice(1);
    if (id === 'main') { main.focus(); return; }
    const page = pages.find(p => p.id === id) || pages[0];
    for (const p of pages) { p.hidden = p !== page; if(p.hidden)stopMedia(p); }
    for (const a of links) {
      if (a.getAttribute('href') === '#' + page.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    document.title = page.id === 'heim' ? 'SMT – Sauda Metall- og Tungrocklag' : page.dataset.page + ' | SMT';
    closeMenu();
    if (!initial && active !== page.id) { window.scrollTo(0, 0); page.querySelector('h1').focus({preventScroll: true}); }
    if (active !== page.id) window.SMTAnalytics?.pageView(page.id);
    active = page.id;
  }
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  window.addEventListener('hashchange', () => render());
  // Norsk kalenderdato, uavhengig av besøkendes tidssone.
  const osloDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Oslo', year:'numeric', month:'2-digit', day:'2-digit'});
  const dateText = iso => new Intl.DateTimeFormat('nb-NO', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(iso+'T00:00:00Z'));
  const events = Array.isArray(window.SMT_ARRANGEMENTER) ? window.SMT_ARRANGEMENTER : null;
  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  const metadata = e => [dateText(e.date) + (e.endDate && e.endDate !== e.date ? ' – '+dateText(e.endDate) : ''),e.time ? 'kl. '+e.time : '',e.venue].filter(Boolean).join(' · ');
  function priceList(prices) {
    const dl = node('dl',null,'price-list');
    for (const p of prices) {const div = node('div'); div.append(node('dt',p.label),node('dd',p.price));dl.append(div);}
    return dl;
  }
  // Mediefiler ligger i assets/arrangementer/<arrangements-id>/.
  // Demoens innbakte filer er kun tilgjengelige i den separate testfilen.
  function mediaPath(e, item) {
    const id = e.id, file = item.src;
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(id) ||
        typeof file !== 'string' || !/^[^/\\]+$/.test(file) || file === '.' || file === '..') return null;
    const path = `assets/arrangementer/${encodeURIComponent(id)}/${encodeURIComponent(file)}`;
    return window.SMT_EMBEDDED_MEDIA?.[path] || path;
  }
  function mediaItems(e) {
    return (Array.isArray(e.media) ? e.media : []).flatMap(item => {
      if (!item || typeof item !== 'object') return [];
      if (item.type === 'youtube') return /^[\w-]{11}$/.test(item.videoId || '') ? [item] : [];
      if (!['image','video'].includes(item.type)) return [];
      const url = mediaPath(e,item);
      return url ? [{...item,url}] : [];
    });
  }
  function captionText(item) { return [item.caption, item.credit ? 'Foto/video: '+item.credit : ''].filter(Boolean).join(' · '); }
  // Ett felles, tastaturvennlig bildevindu. Native dialog håndterer fokus og Escape.
  const viewer = node('dialog',null,'media-viewer');
  viewer.setAttribute('aria-label','Bildevisning');
  const viewerBar = node('div',null,'viewer-bar'), counter = node('span',null,'viewer-counter');
  counter.setAttribute('aria-live','polite');
  function viewerButton(text,label) { const b=node('button',text,'viewer-button'); b.type='button'; b.setAttribute('aria-label',label); return b; }
  const prev=viewerButton('←','Forrige bilde'), next=viewerButton('→','Neste bilde'), close=viewerButton('Lukk ×','Lukk bildevisning');
  viewerBar.append(prev,counter,next,close);
  const largeImage=node('img',null,'viewer-image'), largeCaption=node('p',null,'viewer-caption');
  viewer.append(viewerBar,largeImage,largeCaption);document.body.append(viewer);
  let photos=[], photoIndex=0, opener=null, touchStart=null;
  function showPhoto(i) {
    photoIndex=(i+photos.length)%photos.length;
    const photo=photos[photoIndex];largeImage.alt=photo.alt || photo.caption || 'Bilde fra arrangement';largeImage.src=photo.url;
    largeCaption.textContent=captionText(photo);largeCaption.hidden=!largeCaption.textContent;
    counter.textContent=`${photoIndex+1} / ${photos.length}`;prev.hidden=next.hidden=photos.length<2;
  }
  function openPhoto(items,i,button) { photos=items;opener=button;showPhoto(i);viewer.showModal();close.focus(); }
  prev.addEventListener('click',()=>showPhoto(photoIndex-1));next.addEventListener('click',()=>showPhoto(photoIndex+1));close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();showPhoto(photoIndex+(ev.key==='ArrowLeft'?-1:1));}});
  largeImage.addEventListener('touchstart',ev=>{touchStart=ev.touches[0]?.clientX ?? null;},{passive:true});
  largeImage.addEventListener('touchend',ev=>{if(touchStart!==null){const dx=ev.changedTouches[0].clientX-touchStart;if(Math.abs(dx)>50)showPhoto(photoIndex+(dx<0?1:-1));touchStart=null;}},{passive:true});
  viewer.addEventListener('click',ev=>{if(ev.target===viewer)viewer.close();});
  viewer.addEventListener('close',()=>{largeImage.removeAttribute('src');if(opener?.isConnected)opener.focus({preventScroll:true});});
  function stopMedia(root) {
    root.querySelectorAll('video').forEach(v=>v.pause());
    root.querySelectorAll('.youtube-player').forEach(f=>{const button=f.parentElement.querySelector('button');f.remove();if(button)button.hidden=false;});
  }
  function eventGallery(e) {
    const items=mediaItems(e);if(!items.length)return null;
    const section=node('section',null,'event-gallery');section.append(node('h3','Bilder og video'));
    const grid=node('div',null,'media-grid');section.append(grid);
    const images=items.filter(item=>item.type==='image');
    let loaded=false;
    function load() {
      if(loaded)return;loaded=true;
      for(const item of items) {
        const figure=node('figure',null,'media-item');
        const error=node('p','Mediefilen kunne ikke lastes.','media-error');error.hidden=true;
        if(item.type==='image') {
          const button=node('button',null,'media-image-button');button.type='button';button.setAttribute('aria-label','Åpne bilde: '+(item.alt||item.caption||`bilde ${images.indexOf(item)+1}`));
          const img=node('img');img.alt=item.alt||item.caption||'Bilde fra arrangement';img.loading='lazy';img.decoding='async';
          img.addEventListener('error',()=>{error.hidden=false;button.hidden=true;});
          button.append(img);button.addEventListener('click',()=>openPhoto(images,images.indexOf(item),button));figure.append(button);img.src=item.url;
        } else if(item.type==='video') {
          const video=node('video');video.controls=true;video.preload='metadata';video.playsInline=true;video.setAttribute('aria-label',item.caption||'Video fra arrangement');
          if(item.poster) { const poster=mediaPath(e,{src:item.poster});if(poster)video.poster=poster; }
          video.addEventListener('error',()=>{error.hidden=false;});video.src=item.url;figure.append(video);
        } else {
          const holder=node('div',null,'youtube-holder');
          const play=node('button','Spill av YouTube-video','button secondary youtube-play');play.type='button';
          const note=node('p','YouTube lastes først når du trykker på avspilling.','media-note');
          const link=node('a','Åpne på YouTube','text-link');link.href='https://www.youtube.com/watch?v='+item.videoId;link.target='_blank';link.rel='noopener noreferrer';
          play.addEventListener('click',()=>{const frame=node('iframe',null,'youtube-player');frame.title=item.caption||'YouTube-video';frame.src='https://www.youtube-nocookie.com/embed/'+item.videoId+'?autoplay=1';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.style.aspectRatio=item.orientation==='portrait'?'9 / 16':'16 / 9';play.hidden=true;holder.prepend(frame);});
          holder.append(play,note,link);figure.append(holder);
        }
        figure.append(error);const caption=captionText(item);if(caption)figure.append(node('figcaption',caption));grid.append(figure);
      }
    }
    section.loadGallery=load;return section;
  }
  // Festivalårganger har manuell arkivering, uavhengig av vanlige arrangementer.
  const festivalData=window.SMT_HEIMFALL || {};
  const editions=Array.isArray(festivalData.editions)?festivalData.editions:[];
  const activeFestival=editions.find(e=>e.year===festivalData.activeYear);
  const archivedFestivals=editions.filter(e=>e!==activeFestival).map(e=>({...e,isFestival:true}));
  function festivalDate(e) {
    if(e.endDate && e.date.slice(0,7)===e.endDate.slice(0,7)) return Number(e.date.slice(8))+'.–'+dateText(e.endDate);
    return dateText(e.date)+(e.endDate?' – '+dateText(e.endDate):'');
  }
  function festivalPoster(e, past) {
    if(!e.poster && past)return null;
    const figure=node('figure',null,'festival-poster');
    if(e.poster){const img=node('img'),button=node('button',null,'media-image-button');const url=window.SMT_EMBEDDED_MEDIA?.[e.poster]||e.poster;img.alt=e.title+' – festivalplakat';img.loading='lazy';img.decoding='async';button.type='button';button.setAttribute('aria-label','Åpne festivalplakat: '+e.title);button.append(img);button.addEventListener('click',()=>openPhoto([{url,alt:img.alt}],0,button));figure.append(button,node('figcaption','Klikk på plakaten for større visning.'));img.src=url;}
    else {const placeholder=node('div',null,'festival-placeholder');placeholder.append(node('span','HEIMFALL METALLFESTIVAL'),node('p','Festivalplakat kommer'));figure.append(placeholder);}
    return figure;
  }
  function festivalDetails(e,past,today) {
    const block=node('div',null,'festival-details');
    const intro=node('div',null,past?'festival-archive-intro':'festival-intro'), copy=node('div',null,'festival-copy');
    const over=(e.endDate||e.date)<today;
    if(e.lead)for(const text of e.lead.split('\n\n'))copy.append(node('p',text,'lead'));
    if(e.ticketNote)copy.append(node('p',e.ticketNote,'festival-ticket-note'));
    if(e.ageLimit)copy.append(node('p','Aldersgrense: '+e.ageLimit+' år','festival-age'));
    if(!past && !over && e.ticketUrl){const a=node('a','Kjøp billetter ↗\uFE0E','button primary festival-ticket');a.href=e.ticketUrl;a.target='_blank';a.rel='noopener noreferrer';copy.append(a);}
    if(!past && over)copy.append(node('p','Festivalen er avsluttet.','festival-doors'));
    if(e.prices?.length){copy.append(node(past?'h3':'h2',past||over?'Billettpriser (historisk informasjon)':'Billettpriser','festival-price-title'));const dl=priceList(e.prices);dl.classList.add('festival-prices');e.prices.forEach((p,i)=>{if(p.note)dl.children[i].querySelector('dt').append(node('small',p.note));});copy.append(dl);}
    intro.append(copy);const poster=festivalPoster(e,past);if(poster)intro.append(poster);block.append(intro);
    if(e.days?.length){const program=node('section',null,past?'festival-archive-program':'festival-program');program.append(node(past?'h3':'h2','Lineup'));const days=node('div',null,past?'festival-archive-days':'festival-days');
      for(const day of e.days){const section=node('section',null,'festival-day');section.append(node('p',dateText(day.date),'eyebrow'),node(past?'h4':'h3',day.label));if(day.doors)section.append(node('p','Dørene åpner kl. '+day.doors.replace(':','.'),'festival-doors'));const ul=node('ul',null,past?'lineup-list':'festival-bands');for(const band of day.bands||[]){const li=node('li');li.append(node(past?'strong':'h3',band.name));if(band.description)li.append(node('p',band.description));ul.append(li);}section.append(ul);days.append(section);}program.append(days);block.append(program);}
    if(e.guests?.length){const section=node('section',null,'festival-guests');section.append(node(past?'h3':'h2','Spesialgjest'));const ul=node('ul',null,'lineup-list');for(const guest of e.guests){const li=node('li');li.append(node('strong',guest.name));if(guest.description)li.append(node('p',guest.description));ul.append(li);}section.append(ul);block.append(section);}
    for(const extra of e.daytime||[]){const section=node('section',null,'festival-extra');section.append(node('p',dateText(extra.date)+' · Dagtid','eyebrow'),node(past?'h3':'h2',extra.title));for(const text of extra.text.split('\n\n'))section.append(node('p',text));if(extra.time||extra.venue)section.append(node('p',[extra.time?'Kl. '+extra.time:'',extra.venue].filter(Boolean).join(' · '),'festival-doors'));else if(!past&&!over)section.append(node('p','Tidspunkt og sted kommer.','festival-doors'));block.append(section);}
    return block;
  }
  function renderFestival(today){
    const container=document.querySelector('#festival-content');const eyebrow=document.querySelector('#festival-eyebrow');const shortcut=document.querySelector('#festival-shortcut');
    if(!activeFestival){eyebrow.textContent='Heimfall / Sauda';shortcut.textContent='Metallfestival i Sauda';container.replaceChildren(node('p','Informasjon om neste festival kommer.','lead'));return;}
    const dates=festivalDate(activeFestival);eyebrow.textContent=dates+' / Sauda';shortcut.textContent='Metallfestival '+dates;container.replaceChildren(festivalDetails(activeFestival,false,today));
  }
  function eventArticle(e, past, today) {
    const article = node('article',null,past?'event-article archive-body':'event-article content-block');
    if(e.isFestival){article.append(festivalDetails(e,true,today));const gallery=eventGallery(e);if(gallery)article.append(gallery);return article;}
    if(!past) article.append(node('h2',e.title,'event-heading'),node('p',metadata(e),'event-metadata'));
        // Arrangementsplakat – vises både under Arrangement og i arkivet.
    if (e.poster) {
      const url = mediaPath(e, {src: e.poster});

      if (url) {
        const figure = node('figure', null, 'event-poster');
        const button = node('button', null, 'media-image-button');
        button.type = 'button';
        button.setAttribute('aria-label', 'Åpne arrangementsplakat');

        const img = node('img');
        img.alt = 'Arrangementsplakat: ' + e.title;
        img.loading = 'lazy';
        img.decoding = 'async';

        img.addEventListener('error', () => {
          figure.hidden = true;
        });

        button.addEventListener('click', () => {
          openPhoto([{url, alt: img.alt}], 0, button);
        });

        button.append(img);
        figure.append(button);
        article.append(figure);
        img.src = url;
      }
    }if(e.lead) article.append(node('p',e.lead,'lead'));
    if(e.description) article.append(node('p',e.description));
    if(e.lineup?.length) {
      const block=node('section',null,'content-block lineup'); block.append(node('h3','Lineup'));
      const ul=node('ul',null,'lineup-list');
      for(const band of e.lineup){const li=node('li');li.append(node('strong',band.name));if(band.description)li.append(node('p',band.description));ul.append(li);}
      block.append(ul);if(e.lineupNote)block.append(node('p',e.lineupNote));article.append(block);
    }
    if (e.sections?.length) for (const item of e.sections) {
      const block=node('section',null,'content-block');
      if(item.title)block.append(node('h3',item.title));
      if(item.text)block.append(node('p',item.text));
      article.append(block);
    }
    const r=e.registration;
    if(r){
      const closed=past || (r.deadline && r.deadline < today);
      const section=node('section',null,'registration');
      if(r.deadline) section.append(node('p',(closed?'Påmeldingsfrist var ':'Siste frist ')+dateText(r.deadline),'eyebrow'));
      section.append(node('h3',past?'Påmelding (historisk informasjon)':closed?'Påmeldingsfristen er utløpt':'Påmelding'));
      if(r.vipps && !closed){const row=node('div',null,'vipps-row'), num=node('div'),button=node('button','Kopier nummer','button secondary copy-vipps');button.type='button';button.hidden=true;num.append(node('p','Vipps til'),node('strong',r.vipps,'vipps-number'));row.append(num,button);section.append(row);const status=node('p',null,'copy-status');status.setAttribute('role','status');section.append(status);}
      if(r.prices?.length)section.append(priceList(r.prices));
      if(r.instructions && !closed)section.append(node('p',r.instructions));
      if(r.menu)section.append(node('p',r.menu));
      if(r.freeEntry)section.append(node('p',r.freeEntry,'free-entry'));
      article.append(section);
    }
    if(past) { const gallery=eventGallery(e);if(gallery)article.append(gallery); }
    return article;
  }
  let renderedDate;
  function renderEvents() {
    const today=osloDate.format(new Date());
    if(today===renderedDate)return;
    renderedDate=today;
    renderFestival(today);
    const front=document.querySelector('#front-event'), upcoming=document.querySelector('#upcoming-events'), archive=document.querySelector('#archived-events');
    if(!events){const msg='Arrangementsinformasjonen kunne ikke lastes.';front.replaceChildren(node('h2',msg));upcoming.replaceChildren(node('p',msg));archive.replaceChildren(node('p',msg));return;}
    const sorted=[...events].sort((a,b)=>(a.date+'T'+(a.time||'00:00')).localeCompare(b.date+'T'+(b.time||'00:00')));
    const future=sorted.filter(e=>(e.endDate||e.date)>=today), past=[...sorted.filter(e=>(e.endDate||e.date)<today),...archivedFestivals].sort((a,b)=>(b.date+'T'+(b.time||'00:00')).localeCompare(a.date+'T'+(a.time||'00:00')));
    if(viewer.open)viewer.close();stopMedia(archive);
    front.replaceChildren();upcoming.replaceChildren();archive.replaceChildren();
    if(future.length){
      const e=future[0], title=node('h2',e.title);title.id='event-title';
      const link=node('a',null,'event-link'), info=node('div'), arrow=node('span','↗\uFE0E','large-arrow');
      link.href='#arrangement';arrow.setAttribute('aria-hidden','true');
      info.append(title,node('p',metadata(e),'front-event-meta'));
      if(e.summary)info.append(node('p',e.summary,'front-event-summary'));
      link.append(info,arrow);front.append(link);
      const registrationOpen=e.registration && (!e.registration.deadline || e.registration.deadline>=today);
      if(e.registration?.deadline>=today)front.append(node('p','Påmeldingsfrist '+dateText(e.registration.deadline),'event-deadline'));
      const details=node('a',registrationOpen?'Se program og påmelding':'Se arrangementsinformasjon','text-link event-details');details.href='#arrangement';
      const detailArrow=node('span','↗\uFE0E');detailArrow.setAttribute('aria-hidden','true');details.append(detailArrow);front.append(details);
    }
    else{const title=node('h2','Neste metallkveld annonseres snart.');title.id='event-title';front.append(title);}
    if(future.length)for(const e of future)upcoming.append(eventArticle(e,false,today));else upcoming.append(node('p','Nye arrangementer legges ut fortløpende. Følg med!','lead'));
    if(past.length) {
      const years = new Map();
      for(const e of past) {
        const year = e.date.slice(0,4);
        if(!years.has(year)) years.set(year,[]);
        years.get(year).push(e);
      }
      const monthFormat = new Intl.DateTimeFormat('nb-NO',{month:'short',timeZone:'UTC'});
      for(const [year,entries] of years) {
        const group=node('section',null,'archive-year');
        const heading=node('h2',year,'archive-year-title'); heading.id='archive-year-'+year;
        group.setAttribute('aria-labelledby',heading.id); group.append(heading);
        for(const e of entries) {
          const details=node('details',null,'archived-event');
          const summary=node('summary');
          const date=node('time',null,'archive-date'); date.dateTime=e.date;
          const day=node('span',String(Number(e.date.slice(8,10)))+(e.endDate && e.date.slice(0,7)===e.endDate.slice(0,7)&&e.endDate!==e.date?'–'+Number(e.endDate.slice(8,10)):''),'archive-day');
          const month=node('span',monthFormat.format(new Date(e.date+'T00:00:00Z')).replace(/\.$/,''),'archive-month');
          if(day.textContent.includes("–"))day.classList.add("archive-range");date.append(day,month);
          const info=node('span',null,'archive-info');
          info.append(node('strong',e.title,'archive-title'));
          const meta=[e.endDate && e.endDate!==e.date && e.date.slice(0,7)!==e.endDate.slice(0,7)?'Til '+dateText(e.endDate):'',e.time?'kl. '+e.time:'',e.venue].filter(Boolean).join(' · ');
          if(meta)info.append(node('span',meta,'archive-meta'));
          const arrow=node('span',null,'archive-chevron');arrow.setAttribute('aria-hidden','true');
          summary.append(date,info,arrow);details.append(summary,eventArticle(e,true,today));group.append(details);
          details.addEventListener('toggle',()=>{if(details.open)details.querySelector('.event-gallery')?.loadGallery();else stopMedia(details);});
        }
        archive.append(group);
      }
    } else archive.append(node('p','Ingen tidligere arrangementer er lagt inn ennå.','lead'));
    if(navigator.clipboard && window.isSecureContext) document.querySelectorAll('.copy-vipps').forEach(b=>b.hidden=false);
  }
  document.addEventListener('click',async e=>{const button=e.target.closest('.copy-vipps');if(!button)return;const section=button.closest('.registration');const status=section.querySelector('.copy-status');try{await navigator.clipboard.writeText(section.querySelector('.vipps-number').textContent.trim());status.textContent='Vipps-nummeret er kopiert.';}catch{status.textContent='Kunne ikke kopiere automatisk. Marker og kopier nummeret manuelt.';}});
  // Bandoversikten er uavhengig av arrangementsarkivet.
  function renderBands() {
    const directory = document.querySelector('#band-directory');
    const bands = Array.isArray(window.SMTBands) ? window.SMTBands : [];
    if (!directory) return;
    const createList = (entries, historical) => {
      const list = node('ul', null, 'directory-list' + (historical ? ' directory-historical' : ''));
      for (const band of entries) {
        const item = node('li', null, 'directory-band');
        if (band.logo) {
          const img = node('img', null, 'directory-logo');
          img.src = band.logo; img.alt = band.name + ' – logo'; img.loading = 'lazy';
          item.append(img);
        }
        const heading = node(historical ? 'h3' : 'h2', band.name, 'directory-name');
        item.append(heading);
        if (band.description) {
          const text = node('p', band.description, 'directory-description');
          if (band.lang) text.lang = band.lang;
          item.append(text);
        }
        const services = node('div', null, 'directory-links');
        for (const [key, label] of [['spotify', 'Spotify'], ['bandcamp', 'Bandcamp'], ['youtube', 'YouTube']]) {
          if (!band[key]) continue;
          const link = node('a', label + ' ↗\uFE0E', 'directory-link');
          link.href = band[key]; link.target = '_blank'; link.rel = 'noopener noreferrer';
          link.setAttribute('aria-label', band.name + ' på ' + label + ' (åpnes i ny fane)');
          services.append(link);
        }
        if (services.childElementCount) item.append(services);
        list.append(item);
      }
      return list;
    };
    directory.replaceChildren(createList(bands.filter(b => !b.historical), false));
    const historical = bands.filter(b => b.historical);
    if (historical.length) {
      const section = node('section', null, 'directory-history');
      const title = node('h2', 'Historiske band'); title.id = 'historic-bands';
      section.setAttribute('aria-labelledby', title.id);
      section.append(title, createList(historical, true)); directory.append(section);
    }
  }
  renderBands();
  renderEvents();
  setInterval(renderEvents,30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderEvents();});
  window.addEventListener('focus',renderEvents);
  window.addEventListener('hashchange',renderEvents);
  render(true);
})();
