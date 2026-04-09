import { Blogs } from "@/components/home/blog/Blogs";
import { ProjectManagment } from "@/components/home/ProjectManagment/ProjectManagment";
import {Newsletter} from "@/components/home/Newsletter";
import {Testimonials} from "@/components/home/Testimonials/Testimonials";
import {Services} from "@/components/home/OurService/Services";
import {Footer} from "@/components/footer/Footer";
import {Hero} from "@/components/home/Hero/Hero";
import {About} from "@/components/home/About/About";
import { CalltoAction } from "@/components/home/CallAction/CallAction";
import { Projects } from "@/components/home/Projects/Projects";
import {Profile} from "@/components/home/Profile/Profile";
import { FAQ } from "@/components/home/Faqs";
 

export default function Home() {
  return (  
    
      <main className="min-h-full">
            <Hero />
            <About />
            <Profile />
            <Services />
            <CalltoAction />
            <ProjectManagment />
            <Projects />
            <Testimonials />
            <Blogs />
            <FAQ />
            <Newsletter />
            <Footer />
      </main>
    
  );
};
