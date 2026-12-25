# Portfolio de Nino Magni

Desarrollador Backend & Full-Stack de San Rafael, Mendoza, Argentina.

**Ver online:** https://ninomg.github.io/portfolio/

## Proyectos

### Looks: turnos para una peluquería (en producción)

Sistema de reservas a medida. Cada peluquero tiene sus servicios, precios y horarios, y mesa de entrada administra la agenda semanal.

- **Stack:** Python, Flask, SQLAlchemy, PostgreSQL, JavaScript, Railway
- **Sitio:** https://lookspeluqueria.com.ar

### Agendra: plataforma multi-tenant (caso de estudio)

Empezó como la agenda de una barbería y pasó a ser una plataforma con subdominio, configuración y panel por negocio. La operé en producción con negocios reales en un VPS; hoy hay una demo.

- **Stack:** Python, Flask, PostgreSQL, Nginx, Gunicorn, Linux, Mercado Pago
- **Demo:** https://agendadeturnos.onrender.com (plan gratuito: puede tardar cerca de un minuto en despertar)

### Préstamo de cascos de gel

Stock, pacientes, préstamos y devoluciones para una fundación sin fines de lucro. No tiene acceso público porque maneja datos de pacientes.

- **Stack:** Flask, PostgreSQL, JWT, JavaScript

### Otros proyectos

| Proyecto | Stack | Enlaces |
|---|---|---|
| Sistema de Gestión de Productos | PHP, MySQL, Bootstrap | [Demo](https://ninomg.github.io/portfolio/demo-productos.html) · [Código](https://github.com/NinoMg/potrero_backend) |
| Sistema de Cursos | Flask, Firebase, JavaScript | [Demo](https://ninomagni.pythonanywhere.com/) |
| Refugio Libre | HTML, CSS, Bootstrap | [Demo](https://ninomg.github.io/refugioabierto/) · [Código](https://github.com/NinoMg/refugioabierto) |

## Sobre este sitio

Página estática hecha con HTML, CSS, JavaScript y Bootstrap 5, publicada en GitHub Pages. No necesita compilación.

```bash
git clone https://github.com/NinoMg/portfolio.git
cd portfolio
python3 -m http.server 8000
```

Después abrí http://localhost:8000.

```
index.html           página principal
demo-productos.html  capturas del sistema de productos
css/  js/            estilos e interacciones
img/                 capturas de los proyectos
cv/                  CV en PDF
```

## Contacto

- Email: ninomagni75@gmail.com
- GitHub: https://github.com/NinoMg
- LinkedIn: https://www.linkedin.com/in/nino-magni-a05925218
