var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
W("dur "+C.duration);
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);
 W(i+"\t"+L.name+"\t["+(L.source?L.source.name:"-")+"]\tin="+L.inPoint.toFixed(2)+"\tout="+L.outPoint.toFixed(2)+"\tst="+L.startTime.toFixed(2)+"\tlabel="+L.label+"\ten="+L.enabled);}
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
