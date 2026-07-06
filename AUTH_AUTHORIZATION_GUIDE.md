# Authentication and Authorization Overview 
 
This document serves as the single source of truth for all authentication, authorization, user roles, and access management within the API Monitoring System backend.

## Roles Overview

The system strictly enforces role-based access control (RBAC). The following roles dictate user capabilities:

- **`SUPER_ADMIN`**: Global system administrator. Has unrestricted access to onboard clients, manage any user, and view or create any API key.
- **`CLIENT_ADMIN`**: Organization-level administrator. Can manage users, create API keys, view analytics, and export data **only** for their assigned client organization.
- **`CLIENT_VIEWER`**: Read-only organization member. Can view analytics and existing API keys for their assigned client organization, but cannot create keys or manage users.

---

## Authentication Flows

### Login

- **Endpoint**: `POST /auth/login`
- **Access**: Public
- **Flow**: Validates `username` and `password` against the database. If successful, generates a secure JWT containing `userId`, `username`, `email`, `role`, and `clientId`.
- **State Policy**: The JWT is embedded inside an `HttpOnly`, `Secure` cookie named `authToken` and sent to the client.

### State-Clearing & Logout

- **Endpoint**: `GET /auth/logout`
- **Access**: Any Authenticated User
- **Flow**: The server explicitly issues a `res.clearCookie("authToken")` command.
- **State Policy**: This purges the authentication token from the client's browser, forcing them into an unauthenticated state immediately.

---

## Registration & User Creation Flows

### 1. Initial System Bootstrapping (Super Admin Onboarding)

- **Endpoint**: `POST /auth/onboard-super-admin`
- **Rule**: This endpoint forcefully assigns the `SUPER_ADMIN` role.
- **Security**: It completely disables itself if the database contains *even one* user. It is purely designed to bootstrap the system with its first administrator.

### 2. General System User Registration

- **Endpoint**: `POST /auth/register`
- **Rule**: This is a heavily restricted route requiring existing `SUPER_ADMIN` authorization. It allows the Super Admin to directly register broad system-level users with arbitrary roles. If a role isn't explicitly provided, it defaults to `CLIENT_VIEWER`.

### 3. Client User Creation

- **Endpoint**: `POST /admin/clients/:clientId/users`
- **Access**: Restricted to `SUPER_ADMIN` and `CLIENT_ADMIN` (for their own client).
- **Flow**:
  - Validates the requested role against allowed client roles.
  - Defaults to `CLIENT_VIEWER` if unspecified.
  - Dynamically calculates internal permissions (e.g., `canCreateApiKeys`, `canManageUsers`, `canExportData`) depending on whether the user is a `CLIENT_ADMIN` or a `CLIENT_VIEWER`.
  - Links the newly created user directly to the provided `clientId`.

---

## API Key Management

API keys are used by external applications to securely stream telemetry to the platform.

- **Creation** (`POST /admin/clients/:clientId/api/keys`): Only a `SUPER_ADMIN` or a `CLIENT_ADMIN` (for their own client) can generate a new API key. Keys are tied to specific environments (e.g., "production", "staging").
- **Retrieval** (`GET /admin/clients/:clientId/api/keys`): Any authenticated user belonging to the client organization (including `CLIENT_VIEWER`s) can view their organization's existing API keys. The keys are automatically formatted to obscure sensitive raw key values during retrieval.

---

## Role-to-Endpoint Permission Matrix

This matrix maps out exactly which roles have access to which API endpoints across the authentication and client services.

| Endpoint Path | HTTP Method | Required Role(s) / Access | Description |
|---|---|---|---|
| `/auth/onboard-super-admin` | POST | **Public** (Only if DB is empty) | Bootstraps the initial Super Admin. |
| `/auth/login` | POST | **Public** | Authenticates user and issues JWT. |
| `/auth/logout` | GET | **Any Authenticated** | Clears the JWT session cookie. |
| `/auth/profile` | GET | **Any Authenticated** | Retrieves logged-in user profile data. |
| `/auth/register` | POST | `SUPER_ADMIN` | Registers system-level users. |
| `/admin/clients/onboard` | POST | `SUPER_ADMIN` | Creates a completely new client organization. |
| `/admin/clients/:clientId/users` | POST | `SUPER_ADMIN` <br> `CLIENT_ADMIN` (Own Client) | Creates new users under a specific client. |
| `/admin/clients/:clientId/api/keys` | POST | `SUPER_ADMIN` <br> `CLIENT_ADMIN` (Own Client) | Generates a new API key for the client. |
| `/admin/clients/:clientId/api/keys` | GET | `SUPER_ADMIN` <br> Any Client User (Own Client) | Lists all generated API keys for a client. |

> **Note on "Own Client"**: Whenever a `CLIENT_ADMIN` or `CLIENT_VIEWER` accesses an endpoint with a `:clientId` parameter, the backend explicitly verifies that their JWT `clientId` matches the requested `clientId`. If it does not, a `403 Access denied` error is thrown.
