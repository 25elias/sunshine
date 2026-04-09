
import {About} from "./About";
import {TopNavs} from "./TopNavs";



export const Footer = () => {

  return (
    <footer className="relative">
      <div className=" py-12 w-full h-full bg-black/90 text-white">
        {/* Footer */}
          <div className="wrapper space-y-4 flex flex-col sm:flex-row sm:items-center gap-8">
            <div className="sm:w-1/2">
              <About />
            </div>
            <div className="w-full">
              <TopNavs />
            </div>
          </div>
      </div>
    </footer>
  );
};

