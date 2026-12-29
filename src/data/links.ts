const websiteUrl = "https://pass.peggir.com";
const githubUrl = "https://github.com/Peggir/peggir-pass-browser-extension";

type Links = {
    website: {
        home: string;
        privacy: string;
        terms: string;
    };
    github: {
        home: string;
        releases: string;
        issues: string;
    };
    chromeWebStore: string | null;
    peggir: string;
};

export const links: Links = {
    website: {
        home: websiteUrl,
        privacy: `${websiteUrl}/privacy-statement`,
        terms: `${websiteUrl}/terms-and-conditions`,
    },
    github: {
        home: githubUrl,
        releases: `${githubUrl}/releases`,
        issues: `${githubUrl}/issues`,
    },
    chromeWebStore: null,
    peggir: "https://peggir.com",
};