//1. Create an enum named `Environment` with four values
//  representing different stages of a software development process: 
// `LOCAL`, `DEVELOPMENT`, `STAGING`, `PRODUCTION`.

enum Environment{
    LOCAL="LOCAL",
    DEVELOPMENT="DEVELOPMENT",
    STAGING="STAGING",
    PRODUCTION="PRODUCTION",
}

//2. Write a function named `runTests` that accepts an argument of type `Environment`. 
// The function should print a message indicating the environment against which the tests are running.

function runTests(env: Environment): void{
    console.log(`Running Test in ${env} environment `)
}

//console.log(Environment)
//4. Include example calls to `runTests` using different enum values to demonstrate the function's functionality.
runTests(Environment.DEVELOPMENT);
runTests(Environment.LOCAL);
runTests(Environment.PRODUCTION);
runTests(Environment.STAGING);
