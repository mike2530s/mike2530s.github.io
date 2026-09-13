---
title: "Task Management GraphQL API"
tagline: "API backend escalable basada en esquemas GraphQL con autenticación robusta"
role: "Backend Developer"
stack: ["Node.js", "GraphQL", "Apollo Server", "MongoDB Atlas", "JWT", "Bcrypt"]
featured: false
order: 3
githubUrl: "https://github.com/mike2530s/mongotask-graphql-api"
highlights:
  - "Diseño de resolvers y esquemas GraphQL fuertemente tipados"
  - "Autenticación basada en tokens JWT y hashing seguro con bcryptjs"
  - "Persistencia y modelado de datos en clúster de MongoDB Atlas"
---

API GraphQL construida sobre Apollo Server y Node.js para gestión de tareas multi-usuario. Implementa un sistema de autenticación completo con registro, login, emisión y verificación de JWT, y hashing de contraseñas con bcryptjs.

Los esquemas GraphQL definen tipos tipados para usuarios, tareas y proyectos, con resolvers que encapsulan la lógica de negocio. La persistencia usa Mongoose como ODM sobre MongoDB Atlas, con índices optimizados para queries frecuentes.
