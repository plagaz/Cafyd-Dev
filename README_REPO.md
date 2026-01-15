# Publicación del proyecto en GitHub

Sigue estos pasos si aún no tienes remoto configurado:

1. Inicia Git y haz el primer commit (ya automatizado por script si lo ejecutas con los comandos indicados en el chat).
2. Crea un repositorio vacío en GitHub (sin README/License) desde la web.
3. Añade el remoto y haz push:

```
# Reemplaza <USER> y <REPO>
git remote add origin https://github.com/<USER>/<REPO>.git
git branch -M main
git push -u origin main
```
