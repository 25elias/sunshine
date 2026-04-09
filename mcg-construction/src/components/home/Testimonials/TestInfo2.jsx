import { FaStar } from "react-icons/fa6";

export const TestInfo2 = () => {
    return (
        <div className="flex flex-col min-w-full">
            <div className="mt-2">

                <h6 className="text-sm text-black font-semibold tracking-wider">Leslie Alexander</h6>

                <span className="text-xs text-black/60 font-semibold tracking-wider">Architecture</span>

                <div className="flex items-center gap-2 text-yelow mt-2">
                    <FaStar className="text-sm text-yellow-400" />
                    <FaStar className="text-sm text-yellow-400" />
                    <FaStar className="text-sm text-yellow-400" />
                    <FaStar className="text-sm text-yellow-400" />
                    <FaStar className="text-sm text-yellow-400" />

                    <span className="text-xs text-black/60 font-semibold tracking-wider">5.0</span>
                </div>
            </div>
        </div>
    );
};
