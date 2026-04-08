# Lab 5
---

## Parte 1: Perfilado y Optimizacion de Rendimiento

### Capturas del Profiler

Para documentar el antes y el despues se uso React DevTools Profiler.

**Antes (proyecto sin modificar)**

Se inicia la app, se abre DevTools en la pestana Profiler, se inicia la grabacion y se escribe en el buscador varias veces. Al detener la grabacion, el flamegraph muestra todos los componentes coloreados en cada interaccion, lo que indica que todos se volvian a renderizar sin importar que cambiara.

![alt text](image.png)

**Despues (con las optimizaciones aplicadas)**

Se repiten los mismos pasos con el codigo refactorizado. En el flamegraph ahora solo aparecen los componentes cuyo estado o props realmente cambiaron.

![alt text](image-1.png)

---

### Componentes con re-renders innecesarios

El proyecto base tenia calculos costosos que corrían en cada render aunque sus datos de entrada no hubieran cambiado. Escribir en el buscador provocaba que Header, ProductList, ProductCard, Cart y UserProfile recalcularan todo desde cero.

El caso mas claro era Header: un calculo largo que no dependia de ninguna prop ni estado se ejecutaba identico en cada render sin ningun motivo.

### useMemo para valores calculados

useMemo recibe una funcion y un arreglo de dependencias. Solo vuelve a ejecutar la funcion cuando alguna dependencia cambia. Si nada cambio, devuelve el valor que ya tenia guardado.

Para el calculo del Header, con dependencias vacias ocurre una sola vez al montar el componente. Para el filtrado de productos, las dependencias son el texto de busqueda y la categoria seleccionada, de modo que el filtrado solo corre cuando alguna de esas dos cosas cambia.

### useCallback para funciones pasadas como props

Cada vez que un componente se re-renderiza, las funciones definidas dentro de el se recrean como objetos nuevos. Si esa funcion se pasa como prop a un componente hijo memorizado, el hijo la percibe como un cambio y se re-renderiza de todas formas.

useCallback resuelve esto guardando la misma referencia de la funcion entre renders. Como dispatch es estable por diseno de useReducer, las funciones que dependen de el mantienen su referencia y no rompen la memorizacion de los componentes hijos.

### React.memo para componentes

React.memo envuelve un componente y evita que se re-renderice si sus props no cambiaron. Es el complemento de useCallback: de nada sirve estabilizar una funcion si el componente que la recibe no compara sus props.

ProductCard es el caso mas relevante porque hay una instancia por cada producto. Sin React.memo, agregar un producto al carrito provocaba que todos los cards re-renderizaran y ejecutaran su calculo costoso. Con React.memo, solo se re-renderiza el card cuya prop isInCart cambio.

---

## Parte 2: Refactorizacion de Gestion de Estado

### Problema original: prop drilling

En la version base App.js mantenia todo el estado y lo distribuia hacia abajo a traves de props. theme bajaba de App hasta SearchBar, CategoryFilter y ThemeToggle pasando por Header. cart llegaba hasta CartItem pasando por Cart. Agregar un nuevo componente que necesitara cualquiera de estos valores obligaba a modificar todos los intermediarios.

CartItem recibia user y theme como props pero no los usaba para nada. Aun asi se re-renderizaba cada vez que cambiaban.

### Solucion: useContext + useReducer

Se creo un archivo de contexto en src/context/AppContext.js que centraliza el estado y su logica. useReducer reemplaza los multiples useState de App.js y useContext da acceso al estado desde cualquier componente sin necesidad de pasar props.

El reducer define todas las transiciones posibles del estado en un solo lugar. Cada componente accede al estado con una sola linea y despacha acciones directamente.

### Diferencia con multiples useState

Con useState la logica de actualizacion estaba repartida entre varios handlers y no habia una descripcion clara de que operaciones eran posibles. Con useReducer cada transicion tiene un nombre explicito y toda la logica vive en un solo lugar. Si se necesita agregar una nueva operacion, se agrega un caso al reducer sin tocar ningun componente.

| Accion | Tipo de accion |
|---|---|
| Agregar producto al carrito | ADD_TO_CART |
| Eliminar producto del carrito | REMOVE_FROM_CART |
| Actualizar datos del usuario | UPDATE_USER |
| Cambiar tema claro/oscuro | TOGGLE_THEME |
| Escribir en el buscador | SET_SEARCH |
| Seleccionar categoria | SET_CATEGORY |
