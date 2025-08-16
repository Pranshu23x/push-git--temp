const os=require(`os`)
// //info about the current user
// const user=os.userInfo()
// console.log(user)

// //info about pc uptime 
// console.log(`The os has uptime of ${os.uptime} milliseconds `)

const currentOS={
    name: os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freemem: os.freemem(),


}
console.log(currentOS)