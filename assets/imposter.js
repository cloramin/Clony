const imposter = (() => {
  const name = 'Odd One Out';
  const logo = './assets/imposter-logo.png';
  const view = document.createElement('section');
  view.id = 'imposterView';
  view.className = 'panel hidden';
  $('setupView').before(view);

  const bankKey = 'clony_imposter_bank_v1';
  const urlKey = 'clony_imposter_url';
  let questionBank = loadBank();
  let databaseUrl = safeStorageGet(urlKey) || 'https://rentry.co/odd_one_out';
  let adminOpen = false;
  let category = '__all__';
  let timerMinutes = 0;
  let discussionTimer;
  let round = null;
  let questionOrder = [];
  let lastQuestion;

  function localize(text) {
    const [fa,en] = text.split(' / ',2);
    return lang === 'en' && en ? en : fa;
  }

  function isBank(candidate) {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return false;
    const categories = Object.entries(candidate);
    return categories.length > 0 && categories.every(([name,rows]) =>
      name.trim() && Array.isArray(rows) && rows.length > 0 && rows.every(row => {
        if (typeof row !== 'string') return false;
        const parts = row.split('|').map(part => part.trim());
        return parts.length === 3 && parts.every(Boolean) && parts[1] !== parts[2];
      })
    );
  }

  function loadBank() {
    try {
      const saved = JSON.parse(safeStorageGet(bankKey));
      if (isBank(saved)) {
        // The original built-in deck consisted of these first four categories.
        const previousDefault = Object.entries(clonyImposterQuestions).slice(0,4);
        const isPreviousDefault = Object.keys(saved).length === previousDefault.length &&
          previousDefault.every(([key,rows]) =>
            saved[key]?.length === rows.length && rows.every((row,i)=>saved[key][i]===row)
          );
        if (!isPreviousDefault) return saved;
      }
    } catch {}
    return structuredClone(clonyImposterQuestions);
  }

  const previousValidateBank = validateBankImport;
  validateBankImport = candidate => {
    if (gameMode !== 'imposter') return previousValidateBank(candidate);
    if (isBank(candidate) && !parsedSecretRules?.length) return true;
    setStatus(say(
      'هر خط باید به شکل «سؤال | موقعیت اول | موقعیت دوم» باشه.',
      'Use one question per line in the format “Question | First situation | Second situation”.'
    ),'error');
    return false;
  };

  function saveUrl() {
    databaseUrl = $('rentryUrl').value.trim();
    safeStorageSet(urlKey,databaseUrl);
  }

  const previousSaveBank = saveBank;
  saveBank = function(){
    if (gameMode !== 'imposter') return previousSaveBank();
    questionBank = bank;
    safeStorageSet(bankKey,JSON.stringify(questionBank));
    saveUrl();
    questionOrder = [];
    lastQuestion = undefined;
  };

  function localizeAdmin() {
    document.querySelector('[data-i18n="wordBankTitle"]').textContent = say(`مدیریت سؤال‌های ${name}`,`${name} question bank`);
    document.querySelector('[data-i18n="wordBankIntro"]').textContent = say(
      'لینک بانک Rentry رو وارد کن یا فایل TXT و JSON رو بذار. زیر هر [دسته]، سؤال‌ها رو با فرمت «سؤال | موقعیت اول | موقعیت دوم» بنویس.',
      'Load your Rentry bank or import TXT or JSON. Under each [category], use “Question | First situation | Second situation”.'
    );
    $('pasteText').placeholder = say('[مهمونی]\nچند نفر دعوت می‌کنی؟ | تولد | عروسی','[Parties]\nHow many people would you invite? | Birthday | Wedding');
  }

  function openAdmin() {
    adminOpen = true;
    bank = questionBank;
    $('rentryUrl').value = databaseUrl;
    previewBank = null;
    $('previewBox').classList.add('hidden');
    $('pasteText').value = '';
    showView('adminView');
    renderBank();
    localizeAdmin();
  }

  function closeAdmin() {
    if (!adminOpen) return;
    saveUrl();
    adminOpen = false;
    document.querySelector('[data-i18n="wordBankTitle"]').textContent = tr('wordBankTitle');
    document.querySelector('[data-i18n="wordBankIntro"]').textContent = tr('wordBankIntro');
    $('pasteText').placeholder = '[شغل]\nپزشک\nمعلم\n\n[حیوان]\nشیر\nببر';
  }

  const previousResetBank = $('resetBankBtn').onclick;
  $('resetBankBtn').onclick = () => {
    if (gameMode !== 'imposter') return previousResetBank();
    if (!confirm(tr('resetConfirm'))) return;
    bank = structuredClone(clonyImposterQuestions);
    saveBank();
    renderBank();
    $('previewBox').classList.add('hidden');
  };

  const previousExportBank = $('exportBtn').onclick;
  $('exportBtn').onclick = () => {
    if (gameMode !== 'imposter') return previousExportBank();
    const file = new Blob([JSON.stringify({format:'imposter-question-bank',version:1,categories:questionBank},null,2)],{type:'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'odd-one-out-questions.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),1500);
  };

  function showSetup() {
    if (category !== '__all__' && !Object.hasOwn(questionBank,category)) category = '__all__';
    view.innerHTML = `
      <div class="eyebrow">${tr('setupEyebrow')}</div>
      <div class="imposter-heading">
        <img src="${logo}" alt="">
        <h1 dir="ltr">${name}</h1>
      </div>
      <p>${say(
        'هر نفر کارت خودش رو می‌بینه و جوابش رو بلند می‌گه. به یکی‌تون یه موقعیت متفاوت می‌رسه. بعد از آخرین جواب، سؤالِ جمع رو ببینین و حدس بزنین جواب کی از همه عجیب‌تر بود.',
        'Everyone reads their own card and answers out loud. One player gets a different situation. After the last answer, read the group’s question and work out whose answer stood out.'
      )}</p>
      <form id="imposterSetup" novalidate>
        <div class="field">
          <label for="imposterNames">${tr('playerNamesLabel')}</label>
          <textarea id="imposterNames" rows="3" placeholder="${escapeHtml(spyNamesField.placeholder)}"></textarea>
          <p class="muted">${tr('namesHint')}</p>
        </div>
        <div class="grid">
          <div class="field"><label for="imposterCount">${tr('playersLabel')}</label>
            <input id="imposterCount" type="number" min="3" max="20" required></div>
          <div class="field"><label for="imposterCategory">${say('دستهٔ سؤال‌ها','Question category')}</label>
            <select id="imposterCategory">
              <option value="__all__">${tr('allCategories')}</option>
              ${Object.keys(questionBank).map(key=>`<option value="${escapeHtml(key)}">${escapeHtml(localize(key))}</option>`).join('')}
            </select></div>
        </div>
        <div class="field"><label for="imposterTimer">${say('زمان گفت‌وگو (اختیاری)','Discussion timer (optional)')}</label>
          <select id="imposterTimer">
            <option value="0">${tr('timerOff')}</option>
            ${[5,10,15,20].map(minutes=>`<option value="${minutes}">${new Intl.NumberFormat(lang).format(minutes)} ${say('دقیقه','minutes')}</option>`).join('')}
          </select></div>
        <p id="imposterSetupError" class="status error" role="alert" hidden></p>
        <div class="actions"><button class="btn primary" type="submit">${tr('start')}</button></div>
      </form>`;
    const namesInput = $('imposterNames');
    const countInput = $('imposterCount');
    const error = $('imposterSetupError');
    namesInput.value = spyNamesField.value;
    countInput.value = sharedPlayers.length || $('players').value;
    $('imposterCategory').value = category;
    $('imposterCategory').onchange = event => {
      category = event.target.value;
      questionOrder = [];
      lastQuestion = undefined;
    };
    $('imposterTimer').value = timerMinutes;
    $('imposterTimer').onchange = event => { timerMinutes = Number(event.target.value); };
    namesInput.oninput = () => {
      spyNamesField.value = namesInput.value;
      spyNamesField.dispatchEvent(new Event('input'));
      if (sharedPlayers.length) countInput.value = sharedPlayers.length;
      error.hidden = true;
    };
    countInput.oninput = () => {
      if (!sharedPlayers.length) $('players').value = countInput.value;
      error.hidden = true;
    };
    $('imposterSetup').onsubmit = event => {
      event.preventDefault();
      const names = getPlayerNames();
      const count = names.length || countInput.valueAsNumber;
      if (!Number.isInteger(count) || count < 3 || count > 20) {
        error.textContent = tr('badPlayers');
        error.hidden = false;
        return;
      }
      startRound(ClonyRules.defaultPlayers(names,count,()=> ''));
    };
  }

  function startRound(names) {
    clearInterval(discussionTimer);
    const questions = category === '__all__' ? Object.values(questionBank).flat() : questionBank[category];
    if (!questionOrder.length) questionOrder = ClonyRules.nextOrder(questions.length,lastQuestion);
    lastQuestion = questionOrder.shift();
    round = {
      names: shuffle(names),
      question: questions[lastQuestion].split('|').map(part=>part.trim()),
      ...ClonyRules.dealImposter(names.length),
      index: 0,
      phase: 'pass'
    };
    open();
  }

  function turnCopy() {
    const [question,...topics] = round.question.map(localize);
    const topic = round.index === round.oddPlayer ? 1 - round.mainTopic : round.mainTopic;
    return {question, topic: topics[topic]};
  }

  function playerName(index) {
    const position = new Intl.NumberFormat(lang).format(index + 1);
    return round.names[index] || say(`بازیکن ${position}`,`Player ${position}`);
  }

  function showTurn() {
    const position = round.index + 1;
    const count = round.names.length;
    const name = playerName(round.index);
    const finalTurn = position === count;
    const number = new Intl.NumberFormat(lang);
    const progress = say(`نفر ${number.format(position)} از ${number.format(count)}`,`Player ${position} of ${count}`);
    const tap = tr('tapReveal');
    view.innerHTML = `
      <div class="muted">${progress}</div>
      <div class="progress" aria-hidden="true"><span style="width:${position / count * 100}%"></span></div>
      <h1 class="player" id="imposterPlayer" dir="auto" tabindex="-1">${escapeHtml(name)}</h1>
      <div class="card-stage">
        <div class="secret-card" id="imposterCard" tabindex="0" role="button" aria-label="${tap}">
          <div class="card-face">
            <div class="card-icon" aria-hidden="true">?</div>
            <div class="card-title">${tr('faceDown')}</div>
            <div class="card-sub">${tap}</div>
          </div>
          <div class="card-face back imposter-card-face" aria-hidden="true">
            <div class="card-title" id="imposterQuestion"></div>
            <div class="card-sub" id="imposterTopic"></div>
          </div>
        </div>
      </div>
      <div class="actions">
        <button class="btn primary" type="button" id="imposterFlip">${tr('reveal')}</button>
        <button class="btn primary" type="button" id="imposterNext" hidden>${finalTurn
          ?say('جواب دادم، سؤال رو نشون بده','I answered, show the question')
          :say('جواب دادم، نفر بعد','I answered, next player')}</button>
      </div>
      <div class="status" id="imposterTurnHint">${say(
        `گوشی رو بده به ${escapeHtml(name)}. فقط خودش کارت رو ببینه.`,
        `Pass the phone to ${escapeHtml(name)}. Only they should see the card.`
      )}</div>`;
    const card = $('imposterCard');
    function reveal(moveFocus = true) {
      const {question,topic} = turnCopy();
      round.phase = 'answer';
      $('imposterTopic').textContent = topic;
      $('imposterQuestion').textContent = question;
      card.firstElementChild.setAttribute('aria-hidden','true');
      card.lastElementChild.removeAttribute('aria-hidden');
      card.classList.add('flipped');
      card.removeAttribute('tabindex');
      card.removeAttribute('role');
      card.removeAttribute('aria-label');
      card.onclick = card.onkeydown = null;
      $('imposterFlip').hidden = true;
      $('imposterNext').hidden = false;
      $('imposterTurnHint').textContent = say(
        'با توجه به موقعیت کارت جواب رو بلند بگو. موقعیتت رو لو نده!',
        'Answer out loud for the situation on your card. Keep the situation to yourself!'
      );
      if (moveFocus) $('imposterNext').focus({preventScroll:true});
    }
    card.onclick = () => reveal();
    card.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        reveal();
      }
    };
    $('imposterFlip').onclick = () => reveal();
    $('imposterNext').onclick = () => {
      if (round.phase !== 'answer') return;
      round.index++;
      round.phase = finalTurn ? 'discuss' : 'pass';
      if (finalTurn && timerMinutes) round.discussionEnds = Date.now() + timerMinutes * 60000;
      render();
      $(finalTurn ? 'imposterPublicQuestion' : 'imposterPlayer').focus({preventScroll:true});
    };
    if (round.phase === 'answer') reveal(false);
  }

  function showDiscussion() {
    clearInterval(discussionTimer);
    const [question,...topics] = round.question.map(localize);
    const revealed = round.phase === 'revealed';
    const oddTopic = topics[1 - round.mainTopic];
    view.innerHTML = `
      <div class="eyebrow">${say('سؤال گروه','Group question')}</div>
      <h1 id="imposterPublicQuestion" tabindex="-1">${escapeHtml(question)}</h1>
      <div class="status imposter-topic">${say('موقعیت گروه','Group situation')} <strong>${escapeHtml(topics[round.mainTopic])}</strong></div>
      ${!revealed && round.discussionEnds ? `<div class="imposter-timer">
        <div>${tr('timerRemaining')}</div><div class="timer-ring" id="imposterRing"><div id="imposterTime" dir="ltr"></div></div></div>` : ''}
      ${revealed
        ?`<div class="status imposter-result"><strong dir="auto">${escapeHtml(playerName(round.oddPlayer))}</strong>
          <p>${say('موقعیت متفاوت','Different situation')} <strong>${escapeHtml(oddTopic)}</strong></p></div>
          <div class="actions">
            <button type="button" class="btn primary" id="imposterAgain">${say('دور بعد','Next round')}</button>
            <button type="button" class="btn" id="imposterPlayers">${say('تغییر بازیکن‌ها','Change players')}</button>
          </div>`
        :`<p>${say(
          'جواب‌ها رو مرور کنین. هرکی جوابش مشکوک بود، قبل از لو رفتن کارت‌ها از جوابش دفاع کنه!',
          'Compare your answers. Whoever sounds suspicious gets a chance to defend their answer before the reveal!'
        )}</p>
          <div class="actions"><button type="button" class="btn primary" id="imposterReveal">${say('بازیکن متفاوت رو نشون بده','Reveal the odd one out')}</button></div>`}`;
    if (revealed) {
      $('imposterAgain').onclick = () => startRound(round.names);
      $('imposterPlayers').onclick = () => { round = null; open(); };
    } else {
      $('imposterReveal').onclick = () => { round.phase = 'revealed'; showDiscussion(); };
      if (round.discussionEnds) {
        const ring = $('imposterRing');
        const display = $('imposterTime');
        const tick = () => {
          const left = ClonyRules.remainingTime(round.discussionEnds,Date.now());
          const seconds = Math.ceil(left / 1000);
          display.textContent = `${String(Math.floor(seconds / 60)).padStart(2,'0')}:${String(seconds % 60).padStart(2,'0')}`;
          ring.style.setProperty('--progress',`${left / (timerMinutes * 600)}%`);
          if (!left) clearInterval(discussionTimer);
        };
        discussionTimer = setInterval(tick,250);
        tick();
      }
    }
  }

  function render() {
    if (!round) showSetup();
    else if (round.phase === 'pass' || round.phase === 'answer') showTurn();
    else showDiscussion();
  }

  function open() {
    closeAdmin();
    bank = questionBank;
    showView(view.id);
    render();
  }

  return {
    view,
    name,
    logo,
    open,
    openAdmin,
    localizeAdmin,
    render,
    setupVisible() { return !round; },
    active() { return Boolean(round && round.phase !== 'revealed'); },
    close() { closeAdmin(); clearInterval(discussionTimer); round = null; view.replaceChildren(); }
  };
})();
