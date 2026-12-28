import {useParams} from "react-router";
import {useAppData} from "@lib/useAppData";
import SecretDetails from "@components/widgets/secrets/details/SecretDetails";
import SecretNotFound from "@components/widgets/secrets/details/SecretNotFound";

const ItemDetails = () => {
    const {itemId} = useParams();
    const {findItem, isLoading} = useAppData();
    const match = itemId ? findItem(itemId) : undefined;

    if (isLoading) {
        return null;
    }

    if (!match) {
        return <SecretNotFound/>;
    }

    return (
        <SecretDetails
            key={match.item.id}
            project={match.project}
            item={match.item}
        />
    );
};

export default ItemDetails;