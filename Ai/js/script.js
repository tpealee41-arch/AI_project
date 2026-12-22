function filterDorms(){
 const keyword=document.getElementById('keyword').value.trim().toLowerCase();
 const budget=document.getElementById('budget').value;
 const room=document.getElementById('room').value;
 const cards=[...document.querySelectorAll('.card')];let shown=0;
 cards.forEach(card=>{
  const matchText=(card.dataset.name+' '+card.dataset.area).toLowerCase().includes(keyword);
  const matchBudget=budget==='all'||Number(card.dataset.price)<=Number(budget);
  const matchRoom=room==='all'||card.dataset.room===room;
  const visible=matchText&&matchBudget&&matchRoom;card.style.display=visible?'':'none';if(visible)shown++;
 });
 document.getElementById('resultCount').textContent='พบ '+shown+' รายการ';
 document.getElementById('empty').style.display=shown?'none':'block';
}
function openDorm(button){
 const card=button.closest('.card');
 document.getElementById('modalTitle').textContent=card.dataset.name;
 document.getElementById('modalArea').textContent='📍 '+card.dataset.area+' · '+(card.dataset.room==='แอร์'?'ห้องแอร์':'ห้องพัดลม');
 document.getElementById('modalPrice').textContent=Number(card.dataset.price).toLocaleString('th-TH')+' บาท/เดือน';
 document.getElementById('modal').classList.add('show');
}
function closeModal(){document.getElementById('modal').classList.remove('show')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
