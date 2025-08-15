const fs = require('fs')

try{
    //Write to file synchornously
    fs.writeFileSync('./myFolder/myFileSync.txt', 'myFileSync says Hi \n ')
    console.log('write operation successful')

    //Read file synchonously 
    const fileData = fs.readFileSync('./myFolder/myFileSync.txt', 'utf-8')
    console.log('Read operations successful.\n Here is the data:')
    console.log(fileData)
} catch(err){
    console.log('Error occured!')
    console.log(err)
}