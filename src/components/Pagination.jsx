'use client';

function Pagination({counter, currentPage, pages, setCurrentPage}){


    return(
        <>
            <div className="flex flex-row mt-[15px] mb-[15px] gap-[10px] justify-end items-center">
                <div>{counter} itens</div>
                {
                    currentPage == 1 ? null
                    : <div className="flex gap-[5px]">
                        <button 
                        className="bg-[0_0] border-[1px] border-solid border-[black] rounded-[2px] inline-block no-underline text-[13px] font-medium leading-[2.92307692] min-h-[40px] m-0 px-[16px] py-[0] cursor-pointer" 
                        onClick={() => setCurrentPage(1)}>«</button>
                        <button 
                        className="bg-[0_0] border-[1px] border-solid border-[black] rounded-[2px] inline-block no-underline text-[13px] font-medium leading-[2.92307692] min-h-[40px] m-0 px-[16px] py-[0] cursor-pointer" 
                        onClick={() => setCurrentPage(currentPage-1)}>‹</button>
                    </div>
                }
                {/* <div className="flex flex-row items-center gap-[10px]">
                    Página
                    <input 
                    className="bg-white border-[1px] border-solid border-[grey] rounded-[2px] text-[13px] font-medium leading-[2.92307692] min-h-[40px] max-w-[50px] m-0 px-[16px] py-[0]"
                    type="text" 
                    inputMode="numeric" 
                    name="currentPage" 
                    value={currentPage} 
                    maxLength="2" 
                    onChange={handlePage} 
                    >
                    </input>
                    <p>de {pages}</p>
                </div> */}
                <p>{currentPage} de {pages}</p>
                {
                    currentPage == pages ? null
                    : <div className="flex gap-[5px]">
                        <button 
                        className="bg-[0_0] border-[1px] border-solid border-[black] rounded-[2px] inline-block no-underline text-[13px] font-medium leading-[2.92307692] min-h-[40px] m-0 px-[16px] py-[0] cursor-pointer" 
                        onClick={() => setCurrentPage(currentPage+1)}>›</button>
                        <button 
                        className="bg-[0_0] border-[1px] border-solid border-[black] rounded-[2px] inline-block no-underline text-[13px] font-medium leading-[2.92307692] min-h-[40px] m-0 px-[16px] py-[0] cursor-pointer" 
                        onClick={() => setCurrentPage(pages)}>»</button>
                    </div>
                }
            </div>
        </>
    )
    
}
export default Pagination;