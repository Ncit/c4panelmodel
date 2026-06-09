# REST API v1

Base URL: `/api/v1`

## Authentication

All API endpoints require Bearer token authentication:

```
Authorization: Bearer c4pm_your_api_key_here
```

API keys are scoped to a workspace and can be created in **Workspace Settings → API Keys**.

## Endpoints

### Landscapes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes` | List all landscapes in workspace |
| POST | `/api/v1/landscapes` | Create new landscape |
| GET | `/api/v1/landscapes/:id` | Get single landscape |

### Model Objects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/model/objects` | List objects |
| POST | `/api/v1/landscapes/:id/model/objects` | Create object |
| GET | `/api/v1/landscapes/:id/model/objects/:objectId` | Get object |
| PATCH | `/api/v1/landscapes/:id/model/objects/:objectId` | Update object |
| DELETE | `/api/v1/landscapes/:id/model/objects/:objectId` | Delete object |

### Connections

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/model/connections` | List connections |
| POST | `/api/v1/landscapes/:id/model/connections` | Create connection |
| GET | `/api/v1/landscapes/:id/model/connections/:connId` | Get connection |
| PATCH | `/api/v1/landscapes/:id/model/connections/:connId` | Update connection |
| DELETE | `/api/v1/landscapes/:id/model/connections/:connId` | Delete connection |

### Diagrams

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/diagrams` | List diagrams |
| POST | `/api/v1/landscapes/:id/diagrams` | Create diagram |
| GET | `/api/v1/landscapes/:id/diagrams/:diagramId` | Get diagram |
| PATCH | `/api/v1/landscapes/:id/diagrams/:diagramId` | Update diagram |
| DELETE | `/api/v1/landscapes/:id/diagrams/:diagramId` | Delete diagram |

### Flows

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/flows` | List flows |
| POST | `/api/v1/landscapes/:id/flows` | Create flow |

### Tags

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/tags` | List tags |
| POST | `/api/v1/landscapes/:id/tags` | Create tag |

### Decisions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/landscapes/:id/decisions` | List decision records |
| POST | `/api/v1/landscapes/:id/decisions` | Create decision record |

### OpenAPI Specification

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/openapi` | Get OpenAPI 3.0 spec (JSON) |

## Response Format

### Success

```json
{
  "data": { ... },
  "meta": {
    "total": 100,
    "limit": 50,
    "offset": 0
  }
}
```

### Error

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Object not found"
  }
}
```

## Pagination

List endpoints support pagination:

```
GET /api/v1/landscapes/:id/model/objects?limit=50&offset=0
```

## Example: Create Object

```bash
curl -X POST https://your-domain/api/v1/landscapes/abc123/model/objects \
  -H "Authorization: Bearer c4pm_your_key" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Payment Service",
    "type": "SoftwareSystem",
    "description": "Handles payment processing",
    "tags": ["payment", "external"]
  }'
```

## Example: Get Object

```bash
curl https://your-domain/api/v1/landscapes/abc123/model/objects/obj456 \
  -H "Authorization: Bearer c4pm_your_key"
```

Response:

```json
{
  "data": {
    "id": "obj456",
    "name": "Payment Service",
    "type": "SoftwareSystem",
    "description": "Handles payment processing",
    "tags": ["payment", "external"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```
