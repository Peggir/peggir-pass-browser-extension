const isSvg = (content: string): boolean => {
    const root = new DOMParser()
        .parseFromString(content, "image/svg+xml")
        .documentElement;

    return root.localName === "svg" && root.namespaceURI === "http://www.w3.org/2000/svg";
};

export default isSvg;