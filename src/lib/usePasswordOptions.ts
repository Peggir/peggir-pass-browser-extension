import {useState} from "react";
import {defaultPasswordOptions, type PasswordOptions, passwordOptionsSchema} from "@lib/password";

const optionsKey = "password-options";

const readOptions = (): PasswordOptions => {
    try {
        return passwordOptionsSchema.parse(JSON.parse(localStorage.getItem(optionsKey) ?? ""));
    } catch {
        return defaultPasswordOptions;
    }
};

type PasswordOptionsState = {
    options: PasswordOptions;
    updateOptions: (changes: Partial<PasswordOptions>) => void;
};

const usePasswordOptions = (): PasswordOptionsState => {
    const [options, setOptions] = useState(readOptions);

    return {
        options,
        updateOptions: (changes) => {
            const nextOptions = {...options, ...changes};
            setOptions(nextOptions);
            localStorage.setItem(optionsKey, JSON.stringify(nextOptions));
        },
    };
};

export default usePasswordOptions;