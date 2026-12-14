import { useState } from "react";
import Link from "next/link";
import { IoMenu } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { FaGlobe, FaMoon } from "react-icons/fa"; // Novos ícones adicionados

import { MdSunny } from "react-icons/md";

function replaceUnderscores(text) {
  return text.replace(/_/g, " ");
}

export default function NavBar({ listItems }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState(new Set());
  const [userMenuOpen, setUserMenuOpen] = useState(false); // Novo estado para o menu do usuário

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const toggleSubmenu = (key) => {
    setOpenMenus((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const toggleUserMenu = () => {
    setUserMenuOpen((prev) => !prev); // Alterna o estado do menu do usuário
  };

  const [isDarkMode, setIsDarkMode] = useState(false); // Controle do tema

  // Alternar o tema
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark"); // Adiciona o tema escuro
    } else {
      document.documentElement.classList.remove("dark"); // Remove o tema escuro
    }
  };

  // Alterar o idioma e armazenar no localStorage
  const handleLanguageChange = (lang) => {
    localStorage.setItem("language", lang); // Salvar no localStorage
    window.location.reload(); // Recarregar a página para aplicar o idioma
  };

  return (
    <nav className="w-full sticky top-0 z-50 flex items-center justify-between p-4 bg-white shadow-md">
      {/* Logo */}
      <div className="flex !flex-row !items-center gap-2">
        {/* <img
          src="/icon/extensions_sidebar.png"
          alt="extensions"
          width={30}
          height={30}
        /> */}
        <div className="font-semibold text-textPrimaryColor text-sm mt-1">Formulários</div>
      </div>

      {/* Dropdown for hotel selection inside the menu */}
      <button onClick={toggleMenu} className="text-textPrimaryColor text-2xl">
        <IoMenu />
      </button>

      {/* Fullscreen Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col p-6 overflow-auto">
          <div className="flex justify-between items-center mb-4 -mt-3">
            <div className="flex !flex-row !items-center gap-2">
              {/* <img
                src="/icon/extensions_sidebar.png"
                alt="extensions"
                width={30}
                height={30}
              /> */}
              <div className="font-semibold text-textPrimaryColor text-sm mt-1">Formulários</div>
            </div>
            <button onClick={toggleMenu} className="text-2xl text-textPrimaryColor">
              &times;
            </button>
          </div>

          <ul>
            {Object.entries(listItems).map(([key, section]) => (
              <li key={key} className="mb-4">
                {/* Cabeçalho da seção com ícone */}
                <div
                  className="flex items-center justify-between cursor-pointer font-bold text-textPrimaryColor mb-2"
                  onClick={() => toggleSubmenu(key)}
                >
                  <div className="flex items-center gap-2">
                    {section.icon}
                    {replaceUnderscores(key)}
                  </div>
                  {section.items && (
                    <span className="text-sm text-gray-600">
                      {openMenus.has(key) ? <IoIosArrowUp size={15} /> : <IoIosArrowDown size={15} />}
                    </span>
                  )}
                </div>

                {/* Submenus */}
                {openMenus.has(key) && (
                  <ul className="pl-4">
                    {section.items.map((item, index) => (
                      <li key={index} className="mb-2">
                        <Link
                          href={item.ref}
                          className="flex items-center gap-2 py-2 !text-textPrimaryColor"
                          onClick={toggleMenu}
                        >
                          {item.icon} {/* Ícone do submenu */}
                          {replaceUnderscores(item.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col">
            <div className="flex flex-row justify-between">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary">
                  <FaUser />
                </div>
                <div className="ml-3 text-textPrimaryColor text-center">
                  <p className="font-medium">
                    Guest
                  </p>
                  <span className="text-xs text-gray-600 ml-3">
                    Not signed in
                  </span>
                </div>
                <div className="relative">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center justify-center w-full py-2 text-sm text-gray-700"
                  >
                    <IoIosArrowDown className="ml-2" />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute bottom-full bg-background text-textPrimaryColor shadow-lg rounded mb-2 w-48">
                      <ul className="py-2">
                        <li>
                          <div className="flex items-center justify-between px-4 py-2 text-sm text-textPrimaryColor">
                            <span>Ver</span>
                            <button
                              onClick={toggleTheme}
                              className="relative w-20 h-8 flex items-center bg-gray-300 rounded-full transition"
                            >
                              {/* Sol - lado esquerdo */}
                              <div
                                className={`absolute left-2 top-1/2 transform -translate-y-1/2 transition ${isDarkMode ? "opacity-100 text-gray-400" : "opacity-0"
                                  }`}
                              >
                                <MdSunny size={18} />
                              </div>

                              {/* Lua - lado direito */}
                              <div
                                className={`absolute right-2 top-1/2 transform -translate-y-1/2 transition ${isDarkMode ? "opacity-0" : "opacity-100 text-gray-400"
                                  }`}
                              >
                                <FaMoon size={18} />
                              </div>

                              {/* Botão deslizante */}
                              <span
                                className={`absolute w-6 h-6 bg-white rounded-full shadow-md transform transition ${isDarkMode ? "translate-x-12" : "translate-x-0"
                                  } flex items-center justify-center z-10`}
                              >
                                {isDarkMode ? (
                                  <FaMoon size={14} className="text-orange-400" />
                                ) : (
                                  <MdSunny size={14} className="text-orange-400" />
                                )}
                              </span>
                            </button>
                          </div>
                        </li>
                        <li className="py-2 px-3 rounded-md flex flex-row justify-between">
                          <span className="flex items-center">
                            <FaGlobe className="mr-2" />
                            idioma
                          </span>
                          <select
                            className="ml-2 bg-transparent outline-none cursor-pointer"
                            onChange={(event) => handleLanguageChange(event.target.value)}
                          >
                            <option value="pt">Pt</option>
                            <option value="en">En</option>
                            <option value="es">Es</option>
                          </select>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}