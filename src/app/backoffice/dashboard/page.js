'use client';
import { useState, useEffect, useRef } from "react";
import "../../CSS/backOffice.css";
import axios from "axios";
import { useRouter } from 'next/navigation';

export default function BackOffice() {

  const[amount, setAmount]=useState({
    groupN:0,
    propertyN:0,
    companyN:0,
    appsN:0,
  })
  const [lastRecords, setLastRecords]=useState({
    groups:{id:0, name:""},
    properties:{id:0, name:""},
    companies:{id:0, name:""},
  })

  const router = useRouter();
  const initialized = useRef(false) // to render only once

  // initialize variables
  useEffect(() => {
    // to render only once
    if (!initialized.current) {
        initialized.current = true

        // fetch number of groups, properties, companies, apps from table counter
        fetchCounter();

        // fetch last records
        fetchLastRecords();
    }
  }, [])

  // fetch number of groups, properties, companies, apps from table counter
  const fetchCounter = async () => {
    try {
        const response = await axios.get(`/api/counter/`);

        // Verifique se a resposta contém os dados esperados
        if (response.data?.response?.length > 0) {
            const counters = response.data.response;
            //console.log("Counters: ",counters);
            
            counters.map(obj => {
              const {name, count} = obj;
              setAmount(prev => ({...prev, [name]: count}));
            });
            // dont do console log here cuz its not updated yet
        } else {
            console.warn("Nenhum dado encontrado.");
        }
    } catch (error) {
        console.error(
            "Erro ao buscar grupos:",
            error.response ? error.response.data : error.message
        );
    }
  };

  const fetchLastRecords = async () => {
    for (let [key, value] of Object.entries(lastRecords)) {
      try {
          const response = await axios.get(`/api/${key}/last`);

          // Verifique se a resposta contém os dados esperados
          if (response.data?.latest?.length > 0) {
              //response.data.latestGroup is an array with 1 obj
              const latest = response.data.latest[0];

              //update lastGroupRecord obj nested in lastRecords obj
              setLastRecords(prev => ({...prev, [key]:latest}));
              // dont do console log here cuz its not updated yet
          } else {
              console.warn("Nenhum dado encontrado.");
          }
      } catch (error) {
          console.error(
              "Erro ao buscar grupos:",
              error.response ? error.response.data : error.message
          );
      }
      
    }
  }
  
  return(
    <>
      <div className="backoffice-main">
        <div className="main">
          {/* page title */}
          <div className="flex flex-row gap-[20px] mb-[25px] pt-[25px]">
            <div>
              <h1 className="ml-[0] mr-[0] my-[0] text-[24px] font-normal pt-[9px] px-[0] pb-[4px] leading-[1.3]">
                Dashboard
              </h1>
              <p>
                Sistema de Gestão de Grupos Hoteleiros, Propriedades e Empresas
              </p>
            </div>
          </div>
          {/* cards row */}
          <div>
            {/* cards grid */}
            <div className="cardsGrid">
              {/* card */}
              <a href="group/">
                <div className="dashboardCard">
                  <div className="topBar"></div>
                  <div className="iconWrapper">
                    <img className="icon" draggable="false" alt="🏢" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e2.svg"></img>
                  </div>
                  <p className="cardNumber">{amount.groupN}</p>
                  <p className="cardLabel">Grupos Hoteleiros</p>
                  <p className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                  >Ver grupos ➝</p>
                </div>
              </a>
              {/* card */}
              <a href="property/">
                <div className="dashboardCard">
                  <div className="topBar"></div>
                  <div className="iconWrapper">
                    <img className="icon" draggable="false" alt="🏬" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e8.svg"></img>
                  </div>
                  <p className="cardNumber">{amount.propertyN}</p>
                  <p className="cardLabel">Propriedades</p>
                  <p className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                  >Ver propriedades ➝</p>
                </div>
              </a>
              {/* card */}
              <a href="company/">
                <div className="dashboardCard">
                  <div className="topBar"></div>
                  <div className="iconWrapper">
                    <img className="icon" draggable="false" alt="💼" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3ed.svg"></img>
                  </div>
                  <p className="cardNumber">{amount.companyN}</p>
                  <p className="cardLabel">Empresas</p>
                  <p className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                  >Ver empresas ➝</p>
                </div>
              </a>
              {/* card */}
              <a href="apps/">
                <div className="dashboardCard">
                  <div className="topBar"></div>
                  <div className="iconWrapper">
                    <img className="icon" draggable="false" alt="⚙️" src="https://s.w.org/images/core/emoji/17.0.2/svg/2699.svg"></img>
                  </div>
                  <p className="cardNumber">{amount.appsN}</p>
                  <p className="cardLabel">Aplicações</p>
                  <p className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                  >Ver aplicações ➝</p>
                </div>
              </a>
            </div>
          </div>
          {/* last records row */}
          <div>
            <div className="section-title">
              <img className="emoji" draggable="false" alt="📋" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f4cb.svg"></img>
              <h3>Últimos registos</h3>
            </div>
            <div className="recent-grid">
              {/* recent card */}
              <div className="recent-card">
                <div className="recent-icon">
                  <img className="emoji" draggable="false" alt="🏢" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e2.svg"></img>
                </div>
                <h4>Último grupo</h4>
                <div className="recent-name">{lastRecords.groups.name}</div>
                <button className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                onClick={() => router.push(`group/${lastRecords.groups.id}`)}
                >Ver detalhes ➝</button>
              </div>
              {/* recent card */}
              <div className="recent-card">
                <div className="recent-icon">
                  <img className="emoji" draggable="false" alt="🏬" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e8.svg"></img>
                </div>
                <h4>Última propriedade</h4>
                <div className="recent-name">{lastRecords.properties.name}</div>
                <button className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                onClick={() => router.push(`property/${lastRecords.properties.id}`)}
                >Ver detalhes ➝</button>
              </div>
              <div className="recent-card">
                <div className="recent-icon">
                  <img className="emoji" draggable="false" alt="💼" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3ed.svg"></img>
                </div>
                <h4>Última empresa</h4>
                <div className="recent-name">{lastRecords.companies.name}</div>
                <button className="text-[12px] text-[#3b82f6] no-underline font-medium cursor-pointer"
                onClick={() => router.push(`company/${lastRecords.companies.id}`)}
                >Ver detalhes ➝</button>
              </div>
            </div>
          </div>
          {/* quick actions */}
          <div>
            <div className="section-title">
              <img className="emoji" draggable="false" alt="⚡" src="https://s.w.org/images/core/emoji/17.0.2/svg/26a1.svg"></img>
              <h3>Ações rápidas</h3>
            </div>
            <div className="quick-actions">
                <div className="quick-button">
                  <button className="flex flex-row gap-[5px] items-center"
                  onClick={() => router.push(`/backoffice/group/create`)}>
                    <img className="emoji" draggable="false" alt="🏢" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e2.svg"></img>
                    <p>Criar grupo</p>
                  </button>
                </div>
                <div className="quick-button">
                  <button className="flex flex-row gap-[5px] items-center"
                  onClick={() => router.push(`/backoffice/property/create`)}>
                    <img className="emoji" draggable="false" alt="🏬" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3e8.svg"></img>
                    <p>Criar propriedade</p>
                  </button>
                </div>
                <div className="quick-button">
                  <button className="flex flex-row gap-[5px] items-center"
                  onClick={() => router.push(`/backoffice/company/create`)}>
                    <img className="emoji" draggable="false" alt="💼" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3ed.svg"></img>
                    <p>Criar empresa</p>
                  </button>
                </div>
                <div className="quick-button">
                  <button className="flex flex-row gap-[5px] items-center"
                  onClick={() => router.push(`/backoffice/apps`)}>
                    <img className="emoji" draggable="false" alt="⚙️" src="https://s.w.org/images/core/emoji/17.0.2/svg/2699.svg"></img>
                    <p>Gerir aplicações</p>
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}