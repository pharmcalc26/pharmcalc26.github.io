/* Pi Network sign-in for PharmCalc (Pi Mainnet).
   PharmCalc is a static site with no backend and stores nothing about the user, so the
   sign-in only shows who is signed in. The username is confirmed with Pi's own /v2/me
   endpoint using the access token from Pi.authenticate(); if that check cannot be made
   from the browser, the app says so and treats the name as unverified. Nothing in the
   calculators depends on who is signed in. */
(function(){
"use strict";
var SANDBOX=false;             // false for Pi Mainnet; true only while testing in the Pi sandbox
var ME="https://api.minepi.com/v2/me";
var session=null;              // {user:{uid, username}, verified} - memory only, never stored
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

function verify(token){
  return fetch(ME,{headers:{"Authorization":"Bearer "+token}})
    .then(function(r){if(!r.ok)throw new Error("Pi rejected the sign-in (HTTP "+r.status+").");return r.json()})
    .then(function(d){if(!d||!d.uid)throw new Error("Pi returned no user.");return{uid:d.uid,username:d.username}});
}

function signIn(){
  if(busy)return;
  if(!window.Pi){say("The Pi SDK did not load, so signing in is not possible here. Open PharmCalc in the Pi Browser.",true);return}
  busy=true;say("Signing in...",true);
  var auth;
  Promise.resolve()
    .then(function(){return window.Pi.init({version:"2.0",sandbox:SANDBOX})})   // must finish before authenticate
    .then(function(){return window.Pi.authenticate(["username"],onIncompletePaymentFound)})
    .then(function(a){
      auth=a;
      if(!auth||!auth.accessToken)throw new Error("Pi did not return an access token.");
      return verify(auth.accessToken).then(function(u){return{user:u,verified:true}},function(e){
        // A rejected token is a failed sign-in. A network or CORS failure is not: fall back
        // to the name the Pi Browser gave, marked as unverified.
        if(/HTTP 4/.test(e&&e.message))throw e;
        if(!auth.user||!auth.user.uid)throw new Error("Pi returned no user.");
        return{user:{uid:auth.user.uid,username:auth.user.username},verified:false};
      });
    })
    .then(function(s){
      session=s;busy=false;
      say("Signed in as "+(s.user.username||s.user.uid)+(s.verified?".":" (not verified with Pi)."),false);
    })
    .catch(function(e){
      busy=false;
      say((e&&e.message?e.message:"Sign-in failed.")+" You can carry on without signing in.",true);
    });
}

/* What the rest of the app may read. */
window.PharmCalcPi={
  user:function(){return session?{uid:session.user.uid,username:session.user.username}:null},
  verified:function(){return !!(session&&session.verified)}
};

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
else build();
})();
