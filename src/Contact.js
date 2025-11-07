import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios'

//import InstagramIcon from '@mui/icons-material/Instagram';
import './css/Contact.css'
//import './css/HeaderFoot.css'
const Contact = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [feedback, setFeedBack] = useState('')

    function postData() {
      axios.post('http://localhost:5000/todo/contactpost',{
        name,email,feedback })
        .then(() => {
          alert("Thank you for your Feedback..!")
        })
        .catch((err) => {
          console.error(err);
        })
    }

    return (
        <div className='contact'>
            <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                noValidate
                autoComplete="off"
                className='form'
            >
                <TextField id="outlined-basic"
                    label="Name"
                    variant="outlined"
                    value={name}
                    color='black'
                    onChange={(e) => setName(e.target.value)}
                />
                <TextField id="filled-basic"
                    label="Email"
                    variant="outlined"
                    value={email}
                    color='black'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                    id="outlined-multiline-static"
                    label="Feedback"
                    multiline
                    rows={4}
                    defaultValue="Default Value"
                    value={feedback}
                    color='black'
                    onChange={(e) => setFeedBack(e.target.value)}
                />
                <center>
                <Button variant="contained" onClick={postData}>Submit</Button>
                </center>
            </Box>

        </div>
    )
}

export default Contact