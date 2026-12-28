import {useState} from "react";

/**
 * Returns the last value that was not undefined. A delete modal uses this to
 * keep showing the name while it fades out, when the data is already gone.
 * Only for text and numbers, because a new object on every render would loop.
 */
const useLastDefined = <T extends string | number>(value: T | undefined): T | undefined => {
    const [lastValue, setLastValue] = useState(value);

    if (value !== undefined && value !== lastValue) {
        setLastValue(value);
    }

    return value ?? lastValue;
};

export default useLastDefined;