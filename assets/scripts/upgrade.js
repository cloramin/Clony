let lastSpyGame=null;
// Shared card interaction and independent 5-second challenge mode.
const say=(fa,en)=>lang==='fa'?fa:en;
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
const fiveSample={'عمومی / General':['سه حیوان نام ببر / Name three animals','سه میوه نام ببر / Name three fruits','سه کشور نام ببر / Name three countries','سه ورزش نام ببر / Name three sports','سه چیز قرمز نام ببر / Name three red things','سه شغل نام ببر / Name three jobs','سه وسیله آشپزخانه نام ببر / Name three kitchen utensils','سه شهر نام ببر / Name three cities']};
let spyBank=bank,spyUrl=$('rentryUrl').value,fiveUrl=safeStorageGet('spy_5sr_url')||'https://rentry.co/5s-rule',fiveBank;
try{fiveBank=JSON.parse(safeStorageGet('spy_5sr_bank'))||structuredClone(fiveSample)}catch{fiveBank=structuredClone(fiveSample)}
const fiveView=document.createElement('section');fiveView.id='fiveView';fiveView.className='panel hidden';$('setupView').before(fiveView);
const baseShowView=showView;
showView=function(id){fiveView.classList.toggle('hidden',id!=='fiveView');baseShowView(id);fiveTimingPanel.classList.toggle('hidden',id!=='adminView'||gameMode!=='five');if(id==='fiveView')$('adminAccessBtn').classList.remove('hidden')};
const baseSaveBank=saveBank;
saveBank=function(){if(gameMode==='five'){fiveBank=bank;fiveUrl=$('rentryUrl').value.trim();safeStorageSet('spy_5sr_bank',JSON.stringify(fiveBank));safeStorageSet('spy_5sr_url',fiveUrl)}else{baseSaveBank();spyBank=bank;spyUrl=$('rentryUrl').value.trim()}};
function fiveText(text){const parts=text.split(' / ');return parts.length===2?(lang==='fa'?parts[0]:parts[1]):text}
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
}
function formatFiveSeconds(seconds){
  return new Intl.NumberFormat(lang).format(seconds);
}
function fiveSetup(){clearInterval(fiveTick);showView('fiveView');fiveView.innerHTML=`<div class="eyebrow">5 SECONDS RULE</div><h1>${say('چالش ۵ ثانیه','5-Second Challenge')}</h1><p>${say(`کارت را نگه دار و سؤال را بخوان؛ با رها کردن، زمان شروع می‌شود. عادی ${formatFiveSeconds(fiveTiming.normal)} ثانیه، ویژه ${formatFiveSeconds(fiveTiming.special)} ثانیه. پاسخ درست ۱، نگفتن منفی ۱ و سگ خورد نیم امتیاز دارد.`,`Hold to read, release to start. Normal: ${formatFiveSeconds(fiveTiming.normal)} seconds; special: ${formatFiveSeconds(fiveTiming.special)} seconds. Answered: +1, missed: −1, close enough: +0.5.`)}</p><label>${say('نام بازیکنان؛ هر نفر در یک خط','Player names; one per line')}</label><textarea id="fiveNames" rows="3"></textarea><div class="field secret-rule-field"><label class="secret-rule-option" for="fiveSpecial"><span class="secret-rule-icon">✦</span><span class="secret-rule-copy"><strong>${say('سؤال‌های ویژه','Special questions')}</strong><small>${say('سؤال‌هایی دربارهٔ رابطه، اعتراف‌ها و رفتار اجتماعی.','Questions about relationships, confessions, and social prompts.')}</small></span><span class="secret-switch"><input id="fiveSpecial" type="checkbox"><i></i></span></label></div><div class="grid"><div class="field"><label>${say('تعداد دور','Rounds per player')}</label><input id="fiveRounds" type="number" min="1" max="20" value="3"></div><div class="field"><label>${tr('categoryLabel')}</label><select id="fiveCategory"><option value="__all__">${tr('allCategories')}</option>${Object.keys(fiveBank).filter(k=>!fiveSpecialCategory(k)).map(k=>`<option value="${escapeHtml(k)}">${escapeHtml(fiveText(k))}</option>`).join('')}</select></div></div><div class="actions"><button class="btn primary" id="fiveStart">${tr('start')}</button><button class="btn" id="fiveAdmin">${say('مدیریت سؤال‌ها','Manage questions')}</button></div><div class="status" id="fiveStatus"></div>`;$('fiveNames').value=fiveGame?fiveGame.names.join('\n'):getPlayerNames().join('\n');$('fiveSpecial').onchange=()=>{const current=$('fiveCategory').value;const cats=Object.keys(fiveBank).filter(k=>$('fiveSpecial').checked||!fiveSpecialCategory(k));$('fiveCategory').innerHTML='<option value="__all__">'+tr('allCategories')+'</option>'+cats.map(k=>'<option value="'+escapeHtml(k)+'">'+escapeHtml(fiveText(k))+'</option>').join('');if(cats.includes(current))$('fiveCategory').value=current};$('fiveStart').onclick=startFive;$('fiveAdmin').onclick=openFiveAdmin;}
function startFive(){const names=$('fiveNames').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),rounds=Number($('fiveRounds').value),cat=$('fiveCategory').value;const special=$('fiveSpecial').checked;const pool=Object.entries(fiveBank).filter(([k])=>(special||!fiveSpecialCategory(k))&&(cat==='__all__'||cat===k)).flatMap(([,qs])=>qs);if(names.length<2||names.length>20||!Number.isInteger(rounds)||rounds<1||rounds>20||!pool.length){$('fiveStatus').textContent=say('۲ تا ۲۰ بازیکن، ۱ تا ۲۰ دور و یک بانک سؤال معتبر لازم است.','Enter 2–20 players, 1–20 rounds and a nonempty question bank.');return}fiveGame={names,rounds,seconds:fiveTiming[special?'special':'normal'],scores:names.map(()=>0),turn:0,pool:shuffle([...pool]),deck:[],answered:false};fiveTurn();}
function fiveTurn(replacement=false){clearInterval(fiveTick);const g=fiveGame;if(g.turn>=g.names.length*g.rounds){fiveResults();return}g.answered=false;g.revealed=false;if(!replacement)g.skipLeft=1;const previous=g.question;if(!g.deck.length)g.deck=shuffle([...g.pool]);if(replacement){g.deck=g.deck.filter(q=>q!==previous);if(!g.deck.length)g.deck=shuffle(g.pool.filter(q=>q!==previous))}g.question=g.deck.pop();fiveView.innerHTML=`<div class="eyebrow">${say('دور','ROUND')} ${Math.floor(g.turn/g.names.length)+1} / ${g.rounds}</div><h1>${escapeHtml(g.names[g.turn%g.names.length])}</h1><button class="btn five-card" id="fiveCard">${say('برای مشاهده ضربه بزنید','Tap to reveal')}</button><div class="timer-ring" id="fiveRing"><div id="fiveTime">${g.seconds}</div></div><div class="actions"><button class="btn primary" id="fiveCorrect" disabled>✓ ${say('گفت · یک امتیاز','Answered · +1')}</button><button class="btn" id="fiveWrong" disabled>✕ ${say('نگفت · منفی یک','Missed · −1')}</button></div><div class="actions"><button class="btn" id="fiveHalf" disabled>½ ${say('سگ خورد! · نیم امتیاز','Close enough! · +0.5')}</button></div><div class="actions"><button class="btn" id="fiveNeutral" disabled>${say('بدون امتیاز','No score')}</button></div><div class="actions"><button class="btn ghost" id="fiveSkip" ${g.skipLeft?'':'disabled'}>${say('سؤال بعدی','Next question')} (${g.skipLeft})</button></div><div class="actions"><button class="btn danger" id="fiveEnd">${say('پایان بازی و محاسبه امتیازها','End game & show scores')}</button></div><div class="status" id="fiveNote">${say('کارت را نگه دارید تا سؤال را بخوانید؛ سپس رها کنید.','Hold the card to read the question, then release.')}</div>`;const card=$('fiveCard');let holding=false,started=false,end=0;
const beginCountdown=()=>{if(started||!g.revealed)return;started=true;end=performance.now()+g.seconds*1000;
 const tick=()=>{if(!$('fiveTime')){clearInterval(fiveTick);return}const left=Math.max(0,end-performance.now());$('fiveTime').textContent=Math.ceil(left/1000);$('fiveRing').style.setProperty('--progress',left/(g.seconds*10)+'%');if(!left){clearInterval(fiveTick);$('fiveCorrect').disabled=$('fiveWrong').disabled=$('fiveHalf').disabled=$('fiveNeutral').disabled=false}};tick();fiveTick=setInterval(tick,40);$('fiveNote').textContent=say('زمان شروع شد؛ نگه داشتن دوباره کارت، زمان را متوقف نمی‌کند.','Timer started. Holding the card again will not pause it.');};
const readQuestion=()=>{if(g.revealed)return;g.revealed=true;card.classList.add('challenge-revealed');card.textContent=fiveText(g.question);$('fiveNote').textContent=say('سؤال را بخوان؛ با برداشتن انگشت، شمارش شروع می‌شود.','Read the question. Release to start the countdown.');};
card.style.touchAction='none';card.style.userSelect='none';
card.onpointerdown=e=>{if(e.button!==0||started||holding)return;e.preventDefault();holding=true;card.setPointerCapture(e.pointerId);readQuestion()};
const release=()=>{if(!holding)return;holding=false;beginCountdown()};
card.onpointerup=release;card.onpointercancel=release;card.onlostpointercapture=release;
card.oncontextmenu=e=>e.preventDefault();
card.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat&&!started){e.preventDefault();holding=true;readQuestion()}};
card.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();release()}};
card.onblur=release;
card.onclick=()=>{if(!g.revealed){readQuestion();beginCountdown()}};
const record=points=>{if(g.answered||!g.revealed||!$('fiveCorrect')||$('fiveCorrect').disabled)return;g.answered=true;g.scores[g.turn%g.names.length]+=points;g.turn++;fiveTurn()};$('fiveCorrect').onclick=()=>record(1);$('fiveWrong').onclick=()=>record(-1);$('fiveNeutral').onclick=()=>record(0);$('fiveSkip').onclick=()=>{if(!g.skipLeft||g.answered)return;if(!g.pool.some(q=>q!==g.question)){toastFive(say('سؤال دیگری در این انتخاب وجود ندارد.','No other question is available.'));return}g.skipLeft=0;clearInterval(fiveTick);fiveTurn(true);$('fiveCard').onclick()};$('fiveHalf').onclick=()=>record(.5);$('fiveEnd').onclick=()=>{if(confirm(say('بازی تمام شود و امتیازهای ثبت‌شده نمایش داده شود؟','End the game and show recorded scores?'))){g.finished=true;fiveResults()}};}
function fiveResults(){clearInterval(fiveTick);const g=fiveGame;g.finished=true;fiveView.innerHTML=`<h1>${say('جدول امتیازها','Final scores')}</h1>`;g.names.map((name,i)=>({name,score:g.scores[i]})).sort((a,b)=>b.score-a.score).forEach(p=>{const row=document.createElement('div');row.className='score-row';const n=document.createElement('strong'),v=document.createElement('span');n.textContent=p.name;v.textContent=formatScore(p.score);row.append(n,v);fiveView.append(row)});const b=document.createElement('button');b.className='btn primary full';b.textContent=tr('newGame');b.onclick=fiveSetup;fiveView.append(b)}
function openFiveAdmin(){bank=fiveBank;$('rentryUrl').value=fiveUrl;previewBank=null;$('previewBox').classList.add('hidden');$('pasteText').value='';adminWorking=true;renderFiveTiming();showView('adminView');renderBank();}
const originalBack=$('backToGameBtn').onclick;
$('backToGameBtn').onclick=()=>{if(gameMode==='five'){fiveBank=bank;fiveUrl=$('rentryUrl').value;adminWorking=false;fiveSetup()}else originalBack()};
const originalAdmin=$('adminAccessBtn').onclick;
$('adminAccessBtn').onclick=()=>gameMode==='five'?openFiveAdmin():originalAdmin();
$('fiveModeBtn').onclick=()=>{if((game||fiveGame&&fiveGame.turn<fiveGame.names.length*fiveGame.rounds)&&!confirm(say('بازی جاری پایان یابد و حالت عوض شود؟','End the current game and switch modes?')))return;clearInterval(cardTicker);clearInterval(fiveTick);stopGameTimer();game=null;if(gameMode==='spy'){spyBank=bank;spyUrl=$('rentryUrl').value;gameMode='five';bank=fiveBank;$('rentryUrl').value=fiveUrl;$('fiveModeBtn').textContent='SPY';fiveSetup()}else{if(adminWorking)fiveBank=bank;gameMode='spy';bank=spyBank;$('rentryUrl').value=spyUrl;fiveGame=null;$('fiveModeBtn').textContent='5SR';showView('setupView');renderBank()}};
$('resetBankBtn').onclick=()=>{if(!confirm(tr('resetConfirm')))return;bank=gameMode==='five'?structuredClone(fiveSample):parseBank(sample);saveBank();renderBank()};
const originalLanguage=applyLanguage;
applyLanguage=function(){originalLanguage();if(gameMode==='five'&&adminWorking)renderFiveTiming();if(gameMode==='five'&&!fiveGame&&!adminWorking&&!fiveView.classList.contains('hidden'))fiveSetup();if(gameMode==='spy'&&game)syncRoleButton()};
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

function fiveSpecialCategory(name){return /اسپایسی|ویژه|دوستی|خجالت|اعتراف|رفتار اجتماعی|رابطه|قرار|spicy|special|friendship|confession|social|relationship|dating|embarrass/i.test(name)}
function toastFive(message){$('fiveNote').textContent=message}
