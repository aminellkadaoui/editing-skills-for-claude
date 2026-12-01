var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function setText(c,t){for(var j=1;j<=c.numLayers;j++)if(c.layer(j).name=="MAIN TEXT"){var p=c.layer(j).property("ADBE Text Properties").property("ADBE Text Document");var td=p.value;td.text=t;p.setValue(td);}}
try{
app.project.save();
var src=app.project.file;var d=new Date();src.copy(src.parent.fsName+"/Backups/work_before_hadd_"+d.getHours()+"-"+d.getMinutes()+".aep");
app.beginUndoGroup("ما الحد الأدنى للطالب");
var map=[["نص - ما الحد الأدنى","ما الحد الأدنى للطالب","نص - ما الحد الأدنى للطالب"],["نص - من العربية؟","من اللغة العربية؟","نص - من اللغة العربية؟"]];
for(var m=0;m<map.length;m++)for(var i=1;i<=app.project.numItems;i++){var c=app.project.item(i);
 if(c instanceof CompItem&&c.name==map[m][0]){setText(c,map[m][1]);c.name=map[m][2];W("ok "+map[m][2]);
  for(var k=0;k<c.usedIn.length;k++){var P=c.usedIn[k];for(var j=1;j<=P.numLayers;j++)if(P.layer(j).source==c)P.layer(j).name=map[m][2];}}}
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
C.saveFrameToPng(49.5,new File(CFG.dir+"/h1.png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
