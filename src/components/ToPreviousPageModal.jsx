
'use client';

import {Button, Modal} from "@heroui/react";
import { IoMdExit } from "react-icons/io";
import { useRouter } from 'next/navigation';

function ToPreviousPageModal({ previousPage, isOpen, setIsOpen }){

    const router = useRouter();

    if (isOpen==true) {
        return(
            <>
                <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Antes de sair...</Modal.Heading>{/* capitalize 1st letter */}
                        </Modal.Header>
                        <Modal.Body>
                            <p>
                                ...ainda existem conexões por aprovar. Quer mesmo sair?
                            </p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button slot="close" variant="secondary">
                            Cancelar
                            </Button>
                            <Button slot="close" onClick={() => router.push(previousPage)}>
                                Confirmar
                            </Button>
                        </Modal.Footer>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </>
        )
    }
    
    return(
        <>
        </>
    )
}
export default ToPreviousPageModal;