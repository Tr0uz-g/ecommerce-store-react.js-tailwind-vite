import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useCart } from "../components/context/CartContext";
import { CreditCard, Lock, Shield, CheckCircle, QrCode, Wallet, ArrowLeft, Copy, Scan } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Pay() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("nequi");
  const [orderCreated, setOrderCreated] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [nequiNumber] = useState("310-" + Math.random().toString().substr(2, 3) + "-" + Math.random().toString().substr(2, 4));
  const [nequiQR, setNequiQR] = useState(null);
  const [showQR, setShowQR] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm();

  const parsePrice = (price) => {
    if (!price) return 0;
    try {
      const priceString = price.toString().trim();
      const cleanPrice = priceString.replace(",", ".").replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleanPrice);
      return isNaN(parsed) ? 0 : parsed;
    } catch (error) {
      return 0;
    }
  };

  // Paso 1: Crear pedido con los datos del cliente
  const onCreateOrder = async (customerData) => {
    setLoading(true);

    try {
      const orderData = {
        customerInfo: {
          nombre: customerData.nombre,
          email: customerData.email,
          direccion: customerData.direccion,
          telefono: customerData.telefono || ""
        },
        cart: cart,
        total: finalTotal,
        paymentMethod: paymentMethod,
        status: 'pending'
      };

      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const result = await response.json();
        setCurrentOrder(result.order);
        setOrderCreated(true);
        
        // Generar QR para Nequi si es el método seleccionado
        if (paymentMethod === "nequi") {
          await generateNequiQR(result.order.orderNumber);
        }
        
        console.log('✅ Pedido creado:', result.order.orderNumber);
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Error creando el pedido. Intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  // Generar código QR para Nequi
  const generateNequiQR = async (orderNumber) => {
    try {
      const response = await fetch('http://localhost:4000/api/generate-nequi-qr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: nequiNumber,
          amount: finalTotal,
          orderNumber: orderNumber
        })
      });

      if (response.ok) {
        const result = await response.json();
        setNequiQR(result.qrData);
      }
    } catch (error) {
      console.error('Error generando QR:', error);
    }
  };

  // Paso 2: Verificar pago
  const onVerifyPayment = async () => {
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:4000/api/orders/${currentOrder.id}/verify-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      const result = await response.json();

      if (result.success) {
        // Enviar email de confirmación
        await fetch('http://localhost:4000/api/send-confirmation', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            order: currentOrder,
            customerEmail: watch('email')
          })
        });

        setPaid(true);
        clearCart();
        console.log('✅ Pago verificado exitosamente');
      } else {
        alert(result.message || 'Error verificando el pago. Intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    await onCreateOrder(data);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Número copiado al portapapeles');
  };

  const shippingCost = totalPrice >= 50 ? 0 : 5.99;
  const finalTotal = totalPrice + shippingCost;

  if (paid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">¡Pago Exitoso! 🎉</h1>
          <p className="text-gray-600 mb-2">
            Hemos enviado los detalles de tu compra a <strong>{watch('email')}</strong>.
          </p>
          <p className="text-gray-600 mb-6">
            Número de orden: <strong>{currentOrder?.orderNumber}</strong>
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/tienda")}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Seguir Comprando
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Volver atrás</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {orderCreated ? 'Realizar Pago' : 'Finalizar Compra'}
          </h1>
          <p className="text-gray-600">
            {orderCreated 
              ? 'Completa el pago para confirmar tu pedido' 
              : 'Selecciona tu método de pago preferido'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Columna izquierda - Resumen */}
          <div className="space-y-6">
            {/* Resumen del pedido */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {cart.map((item) => {
                  const itemPrice = parsePrice(item.price);
                  const itemTotal = itemPrice * item.quantity;
                  return (
                    <div key={item.id} className="flex justify-between items-center py-2 border-b">
                      <div className="flex items-center gap-3">
                        <img
                          src={`http://localhost:4000/public/${item.img}`}
                          alt={item.nombre}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="font-medium text-sm">{item.nombre}</p>
                          <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold">${itemTotal.toFixed(2)}</p>
                    </div>
                  );
                })}
              </div>
              <div className="border-t mt-4 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Envío:</span>
                  <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                    {shippingCost === 0 ? 'GRATIS' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total:</span>
                  <span className="text-green-600">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Información de seguridad */}
            <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-900">Compra Protegida</span>
              </div>
              <p className="text-sm text-blue-800">
                {orderCreated 
                  ? 'Tu pedido está reservado. Completa el pago para confirmarlo.'
                  : 'Tu información personal y de pago está protegida.'
                }
              </p>
            </div>
          </div>

          {/* Columna derecha - Formulario o Instrucciones de pago */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            {!orderCreated ? (
              <>
                <h2 className="text-xl font-semibold mb-6">Método de Pago</h2>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("nequi")}
                    className={`p-4 border-2 rounded-lg text-center transition-all cursor-pointer ${
                      paymentMethod === "nequi" 
                        ? "border-green-500 bg-green-50" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <QrCode className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <span className="font-medium">Nequi</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("paypal")}
                    className={`p-4 border-2 rounded-lg text-center transition-all cursor-pointer ${
                      paymentMethod === "paypal" 
                        ? "border-blue-500 bg-blue-50" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Wallet className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <span className="font-medium">PayPal</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Campos del formulario */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      {...register("nombre", { required: "El nombre es obligatorio" })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Juan Pérez"
                    />
                    {errors.nombre && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      {...register("email", { 
                        required: "El email es obligatorio",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Email inválido"
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="tu@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dirección de envío *
                    </label>
                    <input
                      type="text"
                      {...register("direccion", { required: "La dirección es obligatoria" })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Calle, número, ciudad, código postal"
                    />
                    {errors.direccion && (
                      <p className="text-red-500 text-sm mt-1">{errors.direccion.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      {...register("telefono")}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="310 123 4567"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || cart.length === 0}
                    className="cursor-pointer w-full bg-green-600 text-white py-4 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Creando pedido...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Continuar con el Pago
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              /* PANTALLA DE PAGO - Después de crear el pedido */
              <div className="text-center">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <h2 className="text-xl font-semibold text-green-900 mb-2">Pedido Creado Exitosamente</h2>
                  <p className="text-green-700">Número de orden: <strong>{currentOrder?.orderNumber}</strong></p>
                </div>

                <h2 className="text-xl font-semibold mb-6">Completa tu Pago</h2>
                
                {paymentMethod === "nequi" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4 justify-center">
                      <QrCode className="w-6 h-6 text-green-600" />
                      <h3 className="font-semibold text-green-900 text-lg">Pago por Nequi</h3>
                    </div>
                    
                    {/* Selector de método: Número o QR */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <button
                        onClick={() => setShowQR(false)}
                        className={`p-3 border-2 rounded-lg text-center transition-all cursor-pointer ${
                          !showQR 
                            ? "border-green-500 bg-green-100" 
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Copy className="w-6 h-6 mx-auto mb-2 text-green-600" />
                        <span className="text-sm font-medium">Número</span>
                      </button>
                      
                      <button
                        onClick={() => setShowQR(true)}
                        className={`p-3 border-2 rounded-lg text-center transition-all cursor-pointer ${
                          showQR 
                            ? "border-green-500 bg-green-100" 
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Scan className="w-6 h-6 mx-auto mb-2 text-green-600" />
                        <span className="text-sm font-medium">Código QR</span>
                      </button>
                    </div>

                    {!showQR ? (
                      /* MODO NÚMERO */
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <p className="text-sm text-gray-600 mb-2">Número de Nequi:</p>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-green-600">{nequiNumber}</span>
                            <button
                              onClick={() => copyToClipboard(nequiNumber)}
                              className="p-2 text-gray-500 hover:text-green-600 transition-colors cursor-pointer"
                              title="Copiar número"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="bg-white rounded-lg p-4 border text-left">
                          <p className="font-semibold text-green-800 mb-2">Instrucciones:</p>
                          <ol className="text-sm text-green-700 space-y-2 list-decimal list-inside">
                            <li>Abre la app de Nequi</li>
                            <li>Ve a <strong>Pagar → Transferir</strong></li>
                            <li>Pega el número: <strong>{nequiNumber}</strong></li>
                            <li>Transfiere: <strong>${finalTotal.toFixed(2)}</strong></li>
                            <li>Regresa aquí y confirma el pago</li>
                          </ol>
                        </div>
                      </div>
                    ) : (
                      /* MODO QR */
                      <div className="space-y-4">
                        {nequiQR ? (
                          <>
                            <div className="bg-white rounded-lg p-6 border text-center">
                              <img 
                                src={nequiQR.qrImage} 
                                alt="Código QR Nequi"
                                className="w-48 h-48 mx-auto mb-4"
                              />
                              <p className="text-sm text-gray-600">
                                Escanea este código con la app de Nequi
                              </p>
                            </div>

                            <div className="bg-white rounded-lg p-4 border text-left">
                              <p className="font-semibold text-green-800 mb-2">Instrucciones QR:</p>
                              <ol className="text-sm text-green-700 space-y-2 list-decimal list-inside">
                                <li>Abre la app de Nequi</li>
                                <li>Toca <strong>"Pagar"</strong></li>
                                <li>Elige <strong>"Escáner QR"</strong></li>
                                <li>Escanea este código</li>
                                <li>Confirma el pago de <strong>${finalTotal.toFixed(2)}</strong></li>
                              </ol>
                            </div>
                          </>
                        ) : (
                          <div className="bg-yellow-50 border border-yellow-200 rounded p-4 text-center">
                            <p className="text-yellow-800">Generando código QR...</p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mt-4">
                      <p className="text-sm text-yellow-800">
                        <strong>Importante:</strong> {showQR ? 'Usa el código QR' : 'Usa el número exacto'} para identificar tu pago
                      </p>
                    </div>

                    <button
                      onClick={onVerifyPayment}
                      disabled={loading}
                      className="cursor-pointer w-full mt-6 bg-green-600 text-white py-4 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Verificando pago...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Ya pagué, verificar pago
                        </>
                      )}
                    </button>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4 justify-center">
                      <Wallet className="w-6 h-6 text-blue-600" />
                      <h3 className="font-semibold text-blue-900 text-lg">Pago por PayPal</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border text-center">
                        <p className="text-lg font-semibold text-blue-800 mb-2">
                          Total a pagar: ${finalTotal.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600 mb-4">
                          Serás redirigido a PayPal para completar tu pago de forma segura
                        </p>
                        
                        {/* Información de la orden */}
                        <div className="bg-gray-50 rounded p-3 text-left">
                          <p className="text-sm font-medium text-gray-700">Resumen:</p>
                          <p className="text-sm text-gray-600">Productos: {cart.length}</p>
                          <p className="text-sm text-gray-600">Orden: {currentOrder?.orderNumber}</p>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border text-left">
                        <p className="font-semibold text-blue-800 mb-2">Instrucciones:</p>
                        <ol className="text-sm text-blue-700 space-y-2 list-decimal list-inside">
                          <li>Serás redirigido a PayPal</li>
                          <li>Inicia sesión en tu cuenta</li>
                          <li>Confirma el pago de <strong>${finalTotal.toFixed(2)}</strong></li>
                          <li>Volverás automáticamente a Jibson Store</li>
                          <li>Tu pedido se confirmará automáticamente</li>
                        </ol>
                      </div>

                      <button
                        onClick={onVerifyPayment}
                        disabled={loading}
                        className="cursor-pointer w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Redirigiendo a PayPal...
                          </>
                        ) : (
                          <>
                            <Wallet className="w-5 h-5" />
                            Pagar con PayPal
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setOrderCreated(false)}
                  className="cursor-pointer w-full mt-4 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  ← Volver a editar información
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}