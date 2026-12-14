'use client'

import { useState, useEffect, useRef} from "react";
import "../../../globals.css";
import "../../../CSS/fEmpresa.css";
import ContactList from "../../../../components/ContactList";
import axios from "axios";

import {
  Autocomplete,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  Surface,
  useFilter,
} from "@heroui/react";

export default function Form(){

    //variables
    const [company, setCompany] = useState({
        name:"", 
        abbr:"", 
        nif:"", 
        country:"", 
        address:"", 
        postalCode:"", 
        locality:"", 
        distance:"", 
        email:"", 
        phone:"", 
        website:"", 
        contacts:[], 
        properties:[]
    })
    const [contacts, setContacts]=useState([]);
    const [properties, setProperties]=useState([]);
    const [isOpen, setIsOpen]=useState(false);
    // list of all properties
    const [propertiesList, setPropertiesList]=useState([]);
    const [chosenPropertyID, setChosenPropertyID]=useState(0);
    const {contains} = useFilter({sensitivity: "base"});
    const initialized = useRef(false) // to render only once

    // update variables
    function handleModal(e) {
        e.preventDefault();
        if (!isOpen) {
            setIsOpen(true);
        } else{
            setIsOpen(false);
        }
    }
    
    //initiallize variables
    // get properties
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            const fetchProperties = async () => {
                try {
                    const response = await axios.get(`/api/properties/active/`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {

                        setPropertiesList(response.data.response);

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
            fetchProperties();
        }
    }, [])

    useEffect(() => {
        addProperty();
    }, [chosenPropertyID])

    useEffect(() => {
        setCompany({...company, contacts:contacts})
    }, [contacts])

    useEffect(() => {
        setCompany({...company, properties:properties})
    }, [properties])

    function addProperty() {
        if (!chosenPropertyID) return;

        // dont allow duplicates
        const isDuplicate = properties.find(
            (o) => (o.id) == chosenPropertyID
        )
        if (isDuplicate) return;

        // find property where id = chosenPropertyID
        const chosenProperty = propertiesList.find(
            (o) => (o.id) == chosenPropertyID
        )
        if (!chosenProperty) return;
        
        // add property
        setProperties(prev =>([...prev, chosenProperty]));
    }

    function removeProperty(ID) {
        const index = properties.findIndex(
            (o) => (o.id) == ID
        )
        setProperties(prev => prev.filter((_, i) => i!==index))
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setCompany(prev => ({
            ...prev,
            [name]: name === "group" ? parseInt(value) : value
        }));
    }

    function handleSearch() {
        if (searchVal === "") { setProducts(productList); return; }
        const filterBySearch = productList.filter((item) => {
            if (item.toLowerCase()
                .includes(searchVal.toLowerCase())) { return item; }
        })
        setProducts(filterBySearch);
    }

    function handleAssociatedProperty(id) {
        setChosenPropertyID(id);
    }
    
    const handleSubmit = (event) =>{
        event.preventDefault();

        const createCompany = async () => {
            try {
                const response = await axios.post(
                "/api/companies",
                company
                );
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        createCompany();
        
        // clear fields
        setCompany({
            name:"", 
            abbr:"", 
            nif:"", 
            country:"", 
            address:"", 
            postalCode:"", 
            locality:"", 
            distance:"", 
            email:"", 
            phone:"", 
            website:"",
            group:1,
            contacts:[],
            properties:[]
        })
        setProperties([]);
        setContacts([]);
    }

    console.log(properties);
    
    return(
        <>
            <div className="bg-[#fff] rounded-[16px] w-[900px] my-[40px] mx-auto o-[40px]">
                <h2 className="text-center m-[20px] text-[28.9px] font-semibold leading-[1.3]">
                    Ficha de Empresa
                </h2>
                <form method="POST">
                    <div className="grid grid-cols-2 gap-[20px]">
                        <div className="form-group">
                            <label 
                            >Nome da empresa <span className="required">*</span>
                            </label>
                            <input
                            type="text" 
                            name="name" 
                            required 
                            value={company.name} 
                            placeholder="Hits Norte" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Abreviatura da empresa</label>
                            <input
                            type="text" 
                            name="abbr" 
                            value={company.abbr} 
                            placeholder="hits" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Número de Contribuinte <span className="required">*</span></label>
                            <input
                            type="text" 
                            name="nif"
                            value={company.nif} 
                            required 
                            pattern="[0-9]{9}" 
                            placeholder="465858326" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>País <span className="required">*</span></label>
                            <input
                            type="text" 
                            name="country"
                            value={company.country}
                            required 
                            placeholder="Portugal" 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Morada</label>
                            <input
                            type="text" 
                            name="address"
                            value={company.address}
                            placeholder="Rua de Barros"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Código Postal</label>
                            <input
                            type="text" 
                            name="postalCode"
                            value={company.postalCode}
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Localidade</label>
                            <input
                            type="text" 
                            name="locality"
                            value={company.locality}
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>KM's - Deslocação</label>
                            <input
                            type="text" 
                            name="distance"
                            value={company.distance}
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Email Empresa <span className="required">*</span></label>
                            <input
                            type="email" 
                            name="email" 
                            value={company.email} 
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Telefone geral da Empresa</label>
                            <input
                            type="text" 
                            name="phone" 
                            value={company.phone} 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Site da Empresa</label>
                            <input 
                            type="url" 
                            name="website" 
                            value={company.website} 
                            onChange={handleChange} 
                            ></input>
                        </div>
                        {/* <div className="form-group">
                            <label>Associe propriedades à sua empresa</label>
                            <select 
                            value={chosenPropertyID} 
                            onChange={(event) => setChosenPropertyID(event.target.value)} 
                            >
                                <option value="">Selecione uma opção</option>
                                {propertiesList.map((property) => (
                                    <option 
                                    key={property.id}
                                    value={property.id}
                                    >
                                        {property.name}
                                    </option>
                                ))}
                            </select>
                        </div> */}
                        <div className="form-group">
                            <Surface className="w-full p-0 m-[10px] m-auto bg-transparent h-full">
                                <Autocomplete
                                    className="gap-[1px]"
                                    fullWidth
                                    placeholder="Selecione uma propriedade para adicionar"
                                    selectionMode="single"
                                    value={chosenPropertyID == null ? "" : chosenPropertyID}
                                    variant="secondary"
                                    onChange={handleAssociatedProperty}
                                >
                                    <Label className="text-[#1e1e1e] mb-[8px] text-[14px] font-medium block">
                                        Associe propriedades à sua empresa
                                    </Label>
                                    <Autocomplete.Trigger className="bg-white min-h-[40px] border-[2px] border-solid border-[#ccc] rounded-[6px] p-[10px] text-sm">
                                        <Autocomplete.Value className="content-center"/>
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
                                            {propertiesList.map((item) => (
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
                        {/* <div>
                            <Surface className="w-full p-0  m-[10px] m-auto bg-transparent">
                                <Autocomplete
                                    fullWidth
                                    placeholder="Selecione uma propriedade para adicionar"
                                    selectionMode="single"
                                    value={chosenPropertyID == null ? null : chosenPropertyID}
                                    variant="secondary"
                                    onChange={setChosenPropertyID}
                                >
                                    <Label className="font-semibold pl-[2px]"></Label>
                                    <Autocomplete.Trigger className="bg-white border-[#949494] border-1 rounded-[2px] min-h-[40px]">
                                        <Autocomplete.Value className="content-center"/>
                                        {chosenPropertyID != null ? <Autocomplete.ClearButton/> : null}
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
                                            {propertiesList.map((item) => (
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
                        </div> */}
                        {/* <div className="form-group">
                            <button onClick={handleModal} className="add-properties">
                                Associe aqui a sua propriedade
                            </button>
                        </div> */}
                    </div>
                    <div className="section-line"></div>
                    <div id="modal-container">
                        <h3>Propriedades associadas</h3>
                        <div className="property-list-container">
                            {/* lista de propriedades associadas */}
                            {properties.map((property) =>(
                                <div key={property.id} className="property-item">
                                    <button onClick={() => removeProperty(property.id)} className="remove-item-button">
                                        X
                                    </button>
                                    <p> {property.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* <AssociateProperty 
                    open={isOpen} 
                    list={propertiesList} 
                    onClose={handleModal} 
                    properties={properties} 
                    setProperties={setProperties} 
                    handleModal={handleModal}/>  */}
                    
                    <div className="section-line"></div>
                    <h3>Contactos</h3>
                    <div id="contacts-container">
                        <ContactList contacts={contacts} setContacts={setContacts}/>
                    </div>
                    <button 
                    className="submit-button"
                    type="submit" 
                    name="submit" 
                    onClick={handleSubmit}>Submeter</button>
                </form>
            </div>
        </>
    )
}