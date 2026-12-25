import {readFileSync} from "node:fs"
import {setTimeout as delay} from "node:timers/promises"
const base="https://drewsephski.github.io/cold-bore/"
for(const name of ["index.html","game.js","style.css","sierra.glb","kit06.glb.gz"]){
 const bytes=readFileSync("docs/"+name)
 for(let attempt=1;attempt<=8;attempt++){
 const response=await fetch(base+name+"?check=sierra"+attempt)
 const actual=Buffer.from(await response.arrayBuffer())
 if(response.ok&&actual.equals(bytes)){
 console.log("Release matches",name,actual.length)
 break
 }
 if(attempt===8)throw Error("Release mismatch "+name+" "+response.status)
 await delay(5000)
 }
}
