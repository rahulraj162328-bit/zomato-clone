const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Search Functionality

function searchRestaurant(){

  let input = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const title = card
      .querySelector("h3")
      .innerText
      .toLowerCase();

    if(title.includes(input)){
      card.style.display = "block";
    }
    else{
      card.style.display = "none";
    }

  });

}

// Live Search

document
  .getElementById("searchInput")
  .addEventListener("keyup", searchRestaurant);

// Dark Mode

function toggleDarkMode(){

  document.body.classList.toggle("dark-mode");

}

// Sort By Rating

function sortRestaurants(){

  const container = document.getElementById("restaurantContainer");

  const cards = Array.from(container.children);

  cards.sort((a,b) => {

    const ratingA = parseFloat(
      a.querySelector("span")
      .innerText.replace("⭐","")
    );

    const ratingB = parseFloat(
      b.querySelector("span")
      .innerText.replace("⭐","")
    );

    return ratingB - ratingA;

  });

  container.innerHTML = "";

  cards.forEach(card => {
    container.appendChild(card);
  });

}

// Favorite Functionality

const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach(btn => {

  btn.addEventListener("click", () => {

    if(btn.innerText === "♡"){
      btn.innerText = "❤️";
      btn.classList.add("liked");
    }
    else{
      btn.innerText = "♡";
      btn.classList.remove("liked");
    }

  });

});

// Show Favorites

function showFavorites(){

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const favBtn = card.querySelector(".fav-btn");

    if(favBtn.innerText === "❤️"){
      card.style.display = "block";
    }
    else{
      card.style.display = "none";
    }

  });

}

// Category Buttons

const categories = document.querySelectorAll(".category");

categories.forEach(category => {

  category.addEventListener("click", () => {

    categories.forEach(btn => {
      btn.classList.remove("active");
    });

    category.classList.add("active");

  });

});

// Scroll Animation

window.addEventListener("scroll", () => {

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }

  });

});

// Initial Animation

document.querySelectorAll(".card").forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(50px)";
  card.style.transition = "0.6s";

});