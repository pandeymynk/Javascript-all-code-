// const tinderUser = new Object() // singleton object
const tinderUser = {} //non singleton obj

 
// console.log(tinderUser);
tinderUser.id = "123abc"
tinderUser.name = "Sam"
tinderUser.isLoggedIn = false


// console.log(tinderUser);

const regularUser ={
    email : "some@gamil.com",
    fullname :{
        userfullname:{
            firstname : "Mayank",
            lastname : "pandey"
        }
    }
}
//console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a" ,2:"b"}
const obj2 = {3 : "r" ,2 : "c"}

const obj3 = {...obj1,...obj2}
console.log(obj3);

