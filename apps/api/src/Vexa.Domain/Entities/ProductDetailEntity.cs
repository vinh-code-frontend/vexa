namespace Vexa.Domain.Entities;

public enum WeightUnit
{
    gram,
    kg
}

public class ProductDetailEntity : IBaseEntity
{
    public Guid Id { get; set; }
    public Guid ProductId { get; set; }
    public int? AddressCount { get; set; }
    public string? OS { get; set; }
    public DateOnly? ReleaseDate { get; set; }
    public int? Weight { get; set; }
    public WeightUnit? WeightUnit { get; set; }
    public string? Dimensions { get; set; }
}
