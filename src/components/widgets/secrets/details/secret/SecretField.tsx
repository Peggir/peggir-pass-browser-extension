import {Tooltip, TooltipContent, TooltipTrigger} from "@ui/tooltip";
import type {ReactNode} from "react";
import {CheckIcon, ChevronDownIcon, CopyIcon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import {cn} from "cn";
import useCopy from "@lib/useCopy";
import {Button} from "@ui/button";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,} from "@ui/dropdown-menu";

type Props = {
    label: string,
    value: string,
    displayValue?: string,
    isMonospace?: boolean,
    menuItems?: ReactNode,
};

const SecretField = ({label, value, displayValue = value, isMonospace = false, menuItems}: Props) => {
    const intl = useIntl();
    const {isCopied, copy} = useCopy(value);

    return (
        <li className={"flex w-full items-center pr-2 transition-colors hover:bg-muted/50"}>
            <Tooltip>
                <TooltipTrigger
                    render={
                        <button
                            type={"button"}
                            className={"flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 rounded-lg px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"}
                            onClick={() => void copy()}
                        />
                    }
                >
                    <span className={"flex items-center gap-1 text-xs text-muted-foreground"}>
                        {label}
                        <span
                            role={"status"}
                            className={"flex items-center gap-1 text-emerald-600 dark:text-emerald-400"}
                        >
                            {isCopied &&
                                <>
                                    <CheckIcon size={12}/>
                                    <FormattedMessage id={"copied"}/>
                                </>
                            }
                        </span>
                    </span>
                    <span
                        className={cn(
                            "text-sm wrap-anywhere",
                            isMonospace && "font-mono",
                        )}
                    >
                        {displayValue}
                    </span>
                </TooltipTrigger>

                <TooltipContent>
                    <FormattedMessage id={"copy"}/>
                </TooltipContent>
            </Tooltip>

            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant={"ghost"}
                            size={"icon"}
                            aria-label={intl.formatMessage({id: "field-options"}, {label})}
                        />
                    }
                >
                    <ChevronDownIcon/>
                </DropdownMenuTrigger>

                <DropdownMenuContent align={"end"}>
                    <DropdownMenuItem onClick={() => void copy()}>
                        <CopyIcon/>
                        <FormattedMessage id={"copy"}/>
                    </DropdownMenuItem>
                    {menuItems}
                </DropdownMenuContent>
            </DropdownMenu>
        </li>
    );
};

export default SecretField;