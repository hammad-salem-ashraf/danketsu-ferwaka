# FERWAKA REST API Documentation

The Rwanda Karate Federation management platform exposes a REST API designed for the web frontend, mobile applications (iOS/Android), and third-party integrations (WKF, Ministry of Sports).

## Base URL
```
http://localhost:5000/api
```

## Authentication
Authentication uses JSON Web Tokens (JWT) passed in the `Authorization` header:
```
Authorization: Bearer <TOKEN>
```

### Endpoints Overview

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/health` | Federation system health & version | Public |
| `POST` | `/auth/login` | Authenticate user & return JWT token | Public |
| `GET` | `/athletes` | Query athletes directory with filters | Public |
| `POST` | `/athletes` | Register a new athlete | Public / Club Admin |
| `GET` | `/clubs` | Directory of affiliated dojos & clubs | Public |
| `GET` | `/competitions` | Calendar of tournaments & championships | Public |
| `POST` | `/competitions/register` | Register athlete/club for competition category | Club Admin / Athlete |
| `GET` | `/rankings` | National ranking standings by points | Public |
| `GET` | `/audit-logs` | Administrative security and audit logs | Super Admin |
| `GET` | `/reports/summary` | Federation executive KPIs & reports | Super Admin, Finance |
