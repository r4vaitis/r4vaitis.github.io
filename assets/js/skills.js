// LD12. Saugome tik įgūdžių būsenas; XP ir pasiekimus perskaičiuojame.
const states = ['Planuojama', 'Mokomasi', 'Atlikta'];
const skills = [
  {name:'HTML struktūra', xp:20, state:'Planuojama'},
  {name:'CSS stiliai', xp:30, state:'Planuojama'},
  {name:'SQL užklausos', xp:50, state:'Planuojama'},
  {name:'MATLAB grafikai', xp:50, state:'Planuojama'},
  {name:'JavaScript formos', xp:60, state:'Planuojama'},
  {name:'Duomenų analizė', xp:70, state:'Planuojama'},
  {name:'Modelio mokymas', xp:80, state:'Planuojama'}
];
const key = 'tomas-cv-ld12-v1';
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved) && saved.length === skills.length && saved.every(s => states.includes(s)))
      skills.forEach((skill,i) => skill.state = saved[i]);
  } catch { /* Be saugyklos lenta vis tiek veikia. */ }
}
function drawBoard() {
  const board = document.querySelector('#board');
  board.replaceChildren();
  for (const state of states) {
    const column = document.createElement('div');
    column.className = 'block';
    const title = document.createElement('h3');
    title.textContent = state;
    column.append(title);
    for (const skill of skills.filter(s => s.state === state)) {
      const card = document.createElement('article');
      const name = document.createElement('strong');
      name.textContent = skill.name + ' · ' + skill.xp + ' XP';
      const select = document.createElement('select');
      select.id = 'skill-' + skills.indexOf(skill);
      select.setAttribute('aria-label', skill.name + ': būsena');
      for (const option of states) select.add(new Option(option, option));
      select.value = state;
      select.addEventListener('change', () => {
        skill.state = select.value;
        try { localStorage.setItem(key, JSON.stringify(skills.map(s => s.state))); } catch {}
        drawBoard();
        updateProgress();
        document.getElementById(select.id).focus();
      });
      card.append(name, select);
      column.append(card);
    }
    board.append(column);
  }
}
function updateAvatar(level) {
  let file;
  if (level === 1) file = 'level1.svg';
  else if (level === 2) file = 'level2.svg';
  else if (level === 3) file = 'level3.svg';
  else file = 'level4.svg';
  document.querySelector('#avatar').src = 'assets/img/' + file;
}
function updateProgress() {
  const done = skills.filter(s => s.state === 'Atlikta');
  const xp = done.reduce((sum,s) => sum + s.xp, 0);
  const level = xp >= 300 ? 4 : xp >= 150 ? 3 : xp >= 50 ? 2 : 1;
  const ranks = ['Pradedantysis','Praktikantas','Specialistas','Profesionalas'];
  const limits = [0,50,150,300];
  const percent = level === 4 ? 100 : (xp-limits[level-1]) / (limits[level]-limits[level-1]) * 100;
  document.querySelector('#rank').textContent = level + ' lygis · ' + ranks[level-1] + ' · ' + xp + ' XP';
  document.querySelector('#progress').value = percent;
  document.querySelector('#next').textContent = level === 4 ? 'Pasiektas aukščiausias lygis.' : 'Iki kito lygio: ' + (limits[level]-xp) + ' XP.';
  document.querySelector('#stats').textContent = 'Atlikta: ' + done.length + ' iš ' + skills.length + ' (' + Math.round(100*done.length/skills.length) + ' %).';
  updateAvatar(level);
  const unlocked = [done.length >= 1, done.length >= 4, level === 4];
  document.querySelectorAll('#awards li').forEach((item,i) => {
    item.classList.toggle('earned',unlocked[i]);
    item.querySelector('span').textContent = unlocked[i] ? 'Atrakinta' : 'Neatrakinta';
  });
}
restore();
drawBoard();
updateProgress();
