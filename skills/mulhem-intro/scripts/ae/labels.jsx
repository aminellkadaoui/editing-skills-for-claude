var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
app.project.save();
var src=app.project.file;var d=new Date();src.copy(src.parent.fsName+"/Backups/work_before_labels_"+d.getHours()+"-"+d.getMinutes()+".aep");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
// parts: [start,end,label,name]  camera A (guest) = blues/greens, B (host) = oranges, C (guest close) = purple
var P=[[0,5.84,8,"1 الضيف A"],[5.84,14.24,14,"2 الضيف A"],[14.24,25.72,11,"3 المقدم B"],[25.72,40.08,9,"4 الضيف A"],[40.08,49.72,6,"5 المقدم B"],[49.72,999,10,"6 الضيف C"]];
app.beginUndoGroup("ألوان الأجزاء");
var cnt={};
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);var m=(L.inPoint+Math.min(L.outPoint,C.duration))/2;
 for(var p=0;p<P.length;p++)if(m>=P[p][0]&&m<P[p][1]){L.label=P[p][2];cnt[P[p][3]]=(cnt[P[p][3]]||0)+1;break;}}
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();
for(var p=0;p<P.length;p++)W(P[p][3]+": "+(cnt[P[p][3]]||0));
W("saved");
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
