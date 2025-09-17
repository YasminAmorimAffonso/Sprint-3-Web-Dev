import React from 'react';
import fundoRosa from '../public/assets/imgs/fundoRosa.png';
import Cabecalho1 from './components/Cabecalho1';
import Rodape1 from './components/Rodape1';

export default function LoginPage() {
    return (

        <div>

            <Cabecalho1 />

            <div className="min-h-screen flex flex-col">



                <main className="flex justify-center items-center flex-1 p-6 bg-gray-100">
                    <section
                        className="form-container"
                        style={{
                            backgroundImage: `url(${fundoRosa})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}
                    >
                        <h2 >Bem-Vindo(a)</h2>
                        <p >Faça login para continuar</p>

                        <form className="flex flex-col gap-3">
                            <div className="text-left">
                                <label For="email" className="email">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    className="email"
                                />
                            </div>

                            <div className="password-wrapper">
                                <label htmlFor="senha" className="text-white text-sm mb-1 block">
                                    Senha
                                </label>
                                <div className="label">
                                    <input
                                        id="senha"
                                        type="password"
                                        required
                                        className=""
                                    />
                                    <span className="show-password">

                                    </span>
                                </div>
                            </div>

                            <a href="#" className="forgot">
                                Esqueci minha senha
                            </a>

                            <button
                                type="submit"
                                className="btn-login"
                            >
                                Login
                            </button>
                        </form>

                        <p className="signup-text">
                            Ainda não possui uma conta?{' '}
                            <a href="#" className="underline font-bold hover:text-pink-200">
                                Cadastre-se
                            </a>
                        </p>
                    </section>
                </main>


            </div>

            <Rodape1 />
        </div>
    );
}
