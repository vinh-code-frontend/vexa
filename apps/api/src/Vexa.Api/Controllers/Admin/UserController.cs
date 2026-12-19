using Microsoft.AspNetCore.Http.Metadata;

namespace Vexa.Api.Controllers;

[Route("api/admin/users")]
[Tags("User")]
public class AdminUserController(IUserService userService) : AdminApiControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin")]
    [EndpointSummary("Admin - Get users")]
    [EndpointDescription("No request parameters.")]
    public async Task<ActionResult<List<UserResponse>>> GetUsers()
    {
        return Ok(await userService.GetAllUsersAsync());
    }
    [HttpGet("{id:guid}")]
    [EndpointSummary("Admin - Get user details")]
    [EndpointDescription("Route: id (user ID).")]
    public async Task<ActionResult<UserResponse?>> GetUserById(Guid id)
    {
        return Ok(await userService.GetUserByIdAsync(id));
    }
    [HttpPost]
    [Authorize(Roles = "Admin")]
    [EndpointSummary("Admin - Create a user")]
    [EndpointDescription("Body: Username, Email, Role.")]
    public async Task<ActionResult<CreateUserResponse>> CreateUser(CreateUserRequest value)
    {
        return Ok(await userService.CreateUserAsync(value));
    }
    [HttpDelete("{id:guid}")]
    [Authorize(Roles = "Admin")]
    [EndpointSummary("Admin - Delete a user")]
    [EndpointDescription("Route: id (user ID). No request body.")]
    public async Task<ActionResult> DeleteUser(Guid id)
    {
        await userService.DeleteUserAsync(id);

        return NoContent();
    }
}
