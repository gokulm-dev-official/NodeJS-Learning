/*
const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res)=>{
  
    res.setHeader('Content-Type','text/html');

    console.log(req.url);
    let path = './docs/';

    if(req.url == '/home' || req.url == '/'){
        path += 'index.html';
        res.statusCode = 200;
    }
    else if(req.url == '/contactus'){
        path += 'contact.html';
        res.statusCode = 200;
    }
    else if(req.url == '/about'){
        path += 'About.html';
        res.statusCode = 200;
    }
    else{
        path += 'notFound.html';
        res.statusCode = 404;
    }

    fs.readFile(path,(err,data)=>{
        if(err){
            console.log(err.message);
            res.end();
        }
        else{
            res.write(data);
            res.end();
        }
    })

});

server.listen(3000,'localhost',()=>{
    console.log("Server is Listening");
})

*/

// ABOVE ALL FOR NODE JS 

// BELOW ALL FOR EXPRESS JS

