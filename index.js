const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

/**
 * Harem Altın'ın verileri çektiği endpoint'leri dener.
 */
async function getPrices() {
    // Bu endpoint Harem Altın'ın mobil ve web uygulamalarında kullandığı ana veri kaynağıdır.
    const url = "https://canlipiyasalar.haremaltin.com/api/all_prices";
    
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
                'Accept': 'application/json, text/plain, */*',
                'Referer': 'https://canlipiyasalar.haremaltin.com/',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });

        if (response.data && response.data.data) {
            return response.data.data;
        }
        return response.data;
    } catch (error) {
        // Yerel test ortamında Cloudflare engeli olabilir, ancak Render gibi cloud sunucularda 
        // farklı IP blokları kullanıldığı için genellikle sorunsuz çalışır.
        console.error("Hata:", error.message);
        throw error;
    }
}

app.get('/api/prices', async (req, res) => {
    try {
        const data = await getPrices();
        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Veriler şu an alınamıyor.",
            error: error.message
        });
    }
});

app.get('/', (req, res) => {
    res.send("Harem Altın API Aktif. /api/prices adresini kullanın.");
});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});
