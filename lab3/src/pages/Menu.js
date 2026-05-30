function Menu() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Our Menu</h1>
          <p>Affordable drinks and snacks for students</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card">
              <h2 className="small-title">Hot Drinks</h2>
              <div className="menu-item"><span>Espresso</span><span>$2.00</span></div>
              <div className="menu-item"><span>Americano</span><span>$2.50</span></div>
              <div className="menu-item"><span>Cappuccino</span><span>$3.00</span></div>
              <div className="menu-item"><span>Latte</span><span>$3.50</span></div>
              <div className="menu-item"><span>Hot Chocolate</span><span>$3.00</span></div>
            </div>

            <div className="card">
              <h2 className="small-title">Cold Drinks</h2>
              <div className="menu-item"><span>Iced Coffee</span><span>$3.00</span></div>
              <div className="menu-item"><span>Iced Mocha</span><span>$3.50</span></div>
              <div className="menu-item"><span>Caramel Frappe</span><span>$4.00</span></div>
              <div className="menu-item"><span>Lemon Mint</span><span>$2.50</span></div>
              <div className="menu-item"><span>Fresh Orange Juice</span><span>$3.00</span></div>
            </div>

            <div className="card">
              <h2 className="small-title">Snacks</h2>
              <div className="menu-item"><span>Croissant</span><span>$2.00</span></div>
              <div className="menu-item"><span>Chocolate Cookie</span><span>$1.50</span></div>
              <div className="menu-item"><span>Brownie</span><span>$2.50</span></div>
              <div className="menu-item"><span>Cheese Sandwich</span><span>$3.50</span></div>
              <div className="menu-item"><span>Mini Pizza</span><span>$4.00</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">Student Offers</h2>

          <div className="grid-2">
            <div className="card">
              <h3>Morning Combo</h3>
              <p>Latte + Croissant = <strong>$4.50</strong></p>
            </div>

            <div className="card">
              <h3>Study Break Combo</h3>
              <p>Iced Coffee + Cookie = <strong>$4.00</strong></p>
            </div>

            <div className="card">
              <h3>Group Offer</h3>
              <p>Buy 3 drinks and get 1 free for group study sessions.</p>
            </div>

            <div className="card">
              <h3>Exam Week Discount</h3>
              <p>10% off selected drinks during exam periods.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Menu;