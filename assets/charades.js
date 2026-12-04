const pantSample={'حیوانات | 3':['فیل','پنگوئن','گربه'],'حیوانات | 5':['کانگوروی بوکسور','زنبور عسل خشمگین'],'حیوانات | 10':['پنگوئنی که می‌خواهد پرواز یاد بگیرد'],'کارها | 3':['مسواک زدن','آشپزی','عکاسی'],'کارها | 5':['تعویض لاستیک زیر باران','آشپزی با دست شکسته'],'کارها | 10':['فضانوردی که در بی‌وزنی چای می‌ریزد']};
let pantBank;try{pantBank=JSON.parse(safeStorageGet('spy_pant_bank'))||structuredClone(pantSample)}catch{pantBank=structuredClone(pantSample)}
let pantUrl=safeStorageGet('spy_pant_url')||'https://rentry.co/Pan2mime',pantGame=null,pantTick=null,pantAdmin=false;
const pantView=document.createElement('section');pantView.id='pantView';pantView.className='panel hidden';fiveView.before(pantView);
const pantButton=document.createElement('button');pantButton.id='pantModeBtn';pantButton.className='btn ghost';pantButton.textContent='PTM';$('fiveModeBtn').before(pantButton);
home.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>';
home.setAttribute('aria-label',say('خانه','Home'));
const pantShow=showView;showView=function(id){pantView.classList.toggle('hidden',id!=='pantView');pantShow(id);pantButton.classList.toggle('hidden',id!=='setupView');if(id==='pantView')$('adminAccessBtn').classList.remove('hidden')};
function pantSetup(){clearInterval(pantTick);showView('pantView');pantView.innerHTML=`<div class="eyebrow">CHARADES</div><h1>${say('پانتومیم گروهی','Team charades')}</h1><p>${say('اجرا کن، حدس بزن و با گروهت امتیاز جمع کن.','Act it out, guess, and score with your team.')}</p><div id="pantTeams"></div><div class="muted" id="pantTeamCount" aria-live="polite"></div><button class="btn ghost" id="pantAdd">+ ${say('افزودن گروه','Add team')}</button><div class="grid"><div class="field"><label>${say('شیوه بازی','Game mode')}</label><select id="pantMode"><option value="random">${say('کلمه و موضوع شانسی','Random word & category')}</option><option value="category">${say('انتخاب موضوع','Choose category')}</option><option value="speed">${say('سرعتی','Speed round')}</option></select></div><div class="field"><label>${tr('categoryLabel')}</label><select id="pantCategory">${[...new Set(pantEntries().map(w=>w.category))].map(k=>`<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('')}</select></div><div class="field"><label>${say('زمان هر نوبت (ثانیه)','Seconds per turn')}</label><input id="pantSeconds" type="number" min="15" max="300" value="60"></div><div class="field"><label>${say('تعداد دور برای هر گروه','Rounds per team')}</label><input id="pantRounds" type="number" min="1" max="20" value="3"></div></div><p>${say('هر نوبت، بازیگر سختی را انتخاب می‌کند: آسان ۳، متوسط ۵ و سخت ۱۰ امتیاز؛ پاداش سرعت جدا اضافه می‌شود. در تصادفی و انتخاب موضوع، تعویض رایگان فقط پیش از اجراست؛ هر تعویض حین اجرا منفی ۱ است. خرید ۱۵ ثانیه: بار اول و دوم هرکدام منفی ۰٫۵، بار سوم منفی ۱. پاداش سرعت از صفر تا ۳، متناسب با زمان اصلی باقی‌مانده است؛ خرید زمان آن را زیاد نمی‌کند. سرعتی: تعویض نامحدود رایگان، بدون خرید زمان یا پاداش سرعت.','Each actor picks easy (3), medium (5) or hard (10) before the turn; speed bonus is added separately. Random/category: one free change before performing; every in-round skip costs 1. Buy 15 seconds: first and second cost 0.5 each, third costs 1. Speed bonus: 0–3 based on original time remaining; purchased time adds no bonus. Speed: unlimited free skips, no extra time or speed bonus.')}</p><div class="actions"><button id="pantStart" class="btn primary">${tr('start')}</button><button id="pantManage" class="btn">${say('مدیریت کلمات','Manage words')}</button></div><div id="pantError" class="status"></div>`;const updateTeamCount=()=>{$('pantTeamCount').textContent=say('تعداد گروه‌ها: ','Teams: ')+document.querySelectorAll('#pantTeams .pant-name').length;};const add=(name='')=>{const row=document.createElement('div');row.className='team-input';const input=document.createElement('input');input.className='pant-name';input.placeholder=say('نام گروه','Team name');input.value=name;const remove=document.createElement('button');remove.className='btn ghost';remove.textContent='×';remove.onclick=()=>{row.remove();updateTeamCount()};row.append(input,remove);$('pantTeams').append(row);updateTeamCount()};add(say('گروه اول','Team one'));add(say('گروه دوم','Team two'));$('pantAdd').onclick=()=>{if(document.querySelectorAll('.pant-name').length<12)add()};$('pantMode').onchange=()=>{$('pantCategory').disabled=$('pantMode').value!=='category'};$('pantMode').onchange();$('pantStart').onclick=startPant;$('pantManage').onclick=openPantAdmin;}
function startPant(){const names=[...document.querySelectorAll('.pant-name')].map(e=>e.value.trim()).filter(Boolean),seconds=Number($('pantSeconds').value),rounds=Number($('pantRounds').value),mode=$('pantMode').value,category=$('pantCategory').value;const level=3;const pool=pantEntries().filter(w=>mode!=='category'||w.category===category);if(names.length<2||new Set(names).size!==names.length||!Number.isInteger(seconds)||seconds<15||seconds>300||!Number.isInteger(rounds)||rounds<1||rounds>20||!pool.length){$('pantError').textContent=say('حداقل دو گروه با نام متفاوت، زمان ۱۵ تا ۳۰۰ ثانیه، ۱ تا ۲۰ دور و بانک کلمه معتبر لازم است.','Use at least two unique team names, 15–300 seconds, 1–20 rounds and a nonempty word bank.');return}pantGame={names,seconds,rounds,mode,level,pool,deck:[],scores:names.map(()=>0),turn:0,finished:false};pantTurn();}
function pantWord(){const g=pantGame;if(!g.deck.length)g.deck=shuffle([...(g.levelDeck||g.pool)]);g.word=g.deck.pop();$('pantWord').textContent=g.word.word;$('pantCat').textContent=g.word.category+' · '+g.word.points+' '+say('امتیاز','points');}
function pantExecution(){clearInterval(pantTick);const g=pantGame;if(g.turn>=g.names.length*g.rounds)return pantResults();g.running=false;g.settled=false;g.extra=0;g.skips=0;pantView.innerHTML=`<div class="eyebrow">${say('دور','ROUND')} ${Math.floor(g.turn/g.names.length)+1} / ${g.rounds}</div><h1>${escapeHtml(g.names[g.turn%g.names.length])}</h1><button class="btn five-card" id="pantCard">${say('برای نمایش و شروع نوبت ضربه بزنید','Tap to reveal and start the turn')}<small id="pantCat" class="muted"></small><strong id="pantWord"></strong></button><div class="timer-ring" id="pantRing"><div id="pantTime">${g.seconds}</div></div><div class="actions"><button class="btn primary" id="pantCorrect" disabled>✓ ${say('درست گفت','Correct')}</button></div><div class="actions pant-helpers"><button class="btn" id="pantSkip" disabled>↻ ${say('کلمه بعدی −۱','Skip −1')}</button><button class="btn" id="pantExtra" disabled>+15s / −1</button></div><div class="actions"><button class="btn" id="pantNext" disabled>${say('نوبت بعد','Next turn')}</button><button class="btn danger" id="pantEnd">${say('پایان و امتیازها','End & show scores')}</button></div><div class="status" id="pantScore"></div>`;pantHelperLabels();$('pantExtra').classList.toggle('hidden',g.mode==='speed');$('pantCorrect').classList.toggle('speed-correct',g.mode==='speed');if(g.mode==='speed'){$('pantNext').classList.add('hidden');$('pantEnd').before($('pantSkip'));$('pantSkip').classList.add('speed-skip');}updatePantScore();$('pantCard').onclick=()=>{if(g.running||g.settled)return;g.running=true;g.end=performance.now()+g.seconds*1000;const card=$('pantCard');card.firstChild.textContent='';$('pantWord').textContent=g.word.word;$('pantCat').textContent=g.word.category;g.levelDeck=g.pool.filter(w=>w.points===g.level);g.deck=shuffle([...g.levelDeck]);$('pantCorrect').disabled=$('pantSkip').disabled=$('pantExtra').disabled=false;pantTick=setInterval(pantClock,100);pantClock()};$('pantSkip').onclick=()=>{if(!pantActive()||(g.mode!=='speed'&&g.skips>=3))return;if(g.mode!=='speed')g.scores[g.turn%g.names.length]-=1;g.skips++;pantWord();updatePantScore();pantHelperLabels()};$('pantExtra').onclick=()=>{if(!pantActive()||g.mode==='speed'||g.extra>=3)return;g.scores[g.turn%g.names.length]-=g.extra===2?1:.5;g.extra++;g.end+=15000;updatePantScore();pantHelperLabels();pantClock()};$('pantCorrect').onclick=()=>{if(!pantActive())return;const remaining=Math.max(0,(g.end-performance.now())/1000);const bonus=g.mode==='speed'?0:pantTimeBonus(remaining,g.seconds,g.extra);g.scores[g.turn%g.names.length]+=g.word.points+bonus;updatePantScore();if(g.mode==='speed')pantWord();else{settlePant();const note=document.createElement('div');note.className='status';note.textContent=say(`این پاسخ: ${g.word.points} امتیاز پایه + ${bonus} پاداش سرعت`,`This answer: ${g.word.points} base points + ${bonus} speed bonus`);pantView.append(note)}};$('pantNext').onclick=()=>{if(!g.settled)return;g.turn++;pantTurn()};$('pantEnd').onclick=()=>{if(confirm(say('پایان بازی و نمایش امتیازها؟','End game and show scores?')))pantResults()};}
function pantActive(){const g=pantGame;if(!g.running||g.settled)return false;if(performance.now()>=g.end){settlePant();return false}return true}
function pantClock(){const g=pantGame;if(!g||!g.running)return;const left=Math.max(0,g.end-performance.now());$('pantTime').textContent=Math.ceil(left/1000);$('pantRing').style.setProperty('--progress',Math.min(100,left/(g.seconds*10))+'%');if(!left)settlePant()}
function updatePantScore(){pantGame.scores=pantGame.scores.map(roundScore);$('pantScore').textContent=pantGame.names.map((n,i)=>n+': '+formatScore(pantGame.scores[i])).join(' · ')}
function settlePant(){if(pantGame.settled)return;clearInterval(pantTick);pantGame.running=false;pantGame.settled=true;for(const id of ['pantCorrect','pantSkip','pantExtra'])$(id).disabled=true;$('pantNext').disabled=false;if(pantGame.mode==='speed'){pantGame.turn++;pantTurn()}}
function pantResults(){clearInterval(pantTick);pantGame.finished=true;pantGame.running=false;pantView.innerHTML='<h1>'+say('امتیاز نهایی گروه‌ها','Final team scores')+'</h1>';pantGame.names.map((n,i)=>({name:n,score:roundScore(pantGame.scores[i])})).sort((a,b)=>b.score-a.score).forEach(p=>{const row=document.createElement('div');row.className='score-row';const n=document.createElement('strong'),v=document.createElement('span');n.textContent=p.name;v.textContent=formatScore(p.score);row.append(n,v);pantView.append(row)});const b=document.createElement('button');b.className='btn primary full';b.textContent=tr('newGame');b.onclick=pantSetup;pantView.append(b)}
function openPantAdmin(){pantAdmin=true;bank=pantBank;$('rentryUrl').value=pantUrl;previewBank=null;$('previewBox').classList.add('hidden');$('pasteText').value='';showView('adminView');renderBank();}
const pantSave=saveBank;saveBank=function(){if(gameMode==='pant'){pantBank=bank;pantUrl=$('rentryUrl').value.trim();safeStorageSet('spy_pant_bank',JSON.stringify(bank));safeStorageSet('spy_pant_url',pantUrl)}else pantSave()};
const pantBack=$('backToGameBtn').onclick;$('backToGameBtn').onclick=()=>{if(gameMode==='pant'){pantBank=bank;pantUrl=$('rentryUrl').value;pantAdmin=false;pantSetup()}else pantBack()};
const pantAdminClick=$('adminAccessBtn').onclick;$('adminAccessBtn').onclick=()=>gameMode==='pant'?openPantAdmin():pantAdminClick();
const pantReset=$('resetBankBtn').onclick;$('resetBankBtn').onclick=()=>{if(gameMode!=='pant')return pantReset();if(confirm(tr('resetConfirm'))){bank=structuredClone(pantSample);saveBank();renderBank()}};
const pantExport=$('exportBtn').onclick;$('exportBtn').onclick=()=>{if(gameMode!=='pant')return pantExport();const blob=new Blob([JSON.stringify({format:'charades-bank',version:1,categories:bank},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='charades-bank.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
pantButton.onclick=()=>{spyBank=bank;spyUrl=$('rentryUrl').value;gameMode='pant';bank=pantBank;$('rentryUrl').value=pantUrl;pantGame=null;pantSetup()};
const pantHome=home.onclick;home.onclick=()=>{if(gameMode!=='pant')return pantHome();if(pantGame&&!pantGame.finished&&!confirm(say('بازی متوقف شود؟','Stop the current game?')))return;clearInterval(pantTick);pantBank=bank;pantUrl=$('rentryUrl').value;pantGame=null;pantAdmin=false;gameMode='spy';bank=spyBank;$('rentryUrl').value=spyUrl;showView('setupView');renderBank()};
const pantLanguage=applyLanguage;applyLanguage=function(){pantLanguage();pantButton.textContent='PTM';home.setAttribute('aria-label',say('خانه','Home'));if(gameMode==='pant'&&!pantGame&&!pantAdmin&&!pantView.classList.contains('hidden'))pantSetup()};
showView('setupView');

function pantEntries(){return Object.entries(pantBank).flatMap(([key,words])=>{const normalized=key.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));const match=normalized.match(/^(.*?)\s*[|:]\s*(1|2|3|5|10)\s*$/);return words.map(word=>({category:match?match[1].trim():key,points:match?({1:3,2:5,3:3,5:5,10:10}[Number(match[2])]):3,word}))})}
// Appearance settings shared by every game.
const appearance=document.createElement('section');appearance.className='status';appearance.id='appearanceSettings';$('adminView').prepend(appearance);
const systemTheme=window.matchMedia('(prefers-color-scheme: dark)');
let themePreference=safeStorageGet('clony_theme')||'system';
if (!['system','light','dark'].includes(themePreference)) themePreference='system';

function syncClonyTheme(){
  const theme=themePreference==='system'?(systemTheme.matches?'dark':'light'):themePreference;
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#11131a':'#f2f2f7';
  if (!safeStorageGet('spy_accent')) setClonyAccent(theme==='dark'?'#92beff':'#065fc5');
}
function setClonyAccent(color){
  const rgb=color.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255);
  const [r,g,b]=rgb.map(channel=>channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4);
  const luminance=.2126*r+.7152*g+.0722*b;
  document.documentElement.style.setProperty('--red',color);
  document.documentElement.style.setProperty('--red2',color);
  document.documentElement.style.setProperty('--accent-ink',luminance>.179?'#111':'#fff');
  const input=$('accentColor');
  if(input)input.value=color;
}
function setClonyFontScale(size){
  document.documentElement.style.setProperty('--font-scale',size/100);
  $('fontPercent').textContent=new Intl.NumberFormat(lang,{style:'percent'}).format(size/100);
  $('fontSmaller').disabled=size<=80;
  $('fontLarger').disabled=size>=140;
}
if(systemTheme.addEventListener)systemTheme.addEventListener('change',syncClonyTheme);
else systemTheme.addListener(syncClonyTheme);
syncClonyTheme();
function themeButtons(){
  return [
    ['light','sun',say('روشن','Light')],
    ['dark','moon',say('تیره','Dark')],
    ['system','system',say('دستگاه','System')]
  ].map(([value,icon,label])=>`<button type="button" class="theme-option" data-theme-value="${value}" aria-pressed="${themePreference===value}"><span class="theme-preview ${value}" aria-hidden="true">${clonyIcon(icon)}</span><span>${label}</span></button>`).join('');
}
function appearanceUI(){
  const initialScale=Number(safeStorageGet('spy_font_scale')||100);
  let fontSize=Math.max(80,Math.min(140,Number.isFinite(initialScale)?initialScale:100));
  appearance.innerHTML=`
    <div class="setting-group">
      <h2 id="themeLabel">${say('تم','Theme')}</h2>
      <div class="theme-options" role="group" aria-labelledby="themeLabel">${themeButtons()}</div>
    </div>
    <div class="setting-group setting-list">
      <div class="setting-row"><label for="accentColor">${say('رنگ تأکیدی','Accent color')}</label><input type="color" id="accentColor"></div>
      <div class="setting-row"><span id="fontLabel">${say('اندازهٔ نوشته','Text size')}</span>
        <div class="text-stepper" role="group" aria-labelledby="fontLabel">
          <button type="button" id="fontSmaller" aria-label="${say('کوچک‌تر کردن نوشته','Decrease text size')}">${clonyIcon('minus')}</button>
          <output id="fontPercent" aria-live="polite"></output>
          <button type="button" id="fontLarger" aria-label="${say('بزرگ‌تر کردن نوشته','Increase text size')}">${clonyIcon('plus')}</button>
        </div>
      </div>
    </div>
    <button class="btn ghost" id="resetAppearance">${say('بازنشانی ظاهر','Reset appearance')}</button>`;
  const options=appearance.querySelectorAll('.theme-option');
  for(const option of options){
    option.onclick=()=>{
      themePreference=option.dataset.themeValue;
      safeStorageSet('clony_theme',themePreference);
      syncClonyTheme();
      for(const button of options)button.setAttribute('aria-pressed',String(button===option));
    };
  }
  $('accentColor').oninput=()=>{
    const color=$('accentColor').value;
    safeStorageSet('spy_accent',color);
    setClonyAccent(color);
  };
  function changeTextSize(delta){
    fontSize=Math.max(80,Math.min(140,fontSize+delta));
    safeStorageSet('spy_font_scale',String(fontSize));
    setClonyFontScale(fontSize);
  }
  $('fontSmaller').onclick=()=>changeTextSize(-5);
  $('fontLarger').onclick=()=>changeTextSize(5);
  $('resetAppearance').onclick=()=>{
    themePreference='system';
    safeStorageSet('clony_theme',themePreference);
    safeStorageSet('spy_accent','');
    safeStorageSet('spy_font_scale','100');
    syncClonyTheme();
    appearanceUI();
    $('resetAppearance').focus();
  };
  setClonyAccent(safeStorageGet('spy_accent')||(document.documentElement.dataset.theme==='dark'?'#92beff':'#065fc5'));
  setClonyFontScale(fontSize);
}
const appearanceLanguage=applyLanguage;applyLanguage=function(){appearanceLanguage();appearanceUI()};appearanceUI();

function pantTimeBonus(remaining,originalSeconds,extras){
 const originalRemaining=Math.max(0,Math.min(originalSeconds,remaining-extras*15));
 return Math.round(3*originalRemaining/originalSeconds*10)/10;
}
function pantHelperLabels(){const g=pantGame;if(!g)return;
 const left=Math.max(0,3-g.skips),timeLeft=Math.max(0,3-g.extra);
 $('pantSkip').textContent=g.mode==='speed'?say('تغییر کلمه · رایگان','Change word · free'):say(`تغییر کلمه · ${left} بار باقی · −۱`,`Change word · ${left} left · −1`);
 $('pantExtra').textContent=say(`۱۵ ثانیه اضافه · ${timeLeft} بار باقی · −${g.extra===2?1:0.5}`,`+15 seconds · ${timeLeft} left · −${g.extra===2?1:0.5}`);
 if(g.mode!=='speed'&&left===0){$('pantSkip').disabled=true;$('pantSkip').textContent=say('تغییر کلمه · تمام شد','Change word · none left')}
 if(timeLeft===0){$('pantExtra').disabled=true;$('pantExtra').textContent=say('زمان اضافه · تمام شد','Extra time · none left')}
}

// Private actor preparation: handoff -> difficulty -> preview -> timed performance.
function pantTurn(){clearInterval(pantTick);const g=pantGame;if(g.turn>=g.names.length*g.rounds)return pantResults();g.running=false;g.settled=false;g.preSwap=1;g.levelDeck=null;g.deck=[];showView('pantView');const name=g.names[g.turn%g.names.length];pantView.innerHTML=`<div class="eyebrow">${say('دور','ROUND')} ${Math.floor(g.turn/g.names.length)+1}</div><h1>${say('گوشی را به گروه «'+escapeHtml(name)+'» بدهید','Pass the phone to team “'+escapeHtml(name)+'”')}</h1><div class="player">${escapeHtml(name)}</div><p>${say('فقط بازیگر باید کلمه را ببیند.','Only the actor should see the word.')}</p><button class="btn primary full" id="pantReady">${say('آماده‌ام!','I’m ready!')}</button>`;$('pantReady').onclick=pantDifficulty;}
function pantDifficulty(){const g=pantGame;const name=g.names[g.turn%g.names.length];pantView.innerHTML=`<h2>${escapeHtml(name)}</h2><h1>${say('سختی را انتخاب کن','Choose difficulty')}</h1><p>${say('هرچه سخت‌تر = امتیاز بیشتر!','Harder challenge = more points!')}</p><div id="pantLevels" class="difficulty-list"></div><button class="btn ghost full" id="pantPrepBack">${say('→ بازگشت','← Back')}</button>`;for(const [level,fa,en] of [[3,'آسان','Easy'],[5,'متوسط','Medium'],[10,'سخت','Hard']]){const b=document.createElement('button');b.className='btn difficulty-option';b.textContent='⭐'.repeat({3:1,5:2,10:3}[level])+' '+say(fa,en)+' · +'+level+' '+say('امتیاز','points');b.disabled=!g.pool.some(w=>w.points===level);b.onclick=()=>{g.level=level;g.levelDeck=g.pool.filter(w=>w.points===level);g.deck=shuffle([...g.levelDeck]);g.word=g.deck.pop();if(g.mode==='speed'){pantExecution();$('pantCard').onclick()}else pantPreview()};$('pantLevels').append(b)}$('pantPrepBack').onclick=pantTurn;}
function pantPreview(){const g=pantGame;pantView.innerHTML=`<h2>${escapeHtml(g.names[g.turn%g.names.length])}</h2><div class="eyebrow">${say('کلمه شما','Your word')}</div><div class="private-word"><div class="stars">${'⭐'.repeat({3:1,5:2,10:3}[g.level])}</div><div class="muted">${escapeHtml(g.word.category)}</div><h1>${escapeHtml(g.word.word)}</h1></div><div class="actions"><button class="btn primary" id="pantPerform">${say('اجرا می‌کنم!','Let’s perform!')}</button><button class="btn" id="pantPreSwap" ${g.preSwap?'':'disabled'}>${say('عوض کن','Change word')} (${g.preSwap} ${say('بار','left')})</button></div>`;$('pantPreSwap').onclick=()=>{if(!g.preSwap)return;const alternatives=g.levelDeck.filter(w=>w.word!==g.word.word||w.category!==g.word.category);if(!alternatives.length)return;g.preSwap--;g.word=alternatives[Math.floor(Math.random()*alternatives.length)];pantPreview()};if(!g.levelDeck.some(w=>w.word!==g.word.word||w.category!==g.word.category))$('pantPreSwap').disabled=true;$('pantPerform').onclick=()=>{pantExecution();$('pantCard').onclick()};}

function roundScore(value){return Math.round((value+Number.EPSILON)*10)/10}
function formatScore(value){return String(roundScore(value))}
