import { BounceLoader } from "react-spinners";

const Loading = () => {
    return (
        <div className="flex justify-center items-center">
            <BounceLoader />
        </div>
    );
};

export default Loading;