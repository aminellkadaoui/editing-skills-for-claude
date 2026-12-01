var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
// moves copied from the first intro: slow linear push/pull/pan (17% ease, constant speed), punch-in on flash (75%)
function setMove(L,t1,s1,p1,t2,s2,p2,mode){
 var tr=L.property("ADBE Transform Group"),S=tr.property("ADBE Scale"),P=tr.property("ADBE Position");
 while(S.numKeys)S.removeKey(1);while(P.numKeys)P.removeKey(1);
 S.setValueAtTime(t1,[s1,s1,100]);S.setValueAtTime(t2,[s2,s2,100]);
 P.setValueAtTime(t1,[p1[0],p1[1],0]);P.setValueAtTime(t2,[p2[0],p2[1],0]);
 var d=t2-t1,sv=Math.abs(s2-s1)/d,pv=Math.sqrt(Math.pow(p2[0]-p1[0],2)+Math.pow(p2[1]-p1[1],2))/d;
 var props=[[S,sv],[P,pv]];
 for(var q=0;q<2;q++){var pr=props[q][0],v=props[q][1];
  for(var k=1;k<=2;k++)pr.setInterpolationTypeAtKey(k,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
  if(pr===P){try{P.setSpatialTangentsAtKey(1,[0,0,0],[0,0,0]);P.setSpatialTangentsAtKey(2,[0,0,0],[0,0,0]);}catch(e){}}
  var dims=(pr===S)?3:1;
  function E(sp,inf){var a=[];for(var z=0;z<dims;z++)a.push(new KeyframeEase(sp,inf));return a;}
  if(mode=="slow"){pr.setTemporalEaseAtKey(1,E(0,17),E(v,17));pr.setTemporalEaseAtKey(2,E(v,17),E(0,17));}
  else{pr.setTemporalEaseAtKey(1,E(0,17),E(0,75));pr.setTemporalEaseAtKey(2,E(0,75),E(0,17));}}
}
function thirdsPos(F,T,s){return [Math.round(T[0]-s*(F[0]-1920)),Math.round(T[1]-s*(F[1]-1080))];}
try{
app.project.save();
var src=app.project.file;var d=new Date();src.copy(src.parent.fsName+"/Backups/work_before_zooms_"+d.getHours()+"-"+d.getMinutes()+".aep");
var C=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name=="02 - المقدمة الثانية_1 Linked Comp 01")C=it;}
function clipAt(t,fxWanted){for(var i=1;i<=C.numLayers;i++){var L=C.layer(i);if(L.source&&L.source.name=="المقدمة - مقترحات.mp4"&&Math.abs(L.inPoint-t)<0.05){var hasFx=L.property("ADBE Effect Parade").numProperties>0;if(hasFx==fxWanted)return L;}}return null;}
var guest=[2530,740],host=[1580,650];
app.beginUndoGroup("زومات زي المقدمة الأولى");
var log=[];
// 1) punch-in on the flash at 3.60  (cut 1.64-5.84, clips 1.64 & 2.76)
var cA=clipAt(1.64,true),c57=clipAt(1.64,false),c56=clipAt(2.76,false);
c57.parent=cA;c56.parent=cA;
setMove(cA,3.88,100,[1920,1080],5.00,114,thirdsPos(guest,[2560,720],1.14),"punch");log.push("punch 3.88-5.00 100>114 on "+cA.name);
// 2) slow push-in 5.84-14.24 (guest)
var cB=clipAt(5.84,true),c43=clipAt(5.84,false);c43.parent=cB;
setMove(cB,5.84,100,[1920,1080],5.84+8.92,125,thirdsPos(guest,[2560,720],1.25),"slow");log.push("push-in 5.84 100>125 on "+cB.name);
// 3) slow pan at 126% 14.24-26.56 (host)
var cC=clipAt(14.24,true),c34=clipAt(14.24,false);c34.parent=cC;
setMove(cC,14.24,126,[2253,1262],26.56,126,[1784,1262],"slow");log.push("pan 14.24-26.56 x 2253>1784 at 126 on "+cC.name);
// 4) slow pull-out 40.08-48.04 (host), after his push-in 25.72
var cD=clipAt(40.08,true),c18=clipAt(40.08,false);c18.parent=cD;
setMove(cD,40.08,125,thirdsPos(host,[1280,720],1.25),40.08+8.92,100,[1920,1080],"slow");log.push("pull-out 40.08 125>100 on "+cD.name);
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();
for(var i=0;i<log.length;i++)W(log[i]);W("saved");
var ts=CFG.ts;for(var i=0;i<ts.length;i++)C.saveFrameToPng(ts[i],new File(CFG.dir+"/faces/z_"+ts[i]+".png"));
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
