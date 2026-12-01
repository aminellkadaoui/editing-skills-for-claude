var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
var A=null,B=null;for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(!L.source)continue;if(L.source.name=="نص - نحن عرب!")A=L;if(L.source.name=="نص - لا نحتاج إلى دراسة علوم العربية")B=L;}
app.beginUndoGroup("توقيت لا نحتاج");
var tin=A.inPoint+(58.38-56.36);
B.startTime=tin;B.inPoint=tin;B.outPoint=A.outPoint;
if(CFG.dy!=null){var ap=A.property("ADBE Transform Group").property("ADBE Position").value;B.property("ADBE Transform Group").property("ADBE Position").setValue([ap[0],ap[1]+CFG.dy]);}
if(CFG.ctl!=null){var c=B.source;for(var j=1;j<=c.numLayers;j++)if(c.layer(j).name=="MOGRT CONTROLS")c.layer(j).property("ADBE Transform Group").property("ADBE Scale").setValue([CFG.ctl,CFG.ctl]);}
W("B in="+B.inPoint.toFixed(2)+" out="+B.outPoint.toFixed(2));
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
C.saveFrameToPng(B.outPoint-0.12,new File(CFG.dir+"/ln2.png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
