// expects CLIPS array defined before evalFile of this file
app.enableQE();
var seq=getSeq(); var q=qe.project.getActiveSequence();
var SKIPP={'Is Processing':1,'Number of Channels':1};
function setParams(comp,params,log){for(var k in params){if(SKIPP[k])continue;var done=false;for(var i=0;i<comp.properties.numItems;i++){var p=comp.properties[i];if(p.displayName==k){try{p.setValue(parseFloat(params[k]),true);done=true;}catch(e){log.push('  param err '+k+' '+e);}}} if(!done)log.push('  param not found '+k);}}
function placeOne(c,log){
  var ti=parseInt(c.track.substr(1),10)-1; var tr=seq.audioTracks[ti]; var st=fr(c.seq_start_s);
  var nm=c.source_path.split('/').pop();
  var ex=findClip(tr,st,nm);
  if(!ex){
    var pi=findPI(c.source_path); if(!pi){log.push(c.id+' NO PROJECT ITEM');return;}
    pi.setInPoint(c.source_in_s,4); pi.setOutPoint(c.source_out_s,4);
    tr.overwriteClip(pi,st); pi.clearInPoint(4); pi.clearOutPoint(4);
    ex=findClip(tr,st,nm); if(!ex){log.push(c.id+' PLACE FAILED');return;}
    var qt=q.getAudioTrackAt(ti); var qi=qeItem(qt,st);
    if(Math.abs(c.speed-1)>0.0001){ if(qi){ try{qi.setSpeed(c.speed,'',false,false,false);}catch(e){log.push(c.id+' speed err '+e);} } else log.push(c.id+' no qe item for speed'); }
    // effects
    for(var e=0;e<c.effects.length;e++){ qi=qeItem(qt,st); var fx=qe.project.getAudioEffectByName(c.effects[e].effect); if(!fx){log.push(c.id+' fx not found '+c.effects[e].effect);continue;} qi.addAudioEffect(fx); }
    ex=findClip(tr,st,nm);
    // set params: match effect components in order
    var used={};
    for(var e=0;e<c.effects.length;e++){ var en=c.effects[e].effect; var comp=null; var cnt=0;
      for(var k=0;k<ex.components.numItems;k++){var cc=ex.components[k]; if(cc.displayName==en){ if(!used[k]){comp=cc;used[k]=1;break;} }}
      if(comp) setParams(comp,c.effects[e].params_normalized||{},log); else log.push(c.id+' comp missing '+en);
    }
  }
  // level
  if(Math.abs(c.gain_db)>0.001){ var v=compByName(ex,'Volume'); var lv=v.properties[1]; if(lv.displayName!='Level'){for(var k=0;k<v.properties.numItems;k++)if(v.properties[k].displayName=='Level')lv=v.properties[k];} lv.setValue(dbToLevel(c.gain_db),true); }
  ex=findClip(tr,st,nm);
  var en_=fr(c.seq_end_s); if(Math.abs(ex.end.seconds-en_)>0.001){var tt=new Time(); tt.seconds=en_; ex.end=tt; ex=findClip(tr,st,nm);}
  var exp_end=c.seq_end_s; var ok=(Math.abs(ex.start.seconds-c.seq_start_s)<=0.041&&Math.abs(ex.end.seconds-exp_end)<=0.041);
  log.push(c.id+' '+c.track+' '+(ok?'OK':'MISMATCH')+' '+ex.start.seconds+'-'+ex.end.seconds+' (plan '+c.seq_start_s+'-'+exp_end+') in '+ex.inPoint.seconds.toFixed(3)+' out '+ex.outPoint.seconds.toFixed(3)+' spd '+(qeItem(q.getAudioTrackAt(ti),st)||{speed:'?'}).speed);
}
var LOG=[]; for(var i=0;i<CLIPS.length;i++){ try{placeOne(CLIPS[i],LOG);}catch(e){LOG.push(CLIPS[i].id+' EXC '+e+' line '+e.line);} }
LOG.join('\n');
