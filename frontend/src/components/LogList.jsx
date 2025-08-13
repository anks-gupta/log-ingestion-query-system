import React from 'react'

function levelClass(level){
  if(level==='error') return 'level-error';
  if(level==='warn') return 'level-warn';
  if(level==='info') return 'level-info';
  return 'level-debug';
}

export default function LogList({ logs }){
  return (
    <div style={{display:'grid', gap:8}}>
      {logs.map((log, idx) => (
        <div key={idx} className="row">
          <div className={`level-border ${levelClass(log.level)}`} />
          <div style={{flex:1}}>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div><strong>{log.level.toUpperCase()}</strong> — {log.message}</div>
              <div className="small">{new Date(log.timestamp).toLocaleString()}</div>
            </div>
            <div className="small" style={{marginTop:6}}>
              resource: {log.resourceId} • trace: {log.traceId} • span: {log.spanId} • commit: {log.commit}
            </div>
            <pre style={{marginTop:8, whiteSpace:'pre-wrap'}} className="small">{JSON.stringify(log.metadata)}</pre>
          </div>
        </div>
      ))}
    </div>
  )
}
