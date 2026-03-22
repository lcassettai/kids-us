# Prueba técnica - Senior Full-Stack Developer

## Como levantar el proyecto

### Requisitos
- Nodejs V20.19.0 o mayor

### Configuracion Backend

#### Instalacion de dependencias
```bash
 cd backend
 npm install
```

#### Configuracion de variables de entorno
```bash
cp .env.dist .env
```

#### Levantar el servidor
```bash
npm run start:dev
```

### Configuracion Frontend 

#### Fronted
```bash
 cd frontend
 npm install
```

#### Configuracion de variables de entorno
```bash
cp .env.dist .env
```

#### Levantar el frontend
```bash
npm run dev
```

### URLs de acceso

```markdown
- Backend:  http://localhost:3000
- Swagger:  http://localhost:3000/api
- Frontend: http://localhost:5173
```


---

## Decisiones Tecnicas 
- A pesar de mensionar en la entrevista que suelo utilizar MVC se tomo la decision de utilizar separacion de capas en el backend(dominio / aplicación / infraestructura) para demostrar que puedo adaptarme a los cambios que se requieran.
- Se implementó el patron repository para desacoplar la persitencia de datos, si bien para este caso sencillo solo se utilizo la memoria como almacenamiento.
- En el frontend se separo la logica por feature, encapsulando todo lo relacionado a un gasto dentro de esta feature. Por otra parte se separo la logica de la llamada a la api para mantener una consistencia en separacion de responsabilidades.
- Se intento dejar el frontend lo mas limpio posibles de dependencias utilizando la api nativa fetch y css puro sin librerias externas.

## Trades-offs
- GastoResponseDto se implemento como una interfaz por simplicidad, sin decoradores y dominio mas limpio pero se pierde la documentaccion de swagger.
- NotFoundException en vez de implementar una Error personalizado, mas sencillo y menos archivos pero el use case tiene una dependencia de nest rompiendo algo de la pureza de la capa de aplicacion.
- No se uso react router para no tener dependencias externas , pero a consciencia de que esto no es escalable en una app real.
- Validacion del lado del backend mas fuerte, se pierde un poco de velocidad al tener que esperar la respuesta del servidor, se podrian agregar mas validaciones en el frontend.

## No se implementaron
- No implemente un Exception filter por falta de tiempo pero podria ser una mejora , solo se lanzo un NotFoundError al momento de no encontrar un gasto.
- Los test,autenticacion y bases de datos no fueron incluidos como era mencionado en el enunciado.

## Posibles Mejoras
- Se podria implementar el exception filter en el backend
- React Router en caso de que hubieran mas vistas.
- No he utilizado CQRS porque no tener experiencia en esto.


