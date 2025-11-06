"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface FormData {
  nombre: string;
  correo: string;
  mensaje: string;
}

interface RegistrationFormProps {
  onTimeout: () => void;
}

export default function RegistrationForm({ onTimeout }: RegistrationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    correo: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos en segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimeout]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    } else if (formData.nombre.trim().length < 2) {
      newErrors.nombre = "El nombre debe tener al menos 2 caracteres";
    }

    if (!formData.correo.trim()) {
      newErrors.correo = "El correo es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      newErrors.correo = "El correo no es válido";
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = "El mensaje es requerido";
    } else if (formData.mensaje.trim().length < 10) {
      newErrors.mensaje = "El mensaje debe tener al menos 10 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Usar la ruta API de Next.js (que actúa como proxy al backend)
      const response = await axios.post("/api/register", formData);

      if (response.data.success) {
        setSubmitStatus("success");
        setFormData({ nombre: "", correo: "", mensaje: "" });
        setTimeout(() => {
          setSubmitStatus("idle");
        }, 3000);
      }
    } catch (error: any) {
      console.error("Error al registrar:", error);
      setSubmitStatus("error");
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="registro"
      className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Regístrate Ahora
            </h2>
            <p className="text-xl text-gray-600">
              No pierdas tu oportunidad de ser parte de este evento único
            </p>
          </div>

          {/* Timer */}
          <div className="mb-8 p-6 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl text-white text-center shadow-lg">
            <div className="text-sm mb-2">Tiempo restante para registrarte</div>
            <div className="text-4xl font-bold font-mono">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm mt-2 opacity-90">
              {timeLeft < 60 && "¡Apúrate! El tiempo se está agotando"}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-xl"
          >
            <div className="mb-6">
              <label
                htmlFor="nombre"
                className="block text-gray-700 font-semibold mb-2"
              >
                Nombre Completo *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                  errors.nombre
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
                placeholder="Ingresa tu nombre completo"
              />
              {errors.nombre && (
                <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="correo"
                className="block text-gray-700 font-semibold mb-2"
              >
                Correo Electrónico *
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                  errors.correo
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
                placeholder="tu@correo.com"
              />
              {errors.correo && (
                <p className="text-red-500 text-sm mt-1">{errors.correo}</p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="mensaje"
                className="block text-gray-700 font-semibold mb-2"
              >
                Mensaje *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                rows={4}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all resize-none ${
                  errors.mensaje
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                } focus:outline-none focus:ring-2 focus:ring-indigo-200`}
                placeholder="Cuéntanos por qué quieres asistir al evento..."
              />
              {errors.mensaje && (
                <p className="text-red-500 text-sm mt-1">{errors.mensaje}</p>
              )}
            </div>

            {submitStatus === "success" && (
              <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                ¡Registro exitoso! Te contactaremos pronto.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                Error al registrar. Por favor, intenta nuevamente.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Enviando..." : "Registrarse"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
