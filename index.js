const http = require('http')

// TO CREATE A SERVER 

const MyServer = http.createServer((request,response)=>{
    response.write("WELCOME TO MY SERVER CUSTOMER")
    response.end()
})

MyServer.listen(3500)