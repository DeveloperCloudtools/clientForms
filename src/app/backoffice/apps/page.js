'use client';
import { useState, useEffect, useRef } from "react";
import {Button, Modal, useOverlayState} from "@heroui/react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { RiArrowGoBackFill } from "react-icons/ri";
import { IoBusinessSharp } from "react-icons/io5";

export default function Apps() {

    const[apps, setApps]=useState([]);
    const[newApp, setNewApp]=useState({
        name:"",
        slug:"",
        order:0,
    });
    const[selectedApp, setSelectedApp]=useState({});

    const [isOpen, setIsOpen] = useState(false);
    const state = useOverlayState();

    const router = useRouter();
    const initialized = useRef(false) // to render only once


    function handleInactivateObj(app) {
        
        let appToUpt = app;
        appToUpt.active=false;

        const updateActive = async () => {
            try {
                const response = await axios.patch(`/api/apps`,appToUpt);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        updateActive();
    }

    // initialize variables
    useEffect(() => {
        // to render only once
        if (!initialized.current) {
            initialized.current = true

            // fetch all groups
            const fetchApps = async () => {
                try {
                    const response = await axios.get(`/api/apps`);

                    // Verifique se a resposta contém os dados esperados
                    if (response.data?.response?.length > 0) {
                        const apps = response.data.response;
                        setApps(apps);
                    } else {
                        console.warn("Nenhum dado encontrado.");
                    }
                } catch (error) {
                    console.error(
                        "Erro ao buscar apps:",
                        error.response ? error.response.data : error.message
                    );
                }
            };
            fetchApps();
        }
    }, [])
    
    useEffect(() => {
        let slug = 'app_'+newApp.name.trim().replace(/[^0-9a-zA-Z ]/g, '').replace(/  +/g, ' ').split(' ').slice(0,2).join(' ').replace(/ /g, "_").toLocaleLowerCase();
        if (slug.slice(-1)=='_') {
            slug = slug.substring(0, slug.length - 1);
        }
        setNewApp(prev => ({...prev, slug: slug}));
    },[newApp.name])
    
    function handleChange(event) {
        let { name, value } = event.target;
        console.log("Name: ",name);
        
        setNewApp(prev => ({...prev,[name]: name=='order' ? parseInt(value) : value}));
        
        if (name=='name') {
            let slug = 'app_'+newApp.name.trim().replace(/[^0-9a-zA-Z ]/g, '').replace(/  +/g, ' ').split(' ').slice(0,2).join(' ').replace(/ /g, "_");
            setNewApp(prev => ({...prev, slug: slug}));
        }
    }

    function handleSelectedChange(event) {
        let { name, value } = event.target;

        setSelectedApp(prev => ({
            ...prev,
            [name]: (name == 'active') ? event.target.checked
            : name== 'order' ? parseInt(value)
            : value
        }));
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        //console.log("Final App: ",newApp);
        if (newApp.slug=="") {
            let slug = 'app_'+newApp.name.trim().replace(/[^0-9a-zA-Z ]/g, '').replace(/  +/g, ' ').split(' ').slice(0,2).join(' ').replace(/ /g, "_");
            setNewApp(prev => ({...prev, slug: slug}));
        }
        
        const createApp = async () => {
            try {
                const response = await axios.post(`/api/apps`,newApp);
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };

        // run functions
        createApp();

        setNewApp({
            name:"",
            slug:"",
            order:0,
        })
    }
    
    function handleModal(index) {
        if (!isOpen) {
            setSelectedApp(apps[index]);
            setIsOpen(true);
        } else{
            setIsOpen(false);
        }
    }

    function updateApp() {
        const updateApp = async () => {
            try {
                const response = await axios.patch(`/api/apps`, selectedApp);
            } catch (error) {
                console.error(
                    "Erro ao editar app.",
                    error.response ? error.response.data : error.message
                );
            }
        };
        updateApp();
    }

    return(
        <>
        <div className="bg-[#eaecf1] min-h-dvh"> {/* backoffice */}
            <div className="mx-[10%] mb-0 relative"> {/* main */}
                <div className="bg-[#eaecf1] pt-[25px] pb-[15px] sticky top-0">
                    {/* Title */}
                    <div className="flex flex-row gap-[15px] mb-[10px]">
                        <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#BFBFBF] hover:text-black ">
                            <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-full hover:scale-110 cursor-pointer" 
                            type="button" onClick={() => router.push(`/backoffice/`)}>
                                <RiArrowGoBackFill /> Voltar
                            </button>
                        </div>
                        <div className="py-[5px] px-[20px] text-[24px] font-normal leading-[1.3]">Gerir aplicações</div>
                    </div>
                    
                </div>
                <div className="flex my-[15px] gap-[8px] items-center bg-[#fff] p-[20px]">
                    <div className="flex flex-row gap-[15px] items-center">
                        <label className="">Nome:</label>
                        <input type="text" name="name" value={newApp.name} onChange={handleChange}
                        className="w-[300px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                        border border-solid rounded-xs margin-0 text-sm"
                        ></input>
                    </div>
                    <div className="flex flex-row gap-[15px] items-center">
                        <label className="">Slug:</label>
                        <input type="text" name="slug" value={newApp.slug} onChange={handleChange}
                        className="w-[150px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                        border border-solid rounded-xs margin-0 text-sm"
                        ></input>
                    </div>
                    <div className="flex flex-row gap-[15px] items-center">
                        <label className="">Ordem:</label>
                        <input type="number" name="order" value={newApp.order} onChange={handleChange}
                        className="w-[100px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                        border border-solid rounded-xs margin-0 text-sm"
                        ></input>
                    </div>
                    <div className="flex border border-solid border-black rounded-md bg-[#fff] hover:bg-[#F58427] hover:text-white ">
                        <button className="flex flex-row text-sm items-center gap-[10px] justify-center px-[20] py-[5] h-[35px] transition duration-300 ease-in-out hover:scale-110 cursor-pointer" 
                        type="button" onClick={handleSubmit}>
                            <IoBusinessSharp /> Adicionar aplicação
                        </button>
                    </div>
                </div>
                <div className="">
                    <table className="bg-[#fff] border border-solid border-[#c3c4c7] border-spacing-0 w-[100%] mg-0">
                        <thead className=" border border-solid border-[#c3c4c7]">
                            <tr className="">
                                <th className="text-sm/[1.4rem] text-left py-[8px] px-[10px] text-[#50575e]">Name:</th>
                                <th className="text-sm/[1.4rem] text-left py-[8px] px-[10px] text-[#50575e]">Active:</th>
                                <th className="text-sm/[1.4rem] text-left py-[8px] px-[10px] text-[#50575e]">Slug:</th>
                                <th className="text-sm/[1.4rem] text-left py-[8px] px-[10px] text-[#50575e]">Order:</th>
                                <th className="text-sm/[1.4rem] text-center py-[8px] px-[10px] text-[#50575e]">Actions:</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                apps.map((app, index) => (
                                    <tr key={index} className="even:bg-[#f6f7f7] odd:bg-white">
                                        <td className="py-[8px] px-[10px] text-sm/[1.5em] text-[#50575e]">{app.name}</td>
                                        <td className="py-[8px] px-[10px] text-sm/[1.5em] text-[#50575e]">{app.active == true ? 'Activa' : 'Não activa'}</td>
                                        <td className="py-[8px] px-[10px] text-sm/[1.5em] text-[#50575e]">{app.slug}</td>
                                        <td className="py-[8px] px-[10px] text-sm/[1.5em] text-[#50575e]">{app.order}</td>
                                        <td className="flex flex-row justify-center gap-[10px] py-[8px] px-[10px] text-sm/[1.5em] text-[#50575e]">
                                            <button onClick={() => handleModal(index)}>✏️</button>
                                            <button
                                            onClick={() => handleInactivateObj(app)}>
                                                🗑️</button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
                <Modal.Backdrop isOpen={isOpen} onOpenChange={handleModal}>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>✏️ Editar aplicação</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="flex flex-col gap-[10px]">
                                <div>
                                    <label>Nome:</label>
                                    <br></br>
                                    <input type="text" name="name" onChange={handleSelectedChange}
                                    className="w-[300px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                                    border border-solid rounded-xs margin-0 text-sm"
                                    value={selectedApp.name}
                                    ></input>
                                </div>
                                <div>
                                    <label className="flex flex-row gap-[10px]">Ativo
                                        <div className="active">
                                            <input 
                                            type="checkbox"  
                                            name="active" 
                                            onChange={handleSelectedChange} 
                                            checked={selectedApp.active}
                                            ></input>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            <div>
                                <label>Slug:</label>
                                <br></br>
                                <input type="text" name="slug" onChange={handleSelectedChange}
                                className="w-[300px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                                border border-solid rounded-xs margin-0 text-sm"
                                value={selectedApp.slug}
                                ></input>
                            </div>
                            <div>
                                <label>Order:</label>
                                <br></br>
                                <input type="text" name="order" onChange={handleSelectedChange}
                                className="w-[300px] py-[0px] px-[12px] min-h-[40px] shadow-none shadow-transparent 
                                border border-solid rounded-xs margin-0 text-sm"
                                value={selectedApp.order}
                                ></input>
                            </div>
                            
                        </Modal.Body>
                        <Modal.Footer>
                            <Button slot="close" variant="secondary">
                            Cancel
                            </Button>
                            <Button slot="close" onClick={updateApp}>Confirm</Button>
                        </Modal.Footer>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </div>
        </div>
        </>
    );
}