import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
  username: string;
  roles: string[];
  domain: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (user: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_TOKEN = '@dp-management-platform:auth_token';
const STORAGE_USER = '@dp-management-platform:user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);  
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();

    if (token && storedUser) {
      setUser(storedUser);
    }
    
    setIsLoading(false);
  }, []);

  const login = async (user: string, pass: string): Promise<boolean> => {
    if (user === 'admin' && pass === '123456') {
      const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMiLCJpYXQiOjE1MTYyMzkwMjJ9.mocksignature"; 
      
      const mockUser: User = { 
        username: 'admin',
        roles: ['Data Owner', 'Developer'],
        domain: 'Test Domain'
      };

      localStorage.setItem(STORAGE_USER, JSON.stringify(mockUser));
      localStorage.setItem(STORAGE_TOKEN, mockToken);
      
      setUser(mockUser);
      return true;
    }
    if (user === 'Laura Schuiki' && pass === '123456') {
      const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMiLCJpYXQiOjE1MTYyMzkwMjJ9.mocksignature";
      const mockUser: User = { 
        username: 'Laura Schuiki',
        roles: ['Data Owner'],
        domain: 'Research and Development Domain'
      };
      localStorage.setItem(STORAGE_USER, JSON.stringify(mockUser));
      localStorage.setItem(STORAGE_TOKEN, mockToken);
      
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthProvider missing');
  return context;
};

function getStoredToken() {
  return localStorage.getItem(STORAGE_TOKEN);
}

function getStoredUser() {
  const storedUser = localStorage.getItem(STORAGE_USER);
  return storedUser ? JSON.parse(storedUser) : null;
}