namespace Vexa.Infrastructure.Repositories;

public class ProductRepository : BaseRepository<ProductEntity>, IProductRepository
{
    private readonly AppDbContext _context;
    public ProductRepository(AppDbContext db) : base(db)
    {
        _context = db;
    }

    public async Task SoftDeleteAsync(ProductEntity product, Guid? deletedBy)
    {
        DateTime deletedAt = DateTime.UtcNow;
        product.DeletedAt = deletedAt;
        product.UpdatedAt = deletedAt;
        product.DeletedBy = deletedBy;
        _context.Products.Update(product);
        await _context.SaveChangesAsync();
    }

    public async Task<(List<ProductEntity> Items, int TotalCount)> GetProductListAsync(
        int page,
        int pageSize,
        string? search,
        string? sortBy,
        SortDirection? sortDirection,
        Guid? brandId,
        Guid? categoryId)
    {
        IQueryable<ProductEntity> query = _context.Products.AsNoTracking().Where(item => item.DeletedAt == null);

        if (brandId != null)
        {
            query = query.Where(item => item.BrandId == brandId);
        }
        if (categoryId != null)
        {
            query = query.Where(item => item.CategoryId == categoryId);
        }

        query = ApplySearchQuery(query, search, [item => item.Name, item => item.Slug, item => item.Description]);
        query = ApplySortQuery(query, sortBy, sortDirection);

        int totalCount = await query.CountAsync();
        List<ProductEntity> items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, totalCount);
    }

    public override async Task<ProductEntity?> GetByIdAsync(
        Guid id,
        bool tracking = false,
        bool includeDeleted = false)
    {
        IQueryable<ProductEntity> query = _context.Products;

        if (!tracking)
        {
            query = query.AsNoTracking();
        }

        if (!includeDeleted)
        {
            query = query.Where(x => x.DeletedAt == null);
        }

        return await query.FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<bool> ExistsAsync(string name, string slug, Guid? excludedId = null)
    {
        return await _context.Products.AnyAsync(item =>
            (excludedId == null || item.Id != excludedId) &&
            (item.Name == name || item.Slug == slug));
    }

    public async Task<bool> ReferencesExistAsync(Guid brandId, Guid categoryId)
    {
        return await _context.Brands.AnyAsync(item => item.Id == brandId && item.DeletedAt == null) &&
            await _context.Categories.AnyAsync(item => item.Id == categoryId && item.DeletedAt == null);
    }
}
