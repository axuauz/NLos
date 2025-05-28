/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
OS Main Script File
NEVER DELETE OR MOVE THIS FILE.
*/
StopClock=0;
RandomNumber=Math.floor(Math.random() * 10);
document.body.style="background-image: url('/NLos/file/OSbackground/"+RandomNumber+".jpg');background-size: cover;"
//////////////
time=new Date()
hour = time.getHours();
minutes = time.getMinutes();
seconds = time.getSeconds();
Month = time.getMonth();
Date = time.getDate()
var week = new Array('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday');
function ClockUpdate(){         
document.getElementById("clock").innerHTML=hour+":"+minutes;
setTimeout("if(StopClock==0){ClockUpdate()}",500)
}
function DateUpdate(){
document.getElementById("date").innerHTML=week[time.getDay()]+", "+(Month+1)+"/"+Date
setTimeout("if(StopClock==0){DateUpdate()}",500)
}
ClockUpdate();
DateUpdate();
function login(){
  const savedPassword = GetCookie('userPassword');
  const autoLogin = GetCookie('autoLogin');
  
  if (savedPassword && autoLogin !== 'true') {
    const enteredPassword = prompt('비밀번호를 입력하세요:');
    if (enteredPassword !== savedPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
  }
  
  document.body.style="background-image: url('/NLos/file/OSbackground/"+RandomNumber+".jpg');background-size: cover;background-color: transparent;"
 document.getElementById("account").style='display: flex;justify-content: center;align-items: center;'
document.getElementsByClassName("footer")[0].innerHTML=null;
document.getElementById("account-name").style="font-zie:100px;"
document.getElementById("clock").innerHTML="";
document.getElementById("welcome").style="";
document.getElementById("date").innerHTML="";
StopClock=1;
setTimeout('window.location.href="/NLos/OSmain";',500)
}
window.addEventListener("keyup", (e) => {
  if(e.key=="Enter"){
    login();
  }
});