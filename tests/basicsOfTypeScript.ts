console.log("TypeScript Basic");

//method using void
function login(name:String):void{
    console.log("Login Welcome:",name);
}
login("Manupriya")


// throws a error message - A function that always stops the test
function error():never{
    //console.log("Login Welcome:",name);
    throw new Error('Some thing went wrong ')// execution stops here
}
error()
