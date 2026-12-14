'use client'

import {useState, useEffect, useRef} from "react";
import"../../../CSS/fichaGrupoHoteleiro.css";
import ContactList from "../../../../components/ContactList";
import AssociateProperty from "../../../../components/AssociateProperty";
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

    // variables
    const [group, setGroup]=useState({
        name:"",
        brand:"",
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
        contacts:[],
        properties:[],
    })

    const [contacts, setContacts]=useState([]);
    const [properties, setProperties]=useState([]);
    const [isOpen, setIsOpen]=useState(false);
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
                    const response = await axios.get(`/api/properties/`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        setPropertiesList(response.data.response);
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
            fetchProperties();
        }
    }, [])

    useEffect(() => {
        addProperty();
    }, [chosenPropertyID])

    useEffect(() => {
        setGroup({...group, contacts:contacts})
    }, [contacts])

    useEffect(() => {
        setGroup({...group, properties:properties})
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

        setGroup(prev => ({
            ...prev,
            [name]: (name === "totalBedrooms") || (name === "rating") || (name === "totalOutlets") ? parseInt(value) : value
        }));
    }

    function handleAssociatedProperty(id) {
        setChosenPropertyID(id);
    }

    const handleSubmit = (event) =>{
        event.preventDefault();

        const createGroup = async () => {
            try {
                const response = await axios.post(
                "/api/groups",
                group
                );
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        createGroup();

        // clear fields
        setGroup({
            name:"",
            brand:"",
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
            contacts:[],
            properties:[],
        })
        setProperties([]);
        setContacts([]);
    }

    return(
        <>
            <div className="form-container">
                <h2>Ficha de Grupo Hoteleiro</h2>
                <form method="POST">
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Nome Grupo <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={group.name}
                            required
                            name="name"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Marca do Grupo</label>
                            <input
                            type="text" 
                            value={group.brand} 
                            name="brand"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Morada Sede</label>
                            <input
                            type="text" 
                            value={group.address} 
                            name="address"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>País <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={group.country} 
                            name="country"
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Localidade</label>
                            <input
                            type="text" 
                            value={group.locality} 
                            name="locality"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Código Postal</label>
                            <input
                            type="text" 
                            value={group.postalCode} 
                            name="postalCode"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Email Grupo <span className="required">*</span></label>
                            <input
                            type="text" 
                            value={group.email} 
                            name="email"
                            required 
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>KM's – Deslocação</label>
                            <input
                            type="text" 
                            value={group.distance} 
                            name="distance"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Site do Grupo</label>
                            <input
                            type="text" 
                            value={group.website} 
                            name="website"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Telefone geral do Grupo</label>
                            <input
                            type="text" 
                            value={group.phone} 
                            name="phone"
                            onChange={handleChange}
                            ></input>
                        </div>
                        {/* <div className="form-group">
                            <button onClick={handleModal} className="add-properties">
                                Associe aqui a sua propriedade
                            </button>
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
                    </div>
                    <div className="section-line"></div>
                    <div id="modal-container">
                        <h3>Propriedades associadas</h3>
                        {/* lista de propriedades associadas */}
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
                    <AssociateProperty 
                    open={isOpen} 
                    list={propertiesList} 
                    onClose={handleModal} 
                    properties={properties} 
                    setProperties={setProperties} 
                    handleModal={handleModal}/>
                    <div className="section-line"></div>
                    <h3>Caracteristicas do Hotel</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Total de quartos do Hotel</label>
                            <input
                            type="number" 
                            value={group.totalBedrooms} 
                            name="totalBedrooms"
                            onChange={handleChange}
                            pattern="[0-9]"
                            ></input>
                        </div>
                        <div className="form-group">
                            <label>Classificação do Hotel</label>
                            <input
                            type="number" 
                            value={group.rating} 
                            name="rating"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group full">
                            <label>Total de Outlets</label>
                            <input
                            type="number" 
                            value={group.totalOutlets} 
                            name="totalOutlets"
                            onChange={handleChange}
                            ></input>
                        </div>
                        <div className="form-group full">
                            <label>Observações</label>
                            <textarea
                            type="text" 
                            value={group.obs}
                            name="obs"
                            onChange={handleChange}
                            >
                            </textarea>
                        </div>
                    </div>
                    <h3>Contactos</h3>
                    <div id="contacts-container">
                        <ContactList contacts={contacts} setContacts={setContacts}/>
                    </div>
                    <button className="submit-button"
                    type="submit" 
                    name="submit" 
                    onClick={handleSubmit}>Submeter</button>
                </form>
            </div>
        </>
    )
}