// res is for response and rec is for checking the request sent by the client!

const http=require(`http`)

const server=http.createServer((req,res)=>{
  if(req.url==='/'){
    res.end(`Welcome to our page!`)
  }
  if(req.url===`/about`){
    res.end(`this is our about section`)
  }
 res.end(`
    <h1>Oops!</h1>
    <p>we cant find the page<p>
    <a href="/" >Back home </a>`

 )
})

server.listen(5000)