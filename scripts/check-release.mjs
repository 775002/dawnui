import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const expected=process.argv[2] || execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
assert.match(expected,/^[a-f0-9]{40}$/);
for(const [service,host] of [['dawnui-site','dawnui'],['dawnui-mcp','mcp']]){
 const url='https://'+host+'.csuyincs.dpdns.org/version.json?commit='+expected;
 const response=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(15000)});
 assert.equal(response.status,200,url);
 const actual=await response.json();
 console.log(service,actual.commit);
 assert.deepEqual(actual,{service,commit:expected});
}
