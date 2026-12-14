'use client';

import { useState, useEffect, useRef} from "react";
import axios from "axios";


function SelectGH({obj, handleChange}){
    
    const [opcoes, setOpcoes] = useState([]);

    const initialized = useRef(false) // to render only once

    //fetch grupos
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            const fetchGrupos = async () => {
                try {
                    const response = await axios.get(`/api/groups/`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const grupos = response.data.response;
                        
                        // why did i do this like this?
                        grupos.forEach(grupo => {
                            setOpcoes(o => [...o, grupo])
                        });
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
            fetchGrupos();
        }
    }, [])

    return(
        <>
            <label>Grupo Hoteleiro</label>
            <select 
            id="grupoHtl" 
            className="form-group" 
            value={obj.group} 
            onChange={handleChange}
            name="group">
                <option value="">Selecione uma opção</option>
                {opcoes.map(opcao => (
                    <option key={opcao.id} value={opcao.id}>
                        {opcao.name}
                    </option>
                ))}
            </select>
        </>
    )
    
}
export default SelectGH;