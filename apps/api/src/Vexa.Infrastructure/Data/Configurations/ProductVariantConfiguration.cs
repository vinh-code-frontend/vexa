namespace Vexa.Infrastructure.Data.Configurations;

public class ProductVariantConfiguration : IEntityTypeConfiguration<ProductVariantEntity>
{
    public void Configure(EntityTypeBuilder<ProductVariantEntity> builder)
    {
        builder.HasKey(productVariant => productVariant.Id);

        builder.HasOne<ProductEntity>()
            .WithMany(product => product.ProductVariantEntities)
            .HasForeignKey(productVariant => productVariant.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(productVariant => productVariant.ProductMediaEntities)
            .WithOne()
            .HasForeignKey(productMedia => productMedia.ProductVariantId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
