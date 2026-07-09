class DomIsWeak extends HTMLElement {
  static get observedAttributes() {
    return ['start-color', 'end-color', 'duration', 'cycle'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = '<slot></slot>';
    this._animation = null;
  }

  connectedCallback() {
    this._startFade();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._startFade();
  }

  disconnectedCallback() {
    this._animation?.cancel();
  }

  get startColor() {
    return this.getAttribute('start-color') || '#000000';
  }

  get endColor() {
    return this.getAttribute('end-color') || '#ffffff';
  }

  get duration() {
    const seconds = Number(this.getAttribute('duration'));
    return Number.isFinite(seconds) && seconds > 0 ? seconds : 180;
  }

  get cycle() {
    return this.hasAttribute('cycle');
  }

  _startFade() {
    this._animation?.cancel();
    this.style.color = this.startColor;

    const options = { duration: this.duration * 1000, easing: 'linear' };
    if (this.cycle) {
      options.iterations = Infinity;
      options.direction = 'alternate';
    } else {
      options.fill = 'forwards';
    }

    this._animation = this.animate(
      [{ color: this.startColor }, { color: this.endColor }],
      options
    );
  }
}

customElements.define('dom-is-weak', DomIsWeak);
