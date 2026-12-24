const {createCustomer,users,showCustomers,searchCustomer,closeAccount} = require("./customer")
const {deposit,withdraw,transferMoney} = require("./bank-manager")
const{showStatics} = require("./satatics.js")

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
8. Transfer money
9. Close System 
 `
);

    let userInput = readlineSync.question()
    if (userInput === "9"){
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
    else if (userInput === "4"){
        withdraw(users)
    }
    else if (userInput === "5"){
        searchCustomer()
    }
    else if (userInput === "6"){
        closeAccount()
    }
    else if (userInput === "7"){
        showStatics()
    }
    else if (userInput === "8"){
        transferMoney()
    }
}

}

main()