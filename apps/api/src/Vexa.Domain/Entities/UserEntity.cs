namespace Vexa.Domain.Entities;

public class UserEntity : IBaseEntity, ITimestampEntity, ISoftDeleteEntity
{
    public Guid Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string HashedPassword { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public UserRole Role { get; set; } = UserRole.User;
    public UserStatus Status { get; set; } = UserStatus.Active;
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public DateTime? DeletedAt { get; set; }
    public Guid? DeletedBy { get; set; }
    public ICollection<RefreshTokenEntity> RefreshTokens { get; set; } = [];
    public ICollection<PasswordResetTokenEntity> PasswordResetTokens { get; set; } = [];

}
