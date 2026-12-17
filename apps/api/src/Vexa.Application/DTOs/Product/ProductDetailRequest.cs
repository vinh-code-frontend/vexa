namespace Vexa.Application.DTOs;

public class ProductDetailRequest
{
    public int? AddressCount { get; set; }
    public string? OS { get; set; }
    public DateOnly? ReleaseDate { get; set; }
    public int? Weight { get; set; }
    public WeightUnit? WeightUnit { get; set; }
    public string? Dimensions { get; set; }
}
