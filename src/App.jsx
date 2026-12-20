import { useState } from "react";

import {
  Menu,
  X,
  ShoppingBag,
  ArrowUpRight,
  MapPin,
  Clock,
  Coffee,
} from "lucide-react";

import "./App.css";

function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // MENU PRODUCTS
  const products = [
    {
      name: "Cold Coffee",
      category: "Coffee",
      price: "₹149",
      image: "photo-1461023058943-07fcbe16d735",
    },
    {
      name: "Classic Hot Coffee",
      category: "Coffee",
      price: "₹119",
      image: "photo-1509042239860-f550ce710b93",
    },
    {
      name: "Chocolate Shake",
      category: "Shakes",
      price: "₹179",
      image: "photo-1572490122747-3968b75cc699",
    },
    {
      name: "Plain Maggi",
      category: "Food",
      price: "₹99",
      image: "photo-1559847844-5315695dadae",
    },
    {
      name: "French Fries",
      category: "Food",
      price: "₹129",
      image: "photo-1573080496219-bb080dd4f877",
    },
    {
      name: "Veggie Pizza",
      category: "Pizza",
      price: "₹229",
      image: "photo-1513104890138-7c749659a591",
    },
  ];

  // ADD TO CART
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.name === item.name
      );

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  // UPDATE QUANTITY
  const updateQuantity = (name, change) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE ITEM
  const removeFromCart = (name) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.name !== name)
    );
  };

  // CART TOTAL
  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price.replace("₹", "")) * item.quantity,
    0
  );

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // PLACE ORDER
  const [orderNumber, setOrderNumber] = useState("");

const handlePlaceOrder = (event) => {
  event.preventDefault();

  const newOrderNumber = `BT-${Date.now().toString().slice(-8)}`;

  const customerName = event.target.elements.name.value;

  setConfirmedOrder({
    orderNumber: newOrderNumber,
    customerName: customerName,
    items: [...cart],
    total: cartTotal,
  });

  setOrderNumber(newOrderNumber);
  setCart([]);
  setCheckoutOpen(false);
  setCartOpen(false);
  setOrderSuccess(true);
};

  return (
    <div className="website">
          {orderSuccess && (
  <div className="success-overlay">
    <div className="success-box">

      <div className="success-icon">
        <svg viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="24" fill="none" />
          <path
            fill="none"
            d="M14 27l8 8 16-17"
          />
        </svg>
      </div>

      <h1>Order Placed!</h1>

      <p className="success-message">
        Thank you for choosing Bean There??
      </p>

      <p className="order-label">YOUR ORDER NUMBER</p>

      <h3 className="order-number">{orderNumber}</h3>

              <div className="success-order-details">

  <h3>Order Summary</h3>

  <p>
    <strong>Customer:</strong> {confirmedOrder?.customerName}
  </p>

  <div className="success-items">
    {confirmedOrder?.items.map((item) => (
      <div className="success-item" key={item.name}>
        <span>{item.name} × {item.quantity}</span>
        <span>
          ₹{Number(item.price.replace("₹", "")) * item.quantity}
        </span>
      </div>
    ))}
  </div>

  <div className="success-total">
    <strong>Total Amount</strong>
    <strong>₹{confirmedOrder?.total}</strong>
  </div>

</div>

      <p className="success-note">
        Your demo order has been confirmed successfully.
      </p>

      <button
        className="success-button"
        onClick={() => setOrderSuccess(false)}
      >
        Continue Shopping
        <ArrowUpRight size={18} />
      </button>

    </div>
  </div>
)}
      {/* NAVBAR */}

      <nav className="navbar">

        <a href="#home" className="logo">

          <span className="logo-icon">
            <Coffee size={23} />
          </span>

          <span>
            BEAN THERE<span className="logo-dots">??</span>
            <small>COFFEE • FOOD • GOOD VIBES</small>
          </span>

        </a>

        <div className={`nav-links ${mobileMenu ? "active" : ""}`}>

          <a href="#home" onClick={() => setMobileMenu(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMobileMenu(false)}>
            Our Story
          </a>

          <a href="#menu" onClick={() => setMobileMenu(false)}>
            Menu
          </a>

          <a href="#gallery" onClick={() => setMobileMenu(false)}>
            Gallery
          </a>

          <a href="#contact" onClick={() => setMobileMenu(false)}>
            Contact
          </a>

        </div>

        <div className="nav-actions">

          <button
            className="cart-button"
            onClick={() => setCartOpen(!cartOpen)}
          >
            <ShoppingBag size={18} />
            <span>{cartCount}</span>
          </button>

          <a href="#menu" className="nav-order">
            Order Now <ArrowUpRight size={17} />
          </a>

        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

      </nav>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <div className="hero-content">

            <div className="hero-tag">
              <span className="tag-dot"></span>
              YOUR FAVOURITE CORNER IN JAIPUR
            </div>

            <h1>
              Good Coffee.
              <br />
              <span>Great</span> Conversations.
            </h1>

            <p className="hero-description">
              A little coffee, a little happiness, and a whole lot
              of good vibes. Your perfect escape from the everyday.
            </p>

            <div className="hero-buttons">

              <a href="#menu" className="primary-button">
                Explore Our Menu <ArrowUpRight size={19} />
              </a>

              <a href="#about" className="secondary-button">
                Discover Our Story
              </a>

            </div>

            <div className="hero-info">

              <div>
                <MapPin size={18} />
                <span>Pratap Nagar, Jaipur</span>
              </div>

              <div>
                <Clock size={18} />
                <span>Open till 11 PM*</span>
              </div>

            </div>

          </div>

          <div className="hero-image">

            <div className="image-overlay"></div>

            <div className="floating-card">

              <span className="floating-icon">
                <Coffee size={21} />
              </span>

              <div>
                <strong>Made with love.</strong>
                <small>Served with happiness.</small>
              </div>

            </div>

            <div className="image-caption">
              <span>01 / THE COFFEE EXPERIENCE</span>
            </div>

          </div>

         
        </section>

        {/* MARQUEE */}

        <section className="marquee">
  <div className="marquee-track">

    {[1, 2, 3, 4].map((item) => (
      <span className="marquee-text" key={item}>
      GOOD COFFEE ✳ GOOD CONVERSATIONS ✳ GOOD FOOD ✳ GOOD VIBES ✳
      </span>
    ))}

  </div>
</section>

        {/* ABOUT */}

        <section className="about-section" id="about">

          <div className="section-label">A LITTLE ABOUT US</div>

          <h2>
            More than just coffee.
            <br />
            <span>It's a feeling.</span>
          </h2>

          <p>
            From your first sip of coffee to conversations that
            last for hours, Bean There?? is your cozy little
            corner to relax, connect and enjoy life's simple
            pleasures.
          </p>

          <a href="#contact" className="text-link">
            Find Your Happy Place <ArrowUpRight size={18} />
          </a>

        </section>

        {/* MENU SECTION */}

        <section className="menu-section" id="menu">

          <div className="section-label">SOMETHING DELICIOUS</div>

          <h2>
            Explore our
            <br />
            <span>little menu.</span>
          </h2>

          <p className="menu-intro">
            Your favourite food and drinks, all in one place.
          </p>

          {/* MENU CATEGORIES */}

          <div className="menu-categories">

            {["All", "Coffee", "Shakes", "Food", "Pizza"].map(
              (category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "category-btn active"
                      : "category-btn"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              )
            )}

          </div>

          {/* MENU PRODUCTS */}

          <div className="menu-preview">

            {products
              .filter(
                (item) =>
                  activeCategory === "All" ||
                  item.category === activeCategory
              )
              .map((item) => (

                <div className="menu-card" key={item.name}>

                  <img
                    src={`https://images.unsplash.com/${item.image}?w=700`}
                    alt={item.name}
                  />

                  <div className="menu-card-info">

                    <span>{item.category}</span>

                    <h3>{item.name}</h3>

                    <div className="menu-card-bottom">

                      <strong>{item.price}</strong>

                      <button
                        className="add-cart-btn"
                        onClick={() => addToCart(item)}
                      >
                        Add +
                      </button>

                    </div>

                  </div>

                </div>

              ))}

          </div>

        </section>

        {/* GALLERY */}

        <section className="gallery-section" id="gallery">

          <div className="section-label">A GLIMPSE OF OUR CAFE</div>

          <h2>
            Little moments.
            <br />
            <span>Beautiful memories.</span>
          </h2>

          <p className="gallery-intro">
            A cozy space, delicious food and good vibes.
          </p>

          <div className="gallery-grid">

            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800"
              alt="Cozy cafe interior"
            />

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
              alt="Coffee"
            />

            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
              alt="Cafe atmosphere"
            />

            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
              alt="Coffee cup"
            />

          </div>

        </section>

        {/* CONTACT */}

        <section className="contact-section" id="contact">

          <div>

            <div className="section-label">COME SAY HELLO</div>

            <h2>
              Your table
              <br />
              <span>is waiting.</span>
            </h2>

            <p>
              Find us in Pratap Nagar, Jaipur.
              Good coffee and good times await.
            </p>

          </div>

          <div className="contact-details">

            <p>
              <MapPin size={19} />
              Sector 17, Pratap Nagar, Jaipur
            </p>

            <p>
              <Clock size={19} />
              Closing time: 11 PM
            </p>

            <p>+91 90011 92557</p>

            <a href="tel:+919001192557" className="contact-button">
              Call The Cafe <ArrowUpRight size={18} />
            </a>

          </div>

        </section>

      </main>

      {/* CART PANEL */}

      {cartOpen && (

        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >

          <div
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="cart-header">

              <h2>Your Cart</h2>

              <button onClick={() => setCartOpen(false)}>
                ✕
              </button>

            </div>

            {cart.length === 0 ? (

  <div className="empty-cart">

    <div className="empty-cart-icon">
      <ShoppingBag size={42} />
    </div>

    <h3>Your Cart is Empty</h3>

    <p>Looks like you haven't added anything yet.</p>

    <button
      className="explore-menu-button"
      onClick={() => {
        setCartOpen(false);
        document.getElementById("menu")?.scrollIntoView({
          behavior: "smooth",
        });
      }}
    >
      Explore Menu
      <ArrowUpRight size={17} />
    </button>

  </div>

) : (

              <>

                {cart.map((item) => (

                  <div className="cart-item" key={item.name}>

                    <div>

                      <h4>{item.name}</h4>

                      <p>{item.price}</p>

                      <div className="quantity-controls">

                        <button
                          onClick={() => updateQuantity(item.name, -1)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.name, 1)}
                        >
                          +
                        </button>

                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.name)}
                      >
                        Remove
                      </button>

                    </div>

                    <strong>
                      ₹
                      {Number(item.price.replace("₹", "")) *
                        item.quantity}
                    </strong>

                  </div>

                ))}

                <div className="cart-total">

                  <strong>Total</strong>

                  <strong>₹{cartTotal}</strong>

                </div>

                <button
                  className="checkout-button"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Checkout
                </button>

              </>

            )}

          </div>

        </div>

      )}

      {/* CHECKOUT MODAL */}

      {checkoutOpen && (

        <div className="checkout-overlay">

          <div className="checkout-box">

            {/* CHECKOUT HEADER */}

            <div className="checkout-top">

              <div>
                <span>BEAN THERE??</span>
                <h2>Complete Your Order</h2>
                <p>Good coffee is just a few steps away.</p>
              </div>

              <button
                type="button"
                className="checkout-close"
                onClick={() => setCheckoutOpen(false)}
              >
                <X size={22} />
              </button>

            </div>

            {/* CHECKOUT FORM */}

            <form
              className="checkout-content"
              onSubmit={handlePlaceOrder}
            >

              {/* DELIVERY DETAILS */}

              <div className="checkout-section">

                <h3>Delivery Details</h3>

                <div className="checkout-form">

                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                  />

                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10 digit phone number"
                    required
                  />

                  <label>Delivery Address</label>

                  <textarea
                    name="address"
                    placeholder="House no., street, area..."
                    required
                  />

                </div>

              </div>

              {/* ORDER SUMMARY */}

              <div className="checkout-summary">

                <h3>Order Summary</h3>

                {cart.map((item) => (

                  <div className="summary-item" key={item.name}>

                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span>
                      ₹
                      {Number(item.price.replace("₹", "")) *
                        item.quantity}
                    </span>

                  </div>

                ))}

                <div className="summary-total">

                  <span>Total Amount</span>

                  <strong>₹{cartTotal}</strong>

                </div>

                <button
                  type="submit"
                  className="checkout-button"
                >
                  Place Order <ArrowUpRight size={18} />
                </button>

                <p className="checkout-note">
                  Thank you for choosing Bean There??
                </p>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-brand">

          <h3>
            BEAN THERE<span>??</span>
          </h3>

          <p>Good Coffee. Great Conversations.</p>

        </div>

        <div className="footer-bottom">

          <span>© 2026 Bean There??. demo website.</span>

          <a href="#home">
            Back to top ↑
          </a>

        </div>

      </footer>

    </div>
  );
}

export default App;