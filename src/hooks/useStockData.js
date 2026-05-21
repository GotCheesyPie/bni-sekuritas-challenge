import { useState, useEffect } from "react";
import { fetchDailyTimeSeries, transformStockData } from "../services/alphaVantage";

export function useStockData(symbol) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDummy, setIsDummy] = useState(false);
    const [rawResponse, setRawResponse] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            setLoading(true);
            setError(null);
            setRawResponse(null);

            try {
                const result = await fetchDailyTimeSeries(symbol);
                if (cancelled) return;

                setRawResponse(result.rawResponse);
                const transformed = transformStockData(result.data);
                setData(transformed);
                setIsDummy(result.isDummy);
            } catch (err) {
                if (cancelled) return;
                setError(err.message);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };
    }, [symbol]);

    return { data, loading, error, isDummy, rawResponse };
}
