let prevX, prevY;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255);
  strokeWeight(8);   
  stroke(30, 100, 200); // brush color (blue)
  strokeCap(ROUND);  
  prevX = mouseX;
  prevY = mouseY;
}

function draw() {
  if (mouseIsPressed) {
    line(prevX, prevY, mouseX, mouseY); // smooth continuous stroke
  }
  prevX = mouseX;
  prevY = mouseY;
}