import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from "axios";

function AddPlayerDetails({setPlayers}){

   const [name,setName] = useState("");
   const [age,setAge] = useState("");
   const [role,setRole] = useState("");

   const navigate = useNavigate();

  

  function handleSubmit(e){

    e.preventDefault();

    if(name.length === 0 || age.length === 0 || role.length === 0){

       alert("Please enter all fields");
        return;

    }

    const newPlayer = {

        name,
        age,
        role

    };

    axios.post(

        "http://localhost:5000/api/cricketPlayers/post",

        newPlayer

    )

    .then((res) => {

        setPlayers((prev) => [

            ...prev,
            res.data.message

        ]);

        navigate('/');

    })

    .catch((err) => {

        console.log(err);

    });

}

    return(
       <>
      <form onSubmit = {handleSubmit}>

         <Card style={{height:'30vh' , width:'30vw'}}>

               <input placeholder="enter the name of the palyer"
                     value = {name}
                     onChange = {(e) => {
                        if(e.target.value.length == 0){
                              alert('Please enter the details')
                        }
                        else {
                        setName(e.target.value)
                        }
                  }
                     }
                     ></input><br></br>
               <input placeholder="enter the age of the palyer"
                     value = {age}
                        onChange = {(e) => {
                        if(e.target.value.length == 0){
                              alert('Please enter the valid details')
                        }
                        else {
                        setAge(e.target.value)
                        }
                  }
                     }
                     ></input>
                     <br></br>
               <input placeholder="enter the role of the palyer"
                     value = {role}
                        onChange = {(e) => {
                        if(e.target.value.length == 0){
                              alert('Please enter the details')
                        }
                        else {
                        setRole(e.target.value)
                        }
                  }
                     }
                     ></input><br></br>

               <Button type='submit'>Submit Button</Button>

         </Card>
        
      </form>  
       </>
    )
}

export default AddPlayerDetails;