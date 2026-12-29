import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from "@ui/input-group";
import {Search, XIcon} from "lucide-react";
import {useAppData} from "@lib/useAppData";
import {useIntl} from "react-intl";


const HeaderSearch = () => {
    const intl = useIntl();
    const {searchQuery, setSearchQuery} = useAppData();
    const isEmpty = searchQuery.trim().length === 0;

    return (
        <InputGroup>
            <InputGroupAddon>
                <Search size={17}/>
            </InputGroupAddon>

            <InputGroupInput
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={intl.formatMessage({id: "search-items-placeholder"})}
                aria-label={intl.formatMessage({id: "search-items-placeholder"})}
            />

            {
                !isEmpty &&
                <InputGroupAddon align="inline-end">
                    <InputGroupButton
                        aria-label={intl.formatMessage({id: "clear-search-query"})}
                        title={intl.formatMessage({id: "clear-search-query"})}
                        size="icon-xs"
                        variant={"destructive"}
                        onClick={() => setSearchQuery("")}
                    >
                        <XIcon/>
                    </InputGroupButton>
                </InputGroupAddon>
            }
        </InputGroup>
    );
};

export default HeaderSearch;