//Import 'path' module using the 'require()' method:
const path = require('path')

//Assigning a path to the myPath variable
const myPath = 'Downloads/learn-node-javascript-2/app.js'
              
const pathInfo = {
    fileName: path.basename(myPath),
    folderName: path.dirname(myPath),
    fileExtension: path.extname(myPath),
    absoluteOrNot: path.isAbsolute(myPath),
    detailInfo: path.parse(myPath),
}
//Lets see the results: 
console.log(pathInfo);

console.log(path.join('grandParentFolder', 'parentFolder', 'child.txt'))

console.log(path.resolve('grandParentFolder', 'parentFolder', 'child.txt'))


