
'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import axios from "axios";


export default function Test() {

    const initialized = useRef(false) // to render only once
    
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            const fetchCompanies = async () => {
                try {
                    const response = await axios.get(`/api/migration/company`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const companies = response.data.response;
                        console.log(companies);
                        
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
            fetchCompanies();
        }
    }, [])

}