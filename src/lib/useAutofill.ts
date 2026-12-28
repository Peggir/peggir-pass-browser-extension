import {useEffect} from "react";
import {useMutation} from "@tanstack/react-query";
import type {FillLoginMessage, FillLoginResponse, LoginValues} from "@lib/fillLogin";
import useCurrentPage from "@lib/useCurrentPage";

type AutofillResult = "filled" | "no-fields" | "unreachable";

type Autofill = {
    canFill: boolean;
    isFilling: boolean;
    result: AutofillResult | undefined;
    fill: () => void;
};

const useAutofill = ({username, password}: LoginValues): Autofill => {
    const page = useCurrentPage();
    const {mutate, reset, data, isPending} = useMutation({
        mutationFn: async (tabId: number): Promise<AutofillResult> => {
            const message: FillLoginMessage = {type: "fill-login", username, password};

            try {
                const response = await chrome.tabs.sendMessage<FillLoginMessage, FillLoginResponse>(tabId, message);

                return response.filled ? "filled" : "no-fields";
            } catch {
                return "unreachable";
            }
        },
        onSuccess: (result) => {
            if (result === "filled") {
                window.close();
            }
        },
    });

    useEffect(() => {
        if (data !== "filled") {
            return;
        }

        const timeout = setTimeout(reset, 2000);

        return () => clearTimeout(timeout);
    }, [data, reset]);

    return {
        canFill: page !== null,
        isFilling: isPending,
        result: data,
        fill: () => {
            if (page) {
                mutate(page.tabId);
            }
        },
    };
};

export default useAutofill;