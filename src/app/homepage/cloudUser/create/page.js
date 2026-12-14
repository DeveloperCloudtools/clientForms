'use client'

import {useState} from "react";
import "../../../../app/globals.css";
import axios from "axios";
import "../../../CSS/cUser.css"

export default function Form(){

    //variables
    const [user, setUser]=useState({
        name:"Rui",
        email:"r@email.com",
        phone:"912345678",
        hotelName:"RuisHotel",
        jobTitle:"Manager",
        company:"RuisHotel",
        apps:{protel: false, pos: true, stocks: true, spa: false, sales: false, outros: false},
        opSystem:"Win10",
        antivirus:"",
        antivirusVersion:""
    })

    // update variables
    const handleChangeApps = (e) => {
        const target = e.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
        
        setUser({
        ...user,
            apps: {
                ...user.apps,
                    [name]: value 
            }
        });
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setUser(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (event) =>{
        event.preventDefault();

        const createUser = async () => {
            try {
                const createdUser = await axios.post(
                "/api/cusers",
                user
                );
                console.log(createdUser.data);
                const createUserApp = async () => {
                    try {
                        const response = await axios.post(
                        "/api/userapp",{
                            createdUser: createdUser.data.createdUser,
                            userApps:user.apps
                        }
                        );
                        console.log(response.data);
                    } catch (error) {
                        console.error(error);
                    } finally {
                        console.log("Request completed");
                    }
                };
                createUserApp();
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        createUser();

        
        
        // clear fields
        setUser({
            name:"",
            email:"",
            phone:"",
            hotelName:"",
            jobTitle:"",
            company:"",
            apps:{protel: false, pos: false, stocks: false, spa: false, sales: false, outros: false},
            opSystem:"",
            antivirus:"",
            antivirusVersion:""
        })
    }


    return(
            <>
                <div className="form-container">
                    <h2>Cloud User</h2>
                    <form method="POST">
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Nome e Apelido <span className="required">*</span></label>
                                    <input
                                    type="text" 
                                    placeholder="Nome completo"
                                    value={user.name} 
                                    name="name"
                                    required
                                    onChange={handleChange}
                                    >
                                </input>
                            </div>
                            <div className="form-group">
                                <label>Email <span className="required">*</span></label>
                                <input
                                    type="text" 
                                    placeholder="email@exemplo.com"
                                    value={user.email} 
                                    name="email"
                                    required
                                    onChange={handleChange}
                                >
                                </input>
                            </div>
                            <div className="form-group">
                                <label>Telemóvel <span className="required">*</span></label>
                                <input
                                    className="border-2 rounded-[6] p-[10]"
                                    type="text" 
                                    placeholder="912345678"
                                    value={user.phone} 
                                    name="phone"
                                    onChange={handleChange}
                                >
                                </input>
                                <small className="help-text">
                                    9 digitos (ex: 912345678)
                                </small>
                            </div>
                            <div className="form-group">
                                <label >Hotel <span className="required">*</span></label>
                                <input
                                    type="text" 
                                    placeholder="Nome do Hotel"
                                    value={user.hotelName}
                                    name="hotelName"
                                    required
                                    onChange={handleChange}
                                >
                                </input>
                            </div>
                            <div className="form-group">
                                <label>Cargo/Função <span className="required">*</span></label>
                                <input
                                    type="text" 
                                    placeholder="Ex: Diretor, Rececionista, ..."
                                    value={user.jobTitle} 
                                    name="jobTitle"
                                    required
                                    onChange={handleChange}
                                >
                                </input>
                            </div>
                            <div className="form-group full">
                                <label>
                                    Empresa (designação + NIF) <span className="required">*</span>
                                </label>
                                <input
                                    className="border-2 rounded-[6] p-[10]"
                                    type="text" 
                                    placeholder="Ex: Hits Norte, Lda - 123456789"
                                    value={user.company} 
                                    name="company"
                                    onChange={handleChange}
                                >
                                </input>
                            </div>
                        </div>
                        <div className="section-line"></div>
                        {/* apps */}
                        <div className="form-group">
                            <p>Aplicações a utilizar: *</p>
                            <div className="checkbox-group">
                                <label htmlFor="protelCheck">
                                <div className="checkboxOption" htmlFor="protelCheck">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]"
                                        type="checkbox" 
                                        name="protel" 
                                        checked={user.apps.protel} 
                                        onChange={handleChangeApps}
                                        id="protelCheck"
                                    />
                                    <label>Protel</label>
                                </div>
                                </label>
                                <div className="checkboxOption">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]"
                                        type="checkbox" 
                                        name="pos" 
                                        checked={user.apps.pos} 
                                        onChange={handleChangeApps}
                                    />
                                    <label className="">POS</label>
                                </div>
                                <div className="checkboxOption">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]" 
                                        type="checkbox" 
                                        name="stocks" 
                                        checked={user.apps.stocks} 
                                        onChange={handleChangeApps}
                                    />
                                    <label className="">STOCKS</label>
                                </div>
                                <div className="checkboxOption">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]" 
                                        type="checkbox" 
                                        name="spa" 
                                        checked={user.apps.spa} 
                                        onChange={handleChangeApps}
                                    />
                                    <label className="">SPA</label>
                                </div>
                                <div className="checkboxOption">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]" 
                                        type="checkbox" 
                                        name="sales" 
                                        checked={user.apps.sales} 
                                        onChange={handleChangeApps}
                                        />
                                    <label className="">Sales&Marketing</label>
                                </div>
                                <div className="checkboxOption">
                                    <input 
                                        className="border-2 rounded-[6] p-[10]" 
                                        type="checkbox" 
                                        name="outros" 
                                        checked={user.apps.outros} 
                                        onChange={handleChangeApps}
                                    />
                                    <label className="">Outros</label>
                                </div>
                            </div>
                        </div>
                        <div className="section-line"></div>
                        {/* os */}
                        <div className="form-group">
                            <p>Versão do sistema Operativo *</p>
                            <div className="radioGroup">
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="Win10" 
                                    checked={user.opSystem === 'Win10'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Win 10</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="Win10Pro" 
                                    checked={user.opSystem === 'Win10Pro'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Win 10 Pro</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="Win11" 
                                    checked={user.opSystem === 'Win11'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Win 11</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="Win11Pro" 
                                    checked={user.opSystem === 'Win11Pro'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Win 11 Pro</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="WinAnteriores" 
                                    checked={user.opSystem === 'WinAnteriores'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Windows Anteriores</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="IOS" 
                                    checked={user.opSystem === 'IOS'} 
                                    onChange={handleChange} 
                                    />
                                    <label>IOS</label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="opSystem" 
                                    value="Outro" 
                                    checked={user.opSystem === 'Outro'} 
                                    onChange={handleChange} 
                                    />
                                    <label>Outro</label>
                                </div>
                            </div>
                        </div>
                        <div className="section-line"></div>
                        {/* AV */}
                        <div className="form-group">
                            <p>Antivirus</p>
                            <div className="radioGroup">
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="ESET NOD32" 
                                    checked={user.antivirus === 'ESET NOD32'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        ESET NOD32
                                    </label> 
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="Kaspersky" 
                                    checked={user.antivirus === 'Kaspersky'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        Kaspersky
                                    </label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="Bitdefender" 
                                    checked={user.antivirus === 'Bitdefender'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        Bitdefender
                                    </label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="Norton" 
                                    checked={user.antivirus === 'Norton'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        Norton
                                    </label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="McAfee" 
                                    checked={user.antivirus === 'McAfee'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        McAfee
                                    </label>
                                </div>
                                <div className="radioOption">
                                    <input 
                                    type="radio" 
                                    name="antivirus" 
                                    value="Outros" 
                                    checked={user.antivirus === 'Outros'} 
                                    onChange={handleChange} 
                                    />
                                    <label>
                                        Outros
                                    </label>
                                </div>
                            </div>
                        </div>
                        {/* versao AV */}
                        <div className="form-group">
                            <label>Qual versão do antivírus?</label>
                            <input
                            type="text" 
                            name="antivirusVersion" 
                            placeholder="Ex: ESET v16, Kaspersky 2024..." 
                            value={user.antivirusVersion} 
                            onChange={handleChange}
                            >

                            </input>
                        </div>
                        <button
                            type="submit" 
                            name="submit" 
                            onClick={handleSubmit}
                        >Submeter</button>
                    </form>
                </div>
            </>
    )
}