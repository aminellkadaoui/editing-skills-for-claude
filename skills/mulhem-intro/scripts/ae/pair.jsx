var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function setText(c,t){for(var j=1;j<=c.numLayers;j++)if(c.layer(j).name=="MAIN TEXT"){var p=c.layer(j).property("ADBE Text Properties").property("ADBE Text Document");var td=p.value;td.text=t;p.setValue(td);}}
function layerBySrc(C,n){for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name==n)return L;}return null;}
try{
app.project.save();
var src=app.project.file;var d=new Date();src.copy(src.parent.fsName+"/Backups/work_before_pair_"+d.getHours()+"-"+d.getMinutes()+".aep");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
app.beginUndoGroup("من كان مبتدئًا / في العربية");
var A=layerBySrc(C,"نص - من كان مبتدئًا في العربية"), F=layerBySrc(C,"نص - فهو مبتدئ"), S=layerBySrc(C,"نص - في الشريعة");
// line 1: same as «فهو مبتدئ»
var c1=A.source;c1.name="نص - من كان مبتدئًا";setText(c1,"من كان مبتدئًا");
var fc=F.source;var fctl=null;for(var j=1;j<=fc.numLayers;j++)if(fc.layer(j).name=="MOGRT CONTROLS")fctl=fc.layer(j).property("ADBE Transform Group").property("ADBE Scale").value;
for(var j=1;j<=c1.numLayers;j++){var y=c1.layer(j);if(y.name=="MOGRT CONTROLS")y.property("ADBE Transform Group").property("ADBE Scale").setValue(fctl);
 if(y.name=="MAIN TEXT"){var p=y.property("ADBE Text Properties").property("ADBE Text Document");var td=p.value;var ftd=null;
  for(var k=1;k<=fc.numLayers;k++)if(fc.layer(k).name=="MAIN TEXT")ftd=fc.layer(k).property("ADBE Text Properties").property("ADBE Text Document").value;
  td.font=ftd.font;td.fontSize=ftd.fontSize;p.setValue(td);}}
A.name="نص - من كان مبتدئًا";
var ftr=F.property("ADBE Transform Group"),atr=A.property("ADBE Transform Group");
atr.property("ADBE Position").setValue(ftr.property("ADBE Position").value);atr.property("ADBE Scale").setValue(ftr.property("ADBE Scale").value);
// line 2: same as «في الشريعة», on the word «في العربية»
var c2=S.source.duplicate();c2.name="نص - في العربية";c2.parentFolder=S.source.parentFolder;setText(c2,"في العربية");
var B=C.layers.add(c2);B.moveBefore(A);B.label=S.label;
var t=CFG.t;B.startTime=t;B.inPoint=t;B.outPoint=A.outPoint;
var str=S.property("ADBE Transform Group"),btr=B.property("ADBE Transform Group");
btr.property("ADBE Position").setValue(str.property("ADBE Position").value);btr.property("ADBE Scale").setValue(str.property("ADBE Scale").value);
W("A "+A.inPoint.toFixed(2)+"-"+A.outPoint.toFixed(2)+" B "+B.inPoint.toFixed(2)+"-"+B.outPoint.toFixed(2));
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
C.saveFrameToPng(3.7,new File(CFG.dir+"/p1.png"));C.saveFrameToPng(5.3,new File(CFG.dir+"/p2.png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
