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

test('hub opens only the selected game, independently of previous mode', () => {
  const source=fs.readFileSync(path.join(__dirname,'..','assets','hub.js'),'utf8');
  const begin=source.indexOf('function openHubGame(id){');
  const end=source.indexOf('\nconst gameAdmin=',begin);
  assert.ok(begin>=0 && end>begin);
  for (const [id, expected] of [['spy','setupView'],['five','fiveView'],['pant','pantView'],['wheel','wheelView'],['uno','unoView'],['rollbit','rollBitView']]) {
    const seen=[]; const fields={rentryUrl:{value:''}};
    const ctx={gameMode:'pant',bank:null,spyBank:{},fiveBank:{},pantBank:{},spyUrl:'spy',fiveUrl:'five',pantUrl:'pant',fiveGame:{},pantGame:{},adminWorking:false,pantAdmin:false,lang:'fa',rollBitView:{},syncRollBit:null,
      $:id=>fields[id]||{},syncSpyNames(){},renderBank(){},showView:x=>seen.push(x),fiveSetup:()=>seen.push('fiveView'),pantSetup:()=>seen.push('pantView'),mountWheel(){},mountUno(){},mountClonyRollBit(){}};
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

test('five-second turn starts, pauses, resumes and records a score through its handlers', () => {
  const source=fs.readFileSync(path.join(__dirname,'..','assets','upgrade.js'),'utf8');
  const begin=source.indexOf('function fiveTurn(replacement=false){');
  const end=source.indexOf('\nfunction fiveResults()',begin);
  assert.ok(begin>=0 && end>begin);
  const elements={}; let now=0, interval=null, timerId=0;
  function element(){return {textContent:'',disabled:false,style:{setProperty(){}},classList:{add(){},remove(){}},offsetWidth:10};}
  const stage=element();
  const view={querySelector:()=>stage,set innerHTML(value){
    for (const key of Object.keys(elements)) delete elements[key];
    for (const match of value.matchAll(/id="([^"]+)"([^>]*)/g)) {const el=element();el.disabled=/\bdisabled\b/.test(match[2]);elements[match[1]]=el;}
  }};
  const game={names:['A','B'],rounds:1,turn:0,order:[],seconds:5,scores:[0,0],pool:['one','two'],skipLeft:1};
  const context={fiveGame:game,fiveTick:null,fiveView:view,fiveUsedQuestions:new Set(),ClonyRules:rules,
    performance:{now:()=>now}, setInterval:fn=>{interval=fn;return ++timerId},clearInterval:()=>{interval=null},
    $:id=>elements[id]||null,say:(fa,en)=>en,lang:'en',safeStorageGet:()=>null,
    fiveQuestionFontSize:()=> '20px',fiveText:q=>q,escapeHtml:x=>x,formatFiveSeconds:n=>String(n),
    confirm:()=>true,fiveResults(){game.finished=true;},Math,Intl};
  vm.createContext(context);vm.runInContext(source.slice(begin,end),context);context.fiveTurn();
  assert.equal(elements.fiveCorrect.disabled,true);
  elements.fiveGo.onclick();assert.equal(elements.fiveGo.textContent,'Pause');
  now=1200;interval();elements.fiveGo.onclick();assert.equal(elements.fiveGo.textContent,'Resume');
  assert.match(elements.fiveNote.textContent,/3\.8 seconds remaining/);
  now=20000;elements.fiveGo.onclick();assert.equal(elements.fiveGo.textContent,'Pause');
  now=23000;interval();assert.equal(elements.fiveCorrect.disabled,true);
  now=23800;interval();assert.equal(elements.fiveCorrect.disabled,false);
  const current=game.order[0];elements.fiveCorrect.onclick();assert.equal(game.scores[current],1);assert.equal(game.turn,1);
});
