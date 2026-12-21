export const ROUTES = {
  home: "/",

  // Tutor routes
  misMascotas: "/mis-mascotas",
  libreta: (petId: number | string) => `/mis-mascotas/${String(petId)}`,
  historial: (petId: number | string) => `/mis-mascotas/${String(petId)}/historial`,
  uploadDocument: (petId: number | string) => `/mis-mascotas/${String(petId)}/upload`,
  viewDocument: (petId: number | string, documentId: string) =>
    `/mis-mascotas/${String(petId)}/documentos/${documentId}`,
  nuevaMascota: "/mis-mascotas/nueva",

  turnos: "/turnos",
  clinicas: "/clinicas",
  perfil: "/perfil",

  // Vet routes
  agenda: "/agenda",
  pacientes: "/pacientes",
  recetas: "/recetas",
  mensajes: "/mensajes",

  // Auth
  login: "/auth/login",
  signupTutor: "/auth/signup/tutor",
  signupVet: "/auth/signup/vet",
  forgotPassword: "/auth/forgot-password",
};
