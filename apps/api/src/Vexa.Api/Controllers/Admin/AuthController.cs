using Vexa.Api.Extensions;
using Vexa.Application.Exceptions;
namespace Vexa.Api.Controllers;

[Route("api/admin/auth")]
[AllowAnonymous]
[Tags("Auth")]
public class AdminAuthController(IAuthService authService, ITokenService tokenService) : AdminApiControllerBase
{
    private readonly string _refreshTokenKey = "refresh-token";
    private readonly string _csrfTokenKey = "csrf-token";
    private readonly string _csrfHeaderKey = "X-CSRF-Token";

    [HttpPost("register")]
    [EndpointSummary("Admin - Register")]
    [EndpointDescription("Body: Username, Email, Password.")]
    public async Task<bool> RegisterAsync([FromBody] RegisterRequest registerRequest)
    {
        return await authService.RegisterAsync(registerRequest);
    }

    [HttpPost("login")]
    [EndpointSummary("Admin - Login")]
    [EndpointDescription("Body: Username, Password.")]
    public async Task<LoginResponse> Login([FromBody] LoginRequest loginRequest)
    {
        LoginResponse result = await authService.LoginAsync(loginRequest, isAdmin: true);
        AppendAuthCookies(result);

        return result;
    }

    [HttpPost("refresh")]
    [RequireCsrfToken]
    [EndpointSummary("Admin - Refresh token")]
    [EndpointDescription("No request body. Requires refresh-token cookie and X-CSRF-Token header.")]
    public async Task<LoginResponse> RefreshAsync()
    {
        string? refreshToken = Request.Cookies[_refreshTokenKey];
        string? csrfToken = Request.Cookies[_csrfTokenKey];
        string? csrfHeader = Request.Headers[_csrfHeaderKey];
        if (refreshToken is string && csrfToken is string && csrfToken == csrfHeader)
        {
            LoginResponse result = await authService.RefreshTokenAsync(refreshToken, isAdmin: true);
            AppendAuthCookies(result);

            return result;
        }
        throw new UnauthorizedException("Failed to refresh token");
    }

    [HttpPost("forgot-passowrd")]
    [EndpointSummary("Admin - Forgot password")]
    [EndpointDescription("Body: Email.")]
    public async Task<IActionResult> ForgotPasswordAsync([FromBody] ForgotPasswordRequest request)
    {
        await authService.ForgotPasswordAsync(request.Email);

        return Ok();
    }

    [HttpPost("verify-reset-password-token")]
    [EndpointSummary("Admin - Verify reset password token")]
    [EndpointDescription("Body: Token.")]
    public async Task<IActionResult> VerifyResetPasswordTokenAsync([FromBody] VerifyResetPasswordTokenRequest request)
    {
        _ = await authService.VerifyResetPasswordTokenAsync(request.Token);
        return Ok();
    }

    [HttpPost("reset-password")]
    [EndpointSummary("Admin - Reset password")]
    [EndpointDescription("Body: Token, NewPassword.")]
    public async Task<IActionResult> ResetPasswordAsync([FromBody] ResetPasswordRequest request)
    {
        await authService.ResetPasswordAsync(request);
        return Ok();
    }
    private void AppendAuthCookies(LoginResponse response)
    {
        DateTimeOffset expiresAt = DateTimeOffset.UtcNow.AddDays(tokenService.GetExpiredRefreshTokenDays());

        Response.Cookies.Append(
            _refreshTokenKey,
            response.RefreshToken,
            new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = expiresAt
            });

        Response.Cookies.Append(
            _csrfTokenKey,
            response.CsrfToken,
            new CookieOptions
            {
                HttpOnly = false,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = expiresAt
            });
    }
}
