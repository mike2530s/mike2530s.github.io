---
title: "Task Management GraphQL API"
tagline: "API backend basada en esquemas GraphQL con autenticación JWT y persistencia NoSQL"
role: "Backend Developer"
stack: ["Node.js", "GraphQL", "Apollo Server", "MongoDB Atlas", "JWT", "Bcrypt"]
featured: false
order: 4
githubUrl: "https://github.com/mike2530s/mongotask-graphql-api"
highlights:
  - "Definición de esquemas GraphQL y resolvers fuertemente tipados para mutaciones y consultas"
  - "Capa de seguridad con autenticación JWT y cifrado de credenciales mediante bcryptjs"
  - "Modelado de datos en clúster NoSQL sobre MongoDB Atlas"
---

API backend diseñada para ofrecer consultas eficientes con GraphQL y gestión segura de usuarios.

Implementa un sistema de autenticación completo con registro, login, emisión y verificación de JWT, y hashing de contraseñas con bcryptjs. Los esquemas GraphQL definen tipos tipados para usuarios, tareas y proyectos, con resolvers que encapsulan la lógica de negocio. La persistencia usa Mongoose como ODM sobre MongoDB Atlas, con índices optimizados para queries frecuentes.
