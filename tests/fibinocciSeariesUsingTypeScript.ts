
//1. Implement a function named `fibonacci` that accepts an argument `n`,
//  which is a non-negative integer, and returns the nth Fibonacci number.
function fibonacci(n: number): number {
    //2. Use a loop to compute the Fibonacci number.
    //  Initialize two variables to store the first two Fibonacci numbers and update these iteratively up to `n`.
let f0 = 0, f1 = 1, i = 0;
if (n <= 2) {
        return 1;
    }
    
    for (let i = 2; i < n; i++) {
        let sum = f0 + f1;
        f0 = f1;
        f1 = sum;
    }
    return f1;
}
//3.Provide example calls to the `fibonacci` function with 
// different integers to demonstrate the function’s functionality.
console.log("Fibinocci Series: "+fibonacci(10));
console.log("Fibinocci Series: "+fibonacci(5));
console.log("Fibinocci Series: "+fibonacci(26));