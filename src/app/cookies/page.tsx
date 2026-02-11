export default function CookiesPage() {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Política de Cookies
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Última actualización: 24 de Julio de 2024
          </p>
        </div>
        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 mx-auto">
          <h2>1. ¿Qué son las cookies?</h2>
          <p>
            Una cookie es un pequeño archivo de texto que un sitio web almacena en su computadora o dispositivo móvil cuando visita el sitio. Permite que el sitio web recuerde sus acciones y preferencias (como inicio de sesión, idioma, tamaño de fuente y otras preferencias de visualización) durante un período de tiempo, para que no tenga que volver a ingresarlas cada vez que regrese al sitio o navegue de una página a otra.
          </p>
          
          <h2>2. Cómo usamos las cookies</h2>
          <p>
            Utilizamos cookies para los siguientes propósitos:
          </p>
          <ul>
            <li>
              <strong>Autenticación:</strong> Utilizamos cookies para identificarlo cuando visita nuestro sitio web y mientras navega por nuestro sitio web.
            </li>
            <li>
              <strong>Personalización:</strong> Utilizamos cookies para almacenar información sobre sus preferencias y para personalizar el sitio web para usted. Por ejemplo, para recordar su preferencia de tema (claro/oscuro).
            </li>
            <li>
              <strong>Análisis:</strong> Utilizamos cookies para ayudarnos a analizar el uso y el rendimiento de nuestro sitio web y nuestros servicios.
            </li>
          </ul>

          <h2>3. Cookies utilizadas por nuestros proveedores de servicios</h2>
          <p>
            Nuestros proveedores de servicios utilizan cookies y esas cookies pueden almacenarse en su computadora cuando visita nuestro sitio web. Por ejemplo, utilizamos Google Analytics para analizar el uso de nuestro sitio web. Google Analytics recopila información sobre el uso del sitio web mediante cookies.
          </p>

          <h2>4. Gestión de cookies</h2>
          <p>
            La mayoría de los navegadores le permiten negarse a aceptar cookies y eliminar cookies. Los métodos para hacerlo varían de un navegador a otro y de una versión a otra. Sin embargo, puede obtener información actualizada sobre el bloqueo y la eliminación de cookies a través de los sitios de soporte de su navegador.
          </p>
        </div>
      </div>
    );
  }