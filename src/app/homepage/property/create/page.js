'use client'

import { useState, useEffect } from "react";
import "../../../CSS/fichaPropriedade.css";
import ContactList from '../../../../components/ContactList';
import SelectGH from '../../../../components/SelectGH';
import SelectEmpresa from '../../../../components/SelectEmpresa';
import axios from "axios";

export default function Form(){

    const [property, setProperty]=useState({
        name:"",
        type:"",
        rnet:"",
        nif:"",
        country:"",
        address:"",
        postalCode:"",
        locality:"",
        distance:"",
        email:"",
        phone:"",
        website:"",
        group:{id:0, connActive:true, connStatus:'PENDING'},
        company:{id:0, connActive:true, connStatus:'PENDING'},
        totalBedrooms:0,
        rating:0,
        totalOutlets:0,
        obs:"",
        contacts:[]
    });
    
    const[contacts, setContacts]=useState([]);

    useEffect(() => {
        setProperty({...property, contacts:contacts})
    }, [contacts])

    function handleChange(event) {
        const { name, value } = event.target;

        if (name == 'group') {
            setProperty(prev => ({
                ...prev,
                group: {
                    ...prev.group, id: parseInt(value)
                }
            }));
        } else if (name == 'company') {
            setProperty(prev => ({
                ...prev,
                company: {
                    ...prev.company, id: parseInt(value)
                }
            }));
        } else {
            setProperty(prev => ({
                ...prev,
                [name]: (name === "totalBedrooms") || (name === "rating") || (name === "totalOutlets") || (name === "group") || (name === "company") ? parseInt(value) : value
            }));
        }
    }

    const handleSubmit = (event) =>{
        event.preventDefault();

        const createProperty = async () => {
            try {
                const response = await axios.post(
                "/api/properties",
                property
                );
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        createProperty();

        // clear fields
        setProperty({
            name:"",
            type:"",
            rnet:"",
            nif:"",
            country:"",
            address:"",
            postalCode:"",
            locality:"",
            distance:"",
            email:"",
            phone:"",
            website:"",
            group:{id:0, connActive:false, connStatus:'PENDING'},
            company:{id:0, connActive:false, connStatus:'PENDING'},
            totalBedrooms:0,
            rating:0,
            totalOutlets:0,
            obs:"",
            contacts:[]
        })
        setContacts([]);
    }

    console.log("Property: ",property);
    

    return(
        <>
            <div className="form-container">
                <h2>Ficha de Propriedade</h2>
                <form method="POST">
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Nome Propriedade <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={property.name} 
                            name="name" 
                            required 
                            onChange={handleChange} 
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Tipo de Empreendimento</label>
                            <input
                            type="text" 
                            value={property.type} 
                            name="type" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Número RNET/RNAL <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={property.rnet} 
                            name="rnet" 
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Número de Contribuinte (NIF)</label>
                            <input
                            type="text" 
                            value={property.nif} 
                            name="nif"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>País <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={property.country} 
                            name="country"
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Morada</label>
                            <input
                            type="text" 
                            value={property.address}
                            name="address" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Código Postal</label>
                            <input
                            type="text" 
                            value={property.postalCode} 
                            name="postalCode"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Localidade</label>
                            <input
                            type="text" 
                            value={property.locality} 
                            name="locality"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>KM's – Deslocação</label>
                            <input
                            type="text" 
                            value={property.distance} 
                            name="distance"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Email Hotel <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={property.email} 
                            name="email"
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Telefone geral do Hotel</label>
                            <input
                            type="text" 
                            value={property.phone} 
                            name="phone"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Site da Propriedade</label>
                            <input
                            type="text" 
                            value={property.website} 
                            name="website" 
                            onChange={handleChange} 
                            ></input>
                        </div>
                        <div className="form-group">
                            <SelectGH obj={property} handleChange={handleChange}/>
                        </div>
                        <div className="form-group">
                            <SelectEmpresa obj={property} handleChange={handleChange}/>
                        </div>
                    </div>
                    <div className="section-line">
                    </div>
                    <h3>Caracteristicas da Propriedade</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Total de quartos</label>
                            <input
                            type="number" 
                            value={property.totalBedrooms} 
                            name="totalBedrooms"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Classificação do Hotel</label>
                            <input
                            type="number" 
                            value={property.rating} 
                            name="rating"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group full">
                            <label>Total de Outlets</label>
                            <input
                            type="number" 
                            value={property.totalOutlets} 
                            name="totalOutlets"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group full">
                            <label>Observações</label>
                            <textarea
                            type="text" 
                            value={property.obs} 
                            name="obs"
                            onChange={handleChange}
                            >
                            </textarea>
                        </div>
                    </div>
                    <div className="section-line">
                    </div>
                    <h3>Contactos</h3>
                    <div id="contacts-container">
                        <ContactList contacts={contacts} setContacts={setContacts}/>
                    </div>
                    <button
                    type="submit" 
                    name="submit" 
                    onClick={handleSubmit}>Submeter</button>
                </form>
            </div>
        </>
    )
}