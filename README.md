# Portfolio de Rufino Ratti

Sitio personal hecho con Next.js, React, TypeScript y Tailwind CSS.

## Desarrollo

```bash
npm install
npm run dev
```

Antes de publicar, ejecutá `npm run lint` y `npm run build`.

## Editar el contenido

- `src/data/profile.ts`: datos personales, experiencia, formación, tecnologías e idiomas.
- `src/data/projects.ts`: proyectos destacados, con sus colores, y otros trabajos.
- `public/proyectos/`: capturas de los proyectos.

Los logos de tecnologías se asignan en `src/components/Skills.tsx`.

La página `/cv` y el PDF descargable usan esos mismos datos. El PDF se genera durante el build.
