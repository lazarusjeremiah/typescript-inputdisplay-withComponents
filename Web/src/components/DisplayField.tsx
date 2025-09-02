import React from 'react'

interface Props {
   displayValue: string; 
   handleDelete: () => void;
}

const DisplayField: React.FC<Props> = ({
    displayValue,
    handleDelete
}) => {
  return (
    <div className='display'>
      {displayValue}
      <button className='delete' onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default DisplayField;