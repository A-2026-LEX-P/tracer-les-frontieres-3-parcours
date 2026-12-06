(() => {
  const data = window.LIMES_DATA;
  if (!data) return;
  const nav = document.getElementById("day-nav");
  const content = document.getElementById("day-content");
  const progressValue = document.getElementById("progress-value");
  const progressBar = document.getElementById("progress-bar");
  const progressDetail = document.getElementById("progress-detail");
  const total = data.days.length * 4;
  const storageKey = data.storageKey || "hggsp-limes-v1";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) { state = {}; }
  let current = Math.min(Number(state.currentDay || 0), data.days.length - 1);

  const key = (day, field) => `d${day}-${field}`;
  const get = (k) => state[k] || "";
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const save = () => { state.currentDay = current; localStorage.setItem(storageKey, JSON.stringify(state)); updateProgress(); renderNav(); };
  const completed = (day, field) => get(key(day, field)).trim().length > 0;
  function updateProgress() {
    let count = 0;
    data.days.forEach((_, i) => { ["a0","a1","a2","synthesis"].forEach(f => { if (completed(i,f)) count++; }); });
    const pct = Math.round(count / total * 100);
    progressValue.textContent = pct + " %"; progressBar.style.width = pct + "%";
    progressDetail.textContent = `${count} activité${count>1?"s":""} sur ${total} renseignée${count>1?"s":""}`;
  }
  function renderNav() {
    nav.innerHTML = data.days.map((d,i) => `<button class="day-nav-item ${i===current?"active":""}" data-day="${i}"><span class="day-nav-index">0${i+1}</span><span class="day-nav-title">${escapeHtml(d.title)}</span><span class="day-status">${["a0","a1","a2","synthesis"].every(f=>completed(i,f))?"✓":"·"}</span></button>`).join("");
    nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { current = Number(b.dataset.day); save(); renderDay(); }));
  }
  function renderDocs(day) {
    return `<div class="documents">${day.docs.map((doc,i) => `<article class="document-card"><div class="document-heading"><span class="doc-label">${escapeHtml(doc.title)}</span><p>${escapeHtml(doc.description)}</p></div>${doc.text ? `<div class="document-text">${escapeHtml(doc.text)}</div>` : ""}<div class="doc-images">${(doc.images || []).map(src => `<figure><button class="image-zoom" type="button" aria-label="Agrandir le document : ${escapeHtml(doc.title)}"><img src="public/images/${encodeURIComponent(src)}" alt="${escapeHtml(doc.description)}" loading="lazy" onerror="this.closest('figure').classList.add('image-missing');this.style.display='none';this.closest('figure').querySelector('figcaption').hidden=false"><span class="zoom-label">Cliquer pour agrandir</span></button><figcaption hidden>Ajoutez le fichier <code>public/images/${escapeHtml(src)}</code></figcaption></figure>`).join("")}</div>${doc.source ? `<p class="document-source"><em>${escapeHtml(doc.source)}</em></p>` : ""}</article>`).join("")}</div>`;
  }
  
  function renderIntro(day) {
    const intro = day.intro;
    if (!intro) return "";

    return `
      <article class="press-article">
        <p class="press-label">${escapeHtml(intro.label)}</p>
        <h2 class="press-title">${escapeHtml(intro.title)}</h2>
        <p class="press-subtitle">${escapeHtml(intro.subtitle)}</p>

        <div class="press-sections">
          ${intro.sections.map(section => `
            <section class="press-section">
              ${section.heading
                ? `<h3 class="${section.heading === "Plus de 700" ? "press-number" : ""}">${escapeHtml(section.heading)}</h3>`
                : ""}
              <p>${escapeHtml(section.text)}</p>
              ${section.image ? `
                <figure class="press-figure">
                  <button class="image-zoom" type="button"
                    aria-label="Agrandir la photographie">
                    <img
                      src="public/images/${encodeURIComponent(section.image)}"
                      alt="${escapeHtml(section.caption || intro.title)}"
                      loading="lazy"
                      onerror="this.closest('figure').classList.add('image-missing');this.style.display='none';this.closest('figure').querySelector('figcaption').hidden=false">
                    <span class="zoom-label">Cliquer pour agrandir</span>
                  </button>
                  <figcaption>
                    ${escapeHtml(section.caption || "")}
                    <span class="missing-file" hidden>
                      Fichier à ajouter :
                      <code>public/images/${escapeHtml(section.image)}</code>
                    </span>
                  </figcaption>
                </figure>
              ` : ""}
            </section>
          `).join("")}
        </div>
      </article>
    `;
  }
  function renderActivity(day, i) {
    const field = `a${i}`, k = key(current, field), value = escapeHtml(get(k));
    const chronology = day.activities[i].chronology ? `<div class="chronology-box"><p class="chronology-title">Repères chronologiques à remettre dans l’ordre</p><p class="chronology-instruction">Ces étapes sont présentées dans le désordre. Classez-les de la plus ancienne à la plus récente dans votre réponse.</p><ol class="chronology-list">${day.activities[i].chronology.map(item => `<li><b>${escapeHtml(item.label)}</b><span>${escapeHtml(item.date)}</span></li>`).join("")}</ol></div>` : "";
    return `<article class="activity-card"><div class="activity-top"><span>ACTIVITÉ 0${i+1}</span><span class="activity-check">${completed(current,field)?"Renseignée":"À compléter"}</span></div><h3>${escapeHtml(day.activities[i].title)}</h3><p>${escapeHtml(day.activities[i].prompt)}</p>${chronology}<details class="help"><summary>Afficher une aide (facultatif)</summary><p>${escapeHtml(day.activities[i].hint)}</p></details><label class="sr-only" for="${k}">Votre réponse à l’activité ${i+1}</label><textarea id="${k}" data-field="${field}" rows="4" placeholder="${escapeHtml(day.activities[i].placeholder)}">${value}</textarea><p class="save-hint">Votre réponse est enregistrée automatiquement sur cet appareil.</p><div class="feedback-panel"><details class="feedback-detail"><summary>Afficher une proposition de réponse</summary><div class="feedback-body"><p>${escapeHtml(day.activities[i].proposal)}</p><p class="feedback-caution">Cette proposition est un exemple de réponse possible, pas un modèle à recopier mot pour mot.</p></div></details><details class="feedback-detail"><summary>Comprendre la réponse : explication</summary><div class="feedback-body"><p>${escapeHtml(day.activities[i].explanation)}</p></div></details></div></article>`;
  }
  function renderDay() {
    const day = data.days[current];
    content.innerHTML = `<div class="day-kicker">JOUR 0${current+1} · ENQUÊTE</div><h2>${escapeHtml(day.title)}</h2><p class="day-question">${escapeHtml(day.question)}</p>${current === 0 ? renderIntro(day) : ""}${renderDocs(day)}<div class="activities-heading"><p class="eyebrow">À vous de travailler</p><h3>Trois activités pour analyser les documents</h3></div>${day.activities.map((_,i)=>renderActivity(day,i)).join("")}<section class="synthesis-card"><p class="eyebrow">Votre trace écrite</p><h3>${escapeHtml(day.synthesis.title)}</h3><p>${escapeHtml(day.synthesis.prompt)}</p><p class="keyword-line"><b>Mots-clés possibles :</b> ${escapeHtml(day.synthesis.keywords)}</p><label class="sr-only" for="synthesis">Votre synthèse rédigée</label><textarea id="synthesis" data-field="synthesis" rows="5" placeholder="Rédigez votre synthèse avec vos propres mots...">${escapeHtml(get(key(current,"synthesis")))}</textarea><p class="save-hint">La synthèse est enregistrée automatiquement sur cet appareil.</p></section><div class="day-controls"><button class="secondary-button" id="prev-day" ${current===0?"disabled":""}>← Jour précédent</button><button class="primary-button" id="next-day">${current===data.days.length-1?"Terminer le parcours":"Jour suivant →"}</button></div>${current===data.days.length-1 ? `<section class="oral-prep"><p class="eyebrow">Jour 6 · 30 minutes</p><h3>Préparer votre restitution orale</h3><p>Relisez vos cinq synthèses et préparez une présentation collective répondant à la question : <b>${escapeHtml(data.oral ? data.oral.question : "Le limes est-il seulement une frontière destinée à protéger l’Empire ?")}</b></p><ol>${(data.oral ? data.oral.steps : [["5 min","Relire les synthèses et sélectionner les idées essentielles."],["10 min","Organiser l’exposé et sélectionner les arguments."],["10 min","Préparer un support visuel et répartir la parole."],["5 min","Répéter et vérifier que chacun intervient."]]).map(step => `<li><b>${escapeHtml(step[0])}</b> — ${escapeHtml(step[1])}</li>`).join("")}</ol><label class="sr-only" for="prep">Votre plan de restitution</label><textarea id="prep" data-field="prep" rows="5" placeholder="Notez ici votre plan, les idées retenues et la répartition de la parole...">${escapeHtml(get(key(current,"prep")))}</textarea><p class="save-hint">Votre préparation est enregistrée automatiquement sur cet appareil.</p></section>` : ``}<p class="privacy-note">Les réponses restent dans le stockage local de ce navigateur. Elles ne sont pas envoyées à votre enseignant.</p>`;
    content.querySelectorAll(".image-zoom").forEach(button => button.addEventListener("click", () => {
      const img = button.querySelector("img");
      if (!img || !img.getAttribute("src") || img.style.display === "none") return;
      const overlay = document.createElement("div"); overlay.className = "image-lightbox";
      overlay.innerHTML = `<button type="button" class="lightbox-close" aria-label="Fermer">×</button><img src="${img.getAttribute("src")}" alt="${escapeHtml(img.alt)}"><p>${escapeHtml(img.alt)} · Cliquer en dehors de l’image ou appuyer sur Échap pour fermer</p>`;
      document.body.appendChild(overlay);
      const close = () => { overlay.remove(); document.removeEventListener("keydown", onKey); };
      const onKey = e => { if (e.key === "Escape") close(); };
      overlay.addEventListener("click", e => { if (e.target === overlay || e.target.closest(".lightbox-close")) close(); });
      document.addEventListener("keydown", onKey);
    }));
    content.querySelectorAll("textarea").forEach(el => el.addEventListener("input", () => { state[key(current,el.dataset.field)] = el.value; save(); const card=el.closest(".activity-card"); if(card){const status=card.querySelector(".activity-check"); status.textContent=el.value.trim()?"Renseignée":"À compléter";}}));
    document.getElementById("prev-day").addEventListener("click",()=>{if(current>0){current--;save();renderDay();window.scrollTo({top:0,behavior:"smooth"});}});
    document.getElementById("next-day").addEventListener("click",()=>{if(current<data.days.length-1){current++;save();renderDay();window.scrollTo({top:0,behavior:"smooth"});}else{content.querySelector(".privacy-note").textContent="Vous avez parcouru les cinq journées. Relisez vos synthèses pour préparer votre restitution orale.";content.querySelector(".privacy-note").classList.add("completion-note");}});
  }
  renderNav(); renderDay(); updateProgress();
})();
