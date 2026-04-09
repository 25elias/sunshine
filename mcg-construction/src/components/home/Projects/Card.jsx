import Image from "next/image";
import Link from "next/link";


export const Card = ({ project }) => {
    return (
            <div className="w-full min-h-100 flex flex-col">
                <div className="relative">
                    <div className=" rounded-xs overflow-hidden">
                        <Image
                         className="min-h-68 max-h-68 rounded-xs overflow-hidden object-center" 
                         src={project.image} 
                         alt={project.title}
                         width={240}
                         height={200} />
                    </div>
                    <div className="absolute top-[80%] left-3 right-3 mx-auto flex flex-col gap-2 p-6 bg-white border-t-5 border-amber-300 shadow-md">
                        <span className="text-sm font-semibold w-max bg-gray-200 py-2 px-4 text-amber-400">{project.tag}</span>
                        
                        <Link href={project.path} className="flex items-center justify-between pt-3">
                            <h4 className="font-bold tracking-wider">{project.title}</h4>
                        </Link>
                        <span className="flex gap-1 items-center">
                            <span className="text-amber-400">{project.icon}</span>
                            <p className="body-text_sm">{project.address}</p>
                        </span>
                    </div>
                </div>
            </div>
    );
};