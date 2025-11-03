
/* script.js — cursor and small interactions */
(function(){
  const cursor = document.getElementById('cursorMain');
  window.addEventListener('mousemove', (e) => {
    const size = parseInt(getComputedStyle(cursor).getPropertyValue('--size')) || 0;
    cursor.style.left = (e.clientX - size/2) + 'px';
    cursor.style.top = (e.clientY - size/2) + 'px';
  });

  // make social tiles clickable (placeholder links)
  document.querySelectorAll('.tile').forEach(t => {
    t.addEventListener('click', ()=>{
      if(t.classList.contains('facebook')) window.open('https://facebook.com','_blank');
      if(t.classList.contains('linkedin')) window.open('https://linkedin.com','_blank');
      if(t.classList.contains('instagram')) window.open('https://instagram.com','_blank');
    });
  });
})();