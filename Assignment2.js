// question 1

const path = require('path');
console.log(__dirname);
console.log(__filename);

// question 2
 filepath= 'C:/Users/Admin/Desktop/Assignment2.js';
const basepath = function()
{
    console.log(path.basename(filepath));
}
basepath();

// question 3

const obj = {
  dir: "/folder",
  name: "app",
  ext: ".js"
};

function format(fileObj){
  return path.posix.format(fileObj);
}

console.log(format(obj));
 
// question 4

function exetension(filepath)
{
    console.log(path.extname(filepath));
}
exetension(filepath);

// question 5

function parsePath(filePath){
   const name = path.parse(filePath).name;
    const ext = path.parse(filePath).ext;
    // console.log({name, ext});
    return {name, ext};
}

console.log(parsePath(filepath));

// question 6

function is_absolute(filePath){
    console.log(path.isAbsolute(filePath));
}   
is_absolute(filepath);

// question 7

function joinPath(...paths){
    console.log(path.join(...paths));
}
joinPath('youssef', 'sayed', 'ahmed.txt');

// question 8 

filename= path.basename(filepath)
function resolve(filename)
{
    console.log(path.resolve(filename))

}
resolve(filename)

// question 9

filepath1='/folder1';
filepath2 = 'folder2/file.txt'
function join2(filepath1 , filepath2)
{
    console.log(path.join(filepath1,filepath2))
}
join2(filepath1,filepath2)

// question 10
filepath10= 'C:/Users/Admin/Desktop/index.txt';

const fs = require('fs');
function deleteFile()
{
    fs.unlink(filepath10, (err) => {
        if (err) {
            console.error("error");
        } else {
            console.log(path.basename(filepath10) + " deleted successfully");
        }
    });
}
deleteFile();

// question 11

function createFile(filepath, content)
{
    fs.writeFile(filepath, content, (err) => {  
        if (err) {
            console.error("error");
        } else {
            console.log( "successfully");

        }
    });
}
createFile('file.txt', 'youssef sayed ahmed');

// question 12

const EventEmitter = require("events");

const event = new EventEmitter();
event.on("start event",() => {
    console.log("event started");
});
event.emit("start event");

// question 13

event.on("account",(name)=>{
    console.log("User logged in: "+ name);
})
event.emit("account","youssef");

// question 14

let read = fs.readFileSync('./index.txt', 'utf-8');
console.log(read);

// question 15

let write = fs.writeFile('./index.txt','youssef sayed ahmed',(err)=>{
    if(err){
        console.error("error");
    }else{
        console.log("successfully");
    }});

// question 16

let directory_exist = fs.existsSync('./file.txt');
console.log(directory_exist);

// question 17

const os = require('os');
console.log({ platform: os.platform(), arch: os.arch() });