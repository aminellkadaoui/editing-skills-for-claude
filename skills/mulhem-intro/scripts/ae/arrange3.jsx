var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
var orig=app.project.file.fsName;
app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
app.open(new File(CFG.backup));
app.project.save(new File(orig));W("restored");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
app.beginUndoGroup("ترتيب التايم لاين");
function isVideo(L){return L.source&&L.source.name=="المقدمة - مقترحات.mp4";}
var clips=[],others=[];
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(isVideo(L))clips.push(L);else others.push(L);}
clips.sort(function(a,b){return a.inPoint-b.inPoint;});
function rank(L){var n=L.source?L.source.name:"";
 if(/Lens_Flare.*Comp|cinematic-light/.test(n))return 0;
 if(L.name=="قص الشخص")return 1;
 if(/6303606_Light_Leak/.test(n))return 2;
 if(/^Shape Layer/.test(L.name))return 3;
 if(n.indexOf("نص - ")==0)return 4;
 if(L.adjustmentLayer)return 5;
 return 6;}
// no cutting: each layer stays whole and sits above the last clip it covers
var items=[];
for(var i=0;i<others.length;i++){var L=others[i];var k=0;
 for(var c=0;c<clips.length;c++)if(Math.min(L.outPoint,clips[c].outPoint)-Math.max(L.inPoint,clips[c].inPoint)>0.001)k=c;
 items.push({L:L,k:k});}
var order=[];
for(var k=clips.length-1;k>=0;k--){var g=[];for(var i=0;i<items.length;i++)if(items[i].k==k)g.push(items[i].L);
 g.sort(function(x,y){var r=rank(x)-rank(y);if(r)return r;return y.inPoint-x.inPoint;});
 for(var i=0;i<g.length;i++)order.push(g[i]);order.push(clips[k]);}
for(var i=order.length-1;i>=0;i--)order[i].moveToBeginning();
for(var i=1;i<=C.numLayers;i++){var y=C.layer(i);W(i+" "+y.name+" "+y.inPoint.toFixed(2)+"-"+y.outPoint.toFixed(2));}
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
C.openInViewer();
var ts=[5.3,13.6,19.6,24,40.2,57.4];for(var i=0;i<ts.length;i++)C.saveFrameToPng(ts[i],new File(CFG.dir+"/c_"+i+".png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
