'use client'

import {useState, useRef} from "react";
import FormInput from "./FormInput";
import "../CSS/fichaGrupoHoteleiro.css";

// not in use
export function ContactForm({props}){

    // const[descricaoC, setDescricaoC]=useState("");
    // const[nomeC, setNomeC]=useState("");
    // const[telefoneC, setTelefoneC]=useState("");
    // const[emailC, setEmailC]=useState("");
    // const[observacoesC, setObservacoesC]=useState("");

    const [values, setValues] = useState({
        descricaoC:"",
        nomeC:"",
        telefoneC:"",
        emailC:"",
        observacoesC:""
    });


    const inputs = [
        {
            id:1,
            name:"descricao",
            type:"text",
            placeholder:"Insira uma descrição.",
            label:"Descrição"
        },
        {
            id:2,
            name:"nome",
            type:"text",
            placeholder:"John Doe.",
            label:"Nome"
        },
        {
            id:3,
            name:"telefone",
            type:"tel",
            placeholder:"Ex: 912345678",
            label:"Telefone",
            pattern:"[0-9]{9}"
        },
        {
            id:4,
            name:"email",
            type:"email",
            placeholder:"email@example.com",
            label:"Email"
        },
        {
            id:5,
            name:"observacoes",
            type:"text",
            placeholder:"Insira uma observação.",
            label:"Observações"
        }
    ]

    const onChange = (e) =>{
        setValues({...values, [e.target.name]: e.target.value})
    };

    return(
        <>
            <div className="contactForm">
                <h4>Contacto</h4>
                {inputs.map((input) => (
                    <FormInput 
                    key={input.id} 
                    {...input} 
                    value={values[input.name]} 
                    onChange={onChange}/>
                ))}
            </div>
        </>
        
    )
}

export default ContactForm;