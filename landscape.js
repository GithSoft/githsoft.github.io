const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
let seed = 129
function random(n) {
  seed = (seed * 16807) % 2147483647
  return Math.floor(n * seed / 2147483647)
}
function box(x,y,w,h,color) {
  ctx.fillStyle = color
  ctx.fillRect(Math.floor(x),Math.floor(y),w,h)
}
function disc(x,y,r,color) {
  for(let i=-r;i<=r;i++) {
    const half = Math.floor(Math.sqrt(r*r-i*i))
    box(x-half,y+i,half*2+1,1,color)
  }
}
function cloud(x,y,size) {
  for(let i=0;i<size;i++) {
    const dx=random(size)
    const h=Math.floor(Math.sin(dx/size*Math.PI)*size/5)+random(4)
    box(x+dx,y-h,5,h,'#fffdf3')
  }
  box(x-6,y,size+17,2,'#fffdf3')
  box(x+6,y+4,size/2|0,1,'#fffdf3')
}
function pine(x,y,h,c,light) {
  box(x-1,y-h,2,h,c)
  for(let i=4;i<h-2;i++) {
    const w=Math.floor(i*.22*(.72+(i%7)/17))+random(2)
    box(x-w,y-h+i,2*w,1,c)
    box(x-w,y-h+i,random(w)+1,1,light)
  }
}
function ridge(points,color,shade,trees) {
  let noise=0
  for(let i=1;i<points.length;i++){
    const [x0,y0]=points[i-1], [x1,y1]=points[i]
    for(let x=x0;x<x1;x++){
      noise=noise*.85+random(3)-1
      const y=Math.floor(y0+(y1-y0)*(x-x0)/(x1-x0)+noise)
      box(x,y,1,180-y,color)
      if(y1>y0) box(x,y,1,random(9)+2,shade)
      if(trees && random(4)===0) pine(x,y+3,6+random(trees),color,shade)
    }
  }
}
const sky=ctx.createLinearGradient(0,0,0,130)
sky.addColorStop(0,'#ffe6bb')
sky.addColorStop(.62,'#ffcd96')
sky.addColorStop(1,'#fff0bb')
box(0,0,480,180,sky)
disc(303,76,34,'#ffba70')
disc(303,76,31,'#fff4b8')
for(const args of [[210,34,42],[242,67,45],[393,38,65],[334,56,31],[453,72,30],[296,88,60],[172,81,47]]) cloud(...args)
for(let i=0;i<44;i++) box(190+random(290),64+random(45),random(28),1,'#fff1ce80')
ridge([[90,107],[196,84],[232,102],[260,82],[302,109],[369,73],[395,88],[448,49],[480,72]],'#efa581','#f6bf8a')
ridge([[80,137],[200,96],[228,111],[248,105],[270,117],[325,93],[362,112],[439,75],[480,92]],'#ba8681','#d99680')
ridge([[90,149],[212,120],[244,128],[295,110],[330,125],[400,109],[480,81]],'#827688','#917e88',6)
box(165,130,260,50,'#ffce99')
for(let i=0;i<160;i++) box(176+random(220),130+random(49),random(19),1,random(2)?'#fff1b8':'#efa682')
ridge([[95,152],[196,116],[245,139],[271,151],[284,154]],'#526471','#63747a',12)
ridge([[326,145],[409,116],[480,103]],'#344e56','#486364',19)
for(let x=424;x<496;x+=6) pine(x,145,36+random(53),'#263f44','#365755')
for(let x=180;x<247;x+=8) pine(x,180,26+random(34),'#324c51','#48605b')
for(let x=190;x<480;x++){
  const y=Math.floor(185-48*Math.min(1,(x-190)/152)+3*Math.sin(x/23)+random(3))
  box(x,y,1,55,'#284342')
  box(x,y,1,8+random(19),'#507042')
  box(x,y,1,6+random(8),'#89a746')
  box(x,y,1,3+random(4),'#c9cb54')
  box(x,y,1,1+random(3),'#ffe37e')
}
const ink='#302a32'
function flower(x,y,c){
  box(x,y,1,5,'#355337')
  box(x-2,y+2,2,1,'#567a38')
  box(x-1,y-1,3,3,c)
  box(x,y,1,1,'#ffda67')
}
for(let i=0;i<120;i++){
  let x=280+random(200)
  flower(x,135+Math.max(0,340-x)*.32+random(43),['#ff7544','#fff8cc','#ffad31'][random(3)])
}
function rounded(x,y,w,h,r,c) {
  box(x+r,y,w-r*2,h,c)
  box(x,y+r,w,h-r*2,c)
  box(x+1,y+1,w-2,h-2,c)
}
function computer(){
  const ivory='#fff0c9',shadow='#c69474'
  rounded(336,140,81,6,3,'#475332')
  // Headband and the sunlit case
  rounded(342,65,58,40,4,ink)
  rounded(345,68,52,37,4,'#ff762b')
  rounded(349,71,44,35,4,ink)
  rounded(352,74,38,30,4,'#ffd399')
  rounded(342,78,59,52,4,ink)
  rounded(344,80,55,48,3,shadow)
  rounded(344,80,45,48,3,ivory)
  box(346,81,40,2,'#fffce1')
  box(345,125,42,3,'#e8c297')
  rounded(348,85,37,31,3,shadow)
  rounded(349,86,35,29,3,ink)
  rounded(351,88,31,25,3,'#254448')
  box(354,90,11,1,'#49726a')
  box(353,91,3,2,'#49726a')
  box(351,119,4,3,'#fa702c')
  box(369,119,14,2,ink)
  // Headphones
  for(const x of [337,390]){
    rounded(x,92,13,22,4,ink)
    rounded(x+2,94,9,18,3,'#ef5426')
    rounded(x+3,95,7,14,2,'#ff9236')
    box(x+4,96,4,2,'#ffcf6c')
  }
  box(402,96,2,14,ink)
  box(395,82,3,11,ink)
  box(392,116,1,7,ink)
  box(395,116,1,7,ink)
  rounded(348,129,47,8,2,ink)
  box(350,130,43,5,shadow)
  box(350,131,36,4,ivory)
  rounded(337,135,49,8,2,ink)
  box(339,136,45,5,ivory)
  for(let i=0;i<10;i++) box(341+i*4,137,3,2,shadow)
  rounded(390,137,12,6,2,ink)
  box(392,138,8,3,ivory)
}
computer()
for(const [x,y] of [[260,49],[271,44],[282,54],[415,60]]){
  box(x,y,2,1,ink)
  box(x+2,y+1,2,1,ink)
  box(x+4,y,2,1,ink)
}
const scene=ctx.getImageData(0,0,480,180)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function frame(time){
  ctx.putImageData(scene,0,0)
  const mint='#98ffbf'
  const blink=!motion.matches && time%4200>4020
  for(const x of [359,372]) box(x,97,3,blink?1:6,mint)
  box(364,107,6,1,mint)
  box(363,105,1,2,mint)
  box(370,105,1,2,mint)
  for(const [x,y] of [[323,84],[410,76],[420,89]]){
    const top=y+(motion.matches?0:Math.round(2*Math.sin(x+time/500)))
    box(x,top,1,6,ink)
    box(x,top,3,2,ink)
    box(x-2,top+5,3,2,ink)
  }
}
frame(0)
setInterval(()=>{if(!document.hidden && !motion.matches) frame(performance.now())},100)
