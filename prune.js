(function(){
if(window.__aftP)return;window.__aftP=1;
var K=['adPlacements','playerAds','adSlots','adBreakHeartbeatParams','adParams'];
function prune(o){try{if(o&&typeof o==='object'){for(var i=0;i<K.length;i++){if(K[i] in o)delete o[K[i]];}if(o.playerResponse)prune(o.playerResponse);if(Array.isArray(o)){for(var j=0;j<o.length;j++){if(o[j]&&o[j].playerResponse)prune(o[j].playerResponse);}}}}catch(e){}return o;}
try{var jp=JSON.parse;JSON.parse=function(){return prune(jp.apply(this,arguments));};}catch(e){}
try{var rj=Response.prototype.json;Response.prototype.json=function(){return rj.apply(this,arguments).then(prune);};}catch(e){}
try{var cur=window.ytInitialPlayerResponse;Object.defineProperty(window,'ytInitialPlayerResponse',{configurable:true,set:function(v){window.__yipr=prune(v);},get:function(){return window.__yipr;}});if(cur)window.ytInitialPlayerResponse=cur;}catch(e){}
})();
