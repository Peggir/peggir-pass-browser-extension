export type LoginFields = {
    usernameInput?: HTMLInputElement;
    passwordInput?: HTMLInputElement;
};

const usernameTypes = ["text", "email", "tel"];
const usernameNames = /^(user|user-?_?name|e-?_?mail|login)$/i;

const isFillable = (input: HTMLInputElement): boolean =>
    !input.disabled && !input.readOnly && input.checkVisibility();

const isPasswordInput = (input: HTMLInputElement): boolean =>
    input.type === "password" || input.autocomplete.includes("password");

const findUsernameInput = (
    inputs: HTMLInputElement[],
    passwordInput?: HTMLInputElement,
): HTMLInputElement | undefined => {
    const candidates = (passwordInput ? inputs.slice(0, inputs.indexOf(passwordInput)) : inputs)
        .filter((input) => usernameTypes.includes(input.type));
    const explicit = candidates.find((input) => input.autocomplete.includes("username"));

    return explicit ?? (passwordInput
        ? candidates.at(-1)
        : candidates.find(({type, name, id}) =>
            type === "email" || usernameNames.test(name) || usernameNames.test(id)));
};

export const findLoginFields = (): LoginFields => {
    const inputs = [...document.querySelectorAll("input")].filter(isFillable);
    const passwordInput = inputs.find(isPasswordInput);
    return {
        usernameInput: findUsernameInput(inputs, passwordInput),
        passwordInput,
    };
};