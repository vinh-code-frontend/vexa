namespace Vexa.Domain.Entities;

public class ScreenResolution
{
    public int Id { get; set; }
    public required string Resolution { get; set; }
    public string? Note { get; set; } = string.Empty;
}
