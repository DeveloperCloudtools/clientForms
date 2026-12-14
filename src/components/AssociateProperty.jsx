'use client';

import { useState, useEffect, useRef} from "react";
import axios from "axios";
import "../app/CSS/modal.css";

function AssociateProperty({open, list, onClose, properties, setProperties, handleModal}){
    
    const [selectedProperties, setSelectedProperties]=useState(properties);
    const [chosenPropertyID, setChosenPropertyID]=useState(0);

    useEffect(() => {
        setSelectedProperties(properties)
    }, [open])

    function addProperty() {
        if (!chosenPropertyID) return;

        // dont allow duplicates
        const isDuplicate = selectedProperties.find(
            (o) => (o.id) == chosenPropertyID
        )
        if (isDuplicate) return;

        // find property where id = chosenPropertyID
        const chosenProperty = list.find(
            (o) => (o.id) == chosenPropertyID
        )
        if (!chosenProperty) return;
        
        // add property
        setSelectedProperties(prev =>([...prev, chosenProperty]));
    }

    function removeProperty(ID) {
        const index = selectedProperties.findIndex(
            (o) => (o.id) == ID
        )
        setSelectedProperties(prev => prev.filter((_, i) => i!==index))
    }

    function saveChanges(e) {
        e.preventDefault();
        setProperties(selectedProperties);
        handleModal(e);
    }

    if(!open) return null;

    return(
        <>
            <div className="modal-container">
                <div className="modal-styles">
                    <div className="modal-header">
                        <p>Associe propriedades à sua empresa</p>
                    </div>
                    <div className="select-area">
                        <select
                        value={chosenPropertyID}
                        onChange={(event) => setChosenPropertyID(event.target.value)}
                        >
                            <option value="">Selecione uma opção</option>
                            {list.map((property) => (
                                <option 
                                key={property.id}
                                value={property.id}
                                >
                                    {property.name}
                                </option>
                            ))}
                        </select>
                        <button 
                        type="button" 
                        onClick={addProperty} 
                        disabled={!chosenPropertyID} 
                        className="plus-button" 
                        >
                            +
                        </button>
                    </div>
                    Opcoes selecionadas
                    <div className="selected-list">
                        {selectedProperties.map((property) => (
                            <div key={property.id} className="property-item">
                                <div className="property-item-label">
                                    <p>{property.name}</p>
                                </div>
                                <button onClick={() => removeProperty(property.id)} className="remove-item-button">
                                    x
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="end-buttons">
                        <button 
                        onClick={saveChanges} 
                        className="save-button" >
                            Guardar
                        </button>
                        <button 
                        onClick={onClose} 
                        className="close-button">
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
    
}
export default AssociateProperty;