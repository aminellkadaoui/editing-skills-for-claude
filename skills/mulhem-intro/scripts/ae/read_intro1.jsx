var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function kf(p){var s="";for(var k=1;k<=p.numKeys;k++){var v=p.keyValue(k);var ie=p.keyInTemporalEase(k)[0],oe=p.keyOutTemporalEase(k)[0];
 s+="\n      k"+k+" t="+p.keyTime(k).toFixed(3)+" v="+(v.join?v.join(","):v)+" in="+p.keyInInterpolationType(k)+"/"+ie.influence.toFixed(0)+"%/"+ie.speed.toFixed(1)+" out="+p.keyOutInterpolationType(k)+"/"+oe.influence.toFixed(0)+"%/"+oe.speed.toFixed(1);}return s;}
var F=null;
try{
app.project.save();
var before=app.project.numItems;
var io=new ImportOptions(new File(CFG.aep));F=app.project.importFile(io);
W("imported folder: "+F.name+" items="+F.numItems);
var comps=[];function walk(fo){for(var i=1;i<=fo.numItems;i++){var it=fo.item(i);if(it instanceof FolderItem)walk(it);else if(it instanceof CompItem)comps.push(it);}}walk(F);
for(var c=0;c<comps.length;c++){var C=comps[c];if(C.numLayers<8)continue;W("\n== "+C.name+" "+C.width+"x"+C.height+" fps="+C.frameRate+" dur="+C.duration.toFixed(1)+" layers="+C.numLayers);
 for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);var tr=L.property("ADBE Transform Group");if(!tr)continue;var s="";
  var names=["ADBE Position","ADBE Scale","ADBE Rotate Z","ADBE Anchor Point"];
  for(var n=0;n<names.length;n++){var p=tr.property(names[n]);if(p&&p.numKeys>0)s+="\n   "+p.name+kf(p);}
  var vid=(L.source instanceof FootageItem&&L.hasVideo&&L.source.duration>5);
  if(s&&(vid||L instanceof CameraLayer||L.nullLayer||L.adjustmentLayer||(L.source instanceof CompItem)))W(i+" "+L.name+" ["+(L.source?L.source.name:"-")+"] in="+L.inPoint.toFixed(2)+" out="+L.outPoint.toFixed(2)+" st="+L.startTime.toFixed(2)+" sc="+tr.property("ADBE Scale").value.join(",")+" pos="+tr.property("ADBE Position").value.join(",")+" anc="+tr.property("ADBE Anchor Point").value.join(",")+" parent="+(L.parent?L.parent.name:"-")+(vid?" VIDEO":"")+s);
  else if(vid)W(i+" "+L.name+" in="+L.inPoint.toFixed(2)+" out="+L.outPoint.toFixed(2)+" sc="+tr.property("ADBE Scale").value.join(",")+" pos="+tr.property("ADBE Position").value.join(",")+" VIDEO (no keys) parent="+(L.parent?L.parent.name:"-"));}}
}catch(e){W("ERR "+e+" line "+e.line);}
try{if(F){F.remove();W("removed import");}app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved, items "+app.project.numItems+" (before "+before+")");}catch(e){W("ERR2 "+e);}
lf.close();
