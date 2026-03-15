const canvas=document.getElementById("tetris")
const context=canvas.getContext("2d")

const next1Canvas=document.getElementById("next1")
const next2Canvas=document.getElementById("next2")

const next1Ctx=next1Canvas.getContext("2d")
const next2Ctx=next2Canvas.getContext("2d")

context.scale(20,20)
next1Ctx.scale(20,20)
next2Ctx.scale(20,20)

const score表示=document.getElementById("score")
const speed選択=document.getElementById("speed")

const arena=作るマトリックス(12,20)

const 色=[
null,
"cyan",
"blue",
"orange",
"yellow",
"green",
"purple",
"red",
"white"
]

const ブロック=[

[
[０,０,０,０,０],
[０,１,１,１,１],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,２,０,０,０],
[０,２,２,２,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,０,０,３,０],
[０,３,３,３,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,４,４,０,０],
[０,４,４,０,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,０,５,５,０],
[０,５,５,０,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,６,０,０,０],
[０,６,６,６,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,７,７,０,０],
[０,０,７,７,０],
[０,０,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
],

[
[０,８,０,０,０],
[８,８,８,０,０],
[０,８,０,０,０],
[０,０,０,０,０],
[０,０,０,０,０]
]

]

const プレイヤー={
位置:{x:0,y:0},
形:null,
スコア:0
}

let next1
let next2

let 落下カウンター=0
let 落下速度=1000
let 前時間=0
let 動作中=false


function 作るマトリックス(w,h){

const matrix=[]

while(h--){
matrix.push(new Array(w).fill(0))
}

return matrix

}


function 描画ブロック(matrix,offset,ctx){

matrix.forEach((row,y)=>{

row.forEach((value,x)=>{

if(value!==0){

ctx.fillStyle=色[value]
ctx.fillRect(x+offset.x,y+offset.y,1,1)

}

})

})

}


function 描画(){

context.fillStyle="#000"
context.fillRect(0,0,canvas.width,canvas.height)

描画ブロック(arena,{x:0,y:0},context)
描画ブロック(プレイヤー.形,プレイヤー.位置,context)

next1Ctx.clearRect(0,0,80,80)
next2Ctx.clearRect(0,0,80,80)

描画ブロック(next1,{x:1,y:1},next1Ctx)
描画ブロック(next2,{x:1,y:1},next2Ctx)

}


function 合体(arena,player){

player.形.forEach((row,y)=>{

row.forEach((value,x)=>{

if(value!==0){

arena[y+player.位置.y][x+player.位置.x]=value

}

})

})

}


function 当たり判定(arena,player){

const m=player.形
const o=player.位置

for(let y=0;y<m.length;y++){

for(let x=0;x<m[y].length;x++){

if(m[y][x]!==0 &&
(arena[y+o.y] &&
arena[y+o.y][x+o.x])!==0){

return true

}

}

}

return false

}


function ライン消し(){

for(let y=arena.length-1;y>0;y--){

if(arena[y].every(v=>v!==0)){

arena.splice(y,1)
arena.unshift(new Array(12).fill(0))

プレイヤー.スコア+=10

}

}

score表示.innerText=プレイヤー.スコア

}


function ランダムブロック(){

return JSON.parse(JSON.stringify(
ブロック[Math.floor(Math.random()*ブロック.length)]
))

}


function プレイヤー初期(){

プレイヤー.形=next1

next1=next2
next2=ランダムブロック()

プレイヤー.位置.y=0
プレイヤー.位置.x=(arena[0].length/2|0)-(プレイヤー.形[0].length/2|0)

if(当たり判定(arena,プレイヤー)){

alert("ゲームオーバー")
動作中=false

}

}


function 落下(){

プレイヤー.位置.y++

if(当たり判定(arena,プレイヤー)){

プレイヤー.位置.y--

合体(arena,プレイヤー)

ライン消し()

プレイヤー初期()

}

落下カウンター=0

}


/* ハードドロップ */

function ハードドロップ(){

while(!当たり判定(arena,プレイヤー)){

プレイヤー.位置.y++

}

プレイヤー.位置.y--

合体(arena,プレイヤー)

ライン消し()

プレイヤー初期()

}


function 移動(dir){

プレイヤー.位置.x+=dir

if(当たり判定(arena,プレイヤー)){

プレイヤー.位置.x-=dir

}

}


function 回転(matrix){

for(let y=0;y<matrix.length;y++){

for(let x=0;x<y;x++){

[matrix[x][y],matrix[y][x]]=[matrix[y][x],matrix[x][y]]

}

}

matrix.forEach(row=>row.reverse())

}


function 更新(time=0){

if(!動作中)return

const delta=time-前時間
前時間=time

落下カウンター+=delta

if(落下カウンター>落下速度){

落下()

}

描画()

requestAnimationFrame(更新)

}


function スタート(){

arena.forEach(row=>row.fill(0))

プレイヤー.スコア=0
score表示.innerText=0

落下速度=parseInt(speed選択.value)

next1=ランダムブロック()
next2=ランダムブロック()

プレイヤー初期()

動作中=true

更新()

}


document.addEventListener("keydown",event=>{

if(!動作中)return

if(event.key==="ArrowLeft")移動(-1)
if(event.key==="ArrowRight")移動(1)
if(event.key==="ArrowDown")落下()
if(event.key==="ArrowUp")ハードドロップ()

})


document.getElementById("left").onclick=()=>移動(-1)
document.getElementById("right").onclick=()=>移動(1)
document.getElementById("down").onclick=()=>落下()
document.getElementById("rotate").onclick=()=>回転(プレイヤー.形)
document.getElementById("drop").onclick=()=>ハードドロップ()

document.getElementById("start").onclick=スタート
document.getElementById("stop").onclick=()=>動作中=false