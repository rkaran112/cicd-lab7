// "Build" step: checks the source loads and stamps the build info.
const fs = require('fs');
require('../app');
const info = { version: process.env.BUILD_NUMBER || process.env.GITHUB_RUN_NUMBER || 'local', builtAt: new Date().toISOString() };
fs.writeFileSync(__dirname + '/../build-info.json', JSON.stringify(info));
console.log('Build OK', info);
