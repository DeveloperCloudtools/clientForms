'use client'

import FormInput from "./FormInput";
import "../fichaGrupoHoteleiro.css";

// not in use
export function ContactForm2({onChangeContact, show, ...contact}){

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

    if (show==true) {
        return(
            <>
                <div className="contactForm">
                    <h4>Contacto</h4>
                    {inputs.map((input) => (
                        <FormInput 
                        key={input.id} 
                        {...input} 
                        value={contact[input.name]} 
                        onChange={onChangeContact}/>
                    ))}
                </div>
            </>
            
        )
    } else{
        return(
            <>
                <div>No show</div>
            </>
        )
    }
}

export default ContactForm2;