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
// 배경화면 설정 적용
const mainWallpaper = GetCookie('mainWallpaper');
let backgroundNumber;

if (mainWallpaper === 'random' || !mainWallpaper) {
  backgroundNumber = Math.floor(Math.random() * 10);
} else {
  backgroundNumber = mainWallpaper;
}

document.body.style="background-image: url('/NLos/file/OSbackground/"+backgroundNumber+".jpg');background-size: cover;"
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

// 알림 시스템
let notifications = [];
let notificationId = 0;

// 기본 alert 함수 오버라이드
window.alert = function(message) {
  showNotification('시스템 알림', message);
};

function showNotification(title, message, type = 'info') {
  const notification = {
    id: ++notificationId,
    title: title,
    message: message,
    type: type,
    timestamp: new Date()
  };
  
  notifications.unshift(notification);
  
  // 알림 표시
  displayNotification(notification);
  
  // 알림센터에 추가
  addToNotificationCenter(notification);
  
  // 5초 후 자동 제거
  setTimeout(() => {
    removeNotificationDisplay(notification.id);
  }, 5000);
}

function displayNotification(notification) {
  const notificationEl = document.createElement('div');
  notificationEl.id = `notification-${notification.id}`;
  notificationEl.className = 'notification-popup';
  notificationEl.innerHTML = `
    <div class="notification-header">
      <strong>${notification.title}</strong>
      <button class="notification-close" onclick="removeNotificationDisplay(${notification.id})">×</button>
    </div>
    <div class="notification-message">${notification.message}</div>
    <div class="notification-time">${notification.timestamp.toLocaleTimeString()}</div>
  `;
  
  document.body.appendChild(notificationEl);
  
  // 애니메이션 효과
  setTimeout(() => {
    notificationEl.classList.add('show');
  }, 100);
}

function removeNotificationDisplay(id) {
  const notificationEl = document.getElementById(`notification-${id}`);
  if (notificationEl) {
    notificationEl.classList.remove('show');
    setTimeout(() => {
      notificationEl.remove();
    }, 300);
  }
}

function addToNotificationCenter(notification) {
  // 알림센터에 알림 추가 (나중에 구현될 함수)
}

// 제어센터 및 알림센터 토글
function toggleControlCenter() {
  const controlCenter = document.getElementById('controlCenter');
  if (controlCenter) {
    controlCenter.classList.toggle('show');
  } else {
    createControlCenter();
  }
}

function createControlCenter() {
  const controlCenter = document.createElement('div');
  controlCenter.id = 'controlCenter';
  controlCenter.className = 'control-center';
  
  controlCenter.innerHTML = `
    <div class="control-item">
      <span>🌐 WiFi</span>
      <button class="control-toggle active" id="wifiToggle" onclick="toggleWifi()">ON</button>
    </div>
    <div class="control-item">
      <span>📶 Bluetooth</span>
      <button class="control-toggle" id="bluetoothToggle" onclick="toggleBluetooth()">OFF</button>
    </div>
    <div class="control-item">
      <span>🔆 전체화면</span>
      <button class="control-toggle" id="fullscreenToggle" onclick="toggleFullscreen()">OFF</button>
    </div>
    <div class="control-item">
      <span>🌙 다크모드</span>
      <button class="control-toggle" id="darkmodeToggle" onclick="toggleDarkMode()">OFF</button>
    </div>
    <div class="control-item">
      <span>🔊 소리</span>
      <input type="range" min="0" max="100" value="50" id="volumeSlider" onchange="changeVolume(this.value)" style="margin-left: 10px;">
    </div>
  `;
  
  document.body.appendChild(controlCenter);
  setTimeout(() => {
    controlCenter.classList.add('show');
  }, 100);
}

function toggleWifi() {
  const toggle = document.getElementById('wifiToggle');
  const isActive = toggle.classList.contains('active');
  
  if (isActive) {
    toggle.classList.remove('active');
    toggle.textContent = 'OFF';
    showNotification('WiFi', 'WiFi가 비활성화되었습니다.');
  } else {
    toggle.classList.add('active');
    toggle.textContent = 'ON';
    showNotification('WiFi', 'WiFi가 활성화되었습니다.');
  }
}

function toggleBluetooth() {
  const toggle = document.getElementById('bluetoothToggle');
  const isActive = toggle.classList.contains('active');
  
  if (isActive) {
    toggle.classList.remove('active');
    toggle.textContent = 'OFF';
    showNotification('Bluetooth', 'Bluetooth가 비활성화되었습니다.');
  } else {
    toggle.classList.add('active');
    toggle.textContent = 'ON';
    showNotification('Bluetooth', 'Bluetooth가 활성화되었습니다.');
  }
}

function toggleFullscreen() {
  const toggle = document.getElementById('fullscreenToggle');
  
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().then(() => {
      toggle.classList.add('active');
      toggle.textContent = 'ON';
      showNotification('전체화면', '전체화면 모드가 활성화되었습니다.');
    }).catch(() => {
      showNotification('전체화면', '전체화면 모드를 지원하지 않습니다.');
    });
  } else {
    document.exitFullscreen().then(() => {
      toggle.classList.remove('active');
      toggle.textContent = 'OFF';
      showNotification('전체화면', '전체화면 모드가 비활성화되었습니다.');
    });
  }
}

function toggleDarkMode() {
  const toggle = document.getElementById('darkmodeToggle');
  const isActive = toggle.classList.contains('active');
  
  if (isActive) {
    toggle.classList.remove('active');
    toggle.textContent = 'OFF';
    document.body.style.filter = 'none';
    showNotification('다크모드', '다크모드가 비활성화되었습니다.');
  } else {
    toggle.classList.add('active');
    toggle.textContent = 'ON';
    document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    showNotification('다크모드', '다크모드가 활성화되었습니다.');
  }
}

function changeVolume(value) {
  showNotification('볼륨', `볼륨이 ${value}%로 설정되었습니다.`);
}

function toggleNotificationCenter() {
  const notificationCenter = document.getElementById('notificationCenter');
  if (notificationCenter) {
    notificationCenter.classList.toggle('show');
  } else {
    createNotificationCenter();
  }
}

function createNotificationCenter() {
  const notificationCenter = document.createElement('div');
  notificationCenter.id = 'notificationCenter';
  notificationCenter.className = 'notification-center';
  
  updateNotificationCenter(notificationCenter);
  
  document.body.appendChild(notificationCenter);
  setTimeout(() => {
    notificationCenter.classList.add('show');
  }, 100);
}

function updateNotificationCenter(center) {
  let content = `
    <div class="notification-center-header">
      알림센터
      <button class="clear-all-btn" onclick="clearAllNotifications()">모두 지우기</button>
    </div>
  `;
  
  if (notifications.length === 0) {
    content += '<p style="text-align: center; color: #666; margin: 20px 0;">알림이 없습니다.</p>';
  } else {
    notifications.forEach(notification => {
      content += `
        <div class="notification-item">
          <div class="notification-item-header">
            ${notification.title}
            <button class="delete-notification" onclick="deleteNotification(${notification.id})">삭제</button>
          </div>
          <div class="notification-item-message">${notification.message}</div>
          <div class="notification-item-time">${notification.timestamp.toLocaleString()}</div>
        </div>
      `;
    });
  }
  
  center.innerHTML = content;
}

function deleteNotification(id) {
  notifications = notifications.filter(n => n.id !== id);
  const center = document.getElementById('notificationCenter');
  if (center) {
    updateNotificationCenter(center);
  }
}

function clearAllNotifications() {
  notifications = [];
  const center = document.getElementById('notificationCenter');
  if (center) {
    updateNotificationCenter(center);
  }
  showNotification('알림센터', '모든 알림이 삭제되었습니다.');
}