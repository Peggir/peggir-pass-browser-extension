import AboutOverview from "@components/widgets/about/AboutOverview";

const AboutPage = () => {
    const version = chrome?.runtime?.getManifest?.().version ?? "DEV";

    return (
        <AboutOverview version={version}/>
    );
};

export default AboutPage;