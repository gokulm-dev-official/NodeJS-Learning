const fs = require('fs');
const { buffer } = require('stream/consumers');

const readStream = fs.createReadStream('./docs/HugeFile.txt',{encoding: 'utf8'});
const writeStream = fs.createWriteStream('./docs/copyHugeFile.txt');

// readStream.on('data',(buffer)=>{
//     console.log('\n\n\n New Buffer \n\n\n');
//     console.log(buffer);
// })

// readStream.on('data',(buffer)=>{
//     writeStream.write('\n\n New Buffer \n\n');
//     writeStream.write(buffer);
// })

// more simple way for only read to copy the file

readStream.pipe(writeStream);