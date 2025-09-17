import './Home.css'
import { useState } from 'react'
import Cabecalho1 from './components/Cabecalho1'
import Rodape1 from './components/Rodape1'
import { Link } from 'react-router-dom'

function Home() {


  return (
    <>


      <div className='overflow-hidden' id='body-home'>

        <Cabecalho1 className='mt-5' />

        <img src="/assets/imgs/divisoria1.png" alt="" className=' absolute h-30 w-150 mt-80 z-1 md:w-200 mt-105 lg:w-400 h-60 mt-195' />

        <div className='flex flex-col h-[400px] w-150 mr-10 mt-5 items-center z-1 md: w-[900px] h-[500px] lg:w-500 pt-25 h-[900px]' id='sec1-home'>

          <div className='flex flex-row pt-40 justify-evenly w-1/3 -ml-125 md:w-2/3 '>

            <img src="/assets/imgs/marta.png" alt="Marta" className='w-[150px] h-[200px] ml-7 z-0 md:w-[250px] h-[300px] ml-35 lg:w-[500px] h-[600px] ml-0' />


            <img src="/assets/imgs/oPassaABolaEstaDeCasaNova.png" alt="O Passa a Bola está de Casa Nova!" className='w-[200px] h-[100px] mt-10 z-0 md:w-[300px] h-[150px] ml-25 lg:w-[600px] h-[300px]' />

          </div>

        </div>

        <div className='bg-[#E3E0DC] z-0 pt-25 pl-5 h-full flex flex-row pb-35 lg:pt-50'>

          <div className='flex flex-col md:pl-10 mt-20'>

            <img src="/assets/imgs/paraosapaixonados.png" alt="" className='w-[175px] h-[45px] mb-5 md:w-[225px] h-[65px] lg:w-[400px] h-[75px]' />

            <p id='pg-home' className='w-[175px] text-[13px] md:w-2/3 lg: text-[25px]'>Se você respira futebol feminino, chegou ao lugar certo.Este é o espaço feito para quem vibra nas arquibancadas, joga nos campos e acredita no poder transformador desse esporte. Aqui, você encontra conteúdo pensado para aproximar ainda mais fãs, clubes e atletas, em um ambiente que celebra cada conquista e dá visibilidade ao que realmente importa: a paixão pelo futebol feminino.</p>

          </div>

          <img src="/assets/imgs/logoColoridoSvg.svg" alt="" className='w-35 mt-15 md:w-[250px] mr-20 lg:w-[400px]' />

        </div>

        <img src="/assets/imgs/divisoria2.png" alt="" className=' absolute -mt-30 -ml-15 z-1 md:w-[400px] lg:w-[600px]' />

        <div className='bg-[#E3E0DC] h-[400px] flex flex-col pt-35 pb-50 pr-5 items-end lg:pt-75 pb-100'>

          <img src="/assets/imgs/lojaDoPab.png" alt="" className='w-[120px] h-[35px] mb-5 lg:w-[250px] h-[75px]' />

          <p id='pg-home' className='text-end text-[13px] w-11/12 pb-5 lg:text-[25px]'>A Loja do PAB, o espaço onde o futebol feminino ganha forma, cor e atitude. Aqui, você encontra produtos licenciados que celebram a força, a garra e a beleza das mulheres no esporte — com a qualidade e o estilo que só a Passa a Bola oferece.</p>

          <h3 id='h3-home' className='text-[17px] lg:text-[34px] mt-20'>Conheça nossos produtos</h3>

        </div>

        <img src="/assets/imgs/divisoria3.png" alt="" className=' absolute w-[300px] ml-5 z-1 md:ml-[250px] lg:ml-130 w-[500px]' />

        <div className='bg-[#E3E0DC] z-0 pt-25 pl-5 h-full flex flex-col pb-35 justify-center items-center lg: pt-50'>

          <div className='md:flex flex-row'>

            <div className='flex flex-col'>

              <img src="/assets/imgs/campeonatos.png" alt="" className='w-[250px] h-[50px] mb-5 md:ml-10 lg:w-[400px] h-[100px]' />

              <p id='pg-home' className='w-11/12 md:w-4/5 ml-10 lg:text-[25px] w-[300px]'>O Campeonato Passa a Bola é a celebração do futebol feminino em sua forma mais vibrante e competitiva, reunindo atletas de todas as regiões para mostrar talento, garra e paixão pelo esporte. No nosso site, você encontra uma seção exclusiva dedicada ao campeonato, onde é possível realizar a inscrição, acompanhar o cronograma completo das partidas e se manter por dentro de todas as novidades e resultados. Seja participante ou torcedora, essa é a sua chance de fazer parte de uma experiência única que conecta comunidades, promove o futebol feminino e transforma cada jogo em um verdadeiro espetáculo.</p>

            

            </div>

            <img src="/assets/imgs/jogadora2.svg" alt="" className='scale-x-[-1] w-65 h-87 md:mr-10 lg:w-145 h-167' />

          </div>



          <Link to="/campeonatos" className='p-3 pl-7 pr-7 rounded-full hover:scale-105 transition ease-in-out duration-300 lg:p-15 w-75 text-[30px] text-center' id='link-home'>Inscreva-se</Link>

        </div>




        <div className='bg-[#E3E0DC] z-0 pt-25 pl-5 h-full flex flex-col pb-35 md:flex-row md:-ml-10'>

          <div id='card-home' className='rounded-2xl h-70 mb-5 w-1/2 ml-17 md:w-50 h-80 mt-10 lg:w-75 h-130 ml-75'>

            <a href="https://www.instagram.com/passaabola/" className='group '>

              <p id='t-home' className='p-5 text-[20px] lg:text-[40px] ml-8'>Cortes do PAB</p>

              <p id='p-home' className='hidden group-hover:block p-5 w-40 md:w-40 lg:w-70 text-[25px]'>Os melhores momentos do Passa a Bola em vídeos curtos e cheios de energia.</p>

              <img src="/assets/imgs/cortesDoPab.png" alt="" className='w-30 h-40  border-3 border-[#D25872] m-5 group-hover:hidden md:w-40 h-50 lg:w-70 h-90 ml-3' />

            </a>

          </div>

          <div className='md:-mt-10'>

            <div className='mb-5 flex flex-col justify-center item-center md:flex-row'>

              <div id='card-home' className='mb-5 rounded-2xl h-50 ml-6 w-4/5 md:w-60 lg:h-50 w-100 mr-10' >

                <a href="https://www.youtube.com/playlist?list=PLxa3TGtdFp-3wep26gKSmx-lM3Z8_ZWvw" className='group'>

                  <p id='t-home' className='p-5 ml-4 text-[20px] group-hover:block'>Chega Mais - Youtube</p>

                  <p id='p-home' className='hidden w-2/3 ml-8 group-hover:block'>Bate-papo descontraído sobre futebol e muito mais, com convidados especiais e muita resenha.</p>

                  <img src="/assets/imgs/chegaMais.png" alt="" id='img-home' className='ml-5 border-3 border-[#D25872] w-50 h-25 rounded-2xl group-hover:hidden md:w-40 h-20 ml-10' />

                </a>

              </div>

              <div id='card-home' className='b-5 rounded-2xl h-50 w-4/5 ml-6 md:h-45 w-50 lg:h-50 w-70'>

                <a href="https://www.youtube.com/playlist?list=PLxa3TGtdFp-3RMHdpDdcM10NAPG35wrCS" className='group'>

                  <p id='t-home' className='p-5 ml-4 text-[20px] md:w-50 group-hover:block'>Faz gol ou passa a bola</p>

                  <p id='p-home' className='hidden w-2/3 ml-8 md:w-4/5 group-hover:block'>Desafios e entrevistas com jogadoras, ex-jogadoras e influenciadoras, testando seus conhecimentos e habilidades.</p>

                  <img src="/assets/imgs/fazGolOuPassaABola.png" alt="" id='img-home' className='ml-7 border-3 border-[#D25872] w-50 h-25 rounded-2xl md:w-40 h-10 lg:w-55 h-30 group-hover:hidden' />

                </a>

              </div>

            </div>


            <div className='mb-5 md:flex flex-row'>

              <div id='card-home' className='b-5 rounded-2xl h-50 w-4/5 ml-6 md:w-50 lg:mt-25 ml-15 mr-45'>

                <a href="https://www.youtube.com/playlist?list=PLxa3TGtdFp-3kuhXMlQPI80_mSqAQu8qO" className='group'>

                  <p id='t-home' className='p-5 ml-4 text-[20px] group-hover:block'>FALA, BEBÊ</p>

                  <p id='p-home' className='hidden w-2/3 ml-8 group-hover:block'>Podcast que vai além das quatro linhas, com histórias, risadas e muito futebol feminino.</p>

                  <img src="/assets/imgs/falaBebe.png" alt="" id='img-home' className='ml-5 border-3 border-[#D25872] w-50 h-25 rounded-2xl md:w-35 h-25  group-hover:hidden' />

                </a>


              </div>

              <div id='card-home' className='rounded-2xl h-90 mb-5 w-1/2 ml-17 mt-5 md:h-70 w-45'>

                <a href="https://www.instagram.com/passaabola/" className='group'>

                  <p id='t-home' className='p-5 text-[20px] md:text-center group-hover:block'>Chega Mais - Instagram</p>

                  <p id='p-home' className='hidden group-hover:block p-5 w-40 md:ml-5'>Conteúdo rápido e divertido sobre o universo do futebol feminino, com memes, bastidores e muito mais.</p>

                  <img src="/assets/imgs/chegaMaisInsta.png" alt="" id='img-home' className='w-30 h-40 border-3 border-[#D25872] m-5 md:ml-8 -mt-3 group-hover:hidden' />

                </a>

              </div>

            </div>

          </div>

        </div>

        <div id='ultSec-home' className='flex flex-col justify-center items-center pt-25 pb-25 pl-5 '>

          <h1 id='tUlt-home' className='text-[20px] ml-12 md: text-[30px] ml-40'>Uma nova forma de consumir o <img src="/assets/imgs/futebolFeminino.png" alt="" className='-ml-15 md:-ml-27' /></h1>

          <img src="/assets/imgs/formatos.png" alt="" />

        </div>

        <Rodape1 />

      </div >

    </>
  )
}

export default Home
