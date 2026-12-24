const {createCustomer,users,showCustomers} = require("./customer")
const {deposit} = require("./bank-manager")
const readlineSync = require("readline-sync")

function main(){
    while(true){
console.log(`
=======menu========
1. Create Customer 
2. Show Customers 
3. Deposit
4. Withdraw
5. Search Customer
6. Close Account
7. Show Statistics
8. Close System 
 `
);

    let userInput = readlineSync.question()
    if (userInput === "8"){
        console.log("bye bye");
        break
        
    } 
    else if (userInput === "1"){
        createCustomer()}
    else if (userInput === "2"){
        showCustomers()
    }
    else if (userInput === "3"){
        deposit(users)
    }
}

}

main()