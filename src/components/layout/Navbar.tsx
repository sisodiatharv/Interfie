import { type FC, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoFull } from '../shared/Logo';
import { Button } from '../ui/Button';
import { useAppAuth } from '../../hooks/useAppAuth';
import { UserButton } from '@clerk/clerk-react';

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Help', href: '/help' },
];

export const Navbar: FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const { isClerkActive, isSignedIn, user, signOut } = useAppAuth();

  const isTransparent = location.pathname === '/';

  const handleMockSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isTransparent
            ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50'
            : 'bg-white/90 backdrop-blur-xl border-b border-gray-200/60 shadow-sm'
          }
        `}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <LogoFull size="md" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-4">
            {isSignedIn ? (
              <>
                <Link to="/dashboard">
                  <Button variant="outline" size="sm">Go to Dashboard</Button>
                </Link>
                {isClerkActive ? (
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8 rounded-full border border-gray-200 shadow-sm",
                        userButtonTrigger: "focus:ring-2 focus:ring-blue-500/20 focus:outline-none cursor-pointer"
                      }
                    }}
                  />
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-medium overflow-hidden cursor-pointer shadow-sm hover:scale-105 transition-transform"
                    >
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        user?.name.split(' ').map((n: string) => n[0]).join('')
                      )}
                    </button>

                    {dropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setDropdownOpen(false)}
                        />
                        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 py-2.5">
                          <div className="px-4 py-2 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                          </div>
                          <div className="px-1.5 py-1.5">
                            <button
                              onClick={handleMockSignOut}
                              className="w-full text-left px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors font-medium cursor-pointer"
                            >
                              Sign Out
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <Link to="/signin">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-gray-200/50 bg-white"
            >
              <div className="px-4 py-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                  {isSignedIn ? (
                    <>
                      <div className="flex items-center gap-3 px-3 py-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-medium overflow-hidden shadow-sm">
                          {user?.avatar ? (
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                          ) : (
                            user?.name.split(' ').map((n: string) => n[0]).join('')
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                      </div>
                      <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                        <Button variant="primary" size="sm" fullWidth>Go to Dashboard</Button>
                      </Link>
                      {!isClerkActive && (
                        <Button
                          variant="ghost"
                          size="sm"
                          fullWidth
                          onClick={async () => {
                            setMobileOpen(false);
                            await handleMockSignOut();
                          }}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700 font-medium"
                        >
                          Sign Out
                        </Button>
                      )}
                      {isClerkActive && (
                        <div className="flex justify-center pt-2">
                          <UserButton
                            appearance={{
                              elements: {
                                avatarBox: "w-8 h-8 rounded-full border border-gray-200 shadow-sm",
                                userButtonTrigger: "focus:ring-2 focus:ring-blue-500/20 focus:outline-none cursor-pointer"
                              }
                            }}
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <Link to="/signin" onClick={() => setMobileOpen(false)}>
                        <Button variant="outline" size="sm" fullWidth>Sign In</Button>
                      </Link>
                      <Link to="/signup" onClick={() => setMobileOpen(false)}>
                        <Button variant="primary" size="sm" fullWidth>Get Started</Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;
