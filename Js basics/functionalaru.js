const { log } = require("node:console");

function sum(a,b) {
    return a+b;
}
function multiply(a,b){
    return a*b;
}
function subtract(a, b) {
       return a - b;
}
function op(a,b,fn){
    return fn(a,b)
}
console.log(op(5,6,sum));

    