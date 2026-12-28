import {Link} from "react-router";

type Props = {
    version: string,
};

const AboutOverview = ({version}: Props) => {
    return (
        <main className="mx-auto max-w-xl space-y-5 p-8">
            <Link to="/" className="text-blue-600">← Back</Link>
            <h1 className="text-2xl font-semibold">About & help</h1>
            <p>Dev Pwd Manager keeps your local development logins organized.</p>
            <p>Version {version}</p>
            <nav className="flex gap-4 text-blue-600">
                <a href="https://example.com" target="_blank" rel="noreferrer">Homepage</a>
                <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://chromewebstore.google.com" target="_blank"
                   rel="noreferrer">Chrome Web Store</a>
            </nav>
        </main>
    );
};

export default AboutOverview;