import { IoLocation } from "react-icons/io5";
import { Card } from "./Card";
import Link from "next/link";
import { Headline } from "./Headline";

const projects = [
    {icon: <IoLocation className="w-4 h-4" /> ,title: "Guadlop clinic", image:"/photo_2026-04-06_09-33-23.jpg", path:"/", tag:"Building", address: "San fransisco, USA"},
    {icon: <IoLocation className="w-4 h-4" />, title: "Clinical research", image:"/photo_2026-04-06_09-34-26.jpg", path:"/", tag:"Building", address: "San fransisco, USA"},
    {icon: <IoLocation className="w-4 h-4" />, title: "Green house", image:"/photo_2026-04-06_09-34-29.jpg", path:"/", tag:"Hotel", address: "Echo Lane, USA"},
    {icon: <IoLocation className="w-4 h-4" />, title: "Lengham hotel", image:"/photo_2026-04-06_09-32-27.jpg", path:"/", tag:"Hotel", address: "San fransisco, USA"},
    {icon: <IoLocation className="w-4 h-4" />, title: "Grench quarter", image:"/photo_2026-04-06_09-33-10.jpg", path:"/", tag:"Hotel", address: "Fort street seatle, USA"},
    {icon: <IoLocation className="w-4 h-4" />, title: "Inside renovation", image:"/photo_2026-04-06_09-33-41.jpg", path:"/", tag:"Hotel", address: "San fransisco, USA"},
];


export const Projects = () => {
    return(
        <section className="w-full h-full bg-gray-200 py-12">
            <div className="wrapper flex flex-col gap-4">
                <Headline />
                <h1 className="text-center py-4">Our latest projects</h1>
                <div className="post">
                    {projects.map((project, idx) => <Card  key={idx} project={project} />
                    )};
                    
                </div>
                <Link href="/" className="btn-cta_secondary body-text_sm mt-2 mx-auto">View more</Link>
            </div>
        </section>
    )
};

