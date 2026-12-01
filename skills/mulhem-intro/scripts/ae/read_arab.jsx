var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function info(L){var tr=L.property("ADBE Transform Group");var s=L.index+" "+L.name+" ["+L.source.name+"] in="+L.inPoint.toFixed(2)+" out="+L.outPoint.toFixed(2)+" st="+L.startTime.toFixed(2)+" str="+L.stretch+" pos="+tr.property("ADBE Position").value.join(",")+" sc="+tr.property("ADBE Scale").value.join(",")+" label="+L.label+" parent="+(L.parent?L.parent.name:"-");
 var c=L.source;for(var j=1;j<=c.numLayers;j++){var y=c.layer(j);if(y.name=="MAIN TEXT"){var td=y.property("ADBE Text Properties").property("ADBE Text Document").value;s+="\n   text='"+td.text+"' font="+td.font+" size="+td.fontSize;}if(y.name=="MOGRT CONTROLS")s+=" ctl="+y.property("ADBE Transform Group").property("ADBE Scale").value[0];}
 s+="\n   comp "+c.width+"x"+c.height+" dur="+c.duration.toFixed(2);W(s);}
try{
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source instanceof CompItem&&L.source.name.indexOf("نص")==0&&(L.inPoint>48||L.outPoint<6.5))info(L);}
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
