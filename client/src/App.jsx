import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
  const ac = new AbortController();
  (async () => {
    try {
      const res = await fetch('/api/hello', { signal: ac.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();   
      console.log('JSON:', data);
      setData(data);

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text.slice(0,200)}…`);
      }

      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const json = await res.json();
        setData(json);
        
      } else {
        const text = await res.text();
        throw new Error(`Expected JSON but got ${ct}. First bytes:\n${text.slice(0,200)}…`);
      }
    } catch (e) {
      if (e.name !== 'AbortError') setError(String(e));
    }
  })();
  return () => ac.abort();
}, []);


  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>React + Spring Boot</h1>
      <p>This is the React app.</p>

      {error && (
        <pre style={{ background: '#000000ff', padding: 12, borderRadius: 8, whiteSpace: 'pre-wrap' }}>
          Error: {error}
        </pre>
      )}

      <pre style={{ background: '##000000ff', padding: 12, borderRadius: 8 }}>
        {data ? JSON.stringify(data, null, 2) : 'Loading...'}
      </pre>
    </div>
  )
}

export default App
