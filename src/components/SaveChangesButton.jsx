
'use client';

import { IoIosSave } from "react-icons/io";

function SaveChangesButton({ handleSubmit }){

    return(
        <>
            <div className="flex ml-auto border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                <button className="flex flex-row h-full text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] hover:scale-115 " type="button"
                onClick={handleSubmit}>
                    <IoIosSave /> Guardar alterações
                </button>
            </div>
        </>
    )
}
export default SaveChangesButton;