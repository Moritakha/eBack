# README – Backend (Node.js + Express)

## Backend desarrollado en Node.js con Express que permite enviar correos electrónicos de confirmación de compra utilizando la API de Brevo (Sendinblue).
## El backend recibe los datos desde el frontend y envía un correo al usuario que realizó la compra.

### Requisitos previos

* Node.js versión 16 o superior

* npm

* Una API Key válida de Brevo

### Instalación

* Clonar el repositorio
```
git clone https://github.com/USUARIO/eBack.git
```

```
cd eBack
```

* Instalar dependencias
```
npm install
```

Crear un archivo .env en la raíz del proyecto con el siguiente contenido
```
BREVO_API_KEY="TU_API_KEY_DE_BREVO"
PORT="5000"
```

Nota: El archivo .env no se sube al repositorio por seguridad.

## Ejecución del proyecto

* Para iniciar el servidor ejecutar:

```
node index.js
```

* El backend se ejecutará en:
```
http://localhost:5000
```
