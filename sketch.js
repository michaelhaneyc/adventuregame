let gameState = "start";

let playerItem = "";
let bonus = 0;
let statType = "";

let diceRoll = 0;
let requiredRoll = 0;

// Dice animation
let rollState = "idle";
let rollTimer = 0;
let shownNumber = 1;
let rawRoll = 0;
let rollBonus = 0;

let shipwreckImg;
let mountainImg;
let yetiImg;

let spookyWind;

const TEXT_MAIN = [225, 240, 255];

function textBox(y, h, x = 40, w = 720) {
  push();
  noStroke();
  fill(0, 0, 0, 150);
  rect(x, y, w, h, 14);
  pop();
}

function drawDice(x, y) {
  let label = "?"; // the die shows a question mark before you roll

  if (rollState === "rolling") {
    label = shownNumber;
    x = x + random(-6, 6); // shakes baby
    y = y + random(-6, 6);
  }
  if (rollState === "result") {
    label = rawRoll;
  }

  push();

  // d20 body ody ody ody
  fill(40, 90, 160);
  stroke(...TEXT_MAIN);
  strokeWeight(3);
  beginShape();
  vertex(x, y - 50);
  vertex(x + 43, y - 25);
  vertex(x + 43, y + 25);
  vertex(x, y + 50);
  vertex(x - 43, y + 25);
  vertex(x - 43, y - 25);
  endShape(CLOSE);

  // inner triangle thingy
  strokeWeight(2);
  fill(60, 120, 200);
  triangle(x, y - 28, x + 24, y + 14, x - 24, y + 14);

  // lines from the triangle to the corners
  line(x, y - 28, x, y - 50);
  line(x + 24, y + 14, x + 43, y + 25);
  line(x - 24, y + 14, x - 43, y + 25);

  // show me da number
  noStroke();
  fill(...TEXT_MAIN);
  textAlign(CENTER, CENTER);
  textSize(24);
  text(label, x, y);

  // final verdict
  if (rollState === "result") {
    textBox(y + 66, 56, x - 70, 140);

    fill(...TEXT_MAIN);
    textSize(16);
    if (rollBonus > 0) {
      text(rawRoll + " + " + rollBonus + " = " + diceRoll, x, y + 80);
    } else {
      text("You rolled " + diceRoll, x, y + 80);
    }

    textSize(20);
    if (diceRoll >= requiredRoll) {
      fill(90, 220, 120); // green
      text("SUCCESS", x, y + 108);
    } else {
      fill(235, 80, 80); // red
      text("FAILURE", x, y + 108);
    }
  }

  pop();
}

async function setup() {
  createCanvas(800, 600);
  textFont("Georgia");
  shipwreckImg = await loadImage("images/shipwreck.jpeg");
  mountainImg = await loadImage("images/mountainpath.jpeg");
  yetiImg = await loadImage("images/yeti.jpeg");
  spookyWind = createAudio("audio/wind.mp3");
}

// ==========================================
// LOOPY
// ==========================================

function draw() {
  background(20, 30, 45);

  // dice: tumble for a moment, show the result, then move on
  if (rollState === "rolling") {
    rollTimer++;
    if (rollTimer % 5 === 0) {
      shownNumber = floor(random(20)) + 1; // flicker a random number
    }
    if (rollTimer > 75) {
      rollState = "result";
      rollTimer = 0;
    }
  } else if (rollState === "result") {
    rollTimer++;
    if (rollTimer > 150) {
      rollState = "idle";
      if (diceRoll >= requiredRoll) {
        gameState = "success";
      } else {
        gameState = "failure";
      }
    }
  }

  fill(...TEXT_MAIN);
  textAlign(CENTER);

  // game states
  if (gameState === "start") {
    startScreen();
  } else if (gameState === "itemChoice") {
    itemChoiceScreen();
  } else if (gameState === "pathChoice") {
    pathChoiceScreen();
  } else if (gameState === "caveChoice") {
    caveChoiceScreen();
  } else if (gameState === "caveFight") {
    caveFight();
  } else if (gameState === "caveAmbush") {
    caveAmbush();
  } else if (gameState === "hillChoice") {
    hillChoiceScreen();
  } else if (gameState === "rockSlide") {
    rockSlide();
  } else if (gameState === "ritual") {
    ritualSite();
  } else if (gameState === "success") {
    successScreen();
  } else if (gameState === "failure") {
    failureScreen();
  }
}

// ==========================================
// START
// ==========================================

function startScreen() {
  image(shipwreckImg, 0, 0, 800, 600);
  textBox(30, 350);
  // Title
  textSize(42);
  text("Frostbound", width / 2, 70);

  textSize(20);
  text(
    "Your ship, the Sapphire Albatross, has crash landed on a small island",
    width / 2,
    150
  );

  text(
    "off the coast of Svalbard. Damage to the ship is minimal.",
    width / 2,
    180
  );

  text(
    "You are the company scout, and the captain wants you to survey the island.",
    width / 2,
    230
  );

  text(
    "The rest of the crew is going to make camp and work on ship repairs.",
    width / 2,
    260
  );

  textSize(18);
  text("Press ENTER to begin your adventure.", width / 2, 350);
}

// ==========================================
// ITEM CHOICE
// ==========================================

function itemChoiceScreen() {
  background(92, 60, 34); // brown wood color

  // dark lines between the planks
  stroke(35, 22, 12);
  strokeWeight(3);
  line(0, 100, 800, 100);
  line(0, 200, 800, 200);
  line(0, 300, 800, 300);
  line(0, 400, 800, 400);
  line(0, 500, 800, 500);

  // thin wood grain lines
  stroke(70, 45, 25);
  strokeWeight(1);
  line(0, 50, 800, 50);
  line(0, 150, 800, 150);
  line(0, 250, 800, 250);
  line(0, 350, 800, 350);
  line(0, 450, 800, 450);
  line(0, 550, 800, 550);

  noStroke();

  textBox(25, 40); // heading
  textBox(212, 90); // item choices

  textAlign(CENTER, CENTER);
  fill(...TEXT_MAIN);
  textSize(22);
  text("Take one item before setting out!", width / 2, 45);

  // ===== TORCH =====

  // handle (tan rectangle)
  fill(170, 115, 65);
  rect(290, 130, 20, 80);

  // outer flame (orange triangle)
  fill(255, 120, 20);
  triangle(275, 130, 325, 130, 300, 70);

  // inner flame (yellow triangle)
  fill(255, 220, 80);
  triangle(285, 130, 315, 130, 300, 95);

  // ===== PICKAXE =====

  // handle (tan rectangle)
  fill(170, 115, 65);
  rect(495, 90, 10, 120);

  // head (gray bar with a pointed tip on each end)
  fill(150, 160, 170);
  rect(455, 90, 90, 14);
  triangle(455, 90, 455, 104, 435, 97);
  triangle(545, 90, 545, 104, 565, 97);

  // =========================
  // ITEM CHOICES
  // =========================

  fill(...TEXT_MAIN);
  textAlign(CENTER, CENTER);
  textSize(20);

  text("T — I'll take the torch. It'll be dark soon.", width / 2, 235);

  text("P — This pickaxe will come in handy!", width / 2, 280);
}

// ==========================================
// PATH CHOICE
// ==========================================

function pathChoiceScreen() {
  image(mountainImg, 0, 0, 800, 600);
  textBox(95, 300);

  fill(...TEXT_MAIN);
  textSize(21);
  text("You set off across the frozen island.", width / 2, 130);

  text("Eventually, you find a divergent path.", width / 2, 165);

  textSize(18);

  text("LEFT — One path leads towards a cave.", width / 2, 240);

  text("RIGHT — One path leads towards higher ground.", width / 2, 290);

  text("Press L for Left or R for Right.", width / 2, 370);
}

// ==========================================
// CAVE CHOICE
// ==========================================

function caveChoiceScreen() {
  noStroke();

  // sky
  background(155, 184, 211);

  // snowy ground
  fill(220, 235, 245);
  rect(0, 500, 800, 100);

  // rock mound
  fill(70, 75, 90);
  arc(400, 500, 560, 300, PI, TWO_PI);

  // cave opening
  fill(10, 12, 18);
  arc(400, 500, 180, 200, PI, TWO_PI);

  textBox(105, 260);

  fill(...TEXT_MAIN);
  textSize(21);

  text("You follow the path toward the cave,", width / 2, 140);

  text("it smells of old fur and rotten meat.", width / 2, 180);

  text("Do you enter?", width / 2, 240);

  textSize(18);

  text("Y — Enter the cave", width / 2, 300);
  text("N — Turn around", width / 2, 340);
}

// ==========================================
// CAVE FIGHT
// ==========================================

function caveFight() {
  image(yetiImg, 0, 0, 800, 600);
  textBox(375, 190);

  textSize(22);
  text("As you enter the cave a massive yeti roars!", width / 2, 405);
  text("Before you can run, it charges at you!", width / 2, 445);

  textSize(18);
  text("You must roll 10 or higher to fight it off.", width / 2, 495);
  text("Press ENTER to roll the dice.", width / 2, 535);

  drawDice(700, 200); // the d20
}

// ==========================================
// CAVE AMBUSH
// ==========================================

function caveAmbush() {
  image(yetiImg, 0, 0, 800, 600);
  textBox(370, 215);

  textSize(21);
  text("You decide not to enter the cave.", width / 2, 395);
  text("As you turn away, something moves behind you...", width / 2, 428);
  text("THE YETI AMBUSHES YOU!", width / 2, 466);

  textSize(18);
  text("You must roll 12 or higher to survive.", width / 2, 505);
  text("Press ENTER to roll.", width / 2, 561);

  drawDice(700, 200); // the d20
}

// ==========================================
// HILL
// ==========================================

function hillChoiceScreen() {
  noStroke();

  // night sky
  background(15, 20, 40);

  // stars
  fill(255);
  circle(90, 40, 3);
  circle(200, 70, 3);
  circle(330, 30, 3);
  circle(470, 55, 3);
  circle(600, 35, 3);
  circle(700, 75, 3);
  circle(760, 30, 3);

  // snowy hill
  fill(210, 225, 240);
  arc(400, 620, 1000, 240, PI, TWO_PI);

  // fire glow
  fill(255, 140, 20, 60);
  circle(400, 520, 330);

  // big red outer flame
  fill(230, 60, 10);
  triangle(279, 545, 521, 545, 400, 406);

  // left and right side flames
  fill(255, 100, 15);
  triangle(279, 545, 367, 545, 290, 435);
  triangle(433, 545, 521, 545, 510, 435);

  // orange middle flame
  fill(255, 150, 20);
  triangle(316, 545, 484, 545, 400, 435);

  // yellow inner flame
  fill(255, 215, 70);
  triangle(352, 545, 448, 545, 400, 468);

  // bright core
  fill(255, 245, 170);
  triangle(378, 545, 422, 545, 400, 494);

  // text box and text
  textBox(105, 300);
  fill(...TEXT_MAIN);
  textSize(21);

  text("You climb the hill toward higher ground.", width / 2, 140);

  text("From the top, you look back toward the crash site.", width / 2, 180);

  text("A fire is blazing in the distance.", width / 2, 220);

  textSize(18);

  text("Do you return to your crew or continue forward?", width / 2, 290);

  text("R — Return to the crew", width / 2, 340);
  text("C — Continue forward", width / 2, 380);
}

// ==========================================
// ROCK SLIDE
// ==========================================

function rockSlide() {
  noStroke();

  // dusky sky
  background(60, 50, 70);

  // mountain: lit left side, darker right side
  fill(120, 125, 135);
  triangle(0, 600, 400, 60, 400, 600);
  fill(90, 95, 105);
  triangle(400, 60, 800, 600, 400, 600);

  // snowy peak
  fill(235, 245, 255);
  triangle(400, 60, 365, 115, 435, 115);

  // boulders on the left slope: circle(x, y, size)
  fill(60, 60, 68);
  circle(150, 430, 40);
  circle(105, 500, 55);
  circle(175, 520, 35);
  circle(60, 560, 45);

  // boulders on the right slope
  circle(650, 430, 40);
  circle(695, 500, 55);
  circle(625, 520, 35);
  circle(740, 560, 45);

  // rocks falling through the air
  circle(330, 70, 20);
  circle(470, 95, 26);
  circle(250, 150, 24);
  circle(560, 140, 18);

  // text box and text
  textBox(105, 310, 190, 420);
  fill(...TEXT_MAIN);
  textSize(21);

  text("You turn back toward the crash site.", width / 2, 140);

  text("Suddenly, the mountain begins to shake!", width / 2, 180);

  text("ROCK SLIDE!", width / 2, 230);

  textSize(18);

  text("Roll 12 or higher to survive.", width / 2, 290);

  text("Your pickaxe gives you +3 to the roll.", width / 2, 330);

  text("Press ENTER to roll.", width / 2, 390);

  drawDice(700, 200); // the d20
}

// ==========================================
// RITUAL SITE
// ==========================================

function ritualSite() {
  textBox(105, 340);
  textSize(21);

  text("You continue following the mysterious path.", width / 2, 140);

  text("You discover an ancient ritual site.", width / 2, 180);

  text(
    "At its center stands a massive totem surrounded by fire.",
    width / 2,
    220
  );

  text("The totem depicts a gigantic YETI.", width / 2, 260);

  textSize(18);

  text("You stare into its eyes...", width / 2, 320);

  text("Everything goes black...", width / 2, 350);

  text(
    "You awake up as The Sapphire Albatross crashes into thick ice.",
    width / 2,
    380
  );

  text("Press ENTER to continue.", width / 2, 420);
}

// ==========================================
// SUCCESS
// ==========================================

function successScreen() {
  textBox(105, 275);
  textSize(26);

  text("YOU SURVIVED!", width / 2, 150);

  textSize(20);

  text("You return to the crew and warn them", width / 2, 220);

  text("about the monstrous creatures on the island.", width / 2, 255);

  textSize(18);

  text("Press ENTER to restart the adventure.", width / 2, 350);
}

// ==========================================
// FAILURE
// ==========================================

function failureScreen() {
  textBox(105, 275);
  textSize(30);

  text("YOU DIED", width / 2, 160);

  textSize(20);

  text("The frozen island claims another victim.", width / 2, 230);

  text("Your crew never discovers what happened,", width / 2, 265);

  text("and you never discover what happened to the crew.", width / 2, 300);

  textSize(18);

  text("Press ENTER to try again.", width / 2, 350);
}

// ==========================================
// KEYBOARD CONTROLS
// ==========================================

function keyPressed() {
  // Start game
  if (gameState === "start" && key === ENTER) {
    gameState = "itemChoice";
    spookyWind.loop();
  }

  // Item selection
  else if (gameState === "itemChoice") {
    if (key === "t" || key === "T") {
      playerItem = "torch";
      bonus = 3;
      statType = "navigation";
      gameState = "pathChoice";
    } else if (key === "p" || key === "P") {
      playerItem = "pickaxe";
      bonus = 3;
      statType = "survival";
      gameState = "pathChoice";
    }
  }

  // Path selection
  else if (gameState === "pathChoice") {
    if (key === "l" || key === "L") {
      gameState = "caveChoice";
    } else if (key === "r" || key === "R") {
      gameState = "hillChoice";
    }
  }

  // Cave decision
  else if (gameState === "caveChoice") {
    if (key === "y" || key === "Y") {
      gameState = "caveFight";
    } else if (key === "n" || key === "N") {
      gameState = "caveAmbush";
    }
  }

  // Cave fight
  else if (gameState === "caveFight") {
    if (key === ENTER) {
      rollDice(10, "caveFight");
    }
  }

  // Cave ambush
  else if (gameState === "caveAmbush") {
    if (key === ENTER) {
      rollDice(12, "caveAmbush");
    }
  }

  // Hill choice
  else if (gameState === "hillChoice") {
    if (key === "r" || key === "R") {
      gameState = "rockSlide";
    } else if (key === "c" || key === "C") {
      gameState = "ritual";
    }
  }

  // Rock slide
  else if (gameState === "rockSlide") {
    if (key === ENTER) {
      rollDice(12, "rockSlide");
    }
  }

  // Ritual ending
  else if (gameState === "ritual") {
    if (key === ENTER) {
      gameState = "start";
    }
  }

  // Restart after success/failure
  else if (
    (gameState === "success" || gameState === "failure") &&
    key === ENTER
  ) {
    resetGame();
  }
}

// ==========================================
// DICE ROLL FUNCTION
// ==========================================

function rollDice(target, location) {
  // ignore extra ENTER presses while the die is already rolling
  if (rollState !== "idle") {
    return;
  }

  requiredRoll = target;

  // Generate a random number between 1 and 20
  rawRoll = floor(random(20)) + 1;

  // Work out the item bonus
  rollBonus = 0;

  if (location === "caveFight" && playerItem === "pickaxe") {
    rollBonus = 3;
  }

  if (location === "caveAmbush" && playerItem === "torch") {
    rollBonus = 3;
  }

  if (location === "rockSlide" && playerItem === "pickaxe") {
    rollBonus = 3;
  }

  diceRoll = rawRoll + rollBonus;

  // start the animation (draw() handles the rest)
  rollState = "rolling";
  rollTimer = 0;
}

// ==========================================
// RESET FUNCTION
// ==========================================

function resetGame() {
  gameState = "start";

  playerItem = "";
  bonus = 0;
  statType = "";

  diceRoll = 0;
  requiredRoll = 0;

  rollState = "idle";
  rollTimer = 0;
  rawRoll = 0;
  rollBonus = 0;
}
