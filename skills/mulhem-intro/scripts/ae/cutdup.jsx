var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
try{
app.project.save();
var src=app.project.file;var bdir=new Folder(src.parent.fsName+"/Backups");if(!bdir.exists)bdir.create();
var d=new Date();src.copy(bdir.fsName+"/work_before_cutdup_"+d.getHours()+"-"+d.getMinutes()+".aep");W("backup ok");
var C=null,cutComp=null,fold=null;
for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);
 if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;
 if(it instanceof CompItem&&it.name=="قص الأشخاص")cutComp=it;
 if(it instanceof FolderItem&&it.name=="المقدمة الثانية - عناصر")fold=it;}
app.beginUndoGroup("القص بنسخة الكليب");
for(var i=1;i<=C.numLayers;i++)if(C.layer(i).name=="زخرفة")C.layer(i).enabled=true;
var matte=app.project.importFile(new ImportOptions(new File(CFG.matte)));if(fold)matte.parentFolder=fold;
var clips=[],olds=[];
for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);
 if(L.source&&L.source.name=="المقدمة - مقترحات.mp4")clips.push(L);
 if(L.name=="قص الشخص")olds.push(L);}
var made=0;
for(var c=0;c<clips.length;c++){var V=clips[c];var ref=null;
 for(var o=0;o<olds.length;o++){var O=olds[o];if(Math.min(O.outPoint,V.outPoint)-Math.max(O.inPoint,V.inPoint)>0.01){ref=O;break;}}
 if(!ref)continue;
 var D=V.duplicate();D.name="قص - "+V.inPoint.toFixed(2);
 D.moveBefore(ref);
 var M=C.layers.add(matte);M.startTime=V.startTime;M.inPoint=V.inPoint;M.outPoint=V.outPoint;M.name="ماسك - "+V.inPoint.toFixed(2);
 M.property("ADBE Transform Group").property("ADBE Scale").setValue([200,200]);
 M.moveBefore(D);
 try{D.setTrackMatte(M,TrackMatteType.LUMA);}catch(e){D.trackMatteType=TrackMatteType.LUMA;}
 made++;}
for(var o=olds.length-1;o>=0;o--)olds[o].remove();
if(cutComp&&cutComp.usedIn.length==0)cutComp.remove();
W("made "+made);
for(var i=1;i<=C.numLayers;i++){var y=C.layer(i);W(i+" "+y.name+" "+y.inPoint.toFixed(2)+"-"+y.outPoint.toFixed(2)+(y.enabled?"":" OFF"));}
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved");
var ts=[5.3,13.6,19.6,24,40.2,48.5];for(var i=0;i<ts.length;i++)C.saveFrameToPng(ts[i],new File(CFG.dir+"/k_"+i+".png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
