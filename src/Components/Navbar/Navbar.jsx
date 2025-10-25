import React from 'react';
import Link from './Link';

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/home",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];


const Navbar = () => {
    return (
      <nav>
        <ul className="flex">
          {navigationData.map((item) => (
            <Link key={item.id} item={item}></Link>
          ))}
        </ul>

        {/* <ul className='flex'>
          {navigationData.map((item) => (
            <li className="mr-10">
              <a href={item.path}>{item.name}</a>
            </li>
          ))}
        </ul> */}
        {/* <ul className='flex'>
                <li className='mr-10'><a href="">Home</a></li>
                <li className='mr-10'><a href="">About</a></li>
                <li className='mr-10'><a href="">Contact</a></li>
            </ul> */}
      </nav>
    );
};

export default Navbar;