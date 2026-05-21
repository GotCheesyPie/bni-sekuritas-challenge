import "./PriceSummaryCard.css";

export default function PriceSummaryCard({ symbol, data, loading, error, isDummy }) {
    if (loading) {
        return <div className="card"><p>Loading...</p></div>;
    }

    if (error) {
        return <div className="card"><p style={{ color: "red" }}>Error: {error}</p></div>;
    }

    const isPositive = data.change > 0;
    const isNegative = data.change < 0;
    const changeColor = isPositive ? "green" : isNegative ? "red" : "black";
    const arrow = isPositive ? "▲" : isNegative ? "▼" : "";

    return (
        <div className="card">
            <div className="card-header">
                <img
                    src={`/${symbol}.svg`}
                    alt={`${symbol} logo`}
                    className="stock-logo"
                    onError={(e) => {
                        e.target.style.display = "none";
                    }}
                />
                <span className="symbol">{symbol}</span>
                <span className="price">{data.close.toLocaleString("id-ID")}</span>
                <span style={{ color: changeColor }}>
                    {arrow} {Math.abs(data.change).toLocaleString("id-ID", { minimumFractionDigits: 2 })} ({Math.abs(data.changePercent).toFixed(2)}%)
                </span>
            </div>

            <table>
                <tbody>
                    <tr>
                        <td className="label">Open</td>
                        <td>{data.open.toLocaleString("id-ID")}</td>
                        <td className="label">Prev</td>
                        <td>{data.prev.toLocaleString("id-ID")}</td>
                    </tr>
                    <tr>
                        <td className="label">High</td>
                        <td style={{ color: "green" }}>{data.high.toLocaleString("id-ID")}</td>
                        <td className="label">Low</td>
                        <td style={{ color: "red" }}>{data.low.toLocaleString("id-ID")}</td>
                    </tr>
                    <tr>
                        <td className="label">Volume</td>
                        <td>{data.volume.toLocaleString("id-ID")}</td>
                        <td className="label">Change</td>
                        <td style={{ color: changeColor }}>
                            {isPositive ? "+" : ""}{data.change.toLocaleString("id-ID", { minimumFractionDigits: 2 })}
                        </td>
                    </tr>
                </tbody>
            </table>

            <p className="date">Last updated: {data.date}</p>

            {isDummy && (
                <p className="dummy-notice">
                    ⚠️ Data ini bukan dari API Alpha Vantage langsung (rate limit tercapai). Menampilkan data tiruan (dummy) yang disalin dari saham {data.symbol} pada tanggal {data.lastRefreshed || data.date}.
                </p>
            )}
        </div>
    );
}
