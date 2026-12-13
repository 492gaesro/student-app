// Run: node --test
const test=require('node:test'),assert=require('node:assert');
const {items,grade,course,plan,overall,valid}=require('./calc.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' != '+b);
test('weights add to 100%',()=>close(items().reduce((a,i)=>a+i.w,0),1));
test('letter boundaries round up',()=>{assert.equal(grade(92.01).letter,'A');assert.equal(grade(92).letter,'A-');assert.equal(grade(0).letter,'F')});
test('unequal quiz weights count',()=>{const l=items({q1:2},{q1:[20,10]});
  close(course({'q1.qz0':{s:10,m:10},'q1.qz1':{s:0,m:10}},l).current,(20*1+10*0+10)/40*100)});
test('empty course',()=>{assert.equal(course({}).current,null);close(course({}).aced,100)});
test('plan statuses',()=>{assert.equal(plan({},90,['q1.ex']).status,'secured');
  assert.equal(plan({'q1.ex':{s:0,m:10}},100,['q2.ex']).status,'unreachable');
  assert.equal(plan({},99,['q1.ex']).status,'need')});
test('overall and validation',()=>{assert.equal(overall([]),null);close(overall([{score:100},{score:80}]).pct,90);
  assert.equal(valid({s:11,m:10}),false)});
