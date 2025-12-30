const fs = require('fs');

// // creating Folder
// if( ! fs.existsSync('./docs')) // the existsSync used avoid same name of folder creation.
// {
//     fs.mkdir('./docs',(err)=>{
//     if (err){
//         console.log(err.message);
//     }
//     else
//         console.log('Folder Created');
// })
// }

// // File Creation and Write an File
// /*
// fs.writeFile('./docs/file.txt','Its NodeJS SERIES',(err)=>{
//     if(err){
//         console.log(err.message);
//     }
//     else{
//         console.log("File Written");
//     }
// })
// */

// // File Reading

// if(fs.existsSync('./docs/file.txt')){
//     fs.readFile('./docs/file.txt',(err,data)=>{
//     if(err){
//         console.log(err.message);
//     }
//     else{
//         console.log(data);
//         console.log(data.toString());
//     }
// })
// }

// Delete the File

// if(fs.existsSync('./docs/file.txt')){
//     fs.unlink('./docs/file.txt',(err)=>{
//         if(err){
//             console.log(err.message);
//         }
//         else{
//             console.log('File Deleted');
//         }
//     });
// }

// Remove Folder (Directory)

if( fs.existsSync('./docs')){
    fs.rmdir('./docs',(err)=>{
        if(err){
            console.log(err.message);
        }
        else{
            console.log("Folder Deleted");
        }
    })
}
