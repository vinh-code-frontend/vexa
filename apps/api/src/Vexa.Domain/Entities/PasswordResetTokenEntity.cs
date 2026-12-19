namespace Vexa.Domain.Entities;

public class PasswordResetTokenEntity : IBaseEntity
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string HashedToken { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime? UsedAt { get; set; }
    public DateTime ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public UserEntity User { get; set; } = null!;
}
