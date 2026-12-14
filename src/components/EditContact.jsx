'use client';

import React, { useState } from "react";

function EditContactList({contacts, setContacts}){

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
    
    // if array is less than 5 -> show form -> this is the default
    return(
    <>
        <div className="contact-list">
            {contacts.map((contact, index) => (
                <div key={index} className="contact-details-table">
                    <div className="contact-title-row">
                        <div className="table-title">Contacto {index+1}</div>
                    </div>
                    <div>
                        <strong>Descrição:</strong>
                        <input type="text" name="description" value={contact.description} ></input>
                    </div>
                </div>
            ))}
            
        </div>
    </>)
}
export default EditContactList