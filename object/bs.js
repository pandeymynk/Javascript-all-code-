


const mySym = Symbol("key1");


const JsUser ={
    name: "Mayank",
    "full name" : "Mayank Pandey",
    age:18,
    [mySym] :"key1",
    location : "Jaipur",
    email: "mayank@google.com",
    isLoggedIn:false,
    lastLoginDays: ["Monday" , "Saturday"]
}

// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]);
// console.log(JsUser[mySym]);

// JsUser.email = "pandeyjiiofficial0@gmail.com";
// Object.freeze(JsUser)
// JsUser.email = "pandey@gmail.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("hello Js User");
}

console.log(JsUser.greeting());

JsUser.greetingTwo = function () {
    console.log(`Hello Name is ${this.name}`);
}

console.log(JsUser.greetingTwo());



