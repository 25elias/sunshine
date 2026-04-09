import { Cards } from "./Cards";
import { MdAdd } from "react-icons/md"

const highlights = [
      {"numb":"500",  "icon":<MdAdd />, "detail":"Projects"},
      {"numb":"500",  "icon":<MdAdd />, "detail":"Projects"},
      {"numb":"500",  "icon":<MdAdd />, "detail":"Projects"},
      {"numb":"500",  "icon":<MdAdd />, "detail":"Projects"},
  ];



export const Profile = () => {
  
  return (
    <section className='header03_nav bg-[url(/photo_2026-04-06_09-34-09.jpg)] relative max-h-125 md:min-h-screen'>
        <div className="absolute inset-0 flex flex-col sm:flex-row gap-6 sm:gap-2 items-center justify-center bg-black/60 px-4 ">
          <div className="text-white w-full">
            <h2>Profile Header</h2>
            <span> lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum</span>
          </div>
          <div className="sm:w-full mt-4">
            <Cards highlights={highlights} />
          </div>
        </div>
    </section>
  );
};