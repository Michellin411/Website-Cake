let score = 0;

function addCake(){
  score++;
  document.getElementById("score").innerHTML = score;

  if(score == 10){
    alert("Yay! You collected 10 cakes 🍰");
  }
}

function resetCake(){
  score = 0;
  document.getElementById("score").innerHTML = score;
}