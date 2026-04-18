import React from 'react';
import soundManager from './SoundManager';

const RangkumanScreen = ({ onBack }) => {
  return (
    <div className="rangkuman-screen">
      <img src="/assets/images/bg/bggame.png" alt="Background" className="game-bg" />
      
      <div className="screen-header">
        <button className="btn-home" onClick={onBack}>
          <img src="/assets/images/buttons/btn-home.png" alt="Home" />
        </button>
        <h2 className="screen-title">📝 Rangkuman</h2>
        <div className="placeholder"></div>
      </div>

      <div className="rangkuman-content">
        <div className="rangkuman-card">
          <div className="rangkuman-header">
            <div className="rangkuman-icon">🎉</div>
            <h3>Selamat! Kamu Hebat!</h3>
          </div>
          <div className="rangkuman-body">
            <div className="rangkuman-text">
              <p>
                Nah, bagaimana teman- teman setelah belajar menulis kaimat sederhana? Seru kan menyelesaikan misi nya? Kita jadi tahu  kalau menulis kalimat sederhana dapat bermanfaat dalam kehidupan sehari-hari, seperti menulis jadwal belajar, lebih mudah memahami pelajaran, serta bisa menulis cerita dengan susunan yang benar.
              </p>
              <p>
                Dalam berkomunikasi juga akan lebih mudah di pahami karena  tersusun dengan urutan subjek-predikat-objek-keterangan yang diawali dengan huruf kapital dan diakhiri dengan tanda titik <strong>(.)</strong>
              </p>
              <p className="closing-message">
                Sampai jumpa di petualangan belajar selanjutnya! <br />
                <strong>Tetap semangat dan terus belajar!</strong>
              </p>
            </div>
            
            <div className="rangkuman-emoji">
              <span>🚀</span>
              <span>📚</span>
              <span>⭐</span>
              <span>🎯</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RangkumanScreen;