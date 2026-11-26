
const products = [

    {
        id: 1,
        name: "Studio One Wireless",
        cat: "Tech",
        sub: "Immersive sound · 40h battery",
        price: 8499,
        old: 9999,
        rating: 4.9,
        badge: "BESTSELLER",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
        desc: "Rich balanced sound, all-day comfort and intuitive controls in a clean silhouette."
    },

    {
        id: 2,
        name: "Chrono Minimal",
        cat: "Style",
        sub: "Precision movement · Steel case",
        price: 6299,
        old: 7499,
        rating: 4.8,
        badge: "JUST IN",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
        desc: "Quiet confidence for every day. A refined watch with a minimal dial and durable finish."
    },

    {
        id: 3,
        name: "Form Everyday Pack",
        cat: "Style",
        sub: "Recycled canvas · 18L capacity",
        price: 3199,
        old: 3999,
        rating: 4.7,
        badge: "-20%",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
        desc: "A functional carry companion with smart storage and durable recycled fabric."
    },

    {
        id: 4,
        name: "Halo Ambient Lamp",
        cat: "Living",
        sub: "Warm dimmable light · USB-C",
        price: 4599,
        old: 0,
        rating: 4.9,
        badge: "STAFF PICK",
        img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",
        desc: "A sculptural light that brings a soft warm glow to your space."
    },

    {
        id: 5,
        name: "Pulse Smart Speaker",
        cat: "Tech",
        sub: "360° audio · Voice ready",
        price: 5799,
        old: 6499,
        rating: 4.8,
        badge: "TRENDING",
        img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85",
        desc: "Room-filling sound in a compact form, made for playlists and podcasts."
    },

    {
        id: 6,
        name: "Sculpt Ceramic Set",
        cat: "Living",
        sub: "Hand-finished · Set of 2",
        price: 2299,
        old: 0,
        rating: 4.6,
        badge: "SMALL BATCH",
        img: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85",
        desc: "A hand-finished ceramic pair that brings texture and character to your table."
    },

    {
        id: 7,
        name: "Aero Runner",
        cat: "Style",
        sub: "Lightweight knit · All-day comfort",
        price: 6999,
        old: 7999,
        rating: 4.9,
        badge: "TOP RATED",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
        desc: "A versatile everyday sneaker with a lightweight feel and supportive shape."
    },

    {
        id: 8,
        name: "Arc Wireless Mouse",
        cat: "Tech",
        sub: "Ergonomic shape · Silent click",
        price: 1899,
        old: 2499,
        rating: 4.7,
        badge: "-24%",
        img: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=85",
        desc: "A precise desktop essential with a comfortable ergonomic profile and quiet controls."
    }

];

const $ = selector => document.querySelector(selector);

const money = number =>
    "₹" + number.toLocaleString("en-IN");

let category = "All";

let cart = JSON.parse(
    localStorage.getItem("nx-cart") || "[]"
);

let wish = JSON.parse(
    localStorage.getItem("nx-wish") || "[]"
);


// Toast notification

function toast(message) {

    $("#toast").textContent = message;

    $("#toast").classList.add("show");

    clearTimeout(window.tt);

    window.tt = setTimeout(() => {
        $("#toast").classList.remove("show");
    }, 2000);

}


// Product filtering and sorting

function render() {

    let query = $("#search").value.toLowerCase();

    let list = products.filter(product => {

        let categoryMatch =
            category === "All" || product.cat === category;

        let searchMatch =
            `${product.name} ${product.cat} ${product.sub}`
                .toLowerCase()
                .includes(query);

        return categoryMatch && searchMatch;

    });

    const sort = $("#sort").value;

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        list.sort((a, b) => b.rating - a.rating);
    }

    $("#countText").textContent =
        list.length + " PRODUCTS · CURATED DROP 06";

    $("#empty").hidden = !!list.length;

    $("#products").innerHTML = list.map(product => `

        <article class="card">

            <div class="photo">

                <img
                    loading="lazy"
                    src="${product.img}"
                    alt="${product.name}"
                >

                <span class="badge">
                    ${product.badge}
                </span>

                <button
                    class="heart ${wish.includes(product.id) ? "liked" : ""}"
                    data-wish="${product.id}"
                >
                    ${wish.includes(product.id) ? "♥" : "♡"}
                </button>

                <button
                    class="quick"
                    data-view="${product.id}"
                >
                    QUICK VIEW ↗
                </button>

            </div>

            <div class="info">

                <span class="cat">
                    ${product.cat}
                </span>

                <div class="name-row">

                    <h3>${product.name}</h3>

                    <span class="rating">
                        ★ ${product.rating}
                    </span>

                </div>

                <p class="sub">
                    ${product.sub}
                </p>

                <div class="buy">

                    ${money(product.price)}

                    ${product.old ? `
                        <span class="old">
                            ${money(product.old)}
                        </span>
                    ` : ""}

                    <button data-add="${product.id}">
                        +
                    </button>

                </div>

            </div>

        </article>

    `).join("");

    $("#wishCount").textContent = wish.length;

}


// Save data in browser

function save() {

    localStorage.setItem(
        "nx-cart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "nx-wish",
        JSON.stringify(wish)
    );

}


// Add product to cart

function add(id) {

    let item = cart.find(item => item.id === id);

    if (item) {

        item.qty++;

    } else {

        cart.push({
            id: id,
            qty: 1
        });

    }

    save();

    renderCart();

    toast("Added to your bag");

}


// Render shopping cart

function renderCart() {

    let count = cart.reduce(
        (total, item) => total + item.qty,
        0
    );

    let subtotal = cart.reduce(
        (total, item) => {

            let product = products.find(
                p => p.id === item.id
            );

            return total + product.price * item.qty;

        },
        0
    );

    let shipping =
        subtotal === 0 ? 0 :
        subtotal >= 2499 ? 0 : 99;

    $("#cartCount").textContent = count;

    $("#drawerCount").textContent =
        "(" + count + ")";

    $("#subtotal").textContent =
        money(subtotal);

    $("#shipping").textContent =
        subtotal === 0 ? "—" :
        shipping ? "₹99" : "FREE";

    $("#total").textContent =
        money(subtotal + shipping);

    $("#shipText").textContent =
        subtotal >= 2499
            ? "You unlocked free shipping!"
            : `You're ${money(Math.max(0, 2499 - subtotal))} away from free shipping`;

    $("#shipBar").style.width =
        Math.min(100, subtotal / 2499 * 100) + "%";


    // Cart items

    $("#cartItems").innerHTML = cart.length

        ? cart.map(item => {

            let product = products.find(
                p => p.id === item.id
            );

            return `

                <div class="cart-row">

                    <img src="${product.img}" alt="${product.name}">

                    <div>

                        <small>${product.cat}</small>

                        <h4>${product.name}</h4>

                        <b>${money(product.price)}</b>

                        <div class="qty">

                            <button
                                data-qty="${product.id}"
                                data-step="-1"
                            >
                                −
                            </button>

                            ${item.qty}

                            <button
                                data-qty="${product.id}"
                                data-step="1"
                            >
                                +
                            </button>

                        </div>

                    </div>

                    <button
                        class="remove"
                        data-remove="${product.id}"
                    >
                        ×
                    </button>

                </div>

            `;

        }).join("")

        : `
            <div style="text-align:center;padding:60px 10px;color:#999">
                <h3>Your bag is taking a break.</h3>
                <p>Find something you love and it will show up here.</p>
            </div>
        `;

    $("#summary").style.display =
        cart.length ? "block" : "none";

}


// Cart drawer controls

function openCart() {

    $("#drawer").classList.add("open");

    $("#shade").classList.add("show");

}

function closeCart() {

    $("#drawer").classList.remove("open");

    $("#shade").classList.remove("show");

}


// Product click events

$("#products").addEventListener("click", event => {

    const addButton =
        event.target.closest("[data-add]");

    const wishButton =
        event.target.closest("[data-wish]");

    const viewButton =
        event.target.closest("[data-view]");


    if (addButton) {

        add(+addButton.dataset.add);

    }


    if (wishButton) {

        let id = +wishButton.dataset.wish;

        wish = wish.includes(id)

            ? wish.filter(item => item !== id)

            : [...wish, id];

        save();

        render();

        toast(
            wish.includes(id)
                ? "Saved to wishlist"
                : "Removed from wishlist"
        );

    }


    // Product quick view

    if (viewButton) {

        let product = products.find(
            p => p.id === +viewButton.dataset.view
        );

        $("#modalBody").innerHTML = `

            <div class="modal-layout">

                <img src="${product.img}" alt="${product.name}">

                <div>

                    <small class="eyebrow">
                        ${product.cat.toUpperCase()} / NEXORA SELECT
                    </small>

                    <h2>${product.name}</h2>

                    <span class="rating">
                        ★ ${product.rating} customer rating
                    </span>

                    <p>${product.desc}</p>

                    <h3>${money(product.price)}</h3>

                    <button data-modal-add="${product.id}">
                        ADD TO BAG ↗
                    </button>

                </div>

            </div>

        `;

        $("#modal").classList.add("show");

    }

});


// Category filter

$("#tabs").addEventListener("click", event => {

    let button = event.target.closest("[data-filter]");

    if (!button) return;

    category = button.dataset.filter;

    document.querySelectorAll("#tabs button")
        .forEach(item => {

            item.classList.toggle(
                "active",
                item === button
            );

        });

    render();

});


// Category cards

document.querySelectorAll(".categories button")
    .forEach(button => {

        button.addEventListener("click", () => {

            category = button.dataset.cat;

            document.querySelectorAll("#tabs button")
                .forEach(item => {

                    item.classList.toggle(
                        "active",
                        item.dataset.filter === category
                    );

                });

            render();

            $("#shop").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


// Search and sorting

$("#search").addEventListener("input", render);

$("#sort").addEventListener("change", render);


// Reset filters

$("#reset").addEventListener("click", () => {

    $("#search").value = "";

    $("#sort").value = "featured";

    category = "All";

    document.querySelectorAll("#tabs button")
        .forEach(item => {

            item.classList.toggle(
                "active",
                item.dataset.filter === "All"
            );

        });

    render();

});


// Cart open and close

$("#openCart").onclick = openCart;

$("#closeCart").onclick = closeCart;

$("#shade").onclick = closeCart;


// Quantity and remove item

$("#cartItems").addEventListener("click", event => {

    let quantityButton =
        event.target.closest("[data-qty]");

    let removeButton =
        event.target.closest("[data-remove]");


    if (quantityButton) {

        let item = cart.find(
            x => x.id === +quantityButton.dataset.qty
        );

        item.qty += +quantityButton.dataset.step;

        if (item.qty < 1) {

            cart = cart.filter(
                x => x !== item
            );

        }

        save();

        renderCart();

    }


    if (removeButton) {

        cart = cart.filter(
            x => x.id !== +removeButton.dataset.remove
        );

        save();

        renderCart();

        toast("Item removed");

    }

});


// Close modal

$("#modal").addEventListener("click", event => {

    if (event.target.id === "modal") {
        $("#modal").classList.remove("show");
    }

});

$("#closeModal").onclick = () => {
    $("#modal").classList.remove("show");
};


// Add from quick-view modal

$("#modalBody").addEventListener("click", event => {

    let button = event.target.closest("[data-modal-add]");

    if (!button) return;

    add(+button.dataset.modalAdd);

    $("#modal").classList.remove("show");

    openCart();

});


// Demo checkout

$("#checkout").onclick = () => {

    if (!cart.length) return;

    let subtotal = cart.reduce(
        (total, item) => {

            let product = products.find(
                p => p.id === item.id
            );

            return total + product.price * item.qty;

        },
        0
    );

    alert(
        "NEXORA DEMO CHECKOUT\n" +
        "Order total: " +
        money(subtotal + (subtotal >= 2499 ? 0 : 99)) +
        "\n\nThis is a prototype. No payment has been collected."
    );

    cart = [];

    save();

    renderCart();

    closeCart();

    toast("Demo order placed — thank you!");

};


// Mobile menu

$("#menu").onclick = () => {

    document.querySelector("nav")
        .classList.toggle("show");

};


// Wishlist button

$("#wishHead").onclick = () => {

    if (!wish.length) {

        toast("Your wishlist is waiting for a favourite");

        return;

    }

    toast(
        wish.length + " saved item(s) — tap the hearts to manage"
    );

};


// Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

        $("#modal").classList.remove("show");

    }

});


// Initial rendering

render();

renderCart();
