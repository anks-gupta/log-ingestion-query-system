import React from 'react'

export default function FilterBar({ filters, setFilters, onClear }){
  function update(key, value){
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="filter-bar">
      <input className="input" placeholder="Search message..." value={filters.message || ''}
        onChange={e => update('message', e.target.value)} />

      <select value={filters.level || ''} onChange={e => update('level', e.target.value)}>
        <option value="">All levels</option>
        <option value="error">error</option>
        <option value="warn">warn</option>
        <option value="info">info</option>
        <option value="debug">debug</option>
      </select>

      <input className="input" placeholder="resourceId" value={filters.resourceId || ''}
        onChange={e => update('resourceId', e.target.value)} />

      <div style={{display:'flex', gap:8}}>
        <input className="input" type="datetime-local" value={filters.timestamp_start || ''}
          onChange={e => update('timestamp_start', e.target.value ? new Date(e.target.value).toISOString() : '')} />
        <input className="input" type="datetime-local" value={filters.timestamp_end || ''}
          onChange={e => update('timestamp_end', e.target.value ? new Date(e.target.value).toISOString() : '')} />
      </div>

      <button className="input" onClick={onClear}>Clear</button>
    </div>
  )
}
