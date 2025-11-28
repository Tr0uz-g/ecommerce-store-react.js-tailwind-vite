import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(false);

  useEffect(() => {
    // Verificar token al cargar la app
    const token = localStorage.getItem('token');
    if (token) {
      verifyToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (token) => {
    try {
      // 🔥 Cambiar a /api/auth/check que creamos
      const response = await fetch('http://localhost:4000/api/auth/check', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.valid && data.user) {
          setUser(data.user);
          console.log('✅ Usuario verificado:', data.user.role);
        } else {
          // Token inválido
          localStorage.removeItem('token');
          setUser(null);
        }
        setServerError(false);
      } else {
        // Si el endpoint no existe, intentar verificar manualmente
        console.log('Endpoint /check no disponible, verificando token manualmente');
        verifyTokenManually(token);
      }
    } catch (error) {
      console.error('Error verifying token:', error);
      // En caso de error, verificar manualmente
      verifyTokenManually(token);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Función de respaldo para verificar token manualmente
  const verifyTokenManually = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      if (payload.exp && payload.exp < currentTime) {
        // Token expirado
        localStorage.removeItem('token');
        setUser(null);
        return;
      }

      // Usar la información del payload del token
      setUser({
        id: payload.id,
        username: payload.username,
        email: payload.email,
        role: payload.role
      });
      setServerError(false);
      console.log('✅ Token verificado manualmente:', payload.role);
    } catch (error) {
      console.error('Error en verificación manual:', error);
      localStorage.removeItem('token');
      setUser(null);
      setServerError(true);
    }
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Credenciales inválidas');
      }

      const data = await response.json();
      const { token, user } = data;

      localStorage.setItem('token', token);
      setUser(user);
      setServerError(false);
      
      console.log('🔑 Login exitoso, rol:', user.role);
      
      return { success: true };
    } catch (error) {
      // Manejo específico de errores de conexión
      if (error.message.includes('Failed to fetch') || error.message.includes('ERR_CONNECTION_REFUSED')) {
        setServerError(true);
        return { 
          success: false, 
          error: 'No se puede conectar al servidor. Por favor, verifica que el servidor esté corriendo en el puerto 4000.' 
        };
      }
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error en el registro');
      }

      const data = await response.json();
      setServerError(false);
      return { success: true, message: data.message };
    } catch (error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('ERR_CONNECTION_REFUSED')) {
        setServerError(true);
        return { 
          success: false, 
          error: 'No se puede conectar al servidor. Por favor, verifica que el servidor esté corriendo.' 
        };
      }
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setServerError(false);
    console.log('🚪 Usuario cerró sesión');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    serverError,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin' // 🔥 Nueva propiedad para verificar admin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};