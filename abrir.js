const { exec } = require('child_process');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
exec(`start chrome "${filePath}"`);
console.log('🌐 Abriendo en Chrome...');