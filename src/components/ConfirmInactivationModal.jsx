
'use client';

import {Button, Modal} from "@heroui/react";
import axios from "axios";

function ConfirmInactivationModal({ isOpen, setIsOpen, obj, objType}){

    function handleInactivation(id) {

        let newObj=obj;
        newObj.active=false;
        let type = ['propriedade', 'grupo', 'empresa'];
        let typePath = ['properties', 'groups', 'companies'];
        let matchIndex = type.findIndex((element) => element == objType);
        
        const updateActive = async () => {
            try {
                const response = await axios.patch(`/api/${typePath[matchIndex]}/${id}`,
                    {
                        obj:newObj,
                    }
                );
                console.log(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                console.log("Request completed");
            }
        };
        updateActive();
    }

    if (obj!=null) {
        return(
            <>
                <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Inativar {objType.substring(0, 1).toUpperCase() + objType.substring(1).toLowerCase()}.</Modal.Heading>{/* capitalize 1st letter */}
                        </Modal.Header>
                        <Modal.Body>
                            <p>
                                Tem a certeza de que pretende inativar 
                                {
                                    objType == 'grupo' ? ' o ' : ' a '
                                } 
                                {objType} <strong>{obj.name}</strong>?
                            </p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button slot="close" variant="secondary">
                            Cancelar
                            </Button>
                            <Button slot="close" onClick={() => handleInactivation(obj.id)}>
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
export default ConfirmInactivationModal;