(() => {
  const toggle = document.querySelector('.gov-toggle');
  const nav = document.querySelector('.gov-nav');
  function close(){toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Open menu');nav?.classList.remove('expanded');}
  toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('expanded',open);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.querySelectorAll('.gov-nav details[open]').forEach(d=>d.open=false);toggle?.focus();}});
  document.querySelectorAll('.gov-nav details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.gov-nav details').forEach(other=>{if(other!==d)other.open=false;});}));
  const toc=document.querySelector('.guide-toc');
  const media=matchMedia('(max-width: 760px)');
  function resize(){if(toc)toc.open=!media.matches;if(!media.matches)close();}
  resize();media.addEventListener('change',resize);
})();
