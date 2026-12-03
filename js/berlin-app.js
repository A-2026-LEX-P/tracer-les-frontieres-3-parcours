(() => {
  const days = window.berlinDays || [];
  const nav = document.getElementById("day-nav");
  const content = document.getElementById("day-content");
  const progressLabel = document.getElementById("progress-label");
  const progressFill = document.getElementById("progress-fill");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  let currentDay = 0;
  const totalTasks = days.length * 4;
  const storageKey = "frontieres-berlin-v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) { saved = {}; }

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
  const keyFor = (day, item) => `d${day}-a${item}`;
  const getValue = (key) => saved[key] || "";
  const saveValue = (key, value) => {
    saved[key] = value;
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch (_) {}
    updateProgress();
  };
  const completed = () => Object.values(saved).filter(v => typeof v === "string" && v.trim().length > 0).length;
  function updateProgress() {
    const count = Math.min(completed(), totalTasks);
    progressLabel.textContent = `${count} / ${totalTasks} réponses commencées`;
    progressFill.style.width = `${totalTasks ? count / totalTasks * 100 : 0}%`;
    nav.querySelectorAll(".day-nav-item").forEach((button, i) => {
      const n = [1,2,3,4].filter(a => getValue(keyFor(i+1,a)).trim()).length;
      const mark = button.querySelector(".nav-status");
      if (mark) mark.textContent = n === 4 ? "✓" : `${n}/4`;
    });
  }
  function renderNav() {
    nav.innerHTML = days.map((day, i) => `
      <button type="button" class="day-nav-item ${i === currentDay ? "active" : ""}" data-day="${i}">
        <span class="nav-number">JOUR ${day.number}</span><span>${esc(["Comprendre","Négocier","Encadrer","Tracer","Nuancer"][i])}</span>
        <span class="nav-status" style="float:right;font-size:10px"></span>
      </button>`).join("");
    nav.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
      currentDay = Number(button.dataset.day); render();
    }));
    updateProgress();
  }
  function renderDocument(doc, i) {
    const images = doc.images.map((src, j) => `
      <button type="button" class="doc-image-button" data-image="${esc(src)}" aria-label="Agrandir l’image du document ${i+1}">
        <img src="${esc(src)}" alt="${esc(doc.title)}" loading="lazy"
          onerror="this.parentElement.outerHTML='<div class=&quot;missing-image&quot;>Image à ajouter : ${esc(src)}</div>'">
      </button>`).join("");
    return `<article class="document-card"><div class="document-label">DOCUMENT ${i+1}</div><h3>${esc(doc.title)}</h3><p>${esc(doc.description)}</p>${images}</article>`;
  }
  function renderActivity(activity, dayNo, index) {
    const key = keyFor(dayNo, index+1);
    return `<article class="activity-card">
      <div class="activity-label">Activité ${index+1}</div>
      <h3>${esc(activity.title)}</h3><p>${esc(activity.prompt)}</p>
      <textarea class="answer-area" data-key="${key}" aria-label="Votre réponse à ${esc(activity.title)}" placeholder="Rédigez votre réponse ici…">${esc(getValue(key))}</textarea>
      <div class="save-note">Votre réponse est enregistrée automatiquement sur cet appareil.</div>
      <details class="support-details"><summary>Besoin d’un coup de pouce ?</summary><p>${esc(activity.help)}</p></details>
      <details class="support-details"><summary>Afficher une proposition de réponse</summary><p>${esc(activity.proposal)}</p></details>
      <details class="support-details"><summary>Comprendre la réponse : explication</summary><p>${esc(activity.explanation)}</p></details>
    </article>`;
  }
  function renderSynthesis(synthesis, dayNo) {
    const key = keyFor(dayNo, 4);
    return `<article class="synthesis-card">
      <div class="activity-label">Votre synthèse · à rédiger</div>
      <h3>${esc(synthesis.title)}</h3><p>${esc(synthesis.prompt)}</p>
      <div class="keywords">${synthesis.keywords.map(word => `<span>${esc(word)}</span>`).join("")}</div>
      <textarea class="answer-area" data-key="${key}" aria-label="Votre synthèse" placeholder="Rédigez votre synthèse en 4 à 5 lignes…">${esc(getValue(key))}</textarea>
      <div class="save-note">La synthèse est conservée sur cet appareil. Elle sera reprise et discutée lors de la restitution orale ; aucune correction automatique n’est proposée.</div>
    </article>`;
  }
  function oralPrep() {
    const key = "oral-preparation";
    const prompt = "La conférence de Berlin est-elle le partage de l’Afrique ou le point de départ d’un processus de partage ?";
    return `<section class="oral-prep">
      <p class="activity-label">Étape facultative · 30 min</p><h2>Préparer la présentation orale</h2>
      <ol><li><strong>5 min :</strong> relisez vos cinq synthèses et sélectionnez les idées essentielles.</li>
      <li><strong>10 min :</strong> organisez votre exposé : contexte, objectifs de la conférence, règles adoptées, tracé progressif des frontières et conséquences de la colonisation.</li>
      <li><strong>10 min :</strong> préparez un support visuel à partir des documents (carte annotée, frise ou schéma).</li>
      <li><strong>5 min :</strong> répartissez les prises de parole et répétez.</li></ol>
      <p><strong>Question du groupe :</strong> ${prompt}</p>
      <textarea class="answer-area" data-key="${key}" placeholder="Notez ici votre plan, les idées à défendre et la répartition des rôles…">${esc(getValue(key))}</textarea>
      <div class="save-note">Vos notes sont enregistrées sur cet appareil.</div>
    </section>`;
  }
  function render() {
    const day = days[currentDay];
    renderNav();
    content.innerHTML = `
      <header class="day-heading">
        <div class="eyebrow">JOUR ${day.number} · ${esc(day.duration)}</div>
        <h2>${esc(day.title)}</h2>
        <p>Étudiez les deux documents, réalisez les trois activités, puis rédigez votre synthèse.</p>
      </header>
      <div class="documents-grid">${day.documents.map(renderDocument).join("")}</div>
      <section><div class="section-kicker">À vous de travailler</div>${day.activities.map((a,i) => renderActivity(a, day.number, i)).join("")}
      ${renderSynthesis(day.synthesis, day.number)}</section>
      <div class="day-actions">
        <button type="button" id="previous-day" ${currentDay === 0 ? "disabled" : ""}>← Journée précédente</button>
        <button type="button" id="next-day" ${currentDay === days.length-1 ? "disabled" : ""}>Journée suivante →</button>
      </div>
      ${currentDay === days.length-1 ? oralPrep() : ""}
    `;
    content.querySelectorAll("textarea[data-key]").forEach(area => {
      area.addEventListener("input", () => saveValue(area.dataset.key, area.value));
    });
    content.querySelectorAll(".doc-image-button").forEach(button => button.addEventListener("click", () => {
      lightboxImage.src = button.dataset.image;
      lightboxImage.alt = button.querySelector("img")?.alt || "Document agrandi";
      lightbox.classList.add("open");
    }));
    document.getElementById("previous-day").addEventListener("click", () => { if (currentDay > 0) { currentDay--; render(); window.scrollTo({top: document.getElementById("journees").offsetTop, behavior:"smooth"}); }});
    document.getElementById("next-day").addEventListener("click", () => { if (currentDay < days.length-1) { currentDay++; render(); window.scrollTo({top: document.getElementById("journees").offsetTop, behavior:"smooth"}); }});
    nav.querySelectorAll(".day-nav-item").forEach((b,i) => b.classList.toggle("active", i === currentDay));
    updateProgress();
  }
  function closeLightbox() { lightbox.classList.remove("open"); lightboxImage.src = ""; }
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
  render();
})();