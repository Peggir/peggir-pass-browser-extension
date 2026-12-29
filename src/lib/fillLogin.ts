import type {LoginItem} from "@data/items";
import {findLoginFields} from "@lib/loginFields";

export type LoginValues = Pick<LoginItem, "username" | "password">;

export type FillLoginMessage = LoginValues & {
    type: "fill-login";
};

export type FillLoginResponse = {
    filled: boolean;
};

const setInputValue = (input: HTMLInputElement, value: string): void => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", {bubbles: true}));
    input.dispatchEvent(new Event("change", {bubbles: true}));
};

/**
 * Fills the login form on the current page. Returns false if there is none.
 */
const fillLogin = ({username, password}: LoginValues): boolean => {
    const {usernameInput, passwordInput} = findLoginFields();

    if (usernameInput) {
        setInputValue(usernameInput, username);
    }

    if (passwordInput) {
        setInputValue(passwordInput, password);
    }

    return !!usernameInput || !!passwordInput;
};

export default fillLogin;