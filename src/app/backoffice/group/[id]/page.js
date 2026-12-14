'use client';
import { useState, useEffect, useRef, use } from "react";
import "../../../CSS/backOffice.css";
import "../../../CSS/objview.css";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { RiArrowGoBackFill } from "react-icons/ri";

export default function GroupDetails({params}) {

    const { id } = use(params);
    const [group, setGroup]=useState({});
    
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch group
            const fetchGroup = async () => {
                try {
                    const response = await axios.get(`/api/groups/${id}`);
                    console.log("Response: ",response.data.response);
                    // Verifique se a resposta contém os dados esperados
                    if (response.data.group !== null) { // what should this be like
                
                        const group = response.data.group;
                        //console.log("Group: ",group);
                        setGroup(group);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar grupos:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchGroup();
        }
    }, [])
    
    return(
        <>
            <div className="backoffice-main">
                <div className="main">
                    <div className="page-title">
                        <button type="button" onClick={() => router.push(`/backoffice/group`)}>
                            ◂ Voltar
                        </button>
                        <div>Detalhes de grupo</div>
                    </div>
                    <div className="tables">
                        <table className="obj-details">
                            <tbody>
                                <tr><td className="table-title" colSpan={3}>Grupo Hoteleiro</td></tr>
                                <tr>
                                    <td><strong>Nome:</strong><br />{group.name}</td>
                                    <td><strong>Marca:</strong><br />{group.brand}</td>
                                </tr>
                                <tr>
                                    <td><strong>Morada Sede:</strong><br />{group.address}</td>
                                    <td><strong>País:</strong><br />{group.country}</td>
                                </tr>
                                <tr>
                                    <td><strong>Localidade:</strong><br />{group.locality}</td>
                                    <td><strong>Código Postal:</strong><br />{group.postalCode}</td>
                                </tr>
                                <tr>
                                    <td><strong>Email:</strong><br />{group.email}</td>
                                    <td><strong>Deslocação -  kms:</strong><br />{group.distance}</td>
                                </tr>
                                <tr>
                                    <td><strong>Website:</strong><br />{group.website}</td>
                                    <td><strong>Telefone:</strong><br />{group.phone}</td>
                                </tr>
                            </tbody>
                        </table>
                        <table className="hotel-details">
                            <tbody>
                                <tr>
                                    <td className="table-title" colSpan={3}>Caracteristicas do Hotel</td>
                                </tr>
                                <tr>
                                    <td className="other-details"><strong>Total de quartos:</strong><br />{group.totalBedrooms}</td>
                                    <td className="other-details"><strong>Classificação:</strong><br />{group.rating}</td>
                                    <td className="other-details"><strong>Total de Outlets:</strong><br />{group.totalOutlets}</td>
                                </tr>
                                <tr>
                                    <td colSpan={3}><strong>Obs:</strong><br />{group.obs}</td>
                                </tr>
                            </tbody>
                        </table>
                        {/* detalhes contactos */}
                        {Object.keys(group).length === 0 ? <div>No contacts</div>
                        : group.contacts.map((contact, index) => (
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