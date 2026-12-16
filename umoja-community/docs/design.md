# Umoja Community — Core Design Document

## 1. User Stories
1. As a **Member**, I can browse all communities and filter by name so I can find relevant groups.
2. As a **Member**, I can view a single community's details by ID so I can check its description and type.
3. As a **Member**, I can create a new community so I can start a space around a shared topic.
4. As a **Member**, I can join or leave communities and publish posts or comments.
5. As an **Admin**, I can update community details and remove inappropriate posts or members.
6. As an **Admin**, I can manage roles and oversee community activity across the platform.

## 2. Roles
| Role | Capabilities | Restrictions |
| :--- | :--- | :--- |
| **Member** | List/search communities, view community by ID, create communities, join/leave, post/comment | Cannot moderate other users/posts or change roles |
| **Admin** | All Member capabilities plus edit/remove communities, moderate posts/members, manage roles | Must follow platform moderation guidelines |

## 3. Entities
- **User**: `id`, `name`, `email`, `role`, `createdAt`
- **Community**: `id`, `name`, `description`, `type`, `createdAt`
- **Membership**: `id`, `userId`, `communityId`, `role`, `joinedAt`
- **Post**: `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
- **Comment**: `id`, `postId`, `authorId`, `body`, `createdAt`

## 4. API
| Method | Endpoint | Description | Query / Params / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List communities (optionally filtered by name) | Query: `?search=<term>` |
| `GET` | `/api/communities/:id` | Get a community by ID (404 if missing) | Param: `id` |
| `POST` | `/api/communities` | Create a new community | Body: `{ name, description, type }` |
