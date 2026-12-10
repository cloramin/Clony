'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const rules = require('../assets/game-rules.js');

test('each round visits every player once and next player stays stable across rounds', () => {
  const game = {names:['Maryam','Ramin','Arian','Amir'], rounds:10, turn:0, order:[]};
  let announced = null, last = null;
  for (let round=0; round<game.rounds; round++) {
    rules.prepareRound(game, () => .42);
    assert.equal(new Set(game.order).size, game.names.length);
    if (announced !== null) assert.equal(game.order[0], announced);
    if (last !== null) assert.notEqual(game.order[0], last);
    const order = [...game.order];
    rules.prepareRound(game, () => .99);
    assert.deepEqual(game.order, order, 're-rendering must not reshuffle');
    for (let pos=0; pos<game.names.length; pos++) {
      game.turn=round*game.names.length+pos;
      if (pos<game.names.length-1) assert.equal(rules.nextPlayer(game), game.order[pos+1]);
    }
    announced=rules.nextPlayer(game); last=game.order.at(-1); game.lastPlayer=last; game.turn++;
  }
  assert.equal(announced,null);
});

test('timer preserves remaining time across pause and resume and clamps at zero', () => {
  const deadline=1000+5000;
  const paused=rules.remainingTime(deadline, 3250);
  assert.equal(paused,2750);
  const resumedDeadline=10000+paused;
  assert.equal(rules.remainingTime(resumedDeadline,11000),1750);
  assert.equal(rules.remainingTime(resumedDeadline,14000),0);
});

test('unavailable swaps cost nothing; successful swap costs half a point only once', () => {
  const g={skipLeft:1,pool:['a','b'],scores:[2,0]};
  assert.equal(rules.skipQuestion(g,0,new Set(['a','b'])),false);
  assert.equal(g.scores[0],2); assert.equal(g.skipLeft,1);
  assert.equal(rules.skipQuestion(g,0,new Set(['a'])),true);
  assert.equal(g.scores[0],1.5); assert.equal(g.skipLeft,0);
  assert.equal(rules.skipQuestion(g,0,new Set(['a'])),false);
  assert.equal(g.scores[0],1.5);
});

test('defaults fill empty player slots without changing entered names', () => {
  const entered=['Maryam'];
  assert.deepEqual(rules.defaultPlayers(entered,3,i=>`Player ${i+1}`),['Maryam','Player 2','Player 3']);
  assert.deepEqual(entered,['Maryam']);
});

test('wheel decides a winner only for the last two in elimination mode', () => {
  assert.equal(rules.wheelStage('eliminate',3),'regular');
  assert.equal(rules.wheelStage('eliminate',2),'final-spin');
  assert.equal(rules.wheelStage('select',2),'regular');
});

test('Imposter can deal the different card to any seat and use either setting for the group', () => {
  for (let oddPlayer=0;oddPlayer<4;oddPlayer++) {
    for (const mainTopic of [0,1]) {
      const rolls=[(oddPlayer+.5)/4,(mainTopic+.5)/2];
      assert.deepEqual(rules.dealImposter(4,()=>rolls.shift()),{oddPlayer,mainTopic});
    }
  }
});

test('hub opens only the selected game, independently of previous mode', () => {
  const source=fs.readFileSync(path.join(__dirname,'..','assets','hub.js'),'utf8');
  const begin=source.indexOf('function openHubGame(id){');
  const end=source.indexOf('\nconst gameAdmin=',begin);
  assert.ok(begin>=0 && end>begin);
  for (const [id, expected] of [['spy','setupView'],['imposter','imposterView'],['five','fiveView'],['pant','pantView'],['wheel','wheelView'],['uno','unoView'],['rollbit','rollBitView']]) {
    const seen=[]; const fields={rentryUrl:{value:''}};
    const ctx={gameMode:'pant',bank:null,spyBank:{},fiveBank:{},pantBank:{},spyUrl:'spy',fiveUrl:'five',pantUrl:'pant',fiveGame:{},pantGame:{},adminWorking:false,pantAdmin:false,lang:'fa',rollBitView:{},syncRollBit:null,
      imposter:{open:()=>seen.push('imposterView')},$:id=>fields[id]||{},syncSpyNames(){},renderBank(){},showView:x=>seen.push(x),fiveSetup:()=>seen.push('fiveView'),pantSetup:()=>seen.push('pantView'),mountWheel(){},mountUno(){},mountClonyRollBit(){}};
    vm.createContext(ctx);vm.runInContext(source.slice(begin,end),ctx);ctx.openHubGame(id);
    assert.deepEqual(seen,[expected],id);
  }
});

test('offline bundle and service worker include the rules without obsolete overrides', () => {
  const root=path.join(__dirname,'..');
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  assert.match(html,/game-rules\.js/); assert.match(sw,/game-rules\.js/);
  assert.doesNotMatch(html,/session-fixes\.js/); assert.doesNotMatch(sw,/session-fixes\.js/);
  assert.equal(fs.existsSync(path.join(root,'session-fixes.js')),false);
});

test('five-second setup uses the four built-in categories when a legacy bank is saved', () => {
  const source=fs.readFileSync(path.join(__dirname,'..','assets','upgrade.js'),'utf8');
  const begin=source.indexOf('const fiveSample=');
  const end=source.indexOf('\nlet spyBank=',begin);
  const builtIn={Popular:['general'],Extreme:['hard'],Couples:['couples'],Spicy:['spicy']};
  const legacy={'غذا و خوراکی':['food'],'قرار و رابطه':['dating']};
  let saved=JSON.stringify(legacy);
  const errors=[];
  const context={
    clonyFiveQuestions:builtIn,gameMode:'five',validateBankImport:null,
    safeStorageGet:()=>saved,structuredClone,say:(fa,en)=>en,setStatus:(message,type)=>errors.push(type)
  };
  vm.createContext(context);
  vm.runInContext(source.slice(begin,end),context);
  assert.deepEqual(context.loadFiveQuestionBank(),builtIn);
  assert.equal(saved,JSON.stringify(legacy));
  assert.equal(context.validateBankImport(legacy),false);
  assert.deepEqual(errors,['error']);
  const custom={...builtIn,Popular:['custom']};
  assert.equal(context.validateBankImport(custom),true);
  saved=JSON.stringify(custom);
  assert.equal(context.loadFiveQuestionBank().Popular[0],'custom');
  context.gameMode='spy';
  assert.equal(context.validateBankImport(legacy),true);
});

test('five-second turn can score while paused and swap an active question for half a point', () => {
  const source=fs.readFileSync(path.join(__dirname,'..','assets','upgrade.js'),'utf8');
  const begin=source.indexOf('function fiveTurn(replacement=false){');
  const end=source.indexOf('\nfunction fiveResults()',begin);
  assert.ok(begin>=0 && end>begin);
  const elements={}; let now=0, interval=null, timerId=0;
  function element(){
    const classes=new Set();
    return {textContent:'',disabled:false,style:{setProperty(){}},classList:{
      add:(...names)=>names.forEach(name=>classes.add(name)),
      remove:(...names)=>names.forEach(name=>classes.delete(name)),
      contains:name=>classes.has(name)
    },offsetWidth:10};
  }
  const stage=element();
  const view={querySelector:()=>stage,set innerHTML(value){
    for (const key of Object.keys(elements)) delete elements[key];
    for (const match of value.matchAll(/id="([^"]+)"([^>]*)/g)) {const el=element();el.disabled=/\bdisabled\b/.test(match[2]);elements[match[1]]=el;}
  }};
  const game={names:['A','B'],rounds:1,turn:0,order:[],scores:[0,0],pool:['one'],skipLeft:1};
  const context={fiveGame:game,fiveTick:null,fiveView:view,fiveUsedQuestions:new Set(),ClonyRules:rules,
    fiveBank:{Popular:['one'],Spicy:['two','three']},fiveCategorySelection:['Popular'],fiveTiming:{normal:5,special:7},
    fiveSpecialCategory:name=>name==='Spicy',
    openFiveCategories(){context.fiveCategorySelection=['Spicy'];game.pool=['two','three'];},
    performance:{now:()=>now}, setInterval:fn=>{interval=fn;return ++timerId},clearInterval:()=>{interval=null},
    $:id=>elements[id]||null,say:(fa,en)=>en,lang:'en',safeStorageGet:()=>null,
    fiveQuestionFontSize:()=> '20px',fiveText:q=>q,escapeHtml:x=>x,formatFiveSeconds:n=>String(n),
    confirm:()=>true,fiveResults(){game.finished=true;},Math,Intl};
  vm.createContext(context);vm.runInContext(source.slice(begin,end),context);context.fiveTurn();
  assert.equal(elements.fiveCorrect.disabled,true);
  elements.fiveGo.onclick();assert.equal(elements.fiveGo.textContent,'Pause');
  assert.equal(elements.fiveSkip.disabled,false);
  now=1200;interval();elements.fiveChangeCategories.onclick();assert.equal(elements.fiveGo.textContent,'Resume');
  assert.equal(game.question,'one');
  assert.equal(elements.fiveCorrect.disabled,false);
  assert.equal(elements.fiveSkip.disabled,false);
  assert.match(elements.fiveNote.textContent,/3\.8 seconds remaining/);
  now=20000;elements.fiveGo.onclick();assert.equal(elements.fiveGo.textContent,'Pause');
  now=23000;interval();assert.equal(elements.fiveCorrect.disabled,true);
  now=23800;interval();assert.equal(elements.fiveCorrect.disabled,false);
  assert.equal(elements.fiveSkip.disabled,true);
  const current=game.order[0];elements.fiveCorrect.onclick();assert.equal(game.scores[current],1);assert.equal(game.turn,1);
  const second=game.order[1],question=game.question;
  assert.ok(['two','three'].includes(question));
  elements.fiveGo.onclick();assert.equal(elements.fiveTime.textContent,7);
  elements.fiveSkip.onclick();
  assert.notEqual(game.question,question);
  assert.equal(interval,null);
  assert.equal(game.turn,1);
  assert.equal(game.scores[second],-.5);
  assert.equal(elements.fiveSkip.disabled,true);
  assert.equal(elements.fiveCorrect.disabled,true);
  elements.fiveGo.onclick();assert.equal(elements.fiveTime.textContent,7);
  now+=500;elements.fiveGo.onclick();
  assert.equal(elements.fiveCorrect.disabled,false);
  elements.fiveCorrect.onclick();
  assert.equal(game.scores[second],.5);
  assert.equal(game.finished,true);
});
