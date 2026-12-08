const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadStore() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((max, t) => (t.id > max ? t.id : max), 0);
    return { nextId: maxId + 1, tasks: parsed };
  }
  return {
    nextId: typeof parsed.nextId === 'number' ? parsed.nextId : 1,
    tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
  };
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2) + '\n', 'utf8');
}

function parseId(raw) {
  if (!/^\d+$/.test(raw || '')) fail(`Số việc không hợp lệ: ${raw || ''}`);
  return Number(raw);
}

function isValidDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

const [command, ...args] = process.argv.slice(2);

if (command === 'add') {
  const rest = [...args];
  let due = null;
  const dueIdx = rest.indexOf('--due');
  if (dueIdx !== -1) {
    due = rest[dueIdx + 1];
    if (!due || !isValidDate(due)) {
      fail('Ngày hạn không hợp lệ (dạng YYYY-MM-DD).');
    }
    rest.splice(dueIdx, 2);
  }
  const title = (rest[0] || '').trim();
  if (!title) fail('Tên việc không được rỗng.');
  const store = loadStore();
  const task = { id: store.nextId, title, done: false, due };
  store.tasks.push(task);
  store.nextId += 1;
  saveStore(store);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
} else if (command === 'list') {
  const store = loadStore();
  if (store.tasks.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...store.tasks].sort((a, b) => a.id - b.id);
    for (const t of sorted) {
      const dueStr = t.due ? ` (hạn ${t.due})` : '';
      console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${dueStr}`);
    }
  }
} else if (command === 'done') {
  const id = parseId(args[0]);
  const store = loadStore();
  const task = store.tasks.find(t => t.id === id);
  if (!task) fail(`Không tìm thấy việc #${id}.`);
  task.done = true;
  saveStore(store);
  console.log(`Đã xong #${task.id}: ${task.title}`);
} else if (command === 'rename') {
  const id = parseId(args[0]);
  const newTitle = (args[1] || '').trim();
  if (!newTitle) fail('Tên việc mới không được rỗng.');
  const store = loadStore();
  const task = store.tasks.find(t => t.id === id);
  if (!task) fail(`Không tìm thấy việc #${id}.`);
  task.title = newTitle;
  saveStore(store);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
} else if (command === 'delete') {
  const id = parseId(args[0]);
  const store = loadStore();
  const idx = store.tasks.findIndex(t => t.id === id);
  if (idx === -1) fail(`Không tìm thấy việc #${id}.`);
  const [removed] = store.tasks.splice(idx, 1);
  saveStore(store);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
