'use client';
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar, { SidebarItem, SubMenuItem } from "./Sidebar";
import NavBar from "./Navbar";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { FaLayerGroup } from "react-icons/fa";
import { AiFillDatabase } from "react-icons/ai";
import { BsBriefcaseFill } from "react-icons/bs";
import { FaHotel } from "react-icons/fa6";
import { TbAppsFilled } from "react-icons/tb";
import { FaUser } from "react-icons/fa";

export default function SidebarWrapper({ children }) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const sidebarItems = {
    Dashboard: {
      icon: <TbLayoutDashboardFilled />,
      items: [
        { ref: "/backoffice/dashboard", label: "Dashboard", icon: <TbLayoutDashboardFilled /> },
      ],
    },
    Formulários: {
      icon: <AiFillDatabase />,
      items: [
        { ref: "/backoffice/group", label: "Grupos", icon: <FaLayerGroup /> },
        { ref: "/backoffice/company", label: "Empresas", icon: <BsBriefcaseFill /> },
        { ref: "/backoffice/property", label: "Propriedades", icon: <FaHotel /> },
        { ref: "/backoffice/apps", label: "Apps", icon: <TbAppsFilled /> },
        { ref: "/backoffice/bouser", label: "Utilizadores BO", icon: <FaUser /> },
      ],
    },
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const showSidebar = pathname?.startsWith("/backoffice") && pathname !== "/backoffice/login";

  return (
    <div className="min-h-screen flex flex-col">
      {showSidebar && isMobile ? (
        <NavBar listItems={sidebarItems} />
      ) : (
        showSidebar && !isMobile && (
          <Sidebar expanded={expanded} setExpanded={setExpanded}>
            {Object.entries(sidebarItems).map(([key, section]) => (
              <SidebarItem key={key} text={key} icon={section.icon} active={section.active}>
                {section.items.map((item, index) => (
                  <SubMenuItem
                    key={index}
                    text={item.label}
                    href={item.ref}
                    icon={item.icon} // Adicione o ícone ao submenu
                    active={item.active}
                    count={item.count}
                    onClick={item.onClick}
                  />
                ))}
              </SidebarItem>
            ))}
          </Sidebar>
        )
      )}

      <main
        className={`flex-1 min-h-screen overflow-y-clip relative transition-all duration-300 bg-background ${isMobile || !showSidebar ? "p-0" : "ml-16"
          }`}
        style={{
          marginLeft: isMobile || !showSidebar ? "0" : expanded ? "16rem" : "4rem",
        }}
      >
        {children}
      </main>

    </div>
  );
}
