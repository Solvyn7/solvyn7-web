# Admin Users, Roles and Permissions

Status: Recommended. Phase 1 uses fixed roles. Phase 2 may add custom roles.

| Capability | Owner | Admin | Editor | Viewer |
|---|---|---|---|---|
| Manage admin users and roles | Yes | No | No | No |
| Settings and site mode | Yes | Yes | No | No |
| Inquiries: read | Yes | Yes | No | Yes |
| Inquiries: edit, reply, delete | Yes | Yes | No | No |
| Products: edit, publish | Yes | Yes | No | No |
| Journal: write and edit own | Yes | Yes | Yes | No |
| Journal: publish | Yes | Yes | Pending | No |
| Careers and applications | Yes | Yes | No | Read |
| Media library | Yes | Yes | Yes | Read |
| Newsletter subscribers: read and export | Yes | Yes | No | No |
| Activity log | Yes | Yes | No | No |
| Integrations and keys | Yes | No | No | No |

## Rules
- Only the Owner creates or removes users and changes roles.
- Owner account has 2FA enforced. Admin has 2FA enforced.
- At least one Owner always exists. The last Owner cannot be removed.
- Invitations expire. Sessions expire.
- Every permission check happens on the server.
- Viewer is read-only and cannot see personal data fields marked sensitive (Pending list).
