
'use client';

import {Button, Drawer} from "@heroui/react";
import {Accordion} from "@heroui/react";
import { FaChevronDown } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { IoMdCreate } from "react-icons/io";
import { HiCog } from "react-icons/hi";
import { useRouter } from 'next/navigation';

function Sidebar({isOpen, setIsOpen}){

    const router = useRouter();

    const items = [
        {
            name:"Grupos",
            actions:[
                {
                    name:'Ver',
                    path:`/backoffice/group`,
                    icon: <FaEye size={19.5}/>,
                },
                {
                    name:'Criar',
                    path:`/backoffice/group/create`,
                    icon: <IoMdCreate size={19.5}/>,
                },
            ],
        },
        {
            name:"Propriedades",
            actions:[
                {
                    name:'Ver',
                    path:`/backoffice/property`,
                    icon: <FaEye size={19.5}/>,
                },
                {
                    name:'Criar',
                    path:`/backoffice/property/create`,
                    icon: <IoMdCreate size={19.5}/>,
                },
            ],
        },
        {
            name:"Empresas",
            actions:[
                {
                    name:'Ver',
                    path:`/backoffice/company`,
                    icon: <FaEye size={19.5}/>,
                },
                {
                    name:'Criar',
                    path:`/backoffice/company/create`,
                    icon: <IoMdCreate size={19.5}/>,
                },
            ],
        },
        {
            name:"Apps",
            actions:[
                {
                    name:'Gerir',
                    path:`/backoffice/apps`,
                    icon: <HiCog size={19.5}/>,
                },
            ],
        },
    ]

    return(
        <>
            <Drawer.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                <Drawer.Content placement="left" >
                <Drawer.Dialog className="w-[20%]">
                    <Drawer.Header>
                    <Drawer.Heading className="px-[16px]">Menu</Drawer.Heading>
                    </Drawer.Header>
                    <Drawer.Body>
                        <Accordion className="w-full max-w-md"
                        allowsMultipleExpanded>
                            {items.map((item, index) => (
                                <Accordion.Item key={index}>
                                <Accordion.Heading>
                                    <Accordion.Trigger>
                                    {item.icon ? (
                                        <span className="me-3 size-4 shrink-0 text-muted">{item.icon}</span>
                                    ) : null}
                                    {item.name}
                                    <Accordion.Indicator>
                                        <FaChevronDown />
                                    </Accordion.Indicator>
                                    </Accordion.Trigger>
                                </Accordion.Heading>
                                <Accordion.Panel className="pt-[2px]">
                                    <Accordion.Body>
                                        {item.actions.map((action, index) => (
                                            <div key={index}
                                            className=" border-gray-300 shadow-sm">
                                                <button onClick={() => router.push(action.path)}
                                                className="flex flex-row justify-center items-center gap-[10px] h-full w-full cursor-pointer py-[10px] rounded-md
                                                hover:scale-115 text-[13px] hover:bg-[#F58427] hover:text-white
                                                transition duration-300 ease-in-out">
                                                    {action.icon}{action.name}
                                                </button>
                                            </div>
                                        ))}
                                    </Accordion.Body>
                                </Accordion.Panel>
                                </Accordion.Item>
                            ))}
                        </Accordion>
                    </Drawer.Body>
                    <Drawer.Footer>
                        <Button slot="close" variant="secondary">
                        Close
                        </Button>
                    </Drawer.Footer>
                </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </>
    )
}
export default Sidebar;