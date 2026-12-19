namespace Vexa.Infrastructure.Repositories;

public class ProductDetailRepository : BaseRepository<ProductDetailEntity>, IProductDetailRepository
{
    private readonly AppDbContext _context;
    public ProductDetailRepository(AppDbContext db) : base(db)
    {
        _context = db;
    }
    public async Task<ProductDetailEntity?> GetByIdAsync(Guid id, bool tracking = false)
    {
        IQueryable<ProductDetailEntity> query = _context.ProductDetails;

        if (!tracking)
        {
            query = query.AsNoTracking();
        }

        return await query.FirstOrDefaultAsync(x => x.Id == id);
    }
}
