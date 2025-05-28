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
function UnderBarAppIconReplace(){ 
document.getElementById("AppIcon1").style.backgroundImage = `url('/NLos/file/AppIcon/${UnderBarAppIcon1}.png')`;
document.getElementById("AppIcon1").title = UnderBarAppIcon1;
document.getElementById("AppIcon1").onclick = function() { OpenApp(UnderBarAppIcon1); };
setTimeout("UnderBarAppIconReplace()",500);
}
UnderBarAppIconReplace();

// 전역 변수
let openApps = [];
let dragState = { isDragging: false, currentApp: null, offsetX: 0, offsetY: 0 };
let zIndexCounter = 1000;

// 앱 열기 함수
function OpenApp(appName) {
  // 이미 열린 앱인지 확인
  const existingApp = document.getElementById("app_" + appName);
  if (existingApp) {
    bringToFront(existingApp);
    return;
  }

  // 앱 창 생성
  var appWindow = document.createElement("div");
  appWindow.id = "app_" + appName;
  appWindow.className = "app-window";
  appWindow.style.zIndex = ++zIndexCounter;
  
  // 랜덤 위치 설정 (겹치지 않게)
  const offset = openApps.length * 30;
  appWindow.style.top = (10 + offset) + "%";
  appWindow.style.left = (10 + offset) + "%";
  
  appWindow.innerHTML = `
    <div class="app-titlebar" onmousedown="startDrag(event, '${appName}')">
      <span class="app-title">${appName}</span>
      <div class="window-controls">
        <button class="window-control minimize-btn" onclick="minimizeApp('${appName}')" title="최소화">−</button>
        <button class="window-control maximize-btn" onclick="maximizeApp('${appName}')" title="최대화">□</button>
        <button class="window-control close-btn" onclick="CloseApp('${appName}')" title="닫기">×</button>
      </div>
    </div>
    <div class="app-content" id="app-content-${appName}">
      <iframe src="/NLos/Apps/${appName}/index.html" width="100%" height="100%" frameborder="0"></iframe>
    </div>
  `;
  
  // 클릭 시 앞으로 가져오기
  appWindow.onclick = function() {
    bringToFront(appWindow);
  };
  
  document.body.appendChild(appWindow);
  openApps.push(appName);
}

// 앱 닫기 함수
function CloseApp(appName) {
  var appWindow = document.getElementById("app_" + appName);
  if(appWindow) {
    appWindow.remove();
    openApps = openApps.filter(app => app !== appName);
  }
}

// 최소화 함수
function minimizeApp(appName) {
  const appWindow = document.getElementById("app_" + appName);
  if (appWindow) {
    appWindow.classList.toggle('minimized');
  }
}

// 최대화 함수
function maximizeApp(appName) {
  const appWindow = document.getElementById("app_" + appName);
  if (appWindow) {
    appWindow.classList.toggle('maximized');
  }
}

// 앞으로 가져오기
function bringToFront(appWindow) {
  appWindow.style.zIndex = ++zIndexCounter;
}

// 드래그 시작
function startDrag(event, appName) {
  event.preventDefault();
  const appWindow = document.getElementById("app_" + appName);
  
  // 최대화된 상태에서는 드래그 불가
  if (appWindow.classList.contains('maximized')) {
    return;
  }
  
  dragState.isDragging = true;
  dragState.currentApp = appWindow;
  
  const rect = appWindow.getBoundingClientRect();
  dragState.offsetX = event.clientX - rect.left;
  dragState.offsetY = event.clientY - rect.top;
  
  bringToFront(appWindow);
  
  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', stopDrag);
}

// 드래그 중
function drag(event) {
  if (!dragState.isDragging || !dragState.currentApp) return;
  
  event.preventDefault();
  
  const newX = event.clientX - dragState.offsetX;
  const newY = event.clientY - dragState.offsetY;
  
  // 화면 경계 확인
  const maxX = window.innerWidth - dragState.currentApp.offsetWidth;
  const maxY = window.innerHeight - dragState.currentApp.offsetHeight;
  
  const constrainedX = Math.max(0, Math.min(newX, maxX));
  const constrainedY = Math.max(0, Math.min(newY, maxY));
  
  dragState.currentApp.style.left = constrainedX + 'px';
  dragState.currentApp.style.top = constrainedY + 'px';
}

// 드래그 종료
function stopDrag() {
  dragState.isDragging = false;
  dragState.currentApp = null;
  
  document.removeEventListener('mousemove', drag);
  document.removeEventListener('mouseup', stopDrag);
}

// 다중 앱 아이콘 지원을 위한 함수
function addNewAppIcon(slotNumber, appId) {
  const underBar = document.getElementById('UnderBar');
  const newIcon = document.createElement('div');
  newIcon.id = `AppIcon${slotNumber}`;
  newIcon.className = 'app-icon';
  newIcon.title = appId;
  newIcon.style.backgroundImage = `url('/NLos/file/AppIcon/${appId}.png')`;
  newIcon.onclick = function() { OpenApp(appId); };
  
  // Settings 아이콘 앞에 삽입
  const settingsIcon = document.getElementById('SettingsIcon');
  underBar.insertBefore(newIcon, settingsIcon);
}