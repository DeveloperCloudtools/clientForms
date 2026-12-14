'use client';
import { useState, useEffect, useRef, use } from "react";
import "../../../CSS/objview.css";
import axios from "axios";
import { useRouter } from 'next/navigation';

export default function CompanyDetails({params}) {

    const { id } = use(params);
    const [company, setCompany]=useState({});
    
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch company
            const fetchCompany = async () => {
                try {
                    const response = await axios.get(`/api/companies/${id}`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data.company !== null) { // what should this be like
                        
                        const company = response.data.company;
                        //console.log("Company: ",company);
                        setCompany(company);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar empresas:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchCompany();
        }
    }, [])
    
    return(
        <>
            <div className="backoffice-main">
                <div className="main">
                    <div className="page-title">
                        <button type="button" onClick={() => router.push(`/backoffice/company`)}>
                            ◂ Voltar
                        </button>
                        <div>Detalhes de empresa</div>
                    </div>
                    <div className="tables">
                        <table className="obj-details">
                            <tbody>
                                <tr><td className="table-title" colSpan={3}>Empresa</td></tr>
                                <tr>
                                    <td><strong>Nome:</strong><br />{company.name}</td>
                                    <td><strong>Abreviatura:</strong><br />{company.abbr}</td>
                                </tr>
                                <tr>
                                    <td><strong>Nº contribuinte:</strong><br />{company.nif}</td>
                                    <td><strong>Deslocação -  kms:</strong><br />{company.distance}</td>
                                </tr>
                                <tr>
                                    <td><strong>Morada Sede:</strong><br />{company.address}</td>
                                    <td><strong>País:</strong><br />{company.country}</td>
                                </tr>
                                <tr>
                                    <td><strong>Localidade:</strong><br />{company.locality}</td>
                                    <td><strong>Código Postal:</strong><br />{company.postalCode}</td>
                                </tr>
                                <tr>
                                    <td><strong>Email:</strong><br />{company.email}</td>
                                    <td><strong>Telefone:</strong><br />{company.phone}</td>
                                </tr>
                                <tr>
                                    <td><strong>Website:</strong><br />{company.website}</td>
                                    <td><strong>Grupo:</strong><br /></td>
                                </tr>
                            </tbody>
                        </table>
                        {/* detalhes contactos */}
                        {Object.keys(company).length === 0 ? <div>No contacts</div>
                        : company.contacts.map((contact, index) => (
                            <div key={index}>
                                <table className="contact-details">
                                    <tbody>
                                        <tr>
                                            <td className="table-title" colSpan={3}>Contact {Object.hasOwn(contact, "description") ? `${contact.description}` : 'Empty' }</td>
                                        </tr>
                                        <tr>
                                            <td className="other-details"><strong>Nome:</strong><br /> {Object.hasOwn(contact, "name") ? `${contact.name}` : 'Empty' }</td>
                                            <td className="other-details"><strong>Telefone:</strong><br /> {Object.hasOwn(contact, "phone") ? `${contact.phone}` : 'Empty' }</td>
                                            <td className="other-details"><strong>Email:</strong><br /> {Object.hasOwn(contact, "email") ? `${contact.email}` : 'Empty' }</td>
                                        </tr>
                                        <tr>
                                            <td className="other-details" colSpan={3}><strong>Obs:</strong><br /> {Object.hasOwn(contact, "obs") ? `${contact.obs}` : 'Empty' }</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))}
                        {/* propriedades associadas em baixo */}
                    </div>
                </div>
            </div>
        </>
    );
}