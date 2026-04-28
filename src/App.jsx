import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const Home = ({ rooms }) => {
  return (
    <>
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
};

const About = () => {
  return (
    <div
      className="about-page"
      style={{
        padding: "120px 20px",
        color: "white",
        textAlign: "center",
        minHeight: "70vh",
      }}
    >
      <h1
        style={{ color: "#00aaff", fontSize: "2.5rem", marginBottom: "20px" }}
      >
        Về Phương Nam Resorts
      </h1>
      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          lineHeight: "1.8",
          fontSize: "1.1rem",
          color: "#00aaff",
        }}
      >
        Phương Nam Resorts tự hào là đơn vị tiên phong mang lại không gian nghỉ
        dưỡng đẳng cấp. Hệ thống của chúng tôi cam kết mang lại sự thoải mái, an
        toàn và sang trọng bậc nhất cho kỳ nghỉ của bạn.
      </p>
      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "15px",
            border: "1px solid #333",
            width: "250px",
          }}
        >
          <h2 style={{ color: "#00aaff" }}>5,000+</h2>
          <p>Điểm đến toàn cầu</p>
        </div>
        <div
          style={{
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "15px",
            border: "1px solid #333",
            width: "250px",
          }}
        >
          <h2 style={{ color: "#00aaff" }}>100%</h2>
          <p>Khách hàng hài lòng</p>
        </div>
      </div>
    </div>
  );
};

// --- 3. BỘ KHUNG CHÍNH (App Component) ---
function App() {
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
        {/* Navbar dùng chung */}
        <nav className="navbar">
          <div className="logo">
            PHƯƠNG NAM <span>Resorts</span>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
                Trang chủ
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Giới thiệu
              </Link>
            </li>
            <li>Chỗ ở</li>
            <li>Ưu đãi</li>
            <li className="btn-login">Đăng nhập</li>
          </ul>
        </nav>

        {/* Chuyển nội dung ở đây */}
        <Routes>
          <Route path="/" element={<Home rooms={rooms} />} />
          <Route path="/about-us" element={<About />} />
        </Routes>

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
