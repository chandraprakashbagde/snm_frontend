import React from 'react'

const TableHead = () => {
  const blueAstric = <span className="text-primary">*</span>
  return (
    <thead >
        <tr className="bg-dark text-white">
                <th className="bg-dark text-white" style={{ width: '20%' }}>ID</th>
                <th className="bg-dark text-white" style={{ width: '20%' }}>Name{blueAstric}</th>
                <th className="bg-dark text-white" style={{ width: '20%' }}>Email{blueAstric}</th>
                <th className="bg-dark text-white" style={{ width: '20%' }}>Age{blueAstric}</th>
                <th className="bg-dark text-white" style={{ width: '20%' }}>Actions</th>
        </tr>
    </thead>
  )
}

export default TableHead