//Dates aagyi ree

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);


//Lets Creat our own date

// let myCreatedDate1 = new Date(2023,5,23);

// let myCreatedDate2 = new Date(2023, 0, 23,5,3);

// let myCreatedDate3 = new Date("2023-01-14");


let myCreatedDate = new Date(2023, 5, 23)
//console.log(myCreatedDate3.toDateString());

let myTimeStamp = Date.now();
// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth()+1);
console.log(newDate.getDay());


let dayname = newDate.toLocaleString('default',{
    weekday: "long"
    
})
console.log(dayname);











