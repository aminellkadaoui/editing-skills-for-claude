var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
var B=null;for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name=="نص - في العربية")B=L;}
app.beginUndoGroup("سرعة في العربية");
B.stretch=60;B.startTime=3.06;B.inPoint=3.06;B.outPoint=3.80;
W("B "+B.inPoint.toFixed(2)+"-"+B.outPoint.toFixed(2)+" stretch "+B.stretch);
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
C.saveFrameToPng(3.5,new File(CFG.dir+"/q1.png"));C.saveFrameToPng(3.78,new File(CFG.dir+"/q2.png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
