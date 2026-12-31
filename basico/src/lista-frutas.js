import { LitElement, html } from 'lit';

class ListaFrutas extends LitElement {
    static properties = {
        frutas: { type: Array },
        clics: { state: true },
    };

    constructor() {
        super();
        this.frutas = ['Manzana', 'Piña', 'Uva'];
    }

    render() {
        return html`<ul>${(this.frutas.length > 0) ? this.frutas.map((fruta) => html`<li>${fruta}</li>`) : '<li>Sin frutas</li>'}</ul>`
    }
}

customElements.define('lista-frutas', ListaFrutas);