# Core

Firebase se inicializa una sola vez en `app.config.ts`; las opciones web del
proyecto están en `src/environments/environment.ts`. Los servicios de cada
funcionalidad deben inyectar `Firestore` directamente y contener operaciones
específicas de su dominio, en vez de heredar de un servicio CRUD genérico.

La configuración web de Firebase forma parte del cliente y no es una clave
privada. La protección de los datos debe implementarse con reglas de seguridad
de Firestore.
