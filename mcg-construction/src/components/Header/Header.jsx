import React from 'react'
import TopNavs from './TopNavs/TopNavs'
import NavBars from './NavBars/NavBars'

 const Header = () => {
  return (
    <header className='min-w-full'>
        <TopNavs />
        <NavBars />
    </header>
  );
};
export default Header;