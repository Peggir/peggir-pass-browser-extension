import {ChevronDownIcon, EditIcon, Trash2Icon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import type {SecretItem} from "@data/items";
import {useEditor} from "@lib/useEditor";
import {Button} from "@ui/button";
import {ButtonGroup} from "@ui/button-group";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@ui/dropdown-menu";

type Props = {
    item: SecretItem,
};

const SecretActions = ({item}: Props) => {
    const intl = useIntl();
    const {showDeleteItem, showEditItem} = useEditor();

    return (
        <ButtonGroup className={"shrink-0"}>
            <Button
                variant={"outline"}
                onClick={() => showEditItem(item.id)}
            >
                <EditIcon/>
                <FormattedMessage id={"edit"}/>
            </Button>

            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant={"outline"}
                            size={"icon"}
                            aria-label={intl.formatMessage({id: "more-options"})}
                        />
                    }
                >
                    <ChevronDownIcon/>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align={"end"}
                    className={"w-40"}
                >
                    <DropdownMenuItem
                        variant={"destructive"}
                        onClick={() => showDeleteItem(item.id)}
                    >
                        <Trash2Icon/>
                        <FormattedMessage id={"delete-item"}/>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </ButtonGroup>
    );
};

export default SecretActions;