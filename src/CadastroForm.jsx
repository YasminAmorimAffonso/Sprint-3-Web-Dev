import React from 'react';
import "./CadastroForm.css";
import { Link } from 'react-router-dom'
import Cabecalho1 from './components/Cabecalho1';
import Rodape1 from './components/Rodape1';

export default function CadastroPage() {
    return (
        <div className="min-h-screen flex flex-col">

            <Cabecalho1 />


            <main className="flex justify-center items-center flex-1 bg-gray-100 p-10 pt-50 text-center">
                <section
                    class="form-container"
                    style={{
                        backgroundImage: `url(${fundoVerde})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                >
                    <h2 className="text-white text-xl font-bold mb-1 p-50">É novo(a) por aqui?</h2>
                    <p className="text-white mb-4">Crie uma conta</p>

                    <form className="flex flex-col gap-3">
                        <div className="text-left">
                            <label htmlFor="nome" className="text-white text-sm mb-1 block self-center">Nome</label>
                            <input
                                id="nome"
                                type="text"
                                required
                                className="w-full rounded-full p-2 text-gray-800 outline-none"
                            />
                        </div>

                        <div className="text-left">
                            <label htmlFor="sobrenome" className="text-white text-sm mb-1 block">Sobrenome</label>
                            <input
                                id="sobrenome"
                                type="text"
                                required
                                className="w-full rounded-full p-2 text-gray-800 outline-none"
                            />
                        </div>

                        <div className="text-left">
                            <label htmlFor="email" className="text-white text-sm mb-1 block">Email</label>
                            <input
                                id="email"
                                type="email"
                                required
                                className="w-full rounded-full p-2 text-gray-800 outline-none"
                            />
                        </div>

                        <div className="text-left">
                            <label htmlFor="senha" className="text-white text-sm mb-1 block">Senha</label>
                            <input
                                id="senha"
                                type="password"
                                required
                                className="w-full rounded-full p-2 text-gray-800 outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-cadastrar"
                        >
                            Cadastrar
                        </button>
                    </form>

                    <p className="text-white text-xs mt-3">
                        Já possui uma conta?{' '}
                        <Link to="/login" className="underline font-bold hover:text-pink-200">Login</Link>
                    </p>
                </section>
            </main>

            <Rodape1 />



        </div>
    );
}
