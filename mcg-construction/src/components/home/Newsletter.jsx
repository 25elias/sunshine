import { IoMail } from 'react-icons/io5';

export const Newsletter = () => {
  return (
    <section className='w-full h-full py-16 bg-gray-100'>
        <div className='py-2 wrapper flex flex-col justify-center items-center text-center gap-2'>
          <Headline />
          <div className='flex flex-col gap-4 capitalize'>
             <span className="text-xl sm:text-3xl  text-amber-400 font-bold tracking-wide">Uploads to our latest collection</span>
              <p className="text-sm text-black/50 font-semibold tracking-wider ">Get you 20% off on your first order just by subscribbing to our nnewsletter</p>
              <form className='mt-8 flex items-center justify-center gap-2 h-8 w-full'>
                <div className='flex items-center gap-2  bg-white p-1 rounded-full w-full'>
                  <IoMail className='min-w-8 min-h-8 bg-amber-400 text-white p-1 rounded-full' />
                  <input type="email" placeholder='Enter email address' className='w-full p-2 border-none placeholder:text-black/50 placeholder:text-xs text-xs text-black/70 rounded-full'  />
                 </div>
                <button  className="btn-cta_secondary" >Subscribe</button>
              </form>
          </div>
        </div>
    </section>
  );
};


// Headline
export const Headline = () => {
  return(
    <div className="text-center capitalize">
      <p className="text-xs text-black/70 font-semibold tracking-wider mb-2">Our newsletter</p>
      <h2 className="text-black/90 font-bold tracking-wide text-center">Subscribe to our newsletter to get</h2>
    </div>
  );
};
