namespace Vexa.Infrastructure.Data.Configurations;

public class ProductMediaConfiguration : IEntityTypeConfiguration<ProductMediaEntity>
{
    public void Configure(EntityTypeBuilder<ProductMediaEntity> builder)
    {
        builder.HasKey(productMedia => productMedia.Id);

        builder.HasOne<ProductEntity>()
            .WithMany()
            .HasForeignKey(productMedia => productMedia.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne<ProductVariantEntity>()
            .WithMany(productVariant => productVariant.ProductMediaEntities)
            .HasForeignKey(productMedia => productMedia.ProductVariantId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
