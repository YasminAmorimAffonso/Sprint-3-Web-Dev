
import './Rodape1.css'

import { Link } from 'react-router-dom'

function Rodape1() {


    return (
        <>

            <footer className='w-full flex flex-col w-full items-center pb-10 lg:justify-center p-10' id='footer-rodape1'>

                <div className='flex flex-col justify-align items-center p-5 mr-90 md:flex-row w-full p-10 lg:justify-center ml-75'>

                    <img src="/assets/imgs/logoBranca.svg" alt="" className='w-20 mb-5 md:w-35 lg:w-50' />

                    <div className='flex flex-col justify-around items-center h-1/3 lg:w-1/3 lg:flex-row w-50 ml-25'>

                        <img src="/assets/imgs/divisoria3.png" alt="" className='h-5 mt-5 mb-5 md:w-75 lg:rotate-90' />

                        <div className='flex flex-col mt-5 mb-5 w-full h-25 justify-evenly md:h-50'>

                            <div className='flex flex-row w-full justify-between'>

                                <Link to="/" className='text-[20px] md:text-[35px] lg:mr-5'><p id='p-rodape1'>Home</p></Link>

                                <Link to="/campeonatos" className='text-[20px] md:text-[35px]'><p id='p-rodape1'>Campeonatos</p></Link>

                            </div>

                            <div className='flex flex-row w-full justify-between'>

                                <Link to="/sobrenos" className='mr-5 text-[20px] md:text-[35px]'><p id='p-rodape1'>Sobre Nós</p></Link>

                                <Link to="/loja" className='text-[20px] md:text-[35px]'><p id='p-rodape1'>Loja</p></Link>

                            </div>

                        </div>

                        <img src="/assets/imgs/divisoria3.png" alt="" className='h-5 mt-5 mb-5 md:w-75 lg:rotate-90' />

                    </div>

                    <div className='flex items-center justify-center flex-col w-1/3 mt-5 mb-5 md: w-2/3'>

                        <h2 id='titulo-rodape1' className='text-[25px] mb-5 w-25 md:text-[45px] w-45'>Nossas redes</h2>

                        <div className='flex flex-row justify-center items-center'>

                            <a href="https://www.instagram.com/passaabola/" className='lg:w-20 h-20 mb-7'><img src="/assets/imgs/vetorInstagram.png" alt="Instagram" /></a>

                            <a href="https://www.youtube.com/@passabola" className='lg:w-25 h-25'><img src="/assets/imgs/vetorYoutube.png" alt="Youtube" /></a>

                        </div>

                        <div className='flex flex-row justify-around items-center lg:mr-8'>

                            <a href="https://www.tiktok.com/@passabola" className='lg:w-25 h-25 mr-4'><img src="/assets/imgs/vetorTikTok.png" alt="Tik Tok" /></a>

                            <a href="" className='lg:w-15 h-15'><img src="/assets/imgs/vetorSpotify.png" alt="Spotify" /></a>

                        </div>

                    </div>

                </div>

                <img src="/assets/imgs/divisoria3.png" alt="" className='w-3/4 mb-5 mt-5 md:w-1/2 lg:h-5'/>

                <p id='p-rodape1' className='md:text-[25px]'>@2025 - Passa a Bola</p>


            </footer>

        </>
    )
}

export default Rodape1
