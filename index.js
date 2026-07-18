const hello = 'Hello World';
const fs = require('fs');

const http = require('http');

const url = require('url');

const slugify = require('slugify');


////////////////////////////////////////////////////////////////////////////////////////
//Files



//const data = fs.readFileSync('txt/input.txt','utf8');
//console.log(data);

//fs.readFile('txt/input.txt','utf8',(err,data)=>{
    //if(err) console.log(`There occured an error...`);
    //console.log(data);
//})
//console.log('Reading the file...');

//const output = `This is what we know about the avocado ${data}\nCreated on ${Date.now()}`;


//fs.writeFileSync('txt/output.txt',output);


//Non blocking asynchronous way

// fs.readFile('txt/start.txt','utf8',(err,data1)=>{

//     if(err) return console.log(`ERROR1 !! 💥`);
//     fs.readFile(`txt/${data1}.txt`, 'utf8', (err,data2)=>{
//         console.log(data2);
//         fs.readFile('txt/append.txt','utf8',(err,data3)=>{
//             console.log(data3);

//             fs.writeFile('/txt/final.txt',`${data2}\n${data3}`,err=>{
//                 if(err) console.log(`There occured an eror: ${err}.`);
//                 console.log(`Your file has been written`);
//             })
//         })
//     })
// });

// console.log('Will read file !');
////////////////////////////////////////////////////

//SERVER



//Bunlar en ust level kodlardi deye 1 defe en basda ise dusur i fso

const {replaceTemplate} = require('./modules/replaceTemplate')
const tempOverview= fs.readFileSync(`${__dirname}/templates/template-overview.html`,'utf8');
const tempCard= fs.readFileSync(`${__dirname}/templates/template-card.html`,'utf8');
const tempProduct= fs.readFileSync(`${__dirname}/templates/template-product.html`,'utf8');


const data= fs.readFileSync(`${__dirname}/dev-data/data.json`,'utf8');
const dataobject = JSON.parse(data);


const slugs=  dataobject.map(object=> slugify(object.productName,{lower:true}));
console.log(slugs)


const server = http.createServer((req,res) =>{

    //console.log(req.url);
    //console.log(url.parse(req.url,true));
    const {query,pathname} = url.parse(req.url,true);

     //Overview Page
     if(pathname ==='/' || pathname === '/overview'){
         

         res.writeHead(200,{
            'Content-Type': 'text/html'
        });

        const cardsHTML = dataobject.map(object=>
            replaceTemplate(tempCard,object)
        ).join('');


        const output = tempOverview.replace('{%PRODUCT_CARDS%}',cardsHTML);
        
         res.end(output);

    //API page
     } else if (pathname === '/api'){

        fs.readFile(`${__dirname}/dev-data/data.json`,'utf8',(err,data)=>{

         res.writeHead(200,{
             'Content-Type': 'application/json'
         });
         res.end(data);
     });

     //Product Page
    }else if(pathname === '/product'){
        //console.log(query);

        //parse olunmus json listinden produktu teyin edirik

        

        res.writeHead(200,{
             'Content-Type': 'text/html'
       });
       const product = dataobject[query.id];
       const output = replaceTemplate(tempProduct,product);
       pathname+=slugs[query.id];
        res.end(output);

    //Not Found Page
    }else{
        res.writeHead(404,{
            'Content-type':'text/html',
            'my-own-header': 'hello-world'
       });
        res.end(`<h1>Page not Found</h1>`);
     }
})

server.listen(8000,'127.0.0.1',()=>console.log(`Server is runnin on Port 8000`));

// const data = fs.readFileSync(`${__dirname}/dev-data/data.json`,'utf8');
// const datajs = JSON.parse(data);

// const server = http.createServer((req,res)=>{
//     const path1 = req.url;

//     if(path1==='/' || path1=== '/overview'){
//         res.writeHead(200,{
//             'Content-Type': 'text/html' 
//         })
//         res.end('<h1>Overview Page</h1>')
//     }else if(path1 === '/product'){
//         res.writeHead(200,{
//             'Content-Type':'application/json'
//         })
//         res.end(data);
//     }else{
//         res.writeHead(404, {
//             'Content-Type':'text/html'
//         })
//         res.end('<h1>Page not Found !</h1>')
//     }

// })

// server.listen(8000,'127.0.0.1',()=>{
//     console.log(`Server is currently running on PORT 8000.`);
// })