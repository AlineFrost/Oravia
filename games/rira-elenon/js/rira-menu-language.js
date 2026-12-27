(function () {
  'use strict';
  var lang = 'en';
  // CSS selectors map [English, Oravia] and never touch user-entered values.
  var labels = [
    ['#rira-create-title','New character','Yani sios ilhei'],
    ['#create-new .link','New character','Yani sios ilhei'],
    ['#createcharacter .play .link','Create','Anye'],
    ['#loadcharacter .play .link','Log in','Bortal'],
    ['#rira-confirm-text','There are no terms of use right now. Just continue.','Noli, i damium a anjas dohtar. O i anlaro.'],
    ['#continue .link','Continue','Anlaro'],
    ['#cancel .link','Cancel','Anepou'],
    ['#toggle-legal','Privacy','Bevas'],
    ['#toggle-credits','Credits','Anye dia'],
    ['#about h1 .title','What is Rira Elenon?','Ce a Rira Elenon?'],
    ['#about #game-desc','Rira Elenon is an online multiplayer adventure game. Explore, fight monsters, and meet other players.','A Rira Elenon a sio. En noi heodom, run i do i copei-anvu su neliu sio dia.'],
    ['#about .left p','The game uses HTML5 and WebSockets to let players explore together online.',"A noi sio i anja e 'HTML5 su 'WebSockets. Run i do i sio su neliu sio dia en rira."],
    ['#about .right p','Use a recent version of Firefox, Chrome, or Safari.',"O i anja e yani 'Firefox, 'Chrome dou 'Safari."],
    ['#about .left .link a','Learn more','O i roesau'],
    ['#about .right .link a','Get the source code','O i vardei e seldal'],
    ['#close-about span','— Click outside to close. —','- O i asano en nepui dom sora i anu. -'],
    ['#close-credits span','— Click outside to close. —','- O i asano en nepui dom sora i anu. -'],
    ['#close-legal span','— Click outside to close. —','- O i asano en nepui dom sora i anu. -'],
    ['#rira-legal-title','Privacy','Bevas'],
    ['#rira-credit-intro',' created this game for Mozilla.'," i anyear e noi sio u 'Mozilla."],
    ['#rira-credit-art','Artwork by','Ciutel de'],
    ['#rira-credit-code','Code by','Seldal de'],
    ['#rira-credit-music','Music by','Omlia de'],
    ['#legal-link a','Legal notices','Raihucus couhai']
  ];
  var originalLabels = Object.create(null);
  var inputs = [
    ['#nameinput','Character name','Couya de sios ilhei'],
    ['#loginnameinput','Character name','Couya de sios ilhei'],
    ['#pwinput','Password','Bortals seldal'],
    ['#loginpwinput','Password','Bortals seldal'],
    ['#pwinput2','Repeat password','Lili-roudi e bortals seldal'],
    ['#emailinput','Email (optional)','Rira couyen']
  ];
  var errors = {
    'A couya de sios ilhei dou bortals seldal a daelum.':'Character name or password is incorrect.',
    'A couya de sios ilhei a norven anja hue.':'That character name is already taken.',
    'I dami a ho yespai cousiu en noi couya.':'The name contains invalid characters.',
    'Norven a noi sios dia en sio.':'This character is already logged in.',
    'O i roudi e couya de sios ilhei.':'Enter a character name.',
    'O i roudi e bortals seldal.':'Enter a password.',
    'O i lili-roudi e bortals seldal.':'Enter your password again.',
    'A tor bortals seldal a gaomemum. O i lili-roudi.':"Passwords don't match. Re-enter them.",
    'A noi rira couyen a ho dael. O i roudi e dael rira couyen dou e sunya.':'Invalid email. Enter a valid one or leave it empty.'
  };
  function translateErrors() {
    document.querySelectorAll('.validation-error').forEach(function(el) {
      var orig=el.getAttribute('data-rira-orig') || el.textContent.trim();
      if(!el.hasAttribute('data-rira-orig')) el.setAttribute('data-rira-orig',orig);
      var target=lang==='en'?(errors[orig] || (orig.indexOf('A sio i ansaum. Dade:')===0?'Game failed to start. '+orig.split('Dade:').slice(1).join('Dade:'):orig)):orig;
      if(el.textContent!==target) el.textContent=target;
    });
  }
  function setLang(v) {
    lang = v==='or'?'or':'en';
    labels.forEach(function(a,i) {var el=document.querySelector(a[0]);if(el){
      var txt=lang==='en'?a[1]:(originalLabels[i] || a[2]);
      if(el.textContent.trim()!==txt.trim())el.textContent=txt;
    }});
    inputs.forEach(function(a){var el=document.querySelector(a[0]);if(el){
      var txt=a[lang==='en'?1:2];el.placeholder=txt;el.setAttribute('aria-label',txt);
    }});
    document.querySelectorAll('#rira-menu-language button').forEach(function(b){
      b.setAttribute('aria-pressed',String(b.getAttribute('data-rira-lang')===lang));
    });
    document.querySelectorAll('.rira-guide').forEach(function(el){el.hidden=el.getAttribute('data-guide-language')!==lang;});
    translateErrors();
    try{localStorage.setItem('riraMenuLanguage',lang);}catch(e){}
  }
  function init() {
    labels.forEach(function(a,i){var el=document.querySelector(a[0]);if(el)originalLabels[i]=el.textContent.trim();});
    var buttons=document.querySelectorAll('#rira-menu-language button');
    buttons.forEach(function(b){b.addEventListener('click',function(ev){ev.stopPropagation();setLang(b.getAttribute('data-rira-lang'));});});
    var original='en';try{original=localStorage.getItem('riraMenuLanguage')||'en';}catch(e){}
    setLang(original);
    var nodes=document.querySelectorAll('#createcharacter .validation-summary,#loadcharacter .validation-summary');
    nodes.forEach(function(el){new MutationObserver(translateErrors).observe(el,{childList:true,subtree:true});});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
