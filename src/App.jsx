import { useState } from "react";
import PriceSummaryCard from "./components/PriceSummaryCard";
import StockSwitcher from "./components/StockSwitcher";
import { useStockData } from "./hooks/useStockData";

function App() {
    const [symbol, setSymbol] = useState("BBCA");
    const { data, loading, error, isDummy, rawResponse } = useStockData(symbol);

    return (
        <div>
            <h2>Price Summary</h2>
            <StockSwitcher onSelectSymbol={setSymbol} currentSymbol={symbol} />
            <PriceSummaryCard
                symbol={symbol}
                data={data}
                loading={loading}
                error={error}
                isDummy={isDummy}
            />

            {/* Debug Response API */}
            {rawResponse && (
                <div style={{ marginTop: "20px", borderTop: "1px solid #ddd", paddingTop: "15px" }}>
                    <h4 style={{ margin: "0 0 8px 0", fontSize: "13px", color: "#555" }}>
                        Debug API Response JSON ({rawResponse["Meta Data"]?.["2. Symbol"] || "Limit/Error"}):
                    </h4>
                    <pre style={{
                        background: "#fdfdfd",
                        border: "1px solid #eee",
                        padding: "10px",
                        borderRadius: "4px",
                        fontSize: "11px",
                        maxHeight: "200px",
                        overflowY: "auto",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-all",
                        fontFamily: "Courier, monospace",
                        color: "#333",
                        margin: 0
                    }}>
                        {JSON.stringify(rawResponse, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
}

export default App;
