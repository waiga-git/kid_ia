
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Book, Puzzle, Bot, School, Trophy, Code, LogIn, User, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getUserInitials = () => {
    if (!user) return "?";
    return user.email?.charAt(0).toUpperCase() || "U";
  };

  return (
    <header className="bg-white shadow-md py-4 px-6 rounded-b-3xl border-b-4 border-kid-blue">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Bot className="h-8 w-8 text-kid-blue animate-bounce-light" />
          <span className="text-2xl font-bold text-kid-blue">Kër IA</span>
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-kid-blue"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <span className="text-3xl font-bold">×</span>
          ) : (
            <span className="text-3xl">≡</span>
          )}
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          <NavLink to="/lessons" icon={<Book />}>Leçons</NavLink>
          <NavLink to="/games" icon={<Puzzle />}>Jeux</NavLink>
          <NavLink to="/coder" icon={<Code />}>Coder</NavLink>
          <NavLink to="/progress" icon={<Trophy />}>Progrès</NavLink>
          <NavLink to="/about" icon={<School />}>À propos</NavLink>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="focus:outline-none">
                <Avatar className="h-9 w-9 border-2 border-kid-blue cursor-pointer hover:opacity-80 transition-opacity">
                  <AvatarFallback className="bg-kid-yellow text-kid-blue">
                    {getUserInitials()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profil</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Déconnexion</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link 
              to="/auth" 
              className="flex items-center gap-2 text-gray-700 hover:text-kid-blue transition-colors px-4 py-2 rounded-full hover:bg-kid-yellow"
            >
              <LogIn className="text-kid-blue h-5 w-5" />
              <span className="font-medium">Connexion</span>
            </Link>
          )}
        </nav>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 flex flex-col gap-4 bg-kid-yellow p-4 rounded-2xl animate-accordion-down">
          <NavLink to="/lessons" icon={<Book />}>Leçons</NavLink>
          <NavLink to="/games" icon={<Puzzle />}>Jeux</NavLink>
          <NavLink to="/coder" icon={<Code />}>Coder</NavLink>
          <NavLink to="/progress" icon={<Trophy />}>Progrès</NavLink>
          <NavLink to="/about" icon={<School />}>À propos</NavLink>
          
          {user ? (
            <>
              <hr className="border-t border-gray-300" />
              <NavLink to="/profile" icon={<User />}>Profil</NavLink>
              <button 
                className="flex items-center gap-2 text-gray-700 hover:text-kid-blue transition-colors px-4 py-2 rounded-full hover:bg-kid-yellow/50 w-full text-left"
                onClick={handleSignOut}
              >
                <LogOut className="text-kid-blue" />
                <span className="font-medium">Déconnexion</span>
              </button>
            </>
          ) : (
            <>
              <hr className="border-t border-gray-300" />
              <NavLink to="/auth" icon={<LogIn />}>Connexion</NavLink>
            </>
          )}
        </nav>
      )}
    </header>
  );
};

type NavLinkProps = {
  children: React.ReactNode;
  to: string;
  icon: React.ReactNode;
};

const NavLink = ({ children, to, icon }: NavLinkProps) => (
  <Link 
    to={to}
    className="flex items-center gap-2 text-gray-700 hover:text-kid-blue transition-colors px-4 py-2 rounded-full hover:bg-kid-yellow"
  >
    <span className="text-kid-blue">{icon}</span>
    <span className="font-medium">{children}</span>
  </Link>
);

export default Header;
