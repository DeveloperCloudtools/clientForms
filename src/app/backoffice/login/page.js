
'use client';

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from "axios";
import bcrypt from 'bcryptjs';

export default function LoginPage() {
    const router = useRouter()

    const [loginDetails, setLoginDetails]=useState({
        email:'',
        password:'',
    })

    function handleChange(event) {
        let { name, value } = event.target;

        console.log(value);
        

        setLoginDetails(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        const email = loginDetails.email;
        const password = loginDetails.password;

        const getDetails = async () => {
            try {
                const response = await axios.get(`/api/auth/backoffice/login`, {
                    params:{
                        email:email,
                    }
                })
                const hashedP = response.data.response.password;

                //console.log(bcrypt.compare(password,hashedP));
                
                return bcrypt.compare(password,hashedP);
                // if (response.status==200) {
                //     console.log("OK: ");
                //     router.push('/backoffice')
                // } else {
                //     console.warn("Nenhum dado encontrado.");
                // }
            } catch (error) {
                console.error(
                    "Erro ao buscar credenciais:",
                    error.response ? error.response.data : error.message
                );
            }
        }
        let match = await getDetails();
        console.log("Match: ",match);

        if (match) {
            console.log("OK: ");
            router.push('/backoffice')
        } else {
            console.warn("Credenciais incorretas.");
        }
        
    }

    return (
        <div>
        <input type="email" name="email" placeholder="Email" required onChange={handleChange}/>
        <input type="password" name="password" placeholder="Password" required onChange={handleChange}/>
        <button type="submit" onClick={handleSubmit}>Login</button>
        </div>
    )
}