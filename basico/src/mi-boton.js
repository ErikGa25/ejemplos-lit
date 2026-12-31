import { LitElement, html, css }  from 'lit';

class MiBoton extends LitElement {
    static styles = css`
        :host{ display:inline-block; } /* la etiqueta <mi-boton> */
        button {
            background: var(--color-boton, royalblue);
            color: var(--color-text, white);
            border: 0;
            padding: 8px 16px;
            border-radius: 6px;
        }
    `;

    render() {
        return html`<button><slot>ENVIAR</slot></button>`;
    }
}

customElements.define('mi-boton', MiBoton);