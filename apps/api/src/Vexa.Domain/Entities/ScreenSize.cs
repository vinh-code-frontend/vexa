namespace Vexa.Domain.Entities;

public class ScreenSize : IBaseEntity
{
    public Guid Id { get; set; }
    public int Size { get; set; }
    public ScreenSizeUnit Unit { get; set; }
}
