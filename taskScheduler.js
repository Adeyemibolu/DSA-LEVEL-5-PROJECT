let tasks = [];
let processed = [];

function taskSchedulerUI(){
  document.getElementById('app').innerHTML = `
    <div class="panel">
      <h2>Task Scheduler</h2>

      <div class="form-row">
        <input id="taskInput" type="text" placeholder="Enter task">
        <button class="btn btn-primary" onclick="addTask()"><i class="fa-solid fa-plus"></i> Add</button>
        <button class="btn btn-ghost" onclick="processTask()"><i class="fa-solid fa-play"></i> Process</button>
      </div>

      <div style="display:flex;gap:18px;align-items:flex-start">
        <div style="flex:1">
          <h4 style="margin:0 0 8px">Queue</h4>
          <ul id="taskList" class="list"></ul>
        </div>
        <div style="width:260px">
          <h4 style="margin:0 0 8px">Processed</h4>
          <ul id="processedList" class="list"></ul>
        </div>
      </div>
    </div>
  `;
  renderTasks();
}

function addTask(){
  const t = document.getElementById('taskInput').value.trim();
  if(!t) return;
  tasks.push(t);
  document.getElementById('taskInput').value = '';
  renderTasks();
}

function processTask(){
  if(tasks.length === 0) return;
  const next = tasks.shift();
  processed.unshift(next);
  renderTasks();
}

function clearProcessed(){
  processed = [];
  renderTasks();
}

function renderTasks(){
  const list = document.getElementById('taskList');
  const pList = document.getElementById('processedList');
  if(!list || !pList) return;
  list.innerHTML = '';
  pList.innerHTML = '';

  if(tasks.length === 0){
    const li = document.createElement('li'); li.className='small muted'; li.textContent='No tasks in queue.'; list.appendChild(li);
  } else {
    tasks.forEach((task, idx) =>{
      const li = document.createElement('li');
      li.className='list-item';
      li.innerHTML = `<div>${escapeHtml(task)}</div><div class="meta">#${idx+1}</div>`;
      list.appendChild(li);
    });
  }

  if(processed.length === 0){
    const li = document.createElement('li'); li.className='small muted'; li.textContent='No processed tasks yet.'; pList.appendChild(li);
  } else {
    processed.forEach(task=>{
      const li = document.createElement('li'); li.className='list-item'; li.innerHTML = `<div>${escapeHtml(task)}</div>`; pList.appendChild(li);
    });
  }
}

function escapeHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}