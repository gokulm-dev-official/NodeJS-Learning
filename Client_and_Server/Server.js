const http = require('http');

const server = http.createServer((req,res)=>{
    console.log("Request Made");
    console.log(req.url);
    console.log(req.method);

    //res.setHeader('Content-Type','text/plain');
    res.setHeader('Content-Type','text/html');
    //res.write('its MG NodeJS Series');
    res.write('<h1>its MG NodeJS Series</h1>');
    //res.write('its MG NodeJS Series');
    res.write('<h4>its MG NodeJS Series</h4>');
    res.end();
});

server.listen(3000,'localhost',()=>{
    console.log("Server is Listening");
})