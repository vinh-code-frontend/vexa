---
name: document-openapi
description: "Add concise Swagger/OpenAPI summaries and payload descriptions to ASP.NET Core controllers. Use when documenting admin, client, or other controller endpoints so Swagger shows a clear summary in parentheses and lists route, query, and body fields without changing API behavior."
argument-hint: "[controller path, feature name, or controller scope]"
user-invocable: true
disable-model-invocation: false
---

# Document Controller OpenAPI

Document ASP.NET Core controllers using endpoint metadata. The goal is concise Swagger UI output:

```text
GET /api/admin/brands (Admin - Get brands)
Query: Page, PageSize, Search, SortBy, SortDirection, IsActive.
```

## Scope

- Determine the scope from the user's request: one controller, a feature, a controller folder, or all controllers.
- If the user names one controller, change only that controller.
- If the user names a scope such as Admin or Client, document every controller in that scope only.
- If the user says "toàn bộ controller" or equivalent without a narrower scope, document all controller files under the API project.
- Do not change routes, method signatures, DTOs, service logic, authorization, response types, or business behavior.
- Do not add XML documentation or Swashbuckle configuration when endpoint metadata is already supported.

## Required Metadata

Add:

```csharp
using Microsoft.AspNetCore.Http.Metadata;
```

to controllers that do not already import it.

Add `[EndpointSummary]` and `[EndpointDescription]` to every public HTTP action in scope.

Summary format:

```csharp
[EndpointSummary("<scope> - <short action>")]
```

Use the controller's actual scope prefix when it is clear, such as `Admin -`, `Client -`, or `Public -`. If no scope prefix is appropriate, use only the short action. The summary must be short and should appear in Swagger UI in parentheses after the operation.

Description format:

```csharp
[EndpointDescription("Query: Page, PageSize, Search, SortBy, SortDirection, IsActive.")]
[EndpointDescription("Route: id (brand ID).")]
[EndpointDescription("Body: Name (required), Description, IsActive, DisplayOrder, LogoUrl.")]
[EndpointDescription("No request body.")]
```

Use one concise sentence. Mention only what the caller must send:

- `Query:` for `[FromQuery]` request DTOs; include inherited pagination/list fields when applicable.
- `Route:` for route parameters, including their meaning.
- `Body:` for request DTO properties in the actual payload. Mark required fields with `(required)` when known from the DTO or validator.
- Include `No request body.` for actions without a payload.
- For cookie/header-only actions, mention the required cookie/header names.
- For multiple payloads, describe each action's body independently; never combine schemas from different endpoints.
- Do not add long business explanations, response-field inventories, implementation details, or invented validation rules.

## Naming Examples

Use clear action names:

- `Admin - Get brands`
- `Admin - Get brand details`
- `Admin - Create a brand`
- `Admin - Update a brand`
- `Admin - Delete a brand`
- `Admin - Update brand status in bulk`

For list endpoints, inspect the request DTO's base class so inherited fields are included. For create/update/status endpoints, inspect the exact request DTO and validator before writing the body description.

## Workflow

1. Read the target controller or enumerate the controller files in the requested scope.
2. Read the referenced request DTOs and relevant validators.
3. Add the metadata imports and attributes using the existing formatting style.
4. Preserve all existing code and behavior; make only documentation metadata changes.
5. Run the smallest API build or validation command available. If validation is interrupted or fails for an unrelated environmental reason, report that explicitly.
6. Summarize the controllers and endpoints documented in Vietnamese.

## Quality Rules

- Phản hồi với người dùng phải bằng tiếng Việt, trừ khi người dùng yêu cầu ngôn ngữ khác.
- Metadata có thể dùng tiếng Anh nếu codebase đang dùng tiếng Anh cho API documentation.
- Keep descriptions short enough to scan in Swagger UI.
- Do not document an endpoint from assumptions; inspect its actual parameters.
- Do not modify the OpenAPI service extension unless endpoint metadata is not being emitted.
- Do not add tests solely for static metadata unless the repository already has OpenAPI contract tests.
