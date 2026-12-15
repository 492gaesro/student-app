// All grade math. Edit SCALE to change grades: [min %, letter, GPA]
const SCALE=[[97,'A+',4],[93,'A',4],[90,'A-',3.7],[87,'B+',3.3],[83,'B',3],[80,'B-',2.7],[77,'C+',2.3],[73,'C',2],[70,'C-',1.7],[67,'D+',1.3],[63,'D',1],[60,'D-',.7],[0,'F',0]];
const PARTS=[['hw','HW',.15],['cw','CW',.15],['qz','Quizzes',.3],['ex','Exam',.3],['bh','Behavior',.1]];
// n: number of quizzes per quarter, e.g. {q1:3}. Quizzes share the 30% equally.
function items(n={},qw={}){const out=[];
  [['q1',.2],['q2',.2],['s1',.1],['q3',.2],['q4',.2],['s2',.1]].forEach(([p,w])=>{
    const P=p.toUpperCase();
    if(p[0]==='s') return out.push({key:p,period:p,part:'sem',label:P+' exam',w});
    PARTS.forEach(([k,name,part])=>{
      const count=k==='qz'?(n[p]||1):1;
      // qw: points out of 30 for each quiz when they are not equal, e.g. {q1:[20,10]}
      const pts=k==='qz'&&qw[p]?.length===count?qw[p]:null;
      for(let j=0;j<count;j++) out.push({key:p+'.'+k+(k==='qz'?j:''),period:p,part:k,w:w*part*(pts?pts[j]/30:1/count),
        label:P+' '+(k==='qz'?'Quiz '+(j+1):k==='ex'&&(p==='q2'||p==='q4')?'Project':name)});
    });
  });
  return out;
}
const ITEMS=items();
const SCOPES={q1:['q1'],q2:['q2'],q3:['q3'],q4:['q4'],s1:['q1','q2','s1'],s2:['q3','q4','s2'],year:['q1','q2','s1','q3','q4','s2']};
const grade=pct=>{const r=Math.ceil(pct-1e-6),g=SCALE.find(s=>r>=s[0])||SCALE[SCALE.length-1];return{letter:g[1],gpa:g[2]}};
const filled=v=>v&&v.s!==''&&v.s!=null;
const ratio=v=>Number(v.s)/Number(v.m||100);
const valid=v=>!filled(v)||(Number(v.m||100)>0&&Number(v.s)>=0&&Number(v.s)<=Number(v.m||100));

// vals: {itemKey:{s:score,m:max}}
function course(vals,list=ITEMS){
  const has=i=>filled(vals[i.key])&&valid(vals[i.key]);
  const started=new Set(list.filter(i=>has(i)&&!vals[i.key].auto).map(i=>i.period));
  let cur=0,curW=0,aced=0;
  list.forEach(i=>{
    const r=has(i)?ratio(vals[i.key]):null;
    aced+=(r??1)*i.w;
    const c=i.part==='bh'?(started.has(i.period)?r??1:null):r;
    if(c!==null){// entered quizzes stand in for the whole 30% of their quarter
      const sum=f=>list.filter(x=>x.period===i.period&&x.part==='qz'&&f(x)).reduce((a,x)=>a+x.w,0);
      const w=i.part==='qz'?i.w*sum(()=>true)/sum(has):i.w;
      cur+=c*w;curW+=w}
  });
  const W=list.reduce((a,i)=>a+i.w,0);
  return{current:curW?cur/curW*100:null,aced:aced/W*100};
}

// solve: keys of blank items to solve for. Other blanks count as full marks.
function plan(vals,target,solve,list=ITEMS){
  let earned=0,rem=0;const need=[];
  list.forEach(i=>{
    const v=vals[i.key];
    if(filled(v)&&valid(v)) earned+=ratio(v)*i.w;
    else if(solve.includes(i.key)&&i.part!=='bh'){rem+=i.w;need.push(i)}
    else earned+=i.w;
  });
  const W=list.reduce((a,i)=>a+i.w,0),best=(earned+rem)/W*100,t=target/100*W;
  if(earned>=t-1e-9) return{status:'secured',earned,rem,best};
  if(earned+rem<t-1e-9) return{status:'unreachable',earned,rem,best};
  const r=(t-earned)/rem;
  return{status:'need',earned,rem,best,ratio:r,lines:need.map(i=>{
    const m=Number(vals[i.key]?.m||100);
    return{label:i.label,score:Math.min(m,Math.ceil(r*m-1e-9)),max:m};
  })};
}

function overall(subjects){
  const n=subjects.length;if(!n)return null;
  const total=subjects.reduce((a,s)=>a+Number(s.score),0);
  return{total,max:n*100,pct:total/n,gpa:subjects.reduce((a,s)=>a+grade(s.score).gpa,0)/n};
}
if(typeof module!=='undefined') module.exports={SCOPES,SCALE,ITEMS,items,grade,course,plan,overall,valid};
