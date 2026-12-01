// expects ECHO object
app.enableQE();
var LOG=[];
function binByName(n){var r=app.project.rootItem;for(var i=0;i<r.children.numItems;i++){if(r.children[i].type==2&&r.children[i].nodeId=='000f425c')return r.children[i];}return r;}
function mp4PI(){if(!_ALL){_ALL=[];walkItems(app.project.rootItem,_ALL);}for(var i=0;i<_ALL.length;i++){if(_ALL[i].nodeId=='000f425b')return _ALL[i];}return null;}
function seqByName(n){var p=app.project;for(var i=0;i<p.sequences.numSequences;i++)if(p.sequences[i].name==n)return p.sequences[i];return null;}
var E=ECHO; var main=getSeq();
var nest=seqByName(E.nest_name);
if(!nest){
  var pi=mp4PI(); var vin=fr(E.voice_in_s), len=fr(E.nest_length_s);
  pi.setInPoint(vin,4); pi.setOutPoint(vin+len,4);
  nest=app.project.createNewSequenceFromClips(E.nest_name,[pi],binByName());
  pi.clearInPoint(4); pi.clearOutPoint(4);
  if(!nest){LOG.push('createNewSequenceFromClips failed');}
  else{
    // remove video inside the nest
    for(var v=0;v<nest.videoTracks.numTracks;v++){var T=nest.videoTracks[v];for(var k=T.clips.numItems-1;k>=0;k--){T.clips[k].remove(false,false);}}
    var ac=nest.audioTracks[0].clips[0];
    LOG.push('nest '+nest.name+' a1 '+ac.start.seconds+'-'+ac.end.seconds+' in '+ac.inPoint.seconds+' out '+ac.outPoint.seconds+' vclips left '+nest.videoTracks[0].clips.numItems);
    // mute after the phrase with volume keyframes (inside the nest only)
    var vol=compByName(ac,'Volume'); var lv=null; for(var k=0;k<vol.properties.numItems;k++)if(vol.properties[k].displayName=='Level')lv=vol.properties[k];
    var rel=fr(E.voice_out_s-E.voice_in_s); var base=ac.inPoint.seconds;
    lv.setTimeVarying(true);
    var t1=new Time(); t1.seconds=base+rel; var t2=new Time(); t2.seconds=base+rel+0.08;
    lv.addKey(t1); lv.setValueAtKey(t1,dbToLevel(0),true);
    lv.addKey(t2); lv.setValueAtKey(t2,0,true);
    var keys=lv.getKeys(); var ks=[]; for(var k=0;k<keys.length;k++)ks.push(keys[k].seconds.toFixed(3)+'='+lv.getValueAtKey(keys[k]));
    LOG.push('keys '+ks.join(', '));
  }
  app.project.openSequence(SEQID);
}
main=getSeq();
// place nest onto target audio track with all video tracks locked so nothing lands on video
var ti=parseInt(E.track.substr(1),10)-1; var tr=main.audioTracks[ti]; var st=fr(E.seq_in_s);
var ex=findClip(tr,st,E.nest_name);
if(!ex){
  var locks=[]; locks.push(main.videoTracks[0].isLocked()); main.videoTracks[0].setLocked(1); 
  var a1l=main.audioTracks[0].isLocked(); main.audioTracks[0].setLocked(1);
  tr.overwriteClip(nest.projectItem,st);
  main.videoTracks[0].setLocked(locks[0]?1:0); main.audioTracks[0].setLocked(a1l?1:0);
  ex=findClip(tr,st,E.nest_name);
  if(!ex){LOG.push('NEST PLACE FAILED');}
  else{
    // remove any stray video portion of the nest (never touch anything else)
    for(var v=0;v<main.videoTracks.numTracks;v++){var T=main.videoTracks[v];for(var k=T.clips.numItems-1;k>=0;k--){if(T.clips[k].name==E.nest_name){T.clips[k].remove(false,false);LOG.push('removed stray nest video on V'+(v+1));}}}
    var q=qe.project.getActiveSequence(); var qt=q.getAudioTrackAt(ti);
    var names=['Studio Reverb','FFT Filter'];
    for(var e=0;e<names.length;e++){var qi=qeItem(qt,st); var fx=qe.project.getAudioEffectByName(names[e]); if(fx)qi.addAudioEffect(fx); else LOG.push('fx missing '+names[e]);}
    ex=findClip(tr,st,E.nest_name);
    var rv=compByName(ex,'Studio Reverb'); if(rv){ var SK={'Is Processing':1,'Number of Channels':1}; var P=E.effects[0].params_normalized; for(var kk in P){if(SK[kk])continue; var ok=false; for(var i=0;i<rv.properties.numItems;i++){if(rv.properties[i].displayName==kk){rv.properties[i].setValue(parseFloat(P[kk]),true);ok=true;}} if(!ok)LOG.push('reverb param missing '+kk);} }
    var ff=compByName(ex,'FFT Filter'); LOG.push('FFT props: '+(ff?propsDump(ff):'none'));
  }
}
ex=findClip(tr,st,E.nest_name);
if(ex){var comps=[];for(var i=0;i<ex.components.numItems;i++)comps.push(ex.components[i].displayName); LOG.push(E.id+' '+E.track+' '+ex.start.seconds+'-'+ex.end.seconds+' (plan '+E.seq_in_s+'-'+E.seq_out_s+') comps '+comps.join('/'));}
var V1=main.videoTracks[0], A1=main.audioTracks[0];
LOG.push('V1 n='+V1.clips.numItems+' '+V1.clips[0].start.seconds+'-'+V1.clips[0].end.seconds+' | A1 n='+A1.clips.numItems+' '+A1.clips[0].start.seconds+'-'+A1.clips[0].end.seconds+' | V2 n='+main.videoTracks[1].clips.numItems+' V3 n='+main.videoTracks[2].clips.numItems);
LOG.join('\n');
