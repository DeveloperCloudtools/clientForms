
'use client';

import { IoChevronDownOutline } from "react-icons/io5";

import {Button, ButtonGroup, Description, Dropdown, Label} from "@heroui/react";

function ActiveButtonGroupFilter({ isActive, setIsActive }){

    return(
        <>
            <ButtonGroup className="rounded-sm h-[38.4px]">
                <Button className="w-[98px] h-[38.4px] rounded-l-sm bg-[#fff] border border-solid border-[#949494] text-sm text-[#1e1e1e]">
                    {
                        isActive == null ? 'Ambas':
                        isActive == true ? 'Ativas':
                        'Não ativas'
                    }
                </Button>
                <Dropdown>
                    <Button
                    isIconOnly
                    aria-label="Merge options"
                    className="h-[38.4px] rounded-r-sm bg-[#08872B] bg-[#fff] border border-solid border-[#949494] text-sm text-[#1e1e1e] data-hovered:bg-[#e0e0e0]"
                    >
                        <ButtonGroup.Separator />
                        <IoChevronDownOutline />
                    </Button>
                    {/* 134px is button + chevron + separator width */}
                    <Dropdown.Popover className="min-w-[134px] rounded-sm" placement="bottom end">
                    <Dropdown.Menu className="w-[100%]">
                        <Dropdown.Item
                        className="flex flex-col items-start gap-1 rounded-none w-[100%]"
                        onClick={() => (setIsActive(null))} 
                        >
                        <Label>Ambas</Label>
                        </Dropdown.Item>
                        <Dropdown.Item
                        className="flex flex-col items-start gap-1 rounded-none w-[100%]"
                        onClick={() => (setIsActive(true))} 
                        >
                        <Label>Ativas</Label>
                        </Dropdown.Item>
                        <Dropdown.Item
                        className="flex flex-col items-start gap-1 rounded-none w-[100%]"
                        onClick={() => (setIsActive(false))} 
                        >
                        <Label>Não ativas</Label>
                        </Dropdown.Item>
                    </Dropdown.Menu>
                    </Dropdown.Popover>
                </Dropdown>
            </ButtonGroup>
        </>
    )
}
export default ActiveButtonGroupFilter;