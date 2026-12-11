import os from 'node:os';

const user = os.userInfo().username;
const cores = os.cpus().length;

console.log(`Hello, ${user}.`); console.log(`Node ${process.version}`);
console.log(`${os.platform()},${cores} cores`);