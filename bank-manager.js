const readlineSync = require("readline-sync")
const {getValidType,getPositiveNumber,getValidStr,idExists} = require("./validate")
const {users} = require("./customer")



const deposit = (users)=>{
    const id = idExists(users)
     if (!(id)){
        console.log("id not exist");
        return ;
     }
const amount = getPositiveNumber("please enter positive num to deposit\n");
users.filter((user) => user.id === id).map((user) => user.balance+=amount);
console.log("Deposit completed successfully");


    }
    
const withdraw = (users) => {
    const id = idExists(users)
    if (!(id)){
        console.log("id not exist");
        return  }
    
}


module.exports = {deposit}