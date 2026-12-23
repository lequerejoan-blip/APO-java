const $ = (tag, texte, classe) => {
  const e = document.createElement(tag);
  if (texte) e.textContent = texte;
  if (classe) e.className = classe;
  return e;
};
const melanger = t => t.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
const contenu = document.getElementById('contenu');
let points = 0, faites = 0, score;

function question(q) {
  const s = $('section');
  s.append($('p', q.q));
  if (q.code) s.append($('pre', q.code));
  const retour = $('div');
  const noter = ok => { faites++; if (ok) points++; score.textContent = `Score : ${points} / ${faites}`; };
  if (q.choix && q.n) {
    s.append($('p', 'Plusieurs réponses possibles.'));
    const bs = melanger(q.choix.map((t, i) => ({ t, ok: i < q.n }))).map(c => {
      const b = $('button', c.t, 'choix');
      b.onclick = () => b.classList.toggle('coche');
      return { b, ok: c.ok };
    });
    const v = $('button', 'Valider');
    v.onclick = () => {
      const bon = bs.every(x => x.b.classList.contains('coche') === x.ok);
      bs.forEach(x => { x.b.disabled = true; if (x.ok) x.b.classList.add('juste'); else if (x.b.classList.contains('coche')) x.b.classList.add('faux'); });
      v.remove();
      retour.append($('p', (bon ? 'Bonne réponse. ' : 'Raté. ') + q.exp));
      noter(bon);
    };
    s.append(...bs.map(x => x.b), v);
  } else if (q.choix) {
    const boutons = melanger(q.choix.map((texte, i) => ({ texte, ok: i === 0 }))).map(c => {
      const b = $('button', c.texte, 'choix');
      b.onclick = () => {
        boutons.forEach(x => x.b.disabled = true);
        boutons.filter(x => x.ok).forEach(x => x.b.classList.add('juste'));
        if (!c.ok) b.classList.add('faux');
        retour.append($('p', (c.ok ? 'Bonne réponse. ' : 'Raté. ') + q.exp));
        noter(c.ok);
      };
      return { b, ok: c.ok };
    });
    s.append(...boutons.map(x => x.b));
  } else {
    const zone = $('textarea');
    zone.placeholder = 'Écris ton code ici avant de voir la correction';
    zone.spellcheck = false;
    const voir = $('button', 'Voir la correction');
    voir.onclick = () => {
      voir.remove();
      const oui = $('button', "J'avais juste"), non = $('button', "J'avais faux");
      [[oui, true], [non, false]].forEach(([b, ok]) => b.onclick = () => { oui.disabled = non.disabled = true; b.className = ok ? 'juste' : 'faux'; noter(ok); });
      retour.append($('pre', q.corrige), $('p', q.exp), oui, ' ', non);
    };
    s.append(zone, voir);
  }
  s.append(retour);
  return s;
}

function afficher(titre, fiche, questions) {
  points = faites = 0;
  score = $('p', 'Score : 0 / 0');
  contenu.replaceChildren($('h2', titre));
  if (fiche) {
    const d = $('details');
    d.open = !questions.length;
    d.append($('summary', 'Fiche de cours'), ...fiche.map(([t, x, code]) => { const s = $('section'); s.append($('h3', t), $('p', x)); if (code) s.append($('pre', code)); return s; }));
    contenu.append(d);
  }
  if (questions.length) contenu.append(score, ...questions.map(question));
}

const onglets = CHAPITRES.map(c => [c.titre, () => afficher(c.titre, c.fiche, c.questions)]);
onglets.push(['Entraînement', () => {
  afficher('QCM blanc (20 questions)', null, melanger(CHAPITRES.flatMap(c => c.questions).filter(q => q.choix)).slice(0, 20));
  const b = $('button', 'Nouveau tirage');
  b.onclick = () => onglets.at(-1)[1]();
  contenu.append(b);
}]);
const nav = document.getElementById('onglets');
onglets.forEach(([nom, ouvrir]) => {
  const b = $('button', nom);
  b.onclick = () => { [...nav.children].forEach(x => x.classList.toggle('actif', x === b)); ouvrir(); };
  nav.append(b);
});
nav.firstChild.click();
