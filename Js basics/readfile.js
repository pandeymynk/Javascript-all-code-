const fs = require('fs');
const content = fs.readFileSync("a.txt","utf-8");
const data = fs.readFileSync("b.txt", "utf-8");
console.log(content);
console.log(data);

