const {NODES,EDGES,dijkstraSteps,pathTo}=require('./algo.js');
const n=NODES.length, INF=1e9;
const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:INF));
for(const [a,b,w] of EDGES){d[a][b]=Math.min(d[a][b],w);d[b][a]=Math.min(d[b][a],w);}
for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(d[i][k]+d[k][j]<d[i][j])d[i][j]=d[i][k]+d[k][j];
let bad=0,checks=0;
for(let s=0;s<n;s++){
  const st=dijkstraSteps(n,EDGES,s), last=st[st.length-1];
  for(let t=0;t<n;t++){
    checks++;
    if(last.dist[t]!==d[s][t]){bad++;console.log('MISMATCH',s,t,last.dist[t],d[s][t]);}
    // path length equals dist
    const p=pathTo(last.prev,t); let len=0;
    for(let i=0;i+1<p.length;i++){const e=EDGES.find(([a,b])=>(a===p[i]&&b===p[i+1])||(b===p[i]&&a===p[i+1]));len+=e[2];}
    if(len!==last.dist[t]){bad++;console.log('PATH',s,t,len,last.dist[t]);}
  }
}
console.log('checks',checks,'bad',bad,'steps from 0:',dijkstraSteps(n,EDGES,0).length);
console.log('dist from Київ:',dijkstraSteps(n,EDGES,0).pop().dist.join(' '));
