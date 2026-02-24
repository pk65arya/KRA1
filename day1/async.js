// Why Async Exists
// Event Loop (Core Understanding)
// Callbacks
// Promises
// Async/Await
// Microtasks vs Macrotasks
// Parallel vs Sequential


//// Why Asynchronous Programming Exists
  // js is a single threaded language means it runs one task at a time 
  // if we have to perform some time taking actions (like db query or api calls ) sync than our app got freezed
  // to handle this and maintain we use non blocking async execution


////Event Loop(core fundamentals)
   // there are some core components(call stack,web Api/Node Apis,callback Queue(macrotask queue),microtask queue,event loop)

   // step 1-all sync operation is first started executing in call stack and all async operation move in queue
   //step 2- when call stack gets empty it checks  que first if there is anything there than event loop move it in call stack till que is not empty; 

   let a=10;
      console.log(a)
   const ans=setTimeout(()=>{
        console.log("hello");
   },0)
   let b=20;
   console.log(b);

   //output
     //10
     //20
     //hello (it comes after 20 because it executes after call stack get empty )




   ////Callbacks(A function is passed  inside another function to run later)
     
   function fetch(callback){
     setTimeout(()=>{
          callback((a,b)=>a+b);
     },1000);
   }

   fetch((data)=>{
    console.log(data(10,20));
   });
      
   //in callbacks there is a problem that when we have to call so many callbacks than it hard to read and maintain and it also known as callback hell

  //here is example of callback hell

  //  verifyUsers(userId,(err,user)=>{
  //       if(err) return "user not found"
        
  //       getOrders(user,(err,orders)=>{
  //         if(err) return "somethings went wrong";

  //         getShipingStatus(orders[0],(err,status)=>{
  //           if(err) return "somethings went wrong";
  //            sendEmail(status,(err,result)=>{
  //             if(err) return "somethings went wrong";
  //               console.log("success",result);
  //            })
  //         })
  //       })

  //  })


   //to overcome this challanges Promise come

   ////Promise(it is a object which is available in future)
     //there is three stage of promise (pending,resolved and rejected);

     //example of simple promise

     function fetchdata(){
      return new Promise((res,rej)=>{
        setTimeout(()=>{
           res("data fetched");
        },2000);
      })
     };

     fetchdata().then((data)=>console.log(data)).catch((err)=>console.log(err));

     //promise chaining better than callback but chaining can grow hugely

     //example of chaining
        
    // getUsers(id).
    // then(user=>getOrders(userId))
    // .then(order=>console.log(order))
    // .catch(err=>console.log(err));

    //in this way chaining can grow 

    //to over come this promise chaining a modern and efficent way of wrriting code that is async await comes in a picture

    ////async ,await it makes asynchronus task looks like synchronus it is easy to maintain and readabilty is also easy

    //example of async/await
       
    async function getUserOrders(){
      try {
        const user=await getUsers(id);
        const order=await getOrders(user.id);

        return order;
        
      } catch (error) {
         console.log(error)
      }
    }
  
  

   
  