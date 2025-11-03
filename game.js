/* globals _ Color Direction Game */

let player = {};

function canJump(player) {
  return (
    player.y === 23 ||
    (player.jumpSteps === 0 &&
      game.getDot(player.x, player.y + 1) !== Color.Gray)
  );
}

function isJumpBlocked(player) {
  if (player.y - player.height === 0) {
    return true;
  }
  if (game.getDot(player.x, player.y - player.height) !== Color.Gray) {
    return true;
  }
  return false;
}

let platforms = [
  { x: 7, y: 21, width: 3 },
  { x: 3, y: 18, width: 5 },
  { x: 7, y: 15, width: 3 },
  { x: 8, y: 11, width: 1 },
  { x: 6, y: 6, width: 2 },
  { x: 9, y: 5, width: 12 },
  { x: 22, y: 5, width: 2 },
  { x: 20, y: 13, width: 4, isGoal: true }
];

function create(game) {
  player = {
    x: 18,
    y: 16,
    height: 2,
    jumpSteps: 0
  };
  game.setText("Reach the Gold platform");
}

function update(game) {
  for (const platform of platforms) {
    for (const x of _.range(platform.width))
      game.setDot(
        platform.x + x,
        platform.y,
        platform.isGoal ? Color.Yellow : Color.Black
      );
  }

  if (isJumpBlocked(player)) {
    player.jumpSteps = 0;
  }

  if (player.jumpSteps > 0) {
    player.y--;
    player.jumpSteps--;
  } else if (
    player.y < 23 &&
    game.getDot(player.x, player.y + 1) === Color.Gray
  ) {
    player.y++;
  }

  for (const y of _.range(player.height)) {
    game.setDot(player.x, player.y - y, Color.Blue);
  }

  if (player.y < 23 && game.getDot(player.x, player.y + 1) === Color.Yellow) {
    game.setText("You win");
    game.end();
  }
}

function onKeyPress(direction) {
  if (direction == Direction.Up && canJump(player)) {
    player.jumpSteps = 5;
  }
  if (direction == Direction.Left && player.x > 0) {
    player.x--;
  }
  if (direction == Direction.Right && player.x < 23) {
    player.x++;
  }
}

let config = {
  create: create,
  update: update,
  onKeyPress: onKeyPress
};

let game = new Game(config);
game.run();
