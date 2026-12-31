// Nota: "css" se importa pero no se usa en este archivo; puedes quitarlo
import { LitElement, html, css } from 'lit';

class MisNotas extends LitElement {
    static styles = css`
        :host{ display:inline-block; }

        form {
            display: flex;
            flex-direction: column;
            padding: 0.5em;
            width: 300px;
        }

        input {
            padding: 0.5em;
        }

        input, select, button {
            margin: 7px 0;
        }
        
        button {
            background-color: #841c1c;
            border: 0;
            border-radius: 6px;
            color: #fff;
            cursor: pointer;
            font-weight: bold;
            padding: 8px 16px;
        }

        .borrar {
            opacity: 0.5;
            pointer-events: none;
        }
    `;

    // "notas" es una lista interna que Lit vigila
    static properties = { notas: { state: true } };

    constructor() {
        super();
        // Lee lo guardado en el navegador. localStorage solo guarda texto,
        // por eso JSON.parse lo convierte de nuevo en lista.
        // El "?? '[]'" significa: si no hay nada guardado, usa una lista vacía.
        this.notas = JSON.parse(localStorage.getItem('notas') ?? '[]');
    }

    // Se ejecuta justo ANTES de dibujar. "cambios" dice qué datos cambiaron.
    willUpdate(cambios) {
        // Solo guardamos si "notas" cambió (evita escribir sin necesidad)
        if(cambios.has('notas')) {
            // JSON.stringify convierte la lista en texto para poder guardarla
            localStorage.setItem('notas', JSON.stringify(this.notas));
        }
    }

    // Se ejecuta al enviar el formulario (@submit más abajo)
    guardar(e) {
        e.preventDefault();   // evita que el formulario recargue la página
        const form = e.target;   // el formulario que se envió
        // FormData lee todos los campos que tengan "name"; fromEntries los vuelve
        // un objeto, por ejemplo { titulo: 'Comprar pan', tipo: 'Idea' }
        const datos = Object.fromEntries(new FormData(form));
        // Copia las notas anteriores y agrega la nueva al final.
        // "...datos" mete titulo y tipo dentro de la nota, junto a un id único.
        // Es una lista NUEVA, por eso Lit detecta el cambio.
        this.notas = [...this.notas, { id: crypto.randomUUID(), ...datos }];
        form.reset();   // limpia los campos del formulario
    }

    borrar() {
        this.notas = []   // lista vacía: Lit redibuja
        // ⚠ localStorage.clear() borra TODO lo guardado por este sitio, no solo las notas.
        // Además es innecesario: willUpdate ya guarda la lista vacía.
        localStorage.clear();
    }

    render() {
        return html`
            <!-- @submit: al enviar el formulario ejecuta this.guardar.
                 Sin paréntesis, porque Lit llama la función cuando ocurra el evento.
                 La clase "col s12" no hace nada sin una librería CSS que la defina. -->
            <span><strong>AGREGAR NOTA</strong></span>
            <form @submit=${this.guardar}>
                <!-- "name" es lo que FormData usa como nombre del campo; "required" impide enviarlo vacío -->
                <input name="titulo" required placeholder="Texto">
                <select name="tipo">
                    <option>Trabajo</option>
                    <option>Pendiente</option>
                    <option>Idea</option>
                    <option>Pago</option>
                </select>
                <button>Guardar</button>
                <button class="${(this.notas.length == 0) ? 'borrar' : ''}" @click=${() => this.borrar()}>Borrar todo</button>
            </form>
            <!-- Aquí sí hace falta la flecha () => porque queremos ejecutar borrar() al hacer clic -->
            <div></div>
            <!-- map recorre la lista y crea un <li> por cada nota -->
            <ul>${this.notas.map((n) => html`<li>${n.tipo}: ${n.titulo}</li>`)}</ul>
        `;
    }
}

customElements.define('mis-notas', MisNotas);