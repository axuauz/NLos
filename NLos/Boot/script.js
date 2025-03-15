/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
System Boot file - Javascript file
NEVER DELETE OR MOVE THIS FILE.
*/
boot=1;
window.addEventListener("keyup", (e) => {
  if(e.key=="Enter"){     
boot=0;    document.getElementById("Booting").innerHTMl="Entring BIOS Command...";
    window.location.href="/NLos/BIOSsystem/command"
  }
});
window.addEventListener("keyup", (e) => {
  if(e.key=="Tab"){ 
boot=0;  document.getElementById("Booting").innerHTMl="Shutdown OS...";
    document.all[0].innerHTML="<head><title>Shutdown OS</title><body style='background-color:skyblue;text-align:center;'><h1>OS가 강제종료되었습니다.</h1><h5>사용자에 의해 OS가 강제종료되었습니다.</h5>"
  }
});
window.addEventListener("keyup", (e) => {
  if(e.key=="Control"){   
boot=0;    document.getElementById("Booting").innerHTMl="Restart OS...";
    window.location.href=window.location.href;
  }
});
////////////////
function OSboot(){
  if(boot==1){
  //Image File Cash Save
/*icon_ico=window.open("/NLos/file/icon.ico","icon.ico","width = 1, height = 1");
  if(icon_ico!=null){icon_ico.close();}
icon_png=window.open("/NLos/file/icon.png","icon.png","width = 1, height = 1");
  if(icon_ico!=null){icon_png.close();}
admin=window.open("/NLos/file/admin.png","admin.png","width = 1, height = 1");
  if(admin!=null){admin.close();}
png1=window.open("/NLos/file/OSbackground/1.png","1.png","width = 1, height = 1");
  if(png1!=null){png1.close();}
png2=window.open("/NLos/file/OSbackground/2.png","2.png","width = 1, height = 1");
  if(png2!=null){png2.close();}
png3=window.open("/NLos/file/OSbackground/3.png","3.png","width = 1, height = 1");
  if(png3!=null){png3.close();}
png4=window.open("/NLos/file/OSbackground/4.png","4.png","width = 1, height = 1");
  if(png4!=null){png4.close();}
png5=window.open("/NLos/file/OSbackground/5.png","5.png","width = 1, height = 1");
  if(png5!=null){png5.close();}
png6=window.open("/NLos/file/OSbackground/6.png","6.png","width = 1, height = 1");
  if(png6!=null){png6.close();}
png7=window.open("/NLos/file/OSbackground/7.png","7.png","width = 1, height = 1");
  if(png7!=null){png7.close();}
png8=window.open("/NLos/file/OSbackground/8.png","8.png","width = 1, height = 1");
  if(png8!=null){png8.close();}
png9=window.open("/NLos/file/OSbackground/9.png","9.png","width = 1, height = 1");
  if(png9!=null){png9.close();}*/
  //Console information Log
  console.log('%c'+NLosOSname, 'color:#B19CD9; font-size:25px; font-weight: 800; font-family:NanumSquare;');
	console.log('%cBooting NLos in '+NLosHost, 'color:#666666; font-size:15px; font-weight: 800; font-family:NanumSquare;');
	console.log('%c이 콘솔은 보안의 위험성이 있습니다.', 'color:red; font-size:25px; font-weight: 800; font-family:NanumSquare;');
	console.log('%cBIOSsystem Command를 사용하거나, NLos 내부 Cmd를 사용하십시오.', 'color:#666666; font-size:20px; font-weight: 800; font-family:NanumSquare;');
	console.log('%cCopyright © 2022 Naoul all rights reserved.', 'color:#666666; font-size:15px; font-weight: 800; font-family:NanumSquare;'); 
setTimeout("if(boot==1){window.location.href='/NLos/OSmain/login';}",2500)}
}
////////////////
setTimeout("OSboot();",500)