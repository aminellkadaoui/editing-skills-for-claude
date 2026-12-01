var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function kf(p){var s="";for(var k=1;k<=p.numKeys;k++){var v=p.keyValue(k);var ie=p.keyInTemporalEase(k)[0],oe=p.keyOutTemporalEase(k)[0];
 s+="\n      k"+k+" t="+p.keyTime(k).toFixed(3)+" v="+(v.join?v.join(","):v)+" in="+ie.influence.toFixed(0)+"% out="+oe.influence.toFixed(0)+"%";}return s;}
try{
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(!(L.source instanceof FootageItem)||!L.hasVideo||L.source.duration<10)continue;var tr=L.property("ADBE Transform Group");var s="";
 var names=["ADBE Position","ADBE Scale","ADBE Anchor Point"];for(var n=0;n<names.length;n++){var p=tr.property(names[n]);if(p.numKeys>0)s+="\n   "+p.name+kf(p);if(p.expressionEnabled)s+="\n   "+p.name+" EXPR "+p.expression;}
 var tm=L.trackMatteLayer?L.trackMatteLayer.name:"-";
 W(i+" "+L.name+" ["+L.source.name+" "+L.source.width+"x"+L.source.height+"] in="+L.inPoint.toFixed(2)+" out="+L.outPoint.toFixed(2)+" st="+L.startTime.toFixed(2)+" en="+L.enabled+" sc="+tr.property("ADBE Scale").value.join(",")+" pos="+tr.property("ADBE Position").value.join(",")+" anc="+tr.property("ADBE Anchor Point").value.join(",")+" parent="+(L.parent?L.parent.index+":"+L.parent.name:"-")+" matte="+tm+" fx="+L.property("ADBE Effect Parade").numProperties+s);}
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
