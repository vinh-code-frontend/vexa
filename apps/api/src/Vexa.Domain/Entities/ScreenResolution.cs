namespace Vexa.Domain.Entities;

public class ScreenResolution : IBaseEntity
{
    public Guid Id { get; set; }
    public required string Resolution { get; set; }
    public string? Note { get; set; } = string.Empty;
}
