import { LitElement, html } from 'lit';

class HolaMundo extends LitElement {
    render () {
        return html`<h2>¡Hola, Mundo!</h2>`;
    }
}

customElements.define('hola-mundo', HolaMundo);