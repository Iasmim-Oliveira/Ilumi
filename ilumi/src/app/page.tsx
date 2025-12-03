import { Diagnostico } from "@/components/diagnostico";
import { Problema } from "@/components/problema";
import { Faixa } from "@/components/faixa";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { Parceria } from "@/components/parceria";
import Metodologia from "@/components/metodologia";
import Image from "next/image";
import Resultados from "@/components/resultados";
import VideoCards from "@/components/videoCards";
import Clientes from "@/components/clientes";
import Example from "@/components/example";
import { Decolar } from "@/components/decolar";

export default function Home() {
  return (
    <div className="flex items-center justify-center font-sans dark:bg-black">
      <main className="relative flex min-h-screen w-full flex-col bg-white dark:bg-black">
        {/* Cabeçalho */}
        <header className="flex flex-row justify-between max-w-7xl mx-auto w-full items-center mt-4 px-4 sm:px-6 lg:px-8">
          <Image
            className="dark:invert"
            src="/uri-logo.svg"
            alt="Logo da Uri"
            width={100}
            height={20}
            priority
          />
          <Header />
        </header>
        
        <section className="flex flex-col text-pretty md:text-balance text-base max-w-7xl mx-auto w-full font-medium sm:flex-row mt-10 sm:mt-16 lg:mt-20 px-4 sm:px-6 lg:px-8">
          <Intro />
        </section>

        {/* Bola amarela sobreposta */}
        <div
          className="mx-auto -mb-6 sm:-mb-8 size-16 sm:size-20
                     bg-yellow-400 hover:bg-yellow-500 rounded-full 
                     transition-all duration-300 hover:shadow-lg 
                     border-12 sm:border-24 border-white z-50"
        ></div>
        
        <article className="w-full">
          <Problema />
          
          <div className="w-full overflow-hidden">
            <Faixa />
          </div>
          
          <div className="flex flex-col text-pretty md:text-balance text-base max-w-7xl mx-auto w-full font-medium sm:flex-row mt-10 sm:mt-16 lg:mt-20 px-4 sm:px-6 lg:px-8">
            <Parceria />
          </div>
          
          <div className="w-full">
            <Metodologia />
          </div>
          
          <div className="flex flex-col text-pretty md:text-balance text-base max-w-7xl mx-auto w-full font-medium sm:flex-row mt-10 sm:mt-16 lg:mt-20 px-4 sm:px-6 lg:px-8">
            <Diagnostico />
          </div>
          
          <div className="w-full">
            <Resultados />
          </div>
        </article>
        
        <section className="w-full">
          <div className="w-full">
            <VideoCards />
          </div>
          
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <Clientes />
          </div>
          
          <div className="w-full overflow-hidden">
            <Example />
          </div>
        </section>
        
        <footer className="w-full">
          <div className="flex flex-col text-pretty md:text-balance text-base max-w-7xl mx-auto w-full font-medium sm:flex-row mt-10 sm:mt-16 lg:mt-20 mb-10 px-4 sm:px-6 lg:px-8">
            <Decolar />
          </div>
        </footer>
      </main>
    </div>
  );
}
