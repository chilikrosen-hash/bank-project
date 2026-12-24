
const {users} = require("./customer")

function showStatics(){
    console.log(`
===== Statistics=======
Total Customers: ${users.length}
Active Accounts: ${activeAccount()}
Total money: ${totalMoney()}
Average Balance: ${totalMoney()/activeAccount()}
Highest Balance: ${highestBalance()}
`);   
}

function activeAccount(){
    return users.filter((user) => user.isActive === true).length
}

function totalMoney(){ 
return users.reduce((acc,current) => acc+current.balance,0)
}

function highestBalance(){
    let highest = 0
    for (const user of users){
if (user.balance > highest){
    highest = user.balance
}
    }
return highest   
}

module.exports = {showStatics}