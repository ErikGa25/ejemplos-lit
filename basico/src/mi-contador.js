import { LitElement, html } from 'lit';

class MiContador extends LitElement {
    static properties = {
        nombre: { type: String },
        clics: { state: true },
    };

    constructor() {
        super();
        this.nombre = 'Ana';
        this.clics = 0;
    }

    render() {
        return html`
            <p>${this.nombre}, llevas ${this.clics} clics</p>
            <button @click=${() => this.clics++}>SUMAR CLICS</button>
            <button @click=${() => this.clics = 0}>REINICIO</button>
        `
    }
}

customElements.define('mi-contador', MiContador);