const visitors = new Set();

function visitorTrackerUI(){
  document.getElementById('app').innerHTML = `
    <div class="panel">
      <h2>Unique Visitor Tracker</h2>

      <div class="form-row">
        <input id="visitorInput" type="text" placeholder="Enter visitor ID (email, IP, name)">
        <button class="btn btn-primary" onclick="trackVisitor()"><i class="fa-solid fa-user-plus"></i> Track</button>
        <button class="btn btn-ghost" onclick="clearVisitors()"><i class="fa-solid fa-broom"></i> Clear</button>
      </div>

      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div class="chip">Unique: <strong id="visitorCount" style="margin-left:8px">0</strong></div>
        <div class="small muted">Visitors tracked with a Set</div>
      </div>

      <div id="visitorsList"></div>
    </div>
  `;
  updateVisitors();
}

function trackVisitor(){
  const v = document.getElementById('visitorInput').value.trim();
  if(!v) return;
  visitors.add(v);
  document.getElementById('visitorInput').value = '';
  updateVisitors();
}

function removeVisitor(id){
  visitors.delete(id);
  updateVisitors();
}

function clearVisitors(){
  if(!confirm('Clear all visitors?')) return;
  visitors.clear();
  updateVisitors();
}

function updateVisitors(){
  const count = visitors.size;
  const countEl = document.getElementById('visitorCount');
  if(countEl) countEl.textContent = count;

  const container = document.getElementById('visitorsList');
  if(!container) return;
  container.innerHTML = '';

  if(count === 0){
    const p = document.createElement('div');
    p.className = 'small muted';
    p.textContent = 'No visitors yet.';
    container.appendChild(p);
    return;
  }

  Array.from(visitors).forEach(v => {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.innerHTML = `
      <div><strong>${escapeHtml(v)}</strong></div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-ghost" onclick="removeVisitor('${escapeJs(v)}')"><i class="fa-solid fa-xmark"></i></button>
      </div>
    `;
    container.appendChild(div);
  });
}

function escapeHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function escapeJs(str){
  return String(str).replace(/'/g, "\\'").replace(/"/g, '\\"');
}