const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function fail(reason) {
  console.error(reason);
  process.exit(1);
}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function cleanTitle(raw) {
  const title = (raw || '').trim();
  if (!title) fail('Tên việc không được rỗng.');
  return title;
}

function parseId(raw) {
  if (!/^\d+$/.test(raw || '')) fail(`Số việc không hợp lệ: "${raw || ''}".`);
  return Number(raw);
}

function isRealDate(raw) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw || '');
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

const [cmd, ...args] = process.argv.slice(2);

if (cmd === 'add') {
  const rest = [...args];
  let due = null;
  const at = rest.indexOf('--due');
  if (at !== -1) {
    due = rest[at + 1];
    if (!due || !isRealDate(due)) fail('Ngày hạn không hợp lệ (dạng YYYY-MM-DD).');
    rest.splice(at, 2);
  }
  const title = cleanTitle(rest[0]);
  const data = loadData();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  saveData(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
} else if (cmd === 'list') {
  const data = loadData();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...data.tasks].sort((a, b) => a.id - b.id);
    for (const t of sorted) {
      const due = t.due ? ` (hạn ${t.due})` : '';
      console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${due}`);
    }
  }
} else if (cmd === 'done') {
  const id = parseId(args[0]);
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) fail(`Không có việc #${id}.`);
  task.done = true;
  saveData(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
} else if (cmd === 'rename') {
  const id = parseId(args[0]);
  const title = cleanTitle(args[1]);
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) fail(`Không có việc #${id}.`);
  task.title = title;
  saveData(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
} else if (cmd === 'delete') {
  const id = parseId(args[0]);
  const data = loadData();
  const idx = data.tasks.findIndex(t => t.id === id);
  if (idx === -1) fail(`Không có việc #${id}.`);
  const [removed] = data.tasks.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
