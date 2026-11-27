¿qué diferencia hay entre un signal y un Observable?
el signal es una celda con el valor actual en cambio un observable, es una secuencia de valores



¿qué problema evita switchMap y qué pasaría con mergeMap?
switchMap:
Evita que una busqueda anterior sobreescriba los resultados de una mas reciente

con mergemap, las peticiones siguen ejecutanse en paralelo, eso dice si una busqueda antigua tarda mas y responde al final, sus resultados podrian reemplazar en pantalla los de la busqueda actual


¿qué pasa si se quita catchError y la API se apaga?
el error de la peticion se propaga y termina el flujo de switchMap, el toSignal guarda ese error y puede volver a lanzarlo al leer la señal,
con catch error el servicio convierte el fallo en un estado de error y el buscador puede seguir funcionando intentando otra busqueda.

Si la API se apaga se muestra el mensaje de error "No se pudo contactar la API. ¿Está corriendo en el puerto 3000?" 

la api si corre en el puerto 3000 cuando esta encendida, el mensaje cambiara hasta que la api vuelva estar encendida,  y vuelve a escribir para lanzar otra peticion