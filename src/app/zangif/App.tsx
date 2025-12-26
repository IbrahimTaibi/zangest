import './App.css'
import logo from './assets/logo.png'
import heroBg from './assets/herobg.jpg'
import leona from './assets/leona.png'
import disney from './assets/disney.png'
import flipkart from './assets/flipkart.png'
import hyper from './assets/hyper.png'
import loco from './assets/loco.png'
import tynass from './assets/tynass.png'

function App() {
  return (
    <div className="app">
      <div className="hero-container">
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <img src={leona} alt="Leona" className="hero-character" />
          <header className="header">
          <div className="navbar-wrapper">
            <nav className="navbar">
              <div className="nav-logo">
                <img src={logo} alt="Logo" className="logo-img" />
              </div>
              <ul className="nav-links">
                <li><a href="#" className="active">HOME</a></li>
                <li><a href="#">TOURNAMENTS</a></li>
                <li><a href="#">TEAM LIST</a></li>
                <li><a href="#">ABOUT US</a></li>
                <li><a href="#">CONTACT US</a></li>
              </ul>
              <button className="nav-signin">Sign In</button>
            </nav>
          </div>
          </header>
          <div className="hero-content-wrapper">
            <div className="container">
              <div className="hero-content">
                <h1 className="hero-title">
                  FROM <span className="highlight">PLAYER</span> TO
                  <br />
                  <span className="highlight">CHAMPION</span>, THIS IS
                  <br />
                  YOUR <span className="highlight">MOMENT</span>.
                </h1>
                <p className="hero-subtitle">
                  Gather your squad, join epic tournaments, and prove your dominance in the ultimate esports battleground
                </p>
                <div className="hero-buttons">
                  <button className="btn-primary">Join our tournaments</button>
                  <button className="btn-outline">Create your team</button>
                </div>
              </div>
            </div>
          </div>
          </section>
        <div className="hero-pagination">
          <button className="pagination-arrow">
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
              <path d="M8 2L2 8L8 14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="pagination-dot active"></span>
          <span className="pagination-dot"></span>
          <span className="pagination-dot"></span>
          <button className="pagination-arrow">
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
              <path d="M2 2L8 8L2 14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      <section className="sponsors">
        <div className="container">
          <div className="sponsors-row">
            <img src={disney} alt="Disney" />
            <img src={flipkart} alt="Flipkart" />
            <img src={hyper} alt="Hyper" className="sponsor-hyper" />
            <img src={loco} alt="Loco" />
            <img src={tynass} alt="Tynass" className="sponsor-tynass" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
