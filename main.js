class _PLAYER {
  constructor(x, y, vxl, vxr, vyu, vyd, speed) {
    this.x = x;
    this.y = y;
    this.vxl = vxl;
    this.vxr = vxr;
    this.vyu = vyu;
    this.vyd = vyd;
    this.speed = speed;
  }

  update() {
    this.x += this.vxl;
    this.x += this.vxr;
    this.y += this.vyu;
    this.y += this.vyd;

    document.getElementById("playerImg").style.left = this.x + "px";
    document.getElementById("playerImg").style.top = this.y + "px";

    if (keyADown) {
      document.getElementById("playerImg").src = "assests/link-moving-left.gif";
    }
    if (keyDDown) {
      document.getElementById("playerImg").src =
        "assests/link-moving-right.gif";
    }

    if (keyWDown && !keyADown && !keyDDown) {
      document.getElementById("playerImg").src =
        "assests/link-moving-backward.gif";
    }
    if (keySDown && !keyADown && !keyDDown) {
      document.getElementById("playerImg").src =
        "assests/link-moving-forward.gif";
    }
  }
}

let player = new _PLAYER(700, 325, 0, 0, 0, 0, 1);

function update() {
  player.update();
  requestAnimationFrame(update);
  document.body.style.overflow = "hidden";
  console.log(player.x, player.y);
}
update();
