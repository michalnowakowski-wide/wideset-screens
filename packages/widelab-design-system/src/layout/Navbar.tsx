import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { IconButton } from 'src/components/_deprecated/IconButton';
import { IconArrowLeft } from 'src/icons';
import { cn } from 'src/lib/utils';
import { routes } from 'src/routes';

const navLinks = [
  {
    label: 'Home',
    to: routes.home,
  },
  {
    label: 'Another page',
    to: routes.anotherPage,
  },
];

const Navbar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      <div className={cn('block shrink-0 transition-all', isCollapsed ? 'w-20' : 'w-96')} />

      <div
        className={cn(
          'border-r border-r-gray-300 bg-white pt-10',
          'fixed top-0 bottom-0 left-0',
          'flex flex-col',
          'transition-all',
          isCollapsed ? 'w-20' : 'w-96',
        )}
      >
        <div className="mx-4 mb-10 flex items-center justify-between">
          {!isCollapsed && 'LOGO'}
          <IconButton
            preset="border"
            variant="secondary"
            Icon={IconArrowLeft}
            onClick={() => {
              setIsCollapsed((prev) => !prev);
            }}
            className={cn('transition-transform', isCollapsed ? 'rotate-180' : '')}
          />
        </div>

        <nav className="flex flex-col">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              className="text-gray-1000 mx-4 my-1 overflow-hidden rounded-md bg-gray-400 p-2 px-4 whitespace-nowrap hover:bg-gray-600"
              to={item.to}
            >
              {isCollapsed ? item.label.slice(0, 1) : item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navbar;
