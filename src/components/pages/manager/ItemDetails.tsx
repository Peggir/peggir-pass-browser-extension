import {useParams} from "react-router";

const ItemDetails = () => {
    const {itemId} = useParams();

    return (
        <div>
            Item {itemId}
        </div>
    );
};

export default ItemDetails;