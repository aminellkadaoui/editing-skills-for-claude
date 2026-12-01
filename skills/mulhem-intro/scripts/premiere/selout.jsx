var s=app.project.activeSequence; var OUT=[];
if(s.sequenceID!='72493514-b623-4b56-b15e-c94ee07bae18'){OUT.push('wrong seq');} else {
var T=[['V',1,52.12,'انميشن الشعار المعتمد .mov'],['A',7,52.12,'Woosh 01.wav'],['A',16,52.84,'04_Whoosh.wav'],['A',5,52.88,'Select, Dropdown, Menu_5.wav'],['A',5,53.16,'Select, Dropdown, Menu_5.wav'],['A',5,53.28,'Select, Dropdown, Menu_5.wav'],['A',6,53.36,'Woosh 01.wav'],['A',17,53.56,'Swoosh 03.wav']];
var all=[]; function each(tr){for(var t=0;t<tr.numTracks;t++)for(var c=0;c<tr[t].clips.numItems;c++)all.push(tr[t].clips[c]);} each(s.videoTracks); each(s.audioTracks);
for(var i=0;i<all.length;i++){ if(all[i].isSelected()) all[i].setSelected(false,true); }
var PICK=[];
for(var i=0;i<T.length;i++){var tr=(T[i][0]=='V'?s.videoTracks:s.audioTracks)[T[i][1]]; for(var c=0;c<tr.clips.numItems;c++){var C=tr.clips[c]; if(Math.abs(C.start.seconds-T[i][2])<0.021&&C.name==T[i][3]){C.setSelected(true,true);PICK.push(C);}}}
var nsel=0; for(var i=0;i<all.length;i++){ if(all[i].isSelected()) nsel++; }
OUT.push('picked '+PICK.length+' selected(isSelected) '+nsel+' getSelection '+s.getSelection().length);
}
OUT.join('\n');
