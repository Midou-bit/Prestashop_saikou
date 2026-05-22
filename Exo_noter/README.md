# Pokedex API

## Lancer le projet

```bash
docker compose up --build
```

## Se connecter

```
POST http://localhost:8000/api/login

{
  "username": "admin",
  "password": "admin"
}
```

Route sans token 

http://localhost:8000/api/health


- API : http://localhost:8000
- Mongo Express : http://localhost:8081
