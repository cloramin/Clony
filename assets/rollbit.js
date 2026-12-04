function mountClonyRollBit(root,initialLanguage,settingsButton) {
root.innerHTML = '<div class="rollbit-bar"><nav class="rollbit-tabs" id="rb-tabs" role="tablist" aria-label="Roll mode">\n<button type="button" class="btn rollbit-tab" id="rb-dice" role="tab" aria-controls="rb-panel" aria-selected="true">Dice</button>\n<button type="button" class="btn rollbit-tab" id="rb-coin" role="tab" aria-controls="rb-panel" aria-selected="false" tabindex="-1">Heads or Tails</button>\n<button type="button" class="btn rollbit-tab" id="rb-rps" role="tab" aria-controls="rb-panel" aria-selected="false" tabindex="-1">Rock Paper Scissors</button>\n</nav></div><section id="rb-panel" role="tabpanel" aria-labelledby="rb-dice">\n<div class="stage" id="rb-stage">\n<h2 id="rb-heading"></h2>\n<div class="objects" id="rb-objects"></div>\n<div class="total" role="status" aria-atomic="true"><span id="rb-label"></span><strong id="rb-total"></strong></div>\n</div>\n<div class="tools">\n<div class="palette" id="rb-palette" role="group" aria-label="Add die">\n<button class="btn" type="button" id="rb-custom-toggle" aria-expanded="false" aria-controls="rb-custom">Custom</button>\n</div>\n<form class="custom" id="rb-custom" hidden>\n<label for="rb-sides" id="rb-sides-label">Sides</label>\n<input id="rb-sides" type="number" min="2" max="1000" step="1" value="30" required>\n<button type="submit" id="rb-add">Add</button>\n</form>\n<div class="actions rollbit-actions">\n<button type="button" id="rb-roll" class="btn primary"></button>\n<button type="button" id="rb-clear" class="btn">Clear</button>\n</div>\n</div>\n</section>\n<dialog class="settings" id="rb-settings" aria-labelledby="rb-settings-title">\n<form id="rb-settings-form">\n<h2 id="rb-settings-title"></h2>\n<p id="rb-settings-language"></p>\n<fieldset>\n<legend id="rb-settings-head"></legend>\n<label><span id="rb-head-label-title"></span><input id="rb-head-label" maxlength="24" dir="auto"></label>\n<label><span id="rb-head-icon-title"></span><input id="rb-head-icon" maxlength="32" dir="auto"></label>\n</fieldset>\n<fieldset>\n<legend id="rb-settings-tail"></legend>\n<label><span id="rb-tail-label-title"></span><input id="rb-tail-label" maxlength="24" dir="auto"></label>\n<label><span id="rb-tail-icon-title"></span><input id="rb-tail-icon" maxlength="32" dir="auto"></label>\n</fieldset>\n<label class="rollbit-motion-row"><span id="rb-motion-title"></span><span class="secret-switch"><input type="checkbox" id="rb-settings-motion"><i aria-hidden="true"></i></span></label>\n<div class="settings-actions">\n<button type="submit" class="btn primary" id="rb-settings-save"></button>\n<button type="button" class="btn" id="rb-settings-reset"></button>\n<button type="button" class="btn" id="rb-settings-close"></button>\n</div>\n</form>\n</dialog>\n';

const byId = id => root.querySelector("#rb-"+id);
let language = 'en';
let pendingLanguage;
let number;
const strings = {
  en:{
    brand:'RollBit', language:'Language', tabs:'Roll mode', dice:'Dice', coin:'Heads or Tails',
    flipTitle:'Coin flip', roll:'Roll dice', flip:'Flip coin', heads:'Heads', tails:'Tails',
    total:'Total', result:'Result', custom:'Custom', sides:'Sides', add:'Add', clear:'Clear',
    invalid:'Enter a whole number from 2 to 1000.', empty:'Add a die below', addDice:'Add die', addKind:sides => 'Add d'+sides, remove:(sides,face) => 'Remove d'+sides+' showing '+face
  },
  fa:{
    brand:'RollBit', language:'زبان', tabs:'حالت پرتاب', dice:'تاس', coin:'فیل یا خط',
    flipTitle:'پرتاب سکه', roll:'تاس بریز', flip:'سکه بنداز', heads:'فیل', tails:'خط',
    total:'جمع', result:'نتیجه', custom:'دلخواه', sides:'تعداد وجه', add:'افزودن', clear:'پاک‌کردن',
    invalid:'یک عدد صحیح از ۲ تا ۱۰۰۰ وارد کن.', empty:'از پایین تاس اضافه کن', addDice:'افزودن تاس', addKind:sides => 'افزودن تاس '+sides+' وجهی',
    remove:(sides,face) => 'حذف تاس '+sides+' وجهی با نتیجهٔ '+face
  }
};
let copy;
const settingsCopy = {
  en:{title:'Settings',scope:'Coin settings for English',name:'Result name',icon:'Emoji',motion:'Play flip animations',
    save:'Save',reset:'Restore defaults',close:'Cancel',headsHint:'🦁',tailsHint:'↔️'},
  fa:{title:'تنظیمات',scope:'تنظیمات سکه برای فارسی',name:'نام نتیجه',icon:'ایموجی',motion:'انیمیشن پرتاب',
    save:'ذخیره',reset:'بازنشانی',close:'انصراف',headsHint:'🦁',tailsHint:'↔️'}
};
const preferences = {en:{},fa:{}, motion:true};
try {
  const saved = JSON.parse(localStorage.getItem('tasaneh-settings'));
  for (const locale of ['en','fa']) {
    for (const key of ['heads','tails','front','back']) {
      if (typeof saved?.[locale]?.[key] === 'string') preferences[locale][key] = saved[locale][key];
    }
  }
  if (typeof saved?.motion === 'boolean') preferences.motion = saved.motion;
} catch {}
const settings = byId('settings');

function resultName(side) {
  return preferences[language][side] || copy[side];
}

function updateCoinLabels() {
  byId('coin').textContent = preferences[language].heads || preferences[language].tails
    ? resultName('heads') + (language === 'fa' ? ' یا ' : ' or ') + resultName('tails')
    : copy.coin;
}

function readSettings() {
  const words = settingsCopy[language];
  const local = preferences[language];
  for (const [id,label] of Object.entries({
    'settings-title':words.title,'settings-language':words.scope,'settings-head':copy.heads,'settings-tail':copy.tails,
    'head-label-title':words.name,'tail-label-title':words.name,'head-icon-title':words.icon,'tail-icon-title':words.icon,
    'motion-title':words.motion,'settings-save':words.save,'settings-reset':words.reset,'settings-close':words.close
  })) byId(id).textContent = label;
  byId('head-label').value = local.heads ?? '';
  byId('tail-label').value = local.tails ?? '';
  byId('head-icon').value = local.front ?? '';
  byId('tail-icon').value = local.back ?? '';
  byId('head-label').placeholder = copy.heads;
  byId('tail-label').placeholder = copy.tails;
  byId('head-icon').placeholder = words.headsHint;
  byId('tail-icon').placeholder = words.tailsHint;
  byId('settings-motion').checked = preferences.motion;
}

settingsButton.addEventListener('click', () => {
  readSettings();
  settingsButton.focus();
  settings.showModal();
});
byId('settings-close').addEventListener('click', () => settings.close());
byId('settings-reset').addEventListener('click', () => {
  for (const id of ['head-label','tail-label','head-icon','tail-icon']) byId(id).value = '';
  byId('settings-motion').checked = true;
});
byId('settings-form').addEventListener('submit', event => {
  event.preventDefault();
  preferences[language] = {
    heads:byId('head-label').value.trim(),tails:byId('tail-label').value.trim(),
    front:byId('head-icon').value.trim(),back:byId('tail-icon').value.trim()
  };
  preferences.motion = byId('settings-motion').checked;
  try { localStorage.setItem('tasaneh-settings',JSON.stringify(preferences)); } catch {}
  updateCoinLabels();
  if (mode === 'coin') {
    stop();
    render();
  }
  settings.close();
});

const pickers = new Map();
const tabs = [...root.querySelectorAll('.rollbit-tab')];
const objects = byId('objects');
const roll = byId('roll');
const clear = byId('clear');
const palette = byId('palette');
const custom = byId('custom');
const toggle = byId('custom-toggle');
const shapes = {
  4:['#ffbd91','polygon(50% 0,100% 96%,0 96%)'],
  6:['#b8a7ff','inset(5% round 17%)'],
  8:['#83ebd0','polygon(50% 0,94% 24%,94% 76%,50% 100%,6% 76%,6% 24%)'],
  10:['#ff9fc6','polygon(50% 0,98% 46%,82% 76%,50% 100%,18% 76%,2% 46%)'],
  12:['#a8cdfb','polygon(32% 4%,68% 4%,96% 32%,96% 68%,68% 96%,32% 96%,4% 68%,4% 32%)'],
  20:['#f7d980','polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)'],
  100:['#ddbbfb','circle(48%)']
};
let mode = 'dice';
const moves = { rock:'✊', paper:'✋', scissors:'✌️' };
const beats = { rock:'scissors', paper:'rock', scissors:'paper' };
const rpsText = {
  en:{
    title:'Rock Paper Scissors', passSecond:'Pass the phone to Player 2',
    choose:'Choose your move', first:'Player 1', second:'Player 2',
    rock:'Rock', paper:'Paper', scissors:'Scissors', revealing:'Revealing the moves…',
    tie:'It’s a tie!', firstWins:'Player 1 wins!', secondWins:'Player 2 wins!', again:'Play again'
  },
  fa:{
    title:'سنگ کاغذ قیچی', passSecond:'گوشی رو بده به نفر دوم',
    choose:'انتخابت رو بزن', first:'نفر اول', second:'نفر دوم',
    rock:'سنگ', paper:'کاغذ', scissors:'قیچی', revealing:'داریم انتخاب‌ها رو نشون می‌دیم…',
    tie:'مساوی شد!', firstWins:'نفر اول برنده شد!', secondWins:'نفر دوم برنده شد!', again:'دوباره بازی کن'
  }
};
let round = { phase:'choose', player:0, picks:[] };
let busy = false;
let timer;
let animationFrame;
let coinMotion;

function randomFace(sides) {
  const values = new Uint32Array(1);
  const ceiling = 2 ** 32 - (2 ** 32 % sides);
  do { crypto.getRandomValues(values); } while (values[0] >= ceiling);
  return values[0] % sides + 1;
}

function die(sides) {
  return {sides, face:randomFace(sides)};
}
let dice = [die(6)];
let coin = 0;

function tile(sides, face) {
  const element = document.createElement('span');
  const [paint, shape] = shapes[sides] ?? ['#c5e397','polygon(25% 4%,75% 4%,98% 29%,98% 71%,75% 96%,25% 96%,2% 71%,2% 29%)'];
  element.className = 'tile';
  element.dataset.sides = sides;
  element.style.setProperty('--paint', paint);
  element.style.setProperty('--shape', shape);
  element.textContent = String(face);
  return element;
}

function coinPose(angle, lift=0, tilt=10) {
  return 'translateY('+lift+'px) rotateX('+tilt+'deg) rotateY('+angle+'deg)';
}

function drawEmblem(canvas,side) {
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=ctx.strokeStyle='#815017';
  ctx.lineWidth=7;
  ctx.lineCap=ctx.lineJoin='round';
  function trace(commands,fill=false) {
    ctx.beginPath();
    for (const [command,...args] of commands) ctx[command](...args);
    if (fill) ctx.fill(); else ctx.stroke();
  }
  if (language === 'en') {
    if (side === 'front') {
      trace([
        ['moveTo',155,72],['bezierCurveTo',155,101,142,113,128,124],
        ['lineTo',137,150],['lineTo',91,172],['lineTo',79,145],
        ['bezierCurveTo',75,137,62,143,58,136],['lineTo',58,120],
        ['lineTo',49,113],['lineTo',60,96],['bezierCurveTo',51,67,66,34,98,30],
        ['bezierCurveTo',128,25,155,44,155,72],['closePath']
      ],true);
    } else {
      ctx.lineWidth=11;
      trace([['moveTo',39,117],['bezierCurveTo',50,78,76,88,102,115],
        ['bezierCurveTo',135,150,164,132,165,104],['bezierCurveTo',166,79,141,68,130,83],
        ['bezierCurveTo',121,95,129,106,138,103]]);
    }
    return;
  }
  if (side === 'back') {
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.font='bold 86px Georgia';
    ctx.fillText('1',100,94);
    ctx.lineWidth=5;
    trace([['moveTo',73,141],['lineTo',127,141]]);
    return;
  }
  ctx.lineWidth=3;
  for (const mirror of [false,true]) {
    ctx.save();
    if (mirror) {ctx.translate(200,0);ctx.scale(-1,1);}
    trace([['moveTo',96,177],['quadraticCurveTo',34,163,26,82]]);
    for (const [x,y,a] of [[35,111,-.7],[45,135,-.85],[61,154,-1],[78,166,-1.2]]) {
      ctx.beginPath();ctx.ellipse(x-5,y-7,4,12,a,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(x+7,y-1,4,11,a+.95,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  trace([['moveTo',82,40],['lineTo',77,23],['lineTo',90,31],['lineTo',100,19],
    ['lineTo',110,31],['lineTo',123,23],['lineTo',118,40],['closePath']],true);
  ctx.beginPath();ctx.arc(103,94,20,Math.PI,0);ctx.fill();
  for(let i=0;i<9;i++){
    const angle=Math.PI+i*Math.PI/8;
    trace([['moveTo',103+24*Math.cos(angle),94+24*Math.sin(angle)],
      ['lineTo',103+33*Math.cos(angle),94+33*Math.sin(angle)]]);
  }
  trace([['moveTo',65,111],['bezierCurveTo',70,93,81,92,91,103],
    ['bezierCurveTo',107,97,125,97,137,110],['lineTo',144,130],['lineTo',151,144],
    ['lineTo',139,144],['lineTo',124,125],['lineTo',114,125],['lineTo',103,144],
    ['lineTo',92,144],['lineTo',99,129],['lineTo',80,122],['lineTo',65,139],
    ['lineTo',54,139],['lineTo',65,121],['lineTo',55,115],['lineTo',57,107],
    ['closePath']],true);
  ctx.lineWidth=5;
  trace([['moveTo',133,110],['bezierCurveTo',165,111,164,83,151,87]]);
  ctx.lineWidth=3;
  trace([['moveTo',58,120],['lineTo',50,98],['lineTo',53,81]]);
}
function makeCoin() {
  const rim = document.createElement('span');
  rim.className = 'coin';
  rim.setAttribute('aria-hidden','true');
  rim.style.transform = coinPose(coin === 2 ? 180 : 0);
  for (let depth=-7;depth<=7;depth+=2) {
    const edge = document.createElement('span');
    edge.className = 'coin-edge';
    edge.style.transform = 'translateZ('+depth+'px)';
    rim.append(edge);
  }
  for (const side of ['front','back']) {
    const face = document.createElement('span');
    face.className = 'coin-face '+side;
    const field = document.createElement('span');
    field.className = 'coin-field';
    const icon = preferences[language][side];
    if (icon) {
      const symbol = document.createElement('span');
      symbol.className = 'coin-custom-icon';
      symbol.textContent = icon;
      field.append(symbol);
    } else {
      const emblem = document.createElement('canvas');
      emblem.className = 'coin-art';
      emblem.width = emblem.height = 200;
      drawEmblem(emblem,side);
      field.append(emblem);
    }
    face.append(field);
    rim.append(face);
  }
  return rim;
}
function stop() {
  clearTimeout(timer);
  if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
  animationFrame = undefined;
  coinMotion?.cancel();
  coinMotion = undefined;
  busy = false;
  objects.classList.remove('rolling');
  roll.removeAttribute('aria-disabled');
  if (pendingLanguage) {
    queueMicrotask(() => {
      if (!pendingLanguage || busy) return;
      const next = pendingLanguage;
      pendingLanguage = undefined;
      applyLanguage(next);
    });
  }
}

function renderRps() {
  const words = rpsText[language];
  const content = document.createElement('div');
  content.className = 'rps-content';
  const heading = document.createElement('h3');
  heading.tabIndex = -1;
  content.append(heading);
  const title = byId('total').parentElement;
  title.hidden = true;
  byId('label').textContent = copy.result;
  byId('total').textContent = '';
  objects.replaceChildren(content);

  function action(text, activate) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn primary';
    button.textContent = text;
    button.addEventListener('click', activate);
    content.append(button);
  }

  if (round.phase === 'choose') {
    heading.textContent = round.player === 0 ? words.first + ' · ' + words.choose : words.passSecond;
    const choices = document.createElement('div');
    choices.className = 'rps-choices';
    for (const [move, emoji] of Object.entries(moves)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn rps-choice';
      const symbol = document.createElement('span');
      symbol.className = 'rps-emoji';
      symbol.setAttribute('aria-hidden','true');
      symbol.textContent = emoji;
      button.append(symbol, words[move]);
      button.addEventListener('click', () => {
        if (round.phase !== 'choose') return;
        round.picks[round.player] = move;
        if (round.player === 0) {
          round.player = 1;
          renderRps().focus();
          return;
        }

        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        round.phase = reduced ? 'done' : 'reveal';
        renderRps().focus();
        if (!reduced) {
          setTimeout(() => {
            const focusWithinGame = objects.contains(document.activeElement);
            round.phase = 'done';
            if (mode === 'rps') {
              const next = renderRps();
              if (focusWithinGame) next.focus();
            }
          },680);
        }
      });
      choices.append(button);
    }
    content.append(choices);
    return heading;
  }

  const revealing = round.phase === 'reveal';
  const [first,second] = round.picks;
  heading.textContent = words.title;
  const cards = document.createElement('div');
  cards.className = revealing ? 'rps-match rps-reveal' : 'rps-match';
  if (revealing) cards.setAttribute('aria-hidden','true');
  round.picks.forEach((move,index) => {
    const item = document.createElement('div');
    item.className = 'rps-card';
    const emoji = document.createElement('span');
    emoji.className = 'rps-emoji';
    emoji.setAttribute('aria-hidden','true');
    emoji.textContent = moves[move];
    const name = document.createElement('strong');
    name.textContent = index === 0 ? words.first : words.second;
    const label = document.createElement('span');
    label.textContent = words[move];
    item.append(name,emoji,label);
    cards.append(item);
  });
  content.append(cards);
  title.hidden = false;
  byId('total').textContent = revealing ? words.revealing :
    first === second ? words.tie : beats[first] === second ? words.firstWins : words.secondWins;
  if (!revealing) {
    action(words.again, () => {
      round = { phase:'choose', player:0, picks:[] };
      renderRps().focus();
    });
  }
  return heading;
}

function render() {
  if (mode === 'rps') {
    objects.dataset.many = 'false';
    renderRps();
    return;
  }
  byId('total').parentElement.hidden = false;
  const active = dice;
  objects.dataset.many = mode === 'dice' && active.length > 4;
  if (mode === 'coin') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'coin-action';
    button.setAttribute('aria-label',copy.flip);
    button.append(makeCoin());
    button.addEventListener('click', startRoll);
    objects.replaceChildren(button);
    byId('label').textContent = copy.result;
    byId('total').textContent = ['—',resultName('heads'),resultName('tails')][coin];
  } else {
    const pieces = active.map(({sides,face}, index) => {
  
      const piece = document.createElement('button');
      piece.className = 'piece';
      piece.style.setProperty('--tilt', (index % 2 ? 5 : -5) + 'deg');
      piece.style.setProperty('--delay', (index % 3) * 15 + 'ms');
      piece.append(tile(sides,face));
      piece.type = 'button';
      piece.setAttribute('aria-label',copy.remove(String(sides),String(face)));
      piece.addEventListener('click', () => {
        stop();
        dice.splice(index,1);
        render();
        (objects.children[Math.min(index,dice.length-1)] ?? palette.firstElementChild).focus();
      });
      return piece;
    });
    objects.replaceChildren(...pieces);
    byId('label').textContent = copy.total;
    byId('total').textContent = number.format(active.reduce((sum,item) => sum + item.face,0));
  }
  roll.disabled = mode === 'dice' && dice.length === 0;
  clear.disabled = dice.length === 0;
}

function select(tab) {
  stop();
  mode = tab.id.slice(3);
  for (const item of tabs) {
    item.setAttribute('aria-selected',item === tab);
    item.tabIndex = item === tab ? 0 : -1;
  }
  byId('panel').setAttribute('aria-labelledby','rb-'+mode);
  byId('stage').dataset.mode = mode;
  byId('heading').textContent = mode === 'rps' ? rpsText[language].title : mode === 'coin' ? copy.flipTitle : copy.dice;
  roll.hidden = mode === 'rps';
  roll.textContent = mode === 'coin' ? copy.flip : copy.roll;
  palette.hidden = clear.hidden = mode !== 'dice';
  custom.hidden = mode !== 'dice' || toggle.getAttribute('aria-expanded') !== 'true';
  render();
}

function add(sides) {
  stop();
  dice.push(die(sides));
  render();
}
for (const sides of [4,6,8,10,12,20,100]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'picker';
  pickers.set(sides,button);


  button.addEventListener('click', () => add(sides));
  palette.insertBefore(button,toggle);
}
toggle.addEventListener('click', () => {
  custom.hidden = !custom.hidden;
  toggle.setAttribute('aria-expanded',!custom.hidden);
  if (!custom.hidden) byId('sides').focus();
});
const sidesInput = byId('sides');
sidesInput.addEventListener('input', () => sidesInput.setCustomValidity(''));
sidesInput.addEventListener('invalid', () => sidesInput.setCustomValidity(copy.invalid));
custom.addEventListener('submit', event => {
  event.preventDefault();
  if (custom.reportValidity()) add(byId('sides').valueAsNumber);
});
clear.addEventListener('click', () => {
  stop();
  dice = [];
  render();
  palette.firstElementChild.focus();
});

const phi = (1 + Math.sqrt(5)) / 2;
const meshCache = new Map();
const subtract = (a,b) => a.map((value,i) => value-b[i]);
const dot = (a,b) => a.reduce((sum,value,i) => sum + value*b[i],0);
const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a];
const unit = vector => vector.map(value => value / Math.hypot(...vector));
const mean = points => points[0].map((_,i) => points.reduce((sum,p) => sum+p[i],0)/points.length);

function hull(vertices) {
  const planes = new Map();
  for (let i=0;i<vertices.length;i++) {
    for (let j=i+1;j<vertices.length;j++) {
      for (let k=j+1;k<vertices.length;k++) {
        const a = vertices[i];
        let normal = cross(subtract(vertices[j],a),subtract(vertices[k],a));
        if (Math.hypot(...normal)<1e-7) continue;
        normal = unit(normal);
        const distances = vertices.map(v => dot(normal,subtract(v,a)));
        if (Math.min(...distances)<-1e-7 && Math.max(...distances)>1e-7) continue;
        if (Math.max(...distances)>1e-7) normal = normal.map(v => -v);
        const ids = distances.flatMap((distance,index) => Math.abs(distance)<1e-7 ? [index] : []);
        planes.set(ids.join(','), {points:ids.map(index => vertices[index]), normal});
      }
    }
  }
  return [...planes.values()];
}

function mesh(sides) {
  if (meshCache.has(sides)) return meshCache.get(sides);
  const signs = [-1,1];
  const cube = signs.flatMap(x => signs.flatMap(y => signs.map(z => [x,y,z])));
  const cycle = point => [point,[point[2],point[0],point[1]],[point[1],point[2],point[0]]];
  const vertices = {
    4:cube.filter(([x,y,z]) => x*y*z===1),
    6:cube,
    8:cycle([1,0,0]).concat(cycle([-1,0,0])),
    12:cube.concat(signs.flatMap(a => signs.flatMap(b => cycle([0,a/phi,b*phi])))),
    20:signs.flatMap(a => signs.flatMap(b => cycle([0,a,b*phi])))
  }[sides];
  let faces;
  if (vertices) {
    const radius = Math.max(...vertices.map(v => Math.hypot(...v)));
    faces = hull(vertices.map(v => v.map(n => n/radius)));
  } else {
    const ringSize = sides === 2 ? 3 : sides % 2 === 0 ? sides/2 : sides-1;
    const ring = Array.from({length:Math.max(3,ringSize)}, (_,i) => {
      const angle = 2*Math.PI*i/Math.max(3,ringSize);
      return [Math.cos(angle),Math.sin(angle),0];
    });
    faces = ring.flatMap((point,i) => {
      const next = ring[(i+1)%ring.length];
      const top = {points:[point,next,[0,0,.96]]};
      return sides % 2 === 0 ? [top,{points:[next,point,[0,0,-.96]]}] : [top];
    });
    if (sides % 2 !== 0) faces.push({points:[...ring].reverse()});
  }
  faces = faces.map(({points,normal}) => {
    const center = mean(points);
    normal ??= unit(cross(subtract(points[1],points[0]),subtract(points[2],points[0])));
    const horizontal = unit(subtract(points[0],points[1]));
    const vertical = cross(normal,horizontal);
    const angle = point => Math.atan2(dot(vertical,subtract(point,center)),dot(horizontal,subtract(point,center)));
    return {points:[...points].sort((a,b) => angle(a)-angle(b)),center,normal,horizontal,vertical};
  });
  if (sides === 6) {
    const normals = [[0,0,1],[0,1,0],[1,0,0],[-1,0,0],[0,-1,0],[0,0,-1]];
    faces = normals.map(normal => faces.find(face => dot(face.normal,normal)>.99));
  }
  meshCache.set(sides,faces);
  return faces;
}

function rotate([x,y,z], ax, ay, az) {
  const cx=Math.cos(ax), sx=Math.sin(ax), cy=Math.cos(ay), sy=Math.sin(ay), cz=Math.cos(az), sz=Math.sin(az);
  const y1=y*cx-z*sx, z1=y*sx+z*cx;
  const x2=x*cy+z1*sy;
  return [x2*cz-y1*sz,x2*sz+y1*cz,z1*cy-x*sy];
}

function paintDie(canvas,item,progress,index) {
  const ctx=canvas.getContext('2d');
  const faces=mesh(item.sides);
  const target=faces[item.face-1];
  const phase=1-progress;
  const transform = point => rotate(
    [dot(point,target.horizontal),dot(point,target.vertical),dot(point,target.normal)],
    phase*Math.PI*(2+index%2),phase*Math.PI*(3+index%3),phase*Math.PI*1.35
  );
  const project = ([x,y,z]) => {
    const scale=93*3.8/(3.8-z);
    return [128+x*scale,128-y*scale-Math.sin(Math.PI*progress)*12];
  };
  ctx.clearRect(0,0,256,256);
  const color=(shapes[item.sides] ?? ['#c5e397'])[0];
  const visible = faces.map((face,i) => ({
    ...face,number:i+1,
    points3:face.points.map(transform),center3:transform(face.center),normal3:transform(face.normal)
  })).filter(face => dot(face.normal3,subtract([0,0,3.8],face.center3))>0)
    .sort((a,b) => a.center3[2]-b.center3[2]);
  for (const face of visible) {
    const polygon=face.points3.map(project);
    const center=project(face.center3);
    const area=Math.abs(polygon.reduce((sum,[x,y],i) => {
      const [nextX,nextY]=polygon[(i+1)%polygon.length];
      return sum+x*nextY-y*nextX;
    },0))/2;
    ctx.beginPath();
    polygon.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fillStyle=color;
    ctx.fill();
    ctx.fillStyle='rgba(25,16,43,'+(0.05+0.38*(1-Math.max(0,face.normal3[2])))+')';
    ctx.fill();
    ctx.strokeStyle='#1d153a99';
    ctx.lineWidth=1.5;
    ctx.stroke();
    if (area<100 || face.number>item.sides) continue;
    const horizontalPoint=project(transform(face.center.map((value,i) => value+.1*face.horizontal[i])));
    const verticalPoint=project(transform(face.center.map((value,i) => value-.1*face.vertical[i])));
    const horizontal=subtract(horizontalPoint,center);
    const vertical=subtract(verticalPoint,center);
    const scale=Math.max(Math.hypot(...horizontal),Math.hypot(...vertical),1);
    const [x,y]=center;
    const size=Math.min(53,Math.sqrt(area)*.51);
    ctx.save();
    ctx.clip();
    ctx.fillStyle='#211632';
    ctx.font='bold '+size+'px Arial';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.transform(horizontal[0]/scale,horizontal[1]/scale,vertical[0]/scale,vertical[1]/scale,x,y);
    ctx.fillText(String(face.number),0,0);
    ctx.restore();
  }
}
function startRoll() {
  if (busy || roll.disabled) return;
  busy = true;
  roll.setAttribute('aria-disabled','true');
  objects.classList.add('rolling');
  const restoreCoinFocus = objects.contains(document.activeElement);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish = () => {
    const restoreFocus = restoreCoinFocus && objects.contains(document.activeElement);
    stop();
    render();
    if (pendingLanguage) {
      const next = pendingLanguage;
      pendingLanguage = undefined;
      applyLanguage(next);
    }
    if (restoreFocus) objects.firstElementChild.focus();
  };
  if (mode === 'coin') {
    const result = randomFace(2);
    const settleCoin = () => {
      coin = result;
      finish();
    };
    if (reduced || !preferences.motion) {
      settleCoin();
      return;
    }
    const startAngle = coin === 2 ? 180 : 0;
    const endAngle = startAngle + 720 + ((coin === 2) === (result === 2) ? 0 : 180);
    const travel = endAngle-startAngle;
    const rim = objects.querySelector('.coin');
    coinMotion = rim.animate([
      {transform:coinPose(startAngle),offset:0},
      {transform:coinPose(startAngle+travel*.22,-19,-10),offset:.23},
      {transform:coinPose(startAngle+travel*.58,-25,19),offset:.52},
      {transform:coinPose(endAngle-34,-4,7),offset:.87},
      {transform:coinPose(endAngle),offset:1}
    ],{duration:720,easing:'cubic-bezier(.36,.06,.24,1)',fill:'forwards'});
    coinMotion.onfinish = settleCoin;
    return;
  }
  const active = dice;
  const next = active.map(item => die(item.sides));
  const settle = () => {
    next.forEach((item,index) => { active[index].face = item.face; });
    finish();
  };
  if (reduced) {
    settle();
    return;
  }
  const canvases = [...objects.children].map(piece => {
    piece.querySelector('.die-motion')?.remove();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    canvas.className = 'die-motion';
    canvas.setAttribute('aria-hidden','true');
    piece.append(canvas);
    return canvas;
  });
  const start = performance.now();
  function frame(now) {
    const elapsed = Math.min(1,(now-start)/650);
    const progress = 1-(1-elapsed)**2;
    canvases.forEach((canvas,index) => paintDie(canvas,next[index],progress,index));
    if (elapsed < 1) {
      animationFrame = requestAnimationFrame(frame);
    } else {
      settle();
      [...objects.children].forEach((piece,index) => {
        if (next[index].sides > 20) return;
        piece.classList.add('landed');
        piece.append(canvases[index]);
      });
    }
  }
  animationFrame = requestAnimationFrame(frame);
}
roll.addEventListener('click', startRoll);
for (const [index,tab] of tabs.entries()) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', event => {
    const direction = language === 'fa' ? -1 : 1;
    const next = {ArrowLeft:(index-direction+tabs.length)%tabs.length,ArrowRight:(index+direction+tabs.length)%tabs.length,Home:0,End:tabs.length-1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(tabs[next]);
    tabs[next].focus();
  });
}
function applyLanguage(next) {
  if (busy) {
    pendingLanguage = next;
    return;
  }
  language = next;
  root.dir = language === 'fa' ? 'rtl' : 'ltr';
  sidesInput.setCustomValidity('');
  copy = strings[language];
  number = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US',{useGrouping:false});
  byId('tabs').setAttribute('aria-label',copy.tabs);
  for (const tab of tabs) tab.textContent = tab.id === 'rb-rps' ? rpsText[language].title : copy[tab.id.slice(3)];
  updateCoinLabels();
  settingsButton.setAttribute('aria-label',settingsCopy[language].title);
  for (const [id,key] of [['custom-toggle','custom'],['sides-label','sides'],['add','add'],['clear','clear']]) {
    byId(id).textContent = copy[key];
  }
  palette.setAttribute('aria-label',copy.addDice);
  objects.dataset.empty = copy.empty;
  for (const [sides,button] of pickers) {
    button.title = copy.addKind(String(sides));
    button.setAttribute('aria-label',button.title);
    button.replaceChildren(tile(sides,sides));
  }
  select(byId(mode));
}
applyLanguage(initialLanguage);
return applyLanguage;

}


