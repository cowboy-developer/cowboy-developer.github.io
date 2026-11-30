import { useState, useEffect } from "react"; //useState y useEffect son hooks: funciones especiales de React que empiezan con use. Dan a un componente memoria y la capacidad de reaccionar a cosas externas.
import { navLinks, codingProfiles, socialImgs } from "../constants"; //navLinks es un arreglo en constants/index.js, igual que words. Cada elemento tiene forma { name: "Work", link: "#work" }.
                                        //"../constants" sin /index.js: al apuntar a una carpeta, Vite busca su index.js solo.
// Ícono cuadrado con enlace
const IconLink = ({ item, bg = "bg-white" }) => (
    <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.name}
        title={item.name}
        className={`flex justify-center items-center size-10 rounded-lg ${bg} p-1.5 transition-opacity duration-300 hover:opacity-80`}
    >
        <img
            src={item.imgPath}
            alt={item.name}
            className="size-full object-contain"
        />
    </a>
);
const NavBar = () => {
    // sigue si el usuario ha bajado la la página
    const [scrolled, setScrolled] = useState(false);
    // scrolled = ha bajado?, setScrolled = regisrta si bajó, useState() es una herramienta de React para que un componente recuerde algo.

    useEffect(() => {
        // crear un event listener para cuando se hace scroll
        const handleScroll = () => {
            // revisa si se ha hecho scroll down más de 10px
            const isScrolled = window.scrollY > 10; //window es la ventana del navegador y scrolly es la distancia que has bajado, en píxeles. Arriba del todo vale 0
            setScrolled(isScrolled);
        };

        window.addEventListener("scroll", handleScroll);

        // cuando la barra desaparezca de la página, dejamos de escuchar el scroll para no gastar memoria
        return () => window.removeEventListener("scroll", handleScroll);
        // regla de oro: lo que instalas en un efecto, lo desinstalas en su limpieza.
    }, []);
    const mainSocials = socialImgs.filter(({ name }) =>
        ["linkedin", "github"].includes(name)
    );
    return (
        <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
            <div className="inner">{/*Caja para el logo, enlaces del centro y el boton de contacto*/}
                <div className="flex items-center gap-4">
                    <a href="#hero" className="logo">
                        Kevin Aldaba (huerco)
                    </a>
                    <div className="hidden sm:flex items-center gap-3">
                        {codingProfiles.map((item) => (
                            <IconLink key={item.name} item={item} />
                        ))}
                    </div>
                </div>
                <nav className="desktop">
                    <ul>
                        {navLinks.map(({ link, name }) => (//Revisa la lista en constants
                            <li key={name} className="group">       {/* key={name} etiqueta única que React necesita para distinguir un <li> de otro. Es obligatoria en listas.
                                                                    className="group" permite que le subrayado funciona cuando pasas el mouse por este*/}
                                <a href={link}>
                                    <span>{name}</span>             {/* el texto visible, trabajos, experiencia*/}
                                    <span className="underline" />  {/* una raya vacía. Mide 0 de ancho y, al pasar el mouse, crece hasta el 100%. Eso crea el subrayado animado.*/}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-3">
                        {mainSocials.map((item) => (
                            <IconLink
                                key={item.name}
                                item={item}
                                bg={item.name === "linkedin" ? "bg-[#0A66C2]" : "bg-white"}
                            />
                        ))}
                    </div>

                    <a href="#contact" className="contact-btn group">
                        <div className="inner">
                            <span>Contacto</span>
                        </div>
                    </a>
                </div>
            </div>
        </header>
    );
}

export default NavBar;
