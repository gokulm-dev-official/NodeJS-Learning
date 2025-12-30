/*
const imports = require('./moduleRel2');
console.log(imports);
console.log(imports.Members);
console.log(imports.age);
*/

// For Specific

const {names,ages} = require('./moduleRel2');
console.log(names,ages);

const os = require('os');
console.log(os);
console.log(os.homedir());