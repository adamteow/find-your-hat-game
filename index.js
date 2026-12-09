// TODO: Find your hat challenge project

// const prompt = require("prompt-sync")({ sigint: true });
import promptSync from "prompt-sync";
import process from "process";
const prompt = promptSync({ sigint: true });

// TODO: Game elements/assets constants
const HAT = "^";
const HOLE = "O";
const GRASS = "░";
const PLAYER = "*";

// TODO: UP / DOWN / LEFT / RIGHT / QUIT keyboard constants
const UP = "W";
const DOWN = "S";
const LEFT = "A";
const RIGHT = "D";
const QUIT = "Q";

// TODO: MSG_UP / MSG_DOWN / MSG_LEFT / MSG_RIGHT / MSG_ QUIT / MSG_INVALID message constants
const FEEDBACK_UP = "You moved up.";
const FEEDBACK_DOWN = "You moved down.";
const FEEDBACK_LEFT = "You moved left.";
const FEEDBACK_RIGHT = "You moved right.";
const FEEDBACK_QUIT = "You have quit the game.";
const FEEDBACK_INVALID = "Invalid key.";

// TODO: WIN / LOSE / OUT / QUIT / MOVE messages constants
const FEEDBACK_WIN_MSG = "Congratulations, you won!";
const FEEDBACK_LOSE_MSG = "Game over. You fell into the hole!";
const FEEDBACK_OUT_MSG = "Game over. You stepped out of the field!";
const FEEDBACK_QUIT_MSG = "Thank you for playing. Good bye.";
const FEEDBACK_MOVE_MSG =
  "Enter (w)up, (s)down, (a)left, (d)right or (q) quit: ";

// TODO: MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = 0.2; // random number of holes in the field

class Field {
  // TODO: constructor, a built-in method of a class (invoked when an object of a class is instantiated)
  constructor(map) {
    this.gamePlay = false; // prepare the start of the game
    this.field = map; // prepare the field (map)
    this.playerRow = 0; // player's row position
    this.playerCol = 0; // player's col position
  }

  // TODO: generateField is a static method, returning a 2D array of the fields
  static generateField(rows, cols, percent) {
    const map = []; // map stores the 2D array
    for (let i = 0; i < rows; i++) {
      // row
      map[i] = [];

      for (let j = 0; j < cols; j++) {
        // column
        map[i][j] = Math.random() < percent ? HOLE : GRASS; // 20% HOLES, 80% GRASS
      }
    }
    return map; // returns a 2D array of the game map
  }

  // TODO: welcomeMessage is a static method, displays a string
  static welcomeMessage(msg) {
    console.log(msg);
  }

  // TODO: setHat positions the hat along a random x and y position within field array
  // !! TODO: Ensure that that HAT does not sit on field[0][0]
  setHat() {
    let x = 0;
    let y = 0;
    do {
      x = Math.floor(Math.random() * ROWS);
      y = Math.floor(Math.random() * COLS);
      } while (this.field[x][y] === HOLE || x === 0 && y ===0)
    this.field[x][y] = HAT;
  }

  // TODO: printField displays the updated status of the field position
  printField() {
    this.field.forEach((row) => {
      console.log(row.join(""));
    });
  }

  // TODO: updateMove displays the move (key) entered by the user
  updateMove(key) {
    let feedback = "";

    switch (key.toUpperCase()) {
      case UP:
        feedback = FEEDBACK_UP;
        break;
      case DOWN:
        feedback = FEEDBACK_DOWN;
        break;
      case LEFT:
        feedback = FEEDBACK_LEFT;
        break;
      case RIGHT:
        feedback = FEEDBACK_RIGHT;
        break;
      case QUIT:
        feedback = FEEDBACK_QUIT;
        break;
      default:
        feedback = FEEDBACK_INVALID;
        break;
    }

    console.log(feedback);
  }

  // !! TODO: updateGame Assessment Challenge
  updateGame(key) {
    const input = key.toUpperCase(); 
    // set the next row and col of the player
    let nextRow = this.playerRow; // set the next row to the player's current row
    let nextCol = this.playerCol; // set the next col to the player's current col

    switch (input) {
      case QUIT:
        this.gamePlay = false; // set the gameplay to false
        console.log(FEEDBACK_QUIT_MSG);
        process.exit();
        break;
      case UP:
        nextRow--; // decrement the player row by 1
        break;
      case DOWN:
        nextRow++; // increment the player row by 1
        break; 
      case LEFT:
        nextCol--; // decrement the player col by 1
        break;
      case RIGHT:
        nextCol++; // increment the player col by 1
        break;
      default:
        return; // return if the input is not a valid key
    }

    // if player goes over the boundary
    if (
      nextRow < 0 ||
      nextRow > ROWS ||
      nextCol < 0 ||
      nextCol > COLS
    ) {
      console.log(FEEDBACK_OUT_MSG);
      this.gamePlay = false; // set the gameplay to false
      process.exit();
    }

    const nextStep = this.field[nextRow][nextCol]; // get the value of the next position

    // if players reaches a hole
    if (nextStep === HOLE) {
      console.log(FEEDBACK_LOSE_MSG);
      this.gamePlay = false; // set the gameplay to false
      process.exit();
    }

    // if player reaches the hat
    if (nextStep === HAT) {
      console.log(FEEDBACK_WIN_MSG);
      this.gamePlay = false; // set the gameplay to false
      process.exit();
    }

    // "animate" the player's movement 
    this.field[this.playerRow][this.playerCol] = GRASS; // replace player's original positon with grass
    this.playerRow = nextRow; // set player's new y positon
    this.playerCol = nextCol; // set player's new x position
    this.field[this.playerRow][this.playerCol] = PLAYER; // replace grass with player
  }

  //  TODO: start() a public method of the class to start the game
  start() {
    this.gamePlay = true; // set the gameplay to true
    this.playerRow = 0; // set the player row to random position
    this.playerCol = 0; // set the player col to random position
    this.field[this.playerRow][this.playerCol] = PLAYER; // set the play at

    this.setHat(); // call method setHat() to set the random hat position

    // while loop to track the player and game status
    while (this.gamePlay) {
      this.printField(); // print the map
      const input = prompt(FEEDBACK_MOVE_MSG); // prompt user to move
      this.updateMove(input);
      // !! TODO: call updateGame here
      this.updateGame(input);
    }
  }
}

// TODO: Generate a new field - using Field's static method: generateField
const map = Field.generateField(ROWS, COLS, PERCENT);

// TODO: Generate a welcome message
Field.welcomeMessage("\n ********** WELCOME TO FIND YOUR HAT ********** \n");

// TODO: Create a new instance of the game
const field = new Field(map);

// TODO: Invoke method start(...) from the instance of game object
field.start();


