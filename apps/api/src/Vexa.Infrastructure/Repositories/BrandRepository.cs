namespace Vexa.Infrastructure.Repositories;

public class BrandRepository : BaseRepository<BrandEntity>, IBrandRepository
{
    private readonly AppDbContext _db;

    public BrandRepository(AppDbContext db) : base(db)
    {
        _db = db;
    }

    public async Task SoftDeleteAsync(BrandEntity brand, Guid? deletedBy)
    {
        DateTime deletedAt = DateTime.UtcNow;
        brand.DeletedAt = deletedAt;
        brand.UpdatedAt = deletedAt;
        brand.DeletedBy = deletedBy;
        _db.Brands.Update(brand);
        await _db.SaveChangesAsync();
    }

    public override async Task UpdateAsync(BrandEntity brand)
    {
        brand.UpdatedAt = DateTime.UtcNow;

        _db.Brands.Update(brand);
        await _db.SaveChangesAsync();
    }

    public async Task<(List<BrandEntity> Items, int TotalCount)> GetBrandListAsync(
        int page,
        int pageSize,
        string? search,
        string? sortBy,
        SortDirection? sortDirection,
        bool? isActive)
    {
        IQueryable<BrandEntity> query = _db.Brands.AsNoTracking().Where(item => item.DeletedAt == null);

        if (isActive != null)
        {
            query = query.Where(item => item.IsActive == isActive);
        }

        query = ApplySearchQuery(query, search, [
            item => item.Name,
            item => item.Slug,
            item => item.Description]);

        query = ApplySortQuery(query, sortBy, sortDirection);

        int totalCount = await query.CountAsync();
        List<BrandEntity> items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<BrandEntity?> GetByIdAsync(Guid id)
    {
        return await _db.Brands.AsNoTracking().FirstOrDefaultAsync(item => item.Id == id && item.DeletedAt == null);
    }

    public async Task<List<BrandEntity>> GetByListIdsAsync(List<Guid> ids)
    {
        return await _db.Brands.Where(item => ids.Contains(item.Id) && item.DeletedAt == null).ToListAsync();
    }

    public async Task<BrandEntity?> GetByIdIncludingDeletedAsync(Guid id)
    {
        return await _db.Brands.AsNoTracking().FirstOrDefaultAsync(item => item.Id == id);
    }

    public async Task<bool> ExistsAsync(string name, string slug, Guid? excludedId = null)
    {
        return await _db.Brands.AnyAsync(item =>
            (excludedId == null || item.Id != excludedId) &&
            (item.Name == name || item.Slug == slug));
    }

    public async Task<int> UpdateStatusAsync(List<BrandEntity> brands, bool isActive)
    {
        DateTime updatedAt = DateTime.UtcNow;
        int count = 0;
        foreach (BrandEntity brand in brands)
        {
            if (brand.IsActive != isActive)
            {
                brand.IsActive = isActive;
                brand.UpdatedAt = updatedAt;
                count++;
            }
        }
        if (count == 0)
        {
            return count;
        }
        await _db.SaveChangesAsync();
        return count;
    }
}
