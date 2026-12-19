namespace Vexa.Domain.Entities;

public class RefreshTokenEntity : IBaseEntity
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string HashedToken { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime ExpiredAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public UserEntity? User { get; set; }
}
