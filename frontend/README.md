¿qué diferencia hay entre un signal y un computed, y cuál se parece a useState y cuál a useMemo?
un signal guarda el estado que puede cambiar, se parece a useState de react

un computed calcula un valor a partir de uno o mas signals, solo es de lectura, se parece
al use memo

¿qué pasa si el filtro hace new Catalogo() en lugar de inject(Catalogo)?

creara otra instancia independiente, asi que el filtro cambiaria su estado pero la pantalla seguiria usando la instancia original.