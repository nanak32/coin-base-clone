// Coin metadata with Binance symbols and supply data
export const COIN_META = [
	{ binance: 'BTCUSDT', name: 'Bitcoin', symbol: 'BTC', supply: 19700000 },
	{ binance: 'ETHUSDT', name: 'Ethereum', symbol: 'ETH', supply: 120200000 },
	{ binance: 'BNBUSDT', name: 'BNB', symbol: 'BNB', supply: 145900000 },
	{ binance: 'SOLUSDT', name: 'Solana', symbol: 'SOL', supply: 441000000 },
	{ binance: 'XRPUSDT', name: 'XRP', symbol: 'XRP', supply: 56600000000 },
	{ binance: 'ADAUSDT', name: 'Cardano', symbol: 'ADA', supply: 37100000000 },
	{ binance: 'DOGEUSDT', name: 'Dogecoin', symbol: 'DOGE', supply: 143600000000 },
	{ binance: 'DOTUSDT', name: 'Polkadot', symbol: 'DOT', supply: 1400000000 },
	{ binance: 'LTCUSDT', name: 'Litecoin', symbol: 'LTC', supply: 73800000 },
	{ binance: 'AVAXUSDT', name: 'Avalanche', symbol: 'AVAX', supply: 403000000 },
	{ binance: 'LINKUSDT', name: 'Chainlink', symbol: 'LINK', supply: 608000000 },
	{ binance: 'UNIUSDT', name: 'Uniswap', symbol: 'UNI', supply: 600000000 },
	{ binance: 'ATOMUSDT', name: 'Cosmos', symbol: 'ATOM', supply: 292000000 },
	{ binance: 'XLMUSDT', name: 'Stellar', symbol: 'XLM', supply: 29600000000 },
	{ binance: 'ETCUSDT', name: 'Ethereum Classic', symbol: 'ETC', supply: 147000000 },
	{ binance: 'AAVEUSDT', name: 'Aave', symbol: 'AAVE', supply: 15100000 },
	{ binance: 'ALGOUSDT', name: 'Algorand', symbol: 'ALGO', supply: 8100000000 },
	{ binance: 'FILUSDT', name: 'Filecoin', symbol: 'FIL', supply: 530000000 },
	{ binance: 'TRXUSDT', name: 'TRON', symbol: 'TRX', supply: 86200000000 },
	{ binance: 'XTZUSDT', name: 'Tezos', symbol: 'XTZ', supply: 983000000 },
	{ binance: 'MKRUSDT', name: 'Maker', symbol: 'MKR', supply: 900000 },
	{ binance: 'COMPUSDT', name: 'Compound', symbol: 'COMP', supply: 8300000 },
	{ binance: 'DASHUSDT', name: 'Dash', symbol: 'DASH', supply: 11500000 },
	{ binance: 'EOSUSDT', name: 'EOS', symbol: 'EOS', supply: 1100000000 },
	{ binance: 'BATUSDT', name: 'Basic Attention', symbol: 'BAT', supply: 1500000000 },
	{ binance: 'VETUSDT', name: 'VeChain', symbol: 'VET', supply: 72700000000 },
	{ binance: 'NEOUSDT', name: 'NEO', symbol: 'NEO', supply: 70500000 },
	{ binance: 'WAVESUSDT', name: 'Waves', symbol: 'WAVES', supply: 100000000 },
	{ binance: 'SHIBUSDT', name: 'Shiba Inu', symbol: 'SHIB', supply: 589000000000000 },
	{ binance: 'MATICUSDT', name: 'Polygon', symbol: 'MATIC', supply: 9900000000 },
];

export const COIN_META_MAP = Object.fromEntries(COIN_META.map((c) => [c.binance, c]));
export const BINANCE_SYMBOLS = encodeURIComponent(JSON.stringify(COIN_META.map((c) => c.binance)));

export const getCoinIcon = (symbol) =>
	`https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/32/color/${symbol.toLowerCase()}.png`;
