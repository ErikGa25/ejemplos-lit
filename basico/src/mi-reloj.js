// Trae la clase base (LitElement) y la etiqueta html para escribir plantillas
import { LitElement, html } from 'lit';

// Creamos el componente heredando todo lo de LitElement
class MiReloj extends LitElement {
    // Datos que Lit vigila. "state: true" = dato interno:
    // solo el componente lo cambia y no existe como atributo HTML
    static properties = { hora: { state: true } };

    constructor() {
        super();                  // obligatorio y siempre primero: prepara la clase padre
        this.hora = new Date();   // valor inicial: la hora actual
    }

    // El navegador lo llama solo cuando el componente ENTRA a la página
    connectedCallback () {
        super.connectedCallback();   // deja que LitElement haga su trabajo (¡sin paréntesis tras super!)
        // Cada 1000 ms (1 segundo) guarda una fecha nueva en "hora".
        // Como es un objeto nuevo, Lit detecta el cambio y vuelve a dibujar.
        // Guardamos el número del temporizador en this.timer para poder detenerlo después.
        this.timer = setInterval(() => this.hora = new Date(), 1000);
    }

    // El navegador lo llama solo cuando el componente SALE de la página
    disconnectedCallback() {
        clearInterval(this.timer);       // detiene el temporizador; si no, seguiría corriendo
        super.disconnectedCallback();
    }

    // Lit lo ejecuta cada vez que cambia "hora"
    render() {
        // toLocaleTimeString() convierte la fecha en una hora legible, ej. "10:35:07"
        return html`<h3>${this.hora.toLocaleTimeString()}</h3>`;
    }
}

// Registra la etiqueta <mi-reloj> (el nombre debe llevar guion)
customElements.define('mi-reloj', MiReloj);