import { useState } from 'react'
import './App.css'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';





function App() {
  const[amount,setAmount]=useState("")
  const[rate,setRate]=useState("")
  const[year,setYear]=useState("")
  const[interest,setInterest]=useState(0)

  const[isInvalidAmount,setInvalidAmount]=useState(false)
  const[isInvalidRate,setInvalidRate]=useState(false)
  const[isInvalidYear,setInvalidYear]=useState(false)
  console.log(amount,rate,year);

const validRegExp=/^[0-9]*\.?[0-9]+$/

     const validateInput=(e)=>{
      const value=e.target.value 
      const name=e.target.name 

      if(name=='Pamount'){
      
        setAmount(value)
      }
        else if(name=='interestR'){
          setRate(value)
        }else{
          setYear(value)
        }

        if(validRegExp.test(value) || value==""){
          if(name=='Pamount'){
            setInvalidAmount(false)
          }
          else if(name=='interestR'){
            setInvalidRate(false)
          }
          else{
            setInvalidYear(false)
          }
        }

        else{
          if(name=='Pamount'){
            setInvalidAmount(true)
          }
          else if(name=='interestR'){
            setInvalidRate(true)
          }
          else{
            setInvalidYear(true)
          }
        }
      
     }

     const handleCalculate=()=>{
      if(amount&& rate&&year){
        setInterest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)
      }
      else{
        alert("please fill the form completely")
      }
     }

     const handleReset=()=>{
      setAmount("")
      setRate("")
      setYear("")
      setInterest(0)
      setInvalidAmount(false)
      setInvalidRate(false)
      setInvalidYear(false)

     }
  

  return (
    <>
      <div className='bg-dark d-flex align-items-center justify-content-center flex-column mt-5' style={{ minHeight: '100vh' }}>
        <div className='bg-light rounded p-5 '>
          <h1 style={{ fontFamily: "Noto Serif" }}>Simple Interest Calculator</h1>

          <h4>Calculate your simple interest easily</h4>
          <div className='bg-warning p-5 text-center text-light w-100'>
            <h4 className=''><i className="fa-solid fa-indian-rupee-sign">{interest}</i></h4>
            <h1>Simple interest</h1>

          </div>

          <form action="" className='my-2' style={{width:'500px'}}>
            <TextField value={amount} name='Pamount' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-5' id="outlined-basic" label="Amount" variant="outlined" />
            {
              isInvalidAmount&&
            <p className='text-danger fw-bold '>Invalid Amount</p>
            }
            <TextField value={rate} name='interestR' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-3' id="outlined-basic" label="Interest" variant="outlined" />
            {
              isInvalidRate&&
            <p className='text-danger fw-bold'>Invalid Rate</p>
            }
            <TextField value={year} name='period' onChange={(e)=>validateInput(e)} className='w-100 mb-2 mt-3' id="outlined-basic" label="Year" variant="outlined" />
            {
              isInvalidYear&&
            <p className='text-danger fw-bold'>Invalid Year</p>
            }

            <Stack direction="row" spacing={2}>
              <Button onClick={handleCalculate} className='w-50 bg-dark p-3'  variant="contained">Calculate</Button>
              <Button onClick={handleReset} className='w-50 p-3' variant="outlined">Reset</Button>
            </Stack>


          </form>







        </div>
      </div>
    </>
  )
}

export default App
