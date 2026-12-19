namespace Vexa.Service.Tests.Brand;

public class StatusServiceTests
{
    private static readonly Guid Brand1Id = Guid.Parse("11111111-1111-1111-1111-111111111111");
    private static readonly Guid Brand2Id = Guid.Parse("22222222-2222-2222-2222-222222222222");

    private readonly IBrandRepository _repository = Substitute.For<IBrandRepository>();
    private readonly BrandService _service;

    public StatusServiceTests()
    {
        _service = new BrandService(
            _repository,
            Substitute.For<AutoMapper.IMapper>(),
            Substitute.For<ICurrentUserService>());
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenAllBrandsExist_ReturnsUpdatedCount()
    {
        List<BrandEntity> brands = [CreateBrand(Brand1Id, false), CreateBrand(Brand2Id, false)];
        _repository.GetByListIdsAsync(Arg.Any<List<Guid>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(2);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [Brand1Id, Brand2Id],
            IsActive = true
        });

        Assert.Equal(2, result);
        await _repository.Received(1).GetByListIdsAsync(Arg.Is<List<Guid>>(ids => ids.SequenceEqual(new[] { Brand1Id, Brand2Id })));
        await _repository.Received(1).UpdateStatusAsync(brands, true);
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenIdsContainDuplicates_QueriesDistinctIds()
    {
        List<BrandEntity> brands = [CreateBrand(Brand1Id, false), CreateBrand(Brand2Id, false)];
        _repository.GetByListIdsAsync(Arg.Any<List<Guid>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(2);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [Brand1Id, Brand1Id, Brand2Id],
            IsActive = true
        });

        Assert.Equal(2, result);
        await _repository.Received(1).GetByListIdsAsync(Arg.Is<List<Guid>>(ids => ids.SequenceEqual(new[] { Brand1Id, Brand2Id })));
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenAnyBrandIsMissing_ThrowsNotFoundAndDoesNotUpdate()
    {
        _repository.GetByListIdsAsync(Arg.Any<List<Guid>>()).Returns([CreateBrand(Brand1Id, false)]);

        await Assert.ThrowsAsync<NotFoundException>(() =>
            _service.UpdateStatusAsync(new BrandUpdateStatusRequest
            {
                Ids = [Brand1Id, Brand2Id],
                IsActive = true
            }));

        await _repository.DidNotReceiveWithAnyArgs().UpdateStatusAsync(default!, default);
    }

    [Fact]
    public async Task UpdateStatusAsync_WhenBrandsAlreadyHaveTargetStatus_ReturnsZero()
    {
        List<BrandEntity> brands = [CreateBrand(Brand1Id, true), CreateBrand(Brand2Id, true)];
        _repository.GetByListIdsAsync(Arg.Any<List<Guid>>()).Returns(brands);
        _repository.UpdateStatusAsync(brands, true).Returns(0);

        int result = await _service.UpdateStatusAsync(new BrandUpdateStatusRequest
        {
            Ids = [Brand1Id, Brand2Id],
            IsActive = true
        });

        Assert.Equal(0, result);
        await _repository.Received(1).UpdateStatusAsync(brands, true);
    }

    private static BrandEntity CreateBrand(Guid id, bool isActive)
    {
        return new BrandEntity
        {
            Id = id,
            Name = $"Brand {id}",
            Slug = $"brand-{id}",
            IsActive = isActive
        };
    }
}
