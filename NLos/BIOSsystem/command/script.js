/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
System BIOS Command file - Script file
NEVER DELETE OR MOVE THIS FILE.
*/
//Command Basic Function Set
function echo(content){ document.getElementById("command_result").innerHTML=content;inputFunctionStop=1;
}
function echo_warn(content){ document.getElementById("command_result").innerHTML=content;inputFunctionStop=1;
  document.getElementById("command_result").style="color:red"
}
function reboot(){
  window.open("/");
  window.close();
}
////////////////////////////
inputFunctionStop=0
command_print=""
command=decodeURI(window.location.search.replace("?code=",""))
for(i=1;i<3000;i++){
    command=command.replace("+", " ");
    command=command.replace("%3A", ":");
    command=command.replace("%23", "#");
    command=command.replace("%40", "@");
    command=command.replace("%24", "$");
    command=command.replace("%26", "&");
    command=command.replace("%2F", "/");
    command=command.replace("%2B", "+");
    command=command.replace("%2C", ",");
    command=command.replace("%3F", "?");
    command=command.replace("%3D", "=");
    command=command.replace("%3B", ";");
}
//미리 입력된 Command값을 실행.
command_print=eval(command)
function input(number){
if(number==0){
document.getElementById("information").innerHTML="<h2>"+NLosOSname+" BIOSsystem Command</h2>"+"\nCopyright © 2024 Naoul all rights reserved."
document.getElementById("input").innerHTML=window.location.host+"/NLos/BIOSsystem/command>"
document.getElementById("command_result").innerHTML=command+">>"+command_print
if(inputFunctionStop==0){setTimeout("input(1)",700)}
}else if(number==1){
document.getElementById("input").innerHTML=window.location.host+"/NLos/BIOSsystem/command>|"
if(inputFunctionStop==0){setTimeout("input(0)",700)}
}
}
input(0)