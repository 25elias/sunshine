import Image from "next/image";
import { Headline } from "./Headline";
import { ProjectDetails } from "./ProjectDetails";

export const Card = () => {
  return (
      <div className="wrapper sm:flex h-full">
        <div className="md:ml-20 lg:w-120 my-auto bg-white rounded-sm shadow-md p-8 flex flex-col gap-2 z-100">
          <Headline />
          <h3 className="mt-2">Veiw Project managment</h3>
          <ProjectDetails />
        </div>
        <div className="relative lg:right-10   overflow-visible ">
          <Image
            src="/photo_2026-04-06_09-34-20.jpg"
            alt="project_#3"
            width={300}
            height={500}
            className="h-50 sm:max-w-120 sm:min-h-100 max-h-120  object-cover overflow-visible"
          />
        </div>
      </div>
  );
};



