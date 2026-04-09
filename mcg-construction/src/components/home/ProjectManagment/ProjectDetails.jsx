import { IoIosPeople } from "react-icons/io";
import { IoBarChartOutline } from "react-icons/io5";

export const ProjectDetails = () => {
    return (
        <div>
            <div className="flex flex-col xs:flex-row gap-4 items-center py-4">
                <div className="border-2 border-amber-400/30 p-1 lg:p-2">
                    <IoIosPeople size={40} className=" lg:w-12 lg:h-12 text-amber-400" />
                </div>
                <div>
                    <span className="body-title">Discussion of Ideas</span>
                    <p className="body-text py-1">
                        Lorem ipsum dolor sit, amet consecte urdolor sit, amet
                        consectetur
                    </p>
                </div>
            </div>
            <div className="flex flex-col xs:flex-row gap-4 items-center py-4">
                <div className="border-2 border-amber-400/30 p-1 lg:p-2">
                    <IoBarChartOutline size={30} className=" lg:w-12 lg:h-12 text-amber-400" />
                </div>
                <div>
                    <span className="body-title">Need it fast? we can help</span>
                    <p className="body-text py-1">
                        Lorem ipsum dolor sit, amet consecte urdolor sit, amet
                        consectetur
                    </p>
                </div>
            </div>
        </div>
    )
}
