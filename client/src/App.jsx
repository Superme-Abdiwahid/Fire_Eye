// import { useEffect, useMemo, useRef, useState } from 'react';
// import CircularProgress from '@mui/material/CircularProgress';
// import Box from '@mui/material/Box';

// export default function App() {
//   const [data, setData] = useState(null);
//   const [toast, setToast] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const hideTimer = useRef(null);

//   const displayError = (err) => {
//     console.error(err);
//     const message = typeof err === 'string' ? err : err?.message || String(err);
//     setToast({ type: 'danger', message });
//     setError(message);
//     if (hideTimer.current) clearTimeout(hideTimer.current);
//     hideTimer.current = setTimeout(() => setToast(null), 4000);
//   };

fgrwjfhrewhgfrwhegfh
//   const displayInfo = (message) => {
//     setToast({ type: 'info', message });
//     if (hideTimer.current) clearTimeout(hideTimer.current);
//     hideTimer.current = setTimeout(() => setToast(null), 3000);
//   };

//   const fetchJSON = useMemo(() => {
//     return async function fetchJSON(route, options = {}) {
//       let res;
//       try {
//         const hasBody = options.body !== undefined && options.body !== null;
//         res = await fetch(route, {
//           method: options.method ?? 'GET',
//           body: hasBody ? JSON.stringify(options.body) : undefined,
//           headers: hasBody
//             ? { 'Content-Type': 'application/json', ...(options.headers || {}) }
//             : options.headers,
//           signal: options.signal,
//         });
//       } catch (networkErr) {
//         const msg = `Failed to fetch ${route} with options ${JSON.stringify({
//           ...options,
//           body: options.body ? '[object]' : undefined,
//         })} — No response from server`;
//         displayError(msg);
//         throw networkErr;
//       }

//       const ct = res.headers.get('content-type') || '';
//       let payload;
//       if (ct.includes('application/json')) {
//         try {
//           payload = await res.json();
//         } catch (jsonErr) {
//           displayError(`Status ${res.status}. Couldn't parse JSON body`);
//           throw jsonErr;
//         }
//       } else {
//         const text = await res.text().catch(() => '');
//         const snippet = text ? text.slice(0, 200) : '(no body)';
//         const err = new Error(
//           `Expected JSON but got "${ct || 'unknown'}". First bytes: ${snippet}`
//         );
//         displayError(`Status ${res.status}. ${err.message}`);
//         throw err;
//       }

//       if (!res.ok || payload?.status === 'error') {
//         const err = new Error(`HTTP ${res.status}: ${JSON.stringify(payload)}`);
//         displayError(err);
//         throw err;
//       }

//       return payload;
//     };
//   }, []);

//   useEffect(() => {
//     const ac = new AbortController();
//     (async () => {
//       setLoading(true);
//       try {
//         const json = await fetchJSON('/api/hello', { signal: ac.signal });
//         setData(json);
//         setError(null);
//         displayInfo('Loaded data successfully');
//       } catch (e) {
//         if (e.name !== 'AbortError') {
//           // already handled
//         }
//       } finally {
//         setLoading(false);
//       }
//     })();

//     return () => {
//       ac.abort();
//       if (hideTimer.current) clearTimeout(hideTimer.current);
//     };
//   }, [fetchJSON]);

//   return (
//     <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
//       <h1>React + Spring Boot</h1>
//       <p>This is the React app.</p>

//       {/* Toast */}
//       {toast && (
//         <div
//           style={{
//             marginBottom: 16,
//             padding: 12,
//             borderRadius: 8,
//             background:
//               toast.type === 'danger'
//                 ? '#fde2e1'
//                 : toast.type === 'info'
//                 ? '#e7f3ff'
//                 : '#e6ffed',
//           }}
//         >
//           {toast.message}
//         </div>
//       )}

//       {/* Persistent error */}
//       {error && (
//         <pre
//           style={{
//             background: '#000',
//             color: '#fff',
//             padding: 12,
//             borderRadius: 8,
//             whiteSpace: 'pre-wrap',
//             marginBottom: 12,
//           }}
//         >
//           Error: {error}
//         </pre>
//       )}

//       {/* Data or Loading spinner */}
//       {loading ? (
//         <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
//           <CircularProgress />
//         </Box>
//       ) : (
//         <pre
//           style={{
//             background: '#000',
//             color: '#fff',
//             padding: 12,
//             borderRadius: 8,
//             whiteSpace: 'pre-wrap',
//             overflowX: 'auto',
//           }}
//         >
//           {data ? JSON.stringify(data, null, 2) : 'No data'}
//         </pre>
//       )}
//     </div>
//   );
// }
