import { useState } from 'react';
import InputField from './components/InputField';
import DisplayField from './components/DisplayField';
import "./App.css"

const App = () => {

  const [ inputValue, setInputValue ] = useState<string>("");
  const [ displayValue, setDisplayValue] = useState<string>("");

  const handleClick = () => {
    setDisplayValue(inputValue)
    setInputValue('');
  }

  const handleDelete = () => {
    setDisplayValue("")
  }


  return (
    <div>
       <InputField
         inputValue={inputValue}
         setInputValue={setInputValue}
         handleClick={handleClick}
       />

       <DisplayField
         displayValue={displayValue}
         handleDelete={handleDelete}
       />
    </div>
  )
}

export default App