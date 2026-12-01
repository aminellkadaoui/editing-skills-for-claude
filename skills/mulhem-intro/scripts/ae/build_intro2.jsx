var lf=new File(CFG.out);lf.encoding="UTF-8";lf.open("w");function W(s){lf.writeln(s);}
function byName(n){for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof CompItem&&it.name==n)return it;}return null;}
try{
app.project.save();
var src=app.project.file;var bdir=new Folder(src.parent.fsName+"/Backups");if(!bdir.exists)bdir.create();
var d=new Date();src.copy(bdir.fsName+"/work_before_intro2_"+d.getHours()+"-"+d.getMinutes()+".aep");W("backup ok");
var C=app.project.itemByID(2449), T=app.project.itemByID(2313);
var fold=app.project.items.addFolder("المقدمة الثانية - عناصر");
app.beginUndoGroup("بناء المقدمة الثانية");

function setIO(L,a,b){if(a>L.outPoint){L.outPoint=b;L.inPoint=a;}else{L.inPoint=a;L.outPoint=b;}}
function kit(idx,delta,a,b,name){var s=T.layer(idx);var tag="__k"+idx+"_"+Math.round(Math.random()*1e6);var old=s.comment;s.comment=tag;
 s.copyToComp(C);s.comment=old;var L=null;for(var i=1;i<=C.numLayers;i++)if(C.layer(i).comment==tag){L=C.layer(i);break;}
 if(!L){W("copy fail "+idx);return null;}L.comment="";L.moveToBeginning();L.startTime=s.startTime+delta;setIO(L,a,b);if(name)L.name=name;return L;}
function txt(srcName,text,t,out,pos,sc){var s=byName(srcName);var dup=s.duplicate();dup.name="نص - "+text;dup.parentFolder=fold;
 for(var j=1;j<=dup.numLayers;j++)if(dup.layer(j).name=="MAIN TEXT"){var p=dup.layer(j).property("ADBE Text Properties").property("ADBE Text Document");var td=p.value;td.text=text;p.setValue(td);}
 var L=C.layers.add(dup);L.startTime=t;setIO(L,t,out);var tr=L.property("ADBE Transform Group");tr.property("ADBE Position").setValue(pos);tr.property("ADBE Scale").setValue([sc,sc]);return L;}

// 1) bottom group: ornaments + host haze + opening adjustments
kit(70,0,1.08,14.24,"زخرفة - الضيف");
kit(55,-2.52,14.24,61.36,"زخرفة");
kit(56,-2.52,14.24,25.72);kit(46,-2.52,14.24,25.72);
kit(56,25.84,42.6,50.56);kit(46,25.84,42.6,50.56);
kit(69,0,0,5.27);kit(63,0,0,5.27);kit(66,0,0,4.96);kit(65,0,0,4.96);
kit(22,-63.14,12.02,14.24,"أحمر");
W("bottom ok");

// 2) texts
var G=[1261,813],GB=[1255,1024],HS=[2658,906],HB=[2706,1202];
txt("النص 5","من كان مبتدئًا في العربية",1.86,5.84,[1261,700],79);
txt("النص 6","فهو مبتدئ",3.80,5.84,[1255,905],81);
txt("النص 6","في الشريعة",4.48,5.84,[1255,1125],81);
txt("النص 22","إدخال اللغة الأجنبية",6.86,14.24,[833,951],100);
txt("النص 23","قد يكون مضرًّا",12.02,14.24,[833,1154],132);
txt("النص 17","ما الحاجة إلى",14.54,20.40,HS,100);
txt("النص 18","إعادة التموضع؟",17.50,20.40,HB,152);
txt("النص 17","ما الدافع",20.74,25.72,HS,100);
txt("النص 18","المحرّك الرئيس؟",21.50,25.72,HB,152);
txt("النص 5","لم يدرس علوم العربية؟",37.10,40.92,G,79);
txt("النص 6","هذا محال",38.90,40.92,GB,81);
txt("النص 17","ما الحد الأدنى",43.12,50.56,HS,100);
txt("النص 18","من العربية؟",46.24,50.56,HB,152);
txt("النص 5","لماذا أدرس العربية أصلًا؟",51.48,58.6,G,79);
txt("النص 6","نحن عرب!",54.44,58.6,GB,81);
W("texts ok");

// 3) person cutouts (text behind the person)
var mf=new File(CFG.matte);
if(mf.exists){
 var srcFoot=null;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof FootageItem&&it.name=="المقدمة - مقترحات.mp4")srcFoot=it;}
 var mfoot=app.project.importFile(new ImportOptions(mf));mfoot.parentFolder=fold;
 var cut=app.project.items.addComp("قص الأشخاص",3840,2160,1,srcFoot.duration,25);cut.parentFolder=fold;
 var v=cut.layers.add(srcFoot);var m=cut.layers.add(mfoot);m.property("ADBE Transform Group").property("ADBE Scale").setValue([200,200]);
 try{v.setTrackMatte(m,TrackMatteType.LUMA);}catch(e){m.moveBefore(v);v.trackMatteType=TrackMatteType.LUMA;}
 var beats=[[1.86,5.84,0],[6.86,14.24,0],[14.54,20.40,0],[20.74,25.72,0],[37.10,40.92,0],[43.12,50.56,0],[51.48,58.6,-1.92]];
 for(var i=0;i<beats.length;i++){var L=C.layers.add(cut);L.startTime=beats[i][2];setIO(L,beats[i][0],beats[i][1]);L.name="قص الشخص";}
 W("cutouts ok");
}else W("NO MATTE yet");

// 4) flashes + light leaks on top
kit(61,-10.44,5.20,5.84);kit(60,-10.44,5.20,5.84);
kit(21,-63.14,12.02,14.24);kit(18,-63.14,12.02,14.24);
kit(61,23.98,39.62,40.92);kit(60,23.98,39.62,40.92);
kit(61,39.52,55.16,56.90);kit(60,39.52,55.16,56.90);
kit(64,0,0,1.16);
kit(44,-8.46,25.30,28.42);
kit(44,6.84,40.60,43.72);
kit(16,-18.64,58.20,61.36);
W("top ok");
app.endUndoGroup();app.purge(PurgeTarget.UNDO_CACHES);app.project.save();W("saved layers="+C.numLayers);
C.openInViewer();
}catch(e){W("ERR "+e+" line "+e.line);}
lf.close();
