import {useState} from "react";

type Props = {
    iconSvg: string | null,
    name: string,
};

const InlineAvatar = ({iconSvg, name}: Props) => {
    const [isBlocked, setBlocked] = useState(false); // Some websites block images from others. Show the initials in that case.

    return (
        <span
            className={"flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted text-xs text-muted-foreground"}
        >
            {
                iconSvg && !isBlocked
                    ? (
                        <img
                            className={"size-full object-contain"}
                            src={`data:image/svg+xml,${encodeURIComponent(iconSvg)}`}
                            alt={""}
                            onError={() => setBlocked(true)}
                        />
                    )
                    : name.trim().slice(0, 2).toUpperCase()
            }
        </span>
    );
};

export default InlineAvatar;