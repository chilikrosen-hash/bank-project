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
const amount = getPositiveNumber("please enter positive num to withdrew\n");
const haveMoney = users.filter((user) => user.id === id && user.balance >= amount).map((user) => user.balance-=amount);
if (haveMoney.length > 0){
console.log("Withdrew completed successfully") 
return};
console.log("you dont have enough money")
}


function transferMoney(){
    const id1 = idExists(users)
    const id2 = idExists(users)
    if (!(id1 || id2)){
        console.log("id not exist");
        return  }
const amount = getPositiveNumber("please enter positive num to transfer\n");
const haveMoney = users.filter((user) => user.id === id1 && user.balance >= amount).map((user) => user.balance-=amount);
    if (haveMoney.length > 0){
users.filter((user) => user.id === id2).map((user) => user.balance+=amount);
console.log("transfer completed successfully");
return 
    }
console.log("you dont have enough money");

}

module.exports = {deposit,withdraw,transferMoney}