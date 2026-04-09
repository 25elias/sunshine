import Image from "next/image";
import { FaSquareCheck } from "react-icons/fa6";
import { IoMdHammer } from "react-icons/io";
import { AboutList } from "./AboutList";
import { Button } from "./Button";
import { Headline } from "./Headline";



export const About = () => {
  return (
    <section className="wrapper flex flex-col sm:flex-row gap-4 my-4 py-12">
        <div className="flex flex-col items-start gap-4">
            <Headline />
            <h2 className="capitalize">We believe if it can be <span className="text-amber-700">imagined</span> <br /> it can be crafted.</h2>
            <span className="flex items-center gap-3 capitalize text-md font-bold"><IoMdHammer className="w-8 h-8 text-amber-700" /> We're in the business since 1996 and we provide the best services</span>
            <p className="body-text text-black/50">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolor amet at necessitatibus ea autem. Ipsa error debitis ut amet est tempora! Aspernatur quod ratione earum alias, beatae quibusdam magnam.</p>
            <AboutList aboutLists={aboutLists} />
            <Button />
        </div>
        <div className="mt-2 max-h-100">
            <div className="relative my-auto rounded-xs overflow-visible">
                <Image 
                    src="/photo_2026-04-06_09-33-55.jpg" 
                    alt="discovery images"
                    width={200}
                    height={400}
                    className="min-h-90 min-w-100 my-auto rounded-xs overflow-hidden" />
                    <div className="absolute -top-2 -right-2 bg-amber-400 p-3 text-xs font-semibold text-white/80 tracking-wide rounded-xs">
                        <span className="text-lg">26<span className="text-xs">/years</span></span><br />
                        <p>Experience</p>
                    </div>
            </div>

        </div>
    </section>
  )
}



export const aboutLists = [
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "Quality control system"},
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "Hieghly professional staff"},
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "Accurate testing process"},
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "100% satisfactory guaranty"},
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "Professional and qualified"},
    {"icon": <FaSquareCheck className="w-5 h-5 text-amber-400" />, "text": "Quality assurance protocol"},
];