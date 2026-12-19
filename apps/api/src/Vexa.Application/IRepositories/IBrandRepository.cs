namespace Vexa.Application.Interfaces;

public interface IBrandRepository
{
    Task<BrandEntity?> GetByIdAsync(Guid id);
    Task<List<BrandEntity>> GetByListIdsAsync(List<Guid> id);
    Task<BrandEntity?> GetByIdIncludingDeletedAsync(Guid id);
    Task<bool> ExistsAsync(string name, string slug, Guid? excludedId = null);
    Task<(List<BrandEntity> Items, int TotalCount)> GetBrandListAsync(
        int page,
        int pageSize,
        string? search,
        string? sortBy,
        SortDirection? sortDirection,
        bool? isActive);
    Task AddAsync(BrandEntity brand);
    Task UpdateAsync(BrandEntity brand);
    Task SoftDeleteAsync(BrandEntity brand, Guid? deletedBy);
    Task<int> UpdateStatusAsync(List<BrandEntity> brands, bool isActive);
}
