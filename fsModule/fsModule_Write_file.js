const fs = require('fs')

const data = "Hi, this is newFile.txt \n"

fs.writeFile('./myFolder/myFile.txt', data, {flag: 'a'}, (err) => {
    if(err){
        console.log(err);
        return;
    } else {
        console.log('Written to file successfully!');
    }
})