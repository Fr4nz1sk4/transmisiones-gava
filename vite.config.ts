import { realpathSync } from "node:fs";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";

// Windows: VS Code abre la terminal como "c:\Users\..." (unidad en minúscula),
// pero vinext normaliza rutas con realpath, que entrega "C:\Users\...". Con esa
// diferencia, el build no relaciona las páginas con sus módulos y el registro de
// Server Actions queda vacío: en producción el formulario falla con
// "Server Action not found". Normalizar la carpeta actual lo evita.
process.chdir(realpathSync.native(process.cwd()));

export default defineConfig({
  // Pre-carga en dev las dependencias del navegador. Sin esto, Vite las descubre
  // a mitad de la sesión, las re-optimiza y quedan dos copias de React
  // ("Invalid hook call"). Al usar una librería nueva en un componente de
  // cliente, agregarla aquí. Solo en el entorno "client": en el entorno del
  // servidor (rsc) estos paquetes no se pueden cargar y el servidor no arranca.
  environments: {
    client: {
      optimizeDeps: {
        include: [
          "@base-ui/react/accordion",
          "@base-ui/react/button",
          "@base-ui/react/dialog",
          "@base-ui/react/input",
          "@base-ui/react/navigation-menu",
          "@base-ui/react/select",
          "@base-ui/react/separator",
          "@hookform/resolvers/zod",
          "react-hook-form",
          "zod",
          "lucide-react",
          "class-variance-authority",
          "cn",
        ],
      },
    },
  },
  plugins: [
    vinext({
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
