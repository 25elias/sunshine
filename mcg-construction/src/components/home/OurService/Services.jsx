import { GiModernCity } from "react-icons/gi";
import { FaTruck } from "react-icons/fa6";
import {  MdCabin, MdOutlineVilla, MdEngineering, MdOutlineDesignServices } from "react-icons/md";
import { Headline } from "./Headline";

// service lists
const services = [
  {"icon": <GiModernCity className="w-9 h-9 text-amber-400" />, "title": "Building construction",content: "years since business lounchedyears since business lounched "},
  {"icon": <MdOutlineVilla className="w-9 h-9 text-amber-400" />, "title": "House renovation",content: "Positive reviews from our guest years since business lounched"},
  {"icon": <MdOutlineDesignServices className="w-9 h-9 text-amber-400" />, "title": "Planning",content: "Apartments and villas in Maldives"},
  {"icon": <MdCabin className="w-9 h-9 text-amber-400" />, "title": "Consulting",content: "Earnings for a rental apartment Apartments and villas in Maldives"},
  {"icon": <FaTruck className="w-9 h-9 text-amber-400" />, "title": "Plant hire",content: "Bookings made through our websites Apartments and villas in Maldives"},
  {"icon": <MdEngineering className="w-9 h-9 text-amber-400" />, "title": "Electric",content: "Clients who have enjoyed a holiday through us reviews from our guest years since business"},
];


export const Services = () => {
  return (
    <section className="wrapper py-12 mt-8">
      <Headline />
      <ul className="post pt-2">
            {services.map(service => {
                return(
                    <li key={service.title}  className= "flex flex-col justify-center items-center p-8 border border-gray-200 shadow-md">
                      <span className="relative inset-0 border border-amber-400 p-0.5 ">{service.icon}</span>
                      <p className="text-gray-900 font-semibold p-0 mt-2">{service.title}</p>
                      <p className="text-sm text-gray-500 font-medium mt-2 mb-4">{service.content}</p>
                    </li>
                );
                }
            )}
      </ul>
    </section>
  );
};



