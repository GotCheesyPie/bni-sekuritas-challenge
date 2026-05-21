const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY;
const BASE_URL = "https://www.alphavantage.co/query";

// Data dummy dari API asli, digunakan saat rate limit tercapai
const DUMMY_DATA = {
    "Meta Data": {
        "1. Information": "Daily Prices (open, high, low, close) and Volumes",
        "2. Symbol": "BBCA",
        "3. Last Refreshed": "2026-05-19",
        "4. Output Size": "Compact",
        "5. Time Zone": "US/Eastern"
    },
    "Time Series (Daily)": {
        "2026-05-19": { "1. open": "98.6700", "2. high": "99.5500", "3. low": "98.4800", "4. close": "98.7800", "5. volume": "708925" },
        "2026-05-18": { "1. open": "98.7800", "2. high": "99.2600", "3. low": "98.4800", "4. close": "98.9600", "5. volume": "575463" },
        "2026-05-15": { "1. open": "98.6200", "2. high": "98.7300", "3. low": "98.0000", "4. close": "98.5300", "5. volume": "482013" },
        "2026-05-14": { "1. open": "99.2400", "2. high": "99.9200", "3. low": "98.9350", "4. close": "99.8250", "5. volume": "312826" },
        "2026-05-13": { "1. open": "99.7100", "2. high": "99.8700", "3. low": "98.7762", "4. close": "99.0600", "5. volume": "1039999" }
    }
};

// Simpan data API terbaru ke localStorage
function cacheData(symbol, data) {
    try {
        localStorage.setItem(`stock_cache_${symbol}`, JSON.stringify(data));
        console.log("[DEBUG] Data cached with key:", `stock_cache_${symbol}`);
    } catch (e) {
        console.warn("[DEBUG] Cache write failed:", e.message);
    }
}

// Ambil data dari cache
function getCachedData(symbol) {
    try {
        // Log semua key localStorage yang ada
        const allKeys = Object.keys(localStorage).filter(k => k.startsWith("stock_cache_"));
        console.log("[DEBUG] All cache keys in localStorage:", allKeys);

        // Coba key exact match dulu
        let cached = localStorage.getItem(`stock_cache_${symbol}`);
        if (cached) {
            console.log("[DEBUG] Cache HIT for key:", `stock_cache_${symbol}`);
            return JSON.parse(cached);
        }

        // Coba variasi key (dengan/tanpa .JK suffix)
        const altKey = symbol.includes(".") ? `stock_cache_${symbol.replace(".JK", "")}` : `stock_cache_${symbol}.JK`;
        cached = localStorage.getItem(altKey);
        if (cached) {
            console.log("[DEBUG] Cache HIT for alt key:", altKey);
            return JSON.parse(cached);
        }

        console.log("[DEBUG] Cache MISS for symbol:", symbol);
    } catch (e) {
        console.warn("[DEBUG] Cache read failed:", e.message);
    }
    return null;
}

export async function fetchDailyTimeSeries(symbol = "BBCA") {
    try {
        const querySymbol = symbol;
        const url = `${BASE_URL}?function=TIME_SERIES_DAILY&symbol=${querySymbol}&apikey=${API_KEY}`;
        console.log("[DEBUG] Request URL:", url);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("[DEBUG] API Response:", JSON.stringify(data, null, 2));

        // Rate limit / error → pakai cache atau dummy
        if (data["Error Message"] || data["Note"] || data["Information"] || data["error"]) {
            const cached = getCachedData(symbol);
            if (cached) {
                return { data: cached, isDummy: true, rawResponse: data };
            }
            const customDummy = {
                ...DUMMY_DATA,
                "Meta Data": {
                    ...DUMMY_DATA["Meta Data"]
                }
            };
            return { data: customDummy, isDummy: true, rawResponse: data };
        }

        // Berhasil → simpan ke cache untuk nanti
        cacheData(symbol, data);
        return { data: data, isDummy: false, rawResponse: data };
    } catch (error) {
        console.warn(`Gagal memuat API real untuk ${symbol}:`, error.message);
        const cached = getCachedData(symbol);
        if (cached) {
            return { data: cached, isDummy: true, rawResponse: { error: error.message, note: "Fallback to cache" } };
        }
        const customDummy = {
            ...DUMMY_DATA,
            "Meta Data": {
                ...DUMMY_DATA["Meta Data"]
            }
        };
        return { data: customDummy, isDummy: true, rawResponse: { error: error.message, note: "Fallback to dummy data due to API error" } };
    }
}

export function transformStockData(rawData) {
    const timeSeries = rawData["Time Series (Daily)"];

    if (!timeSeries) {
        throw new Error("Data time series tidak ditemukan");
    }

    const symbol = rawData["Meta Data"]?.["2. Symbol"] || "";
    const lastRefreshed = rawData["Meta Data"]?.["3. Last Refreshed"] || "";

    const dates = Object.keys(timeSeries);
    const todayKey = dates[0];
    const yesterdayKey = dates[1];

    const today = timeSeries[todayKey];
    const yesterday = timeSeries[yesterdayKey];

    const todayClose = parseFloat(today["4. close"]);
    const yesterdayClose = parseFloat(yesterday["4. close"]);
    const change = todayClose - yesterdayClose;
    const changePercent = (change / yesterdayClose) * 100;

    return {
        symbol: symbol,
        date: todayKey,
        lastRefreshed: lastRefreshed,
        open: parseFloat(today["1. open"]),
        high: parseFloat(today["2. high"]),
        low: parseFloat(today["3. low"]),
        close: todayClose,
        volume: parseInt(today["5. volume"]),
        prev: yesterdayClose,
        change: change,
        changePercent: changePercent,
    };
}
