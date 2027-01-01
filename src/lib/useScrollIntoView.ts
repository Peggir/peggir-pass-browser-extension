import {useEffect, useRef} from "react";


const useScrollIntoView = <T extends HTMLElement>(isActive: boolean) => {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;
        const viewport = element?.closest("[data-slot=scroll-area-viewport]");

        if (!isActive || !element || !viewport) {
            return;
        }

        const area = viewport.getBoundingClientRect();
        const {top, bottom, height} = element.getBoundingClientRect();

        if (top < area.top || bottom > area.bottom) {
            viewport.scrollBy({top: top - area.top - (area.height - height) / 2});
        }
    }, [isActive]);

    return ref;
};

export default useScrollIntoView;