const t=require('node:test'),a=require('node:assert'),{items,plan,SCOPES,grade}=require('./calc');
const fill=(list,f)=>Object.fromEntries(list.filter(i=>i.part!=='bh'&&i.part!=='sem'&&f(i)).map(i=>[i.key,{s:i.period==='q1'?97:98,m:100}]));
t('S1 exam needed for 97 in S1 with 97 Q1 and 98 Q2',()=>{const l=items().filter(i=>SCOPES.s1.includes(i.period)),v={...fill(l,()=>1),s1:{s:'',m:100}},r=plan(v,97-.999,['s1'],l);
 a.equal(r.status,'need');a.equal(r.lines[0].score,90);
 const g=(.391+.1*r.lines[0].score/100)/.5*100;a.equal(grade(g).letter,'A+')});
t('Q4 overall for A+ in the year',()=>{const l=items(),v=fill(l,i=>i.period!=='q4'),keys=l.filter(i=>i.period==='q4'&&i.part!=='bh').map(i=>i.key),r=plan(v,97-.999,keys,l);
 a.ok(['need','unreachable','secured'].includes(r.status));if(r.status==='need')a.ok(r.ratio>0&&r.ratio<=1)});
