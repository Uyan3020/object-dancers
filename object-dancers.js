/*
  Check our the GOAL and the RULES of this exercise at the bottom of this file.
  
  After that, follow these steps before you start coding:

  1. rename the dancer class to reflect your name (line 35).
  2. adjust line 20 to reflect your dancer's name, too.
  3. run the code and see if a square (your dancer) appears on the canvas.
  4. start coding your dancer inside the class that has been prepared for you.
  5. have fun.
*/

let dancer;

function setup() {
  // no adjustments in the setup function needed...
  createCanvas(windowWidth, windowHeight);

  // ...except to adjust the dancer's name on the next line:
  dancer = new UyanDancer(width / 2, height / 2);
}

function draw() {
  // you don't need to make any adjustments inside the draw loop
  background(0);
  drawFloor(); // for reference only

  dancer.update();
  this.tilt = sin(this.phase) * 0.12;
  dancer.display();
  translate(0, this.bob);
  rotate(this.tilt);
}

// You only code inside this class.
// Start by giving the dancer your name, e.g. LeonDancer.
class UyanDancer {
  constructor(startX, startY) {
    this.blink = 0;
    this.tilt = 0;
    this.x = startX;
    this.y = startY;
this.phase = 0;
this.bob = 0;
this.armWave = 0;
  }
  update() {
 this.phase += 0.08;
this.bob = sin(this.phase) * 6;
this.armWave = sin(this.phase * 2) * 15;
this.blink = (frameCount % 120 < 8) ? 0.2 : 1;
  }
  display() {
    // the push and pop, along with the translate 
    // places your whole dancer object at this.x and this.y.
    // you may change its position on line 19 to see the effect.
    push();
    translate(this.x, this.y);

    // ******** //
    // ⬇️ draw your dancer from here ⬇️
// Character body
push();
translate(0, this.bob);

noStroke();
// Waving arms
push();
stroke(120, 95, 85);
strokeWeight(8);
strokeCap(ROUND);

// Left arm
line(-45, 5, -65, 15 + this.armWave);

// Right arm
line(45, 5, 65, 15 - this.armWave);

pop(); 

fill(120, 95, 85);
ellipse(-25, 48, 22, 15);
ellipse(25, 48, 22, 15);

fill(255, 220, 180);
ellipse(0, 0, 105, 115);

fill(40);
ellipse(-20, -10, 9, 12 * this.blink);
ellipse(20, -10, 9, 12 * this.blink);

fill(255, 140, 150);
ellipse(-32, 10, 15, 9);
ellipse(32, 10, 15, 9);

noFill();
stroke(60);
strokeWeight(2);
arc(0, 10, 18, 13, 0, PI);

// Cute little hair tuft
noStroke();
fill(100, 65, 50);
ellipse(0, -55, 28, 15);
ellipse(-9, -62, 13, 17);
ellipse(5, -65, 13, 17);

fill(255, 195, 70);
beginShape();
for (let i = 0; i < 10; i++) {
  let angle = TWO_PI / 10 * i - HALF_PI;
  let radius = i % 2 === 0 ? 11 : 5;
  vertex(35 + cos(angle) * radius, -48 + sin(angle) * radius);
}
endShape(CLOSE);

pop();



    // ⬆️ draw your dancer above ⬆️
    // ******** //

    // the next function draws a SQUARE and CROSS
    // to indicate the approximate size and the center point
    // of your dancer.
    // it is using "this" because this function, too, 
    // is a part if your Dancer object.
    // comment it out or delete it eventually.
    //this.drawReferenceShapes()

    pop();
  }
  drawReferenceShapes() {
    noFill();
    stroke(255, 0, 0);
    line(-5, 0, 5, 0);
    line(0, -5, 0, 5);
    stroke(255);
    rect(-100, -100, 200, 200);
    fill(255);
    stroke(0);
  }
}


/*
GOAL:
The goal is for you to write a class that produces a dancing being/creature/object/thing. In the next class, your dancer along with your peers' dancers will all dance in the same sketch that your instructor will put together. 

RULES:
For this to work you need to follow one rule: 
  - Only put relevant code into your dancer class; your dancer cannot depend on code outside of itself (like global variables or functions defined outside)
  - Your dancer must perform by means of the two essential methods: update and display. Don't add more methods that require to be called from outside (e.g. in the draw loop).
  - Your dancer will always be initialized receiving two arguments: 
    - startX (currently the horizontal center of the canvas)
    - startY (currently the vertical center of the canvas)
  beside these, please don't add more parameters into the constructor function 
  - lastly, to make sure our dancers will harmonize once on the same canvas, please don't make your dancer bigger than 200x200 pixels. 
*/