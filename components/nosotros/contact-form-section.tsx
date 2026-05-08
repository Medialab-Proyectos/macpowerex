"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, ArrowRight, Shield, Clock, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactFormSectionProps {
  submitButtonClassName?: string;
}

const trustSignals = [
  { icon: Shield, text: "Datos protegidos con encriptación SSL" },
  { icon: Clock, text: "Respuesta en menos de 24 horas" },
  { icon: Headphones, text: "Asesor especializado asignado" },
];

export function ContactFormSection({ submitButtonClassName }: ContactFormSectionProps = {}) {
  const [empresa, setEmpresa] = useState("");
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    cargo: "",
    solucion: "",
    mensaje: "",
    periodo: "",
    presupuesto: "",
    contacto: "",
    contactoOtro: "",
  });

  const showBANT = empresa.trim().length > 0;

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/332dd2aa53b9df395cd70a5f37347886", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Empresa: empresa || "No especificada",
          Nombre: formData.nombreCompleto,
          Email: formData.email,
          Teléfono: formData.telefono,
          Cargo: formData.cargo,
          Solución: formData.solucion,
          Mensaje: formData.mensaje,
          Periodo: formData.periodo,
          Presupuesto: formData.presupuesto,
          Contacto: formData.contacto === "otro" ? formData.contactoOtro : formData.contacto,
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1629] to-[#0a0e1a]" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EAFC7]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00ffe3]/8 rounded-full blur-[150px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left column — copy & trust signals */}
          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <span className="inline-block mb-4 text-xs font-bold tracking-widest uppercase text-[#2EAFC7]">
              Contacto
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] mb-5">
              ¿Listo para{" "}
              <span className="bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3] bg-clip-text text-transparent">
                transformar
              </span>
              {" "}tu empresa?
            </h2>
            <p className="text-lg text-white/50 leading-relaxed mb-10">
              Cuéntanos tus necesidades y te ayudaremos a encontrar la mejor solución tecnológica para tu organización.
            </p>

            {/* Trust signals */}
            <div className="space-y-4">
              {trustSignals.map((signal) => (
                <div key={signal.text} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2EAFC7]/10 text-[#2EAFC7]">
                    <signal.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm text-white/60">{signal.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] p-6 md:p-10 shadow-2xl">
              {status === "success" ? (
                <div className="text-center h-full flex flex-col justify-center items-center py-16">
                  <div className="w-20 h-20 rounded-full bg-[#00ffe3]/10 flex items-center justify-center mb-6 animate-reveal-scale">
                    <CheckCircle className="h-10 w-10 text-[#00ffe3]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    ¡Mensaje enviado correctamente!
                  </h3>
                  <p className="text-white/50 mb-8 max-w-sm">
                    Pronto uno de nuestros asesores especializados se comunicará contigo.
                  </p>
                  <Button 
                    onClick={() => {
                      setStatus("idle");
                      setEmpresa("");
                      setFormData({
                        nombreCompleto: "", email: "", telefono: "", cargo: "",
                        solucion: "", mensaje: "", periodo: "", presupuesto: "", contacto: "", contactoOtro: ""
                      });
                    }}
                    variant="outline"
                    className="border-white/15 text-white bg-white/5 hover:bg-white/10"
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Nombre Completo */}
                  <div className="space-y-2">
                    <Label htmlFor="nombreCompleto" className="text-white/70 text-sm">
                      Nombre Completo <span className="text-[#2EAFC7]">*</span>
                    </Label>
                    <Input
                      id="nombreCompleto"
                      placeholder="Juan Rodriguez"
                      required
                      value={formData.nombreCompleto}
                      onChange={(e) =>
                        setFormData({ ...formData, nombreCompleto: e.target.value })
                      }
                      className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/70 text-sm">
                      Email <span className="text-[#2EAFC7]">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jrodriguez@scp.com.co"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Teléfono */}
                  <div className="space-y-2">
                    <Label htmlFor="telefono" className="text-white/70 text-sm">Teléfono</Label>
                    <Input
                      id="telefono"
                      placeholder="+57 3013054079"
                      value={formData.telefono}
                      onChange={(e) =>
                        setFormData({ ...formData, telefono: e.target.value })
                      }
                      className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                    />
                  </div>

                  {/* Empresa */}
                  <div className="space-y-2">
                    <Label htmlFor="empresa" className="text-white/70 text-sm">Empresa</Label>
                    <Input
                      id="empresa"
                      placeholder="Nombre de tu empresa"
                      value={empresa}
                      onChange={(e) => setEmpresa(e.target.value)}
                      className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                    />
                  </div>
                </div>

                {/* BANT Fields - Show when empresa is filled */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: showBANT ? "500px" : "0",
                    opacity: showBANT ? 1 : 0,
                  }}
                >
                  {showBANT && (
                    <div className="space-y-5 pt-1">
                      {/* Cargo */}
                      <div className="space-y-2">
                        <Label htmlFor="cargo" className="text-white/70 text-sm">Cargo</Label>
                        <Input
                          id="cargo"
                          placeholder="Personal de Compras"
                          value={formData.cargo}
                          onChange={(e) =>
                            setFormData({ ...formData, cargo: e.target.value })
                          }
                          className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Qué solución estás buscando */}
                <div className="space-y-2">
                  <Label htmlFor="solucion" className="text-white/70 text-sm">¿Qué solución estás buscando?</Label>
                  <Select
                    value={formData.solucion}
                    onValueChange={(value) =>
                      setFormData({ ...formData, solucion: value })
                    }
                  >
                    <SelectTrigger id="solucion" className="bg-white/[0.06] border-white/10 text-white h-12 [&>span]:text-white/50">
                      <SelectValue placeholder="Productos Apple" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="productos-apple">Productos Apple</SelectItem>
                      <SelectItem value="soluciones-it">Soluciones IT</SelectItem>
                      <SelectItem value="daas">Device as a Service (DaaS)</SelectItem>
                      <SelectItem value="labpower">Servicio Técnico LabPower</SelectItem>
                      <SelectItem value="consultoria">Consultoría</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Cómo podemos ayudarte */}
                <div className="space-y-2">
                  <Label htmlFor="mensaje" className="text-white/70 text-sm">
                    ¿Cómo te podemos ayudar? <span className="text-[#2EAFC7]">*</span>
                  </Label>
                  <Textarea
                    id="mensaje"
                    placeholder="Describe tu necesidad..."
                    rows={4}
                    required
                    value={formData.mensaje}
                    onChange={(e) =>
                      setFormData({ ...formData, mensaje: e.target.value })
                    }
                    className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 min-h-[120px]"
                  />
                </div>

                {/* BANT Fields - Period and Budget */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: showBANT ? "300px" : "0",
                    opacity: showBANT ? 1 : 0,
                  }}
                >
                  {showBANT && (
                    <div className="space-y-5">
                      {/* Periodo */}
                      <div className="space-y-2">
                        <Label htmlFor="periodo" className="text-white/70 text-sm">
                          ¿En qué periodo piensas implementar la solución?
                        </Label>
                        <Select
                          value={formData.periodo}
                          onValueChange={(value) =>
                            setFormData({ ...formData, periodo: value })
                          }
                        >
                          <SelectTrigger id="periodo" className="bg-white/[0.06] border-white/10 text-white h-12 [&>span]:text-white/50">
                            <SelectValue placeholder="Q1 (Ene - Mar)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="q1">Q1 (Ene - Mar)</SelectItem>
                            <SelectItem value="q2">Q2 (Abr - Jun)</SelectItem>
                            <SelectItem value="q3">Q3 (Jul - Sep)</SelectItem>
                            <SelectItem value="q4">Q4 (Oct - Dic)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Presupuesto */}
                      <div className="space-y-2">
                        <Label className="text-white/70 text-sm">¿Cuenta con Presupuesto?</Label>
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="presupuesto"
                              value="si"
                              checked={formData.presupuesto === "si"}
                              onChange={(e) =>
                                setFormData({ ...formData, presupuesto: e.target.value })
                              }
                              className="w-4 h-4 accent-[#2EAFC7]"
                            />
                            <span className="text-sm text-white/70">Sí</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="presupuesto"
                              value="no"
                              checked={formData.presupuesto === "no"}
                              onChange={(e) =>
                                setFormData({ ...formData, presupuesto: e.target.value })
                              }
                              className="w-4 h-4 accent-[#2EAFC7]"
                            />
                            <span className="text-sm text-white/70">No</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cómo se contactó */}
                <div className="space-y-2">
                  <Label htmlFor="contacto" className="text-white/70 text-sm">Cómo se contactó con nosotros</Label>
                  <Select
                    value={formData.contacto}
                    onValueChange={(value) =>
                      setFormData({ ...formData, contacto: value })
                    }
                  >
                    <SelectTrigger id="contacto" className="bg-white/[0.06] border-white/10 text-white h-12 [&>span]:text-white/50">
                      <SelectValue placeholder="Web" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                      <SelectItem value="google">Google</SelectItem>
                      <SelectItem value="familia-amigos">Familiares y/o amigos</SelectItem>
                      <SelectItem value="evento">Evento</SelectItem>
                      <SelectItem value="otro">Otro (campo abierto)</SelectItem>
                    </SelectContent>
                  </Select>
                  {formData.contacto === "otro" && (
                    <div className="pt-2">
                      <Input
                        placeholder="Especifica cómo nos conociste"
                        value={formData.contactoOtro}
                        onChange={(e) =>
                          setFormData({ ...formData, contactoOtro: e.target.value })
                        }
                        className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 focus:border-[#2EAFC7]/50 focus:ring-[#2EAFC7]/20 h-12"
                      />
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className={submitButtonClassName ?? cn(
                    "w-full h-14 text-base font-bold border-0",
                    "bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3] text-[#0a0e1a]",
                    "shadow-[0_0_30px_rgba(46,175,199,0.3)] hover:shadow-[0_0_50px_rgba(46,175,199,0.5)]",
                    "transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                  )}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Enviar mensaje
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  )}
                </Button>
              </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
