namespace Vexa.Infrastructure.Data.Configurations;

public class ProductDetailConfiguration : IEntityTypeConfiguration<ProductDetailEntity>
{
    public void Configure(EntityTypeBuilder<ProductDetailEntity> builder)
    {
        builder.HasKey(productDetail => productDetail.Id);

        builder.HasIndex(productDetail => productDetail.ProductId)
            .IsUnique();

        builder.HasOne<ProductEntity>()
            .WithOne(product => product.ProductDetailEntity)
            .HasForeignKey<ProductDetailEntity>(productDetail => productDetail.ProductId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
