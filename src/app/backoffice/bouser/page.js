'use client';
import { useState, useEffect } from "react";
import axios from "axios";
import bcrypt from 'bcryptjs';
import { useRouter } from 'next/navigation';
import {FieldError, Input, Label, TextField} from "@heroui/react";

export default function CreateUserBO() {

    const router = useRouter();
    
    const [userBO, setuserBO]=useState({
        name:'',
        email:'',
        password:'',
        confirmPassword:'',
    });
    const regex = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,16}$/;
    const isInvalid = {
        name:userBO.name.length > 0 && userBO.name.length < 2,
        email:userBO.email.length > 0 && !userBO.email.includes('@'),
        password:userBO.password.length > 0 && !regex.test(userBO.password),
        confirmPassword:userBO.confirmPassword.length > 0 && userBO.password!=userBO.confirmPassword,
    }
    const [invalidPassword, setInvalidPassword]=useState({
        lowercase:false,
        uppercase:false,
        number:false,
        special:false,
    })

    useEffect(() => {
        const chars = Array.from(userBO.password);
        chars.some(char => /[A-Z]/.test(char)) ? setInvalidPassword(prev => ({...prev,uppercase: true})) : setInvalidPassword(prev => ({...prev,uppercase: false}))
        chars.some(char => /[a-z]/.test(char)) ? setInvalidPassword(prev => ({...prev,lowercase: true})) : setInvalidPassword(prev => ({...prev,lowercase: false}))
        chars.some(char => !isNaN(char) && char !== ' ') ? setInvalidPassword(prev => ({...prev,number: true})) : setInvalidPassword(prev => ({...prev,number: false}))
        chars.some(char => /[!@#$%^&*(),.?":{}|<>]/.test(char)) ? setInvalidPassword(prev => ({...prev,special: true})) : setInvalidPassword(prev => ({...prev,special: false}))
    },[userBO.password])

    function handleChange(event) {
        let { name, value }=event.target;
        setuserBO(prev => ({
            ...prev,
            [name]: value
        }));
    }
    
    function passwordsMatch() {
        return userBO.password==userBO.confirmPassword ? true : false;
    }

    const handleSubmit = async (event) => {

        let newUserBO = userBO;
        delete userBO['confirmPassword'];
        newUserBO.password = await bcrypt.hash(userBO.password, 13);
        

        const newUser = async () => {
            try {
                const response = await axios.post(`/api/usersBO`,newUserBO);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
            
        }
        newUser();
    }

    return(
        <>
        <div className="bg-[#eaecf1] min-h-dvh"> {/** bg-[#eaecf1] */}
            <div className="pt-[25px] mx-[10%] mb-0">
                <div className="flex flex-row gap-[15px]">
                    <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                        <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-full hover:scale-110 cursor-pointer" 
                        type="button" onClick={() => router.push(`/backoffice`)}>
                            Voltar
                        </button>
                    </div>
                    <div className="py-[5px] px-[20px]">Crie um novo utilizador de BackOffice</div>
                    <div className="flex ml-auto border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                        <button 
                        disabled={
                            Object.values(isInvalid).some(Boolean) ? true : 
                            Object.values(userBO).some((x) => x == '') ? true : false
                        } 
                        className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-110 disabled:cursor-not-allowed"
                        onClick={handleSubmit}>
                            Create User
                        </button>
                    </div>
                </div>
                <div className="flex flex-row justify-center pt-[25px]">
                    <form className="w-[500px] flex flex-col gap-[10px]">
                        <div className="mx-[10px] my-[5px]">
                            <TextField isRequired isInvalid={isInvalid.name}>
                                <Label className="font-semibold pl-[2px]" htmlFor="name">Nome:</Label>
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[4px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="name" value={userBO.name} onChange={handleChange}></input>
                                <FieldError>Username must be at least 2 characters</FieldError>
                            </TextField>
                        </div>
                        <div className="mx-[10px] my-[5px]">
                            <TextField isRequired isInvalid={isInvalid.email}>
                                <Label className="font-semibold pl-[2px]" htmlFor="email">Email:</Label>
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[4px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="email" value={userBO.email} onChange={handleChange}></input>
                                <FieldError>Obrigatório usar '@'</FieldError>
                            </TextField>
                        </div>
                        <div className="mx-[10px] my-[5px]">
                            <TextField isRequired isInvalid={isInvalid.password}>
                                <Label className="font-semibold pl-[2px]" htmlFor="password">Password:</Label>
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[4px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="password" name="password" value={userBO.password} onChange={handleChange}></input>
                                {
                                    !isInvalid.password ? null : 
                                    userBO.password.length < 8 ? <FieldError>Password tem que conter pelo menos 8 caracteres</FieldError> :
                                    userBO.password.length > 16 ? <FieldError>Password tem que conter no máximo 16 caracteres</FieldError> : null
                                }
                                { invalidPassword.number == false ? <FieldError>Password tem que conter pelo menos um numero</FieldError> : null}
                                { invalidPassword.lowercase == false ? <FieldError>Password tem que conter pelo menos um caracter minusculo</FieldError> : null}
                                { invalidPassword.uppercase == false ? <FieldError>Password tem que conter pelo menos um caracter maiusculo</FieldError> : null}
                                { invalidPassword.special == false ? <FieldError>Password tem que conter pelo menos um caracter especial ( !@#$%^&*(),.?":{}| )<> </></FieldError> : null}
                            </TextField>
                        </div>
                        <div className="mx-[10px] my-[5px]">
                            <TextField isRequired isInvalid={isInvalid.confirmPassword}>
                                <Label className="font-semibold pl-[2px]" htmlFor="confirmPassword">Confirme a password:</Label>
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[4px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="password" name="confirmPassword" value={userBO.confirmPassword} onChange={handleChange}></input>
                                {
                                    userBO.confirmPassword!=userBO.password ? <FieldError>Passwords têm de ser iguais</FieldError> : null
                                }
                            </TextField>
                        </div>
                    </form>
                </div>
                
            </div>
        </div>
        </>
    );
}