namespace Vexa.Infrastructure.Repositories;

public class ProductDetailRepository(AppDbContext db) : BaseRepository<ProductDetailEntity>, IProductDetailRepository
{

}
