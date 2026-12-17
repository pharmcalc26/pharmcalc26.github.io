/* Pi Network sign-in for PharmCalc.
   Static frontend, so the access token is exchanged with App Studio from the browser.
   The identity App Studio returns is the only one this app trusts: the uid and username
   that Pi.authenticate() hands back come from the browser and are deliberately ignored. */
(function(){
"use strict";
var EXCHANGE="https://backend.appstudio-u7cm9zhmha0ruwv8.piappengine.com/pi/auth/v1/login";
var session=null;              // {sessionToken, user:{uid, username}} - memory only, never stored
var busy=false;
var bar,msg,btn;

function build(){
  var app=document.getElementById("app"),main=document.getElementById("main");
  if(!app||!main||bar)return;
  bar=document.createElement("div");
  bar.className="card";
  bar.style.cssText="max-width:720px;margin:20px auto 0;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap";
  msg=document.createElement("span");
  msg.textContent="Sign in with Pi to use your Pi Network account.";
  btn=document.createElement("button");
  btn.className="b";
  btn.type="button";
  btn.textContent="Sign in with Pi";
  btn.onclick=signIn;
  bar.appendChild(msg);
  bar.appendChild(btn);
  app.insertBefore(bar,main);
}

function say(text,showButton){
  if(!bar)return;
  msg.textContent=text;                       // textContent: never build markup from a response
  btn.style.display=showButton?"":"none";
  btn.disabled=busy;
  btn.textContent=busy?"Signing in...":"Sign in with Pi";
}

function onIncompletePaymentFound(payment){
  // Required argument of Pi.authenticate. PharmCalc takes no payments, so there is
  // nothing to complete; it is recorded for the console and left alone.
  try{console.log("Pi: incomplete payment found",payment&&payment.identifier)}catch(e){}
}

function signIn(){
  if(busy)return;
  if(!window.Pi){say("The Pi SDK did not load, so signing in is not possible here. Open PharmCalc in the Pi Browser.",true);return}
  busy=true;say("Signing in...",true);
  Promise.resolve()
    .then(function(){return window.Pi.init({version:"2.0"})})   // must finish before authenticate
    .then(function(){return window.Pi.authenticate(["username"],onIncompletePaymentFound)})
    .then(function(auth){
      if(!auth||!auth.accessToken)throw new Error("Pi did not return an access token.");
      return fetch(EXCHANGE,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({accessToken:auth.accessToken})});   // the access token only
    })
    .then(function(r){
      if(!r.ok)throw new Error("App Studio rejected the sign-in (HTTP "+r.status+").");
      return r.json();
    })
    .then(function(d){
      if(!d||!d.sessionToken||!d.user||!d.user.uid)throw new Error("App Studio returned no session.");
      session={sessionToken:d.sessionToken,user:{uid:d.user.uid,username:d.user.username}};
      busy=false;
      say("Signed in as "+(session.user.username||session.user.uid)+".",false);
    })
    .catch(function(e){
      busy=false;
      say((e&&e.message?e.message:"Sign-in failed.")+" You can carry on without signing in.",true);
    });
}

/* What the rest of the app may read: the App Studio identity, never the browser's. */
window.PharmCalcPi={
  user:function(){return session?{uid:session.user.uid,username:session.user.username}:null},
  sessionToken:function(){return session?session.sessionToken:null}
};

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
else build();
})();
