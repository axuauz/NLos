/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
System Javascript Function file
Corrupting this file may cause problems with operating the OS.
*/
function StartBoot(){
  //document.documentElement.requestFullscreen();
document.body.innerHTML=null;
  NLos_IframeAll('/NLos/Boot/');
  document.title=NLosOSname
}
function NLos_IframeAll(link){
  document.write("<iframe src='"+link+"' width='100%' height='100%' frameborder=0 framespacing=0 marginheight=0 marginwidth=0 vspace=0 id='iframe'></iframe>");
document.body.style="margin:0px;"
}
function GetCookie (name) {
	var pairs = document.cookie.split(";");
	for(var i=0; i<pairs.length; i++) {
		var pair = pairs[i].trim();
		var unit = pair.split("=");
		if(unit[0] == name)
			return unescape(unit[1]);
	}
	return null;
}
function SetCookie (name, value, expireDate) {
	var cookieStr = name + "=" + escape(value) +
        ((expireDate == null)?"":("; expires=" + expireDate.toGMTString()));
        document.cookie = cookieStr;
}