const hello = (hname) =>{
    console.log(`Hello,${hname}!`);
}

hello("GOKUL");

global.setTimeout(() => {
   console.log("This is a TimeOut Function"); 
}, 3000);

setInterval(() => {
    console.log("This is an Interval Function");
},2000);

console.log(__dirname);
console.log(__filename);