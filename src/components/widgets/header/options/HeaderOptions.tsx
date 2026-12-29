import {ButtonGroup} from "@ui/button-group";
import MainActions from "@components/widgets/header/options/MainActions";
import SecondaryActions from "@components/widgets/header/options/SecondaryActions";

const HeaderOptions = () => {
    return (
        <ButtonGroup>
            <MainActions/>
            <SecondaryActions/>
        </ButtonGroup>
    );
};

export default HeaderOptions;