'use client';
import "../CSS/fichaGrupoHoteleiro.css"

import { useState } from "react";

// not in use
const FormInput = (props) => {
    const {label, onChange, id, ...inputProps} = props;
    return(
        <div className="formInput">
            <label>{label}</label>
            <input 
            {...inputProps} 
            onChange={onChange}
            />
        </div>
    )
}

export default FormInput;