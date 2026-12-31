import { LitElement, html, css } from 'lit';
// Directiva de Lit (viene dentro de la librería, no es un archivo tuyo)
import { repeat } from 'lit/directives/repeat.js';

class ListaTareas extends LitElement {
    static properties = {
        tareas: {state: true},   // lista de tareas: { id, texto, hecha }
        texto: {state: true},    // lo que se escribe en el input
    }

    // CSS que solo afecta a este componente (Shadow DOM)
    static styles = css`
        :host { display: block; max-width: 360px; }   /* la propia etiqueta <lista-tareas> */
        li { display: flex; gap: 8px; margin: 4px 0; }
        span { flex: 1; }                              /* el texto ocupa el espacio libre */
        .hecha { text-decoration: line-through; opacity: .6; }   /* tarea completada: tachada */
    `;

    constructor() {
        super();
        this.tareas = [];   // empieza sin tareas
        this.texto = '';
    }

    agregar(e) {
        e.preventDefault();   // evita recargar la página al enviar el formulario
        // trim() quita espacios sobrantes; "!" significa "lo contrario":
        // si el texto está vacío, salimos sin agregar nada
        if(!this.texto.trim()) return; // no agregar vacios
        // Una tarea es un objeto. crypto.randomUUID() crea un id único.
        const nueva = {
            id: crypto.randomUUID(),
            texto: this.texto.trim(),
            hecha: false,
        };

        // Copia de la lista + la nueva (nunca modificamos la original)
        this.tareas = [...this.tareas, nueva];
        this.texto = '';   // vacía el input
    }

    // Marca o desmarca una tarea
    alternar(id) {
        // map crea una lista nueva: si es la tarea buscada devuelve una copia
        // con "hecha" invertida; si no, la devuelve igual
        this.tareas = this.tareas.map((t) => 
            t.id === id ? {...t, hecha: !t.hecha} : t
        );
    }

    // Borra una tarea
    borrar(id) {
        // filter conserva todas las tareas MENOS la que tiene ese id
        this.tareas = this.tareas.filter((t) => t.id !== id);
    }

    render() {
        return html`
            <!-- Al enviar el formulario se ejecuta agregar -->
            <span><strong>AGREGAR TAREA</strong></span>
            <br><br>
            <form @submit=${this.agregar}>
                <!-- .value (con punto) asigna la propiedad: el input siempre muestra this.texto.
                     @input se dispara con cada letra y actualiza this.texto -->
                <input .value=${this.texto} placeholder="Nueva tarea"
                    @input=${(e) => this.texto = e.target.value} required>
                <button>Agregar</button>
            </form>
            <ul>
                <!-- repeat(lista, función que da el id de cada elemento, plantilla de cada elemento).
                     El id permite a Lit identificar cada tarea aunque se borre o se reordene. -->
                ${repeat(this.tareas, (t) => t.id, (t) => html`
                    <li>
                        <!-- .checked refleja si la tarea está hecha; @change se dispara al marcarlo -->
                        <input type="checkbox" .checked=${t.hecha}
                            @change=${() => this.alternar(t.id)}>
                        <!-- ⚠ Aquí se muestra el texto de la tarea
                             La clase "hecha" se aplica solo si la tarea está completada -->
                        <span class=${t.hecha ? 'hecha' : ''}>${t.texto}</span>
                        <button @click=${() => this.borrar(t.id)}>Borrar</button>
                    </li>
                `)}
                <!-- ⚠ Un <p> dentro de <ul> no es HTML válido (solo admite <li>).
                     Calcula cuántas tareas tienen hecha === false -->
                <p>Tareas Faltantes: ${this.tareas.filter((t) => !t.hecha).length}</p>
            </ul>
        `;  
    }
}

customElements.define('lista-tareas', ListaTareas);