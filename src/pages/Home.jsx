import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const Home = ({ rooms }) => (
  <>
    {/* Hero Section */}
    <header className="hero-section">
      <div className="hero-content">
        <h1>Tìm nơi dừng chân lý tưởng cho chuyến đi của bạn</h1>
        <p>Hơn 5,000+ khách sạn và biệt thự sang trọng đang chờ đón bạn.</p>
        <div className="search-box">
          <div className="search-field">
            <label>Địa điểm</label>
            <input type="text" placeholder="Bạn muốn đi đâu?" />
          </div>
          <div className="search-field border-left">
            <label>Ngày nhận phòng</label>
            <input type="date" />
          </div>
          <div className="search-field border-left">
            <label>Khách hàng</label>
            <input type="text" placeholder="2 người lớn, 1 trẻ em" />
          </div>
          <button className="search-btn">Tìm kiếm</button>
        </div>
      </div>
    </header>

    {/* Featured Rooms Section */}
    <section className="featured-rooms">
      <h2 className="section-title">Phòng nổi bật được yêu thích</h2>
      <div className="room-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <div className="room-badge">{room.tag}</div>
            <img src={room.image} alt={room.name} />
            <div className="room-info">
              <h3>{room.name}</h3>
              <p className="price">
                {room.price}
                <span>/đêm</span>
              </p>
              <button className="book-now-btn">Đặt ngay</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);

// --- TRANG GIỚI THIỆU (ABOUT PAGE) ---
const About = () => (
  <div
    style={{
      padding: "120px 20px",
      textAlign: "center",
      color: "white",
      minHeight: "60vh",
    }}
  >
    <h1 style={{ color: "#00aaff", fontSize: "3rem" }}>Về Chúng Tôi</h1>
    <p
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        lineHeight: "1.6",
        fontSize: "1.2rem",
      }}
    >
      Phương Nam Resorts không chỉ là nơi lưu trú, mà là nơi bạn tìm thấy sự
      bình yên và sang trọng bậc nhất. Với hệ thống hơn 5,000 biệt thự toàn cầu,
      chúng tôi tự hào mang đến trải nghiệm nghỉ dưỡng Dark Mode độc bản cho mọi
      khách hàng.
    </p>
    <div
      style={{
        marginTop: "40px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <div
        style={{
          background: "#1a1a1a",
          padding: "20px",
          borderRadius: "10px",
          width: "200px",
        }}
      >
        <h2>10+</h2>
        <p>Năm kinh nghiệm</p>
      </div>
      <div
        style={{
          background: "#1a1a1a",
          padding: "20px",
          borderRadius: "10px",
          width: "200px",
        }}
      >
        <h2>500k+</h2>
        <p>Khách hàng hài lòng</p>
      </div>
    </div>
  </div>
);

// --- COMPONENT TỔNG (APP) ---
function App() {
  const [search, setSearch] = useState("");

  const rooms = [
    {
      id: 1,
      name: "Phòng Suite Hướng Biển",
      price: "2.500.000đ",
      image: "/room1.jpeg",
      tag: "Luxury",
    },
    {
      id: 2,
      name: "Phòng Deluxe Đôi",
      price: "1.800.000đ",
      image: "/room22.jpg",
      tag: "Popular",
    },
    {
      id: 3,
      name: "Phòng Penthouse Cao Cấp",
      price: "5.000.000đ",
      image: "/room3.jpg",
      tag: "VIP",
    },
  ];

  return (
    <Router>
      <div className="app-container">
        {/* Navbar - Giữ cố định ở mọi trang */}
        <nav className="navbar">
          <div className="logo">
            PHƯƠNG NAM <span>Resorts</span>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                Trang chủ
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Giới thiệu
              </Link>
            </li>
            <li>Ưu đãi</li>
            <li className="btn-login">Đăng nhập</li>
          </ul>
        </nav>

        {/* Cấu hình chuyển trang */}
        <Routes>
          <Route path="/" element={<Home rooms={rooms} />} />
          <Route path="/about-us" element={<About />} />
        </Routes>

        {/* Footer - Giữ cố định ở mọi trang */}
        <footer className="footer">
          <p>
            © 2026 PHƯƠNG NAM Resorts - Mang đến trải nghiệm nghỉ dưỡng đích
            thực.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
