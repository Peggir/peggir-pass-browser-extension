export type MeasuredField = {
    input: HTMLInputElement;
    rect: DOMRect;
    button: {
        left: number;
        top: number;
        size: number;
    };
};

const maxButtonSize = 24;
const margin = 6;

/**
 * Finds the place for the button at the end of a login field. If the website
 * has its own button there, such as "show password", ours goes to the left of
 * it. Returns null if the field is covered or outside the screen.
 */
const measureField = (input: HTMLInputElement, host: Element): MeasuredField | null => {
    const rect = input.getBoundingClientRect();
    const size = Math.min(maxButtonSize, rect.height - 4);
    const top = rect.top + (rect.height - size) / 2;

    const findLeft = (left: number): number | null => {
        if (left < rect.left + rect.width / 2) {
            return null;
        }

        const covering = document
            .elementsFromPoint(left + size / 2, top + size / 2)
            .find((element) => element !== host);

        if (covering === input) {
            return left;
        }

        const other = covering?.getBoundingClientRect();
        const isSmall = !!other && other.width < rect.width / 2 && other.left < left + size;
        return isSmall
            ? findLeft(Math.min(other.left, left) - size - margin)
            : null;
    };

    const left = findLeft(rect.right - size - margin);
    return left === null
        ? null
        : {
            input,
            rect,
            button: {left, top, size},
        };
};

export default measureField;