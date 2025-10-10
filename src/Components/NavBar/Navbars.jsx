
// import logo from '../assets/logo.png'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo.png'

const NavBar = () =>{

  const navLink = (

       <div className='text-[20px] space-x-8  lg:flex '>
       {/* <li><a href='/'>Home</a></li>
        <li><a href='apps'>Apps</a></li>
        <li><a href='installation'>Installation</a></li>
        <NavLink to="/about">About</NavLink> */}
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/apps">Apps</NavLink></li>
        <li><NavLink to="/installation">Installation</NavLink></li>

        
       </div>
  )


    return(
        <>
            <div className="navbar bg-base-100  px-[80px] shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 
        0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content flex bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {/* <li><a>Item 1</a></li>
        <li><a>Item 2</a></li>
        <li><a>Item 3</a></li>
        <li><a>Item 4</a></li>
        <li><a>Item 5</a></li>
        <li><a>Item 6</a></li> */}
      {navLink}
      </ul>
    </div>
    <Link to="/" className="btn btn-ghost text-xl"><img src={logo} width='40px'></img> <h3 className='text-[#9F62F2]'>HERO.IO</h3></Link>
  </div>

  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 lg:flex items-center">
       {/* <li><a>Item 1</a></li>
        <li><a>Item 2</a></li>
        <li><a>Item 3</a></li> */}
    {navLink}
    </ul>
  </div>
    <div className='navbar-end'><a href='https://github.com/Riko-Mia' target='_blank' className=" btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-6 text-white"><i class="fa-brands fa-github"></i> Contribute</a></div>
</div>
        </>
    )
}
export default NavBar

