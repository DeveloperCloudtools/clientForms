'use client';
import { useState, useEffect, useRef, use } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { RiArrowGoBackFill } from "react-icons/ri";
import SaveChangesButton from '@/components/SaveChangesButton';

import {
  Autocomplete,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  Surface,
  useFilter,
} from "@heroui/react";
import ToPreviousPageModal from "@/components/ToPreviousPageModal";

export default function BackOffice({params}) {

    const { id } = use(params);
    const [property, setProperty]=useState({
        name:"",
        type:"",
        rnet:"",
        nif:"",
        address:"",
        country:"",
        locality:"",
        postalCode:"",
        email:"",
        distance:"",
        website:"",
        phone:"",
        totalBedrooms:0,
        rating:0,
        totalOutlets:0,
        obs:"",
        active:false,
        contacts:[],
    });
    const [contacts, setContacts]=useState([]);
    const [newContact, setNewContact]=useState({
        description:"",
        name:"",
        email:"",
        phone:"",
        obs:""
    });
    // list of all groups to display in select
    const [groupOptions, setGroupOptions] = useState([]);
    const [companyOptions, setCompanyOptions]=useState([]);

    // selected obj in select
    const [selectedGroupKey, setSelectedGroupKey] = useState(null);
    const [selectedCompanyKey, setSelectedCompanyKey] = useState(null);
    const [selectedGroupConnKey, setSelectedGroupConnKey] = useState(null);
    const [selectedCompanyConnKey, setSelectedCompanyConnKey] = useState(null);

    const [initialGroupKey, setInitialGroupKey] = useState(null);
    const [initialCompanyKey, setInitialCompanyKey] = useState(null);
    const [initialGroupConnKey, setInitialGroupConnKey]=useState(null);
    const [initialCompanyConnKey, setInitialCompanyConnKey]=useState(null);
    // filter used in select
    const {contains} = useFilter({sensitivity: "base"});

    const [pendingGroups, setPendingGroups]=useState([]); // connections
    const [pendingCompanies, setPendingCompanies]=useState([]); // connections
    const [deniedGroupKeys, setDeniedGroupKeys]=useState([]); // group keys
    const [deniedCompanyKeys, setDeniedCompanyKeys]=useState([]); // company keys
    const [approvedGroups, setApprovedGroups]=useState([]); // connections
    const [approvedCompanies, setApprovedCompanies]=useState([]); // connections

    //modal
    const [isOpenModalToPreviousPage, setIsOpenModalToPreviousPage]=useState(false);
    const previousPage=`/backoffice/property`;

    const router = useRouter();
    const initialized = useRef(false) // to render only once
    const changedProperty = useRef(false)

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
                        setProperty(property);
                        setContacts(property.contacts);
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

            // fetch associated group
            const fetchPropertyGroup = async () => {
                try {
                    const response = await axios.get(`/api/properties/${id}/relatedGroup`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data.group !== null) { // what should this be like
                        
                        const group = response.data.group;
                        const conn = response.data.conn;
                        
                        setSelectedGroupKey(group.id);
                        setInitialGroupKey(group.id);
                        setInitialGroupConnKey(conn.id);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar grupos associados:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchPropertyGroup();

            // fetch associated company
            const fetchPropertyCompany = async () => {
                try {
                    const response = await axios.get(`/api/properties/${id}/relatedCompany`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data.company !== null) { // what should this be like
                        
                        const company = response.data.company;
                        const conn = response.data.conn;

                        setSelectedCompanyKey(company.id);
                        setInitialCompanyKey(company.id);
                        setInitialCompanyConnKey(conn.id);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar empresas associadas:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchPropertyCompany();

            const fetchGrupos = async () => {
                try {
                    const response = await axios.get(`/api/groups/`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const groups = response.data.response;
                        
                        setGroupOptions(groups);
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

            const fetchCompanies = async () => {
                try {
                    const response = await axios.get(`/api/companies/`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const companies = response.data.response;
                        
                        setCompanyOptions(companies);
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

            const fetchPendingGrupos = async () => {
                try {
                    const response = await axios.get(`/api/groupProperty/pending/`,
                        {
                            params:{
                            propertyID:id,
                        },
                    });
                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const pendingGroups = response.data.response;
                        setPendingGroups(pendingGroups);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar conexões:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchPendingGrupos();

            const fetchPendingCompanies = async () => {
                try {
                    const response = await axios.get(`/api/companyProperty/pending/`,
                        {
                            params:{
                            propertyID:id,
                        },
                    });
                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const pendingCompanies = response.data.response;
                        
                        setPendingCompanies(pendingCompanies);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar conexões:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchPendingCompanies();
        }
    }, [])

    // to be used in case theres a need to add contacts maybe
    useEffect(() => {
        setProperty({...property, contacts:contacts})
    }, [contacts])
    
    function handleChange(event) {
        changedProperty.current = true
        let { name, value } = event.target;

        // probably an easier way to do this
        if (name.startsWith('contacts')) {
            name = name.split(".");
            let i = parseInt(name[1]);
            name = name[2];

            setProperty({...property, contacts:(
                contacts.map((contact,index) => {
                    if (index == i) {
                        // Create a *new* object with changes
                        return { ...contact, [name]: value };
                    } else {
                        // No changes
                        return contact;
                    }
                })
            )});
        } else {
            setProperty(prev => ({
                ...prev,
                [name]: (name === "totalBedrooms") || (name === "rating") || (name === "totalOutlets") ? parseInt(value) 
                : (name == 'active') ? event.target.checked
                : value
            }));
        }
    }

    function handleAssociatedGroup(id){
        setSelectedGroupKey(id);
        setSelectedGroupConnKey(null);
    }

    function handleAssociatedCompany(id){
        setSelectedCompanyKey(id);
        setSelectedCompanyConnKey(null);
    }

    function addContact() {
        // nao permitir a introducao de um contacto vazio
        if (newContact.description=="" && newContact.name=="" && newContact.phone=="" && newContact.email=="" && newContact.obs=="") {
            alert("Obrigatório preencher pelo menos um campo.")
        } else{
            setContacts(c => [...c, newContact]);

            //clear fields
            setNewContact({
                description:"",
                name:"",
                email:"",
                phone:"",
                obs:""
            })
        }
    }

    function handleContactChange(event) {
        let { name, value } = event.target;
        
        setNewContact(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (event) =>{
        event.preventDefault();

        //updateProperty();
        //updateCompanyConn();
        //updateGroupConn();
        //updateDenniedConn();
        
        const updateProperty = async () => {
            try {
                const response = await axios.patch(`/api/properties/${id}`,
                    {
                        obj:property,
                    }
                );
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        const updateConnGroup = async (id, active, status) => {
            try {
                const updateConn = await axios.patch(`/api/groupProperty/`,
                    {
                        id:id,
                        active:active,
                        status:status,
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        }
        const updateConnCompany = async (id, active, status) => {
            try {
                const updateConn = await axios.patch(`/api/companyProperty/`,
                    {
                        id:id,
                        active:active,
                        status:status,
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        }
        
        // update conn to active and APPROVED and
        // update old conn to not active and DELETED
        const updateOldGroupConn = async () => {
            try {
                // previous field becomes deleted
                if (initialGroupConnKey != null) {
                    const deleteConn = await axios.patch(`/api/groupProperty/`,
                        {
                            id:initialGroupConnKey,
                            active:false,
                            status:'DELETED',
                        }
                    );
                }
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        const updateOldCompanyConn = async () => {
            try {
                // previous field becomes deleted
                if (initialCompanyConnKey != null) {
                    const deleteConn = await axios.patch(`/api/companyProperty/`,
                        {
                            id:initialCompanyConnKey,
                            active:false,
                            status:'DELETED',
                        }
                    );
                }
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        
        // change status field from pending to denied
        const updateDenniedGroupConn = async (connID) => {
            try {
                const response = await axios.patch(`/api/groupProperty/`,
                    {
                        id:connID,
                        status:'DENIED',
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        const updateDenniedCompanyConn = async (connID) => {
            try {
                const response = await axios.patch(`/api/companyProperty/`,
                    {
                        id:connID,
                        status:'DENIED',
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

        // new groupProperty conn
        const insertNewGroupConn = async () => {
            try {
                const response = await axios.post(`/api/groupProperty/`,
                    {
                        groupID:selectedGroupKey,
                        propertyID:parseInt(id),
                        status:'APPROVED',
                        active:true,
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        // new companyProperty conn
        const insertNewCompanyConn = async () => {
            try {
                const response = await axios.post(`/api/companyProperty/`,
                    {
                        companyID:selectedCompanyKey,
                        propertyID:parseInt(id),
                        status:'APPROVED',
                        active:true,
                    }
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

        // update property if changes
        if (changedProperty.current==true) {
            updateProperty();
        }

        // update dennied connections
        deniedGroupKeys.forEach(key => {
            updateDenniedGroupConn(key);
        });
        console.log("deniedCompanyKeys: ", deniedCompanyKeys);
        deniedCompanyKeys.forEach(key => {
            updateDenniedCompanyConn(key);
        });
        
        // handle group conns
        if (selectedGroupKey==null) {
            if (initialGroupKey!= null) {
                updateOldGroupConn();
            }
        }
        if (selectedGroupKey!=null) {
            if (initialGroupKey==null) {
                // this means the user did not choose from possible pending connections
                // instead it chose to associate a group directly
                if (selectedGroupConnKey==null) {
                    let match = false;
                    // does it ever do this?
                    approvedGroups.map( (conn) => {
                        if (selectedGroupKey == conn.group.id) {
                            console.log("conn.group.id 1: ",conn.group.id);
                            // update to active/approved
                            updateConnGroup(selectedGroupKey, true, 'APPROVED');
                            match = true;
                        } else {
                            // update to non active/denied
                            updateConnGroup(selectedGroupKey, false, 'DENIED');
                        }
                    })
                    if (match == false) {
                        // insert new conn
                        insertNewGroupConn();
                    }
                } else {
                    approvedGroups.map( (conn) => {
                        if (selectedGroupKey == conn.group.id) {
                            // update to active/approved
                            updateConnGroup(conn.id, true, 'APPROVED');
                        } else {
                            // update to non active/denied
                            updateConnGroup(conn.id, false, 'DENIED');
                        }
                    })
                }
            } else if (initialGroupKey != selectedGroupKey) {
                // update initial conn to non active/deleted
                updateConnGroup(initialGroupConnKey, false, 'DELETED');

                if (selectedGroupConnKey==null) {
                    let match = false;
                    approvedGroups.map( (conn) => {
                        if (selectedGroupKey == conn.group.id) {
                            // update to active/approved
                            updateConnGroup(conn.id, true, 'APPROVED');
                            match = true;
                        } else {
                            // update to non active/denied
                            updateConnGroup(conn.id, false, 'DENIED');
                        }
                    })
                    if (match == false) {
                        // insert new conn
                        insertNewGroupConn();
                    }
                } else {
                    approvedGroups.map( (conn) => {
                        if (selectedGroupKey == conn.group.id) {
                            // update to active/approved
                            updateConnGroup(conn.id, true, 'APPROVED');
                        } else {
                            // update to non active/denied
                            updateConnGroup(conn.id, false, 'DENIED');
                        }
                    })
                }
            }
        }

        // handle company conns
        if (selectedCompanyKey==null) {
            if (initialCompanyKey!= null) {
                updateOldCompanyConn();
            }
        }
        if (selectedCompanyKey!=null) {
            if (initialCompanyKey==null) {
                // this means the user did not choose from possible pending connections
                // instead it chose to associate a company directly
                if (selectedCompanyConnKey==null) {
                    let match = false;
                    // does it ever do this?
                    approvedCompanies.map( (conn) => {
                        if (selectedCompanyKey == conn.company.id) {
                            // update to active/approved
                            updateConnCompany(selectedCompanyKey, true, 'APPROVED');
                            match = true;
                        } else {
                            // update to non active/denied
                            updateConnCompany(selectedCompanyKey, false, 'DENIED');
                        }
                    })
                    if (match == false) {
                        // insert new conn
                        insertNewCompanyConn();
                    }
                } else {
                    approvedCompanies.map( (conn) => {
                        if (selectedCompanyKey == conn.company.id) {
                            // update to active/approved
                            updateConnCompany(conn.id, true, 'APPROVED');
                        } else {
                            // update to non active/denied
                            updateConnCompany(conn.id, false, 'DENIED');
                        }
                    })
                }
            } else if (initialCompanyKey != selectedCompanyKey) {
                // update initial conn to non active/deleted
                updateConnCompany(initialCompanyConnKey, false, 'DELETED');

                if (selectedCompanyConnKey==null) {
                    let match = false;
                    approvedCompanies.map( (conn) => {
                        if (selectedCompanyKey == conn.company.id) {
                            // update to active/approved
                            updateConnCompany(conn.id, true, 'APPROVED');
                            match = true;
                        } else {
                            // update to non active/denied
                            updateConnCompany(conn.id, false, 'DENIED');
                        }
                    })
                    if (match == false) {
                        // insert new conn
                        insertNewCompanyConn();
                    }
                } else {
                    approvedCompanies.map( (conn) => {
                        if (selectedCompanyKey == conn.company.id) {
                            // update to active/approved
                            updateConnCompany(conn.id, true, 'APPROVED');
                        } else {
                            // update to non active/denied
                            updateConnCompany(conn.id, false, 'DENIED');
                        }
                    })
                }
            }
        }
    }
    // end of submit

    function handleGroupDenial(e, connID) {
        e.preventDefault();
        // add to denied group keys
        setDeniedGroupKeys(d => [...d, pendingGroups.filter((element) => connID == element.id)[0].id]);
        // remove from pending
        setPendingGroups(pendingGroups.filter((element) => connID !== element.id));
    }

    function handleCompanyDenial(e, connID) {
        e.preventDefault();
        // add to denied group keys
        setDeniedCompanyKeys(d => [...d, pendingCompanies.filter((element) => connID == element.id)[0].id]);
        // remove from pending
        setPendingCompanies(pendingCompanies.filter((element) => connID !== element.id));
    }

    function handleGroupApproval(conn, groupID) {
        // remove from pending
        setPendingGroups(pendingGroups.filter((element) => conn.id !== element.id));
        //add to approved
        setApprovedGroups(a => [...a, conn]);
        // change selected group
        setSelectedGroupKey(groupID);
        // change selected conn
        setSelectedGroupConnKey(conn.id);
    }

    function handleCompanyApproval(conn, companyID) {
        // remove from pending
        setPendingCompanies(pendingCompanies.filter((element) => conn.id !== element.id));
        //add to approved
        setApprovedCompanies(a => [...a, conn]);
        // change selected company
        setSelectedCompanyKey(companyID);
        // change selected conn
        setSelectedCompanyConnKey(conn.id);
    }

    function exitPage() {
        if (pendingGroups.length>0 || pendingCompanies.length>0) {
            setIsOpenModalToPreviousPage(true);
        } else {
            router.push(previousPage)
        }
    }

    return(
        <>
            <div className="bg-[#eaecf1] min-h-dvh">
                <div className="ml-[10%] mr-[10%] flex flex-col gap-[15px]">
                    <div className="bg-[#eaecf1] pt-[25px] pb-[15px] sticky top-0 z-10">
                        {/* Title */}
                        <div className="flex flex-row gap-[15px] mb-[10px]">
                            <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                                <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-full hover:scale-110 cursor-pointer" 
                                type="button" onClick={() => exitPage()}>
                                    <RiArrowGoBackFill /> Voltar
                                </button>
                            </div>
                            <ToPreviousPageModal isOpen={isOpenModalToPreviousPage} setIsOpen={setIsOpenModalToPreviousPage} previousPage={previousPage}/>
                            <div className="py-[5px] px-[20px] text-[24px] font-normal leading-[1.3]">Editar Propriedade</div>
                            <SaveChangesButton handleSubmit={handleSubmit}/>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[15px] mb-[50px]">
                        {/* property details */}
                        <div className="grid grid-cols-[1fr_1fr] w-full gap-x-2.5 border-[1] border-solid border-black">
                            {/* property details title */}
                            <div className="flex flex-row bg-[#dadada] col-[span_2] items-center m-0">
                                <div className="align-top px-2.5 py-2 border-0 border-solid
                                text-lg leading-[1.5em] indent-[0] word-wrap: break-word "
                                >Modifique os valores para editar</div>
                                <label className="[max-height:inherit] text-center flex-row items-center ml-auto flex"
                                >Ativo
                                    <div className="flex mx-[10px] my-[5px] items-center">
                                        <input 
                                        className="text-[#1e1e1e] [word-wrap:break-word] bg-[#fff] border-[1px] border-solid border-[#949494] rounded-[2px] w-full min-h-[40px] mx-px my-[0] px-[12px] py-[0] text-[14px] leading-[1.5em] [box-shadow:0_0_#0000]" 
                                        type="checkbox"  
                                        name="active" 
                                        onChange={handleChange} 
                                        checked={property.active}
                                        ></input>
                                    </div>
                                </label>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Nome:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="name" value={property.name} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Tipo de empreendimento:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="type" value={property.type} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">RNET/RNAT:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="rnet" value={property.rnet} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">NIF:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="nif" value={property.nif} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Morada:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="address" value={property.address} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">País:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="country" value={property.country} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Localidade:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="locality" value={property.locality} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Código Postal:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="postalCode" value={property.postalCode} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Deslocação - kms:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="distance" value={property.distance} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Email do grupo:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="email" name="email" value={property.email} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Website:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="url" name="website" value={property.website} onChange={handleChange}></input>
                            </div>
                            <div className="input-field mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Telefone:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="phone" value={property.phone} onChange={handleChange}></input>
                            </div>
                            <div className="mx-2.5 my-[5px]">
                                <Surface className="w-full p-0 m-auto bg-transparent">
                                    <Autocomplete 
                                        isDisabled={pendingGroups.length == 0 ? false : true}
                                        fullWidth 
                                        placeholder="Selecione um grupo" 
                                        selectionMode="single" 
                                        value={selectedGroupKey == null ? null : selectedGroupKey} 
                                        variant="secondary" 
                                        onChange={handleAssociatedGroup} 
                                    >
                                        <Label className="font-semibold pl-[2px]">Grupo Hoteleiro:</Label>
                                        <Autocomplete.Trigger className="bg-white border-[#949494] border-1 rounded-[2px] min-h-[40px]">
                                            <Autocomplete.Value className="content-center"/>
                                            {selectedGroupKey != null ? <Autocomplete.ClearButton/> : null}
                                            <Autocomplete.Indicator />
                                        </Autocomplete.Trigger>
                                        <Autocomplete.Popover>
                                            <Autocomplete.Filter filter={contains}>
                                                <SearchField autoFocus aria-label="Procurar grupos" name="search" variant="secondary">
                                                    <SearchField.Group>
                                                        <SearchField.SearchIcon />
                                                        <SearchField.Input placeholder="Procurar grupos..." />
                                                        <SearchField.ClearButton />
                                                    </SearchField.Group>
                                                </SearchField>
                                                <ListBox renderEmptyState={() => <EmptyState>Sem resultados</EmptyState>}>
                                                {groupOptions.map((item) => (
                                                    <ListBox.Item key={item.id} id={item.id} textValue={item.name}>
                                                        {item.name}
                                                        <ListBox.ItemIndicator />
                                                    </ListBox.Item>
                                                ))}
                                                </ListBox>
                                            </Autocomplete.Filter>
                                        </Autocomplete.Popover>
                                    </Autocomplete>
                                </Surface>
                            </div>
                            <div className="mx-2.5 my-[5px]">
                                <Surface className="w-full p-0 m-auto bg-transparent">
                                    <Autocomplete
                                        isDisabled={pendingCompanies.length == 0 ? false : true}
                                        fullWidth
                                        placeholder="Selecione uma empresa"
                                        selectionMode="single"
                                        value={selectedCompanyKey == null ? null : selectedCompanyKey}
                                        variant="secondary"
                                        onChange={handleAssociatedCompany}
                                    >
                                        <Label className="font-semibold pl-[2px]">Empresa:</Label>
                                        <Autocomplete.Trigger className="bg-white border-[#949494] border-1 rounded-[2px] min-h-[40px]">
                                            <Autocomplete.Value className="content-center"/>
                                            {selectedCompanyKey != null ? <Autocomplete.ClearButton/> : null}
                                            <Autocomplete.Indicator />
                                        </Autocomplete.Trigger>
                                        <Autocomplete.Popover>
                                            <Autocomplete.Filter filter={contains}>
                                                <SearchField autoFocus aria-label="Procurar empresas" name="search" variant="secondary">
                                                    <SearchField.Group>
                                                        <SearchField.SearchIcon />
                                                        <SearchField.Input placeholder="Procurar empresas..." />
                                                        <SearchField.ClearButton />
                                                    </SearchField.Group>
                                                </SearchField>
                                                <ListBox renderEmptyState={() => <EmptyState>Sem resultados</EmptyState>}>
                                                {companyOptions.map((item) => (
                                                    <ListBox.Item key={item.id} id={item.id} textValue={item.name}>
                                                        {item.name}
                                                        <ListBox.ItemIndicator />
                                                    </ListBox.Item>
                                                ))}
                                                </ListBox>
                                            </Autocomplete.Filter>
                                        </Autocomplete.Popover>
                                    </Autocomplete>
                                </Surface>
                            </div>
                            {/* pending group conns */}
                            <div className="mx-2.5 my-[5px]">
                                { pendingGroups.length === 0 ? <div>Sem conexões de grupos pendentes.</div> :
                                    <div className="flex flex-col gap-[3px]">
                                        <div>Conexões de grupos pendentes:</div>
                                        {
                                            pendingGroups.map((conn) => (
                                                <div key={conn.id} className="flex flex-row min-h-[40px] w-full 
                                                border bg-white rounded-sm border-solid border-[#949494] 
                                                text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                                mx-px my-0 px-3 py-0 shadow-[0_0_0_transparent] items-center">
                                                    <div>
                                                        {conn.group.name}
                                                    </div>
                                                    <div className="flex ml-auto gap-[1px]">
                                                        <button className="bg-green-100 hover:bg-green-200 px-[10px] py-[5px] rounded-sm"
                                                        onClick={() => handleGroupApproval(conn, conn.group.id)}>✅️ Approve</button>
                                                        <button className="bg-pink-100 hover:bg-pink-200 px-[10px] py-[5px] rounded-sm"
                                                        onClick={(e) => handleGroupDenial(e, conn.id)}>❌ Deny</button>
                                                    </div>
                                                </div>
                                            ))
                                        }
                                    </div>
                                }
                            </div>
                            {/* pending company conns */}
                            <div className="mx-2.5 my-[5px]">
                                { pendingCompanies.length === 0 ? <div>Sem conexões de empresas pendentes.</div> :
                                    <div className="flex flex-col gap-[3px]">
                                        <div>Conexões de empresas pendentes:</div>
                                        {
                                            pendingCompanies.map((conn) => (
                                                <div key={conn.id} className="flex flex-row min-h-[40px] w-full 
                                                border bg-white rounded-sm border-solid border-[#949494] 
                                                text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                                mx-px my-0 px-3 py-0 shadow-[0_0_0_transparent] items-center">
                                                    <div>
                                                        {conn.company.name}
                                                    </div>
                                                    <div className="flex ml-auto gap-[1px]">
                                                        <button className="bg-green-100 hover:bg-green-200 px-[10px] py-[5px] rounded-sm"
                                                        onClick={() => handleCompanyApproval(conn, conn.company.id)}>✅️ Approve</button>
                                                        <button className="bg-pink-100 hover:bg-pink-200 px-[10px] py-[5px] rounded-sm"
                                                        onClick={(e) => handleCompanyDenial(e, conn.id)}>❌ Deny</button>
                                                    </div>
                                                </div>
                                            ))
                                        }
                                    </div>
                                }
                            </div>
                        </div>
                        {/* Carcteristicas do hotel */}
                        <div className="grid grid-cols-[1fr_1fr_1fr] w-full gap-x-2.5 border-[1] border-black border-solid">
                            <div className="bg-[#dadada] col-[span_3] m-0">
                                <div 
                                className="align-top px-2.5 py-2 border-0 border-solid
                                text-lg leading-[1.5em] indent-[0] word-wrap: break-word "
                                >Caracteristicas do Hotel</div>
                            </div>
                            <div className="mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Total de quartos:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="number" name="totalBedrooms" value={property.totalBedrooms} onChange={handleChange}></input>
                            </div>
                            <div className="mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Classificação:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="rating" value={property.rating} onChange={handleChange}></input>
                            </div>
                            <div className="mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Total de outlets:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="number" name="totalOutlets" value={property.totalOutlets} onChange={handleChange}></input>
                            </div>
                            <div className="col-[span_3] mx-2.5 my-[5px]">
                                <strong className="font-semibold pl-0.5">Obs:</strong><br />
                                <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name="obs" value={property.obs} onChange={handleChange}></input>
                            </div>
                        </div>
                        {/* Contactos */}
                        {property.contacts.length === 0 ? <div>Sem contactos</div>
                        : property.contacts.map((contact, index) => (
                            <div key={index} 
                            className="grid grid-cols-[1fr_1fr] w-full gap-x-2.5 border-[1] border-black border-solid"
                            >
                                <div 
                                className="flex flex-row bg-[#dadada] col-[span_2] items-center m-0"
                                >
                                    <div 
                                    className="align-top px-2.5 py-2 border-0 border-solid
                                    text-lg leading-[1.5em] indent-[0] word-wrap: break-word "
                                    >Contacto {index+1}</div>
                                </div>
                                <div className="mx-2.5 my-[5px]">
                                    <strong className="font-semibold pl-0.5">Descrição:</strong>
                                    <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name={`contacts.${index}.description`} value={property.contacts[index].description} onChange={handleChange}></input>
                                </div>
                                <div className="mx-2.5 my-[5px]">
                                    <strong className="font-semibold pl-0.5">Nome:</strong>
                                    <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name={`contacts.${index}.name`} value={property.contacts[index].name} onChange={handleChange}></input>
                                </div>
                                <div className="mx-2.5 my-[5px]">
                                    <strong className="font-semibold pl-0.5">Telefone:</strong>
                                    <input  
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name={`contacts.${index}.phone`} value={property.contacts[index].phone} onChange={handleChange}></input>
                                </div>
                                <div className="mx-2.5 my-[5px]">
                                    <strong className="font-semibold pl-0.5">Email:</strong>
                                    <input 
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name={`contacts.${index}.email`} value={property.contacts[index].email} onChange={handleChange}></input>
                                </div>
                                <div className="col-[span_2] mx-2.5 my-[5px]">
                                    <strong className="font-semibold pl-0.5">Obs:</strong>
                                    <input 
                                    className="w-full min-h-[40px] shadow-[0_0_0_transparent]
                                    border bg-white rounded-sm border-solid border-[#949494] 
                                    text-[#1e1e1e] text-sm leading-[1.5em] word-wrap: break-word 
                                    mx-px my-0 px-3 py-0 " 
                                    type="text" name={`contacts.${index}.obs`} value={property.contacts[index].obs} onChange={handleChange}></input>
                                </div>
                            </div>
                        ))}
                        {/* add contacts */}
                        {property.contacts.length >= 5 ? <div>Não é possível adicionar mais contactos</div>
                        : 
                        <div>
                            <div className="grid w-full border border-solid border-black grid-cols-[1fr_1fr] gap-x-[10px]">
                                <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                    <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Novo Contacto</div>
                                    <div className="flex ml-auto mr-[10px] border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                                        <button className="flex flex-row h-full text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-115 " type="button"
                                        onClick={addContact}>
                                            ✚ Adicionar Contacto
                                        </button>
                                    </div>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Descrição:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name="description" value={newContact.description} onChange={handleContactChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Nome:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name="name" value={newContact.name} onChange={handleContactChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Telefone:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name="phone" value={newContact.phone} onChange={handleContactChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Email:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name="email" value={newContact.email} onChange={handleContactChange}></input>
                                </div>
                                <div className="col-[span_2] mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Obs:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name="obs" value={newContact.obs} onChange={handleContactChange}></input>
                                </div>
                            </div>
                        </div>
                        }
                    </div>
                </div>
            </div>
        </>
    );
}