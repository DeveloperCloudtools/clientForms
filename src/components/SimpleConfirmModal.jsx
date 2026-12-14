
'use client';

import {Button, Modal} from "@heroui/react";
import { IoMdExit } from "react-icons/io";
import { useRouter } from 'next/navigation';
import { GiCancel } from "react-icons/gi";
import { IoCheckmarkSharp } from "react-icons/io5";

function SimpleConfirmModal({ isOpen, setIsOpen, text, onConfirmFunction }){

    const router = useRouter();
    let phrases = text.split('\n');

    if (isOpen) {
        return(
            <>
                <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Confirmar</Modal.Heading>{/* capitalize 1st letter */}
                        </Modal.Header>
                        <Modal.Body>
                            <div className="text-base">
                                {
                                    phrases.map( (sentence, index) => (
                                        <p key={index}>{sentence}</p>
                                    ))
                                }
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button className="flex flex-row gap-[5px]" slot="close" variant="secondary">
                                <GiCancel /> Cancelar
                            </Button>
                            <Button className="flex flex-row gap-[5px]" slot="close" onClick={onConfirmFunction}>
                                <IoCheckmarkSharp /> Confirmar
                            </Button>
                        </Modal.Footer>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </>
        )
    }
}
export default SimpleConfirmModal;