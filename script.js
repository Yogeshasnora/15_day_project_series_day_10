    let draggedBall = null;
    function drag(ev) {
      draggedBall = ev.target;
    }

    function allowDrop(ev) {
      ev.preventDefault();
      ev.currentTarget.classList.add("highlight");
    }

    function drop(ev) {
      ev.preventDefault();
      ev.currentTarget.classList.remove("highlight");

      if (!draggedBall) return;

      let targetBottle = ev.currentTarget;
      let lastBall = targetBottle.lastElementChild;

    
      if (!lastBall || lastBall.style.background === draggedBall.style.background) {
        targetBottle.appendChild(draggedBall);
        checkWin();
      }
    }

    document.querySelectorAll('.bottle').forEach(bottle => {
      bottle.addEventListener('dragleave', ev => {
        ev.currentTarget.classList.remove("highlight");
      });
    });

    function checkWin() {
      let bottles = document.querySelectorAll('.bottle');
      let allSorted = true;
      let nonEmptyCount = 0;

      bottles.forEach(bottle => {
        if (bottle.children.length > 0) {
          nonEmptyCount++;
          let color = bottle.children[0].style.background;
          for (let ball of bottle.children) {
            if (ball.style.background !== color) {
              allSorted = false;
              break;
            }
          }
        }
      });
      if (allSorted && nonEmptyCount > 0) {
        document.getElementById("message").innerText = "hee hee !You Win! All balls sorted!";
      }
    }