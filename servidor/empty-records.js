'use strict';
function removeEmptyAddedEntries(){let changedAny=false;const filled=v=>v!==null&&v!==undefined&&String(v).trim()!=='';function prune(list,keys,render){let removed=false;for(let i=list.length-1;i>=0;i--)if(!keys.some(key=>filled(list[i][key]))){list.splice(i,1);removed=true}if(removed){changedAny=true;render()}}
prune(teachingState.disciplines,['course','code','name','nature','semester','t','p','e','management','coordHours'],renderTeaching);
prune(postgraduate.state.disciplines,['code','name','semester','t','p','e','management','coordHours'],()=>postgraduate.load(postgraduate.state));
prune(guidance.state,['type','student','course','semester','hours','stageRole','institutional','studentCount'],()=>guidance.load(guidance.state));
prune(postdocSupervision.state,['role','student','program','ies','semester','hours'],()=>postdocSupervision.load(postdocSupervision.state));
prune(specialization.state,['role','student','program','semester','hours'],()=>specialization.load(specialization.state));
prune(thesis.state,['type','role','program','student','semester','hours'],()=>thesis.load(thesis.state));
prune(forecast.state.licenses,['description','start','end'],()=>forecast.refresh());prune(forecast.state.leaves,['description','weeks','otherDescription','destination','country','institution','start','end'],()=>forecast.refresh());
activities.pruneEmpty();administration.pruneEmpty();if(changedAny)markDirty();}
