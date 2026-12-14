'use client';
import { useState, useEffect, useRef, use } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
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
import {Tooltip} from "@heroui/react";
import { BsFillTelephonePlusFill } from "react-icons/bs";
import { RiArrowGoBackFill } from "react-icons/ri";
import { BsBuildingFillAdd } from "react-icons/bs";

export default function BackOffice({params}) {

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
        group:{id:0, connActive:true, connStatus:'APPROVED'},
        company:{id:0, connActive:true, connStatus:'APPROVED'},
        active:true,
        contacts:[],
    });
    const [newContact, setNewContact]=useState({
        description:"",
        name:"",
        email:"",
        phone:"",
        obs:""
    });
    const [contacts, setContacts]=useState([]);
    // list of all groups to display in select
    const [groupOptions, setGroupOptions] = useState([]);
    const [companyOptions, setCompanyOptions]=useState([]);

    // selected obj in select
    const [selectedGroupKey, setSelectedGroupKey] = useState(null);
    const [selectedCompanyKey, setSelectedCompanyKey] = useState(null);

    // filter used in select
    const {contains} = useFilter({sensitivity: "base"});

    //modal
    const [isOpenModalToPreviousPage, setIsOpenModalToPreviousPage]=useState(false);
    const previousPage=`/backoffice/property`;

    const router = useRouter();
    const initialized = useRef(false) // to render only once

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            const fetchAllGrupos = async () => {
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
            fetchAllGrupos();

            const fetchAllCompanies = async () => {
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
            fetchAllCompanies();
        }
    }, [])

    // to be used in case theres a need to add contacts maybe
    useEffect(() => {
        setProperty({...property, contacts:contacts})
    }, [contacts])

    useEffect(() => {
        //setProperty({...property, group:selectedGroupKey})
        setProperty({
        ...property, 
        group: { 
            ...property.group, 
            id: selectedGroupKey 
        }
        });
    }, [selectedGroupKey])

    useEffect(() => {
        //setProperty({...property, company:selectedCompanyKey})
        setProperty({
        ...property, 
        company: { 
            ...property.company, 
            id: selectedCompanyKey 
        }
        });
    }, [selectedCompanyKey])
    
    function handleChange(event) {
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

    const handleSubmit = (event) =>{
        event.preventDefault();

        const createProperty = async () => {
            try {
                const response = await axios.post(
                "/api/properties",
                property
                );
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        createProperty();
    }
    // end of submit

    function exitPage() {
        if (pendingGroups.length>0 || pendingCompanies.length>0) {
            setIsOpenModalToPreviousPage(true);
        } else {
            router.push(previousPage)
        }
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

    console.log("Property: ",property);
    

    return(
        <>
            <div className="bg-[#eaecf1] min-h-[100dvh]">
                <div className="ml-[10%] mr-[10%] flex flex-col gap-[15px] mb-0 mx-[10%]">
                    <div className="flex flex-row gap-[15px] items-center sticky top-0 z-10 bg-[#eaecf1] py-[25px]">
                        <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-110 cursor-pointer" 
                            type="button" onClick={() => router.push(`/backoffice/property`)}>
                                <RiArrowGoBackFill /> Voltar
                            </button>
                        </div>
                        <ToPreviousPageModal isOpen={isOpenModalToPreviousPage} setIsOpen={setIsOpenModalToPreviousPage} previousPage={previousPage}/>
                        <div className="px-[20] py-[5]">Crie aqui uma Propriedade</div>
                        <div className="flex ml-auto border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] transition duration-300 ease-in-out hover:scale-110 cursor-pointer" 
                            type="button" onClick={handleSubmit}>
                                <BsBuildingFillAdd /> Guardar Propriedade
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[15px] mb-[50px]">
                        {/* property details */}
                        <div className="grid grid-cols-[1fr_1fr] w-full gap-x-2.5 border-[1] border-solid border-black">
                            {/* property details title */}
                            <div className="flex flex-row bg-[#dadada] col-[span_2] items-center m-0">
                                <div className="align-top px-2.5 py-2 border-0 border-solid
                                text-lg leading-[1.5em] indent-[0] word-wrap: break-word "
                                >Modifique os valores para criar</div>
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
                                        fullWidth 
                                        placeholder="Selecione um grupo" 
                                        selectionMode="single" 
                                        value={selectedGroupKey == null ? null : selectedGroupKey} 
                                        variant="secondary" 
                                        onChange={setSelectedGroupKey} 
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
                                        fullWidth
                                        placeholder="Selecione uma empresa"
                                        selectionMode="single"
                                        value={selectedCompanyKey == null ? null : selectedCompanyKey}
                                        variant="secondary"
                                        onChange={setSelectedCompanyKey}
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
                                    type="text" name="totalBedrooms" value={property.totalBedrooms} onChange={handleChange}></input>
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
                                    type="text" name="totalOutlets" value={property.totalOutlets} onChange={handleChange}></input>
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
                        {property.contacts.length >= 5 ? <div>Não é possível adicionar mais contactos</div>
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
                                                className={`flex flex-row w-full text-sm items-center justify-center gap-[5px] py-[8px] 
                                                    transition duration-300 ease-in-out hover:scale-110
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