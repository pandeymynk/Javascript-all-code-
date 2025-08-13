function setTimeoutPromisified(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}

function system(){
    console.log("Le bhai Hogya Tera Kaam ");
    return;
}

setTimeoutPromisified(5000).then(system);