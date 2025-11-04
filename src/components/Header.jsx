import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegHeart } from "react-icons/fa";
import { IoBagOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { HiMenu, HiX } from "react-icons/hi";

const dressesDropdown = {
  columns: [
    {
      items: [
        { title: 'All Dresses', href: '/dresses/all' },
        { title: 'New Dresses', href: '/dresses/new' },
        { title: 'Best of Dresses', href: '/dresses/best' },
        { title: 'The Occasion Shop', href: '/dresses/occasion-shop' }
      ]
    },
    {
      items: [
        { title: 'Long Dresses', href: '/dresses/long' },
        { title: 'Midi Dresses', href: '/dresses/midi' },
        { title: 'Short Dresses', href: '/dresses/short' }
      ]
    },
    {
      items: [
        { title: 'Occasion Dresses', href: '/dresses/occasion' },
        { title: 'Fall Dresses', href: '/dresses/fall' },
        { title: 'Knit Dresses', href: '/dresses/knit' },
        { title: 'Silk Dresses', href: '/dresses/silk' },
        { title: 'Linen Dresses', href: '/dresses/linen' }
      ]
    },
    {
      items: [
        { title: 'Floral Dresses', href: '/dresses/floral' },
        { title: 'White Dresses', href: '/dresses/white' },
        { title: 'Black Dresses', href: '/dresses/black' }
      ]
    }
  ],
  featured: [
    {
      image: './image/img1.jpeg',
      title: 'Floral Dresses',
      href: '/dresses/floral'
    },
    {
      image: './image/img3.jpeg',
      title: 'The Occasion Shop',
      href: '/dresses/occasion-shop'
    }
  ]
};

const Header = () => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { title: 'New', href: '/new' },
    { title: 'Clothing', href: '/clothing' },
    { title: 'Dresses', href: '/dresses', hasDropdown: true },
    { title: 'Tops', href: '/tops' },
    { title: 'Jeans', href: '/jeans' },
    { title: 'Sweaters', href: '/sweaters' },
    { title: 'Weddings', href: '/weddings' },
    { title: 'Shoes', href: '/shoes' },
    { title: 'Accessories', href: '/accessories' },
    { title: 'Holiday', href: '/holiday' },
    { title: 'Curated', href: '/curated' }
  ];

  const handleNavClick = (href) => {
    navigate(href);
    setActiveDropdown(null);
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-white fixed top-0 left-0 right-0 z-50">
      
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
    
            <button
              className='lg:hidden'
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"          
            >
              {isMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>

            <button 
              onClick={() => handleNavClick('/')}
              className="text-2xl lg:text-3xl font-bold tracking-tight hover:opacity-80"
            >
              Reformation
            </button>

            <div className="flex items-center space-x-8 text-sm">
              <button className="hover:underline hidden md:block">Sustainability</button>
              <button className="hover:underline hidden md:block">Our stores</button>
              <button className="hover:underline hidden sm:block">Sign in</button>
              <button className="hover:opacity-70">
                <FaRegHeart size={20} className='hidden md:block'/>
                <CiSearch size={20} className='md:hidden '/>
              </button>
              <button className="hover:opacity-70">
                <IoBagOutline size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">

            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <div
                  key={item.title}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.title)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-[17px] font-medium hover:underline active:underline transition-opacity"
                  >
                    {item.title}
                  </button>

                  {item.hasDropdown && activeDropdown === item.title && (
                    <div className="fixed left-0 right-0 mt-3 z-50">
                      <div className="max-w-7xl mx-auto px-6">
                        <div className="bg-white border border-gray-200 shadow-lg p-8">
                          <div className="flex gap-8">

                            <div className="flex-1 grid grid-cols-4 gap-8">
                              {dressesDropdown.columns.map((column, idx) => (
                                <div key={idx} className="space-y-3">
                                  {column.items.map((link) => (
                                    <button
                                      key={link.title}
                                      onClick={() => handleNavClick(link.href)}
                                      className="block text-sm hover:underline text-left w-full"
                                    >
                                      {link.title}
                                    </button>
                                  ))}
                                </div>
                              ))}
                            </div>

                            <div className="flex gap-4">
                              {dressesDropdown.featured.map((item) => (
                                <button
                                  key={item.title}
                                  onClick={() => handleNavClick(item.href)}
                                  className="group"
                                >
                                  <div className="w-48 h-64 overflow-hidden mb-2 bg-gray-100">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                  </div>
                                  <p className="text-sm text-center group-hover:underline">
                                    {item.title}
                                  </p>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center">
              {searchOpen ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Search"
                    className="px-4 py-1 border border-gray-300 rounded focus:outline-none focus:border-black"
                    autoFocus
                    onBlur={() => setSearchOpen(false)}
                  />
                  <button onClick={() => setSearchOpen(false)}>
                    <CiSearch size={20} />
                  </button>
                </div>
              ) : (
            <div className=' p-4'>
              <div className='border-b w-full flex justify-between items-center pb-2 ' onClick={() => setSearchOpen(true)}>
               <input 
                type="text" 
                placeholder="Search" 
                className='flex-1 outline-none'
                />
                <CiSearch className='text-black' size={20} />
                </div>
               </div> 
              )}
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className='lg:hidden flex flex-col p-4 space-y-4 font-medium'>
          {navItems.map((item) => (
            <button
              key={item.title}
              onClick={() => handleNavClick(item.href)}
              className='py-2 border-b border-gray-100 text-left'
            >
              {item.title}
            </button>
          ))}
          <button onClick={() => handleNavClick('/signin')} className='py-2 border-b sm:hidden text-left'>Sign in</button>
          <button onClick={() => handleNavClick('/sustainability')} className='py-2 border-b md:hidden text-left'>Sustainability</button>
          <button onClick={() => handleNavClick('/stores')} className='py-2 md:hidden text-left'>Our stores</button>
        </div>
      )}
    </header>
  );
};

export default Header;