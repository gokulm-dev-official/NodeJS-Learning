const exp = require('express');

const app = exp();

app.listen(3000);

// MiddleWare

app.use((req, res, next) =>{                           // {
    console.log('Request Received');
    console.log(req.host);                                  // Middleware
    console.log(req.path);
    next();                                            //  }
})

app.get('/',(req,res)=>{
    //res.send('Its Express JS');
    //res.send('<h1>Its Express JS</h1>');
    //res.status(200).send('<h1>Its Express JS</h1>');
    res.status(200).sendFile('./docs/index.html',{root: __dirname});
})

app.get('/contact',(req,res)=>{
  
    res.status(200).sendFile('./docs/contact.html',{root: __dirname});
})

// Redirect method (contact url change to same contact page redirect)

app.get('/contactus', (req,res)=>{
    res.status(200).redirect('/contact');
})

app.get('/about',(req,res)=>{

    res.status(200).sendFile('./docs/about.html',{root: __dirname});
})

app.use((req,res)=>{
    res.status(404).sendFile('./docs/notFound.html',{root: __dirname});
})