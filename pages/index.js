import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Home() {
  const shop = {
    name: "Sreeragam Electronics",
    phone: "9846508300",
    location: "Edavannappara, Kerala",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m2!1m3!1d3912.724590632514!2d75.9866!3d11.2345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDE0JzA0LjIiTiA3NcKwNTknMTEuOCJF!5e0!3m2!1sen!2sin!4v1711467000000!5m2!1sen!2sin"
  };

  return (
    <div className="main-container">
      <style>{`
        :root {
          --sky-blue: #0ea5e9;
          --glass: rgba(255, 255, 255, 0.4);
          --border: rgba(255, 255, 255, 0.6);
        }

        body { margin: 0; padding: 0; overflow-x: hidden; }

        .main-container {
          min-height: 100vh;
          font-family: 'Inter', -apple-system, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f0f9ff;
          position: relative;
          padding: 20px;
        }

        /* Animated Liquid Blobs in Background */
        .blob {
          position: absolute;
          width: 500px;
          height: 500px;
          background: linear-gradient(135deg, #bae6fd 0%, #0ea5e9 100%);
          filter: blur(80px);
          border-radius: 50%;
          z-index: 0;
          animation: move 20s infinite alternate;
        }
        .blob-2 {
          background: #7dd3fc;
          width: 400px;
          height: 400px;
          right: -100px;
          top: -100px;
          animation-delay: -5s;
        }

        @keyframes move {
          from { transform: translate(-10%, -10%) rotate(0deg); }
          to { transform: translate(20%, 20%) rotate(360deg); }
        }

        /* The Liquid Glass Card */
        .glass-card {
          position: relative;
          z-index: 10;
          background: var(--glass);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid var(--border);
          border-radius: 40px;
          width: 100%;
          max-width: 450px;
          padding: 40px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .shop-name {
          font-size: 2.2rem;
          font-weight: 900;
          color: #0c4a6e;
          margin: 0;
          letter-spacing: -1.5px;
        }

        .tagline {
          color: #0ea5e9;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 2px;
          margin-bottom: 30px;
          display: block;
        }

        /* Action Buttons */
        .btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 20px;
          border-radius: 22px;
          font-weight: 800;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          margin-bottom: 15px;
          font-size: 1.1rem;
        }

        .btn-whatsapp {
          background: #25D366;
          color: white;
          box-shadow: 0 10px 20px -5px rgba(37, 211, 102, 0.4);
        }

        .btn-call {
          background: white;
          color: #0ea5e9;
          border: 1px solid var(--border);
        }

        .btn:hover {
          transform: translateY(-5px) scale(1.02);
          filter: brightness(1.05);
        }

        /* Map & Info Styling */
        .map-box {
          border-radius: 24px;
          overflow: hidden;
          border: 2px solid var(--border);
          margin-top: 30px;
          height: 200px;
          background: rgba(255,255,255,0.2);
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 12px;
          text-align: left;
          margin-top: 20px;
          color: #334155;
          font-size: 0.95rem;
        }

        .icon-circle {
          background: white;
          padding: 8px;
          border-radius: 12px;
          display: flex;
          color: #0ea5e9;
        }
      `}</style>

      {/* Animated Background Blobs */}
      <div className="blob" />
      <div className="blob blob-2" />

      {/* Main Glass Card */}
      <div className="glass-card">
        <span className="tagline">Official Partner</span>
        <h1 className="shop-name">{shop.name}</h1>
        <p style={{ color: '#64748b', marginBottom: '40px' }}>Quality Electronics & Repairs</p>

        {/* Buttons */}
        <a href={`https://wa.me/91${shop.phone}`} className="btn btn-whatsapp">
          <MessageCircle size={24} /> WhatsApp Us
        </a>
        <a href={`tel:${shop.phone}`} className="btn btn-call">
          <Phone size={24} /> Direct Call
        </a>

        {/* Information Grid */}
        <div style={{ marginTop: '30px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
          <div className="info-row">
            <div className="icon-circle"><MapPin size={18} /></div>
            <span>{shop.location}</span>
          </div>
          <div className="info-row">
            <div className="icon-circle"><Clock size={18} /></div>
            <span>Open Today: 9 AM - 8:30 PM</span>
          </div>
        </div>

        {/* Google Map */}
        <div className="map-box">
          <iframe 
            src={shop.mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>

        <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '30px' }}>
          © 2026 Sreeragam Electronics Edavannappara
        </p>
      </div>
    </div>
  );
}