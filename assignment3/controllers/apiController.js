const pkg = require('../package.json');

exports.getInfo = (req, res) => {
    res.status(200).json({
        name: 'SplitBill',
        description: 'Shared expense tracker for friend groups, trips, and roommates',
        group: 'IT-2511',
        team: ['Mukhametzhanov Batyrkhan', 'Mikhayevich Artur'],
        version: pkg.version,
    });
};

exports.getExternal = async (req, res) => {
    const apiUrl = process.env.EXTERNAL_API_URL || 'https://open.er-api.com/v6/latest/USD';

    try {
        const response = await fetch(apiUrl, { signal: AbortSignal.timeout(5000) });
        if (!response.ok) {
            return res.status(502).json({ error: 'External API returned an error' });
        }

        const data = await response.json();
        if (!data || !data.rates) {
            return res.status(502).json({ error: 'Unexpected external API response' });
        }

        res.status(200).json({
            base: data.base_code || 'USD',
            updatedAt: data.time_last_update_utc || null,
            rates: {
                KZT: data.rates.KZT,
                EUR: data.rates.EUR,
                GBP: data.rates.GBP,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(502).json({ error: 'External API is unavailable' });
    }
};