
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const productsPerPage = 12;
let visibleProducts = productsPerPage; 
 
  const products = [
 {id: "4", name: "Éclat Nouveau Мицеллярная вода", price: 650, category: "Макияж", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a44a7582-4c20-41aa-aa9c-d1c16b48e3dc.jpg"},
,
];

products.push(
  {id: "2", name: "Éclat Nouveau Гель-экфолиант «Pureté»", price: 950, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_026da3e1-f432-4096-b2ef-3f9c274a72d3.jpg"},
  {id: "3", name: "Éclat Nouveau Сыворотка с ретинолом", price: 2200, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/05/EX_f3f0b8f2-b5ed-4ee2-b26e-b15e469ffad9.jpg"},
  {id: "4", name: "Éclat Nouveau Мицеллярная вода", price: 650, category: "Макияж", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a44a7582-4c20-41aa-aa9c-d1c16b48e3dc.jpg"},
  {id: "5", name: "Éclat Nouveau Пилинг-маска «Or»", price: 1800, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/04/EX_3cb881e8-74c8-4c9c-b0e2-0d42673ba2f0.jpg"},
  {id: "6", name: "Éclat Nouveau Крем с SPF 50", price: 2100, category: "Уход за лицом", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/01/EX_18cb92a9-70ff-4234-98e6-b244ae2e02d3.jpg"},
  {id: "7", name: "Éclat Nouveau Патчи под глаза", price: 490, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/03/EX_c743ed14-0a6d-43e5-a61e-e7dbe97ff214.jpg"},
  {id: "8", name: "Éclat Nouveau Тонизирующий лосьон", price: 870, category: "Макияж", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_4455e7f4-21b2-4673-8a9b-093158cc05a9.jpg"},
  {id: "9", name: "Éclat Nouveau Бальзам для губ", price: 450, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_58a2987c-aaba-4f5b-865a-f17bee51ede8.jpg"},
  {id: "10", name: "Éclat Nouveau Масло для лица", price: 3200, category: "Парфюмерия", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_89913e0c-28a2-4c61-92fd-6b1253a3c259.jpg"},
  {id: "11", name: "Éclat Nouveau Глиняная маска", price: 1200, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_19d315ce-9cb6-4992-a49b-49c992c67fa0.jpg"},
  {id: "12", name: "Éclat Nouveau Спрей-увлажнитель", price: 1350, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a5017920-9639-4553-831a-51f6fe1410f4.jpg"},
  {id: "2", name: "Éclat Nouveau Гель-экфолиант «Pureté»", price: 950, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_026da3e1-f432-4096-b2ef-3f9c274a72d3.jpg"},
  {id: "3", name: "Éclat Nouveau Сыворотка с ретинолом", price: 2200, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/05/EX_f3f0b8f2-b5ed-4ee2-b26e-b15e469ffad9.jpg"},
  {id: "4", name: "Éclat Nouveau Мицеллярная вода", price: 650, category: "Макияж", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a44a7582-4c20-41aa-aa9c-d1c16b48e3dc.jpg"},
  {id: "5", name: "Éclat Nouveau Пилинг-маска «Or»", price: 1800, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/04/EX_3cb881e8-74c8-4c9c-b0e2-0d42673ba2f0.jpg"},
  {id: "6", name: "Éclat Nouveau Крем с SPF 50", price: 2100, category: "Уход за лицом", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/01/EX_18cb92a9-70ff-4234-98e6-b244ae2e02d3.jpg"},
  {id: "7", name: "Éclat Nouveau Патчи под глаза", price: 490, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/03/EX_c743ed14-0a6d-43e5-a61e-e7dbe97ff214.jpg"},
  {id: "8", name: "Éclat Nouveau Тонизирующий лосьон", price: 870, category: "Макияж", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_4455e7f4-21b2-4673-8a9b-093158cc05a9.jpg"},
  {id: "9", name: "Éclat Nouveau Бальзам для губ", price: 450, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_58a2987c-aaba-4f5b-865a-f17bee51ede8.jpg"},
  {id: "10", name: "Éclat Nouveau Масло для лица", price: 3200, category: "Парфюмерия", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_89913e0c-28a2-4c61-92fd-6b1253a3c259.jpg"},
  {id: "11", name: "Éclat Nouveau Глиняная маска", price: 1200, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_19d315ce-9cb6-4992-a49b-49c992c67fa0.jpg"},
  {id: "12", name: "Éclat Nouveau Спрей-увлажнитель", price: 1350, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a5017920-9639-4553-831a-51f6fe1410f4.jpg"},
   {id: "2", name: "Éclat Nouveau Гель-экфолиант «Pureté»", price: 950, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_026da3e1-f432-4096-b2ef-3f9c274a72d3.jpg"},
  {id: "3", name: "Éclat Nouveau Сыворотка с ретинолом", price: 2200, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/05/EX_f3f0b8f2-b5ed-4ee2-b26e-b15e469ffad9.jpg"},
  {id: "4", name: "Éclat Nouveau Мицеллярная вода", price: 650, category: "Макияж", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a44a7582-4c20-41aa-aa9c-d1c16b48e3dc.jpg"},
  {id: "5", name: "Éclat Nouveau Пилинг-маска «Or»", price: 1800, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/04/EX_3cb881e8-74c8-4c9c-b0e2-0d42673ba2f0.jpg"},
  {id: "6", name: "Éclat Nouveau Крем с SPF 50", price: 2100, category: "Уход за лицом", skinType: "Чувствительная", image: "https://www.letu.ru/common/img/pim/2025/01/EX_18cb92a9-70ff-4234-98e6-b244ae2e02d3.jpg"},
  {id: "7", name: "Éclat Nouveau Патчи под глаза", price: 490, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/03/EX_c743ed14-0a6d-43e5-a61e-e7dbe97ff214.jpg"},
  {id: "8", name: "Éclat Nouveau Тонизирующий лосьон", price: 870, category: "Макияж", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_4455e7f4-21b2-4673-8a9b-093158cc05a9.jpg"},
  {id: "9", name: "Éclat Nouveau Бальзам для губ", price: 450, category: "Уход за лицом", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_58a2987c-aaba-4f5b-865a-f17bee51ede8.jpg"},
  {id: "10", name: "Éclat Nouveau Масло для лица", price: 3200, category: "Парфюмерия", skinType: "Сухая", image: "https://www.letu.ru/common/img/pim/2025/01/EX_89913e0c-28a2-4c61-92fd-6b1253a3c259.jpg"},
  {id: "11", name: "Éclat Nouveau Глиняная маска", price: 1200, category: "Уход за лицом", skinType: "Жирная", image: "https://www.letu.ru/common/img/pim/2025/03/EX_19d315ce-9cb6-4992-a49b-49c992c67fa0.jpg"},
  {id: "12", name: "Éclat Nouveau Спрей-увлажнитель", price: 1350, category: "Уход за лицом", skinType: "Комбинированная", image: "https://www.letu.ru/common/img/pim/2025/02/EX_a5017920-9639-4553-831a-51f6fe1410f4.jpg"},
);


  function updateCartUI() {
      const cartItems = document.getElementById('cartItems');
      const cartTotal = document.getElementById('cartTotal');
      const cartCounter = document.getElementById('cartCounter');
      
      cartItems.innerHTML = '';
      let total = 0;
      
      cart.forEach(item => {
          total += item.price * item.quantity;
          const cartItem = document.createElement('div');
          cartItem.className = 'cart-item';
          cartItem.innerHTML = `
              <img src="${item.image}">
              <div class="cart-item-info">
                  <div class="cart-item-title">${item.name}</div>
                  <div class="cart-item-controls">
                      <button onclick="changeQuantity('${item.id}', -1)">−</button>
                      <span>${item.quantity}</span>
                      <button onclick="changeQuantity('${item.id}', 1)">+</button>
                      <button onclick="removeFromCart('${item.id}')">×</button>
                  </div>
              </div>
          `;
          cartItems.appendChild(cartItem);
      });
      
      cartTotal.textContent = `${total.toLocaleString()} ₽`;
      cartCounter.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function addToCart(product) {
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
          existing.quantity++;
      } else {
          cart.push({...product, quantity: 1});
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartUI();
  }

  function removeFromCart(productId) {
      cart = cart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartUI();
  }

  function changeQuantity(productId, delta) {
      const item = cart.find(i => i.id === productId);
      if (item) {
          item.quantity += delta;
          if (item.quantity <= 0) removeFromCart(productId);
          localStorage.setItem('cart', JSON.stringify(cart));
          updateCartUI();
      }
  }

  function toggleCart() {
      document.getElementById('cartPage').classList.toggle('active');
  }


  function createProductCard(product) {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.dataset.id = product.id;
      card.dataset.price = product.price;
      card.innerHTML = `
          <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
          <div class="product-info">
              <h3 class="product-name">${product.name}</h3>
              <div class="product-price">${product.price.toLocaleString()} ₽</div>
              <button class="add-to-cart">В корзину</button>
          </div>
      `;
      return card;
  }

  function renderProducts(filteredProducts = products) {
      const container = document.getElementById("productsContainer");
      const loadMoreBtn = document.querySelector(".load-more-btn");

      container.innerHTML = "";

      const search = document.getElementById("searchInput")?.value.toLowerCase() || '';
      const selectedCategories = Array.from(document.querySelectorAll("[name='category']:checked")).map(el => el.value);
      const selectedBrands = Array.from(document.querySelectorAll("[name='brand']:checked")).map(el => el.value);
      const selectedSkinTypes = Array.from(document.querySelectorAll("[name='skin-type']:checked")).map(el => el.value);
      const priceRanges = Array.from(document.querySelectorAll("[name='price']:checked")).map(el => el.value);
      
      const filtered = filteredProducts.filter(product => {

          const matchesSearch = product.name.toLowerCase().includes(search);
          
          const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);

          const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
  
          const matchesSkinType = selectedSkinTypes.length === 0 || selectedSkinTypes.includes(product.skinType);
          
          const matchesPrice = priceRanges.length === 0 || priceRanges.some(range => {
              const [min, max] = range.split("-").map(Number);
              return product.price >= min && (isNaN(max) || product.price <= max);
          });
          
          return matchesSearch && matchesCategory && matchesBrand && matchesSkinType && matchesPrice;
      });

      const productsToShow = filtered.slice(0, visibleProducts);
      productsToShow.forEach(product => {
          const card = createProductCard(product);
          container.appendChild(card);
      });
      
    
      if (visibleProducts >= filtered.length) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.style.display = "inline-block";
    }
    
      attachAddToCartListeners();
  }

  function attachAddToCartListeners() {

    document.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("click", function(event) {
        
            if (event.target.closest('.add-to-cart')) return;
            
            const product = {
                id: this.dataset.id,
                name: this.querySelector(".product-name").textContent,
                price: Number(this.dataset.price),
                image: this.querySelector("img").src
            };
            addToCart(product);
            card.classList.add("added-to-cart");
            setTimeout(() => card.classList.remove("added-to-cart"), 300);
        });
    });


    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", function(event) {
            event.stopPropagation(); 
            const productCard = this.closest(".product-card");
            const product = {
                id: productCard.dataset.id,
                name: productCard.querySelector(".product-name").textContent,
                price: Number(productCard.dataset.price),
                image: productCard.querySelector("img").src
            };
            addToCart(product);
            this.classList.add("added");
            setTimeout(() => this.classList.remove("added"), 300);
        });
    });
}
  function loadMoreProducts() {
      visibleProducts += productsPerPage;
      renderProducts();
  }

  function applyFilters() {
      visibleProducts = productsPerPage;
      renderProducts();
  }

  document.addEventListener("DOMContentLoaded", function() {
 
      document.getElementById("searchInput")?.addEventListener("input", applyFilters);
      
      document.querySelectorAll("input[type='checkbox']").forEach(input => {
          input.addEventListener("change", applyFilters);
      });

  
      renderProducts();
      updateCartUI();
    });