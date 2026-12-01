var SEQID='72493514-b623-4b56-b15e-c94ee07bae18';
var TPS=254016000000;
function getSeq(){var p=app.project;for(var i=0;i<p.sequences.numSequences;i++){if(p.sequences[i].sequenceID==SEQID)return p.sequences[i];}return null;}
function walkItems(it,acc){for(var i=0;i<it.children.numItems;i++){var c=it.children[i];if(c.type==2)walkItems(c,acc);else{var m='';try{m=c.getMediaPath();}catch(e){} if(m)acc.push(c);}}}
var _ALL=null;
function findPI(path){if(!_ALL){_ALL=[];walkItems(app.project.rootItem,_ALL);}for(var i=0;i<_ALL.length;i++){if(_ALL[i].getMediaPath()==path)return _ALL[i];}return null;}
function fr(s){return Math.round(s*25)/25;}
function findClip(track,start,name){for(var i=0;i<track.clips.numItems;i++){var c=track.clips[i];if(Math.abs(c.start.seconds-start)<0.021&&(!name||c.name==name))return c;}return null;}
function qeItem(qtrack,start){for(var i=0;i<qtrack.numItems;i++){var it=qtrack.getItemAt(i);if(it.type=='Empty')continue;var st=it.start.secs; if(Math.abs(st-start)<0.021)return it;}return null;}
function dbToLevel(db){return Math.pow(10,(db-15)/20);}
function compByName(clip,nm){for(var i=0;i<clip.components.numItems;i++){var c=clip.components[i];if(c.displayName==nm)return c;}return null;}
function propsDump(comp){var o=[];for(var i=0;i<comp.properties.numItems;i++){var p=comp.properties[i];var v='';try{v=p.getValue();}catch(e){v='ERR';}o.push(p.displayName+'='+v);}return o.join(', ');}
