# Valca · Creadoras

Páginas del sistema de collabs de Valca (Argentina y Chile), servidas en **creadoras.valca.com.ar**.

| Página | Para quién | Link corto |
|---|---|---|
| `aplicar.html` | postulantes (landing) | `/valca` · `/valcachile` |
| `creadora.html` | la app de cada creadora (entra con su link `?t=`) | `/valca/app` · `/valcachile/app` |
| `panel.html` | el equipo de Valca (entra con su clave) | `/valca/panel` · `/valcachile/panel` |
| `sumate.html` | creadoras que ya trabajaron con Valca | `/valca/sumate` |
| `whatsapp.html` | bandeja de WhatsApp de los dos países | `/whatsapp` |

Las páginas no guardan nada: todo lo piden al backend (`https://us-central1-valca-creadoras.cloudfunctions.net/canje`,
proyecto Firebase `valca-creadoras`). Todo lo propio de cada país (textos, kits, bonos, cupos) vive en el backend, en la
configuración de la marca, y viaja en la acción pública `config`.
