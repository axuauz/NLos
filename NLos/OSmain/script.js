/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
OS Main Script File
NEVER DELETE OR MOVE THIS FILE.
*/
//자동 초기 설정
//추후 설정앱/설치앱 개발시 사용자가 지정가능
if(GetCookie("OsSet")==null){
  //Auto
  UnderBarAppIcon1="FileExplorer";
  OsSet=1;
  //
  var expire = new Date ();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000 * 200));
SetCookie("UnderBarAppIcon1",UnderBarAppIcon1,expire);
SetCookie("OsSet",OsSet,expire)
}else{
  UnderBarAppIcon1=GetCookie("UnderBarAppIcon1");
  OsSet=GetCookie("UnderBarAppIcon1");
}
//////////////////
RandomNumber=Math.floor(Math.random() * 10);
document.body.style="background-image: url('/NLos/file/OSbackground/"+RandomNumber+".jpg');background-size: cover;"
//////////////
StopClock=0
time=new Date()
function ClockUpdate(){
hour = time.getHours();
minutes = time.getMinutes();
seconds = time.getSeconds();
Month = time.getMonth();
Date = time.getDate()
week = new Array('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday');
document.getElementById("clock").innerHTML=hour+":"+minutes;
document.getElementById("clock").title=week[time.getDay()]+", "+(Month+1)+"월 "+Date+"일 "+hour+"시 "+minutes+"분 "
setTimeout("if(StopClock==0){ClockUpdate()}",500)
}
ClockUpdate();
//Network 판단
function isWIFI() {
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || 0;
  if(!conn){return -1;}
  if(typeof(conn.type)!="undefined"){
    switch(conn.type){
      case "wifi":
        return 3;
      case "cellular":
        return 0;
      default:
        return -1;
    }
  }else if(typeof(conn.saveData)!="undefined"){
    if(conn.saveData){
      return 1;
    }else{
      return 2;
    }
  }else{
    return -1;
  }
}
function WIFI(){
if (navigator.onLine == false){
     return("NoNetwork");
}else{
	switch(isWIFI()){
      case -1:
      case 0:
      case 1:
          return false;
      case 2:
      case 3:
          return true;
      default:
          return false;
  }}
}
function NetworkReCheck(){
if(WIFI()=="NoNetwork"){
document.getElementById("network").innerHTML='<img src="/NLos/file/NoNetwork.png" width="25px" style="float:right">'
}else if(WIFI()){
document.getElementById("network").innerHTML='<img src="/NLos/file/wifi.png" width="25px" style="float:right">'
}else{
document.getElementById("network").innerHTML='<img src="/NLos/file/data.png" width="25px" style="float:right">'
}
setTimeout("NetworkReCheck()",500);
}
NetworkReCheck()
function NetworkInformationRecheck(){
if(WIFI()){
document.getElementById("NetworkInformation").innerHTML="WIFI("+navigator.connection.effectiveType.toUpperCase()+" Speed)"
}else{
if(navigator.connection.effectiveType.toUpperCase()=="4G"){document.getElementById("NetworkInformation").innerHTML="LTE"}else{ document.getElementById("NetworkInformation").innerHTML=navigator.connection.effectiveType.toUpperCase()
}
setTimeout("NetworkInformationRecheck()",500)
}
}
NetworkInformationRecheck();
function UnderBarAppIconReplace(){ document.getElementById("AppIcon1").style="background: url('/NLos/file/AppIcon/"+UnderBarAppIcon1+".png');"
document.getElementById("AppIcon1").title=UnderBarAppIcon1;
setTimeout("UnderBarAppIconReplace()",500)
}
UnderBarAppIconReplace();