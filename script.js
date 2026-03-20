
function add() {

  let text = document.getElementById("box").value;
  if (text == "") {
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = text;

  li.onclick = function () {
    this.style.color = "blue";
  };

  let x = document.createElement("span");
  x.innerHTML = "X";

  x.onclick = function () {
    li.remove();

    if (document.getElementById("ul").children.length === 0) {
      document.getElementById("ul").style.display = "none";
    }
  };

  li.appendChild(x);

  let ul = document.getElementById("ul");
  ul.appendChild(li);
  ul.style.display = "block";   

  document.getElementById("box").value = "";
}



