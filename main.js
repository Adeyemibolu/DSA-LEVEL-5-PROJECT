function clearApp() {
  document.getElementById("app").innerHTML = "";
}

function show(type) {
  clearApp();
  if (type === "contact") contactManagerUI();
  if (type === "queue") taskSchedulerUI();
  if (type === "undo") undoRedoUI();
  if (type === "visitor") visitorTrackerUI();
}

document.addEventListener('DOMContentLoaded', () => {
  const hash = (location.hash || '').replace('#','');
  if(hash){
    show(hash);
    const app = document.getElementById('app');
    if(app) app.scrollIntoView({behavior:'smooth'});
  }
});
