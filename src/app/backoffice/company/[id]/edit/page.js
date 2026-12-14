'use client';
import { useState, useEffect, useRef, use } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { BsBuildingFillAdd } from "react-icons/bs";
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

export default function BackOffice({params}) {

    const { id } = use(params);
    const[company, setCompany]=useState({
        name:"",
        abbr:"",
        nif:"",
        address:"",
        country:"",
        locality:"",
        postalCode:"",
        email:"",
        distance:"",
        website:"",
        phone:"",
        active:false,
        contacts:[],
        properties:[],
    });
    const [newContact, setNewContact]=useState({
        description:"",
        name:"",
        email:"",
        phone:"",
        obs:""
    });
    
    const [contacts, setContacts]=useState(company.contacts);
    const [selectedPropertyKey, setSelectedPropertyKey]=useState(null);
    const [propertyOptions, setPropertyOptions]=useState([]);
    const [selectedPropertyList, setSelectedPropertyList]=useState([]);
    const {contains} = useFilter({sensitivity: "base"});
    const [existingConn, setExistingConn]=useState(false);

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
                    if (response.data.company !== null) { // what should this be like (null/undefined/idk)
                        
                        const company = response.data.company;
                        //console.log("Company: ",company);
                        setCompany(company);
                        company.companyProperties.forEach(element => {
                            setSelectedPropertyList(selectedPropertyList => [...selectedPropertyList, element.property]);
                        });
                        setContacts(company.contacts);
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

            const fetchAllProperties = async () => {
                try {
                    const response = await axios.get(`/api/properties`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data.response !== null) { // what should this be like
                        
                        const properties = response.data.response;
                        setPropertyOptions(properties);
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
            fetchAllProperties();
        }
    }, [])

    // to be used in case theres a need to add contacts maybe
    useEffect(() => {
        setCompany({...company, contacts:contacts})
    }, [contacts])

    useEffect(() => {
        if (selectedPropertyKey!=null) {
            checkConnFun();
        }
    }, [selectedPropertyKey])

    function handleChange(event) {
        let { name, value } = event.target;
        // console.log("Event: ",name);
        // console.log("Target: ",value);

        // probably an easier way to do this
        if (name.startsWith('contacts')) {
            name = name.split(".");
            let i = parseInt(name[1]);
            name = name[2];
            // theres probably a better way to do thiss
            setContacts(contacts => contacts.map((contact, index )=>{
                if(index == i)
                    //override [name]
                    return {...contact, [name]:value}

                return contact
            }))
        } else {
            setCompany(prev => ({
                ...prev,
                [name]: (name == 'active') ? event.target.checked
                : value
            }));
        }
    }

    function handleContactChange(event) {
        let { name, value } = event.target;
        
        setNewContact(prev => ({
            ...prev,
            [name]: value
        }));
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

    function handleAssociatedProperty(id) {
        setSelectedPropertyKey(id);
    }

    // change this to modal
    function confirmProperty() {
        let text = "Esta propriedade já se encontra com um grupo associado!\nDeseja, mesmo assim, associar? Sim - OK / Não - Cancel.";
        if (confirm(text) == true) {
            return true;
        } else {
            return false;
        }
    }

    function checkConnFun() {
        const checkConn = async () => {
            try {
                const result = await axios.get(`/api/companyProperty/`,{
                    params:{
                        propertyID:selectedPropertyKey,
                    }
                });
                //console.log("Result: ",result.data.response.length);
                if (result.data.response!=null) {
                    setExistingConn(true);
                } else {
                    setExistingConn(false);
                }
            } catch (error) {
                console.error(
                    "Erro ao buscar conexão:",
                    error.response ? error.response.data : error.message
                );
            }
        }
        checkConn();
    }

    function addProperty() {
        //console.log("selectedPropertyKey: ",selectedPropertyKey);
        const addPropertytoselectedPropertyList = async () => {
            try {
                const newProperty = await axios.get(`/api/properties/${selectedPropertyKey}`);
                setSelectedPropertyList(selectedPropertyList => [...selectedPropertyList, newProperty.data.property]);
            } catch (error) {
                console.error(
                    "Erro ao buscar conexão:",
                    error.response ? error.response.data : error.message
                );
            }
        }

        // dont repeat 
        const found = selectedPropertyList.find((element) => element.id == selectedPropertyKey);
        
        if (found == undefined) {
            if (existingConn==false) {
                addPropertytoselectedPropertyList();
            } else {
                // alert to already existing connection and confirm
                if (confirmProperty()==true) {
                    addPropertytoselectedPropertyList();
                }
            }
        }
    }

    function removeProperty(index){
        setSelectedPropertyList(selectedPropertyList.filter((_,i) => i != index));
    }

    function processArrays() {
        // unique values of selectedProperties
        let connectionsToAdd = selectedPropertyList.filter(o => !company.companyProperties.find(o2 => o.id === o2.property.id));
        // unique values of group.Properties (default)
        let connectionsToRemove = company.companyProperties.filter(o => !selectedPropertyList.find(o2 => o.property.id === o2.id));
        return [connectionsToAdd, connectionsToRemove];
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        //console.log("Final company: ",company);

        // remmeber add is property obj, remove is property connection
        let [connectionsToAdd, connectionsToRemove] = processArrays();
        
        const removePropertyConn = async (conn) => {
            try {
                const response = await axios.patch(`/api/companyProperty/`,
                    {
                        id:conn.id,
                        active:false,
                        status:'DELETED',
                    }
                );
                //console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

        const addPropertyConn = async (property, initialCompanyKey) => {
            try {
                const response = await axios.post(`/api/companyProperty`,
                    {
                        groupID:group.id,
                        propertyID:property.id,
                        initialCompanyKey:initialCompanyKey,
                        active:true,
                        status:'APPROVED',
                    }
                );
                //console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        }

        const updateCompany = async () => {
            try {
                const response = await axios.patch(`/api/companies/${id}`,
                    {
                        obj:company,
                    }
                );
                //console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

        // run functions
        updateCompany();

        connectionsToRemove.forEach(conn => {
            removePropertyConn(conn);
        });

        connectionsToAdd.forEach(property => {
            //console.log(property);
            let initialCompanyKey;
            if (property.companyProperties.length == 0) {
                initialCompanyKey = null;
            } else {
                initialCompanyKey = property.companyProperties[0].companyID;
            }
            addPropertyConn(property, initialCompanyKey);
        });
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
                                type="button" onClick={() => router.push(`/backoffice/company`)}>
                                    <RiArrowGoBackFill /> Voltar
                                </button>
                            </div>
                            <div className="py-[5px] px-[20px] text-[24px] font-normal leading-[1.3]">Editar Empresa</div>
                            <SaveChangesButton handleSubmit={handleSubmit}/>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[15px] mb-[50px]">
                        <div className="grid w-full border border-solid border-black grid-cols-[1fr_1fr] gap-x-[10px]">
                            <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Modifique os valores para editar</div>
                                <label className="flex flex-row [max-height:inherit] items-center text-center ml-auto">Ativo
                                    <div className="flex mx-[10px] my-[5px] items-center">
                                        <input  className="min-h-[0] w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                        type="checkbox"  
                                        name="active" 
                                        onChange={handleChange} 
                                        checked={company.active}
                                        ></input>
                                    </div>
                                </label>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Nome:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                 type="text" name="name" value={company.name} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Abreviatura:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                 type="text" name="abbr" value={company.abbr} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]d">
                                <strong className="font-semibold pl-[2px]">NIF:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                 type="text" name="nif" value={company.nif} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Morada:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                 type="text" name="address" value={company.address} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">País:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                 type="text" name="country" value={company.country} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Localidade:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="locality" value={company.locality} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Código Postal:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="postalCode" value={company.postalCode} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Deslocação - kms:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="distance" value={company.distance} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Email do grupo:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="email" name="email" value={company.email} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Website:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="url" name="website" value={company.website} onChange={handleChange}></input>
                            </div>
                            <div className="mx-[10px] my-[5px]">
                                <strong className="font-semibold pl-[2px]">Telefone:</strong><br />
                                <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                type="text" name="phone" value={company.phone} onChange={handleChange}></input>
                            </div>
                        </div>
                        <div className="w-full border border-solid border-black flex flex-col">
                            <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Propriedades Associadas</div>
                            </div>
                            <div className="flex justify-center mb-[10px] mt-[10px]">
                                <div className="flex flex-row w-[70%] gap-[15px] items-center">
                                    <Surface className="w-full p-0 m-[10px] m-auto bg-transparent">
                                        <Autocomplete
                                            fullWidth
                                            placeholder="Selecione uma propriedade para adicionar"
                                            selectionMode="single"
                                            value={selectedPropertyKey == null ? null : selectedPropertyKey}
                                            variant="secondary"
                                            onChange={handleAssociatedProperty}
                                        >
                                            <Label className="font-semibold pl-[2px]"></Label>
                                            <Autocomplete.Trigger className="bg-white border-[#949494] border-1 rounded-[2px] min-h-[40px]">
                                                <Autocomplete.Value className="content-center"/>
                                                {selectedPropertyKey != null ? <Autocomplete.ClearButton/> : null}
                                                <Autocomplete.Indicator />
                                            </Autocomplete.Trigger>
                                            <Autocomplete.Popover>
                                                <Autocomplete.Filter filter={contains}>
                                                    <SearchField autoFocus aria-label="Procurar propriedades" name="search" variant="secondary">
                                                        <SearchField.Group>
                                                            <SearchField.SearchIcon />
                                                            <SearchField.Input placeholder="Procurar propriedades..." />
                                                            <SearchField.ClearButton />
                                                        </SearchField.Group>
                                                    </SearchField>
                                                    <ListBox renderEmptyState={() => <EmptyState>Sem resultados</EmptyState>}>
                                                    {propertyOptions.map((item) => (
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
                                    <div className={`flex flex-row ml-auto border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ${selectedPropertyKey==null ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                                        <button className={`flex flex-row h-full text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-115 ${selectedPropertyKey==null ? 'cursor-not-allowed' : 'cursor-pointer'}`} type="button"
                                        disabled={selectedPropertyKey == null ? true : false}
                                        onClick={addProperty}>
                                            <BsBuildingFillAdd size={24}/> Adicionar Propriedade
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full">
                                {
                                    selectedPropertyList.length == 0 ? 
                                    <div className="flex justify-center">
                                        De momento não existem propriedades associadas
                                    </div>
                                    : <div className="w-full">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Nome Propriedade</th>
                                                    <th>Localidade</th>
                                                    <th>Ações</th>
                                                </tr>
                                            </thead>
                                            {/* Property List */}
                                            <tbody>
                                                {selectedPropertyList.map((property, index) => (
                                                    <tr key={property.id} className="w-full">
                                                        <td className="text-[#50575e] text-center w-1/4 px-[10px] py-[8px] text-[15px] leading-[1.5em]">{property.id}</td>
                                                        <td className="text-[#50575e] text-center w-1/4 px-[10px] py-[8px] text-[15px] leading-[1.5em]">{property.name}</td>
                                                        <td className="text-[#50575e] text-center w-1/4 px-[10px] py-[8px] text-[15px] leading-[1.5em]">{property.locality}</td>
                                                        <td className="flex-row gap-[15px] w-full flex text-[#50575e] text-center justify-center px-[10px] py-[8px] text-[15px] leading-[1.5em]">
                                                            <button type="button" onClick={() => router.push(`/backoffice/property/${property.id}`)}> {/* needs to be ` not ' ## also /group=backoffice/group*/}
                                                                <a className="text-blue-500">
                                                                    View
                                                                </a>
                                                            </button>
                                                            <button type="button" onClick={() => router.push(`/backoffice/property/${property.id}/edit`)}>
                                                                <a className="text-blue-500">
                                                                    Edit
                                                                </a>
                                                            </button>
                                                            <button type="button" onClick={() => removeProperty(index)}>
                                                                <a className="text-red-500">
                                                                    Remover
                                                                </a>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                }
                            </div>
                        </div>
                        {company.contacts.length === 0 ? <div>Sem contactos</div>
                        : company.contacts.map((contact, index) => (
                            <div key={index} className="grid w-full border border-solid border-black grid-cols-[1fr_1fr] gap-x-[10px]">
                                <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                    <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Contacto {index+1}</div>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Descrição:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                    type="text" name={`contacts.${index}.description`} value={company.contacts[index].description} onChange={handleChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Nome:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                    type="text" name={`contacts.${index}.name`} value={company.contacts[index].name} onChange={handleChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Telefone:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                    type="text" name={`contacts.${index}.phone`} value={company.contacts[index].phone} onChange={handleChange}></input>
                                </div>
                                <div className="mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Email:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]"
                                    type="text" name={`contacts.${index}.email`} value={company.contacts[index].email} onChange={handleChange}></input>
                                </div>
                                <div className="col-[span_2] mx-[10px] my-[5px]">
                                    <strong className="font-semibold pl-[2px]">Obs:</strong>
                                    <input className="w-full px-[12px] py-[0] min-h-[40px] [box-shadow:0_0_0_transparent] rounded-[2px] border-[1px] border-solid border-[#949494] bg-[#fff] text-[#1e1e1e] [word-wrap:break-word] mx-px my-[0] text-[14px] leading-[1.5em]" 
                                    type="text" name={`contacts.${index}.obs`} value={company.contacts[index].obs} onChange={handleChange}></input>
                                </div>
                            </div>
                        ))}
                        {company.contacts.length >= 5 ? <div>Não é possível adicionar mais contactos</div>
                        : 
                        <div>
                            <div className="grid w-full border border-solid border-black grid-cols-[1fr_1fr] gap-x-[10px]">
                                <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                    <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Novo Contacto</div>
                                    <button className="ml-auto mr-[10px]" type="button" onClick={addContact}>
                                        ✚ Adicionar Contacto
                                    </button>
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