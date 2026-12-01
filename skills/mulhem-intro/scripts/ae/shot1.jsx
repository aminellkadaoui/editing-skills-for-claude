var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
var t=0;for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name=="نص - من اللغة العربية؟")t=L.outPoint-0.3;}
C.saveFrameToPng(t,new File(CFG.dir+"/h2.png"));
