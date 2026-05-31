const card = document.getElementById("card");

card.addEventListener("click", () => {
  if(card.classList.contains("open")){
    card.style.transform = "rotateY(0deg)";
    card.classList.remove("open");
  } else {
    card.style.transform = "rotateY(180deg)";
    card.classList.add("open");
  }
});