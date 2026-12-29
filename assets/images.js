document.querySelectorAll('.media img[data-src]').forEach(img=>{
 const frame=img.closest('.media');
 const show=()=>{
   img.hidden=false;
   frame.classList.add('is-loaded');
   if(frame.hasAttribute('data-full-image')) frame.href=img.dataset.src;
   const optionalSection=frame.closest('.optional-cad-section');
   if(optionalSection) optionalSection.hidden=false;
 };
 img.addEventListener('load',show,{once:true});
 img.addEventListener('error',()=>{img.hidden=true;},{once:true});
 img.src=img.dataset.src;
 if(img.complete&&img.naturalWidth)show();
});
