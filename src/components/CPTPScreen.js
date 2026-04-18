import React from 'react';
import soundManager from './SoundManager';

const CPTPScreen = ({ onBack }) => {
  return (
    <div className="cptp-screen">
      <img src="/assets/images/bg/bggame.png" alt="Background" className="game-bg" />
      
      <div className="screen-header">
        <button className="btn-home" onClick={onBack}>
          <img src="/assets/images/buttons/btn-home.png" alt="Home" />
        </button>
        <h2 className="screen-title">📖 Capaian & Tujuan</h2>
        <div className="placeholder"></div>
      </div>

      <div className="cptp-content">
        <div className="cptp-card">
          <div className="cptp-icon">🎯</div>
          <h3>Capaian Pembelajaran</h3>
          <div className="cptp-text">
             <p>
              Peserta didik mengembangkan tulisan tangan yang semakin baik. 
            </p>
            <p>
              Peserta didik mampu menulis teks deskripsi dengan beberapa kalimat sederhana, menulis teks rekon tentang pengalaman diri, menulis kembali narasi berdasarkan teks fiksi yang dibaca atau didengar, menulis teks prosedur tentang kehidupan sehari-hari, dan menulis teks eksposisi tentang kehidupan sehari- hari.
            </p>
           
          </div>
        </div>

        <div className="cptp-card">
          <div className="cptp-icon">✨</div>
          <h3>Tujuan Pembelajaran</h3>
          <div className="cptp-list">
            <ul>
              <li>
                <span className="check">✓</span>
                Peserta didik mampu menuliskan kalimat sederhana tentang diri dengan benar
              </li>
              <li>
                <span className="check">✓</span>
                Peserta didik mampu menunjukkan susunan kalimat dengan tepat
              </li>
              <li>
                <span className="check">✓</span>
                Peserta didik mampu membuat kalimat sederhana berdasarkan gambar atau situasi dengan benar
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CPTPScreen;