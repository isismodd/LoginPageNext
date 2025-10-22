"use client"; 

import React from 'react';
import { useRouter } from 'next/navigation'; 

export default function Home() {
      
      const router = useRouter();
      
      const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
          event.preventDefault(); 
          
          const form = event.currentTarget;
          const username = (form.elements.namedItem('username') as HTMLInputElement).value;
          const password = (form.elements.namedItem('password') as HTMLInputElement).value;

          console.log(`Tentativa de login para: ${username}`);
          router.push('/game');
      };
  
      return(
  
          <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
              
              
              <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl">
                  
                  {/* Títulos */}
                  <div className="text-center">
                      <h1 className="text-3xl font-bold text-gray-800 mb-1">Simulador de 21</h1>
                      <p className="text-sm text-gray-500 mb-6">Tente chegar próximo de 21 sem ultrapassar</p>
                      <h2 className="text-2xl font-semibold text-gray-700">Login</h2>
                  </div>
  
                  {/* Formulário */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                      
                      {/* Campo Nome de Usuário */}
                      <div>
                          <label 
                              htmlFor="username" 
                              className="block text-sm font-medium text-gray-900 mb-1"
                          >
                              Nome de Usuário
                          </label>
                          <input 
                              type="text" 
                              id="username" 
                              name="username" 
                              required 
                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500 placeholder-gray-500"
                              placeholder="Seu nome de usuário"
                          />
                      </div>
                      
                      {/* Campo Senha */}
                      <div>
                          <label 
                              htmlFor="password" 
                              className="block text-sm font-medium text-black mb-1"
                          >
                              Senha
                          </label>
                          <input 
                              type="password" 
                              id="password" 
                              name="password" 
                              required 
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500 placeholder-gray-500"
                              placeholder="Sua senha"
                          />
                      </div>
                      
                      {/* Botão de Entrar */}
                      <button 
                          type="submit" 
                          className="w-full py-2 mt-4 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                          Entrar
                      </button>
                  </form>
              </div>
          </div>
      )
}
