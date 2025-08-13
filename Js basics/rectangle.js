const { log } = require("console");

class Rectangle{
    constructor(weight,height,gym){
        this.weight = weight;
        this.height = height;
        this.gym = gym; 
    }

    check(){
        const check = this.height + this.weight;
        console.log(check);

    }

    fithit(){
        const fithit = this.gym;
        console.log("Go to Gym bro");
        
    }


}
const rect = new Rectangle(70, 72, 1)
const fithit = rect.fithit();
const check = rect.check();
