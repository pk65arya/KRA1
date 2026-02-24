// fs
// path
// events
// http
// process

//node js provides us some built in module to work with 

////fs(file system module it is used for writting files,reading files,updating files and deleteing files)
 
// writing files
  const fs=require('fs');
  let da="hello world";
  fs.writeFile("data.txt",da,(err)=>{
    if(err) return "wrong";
 
  });

  //reading files

  // fs.readFile("data.txt","utf8",(err,data)=>{
  //   if(err) return "somethings went wrong";
  //   console.log(data);
  // })


  ////path(Path Handling Module )
  //normalize the path ,joins directory safely ,handle cross platform 

  const path = require("path");

const filePath = path.join(__dirname, "data", "users.json");

console.log(filePath);

////events(nodejs is a event driven ) 
 //this is helpful in creating our custom events ,it allow us to communicate with different part of the system using emits 

 const eventEmiiter=require('events');

 const emitter=new eventEmiiter();

 emitter.on("userCreated",(user)=>{
  console.log("User Created",user);
 })

 emitter.emit("userCreated",{name:"pradeep"});


 ////http(used for creating servers manually without express)

 const http=require('http');
 const data=[

  {
    id:1,
    name:"pk"
  },
  {
    id:2,
    name:"negi"
  },
  {
    id:3,
    name:"aRVIND"
  }
 ]

 const server=http.createServer((req,res)=>{
    if(req.url==="/users" && req.method==="GET"){
      res.writeHead(200,{"content-type":"application/json"});
      res.end(JSON.stringify(data));
    }else{
      res.writeHead(404);
      res.end("not found");
    }
 });


 server.listen(3000,()=>{
  console.log("server is running on port 3000")
 })


