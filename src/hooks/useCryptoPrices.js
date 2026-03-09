import { useState, useEffect, useCallback } from 'react';
import { BINANCE_SYMBOLS } from '../data/coins';
import { FALLBACK_GHS, POLL_MS } from '../data/constants';

export function useCryptoPrices() {
	const [prices, setPrices] = useState({});
	const [loading, setLoading] = useState(true);

	const fetchPrices = useCallback(async () => {
		try {
			const res = await fetch(
				`https://api.binance.com/api/v3/ticker/24hr?symbols=${BINANCE_SYMBOLS}`
			);
			if (!res.ok) return;
			const data = await res.json();
			const map = {};
			for (const t of data) {
				map[t.symbol] = {
					price: parseFloat(t.lastPrice),
					change: parseFloat(t.priceChangePercent),
				};
			}
			setPrices(map);
			setLoading(false);
		} catch {
			// Silently fail on network errors
		}
	}, []);

	useEffect(() => {
		fetchPrices();
		const id = setInterval(fetchPrices, POLL_MS);
		return () => clearInterval(id);
	}, [fetchPrices]);

	return { prices, loading };
}
