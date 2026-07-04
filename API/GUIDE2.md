# HTTP Status Codes for QA Automation

These are the HTTP status codes I should know for QA Automation interviews.

| Status Code | When to Expect | What to Validate |
|-------------|----------------|------------------|

| **200 OK** | Successful GET, PUT, or PATCH request | Validate the status code, response body, headers, response time, response schema, and returned data. |

| **201 Created** | Successful POST request that creates a new resource | Validate the status code, generated ID, response body, and confirm the resource was created by sending a GET request. |

| **204 No Content** | Successful DELETE request (most common) or some PUT/PATCH requests | Validate the status code, ensure the response body is empty, and confirm the resource was deleted by performing a GET request that returns **404 Not Found**. |

| **400 Bad Request** | Invalid request payload or parameters | Validate the error message, response structure, and ensure no data was created or updated. |

| **401 Unauthorized** | Missing, invalid, or expired authentication token | Test requests without a token, with an invalid token, and with an expired token. |

| **403 Forbidden** | User is authenticated but does not have permission | Validate that access is denied and the correct error message is returned. |

| **404 Not Found** | Requested resource does not exist | Request an invalid resource ID or verify a resource after it has been deleted. |

| **500 Internal Server Error** | Unexpected server-side error | Validate that the API returns an appropriate error response, does not expose sensitive information, and that the error is logged by the server. |

---

# What to Validate by HTTP Method

## GET

**Expected Status:** `200 OK`

### Validate

- Status code
- Response body
- Response schema
- Data types
- Response headers
- Response time

### Negative Tests

- Invalid ID → `404 Not Found`
- Missing authentication → `401 Unauthorized`
- Insufficient permissions → `403 Forbidden`

---

## POST

**Expected Status:** `201 Created`

### Validate

- Status code
- Response body
- Generated ID
- Response headers
- Response time
- Resource persistence (GET after POST)

### Negative Tests

- Invalid payload → `400 Bad Request`
- Missing required fields
- Duplicate resource → `409 Conflict` (if applicable)
- Missing authentication → `401 Unauthorized`

---

## PUT / PATCH

**Expected Status:** `200 OK` or `204 No Content`

### Validate

- Status code
- Updated data
- Response body (if returned)
- Response headers
- Response time
- Verify the updated resource with a GET request

### Negative Tests

- Invalid payload
- Invalid resource ID → `404 Not Found`
- Unauthorized access → `401 Unauthorized`
- Forbidden access → `403 Forbidden`

---

## DELETE

**Expected Status:** `204 No Content` (most common) or `200 OK`

### Validate

- Status code
- Empty response body (if 204)
- Response headers
- Response time
- Send a GET request to confirm the resource returns **404 Not Found**

### Negative Tests

- Invalid resource ID → `404 Not Found`
- Missing authentication → `401 Unauthorized`
- Insufficient permissions → `403 Forbidden`

---

# Interview Cheat Sheet

## Success Codes

- **200 OK** → Successful GET, PUT, PATCH
- **201 Created** → Successful POST
- **204 No Content** → Successful DELETE

## Client Errors

- **400 Bad Request** → Invalid request
- **401 Unauthorized** → Authentication required or invalid token
- **403 Forbidden** → Authenticated but not authorized
- **404 Not Found** → Resource does not exist

## Server Errors

- **500 Internal Server Error** → Unexpected server error

---

# Common Interview Question

### How would you test a POST endpoint?

I would validate:

- Status code (201 Created)
- Response body
- Generated resource ID
- Response headers
- Response time
- Resource persistence (GET after POST)
- Invalid payload (400)
- Missing authentication (401)
- Forbidden access (403)
- Duplicate resource (409, if applicable)
- Unexpected server errors (500)

---

# Common Interview Question

### How would you verify that a DELETE request was successful?

1. Verify the DELETE response status code (204 or 200).
2. Verify the response body (empty for 204).
3. Send a GET request for the same resource.
4. Confirm the API returns **404 Not Found**, ensuring the resource was actually deleted.