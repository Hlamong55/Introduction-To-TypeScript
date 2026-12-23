class UIElement {
    id;
    constructor(id) {
        this.id = id;
    }
}
class Input extends UIElement {
    type;
    placeholder;
    constructor(id, type, placeholder) {
        super(id);
        this.type = type;
        this.placeholder = placeholder;
    }
    render() {
        return `<input id="${this.id}", type="${this.type}", name="${this.id}", placeholder="${this.placeholder}" />`;
    }
}
class Button extends UIElement {
    label;
    constructor(id, label) {
        super(id);
        this.label = label;
    }
    render() {
        return `<button id="${this.id}" > ${this.label} <button/>`;
    }
}
const emailInput = new Input("email", "email", "Ener your email");
const passInput = new Input("pass", "password", "Ener your password");
const submitBtn = new Button("Submit-Btn", "Submit");
console.log(emailInput.render());
console.log(passInput.render());
console.log(submitBtn.render());
export {};
