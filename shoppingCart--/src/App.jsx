
import React, { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Premium Sneakers",
    price: 2499,
    category: "Shoes",
    description: "Premium comfortable sneakers for everyday style.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: 3999,
    category: "Accessories",
    description: "A stylish modern watch.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
  },
  {
    id: 3,
    name: "Modern Headphones",
    price: 1999,
    category: "Electronics",
    description: "Enjoy your favourite music.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"
  },
  {
    id: 4,
    name: "Classic Backpack",
    price: 1499,
    category: "Accessories",
    description: "A practical backpack for college and travel.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
  },
  {
    id: 5,
    name: "Premium Hoodie",
    price: 1799,
    category: "Fashion",
    description: "A comfortable modern hoodie.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
  },
  {
    id: 6,
    name: "Stylish Sunglasses",
    price: 999,
    category: "Accessories",
    description: "Modern sunglasses for everyday style.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
  },
  {
    id: 7,
    name: "Gaming Keyboard",
    price: 2299,
    category: "Electronics",
    description: "A modern gaming keyboard.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700"
  },
  {
    id: 8,
    name: "Travel Backpack",
    price: 1899,
    category: "Accessories",
    description: "A spacious backpack for everyday adventures.",
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=700"
  },

  // TOYS
  {
    id: 9,
    name: "Cute Teddy Bear",
    price: 599,
    category: "Toys",
    description: "A soft and cuddly teddy bear.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
  },
  {
    id: 10,
    name: "Toy Racing Car",
    price: 899,
    category: "Toys",
    description: "A colorful racing car toy.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },
  {
    id: 11,
    name: "Building Blocks",
    price: 1299,
    category: "Toys",
    description: "Creative building blocks for learning and fun.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 12,
    name: "Toy Robot",
    price: 1499,
    category: "Toys",
    description: "A fun robot toy for imaginative play.",
    image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=700"
  },
  {
    id: 13,
    name: "Colorful Toy Puzzle",
    price: 499,
    category: "Toys",
    description: "A colorful puzzle for creative thinking.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 14,
    name: "Cute Doll",
    price: 749,
    category: "Toys",
    description: "A cute doll for imaginative play.",
    image: "https://images.unsplash.com/photo-1560961911-ba7ef651a56c?w=700"
  },
  {
    id: 15,
    name: "Toy Dinosaur",
    price: 899,
    category: "Toys",
    description: "A fun dinosaur toy for imaginative play.",
    image: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=700"
  },
  {
    id: 16,
    name: "Mini Teddy Bear",
    price: 499,
    category: "Toys",
    description: "A cute soft teddy bear.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
  },
  {
    id: 17,
    name: "Toy Building Set",
    price: 1499,
    category: "Toys",
    description: "Creative building toys for fun.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 18,
    name: "Kids Toy Car",
    price: 699,
    category: "Toys",
    description: "A colorful toy car.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },

  // ELECTRONICS
  {
    id: 19,
    name: "Wireless Mouse",
    price: 799,
    category: "Electronics",
    description: "A modern wireless computer mouse.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=700"
  },
  {
    id: 20,
    name: "Laptop",
    price: 45999,
    category: "Electronics",
    description: "A modern laptop for work and study.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700"
  },

  // SHOES
  {
    id: 21,
    name: "Sports Shoes",
    price: 1999,
    category: "Shoes",
    description: "Comfortable sports shoes.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  },

  // FASHION
  {
    id: 22,
    name: "Denim Jacket",
    price: 2499,
    category: "Fashion",
    description: "A stylish denim jacket.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700"
  },

  // ACCESSORIES
  {
    id: 23,
    name: "Travel Sunglasses",
    price: 1199,
    category: "Accessories",
    description: "Modern sunglasses for travel.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
  },
  {
    id: 24,
    name: "Smart Watch",
    price: 2999,
    category: "Electronics",
    description: "A modern smartwatch.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
  },

  // NEW SHOES
  {
    id: 25,
    name: "Nike Running Shoes",
    price: 3499,
    category: "Shoes",
    description: "Lightweight running shoes for everyday comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 26,
    name: "White Sneakers",
    price: 2199,
    category: "Shoes",
    description: "Classic white sneakers for casual outfits.",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  },
  {
    id: 27,
    name: "Sports Running Shoes",
    price: 2799,
    category: "Shoes",
    description: "Comfortable shoes for sports and daily activities.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  },
  {
    id: 28,
    name: "Black Casual Shoes",
    price: 1899,
    category: "Shoes",
    description: "Stylish black shoes for everyday wear.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 29,
    name: "Classic Basketball Shoes",
    price: 3999,
    category: "Shoes",
    description: "Sporty basketball-inspired footwear.",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  },
  {
    id: 30,
    name: "Canvas Sneakers",
    price: 1299,
    category: "Shoes",
    description: "Simple canvas shoes for casual style.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 31,
    name: "Premium Running Shoes",
    price: 4299,
    category: "Shoes",
    description: "Modern running shoes with a sporty look.",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700"
  },
  {
    id: 32,
    name: "Casual Fashion Shoes",
    price: 1999,
    category: "Shoes",
    description: "Comfortable shoes for daily fashion.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 33,
    name: "Classic Leather Shoes",
    price: 2999,
    category: "Shoes",
    description: "Elegant footwear for formal occasions.",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700"
  },
  {
    id: 34,
    name: "Street Style Sneakers",
    price: 2499,
    category: "Shoes",
    description: "Modern sneakers for streetwear outfits.",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  },

  // NEW TOY
  {
    id: 35,
    name: "Remote Control Toy Car",
    price: 1299,
    category: "Toys",
    description: "A fun remote control car for kids.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },

  {
    id: 36,
    name: "Toy Train Set",
    price: 1599,
    category: "Toys",
    description: "A colorful toy train set for creative play.",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=700"
  },
  {
    id: 37,
    name: "Toy Airplane",
    price: 899,
    category: "Toys",
    description: "A fun airplane toy.",
    image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=700"
  },
  {
    id: 38,
    name: "Colorful Toy Blocks",
    price: 699,
    category: "Toys",
    description: "Building blocks for creative activities.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 39,
    name: "Toy Basketball",
    price: 499,
    category: "Toys",
    description: "A fun basketball toy.",
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700"
  },
  {
    id: 40,
    name: "Plush Teddy",
    price: 799,
    category: "Toys",
    description: "A soft plush teddy bear.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
  },
  {
    id: 41,
    name: "Toy Helicopter",
    price: 1199,
    category: "Toys",
    description: "A miniature helicopter toy.",
    image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=700"
  },
  {
    id: 42,
    name: "Toy Robot Figure",
    price: 999,
    category: "Toys",
    description: "A colorful robot figure.",
    image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=700"
  },
  {
    id: 43,
    name: "Toy Puzzle Box",
    price: 599,
    category: "Toys",
    description: "A creative puzzle game.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 44,
    name: "Toy Sports Car",
    price: 899,
    category: "Toys",
    description: "A stylish miniature sports car.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },
  {
    id: 45,
    name: "Cute Plush Animal",
    price: 699,
    category: "Toys",
    description: "A soft plush animal toy.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
  },
  {
    id: 46,
    name: "Toy Castle Blocks",
    price: 1499,
    category: "Toys",
    description: "Build your own colorful castle.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 47,
    name: "Toy Monster Truck",
    price: 1299,
    category: "Toys",
    description: "A miniature monster truck.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },
  {
    id: 48,
    name: "Toy Music Keyboard",
    price: 1799,
    category: "Toys",
    description: "A colorful musical toy keyboard.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=700"
  },
  {
    id: 49,
    name: "Toy Dinosaur Figure",
    price: 699,
    category: "Toys",
    description: "A dinosaur figure for imaginative play.",
    image: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=700"
  },
  {
    id: 50,
    name: "Toy Building Bricks",
    price: 999,
    category: "Toys",
    description: "Creative construction bricks.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },
  {
    id: 51,
    name: "Mini Toy Bus",
    price: 599,
    category: "Toys",
    description: "A colorful miniature bus.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },
  {
    id: 52,
    name: "Plush Teddy Collection",
    price: 1199,
    category: "Toys",
    description: "A lovely plush teddy collection.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
  },
  {
    id: 53,
    name: "Toy Space Robot",
    price: 1499,
    category: "Toys",
    description: "A fun space-themed robot toy.",
    image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=700"
  },
  {
    id: 54,
    name: "Toy Racing Track",
    price: 1899,
    category: "Toys",
    description: "A racing track for miniature cars.",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=700"
  },
  {
    id: 55,
    name: "Learning Puzzle",
    price: 499,
    category: "Toys",
    description: "A fun learning puzzle.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700"
  },

];

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // ADD TO CART
  const addToCart = (product, qty = 1) => {
    setCart((previousCart) => [
      ...previousCart,
      ...Array.from({ length: qty }, () => product)
    ]);
  };

  // REMOVE FROM CART
  const removeFromCart = (indexToRemove) => {
    setCart((previousCart) =>
      previousCart.filter((_, index) => index !== indexToRemove)
    );
  };

  // FILTER PRODUCTS
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  // TOTAL PRICE
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SHO<span>PPING</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#toys">Toys</a>
          <a href="#about">About</a>
        </div>

        <a href="#cart" className="cart">
          🛒 Cart <span>{cart.length}</span>
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">NEW COLLECTION 2026</p>

          <h1>
            Shopping
            <br />
            <span>Reimagined.</span>
          </h1>

          <p className="hero-description">
            Discover premium products, fashionable
            accessories and amazing toys.
          </p>

          <a href="#shop" className="shop-btn">
            Explore Collection →
          </a>
        </div>

        <div className="hero-circle">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
            alt="Featured sneakers"
          />
        </div>
      </section>

      {/* SHOP */}
      <section className="shop-section" id="shop">
        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Trending Products</h2>
        </div>

        {/* CATEGORY FILTER */}
        <div className="filters">
          {[
            "All",
            "Shoes",
            "Fashion",
            "Accessories",
            "Electronics",
            "Toys"
          ].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div
              className="product-card"
              key={product.id}
              onClick={() => {
                setSelectedProduct(product);
                setQuantity(1);
              }}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="new-label">NEW</span>
              </div>

              <div className="product-info">
                <p>{product.category}</p>
                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <h3>₹{product.price}</h3>

                  <button
                    className="add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TOYS COLLECTION */}
      <section className="toys-banner" id="toys">
        <p>FUN FOR EVERYONE</p>
        <h2>Discover Our Toy Collection 🧸</h2>

        <button
          onClick={() => {
            setCategory("Toys");
            document.getElementById("shop")?.scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          Explore Toys →
        </button>
      </section>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="details-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="details-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <div className="details-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="details-info">
              <p className="tagline">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>
              <h3>₹{selectedProduct.price}</h3>

              <p>{selectedProduct.description}</p>

              {/* QUANTITY */}
              <div className="quantity">
                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity((q) => q + 1)}>
                  +
                </button>
              </div>

              <h3>
                Subtotal: ₹{selectedProduct.price * quantity}
              </h3>

              <button
                className="detail-add-btn"
                onClick={() => {
                  addToCart(selectedProduct, quantity);
                  setSelectedProduct(null);
                }}
              >
                Add To Cart 🛒
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SHOPPING CART */}
      <section className="cart-section" id="cart">
        <div className="cart-heading">
          <p>YOUR PURCHASES</p>
          <h2>Your Shopping Cart 🛍️</h2>
          <span>Total Items: {cart.length}</span>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">
            Your cart is empty. Start shopping!
          </p>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((item, index) => (
                <div
                  className="cart-item"
                  key={`${item.id}-${index}`}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.category}</p>
                  </div>

                  <strong>₹{item.price}</strong>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>

              <button
                className="clear-btn"
                onClick={() => setCart([])}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </section>

      {/* FOOTER */}
      <footer id="about">
        <h2>SHOPPING.</h2>
        <p>Experience shopping differently.</p>
        <p>© 2026 Shopping. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
