import React from 'react'

const TableFooter = ({onAddRow, disabled}) => {
  return <>
    <hr />
    <div className="d-flex justify-content-center p-3 pt-1 shadow rounded">
      <button className="btn btn-dark" onClick={onAddRow} disabled={disabled}>Add Row</button>
    </div>
  </>;
}

export default TableFooter