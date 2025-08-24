import React, { useState } from 'react';
import axios from 'axios';

function AiSearchBox() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult('');
        try {
            const res = await axios.post('/api/ai-search', { query });
            setResult(res.data.result);
        } catch {
            setResult('Error performing AI search.');
        }
        setLoading(false);
    };

    return (
        <div>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Ask AI to search..."
                />
                <button type="submit" disabled={loading}>AI Search</button>
            </form>
            {loading && <div>Searching...</div>}
            {result && <div><strong>Result:</strong> {result}</div>}
        </div>
    );
}

export default AiSearchBox;
