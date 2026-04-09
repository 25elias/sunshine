import { Button } from "./Button";

export const Hero = () => {
  return (
    <section className="header03_nav relative bg-[url('/photo_2026-04-06_09-32-25.jpg')]">
            <div className=" text-center text-white">
              <div className="absolute inset-0 bg-black/60">
                <p className="mt-40 mb-3 text-xl">We are Certified Engineers</p>
                <h1 className="font-bold text-4xl uppercase">Construction Services</h1>
                <span className="font-bold text-4xl text-amber-400 uppercase tracking-wide">
                    Creative & Professional
                </span>
                <Button />
              </div>
            </div>
      </section>
  );
};
