/* Startseite: Lernplan bis zur Prüfung am 14.12. */
(function () {
  const PRUEFUNG = new Date(2026, 11, 14);
  const ERLEDIGT = [1, 2, 3];
  const GRUENDLICH = [2, 3, 4, 5, 6, 7, 11, 13, 14, 15, 16, 17, 19, 22];
  const SCHNELL = [1, 8, 9, 10, 12, 18, 20, 21, 23, 25, 26, 27];
  const PLAN = [
    { d: "bis 01.12.", k: [1, 2, 3], fertig: true },
    { d: "02.12.", k: [4] },
    { d: "03.12.", k: [5, 6] },
    { d: "04.12.", k: [7, 8] },
    { d: "05.12.", k: [9, 10] },
    { d: "06.12.", k: [11, 12] },
    { d: "07.12.", k: [13, 14] },
    { d: "08.12.", k: [15, 16] },
    { d: "09.12.", k: [17, 18] },
    { d: "10.12.", k: [19, 20] },
    { d: "11.12.", k: [21, 22] },
    { d: "12.12.", k: [23, 25, 26, 27] },
    { d: "13.12.", t: "Probeklausur in 90 Minuten, danach nur deine Fehler wiederholen. Abends frei." },
    { d: "14.12.", t: "Prüfung", pruefung: true }
  ];
  const RECHNUNGEN = [
    [[8, 9], "Optimum: MU1 ÷ P1 = MU2 ÷ P2"],
    [[10], "VMPL = P × MPL, einstellen bis VMPL = Lohn"],
    [[18], "Durchschnittssteuersatz = Steuerschuld ÷ Einkommen, Grenzsteuersatz = Steuer auf den nächsten Euro"],
    [[21], "NS = BIP − C − G, offen: I = NS + KI"],
    [[23], "Multiplikator = 1 ÷ (1 − MPC)"],
    [[25], "M × V = P × Y"],
    [[1, 12, 20, 26, 27], "keine nennenswerten Rechnungen, Karteikarten reichen"]
  ];

  const store = {
    get() { try { return JSON.parse(localStorage.getItem("noeko-plan") || "{}"); } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem("noeko-plan", JSON.stringify(v)); } catch (e) { /* ohne Speicher weiter */ } }
  };

  function kap(nr) { return window.KAPITEL.find(c => c.nr === nr); }
  function link(nr, a) {
    const c = kap(nr);
    if (!c) return "";
    const ok = ERLEDIGT.includes(nr) ? `<em>erledigt</em>` : "";
    return `<a class="st-kap${a ? " st-a" : ""}" href="#${c.id}"><b>${c.nr}</b><span>${c.title}</span>${ok}</a>`;
  }
  function heute() {
    const n = new Date();
    return String(n.getDate()).padStart(2, "0") + "." + String(n.getMonth() + 1).padStart(2, "0") + ".";
  }

  window.renderStart = function (main) {
    const done = store.get();
    const tage = Math.ceil((PRUEFUNG - new Date(new Date().toDateString())) / 86400000);
    const h = heute();
    document.title = "Lernplan, Nachhaltige Ökonomie";

    const zeilen = PLAN.map((p, i) => {
      const fertig = p.fertig || done["t" + i];
      const inhalt = p.k ? p.k.map(nr => link(nr, GRUENDLICH.includes(nr))).join("") : `<p class="st-text">${p.t}</p>`;
      const box = p.pruefung ? "<span></span>" : `<label class="st-check"><input type="checkbox" data-plan="t${i}"${fertig ? " checked" : ""}${p.fertig ? " disabled" : ""}><span class="box"></span></label>`;
      return `<li class="${p.d === h ? "st-heute" : ""}${fertig ? " st-fertig" : ""}${p.pruefung ? " st-pruefung" : ""}">${box}<time>${p.d}${p.d === h ? "<small>heute</small>" : ""}</time><div class="st-inhalt">${inhalt}</div></li>`;
    }).join("");

    main.innerHTML = `
      <header class="kopf">
        <p class="kontext">Prüfung am 14. Dezember${tage > 0 ? `, noch ${tage} ${tage === 1 ? "Tag" : "Tage"}` : ""}</p>
        <h1>Lernplan</h1>
      </header>

      <div class="st-gruppen">
        <section class="st-gruppe">
          <h2>Gründlich</h2>
          <p class="st-hint">Rechenwege aufschreiben, Diagramme zeichnen, Fehler notieren. Diese Kapitel liefern die Rechenaufgaben aus Teil 1 und fast alle Wahlfragen.</p>
          <div class="st-liste">${GRUENDLICH.map(nr => link(nr, true)).join("")}</div>
        </section>
        <section class="st-gruppe">
          <h2>Schnell</h2>
          <p class="st-hint">Karteikarten, Mindmap und nur die Rechenaufgaben der Frageliste. Etwa 20 bis 30 Minuten pro Kapitel.</p>
          <div class="st-liste">${SCHNELL.map(nr => link(nr, false)).join("")}</div>
          <details class="st-mehr">
            <summary>Rechnungen der schnellen Kapitel</summary>
            <table>
              <tbody>${RECHNUNGEN.map(r => `<tr><th>${r[0].join(", ")}</th><td>${r[1]}</td></tr>`).join("")}</tbody>
            </table>
          </details>
        </section>
      </div>

      <section class="st-plan">
        <div class="fkopf"><h2>Zeitplan</h2><p>Jeden Tag zusätzlich 20 Minuten Karteikarten, quer durch alle Kapitel.</p></div>
        <ol>${zeilen}</ol>
        <p class="st-verzug">Bei Verzug zuerst schnelle Kapitel streichen, in dieser Reihenfolge: 27, 21, 20, 18, 12, 9, 8. Gründliche Kapitel nie streichen.</p>
      </section>`;

    main.querySelectorAll("[data-plan]").forEach(el => el.addEventListener("change", e => {
      const v = store.get(), id = e.target.dataset.plan;
      if (e.target.checked) v[id] = 1; else delete v[id];
      store.set(v);
      e.target.closest("li").classList.toggle("st-fertig", e.target.checked);
    }));
    window.scrollTo(0, 0);
  };
})();
