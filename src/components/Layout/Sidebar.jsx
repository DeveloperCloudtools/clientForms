"use client";
import { useContext, createContext, useState, useEffect, useRef } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import { useSession, signOut } from "next-auth/react"


import Link from "next/link"; // Importando o Link do Next.js
import { FaUser } from "react-icons/fa";

import { MdSunny } from "react-icons/md";
import { FaMoon, FaGlobe, FaChevronDown, FaChevronUp } from "react-icons/fa"; // Novos ícones adicionados
import { IoMdClose } from "react-icons/io";

const SidebarContext = createContext();

export default function Sidebar({ children, expanded, setExpanded }) {
  const dropdownRef = useRef(null);

  const { data: session } = useSession(); 
  //console.log("Sidebar Session: ",session);
  
  const handleToggle = () => {
    setExpanded((curr) => !curr); // Atualiza o estado externo
  };

  useEffect(() => {
    const updateHeight = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    // Atualiza na montagem e sempre que a janela for redimensionada
    window.addEventListener('resize', updateHeight);
    updateHeight();

    return () => {
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  const [isDropdownOpen, setDropdownOpen] = useState(false); // Controle do dropdown
  const [isDarkMode, setIsDarkMode] = useState(false); // Controle do tema
  const [language, setLanguage] = useState("pt"); // Idioma padrão

  // Alternar o tema
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark"); // Adiciona o tema escuro
    } else {
      document.documentElement.classList.remove("dark"); // Remove o tema escuro
    }
  };

  const toggleDropdown = () => setDropdownOpen(!isDropdownOpen);

  useEffect(() => {
    const storedLanguage = localStorage.getItem("language");
    if (storedLanguage) {
      setLanguage(storedLanguage);
    }
  }, []);

  // Alterar o idioma e armazenar no localStorage
  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem("language", lang); // Salvar no localStorage
    setDropdownOpen(false); // Fechar o dropdown após selecionar
    window.location.reload(); // Recarregar a página para aplicar o idioma
  };
  
  return (
    <>
 <aside
  className={`fixed top-0 left-0 z-50 overflow-x-visible bg-superLightGray border-r shadow-sm transition-all duration-300 ${
    expanded ? "w-64" : "w-16"
  }`}
  style={{
    height: "calc(var(--vh, 1vh) * 100)",
    maxHeight: "calc(var(--vh, 1vh) * 100)",
  }}
>

        <nav className="h-full flex flex-col">
          <div className="relative p-4 pb-2 flex items-center gap-2">
            {/* <img
              src="/icon/extensions_sidebar.png"
              alt="logo"
              width={30}
              className={expanded ? 'block' : 'block'}
            /> */}
            <p
              className={`font-semibold text-sm overflow-hidden transition-all text-textPrimaryColor ${expanded ? 'w-64' : 'w-0'
                }`}
            >
              Formulários
            </p>
<button
  onClick={handleToggle}
  className="
    absolute
    top-4
    -right-3
    z-[60]
    p-1.5
    rounded-full
    bg-white
    border
    shadow-md
    hover:bg-gray-100
    text-textPrimaryColor
  "
  aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
>
  {expanded ? (
    <IoIosArrowBack size={15} />
  ) : (
    <IoIosArrowForward size={15} />
  )}
</button>
          </div>

          <SidebarContext.Provider value={{ expanded }}>
            <ul className="flex-1 px-3">{children}</ul>
          </SidebarContext.Provider>

          <div className="border-t flex p-3">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-[#FAE7D6]">
              <FaUser style={{ color: "#FC9D25" }} />
            </div>
            <div className={`flex justify-between items-center overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}`}>
              {/* Texto do usuário */}
              <div className="leading-4 truncate flex-1">
                {
                  !session ? <span className="text-xs text-textLabelColor truncate">
                    Not signed in
                  </span> 
                  : <h4 className="font-semibold truncate">
                    {session.user.name}
                  </h4>
                }
              </div>
              {/* Botão de dropdown */}
              <button onClick={toggleDropdown} className="ml-2 text-gray-600 flex-shrink-0">
                {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
              </button>
            </div>
            {/* Dropdown */}
            {isDropdownOpen && (
              <div ref={dropdownRef} className="absolute bottom-14 right-0 bg-background shadow-lg rounded-md p-3 w-56 z-50 text-textPrimaryColor border border-gray-200">
                <button
                  onClick={() => setDropdownOpen(false)} // ou a função que você usa para fechar o dropdown
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg font-bold"
                  aria-label="Close"
                >
                  <IoMdClose size={20}/>
                </button>
                <ul>
                  {/* Idiomas */}
                  <li className="py-2 px-3 rounded-md flex flex-row justify-between">
                    <span className="flex items-center">
                      <FaGlobe className="mr-2" />
                      Language
                    </span>
                    <select
                      className="ml-2 bg-transparent outline-none cursor-pointer"
                      value={language}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                    >
                      <option value="pt">Pt</option>
                      <option value="en">En</option>
                      <option value="es">Es</option>
                    </select>
                  </li>
                  {/* logout */}
                  <li className="py-2 px-3 rounded-md flex flex-row items-center hover:bg-gray-200"
                  onClick={() => signOut()}>
                    <CiLogout className="mr-2" />
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}

// Função utilitária para substituir underscores por espaços
function replaceUnderscores(text) {
  return text.replace(/_/g, " ");
}

// SidebarItem Component
export function SidebarItem({ icon, text, active, alert, children }) {
  const { expanded } = useContext(SidebarContext);
  const [isOpen, setIsOpen] = useState(false); // Estado para controle do submenu

  return (
    <>
      <li
        className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors group ${active
          ? "bg-[#FC9D25] text-white"
          : "hover:bg-primary-50 text-gray-600"
          }`}
        onClick={() => {
          if (children) setIsOpen((prev) => !prev); // Alterna o submenu se houver filhos
        }}
      >
        {icon}
        <span
          className={`overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"
            }`}
        >
          {replaceUnderscores(text)} {/* Aplica a função aqui */}
        </span>
        {alert && (
          <div
            className={`absolute right-2 w-2 h-2 rounded bg-primary ${expanded ? "" : "top-2"
              }`}
          />
        )}

        {!expanded && (
          <div
            className={`absolute left-full rounded-md px-2 py-1 ml-6 bg-primary text-[#BF6415] text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0`}
          >
            {replaceUnderscores(text)} {/* Aplica a função aqui */}
          </div>
        )}
      </li>

      {/* Renderizando subitens se existirem */}
      {children && isOpen && (
        <ul className={`pl-5 transition-all ${isOpen ? "block" : "hidden"}`}>
          {children}
        </ul>
      )}
    </>
  );
}

// SubMenuItem Component
export function SubMenuItem({ text, href, count, icon }) {
  const { expanded } = useContext(SidebarContext);

  return (
    <Link href={href}>
      <li
        className={`flex items-center py-2 px-3 my-1 rounded-md text-gray-600 cursor-pointer transition-all ${expanded ? "justify-start hover:bg-[#FAE7D6]" : "justify-center"}`} // Justifica no centro quando compactada
      >
        {icon && (
          <span className={`mr-2 -ml-3 ${expanded ? "" : "hover:bg-[#FAE7D6] py-2 px-3 -mt-2 -mb-2 rounded-md"} `}>
            {icon}
          </span>
        )}
        <span
          className={`overflow-hidden transition-all ${expanded ? "w-40" : "hidden"}`}
        >
          {text}
        </span>
        {count ? (
          <span className="ml-2 text-sm bg-primary text-white px-2 py-0.5 rounded">
            {count}
          </span>
        ) : null}
      </li>
    </Link>
  );
}



