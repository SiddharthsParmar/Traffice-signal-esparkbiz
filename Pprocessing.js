
async function Prog(){

const arr = [1,2,1,3,2,5,2,3,5,2,,2,5,45,45,54,54,54,5,45,21,2,4,25,6323,23,21];
async function parallel(arr, fn, threads = 2) {
  const result = [];
  while (arr.length) {
    const res = await Promise.all(arr.splice(0, threads).map(x => fn(x)));
    result.push(res);
  }
}
  

    
    const ParrellelFunction =(v)=>{
        
        new Promise((resolve , rej)=>{
            setInterval(()=>{
                console.log("executing",v);
                resolve(v*v)
            },3000)
        })
    }
    const thread = 5;
    const res = await parallel(arr , ParrellelFunction , thread);
}

Prog();






