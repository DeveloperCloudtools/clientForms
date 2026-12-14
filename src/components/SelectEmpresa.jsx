'use client';

import axios from "axios";
import { useState, useEffect, useRef} from "react";

function SelectEmpresa({obj, handleChange}){

    const [options, setOptions] = useState([]);

    const initialized = useRef(false) // to render only once

    //fetch companies
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            const fetchCompanies = async () => {
            try {
                const response = await axios.get(`/api/companies/`);

                // Verifique se a resposta contém os dados esperados
                if (response.data?.response?.length > 0) {
                    const companies = response.data.response;
                    
                    companies.forEach(company => {
                        setOptions(o => [...o, company])
                    });
                    //console.log(options);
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

        fetchCompanies();
        }
    }, [])

    return(
        <>
            <label>Empresa</label>
            <select 
            id="grupoHtl" 
            className="form-group" 
            value={obj.company} 
            onChange={handleChange} 
            name="company" >
                <option value="">Selecione uma opção</option>
                {options.map(option => (
                    <option key={option.id} value={option.id}>
                        {option.name}
                    </option>
                ))}
            </select>
        </>
    )
    
}
export default SelectEmpresa;