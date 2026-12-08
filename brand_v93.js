// SLS Control Tower branding — official horizontal QUADRA ROMAN.
(function(){
  'use strict';
  const SRC='assets/quadra_roman_official.svg?v=20261208-v2';
  function logo(width){
    const wrap=document.createElement('div');
    wrap.className='brand-logo-official';
    wrap.style.cssText='display:flex;align-items:center;justify-content:center;background:#fff;border-radius:10px;padding:9px 12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.10);';
    wrap.style.width=(width+24)+'px';
    wrap.innerHTML='<img src="'+SRC+'" alt="QUADRA ROMAN" style="display:block;width:'+width+'px;max-width:100%;height:auto;object-fit:contain">';
    return wrap;
  }
  function apply(){
    const loginBox=document.querySelector('.login-box');
    if(loginBox){
      loginBox.querySelectorAll('.brand-logo-v93,.brand-logo-v94,.brand-logo-v95,.brand-logo-official,.roman-logo').forEach(x=>x.remove());
      const l=logo(300);l.style.margin='0 auto 18px';loginBox.insertBefore(l,loginBox.firstChild);
    }
    const brand=document.querySelector('.sidebar .brand');
    if(brand){
      brand.style.cssText+=';display:flex;flex-direction:column;align-items:center;gap:9px;margin-bottom:12px;';
      brand.querySelectorAll('.roman-logo,.brand-logo-v93,.brand-logo-v94,.brand-logo-v95,.brand-logo-official').forEach(x=>x.remove());
      const l=logo(205);brand.insertBefore(l,brand.firstChild);
      const txt=brand.querySelector('span');if(txt){txt.style.fontSize='13px';txt.style.letterSpacing='.2px';txt.style.alignSelf='flex-start';}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
  [100,400,1000,2200].forEach(ms=>setTimeout(apply,ms));
})();