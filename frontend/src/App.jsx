import React, { useEffect, useState, useCallback } from 'react'
import FilterBar from './components/FilterBar'
import LogList from './components/LogList'
import Loader from './components/Loader'
import NoResults from './components/NoResults'
import { getLogs } from './services/api'
import { io } from 'socket.io-client'

function useDebouncedEffect(effect, deps, delay){
  useEffect(() => {
    const id = setTimeout(() => effect(), delay);
    return () => clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...(deps || []), delay]);
}

export default function App(){
  const [filters, setFilters] = useState({});
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(async ()=>{
    setLoading(true); setError(null);
    try{
      const data = await getLogs(filters);
      setLogs(data);
    }catch(err){
      console.error(err); setError('Fetch failed');
    }finally{ setLoading(false) }
  }, [filters]);

  // Debounce calls when filters change
  useDebouncedEffect(fetch, [filters], 300);

  useEffect(()=>{ // initial
    fetch();
  // eslint-disable-next-line
  },[])

  useEffect(() => {
    // connect to socket.io backend at same origin or localhost:5000
    const socket = io(import.meta.env.VITE_API_BASE || 'http://localhost:5000');
    socket.on('connect', () => console.log('socket connected', socket.id));
    socket.on('new_log', (log) => {
      // Prepend incoming logs
      setLogs(prev => [log, ...prev]);
    });
    return () => { socket.disconnect(); }
  }, []);

  function clearFilters(){
    setFilters({});
  }

  return (
    <div className="app">
      <div className="header">
        <h2>Log Viewer</h2>
        <div className="small">Backend: <code>http://localhost:5000</code></div>
      </div>

      <FilterBar filters={filters} setFilters={setFilters} onClear={clearFilters} />

      {loading && <Loader />}
      {error && <div className="small">{error}</div>}
      {!loading && logs.length===0 && <NoResults />}
      {!loading && logs.length>0 && <LogList logs={logs} />}
    </div>
  )
}
