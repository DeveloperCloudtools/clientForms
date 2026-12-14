'use client';

import React, { useState } from "react";

function ContactList({contacts, setContacts}){

    const [description, setDescription]=useState("")
    const [name, setName]=useState("")
    const [phone, setPhone]=useState("")
    const [email, setEmail]=useState("")
    const [obs, setObs]=useState("")

    //add contact
    function addContact() {
        // nao permitir a introducao de um contacto vazio
        if (description=="" && name=="" && phone=="" && email=="" && obs=="") {
            alert("Obrigatório preencher pelo menos um campo.")
        } else{
            // add contact
            const newContact={
                description: description, 
                name: name, 
                phone: phone, 
                email: email, 
                obs: obs
            };
            setContacts(c => [...c, newContact]);

            //clear fields
            setDescription("");
            setName("");
            setPhone("");
            setEmail("");
            setObs("");
        }
    }

    function deleteContact(index) {
        setContacts(c => c.filter((_, i) => i !== index))
    }
    
    function handleDescriptionChange(event){
        setDescription(event.target.value)
    }

    function handleNameChange(event){
        setName(event.target.value)
    }

    function handlePhoneChange(event){
        setPhone(event.target.value)
    }

    function handleEmailChange(event){
        setEmail(event.target.value)
    }

    function handleObsChange(event){
        setObs(event.target.value)
    }

    // if array is 5 or more -> shows "no more" message
    if (contacts.length >=5) {
        return(
            <>
                <div className="contact-list">
                    <div>
                        <ol>
                            {contacts.map((contact, index) =>
                                <li key={index}>
                                    <p>Descrição: {contact.description}</p>
                                    <p>Nome: {contact.name}</p>
                                    <p>Telefone: {contact.phone}</p>
                                    <p>Email: {contact.email}</p>
                                    <p>Obs: {contact.obs}</p>
                                    <button 
                                    type="button" 
                                    className="delete-button" 
                                    onClick={() => deleteContact(index)}
                                    >Delete contact
                                    </button>
                                </li>
                            )}
                        </ol>
                    </div>
                    <h1>Adicionou o número máximo de contactos</h1>
                    <div className="section-line"></div>
                </div>
            </>
        )
    }

    // if array is less than 5 -> show form -> this is the default
    return(<>
        <div className="contact-list">
            <div>
                <ol>
                    {contacts.map((contact, index) =>
                        <li key={index}>
                            <p>Descrição: {contact.description}</p>
                            <p>Nome: {contact.name}</p>
                            <p>Telefone: {contact.phone}</p>
                            <p>Email: {contact.email}</p>
                            <p>Obs: {contact.obs}</p>
                            <button 
                            type="button" 
                            className="delete-button" 
                            onClick={() => deleteContact(index)}
                            >
                                Delete contact
                            </button>
                        </li>
                    )}
                </ol>
                <div className="contactForm">
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Descrição de contacto</label>
                            <input
                                type="text" 
                                value={description} 
                                onChange={handleDescriptionChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Nome do Responsável</label>
                            <input
                                type="text" 
                                value={name} 
                                onChange={handleNameChange}
                            ></input>
                        </div>
                    </div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Telefone</label>
                            <input
                                type="text" 
                                value={phone} 
                                onChange={handlePhoneChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email" 
                                value={email} 
                                onChange={handleEmailChange}
                            ></input>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Observações</label>
                        <textarea
                            type="text" 
                            value={obs} 
                            onChange={handleObsChange}
                        ></textarea>
                    </div>
                
                </div>
                <button 
                className="add-button" 
                type="button" 
                onClick={addContact}
                >Add contact</button>
            </div>
            <div className="section-line"></div>
        </div>
    </>)
}
export default ContactList