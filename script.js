/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;

/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400,400);
  print(width);

  //sets the background color
  background(255,249,226); 
}

/* DRAW LOOP REPEATS */
function draw() {
  angleMode(DEGREES);
  rectMode(CENTER);
  //face
 // stroke(0);
 // strokeWeight(2);
  fill(253,242,230);
ellipse(width/2,height/2,175,200);

  //EYES interaction
  if(mouseIsPressed){
    //eyes closed
    fill(0);
    ellipse(170, 170, eyeWidth, eyeHeight/8);
    ellipse(230, 170, eyeWidth, eyeHeight/8);

    //pupils closed
    ellipse(170, 170, pupilWidth, pupilHeight/8);
    ellipse(230, 170, pupilWidth, pupilHeight/8);

    //mouth closed
     arc(200, 230, 50, 50/8, 0, 180);
  }
  else{
    //eyes opened
    fill('#fdffff');
    ellipse(170, 170, eyeWidth, eyeHeight);
    ellipse(230, 170, eyeWidth, eyeHeight);

    //pupils opened
    fill(0);
    ellipse(170, 170, pupilWidth, pupilHeight);
    ellipse(230, 170, pupilWidth, pupilHeight);

    //mouth opened
    fill('#ea9999ff');
    arc(200, 230, 50, 50, 0, 180);
  }

  //nose 
  fill('#cca4ba');
  triangle(190,220, 200,200, 210, 220);

  //txt
  fill(0);
  textSize(15);
  text('"The Journey\n is tough but\n You are tougher."\n- Ashmita',20,20 )

  //interaction txt
  fill(0);
  textSize(15);
  text("Click to see\n me blink", 160,370 )

  // hair
  fill(0);
  arc(200,80,120,100,0,180);
  arc(150,80,120,100,0,180);
  arc(250,80,120,100,0,180);
  rect(100,250,60,260);
  rect(300,250,60,260);
  fill('#d777b7');
  ellipse(150,210,30,20);
  ellipse(250,210,30,20);
  
}