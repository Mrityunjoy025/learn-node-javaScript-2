//Import fs module
const fs = require('fs')

//Present working Directory C:\Users\Mrityunjoy\Downloads\learn-node-javaScript-2
//Making a new directory called ./myFolder

fs.mkdir('./myFolder' , (err) => {
    if(err){
        console.log(err)
    } else{
        console.log('Folder Created Successfully')
    }
})

