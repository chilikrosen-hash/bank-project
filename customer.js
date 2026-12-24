const readlineSync = require("readline-sync")
const {getValidType,getValidStr,getPositiveNumber} = require("./validate")

const users = []

const showCustomers = ()=>{
for(const user of users){
    console.log(user)
}
}

const createId = ()=> {
    let id  = 0
    const newId = () =>{
        id++
        return id }
    return newId

}

const id = createId()

function createCustomer(){
    const fullName = getValidStr("please enter your full name\n")
    const accountType = getValidType()
    const balance = getPositiveNumber("please enter positive number\n")
    let newUser = {id: id(),fullName,accountType,balance,isActive : true}
    users.push(newUser)
    console.log("Customer created successfully");   
}

module.exports = {createCustomer,users,showCustomers}


