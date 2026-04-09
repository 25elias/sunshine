import Link from "next/link";
import blogs from "../../../../public/api/blogs";
import Blog from "./Blog";
import { Headline } from "./Headline";


export const Blogs = () => {
    return(
        <section className="wrapper h-full py-12">
            <div className="">
                <Headline />
                <div className="flex justify-between gap-4">
                    <h2 className="capitalize">Latest news</h2>
                    <Link href="/" className='btn-cta_secondary mb-3'>View all blogs</Link>
                </div>

                <div className="w-full post lg:gap-10 gap-4 mt-4">
                    {blogs.slice(0,4).map((blog, idx) => 
                        <Blog  key={idx} blog={blog} />
                    )}
                </div>
            </div>
        </section>
    );
};

