import Image from "next/image";
import { Headline } from "./Headline";
import { TestInfo } from "./TestInfo";
import { TestInfo2 } from "./TestInfo2";


export const Testimonials = () => {

  return (
    <section className="w-full h-full bg-gray-100 py-18">
      <Headline />
      <h2 className="text-center py-4 capitalize mb-4">What our client saying!</h2>
      <div className="max-w-3xl px-4 mx-auto post ">
        <div className="h-full flex flex-col bg-white overflow-hidden rounded-xl">
          <div className="relative -left-10  flex justify-between items-center gap-2 overflow-visible">
            <div className="p-2 min-w-34 h-max flex justify-end bg-amber-400 rounded-full overflow-hidden ">
              {/* Image testimonial */}
              <div className="overflow-hidden rounded-full min-w-20 max-w-20 min-h-20 max-h-20" >
                <Image
                  src="/man_dp2.jpg"
                  alt="Client Image"
                  width={100}
                  height={100}
                  className="object-cover w-full h-full overflow-hidden rounded-full border-3 border-gray-200" />
              </div>
            </div>
              {/* info testimonial */}
            <TestInfo />
          </div>

          <p className="body-text pl-4 pr-2 my-4">Rently has boosted our booking requests by a staggering tenfold to our previous website. We're incredibly greateful.</p>
        </div>

        <div className="h-full flex flex-col bg-white overflow-hidden rounded-xl">
          <div className="relative -left-10  flex justify-between items-center gap-2 overflow-visible">
            <div className="p-2 min-w-34 h-max flex justify-end bg-amber-400 rounded-full overflow-hidden ">
              {/* Image testimonial */}
              <div className="overflow-hidden rounded-full min-w-20 max-w-20 min-h-20 max-h-20" >
                <Image
                  src="/photo_2026-04-06_09-34-00.jpg"
                  alt="Client Image"
                  width={100}
                  height={100}
                  className="object-cover w-full h-full overflow-hidden rounded-full border-3 border-gray-200" />
              </div>
            </div>
              {/* info testimonial */}
            <TestInfo2 />
          </div>

          <p className="body-text  pl-4 pr-2 my-4">Rently has boosted our booking requests by a staggering tenfold to our previous website. We're incredibly greateful.</p>
        </div>
      </div>
    </section>
  );
};

