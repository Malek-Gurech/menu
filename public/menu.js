const menu = [
  {
    id: 1,
    title: "buttermilk pancakes",
    category: "breakfast",
    price: 15.99,
    img: "./images/item-1.jpeg",
    desc: `Fluffy golden pancakes stacked high, drizzled with warm syrup and a touch of butter — the perfect morning indulgence. `,
  },
  {
    id: 2,
    title: "diner double",
    category: "lunch",
    price: 13.99,
    img: "./images/item-2.jpeg",
    desc: `hearty double-layered burger with juicy beef, melted cheese, and crisp toppings, made to satisfy the biggest appetites. `,
  },
  {
    id: 3,
    title: "strawberry milkshake",
    category: "shakes",
    price: 6.99,
    img: "./images/item-11.jpg",
    desc: `Sweet, creamy, and bursting with fresh strawberry flavor — a refreshing treat 
  that’s pure bliss in every sip.`,
  },
  {
    id: 4,
    title: "jack power",
    category: "breakfast",
    price: 20.99,
    img: "./images/item-12.jpg",
    desc: `Packed with flavor and energy, this rolled egg delight combines tender 
           ground meat, fresh veggies, a hint of mayo, and crispy chips — a powerhouse 
           meal to fuel your day. `,
  },
  {
    id: 5,
    title: "egg attack",
    category: "lunch",
    price: 22.99,
    img: "./images/item-5.jpeg",
    desc: `franzen vegan pabst bicycle rights kickstarter pinterest meditation farm-to-table 90's pop-up `,
  },
  {
    id: 6,
    title: "oreo dream",
    category: "shakes",
    price: 18.99,
    img: "./images/item-6.jpeg",
    desc: `Portland chicharrones ethical edison bulb, palo santo craft beer chia heirloom iPhone everyday`,
  },
  {
    id: 7,
    title: "bacon overflow",
    category: "breakfast",
    price: 8.99,
    img: "./images/item-7.jpeg",
    desc: `carry jianbing normcore freegan. Viral single-origin coffee live-edge, pork belly cloud bread iceland put a bird `,
  },
  {
    id: 8,
    title: "american classic",
    category: "lunch",
    price: 12.99,
    img: "./images/item-8.jpeg",
    desc: `on it tumblr kickstarter thundercats migas everyday carry squid palo santo leggings. Food truck truffaut  `,
  },
  {
    id: 9,
    title: "quarantine buddy",
    category: "shakes",
    price: 16.99,
    img: "./images/item-9.jpeg",
    desc: `skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.`,
  },
  {
    id: 13,
    title: "steak",
    category: "dinner",
    price: 12.99,
    img: "./images/item-15.jpg",
    desc: `Juicy, perfectly grilled steak paired with golden crispy chips — hearty and satisfying.`,
  },
  {
    id: 11,
    title: "bison steak",
    category: "friday-special",
    price: 22.99,
    img: "./images/item-10.jpeg",
    desc: `skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.`,
  },
  {
    id: 14,
    title: "cuppiccino",
    category: "breakfast",
    price: 2.99,
    img: "./images/item-19.jpg",
    desc: `Rich espresso topped with velvety steamed milk and a light froth — smooth, warm, and energizing.`,
  },
  {
    id: 15,
    title: "salad",
    category: "breakfast",
    price: 6.99,
    img: "./images/item-18.jpg",
    desc: `A colorful mix of crisp greens, fresh veggies, and light dressing — wholesome and refreshing.`,
  },
  {
    id: 16,
    title: "hamburger",
    category: "lunch",
    price: 7.99,
    img: "./images/item-16.jpg",
    desc: `A juicy beef patty stacked with fresh lettuce, tomato, and cheese, all tucked into a soft, toasted bun.`,
  },
  {
    id: 17,
    title: "pizza",
    category: "dinner",
    price: 9.99,
    img: "./images/item-14.jpg",
    desc: `Crispy crust topped with tender chicken, melted cheese, and rich tomato sauce — comfort food done right.`,
  },
  {
    id: 18,
    title: "banana caramel shake",
    category: "breakfast",
    price: 9.99,
    img: "./images/item-20.jpg",
    desc: `A creamy blend of ripe bananas and rich caramel, topped with whipped cream — a delightful morning treat.`,
  },
  {
    id: 19,
    title: "chocolate delight milkshake",
    category: "breakfast",
    price: 9.99,
    img: "./images/item-21.jpg",
    desc: `Rich chocolate flavor blended with creamy milk and topped with whipped cream — a decadent morning treat.`,
  },
  {
    id: 20,
    title: "grilled chicken wrap",
    category: "lunch",
    price: 10.99,
    img: "./images/item-24.jpg",
    desc: `Crispy crust topped with tender chicken, melted cheese, and rich tomato sauce — comfort food done right.`,
  },
  {
    id: 21,
    title: "herb chicken",
    category: "dinner",
    price: 9.99,
    img: "./images/item-25.jpg",
    desc: `Crispy crust topped with tender chicken, melted cheese, and rich tomato sauce — comfort food done right.`,
  },
  {
    id: 22,
    title: "eggs & bacon stack",
    category: "breakfast",
    price: 9.99,
    img: "./images/item-22.jpg",
    desc: `Crispy crust topped with tender chicken, melted cheese, and rich tomato sauce — comfort food done right.`,
  },
  {
    id: 23,
    title: "pasta alfredo",
    category: "dinner",
    price: 9.99,
    img: "./images/item-26.jpg",
    desc: `Creamy alfredo sauce tossed with fettuccine pasta and topped with parmesan cheese — a classic Italian dish.`,
  },
  {
    id: 24,
    title: "avocado toast",
    category: "breakfast",
    price: 9.99,
    img: "./images/item-23.jpg",
    desc: `Crispy toast topped with creamy avocado, fresh tomatoes, and a sprinkle of salt — a nutritious start to your day.`,
  },
];
const sectionCenter = document.querySelector(".section-center");
const btnContainer = document.querySelector(".btn-container");

// display all items when page loads
window.addEventListener("DOMContentLoaded", function () {
  diplayMenuItems(menu);
  displayMenuButtons();
});

function diplayMenuItems(menuItems) {
  let displayMenu = menuItems.map(function (item) {
    return `
    <article class="menu-item">
          <img src=${item.img} alt=${item.title} class="photo" />
          <div class="item-info">
            <header>
              <h4>${item.title}</h4>
              <h4 class="price">$${item.price}</h4>
            </header>
            <p class="item-text">
              ${item.desc}
            </p>
          </div>
    </article>`;
  });
  displayMenu = displayMenu.join("");
  sectionCenter.innerHTML = displayMenu;
}

function displayMenuButtons() {
  const categories = menu.reduce(
    function (values, item) {
      if (!values.includes(item.category)) {
        values.push(item.category);
      }
      return values;
    },
    ["all"]
  );
  const categoryBtns = categories
    .map(function (category) {
      return `<button type="button" class="filter-btn" data-id=${category}>
          ${category}
        </button>`;
    })
    .join("");

  btnContainer.innerHTML = categoryBtns;
  const filterBtns = btnContainer.querySelectorAll(".filter-btn");
  console.log(filterBtns);

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      // console.log(e.currentTarget.dataset);
      const category = e.currentTarget.dataset.id;
      const menuCategory = menu.filter(function (menuItem) {
        // console.log(menuItem.category);
        if (menuItem.category === category) {
          return menuItem;
        }
      });
      if (category === "all") {
        diplayMenuItems(menu);
      } else {
        diplayMenuItems(menuCategory);
      }
    });
  });
}
