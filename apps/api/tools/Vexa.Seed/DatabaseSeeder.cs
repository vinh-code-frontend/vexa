using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Vexa.Domain.Entities;
using Vexa.Domain.Enums;
using Vexa.Infrastructure;

namespace Vexa.Seed;

public static class DatabaseSeeder
{
    private static readonly JsonSerializerOptions _jsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    public static async Task SeedAsync(IServiceProvider services, CancellationToken cancellationToken = default)
    {
        AppDbContext context = services.GetRequiredService<AppDbContext>();
        ILogger logger = services.GetRequiredService<ILoggerFactory>()
            .CreateLogger("DatabaseSeeder");

        await SeedUsersAsync(context, logger, cancellationToken);
        await SeedBrandsAsync(context, logger, cancellationToken);
        await SeedCategoriesAsync(context, logger, cancellationToken);
    }

    private static async Task SeedUsersAsync(AppDbContext context, ILogger logger, CancellationToken cancellationToken)
    {
        if (await context.Users.AnyAsync(x => x.Role == UserRole.Admin, cancellationToken))
        {
            logger.LogInformation("Admin user already exists. Skipping user seed.");
            return;
        }

        List<UserSeedData> seedData = await LoadAsync<UserSeedData>(
            "users.json",
            cancellationToken);

        context.Users.AddRange(seedData.Select(user => new UserEntity
        {
            Username = user.Username,
            Email = user.Email,
            HashedPassword = BCrypt.Net.BCrypt.HashPassword(user.Password),
            Role = user.Role,
            Status = user.Status
        }));

        await context.SaveChangesAsync(cancellationToken);
        logger.LogInformation("Seeded {Count} users.", seedData.Count);
    }

    private static async Task SeedBrandsAsync(
        AppDbContext context,
        ILogger logger,
        CancellationToken cancellationToken)
    {
        if (await context.Brands.AnyAsync(cancellationToken))
        {
            logger.LogInformation("Brands table is not empty. Skipping brand seed.");
            return;
        }

        List<BrandSeedData> seedData = await LoadAsync<BrandSeedData>(
            "brands.json",
            cancellationToken);
        DateTime createdAt = DateTime.UtcNow;

        context.Brands.AddRange(seedData.Select(brand => new BrandEntity
        {
            Name = brand.Name,
            Slug = brand.Slug,
            Description = brand.Description,
            IsActive = brand.IsActive,
            DisplayOrder = brand.DisplayOrder,
            LogoUrl = brand.LogoUrl,
            CreatedAt = createdAt
        }));

        await context.SaveChangesAsync(cancellationToken);
        logger.LogInformation("Seeded {Count} brands.", seedData.Count);
    }

    private static async Task SeedCategoriesAsync(
        AppDbContext context,
        ILogger logger,
        CancellationToken cancellationToken)
    {
        if (await context.Categories.AnyAsync(cancellationToken))
        {
            logger.LogInformation("Categories table is not empty. Skipping category seed.");
            return;
        }

        List<CategorySeedData> seedData = await LoadAsync<CategorySeedData>(
            "categories.json",
            cancellationToken);
        DateTime createdAt = DateTime.UtcNow;
        Dictionary<string, CategoryEntity> categories = seedData.ToDictionary(
            category => category.Slug,
            category => new CategoryEntity
            {
                Name = category.Name,
                Slug = category.Slug,
                Description = category.Description,
                IsActive = category.IsActive,
                DisplayOrder = category.DisplayOrder,
                LogoUrl = category.LogoUrl,
                CreatedAt = createdAt
            });

        foreach (CategorySeedData category in seedData)
        {
            if (category.ParentSlug is null)
            {
                continue;
            }

            if (!categories.TryGetValue(category.ParentSlug, out CategoryEntity? parent))
            {
                throw new InvalidOperationException(
                    $"Category '{category.Slug}' references missing parent '{category.ParentSlug}'.");
            }

            categories[category.Slug].Parent = parent;
        }

        context.Categories.AddRange(categories.Values);
        await context.SaveChangesAsync(cancellationToken);
        logger.LogInformation("Seeded {Count} categories.", seedData.Count);
    }

    private static async Task<List<T>> LoadAsync<T>(
        string fileName,
        CancellationToken cancellationToken)
    {
        string path = Path.Combine(AppContext.BaseDirectory, "SeedData", fileName);
        if (!File.Exists(path))
        {
            throw new FileNotFoundException(
                $"Seed data file '{fileName}' was not found.",
                path);
        }

        await using FileStream stream = File.OpenRead(path);
        return await JsonSerializer.DeserializeAsync<List<T>>(stream, _jsonOptions, cancellationToken) ?? throw new InvalidOperationException($"Seed data file '{fileName}' is empty or invalid.");
    }

    private sealed class UserSeedData
    {
        public required string Username { get; init; }
        public required string Email { get; init; }
        public required string Password { get; init; }
        public UserRole Role { get; init; }
        public UserStatus Status { get; init; }
    }

    private sealed class BrandSeedData
    {
        public required string Name { get; init; }
        public required string Slug { get; init; }
        public string? Description { get; init; }
        public bool IsActive { get; init; }
        public int? DisplayOrder { get; init; }
        public string? LogoUrl { get; init; }
    }

    private sealed class CategorySeedData
    {
        public required string Name { get; init; }
        public required string Slug { get; init; }
        public string? Description { get; init; }
        public bool IsActive { get; init; }
        public int? DisplayOrder { get; init; }
        public string? LogoUrl { get; init; }
        public string? ParentSlug { get; init; }
    }
}
