require('dotenv').config();

const express = require('express');
const path    = require('path');
const mysql   = require('mysql2/promise');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));

const pool = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     Number(process.env.DB_PORT) || 3306,
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME     || 'balikci_rehberi',
});

// Tabloyu oluştur; önceki sürümde soyad kolonu yoksa ekle
(async () => {
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS mesajlar (
        id    INT AUTO_INCREMENT PRIMARY KEY,
        ad    VARCHAR(100) NOT NULL,
        soyad VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        mesaj TEXT         NOT NULL,
        tarih TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await pool.execute(
      "ALTER TABLE mesajlar ADD COLUMN soyad VARCHAR(100) NOT NULL DEFAULT '' AFTER ad"
    ).catch(err => {
      if (err.code !== 'ER_DUP_FIELDNAME') throw err;
    });
  } catch (err) {
    console.error('Veritabanı başlatma hatası:', err.message);
  }
})();

app.post('/api/iletisim', async (req, res) => {
  const { ad, soyad, eposta, mesaj } = req.body;

  if (!ad?.trim() || !soyad?.trim() || !eposta?.trim() || !mesaj?.trim()) {
    return res.status(400).json({ hata: 'Lütfen tüm alanları doldurunuz.' });
  }

  try {
    await pool.execute(
      'INSERT INTO mesajlar (ad, soyad, email, mesaj) VALUES (?, ?, ?, ?)',
      [ad.trim(), soyad.trim(), eposta.trim(), mesaj.trim()]
    );
    res.json({ basarili: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ hata: 'Sunucu hatası.' });
  }
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
