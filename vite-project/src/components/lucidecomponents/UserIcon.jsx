import { User, X, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../auth/useAuth";

export default function UserAuthModal({ open: externalOpen, onOpenChange }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Usa la prop externa si está disponible, sino el estado interno
  const open = externalOpen !== undefined ? externalOpen : internalOpen;
  
  const setOpen = (value) => {
    if (onOpenChange) {
      onOpenChange(value);
    } else {
      setInternalOpen(value);
    }
  };

  const { user, login, register: registerAuth, logout, isAuthenticated } = useAuth();

  // Configuración de React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    trigger
  } = useForm({
    mode: "onChange"
  });

  const password = watch("password");

  // Resetear form cuando se cierra el modal
  useEffect(() => {
    if (!open) {
      reset();
      setMessage('');
    }
  }, [open, reset]);

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage('');

    try {
      let result;
      
      if (isLogin) {
        result = await login({
          email: data.email,
          password: data.password
        });
      } else {
        result = await registerAuth({
          username: data.username,
          email: data.email,
          password: data.password
        });
      }

      if (result.success) {
        setOpen(false);
        reset();
      } else {
        setMessage(result.error);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    reset();
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage('');
    reset();
  };

  return (
    <>
      {/* Botón Usuario - solo se muestra si no hay control externo */}
      {onOpenChange === undefined && (
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-full hover:bg-blue-500 transition flex items-center gap-2"
        >
          <User className="w-6 h-6 text-white" />
          {isAuthenticated && (
            <span className="hidden lg:inline text-sm font-medium">
              {user?.username}
            </span>
          )}
        </button>
      )}

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              // Vista cuando el usuario está logueado
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-blue-600 mb-2">
                  ¡Hola, {user?.username}!
                </h2>
                <p className="text-gray-600 mb-6">{user?.email}</p>
                
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              // Vista de login/register
              <>
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
                  {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                </h2>

                {message && (
                  <div className={`p-3 rounded-lg mb-4 ${
                    message.includes('éxito') 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {message}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {!isLogin && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Usuario
                      </label>
                      <input
                        type="text"
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          errors.username 
                            ? 'border-red-500 focus:ring-red-500' 
                            : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        placeholder="Tu usuario"
                        {...register("username", {
                          required: !isLogin && "El usuario es requerido",
                          minLength: {
                            value: 3,
                            message: "Mínimo 3 caracteres"
                          }
                        })}
                      />
                      {errors.username && (
                        <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
                      )}
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.email 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:ring-blue-500'
                      }`}
                      placeholder="tu@email.com"
                      {...register("email", {
                        required: "El email es requerido",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Email inválido"
                        }
                      })}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.password 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:ring-blue-500'
                      }`}
                      placeholder="********"
                      {...register("password", {
                        required: "La contraseña es requerida",
                        minLength: {
                          value: 6,
                          message: "Mínimo 6 caracteres"
                        }
                      })}
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                    )}
                  </div>

                  {!isLogin && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirmar Contraseña
                      </label>
                      <input
                        type="password"
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          errors.confirmPassword 
                            ? 'border-red-500 focus:ring-red-500' 
                            : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        placeholder="********"
                        {...register("confirmPassword", {
                          required: !isLogin && "Confirma tu contraseña",
                          validate: value => 
                            value === password || "Las contraseñas no coinciden"
                        })}
                      />
                      {errors.confirmPassword && (
                        <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Cargando...' : (isLogin ? 'Ingresar' : 'Registrarse')}
                  </button>
                </form>

                <div className="mt-4 text-center text-sm text-gray-600">
                  <p>
                    {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
                    <button
                      type="button"
                      onClick={switchMode}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      {isLogin ? 'Regístrate' : 'Inicia Sesión'}
                    </button>
                  </p>
                  
                  {isLogin && (
                    <p className="mt-1">
                      <button
                        type="button"
                        className="text-blue-600 hover:underline"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}