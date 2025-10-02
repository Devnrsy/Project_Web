let coffees = JSON.parse(localStorage.getItem("coffees")) || [];

function render() {
  const list = document.getElementById("coffeeList");
  list.innerHTML = "";
  coffees.forEach((c, i) => {
    list.innerHTML += `
      <div class="coffee-item">
        <div class="coffee-info">
          <span class="coffee-name ${c.favorite ? 'favorite' : ''}">${c.name}</span>
          <span class="coffee-price">Rp ${c.price.toLocaleString()}</span>
        </div>
        <div>
          <button class="fav-btn" onclick="toggleFav(${i})">★</button>
          <button class="delete-btn" onclick="deleteCoffee(${i})">Delete</button>
        </div>
      </div>
    `;
  });
  localStorage.setItem("coffees", JSON.stringify(coffees));
     
}

function addCoffee() {
  const nameInput = document.getElementById("coffeeInput");
  const priceInput = document.getElementById("priceInput");
  if (nameInput.value.trim() !== "" && priceInput.value.trim() !== "") {
    coffees.push({ 
      name: nameInput.value, 
      price: parseInt(priceInput.value), 
      favorite: false 
    });
    nameInput.value = "";
    priceInput.value = "";
    render();
  }
}

function deleteCoffee(index) {
  coffees.splice(index, 1);
  render();
}

function toggleFav(index) {
  coffees[index].favorite = !coffees[index].favorite;
  render();
}

render();
