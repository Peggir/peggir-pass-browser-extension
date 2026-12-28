import {useEffect, useState} from "react";

type Copy = {
    isCopied: boolean;
    copy: () => Promise<void>;
};

const useCopy = (value: string): Copy => {
    const [copiedAt, setCopiedAt] = useState<number | null>(null);

    useEffect(() => {
        if (copiedAt === null) {
            return;
        }

        const timeout = setTimeout(() => setCopiedAt(null), 1500);
        return () => clearTimeout(timeout);
    }, [copiedAt]);

    return {
        isCopied: copiedAt !== null,
        copy: async () => {
            await navigator.clipboard.writeText(value);
            setCopiedAt(Date.now());
        },
    };
};

export default useCopy;