'use client';
import { useState, useEffect, useRef, use } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { BsBuildingFillAdd } from "react-icons/bs";
import { IoBusinessSharp } from "react-icons/io5";
import { IoCog } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IconContext } from "react-icons";
import { BsFillTelephonePlusFill } from "react-icons/bs";
import { RiArrowGoBackFill } from "react-icons/ri";
import SimpleConfirmModal from "@/components/SimpleConfirmModal";

import {
  Autocomplete,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  Surface,
  useFilter,
} from "@heroui/react";
import {Tooltip} from "@heroui/react";

export default function BackOffice() {

    // company obj
    const [company, setCompany]=useState({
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
        active:true,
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
    // connecting properties
    const [selectedPropertyKey, setSelectedPropertyKey]=useState(null);
    const [propertyOptions, setPropertyOptions]=useState([]);
    const [selectedPropertyList, setSelectedPropertyList]=useState([]);
    const {contains} = useFilter({sensitivity: "base"});
    const [existingConn, setExistingConn]=useState({});
    // modal
    const [isOpenSimpleModal, setIsOpenSimpleModal]=useState(false);
    const [modalFunction, setModalFunction]=useState(null);
    const [text, setText]=useState('');
    // other
    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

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

    // set company.contacts on change
    useEffect(() => {
        setCompany({...company, contacts:contacts})
    }, [contacts])

    useEffect(() => {
        if (selectedPropertyKey!=null) {
            checkConnFun();
        }
    }, [selectedPropertyKey])

    useEffect(() => {
        setCompany(prev => ({
            ...prev,
            properties: selectedPropertyList
        }));
    }, [selectedPropertyList])

    function handleChange(event) {
        let { name, value } = event.target;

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

    function checkConnFun() {
        const checkConn = async () => {
            try {
                const result = await axios.get(`/api/companyProperty/`,{
                    params:{
                        propertyID:selectedPropertyKey,
                    }
                });
                console.log("Result: ",result.data.response);
                setExistingConn(result.data.response);
                // if (result.data.response!=null) {
                //     setExistingConn(true);
                // } else {
                //     setExistingConn(false);
                // }
            } catch (error) {
                console.error(
                    "Erro ao buscar conexão:",
                    error.response ? error.response.data : error.message
                );
            }
        }
        checkConn();
    }

    function stagingAddProperty() {
        // dont repeat 
        if (!selectedPropertyList.find((element) => element.id == selectedPropertyKey) && !existingConn) {
            addProperty();
        } else if (!selectedPropertyList.find((element) => element.id == selectedPropertyKey) && existingConn) {
            setModalFunction( () => () => addProperty());
            setText(`Esta propriedade já se encontra com um grupo associado!\nDeseja, mesmo assim, associar?\nSim - Confirmar / Não - Cancelar.`);
            setIsOpenSimpleModal(true);
        }
    }

    function addProperty() {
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
        setModalFunction( () => () => null);
        addPropertytoselectedPropertyList();
        setText('');
        setIsOpenSimpleModal(false);
    }

    function removeProperty(index){
        setSelectedPropertyList(selectedPropertyList.filter((_,i) => i != index));
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        
        // add 2 properties to each property so that it activates them on insert
        // if these properties are not present
        // default insertion is false and PENDING respectively
        company.properties.map( (property) => {
            property['connActive'] = true;
            property['connStatus'] = 'APPROVED';
        })

        const createCompany = async () => {
            try {
                const response = await axios.post(
                "/api/companies",
                company
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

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

        //run functions
        company.properties.map( property => {
            if (property.companyProperties.length!=0) {
                // update old conn to not active / deleted
                removePropertyConn(property.companyProperties[0]);
            }
        })

        createCompany();
    }
    
    return(
        <>
            <div className="bg-[#eaecf1] min-h-[100dvh]">
                <div className="ml-[10%] mr-[10%] flex flex-col gap-[15px] relative">
                    <div className="flex flex-row gap-[15px] py-[25px] items-center sticky top-0 z-10 bg-[#eaecf1]">
                        <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-110 " 
                            type="button" onClick={() => router.push(`/backoffice/company`)}>
                                <RiArrowGoBackFill /> Voltar
                            </button>
                        </div>
                        <div className="px-[20] py-[5]">Crie aqui uma Empresa</div>
                        <div className="flex ml-auto border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-110 " type="button" onClick={handleSubmit}>
                                Guardar Empresa <IoBusinessSharp />
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[15px] mb-[50px]">
                        <div className="grid w-full border border-solid border-black grid-cols-[1fr_1fr] gap-x-[10px]">
                            <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center">
                                <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Modifique os valores para criar</div>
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
                            <div className="mx-[10px] my-[5px]">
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
                                <strong className="font-semibold pl-[2px]">Email:</strong><br />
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
                            <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center min-h-[50px]">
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
                                    <div className="mb-0 mt-auto bg-[#fff] max-h-[40px] h-[42px] w-[30%] 
                                    border border-solid border-black rounded-md 
                                    hover:bg-[#F58427] hover:text-white">
                                        <Tooltip className='w-full'
                                        delay={0} closeDelay={0} isDisabled={selectedPropertyKey == null ? false : true}>
                                            <Tooltip.Trigger className='w-full'>
                                                <button disabled={selectedPropertyKey == null ? true : false}
                                                className={`flex flex-row text-sm items-center justify-center gap-[5px] max-h-[40px] h-[42px] w-[100%] hover:scale-110 ${selectedPropertyKey==null ? 'cursor-not-allowed' : 'cursor-pointer'}` }
                                                type="button" onClick={stagingAddProperty}>
                                                    <BsBuildingFillAdd /> Adicionar Propriedade
                                                </button>
                                            </Tooltip.Trigger>
                                            <Tooltip.Content className='text-wrap break-keep'>
                                                <Tooltip.Arrow />
                                                Por favor selecione uma propriedade.
                                            </Tooltip.Content>
                                        </Tooltip>
                                    </div>
                                    <SimpleConfirmModal 
                                    isOpen={isOpenSimpleModal} 
                                    setIsOpen={setIsOpenSimpleModal} 
                                    text={text} 
                                    onConfirmFunction={modalFunction}
                                    />
                                </div>
                            </div>
                            <div className="w-full flex justify-center pb-[10px]">
                                {
                                    selectedPropertyList.length == 0 ? 
                                    <div className="flex justify-center">
                                        De momento não existem propriedades associadas
                                    </div>
                                    : <div className="w-[70%]">
                                        <table className="w-full border border-solid border-[#c3c4c7] bg-[#fff]">
                                            <thead>
                                                <tr>
                                                    <th className="text-sm leading-[1.4em] font-thin text-center 
                                                    px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                                    >#</th>
                                                    <th className="text-sm leading-[1.4em] font-thin text-center 
                                                    px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                                    >Nome</th>
                                                    <th className="text-sm leading-[1.4em] font-thin text-center 
                                                    px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                                    >Localidade</th>
                                                    <th className="text-sm leading-[1.4em] font-thin flex justify-center 
                                                    px-2.5 py-2 border-b-[#c3c4c7] border-b border-solid"
                                                    ><IoCog size={19}/></th>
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
                                                                <IconContext.Provider value={{ className: 'hover:fill-gray-500 hover:scale-125 cursor-pointer'}}>
                                                                    <FaEye size={19.5}/>
                                                                </IconContext.Provider>
                                                            </button>
                                                            <button type="button" onClick={() => router.push(`/backoffice/property/${property.id}/edit`)}>
                                                                <IconContext.Provider value={{ className: 'hover:fill-green-500 hover:scale-125 cursor-pointer'}}>
                                                                    <FaEdit size={19.5}/>
                                                                </IconContext.Provider>
                                                            </button>
                                                            <button type="button" onClick={() => removeProperty(index)}>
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
                                }
                            </div>
                        </div>
                        {company.contacts.length === 0 ? null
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
                                <div className="flex flex-row bg-[#dadada] col-[span_2] m-0 items-center min-h-[50px]">
                                    <div className="align-top [word-wrap:break-word] px-[10px] py-[8px] text-[18px] leading-[1.5em] border-[0] border-solid [text-indent:0]">Novo Contacto</div>
                                    <div className="ml-auto bg-[#fff] hover:bg-[#F58427] hover:text-white mr-[10px] w-[15%] rounded-md border border-solid border-black">
                                        <Tooltip className='w-full' 
                                        delay={0} closeDelay={0} isDisabled={!(newContact.description=='' && newContact.name=='' && newContact.phone=='' && newContact.email=='') ? true : false}>
                                            <Tooltip.Trigger className='w-full'>
                                                <button 
                                                disabled={newContact.description=='' && newContact.name=='' && newContact.phone=='' && newContact.email=='' ? true : false}
                                                className={`flex flex-row w-full hover:scale-110 text-sm items-center justify-center gap-[5px] py-[8px]
                                                ${newContact.description=='' && newContact.name=='' && newContact.phone=='' && newContact.email==''
                                                    ? 'cursor-not-allowed' : 'cursor-pointer'}` }
                                                type="button" onClick={addContact}>
                                                    <BsFillTelephonePlusFill /> Adicionar Contacto
                                                </button>
                                            </Tooltip.Trigger>
                                            <Tooltip.Content className='text-wrap break-keep'>
                                                <Tooltip.Arrow />
                                                Por favor preencha pelo menos um dos campos antes de avançar.
                                            </Tooltip.Content>
                                        </Tooltip>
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