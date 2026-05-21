import "./StockSwitcher.css";

export default function StockSwitcher({ onSelectSymbol, currentSymbol }) {
    const handleSelectChange = (e) => {
        onSelectSymbol(e.target.value);
    };

    return (
        <div className="switcher-container">
            <label htmlFor="stock-select">Pilih Saham: </label>
            <select
                id="stock-select"
                value={currentSymbol}
                onChange={handleSelectChange}
                className="stock-select"
            >
                <option value="BBCA">BBCA (JPMorgan BetaBuilders Canada ETF)</option>
                <option value="TLK">TLK (Telkom Indonesia)</option>
                <option value="EIDO">EIDO (iShares MSCI Indonesia ETF)</option>
                <option value="IDX">IDX (VanEck Indonesia Index ETF)</option>
            </select>
        </div>
    );
}
