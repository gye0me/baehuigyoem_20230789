let pic;
function preload() {
  // pic = loadImage('pic.jpg'); // 686*386
  // pic1 = loadImage('pic1.jpg'); // 600*600
}

function setup() {
  
  createCanvas(1200, 700);
}

function draw() {
  if(mouseIsPressed === true)
  line(pmouseX, pmouseY, mouseX, mouseY);
//test
//ok
}
