const readlineSync = require("readline-sync")
const {getValidType,getValidStr,getPositiveNumber,idExists} = require("./validate")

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

function searchById(){
    const id = idExists(users)
        console.log(users.filter((user) => user.id == id))
}
function searchByName(){
    const name = getValidStr("please enter your name\n")
    
    const nameExists = users.filter((user) => user.fullName === name
     )
    console.log(nameExists);
    
    if (nameExists.length > 0){
    console.log(nameExists)
    return
}
    console.log("name is not exists")
}

function searchCustomer(){
    const searchType = getPositiveNumber(
`
1. search customer by id 
2. search customer by name       
`) 

if(searchType == 1){
    searchById()
} 
else if(searchType == 2){
    searchByName()
}


}


function closeAccount(){
    const id = idExists(users) 
    users.filter((user) => user.id === id && user.isActive === true).map((user) => user.isActive = false);
    console.log('Account closed successfully');
    
}

module.exports = {createCustomer,users,showCustomers,searchCustomer,closeAccount}


