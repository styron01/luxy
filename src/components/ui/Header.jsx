import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks';
import SearchBar from './SearchBar';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar';
import luxyImage from '../../assets/luxy.png';

export const Header = () => {
  const auth = useAuth();
  const location = useLocation();
  const { user } = auth;

  const [showSearchBar, setShowSearchBar] = useState(true);
  const [hasShadow, setHasShadow] = useState(false);

  const handleScroll = () => {
    setHasShadow(window.scrollY > 0);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    setShowSearchBar(location.pathname === '/');

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location]);

  return (
    <header
      className={` z-50 w-full bg-white transition-shadow ${
        hasShadow ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={luxyImage}
            alt="Luxy Logo"
            className="h-20 w-20 md:h-24 md:w-24 object-contain rounded-xl  transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Search Bar */}
        {showSearchBar && (
          <div className="flex-1 mx-4">
            <SearchBar />
          </div>
        )}

        {/* User / Menu */}
        <Link
          to={user ? '/account' : '/login'}
          className="flex items-center gap-2 rounded-full border border-gray-300 py-2 px-3 hover:shadow-md transition-all"
        >
          {/* Hamburger for mobile */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6 md:hidden"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>

          {/* Avatar */}
          <div className="h-10 w-10 overflow-hidden rounded-full">
            {user ? (
              <Avatar>
                <AvatarImage
                  src={user.picture || 'https://res.cloudinary.com/rahul4019/image/upload/v1695133265/pngwing.com_zi4cre.png'}
                  className="h-full w-full object-cover"
                />
              </Avatar>
            ) : (
              <svg
                fill="#858080"
                viewBox="0 0 24 24"
                className="h-10 w-10"
              >
                <path d="M12 12c2.209 0 4-1.791 4-4s-1.791-4-4-4-4 1.791-4 4 1.791 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            )}
          </div>
        </Link>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>
    </header>
  );
};