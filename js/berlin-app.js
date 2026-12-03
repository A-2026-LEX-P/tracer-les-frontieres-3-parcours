(() => {
 const days = window.berlinDays || [];
 const nav = document.getElementById("berlin-day-nav");
 const content = document.getElementById("berlin-day-content");
 const progressLabel = document.getElementById("berlin-progress-label");
 const progressFill = document.getElementById("berlin-progress-fill");
 const key = (d,a) => `frontieres-berlin-d${d}-a${a}`;
 let current = 0;
 const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const saved = k => localStorage.getItem(k) || "";
 const store = (k,v) => { localStorage.setItem(k,v); updateProgress(); };
 function updateProgress(){
   let n=0; for(let d=0;d<days.length;d++) for(let a=0;a<4;a++) if(saved(key(d+1,a+1)).trim()) n++;
   progressLabel.textContent = `${n} / ${days.length*4} travaux enregistrés`;
   progressFill.style.width = `${100*n/(days.length*4)}%`;
 }
 function renderNav(){
   nav.innerHTML = days.map((d,i)=>`<button type="button" data-day="${i}" ${i===current?'aria-current="step"':''}>Jour ${i+1}<br><small>${esc(d.title)}</small></button>`).join("");
   nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{current=Number(b.dataset.day);render();}));
 }
 function imgMarkup(im){
   return `<figure><img src="${esc(im.src)}" alt="${esc(im.caption||"Document historique")}" data-zoom="${esc(im.src)}" data-alt="${esc(im.caption||"Document historique")}" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><figcaption>${esc(im.caption||"")}</figcaption><figcaption hidden>Image à ajouter : <code>${esc(im.src)}</code></figcaption></figure>`;
 }
 function docMarkup(doc){
   return `<article class="berlin-doc"><h3>${esc(doc.title)}</h3><p>${esc(doc.desc||"")}</p>${(doc.images||[]).map(imgMarkup).join("")}${doc.text?`<div class="document-text">${doc.text}</div>`:""}${doc.definitions?`<div class="berlin-definitions"><h4>Vocabulaire</h4><ul>${doc.definitions.map(x=>`<li><strong>${esc(x[0])}</strong> : ${esc(x[1])}</li>`).join("")}</ul></div>`:""}${doc.source?`<p><em>${esc(doc.source)}</em></p>`:""}</article>`;
 }
 function activityMarkup(a,d,i){
   const k=key(d+1,i+1);
   return `<article class="berlin-activity"><p class="eyebrow">ACTIVITÉ ${i+1}</p><h3>${esc(a.title)}</h3><p>${esc(a.prompt)}</p><label for="answer-${d}-${i}">Votre réponse</label><textarea id="answer-${d}-${i}" data-save="${k}" placeholder="Rédigez votre réponse ici…">${esc(saved(k))}</textarea>${a.help?`<details class="berlin-help"><summary>Afficher une aide</summary><p>${esc(a.help)}</p></details>`:""}<details><summary>Afficher une proposition de réponse</summary><div class="berlin-feedback">${esc(a.proposal)}</div></details><details><summary>Comprendre la réponse : explication</summary><div class="berlin-feedback">${esc(a.explanation)}</div></details></article>`;
 }
 function renderArchive(a){
   return `<aside class="archive-strip"><div><strong>${esc(a.title)}</strong><p>${esc(a.caption)}</p></div><img src="${esc(a.src)}" alt="${esc(a.caption)}" data-zoom="${esc(a.src)}" data-alt="${esc(a.caption)}" onerror="this.style.display='none'"></aside>`;
 }
 function renderOral(){
   const k="frontieres-berlin-oral";
   return `<section class="berlin-oral"><p class="eyebrow">PRÉPARATION FACULTATIVE · 30 MIN</p><h2>Préparer la présentation orale</h2><ol><li>5 min : relire les cinq synthèses et sélectionner les idées essentielles.</li><li>10 min : organiser la présentation — contexte, objectifs de Berlin, règles adoptées, tracés progressifs et conséquences.</li><li>10 min : préparer un support visuel à partir du corpus (carte annotée, frise ou schéma).</li><li>5 min : répartir les prises de parole et répéter.</li></ol><p><strong>Question du groupe :</strong> La conférence de Berlin est-elle le partage de l’Afrique ou le point de départ d’un processus de partage ?</p><label for="oral-notes">Notes de préparation</label><textarea id="oral-notes" data-save="${k}" placeholder="Organisation, idées essentielles, répartition de la parole…">${esc(saved(k))}</textarea></section>`;
 }
 function render(){
   const d=days[current]; renderNav();
   const docs=d.docs.map(docMarkup).join("");
   const acts=d.activities.map((a,i)=>activityMarkup(a,current,i)).join("");
   const sk=key(current+1,4);
   content.innerHTML=`<div class="day-content"><p class="eyebrow">JOUR ${current+1} · 15 À 20 MINUTES</p><h2>${esc(d.title)}</h2><p class="doc-bundle-note">Prenez connaissance des deux documents avant de commencer les activités. Les pièces réunies dans un dossier constituent un même document de travail.</p><div class="berlin-doc-grid">${docs}</div>${d.archive?renderArchive(d.archive):""}<h2>Les activités</h2>${acts}<section class="berlin-synthesis"><p class="eyebrow">À RETENIR</p><h3>${esc(d.synthesis.title)}</h3><p>${esc(d.synthesis.prompt)}</p><p><strong>Quelques mots-clés :</strong> ${esc(d.synthesis.keywords)}</p><label for="synthesis-${current}">Votre synthèse</label><textarea id="synthesis-${current}" data-save="${sk}" placeholder="Rédigez votre synthèse avec vos propres mots…">${esc(saved(sk))}</textarea><p class="doc-bundle-note">La synthèse sera reprise et discutée lors de la restitution orale ; aucune correction automatique n’est proposée ici.</p></section><div class="berlin-actions"><button type="button" id="berlin-prev" ${current===0?"disabled":""}>← Journée précédente</button><button type="button" class="primary" id="berlin-next">${current===days.length-1?"Terminer le parcours":"Journée suivante →"}</button></div>${current===days.length-1?renderOral():""}</div>`;
   content.querySelectorAll("textarea[data-save]").forEach(t=>t.addEventListener("input",()=>store(t.dataset.save,t.value)));
   document.getElementById("berlin-prev").addEventListener("click",()=>{if(current>0){current--;render();window.location.hash="journees";}});
   document.getElementById("berlin-next").addEventListener("click",()=>{if(current<days.length-1){current++;render();window.location.hash="journees";}else{document.querySelector(".berlin-oral")?.scrollIntoView({behavior:"smooth"});}});
   content.querySelectorAll("img[data-zoom]").forEach(im=>im.addEventListener("click",()=>openLightbox(im.dataset.zoom,im.dataset.alt)));
   updateProgress();
 }
 function openLightbox(src,alt){
   const box=document.getElementById("berlin-lightbox"), image=document.getElementById("berlin-lightbox-image");
   image.src=src;image.alt=alt||"Document agrandi";box.classList.add("open");
 }
 function closeLightbox(){document.getElementById("berlin-lightbox").classList.remove("open");}
 document.getElementById("berlin-lightbox-close").addEventListener("click",closeLightbox);
 document.getElementById("berlin-lightbox").addEventListener("click",e=>{if(e.target.id==="berlin-lightbox")closeLightbox();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
 render(); updateProgress();
})();