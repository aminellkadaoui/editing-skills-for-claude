var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
app.project.save();
var src=app.project.file;var d=new Date();src.copy(src.parent.fsName+"/Backups/work_before_lanahtaj_"+d.getHours()+"-"+d.getMinutes()+".aep");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
var A=null;for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name=="نص - نحن عرب!")A=L;}
// speech offset from the clip under «نحن عرب!»
var st=null;for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name=="المقدمة - مقترحات.mp4"&&L.enabled&&L.inPoint<=A.inPoint+0.5&&L.outPoint>A.inPoint+0.5){st=L.startTime;}}
W("clip st="+st+"  nahnu at "+(56.36+st).toFixed(2)+" (text in "+A.inPoint.toFixed(2)+")");
app.beginUndoGroup("لا نحتاج إلى دراسة علوم العربية");
var c2=A.source.duplicate();c2.name="نص - لا نحتاج إلى دراسة علوم العربية";c2.parentFolder=A.source.parentFolder;
for(var j=1;j<=c2.numLayers;j++){var y=c2.layer(j);
 if(y.name=="MAIN TEXT"){var p=y.property("ADBE Text Properties").property("ADBE Text Document");var td=p.value;td.text=CFG.text;p.setValue(td);}
 if(y.name=="MOGRT CONTROLS")y.property("ADBE Transform Group").property("ADBE Scale").setValue([CFG.ctl,CFG.ctl]);}
var B=C.layers.add(c2);B.moveBefore(A);B.label=A.label;B.name=c2.name;
var tin=CFG.tin!=null?CFG.tin:(58.38+st);
B.startTime=tin;B.inPoint=tin;B.outPoint=A.outPoint;
var atr=A.property("ADBE Transform Group"),btr=B.property("ADBE Transform Group");
var ap=atr.property("ADBE Position").value;btr.property("ADBE Position").setValue([ap[0],ap[1]+CFG.dy]);
btr.property("ADBE Scale").setValue(atr.property("ADBE Scale").value);
W("B in="+B.inPoint.toFixed(2)+" out="+B.outPoint.toFixed(2)+" pos="+btr.property("ADBE Position").value.join(","));
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
C.saveFrameToPng(B.outPoint-0.15,new File(CFG.dir+"/ln1.png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
