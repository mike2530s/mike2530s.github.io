---
title: "Jóvenes Adelante — Sistema Clínico Psicológico"
tagline: "Plataforma clínica multi-cliente para psicólogos y coordinadores. Gestión de sesiones, notas clínicas, canalización a especialistas y reportes comparativos. Tres clientes: web React, mobile Flutter y desktop Avalonia con login Auth0 (PKCE flow)."
role: "Full Stack Developer"
stack: ["React", "TypeScript", "Flutter", ".NET 8", "Avalonia", "Auth0", "PostgreSQL", "OIDC/PKCE"]
featured: true
order: -1
highlights:
  - "Arquitectura N-Tier en .NET 8 con autorización basada en políticas y claims enrichment por JWT"
  - "Integración Auth0 PKCE en tres plataformas: React (Auth0Provider), Flutter (auth0_flutter) y Avalonia (Auth0.OidcClient)"
  - "Remediación de vulnerabilidades IDOR/PHI en endpoints de especialistas con ClaimsPrincipalExtensions"
  - "Generación de reportes Excel comparativos y auditoría vía ILogger"
---

Plataforma clínica multi-cliente diseñada para psicólogos y coordinadores, centralizando la gestión de sesiones, notas clínicas, canalización a especialistas y reportes comparativos.

El backend sigue una arquitectura N-Tier en .NET 8 con PostgreSQL, aplicando autorización basada en políticas, claims enrichment mediante JWT, auditoría con ILogger y remediación de vulnerabilidades IDOR/PHI en endpoints de especialistas a través de ClaimsPrincipalExtensions. Los tres clientes —web en React, móvil en Flutter y escritorio en Avalonia— autentican usuarios con Auth0 mediante flujo OIDC/PKCE e incluyen exportación de reportes Excel comparativos.
