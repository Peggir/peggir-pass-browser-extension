import type {LoginItem} from "@data/items";

export type LoginValues = Pick<LoginItem, "username" | "password">;

export type FillLoginMessage = LoginValues & {
    type: "fill-login";
};

export type FillLoginResponse = {
    filled: boolean;
};

const usernameTypes = ["text", "email", "tel"];

const setInputValue = (input: HTMLInputElement, value: string): void => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", {bubbles: true}));
    input.dispatchEvent(new Event("change", {bubbles: true}));
};

const isFillable = (input: HTMLInputElement): boolean =>
    !input.disabled && !input.readOnly && input.checkVisibility();

/**
 * Without a password field, only an input that is clearly meant for a username
 * counts. Otherwise a search field could be filled by accident.
 */
const findUsernameInput = (
    inputs: HTMLInputElement[],
    passwordInput?: HTMLInputElement,
): HTMLInputElement | undefined => {
    const candidates = (passwordInput ? inputs.slice(0, inputs.indexOf(passwordInput)) : inputs)
        .filter((input) => usernameTypes.includes(input.type));
    const explicit = candidates.find((input) => input.autocomplete.includes("username"));

    return explicit ?? (passwordInput
        ? candidates.at(-1)
        : candidates.find((input) => input.type === "email"));
};

/**
 * Fills the login form on the current page. Returns false if there is none.
 */
const fillLogin = ({username, password}: LoginValues): boolean => {
    const inputs = [...document.querySelectorAll("input")].filter(isFillable);
    const passwordInput = inputs.find((input) => input.type === "password");
    const usernameInput = findUsernameInput(inputs, passwordInput);

    if (usernameInput) {
        setInputValue(usernameInput, username);
    }

    if (passwordInput) {
        setInputValue(passwordInput, password);
    }

    return !!usernameInput || !!passwordInput;
};

export default fillLogin;