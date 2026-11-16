let x = [30,30,30]
let y0 = 50
let step = 60
let finish = 560
let exp = [false,false,false]
let win = -1

function setup(){
  createCanvas(600, y0 + step * x.length + 20)
}

function draw(){
  background(240)
  line(finish,0,finish,height)
  for(let i=0;i<x.length;i++){
    let y = y0 + step * i
    if(win===-1){
      if(x[i]<finish) x[i]+=random(1,3)
      if(x[i]>=finish && win===-1) win = i
    }
    if(i===win) {
      fill(46,204,113)
    } else {
      fill(52,152,219)
    }
    let d = exp[i] ? 44 : 24
    circle(x[i], y, d)
  }
}

function mousePressed(){
  for(let i=0;i<x.length;i++){
    let y = y0 + step * i
    let r = (exp[i] ? 44 : 24)/2
    if(dist(mouseX, mouseY, x[i], y) <= r){
      exp[i] = !exp[i]
      break
    }
  }
}