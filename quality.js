(function(){
if(window.__aftQ)return;window.__aftQ=1;
var ORDER=['highres','hd2880','hd2160','hd1440','hd1080','hd720','large','medium','small','tiny'];
function best(l){for(var i=0;i<ORDER.length;i++){if(l.indexOf(ORDER[i])>=0)return ORDER[i];}return l[0];}
function tick(){try{
 if(document.querySelector('.ad-showing,.ad-interrupting'))return;
 var p=document.getElementById('movie_player');
 if(!p||!p.getAvailableQualityLevels)return;
 var l=p.getAvailableQualityLevels();if(!l||!l.length)return;
 var b=best(l);
 var cur=p.getPlaybackQuality?p.getPlaybackQuality():'';
 if(cur!==b){try{p.setPlaybackQualityRange(b,b);}catch(e){}try{p.setPlaybackQuality(b);}catch(e){}}
 try{var n=parseInt((b.match(/\d+/)||['1080'])[0],10);localStorage.setItem('yt-player-quality',JSON.stringify({data:JSON.stringify({quality:n,previousQuality:480}),expiration:Date.now()+31536000000,creation:Date.now()}));}catch(e){}
}catch(e){}}
setInterval(tick,1000);tick();
})();
