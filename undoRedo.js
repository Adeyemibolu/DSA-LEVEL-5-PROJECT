let undoStack = [];
let redoStack = [];
let currentText = "";

function undoRedoUI(){
  document.getElementById('app').innerHTML = `
    <div class="panel">
      <h2>Undo / Redo System</h2>

      <div class="form-row">
        <textarea id="textInput" rows="4" placeholder="Type something...">${escapeHtml(currentText)}</textarea>
      </div>

      <div class="form-row">
        <button class="btn btn-primary" onclick="commitText()"><i class="fa-solid fa-check"></i> Commit</button>
        <button class="btn" onclick="undo()"><i class="fa-solid fa-rotate-left"></i> Undo</button>
        <button class="btn" onclick="redo()"><i class="fa-solid fa-rotate-right"></i> Redo</button>
        <button class="btn btn-ghost" onclick="clearHistory()">Clear History</button>
      </div>

      <div style="display:flex;gap:18px;margin-top:12px">
        <div style="flex:1">
          <h4 style="margin:0 0 8px">Current</h4>
          <div id="result" class="panel small" style="padding:12px"></div>
        </div>
        <div style="width:240px">
          <h4 style="margin:0 0 8px">History (Undo)</h4>
          <ul id="undoList" class="list"></ul>
        </div>
      </div>
    </div>
  `;
  updateText();
}

function commitText(){
  const v = document.getElementById('textInput').value;
  undoStack.push(currentText);
  currentText = v;
  redoStack = [];
  updateText();
}

function undo(){
  if(undoStack.length === 0) return;
  redoStack.push(currentText);
  currentText = undoStack.pop();
  updateText();
}

function redo(){
  if(redoStack.length === 0) return;
  undoStack.push(currentText);
  currentText = redoStack.pop();
  updateText();
}

function clearHistory(){
  if(!confirm('Clear undo/redo history?')) return;
  undoStack = [];
  redoStack = [];
  updateText();
}

function updateText(){
  const res = document.getElementById('result');
  const undoList = document.getElementById('undoList');
  const textInput = document.getElementById('textInput');
  if(res) res.textContent = currentText || '(empty)';
  if(textInput) textInput.value = currentText;
  if(undoList){
    undoList.innerHTML = '';
    if(undoStack.length === 0){
      const li = document.createElement('li'); li.className='small muted'; li.textContent='No history.'; undoList.appendChild(li);
    } else {
      undoStack.slice().reverse().forEach(item => {
        const li = document.createElement('li'); li.className='list-item'; li.innerHTML = `<div>${escapeHtml(item)}</div>`; undoList.appendChild(li);
      });
    }
  }
}

function escapeHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}