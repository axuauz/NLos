
/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
OS Main Script File
NEVER DELETE OR MOVE THIS FILE.
*/
StopClock=0;

// 배경화면 설정 적용
const lockWallpaper = GetCookie('lockWallpaper');
let RandomNumber;

if (lockWallpaper === 'random' || !lockWallpaper) {
  RandomNumber = Math.floor(Math.random() * 10);
} else {
  RandomNumber = lockWallpaper;
}

document.body.style="background-image: url('/NLos/file/OSbackground/"+RandomNumber+".jpg');background-size: cover;"

//////////////
time=new Date();
hour = time.getHours();
minutes = time.getMinutes();
seconds = time.getSeconds();
Month = time.getMonth();
dayOfMonth = time.getDate()
var week = new Array('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday');

function ClockUpdate(){         
time=new Date();
hour = time.getHours();
minutes = time.getMinutes();
document.getElementById("clock").innerHTML=hour+":"+minutes;
setTimeout("if(StopClock==0){ClockUpdate()}",500)
}

function DateUpdate(){
time=new Date()
Month = time.getMonth();
dayOfMonth = time.getDate()
document.getElementById("date").innerHTML=week[time.getDay()]+", "+(Month+1)+"/"+dayOfMonth
setTimeout("if(StopClock==0){DateUpdate()}",500)
}

ClockUpdate();
DateUpdate();

// 사용자 설정 로드
function loadUserSettings() {
  const userName = GetCookie('userName') || 'ADMIN';
  const userIcon = GetCookie('userIcon') || '/NLos/file/admin.png';
  
  document.getElementById('account-name').textContent = userName;
  document.getElementById('userIcon').src = userIcon;
  document.getElementById('welcome-text').textContent = userName + '님 환영합니다.';
}

loadUserSettings();

function showLoginForm() {
  document.getElementById("account").style.display = 'flex';
  document.getElementById("account-name").style.display = 'block';
  document.getElementById("login-form").style.display = 'block';
  document.getElementById("login-instruction").style.display = 'none';
  document.getElementById("passwordInput").focus();
}

async function attemptLogin() {
  const enteredPassword = document.getElementById('passwordInput').value;
  const savedPasswordHash = GetCookie('userPassword');
  const autoLogin = GetCookie('autoLogin');
  
  // 비밀번호가 설정되지 않은 경우 자동 로그인
  if (!savedPasswordHash) {
    proceedToLogin();
    return;
  }
  
  // 자동 로그인이 활성화된 경우
  if (autoLogin === 'true') {
    proceedToLogin();
    return;
  }
  
  // 입력된 비밀번호 검증
  if (!enteredPassword) {
    showError('비밀번호를 입력해주세요.');
    return;
  }
  
  try {
    const enteredPasswordHash = await sha512(enteredPassword);
    
    if (enteredPasswordHash === savedPasswordHash) {
      proceedToLogin();
    } else {
      showError('비밀번호가 일치하지 않습니다.');
      document.getElementById('passwordInput').value = '';
      document.getElementById('passwordInput').classList.add('shake');
      setTimeout(() => {
        document.getElementById('passwordInput').classList.remove('shake');
      }, 500);
    }
  } catch (error) {
    showError('로그인 중 오류가 발생했습니다.');
  }
}

function showError(message) {
  const errorElement = document.getElementById('error-message');
  errorElement.textContent = message;
  errorElement.style.display = 'block';
  setTimeout(() => {
    errorElement.style.display = 'none';
  }, 3000);
}

function proceedToLogin() {
  document.getElementById("login-form").style.display = 'none';
  document.getElementById("error-message").style.display = 'none';
  document.getElementById("welcome").style.display = 'block';
  document.getElementById("account-name").style.fontSize = '100px';
  StopClock = 1;
  setTimeout('window.location.href="/NLos/OSmain";', 1500);
}

function login() {
  const savedPassword = GetCookie('userPassword');
  const autoLogin = GetCookie('autoLogin');
  const isFirstLogin = GetCookie('firstLogin');
  
  // 첫 로그인인 경우 비밀번호 설정 안내
  if (!isFirstLogin) {
    showFirstLoginNotification();
    return;
  }
  
  if (!savedPassword || autoLogin === 'true') {
    proceedToLogin();
  } else {
    showLoginForm();
  }
}

function showFirstLoginNotification() {
  const notificationEl = document.createElement('div');
  notificationEl.className = 'first-login-notification';
  notificationEl.innerHTML = `
    <div class="notification-content">
      <h3>🎉 NLos에 오신 것을 환영합니다!</h3>
      <p>보안을 위해 로그인 비밀번호를 설정하시기 바랍니다.</p>
      <p>설정 > 보안 설정에서 비밀번호를 설정할 수 있습니다.</p>
      <button onclick="skipFirstLogin()" class="btn">나중에 설정</button>
      <button onclick="continueFirstLogin()" class="btn primary">계속</button>
    </div>
  `;
  
  document.body.appendChild(notificationEl);
}

function skipFirstLogin() {
  const expire = new Date();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000));
  SetCookie('firstLogin', 'true', expire);
  
  document.querySelector('.first-login-notification').remove();
  proceedToLogin();
}

function continueFirstLogin() {
  const expire = new Date();
  expire.setTime(expire.getTime() + (365 * 24 * 3600 * 1000));
  SetCookie('firstLogin', 'true', expire);
  
  document.querySelector('.first-login-notification').remove();
  proceedToLogin();
}

// 엔터 키 이벤트
window.addEventListener("keyup", (e) => {
  if(e.key === "Enter") {
    if(document.getElementById("login-form").style.display === 'block') {
      attemptLogin();
    } else {
      login();
    }
  }
});

// 화면 클릭 이벤트
document.body.addEventListener('click', function() {
  if(document.getElementById("login-form").style.display !== 'block' && 
     document.getElementById("welcome").style.display !== 'block') {
    login();
  }
});
