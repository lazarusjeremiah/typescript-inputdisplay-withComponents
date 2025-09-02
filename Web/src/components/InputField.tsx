import React from 'react';
import "./style.css"

interface Props {
    inputValue: string;
    setInputValue: React.Dispatch<React.SetStateAction<string>>;
    handleClick: () => void;
}

const InputField: React.FC<Props> = ({
    inputValue,
    setInputValue,
    handleClick
}) => {
  return (
     <div className='input'>
        <input
        className='input_box'
        type='text'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder='Type something...'
        onKeyDown={(e) => {
            if (e.key === "Enter") {
                handleClick();
            }
        }}
      />

      <button 
         className='input_submit'
         onClick={handleClick}
         type='submit'
      >Go</button>
     </div>  
  )
}

export default InputField