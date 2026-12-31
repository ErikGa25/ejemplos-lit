import { LitElement, html } from 'lit';
import './saludo-hijo';

class SaludoPadre extends LitElement {
    static properties = { mensaje: { state: true } };
    
    constructor() {
        super();
        this.mensaje = '';
    }

    render() {
        return html`
            <saludo-hijo .nombre=${'Leo'} @saludar=${(e) => this.mensaje = `Hola de ${e.detail.quien}`}>
            </saludo-hijo>
            <p>${this.mensaje}</p>
        `;
    }
}

customElements.define('saludo-padre', SaludoPadre);