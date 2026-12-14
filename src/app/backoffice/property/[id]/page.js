'use client';
import { useState, useEffect, useRef, use } from "react";
//import "../../../CSS/backOffice.css";
//import "../../../CSS/objview.css";
import axios from "axios";
import { useRouter } from 'next/navigation';

export default function PropertyDetails({params}) {

    const { id } = use(params);
    const [property, setProperty]=useState({});
    
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch property
            const fetchProperty = async () => {
                try {
                    const response = await axios.get(`/api/properties/${id}`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data.property !== null) { // what should this be like
                        
                        const property = response.data.property;
                        //console.log("Property: ",property);
                        setProperty(property);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar propriedades:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchProperty();
        }
    }, [])
    
    return(
        <>
            <div className="bg-[#eaecf1] min-h-[100dvh]">
                <div className="flex flex-col gap-[15px] pt-[25px] mx-16">
                    <div className="flex flex-row gap-[15px] items-center">
                        <button className="border-[1] border-solid px-[20] py-[5]" type="button" onClick={() => router.push(`/backoffice/property`)}>
                            ◂ Voltar
                        </button>
                        <div className="px-[20] py-[5]">Detalhes de propriedade</div>
                    </div>
                    <div className="flex flex-col gap-[15px]">
                        <table className="w-full border-[1px] border-solid border-[#c3c4c7] bg-[#fff]">
                            <tbody>
                                <tr><td className="text-[17px] w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]" colSpan={3}>Propriedade</td></tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Nome:</strong><br />{property.name}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Tipo de empreendimento:</strong><br />{property.type}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Nº RNET/RNAT:</strong><br />{property.rnet}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Nº contribuinte:</strong><br />{property.nif}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">País:</strong><br />{property.country}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Morada:</strong><br />{property.address}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Código Postal:</strong><br />{property.postalCode}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Localidade:</strong><br />{property.locality}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Deslocação -  kms:</strong><br />{property.distance}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Email:</strong><br />{property.email}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Telefone:</strong><br />{property.phone}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Website:</strong><br />{property.website}</td>
                                </tr>
                                <tr>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Grupo:</strong><br />{}</td>
                                    <td
                                    className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word]"
                                    ><strong className="font-semibold">Empresa:</strong><br />{}</td>
                                </tr>
                            </tbody>
                        </table>
                        <table className="w-full border-[1px] border-solid border-[#c3c4c7] bg-[#fff]">
                            <tbody>
                                <tr>
                                    <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] text-[17px]" colSpan={3}>Caracteristicas do Hotel</td>
                                </tr>
                                <tr>
                                    <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]">
                                    <strong className="font-semibold">Total de quartos:</strong><br />{property.totalBedrooms}
                                    </td>
                                    <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]">
                                    <strong className="font-semibold">Classificação:</strong><br />{property.rating}
                                    </td>
                                    <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]s">
                                    <strong className="font-semibold">Total de Outlets:</strong><br />{property.totalOutlets}
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={3}>
                                        <strong className="font-semibold">Obs:</strong><br />{property.obs}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        {/* detalhes contactos */}
                        {Object.keys(property).length === 0 ? <div>No contacts</div>
                        : property.contacts.map((contact, index) => (
                            <div key={index}>
                                <table className="w-full border-[1px] border-solid border-[#c3c4c7] bg-[#fff]">
                                    <tbody>
                                        <tr>
                                            <td className="text-[17px]" colSpan={3}>Contact {Object.hasOwn(contact, "description") ? `${contact.description}` : 'Empty' }</td>
                                        </tr>
                                        <tr>
                                            <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]">
                                            <strong className="font-semibold">Nome:</strong><br /> {Object.hasOwn(contact, "name") ? `${contact.name}` : 'Empty' }
                                            </td>
                                            <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]">
                                            <strong className="font-semibold">Telefone:</strong><br /> {Object.hasOwn(contact, "phone") ? `${contact.phone}` : 'Empty' }
                                            </td>
                                            <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]">
                                            <strong className="font-semibold">Email:</strong><br /> {Object.hasOwn(contact, "email") ? `${contact.email}` : 'Empty' }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-1/2 text-[13px] leading-[1.5em] align-top px-[10px] py-[8px] [word-wrap:break-word] w-[33%]" colSpan={3}>
                                            <strong className="font-semibold">Obs:</strong><br /> {Object.hasOwn(contact, "obs") ? `${contact.obs}` : 'Empty' }
                                            </td>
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