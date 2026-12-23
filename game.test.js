const test=require('node:test'), assert=require('node:assert/strict')
const vm=require('node:vm'), fs=require('node:fs')
const script=fs.readFileSync(process.env.PORTAL?'dist/portal/index.html':'index.html','utf8').split('<script>')[1].split('</script>')[0]
function game(storage={}){
 const buttons=[{style:{}},{style:{}},{style:{}}], els={}
 function el(key){return els[key]??={style:{},getContext:()=>new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})}),
 querySelector:el,replaceChildren(){this.children=[]},append(b){this.children.push(b)},
 showModal(){this.open=true},close(){this.open=false}}}
 const context=vm.createContext({document:{querySelector:el,querySelectorAll:()=>buttons,createElement:()=>({})},
 localStorage:{getItem:()=>storage.value,setItem:(k,v)=>storage.value=v},performance,requestAnimationFrame(){},window:{}})
 const run=s=>vm.runInContext(s,context)
 run(script)
 return run
}
test('clear, build and reload',()=>{
 const storage={},run=game(storage)
 run('while(!modal.open){route(exits.indexOf(queue[0]));finish()}')
 assert.equal(run('save.coins'),70)
 run("modal.querySelector('div').children[0].onclick();shop();modal.querySelector('div').children[0].onclick()")
 assert.equal(game(storage)('JSON.stringify([save.stage,save.built,save.coins])'),'[2,1,20]')
})
test('timeout, wrong exits and retry',()=>{
 const run=game()
 run('running=true;left=1;frame(previous+20);finish()')
 assert.equal(run('lives'),2)
 run('while(lives){route(exits.findIndex(k=>k!==queue[0]));finish()}')
 assert.equal(run('modal.open'),true)
 run("modal.querySelector('div').children[0].onclick()")
 assert.equal(run('lives'),3)
})
test('rotation and pause',()=>{
 const run=game()
 run('save.stage=3;reset();const old=exits[0];for(let i=0;i<4;i++){traffic=1200;route(exits.indexOf(queue[0]));finish()}pause();frame(previous+80)')
 assert.equal(run('old!==exits[0] && left===limit'),true)
})

test('daily pays once per UTC day',()=>{
 const run=game()
 for(let n=0;n<2;n++)run('modal.close();reset(true);while(!modal.open){route(exits.indexOf(queue[0]));finish()}')
 assert.equal(run('save.coins'),100)
 assert.equal(run('save.stage'),1)
})

if(!process.env.PORTAL)test('revive requires a rewarded result and cannot repeat',async()=>{
 const run=game()
 run('lives=0;gameOver()')
 assert.equal(run("modal.querySelector('div').children.length"),2)
 await run("modal.close();window.showRewardedAd=async()=>true;gameOver();modal.querySelector('div').children[0].onclick()")
 assert.equal(run('lives'),1)
 run('lives=0;gameOver()')
 assert.equal(run("modal.querySelector('div').children.length"),2)
})

test('red light stops a car and freeze protects timer',()=>{
 const run=game()
 run("save.stage=2;reset();count=2;running=true;red=queue[0];route(exits.indexOf(red))")
 assert.equal(run("flight"),null)
 run("$('#boost').onclick();frame(previous+90)")
 assert.equal(run("left===limit"),true)
 run("traffic=1300;route(exits.indexOf(red));finish()")
 assert.equal(run("count"),3)
})
test('all maps render, Zen has no penalty and endless tracks best',()=>{
 const run=game()
 run("for(let i=0;i<10;i++)begin('Zen',i);route(-1);finish()")
 assert.equal(run('lives'),3)
 run("begin('Endless');route(exits.indexOf(queue[0]));finish()")
 assert.equal(run("save.record"),1)
})

test('Rush Hour serves selected lane, expires overdue cars and records score',()=>{
 const run=game()
 run("begin('Rush Hour');choose(2);route(2);finish()")
 assert.equal(run('lanes[2].length'),1)
 assert.equal(run('save.rush'),12)
 run("waits[1]=6990;rushTick(30)")
 assert.equal(run('lives'),2)
 run("begin('Campaign')")
 assert.equal(run('queue.length'),3)
})
test('contract rewards cannot be claimed twice',()=>{
 const run=game()
 run("save.deliveries=26;missions();modal.querySelector('div').children[0].onclick()")
 assert.equal(run('save.coins'),60)
 assert.ok(run("modal.querySelector('div').children[0].disabled"))
})

test('rush freeze and empty queues recover',()=>{
 const run=game()
 run("begin('Rush Hour');hold=200;waits[0]=300; rushTick(100)")
 assert.equal(run('waits[0]'),300)
 run("hold=0;lanes=[[],[],[]];syncLane();arrival=0;rushTick(50)")
 assert.equal(run('queue.length'),1)
})
test('old progress still loads and all lighting settings render',()=>{
 const run=game({value:JSON.stringify({stage:5,built:3,coins:227})})
 run('for(let i=0;i<3;i++){save.city=i;save.light=i;draw()}')
 assert.equal(run('save.coins+save.built+save.rush'),230)
})

test('invalid device saves recover safe map and economy values',()=>{
 const run=game({value:JSON.stringify({stage:-1,built:0,up:15,coins:-100,city:9})})
 assert.equal(run('save.stage===1 && save.up===0 && save.city===0 && save.coins===0'),true)
})
test('Rush Hour previews the next lane and rewards ten deliveries',()=>{
 const run=game()
 run("begin('Rush Hour');incoming=2;arrival=0;rushTick(20)")
 assert.equal(run('lanes[1][1]'),2)
 run("count=9;route(0);finish()")
 assert.equal(run('save.coins'),15)
})
