//1. Write a function named `factorial` that accepts an argument `n`, 
// which is a non-negative integer, and returns its factorial.

import { assert, error } from "console";

function factorial(n: number):number{
//2. Include a check to ensure that the factorial is not computed for negative numbers.
//  If a negative number is passed, the function should throw an error.
    let result=1
    if(n<0){
        throw new Error(n + "  is negative number");
    }
    else{
        //3. Use a loop to compute the factorial. Initialize a result variable and multiply 
        // it by each integer from 2 up to `n`.
       for(let i=2;i<=n;i++)
        result*=i;
   }
   return result;
}

//4. Include example calls to the `factorial` function with different integers to 
// demonstrate the function’s functionality. 

console.log("Factorial of given number: "+factorial(5))
console.log("Factorial of given number: "+factorial(7))
// Include at least one example where an error is thrown due to a negative input.
console.log("Factorial of given number: "+factorial(-10))