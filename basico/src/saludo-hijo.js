import { LitElement, html } from 'lit';

class SaludoHijo extends LitElement {
    static properties = {
        nombre: { type: String }
    };

    avisar() {
        this.dispatchEvent(new CustomEvent('saludar', {
            detail: { quien: this.nombre },
            bubbles: true,
            composed: true,
        }));
    }

    render() {
        return html`<button @click=${this.avisar}>Soy ${this.nombre}</button>`;
    }
}

customElements.define('saludo-hijo', SaludoHijo);