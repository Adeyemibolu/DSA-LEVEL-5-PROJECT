const contacts = new Map();

function contactManagerUI() {
  document.getElementById("app").innerHTML = `
    <div class="panel">
      <h2>Contact Manager</h2>

      <div class="form-row">
        <input id="name" type="text" placeholder="Enter name">
        <input id="phone" type="tel" placeholder="Enter phone number">
        <button class="btn btn-primary" onclick="addContact()"><i class="fa-solid fa-plus"></i> Add</button>
      </div>

      <div class="form-row">
        <input id="searchContact" type="search" placeholder="Search contacts" oninput="renderContacts(this.value)">
        <button class="btn btn-ghost" onclick="clearContacts()"><i class="fa-solid fa-trash-can"></i> Clear All</button>
      </div>

      <ul id="contactList" class="list"></ul>
    </div>
  `;

  renderContacts();
}

function addContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Please fill all fields");
    return;
  }

  contacts.set(name, phone);
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  renderContacts();
}

function deleteContact(name) {
  contacts.delete(name);
  renderContacts(document.getElementById('searchContact')?.value || '');
}

function clearContacts(){
  if(!confirm('Clear all contacts?')) return;
  contacts.clear();
  renderContacts();
}

function renderContacts(filter = '') {
  const list = document.getElementById("contactList");
  if(!list) return;
  list.innerHTML = "";

  const entries = Array.from(contacts.entries()).filter(([name]) => name.toLowerCase().includes(filter.toLowerCase()));

  if(entries.length === 0){
    const li = document.createElement('li');
    li.className = 'small muted';
    li.textContent = 'No contacts yet.';
    list.appendChild(li);
    return;
  }

  entries.forEach(([name, phone]) => {
    const li = document.createElement("li");
    li.className = 'list-item';
    li.innerHTML = `
      <div>
        <div><strong>${escapeHtml(name)}</strong></div>
        <div class="meta">${escapeHtml(phone)}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-ghost" onclick="navigatorShare('${escapeJs(name)}','${escapeJs(phone)}')"><i class="fa-solid fa-share-nodes"></i></button>
        <button class="btn btn-danger" onclick="deleteContact('${escapeJs(name)}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    list.appendChild(li);
  });
}

function navigatorShare(name, phone){
  if(navigator.share){
    navigator.share({title: name, text: `${name}: ${phone}`}).catch(()=>{});
  } else {
    alert(`${name}: ${phone}`);
  }
}

function escapeHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function escapeJs(str){
  return String(str).replace(/'/g, "\\'").replace(/"/g, '\\"');
}