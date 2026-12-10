let lastSpyGame=null;
// Shared card interaction and independent 5-second challenge mode.
const say=(fa,en)=>lang==='fa'?fa:en;
// Session state is deliberately in memory: a page reload starts a fresh session.
let sharedPlayers = [];
let fiveUsedQuestions = new Set();
let sharedPlayerCount = 4;
const spyNamesField = $('playerNames');
spyNamesField.addEventListener('input', () => { sharedPlayers = spyNamesField.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean); if(sharedPlayers.length) sharedPlayerCount=sharedPlayers.length; });
function syncSpyNames(){ spyNamesField.value=sharedPlayers.join('\n'); if(sharedPlayers.length) $('players').value=sharedPlayers.length; }
function numericStepper(input){
 if(input.parentElement.classList.contains('number-stepper')) return;
 const wrap=document.createElement('div'); wrap.className='number-stepper'; input.before(wrap); wrap.append(input);
 for(const [delta,label] of [[-1,'−'],[1,'+']]){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=label;b.setAttribute('aria-label',delta<0?say('کم کردن','Decrease'):say('زیاد کردن','Increase'));b.onclick=()=>{input.value=Math.max(Number(input.min)||0,Math.min(Number(input.max)||999,(Number(input.value)||Number(input.min)||0)+delta));input.dispatchEvent(new Event('change',{bubbles:true}));};wrap.append(b);}
 input.addEventListener('focus',()=>setTimeout(()=>input.scrollIntoView({block:'center',behavior:'smooth'}),300));
}

faOriginal.tapReveal='برای مشاهده ضربه بزنید';translations.tapReveal='Tap to reveal';
let cardLock=0,cardTicker=null;
const originalRenderPlayer=renderPlayer;
renderPlayer=function(){if(game&&game.index===0){lastSpyGame=null;$('spyResults')?.remove()}originalRenderPlayer();cardLock=performance.now()+650;syncRoleButton();};
function syncRoleButton(){
 clearInterval(cardTicker);
 const update=()=>{const left=Math.max(0,Math.ceil((cardLock-performance.now())/1000));$('revealBtn').disabled=left>0;$('revealBtn').textContent=left?say(`کمی صبر کن… ${left}`,`Wait… ${left}`):(revealed&&game&&game.index===game.n-1?say('دیدم؛ شروع بازی','Seen — start game'):tr(revealed?'seen':'reveal'));if(!left)clearInterval(cardTicker)};
 update();if(performance.now()<cardLock)cardTicker=setInterval(update,100);
}
const revealRole=$('revealBtn').onclick,advanceRole=$('seenBtn').onclick;
function actOnRole(){
 if(!game||performance.now()<cardLock)return;
 if(!revealed){revealRole();if(game.roles[game.index])$('secretSub').textContent=say('مراقب باش کسی نفهمه جاسوسی! :)','Keep it cool. Don’t let anyone discover you’re the spy! :)');cardLock=performance.now()+2500;syncRoleButton();}
 else{cardLock=performance.now()+850;revealed=true;advanceRole();$('revealBtn').disabled=true;}
}
$('revealBtn').onclick=actOnRole;$('secretCard').onclick=actOnRole;
$('secretCard').tabIndex=0;$('secretCard').setAttribute('role','button');$('secretCard').setAttribute('aria-label','Reveal role or pass to next player');
$('secretCard').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();actOnRole()}};
startGameTimer=function(minutes){stopGameTimer();const panel=$('gameTimerPanel');if(!minutes){panel.classList.add('hidden');return}panel.classList.remove('hidden');panel.innerHTML='<div>'+tr('timerRemaining')+'</div><div class="timer-ring" id="mainRing"><div id="timerDisplay"></div></div>';const total=minutes*60000,end=Date.now()+total;const tick=()=>{const left=Math.max(0,end-Date.now()),seconds=Math.ceil(left/1000);$('timerDisplay').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');$('mainRing').style.setProperty('--progress',100*left/total+'%');if(!left)stopGameTimer()};tick();timerInterval=setInterval(tick,100)};
let gameMode='spy',fiveGame=null,fiveTick=null,adminWorking=false;
const fiveSample=clonyFiveQuestions;
const fiveCategories=['Popular','Extreme','Couples','Spicy'];
function isFiveQuestionBank(candidate){
 return candidate!==null&&typeof candidate==='object'&&Object.keys(candidate).length===fiveCategories.length
  &&fiveCategories.every(key=>Object.hasOwn(candidate,key)&&Array.isArray(candidate[key])
   &&candidate[key].length&&candidate[key].every(question=>typeof question==='string'&&question.trim()));
}
function loadFiveQuestionBank(){
 try{
  const saved=JSON.parse(safeStorageGet('spy_5sr_bank'));
  if(isFiveQuestionBank(saved))return saved;
 }catch{}
 return structuredClone(fiveSample);
}
validateBankImport=candidate=>{
 if(gameMode!=='five'||isFiveQuestionBank(candidate))return true;
 setStatus(say(
  'بانک بازی ۵ ثانیه‌ای باید چهار بخش Popular، Extreme، Couples و Spicy داشته باشه و هر بخش حداقل یک سؤال داشته باشه.',
  'The 5 Seconds bank needs four sections: Popular, Extreme, Couples and Spicy, each with at least one question.'
 ),'error');
 return false;
};
let spyBank=bank,spyUrl=$('rentryUrl').value,fiveUrl=safeStorageGet('spy_5sr_url')||'https://rentry.co/5s-rule',fiveBank=loadFiveQuestionBank();
const fiveView=document.createElement('section');fiveView.id='fiveView';fiveView.className='panel hidden';$('setupView').before(fiveView);
const baseShowView=showView;
showView=function(id){fiveView.classList.toggle('hidden',id!=='fiveView');baseShowView(id);fiveTimingPanel.classList.toggle('hidden',id!=='adminView'||gameMode!=='five');if(id==='adminView')syncFiveBankResetLabel();if(id==='fiveView')$('adminAccessBtn').classList.remove('hidden')};
const baseSaveBank=saveBank;
saveBank=function(){if(gameMode==='five'){fiveBank=bank;fiveUrl=$('rentryUrl').value.trim();safeStorageSet('spy_5sr_bank',JSON.stringify(fiveBank));safeStorageSet('spy_5sr_url',fiveUrl)}else{baseSaveBank();spyBank=bank;spyUrl=$('rentryUrl').value.trim()}};
function fiveText(text){
 const parts=text.split(' / ');
 const question=parts.length===2?(lang==='fa'?parts[0]:parts[1]):text;
 return question.replace(/^[3۳٣](?=\s+\p{Script=Arabic})/u,'سه');
}
let fiveCategorySelection=[];
function fiveCategoryChoices(selected){
 return fiveCategories.map(key=>`<label class="five-category-choice">
  <input type="checkbox" value="${escapeHtml(key)}" ${selected.includes(key)?'checked':''}>
  <span>${key}</span>
 </label>`).join('');
}
function checkedFiveCategories(container){
 return Array.from(container.querySelectorAll('input:checked'),input=>input.value);
}
function fiveQuestionPool(categories){
 return [...new Set(categories.flatMap(key=>fiveBank[key]))];
}
function openFiveCategories(onApply){
 const game=fiveGame;
 const dialog=document.createElement('dialog');
 dialog.className='five-category-dialog';
 dialog.dir='ltr';
 dialog.setAttribute('aria-labelledby','fiveCategoryTitle');
 dialog.innerHTML=`<form method="dialog">
  <h2 id="fiveCategoryTitle" dir="auto">${say('دسته‌های سؤال','Question categories')}</h2>
  <p dir="auto">${say('انتخابت از سؤال بعدی اعمال می‌شه.','Your selection applies from the next question.')}</p>
  <div class="five-category-options" dir="ltr" lang="en">${fiveCategoryChoices(fiveCategorySelection)}</div>
  <div class="actions">
   <button class="btn primary" value="apply">${say('اعمال','Apply')}</button>
   <button class="btn ghost" type="button">${say('انصراف','Cancel')}</button>
  </div>
 </form>`;
 const form=dialog.querySelector('form');
 const apply=form.querySelector('[value="apply"]');
 form.onchange=()=>{apply.disabled=!checkedFiveCategories(form).length};
 form.onchange();
 form.querySelector('[type="button"]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{
  const categories=checkedFiveCategories(form);
  dialog.remove();
  if(dialog.returnValue!=='apply'||!categories.length||fiveGame!==game||game.finished)return;
  fiveCategorySelection=categories;
  game.pool=fiveQuestionPool(categories);
  onApply?.();
 },{once:true});
 fiveView.append(dialog);
 dialog.showModal();
}
const fiveTimingDefaults={normal:5,special:7};
const fiveTiming={...fiveTimingDefaults};
const fiveTimingPanel=document.createElement('section');
fiveTimingPanel.className='status game-preferences hidden';
$('adminView').prepend(fiveTimingPanel);
for(const [mode,defaultValue] of Object.entries(fiveTimingDefaults)){
  const value=Number(safeStorageGet('clony_five_seconds_'+mode));
  fiveTiming[mode]=Number.isInteger(value)&&value>=1&&value<=60?value:defaultValue;
}
function renderFiveTiming(){
  fiveTimingPanel.innerHTML=`<h2>${say('زمان هر سؤال','Time per question')}</h2>
  <div class="grid">
    <div class="field"><label for="fiveNormalSeconds">${say('عادی (ثانیه)','Normal (seconds)')}</label>
      <input id="fiveNormalSeconds" type="number" min="1" max="60" step="1" inputmode="numeric" value="${fiveTiming.normal}"></div>
    <div class="field"><label for="fiveSpecialSeconds">${say('ویژه (ثانیه)','Special (seconds)')}</label>
      <input id="fiveSpecialSeconds" type="number" min="1" max="60" step="1" inputmode="numeric" value="${fiveTiming.special}"></div>
  </div>`;
  for(const [mode,id] of [['normal','fiveNormalSeconds'],['special','fiveSpecialSeconds']]){
    $(id).onchange=event=>{
      const input=event.currentTarget;
      if(input.value!==''&&input.validity.valid){
        fiveTiming[mode]=input.valueAsNumber;
        safeStorageSet('clony_five_seconds_'+mode,input.value);
      }
      input.value=fiveTiming[mode];
    };
  }
  appendFivePreferences();
}
function fiveQuestionFontSize(value){const scale=Math.max(.65,Math.min(1.5,(Number(value)||100)/100));return `clamp(${19*scale}px, ${4.5*scale}vw, ${26*scale}px)`;}
function appendFivePreferences(){numericStepper($('fiveNormalSeconds'));numericStepper($('fiveSpecialSeconds'));
 const field=document.createElement('div');field.className='field';field.innerHTML=`<label for="fiveFont">${say('اندازه متن کارت سؤال','Question card text size')} <output id="fiveFontValue"></output></label><input id="fiveFont" type="range" min="65" max="150" step="5" value="${Number(safeStorageGet('clony_five_font'))||100}"><div class="five-preview-caption">${say('پیش‌نمایش کارت سؤال','Question card preview')}</div><div id="fiveFontPreview" class="five-question five-font-preview">${say('سه چیز که در سفر همراهت می‌بری نام ببر','Name three things you take on a trip')}</div>`;fiveTimingPanel.append(field);
 const scoreOption=document.createElement('label');scoreOption.className='five-score-option';scoreOption.innerHTML=`<input id="fiveFullScoring" type="checkbox"><span><strong>${say('نمایش امتیازها و گزینهٔ صفر','Show score values and zero option')}</strong><small>${say('با خاموش‌کردن، دکمهٔ صفر حذف می‌شود و سه دکمهٔ ساده نمایش داده می‌شود.','Turn off for three simplified scoring buttons without zero.')}</small></span>`;fiveTimingPanel.append(scoreOption);$('fiveFullScoring').checked=safeStorageGet('clony_five_full_scoring')!=='false';$('fiveFullScoring').onchange=e=>safeStorageSet('clony_five_full_scoring',String(e.target.checked));
 const slider=$('fiveFont');const update=()=>{$('fiveFontValue').textContent=new Intl.NumberFormat(lang).format(Number(slider.value))+'٪';$('fiveFontPreview').style.fontSize=fiveQuestionFontSize(Number(slider.value));};slider.oninput=()=>{safeStorageSet('clony_five_font',slider.value);update();};update();}

function formatFiveSeconds(seconds){
  return new Intl.NumberFormat(lang).format(seconds);
}
function fiveSetup(){
 clearInterval(fiveTick);showView('fiveView');
 if(!fiveCategorySelection.length)fiveCategorySelection=['Popular'];
 fiveView.innerHTML=`<div class="eyebrow">5 SECONDS RULE</div><h1>${say('چالش ۵ ثانیه','5-Second Challenge')}</h1><p>${say('سؤال را بخوان، سپس شروع را بزن؛ شمارش معکوس همان زمان پاسخ است.','Read the question, then press start. The countdown is your answer time.')}</p>
 <div class="field"><label for="fiveCount">${say('تعداد بازیکنان','Players')}</label><input id="fiveCount" type="number" min="2" max="20" value="${Math.max(2,sharedPlayerCount,sharedPlayers.length)}"></div><div class="five-add-player"><input id="fivePlayerInput" type="text" autocomplete="off" placeholder="${say('نام بازیکن','Player name')}" aria-label="${say('نام بازیکن','Player name')}"><button type="button" class="btn" id="fiveAdd" aria-label="${say('افزودن بازیکن','Add player')}">＋</button></div><div id="fivePlayerList" class="five-player-list"></div><p class="muted">${say('نام اختیاری است؛ جای خالی با نام پیش‌فرض پر می‌شود.','Names are optional; empty places get default names.')}</p>
  <div class="field"><label for="fiveRounds">${say('تعداد دور','Rounds per player')}</label><input id="fiveRounds" type="number" min="1" max="20" value="3"></div>
  <fieldset class="five-category-field" dir="rtl"><legend dir="auto">${say('دسته‌های سؤال','Question categories')}</legend>
   <div id="fiveCategories" class="five-category-options" dir="ltr" lang="en">${fiveCategoryChoices(fiveCategorySelection)}</div>
  </fieldset>
 <div class="actions"><button class="btn primary" id="fiveStart">${tr('start')}</button><button class="btn" id="fiveAdmin">${say('مدیریت سؤال‌ها','Manage questions')}</button></div><div class="actions"><button class="btn ghost" id="fiveResetQuestions">${say('ریست سؤال‌ها','Reset questions')}</button></div><div class="status" id="fiveStatus"></div>`;
 let names=sharedPlayers.filter(Boolean); const list=$('fivePlayerList'),nameInput=$('fivePlayerInput');
 function renderPlayers(){list.replaceChildren();names.forEach((name,i)=>{const chip=document.createElement('span');chip.className='five-player-chip';const text=document.createElement('span');text.textContent=name;const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',say('حذف ','Remove ')+name);remove.onclick=()=>{names.splice(i,1);sharedPlayers=names.slice();sharedPlayerCount=Math.max(2,Number($('fiveCount').value)-1,names.length);$('fiveCount').value=sharedPlayerCount;spyNamesField.value=names.join('\n');renderPlayers();};chip.append(text,remove);list.append(chip);});}
 $('fiveCount').onchange=()=>{const count=Math.max(2,Math.min(20,Number($('fiveCount').value)||2));$('fiveCount').value=count;sharedPlayerCount=count;if(names.length>count){names.length=count;sharedPlayers=names.slice();spyNamesField.value=names.join('\n');renderPlayers();}};numericStepper($('fiveCount'));numericStepper($('fiveRounds'));renderPlayers();
 function addPlayer(){const name=nameInput.value.trim();if(!name){nameInput.focus();return;}if(names.length>=20)return;names.push(name);sharedPlayers=names.slice();spyNamesField.value=names.join('\n');sharedPlayerCount=Math.max(Number($('fiveCount').value)||2,names.length);$('fiveCount').value=sharedPlayerCount;nameInput.value='';renderPlayers();nameInput.focus();}
 $('fiveAdd').onclick=addPlayer;nameInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addPlayer();}};
  const categoryOptions=$('fiveCategories');
  categoryOptions.onchange=()=>{fiveCategorySelection=checkedFiveCategories(categoryOptions)};
 $('fiveResetQuestions').onclick=()=>{if(confirm(say('سؤال‌های دیده‌شده بازنشانی شوند؟','Reset seen questions?'))){fiveUsedQuestions.clear();$('fiveStatus').textContent=say('سؤال‌ها بازنشانی شدند.','Seen questions reset.');}};
 $('fiveAdmin').onclick=openFiveAdmin;
  $('fiveStart').onclick=()=>{
   const count=Number($('fiveCount').value),rounds=Number($('fiveRounds').value);
   const pool=fiveQuestionPool(fiveCategorySelection);
   if(!pool.length){
    $('fiveStatus').textContent=say('حداقل یک دستهٔ سؤال انتخاب کن.','Select at least one question category.');
    return;
   }
   if(!Number.isInteger(count)||count<2||count>20||!Number.isInteger(rounds)||rounds<1||rounds>20){
    $('fiveStatus').textContent=say('تعداد بازیکنان و دورها رو بررسی کن.','Check the player and round counts.');
    return;
   }
   sharedPlayers=names.slice(0,count).map(n=>n.trim()).filter(Boolean);
   sharedPlayerCount=count;
   syncSpyNames();
   const gameNames=ClonyRules.defaultPlayers(sharedPlayers,count,i=>say(`بازیکن شماره ${i+1}`,`Player ${i+1}`));
   fiveGame={names:gameNames,rounds,scores:gameNames.map(()=>0),turn:0,pool,order:[],skipLeft:1,finished:false};
   fiveTurn();
  };
}
function fiveTurn(replacement=false){
 clearInterval(fiveTick);const g=fiveGame;if(!g||g.finished)return;if(g.turn>=g.names.length*g.rounds){fiveResults();return;}
 if(!replacement&&g.turn%g.names.length===0&&g.orderTurn!==g.turn){
  ClonyRules.prepareRound(g);
 }
 const position=g.turn%g.names.length,player=g.order[position],fullScoring=safeStorageGet('clony_five_full_scoring')!=='false';
 const nextPlayer=ClonyRules.nextPlayer(g);
 if(!replacement)g.skipLeft=1;
 const available=g.pool.filter(q=>!fiveUsedQuestions.has(q));if(!available.length){fiveView.innerHTML=`<h1>${say('سؤال تازه‌ای باقی نمانده','No unseen questions remain')}</h1><p>${say('برای ادامه می‌توانید سؤال‌ها را بازنشانی کنید یا به تنظیمات برگردید.','Reset seen questions to continue, or return to setup.')}</p><div class="actions"><button id="fiveExhaustReset" class="btn primary">${say('بازنشانی سؤال‌ها','Reset questions')}</button><button id="fiveExhaustCategories" class="btn">${say('دسته‌های سؤال','Question categories')}</button><button id="fiveExhaustBack" class="btn">${say('تنظیمات','Setup')}</button></div>`;$('fiveExhaustReset').onclick=()=>{fiveUsedQuestions.clear();fiveTurn(replacement)};$('fiveExhaustCategories').onclick=()=>openFiveCategories(()=>fiveTurn(replacement));$('fiveExhaustBack').onclick=()=>{g.finished=true;fiveSetup()};return;}
 g.question=available[Math.floor(Math.random()*available.length)];fiveUsedQuestions.add(g.question);g.answered=false;
 const category=fiveCategorySelection.find(key=>fiveBank[key].includes(g.question));
 const seconds=fiveTiming[fiveSpecialCategory(category)?'special':'normal'];
 fiveView.innerHTML=`<div class="five-stage"><div class="five-stage-top" aria-label="${say('وضعیت بازی','Game progress')}"><span class="five-round-pill">${say(`دور ${formatFiveSeconds(Math.floor(g.turn/g.names.length)+1)} از ${formatFiveSeconds(g.rounds)}`,`Round ${formatFiveSeconds(Math.floor(g.turn/g.names.length)+1)} of ${formatFiveSeconds(g.rounds)}`)}</span><button class="btn ghost five-category-button" id="fiveChangeCategories" type="button" aria-haspopup="dialog">${say('دسته‌های سؤال','Question categories')}</button></div><div class="five-player-intro"><h1>${escapeHtml(g.names[player])}</h1></div><div id="fiveCard" class="five-question" tabindex="0" role="button" aria-label="${say('شروع شمارش با ضربه روی سؤال','Start countdown by tapping the question')}" style="font-size:${fiveQuestionFontSize(safeStorageGet('clony_five_font'))}">${escapeHtml(fiveText(g.question))}</div><div id="fiveRing" class="five-clock" aria-live="polite"><span id="fiveTime">✦</span></div><button class="btn primary five-go" id="fiveGo">${say('شروع شمارش','Start countdown')}</button>${nextPlayer===null?'':`<div class="five-next-player"><span class="five-next-icon" aria-hidden="true">✦</span><span class="five-next-label">${say('نفر بعدی','Up next')}</span><strong>${escapeHtml(g.names[nextPlayer])}</strong></div>`}<div class="actions five-scoring ${fullScoring?'':'five-scoring-simple'}"><button class="btn primary" id="fiveCorrect" disabled>${fullScoring?'✓ +1':'✓'}</button><button class="btn" id="fiveHalf" disabled>${fullScoring?'½ +0.5':say('سگ خورد','Close enough!')}</button><button class="btn" id="fiveWrong" disabled>${fullScoring?'✕ −1':'✕'}</button>${fullScoring?'<button class="btn" id="fiveNeutral" disabled>0</button>':''}</div><div class="actions"><button class="btn ghost" id="fiveSkip" ${g.skipLeft?'':'disabled'}>${say('تعویض سؤال','Swap question')} −۰٫۵ (${g.skipLeft})</button><button class="btn ghost" id="fiveEnd">${say('پایان بازی','End game')}</button></div><div id="fiveNote" class="muted"></div></div>`;
  $('fiveChangeCategories').onclick=()=>{
   if(stage.classList.contains('is-running'))pause();
   openFiveCategories();
  };
  let started=false,paused=false,remaining=seconds*1000,end=0,previous=-1;const clock=$('fiveTime'),go=$('fiveGo'),stage=fiveView.querySelector('.five-stage');
 const skip=$('fiveSkip');
 const scoring=[[$('fiveCorrect'),1],[$('fiveHalf'),.5],[$('fiveWrong'),-1],[$('fiveNeutral'),0]]
  .filter(([button])=>button);
 function setScoringEnabled(enabled){
  for(const [button] of scoring)button.disabled=!enabled;
 }
 function tick(){
  if(fiveGame!==g||$('fiveTime')!==clock){clearInterval(fiveTick);return;}
  remaining=ClonyRules.remainingTime(end,performance.now());
  const n=Math.ceil(remaining/1000);
  if(n!==previous){
   previous=n;clock.textContent=n;clock.classList.remove('five-pulse');void clock.offsetWidth;clock.classList.add('five-pulse');
  }
  $('fiveRing').style.setProperty('--remaining',`${remaining/(seconds*10)}%`);
  if(!remaining){
   clearInterval(fiveTick);
   stage.classList.remove('is-running','is-paused');stage.classList.add('is-finished');
   go.textContent=say('زمان تمام شد','Time is up');
   go.disabled=skip.disabled=true;
   setScoringEnabled(true);
  }
 }
 function begin(){if(started)return;started=true;resume();}
 function resume(){
  paused=false;
  stage.classList.remove('is-paused');stage.classList.add('is-running');
  setScoringEnabled(false);
  $('fiveNote').textContent='';
  go.textContent=say('توقف','Pause');
  end=performance.now()+remaining;
  tick();
  if(remaining>0)fiveTick=setInterval(tick,40);
 }
 function pause(){
  remaining=ClonyRules.remainingTime(end,performance.now());
  if(!remaining){tick();return;}
  clearInterval(fiveTick);
  paused=true;
  stage.classList.remove('is-running');stage.classList.add('is-paused');
  setScoringEnabled(true);
  go.textContent=say('ادامه','Resume');
  const amount=new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(Math.ceil(remaining/100)/10);
  $('fiveNote').textContent=say(`${amount} ثانیه باقی مانده`,`${amount} seconds remaining`);
 }
 go.onclick=()=>{if(!started)begin();else if(paused)resume();else pause();};$('fiveCard').onclick=begin;$('fiveCard').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();begin();}};

 for(const [button,points] of scoring)button.onclick=()=>{
  if(g.answered||button.disabled)return;
  g.answered=true;g.scores[player]+=points;g.lastPlayer=player;g.turn++;fiveTurn();
 };
 skip.onclick=()=>{
  if(skip.disabled||!g.skipLeft)return;
  if(started&&!paused&&performance.now()>=end){tick();return;}
  if(!ClonyRules.skipQuestion(g,player,fiveUsedQuestions)){
   $('fiveNote').textContent=say('سؤال تازه‌ای برای تعویض باقی نمانده است.','No unseen question is available to swap.');
   return;
  }
  fiveTurn(true);
 };
 $('fiveEnd').onclick=()=>{if(confirm(say('بازی تمام شود؟','End the game?')))fiveResults();};
}
function fiveResults(){clearInterval(fiveTick);const g=fiveGame;g.finished=true;fiveView.innerHTML=`<h1>${say('جدول امتیازها','Final scores')}</h1>`;g.names.map((name,i)=>({name,score:g.scores[i]})).sort((a,b)=>b.score-a.score).forEach(p=>{const row=document.createElement('div');row.className='score-row';const n=document.createElement('strong'),v=document.createElement('span');n.textContent=p.name;v.textContent=formatScore(p.score);row.append(n,v);fiveView.append(row)});const b=document.createElement('button');b.className='btn primary full';b.textContent=tr('newGame');b.onclick=fiveSetup;fiveView.append(b)}
function openFiveAdmin(){bank=fiveBank;$('rentryUrl').value=fiveUrl;previewBank=null;$('previewBox').classList.add('hidden');$('pasteText').value='';adminWorking=true;renderFiveTiming();showView('adminView');renderBank();}
const originalBack=$('backToGameBtn').onclick;
$('backToGameBtn').onclick=()=>{if(gameMode==='five'){fiveBank=bank;fiveUrl=$('rentryUrl').value;adminWorking=false;fiveSetup()}else originalBack()};
const originalAdmin=$('adminAccessBtn').onclick;
$('adminAccessBtn').onclick=()=>gameMode==='five'?openFiveAdmin():originalAdmin();
$('fiveModeBtn').onclick=()=>{if((game||fiveGame&&fiveGame.turn<fiveGame.names.length*fiveGame.rounds)&&!confirm(say('بازی جاری پایان یابد و حالت عوض شود؟','End the current game and switch modes?')))return;clearInterval(cardTicker);clearInterval(fiveTick);stopGameTimer();game=null;if(gameMode==='spy'){spyBank=bank;spyUrl=$('rentryUrl').value;gameMode='five';bank=fiveBank;$('rentryUrl').value=fiveUrl;$('fiveModeBtn').textContent='SPY';fiveSetup()}else{if(adminWorking)fiveBank=bank;gameMode='spy';bank=spyBank;$('rentryUrl').value=spyUrl;fiveGame=null;$('fiveModeBtn').textContent='5SR';showView('setupView');renderBank()}};
function syncFiveBankResetLabel(){
 $('resetBankBtn').textContent=gameMode==='five'?say('بازگشت به سؤال‌های پیش‌فرض','Restore default questions'):tr('resetBank');
}
$('resetBankBtn').onclick=()=>{
 const restoringFive=gameMode==='five';
 if(!confirm(restoringFive?say('بانک فعلی با سؤال‌های پیش‌فرض جایگزین بشه؟','Replace the current bank with the default questions?'):tr('resetConfirm')))return;
 bank=restoringFive?structuredClone(fiveSample):parseBank(sample);
 saveBank();
 renderBank();
};
const originalLanguage=applyLanguage;
applyLanguage=function(){originalLanguage();if(gameMode==='five'&&adminWorking){renderFiveTiming();syncFiveBankResetLabel();}if(gameMode==='five'&&!fiveGame&&!adminWorking&&!fiveView.classList.contains('hidden'))fiveSetup();if(gameMode==='spy'&&game)syncRoleButton()};
$('secretRuleEnabled').checked=false;
applyLanguage();

const originalExport=$('exportBtn').onclick;
$('exportBtn').onclick=()=>{if(gameMode!=='five'){originalExport();return}const blob=new Blob([JSON.stringify({format:'5sr-question-bank',version:1,categories:bank},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='5sr-questions.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};

// Navigation and explicit end-of-game identity reveal.
const home=document.createElement('button');home.className='btn ghost';home.id='homeBtn';home.textContent='⌂';home.title='Home';$('langBtn').before(home);
$('langBtn').before($('dealNextWordBtn'));
const endSpy=document.createElement('button');endSpy.className='btn danger full';endSpy.id='endSpyBtn';endSpy.style.marginTop='18px';$('doneView').append(endSpy);
function navState(){const setup=!$('setupView').classList.contains('hidden');$('fiveModeBtn').classList.toggle('hidden',!setup);home.classList.toggle('hidden',setup);$('dealNextWordBtn').classList.toggle('hidden',gameMode!=='spy'||$('dealView').classList.contains('hidden'));endSpy.textContent=say('پایان بازی و نمایش جاسوس‌ها','End game & reveal spies');home.title=say('خانه','Home');}
const navShow=showView;showView=function(id){navShow(id);navState()};
home.onclick=()=>{if((game||fiveGame&&!fiveGame.finished)&&!confirm(say('بازی جاری متوقف شود و به خانه برگردیم؟','Stop the current game and return home?')))return;clearInterval(fiveTick);clearInterval(cardTicker);stopGameTimer();game=null;fiveGame=null;if(gameMode==='five'){fiveBank=bank;fiveUrl=$('rentryUrl').value;gameMode='spy';bank=spyBank;$('rentryUrl').value=spyUrl;adminWorking=false;renderBank()}$('fiveModeBtn').textContent='5SR';showView('setupView')};
endSpy.onclick=()=>{if(!lastSpyGame||!confirm(say('جاسوس‌ها نمایش داده شوند؟','Reveal all spies now?')))return;stopGameTimer();let box=$('spyResults');if(!box){box=document.createElement('div');box.id='spyResults';box.className='status';$('doneView').append(box)}box.replaceChildren();lastSpyGame.roles.forEach((spy,i)=>{if(!spy)return;const row=document.createElement('div');row.textContent=lastSpyGame.names?`${lastSpyGame.names[i]} — ${say('نفر','Player')} ${i+1}`:`${say('بازیکن','Player')} ${i+1}`;box.append(row)});const word=document.createElement('div');word.textContent=tr('yourWord')+': '+lastSpyGame.selected.word;box.append(word)};
const previousStart=$('startBtn').onclick;$('startBtn').onclick=()=>{lastSpyGame=null;$('spyResults')?.remove();previousStart()};
const previousLanguage=applyLanguage;applyLanguage=function(){previousLanguage();navState()};
navState();

function fiveSpecialCategory(name){return name==='Couples'||name==='Spicy'}
function toastFive(message){$('fiveNote').textContent=message}
