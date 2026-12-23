'use strict';
const byId=id=>document.getElementById(id);
const root=byId('sanctuary'), audio=byId('hymn'), play=byId('play'), playIcon=byId('playIcon'), track=byId('track'), scrub=byId('scrub'), volume=byId('volume'), mute=byId('mute');
const tracks=['assets/amazing-grace.wav','assets/jesus-loves-me.wav'];
let playing=false, noticeTimer, timerId, deadline=null, began=0, durationChoice=10, ended=false;
let loadedTrack=-1;
const trackUrls=new Map();
try{audio.volume=.55}catch(e){}
function getTrackUrl(i){
  if(trackUrls.has(i))return trackUrls.get(i);
  const source=tracks[i];
  let url=source;
  // Standalone HTML uses an embedded WAV. A local Blob is more reliable for iOS media playback.
  if(source.indexOf('data:audio/')===0&&typeof Blob==='function'&&typeof URL!=='undefined'&&typeof URL.createObjectURL==='function'){
    try{
      const raw=atob(source.slice(source.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
      for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j);
      url=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
    }catch(e){url=source}
  }
  trackUrls.set(i,url);
  return url;
}
function prepareTrack(i){
  if(i===loadedTrack)return;
  audio.src=getTrackUrl(i);
  loadedTrack=i;
}
function notify(msg){const n=byId('notice');n.textContent=msg;n.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,4200)}
function refreshAudio(){playing=!audio.paused;playIcon.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'Pause hymn':'Play hymn')}
function startAudio(){
  // Keep play() in the actual user tap, not in a delayed async callback.
  try{
    prepareTrack(Number(track.value)||0);
    const result=audio.play();
    if(result&&typeof result.then==='function')result.then(refreshAudio).catch(e=>{
      if(e&&e.name==='AbortError')return;
      notify('Unable to play the hymn. Tap Play again, or open this page in Safari.');
      refreshAudio();
    });
  }catch(e){notify('Unable to play the hymn. Tap Play again.')}
  refreshAudio();
}
function toggleAudio(){if(audio.paused)startAudio();else audio.pause()}
play.addEventListener('click',toggleAudio);
audio.addEventListener('play',refreshAudio);audio.addEventListener('pause',refreshAudio);
const fmt=x=>Number.isFinite(x)?Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0'):'–:––';
function progress(){byId('elapsed').textContent=fmt(audio.currentTime);byId('duration').textContent=fmt(audio.duration);scrub.value=Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration*1000:0}
audio.addEventListener('timeupdate',progress);audio.addEventListener('loadedmetadata',progress);
scrub.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(scrub.value)/1000*audio.duration;progress()});
function selectTrack(i,resume){
  audio.pause();
  track.value=String(i);
  loadedTrack=-1;
  audio.removeAttribute('src');
  audio.load();
  byId('elapsed').textContent='0:00';byId('duration').textContent='–:––';scrub.value=0;
  if(resume)startAudio();
}
track.addEventListener('change',()=>selectTrack(Number(track.value),!audio.paused));
audio.addEventListener('error',()=>{if(loadedTrack>=0)notify('The hymn could not load. Tap Play to retry.');loadedTrack=-1;refreshAudio()});
audio.addEventListener('ended',()=>selectTrack((Number(track.value)+1)%tracks.length,true));
volume.addEventListener('input',()=>{try{audio.volume=Number(volume.value)/100}catch(e){}audio.muted=false;refreshMute()});
function refreshMute(){mute.textContent=audio.muted||audio.volume===0?'×':'♫';mute.setAttribute('aria-label',audio.muted?'Unmute':'Mute');mute.setAttribute('aria-pressed',String(audio.muted))}
mute.addEventListener('click',()=>{audio.muted=!audio.muted;refreshMute()});
function seat(withMusic){root.classList.add('seated');byId('welcome').hidden=true;byId('inSeat').hidden=false;if(withMusic)startAudio()}
byId('enterMusic').addEventListener('click',()=>seat(true));
byId('enterSilent').addEventListener('click',()=>{audio.pause();seat(false)});
byId('leaveSeat').addEventListener('click',()=>{root.classList.remove('seated');byId('welcome').hidden=false;byId('inSeat').hidden=true;byId('enterMusic').focus()});
byId('light').addEventListener('click',()=>{const dim=root.classList.toggle('dim');byId('light').textContent=dim?'☾':'☼';byId('light').setAttribute('aria-label',dim?'Brighten the lights':'Dim the lights');byId('light').title=dim?'Brighten the lights':'Dim the lights';byId('light').setAttribute('aria-pressed',String(dim))});
if(!document.documentElement.requestFullscreen)byId('fullscreen').hidden=true;
byId('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else notify('Fullscreen is not supported in this browser.')}catch{notify('Fullscreen is unavailable.')}})
document.addEventListener('fullscreenchange',()=>{byId('fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen')})
function focusMode(on){root.classList.toggle('focus',on);byId('exitFocus').hidden=!on;if(on)byId('exitFocus').focus();else byId('focusButton').focus()}
byId('focusButton').addEventListener('click',()=>focusMode(true));byId('exitFocus').addEventListener('click',()=>focusMode(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('focus'))focusMode(false)});
const prayerDialog=byId('prayerDialog'), meditateDialog=byId('meditateDialog');
let fallbackDialog=null,dialogReturn=null;
function openPanel(panel,trigger){
  if(typeof panel.showModal==='function'){
    try{panel.showModal();return}catch(e){}
  }
  dialogReturn=trigger;
  fallbackDialog=panel;
  panel.classList.add('panel-fallback');
  panel.setAttribute('open','');
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-modal','true');
  document.body.classList.add('panel-fallback-open');
  panel.querySelector('.close').focus();
}
function closePanel(panel){
  if(panel===fallbackDialog){
    panel.removeAttribute('open');
    document.body.classList.remove('panel-fallback-open');
    fallbackDialog=null;
    if(dialogReturn)dialogReturn.focus();
    dialogReturn=null;
  }else if(typeof panel.close==='function'){panel.close()}
}
[prayerDialog,meditateDialog].forEach(panel=>{
  panel.querySelector('form').addEventListener('submit',e=>{e.preventDefault();closePanel(panel)});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fallbackDialog)closePanel(fallbackDialog)});
byId('prayerButton').addEventListener('click',()=>openPanel(prayerDialog,byId('prayerButton')));
byId('meditateButton').addEventListener('click',()=>openPanel(meditateDialog,byId('meditateButton')));
byId('clearPrayer').addEventListener('click',()=>{byId('prayerText').value='';byId('prayerText').focus()});
byId('prayQuiet').addEventListener('click',()=>{closePanel(prayerDialog);seat(false);focusMode(true)});
document.querySelectorAll('[data-time]').forEach(btn=>btn.addEventListener('click',()=>{durationChoice=Number(btn.dataset.time);document.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))}));
function formatTimer(seconds){const min=Math.floor(seconds/60),sec=seconds%60;return String(min).padStart(2,'0')+':'+String(sec).padStart(2,'0')}
function finishTimer(){clearInterval(timerId);timerId=null;deadline=null;ended=true;byId('timerStatus').textContent='Reflection complete';byId('clock').textContent='';byId('stopTimer').textContent='Close';if(!root.classList.contains('focus'))notify('Your reflection time is complete. You’re welcome to stay a little longer.')}
function tick(){const remain=deadline===null?Math.max(0,Math.floor((Date.now()-began)/1000)):Math.max(0,Math.ceil((deadline-Date.now())/1000));byId('clock').textContent=formatTimer(remain);if(deadline!==null&&remain<=0)finishTimer()}
byId('startTimer').addEventListener('click',()=>{clearInterval(timerId);ended=false;began=Date.now();deadline=durationChoice?began+durationChoice*60000:null;byId('timerStatus').textContent=durationChoice?'Reflecting':'Open reflection';byId('stopTimer').textContent='Finish';closePanel(meditateDialog);seat(false);byId('timerBanner').hidden=false;tick();timerId=setInterval(tick,250)});
byId('stopTimer').addEventListener('click',()=>{if(timerId)clearInterval(timerId);timerId=null;deadline=null;byId('timerBanner').hidden=true;if(!ended)notify('Your reflection is complete. Stay in peace.')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&timerId)tick()});
function syncViewport(){
  if(window.visualViewport){
    document.documentElement.style.setProperty('--visible-h',window.visualViewport.height+'px');
    document.documentElement.style.setProperty('--visible-top',window.visualViewport.offsetTop+'px');
  }
}
if(window.visualViewport){window.visualViewport.addEventListener('resize',syncViewport);window.visualViewport.addEventListener('scroll',syncViewport)}
syncViewport();
refreshAudio();refreshMute();
byId('previewWarning').hidden=true;
