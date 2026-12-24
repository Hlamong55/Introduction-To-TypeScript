
abstract class UIElement {
    constructor(protected id: string) {}
    abstract render(): string;
}


class Input extends UIElement {
    constructor(
        id: string, 
        private type: string,
        private placeholder: string,
    ){
        super(id);
    }

    render() {
        return `<input id="${this.id}" type="${this.type}" name="${this.id}" placeholder="${this.placeholder}" />`;
    }  
}  




class Button extends UIElement {
    constructor(
        id: string, 
        private label: string
    ){
        super(id);
    }

    render() {
        return `<button id="${this.id}">${this.label}</button>`
    }
}




class Form extends UIElement {
    private children: UIElement[] = [];

    appendChild(child: UIElement) {
        this.children.push(child);
    }

    render() {
        const childrenHTML = this.children.map((child) => child.render()).join("\n ") ;


        return `<form id="${this.id}" 
        style="border: 1px solid; padding: 10px; display: flex; flex-direction: column; max-width: 350px; border-radius: 10px; gap:8px">
        \n ${childrenHTML} \n
        </form>` ;
    }
}





const formElement = new Form("Login-form");
const emailInput = new Input("email", "email", "Ener your email");
const passInput = new Input("pass", "password", "Ener your password");
const submitBtn = new Button("Submit-Btn", "Submit");



formElement.appendChild(emailInput);
formElement.appendChild(passInput);
formElement.appendChild(submitBtn);


console.log(formElement.render());
// console.log(emailInput.render());
// console.log(passInput.render());
// console.log(submitBtn.render());



const rootElement = document.getElementById("root");

if (rootElement) {
    rootElement.innerHTML = formElement.render();
}