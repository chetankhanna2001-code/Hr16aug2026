(async ()=>{
  try{
    const res = await fetch('http://localhost:4000/api/chat',{
      method:'POST',
      headers:{'content-type':'application/json'},
      body:JSON.stringify({message:'Hello',history:[]})
    });
    const j = await res.json();
    console.log(JSON.stringify(j));
  }catch(e){console.error('error',e)}
})();
