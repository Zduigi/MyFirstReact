
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [messageSent, setMessageSent] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartMessage, setCartMessage] = useState('')
  const [coupon, setCoupon] = useState('')
const [discount, setDiscount] = useState(0)
const [reviews, setReviews] = useState(() => {
  const savedReviews = localStorage.getItem('reviews')
  return savedReviews ? JSON.parse(savedReviews) : {}
})

const [reviewRatings, setReviewRatings] = useState({})
const [reviewTexts, setReviewTexts] = useState({})
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])
useEffect(() => {
  localStorage.setItem('reviews', JSON.stringify(reviews))
}, [reviews])
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)
  const finalPrice = totalPrice - (totalPrice * discount / 100)

  return (
    <div className="website">

      <nav className="navbar">
        <h2>Sweet Corner</h2>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <span
          className="cart"
          onClick={() => setCartOpen(!cartOpen)}
        >
          Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
        </span>

        <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      {cartMessage && (
        <p className="cart-message">
          {cartMessage}
        </p>
      )}

      {cartOpen && (
        <div className="cart-box">

          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <button onClick={() => setCartOpen(false)}>×</button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <p key={index}>
                  {item.name} - {item.price} EGP
                  <br />
                  Quantity: {item.quantity}

                  <button onClick={() => {
                    setCart(cart.map((product, i) =>
                      i === index
                        ? { ...product, quantity: product.quantity + 1 }
                        : product
                    ))
                  }}>
                    +
                  </button>

                  <button onClick={() => {
                    if (item.quantity > 1) {
                      setCart(cart.map((product, i) =>
                        i === index
                          ? { ...product, quantity: product.quantity - 1 }
                          : product
                      ))
                    }
                  }}>
                    -
                  </button>

                  <button onClick={() => {
                    setCart(cart.filter((_, i) => i !== index))
                  }}>
                    Remove
                  </button>
                </p>
              ))}

              <div className="coupon-box">
  <h3>Have a Coupon?</h3>

  <input
    type="text"
    placeholder="Enter coupon code"
    value={coupon}
    onChange={(e) => setCoupon(e.target.value)}
  />

  <button onClick={() => {
    if (coupon.trim().toUpperCase() === 'SWEET10') {
      setDiscount(10)
      setCartMessage('10% Discount Applied! ❤️')
    } else {
      setDiscount(0)
      setCartMessage('Invalid Coupon Code!')
    }
  }}>
    Apply
  </button>
</div>

<p>Subtotal: {totalPrice} EGP</p>
<p>Discount: {discount}%</p>
<h3>Final Price: {finalPrice} EGP</h3>

              <button onClick={() => {
  setCart([])
  setDiscount(0)
  setCoupon('')
}}>
  Clear Cart
</button>

              <button onClick={() => {
                setCartOpen(false)
                setCheckoutOpen(true)
              }}>
                Checkout
              </button>
            </>
          )}

        </div>
      )}

      {checkoutOpen && (
        <div className="checkout-box">
          <form onSubmit={(e) => {
            e.preventDefault()
            setOrderSuccess(true)
setCart([])
setDiscount(0)
setCoupon('')
setCheckoutOpen(false)
          }}>

            <h2>Checkout</h2>
            <p>Complete your order</p>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
            />

            <textarea
              placeholder="Your Address"
              required
            ></textarea>
<p>Subtotal: {totalPrice} EGP</p>

<p>Discount: {discount}%</p>

<h3>Total: {finalPrice} EGP</h3>

            <button type="submit">
              Place Order
            </button>

            <button
              type="button"
              onClick={() => setCheckoutOpen(false)}
            >
              Back to Shopping
            </button>

          </form>
        </div>
      )}

      {orderSuccess && (
        <div className="order-success">
          <h2>Order Confirmed! ❤️</h2>
          <p>Your order has been placed successfully.</p>
          <p>Thank you for shopping with Sweet Corner!</p>

          <button onClick={() => setOrderSuccess(false)}>
            Continue Shopping
          </button>
        </div>
      )}

      <section className="home" id="home">
        <div className="home-text">
          <h1>Sweet Moments Begin Here</h1>
          <p>Enjoy the sweetest desserts made with love.</p>

          <button onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            Explore Menu
          </button>
        </div>

        <div className="home-image">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
            alt="Chocolate Cake"
          />
        </div>
      </section>

      <section className="menu" id="menu">
        <h2>Our Special Desserts</h2>
        <p>Made with love, just for you</p>

        <div className="menu-container">

  {[
    {
      name: 'Chocolate Cake',
      price: 150,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
      description: 'Delicious chocolate dessert'
    },
    {
      name: 'Strawberry Dessert',
      price: 120,
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
      description: 'Fresh and sweet strawberries'
    },
    {
      name: 'Sweet Donuts',
      price: 80,
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500',
      description: 'Soft and delicious donuts'
    },
    {
      name: 'Red Velvet Cake',
      price: 140,
      image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500',
      description: 'Red velvet with creamy frosting'
    },
    {
      name: 'Chocolate Brownies',
      price: 90,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500',
      description: 'Rich and fudgy chocolate'
    },
    {
      name: 'Strawberry Cheesecake',
      price: 160,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      description: 'Creamy cheesecake with fresh strawberries'
    },
    {
      name: 'Chocolate Eclair',
      price: 75,
      image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=500',
      description: 'Delicious pastry filled with cream'
    },
    {
      name: 'Cinnamon Rolls',
      price: 85,
      image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=500',
      description: 'Soft rolls with cinnamon and sweet icing'
    },
    {
      name: 'French Macarons',
      price: 110,
      image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500',
      description: 'Colorful and delicious French sweets'
    }
  ].map((item, index) => (
    <div className="dessert-card" key={index}>
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <span>{item.price} EGP</span>
      {reviews[item.name]?.length > 0 && (
  <div className="average-rating">
    <span>⭐ {
      (
        reviews[item.name].reduce(
          (total, review) => total + review.rating,
          0
        ) / reviews[item.name].length
      ).toFixed(1)
    }</span>

    <p>
      ({reviews[item.name].length} Reviews)
    </p>
  </div>
)}
<div className="review-box">

  <h4>Rate This Dessert</h4>

  <div className="stars">
    {[1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        onClick={() => {
          setReviewRatings({
            ...reviewRatings,
            [item.name]: star
          })
        }}
        style={{
          cursor: 'pointer',
          color: star <= (reviewRatings[item.name] || 0)
            ? 'gold'
            : 'gray',
          fontSize: '25px'
        }}
      >
        ★
      </span>
    ))}
  </div>

  <textarea
    placeholder="Write your review..."
    value={reviewTexts[item.name] || ''}
    onChange={(e) => {
      setReviewTexts({
        ...reviewTexts,
        [item.name]: e.target.value
      })
    }}
  />
  <button onClick={() => {
  const rating = reviewRatings[item.name]
  const reviewText = reviewTexts[item.name]?.trim()

  if (!rating) {
    setCartMessage('Please select a star rating!')
    return
  }

  if (!reviewText) {
    setCartMessage('Please write your review!')
    return
  }

  setReviews({
    ...reviews,
    [item.name]: [
      ...(reviews[item.name] || []),
      {
        rating: rating,
        text: reviewText
      }
    ]
  })

  setReviewRatings({
    ...reviewRatings,
    [item.name]: 0
  })

  setReviewTexts({
    ...reviewTexts,
    [item.name]: ''
  })

  setCartMessage('Thank you for your review! ❤️')
}}>
  Submit Review
</button>
{reviews[item.name]?.map((review, index) => (
  <div className="customer-review" key={index}>
    <p style={{ color: 'gold' }}>
      {'★'.repeat(review.rating)}
    </p>

    <p>{review.text}</p>
  </div>
))}
</div>
      <button onClick={() => {
        const existingItem = cart.find(product => product.name === item.name)

        if (existingItem) {
          setCart(cart.map(product =>
            product.name === item.name
              ? { ...product, quantity: product.quantity + 1 }
              : product
          ))
        } else {
          setCart([...cart, {
            name: item.name,
            price: item.price,
            quantity: 1
          }])
        }

        setCartMessage(item.name + ' added to cart!')
        setTimeout(() => setCartMessage(''), 2000)
      }}>
        Add to Cart
      </button>
    </div>
  ))}
        
</div>
      </section>

      <section className="about" id="about">
        <div className="about-text">
          <h2>About Sweet Corner</h2>
          <p>
            At Sweet Corner, we believe every dessert
            tells a beautiful story. We make our sweets
            with fresh ingredients and lots of love.
          </p>
          <button>Learn More</button>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
            alt="Delicious desserts"
          />
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>We would love to hear from you!</p>

        <form onSubmit={(e) => {
          e.preventDefault()
          setMessageSent(true)
        }}>
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>

          {messageSent && (
            <p className="success-message">
              Thank you! Your message has been sent ❤️
            </p>
          )}
        </form>
      </section>
<section className="location" id="location">

  <h2>Visit Our Store</h2>
  <p>We are waiting for you at Sweet Corner ❤️</p>

  <div className="location-container">

    <div className="location-info">

      <h3>Our Address</h3>
      <p>Assiut, Egypt</p>

      <h3>Working Hours</h3>
      <p>Saturday - Thursday: 10 AM - 11 PM</p>
      <p>Friday: 2 PM - 11 PM</p>

      <h3>Contact Us</h3>
      <p>Phone: 01032030237</p>
<a
 href="https://wa.me/201032030237"
  target="_blank"
  rel="noreferrer"
  className="whatsapp-btn"
>
  Chat on WhatsApp
</a>
    </div>

    <div className="location-map">
      <iframe
        src="https://www.google.com/maps?q=Assiut,Egypt&output=embed"
        width="100%"
        height="300"
        style={{ border: 0 }}
        loading="lazy"
        title="Sweet Corner Location"
      ></iframe>
      <a
  href="https://www.google.com/maps/search/?api=1&query=Assiut,Egypt"
  target="_blank"
  rel="noreferrer"
  className="directions-btn"
>
  Get Directions
</a>
    </div>

  </div>

</section>
      <footer className="footer">
        <h2>Sweet Corner</h2>
        <p>Made with love and sweetness ❤️</p>
        <span>© 2026 Sweet Corner. All Rights Reserved.</span>
      </footer>

    </div>
  )
}

export default App
