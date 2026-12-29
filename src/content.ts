import fillLogin, {type FillLoginMessage, type FillLoginResponse} from "@lib/fillLogin";
import startInlineAutofill from "@lib/inline/startInlineAutofill";

startInlineAutofill();

chrome.runtime.onMessage.addListener((
    message: FillLoginMessage,
    _sender,
    sendResponse: (response: FillLoginResponse) => void,
) => {
    if (message.type === "fill-login") {
        sendResponse({filled: fillLogin(message)});
    }
});