const readlineSync = require("readline-sync")


const getValidStr = (msg)=>{
    let userInput
    while (!userInput){
        userInput = readlineSync.question(msg)
    }
    return userInput
}

const getPositiveNumber = (msg) => {
    let userInput = 0
    while (!(userInput > 0)){
        userInput = 1*readlineSync.question(msg)
        if(!(userInput > 0)){
            userInput = -2
        }
    }
    return userInput  
}
const getValidType = ()=> {
    let validBank = false
    const listOfBanks = ["Regular","Premium","Student"]
    while(!validBank){
    let accountType = getValidStr("please enter account type Regular/Premium/Student\n")
    for(type of listOfBanks){        
        if(type.toLowerCase() === accountType.trim().toLowerCase()){
        return accountType}
        
    }
    }

}


const idExists = (users) => {
const id = getPositiveNumber("please enter valid id ")
const idIsExists =  users.find((user) => user.id === id && user.isActive === true)
if (idIsExists) return id 


}


module.exports = {getValidType,getPositiveNumber,getValidStr,idExists}
