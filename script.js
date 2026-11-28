
const products = [
    {
        id: 1,
        name: "Premium Cat Food",
        category: "Makanan",
        pet: "Kucing",
        price: 85000,
        image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
        label: "Best Seller"
    },
    {
        id: 2,
        name: "Dog Food Premium",
        category: "Makanan",
        pet: "Anjing",
        price: 120000,
        image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
        label: "Popular"
    },
    {
        id: 3,
        name: "Cute Cat Toy",
        category: "Aksesoris",
        pet: "Kucing",
        price: 35000,
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500",
        label: "New"
    },
    {
        id: 4,
        name: "Dog Collar",
        category: "Aksesoris",
        pet: "Anjing",
        price: 45000,
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500",
        label: "Popular"
    },
    {
        id: 5,
        name: "Cat Litter",
        category: "Kucing",
        pet: "Kucing",
        price: 55000,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500",
        label: "Best Seller"
    },
    {
        id: 6,
        name: "Dog Shampoo",
        category: "Anjing",
        pet: "Anjing",
        price: 40000,
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500",
        label: "New"
    },
    {
        id: 7,
        name: "Cat Snack",
        category: "Makanan",
        pet: "Kucing",
        price: 25000,
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500",
        label: "Popular"
    },
    {
        id: 8,
        name: "Pet Accessories",
        category: "Aksesoris",
        pet: "Anjing",
        price: 65000,
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500",
        label: "New"
    }
];

let cart = [];
let activeCategory = "Semua";
let searchKeyword = "";

const formatRupiah = (number) => {
    return "Rp " + number.toLocaleString("id-ID");
};

// MENAMPILKAN PRODUK
function tampilkanProduk(data = products) {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (data.length === 0) {
        productList.innerHTML = `
            <div class="empty-message">
                Produk tidak ditemukan.
            </div>
        `;
        return;
    }

    data.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">

                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">

                    <span class="product-label">
                        ${product.label}
                    </span>
                </div>

                <div class="product-info">

                    <div class="product-category">
                        ${product.pet} • ${product.category}
                    </div>

                    <h3>${product.name}</h3>

                    <div class="rating">
                        ★★★★★ <span style="color:#999;">(4.9)</span>
                    </div>

                    <div class="product-bottom">

                        <span class="price">
                            ${formatRupiah(product.price)}
                        </span>

                        <button class="add-btn"
                            onclick="tambahKeranjang(${product.id})">
                            +
                        </button>

                    </div>

                </div>
            </div>
        `;
    });
}

// FILTER KATEGORI
function filterProduk(category, button) {
    activeCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    prosesFilter();
}

// FILTER DARI KARTU KATEGORI
function pilihKategori(category) {
    activeCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.textContent.trim() ===
            (category === "Makanan" ? "Food" :
             category === "Aksesoris" ? "Accessories" :
             category === "Kucing" ? "Cats" : "Dogs")
        );
    });

    prosesFilter();

    document.getElementById("produk").scrollIntoView({
        behavior: "smooth"
    });
}

// PENCARIAN DAN FILTER
function prosesFilter() {
    const result = products.filter(product => {

        const cocokKategori =
            activeCategory === "Semua" ||
            product.category === activeCategory ||
            product.pet === activeCategory;

        const cocokPencarian =
            product.name.toLowerCase().includes(searchKeyword) ||
            product.pet.toLowerCase().includes(searchKeyword) ||
            product.category.toLowerCase().includes(searchKeyword);

        return cocokKategori && cocokPencarian;
    });

    tampilkanProduk(result);
}

// SEARCH
document.getElementById("searchInput").addEventListener("input", function() {
    searchKeyword = this.value.toLowerCase();
    prosesFilter();
});

// TAMBAH KERANJANG
function tambahKeranjang(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateKeranjang();

    alert(product.name + " berhasil ditambahkan!");
}

// UPDATE JUMLAH KERANJANG
function updateKeranjang() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cartCount").textContent = totalQuantity;
}

// BUKA KERANJANG
function bukaKeranjang() {
    document.getElementById("cartModal").classList.add("show");

    tampilkanKeranjang();
}

// TUTUP KERANJANG
function tutupKeranjang() {
    document.getElementById("cartModal").classList.remove("show");
}

// TAMPILKAN ISI KERANJANG
function tampilkanKeranjang() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p style="text-align:center; padding:25px; color:#888;">
                Keranjang belanja masih kosong.
            </p>
        `;
    }

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p style="color:#888; margin-top:5px;">
                        ${formatRupiah(item.price)} × ${item.quantity}
                    </p>
                </div>

                <div style="text-align:right;">
                    <strong>${formatRupiah(subtotal)}</strong>
                    <br>
                    <button onclick="hapusKeranjang(${item.id})">
                        Hapus
                    </button>
                </div>

            </div>
        `;
    });

    document.getElementById("cartTotal").textContent =
        formatRupiah(total);
}

// HAPUS PRODUK
function hapusKeranjang(id) {
    cart = cart.filter(item => item.id !== id);

    updateKeranjang();
    tampilkanKeranjang();
}

// CHECKOUT SEDERHANA
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    alert(
        "Produk berhasil disiapkan untuk checkout.\n" +
        "Fitur pembayaran akan dihubungkan pada tahap berikutnya."
    );
}

// TUTUP MODAL SAAT AREA LUAR DIKLIK
document.getElementById("cartModal").addEventListener("click", function(event) {
    if (event.target === this) {
        tutupKeranjang();
    }
});

// TAMPILKAN PRODUK PERTAMA KALI
tampilkanProduk();
