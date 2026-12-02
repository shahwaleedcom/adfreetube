(function(){
if(window.__aftS)return;window.__aftS=1;
var RULES=[
'ytm-promoted-sparkles-web-renderer,ytm-promoted-sparkles-text-search-renderer,ytm-promoted-video-renderer,ytm-companion-ad-renderer,ytm-companion-slot,ytm-ad-slot-renderer,ad-slot-renderer,ytm-in-feed-ad-layout-renderer,ytm-display-ad-renderer,ytm-brand-video-singleton-renderer,ytm-mealbar-promo-renderer,ytm-statement-banner-renderer,ytm-paid-content-overlay-renderer,.ytp-ad-overlay-container,.ytp-ad-overlay-slot,.ytp-ad-image-overlay,.ytp-ad-text-overlay,#player-ads,.ytd-player-legacy-desktop-watch-ads-renderer,ytd-ad-slot-renderer,ytd-promoted-sparkles-web-renderer,ytd-banner-promo-renderer,ytd-in-feed-ad-layout-renderer,ytd-display-ad-renderer,ytd-statement-banner-renderer{display:none!important}',
'ytm-rich-item-renderer:has(ad-slot-renderer){display:none!important}',
'ytm-rich-item-renderer:has(ytm-ad-slot-renderer){display:none!important}',
'ytm-item-section-renderer:has(ytm-ad-slot-renderer){display:none!important}',
'ytm-item-section-renderer:has(ad-slot-renderer){display:none!important}',
'ytd-rich-item-renderer:has(ytd-ad-slot-renderer){display:none!important}'
];
function css(){if(document.getElementById('aft-css'))return;var r=document.head||document.documentElement;if(!r)return;var s=document.createElement('style');s.id='aft-css';s.textContent=RULES.join('\n');r.appendChild(s);}
var SKIP='.ytp-ad-skip-button,.ytp-ad-skip-button-modern,.ytp-skip-ad-button,.ytp-ad-skip-button-container button,.ytp-ad-overlay-close-button,.ytm-ad-skip-button';
function tick(){
 try{
  css();
  var ad=document.querySelector('.ad-showing,.ad-interrupting');
  var v=document.querySelector('video');
  var bs=document.querySelectorAll(SKIP);for(var i=0;i<bs.length;i++){try{bs[i].click();}catch(e){}}
  if(v){
   if(ad){
    if(!v.__aftAd){v.__aftAd=1;v.__aftMute=v.muted;}
    v.muted=true;
    try{v.playbackRate=16;}catch(e){}
    if(isFinite(v.duration)&&v.duration>0&&v.currentTime<v.duration-0.2){v.currentTime=v.duration-0.1;}
   }else if(v.__aftAd){
    v.__aftAd=0;v.muted=!!v.__aftMute;try{v.playbackRate=1;}catch(e){}
   }
  }
 }catch(e){}
}
setInterval(tick,250);tick();
})();
