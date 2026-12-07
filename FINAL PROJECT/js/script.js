
"use strict";
let lines = ["Hi user,",

    "I'm Stone.",

    "Not nice to meet you.",

    "At first glance you might think that I'm a villain.",

    "And I totally am.",

    "My mission is to kill 2 birds.",

    "I HATE them",

    "Donald and Jim. They somehow always seem to find their way back.",

    "And I always kill them again.",

    "But recently they seem to strategically locate themselves in places where I can't reach them both, ",

    "And they are getting better at it every time I kill them.",

    "And this INFURIATES ME.",

    "So I'm here to achieve 2 tasks in 1 action,",

    "I'm here to prove 2 points in 1 sentence,",

    "I'm here to kill 2 birds with 1 stone.",

    "Will you help me?"]


let levels = [
    {
        platforms: [
            { x: 250, y: 200, w: 500, h: 20 },],
        bird1: {
            x: 500,
            y: 255,
        },
        bird2: {
            x: 540,
            y: 155,
        },
        paper: { x: -400, y: 100 }
    },
    {

        platforms: [
            { x: 450, y: 300, w: 300, h: 20 },
            { x: 150, y: 200, w: 300, h: 20 },],
        bird1: {
            x: 500,
            y: 255,
        },
        bird2: {
            x: 50,
            y: 155,
        },
        paper: { x: 400, y: 100 }
    },
    {

        platforms: [
            { x: 150, y: 300, w: 500, h: 20 },
            { x: 450, y: 200, w: 20, h: 200 },],
        bird1: {
            x: 500,
            y: 255,
        },
        bird2: {
            x: 50,
            y: 155,
        },
        paper: { x: 400, y: 100 }
    },




]
let currentLevel = 0;

let stone = {
    x: -100,
    y: 150,
    size: 200,
    speed: 5,
    targetX: 300,
    state: "walking",
    standTimer: 60,
    talkTimer: 100,
    walkImg: undefined,
    standImg: undefined,
    talkImg: undefined,

};
let IGstone = {
    gravity: 0.09,
    ballImg: undefined,
    x: 100,
    y: 100,
    size: 60,
    velocity: {
        x: 1,
        y: -1.5
    },
    state: "neutral",
    tempx: 0,
    tempy: 0,
    angle: 0,
    orbit: 0,
    spin: 0
};




let birds = {
    bird1: {
        img: undefined,
        x: 500,
        y: 255,
        size: 70,
        hit: false
    },
    bird2: {
        img: undefined,
        x: 50,
        y: 155,
        size: 70,
        hit: false
    }
}
let paper = {
    float: 100,
    floatspeed: 0.2,
    img: undefined,
    x: 400,
    y: 100,
    size: 100,
    hit: false,
};
let wallplatforms = [
    { x: -10, y: -200, w: 40, h: 1200 },
    { x: 610, y: -200, w: 40, h: 1200 }
];
let platforms = [];
let backgroundImg;
let lineNumber = 0;
let gamestate = "menu";
let brightness = 255;

async function setup() {
    createCanvas(600, 400);
    noSmooth();
    stone.walkImg = await loadImage("assets/stonegif.gif");
    stone.standImg = await loadImage("assets/stoneimg.png");
    stone.talkImg = await loadImage("assets/talkingif.gif");
    IGstone.ballImg = await loadImage("assets/stoneball.png");
    birds.bird1.img = await loadImage("assets/bird1.png");
    birds.bird2.img = await loadImage("assets/bird2.png");
    paper.img = await loadImage("assets/paper.png");
    backgroundImg = await loadImage("assets/background.png");
    loadLevel(currentLevel);
}

function draw() {
    imageMode(CORNER);
    tint(70);
    image(backgroundImg, 0, 0, width, height);
    noTint();
    imageMode(CENTER);
    if (gamestate === "done") {
        drawWin();
    }
    if (gamestate === "play") {
        playGame();
    }
    if (gamestate === "menu") {
        drawMenu();
    }
    if (gamestate === "game") {
        drawGame();
    }
    if (gamestate === "lose") {
        drawLose();
    }

    if (random() < 0.05) { brightness = random(60, 150); }
    else { brightness = 255; }


}
function drawWin() {
    push()
    translate(300, 200);
    rotate(IGstone.orbit);
    translate(150, 0);
    rotate(IGstone.spin);
    IGstone.orbit = IGstone.orbit + 0.02;
    IGstone.spin = IGstone.spin + 0.05;
    image(IGstone.ballImg, 0, 0, 100, 100);

    pop()
    drawButton(300, 200, 200, 50, "YOU WIN");
    drawButton(300, 270, 200, 50, "Play Again");
}
function drawMenu() {
    drawButton(300, 200, 200, 50, "Start Game");
}
function drawLose() {

    paper.float = paper.float + paper.floatspeed;
    if (paper.float > 110 || paper.float < 90) {
        paper.floatspeed = paper.floatspeed * -1;
    }
    drawButton(300, 200, 200, 50, "YOU LOSE", 24, 255, 0, 0);
    image(paper.img, 300, paper.float, 100, 100);
    image(birds.bird1.img, 560, 390, 200, 200);
    image(birds.bird2.img, 20, 330, 200, 200);
}
function drawGame() {
    imageMode(CENTER);

    updateStone();
    drawStone();
    WRITE();
}
function loadLevel(level) {
    platforms = levels[level].platforms.concat(wallplatforms);
    birds.bird1.x = levels[level].bird1.x;
    birds.bird1.y = levels[level].bird1.y;
    birds.bird2.x = levels[level].bird2.x;
    birds.bird2.y = levels[level].bird2.y;
    paper.x = levels[level].paper.x;
    paper.y = levels[level].paper.y;
    reset();
}
function playGame() {
    imageMode(CENTER);
    for (let i = 0; i < platforms.length; i++) {
        drawPlatform(platforms[i]);
    }
    let img1 = IGstone.ballImg;
    push();
    translate(IGstone.x, IGstone.y);
    rotate(IGstone.angle);
    image(img1, 0, 0, IGstone.size, IGstone.size);
    pop();

    if (birds.bird1.hit === false) {
        image(birds.bird1.img, birds.bird1.x, birds.bird1.y, 70, 70);
    }
    if (birds.bird2.hit === false) {
        image(birds.bird2.img, birds.bird2.x, birds.bird2.y, 70, 70);
    }
    moveIGstone();
    drawPaper();
    loseGame();
    wingame();

}
function checkCollision(bird, stone) {
    if (stone.state === "flying") {
        let d1 = dist(stone.x, stone.y, bird.x, bird.y);
        if (d1 < stone.size / 2 + bird.size / 4) {
            bird.hit = true;
        }
    }
}

function moveIGstone() {
    if (IGstone.state === "flying") {
        IGstone.velocity.y += IGstone.gravity;
        IGstone.angle += IGstone.velocity.x * 0.05;
        moveX();
        moveY();
    }
    checkCollision(birds.bird1, IGstone);
    checkCollision(birds.bird2, IGstone);
    checkCollision(paper, IGstone);
}

function moveX() {
    IGstone.x = IGstone.x + IGstone.velocity.x;
    if (touchingAny()) {
        IGstone.x = IGstone.x - IGstone.velocity.x;
        IGstone.velocity.x = IGstone.velocity.x * -0.7;
    }
}

function moveY() {
    IGstone.y = IGstone.y + IGstone.velocity.y;
    if (touchingAny()) {
        let landing = IGstone.velocity.y > 0;
        IGstone.y = IGstone.y - IGstone.velocity.y;
        IGstone.velocity.y = IGstone.velocity.y * -0.7;
        if (landing && abs(IGstone.velocity.y) < 1 && abs(IGstone.velocity.x) < 0.3) {
            reset();
        }
    }
}

function touchingAny() {
    for (let i = 0; i < platforms.length; i++) {
        if (touching(platforms[i])) {
            return true;
        }
    }
    return false;
}
function drawPaper() {
    if (paper.hit === false) {
        image(paper.img, paper.x, paper.y, paper.size, paper.size);
    }
}

function updateStone() {
    if (stone.state === "walking") {
        stone.x = stone.x + stone.speed;
        if (stone.x >= stone.targetX) {
            stone.x = stone.targetX;
            stone.state = "standing";
        }
    }

}
function loseGame() {
    if (IGstone.y > height + 100) {
        gamestate = "lose";
    }
    if (paper.hit === true) {
        gamestate = "lose";
    }
}
function WRITE() {

    if (stone.state === "talking") {
        drawButton(300, 300, 500, 100, lines[lineNumber], 20);
        stone.talkTimer = stone.talkTimer - 1;
        if (stone.talkTimer <= 0 && lineNumber == lines.length - 1) {
            stone.state = "asking";
        }
        else if (stone.talkTimer <= 0) {
            lineNumber++;
            stone.standTimer = 60;
            stone.state = "standing";
        }

    }

    if (stone.state === "standing") {
        drawButton(300, 300, 500, 100, "");
        stone.standTimer = stone.standTimer - 1;
        if (stone.standTimer <= 0) {
            if (lineNumber == 9 || lineNumber == 7) {
                stone.talkTimer = 200;

            }
            else if (lineNumber == lines.length - 1) { stone.talkTimer = 300; }
            else { stone.talkTimer = 130; }
            stone.talkTimer = stone.talkTimer - 1;
            stone.state = "talking";
        }
    }
    if (lineNumber == 7) {
        image(birds.bird1.img, 560, 390, 200, 200);
        image(birds.bird2.img, 10, 350, 200, 200);
    }
    if (stone.state === "asking") {
        drawButton(200, 300, 100, 100, "Yes", 20);
        drawButton(400, 300, 100, 100, "Yes Master", 20);
    }
}
function drawStone() {
    let img = stone.standImg;
    if (stone.state === "walking") {
        img = stone.walkImg;
    }
    else if (stone.state === "talking") {
        img = stone.talkImg;
    }
    image(img, stone.x, stone.y, stone.size, stone.size);
}

function drawButton(x, y, w, h, label, s = 24, r = 0, g = 200, b = 255) {
    rectMode(CENTER);
    noFill();
    stroke(r, g, b, brightness * 0.15);
    strokeWeight(16);
    rect(x, y, w, h, 5);
    stroke(r, g, b, brightness * 0.3);
    strokeWeight(9);
    rect(x, y, w, h, 5);
    stroke(r, g, b, brightness);
    strokeWeight(3);
    rect(x, y, w, h, 5);
    noStroke();
    fill(r, g, b, brightness);
    textAlign(CENTER, CENTER);
    textSize(s);
    text(label, x, y, w - 30, h - 10, r, g, b);
}

function drawPlatform(p) {
    rectMode(CENTER);
    noStroke();
    fill(0, 190, 250);
    rect(p.x, p.y, p.w, p.h);
}

function touching(p) {
    let left = p.x - p.w / 2;
    let right = p.x + p.w / 2;
    let top = p.y - p.h / 2;
    let bottom = p.y + p.h / 2;

    let closestX = constrain(IGstone.x, left, right);
    let closestY = constrain(IGstone.y, top, bottom);
    let d = dist(IGstone.x, IGstone.y, closestX, closestY);

    if (d < IGstone.size / 3) {
        return true;
    }
    return false;
}

function mousePressed() {
    if (gamestate === "menu") {
        if (mouseX > 200 && mouseX < 400 && mouseY > 175 && mouseY < 225) {
            gamestate = "game";
        }
    }
    else if (gamestate === "play") {
        if (IGstone.state === "neutral") {
            IGstone.tempx = mouseX;
            IGstone.tempy = mouseY;
            IGstone.state = "aiming";
        }
    }
    else if (gamestate === "game") {
        if (stone.state === "asking") {
            if (mouseX > 150 && mouseX < 250 && mouseY > 250 && mouseY < 350) {
                gamestate = "play";
            }
            else if (mouseX > 350 && mouseX < 450 && mouseY > 250 && mouseY < 350) {
                gamestate = "play";
            }
        }
        else if (stone.state === "talking") {
            stone.talkTimer = 0;
        }
        else if (stone.state === "standing") {
            stone.standTimer = 0;
        }
    }
    else if (gamestate === "lose") {
        if (mouseX > 200 && mouseX < 400 && mouseY > 175 && mouseY < 225) {
            gamestate = "play";
            loadLevel(currentLevel);
        }
    }
    else if (gamestate === "done") {
        if (mouseX > 200 && mouseX < 400 && mouseY > 275 && mouseY < 325) {
            gamestate = "play";
            currentLevel = 0;
            loadLevel(currentLevel);
        }
    }
}

function mouseReleased() {
    if (IGstone.state === "aiming") {
        IGstone.velocity.x = (IGstone.tempx - mouseX) * 0.1;
        IGstone.velocity.y = (IGstone.tempy - mouseY) * 0.1;
        let speed = dist(0, 0, IGstone.velocity.x, IGstone.velocity.y);
        if (speed > 10) {
            let ratio = 10 / speed;
            IGstone.velocity.x = IGstone.velocity.x * ratio;
            IGstone.velocity.y = IGstone.velocity.y * ratio;
        }
        IGstone.state = "flying";
    }
}
function reset() {
    IGstone.x = 100;
    IGstone.y = 100;
    IGstone.velocity.x = 0;
    IGstone.velocity.y = 0;
    IGstone.angle = 0;
    IGstone.state = "neutral";

    birds.bird1.hit = false
    birds.bird2.hit = false
    paper.hit = false
}
function wingame() {
    if (birds.bird1.hit === true && birds.bird2.hit === true && IGstone.y > height + 90) {
        if (currentLevel < levels.length - 1) {
            currentLevel++;
            loadLevel(currentLevel);
        }
        else {
            gamestate = "done";
        }

    }
}
