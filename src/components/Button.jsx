/**
 * Botón CTA reutilizable.
 * Al hacer clic, se desliza suavemente hasta la sección cuyo id
 * se pasa en la prop "targetId", dejando un pequeño margen arriba.
 */

const Button = ({ text, className, targetId }) => {
    return (
        <a
            onClick={(e) => {
                e.preventDefault(); // Evita el salto brusco del enlace

                // Busca la sección destino (si se indicó una)
                const target = targetId && document.getElementById(targetId);

                if (target) {
                    const offset = window.innerHeight * 0.15; // Espacio libre arriba

                    // Calcula cuánto hay que bajar
                    const top =
                        target.getBoundingClientRect().top + window.pageYOffset - offset;

                    window.scrollTo({ top, behavior: "smooth" });
                }
            }}
            className={`${className ?? ""} cta-wrapper`}
        >
            <div className="cta-button group">
                <div className="bg-circle" />
                <p className="text">{text}</p>
                <div className="arrow-wrapper">
                    <img src="/images/arrow-down.svg" alt="flecha" />
                </div>
            </div>
        </a>
    );
};

export default Button;