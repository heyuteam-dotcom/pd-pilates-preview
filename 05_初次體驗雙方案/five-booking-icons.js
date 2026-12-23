addEventListener('DOMContentLoaded',()=>{
 const city=new URLSearchParams(location.search).get('city');
 const branches=city==='taichung'?'台中店':city==='all'?'信義／永康／忠孝／台中':'信義／永康／忠孝';
 document.querySelector('[data-booking-branches]').textContent=branches;
 document.querySelector('.items').dataset.city=city==='taichung'?'taichung':city==='all'?'all':'taipei';
});
