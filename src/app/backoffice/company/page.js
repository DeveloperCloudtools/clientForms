'use client';
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import Pagination from "@/components/Pagination";
import { IoCog } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import ActiveButtonGroupFilter from "@/components/ActiveButtonGroupFilter";
import ConfirmInactivationModal from "@/components/ConfirmInactivationModal";
import { IconContext } from "react-icons";
import CreateButton from "@/components/CreateButton";
import { RiArrowGoBackFill } from "react-icons/ri";

export default function BackOffice() {

    const[companies, setCompanies]=useState([]);
    const[selectedField, setSelectedField]=useState("");
    const[inputField, setInputField]=useState("");
    const[operator, setOperator]=useState("contains");
    const[skip, setSkip]=useState(0);
    const[take, setTake]=useState(15);
    const[counter, setCounter]=useState(0);
    const[pages, setPages]=useState(0);
    const[currentPage,setCurrentPage]=useState(1);
    const[isActive, setIsActive]=useState(null);
    //modal
    const [isOpen, setIsOpen] = useState(false);
    const [objToDeactivate, setObjToDeactivate]=useState(null);
    //other 
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch all companies
            const fetchCompanies = async () => {
                try {
                    const response = await axios.get(`/api/companies/filter`,
                        {
                            params:{
                                skip:skip,
                                take:take,
                            }
                        }
                    );

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const companies = response.data.response;
                        setCompanies(companies);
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

            const fetchCompanyCount = async () => {
                try {
                    const response = await axios.get(`/api/counter/`,
                        {
                            params:
                            {
                                counterName:'companyN'
                            }
                        }
                    );

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const n = response.data.response[0].count;
                        
                        setCounter(n);
                        setPages(Math.ceil(n/take));
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar numero de empresas:",
                        error.response ? error.response.data : error.message
                    );
                }
            }
            fetchCompanies();
            fetchCompanyCount();
        }
    }, [])

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const response = await axios.get(`/api/companies/filter`,
                    {
                        params:{
                            skip:(currentPage-1)*take,
                            take:take,
                            selectedField:selectedField,
                            inputField:inputField,
                            operator:operator,
                            isActive:isActive,
                        }
                    }
                );
                // Verifique se a resposta contém os dados esperados
                if (response.data?.response?.length > 0) {
                    const companies = response.data.response;
                    console.log(companies);
                    
                    setCompanies(companies);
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
    },[currentPage])

    function handleSearch(event) {
        event.preventDefault();

        const filterCompanies = async () => {
            try {
                const response = await axios.get(
                    "/api/companies/filter",
                    {
                        params:{
                            selectedField:selectedField,
                            inputField:inputField,
                            operator:operator,
                            skip:(currentPage-1)*take,
                            take:take,
                            isActive:isActive,
                        }
                    }
                );
                const n = response.data.count;
                //console.log("Response: ",response.data.response);
                setCounter(n);
                setPages(Math.ceil(n/take));
                console.log("M: ",n);
                console.log("Take: ",take);
                console.log("Math: ",Math.ceil(n/take));
                
                setCompanies(response.data.response);
                //console.log("Response: ",response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        filterCompanies();
    }

    function handleInactivateObj(obj) {
        setObjToDeactivate(obj);
        setIsOpen(true);
    }
    
    return(
        <>
        <div className="bg-[#eaecf1] min-h-dvh">
            <div className="mx-[10%] mb-0 relative">
                <div className="bg-[#eaecf1] pt-[25px] pb-[15px] sticky top-0">
                    {/* Title */}
                    <div className="flex flex-row gap-[15px] mb-[10px]">
                        <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-full hover:scale-110 cursor-pointer" 
                            type="button" onClick={() => router.push(`/backoffice/`)}>
                                <RiArrowGoBackFill /> Voltar
                            </button>
                        </div>
                        <div className="py-[5px] px-[20px] text-[24px] font-normal leading-[1.3]">Empresas</div>
                        <CreateButton name={'Empresa'} path={`/backoffice/company/create`}/>
                    </div>
                    <div className="flex items-center gap-2 justify-end mb-[15px]">
                        <div >
                            <ActiveButtonGroupFilter isActive={isActive} setIsActive={setIsActive}/>
                        </div>
                        <select 
                        className="text-sm leading-[2.71428571] text-[#1e1e1e] 
                        shadow-none cursor-pointer 
                        min-h-[40px] max-w-[25rem] 
                        bg-auto bg-[16px_16px] bg-[#fff] 
                        border rounded-sm border-[#949494] border-solid 
                        mx-px my-0 pl-3 pr-6 py-0" 
                        value={selectedField} 
                        onChange={(event) => setSelectedField(event.target.value)}>
                            <option value="">Todos as empresas</option>
                            <option value="name">Nome da empresa</option>
                            <option value="phone">Tel. da empresa</option>
                            <option value="locality">Localidade</option>
                        </select>
                        <select 
                        className="text-sm leading-[2.71428571] text-[#1e1e1e] 
                        shadow-none cursor-pointer 
                        min-h-[40px] max-w-[25rem] 
                        bg-auto bg-[16px_16px] bg-[#fff] 
                        border rounded-sm border-[#949494] border-solid 
                        mx-px my-0 pl-3 pr-6 py-0"  
                        value={operator}
                        onChange={(event) => setOperator(event.target.value)}>
                            <option value="contains">contains</option>
                            <option value="notContains">does not contain</option>
                            <option value="equals">is</option>
                            <option value="notEquals">is not</option>
                            <option value="isEmpty">is empty</option>
                            <option value="isNotEmpty">is not empty</option>
                        </select>
                        <input 
                        className="w-[300px] min-h-[40px] bg-white 
                        shadow-[0_0_0_transparent] 
                        border rounded-sm border-solid border-[#949494] 
                        text-[#1e1e1e] text-sm 
                        mx-px my-0 px-3 py-0"
                        type="search" 
                        name="search" 
                        value={inputField}
                        placeholder="Pesquisar..." 
                        onChange={(event) => (setInputField(event.target.value))}
                        ></input>
                        <button 
                        className="flex min-h-[40px] min-w-[40px] items-center justify-center bg-white 
                        shadow-[0_0_0_transparent] 
                        border rounded-sm border-solid border-[#949494]" 
                        type="button" 
                        onClick={handleSearch}>
                            <FaMagnifyingGlass />
                        </button>
                    </div>
                </div>
                {/* Table */}
                <div className="w-full">
                    <table className="w-full border border-solid border-[#c3c4c7] bg-[#fff]">
                        <thead>
                            <tr>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Nome Grupo</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Tel. grupo</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Localidade</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Responsável</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Tel. responsável</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                >Ativa</th>
                                <th className="text-sm leading-[1.4em] font-thin text-left 
                                px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                ><IoCog size={19}/></th>
                            </tr>
                        </thead>
                        <tbody>
                            {companies.map((company) => (
                                <tr key={company.id} className="even:bg-[#f6f7f7] odd:bg-white">
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{company.name}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{company.phone}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{company.locality}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{
                                        (company.contacts === undefined || company.contacts.length == 0) ? <p>sem responsável</p> : <p>{company.contacts[0].name}</p>
                                    }</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{company.contacts[0]?.phone}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">
                                        {company.active == true ? <IoMdCheckmarkCircle size={19.5} color='#289e0d'/> 
                                        : company.active == false ? <MdOutlineCancel size={19.5} color='#f22727'/> //#50575e->grey
                                        : 'Null'}
                                    </td>
                                    <td className="flex flex-row gap-[15px] text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">
                                        <button type="button" onClick={() => router.push(`company/${company.id}`)}> {/* needs to be ` not ' ## also /group=backoffice/group*/}
                                            <IconContext.Provider value={{ className: 'hover:fill-gray-500 hover:scale-125 cursor-pointer'}}>
                                                <FaEye size={19.5}/>
                                            </IconContext.Provider>
                                        </button>
                                        <button type="button" onClick={() => router.push(`company/${company.id}/edit`)}>
                                            <IconContext.Provider value={{ className: 'hover:fill-green-500 hover:scale-125 cursor-pointer'}}>
                                                <FaEdit size={19.5}/>
                                            </IconContext.Provider>
                                        </button>
                                        <button type="button" onClick={() => handleInactivateObj(company)}>
                                            <IconContext.Provider value={{ className: 'hover:fill-red-500 hover:scale-125 cursor-pointer'}}>
                                                <MdDelete size={19.5}/>
                                            </IconContext.Provider>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                <Pagination counter={counter} currentPage={currentPage} pages={pages} setCurrentPage={setCurrentPage}/>
                {/* 'Delete modal' */}
                <ConfirmInactivationModal 
                isOpen={isOpen} setIsOpen={setIsOpen} 
                obj={objToDeactivate} objType={'empresa'} 
                setObjToDeactivate={setObjToDeactivate}/>
            </div>
        </div>
        </>
    );
}