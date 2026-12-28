const isValidRegex = (value: string): boolean => {
    try {
        new RegExp(value);
        return true;
    } catch {
        return false;
    }
};

export default isValidRegex;