'use client';
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { IconContext } from "react-icons";
import { RiArrowGoBackFill } from "react-icons/ri";
import { IoCog } from "react-icons/io5";
import { FaEye, FaEdit } from "react-icons/fa";
import { MdDelete, MdOutlineCancel } from "react-icons/md";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdCheckmarkCircle } from "react-icons/io";
import ActiveButtonGroupFilter from "@/components/ActiveButtonGroupFilter";
import ConfirmInactivationModal from "@/components/ConfirmInactivationModal";
import CreateButton from "@/components/CreateButton";
import Pagination from "@/components/Pagination";


export default function BackOffice() {

    const[groups, setGroups]=useState([]);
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
    
    //route
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch all groups
            const fetchGroups = async () => {
                try {
                    const response = await axios.get(`/api/groups/filter`,
                        {
                            params:{
                                skip:skip,
                                take:take,
                            }
                        }
                    );

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const groups = response.data.response;
                        setGroups(groups);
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

            const fetchGroupCount = async () => {
                try {
                    const response = await axios.get(`/api/counter/`,
                        {
                            params:
                            {
                                counterName:'groupN'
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
                        "Erro ao buscar numero de grupos:",
                        error.response ? error.response.data : error.message
                    );
                }
            }
            fetchGroups();
            fetchGroupCount();
        }
    }, [])

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const response = await axios.get(`/api/groups/filter`,
                    {
                        params:{
                            skip:(currentPage-1)*take,
                            take:take,
                        }
                    }
                );
                // Verifique se a resposta contém os dados esperados
                if (response.data?.response?.length > 0) {
                    const groups = response.data.response;
                    setGroups(groups);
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
        fetchGroups();
    },[currentPage])

    function handleSearch(event) {
        event.preventDefault();

        const filterGroups = async () => {
            try {
                const response = await axios.get(
                    "/api/groups/filter",
                    {
                        params:{
                            selectedField:selectedField,
                            inputField:inputField,
                            operator:operator,
                            skip:skip,
                            take:take,
                            isActive:isActive,
                        }
                    }
                );
                const n = response.data.count;
                //console.log("Response: ",response.data.response);
                setCounter(n);
                setPages(Math.ceil(n/take));
                setGroups(response.data.response);
                //console.log("Response: ",response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        filterGroups();
    }

    function handleInactivateObj(obj) {
        setObjToDeactivate(obj);
        setIsOpen(true);
    }
    
    return(
        <>
        <div className="bg-[#eaecf1] min-h-dvh"> {/* backoffice */}
            <div className="mx-[10%] mb-0"> {/* main */}
                <div className="bg-[#eaecf1] pt-[25px] pb-[15px] sticky top-0">
                    {/* Title */}
                    <div className="flex flex-row gap-[15px] mb-[10px]">
                        <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-full hover:scale-110 cursor-pointer" 
                            type="button" onClick={() => router.push(`/backoffice/`)}>
                                <RiArrowGoBackFill /> Voltar
                            </button>
                        </div>
                        <div className="py-[5px] px-[20px] text-[24px] font-normal leading-[1.3]">Grupos Hoteleiros</div>
                        <CreateButton name={'Grupo'} path={`/backoffice/group/create`}/>
                    </div>
                    {/* Filter */}
                    <div className="flex items-center gap-2 justify-end">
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
                            <option value="">Todos os grupos</option>
                            <option value="name">Nome do grupo</option>
                            <option value="phone">Tel. do grupo</option>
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
                    <table className="w-full border border-solid border-[#c3c4c7] bg-[#fff] ">
                        <thead className="">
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
                        <tbody className="">
                            {groups.map((group) => (
                                <tr key={group.id} className="even:bg-[#f6f7f7] odd:bg-white">
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{group.name}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{group.phone}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{group.locality}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{
                                        (group.contacts === undefined || group.contacts.length == 0) ? <p>sem responsável</p> : <p>{group.contacts[0].name}</p>
                                    }</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">{group.contacts[0]?.phone}</td>
                                    <td className="text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">
                                        {group.active == true ? <IoMdCheckmarkCircle size={19.5} color='#289e0d'/> 
                                        : group.active == false ? <MdOutlineCancel size={19.5} color='#f22727'/> //#50575e->grey
                                        : 'Null'}
                                    </td>
                                    <td className="flex flex-row gap-[15px] text-[13px] leading-[1.5em] text-[#50575e] px-2.5 py-2">
                                        <button type="button" onClick={() => router.push(`group/${group.id}`)}> {/* needs to be ` not ' ## also /group=backoffice/group*/}
                                            <IconContext.Provider value={{ className: 'hover:fill-gray-500 hover:scale-125 cursor-pointer'}}>
                                                <FaEye size={19.5}/>
                                            </IconContext.Provider>
                                        </button>
                                        <button type="button" onClick={() => router.push(`group/${group.id}/edit`)}>
                                            <IconContext.Provider value={{ className: 'hover:fill-green-500 hover:scale-125 cursor-pointer'}}>
                                                <FaEdit size={19.5}/>
                                            </IconContext.Provider>
                                        </button>
                                        <button type="button" onClick={() => handleInactivateObj(group)}>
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
                obj={objToDeactivate} objType={'grupo'} 
                setObjToDeactivate={setObjToDeactivate}/>
            </div>
        </div>
        </>
    );
}