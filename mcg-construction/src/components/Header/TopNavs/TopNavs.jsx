import {AiFillPhone, AiOutlineClockCircle} from 'react-icons/ai'

const TopNavs = () => {
  return (
    <div className='hidden xs:flex justify-between items-center px-4 py-1 bg-black/90'>
        <div className='flex gap-2 items-center'>
            <div className='hidden xs:flex items-center sm:px-4'>
                <AiOutlineClockCircle size={20} className='mr-2 text-white'/>
                <p className='text-sm text-gray-700'>9AM - 5PM</p>
            </div>
            <div className='flex items-center sm:px-4'>
                <AiFillPhone size={20} className='mr-2 text-white'/>
                <p className='text-sm text-gray-700'>+251-958-598-7899</p>
            </div>
        </div>
        
        <button className="btn-cta">Contact</button>
    </div>
  );
};
export default TopNavs;