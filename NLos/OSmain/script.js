/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
OS Main Script File
NEVER DELETE OR MOVE THIS FILE.
*/
//자동 초기 설정 및 기본 앱 관리
const defaultApps = ['FileExplorer', 'AppStore', 'Terminal', 'Settings', 'NLCode'];

if(GetCookie("OsSet")==null){
  //Auto - 기본 앱들 설정
  var expire = new Date ();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000 * 200));
  
  // 기본 앱들을 UnderBar에 설정
  defaultApps.forEach((app, index) => {
    SetCookie(`UnderBarAppIcon${index + 1}`, app, expire);
  });
  
  SetCookie("OsSet", 1, expire);
} else {
  // 기본 앱들이 누락되었는지 확인하고 복원
  ensureDefaultApps();
}

function ensureDefaultApps() {
  const expire = new Date();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000 * 200));
  
  // 현재 설치된 앱들 확인
  let installedApps = [];
  for (let i = 1; i <= 10; i++) {
    const app = GetCookie(`UnderBarAppIcon${i}`);
    if (app) installedApps.push(app);
  }
  
  // 기본 앱들이 누락되었으면 추가
  defaultApps.forEach(app => {
    if (!installedApps.includes(app)) {
      const nextSlot = getNextAvailableSlot();
      if (nextSlot !== -1) {
        SetCookie(`UnderBarAppIcon${nextSlot}`, app, expire);
      }
    }
  });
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
function loadAllUnderBarApps() {
  const underBar = document.getElementById('UnderBar');
  
  // 기존 동적 아이콘들 제거 (Settings 아이콘은 유지)
  const existingIcons = underBar.querySelectorAll('.app-icon:not(#SettingsIcon)');
  existingIcons.forEach(icon => icon.remove());
  
  // 설치된 모든 앱 로드
  const installedApps = [];
  for (let i = 1; i <= 10; i++) {
    const app = GetCookie(`UnderBarAppIcon${i}`);
    if (app && app !== '') {
      installedApps.push({ slot: i, app: app });
    }
  }
  
  // 앱 아이콘들 생성
  installedApps.forEach(({ slot, app }) => {
    const appIcon = document.createElement('div');
    appIcon.id = `AppIcon${slot}`;
    appIcon.className = 'app-icon';
    appIcon.title = app;
    appIcon.style.backgroundImage = `url('/NLos/file/AppIcon/${app}.png')`;
    appIcon.onclick = function() { OpenApp(app); };
    
    // 드래그 가능하게 만들기
    appIcon.draggable = true;
    appIcon.ondragstart = (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify({
        type: 'app',
        id: app,
        name: app,
        fromUnderBar: true
      }));
    };
    
    // Settings 아이콘 앞에 삽입
    const settingsIcon = document.getElementById('SettingsIcon');
    underBar.insertBefore(appIcon, settingsIcon);
  });
}

// 초기 로드
loadAllUnderBarApps();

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
        <button class="window-control minimize-btn" title="최소화">−</button>
        <button class="window-control maximize-btn" title="최대화">□</button>
        <button class="window-control close-btn" title="닫기">×</button>
      </div>
    </div>
    <div class="app-content" id="app-content-${appName}">
      <iframe src="/NLos/Apps/${appName}/index.html" width="100%" height="100%" frameborder="0"></iframe>
    </div>
  `;
  
  // 버튼 이벤트 추가
  const minimizeBtn = appWindow.querySelector('.minimize-btn');
  const maximizeBtn = appWindow.querySelector('.maximize-btn');
  const closeBtn = appWindow.querySelector('.close-btn');
  
  minimizeBtn.onclick = (e) => {
    e.stopPropagation();
    minimizeApp(appName);
  };
  
  maximizeBtn.onclick = (e) => {
    e.stopPropagation();
    maximizeApp(appName);
  };
  
  closeBtn.onclick = (e) => {
    e.stopPropagation();
    CloseApp(appName);
  };
  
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

// 바탕화면 관리 시스템
let desktopItems = [];

function initializeDesktop() {
  loadDesktopItems();
  createDesktopContextMenu();
  setupDesktopDropZone();
}

function loadDesktopItems() {
  try {
    const savedItems = GetCookie('desktopItems');
    if (savedItems) {
      desktopItems = JSON.parse(decodeURIComponent(savedItems));
      renderDesktopItems();
    }
  } catch (e) {
    console.error('데스크톱 아이템 로드 오류:', e);
  }
}

function saveDesktopItems() {
  try {
    const expire = new Date();
    expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000));
    SetCookie('desktopItems', encodeURIComponent(JSON.stringify(desktopItems)), expire);
  } catch (e) {
    console.error('데스크톱 아이템 저장 오류:', e);
  }
}

function renderDesktopItems() {
  // 기존 데스크톱 아이템 제거
  document.querySelectorAll('.desktop-item').forEach(item => item.remove());
  
  desktopItems.forEach(item => {
    createDesktopItem(item);
  });
}

function createDesktopItem(item) {
  const desktopItem = document.createElement('div');
  desktopItem.className = 'desktop-item';
  desktopItem.style.left = item.x + 'px';
  desktopItem.style.top = item.y + 'px';
  desktopItem.setAttribute('data-item-id', item.id);
  
  if (item.type === 'file') {
    desktopItem.innerHTML = `
      <div class="desktop-icon file-icon">📄</div>
      <div class="desktop-label">${item.name}</div>
    `;
    desktopItem.ondblclick = () => openDesktopFile(item);
  } else if (item.type === 'folder') {
    desktopItem.innerHTML = `
      <div class="desktop-icon folder-icon">📁</div>
      <div class="desktop-label">${item.name}</div>
    `;
    desktopItem.ondblclick = () => openDesktopFolder(item);
  }
  
  // 드래그 가능하게 만들기 (위치 변경용)
  let isDragging = false;
  let startX, startY, initialLeft, initialTop;
  
  desktopItem.onmousedown = (e) => {
    if (e.detail === 1) { // 단일 클릭
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = parseInt(desktopItem.style.left);
      initialTop = parseInt(desktopItem.style.top);
      
      document.onmousemove = (e) => {
        if (isDragging) {
          const newLeft = initialLeft + (e.clientX - startX);
          const newTop = initialTop + (e.clientY - startY);
          desktopItem.style.left = newLeft + 'px';
          desktopItem.style.top = newTop + 'px';
        }
      };
      
      document.onmouseup = () => {
        if (isDragging) {
          // 새 위치 저장
          const itemIndex = desktopItems.findIndex(i => i.id === item.id);
          if (itemIndex !== -1) {
            desktopItems[itemIndex].x = parseInt(desktopItem.style.left);
            desktopItems[itemIndex].y = parseInt(desktopItem.style.top);
            saveDesktopItems();
          }
        }
        isDragging = false;
        document.onmousemove = null;
        document.onmouseup = null;
      };
    }
  };
  
  // 앱 드래그용 (UnderBar로 드래그)
  desktopItem.draggable = true;
  desktopItem.ondragstart = (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
  };
  
  // 우클릭 메뉴
  desktopItem.oncontextmenu = (e) => {
    e.preventDefault();
    showDesktopItemContextMenu(e, item);
  };
  
  document.body.appendChild(desktopItem);
}

function createDesktopContextMenu() {
  document.body.oncontextmenu = (e) => {
    // 데스크톱 영역에서만 컨텍스트 메뉴 표시
    if (e.target === document.body || e.target.classList.contains('desktop-area')) {
      e.preventDefault();
      showDesktopContextMenu(e);
    }
  };
}

function showDesktopContextMenu(e) {
  const contextMenu = document.createElement('div');
  contextMenu.className = 'desktop-context-menu';
  contextMenu.style.left = e.clientX + 'px';
  contextMenu.style.top = e.clientY + 'px';
  
  contextMenu.innerHTML = `
    <div class="context-menu-item" onclick="createNewFolder(${e.clientX}, ${e.clientY})">📁 새 폴더</div>
    <div class="context-menu-item" onclick="createNewFile(${e.clientX}, ${e.clientY})">📄 새 파일</div>
    <div class="context-menu-separator"></div>
    <div class="context-menu-item" onclick="refreshDesktop()">🔄 새로고침</div>
  `;
  
  document.body.appendChild(contextMenu);
  
  // 클릭 시 메뉴 제거
  setTimeout(() => {
    document.addEventListener('click', function removeMenu() {
      contextMenu.remove();
      document.removeEventListener('click', removeMenu);
    });
  }, 100);
}

function createNewFolder(x, y) {
  const name = prompt('폴더 이름을 입력하세요:', '새 폴더');
  if (name) {
    const newFolder = {
      id: 'folder_' + Date.now(),
      type: 'folder',
      name: name,
      x: x,
      y: y,
      contents: []
    };
    
    desktopItems.push(newFolder);
    saveDesktopItems();
    createDesktopItem(newFolder);
    updateFileExplorerDesktop();
  }
}

function createNewFile(x, y) {
  const name = prompt('파일 이름을 입력하세요:', '새 파일.txt');
  if (name) {
    const newFile = {
      id: 'file_' + Date.now(),
      type: 'file',
      name: name,
      x: x,
      y: y,
      content: ''
    };
    
    desktopItems.push(newFile);
    saveDesktopItems();
    createDesktopItem(newFile);
    updateFileExplorerDesktop();
  }
}

function setupDesktopDropZone() {
  document.body.ondragover = (e) => {
    e.preventDefault();
  };
  
  document.body.ondrop = (e) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    
    try {
      const item = JSON.parse(data);
      
      // 파일만 바탕화면에 추가 가능
      if (item.type === 'file' || item.type === 'folder') {
        addFileToDesktop(item, e.clientX, e.clientY);
      } else if (item.type === 'app') {
        showNotification('시스템', '앱 아이콘은 UnderBar에만 추가할 수 있습니다.');
      }
    } catch (error) {
      console.error('드롭 처리 오류:', error);
    }
  };
}

function addFileToDesktop(file, x, y) {
  const desktopFile = {
    id: file.id || 'file_' + Date.now(),
    type: file.type,
    name: file.name,
    x: x,
    y: y,
    content: file.content || ''
  };
  
  desktopItems.push(desktopFile);
  saveDesktopItems();
  createDesktopItem(desktopFile);
  updateFileExplorerDesktop();
}

function addAppToDesktop(app, x, y) {
  // 앱 아이콘은 더 이상 바탕화면에 추가되지 않음
  showNotification('시스템', '앱 아이콘은 UnderBar에만 추가할 수 있습니다.');
}

function updateFileExplorerDesktop() {
  // FileExplorer의 Desktop 폴더 업데이트를 위한 이벤트 발송
  const event = new CustomEvent('desktopUpdate', { detail: desktopItems });
  window.dispatchEvent(event);
}

// 페이지 로드 시 데스크톱 초기화
document.addEventListener('DOMContentLoaded', initializeDesktop);

// 다중 앱 아이콘 지원을 위한 함수
function addNewAppIcon(slotNumber, appId) {
  const underBar = document.getElementById('UnderBar');
  const newIcon = document.createElement('div');
  newIcon.id = `AppIcon${slotNumber}`;
  newIcon.className = 'app-icon';
  newIcon.title = appId;
  newIcon.style.backgroundImage = `url('/NLos/file/AppIcon/${appId}.png')`;
  newIcon.onclick = function() { OpenApp(appId); };
  
  // 드래그 가능하게 만들기
  newIcon.draggable = true;
  newIcon.ondragstart = (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({
      type: 'app',
      id: appId,
      name: appId,
      fromUnderBar: true
    }));
  };
  
  // Settings 아이콘 앞에 삽입
  const settingsIcon = document.getElementById('SettingsIcon');
  underBar.insertBefore(newIcon, settingsIcon);
}

// UnderBar 드래그 앤 드롭 설정
function setupUnderBarDragDrop() {
  const underBar = document.getElementById('UnderBar');
  
  underBar.ondragover = (e) => {
    e.preventDefault();
    underBar.classList.add('drag-over');
  };
  
  underBar.ondragleave = (e) => {
    if (!underBar.contains(e.relatedTarget)) {
      underBar.classList.remove('drag-over');
    }
  };
  
  underBar.ondrop = (e) => {
    e.preventDefault();
    underBar.classList.remove('drag-over');
    
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      
      if (data.type === 'app' && !data.fromUnderBar) {
        addAppToUnderBar(data);
      }
    } catch (error) {
      console.error('UnderBar 드롭 처리 오류:', error);
    }
  };
  
  // 기존 아이콘들도 드래그 가능하게 만들기
  const existingIcons = underBar.querySelectorAll('.app-icon');
  existingIcons.forEach(icon => {
    if (icon.id !== 'SettingsIcon') { // Settings 아이콘은 제외
      icon.draggable = true;
      icon.ondragstart = (e) => {
        const appId = icon.title || icon.id.replace('AppIcon', '').replace('Icon', '');
        e.dataTransfer.setData('text/plain', JSON.stringify({
          type: 'app',
          id: appId,
          name: appId,
          fromUnderBar: true
        }));
      };
    }
  });
}

function addAppToUnderBar(app) {
  // 다음 사용 가능한 슬롯 찾기
  let slotNumber = getNextAvailableSlot();
  if (slotNumber === -1) {
    showNotification('UnderBar', '더 이상 앱을 추가할 수 없습니다. (최대 10개)');
    return;
  }
  
  // 쿠키에 저장
  const slotName = `UnderBarAppIcon${slotNumber}`;
  const expire = new Date();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000 * 200));
  SetCookie(slotName, app.id, expire);
  
  // 아이콘 추가
  addNewAppIcon(slotNumber, app.id);
  
  showNotification('UnderBar', `${app.name}이(가) UnderBar에 추가되었습니다.`);
}

function getNextAvailableSlot() {
  for (let i = 2; i <= 10; i++) {
    const slotApp = GetCookie(`UnderBarAppIcon${i}`);
    if (!slotApp || slotApp === '') {
      return i;
    }
  }
  return -1;
}

// 페이지 로드 시 UnderBar 드래그 앤 드롭 설정
document.addEventListener('DOMContentLoaded', setupUnderBarDragDrop);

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

function showNotificationCenter() {
  clearTimeout(notificationCenterTimeout);
  const notificationCenter = document.getElementById('notificationCenter');
  if (notificationCenter) {
    notificationCenter.classList.add('show');
  } else {
    createNotificationCenter();
  }
}

function hideNotificationCenterDelayed() {
  notificationCenterTimeout = setTimeout(() => {
    const notificationCenter = document.getElementById('notificationCenter');
    if (notificationCenter) {
      notificationCenter.classList.remove('show');
    }
  }, 500);
}

let controlCenterTimeout;
let notificationCenterTimeout;

// 제어센터 표시/숨김
function showControlCenter() {
  clearTimeout(controlCenterTimeout);
  const controlCenter = document.getElementById('controlCenter');
  if (controlCenter) {
    controlCenter.classList.add('show');
  } else {
    createControlCenter();
  }
}

function hideControlCenterDelayed() {
  controlCenterTimeout = setTimeout(() => {
    const controlCenter = document.getElementById('controlCenter');
    if (controlCenter) {
      controlCenter.classList.remove('show');
    }
  }, 500);
}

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
    <h3>제어센터</h3>
    <div class="control-grid">
      <div class="control-card active" id="wifiCard" onclick="toggleWifi()">
        <span class="control-icon">🌐</span>
        <span class="control-label">WiFi</span>
      </div>
      <div class="control-card" id="bluetoothCard" onclick="toggleBluetooth()">
        <span class="control-icon">📶</span>
        <span class="control-label">Bluetooth</span>
      </div>
      <div class="control-card" id="fullscreenCard" onclick="toggleFullscreen()">
        <span class="control-icon">🔆</span>
        <span class="control-label">전체화면</span>
      </div>
      <div class="control-card" id="darkmodeCard" onclick="toggleDarkMode()">
        <span class="control-icon">🌙</span>
        <span class="control-label">다크모드</span>
      </div>
    </div>
    <div class="control-item">
      <span>🔊 볼륨</span>
      <input type="range" min="0" max="100" value="50" id="volumeSlider" onchange="changeVolume(this.value)" class="control-slider">
    </div>
  `;
  
  // 마우스 호버 이벤트 추가
  controlCenter.onmouseenter = () => clearTimeout(controlCenterTimeout);
  controlCenter.onmouseleave = hideControlCenterDelayed;
  
  document.body.appendChild(controlCenter);
  setTimeout(() => {
    controlCenter.classList.add('show');
  }, 100);
}

function toggleWifi() {
  const card = document.getElementById('wifiCard');
  const isActive = card.classList.contains('active');
  
  if (isActive) {
    card.classList.remove('active');
    showNotification('WiFi', 'WiFi가 비활성화되었습니다.');
  } else {
    card.classList.add('active');
    showNotification('WiFi', 'WiFi가 활성화되었습니다.');
  }
}

function toggleBluetooth() {
  const card = document.getElementById('bluetoothCard');
  const isActive = card.classList.contains('active');
  
  if (isActive) {
    card.classList.remove('active');
    showNotification('Bluetooth', 'Bluetooth가 비활성화되었습니다.');
  } else {
    card.classList.add('active');
    showNotification('Bluetooth', 'Bluetooth가 활성화되었습니다.');
  }
}

function toggleFullscreen() {
  const card = document.getElementById('fullscreenCard');
  
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().then(() => {
      card.classList.add('active');
      showNotification('전체화면', '전체화면 모드가 활성화되었습니다.');
    }).catch(() => {
      showNotification('전체화면', '전체화면 모드를 지원하지 않습니다.');
    });
  } else {
    document.exitFullscreen().then(() => {
      card.classList.remove('active');
      showNotification('전체화면', '전체화면 모드가 비활성화되었습니다.');
    });
  }
}

function toggleDarkMode() {
  const card = document.getElementById('darkmodeCard');
  const isActive = card.classList.contains('active');
  
  if (isActive) {
    card.classList.remove('active');
    document.body.style.filter = 'none';
    showNotification('다크모드', '다크모드가 비활성화되었습니다.');
  } else {
    card.classList.add('active');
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