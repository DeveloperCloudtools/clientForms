'use client';

import { useRouter } from "next/navigation";
import img1 from '../../../public/imgs/empresa.webp';
import img2 from '../../../public/imgs/hotel-entrance-ad.webp';
import img3 from '../../../public/imgs/grupo.jpg';
import img4 from '../../../public/imgs/client-server.png';
import '../../app/CSS/fichas.css';

export default function Home() {

  const router = useRouter();

  function handleClick(){
    router.push("/form");
  }

  return (
    <>
      <main>
        <div className="generalarea"> {/* general area */}
          <div className="row"> {/* top row area */}
            <div className="cardcontainer"> {/* card container */}
              <a href="homepage/company/create">
                <div className="card"> {/* card */}
                  <img src={img1.src} alt="Ficha de empresa"></img>
                  <h3>Ficha de Empresa</h3>
                  <div>
                    <p>Para preencher a nossa ficha de Empresa clique aqui</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="cardcontainer"> {/* card container */}
              <a href="homepage/property/create">
                <div className="card"> {/* card */}
                  <img src={img2.src} alt="Ficha de Propriedade"></img>
                  <h3>Ficha de propriedade</h3>
                  <div>
                    <p>Para preencher a nossa ficha de Hotel clique aqui</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="cardcontainer"> {/* card container */}
              <a href="homepage/group/create">
                <div className="card"> {/* card */}
                  <img src={img3.src} alt="Ficha de grupo hoteleiro"></img>
                  <h3>Ficha de Grupo Hoteleiro</h3>
                  <div>
                    <p>Para preencher a nossa ficha de Grupo Hoteleiro clique aqui</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="cardcontainer"> {/* card container */}
              <a href="homepage/cloudUser/create">
                <div className="card"> {/* card */}
                  <img src={img4.src} alt="Ficha de Cloud User"></img>
                  <h3>Ficha de Cloud User</h3>
                  <div>
                    <p>Para preencher a nossa ficha de Cloud User clique aqui</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
