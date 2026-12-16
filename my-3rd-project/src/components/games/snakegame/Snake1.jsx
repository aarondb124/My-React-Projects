import React, { useEffect, useRef } from "react";
import "./snake.css";
import { WiDirectionUp, WiDirectionLeft } from "react-icons/wi";
import { BsArrowDownShort, BsArrowRight } from "react-icons/bs";
import { TbArrowNarrowRight } from "react-icons/tb";

const Snake1 = () => {
  const engineRef = useRef(null);

  useEffect(() => {
    const Snake = (function () {
      var canv;
      var ctx;
      const INITIAL_TAIL = 4;
      var fixedTail = true;

      var intervalID;

      var tileCount = 10;
      var gridSize = 400 / tileCount;

      const INITIAL_PLAYER = {
        x: Math.floor(tileCount / 2),
        y: Math.floor(tileCount / 2),
      };

      var velocity = { x: 0, y: 0 };
      var player = { x: INITIAL_PLAYER.x, y: INITIAL_PLAYER.y };

      var walls = false;
      var fruit = { x: 1, y: 1 };

      var trail = [];
      var tail = INITIAL_TAIL;

      var reward = 0;
      var points = 0;
      var pointsMax = 0;

      var ActionEnum = { none: 0, up: 1, down: 2, left: 3, right: 4 };
      Object.freeze(ActionEnum);
      var lastAction = ActionEnum.none;

      function setup() {
        canv = document.getElementById("gc");
        if (!canv) return;
        ctx = canv.getContext("2d");
        game.reset();
      }

      var game = {
        reset: function () {
          if (!ctx || !canv) return;
          ctx.fillStyle = "grey";
          ctx.fillRect(0, 0, canv.width, canv.height);

          tail = INITIAL_TAIL;
          points = 0;
          velocity.x = 0;
          velocity.y = 0;
          player.x = INITIAL_PLAYER.x;
          player.y = INITIAL_PLAYER.y;
          this.RandomFruit();
          reward = -1;

          lastAction = ActionEnum.none;

          trail = [];
          trail.push({ x: player.x, y: player.y });
        },

        action: {
          up: function () {
            if (lastAction !== ActionEnum.down) {
              velocity.x = 0;
              velocity.y = -1;
            }
          },
          down: function () {
            if (lastAction !== ActionEnum.up) {
              velocity.x = 0;
              velocity.y = 1;
            }
          },
          left: function () {
            if (lastAction !== ActionEnum.right) {
              velocity.x = -1;
              velocity.y = 0;
            }
          },
          right: function () {
            if (lastAction !== ActionEnum.left) {
              velocity.x = 1;
              velocity.y = 0;
            }
          },
        },

        RandomFruit: function () {
          if (walls) {
            fruit.x = 1 + Math.floor(Math.random() * (tileCount - 2));
            fruit.y = 1 + Math.floor(Math.random() * (tileCount - 2));
          } else {
            fruit.x = Math.floor(Math.random() * tileCount);
            fruit.y = Math.floor(Math.random() * tileCount);
          }
        },

        loop: function () {
          if (!ctx || !canv) return;
          reward = -0.1;

          function DontHitWall() {
            if (player.x < 0) player.x = tileCount - 1;
            if (player.x >= tileCount) player.x = 0;
            if (player.y < 0) player.y = tileCount - 1;
            if (player.y >= tileCount) player.y = 0;
          }

          function HitWall() {
            if (player.x < 1) game.reset();
            if (player.x > tileCount - 2) game.reset();
            if (player.y < 1) game.reset();
            if (player.y > tileCount - 2) game.reset();

            ctx.fillStyle = "grey";
            ctx.fillRect(0, 0, gridSize - 1, canv.height);
            ctx.fillRect(0, 0, canv.width, gridSize - 1);
            ctx.fillRect(canv.width - gridSize + 1, 0, gridSize, canv.height);
            ctx.fillRect(0, canv.height - gridSize + 1, canv.width, gridSize);
          }

          var stopped = velocity.x === 0 && velocity.y === 0;

          player.x += velocity.x;
          player.y += velocity.y;

          if (velocity.x === 0 && velocity.y === -1) lastAction = ActionEnum.up;
          if (velocity.x === 0 && velocity.y === 1)
            lastAction = ActionEnum.down;
          if (velocity.x === -1 && velocity.y === 0)
            lastAction = ActionEnum.left;
          if (velocity.x === 1 && velocity.y === 0)
            lastAction = ActionEnum.right;

          ctx.fillStyle = "rgba(40,40,40,0.9)";
          ctx.fillRect(0, 0, canv.width, canv.height);

          if (walls) HitWall();
          else DontHitWall();

          if (!stopped) {
            trail.push({ x: player.x, y: player.y });
            while (trail.length > tail) trail.shift();
          }

          if (!stopped) {
            ctx.fillStyle = "rgba(220,220,220,0.45)";
            ctx.font = "small-caps 14px Helvetica";
            ctx.fillText("(esc) reset", 24, 356);
            ctx.fillText("(space) pause", 24, 374);
          }

          ctx.fillStyle = "green";
          for (var i = 0; i < trail.length - 1; i++) {
            ctx.fillRect(
              trail[i].x * gridSize + 1,
              trail[i].y * gridSize + 1,
              gridSize - 2,
              gridSize - 2,
            );

            if (
              !stopped &&
              trail[i].x === player.x &&
              trail[i].y === player.y
            ) {
              game.reset();
            }
            ctx.fillStyle = "lime";
          }

          if (trail.length > 0) {
            ctx.fillRect(
              trail[trail.length - 1].x * gridSize + 1,
              trail[trail.length - 1].y * gridSize + 1,
              gridSize - 2,
              gridSize - 2,
            );
          }

          if (player.x === fruit.x && player.y === fruit.y) {
            if (!fixedTail) tail++;
            points++;
            if (points > pointsMax) pointsMax = points;
            reward = 1;

            var onSnake = true;
            while (onSnake) {
              game.RandomFruit();
              onSnake = false;
              for (var j = 0; j < trail.length; j++) {
                if (trail[j].x === fruit.x && trail[j].y === fruit.y) {
                  onSnake = true;
                  break;
                }
              }
            }
          }

          ctx.fillStyle = "red";
          ctx.fillRect(
            fruit.x * gridSize + 1,
            fruit.y * gridSize + 1,
            gridSize - 2,
            gridSize - 2,
          );

          if (stopped) {
            ctx.fillStyle = "rgba(250,250,250,0.85)";
            ctx.font = "small-caps bold 14px Helvetica";
            ctx.fillText("press ARROW KEYS to START...", 24, 374);
          }

          ctx.fillStyle = "white";
          ctx.font = "bold small-caps 16px Helvetica";
          ctx.fillText("points: " + points, 288, 40);
          ctx.fillText("top: " + pointsMax, 292, 60);

          return reward;
        },
      };

      function keyPush(evt) {
        switch (evt.keyCode) {
          case 37:
            game.action.left();
            evt.preventDefault();
            break;
          case 38:
            game.action.up();
            evt.preventDefault();
            break;
          case 39:
            game.action.right();
            evt.preventDefault();
            break;
          case 40:
            game.action.down();
            evt.preventDefault();
            break;
          case 32:
            Snake.pause();
            evt.preventDefault();
            break;
          case 27:
            game.reset();
            evt.preventDefault();
            break;
          default:
        }
      }

      return {
        initAndStart: function (fps = 5) {
          setup();
          clearInterval(intervalID);
          intervalID = setInterval(game.loop, 1000 / fps);
        },
        stop: function () {
          clearInterval(intervalID);
        },
        setup: {
          keyboard: function (state) {
            if (state) {
              document.addEventListener("keydown", keyPush);
            } else {
              document.removeEventListener("keydown", keyPush);
            }
          },
          fixedTail: function (state) {
            fixedTail = state;
          },
        },
        action: function (act) {
          switch (act) {
            case "left":
              game.action.left();
              break;
            case "up":
              game.action.up();
              break;
            case "right":
              game.action.right();
              break;
            case "down":
              game.action.down();
              break;
            default:
          }
        },
        pause: function () {
          velocity.x = 0;
          velocity.y = 0;
        },
      };
    })();

    engineRef.current = Snake;
    Snake.setup.keyboard(true);
    Snake.setup.fixedTail(false);
    Snake.initAndStart(5);

    return () => {
      Snake.stop();
      Snake.setup.keyboard(false);
      engineRef.current = null;
    };
  }, []);

  const triggerMove = (dir) => {
    engineRef.current?.action(dir);
  };

  return (
    <section className="game-section">
      <h5 className="game_instructions">
        Use these keys to play
        <WiDirectionUp className="icons" />
        <WiDirectionLeft className="icons" />
        <BsArrowDownShort className="icons" />
        <BsArrowRight className="icons" />
      </h5>

      <div className="snake_wrapper">
        <div id="game-container">
          <canvas
            id="gc"
            className="game-canvas"
            width={400}
            height={400}
          ></canvas>
        </div>

        <div className="keys">
          <button
            type="button"
            className="up arr"
            aria-label="Move Up"
            onClick={() => triggerMove("up")}
          >
            <WiDirectionUp className="chevron" />
          </button>
          <div className="keys_row">
            <button
              type="button"
              className="left arr"
              aria-label="Move Left"
              onClick={() => triggerMove("left")}
            >
              <WiDirectionLeft className="chevron" />
            </button>
            <button
              type="button"
              className="down arr"
              aria-label="Move Down"
              onClick={() => triggerMove("down")}
            >
              <BsArrowDownShort className="chevron" />
            </button>
            <button
              type="button"
              className="right arr"
              aria-label="Move Right"
              onClick={() => triggerMove("right")}
            >
              <TbArrowNarrowRight className="chevron" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Snake1;
