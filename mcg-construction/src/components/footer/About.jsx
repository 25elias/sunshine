import socials from '../socials';


export const About = () => {


  return (
    <div className=''>
        <div className='flex items-center gap-2'>
            <h4 className='text-lg text-white font-bold tracking-widest'>MCG GENERAL <br /> Construction PLC.</h4>
        </div>
        <p className='text-sm text-white/80  font-medium py-3 mt-3'>Alias praesentium beatae aliquid enim, reiciendis unde id est vel error eveniet corrupti illo. Quia nisi unde totam eos quaerat cumque perferendis.</p>
        <div className='flex flex-wrap items-center gap-2 pt-4'>
        {
            socials.slice(0,5).map((social, idx) => {
                return (
                    <ul key={idx}>
                        <li className="p-1 bg-amber-400 rounded-full text-white drop-shadow-2xl drop-shadow-amber-500/30">{social.icon}</li>
                    </ul>

                );
            })
        }
        </div>
    </div>
  );
};
