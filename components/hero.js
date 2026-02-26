export class HeroComponent {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="hero-content">
                <h1>Dolce Vita: Gelato Naturale, Gusto Autentico</h1>
                <p>Ingredienti 100% biologici, artigianali e locali</p>
                <a href="#booking" class="btn">Scopri i nostri gusti</a>
            </div>
        `;
    }
}