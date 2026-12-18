'use strict';
const leaveCalculation=(()=>{
const DAY=86400000;
function date(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return null;const n=Date.parse(value+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===value?n:null}
function interval(d){const a=date(d.start),b=date(d.end);return a!==null&&b!==null&&b>=a?[a,b]:null}
function days(d){const v=interval(d);return v?(v[1]-v[0])/DAY+1:0}
function calculate(records,year,regime){const first=Date.UTC(year,0,1),last=Date.UTC(year+1,0,1)-DAY,yearDays=(last-first)/DAY+1;const parts=records.map(interval).filter(Boolean).map(([a,b])=>[Math.max(a,first),Math.min(b,last)]).filter(([a,b])=>b>=a).sort((a,b)=>a[0]-b[0]);let counted=0,current=null;for(const next of parts){if(!current)current=next.slice();else if(next[0]<=current[1]+DAY)current[1]=Math.max(current[1],next[1]);else{counted+=(current[1]-current[0])/DAY+1;current=next.slice()}}if(current)counted+=(current[1]-current[0])/DAY+1;return {days:counted,yearDays,hours:counted/yearDays*regime}}
return {date,days,calculate};
})();
