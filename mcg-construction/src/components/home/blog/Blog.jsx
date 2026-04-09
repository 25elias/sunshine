import Image from "next/image";
import { IoMdCalendar } from "react-icons/io";
import { IoPerson } from "react-icons/io5";


export default function Blog({blog, idx}) {
    return(
            <div key={idx} className="">
                <div className=" overflow-hidden">
                    <Image 
                    width={250}
                    height={200}
                    className="min-h-70 max-h-70 overflow-hidden" 
                    src={blog.image} 
                    alt={blog.title} />                            
                </div>
                <div className="w-full p-4 bg-white shadow-t-md">
                    <span className="body-title">
                        {blog.title}
                    </span>
                    <p className="my-1 leading-5 body-text line-clamp-2">{blog.content}</p>
                    <div className="mt-4 flex items-center justify-between gap-4 py-3 border-t-2 border-amber-400/30">
                        <div className="flex items-center gap-2">
                            <IoPerson className="w-4 h-4 text-amber-400" />
                            <span className="body-text">{blog.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <IoMdCalendar className="w-4 h-4 text-amber-400" />
                            <span className="body-text">{blog.published_date}</span>
                        </div>
                    </div>
                </div>
            </div>
    )
}