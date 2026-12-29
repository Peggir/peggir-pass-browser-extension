import {useState} from "react";
import {EyeIcon, EyeOffIcon} from "lucide-react";
import {Button} from "@ui/button";
import {Input} from "@ui/input";
import {Label} from "@ui/label";

type Props = {
    withRevealButton?: boolean,
};

const DemoLoginPage = ({withRevealButton = false}: Props) => {
    const [isRevealed, setRevealed] = useState(false);

    return (
        <main className={"flex h-full items-center justify-center p-6"}>
            <form
                className={"flex w-80 flex-col gap-4 rounded-xl border p-6"}
                onSubmit={(event) => event.preventDefault()}
            >
                <h1 className={"text-lg font-semibold"}>
                    Log in
                </h1>

                <div className={"flex flex-col gap-2"}>
                    <Label htmlFor={"demo-email"}>
                        Email
                    </Label>
                    <Input
                        id={"demo-email"}
                        type={"email"}
                        className={"h-9"}
                        autoComplete={"username"}
                    />
                </div>

                <div className={"flex flex-col gap-2"}>
                    <Label htmlFor={"demo-password"}>
                        Password
                    </Label>
                    <div className={"relative"}>
                        <Input
                            id={"demo-password"}
                            type={isRevealed ? "text" : "password"}
                            className={"h-9"}
                            autoComplete={"current-password"}
                        />

                        {
                            withRevealButton &&
                            <Button
                                variant={"ghost"}
                                size={"icon"}
                                className={"absolute top-1 right-1"}
                                aria-label={"Show password"}
                                onClick={() => setRevealed((previous) => !previous)}
                            >
                                {isRevealed ? <EyeOffIcon/> : <EyeIcon/>}
                            </Button>
                        }
                    </div>
                </div>

                <Button
                    type={"submit"}
                    size={"lg"}
                >
                    Log in
                </Button>
            </form>
        </main>
    );
};

export default DemoLoginPage;