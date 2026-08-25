const rulesBtnEl = document.getElementById("showRules");
const mainConEl = document.querySelector(".mainContainer");
const rulesConEl = document.querySelector(".rulesContainer");
const exitRulesEl = document.getElementById("exitRules");
const startEl = document.getElementById("start");
const playConEl = document.querySelector(".playContainer");
const gameInputEl = document.getElementById("gameInput");
const hintConEl = document.querySelector(".hintContainer");

const obs = {};

rulesBtnEl.addEventListener("click", () => {
  mainConEl.classList.add("deacMainContainer");
  rulesConEl.classList.remove("deacRulesContainer");
});

exitRulesEl.addEventListener("click", () => {
  rulesConEl.classList.add("deacRulesContainer");
  mainConEl.classList.remove("deacMainContainer");
});

startEl.addEventListener("click", () => {
  mainConEl.classList.add("deacMainContainer");
  playConEl.classList.remove("deacPlayContainer");
});

function getCode() {
  let code = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
  let oa = Math.trunc(code / 1000);
  let ob = Math.trunc(code / 100) % 10;
  let oc = Math.trunc(code / 10) % 10;
  let od = code % 10;
  if (
    (oa == ob) |
    (oa == oc) |
    (oa == od) |
    (ob == oc) |
    (ob == od) |
    (oc == od)
  ) {
    code = getCode();
  }
  return code;
}
let code = getCode();
console.log(code);

let turn = 1;
function check(event) {
  if (event.key === "Enter") {
    num = gameInputEl.value;
    gameInputEl.value = "";

    let cd = 0;
    let cp = 0;

    let oa = Math.trunc(code / 1000);
    let ob = Math.trunc(code / 100) % 10;
    let oc = Math.trunc(code / 10) % 10;
    let od = code % 10;
    let listO = [oa, ob, oc, od];

    let ia = Math.trunc(num / 1000);
    let ib = Math.trunc(num / 100) % 10;
    let ic = Math.trunc(num / 10) % 10;
    let id = num % 10;
    let listI = [ia, ib, ic, id];

    console.log(`code:${code}`);
    console.log(`Guess:${num}`);
    if (turn == 10) {
      alert(`You lose.The number was ${code}`);
      location.reload();
    }
    if (code == num) {
      alert(`YAY! You won in ${turn} tries.`);
      location.reload();
    }

    if ((num < 1000) | (num > 9999)) {
      alert("The code is a 4 digits number.");
    } else if (
      (ia == ib) |
      (ia == ic) |
      (ia == id) |
      (ib == ic) |
      (ib == id) |
      (ic == id)
    ) {
      alert(`Digits should be different.`);
    } else {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          if (listI[i] == listO[j]) {
            cd++;
            if (i == j) {
              cp++;
            }
          }
        }
      }

      innerConEl = document.createElement("div");
      innerConEl.classList.add("innerContainer");

      numEl = document.createElement("div");
      numEl.classList.add("numSide");
      for (let e = 0; e < 4; e++) {
        div = document.createElement("div");
        div.classList.add("numDiv");
        div.innerText = `${listI[e]}`;
        numEl.appendChild(div);
      }

      innerConEl.appendChild(numEl);

      spanEl = document.createElement("span");
      spanEl.innerText = "-";
      innerConEl.appendChild(spanEl);

      hintEl = document.createElement("div");
      hintEl.classList.add("hintSide");
      cdEl = document.createElement("div");
      cdEl.innerText = `${cd}`;
      cdEl.classList.add("cdDiv");
      hintEl.appendChild(cdEl);
      cpEl = document.createElement("div");
      cpEl.innerText = `${cp}`;
      cpEl.classList.add("cpDiv");
      hintEl.appendChild(cpEl);
      innerConEl.appendChild(hintEl);

      hintConEl.appendChild(innerConEl);

      turn++;
    }
  }
}
