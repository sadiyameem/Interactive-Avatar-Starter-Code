/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;

/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400,400); 
  background(255,249,226); 
}

/* DRAW LOOP REPEATS */
function draw() {
  angleMode(DEGREES);
  rectMode(CENTER);

  //Face
  stroke(0);
  strokeWeight(2);
  fill(253,242,230);
  ellipse(width / 2,height / 2,175,200);
  
  //Eyes
  if (mouseIsPressed) {
    //Eyes closed
    fill(0);
    ellipse(170,170, eyeWidth, eyeHeight/8);
    ellipse(230, 170, eyeWidth, eyeHeight/8);
  }
  
  else {
    // Eyes open
    fill(255, 255, 255);
    ellipse(170, 170, eyeWidth, eyeHeight);
    ellipse(230, 170, eyeWidth, eyeHeight);
    fill(0);
    ellipse(170, 170, pupilWidth, pupilHeight);
    ellipse(230, 170, pupilWidth, pupilHeight);
  }
 
  //Mouth
  fill('pink');
  arc(200, 230, 50, 50, 0, 180);

  //Text
  textSize(15);
  text('We will customize this text \n text later on the \n project to reflect your avatar.', 200, 20);
  
  
  // Directions for mouse press
  textSize(12);
  fill(0);
  textAlign(RIGHT);
  text('Click to see me blink', width - 20, height - 20); 
 

}